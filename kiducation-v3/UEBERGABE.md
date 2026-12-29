# KidUcation v3.0: Übergabe

> **Erledigt:** Der andere Account hat diesen Ordner übernommen, weiter verbessert und am 29.12.2026 als v3.1 live gestellt. Maßgeblich sind jetzt die Quellen im Repo `BitUcation/BitUcation`. Das hier ist nur noch der alte Stand v3.0. Das neue Spiel liegt in `kiducation-inselwelt`.

Stand: 29.12.2026, damals noch nicht live.

Grundlage war die Vorschau v2.0 mit der Papageieninsel. Auf das eigentliche Repo `BitUcation/BitUcation` gab es hier keinen Zugriff. Deshalb liegt alles in diesem Ordner und muss einmal dorthin übernommen werden. Wie das geht, steht unter „In euer Repo übernehmen“.

## Zum Einfügen in den anderen Claude-Account

```text
Ich habe KidUcation in einem anderen Claude-Account weitergebaut und möchte jetzt hier weitermachen.

Repo (öffentlich): https://github.com/BitcoinCaddy/BitUcation-Team
Branch: claude/serene-thompson-f4zhv0
Ordner: kiducation-v3
Falls du nicht an das Repo kommst, hänge ich dir das ZIP an.

Lies zuerst kiducation-v3/UEBERGABE.md. Danach:
1. Prüfe, ob sich unser Ordner kiducation seit v2.0 geändert hat. Wie das geht, steht in der Übergabe. Überschreibe nichts, was bei uns neuer ist, sondern sag mir, was du gefunden hast.
2. Übernimm v3.0 in unser Repo und lass das Prüfprogramm laufen.
3. Zeig mir, was du live stellen würdest: Spiel, Arbeitsblätter und Elternseite. Stell erst live, wenn ich Ja sage.
```

## Was neu ist

- **Schatzkiste:** 144 eigene Fragen, sechs je Ort. Keine davon kommt an einem der Orte vor. Fünf Fragen je Kiste, und eine Frage kommt erst wieder, wenn alle anderen aus den geschafften Orten dran waren.
- **Dritte Insel, die Schildkröteninsel** (Orte 13 bis 18): Wechselkurse, Arbeitsteilung, Bank, Risiko verteilen, Versicherung, Zentralbank.
- **Die Sternenwelt** (Orte 19 bis 24), erreichbar mit der Rakete: Netz ohne Chef, geheime Wörter, Blöcke und Gebühren, Mining und Strom, Lightning, Kursschwankungen. Das Thema ist Bitcoin, mit Stärken und Schwächen.
- **Ganze Karte:** Der Knopf mit der Lupe zoomt heraus und zeigt alle vier Gebiete. Ein Tippen auf ein Gebiet zoomt hinein.
- **Bildercode:** je nach Fortschritt vier bis sieben Bilder. Alle alten Codes gelten weiter.
- **Urkunden** für jedes Gebiet und eine große für alle 24 Orte.
- **Arbeitsblätter 1 bis 24** als PDF, dazu eine Gesamtdatei mit Lösungen.
- **Seite für Eltern und Schulen** mit allen 24 Orten, neuen Antworten und neuem Vorschaubild.

An den ersten beiden Inseln hat sich inhaltlich nichts geändert. Technisch neu: Gedruckt wird jetzt in der Hausschrift und immer auf genau eine Seite. Wer mit Tastatur oder Vorleseprogramm spielt, verliert seine Stelle nicht mehr. Drei Orte der Papageieninsel sind auf schmalen Schirmen ein kleines Stück verschoben, damit die Knöpfe Platz haben. Auf den Blättern 1 bis 12 steht jetzt „von 24“.

## In euer Repo übernehmen

1. **Holen**

   ```bash
   git clone --single-branch --branch claude/serene-thompson-f4zhv0 https://github.com/BitcoinCaddy/BitUcation-Team.git kiducation-uebergabe
   ```

2. **Prüfen, ob sich bei euch seit v2.0 etwas geändert hat.** Dazu eure Seite wie gewohnt bauen und die Prüfsumme der fertigen HTML-Datei ansehen. Die Vorschau v2.0, auf der hier alles aufbaut, hat diese:

   ```text
   8c1a0326b5558bad0d2a1879c8db1ea6c0c71ab754aa59feedf36bb6e87d5b9c
   ```

   Dieselbe Datei steckt im Git-Verlauf dieses Ordners, im ZIP heißt sie `ausgangsstand-v2.0.html`:

   ```bash
   git show 0fce34f:kiducation-v3/fertig/index.html > ausgangsstand-v2.0.html
   ```

   - **Gleich:** Dieser Ordner enthält alles, was ihr hattet. Er kann eure Quellen ersetzen.
   - **Nicht gleich:** Bei euch ging es weiter. Vergleicht beide Dateien mit `diff`. Jede Abweichung ist eine Änderung, die hier noch fehlt. Tragt sie in `quelle/` nach. Welcher Teil wohin gehört, steht unter „Wo was steht“.

3. **Kopieren** und zuerst neben euren alten Ordner legen, nicht darüber. Dann das Prüfprogramm laufen lassen (nächster Abschnitt). Erst wenn alles stimmt, die alten Quellen entfernen. Im Git-Verlauf bleiben sie ja erhalten.

4. **Eure eigenen Regeln gehen vor.** Eure `LIESMICH.md` war hier nicht zu sehen. Steht dort etwas anderes als hier, gilt eure.

## Ordner und Befehle

| Pfad | Inhalt |
|---|---|
| `fertig/index.html` | das Spiel, eine einzige Datei ohne externe Aufrufe (752 KB, komprimiert 222 KB) |
| `fertig/elternseite.html` | HTML-Block für die Seite bitucation.com/kiducation |
| `fertig/elternseite-vorschau.html` | dieselbe Seite zum Anschauen im Browser |
| `arbeitsblaetter/` | 24 Einzelblätter, Gesamtdatei mit Lösungen, Vorschaubild |
| `quelle/` | alle Quellen, nur hier etwas ändern |

Gebraucht werden Python 3, Node und Playwright mit Chromium. Weitere Pakete sind nicht nötig.

```bash
python3 bauen_v3.py
```

baut das Spiel nach `fertig/index.html`.

```bash
node pdfs_v3.js
```

schreibt die PDFs und das Vorschaubild. Unveränderte PDFs bleiben unberührt.

```bash
node elternseite_v3.js
```

baut die Elternseite. Mit `--pdf https://…/2027/01/` verlinkt sie einen anderen Upload-Ordner.

```bash
node pruefen_v3.js
```

baut das Spiel neu und prüft alles, das dauert etwa eine Minute. Einzelne Teile gehen auch, zum Beispiel `node pruefen_v3.js codes elternseite`.

## Wo was steht

Alle Skripte in `quelle/js/` teilen sich einen Namensraum und werden in der Reihenfolge aus `bauen_v3.py` aneinandergehängt.

| Inhalt | Datei |
|---|---|
| Figuren, Gegenstände, Szenen | `bilder.js`, `bilder-insel2.js`, `bilder-insel3.js`, `bilder-sterne.js` |
| Gebiete (Karte, Wege, Urkunde, Sprüche) | `INSELN` in `bilder-insel2.js`, danach je ein `INSELN.push` |
| Geschichten, Rätsel, Mitmach-Ideen, Geldwörter | `inhalte-insel1.js`, `inhalte-insel2.js`, `inhalte-insel3.js`, `inhalte-sterne.js` |
| Spiele | `spiele-insel1.js`, `spiele-insel2.js`, `spiele-insel3.js`, `spiele-sterne.js` |
| Schatzkiste | Fragen in `kistenfragen.js`, Ablauf in `kiste.js`, Witze in `inhalte-insel2.js` |
| Arbeitsblätter und Lösungen | `blaetter.js` (1 bis 12), `blaetter-insel3-sterne.js` (13 bis 24) |
| Karten, Ablauf, Vorlesen, Töne, Tastaturfokus | `kern.js` |
| Ganze Karte und Reisen | `gesamtkarte.js` |
| Bildercode, Entdeckerpass, Drucken, Urkunden | `codes-pass-druck.js` |
| Aussehen | `stil.css` (v2.0) und `stil-v3.css` (alles Neue) |
| Seitengerüst, Kopf, „Für Erwachsene“ | `../seite.html` |
| Elternseite | `../elternseite.html` |

## Regeln, die weiter gelten

- **Technik:** eine Datei, keine externen Aufrufe, keine Cookies, keine Speicherung. Schrift eingebettet, Bilder als SVG. Nur altes JavaScript (ES5), damit auch ältere Schul-Tablets mitkommen. Jede CSS-Regel beginnt mit `#bitu-kid-wrap`, auf der Elternseite mit `#bitu-eltern-wrap`.
- **Sprache:** du-Form, sehr kurze Sätze, deutsche Anführungszeichen „…“, innen ‚…‘. Der letzte Satz macht stolz.
- **Zwei Altersstufen:** `k` für 6 bis 9, `g` für 10 bis 14. Jeder Ort hat Geschichte, Spiel, Rätsel und Mitmachen.
- **Haltung:** Vorteile und Nachteile nennen, nichts versprechen, niemanden überreden. Strittiges bleibt offen, zum Beispiel an der Brücke (Steuern) und im Münzturm.
- **In Fragen steht die richtige Antwort immer vorn.** Gemischt wird erst beim Anzeigen.
- **Reihenfolge in `CODE` nie ändern.** Sonst gelten alte Bildercodes nicht mehr.

## Neues Gebiet bauen

1. Neue Dateien nach dem Vorbild der Sternenwelt anlegen und in `SKRIPTE` in `bauen_v3.py` eintragen.
2. Bilder: sechs Einträge in `LANDMARKE`, ein `INSELN.push`, Schlussbilder in `FERTIGBILD`.
3. Inhalte: sechs Einträge in `E`, dazu Geldwörter. Spiele: `SPIEL[24]` bis `SPIEL[29]`.
4. Schatzkiste: sechs Einträge in `TRUHE`. Arbeitsblätter: je sechs in `BLATT` und `LOESUNG`, Dateinamen in `NAMEN` in `pdfs_v3.js`.
5. Ganze Karte: ein Platz in `WELTPLATZ` und ein Weg in `weltbild()`.
6. Bildercode: neue Bilder **hinten** an `CODE` und `CODENAME` anhängen, eine neue Zeile in `CODEART`, dazu `macheCode`, `codeLaenge` und `codeStart` erweitern. Das erste Bild verrät die Länge, deshalb braucht ein längerer Code ein erstes Bild ab Nummer 24.
7. Texte mit „24“ anpassen: `seite.html`, `elternseite.html`, `GROSSE_URKUNDE`, `pruefen_v3.js`.

## Geprüft

- **Chromium:** alle 24 Orte in beiden Altersstufen auf fünf Schirmgrößen (320 bis 1100 Pixel breit), 240 Durchgänge ohne Fehler. Nichts ragt hinaus, kein Knopf ist kleiner als 44 Pixel, nichts überlappt.
- **WebKit** (die Technik von Safari, Version 2.52) **und Firefox 162:** alle 24 Orte in beiden Altersstufen am großen und am schmalen Fenster einmal durchgespielt, dazu Karten, Druckansichten und Elternseite. Das ist nicht im Prüfprogramm, sondern war eine einmalige Kontrolle.
- **Drucken:** alle 24 Blätter, zehn Urkunden, Plakat und eigene Geldscheine passen auf genau eine A4-Seite.
- **Bildercodes:** alle 8.192 Stände aus v2.0 gelten weiter. Einmalig geprüft sind außerdem alle 524.288 Stände bis zur dritten Insel und 300.000 zufällige mit Sternenwelt. Das Prüfprogramm nimmt jedes Mal 60.000 neue.
- **Inhalte:** Rechenaufgaben und Lösungen nachgerechnet, Zahlen und geschichtliche Angaben mit Quellen abgeglichen (unten).

## Nicht geprüft

- **Kein Kind hat das bisher gespielt**, auch die ersten beiden Inseln nicht.
- Echte Tablets und Handys, echte Drucker, die Vorlesestimme.
- Der Einbau auf der Live-Seite.
- Ob jemand mit Vorleseprogramm wirklich gut zurechtkommt.

## Live stellen

Diese Reihenfolge, damit die Elternseite nichts verspricht, was es noch nicht gibt:

1. **Spiel:** `fertig/index.html` ersetzt die Datei auf kids.bitucation.com. `symbol.png` und das Vorschaubild für geteilte Links bleiben, wie sie sind.
2. **PDFs und Vorschaubild** in die Mediathek. Die alten Blätter 1 bis 6 und die alte Gesamtdatei müssen **ersetzt** werden. Lädt man sie einfach noch einmal hoch, hängt WordPress eine `-1` an den Namen, und der Link zeigt auf die alte Fassung. Ab Januar landen Uploads außerdem in `2027/01/`.
3. **Elternseite:** bei anderem Upload-Ordner erst mit `--pdf` neu bauen. Dann `fertig/elternseite.html` als Ganzes in das HTML-Widget, es ersetzt den alten Block.
4. **Links prüfen.** Vor jeder Zeile muss 200 stehen:

   ```bash
   grep -o 'https://bitucation.com/wp-content/[^"]*' fertig/elternseite.html | sort -u | while read -r a; do echo "$(curl -sI -o /dev/null -w '%{http_code}' "$a") $a"; done
   ```

5. Zwischenspeicher der Website leeren und beide Seiten einmal am Handy öffnen.

## Offen und kritisch

- **Erst Kinder, dann mehr Inhalt.** 24 Orte sind nach meiner Schätzung sechs bis acht Stunden Spielzeit, 15 bis 20 Minuten je Ort. Zwei oder drei Kindern zuzuschauen bringt jetzt mehr als alles Weitere. Worauf achten: Werden die Texte gelesen oder weggetippt? Wo wird geraten statt überlegt? Kommen Sechsjährige mit der Sternenwelt zurecht?
- **Die Sternenwelt ist der heikelste Teil.** Eine Bitcoin-Plattform erklärt Kindern Bitcoin. Die Nachteile stehen deutlich drin, trotzdem sollte sie vor dem Start jemand lesen, der sonst nichts mit Bitcoin zu tun hat, am besten eine Lehrkraft.
- **Die alte Elternseite stimmt dann nicht mehr.** Dort steht, Bitcoin komme nur an einem von sechs Orten vor. In der neuen Fassung ist das ehrlich beschrieben. Beides muss deshalb zusammen live gehen.
- **Bildercodes mit vier Bildern** übersehen etwa jeden dreißigsten Tippfehler. Das ist aus v2.0 geerbt und lässt sich nicht ändern, ohne alte Codes ungültig zu machen. Ab fünf Bildern fällt jedes falsche Bild auf.
- **Das Vorschaubild für geteilte Links** zeigt nur die erste Insel. Das stört nicht, könnte man aber erneuern.

## Angaben, die veralten

Einmal im Jahr nachsehen:

| Angabe | Wo |
|---|---|
| Stromverbrauch etwa wie Norwegen, etwa die Hälfte ohne Kohle und Gas | `inhalte-sterne.js`, Ort 22 |
| Belohnung 3,125 Bitcoin je Block (bis etwa 2028), über 20 Millionen im Umlauf | `inhalte-sterne.js`, `spiele-sterne.js`, `spiele-insel1.js` |
| Kurs schon mehrmals um mehr als drei Viertel gefallen, danach bisher wieder gestiegen | `inhalte-sterne.js`, Ort 24 |
| Mehr als zwei Millionen Bitcoin verloren (Schätzung) | `inhalte-sterne.js`, Ort 20 |
| Euro in 21 Ländern, etwa 180 Währungen auf der Welt | `kistenfragen.js`, Ort 13 |
| Digitaler Euro wird vorbereitet | `inhalte-insel3.js`, Ort 18 |
| Einlagensicherung bis 100.000 Euro | `inhalte-insel3.js`, `spiele-insel3.js`, `kistenfragen.js`, Ort 15 |
| „Stand: Dezember 2026“ | `seite.html`, `elternseite.html` |

## Quellen

Bitcoin

- Strom, rund 138 TWh im Jahr, 52,4 % aus erneuerbaren Quellen und Atomkraft: [Cambridge Judge Business School](https://www.jbs.cam.ac.uk/2025/cambridge-study-sustainable-energy-rising-in-bitcoin-mining/). Norwegen zum Vergleich: [database.earth](https://database.earth/energy/electricity-demand/norway)
- 20 Millionen erreicht, Belohnung 3,125: [The Block](https://www.theblock.co/post/392660/bitcoin-mined-supply-hits-20-million-btc), [Bitcoin Magazine](https://bitcoinmagazine.com/news/bitcoin-moves-past-halfway-point-halving)
- Kursstürze: [NerdWallet](https://www.nerdwallet.com/investing/news/bitcoin-crash-compared-to-previous), [The Motley Fool](https://www.fool.com/investing/2026/07/14/bitcoin-has-fallen-50-from-its-peak-history-points/)
- Verlorene Bitcoin: [Ledger Academy](https://ledger.com/academy/topics/economics-and-regulation/how-many-bitcoin-are-lost-ledger), [Fortune](https://fortune.com/2017/11/25/lost-bitcoins)
- Zahlungen je Block: [YCharts](https://ycharts.com/indicators/bitcoin_average_transactions_per_block). Knoten: [Spark](https://www.spark.money/tools/bitcoin-network-statistics-dashboard)
- Kauf erst ab 18: [CryptoTicker](https://cryptoticker.io/de/bitcoin-kaufen-unter-18/). Bitcoin-Pizza: [Nasdaq](https://www.nasdaq.com/articles/bitcoin-pizza-day-15-years-10000-btc-bought-two-pizzas-and-changed-everything). Heizen mit Abwärme, auch die Kritik daran: [Grist](https://grist.org/buildings/bitcoin-cryptocurrency-district-heat-finland/)

Euro, Banken, Versicherung

- Digitaler Euro: [EZB](https://ecb.europa.eu/press/pr/date/2025/html/ecb.pr251030~8c5b5beef0.de.html). Bulgarien als 21. Land: [EZB](https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html). Scheine aus Baumwolle: [EZB](https://www.ecb.europa.eu/euro/banknotes/future_banknotes/html/ecb.faq_banknotes_redesign.de.html)
- Banken schaffen Geld durch Kredite: [Bundesbank](https://www.bundesbank.de/de/service/schule-und-bildung/erklaerfilme/wie-entsteht-geld-teil-ii-buchgeld-613628). Einlagensicherung: [Bundesbank](https://www.bundesbank.de/de/aufgaben/bankenaufsicht/einzelaspekte/einlagensicherung-597886)
- Hamburger Feuerkasse, älteste Versicherung: [Cash.Online](https://www.cash-online.de/a/hamburger-feuerkasse-die-wurzel-des-provinzial-konzerns-wird-350-jahre-726318/)

Geldgeschichte

- Kupferplatte aus Schweden, 19,7 kg: [Guinness World Records](https://www.guinnessworldrecords.com/world-records/66885-heaviest-coin). Erste Geldscheine Europas: [Riksbank](https://www.riksbank.se/en-gb/about-the-riksbank/history/historical-timeline/1600-1699/first-banknotes-in-europe/)
- Goldwürfel mit 22 Metern: [World Gold Council](https://www.gold.org/goldhub/data/above-ground-stocks). Goldbarren mit 12,4 kg: [gold.de](https://www.gold.de/kaufen/goldbarren/400-oz/)
- Brotpreis 1923: [Bundestag](https://www.bundestag.de/parlament/geschichte/100-jahre-weimar/hyperinflation-970722). Schein über 100 Billionen aus Simbabwe: [Numista](https://en.numista.com/catalogue/note201552.html)
- Stein im Meer vor Yap: [Wikipedia](https://en.wikipedia.org/wiki/Rai_stones), [NPR](https://www.npr.org/sections/money/2011/02/15/131934618/The-island-of-stone-money). Kakaogeld: [Planet Wissen](https://www.planet-wissen.de/kultur/voelker/azteken/azteken-kakao-100.html)
- Dollar kommt von Taler: [Bundesbank](https://www.bundesbank.de/de/presse/gastbeitraege/taler-taler-du-musst-wandern--847332), [bpb](https://www.bpb.de/kurz-knapp/lexika/lexikon-der-wirtschaft/19081/dollar/). Bank kommt von banco: [wissen.de](https://www.wissen.de/wortherkunft/bank). Rillen am Münzrand: [Utopia](https://utopia.de/ratgeber/rillen-in-euromuenzen-das-ist-ihr-zweck_573859/)
- Etwa 180 Währungen: [Wikipedia](https://en.wikipedia.org/wiki/List_of_circulating_currencies), eine verbreitete, aber schwach belegte Zahl

Ohne eigene Quelle, weil Allgemeinwissen: acht Sorten Euro-Münzen, das Wort Salär von lateinisch sal (Salz) und dass man Papier von Hand kaum mehr als siebenmal falten kann.
