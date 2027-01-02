/* ---------- Aus Blöcken werden Dreiecke ----------
   Die Welt ist in Felder von 12 mal 12 Säulen geteilt. Ändert sich ein Block, wird nur sein Feld neu gebaut.
   Eine Ecke belegt 28 Bytes: Ort (3 Kommazahlen), Bildpunkt (2 mal 16 Bit), Farbe und Wiegen (4), Licht (4), Säule (4). */
var FELD = 12, FX = W / FELD, FZ = T / FELD, ECKE = 28;
function Puffer(ecken) { this.roh = new ArrayBuffer(ecken * ECKE); this.f = new Float32Array(this.roh); this.b = new Uint8Array(this.roh); this.u = new Uint16Array(this.roh); this.n = 0; this.max = ecken; }
Puffer.prototype.ecke = function (x, y, z, u, v, r, g, b, wiegt, ao, so, la, hi, sx, sz) {
  var i = this.n * 7, k = this.n * ECKE;
  if (this.n >= this.max) { return; }
  this.f[i] = x; this.f[i + 1] = y; this.f[i + 2] = z; this.u[k / 2 + 6] = u; this.u[k / 2 + 7] = v;
  this.b[k + 16] = r > 255 ? 255 : r; this.b[k + 17] = g > 255 ? 255 : g; this.b[k + 18] = b > 255 ? 255 : b; this.b[k + 19] = wiegt;
  this.b[k + 20] = ao; this.b[k + 21] = so; this.b[k + 22] = la; this.b[k + 23] = hi; this.b[k + 24] = sx; this.b[k + 25] = sz;
  this.n++;
};
var landNetz = new Puffer(64000), meerNetz = new Puffer(16000);

/* Richtungen: Normale, dann zwei Achsen entlang der Fläche, Helligkeit im Schatten, Anteil Sonne */
var SEITEN = [
  { n: [0, 1, 0], a: [1, 0, 0], b: [0, 0, -1], hell: 1, sonne: 1 },
  { n: [0, 0, 1], a: [1, 0, 0], b: [0, 1, 0], hell: 0.86, sonne: 0.6 },
  { n: [1, 0, 0], a: [0, 0, -1], b: [0, 1, 0], hell: 0.74, sonne: 0 },
  { n: [-1, 0, 0], a: [0, 0, 1], b: [0, 1, 0], hell: 0.82, sonne: 0.66 },
  { n: [0, 0, -1], a: [-1, 0, 0], b: [0, 1, 0], hell: 0.7, sonne: 0 }
];
/* Gedrehte Möbel: An welcher Seite liegt die Vorderseite, und wie sehen die Kästen nach n Vierteldrehungen aus? */
var VORN = [1, 2, 4, 3];
function gedrehteKaesten(d, r) {
  if (!d.gedreht) { d.gedreht = []; } if (!d.gedreht[r]) { d.gedreht[r] = d.kaesten.map(function (k) { var a = k.slice(), i, x0, x1; for (i = 0; i < r; i++) { x0 = a[0]; x1 = a[3]; a[0] = a[2]; a[3] = a[5]; a[2] = 16 - x1; a[5] = 16 - x0; } return a; }); } return d.gedreht[r];
}
var AO = [0.5, 0.7, 0.86, 1], EK = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
var U1 = 65535 / ATLAS;
function uvVon(t, x, y) { return [(texU(t) + x) * U1, (texV(t) + y) * U1]; }

/* Leichte Farbunterschiede: große Flecken auf Wiesen, kleine von Block zu Block */
var tonR = 1, tonG = 1, tonB = 1;
function tonFuer(d, x, y, z) {
  var h = 0.97 + hasch(x + y * 3, z - y, 77) * 0.06, w;
  tonR = tonG = tonB = h;
  if (d.ton === 2) { w = rauschen(x / 9, z / 9, 5) - 0.5; tonR = h * (1 + w * 0.26); tonG = h * (1 + w * 0.05); tonB = h * (1 - w * 0.2); }
}
var ecken = [[], [], [], []], eckHell = [0, 0, 0, 0];
function flaeche(x, y, z, s, t) {
  var S = SEITEN[s], n = S.n, a = S.a, b = S.b, i, sa, sb, nx = x + n[0], ny = y + n[1], nz = z + n[2], s1, s2, s3, ao, so, la, hi, zahl, start, u0, v0, e, k;
  u0 = texU(t); v0 = texV(t);
  for (i = 0; i < 4; i++) {
    sa = EK[i][0]; sb = EK[i][1];
    s1 = istDicht(nx + a[0] * sa, ny + a[1] * sa, nz + a[2] * sa); s2 = istDicht(nx + b[0] * sb, ny + b[1] * sb, nz + b[2] * sb);
    s3 = istDicht(nx + a[0] * sa + b[0] * sb, ny + a[1] * sa + b[1] * sb, nz + a[2] * sa + b[2] * sb);
    ao = s1 && s2 ? 0 : 3 - (s1 ? 1 : 0) - (s2 ? 1 : 0) - (s3 ? 1 : 0);
    so = S.sonne ? inSonne(nx, ny, nz) : 0; la = holLicht(lampen, nx, ny, nz, 0); hi = holLicht(himmel, nx, ny, nz, 15); zahl = 1;
    if (!s1) { if (S.sonne) { so += inSonne(nx + a[0] * sa, ny + a[1] * sa, nz + a[2] * sa); } la += holLicht(lampen, nx + a[0] * sa, ny + a[1] * sa, nz + a[2] * sa, 0); hi += holLicht(himmel, nx + a[0] * sa, ny + a[1] * sa, nz + a[2] * sa, 15); zahl++; }
    if (!s2) { if (S.sonne) { so += inSonne(nx + b[0] * sb, ny + b[1] * sb, nz + b[2] * sb); } la += holLicht(lampen, nx + b[0] * sb, ny + b[1] * sb, nz + b[2] * sb, 0); hi += holLicht(himmel, nx + b[0] * sb, ny + b[1] * sb, nz + b[2] * sb, 15); zahl++; }
    if (!s3 && !(s1 && s2)) { if (S.sonne) { so += inSonne(nx + a[0] * sa + b[0] * sb, ny + a[1] * sa + b[1] * sb, nz + a[2] * sa + b[2] * sb); } la += holLicht(lampen, nx + a[0] * sa + b[0] * sb, ny + a[1] * sa + b[1] * sb, nz + a[2] * sa + b[2] * sb, 0); hi += holLicht(himmel, nx + a[0] * sa + b[0] * sb, ny + a[1] * sa + b[1] * sb, nz + a[2] * sa + b[2] * sb, 15); zahl++; }
    e = ecken[i]; so /= zahl; la /= zahl; hi /= zahl;
    e[0] = x + 0.5 + (n[0] + a[0] * sa + b[0] * sb) / 2; e[1] = y + 0.5 + (n[1] + a[1] * sa + b[1] * sb) / 2; e[2] = z + 0.5 + (n[2] + a[2] * sa + b[2] * sb) / 2;
    e[3] = (u0 + (sa > 0 ? 15.96 : 0.04)) * U1; e[4] = (v0 + (sb > 0 ? 0.04 : 15.96)) * U1;
    e[5] = AO[ao] * S.hell * 255; e[6] = so * S.sonne * (0.55 + AO[ao] * 0.45) * 255; e[7] = la * 17; e[8] = hi * 17; eckHell[i] = AO[ao] + so * 0.3;
  }
  start = eckHell[0] + eckHell[2] < eckHell[1] + eckHell[3] ? 1 : 0;
  for (k = 0; k < 4; k++) { e = ecken[(k + start) % 4]; landNetz.ecke(e[0], e[1], e[2], e[3], e[4], 255 * tonR, 255 * tonG, 255 * tonB, 0, e[5], e[6], e[7], e[8], x, z); }
}
function holLicht(f, x, y, z, sonst) { return drin(x, y, z) ? f[platz(x, y, z)] : sonst; }

/* Ein freier Kasten in Sechzehnteln, für Möbel, Muscheln und alles, was kein ganzer Block ist */
function kastenNetz(ziel, x, y, z, k, so, la, hi) {
  var x0 = x + k[0] / 16, y0 = y + k[1] / 16, z0 = z + k[2] / 16, x1 = x + k[3] / 16, y1 = y + k[4] / 16, z1 = z + k[5] / 16, t = k[6], f = k[7], u0 = texU(t), v0 = texV(t);
  function vier(p, us, vs, s) {
    var S = SEITEN[s], i, e, uu = [0, us, us, 0], vv = [vs, vs, 0, 0];
    for (i = 0; i < 4; i++) { e = p[i]; ziel.ecke(e[0], e[1], e[2], (u0 + klemme(uu[i], 0.04, 15.96)) * U1, (v0 + klemme(vv[i], 0.04, 15.96)) * U1, f[0], f[1], f[2], 0, S.hell * 255 * 0.98, so * S.sonne * 255, la * 17, hi * 17, x, z); }
  }
  var bx = k[3] - k[0], by = k[4] - k[1], bz = k[5] - k[2];
  vier([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], bx, bz, 0);
  vier([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], bx, by, 1);
  vier([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], bz, by, 2);
  vier([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], bz, by, 3);
  vier([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], bx, by, 4);
}
var HOLZ = hex('#D9A468'), HOLZ2 = hex('#B98147');
function zaunKaesten(x, y, z) {
  var l = [[6, 0, 6, 10, 15, 10, TEX.fein, HOLZ2]];
  function dran(a, b) { var d = info(a, y, b); return d.zaun || d.dicht; }
  if (dran(x + 1, z)) { l.push([10, 5, 7, 16, 7.500, 9, TEX.fein, HOLZ], [10, 10, 7, 16, 12.500, 9, TEX.fein, HOLZ]); }
  if (dran(x - 1, z)) { l.push([0, 5, 7, 6, 7.500, 9, TEX.fein, HOLZ], [0, 10, 7, 6, 12.500, 9, TEX.fein, HOLZ]); }
  if (dran(x, z + 1)) { l.push([7, 5, 10, 9, 7.500, 16, TEX.fein, HOLZ], [7, 10, 10, 9, 12.500, 16, TEX.fein, HOLZ]); }
  if (dran(x, z - 1)) { l.push([7, 5, 0, 9, 7.500, 6, TEX.fein, HOLZ], [7, 10, 0, 9, 12.500, 6, TEX.fein, HOLZ]); }
  return l;
}
function kreuzNetz(x, y, z, d) {
  var t = d.kreuz, u0 = texU(t), v0 = texV(t), p = platz(x, y, z), so = inSonne(x, y, z) * 0.75 * 255, la = lampen[p] * 17, hi = himmel[p] * 17,
    vx = (hasch(x, z, 51) - 0.5) * 0.3, vz = (hasch(x, z, 52) - 0.5) * 0.3, i, q = [[0.12, 0.12, 0.88, 0.88], [0.12, 0.88, 0.88, 0.12]];
  for (i = 0; i < 2; i++) {
    [[q[i][0], 0, q[i][1], 0], [q[i][2], 0, q[i][3], 1], [q[i][2], 1, q[i][3], 1], [q[i][0], 1, q[i][1], 0]].forEach(function (e) {
      landNetz.ecke(x + e[0] + vx, y + (d.haengt ? e[1] : e[1] * 0.95), z + e[2] + vz, (u0 + (e[3] ? 15.96 : 0.04)) * U1, (v0 + (e[1] ? 0.04 : 15.96)) * U1, 255 * tonR, 255 * tonG, 255 * tonB, d.haengt ? (e[1] ? 0 : 120) : e[1] ? 255 : 0, 240, so, la, hi, x, z);
    });
  }
}

/* Wasser: Tiefe und Nähe zum Ufer stehen in der Farbe der Ecken */
function wasserTiefe(x, z) { var n = 0, y; if (x < 0 || z < 0 || x >= W || z >= T) { return 6; } for (y = MEER; y >= 0 && welt[platz(x, y, z)] === B.wasser; y--) { n++; } return n; }
function wasserNetz(x, y, z) {
  var i, a, b, t, u, c, land = 0, l;
  l = [[0, 1], [1, 1], [1, 0], [0, 0]].map(function (e) {
    t = 0; u = 0;
    for (i = 0; i < 4; i++) {
      a = x + e[0] - (i & 1); b = z + e[1] - (i >> 1); c = wasserTiefe(a, b); t += Math.min(6, c);
      if (!c) { u = 1; }
    }
    land += u; return [x + e[0], z + e[1], t, u];
  });
  /* Liegt ringsum Land, wäre das ganze Feld weiß vor Schaum. Dort bleibt das Wasser ruhig */
  l.forEach(function (e) {
    meerNetz.ecke(e[0], y + 0.82, e[1], 0, 0, e[2] / 24 * 255, (land === 4 ? 0.62 : e[3]) * 255, 0, 0, 255, inSonne(x, y + 1, z) * 255, holLicht(lampen, x, y + 1, z, 0) * 17, holLicht(himmel, x, y + 1, z, 15) * 17, x, z);
  });
}

/* Ein Wasserfall: stehende Flächen im Wassernetz. Der erste Lichtwert ist 0, daran erkennt sie der Zeichner */
function fallNetz(x, y, z) {
  var s, S, i, e, n, so = inSonne(x, y, z) * 255, hi = himmel[platz(x, y, z)] * 17;
  for (s = 1; s < 5; s++) {
    S = SEITEN[s]; n = S.n; if (info(x + n[0], y, z + n[2]).fall || istDicht(x + n[0], y, z + n[2])) { continue; }
    for (i = 0; i < 4; i++) { e = EK[i]; meerNetz.ecke(x + 0.5 + (n[0] * 0.7 + S.a[0] * e[0]) / 2, y + 0.5 + e[1] / 2, z + 0.5 + (n[2] * 0.7 + S.a[2] * e[0]) / 2, 0, 0, 0, 0, 0, 255, 0, so, 0, hi, x, z); }
  }
  if (!info(x, y + 1, z).fall) { wasserNetz(x, y, z); }
}

function feldBauen(fx, fz) {
  var x, y, z, d, nr, s, S, p, n, l, i;
  landNetz.n = 0; meerNetz.n = 0;
  for (y = 0; y < H; y++) {
    for (z = fz * FELD; z < (fz + 1) * FELD; z++) {
      for (x = fx * FELD; x < (fx + 1) * FELD; x++) {
        p = platz(x, y, z); nr = welt[p]; if (!nr) { continue; } d = BLOCK[nr];
        if (d.wasser) { if (!BLOCK[hol(x, y + 1, z)].wasser) { wasserNetz(x, y, z); } continue; } if (d.fall) { fallNetz(x, y, z); continue; }
        tonR = tonG = tonB = 1; if (d.ton) { tonFuer(d, x, y, z); }
        if (d.dicht) {
          for (s = 0; s < 5; s++) {
            S = SEITEN[s].n; n = [x + S[0], y + S[1], z + S[2]];
            if (istDicht(n[0], n[1], n[2]) || (!drin(n[0], n[1], n[2]) && y < MEER)) { continue; }
            flaeche(x, y, z, s, s === 0 ? d.o : d.v !== undefined && s === VORN[drehung[p]] ? d.v : d.s);
          }
        } else if (d.kreuz !== undefined) { kreuzNetz(x, y, z, d);
        } else {
          l = d.zaun ? zaunKaesten(x, y, z) : drehung[p] && d.kaesten ? gedrehteKaesten(d, drehung[p]) : d.kaesten || []; s = inSonne(x, y, z) || (y < H - 1 && !d.hell && inSonne(x, y + 1, z));
          for (i = 0; i < l.length; i++) { kastenNetz(landNetz, x, y, z, l[i], s ? 1 : 0, d.hell ? 15 : lampen[p], himmel[p]); }
        }
      }
    }
  }
}

/* Welche Felder müssen neu gebaut werden? */
var netzOffen = {};
function netzMerken(x0, x1, z0, z1) {
  var a, b;
  for (a = Math.floor(Math.max(0, x0) / FELD); a <= Math.floor(Math.min(W - 1, x1) / FELD); a++) { for (b = Math.floor(Math.max(0, z0) / FELD); b <= Math.floor(Math.min(T - 1, z1) / FELD); b++) { netzOffen[a + b * FX] = 1; } }
}
