/* ---------- Die Leute, der Krebs und die Tiere ---------- */
var leute = [], zwick = null, plapper = null, tilda = null, tiere = [];
var TAGPLATZ = { mila: [24, 48], ben: [23, 32], ada: [46, 40], wolle: [55, 40], jonte: [43, 24], tarik: [61, 58], lin: [73, 54], klunker: [79, 25] };
var NACHTPLATZ = { mila: [22, 42, 12], ben: [23, 28, 12], ada: [44, 31, 12], wolle: [58, 31, 12], jonte: [38, 21, 12], tarik: [60, 57], lin: [77, 50, 17], klunker: [80, 21, 12] };
function leuteName(id) { return id === 'zwick' ? 'Zwick' : id === 'plapper' ? 'Plapper' : id === 'tilda' ? 'Tilda' : LEUTE[id] ? LEUTE[id].name : GEGNER[id] ? GEGNER[id].n : ''; }
function leuteFinden(id) { var i; if (id === 'zwick') { return zwick; } if (id === 'plapper') { return plapper; } if (id === 'tilda') { return tilda; } for (i = 0; i < leute.length; i++) { if (leute[i].id === id) { return leute[i]; } } return null; }
/* Blip ist im ersten Raketenkapitel zu Gast auf der Schildkröteninsel */
function inselLeute() { return INSEL().leute.concat(spiel.insel === 2 && !spiel.frei && spiel.kapitel === 19 ? ['blip'] : []); }
function leuteBauen() {
  leute = inselLeute().map(function (id, i) { var p = TAGPLATZ[id]; return laeufer(p[0], p[1], { id: id, wer: LEUTE[id], eigen: i * 1.3, pause: i * 0.7, ziel: null }); });
  zwick = laeufer(ich.x + 1, ich.z, { id: 'zwick', wer: { name: 'Zwick' } });
  tiere = INSEL().tiere(); plapper = spiel.insel === 1 ? { id: 'plapper', wer: { name: 'Plapper' }, px: ich.x + 2.5, pz: ich.z - 1.5, py: boden(klemme(ich.x + 2, 0, W - 1), klemme(ich.z - 2, 0, T - 1)), dreh: 0, zielDreh: 0, takt: 0, pause: 2, eigen: 3 } : null;
  var h = D().tilda || TILDAPLATZ; tilda = spiel.insel === 2 ? laeufer(h[0], h[1], { id: 'tilda', wer: { name: 'Tilda' }, pause: 2, y: h[2] === undefined ? standplatz(h[0], h[1]) : h[2] }) : null;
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
    w = RICHTUNG[Math.floor(Math.random() * 4)]; if (Math.max(Math.abs(l.x + w[0] - p[0]), Math.abs(l.z + w[1] - p[1])) <= 1 && !hol(l.x + w[0], l.y, l.z + w[1]) && !beiTilda(l.x + w[0], l.z + w[1])) { schritt(l, w[0], w[1], 2.4); } else { l.zielDreh = (Math.random() - 0.5) * 1.6; }
  });
  zwickTick(dt); if (plapper) { plapperTick(dt); } if (tilda) { tildaTick(dt); } tiere.forEach(function (t) { TIERTICK[t.tier](t, dt); });
}
function beiTilda(x, z) { return !!tilda && !ich.reitet && Math.abs(tilda.x - x) < 2 && Math.abs(tilda.z - z) < 2; } /* Niemand läuft durch Tilda hindurch */
function zwickTick(dt) {
  var d, w, z = zwick; if (ich.reitet) { /* Zwick sitzt hinten auf dem Panzer */ z.x = z.vx = ich.x; z.y = z.vy = ich.y; z.z = z.vz = ich.z; z.t = 1; z.weg = null; z.lauf = 0; z.dreh = z.zielDreh = ich.dreh; z.px = ich.px - Math.sin(ich.dreh) * 0.5; z.pz = ich.pz - Math.cos(ich.dreh) * 0.5; z.py = ich.py + reitHoehe() + 0.1; if (z.redet && zeit > z.redetBis) { z.redet = false; } return; } bewege(z, dt); if (z.redet && zeit > z.redetBis) { z.redet = false; } if (z.t < 1 || fallen(z)) { return; } d = Math.max(Math.abs(z.x - ich.x), Math.abs(z.z - ich.z));
  if (d > 14 || Math.abs(z.y - ich.y) > 7) { hinstellen(z, ich.vx, ich.vz, ich.vy); return; }
  if (z.weg && z.weg.length && d > 1) { w = z.weg.shift(); if (!schritt(z, w[0] - z.x, w[2] - z.z, tempo() * 1.05)) { z.weg = null; } return; }
  z.lauf = Math.max(0, z.lauf - dt * 6); z.pause = (z.pause || 0) - dt; if (z.pause > 0) { return; }
  if (d > 2) { w = wegSuchen(z.x, z.y, z.z, ich.x, ich.z, function (x, y, c) { return Math.max(Math.abs(x - ich.x), Math.abs(c - ich.z)) <= 1; }, 500); if (w && w.weg.length) { z.weg = w.weg; } else { hinstellen(z, ich.vx, ich.vz, ich.vy); } z.pause = 0.1; } else { z.pause = 0.5; schauZu(z, ich.px, ich.pz); if (z.x === ich.x && z.z === ich.z) { w = RICHTUNG[Math.floor(Math.random() * 4)]; schritt(z, w[0], w[1], 4); } }
}
/* Wo gleich ein Block steht, machen Zwick und Plapper Platz */
function platzMachen(x, y, z) {
  if (zwick.x === x && zwick.z === z && zwick.y === y) { if (ich.vx === x && ich.vz === z) { hinstellen(zwick, ich.x, ich.z, ich.y); } else { hinstellen(zwick, ich.vx, ich.vz, ich.vy); } }
  if (plapper && !plapper.fliegt && Math.floor(plapper.px) === x && Math.floor(plapper.pz) === z && Math.floor(plapper.py + 0.1) === y) { plapper.pause = 0; }
}
/* Tilda hat es nie eilig. Wer auf ihr reitet, nimmt sie überallhin mit, auch übers Meer */
function tildaTick(dt) {
  var t = tilda, h = D().tilda, r, c; if (t.redet && zeit > t.redetBis) { t.redet = false; }
  if (ich.reitet) { t.x = t.vx = ich.x; t.y = t.vy = ich.y; t.z = t.vz = ich.z; t.t = 1; t.px = ich.px; t.pz = ich.pz; t.py = ich.py; t.dreh = t.zielDreh = ich.dreh; t.lauf = ich.lauf; t.takt = ich.takt * 0.55; t.schwimmt = nass(ich.px, ich.pz); return; }
  bewege(t, dt); t.schwimmt = nass(t.px, t.pz); if (t.t < 1 || fallen(t)) { return; } t.lauf = Math.max(0, t.lauf - dt * 3); t.pause -= dt; if (redeOffen && redeOffen.npc === t) { return; } if (t.pause > 0) { if (abstand(t.x, t.z) < 4) { schauZu(t, ich.px, ich.pz); } return; } t.pause = 3 + Math.random() * 6;
  if (h) { if (abstand(t.x, t.z) > 22 && !jetzt()) { tildaHeim(); } return; } if (Math.max(Math.abs(t.x - TILDAPLATZ[0]), Math.abs(t.z - TILDAPLATZ[1])) > 4) { tildaHeim(); return; }
  r = RICHTUNG[Math.floor(Math.random() * 4)]; c = nachbar(t.x, t.y, t.z, r[0], r[1]); if (c > 10 && !hol(t.x + r[0], c, t.z + r[1]) && Math.max(Math.abs(t.x + r[0] - TILDAPLATZ[0]), Math.abs(t.z + r[1] - TILDAPLATZ[1])) < 3) { schritt(t, r[0], r[1], 0.8); }
}
function nass(px, pz) { return hol(Math.floor(px), MEER, Math.floor(pz)) === B.wasser; }
function reitHoehe() { return 0.62 + (nass(ich.px, ich.pz) ? 0.42 : 0); }
function darfReiten() { return !!tilda && (!!spiel.frei || !!D().reiten); }
function aufsteigen() { if (!darfReiten() || ich.reitet) { return; } hinstellen(ich, tilda.x, tilda.z, tilda.y); ich.reitet = 1; D().reitet = 1; D().tilda = null; vorhaben = null; waehle(null); ton('ja'); if (!D().rittipp) { D().rittipp = 1; melde('Tippe aufs Meer. Tilda schwimmt mit dir, wohin du willst!', 'schildkroete'); } }
/* Absteigen geht überall, wo daneben fester Boden ist */
function abstieg() { var i, x, z, c; for (i = 0; i < 8; i++) { x = ich.x + RICHTUNG[i][0]; z = ich.z + RICHTUNG[i][1]; c = tritt(x, z, ich.y, true); if (c > 0 && !(c === MEER && wasserTiefe(x, z) > 1)) { return [x, z, c]; } } return null; }
function absteigen() { var o = abstieg(); if (!o) { melde('Hier ist das Wasser zu tief. Schwimm erst ans Ufer!', 'schildkroete'); ton('nein'); return; } tilda.x = tilda.vx = ich.x; tilda.z = tilda.vz = ich.z; tilda.y = tilda.vy = ich.y; tilda.pause = 4; D().tilda = [ich.x, ich.z, ich.y]; reitenAus(); hinstellen(ich, o[0], o[1], o[2]); ton('nimm'); }
function reitenAus() { ich.reitet = 0; D().reitet = 0; }
/* Plapper sitzt immer irgendwo in der Nähe: auf einem Dach, einem Zaun oder einem Baum */
function plapperTick(dt) {
  var p = plapper, i, x, z, y, d = Math.max(Math.abs(p.px - ich.px), Math.abs(p.pz - ich.pz)), best = null, w; if (p.redet && zeit > p.redetBis) { p.redet = false; }
  if (p.fliegt) { flugTick(p, dt); return; } i = (p.zielDreh - p.dreh) % 6.2832; if (i > 3.1416) { i -= 6.2832; } if (i < -3.1416) { i += 6.2832; } p.dreh += i * Math.min(1, dt * 8); p.pause -= dt; if (d < 6) { p.zielDreh = Math.atan2(ich.px - p.px, ich.pz - p.pz); }
  if (schnitt.modus === 2 || (d < 8 && p.pause > 0) || redeOffen) { return; } p.pause = 9 + Math.random() * 12;
  for (i = 0; i < 26; i++) { x = ich.x + Math.floor(Math.random() * 11) - 5; z = ich.z + Math.floor(Math.random() * 8) - 5; if (!drin(x, 1, z) || (x === ich.x && z === ich.z)) { continue; } y = boden(x, z); if (hol(x, y, z) === B.wasser || y > ich.y + 7 || y < ich.y - 2) { continue; } w = (y > ich.y ? 0 : 3) + Math.abs(y - ich.y - 2) * 0.5 + Math.random() * 2 + (z > ich.z ? 2 : 0); if (!best || w < best[0]) { best = [w, x, y, z]; } } if (best) { abflug(p, best[1], best[2], best[3]); }
}
function abflug(p, x, y, z) { p.fliegt = true; p.flug = 0; p.ax = p.px; p.ay = p.py; p.az = p.pz; p.zx = x + 0.5; p.zy = y; p.zz = z + 0.5; p.flugdauer = 0.6 + Math.sqrt((p.zx - p.px) * (p.zx - p.px) + (p.zz - p.pz) * (p.zz - p.pz)) / 9; p.dreh = p.zielDreh = Math.atan2(p.zx - p.px, p.zz - p.pz); }
function flugTick(p, dt) { var h; p.flug += dt / p.flugdauer; h = Math.min(1, p.flug); p.takt += dt * 17; p.px = mitte(p.ax, p.zx, h); p.pz = mitte(p.az, p.zz, h); p.py = mitte(p.ay, p.zy, h) + Math.sin(h * Math.PI) * 2.6; if (h >= 1) { p.fliegt = false; p.py = p.zy; } }
/* Er plappert nach, was er zuletzt gehört hat */
var aufgeschnappt = '';
function plapperHoert(text) { var s = text.split(/[.!?]+ /); s = s[s.length - 1].replace(/[.!?„“]+/g, ''); if (s.length > 3 && s.length < 70) { aufgeschnappt = s; } }
function plapperSagt() { rede([['plapper', '', aufgeschnappt ? 'Krah! ' + aufgeschnappt + '! Krah!' : 'Krah! Plapper merkt sich alles! Krah!']]); }
var TIERTICK = {
  papagei: function (p, dt) {
    var i, x, z, y; if (p.fliegt) { flugTick(p, dt); return; } p.pause -= dt; if (Math.abs(p.px - ich.px) + Math.abs(p.pz - ich.pz) > 5 && p.pause > 0) { return; } p.pause = 5 + Math.random() * 14;
    for (i = 0; i < 30; i++) { x = Math.floor(p.px + (Math.random() - 0.5) * 30); z = Math.floor(p.pz + (Math.random() - 0.5) * 24); if (!drin(x, 1, z)) { continue; } y = boden(x, z); if (y > 14 && y < 26 && Math.abs(x - ich.x) + Math.abs(z - ich.z) > 6) { abflug(p, x, y, z); return; } }
  },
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
  /* Krümel tollt über den Mond. Läuft er weg, weicht er dem Kind aus. Suchroboter rollen herum und hämmern */
  hund: function (t, dt) {
    var i, r, c, best = null, d, m = -1; bewege(t, dt); if (t.redet && zeit > t.redetBis) { t.redet = false; } if (t.t < 1 || fallen(t)) { return; } t.lauf = Math.max(0, t.lauf - dt * 5); t.pause -= dt; if (t.pause > 0) { return; }
    if (t.flieht) { if (abstand(t.x, t.z) > 6) { t.pause = 0.3; return; } for (i = 0; i < 8; i++) { r = RICHTUNG[i]; c = nachbar(t.x, t.y, t.z, r[0], r[1]); if (c < 0 || hol(t.x + r[0], c, t.z + r[1]) || !t.darf(t.x + r[0], t.z + r[1])) { continue; } d = Math.sqrt(Math.pow(t.x + r[0] - ich.px, 2) + Math.pow(t.z + r[1] - ich.pz, 2)) + Math.random() * 0.8; if (d > m) { m = d; best = r; } } if (best) { schritt(t, best[0], best[1], t.tempo || 4.2); } else { t.pause = 0.2; } return; }
    t.pause = 0.4 + Math.random() * 2.5; r = RICHTUNG[Math.floor(Math.random() * 4)]; c = nachbar(t.x, t.y, t.z, r[0], r[1]); if (c > 0 && !hol(t.x + r[0], c, t.z + r[1]) && t.darf(t.x + r[0], t.z + r[1])) { schritt(t, r[0], r[1], 3); }
  },
  robo: function (t, dt) { var r, c; bewege(t, dt); if (t.t < 1 || fallen(t)) { return; } t.lauf = Math.max(0, t.lauf - dt * 5); t.pause -= dt; if (t.pause > 0) { return; } t.hackt = !t.hackt && Math.random() < 0.5; t.pause = t.hackt ? 1.5 + Math.random() * 2 : 0.3 + Math.random(); if (t.hackt) { return; } r = RICHTUNG[Math.floor(Math.random() * 4)]; c = nachbar(t.x, t.y, t.z, r[0], r[1]); if (c > 0 && !hol(t.x + r[0], c, t.z + r[1]) && t.darf(t.x + r[0], t.z + r[1])) { schritt(t, r[0], r[1], 2.6); } },
  /* Junge Schildkröten krabbeln am Strand herum */
  kroete: function (t, dt) { var r; bewege(t, dt); if (t.t < 1) { return; } t.lauf = Math.max(0, t.lauf - dt * 4); t.pause -= dt; if (t.pause > 0) { return; } t.pause = 0.6 + Math.random() * 4; r = RICHTUNG[Math.floor(Math.random() * 4)]; if (hol(t.x + r[0], 10, t.z + r[1]) === B.sand && !hol(t.x + r[0], 11, t.z + r[1])) { schritt(t, r[0], r[1], 0.7); } },
  falter: function (t) { var a = zeit * 0.5 + t.eigen; t.px = t.mx + Math.sin(a) * 3 + Math.sin(a * 2.7) * 1.2; t.pz = t.mz + Math.cos(a * 0.8) * 2.4 + Math.cos(a * 2.1); t.py = 13.1 + Math.sin(a * 3.1) * 0.5; t.dreh = Math.cos(a) > 0 ? 1.4 : -1.4; }
};
function wesenMalen() {
  var i, l, s = kamera.weit * 0.9 + 12; function nah(e) { return Math.abs(e.px - kamera.x) < s * 1.3 && Math.abs(e.pz - kamera.z) < s && !(schnitt.modus === 2 && !schnitt.maske[klemme(Math.floor(e.px), 0, W - 1) + klemme(Math.floor(e.pz), 0, T - 1) * W]); }
  for (i = 0; i < leute.length; i++) { l = leute[i]; if (nah(l)) { figurLicht(l, l.px, l.py, l.pz); if (l.wer.robo) { blipMalen(l, l.px, l.py, l.pz); } else if (l.wer.alien) { quibuMalen(l, l.px, l.py, l.pz); } else { menschMalen(l.wer, l, l.px, l.py, l.pz); } schattenFleck(l.px, l.py + 0.02, l.pz, 0.5); } }
  if (nah(zwick)) { figurLicht(zwick, zwick.px, zwick.py, zwick.pz); krebsMalen(zwick, zwick.px, zwick.py, zwick.pz); if (imAll) { teil(0, 0, 0); helmMalen(5.800, 10.600, 1); } schattenFleck(zwick.px, zwick.py + 0.02, zwick.pz, 0.4); }
  if (plapper && nah(plapper)) { figurLicht(plapper, plapper.px, plapper.py, plapper.pz); papageiMalen(plapper, plapper.px, plapper.py, plapper.pz); schattenFleck(plapper.px, plapper.fliegt ? boden(klemme(Math.floor(plapper.px), 0, W - 1), klemme(Math.floor(plapper.pz), 0, T - 1)) + 0.03 : plapper.py + 0.02, plapper.pz, 0.3); }
  if (tilda && nah(tilda)) { figurLicht(tilda, tilda.px, tilda.py, tilda.pz); schildkroeteMalen(tilda, tilda.px, tilda.py + (tilda.schwimmt ? 0.42 : 0), tilda.pz, 1.15); if (!tilda.schwimmt) { schattenFleck(tilda.px, tilda.py + 0.02, tilda.pz, 0.85); } }
  tiere.forEach(function (t) { if (!nah(t) || (schnitt.modus === 2)) { return; } figurLicht(t, t.px, t.py, t.pz); if (t.tier === 'hund') { hundMalen(t, t.px, t.py, t.pz); schattenFleck(t.px, t.py + 0.02, t.pz, 0.4); } else if (t.tier === 'robo') { suchroboMalen(t, t.px, t.py, t.pz); schattenFleck(t.px, t.py + 0.02, t.pz, 0.4); } else if (t.tier === 'kroete') { schildkroeteMalen(t, t.px, t.py, t.pz, 0.42); schattenFleck(t.px, t.py + 0.02, t.pz, 0.32); } else if (t.tier === 'papagei') { papageiMalen(t, t.px, t.py, t.pz); if (!t.fliegt) { schattenFleck(t.px, t.py + 0.02, t.pz, 0.28); } } else if (t.tier === 'schaf') { schafMalen(t, t.px, t.py, t.pz); schattenFleck(t.px, t.py + 0.02, t.pz, 0.55); } else if (t.tier === 'moewe') { moeweMalen(t, t.px, t.py, t.pz); schattenFleck(t.px, t.fliegt ? boden(klemme(Math.floor(t.px), 0, W - 1), klemme(Math.floor(t.pz), 0, T - 1), 16) + 0.03 : t.py + 0.02, t.pz, 0.3); } else { falterMalen(t, t.px, t.py, t.pz); } });
}
/* Kisten und andere Sachen, die nicht aus Blöcken sind, sich aber antippen lassen: px, py, pz, h: Höhe, r: halbe Breite, tun */
var dinge3d = [];
/* Trifft der Strahl unter dem Finger ein Wesen? Zwick und Plapper sind immer in der Nähe. Wer gerade baut, soll nicht dauernd aus Versehen mit ihnen reden */
function wesenTreffer(s) {
  var best = null, t, r = finger ? 0.7 : 0.5; function pruef(e, h, b) { t = trifftKasten(s, e.px - b, e.py, e.pz - b, e.px + b, e.py + h, e.pz + b); if (t >= 0 && (!best || t < best.t)) { best = { t: t, wer: e }; } }
  gegner.forEach(function (g) { pruef(g, 1.3 * g.groesse, Math.max(r, 0.5 * g.groesse)); }); if (best) { best.t -= 2; return best; } /* Gegner gehen vor */
  leute.forEach(function (l) { pruef(l, 1.9, r); }); if (!gewaehlt) { pruef(zwick, 0.7, 0.5); if (plapper) { pruef(plapper, 0.9, 0.45); } if (tilda && !ich.reitet) { pruef(tilda, 1, 0.75); } } tiere.forEach(function (e) { if (e.tier === 'schaf' || e.tier === 'hund') { pruef(e, 1, 0.6); } }); dinge3d.forEach(function (e) { pruef(e, e.h, e.r); }); return best;
}
/* Wer vorn steht, ist gemeint. Nur Zwick und Plapper drängeln sich nicht vor, wenn dahinter etwas zum Sammeln oder Benutzen ist */
function wesenVorn(w, b) { return w && (!b || (w.t < b.t + 0.7 && !((w.wer === zwick || w.wer === plapper || w.wer === tilda) && (b.d.nimm || b.d.ernte || b.d.tun || echterBaum(b.x, b.y, b.z))))) ? w.wer : null; }
function ansprechen(l) {
  if (l.art && GEGNER[l.art]) { angreifen(l); return; } if (l.tun3) { l.tun3(l); return; } if (l.tier === 'hund') { hundAntippen(l); return; }
  if (l === tilda) { geheZu(l.x, l.y, l.z, 2, function () { schauZu(ich, l.px, l.pz); tildaFragen(); }); return; } if (l === zwick) { zwickFragen(); return; } if (l === plapper) { plapperSagt(); return; } if (l.tier === 'schaf') { geheZu(l.x, l.y, l.z, 1, function () { schauZu(ich, l.px, l.pz); ton('schaf'); melde(['Mäh!', 'Das Schaf kaut und schaut dich an.', 'Mäh? Mäh!'][Math.floor(Math.random() * 3)], 'wolleweiss'); }); return; }
  geheZu(l.x, l.y, l.z, 2, function () { if (abstand(l.x, l.z) > 3) { ansprechen(l); return; } l.weg = null; sprich(l.id); });
}
