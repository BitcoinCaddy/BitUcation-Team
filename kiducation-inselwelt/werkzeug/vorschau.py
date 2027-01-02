#!/usr/bin/env python3
"""Macht aus den gebauten Dateien eine spielbare Vorschau für ein Artefakt bei Claude.

    python3 bauen_welt.py
    python3 werkzeug/vorschau.py ZIELORDNER [BUCHSTABE]

Es entstehen ZIELORDNER/voll/ und ZIELORDNER/kinderseite/, jeweils mit index.html und den Stimmen.
Jeder der beiden Ordner wird ein eigenes Artefakt, mit allen seinen Dateien.

Die Vorschau weicht an drei Stellen von der gebauten Datei ab, alles andere ist gleich:

  1. Kopf: eigener Titel, dahinter ein <meta name="claude:search">. Die Zeile <link rel="icon"> fehlt.
  2. Stimmen: je Kapitel nur ein Paket statt vieler kleiner, damit es weniger Dateien sind. Die Pakete
     heißen BUCHSTABE und Nummer, zum Beispiel e1.mp3. Ändern sich die Stimmen, den nächsten Buchstaben
     nehmen und die alten Dateien aus dem Artefakt entfernen. Sonst passen alte Pakete im Zwischenspeicher
     des Browsers nicht zur neuen Liste.
  3. Sicherung als Datei: Ein Artefakt darf nicht selbst herunterladen. Das Sichern läuft dort über die
     Fähigkeit „downloads“ der Plattform. Sie muss für das Artefakt erklärt sein, sonst meldet das Spiel
     „Das Sichern geht in diesem Browser leider nicht.“ Ohne die Plattform, also von der Platte oder von
     einem eigenen Server, lädt das Spiel wie immer selbst herunter. Das Laden einer Sicherung braucht
     keinen Umweg, die Dateiauswahl geht auch im Artefakt.

Die Vorschau ist nur zum Ansehen. Auf die Webseite gehören die Dateien aus fertig/.
Geprüft wird sie mit: node pruefen_welt.js vorschau
"""
import json
import os
import re
import shutil
import sys

HIER = os.path.dirname(os.path.abspath(__file__))
WURZEL = os.path.dirname(HIER)

# Text für die Suche bei Claude: zwei bis vier Sätze, unter 600 Zeichen, nur was die Seite selbst zeigt
SUCH = ('Die Insel ohne Geld ist ein Blockabenteuer über Geld auf drei Inseln und im Weltraum, in drei Fassungen '
        'für 6 bis 9, 10 bis 14 und 15 bis 99 Jahre, ab 15 mit Kämpfen. '
        'Man läuft durch eine 3D-Welt aus Würfeln, sammelt, baut, tauscht und spart, spielt 26 Kapitel und vier Nebenaufgaben '
        'und kann den Spielstand als Datei sichern. '
        'Die Welt ist von schräg oben zu sehen, mit Rucksack, Werkbank, Sammelalbum, Stimmen zum Vorlesen und freiem Spiel. '
        'Auch: Lernspiel über Geld und Bitcoin, Bauspiel, Rollenspiel, KidUcation.')
SUCH_KINDER = SUCH.replace('in drei Fassungen für 6 bis 9, 10 bis 14 und 15 bis 99 Jahre, ab 15 mit Kämpfen.',
                           'hier in der Fassung für die Kinderseite: für 6 bis 9 und 10 bis 14 Jahre, ohne Kämpfe.')
assert 'ab 15' not in SUCH_KINDER and 'ohne Kämpfe' in SUCH_KINDER and len(SUCH) < 600 and len(SUCH_KINDER) < 600

# Ordner der Vorschau, Ordner in fertig/, Titel, Text für die Suche, Ordner mit Stimmen
FASSUNGEN = (('voll', 'bitucation', 'Die Insel ohne Geld', SUCH, ('stimmen', 'stimmen-ab15')),
             ('kinderseite', 'kinderseite', 'Die Insel ohne Geld (Kinderseite)', SUCH_KINDER, ('stimmen',)))

# Steht vor dem Spiel. Antwort an das Spiel: null = keine Plattform, das Spiel lädt selbst herunter.
# true = das Sichern läuft. false = geht hier nicht. fehl wird gerufen, wenn es später doch nicht klappt.
# Lehnt der Mensch im Fenster der Plattform selbst ab, passiert nichts.
HILFE = """<script>
/* Nur in der Vorschau als Artefakt bei Claude, siehe werkzeug/vorschau.py */
(function () {
  var hilfe, frage = null;
  function da() { return !!window.claude && typeof window.claude.use === 'function'; }
  function holen() {
    if (frage || !da()) { return frage; }
    try { frage = Promise.resolve(window.claude.use('downloads')).then(function (d) { hilfe = d || null; return hilfe; }, function () { hilfe = null; return null; }); } catch (e) { hilfe = null; }
    return frage;
  }
  function sichern(d, name, text, fehl) {
    var v; try { v = d.save({ filename: name, data: text }); } catch (e) { return false; }
    Promise.resolve(v).then(function () { }, function (e) { if (!e || e.code !== 'declined') { fehl(); } });
    return true;
  }
  window.__inselSpeichern = function (name, text, fehl) {
    var f;
    if (!da()) { return null; }
    if (hilfe) { return sichern(hilfe, name, text, fehl); }
    if (hilfe === null) { return false; }
    f = holen(); if (!f) { return false; }
    f.then(function (d) { if (!d || !sichern(d, name, text, fehl)) { fehl(); } });
    return true;
  };
  holen(); window.addEventListener('load', holen);
})();
</script>
"""
FEHLTEXT = 'Das Sichern geht in diesem Browser leider nicht.'
STELLE = 'function sicherungGeben(s) {\n  var u, a; try {'
UMWEG = ('function sicherungMisslungen() { var t = \'' + FEHLTEXT + '\'; try { if (!startAn) { melde(t, \'dateiab\'); } '
         'else if (!fensterOffen || fensterOffen.e.getAttribute(\'aria-label\') === \'Spielstände\') { sicherungZeigen(t, false); } } catch (e) { } }\n'
         'function sicherungGeben(s) {\n'
         '  var vorschau = window.__inselSpeichern ? window.__inselSpeichern(sicherungName(s), sicherungText(s), sicherungMisslungen) : null; '
         'if (vorschau !== null) { return vorschau; }\n  var u, a; try {')


def ohne_umlaute(t):
    """Wie bauen_welt.py: Im Skript stehen Umlaute als \\u00E4, damit die Seite mit jeder Zeichenkodierung läuft."""
    return ''.join(c if ord(c) < 128 else '\\u%04X' % ord(c) for c in t)


def seite(quelle, titel, such):
    """Die gebaute Seite mit neuem Kopf und dem Umweg für die Sicherung."""
    text = open(quelle, encoding='utf-8').read()
    kopf, rest = text.split('<style>', 1)
    kopf, n = re.subn(r'<title>.*?</title>', '<title>' + titel + '</title>\n<meta name="claude:search" content="' + such + '">', kopf)
    assert n == 1, 'Titel nicht gefunden'
    kopf, n = re.subn(r'<link rel="icon"[^\n]*\n', '', kopf)
    assert n == 1, 'Zeile mit dem Icon nicht gefunden'
    # Ändert sich das Spiel an einer dieser Stellen, muss der Umweg angepasst werden
    assert rest.count(STELLE) == 1, 'sicherungGeben sieht anders aus als erwartet'
    assert rest.count("'" + FEHLTEXT + "'") == 2, 'Der Satz für das misslungene Sichern hat sich geändert'
    for wort in ('startAn', 'fensterOffen', 'function sicherungZeigen(', 'function melde(', ohne_umlaute("'Spielstände'")):
        assert wort in rest, wort + ' fehlt im Spiel'
    rest = rest.replace(STELLE, ohne_umlaute(UMWEG))
    i = rest.index('<script>')
    return kopf + '<style>' + rest[:i] + HILFE + rest[i:]


def stimmen(quelle, ziel, buchstabe, art):
    """Fasst die Pakete eines Kapitels zu einem zusammen. Gibt die Namen der geschriebenen Dateien zurück."""
    kapitel = {}
    for p in json.load(open(os.path.join(quelle, 'liste.json'), encoding='utf-8'))['pakete']:
        k = kapitel.setdefault(p[2], [[], b''])
        k[0] += p[3:]
        k[1] += open(os.path.join(quelle, p[0]), 'rb').read()
    os.makedirs(ziel)
    liste, namen = [], []
    for nr in sorted(kapitel):
        name = '%s%d.mp3' % (buchstabe, nr)
        open(os.path.join(ziel, name), 'wb').write(kapitel[nr][1])
        liste.append([name, art, nr] + kapitel[nr][0])
        namen.append(name)
    open(os.path.join(ziel, 'liste.json'), 'w', encoding='utf-8').write(json.dumps({'pakete': liste}, separators=(',', ':')))
    shutil.copy(os.path.join(quelle, 'LIZENZ.txt'), ziel)
    return namen + ['liste.json', 'LIZENZ.txt']


def main():
    if len(sys.argv) not in (2, 3) or (len(sys.argv) == 3 and not re.fullmatch(r'[a-z]', sys.argv[2])):
        sys.exit('Aufruf: python3 werkzeug/vorschau.py ZIELORDNER [BUCHSTABE]   (Buchstabe a bis z, sonst v)')
    ziel, buchstabe = os.path.abspath(sys.argv[1]), sys.argv[2] if len(sys.argv) == 3 else 'v'
    for name, fertig, titel, such, ordner in FASSUNGEN:
        quelle = os.path.join(WURZEL, 'fertig', fertig, 'index.html')
        if not os.path.exists(quelle):
            sys.exit(quelle + ' fehlt. Erst python3 bauen_welt.py aufrufen.')
        z = os.path.join(ziel, name)
        shutil.rmtree(z, ignore_errors=True)
        os.makedirs(z)
        open(os.path.join(z, 'index.html'), 'w', encoding='utf-8').write(seite(quelle, titel, such))
        dateien = ['index.html']
        for o in ordner:
            if not os.path.exists(os.path.join(WURZEL, o, 'liste.json')):
                print('  ' + o + '/ fehlt hier, diese Vorschau liest nicht vor')
                continue
            dateien += [o + '/' + n for n in stimmen(os.path.join(WURZEL, o), os.path.join(z, o), buchstabe, 'e' if o.endswith('15') else 'a')]
        gr = [os.path.getsize(os.path.join(z, d)) for d in dateien]
        print('%s: %d Dateien, %.1f MB, die größte %.1f MB' % (z, len(dateien), sum(gr) / 1e6, max(gr) / 1e6))


if __name__ == '__main__':
    main()
