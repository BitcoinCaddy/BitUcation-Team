/* ---------- Die Muschelinsel ----------
   Alles hier wird bei jedem Start gleich gebaut. Der Spielstand merkt sich nur, was das Kind verändert hat. */
var ORT = {
  strand: [15, 51], mila: [22, 46], apfelgarten: [29, 48], platz: [41, 57], ben: [23, 32], markt: [50, 41], ada: [45, 36], wolle: [58, 36], hoehle: [46, 22], jonte: [39, 25],
  turm: [80, 24], baumhaus: [76, 51], steg: [62, 61], weide: [67, 38], teich: [34, 38], klunker: [77, 27], tarik: [60, 58], lin: [73, 53], sandbank: [9, 65]
};
var GRUND = 11;                       /* oberster fester Block im Flachland, die Füße stehen auf 12 */
var BAUPLATZ = [35, 53, 46, 61];      /* x0, z0, x1, z1 */
var TUERFARBE = {}, LEUCHTFEUER = null, SOCKEL = [];

function besitz(name, x0, z0, x1, z1) { /* ohne Namen: gehört niemandem mehr */
  var n = name ? BESITZER.indexOf(name) : 0, x, z; if (n < 0) { n = BESITZER.length; BESITZER.push(name); }
  for (z = z0; z <= z1; z++) { for (x = x0; x <= x1; x++) { if (drin(x, 0, z)) { geschuetzt[x + z * W] = n; } } }
}
function fuelle(x0, y0, z0, x1, y1, z1, nr) { var x, y, z; for (y = y0; y <= y1; y++) { for (z = z0; z <= z1; z++) { for (x = x0; x <= x1; x++) { setze(x, y, z, nr); } } } }

/* ---------- Bausteine, die alle Inseln benutzen ---------- */
/* Ein Weg durch mehrere Punkte, zwei Felder breit und leicht geschlängelt */
function wegLegen(l) {
  var i, a, b, n, k, px, pz, dx, dz, t;
  for (i = 0; i < l.length - 1; i++) {
    a = l[i]; b = l[i + 1]; n = Math.ceil(Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) * 2);
    for (k = 0; k <= n; k++) {
      px = mitte(a[0], b[0], k / n) + (rauschen(k / 9 + i * 7, 3, 11) - 0.5) * 2 * Math.sin(k / n * Math.PI); pz = mitte(a[1], b[1], k / n) + (rauschen(k / 9 + i * 5, 9, 12) - 0.5) * 2 * Math.sin(k / n * Math.PI);
      for (dx = 0; dx < 2; dx++) { for (dz = 0; dz < 2; dz++) { t = boden(Math.round(px) + dx, Math.round(pz) + dz) - 1; if (hol(Math.round(px) + dx, t, Math.round(pz) + dz) === B.gras || hol(Math.round(px) + dx, t, Math.round(pz) + dz) === B.moos) { setze(Math.round(px) + dx, t, Math.round(pz) + dz, B.weg); } } }
    }
  }
}
/* Ein Haus mit Satteldach: linke hintere Ecke, Breite, Tiefe, Aussehen */
function haus(name, x, z, b, t, o) {
  var gx, gz, k, ym, g = GRUND, x1 = x + b - 1, z1 = z + t - 1, a, c;
  fuelle(x - 1, g + 1, z - 1, x1 + 1, g + 9, z1 + 1, 0); fuelle(x, g - 1, z, x1, g, z1, B.bretter); fuelle(x, g, z, x1, g, z1, B[o.dielen || 'bretter']);
  for (gz = z; gz <= z1; gz++) { for (gx = x; gx <= x1; gx++) { if (gx === x || gx === x1 || gz === z || gz === z1) { for (k = 1; k <= 3; k++) { a = (gx === x || gx === x1) && (gz === z || gz === z1); setze(gx, g + k, gz, B[a ? o.eck || 'stamm' : k === 1 && o.sockel ? o.sockel : o.wand]); } } } }
  setze(x + o.tuer, g + 1, z1, B.tuer); setze(x + o.tuer, g + 2, z1, B.tueroben); TUERFARBE[platz(x + o.tuer, g + 1, z1)] = o.tuerfarbe;
  (o.fenster || []).forEach(function (f) { setze(x + f, g + 2, z1, B.glas); setze(x + f, g + 2, z, B.glas); }); setze(x, g + 2, z + 2, B.glas); setze(x1, g + 2, z + 2, B.glas);
  ym = Math.floor((t + 2) / 2);
  for (k = 0; k <= ym; k++) {
    for (gx = x - 1; gx <= x1 + 1; gx++) { a = z - 1 + k; c = z1 + 1 - k; if (a > c) { continue; } setze(gx, g + 4 + k, a, B[o.dach]); setze(gx, g + 4 + k, c, B[o.dach]); }
    for (gz = z + k; gz <= z1 - k; gz++) { setze(x, g + 4 + k, gz, B[o.wand]); setze(x1, g + 4 + k, gz, B[o.wand]); }
  }
  if (o.schlot) { for (k = 4; k < 5 + ym; k++) { setze(x + o.schlot, g + k, z + 1, B.ziegel); } }
  if (name) { besitz(name, x - 1, z - 1, x1 + 1, z1 + 1); }
}
/* Ein Marktstand mit Markise */
function marktstand(x, z, a, b, ware) {
  var i, g = GRUND + 1; for (i = 0; i < 4; i++) { setze(x + i, g, z, i === 1 ? B[ware] : B.tisch); setze(x + i, g + 2, z, B[i % 2 ? a : b]); setze(x + i, g + 2, z - 1, B[i % 2 ? a : b]); }
  [[0, 0], [3, 0], [0, -1], [3, -1]].forEach(function (p) { if (hol(x + p[0], g, z + p[1]) !== B.tisch) { setze(x + p[0], g, z + p[1], B.zaun); } setze(x + p[0], g + 1, z + p[1], B.zaun); });
}

function inselBauen() {
  var z1 = wuerfel(2026), hoehe = new Int8Array(LAGE), x, z, y, d, h, r, i, frei, p, g, naehe;
  leeren(welt); leeren(geschuetzt); BESITZER.length = 1; TUERFARBE = {}; SOCKEL.length = 0;

  /* 1. Form der Insel */
  naehe = function (a, b) { var m = 99, k, o; for (k in ORT) { o = ORT[k]; if (k !== 'sandbank') { m = Math.min(m, Math.sqrt((o[0] - a) * (o[0] - a) + (o[1] - b) * (o[1] - b))); } } return m; };
  for (z = 0; z < T; z++) { for (x = 0; x < W; x++) {
    d = Math.sqrt(Math.pow((x - 48) / 41, 2) + Math.pow((z - 37.5) / 28.5, 2)) + (rauschen(x / 8, z / 8, 1) - 0.5) * 0.24 + (rauschen(x / 3.5, z / 3.5, 2) - 0.5) * 0.05;
    /* Landzungen für Leuchtturm und Baumhaus, Bucht am Steg, Sandbank im Südwesten */
    d -= 0.34 * Math.exp(-(Math.pow(x - 81, 2) + Math.pow(z - 22, 2)) / 60); d -= 0.18 * Math.exp(-(Math.pow(x - 78, 2) + Math.pow(z - 52, 2)) / 70); d += 0.22 * Math.exp(-(Math.pow(x - 66, 2) + Math.pow(z - 66, 2)) / 40);
    d -= 0.1 * Math.exp(-(Math.pow(x - 41, 2) + Math.pow(z - 58, 2)) / 60);
    h = d < 0.86 ? GRUND : d < 1 ? 10 : d < 1.09 ? 9 : d < 1.16 ? 8 : Math.max(3, Math.floor(8 - (d - 1.16) * 46));
    r = Math.sqrt(Math.pow(x - 9, 2) + Math.pow((z - 65) * 1.4, 2)); if (r < 3.4) { h = Math.max(h, r < 2.4 ? 10 : 9); }
    if (d < 0.8) { h += Math.max(0, Math.floor((rauschen(x / 9, z / 9, 3) - 0.42) * 8 * klemme((naehe(x, z) - 6) / 7, 0, 1) * klemme((0.8 - d) * 9, 0, 1))); }
    /* Der Berg mit der Zeithöhle */
    r = Math.sqrt(Math.pow((x - 49) / 13, 2) + Math.pow((z - 13) / 7.2, 2)) + (rauschen(x / 4, z / 4, 4) - 0.5) * 0.34;
    if (r < 1 && d < 1.02) { h = Math.max(h, GRUND + Math.floor((1 - r) * 15)); }
    /* Über den oberen Kammern muss genug Fels liegen */
    KAMMERN.forEach(function (k) { var a = Math.max(0, Math.abs(x - k[0]) - k[3] - 1), b = Math.max(0, Math.abs(z - k[1]) - k[4] - 1), m = Math.max(a, b); if (m < 2) { h = Math.max(h, GRUND); } if (k[2] + 5 > GRUND + 1 && m < 4) { h = Math.max(h, k[2] + 5 - Math.floor(m * 1.6 + rauschen(x / 2, z / 2, 17) * 1.4)); } });
    hoehe[x + z * W] = h;
  } }
  /* Zu steile Stellen im Flachland glätten */
  for (i = 0; i < 3; i++) { for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) { p = x + z * W; if (hoehe[p] > GRUND && !(z < 23 && x > 34 && x < 64)) { g = Math.min(hoehe[p - 1], hoehe[p + 1], hoehe[p - W], hoehe[p + W]); if (hoehe[p] > g + 1) { hoehe[p] = g + 1; } } } } }
  /* Teich */
  for (z = 32; z < 45; z++) { for (x = 28; x < 42; x++) { r = Math.sqrt(Math.pow((x - 34.5) / 4.6, 2) + Math.pow((z - 38.5) / 3.2, 2)) + (rauschen(x / 3, z / 3, 6) - 0.5) * 0.4; if (r < 1) { hoehe[x + z * W] = r < 0.55 ? 8 : 9; } else if (r < 1.5) { hoehe[x + z * W] = Math.min(hoehe[x + z * W], 10 + (r > 1.25 ? 1 : 0)); } } }

  /* 2. Schichten */
  for (z = 0; z < T; z++) { for (x = 0; x < W; x++) {
    h = hoehe[x + z * W];
    for (y = 0; y <= Math.max(h, MEER); y++) {
      r = y > h ? B.wasser : y === 0 ? B.tief : h > GRUND + 3 && z < 23 ? (y === h && h < GRUND + 6 && rauschen(x / 3, z / 3, 8) > 0.55 ? B.gras : B.fels) : h <= 10 ? (y > h - 3 ? B.sand : B.stein) : y === h ? B.gras : y > h - 3 ? B.erde : B.stein;
      setze(x, y, z, r);
    }
    if (x > 28 && x < 42 && z > 32 && z < 45 && h <= 10 && hoehe[x + z * W] < 11) { setze(x, h, z, rauschen(x / 2, z / 2, 9) > 0.45 ? B.lehm : B.sand); }
  } }

  /* 3. Wege */
  wegLegen([[17, 50], [24, 49], [33, 45], [44, 42]]); wegLegen([[24, 48], [24, 40], [24, 33]]); wegLegen([[25, 34], [34, 32], [44, 38]]); wegLegen([[50, 44], [46, 50], [41, 54]]); wegLegen([[54, 44], [59, 50], [61, 57]]);
  wegLegen([[57, 42], [66, 45], [74, 50]]); wegLegen([[57, 40], [66, 32], [77, 27]]); wegLegen([[47, 36], [44, 28], [46, 23]]); wegLegen([[58, 38], [58, 44]]);

  /* 4. Dorf */
  g = GRUND + 1;
  haus('Mila', 19, 40, 6, 5, { wand: 'bretter', eck: 'stamm', dach: 'dachorange', tuer: 2, fenster: [4], tuerfarbe: '#ED7807' });
  setze(20, g, 41, B.bettkopf); setze(20, g, 42, B.bettfuss); setze(23, g, 41, B.tisch); setze(23, g + 1, 41, B.laterne);
  haus('Ben', 19, 25, 8, 6, { wand: 'bretter', eck: 'stamm', sockel: 'stein', dach: 'dachsee', tuer: 3, fenster: [1, 5], tuerfarbe: '#1C8C94' });
  setze(20, g, 26, B.werkbank); setze(21, g, 26, B.regal); setze(25, g, 26, B.fass); setze(25, g, 27, B.fass); setze(23, g, 26, B.tisch); setze(23, g + 1, 26, B.laterne); setze(25, g, 29, B.bettfuss); setze(25, g, 28, B.bettkopf);
  haus('Ada', 41, 28, 7, 6, { wand: 'putz', eck: 'ziegel', sockel: 'ziegel', dach: 'dachrot', tuer: 3, fenster: [1, 5], schlot: 5, tuerfarbe: '#5BB3D0' });
  setze(46, g, 29, B.ofen); setze(45, g, 29, B.ofen); setze(42, g, 29, B.regal); setze(42, g, 31, B.bettkopf); setze(42, g, 32, B.bettfuss); setze(43, g, 29, B.tisch); setze(43, g + 1, 29, B.brotkorb); setze(46, g, 31, B.laterne);
  haus('Frau Wolle', 55, 28, 7, 6, { wand: 'putz', eck: 'stamm', dach: 'dachlila', tuer: 3, fenster: [1, 5], tuerfarbe: '#8C4A7A' });
  setze(56, g, 29, B.wollelila); setze(57, g, 29, B.wollerosa); setze(57, g + 1, 29, B.wollegelb); setze(56, g + 1, 29, B.wolleblau); setze(60, g, 29, B.regal); setze(60, g, 31, B.bettkopf); setze(60, g, 32, B.bettfuss); setze(56, g, 32, B.laterne);
  haus('Opa Jonte', 35, 19, 6, 5, { wand: 'stamm', eck: 'stein', sockel: 'stein', dach: 'dachblau', tuer: 3, fenster: [1], schlot: 4, tuerfarbe: '#F2B705' });
  setze(36, g, 20, B.bettkopf); setze(36, g, 21, B.bettfuss); setze(39, g, 20, B.regal); setze(38, g, 20, B.laterne);

  /* Marktplatz */
  for (z = 36; z < 46; z++) { for (x = 43; x < 58; x++) { if (Math.pow((x - 50) / 7.4, 2) + Math.pow((z - 40.5) / 4.9, 2) < 1.05) { fuelle(x, GRUND + 1, z, x, GRUND + 4, z, 0); setze(x, GRUND, z, B.pflaster); } } }
  besitz('Dorf', 43, 34, 57, 46);
  marktstand(44, 38, 'stoffrot', 'stoffweiss', 'brotkorb'); marktstand(53, 38, 'stofflila', 'stoffweiss', 'korb');
  setze(50, g, 39, B.glocke); setze(48, g, 37, B.tafel);
  [[43, 42], [57, 42], [50, 45], [46, 34], [55, 34]].forEach(function (p) { setze(p[0], g, p[1], B.zaun); setze(p[0], g + 1, p[1], B.laterne); });

  /* Schafweide */
  for (x = 63; x < 73; x++) { for (z = 34; z < 42; z++) { y = boden(x, z); fuelle(x, GRUND + 1, z, x, y + 1, z, 0); setze(x, GRUND, z, B.gras); if ((x === 63 || x === 72 || z === 34 || z === 41) && !(x === 63 && z === 38)) { setze(x, g, z, B.zaun); } } }
  besitz('Frau Wolle', 63, 34, 72, 41);

  /* Leuchtturm */
  fuelle(74, GRUND + 1, 16, 86, GRUND + 12, 29, 0); for (z = 17; z < 28; z++) { for (x = 75; x < 86; x++) { if (Math.pow(x - 80, 2) + Math.pow(z - 21.5, 2) < 34) { for (y = 8; y <= GRUND; y++) { setze(x, y, z, y === GRUND ? B.gras : B.stein); } } } }
  for (y = g; y < g + 12; y++) { for (z = 18; z < 23; z++) { for (x = 78; x < 83; x++) {
    d = Math.max(Math.abs(x - 80), Math.abs(z - 20)); r = Math.abs(x - 80) + Math.abs(z - 20); if (d > 2 || r > 3) { continue; }
    if (y < g + 9) { setze(x, y, z, d === 2 || r === 3 ? B[Math.floor((y - g) / 3) % 2 ? 'rot' : 'putz'] : 0); }
    if (y === g + 9) { setze(x, y, z, B.pflaster); } if (y === g + 10) { setze(x, y, z, d === 2 || r === 3 ? B.glas : x === 80 && z === 20 ? B.laterne : 0); } if (y === g + 11) { setze(x, y, z, B.dachrot); }
  } } }
  setze(80, g + 12, 20, B.dachrot); setze(80, g, 22, B.tuer); setze(80, g + 1, 22, B.tueroben); TUERFARBE[platz(80, g, 22)] = '#2C3E70'; setze(80, GRUND, 20, B.bretter); setze(79, g, 19, B.regal); setze(80, g, 19, B.buch); setze(81, g, 19, B.laterne);
  fuelle(79, GRUND, 19, 81, GRUND, 21, B.bretter); LEUCHTFEUER = [80, g + 10, 20]; besitz('Käpt’n Klunker', 76, 16, 84, 25);

  /* Baumhaus */
  function grosserBaum(x, z) {
    var a, b, c, q; fuelle(x - 4, GRUND + 1, z - 4, x + 5, GRUND + 14, z + 5, 0); for (a = x - 5; a <= x + 6; a++) { for (b = z - 5; b <= z + 6; b++) { for (c = 9; c <= GRUND; c++) { if (hol(a, c, b) === B.wasser || c === GRUND) { setze(a, c, b, c === GRUND ? B.gras : B.sand); } } } }
    fuelle(x, g, z, x + 1, g + 8, z + 1, B.stamm);
    fuelle(x - 3, g + 4, z - 1, x + 4, g + 4, z + 3, B.bretter); fuelle(x, g + 4, z, x + 1, g + 4, z + 1, B.stamm);
    for (a = x - 3; a <= x + 4; a++) { for (b = z - 1; b <= z + 3; b++) { if ((a === x - 3 || a === x + 4 || b === z + 3 || b === z - 1) && !(a === x - 3 && b === z + 1)) { setze(a, g + 5, b, B.zaun); } } }
    /* Treppe aus Stegen an der Westseite */
    for (q = 0; q < 4; q++) { fuelle(x - 7 + q, g, z + 1, x - 7 + q, g + q, z + 1, B.bretter); }
    fuelle(x + 2, g + 5, z, x + 3, g + 7, z, B.bretter); setze(x + 3, g + 5, z + 1, B.laterne);
    for (c = 0; c < 6; c++) { for (a = x - 5; a <= x + 6; a++) { for (b = z - 5; b <= z + 5; b++) { q = Math.pow((a - x - 0.5) / 5.6, 2) + Math.pow((b - z + 0.5) / 4.8, 2) + Math.pow((c - 1.5) / 3.7, 2) + (hasch(a, b * 3 + c, 13) - 0.5) * 0.25; if (q < 1 && c + g + 8 < H && !hol(a, g + 8 + c, b)) { setze(a, g + 8 + c, b, B.laub); } } } }
    besitz('Lin', x - 7, z - 4, x + 6, z + 5);
  }
  grosserBaum(76, 48);

  /* Steg und Boot: Das Boot baut das Kind später selbst */
  for (z = 58; z < 69; z++) { for (x = 62; x < 65; x++) { if (hoehe[x + z * W] < 11) { setze(x, MEER, z, B.bretter); for (y = 5; y < MEER; y++) { if (hol(x, y, z) === B.sand && y > 7) { setze(x, y, z, B.wasser); } } setze(x, MEER + 1, z, 0); } } }
  setze(61, MEER + 1, 60, B.fass); setze(65, MEER + 1, 59, B.zaun); setze(65, MEER + 2, 59, B.laterne); besitz('Tarik', 61, 56, 66, 69);

  /* Museum vor der Höhle: Sockel für die Fundstücke */
  for (i = 0; i < 8; i++) { x = 51 + i; fuelle(x, g, 23, x, g + 3, 25, 0); setze(x, GRUND, 23, B.pflaster); setze(x, GRUND, 24, B.pflaster); setze(x, GRUND, 25, B.pflaster); setze(x, g, 23, B.sockel); SOCKEL.push([x, g, 23]); }
  besitz('Opa Jonte', 50, 22, 59, 25);

  /* Schatzkiste auf der Sandbank: Wer eine Brücke baut, kommt hin */
  setze(ORT.sandbank[0], 11, ORT.sandbank[1], B.truhe); baumBauen(ORT.sandbank[0] - 1, ORT.sandbank[1] - 1, 'palme', z1);

  zeithoehle();

  /* 5. Bauplatz des Kindes: eben und frei */
  for (z = BAUPLATZ[1]; z <= BAUPLATZ[3]; z++) { for (x = BAUPLATZ[0]; x <= BAUPLATZ[2]; x++) { fuelle(x, GRUND + 1, z, x, GRUND + 6, z, 0); for (y = 8; y <= GRUND; y++) { setze(x, y, z, y === GRUND ? B.gras : B.erde); } } }
  setze(BAUPLATZ[0], g, BAUPLATZ[1] - 1, B.schild);
  [[0, 0], [1, 0], [0, 1], [11, 0], [10, 0], [11, 1], [0, 8], [0, 7], [1, 8], [11, 8], [11, 7], [10, 8]].forEach(function (q) { setze(BAUPLATZ[0] + q[0], g, BAUPLATZ[1] + q[1], B.zaun); });

  /* 6. Bäume, Blumen, Steine */
  frei = function (x, z, r) { var a, b, k; for (a = -r; a <= r; a++) { for (b = -r; b <= r; b++) { if (!drin(x + a, 1, z + b) || geschuetzt[x + a + (z + b) * W]) { return false; } k = boden(x + a, z + b); if (Math.abs(k - boden(x, z)) > 1 || (Math.abs(a) < 2 && Math.abs(b) < 2 && hol(x + a, k - 1, z + b) !== B.gras) || BLOCK[hol(x + a, k - 1, z + b)].baum || BLOCK[hol(x + a, k - 1, z + b)].blatt || hol(x + a, k, z + b)) { return false; } } } return !(x > BAUPLATZ[0] - 3 && x < BAUPLATZ[2] + 3 && z > BAUPLATZ[1] - 3 && z < BAUPLATZ[3] + 3); };
  [[28, 45], [34, 46], [27, 51], [33, 51], [30, 57], [22, 54]].forEach(function (q) { baumBauen(q[0], q[1], 'apfel', z1); besitz('Mila', q[0] - 2, q[1] - 2, Math.min(q[0] + 2, BAUPLATZ[0] - (q[1] > 50 ? 1 : -2)), q[1] + 2); });
  for (i = 0; i < 1600; i++) {
    x = 4 + Math.floor(z1() * (W - 8)); z = 4 + Math.floor(z1() * (T - 8)); r = rauschen(x / 7, z / 7, 21);
    if (r > 0.47 && naehe(x, z) > 5 && frei(x, z, 2)) { baumBauen(x, z, 'baum', z1); }
  }
  /* Palmen am Strand */
  for (i = 0; i < 1500; i++) {
    x = 4 + Math.floor(z1() * (W - 8)); z = 4 + Math.floor(z1() * (T - 8)); y = boden(x, z);
    if (y === 11 && hol(x, 10, z) === B.sand && !hol(x, 11, z) && !geschuetzt[x + z * W] && rauschen(x / 5, z / 5, 22) > 0.42 && palmenFrei(x, z) && !(x < 15 && z > 59)) { baumBauen(x, z, 'palme', z1); }
  }
  /* Einzelne Felsen auf der Wiese */
  [[30, 27], [66, 27], [34, 58], [70, 30], [15, 38], [57, 48], [84, 42], [28, 21]].forEach(function (q) { var k, a, b, e = boden(q[0], q[1]); if (geschuetzt[q[0] + q[1] * W]) { return; } for (k = 0; k < 7; k++) { a = q[0] + Math.floor(z1() * 3) - 1; b = q[1] + Math.floor(z1() * 3) - 1; if (!geschuetzt[a + b * W] && hol(a, e - 1, b) && !BLOCK[hol(a, e - 1, b)].wasser && !BLOCK[hol(a, e - 1, b)].blatt /* nicht auf eine Baumkrone */ && !BLOCK[hol(a, e, b)].baum) { setze(a, e, b, B.stein); if (k > 4 && istFest(a, e, b)) { setze(a, e + 1, b, B.stein); } } } });
  for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) {
    y = boden(x, z); if (hol(x, y, z) || y >= H - 2) { continue; } r = z1(); d = hol(x, y - 1, z);
    if (d === B.gras && !(x >= BAUPLATZ[0] && x <= BAUPLATZ[2] && z >= BAUPLATZ[1] && z <= BAUPLATZ[3])) { if (r < 0.05 + rauschen(x / 5, z / 5, 31) * 0.12) { setze(x, y, z, B.halme); } else if (r > 0.955 && rauschen(x / 6, z / 6, 32) > 0.4) { setze(x, y, z, B[['blumerot', 'blumegelb', 'blumeblau'][Math.floor(rauschen(x / 4, z / 4, 33) * 2.99)]]); } else if (r > 0.942 && r < 0.948 && !geschuetzt[x + z * W]) { setze(x, y, z, B.beeren); } else if (r > 0.93 && r < 0.942) { setze(x, y, z, B.stock); } }
    if (d === B.sand && y === 11) { if (r < 0.012) { setze(x, y, z, B.kiesel); } else if (r < 0.018) { setze(x, y, z, B.seestern); } else if (r < 0.03) { setze(x, y, z, B.stock); } }
  } }
}
function palmenFrei(x, z) { var a, b, y; if (spiel.insel) { for (a = -4; a <= 4; a++) { for (b = -3; b <= 3; b++) { for (y = 11; y < 14; y++) { if (BLOCK[hol(x + a, y, z + b)].baum) { return false; } } } } return !(x > 9 && x < 24 && z > 48 && z < 62); } for (a = -5; a <= 5; a++) { for (b = -4; b <= 4; b++) { for (y = 11; y < 14; y++) { if (BLOCK[hol(x + a, y, z + b)].baum) { return false; } } } } return !(x > 8 && x < 23 && z > 46 && z < 61); /* Am Landeplatz soll nichts im Bild stehen */ }

/* Bäume. Dieselbe Funktion lässt später auch Setzlinge wachsen */
function baumBauen(x, z, art, z1) {
  var y = boden(x, z), h, a, b, c, q, n = 0, frucht = art === 'apfel' ? B.apfellaub : art === 'orange' ? B.orangenlaub : 0;
  function blatt(a, b, c, nr) { if (drin(a, b, c) && !hol(a, b, c)) { setze(a, b, c, nr); } }
  if (hol(x, y, z)) { setze(x, y, z, 0); }
  if (art === 'palme') {
    h = 4 + Math.floor(z1() * 2); q = z1() < 0.5 ? 1 : -1; for (a = 0; a < h; a++) { c = a > h - 3 ? q : 0; setze(x + c, y + a, z, B.palme); }
    a = x + q; b = y + h; blatt(a, b, z, B.palmblatt); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (r) { blatt(a + r[0], b, z + r[1], B.palmblatt); blatt(a + r[0] * 2, b, z + r[1] * 2, B.palmblatt); if (z1() < 0.7) { blatt(a + r[0] * 3, b - 1, z + r[1] * 3, B.palmblatt); } });
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(function (r) { blatt(a + r[0], b, z + r[1], B.palmblatt); blatt(a + r[0] * 2, b - 1, z + r[1] * 2, B.palmblatt); });
    return;
  }
  if (art === 'dschungel') { /* hoch, dunkel und voller Lianen */
    h = 6 + Math.floor(z1() * 3); for (a = 0; a < h; a++) { setze(x, y + a, z, B.urstamm); }
    for (b = -1; b <= 2; b++) { for (a = -3; a <= 3; a++) { for (c = -3; c <= 3; c++) { q = a * a + c * c + (b > 0 ? b * b * 2.2 : 0); if (q > (b < 0 ? 7 : 11) || (Math.abs(a) === 3 && Math.abs(c) === 3) || (b === -1 && q > 4 && z1() < 0.4)) { continue; } blatt(x + a, y + h + b, z + c, B.dschungel); } } }
    [[2, 1], [-2, 1], [1, 2], [-1, -2], [2, -1], [-1, 2]].forEach(function (r) { if (z1() > 0.45) { return; } for (c = y + h - 1; c > y && hol(x + r[0], c, z + r[1]) === B.dschungel; c--) { /* bis unter die Blätter */ } for (q = 1 + Math.floor(z1() * 3); q > 0 && c > y + 1 && !hol(x + r[0], c, z + r[1]) && (info(x + r[0], c + 1, z + r[1]).blatt); q--, c--) { setze(x + r[0], c, z + r[1], B.liane); } });
    return;
  }
  h = frucht ? 3 : 3 + Math.floor(z1() * 2); for (a = 0; a < h; a++) { setze(x, y + a, z, B.stamm); }
  for (b = -1; b <= 2; b++) { for (a = -2; a <= 2; a++) { for (c = -2; c <= 2; c++) {
    q = a * a + c * c + (b > 0 ? b * b * 1.6 : 0); if (q > (b < 0 ? 5.5 : 6.5) || (Math.abs(a) === 2 && Math.abs(c) === 2) || (b === 2 && q > 8)) { continue; }
    if (b === -1 && a * a + c * c > 4 && z1() < 0.35) { continue; }
    blatt(x + a, y + h + b, z + c, frucht && c > 0 && b < 1 && n < 5 && z1() < 0.5 ? (n++, frucht) : B.laub);
  } } }
}

/* ---------- Die Zeithöhle ----------
   Fünf Kammern, jede liegt tiefer als die davor. Je tiefer, desto älter ist, was dort liegt. Zwischen den Kammern liegt Geröll. */
var KAMMERN = [ /* Mitte x, z, Boden y, halbe Breite, halbe Tiefe */
  [46, 16, 12, 3, 2], [55, 14, 9, 3, 2], [64, 16, 7, 3, 2], [66, 25, 5, 3, 2], [55, 27, 3, 4, 2]
];
function zeithoehle() {
  var i, x, y, z, a, l, s;
  function schale(x0, y0, z0, x1, y1, z1) { fuelle(x0 - 1, y0 - 1, z0 - 1, x1 + 1, y1 + 1, z1 + 1, B.tief); }
  function gang(a, b) { /* von Kammer a nach b, erst waagerecht, dann in Stufen hinunter */
    var x0 = a[0], z0 = a[1], y0 = a[2], x1 = b[0], z1 = b[1], y1 = b[2], w = [], s, t, q = y0, i; s = x1 > x0 ? 1 : -1; t = z1 > z0 ? 1 : -1;
    /* In der Mitte abknicken, damit der Gang mitten in die nächste Kammer führt und nicht in ihre Ecke */
    if (Math.abs(x1 - x0) > Math.abs(z1 - z0)) { i = Math.round((x0 + s * a[3] + x1 - s * b[3]) / 2); for (x = x0; x !== i; x += s) { w.push([x, z0]); } for (z = z0; z !== z1; z += t) { w.push([i, z]); } for (x = i; x !== x1; x += s) { w.push([x, z1]); } } else { i = Math.round((z0 + t * a[4] + z1 - t * b[4]) / 2); for (z = z0; z !== i; z += t) { w.push([x0, z]); } for (x = x0; x !== x1; x += s) { w.push([x, i]); } for (z = i; z !== z1; z += t) { w.push([x1, z]); } }
    w.push([x1, z1]);
    w.forEach(function (p, i) { var in1 = Math.abs(p[0] - a[0]) <= a[3] && Math.abs(p[1] - a[1]) <= a[4], in2 = Math.abs(p[0] - b[0]) <= b[3] && Math.abs(p[1] - b[1]) <= b[4]; if (!in1 && q > y1 && !in2) { q--; } if (in2) { q = y1; } p[2] = q; p[3] = in1 || in2; });
    return w;
  }
  l = []; for (i = 0; i < KAMMERN.length - 1; i++) { l.push(gang(KAMMERN[i], KAMMERN[i + 1])); }
  KAMMERN.forEach(function (k) { schale(k[0] - k[3], k[2], k[1] - k[4], k[0] + k[3], k[2] + 2, k[1] + k[4]); });
  l.forEach(function (w) { w.forEach(function (p) { if (!p[3]) { schale(p[0], p[2], p[1], p[0], p[2] + 2, p[1]); } }); });
  KAMMERN.forEach(function (k, n) {
    for (x = k[0] - k[3]; x <= k[0] + k[3]; x++) { for (z = k[1] - k[4]; z <= k[1] + k[4]; z++) { a = Math.abs(x - k[0]) === k[3] && Math.abs(z - k[1]) === k[4]; for (y = k[2]; y < k[2] + 3; y++) { setze(x, y, z, a ? (hasch(x, z, y) < 0.3 ? B.kohle : B.fels) : 0); } setze(x, k[2] - 1, z, hasch(x, z, 61) < 0.3 ? B.stein : B.fels); } }
    setze(k[0] - k[3] + 1, k[2] + 1, k[1] - k[4] - 1, B.glitzer); if (n) { setze(k[0] + k[3] + 1, k[2] + 1, k[1], B.glitzer); }
  });
  l.forEach(function (w, n) {
    s = 0; w.forEach(function (p) { if (p[3]) { return; } for (y = p[2]; y < p[2] + 3; y++) { setze(p[0], y, p[1], 0); } if (s < 2) { setze(p[0], p[2], p[1], B.geroell); setze(p[0], p[2] + 1, p[1], B.geroell); setze(p[0], p[2] + 2, p[1], B.geroell); } s++; });
  });
  /* Eingang von Süden */
  for (z = 19; z < 24; z++) { for (y = 12; y < 15; y++) { for (x = 45; x < 48; x++) { if (hol(x, y, z)) { setze(x, y, z, 0); } } } for (x = 45; x < 48; x++) { setze(x, 11, z, z < 22 ? B.stein : B.weg); } }
  for (y = 12; y < 15; y++) { setze(44, y, 21, B.stamm); setze(48, y, 21, B.stamm); } for (x = 44; x < 49; x++) { setze(x, 15, 21, B.stamm); if (!hol(x, 15, 20)) { setze(x, 15, 20, B.fels); } if (!hol(x, 16, 20)) { setze(x, 16, 20, B.gras); } }
  for (x = 45; x < 48; x++) { for (y = 12; y < 15; y++) { setze(x, y, 19, 0); setze(x, y, 20, 0); } }
  setze(43, 12, 22, B.zaun); setze(43, 13, 22, B.laterne); setze(49, 12, 22, B.zaun); setze(49, 13, 22, B.laterne);
}
