#!/usr/bin/env python3
"""Setzt das Spiel aus den Quellen zu einer einzigen HTML-Datei zusammen.

    python3 bauen_welt.py                  schreibt fertig/index.html
    python3 bauen_welt.py --probe DATEI    schreibt eine Prüffassung, bei der man von außen an das Innere kommt
                                           (window.__welt). Für pruefen_welt.js, nie veröffentlichen

Es braucht nur Python 3, keine weiteren Pakete.
"""
import os
import re
import sys

HIER = os.path.dirname(os.path.abspath(__file__))
# Die Reihenfolge ist wichtig: Jede Datei benutzt, was weiter oben steht
SKRIPTE = [l for l in """grund ton bilder bilder3 bilder4 bloecke welt netz zeichner figuren figuren4 insel insel2 insel3 insel4 dinge laufen speichern oberflaeche handel orte spieler leute kampf inseln aufgaben sterne eingabe flaschenpost geschichte spiele2 spiele3 spiele4 kapitel kapitel2 kapitel3 kapitel4 erwachsen start""".split()]


def lies(*teile):
    with open(os.path.join(HIER, 'quelle', *teile), encoding='utf-8') as f:
        return f.read()


def nur_ascii(text):
    """Umlaute im Skript als \\uXXXX, damit die Datei auch bei falscher Kodierung stimmt."""
    def ersatz(m):
        n = ord(m.group(0))
        if n > 0xFFFF:
            n -= 0x10000
            return '\\u%04X\\u%04X' % (0xD800 + (n >> 10), 0xDC00 + (n & 0x3FF))
        return '\\u%04X' % n
    return re.sub(r'[^\x00-\x7F]', ersatz, text)


def baue(probe=False):
    js = '\n'.join(lies('js', n + '.js').rstrip('\n') for n in SKRIPTE)
    innen = '\nwindow.__welt = { ev: function (t) { return eval(t); } };' if probe else ''
    js = '(function () {\n\'use strict\';\n' + nur_ascii(js) + innen + '\n})();'
    if '</script' in js.lower():
        raise SystemExit('Im Skript steht ein schließendes script-Tag')
    seite = lies('seite.html')
    for marke, inhalt in (('{{SCHRIFT}}', lies('schrift.css').strip()), ('{{STIL}}', lies('stil.css').strip()), ('{{SKRIPT}}', js)):
        if seite.count(marke) != 1:
            raise SystemExit('Marke fehlt oder ist doppelt: ' + marke)
        seite = seite.replace(marke, inhalt)
    return seite


if __name__ == '__main__':
    probe = sys.argv[2] if len(sys.argv) == 3 and sys.argv[1] == '--probe' else None
    if len(sys.argv) > 1 and not probe:
        raise SystemExit(__doc__)
    ziel = probe or os.path.join(HIER, 'fertig', 'index.html')
    os.makedirs(os.path.dirname(os.path.abspath(ziel)), exist_ok=True)
    text = baue(bool(probe))
    with open(ziel, 'w', encoding='utf-8') as f:
        f.write(text)
    print('Geschrieben: %s (%d KB)' % (os.path.relpath(ziel, HIER) if not probe else ziel, len(text.encode('utf-8')) // 1024))
