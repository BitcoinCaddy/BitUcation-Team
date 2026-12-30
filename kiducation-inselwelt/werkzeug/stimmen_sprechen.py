#!/usr/bin/env python3
"""Spricht die Sätze aus werkzeug/saetze.json und packt sie als MP3 in den Ordner stimmen/. Die Liste schreibt stimmen_sammeln.js.

    pip install sherpa-onnx numpy soxr soundfile          dazu das Programm ffmpeg
    python3 werkzeug/stimmen_sprechen.py MODELLE LAGER [--teil 1/4]     sprechen und gegenhören
    python3 werkzeug/stimmen_sprechen.py MODELLE LAGER --packen         MP3-Pakete schreiben

Gesprochen wird nur, was in stimmen/ und stimmen-ab15/ noch fehlt. Sind ein paar Sätze neu, dauert das eine Minute. Mit --alles-neu
werden alle neu gesprochen, zum Beispiel nach einer Änderung an der Besetzung, das dauert eine gute Stunde. LAGER ist ein Ordner für
die neuen Aufnahmen in voller Qualität. Was dort liegt, geht beim Packen vor. MODELLE enthält zwei entpackte Archive aus den Veröffentlichungen von github.com/k2-fsa/sherpa-onnx:

    tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2       spricht (Supertone, Lizenz OpenRAIL-M)
    asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8.tar.bz2         hört gegen (NVIDIA, Lizenz CC BY 4.0)

Jeder Satz wird von der Spracherkennung gegengehört. Passt das Ergebnis nicht, wird er neu gesprochen, höchstens fünfmal, und der
beste Versuch gewinnt. Die Lizenz erlaubt gewerbliche Nutzung, verlangt aber den Hinweis, dass die Stimmen vom Computer stammen.
Der steht im Spiel unter „Für Erwachsene“ und in stimmen/LIZENZ.txt. Bitte beides stehen lassen.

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
RATE = 24000
# Besetzung: Stimme im Modell (0 bis 4 Frauen, 5 bis 9 Männer), Größe (über 1 klingt kleiner und jünger), Tempo, Klang.
# Das Tempo ist so eingestellt, dass alle etwa 14 bis 15 Zeichen in der Sekunde sprechen. Schneller kommen Sechsjährige nicht mit.
# Langsamer als LANGSAMSTENS darf das Modell nicht sprechen, sonst wiederholt es Wörter. Den Rest dehnt ffmpeg.
LANGSAMSTENS = 0.76
BESETZUNG = {
    '': (4, 1.0, 0.79, ''),
    'zwick': (1, 1.17, 0.81, ''), 'mila': (3, 1.12, 0.76, ''), 'ben': (5, 1.3, 0.87, ''), 'lin': (0, 1.17, 0.8, ''), 'noa': (2, 1.18, 0.87, ''),
    'ada': (0, 0.98, 0.82, ''), 'wolle': (4, 0.89, 0.75, ''), 'rosa': (3, 0.94, 0.74, ''), 'taler': (2, 0.98, 0.87, ''), 'yara': (1, 0.92, 0.88, ''),
    'tarik': (8, 0.98, 0.75, ''), 'jonte': (9, 0.99, 0.8, ''), 'klunker': (6, 1.0, 0.74, ''), 'sami': (5, 0.97, 0.78, ''), 'ota': (7, 0.96, 0.65, ''),
    'tilda': (0, 0.78, 0.69, ''), 'plapper': (5, 1.5, 0.85, 'rau'), 'blip': (7, 1.2, 0.69, 'roboter'), 'quibu': (8, 1.4, 0.8, 'chor'),
    'nebelkoenig': (6, 0.82, 0.72, 'hall'), 'sturmgeist': (2, 0.82, 0.8, 'hall'), 'oberlangfinger': (9, 1.12, 0.78, ''), 'nimmersatt': (6, 0.76, 0.75, 'rau'),
}
SCHNELLER_AB_15 = 1.1     # Sätze, die nur in der Fassung ab 15 vorkommen
HOECHSTENS = 17.5         # Zeichen in der Sekunde. Kurze Sätze spricht das Modell gern hastig, die werden beim Packen gedehnt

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
        return ('' if m == 1 else zahl(m, '')) + 'tausend' + (zahl(r, ende) if r else '')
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


EIN = {'Drachen': 'einen', 'Fisch': 'einen', 'alter': 'ein', 'Beere': 'eine', 'Muschel': 'eine', 'Orange': 'eine', 'Kraftsuppe': 'eine', 'Perle': 'eine', 'Streifenmuschel': 'eine'}


def sprechtext(t):
    t = re.sub(r'[„“‚‘»«"]', '', t).replace('Käpt’n', 'Käptn').replace('’', '').replace('…', '...')
    t = re.sub(r'(\d+),(\d\d) Euro', lambda m: zahl(int(m[1]), '') + ' Euro ' + zahl(int(m[2])), t)
    t = re.sub(r'(\d+)-mal', lambda m: zahl(int(m[1]), '') + 'mal', t)
    t = re.sub(r'\b19\. Jahrhundert', 'neunzehntes Jahrhundert', t)
    t = re.sub(r'\b18\. Jahrhundert', 'achtzehnten Jahrhundert', t)
    t = re.sub(r'\b(\d+)\. Becher', lambda m: {'11': 'elften', '21': 'einundzwanzigsten', '31': 'einunddreißigsten'}.get(m[1], m[1]) + ' Becher', t)
    t = re.sub(r'(?<![\d.,])1 (?=([A-Za-zäöüÄÖÜß]+))', lambda m: ('eins' if m[1] in ('von', 'und', 'die') else 'eine' if m[1] == 'ab' else EIN.get(m[1], 'ein')) + ' ', t)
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


DEHNER = 'atempo=%.4f'


def dehnen(y, faktor):
    if faktor > 0.98:
        return y
    f = ['-f', 'f32le', '-ar', str(RATE), '-ac', '1']
    a = subprocess.run(['ffmpeg', '-loglevel', 'error'] + f + ['-i', '-', '-af', DEHNER % faktor] + f + ['-'], input=y.astype(np.float32).tobytes(), stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(a, dtype=np.float32).astype(np.float64)


def spaeter(y, sekunden):
    n = int(RATE * sekunden)
    return np.concatenate([np.zeros(n, dtype=y.dtype), y])[:len(y)]


def klang(y, art, zufall):
    if not art:
        return y
    t = np.arange(len(y)) / RATE
    if art == 'roboter':      # kurzes Echo, das den Ton metallisch macht
        return 0.8 * y + 0.42 * spaeter(y, 0.0072) + 0.26 * spaeter(y, 0.0144)
    if art == 'chor':         # zwei leicht schwebende Kopien
        o = np.arange(len(y))
        eins = np.interp(o - RATE * (0.009 + 0.0016 * np.sin(2 * np.pi * 4.6 * t)), o, y)
        zwei = np.interp(o - RATE * (0.015 + 0.0024 * np.sin(2 * np.pi * 1.1 * t + 1)), o, y)
        return 0.72 * y + 0.42 * eins + 0.34 * zwei
    if art == 'rau':
        return y * (1 + 0.42 * np.sin(2 * np.pi * 46 * t + 0.8 * np.sin(2 * np.pi * 7 * t)))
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


# ---------- Sprechen und gegenhören ----------
class Sprecher:
    def __init__(self, modelle):
        import sherpa_onnx
        self.so = sherpa_onnx
        self.vorsatz = None
        s = os.path.dirname(glob.glob(modelle + '/**/duration_predictor.int8.onnx', recursive=True)[0]) + '/'
        h = os.path.dirname(glob.glob(modelle + '/**/joiner.int8.onnx', recursive=True)[0]) + '/'
        self.tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(num_threads=1, supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(
            duration_predictor=s + 'duration_predictor.int8.onnx', text_encoder=s + 'text_encoder.int8.onnx', vector_estimator=s + 'vector_estimator.int8.onnx', vocoder=s + 'vocoder.int8.onnx',
            tts_json=s + 'tts.json', unicode_indexer=s + 'unicode_indexer.bin', voice_style=s + 'voice.bin'))))
        self.ohr = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=h + 'encoder.int8.onnx', decoder=h + 'decoder.int8.onnx', joiner=h + 'joiner.int8.onnx', tokens=h + 'tokens.txt', num_threads=1, model_type='nemo_transducer')

    def sprich(self, wer, text, schritte=8, flott=1.0):
        sid, groesse, tempo, art = BESETZUNG.get(wer, BESETZUNG[''])
        tempo *= flott
        g = self.so.GenerationConfig()
        g.sid, g.num_steps, g.speed, g.extra = sid, schritte, max(LANGSAMSTENS, tempo / groesse), {'lang': 'de'}
        a = self.tts.generate(text, g)
        y = np.array(a.samples, dtype=np.float64)
        y = soxr.resample(y, a.sample_rate * groesse, RATE, quality='VHQ')   # schneller abgespielt klingt die Figur kleiner, das Tempo ist vorher ausgeglichen
        return pegel(klang(dehnen(kuerzen(y), min(1.0, tempo / groesse / LANGSAMSTENS)), art, np.random.default_rng(7)))

    def hoere(self, y, kurz=False):
        """Einzelne Wörter hält die Spracherkennung gern für Englisch. Darum steht dann ein deutscher Satz davor"""
        vor = []
        if kurz:
            if self.vorsatz is None:
                self.vorsatz = self.sprich('taler', 'Das nächste deutsche Wort heißt:')
            vor = [self.vorsatz, np.zeros(5000, np.float32)]
        s = self.ohr.create_stream()
        s.accept_waveform(16000, soxr.resample(np.concatenate([np.zeros(4000, np.float32)] + vor + [y, np.zeros(8000, np.float32)]), RATE, 16000).astype(np.float32))
        self.ohr.decode_stream(s)
        return re.sub(r'^.*?hei(?:ß|ss)t[:,.]?\s*', '', s.result.text.strip()) if kurz else s.result.text.strip()


HOERT = [('captain', 'käptn'), ('capt n', 'käptn'), ('capn', 'käptn'), ('%', ' prozent '), ('€', ' euro '), ('ß', 'ss'), ('ph', 'f'), ('c', 'k'), ('th', 't'), ('y', 'i'), ('ie', 'i'), ('ah', 'a'), ('oh', 'o'), ('eh', 'e'), ('ih', 'i'), ('uh', 'u'), ('äh', 'ä'), ('öh', 'ö'), ('üh', 'ü'), ('aa', 'a'), ('ee', 'e'), ('oo', 'o'), ('dt', 't'), ('tt', 't'), ('ll', 'l'), ('mm', 'm'), ('nn', 'n'), ('ss', 's'), ('ff', 'f'), ('pp', 'p'), ('rr', 'r'), ('kk', 'k'), ('ä', 'e'), ('v', 'f'), ('w', 'f'), ('z', 's'), ('d', 't'), ('b', 'p'), ('g', 'k'), ('h', '')]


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


def aufnahme(lager, x):
    """Dateiname im Lager. Ändert sich Text, Stimme oder Tempo, entsteht eine neue Aufnahme"""
    m = json.dumps([sprechtext(x['t']), BESETZUNG.get(x['w'], BESETZUNG['']), x['s'] == 'e'], ensure_ascii=False)
    return os.path.join(lager, x['k'] + '-' + hashlib.sha1(m.encode()).hexdigest()[:8] + '.flac')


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


def sprechen(saetze, modelle, lager, teil, nummer, alles_neu=False):
    os.makedirs(lager, exist_ok=True)
    s = None
    da = {} if alles_neu else vorhandene()
    zeilen = open(os.path.join(lager, 'gehoert-%d.jsonl' % teil), 'a', encoding='utf-8')
    for x in saetze[teil - 1::nummer]:
        text = sprechtext(x['t'])
        flott = SCHNELLER_AB_15 if x['s'] == 'e' else 1.0
        ziel = aufnahme(lager, x)
        if os.path.exists(ziel) or x['k'] in da:
            continue
        s = s or Sprecher(modelle)
        bester = None
        for v in range(5):
            y = s.sprich(x['w'], text, 8 + 2 * v, flott)
            kurz = len(lautschrift(text)) < 11
            g = s.hoere(y, kurz)
            tempo = len(text) / (len(y) / RATE)
            a = abstand(text, g) + (0.5 if not kurz and not 4 < tempo < 24 else 0) + 0.3 * max(0, doppelt(g) - doppelt(text))
            if bester is None or a < bester[0]:
                bester = (a, y, g, v + 1)
            if a <= (0.2 if kurz else 0.06):
                break
        soundfile.write(ziel + '.neu', bester[1], RATE, format='FLAC', subtype='PCM_16')
        os.replace(ziel + '.neu', ziel)
        zeilen.write(json.dumps({'k': x['k'], 'w': x['w'], 't': text, 'g': bester[2], 'a': round(bester[0], 3), 'v': bester[3], 'd': round(len(bester[1]) / RATE, 2)}, ensure_ascii=False) + '\n')
        zeilen.flush()


# ---------- Packen ----------
LIZENZ = """Die Stimmen in diesem Ordner sind mit dem Computer erzeugt. Kein Mensch hat diese Sätze gesprochen.
Sie gehören zum Spiel „Die Insel ohne Geld“ von KidUcation, einem Angebot von BitUcation (bitucation.com).

Sprachmodell: Supertonic 3 von Supertone Inc., Lizenz BigScience Open RAIL-M (18. August 2022). Der Lizenzgeber erhebt keine Rechte
an den erzeugten Aufnahmen. Die Lizenz verlangt, dass man offen sagt, dass sie vom Computer stammen. Bitte diesen Hinweis behalten.
Hergestellt mit werkzeug/stimmen_sprechen.py.
"""


def gruppe(x):
    """a: für alle, k: nur 6 bis 9, g: ab 10, e: nur ab 15"""
    return 'e' if x['s'] == 'e' else 'a' if 'k' in x['s'] and 'g' in x['s'] else 'k' if 'k' in x['s'] else 'g'


def packen(saetze, lager, ziel, guete='9', groesse=600000):
    """Ein Paket enthält Sätze aus demselben Kapitel für dieselbe Altersstufe, damit das Spiel nur lädt, was es bald braucht.
    Kapitel 91 bis 94 sind die Plaudereien der vier Welten, ab 95 steht, was überall vorkommen kann. Das kommt in kleinere Pakete"""
    from concurrent.futures import ThreadPoolExecutor

    alt = vorhandene()

    def kodiert(x):
        von = aufnahme(lager, x)
        if not os.path.exists(von):
            return alt[x['k']]
        text = sprechtext(x['t'])
        hast = len(text) / max(0.2, soundfile.info(von).duration - 0.15) / (HOECHSTENS * (SCHNELLER_AB_15 if x['s'] == 'e' else 1.0))
        dehnung = max(0.8, 1 / hast) if len(text) > 9 and hast > 1.03 else 1.0
        nach = von[:-5] + '-v%s-%d.mp3' % (guete, round(dehnung * 1000))
        if not os.path.exists(nach):
            # Der Kopf mit der Länge (Xing) muss sein, sonst raten manche Browser die Dauer falsch
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', von] + (['-af', DEHNER % dehnung] if dehnung < 1 else []) + ['-map_metadata', '-1', '-ac', '1', '-ar', str(RATE), '-c:a', 'libmp3lame', '-q:a', guete, '-id3v2_version', '0', '-write_xing', '1', '-f', 'mp3', nach + '.neu'], check=True)
            os.replace(nach + '.neu', nach)
        with open(nach, 'rb') as f:
            return f.read()

    fehlen = [x['t'] for x in saetze if x['k'] not in alt and not os.path.exists(aufnahme(lager, x))]
    if fehlen:
        sys.exit('Es fehlen noch %d Aufnahmen, zum Beispiel: %s' % (len(fehlen), fehlen[0]))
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
    p.add_argument('--teil', default='1/1')
    p.add_argument('--packen', action='store_true')
    p.add_argument('--alles-neu', action='store_true')
    o = p.parse_args()
    with open(o.saetze, encoding='utf-8') as f:
        liste = json.load(f)
    if o.packen:
        packen(liste, o.lager, HIER)
    else:
        t, n = (int(q) for q in o.teil.split('/'))
        sprechen(liste, o.modelle, o.lager, t, n, o.alles_neu)
