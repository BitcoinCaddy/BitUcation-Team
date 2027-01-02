/* ---------- Die Sternenwelt ----------
   Hier gibt es kein Meer: Sechs Planeten schweben im Nichts, verbunden durch leuchtende Straßen. Unter jedem Planeten liegt harter Fels, durch den
   man nicht graben kann. So fällt niemand hinunter. Der Blitzplanet besteht aus sechs kleinen Inseln, dazwischen laufen Röhren. */
var ORT4 = { hafen: [19, 56], funk: [48, 36], schluessel: [14, 21], wackel: [45, 9], kristall: [80, 18], blitz: [76, 54] };
/* Mitte, Größe, Höhe der Oberfläche und Boden */
var PLANETEN = [
  { x: 19, z: 56, rx: 16, rz: 11.500, y: 11, o: 'mond' }, { x: 48, z: 36, rx: 16.500, rz: 12.500, y: 12, o: 'mond' }, { x: 14, z: 21, rx: 11.500, rz: 11.500, y: 13, o: 'mond' },
  { x: 45, z: 9, rx: 18.500, rz: 7.500, y: 13, o: 'wackel' }, { x: 80, z: 18, rx: 13.500, rz: 13, y: 12, o: 'kristallboden' }
];
var BAUPLATZ4 = [51, 26, 57, 30];
/* Sechs Funkmasten rund um die Station */
var MASTEN = [[48, 25], [60, 31], [60, 41], [48, 47], [36, 41], [36, 31]];
/* Blitzplanet: Name, Mitte, Größe, Farbe der Wolle, Farbe auf Schildern */
var KNOTEN = [['Start', 62, 54, 4.200, 'blau', '#3F92C4'], ['Rot', 71, 45, 3.300, 'rot', '#D9534F'], ['Grün', 71, 63, 3.300, 'gruen', '#5BAE52'], ['Lila', 81, 45, 3.300, 'lila', '#8B6FC0'], ['Rosa', 81, 63, 3.300, 'rosa', '#E88BB4'], ['Limostand', 90, 54, 4.200, 'gelb', '#E0A63A']];
var ROEHREN = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [1, 2, 1], [3, 4, -2]]; /* von, nach, so weit zur Seite gerückt */
/* Zwölf Wortsteine auf dem Schlüsselmond, die ersten sechs reichen für die Kleinen */
var WORTPLATZ = [[8, 17], [20, 16], [6, 23], [19, 21], [12, 29], [22, 25], [15, 18], [9, 20], [17, 30], [5, 19], [23, 20], [10, 25]];
var ZAHLENPLATZ = [[76, 15], [79, 14], [82, 15], [85, 17], [77, 18], [80, 18], [83, 20], [78, 21], [81, 22], [75, 20]];
var LANDEPLATZ = [10, 55], FRACHTPLATZ = [28, 51], RAKETENPLATZ = [21, 14];   /* der letzte liegt auf der Schildkröteninsel */
/* Achterbahn: Höhe über dem Boden, von links nach rechts der Preis im Lauf der Zeit. Vorn geht es flach zurück */
var BAHNPREIS = [1, 1, 2, 2, 3, 5, 7, 8, 7, 5, 3, 2, 2, 3, 3, 4, 6, 8, 10, 11, 10, 7, 4, 3, 3, 4, 5, 6, 7], BAHNX = 31, BAHNZ = [5, 12];

/* Die Rakete als Bauplan: [x, y, z, Block], Mitte bei 0, 0 */
var RAKETENTEILE = (function () {
  var l = [], y, x, z, b; [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (p) { l.push([p[0], 0, p[1], 'duese']); }); [[2, 0], [-2, 0], [0, -2]].forEach(function (p) { l.push([p[0], 0, p[1], 'rot'], [p[0], 1, p[1], 'rot']); });
  for (y = 1; y < 7; y++) { for (z = -1; z < 2; z++) { for (x = -1; x < 2; x++) { if (!x && !z) { continue; } b = y === 5 ? 'rot' : (y === 2 || y === 4) && !x && z === 1 || y === 4 && !z ? 'bullauge' : 'rumpf'; l.push([x, y, z, b]); } } }
  [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (p) { l.push([p[0], 7, p[1], 'rot']); }); l.push([0, 8, 0, 'rot'], [0, 9, 0, 'leuchte']); return l;
})();
function raketenPlan(ort, y) { return RAKETENTEILE.map(function (t) { return [ort[0] + t[0], y + t[1], ort[1] + t[2], t[3]]; }); }
function raketeStellen(ort, y, da) { raketenPlan(ort, y).forEach(function (p) { setze(p[0], p[1], p[2], da ? B[p[3]] : 0); }); }

/* Wohnkapsel: weiße Wände mit runden Ecken, flaches Dach mit Lichtband. Tür nach Süden */
function kapsel(name, x, z, b, t, g, o) {
  var a, c, k, x1 = x + b - 1, z1 = z + t - 1, ecke; fuelle(x - 1, g, z - 1, x1 + 1, g + 6, z1 + 1, 0); fuelle(x, g - 1, z, x1, g - 1, z1, B.metall);
  for (c = z; c <= z1; c++) { for (a = x; a <= x1; a++) {
    ecke = (a === x || a === x1) && (c === z || c === z1); if (a === x || a === x1 || c === z || c === z1) { for (k = 0; k < 3; k++) { setze(a, g + k, c, ecke && k === 2 ? 0 : B[k === 1 && !ecke && (a + c) % 3 === 0 ? 'bullauge' : 'rumpf']); } }
    if (!ecke) { setze(a, g + 3, c, B[(o.streif || 0) && a === x + Math.floor(b / 2) ? 'leuchte' : o.dach || 'platte']); }
  } }
  setze(x + o.tuer, g, z1, B.tuer); setze(x + o.tuer, g + 1, z1, B.tueroben); setze(x + o.tuer, g + 2, z1, B.rumpf); TUERFARBE[platz(x + o.tuer, g, z1)] = o.farbe; if (name) { besitz(name, x - 1, z - 1, x1 + 1, z1 + 1); }
}
/* Eine Sternenstraße, drei Felder breit. Was schon Boden ist, bleibt */
function sternenstrasse(a, b) {
  var n = Math.ceil(Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) * 2), i, dx, dz, x, y, z, c, frei; for (i = 0; i <= n; i++) { for (dz = -1; dz < 2; dz++) { for (dx = -1; dx < 2; dx++) { if (dx && dz) { continue; } x = Math.round(mitte(a[0], b[0], i / n)) + dx; z = Math.round(mitte(a[1], b[1], i / n)) + dz; y = Math.round(mitte(a[2], b[2], i / n)); frei = true; for (c = 1; c < H; c++) { if (hol(x, c, z) && hol(x, c, z) !== B.sternenweg) { frei = false; } if (hol(x, c, z) === B.sternenweg) { frei = false; } } if (frei) { setze(x, y, z, B.sternenweg); geschuetzt[x + z * W] = BESITZER.indexOf('Dorf'); } } } }
}
/* Zuckerwattebaum */
function wattebaum(x, z, g, f) { var a, b, c; fuelle(x, g, z, x, g + 2, z, B.stuetze); for (a = -2; a < 3; a++) { for (b = -2; b < 3; b++) { for (c = 0; c < 4; c++) { if (a * a + b * b + (c - 1.500) * (c - 1.500) * 1.600 < 5.600) { setze(x + a, g + 3 + c, z + b, B[f]); } } } } }
/* Wo läuft die Bahn? Liste aus [x, Höhe, z], erst hinten der Preis, dann vorn zurück */
function bahnPunkte() { var l = [], i, n = BAHNPREIS.length, g = 14; for (i = 0; i < n; i++) { l.push([BAHNX + i, g + BAHNPREIS[i], BAHNZ[0]]); } for (i = BAHNZ[0] + 1; i < BAHNZ[1]; i++) { l.push([BAHNX + n, g + BAHNPREIS[n - 1] - (i - BAHNZ[0]), i]); } for (i = n - 1; i >= 0; i--) { l.push([BAHNX + i, g + 1, BAHNZ[1]]); } for (i = BAHNZ[1] - 1; i > BAHNZ[0]; i--) { l.push([BAHNX - 1, g + 1, i]); } return l; }
/* Felder einer Blitzröhre zwischen zwei Knoten */
function roehrenFelder(r) {
  var a = KNOTEN[r[0]], b = KNOTEN[r[1]], l = [], ge = {}, n = Math.ceil(Math.max(Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2])) * 2), i, x, z, q, s = r[2] || 0; function in1(k) { return Math.sqrt((x - k[1]) * (x - k[1]) + (z - k[2]) * (z - k[2])) < k[3] - 0.200; }
  for (i = 0; i <= n; i++) { for (q = 0; q < 4; q++) { x = Math.round(mitte(a[1], b[1], i / n)) + s + (q & 1); z = Math.round(mitte(a[2], b[2], i / n)) + (q >> 1); if (!in1(a) && !in1(b) && !ge[x + '/' + z]) { ge[x + '/' + z] = 1; l.push([x, z]); } } } return l;
}

function inselBauen4() {
  var z1 = wuerfel(4096), x, y, z, i, r, h, d, k, p, g, o, n, hoehe = new Int8Array(LAGE), wem = new Uint8Array(LAGE);
  leeren(welt); leeren(geschuetzt); BESITZER.length = 1; TUERFARBE = {}; SOCKEL.length = 0; besitz('Dorf', 0, 0, 0, 0);
  /* 1. Die Planeten: oben flach, unten spitz wie ein Eiszapfen */
  for (z = 0; z < T; z++) { for (x = 0; x < W; x++) {
    for (i = 0; i < PLANETEN.length; i++) {
      p = PLANETEN[i]; r = Math.sqrt(Math.pow((x - p.x) / p.rx, 2) + Math.pow((z - p.z) / p.rz, 2)) + (rauschen(x / 4, z / 4, 301 + i) - 0.5) * 0.2; if (r >= 1) { continue; }
      h = p.y; if (i === 4 && z < 12 && r < 0.9) { h += Math.floor(klemme((12 - z) * 0.6, 0, 3) * rauschen(x / 4, z / 4, 311) * 1.8); }
      hoehe[x + z * W] = h; wem[x + z * W] = i + 1; d = Math.max(1, Math.floor(1 + (1 - r) * 9 + rauschen(x / 3, z / 3, 320) * 2.5)); for (y = h; y >= Math.max(1, h - d); y--) { setze(x, y, z, y === h && d > 0 ? B[p.o] : y > h - 3 && y > h - d ? B.mondfels : B.tief); }
    }
  } }
  /* Krater auf dem Schlüsselmond und am Raketenhafen */
  [[8, 17, 2.600, 2], [21, 17, 2, 1], [12, 28, 2.400, 1], [31, 61, 2, 1], [6, 61, 1.700, 1]].forEach(function (q) { for (z = -4; z < 5; z++) { for (x = -4; x < 5; x++) { r = Math.sqrt(x * x + z * z); k = q[0] + x + (q[1] + z) * W; if (!wem[k] || r > q[2] + 1.200) { continue; } h = hoehe[k]; if (r <= q[2]) { n = r < q[2] - 1 ? q[3] : 1; for (i = 0; i < n; i++) { if (hol(q[0] + x, h - i - 1, q[1] + z) !== 0) { setze(q[0] + x, h - i, q[1] + z, 0); } } if (hol(q[0] + x, h - n, q[1] + z) === B.mondfels) { setze(q[0] + x, h - n, q[1] + z, B.mond); } } else { setze(q[0] + x, h + 1, q[1] + z, B.mond); } } } });
  /* 2. Blitzplanet: sechs kleine Inseln */
  KNOTEN.forEach(function (q, j) { for (z = -5; z < 6; z++) { for (x = -5; x < 6; x++) { r = Math.sqrt(x * x + z * z); if (r > q[3]) { continue; } h = 11; d = Math.floor(2 + (1 - r / q[3]) * 5 + rauschen(q[1] + x, q[2] + z, 330) * 1.500); for (y = h; y > h - d; y--) { setze(q[1] + x, y, q[2] + z, y === h ? B[r < 1.200 ? 'leuchte' : r > q[3] - 1 ? 'wolle' + q[4] : 'metall'] : y > h - 2 && r < q[3] - 1 ? B.mondfels : B.tief); } } } besitz('Dorf', q[1] - 5, q[2] - 5, q[1] + 5, q[2] + 5); });
  ROEHREN.forEach(function (r2) { roehrenFelder(r2).forEach(function (f) { setze(f[0], 11, f[1], B.rohr); geschuetzt[f[0] + f[1] * W] = BESITZER.indexOf('Dorf'); }); });
  setze(90, 12, 52, B.limostand); setze(91, 12, 52, B.limostand); setze(88, 12, 52, B.laterne); setze(64, 12, 52, B.pult); setze(60, 12, 53, B.schuessel);

  /* 3. Raketenhafen */
  g = 12; function kreis(cx, cz, r0, y0, fn) { for (z = -Math.ceil(r0); z <= Math.ceil(r0); z++) { for (x = -Math.ceil(r0); x <= Math.ceil(r0); x++) { r = Math.sqrt(x * x + z * z); if (r <= r0 && hol(cx + x, y0, cz + z)) { fn(cx + x, cz + z, r); } } } }
  kreis(LANDEPLATZ[0], LANDEPLATZ[1], 4.600, 11, function (a, b, q) { setze(a, 11, b, B[q > 3.700 && (a + b) % 2 ? 'leuchte' : q > 3.700 ? 'metall' : 'platte']); }); besitz('Dorf', LANDEPLATZ[0] - 4, LANDEPLATZ[1] - 4, LANDEPLATZ[0] + 4, LANDEPLATZ[1] + 4);
  kreis(FRACHTPLATZ[0], FRACHTPLATZ[1], 4, 11, function (a, b, q) { setze(a, 11, b, B[q > 3.100 && (a + b) % 2 ? 'leuchte' : 'metall']); }); besitz('Dorf', FRACHTPLATZ[0] - 4, FRACHTPLATZ[1] - 4, FRACHTPLATZ[0] + 4, FRACHTPLATZ[1] + 4);
  fuelle(19, 11, 56, 29, 11, 61, B.platte); for (x = 19; x < 30; x++) { for (z = 56; z < 62; z++) { if (!wem[x + z * W]) { setze(x, 11, z, 0); } } } besitz('Dorf', 19, 56, 29, 61);
  kapsel('Noa', 16, 47, 6, 5, g, { tuer: 2, farbe: '#7564AB', dach: 'dachlila' }); setze(17, g, 48, B.bettkopf); setze(17, g, 49, B.bettfuss); setze(20, g, 48, B.pult); setze(19, g, 48, B.regal);
  fuelle(23, g, 46, 24, g + 4, 47, B.rumpf); fuelle(22, g + 5, 45, 25, g + 5, 48, B.metall); fuelle(22, g + 6, 45, 25, g + 6, 48, B.glas); fuelle(23, g + 6, 46, 24, g + 6, 47, 0); fuelle(22, g + 7, 45, 25, g + 7, 48, B.dachrot); setze(23, g + 8, 46, B.mastspitze); besitz('Dorf', 22, 45, 25, 48);
  [[16, 59], [18, 54], [31, 56]].forEach(function (q) { setze(q[0], g, q[1], B.zaun); setze(q[0], g + 1, q[1], B.laterne); }); setze(5, g, 58, B.fass); setze(6, g, 59, B.fass); setze(5, g, 57, B.fass); setze(12, g, 62, B.solar); setze(14, g, 62, B.solar);

  /* 4. Funkstation: runder Platz mit großer Antenne, Kapseln und Gewächshaus */
  g = 13; kreis(48, 36, 6.300, 12, function (a, b, q) { setze(a, 12, b, B[q > 5.400 ? 'metall' : q < 1.800 ? 'metall' : (a + b) % 6 === 0 && q > 3 ? 'leuchte' : 'platte']); }); besitz('Dorf', 42, 30, 54, 42);
  fuelle(48, g, 36, 48, g + 4, 36, B.stuetze); setze(48, g + 5, 36, B.schuessel); [[47, 36], [49, 36], [48, 35], [48, 37]].forEach(function (q) { setze(q[0], g, q[1], B.platte); });
  MASTEN.forEach(function (q) { setze(q[0], 12, q[1], B.metall); setze(q[0], g, q[1], B.mast); setze(q[0], g + 1, q[1], B.mast); setze(q[0], g + 2, q[1], B.mastspitze); besitz('Dorf', q[0] - 1, q[1] - 1, q[0] + 1, q[1] + 1); });
  kapsel('', 38, 43, 7, 5, g, { tuer: 3, farbe: '#ED7807', dach: 'dachorange', streif: 1 }); setze(39, g, 44, B.bettkopf); setze(39, g, 45, B.bettfuss); setze(43, g, 44, B.werkbank); setze(43, g, 46, B.truhe); setze(41, g, 44, B.laterne);
  /* Vor der Tür ist der Planet zu Ende: eine Terrasse mit Geländer und Blick in die Sterne */
  fuelle(38, 11, 48, 43, 11, 50, B.tief); fuelle(38, 12, 48, 43, 12, 50, B.platte); for (x = 38; x < 44; x++) { setze(x, g, 50, B.zaun); } setze(38, g, 48, B.zaun); setze(38, g, 49, B.zaun); setze(43, g, 49, B.zaun); setze(38, g + 1, 50, B.laterne); setze(43, g + 1, 50, B.laterne); setze(39, g, 49, B.bank);
  kapsel('Ada', 38, 32, 7, 6, g, { tuer: 3, farbe: '#5BB3D0', dach: 'dachblau' }); setze(39, g, 33, B.ofen); setze(41, g, 33, B.tisch); setze(41, g + 1, 33, B.brotkorb); setze(43, g, 33, B.bettkopf); setze(43, g, 34, B.bettfuss); setze(39, g, 35, B.laterne);
  /* Gewächshaus: innen Wiese und Beete, außen Glas */
  for (z = 33; z < 40; z++) { for (x = 55; x < 62; x++) { o = x === 55 || x === 61 || z === 33 || z === 39; setze(x, 12, z, B[o ? 'metall' : (x + z) % 3 ? 'gras' : 'acker']); fuelle(x, g, z, x, g + 5, z, 0); if (o) { fuelle(x, g, z, x, g + 2, z, B[(x === 55 || x === 61) && (z === 33 || z === 39) ? 'rumpf' : 'glas']); } else { setze(x, g + 3, z, B.glas); } } } setze(58, g, 39, B.tuer); setze(58, g + 1, 39, B.tueroben); setze(58, g + 2, 39, B.rumpf); TUERFARBE[platz(58, g, 39)] = '#5BAE52'; besitz('Mila', 54, 32, 62, 40);
  [[56, 34, 'erdbeere'], [57, 35, 'karotte'], [59, 34, 'blumerot'], [60, 35, 'karotte'], [56, 37, 'blumegelb'], [60, 38, 'erdbeere'], [59, 37, 'halme']].forEach(function (q) { setze(q[0], g, q[1], B[q[2]]); }); setze(57, g, 38, B.laterne);
  [[44, 29], [52, 43], [55, 43]].forEach(function (q) { if (hol(q[0], 12, q[1])) { setze(q[0], g, q[1], B.zaun); setze(q[0], g + 1, q[1], B.laterne); } }); setze(45, g, 41, B.bank); setze(51, g, 41, B.bank); setze(52, g, 32, B.pult); setze(49, g, 31, B.tafel);

  /* 5. Schlüsselmond: ein riesiges Schlüsselloch, Quibus Kapsel und Krümels Hütte */
  g = 14; for (y = 0; y < 8; y++) { for (x = -4; x < 5; x++) { r = Math.sqrt(x * x + (y - 5) * (y - 5)); o = r < 1.700 || (y < 4 && Math.abs(x) < 1 + (3 - y) * 0.250); if (Math.abs(x) < 4 - (y > 6 ? 1 : 0)) { setze(14 + x, g + y, 12, o ? 0 : B[(r < 2.700 && y > 2) || (y < 4 && Math.abs(x) < 2) ? 'goldblock' : 'mondfels']); } } } besitz('Dorf', 9, 11, 19, 13);
  kapsel('Quibu', 16, 22, 6, 5, g, { tuer: 2, farbe: '#5BAE52', dach: 'wollegruen' }); setze(17, g, 23, B.bettkopf); setze(17, g, 24, B.bettfuss); setze(20, g, 23, B.fass); setze(19, g, 23, B.laterne); setze(9, g, 27, B.hundehuette);
  [[12, 23], [22, 28], [6, 15]].forEach(function (q) { if (wem[q[0] + q[1] * W] === 3) { y = boden(q[0], q[1]); setze(q[0], y, q[1], B.zaun); setze(q[0], y + 1, q[1], B.laterne); } });

  /* 6. Wackelplanet: Achterbahn, Zuckerwattebäume und Klunkers Bude */
  g = 14; n = bahnPunkte(); n.forEach(function (q) { for (y = g; y < q[1]; y++) { if (hol(q[0], 13, q[2])) { setze(q[0], y, q[2], (q[0] + q[2]) % 2 && q[1] - g > 2 && y < q[1] - 1 ? 0 : B.stuetze); } } setze(q[0], q[1], q[2], B.schiene); geschuetzt[q[0] + q[2] * W] = BESITZER.indexOf('Dorf'); });
  GRUND = 13; marktstand(43, 9, 'stoffgelb', 'stoffrot', 'korb'); GRUND = 11; besitz('Käpt’n Klunker', 42, 7, 47, 10); setze(49, g, 9, B.pult); setze(40, g, 9, B.bank); [[34, 14, 'wollerosa'], [57, 14, 'wollegelb']].forEach(function (q) { if (hol(q[0], 13, q[1])) { wattebaum(q[0], q[1], g, q[2]); } });
  /* Zwischen den Schienen nur niedrige Lollis, damit man die Bahn dahinter sieht */
  [[34, 8, 'wolleblau'], [37, 9, 'wollerosa'], [53, 8, 'wollegelb'], [56, 9, 'wolleblau'], [58, 7, 'wollerosa'], [39, 7, 'wollegelb']].forEach(function (q) { if (hol(q[0], 13, q[1])) { setze(q[0], g, q[1], B.stuetze); setze(q[0], g + 1, q[1], B[q[2]]); } }); [[38, 14], [52, 14]].forEach(function (q) { if (hol(q[0], 13, q[1])) { setze(q[0], g, q[1], B.zaun); setze(q[0], g + 1, q[1], B.laterne); } });

  /* 7. Kristallplanet: Zahlensteine in der Mitte, Windräder und Sonnendächer am Rand */
  g = 13; ZAHLENPLATZ.forEach(function (q) { setze(q[0], g, q[1], B.zahlenstein); }); besitz('Dorf', 74, 13, 86, 23); [[88, 14], [91, 19], [88, 23]].forEach(function (q) { if (hol(q[0], 12, q[1])) { y = boden(q[0], q[1]); fuelle(q[0], y, q[1], q[0], y + 4, q[1], B.stuetze); besitz('Dorf', q[0], q[1], q[0], q[1]); } }); [[71, 14], [71, 16], [71, 18]].forEach(function (q) { if (hol(q[0], 12, q[1])) { setze(q[0], boden(q[0], q[1]), q[1], B.solar); } });
  [[73, 24], [84, 25], [87, 11]].forEach(function (q) { if (hol(q[0], 12, q[1])) { y = boden(q[0], q[1]); setze(q[0], y, q[1], B.zaun); setze(q[0], y + 1, q[1], B.laterne); } });

  /* 8. Sternenstraßen */
  sternenstrasse([29, 48, 11], [37, 43, 12]); sternenstrasse([36, 29, 12], [23, 24, 13]); sternenstrasse([46, 25, 12], [46, 15, 13]); sternenstrasse([61, 30, 12], [70, 23, 12]); sternenstrasse([56, 45, 12], [60, 51, 11]); sternenstrasse([22, 14, 13], [30, 10, 13]); sternenstrasse([61, 9, 13], [69, 13, 12]); sternenstrasse([82, 29, 12], [82, 42, 11]); sternenstrasse([12, 30, 13], [14, 46, 11]);

  /* 9. Kristalle, Sternsplitter und Steine */
  for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) {
    i = wem[x + z * W]; if (!i || geschuetzt[x + z * W]) { continue; } y = boden(x, z); if (hol(x, y, z) || y > 20) { continue; } r = z1(); d = hol(x, y - 1, z); if (x >= BAUPLATZ4[0] && x <= BAUPLATZ4[2] && z >= BAUPLATZ4[1] && z <= BAUPLATZ4[3]) { continue; }
    if (i === 5) { if (r < 0.090) { setze(x, y, z, B.kristall); } else if (r < 0.105) { setze(x, y, z, B.splitter); } } else if (d === B.mond) { if (r < 0.022) { setze(x, y, z, B.mondfels); if (r < 0.007) { setze(x, y + 1, z, B.mondfels); } } else if (r < 0.034) { setze(x, y, z, B.splitter); } else if (r < 0.040) { setze(x, y, z, B.kristall); } } else if (d === B.wackel && r < 0.03) { setze(x, y, z, B.splitter); }
  } }
  setze(4, boden(4, 21), 21, B.truhe); setze(92, boden(92, 17) > 3 ? boden(92, 17) : 13, 17, boden(92, 17) > 3 ? B.truhe : 0);
}
