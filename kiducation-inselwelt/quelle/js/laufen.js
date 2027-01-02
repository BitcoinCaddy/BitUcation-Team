/* ---------- Laufen: Feld für Feld, eine Stufe hoch geht von selbst ---------- */
var STUFE_RUNTER = 3, SPRUNG = 30;                /* Das Kind darf auch tiefer springen, wenn es keinen anderen Weg gibt. Es landet immer weich */
var schwimmt = false;                               /* Auf der Schildkröte geht es auch durch tiefes Wasser. Gilt nur, während der Weg des Kindes gerechnet wird */
/* Wie hoch stehen die Füße auf dem Nachbarfeld? -1: geht nicht */
function tritt(x, z, y, kopffrei, tief) {
  var c; if (x < 1 || z < 1 || x > W - 2 || z > T - 2) { return -1; }
  if (schwimmt && y >= MEER && y < MEER + 3 && hol(x, MEER, z) === B.wasser && !istFest(x, MEER + 1, z)) { return MEER; }
  for (c = y + (kopffrei ? 1 : 0); c >= y - (tief || STUFE_RUNTER) && c > 0; c--) {
    if (istFest(x, c, z)) { return -1; }
    if (istFest(x, c - 1, z)) { return !istFest(x, c + 1, z) && hol(x, c + 1, z) !== B.wasser ? c : -1; }
    if (istFest(x, c + 1, z) && c <= y) { return -1; }
  }
  return -1;
}
function nachbar(x, y, z, dx, dz, tief) {
  var frei = !istFest(x, y + 2, z), c, a, b;
  /* Wenig Schwerkraft: geradeaus auch zwei Stufen auf einmal */
  if (imAll && frei && !(dx && dz) && !istFest(x, y + 3, z) && istFest(x + dx, y + 1, z + dz) && !istFest(x + dx, y + 2, z + dz) && !istFest(x + dx, y + 3, z + dz) && x + dx > 0 && z + dz > 0 && x + dx < W - 1 && z + dz < T - 1) { return y + 2; }
  c = tritt(x + dx, z + dz, y, frei, dx && dz ? 0 : tief); if (c < 0) { return -1; }
  if (c > y && istFest(x + dx, c + 1, z + dz)) { return -1; }
  if (dx && dz) { a = tritt(x + dx, z, y, frei); b = tritt(x, z + dz, y, frei); if (a < 0 || b < 0 || Math.abs(a - y) > 1 || Math.abs(b - y) > 1 || Math.abs(c - y) > 1) { return -1; } }
  return c;
}
var RICHTUNG = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
/* Kürzester Weg. fertig(x, y, z) sagt, ob das Ziel erreicht ist, zx, zz geben die grobe Richtung vor */
function wegSuchen(x, y, z, zx, zz, fertig, grenze, tief) {
  var offen = [], von = {}, kosten = {}, k0 = platz(x, y, z), p, i, c, nx, nz, k, g, n = 0, l, best = null, bestF = 1e9, r;
  function fern(a, b) { var u = Math.abs(a - zx), v = Math.abs(b - zz); return Math.max(u, v) + Math.min(u, v) * 0.414; }
  function rein(o) { var i = offen.length, j; offen.push(o); while (i > 0) { j = (i - 1) >> 1; if (offen[j].f <= o.f) { break; } offen[i] = offen[j]; i = j; } offen[i] = o; }
  function raus() { var o = offen[0], e = offen.pop(), i = 0, j, m = offen.length; if (!m) { return o; } while (true) { j = i * 2 + 1; if (j >= m) { break; } if (j + 1 < m && offen[j + 1].f < offen[j].f) { j++; } if (offen[j].f >= e.f) { break; } offen[i] = offen[j]; i = j; } offen[i] = e; return o; }
  rein({ x: x, y: y, z: z, k: k0, g: 0, f: fern(x, z) }); kosten[k0] = 0;
  while (offen.length && n++ < (grenze || 5000)) {
    p = raus(); if (p.g > kosten[p.k]) { continue; }
    if (fertig(p.x, p.y, p.z)) { best = p; break; }
    r = fern(p.x, p.z) + p.g * 0.02; if (r < bestF) { bestF = r; l = p; }
    for (i = 0; i < 8; i++) {
      nx = p.x + RICHTUNG[i][0]; nz = p.z + RICHTUNG[i][1]; c = nachbar(p.x, p.y, p.z, RICHTUNG[i][0], RICHTUNG[i][1], tief); if (c < 0) { continue; }
      k = platz(nx, c, nz); g = p.g + (i > 3 ? 1.414 : 1) * (BLOCK[hol(nx, c - 1, nz)].schnell ? 0.85 : hol(nx, c, nz) === B.wasser ? (schwimmt ? 0.7 : 2) : 1) + (c < p.y - STUFE_RUNTER ? 5 : c < p.y - 1 ? 1 : 0);
      if (kosten[k] === undefined || g < kosten[k] - 0.001) { kosten[k] = g; von[k] = p; rein({ x: nx, y: c, z: nz, k: k, g: g, f: g + fern(nx, nz) }); }
    }
  }
  p = best || l; if (!p) { return null; } l = []; while (p && p.k !== k0) { l.unshift([p.x, p.y, p.z]); p = von[p.k]; }
  return { weg: l, da: !!best, eng: !best && !offen.length && n < 60 }; /* eng: Von hier kommt man fast nirgends hin */
}

/* Unterster Platz, auf dem man stehen kann: also unter Baumkronen und Dächern, nicht darauf */
function standplatz(x, z) { for (var y = 9; y < H - 2; y++) { if (istFest(x, y - 1, z) && !istFest(x, y, z) && !istFest(x, y + 1, z)) { return y; } } return boden(x, z); }

/* Ein Läufer hat ein Feld (x, y, z) und einen Ort dazwischen (px, py, pz) */
function laeufer(x, z, o) {
  var y = o && o.y !== undefined ? o.y : standplatz(x, z), l = { x: x, y: y, z: z, px: x + 0.5, py: y, pz: z + 0.5, vx: x, vy: y, vz: z, t: 1, dauer: 0.2, dreh: 0, zielDreh: 0, lauf: 0, takt: 0, weg: null, tut: '', schlag: 0, eigen: Math.random() * 9 }, k;
  for (k in o || {}) { l[k] = o[k]; } return l;
}
function hinstellen(l, x, z, y) { l.x = l.vx = x; l.z = l.vz = z; l.y = l.vy = y === undefined || y === null ? standplatz(x, z) : y; l.px = x + 0.5; l.py = l.y; l.pz = z + 0.5; l.t = 1; l.weg = null; }
function schauZu(l, x, z) { if (Math.abs(x - l.px) + Math.abs(z - l.pz) > 0.05) { l.zielDreh = Math.atan2(x - l.px, z - l.pz); } }
function schritt(l, dx, dz, tempo, tief) {
  var c = nachbar(l.x, l.y, l.z, dx, dz, tief), s;
  l.zielDreh = Math.atan2(dx, dz); if (c < 0) { return false; }
  s = schwimmt ? (hol(l.x + dx, c, l.z + dz) === B.wasser ? 1.3 : 0.65) : hol(l.x + dx, c, l.z + dz) === B.wasser ? 0.55 : BLOCK[hol(l.x + dx, c - 1, l.z + dz)].schnell ? 1.18 : 1;
  l.vx = l.x; l.vy = l.y; l.vz = l.z; l.x += dx; l.z += dz; l.y = c; l.t = 0; l.dauer = (dx && dz ? 1.414 : 1) / (tempo * s) + Math.max(0, l.vy - c - STUFE_RUNTER) * 0.06; if (imAll) { l.dauer *= 1.12; } l.schritte = (l.schritte || 0) + 1; return true;
}
/* Ist der Boden weg, fällt man hinunter */
function fallen(l) { var y; if (l.t < 1 || istFest(l.x, l.y - 1, l.z) || hol(l.x, l.y - 1, l.z) === B.wasser) { return false; } for (y = l.y - 1; y > 1 && !istFest(l.x, y - 1, l.z); y--) { /* weiter hinunter */ } l.vx = l.x; l.vz = l.z; l.vy = l.y; l.y = y; l.t = 0; l.dauer = 0.12 + 0.07 * (l.vy - y); l.weg = null; return true; }
function bewege(l, dt) {
  var a, h, d;
  if (l.t < 1) {
    l.t = Math.min(1, l.t + dt / l.dauer); a = l.t; h = l.y - l.vy;
    l.px = mitte(l.vx, l.x, a) + 0.5; l.pz = mitte(l.vz, l.z, a) + 0.5;
    l.py = h > 0 ? mitte(l.vy, l.y, weich(a * 1.5)) + Math.sin(a * Math.PI) * (imAll ? 0.45 : 0.12) : h < 0 ? mitte(l.vy, l.y, Math.pow(klemme(a * 1.4 - 0.4, 0, 1), 1.6)) : l.y; if (imAll && h <= 0) { l.py += Math.sin(a * Math.PI) * 0.16; }
    l.lauf = Math.min(1, l.lauf + dt * 8); l.takt += dt * 11 * Math.min(1.5, 0.2 / l.dauer + 0.3);
  } else { l.px = l.x + 0.5; l.pz = l.z + 0.5; l.py = l.y; }
  d = (l.zielDreh - l.dreh) % (Math.PI * 2); if (d > Math.PI) { d -= Math.PI * 2; } if (d < -Math.PI) { d += Math.PI * 2; } l.dreh += d * Math.min(1, dt * 14);
}
