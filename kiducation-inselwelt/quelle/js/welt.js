/* ---------- Die Welt als großer Kasten voller Blöcke ---------- */
var LAGE = W * T;                          /* so viele Blöcke hat eine Schicht */
var welt = new Uint8Array(LAGE * H);       /* welcher Block */
var drehung = new Uint8Array(LAGE * H);    /* wie herum ein Möbelstück steht: 0 bis 3 Vierteldrehungen. 0 heißt, die Vorderseite zeigt nach Süden */
var himmel = new Uint8Array(LAGE * H);     /* Himmelslicht 0 bis 15 */
var lampen = new Uint8Array(LAGE * H);     /* Lampenlicht 0 bis 15 */
var sonnig = new Uint8Array(LAGE * H);     /* Merkzettel: 0 unbekannt, 1 Schatten, 2 Sonne */
var geschuetzt = new Uint8Array(LAGE);     /* Säulen, die jemandem gehören: Nummer in BESITZER */
var BESITZER = [''];
var SONNE = [-0.52, 1, 0.42];              /* von hier kommt das Licht */

function platz(x, y, z) { return x + z * W + y * LAGE; }
function drin(x, y, z) { return x >= 0 && z >= 0 && y >= 0 && x < W && z < T && y < H; }
var imAll = false;                         /* In der Sternenwelt gibt es kein Meer, nur Leere, und man springt doppelt so hoch */
function hol(x, y, z) { return drin(x, y, z) ? welt[platz(x, y, z)] : y < MEER && !imAll ? B.wasser : 0; }
function info(x, y, z) { return BLOCK[hol(x, y, z)]; }
function istDicht(x, y, z) { return drin(x, y, z) && !!BLOCK[welt[platz(x, y, z)]].dicht; }
function istFest(x, y, z) { return drin(x, y, z) ? !!BLOCK[welt[platz(x, y, z)]].fest : true; }
/* Oberste begehbare Höhe einer Säule: Dort stehen die Füße */
function boden(x, z, vonOben) {
  for (var y = vonOben === undefined ? H - 1 : vonOben; y > 0; y--) { if (istFest(x, y - 1, z)) { return y; } }
  return 1;
}

/* Himmelslicht und Lampenlicht breiten sich aus wie Wasser: jeder Schritt ist eine Stufe dunkler */
var schlange = new Int32Array(LAGE * H);
function ausbreiten(feld, von, bis, x0, x1, z0, z1) {
  var i = von, n = bis, p, l, x, z, y, q;
  function zu(q2, l2) { if (feld[q2] < l2 && !BLOCK[welt[q2]].dicht) { feld[q2] = l2; schlange[n++ % schlange.length] = q2; } }
  for (; i < n; i++) {
    p = schlange[i % schlange.length]; l = feld[p]; if (l < 2) { continue; }
    q = p % LAGE; x = q % W; z = (q - x) / W; y = (p - q) / LAGE;
    if (x > x0) { zu(p - 1, l - 1); } if (x < x1) { zu(p + 1, l - 1); } if (z > z0) { zu(p - W, l - 1); } if (z < z1) { zu(p + W, l - 1); }
    if (y > 0) { zu(p - LAGE, l - 1); } if (y < H - 1) { zu(p + LAGE, l - 1); }
  }
}
function lichtRechnen(x0, x1, z0, z1) {
  var x, y, z, p, n = 0, m = 0, offen, d, r;
  x0 = Math.max(0, x0); z0 = Math.max(0, z0); x1 = Math.min(W - 1, x1); z1 = Math.min(T - 1, z1);
  for (z = z0; z <= z1; z++) { for (x = x0; x <= x1; x++) { offen = 15; for (y = H - 1; y >= 0; y--) { p = platz(x, y, z); if (BLOCK[welt[p]].dicht) { offen = 0; } himmel[p] = offen; lampen[p] = 0; } } }
  /* Am Rand des Ausschnitts scheint das alte Licht von nebenan herein */
  function rand(feld) {
    for (y = 0; y < H; y++) {
      for (x = x0; x <= x1; x++) { r(feld, x, y, z0, x, z0 - 1); r(feld, x, y, z1, x, z1 + 1); }
      for (z = z0; z <= z1; z++) { r(feld, x0, y, z, x0 - 1, z); r(feld, x1, y, z, x1 + 1, z); }
    }
  }
  r = function (feld, a, b, c, na, nc) { if (na < 0 || nc < 0 || na >= W || nc >= T) { return; } var q = platz(a, b, c), l = feld[platz(na, b, nc)] - 1; if (l > feld[q] && !BLOCK[welt[q]].dicht) { feld[q] = l; } };
  rand(himmel);
  for (y = 0; y < H; y++) { for (z = z0; z <= z1; z++) { for (x = x0; x <= x1; x++) {
    p = platz(x, y, z); if (himmel[p] < 2) { continue; }
    if (himmel[p] < 15 || (x > x0 && !himmel[p - 1]) || (x < x1 && !himmel[p + 1]) || (z > z0 && !himmel[p - W]) || (z < z1 && !himmel[p + W])) { schlange[n++] = p; }
  } } }
  ausbreiten(himmel, 0, n, x0, x1, z0, z1);
  rand(lampen);
  for (y = 0; y < H; y++) { for (z = z0; z <= z1; z++) { for (x = x0; x <= x1; x++) {
    p = platz(x, y, z); d = BLOCK[welt[p]]; if (d.licht) { lampen[p] = d.licht; } if (lampen[p] > 1) { schlange[m++] = p; }
  } } }
  ausbreiten(lampen, 0, m, x0, x1, z0, z1);
}

/* Steht zwischen dieser Stelle und der Sonne etwas im Weg? */
function inSonne(x, y, z) {
  if (!drin(x, y, z)) { return 1; }
  var p = platz(x, y, z), px, py, pz, i;
  if (sonnig[p]) { return sonnig[p] - 1; }
  if (himmel[p] < 8) { sonnig[p] = 1; return 0; }
  px = x + 0.5; py = y + 0.5; pz = z + 0.5;
  for (i = 0; i < 48; i++) {
    px += SONNE[0] * 0.5; py += SONNE[1] * 0.5; pz += SONNE[2] * 0.5; if (py >= H) { break; }
    if (istDicht(Math.floor(px), Math.floor(py), Math.floor(pz))) { sonnig[p] = 1; return 0; }
  }
  sonnig[p] = 2; return 1;
}

/* Block setzen. Licht und Netze ringsum werden neu gerechnet, die Änderung kommt in den Spielstand */
var geaendert = {}, weltFertig = false;
function setze(x, y, z, nr) {
  var p, alt;
  if (!drin(x, y, z)) { return; }
  p = platz(x, y, z); alt = welt[p]; if (alt === nr) { return; }
  welt[p] = nr; drehung[p] = 0; if (!weltFertig) { return; }
  geaendert[p] = nr;
  if (BLOCK[alt].dicht !== BLOCK[nr].dicht || BLOCK[alt].licht || BLOCK[nr].licht) { lichtMerken(x, z, BLOCK[alt].licht || BLOCK[nr].licht ? 14 : 9); }
  netzMerken(x - 1, x + 1, z - 1, z + 1);
}
/* Viele Änderungen auf einmal (ein Baum fällt um) sollen nur einmal Licht kosten */
var lichtOffen = null;
function lichtMerken(x, z, r) {
  if (!lichtOffen) { lichtOffen = [x - r, x + r, z - r, z + r]; return; }
  lichtOffen[0] = Math.min(lichtOffen[0], x - r); lichtOffen[1] = Math.max(lichtOffen[1], x + r); lichtOffen[2] = Math.min(lichtOffen[2], z - r); lichtOffen[3] = Math.max(lichtOffen[3], z + r);
}
function lichtNachholen() {
  if (!lichtOffen) { return; }
  var l = lichtOffen; lichtOffen = null;
  lichtRechnen(l[0], l[1], l[2], l[3]); sonnig.fill ? sonnig.fill(0) : leeren(sonnig);
  netzMerken(l[0], l[1], l[2], l[3]);
}
function leeren(f) { for (var i = 0; i < f.length; i++) { f[i] = 0; } }
