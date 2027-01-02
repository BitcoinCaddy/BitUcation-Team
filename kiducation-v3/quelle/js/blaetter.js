var BLATTSTIL = '.b{width:186mm;min-height:258mm;margin:0 auto;display:flex;flex-direction:column;color:#12303A;font-size:12.500pt;line-height:1.35}.b *{box-sizing:border-box}.b p{font-size:12.500pt;margin:0 0 2mm}' +
  '.b .kopf{display:flex;align-items:flex-end;gap:5mm;border-bottom:1.200mm solid #1C8C94;padding-bottom:2mm;margin-bottom:4mm}.b .kopf svg{flex:0 0 auto}.b .kopf h1{font-size:24pt;line-height:1.1;margin:0 0 2mm;font-weight:700}.b .kopf p{margin:0;font-size:11pt}' +
  '.b h2{font-size:14.500pt;line-height:1.25;margin:5mm 0 2.500mm;font-weight:700;display:flex;gap:2.500mm;align-items:center}.b h2 i{flex:0 0 8mm;height:8mm;border-radius:50%;background:#FFE27A;font-style:normal;text-align:center;line-height:8mm}' +
  '.b .kasten{border:.700mm solid #1C8C94;border-radius:4mm}.b .zeile{border-bottom:.350mm solid #7D9298;height:9.500mm}.b .voll{flex:1 1 auto}.b .fuss{margin-top:auto;padding-top:2mm;border-top:.350mm solid #B9C7CB;font-size:9pt;color:#4A626A;display:flex;justify-content:space-between}' +
  '.b .marke{display:flex;align-items:center;gap:3mm}.b .marke svg{height:6.500mm;width:auto;color:#0d0d0d}.b .fuss{align-items:center}.b .paare{display:flex;justify-content:space-between;padding:0 6mm}.b .paare>div{display:grid;gap:2.500mm}.b .person{display:flex;align-items:center;gap:3mm;height:23mm;width:72mm}.b .person>div{flex:1}.b .person svg{flex:0 0 auto}.b .person b{display:block}.b .punkt{width:4mm;height:4mm;border-radius:50%;background:#12303A}' +
  '.b .muenzen{display:flex;justify-content:space-around}.b .muenzen div{text-align:center;font-size:10.500pt}.b .muenzen i{display:block;width:56mm;height:56mm;margin-bottom:1mm;border:.900mm solid #D99A00;border-radius:50%}' +
  '.b table{width:100%;border-collapse:collapse}.b th,.b td{border:.350mm solid #7D9298;height:13.500mm;padding:1mm 2mm;text-align:center;font-weight:600}.b th{background:#E9F3F3;height:9mm;font-size:11pt}.b td:first-child,.b th:first-child{text-align:left}.b td svg{vertical-align:middle;margin-right:2mm}' +
  '.b .bilder{display:flex;justify-content:space-between}.b .bilder div{width:33mm;text-align:center;font-weight:600;font-size:11pt}.b .bilder svg{display:block;margin:0 auto 1mm}.b .bilder div{display:flex;flex-direction:column}.b .bilder span{margin-top:auto!important;display:block;width:13mm;height:13mm;border:.700mm solid #12303A;border-radius:50%;margin:2mm auto 0}' +
  '.b .spalte{display:flex;flex-direction:column}.b .zwei{display:grid;grid-template-columns:1fr 1fr;gap:5mm}.b .buecher{display:grid;grid-template-columns:repeat(5,1fr);gap:3mm}.b .buch{border:.700mm solid #CD550F;border-left-width:2.500mm;border-radius:1mm 3mm 3mm 1mm;padding:2mm 2.500mm}.b .buch b{font-size:9.500pt;color:#5C4A3C}.b .buch span{display:flex;justify-content:space-between;font-weight:600;font-size:12pt;border-bottom:.200mm solid #D9C9AE}' +
  '.b .rechnung{display:grid;gap:2.500mm}.b .rechnung div{display:flex;align-items:center;gap:3mm;font-weight:600;border:.350mm solid #B9C7CB;border-radius:3mm;padding:2mm 4mm}.b .rechnung u{margin-left:auto;text-decoration:none;white-space:nowrap}' +
  '.b .kreise{display:grid;grid-template-columns:repeat(6,1fr);gap:2.200mm;padding:3mm 5mm 5mm}.b .kreise i{display:block;aspect-ratio:1;border:.600mm solid #CD550F;border-radius:50%}.b .glas{width:112mm;margin:0 auto;border:1.100mm solid #5BB3D0;border-radius:6mm 6mm 12mm 12mm}.b .deckel{width:82mm;height:10mm;margin:0 auto;border-radius:3mm;background:#ED7807}' +
  '.b .loesung{break-inside:avoid;margin-bottom:3.500mm}.b .loesung h2{margin:0 0 1mm}.b .loesung p{margin:0 0 1mm 10.500mm;font-size:11.500pt}';
function blattKopf(titel, wer) {
  return '<div class="kopf"><svg viewBox="0 0 100 172" height="82">' + figurInhalt(wer, 'froh', 'hoch') + '</svg><div style="flex:1"><h1>' + titel + '</h1><p>Name: ______________________________&nbsp;&nbsp; Datum: ______________</p></div></div>';
}
function blattAufgabe(n, text) { return '<h2><i>' + n + '</i><span>' + text + '</span></h2>'; }
function blattZeilen(n) { var s = '', i; for (i = 0; i < n; i++) { s += '<div class="zeile"></div>'; } return s; }
var BLATT = [
  function () {
    function p(wer, wort, ding, links) { var t = '<div><b>' + WER[wer].name + '</b>' + wort + ' ' + (links ? EIN[ding].replace('den Angelhaken', 'einen Haken') : EIN[ding]) + '</div>', f = '<svg viewBox="0 0 100 172" height="76">' + figurInhalt(wer, 'froh') + '</svg>'; return '<div class="person">' + (links ? f + icRoh(ding, 34) + t + '<span class="punkt"></span>' : '<span class="punkt"></span>' + f + icRoh(ding, 34) + t) + '</div>'; }
    return blattAufgabe(1, 'Wer kann wem helfen? Verbinde die Punkte mit einem Strich.') +
      '<div class="paare"><div>' + p('tarik', 'sucht', 'fisch', 1) + p('lin', 'sucht', 'brot', 1) + p('ben', 'sucht', 'muetze', 1) + p('klunker', 'sucht', 'apfel', 1) + '</div><div>' + p('ada', 'hat', 'brot') + p('mila', 'hat', 'apfel') + p('jonte', 'hat', 'fisch') + p('wolle', 'hat', 'muetze') + '</div></div>' +
      blattAufgabe(2, 'Erfinde dein eigenes Inselgeld und male es.') + '<div class="muenzen"><div><i></i>Vorderseite</div><div><i></i>Rückseite</div></div>' +
      blattAufgabe(3, 'Warum würden alle dein Geld annehmen?') + blattZeilen(3);
  },
  function () {
    function z(ding, name) { return '<tr><td>' + (ding ? icRoh(ding, 30) + name : '') + '</td><td></td><td></td><td></td><td></td><td></td></tr>'; }
    return blattAufgabe(1, 'Mach den Geld-Test! Setz einen Haken, wenn es stimmt. Jeder Haken ist ein Punkt.') +
      '<table><tr><th style="width:52mm">Was?</th><th>hält lange</th><th>lässt sich teilen</th><th>leicht zu tragen</th><th>selten</th><th>Punkte</th></tr>' + z('eis', 'Eis') + z('sand', 'Sand') + z('gold', 'Goldmünze') + z('stein', 'Felsbrocken') + z() + z() + z() + '</table>' +
      '<p style="margin-top:2.500mm">In die leeren Zeilen kommen drei Dinge aus deinem Zimmer.</p>' +
      blattAufgabe(2, 'Male den Gewinner mit einer Krone.') + '<div class="kasten voll"></div>' + blattAufgabe(3, 'Was würde passieren, wenn alle mit Sand bezahlen?') + blattZeilen(2);
  },
  function () {
    function d(b, t) { return '<div>' + icRoh(b, 78) + t + '<span></span></div>'; }
    return blattAufgabe(1, 'Was kam zuerst? Schreib die Zahlen 1 bis 5 in die Kreise. Das Älteste bekommt die 1.') +
      '<div class="bilder">' + d('handy', 'Bezahlen mit dem Handy') + d('gold', 'Die ersten Münzen') + d('karte', 'Bezahlkarten') + d('muschel', 'Kaurimuscheln') + d('schein', 'Geldscheine') + '</div>' +
      '<div class="zwei voll" style="margin-top:3mm"><div class="spalte">' + blattAufgabe(2, 'Womit haben deine Großeltern bezahlt? Frag sie und male es.') + '<div class="kasten voll"></div></div><div class="spalte">' + blattAufgabe(3, 'Womit bezahlen Menschen wohl in 100 Jahren?') + '<div class="kasten voll"></div></div></div>' +
      blattAufgabe(4, 'Welches Geld hättest du am liebsten benutzt? Warum?') + blattZeilen(2);
  },
  function () {
    function z(t) { return '<tr><td>' + t + '</td><td></td><td></td><td></td></tr>'; }
    function m(mu, br) { return '<div>' + icRoh('muschel', 32) + mu + ' Muscheln ' + icRoh('brot', 32) + br + ' Brote <u>Ein Brot kostet ______ Muscheln.</u></div>'; }
    return blattAufgabe(1, 'Werde Preis-Detektiv! Frag jemanden, der viel älter ist als du.') +
      '<table><tr><th style="width:46mm">Was?</th><th>Preis heute</th><th>Preis früher</th><th>Wer hat es mir erzählt?</th></tr>' + z('Ein Brötchen') + z('Eine Kugel Eis') + z('Eine Kinokarte') + z('Eine Fahrkarte') + z('') + z('') + '</table>' +
      blattAufgabe(2, 'Auf dem Inselmarkt werden alle Muscheln für Brot ausgegeben. Rechne den Preis aus.') + '<div class="rechnung">' + m(20, 10) + m(40, 10) + m(40, 20) + '</div>' +
      blattAufgabe(3, 'Was ist passiert, als mehr Muscheln da waren? Und als mehr Brot da war?') + blattZeilen(4);
  },
  function () {
    var l = [['Mila', 24], ['Ben', 17], ['Lin', 31], ['Tarik', 9]], s = '', i;
    for (i = 0; i < 5; i++) { s += '<div class="buch"><b>Buch ' + (i + 1) + '</b>' + l.map(function (z, j) { return '<span><em style="font-style:normal">' + z[0] + '</em>' + (i === 3 && j === 1 ? 71 : z[1]) + '</span>'; }).join('') + '</div>'; }
    return blattAufgabe(1, 'In einem Buch hat jemand geschummelt. Finde den Fehler und kreise ihn ein.') + '<div class="buecher">' + s + '</div>' +
      '<p style="margin-top:3mm">Woran hast du erkannt, welches Buch falsch ist?</p>' + blattZeilen(1) +
      blattAufgabe(2, 'Verteilt Knöpfe oder Nudeln und schreibt eine Liste: Wem gehört wie viel?') +
      '<div class="zwei"><table><tr><th>Name</th><th style="width:30mm">Knöpfe</th></tr>' + new Array(6).join('<tr><td></td><td></td></tr>') + '</table><div class="kasten" style="padding:4mm"><p><b>So geht das Spiel</b></p><p>Jeder schreibt die gleiche Liste auf einen eigenen Zettel.</p><p>Alle schließen die Augen. Einer ändert heimlich eine Zahl auf seinem Zettel.</p><p>Lest eure Listen laut vor. Wer hat geschummelt?</p></div></div>' +
      blattAufgabe(3, 'Wem würdest du dein Sparschwein anvertrauen? Warum?') + blattZeilen(3);
  },
  function () {
    var k = '', i; for (i = 0; i < 30; i++) { k += '<i></i>'; }
    return '<div class="zwei"><div>' + blattAufgabe(1, 'Male deinen großen Wunsch.') + '<div class="kasten" style="height:56mm"></div></div><div>' + blattAufgabe(2, 'Rechne aus, wie lange du sparst.') +
      '<p>Mein Wunsch kostet: ____________</p><p style="margin-top:5mm">Jede Woche spare ich: ____________</p><p style="margin-top:5mm">So viele Wochen dauert es: ________</p><p style="margin-top:4mm;font-size:11pt">Tipp: Teile den Preis durch das, was du jede Woche sparst.</p></div></div>' +
      blattAufgabe(3, 'Dein Sparglas: Male für jede Woche, in der du gespart hast, einen Kreis aus.') + '<div class="deckel"></div><div class="glas"><div class="kreise">' + k + '</div></div>' +
      '<p style="margin-top:3mm;text-align:center;font-size:11pt">Kreise, die du nicht brauchst, streichst du vorher durch.</p>';
  }
];
function blattFuss(n) { return '<div class="fuss"><span class="marke">' + LOGO_KID + 'Geld verstehen für kleine Entdecker</span><span>' + n + '</span></div>'; }
function blatt(i) { return '<div class="b">' + blattKopf(E[i].titel, E[i].gast) + BLATT[i]() + blattFuss('Blatt ' + (i + 1) + ' von ' + BLATT.length) + '</div>'; }
/* je Blatt: Lösung und Tipp für Erwachsene */
var LOESUNG = [
  ['Tarik und Opa Jonte (Fisch), Lin und Ada (Brot), Ben und Frau Wolle (Mütze), Käpt’n Klunker und Mila (Äpfel).', 'Und was ist, wenn Käpt’n Klunker nichts hat, was Mila gebrauchen kann? Genau da hilft Geld.'],
  ['Eis: 1 Punkt. Sand: 2 Punkte. Goldmünze: 4 Punkte. Felsbrocken: 1 Punkt.', 'Über manche Antworten lässt sich streiten. Das ist gewollt, die Begründung zählt.'],
  ['1 Kaurimuscheln, 2 Münzen, 3 Geldscheine, 4 Bezahlkarten, 5 Handy.', 'Vieles gab es lange nebeneinander. Bargeld und Handy benutzen wir ja auch heute beide.'],
  ['2 Muscheln, 4 Muscheln, 2 Muscheln.', 'Mehr Muscheln: Brot wird teurer. Mehr Brot: Es wird wieder billiger. In echt haben Preise noch viele andere Gründe, zum Beispiel Ernten, Energie und Löhne.'],
  ['Buch 4 ist falsch. Bei Ben steht 71 statt 17.', 'Vier Bücher sagen dasselbe, eines weicht ab. Bei Bitcoin zählt nicht die Mehrheit der Bücher, sondern die Liste, in der am meisten Rechenarbeit steckt.'],
  ['Beispiel: Der Wunsch kostet 24 Euro, gespart werden 3 Euro in der Woche. Das dauert 8 Wochen.', 'Hängt das Blatt an den Kühlschrank. Sichtbarer Fortschritt hilft mehr als jede Ermahnung.']
];
/* Lösungen für ein Gebiet: ins 0 Muschelinsel, 1 Papageieninsel, 2 Schildkröteninsel, 3 Sternenwelt */
function blattLoesungen(ins) {
  return '<div class="b"><div class="kopf"><svg viewBox="0 0 64 64" height="62">' + BILD[INSELN[ins].tier] + '</svg><div><h1>Lösungen und Tipps</h1><p>Für Erwachsene, Blatt ' + (ins * 6 + 1) + ' bis ' + (ins * 6 + 6) + '</p></div></div>' + LOESUNG.slice(ins * 6, ins * 6 + 6).map(function (t, i) { return '<div class="loesung">' + blattAufgabe(ins * 6 + i + 1, E[ins * 6 + i].titel) + '<p>' + t[0] + '</p><p>' + t[1] + '</p></div>'; }).join('') + blattFuss('Mehr auf bitucation.com/kiducation') + '</div>';
}

BLATTSTIL += '.b .kasten.voll{margin-bottom:2.500mm!important}.b .bilder.vier div{width:42mm;font-size:11pt}.b .bilder.vier+.vier{margin-top:3mm}.b .linie{display:flex;align-items:flex-end;gap:2mm;margin:0 0 5mm;font-weight:600}.b .linie i{flex:1;border-bottom:.350mm solid #7D9298;height:6mm}' +
  '.b .scheiben{position:relative;height:135mm;margin-top:1mm}.b .scheiben svg{position:absolute}.b .scheiben div{position:absolute;right:0;top:0;width:66mm;font-size:11pt}.b .geheim{display:flex;gap:7mm;margin:1mm 0 3mm}.b .geheim div{display:flex;gap:1.200mm}.b .geheim span{display:grid;width:9mm;text-align:center;font-size:16pt;font-weight:700}.b .geheim span::before{content:"";height:9mm;border:.400mm solid #7D9298;border-radius:1.500mm 1.500mm 0 0;background:#FFF9E0}.b .geheim em{font-style:normal;border:.400mm solid #7D9298;border-top:0;border-radius:0 0 1.500mm 1.500mm;color:#136A70;line-height:9mm}' +
  '.b .linien{display:grid;gap:3mm}.b .linien>div{display:flex;align-items:center;gap:6mm;min-height:15mm}.b .linien b{flex:0 0 62mm;padding:2.500mm 3mm;border-radius:3mm;border:.700mm solid #D9412F;color:#A8321F;text-align:center;font-size:13pt;line-height:1.2}.b .linien b small{display:block;font-size:8pt;font-weight:500;color:#12303A}.b .linien u{flex:1}.b .linien p{flex:0 0 78mm;margin:0;padding:2mm 3mm;border:.350mm solid #B9C7CB;border-radius:3mm}.b .linien u{text-decoration:none;display:flex;justify-content:space-between}' +
  '.b .scheine{display:flex;justify-content:space-between}.b .scheine div{width:90mm;text-align:center;font-weight:600;font-size:11pt}.b .scheine svg{display:block;width:90mm;height:45mm;margin-bottom:1mm}.b .felder{display:grid;grid-template-columns:repeat(11,1fr);gap:1.500mm}.b .felder div{height:17mm;border:.500mm solid #1C8C94;border-radius:2mm;text-align:center;font-weight:700;font-size:12pt;padding-top:1mm}.b .felder small{display:block;font-size:7.500pt;font-weight:500;color:#4A626A;margin-bottom:1.500mm}' +
  '.b .flach td{height:9.500mm}.b .vertrag{border:1mm solid #C9A163;border-radius:4mm;background:#FFFBF3;padding:5mm 6mm 2mm}.b .kreuz{display:grid;gap:2.500mm}.b .kreuz div{display:grid;grid-template-columns:1fr 25mm 29mm;align-items:center;gap:3mm;border:.350mm solid #B9C7CB;border-radius:3mm;padding:2mm 4mm;font-weight:600}.b .kreuz span{font-size:10.500pt;font-weight:500}.b .kreuz span::before{content:"";display:inline-block;width:5mm;height:5mm;border:.500mm solid #12303A;border-radius:1mm;margin-right:2mm;vertical-align:-1mm}';
function blattLinie(t, rest) { return '<div class="linie">' + t + '<i></i>' + (rest || '') + '</div>'; }
BLATT.push(
  function () {
    function r(v, p, k) { return '<div>' + icRoh('becher', 32) + v + ' Becher für je ' + p + ' Muscheln verkauft. Die Äpfel haben ' + k + ' gekostet. <u>Es bleiben: ______</u></div>'; }
    return '<div class="zwei"><div>' + blattAufgabe(1, 'Plane deinen eigenen Stand!') + '<p style="margin-top:4mm"></p>' + blattLinie('Ich verkaufe:') + blattLinie('Dafür brauche ich:') + blattLinie('') + blattLinie('Das kostet mich:') + blattLinie('So viel verlange ich:') + '</div><div>' + blattAufgabe(2, 'Male das Schild für deinen Stand.') + '<div class="kasten" style="height:56mm"></div></div></div>' +
      blattAufgabe(3, 'Rechne wie Mila: Was bleibt übrig?') + '<div class="rechnung">' + r(8, 2, 6) + r(5, 3, 5) + r(4, 2, 10) + '</div>' +
      blattAufgabe(4, 'Dein Kassenbuch: Trag ein, wie dein Stand gelaufen ist.') +
      '<table><tr><th style="width:40mm">Tag und Wetter</th><th>verkauft</th><th>eingenommen</th><th>ausgegeben</th><th>Gewinn</th></tr>' + new Array(5).join('<tr><td></td><td></td><td></td><td></td><td></td></tr>') + '</table>';
  },
  function () {
    var mitte = '<circle r="3" fill="none" stroke="#12303A" stroke-width="1.500"/><path d="M-7 0h14M0-7v14" stroke="#12303A" stroke-width="1"/>',
      aussen = '<svg style="left:0;top:0;width:110mm;height:110mm" viewBox="-154 -154 308 308">' + scheibeAussen().replace('#FFE27A', '#FFF6C9') + '<circle r="112" fill="#fff" stroke="#D99A00" stroke-width="1" stroke-dasharray="5 5"/><text y="60" text-anchor="middle" font-size="13" font-weight="600" fill="#4A626A">große Scheibe</text>' + mitte + '</svg>',
      innen = '<svg style="right:0;bottom:0;width:82.500mm;height:82.500mm" viewBox="-115.500 -115.500 231 231">' + scheibeInnen().replace('<circle r="77" fill="#1C8C94"/>', '<circle r="77" fill="#E9F3F3"/>') + '<g transform="translate(-38 -66) scale(1.150)">' + BILD.papagei + '</g>' + mitte + '</svg>';
    function wort(w) { return '<div>' + w.split('').map(function (c) { return '<span><em>' + c + '</em></span>'; }).join('') + '</div>'; }
    return blattAufgabe(1, 'Bau dir eine Geheimscheibe!') +
      '<div class="scheiben">' + aussen + innen + '<div><p>Schneide beide Scheiben aus.</p><p>Leg die kleine auf die große. Stich in der Mitte eine Musterklammer durch.</p><p>Fertig! Jetzt kannst du drehen.</p></div></div>' +
      blattAufgabe(2, 'Stell die Scheibe so ein, dass unter dem A ein D steht. Was steht hier?') + '<div class="geheim">' + ['GX', 'ELVW', 'NOXJ'].map(wort).join('') + '</div>' +
      blattAufgabe(3, 'Schreib jemandem eine Geheimbotschaft. Den Schlüssel flüsterst du ihm ins Ohr.') + blattZeilen(2);
  },
  function () {
    function z(schild, klein, text) { return '<div><b>' + schild + (klein ? '<small>' + klein + '</small>' : '') + '</b><u><span class="punkt"></span><span class="punkt"></span></u><p>' + text + '</p></div>'; }
    return blattAufgabe(1, 'Welcher Trick steckt dahinter? Verbinde die Punkte mit einem Strich.') + '<div class="linien">' +
      z('Nur noch heute!', '', 'Geschenkt ist es nicht. Du musst erst etwas anderes kaufen.') + z('Statt 50 nur 10!', '', 'Jemand bekommt Geld dafür, dass er es lobt.') + z('Gratis!', 'beim Kauf von 5 Packungen', 'Du sollst dich beeilen und nicht nachdenken.') + z('Popstar Polly liebt es!', '', 'Du sollst denken, dass du viel sparst.') + '</div>' +
      blattAufgabe(2, 'Geh auf Werbe-Jagd: im Laden, am Bildschirm oder auf dem Schulweg.') +
      '<table><tr><th style="width:52mm">Wo hast du sie gesehen?</th><th>Wofür wird geworben?</th><th>Welcher Trick?</th></tr>' + new Array(5).join('<tr><td></td><td></td><td></td></tr>') + '</table>' +
      blattAufgabe(3, 'Mach Werbung für etwas, das du wirklich magst. Aber ganz ehrlich und ohne Tricks!') + '<div class="kasten voll"></div>';
  },
  function () {
    function d(b, t) { return '<div>' + icRoh(b, 62) + t + '<span></span></div>'; }
    function z(n, h) { return '<tr><td>' + n + '</td><td>' + h + '</td><td></td><td></td></tr>'; }
    return blattAufgabe(1, 'Was bezahlen alle zusammen? Mal den Kreis grün aus. Was bezahlt jeder selbst? Mal ihn gelb aus.') +
      '<div class="bilder vier">' + d('feuerwehr', 'Feuerwehr') + d('eis', 'Kugel Eis') + d('laterne', 'Straßenlaterne') + d('ball', 'Dein Ball') + '</div><div class="bilder vier">' + d('schule', 'Schule') + d('handy', 'Dein Handy') + d('rutsche', 'Rutsche im Park') + d('strasse', 'Straße') + '</div>' +
      blattAufgabe(2, 'Die Insel braucht eine neue Sitzbank. Sie kostet 12 Muscheln. Wer soll wie viel bezahlen?') +
      '<table class="flach"><tr><th style="width:52mm">Wer?</th><th>hat</th><th>bezahlt</th><th>behält</th></tr>' + z('Käpt’n Klunker', 20) + z('Ada', 10) + z('Mila', 6) + z('Ben', 4) + '<tr><td>Zusammen</td><td>40</td><td>12</td><td>28</td></tr></table>' +
      '<div class="zwei voll" style="margin-top:2mm"><div class="spalte">' + blattAufgabe(3, 'Warum ist das gerecht?') + blattZeilen(4) + '</div><div class="spalte">' + blattAufgabe(4, 'Was fehlt bei euch, das allen gehören sollte? Male es.') + '<div class="kasten voll"></div></div></div>';
  },
  function () {
    var o = { farbe: 5, muster: 0, wert: 5, name: 'Papageientaler', motiv: 'papagei', nr: 4711, rillen: 1 }, echt = geldschein(o), falsch;
    o.name = 'Papagaientaler'; o.nr = 4117;
    falsch = geldschein(o).replace('translate(122 42) scale(1.180)', 'translate(198 42) scale(-1.180 1.180)').replace(/>5<\/text>(?![\s\S]*>5<\/text>)/, '>6</text>').replace(/M305 \d+h9/g, '');
    return blattAufgabe(1, 'Der rechte Schein ist falsch. Finde fünf Fehler und kreise sie ein!') + '<div class="scheine"><div>' + echt + 'Echt</div><div>' + falsch + 'Falsch</div></div>' +
      blattAufgabe(2, 'Entwirf deinen eigenen Geldschein.') + '<div class="kasten voll" style="margin:0 6mm"></div>' +
      blattAufgabe(3, 'Woran merkt man, dass dein Schein echt ist? Denk dir drei Geheimzeichen aus.') + blattZeilen(3) +
      blattAufgabe(4, 'Was passiert, wenn jeder so viel Geld druckt, wie er will?') + blattZeilen(2);
  },
  function () {
    var f = '', i; for (i = 0; i < 11; i++) { f += '<div><small>' + (i ? 'Woche ' + i : 'Anfang') + '</small>' + (i < 3 ? Math.pow(2, i) : '') + '</div>'; }
    function k(t) { return '<div>' + t + '<span>eher ja</span><span>eher nein</span></div>'; }
    return blattAufgabe(1, 'Klunkers Schulden: Jede Woche verdoppelt sich die Zahl. Rechne weiter!') + '<div class="felder">' + f + '</div>' +
      blattAufgabe(2, 'Etwas verleihen ohne Streit: Macht einen Vertrag!') + '<div class="vertrag">' + blattLinie('Ich heiße') + blattLinie('und leihe mir von') + blattLinie('dieses Ding:') + blattLinie('Ich gebe es zurück am') + blattLinie('Als Dankeschön gibt es dazu') + blattLinie('Wenn es kaputtgeht, dann') + '<div class="zwei">' + blattLinie('Unterschrift') + blattLinie('Unterschrift') + '</div></div>' +
      blattAufgabe(3, 'Würdest du dir dafür Geld leihen? Kreuze an.') + '<div class="kreuz">' + k('Eine Saftpresse für deinen Saftstand') + k('Süßigkeiten, weil dein Taschengeld schon weg ist') + k('Ein Handy, weil alle anderen es haben') + '</div>' +
      blattAufgabe(4, 'Wie hast du dich entschieden? Was war dir wichtig?') + blattZeilen(1);
  }
);
LOESUNG.push(
  ['10 Muscheln, 10 Muscheln und einmal 2 Muscheln Verlust.', 'Lasst euer Kind die Zutaten für den eigenen Stand wirklich mitbezahlen. Erst dann wird aus Einnahmen und Gewinn ein Unterschied.'],
  ['DU BIST KLUG', 'Die Geheimscheibe ist ein Spielzeug und leicht zu knacken. Für echte Passwörter gilt: lang, überall ein anderes und niemandem verraten.'],
  ['Nur noch heute: beeilen. Statt 50 nur 10: viel sparen. Gratis: erst etwas anderes kaufen. Popstar Polly: bekommt Geld fürs Loben.', 'Bleibt im Laden bei einem Schild stehen und fragt: Was will das von uns? Das geht auch bei euren eigenen Einkäufen.'],
  ['Alle zusammen: Feuerwehr, Straßenlaterne, Schule, Rutsche im Park, Straße. Jeder selbst: Eis, Ball, Handy.', 'Bei der Sitzbank gibt es keine einzige richtige Lösung. Zwei Beispiele: Alle zahlen 3. Oder Klunker 6, Ada 3, Mila 2 und Ben 1. Wichtig ist die Begründung.'],
  ['Falsch sind die Zahl unten rechts, die Nummer, der Name (mit a statt e), die Rillen am rechten Rand fehlen und der Papagei schaut in die andere Richtung.', 'Prüft danach zusammen einen echten Euro-Schein: fühlen, gegen das Licht halten, kippen.'],
  ['8, 16, 32, 64, 128, 256, 512, 1.024.', 'Bei Aufgabe 3 zählt die Begründung. Faustregel: Leihen kann sich lohnen, wenn etwas später mehr einbringt, als es kostet. Sicher ist das nie.']
);

