# KidUcation Inselwelt: Übergabe

„Die Insel ohne Geld“ ist ein eigenes Spiel neben der bisherigen Kinderwelt. Stand: 02.01.2027, Version 4.8. Die volle Fassung läuft unter **bitucation.com/insel/**, dort am Abend des 1.1.2027 in Version 4.4. Die Kinderfassung ist noch nicht live.

Es ist eine Blockwelt zum Abbauen und Bauen, von schräg oben gesehen und Feld für Feld begehbar. Auf der **Muschelinsel** erlebt man, warum Menschen Geld erfunden haben. Auf der **Papageieninsel** geht es darum, wie man damit umgeht. Die **Schildkröteninsel** zeigt, wie Bank, Versicherung und Zentralbank funktionieren. In der **Sternenwelt** gibt es ein Geld ohne Chef, das Bitcoin ähnelt. Zwischen den Inseln fährt ein Boot, zu den Sternen fliegt eine Rakete.

Es gibt drei Altersstufen: 6 bis 9, 10 bis 14 und **15 bis 99**. Nur in der letzten wird gekämpft.

**Entschieden am 30.12.2026: Kinderseite ohne Kämpfe, volle Fassung auf bitucation.com.** Deshalb entstehen aus denselben Quellen zwei Fassungen:

| Was | Wohin | Altersstufen |
|---|---|---|
| `fertig/kinderseite/index.html` und daneben der Ordner `stimmen/` | kids.bitucation.com | 6 bis 9 und 10 bis 14, ohne Kämpfe |
| `fertig/bitucation-insel.zip`, ein WordPress-Plugin | bitucation.com | dazu 15 bis 99, mit Kämpfen |

Das Spiel selbst ist eine einzige HTML-Datei. In `stimmen/` und `stimmen-ab15/` liegen die gesprochenen Sätze zum Vorlesen. Ohne diese Ordner läuft es auch, dann liest die Stimme des Geräts.

## Zum Einfügen in den anderen Claude-Account

```text
Ich habe in einem anderen Claude-Account ein neues KidUcation-Spiel gebaut: „Die Insel ohne Geld“, eine Blockwelt zum Bauen und Entdecken mit drei Inseln, einer Weltraumwelt, 26 Kapiteln und vier Nebenaufgaben. Es gibt drei Altersstufen: 6 bis 9, 10 bis 14 und 15 bis 99. Nur in der letzten wird gekämpft.

Auf unsere Kinderseite kommt nur die Fassung ohne Kämpfe: fertig/kinderseite/index.html und daneben der Ordner stimmen. Die volle Fassung aus fertig/bitucation und der Ordner stimmen-ab15 gehören auf bitucation.com und nie auf die Kinderseite.

Repo (öffentlich): https://github.com/BitcoinCaddy/BitUcation-Team
Branch: claude/serene-thompson-f4zhv0
Ordner: kiducation-inselwelt
Falls du nicht an das Repo kommst, hänge ich dir das ZIP an. Darin fehlen nur die Stimmen, die sind zu groß.

Lies zuerst kiducation-inselwelt/UEBERGABE.md. Danach:
1. Übernimm den Ordner in unser Repo, neben kiducation. Gibt es ihn dort schon, ersetze ihn ganz. An unserem bisherigen Spiel ändert sich dadurch nichts.
2. Lass das Prüfprogramm laufen und sag mir, ob alles stimmt.
3. Zeig mir, wie du die Fassung ohne Kämpfe auf der Kinderseite einbauen würdest: Adresse, Knopf auf der Startseite, Absatz auf der Elternseite, Satz für den Datenschutz. Stell erst live, wenn ich Ja sage.
4. Führ mich danach Schritt für Schritt durch das Installieren des WordPress-Plugins auf bitucation.com und das Einfügen der Kachel auf der Tools-Seite.
```

## Neu in Version 4.8

Vier Wünsche nach dem Spielen auf dem Handy am 02.01.2027, einer davon mit Video.

- **Unter Bäumen wird es nicht mehr schwarz.** Auf der Muschelinsel wurde unter einem Baum bei Bens Werkstatt der ganze Bildschirm dunkel, nur drei mal drei Felder blieben hell. Zwei Dinge kamen zusammen: Beim Bau der Insel waren drei Findlinge auf einer Baumkrone gelandet. Und ein einzelner Stein über dem Kopf galt schon als Höhlendecke. Jetzt landen Findlinge nicht mehr auf Kronen (`insel.js`). Höhle ist nur noch, wo harter Fels oder Erz oder mindestens zwei Blöcke aus der Natur über dem Kopf liegen (`hoehleUeber` in `zeichner.js`). Dieselbe Regel behebt einen zweiten Fall: Unter dem Türsturz aus Stein an Lins Zelt auf der Schildkröteninsel wurde es auch schwarz. Die echten Höhlen sind, wie sie waren.
- **Weggelegtes bleibt einen Tag liegen.** „Eins weglegen“ im Rucksack hat das Stück bisher gelöscht. Jetzt liegt es als Bündel neben der Figur am Boden, weitere Stücke kommen ins selbe Bündel. Man hebt es mit „Nehmen“ oder durch Antippen wieder auf. Im Vorbeilaufen bleibt es liegen, anders als Muscheln oder Stöcke. Nach 24 Spielstunden ist es weg und das Spiel sagt es. Die Stunden laufen beim Schlafen und auf einer anderen Insel weiter.
- **Was dabei mitbedacht ist:** Essen wird am Boden nicht frischer, das Bündel merkt sich, von welchem Tag es ist. Wo nach Plan gebaut wird und auf Beeten landet kein Bündel. Liegt doch eins im Weg, kommt der Inhalt beim Bauen nach Plan und beim Weggraben des Bodens zurück in den Rucksack. Ist ringsum kein Platz, bleibt das Stück im Rucksack und das Fenster sagt warum.
- **Technik dazu:** Das Bündel ist ein neuer Block ganz hinten in `bloecke.js`. Sein Inhalt steht wie bei einer Truhe in `truhen`. Wann es verschwindet, steht in `spiel.liegt` als `[x, y, z, Stunde]`, bei Essen dahinter der Tag, zum Beispiel `{ apfel: 3 }`. Die Liste gehört zur Insel und reist nicht mit. Alte Spielstände haben sie nicht, das ist erlaubt. `spielzeit()` in `dinge.js` zählt die Stunden ab sechs Uhr morgens, denn die Tageszahl springt erst dann oder beim Aufwachen weiter.
- **Der Schlafplatz ist gekennzeichnet.** Auf der Karte sitzt ein kleines Bett über „Deine Hütte“, in der Sternenwelt über dem neuen Namen „Deine Kapsel“. Dasselbe Bett sitzt draußen auf dem Dach. Es zeigt jedes Bett, in dem das Kind schlafen darf, also auch ein selbst aufgestelltes auf der Muschelinsel. Steht dort kein Name auf der Karte, steht „Dein Bett“ dabei.
- **Knopf „Zum Bett“:** Ist die Karte offen, liegt er groß unten in der Mitte und heißt „Zum Bett laufen“. Draußen erscheint er von der Dämmerung um 19 Uhr bis zum Morgen über dem Knopf zum Drehen. Ein Druck, und die Figur läuft hin. Am Bett wartet wie immer „Schlafen“, von selbst legt sie sich nicht hin. Die ersten beiden Male erklärt eine Meldung den neuen Knopf. Wer schon am Bett steht, sieht ihn nicht. Alles dazu steht in `orte.js` unter „Der Schlafplatz“.
- **Ruhigere Nächte, nur 15 bis 99.** Draußen sind höchstens zwei Gegner auf einmal unterwegs, ab Stufe 4 drei. Vorher waren es zwei bis vier. Nach jedem neuen Gegner ist 15 Sekunden Ruhe, ab Stufe 2 sind es 12 und ab Stufe 4 noch 9,5. Vorher waren es 7, 5 und 3,7. Gemessen: Wer jeden Gegner nach acht Sekunden besiegt, trifft in einer Nacht auf Stufe 1 noch 12 statt 26, auf Stufe 3 sind es 15 statt 36 und ab Stufe 6 sind es 19 statt 49. Eine Grenze für die ganze Nacht gibt es weiter nicht. Höhlen und die Kämpfe der Geschichte sind unverändert.
- **Die Endgegner sind gleich schwer geblieben.** Simulierte Spieler kommen beim Steinriesen mit Stufe 2,8 an und beim Nebelkönig mit 4,0, wie vorher. In der Sternenwelt treffen sie nachts 11 statt 28 Gegner und stehen vor dem Nimmersatt mit Stufe 8,1 statt 8,9. Öfter verloren haben sie dort nicht.
- **Ein alter Fehler beim Laden ist behoben.** Eine Sicherung darf Felder leer lassen. Beim Laden wurde das Leere aber als Wert übernommen. Dann griff zum Beispiel die Flut in Kapitel 5 in Kassen, die es nicht gab, und die Reise auf eine Insel, von der nur die Welt gespeichert war, brach ab. Echte Spielstände haben solche Felder nicht. Gefunden hat es der Prüfteil mit den zufällig verfälschten Dateien, weil der Spielstand jetzt ein Feld mehr hat und der Zufall deshalb andere Stellen traf. Der Fehler steckte seit 4.6 darin. Jetzt gilt: Leer heißt „wie in einem neuen Spiel“ (`geldHeil` und `laden2` in `speichern.js`).
- **Prüfprogramm:** zwei neue Teile. `weglegen` (79 Prüfungen) legt mit echten Tipps weg, läuft darüber, hebt auf, lässt einen ganzen Tag mit laufender Uhr vergehen, schläft, speichert, lädt, wechselt die Insel, baut nach Plan und gräbt. `nacht` (210 Prüfungen) prüft Karte, Knopf und den Weg zum Bett auf fünf Bildschirmgrößen, läuft von 103 Orten der drei Welten los, zählt die Gegner einer Nacht und sucht auf allen vier Welten nach Steinen auf Baumkronen und nach falschen Höhlen. Im Teil `sicherung` gibt es einen Spielstand mit lauter leeren Feldern.
- **Gegenproben:** 18 Stellen der Quellen waren einzeln verfälscht, 17 davon meldet das Prüfprogramm. Die achtzehnte ist ein Sicherheitsnetz, das auf den vier Welten nie gebraucht wird: Reicht die Wegsuche nicht bis zum Bett, sucht die Figur vom nächsten Punkt aus weiter.
- **Satzliste vollständiger:** Sieben neue Sätze sind gesprochen. Dazu zwei alte Lücken: Bei „Du hast 8 von 9 Schildern richtig durchschaut“ und bei den zwölf geheimen Wörtern standen nur die Fassungen in der Liste, die ein Roboter zufällig getroffen hatte. Jetzt trägt der Sammler alle ein. Zwei Aufnahmen fehlten ganz. Vier lagen nur im Ordner ab 15 und fehlten damit auf der Kinderseite.

## Neu in Version 4.7

- **Die Fischwette ist jetzt zum Selberfischen.** Vorher wählte man je Tag einen Knopf aus einer Liste. Jetzt tippt man in eine Bucht mit Fischen. Ein Tag hat sechs Stunden und jedes Tippen kostet zwei: fischen oder am nächsten Werkzeug bauen. Mit den Händen entwischt der Fisch zweimal, erst der dritte Griff sitzt. Das ist ein Fisch am Tag, und den isst man abends auf.
- **Mehr Werkzeug, Stufe für Stufe:** Hände, Speer, Angel, große Angel, Netz und Boot. Bei 6 bis 9 sind es Speer, Angel und Netz. Jedes Werkzeug braucht zwei Züge und fängt doppelt so viel wie das davor: 1, 2, 4, 8 und 16 Fische je Wurf. Mit dem Boot schwimmen mehr Fische in der Bucht.
- **Hunger:** Abends isst man einen Fisch. Wer hungrig aufwacht, muss erst fischen, bevor er weiterbauen darf. So braucht größeres Werkzeug von selbst einen Vorrat.
- **Kurz vor Schluss** fängt man kein Werkzeug mehr an, das gar nicht mehr zum Einsatz käme. Das Spiel sagt es und der Zug geht nicht verloren.
- **Ziele:** 12 Fische in sechs Tagen bei 6 bis 9, 50 in sieben Tagen bei 10 bis 14 und 90 in sieben Tagen ab 15. Mit den Händen bleibt der Korb leer. Wer am ersten Tag nur ausprobiert und dann baut, gewinnt trotzdem. Das Beste sind 40 und 148 Fische.
- **Neu: `werkzeug/fischwette_rechnen.py`** rechnet alle Wege durch und prüft fünf Bedingungen, die oben in der Datei stehen. Das Prüfprogramm ruft es im Teil `daten` auf. Wer Tage, Ziel oder Werkzeuge ändert, sieht so sofort, ob die Wette noch taugt.
- **Das Fenster springt nicht.** Spruch und Knopf halten immer gleich viel Platz frei, damit die Bucht beim Tippen nicht unter dem Finger wegrutscht. Das Prüfprogramm misst es nach.
- **Prüfprogramm:** Der Teil `neben` spielt die Fischwette mit echten Fingertipps: nur mit den Händen, nur bis zur Angel (22 und 27 Fische) und den besten Weg (148). Neu im Teil `daten`: Keine Animation im Stil darf doppelt heißen. Genau das war beim Bauen passiert, die neue Animation für die Zahl über dem Wasser hätte das Aufgehen aller Fenster ersetzt. Gefunden hat es die Messung, ob die Bucht verrutscht.
- **Sammler der Sätze** (`werkzeug/stimmen_sammeln.js`): Bekannte Sätze bleiben jetzt von selbst in ihrem Paket. Was bei 6 bis 9 und ab 15 vorkommt, gilt jetzt auch für 10 bis 14. Vorher konnte so ein Satz allen ab 10 fehlen, das betraf zwei Sätze.
- **46 neue Sätze sind gesprochen,** 25 Sätze der alten Fischwette sind aus der Liste genommen.

## Neu in Version 4.6

- **Spielstand als Datei sichern und wieder laden.** Am Start steht unter den Knöpfen „Spielstand sichern oder laden“. Das Fenster zeigt die Plätze dieses Geräts, jeder hat einen Knopf „Sichern“, darunter steht „Sicherung laden“. Im Spiel bietet „Speichern“ im Menü danach „Als Datei sichern“ an. Heraus kommt eine kleine Textdatei, zum Beispiel `insel-ohne-geld-tag-12-kapitel-5.txt`, meist ein paar Kilobyte groß. Sie lässt sich auf demselben oder einem anderen Gerät wieder laden, auch in der anderen Fassung. Ins Netz geht dabei nichts.
- **Warum:** Spielstände liegen nur im Browser. Safari löscht sie, wenn man die Seite an sieben Tagen mit Safari-Nutzung nicht angetippt hat, und wer den Browser aufräumt, verliert sie auch. Mit der Datei hat man sie in der Hand.
- **Jede Datei wird vor dem Laden streng geprüft,** denn sie kann von irgendwoher stammen und das Spiel läuft auf der Hauptdomain: Form, Zahlenbereiche, Welt, Rucksack, Truhen, Aussehen und Fassung. In Texten sind nur harmlose Zeichen erlaubt, spitze Klammern und Anführungszeichen nicht. Danach wird die Datei zur Probe geladen. Erst dann kommt sie auf einen Platz. Sind alle drei belegt, fragt das Spiel, welcher weichen soll.
- **Die Kinderseite nimmt keinen Spielstand der Fassung ab 15 an.** Umgekehrt läuft ein Stand der Kinderseite überall.
- **„Speichern“ im Menü** zeigt jetzt ein kleines Fenster „Gespeichert“ statt nur einer Meldung. Die beiden Sätze dazu werden jetzt auch vorgelesen, vorher gab es für sie keine Aufnahme.
- **Prüfprogramm:** neuer Teil `sicherung` mit echten Dateien in beiden Fassungen, mit 25 kaputten und bösartigen Dateien und 400 zufällig verfälschten. Dazu ein Haken in allen Teilen: Bei jedem Speichern geht der echte Spielstand durch dieselbe Prüfung. So fällt sofort auf, wenn eine spätere Änderung etwas speichert, das die Prüfung ablehnen würde. Genau das ist beim Bauen passiert, die Liste der nachwachsenden Pflanzen war zu streng beurteilt.
- **24 neue Sätze sind gesprochen.**
- **Vorschau als Artefakt bei Claude:** Neu ist `werkzeug/vorschau.py`. Es macht aus den gebauten Dateien zwei Ordner, die sich als private Vorschau bei Claude ansehen lassen, mit Stimmen. Ein Artefakt darf nicht selbst herunterladen, deshalb läuft das Sichern dort über die Fähigkeit „downloads“ der Plattform. Der neue Prüfteil `vorschau` stellt die Plattform nach.

### So sieht eine Sicherung aus

```text
{"hinweis":"Spielstand von …","was":"insel-ohne-geld","v":1,"fassung":"bitucation","wann":1798861234567,"stand":{…}}
```

`stand` ist genau das, was im Browser unter `kiducation-inselwelt-1` bis `-3` liegt. `v` ist die Nummer des Speicherformats aus `speichern.js`. Alles dazu steht am Ende von `speichern.js`: `sicherungText` schreibt, `sicherungLesen` prüft, `sicherungProbe` lädt zur Probe, `sicherungAblegen` legt ab. Die Fenster stehen in `start.js` (`sicherungZeigen`) und `oberflaeche.js` (`gespeichertZeigen`).

**Wer später etwas Neues im Spielstand speichert,** muss nichts weiter tun, solange es Zahlen, Ja oder Nein, Listen, einfache Objekte und Texte aus Buchstaben, Ziffern und den Zeichen in `SICHER_TEXT` sind. Passt etwas nicht, meldet das Prüfprogramm bei jedem Speichern „Sicherung lehnt einen echten Spielstand ab“ und nennt die Stelle. Dann die Prüfung in `standFehler` anpassen. `SICHER_TEXT` nie um spitze Klammern, Anführungszeichen oder das Und-Zeichen erweitern.

## Neu in Version 4.5

Rückmeldungen vom 31.12.2026 und 1.1.2027, dazu vier neue Nebenaufgaben.

- **Ansicht drehen geht mit einem Knopf:** Unten am Rand sitzt ein runder Knopf mit Würfel und Pfeil, er dreht die Ansicht um ein Viertel. Auf dem Handy reicht auch eine Drehung mit zwei Fingern. Am Computer bleibt die Taste Q. Der Menüpunkt „Kamera drehen“ ist dafür weg.
- **Vollbild:** steht im Menü und als Wahl vor dem Start, die Wahl wird gemerkt. Der Punkt erscheint nur dort, wo der Browser Vollbild für Webseiten anbietet. Safari auf dem iPhone tut das nach meinem Wissen nicht. Dort hilft „Zum Home-Bildschirm“, dann läuft das Spiel ohne Adressleiste.
- **Möbel lassen sich drehen:** Truhe, Ofen, Bett, Bank, Schild, Vogelscheuche, Schüssel und die Stoffblöcke. Was man hinstellt, schaut zu einem her. Danach heißt der große Knopf 14 Sekunden lang „Drehen“. Steht man später davor, gibt es den Knopf wieder. Möbel ohne eigene Aufgabe, zum Beispiel die Bank, dreht auch ein Tipp mit leerer Hand. Beim Bett bleibt das Kopfende stehen und das Fußende wandert reihum an die nächste freie Stelle. Ist kein Platz, sagt das Spiel warum. Was in der Geschichte jemand anderem gehört, dreht man nicht.
- **Warnung vor der Nacht:** Um 19 Uhr läutet es, die Uhr oben wird orange und eine Meldung sagt „Die Sonne geht unter. Bald ist es Nacht.“ Ab 15 mit eingeschalteten Kämpfen kommt der Hinweis auf Gegner und Licht dazu. In den ersten zwei Kapiteln bleibt es still, dort erklärt die Geschichte die Nacht selbst.
- **Nachts etwas weniger Gegner, nur 15 bis 99:** Draußen sind höchstens zwei bis vier auf einmal unterwegs, vorher zwei bis sechs. Nach jedem neuen Gegner ist je nach Stufe 3,7 bis 7 Sekunden Ruhe, vorher waren es immer 2,6. Gemessen: Wer jeden Gegner nach acht Sekunden besiegt, trifft auf Stufe 1 in einer Nacht 26 statt 36, auf Stufe 3 sind es 36 statt 53 und ab Stufe 6 sind es 49 statt 70. Das ist auf jeder Stufe rund ein Drittel weniger. Eine Grenze für die ganze Nacht gibt es bewusst nicht. Auf die Stärke bei den Endgegnern hat das keinen Einfluss, in der Geschichte schläft man nachts.
- **Die kaputte Brücke entdeckt man selbst (Kapitel 9):** Noa und Zwick verraten sie nicht mehr vorher. Der Pfeil führt erst zur Brücke. Dort bemerkt Zwick das Loch und zeigt zur Furt am Wasserfall. Wer schon am anderen Ufer steht, wird nicht zurückgeschickt. Gemerkt wird das in `D().kaputt`.
- **In der Sammelkasse kommt jeder zu Wort (Kapitel 11):** Statt eines Balkens, der von selbst läuft, sagt jetzt einer nach dem anderen, warum er so viel gibt. Ada gibt sechs Muscheln, weil über die Brücke ihre Kunden kommen. Noa gibt die Hälfte von allem, was sie hat. Ben hat selbst nur fünf. Klunker gibt nichts. Weiter geht es jeweils auf Knopfdruck, so bleibt Zeit zum Lesen und Zuhören. Die Sätze stehen in `KASSENWORT` in `spiele2.js`.
- **Eine weitere Sackgasse beim Schließen der Seite ist weg (Kapitel 3):** Wer die Seite genau während des Gesprächs über die verfaulten Äpfel schloss, sollte danach für immer „bis morgen schlafen“ und kam nie weiter. Das galt für alle Altersstufen und steckt auch in der Live-Fassung 4.4. Aufgefallen ist es erst im letzten Prüflauf, weil der Abbruch genau drei Sätze treffen muss. Jetzt kommt das Gespräch beim Laden noch einmal. Spielstände, die dort feststecken, gehen mit 4.5 von selbst weiter, das Prüfprogramm stellt so einen Stand nach.
- **Vier Nebenaufgaben,** je Welt eine. Sie stehen in `neben.js`, gehören nicht zu den 26 Kapiteln und zählen nicht für die Urkunde. Mehr dazu weiter unten bei den Kapiteln.
- **Zwei neue Prüfteile:** `neben` spielt alle Nebenaufgaben in allen Altersstufen auf zwei Handygrößen, mit Fehlern, Lohn, Notizen und Laden. `drehen` prüft Knopf, zwei Finger, Vollbild, Dämmerung, Möbel und Betten. `handy` schaut zusätzlich auf Brücke und Sammelkasse.
- **353 neue Sätze sind gesprochen.** Die Gespräche der Nebenaufgaben liegen bei den Plaudereien ihrer Welt, so sind sie in der Geschichte und im freien Spiel sofort da.

## Neu in Version 4.4

Die ersten sechs Punkte sind Rückmeldungen aus dem ersten echten Spielen auf einem Handy.

- **Das Geldmuseum ist verständlich:** Der alte Geldschein ist jetzt ein Schein aus dem alten China, vorher stand darauf ein Eurozeichen. Aus der „alten Zeitung“ mit einem durchgestrichenen Goldbarren wurde die „Zeitung von 1971“. Beim Finden wird erklärt, was damals mit Dollar und Gold passiert ist und warum das ins Museum gehört.
- **Hilfe beim Sortieren:** Was stimmt, bleibt mit einem Häkchen stehen. Nach dem ersten Fehler steht unter jedem Stück, in welcher Kammer es lag, nach dem zweiten auch, aus welcher Zeit es stammt.
- **In der Höhle warten jeden Tag nur noch drei bis fünf Gegner,** höchstens zwei auf einmal. Sind sie besiegt, ist Ruhe bis zum nächsten Tag und es gibt 25 Punkte Erfahrung. Die Endgegner gehören zur Geschichte und kommen unabhängig davon.
- **Essen übersieht man nicht mehr:** Wer verletzt ist und etwas dabeihat, sieht am Lebensbalken einen Knopf „Essen“. Er wippt, bis man ihn einmal benutzt hat. Vor den ersten schweren Gegnern gibt Zwick drei Äpfel mit und erklärt das Essen. Im Rucksack öffnet jedes Ding ein eigenes kleines Fenster, bei Essen mit der Frage „Brot essen?“. Vorher standen die Knöpfe unter dem Raster, auf dem Handy also außerhalb des Bildes.
- **Inselbuch:** Der Zettel und Klunkers Buch stehen auch auf dem Handy nebeneinander, vorher musste man beim Vergleichen wischen. Der Text spricht nicht mehr von links und rechts.
- **Ab 15 wird niemand mehr wie ein Kind angesprochen:** Bei Lins Zettel hieß die richtige Antwort „es einem Erwachsenen zeigen“. An 16 Stellen steht für Erwachsene jetzt etwas anderes, zum Beispiel Miete statt Klassenfahrt, Gehalt statt Taschengeld und Erpressung statt Bauchweh-Geheimnis. Alles steht in einer Tabelle `AB15` in `erwachsen.js`, für 6 bis 14 bleibt der alte Text. Das Prüfprogramm meldet übersehene Stellen.
- **Der Pfeil führt beim Geldverdienen nie mehr zu einer leeren Kasse.** Nach dem Muschelregen zeigte er manchmal auf Ada, obwohl sie den gestiegenen Preis nicht mehr zahlen konnte.
- **Natürlichere Stimmen:** Alle Sätze sind neu gesprochen, mit dem Sprachmodell Qwen3-TTS statt Supertonic. Jede Figur hat eine eigene, erfundene Stimme bekommen, die nach einer Beschreibung in Worten entstanden ist. Nichts wird mehr künstlich höher gedreht.
- **Natürliche Pausen:** Zwischen zwei Sätzen liegen jetzt 0,65 Sekunden, vorher waren es nur 0,37. Echte Vorleser machen im Mittel 0,67. Auch an Kommas bleibt etwas mehr Luft.
- **Zahlen richtig gesprochen:** Quibu sagt jetzt „Eins ist kleiner als zwölf“ und Zwick „tausendeinhundert Schritte“. Beides war vorher falsch.
- **Neue Stimmen kommen sofort an:** Der Server von bitucation.com lässt Browser Tondateien 28 Tage behalten. Das Plugin gibt deshalb eine Marke mit, die sich mit den Stimmen ändert. Und fehlt trotzdem einmal ein Paket, holt sich das Spiel die Liste von selbst frisch.
- **Ab 15 bleibt niemand mehr nach einem Kampf stecken:** Wer mitten im Kampf mit jemandem redete oder direkt danach zum Anfang ging, konnte hängen bleiben, bis man die Seite neu lud. Jetzt wartet die Geschichte auf das Ende des Kampfes. Auch die Belohnung geht nicht mehr verloren. Der Fehler steckte seit Version 4.0 darin und fiel erst bei Hunderten von Testläufen auf.
- **Mittendrin die App wechseln ist kein Risiko mehr:** Auf dem Handy wirft der Browser die Seite oft weg, sobald man etwas anderes öffnet. Wer das im falschen Augenblick tat, konnte an drei Stellen nie mehr weiterspielen: beim Bau des Bootes (Kapitel 7), nach dem Ausgraben von Lins Schatz (9) und nach dem letzten Kunden in der Bank (16). Das galt für alle Altersstufen und ist behoben. Alte Spielstände, die dort feststecken, gehen beim nächsten Laden weiter. Ein neuer Prüfteil schließt die Seite bei jedem Schritt der Geschichte und dazu an zufälligen Stellen.
- **„Gespräche vorlesen“ vor dem Start** schaltet ab 10 Jahren wirklich nur die Gespräche ein. Bei 6 bis 9 liest das Spiel weiter alles vor.

## Neu in Version 4.3

- **Einstellen, was von selbst vorgelesen wird:** Im Menü gibt es den Punkt „Ton und Vorlesen“ mit Schaltern für Töne und Musik und drei Stufen: „Alles“, „Nur Gespräche“ und „Nichts“. Bei „Nichts“ liest das Spiel erst, wenn man auf den Lautsprecher tippt. Vor dem Start gibt es dafür einen Schalter „Gespräche vorlesen“.
- **Der Lautsprecher hört beim zweiten Tippen auf.** Beim ersten Mal steht dabei, wo man das Vorlesen einstellt.
- **Musik läuft auch ohne Töne.** Beides lässt sich einzeln ausschalten.
- **Eigene Seite in WordPress:** links im Menü der Punkt „Insel-Spiel“ mit einer Palme. Dort stehen die Adresse des Spiels, der Knopf „Stimmen holen“ und der Shortcode für die Kachel. Der Hinweis auf der Plugin-Seite allein war zu leicht zu übersehen.

## Neu in Version 4.2

- **WordPress-Plugin:** ZIP hochladen, aktivieren, dann läuft die volle Fassung unter `bitucation.com/insel/`. Die Kachel gibt es als Shortcode `[insel_kachel]`.
- **Vorlesen mit eigenen Stimmen:** 5463 Sätze sind vorab gesprochen. Jede Figur hat ihre eigene Stimme, dazu kommt eine Erzählerin für Ziele, Antworten, Fenster und Meldungen. Die Stimme des Geräts springt nur noch ein, wenn eine Aufnahme fehlt.
- **Mitlesen:** Der Satz, der gerade gesprochen wird, leuchtet. Auch der Antwortknopf leuchtet, während er vorgelesen wird. So wissen Kinder, die noch nicht lesen, worauf sie tippen.
- **Kein Satz geht mehr an Google oder Microsoft.** Bisher nahm das Vorlesen die letzte deutsche Stimme aus der Liste des Browsers. In Chrome ist das oft „Google Deutsch“ und die spricht über das Internet. Jetzt sind nur noch Stimmen erlaubt, die auf dem Gerät selbst rechnen.
- **Fenster haben einen Vorleseknopf** und für 6 bis 9 ist das Vorlesen von Anfang an eingeschaltet.
- **Leise Musik:** sechs eigene kleine Stücke für Laute, Harfe, Flöte und Streicher, im Weltraum mit Glocken. Jede Welt hat ihre Stimmung, nachts wird es ruhiger, im Kampf dunkler. Zwischen den Stücken ist immer wieder Ruhe. Beim Vorlesen tritt sie zurück. Alles wird gerechnet, keine Dateien.
- **Töne und Musik sind am Anfang an.** Ausschalten geht vor dem Start und im Menü, die Musik auch einzeln. Das Gerät merkt es sich.
- Im Hintergrund ist jetzt Stille: Wechselt man den Tab, verstummt alles.
- Ein einzelner Fehler hält nicht mehr das ganze Spiel an.

## Neu in Version 4.1

- **Zwei fertige Dateien** statt einer, siehe oben. Das Bauskript schreibt immer beide.
- **Eigene Prüfung für die Kinderseite:** nur zwei Altersstufen, nirgends ein Gegner, eine Waffe oder ein Wort davon. Beide Stufen werden auch dort bis zum Ende durchgespielt.
- In der vollen Fassung steht unter „Für Erwachsene“, dass es das Spiel ohne Kämpfe auf kids.bitucation.com gibt.
- **Kachel für bitucation.com/tools/** zum Einfügen in Elementor, mit Bild aus dem Spiel.

## Neu in Version 4.0

**Die Fassung 15 bis 99**

- Dieselbe Geschichte wie bei 10 bis 14, dazu **25 Kampfszenen** mit 16 Arten von Gegnern und fünf Bossen. Jeder Gegner steht für etwas aus der Welt des Geldes. Die Tabelle weiter unten zeigt es.
- **Leben, Stufen, Waffen, Rüstung.** Man tippt einen Gegner an oder den Knopf „Angreifen“. Nachts und in der Höhle kommen Gegner auch sonst, Licht hält sie fern. Essen heilt.
- **Verlieren ist harmlos.** Man wacht am nächsten Morgen auf und kann ein paar verlorene Münzen wieder abholen. In einer Kampfszene geht es gleich noch einmal los und nach jeder Niederlage wird es etwas leichter.
- **Kämpfe lassen sich abschalten**, jederzeit im Menü. Die Geschichte geht dann ohne sie weiter.
- **Mehr Hintergrund:** Zu jeder der 26 Lernkarten gibt es einen längeren Text („Mehr wissen“) und eine Meisterfrage zum Mitrechnen.

**Die Sternenwelt**

- Sieben neue Kapitel. Das erste spielt noch auf der Schildkröteninsel: Dort wird die Rakete gebaut.
- Sechs schwebende Planeten mit wenig Schwerkraft. Man springt zwei Stufen auf einmal und alle tragen Raumanzüge. Neu sind der Funkroboter Blip, das Wesen Quibu und der Hund Krümel.
- **Eigenes Geld:** Hier zählen nur Sterntaler. Neue gibt es fast nur fürs Zahlensuchen.
- **Im freien Spiel** steht die Rakete von Anfang an auf der Schildkröteninsel. Oben warten Preis-Achterbahn, Zahlensteine, Limostand und ein eigenes Haus mit Terrasse.
- **Hilfe nach drei Fehlversuchen:** Bei Funknetz und Frachtrakete bietet jemand an, einen Schritt zu übernehmen. Bei den Blitzröhren zeigt die Nadel nach vier Irrwegen den Weg.

**Überall**

- Das Sammelalbum hat jetzt 94 Dinge, bei 6 bis 9 sind es 91.
- **Nadel und Pfeil:** Lag das Ziel knapp unter der oberen Leiste, war weder die Nadel noch der Pfeil zu sehen. Jetzt übernimmt dort der Pfeil.
- **Laden auf einer fremden Insel:** Wer mitten in der Geschichte auf eine andere Insel fuhr und dort neu lud, löste einen Fehler aus. Das ist behoben.

Spielstände aus Version 1.0 bis 3.0 laufen weiter. Geprüft mit zwölf Ständen, acht davon hat der Roboter bis zum Ende der Sternenwelt gespielt. An den drei Inseln selbst hat sich kein einziger Block geändert.

## Was in den 26 Kapiteln passiert

### Muschelinsel

| Kapitel | Das Kind … | Darum geht es |
|---|---|---|
| 1 Die Insel ohne Geld | tauscht sich über vier (6 bis 9) oder sechs (10 bis 14) Leute zu einer Axt durch | Tauschen klappt nur, wenn der andere genau das will, was man hat |
| 2 Ein Dach über dem Kopf | fällt Bäume, sägt Bretter, baut ein Haus und ein Bett | Arbeit schafft Wert |
| 3 Womit sollen wir bezahlen? | probiert Palmblätter, Äpfel, dicke Steine und Streifenmuscheln als Geld wirklich aus | Geld muss selten, haltbar und leicht zu tragen sein und alle müssen es annehmen |
| 4 Die Zeithöhle | gräbt altes Geld aus: je tiefer, desto älter | Geschichte des Geldes |
| 5 Der Muschelregen | wird mit allen zusammen reich, dann kostet alles das Doppelte | Mehr Geld macht nicht mehr Brot |
| 6 Das Inselbuch | erwischt Käpt’n Klunker beim Schummeln und verteilt gleiche Bücher an alle | Wer passt auf die Liste auf? Mit Bankkonto und Bitcoin im Vergleich, nur ab 10 Jahren |
| 7 Dein Boot | spart auf ein Segel, obwohl ein Eisstand lockt | Sparen und selbst entscheiden |

### Papageieninsel

| Kapitel | Das Kind … | Darum geht es |
|---|---|---|
| 8 Dein Saftstand | baut einen Stand, bestimmt Menge und Preis und sieht zu, wie Gäste kaufen oder weitergehen | Einnahmen minus Kosten ist Gewinn. Ab 10 Jahren mit Konkurrenz durch Klunker |
| 9 Plapper plappert alles aus | entziffert eine Geheimschrift mit der Cäsar-Scheibe und gräbt eine Kiste aus | Geheimnisse, Passwörter, falsche Helfer. Schlechte Geheimnisse darf man weitersagen |
| 10 Klunkers Kaufhaus | prüft sieben (6 bis 9) oder neun (10 bis 14) Schilder auf Tricks, zwei davon sind ehrlich | Werbung erkennen, eine Nacht darüber schlafen |
| 11 Eine Brücke für alle | bittet um freiwilliges Geld, es reicht nicht. Dann vergleicht es drei Regeln und baut die Brücke | Was alle benutzen, bezahlen alle: Steuern, Maut, Trittbrettfahrer |
| 12 Echt oder falsch? | entwirft einen Geldschein, prüft Scheine und folgt lila Fußspuren | Fühlen, sehen, kippen. Warum nicht jeder Geld drucken darf |
| 13 Geliehen ist nicht geschenkt | sieht, wie sich Tariks Schulden jeden Tag verdoppeln, und hilft ihm heraus | Zinsen, Schulden, wann Leihen sinnvoll sein kann |

### Schildkröteninsel

| Kapitel | Das Kind … | Darum geht es |
|---|---|---|
| 14 Andere Insel, anderes Geld | tauscht Muscheln in Perlen, damit Ben sein Eis bekommt, und bedient dann selbst in der Wechselstube | Währung und Wechselkurs. Ab 10 Jahren: Womit verdient eine Wechselstube? |
| 15 Zwölf Drachen bis morgen | baut einen Drachen allein, teilt dann die Arbeit auf und sieht am Papierstapel, wo es staut | Arbeitsteilung und Engpass. Ab 10 Jahren: Wie verteilt man Lohn gerecht? |
| 16 Frau Taler und der Tresor | bringt Perlen zur Bank, entscheidet über Kredite und erlebt einen Ansturm | Banken verleihen Geld. Ab 10 Jahren: Einlagensicherung und Buchgeld |
| 17 Bens Melonenbeet | bepflanzt sechs Beete, Jahr für Jahr mit anderem Wetter | Nicht alles auf eine Karte setzen, mehr Gewinn heißt mehr Risiko |
| 18 Frau Wolles Dach ist weg | sammelt nach dem Sturm Dachteile, reitet dafür übers Meer, baut das Dach und sammelt für den Sturmtopf | Versicherung: vorher einzahlen, dann hilft einer dem anderen |
| 19 Der Hebel im Münzturm | hält Monat für Monat die Preise ruhig und sagt seine Meinung | Was eine Zentralbank macht, ab 10 Jahren im Vergleich mit Bitcoin |
| 20 Eine Rakete für alle | verkauft ehrlich zwölf Anteile und baut mit allen die Rakete | Anteile und Aktien: Wer mitverdienen will, kann auch alles verlieren |

### Sternenwelt

| Kapitel | Das Kind … | Darum geht es |
|---|---|---|
| 21 Wo ist hier der Chef? | verbindet sechs Funkmasten so, dass einer (ab 10 Jahren zwei) ausfallen darf, und testet das mit einem Sonnensturm | Netz ohne Mittelpunkt, Vorteile und Nachteile |
| 22 Zwölf geheime Wörter | jagt Krümel den Zettel ab, sammelt neue Wörter in der richtigen Reihenfolge, versteckt sie und erkennt falsche Nachrichten | Schlüssel, Sicherung, Betrug. Weg ist weg |
| 23 Die nächste Rakete, bitte! | belädt die Frachtrakete so, dass möglichst viel Trinkgeld zusammenkommt | Blöcke, Gebühren, Bestätigungen |
| 24 Die Kristallsucher | hämmert um die Wette mit Robotern auf Zahlensteine | Mining, sinkende Belohnung, Streit um den Strom |
| 25 Schnell wie der Blitz | trägt Blitze durch Röhren, in die nur eine bestimmte Menge passt | Lightning: Zahlungskanäle und ihre Grenzen |
| 26 Die Preis-Achterbahn | fährt den Preis als Achterbahn ab, berät drei Leute und sortiert Gerüchte | Schwankung, Risiko, leere Versprechen |

### Nebenaufgaben

Neu in Version 4.5. Die Ideen stammen aus zwei Büchern von Saifedean Ammous, „Der Bitcoin-Standard“ und „Der Fiat-Standard“. Beide haben eine klare Meinung: hartes Geld gut, staatliches Geld schlecht. Das Spiel übernimmt die Gleichnisse, nicht das Urteil. Ab 15 gibt es zu drei Aufgaben einen Knopf „Mehr wissen“, dort stehen die Quelle und die Einwände.

| Wo und bei wem | Das Kind … | Darum geht es |
|---|---|---|
| Muschelinsel, Tarik, sobald es Muscheln als Geld gibt: **Die Fischwette** | tippt in eine Bucht und fängt Fische, sechs Tage lang (ab 10 sieben). Jeder Zug kostet zwei von sechs Stunden: fischen oder am nächsten Werkzeug bauen. Mit den Händen gibt es einen Fisch am Tag, und den isst man abends auf. Speer, Angel, große Angel, Netz und Boot fangen jeweils doppelt so viel. Wer hungrig aufwacht, muss erst fischen | Werkzeug entsteht, wenn jemand heute verzichtet. Das heißt Kapital. Größeres Werkzeug braucht Vorrat und Zeit, in der es sich noch lohnt. Ab 15 dazu der Einwand: Sparen kann nur, wer mehr hat, als er zum Leben braucht |
| Papageieninsel, Lin, ab Kapitel 10: **Die leichten Münzen** | findet mit einer Waage die Münze, der Silber fehlt: drei Münzen und einmal wiegen, ab 10 neun Münzen und zweimal wiegen. Raten geht immer | Münzen beschneiden, Rillen am Rand, verdünntes Geld im alten Rom, schlechtes Geld verdrängt gutes |
| Schildkröteninsel, Frau Taler, ab Kapitel 17: **Das Fest auf Pump** | sortiert Wünsche des Inselrats: leihen für Leuchtturm, Schule und Deich ja, für Feuerwerk, Eis und Zinsen nein. Danach drei Wege, die Schulden zu bezahlen | Staatsschulden: Wofür ist das Geld und wer zahlt es zurück? Beim Bezahlen gibt es keine richtige Antwort |
| Sternenwelt, Blip, ab Kapitel 26: **Der große Geldvergleich** | ordnet sechs (ab 10 zehn) Aussagen Gold, Euro oder Bitcoin zu, sieht eine Tabelle mit sechs Maßstäben und wählt, was ihm am wichtigsten ist | Kein Geld hat überall drei Punkte. Welches passt, hängt davon ab, was man damit vorhat |

Im freien Spiel gibt es jede Nebenaufgabe sofort. Das Spiel sagt einmal Bescheid, an der Person steht ein Ausrufezeichen und im Gespräch gibt es eine Antwort mehr. Als Lohn gibt es vier bis fünf Münzen der jeweiligen Welt, bei der Fischwette dazu eine Angel. Alles steht danach in den Notizen. Gemerkt wird in `D().neben`: 1 angefangen, 2 geschafft.

**Die Zahlen der Fischwette sind durchgerechnet.** `python3 werkzeug/fischwette_rechnen.py` zeigt für jede Altersstufe den besten Weg und was typische Spielweisen bringen. Fünf Dinge müssen gelten: Hände allein verlieren, der erste Tag darf verschenkt sein, das erste Werkzeug allein reicht nicht, wer nur abends baut, verliert, und wer baut, sobald es geht, gewinnt. Die Werkzeugleiter ist fest, man kann nichts überspringen. Die Liste der Werkzeuge stammt aus einer Zusammenfassung des Kapitels über Zeitpräferenz im Buch „Der Bitcoin-Standard“. Das Buch selbst lag beim Bauen nicht vor.

**Die Tabelle im Geldvergleich ist eine Wertung,** keine Messung. Gold 9, Euro 14 und Bitcoin 12 Punkte, jedes gewinnt in mindestens einer Zeile und verliert in mindestens einer. Wer eine Zeile ändert, sollte das im Blick behalten, das Prüfprogramm achtet darauf. Die Zeile „Nicht zu verbieten“ hieß zuerst „Nicht zu sperren“. Mit dem neuen Maßstab hat Gold dort zwei statt drei Punkte, denn privater Goldbesitz war zum Beispiel in den USA von 1933 bis 1974 verboten.

### Kämpfe in der Fassung 15 bis 99

| Boss | Kapitel | Wofür er steht |
|---|---|---|
| Steinriese | 4 | Er liegt auf dem ältesten Geld der Insel |
| Nebelkönig | 6 | Er will, dass niemand mehr weiß, wem was gehört |
| Druckteufel | 12 | Er druckt Geld, bis es nichts mehr wert ist |
| Sturmgeist | 18 | Niemand weiß, wen er trifft: Versicherung |
| Nimmersatt | 26 | Gier |

Dazu kommen unter anderem Langfinger (stehlen), Schimmelschleim (verdirbt Vorräte), Doppler (verdoppeln sich wie Schulden), Blasen (platzen), Truhenbeißer (zu schön, um wahr zu sein), Papierlinge (jeder neue ist schwächer) und Störer (greifen das Netz an).

**Wie schwer sind die Endgegner?** Gemessen mit simulierten Spielern: Die Stufe beim Steinriesen (2,8) und beim Nebelkönig (3,9) ist mit der neuen Höhlenregel dieselbe wie vorher. Wer isst und ab und zu ausweicht, schafft den Steinriesen fast immer beim ersten Mal, den Nebelkönig in gut der Hälfte der Fälle und die drei späteren fast immer. Wer nie isst, verliert dort ein- bis zweimal. Nach jeder Niederlage werden die Gegner etwas schwächer, deshalb kommt am Ende jeder durch. Der Nebelkönig ist damit der schwerste.

Der Grundgedanke: Eigenschaften von Geld sind hier Spielregeln. Äpfel verderben im Rucksack über Nacht. Dicke Steine machen das Kind langsam, alles andere wiegt nichts. Die Preise in den Läden hängen wirklich daran, wie viele Muscheln es auf der Insel gibt. Am Saftstand hat jeder Gast eine eigene Grenze, was ihm ein Becher wert ist. Solange die Brücke kaputt ist, muss man wirklich den Umweg durch die Furt laufen. Wer nur Melonen pflanzt, steht nach dem Hitzesommer wirklich mit leeren Händen da. Und wer zu wenige Kabel verlegt, dessen Netz fällt im Sonnensturm wirklich auseinander.

Man kann die Geschichte in jeder Welt beginnen: Neues Abenteuer, Alter, Insel. Daneben gibt es überall Rätsel und Witze als Flaschenpost, versteckte Truhen, jeden Tag drei Leute mit einer Bitte und Stellen zum Angeln.

Im freien Spiel gibt es zwei Arten: „Alles ist da“ mit Blöcken ohne Ende und „Ich sammle selbst“ mit Werkzeug und leerem Rucksack.

## Ordner und Befehle

| Pfad | Inhalt |
|---|---|
| `fertig/kinderseite/index.html` | Fassung für die Kinderseite, eine einzige Datei ohne externe Aufrufe (1.159 KB, komprimiert 365 KB) |
| `fertig/bitucation/index.html` | volle Fassung für bitucation.com, ebenso groß |
| `fertig/bitucation-insel.zip` | WordPress-Plugin mit der vollen Fassung und der Kachel |
| `stimmen/` | gesprochene Sätze für alle, 42 MB in 133 Paketen, dazu `liste.json` und die Lizenz |
| `stimmen-ab15/` | gesprochene Sätze, die es nur ab 15 gibt, 10 MB |
| `quelle/` | alle Quellen, nur hier etwas ändern |
| `wordpress/` | Quellen des Plugins |
| `werkzeug/` | sammelt alle Sätze des Spiels und lässt sie sprechen, in `stimmproben/` liegt die Stimme jeder Figur. `vorschau.py` macht die Vorschau für Claude, `fischwette_rechnen.py` rechnet die Fischwette durch |
| `webseite/kachel-tools-seite.html` | Kachel für bitucation.com/tools/, ein Schnipsel für ein Elementor-HTML-Widget. Das Bild steckt schon darin und liegt als `kachel-bild.webp` daneben |
| `bauen_welt.py` | baut beide Fassungen und die Plugins, braucht nur Python 3 |
| `pruefen_welt.js` | prüft alles, braucht Node und Playwright mit Chromium |

```bash
python3 bauen_welt.py
```

```bash
node pruefen_welt.js
```

Einen Ordner, der genau so auf den Webserver kann, schreibt dieser Befehl:

```bash
python3 bauen_welt.py --ordner kinderseite ZIELORDNER
```

Eine spielbare Vorschau als Artefakt bei Claude, zum Ansehen vor dem Live-Stellen:

```bash
python3 werkzeug/vorschau.py ZIELORDNER e
```

Es entstehen `ZIELORDNER/voll/` und `ZIELORDNER/kinderseite/`. Jeder Ordner wird ein eigenes Artefakt, mit allen seinen Dateien. Für beide muss die Fähigkeit „downloads“ erklärt sein, sonst geht dort das Sichern als Datei nicht. Der Buchstabe steht vor den Namen der Stimmpakete: Ändern sich die Stimmen, den nächsten nehmen und die alten Dateien aus dem Artefakt entfernen. Was die Vorschau von der gebauten Datei unterscheidet, steht am Anfang des Werkzeugs. Die bisherigen Vorschauen gehören zu dem Account, in dem sie angelegt wurden, und ziehen nicht mit um.

Das Prüfprogramm baut das Spiel neu und braucht neun bis zehn Minuten. Die wichtigsten Teile:

- **Roboter:** spielt alle 26 Kapitel in allen drei Altersstufen durch, einmal auch mit Speichern und Laden nach jedem Schritt.
- **Kampf:** gewinnt jede Kampfszene, prüft Licht, Türen, Ohnmacht und den Schalter. Und er stellt sicher, dass bei 6 bis 14 nirgends ein Gegner oder eine Waffe auftaucht.
- **Affen:** tippen, graben, verkaufen und werfen weg, wie sie wollen. Danach muss die Geschichte trotzdem noch zu schaffen sein.
- **Kind:** kennt keine Lösungen und tippt nur auf das, was zu sehen ist. Bleibt es hängen, fehlt an dieser Stelle ein Hinweis. Dieser Teil hat die meisten echten Schwächen gefunden.
- **Abbruch:** schließt die Seite mittendrin, wie es ein Handy tut, und lädt sie neu. Bei jedem Schritt der Geschichte einmal im letzten Augenblick, dazu an zufälligen Stellen. Danach muss man trotzdem bis zum Ende kommen.
- **Handy:** öffnet Rucksack, Museum, Inselbuch, Lebensbalken, die kaputte Brücke und die Sammelkasse auf vier Bildschirmgrößen und schaut, ob man sofort sieht, was man tun kann.
- **Neben:** spielt die vier Nebenaufgaben in allen Altersstufen auf zwei Handygrößen: erst falsch, dann richtig, mit Lohn, Notizen und Laden. Die Fischwette mit echten Fingertipps und mit den Ergebnissen, die der Löser vorhersagt. Am Ende muss auch der Roboter aus den anderen Teilen hindurchkommen.
- **Drehen:** Drehknopf, zwei Finger, Vollbild, Warnung zur Dämmerung, Möbel und Betten drehen, alte Spielstände ohne Drehung.
- **Sicherung:** lädt einen Spielstand als Datei herunter, löscht ihn, lädt ihn wieder und spielt weiter. Dazu volle Plätze, beide Fassungen, kaputte und bösartige Dateien. In allen anderen Teilen prüft ein Haken bei jedem Speichern mit, ob die Sicherung den echten Spielstand annehmen würde.
- **Weglegen:** legt Stücke aus dem Rucksack weg und prüft, was mit dem Bündel passiert: aufheben, darüberlaufen, ein Tag mit laufender Uhr, Schlafen, Speichern, andere Insel, Bauen nach Plan, Graben, Beet, kein Platz.
- **Nacht:** Schlafplatz auf Karte und Dach, Knopf „Zum Bett“ auf fünf Bildschirmgrößen, der Weg dorthin von überall, die Zahl der Gegner einer Nacht und die Regel für Höhlen.
- **Vorschau:** baut die Vorschau für Claude und stellt die Plattform nach: Sie speichert, fehlt, lehnt ab oder antwortet spät. Dazu Kopf, Stimmen und das Herunterladen ohne Plattform.
- **Kinderseite:** öffnet beide fertigen Dateien und stellt sicher, dass auf der Kinderseite nirgends ein Kampf vorkommt.
- **Vorlesen:** prüft jede Tondatei, spielt alles durch und zählt, zu welchen Sätzen eine Aufnahme fehlt. Dazu das Spiel ohne Stimmenordner und die Musik.
- **Klicks:** tippt in allen vier Welten wahllos herum. Bleibt ein einziger Tipp ohne Wirkung und ohne Erklärung, ist das ein Fehler.

Einzelne Teile gehen auch, zum Beispiel `node pruefen_welt.js daten geschichte`. Alle Teile stehen am Anfang der Datei. Vor den Befehl kann man setzen:

| Zusatz | Wirkung |
|---|---|
| `LAUT=1` | zeigt jeden Schritt des Roboters |
| `AB=1`, `AB=2` oder `AB=3` | beginnt die Geschichte auf einer späteren Insel, das spart Zeit |
| `STUFE=e` | nur eine Fassung: k (6 bis 9), g (10 bis 14) oder e (15 bis 99) |
| `NUR=e4` | bei `affe` und `kind` nur einen Durchlauf: Fassung und Welt 1 bis 4 |
| `ANTEIL=0.5 N=3` | bei `abbruch` öfter schließen und jeden Durchlauf dreimal |
| `SAAT=123456 NUR=k3` | wiederholt einen einzelnen Affen genau so, wie er war |
| `BILDER=ordner` | legt Bilder aller Fenster auf allen Bildschirmgrößen in diesen Ordner, er muss schon da sein |

## Wo was steht

Alle Skripte in `quelle/js/` werden in der Reihenfolge aus `bauen_welt.py` aneinandergehängt und teilen sich einen Namensraum.

| Inhalt | Datei |
|---|---|
| **Geschichte der Muschelinsel: alle Texte, Kapitel, Lernkarten, Plaudereien** | `kapitel.js` |
| **Geschichte der Papageieninsel** | `kapitel2.js` |
| **Geschichte der Schildkröteninsel** | `kapitel3.js` |
| **Rakete und Geschichte der Sternenwelt** | `kapitel4.js` |
| **Nebenaufgaben: Fischwette, Münzwaage, Fest auf Pump, Geldvergleich** | `neben.js` |
| **Fassung 15 bis 99: Kampfszenen, Hintergrundtexte, Meisterfragen** | `erwachsen.js` |
| Kampf: Gegner, Waffen, Rüstung, Leben, Bosse | `kampf.js` |
| Besondere Fenster der Papageieninsel: Saftstand, Geheimschrift, Kaufhaus, Rat, Geldscheine, Leihen, Angeln | `spiele2.js` |
| Spiele der Schildkröteninsel: Wechselstube, Drachenwerkstatt, Bank, Garten, Sturm, Münzturm, eigener Drachen | `spiele3.js` |
| Spiele der Sternenwelt: Funknetz, Wörter, Fracht, Zahlensuche, Blitzröhren, Achterbahn | `spiele4.js` |
| Rakete, Leute, Läden und Plaudereien der Sternenwelt | `sterne.js` |
| Triebwerk der Geschichte, Bauen nach Plan, Museum, Boot | `geschichte.js` |
| **Liste der Inseln**, Wechsel zwischen ihnen, Segeln | `inseln.js` |
| Aufbau der Muschelinsel, gemeinsame Helfer für Häuser und Bäume | `insel.js` |
| Aufbau der Papageieninsel | `insel2.js` |
| Aufbau der Schildkröteninsel | `insel3.js` |
| Aufbau der Sternenwelt: Planeten, Röhren, Achterbahn | `insel4.js` |
| Aufgaben des Tages, Titel | `aufgaben.js` |
| Tauschen, Läden, Preise, Geldmenge | `handel.js` |
| Dinge, Rucksack, Rezepte, Sammelalbum, Weglegen und Bündel | `dinge.js` |
| Rätsel und Witze der Flaschenpost | `flaschenpost.js` |
| Blöcke und ihre Oberflächen | `bloecke.js` |
| Figuren und Tiere | `figuren.js`, für die Sternenwelt `figuren4.js`, Verhalten in `leute.js`, dort auch Tilda und das Reiten |
| Sammeln, Fällen, Abbauen, Bauen, Tageszeit | `spieler.js` |
| Laufen und Wegfindung | `laufen.js` |
| Maus, Finger, Tasten | `eingabe.js` |
| Rucksack, Gespräche, Menü, Meldungen | `oberflaeche.js` |
| Bett, Truhe, Glocke, Tafel, Schlafplatz und Knopf „Zum Bett“ | `orte.js` |
| Töne und Geräusche | `ton.js` |
| Musik: die Stücke als Noten, Instrumente, Ablauf | `musik.js` |
| Vorlesen: Aufnahmen laden, Ersatzstimme, was in Fenstern gelesen wird | `stimmen.js` |
| Licht, Netze, Zeichnen mit WebGL | `welt.js`, `netz.js`, `zeichner.js` |
| Spielstände und die Sicherung als Datei | `speichern.js` |
| Sichern in der Vorschau bei Claude, über die Plattform | `werkzeug/vorschau.py` |
| Kamera, Karte, Startbildschirm, Hauptschleife | `start.js` |
| Zeichnungen und Gesichter aus der ersten Kinderwelt | `bilder.js`, für die dritte Insel `bilder3.js`, für Gegner und Sternenwelt `bilder4.js` |

## Regeln, die weiter gelten

- **Eine Datei, keine externen Aufrufe**, nur der eigene Ordner mit den Stimmen, keine Bibliotheken, altes JavaScript (ES5) für ältere Schul-Tablets.
- **Neue Blöcke in `bloecke.js` nur ganz hinten anhängen.** Spielstände merken sich die Nummern. Auch neue Oberflächen gehören ans Ende, sonst sehen alle anderen plötzlich anders aus.
- **Neue Kapitel nur hinten anhängen.** Sobald das Spiel live ist, verschiebt ein neuer Schritt in der Mitte alle Spielstände dahinter. Dann `VERSION` in `speichern.js` erhöhen, alte Stände werden dann nicht mehr angeboten.
- **An einer Insel nachträglich nichts verschieben.** Spielstände merken sich nur, was das Kind verändert hat. Rückt ein Haus, steht der eigene Turm auf einmal mitten darin.
- **Sprache** wie bisher: du-Form, sehr kurze Sätze, „…“ als Anführungszeichen, keine Gedankenstriche, kein Komma vor „und“ zwischen zwei Hauptsätzen. Der vierte Wert einer Gesprächszeile erscheint erst ab 10.
- **Haltung** wie bisher: Vorteile und Nachteile nennen, niemanden überreden. Auf den drei Inseln kommt Bitcoin in der Geschichte erst ab 10 vor: als Fundstück, auf Lernkarten und im Vergleich mit Bankkonto und Zentralbank. In der Sternenwelt heißt das Geld Sternengeld und ist ausgedacht. Dort steht Bitcoin auch bei 6 bis 9 auf einigen Karten, vor allem als Warnung: starke Schwankungen, verlorene Schlüssel, Stromverbrauch, leere Versprechen.
- **An sechs Stellen gibt es absichtlich keine richtige Antwort:** beim Rat in Kapitel 11, beim Lohn in Kapitel 15, bei der Frage, wer am Hebel sitzen soll, in Kapitel 19 und bei der eigenen Meinung in Kapitel 26. Dazu in den Nebenaufgaben: Wer bezahlt die Schulden und was ist dir bei Geld am wichtigsten? Das Spiel zeigt nur die Folgen. Das sollte so bleiben.
- **Nebenaufgaben gehören in `neben.js`, nie in die Kapitel.** Eine neue hängt man an die Liste `NEBEN` an: Welt, Person, ab welchem Kapitel, ein Satz zum Merken je Altersstufe und eine Funktion, die sie startet. Ihre Fenster brauchen einen Knopf, den der Roboter findet (`.w-haupt` oder `.w-antworten button`), sonst bleiben die Prüfläufe darin hängen.
- **Jede Animation im Stil bekommt einen eigenen Namen.** Eine zweite `@keyframes` mit demselben Namen ersetzt die erste, ohne dass es jemand merkt. Das Prüfprogramm achtet darauf.
- **Die Zahlen der Fischwette** ändert man nur zusammen mit `werkzeug/fischwette_rechnen.py`. Es sagt, ob die Wette danach noch taugt.
- **Ein Bündel ist ein Block mit Inhalt.** Wer irgendwo einen Block setzt, wo ein Kind etwas weggelegt haben kann, ruft vorher `buendelNehmen` auf, so wie das Bauen nach Plan es tut. Sonst ist der Inhalt weg. Alles Neue, das Blöcke mit `nimm` einsammelt, muss das Bündel auslassen.
- **Neue Felder im Spielstand müssen fehlen dürfen** und beim Laden gilt: Leer heißt „wie in einem neuen Spiel“. Jedes neue Feld bekommt eine Prüfung in `standFehler` und, wenn es zur Insel gehört, einen Platz in `inselWechseln`.
- **Die Zahl der Nachtgegner** ändert man nur zusammen mit den Grenzen im Prüfteil `nacht`. Sie stehen in `brutTick` in `kampf.js`.
- **Drehbare Möbel** bekommen in `bloecke.js` ganz hinten das Kennzeichen `dreht`. Die Richtung steht nicht in der Blocknummer, sondern daneben in `drehung`. So bleiben alte Spielstände gültig.
- **Bei 6 bis 14 keine Kämpfe, keine Waffen, keine Gegner.** Das Prüfprogramm achtet darauf.
- **Ab 15 nur harmlose Kämpfe:** Comicfiguren, kein Blut, niemand stirbt. Besiegte Gegner zerfallen zu Funken. Menschen und Tiere der Inseln kann man nicht angreifen.
- **Auf die Kinderseite kommt nur `fertig/kinderseite/`.** Der einzige Unterschied im Spiel ist der Schalter `MIT_KAMPF` in `grund.js`. Das Bauskript setzt ihn, von Hand ändert man dort nichts.
- **Kein Chat, keine anderen Spieler, keine Käufe.**
- **Musik nur selbst geschrieben.** Die Stimmung ist ruhiges Mittelalter wie in alten Rollenspielen. Melodien daraus zu übernehmen, wäre eine Urheberrechtsverletzung.
- **Der Hinweis „Die Stimmen sind mit dem Computer erzeugt“ bleibt stehen**, im Spiel unter „Für Erwachsene“ und in `LIZENZ.txt`.
- **Nicht mit „Minecraft“ oder „Tibia“ werben.** Das sind geschützte Namen. „Blockwelt“ oder „Bauabenteuer“ sagt dasselbe.

## Live stellen

Erst die Kinderseite, dann bitucation.com. In der vollen Fassung steht nämlich, dass es das Spiel ohne Kämpfe auf kids.bitucation.com gibt. Das soll dann auch stimmen.

### Kinderseite: ohne Kämpfe

1. **Adresse:** zum Beispiel `kids.bitucation.com/insel/`. Dort `fertig/kinderseite/index.html` ablegen und daneben den ganzen Ordner `stimmen/`. Falls die Kinderseite automatisch alles aus dem Repo ausliefert: `fertig/bitucation`, die Plugins und `stimmen-ab15/` dürfen nicht mitkommen, sonst liegen die Kämpfe doch wieder auf der Kinderadresse.
2. **Knopf auf der Startseite der Kinderwelt:** „Neu: Die Insel ohne Geld“. Das bisherige Spiel bleibt, wie es ist. Es passt besser in eine Schulstunde und hat Arbeitsblätter.
3. **Elternseite:** Dort steht sinngemäß, dass nichts gespeichert wird. Für dieses Spiel stimmt das nicht mehr, siehe Datenschutz.
4. Einmal auf einem echten Tablet und einem Handy anspielen, bevor der Knopf sichtbar wird.

### bitucation.com: volle Fassung

1. **Plugin installieren:** In WordPress auf „Plugins → Installieren → Plugin hochladen“, `fertig/bitucation-insel.zip` auswählen, „Jetzt installieren“, dann „Aktivieren“. Das Spiel läuft danach unter `bitucation.com/insel/`. Eine Seite muss man dafür nicht anlegen.
2. **Stimmen holen:** Links im Menü von WordPress steht jetzt der Punkt **„Insel-Spiel“** mit einer Palme. Nach dem Aktivieren springt WordPress einmal von selbst dorthin. In der Karte „Die Stimmen zum Vorlesen“ auf „Stimmen holen“ drücken. Der Server lädt dann gut 50 MB aus dem öffentlichen Repository, prüft jede Datei und legt sie im Ordner `uploads/bitucation-insel` ab. Dort bleiben sie auch bei späteren Updates. **Der Branch auf GitHub darf nicht gelöscht werden**, solange er nicht in den Hauptzweig übernommen ist, sonst findet das Plugin die Stimmen nicht mehr. Klappt es nicht, installiert man stattdessen `bitucation-insel-stimmen.zip` als zweites Plugin. Das ZIP ist zu groß fürs Git, `python3 bauen_welt.py` schreibt es nach `fertig/`.
3. **Hinweise beachten:** Gibt es unter `/insel/` schon eine Seite oder einen Ordner, sagt das Plugin Bescheid. Eine andere Adresse geht mit einer Zeile in der `wp-config.php`, sie steht am Anfang der Plugin-Datei.
4. **Kachel einfügen:** Die Seite „Tools“ in Elementor öffnen, zwischen Einleitung und Filterleiste das Widget „Shortcode“ ziehen und `[insel_kachel]` eintragen. Danach im Plugin WP Fastest Cache den Cache leeren, sonst sehen Besucher weiter die alte Seite. Erst einfügen, wenn das Spiel läuft. Ohne Shortcode geht es auch: den Inhalt von `webseite/kachel-tools-seite.html` in ein HTML-Widget kopieren.
5. **Auch in der Liste darunter?** Die kleinen Kacheln dort entstehen offenbar von selbst aus den Unterseiten von „Tools“. Wer das Spiel auch dort sehen will, legt eine Unterseite an und fügt denselben Shortcode ein. Vorschlag: Titel „Die Insel ohne Geld“, Adresse `insel-ohne-geld`, Kategorie „Verstehen & Lernen“, Symbol 🏝️, Textauszug „Blockspiel ab 6: tauschen, bauen, forschen und dabei Geld verstehen.“ Ohne eigenen Auszug schneidet WordPress den ersten Text irgendwo ab.
6. **Alterskennzeichnung:** Ob für die Kämpfe eine nötig ist, bitte klären lassen.

Ohne Plugin geht es auch: `python3 bauen_welt.py --ordner bitucation insel` schreibt einen Ordner `insel`, den man per FTP neben `wp-content` legt.

### Datenschutz, für beide Seiten

Ein Haus zu bauen, das beim Schließen verschwindet, wäre Quatsch. Deshalb legt das Spiel bis zu drei Spielstände im Browser des Geräts ab (Local Storage, Schlüssel `kiducation-inselwelt-1` bis `-3`, dazu `-ton`, `-lied` und `-lesen` für die Einstellungen). Übertragen wird nichts. Die Stimmen lädt das Spiel vom selben Server wie die Seite, fremde Adressen ruft es nie auf. Spielstände der einen Seite sieht die andere nicht. Entwurf für beide Datenschutzerklärungen, bitte prüfen lassen:

> Beim Spiel „Die Insel ohne Geld“ speichert dein Browser den Spielstand auf deinem Gerät (Local Storage), damit du später weiterspielen kannst. Diese Daten werden nicht an uns oder andere übertragen. Du kannst sie auf dem Startbildschirm des Spiels oder in den Browsereinstellungen löschen.

### Später etwas ändern

Immer in `quelle/` ändern, bauen, prüfen und dann **beide** Seiten aktualisieren. Sonst laufen sie auseinander. In `bauen_welt.py` die Version hochzählen. Auf bitucation.com lädt man das neue Plugin genauso hoch wie beim ersten Mal, WordPress fragt dann, ob es das alte ersetzen soll. Die Stimmen bleiben liegen.

## Neue Sätze sprechen lassen

Ändert sich ein Text, passt seine Aufnahme nicht mehr. Das Spiel merkt das und nimmt für diesen Satz die Stimme des Geräts. `LAUT=1 node pruefen_welt.js vorlesen` zeigt, welche fehlen. So kommen sie dazu:

1. **Einmal vorbereiten:** ein Ordner `MODELLE` mit zwei Unterordnern. `Qwen3-TTS-12Hz-1.7B-Base` spricht, das sind alle Dateien von https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base (4,5 GB). Den anderen gibt es bei den Veröffentlichungen von github.com/k2-fsa/sherpa-onnx unter `asr-models`: `sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8.tar.bz2` entpacken, er hört gegen. Dazu `pip install qwen-tts sherpa-onnx numpy soxr soundfile` und das Programm ffmpeg. In einer Claude-Umgebung mit begrenztem Netz müssen dafür huggingface.co, cas-bridge.xethub.hf.co und us.aws.cdn.hf.co erlaubt sein.
2. **Sätze einsammeln**, dauert ein bis zwei Minuten:

```bash
python3 bauen_welt.py --probe /tmp/probe.html
```

```bash
node werkzeug/stimmen_sammeln.js /tmp/probe.html 6
```

   Neue Sätze kommen in `werkzeug/saetze.json` dazu, alte bleiben stehen und behalten ihr Paket. Danach lohnt ein Blick auf `git diff werkzeug/saetze.json`: Jeder Satz trägt in `s` die Altersstufen, in denen der Roboter ihn gefunden hat (k, g, e). Ein neues Gespräch, das er nur in einer Altersstufe gefunden hat, fehlt den anderen. Dann noch einmal sammeln oder `s` von Hand ergänzen. Sätze, die das Spiel nicht mehr braucht, nimmt man von Hand aus der Liste.

3. **Sprechen und packen.** Was schon in den Paketen steckt, wird übernommen. Ein paar neue Sätze dauern wenige Minuten, das meiste davon ist Laden:

```bash
python3 werkzeug/stimmen_sprechen.py MODELLE /tmp/lager
```

```bash
python3 werkzeug/stimmen_sprechen.py MODELLE /tmp/lager --packen
```

4. **Einchecken und hochladen.** Dann in `wordpress/stimmen-quelle.txt` die Nummer dieses Commits eintragen, noch einmal bauen und auch das einchecken. Von dort holt das Plugin die Stimmen. Das Prüfprogramm meckert, wenn man das vergisst.

**Wer wie klingt**, bestimmt eine Sprechprobe von wenigen Sekunden je Figur in `werkzeug/stimmproben/`, dazu steht in `proben.json`, was darin gesprochen wird. Das Modell übernimmt Stimme und Laune der Probe. Gefällt eine Figur nicht, tauscht man nur ihre Probe aus und lässt sie mit `--alles-neu --nur zwick` neu sprechen. Alle Figuren neu dauern mit vier Prozessorkernen gut drei Stunden und brauchen 12 GB Arbeitsspeicher. Man kann jederzeit abbrechen und mit demselben Befehl weitermachen.

**Reden alle zu schnell**, muss man nichts neu aufnehmen, solange das Lager noch da ist. In `stimmen_sprechen.py` stehen oben `EILIG` (ab welchem Tempo gebremst wird) und `PAUSE` (wie viel Luft am Komma bleibt), dann neu packen. Aber Vorsicht: Gedehnte Sprache klang in der Messung deutlich weniger menschlich. Längere Pausen sind der bessere Weg, die zwischen den Sätzen steht in `stueckLiest` in `stimmen.js`.

**Eine neue Figur** bekommt ihre Stimme nach einer Beschreibung. Dafür braucht es zusätzlich das Modell `Qwen3-TTS-12Hz-1.7B-VoiceDesign`:

```bash
python3 werkzeug/stimmen_sprechen.py MODELLE /tmp/lager --entwerfen "Eine alte, freundliche Möwe mit rauer, warmer Stimme. Spricht ruhig und deutlich, akzentfreies Hochdeutsch." "Na, auch schon wach? Der Wind steht heute gut."
```

Heraus kommen zwölf Entwürfe, der beste zuerst. Deutsche, nüchterne Beschreibungen ergaben die besseren Stimmen, „wie im Zeichentrickfilm“ klang schnell verzerrt.

Bei Sätzen mit zufälligen Zahlen lohnt sich ein kleiner Trick: runden oder in zwei Sätze teilen. „Du bist rund 150 Schritte gelaufen. Und du hast 4-mal getauscht.“ braucht ein paar Dutzend Aufnahmen, die genaue Zahl in einem einzigen Satz bräuchte Tausende. Solche Reihen stehen in `LISTEN` in `stimmen_sammeln.js`.

## Geprüft

- **Chromium, Firefox 162 und WebKit 2.52** (die Technik von Safari): In Chromium alle 26 Kapitel in allen drei Altersstufen, in den beiden anderen die ganze Sternenwelt. Stimmen und Musik laufen in allen dreien.
- **Version 4.8:** der ganze Prüflauf mit allen Teilen, dabei 79 Prüfungen am Weglegen und 210 an Schlafplatz, Nachtgegnern und Höhlenregel. Von 103 Orten der drei späteren Welten kommt die Figur mit „Zum Bett“ am Bett an, der längste Weg dauert 17 Sekunden. Der Knopf liegt auf fünf Bildschirmgrößen von 320 bis 1100 Pixeln im Bild und über keinem anderen Knopf, auch mit Lebensbalken. Die Nachtgegner sind vorher und nachher gezählt, die Stärke der Endgegner ist neu gemessen. Zur Gegenprobe waren 18 Stellen der Quellen einzeln verfälscht, 17 fielen auf. Das Plugin ist in WordPress 7.2 von der Live-Version 4.4 auf 4.8 aktualisiert.
- **Version 4.7:** der ganze Prüflauf mit allen Teilen, dabei 464 Prüfungen an den Nebenaufgaben. Die Fischwette ist in allen drei Altersstufen auf zwei Handygrößen mit echten Fingertipps gespielt: jeder Zug, Hunger, gesperrtes Bauen, „zu spät“, nur mit den Händen (0 Fische), nur bis zur Angel (22 und 27) und der beste Weg (148). Die Ergebnisse stimmen mit dem Löser überein. Kein Fenster der Fischwette braucht auf 320, 360, 375, 390 und 412 Pixeln Breite das Wischen und die Bucht verrutscht beim Tippen nicht. Alle 46 neuen Sätze hat die Spracherkennung verstanden. Das Plugin ist in WordPress 7.2 von 4.4 auf 4.7 aktualisiert, also vom Stand, der am 1.1.2027 live war: Es meldet neue Stimmen (21 MB), holt sie in wenigen Sekunden und zeigt danach „Alle da, 52 MB“. Das Projekt-ZIP baut in einem leeren Ordner dieselben Dateien, und das Prüfprogramm läuft dort auch ohne die Stimmen.
- **Version 4.6:** der ganze Prüflauf mit allen Teilen, dabei 175 Prüfungen an der Sicherung mit echten Dateien in beiden Fassungen: herunterladen, löschen, laden, weiterspielen, volle Plätze, 25 kaputte und bösartige Dateien. Dazu über 2.000 zufällig verfälschte Dateien: Keine bringt die Prüfung zum Absturz, keine schmuggelt etwas in die Seite, keine hält das Spiel an. In allen Teilen zusammen hat die Prüfung jeden echten Spielstand angenommen. Die Vorschau für Claude ist mit 30 Prüfungen und nachgestellter Plattform geprüft.
- **Version 4.5:** der ganze Prüflauf mit allen Teilen, dazu 348 Prüfungen an den Nebenaufgaben (jede in drei Altersstufen auf zwei Handygrößen, erst falsch, dann richtig), 89 am Drehen von Ansicht und Möbeln und 248 im Teil fürs Handy. Die Nachtgegner sind vorher und nachher gezählt, die Stärke bei Steinriese und Nebelkönig ist gleich geblieben. Alle 353 neuen Sätze hat die Spracherkennung verstanden. Das Plugin ist in WordPress 7.2 von 4.4 auf 4.5 aktualisiert: Es meldet neue Stimmen, holt nur die 17 MB geänderten Pakete und ein wiederkehrender Besucher bekommt sie sofort.
- **Was die letzten Prüfläufe von 4.5 noch gefunden haben:** die Sackgasse bei den verfaulten Äpfeln (siehe oben, behoben) und eine Schwäche des Prüf-Roboters. Hatte ein Affe im Museum ein Stück auf einen falschen Sockel gestellt, wusste der Roboter nicht, dass man es durch Antippen zurücknimmt. Das war kein Fehler im Spiel, der Roboter kann es jetzt. Danach lief der ganze Prüflauf ohne Fehler durch, dazu ein Härtetest nur fürs Schließen der Seite: 24 Durchläufe mit zusammen 1.975 Abbrüchen, alle kommen ans Ende.
- **Spieler ohne Vorwissen, simuliert:** tippen nur auf das, was zu sehen ist. Bei den letzten 240 zufälligen Durchläufen kam jeder ans Ende, davon 200 ab 15 Jahren mit allen Kämpfen in allen vier Welten.
- **Kämpfe:** jede der 25 Szenen einzeln, dazu Licht, Türen, Ohnmacht, Beutel, Heilen und der Schalter. Bei 6 bis 14 taucht nirgends ein Gegner oder eine Waffe auf.
- **Kinderseite:** 67 Prüfungen an der Fassung ohne Kämpfe, dazu die ganze Geschichte in beiden Altersstufen. Zur Gegenprobe lag dort einmal die volle Fassung, das fiel sofort auf.
- **Stimmen:** Jede Aufnahme hat eine Spracherkennung gegengehört, 97 Prozent der Sätze verstand sie Laut für Laut. Was nicht passte, wurde bis zu fünfmal neu gesprochen. Übrig blieben 17 Sätze, bei denen nur die Erkennung stolpert, zum Beispiel schreibt sie „H.“ für „Ha!“. Dazu ein Vergleich mit 200 Ausschnitten aus echten deutschen Hörbüchern, gemessen an den Dateien, die das Spiel abspielt: Die Erzählerin kommt auf 90,4 von 100 Punkten, die alte kam auf 88,7. Am meisten gewonnen haben Rhythmus (79 auf 88) und feine Sprachmelodie (85 auf 91). Menschen untereinander kommen auf 98,5, es bleibt also eine Computerstimme.
- **Vorlesen im Spiel:** Der Roboter spielt alle Kapitel in allen Altersstufen, zu über 99 Prozent der gelesenen Sätze gibt es eine Aufnahme. Was fehlt, sind Sätze mit seltenen Zufallszahlen. Geprüft ist auch, was ohne Stimmenordner oder mit halb fehlenden Dateien passiert.
- **Musik:** jedes Stück als Tondatei gerechnet und gemessen. Die Saiten stimmen auf ein Hundertstel Halbton, nichts übersteuert, die Lautstärke liegt rund 20 Dezibel unter den Stimmen.
- **Plugin:** in einem echten WordPress 7.2 mit Datenbank von 4.2 auf 4.4 aktualisiert und frisch installiert, davor in 6.5: hochgeladen, die Stimmen wirklich von GitHub geholt, aktiviert, durch eine neue Version ersetzt, abgeschaltet und gelöscht. Dazu alle Hinweise, eine tote Quelle, ein verfälschtes Archiv und ein Aufruf durch Fremde.
- **Kachel:** in einer lokalen Kopie der echten Tools-Seite mit deren echten Stylesheets, auf vier Breiten von 320 bis 1280 Pixeln. Keines der 851 anderen Elemente der Seite verändert sich. Klick, Finger und Tastatur führen zum Spiel, der kleine Verweis zur Kinderseite. Das Prüfprogramm achtet darauf, dass der Schnipsel nichts von außen lädt.
- **Freies Spiel** in beiden Arten mit echten Mausklicks: sammeln, fällen, verkaufen, bauen, helfen, segeln, angeln, Geld wechseln, säen, ernten, sparen, Drachen steigen lassen, auf Tilda übers Meer reiten, mit der Rakete fliegen, Achterbahn fahren, speichern und laden.
- **Sackgassen:** 60 zufällige Durchläufe mit Affen in dieser Version, keiner blieb stecken.
- **Seite mittendrin geschlossen:** in allen Welten und Altersstufen, bei jedem Schritt einmal im letzten Augenblick und dazu an zufälligen Stellen, rund 55-mal je Durchlauf. Man kommt immer ans Ende.
- **Speichern und Laden** nach jedem Schritt der Geschichte in allen drei Altersstufen, dazu das Laden auf fremden Inseln. Außerdem prüft das Programm, dass nie ein Schritt übersprungen wird.
- **Bedienung** mit Maus, Tastatur und Finger, 90 Ansichten auf fünf Bildschirmgrößen von 320 bis 1280 Pixeln. Dazu ein eigener Teil fürs Handy: Sieht man die Knöpfe in Rucksack, Museum, Inselbuch und am Lebensbalken sofort?
- **Zahlen und Fakten** in den Hintergrundtexten: die heiklen einzeln nachgeschlagen, zum Beispiel Falschgeld (EZB), Strommix (Universität Cambridge), Gebührenrekord vom April 2024, verlorene Bitcoin und Bruttoinlandsprodukt.
- **Rechenzeit:** Mit sechsfach gebremstem Prozessor braucht ein Bild im Schnitt zwei bis fünf Millisekunden, der Wechsel der Welt gut eine Drittelsekunde. Läuft es trotzdem ruckelig, macht das Spiel das Bild von selbst etwas gröber.

## Nicht geprüft

- **Kein echtes Kind hat es bisher gespielt.** Ein Erwachsener hat die erste Insel in Version 4.3 auf dem Handy gespielt, daraus stammen die ersten Punkte von Version 4.4. Die Simulation zeigt, ob man weiterkommt. Sie merkt nicht, ob etwas Spaß macht, zu viel Text hat oder langweilig wird.
- **Ob sich die Kämpfe gut anfühlen.** Gewinnbar sind sie. Ob sie zu leicht, zu schwer oder eintönig sind, weiß niemand.
- Echte Tablets, vor allem ältere. Die Rechenzeit ist gemessen, die Grafikkarte nicht.
- **Wie Stimmen und Musik klingen.** Alles ist gemessen und von einer Spracherkennung gegengehört, aber kein Mensch hat es angehört. Ob Zwick niedlich oder nervig klingt und ob die Musik gefällt, kann nur jemand mit Ohren sagen.
- Das Plugin in eurem echten WordPress mit Elementor, WP Fastest Cache und dem Sicherheits-Plugin. Geprüft ist es in einem frischen WordPress 6.5 und 7.2.
- Safari auf einem echten iPhone oder iPad. Geprüft ist nur dessen Technik WebKit unter Linux.
- **Das Herunterladen der Sicherung auf echten Handys.** Geprüft ist es in Chromium mit echten Dateien. Nicht geprüft sind Safari auf dem iPhone, das Spiel vom Home-Bildschirm aus und Browser, die in anderen Apps stecken. Dort kann das Herunterladen anders aussehen oder fehlen.
- **Das Sichern in der Vorschau bei Claude.** Dort speichert nicht das Spiel, sondern die Plattform. Geprüft ist das nur mit nachgestellter Plattform, nicht in der echten App. Laut Anleitung der Plattform können manche Android-Apps von Claude keine Dateien ablegen. Dann sagt das Spiel, dass es nicht geht.
- **Drehen mit zwei Fingern und Vollbild auf echten Geräten.** Beides ist mit nachgestellten Fingern in Chromium geprüft. Wie es sich anfühlt und ob ein echter Daumen den Drehknopf gut trifft, zeigt nur ein Handy.
- **Ob die Nächte jetzt passen.** Gezählt ist, wie viele Gegner kommen. Ob dazwischen wirklich genug Zeit für die Aufgaben bleibt oder ob es jetzt zu ruhig ist, zeigt nur das Spielen.
- **Der Knopf „Zum Bett“ unter einem echten Daumen** und ob man das kleine Bett auf dem Dach überhaupt bemerkt. Auf dem Handy ist der Ausschnitt schmal, das Bett auf dem Dach ist dort oft nicht im Bild oder liegt hinter den Meldungen. Verlässlich sind Karte und Knopf.
- **Ob ein Kind das Bündel versteht:** dass es liegen bleibt, dass man es antippen muss und dass es nach einem Tag weg ist.
- **Ob die neue Fischwette Spaß macht.** Sie ist durchgerechnet und mit nachgestellten Fingern gespielt, mehr nicht. Ob ein Kind versteht, warum es am ersten Tag hungern soll, und ob gut zwanzig Tipps zu viel sind, zeigt nur ein Kind.
- **Ob die Nebenaufgaben Spaß machen.** Sie sind lösbar und erklären sich, mehr weiß niemand. Die Münzwaage ist mit drei Münzen für 6 bis 9 eher zu leicht, mit neun Münzen für manche Zehnjährige eher knifflig.
- Die Spieldauer. „Eine halbe bis eine ganze Stunde je Welt“ ist geschätzt.

## Offen und kritisch

- **Kämpfe und Kinder:** Auf der Kinderseite gibt es keine, das ist mit der eigenen Fassung gelöst. Auf bitucation.com kann aber auch ein Kind auf „15 bis 99“ tippen, eine echte Alterskontrolle gibt es nicht. Deshalb sind die Kämpfe harmlos gezeichnet und deshalb verweist die Auskunft für Erwachsene auf die Kinderseite.
- **Es ist jetzt wirklich groß genug.** 26 Kapitel, vier Nebenaufgaben, vier Welten, drei Altersstufen, über ein Megabyte. Bevor noch etwas dazukommt, sollten Menschen spielen. Sonst wächst etwas weiter, von dem niemand weiß, ob es ankommt.
- **Die Nächte sind deutlich ruhiger, nicht nur etwas.** Gewünscht war „etwas weniger“, damit Zeit für die Aufgaben bleibt. Mit einem Gegner alle sieben Sekunden blieb keine. Deshalb kommen jetzt weniger als halb so viele. Wem das zu ruhig ist: die drei Zahlen hinter `s.spawn` in `brutTick` verkleinern, zum Beispiel auf 11, 9 und 7.
- **Nach einem Tag ist das Bündel wirklich weg.** Vorher war ein weggelegtes Stück sofort weg, jetzt hat man einen Tag Zeit. Wer etwas weglegt, das die Geschichte noch braucht, und es liegen lässt, muss es neu besorgen. Was die Geschichte unbedingt braucht, ließ sich schon vorher nicht weglegen.
- **„Zum Bett“ gibt es draußen nur von der Dämmerung bis zum Morgen.** Am Tag geht es über die Karte, das sind zwei Tipps. Ein Knopf, der immer da ist, wäre einfacher zu finden, nähme auf dem Handy aber dauernd Platz weg.
- **Die Fischwette ist länger geworden.** Vorher waren es fünf bis sieben Tipps, jetzt 18 bis 21 Züge und dazu jeden Abend „Schlafen gehen“. Dafür tut man selbst etwas. Wem das zu lang ist: `tage` in `FISCH` kürzen und mit `werkzeug/fischwette_rechnen.py` nachrechnen.
- **Die Werkzeugleiter hat nur einen Weg.** Man baut immer das nächste Werkzeug, überspringen geht nicht. Die einzige echte Entscheidung ist, wann man baut und wann man fischt. Netz oder Boot zuerst wäre spannender, müsste aber neu ausgerechnet werden.
- **Gefischt wird in einem Fenster, nicht in der Welt.** In der Blockwelt selbst einen Speer schnitzen und im flachen Wasser Fische jagen wäre die größere Fassung. Das wäre Arbeit wie für ein eigenes Kapitel.
- **Die Nebenaufgaben folgen zwei Büchern mit klarer Meinung.** „Der Bitcoin-Standard“ und „Der Fiat-Standard“ argumentieren einseitig: hartes Geld gut, staatliches Geld schlecht. Das Spiel übernimmt die Gleichnisse und nennt die Einwände, ab 15 im Knopf „Mehr wissen“. Wer weitere Aufgaben daraus baut, sollte das beibehalten. Sonst wird aus dem Lernspiel Werbung.
- **„Nicht zu verbieten“ im Geldvergleich ist als Maßstab gemeint, nicht als Tatsache.** Staaten können Bitcoin verbieten und haben es getan, China zum Beispiel 2021. Abschalten können sie es nicht. Unangreifbar wäre „Schwer zu verbieten“.
- **Spielstände liegen nur im Browser.** Safari löscht die gespeicherten Daten einer Webseite, wenn man sie an sieben Tagen, an denen man Safari benutzt hat, nicht mehr angetippt hat. Ausgenommen sind Seiten, die auf dem Home-Bildschirm liegen. Wer nur alle zwei Wochen spielt, kann seinen Spielstand also verlieren. Seit 4.6 gibt es dafür die Sicherung als Datei. Von selbst sichert das Spiel aber nichts, daran muss jemand denken. Ein Hinweis im Spiel, der ab und zu daran erinnert, wäre ein möglicher nächster Schritt.
- **Eine absichtlich verfälschte Sicherung kann den einen Spielstand unbrauchbar machen.** In die Seite schmuggeln kann sie nichts und zum Stillstand bringt sie das Spiel nicht, das ist mit über 2.000 verfälschten Dateien geprüft. Aber wer in der Datei zum Beispiel das Funknetz aus Kapitel 21 zerschießt, bekommt in diesem Spielstand Fehler. Dann hilft nur, ihn am Start zu löschen. Echten Dateien passiert das nicht.
- **Erwachsene spielen eine Kindergeschichte mit Zusatz.** Die Gespräche sind dieselben wie bei 10 bis 14. Mehr Tiefe steckt in den Hintergrundtexten, den Meisterfragen und den Kämpfen. Ob das jemandem mit 35 gefällt oder albern vorkommt, ist offen.
- **Die Sternenwelt ist für 6 bis 9 anspruchsvoll.** Schlüssel, Gebühren und Zahlungskanäle sind stark vereinfacht. Trotzdem ist es das schwerste Thema im ganzen Spiel.
- **Zahlen veralten.** In den Hintergrundtexten stehen Werte von 2022 bis 2024 mit Jahreszahl, dazu Angaben wie der Stromverbrauch von Bitcoin. Einmal im Jahr nachsehen, alles steht in `erwachsen.js` in `WISSEN`.
- **Für Sechsjährige ist es viel Text.** Vorgelesen wird jetzt alles Wichtige und zwar von Anfang an. Es bleibt trotzdem viel, ob das reicht, zeigen nur Kinder.
- **Die Stimmen sind groß.** Gut 50 MB passen auf einen Webserver und ein paar neue Sätze ändern nur einzelne Pakete. Die 353 Sätze von Version 4.5 haben aber 49 Pakete verändert, das Git ist dadurch um 17 MB gewachsen. Aber einmal alles neu aufzunehmen, bläht das Git um denselben Betrag auf.
- **Lizenz der Stimmen:** Qwen3-TTS steht unter Apache 2.0, gewerbliche Nutzung ist erlaubt. Der Hinweis auf die Computerstimmen bleibt trotzdem stehen, das ist gegenüber Kindern und Eltern einfach fair. Auch die Stimmen bis Version 4.2 waren in Ordnung: In der Lizenz von Supertonic 3 steht wörtlich, dass der Anbieter keine Rechte an den erzeugten Aufnahmen erhebt.
- **Computerstimmen für Kinder:** Sie klingen heute gut, sind aber keine Schauspieler. Wenn das Spiel ankommt, wären echte Sprecherinnen und Sprecher für die sechs wichtigsten Figuren die schönste Verbesserung.
- **Versicherung und Zentralbank sind für die Jüngsten vereinfacht.** Bei 6 bis 9 heißt der Hebel im Münzturm: Perlen einsammeln oder verteilen. Eine echte Zentralbank steuert über Zinsen. Ab 10 steht das so im Spiel.
- **Die Kapitel 16, 19 und 26 spielen vor allem in Fenstern**, weniger in der Blockwelt.
- **Einiges doppelt sich mit der bisherigen Kinderwelt.** Wer beides spielt, trifft viele Themen ein zweites Mal, nur anders.
- **Zwei Spiele heißt doppelte Pflege.** Erst testen, welches Kinder lieber spielen, dann weiterbauen.
- **Wer schlecht sieht, kann diese Welt nicht spielen.** Dafür bleibt die bisherige Kinderwelt.
- **Freitext gibt es absichtlich nicht**, also auch keine Namen und keine beschreibbaren Schilder. So entstehen keine persönlichen Daten.

Drei Fragen für den ersten Test mit Kindern: Wo hören sie auf? Welche Texte überspringen sie? Und was erzählen sie danach, ohne dass jemand fragt?

## Noch eine Welt anbauen

Mein Rat: erst testen. Wenn es trotzdem weitergehen soll, kennt die Technik beliebig viele Welten. Es braucht:

1. **Landschaft:** eine Datei wie `insel3.js` oder `insel4.js` mit einer eigenen Bau-Funktion. Häuser, Stände, Bäume und Zäune gibt es als fertige Helfer in `insel.js`.
2. **Eintrag in `INSELN`** in `inseln.js` oder wie bei der Sternenwelt mit `INSELN.push(...)` in `sterne.js`: Startplatz, Steg, Bett, Bauplatz, Leute mit Tag- und Nachtplätzen, Läden, Namen auf der Karte, Truhen, Tiere und auf Wunsch ein eigenes Geld. Mit `all: 1` gibt es Weltraum statt Meer.
3. **Aufgaben des Tages:** eine weitere Liste in `BITTEN`.
4. **Neue Leute:** Aussehen in `LEUTE`, Gesicht in `WER`, Beispiele in `figuren4.js` und `bilder4.js`.
5. **Kapitel:** eine Datei wie `kapitel4.js` mit `KAPITEL.push(...)` und der Nummer der Insel. Was ein Schritt alles haben kann, steht am Anfang von `geschichte.js`, `kapitel2.js`, `kapitel3.js` und `kapitel4.js`.
6. **Für 15 bis 99:** zu jeder neuen Lernkarte ein Eintrag in `WISSEN`, dazu Kampfszenen in `KAMPF`, beides in `erwachsen.js`.
7. **Stellen, die nur vier Welten kennen:** `jeInsel`, `reiseZiel` und `INSELZEICHEN` in `geschichte.js`, `naechsteInsel` und `angekommen` in `inseln.js`, die Auswahl beim Start in `start.js`, die Urkunde. Am schnellsten findet man sie mit einer Suche nach `spiel.insel`, `HALLO4` und `w-insel-`.
8. **Neue Dateien** in `bauen_welt.py` in die Liste `SKRIPTE` eintragen, in der richtigen Reihenfolge.
9. **Prüfprogramm:** neue Handgriffe für den Roboter (`ziel4`), eine Wegeprüfung wie `insel4` und neue Fenster in `SZENEN`. Danach zuerst den Teil `kind` laufen lassen.

Zwei Tipps: Zuerst die Landschaft bauen und prüfen, ob man überall hin- und wieder zurückkommt. In der Sternenwelt ging die Haustür zuerst direkt ins Nichts. Danach nichts mehr verschieben und erst dann die Kapitel schreiben. Und jedes neue Fenster einmal als Bild ansehen, denn auf Bildern fallen Fehler auf, die kein Roboter bemerkt.
