var E = [
  {
    ort: 'Strand', titel: 'Die Insel ohne Geld', kurz: 'Tauschen ist gar nicht so einfach!', spielname: 'Tauschmarkt', gast: 'mila',
    seiten: [
      { bild: ['strand', [['mila', 300, 'froh', 'hoch']], [['apfel', 500, 270, 1.5, 1], ['apfel', 560, 300, 1.4, 1], ['apfel', 450, 308, 1.3, 1]], 'Mila steht mit vielen Äpfeln am Strand'],
        k: 'Mila wohnt auf einer kleinen Insel. Sie hat einen Apfelbaum. Jeden Morgen pflückt sie einen Korb voll roter Äpfel.', plus: 'Geld gibt es auf der Insel nicht. Wer etwas braucht, muss tauschen.' },
      { bild: ['strand', [['mila', 160, 'froh', 'zeigt'], ['ben', 470, 'denkt', '', 1]], [['haken', 660, 250, 1.7, 1]], 'Mila bietet Ben Äpfel an'], wer: 'mila',
        k: 'Oje, mein Angelhaken ist kaputt! Ben, du hast doch so schöne Haken. Ich gebe dir fünf Äpfel dafür!' },
      { bild: ['strand', [['mila', 160, 'staunt'], ['ben', 470, 'traurig', 'hoch', 1]], [['muetze', 655, 170, 1.7, 1]], 'Ben schüttelt den Kopf'], wer: 'ben',
        k: 'Äpfel habe ich selbst genug. Ich brauche eine warme Mütze. Der Winter kommt!' },
      { bild: ['dorf', [['mila', 340, 'denkt']], [], 'Mila steht im Dorf und denkt nach'],
        k: 'Mila hat keine Mütze. Aber vielleicht hat jemand anderes eine? Hilf Mila beim Tauschen!', plus: 'Pass auf: Jeder tauscht nur gegen das, was er gerade braucht.' }
    ],
    raetsel: {
      k: [
        ['Warum wollte Ben keine Äpfel?', ['Er hatte selbst genug Äpfel.', 'Die Äpfel waren faul.', 'Er mag Mila nicht.'], 'Genau. Tauschen klappt nur, wenn der andere will, was du hast.'],
        ['Was wird mit Geld leichter?', ['Das Tauschen', 'Das Schwimmen', 'Das Einschlafen'], 'Stimmt. Mit Geld musst du nicht mehr lange suchen, wer deine Äpfel will.'],
        ['Warum nehmen alle auf der Insel die Muscheln an?', ['Weil die anderen sie auch nehmen.', 'Weil man sie essen kann.', 'Weil Mila es befiehlt.'], 'Richtig. Geld klappt, wenn alle mitmachen.']
      ],
      g: [
        ['Wann klappt ein Tausch ohne Geld?', ['Wenn beide genau das wollen, was der andere hat.', 'Wenn beide gleich alt sind.', 'Wenn einer der beiden sehr viel hat.'], 'Genau das ist das Schwierige daran. Bei vielen Menschen und vielen Dingen passt es selten.'],
        ['Geld hat drei Aufgaben. Was gehört NICHT dazu?', ['Glücklich machen', 'Bezahlen', 'Preise vergleichen', 'Wert für später aufheben'], 'Bezahlen, vergleichen, aufheben: Das sind die drei Aufgaben von Geld. Glücklich machen gehört nicht dazu.'],
        ['Ein Geldschein ist nur bedrucktes Papier. Warum nimmt ihn der Bäcker trotzdem?', ['Er weiß, dass er damit selbst wieder bezahlen kann.', 'Er heizt damit den Ofen.', 'Er findet das Bild schön.'], 'Richtig. Geld lebt vom Vertrauen, dass die anderen es auch annehmen.'],
        ['Mila muss für einen Haken sehr oft tauschen. Was hätte ihr noch geholfen?', ['Dass Ben ihr vertraut und sie später bezahlt', 'Noch viel mehr Äpfel', 'Ein größerer Korb'], 'Ja! Sich merken, wer wem etwas schuldet, ist auch eine sehr alte Idee. Davon handelt später das Inselbuch.']
      ]
    },
    fragen: ['Was hast du schon einmal getauscht? War das leicht?', 'Wenn du Geld erfinden dürftest: Woraus wäre es und warum?'],
    mach: 'Spielt Tauschmarkt am Küchentisch! Jeder malt drei Dinge auf Zettel und denkt sich einen geheimen Wunsch aus. Erst tauscht ihr nur. Dann bekommt jeder fünf Knöpfe als Geld. Was geht schneller?'
  },
  {
    ort: 'Werkstatt', titel: 'Der große Geld-Test', kurz: 'Geht auch Eis als Geld?', spielname: 'Testlabor', gast: 'ben',
    seiten: [
      { bild: ['dorf', [['ben', 330, 'froh', 'hoch']], [['eis', 520, 190, 2]], 'Ben träumt von Eis als Geld'], wer: 'ben',
        k: 'Warum bezahlen wir mit Muscheln? Ich hätte lieber Eis als Geld! Dann hätte ich immer welches in der Tasche.' },
      { bild: ['labor', [['mila', 150, 'denkt', 'zeigt'], ['ben', 520, 'staunt', '', 1]], [], 'Mila und Ben in der Werkstatt'], wer: 'mila',
        k: 'Eis in der Hosentasche? Das probieren wir lieber erst aus. Komm mit in die Werkstatt!' },
      { bild: ['labor', [['mila', 40, 'froh'], ['ben', 620, 'froh', 'hoch', 1]], [['uhr', 235, 215, 1.4], ['saege', 335, 215, 1.4], ['rucksack', 435, 215, 1.4], ['lupe', 535, 215, 1.4]], 'Vier Testmaschinen'],
        k: 'Die beiden haben vier Maschinen gebaut. Sie prüfen: Hält es lange? Kann man es teilen? Kann man es gut tragen? Ist es selten?', plus: 'Fachleute sagen dazu: haltbar, teilbar, transportabel und knapp.' }
    ],
    raetsel: {
      k: [
        ['Warum ist Eis kein gutes Geld?', ['Es schmilzt.', 'Es schmeckt nicht.', 'Es ist zu bunt.'], 'Genau. Geld muss lange halten.'],
        ['Warum ist Sand kein gutes Geld?', ['Weil er überall herumliegt.', 'Weil er gelb ist.', 'Weil er schmilzt.'], 'Richtig. Wenn jeder sich einfach viel davon holen kann, ist es nichts Besonderes.'],
        ['Warum kann man mit einer Kuh schlecht ein Brötchen bezahlen?', ['Man kann sie nicht teilen.', 'Sie mag keine Brötchen.', 'Sie ist zu schnell.'], 'Stimmt. Wechselgeld gibt es bei einer Kuh nicht!']
      ],
      g: [
        ['Was bedeutet es, wenn Geld „knapp“ ist?', ['Man kann nicht einfach beliebig viel davon machen.', 'Man hat gerade keins dabei.', 'Es ist sehr klein.'], 'Genau. Knapp heißt: Es gibt nur begrenzt viel davon.'],
        ['Warum wurde Gold in vielen Ländern zu Geld?', ['Es rostet nicht, lässt sich teilen und ist selten.', 'Es ist das härteste Metall.', 'Es wächst nach.'], 'Richtig. Gold ist sogar ziemlich weich. Gerade deshalb kann man es gut in Münzen teilen.'],
        ['Ein Geldschein besteht aus einfachem Papier. Welche Eigenschaft muss der Staat deshalb besonders schützen?', ['Dass ihn niemand fälschen und beliebig nachdrucken kann', 'Dass er gut riecht', 'Dass er schwer ist'], 'Ja. Darum haben Scheine Wasserzeichen, Hologramme und fühlbaren Druck.']
      ]
    },
    fragen: ['Was wird in deiner Schule wie Geld getauscht? Sticker? Karten? Kekse?', 'Welche Eigenschaft von Geld findest du am wichtigsten?'],
    mach: 'Sucht zu Hause fünf Dinge und macht den Geld-Test mit ihnen: Knopf, Nudel, Blatt, Eiswürfel, Löffel. Was gewinnt?'
  },
  {
    ort: 'Zeithöhle', titel: 'Reise durch die Geldzeit', kurz: 'Womit haben Menschen früher bezahlt?', spielname: 'Zeitpfad', gast: 'jonte',
    seiten: [
      { bild: ['hoehle', [['mila', 210, 'staunt'], ['jonte', 540, 'froh', 'hoch', 1]], [], 'Mila und Opa Jonte in einer Höhle'], wer: 'jonte',
        k: 'Willkommen in der Zeithöhle! An den Wänden siehst du, womit Menschen früher bezahlt haben.' },
      { bild: ['hoehle', [['ben', 560, 'staunt', 'hoch', 1]], [['stein', 210, 130, 3.600]], 'Ben staunt über einen riesigen Stein'],
        k: 'Auf der Insel Yap im Pazifik gab es sogar Geld aus Stein. Die größten Steine waren höher als ein Erwachsener!', plus: 'Man ließ sie einfach liegen. Alle im Dorf merkten sich, wem welcher Stein gehört.' },
      { bild: ['hoehle', [['jonte', 330, 'traurig', 'hoch']], [['schein', 90, 280, 1.300, 1], ['gold', 200, 300, 1.200, 1], ['muschel', 560, 290, 1.300, 1], ['handy', 670, 270, 1.300, 1]], 'Opa Jonte hat die Bilder durcheinandergebracht'], wer: 'jonte',
        k: 'Oh nein! Jetzt sind mir alle Bilder heruntergefallen. Hilfst du mir, sie zu ordnen? Das Älteste kommt zuerst.' }
    ],
    raetsel: {
      k: [
        ['Was war zuerst da?', ['Muscheln als Geld', 'Geldscheine', 'Bezahlen mit dem Handy'], 'Richtig. Mit Kaurimuscheln haben Menschen schon vor über 3.000 Jahren bezahlt.'],
        ['Wo wurden die ersten Geldscheine benutzt?', ['In China', 'Auf dem Mond', 'In Hamburg'], 'Ja, in China. Das ist ungefähr 1.000 Jahre her.'],
        ['Welches Geld war viel zu schwer für die Hosentasche?', ['Die Steine auf der Insel Yap', 'Münzen', 'Muscheln'], 'Genau, manche wogen so viel wie ein Elefant!']
      ],
      g: [
        ['Was war früher anders an Geldscheinen?', ['Viele konnte man bei der Bank gegen Gold tauschen.', 'Sie waren aus Stein.', 'Sie galten nur einen Tag.'], 'Stimmt. Das nennt man Goldstandard. Seit 1971 ist der US-Dollar nicht mehr an Gold gebunden, andere Währungen sind es auch nicht mehr.'],
        ['Seit wann gibt es den Euro als Bargeld?', ['Seit 2002', 'Seit 1950', 'Seit 2015'], 'Richtig, seit dem 1. Januar 2002. Frag mal deine Eltern nach der D-Mark oder dem Schilling!'],
        ['Was ist an Bitcoin neu?', ['Es gibt keine Bank und keinen Staat, der es herausgibt.', 'Es ist aus Metall.', 'Es ist das erste Geld der Welt.'], 'Genau. Bitcoin gibt es seit 2009. Viele Computer verwalten es gemeinsam. Mehr dazu erfährst du im Leuchtturm.']
      ]
    },
    fragen: ['Womit haben deine Großeltern als Kinder bezahlt?', 'Wie bezahlen Menschen wohl in 100 Jahren?'],
    mach: 'Fragt Oma, Opa oder ältere Nachbarn: Habt ihr noch alte Münzen oder Scheine? Was konnte man sich dafür kaufen?'
  },
  {
    ort: 'Marktplatz', titel: 'Der Muschelregen', kurz: 'Warum wird das Brot teurer?', spielname: 'Marktmaschine', gast: 'ada',
    seiten: [
      { bild: ['strand', [['ben', 330, 'staunt', 'hoch']], [['muschel', 90, 290, 1.200, 1], ['muschel', 180, 320, 1, 1], ['muschel', 250, 290, 0.900, 1], ['muschel', 520, 300, 1.200, 1], ['muschel', 610, 325, 1, 1], ['muschel', 690, 290, 1.200, 1]], 'Ben findet nach einem Sturm viele Muscheln'], wer: 'ben',
        k: 'Der Sturm hat Tausende Muscheln an den Strand gespült! Jetzt sind wir alle reich!' },
      { bild: ['markt', [['mila', 90, 'froh', 'hoch'], ['lin', 250, 'froh', 'hoch'], ['ben', 410, 'froh', 'hoch'], ['ada', 590, 'staunt', '', 1]], [], 'Alle laufen mit Muscheln zum Marktstand'],
        k: 'Alle laufen zum Markt. Jeder hat jetzt doppelt so viele Muscheln. Und alle wollen Brot!' },
      { bild: ['markt', [['ada', 330, 'denkt']], [['brot', 80, 180, 1.300], ['brot', 160, 180, 1.300], ['brot', 600, 180, 1.300]], 'Ada hat nicht mehr Brot als gestern'], wer: 'ada',
        k: 'Aber ich habe doch nur so viele Brote wie gestern! Wem soll ich sie geben?', plus: 'Manche bieten mir schon mehr Muscheln, damit sie noch eines bekommen.' }
    ],
    raetsel: {
      k: [
        ['Es gibt viel mehr Muscheln, aber gleich viele Brote. Was passiert mit dem Preis?', ['Brot wird teurer.', 'Brot wird billiger.', 'Brot wird grün.'], 'Genau. Mehr Geld macht nicht mehr Brot.'],
        ['Ada backt doppelt so viele Brote. Was passiert mit dem Preis?', ['Er sinkt.', 'Er steigt.', 'Brot kostet nie mehr etwas.'], 'Richtig. Wenn es mehr von etwas gibt, wird es oft billiger.'],
        ['Frau Wolle hat Muscheln gespart. Was passiert, wenn alles teurer wird?', ['Sie bekommt weniger dafür.', 'Ihre Muscheln werden mehr.', 'Nichts.'], 'Stimmt. Es liegen gleich viele Muscheln im Glas, aber sie reichen für weniger Brote.']
      ],
      g: [
        ['Wie heißt es, wenn die Preise insgesamt immer weiter steigen?', ['Inflation', 'Gravitation', 'Tradition'], 'Richtig. Bei Inflation bekommst du für gleich viel Geld immer weniger.'],
        ['Die Preise steigen jedes Jahr um 2 Prozent. Wie lange dauert es ungefähr, bis alles doppelt so viel kostet?', ['35 Jahre', '2 Jahre', '100 Jahre'], 'Genau, 35 Jahre. 2 Prozent im Jahr ist übrigens das Ziel der Europäischen Zentralbank.'],
        ['Preise können auch ohne neues Geld steigen. Wann zum Beispiel?', ['Wenn eine Ernte ausfällt und es weniger Getreide gibt', 'Wenn die Sonne scheint', 'Wenn niemand etwas kaufen will'], 'Ja! In echt haben Preise viele Gründe: Geldmenge, Ernten, Energie und wie viel alle kaufen wollen.'],
        ['Wer hat beim Muschelregen den größten Vorteil?', ['Wer die neuen Muscheln als Erster ausgibt', 'Wer als Letzter zum Markt kommt', 'Wer am meisten gespart hat'], 'Gut überlegt! Am Anfang gelten noch die alten Preise. Später ist alles teurer.']
      ]
    },
    fragen: ['Was kostet heute eine Kugel Eis? Was hat sie gekostet, als deine Eltern klein waren?', 'Was würde passieren, wenn morgen jeder eine Million Euro bekäme?'],
    mach: 'Preis-Detektive: Fragt ältere Menschen, was früher ein Brötchen, ein Eis oder ein Kinobesuch gekostet hat. Schreibt den heutigen Preis daneben.'
  },
  {
    ort: 'Leuchtturm', titel: 'Das Inselbuch', kurz: 'Wer passt auf die Liste auf?', spielname: 'Buchdetektive', gast: 'klunker',
    seiten: [
      { bild: ['turm', [['mila', 130, 'traurig'], ['klunker', 330, 'frech', 'zeigt']], [['muschel', 60, 320, 0.900, 1], ['muschel', 110, 330, 0.900, 1], ['buch', 560, 250, 1.500, 1]], 'Käpt’n Klunker mit einem Buch am Leuchtturm'], wer: 'klunker',
        k: 'Muscheln schleppen ist doch anstrengend! Ich schreibe einfach in mein Buch, wem wie viele gehören. Vertraut mir!' },
      { bild: ['turm', [['klunker', 260, 'frech', 'hoch']], [['buch', 90, 240, 1.800, 1], ['stern', 480, 120, 0.800], ['stern', 60, 170, 0.700]], 'Nachts schreibt Klunker heimlich in das Buch'],
        k: 'Doch nachts schreibt Käpt’n Klunker heimlich hinter seinen Namen eine Null dazu. Aus 10 Muscheln werden 100!' },
      { bild: ['turm', [['ben', 60, 'froh', 'hoch'], ['mila', 210, 'froh', 'hoch'], ['lin', 360, 'froh', 'hoch']], [['buch', 109, 42, 1, 1], ['buch', 259, 42, 1, 1], ['buch', 409, 42, 1, 1]], 'Alle haben jetzt das gleiche Buch'], wer: 'mila',
        k: 'Ich habe eine Idee! Jeder bekommt das gleiche Buch. Dann merken wir sofort, wenn einer schummelt.', plus: 'So ähnlich funktioniert Bitcoin: Viele Computer auf der ganzen Welt haben dieselbe Liste und prüfen sich gegenseitig.' }
    ],
    raetsel: {
      k: [
        ['Warum ist es gut, wenn alle das gleiche Buch haben?', ['Dann fällt Schummeln auf.', 'Dann ist es schwerer.', 'Dann muss keiner lesen können.'], 'Genau! Einer kann schummeln, aber alle anderen merken es.'],
        ['Was ist Bitcoin?', ['Geld, das es nur auf Computern gibt', 'Eine Münze aus Gold', 'Ein Spiel'], 'Richtig. Anfassen kann man es nicht. Viele Computer passen gemeinsam auf die Liste auf.'],
        ['Wer schreibt auf, wie viel Geld auf einem Bankkonto ist?', ['Die Bank', 'Die Post', 'Der Leuchtturm'], 'Stimmt. Bei einem Konto führt die Bank die Liste.']
      ],
      g: [
        ['Was ist der größte Unterschied zwischen einem Bankkonto und Bitcoin?', ['Beim Konto führt die Bank die Liste, bei Bitcoin führen sie viele gemeinsam.', 'Bitcoin ist immer mehr wert.', 'Ein Konto gibt es nur für Erwachsene.'], 'Genau. Beides hat Vorteile: Die Bank kann dir helfen, wenn etwas schiefgeht. Bei Bitcoin musst du niemandem vertrauen, aber auch selbst gut aufpassen.'],
        ['Wie viele Bitcoin wird es höchstens geben?', ['21 Millionen', '1.000', 'Unendlich viele'], 'Richtig. Diese Grenze steht in der Software, die alle benutzen.'],
        ['Warum ist das Zahlenschloss wichtig?', ['Schummeln wird teuer, weil man alle Schlösser neu knacken müsste.', 'Es macht die Liste bunt.', 'Damit niemand die Liste lesen kann.'], 'Stark! Lesen darf bei Bitcoin jeder. Aber nachträglich etwas ändern ist fast unmöglich.'],
        ['Jemand schreibt dir: „Schick mir einen Bitcoin, dann bekommst du zwei zurück!“ Was ist das?', ['Ein Betrug', 'Ein tolles Angebot', 'Ein Gewinnspiel der Schule'], 'Ganz genau. Niemand verschenkt Geld auf diese Weise. Löschen und einem Erwachsenen zeigen!']
      ]
    },
    fragen: ['Wem würdest du dein Sparschwein anvertrauen? Warum gerade dieser Person?', 'Was ist dir lieber: Jemand passt für dich auf oder du passt selbst auf?'],
    mach: 'Spielt Inselbuch! Jeder schreibt die gleiche Liste auf: Wer hat wie viele Knöpfe? Einer ändert heimlich eine Zahl. Lest alle Listen laut vor. Wer hat geschummelt?'
  },
  {
    ort: 'Baumhaus', titel: 'Das Wunschglas', kurz: 'Sofort oder später?', spielname: 'Sparabenteuer', gast: 'lin',
    seiten: [
      { bild: ['baumhaus', [['ben', 60, 'froh', 'hoch'], ['lin', 270, 'froh']], [['drachen', 390, 40, 1.800]], 'Ben träumt von einem Drachen'], wer: 'ben',
        k: 'Ich wünsche mir so sehr einen Flugdrachen! Aber der kostet 18 Muscheln. Ich habe keine einzige.' },
      { bild: ['baumhaus', [['ben', 60, 'denkt'], ['lin', 280, 'froh', 'zeigt']], [['glas', 430, 270, 1.600, 1]], 'Lin zeigt Ben ein leeres Glas'], wer: 'lin',
        k: 'Nimm mein leeres Glas! Jede Woche kommt etwas hinein. Dann siehst du, wie dein Wunsch wächst.' },
      { bild: ['baumhaus', [['ben', 60, 'staunt'], ['lin', 270, 'denkt']], [['eis', 410, 190, 1.600]], 'Ein Eis lockt'],
        k: 'Aber halt! Da kommt schon der Eisverkäufer. Was brauchst du wirklich? Und was wünschst du dir?' }
    ],
    raetsel: {
      k: [
        ['Was brauchst du jeden Tag?', ['Wasser', 'Sticker', 'Ein neues Spiel'], 'Genau. Ohne Wasser geht es nicht.'],
        ['Was hilft beim Sparen?', ['Ein Ziel, auf das du dich freust', 'Alles sofort ausgeben', 'Das Glas verstecken und vergessen'], 'Richtig. Mit einem Ziel fällt das Warten leichter.'],
        ['Ist es schlimm, sich mal ein Eis zu kaufen?', ['Nein, dann dauert das Sparen nur ein bisschen länger.', 'Ja, das ist verboten.', 'Ja, dann ist alles verloren.'], 'Stimmt. Du entscheidest! Beides ist in Ordnung.']
      ],
      g: [
        ['Du bekommst 5 Euro in der Woche und willst etwas für 40 Euro. Wie lange sparst du, wenn du alles behältst?', ['8 Wochen', '5 Wochen', '40 Wochen'], '40 geteilt durch 5 ist 8. Und wenn du jede Woche 1 Euro ausgibst, sind es 10 Wochen.'],
        ['Was bedeutet es, selbst für sein Geld verantwortlich zu sein?', ['Selbst entscheiden und auch die Folgen tragen', 'Nie etwas ausgeben', 'Immer das Teuerste kaufen'], 'Genau. Dazu gehört auch, mal eine falsche Entscheidung zu treffen und daraus zu lernen.'],
        ['In der Werbung steht: „Nur noch heute!“ Was ist klug?', ['Eine Nacht darüber schlafen', 'Schnell kaufen', 'Geld von einem Freund leihen'], 'Kluger Trick! Oft ist der Wunsch am nächsten Tag schon kleiner.']
      ]
    },
    fragen: ['Wofür hast du schon einmal lange gespart? Wie hat sich das angefühlt?', 'Was würdest du nie verkaufen, egal für wie viel Geld?'],
    mach: 'Nehmt drei Gläser und beschriftet sie: Ausgeben, Sparen, Schenken. Verteilt das nächste Taschengeld auf die Gläser. Klebt an das Sparglas ein Bild von deinem Wunsch.'
  }
];

/* Entdeckung 1: hat, braucht. Kette von den Äpfeln zum Haken */
var TAUSCH = {
  k: [['ada', 'brot', 'apfel'], ['wolle', 'muetze', 'fisch'], ['ben', 'haken', 'muetze'], ['jonte', 'fisch', 'brot']],
  g: [['wolle', 'muetze', 'seil'], ['ben', 'haken', 'muetze'], ['ada', 'brot', 'apfel'], ['tarik', 'seil', 'fisch'], ['lin', 'topf', 'brot'], ['jonte', 'fisch', 'topf']]
};
var DING = { apfel: 'Äpfel', brot: 'Brot', fisch: 'Fisch', muetze: 'Mütze', haken: 'Angelhaken', seil: 'Seil', topf: 'Topf', muschel: 'Muscheln' };
/* Name mit Artikel im Akkusativ */
var EIN = { apfel: 'Äpfel', brot: 'ein Brot', fisch: 'einen Fisch', muetze: 'eine Mütze', haken: 'den Angelhaken', seil: 'ein Seil', topf: 'einen Topf' };

/* Entdeckung 2: hält, teilbar, tragbar, selten */
var TESTS = [['uhr', 'Hält es lange?', 'Hält'], ['saege', 'Kann man es teilen?', 'Teilen'], ['rucksack', 'Kann man es gut tragen?', 'Tragen'], ['lupe', 'Ist es selten?', 'Selten']];
var STOFF = [
  { b: 'eis', n: 'Eis', r: [0, 1, 0, 0], w: ['Nach zehn Minuten ist nur noch eine Pfütze da.', 'Teilen klappt, wenn du schnell bist.', 'Das tropft durch die ganze Hosentasche.', 'Eis kann man jeden Tag neu machen.'] },
  { b: 'sand', n: 'Sand', r: [1, 1, 0, 0], w: ['Sand bleibt Sand, auch nach 100 Jahren.', 'Teilen ist kinderleicht.', 'Eine Handvoll ist nichts wert. Du bräuchtest Säcke!', 'Der ganze Strand ist voll davon.'] },
  { b: 'kuh', n: 'Kuh', r: [0, 0, 0, 1], w: ['Sie lebt viele Jahre, aber sie frisst jeden Tag und wird alt.', 'Eine halbe Kuh? Lieber nicht!', 'In den Rucksack passt sie nicht.', 'Auf der Insel gibt es nur drei Kühe.'] },
  { b: 'muschel', n: 'Muschel', r: [1, 0, 1, 1], w: ['Sie geht so leicht nicht kaputt.', 'Zerbrochen ist sie nichts mehr wert.', 'Sie passt in jede Tasche.', 'Streifenmuscheln findet man hier nur selten. Noch!'] },
  { b: 'stein', n: 'Felsbrocken', r: [1, 0, 0, 0], w: ['Der liegt morgen auch noch da.', 'Jedes Stück wird anders groß.', 'Uff! Viel zu schwer.', 'Felsen gibt es hier überall.'] },
  { b: 'gold', n: 'Goldmünze', r: [1, 1, 1, 1], w: ['Gold rostet nicht.', 'Man kann es schmelzen und kleine Münzen daraus machen.', 'Sie ist klein und passt in die Tasche.', 'Gold ist schwer zu finden.'] },
  { b: 'apfel', n: 'Apfel', r: [0, 1, 1, 0], w: ['Nach ein paar Wochen wird er faul.', 'Teilen geht, aber dann wird er schnell braun.', 'Ein Apfel passt in die Tasche.', 'An jedem Baum wachsen neue.'] },
  { b: 'schein', n: 'Geldschein', r: [1, 0, 1, 0], nurG: 1, w: ['Er hält ein paar Jahre und wird dann ausgetauscht.', 'Zerreißen hilft nicht. Dafür gibt es kleinere Scheine.', 'Er ist ganz leicht.', 'Das Papier ist nicht selten. Eine Zentralbank bestimmt, wie viele Scheine es gibt.'] }
];

/* Entdeckung 3 */
var ZEIT = {
  k: [
    ['muschel', 'Vor über 3.000 Jahren', 'Kauri\u00ADmuscheln', 'In China und später in vielen anderen Ländern bezahlte man mit kleinen Muscheln.'],
    ['gold', 'Vor etwa 2.600 Jahren', 'Die ersten Münzen', 'Sie kamen aus Lydien. Das liegt in der heutigen Türkei.'],
    ['schein', 'Vor etwa 1.000 Jahren', 'Geldscheine', 'In China waren die vielen Münzen zu schwer. Papier war viel leichter.'],
    ['karte', 'Vor gut 70 Jahren', 'Bezahlkarten', 'Mit einer Karte muss man kein Geld mehr mitnehmen.'],
    ['handy', 'Heute', 'Bezahlen mit dem Handy', 'Piep und fertig. Das Geld sieht man gar nicht mehr.']
  ],
  g: [
    ['muschel', 'Vor über 3.000 Jahren', 'Kauri\u00ADmuscheln', 'In China und später in vielen anderen Ländern bezahlte man mit kleinen Muscheln.'],
    ['gold', 'Um 600 vor Christus', 'Die ersten Münzen', 'Sie kamen aus Lydien in der heutigen Türkei. Ein Stempel zeigte: Das Gewicht stimmt.'],
    ['schein', 'Vor etwa 1.000 Jahren', 'Geldscheine in China', 'Händler lagerten ihre schweren Münzen ein und bezahlten mit den Quittungen.'],
    ['barren', '19. Jahrhundert', 'Der Goldstandard', 'Viele Länder versprachen: Für deinen Schein bekommst du eine feste Menge Gold.'],
    ['karte', 'Um 1950', 'Die ersten Kreditkarten', 'Angeblich hatte ein Geschäftsmann in New York im Restaurant sein Geld vergessen.'],
    ['goldweg', '1971', 'Das Ende der Goldbindung', 'Der US-Dollar ist nicht mehr mit Gold gedeckt. Seitdem beruht Geld auf Vertrauen in Staat und Zentralbank.'],
    ['euro', '2002', 'Der Euro kommt', 'Zwölf Länder tauschten ihr altes Bargeld gegen Euro.'],
    ['bitcoin', '2009', 'Bitcoin startet', 'Geld im Internet ohne Bank und ohne Staat. Wer es erfunden hat, weiß man bis heute nicht.']
  ]
};

/* Entdeckung 5: Bücher */
var BUCHRUNDEN = {
  k: [
    { l: [['Mila', 12], ['Ben', 8], ['Klunker', 10]], f: [2, 100] },
    { l: [['Ada', 25], ['Jonte', 14], ['Lin', 9]], f: [1, 41] },
    { l: [['Mila', 31], ['Wolle', 18], ['Ben', 22], ['Ada', 16]], f: [3, 19] }
  ],
  g: [
    { l: [['Mila', 48], ['Ben', 35], ['Klunker', 27]], f: [2, 72] },
    { l: [['Ada', 126], ['Jonte', 214], ['Lin', 189], ['Wolle', 153]], f: [1, 241] },
    { l: [['Mila', 1068], ['Tarik', 996], ['Klunker', 1386], ['Lin', 1175]], f: [2, 1836] }
  ]
};
var DREI = [
  ['Ich kann es in der Hand halten.', 'schein', 0, 'Münzen und Scheine kannst du anfassen.'],
  ['Die Bank schreibt auf, wie viel mir gehört.', 'buch', 1, 'Bei einem Konto führt die Bank die Liste.'],
  ['Viele Computer führen gemeinsam die gleiche Liste.', 'handy', 2, 'Genau wie die vielen Inselbücher.'],
  ['Wenn ich mein Passwort vergesse, hilft mir jemand.', 'schloss', 1, 'Die Bank kann dir ein neues geben.'],
  ['Es funktioniert auch bei Stromausfall.', 'sonne', 0, 'Mit Bargeld kannst du immer bezahlen.'],
  ['Wenn der geheime Schlüssel weg ist, ist das Geld weg.', 'schloss', 2, 'Bei Bitcoin bist du selbst verantwortlich. Niemand kann einen neuen Schlüssel ausstellen.'],
  ['Der Wert kann an einem Tag stark steigen oder fallen.', 'uhr', 2, 'Der Preis von Bitcoin schwankt viel stärker als der Wert von Euro.'],
  ['Es wird höchstens 21 Millionen Stück geben.', 'bitcoin', 2, 'Diese Grenze steht in der Software von Bitcoin.']
];

/* Entdeckung 6 */
var BRAUCH = [
  ['Wasser', 'wasser', [0], 'Ohne Wasser können wir nicht leben.'],
  ['Eis', 'eis', [1], 'Lecker, aber es geht auch ohne.'],
  ['Eine warme Jacke im Winter', 'jacke', [0], 'Sonst frierst du.'],
  ['Sticker', 'sticker', [1], 'Macht Spaß, ist aber ein Wunsch.'],
  ['Ein Zuhause', 'haus', [0], 'Jeder Mensch braucht einen Ort zum Schlafen und Ausruhen.'],
  ['Ein Fahrrad', 'rad', [0, 1], 'Das kommt darauf an! Fährst du damit zur Schule? Oder hättest du nur gern ein neues?'],
  ['Eine Spielkonsole', 'konsole', [1], 'Ein großer Wunsch! Dafür kann man sparen.'],
  ['Einen Schulranzen', 'ranzen', [0, 1], 'Einen Ranzen brauchst du. Aber muss es der teuerste sein?']
];
/* Bild, Name, Preis, Akkusativ, Ben am Ende */
var WUNSCH = [
  ['ball', 'Ball', 10, 'den Ball', 'Mein Ball! Wer spielt mit?'],
  ['drachen', 'Flugdrachen', 18, 'den Drachen', 'Mein Drachen! Selbst gespart und selbst gekauft!'],
  ['zelt', 'Zelt', 30, 'das Zelt', 'Mein Zelt! Heute schlafe ich unter den Sternen!']
];
/* Bild, Text, Betrag, Knopf ja, Knopf nein, danach ja, danach nein. Betrag > 0 = geschenkt */
var EREIGNIS = [
  ['eis', 'Der Eisverkäufer klingelt. Ein Eis kostet 2 Muscheln.', -2, 'Eis kaufen', 'Weiter sparen', 'Mmh, lecker! Das Eis hat 2 Muscheln gekostet.', 'Ben schaut dem Eiswagen nach und spart weiter.'],
  ['wolle', 'Ben hat Frau Wolle beim Tragen geholfen. Sie schenkt ihm 2 Muscheln.', 2, 'Danke!', '', 'Zwei Muscheln extra wandern ins Glas.'],
  ['sticker', 'Im Laden gibt es Glitzersticker für 1 Muschel.', -1, 'Sticker kaufen', 'Weiter sparen', 'Glitzer! Die Sticker haben 1 Muschel gekostet.', 'Keine Sticker heute. Ben denkt an seinen großen Wunsch.'],
  ['krebs', 'Eine ruhige Woche am Strand. Nichts passiert.', 0],
  ['mila', 'Mila hat Geburtstag. Ein kleines Geschenk kostet 3 Muscheln. Ben kann ihr auch etwas basteln.', -3, 'Geschenk kaufen', 'Etwas basteln', 'Mila freut sich riesig. Das Geschenk hat 3 Muscheln gekostet.', 'Ben bastelt eine Kette aus Treibholz. Mila trägt sie jeden Tag.'],
  ['jonte', 'Ben hat mit Opa Jonte das Boot geputzt. Dafür gibt es 3 Muscheln.', 3, 'Gern geschehen!', '', 'Selbst verdient! Drei Muscheln wandern ins Glas.'],
  ['ball', 'Auf dem Schild steht: Nur heute! Wackelball für 3 Muscheln.', -3, 'Ball kaufen', 'Eine Nacht darüber schlafen', 'Er wackelt wirklich lustig. Das hat 3 Muscheln gekostet.', 'Am nächsten Morgen steht das Schild immer noch da.']
];

var WOERTER = [
  ['Tauschen', 'Du gibst etwas und bekommst etwas anderes dafür.', 'k'],
  ['Geld', 'Etwas, das alle annehmen, wenn du etwas kaufen willst.', 'k'],
  ['Preis', 'So viel Geld musst du für etwas bezahlen.', 'k'],
  ['Sparen', 'Geld nicht sofort ausgeben, sondern für später aufheben.', 'k'],
  ['Selten', 'Davon gibt es nur wenig.', 'k'],
  ['Bank', 'Hier können Menschen ihr Geld aufbewahren lassen. Die Bank verleiht auch Geld.', 'k'],
  ['Konto', 'Eine Liste bei der Bank. Darauf steht, wie viel Geld dir gehört.', 'k'],
  ['Bitcoin', 'Geld, das es nur auf Computern gibt. Viele Computer passen gemeinsam darauf auf.', 'k'],
  ['Inflation', 'Die Preise steigen insgesamt. Für gleich viel Geld bekommst du weniger.', 'g'],
  ['Zentralbank', 'Die Bank der Banken. In Europa ist das die Europäische Zentralbank. Sie gibt den Euro heraus.', 'g'],
  ['Zinsen', 'Wer sich Geld leiht, zahlt etwas mehr zurück. Dieses Mehr heißt Zinsen.', 'g'],
  ['Kredit', 'Geliehenes Geld, das man später mit Zinsen zurückzahlt.', 'g'],
  ['Blockchain', 'Die gemeinsame Liste von Bitcoin. Jede Seite heißt Block und hängt fest an der Seite davor.', 'g'],
  ['Mining', 'Computer suchen eine passende Zahl, so wie du beim Zahlenschloss. Wer sie findet, darf die nächste Seite anhängen und bekommt neue Bitcoin.', 'g']
];

