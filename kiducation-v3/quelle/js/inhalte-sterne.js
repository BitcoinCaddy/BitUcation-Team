/* Sternenwelt, Orte 19 bis 24: Geld ohne Chef. Aufbau wie bei den Inseln: k für 6 bis 9 Jahre, plus und g für 10 bis 14.
   Bei jeder Frage steht die richtige Antwort vorn, gemischt wird erst beim Anzeigen.
   Sternengeld ist ausgedacht und funktioniert ähnlich wie Bitcoin. Wo echtes Bitcoin gemeint ist, steht es dabei.
   Überall gilt: Vorteile und Nachteile nennen, nichts versprechen, niemanden überreden. */
E.push(
  {
    ort: 'Funkstation', titel: 'Wo ist hier der Chef?', kurz: 'Wie passt man ohne Chef auf Geld auf?', spielname: 'Sternennetz', gast: 'blip',
    seiten: [
      { bild: ['landung', [['all-mila', 330, 'staunt', 'hoch'], ['blip', 560, 'strahlt', 'hoch']], [], 'Mila landet mit der Rakete in der Sternenwelt. Der Roboter Blip begrüßt sie'], wer: 'blip',
        k: 'Blip! Willkommen in der Sternenwelt. Ich bin Blip, der Funkroboter. Hier oben bezahlen alle mit Sternengeld!', plus: 'Sternengeld ist ausgedacht. Aber es funktioniert ganz ähnlich wie Bitcoin auf der Erde.' },
      { bild: ['funk', [['all-mila', 330, 'denkt', 'zeigt']], [], 'Mila schaut sich in der Funkstation um. Über ihr funken drei Satelliten'], wer: 'all-mila',
        k: 'Und wer ist hier der Chef? Bei uns zu Hause passt Frau Taler auf die Perlen auf. Und Ota sitzt im Münzturm.' },
      { bild: ['funk', [['blip', 60, 'froh', 'zeigt'], ['all-mila', 330, 'staunt', '', 1]], [], 'Blip zeigt nach oben zu den Satelliten'], wer: 'blip',
        k: 'So etwas haben wir nicht. Jeder Satellit hat dieselbe Liste: Wem gehört wie viel Sternengeld? Geht einer kaputt, machen die anderen einfach weiter.', plus: 'Bei Bitcoin sind es viele Tausend Computer auf der ganzen Welt. Jeder hat die ganze Liste und prüft alles nach. Fachleute nennen sie Knoten.' }
    ],
    raetsel: {
      k: [
        ['Wer ist der Chef vom Sternengeld?', ['Niemand, alle passen gemeinsam auf.', 'Der schnellste Satellit', 'Blip'], 'Genau. Blip hilft nur mit, so wie alle anderen auch.'],
        ['Ein Satellit geht kaputt. Was passiert mit dem Sternengeld?', ['Nichts, die anderen haben dieselbe Liste.', 'Es ist alles weg.', 'Alle müssen von vorn anfangen.'], 'Richtig. Darum gibt es so viele davon.'],
        ['Wofür ist ein Chef manchmal gut?', ['Er kann helfen, wenn etwas schiefgeht.', 'Er weiß immer alles.', 'Dann muss niemand mehr arbeiten.'], 'Stimmt. Beides hat gute Seiten: ein Chef, der hilft, und viele, die zusammen aufpassen.']
      ],
      g: [
        ['Wie nennt man ein Netz, das keinen Mittelpunkt hat?', ['Dezentral', 'Zentral', 'Neutral'], 'Genau. Zentral heißt: Alles läuft über eine einzige Stelle. Dezentral heißt: Viele machen gemeinsam mit.'],
        ['Ein Land möchte Bitcoin abschalten. Warum ist das so schwierig?', ['Es läuft auf vielen Tausend Computern in vielen Ländern.', 'Niemand weiß, wie man einen Computer ausschaltet.', 'Bitcoin hat eine eigene Armee.'], 'Richtig. Ein Land kann den Handel verbieten oder strenge Regeln machen. Das Netz selbst läuft woanders weiter.'],
        ['Welchen Nachteil hat ein Netz ohne Chef?', ['Geht etwas schief, bringt es niemand für dich in Ordnung.', 'Es gibt keinen.', 'Es funktioniert nur nachts.'], 'Genau. Es gibt kein Kundentelefon und keinen Knopf zum Zurückholen. Dafür kann dich auch niemand aussperren.'],
        ['Wie ändern sich die Regeln von Bitcoin?', ['Nur wenn sehr viele freiwillig mitmachen', 'Der Erfinder schickt eine E-Mail.', 'Einmal im Jahr wird gewürfelt.'], 'Ja. Darum dauert jede Änderung oft Jahre. Das macht Bitcoin verlässlich, aber auch langsam.']
      ]
    },
    fragen: ['Wann ist es gut, wenn einer bestimmt? Wann ist es besser, wenn alle mitreden?', 'Was könnt ihr in der Klasse oder in der Familie gemeinsam entscheiden, ganz ohne Chef?'],
    mach: 'Flüsternetz: Stellt euch im Kreis auf. Einer flüstert beiden Nachbarn eine Zahl zu, und die geben sie weiter, bis alle sie kennen. Dann hält sich ein Kind die Ohren zu und spielt kaputter Satellit. Kommt die nächste Zahl trotzdem überall an? Und was passiert, wenn ihr in einer Reihe steht statt im Kreis?'
  },
  {
    ort: 'Schlüsselmond', titel: 'Zwölf geheime Wörter', kurz: 'Wem gehört das Sternengeld?', spielname: 'Wörterhüter', gast: 'quibu',
    seiten: [
      { bild: ['schluesselmond', [['quibu', 90, 'froh', 'hoch']], [['zettel', 250, 290, 1.100, 1], ['sterngeld', 560, 300, 1.100, 1], ['sterngeld', 630, 316, 1, 1]], 'Quibu, ein grünes Wesen mit drei Augen, steht vor einem großen Schlüsselloch auf dem Mond'], wer: 'quibu',
        k: 'Hallo, ich bin Quibu! Ich habe mein erstes Sternengeld bekommen. Und dazu zwölf geheime Wörter. Was mache ich bloß damit?' },
      { bild: ['schluesselmond', [['all-ben', 110, 'froh', 'zeigt'], ['quibu', 560, 'staunt', '', 1]], [['zettel', 370, 300, 1.200, 1]], 'Ben erklärt Quibu die geheimen Wörter'], wer: 'all-ben',
        k: 'Die Wörter sind dein Schlüssel! Wer sie kennt, kann dein Sternengeld ausgeben. Schreib sie auf und zeig sie keinem Fremden.', plus: 'Bei Bitcoin gibt es das auch: meistens 12 oder 24 Wörter aus einer Liste mit 2.048. Daraus rechnet ein Computer die riesige geheime Zahl aus.' },
      { bild: ['schluesselmond', [['quibu', 90, 'traurig', 'hoch']], [['hund', 470, 236, 2.200, 1], ['zettel', 600, 340, 0.600, 1]], 'Der Mondhund Krümel hat den Zettel gefressen. Quibu ist entsetzt'],
        k: 'Quibu legt den Zettel auf den Boden. Da kommt Krümel, der Mondhund. Schnapp! Der Zettel ist weg. Und mit ihm das Sternengeld.', plus: 'Keine Bank und kein Kundentelefon kann jetzt helfen. Fachleute schätzen, dass so schon mehr als zwei Millionen Bitcoin für immer verloren gegangen sind.' }
    ],
    raetsel: {
      k: [
        ['Wofür sind die geheimen Wörter da?', ['Sie sind der Schlüssel zum Sternengeld.', 'Sie sind ein Gedicht.', 'Damit übt man Lesen.'], 'Genau. Wer die Wörter kennt, kann das Sternengeld ausgeben.'],
        ['Krümel hat den Zettel gefressen. Wer kann Quibu die alten Wörter wiedergeben?', ['Niemand. Weg ist weg.', 'Die Bank', 'Der Erfinder vom Sternengeld'], 'Richtig. Wo es keinen Chef gibt, kann auch keiner helfen. Darum passt man doppelt gut auf.'],
        ['Wo sind geheime Wörter am besten aufgehoben?', ['Aufgeschrieben und gut versteckt', 'Auf einem Foto im Handy', 'Auf einem Zettel an der Haustür'], 'Stimmt. Und am besten liegt noch eine zweite Abschrift an einem anderen sicheren Ort.']
      ],
      g: [
        ['Für jedes der zwölf Wörter gibt es 2.048 Möglichkeiten. Wie schwer ist es, alle zu erraten?', ['So gut wie unmöglich, selbst für alle Computer der Welt', 'Das schafft man an einem Nachmittag.', 'Ganz leicht, wenn man gut raten kann'], 'Genau. Es gibt sehr viel mehr Möglichkeiten als Sandkörner auf der Erde.'],
        ['Jemand lässt seine Bitcoin bei einer Handelsplattform liegen. Wer hat dann den Schlüssel?', ['Die Plattform', 'Nur er selbst', 'Die Polizei'], 'Richtig. Das ist bequem, aber man muss ihr vertrauen. Einige Plattformen sind schon pleitegegangen. Viele Kunden mussten jahrelang um ihr Geld bangen.'],
        ['Was steckt in einer Bitcoin-Geldbörse, der Wallet?', ['Nur der geheime Schlüssel', 'Die Bitcoin selbst', 'Ein paar Geldscheine'], 'Ja. Die Bitcoin stehen in der gemeinsamen Liste. In der Wallet steckt nur der Schlüssel, mit dem man sie ausgeben kann.'],
        ['Was gehört dazu, wenn du allein den Schlüssel hast?', ['Du trägst auch die ganze Verantwortung.', 'Du musst jeden Monat etwas bezahlen.', 'Du darfst nie wieder umziehen.'], 'Genau. Manche wollen das so. Andere lassen lieber eine Bank aufpassen. Für beides gibt es gute Gründe.']
      ]
    },
    fragen: ['Was wäre schlimmer: wenn jemand deinen Schlüssel findet oder wenn du ihn verlierst?', 'Auf welche Dinge passt du ganz allein auf? Bei welchen hilft dir jemand?'],
    mach: 'Geheimversteck: Schreib vier Wörter auf einen Zettel und verstecke ihn zu Hause. Erzähl niemandem davon. Weißt du in einer Woche noch, wo er liegt und welche Wörter darauf stehen? Und hat ihn vielleicht jemand gefunden?'
  },
  {
    ort: 'Raketenhafen', titel: 'Die nächste Rakete, bitte!', kurz: 'Warum muss man manchmal warten?', spielname: 'Frachtmeister', gast: 'all-noa',
    seiten: [
      { bild: ['raketenhafen', [['blip', 60, 'froh', 'zeigt'], ['all-noa', 610, 'staunt', '', 1]], [['paket', 232, 296, 1.100, 1]], 'Blip zeigt Noa die Frachtrakete'], wer: 'blip',
        k: 'Blip! Etwa alle zehn Minuten startet hier eine Frachtrakete. Sie bringt die neuesten Zahlungen zu allen Satelliten. Die schreiben sie dann in ihre Listen.', plus: 'Bei Bitcoin heißt so eine Ladung Block. Auch da kommt etwa alle zehn Minuten einer dazu.' },
      { bild: ['raketenhafen', [['blip', 40, 'denkt', '']], [['paket', 190, 250, 1.400, 1], ['paket', 214, 314, 1.200, 1], ['paket', 550, 300, 1.300, 1], ['paket', 634, 270, 1.500, 1], ['paket', 700, 326, 1.100, 1], ['paket', 146, 330, 1, 1]], 'Vor der Rakete stapeln sich die Pakete'],
        k: 'Heute ist viel los. So viele Pakete passen gar nicht in eine Rakete! Welche dürfen zuerst mit?' },
      { bild: ['raketenhafen', [['all-noa', 100, 'froh', 'hoch']], [['paket', 262, 300, 1.200, 1], ['sterngeld', 290, 262, 0.700, 1]], 'Noa legt ein Trinkgeld auf das Paket'], wer: 'all-noa',
        k: 'Ich lege ein kleines Trinkgeld dazu. Dann nimmt der Frachtmeister mein Paket früher mit. Wenn ich Zeit habe, spare ich mir das.', plus: 'So ein Trinkgeld heißt Gebühr. Wie hoch sie ist, hängt davon ab, wie viel gerade los ist. Ob du viel oder wenig Geld schickst, ist dabei fast egal.' }
    ],
    raetsel: {
      k: [
        ['Warum muss ein Paket manchmal warten?', ['Weil die Rakete schon voll ist', 'Weil der Pilot schläft', 'Weil das Paket zu leise ist'], 'Genau. In jede Rakete passt nur eine bestimmte Menge.'],
        ['Noa hat es überhaupt nicht eilig. Was ist klug?', ['Wenig Trinkgeld geben und warten', 'Das höchste Trinkgeld von allen geben', 'Das Paket wieder auspacken'], 'Richtig. Warten spart Geld.'],
        ['Wann ist eine große Zahlung richtig sicher?', ['Wenn noch ein paar Raketen hinterhergeflogen sind', 'Sobald man an sie denkt', 'Erst nach hundert Jahren'], 'Stimmt. Mit jeder weiteren Rakete kann man sie schwerer rückgängig machen.']
      ],
      g: [
        ['Wovon hängt die Gebühr bei Bitcoin vor allem ab?', ['Davon, wie viel gerade los ist', 'Davon, wie viel Geld man schickt', 'Davon, wie alt man ist'], 'Genau. Ob jemand 10 Euro oder 10 Millionen verschickt, macht fast keinen Unterschied.'],
        ['Bei großen Beträgen wartet man auf mehrere Blöcke. Warum?', ['Mit jedem Block wird es schwerer, die Zahlung rückgängig zu machen.', 'Damit sich der Computer ausruhen kann.', 'Weil große Beträge länger fliegen.'], 'Richtig. Oft wartet man auf sechs Blöcke. Das dauert ungefähr eine Stunde.'],
        ['In einen Bitcoin-Block passen nur ein paar Tausend Zahlungen, und er kommt etwa alle zehn Minuten. Was folgt daraus?', ['Für jeden Kaugummi auf der Welt reicht das nicht.', 'Das reicht locker für alle Menschen.', 'Es geht schneller als mit jeder Karte.'], 'Stimmt. Darum wurde etwas dazugebaut. Das lernst du auf dem Blitzplaneten kennen.'],
        ['Warum macht man die Blöcke nicht einfach riesengroß?', ['Dann bräuchte man teure Computer zum Mitprüfen, und weniger Leute könnten mitmachen.', 'Weil das Internet dann voll ist.', 'Weil daran noch niemand gedacht hat.'], 'Genau. Darüber wurde jahrelang gestritten. Am Ende blieben die Blöcke klein, damit möglichst viele zu Hause mitprüfen können.']
      ]
    },
    fragen: ['Wann würdest du mehr bezahlen, damit etwas schneller geht?', 'Ist es gerecht, wenn die mit dem höchsten Trinkgeld zuerst drankommen?'],
    mach: 'Frachtrakete aus Pappe: Nimm einen kleinen Karton und viele Bauklötze. Auf jeden Klotz klebst du einen Zettel mit einem Trinkgeld zwischen 1 und 9. Wie packst du den Karton, damit am meisten Trinkgeld zusammenkommt? Lass es auch jemand anderen versuchen!'
  },
  {
    ort: 'Kristallplanet', titel: 'Die Kristallsucher', kurz: 'Woher kommt neues Sternengeld?', spielname: 'Zahlensucher', gast: 'suchrobo',
    seiten: [
      { bild: ['kristall', [['quibu', 90, 'froh', 'zeigt']], [['suchrobo', 260, 286, 1.300, 1], ['suchrobo', 380, 300, 1.200, 1], ['suchrobo', 490, 288, 1.300, 1]], 'Quibu zeigt auf drei kleine Suchroboter zwischen den Kristallen'], wer: 'quibu',
        k: 'Klick, klack! Meine Roboter probieren Zahlen aus, so lange, bis eine passt. Wer zuerst eine findet, darf die nächste Frachtrakete losschicken.', plus: 'Das kennst du vom Zahlenschloss im Leuchtturm. Bei Bitcoin heißt diese Suche Mining.' },
      { bild: ['kristall', [['quibu', 560, 'strahlt', 'hoch']], [['suchrobo', 300, 270, 1.700, 1], ['sterngeld', 200, 290, 0.900, 1], ['sterngeld', 236, 316, 0.900, 1], ['sterngeld', 170, 326, 0.900, 1], ['sterngeld', 440, 310, 0.900, 1]], 'Ein Roboter hat die Zahl gefunden. Vor ihm liegt neues Sternengeld'], wer: 'quibu',
        k: 'Gefunden! Zur Belohnung gibt es neues Sternengeld. Nur so kommt überhaupt neues dazu. Und die Belohnung wird mit der Zeit immer kleiner.', plus: 'Bei Bitcoin waren es am Anfang 50 Stück für jeden Block. Etwa alle vier Jahre halbiert sich das. Seit 2024 sind es noch 3,125.' },
      { bild: ['kristall', [['all-mila', 110, 'denkt', 'zeigt'], ['quibu', 570, 'denkt', '', 1]], [['suchrobo', 330, 290, 1.300, 1], ['blitz', 356, 214, 1.100, 1]], 'Mila denkt über den Strom nach, den die Roboter brauchen'], wer: 'all-mila',
        k: 'Aber die vielen Roboter brauchen doch eine Menge Strom. Muss das sein?', plus: 'Darüber streiten auch auf der Erde viele. Die Computer von Bitcoin brauchen zusammen ungefähr so viel Strom wie ganz Norwegen.' }
    ],
    raetsel: {
      k: [
        ['Wie kommt neues Sternengeld in die Welt?', ['Als Belohnung, wenn jemand die passende Zahl findet', 'Es wächst in den Kristallen.', 'Blip druckt es in der Nacht.'], 'Genau. Und jeder darf mitsuchen.'],
        ['Plötzlich suchen doppelt so viele Roboter mit. Was passiert?', ['Das Rätsel wird schwerer, damit es gleich lang dauert.', 'Es gibt doppelt so viel Sternengeld.', 'Die Roboter spielen Fangen.'], 'Richtig. So kommt neues Sternengeld immer gleich schnell dazu.'],
        ['Die Belohnung wird immer kleiner. Was heißt das?', ['Es kommt immer weniger neues Sternengeld dazu.', 'Die Münzen schrumpfen.', 'Das alte Sternengeld verschwindet.'], 'Stimmt. Und irgendwann kommt gar keins mehr dazu.']
      ],
      g: [
        ['Was passiert bei einem Halving?', ['Die Belohnung für jeden neuen Block halbiert sich.', 'Alle Bitcoin sind nur noch halb so viel wert.', 'Jeder muss die Hälfte abgeben.'], 'Genau. Das passiert alle 210.000 Blöcke, also ungefähr alle vier Jahre.'],
        ['Irgendwann gibt es keine neuen Bitcoin mehr. Wovon sollen die Sucher dann leben?', ['Von den Gebühren der Zahlungen', 'Von Spenden der Regierung', 'Sie suchen dann nach Gold.'], 'Richtig, so ist der Plan. Ob die Gebühren dafür reichen, weiß heute noch niemand sicher.'],
        ['Warum kann nicht einfach jemand mehr als 21 Millionen Bitcoin herstellen?', ['Die anderen Computer prüfen nach und lehnen falsche Blöcke ab.', 'Weil das Metall alle ist.', 'Weil der Strom dafür nicht reicht.'], 'Genau. Dafür müssten fast alle freiwillig andere Regeln annehmen.'],
        ['Kritiker sagen: Mining verschwendet Strom. Was antworten die Befürworter?', ['Der Strom schützt das Netz. Und ungefähr die Hälfte kommt aus Wasser, Wind, Sonne und Atomkraft.', 'Strom kostet doch nichts.', 'Die Computer brauchen gar keinen Strom.'], 'So argumentieren sie. Die Kritiker halten dagegen: Auch diesen Strom könnte man für etwas anderes gebrauchen. Was überzeugt dich mehr?']
      ]
    },
    fragen: ['Wofür lohnt es sich, viel Strom zu verbrauchen? Wofür nicht?', 'Stell dir vor, von deinen Lieblingsstickern kommen nie wieder neue dazu. Was würde sich ändern?'],
    mach: 'Würfel-Sucher: Alle würfeln gleichzeitig, bis jemand eine 6 hat. In der ersten Runde gibt es dafür 8 Knöpfe, dann 4, dann 2, dann 1. Spielt es erst zu zweit und dann mit der ganzen Familie. Wann ist schneller eine 6 da?'
  },
  {
    ort: 'Blitzplanet', titel: 'Schnell wie der Blitz', kurz: 'Wie bezahlt man eine Limo?', spielname: 'Blitzlotse', gast: 'all-ben',
    seiten: [
      { bild: ['blitz', [['all-ben', 300, 'traurig', 'zeigt']], [['uhr', 150, 270, 1.400, 1]], 'Ben steht am Limostand und soll zehn Minuten warten'], wer: 'all-ben',
        k: 'Eine Limo, bitte! Was? Ich soll zehn Minuten auf die nächste Rakete warten? Bis dahin ist die Limo warm!' },
      { bild: ['blitz', [['blip', 90, 'froh', 'zeigt'], ['all-ben', 340, 'staunt', '', 1]], [], 'Blip zeigt Ben die Blitzröhre am Himmel'], wer: 'blip',
        k: 'Für kleine Sachen gibt es die Blitzröhre. Du legst einmal Sternengeld hinein. Danach schiebt ihr es blitzschnell hin und her, ganz ohne Rakete.', plus: 'Bei Bitcoin heißt das Lightning, auf Deutsch Blitz. So eine Röhre heißt Zahlungskanal. Nur wenn man sie öffnet oder schließt, muss das in einen Block.' },
      { bild: ['blitz', [['all-ben', 330, 'strahlt', 'hoch']], [['limo', 250, 260, 1.300, 1], ['blitz', 160, 210, 1.500, 1]], 'Ben hat seine Limo bekommen'], wer: 'all-ben',
        k: 'Zisch! Bezahlt, bevor ich ‚Limo‘ sagen konnte. Ich kann sogar Leute bezahlen, zu denen ich gar keine eigene Röhre habe!', plus: 'Das Geld wandert dann von Röhre zu Röhre. Die Stationen unterwegs reichen es nur weiter und können es nicht behalten.' }
    ],
    raetsel: {
      k: [
        ['Wofür ist die Blitzröhre gut?', ['Für kleine Sachen, die schnell gehen sollen', 'Für den Kauf von Raumschiffen', 'Zum Durchrutschen'], 'Genau. Für eine Limo, ein Eis oder einen Sticker.'],
        ['Auf deiner Seite der Röhre liegen 5 Sterntaler. Du bezahlst 2. Wie viele liegen noch auf deiner Seite?', ['3', '7', '5'], 'Richtig. Die 2 liegen jetzt auf der anderen Seite. In der Röhre sind es zusammen noch genauso viele.'],
        ['Auf deiner Seite liegt nichts mehr. Kannst du noch etwas bezahlen?', ['Nein, erst muss wieder etwas auf meine Seite kommen.', 'Ja, einfach trotzdem.', 'Ja, wenn ich die Röhre schüttle.'], 'Stimmt. Hinüberschieben kannst du nur, was auf deiner Seite liegt.']
      ],
      g: [
        ['Warum hat man für Bitcoin das Lightning-Netz gebaut?', ['In die Blöcke passen nur wenige Zahlungen. Kleine laufen darum nebenher.', 'Weil Bitcoin verboten wurde', 'Weil die Blöcke zu schwer sind'], 'Genau. Erst wenn die Röhre geschlossen wird, kommt das Ergebnis in die große Liste.'],
        ['Mila hat keine eigene Röhre zum Limostand. Kann sie trotzdem bezahlen?', ['Ja, über andere, die mit beiden verbunden sind', 'Nein, niemals', 'Nur wenn sie neben dem Limostand wohnt'], 'Richtig. Die Stationen unterwegs bekommen dafür eine winzige Gebühr.'],
        ['Was kann bei Lightning schiefgehen?', ['In einer Röhre auf dem Weg liegt zu wenig Geld auf der richtigen Seite.', 'Es fängt an zu donnern.', 'Das Geld bleibt in der Leitung kleben.'], 'Ja. Dann sucht das Netz einen anderen Weg. Bei kleinen Beträgen klappt das fast immer, bei großen nicht so oft.'],
        ['Jemand bezahlt ein Haus. Rakete oder Blitz?', ['Rakete, denn bei großen Beträgen zählt Sicherheit mehr als Tempo.', 'Blitz, denn Häuser laufen sonst weg.', 'Beides gleichzeitig'], 'Genau. Große Beträge nehmen den langsamen Weg direkt in die große Liste.']
      ]
    },
    fragen: ['Was muss bei dir immer ganz schnell gehen? Wobei macht Warten nichts?', 'Über wie viele Freunde von Freunden könntest du einen Brief an eine berühmte Person weitergeben?'],
    mach: 'Murmelröhre: Leg zwei Lineale so nebeneinander, dass Murmeln dazwischen rollen können. Füll die ganze Rinne mit Murmeln, bis sie sich berühren. Schieb links eine neue hinein. Was passiert rechts? So schnell geht auch das Bezahlen durch die Blitzröhre.'
  },
  {
    ort: 'Wackelplanet', titel: 'Die Preis-Achterbahn', kurz: 'Warum wackelt der Preis so?', spielname: 'Achterbahn', gast: 'all-klunker',
    seiten: [
      { bild: ['wackel', [['all-klunker', 110, 'frech', 'hoch'], ['quibu', 540, 'staunt', '', 1]], [['sterngeld', 270, 270, 1, 1], ['sterngeld', 316, 296, 1, 1], ['sterngeld', 250, 316, 1, 1]], 'Käpt’n Klunker ruft allen zu, dass sie Sternengeld kaufen sollen'], wer: 'all-klunker',
        k: 'Kommt alle her! Sternengeld wird bald doppelt so viel wert. Garantiert! Wer jetzt kauft, ist morgen reich!' },
      { bild: ['wackel', [['gruen-klunker', 330, 'traurig', 'hoch']], [], 'Der Preis ist abgestürzt. Klunker ist entsetzt'],
        k: 'Erst fährt der Preis steil nach oben. Klunker jubelt. Dann saust er in die Tiefe. Klunker wird ganz grün im Gesicht.', plus: 'Bei Bitcoin ist der Preis schon mehrmals um mehr als drei Viertel abgestürzt. Bisher ging es danach irgendwann wieder nach oben. Ob das so bleibt, weiß niemand.' },
      { bild: ['wackel', [['blip', 90, 'froh', 'zeigt'], ['all-mila', 560, 'denkt', '', 1]], [], 'Blip erklärt Mila, warum der Preis wackelt'], wer: 'blip',
        k: 'Blip! Wollen gerade viele Sternengeld kaufen, steigt der Preis. Wollen es viele loswerden, fällt er. Was morgen ist, weiß keiner. Wer dir etwas garantiert, der flunkert.', plus: 'Die Menge steht fest und kann sich nicht an die Wünsche der Leute anpassen. Auch darum schwankt der Preis so stark.' }
    ],
    raetsel: {
      k: [
        ['Klunker ruft: „Garantiert doppelt so viel wert!“ Was denkst du?', ['Das kann niemand versprechen.', 'Toll, ich gebe ihm alles.', 'Klunker weiß eben alles.'], 'Genau. Niemand kennt den Preis von morgen. Auch kein Käpt’n.'],
        ['Warum geht der Preis rauf und runter?', ['Mal wollen viele kaufen, mal wollen viele verkaufen.', 'Weil der Planet Hunger hat', 'Weil Blip heimlich daran dreht'], 'Richtig. So ist es auch bei anderen Dingen. Nur wackelt es dort meistens weniger.'],
        ['Du sparst auf ein Fahrrad und willst es nächsten Monat kaufen. Wo ist das Geld gut aufgehoben?', ['Im Sparschwein oder auf dem Konto', 'In der Preis-Achterbahn', 'Bei Klunker unter dem Hut'], 'Stimmt. Was du bald brauchst, soll nicht wackeln.']
      ],
      g: [
        ['Etwas kostet 100 Euro. Der Preis fällt um 50 Prozent und steigt danach um 50 Prozent. Wie viel kostet es jetzt?', ['75 Euro', '100 Euro', '150 Euro'], 'Genau. Erst sind es 50 Euro, dann kommt die Hälfte von 50 dazu. Nach so einem Absturz müsste sich der Preis verdoppeln, damit man wieder bei 100 ist.'],
        ['In einem Video heißt es: „Kauf jetzt, sonst verpasst du die Chance deines Lebens!“ Was ist daran verdächtig?', ['Da macht jemand Druck, damit du nicht nachdenkst.', 'Das Video ist zu kurz.', 'Nichts, das ist nett gemeint.'], 'Richtig. Vielleicht wird dafür bezahlt. Oder jemand hat selbst schon gekauft und hofft auf höhere Preise.'],
        ['Welcher Satz über Bitcoin stimmt?', ['Der Preis ist schon oft stark gestiegen und schon oft tief gefallen.', 'Der Preis steigt jedes Jahr.', 'Bald ist Bitcoin nichts mehr wert.'], 'Genau. Die anderen beiden Sätze sind Vorhersagen. Und die können falsch sein.'],
        ['Wie viel Geld sollte jemand höchstens in etwas stecken, das so stark schwankt?', ['So viel, dass es nicht wehtut, wenn alles weg ist', 'Alles, was er hat', 'Alles und noch etwas Geliehenes dazu'], 'Ja. Und vorher in Ruhe nachlesen und mit jemandem reden, der nichts daran verdient.']
      ]
    },
    fragen: ['Wann wolltest du etwas unbedingt haben, nur weil alle anderen es hatten?', 'Was findest du an Bitcoin gut? Was findest du nicht so gut?'],
    mach: 'Preis-Fieberkurve: Such dir etwas aus, das jeden Tag etwas anderes kostet, zum Beispiel Benzin an der Tankstelle. Schreib eine Woche lang jeden Tag den Preis auf und male daraus eine Kurve. Rate jeden Abend: Geht es morgen rauf oder runter? Wie oft liegst du richtig?'
  }
);

WOERTER.push(
  ['Netz', 'Viele Computer oder Menschen, die miteinander verbunden sind.', 'k'],
  ['Geheime Wörter', 'Zwölf oder mehr Wörter, die wie ein Schlüssel sind. Wer sie kennt, kann das Geld ausgeben.', 'k'],
  ['Trinkgeld', 'Ein bisschen Geld extra, als Dankeschön oder damit es schneller geht.', 'k'],
  ['Schwanken', 'Der Preis geht mal rauf und mal runter.', 'k'],
  ['Dezentral', 'Ohne eine Stelle in der Mitte, von der alles abhängt. Viele machen gemeinsam mit.', 'g'],
  ['Knoten', 'Ein Computer, der die ganze Liste von Bitcoin hat und alles selbst nachprüft.', 'g'],
  ['Wallet', 'Ein Programm oder ein Gerät für den geheimen Schlüssel. Auf Deutsch heißt das Geldbörse.', 'g'],
  ['Block', 'Eine Ladung Zahlungen, die zusammen in die Liste von Bitcoin kommt. Etwa alle zehn Minuten eine.', 'g'],
  ['Bestätigung', 'Jeder Block, der nach deiner Zahlung kommt, macht sie sicherer. Das heißt Bestätigung.', 'g'],
  ['Halving', 'Etwa alle vier Jahre halbiert sich die Belohnung für neue Blöcke.', 'g'],
  ['Lightning', 'Ein zweites Netz für kleine, schnelle Zahlungen mit Bitcoin.', 'g'],
  ['Satoshi', 'Die kleinste Einheit von Bitcoin. 100 Millionen davon sind ein ganzer Bitcoin. Benannt nach Satoshi Nakamoto, so nannte sich der unbekannte Erfinder.', 'g']
);

WITZE.push(
  ['Warum gibt es auf dem Mond manchmal kein freies Zimmer?', 'Weil gerade Vollmond ist!'],
  ['Was sagt der große Stern zum kleinen Stern?', '„Du bist noch zu klein, um nachts auszugehen!“'],
  ['Welche Taste mögen Astronauten am liebsten?', 'Die Leertaste! Im All ist ja fast nichts.'],
  ['Was machen Außerirdische vor einer großen Party?', 'Sie planeten alles ganz genau!']
);

/* ---------- Daten für die Spiele ---------- */

/* Ort 19: sechs Satelliten, Lage in Prozent. strahlen: so viele Verbindungen gibt es, stuerme: so viele dürfen gleichzeitig ausfallen */
var SATELLITEN = [[50, 13], [84, 33], [84, 70], [50, 88], [16, 70], [16, 33]];
var STERNENNETZ = { k: { strahlen: 7, stuerme: 1 }, g: { strahlen: 9, stuerme: 2 } };
/* Karten [Text, Bild, richtige Töpfe, Erklärung, nur für g]: 0 einer bestimmt, 1 viele gemeinsam */
var CHEFKARTEN = [
  ['Feuerwehr im Einsatz', 'feuerwehr', [0], 'Wenn es brennt, muss einer schnell entscheiden. Da ist ein Chef genau richtig!'],
  ['Sternengeld', 'sterngeld', [1], 'Alle Satelliten passen gemeinsam auf die Liste auf.'],
  ['Dein Lieblingsspiel im Internet', 'konsole', [0], 'Es gehört einer Firma. Schaltet sie den Server ab, ist das Spiel zu Ende.'],
  ['Die deutsche Sprache', 'sprechblase', [1], 'Kein Chef erfindet die Wörter. Neue Wörter bleiben, wenn viele sie benutzen.'],
  ['Geld auf dem Bankkonto', 'bank', [0], 'Die Bank führt die Liste. Dafür kann sie dir auch helfen, wenn etwas schiefgeht.'],
  ['Das Internet', 'erde', [1], 'Es gehört niemandem allein. Es besteht aus sehr vielen Netzen, die zusammenhängen.', 1],
  ['Der Euro', 'euro', [0], 'Regeln und Menge bestimmt die Europäische Zentralbank. So kann sie eingreifen, wenn die Preise davonlaufen.', 1]
];

/* Ort 20: Bilder, die sich gut als Wort merken lassen */
var GEHEIMWORT = [['apfel', 'Apfel'], ['boot', 'Boot'], ['krone', 'Krone'], ['kaktus', 'Kaktus'], ['fisch', 'Fisch'], ['mond', 'Mond'], ['brot', 'Brot'], ['pilz', 'Pilz'], ['drachen', 'Drachen'], ['ball', 'Ball'], ['schnecke', 'Schnecke'], ['uhr', 'Uhr'], ['herz', 'Herz'], ['schirm', 'Schirm']];
/* Verstecke [Name, Bild, was damit passiert]. Fehlt das dritte, ist das Versteck sicher */
var WOERTERVERSTECK = {
  anzug: ['In der Tasche vom Raumanzug', 'anzug', 'wasch'],
  foto: ['Als Foto auf dem Handy', 'handy', 'virus'],
  metall: ['Auf einer Metallplatte im Geheimfach', 'metallplatte'],
  tresor: ['Auf Papier in Omas Tresor', 'tresorzuhause'],
  tuer: ['Auf einem Zettel an der Tür', 'tuer', 'besuch'],
  kissen: ['Auf Papier unter dem Kopfkissen', 'zettel', 'feuer']
};
/* Was in einem Jahr alles passiert: Bild, Text, was mit den Wörtern geschieht. dieb: jemand kennt jetzt die Wörter */
var MISSGESCHICK = {
  wasch: ['waschmaschine', 'Waschtag! Quibus Raumanzug kommt in die Maschine.', 'Der Zettel aus der Tasche ist nur noch Matsch.'],
  virus: ['virus', 'Ein Virus schleicht sich auf Quibus Handy.', 'Ein Dieb hat jetzt das Foto mit allen Wörtern!', 1],
  feuer: ['feuer', 'Oh nein! In Quibus Hütte brennt es. Zum Glück ist niemand verletzt.', 'Das Papier unter dem Kissen ist verbrannt. Metall hält so etwas aus.'],
  besuch: ['hut', 'Klunker kommt zu Besuch und schaut sich ganz genau um.', 'Er hat den Zettel an der Tür gelesen und abgeschrieben!', 1]
};
/* Nachrichten: [wer, Text, darf Quibu antworten?, Erklärung bei richtig, Hinweis bei falsch] */
var FUNKSPRUCH = [
  ['Sternengeld-Hilfe', 'handy', 'Achtung! Dein Sternengeld ist in Gefahr. Schick uns sofort deine geheimen Wörter, dann retten wir es!', 0, 'Richtig! Kein echter Helfer fragt nach den geheimen Wörtern. Niemals. Und wer dir Angst macht, will meistens, dass du nicht nachdenkst.', 'Halt! Wer die Wörter kennt, kann alles nehmen. Die gibt man niemals weiter.'],
  ['Mila', 'mila', 'Ich möchte dir 3 Sterntaler schicken. Wie lautet deine Adresse?', 1, 'Genau. Die Adresse ist wie ein Briefkasten: Wer sie kennt, kann etwas hineinwerfen, aber nichts herausnehmen.', 'Die Adresse darf Mila ruhig wissen. Damit kann sie nur etwas schicken, nichts wegnehmen. Geheim sind die Wörter.'],
  ['Glücksrad', 'geschenk', 'Du hast 100 Sterntaler gewonnen! Gib nur kurz deine geheimen Wörter ein, dann kommt der Gewinn.', 0, 'Gut aufgepasst! Um etwas zu bekommen, braucht niemand deinen Schlüssel.', 'Vorsicht, eine Falle! Um dir etwas zu schicken, braucht niemand deine geheimen Wörter.']
];

/* Ort 21: Pakete als [Größe, Trinkgeld]. ziel: so viel Trinkgeld muss es mindestens sein, ohne ziel muss die Rakete nur voll werden */
var FRACHT = {
  k: { platz: 6, runden: [
    { pakete: [[3, 0], [2, 0], [2, 0], [1, 0], [3, 0]], sagt: 'Ein Paket braucht einen, zwei oder drei Plätze. Mach die Rakete genau voll!' },
    { pakete: [[3, 2], [2, 4], [2, 3], [1, 3], [1, 1], [3, 3]], ziel: 10, sagt: 'Jetzt liegt auf jedem Paket ein Trinkgeld. Schaffst du zusammen mindestens 10 Sterntaler?' }
  ] },
  g: { platz: 8, runden: [
    { pakete: [[4, 8], [3, 9], [2, 8], [2, 3], [1, 2], [3, 4]], sagt: 'Auf jedem Paket liegt ein Trinkgeld. Pack die Rakete so, dass am meisten zusammenkommt!' },
    { pakete: [[5, 11], [3, 6], [3, 10], [2, 7], [2, 5], [1, 1], [4, 9]], sagt: 'Der Andrang wird größer. Wieder gilt: So viel Trinkgeld wie möglich!' }
  ] }
};
/* Wer verschickt etwas? wahl: Nummer der Reihe auf der Anzeigetafel, die gut passt */
var FRACHTTAFEL = [['Nächste Rakete', 9], ['In etwa einer Stunde', 4], ['Irgendwann heute Nacht', 1]];
var ABSENDER = [
  { wer: 'all-noa', text: 'Mein Rollstuhl hat einen Platten. Die Werkstatt schließt gleich und will vorher ihr Geld sehen!', wahl: 0, gut: 'Genau. Hier lohnt sich das hohe Trinkgeld. Die Räder rollen wieder, bevor die Werkstatt schließt.', nein: 'So lange kann Noa nicht warten. Die Werkstatt schließt gleich!' },
  { wer: 'all-ben', text: 'Oma hat nächste Woche Geburtstag. Ich schicke ihr 5 Sterntaler.', wahl: 2, gut: 'Richtig. Bis nächste Woche ist noch viel Zeit. Ben spart sich das hohe Trinkgeld.', nein: 'Das geht, ist aber unnötig teuer. Der Geburtstag ist doch erst nächste Woche!' },
  { wer: 'all-mila', text: 'Ich kaufe Tariks alten Mondroller. Er bringt ihn mir in ungefähr einer Stunde vorbei.', wahl: 1, gut: 'Passt genau. In einer Stunde ist das Geld da und der Roller auch.', nein: ['Schneller als nötig. Der Roller kommt ja erst in einer Stunde.', 0, 'Zu langsam! Dann steht Tarik schon mit dem Roller da und das Geld fehlt noch.'], g: 1 }
];
/* Auf wie viele Raketen soll man warten? */
var WARTEN = [
  { bild: 'eis', text: 'Lin kauft ein Mondeis für 1 Sterntaler. Wann gibst du ihr das Eis?', wahl: 0, gut: 'Genau. Bei einem Eis ist nicht viel zu verlieren. Und schmelzen soll es ja auch nicht.', nein: 'Bis dahin ist das Eis geschmolzen! Bei 1 Sterntaler ist das Risiko klein.' },
  { bild: 'rakete', text: 'Klunker kauft ein Raumschiff für 5.000 Sterntaler. Wann gibst du ihm den Schlüssel?', wahl: 2, gut: 'Sehr klug. Nach sechs Raketen liegt die Zahlung ganz fest in allen Listen. Erst dann bekommt Klunker den Schlüssel.', nein: 'Bei so viel Geld wartet man besser länger. Klunker traut man lieber nicht zu früh.' }
];

/* Ort 22: wohin mit den Robotern? */
var STANDORT = [
  ['Neben die Stadt', 'haus', 'In der Stadt flackern die Lampen, denn die Roboter nehmen den Leuten Strom weg. Das gibt Ärger.'],
  ['Neben das alte Kohlekraftwerk', 'kraftwerk', 'Strom gibt es hier genug. Aber aus dem Schornstein kommt noch mehr Rauch. Die Luft wird schlecht.'],
  ['Neben die Windräder', 'windrad', 'Nachts weht viel Wind, aber alle schlafen. Den übrigen Strom nehmen jetzt die Roboter. Bei Flaute stehen sie still.']
];
/* Karten [Text, Bild, Topf, Erklärung]: 0 spricht dafür, 1 spricht dagegen */
var STROMSTREIT = [
  ['Je mehr Computer suchen, desto schwerer kann jemand schummeln.', 'schloss', [0], 'Der Strom ist wie eine dicke Mauer um die Liste.'],
  ['Ein Teil des Stroms kommt noch aus Kohle und Gas.', 'kraftwerk', [1], 'Das ist schlecht für das Klima. Bei Bitcoin ist es zurzeit ungefähr die Hälfte.'],
  ['Manche Computer nutzen Strom, der sonst übrig wäre.', 'windrad', [0], 'Zum Beispiel nachts bei starkem Wind. Wie viel das ausmacht, darüber wird gestritten.'],
  ['Alte Suchcomputer werden schnell zu Elektroschrott.', 'zahnrad', [1], 'Stimmt. Sie können nur nach Zahlen suchen und sonst fast nichts.']
];

/* Ort 23: erst eine Röhre, dann ein ganzes Netz. Planeten: [Name, links %, oben %, Farbe]. Röhren: [von, nach, Taler bei von, Taler bei nach]. gebuehr: was jeder Planet fürs Weiterreichen nimmt */
var BLITZPLANET = [['Ben', 9, 50, '#3FA3BD'], ['Rot', 34, 17, '#D9412F'], ['Grün', 34, 83, '#4E8F3A'], ['Lila', 65, 17, '#7564AB'], ['Rosa', 65, 83, '#C74E83'], ['Stand', 91, 50, '#C98B12']];
var BLITZNETZ = {
  k: { roehren: [[0, 1, 5, 0], [0, 2, 4, 1], [1, 3, 3, 1], [2, 4, 2, 2], [3, 5, 3, 0], [4, 5, 4, 0], [1, 4, 1, 1]], kauf: [['eis', 'ein Eis', 2], ['limo', 'eine Limo', 2], ['sticker', 'einen Sticker', 1]] },
  g: { gebuehr: [0, 2, 1, 1, 3, 0], roehren: [[0, 1, 8, 0], [0, 2, 7, 1], [1, 3, 6, 1], [2, 4, 4, 2], [3, 5, 7, 0], [4, 5, 5, 0], [1, 4, 4, 1], [2, 3, 3, 3]], kauf: [['eis', 'ein großes Eis', 3], ['limo', 'eine Kiste Limo', 4], ['ball', 'einen Ball', 2]] }
};
/* Karten: 0 Rakete, 1 Blitz */
var EILKARTEN = [
  ['Eine Limo am Stand', 'limo', [1], 'Klein und eilig. Dafür ist die Blitzröhre gemacht.'],
  ['Ein ganzes Raumschiff', 'rakete', [0], 'Bei so viel Geld darf es ruhig eine Stunde dauern. Sicher ist wichtiger als schnell.'],
  ['Trinkgeld für die Straßenmusikerin', 'gitarre', [1], 'Kleine Beträge gehen durch die Röhre blitzschnell und kosten fast nichts.'],
  ['Erspartes für viele Jahre weglegen', 'schatzkarte', [0], 'Das hat Zeit und soll ganz fest in der großen Liste stehen.'],
  ['Ein Cent für jede Seite in einem Comic', 'buch', [1], 'So winzige Beträge wären mit der Rakete viel zu teuer.', 1]
];

/* Ort 24: ausgedachte Fahrten. fahrten: was aus 10 Sterntalern wurde, zehn Beispiele. schwein: was die 10 im Sparschwein dann noch kaufen */
var STERNWUNSCH = [
  { name: 'Geschenk für Mama', satz: 'ein Geschenk für Mama', wann: 'in 4 Wochen', bild: 'geschenk', hat: 10, braucht: 10, fahrten: [6, 7, 8, 9, 10, 10, 11, 12, 13, 15],
    schweinsagt: 'Auf das Sparschwein ist Verlass: Nach vier Wochen sind noch alle 10 Muscheln da.', bahnsagt: 'In vier Wochen kann der Preis tief fallen. Bei vier von zehn Fahrten reicht es nicht mehr für Mamas Geschenk.', halbsagt: 'Halb und halb wackelt weniger. Trotzdem fehlt bei vier von zehn Fahrten etwas. Was du bald brauchst, gehört nicht in die Achterbahn.' },
  { name: 'Fahrrad', satz: 'ein Fahrrad', wann: 'in einem Jahr', bild: 'rad', hat: 100, braucht: 100, fahrten: [20, 40, 50, 70, 90, 100, 130, 160, 200, 260],
    schweinsagt: 'Mit dem Sparschwein klappt es. Langweilig, aber verlässlich!', bahnsagt: 'Bei fünf Fahrten reicht es, manchmal sogar für zwei Räder. Bei den anderen fünf gibt es kein Fahrrad. Einmal sind nur 20 Muscheln übrig.', halbsagt: 'Halb und halb macht die schlimmsten Abstürze kleiner. Aber bei fünf von zehn Fahrten fehlt trotzdem etwas.' },
  { name: 'Weltraumreise', satz: 'eine Weltraumreise', wann: 'in 15 Jahren', bild: 'rakete', hat: 1000, braucht: 1300, fahrten: [0, 100, 400, 700, 900, 1300, 1600, 2000, 3000, 4500], g: 1,
    schweinsagt: 'In 15 Jahren ist vieles teurer geworden. Die Reise kostet jetzt 1.300 Muscheln. Mit den 1.000 aus dem Sparschwein klappt es nicht mehr.', bahnsagt: 'Mal kommt sehr viel heraus, mal fast nichts. Einmal ist sogar alles weg. Auch viel Zeit ist keine Garantie.', halbsagt: 'Halb und halb schützt davor, alles zu verlieren. Es reicht aber nur bei vier von zehn Fahrten. Ganz ohne Risiko geht es hier nicht.' }
];
/* Karten: 0 stimmt, 1 stimmt nicht, 2 kommt darauf an */
var GERUECHT = [
  ['Bitcoin wird immer mehr wert.', 'rakete', [1], 'Der Preis ist schon mehrmals um mehr als drei Viertel abgestürzt. Was in Zukunft passiert, weiß niemand.'],
  ['Mit Bitcoin wird man reich.', 'krone', [2], 'Manche sind reich geworden, andere haben viel verloren. Versprechen kann es niemand.'],
  ['Kinder können bei großen Handelsplattformen selbst Bitcoin kaufen.', 'handy', [1], 'Dort muss man 18 Jahre alt sein. Wenn dich das Thema interessiert, rede zuerst mit deinen Eltern.'],
  ['Niemand weiß, was ein Bitcoin nächstes Jahr kostet.', 'preisuhr', [0], 'Genau. Auch Fachleute liegen ständig daneben.'],
  ['Geld im Sparschwein verliert nie an Wert.', 'sparschwein', [1], 'Wenn die Preise steigen, bekommst du später weniger dafür. Es sind zwar noch gleich viele Münzen, aber sie kaufen weniger.', 1],
  ['Bitcoin ist sicher.', 'schloss', [2], 'Das Netz läuft seit 2009 ziemlich zuverlässig. Aber der Preis schwankt stark, und Schlüssel gehen verloren oder werden gestohlen.', 1]
];
/* Für die eigene Meinung: [Text, nur für g] */
var MEINUNG = {
  gut: [['Kein Chef kann heimlich mehr davon machen.'], ['Man kann es um die ganze Welt schicken.'], ['Jeder darf mitmachen und nachprüfen.'], ['Niemand kann mir den Zugang sperren.', 1]],
  schlecht: [['Der Preis wackelt sehr stark.'], ['Verlorene Schlüssel bekommt man nie zurück.'], ['Es braucht viel Strom.'], ['Bezahlen kann man damit bisher nur an wenigen Orten.', 1]]
};
