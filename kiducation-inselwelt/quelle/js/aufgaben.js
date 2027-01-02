/* ---------- Kleine Aufgaben: Jeden Tag haben drei Leute eine Bitte ----------
   [wer, Ding, Anzahl, Lohn im Geld der Insel, Satz dazu]. Je Insel eine Liste. Welche drei dran sind, hängt nur vom Tag ab. */
var BITTEN = [
  [
    ['mila', 'blume', 6, 4, 'Ich möchte Blumenkränze binden.'], ['mila', 'stock', 5, 3, 'Meine Apfelbäume brauchen Stützen.'], ['ben', 'stein', 8, 5, 'Ich baue mir einen Kamin.'], ['ben', 'holz', 6, 5, 'Das wird ein neues Regal.'],
    ['ada', 'beeren', 8, 4, 'Heute gibt es Beerenkuchen.'], ['ada', 'apfel', 10, 5, 'Alle wollen meinen Apfelkuchen!'], ['wolle', 'stroh', 8, 3, 'Meine Schafe haben es gern weich.'], ['wolle', 'beeren', 6, 4, 'Damit färbe ich Wolle lila.'],
    ['jonte', 'kohle', 4, 4, 'Nachts ist es kalt hier am Berg.'], ['jonte', 'glitzer', 2, 5, 'Die machen sich gut im Museum.'], ['tarik', 'bretter', 16, 5, 'Der Steg braucht neue Bretter.'], ['tarik', 'stroh', 6, 3, 'Daraus drehe ich Seile.'],
    ['lin', 'seestern', 3, 4, 'Die fehlen mir noch in meiner Sammlung.'], ['lin', 'kiesel', 5, 3, 'Ich lege ein großes Muster daraus.'], ['klunker', 'laterne', 2, 6, 'Im Leuchtturm ist es mir zu dunkel. Aber nicht weitersagen!']
  ], [
    ['noa', 'feder', 3, 4, 'Damit schmücke ich meinen Rollstuhl.'], ['noa', 'kokos', 3, 4, 'Die schmecken den Gästen bestimmt auch.'], ['rosa', 'bambus', 8, 5, 'Daraus baue ich ein Gerüst.'], ['rosa', 'stein', 8, 5, 'Das Ufer muss fester werden.'],
    ['ben', 'glitzer', 2, 5, 'Die funkeln so schön!'], ['ben', 'stiefel', 1, 4, 'Frag nicht. Ich brauche einfach einen alten Stiefel.'], ['lin', 'ananas', 3, 4, 'Heute gibt es Ananas am Lagerfeuer.'], ['lin', 'seestern', 2, 3, 'Die hänge ich in mein Zelt.'],
    ['wolle', 'blume', 6, 4, 'Meine Farbe ist schon wieder leer.'], ['wolle', 'palmblatt', 9, 3, 'Ohne Papier kann ich nicht drucken.'], ['ada', 'beeren', 8, 4, 'Die kommen in meinen Kuchen.'], ['ada', 'orange', 8, 4, 'Orangenbrot! Das wird der Renner.'],
    ['tarik', 'liane', 4, 4, 'Daraus drehe ich Seile.'], ['tarik', 'fisch', 3, 5, 'Mir knurrt der Magen.'], ['klunker', 'tempel', 4, 6, 'Für mein Denkmal. Von mir, für mich!']
  ], [
    ['yara', 'stroh', 8, 2, 'Damit decke ich meine Beete zu.'], ['yara', 'stock', 5, 2, 'Meine Bohnen brauchen etwas zum Klettern.'], ['ada', 'erdbeere', 6, 3, 'Heute gibt es Erdbeerkuchen!'], ['ada', 'karotte', 6, 3, 'Karottenbrot ist der neue Renner.'],
    ['noa', 'stock', 6, 3, 'Daraus werden die Stangen für neue Drachen.'], ['noa', 'seil', 1, 3, 'Meine Drachenschnur ist gerissen.'], ['wolle', 'moos', 8, 3, 'Damit stopfe ich die Ritzen in meiner Wand.'], ['wolle', 'blume', 6, 2, 'Für meinen Tisch. Der sah so traurig aus.'],
    ['lin', 'seestern', 2, 2, 'Die klebe ich auf meinen Drachen.'], ['lin', 'beeren', 6, 2, 'Daraus mache ich lila Farbe.'], ['ben', 'melone', 2, 3, 'Ich liebe Melonen! Aber psst, das weiß jeder.'], ['tarik', 'fisch', 3, 3, 'Heute habe ich selbst kein Glück beim Angeln.'],
    ['ota', 'glitzer', 2, 4, 'Die Turmuhr soll nachts leuchten.'], ['taler', 'brot', 1, 2, 'Vor lauter Zählen vergesse ich immer das Essen.'], ['sami', 'muschel', 6, 4, 'Mir gehen die Muscheln aus. Wer soll denn jetzt nach Hause fahren?'], ['klunker', 'kaktus', 3, 3, 'Für meine Eissorte des Tages: Kaktus!']
  ]
];
var bittenMerk = { tag: 0, insel: -1, l: [] };
function bittenHeute() {
  var m = bittenMerk, da = {}; if (!geldDa()) { return []; } if (m.tag === spiel.tag && m.insel === spiel.insel) { return m.l; }
  m.tag = spiel.tag; m.insel = spiel.insel; m.l = BITTEN[spiel.insel].map(function (b, i) { return [hasch(i, spiel.tag * 7 + spiel.insel, 91), b]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (a) { return a[1]; }).filter(function (b) { if (da[b[0]]) { return false; } da[b[0]] = 1; return true; }).slice(0, 3); return m.l;
}
function bitteErledigt(b) { return (D().bitten || []).indexOf(spiel.insel + '.' + spiel.tag + '.' + b[0]) >= 0; }
function bitteVon(id) { return bittenHeute().filter(function (b) { return b[0] === id && !bitteErledigt(b); })[0] || null; }
/* „1 alter Stiefel“ klingt in einem Satz falsch */
function wieviel(b) { return b[1] === 'stiefel' && b[2] === 1 ? 'einen alten Stiefel' : anzahl(b[1], b[2]); }
function bitteText(b) { return LEUTE[b[0]].name + ' braucht ' + wieviel(b) + '.'; }
/* Eine Antwort mehr im Gespräch: fragen oder abgeben */
function bitteAntwort(id) {
  var b = bitteVon(id); if (!b) { return null; }
  if (habe(b[1]) >= b[2]) { return ['Hier, für dich: ' + anzahl(b[1], b[2]), function () { bitteAbgeben(b); }, b[1]]; }
  return ['Kann ich dir helfen?', function () { rede([[id, 'froh', 'Gern! Bringst du mir ' + wieviel(b) + '? ' + b[4]], [id, 'froh', 'Dafür bekommst du ' + anzahl(muenze(), b[3]) + ' von mir. Aber nur heute!']]); }, 'stern'];
}
function bitteAbgeben(b) {
  if (!gibWeg(b[1], b[2])) { return; } var k = geld.kassen[b[0]] || 0, von = Math.min(k, b[3]); geld.kassen[b[0]] = k - von; geld.basis += b[3] - von; nimmAuf(muenze(), b[3]); plus(muenze(), b[3]); (D().bitten || (D().bitten = [])).push(spiel.insel + '.' + spiel.tag + '.' + b[0]); if (D().bitten.length > 40) { D().bitten.splice(0, 20); }
  var alt = rang(); D().geholfen = (D().geholfen || 0) + 1; ton('fest'); konfetti(); passiert('hilft', b[0], 1); rede([[b[0], 'strahlt', 'Vielen Dank! Genau das hat mir gefehlt.']].concat(rang() !== alt ? [['zwick', '', 'Dein neuer Titel: ' + rang() + '! Den hast du dir verdient.']] : []));
}
/* Wer oft hilft, bekommt einen neuen Titel */
var RANG = [[25, 'Insellegende'], [12, 'Kluger Delfin'], [5, 'Treue Schildkröte'], [1, 'Flinke Krabbe']];
function rang() { var n = D().geholfen || 0, r = RANG.filter(function (q) { return n >= q[0]; })[0]; return r ? r[1] : ''; }
function bittenListe() {
  var l = bittenHeute(); if (!l.length) { return null; }
  return el('div', {}, l.map(function (b) { var da = bitteErledigt(b), n = habe(b[1]); return el('div.w-bitte' + (da ? '.w-erledigt' : ''), {}, [el('span.w-kopf', { html: gesicht(b[0], da ? 'strahlt' : 'froh') }), el('div', {}, [el('b', {}, bitteText(b)), el('small', {}, da ? 'Erledigt. Danke!' : b[4])]), dingBild(b[1]), el('span.w-zutat' + (da || n >= b[2] ? '' : '.w-fehlt'), {}, el('b', {}, da ? 'fertig' : Math.min(n, b[2]) + '/' + b[2])), el('span.w-preis', {}, [bildEl(muenze()), el('b', {}, String(b[3]))])]); }).concat(D().geholfen ? [el('p.w-leise.w-rang', {}, 'Du hast ' + D().geholfen + '-mal geholfen. Dein Titel: ' + rang())] : []));
}
