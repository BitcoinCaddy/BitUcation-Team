#!/usr/bin/env python3
"""Rechnet die Fischwette durch: den besten Weg und ein paar typische Spielweisen, für jede Altersstufe.

    python3 werkzeug/fischwette_rechnen.py             zeigt alles
    python3 werkzeug/fischwette_rechnen.py --pruefen   sagt nur, ob die Zahlen noch taugen (so ruft es das Prüfprogramm auf)

Die Zahlen liest es aus quelle/js/neben.js (FISCH). Wer dort Tage, Ziel oder Werkzeuge ändert, lässt danach dieses Programm laufen.

Die Regeln, wie im Spiel: Ein Tag hat drei Züge. Ein Zug ist entweder Fischen oder Bauen am nächsten Werkzeug. Mit den Händen sitzt
erst jeder dritte Griff. Ein Werkzeug braucht zwei Züge und fängt doppelt so viel wie das davor: 1, 2, 4, 8, 16 Fische je Zug.
Abends isst man einen Fisch. Wer hungrig aufwacht und nichts im Korb hat, darf erst bauen, wenn ein Fisch im Korb liegt.

Damit die Wette taugt, muss gelten:
  1. Nur mit den Händen verliert man, der Korb bleibt leer.
  2. Wer den ganzen ersten Tag mit den Händen fischt und erst danach baut, gewinnt trotzdem. Man darf sich also ausprobieren.
  3. Das erste Werkzeug allein reicht nicht.
  4. Wer immer nur den letzten Zug des Tages zum Bauen nimmt, verliert.
  5. Wer baut, sobald es geht, gewinnt.
"""
import json
import os
import random
import re
import sys
from functools import lru_cache

sys.setrecursionlimit(100000)
HIER = os.path.dirname(os.path.abspath(__file__))
STUFEN = (('k', '6 bis 9'), ('g', '10 bis 14'), ('e', '15 bis 99'))


def zahlen():
    """FISCH aus neben.js als Wörterbuch."""
    text = open(os.path.join(HIER, '..', 'quelle', 'js', 'neben.js'), encoding='utf-8').read()
    zeile = re.search(r'^var FISCH = (\{.*\});$', text, re.M).group(1)
    return json.loads(re.sub(r'(\w+):', r'"\1":', zeile).replace("'", '"'))


def welt(tage, werkzeuge, zuege, bauzuege):
    """Zustand: (Tag, Züge übrig, Korb, Stufe, Baufortschritt, hungrig, Griffe mit der Hand). Gibt die möglichen Schritte und den besten Weg."""
    def schritte(z):
        tag, rest, korb, stufe, bau, hungrig, griff = z
        if rest == 0:
            return [('nacht', (tag + 1, zuege, korb - 1, stufe, bau, False, griff) if korb >= 1 else (tag + 1, zuege, 0, stufe, bau, True, griff))]
        if stufe == 0:
            l = [('fisch', (tag, rest - 1, korb + (1 if griff == 2 else 0), 0, bau, hungrig, (griff + 1) % 3))]
        else:
            l = [('fisch', (tag, rest - 1, korb + 2 ** (stufe - 1), stufe, bau, hungrig, griff))]
        if stufe < werkzeuge and not (hungrig and korb < 1):
            fertig = bau + 1 >= bauzuege
            l.append(('bau', (tag, rest - 1, korb, stufe + 1 if fertig else stufe, 0 if fertig else bau + 1, hungrig, griff)))
        return l

    @lru_cache(maxsize=None)
    def best(z):
        if z[0] >= tage:
            return (z[2], ())
        b = (-1, ())
        for name, z2 in schritte(z):
            w, weg = best(z2)
            if w > b[0]:
                b = (w, (name,) + weg)
        return b
    return schritte, best


def spiele(schritte, tage, zuege, wahl):
    z = (0, zuege, 0, 0, 0, False, 0)
    weg = []
    while z[0] < tage:
        l = dict(schritte(z))
        a = wahl(z, l) if len(l) > 1 else list(l)[0]
        weg.append(a)
        z = l[a]
    return z[2], kurz(weg)


def kurz(weg):
    """F fischen, B bauen, das Leerzeichen ist die Nacht."""
    return ''.join('F' if a == 'fisch' else 'B' if a == 'bau' else ' ' for a in weg).strip()


def bericht(name, alter, R, zuege, bauzuege, laut):
    tage, ziel, werkzeuge = R['tage'], R['ziel'], len(R['zeug']) - 1
    schritte, best = welt(tage, werkzeuge, zuege, bauzuege)
    start = (0, zuege, 0, 0, 0, False, 0)
    hoechstens = [welt(tage, k, zuege, bauzuege)[1](start)[0] for k in range(werkzeuge + 1)]
    weisen = [
        ('nur mit den Händen', lambda z, l: 'fisch', False),
        ('bauen, sobald es geht', lambda z, l: 'bau' if 'bau' in l else 'fisch', True),
        ('Tag 1 fischen, dann bauen', lambda z, l: 'bau' if (z[0] >= 1 and 'bau' in l) else 'fisch', True),
        ('Tag 1 und 2 fischen, dann bauen', lambda z, l: 'bau' if (z[0] >= 2 and 'bau' in l) else 'fisch', None),
        ('morgens fischen, dann bauen', lambda z, l: 'fisch' if z[1] == zuege else ('bau' if 'bau' in l else 'fisch'), None),
        ('jeden zweiten Tag bauen', lambda z, l: 'bau' if ('bau' in l and z[0] % 2 == 0) else 'fisch', None),
        ('nur abends bauen', lambda z, l: 'bau' if ('bau' in l and z[1] == 1) else 'fisch', False),
        ('nur das erste Werkzeug', lambda z, l: 'bau' if (z[3] < 1 and 'bau' in l) else 'fisch', False),
    ] + [('nur bis zum Werkzeug %s' % R['zeug'][k], (lambda k: lambda z, l: 'bau' if (z[3] < k and 'bau' in l) else 'fisch')(k), None) for k in range(2, werkzeuge + 1)]
    fehler = []
    if laut:
        w, weg = best(start)
        print('== %s, %s Jahre: %d Tage, Ziel %d Fische, Werkzeuge %s' % (name, alter, tage, ziel, ', '.join(R['zeug'][1:])))
        print('   bester Weg: %d Fische | %s' % (w, kurz(weg)))
        print('   höchstens, wenn man bei Werkzeug k aufhört: ' + ', '.join(map(str, hoechstens)))
    for n, f, soll in weisen:
        korb, weg = spiele(schritte, tage, zuege, f)
        if laut:
            print('   %-34s %4d  %-9s %s' % (n + ':', korb, 'gewinnt' if korb >= ziel else 'verliert', weg))
        if soll is not None and (korb >= ziel) != soll:
            fehler.append('%s: „%s“ müsste %s, bringt aber %d von %d Fischen' % (alter, n, 'gewinnen' if soll else 'verlieren', korb, ziel))
    if laut:
        for p in (0.3, 0.5, 0.7):
            random.seed(11)
            erg = sorted(spiele(schritte, tage, zuege, lambda z, l: 'bau' if ('bau' in l and random.random() < p) else 'fisch')[0] for _ in range(3000))
            print('   Zufall, %d %% der Züge gebaut:       Mitte %d Fische, gewinnt in %d %% der Spiele' % (p * 100, erg[1500], sum(e >= ziel for e in erg) / 30))
        print()
    return fehler


def main():
    laut = '--pruefen' not in sys.argv
    F = zahlen()
    fehler = []
    for name, alter in STUFEN:
        fehler += bericht(name, alter, F[name], F['zuege'], F['bau'], laut)
    if fehler:
        print('Die Fischwette taugt so nicht:\n  ' + '\n  '.join(fehler))
        sys.exit(1)
    print('Fischwette: Die Zahlen taugen in allen drei Altersstufen.')


if __name__ == '__main__':
    main()
