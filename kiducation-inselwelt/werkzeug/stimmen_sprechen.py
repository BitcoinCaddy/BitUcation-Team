#!/usr/bin/env python3
"""Spricht die Sätze aus werkzeug/saetze.json und packt sie als MP3 in den Ordner stimmen/. Die Liste schreibt stimmen_sammeln.js.

    pip install qwen-tts sherpa-onnx numpy soxr soundfile            dazu das Programm ffmpeg
    python3 werkzeug/stimmen_sprechen.py MODELLE LAGER               sprechen und gegenhören
    python3 werkzeug/stimmen_sprechen.py MODELLE LAGER --packen      MP3-Pakete schreiben

Gesprochen wird nur, was in stimmen/ und stimmen-ab15/ noch fehlt. Ein paar neue Sätze dauern wenige Minuten, das meiste davon ist
Laden. Mit --alles-neu werden alle neu gesprochen, das dauert mit vier Prozessorkernen gut drei Stunden und braucht 12 GB
Arbeitsspeicher. Mit --alles-neu --nur zwick kommt nur diese eine Figur dran. LAGER ist ein Ordner für die neuen Aufnahmen in voller
Qualität. Was dort liegt, geht beim Packen vor und wird nicht noch einmal gesprochen. Man kann also jederzeit abbrechen und mit
demselben Befehl weitermachen. MODELLE enthält zwei Ordner:

    Qwen3-TTS-12Hz-1.7B-Base                      spricht. Alle Dateien von huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base (Alibaba, Lizenz Apache 2.0)
    sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8    hört gegen. Aus den Veröffentlichungen von github.com/k2-fsa/sherpa-onnx, asr-models (NVIDIA, CC BY 4.0)

Jede Figur hat eine Sprechprobe von wenigen Sekunden in werkzeug/stimmproben/. Das Modell spricht alles Weitere mit genau dieser
Stimme. Auch die Proben hat ein Computer gesprochen, das Schwestermodell Qwen3-TTS-12Hz-1.7B-VoiceDesign nach einer Beschreibung in
Worten. Es steckt also keine echte Person dahinter. Eine neue Figur bekommt so ihre Stimme:

    python3 werkzeug/stimmen_sprechen.py MODELLE LAGER --entwerfen "Eine alte, freundliche Möwe, ..." "Ein Satz, wie sie ihn sagen würde."

Heraus kommen zwölf Entwürfe, der beste zuerst. Anhören, einen nach stimmproben/ legen und in proben.json eintragen.

Jeder Satz wird von der Spracherkennung gegengehört und gemessen. Passt etwas nicht, wird er neu gesprochen und der beste Versuch
gewinnt. Bitte den Hinweis stehen lassen, dass die Stimmen vom Computer stammen, im Spiel unter „Für Erwachsene“ und in LIZENZ.txt.

Heraus kommen zwei Ordner: stimmen/ für beide Seiten und stimmen-ab15/ mit den Sätzen, die es nur in der Fassung ab 15 gibt."""
import argparse
import glob
import hashlib
import json
import os
import re
import subprocess
import sys

import numpy as np
import soundfile
import soxr

HIER = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROBEN = os.path.join(HIER, 'werkzeug', 'stimmproben')
RATE = 24000
RUNDEN = 5                # so oft wird ein misslungener Satz neu versucht
GUT = 0.12                # bis zu so vielen Strafpunkten gilt eine Aufnahme als gelungen, siehe bewerten()
EILIG = 21.0              # Zeichen in der Sekunde. Wer schneller spricht, verliert Punkte und wird beim Packen gebremst. Echte Vorleser liegen meist zwischen 15 und 19
PAUSE = 0.35              # Sekunden, die eine Pause am Komma mindestens dauern soll. Das ist die Mitte bei echten Vorlesern
SCHNELLER_AB_15 = 1.1     # Sätze, die es nur ab 15 gibt, dürfen etwas schneller sein

# ---------- Zahlen und Abkürzungen ausschreiben ----------
EINS = 'null ein zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split()
ZEHN = ' zehn zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig'.split(' ')


def zahl(n, ende='s'):
    """Ausgeschrieben, am Ende „eins“ (ende='s') oder „ein“ (ende='')"""
    if n >= 1000000:
        m, r = divmod(n, 1000000)
        return ('eine Million' if m == 1 else zahl(m) + ' Millionen') + (' ' + zahl(r, ende) if r else '')
    if n >= 1000:
        m, r = divmod(n, 1000)
        return ('' if m == 1 else zahl(m, '')) + 'tausend' + ('ein' if 100 <= r < 200 else '') + (zahl(r, ende) if r else '')      # tausendeinhundert
    if n >= 100:
        m, r = divmod(n, 100)
        return ('' if m == 1 else EINS[m]) + 'hundert' + (zahl(r, ende) if r else '')
    if n == 1:
        return 'ein' + ende
    if n < 20:
        return EINS[n]
    m, r = divmod(n, 10)
    return (EINS[r] + 'und' if r else '') + ZEHN[m]


def zahltext(z):
    ganz, _, rest = z.replace('.', '').partition(',')
    if rest:
        return zahl(int(ganz)) + ' Komma ' + ' '.join(zahl(int(c)) for c in rest)
    n = int(ganz)
    return zahl(n // 100, '') + 'hundert' + (zahl(n % 100) if n % 100 else '') if '.' not in z and 1100 <= n <= 1999 else zahl(n)


EIN = {'Ananas': 'eine', 'Drachen': 'einen', 'Fisch': 'einen', 'alter': 'ein', 'Beere': 'eine', 'Muschel': 'eine', 'Orange': 'eine', 'Kraftsuppe': 'eine', 'Perle': 'eine', 'Streifenmuschel': 'eine'}


def sprechtext(t):
    t = re.sub(r'[„“‚‘»«"]', '', t).replace('Käpt’n', 'Käptn').replace('’', '').replace('…', '...')
    t = re.sub(r'(\d+),(\d\d) Euro', lambda m: zahl(int(m[1]), '') + ' Euro ' + zahl(int(m[2])), t)
    t = re.sub(r'(kostet dich|jeden Tag) 1 Euro', r'\1 einen Euro', t)
    t = re.sub(r'(\d+)-mal', lambda m: zahl(int(m[1]), '') + 'mal', t)
    t = re.sub(r'\b19\. Jahrhundert', 'neunzehntes Jahrhundert', t)
    t = re.sub(r'\b18\. Jahrhundert', 'achtzehnten Jahrhundert', t)
    t = re.sub(r'\b(\d+)\. Becher', lambda m: {'11': 'elften', '21': 'einundzwanzigsten', '31': 'einunddreißigsten'}.get(m[1], m[1]) + ' Becher', t)
    t = re.sub(r'(?<![\d.,])1 (?=([A-Za-zäöüÄÖÜß]+))', lambda m: ('eins' if m[1] in ('von', 'und', 'die', 'ist') else 'eine' if m[1] == 'ab' else EIN.get(m[1], 'ein')) + ' ', t)
    t = re.sub(r'\d+(?:\.\d{3})*(?:,\d+)?', lambda m: zahltext(m[0]), t)
    t = t.replace('MEHR', 'Mehr').replace('AWO', 'Awo').replace('TAN', 'Tan')
    t = re.sub(r'\b([Pp])s+t\b', r'\1scht', t)     # „Psst“ klänge sonst wie „Pist“
    t = re.sub(r'([a-zäöüß])$', r'\1.', t.strip())
    return t[:1].upper() + t[1:]


# ---------- Klang ----------
def kuerzen(y):
    """Stille am Anfang und Ende weg, ein wenig bleibt stehen"""
    n = RATE // 100
    p = np.sqrt((y[:len(y) // n * n].reshape(-1, n) ** 2).mean(axis=1) + 1e-12)
    laut = np.where(p > max(p.max() * 0.012, 0.0008))[0]
    if not len(laut):
        return y
    y = y[max(0, laut[0] * n - RATE // 25): (laut[-1] + 1) * n + RATE // 9].copy()
    a, b = min(len(y), 120), min(len(y), 900)
    y[:a] *= np.linspace(0, 1, a)
    y[-b:] *= np.linspace(1, 0, b)
    return y


def spaeter(y, sekunden):
    n = int(RATE * sekunden)
    return np.concatenate([np.zeros(n, dtype=y.dtype), y])[:len(y)]


def klang(y, art, zufall):
    if not art:
        return y
    if art == 'roboter':      # kurzes Echo, das den Ton metallisch macht
        return 0.8 * y + 0.42 * spaeter(y, 0.0072) + 0.26 * spaeter(y, 0.0144)
    n = int(RATE * 0.75)      # hall
    r = zufall.standard_normal(n) * np.exp(-np.arange(n) / RATE * 7.5)
    r = np.convolve(r, np.ones(5) / 5, 'same')
    y = np.concatenate([y, np.zeros(n // 2)])
    k = 2 ** int(np.ceil(np.log2(len(y) + n)))
    h = np.fft.irfft(np.fft.rfft(y, k) * np.fft.rfft(r, k))[:len(y)]
    return y + 0.35 * h * np.sqrt((y ** 2).mean() / ((h ** 2).mean() + 1e-12))


def pegel(y):
    """Alle gleich laut: gemessen wird nur, wo wirklich gesprochen wird"""
    n = RATE // 50
    p = (y[:max(n, len(y) // n * n)].reshape(-1, n) ** 2).mean(axis=1) if len(y) >= n else np.array([(y ** 2).mean()])
    y = y * (0.105 / np.sqrt(p[p > p.max() * 0.02].mean() + 1e-12))
    s = np.abs(y)
    return np.where(s > 0.7, np.sign(y) * (0.7 + 0.25 * np.tanh((s - 0.7) / 0.25)), y).astype(np.float32)


# ---------- Gegenhören und messen ----------
class Ohr:
    def __init__(self, modelle):
        import sherpa_onnx
        h = os.path.dirname(glob.glob(modelle + '/**/joiner.int8.onnx', recursive=True)[0]) + '/'
        self.o = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=h + 'encoder.int8.onnx', decoder=h + 'decoder.int8.onnx', joiner=h + 'joiner.int8.onnx', tokens=h + 'tokens.txt', num_threads=1, model_type='nemo_transducer')
        self.vorsatz = soundfile.read(os.path.join(PROBEN, 'vorsatz.flac'), dtype='float32')[0]

    def __call__(self, y, kurz=False):
        """Was verstanden wurde und wie sicher. Einzelne Wörter hält die Erkennung gern für Englisch, darum steht dann „Das nächste deutsche Wort heißt:“ davor"""
        vor = [self.vorsatz, np.zeros(5000, np.float32)] if kurz else []
        s = self.o.create_stream()
        s.accept_waveform(16000, soxr.resample(np.concatenate([np.zeros(4000, np.float32)] + vor + [y.astype(np.float32), np.zeros(8000, np.float32)]), RATE, 16000).astype(np.float32))
        self.o.decode_stream(s)
        r = s.result
        sicher = float(np.exp(np.mean(r.ys_log_probs))) if r.ys_log_probs else 0.0
        return (re.sub(r'^.*?hei(?:ß|ss)t[:,.]?\s*', '', r.text.strip()) if kurz else r.text.strip()), sicher


HOERT = [('z. b.', 'zum beispiel'), ('captain', 'käptn'), ('capt n', 'käptn'), ('capn', 'käptn'), ('%', ' prozent '), ('€', ' euro '), ('ß', 'ss'), ('ph', 'f'), ('c', 'k'), ('th', 't'), ('y', 'i'), ('ie', 'i'), ('ah', 'a'), ('oh', 'o'), ('eh', 'e'), ('ih', 'i'), ('uh', 'u'), ('äh', 'ä'), ('öh', 'ö'), ('üh', 'ü'), ('aa', 'a'), ('ee', 'e'), ('oo', 'o'), ('dt', 't'), ('tt', 't'), ('ll', 'l'), ('mm', 'm'), ('nn', 'n'), ('ss', 's'), ('ff', 'f'), ('pp', 'p'), ('rr', 'r'), ('kk', 'k'), ('ä', 'e'), ('v', 'f'), ('w', 'f'), ('z', 's'), ('d', 't'), ('b', 'p'), ('g', 'k'), ('h', '')]


def lautschrift(t):
    """Grob nach Gehör, damit „Quiebu“ und „Quibu“ als gleich gelten"""
    t = re.sub(r'(\d+),(\d\d) ?(?:Euro|€)', lambda m: zahl(int(m[1]), '') + ' Euro ' + zahl(int(m[2])), t)
    t = re.sub(r'\d+(?:\.\d{3})*(?:,\d+)?', lambda m: zahltext(m[0]), t).lower()
    for a, b in HOERT:
        t = t.replace(a, b)
    return re.sub(r'[^a-zöü]', '', t)


def abstand(a, b):
    """Anteil falscher Laute zwischen 0 und 1"""
    a, b = lautschrift(a), lautschrift(b)
    if not a:
        return 0.0
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, z in enumerate(b, 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != z))
    return min(1.0, d[len(b)] / len(a))


def doppelt(t):
    """Wie oft ein Wort zweimal hintereinander steht. Sprechmodelle verhaspeln sich gern so"""
    return len(re.findall(r'\b(\w+)[,.!?]? \1\b', t.lower()))


def tonhoehe(y):
    """Mittlere Tonhöhe in Hertz, 0 ohne Stimme"""
    z = soxr.resample(y, RATE, 16000).astype(np.float64)
    if len(z) < 1600:
        return 0.0
    z = np.lib.stride_tricks.sliding_window_view(z, 640)[::160] * np.hanning(640)
    k = np.fft.irfft(np.abs(np.fft.rfft(z, 2048)) ** 2)[:, :1024]
    laut = np.sqrt(k[:, 0])
    k = k / (k[:, :1] + 1e-9)
    i = k[:, 36:267].argmax(axis=1) + 36
    ok = (k[np.arange(len(i)), i] > 0.6) & (laut > laut.max() * 0.15)
    return float(16000 / np.median(i[ok])) if ok.sum() > 8 else 0.0


def laengste_pause(y):
    n = RATE // 100
    p = np.sqrt((y[:len(y) // n * n].reshape(-1, n) ** 2).mean(axis=1))
    lauf = laengste = 0
    for still in p < p.max() * 0.02:
        lauf = lauf + 1 if still else 0
        laengste = max(laengste, lauf)
    return laengste / 100


def bewerten(ohr, y, text, hoehe, ab_15=False, abgebrochen=False, spielraum=5):
    """Strafpunkte: 0 ist tadellos. Gezählt werden falsche Laute, verschluckte oder doppelte Wörter, Hast, lange Löcher und eine Stimme, die nicht mehr wie die Figur klingt"""
    kurz = len(lautschrift(text)) < 14
    g, sicher = ohr(y, kurz)
    dauer = len(y) / RATE
    tempo = len(text) / max(0.2, dauer - 0.15)
    a = min(abstand(text, g), abstand(text, re.sub(r'\b1([1-9]\d\d)\b', r'1.\1', g)))      # 1100 heißt mal elfhundert, mal tausendeinhundert
    p = max(0.0, a - 0.2) if kurz else a * 2
    p += 0.3 * max(0, doppelt(g) - doppelt(text)) + (1.0 if abgebrochen else 0.0)
    if not kurz:
        p += max(0.0, 0.93 - sicher) * 2
        p += 0.06 * max(0.0, tempo - EILIG * (SCHNELLER_AB_15 if ab_15 else 1.0)) + 0.05 * max(0.0, 9.5 - tempo)
        p += max(0.0, laengste_pause(y) - 0.85) * 0.6
    elif dauer > 1.0 + len(text) * 0.11:
        p += 0.3                                    # ein einzelnes Wort darf nicht ausufern
    h = tonhoehe(y)
    if not kurz:
        p += fremd(h, hoehe, spielraum)
    return {'p': round(p, 3), 'a': round(a, 3), 'g': g, 'sicher': round(sicher, 3), 'd': round(dauer, 2), 'tempo': round(tempo, 1), 'hz': round(h)}


def fremd(hz, hoehe, spielraum):
    """Strafpunkte, wenn eine Aufnahme um mehr Halbtöne von der üblichen Stimmlage der Figur abweicht, als der Spielraum erlaubt"""
    return 0.06 * max(0.0, abs(12 * float(np.log2(hz / hoehe))) - spielraum) if hz and hoehe else 0.0


# ---------- Sprechen ----------
def lade_proben():
    """Sprechproben der Figuren: Tondatei, was darin gesprochen wird, Klang, Beschreibung. Der Stand ändert sich mit der Datei"""
    with open(os.path.join(PROBEN, 'proben.json'), encoding='utf-8') as f:
        proben = json.load(f)
    for name, p in proben.items():
        p['datei'] = os.path.join(PROBEN, name + '.flac')
        with open(p['datei'], 'rb') as f:
            p['stand'] = hashlib.sha1(f.read()).hexdigest()[:8]
    return proben


def aufnahme(lager, x, proben):
    """Dateiname im Lager. Ändert sich Text oder Stimme, entsteht eine neue Aufnahme"""
    p = proben[x['w'] or 'erzaehlerin']
    return os.path.join(lager, x['k'] + '-' + hashlib.sha1(json.dumps([sprechtext(x['t']), p['stand'], p.get('klang', '')], ensure_ascii=False).encode()).hexdigest()[:8] + '.flac')


def vorhandene():
    """Die Stücke aus den jetzigen Paketen: Schlüssel und MP3"""
    stuecke = {}
    for ordner in ('stimmen', 'stimmen-ab15'):
        wo = os.path.join(HIER, ordner)
        if not os.path.exists(os.path.join(wo, 'liste.json')):
            continue
        with open(os.path.join(wo, 'liste.json'), encoding='utf-8') as f:
            pakete = json.load(f)['pakete']
        for p in pakete:
            with open(os.path.join(wo, p[0]), 'rb') as f:
                daten = f.read()
            ab = 0
            for i in range(3, len(p), 2):
                stuecke[p[i]] = daten[ab:ab + p[i + 1]]
                ab += p[i + 1]
    return stuecke


def starte(befehl, **k):
    """Eigener Prozess, damit das große Modell danach den Speicher wieder freigibt. Ohne die Vorgaben für den Speicher geht die halbe Zeit fürs Anfordern drauf"""
    return subprocess.Popen([sys.executable] + befehl, env=dict(os.environ, MALLOC_MMAP_MAX_='0', MALLOC_TRIM_THRESHOLD_='17179869184', MALLOC_TOP_PAD_='67108864'), **k)


def modellordner(modelle, name):
    return os.path.dirname(glob.glob(os.path.join(modelle, '**', name, 'config.json'), recursive=True)[0])


def erzeugen(art, modell, auftrag, lager, zufall, kerne, extra=()):
    """Alle Aufträge sprechen lassen, dann auf allen Kernen in Ton umrechnen und prüfen. Gibt die Bewertungen zurück"""
    text = json.dumps(auftrag, ensure_ascii=False)
    codes, marke, kennung = os.path.join(lager, 'codes.pt'), os.path.join(lager, 'codes.fertig'), hashlib.sha1(text.encode()).hexdigest()
    if not os.path.exists(marke) or open(marke).read() != kennung:      # nach einem Abbruch geht es sonst mit den fertigen Codes weiter
        with open(os.path.join(lager, 'auftrag.json'), 'w', encoding='utf-8') as f:
            f.write(text)
        if os.path.exists(marke):
            os.remove(marke)
        if starte([os.path.join(HIER, 'werkzeug', 'stimmen_modell.py'), art, modell, os.path.join(lager, 'auftrag.json'), codes, str(zufall)]).wait():
            sys.exit('Das Sprachmodell ist ausgestiegen')
        with open(marke, 'w') as f:
            f.write(kennung)
    for p in [starte([os.path.abspath(__file__), MODELLE, lager, '--pruefen', '%d/%d' % (i + 1, kerne), '--modell', modell]) for i in range(kerne)]:
        if p.wait():
            sys.exit('Beim Prüfen ging etwas schief')
    ergebnis = []
    for i in range(kerne):
        with open(os.path.join(lager, 'geprueft-%d.jsonl' % (i + 1)), encoding='utf-8') as f:
            ergebnis += [json.loads(z) for z in f]
    return ergebnis


def pruefen(modelle, lager, modell, teil, nummer):
    """Ein Prozess von mehreren: Codes in Ton umrechnen, zuschneiden, gegenhören, ablegen. Erst der Ton, dann das Gehör, beides zusammen braucht zu viel Speicher"""
    import ctypes
    from stimmen_modell import Tonwerk, torch
    daten = torch.load(os.path.join(lager, 'codes.pt'))
    with open(os.path.join(lager, 'auftrag.json'), encoding='utf-8') as f:
        auftrag = {a['k']: a for a in json.load(f)}
    gruppen, lose = {}, []
    for k in sorted(daten['codes']):
        gruppen.setdefault(auftrag[k].get('probe'), []).append(k)
    for probe, l in gruppen.items():
        lose += [(probe, l[i:i + 32]) for i in range(0, len(l), 32)]
    werk, toene = Tonwerk(modell), []
    for probe, l in lose[teil - 1::nummer]:
        toene += [(k, kuerzen(y.astype(np.float64)).astype(np.float32)) for k, y in zip(l, werk([daten['codes'][k][0] for k in l], daten['proben'].get(probe))) if len(y) > RATE // 10]
    del werk
    ctypes.CDLL('libc.so.6').malloc_trim(0)
    ohr = Ohr(modelle)
    with open(os.path.join(lager, 'geprueft-%d.jsonl' % teil), 'w', encoding='utf-8') as aus:
        for k, y in toene:
            a, y = auftrag[k], y.astype(np.float64)
            m = bewerten(ohr, y, a['t'], a.get('hoehe', 0), a.get('ab15', False), daten['codes'][k][1], a.get('spielraum', 5))
            soundfile.write(os.path.join(lager, 'versuch-' + k + '.flac'), pegel(klang(y, a.get('klang', ''), np.random.default_rng(7))), RATE, format='FLAC', subtype='PCM_16')
            aus.write(json.dumps(dict(m, k=k, t=a['t']), ensure_ascii=False) + '\n')


def stimmlage(lager):
    """Die letzte Bewertung jedes Satzes und wie hoch jede Figur üblicherweise spricht, sobald es genug Aufnahmen von ihr gibt"""
    letzte, lagen = {}, {}
    if os.path.exists(os.path.join(lager, 'gehoert.jsonl')):
        with open(os.path.join(lager, 'gehoert.jsonl'), encoding='utf-8') as f:
            for z in f:
                m = json.loads(z)
                letzte[m['k'].split('~')[0]] = m
    for m in letzte.values():
        if m['hz'] and len(m['t']) > 16:
            lagen.setdefault(m['w'], []).append(m['hz'])
    return letzte, {w: float(np.median(l)) for w, l in lagen.items() if len(l) >= 30}


def sprechen(saetze, modelle, lager, kerne, alles_neu=False, nur='', portion=1500):
    os.makedirs(lager, exist_ok=True)
    proben, da, merkzettel = lade_proben(), {} if alles_neu else vorhandene(), os.path.join(lager, 'zweifel.json')
    hoehe = {n: tonhoehe(soundfile.read(p['datei'], dtype='float64')[0]) for n, p in proben.items()}
    zweifel = json.load(open(merkzettel, encoding='utf-8')) if os.path.exists(merkzettel) else {}      # was noch nicht gut genug ist: Schlüssel und Strafpunkte
    offen = [x for x in saetze if (not nur or (x['w'] or 'erzaehlerin') in nur.split(',')) and x['k'] not in da and (x['k'] in zweifel or not os.path.exists(aufnahme(lager, x, proben)))]
    print('%d Sätze zu sprechen' % len(offen), flush=True)
    letzte, ueblich = stimmlage(lager)
    for runde in range(RUNDEN):
        if runde == 1:      # Jetzt ist bekannt, wie hoch jede Figur üblicherweise spricht. Wer davon weit abweicht, kommt noch einmal dran
            letzte, ueblich = stimmlage(lager)
            schief = [x for x in saetze if (not nur or (x['w'] or 'erzaehlerin') in nur.split(',')) and x['k'] in letzte and x['k'] not in zweifel and len(x['t']) > 16 and os.path.exists(aufnahme(lager, x, proben)) and letzte[x['k']]['p'] + fremd(letzte[x['k']]['hz'], ueblich.get(x['w']), 3) > GUT]
            zweifel.update({x['k']: letzte[x['k']]['p'] + fremd(letzte[x['k']]['hz'], ueblich.get(x['w']), 3) for x in schief})
            offen += schief
            print('%d Sätze liegen neben der üblichen Stimmlage' % len(schief), flush=True)
        if not offen and runde:
            break
        for ab in range(0, len(offen), portion):
            teil = offen[ab:ab + portion]
            auftrag = []
            for x in teil:
                p = proben[x['w'] or 'erzaehlerin']
                for v in range(1 if runde == 0 else 3):
                    auftrag.append({'k': '%s~%d%d' % (x['k'], runde, v), 't': sprechtext(x['t']), 'probe': p['datei'], 'probetext': p['text'], 'klang': p.get('klang', ''), 'hoehe': ueblich.get(x['w'], hoehe[x['w'] or 'erzaehlerin']), 'spielraum': 3 if x['w'] in ueblich else 5, 'ab15': x['s'] == 'e'})
            bester = {}
            for m in erzeugen('klonen', modellordner(modelle, 'Qwen3-TTS-12Hz-1.7B-Base'), auftrag, lager, 1000 * runde + ab + 1, kerne):
                k = m['k'].split('~')[0]
                if k not in bester or m['p'] < bester[k]['p']:
                    bester[k] = m
            with open(os.path.join(lager, 'gehoert.jsonl'), 'a', encoding='utf-8') as f:
                for x in teil:
                    m = bester.get(x['k'])
                    if m and (m['p'] < zweifel.get(x['k'], 99) or not os.path.exists(aufnahme(lager, x, proben))):
                        os.replace(os.path.join(lager, 'versuch-' + m['k'] + '.flac'), aufnahme(lager, x, proben))
                        zweifel[x['k']] = m['p']
                        f.write(json.dumps(dict(m, w=x['w'], runde=runde), ensure_ascii=False) + '\n')
                    if zweifel.get(x['k'], 99) <= GUT:
                        zweifel.pop(x['k'], None)
            with open(merkzettel, 'w', encoding='utf-8') as f:
                json.dump(zweifel, f)
            for n in glob.glob(os.path.join(lager, 'versuch-*')):
                os.remove(n)
            print('Runde %d: %d von %d gesprochen, %d noch nicht gut genug' % (runde + 1, min(ab + portion, len(offen)), len(offen), len(zweifel)), flush=True)
        offen = [x for x in offen if x['k'] in zweifel or not os.path.exists(aufnahme(lager, x, proben))]
    for x in offen:
        print('Bitte anhören: %s: %s (%s Strafpunkte)' % (x['w'] or 'Erzählerin', x['t'], zweifel.get(x['k'])))


def entwerfen(modelle, lager, wie, text, kerne, anzahl=12):
    """Neue Stimme nach einer Beschreibung. Die Entwürfe liegen danach im Lager, der beste zuerst"""
    os.makedirs(lager, exist_ok=True)
    l = erzeugen('entwerfen', modellordner(modelle, 'Qwen3-TTS-12Hz-1.7B-VoiceDesign'), [{'k': 'entwurf%02d' % i, 't': sprechtext(text), 'wie': wie} for i in range(anzahl)], lager, 1, kerne)
    for i, m in enumerate(sorted(l, key=lambda m: (m['p'], abs(m['tempo'] - 15)))):
        os.replace(os.path.join(lager, 'versuch-' + m['k'] + '.flac'), os.path.join(lager, 'entwurf-%02d.flac' % (i + 1)))
        print('entwurf-%02d.flac  %.1f s, %.0f Hertz, %.1f Zeichen in der Sekunde, Strafpunkte %.2f' % (i + 1, m['d'], m['hz'], m['tempo'], m['p']))


# ---------- Packen ----------
def luft_holen(y, text):
    """An Komma und Doppelpunkt etwas mehr Luft lassen. Echte Vorleser sprechen nicht gedehnt, sie machen Pausen. Verlängert wird nur, wo die Stimme
    in der Nähe eines Satzzeichens schon absetzt, nie mitten im Wort"""
    n = RATE // 100
    p = np.sqrt((y[:len(y) // n * n].reshape(-1, n) ** 2).mean(axis=1))
    still, luecken, ab = p < max(p.max() * 0.02, 0.0008), [], None
    for i, s in enumerate(list(still) + [False]):
        if s and ab is None:
            ab = i
        elif not s and ab is not None:
            if i - ab >= 10 and ab > 8 and i < len(still) - 14:
                luecken.append((ab, i))
            ab = None
    wo = set()
    for z in re.finditer(r'[,:;]| [–-] ', text[:-1]):
        nah = [(e - a, a, e) for a, e in luecken if abs((a + e) / 2 / len(still) - (z.start() + 0.5) / len(text)) < 0.14]
        if nah:
            wo.add(max(nah)[1:])
    teile, bis = [], 0
    for a, e in sorted(wo):
        mehr = int(min(0.2, max(0.0, PAUSE - (e - a) / 100)) * RATE)
        if mehr:
            mitte = (a + e) // 2 * n
            stille = y[(a + 1) * n:(e - 1) * n]
            teile += [y[bis:mitte], np.resize(np.concatenate([stille, stille[::-1]]), mehr)]
            bis = mitte
    return np.concatenate(teile + [y[bis:]])


def bremse(text, dauer, ab_15):
    """Womit das Tempo beim Packen malgenommen wird. Nur wer wirklich hastet, wird etwas gebremst: Gedehnte Sprache klingt gemessen weniger menschlich als schnelle"""
    tempo = len(text) / max(0.2, dauer - 0.15)
    return max(0.88, EILIG / tempo) if len(text) > 15 and not ab_15 and tempo > EILIG * 1.02 else 1.0


LIZENZ = """Die Stimmen in diesem Ordner sind mit dem Computer erzeugt. Kein Mensch hat diese Sätze gesprochen.
Sie gehören zum Spiel „Die Insel ohne Geld“ von KidUcation, einem Angebot von BitUcation (bitucation.com).

Sprachmodell: Qwen3-TTS (1.7B) vom Qwen-Team bei Alibaba Cloud, Lizenz Apache 2.0. Auch die Stimmen der Figuren sind erfunden, sie sind
nach Beschreibungen in Worten entstanden und keiner echten Person nachgemacht. Bitte den Hinweis auf den Computer behalten, wo diese
Aufnahmen zu hören sind. Hergestellt mit werkzeug/stimmen_sprechen.py.
"""


def gruppe(x):
    """a: für alle, k: nur 6 bis 9, g: ab 10, e: nur ab 15"""
    return 'e' if x['s'] == 'e' else 'a' if 'k' in x['s'] and 'g' in x['s'] else 'k' if 'k' in x['s'] else 'g'


def packen(saetze, lager, ziel, guete='9', groesse=600000):
    """Ein Paket enthält Sätze aus demselben Kapitel für dieselbe Altersstufe, damit das Spiel nur lädt, was es bald braucht.
    Kapitel 91 bis 94 sind die Plaudereien der vier Welten, ab 95 steht, was überall vorkommen kann. Das kommt in kleinere Pakete"""
    from concurrent.futures import ThreadPoolExecutor

    alt, proben = vorhandene(), lade_proben()

    def kodiert(x):
        von = aufnahme(lager, x, proben)
        if not os.path.exists(von):
            return alt[x['k']]
        text = sprechtext(x['t'])
        tempo = bremse(text, soundfile.info(von).duration, x['s'] == 'e')
        nach = von[:-5] + '-v%s-%d-%d.mp3' % (guete, round(tempo * 1000), round(PAUSE * 100))
        if not os.path.exists(nach) or os.path.getmtime(nach) < os.path.getmtime(von):
            y = luft_holen(soundfile.read(von, dtype='float32')[0], text)
            # Der Kopf mit der Länge (Xing) muss sein, sonst raten manche Browser die Dauer falsch
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-'] + (['-af', 'atempo=%.4f' % tempo] if tempo < 1 else []) + ['-map_metadata', '-1', '-c:a', 'libmp3lame', '-q:a', guete, '-id3v2_version', '0', '-write_xing', '1', '-f', 'mp3', nach + '.neu'], input=y.tobytes(), check=True)
            os.replace(nach + '.neu', nach)
        with open(nach, 'rb') as f:
            return f.read()

    fehlen = [x['t'] for x in saetze if x['k'] not in alt and not os.path.exists(aufnahme(lager, x, proben))]
    if fehlen:
        sys.exit('Es fehlen noch %d Aufnahmen, zum Beispiel: %s' % (len(fehlen), fehlen[0]))
    print('%d neue Aufnahmen aus dem Lager, der Rest aus den jetzigen Paketen' % sum(os.path.exists(aufnahme(lager, x, proben)) for x in saetze))
    with ThreadPoolExecutor(4) as p:
        stuecke = dict(zip([x['k'] for x in saetze], p.map(kodiert, saetze)))
    for ordner, teil in (('stimmen', [x for x in saetze if gruppe(x) != 'e']), ('stimmen-ab15', [x for x in saetze if gruppe(x) == 'e'])):
        wohin = os.path.join(ziel, ordner)
        os.makedirs(wohin, exist_ok=True)
        for n in os.listdir(wohin):
            os.remove(os.path.join(wohin, n))
        faecher = {}
        for x in teil:
            faecher.setdefault((x['n'] // 100 + 1, gruppe(x)), []).append(x)
        pakete = []
        for (kapitel, art), l in sorted(faecher.items()):
            haufen = [[]]
            for x in l:
                if sum(len(stuecke[y['k']]) for y in haufen[-1]) > (groesse if kapitel < 95 else groesse // 2):
                    haufen.append([])
                haufen[-1].append(x)
            for i, h in enumerate(haufen):
                daten = b''.join(stuecke[x['k']] for x in h)
                name = '%02d%s%d-%s.mp3' % (kapitel, art, i + 1, hashlib.sha256(daten).hexdigest()[:8])
                with open(os.path.join(wohin, name), 'wb') as f:
                    f.write(daten)
                pakete.append([name, art, kapitel] + [q for x in h for q in (x['k'], len(stuecke[x['k']]))])
        with open(os.path.join(wohin, 'liste.json'), 'w', encoding='utf-8') as f:
            f.write('{"pakete":[\n' + ',\n'.join(json.dumps(p, separators=(',', ':')) for p in pakete) + '\n]}\n')
        with open(os.path.join(wohin, 'LIZENZ.txt'), 'w', encoding='utf-8') as f:
            f.write(LIZENZ)
        print('%s: %d Sätze in %d Paketen, %.1f MB' % (ordner, len(teil), len(pakete), sum(os.path.getsize(os.path.join(wohin, n)) for n in os.listdir(wohin)) / 1e6))


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('modelle')
    p.add_argument('lager')
    p.add_argument('--saetze', default=os.path.join(HIER, 'werkzeug', 'saetze.json'))
    p.add_argument('--kerne', type=int, default=os.cpu_count() or 4)
    p.add_argument('--packen', action='store_true')
    p.add_argument('--alles-neu', action='store_true')
    p.add_argument('--nur', default='', help='nur diese Figuren, zum Beispiel zwick,mila')
    p.add_argument('--entwerfen', nargs=2, metavar=('BESCHREIBUNG', 'PROBESATZ'))
    p.add_argument('--pruefen', help=argparse.SUPPRESS)      # ruft das Programm selbst auf
    p.add_argument('--modell', help=argparse.SUPPRESS)
    o = p.parse_args()
    MODELLE = o.modelle
    if o.pruefen:
        pruefen(o.modelle, o.lager, o.modell, *(int(q) for q in o.pruefen.split('/')))
    elif o.entwerfen:
        entwerfen(o.modelle, o.lager, o.entwerfen[0], o.entwerfen[1], o.kerne)
    else:
        with open(o.saetze, encoding='utf-8') as f:
            liste = json.load(f)
        if o.packen:
            packen(liste, o.lager, HIER)
        else:
            sprechen(liste, o.modelle, o.lager, o.kerne, o.alles_neu, o.nur)
