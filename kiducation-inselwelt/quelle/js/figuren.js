/* ---------- Figuren und Tiere aus Kästen ----------
   Alle Maße in Sechzehnteln eines Blocks. Eine Figur schaut nach Süden, zur Kamera, wenn dreh 0 ist. */
var tm = new Float32Array(12), gm = new Float32Array(12), tl = { so: 1, la: 0, hi: 15, sx: 0, sz: 0 }, tf = [0, 0, 0, 0, 0], ts = [0, 0, 0, 0, 0], ziel = null;
var SN = [-0.52 / 1.203, 1 / 1.203, 0.42 / 1.203], FARBEN = {};
function farbe(f) { return FARBEN[f] || (FARBEN[f] = hex(f)); }

/* Grundlage: Ort, Drehung um die Hochachse, Größe */
function figurSetzen(x, y, z, dreh, gross) {
  var c = Math.cos(dreh) * gross / 16, s = Math.sin(dreh) * gross / 16;
  gm[0] = c; gm[1] = 0; gm[2] = -s; gm[3] = 0; gm[4] = gross / 16; gm[5] = 0; gm[6] = s; gm[7] = 0; gm[8] = c; gm[9] = x; gm[10] = y; gm[11] = z;
  teil(0, 0, 0, 0, 0);
}
/* Körperteil: Drehpunkt, Drehung nach vorn (rx), Drehung zur Seite (rz), Drehung um die eigene Hochachse (ry) */
function teil(px, py, pz, rx, rz, ry) {
  var cx = Math.cos(rx || 0), sx = Math.sin(rx || 0), cz = Math.cos(rz || 0), sz = Math.sin(rz || 0), cy = Math.cos(ry || 0), sy = Math.sin(ry || 0), i, a, b, c, n, l, r0, r1, r2, r3, r4, r5, r6, r7, r8;
  /* R = Ry * Rz * Rx, spaltenweise */
  r0 = cy * cz; r1 = sz; r2 = -sy * cz; r3 = -cy * sz * cx + sy * sx; r4 = cz * cx; r5 = sy * sz * cx + cy * sx; r6 = cy * sz * sx + sy * cx; r7 = -cz * sx; r8 = -sy * sz * sx + cy * cx;
  for (i = 0; i < 3; i++) {
    a = gm[i]; b = gm[3 + i]; c = gm[6 + i];
    tm[i] = a * r0 + b * r1 + c * r2; tm[3 + i] = a * r3 + b * r4 + c * r5; tm[6 + i] = a * r6 + b * r7 + c * r8; tm[9 + i] = a * px + b * py + c * pz + gm[9 + i];
  }
  /* Helligkeit der sechs Seiten: oben, vorn, rechts, links, hinten */
  l = Math.sqrt(tm[3] * tm[3] + tm[4] * tm[4] + tm[5] * tm[5]) || 1;
  n = [[3, 1], [6, 1], [0, 1], [0, -1], [6, -1]];
  for (i = 0; i < 5; i++) { a = tm[n[i][0]] * n[i][1] / l; b = tm[n[i][0] + 1] * n[i][1] / l; c = tm[n[i][0] + 2] * n[i][1] / l; /* höchstens 1, sonst läuft das Byte über und die Fläche wird schwarz */ tf[i] = Math.min(1, 0.93 + 0.07 * b + 0.05 * c); ts[i] = Math.max(0, a * SN[0] + b * SN[1] + c * SN[2]) / SN[1]; if (ts[i] > 1) { ts[i] = 1; } }
}
var kx = new Float32Array(8), ky = new Float32Array(8), kz = new Float32Array(8);

function kiste(x0, y0, z0, x1, y1, z1, f, t) {
  var i, x, y, z, c = typeof f === 'string' ? farbe(f) : f, p = ziel || lebend.p, u0 = texU(t === undefined ? TEX.fein : t), v0 = texV(t === undefined ? TEX.fein : t), b = Math.min(15.9, x1 - x0), h = Math.min(15.9, y1 - y0), d = Math.min(15.9, z1 - z0), s, q, w, g;
  for (i = 0; i < 8; i++) {
    x = i & 1 ? x1 : x0; y = i & 2 ? y1 : y0; z = i & 4 ? z1 : z0;
    kx[i] = tm[0] * x + tm[3] * y + tm[6] * z + tm[9]; ky[i] = tm[1] * x + tm[4] * y + tm[7] * z + tm[10]; kz[i] = tm[2] * x + tm[5] * y + tm[8] * z + tm[11];
  }
  for (s = 0; s < 5; s++) {
    q = VIER[s]; w = s === 2 || s === 3 ? d : b; g = s === 0 ? d : h;
    for (i = 0; i < 4; i++) {
      p.ecke(kx[q[i]], ky[q[i]], kz[q[i]], (u0 + (i === 1 || i === 2 ? w : 0.05)) * U1, (v0 + (i < 2 ? g : 0.05)) * U1, c[0], c[1], c[2], 0, tf[s] * 255, ts[s] * tl.so * 255, tl.la * 17, tl.hi * 17, tl.sx, tl.sz);
    }
  }
}
/* Ecken der fünf sichtbaren Seiten, Nummer = x + 2y + 4z */
var VIER = [[6, 7, 3, 2], [4, 5, 7, 6], [5, 1, 3, 7], [0, 4, 6, 2], [1, 0, 2, 3]];

/* Licht dort holen, wo die Figur steht, und sanft überblenden */
function figurLicht(e, x, y, z) {
  var a = Math.floor(x), b = klemme(Math.floor(y + 0.6), 0, H - 1), c = Math.floor(z), ok = drin(a, b, c), p = ok ? platz(a, b, c) : 0, so = ok ? inSonne(a, b, c) : 1, hi = ok ? himmel[p] : 15, la = ok ? lampen[p] : 0;
  if (ok && istDicht(a, b, c)) { hi = 12; }
  if (e.lso === undefined) { e.lso = so; e.lhi = hi; e.lla = la; }
  e.lso += (so - e.lso) * 0.15; e.lhi += (hi - e.lhi) * 0.15; e.lla += (la - e.lla) * 0.15;
  tl.so = e.lso; tl.hi = e.lhi; tl.la = e.lla; tl.sx = klemme(a, 0, W - 1); tl.sz = klemme(c, 0, T - 1);
}
function schattenFleck(x, y, z, r) {
  var u = texU(TEX.schatten), v = texV(TEX.schatten), p = durch.p, a = klemme(Math.floor(x), 0, W - 1), b = klemme(Math.floor(z), 0, T - 1);
  p.ecke(x - r, y, z + r, (u + 0.1) * U1, (v + 15.9) * U1, 255, 255, 255, 0, 255, 0, 0, 255, a, b); p.ecke(x + r, y, z + r, (u + 15.9) * U1, (v + 15.9) * U1, 255, 255, 255, 0, 255, 0, 0, 255, a, b);
  p.ecke(x + r, y, z - r, (u + 15.9) * U1, (v + 0.1) * U1, 255, 255, 255, 0, 255, 0, 0, 255, a, b); p.ecke(x - r, y, z - r, (u + 0.1) * U1, (v + 0.1) * U1, 255, 255, 255, 0, 255, 0, 0, 255, a, b);
}

/* Die Leute. Farben wie auf den Zeichnungen der ersten KidUcation-Welt */
var LEUTE = {
  mila: { name: 'Mila', haut: '#A0653F', haar: '#2B1B17', kleid: '#ED7807', rand: '#CD550F', art: 'zoepfe', rock: 1 },
  ben: { name: 'Ben', haut: '#F6CFAE', haar: '#C9672C', kleid: '#1C8C94', rand: '#136A70', art: 'strubbel', hose: '#2C6FA8', streifen: '#EAF6F6' },
  wolle: { name: 'Frau Wolle', haut: '#EDBE9A', haar: '#D5D2CE', kleid: '#8C4A7A', rand: '#6E365E', art: 'dutt', brille: 1, schal: '#F2C9DF', gross: 1, rock: 1 },
  jonte: { name: 'Opa Jonte', haut: '#E3A983', haar: '#F4F1EC', kleid: '#F2B705', rand: '#C69300', art: 'kappe', kappe: '#1C2A52', hose: '#3F5560', bart: 1, gross: 1 },
  ada: { name: 'Ada', haut: '#6B4029', haar: '#1F1512', kleid: '#5BB3D0', rand: '#3E8FB0', art: 'haube', schuerze: 1, gross: 1, rock: 1 },
  tarik: { name: 'Tarik', haut: '#C98A5B', haar: '#2A1C18', kleid: '#4E8F3A', rand: '#2F6B22', art: 'kurz', hose: '#8A5A3C', gross: 1 },
  lin: { name: 'Lin', haut: '#F3CFA5', haar: '#1D1A1F', kleid: '#D9534F', rand: '#A93430', art: 'pony', rock: 1 },
  klunker: { name: 'Käpt’n Klunker', haut: '#EFBE98', haar: '#5B3420', kleid: '#2C3E70', rand: '#1C2A52', art: 'hut', hose: '#5E3B26', schnurr: 1, gross: 1 },
  noa: { name: 'Noa', haut: '#E8B48C', haar: '#7A3B1E', kleid: '#7564AB', rand: '#5B4B8A', art: 'locken', hose: '#2F6B4F', rolli: 1 },
  rosa: { name: 'Rosa', haut: '#C98A5B', haar: '#3A2A25', kleid: '#ED7807', rand: '#CD550F', art: 'helm', hose: '#3F5560', weste: 1, gross: 1 },
  sami: { name: 'Sami', haut: '#B97A4E', haar: '#241612', kleid: '#2F6B4F', rand: '#24543E', art: 'kurz', hose: '#5E3B26', bart: 1, gross: 1 },
  taler: { name: 'Frau Taler', haut: '#F3CFA5', haar: '#8F6A00', kleid: '#2C6FA8', rand: '#1B4B75', art: 'dutt', brille: 1, gross: 1, rock: 1 },
  yara: { name: 'Yara', haut: '#8A5636', haar: '#1F1512', kleid: '#4E8F3A', rand: '#2F6B22', art: 'locken', hose: '#8A5A3C', gross: 1 },
  ota: { name: 'Turmwart Ota', haut: '#EDBE9A', haar: '#8C979B', kleid: '#7564AB', rand: '#5B4B8A', kappe: '#5B4B8A', art: 'kappe', hose: '#3F5560', schnurr: 1, gross: 1 }
};
/* Gäste am Strand sehen jedes Mal anders aus */
function gastAussehen() {
  function eins(l) { return l[Math.floor(Math.random() * l.length)]; } var k = eins(['#5BB3D0', '#4E8F3A', '#F2B705', '#D9534F', '#F2A9C8', '#8B6FC0', '#1C8C94']);
  return { name: 'Gast', haut: eins(['#F6D7B8', '#D9A077', '#B97A4E', '#8A5636', '#6B4029']), haar: eins(['#1F1512', '#5B3420', '#E0B04A', '#C9672C', '#8C979B']), kleid: k, rand: heller(k, -0.18), kappe: eins(['#ED7807', '#FFC93C', '#3F92C4', '#FFF7E6']), art: eins(['kurz', 'strubbel', 'pony', 'zoepfe', 'locken', 'dutt', 'kappe', 'tuch']), hose: eins(['#2C6FA8', '#3F5560', '#8A5A3C']), gross: Math.random() < 0.6 ? 1 : 0, rock: Math.random() < 0.3 ? 1 : 0, rolli: Math.random() < 0.08 ? 1 : 0 };
}
function kopfMalen(w, blinzelt, mund) {
  var h = w.haar, k = w.haut;
  kiste(-5.500, 0, -5, 5.500, 10, 5, k);
  if (blinzelt) { kiste(-3.600, 4.600, 4.900, -1.600, 5.200, 5.200, '#12303A'); kiste(1.600, 4.600, 4.900, 3.600, 5.200, 5.200, '#12303A'); } else { kiste(-3.500, 3.700, 4.900, -1.700, 6.500, 5.250, '#12303A'); kiste(1.700, 3.700, 4.900, 3.500, 6.500, 5.250, '#12303A'); kiste(-3.400, 5.500, 5.200, -2.700, 6.300, 5.350, '#FFFFFF'); kiste(1.800, 5.500, 5.200, 2.500, 6.300, 5.350, '#FFFFFF'); }
  if (!w.bart) { kiste(-5, 2.300, 4.900, -3.600, 3.400, 5.150, '#EE8E78'); kiste(3.600, 2.300, 4.900, 5, 3.400, 5.150, '#EE8E78'); }
  if (!w.schnurr) { if (mund) { kiste(-1.400, 0.900, 4.900, 1.400, 2.700, 5.200, '#7E1F12'); } else { kiste(-1.500, 1.500, 4.900, 1.500, 2.300, 5.200, w.bart ? '#7E1F12' : '#B0442F'); } }
  if (w.bart) { kiste(-5.700, -1.500, 1, 5.700, 1.400, 6, h); kiste(-5.700, 1.400, 1, -2, 3.400, 5.800, h); kiste(2, 1.400, 1, 5.700, 3.400, 5.800, h); }
  if (w.schnurr) { kiste(-3.400, 1.600, 4.900, 3.400, 3, 6, h); kiste(-4.600, 0.600, 4.900, -3.200, 2.200, 5.800, h); kiste(3.200, 0.600, 4.900, 4.600, 2.200, 5.800, h); if (mund) { kiste(-1.200, 0.300, 4.900, 1.200, 1.500, 5.200, '#7E1F12'); } kiste(-4, 7, 4.900, -1.400, 7.800, 5.400, h); kiste(1.400, 7, 4.900, 4, 7.800, 5.400, h); }
  if (w.brille) { kiste(-4.300, 3.200, 5.200, -0.900, 3.700, 5.600, '#12303A'); kiste(-4.300, 6.600, 5.200, -0.900, 7.100, 5.600, '#12303A'); kiste(0.900, 3.200, 5.200, 4.300, 3.700, 5.600, '#12303A'); kiste(0.900, 6.600, 5.200, 4.300, 7.100, 5.600, '#12303A'); kiste(-0.900, 5, 5.200, 0.900, 5.600, 5.600, '#12303A'); }
  switch (w.art) {
    case 'zoepfe': kiste(-6, 7.600, -5.600, 6, 11, 5.400, h); kiste(-6, 1.500, -5.700, 6, 8, -2, h); kiste(-6, 4, -3, -5.200, 8, 3, h); kiste(5.200, 4, -3, 6, 8, 3, h);
      kiste(-11, 4, -4, -6.200, 9.500, 2, h); kiste(6.200, 4, -4, 11, 9.500, 2, h); kiste(-6.800, 5.600, -2.600, -5.800, 8, 0.400, '#FFC93C'); kiste(5.800, 5.600, -2.600, 6.800, 8, 0.400, '#FFC93C'); break;
    case 'strubbel': kiste(-6, 7.800, -5.600, 6, 10.800, 5.500, h); kiste(-6, 2.500, -5.700, 6, 8, -2.500, h); kiste(-6, 5, -3, -5.200, 8, 3.500, h); kiste(5.200, 5, -3, 6, 8, 3.500, h);
      kiste(-4.500, 10.800, -3, -1.500, 12.600, 1, h); kiste(0, 10.800, -4, 3, 13, -1, h); kiste(2, 10.800, 0.500, 4.800, 12, 3.500, h); kiste(-3, 10.800, 1.500, -0.500, 12, 4.200, h); kiste(-5.500, 6.700, 5, -2.500, 8, 5.800, h); kiste(1, 6.900, 5, 3.500, 8, 5.800, h); break;
    case 'dutt': kiste(-6, 7.200, -5.600, 6, 10.800, 5.500, h); kiste(-6, 1, -5.700, 6, 8, -1.500, h); kiste(-6, 3.500, -3, -5.200, 8, 3, h); kiste(5.200, 3.500, -3, 6, 8, 3, h); kiste(-2.700, 10.800, -4.200, 2.700, 15, 1, h); break;
    case 'kappe': kiste(-6, 7, -5.700, 6, 11.500, 5.600, w.kappe); kiste(-5, 6.600, 4, 5, 7.800, 9, heller(w.kappe, -0.2)); kiste(-1.100, 8.600, 5.500, 1.100, 10.600, 6, '#FFC93C'); kiste(-6, 2, -5.800, 6, 7, -3, h); kiste(-6, 3, -3, -5.300, 7, 1, h); kiste(5.300, 3, -3, 6, 7, 1, h); break;
    case 'haube': kiste(-6, 2, -5.700, 6, 7.500, -3, h); kiste(-6, 6.800, -5.700, 6, 8.800, 5.700, '#E4EDF0'); kiste(-6.800, 8.800, -6.400, 6.800, 14, 6.400, '#FFFFFF'); kiste(-5, 14, -5, 5, 15.300, 5, '#FFFFFF'); break;
    case 'kurz': kiste(-6, 7.800, -5.600, 6, 10.900, 5.400, h); kiste(-6, 2.500, -5.700, 6, 8, -3, h); kiste(-6, 5, -3, -5.300, 8, 2.500, h); kiste(5.300, 5, -3, 6, 8, 2.500, h); break;
    case 'pony': kiste(-6.200, 7, -5.700, 6.200, 11, 5.700, h); kiste(-6.300, -5, -6, 6.300, 8, -2.500, h); kiste(-6.300, -2, -3, -5.300, 8, 3, h); kiste(5.300, -2, -3, 6.300, 8, 3, h); break;
    case 'helm': kiste(-6, 1, -5.700, 6, 7, -2, h); kiste(-6, 3, -3, -5.200, 7, 2, h); kiste(5.200, 3, -3, 6, 7, 2, h); kiste(-6.800, 6.800, -6.200, 6.800, 8, 7.600, '#D99A00'); kiste(-6.200, 8, -5.800, 6.200, 12, 5.600, '#FFC93C'); kiste(-1.200, 8, -5.900, 1.200, 13, 5.700, '#FFE27A'); break;
    case 'hut': kiste(-6, 2, -5.700, 6, 7, -2.500, h); kiste(-9.500, 7.200, -7.500, 9.500, 8.700, 7.500, '#1C2A52'); kiste(-9.500, 8.700, 5.500, 9.500, 11.500, 7.500, '#1C2A52'); kiste(-9.500, 8.700, -7.500, -7.500, 11, 5.500, '#1C2A52'); kiste(7.500, 8.700, -7.500, 9.500, 11, 5.500, '#1C2A52'); kiste(-5.500, 8.700, -5, 5.500, 13, 5, '#24356A'); kiste(-9.600, 8.400, 7.400, 9.600, 9.300, 7.800, '#FFC93C'); kiste(-1.500, 9.400, 7.400, 1.500, 11.300, 7.900, '#FFF7E6'); break;
    case 'locken': kiste(-6.400, 7, -6, 6.400, 11.600, 5.200, h); kiste(-7, 0.500, -6.500, 7, 8, -2, h); kiste(-7.600, 2, -3, -5.300, 9.500, 2.500, h); kiste(5.300, 2, -3, 7.600, 9.500, 2.500, h); kiste(-4.500, 11.600, -4, 0, 13, 2, h); kiste(1, 11.600, -2, 5, 12.700, 3, h); kiste(-5, 7, 5, -1.500, 9.500, 6.200, h); kiste(1, 7.300, 5, 4.500, 9.800, 6.200, h); break;
    case 'tuch': kiste(-6.200, 7.400, -6, 6.200, 11.200, 5.600, w.kappe); kiste(-6.200, -2, -6, 6.200, 8, -2, w.kappe); kiste(-6.200, -2, -2, -4.700, 8, 5.200, w.kappe); kiste(4.700, -2, -2, 6.200, 8, 5.200, w.kappe); kiste(-6, -2.500, -4, 6, 0.200, 5.400, w.kappe); break;
    default: break;
  }
}
/* w: Aussehen, e: Bewegung { lauf: Schrittweite 0..1, takt, tut, hand, blick } */
function menschMalen(w, e, x, y, z) {
  if (imAll) { w = anzugVon(w); }
  var g = w.gross ? 1.12 : 1, s = Math.sin(e.takt) * 0.75 * e.lauf, hub = Math.abs(Math.cos(e.takt)) * 0.7 * e.lauf, atem = Math.sin(zeit * 2.1 + (e.eigen || 0)) * 0.12, schlag = 0, rl = -s, ll = s, ra = 0, la = 0, blinzelt = (zeit + (e.eigen || 0) * 3.7) % 4.3 < 0.13, mund = e.redet && Math.sin(zeit * 11) > -0.1, kopf = 0, bein = w.hose || heller(w.haut, 0);
  figurSetzen(x, y + (w.rolli ? 0 : hub / 16), z, e.dreh, g);
  if (e.tut === 'hackt') { schlag = Math.sin(e.schlag * Math.PI); rl = -2.6 + schlag * 2.2; ra = 0.1; }
  if (e.tut === 'winkt') { rl = -0.2; ra = 2.6 + Math.sin(zeit * 9) * 0.3; }
  if (e.tut === 'traegt') { rl = ll = -1.35; }
  if (e.tut === 'jubelt') { ra = 2.7 + Math.sin(zeit * 10) * 0.15; la = -ra; rl = ll = 0; }
  if (e.tut === 'pflueckt') { rl = ll = -2.5; }
  if (e.tut === 'baut') { rl = -1.5 + Math.sin(e.schlag * Math.PI) * 0.6; }
  if (w.rolli) {
    rolliMalen(e); teil(0, 0, 0);
    kiste(-4, 6, 0, -0.500, 9.500, 8, bein); kiste(0.500, 6, 0, 4, 9.500, 8, bein); kiste(-4, 1.500, 5.500, -0.500, 7, 8.500, bein); kiste(0.500, 1.500, 5.500, 4, 7, 8.500, bein); kiste(-4, 0.600, 5.500, -0.500, 2.600, 10, '#3A2A25'); kiste(0.500, 0.600, 5.500, 4, 2.600, 10, '#3A2A25');
    if (e.tut !== 'hackt' && e.tut !== 'winkt' && e.tut !== 'traegt' && e.tut !== 'jubelt' && e.tut !== 'pflueckt' && e.tut !== 'baut') { rl = -0.5 - s * 0.7; ll = -0.5 - s * 0.7; }
    oberkoerper(3.2);
    return;
  }
  /* Beine */
  teil(-2.200, 6.500, 0, s * 1.1, 0); kiste(-1.900, -4.500, -2, 1.900, 0.500, 2, bein); kiste(-2.100, -6.500, -2.200, 2.100, -4.500, 3.200, '#3A2A25');
  teil(2.200, 6.500, 0, -s * 1.1, 0); kiste(-1.900, -4.500, -2, 1.900, 0.500, 2, bein); kiste(-2.100, -6.500, -2.200, 2.100, -4.500, 3.200, '#3A2A25');
  oberkoerper(0);
  function oberkoerper(h) {
    teil(0, h, 0, e.tut === 'hackt' ? 0.15 * schlag : 0, 0);
    kiste(-4.500, 6.200, -2.800, 4.500, 14.300 + atem, 2.800, w.kleid);
    if (w.rock && !w.rolli) { kiste(-5.200, 4.200, -3.700, 5.200, 7.600, 3.700, w.kleid); kiste(-5.700, 2.600, -4.200, 5.700, 4.400, 4.200, w.rand); } else { kiste(-4.700, 6, -3, 4.700, 7.200, 3, w.rand); }
    if (w.streifen) { kiste(-4.650, 8.600, -2.950, 4.650, 9.700, 2.950, w.streifen); kiste(-4.650, 11.300, -2.950, 4.650, 12.400, 2.950, w.streifen); }
    if (w.weste) { kiste(-3.400, 6.200, 2.700, -2, 14, 3.200, '#FFF3C4'); kiste(2, 6.200, 2.700, 3.400, 14, 3.200, '#FFF3C4'); kiste(-4.700, 9.300, -3, 4.700, 10.400, 3.100, '#FFF3C4'); }
    if (w.schuerze) { kiste(-3.400, 3, 2.700, 3.400, 12, 4.500, '#FFFFFF'); }
    if (w.art === 'hut') { kiste(-0.500, 7.500, 2.700, 0.500, 13.500, 3.100, '#FFC93C'); }
    if (w.schal) { kiste(-4.900, 12.600, -3.500, 4.900, 15, 3.600, w.schal); kiste(1, 8, 2.800, 3.600, 13, 4, w.schal); }
    if (e.rucksack) { kiste(-3.600, 7, -6, 3.600, 13.600, -2.700, '#A8703F'); kiste(-3.800, 11, -6.300, 3.800, 14, -2.700, '#8A5A3C'); kiste(-0.800, 9.500, -6.600, 0.800, 11.500, -6, '#FFC93C'); }
    /* Arme: links ohne, rechts mit Werkzeug */
    teil(-5.900, 13.300 + h + atem, 0, ll, -0.08 + (la || 0)); kiste(-1.500, -3.500, -1.700, 1.500, 0.800, 1.700, w.kleid); kiste(-1.400, -7.500, -1.600, 1.400, -3.500, 1.600, w.aermel || w.haut);
    teil(5.900, 13.300 + h + atem, 0, rl, 0.08 + (ra || 0)); kiste(-1.500, -3.500, -1.700, 1.500, 0.800, 1.700, w.kleid); kiste(-1.400, -7.500, -1.600, 1.400, -3.500, 1.600, w.aermel || w.haut);
    if (e.hand) { handDing(e.hand); }
    kopf = e.redet ? Math.sin(zeit * 5) * 0.05 : e.tut === 'pflueckt' ? -0.25 : 0;
    teil(0, 14.200 + h + atem, 0, kopf + (e.nickt || 0), 0, e.blick || 0); kopfMalen(w, blinzelt, mund); if (w.all) { helmMalen(/^(hut|haube|zoepfe|locken|helm)$/.test(w.art) ? 8.400 : 7.300, w.art === 'haube' ? 15.500 : 12.800, -1.600); }
  }
}
function rolliMalen() {
  var s; teil(0, 0, 0); kiste(-5, 5.500, -4, 5, 7.200, 5, '#3F5560'); kiste(-5, 7, -5, 5, 15, -3.700, '#3F5560'); kiste(-4.600, 0.300, 5, 4.600, 1, 10.500, '#6E7F86'); kiste(-4, 0, 4.500, -2.800, 2.500, 6.500, '#3A2A25'); kiste(2.800, 0, 4.500, 4, 2.500, 6.500, '#3A2A25');
  for (s = -1; s < 2; s += 2) { kiste(s * 6.900 - 0.900, 0, -3.500, s * 6.900 + 0.900, 11, 3, '#3A2A25'); kiste(s * 6.900 - 0.880, 2.200, -5.700, s * 6.900 + 0.880, 8.800, 5.200, '#3A2A25'); kiste(s * 6.900 - 1.100, 3.500, -2, s * 6.900 + 1.100, 7.500, 1.500, '#B7C3C7'); }
}
function klingeMalen(f, g, l) { kiste(-0.700, -8.700, -2.500, 0.700, -7.300, 1.500, g); kiste(-2.600, -9, 1.500, 2.600, -7, 2.600, g); kiste(-1.300, -8.500, 2.600, 1.300, -7.500, l - 2, f); kiste(-0.700, -8.400, l - 2, 0.700, -7.600, l, f); }
/* Was jemand in der Hand hält, hängt am rechten Arm */
function handDing(d) {
  switch (d) {
    case 'axt': kiste(-0.700, -9, -1, 0.700, -7, 8.500, '#8A5A3C'); kiste(-0.600, -11.500, 5, 0.600, -6.500, 8.200, '#A9B7BC'); kiste(-0.500, -12.300, 4.400, 0.500, -11.300, 8.800, '#E4EDF0'); break;
    case 'hacke': kiste(-0.700, -9, -1, 0.700, -7, 9, '#8A5A3C'); kiste(-0.700, -13, 7, 0.700, -3, 9, '#8C979B'); kiste(-0.600, -14.500, 6, 0.600, -12.500, 8, '#C7D5DA'); kiste(-0.600, -3.500, 6, 0.600, -1.500, 8, '#C7D5DA'); break;
    case 'schaufel': kiste(-0.700, -9, -1, 0.700, -7, 8, '#8A5A3C'); kiste(-2, -10, 8, 2, -6, 13, '#A9B7BC'); break;
    case 'laterne': kiste(-0.400, -9, -0.400, 0.400, -7, 0.400, '#5E3B26'); kiste(-1.800, -10, -1.800, 1.800, -9, 1.800, '#5E3B26'); kiste(-1.500, -13.500, -1.500, 1.500, -10, 1.500, '#FFE9A8'); kiste(-1.800, -14.300, -1.800, 1.800, -13.500, 1.800, '#5E3B26'); break;
    case 'knueppel': kiste(-0.800, -9, -1, 0.800, -7, 5, '#8A5A3C'); kiste(-1.400, -9.600, 5, 1.400, -6.600, 11, '#A9744F'); break;
    case 'holzschwert': case 'steinschwert': case 'kristallschwert': case 'sternenklinge': klingeMalen(d === 'holzschwert' ? '#C08A52' : d === 'steinschwert' ? '#A9B7BC' : d === 'kristallschwert' ? '#8CDCE8' : '#E8D9FF', d === 'sternenklinge' ? '#FFC93C' : d === 'kristallschwert' ? '#5B3FA0' : '#5E3B26', d === 'sternenklinge' ? 21 : 18); break;
    case 'schleuder': kiste(-0.600, -10, -1, 0.600, -6, 1, '#8A5A3C'); kiste(-2.200, -9, 1, -1.200, -7, 5, '#8A5A3C'); kiste(1.200, -9, 1, 2.200, -7, 5, '#8A5A3C'); kiste(-2, -8.400, 4.400, 2, -7.700, 5, '#3A2A25'); break;
    case 'angel': kiste(-0.400, -8.500, -1, 0.400, -7.500, 22, '#C08A52'); kiste(-0.250, -8.300, 21.500, 0.250, -6, 22.200, '#6B4630'); break;
    default: kiste(-2.200, -11, -2.200, 2.200, -6.600, 2.200, '#D9A468');
  }
}

/* ---------- Tiere ---------- */
function krebsMalen(e, x, y, z) {
  var i, s, h = Math.abs(Math.sin(e.takt * 2)) * 0.5 * e.lauf; figurSetzen(x, y + h / 16, z, e.dreh, 0.95);
  kiste(-4.500, 1.800, -3, 4.500, 5.600, 3, '#E2573F'); kiste(-3.500, 5.600, -2.200, 3.500, 6.400, 2.200, '#EE6B50'); kiste(-2.600, 5.600, 1.700, -1.600, 8, 2.600, '#E2573F'); kiste(1.600, 5.600, 1.700, 2.600, 8, 2.600, '#E2573F');
  kiste(-3.100, 7.600, 1.500, -1.100, 9.600, 3.200, '#FFFFFF'); kiste(1.100, 7.600, 1.500, 3.100, 9.600, 3.200, '#FFFFFF'); kiste(-2.500, 8, 3, -1.500, 9.100, 3.500, '#12303A'); kiste(1.500, 8, 3, 2.500, 9.100, 3.500, '#12303A'); kiste(-1.300, 3, 2.900, 1.300, 3.700, 3.200, '#7E1F12');
  for (i = 0; i < 3; i++) { s = Math.sin(e.takt * 2 + i * 2) * 0.5 * e.lauf; teil(-4.500, 3, -1.800 + i * 1.700, 0, -0.5 - s); kiste(-3.200, -0.500, -0.500, 0, 0.500, 0.500, '#C93F2A'); teil(4.500, 3, -1.800 + i * 1.700, 0, 0.5 + s); kiste(0, -0.500, -0.500, 3.200, 0.500, 0.500, '#C93F2A'); }
  s = e.redet ? Math.sin(zeit * 9) * 0.3 : Math.sin(zeit * 2) * 0.08;
  teil(-5, 4.500, 1.500, 0, -0.9 - s); kiste(-4, -0.700, -0.700, 0, 0.700, 0.700, '#E2573F'); kiste(-8, -1.800, -1.300, -3.800, 1.800, 1.300, '#EE6B50');
  teil(5, 4.500, 1.500, 0, 0.9 + s); kiste(0, -0.700, -0.700, 4, 0.700, 0.700, '#E2573F'); kiste(3.800, -1.800, -1.300, 8, 1.800, 1.300, '#EE6B50');
}
function schafMalen(e, x, y, z) {
  var s = Math.sin(e.takt) * 0.6 * e.lauf, k = e.frisst ? 0.7 : 0, f = e.geschoren ? '#F3D9C6' : '#FAF7F0'; figurSetzen(x, y, z, e.dreh, 1);
  [[-3, 5, s], [3, 5, -s], [-3, -4.500, -s], [3, -4.500, s]].forEach(function (b) { teil(b[0], 5, b[1], b[2], 0); kiste(-1.300, -5, -1.300, 1.300, 1, 1.300, '#5E4A42'); });
  teil(0, 0, 0); if (e.geschoren) { kiste(-3.700, 4.500, -6.500, 3.700, 10.500, 6.500, f); } else { kiste(-5, 4.200, -7.500, 5, 12.500, 7.500, f); kiste(-4, 12.500, -6, 4, 13.700, 6, '#FFFFFF'); kiste(-5.700, 5.500, -6, 5.700, 11.500, 6, f); }
  teil(0, 10, 7, k, 0); kiste(-2.500, -2.500, 0, 2.500, 3, 5.500, '#6B5349'); if (!e.geschoren) { kiste(-3, 2, -0.500, 3, 4.700, 3, '#FFFFFF'); } kiste(-4.300, 0.500, 1, -2.500, 2, 2.600, '#5E4A42'); kiste(2.500, 0.500, 1, 4.300, 2, 2.600, '#5E4A42'); kiste(-1.900, 0.500, 5.300, -0.900, 1.800, 5.700, '#FFFFFF'); kiste(0.900, 0.500, 5.300, 1.900, 1.800, 5.700, '#FFFFFF'); kiste(-1.500, 0.700, 5.600, -1, 1.500, 5.800, '#12303A'); kiste(1, 0.700, 5.600, 1.500, 1.500, 5.800, '#12303A');
}
function moeweMalen(e, x, y, z) {
  var f = e.fliegt ? Math.sin(e.takt) * 0.55 : 1.45; figurSetzen(x, y, z, e.dreh, 0.95);
  kiste(-2, 2.500, -4, 2, 6, 4, '#FFFFFF'); kiste(-1.500, 3.500, -7, 1.500, 5, -4, '#C7D5DA'); kiste(-1.600, 5, 3, 1.600, 8.500, 6, '#FFFFFF'); kiste(-0.700, 6, 6, 0.700, 7, 8.500, '#F2A61C'); kiste(-1.700, 6.800, 4.600, 1.700, 7.700, 5.400, '#12303A');
  if (!e.fliegt) { kiste(-1.300, 0, -0.500, -0.500, 2.500, 0.500, '#F2A61C'); kiste(0.500, 0, -0.500, 1.300, 2.500, 0.500, '#F2A61C'); }
  teil(-2, 5.300, 0, 0, f); kiste(-8, -0.400, -2.500, 0, 0.500, 2.500, '#B7C3C7'); kiste(-10.500, -0.300, -2, -8, 0.400, 1.500, '#3F5560');
  teil(2, 5.300, 0, 0, -f); kiste(0, -0.400, -2.500, 8, 0.500, 2.500, '#B7C3C7'); kiste(8, -0.300, -2, 10.500, 0.400, 1.500, '#3F5560');
}
function falterMalen(e, x, y, z) {
  var f = Math.sin(zeit * 14 + e.eigen) * 1.1; figurSetzen(x, y, z, e.dreh, 0.9); kiste(-0.300, 0, -1.500, 0.300, 0.700, 1.500, '#3A2A25');
  teil(-0.300, 0.400, 0, 0, f); kiste(-3, 0, -1.800, 0, 0.250, 1.800, e.farbe); teil(0.300, 0.400, 0, 0, -f); kiste(0, 0, -1.800, 3, 0.250, 1.800, e.farbe);
}
/* Schildkröte. gross: 1.15 für Tilda, viel kleiner für die Jungen am Strand. Tilda trägt eine Brille, sie ist ja schon 150 */
function schildkroeteMalen(e, x, y, z, gross) {
  var s = Math.sin(e.takt || 0) * (e.schwimmt ? 0.75 : 0.45) * (e.schwimmt ? Math.max(0.35, e.lauf || 0) : e.lauf || 0), nick = e.redet ? Math.sin(zeit * 6) * 0.1 : Math.sin(zeit * 0.9 + (e.eigen || 0)) * 0.05, i, q;
  figurSetzen(x, y + (e.schwimmt ? Math.sin(zeit * 1.7) * 0.04 : 0), z, e.dreh, gross);
  [[-8, 9, s, -1], [8, 9, -s, 1], [-7, -8, -s, -1], [7, -8, s, 1]].forEach(function (b, n) { teil(b[0], 3.500, b[1], 0, b[3] * -0.12, b[2] * b[3] * -1 + (n < 2 ? b[3] * -0.35 : b[3] * 0.35)); q = n < 2 ? 9 : 6; kiste(b[3] < 0 ? -q : 0, -3, -2.500, b[3] < 0 ? 0 : q, 0, 2.500, '#6FB26A'); kiste(b[3] < 0 ? -q : q - 3, -3.200, -1.800, b[3] < 0 ? 3 - q : q, 0.200, 1.800, '#8CCB7F'); });
  teil(0, 0, 0); kiste(-9.600, 3, -11, 9.600, 5.500, 11, '#E8C873'); kiste(-9, 5, -10.400, 9, 8, 10.400, '#4C8E4B'); kiste(-7.600, 8, -8.800, 7.600, 10.800, 8.800, '#427F43'); kiste(-5.200, 10.800, -6, 5.200, 12.600, 6, '#4C8E4B'); kiste(-1.500, 3, -14, 1.500, 5, -11, '#6FB26A');
  for (i = -1; i < 2; i++) { kiste(-3, 12.500, i * 3.900 - 1.500, 3, 13.100, i * 3.900 + 1.500, '#7CB56E'); kiste(-7, 10.700, i * 5.400 - 2, -5.300, 11.200, i * 5.400 + 2, '#7CB56E'); kiste(5.300, 10.700, i * 5.400 - 2, 7, 11.200, i * 5.400 + 2, '#7CB56E'); }
  teil(0, 5, 10, nick, 0, e.blick || 0); kiste(-2.200, -1.500, 0, 2.200, 2.500, 5, '#7CBF72'); kiste(-3.600, -1.500, 4, 3.600, 5, 11, '#8CCB7F'); kiste(-2.400, 0, 10.900, 2.400, 0.700, 11.300, '#3F7F46'); if (e.redet && Math.sin(zeit * 10) > 0) { kiste(-1.800, -0.800, 10.900, 1.800, 0.700, 11.300, '#7E1F12'); }
  kiste(-2.900, 2, 10.800, -1.300, 4, 11.300, '#12303A'); kiste(1.300, 2, 10.800, 2.900, 4, 11.300, '#12303A'); kiste(-2.800, 3.200, 11.200, -2.200, 3.800, 11.400, '#FFFFFF'); kiste(1.400, 3.200, 11.200, 2, 3.800, 11.400, '#FFFFFF');
  if (e.id === 'tilda') { [-2.100, 2.100].forEach(function (m) { kiste(m - 1.600, 4.300, 11.200, m + 1.600, 4.800, 11.700, '#D9412F'); kiste(m - 1.600, 1.300, 11.200, m + 1.600, 1.800, 11.700, '#D9412F'); kiste(m - 1.600, 1.300, 11.200, m - 1.200, 4.800, 11.700, '#D9412F'); kiste(m + 1.200, 1.300, 11.200, m + 1.600, 4.800, 11.700, '#D9412F'); }); kiste(-0.600, 3, 11.200, 0.600, 3.500, 11.700, '#D9412F'); }
}
/* Ein Drachen am Himmel. Er steht schräg im Wind und zieht einen Schwanz hinter sich her */
var DRACHENFARBEN = [['#1C8C94', '#ED7807'], ['#D9534F', '#FFC93C'], ['#8B6FC0', '#F2A9C8'], ['#3F92C4', '#FFFFFF'], ['#5BAE52', '#FFE27A'], ['#F0588F', '#5BB3D0']];
function drachenMalen(x, y, z, nr, gross) {
  var f = DRACHENFARBEN[nr % 6], a = zeit * 1.6 + nr * 1.9, i, w; tl.so = 1; tl.hi = 15; tl.la = 0; tl.sx = klemme(Math.floor(x), 0, W - 1); tl.sz = klemme(Math.floor(z), 0, T - 1);
  figurSetzen(x, y, z, Math.sin(a * 0.6) * 0.3, gross || 1); teil(0, 0, 0, -0.55 + Math.sin(a) * 0.08, Math.sin(a * 0.8) * 0.22);
  for (i = 0; i < 7; i++) { w = [2, 5, 8, 6, 4.500, 3, 1.500][i]; kiste(-w, 6 - i * 2.500, -0.400, 0, 8.500 - i * 2.500, 0.400, f[i % 2 ? 1 : 0]); kiste(0, 6 - i * 2.500, -0.400, w, 8.500 - i * 2.500, 0.400, f[i % 2 ? 0 : 1]); } kiste(-0.400, -9, 0.300, 0.400, 8.500, 0.800, '#5E3B26');
  for (i = 1; i < 6; i++) { figurSetzen(x + Math.sin(a + i * 0.7) * 0.07 * i * (gross || 1), y - (0.5 + i * 0.34) * (gross || 1), z - 0.12 * i, 0, gross || 1); kiste(-0.250, -3, -0.250, 0.250, 3, 0.250, '#FFFFFF'); if (i % 2) { kiste(-1.900, -0.700, -0.300, 1.900, 0.700, 0.300, f[1]); } }
}
/* Eine Schnur aus kleinen Punkten, sie hängt etwas durch */
function schnurMalen(x0, y0, z0, x1, y1, z1, n) { var i, h; for (i = 1; i < n; i++) { h = i / n; figurSetzen(mitte(x0, x1, h), mitte(y0, y1, h) - Math.sin(h * Math.PI) * 0.35, mitte(z0, z1, h), 0, 1); kiste(-0.300, -0.300, -0.300, 0.300, 0.300, 0.300, '#FFFFFF'); } }
/* Papagei. farben: Körper, Bauch und Schopf, Flügel */
function papageiMalen(e, x, y, z) {
  var f = e.farben || ['#D9412F', '#FFC93C', '#2C6FA8'], fl = e.fliegt ? Math.sin(e.takt) * 0.95 : 0, lage = e.fliegt ? 1.15 : 0.2, nick = e.redet ? Math.sin(zeit * 13) * 0.28 : Math.sin(zeit * 1.9 + (e.eigen || 0)) * 0.1, s;
  figurSetzen(x, y, z, e.dreh, e.wer ? 1.05 : 0.9); teil(0, 3.500, 0, lage);
  kiste(-2.400, -1.500, -2, 2.400, 6.500, 2, f[0]); kiste(-1.700, -1, 1.700, 1.700, 5, 2.500, f[1]); kiste(-1.300, -7.500, -1.900, 1.300, -1, -0.700, f[2]); kiste(-0.700, -10, -1.700, 0.700, -7, -0.800, f[0]);
  for (s = -1; s < 2; s += 2) { if (e.fliegt) { teil(s * 2.200, 5.800, 3.500, lage, 0); kiste(s < 0 ? -8 : 0, -3 + fl * 0.5, -0.800 + fl * 3, s < 0 ? 0 : 8, 1.500, 0.400 + fl * 3, f[2]); kiste(s < 0 ? -11 : 8, -3.500 + fl, -0.700 + fl * 5, s < 0 ? -8 : 11, 0.500, 0.300 + fl * 5, f[1]); } else { teil(s * 2.500, 8.800, 0, lage, s * 0.08); kiste(-0.600, -8.500, -1.700, 0.600, 0.500, 1.700, f[2]); kiste(-0.550, -8, -1.900, 0.550, -5, 1.500, f[1]); } }
  if (!e.fliegt) { teil(0, 0, 0); kiste(-1.700, 0, -0.500, -0.700, 2.500, 1.200, '#6E7F86'); kiste(0.700, 0, -0.500, 1.700, 2.500, 1.200, '#6E7F86'); }
  teil(0, e.fliegt ? 5.500 : 9.500, e.fliegt ? 6.500 : 1.200, nick, 0); kiste(-2.300, -0.500, -2.200, 2.300, 4, 2.200, f[0]); kiste(-1.800, 0.500, 2, 1.800, 3.300, 2.500, '#FFF8EC'); kiste(-1.500, 1.900, 2.400, -0.800, 2.900, 2.700, '#12303A'); kiste(0.800, 1.900, 2.400, 1.500, 2.900, 2.700, '#12303A');
  kiste(-0.800, 0.300, 2.400, 0.800, 2.200, 4.400, '#12303A'); kiste(-0.600, e.redet ? -0.900 : -0.300, 2.400, 0.600, 0.300, 3.600, '#3F5560'); kiste(-0.500, 4, -1.800, 0.500, 5.800, -0.600, f[1]); kiste(-0.450, 4, -0.500, 0.450, 5, 0.500, f[1]);
}
