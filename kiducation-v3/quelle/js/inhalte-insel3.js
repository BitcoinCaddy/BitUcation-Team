/* Schildkröteninsel, Orte 13 bis 18. Aufbau wie bei den anderen Inseln: k für 6 bis 9 Jahre, plus und g für 10 bis 14.
   Bei jeder Frage steht die richtige Antwort vorn, gemischt wird erst beim Anzeigen. */
E.push(
  {
    ort: 'Wechselstube', titel: 'Andere Insel, anderes Geld', kurz: 'Was ist ein Wechselkurs?', spielname: 'Geldwechsler', gast: 'sami',
    seiten: [
      { bild: ['hafen', [['mila', 170, 'froh', 'hoch'], ['ben', 330, 'froh', 'hoch', 1]], [['boot', 14, 176, 2.300], ['schildkroete', 520, 262, 2.100, 1]], 'Mila und Ben kommen mit dem Boot auf der Schildkröteninsel an. Die Schildkröte Tilda begrüßt sie'], wer: 'tilda',
        k: 'Immer mit der Ruhe! Willkommen auf der Schildkröteninsel. Ich bin Tilda und schon 150 Jahre alt.' },
      { bild: ['hafen', [['ben', 170, 'traurig', 'zeigt'], ['mila', 380, 'staunt', '', 1]], [['eis', 60, 210, 1.700, 1]], 'Ben möchte ein Eis kaufen, aber seine Muscheln nimmt hier niemand'], wer: 'ben',
        k: 'Ich wollte mir ein Eis kaufen. Aber der Eismann nimmt meine Muscheln nicht. Er will Perlen!', plus: 'Jede Insel hat ihr eigenes Geld. In echt sagt man dazu Währung.' },
      { bild: ['hafen', [['sami', 330, 'froh', 'hoch'], ['ben', 90, 'staunt']], [['muschel', 250, 300, 0.900, 1], ['muschel', 200, 316, 0.900, 1], ['perle', 540, 300, 0.900, 1]], 'Sami tauscht Muscheln gegen Perlen'], wer: 'sami',
        k: 'Kein Problem! Ich bin Sami und wechsle Geld. Für 2 Muscheln bekommst du bei mir 1 Perle.', plus: 'Wie viel von einem Geld du für ein anderes bekommst, heißt Wechselkurs. Er ändert sich fast ständig.' }
    ],
    raetsel: {
      k: [
        ['Für 2 Muscheln gibt es 1 Perle. Du hast 6 Muscheln. Wie viele Perlen bekommst du?', ['3 Perlen', '6 Perlen', '12 Perlen'], 'Genau. Aus 6 Muscheln kannst du 3 Päckchen machen. Für jedes gibt es eine Perle.'],
        ['Warum nimmt der Eismann keine Muscheln?', ['Weil auf seiner Insel alle mit Perlen bezahlen.', 'Weil Muscheln schmutzig sind.', 'Weil er schon genug Eis hat.'], 'Richtig. Geld klappt nur dort, wo es die anderen auch annehmen.'],
        ['Gestern gab es für 2 Muscheln eine Perle. Heute musst du 3 dafür geben. Was heißt das?', ['Muscheln sind hier weniger wert als gestern.', 'Du hast mehr Muscheln als gestern.', 'Die Perlen sind kleiner geworden.'], 'Stimmt. So ein Wechselkurs kann sich jeden Tag ändern.']
      ],
      g: [
        ['Für 1 Euro bekommst du 1,10 Dollar. Wie viele Dollar sind das für 20 Euro, wenn es nichts extra kostet?', ['22 Dollar', '20 Dollar', '18 Dollar'], '20 mal 1,10 sind 22. Morgen kann es schon etwas mehr oder weniger sein.'],
        ['Sami verkauft eine Perle für 3 Muscheln und kauft sie für 2 zurück. Was passiert, wenn du dein Geld ständig hin und her wechselst?', ['Du hast jedes Mal weniger.', 'Du hast jedes Mal mehr.', 'Es bleibt immer gleich viel.'], 'Genau. Vom Unterschied zwischen Kaufen und Verkaufen lebt die Wechselstube.'],
        ['Auf einem Schild steht: „Wechseln ohne Gebühr!“ Worauf achtest du trotzdem?', ['Auf den Kurs, der kann trotzdem schlecht sein', 'Auf die Farbe vom Schild', 'Auf nichts, es ist ja umsonst'], 'Richtig. Manche verstecken ihren Verdienst einfach im Kurs. Rechne immer aus, was du am Ende in der Hand hast.'],
        ['Warum ist Bezahlen auf Reisen in vielen Ländern Europas so einfach?', ['Weil sie ein gemeinsames Geld haben, den Euro', 'Weil dort alles gleich viel kostet', 'Weil Geldwechseln verboten ist'], 'Ja. Manche Länder haben aber ihr eigenes Geld behalten, zum Beispiel die Schweiz und Schweden. So können sie selbst darüber bestimmen.']
      ]
    },
    fragen: ['Warst du schon einmal in einem Land mit anderem Geld? Wie sah es aus?', 'Was wäre leichter, wenn die ganze Welt dasselbe Geld hätte? Was wäre schwieriger?'],
    mach: 'Wechselstube am Küchentisch: Jeder hat ein anderes Geld, zum Beispiel Nudeln, Knöpfe oder Bohnen. Macht einen Kurs aus: Für 3 Nudeln gibt es 1 Knopf. Dann verkauft ihr euch gegenseitig Kekse. Was passiert, wenn ihr den Kurs ändert?'
  },
  {
    ort: 'Werkhof', titel: 'Zwölf Drachen bis morgen', kurz: 'Warum geht es zusammen schneller?', spielname: 'Drachenwerkstatt', gast: 'noa',
    seiten: [
      { bild: ['drachenwerk', [['noa', 310, 'froh', 'hoch']], [['schere', 120, 292, 1.200, 1], ['leim', 214, 288, 1.200, 1], ['pinsel', 540, 292, 1.200, 1], ['seil', 630, 296, 1.200, 1]], 'Noa sitzt in der Werkstatt zwischen Schere, Leim, Pinsel und Schnur'], wer: 'noa',
        k: 'Morgen ist Drachenfest! Ich habe versprochen, zwölf Drachen zu bauen. Das schaffe ich ganz allein!' },
      { bild: ['drachenwerk', [['noa', 310, 'traurig']], [['drachen', 500, 240, 1.900, 1], ['uhr', 180, 210, 1.700, 1]], 'Nach einer Stunde ist erst ein Drachen fertig'],
        k: 'Noa schneidet, klebt, malt und knotet. Eine Stunde später ist gerade einmal ein Drachen fertig.', plus: 'So würde es zwölf Stunden dauern. Und jedes Mal muss Noa das Werkzeug wechseln.' },
      { bild: ['drachenwerk', [['wolle', 30, 'froh'], ['noa', 210, 'froh', 'hoch'], ['lin', 420, 'froh', 'hoch'], ['ben', 590, 'froh', 'hoch', 1]], [], 'Frau Wolle, Lin und Ben kommen Noa zu Hilfe'], wer: 'lin',
        k: 'Ich male am schnellsten! Ben kann super knoten. Und Frau Wolle schneidet ganz gerade. Wir teilen uns die Arbeit!', plus: 'Das nennt man Arbeitsteilung. Jeder macht den Teil, den er am besten kann.' }
    ],
    raetsel: {
      k: [
        ['Warum geht es zusammen schneller?', ['Jeder macht das, was er gut kann.', 'Alle reden durcheinander.', 'Die Drachen werden kleiner.'], 'Genau. Und keiner muss dauernd das Werkzeug wechseln.'],
        ['Vor dem Malen liegt ein hoher Stapel Drachen. Wo hilfst du am besten mit?', ['Beim Malen', 'Beim Schneiden', 'Beim Zuschauen'], 'Richtig. Wo sich alles staut, hilft es am meisten.'],
        ['Mama tröstet nachts das Baby. Ist das Arbeit?', ['Ja, auch wenn niemand dafür bezahlt.', 'Nein, dafür gibt es ja kein Geld.', 'Nein, nachts zählt nicht.'], 'Stimmt. Viele wichtige Arbeiten machen Menschen ganz ohne Lohn.']
      ],
      g: [
        ['Schneiden schafft 6 Drachen in der Stunde, Malen nur 2. Wie viele Drachen werden in einer Stunde ganz fertig?', ['2', '6', '4'], 'Genau. Alle zusammen sind nur so schnell wie die langsamste Stelle. Fachleute sagen Engpass dazu.'],
        ['Welchen Nachteil hat es, wenn jeder immer nur einen Handgriff macht?', ['Es wird eintönig, und wenn einer fehlt, steht alles still.', 'Es gibt keinen.', 'Es dauert länger.'], 'Ja. Darum wechseln sich die Leute in vielen Betrieben ab.'],
        ['Warum verdient man in verschiedenen Berufen verschieden viel?', ['Es kommt darauf an, was man können muss, wie viele das können und wie sehr es gebraucht wird.', 'Je lauter der Beruf, desto mehr Geld.', 'Das wird jedes Jahr ausgelost.'], 'So ist es meistens. Ob das immer gerecht ist, darüber wird viel gestritten.'],
        ['Für einen Bleistift braucht man Holz, Mine, Lack und Leim. Oft kommen die Teile aus verschiedenen Ländern. Was zeigt das?', ['Die ganze Welt teilt sich die Arbeit.', 'Bleistifte reisen gern.', 'Früher gab es keine Bleistifte.'], 'Genau. Kaum jemand könnte einen Bleistift ganz allein herstellen.']
      ]
    },
    fragen: ['Was kannst du besonders gut? Wobei brauchst du Hilfe?', 'Welche Arbeit findest du besonders wichtig? Sollte man dafür mehr Geld bekommen?'],
    mach: 'Brote-Fabrik: Erst macht jeder ein belegtes Brot ganz allein. Dann stellt ihr euch in eine Reihe: Einer schneidet, einer streicht, einer belegt. Stoppt beide Male die Zeit. Was geht schneller? Was macht mehr Spaß?'
  },
  {
    ort: 'Bank', titel: 'Frau Taler und der Tresor', kurz: 'Was macht die Bank mit deinem Geld?', spielname: 'Bankchef', gast: 'taler',
    seiten: [
      { bild: ['bankhaus', [['mila', 130, 'froh', 'zeigt'], ['taler', 490, 'froh', 'hoch']], [['perle', 270, 288, 0.800, 1], ['perle', 312, 304, 0.800, 1], ['perle', 236, 312, 0.800, 1]], 'Mila bringt ihre Perlen zu Frau Taler in die Bank'], wer: 'taler',
        k: 'Guten Tag, ich bin Frau Taler! In meiner Perlenbank passe ich auf eure Perlen auf. Bringst du mir deine auch?' },
      { bild: ['bankhaus', [['mila', 300, 'staunt', 'zeigt']], [['tresor', 480, 200, 2.600, 1], ['perle', 650, 320, 0.700, 1], ['perle', 700, 334, 0.700, 1]], 'Mila wundert sich, weil im Tresor so wenige Perlen liegen'], wer: 'mila',
        k: 'Moment mal! Hier liegen ja nur ganz wenige Perlen. Wo sind denn meine?' },
      { bild: ['bankhaus', [['taler', 90, 'froh', 'zeigt'], ['ada', 520, 'froh', 'hoch', 1]], [['ofen', 356, 232, 2.300, 1]], 'Frau Taler zeigt auf Adas neuen Backofen'], wer: 'taler',
        k: 'Einen Teil habe ich verliehen. Ada hat sich davon einen neuen Ofen gekauft. Sie zahlt alles zurück und noch ein bisschen extra. Davon lebt die Bank.', plus: 'Vorsichtig sein muss ich trotzdem. Wenn alle am selben Tag ihre Perlen holen, reicht es nicht.' }
    ],
    raetsel: {
      k: [
        ['Was macht die Bank mit einem Teil der Perlen?', ['Sie verleiht sie an andere.', 'Sie wirft sie ins Meer.', 'Sie macht Ketten daraus.'], 'Genau. Wer sich etwas leiht, zahlt später ein bisschen mehr zurück.'],
        ['Wem leiht die Bank am liebsten etwas?', ['Jemandem, der es bestimmt zurückzahlen kann', 'Jemandem, der am lautesten ruft', 'Jedem, der nett lächelt'], 'Richtig. Darum fragt die Bank genau nach: Wofür brauchst du es? Und wie zahlst du es zurück?'],
        ['Was passiert, wenn alle am selben Tag ihr ganzes Geld holen wollen?', ['Im Tresor ist nicht genug.', 'Alle bekommen doppelt so viel.', 'Die Bank macht ein Fest.'], 'Stimmt. Ein Teil ist ja gerade verliehen. So etwas passiert zum Glück selten.']
      ],
      g: [
        ['Wie entsteht heute das meiste Geld?', ['Banken vergeben Kredite und schreiben den Betrag aufs Konto.', 'Jemand findet Gold.', 'Der Staat prägt neue Münzen.'], 'Genau. Das heißt Buchgeld. Scheine und Münzen sind nur der kleinere Teil. Wird ein Kredit zurückgezahlt, verschwindet dieses Buchgeld wieder.'],
        ['Was ist ein Bankrun?', ['Sehr viele Menschen wollen gleichzeitig ihr Geld abheben.', 'Ein Wettlauf zwischen zwei Banken', 'Ein Sonderangebot der Bank'], 'Richtig. Das kann jede Bank in Schwierigkeiten bringen. In der EU ist Geld auf dem Konto deshalb bis 100.000 Euro pro Bank gesichert.'],
        ['Die Bank gibt dir 1 Prozent Zinsen und verlangt von Ada 5 Prozent. Warum?', ['Vom Unterschied bezahlt sie ihre Arbeit und Kredite, die nicht zurückkommen.', 'Weil sie Ada nicht mag.', 'Weil sie sich verrechnet hat.'], 'Ja. Und was dann noch übrig bleibt, ist der Gewinn der Bank.'],
        ['Auf deinem Konto stehen 50 Euro. Was hast du damit genau genommen?', ['Ein Versprechen der Bank, dir 50 Euro auszuzahlen', 'Einen Umschlag mit deinem Namen im Tresor', 'Ein kleines Stück vom Bankgebäude'], 'Genau. Meistens klappt das ohne Probleme. Aber es ist etwas anderes als ein Schein in deiner Hand.']
      ]
    },
    fragen: ['Wo würdest du dein Geld lieber aufheben: zu Hause oder bei der Bank? Was spricht wofür?', 'Wem würdest du etwas leihen? Was müsste er dir vorher versprechen?'],
    mach: 'Spielt Bank! Einer ist die Bank, alle anderen bringen zehn Knöpfe hin. Die Bank schreibt auf, wem wie viel gehört, und verleiht einen Teil davon. Dann ruft jemand: „Ich will mein Geld zurück!“ Und noch jemand. Wie lange geht das gut?'
  },
  {
    ort: 'Garten', titel: 'Bens Melonenbeet', kurz: 'Warum nicht alles auf eine Sorte?', spielname: 'Gartenjahr', gast: 'yara',
    seiten: [
      { bild: ['garten', [['yara', 100, 'froh', 'hoch'], ['ben', 560, 'froh', '', 1]], [['giesskanne', 330, 290, 1.500, 1]], 'Yara begrüßt Ben in ihrem Garten'], wer: 'yara',
        k: 'Hallo, ich bin Yara! Im Garten gibst du heute etwas her und bekommst später mehr zurück. Wenn alles gut geht!', plus: 'Mit Geld geht das auch. Dann sagt man: Ich lege es an.' },
      { bild: ['garten', [['ben', 330, 'froh', 'hoch']], [['melone', 130, 280, 1.300, 1], ['melone', 220, 306, 1.200, 1], ['melone', 540, 280, 1.300, 1], ['melone', 640, 300, 1.200, 1]], 'Ben steht zwischen lauter Melonen'], wer: 'ben',
        k: 'Melonen bringen am meisten! Ich pflanze in jedes Beet nur Melonen. Dann werde ich reich!' },
      { bild: ['gartendurst', [['ben', 330, 'traurig']], [['kaktus', 610, 256, 1.900, 1]], 'Alles ist vertrocknet, nur ein Kaktus steht noch. Ben ist traurig'],
        k: 'Doch dann regnet es viele Wochen nicht. Alle Melonen vertrocknen. Ben hat gar nichts mehr.', plus: 'Yara hat auch Melonen verloren. Aber ihr Kaktus mag die Hitze. Darum hat sie trotzdem etwas geerntet.' }
    ],
    raetsel: {
      k: [
        ['Warum hatte Ben am Ende gar nichts?', ['Er hatte nur eine Sorte gepflanzt.', 'Er hatte zu viel gegossen.', 'Melonen wachsen nur nachts.'], 'Genau. Geht diese eine Sorte kaputt, ist alles weg.'],
        ['Was ist klüger?', ['Verschiedene Sorten pflanzen', 'Nur die teuerste Sorte pflanzen', 'Alle Samen sofort aufessen'], 'Richtig. Irgendetwas wächst dann fast immer.'],
        ['Kann mit vielen Sorten gar nichts mehr schiefgehen?', ['Doch, aber selten geht alles auf einmal kaputt.', 'Nein, dann ist alles sicher.', 'Doch, dann wächst überhaupt nichts.'], 'Stimmt. Ganz sicher ist nichts. Aber der Schaden bleibt kleiner.']
      ],
      g: [
        ['Was bedeutet „Nicht alle Eier in einen Korb legen“ beim Geld?', ['Das Geld auf verschiedene Dinge verteilen', 'Eier nur einzeln kaufen', 'Das Geld jeden Tag zählen'], 'Genau. Das nennt man streuen. Fällt ein Korb herunter, bleiben die anderen heil.'],
        ['Jemand verspricht dir viel Gewinn und überhaupt kein Risiko. Was denkst du?', ['Da stimmt etwas nicht. Mehr Gewinn heißt fast immer mehr Risiko.', 'Super, da mache ich mit.', 'Dafür leihe ich mir noch Geld dazu.'], 'Sehr gut. Wer beides verspricht, hat keine Ahnung oder will dich hereinlegen.'],
        ['Beet A bringt jedes Jahr 2 Körbe. Beet B bringt abwechselnd 6 und 0. Was stimmt?', ['B bringt im Schnitt mehr, aber du kannst dich nicht darauf verlassen.', 'B ist immer besser.', 'Beide bringen genau gleich viel.'], 'Richtig gerechnet! B bringt im Schnitt 3 Körbe. Aber in einem schlechten Jahr hast du gar nichts.'],
        ['Du brauchst dein Geld nächste Woche für die Klassenfahrt. Was machst du bis dahin damit?', ['Es sicher aufheben', 'Es in etwas Riskantes stecken', 'Es jemandem im Internet schicken, der es verdoppelt'], 'Genau. Etwas Riskantes passt höchstens zu Geld, das man lange nicht braucht.']
      ]
    },
    fragen: ['Wo hilft es noch, nicht alles auf eine Sache zu setzen?', 'Magst du lieber etwas Sicheres oder etwas Spannendes? Wann ist das andere besser?'],
    mach: 'Fensterbank-Garten: Sät Kresse, Bohnen und Ringelblumen in drei Becher. Malt vorher auf, was wohl zuerst herauskommt. Gießt alle gleich viel. Welche ist die schnellste? Und welche will gar nicht?'
  },
  {
    ort: 'Sturmwarte', titel: 'Frau Wolles Dach ist weg', kurz: 'Was ist eine Versicherung?', spielname: 'Sturmtopf', gast: 'wolle',
    seiten: [
      { bild: ['sturmnacht', [], [], 'In der Nacht reißt der Sturm einem Haus das Dach weg'],
        k: 'In der Nacht heult der Wind um die Häuser. Rums! Da fliegt etwas Großes durch die Luft.' },
      { bild: ['sturmmorgen', [['wolle', 60, 'traurig', 'hoch'], ['ben', 590, 'staunt', '', 1]], [], 'Am Morgen steht Frau Wolle vor ihrem Haus ohne Dach'], wer: 'wolle',
        k: 'Oh nein, mein Dach ist weg! Ein neues kostet 12 Perlen. So viel habe ich nicht gespart.' },
      { bild: ['sturmmorgen', [['tilda', 80, 'froh'], ['wolle', 590, 'denkt', '', 1]], [['topf', 300, 268, 1.700, 1], ['perle', 326, 232, 0.700, 1], ['perle', 352, 250, 0.600, 1]], 'Tilda hat eine Idee: ein Topf, in den alle einzahlen'], wer: 'tilda',
        k: 'Ich habe schon viele Stürme erlebt. Keiner weiß, wen der nächste trifft. Aber wenn jeder ein bisschen in einen Topf legt, reicht es für den, der Pech hat.', plus: 'So ein Topf heißt Versicherung. Das bisschen, das jeder einzahlt, heißt Beitrag.' }
    ],
    raetsel: {
      k: [
        ['Wofür ist der Sturmtopf da?', ['Er hilft dem, der Pech hatte.', 'Er fängt den Regen auf.', 'Für ein großes Fest'], 'Genau. Jeder gibt ein bisschen, damit keiner allein dasteht.'],
        ['Bei dir ist gar nichts kaputtgegangen. War dein Beitrag umsonst?', ['Nein, du warst die ganze Zeit geschützt.', 'Ja, das war Betrug.', 'Ja, du hättest lieber Eis gekauft.'], 'Richtig. Am schönsten ist es, wenn man eine Versicherung nie braucht.'],
        ['Was sollte man versichern?', ['Ein Haus', 'Einen Bleistift', 'Einen Keks'], 'Stimmt. Versichern lohnt sich bei Dingen, die man nicht einfach selbst neu bezahlen kann.']
      ],
      g: [
        ['Auf einer Insel stehen 10 Häuser. Jedes Jahr verliert im Schnitt eines sein Dach. Ein Dach kostet 20 Perlen. Wie viel muss jeder im Jahr mindestens einzahlen?', ['2 Perlen', '20 Perlen', '10 Perlen'], 'Genau: 20 Perlen geteilt durch 10 Häuser. Echte Versicherungen nehmen etwas mehr, weil sie auch ihre Arbeit bezahlen müssen.'],
        ['Warum darf Klunker nicht erst nach dem Sturm einzahlen?', ['Dann würde vorher niemand einzahlen und der Topf wäre leer.', 'Weil er Klunker heißt.', 'Weil seine Perlen nass sind.'], 'Richtig. Es klappt nur, wenn alle einzahlen, bevor sie wissen, wen es trifft.'],
        ['Welche Versicherung ist für fast jeden wichtig?', ['Eine, die zahlt, wenn du aus Versehen einen riesigen Schaden machst', 'Eine für Kratzer auf dem Handy', 'Eine gegen Regen im Urlaub'], 'Genau. Sie heißt Haftpflichtversicherung. Kleine Schäden kann man meist selbst bezahlen, riesige nicht.'],
        ['Was ist ein Notgroschen?', ['Gespartes Geld für Überraschungen, zum Beispiel ein kaputtes Fahrrad', 'Eine sehr alte Münze', 'Geld, das dir jemand schuldet'], 'Ja. Für kleine Pannen reicht oft der Notgroschen. Für die ganz großen gibt es Versicherungen.']
      ]
    },
    fragen: ['Wann hat dir schon einmal jemand geholfen, als etwas kaputtgegangen ist?', 'Was wäre so teuer, dass ihr es nicht allein bezahlen könntet?'],
    mach: 'Würfel-Sturm: Jeder bekommt zehn Knöpfe und würfelt fünfmal. Bei einer 1 kommt der Sturm und kostet sechs Knöpfe. Spielt dann noch einmal mit einem gemeinsamen Topf: Jeder legt vor jedem Wurf einen Knopf hinein, und der Topf bezahlt die Stürme. Was fühlt sich besser an?'
  },
  {
    ort: 'Münzturm', titel: 'Der Hebel im Münzturm', kurz: 'Wer passt auf die Preise auf?', spielname: 'Preiswächter', gast: 'ota',
    seiten: [
      { bild: ['turmzimmer', [['ota', 170, 'froh', 'zeigt'], ['mila', 520, 'staunt', 'hoch', 1]], [['preisuhr', 344, 70, 2.400]], 'Turmwart Ota zeigt Mila die große Preisuhr im Münzturm'], wer: 'ota',
        k: 'Vorsicht, nicht anfassen! Ich bin Ota. Mit meinem Hebel bestimme ich mit, wie viele Perlen auf der Insel unterwegs sind.' },
      { bild: ['markt', [['ada', 130, 'staunt', 'hoch'], ['tarik', 480, 'traurig', '', 1]], [['perle', 300, 300, 0.900, 1], ['perle', 350, 322, 0.900, 1], ['perle', 402, 298, 0.900, 1], ['perle', 440, 326, 0.900, 1]], 'Auf dem Markt liegen überall Perlen. Ada staunt über die Preise'],
        k: 'Sind zu viele Perlen unterwegs, wird alles teurer. Sind es zu wenige, kauft kaum noch jemand etwas. Dann geht es den Läden schlecht.' },
      { bild: ['turmzimmer', [['ota', 330, 'denkt', 'zeigt']], [['uhr', 200, 176, 1.900]], 'Ota denkt nach und schaut auf die Uhr'], wer: 'ota',
        k: 'Das Schwierige ist: Ich merke immer erst später, ob ich richtig lag. Willst du es einmal probieren?', plus: 'In echt heißt so ein Turm Zentralbank. Für den Euro ist das die Europäische Zentralbank in Frankfurt. Ihr wichtigster Hebel sind die Zinsen.' }
    ],
    raetsel: {
      k: [
        ['Was passiert, wenn viel zu viel Geld unterwegs ist?', ['Alles wird teurer.', 'Alles wird billiger.', 'Das Geld wird größer.'], 'Genau. Das kennst du vielleicht schon vom Muschelregen auf dem Marktplatz.'],
        ['Warum ist Otas Arbeit so schwierig?', ['Er merkt erst später, ob es geklappt hat.', 'Der Hebel ist aus Schokolade.', 'Er darf nie schlafen.'], 'Richtig. Darum überlegt er lange und zieht nie zu fest.'],
        ['Wer passt in Europa auf den Euro auf?', ['Die Europäische Zentralbank', 'Der Bäcker', 'Ein König'], 'Stimmt. Sie steht in Frankfurt am Main.']
      ],
      g: [
        ['Die Preise steigen viel zu schnell. Was macht eine Zentralbank dann meistens?', ['Sie erhöht die Zinsen.', 'Sie druckt mehr Geld.', 'Sie verbietet das Einkaufen.'], 'Genau. Dann wird Leihen teurer, viele kaufen weniger und die Preise steigen langsamer.'],
        ['Die Europäische Zentralbank möchte, dass die Preise jedes Jahr um etwa 2 Prozent steigen. Warum nicht 0?', ['Sie will Abstand zu fallenden Preisen, denn dann warten viele mit dem Kaufen.', 'Weil 2 ihre Glückszahl ist.', 'Damit das Rechnen leichter ist.'], 'So begründet sie es. Kritiker sagen: Auch 2 Prozent machen Erspartes mit der Zeit kleiner. Über das richtige Ziel wird gestritten.'],
        ['Was wäre ein digitaler Euro?', ['Elektronisches Geld direkt von der Zentralbank', 'Ein anderes Wort für Bitcoin', 'Ein Foto von einem Geldschein'], 'Richtig. Die Europäische Zentralbank bereitet ihn vor. Manche freuen sich darauf. Andere sorgen sich, dass jemand sehen könnte, was sie kaufen. Bargeld soll es weiter geben.'],
        ['Was ist ein großer Unterschied zwischen Euro und Bitcoin?', ['Beim Euro kann eine Zentralbank die Menge steuern, bei Bitcoin steht die Grenze fest.', 'Bitcoin ist aus Metall.', 'Den Euro gibt es nur im Internet.'], 'Genau. Steuern kann helfen und kann danebengehen. Eine feste Regel kann niemand verbiegen, aber auch niemand anpassen. Mehr dazu findest du in der Sternenwelt.']
      ]
    },
    fragen: ['Wer sollte bestimmen, wie viel Geld es gibt: Fachleute, alle zusammen oder eine feste Regel?', 'Was würdest du heute kaufen, wenn du wüsstest, dass morgen alles doppelt so viel kostet?'],
    mach: 'Hebel-Spiel am Waschbecken: Dreh am Wasserhahn, bis das Wasser genau richtig warm ist. Merkst du, dass es immer ein bisschen dauert, bis sich etwas ändert? So geht es Ota mit seinem Hebel. Wer trifft es mit den wenigsten Drehungen?'
  }
);

WOERTER.push(
  ['Wechselkurs', 'So viel von einem Geld bekommst du für ein anderes. Er ändert sich fast ständig.', 'k'],
  ['Arbeitsteilung', 'Jeder macht einen Teil der Arbeit. Zusammen geht es schneller.', 'k'],
  ['Lohn', 'Das Geld, das du für deine Arbeit bekommst.', 'k'],
  ['Tresor', 'Ein dicker Schrank aus Stahl. Darin liegt Geld sicher vor Dieben.', 'k'],
  ['Versicherung', 'Viele zahlen ein bisschen in einen Topf. Wer Pech hat, bekommt daraus Hilfe.', 'k'],
  ['Risiko', 'Es kann gut gehen, es kann aber auch schiefgehen. Vorher weiß das keiner.', 'k'],
  ['Währung', 'Das Geld, das in einem Land oder in mehreren Ländern gilt, zum Beispiel der Euro.', 'g'],
  ['Gebühr', 'Was du für einen Dienst extra bezahlst, zum Beispiel beim Geldwechseln.', 'g'],
  ['Buchgeld', 'Geld, das nur als Zahl auf einem Konto steht. Es entsteht, wenn Banken Kredite vergeben.', 'g'],
  ['Bankrun', 'Sehr viele Menschen wollen gleichzeitig ihr Geld von der Bank holen.', 'g'],
  ['Streuen', 'Das Geld auf verschiedene Dinge verteilen, damit nicht alles auf einmal weg ist.', 'g'],
  ['Notgroschen', 'Erspartes für Überraschungen, zum Beispiel wenn etwas kaputtgeht.', 'g'],
  ['Digitaler Euro', 'Elektronisches Geld direkt von der Zentralbank. In Europa wird es gerade vorbereitet.', 'g']
);

WITZE.push(
  ['Warum nimmt die Schildkröte nie den Bus?', 'Sie hat ihr Haus schon dabei!'],
  ['Was liegt am Strand und redet undeutlich?', 'Eine Nuschel!'],
  ['Was ist grün und klopft an die Tür?', 'Ein Klopfsalat!'],
  ['Welcher Baum hat keine Blätter und wackelt?', 'Der Purzelbaum!']
);

/* ---------- Daten für die Spiele ---------- */

/* Ort 13: kurs [2, 1] heißt: Für 2 davon gibt es 1 Perle. tafel: was auf der Kurstafel steht. zurueck: Perlen werden zu Muscheln */
var WECHSEL = {
  k: [
    { wer: 'mila', hat: 4, geld: 'muschel', kurs: [2, 1], tafel: [[2, 'muschel', 1]], sagt: 'Ich habe 4 Muscheln. Wie viele Perlen bekomme ich dafür?' },
    { wer: 'jonte', hat: 10, geld: 'muschel', kurs: [2, 1], tafel: [[2, 'muschel', 1]], sagt: 'Ich habe 10 Muscheln dabei. Was gibst du mir?' },
    { wer: 'plapper', hat: 9, geld: 'feder', kurs: [3, 1], tafel: [[2, 'muschel', 1], [3, 'feder', 1]], sagt: 'Krah! Hier sind 9 Federn. Alle von mir!', neu: 'Federn haben einen anderen Kurs. Schau genau auf die Tafel!' },
    { wer: 'tarik', hat: 12, geld: 'muschel', kurs: [3, 1], tafel: [[3, 'muschel', 1], [3, 'feder', 1]], sagt: 'Ich habe 12 Muscheln. Letzte Woche hätte ich dafür 6 Perlen bekommen.', neu: 'Der Kurs hat sich geändert! Heute wollen sehr viele Leute Perlen haben. Darum kostet eine Perle jetzt mehr Muscheln.' },
    { wer: 'noa', hat: 3, geld: 'muschel', kurs: [3, 1], tafel: [[3, 'muschel', 1], [3, 'feder', 1]], zurueck: 1, sagt: 'Ich fahre nach Hause und habe noch 3 Perlen. Dafür hätte ich gern wieder Muscheln.', neu: 'Jetzt geht es andersherum: Für jede Perle gibst du Muscheln zurück.' }
  ],
  g: [
    { wer: 'jonte', hat: 14, geld: 'muschel', kurs: [2, 1], tafel: [[2, 'muschel', 1], [5, 'feder', 2]], sagt: 'Ich habe 14 Muscheln dabei. Was gibst du mir?' },
    { wer: 'plapper', hat: 20, geld: 'feder', kurs: [5, 2], tafel: [[2, 'muschel', 1], [5, 'feder', 2]], sagt: 'Krah! Hier sind 20 Federn. Alle von mir!', neu: 'Federn haben einen anderen Kurs. Schau genau auf die Tafel!' },
    { wer: 'tarik', hat: 18, geld: 'muschel', kurs: [3, 1], tafel: [[3, 'muschel', 1], [5, 'feder', 2]], sagt: 'Ich habe 18 Muscheln. Letzte Woche hätte ich dafür 9 Perlen bekommen.', neu: 'Der Kurs hat sich geändert! Heute wollen sehr viele Leute Perlen haben. Wovon viele etwas haben wollen, das wird teurer.' },
    { wer: 'noa', hat: 6, geld: 'muschel', kurs: [3, 1], tafel: [[3, 'muschel', 1], [5, 'feder', 2]], zurueck: 1, sagt: 'Ich fahre nach Hause und habe noch 6 Perlen. Dafür hätte ich gern wieder Muscheln.', neu: 'Jetzt geht es andersherum: Für jede Perle gibst du Muscheln zurück.' }
  ]
};
var GELDNAME = { muschel: ['Muschel', 'Muscheln'], feder: ['Feder', 'Federn'], perle: ['Perle', 'Perlen'] };

/* Ort 14: wie viele Drachen jeder in einer Stunde schafft, in der Reihenfolge der Stationen */
var STATION = { schneiden: ['Schneiden', 'schere'], kleben: ['Kleben', 'leim'], malen: ['Malen', 'pinsel'], knoten: ['Knoten', 'seil'] };
var TEAM = {
  k: { stationen: ['schneiden', 'malen', 'knoten'], ziel: 12, leute: { wolle: [3, 1, 2], lin: [1, 3, 1], ben: [2, 1, 3] } },
  g: { stationen: ['schneiden', 'kleben', 'malen', 'knoten'], ziel: 12, leute: { wolle: [6, 4, 2, 3], noa: [5, 5, 2, 4], lin: [3, 2, 3, 2], ben: [6, 3, 1, 5] } }
};
/* Karten [Text, Bild, richtige Töpfe, Erklärung]: 0 Arbeit mit Lohn, 1 Arbeit ohne Lohn, 2 nur zum Spaß */
var ARBEIT = [
  ['Ada backt Brötchen und verkauft sie', 'brot', [0], 'Davon lebt Ada. Es ist ihr Beruf.'],
  ['Papa kocht für alle das Abendessen', 'kochtopf', [1], 'Das macht viel Arbeit, aber Geld gibt es dafür nicht. Hast du dich heute schon bedankt?'],
  ['Rosa baut eine Brücke', 'hammer', [0], 'Rosa ist Baumeisterin und bekommt Lohn dafür.'],
  ['Oma passt nachmittags auf die Kleinen auf', 'herz', [1], 'Ganz schön anstrengend! Und sehr wichtig, auch ohne Lohn.'],
  ['Ben baut eine Sandburg', 'muschel', [2], 'Das macht Ben, weil es ihm Freude macht. Auch das muss sein!']
];
/* 45 Perlen Lohn für fünf Leute: Name, Erklärung, Anteile für Wolle, Noa, Lin, Ben, Tarik, was auffällt */
var LOHN = [
  ['Gleich viel für alle', 'Jeder bekommt 9 Perlen.', [9, 9, 9, 9, 9], 'Einfach und schnell verteilt. Aber Tarik kam erst mittags dazu und bekommt trotzdem genauso viel.'],
  ['Nach Stunden', 'Wer länger da war, bekommt mehr.', [10, 10, 10, 10, 5], 'Tarik war nur halb so lange da, darum bekommt er die Hälfte. Wie fleißig jemand war, zählt dabei nicht.'],
  ['Nach Können', 'Malen kann kaum jemand, darum gibt es dort mehr.', [7, 7, 16, 7, 8], 'Lin kann etwas, das hier sonst kaum jemand kann. Ben findet das trotzdem ungerecht: Er hat sich genauso angestrengt.']
];

/* Ort 15: wer sich etwas leihen möchte. gibt: so viel kommt am Ende zurück */
var KREDIT = {
  k: [
    { wer: 'ada', bild: 'ofen', betrag: 8, gibt: 10, sagt: 'Ich brauche 8 Perlen für einen neuen Ofen. Dann backe ich doppelt so viel Brot. Zurück bekommst du 10.', ja: 'Ada strahlt. Morgen wird der Ofen geliefert.', nein: 'Ada ist traurig. Dann muss der alte Ofen noch halten.' },
    { wer: 'klunker', bild: 'hut', betrag: 10, gibt: 0, sagt: 'Ich brauche 10 Perlen für einen Hut mit Goldrand. Zurückzahlen? Ähm, irgendwann bestimmt!', ja: 'Klunker rennt sofort los und kauft den Hut. Hoffentlich geht das gut!', nein: 'Klunker schimpft: „Dann eben nicht!“' },
    { wer: 'tarik', bild: 'netz', betrag: 6, gibt: 7, sagt: 'Mein Netz ist gerissen. Ein neues kostet 6 Perlen. Sobald ich wieder Fische verkaufe, bringe ich dir 7.', ja: 'Tarik kann wieder hinausfahren.', nein: 'Tarik muss sein altes Netz flicken. Das dauert.' }
  ],
  g: [
    { wer: 'ada', bild: 'ofen', betrag: 8, gibt: 10, sagt: 'Ich brauche 8 Perlen für einen Ofen. Jeden Morgen ist mein Brot schon um neun ausverkauft. Zurück bekommst du 10.', ja: 'Der neue Ofen ist bestellt.', nein: 'Ada backt weiter mit dem alten Ofen.' },
    { wer: 'klunker', bild: 'denkmal', betrag: 20, gibt: 0, sagt: 'Ich brauche 20 Perlen für eine Statue von mir. Wie ich das zurückzahle? Mach dir doch nicht so viele Sorgen!', ja: 'Klunker bestellt sofort die Statue. In Lebensgröße, mit Krone.', nein: 'Klunker schimpft: „Diese Bank versteht nichts von Kunst!“' },
    { wer: 'rosa', bild: 'saege', betrag: 12, gibt: 14, sagt: 'Ich habe drei Aufträge, aber meine Säge ist kaputt. Eine neue kostet 12 Perlen. Du bekommst 14 zurück und meinen Werkzeugkasten als Pfand.', ja: 'Rosa legt sofort los.', nein: 'Rosa muss zwei Aufträge absagen.' },
    { wer: 'tarik', bild: 'netz', betrag: 6, gibt: 7, sagt: 'Mein Netz ist gerissen. Ein neues kostet 6 Perlen. Sobald ich wieder Fische verkaufe, bringe ich dir 7.', ja: 'Tarik kann wieder hinausfahren.', nein: 'Tarik flickt sein altes Netz. Das dauert Wochen.' }
  ]
};

/* Ort 16: Ernte pro Beet bei [gutem Wetter, Hitze, Dauerregen, Schnecken] */
var SAAT = {
  melone: { name: 'Melonen', k: [5, 0, 2, 1], g: [8, 0, 3, 1], mag: 'Bringt sehr viel, verträgt aber keine Hitze.' },
  karotte: { name: 'Karotten', k: [3, 2, 3, 0], g: [3, 2, 3, 0], mag: 'Wächst fast immer. Aber Schnecken lieben sie.' },
  kaktus: { name: 'Kaktusfeigen', k: [1, 5, 0, 2], g: [1, 6, 0, 3], mag: 'Mag Hitze und hasst Dauerregen.' },
  erdbeere: { name: 'Erdbeeren', g: [4, 1, 4, 1], mag: 'Mag Regen und braucht viel Wasser.' }
};
var WETTER = [
  ['Gutes Wetter', 'sonne', 'Sonne und Regen wechseln sich ab.'],
  ['Große Hitze', 'kaktus', 'Es ist heiß und trocken. Wochenlang fällt kein Tropfen.'],
  ['Dauerregen', 'regen', 'Es regnet und regnet. Die Beete stehen unter Wasser.'],
  ['Schneckenplage', 'schnecke', 'Hunderte Schnecken kommen zu Besuch. Und sie haben Hunger!']
];

/* Ort 17: Karten [Text, Bild, richtige Töpfe, Erklärung, nur für Große] */
var SCHADEN = [
  ['Das ganze Haus brennt ab', 'haus', [0], 'Ein neues Haus kann fast niemand allein bezahlen. Dafür gibt es Versicherungen.'],
  ['Der Bleistift ist abgebrochen', 'stift', [1], 'Anspitzen oder einen neuen kaufen. Dafür braucht man keine Versicherung.'],
  ['Dein Ball fliegt durch ein riesiges Schaufenster', 'ball', [0], 'Das kann sehr teuer werden. Dafür gibt es die Haftpflichtversicherung.'],
  ['Dein Eis ist heruntergefallen', 'eis', [1], 'Schade! Aber ein neues Eis kann man selbst bezahlen.'],
  ['Jemand wird schwer krank und muss ins Krankenhaus', 'herz', [0], 'Das kostet oft mehr, als ein Mensch je sparen kann. Darum hat bei uns fast jeder eine Krankenversicherung.'],
  ['Dein Handy hat einen Kratzer', 'handy', [1], 'Ärgerlich, aber es geht noch. Eine Versicherung dafür kostet oft mehr, als sie bringt.', 1],
  ['Dein Fahrrad wird gestohlen', 'rad', [0, 1], 'Kommt darauf an! Ein teures Rad kann man versichern. Für ein altes reicht ein gutes Schloss und ein Notgroschen.', 1]
];

/* Ort 18: Ereignisse [Text, Bild, so stark bewegen sich die Preise] */
var MARKTLAGE = [
  ['Ein Schiff voller Perlen läuft ein. Alle haben plötzlich mehr Geld und wollen einkaufen.', 'boot', 2],
  ['Die Fischer fangen kaum noch etwas. Für die wenigen Fische bezahlen alle mehr.', 'fisch', 2],
  ['Viele Leute haben Angst vor der Zukunft und sparen lieber. In den Läden ist es still.', 'glas', -2],
  ['Es gibt eine Riesenernte. Die Marktstände sind übervoll.', 'melone', -2],
  ['Bald ist Drachenfest! Alle kaufen Leinen, Farbe und Limo.', 'drachen', 1],
  ['Ein ruhiger Monat. Nichts Besonderes passiert.', 'wolke', 0],
  ['Alle Bäcker haben neue Öfen. Brot gibt es jetzt mehr als genug.', 'ofen', -1],
  ['Ein Sturm hat Lagerhäuser zerstört. Vieles ist knapp.', 'sturm', 2],
  ['Die Bank ist vorsichtig und verleiht kaum noch Perlen.', 'tresor', -2],
  ['Viele Gäste machen hier Urlaub und kaufen Andenken.', 'zelt', 1]
];
/* Wer soll über die Geldmenge bestimmen? [Name, kurz, dafür, dagegen] */
var HEBELWER = [
  ['Fachleute im Turm', 'So wie Ota. In echt: eine Zentralbank.', 'Sie kennen sich aus und können schnell helfen, wenn etwas schiefgeht.', 'Sie können sich irren. Und alle müssen ihnen vertrauen.'],
  ['Alle stimmen ab', 'Jeden Monat wird gewählt.', 'Jeder darf mitreden. Niemand entscheidet allein.', 'Das dauert lange. Und vielleicht stimmen alle immer für mehr Geld, bis alles teurer wird.'],
  ['Eine feste Regel', 'Niemand sitzt am Hebel. Es steht für immer fest, wie viel es gibt.', 'Niemand kann schummeln oder heimlich mehr Geld machen.', 'Wenn etwas Schlimmes passiert, kann auch niemand helfen.']
];
