#!/usr/bin/env python3
"""Setzt das Spiel aus den Quellen zusammen. Heraus kommen zwei Fassungen, jede ist eine einzige HTML-Datei:

    fertig/kinderseite/index.html    für kids.bitucation.com: 6 bis 9 und 10 bis 14 Jahre, ohne Kämpfe
    fertig/bitucation/index.html     für bitucation.com: dazu 15 bis 99 Jahre, mit Kämpfen

Dazu kommt fertig/bitucation-insel.zip, ein WordPress-Plugin mit der vollen Fassung und der Kachel. In WordPress
hochladen und aktivieren, dann läuft das Spiel unter bitucation.com/insel/.

    python3 bauen_welt.py                              schreibt alles
    python3 bauen_welt.py --probe DATEI [kinderseite]  schreibt eine Prüffassung, bei der man von außen an das Innere
                                                       kommt (window.__welt). Für pruefen_welt.js, nie veröffentlichen

Es braucht nur Python 3, keine weiteren Pakete.
"""
import os
import re
import sys
import zipfile

HIER = os.path.dirname(os.path.abspath(__file__))
# Die Reihenfolge ist wichtig: Jede Datei benutzt, was weiter oben steht
SKRIPTE = [l for l in """grund ton bilder bilder3 bilder4 bloecke welt netz zeichner figuren figuren4 insel insel2 insel3 insel4 dinge laufen speichern oberflaeche handel orte spieler leute kampf inseln aufgaben sterne eingabe flaschenpost geschichte spiele2 spiele3 spiele4 kapitel kapitel2 kapitel3 kapitel4 erwachsen start""".split()]


VERSION = '4.2'
STAND = '30.12.2026'
# Der einzige Unterschied im Spiel ist der Schalter MIT_KAMPF aus grund.js
SCHALTER = 'var MIT_KAMPF = 1;'
FASSUNGEN = {
    'kinderseite': {
        'kampf': 0, 'name': 'Kinderseite, ohne Kämpfe',
        'beschreibung': 'Bauen, tauschen, entdecken: Ein Blockabenteuer auf drei Inseln und im Weltraum für Kinder von 6 bis 14 Jahren. Erfinde das erste Geld, reite auf einer Schildkröte übers Meer und flieg zu den Sternen. Kostenlos, ohne Anmeldung.',
    },
    'bitucation': {
        'kampf': 1, 'name': 'bitucation.com, ab 15 mit Kämpfen',
        'beschreibung': 'Bauen, tauschen, entdecken: Ein Blockabenteuer auf drei Inseln und im Weltraum. Erfinde das erste Geld, reite auf einer Schildkröte übers Meer und flieg zu den Sternen. Für Kinder ab 6 und mit eigener Fassung für 15 bis 99. Kostenlos, ohne Anmeldung.',
    },
}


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


def baue(name, probe=False):
    fassung = FASSUNGEN[name]
    js = '\n'.join(lies('js', n + '.js').rstrip('\n') for n in SKRIPTE)
    if js.count(SCHALTER) != 1:
        raise SystemExit('Schalter fehlt oder ist doppelt: ' + SCHALTER)
    js = js.replace(SCHALTER, SCHALTER.replace('1', str(fassung['kampf'])))
    innen = '\nwindow.__welt = { ev: function (t) { return eval(t); } };' if probe else ''
    js = '(function () {\n\'use strict\';\n' + nur_ascii(js) + innen + '\n})();'
    if '</script' in js.lower():
        raise SystemExit('Im Skript steht ein schließendes script-Tag')
    seite = lies('seite.html')
    for marke, inhalt in (('{{BESCHREIBUNG}}', fassung['beschreibung']), ('{{FASSUNG}}', fassung['name']), ('{{VERSION}}', VERSION), ('{{STAND}}', STAND), ('{{SCHRIFT}}', lies('schrift.css').strip()), ('{{STIL}}', lies('stil.css').strip()), ('{{SKRIPT}}', js)):
        if seite.count(marke) != 1:
            raise SystemExit('Marke fehlt oder ist doppelt: ' + marke)
        seite = seite.replace(marke, inhalt)
    return seite


def plugin(ziel):
    """Das WordPress-Plugin. Feste Zeitangaben, damit gleicher Inhalt immer dieselbe Datei ergibt."""
    with open(os.path.join(HIER, 'wordpress', 'bitucation-insel.php'), encoding='utf-8') as f:
        php = f.read().replace('{{VERSION}}', VERSION)
    with open(os.path.join(HIER, 'webseite', 'kachel-tools-seite.html'), encoding='utf-8') as f:
        kachel = f.read()
    inhalt = [('bitucation-insel.php', php.encode('utf-8')), ('kachel.html', kachel.encode('utf-8')), ('spiel/index.html', baue('bitucation').encode('utf-8'))]
    inhalt += [(n + '/index.php', b'<?php // Hier gibt es nichts zu sehen\n') for n in ('spiel', 'stimmen')]
    stimmen = os.path.join(HIER, 'stimmen')
    for n in sorted(os.listdir(stimmen)) if os.path.isdir(stimmen) else []:
        if n.endswith(('.json', '.bin', '.txt')):
            with open(os.path.join(stimmen, n), 'rb') as f:
                inhalt.append(('stimmen/' + n, f.read()))
    with zipfile.ZipFile(ziel, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for name, daten in inhalt:
            i = zipfile.ZipInfo('bitucation-insel/' + name, (2026, 12, 30, 12, 0, 0))
            i.compress_type = zipfile.ZIP_STORED if name.endswith('.bin') else zipfile.ZIP_DEFLATED
            i.external_attr = 0o644 << 16
            z.writestr(i, daten)


if __name__ == '__main__':
    wunsch = sys.argv[1:]
    probe = len(wunsch) in (2, 3) and wunsch[0] == '--probe' and (wunsch[2:] or ['bitucation'])[0] in FASSUNGEN
    if wunsch and not probe:
        raise SystemExit(__doc__)
    for name in (wunsch[2:] or ['bitucation']) if probe else FASSUNGEN:
        ziel = wunsch[1] if probe else os.path.join(HIER, 'fertig', name, 'index.html')
        os.makedirs(os.path.dirname(os.path.abspath(ziel)), exist_ok=True)
        text = baue(name, probe)
        with open(ziel, 'w', encoding='utf-8') as f:
            f.write(text)
        print('Geschrieben: %s (%d KB)' % (ziel if probe else os.path.relpath(ziel, HIER), len(text.encode('utf-8')) // 1024))
    if not probe:
        ziel = os.path.join(HIER, 'fertig', 'bitucation-insel.zip')
        plugin(ziel)
        print('Geschrieben: %s (%d KB)' % (os.path.relpath(ziel, HIER), os.path.getsize(ziel) // 1024))
