#!/usr/bin/env python3
"""Setzt das Spiel aus den Quellen zusammen. Heraus kommen zwei Fassungen, jede ist eine einzige HTML-Datei:

    fertig/kinderseite/index.html       für kids.bitucation.com: 6 bis 9 und 10 bis 14 Jahre, ohne Kämpfe
    fertig/bitucation/index.html        für bitucation.com: dazu 15 bis 99 Jahre, mit Kämpfen

Dazu zwei WordPress-Plugins. Das erste in WordPress hochladen und aktivieren, dann läuft das Spiel unter bitucation.com/insel/.
Das zweite braucht man nur, wenn der Server die Stimmen nicht selbst holen darf:

    fertig/bitucation-insel.zip         volle Fassung und Kachel
    fertig/bitucation-insel-stimmen.zip nur die Tondateien zum Vorlesen, groß und darum nicht im Git

    python3 bauen_welt.py                              schreibt alles
    python3 bauen_welt.py --ordner kinderseite ZIEL    schreibt einen Ordner mit Spiel und Stimmen, fertig für den Webserver
    python3 bauen_welt.py --probe DATEI [kinderseite]  schreibt eine Prüffassung, bei der man von außen an das Innere
                                                       kommt (window.__welt). Für pruefen_welt.js, nie veröffentlichen

Es braucht nur Python 3, keine weiteren Pakete.
"""
import hashlib
import json
import os
import re
import sys
import zipfile

HIER = os.path.dirname(os.path.abspath(__file__))
# Die Reihenfolge ist wichtig: Jede Datei benutzt, was weiter oben steht
SKRIPTE = [l for l in """grund ton musik stimmen bilder bilder3 bilder4 bloecke welt netz zeichner figuren figuren4 insel insel2 insel3 insel4 dinge laufen speichern oberflaeche handel orte spieler leute kampf inseln aufgaben sterne eingabe flaschenpost geschichte spiele2 spiele3 spiele4 kapitel kapitel2 kapitel3 kapitel4 neben erwachsen start""".split()]
VERSION = '4.6'
STAND = '02.01.2027'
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


STIMMEN = ('stimmen', 'stimmen-ab15')


def stimmdateien():
    """Alle Dateien der beiden Stimmenordner als (ordner, name, inhalt)"""
    for ordner in STIMMEN:
        wo = os.path.join(HIER, ordner)
        for n in sorted(os.listdir(wo)) if os.path.isdir(wo) else []:
            with open(os.path.join(wo, n), 'rb') as f:
                yield ordner, n, f.read()


def packe(ziel, oben, inhalt):
    """Ein ZIP mit festen Zeitangaben, damit gleicher Inhalt immer dieselbe Datei ergibt"""
    with zipfile.ZipFile(ziel, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for name, daten in inhalt:
            i = zipfile.ZipInfo(oben + '/' + name, (2026, 12, 30, 12, 0, 0))
            i.compress_type = zipfile.ZIP_STORED if name.endswith('.mp3') else zipfile.ZIP_DEFLATED
            i.external_attr = 0o644 << 16
            z.writestr(i, daten.encode('utf-8') if isinstance(daten, str) else daten)


def plugin(ziel):
    """Das WordPress-Plugin mit Spiel und Kachel. Die Stimmen stehen nur als Liste darin, der Server holt sie auf Knopfdruck selbst"""
    php = lies('..', 'wordpress', 'bitucation-insel.php').replace('{{VERSION}}', VERSION).replace('{{QUELLE}}', lies('..', 'wordpress', 'stimmen-quelle.txt').strip())
    liste = {}
    for ordner, n, daten in stimmdateien():
        liste.setdefault(ordner, {})[n] = [len(daten), hashlib.sha256(daten).hexdigest()]
    gemerkt = os.path.join(HIER, 'wordpress', 'stimmen.json')
    if liste:
        with open(gemerkt, 'w', encoding='utf-8') as f:
            json.dump(liste, f, indent=0)
    else:       # Ohne die großen Ordner gilt die Liste vom letzten Mal, das Plugin holt die Dateien ja selbst
        print('Hinweis: Die Ordner stimmen und stimmen-ab15 fehlen hier. Das Plugin bekommt die zuletzt gemerkte Liste.')
        with open(gemerkt, encoding='utf-8') as f:
            liste = json.load(f)
    packe(ziel, 'bitucation-insel', [('bitucation-insel.php', php), ('kachel.html', lies('..', 'webseite', 'kachel-tools-seite.html')), ('stimmen.json', json.dumps(liste, indent=0)),
                                     ('spiel/index.html', baue('bitucation')), ('spiel/index.php', '<?php // Hier gibt es nichts zu sehen\n')])


def stimmenplugin(ziel):
    """Ersatzweg, falls der Server die Stimmen nicht selbst holen darf: ein zweites Plugin, das nur die Tondateien enthält"""
    packe(ziel, 'bitucation-insel-stimmen', [('bitucation-insel-stimmen.php', lies('..', 'wordpress', 'bitucation-insel-stimmen.php').replace('{{VERSION}}', VERSION))] + [(o + '/' + n, d) for o, n, d in stimmdateien()])


def schreibe(ziel, text):
    os.makedirs(os.path.dirname(os.path.abspath(ziel)), exist_ok=True)
    with open(ziel, 'w', encoding='utf-8') as f:
        f.write(text)
    print('Geschrieben: %s (%d KB)' % (os.path.relpath(ziel, HIER) if ziel.startswith(HIER) else ziel, len(text.encode('utf-8')) // 1024))


if __name__ == '__main__':
    wunsch = sys.argv[1:]
    if not wunsch:
        for name in FASSUNGEN:
            schreibe(os.path.join(HIER, 'fertig', name, 'index.html'), baue(name))
        for name, bauer in (('bitucation-insel.zip', plugin), ('bitucation-insel-stimmen.zip', stimmenplugin)):
            if bauer is stimmenplugin and not any(True for _ in stimmdateien()):
                continue
            bauer(os.path.join(HIER, 'fertig', name))
            print('Geschrieben: fertig/%s (%d KB)' % (name, os.path.getsize(os.path.join(HIER, 'fertig', name)) // 1024))
    elif wunsch[0] == '--probe' and len(wunsch) in (2, 3) and (wunsch[2:] or ['bitucation'])[0] in FASSUNGEN:
        schreibe(wunsch[1], baue((wunsch[2:] or ['bitucation'])[0], True))
    elif wunsch[0] == '--ordner' and len(wunsch) == 3 and wunsch[1] in FASSUNGEN:
        schreibe(os.path.join(wunsch[2], 'index.html'), baue(wunsch[1]))
        for ordner, n, daten in stimmdateien():
            if ordner == 'stimmen' or FASSUNGEN[wunsch[1]]['kampf']:
                os.makedirs(os.path.join(wunsch[2], ordner), exist_ok=True)
                with open(os.path.join(wunsch[2], ordner, n), 'wb') as f:
                    f.write(daten)
        print('Dieser Ordner kann so auf den Webserver: ' + wunsch[2])
    else:
        raise SystemExit(__doc__)
