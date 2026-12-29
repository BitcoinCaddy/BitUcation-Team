/* ---------- Fragen für die Schatzkiste ----------
   Eigene Fragen, damit die Kiste nicht dieselben Rätsel stellt wie die Orte.
   TRUHE[i] gehört zu Ort i + 1. alle: für beide Altersstufen, k: 6 bis 9, g: 10 bis 14.
   Eine Frage: [Frage, [richtige Antwort zuerst, falsche ...], Erklärung, Art, [kleine Bilder über der Frage]]
   Eine Antwort mit Bild schreibt man so: 'muschel|Muschel' */
var SCHAETZ = 'Schätz mal!', STIMMT = 'Stimmt das?', WASNICHT = 'Was passt nicht?', WERBIN = 'Wer bin ich?', KNOBEL = 'Knobelei', SCHLAU = 'Für Schlaufüchse';
var STIMMT_JA = ['Stimmt', 'Stimmt nicht'], STIMMT_NEIN = ['Stimmt nicht', 'Stimmt'];
var ARTBILD = {};
ARTBILD[SCHAETZ] = 'lupe'; ARTBILD[STIMMT] = 'daumen'; ARTBILD[WASNICHT] = 'fragekiste'; ARTBILD[WERBIN] = 'sprechblase'; ARTBILD[KNOBEL] = 'zahnrad'; ARTBILD[SCHLAU] = 'fuchs';
BILD.fuchs = '<path d="M9 6l14 12h18L55 6l2 28c0 13-12 22-25 25C19 56 7 47 7 34z" fill="#ED7807"/><path d="M13 13l8 8-9 7zM51 13l-8 8 9 7z" fill="#6B4029"/><path d="M7 35c10-5 18 3 25 24C19 56 7 47 7 35zM57 35c-10-5-18 3-25 24 13-3 25-12 25-24z" fill="#fff"/><circle cx="22" cy="33" r="3.200" fill="#12303A"/><circle cx="42" cy="33" r="3.200" fill="#12303A"/><ellipse cx="32" cy="56" rx="4.500" ry="3.500" fill="#12303A"/>';
BILD.spinnennetz = '<path d="M32 4v56M4 32h56M12 12l40 40M52 12L12 52M32 11l15 6 6 15-6 15-15 6-15-6-6-15 6-15zM32 21l8 3 3 8-3 8-8 3-8-3-3-8 3-8z" fill="none" stroke="#8C979B" stroke-width="2.200" stroke-linejoin="round"/><path d="M40 41l-7-3M40 46l-7 2M51 41l6-4M51 46l7 2M43 38l-1-6M49 38l3-6M43 49l-2 6M49 49l2 6" stroke="#12303A" stroke-width="1.800" stroke-linecap="round"/><circle cx="46" cy="44" r="6" fill="#12303A"/><circle cx="44.500" cy="42.500" r="1.500" fill="#fff"/><circle cx="48.500" cy="42.500" r="1.500" fill="#fff"/>';
BILD.pizza = '<path d="M32 60L6 17c16-12 36-12 52 0z" fill="#FFD36B"/><path d="M6 17C22 4 42 4 58 17l-4 6C40 13 24 13 10 23z" fill="#C97F3A"/><circle cx="25" cy="27" r="5" fill="#D9412F"/><circle cx="40" cy="25" r="4.500" fill="#D9412F"/><circle cx="33" cy="40" r="5" fill="#D9412F"/><path d="M31 22l4 3M22 37l4-1M41 34l-2 4M31 50l3 1" stroke="#4E8F3A" stroke-width="2.600" stroke-linecap="round"/>';
var TRUHE = [
  /* 1 Strand */ {
    alle: [
      ['Drei Dinge waren auf der Welt schon einmal Geld. Welches nicht?', ['wolke|Wolke', 'muschel|Muschel', 'stein|Riesenstein', 'gold|Gold'], 'Muscheln, riesige Steine und Gold waren wirklich einmal Geld. Eine Wolke kann niemand festhalten.', WASNICHT],
      ['Mila tauscht 1 Drachen gegen 2 Bälle. Dann tauscht sie jeden Ball gegen 3 Sticker. Wie viele Sticker hat sie am Ende?', ['6 Sticker', '5 Sticker', '3 Sticker'], 'Zwei Bälle mal drei Sticker sind sechs.', KNOBEL, ['drachen', 'ball', 'sticker']]
    ],
    k: [
      ['Ich komme aus dem Meer und war auf vielen Inseln Geld. Hältst du mich ans Ohr, rauscht es. Wer bin ich?', ['muschel|Muschel', 'krebs|Krebs', 'boot|Boot'], 'Richtig, die Muschel. In Afrika und Asien haben Menschen lange mit Muscheln bezahlt.', WERBIN],
      ['„Wenn Ben dir einen Apfel schenkt, habt ihr getauscht.“', STIMMT_NEIN, 'Beim Tauschen bekommt jeder etwas. Hier hast nur du etwas bekommen. Das war ein Geschenk!', STIMMT, ['apfel', 'geschenk']]
    ],
    g: [
      ['Auf einer Insel ohne Geld gibt es 5 Waren. Für jedes Paar von Waren muss man sich einen Tauschpreis merken. Wie viele Preise sind das?', ['10', '5', '25'], 'Jede der 5 Waren lässt sich mit 4 anderen tauschen, und jedes Paar zählt nur einmal. Mit Geld genügen 5 Preise.', KNOBEL],
      ['Wie kamen Menschen in kleinen Dörfern früher oft ohne Geld aus?', ['Sie halfen sich und merkten sich, wer wem etwas schuldet.', 'Sie brauchten nie etwas von anderen.', 'Sie bezahlten mit Kreditkarten.'], 'Genau. Forschende vermuten: Im eigenen Dorf wurde viel geholfen und geborgt. Getauscht hat man eher mit Fremden.', SCHLAU]
    ]
  },
  /* 2 Werkstatt */ {
    alle: [
      ['Ein großer Goldbarren ist kleiner als eine Milchpackung. Wie schwer ist er?', ['Ungefähr 12 Kilo', 'Ungefähr 1 Kilo', 'Ungefähr 100 Kilo'], 'Gold ist unglaublich schwer. So viel wiegen zwölf volle Milchpackungen!', SCHAETZ, ['barren']],
      ['Welches Geld wäre nach einer Woche grün und pelzig?', ['brot|Geld aus Brot', 'muschel|Geld aus Muscheln', 'gold|Geld aus Gold', 'stein|Geld aus Stein'], 'Igitt! Gutes Geld muss lange halten.', SCHLAU]
    ],
    k: [
      ['Ich bin gelb und glänze. Ich roste nie und bin sehr schwer. Piraten träumen von mir. Wer bin ich?', ['gold|Gold', 'sonne|Sonne', 'sand|Sand'], 'Ja, das Gold! Es ist selten und hält ewig.', WERBIN],
      ['„Geld muss immer rund sein.“', STIMMT_NEIN, 'Geldscheine sind eckig, und Geld auf dem Konto hat gar keine Form. Wichtig ist, dass alle es annehmen.', STIMMT, ['euro', 'schein']]
    ],
    g: [
      ['Stell dir alles Gold, das Menschen je gefunden haben, als einen einzigen Würfel vor. Wie lang ist eine Kante?', ['Ungefähr 22 Meter', 'Ungefähr 2 Meter', 'Ungefähr 2 Kilometer'], 'Der Würfel wäre nur so hoch wie ein siebenstöckiges Haus. So selten ist Gold!', SCHAETZ, ['barren']],
      ['Bei den Azteken waren Kakaobohnen Geld. Bei welchem Test fallen sie durch?', ['Sie halten nicht ewig.', 'Man kann sie nicht zählen.', 'Man kann sie nicht tragen.'], 'Kakaobohnen verderben irgendwann. Aber lecker wäre dieses Geld schon!', SCHLAU]
    ]
  },
  /* 3 Zeithöhle */ {
    alle: [
      ['In Schweden gab es 1644 Münzen aus Kupfer, so groß wie ein Tablett. Wie schwer war eine?', ['Fast 20 Kilo', 'Fast 2 Kilo', 'Ungefähr 200 Gramm'], 'Stell dir vor, du kaufst dir damit ein Eis! Kein Wunder, dass Schweden später die ersten Geldscheine in Europa druckte.', SCHAETZ],
      ['„Auf der Insel Yap fiel ein riesiger Geldstein ins Meer. Trotzdem hat man weiter damit bezahlt.“', STIMMT_JA, 'Das erzählt man sich dort wirklich. Alle wussten ja, wem der Stein gehört. Gesehen hat ihn nie wieder jemand.', STIMMT, ['stein', 'wasser']]
    ],
    k: [
      ['Welches Bezahlen ist das jüngste?', ['handy|Mit dem Handy', 'schein|Mit Geldscheinen', 'gold|Mit Goldmünzen'], 'Genau. Münzen sind über 2.600 Jahre alt. Mit dem Handy bezahlen wir erst seit ein paar Jahren.', KNOBEL],
      ['Auf mir sind Zahlen und Bilder. Man kann mich falten. Je größer meine Zahl, desto mehr bin ich wert. Wer bin ich?', ['schein|Geldschein', 'euro|Münze', 'karte|Bankkarte'], 'Der Geldschein! Eine Münze zu falten schafft nicht einmal Ben.', WERBIN]
    ],
    g: [
      ['Im November 1923 war das Geld in Deutschland fast nichts mehr wert. Wie viel kostete ein Kilo Brot?', ['Mehr als 200 Milliarden Mark', 'Ungefähr 200 Mark', 'Ungefähr 2 Millionen Mark'], 'Unglaublich, aber wahr. Viele holten ihren Lohn in Körben ab und gaben ihn sofort aus. So etwas heißt Hyperinflation.', SCHAETZ, ['brot']],
      ['Welche Reihenfolge stimmt?', ['Muscheln, Münzen, Geldscheine, Bitcoin', 'Münzen, Muscheln, Bitcoin, Geldscheine', 'Geldscheine, Münzen, Muscheln, Bitcoin'], 'Genau, und zwischen Muscheln und Bitcoin liegen mehr als 3.000 Jahre.', KNOBEL]
    ]
  },
  /* 4 Marktplatz */ {
    alle: [
      ['„Wenn alle plötzlich doppelt so viel Geld haben, sind alle doppelt so reich.“', STIMMT_NEIN, 'Es gibt ja nicht mehr Brote und Bälle als vorher. Bald kostet einfach alles mehr.', STIMMT, ['muschel', 'muschel']],
      ['Ein Brot hat gestern 2 Muscheln gekostet, heute kostet es 4. Wie viele Brote bekommst du heute für 8 Muscheln?', ['2 Brote', '4 Brote', '8 Brote'], 'Gestern wären es noch 4 Brote gewesen. Deine Muscheln sind heute weniger wert.', KNOBEL, ['brot']]
    ],
    k: [
      ['Wann kann die Eisverkäuferin am meisten für ein Eis verlangen?', ['Im heißen Sommer', 'Im kalten Winter', 'Nachts um drei'], 'Wenn viele etwas haben wollen, kann der Preis steigen.', KNOBEL, ['eis', 'sonne']],
      ['Ich klebe im Laden an jedem Ding. Mal bin ich groß, mal klein. Ohne mich weißt du nicht, was du bezahlen musst. Wer bin ich?', ['Der Preis', 'Der Einkaufswagen', 'Die Verkäuferin'], 'Stimmt, der Preis. Er kann sich jeden Tag ändern.', WERBIN]
    ],
    g: [
      ['In Simbabwe gab es 2009 einen Geldschein mit unglaublich vielen Nullen. Wie viele standen darauf?', ['14 Nullen', '6 Nullen', '9 Nullen'], 'Das waren 100 Billionen Dollar. Trotzdem konnte man dafür schon bald fast nichts mehr kaufen, weil die Preise so schnell stiegen.', SCHAETZ, ['schein']],
      ['Dein Taschengeld steigt um 5 Prozent. Die Preise steigen auch um 5 Prozent. Wie viel kannst du dir jetzt kaufen?', ['Genauso viel wie vorher', '5 Prozent mehr', '10 Prozent mehr'], 'Du hast mehr Geld, aber alles kostet auch mehr. Das gleicht sich genau aus.', KNOBEL]
    ]
  },
  /* 5 Leuchtturm */ {
    alle: [
      ['Im Jahr 2010 kaufte jemand zwei Pizzas mit Bitcoin. Wie viele Bitcoin hat das gekostet?', ['10.000 Bitcoin', '2 Bitcoin', '100 Bitcoin'], 'Damals waren sie zusammen nur ungefähr 40 Dollar wert. Später wären es viele Millionen gewesen. Das konnte niemand wissen.', SCHAETZ, ['pizza', 'pizza']],
      ['In vier Inselbüchern steht: Lin hat 7 Muscheln. In einem steht: Lin hat 70. Was stimmt wohl?', ['Lin hat 7 Muscheln.', 'Lin hat 70 Muscheln.', 'Lin hat 77 Muscheln.'], 'Vier gegen eins! Da hat sich jemand verschrieben oder geschummelt.', KNOBEL, ['buch', 'buch', 'buch', 'buch', 'buch']]
    ],
    k: [
      ['„Einen Bitcoin kannst du in die Hosentasche stecken.“', STIMMT_NEIN, 'Bitcoin gibt es nur auf Computern. Goldene Münzen mit einem B darauf sind nur Andenken.', STIMMT, ['bitcoin']],
      ['In mir steht, wem was gehört. Jeder auf der Insel hat eins von mir, und alle sind gleich. Wer bin ich?', ['buch|Das Inselbuch', 'schatzkarte|Die Schatzkarte', 'brief|Ein Brief'], 'Richtig! Weil alle dasselbe Buch haben, kann keiner heimlich etwas ändern.', WERBIN]
    ],
    g: [
      ['Wer hat Bitcoin erfunden?', ['Das weiß bis heute niemand genau.', 'Die Europäische Zentralbank', 'Der Chef von Google'], 'Die Erfindung kam von jemandem, der sich Satoshi Nakamoto nannte. Vielleicht war es sogar eine ganze Gruppe.', SCHLAU, ['bitcoin']],
      ['In wie viele kleine Teile kann man einen Bitcoin zerlegen?', ['In 100 Millionen', 'In 100', 'Gar nicht'], 'So ein winziges Teilchen heißt Satoshi. Niemand braucht also einen ganzen Bitcoin, um etwas zu bezahlen.', SCHAETZ, ['bitcoin']]
    ]
  },
  /* 6 Baumhaus */ {
    alle: [
      ['Ich habe einen Schlitz im Rücken. Je mehr du sparst, desto schwerer werde ich. Wer bin ich?', ['sparschwein|Sparschwein', 'briefkasten|Briefkasten', 'kuh|Kuh'], 'Oink! Das Sparschwein ist geduldig und hat immer Hunger.', WERBIN],
      ['Du legst jeden Tag eine Muschel ins Glas. Wie viele liegen nach zwei Wochen darin?', ['14 Muscheln', '7 Muscheln', '20 Muscheln'], 'Zwei Wochen haben 14 Tage. Kleine Schritte werden schnell viel.', KNOBEL, ['glas', 'muschel']]
    ],
    k: [
      ['In drei davon kannst du gut Muscheln sammeln. Worin nicht?', ['lolli|Lolli', 'sparschwein|Sparschwein', 'glas|Glas', 'kiste|Kiste'], 'Ein Lolli ist schnell weg. Und kleben würde er auch!', WASNICHT],
      ['„Nur wer viel Geld hat, kann sparen.“', STIMMT_NEIN, 'Auch eine Muschel in der Woche zählt. Nach einem Jahr sind das 52!', STIMMT, ['sparschwein']]
    ],
    g: [
      ['Plan A: jede Woche 2 Euro sparen. Plan B: in der ersten Woche 1 Cent, danach jede Woche doppelt so viel wie in der Woche davor. Was bringt nach 12 Wochen mehr?', ['Plan B mit dem einen Cent', 'Plan A mit den 2 Euro', 'Beide bringen gleich viel.'], 'Plan A bringt 24 Euro, Plan B sogar 40,95 Euro. Allerdings musst du in der zwölften Woche über 20 Euro einzahlen!', KNOBEL, ['sparschwein', 'sparschwein']],
      ['„Wer jeden Tag 1 Euro weniger für Süßes ausgibt, hat nach einem Jahr 365 Euro mehr.“', STIMMT_JA, 'Genau, 365 Tage mal 1 Euro. Ob dir das den Verzicht wert ist, entscheidest du.', STIMMT, ['lolli']]
    ]
  },
  /* 7 Saftstand */ {
    alle: [
      ['„Wer viel verkauft, macht immer Gewinn.“', STIMMT_NEIN, 'Nur wenn mehr hereinkommt, als alles gekostet hat. Wer seinen Saft zu billig verkauft, verliert mit jedem Becher.', STIMMT, ['becher', 'becher', 'becher']],
      ['Gestern hat Mila 6 Becher verkauft. Heute ist es heiß und sie verkauft doppelt so viele. Wie viele Becher sind das an beiden Tagen zusammen?', ['18 Becher', '12 Becher', '8 Becher'], '6 von gestern und 12 von heute, das macht 18.', KNOBEL, ['becher', 'sonne']]
    ],
    k: [
      ['Ben kauft Äpfel für 5 Muscheln und verkauft den Saft für 8. Was bleibt ihm?', ['3 Muscheln', '13 Muscheln', '8 Muscheln'], '8 minus 5 sind 3. Das ist sein Gewinn.', KNOBEL, ['apfel', 'becher']],
      ['Mila baut ihren Saftstand auf. Was braucht sie dafür nicht?', ['drachen|Drachen', 'apfel|Äpfel', 'becher|Becher', 'presse|Saftpresse'], 'Ein Drachen macht keinen Saft. Höchstens Reklame, wenn er hoch genug fliegt!', WASNICHT]
    ],
    g: [
      ['Ein Eis und ein Keks kosten zusammen 12 Muscheln. Das Eis kostet 10 Muscheln mehr als der Keks. Was kostet der Keks?', ['1 Muschel', '2 Muscheln', '10 Muscheln'], 'Fies, oder? Der Keks kostet 1 und das Eis 11. Das macht zusammen 12, und der Unterschied ist genau 10. Fast alle sagen zuerst 2.', KNOBEL, ['eis', 'keks']],
      ['Milas Stand kostet 10 Muscheln Miete am Tag. An jedem Becher verdient sie 2 Muscheln. Mit welchem Becher beginnt der Gewinn?', ['Mit dem 6. Becher', 'Mit dem 5. Becher', 'Mit dem 10. Becher'], 'Nach 5 Bechern ist die Miete gerade bezahlt. Erst der sechste bringt Gewinn.', KNOBEL, ['becher']]
    ]
  },
  /* 8 Versteck */ {
    alle: [
      ['Aus A wird B, aus B wird C, und immer so weiter. Auf dem Zettel steht NVU. Wie heißt das Wort?', ['MUT', 'HUT', 'GUT'], 'Geknackt! Jeder Buchstabe rutscht einfach einen Platz zurück.', KNOBEL, ['scheibe']],
      ['„Der Name von deinem Haustier ist ein gutes Passwort.“', STIMMT_NEIN, 'Das errät jeder, der dich kennt. Besser sind mehrere Wörter, die nichts miteinander zu tun haben.', STIMMT, ['hund', 'schloss']]
    ],
    k: [
      ['Ich habe Zähne, beiße aber nie. Ich passe nur in ein einziges Schloss. Wer bin ich?', ['schluessel|Schlüssel', 'saege|Säge', 'krebs|Krebs'], 'Der Schlüssel! Pass gut auf ihn auf.', WERBIN],
      ['Was verrätst du im Internet besser niemandem?', ['haus|Wo du wohnst', 'eis|Dein Lieblingseis', 'sonne|Dein Lieblingswetter'], 'Richtig. Deine Adresse geht Fremde nichts an.', SCHLAU]
    ],
    g: [
      ['Ein Zahlenschloss hat 3 Rädchen mit den Ziffern 0 bis 9. Wie viele Möglichkeiten gibt es?', ['1.000', '30', '300'], '10 mal 10 mal 10. Mit einem vierten Rädchen sind es schon 10.000.', SCHAETZ, ['schloss']],
      ['Lin schickt Noa einen Brief in Geheimschrift und legt den Schlüssel gleich dazu. Was ist daran nicht klug?', ['Wer den Brief abfängt, kann ihn auch lesen.', 'Der Brief wird zu schwer.', 'Noa kann ihn dann nicht mehr lesen.'], 'Darum schickt man Schloss und Schlüssel nie zusammen los. Am besten verabredet man den Schlüssel vorher.', SCHLAU, ['brief', 'schluessel']]
    ]
  },
  /* 9 Kaufhaus */ {
    alle: [
      ['Warum liegen Süßigkeiten im Supermarkt oft direkt an der Kasse?', ['Weil man beim Warten leicht zugreift', 'Weil sie dort länger frisch bleiben', 'Weil sonst nirgends Platz ist'], 'Genau. Wer in der Schlange steht, hat Zeit zum Wünschen.', SCHLAU, ['lolli', 'kasse']],
      ['„Drei Stück für 6 Euro ist immer billiger, als einzeln zu kaufen.“', STIMMT_NEIN, 'Rechne nach! Kostet eins 1,50 Euro, zahlst du für drei nur 4,50 Euro. Und vielleicht brauchst du ja nur eins.', STIMMT]
    ],
    k: [
      ['Welcher Satz ist Werbung?', ['„Der leckerste Keks der Welt!“', '„Bitte die Hände waschen.“', '„Der Bus kommt um 8 Uhr.“'], 'Klar, das ist Werbung. Wo der leckerste Keks der Welt wirklich liegt, weiß nämlich keiner.', KNOBEL, ['keks']],
      ['Ein Ball kostet 5 Muscheln. Auf dem Schild steht: „Heute 2 Muscheln billiger!“ Was bezahlst du?', ['3 Muscheln', '2 Muscheln', '7 Muscheln'], '5 minus 2 sind 3. Aber brauchst du überhaupt einen Ball?', KNOBEL, ['ball']]
    ],
    g: [
      ['Ein T-Shirt kostet 20 Euro. Erst wird es 10 Prozent teurer, dann gibt es 10 Prozent Rabatt. Was kostet es jetzt?', ['19,80 Euro', '20 Euro', '22 Euro'], '20 plus 2 sind 22. Zehn Prozent davon sind 2,20. Bleiben 19,80 Euro.', KNOBEL],
      ['Eine App kostet nichts. Womit verdient die Firma trotzdem oft Geld?', ['Mit Werbung und mit deinen Daten', 'Gar nicht, sie ist einfach nett', 'Mit dem Strom aus deinem Akku'], 'Stimmt. Wenn etwas kostenlos ist, lohnt sich die Frage: Womit bezahle ich eigentlich?', SCHLAU, ['handy']]
    ]
  },
  /* 10 Brücke */ {
    alle: [
      ['Drei davon bezahlen alle zusammen. Was bezahlst du selbst?', ['lolli|Lolli', 'strasse|Straße', 'schule|Schule', 'feuerwehr|Feuerwehr'], 'Den Lolli darfst du dafür auch ganz allein essen.', WASNICHT],
      ['Vier Freunde legen zusammen, jeder gibt 3 Muscheln. Das Seil kostet 10. Wie viel bleibt übrig?', ['2 Muscheln', '7 Muscheln', 'Gar nichts'], '4 mal 3 sind 12. Davon gehen 10 ab.', KNOBEL, ['seil']]
    ],
    k: [
      ['„Der Spielplatz ist umsonst, weil ihn niemand bezahlt hat.“', STIMMT_NEIN, 'Rutsche und Schaukel kosten viel Geld. Das haben alle zusammen bezahlt.', STIMMT, ['rutsche']],
      ['Ich bin rot, habe eine Leiter und mache Tatütata. Alle zusammen bezahlen mich. Wer bin ich?', ['feuerwehr|Feuerwehr', 'boot|Boot', 'rad|Fahrrad'], 'Tatütata, die Feuerwehr ist da! Und sie kommt zu jedem, egal wie viel Geld er hat.', WERBIN]
    ],
    g: [
      ['Wenn du dir ein Eis kaufst, zahlst du auch Steuern. Wo stecken sie?', ['Im Preis', 'In der Waffel', 'Kinder zahlen gar keine.'], 'In fast jedem Preis steckt die Mehrwertsteuer. So zahlen schon Kinder Steuern, meistens ohne es zu merken.', SCHLAU, ['eis']],
      ['Der Inselrat stimmt ab: Brücke oder Brunnen? Es gibt 9 Stimmen, und die Brücke bekommt genau eine mehr. Wie viele hat sie?', ['5 Stimmen', '6 Stimmen', '8 Stimmen'], '5 für die Brücke und 4 für den Brunnen, das macht 9.', KNOBEL, ['bruecke']]
    ]
  },
  /* 11 Druckerei */ {
    alle: [
      ['Woraus sind Euro-Scheine gemacht?', ['Aus Baumwolle', 'Aus Holz', 'Aus Plastik'], 'Genau, aus Baumwolle, fast wie dein T-Shirt. Darum fühlen sie sich so griffig an.', SCHLAU, ['schein']],
      ['Wie viele verschiedene Euro-Münzen gibt es?', ['8', '5', '12'], '1, 2, 5, 10, 20 und 50 Cent, dazu 1 und 2 Euro. Hättest du es gewusst?', SCHAETZ, ['euro']]
    ],
    k: [
      ['Halte mich gegen das Licht, dann erscheint ein verstecktes Bild. Wer bin ich?', ['schein|Echter Geldschein', 'karte|Bankkarte', 'schild|Straßenschild'], 'Richtig! Das versteckte Bild heißt Wasserzeichen.', WERBIN],
      ['„Mit Spielgeld darf man im Laden bezahlen.“', STIMMT_NEIN, 'Spielgeld ist nur zum Spielen da. Wer damit im Laden bezahlen will, betrügt.', STIMMT, ['schein']]
    ],
    g: [
      ['Von 9 Goldmünzen ist eine falsch und etwas leichter. Du hast eine Waage mit zwei Schalen. Wie oft musst du höchstens wiegen, um sie zu finden?', ['2 Mal', '4 Mal', '8 Mal'], 'Lege 3 gegen 3, dann weißt du, in welchem Dreierhaufen sie steckt. Davon wiegst du 1 gegen 1. Fertig!', KNOBEL, ['gold', 'gold', 'gold']],
      ['Warum bekamen Münzen aus Gold und Silber früher Rillen am Rand?', ['Damit man sah, wenn jemand etwas abgefeilt hatte', 'Damit sie besser rollen', 'Damit sie schöner klimpern'], 'Manche kratzten heimlich Gold vom Rand ab und gaben die Münze trotzdem aus. Mit Rillen fiel das sofort auf.', SCHLAU, ['gold']]
    ]
  },
  /* 12 Werft */ {
    alle: [
      ['„Wenn Tariks Boot untergeht, muss er Ada nichts zurückzahlen.“', STIMMT_NEIN, 'Geliehen bleibt geliehen, auch wenn etwas schiefgeht. Darum überlegt man sich Schulden gut.', STIMMT, ['boot']],
      ['Tarik schuldet Ada 12 Muscheln. Er gibt ihr jede Woche 3 zurück. Wie viele Wochen dauert das?', ['4 Wochen', '3 Wochen', '9 Wochen'], '12 geteilt durch 3 sind 4. Dann ist er schuldenfrei!', KNOBEL, ['muschel']]
    ],
    k: [
      ['Lin leiht sich 4 Murmeln und gibt 5 zurück. Wie viele Murmeln davon sind Zinsen?', ['1 Murmel', '4 Murmeln', '9 Murmeln'], 'Genau eine. Die gab es extra fürs Leihen.', KNOBEL, ['murmeln']],
      ['Du hast dir von Noa ein Buch geliehen. Im Regen wird es nass. Was machst du?', ['Ich sage es Noa und mache es wieder gut.', 'Ich lege es heimlich zurück.', 'Ich sage, dass es schon so war.'], 'Das ist mutig und ehrlich. Dann leiht dir Noa bestimmt wieder etwas.', SCHLAU, ['buch', 'regen']]
    ],
    g: [
      ['Seerosen verdoppeln sich jeden Tag. Nach 10 Tagen ist der ganze Teich bedeckt. Wann war er halb bedeckt?', ['Nach 9 Tagen', 'Nach 5 Tagen', 'Nach 2 Tagen'], 'Am letzten Tag verdoppeln sie sich ja noch einmal. So wachsen auch Schulden mit Zinsen: erst langsam, dann rasend schnell.', KNOBEL],
      ['Falte in Gedanken ein Blatt Papier 42 Mal. Wie dick wird der Stapel?', ['Er reicht bis zum Mond.', 'Er ist so dick wie ein Buch.', 'Er ist so hoch wie ein Haus.'], 'Jedes Falten verdoppelt die Dicke, darum geht es so schnell. In echt schaffst du mit einem normalen Blatt ungefähr 7 Mal.', SCHAETZ, ['mond']]
    ]
  },
  /* 13 Wechselstube */ {
    alle: [
      ['Wie viele verschiedene Währungen gibt es ungefähr auf der Welt?', ['Ungefähr 180', 'Ungefähr 10', 'Ungefähr 2.000'], 'Viele Länder haben ihr eigenes Geld. Manche teilen sich eines, so wie beim Euro.', SCHAETZ, ['erde']],
      ['Eine Perle ist so viel wert wie 3 Muscheln. Mila hat 2 Perlen und 1 Muschel. Wie viele Muscheln wären das zusammen?', ['7 Muscheln', '6 Muscheln', '3 Muscheln'], 'Die 2 Perlen sind 6 Muscheln wert. Dazu kommt noch die eine.', KNOBEL, ['perle', 'perle', 'muschel']]
    ],
    k: [
      ['Drei davon sind Geld aus anderen Ländern. Was nicht?', ['Pudel', 'Dollar', 'Franken', 'Pfund'], 'Einen Pudel kannst du streicheln, aber nicht wechseln! Mit Franken bezahlt man in der Schweiz, mit Pfund in Großbritannien und mit Dollar in den USA.', WASNICHT],
      ['„In Spanien bezahlt man mit demselben Geld wie in Deutschland.“', STIMMT_JA, 'In beiden Ländern gibt es den Euro. Nur eine Seite der Münzen sieht anders aus.', STIMMT, ['euro']]
    ],
    g: [
      ['In wie vielen Ländern der Europäischen Union bezahlt man mit dem Euro?', ['In 21 Ländern', 'In allen 27 Ländern', 'In 12 Ländern'], 'Das ist der Stand von 2026. Zuletzt kam Bulgarien dazu. Dänemark und Polen haben zum Beispiel weiter ihr eigenes Geld.', SCHAETZ, ['euro']],
      ['Das Wort Dollar kommt aus dem Deutschen. Aus welchem Wort ist es entstanden?', ['Taler', 'Dolch', 'Tausend'], 'Aus dem Joachimstaler, einer alten Silbermünze, wurde der Taler und daraus der Dollar.', SCHLAU]
    ]
  },
  /* 14 Werkhof */ {
    alle: [
      ['Zwei Väter und zwei Söhne basteln Drachen, jeder genau einen. Am Ende sind es aber nur drei. Wie geht das?', ['Es sind Opa, Vater und Sohn.', 'Einer hat geschummelt.', 'Ein Drachen ist weggeflogen.'], 'Der Mittlere ist beides: Vater und Sohn.', KNOBEL, ['drachen', 'drachen', 'drachen']],
      ['Allein braucht Ben 4 Stunden zum Aufräumen. Noa hilft und ist genauso schnell. Wie lange dauert es zu zweit?', ['2 Stunden', '4 Stunden', '8 Stunden'], 'Jeder macht die Hälfte. Und lustiger ist es auch!', KNOBEL, ['uhr']]
    ],
    k: [
      ['Ich stehe auf, wenn du noch schläfst. Darum gibt es morgens frische Brötchen. Wer bin ich?', ['Die Bäckerin', 'Die Lehrerin', 'Der Pilot'], 'Genau, so wie Ada auf der Muschelinsel.', WERBIN, ['brot']],
      ['Womit bastelst du bestimmt keinen Drachen?', ['melone|Melone', 'schere|Schere', 'leim|Leim', 'seil|Schnur'], 'Eine fliegende Melone? Dann lieber Kopf einziehen!', WASNICHT]
    ],
    g: [
      ['3 Kinder bauen in 3 Stunden 3 Drachen. Wie lange brauchen 6 Kinder für 6 Drachen?', ['3 Stunden', '6 Stunden', '1 Stunde'], 'Jedes Kind braucht 3 Stunden für einen Drachen, und alle bauen gleichzeitig.', KNOBEL, ['drachen']],
      ['Ein altes Wort für Gehalt ist Salär. Welches Lebensmittel steckt darin?', ['Salz', 'Salat', 'Salami'], 'Es kommt vom lateinischen Wort „sal“, das heißt Salz. Ohne Kühlschrank war Salz sehr wertvoll, denn damit blieb Essen länger haltbar.', SCHLAU]
    ]
  },
  /* 15 Bank */ {
    alle: [
      ['„In der Bank liegt dein Geld in einem Fach mit deinem Namen.“', STIMMT_NEIN, 'Die Bank merkt sich nur, wie viel dir gehört. Einen großen Teil des Geldes verleiht sie weiter.', STIMMT, ['bank']],
      ['Das Wort Bank kommt aus dem Italienischen. Was war ein banco früher?', ['Der Tisch der Geldwechsler', 'Eine Bank im Park', 'Ein Sparschwein'], 'Auf dem Markt stand ein Tisch, an dem Geld gewechselt wurde. Daraus wurde unsere Bank.', SCHLAU]
    ],
    k: [
      ['Ich bin aus dickem Stahl und passe auf Schätze auf. Ohne die richtige Zahl geht meine Tür nicht auf. Wer bin ich?', ['tresor|Tresor', 'haus|Haus', 'ranzen|Schulranzen'], 'Der Tresor! In den Schulranzen passen ja eher Pausenbrote.', WERBIN],
      ['Du hast 10 Perlen auf dem Konto. Du bringst 5 dazu und holst 3 ab. Wie viele sind es jetzt?', ['12 Perlen', '18 Perlen', '8 Perlen'], '10 plus 5 sind 15, minus 3 sind 12.', KNOBEL, ['perle']]
    ],
    g: [
      ['Die Bank hat 100 Perlen bekommen und 80 davon verliehen. Wie viele Kunden können sofort je 5 Perlen abheben?', ['4 Kunden', '16 Kunden', '20 Kunden'], 'Im Tresor liegen nur noch 20 Perlen. Das reicht für 4.', KNOBEL, ['tresor']],
      ['Geht in der EU eine Bank pleite, ist das Geld der Kunden geschützt. Bis zu welchem Betrag?', ['100.000 Euro', '1.000 Euro', 'Ohne jede Grenze'], 'Das gilt für jede Person und jede Bank. Es heißt Einlagensicherung.', SCHAETZ, ['bank']]
    ]
  },
  /* 16 Garten */ {
    alle: [
      ['Es hagelt! Was sitzt sicher unter der Erde?', ['karotte|Karotte', 'erdbeere|Erdbeere', 'melone|Melone'], 'Jede Sorte hat andere Stärken. Darum ist ein gemischtes Beet so klug.', KNOBEL],
      ['Ben pflanzt 4 Reihen mit je 5 Karotten. Die Schnecken fressen 6 davon. Wie viele bleiben übrig?', ['14 Karotten', '20 Karotten', '3 Karotten'], '4 mal 5 sind 20, minus 6 sind 14. Da werden alle satt, sogar die Schnecken.', KNOBEL, ['karotte', 'schnecke']]
    ],
    k: [
      ['„Wer alles auf eine Karte setzt, geht auf Nummer sicher.“', STIMMT_NEIN, 'Im Gegenteil! Geht die eine Sache schief, ist alles weg. Verteilen ist klüger.', STIMMT],
      ['Ich habe mein Haus immer dabei und ziehe eine Schleimspur hinter mir her. Salat finde ich köstlich. Wer bin ich?', ['schnecke|Schnecke', 'schildkroete|Schildkröte', 'krebs|Krebs'], 'Die Schnecke! Tilda trägt ihr Haus zwar auch herum, aber ganz ohne Schleim.', WERBIN]
    ],
    g: [
      ['Dein Geld steckt je zur Hälfte in zwei Dingen. Eines verliert die Hälfte von seinem Wert, das andere bleibt gleich. Wie viel hast du insgesamt verloren?', ['Ein Viertel', 'Die Hälfte', 'Gar nichts'], 'Aus 50 und 50 werden 25 und 50. Von 100 sind also noch 75 da.', KNOBEL, ['korb', 'korb']],
      ['„Wer drei verschiedene Melonensorten pflanzt, hat sein Risiko gut verteilt.“', STIMMT_NEIN, 'Leider kaum. Eine Melonenkrankheit trifft vielleicht alle drei. Verteilen hilft nur, wenn die Dinge wirklich verschieden sind.', STIMMT, ['melone', 'melone', 'melone']]
    ]
  },
  /* 17 Sturmwarte */ {
    alle: [
      ['„Wer eine Versicherung hat, dem passiert nichts Schlimmes mehr.“', STIMMT_NEIN, 'Der Sturm kommt trotzdem. Aber du bist mit dem Schaden nicht allein.', STIMMT, ['sturm']],
      ['Zehn Familien zahlen je 3 Perlen in den Topf. Ein neues Dach kostet 15 Perlen. Wie viele Dächer kann der Topf bezahlen?', ['2 Dächer', '3 Dächer', '10 Dächer'], '10 mal 3 sind 30, und 30 geteilt durch 15 sind 2.', KNOBEL, ['topf', 'dach']]
    ],
    k: [
      ['Ich heule, obwohl ich gar nicht traurig bin. Ich trage Dächer weg und habe keine Hände. Wer bin ich?', ['sturm|Sturm', 'hund|Hund', 'kuh|Kuh'], 'Huiii, der Sturm! Halt deine Mütze fest.', WERBIN],
      ['Drei davon schützen dich bei Sturm und Regen. Was nicht?', ['eis|Eis', 'dach|Dach', 'jacke|Jacke', 'schirm|Schirm'], 'Ein Eis hilft höchstens gegen schlechte Laune.', WASNICHT]
    ],
    g: [
      ['In Hamburg gibt es eine der ältesten Versicherungen der Welt. Sie hilft nach Bränden. Seit wann?', ['Seit 1676', 'Seit 1976', 'Seit 1276'], 'Sie heißt Feuerkasse. Viele zahlten gemeinsam ein, damit nach einem Brand niemand alles verliert.', SCHAETZ, ['feuer', 'haus']],
      ['Ein Handy kostet 200 Euro, die Versicherung dafür 8 Euro im Monat. Wann hast du so viel bezahlt wie für ein neues?', ['Nach 25 Monaten', 'Nach 8 Monaten', 'Nach 100 Monaten'], '200 geteilt durch 8 sind 25, also gut zwei Jahre. Bei kleineren Dingen reicht oft ein Notgroschen.', KNOBEL, ['handy']]
    ]
  },
  /* 18 Münzturm */ {
    alle: [
      ['„Dreht die Zentralbank am Hebel, ändern sich die Preise schon am nächsten Tag.“', STIMMT_NEIN, 'Das dauert lange, oft länger als ein Jahr. Darum ist Otas Arbeit so knifflig.', STIMMT, ['turmuhr']],
      ['In welcher Stadt steht das Hochhaus der Europäischen Zentralbank?', ['In Frankfurt', 'In Paris', 'Auf dem Mond'], 'In Frankfurt am Main. Dort beraten Menschen aus vielen Ländern über den Euro.', SCHLAU, ['euro']]
    ],
    k: [
      ['Ein Brot kostet heute 10 Muscheln. Jedes Jahr kostet es 1 Muschel mehr. Was kostet es in 3 Jahren?', ['13 Muscheln', '11 Muscheln', '30 Muscheln'], '10 plus 3 sind 13. So werden Dinge langsam teurer.', KNOBEL, ['brot']],
      ['Ich habe Zeiger, aber keine Hände. Ich sage dir, wann es losgeht, und spreche doch kein Wort. Wer bin ich?', ['turmuhr|Turmuhr', 'krone|Krone', 'lampe|Lampe'], 'Tick, tack, die Uhr! Bei Ota zeigt sie sogar, wie schnell die Preise steigen.', WERBIN]
    ],
    g: [
      ['Die Preise steigen jedes Jahr um 2 Prozent. Was kostet ein Buch für 10 Euro nach 10 Jahren?', ['Ungefähr 12,20 Euro', 'Genau 10,20 Euro', 'Ungefähr 20 Euro'], 'Jedes Jahr kommen 2 Prozent auf den schon gestiegenen Preis dazu. Darum ist es etwas mehr als 12 Euro.', SCHAETZ, ['buch']],
      ['Warum entscheiden bei uns nicht Politiker über die Zinsen, sondern die Zentralbank?', ['Vor einer Wahl wäre die Versuchung groß, Geld zu verteilen.', 'Politiker können nicht rechnen.', 'Der Hebel ist ihnen zu schwer.'], 'Darum sind viele Zentralbanken unabhängig. Kritiker fragen dafür: Und wer kontrolliert dann die Zentralbank?', SCHLAU]
    ]
  },
  /* 19 Funkstation */ {
    alle: [
      ['Seit welchem Jahr gibt es Bitcoin?', ['Seit 2009', 'Seit 1909', 'Seit 1989'], 'Im Januar 2009 entstand der allererste Block. Bitcoin ist also jünger als deine Lehrerin!', SCHAETZ, ['bitcoin']],
      ['Sechs Satelliten stehen im Kreis. Jeder ist nur mit seinen zwei Nachbarn verbunden. Wie viele Funkstrahlen sind das?', ['6 Strahlen', '12 Strahlen', '3 Strahlen'], 'Jeder Strahl gehört zu zwei Satelliten. Darum sind es nur 6.', KNOBEL, ['satellit', 'satellit', 'satellit', 'satellit', 'satellit', 'satellit']]
    ],
    k: [
      ['Drei davon findest du im Weltall. Was nicht?', ['kuh|Kuh', 'satellit|Satellit', 'komet|Komet', 'planet|Planet'], 'Muh! Ohne Raumanzug wäre es ihr dort auch viel zu kalt.', WASNICHT],
      ['„Wenn viele gemeinsam aufpassen, darf auch mal einer schlafen.“', STIMMT_JA, 'Genau das ist der Trick. Die anderen passen ja weiter auf.', STIMMT, ['mond']]
    ],
    g: [
      ['Ein Spinnennetz reißt an einer Stelle und hält trotzdem. Was funktioniert ähnlich?', ['Das Internet', 'Eine Fahrradkette', 'Ein Fahrstuhl'], 'Fällt eine Leitung aus, nehmen die Daten einen anderen Weg. Reißt dagegen ein Kettenglied, ist die Fahrt vorbei.', SCHLAU, ['spinnennetz']],
      ['„Wer bei Bitcoin mitmachen will, muss erst um Erlaubnis fragen.“', STIMMT_NEIN, 'Das Programm darf jeder herunterladen und benutzen. Manche finden genau das gut, andere finden es gefährlich.', STIMMT, ['bitcoin']]
    ]
  },
  /* 20 Schlüsselmond */ {
    alle: [
      ['„Wer deine geheimen Wörter fotografiert, hat deinen Schlüssel.“', STIMMT_JA, 'Ein Foto ist so gut wie der Zettel selbst. Darum gehören die Wörter nie vor eine Kamera.', STIMMT, ['kamera', 'zettel']],
      ['Quibus Wörter fangen der Reihe nach mit A, B, C und D an: Apfel, Brot, ?, Drachen. Welches Wort fehlt?', ['Clown', 'Fisch', 'Mond'], 'C wie Clown. Aber psst, nicht weitersagen!', KNOBEL, ['quibu']]
    ],
    k: [
      ['Auf mir stand etwas sehr Wichtiges. Dann kam Krümel und hat mich einfach aufgefressen. Wer bin ich?', ['zettel|Quibus Zettel', 'knochen|Ein Knochen', 'keks|Ein Keks'], 'Schnapp, weg war er! Zum Glück weißt du jetzt bessere Verstecke.', WERBIN],
      ['Quibu schreibt zwölf neue Wörter auf. Fünf stehen schon auf dem Zettel. Wie viele fehlen noch?', ['7 Wörter', '5 Wörter', '17 Wörter'], '12 minus 5 sind 7. Und diesmal bekommt Krümel den Zettel nicht!', KNOBEL, ['zettel', 'quibu']]
    ],
    g: [
      ['Du kennst drei geheime Wörter, aber die Reihenfolge ist weg. Wie viele Reihenfolgen gibt es?', ['6', '3', '9'], '3 mal 2 mal 1 sind 6. Bei zwölf Wörtern wären es schon fast 480 Millionen!', KNOBEL, ['mond', 'fisch', 'hut']],
      ['In der echten Liste mit 2.048 Wörtern fangen nie zwei Wörter mit denselben vier Buchstaben an. Warum?', ['Damit man sie nicht verwechselt', 'Weil es hübscher aussieht', 'Weil es nicht genug Wörter gibt'], 'Vier Buchstaben reichen, um jedes Wort sicher zu erkennen. Das hilft beim Abschreiben.', SCHLAU, ['zettel']]
    ]
  },
  /* 21 Raketenhafen */ {
    alle: [
      ['In die Rakete passen genau 10 Kisten. Es gibt Pakete mit 6, 5, 4 und 3 Kisten. Welche zwei machen sie voll?', ['6 und 4', '6 und 5', '5 und 3'], '6 plus 4 sind 10. Die Luke geht zu, es kann losgehen!', KNOBEL, ['rakete', 'paket']],
      ['„Je länger eine Zahlung schon in den Listen steht, desto sicherer ist sie.“', STIMMT_JA, 'Mit jeder Rakete, die hinterherfliegt, wird es schwerer, noch etwas zu ändern.', STIMMT, ['rakete', 'rakete', 'rakete']]
    ],
    k: [
      ['Alle zehn Minuten startet eine Rakete. Wie viele sind das in einer Stunde?', ['6 Raketen', '10 Raketen', '60 Raketen'], 'Eine Stunde hat 60 Minuten. Da passen sechsmal zehn hinein.', KNOBEL, ['uhr', 'rakete']],
      ['Ich habe Feuer unterm Po und will hoch hinaus. Zähl rückwärts, dann geht es los! Wer bin ich?', ['rakete|Rakete', 'drachen|Drachen', 'sternschnuppe|Sternschnuppe'], 'Drei, zwei, eins, Zisch! Die Rakete.', WERBIN]
    ],
    g: [
      ['Etwa alle zehn Minuten kommt ein neuer Bitcoin-Block dazu. Wie viele sind das ungefähr an einem Tag?', ['144', '60', '1.000'], '6 in der Stunde mal 24 Stunden.', SCHAETZ, ['uhr']],
      ['„Wer bei Bitcoin doppelt so viel Geld verschickt, zahlt immer die doppelte Gebühr.“', STIMMT_NEIN, 'Es zählt, wie viel Platz die Zahlung im Block braucht und wie viel gerade los ist.', STIMMT, ['bitcoin']]
    ]
  },
  /* 22 Kristallplanet */ {
    alle: [
      ['Zwei Kinder würfeln, bis eine 6 kommt. Dann würfeln zehn Kinder gleichzeitig. Was ändert sich?', ['Eine 6 kommt meistens schneller.', 'Es dauert länger.', 'Gar nichts'], 'Mehr Würfel, mehr Glück auf einmal. Genauso ist es bei den Suchrobotern.', KNOBEL],
      ['Wann wird ungefähr der letzte neue Bitcoin entstehen?', ['Um das Jahr 2140', 'Nächstes Jahr', 'Nie, es kommen immer neue dazu.'], 'Bis dahin wird die Belohnung immer kleiner. Dabei sein wird wohl niemand von uns.', SCHAETZ, ['bitcoin', 'uhr']]
    ],
    k: [
      ['Du hast 8 Kekse. Jeden Tag isst du die Hälfte von denen, die noch da sind. Wie viele sind nach 2 Tagen übrig?', ['2 Kekse', '4 Kekse', 'Keiner'], 'Erst werden aus 8 Keksen 4, dann aus 4 Keksen 2.', KNOBEL, ['keks']],
      ['Ich bin orange, habe Räder und suche den ganzen Tag nach Zahlen. Strom ist mein Lieblingsessen. Wer bin ich?', ['suchrobo|Suchroboter', 'krebs|Krebs', 'wagen|Achterbahnwagen'], 'Klick, klack, gefunden! Der Suchroboter.', WERBIN]
    ],
    g: [
      ['In den ersten Jahren kamen 10,5 Millionen Bitcoin dazu, danach in gleicher Zeit halb so viele. Wie viele waren es dann zusammen?', ['15,75 Millionen', '21 Millionen', '10,5 Millionen'], 'Die Hälfte von 10,5 sind 5,25. Zusammen macht das 15,75.', KNOBEL, ['bitcoin']],
      ['Bitcoin-Suchcomputer werden sehr heiß. Was macht man in manchen Städten in Finnland mit der Wärme?', ['Man heizt damit Wohnungen.', 'Man backt damit Pizza.', 'Man taut damit den Nordpol auf.'], 'Heißes Wasser fließt durch Rohre in die Häuser. Eine gute Idee! Kritiker sagen trotzdem: Die Computer brauchen sehr viel Strom.', SCHLAU, ['suchrobo', 'haus']]
    ]
  },
  /* 23 Blitzplanet */ {
    alle: [
      ['Wie lange braucht das Licht vom Mond bis zur Erde?', ['Etwas mehr als eine Sekunde', 'Ungefähr eine Stunde', 'Einen ganzen Tag'], 'Nichts ist schneller als Licht. Mit dem Auto wärst du ungefähr ein halbes Jahr unterwegs!', SCHAETZ, ['mond', 'erde']],
      ['Mila, Ben, Noa und Lin stehen in einer Reihe. Zwischen zwei Kindern liegt immer eine Blitzröhre. Durch wie viele Röhren saust das Geld von Mila bis zu Lin?', ['Durch 3', 'Durch 4', 'Durch 2'], 'Von Mila zu Ben, von Ben zu Noa, von Noa zu Lin. Vier Kinder, aber nur drei Röhren!', KNOBEL, ['blitz', 'sterngeld']]
    ],
    k: [
      ['Erst siehst du mich, dann hörst du meinen großen Bruder grummeln. Wer bin ich?', ['blitz|Blitz', 'sonne|Sonne', 'regen|Regen'], 'Der Blitz! Und sein großer Bruder ist der Donner.', WERBIN],
      ['„Eine Limo kostet 2 Sterntaler. Mit 5 Sterntalern bekommst du 3 Limos.“', STIMMT_NEIN, 'Drei Limos kosten 6 Sterntaler. Einer fehlt dir noch.', STIMMT, ['limo', 'limo', 'limo']]
    ],
    g: [
      ['Sechs Freunde wollen sich alle direkt miteinander verbinden. Wie viele Blitzröhren brauchen sie?', ['15', '6', '36'], 'Jeder braucht 5 Röhren, und jede Röhre zählt für zwei. Weil Geld auch über andere wandern kann, genügen in Wirklichkeit viel weniger.', KNOBEL, ['blitz']],
      ['Ein Satoshi ist der hundertmillionste Teil eines Bitcoin. Wozu braucht man so winzige Teile?', ['Um ganz kleine Beträge zu bezahlen', 'Damit man mehr Bitcoin hat', 'Damit der Computer nicht so voll wird'], 'Genau. Einen Kaugummi könntest du sonst gar nicht damit bezahlen.', SCHLAU]
    ]
  },
  /* 24 Wackelplanet */ {
    alle: [
      ['10 Sterntaler kosten 20 Muscheln. Erst steigt der Preis um 5, dann fällt er um 8. Was kosten sie jetzt?', ['17 Muscheln', '33 Muscheln', '7 Muscheln'], '20 plus 5 sind 25, minus 8 sind 17. Ganz schön wackelig!', KNOBEL, ['wagen']],
      ['„Was heute teurer geworden ist, wird morgen auch teurer.“', STIMMT_NEIN, 'Das kann sein, muss aber nicht. Der Preis von heute verrät dir nicht den Preis von morgen.', STIMMT, ['wagen']]
    ],
    k: [
      ['Mit mir geht es rauf und runter, und viele schreien dabei. Trotzdem stellen sie sich gleich wieder an. Wer bin ich?', ['wagen|Achterbahn', 'boot|Boot', 'rad|Fahrrad'], 'Juhuu, die Achterbahn! Nur Klunker stellt sich nicht noch einmal an.', WERBIN],
      ['Jemand im Internet will dich ganz schnell reich machen. Wem erzählst du davon?', ['Einem Erwachsenen, dem ich vertraue', 'Niemandem', 'Allen, damit sie mitmachen'], 'Sehr gut. Solche Versprechen sind fast immer ein Trick.', SCHLAU, ['handy']]
    ],
    g: [
      ['Aus 20 Euro auf dem Wackelplaneten wird erst das Doppelte. Danach gehen drei Viertel davon verloren. Wie viel ist noch da?', ['10 Euro', '20 Euro', '15 Euro'], '20 mal 2 sind 40. Ein Viertel davon bleibt, das sind 10 Euro. Verdoppelt klingt toll, sagt aber nichts darüber, was danach kommt.', KNOBEL, ['wagen']],
      ['Beim Geld treibt viele ein Gefühl an, das FOMO heißt. Das ist eine englische Abkürzung. Wofür?', ['Für die Angst, etwas zu verpassen', 'Für die Freude am Sparen', 'Für den Hunger auf Eis'], 'Aus dieser Angst kaufen viele viel zu schnell. Wer das Gefühl kennt, fällt nicht so leicht darauf herein.', SCHLAU]
    ]
  }
];
WITZE.push(
  ['Wie nennt man einen Bumerang, der nicht zurückkommt?', 'Stock!'],
  ['Was sitzt auf einem Baum und winkt?', 'Ein Huhu!'],
  ['Was ist grün und rennt durch den Wald?', 'Ein Rudel Gurken!'],
  ['Was ist grün, fröhlich und hüpft über die Wiese?', 'Eine Freuschrecke!'],
  ['Welche Handwerker essen am meisten?', 'Die Maurer. Die verputzen ganze Häuser!'],
  ['Wie heißt das Reh mit Vornamen?', 'Kartoffelpü!']
);
