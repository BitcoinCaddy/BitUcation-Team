#!/usr/bin/env python3
"""Das Sprachmodell Qwen3-TTS auf einem gewöhnlichen Prozessor, viele Sätze zugleich. Wird von stimmen_sprechen.py benutzt.

    pip install qwen-tts soundfile

Die mitgelieferte Schleife spricht einen Satz nach dem anderen und braucht für alle Sätze des Spiels einen halben Tag. Hier laufen 64
nebeneinander, fertige werden sofort durch neue ersetzt. Der Engpass ist der Speicher, nicht das Rechnen, darum kosten 64 Sätze kaum
mehr als einer. Das Ergebnis ist genauso genau wie beim Original, nachgemessen gegen eine Rechnung in voller Genauigkeit.

    python3 stimmen_modell.py klonen   MODELL auftrag.json codes.pt [Zufall]        Sätze mit festen Stimmen
    python3 stimmen_modell.py entwerfen MODELL auftrag.json codes.pt [Zufall]       neue Stimmen nach einer Beschreibung

Auftrag zum Klonen: [{"k": Name, "t": Text, "probe": Tondatei, "probetext": was darin gesprochen wird}], Modell „Base“.
Auftrag zum Entwerfen: [{"k": Name, "t": Text, "wie": Beschreibung}], Modell „VoiceDesign“.
Heraus kommen Codes, zwölfeinhalb je Sekunde. Den Ton daraus macht die Klasse Tonwerk."""
import json
import logging
import os
import sys
import time
import warnings

warnings.filterwarnings('ignore')
logging.disable(logging.WARNING)

import torch
import torch.nn.functional as F

P = torch.ops.mkldnn
B16 = torch.bfloat16
STUECK = 1920      # Tonwerte je Code bei 24000 in der Sekunde


# ---------- Rechnen ----------
class Fang(Exception):
    pass


def norm(x, w, eps=1e-6):
    y = x.float()
    return w * (y * torch.rsqrt(y.pow(2).mean(-1, keepdim=True) + eps)).to(x.dtype)


def halb(x):
    a, b = x.chunk(2, -1)
    return torch.cat((-b, a), -1)


class Linear:
    """Das Gewicht liegt im Format des Prozessors. Das spart bei jedem Aufruf das Umsortieren"""

    def __init__(self, l):
        self.w = P._reorder_linear_weight(l.weight.data, 64)
        self.b = None if l.bias is None else l.bias.data
        l.weight = None

    def __call__(self, x):
        return P._linear_pointwise(x, self.w, self.b, 'none', [], '')


class Turm:
    """Ein Stapel aus Schichten mit festem Zwischenspeicher: 16 Köpfe zum Fragen, je zwei teilen sich Schlüssel und Wert"""

    def __init__(self, schichten, endnorm, plaetze, laenge, theta=1e6, kopf=128):
        self.s = []
        for l in schichten:
            a, m = l.self_attn, l.mlp
            self.s.append(dict(q=Linear(a.q_proj), k=Linear(a.k_proj), v=Linear(a.v_proj), o=Linear(a.o_proj), qn=a.q_norm.weight.data, kn=a.k_norm.weight.data,
                               g=Linear(m.gate_proj), u=Linear(m.up_proj), d=Linear(m.down_proj), n1=l.input_layernorm.weight.data, n2=l.post_attention_layernorm.weight.data))
        self.n = endnorm.weight.data
        self.K = [torch.zeros(plaetze, 8, laenge, kopf, dtype=B16) for _ in self.s]
        self.V = [torch.zeros(plaetze, 8, laenge, kopf, dtype=B16) for _ in self.s]
        f = torch.arange(laenge).float()[:, None] * (1.0 / theta ** (torch.arange(0, kopf, 2).float() / kopf))[None]
        e = torch.cat((f, f), -1)
        self.cos, self.sin = e.cos().to(B16), e.sin().to(B16)
        self.reihe = torch.arange(plaetze)

    def anfang(self, x, wohin):
        """Vorsätze [n, S, D], rechts aufgefüllt, in ihre Plätze schreiben. Gibt die Zustände aller Stellen zurück"""
        n, S, _ = x.shape
        c, s = self.cos[:S][None, None], self.sin[:S][None, None]
        m = torch.ones(S, S, dtype=torch.bool).tril().repeat(2, 1)[None, None]
        for i, l in enumerate(self.s):
            y = norm(x, l['n1'])
            q = norm(l['q'](y).view(n, S, 16, 128), l['qn']).transpose(1, 2)
            k = norm(l['k'](y).view(n, S, 8, 128), l['kn']).transpose(1, 2)
            v = l['v'](y).view(n, S, 8, 128).transpose(1, 2)
            q, k = q * c + halb(q) * s, k * c + halb(k) * s
            self.K[i][wohin, :, :S], self.V[i][wohin, :, :S] = k, v
            o = F.scaled_dot_product_attention(q.reshape(n, 8, 2 * S, 128), k, v, attn_mask=m)
            x = x + l['o'](o.reshape(n, 16, S, 128).transpose(1, 2).reshape(n, S, 2048))
            y = norm(x, l['n2'])
            x = x + l['d'](F.silu(l['g'](y)) * l['u'](y))
        return norm(x, self.n)

    def schritt(self, x, wo, bis, maske=None):
        """Ein Zeichen für alle Plätze: x [B, D], wo [B] die Stelle im Zwischenspeicher"""
        B = x.shape[0]
        r = self.reihe[:B]
        c, s = self.cos[wo][:, None], self.sin[wo][:, None]
        for i, l in enumerate(self.s):
            y = norm(x, l['n1'])
            q, k, v = norm(l['q'](y).view(B, 16, 128), l['qn']), norm(l['k'](y).view(B, 8, 128), l['kn']), l['v'](y).view(B, 8, 128)
            q, k = q * c + halb(q) * s, k * c + halb(k) * s
            K, V = self.K[i], self.V[i]
            K[r, :, wo], V[r, :, wo] = k, v
            o = F.scaled_dot_product_attention(q.view(B, 8, 2, 128), K[:B, :, :bis], V[:B, :, :bis], attn_mask=maske)
            x = x + l['o'](o.reshape(B, 2048))
            y = norm(x, l['n2'])
            x = x + l['d'](F.silu(l['g'](y)) * l['u'](y))
        return norm(x, self.n)


def wuerfeln(z, waerme, zufall):
    w, i = torch.topk(z.float() / waerme, 50, dim=-1)
    return i.gather(-1, torch.multinomial(torch.softmax(w, -1), 1, generator=zufall))[:, 0]


class Sprachmodell:
    def __init__(self, pfad, plaetze=64, laenge=330):
        from qwen_tts import Qwen3TTSModel
        self.m = Qwen3TTSModel.from_pretrained(pfad, device_map='cpu', dtype=B16, attn_implementation='sdpa')
        self.k = self.m.model
        self.plaetze, self.laenge = plaetze, laenge
        t = self.k.talker
        c = t.code_predictor
        with torch.no_grad():
            self.haupt = Turm(t.model.layers, t.model.norm, plaetze, laenge)
            self.fein = Turm(c.model.layers, c.model.norm, plaetze, 20)
            self.kopf, self.koepfe = Linear(t.codec_head), [Linear(x) for x in c.lm_head]
            self.bruecke = Linear(c.small_to_mtp_projection) if hasattr(c.small_to_mtp_projection, 'weight') else (lambda x: x)
        self.e0, self.en, self.eos = t.get_input_embeddings(), c.get_input_embeddings(), t.config.codec_eos_token_id
        self.k.speech_tokenizer.model.to(torch.float32)

    # Den Vorsatz baut das Original. Kurz bevor es losrechnet, wird er abgefangen
    def _fang(self, **kw):
        def f(**a):
            raise Fang(a)
        t = self.k.talker
        t.generate = f
        try:
            self.k.generate(languages=['German'], **kw)
        except Fang as e:
            a = e.args[0]
        finally:
            del t.generate
        return a['inputs_embeds'][0], a['trailing_text_hidden'][0], a['tts_pad_embed'][0, 0]

    def entwurf(self, text, wie):
        m = self.m
        return self._fang(input_ids=m._tokenize_texts([m._build_assistant_text(text)]), instruct_ids=[m._tokenize_texts([m._build_instruct_text(wie)])[0]], non_streaming_mode=True)

    def stimme(self, datei, text):
        import soundfile
        y, rate = soundfile.read(datei, dtype='float32')
        return self.m.create_voice_clone_prompt(ref_audio=(y, rate), ref_text=text)[0]

    def klon(self, text, stimme):
        m = self.m
        return self._fang(input_ids=m._tokenize_texts([m._build_assistant_text(text)]), ref_ids=[m._tokenize_texts([m._build_ref_text(stimme.ref_text)])[0]],
                          voice_clone_prompt=m._prompt_items_to_voice_clone_prompt([stimme]), non_streaming_mode=False)

    @torch.no_grad()
    def erzeuge(self, auftraege, fertig, waerme=0.9, saat=1):
        """auftraege liefert (Name, Vorsatz, Höchstlänge). Für jeden Satz wird fertig(Name, Codes [T, 16], zu_lang) gerufen"""
        N, eos, zufall = self.plaetze, self.eos, torch.Generator().manual_seed(saat)
        quelle, leer = iter(auftraege), False
        wer, schwanz, codes, hoechst, polster = [None] * N, [None] * N, [None] * N, [0] * N, None
        laenge, n, c0 = torch.zeros(N, dtype=torch.long), torch.zeros(N, dtype=torch.long), torch.zeros(N, dtype=torch.long)
        zustand, schon = torch.zeros(N, 2048, dtype=B16), torch.zeros(N, 3072, dtype=torch.bool)
        weg = torch.zeros(3072, dtype=torch.bool)
        weg[2048:] = True
        weg[eos] = False

        def waehle(h, wo):
            z = self.kopf(h).float()
            z = torch.where(schon[wo], torch.where(z < 0, z * 1.05, z / 1.05), z)      # was schon vorkam, wird etwas unwahrscheinlicher
            z[:, weg] = -1e9
            z[n[wo] < 2, eos] = -1e9
            w = wuerfeln(z, waerme, zufall)
            c0[wo] = w
            schon[wo, w] = True

        while True:
            frei = [i for i in range(N) if wer[i] is None]
            if not leer and len(frei) >= 8:
                neu = []
                for i in frei[:16]:
                    a = next(quelle, None)
                    if a is None:
                        leer = True
                        break
                    neu.append((i, a))
                if neu:
                    wo = torch.tensor([i for i, _ in neu])
                    le = torch.tensor([a[1][0].shape[0] for _, a in neu])
                    x = torch.zeros(len(neu), int(le.max()), 2048, dtype=B16)
                    for j, (i, a) in enumerate(neu):
                        x[j, :le[j]] = a[1][0]
                        wer[i], schwanz[i], polster, codes[i], hoechst[i] = a[0], a[1][1], a[1][2], [], min(a[2], self.laenge - int(le[j]) - 2)
                    h = self.haupt.anfang(x, wo)[torch.arange(len(neu)), le - 1]
                    laenge[wo], n[wo], schon[wo], zustand[wo] = le, 0, False, h
                    waehle(h, wo)
                if len(frei) > 16 and not leer:
                    continue
            for i in range(N):
                if wer[i] is not None and (int(c0[i]) == eos or len(codes[i]) >= hoechst[i]):
                    fertig(wer[i], torch.stack(codes[i]) if codes[i] else torch.zeros(0, 16, dtype=torch.long), int(c0[i]) != eos)
                    wer[i], laenge[i], c0[i] = None, 0, 0
            an = [i for i in range(N) if wer[i] is not None]
            if not an and leer:
                return
            if not an or (N - len(an) >= 8 and not leer):
                continue
            B = max(an) + 1
            # der kleine Turm ergänzt zu jedem Code fünfzehn Feinheiten
            e = self.e0(c0[:B])
            alle, summe = [c0[:B]], e.clone()
            h = self.fein.anfang(self.bruecke(torch.stack((zustand[:B], e), 1)), torch.arange(B))[:, 1]
            for j in range(15):
                w = wuerfeln(self.koepfe[j](h), waerme, zufall)
                alle.append(w)
                ej = self.en[j](w)
                summe += ej
                if j < 14:
                    h = self.fein.schritt(self.bruecke(ej), torch.full((B,), j + 2), j + 3)
            code = torch.stack(alle, 1)
            for i in an:
                q = int(n[i])
                summe[i] += schwanz[i][q] if q < schwanz[i].shape[0] else polster
                codes[i].append(code[i])
            wo = laenge[:B].clone()
            bis = int(wo.max()) + 1
            zustand[:B] = self.haupt.schritt(summe, wo, bis, (torch.arange(bis)[None] <= wo[:, None])[:, None, None])
            laenge[:B] += 1
            n[:B] += 1
            wo = torch.tensor(an)
            waehle(zustand[wo], wo)
            for i in range(B):
                if wer[i] is None:
                    laenge[i] = 0


# ---------- Ton ----------
def snake(self, x):
    """Rechnet dasselbe wie das Original, braucht aber weniger Speicher"""
    s = torch.sin(x * torch.exp(self.alpha)[None, :, None])
    s.mul_(s).mul_((1 / (torch.exp(self.beta) + 1e-9))[None, :, None])
    return s.add_(x)


def kacheln(rechne, x, faktor, stueck, vor):
    """Kleine Stücke nacheinander, damit alles in den schnellen Zwischenspeicher des Prozessors passt. Jeder Wert hängt nur von seiner Vergangenheit ab,
    darum genügen „vor“ Werte Anlauf und das Ergebnis ist genau dasselbe"""
    y = []
    for a in range(0, x.shape[-1], stueck):
        l = min(vor, a)
        y.append(rechne(x[..., a - l:a + stueck])[..., l * faktor:])
    return torch.cat(y, -1)


class Tonwerk:
    """Macht aus Codes Ton, je Prozess auf einem Kern. Sätze derselben Stimme laufen hintereinander, das spart den Anlauf"""

    def __init__(self, modell, kerne=1):
        import qwen_tts.core.tokenizer_12hz.modeling_qwen3_tts_tokenizer_v2 as M
        from qwen_tts.inference.qwen3_tts_tokenizer import Qwen3TTSTokenizer
        M.SnakeBeta.forward = snake
        torch.set_num_threads(kerne)
        self.d = Qwen3TTSTokenizer.from_pretrained(os.path.join(modell, 'speech_tokenizer')).model.decoder.to(torch.float32).eval()

    def ton(self, codes):
        d = self.d
        x = d.pre_transformer(inputs_embeds=d.pre_conv(d.quantizer.decode(codes)).transpose(1, 2)).last_hidden_state.permute(0, 2, 1)
        for stufe in d.upsample:
            for b in stufe:
                x = b(x)
        x = d.decoder[1](d.decoder[0](x))
        x = kacheln(d.decoder[2], x, 5, 200, 20)
        x = kacheln(d.decoder[3], x, 4, 512, 25)
        return kacheln(lambda s: d.decoder[6](d.decoder[5](d.decoder[4](s))), x, 3, 1024, 40).clamp(-1, 1)

    @torch.no_grad()
    def __call__(self, liste, vor=None, stueck=600):
        """vor: Codes der Sprechprobe als Anlauf"""
        vor = vor[-25:].long() if vor is not None else torch.zeros(0, 16, dtype=torch.long)
        alles = torch.cat([vor] + [c.long() for c in liste]).clamp(min=0)
        y, a = [], 0
        while a < alles.shape[0]:
            e, l = min(a + stueck, alles.shape[0]), min(25, a)
            y.append(self.ton(alles[a - l:e].T[None])[0, 0, l * STUECK:])
            a = e
        return [t.numpy() for t in torch.cat(y)[vor.shape[0] * STUECK:].split([c.shape[0] * STUECK for c in liste])]


# ---------- Aufruf ----------
def main():
    art, modell, auftrag, ziel = sys.argv[1:5]
    with open(auftrag, encoding='utf-8') as f:
        liste = json.load(f)
    liste.sort(key=lambda a: -len(a['t']))       # ähnlich lange nebeneinander
    s, t, aus, proben, sekunden = Sprachmodell(modell), time.time(), {}, {}, [0.0]
    if art == 'klonen':
        for a in liste:
            if a['probe'] not in proben:
                proben[a['probe']] = s.stimme(a['probe'], a['probetext'])

    def sichern():
        torch.save({'codes': aus, 'proben': {p: v.ref_code for p, v in proben.items()}}, ziel + '.neu')
        os.replace(ziel + '.neu', ziel)

    def fertig(k, c, zu_lang):
        aus[k] = (c.to(torch.int16), zu_lang)
        sekunden[0] += len(c) / 12.5
        if len(aus) % 250 == 0:
            print('%d von %d Sätzen, %.0f s Ton in %.0f s' % (len(aus), len(liste), sekunden[0], time.time() - t), flush=True)
            sichern()

    s.erzeuge(((a['k'], s.klon(a['t'], proben[a['probe']]) if art == 'klonen' else s.entwurf(a['t'], a['wie']), 25 + int(len(a['t']) * 1.7)) for a in liste), fertig, saat=int(sys.argv[5]) if len(sys.argv) > 5 else 1)
    sichern()
    print('Erzeugt: %d Sätze, %.0f s Ton in %.0f s' % (len(aus), sekunden[0], time.time() - t), flush=True)


if __name__ == '__main__':
    main()
