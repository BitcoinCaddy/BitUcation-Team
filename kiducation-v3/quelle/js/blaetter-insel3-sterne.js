/* ---------- Arbeitsblätter 13 bis 24: Schildkröteninsel und Sternenwelt ----------
   Aufbau wie in blaetter.js: BLATT[i] liefert den Inhalt von Blatt i + 1, LOESUNG[i] die Lösung und einen Tipp für Erwachsene.
   Jedes Blatt muss auf eine A4-Seite passen. */
BLATTSTIL += '.b .paar{display:grid;gap:2mm}.b .paar>div{display:flex;align-items:center;gap:6mm}.b .paar b{flex:0 0 64mm;padding:2mm 3mm;border:.600mm solid #1C8C94;border-radius:3mm;line-height:1.25}.b .paar u{flex:1;display:flex;justify-content:space-between;text-decoration:none}.b .paar p{flex:0 0 78mm;margin:0;padding:2mm 3mm;border:.350mm solid #B9C7CB;border-radius:3mm;line-height:1.25}' +
  '.b .paar.kurz{gap:1.200mm}.b .paar.kurz b,.b .paar.kurz p{flex-basis:52mm;padding:1mm 3mm}.b .kette{display:flex;align-items:center;justify-content:center;gap:4mm;margin:1mm 0 2.500mm;font-weight:600}.b .kette>span{display:flex;align-items:center;gap:2mm;padding:2mm 4mm;border:.350mm solid #B9C7CB;border-radius:3mm}' +
  '.b .stationen{display:flex;align-items:center;justify-content:space-between}.b .stationen>div{display:flex;flex-direction:column;align-items:center;justify-content:center;width:31mm;height:27mm;border:.600mm solid #1C8C94;border-radius:3mm;font-weight:600;font-size:11pt}' +
  '.b .beet{display:grid;grid-template-columns:repeat(6,1fr);gap:2.500mm}.b .beet i{height:23mm;border:.700mm dashed #8A5A3C;border-radius:3mm;background:#FBF3E6}.b .regel{padding:3.500mm 4.500mm;border:.350mm solid #C9A163;border-radius:4mm;background:#FFFBF3}.b .regel p{margin:0 0 1.500mm;font-size:11.500pt}.b .regel p:last-child{margin:0}.b .regel p b{display:inline-block;min-width:6mm}' +
  '.b .fuenf{display:flex;gap:1.500mm;justify-content:center}.b .fuenf i{width:6mm;height:6mm;border:.500mm solid #ED7807;border-radius:50%}.b .reihe4 th,.b .reihe4 td{padding:1mm;text-align:center;font-size:11pt}.b .reihe4 th:first-child,.b .reihe4 td:first-child{width:36mm;padding-left:2mm;text-align:left}' +
  '.b .sieben{grid-template-columns:repeat(7,1fr)}.b .pakete{display:flex;gap:3mm;justify-content:space-between}.b .pakete>div{flex:1;border:.350mm solid #B9C7CB;border-radius:3mm;padding:2mm;text-align:center;font-weight:600;font-size:11pt}.b .pakete span{display:flex;flex-wrap:wrap;gap:1mm;justify-content:center;align-content:center;height:13mm;margin:1mm auto}.b .pakete i{width:5.500mm;height:5.500mm;border:.400mm solid #8A5A3C;border-radius:.800mm;background:#F3D9A8}' +
  '.b .netzbild{width:100%;height:auto;display:block}.b .netzname{text-align:center;font-weight:600;font-size:11pt;margin:0 0 1mm!important}';
function blattPaare(liste, klasse) { return '<div class="paar' + (klasse ? ' ' + klasse : '') + '">' + liste.map(function (z) { return '<div><b>' + z[0] + '</b><u><span class="punkt"></span><span class="punkt"></span></u><p>' + z[1] + '</p></div>'; }).join('') + '</div>'; }
function blattKreuze(links, rechts, breite, liste) { return '<div class="kreuz">' + liste.map(function (t) { return '<div style="grid-template-columns:1fr ' + breite + '">' + t + '<span>' + links + '</span><span>' + rechts + '</span></div>'; }).join('') + '</div>'; }
function blattTabelle(koepfe, zeilen, klasse) { return '<table' + (klasse ? ' class="' + klasse + '"' : '') + '><tr>' + koepfe.map(function (k) { return '<th' + (Array.isArray(k) ? ' style="width:' + k[1] + 'mm">' + k[0] : '>' + k) + '</th>'; }).join('') + '</tr>' + zeilen.map(function (z) { return '<tr>' + z.map(function (t) { return '<td>' + t + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
function blattPfeil() { return '<svg viewBox="0 0 30 20" width="32" height="21"><path d="M3 10h22M17 3l8 7-8 7" fill="none" stroke="#1C8C94" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
var LUFT = '<div style="height:4mm"></div>';
function leere(n) { var a = []; while (n--) { a.push(''); } return a; }
/* Netz aus Punkten [x, y, Name] und Strahlen [a, b, Zahl], kaputt: Nummer des Satelliten mit dem X */
function blattNetz(b, h, punkte, strahlen, kaputt, r) {
  return '<svg class="netzbild" viewBox="0 0 ' + b + ' ' + h + '">' + strahlen.map(function (s) {
    var p = punkte[s[0]], q = punkte[s[1]], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    return '<path d="M' + p[0] + ' ' + p[1] + 'L' + q[0] + ' ' + q[1] + '" stroke="#1C8C94" stroke-width="' + (s[2] ? 7 : 3) + '" stroke-linecap="round"/>' + (s[2] ? '<circle cx="' + mx + '" cy="' + my + '" r="13" fill="#FFF6C9" stroke="#1C8C94" stroke-width="2"/><text x="' + mx + '" y="' + (my + 6) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#12303A">' + s[2] + '</text>' : '');
  }).join('') + punkte.map(function (p, i) {
    return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="#fff" stroke="#12303A" stroke-width="2.500"/>' + (i === kaputt ? '<path d="M' + (p[0] - 10) + ' ' + (p[1] - 10) + 'l20 20m0-20l-20 20" stroke="#D9412F" stroke-width="6" stroke-linecap="round"/>' : p[2] ? '<text x="' + p[0] + '" y="' + (p[1] + 6) + '" text-anchor="middle" font-size="' + (p[2].length > 2 ? 15 : 18) + '" font-weight="700" fill="#12303A">' + p[2] + '</text>' : '<g transform="translate(' + (p[0] - r * 0.7) + ' ' + (p[1] - r * 0.7) + ') scale(' + (r * 1.4 / 64) + ')">' + BILD.satellit + '</g>');
  }).join('') + '</svg>';
}
BLATT.push(
  /* 13 Wechselstube */
  function () {
    function m(n) { return '<div>' + icRoh('muschel', 32) + n + ' Muscheln sind <u>______ Perlen</u></div>'; }
    function p(n) { return '<div>' + icRoh('perle', 32) + n + ' Perlen sind <u>______ Muscheln</u></div>'; }
    return blattAufgabe(1, 'Für 2 Muscheln gibt es 1 Perle. Rechne um!') + '<div class="zwei"><div class="rechnung">' + m(6) + m(10) + m(18) + '</div><div class="rechnung">' + p(4) + p(7) + p(15) + '</div></div>' +
      blattAufgabe(2, 'Ein anderer Tag, ein anderer Kurs: Eine Perle kostet 3 Muscheln. Zurück nimmt Sami sie nur für 2. Du wechselst hin und gleich wieder zurück.') +
      '<div class="kette"><span>' + icRoh('muschel', 30) + '12 Muscheln</span>' + blattPfeil() + '<span>' + icRoh('perle', 30) + '______ Perlen</span>' + blattPfeil() + '<span>' + icRoh('muschel', 30) + '______ Muscheln</span></div>' + blattLinie('So viele Muscheln hat mich das Wechseln gekostet:') +
      blattAufgabe(3, 'Womit bezahlt man hier? Verbinde die Punkte mit einem Strich.') + blattPaare([['Schweiz', 'Euro'], ['USA', 'Yen'], ['Japan', 'Franken'], ['Großbritannien', 'Dollar'], ['Spanien', 'Pfund']], 'kurz') +
      blattAufgabe(4, 'Erfinde eine eigene Insel mit eigenem Geld und male sie.') + '<div class="zwei voll"><div style="padding-top:2mm">' + blattLinie('Meine Insel heißt') + blattLinie('Mein Geld heißt') + blattLinie('Ein Eis kostet dort') + '</div><div class="spalte"><div class="kasten voll"></div></div></div>';
  },
  /* 14 Werkhof */
  function () {
    var f = '<div class="fuenf">' + new Array(6).join('<i></i>') + '</div>';
    function leer1() { return '<div></div>'; }
    return blattAufgabe(1, 'Die kleine Fabrik: Baut neun Papierflieger oder belegt neun Brote. Erst jeder für sich, dann teilt ihr euch die Handgriffe auf.') +
      blattTabelle([['', 40], 'So lange hat es gedauert', 'So viele sind gut geworden', 'So viel Spaß hat es gemacht'], [['Jeder für sich', '', '', f], ['Mit Arbeitsteilung', '', '', f]]) +
      '<p style="margin-top:2.500mm;font-size:11pt">Male für den Spaß einen bis fünf Kreise aus.</p>' +
      blattAufgabe(2, 'Vom Korn zum Brot: Wer hat unterwegs geholfen? Schreib oder male drei Leute dazu.') +
      '<div class="stationen"><div>' + icRoh('samen', 52) + 'Korn</div>' + blattPfeil() + leer1() + blattPfeil() + leer1() + blattPfeil() + leer1() + blattPfeil() + '<div>' + icRoh('brot', 52) + 'Brot</div></div>' +
      blattAufgabe(3, 'Auch zu Hause gibt es viel Arbeit. Wer macht was bei euch?') +
      blattTabelle([['Arbeit', 58], 'Wer macht das?', ['Gibt es Geld dafür?', 46]], [['Essen kochen', '', ''], ['Wäsche waschen', '', ''], ['Müll rausbringen', '', ''], leere(3), leere(3)], 'flach') +
      blattAufgabe(4, 'Was kannst du besonders gut? Und wobei freust du dich über Hilfe?') + blattZeilen(2) + LUFT;
  },
  /* 15 Bank */
  function () {
    return blattAufgabe(1, 'Zehn Kinder bringen je 10 Perlen zur Bank. Frau Taler behält 30 im Tresor und verleiht den Rest.') +
      '<div class="rechnung"><div>' + icRoh('perle', 32) + 'So viele Perlen haben die Kinder gebracht: <u>______</u></div><div>' + icRoh('ofen', 32) + 'So viele Perlen hat Frau Taler verliehen: <u>______</u></div><div>' + icRoh('tresor', 32) + 'So viele Kinder können heute alles zurückholen: <u>______</u></div></div>' +
      blattAufgabe(2, 'Dein Kontobuch: Wie viel Geld ist nach jeder Zeile auf dem Konto?') +
      blattTabelle([['Was ist passiert?', 66], 'kommt dazu', 'geht weg', 'auf dem Konto'], [['Anfang', '', '', '20'], ['Taschengeld', '10', '', ''], ['Buch gekauft', '', '8', ''], ['Flohmarkt', '15', '', ''], ['Zinsen von der Bank', '1', '', '']], 'flach') +
      blattAufgabe(3, 'Jetzt bist du die Bank! Wem würdest du 20 Perlen leihen?') +
      blattKreuze('eher ja', 'eher nein', '25mm 29mm', ['Noa braucht neues Werkzeug. Bisher hat Noa immer alles zurückgezahlt.', 'Klunker will ein goldenes Fernrohr. Er schuldet schon drei anderen Geld.', 'Ada möchte einen zweiten Ofen. Dann kann sie mehr Brot verkaufen.']) +
      blattAufgabe(4, 'Worauf hast du dabei geachtet?') + blattZeilen(1) + '<div style="height:2.500mm"></div>';
  },
  /* 16 Garten */
  function () {
    function w(n, t) { return '<p><b>' + n + '</b> ' + t + '</p>'; }
    return blattAufgabe(1, 'Plane dein Beet: Male in jedes Feld eine Melone, eine Karotte, eine Erdbeere oder einen Kaktus.') + '<div class="beet">' + new Array(13).join('<i></i>') + '</div>' +
      blattAufgabe(2, 'Würfle für jedes Jahr das Wetter. Wie viele Pflanzen überleben? Im nächsten Jahr wächst alles wieder nach.') +
      '<div class="zwei"><div class="regel">' + w('1', 'Hitze! Alle Melonen vertrocknen.') + w('2', 'Dauerregen! Alle Kakteen verfaulen.') + w('3', 'Schnecken! Alle Karotten sind weg.') + '</div><div class="regel">' + w('4', 'Vögel! Alle Erdbeeren sind weg.') + w('5', 'Tolles Wetter! Alles wächst.') + w('6', 'Tolles Wetter! Alles wächst.') + '</div></div>' +
      '<div style="height:3mm"></div>' + blattTabelle(['', 'Jahr 1', 'Jahr 2', 'Jahr 3', 'Jahr 4', 'Jahr 5', 'Jahr 6', 'Zusammen'], [['Gewürfelt', '', '', '', '', '', '', ''], ['Mein Beet', '', '', '', '', '', '', ''], ['Ben hat zwölf Melonen', '', '', '', '', '', '', '']], 'reihe4') +
      blattAufgabe(3, 'Wer hatte das schlimmste Jahr, du oder Ben? Woran lag das?') + blattZeilen(2) +
      blattAufgabe(4, 'Wo hast du sonst noch gern einen Plan B?') + blattZeilen(1) + LUFT;
  },
  /* 17 Sturmwarte */
  function () {
    return blattAufgabe(1, 'Spielt den Würfel-Sturm! Ihr braucht einen Würfel und für jeden zehn Knöpfe.') +
      '<div class="zwei"><div class="regel"><p style="font-weight:700">Erst ohne Topf</p><p>Jeder würfelt fünfmal. Bei einer 1 kommt der Sturm. Er kostet dich 6 Knöpfe.</p></div><div class="regel"><p style="font-weight:700">Dann mit Topf</p><p>Vor jedem Wurf legt jeder einen Knopf in den Topf. Die Stürme bezahlt jetzt der Topf.</p></div></div>' +
      '<div style="height:3mm"></div>' + blattTabelle([['Name', 60], 'Knöpfe am Ende ohne Topf', 'Knöpfe am Ende mit Topf'], [leere(3), leere(3), leere(3)], 'flach') +
      blattAufgabe(2, 'Zehn Häuser zahlen im Jahr je 3 Perlen in den Sturmtopf. Ein neues Dach kostet 12 Perlen.') +
      '<div class="rechnung"><div>' + icRoh('topf', 32) + 'So viel ist nach einem Jahr im Topf: <u>______ Perlen</u></div><div>' + icRoh('dach', 32) + 'Dafür gibt es so viele neue Dächer: <u>______ Dächer</u></div><div>' + icRoh('perle', 32) + 'So viel bleibt dann noch übrig: <u>______ Perlen</u></div></div>' +
      blattAufgabe(3, 'Versicherung oder Sparschwein? Wer sollte das bezahlen?') +
      blattKreuze('Versicherung', 'Sparschwein', '34mm 34mm', ['Euer Haus brennt ab.', 'Dein Bleistift bricht durch.', 'Du zerkratzt mit dem Rad aus Versehen ein teures Auto.', 'Dein Eis fällt in den Sand.']) + LUFT;
  },
  /* 18 Münzturm */
  function () {
    function z(b, t, a, n) { return [icRoh(b, 26) + t, a, n]; }
    return '<div class="zwei"><div>' + blattAufgabe(1, 'Ist der Korb teurer geworden? Rechne zusammen!') +
      blattTabelle([['Was?', 36], 'letztes Jahr', 'dieses Jahr'], [z('brot', 'Brot', '8', '9'), z('apfel', 'Äpfel', '10', '9'), z('buch', 'Buch', '12', '13'), z('eis', 'Eis', '5', '6'), z('schuh', 'Schuhe', '15', '15'), ['Zusammen', '', '']], 'flach') + '</div><div>' + blattAufgabe(2, 'Was ist passiert?') +
      '<div style="padding-top:2mm">' + blattLinie('Teurer geworden sind') + blattLinie('') + blattLinie('Billiger geworden ist') + '<p style="font-weight:600;margin:0">Der ganze Korb kostet jetzt</p>' + blattLinie('', 'Muscheln mehr.') + blattLinie('Für Profis: Das sind', 'Prozent.') + '</div></div></div>' +
      blattAufgabe(3, 'Was macht Ota mit dem Hebel? Verbinde die Punkte mit einem Strich.') +
      blattPaare([['Alles wird viel zu schnell teurer.', 'Leihen wird billiger. Dann kaufen die Leute wieder mehr.'], ['Kaum jemand kauft noch etwas.', 'Hebel nicht anfassen und gut aufpassen.'], ['Die Preise steigen nur ein ganz kleines bisschen.', 'Leihen wird teurer. Dann kaufen die Leute weniger.']]) +
      blattAufgabe(4, 'Werde Preis-Wächter! Such dir drei Dinge aus und schau jeden Monat nach, was sie kosten.') +
      blattTabelle([['Was?', 52], 'heute', 'nach 1 Monat', 'nach 2 Monaten', 'nach 3 Monaten'], [leere(5), leere(5), leere(5), ['Zusammen', '', '', '', '']], 'flach') + LUFT;
  },
  /* 19 Funkstation */
  function () {
    var rund = [[150, 95], [40, 38], [150, 22], [260, 38], [260, 152], [150, 168], [40, 152]], stern = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6]], ring = [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 1], [0, 1], [0, 3], [0, 5]];
    var frei = [[40, 40], [190, 26], [345, 52], [500, 28], [580, 118], [420, 134], [255, 122], [95, 134]];
    return blattAufgabe(1, 'Der Satellit mit dem X ist kaputt. Streiche alle Strahlen durch, die zu ihm führen. Welche Satelliten sind noch miteinander verbunden? Male sie bunt an.') +
      '<div class="zwei"><div>' + blattNetz(300, 190, rund, stern, 0, 19) + '<p class="netzname">Netz mit einem Chef in der Mitte</p></div><div>' + blattNetz(300, 190, rund, ring, 3, 19) + '<p class="netzname">Netz ohne Chef</p></div></div>' +
      blattAufgabe(2, 'Bau selbst ein Netz! Verbinde die acht Satelliten mit höchstens zehn Strichen. Es soll auch dann noch funktionieren, wenn irgendeiner ausfällt.') +
      '<div class="kasten">' + blattNetz(620, 160, frei, [], -1, 22) + '</div><p style="margin-top:2mm;font-size:11pt">Teste es: Halte einen Satelliten mit dem Finger zu. Sind alle anderen noch verbunden?</p>' +
      blattAufgabe(3, 'Spielt es mit Wolle nach!') + '<div class="regel"><p>Stellt euch in einen Kreis. Werft euch ein Wollknäuel kreuz und quer zu. Jeder hält den Faden fest. Dann lässt einer los. Hält das Netz noch?</p></div><div style="height:2mm"></div>' + blattLinie('Unser Netz hat gehalten, bis', 'Kinder losgelassen haben.');
  },
  /* 20 Schlüsselmond */
  function () {
    var w = [['mond', 'Mond'], ['fisch', 'Fisch'], ['hut', 'Hut'], ['kaktus', 'Kaktus'], ['boot', 'Boot'], ['lampe', 'Lampe']];
    return blattAufgabe(1, 'Merk dir sechs geheime Wörter! Erfinde eine Geschichte, in der sie genau in dieser Reihenfolge vorkommen.') +
      '<div class="bilder">' + w.map(function (z, i) { return '<div style="width:28mm">' + icRoh(z[0], 58) + (i + 1) + '. ' + z[1] + '</div>'; }).join('') + '</div>' + blattZeilen(4) +
      '<p style="margin-top:3mm;font-size:11pt">Schreib die Wörter morgen aus dem Kopf auf die Rückseite. Wie viele weißt du noch? ______ von 6</p>' +
      blattAufgabe(2, 'Ist das ein gutes Versteck für geheime Wörter?') +
      blattKreuze('gut', 'schlecht', '18mm 27mm', ['Als Foto auf dem Handy', 'Auf einem Zettel im Tresor', 'Als Nachricht an die beste Freundin', 'Auf zwei Zetteln an zwei geheimen Orten']) +
      blattAufgabe(3, 'Male eine Schatzkarte zu einem Geheimversteck. Und dann überleg: Wo versteckst du die Karte?') + '<div class="kasten voll"></div>';
  },
  /* 21 Raketenhafen */
  function () {
    function paket(n, kisten, taler) { return '<div>Paket ' + n + '<span>' + new Array(kisten + 1).join('<i></i>') + '</span>' + taler + ' Taler</div>'; }
    function rakete(n) {
      var s = '', i; for (i = 0; i < 10; i++) { s += '<rect x="' + (72 + i * 54) + '" y="21" width="48" height="48" rx="6" fill="#fff" stroke="#8A5A3C" stroke-width="2.500"/>'; }
      return '<svg class="netzbild" viewBox="0 0 740 90"><path d="M8 45c12-14 26-20 44-20v40C34 65 20 59 8 45z" fill="#FFC93C"/><path d="M36 4h44v82H36l14-20V24z" fill="#D9412F"/><path d="M52 10h566c52 0 92 18 114 35-22 17-62 35-114 35H52z" fill="#E6EEF0" stroke="#12303A" stroke-width="2.500"/>' + s + '<circle cx="652" cy="45" r="17" fill="#5BB3D0" stroke="#12303A" stroke-width="2.500"/><text x="652" y="52" text-anchor="middle" font-size="20" font-weight="700" fill="#12303A">' + n + '</text></svg>';
    }
    var schnitt = 'fill="none" stroke="#12303A" stroke-width=".4" stroke-dasharray="2 1.300"';
    function flosse(px) { return '<path d="M' + px + ' 60V30l18 30z" fill="#ED7807"/><path d="M' + (px - 4) + ' 60V30h4v30z" fill="#EAF1F2"/><path d="M' + (px - 4) + ' 30h4l18 30H' + (px - 4) + 'z" ' + schnitt + '/><path d="M' + px + ' 30v30" stroke="#12303A" stroke-width=".3" stroke-dasharray=".6 .8"/>'; }
    var bogen = '<svg viewBox="0 0 92 64" style="width:92mm;height:64mm;display:block"><path d="M2 10h26v52H2z" fill="#F3F8F9"/><path d="M2 2h34v8H2z" fill="#D9412F"/><path d="M28 10h8v52h-8z" fill="#EAF1F2"/><circle cx="15" cy="24" r="6" fill="#5BB3D0" stroke="#12303A" stroke-width=".7"/><g transform="translate(9 34) scale(.190)">' + BILD.stern + '</g><path d="M2 52h26v4H2z" fill="#ED7807"/><path d="M2 2h34v60H2z" ' + schnitt + '/><path d="M2 10h34M28 10v52" stroke="#12303A" stroke-width=".3" stroke-dasharray=".6 .8"/><text x="19" y="7.200" text-anchor="middle" font-size="3.200" font-weight="700" fill="#fff">umknicken</text><text transform="translate(33.200 36) rotate(-90)" text-anchor="middle" font-size="3.200" font-weight="600" fill="#4A626A">Kleber</text>' + flosse(48) + flosse(73) + '<g transform="translate(56 8) scale(.220)">' + BILD.schere + '</g></svg>';
    return blattAufgabe(1, 'Hier wartet viel Fracht! In jede Rakete passen genau zehn Kisten. Male in Rakete 1 die Pakete, mit denen du das meiste Trinkgeld bekommst. Der Rest fliegt mit Rakete 2.') +
      '<div class="pakete">' + paket('A', 6, 9) + paket('B', 5, 5) + paket('C', 4, 7) + paket('D', 3, 2) + paket('E', 2, 3) + '</div><div style="height:3mm"></div>' + rakete(1) + '<div style="height:2mm"></div>' + rakete(2) + '<div style="height:3mm"></div>' + blattLinie('Trinkgeld in Rakete 1:', 'Taler') +
      blattAufgabe(2, 'Bau dir eine Strohhalm-Rakete! Wie weit fliegt sie?') +
      '<div style="display:flex;gap:5mm">' + bogen + '<div style="flex:1"><div class="regel"><p><b>1</b>Ausschneiden. Den Streifen locker um einen Strohhalm rollen und zukleben.</p><p><b>2</b>Das rote Stück umknicken und festkleben, damit keine Luft entwischt.</p><p><b>3</b>Flügel ankleben, auf den Strohhalm stecken und pusten. Nie auf Gesichter zielen!</p></div><div style="height:3mm"></div>' + blattLinie('Weitester Flug:', 'cm') + '</div></div>';
  },
  /* 22 Kristallplanet */
  function () {
    function feld(t, n) { return '<div><small>' + t + '</small>' + n + '</div>'; }
    return blattAufgabe(1, 'Spielt Kristallsucher! Alle würfeln gleichzeitig. Wer zuerst eine 6 hat, bekommt die Kristalle.') +
      blattTabelle(['Runde', '1', '2', '3', '4', '5', '6', '7', '8'], [['Kristalle', '8', '8', '4', '4', '2', '2', '1', '1'], ['Wer hatte die 6?', '', '', '', '', '', '', '', '']], 'reihe4') +
      '<div style="height:4mm"></div>' + blattLinie('So viele Kristalle gibt es in allen acht Runden zusammen:') +
      blattAufgabe(2, 'Die Belohnung halbiert sich immer wieder. Rechne weiter!') + '<div class="felder sieben">' + feld('Anfang', 64) + feld('1. Mal', 32) + feld('2. Mal', 16) + feld('3. Mal', '') + feld('4. Mal', '') + feld('5. Mal', '') + feld('6. Mal', '') + '</div>' +
      blattAufgabe(3, 'Mehr Sucher, schwereres Rätsel: Stoppt jedes Mal die Zeit!') +
      blattTabelle([['Wer sucht?', 48], 'Was wird gesucht?', ['So lange hat es gedauert', 56]], [['Ein Kind allein', 'eine 6', ''], ['Alle gleichzeitig', 'eine 6', ''], ['Alle gleichzeitig', 'zweimal hintereinander eine 6', '']], 'flach') +
      blattAufgabe(4, 'Wofür lohnt es sich, viel Strom zu verbrauchen? Kreuzt an und vergleicht.') +
      blattKreuze('lohnt sich', 'lohnt sich nicht', '30mm 38mm', ['Die Waschmaschine für die ganze Familie', 'Ein langer Nachmittag an der Spielkonsole', 'Lichterketten im Advent', 'Computer, die Bitcoin schützen']) + LUFT;
  },
  /* 23 Blitzplanet */
  function () {
    var orte = [[44, 95, 'Mila'], [185, 34], [185, 156], [330, 95], [470, 34], [470, 156], [596, 95, 'Noa']], rohre = [[0, 1, 5], [0, 2, 2], [1, 3, 2], [1, 4, 4], [2, 3, 6], [2, 5, 2], [4, 3, 3], [3, 5, 4], [4, 6, 1], [5, 6, 5]];
    return blattAufgabe(1, 'Mila und Ben haben eine Blitzröhre mit zehn Sterntalern. Wie viele liegen nach jedem Blitz auf jeder Seite?') +
      blattTabelle([['Was passiert?', 70], 'Milas Seite', 'Bens Seite'], [['Am Anfang', '6', '4'], [icRoh('blitz', 26) + 'Mila bezahlt 2', '', ''], [icRoh('blitz', 26) + 'Ben bezahlt 5', '', ''], [icRoh('blitz', 26) + 'Mila bezahlt 3', '', '']], 'flach') +
      '<div style="height:4mm"></div>' + blattLinie('Kann Ben jetzt noch einmal 5 bezahlen? Warum?') +
      blattAufgabe(2, 'Mila will Noa 3 Sterntaler schicken. Die Zahl sagt, wie viele durch eine Röhre passen. Zeichne den Weg ein, der funktioniert!') + blattNetz(640, 190, orte, rohre, -1, 27) +
      blattAufgabe(3, 'Spielt Blitzröhre!') + '<div class="regel"><p>Legt zehn Nudeln zwischen euch, jedem gehören fünf. Einen Tag lang bezahlt ihr damit: eine Nudel fürs Türaufhalten, zwei für ein Glas Wasser. Dafür schiebt ihr die Nudeln einfach auf die andere Seite. Erst abends zählt ihr nach.</p></div><div style="height:3mm"></div>' + blattLinie('Am Ende lagen bei mir', 'Nudeln.') + '<div style="height:1mm"></div>';
  },
  /* 24 Wackelplanet */
  function () {
    var g = '', i, X = function (n) { return 62 + n * 44; }, Y = function (n) { return 292 - n * 13.6; };
    for (i = 0; i <= 20; i += 2) { g += '<path d="M' + X(0) + ' ' + Y(i) + 'H' + X(12) + '" stroke="' + (i % 10 ? '#D5E0E2' : '#7D9298') + '" stroke-width="' + (i % 10 ? 1 : 1.6) + '"/><text x="' + (X(0) - 10) + '" y="' + (Y(i) + 4.5) + '" text-anchor="end" font-size="13" font-weight="600" fill="#12303A">' + i + '</text>'; }
    for (i = 0; i <= 12; i++) { g += '<path d="M' + X(i) + ' ' + Y(0) + 'V' + Y(20) + '" stroke="' + (i ? '#D5E0E2' : '#7D9298') + '" stroke-width="' + (i ? 1 : 1.6) + '"/><text x="' + X(i) + '" y="312" text-anchor="middle" font-size="13" font-weight="600" fill="#12303A">' + (i || 'Start') + '</text>'; }
    function w(n, t) { return '<p><b>' + n + '</b> ' + t + '</p>'; }
    return blattAufgabe(1, 'Würfle deine eigene Preis-Achterbahn! Setz nach jedem Wurf einen Punkt und verbinde alle Punkte.') +
      '<div style="display:flex;gap:4mm;align-items:center"><svg viewBox="16 10 584 310" style="flex:1;height:auto">' + g + '<circle cx="' + X(0) + '" cy="' + Y(10) + '" r="7" fill="#ED7807"/></svg><div class="regel" style="flex:0 0 44mm">' + w('1', '4 runter') + w('2', '2 runter') + w('3', '1 runter') + w('4', '1 rauf') + w('5', '2 rauf') + w('6', '4 rauf') + '<p style="font-size:10pt;margin-top:2mm">Unter 0 und über 20 geht es nicht.</p></div></div>' +
      '<div class="zwei" style="margin-top:3mm">' + blattLinie('Mein Tipp vor dem Würfeln:') + blattLinie('Preis nach zwölf Würfen:') + '</div>' +
      blattAufgabe(2, 'Welche Sprüche klingen verdächtig? Kreuze an.') +
      blattKreuze('verdächtig', 'in Ordnung', '31mm 31mm', ['„Garantiert doppelt so viel Geld!“', '„Sprich erst einmal mit deinen Eltern darüber.“', '„Der Preis kann steigen und auch fallen.“', '„Erzähl bloß niemandem davon!“']) +
      blattAufgabe(3, 'Was findest du an Bitcoin gut? Und was nicht so gut?') + '<div class="zwei"><div><p style="font-weight:600;margin:0">' + 'Das finde ich gut:</p>' + blattZeilen(3) + '</div><div><p style="font-weight:600;margin:0">Das finde ich nicht so gut:</p>' + blattZeilen(3) + '</div></div>' + LUFT;
  }
);
LOESUNG.push(
  ['3, 5 und 9 Perlen. 8, 14 und 30 Muscheln. Beim Wechseln werden aus 12 Muscheln 4 Perlen und daraus 8 Muscheln, das kostet also 4. Schweiz: Franken, USA: Dollar, Japan: Yen, Großbritannien: Pfund, Spanien: Euro.', 'Habt ihr noch Münzen aus dem Urlaub? Schaut zusammen nach, wie viel sie heute in Euro wert sind.'],
  ['Zum Brot gehören zum Beispiel: Bäuerin, Müller, Lkw-Fahrerin, Bäcker und Verkäuferin.', 'Bei Aufgabe 3 fällt oft auf, wie viel Arbeit niemand bezahlt. Sprecht darüber, warum sie trotzdem wichtig ist.'],
  ['100 Perlen, 70 Perlen, 3 Kinder. Auf dem Konto sind nacheinander 30, 22, 37 und 38.', 'Bei Aufgabe 3 zählt die Begründung. Banken fragen meistens zwei Dinge: Kann er es zurückzahlen? Und hat er es bisher getan?'],
  ['Die Ernte hängt vom Würfel ab. Bei Ben sind es in jedem Jahr 12 oder 0.', 'Im Durchschnitt erntet jedes Beet gleich viel, nämlich 10 Pflanzen im Jahr. Mit vielen Sorten gibt es nur keine ganz schlimmen Jahre. Genau das bringt Verteilen.'],
  ['30 Perlen, 2 Dächer, 6 Perlen. Versicherung: das Haus und das zerkratzte Auto. Sparschwein: Bleistift und Eis.', 'Faustregel: Versichern lohnt sich bei Schäden, die man nicht selbst bezahlen könnte. Für das zerkratzte Auto gibt es die Haftpflichtversicherung. Bei kleinen Kindern zahlt sie oft nur, wenn das so vereinbart ist.'],
  ['50 und 52 Muscheln. Der Korb kostet 2 Muscheln oder 4 Prozent mehr. Teurer wurden Brot, Buch und Eis, billiger nur die Äpfel. Zu schnell teurer: Leihen wird teurer. Kaum jemand kauft: Leihen wird billiger. Nur ein kleines bisschen: Hebel nicht anfassen.', 'Ein echter Preis sagt mehr als jede Erklärung. Hängt die Liste an den Kühlschrank und schaut wirklich jeden Monat nach.'],
  ['Links ist niemand mehr verbunden. Rechts sind es alle sechs anderen. Bei Aufgabe 2 reicht schon ein Ring aus acht Strichen. Wichtig ist: Jeder Satellit braucht mindestens zwei Strahlen.', 'Beides hat Vorteile: Ein Chef in der Mitte kann schnell entscheiden und helfen. Ohne Chef gibt es dafür keine Stelle, an der alles auf einmal ausfällt.'],
  ['Schlecht: Foto und Nachricht. Gut: der Zettel im Tresor und die zwei Zettel an zwei Orten.', 'Echte geheime Wörter für eine Bitcoin-Wallet gehören nie auf ein Arbeitsblatt, in ein Foto oder in eine Nachricht. Wer danach fragt, will stehlen.'],
  ['Rakete 1: Paket A und C, zusammen 16 Taler. Rakete 2: B, D und E, zusammen 10 Taler. Beide Raketen sind dann genau voll.', 'Die Flügel brauchen etwas Kleber und Geduld. Mit dickerem Papier fliegt die Rakete stabiler.'],
  ['30 Kristalle. 8, 4, 2, 1.', 'Zwei Sechser hintereinander sind sechsmal so schwer wie einer. So macht es auch Bitcoin: Suchen mehr Computer mit, wird das Rätsel schwerer. Fragt bei Aufgabe 4: Wo sind wir verschiedener Meinung, und warum?'],
  ['Mila 4 und Ben 6, dann 9 und 1, dann 6 und 4. Ben kann keine 5 bezahlen, auf seiner Seite liegen nur 4. Der Weg: Mila, oben links, oben rechts, Mitte, unten rechts, Noa.', 'Beim Nudelspiel merken Kinder schnell: Wer immer nur bezahlt, hat irgendwann nichts mehr auf seiner Seite.'],
  ['Verdächtig sind „garantiert“ und „erzähl bloß niemandem davon“. Die beiden anderen Sprüche sind in Ordnung.', 'Vergleicht eure Achterbahnen. Alle hatten denselben Würfel, und doch sieht jede anders aus. Deshalb kann niemand den Preis vorhersagen. Aufgabe 3 ist offen, beide Seiten dürfen lang werden.']
);
