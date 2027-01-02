/* ---------- Helfer, die alle anderen Dateien benutzen ---------- */
var W = 96, T = 72, H = 32;  /* So groß ist die Welt: breit (x), tief (z), hoch (y) */
var MIT_KAMPF = 1;           /* 0: Die Fassung 15 bis 99 mit Kämpfen wird gar nicht angeboten. bauen_welt.py setzt das für die Kinderseite, hier nichts ändern */
var MEER = 10;               /* In dieser Schicht steht das Meer */

function klemme(v, a, b) { return v < a ? a : v > b ? b : v; }
function mitte(a, b, t) { return a + (b - a) * t; }
function weich(t) { t = klemme(t, 0, 1); return t * t * (3 - 2 * t); }

/* Zufall mit Startzahl: Dieselbe Zahl ergibt immer dieselbe Insel */
function wuerfel(s) {
  s = (s % 2147483646) + 1;
  return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
}
function hasch(x, y, s) {
  var n = Math.sin(x * 127.1 + y * 311.7 + (s || 0) * 74.7) * 43758.5453;
  return n - Math.floor(n);
}
/* Sanfter Zufall für Hügel und Küsten, Werte von 0 bis 1 */
function rauschen(x, y, s) {
  var xi = Math.floor(x), yi = Math.floor(y), a = weich(x - xi), b = weich(y - yi);
  return mitte(mitte(hasch(xi, yi, s), hasch(xi + 1, yi, s), a), mitte(hasch(xi, yi + 1, s), hasch(xi + 1, yi + 1, s), a), b);
}
function mischen(l) {
  var a = l.slice(), i, j, t;
  for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function hex(f) { return [parseInt(f.slice(1, 3), 16), parseInt(f.slice(3, 5), 16), parseInt(f.slice(5, 7), 16)]; }

/* ---------- Matrizen, spaltenweise wie in WebGL ---------- */
function mMal(a, b) {
  var o = new Float32Array(16), i, j;
  for (i = 0; i < 4; i++) { for (j = 0; j < 4; j++) { o[i * 4 + j] = a[j] * b[i * 4] + a[4 + j] * b[i * 4 + 1] + a[8 + j] * b[i * 4 + 2] + a[12 + j] * b[i * 4 + 3]; } }
  return o;
}
function mPerspektive(winkel, seiten, nah, fern) {
  var f = 1 / Math.tan(winkel / 2), o = new Float32Array(16);
  o[0] = f / seiten; o[5] = f; o[10] = (fern + nah) / (nah - fern); o[11] = -1; o[14] = 2 * fern * nah / (nah - fern);
  return o;
}
function mBlick(ax, ay, az, zx, zy, zz) {
  var fx = zx - ax, fy = zy - ay, fz = zz - az, l = Math.sqrt(fx * fx + fy * fy + fz * fz), sx, sz, sl, ux, uy, uz;
  fx /= l; fy /= l; fz /= l;
  sx = -fz; sz = fx; sl = Math.sqrt(sx * sx + sz * sz) || 1; sx /= sl; sz /= sl;
  ux = -sz * fy; uy = sz * fx - sx * fz; uz = sx * fy;
  return new Float32Array([sx, ux, -fx, 0, 0, uy, -fy, 0, sz, uz, -fz, 0, -(sx * ax + sz * az), -(ux * ax + uy * ay + uz * az), fx * ax + fy * ay + fz * az, 1]);
}
function mUmkehr(m) {
  var o = new Float32Array(16), b00 = m[0] * m[5] - m[1] * m[4], b01 = m[0] * m[6] - m[2] * m[4], b02 = m[0] * m[7] - m[3] * m[4], b03 = m[1] * m[6] - m[2] * m[5], b04 = m[1] * m[7] - m[3] * m[5], b05 = m[2] * m[7] - m[3] * m[6],
    b06 = m[8] * m[13] - m[9] * m[12], b07 = m[8] * m[14] - m[10] * m[12], b08 = m[8] * m[15] - m[11] * m[12], b09 = m[9] * m[14] - m[10] * m[13], b10 = m[9] * m[15] - m[11] * m[13], b11 = m[10] * m[15] - m[11] * m[14],
    d = 1 / (b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06);
  o[0] = (m[5] * b11 - m[6] * b10 + m[7] * b09) * d; o[1] = (m[2] * b10 - m[1] * b11 - m[3] * b09) * d; o[2] = (m[13] * b05 - m[14] * b04 + m[15] * b03) * d; o[3] = (m[10] * b04 - m[9] * b05 - m[11] * b03) * d;
  o[4] = (m[6] * b08 - m[4] * b11 - m[7] * b07) * d; o[5] = (m[0] * b11 - m[2] * b08 + m[3] * b07) * d; o[6] = (m[14] * b02 - m[12] * b05 - m[15] * b01) * d; o[7] = (m[8] * b05 - m[10] * b02 + m[11] * b01) * d;
  o[8] = (m[4] * b10 - m[5] * b08 + m[7] * b06) * d; o[9] = (m[1] * b08 - m[0] * b10 - m[3] * b06) * d; o[10] = (m[12] * b04 - m[13] * b02 + m[15] * b00) * d; o[11] = (m[9] * b02 - m[8] * b04 - m[11] * b00) * d;
  o[12] = (m[5] * b07 - m[4] * b09 - m[6] * b06) * d; o[13] = (m[0] * b09 - m[1] * b07 + m[2] * b06) * d; o[14] = (m[13] * b01 - m[12] * b03 - m[14] * b00) * d; o[15] = (m[8] * b03 - m[9] * b01 + m[10] * b00) * d;
  return o;
}
function mPunkt(m, x, y, z) {
  var w = m[3] * x + m[7] * y + m[11] * z + m[15];
  return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w, (m[2] * x + m[6] * y + m[10] * z + m[14]) / w, w];
}
