/* ---------- Figuren der Sternenwelt ----------
   Wer von den Inseln kommt, trägt hier einen weißen Raumanzug und einen Helm aus Glas. Farben und Frisur bleiben, damit man alle wiedererkennt. */
LEUTE.blip = { name: 'Blip', robo: 1 };
LEUTE.quibu = { name: 'Quibu', alien: 1 };
function anzugVon(w) { var k, a = w.anzugbild; if (a && a.von === w.kleid + w.haut + w.haar + w.art + (w.rolli || '')) { return a; } a = {}; for (k in w) { if (k !== 'anzugbild') { a[k] = w[k]; } } a.von = w.kleid + w.haut + w.haar + w.art + (w.rolli || ''); a.kleid = '#F4F7F8'; a.rand = w.kleid; a.hose = '#E3EAED'; a.aermel = '#E3EAED'; a.streifen = w.kleid; a.rock = a.schuerze = a.weste = 0; a.schal = w.schal; a.all = 1; w.anzugbild = a; return a; }
/* Glashelm: durchsichtige Kästen mit einem Lichtfleck. Er liegt im Puffer für Durchsichtiges und wird deshalb zuletzt gemalt */
function helmMalen(b, h, u) {
  var i, x, y, z, q, s, p = durch.p, t = TEX.helmglas, u0 = texU(t), v0 = texV(t); for (i = 0; i < 8; i++) { x = i & 1 ? b : -b; y = i & 2 ? h : u; z = i & 4 ? b : -b; kx[i] = tm[0] * x + tm[3] * y + tm[6] * z + tm[9]; ky[i] = tm[1] * x + tm[4] * y + tm[7] * z + tm[10]; kz[i] = tm[2] * x + tm[5] * y + tm[8] * z + tm[11]; }
  for (s = 0; s < 5; s++) { q = VIER[s]; for (i = 0; i < 4; i++) { p.ecke(kx[q[i]], ky[q[i]], kz[q[i]], (u0 + (i === 1 || i === 2 ? 15.950 : 0.050)) * U1, (v0 + (i < 2 ? 15.950 : 0.050)) * U1, 255, 255, 255, 0, 255, 120, 60, 255, tl.sx, tl.sz); } }
}
function leuchtend(fn) { var l = tl.la, h = tl.hi, s = tl.so; tl.la = 15; tl.hi = 15; tl.so = 1; fn(); tl.la = l; tl.hi = h; tl.so = s; }

function blipMalen(e, x, y, z) {
  var t = zeit + (e.eigen || 0), arm = e.tut === 'jubelt' ? 2.700 + Math.sin(zeit * 10) * 0.150 : 0.250 + Math.sin(t * 2) * 0.080, blink = (t % 3.700) < 0.120, m = e.redet && Math.sin(zeit * 11) > -0.100, i;
  figurSetzen(x, y + 0.260 + Math.sin(t * 2.200) * 0.050, z, e.dreh, 1.050); kiste(-2.600, 2, -2.600, 2.600, 4.200, 2.600, '#8C979B'); leuchtend(function () { var l = 1.500 + Math.abs(Math.sin(t * 13)) * 1.600; kiste(-1.500, 2 - l, -1.500, 1.500, 2, 1.500, '#7CE3F0'); });
  kiste(-4.300, 4.200, -3.100, 4.300, 12.200, 3.100, '#F4F7F8'); kiste(-4.500, 4.200, -3.300, 4.500, 5.400, 3.300, '#A9BCC4'); kiste(-2, 6.500, 3, 2, 10.500, 3.400, '#12303A'); leuchtend(function () { kiste(-0.200, 8.300, 3.300, 1.200, 10, 3.600, '#FFC93C'); kiste(-1.200, 7, 3.300, 0.400, 8.600, 3.600, '#FFC93C'); });
  for (i = -1; i < 2; i += 2) { teil(i * 5.400, 10.800, 0, e.redet && i > 0 ? -1.200 : 0, i * arm * (e.tut === 'jubelt' ? 1 : 0.600)); kiste(-1.100, -5.500, -1.100, 1.100, 0.600, 1.100, '#A9BCC4'); kiste(-1.700, -7.600, -1.700, 1.700, -5.200, 1.700, '#ED7807'); }
  teil(0, 12.700, 0, e.redet ? Math.sin(zeit * 6) * 0.060 : 0, 0, e.blick || 0); kiste(-6.200, 0, -4.600, 6.200, 9.400, 4.600, '#E6EEF0'); kiste(-5, 1, 4.500, 5, 8.400, 5, '#12303A'); kiste(-7.400, 3, -1.600, -6.200, 6.800, 1.600, '#ED7807'); kiste(6.200, 3, -1.600, 7.400, 6.800, 1.600, '#ED7807'); kiste(-0.500, 9.400, -0.500, 0.500, 12.400, 0.500, '#8C979B');
  leuchtend(function () { kiste(-3.400, blink ? 5.200 : 4.200, 4.900, -1.500, 6.400, 5.250, '#7CE3F0'); kiste(1.500, blink ? 5.200 : 4.200, 4.900, 3.400, 6.400, 5.250, '#7CE3F0'); kiste(-1.500, m ? 1.700 : 2.300, 4.900, 1.500, 3, 5.250, '#7CE3F0'); kiste(-1.400, 12.400, -1.400, 1.400, 15, 1.400, Math.sin(t * 4) > 0 ? '#FFB03A' : '#ED7807'); });
}
function quibuMalen(e, x, y, z) {
  var t = zeit + (e.eigen || 0), s = Math.sin(e.takt) * 0.600 * e.lauf, arm = e.tut === 'jubelt' ? 2.600 + Math.sin(zeit * 9) * 0.200 : 0.300 + Math.sin(t * 1.700) * 0.080, m = e.redet && Math.sin(zeit * 10) > -0.100, i, hub = Math.abs(Math.cos(e.takt)) * e.lauf; figurSetzen(x, y + hub / 16, z, e.dreh, 1.050);
  for (i = -1; i < 2; i++) { teil(i * 3.200, 1.800, i ? 0 : 1.200, i ? s * i : -s); kiste(-1.500, -1.800, -1.800, 1.500, 0.800, 2.600, '#4FAF7E'); } teil(0, 0, 0);
  kiste(-5, 1.500, -4, 5, 13, 4, '#7FD8A6'); kiste(-5.700, 3.500, -3, 5.700, 10, 3, '#7FD8A6'); kiste(-3.200, 2.300, 3.900, 3.200, 7.500, 4.500, '#C4F2D6'); kiste(-4.200, 13, -3.200, 4.200, 16.500, 3.400, '#7FD8A6');
  [[-3.300, 11.700], [0, 14], [3.300, 11.700]].forEach(function (a, n) { var b = (t + n * 1.300) % 4.100 < 0.130; if (b) { kiste(a[0] - 1.400, a[1] - 0.300, 3.900, a[0] + 1.400, a[1] + 0.300, 4.500, '#4FAF7E'); return; } kiste(a[0] - 1.600, a[1] - 1.500, 3.200, a[0] + 1.600, a[1] + 1.500, 4.500, '#FFFFFF'); kiste(a[0] - 0.700, a[1] - 0.800, 4.400, a[0] + 0.700, a[1] + 0.700, 4.800, '#12303A'); });
  kiste(-1.900, m ? 7.700 : 8.400, 3.900, 1.900, 9.400, 4.400, '#7E1F12'); [[-5, 5.500], [4.600, 8.800], [-4.800, 9.800]].forEach(function (a) { kiste(a[0] - 0.800, a[1], 2.200, a[0] + 0.800, a[1] + 1.400, 3.300, '#5CC48A'); });
  for (i = -1; i < 2; i += 2) { teil(i * 2.300, 16.300, 0, 0, i * (0.250 + Math.sin(t * 2.300 + i) * 0.080)); kiste(-0.450, 0, -0.450, 0.450, 5, 0.450, '#4FAF7E'); kiste(-1.200, 4.600, -1.200, 1.200, 6.800, 1.200, '#FFC93C'); teil(i * 5.900, 8.800, 0, e.redet && i > 0 ? -1.300 : i * s * 0.500, i * arm); kiste(-1, -5, -1, 1, 0.500, 1, '#4FAF7E'); kiste(-1.300, -6.600, -1.300, 1.300, -4.700, 1.300, '#7FD8A6'); }
}
/* Krümel, der Mondhund, mit eigenem kleinen Helm */
function hundMalen(e, x, y, z) {
  var s = Math.sin(e.takt) * 0.700 * e.lauf, w = Math.sin(zeit * (e.froh ? 16 : 7)) * 0.500; figurSetzen(x, y, z, e.dreh, 0.950);
  [[-2, 3.600, s], [2, 3.600, -s], [-2, -3.600, -s], [2, -3.600, s]].forEach(function (b) { teil(b[0], 3.500, b[1], b[2]); kiste(-1, -3.500, -1, 1, 1, 1, '#C98645'); }); teil(0, 0, 0); kiste(-3, 3, -5, 3, 8, 5, '#E7B375'); kiste(-3.200, 4.500, -2.500, 3.200, 8.300, 1.500, '#F4F7F8'); teil(0, 7, -5, -0.900, w); kiste(-0.700, 0, -0.700, 0.700, 5, 0.700, '#C98645');
  teil(0, 7.500, 5.500, e.redet ? Math.sin(zeit * 9) * 0.150 : Math.sin(zeit * 1.300) * 0.050); kiste(-3.200, 0, -2.500, 3.200, 6, 3, '#E7B375'); kiste(-1.700, 0.300, 2.900, 1.700, 2.800, 5.200, '#F8E1AC'); kiste(-0.800, 2, 5, 0.800, 3, 5.500, '#12303A'); kiste(-2.200, 3.300, 2.900, -1.100, 4.600, 3.300, '#12303A'); kiste(1.100, 3.300, 2.900, 2.200, 4.600, 3.300, '#12303A'); kiste(-4.300, 1.500, -1.500, -3.100, 6, 1.500, '#A9744F'); kiste(3.100, 1.500, -1.500, 4.300, 6, 1.500, '#A9744F'); if (e.zettel) { kiste(-2.400, -0.600, 4, 2.400, 1, 6.400, '#FFFBF3'); } helmMalen(5.400, 8.300, -1.200);
}
/* Suchroboter auf dem Kristallplaneten */
function suchroboMalen(e, x, y, z) {
  var r = e.takt * 2, i; figurSetzen(x, y, z, e.dreh, 0.950); for (i = -1; i < 2; i += 2) { teil(i * 3.600, 1.800, 0, r); kiste(-0.900, -1.800, -1.800, 0.900, 1.800, 1.800, '#12303A'); } teil(0, 0, 0, e.hackt ? Math.sin(zeit * 18) * 0.080 : 0); kiste(-3.200, 1.600, -3, 3.200, 3, 3, '#3F5560'); kiste(-4.200, 3, -3.600, 4.200, 9.500, 3.600, e.farbe || '#ED7807'); kiste(-3.200, 5, 3.400, 3.200, 8.300, 3.900, '#12303A');
  leuchtend(function () { kiste(-2.200, 5.900, 3.800, -0.900, 7.400, 4.100, '#7CE3F0'); kiste(0.900, 5.900, 3.800, 2.200, 7.400, 4.100, '#7CE3F0'); kiste(-0.900, 11, -0.900, 0.900, 12.800, 0.900, Math.sin(zeit * 6 + (e.eigen || 0)) > 0 ? '#FFE27A' : '#C98B12'); }); kiste(-0.300, 9.500, -0.300, 0.300, 11, 0.300, '#8C979B'); teil(4.400, 6, 1, e.hackt ? Math.sin(zeit * 18) * 0.600 - 0.500 : -0.200); kiste(0, -0.800, 0, 1.500, 0.800, 5.500, '#A9BCC4');
}
/* Fliegende Rakete. s: Größe, f: Farbe der Streifen, an: Flamme */
function raketeMalen(x, y, z, s, f, an, dreh) {
  figurSetzen(x, y, z, dreh || 0, s); kiste(-16, 0, -16, 16, 14, 16, '#596675'); kiste(-24, 14, -24, 24, 110, 24, '#FBFCFD'); kiste(-24.500, 78, -24.500, 24.500, 94, 24.500, f); kiste(-16, 110, -16, 16, 126, 16, f); kiste(-8, 126, -8, 8, 142, 8, f); leuchtend(function () { kiste(-5, 142, -5, 5, 150, 5, '#FFF7DC'); }); [[0, 0], [1.571, 0], [3.142, 0], [4.712, 0]].forEach(function (a) { teil(0, 0, 0, 0, 0, a[0]); kiste(24, 0, -4, 40, 32, 4, f); });
  teil(0, 0, 0); [34, 66].forEach(function (h) { kiste(-8, h - 8, 23.500, 8, h + 8, 25.500, '#ED7807'); leuchtend(function () { kiste(-5.500, h - 5.500, 25, 5.500, h + 5.500, 26.200, '#7CC9E0'); }); }); if (an) { leuchtend(function () { var l = 26 + Math.random() * 22; kiste(-12, -l, -12, 12, 0, 12, '#FFB03A'); kiste(-7, -l - 12, -7, 7, 0, 7, '#FFE27A'); }); }
}
