/* ---------- Die Leute, der Krebs und die Tiere ---------- */
var leute = [], zwick = null, tiere = [];
var TAGPLATZ = { mila: [24, 48], ben: [23, 32], ada: [46, 40], wolle: [55, 40], jonte: [43, 24], tarik: [61, 58], lin: [73, 54], klunker: [79, 25] };
var NACHTPLATZ = { mila: [22, 42, 12], ben: [23, 28, 12], ada: [44, 31, 12], wolle: [58, 31, 12], jonte: [38, 21, 12], tarik: [60, 57], lin: [77, 50, 17], klunker: [80, 21, 12] };
function leuteName(id) { return id === 'zwick' ? 'Zwick' : LEUTE[id] ? LEUTE[id].name : ''; }
function leuteFinden(id) { var i; if (id === 'zwick') { return zwick; } for (i = 0; i < leute.length; i++) { if (leute[i].id === id) { return leute[i]; } } return null; }
function leuteBauen() {
  leute = Object.keys(LEUTE).map(function (id, i) { var p = TAGPLATZ[id]; return laeufer(p[0], p[1], { id: id, wer: LEUTE[id], eigen: i * 1.3, pause: i * 0.7, ziel: null }); });
  zwick = laeufer(ich.x + 1, ich.z, { id: 'zwick', wer: { name: 'Zwick' } });
  tiere = []; [[66, 37], [69, 39], [70, 36]].forEach(function (p) { tiere.push(laeufer(p[0], p[1], { tier: 'schaf', pause: Math.random() * 4 })); });
  [[12, 54], [30, 63], [84, 48], [20, 58]].forEach(function (p) { var x = p[0], z = p[1]; tiere.push(laeufer(x, z, { tier: 'moewe', pause: Math.random() * 5, takt: 0 })); });
  [[27, 46], [40, 52], [60, 47], [36, 48], [68, 48]].forEach(function (p, i) { tiere.push({ tier: 'falter', px: p[0], py: 13, pz: p[1], mx: p[0], mz: p[1], eigen: i * 2.1, dreh: 0, farbe: ['#FFC93C', '#F2A9C8', '#5BB3D0', '#FFFFFF', '#ED7807'][i] }); });
}
/* Wo soll jemand gerade sein? Die Geschichte darf es überschreiben */
function platzFuer(l) { var s = spiel.daten.plaetze && spiel.daten.plaetze[l.id]; if (s) { return s; } return istNacht() && !spiel.daten.wach ? NACHTPLATZ[l.id] : TAGPLATZ[l.id]; }
function leuteTick(dt) {
  leute.forEach(function (l) {
    var p = platzFuer(l), d, w, n; bewege(l, dt); if (l.redet && zeit > l.redetBis) { l.redet = false; }
    if (l.jubel > 0) { l.jubel -= dt; l.tut = 'jubelt'; } else if (l.tut === 'jubelt') { l.tut = ''; }
    if (l.t < 1 || fallen(l)) { return; } if (redeOffen && redeOffen.npc === l) { l.weg = null; l.lauf = 0; return; }
    d = Math.max(Math.abs(p[0] - l.x), Math.abs(p[1] - l.z));
    if (l.weg && l.weg.length) { w = l.weg.shift(); if (!schritt(l, w[0] - l.x, w[2] - l.z, l.eile ? 5.5 : 3.1)) { l.weg = null; l.pause = 0.5; } return; }
    l.lauf = Math.max(0, l.lauf - dt * 6); l.pause -= dt; if (l.pause > 0) { if (abstand(l.x, l.z) < 3 && !istNacht()) { schauZu(l, ich.px, ich.pz); } return; }
    n = p[2] === null ? undefined : p[2]; if (d > 3 || (n !== undefined && Math.abs(n - l.y) > 2)) {
      w = wegSuchen(l.x, l.y, l.z, p[0], p[1], function (x, y, z) { return x === p[0] && z === p[1] && (n === undefined || y === n); }, 3500); l.versuch = (l.versuch || 0) + 1;
      if (w && w.da) { l.weg = w.weg; l.versuch = 0; } else if (w && w.weg.length > 2 && l.versuch < 3) { l.weg = w.weg; } else { if (Math.abs(l.x - ich.x) > 13 || Math.abs(l.z - ich.z) > 11 || l.versuch > 5) { hinstellen(l, p[0], p[1], n); l.versuch = 0; } }
      l.pause = 0.4; return;
    }
    l.pause = 2 + Math.random() * 5; if (p[3] === 'still') { l.zielDreh = p[4] || 0; return; }
    w = RICHTUNG[Math.floor(Math.random() * 4)]; if (Math.max(Math.abs(l.x + w[0] - p[0]), Math.abs(l.z + w[1] - p[1])) <= 1 && !hol(l.x + w[0], l.y, l.z + w[1])) { schritt(l, w[0], w[1], 2.4); } else { l.zielDreh = (Math.random() - 0.5) * 1.6; }
  });
  zwickTick(dt); tiere.forEach(function (t) { TIERTICK[t.tier](t, dt); });
}
function zwickTick(dt) {
  var d, w, z = zwick; bewege(z, dt); if (z.redet && zeit > z.redetBis) { z.redet = false; } if (z.t < 1 || fallen(z)) { return; } d = Math.max(Math.abs(z.x - ich.x), Math.abs(z.z - ich.z));
  if (d > 14 || Math.abs(z.y - ich.y) > 7) { hinstellen(z, ich.vx, ich.vz, ich.vy); return; }
  if (z.weg && z.weg.length && d > 1) { w = z.weg.shift(); if (!schritt(z, w[0] - z.x, w[2] - z.z, tempo() * 1.05)) { z.weg = null; } return; }
  z.lauf = Math.max(0, z.lauf - dt * 6); z.pause = (z.pause || 0) - dt; if (z.pause > 0) { return; }
  if (d > 2) { w = wegSuchen(z.x, z.y, z.z, ich.x, ich.z, function (x, y, c) { return Math.max(Math.abs(x - ich.x), Math.abs(c - ich.z)) <= 1; }, 500); if (w && w.weg.length) { z.weg = w.weg; } else { hinstellen(z, ich.vx, ich.vz, ich.vy); } z.pause = 0.1; } else { z.pause = 0.5; schauZu(z, ich.px, ich.pz); if (z.x === ich.x && z.z === ich.z) { w = RICHTUNG[Math.floor(Math.random() * 4)]; schritt(z, w[0], w[1], 4); } }
}
var TIERTICK = {
  schaf: function (t, dt) { var r; bewege(t, dt); if (t.t < 1) { return; } t.lauf = Math.max(0, t.lauf - dt * 5); t.pause -= dt; if (t.pause > 0) { return; } t.pause = 1.5 + Math.random() * 5; t.frisst = Math.random() < 0.5; r = RICHTUNG[Math.floor(Math.random() * 4)]; if (!t.frisst && hol(t.x + r[0], t.y, t.z + r[1]) !== B.zaun && t.x + r[0] > 63 && t.x + r[0] < 72 && t.z + r[1] > 34 && t.z + r[1] < 41) { schritt(t, r[0], r[1], 1.6); } },
  moewe: function (t, dt) {
    var i, x, z, h; if (t.fliegt) { t.flug += dt / t.flugdauer; if (t.flug >= 1) { t.fliegt = false; hinstellen(t, t.zx, t.zz); t.pause = 2 + Math.random() * 4; return; } h = t.flug; t.px = mitte(t.ax, t.zx + 0.5, h); t.pz = mitte(t.az, t.zz + 0.5, h); t.py = mitte(t.ay, t.zy, h) + Math.sin(h * Math.PI) * 5; t.takt += dt * 13; t.dreh = Math.atan2(t.zx + 0.5 - t.ax, t.zz + 0.5 - t.az); return; }
    bewege(t, dt); if (t.t < 1) { return; } t.lauf = 0; t.pause -= dt;
    if (Math.abs(t.px - ich.px) < 2.6 && Math.abs(t.pz - ich.pz) < 2.6 || t.pause < -30) {
      for (i = 0; i < 60; i++) { x = Math.round(t.x + (Math.random() - 0.5) * 34); z = Math.round(t.z + (Math.random() - 0.5) * 30); if (drin(x, 1, z) && x > 3 && z > 3 && x < W - 4 && z < T - 4 && hol(x, 10, z) === B.sand && !hol(x, 11, z) && Math.abs(x - ich.x) > 6) { t.fliegt = true; t.flug = 0; t.ax = t.px; t.ay = t.py; t.az = t.pz; t.zx = x; t.zz = z; t.zy = 11; t.flugdauer = 1 + Math.sqrt((x - t.x) * (x - t.x) + (z - t.z) * (z - t.z)) / 7; return; } }
      t.pause = 1; return;
    }
    if (t.pause < 0) { t.pause = 1 + Math.random() * 4; i = RICHTUNG[Math.floor(Math.random() * 4)]; if (hol(t.x + i[0], 10, t.z + i[1]) === B.sand && !hol(t.x + i[0], 11, t.z + i[1])) { schritt(t, i[0], i[1], 2.5); } else { t.zielDreh = Math.random() * 6; } }
  },
  falter: function (t) { var a = zeit * 0.5 + t.eigen; t.px = t.mx + Math.sin(a) * 3 + Math.sin(a * 2.7) * 1.2; t.pz = t.mz + Math.cos(a * 0.8) * 2.4 + Math.cos(a * 2.1); t.py = 13.1 + Math.sin(a * 3.1) * 0.5; t.dreh = Math.cos(a) > 0 ? 1.4 : -1.4; }
};
function wesenMalen() {
  var i, l, s = kamera.weit * 0.9 + 12; function nah(e) { return Math.abs(e.px - kamera.x) < s * 1.3 && Math.abs(e.pz - kamera.z) < s && !(schnitt.modus === 2 && !schnitt.maske[klemme(Math.floor(e.px), 0, W - 1) + klemme(Math.floor(e.pz), 0, T - 1) * W]); }
  for (i = 0; i < leute.length; i++) { l = leute[i]; if (nah(l)) { figurLicht(l, l.px, l.py, l.pz); menschMalen(l.wer, l, l.px, l.py, l.pz); schattenFleck(l.px, l.py + 0.02, l.pz, 0.5); } }
  if (nah(zwick) && !spiel.frei) { figurLicht(zwick, zwick.px, zwick.py, zwick.pz); krebsMalen(zwick, zwick.px, zwick.py, zwick.pz); schattenFleck(zwick.px, zwick.py + 0.02, zwick.pz, 0.4); }
  tiere.forEach(function (t) { if (!nah(t) || (schnitt.modus === 2)) { return; } figurLicht(t, t.px, t.py, t.pz); if (t.tier === 'schaf') { schafMalen(t, t.px, t.py, t.pz); schattenFleck(t.px, t.py + 0.02, t.pz, 0.55); } else if (t.tier === 'moewe') { moeweMalen(t, t.px, t.py, t.pz); schattenFleck(t.px, t.fliegt ? boden(klemme(Math.floor(t.px), 0, W - 1), klemme(Math.floor(t.pz), 0, T - 1), 16) + 0.03 : t.py + 0.02, t.pz, 0.3); } else { falterMalen(t, t.px, t.py, t.pz); } });
}
/* Trifft der Strahl unter dem Finger ein Wesen? */
function wesenTreffer(s) {
  var best = null, t, r = finger ? 0.7 : 0.5; function pruef(e, h, b) { t = trifftKasten(s, e.px - b, e.py, e.pz - b, e.px + b, e.py + h, e.pz + b); if (t >= 0 && (!best || t < best.t)) { best = { t: t, wer: e }; } }
  leute.forEach(function (l) { pruef(l, 1.9, r); }); if (!spiel.frei) { pruef(zwick, 0.7, 0.5); } tiere.forEach(function (e) { if (e.tier === 'schaf') { pruef(e, 1, 0.6); } }); return best;
}
function ansprechen(l) {
  if (l === zwick) { zwickFragen(); return; } if (l.tier === 'schaf') { geheZu(l.x, l.y, l.z, 1, function () { schauZu(ich, l.px, l.pz); ton('schaf'); melde(['Mäh!', 'Das Schaf kaut und schaut dich an.', 'Mäh? Mäh!'][Math.floor(Math.random() * 3)], 'wolleweiss'); }); return; }
  geheZu(l.x, l.y, l.z, 2, function () { if (abstand(l.x, l.z) > 3) { ansprechen(l); return; } l.weg = null; sprich(l.id); });
}
