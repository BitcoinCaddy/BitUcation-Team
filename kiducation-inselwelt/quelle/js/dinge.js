/* ---------- Dinge, die man tragen kann ----------
   n: Einzahl, m: Mehrzahl, der: Artikel, kg: Gewicht, tage: so lange hält es (fehlt: ewig), block: lässt sich hinstellen, bild: Zeichnung.
   werkzeug: wird von selbst benutzt, wenn man es hat. Neues nur hinten anhängen ist hier nicht nötig, Spielstände merken sich die Namen. */
var DING = {
  apfel: { n: 'Apfel', m: 'Äpfel', der: 'der', kg: 0.3, tage: 2, bild: 'apfel' },
  beeren: { n: 'Beere', m: 'Beeren', der: 'die', kg: 0.1, tage: 2, bild: 'beeren' },
  brot: { n: 'Brot', m: 'Brote', der: 'das', kg: 1, tage: 4, bild: 'brot' },
  fisch: { n: 'Fisch', m: 'Fische', der: 'der', kg: 1, tage: 2, bild: 'fisch' },
  muetze: { n: 'Mütze', m: 'Mützen', der: 'die', kg: 0.3, bild: 'muetze' },
  seil: { n: 'Seil', m: 'Seile', der: 'das', kg: 2, bild: 'seil' },
  topf: { n: 'Topf', m: 'Töpfe', der: 'der', kg: 3, bild: 'topf' },
  axt: { n: 'Axt', m: 'Äxte', der: 'die', kg: 2, bild: 'axt', werkzeug: 1 },
  hacke: { n: 'Spitzhacke', m: 'Spitzhacken', der: 'die', kg: 3, bild: 'hacke', werkzeug: 1 },
  schaufel: { n: 'Schaufel', m: 'Schaufeln', der: 'die', kg: 2, bild: 'schaufel', werkzeug: 1 },
  muschel: { n: 'Streifenmuschel', m: 'Streifenmuscheln', der: 'die', kg: 0.05, bild: 'muschel' },
  palmblatt: { n: 'Palmblatt', m: 'Palmblätter', der: 'das', kg: 0.05, bild: 'palmblatt' },
  brocken: { n: 'dicker Stein', m: 'dicke Steine', der: 'der', kg: 9, bild: 'stein' },
  holz: { n: 'Baumstamm', m: 'Baumstämme', der: 'der', kg: 2, block: 'stamm' },
  bretter: { n: 'Brett', m: 'Bretter', der: 'das', kg: 0.3, block: 'bretter' },
  stock: { n: 'Stock', m: 'Stöcke', der: 'der', kg: 0.2, bild: 'stock' },
  stein: { n: 'Stein', m: 'Steine', der: 'der', kg: 1, block: 'stein' },
  kiesel: { n: 'Kieselstein', m: 'Kieselsteine', der: 'der', kg: 0.3, bild: 'kiesel' },
  erde: { n: 'Erde', m: 'Erde', der: 'die', kg: 0.8, block: 'erde' },
  sand: { n: 'Sand', m: 'Sand', der: 'der', kg: 0.8, block: 'sand' },
  lehm: { n: 'Lehm', m: 'Lehm', der: 'der', kg: 0.8, block: 'lehm' },
  kohle: { n: 'Kohle', m: 'Kohle', der: 'die', kg: 0.3, bild: 'kohle' },
  glitzer: { n: 'Glitzerstein', m: 'Glitzersteine', der: 'der', kg: 0.8, block: 'glitzer' },
  blume: { n: 'Blume', m: 'Blumen', der: 'die', kg: 0.05, bild: 'blume' },
  seestern: { n: 'Seestern', m: 'Seesterne', der: 'der', kg: 0.1, bild: 'seestern' },
  stroh: { n: 'Stroh', m: 'Stroh', der: 'das', kg: 0.2, block: 'stroh' },
  ziegel: { n: 'Ziegel', m: 'Ziegel', der: 'der', kg: 0.6, block: 'ziegel' },
  glas: { n: 'Fenster', m: 'Fenster', der: 'das', kg: 0.4, block: 'glas' },
  putz: { n: 'weiße Wand', m: 'weiße Wände', der: 'die', kg: 0.5, block: 'putz' },
  rot: { n: 'rote Wand', m: 'rote Wände', der: 'die', kg: 0.5, block: 'rot' },
  pflaster: { n: 'Pflasterstein', m: 'Pflastersteine', der: 'der', kg: 0.6, block: 'pflaster' },
  weg: { n: 'Wegstück', m: 'Wegstücke', der: 'das', kg: 0.6, block: 'weg' },
  zaun: { n: 'Zaun', m: 'Zäune', der: 'der', kg: 0.3, block: 'zaun' },
  laterne: { n: 'Laterne', m: 'Laternen', der: 'die', kg: 0.5, block: 'laterne' },
  tisch: { n: 'Tisch', m: 'Tische', der: 'der', kg: 1, block: 'tisch' },
  truhe: { n: 'Truhe', m: 'Truhen', der: 'die', kg: 2, block: 'truhe' },
  werkbank: { n: 'Werkbank', m: 'Werkbänke', der: 'die', kg: 2, block: 'werkbank' },
  regal: { n: 'Bücherregal', m: 'Bücherregale', der: 'das', kg: 1.5, block: 'regal' },
  fass: { n: 'Fass', m: 'Fässer', der: 'das', kg: 1.5, block: 'fass' },
  schild: { n: 'Schild', m: 'Schilder', der: 'das', kg: 0.4, block: 'schild' },
  bett: { n: 'Bett', m: 'Betten', der: 'das', kg: 3, block: 'bettkopf' },
  tuer: { n: 'Tür', m: 'Türen', der: 'die', kg: 0.8, block: 'tuer' },
  ofen: { n: 'Ofen', m: 'Öfen', der: 'der', kg: 4, block: 'ofen' },
  buch: { n: 'Inselbuch', m: 'Inselbücher', der: 'das', kg: 0.4, bild: 'buch' },
  segel: { n: 'Segel', m: 'Segel', der: 'das', kg: 3, bild: 'segel' },
  bauplan: { n: 'Bauplan', m: 'Baupläne', der: 'der', kg: 0, bild: 'bauplan' },
  wunschglas: { n: 'Wunschglas', m: 'Wunschgläser', der: 'das', kg: 0.5, bild: 'glas' },
  /* Papageieninsel */
  orange: { n: 'Orange', m: 'Orangen', der: 'die', kg: 0.3, tage: 4, bild: 'orange' },
  kokos: { n: 'Kokosnuss', m: 'Kokosnüsse', der: 'die', kg: 1, bild: 'kokos' },
  ananas: { n: 'Ananas', m: 'Ananas', der: 'die', kg: 1, tage: 4, bild: 'ananas' },
  feder: { n: 'Papageienfeder', m: 'Papageienfedern', der: 'die', kg: 0.02, bild: 'feder' },
  liane: { n: 'Liane', m: 'Lianen', der: 'die', kg: 0.2, bild: 'liane' },
  bambus: { n: 'Bambus', m: 'Bambus', der: 'der', kg: 0.4, block: 'bambus' },
  tempel: { n: 'Tempelstein', m: 'Tempelsteine', der: 'der', kg: 0.8, block: 'tempel' },
  bank: { n: 'Bank', m: 'Bänke', der: 'die', kg: 1, block: 'bank' },
  markise: { n: 'Markise', m: 'Markisen', der: 'die', kg: 0.3, block: 'stoffgelb' },
  angel: { n: 'Angel', m: 'Angeln', der: 'die', kg: 0.5, bild: 'angel', werkzeug: 1 },
  stiefel: { n: 'alter Stiefel', m: 'alte Stiefel', der: 'der', kg: 0.8, bild: 'stiefel' },
  scheibe: { n: 'Geheimscheibe', m: 'Geheimscheiben', der: 'die', kg: 0.1, bild: 'scheibe', fest: 1 },
  brueckenplan: { n: 'Brückenplan', m: 'Brückenpläne', der: 'der', kg: 0, bild: 'bauplan', fest: 1 },
  beutel: { n: 'Muschelbeutel', m: 'Muschelbeutel', der: 'der', kg: 0.5, bild: 'beutel', fest: 1 },
  /* Schildkröteninsel */
  perle: { n: 'Perle', m: 'Perlen', der: 'die', kg: 0.05, bild: 'perle' },
  moos: { n: 'Moos', m: 'Moos', der: 'das', kg: 0.4, block: 'moos' },
  acker: { n: 'Beeterde', m: 'Beeterde', der: 'die', kg: 0.8, block: 'acker' },
  marmor: { n: 'Marmor', m: 'Marmor', der: 'der', kg: 1, block: 'marmor' },
  goldblock: { n: 'Goldblock', m: 'Goldblöcke', der: 'der', kg: 2, block: 'goldblock' },
  vogelscheuche: { n: 'Vogelscheuche', m: 'Vogelscheuchen', der: 'die', kg: 1, block: 'vogelscheuche' },
  melone: { n: 'Melone', m: 'Melonen', der: 'die', kg: 2, tage: 5, bild: 'melone' },
  karotte: { n: 'Karotte', m: 'Karotten', der: 'die', kg: 0.1, tage: 5, bild: 'karotte' },
  kaktus: { n: 'Kaktusfeige', m: 'Kaktusfeigen', der: 'die', kg: 0.1, tage: 5, bild: 'kaktus' },
  erdbeere: { n: 'Erdbeere', m: 'Erdbeeren', der: 'die', kg: 0.05, tage: 3, bild: 'erdbeere' },
  s_melone: { n: 'Melonensamen', m: 'Melonensamen', der: 'der', kg: 0, bild: 'samen', saat: 'melone' },
  s_karotte: { n: 'Karottensamen', m: 'Karottensamen', der: 'der', kg: 0, bild: 'samen', saat: 'karotte' },
  s_kaktus: { n: 'Kaktussamen', m: 'Kaktussamen', der: 'der', kg: 0, bild: 'samen', saat: 'kaktus' },
  s_erdbeere: { n: 'Erdbeersamen', m: 'Erdbeersamen', der: 'der', kg: 0, bild: 'samen', saat: 'erdbeere' },
  eis: { n: 'Eis', m: 'Eis', der: 'das', kg: 0.1, tage: 1, bild: 'eis' },
  drachen: { n: 'Drachen', m: 'Drachen', der: 'der', kg: 0.2, bild: 'drachen' },
  /* Sternenwelt */
  stern: { n: 'Sterntaler', m: 'Sterntaler', der: 'der', kg: 0.02, bild: 'sterngeld' },
  splitter: { n: 'Sternsplitter', m: 'Sternsplitter', der: 'der', kg: 0.05, bild: 'sternschnuppe' },
  kristall: { n: 'Kristall', m: 'Kristalle', der: 'der', kg: 0.4, block: 'kristall', bild: 'kristall' },
  mond: { n: 'Mondstaub', m: 'Mondstaub', der: 'der', kg: 0.3, block: 'mond' },
  mondfels: { n: 'Mondstein', m: 'Mondsteine', der: 'der', kg: 0.5, block: 'mondfels' },
  platte: { n: 'weiße Platte', m: 'weiße Platten', der: 'die', kg: 0.4, block: 'platte' },
  metall: { n: 'Metallplatte', m: 'Metallplatten', der: 'die', kg: 0.5, block: 'metall' },
  leuchte: { n: 'Leuchtplatte', m: 'Leuchtplatten', der: 'die', kg: 0.4, block: 'leuchte' },
  wackel: { n: 'Wackelboden', m: 'Wackelboden', der: 'der', kg: 0.3, block: 'wackel' },
  solar: { n: 'Sonnendach', m: 'Sonnendächer', der: 'das', kg: 0.6, block: 'solar' },
  schuessel: { n: 'Funkschüssel', m: 'Funkschüsseln', der: 'die', kg: 0.6, block: 'schuessel' },
  rumpf: { n: 'Raketenwand', m: 'Raketenwände', der: 'die', kg: 0.5, block: 'rumpf' },
  bullauge: { n: 'Bullauge', m: 'Bullaugen', der: 'das', kg: 0.5, block: 'bullauge' },
  duese: { n: 'Düse', m: 'Düsen', der: 'die', kg: 0.6, block: 'duese' },
  keks: { n: 'Mondkeks', m: 'Mondkekse', der: 'der', kg: 0.1, bild: 'keks' },
  limo: { n: 'Limo', m: 'Limos', der: 'die', kg: 0.3, bild: 'limo' },
  knochen: { n: 'Knochen', m: 'Knochen', der: 'der', kg: 0.1, bild: 'knochen' },
  raketenplan: { n: 'Raketenplan', m: 'Raketenpläne', der: 'der', kg: 0, bild: 'bauplan', fest: 1 },
  /* Nur für 15 bis 99, siehe kampf.js */
  knueppel: { n: 'Knüppel', m: 'Knüppel', der: 'der', kg: 0.5, bild: 'knueppel', waffe: 1 },
  holzschwert: { n: 'Holzschwert', m: 'Holzschwerter', der: 'das', kg: 0.5, bild: 'holzschwert', waffe: 1 },
  steinschwert: { n: 'Steinschwert', m: 'Steinschwerter', der: 'das', kg: 0.5, bild: 'steinschwert', waffe: 1 },
  kristallschwert: { n: 'Kristallschwert', m: 'Kristallschwerter', der: 'das', kg: 0.5, bild: 'kristallschwert', waffe: 1 },
  sternenklinge: { n: 'Sternenklinge', m: 'Sternenklingen', der: 'die', kg: 0.5, bild: 'sternenklinge', waffe: 1 },
  schleuder: { n: 'Schleuder', m: 'Schleudern', der: 'die', kg: 0.3, bild: 'schleuder', waffe: 1 },
  holzschild: { n: 'Holzschild', m: 'Holzschilde', der: 'der', kg: 0.5, bild: 'holzschild', schutz: 1 },
  wollweste: { n: 'dicke Wollweste', m: 'dicke Wollwesten', der: 'die', kg: 0.5, bild: 'wollweste', schutz: 1 },
  panzer: { n: 'Muschelpanzer', m: 'Muschelpanzer', der: 'der', kg: 0.5, bild: 'panzer', schutz: 1 },
  kristallhelm: { n: 'Kristallhelm', m: 'Kristallhelme', der: 'der', kg: 0.5, bild: 'kristallhelm', schutz: 1 },
  suppe: { n: 'Kraftsuppe', m: 'Kraftsuppen', der: 'die', kg: 0.5, tage: 4, bild: 'suppe' },
  f_muschel: { n: 'Kaurimuschel', m: 'Kaurimuscheln', der: 'die', kg: 0.1, bild: 'kauri', fund: 1 },
  f_gold: { n: 'alte Münze', m: 'alte Münzen', der: 'die', kg: 0.1, bild: 'gold', fund: 1 },
  f_schein: { n: 'alter Geldschein', m: 'alte Geldscheine', der: 'der', kg: 0.1, bild: 'schein', fund: 1 },
  f_barren: { n: 'Goldbarren', m: 'Goldbarren', der: 'der', kg: 0.1, bild: 'barren', fund: 1 },
  f_karte: { n: 'Bezahlkarte', m: 'Bezahlkarten', der: 'die', kg: 0.1, bild: 'karte', fund: 1 },
  f_goldweg: { n: 'Zeitung von 1971', m: 'Zeitungen von 1971', der: 'die', kg: 0.1, bild: 'goldweg', fund: 1 },
  f_euro: { n: 'Euro-Münze', m: 'Euro-Münzen', der: 'die', kg: 0.1, bild: 'euro', fund: 1 },
  f_bitcoin: { n: 'Bitcoin-Zettel', m: 'Bitcoin-Zettel', der: 'der', kg: 0.1, bild: 'bitcoin', fund: 1 },
  f_handy: { n: 'Handy', m: 'Handys', der: 'das', kg: 0.1, bild: 'handy', fund: 1 }
};
[['rot', 'rotes', 'rote'], ['see', 'türkises', 'türkise'], ['lila', 'lila', 'lila'], ['orange', 'oranges', 'orange'], ['blau', 'blaues', 'blaue'], ['dunkel', 'dunkles', 'dunkle']].forEach(function (d) { DING['dach' + d[0]] = { n: d[1] + ' Dach', m: d[2] + ' Dächer', der: 'das', kg: 0.4, block: 'dach' + d[0] }; });
[['weiss', 'weiße'], ['rot', 'rote'], ['orange', 'orange'], ['gelb', 'gelbe'], ['gruen', 'grüne'], ['blau', 'blaue'], ['lila', 'lila'], ['rosa', 'rosa']].forEach(function (d) { DING['wolle' + d[0]] = { n: d[1] + ' Wolle', m: d[1] + ' Wolle', der: 'die', kg: 0.2, block: 'wolle' + d[0], wolle: 1 }; });

/* Was man essen kann und wie viele Sekunden man danach schneller läuft */
var ESSEN = { apfel: 10, beeren: 5, brot: 20, orange: 10, ananas: 15, kokos: 12, melone: 15, karotte: 10, kaktus: 10, erdbeere: 6, eis: 30, suppe: 15, keks: 12, limo: 25 };

var ZAHLWORT = ['null', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
function tausend(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
/* „3 Äpfel“, „1 Apfel“ */
function anzahl(id, n) { var d = DING[id]; return tausend(n) + ' ' + (n === 1 ? d.n : d.m); }

/* ---------- Rucksack ----------
   Verderbliches liegt nach Alter getrennt: tasche[id] = [[Anzahl, Tag], ...], alles andere hat nur einen Eintrag */
var TRAGEN = 30;                            /* so viel Kilo gehen leicht */
var tasche = {}, leiste = [], gewaehlt = null;
function habe(id) { var l = tasche[id], n = 0, i; if (!l) { return 0; } for (i = 0; i < l.length; i++) { n += l[i][0]; } return n; }
/* Nur die dicken Steine aus Kapitel 3 machen langsam. Wer fleißig sammelt, soll dafür nicht bestraft werden */
function gewicht() { return spiel.frei ? 0 : habe('brocken') * DING.brocken.kg; }
function nimmAuf(id, n, tag) {
  var l = tasche[id] || (tasche[id] = []), t = DING[id].tage ? (tag === undefined ? spiel.tag : tag) : 0, i;
  for (i = 0; i < l.length; i++) { if (l[i][1] === t) { l[i][0] += n; break; } }
  if (i === l.length) { l.push([n, t]); l.sort(function (a, b) { return a[1] - b[1]; }); }
  if (DING[id].block && leiste.indexOf(id) < 0) { leiste.push(id); }
  taschenNeu = true; entdecke(id);
}
function gibWeg(id, n) { /* das Älteste zuerst */
  var l = tasche[id], w; if (!(n > 0)) { return true; } if (habe(id) < n) { return false; }
  while (n > 0) { w = Math.min(n, l[0][0]); l[0][0] -= w; n -= w; if (!l[0][0]) { l.shift(); } }
  if (!l.length) { delete tasche[id]; if (leiste.indexOf(id) >= 0) { leiste.splice(leiste.indexOf(id), 1); } if (gewaehlt === id) { gewaehlt = null; } }
  taschenNeu = true; return true;
}
var taschenNeu = true;
/* ---------- Weglegen ----------
   Was man aus dem Rucksack weglegt, liegt als Bündel neben einem am Boden und bleibt einen Tag lang dort. Was darin steckt, steht wie bei einer Truhe in truhen.
   Wann es verschwindet, steht in spiel.liegt: [x, y, z, Stunde]. Die Stunden zählen ab sechs Uhr morgens, denn dann beginnt der neue Tag.
   Essen wird am Boden nicht frischer: Dahinter steht dann noch, von welchem Tag es ist, zum Beispiel { apfel: 3 } */
function spielzeit() { return spiel.tag * 24 + (spiel.uhr + 18) % 24; }
/* Wohin damit? Liegt schon ein Bündel neben einem, kommt es dort dazu. Sonst auf den nächsten freien Fleck am Boden, am liebsten direkt vor die Füße.
   Wo gerade nach Plan gebaut wird, bleibt frei, sonst stünde das Bündel dem Haus im Weg. Auf ein Beet kommt auch keins, dort zählt alles, was liegt, als Ernte */
function buendelPlatz() {
  var v = vorne(), reihe = [[v[0], v[1]], [0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]], plan = planAn() ? planOffen() : [], i, j, x, y, z;
  function bauplatz(a, b, c) { return plan.some(function (p) { return p[0] === a && p[1] === b && p[2] === c; }); }
  for (j = 0; j < 3; j++) { for (i = 0; i < reihe.length; i++) { x = ich.x + reihe[i][0]; z = ich.z + reihe[i][1]; y = ich.y + [0, 1, -1][j]; if (hol(x, y, z) === B.buendel) { return [x, y, z]; } } }
  for (j = 0; j < 3; j++) { for (i = 0; i < reihe.length; i++) { x = ich.x + reihe[i][0]; z = ich.z + reihe[i][1]; y = ich.y + [0, 1, -1][j]; if (x > 1 && z > 1 && x < W - 2 && z < T - 2 && drin(x, y, z) && hol(x, y, z) === 0 && istFest(x, y - 1, z) && !info(x, y - 1, z).wasser && hol(x, y - 1, z) !== B.acker && !bauplatz(x, y, z)) { return [x, y, z]; } } }
  return null;
}
function weglegen(id, n) {
  var p = habe(id) >= n ? buendelPlatz() : null, k, t, e, alt;
  if (!p) { ton('nein'); return false; }
  alt = DING[id].tage ? tasche[id][0][1] : null;   /* das Älteste geht zuerst aus dem Rucksack */
  gibWeg(id, n); k = platz(p[0], p[1], p[2]); if (hol(p[0], p[1], p[2]) !== B.buendel) { setze(p[0], p[1], p[2], B.buendel); delete truhen[k]; }
  t = truhen[k] || (truhen[k] = {}); t[id] = (t[id] || 0) + n;
  e = (spiel.liegt || (spiel.liegt = [])).filter(function (q) { return q[0] === p[0] && q[1] === p[1] && q[2] === p[2]; })[0]; if (!e) { e = [p[0], p[1], p[2], 0]; spiel.liegt.push(e); } e[3] = spielzeit() + 24;
  if (alt !== null) { if (!e[4]) { e[4] = {}; } e[4][id] = e[4][id] === undefined ? alt : Math.min(e[4][id], alt); }
  ton('nimm'); buendelNeu = true; return true;
}
function buendelNehmen(x, y, z) {
  var k = platz(x, y, z), t = truhen[k], von = {}, d; setze(x, y, z, 0);
  spiel.liegt = (spiel.liegt || []).filter(function (e) { if (e[0] === x && e[1] === y && e[2] === z) { von = e[4] || {}; return false; } return true; });
  if (t) { for (d in t) { if (DING[d] && t[d] > 0) { nimmAuf(d, t[d], von[d]); plus(d, t[d]); } } delete truhen[k]; } ton('nimm');
}
/* Nach einem Tag ist das Bündel weg. sagen: Das Kind ist dabei und erfährt es */
function buendelAufraeumen(sagen) {
  var t = spielzeit(), weg = 0; if (!spiel.liegt || !spiel.liegt.length) { return; }
  spiel.liegt = spiel.liegt.filter(function (e) {
    var da = hol(e[0], e[1], e[2]) === B.buendel; if (da && t < e[3]) { return true; }
    if (da) { setze(e[0], e[1], e[2], 0); funken(e[0] + 0.5, e[1] + 0.3, e[2] + 0.5, '#C9A06B', 6, 1.2); weg++; } if (hol(e[0], e[1], e[2]) !== B.truhe) { delete truhen[platz(e[0], e[1], e[2])]; } return false;
  });
  if (weg && sagen) { melde('Dein Bündel lag einen Tag lang am Boden. Jetzt ist es weg.', 'buendel'); }
}
var buendelNeu = false, liegtZeit = 0;
function liegtTick(dt) {
  liegtZeit += dt; if (liegtZeit < 1) { return; } liegtZeit = 0; buendelAufraeumen(true);
  /* Der Hinweis kommt erst, wenn der Rucksack wieder zu ist. Vorher läge er hinter dem Fenster. Nach dem dritten Mal weiß man es */
  if (buendelNeu && !spielSteht()) { buendelNeu = false; if ((D().liegtTipp || 0) < 3) { D().liegtTipp = (D().liegtTipp || 0) + 1; melde('Das liegt jetzt neben dir am Boden. Einen Tag lang kannst du es wieder aufheben.', 'buendel'); } }
}
/* Wolle zählt in jeder Farbe */
function wolleGesamt() { var k, n = 0; for (k in tasche) { if (DING[k].wolle) { n += habe(k); } } return n; }
function gibWolle(n) { var k, w; for (k in tasche) { if (DING[k] && DING[k].wolle && n > 0) { w = Math.min(n, habe(k)); gibWeg(k, w); n -= w; } } }

/* ---------- Sammelalbum: alles, was man schon einmal im Rucksack hatte ---------- */
var ALBUM = [
  ['Am Strand', ['muschel', 'seestern', 'kiesel', 'stock', 'palmblatt', 'sand'], 'Schau dich am Strand um. Jeden Morgen spült das Meer etwas an.'],
  ['Wiese und Wald', ['apfel', 'beeren', 'blume', 'holz', 'stroh', 'erde', 'lehm'], 'Tippe Bäume, Büsche, Blumen und hohes Gras an.'],
  ['Im Berg', ['stein', 'kohle', 'glitzer'], 'Dafür brauchst du eine Spitzhacke.'],
  ['Altes Geld', null, 'Es steckt tief in der Zeithöhle.'],
  ['Von den Leuten', ['brot', 'fisch', 'muetze', 'seil', 'topf', 'wolleweiss'], 'Frag die Leute auf der Insel. Manches kannst du tauschen, manches kaufen.'],
  ['Papageieninsel', ['orange', 'kokos', 'ananas', 'feder', 'liane', 'bambus', 'tempel', 'stiefel'], 'Dorthin kommst du mit dem Boot.'],
  ['Schildkröteninsel', ['perle', 'moos', 'melone', 'karotte', 'kaktus', 'erdbeere', 'eis', 'drachen', 'marmor', 'goldblock'], 'Auch dorthin bringt dich dein Boot. Im Garten kannst du selbst etwas pflanzen.'],
  ['Sternenwelt', ['stern', 'splitter', 'mond', 'mondfels', 'kristall', 'platte', 'metall', 'leuchte', 'wackel', 'solar', 'keks', 'limo'], 'Dorthin kommst du nur mit einer Rakete. Sie steht auf der Schildkröteninsel.'],
  ['Selbst gebaut', ['bretter', 'werkbank', 'bett', 'tuer', 'zaun', 'tisch', 'truhe', 'glas', 'ziegel', 'putz', 'rot', 'pflaster', 'laterne', 'regal', 'fass', 'schild', 'ofen', 'bank', 'markise', 'dachrot', 'dachorange', 'dachsee', 'dachblau', 'dachlila', 'dachdunkel', 'wollerot', 'wolleorange', 'wollegelb', 'wollegruen', 'wolleblau', 'wollelila', 'wollerosa', 'acker', 'vogelscheuche'], 'In der Werkstatt siehst du, was du dafür brauchst.']
];
function albumGruppen() { return ALBUM.map(function (g) { return g[1] ? g : [g[0], fundListe().map(function (f) { return f[0]; }).reverse(), g[2]]; }); }
function entdeckt(id) { return !!(spiel.entdeckt && spiel.entdeckt[id]); }
function albumStand() { var n = 0, a = 0; albumGruppen().forEach(function (g) { a += g[1].length; n += g[1].filter(entdeckt).length; }); return [n, a]; }
function entdecke(id) {
  var s; if (!spiel.entdeckt) { spiel.entdeckt = {}; } if (spiel.entdeckt[id]) { return; } spiel.entdeckt[id] = 1; if (!spiel.an || !albumGruppen().some(function (g) { return g[1].indexOf(id) >= 0; })) { return; }
  s = albumStand(); melde('Neu im Album: ' + DING[id].n.charAt(0).toUpperCase() + DING[id].n.slice(1), id);
  if (s[0] % 10 === 0 || s[0] === s[1]) { ton('fest'); konfetti(); melde(s[0] === s[1] ? 'Dein Album ist voll! Du hast wirklich alles entdeckt!' : 'Schon ' + s[0] + ' Dinge im Album. Weiter so!', 'stern'); }
}

/* ---------- Bauen an der Werkbank ----------
   [Ergebnis, Anzahl, {Zutaten}, braucht Werkbank]. „wolle“ heißt: egal welche Farbe */
var REZEPT = [
  ['bretter', 4, { holz: 1 }, 0], ['werkbank', 1, { bretter: 4 }, 0], ['stock', 2, { bretter: 1 }, 0], ['bett', 1, { bretter: 4, wolle: 3 }, 1], ['tuer', 1, { bretter: 3 }, 1], ['zaun', 3, { bretter: 1, stock: 1 }, 1], ['tisch', 1, { bretter: 3 }, 1], ['truhe', 1, { bretter: 6 }, 1],
  ['dachorange', 4, { bretter: 2 }, 1], ['dachrot', 4, { bretter: 2 }, 1], ['dachsee', 4, { bretter: 2 }, 1], ['dachblau', 4, { bretter: 2 }, 1], ['dachlila', 4, { bretter: 2 }, 1], ['dachdunkel', 4, { bretter: 2, kohle: 1 }, 1],
  ['glas', 2, { sand: 2, stock: 1 }, 1], ['ziegel', 4, { lehm: 2, stock: 1 }, 1], ['putz', 4, { sand: 2, kiesel: 1 }, 1], ['rot', 4, { lehm: 1, sand: 1, blume: 1 }, 1], ['pflaster', 4, { stein: 2 }, 1], ['laterne', 2, { stock: 2, kohle: 1 }, 1],
  ['regal', 1, { bretter: 5 }, 1], ['bank', 1, { bretter: 2 }, 1], ['markise', 4, { wolle: 2, stock: 1 }, 1], ['seil', 1, { liane: 4 }, 0], ['fass', 1, { bretter: 4 }, 1], ['schild', 1, { bretter: 1, stock: 1 }, 1], ['ofen', 1, { stein: 6 }, 1],
  ['wollerot', 2, { wolleweiss: 2, blume: 1 }, 1], ['wollegelb', 2, { wolleweiss: 2, blume: 1 }, 1], ['wolleblau', 2, { wolleweiss: 2, blume: 1 }, 1], ['wollegruen', 2, { wolleweiss: 2, blume: 1 }, 1], ['wolleorange', 2, { wolleweiss: 2, blume: 1 }, 1], ['wollelila', 2, { wolleweiss: 2, beeren: 2 }, 1], ['wollerosa', 2, { wolleweiss: 2, beeren: 1 }, 1],
  ['acker', 4, { erde: 3, stroh: 1 }, 0], ['marmor', 4, { stein: 2, kiesel: 2 }, 1], ['drachen', 1, { stock: 2, palmblatt: 4, seil: 1 }, 1], ['vogelscheuche', 1, { stock: 2, stroh: 4 }, 1],
  ['platte', 4, { mondfels: 2, mond: 2 }, 1], ['metall', 4, { mondfels: 3, kohle: 1 }, 1], ['leuchte', 2, { splitter: 1, glas: 1 }, 1], ['solar', 1, { metall: 1, glas: 2 }, 1], ['schuessel', 1, { metall: 2, platte: 2 }, 1], ['rumpf', 4, { platte: 4, metall: 1 }, 1], ['bullauge', 1, { rumpf: 1, glas: 1 }, 1], ['duese', 1, { metall: 3, kohle: 2 }, 1]
];
function zutatDa(k, n) { return k === 'wolle' ? wolleGesamt() >= n : habe(k) >= n; }
function kannBauen(r) { var k; for (k in r[2]) { if (!zutatDa(k, r[2][k])) { return false; } } return !r[3] || endlos() || werkbankNah(); }
function werkbankNah() { var a, b, c; for (a = -4; a <= 4; a++) { for (b = -4; b <= 4; b++) { for (c = -1; c < 3; c++) { if (hol(ich.x + a, ich.y + c, ich.z + b) === B.werkbank) { return true; } } } } return false; }
function rezeptBauen(r) { var k; if (!kannBauen(r)) { return false; } for (k in r[2]) { if (k === 'wolle') { gibWolle(r[2][k]); } else { gibWeg(k, r[2][k]); } } nimmAuf(r[0], r[1]); return true; }
