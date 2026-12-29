# KidUcation Inselwelt: Übergabe

„Die Insel ohne Geld“ ist ein neues, eigenes Spiel neben der bisherigen Kinderwelt. Stand: 30.12.2026, Version 1.0. **Es ist noch nicht live.**

Es ist eine Blockwelt zum Abbauen und Bauen, von schräg oben gesehen und Feld für Feld begehbar. Das Kind strandet auf der Muschelinsel. Geld gibt es dort nicht. Bis es ein eigenes Boot hat, erlebt es selbst, warum Menschen Geld erfunden haben.

## Zum Einfügen in den anderen Claude-Account

```text
Ich habe in einem anderen Claude-Account ein neues KidUcation-Spiel gebaut: „Die Insel ohne Geld“, eine Blockwelt zum Bauen und Entdecken.

Repo (öffentlich): https://github.com/BitcoinCaddy/BitUcation-Team
Branch: claude/serene-thompson-f4zhv0
Ordner: kiducation-inselwelt
Falls du nicht an das Repo kommst, hänge ich dir das ZIP an.

Lies zuerst kiducation-inselwelt/UEBERGABE.md. Danach:
1. Übernimm den Ordner in unser Repo, neben kiducation. An unserem bisherigen Spiel ändert sich dadurch nichts.
2. Lass das Prüfprogramm laufen und sag mir, ob alles stimmt.
3. Zeig mir, wie du es auf der Website einbauen würdest: Adresse, Knopf auf der Startseite, Absatz auf der Elternseite, Satz für den Datenschutz. Stell erst live, wenn ich Ja sage.
```

## Was in den sieben Kapiteln passiert

| Kapitel | Das Kind … | Darum geht es |
|---|---|---|
| 1 Die Insel ohne Geld | tauscht sich über vier (6 bis 9) oder sechs (10 bis 14) Leute zu einer Axt durch | Tauschen klappt nur, wenn der andere genau das will, was man hat |
| 2 Ein Dach über dem Kopf | fällt Bäume, sägt Bretter, baut ein Haus und ein Bett | Arbeit schafft Wert |
| 3 Womit sollen wir bezahlen? | probiert Palmblätter, Äpfel, dicke Steine und Streifenmuscheln als Geld wirklich aus | Geld muss selten, haltbar und leicht zu tragen sein und alle müssen es annehmen |
| 4 Die Zeithöhle | gräbt altes Geld aus: je tiefer, desto älter | Geschichte des Geldes |
| 5 Der Muschelregen | wird mit allen zusammen reich, dann kostet alles das Doppelte | Mehr Geld macht nicht mehr Brot |
| 6 Das Inselbuch | erwischt Käpt’n Klunker beim Schummeln und verteilt gleiche Bücher an alle | Wer passt auf die Liste auf? Mit Bankkonto und Bitcoin im Vergleich, nur ab 10 Jahren |
| 7 Dein Boot | spart auf ein Segel, obwohl ein Eisstand lockt | Sparen und selbst entscheiden |

Der Grundgedanke: Eigenschaften von Geld sind hier Spielregeln. Äpfel verderben im Rucksack über Nacht. Dicke Steine machen das Kind langsam. Palmblätter kann jeder endlos pflücken. Die Preise in den Läden hängen wirklich daran, wie viele Muscheln es auf der Insel gibt.

Daneben gibt es „Frei bauen“ ohne Aufgaben, eine Flaschenpost am Strand mit den Rätseln und Witzen aus der Schatzkiste und eine Truhe auf einer Sandbank, zu der man eine Brücke bauen muss.

## Ordner und Befehle

| Pfad | Inhalt |
|---|---|
| `fertig/index.html` | das ganze Spiel, eine Datei ohne externe Aufrufe (395 KB, komprimiert 134 KB) |
| `quelle/` | alle Quellen, nur hier etwas ändern |
| `bauen_welt.py` | baut das Spiel, braucht nur Python 3 |
| `pruefen_welt.js` | prüft alles, braucht Node und Playwright mit Chromium |

```bash
python3 bauen_welt.py
```

```bash
node pruefen_welt.js
```

Das Prüfprogramm baut das Spiel neu und braucht etwa eine Minute. Ein Roboter spielt dabei die ganze Geschichte in beiden Altersstufen durch, einmal auch mit Speichern und Laden nach jedem Schritt. Vier „Affen“ tippen, graben, verkaufen und werfen weg, wie sie wollen. Danach muss die Geschichte trotzdem noch zu schaffen sein. Einzelne Teile gehen auch, zum Beispiel `node pruefen_welt.js daten geschichte`. Mit `LAUT=1` davor sieht man jeden Schritt. Meldet ein Affe einen Fehler, wiederholt `SAAT=123456` mit seiner Nummer genau diesen Lauf.

## Wo was steht

Alle Skripte in `quelle/js/` werden in der Reihenfolge aus `bauen_welt.py` aneinandergehängt und teilen sich einen Namensraum.

| Inhalt | Datei |
|---|---|
| **Geschichte: alle Texte, Kapitel, Lernkarten, Plaudereien** | `kapitel.js` |
| Triebwerk der Geschichte, Hausbau nach Plan, Museum, Boot | `geschichte.js` |
| Tauschen, Läden, Preise, Geldmenge | `handel.js` |
| Dinge, Rucksack, Rezepte | `dinge.js` |
| Rätsel und Witze der Flaschenpost | `flaschenpost.js` |
| Blöcke und ihre Oberflächen | `bloecke.js` |
| Aufbau der Insel, Häuser, Höhle, Bäume | `insel.js` |
| Figuren und Tiere | `figuren.js`, Verhalten in `leute.js` |
| Sammeln, Fällen, Abbauen, Bauen, Tageszeit | `spieler.js` |
| Laufen und Wegfindung | `laufen.js` |
| Maus, Finger, Tasten | `eingabe.js` |
| Rucksack, Gespräche, Menü, Meldungen | `oberflaeche.js` |
| Bett, Truhe, Glocke | `orte.js` |
| Licht, Netze, Zeichnen mit WebGL | `welt.js`, `netz.js`, `zeichner.js` |
| Spielstände | `speichern.js` |
| Kamera, Karte, Startbildschirm, Hauptschleife | `start.js` |
| Zeichnungen und Gesichter aus der ersten Kinderwelt | `bilder.js` |

## Regeln, die weiter gelten

- **Eine Datei, keine externen Aufrufe**, keine Bibliotheken, altes JavaScript (ES5) für ältere Schul-Tablets.
- **Neue Blöcke in `bloecke.js` nur ganz hinten anhängen.** Spielstände merken sich die Nummern. Dasselbe gilt für neue Schritte in `kapitel.js`: Sobald das Spiel live ist, verschiebt ein neuer Schritt in der Mitte alle Spielstände dahinter. Dann `VERSION` in `speichern.js` erhöhen, alte Stände werden dann nicht mehr angeboten.
- **Sprache** wie bisher: du-Form, sehr kurze Sätze, „…“ als Anführungszeichen, keine Gedankenstriche. Der vierte Wert einer Gesprächszeile erscheint nur bei 10 bis 14.
- **Haltung** wie bisher: Vorteile und Nachteile nennen, niemanden überreden. In der Geschichte kommt Bitcoin nur in der Altersstufe 10 bis 14 vor: als Fundstück, auf zwei Lernkarten und dort im Vergleich mit dem Bankkonto. In der Flaschenpost stecken fünf Bitcoin-Rätsel aus der bisherigen Schatzkiste, zwei davon auch für Jüngere.
- **Keine Kämpfe, kein Chat, keine anderen Spieler, keine Käufe.**
- **Nicht mit „Minecraft“ oder „Tibia“ werben.** Das sind geschützte Namen. „Blockwelt“ oder „Bauabenteuer“ sagt dasselbe.

## Live stellen

1. **Adresse:** zum Beispiel `kids.bitucation.com/insel/`. Dort `fertig/index.html` ablegen, mehr Dateien gibt es nicht.
2. **Knopf auf der Startseite der Kinderwelt:** „Neu: Die Insel ohne Geld“. Das bisherige Spiel bleibt, wie es ist. Es passt besser in eine Schulstunde und hat Arbeitsblätter.
3. **Elternseite:** Dort steht sinngemäß, dass nichts gespeichert wird. Für dieses Spiel stimmt das nicht mehr, siehe nächster Punkt.
4. **Datenschutz:** Ein Haus zu bauen, das beim Schließen verschwindet, wäre Quatsch. Deshalb legt das Spiel bis zu drei Spielstände im Browser des Geräts ab (Local Storage, Schlüssel `kiducation-inselwelt-1` bis `-3` und `-ton`). Übertragen wird nichts. Entwurf für die Datenschutzerklärung, bitte prüfen lassen:

   > Beim Spiel „Die Insel ohne Geld“ speichert dein Browser den Spielstand auf deinem Gerät (Local Storage), damit du später weiterspielen kannst. Diese Daten werden nicht an uns oder andere übertragen. Du kannst sie auf dem Startbildschirm des Spiels oder in den Browsereinstellungen löschen.

5. Einmal auf einem echten Tablet und einem Handy anspielen, bevor der Knopf sichtbar wird.

## Geprüft

- **Chromium, Firefox 162 und WebKit 2.52** (die Technik von Safari): ganze Geschichte in beiden Altersstufen.
- **Bedienung** mit Maus, Tastatur und Finger, 25 Ansichten auf fünf Bildschirmgrößen von 320 bis 1280 Pixeln.
- **Sackgassen:** über 200 zufällige Durchläufe. Alles, was dabei hängen blieb, ist behoben.
- **Rechenzeit:** Mit sechsfach gebremstem Prozessor braucht ein Bild rund 2,5 Millisekunden. Läuft es trotzdem ruckelig, macht das Spiel das Bild von selbst etwas gröber.

## Nicht geprüft

- **Kein Kind hat es bisher gespielt.** Ein Roboter merkt nicht, ob etwas Spaß macht, zu viel Text hat oder langweilig wird.
- Echte Tablets, vor allem ältere. Die Rechenzeit ist gemessen, die Grafikkarte nicht.
- Wie die Töne klingen und wie gut die Vorlesestimme verschiedener Geräte ist.
- Die Spieldauer. „Ein bis zwei Stunden“ ist geschätzt.

## Offen und kritisch

- **Für Sechsjährige ist es viel Text.** Es gibt einen Vorlesen-Knopf an jedem Gespräch und „Alles vorlesen“ auf dem Startbildschirm. Ob das reicht, zeigen nur Kinder.
- **Zwei Spiele heißt doppelte Pflege.** Erst testen, welches Kinder lieber spielen, dann weiterbauen.
- **Wer schlecht sieht, kann diese Welt nicht spielen.** Dafür bleibt die bisherige Kinderwelt.
- **Freitext gibt es absichtlich nicht**, also auch keine Namen und keine beschreibbaren Schilder. So entstehen keine persönlichen Daten.

## Wie es weitergehen könnte

Am sinnvollsten zuerst Rückmeldungen von Kindern einbauen. Danach bietet sich die Papageieninsel an: Das Boot ist schon da, der Schluss kündigt die Reise an. Ihre Themen passen gut zu Spielregeln, zum Beispiel ein Saftstand mit Kosten und Gewinn, Klunkers Kaufhaus mit Werbetricks oder die Brücke, die alle gemeinsam bezahlen.

Dafür braucht es:

1. eine zweite Insel wie `inselBauen()` in `insel.js` und eine Auswahl, welche Insel gerade geladen ist (die Spielstände brauchen dann je Insel eine eigene Liste der Änderungen)
2. neue Leute in `LEUTE` in `figuren.js`, ihre Plätze in `leute.js`, ihre Gesichter in `WER` in `bilder.js`
3. neue Kapitel in `KAPITEL` in `kapitel.js`. Am Anfang der Datei `geschichte.js` steht, was ein Schritt alles haben kann
4. neue Handgriffe für den Roboter in `pruefen_welt.js`, sonst bleibt er im neuen Kapitel stehen
