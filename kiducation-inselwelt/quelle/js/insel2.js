/* ---------- Die Papageieninsel ----------
   Ein Fluss teilt sie in zwei Hälften. Im Westen: Hafen, Strand, Orangengarten und Gästehütte. Im Osten: Ratsplatz, Druckerei,
   Kaufhaus, Schule, Werft und Dschungel. Die Brücke ist kaputt. Hinüber kommt man nur weiter oben durch die Furt. */
var ORT2 = {
  hafen: [16, 53], stand: [28, 57], huette: [35, 49], noa: [21, 42], garten: [33, 38], furtwest: [45, 25], furtost: [58, 25], bruecke: [50, 44], rat: [63, 43], druckerei: [60, 34], kaufhaus: [75, 33], schule: [78, 49], werft: [67, 54], kisten: [59, 55], lin: [68, 22], tempel: [78, 14], wasserfall: [49, 17], felsen: [17, 22]
};
var BAUPLATZ2 = [36, 53, 44, 59];
var BRUECKE = [46, 42, 54, 46];                                   /* x0, z0, x1, z1. Die Spalten ganz außen stehen noch */
var SCHATZORT = { tempel: [78, 21], wasserfall: [57, 18] };       /* hier kann Lins zweite Kiste vergraben sein */
var WARENPLATZ = [[71, 30], [73, 30], [75, 30], [77, 30], [79, 30], [71, 33], [73, 33], [77, 33], [79, 33]];
var KISTENPLATZ = [57, 53];                                       /* linke hintere Ecke des Kistenplatzes, vier mal vier Felder */
var FALSCHGELD = [[45, 6], [46, 6], [53, 6], [54, 6], [45, 8], [54, 8]], WERKSTATTBOOT = [76.8, 10.72, 62];
function flussMitte(z) { return 49.5 + 2.4 * Math.sin((z - 18) / 9); }
/* 0 im Westen, 1 im Osten, dazwischen fließt der Fluss */
function ufer(x, z) { return x < flussMitte(Math.max(16, z)) ? 0 : 1; }

function inselBauen2() {
  var z1 = wuerfel(4711), hoehe = new Int8Array(LAGE), x, z, y, d, h, r, i, p, g = GRUND + 1, w, naehe, frei, dschungel;
  leeren(welt); leeren(geschuetzt); BESITZER.length = 1; TUERFARBE = {}; SOCKEL.length = 0;
  naehe = function (a, b) { var m = 99, k, o; for (k in ORT2) { o = ORT2[k]; m = Math.min(m, Math.sqrt((o[0] - a) * (o[0] - a) + (o[1] - b) * (o[1] - b))); } return m; };
  dschungel = function (a, b) { return b < 34 && (a < 44 || a > 55) && !(a > 55 && b > 27); };

  /* 1. Form der Insel */
  for (z = 0; z < T; z++) { for (x = 0; x < W; x++) {
    d = Math.sqrt(Math.pow((x - 48) / 42, 2) + Math.pow((z - 38) / 29, 2)) + (rauschen(x / 8, z / 8, 101) - 0.5) * 0.24 + (rauschen(x / 3.5, z / 3.5, 102) - 0.5) * 0.05;
    d -= 0.24 * Math.exp(-(Math.pow(x - 15, 2) + Math.pow(z - 21, 2)) / 70); d += 0.14 * Math.exp(-(Math.pow(x - 20, 2) + Math.pow(z - 63, 2)) / 36); d += 0.16 * Math.exp(-(Math.pow(x - 78, 2) + Math.pow(z - 66, 2)) / 40); d -= 0.12 * Math.exp(-(Math.pow(x - 80, 2) + Math.pow(z - 14, 2)) / 60);
    h = d < 0.86 ? GRUND : d < 1 ? 10 : d < 1.09 ? 9 : d < 1.16 ? 8 : Math.max(3, Math.floor(8 - (d - 1.16) * 46));
    if (d < 0.8) { h += Math.max(0, Math.floor((rauschen(x / 9, z / 9, 103) - 0.38) * 9 * klemme((naehe(x, z) - 5) / 7, 0, 1) * klemme((0.8 - d) * 9, 0, 1) * (dschungel(x, z) ? 1 : 0.6))); }
    /* Papageienfelsen: in Stufen, man kann hinaufklettern */
    r = Math.sqrt(Math.pow(x - 17, 2) + Math.pow(z - 21, 2)) / 7.2 + (rauschen(x / 3, z / 3, 104) - 0.5) * 0.12; if (r < 1 && d < 1) { h = Math.max(h, GRUND + Math.floor((1 - r) * 8.4)); }
    /* Berg mit Steilwand für den Wasserfall */
    r = Math.sqrt(Math.pow((x - 49.5) / 17, 2) + Math.pow((z - 7) / 7.4, 2)) + (rauschen(x / 4, z / 4, 105) - 0.5) * 0.32; if (r < 1 && z < 14) { h = Math.max(h, GRUND + Math.floor((1 - r) * 17)); }
    if (z > 3 && z < 14 && Math.abs(x - 49.5) < 6.2 - Math.abs(z - 9) * 0.25) { h = Math.max(h, 21 + (rauschen(x / 3, z / 3, 106) > 0.6 ? 1 : 0)); }
    /* Fluss und Becken */
    if (z > 13) { r = Math.abs(x + 0.5 - flussMitte(Math.max(16, z))); w = 2.7 + Math.max(0, z - 57) * 0.4 + (rauschen(z / 4, 5, 107) - 0.5) * 0.7; if (z < 23) { w = Math.max(w, 4.6 - Math.abs(z - 17.5) * 0.35); }
      if (r < w) { h = Math.min(h, z > 23 && z < 27 ? 9 : r < w - 1.1 && z > 15 ? 7 : 9); } else if (r < w + 1.2) { h = Math.min(h, 10); } else if (r < w + 2.6) { h = Math.min(h, GRUND); } else if (z > 13) { h = Math.min(h, GRUND + Math.ceil(r - w - 2.6)); } }
    hoehe[x + z * W] = h;
  } }
  /* Ebene Flächen für Häuser und Plätze */
  [[16, 37, 28, 47], [31, 44, 41, 53], [25, 53, 34, 59], [36, 52, 45, 59], [56, 28, 66, 49], [55, 41, 58, 47], [66, 27, 82, 53], [56, 50, 76, 58], [64, 18, 73, 25], [72, 9, 84, 22], [54, 17, 59, 20], [42, 41, 46, 47]].forEach(function (q) { for (z = q[1]; z <= q[3]; z++) { for (x = q[0]; x <= q[2]; x++) { p = x + z * W; if (hoehe[p] > 8) { hoehe[p] = Math.abs(x + 0.5 - flussMitte(z)) < 4 ? Math.min(hoehe[p], GRUND) : GRUND; } } } });
  for (i = 0; i < 5; i++) { for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) { p = x + z * W; if (hoehe[p] > GRUND && !(z < 15 && x > 30 && x < 69)) { h = Math.min(hoehe[p - 1], hoehe[p + 1], hoehe[p - W], hoehe[p + W]); if (hoehe[p] > h + 1) { hoehe[p] = Math.max(GRUND, h + 1); } } } } }

  /* 2. Schichten */
  for (z = 0; z < T; z++) { for (x = 0; x < W; x++) {
    h = hoehe[x + z * W]; r = Math.sqrt(Math.pow(x - 17, 2) + Math.pow(z - 21, 2));
    for (y = 0; y <= Math.max(h, MEER); y++) { setze(x, y, z, y > h ? B.wasser : y === 0 ? B.tief : (h > GRUND + 3 && z < 16) || (r < 7 && h > GRUND + 1 && y > GRUND) ? (y === h && h < GRUND + 9 && rauschen(x / 3, z / 3, 108) > 0.5 ? B.gras : B.fels) : h <= 10 ? (y > h - 3 ? B.sand : B.stein) : y === h ? B.gras : y > h - 3 ? B.erde : B.stein); }
    if (z > 13 && h <= 9 && Math.abs(x + 0.5 - flussMitte(z)) < 6 && z < 56) { setze(x, h, z, rauschen(x / 2, z / 2, 109) > 0.62 ? B.lehm : rauschen(x / 2, z / 2, 110) > 0.7 ? B.stein : B.sand); }
  } }
  /* Quelle, Wasserfall und Trittsteine in der Furt */
  for (z = 8; z < 14; z++) { for (x = 48; x < 52; x++) { if (z > 9 || (x > 48 && x < 51)) { for (y = 20; y < 26; y++) { setze(x, y, z, 0); } setze(x, 19, z, B.fels); setze(x, 20, z, B.wasser); } } } setze(47, 20, 12, B.fels); setze(52, 20, 12, B.fels);
  for (x = 48; x < 52; x++) { for (y = 11; y < 21; y++) { setze(x, y, 14, B.fall); } }
  [[49, 25], [51, 24], [51, 26], [53, 25]].forEach(function (q) { if (hol(q[0], 10, q[1]) === B.wasser) { setze(q[0], 10, q[1], B.stein); } });

  /* 3. Höhle hinter dem Wasserfall */
  fuelle(49, 11, 11, 50, 13, 13, 0); fuelle(49, 10, 11, 50, 10, 13, B.stein); fuelle(44, 9, 4, 55, 15, 10, B.fels); fuelle(45, 11, 5, 54, 14, 10, 0); fuelle(45, 10, 5, 54, 10, 10, B.fels);
  [[45, 11, 5], [54, 11, 5], [45, 12, 5], [54, 11, 10], [45, 11, 10]].forEach(function (q) { setze(q[0], q[1], q[2], B.fels); }); [[47, 12, 4], [52, 12, 4], [44, 12, 8], [55, 12, 7]].forEach(function (q) { setze(q[0], q[1], q[2], B.glitzer); }); [[49, 12, 4], [44, 11, 6], [55, 11, 9]].forEach(function (q) { setze(q[0], q[1], q[2], B.kohle); });

  /* 4. Wege */
  wegLegen([[16, 50], [21, 49], [28, 54]]); wegLegen([[21, 49], [21, 46]]); wegLegen([[29, 54], [35, 52], [41, 48], [45, 44]]); wegLegen([[39, 47], [42, 40], [41, 31], [45, 26]]); wegLegen([[26, 46], [30, 44], [38, 43], [41, 41]]);
  wegLegen([[57, 25], [60, 27], [66, 27], [67, 38], [66, 42]]); wegLegen([[55, 44], [59, 44]]); wegLegen([[60, 38], [61, 41]]); wegLegen([[68, 41], [75, 39]]); wegLegen([[68, 46], [72, 52], [78, 53]]); wegLegen([[63, 48], [63, 54], [66, 58], [73, 57]]); wegLegen([[62, 27], [67, 25]]); wegLegen([[72, 24], [77, 20]]); wegLegen([[57, 24], [57, 20]]);

  /* 5. Häuser im Westen */
  haus('Noa', 18, 39, 8, 6, { wand: 'putz', eck: 'stamm', dach: 'dachlila', tuer: 3, fenster: [1, 5], tuerfarbe: '#7564AB' });
  setze(19, g, 40, B.bettkopf); setze(19, g, 41, B.bettfuss); setze(24, g, 40, B.regal); setze(23, g, 40, B.tisch); setze(23, g + 1, 40, B.laterne); setze(24, g, 42, B.korb);
  haus('', 33, 46, 6, 5, { wand: 'bretter', eck: 'stamm', dach: 'stroh', tuer: 2, fenster: [4], tuerfarbe: '#ED7807' });
  setze(34, g, 47, B.bettkopf); setze(34, g, 48, B.bettfuss); setze(37, g, 47, B.werkbank); setze(37, g, 49, B.truhe); setze(36, g, 47, B.laterne); setze(39, g, 51, B.bank);

  /* 6. Dorf im Osten */
  haus('Frau Wolle', 57, 30, 8, 6, { wand: 'ziegel', eck: 'putz', dach: 'dachblau', tuer: 3, fenster: [1, 5], schlot: 6, tuerfarbe: '#8C4A7A' });
  setze(61, g, 31, B.presse); setze(58, g, 31, B.regal); setze(59, g, 31, B.fass); setze(63, g, 33, B.tisch); setze(63, g + 1, 33, B.laterne); setze(58, g, 33, B.bettkopf); setze(58, g, 34, B.bettfuss); besitz('Frau Wolle', 56, 29, 65, 37);
  /* Klunkers Kaufhaus: bunt gestreift, mit breitem Eingang und Podesten für die Waren */
  haus('Käpt’n Klunker', 69, 28, 12, 8, { wand: 'putz', eck: 'rot', dach: 'dachorange', tuer: 5, fenster: [], tuerfarbe: '#D9412F' });
  for (x = 70; x < 80; x++) { for (y = 0; y < 3; y++) { if (x % 2 === 0) { setze(x, g + y, 35, B.rot); setze(x, g + y, 28, B.rot); } } } [71, 73, 77, 79].forEach(function (a) { setze(a, g + 1, 35, B.glas); });
  fuelle(74, g, 35, 75, g + 1, 35, 0); fuelle(70, GRUND, 29, 79, GRUND, 34, B.pflaster); for (x = 72; x < 78; x++) { setze(x, g + 2, 36, B[x % 2 ? 'stoffrot' : 'stoffgelb']); setze(x, g + 2, 37, B[x % 2 ? 'stoffrot' : 'stoffgelb']); } [72, 77].forEach(function (a) { setze(a, g, 37, B.zaun); setze(a, g + 1, 37, B.zaun); });
  WARENPLATZ.forEach(function (q) { setze(q[0], g, q[1], B.podest); }); setze(75, g, 33, B.laterne); setze(70, g, 31, B.laterne); setze(79, g, 31, B.laterne); besitz('Käpt’n Klunker', 68, 27, 81, 37);
  /* Schule mit Glocke auf dem Dach */
  haus('Schule', 75, 46, 7, 6, { wand: 'putz', eck: 'ziegel', sockel: 'ziegel', dach: 'dachrot', tuer: 3, fenster: [1, 5], tuerfarbe: '#1C8C94' });
  setze(76, g, 47, B.regal); setze(77, g, 47, B.regal); setze(79, g, 47, B.tisch); setze(80, g, 47, B.laterne); setze(76, g, 49, B.tisch); setze(80, g, 49, B.tisch); y = boden(78, 48); setze(78, y, 48, B.glocke);
  /* Ratsplatz */
  for (z = 38; z < 49; z++) { for (x = 57; x < 70; x++) { if (Math.pow((x - 63) / 6.4, 2) + Math.pow((z - 43) / 5.2, 2) < 1.05) { fuelle(x, GRUND + 1, z, x, GRUND + 4, z, 0); setze(x, GRUND, z, B.pflaster); } } }
  besitz('Dorf', 57, 37, 69, 48); marktstand(58, 40, 'stoffsee', 'stoffweiss', 'brotkorb'); setze(63, g, 42, B.glocke); setze(66, g, 39, B.tafel); setze(60, g, 46, B.bank); setze(66, g, 46, B.bank); setze(68, g, 43, B.bank);
  [[57, 45], [69, 41], [63, 48], [63, 38]].forEach(function (q) { setze(q[0], g, q[1], B.zaun); setze(q[0], g + 1, q[1], B.laterne); });

  /* 7. Kaputte Brücke: An beiden Ufern hängt noch ein Stück, im Wasser stehen die alten Pfähle */
  [BRUECKE[0], BRUECKE[2]].forEach(function (a) { for (z = BRUECKE[1]; z <= BRUECKE[3]; z++) { setze(a, GRUND, z, B.bretter); fuelle(a, g, z, a, g + 3, z, 0); } setze(a, g, BRUECKE[1], B.zaun); setze(a, g, BRUECKE[3], B.zaun); });
  [48, 52].forEach(function (a) { [43, 45].forEach(function (b) { for (y = hoehe[a + b * W] + 1; y < 11; y++) { setze(a, y, b, B.stamm); } }); });
  fuelle(56, g, 47, 58, g, 48, B.bretter); setze(57, g + 1, 47, B.bretter); setze(56, g, 49, B.fass); besitz('Rosa', 55, 47, 58, 49);

  /* 8. Werft: offener Schuppen, Steg und Platz für die Kisten */
  [[64, 52], [70, 52], [64, 56], [70, 56]].forEach(function (q) { fuelle(q[0], g, q[1], q[0], g + 2, q[1], B.stamm); }); fuelle(63, g + 3, 51, 71, g + 3, 57, B.dachsee); fuelle(64, g + 4, 53, 70, g + 4, 55, B.dachsee); for (x = 64; x < 71; x++) { for (y = 0; y < 3; y++) { setze(x, g + y, 52, B[y ? 'bretter' : 'stein']); } }
  fuelle(65, GRUND, 53, 69, GRUND, 56, B.bretter); setze(65, g, 53, B.werkbank); setze(66, g, 53, B.fass); setze(68, g, 53, B.bettkopf); setze(68, g, 54, B.bettfuss); setze(69, g, 53, B.laterne); besitz('Tarik', 62, 50, 72, 58);
  for (z = 57; z < 69; z++) { for (x = 72; x < 75; x++) { if (hoehe[x + z * W] < 11) { setze(x, MEER, z, B.bretter); setze(x, MEER + 1, z, 0); } } } setze(72, MEER + 1, 66, B.zaun); setze(72, MEER + 2, 66, B.laterne); besitz('Tarik', 72, 57, 74, 69);
  besitz('Tarik', KISTENPLATZ[0] - 1, KISTENPLATZ[1] - 1, KISTENPLATZ[0] + 4, KISTENPLATZ[1] + 4);

  /* 9. Hafen */
  for (z = 53; z < 67; z++) { for (x = 15; x < 18; x++) { if (hoehe[x + z * W] < 11) { setze(x, MEER, z, B.bretter); setze(x, MEER + 1, z, 0); } } } setze(14, MEER + 1, 56, B.zaun); setze(14, MEER + 2, 56, B.laterne); setze(14, MEER + 1, 58, B.fass); besitz('Dorf', 14, 53, 18, 67);

  /* 10. Lins Lager und der alte Tempel */
  function zelt(a, b, f1, f2) { var q; for (q = 0; q < 4; q++) { setze(a, g, b + q, B[f1]); setze(a + 4, g, b + q, B[f1]); setze(a + 1, g + 1, b + q, B[f2]); setze(a + 3, g + 1, b + q, B[f2]); setze(a + 2, g + 2, b + q, B[f1]); setze(a, g + 1, b + q, 0); } for (q = 1; q < 4; q++) { setze(a + q, g, b, B[f2]); setze(a + q, g + 1, b, B[f2]); } }
  fuelle(65, g, 17, 73, g + 5, 25, 0); zelt(65, 18, 'wollerot', 'wolleorange'); setze(67, g, 19, B.bettkopf); setze(67, g, 20, B.bettfuss); setze(70, g, 22, B.stein); setze(71, g, 22, B.laterne); setze(72, g, 22, B.stein); setze(71, g, 21, B.stein); setze(72, g, 19, B.truhe); besitz('Lin', 64, 17, 73, 23);
  fuelle(73, g, 9, 83, g + 9, 18, 0); fuelle(74, GRUND, 10, 82, GRUND, 17, B.tempel); fuelle(75, g, 10, 81, g, 15, B.tempel); fuelle(76, g, 16, 80, g, 16, B.tempel); fuelle(76, g + 1, 10, 80, g + 1, 13, B.tempel); fuelle(77, g + 1, 14, 79, g + 1, 14, B.tempel);
  [[75, 10, 4], [81, 10, 5], [75, 15, 2], [81, 15, 4], [75, 12, 1]].forEach(function (q) { fuelle(q[0], g + 1, q[1], q[0], g + q[2], q[1], B.tempel); }); fuelle(77, g + 6, 10, 81, g + 6, 10, B.tempel); fuelle(76, g + 2, 10, 80, g + 4, 10, B.tempel); setze(78, g + 3, 10, B.glitzer); setze(76, g + 5, 10, B.tempel); setze(78, g + 2, 12, B.truhe); setze(80, g + 4, 10, 0); setze(77, g + 5, 10, B.tempel);
  [[74, 17], [83, 12], [82, 18], [74, 14]].forEach(function (q) { setze(q[0], g, q[1], B.tempel); });

  /* 11. Orangengarten: Die Bäume gehören Noa, pflücken darf jeder */
  [[29, 35], [34, 34], [39, 36], [27, 39], [32, 39], [37, 40], [30, 43]].forEach(function (q) { fuelle(q[0] - 2, g, q[1] - 2, q[0] + 2, g + 7, q[1] + 2, 0); baumBauen(q[0], q[1], 'orange', z1); besitz('Noa', q[0] - 2, q[1] - 2, q[0] + 2, q[1] + 2); });

  /* 12. Dschungel, Palmen und einzelne Bäume */
  frei = function (a, b, r, steil) { var e, f, k, m = boden(a, b); for (e = -r; e <= r; e++) { for (f = -r; f <= r; f++) { if (!drin(a + e, 1, b + f) || geschuetzt[a + e + (b + f) * W]) { return false; } k = boden(a + e, b + f); if (Math.abs(k - m) > (steil || 1) || BLOCK[hol(a + e, k - 1, b + f)].baum || BLOCK[hol(a + e, k - 1, b + f)].blatt || (Math.abs(e) < 2 && Math.abs(f) < 2 && [B.gras, B.erde].indexOf(hol(a + e, k - 1, b + f)) < 0)) { return false; } } } return !(a > 21 && a < 47 && b > 51) && !(a > 69 && a < 87 && b > 7 && b < 25) && !(a > 54 && a < 62 && b > 11 && b < 23) && !(a > 65 && a < 86 && b > 35 && b < 46) && !(a > 51 && a < 66 && b > 46) && !(a > 10 && a < 25 && b > 21 && b < 30); };
  for (i = 0; i < 2600; i++) { x = 4 + Math.floor(z1() * (W - 8)); z = 4 + Math.floor(z1() * (T - 8)); if (dschungel(x, z) && naehe(x, z) > 4.5 && frei(x, z, 2, 3) && !geschuetzt[x + z * W]) { baumBauen(x, z, rauschen(x / 6, z / 6, 111) > 0.42 ? 'dschungel' : 'baum', z1); } }
  for (i = 0; i < 900; i++) { x = 4 + Math.floor(z1() * (W - 8)); z = 30 + Math.floor(z1() * (T - 36)); if (rauschen(x / 7, z / 7, 112) > 0.55 && naehe(x, z) > 5.5 && frei(x, z, 2)) { baumBauen(x, z, 'baum', z1); } }
  for (i = 0; i < 1800; i++) {
    x = 4 + Math.floor(z1() * (W - 8)); z = 4 + Math.floor(z1() * (T - 8)); y = boden(x, z);
    if (y === 11 && hol(x, 10, z) === B.sand && !hol(x, 11, z) && !geschuetzt[x + z * W] && rauschen(x / 5, z / 5, 113) > 0.4 && Math.abs(x - flussMitte(z)) > 6 && !(x > 20 && x < 47 && z > 52) && !(x > 68 && x < 88 && z > 16 && z < 28) && !(x > 53 && x < 82 && z > 50) && palmenFrei(x, z)) { baumBauen(x, z, 'palme', z1); if (hol(x + 1, 10, z + 1) === B.sand && !hol(x + 1, 11, z + 1)) { setze(x + 1, 11, z + 1, B.kokos); } }
  }
  /* Bambus am Fluss */
  for (i = 0; i < 260; i++) { z = 20 + Math.floor(z1() * 36); x = Math.round(flussMitte(z) + (z1() < 0.5 ? -1 : 1) * (4.6 + z1() * 2.4)); y = boden(x, z); if (!geschuetzt[x + z * W] && !hol(x, y, z) && [B.gras, B.sand].indexOf(hol(x, y - 1, z)) >= 0 && !(z > 22 && z < 29) && !(z > 39 && z < 49) && rauschen(x / 3, z / 3, 114) > 0.45) { fuelle(x, y, z, x, y + 1 + Math.floor(z1() * 3), z, B.bambus); } }
  /* Felsen */
  [[24, 30], [39, 28], [82, 34], [60, 20], [27, 24], [83, 26]].forEach(function (q) { var k, a, b, e = boden(q[0], q[1]); if (geschuetzt[q[0] + q[1] * W] || e > 15) { return; } for (k = 0; k < 7; k++) { a = q[0] + Math.floor(z1() * 3) - 1; b = q[1] + Math.floor(z1() * 3) - 1; if (!geschuetzt[a + b * W] && [B.gras, B.stein].indexOf(hol(a, e - 1, b)) >= 0 && !BLOCK[hol(a, e, b)].baum) { setze(a, e, b, B.stein); if (k > 4 && istFest(a, e, b)) { setze(a, e + 1, b, B.stein); } } } });

  /* 13. Kleinkram am Boden */
  for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) {
    y = standplatz(x, z); if (hol(x, y, z) || y >= H - 2) { continue; } r = z1(); d = hol(x, y - 1, z); h = dschungel(x, z);
    if (d === B.gras && !(x >= BAUPLATZ2[0] && x <= BAUPLATZ2[2] && z >= BAUPLATZ2[1] && z <= BAUPLATZ2[3])) {
      if (h && r < 0.13) { setze(x, y, z, B.farn); } else if (r < 0.05 + rauschen(x / 5, z / 5, 115) * 0.1) { setze(x, y, z, B.halme); } else if (r > 0.96 && rauschen(x / 6, z / 6, 116) > 0.35) { setze(x, y, z, B[['blumepink', 'blumegelb', 'blumepink', 'blumerot'][Math.floor(rauschen(x / 4, z / 4, 117) * 3.99)]]); } else if (r > 0.945 && r < 0.952 && !geschuetzt[x + z * W]) { setze(x, y, z, B.beeren); } else if (r > 0.933 && r < 0.945) { setze(x, y, z, B.stock); } else if (h && r > 0.915 && r < 0.927 && !geschuetzt[x + z * W]) { setze(x, y, z, B.ananas); } else if (r > 0.9 && r < 0.9035 + (Math.abs(x - 17) + Math.abs(z - 21) < 12 ? 0.03 : 0)) { setze(x, y, z, B.feder); }
    }
    if (d === B.sand && y === 11) { if (r < 0.012) { setze(x, y, z, B.kiesel); } else if (r < 0.018) { setze(x, y, z, B.seestern); } else if (r < 0.028) { setze(x, y, z, B.stock); } else if (r < 0.031) { setze(x, y, z, B.feder); } }
    if (d === B.fels && y > 14 && r < 0.05 && Math.abs(x - 17) + Math.abs(z - 21) < 9) { setze(x, y, z, B.feder); }
  } }
}
