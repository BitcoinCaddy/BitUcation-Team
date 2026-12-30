/* ---------- Die Schildkröteninsel ----------
   Von oben sieht sie aus wie eine Schildkröte: Der Panzer ist ein Hügel aus Platten, die wie Stufen übereinanderliegen. Dazu kommen Kopf,
   vier Flossen und ein Schwanz. Vor dem Kopf schwimmt eine kleine Schildkröte, dorthin kommt man nur übers Wasser. */
var ORT3 = {
  hafen: [44, 58], platz: [44, 46], eis: [37, 51], wechsel: [54, 49], huette: [61, 46], ada: [31, 47], garten: [20, 52], yara: [16, 45], bank: [35, 37], wolle: [50, 36], turm: [42, 25], werkhof: [67, 55], warte: [79, 31], villa: [65, 18], baby: [88, 50]
};
var BAUPLATZ3 = [55, 34, 65, 39];
/* Mitte und Höhe der Panzerplatten */
var PLATTEN = [[19, 42, 0], [31, 47, 0], [44, 49, 0], [57, 47, 0], [68, 40, 0], [21, 30, 1], [35, 33, 2], [49, 33, 2], [62, 31, 1], [28, 20, 3], [42, 19, 5], [56, 20, 3], [66, 23, 1]];
var TURM = [42, 20], WARTE = [81, 28], TILDAPLATZ = [77, 35];
/* Beete: linke hintere Ecke. Die ersten sechs gehören dem Kind, jedes hat vier Felder */
var BEETE = [[14, 49], [18, 49], [22, 49], [14, 54], [18, 54], [22, 54]], BENSBEETE = [[26, 49], [26, 53]];
var STATIONEN = [['st_schneiden', 61], ['st_kleben', 64], ['st_malen', 67], ['st_knoten', 70]], STATIONZ = 55;
var DACHWOLLE = [], DACHWERK = [], DACHVILLA = [];

/* Wie weit ist es bis zum Ufer? Unter null ist Land */
function schildkroete(x, z) {
  function oval(cx, cz, rx, rz) { return (Math.sqrt(Math.pow((x - cx) / rx, 2) + Math.pow((z - cz) / rz, 2)) - 1) * Math.min(rx, rz); }
  function arm(x0, z0, x1, z1, r0, r1) { var dx = x1 - x0, dz = z1 - z0, t = klemme(((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz), 0, 1), a = x - x0 - dx * t, b = z - z0 - dz * t; return Math.sqrt(a * a + b * b) - mitte(r0, r1, t); }
  return Math.min(oval(43, 34, 29, 21), oval(79, 30, 8.6, 8.4), oval(71, 31, 6.5, 6), oval(67, 54, 11, 7.4), arm(70, 56, 80, 64, 5, 2.4), oval(65, 14, 9, 6.6), arm(68, 12, 78, 5, 4.4, 2), oval(20, 53, 11, 7.6), arm(16, 55, 7, 62, 5, 2.4), oval(22, 15, 7, 5.4), arm(20, 14, 12, 7, 3.6, 1.8), arm(14, 34, 4.5, 36, 3.4, 1.3));
}
function kleineSchildkroete(x, z) {
  function rund(cx, cz, r) { return Math.sqrt((x - cx) * (x - cx) + (z - cz) * (z - cz)) - r; }
  return Math.min((Math.sqrt(Math.pow((x - 88) / 4.4, 2) + Math.pow((z - 50) / 3.5, 2)) - 1) * 3.5, rund(92, 49, 1.6), rund(85, 46.7, 1.3), rund(90.5, 46.7, 1.3), rund(85, 53.4, 1.3), rund(90.5, 53.4, 1.3), rund(83.2, 50.3, 0.9));
}
function aufPanzer(x, z) { return Math.sqrt(Math.pow((x - 43) / 29, 2) + Math.pow((z - 34) / 21, 2)); }
/* Häuser rechnen mit der Höhe des Flachlands. Für eine Stufe weiter oben tun wir kurz so, als läge das Flachland dort */
function aufHoehe(h, tu) { var alt = GRUND; GRUND = h; tu(); GRUND = alt; }

function inselBauen3() {
  var z1 = wuerfel(3150), hoehe = new Int8Array(LAGE), rand = new Uint8Array(LAGE), x, z, y, d, h, r, i, p, g = GRUND + 1, naehe, frei, k;
  leeren(welt); leeren(geschuetzt); BESITZER.length = 1; TUERFARBE = {}; SOCKEL.length = 0; DACHWOLLE = []; DACHWERK = []; DACHVILLA = [];
  naehe = function (a, b) { var m = 99, q, o; for (q in ORT3) { o = ORT3[q]; m = Math.min(m, Math.sqrt((o[0] - a) * (o[0] - a) + (o[1] - b) * (o[1] - b))); } return m; };

  /* 1. Form der Insel */
  for (z = 0; z < T; z++) { for (x = 0; x < W; x++) {
    d = schildkroete(x, z) + (rauschen(x / 6, z / 6, 201) - 0.5) * 1.3 + (rauschen(x / 2.6, z / 2.6, 202) - 0.5) * 0.5; r = kleineSchildkroete(x, z);
    h = d < -1.5 ? GRUND : d < 0.4 ? 10 : d < 1.7 ? 9 : d < 3 ? 8 : Math.max(3, Math.floor(8 - (d - 3) * 0.9)); if (r < 4) { h = Math.max(h, r < -2.4 ? GRUND + 1 : r < -1.1 ? GRUND : r < 0.2 ? 10 : r < 1.4 ? 8 : 5); }
    if (aufPanzer(x, z) < 0.9 && d < -1.5) { /* Auf dem Panzer: die nächste Platte bestimmt die Höhe, zwischen zwei Platten läuft ein heller Rand */
      p = [99, 99, 0]; PLATTEN.forEach(function (q) { var a = Math.sqrt(Math.pow(q[0] - x, 2) + Math.pow((q[1] - z) * 1.15, 2)); if (a < p[0]) { p[1] = p[0]; p[0] = a; p[2] = q[2]; } else if (a < p[1]) { p[1] = a; } }); h = GRUND + p[2]; rand[x + z * W] = p[1] - p[0] < 1.9 || (aufPanzer(x, z) > 0.845) ? 2 : 1;
    }
    hoehe[x + z * W] = h;
  } }
  /* Ebene Flächen: x0, z0, x1, z1, Höhe */
  [[26, 26, 42, 38, GRUND + 2], [44, 27, 66, 37, GRUND + 2], [22, 40, 66, 53, GRUND], [11, 38, 22, 46, GRUND], [12, 47, 29, 57, GRUND], [59, 49, 75, 58, GRUND], [59, 8, 71, 19, GRUND], [73, 24, 85, 37, GRUND]].forEach(function (q) { for (z = q[1]; z <= q[3]; z++) { for (x = q[0]; x <= q[2]; x++) { p = x + z * W; if (hoehe[p] > 9 && (q[4] === GRUND || aufPanzer(x, z) < 0.88)) { hoehe[p] = q[4]; } } } });
  for (z = -7; z < 8; z++) { for (x = -7; x < 8; x++) { if (x * x + z * z < 46) { hoehe[TURM[0] + x + (TURM[1] + z) * W] = GRUND + 5; } } }
  for (i = 0; i < 9; i++) { for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) { p = x + z * W; if (hoehe[p] > GRUND) { h = Math.min(hoehe[p - 1], hoehe[p + 1], hoehe[p - W], hoehe[p + W]); if (hoehe[p] > h + 1) { hoehe[p] = Math.max(GRUND, h + 1); } } } } }

  /* 2. Schichten. Der Panzer ist mit Moos bewachsen */
  for (z = 0; z < T; z++) { for (x = 0; x < W; x++) {
    h = hoehe[x + z * W]; r = kleineSchildkroete(x, z);
    for (y = 0; y <= Math.max(h, MEER); y++) { setze(x, y, z, y > h ? B.wasser : y === 0 ? B.tief : h <= 10 ? (y > h - 3 ? B.sand : B.stein) : y === h ? (rand[x + z * W] === 1 || (r < -1.1 && rauschen(x / 2, z / 2, 203) > 0.3) ? B.moos : rand[x + z * W] === 2 ? B.weg : B.gras) : y > h - 3 ? B.erde : B.stein); }
  } }

  /* 3. Wege */
  wegLegen([[44, 55], [44, 51]]); wegLegen([[39, 46], [32, 48], [25, 46], [18, 46]]); wegLegen([[49, 47], [57, 49], [62, 48], [65, 51]]); wegLegen([[42, 41], [38, 39], [36, 37]]); wegLegen([[46, 41], [49, 38], [50, 36]]); wegLegen([[43, 39], [43, 32], [42, 26]]);
  wegLegen([[51, 36], [60, 34], [68, 33], [75, 32]]); wegLegen([[66, 32], [66, 24], [65, 18]]); wegLegen([[24, 46], [21, 38], [23, 28], [28, 22]]); wegLegen([[20, 34], [12, 34]]);

  /* 4. Perlenplatz mit Brotstand, Eisdiele und Wechselstube */
  for (z = 41; z < 52; z++) { for (x = 38; x < 51; x++) { if (Math.pow((x - 44) / 6.4, 2) + Math.pow((z - 46) / 5.2, 2) < 1.05) { setze(x, GRUND, z, B.pflaster); } } }
  besitz('Dorf', 37, 40, 51, 52); marktstand(39, 43, 'stoffsee', 'stoffweiss', 'brotkorb'); setze(44, g, 45, B.glocke); setze(47, g, 42, B.tafel); setze(41, g, 49, B.bank); setze(47, g, 49, B.bank); setze(49, g, 46, B.bank);
  [[38, 47], [50, 44], [42, 51], [46, 41]].forEach(function (q) { setze(q[0], g, q[1], B.zaun); setze(q[0], g + 1, q[1], B.laterne); });
  for (i = 0; i < 4; i++) { setze(34 + i, g, 51, B.eistheke); [50, 51].forEach(function (a) { setze(34 + i, g + 2, a, B[i % 2 ? 'stoffweiss' : 'stoffrot']); }); } [[34, 50], [37, 50]].forEach(function (q) { setze(q[0], g, q[1], B.zaun); setze(q[0], g + 1, q[1], B.zaun); }); [34, 37].forEach(function (a) { setze(a, g + 1, 51, B.zaun); }); besitz('Käpt’n Klunker', 33, 49, 38, 52);
  for (x = 52; x < 58; x++) { for (y = 0; y < 3; y++) { setze(x, g + y, 45, B[y === 1 && (x === 53 || x === 56) ? 'glas' : 'bretter']); } for (z = 44; z < 47; z++) { setze(x, g + 3, z, B.dachorange); } } [52, 57].forEach(function (a) { fuelle(a, g, 46, a, g + 2, 46, B.stamm); }); fuelle(53, GRUND, 46, 56, GRUND, 48, B.bretter);
  [53, 54, 55].forEach(function (a) { setze(a, g, 48, B.wechseltisch); }); setze(56, g, 48, B.kurstafel); setze(56, g, 46, B.fass); setze(53, g, 46, B.truhe); besitz('Sami', 51, 44, 58, 48);

  /* 5. Häuser im Tal: Bäckerei, Yaras Haus und die Hütte für das Kind */
  haus('Ada', 27, 40, 8, 6, { wand: 'rot', eck: 'stamm', dach: 'dachblau', tuer: 4, fenster: [2, 6], schlot: 1, tuerfarbe: '#5BB3D0' });
  setze(28, g, 41, B.ofen); setze(30, g, 41, B.tisch); setze(30, g + 1, 41, B.brotkorb); setze(33, g, 41, B.bettkopf); setze(33, g, 42, B.bettfuss); setze(28, g, 43, B.fass); setze(31, g, 41, B.regal);
  haus('Yara', 13, 39, 7, 6, { wand: 'bretter', eck: 'stamm', dach: 'dachsee', tuer: 3, fenster: [1, 5], tuerfarbe: '#4E8F3A' });
  setze(14, g, 40, B.bettkopf); setze(14, g, 41, B.bettfuss); setze(18, g, 40, B.korb); setze(17, g, 40, B.fass); setze(18, g, 42, B.tisch); setze(18, g + 1, 42, B.laterne);
  haus('', 59, 41, 6, 5, { wand: 'bretter', eck: 'stamm', dach: 'stroh', tuer: 2, fenster: [4], tuerfarbe: '#ED7807' });
  setze(60, g, 42, B.bettkopf); setze(60, g, 43, B.bettfuss); setze(63, g, 42, B.werkbank); setze(63, g, 44, B.truhe); setze(62, g, 42, B.laterne); setze(65, g, 47, B.bank);

  /* 6. Auf der mittleren Stufe: die Bank und das Haus von Frau Wolle */
  aufHoehe(GRUND + 2, function () {
    haus('Frau Taler', 30, 28, 11, 8, { wand: 'marmor', eck: 'marmor', dach: 'dachblau', dielen: 'pflaster', tuer: 5, fenster: [2, 8], tuerfarbe: '#2C6FA8' });
    haus('Frau Wolle', 46, 29, 8, 6, { wand: 'putz', eck: 'stamm', dach: 'dachlila', tuer: 3, fenster: [1, 5], tuerfarbe: '#8C4A7A' });
  });
  p = g + 2; [31, 33, 37, 39].forEach(function (a) { fuelle(a, p, 37, a, p + 2, 37, B.marmor); }); for (x = 30; x < 41; x++) { setze(x, p + 3, 37, B.marmor); setze(x, p + 3, 36, B.marmor); } besitz('Frau Taler', 29, 27, 41, 37);
  for (x = 33; x < 39; x++) { setze(x, p, 32, B.schalter); } setze(31, p, 29, B.tresor); setze(32, p, 29, B.tresor); setze(31, p + 1, 29, B.marmor); setze(32, p + 1, 29, B.marmor); setze(39, p, 29, B.regal); setze(38, p, 29, B.regal); setze(35, p, 29, B.tisch); setze(35, p + 1, 29, B.laterne); setze(31, p, 34, B.bank); setze(39, p, 34, B.laterne);
  setze(47, p, 30, B.bettkopf); setze(47, p, 31, B.bettfuss); setze(52, p, 30, B.regal); setze(51, p, 30, B.fass); setze(52, p, 32, B.tisch); setze(52, p + 1, 32, B.laterne); setze(49, p, 30, B.wollerosa); setze(50, p, 30, B.wolleweiss);
  for (z = 28; z < 37; z++) { for (x = 45; x < 55; x++) { for (y = p + 3; y < p + 9; y++) { if (hol(x, y, z) === B.dachlila) { DACHWOLLE.push([x, y, z, 'dachlila']); } } } }

  /* 7. Der Münzturm ganz oben */
  h = GRUND + 5;
  for (z = -5; z < 6; z++) { for (x = -5; x < 6; x++) {
    r = Math.sqrt(x * x + z * z); if (r > 5.3) { continue; } d = TURM[0] + x; i = TURM[1] + z; fuelle(d, h + 1, i, d, H - 1, i, 0); setze(d, h, i, B[r < 3.6 ? 'marmor' : 'pflaster']);
    if (r >= 3.6 && r < 4.7) { for (y = 1; y < 8; y++) { setze(d, h + y, i, B[y === 2 && (!z || !x) && z < 3 ? 'glas' : 'marmor']); } } if (r < 4.7) { setze(d, h + 8, i, B[r < 3.6 ? 'dachdunkel' : 'marmor']); } if (r >= 3.6 && r < 4.7 && (x + z) % 2 === 0) { setze(d, h + 9, i, B.marmor); }
  } }
  setze(TURM[0], h + 1, TURM[1] + 4, B.tuer); setze(TURM[0], h + 2, TURM[1] + 4, B.tueroben); TUERFARBE[platz(TURM[0], h + 1, TURM[1] + 4)] = '#7564AB';
  for (y = -3; y < 4; y++) { for (x = -3; x < 4; x++) { if (x * x + y * y < 11) { setze(TURM[0] + x, h + 12 + y, TURM[1], B[Math.abs(x) < 1 && Math.abs(y) < 2 ? 'marmor' : 'goldblock']); } } } /* die große Münze auf dem Dach */
  setze(TURM[0], h + 1, TURM[1] - 2, B.hebel); setze(TURM[0] + 2, h + 1, TURM[1] - 1, B.regal); setze(TURM[0] - 2, h + 1, TURM[1] - 1, B.laterne); setze(TURM[0] + 2, h + 1, TURM[1] + 1, B.tisch); setze(TURM[0] - 2, h + 1, TURM[1] + 1, B.fass); besitz('Turmwart Ota', TURM[0] - 5, TURM[1] - 5, TURM[0] + 5, TURM[1] + 5);

  /* 8. Klunkers Villa, ganz aus Stein und Gold */
  haus('Käpt’n Klunker', 61, 10, 9, 7, { wand: 'stein', eck: 'goldblock', sockel: 'marmor', dach: 'dachrot', tuer: 4, fenster: [2, 6], tuerfarbe: '#1C2A52' });
  setze(62, g, 11, B.bettkopf); setze(62, g, 12, B.bettfuss); setze(68, g, 11, B.truhe); setze(67, g, 11, B.truhe); setze(65, g, 11, B.goldblock); setze(68, g, 14, B.laterne); setze(62, g, 14, B.tisch);
  for (z = 9; z < 19; z++) { for (x = 60; x < 71; x++) { for (y = g + 3; y < g + 9; y++) { if (hol(x, y, z) === B.dachrot) { DACHVILLA.push([x, y, z, 'dachrot']); } } } }

  /* 9. Werkhof: vier Werktische unter freiem Himmel, dahinter ein Schuppen */
  for (x = 61; x < 74; x++) { for (z = 50; z < 54; z++) { fuelle(x, g, z, x, g + 5, z, 0); setze(x, GRUND, z, B.bretter); setze(x, g + 3, z, B.dachorange); DACHWERK.push([x, g + 3, z, 'dachorange']); } for (y = 0; y < 3; y++) { setze(x, g + y, 50, B[y ? 'bretter' : 'stein']); } } [61, 65, 69, 73].forEach(function (a) { fuelle(a, g, 53, a, g + 2, 53, B.stamm); });
  setze(62, g, 51, B.fass); setze(63, g, 51, B.regal); setze(71, g, 51, B.bettkopf); setze(71, g, 52, B.bettfuss); setze(67, g, 51, B.werkbank); setze(72, g, 51, B.laterne);
  STATIONEN.forEach(function (s) { setze(s[1], g, STATIONZ, B[s[0]]); fuelle(s[1] - 1, GRUND, STATIONZ - 1, s[1] + 1, GRUND, STATIONZ + 1, B.pflaster); }); besitz('Noa', 60, 49, 74, 57);

  /* 10. Garten: sechs Beete für das Kind, zwei für Ben */
  BEETE.concat(BENSBEETE).forEach(function (q, n) { for (x = 0; x < 2; x++) { for (z = 0; z < (n < 6 ? 2 : 3); z++) { setze(q[0] + x, GRUND, q[1] + z, B.acker); fuelle(q[0] + x, g, q[1] + z, q[0] + x, g + 3, q[1] + z, 0); } } }); BENSBEETE.forEach(function (q) { besitz('Ben', q[0], q[1], q[0] + 1, q[1] + 2); });
  for (x = 12; x < 30; x++) { if (x !== 17 && x !== 18 && x !== 19) { setze(x, g, 47, B.zaun); } } setze(16, g, 52, B.vogelscheuche); setze(25, g, 48, B.fass); setze(12, g, 48, B.korb);

  /* 11. Sturmwarte: Von oben ist sie das Auge der Schildkröte */
  for (z = -4; z < 5; z++) { for (x = -4; x < 5; x++) { r = Math.sqrt(x * x + z * z); if (r > 3.7) { continue; } setze(WARTE[0] + x, GRUND, WARTE[1] + z, B.bretter); fuelle(WARTE[0] + x, g, WARTE[1] + z, WARTE[0] + x, g + 5, WARTE[1] + z, 0); setze(WARTE[0] + x, g + 4, WARTE[1] + z, B[r < 1.7 ? 'dachdunkel' : 'putz']); } }
  [[-3, 0], [3, 0], [0, -3], [0, 3], [-2, -2], [2, -2]].forEach(function (q) { fuelle(WARTE[0] + q[0], g, WARTE[1] + q[1], WARTE[0] + q[0], g + 3, WARTE[1] + q[1], B.stamm); }); setze(WARTE[0] + 1, g, WARTE[1] - 1, B.tisch); setze(WARTE[0] - 1, g, WARTE[1] - 1, B.laterne); besitz('Dorf', WARTE[0] - 4, WARTE[1] - 4, WARTE[0] + 4, WARTE[1] + 4);

  /* 12. Hafen */
  for (z = 53; z < 67; z++) { for (x = 43; x < 46; x++) { if (hoehe[x + z * W] < 11) { setze(x, MEER, z, B.bretter); setze(x, MEER + 1, z, 0); } } } setze(42, MEER + 1, 56, B.zaun); setze(42, MEER + 2, 56, B.laterne); setze(42, MEER + 1, 58, B.fass); besitz('Dorf', 42, 53, 46, 67);

  /* 13. Bäume und Palmen */
  frei = function (a, b, r2) { var e, f, q, m = boden(a, b); if (geschuetzt[a + b * W] || kleineSchildkroete(a, b) < 3) { return false; } for (e = -r2; e <= r2; e++) { for (f = -r2; f <= r2; f++) { if (!drin(a + e, 1, b + f) || geschuetzt[a + e + (b + f) * W]) { return false; } q = boden(a + e, b + f); if (Math.abs(q - m) > 1 || BLOCK[hol(a + e, q - 1, b + f)].baum || BLOCK[hol(a + e, q - 1, b + f)].blatt || (Math.abs(e) < 2 && Math.abs(f) < 2 && [B.gras, B.moos].indexOf(hol(a + e, q - 1, b + f)) < 0)) { return false; } } }
    return !(a > 9 && a < 31 && b > 45) && !(a > 21 && a < 78 && b > 38) && !(a > 52 && a < 68 && b > 31) && !(a > 40 && a < 46 && b > 23 && b < 42) && !(a > 57 && a < 73 && b < 21) && !(a > 72 && b > 22 && b < 40); };
  for (i = 0; i < 1500; i++) { x = 5 + Math.floor(z1() * (W - 10)); z = 5 + Math.floor(z1() * (T - 10)); if (naehe(x, z) > 5 && rauschen(x / 7, z / 7, 204) > 0.5 && frei(x, z, 2)) { baumBauen(x, z, rauschen(x / 5, z / 5, 205) > 0.72 ? 'apfel' : 'baum', z1); } }
  for (i = 0; i < 2600; i++) {
    x = 4 + Math.floor(z1() * (W - 8)); z = 4 + Math.floor(z1() * (T - 8)); y = boden(x, z);
    if (y === 11 && hol(x, 10, z) === B.sand && !hol(x, 11, z) && !geschuetzt[x + z * W] && rauschen(x / 5, z / 5, 206) > 0.56 && naehe(x, z) > 7 && !(x > 32 && x < 58 && z > 48) && !(x > 57 && x < 78 && z > 47 && z < 62) && !(x > 10 && x < 31 && z > 45 && z < 64) && !(x > 71 && z > 32 && z < 40) && palmenFrei(x, z)) { baumBauen(x, z, 'palme', z1); if (z1() < 0.5 && hol(x + 1, 10, z + 1) === B.sand && !hol(x + 1, 11, z + 1)) { setze(x + 1, 11, z + 1, B.kokos); } }
  }
  /* Felsen */
  [[25, 34], [57, 25], [36, 24], [26, 13], [73, 27], [10, 36], [54, 14], [70, 37]].forEach(function (q) { var a, b, e = boden(q[0], q[1]), n; if (geschuetzt[q[0] + q[1] * W] || e > 17) { return; } for (n = 0; n < 7; n++) { a = q[0] + Math.floor(z1() * 3) - 1; b = q[1] + Math.floor(z1() * 3) - 1; if (!geschuetzt[a + b * W] && [B.gras, B.moos, B.stein].indexOf(hol(a, e - 1, b)) >= 0 && !BLOCK[hol(a, e, b)].baum) { setze(a, e, b, n === 3 ? B.glitzer : B.stein); if (n > 4 && istFest(a, e, b)) { setze(a, e + 1, b, B.stein); } } } });

  /* 14. Kleinkram am Boden, Truhen */
  for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) {
    y = standplatz(x, z); if (hol(x, y, z) || y >= H - 2) { continue; } r = z1(); d = hol(x, y - 1, z); k = geschuetzt[x + z * W];
    if ((d === B.gras || d === B.moos) && !(x >= BAUPLATZ3[0] && x <= BAUPLATZ3[2] && z >= BAUPLATZ3[1] && z <= BAUPLATZ3[3])) {
      if (r < 0.04 + rauschen(x / 5, z / 5, 207) * 0.12) { setze(x, y, z, B.halme); } else if (r > 0.955 && rauschen(x / 6, z / 6, 208) > 0.4) { setze(x, y, z, B[['blumegelb', 'blumepink', 'blumeblau', 'blumerot'][Math.floor(rauschen(x / 4, z / 4, 209) * 3.99)]]); } else if (r > 0.94 && r < 0.948 && !k) { setze(x, y, z, B.beeren); } else if (r > 0.925 && r < 0.938) { setze(x, y, z, B.stock); } else if (!k && r > 0.915 && r < 0.923 && z < 34) { setze(x, y, z, B.erdbeere); } else if (d === B.moos && r > 0.9 && r < 0.912) { setze(x, y, z, B.farn); }
    }
    if (d === B.sand && y === 11) { if (r < 0.014) { setze(x, y, z, B.kiesel); } else if (r < 0.022) { setze(x, y, z, B.seestern); } else if (r < 0.032) { setze(x, y, z, B.stock); } else if (r < 0.052) { setze(x, y, z, B.auster); } else if (!k && r > 0.985 && x > 60) { setze(x, y, z, B.kaktus); } }
  } }
  setze(90, standplatz(90, 50), 50, B.truhe); [[85, 47], [90, 54], [92, 49]].forEach(function (q) { y = standplatz(q[0], q[1]); if (!hol(q[0], y, q[1])) { setze(q[0], y, q[1], B.auster); } }); setze(7, standplatz(7, 35), 35, B.truhe);
}
