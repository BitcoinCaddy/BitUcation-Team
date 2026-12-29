#!/usr/bin/env python3
"""Baut KidUcation aus quelle/ zu einer einzigen, eigenständigen HTML-Seite.

    python3 bauen_v3.py                  schreibt fertig/index.html
    python3 bauen_v3.py --gleich DATEI   vergleicht den Bau zusätzlich Byte für Byte mit DATEI
    python3 bauen_v3.py --probe DATEI    schreibt nur eine Prüffassung nach DATEI, bei der man von außen an das Innere
                                         kommt (window.__kid). Für die drei .js-Programme daneben, nie veröffentlichen

Es braucht nur Python 3, keine weiteren Pakete.
"""
import os
import sys

HIER = os.path.dirname(os.path.abspath(__file__))
QUELLE = os.path.join(HIER, 'quelle')

# Reihenfolge ist wichtig: Daten müssen da sein, bevor sie benutzt werden.
STILE = ['stil.css', 'stil-v3.css']
SKRIPTE = [
    'bilder.js',
    'logos.js',
    'bilder-insel2.js',
    'bilder-insel3.js',
    'bilder-sterne.js',
    'inhalte-insel1.js',
    'inhalte-insel2.js',
    'inhalte-insel3.js',
    'inhalte-sterne.js',
    'kistenfragen.js',
    'blaetter.js',
    'blaetter-insel3-sterne.js',
    'kern.js',
    'gesamtkarte.js',
    'spiele-insel1.js',
    'codes-pass-druck.js',
    'helfer.js',
    'spiele-insel2.js',
    'spiele-insel3.js',
    'spiele-sterne.js',
    'kiste.js',
    'start.js',
]


def lies(*teile):
    with open(os.path.join(QUELLE, *teile), encoding='utf-8', newline='') as f:
        return f.read()


def ohne_letzten_umbruch(text):
    return text[:-1] if text.endswith('\n') else text


def nur_ascii(text):
    """Umlaute im Skript werden zu \\uXXXX. So kann keine falsche Zeichenkodierung sie zerstören."""
    aus = []
    for z in text:
        n = ord(z)
        if n < 128:
            aus.append(z)
        elif n < 0x10000:
            aus.append('\\u%04x' % n)
        else:
            n -= 0x10000
            aus.append('\\u%04x\\u%04x' % (0xD800 + (n >> 10), 0xDC00 + (n & 0x3FF)))
    return ''.join(aus)


def baue():
    stil = ohne_letzten_umbruch(''.join(lies(n) for n in STILE))
    skript = ohne_letzten_umbruch(''.join(lies('js', n) for n in SKRIPTE))
    seite = lies('seite.html')
    for marke, inhalt in (('{{SCHRIFT}}', ohne_letzten_umbruch(lies('schrift.css'))), ('{{STIL}}', stil), ('{{SKRIPT}}', nur_ascii(skript))):
        if seite.count(marke) != 1:
            raise SystemExit('Marke %s fehlt in seite.html oder steht mehrfach darin' % marke)
        seite = seite.replace(marke, inhalt)
    return seite


def probe(seite):
    ende = seite.rindex('})();\n</script>')
    namen = 'S E BILD WER INSELN SPIEL TRUHE WITZE WOERTER BLATTSTIL LANDMARKE WELTPLATZ zeige zeigeOrt nullen macheCode leseCode blatt blattLoesungen arbeitsblatt urkunde weltbild kleineKarte'
    return seite[:ende] + 'window.__kid = { ' + ', '.join('%s: %s' % (n, n) for n in namen.split()) + ' };\n' + seite[ende:]


def main():
    seite = baue()
    if '--probe' in sys.argv:
        ziel = sys.argv[sys.argv.index('--probe') + 1]
        with open(ziel, 'w', encoding='utf-8', newline='') as f:
            f.write(probe(seite))
        print('Prüffassung geschrieben: %s' % ziel)
        return
    ziel = os.path.join(HIER, 'fertig', 'index.html')
    os.makedirs(os.path.dirname(ziel), exist_ok=True)
    with open(ziel, 'w', encoding='utf-8', newline='') as f:
        f.write(seite)
    print('Geschrieben: %s (%d KB)' % (os.path.relpath(ziel, HIER), len(seite.encode('utf-8')) // 1024))
    if '--gleich' in sys.argv:
        andere = sys.argv[sys.argv.index('--gleich') + 1]
        with open(andere, encoding='utf-8', newline='') as f:
            if f.read() == seite:
                print('Byte für Byte gleich mit %s' % andere)
            else:
                raise SystemExit('NICHT gleich mit %s' % andere)


if __name__ == '__main__':
    main()
