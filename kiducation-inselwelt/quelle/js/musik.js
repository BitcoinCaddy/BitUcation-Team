/* ---------- Musik: leise im Hintergrund, alles gerechnet, keine Dateien ----------
   Eigene kleine Stücke für Laute, Harfe, Flöte und Streicher, in alten Tonarten wie auf einem Dorfplatz im Mittelalter. Keine Melodie ist von irgendwo übernommen.
   Jede Welt hat ihre eigene Stimmung. Nachts wird es ruhiger, im Kampf dunkler. Zwischen den Stücken ist immer wieder eine Weile Ruhe.
   Noten: d5:3 heißt d in der fünften Oktave, drei Achtel lang. - ist eine Pause. Je Takt ein Akkord. */
var STUECKE = {
  /* Muschelinsel: g-mixolydisch, wiegend im Dreivierteltakt */
  muschel: { achtel: 0.37, takt: 6, akkorde: ['G F C Dm G F Dm G', 'Em F Em Dm C G F G'], lied: ['d5:3 c5:1 b4:2 a4:3 b4:1 c5:2 g4:4 e4:2 a4:6 d5:3 c5:1 b4:2 a4:2 c5:2 f5:2 e5:3 d5:1 a4:2 g4:6', 'g4:2 a4:2 b4:2 c5:4 a4:2 b4:3 a4:1 g4:2 a4:6 e4:2 g4:2 c5:2 b4:3 c5:1 d5:2 c5:2 a4:2 f4:2 g4:6'], muster: [[0, 3, 4, 5, 4, 3], [0, -1, 3, 4, 5, 4], [0, -1, 4, -1, 3, -1]] },
  /* Papageieninsel: d-dorisch im Sechsachteltakt, etwas beweglicher */
  papagei: { achtel: 0.265, takt: 6, akkorde: ['Dm G Dm C Dm G C Dm', 'F C G Am F Em C Dm'], lied: ['d4:2 f4:1 a4:2 g4:1 b4:3 a4:2 g4:1 a4:3 f4:2 e4:1 g4:3 e4:3 d4:2 f4:1 a4:2 b4:1 d5:3 b4:2 a4:1 g4:2 e4:1 c4:2 e4:1 d4:6', 'c5:3 a4:3 g4:2 a4:1 c5:3 b4:3 d5:2 b4:1 a4:6 c5:2 d5:1 c5:2 a4:1 g4:3 e4:3 g4:2 f4:1 e4:2 c4:1 d4:6'], hoch: 12, muster: [[0, 3, 4, 2, 4, 5], [0, -1, 4, 3, -1, 5], [0, -1, -1, 4, -1, -1]] },
  /* Schildkröteninsel: e-äolisch, langsam und würdevoll wie Tilda */
  schildkroete: { achtel: 0.44, takt: 8, akkorde: ['Em C G D Em C D Em', 'Am Em C D G D C Em'], lied: ['e4:4 g4:2 a4:2 g4:6 e4:2 d4:4 g4:2 b4:2 a4:8 b4:4 a4:2 g4:2 e4:4 g4:4 f#4:3 e4:1 d4:4 e4:8', 'a4:4 c5:2 b4:2 b4:6 g4:2 g4:4 e4:2 g4:2 a4:8 d5:4 b4:2 g4:2 a4:6 f#4:2 g4:3 f#4:1 e4:4 e4:8'], muster: [[0, 2, 3, 4, 5, 4, 3, 2], [0, -1, 3, 4, -1, 5, 4, -1], [0, -1, -1, 3, -1, -1, 4, -1]] },
  /* Sternenwelt: c-lydisch, weit und schwebend, mit Glocken statt Flöte */
  sterne: { achtel: 0.52, takt: 8, all: 1, akkorde: ['Cmaj D Em Cmaj Am Em D G', 'Em Cmaj G D Am Cmaj D Em'], lied: ['e5:4 b4:4 a4:4 f#5:4 g5:6 e5:2 b4:8 c5:4 e5:4 b4:4 g4:4 a4:4 f#4:2 a4:2 g4:8', 'b4:6 e5:2 d5:4 b4:4 d5:4 g5:4 f#5:8 e5:4 c5:4 b4:4 g4:4 a4:2 b4:2 d5:4 e5:8'], muster: [[0, -1, 3, -1, 4, -1, 5, -1], [0, -1, -1, 4, -1, -1, 5, -1], [0, -1, -1, -1, 4, -1, -1, -1]] },
  /* Am Lagerfeuer: d-äolisch, fast nur Laute. Kommt überall außer im All zwischendurch */
  lager: { achtel: 0.4, takt: 8, laute: 1, akkorde: ['Dm Bb F C Dm Gm A5 Dm', 'F C Gm Dm Bb F Gm A5'], lied: ['a4:3 g4:1 f4:4 d4:6 f4:2 a4:4 c5:4 g4:8 f4:3 g4:1 a4:4 bb4:4 a4:2 g4:2 e4:4 a4:4 d4:8', 'c5:4 a4:4 g4:6 e4:2 bb4:3 a4:1 g4:4 f4:8 d4:4 f4:4 a4:3 bb4:1 c5:4 bb4:4 g4:4 a4:8'], muster: [[0, 3, 4, 5, 3, 5, 4, 3], [0, -1, 4, 3, -1, 5, -1, 4], [0, -1, -1, 4, -1, 3, -1, -1]] },
  /* Kampf: a-äolisch, tiefe Saiten und eine weiche Rahmentrommel, ohne Melodie */
  kampf: { achtel: 0.27, takt: 8, akkorde: ['Am Am F G Am C Em Am', 'Dm Am F Em Am F G Am'], muster: [[0, 3, 4, 3, 5, 3, 4, 3], [0, 2, 3, 2, 4, 2, 3, 2]], trommel: 1 }
};
var musikWunsch = true, mu = null;
var TONART = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
function halbton(n) { return TONART[n.charAt(0)] + (n.charAt(1) === '#' ? 1 : n.charAt(1) === 'b' ? -1 : 0); }
function hoehe(n) { return halbton(n) + 12 * (+n.charAt(n.length - 1) + 1); }
function hertz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
function melodie(text) { var t = 0; return text.split(' ').map(function (q) { var p = q.split(':'), n = { m: p[0] === '-' ? 0 : hoehe(p[0]), t: t, d: +p[1] }; t += n.d; return n; }); }
/* Griff auf der Laute: tiefer Grundton, Quinte, Oktave, Terz, Quinte, zweite Oktave */
function griff(a) { var g = halbton(a.toLowerCase()), r = 40 + (g + 8) % 12, k = a.replace(/^[A-G][b#]?/, ''), t = k === 'm' ? 3 : k === '5' ? 7 : 4; return { alle: [r, r + 7, r + 12, r + 12 + t, r + 19, r + 24], weich: [0, t, 7].concat(k === 'maj' ? [11] : []).map(function (x) { return 55 + (g + x + 12 - 7) % 12; }) }; }

/* ---------- Instrumente ---------- */
/* Eine gezupfte Saite nach Karplus und Strong: ein kurzes Rauschen läuft im Kreis und wird dabei immer weicher. hell: 0.2 weich bis 0.8 klar */
function saite(m, hell) {
  var name = m + '/' + hell, r = 24000, p, n, d, c, dauer, l, b, y, g, i, lp = 0, w, pos, a, va = 0, ap = 0, q, s = 0, z; if (mu.saiten[name]) { return mu.saiten[name]; }
  p = r / hertz(m); z = klemme(0.5 - (m - 52) * 0.0095, 0.16, 0.5); /* hohe Saiten dämpfen weniger, sonst klingen sie abgehackt */ n = Math.floor(p - z - 0.1); d = p - z - n; c = (1 - d) / (1 + d); dauer = klemme(3.5 - (m - 40) * 0.04, 1.5, 3.4); l = Math.floor(r * dauer); b = ak.createBuffer(1, l, r); y = b.getChannelData(0); g = Math.pow(10, -3 * p / (r * dauer)); w = []; pos = Math.max(1, Math.round(n * 0.18));
  for (i = 0; i <= n; i++) { lp += (Math.random() * 2 - 1 - lp) * hell; w[i] = lp; s += lp; } for (i = 0; i <= n; i++) { y[i] = w[i] - s / (n + 1) - (i >= pos ? (w[i - pos] - s / (n + 1)) * 0.7 : 0); }
  for (i = n + 1; i < l; i++) { a = y[i - n] * (1 - z) + y[i - n - 1] * z; q = c * a + va - c * ap; va = a; ap = q; y[i] = q * g; }
  s = 0; q = Math.min(l, 7200); for (i = 0; i < q; i++) { s += y[i] * y[i]; } s = 0.2 / Math.sqrt(s / q + 1e-9); for (i = 0; i < l; i++) { y[i] *= s * Math.min(1, i / 40) * Math.min(1, (l - i) / 2400); }
  mu.saiten[name] = b; return b;
}
/* Nur jede zweite Saite wird gerechnet, die dazwischen ist einen Halbton höher gespielt. Das spart Speicher */
function zupf(m, t, stark, hell, ort) { var s = ak.createBufferSource(), g = ak.createGain(); s.buffer = saite(m - m % 2, hell); s.playbackRate.value = m % 2 ? 1.0594631 : 1; g.gain.value = stark; s.connect(g); hin(g, ort, 0.28); s.start(t); }
function hin(n, ort, hall) { var p, h = ak.createGain(); h.gain.value = hall; if (ak.createStereoPanner) { p = ak.createStereoPanner(); p.pan.value = ort; n.connect(p); n = p; } n.connect(mu.bus); n.connect(h); h.connect(mu.hall); }
/* Flöte: fast ein reiner Ton, dazu etwas Luft und nach einer Weile ein leichtes Beben */
function floete(m, t, d, stark, ort) {
  var f = hertz(m), g = ak.createGain(), l = ak.createOscillator(), lg = ak.createGain(), r = ak.createBufferSource(), rb = ak.createBiquadFilter(), rg = ak.createGain(), e = t + d; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(stark * 0.8, t + 0.09); g.gain.linearRampToValueAtTime(stark, t + Math.min(d * 0.5, 0.6)); g.gain.setValueAtTime(stark, Math.max(t + Math.min(d * 0.5, 0.6), e - 0.12)); g.gain.linearRampToValueAtTime(0, e + 0.14);
  l.frequency.value = 4.8; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(d > 0.8 ? 7 : 2, t + 0.7); l.connect(lg); l.start(t); l.stop(e + 0.2);
  [[1, 1, 'sine'], [2, 0.16, 'sine'], [3, 0.07, 'sine'], [1, 0.16, 'triangle']].forEach(function (q) { var o = ak.createOscillator(), og = ak.createGain(); o.type = q[2]; o.frequency.value = f * q[0]; if (o.detune) { lg.connect(o.detune); } og.gain.value = q[1]; o.connect(og); og.connect(g); o.start(t); o.stop(e + 0.2); });
  r.buffer = rauschBild; r.loop = true; rb.type = 'bandpass'; rb.frequency.value = f * 2; rb.Q.value = 3; rg.gain.value = 0.05; r.connect(rb); rb.connect(rg); rg.connect(g); r.start(t); r.stop(e + 0.2); hin(g, ort, 0.55);
}
/* Streicher: weiche Fläche ganz hinten */
function streicher(l, t, d, stark) {
  var g = ak.createGain(), b = ak.createBiquadFilter(); b.type = 'lowpass'; b.frequency.setValueAtTime(420, t); b.frequency.linearRampToValueAtTime(760, t + d * 0.6); b.frequency.linearRampToValueAtTime(420, t + d + 1.2); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(stark, t + Math.min(1.3, d * 0.6)); g.gain.setValueAtTime(stark, t + Math.max(Math.min(1.3, d * 0.6), d - 0.3)); g.gain.linearRampToValueAtTime(0, t + d + 1.3); b.connect(g); hin(g, 0, 0.7);
  l.forEach(function (m, i) { [-5, 5].forEach(function (v) { var o = ak.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hertz(m); if (o.detune) { o.detune.value = v + i; } o.connect(b); o.start(t); o.stop(t + d + 1.4); }); });
}
function glockenspiel(m, t, stark, ort) { var f = hertz(m); [[1, 1, 3.6], [2.01, 0.32, 2.2], [3.02, 0.14, 1.3], [5.4, 0.05, 0.5]].forEach(function (q) { var o = ak.createOscillator(), g = ak.createGain(); o.frequency.value = f * q[0]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(stark * q[1], t + 0.012); g.gain.exponentialRampToValueAtTime(0.00002, t + q[2]); o.connect(g); hin(g, ort, 0.9); o.start(t); o.stop(t + q[2] + 0.05); }); }
function trommel(t, stark) { var o = ak.createOscillator(), g = ak.createGain(); o.frequency.setValueAtTime(96, t); o.frequency.exponentialRampToValueAtTime(52, t + 0.16); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(stark, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42); o.connect(g); hin(g, 0, 0.35); o.start(t); o.stop(t + 0.45); }

/* ---------- Spielen ---------- */
var MUSIK_LAUT = 0.18;   /* so leise, dass man sie erst vermisst, wenn sie fehlt */
function musikBereit() {
  var n, b, i, k, d, f; if (mu || !ak) { return !!mu; } if (!rauschBild) { rausch(0, 0.01, 400, 0.0001); }
  mu = { saiten: {}, aus: ak.createGain(), bus: ak.createGain(), hall: ak.createConvolver(), ruhe: 0, satz: null }; mu.aus.gain.value = 0; f = ak.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 5200; mu.bus.connect(f); mu.hall.connect(f); f.connect(mu.aus); mu.aus.connect(ak.destination);
  /* Hall wie in einem kleinen Steinsaal */
  n = Math.floor(ak.sampleRate * 2.1); b = ak.createBuffer(2, n, ak.sampleRate); for (k = 0; k < 2; k++) { d = b.getChannelData(k); f = 0; for (i = 0; i < n; i++) { f += (Math.random() * 2 - 1 - f) * (0.5 - 0.38 * i / n); d[i] = f * Math.pow(1 - i / n, 2.6) * Math.min(1, i / 400); } } mu.hall.buffer = b; return true;
}
function musikWelt() { return szeneLaeuft() || boss() ? 'kampf' : ['muschel', 'papagei', 'schildkroete', 'sterne'][spiel.insel] || 'muschel'; }
function boss() { return kaempft() && gegner.some(function (g) { return GEGNER[g.art].boss; }); }
/* Ein Durchgang: Vorspiel, Lied, Zwischenspiel, zweiter Teil, Lied auf der Harfe, Schluss. Jedes Mal ein wenig anders */
function satzNeu(name) {
  var s = STUECKE[name], nacht = !imAll && istNacht(), l = [], tief = name === 'kampf' ? 0 : [0, 0, -2, 2, 3][Math.floor(Math.random() * 5)], harfe = Math.random() < 0.5;
  function teilDazu(k, art, takte) { var i; for (i = 0; i < (takte || 8); i++) { l.push({ k: k, i: i, art: art }); } }
  if (name === 'kampf') { teilDazu(0, 'voll'); teilDazu(1, 'voll'); } else { teilDazu(0, 'vor', 2); teilDazu(0, nacht ? 'still' : 'lied'); teilDazu(1, 'zwischen', 4); teilDazu(1, 'lied'); if (!nacht) { teilDazu(0, 'harfe'); } l.push({ k: 0, i: 0, art: 'schluss' }); }
  return { name: name, s: s, l: l, n: 0, tief: tief, nacht: nacht, harfe: harfe, achtel: s.achtel * (nacht ? 1.22 : 1), lied: (s.lied || []).map(melodie), muster: nacht ? 2 : 0 };
}
function etwa(x, v) { return x * (1 + (Math.random() - 0.5) * v); }
function taktSpielen(z, t) {
  var q = z.l[z.n], s = z.s, a = z.achtel, g = griff(s.akkorde[q.k].split(' ')[q.i]), i, m, still = q.art === 'vor' || q.art === 'still', ende = q.art === 'schluss', mu2, langsam = q.i === 7 && q.art !== 'voll' ? 1.07 : 1; a *= langsam;
  if (q.i % 4 === 0) { z.muster = z.nacht || still ? 2 : Math.random() < 0.55 ? 0 : 1; if (z.name === 'kampf') { z.muster = Math.floor(Math.random() * 2); } } m = s.muster[z.muster] || s.muster[0];
  if (ende) { g.alle.forEach(function (n, k) { zupf(n + z.tief, t + k * 0.11, 0.34 - k * 0.02, s.all ? 0.35 : 0.45, -0.15); }); streicher(g.weich.map(function (n) { return n + z.tief; }), t, 3.4, 0.05); return 4.6; }
  for (i = 0; i < s.takt; i++) { if (m[i] < 0 || (i && Math.random() < 0.1)) { continue; } zupf(g.alle[m[i]] + z.tief, etwa(t + i * a, 0) + Math.random() * 0.014, etwa((i ? 0.2 : 0.34) * (s.all ? 0.6 : 1), 0.3), s.all ? 0.32 : 0.45, -0.22); }
  if (!still || s.all) { streicher(g.weich.map(function (n) { return n + z.tief; }), t, s.takt * a, s.all ? 0.055 : s.laute ? 0.02 : q.art === 'zwischen' || q.k ? 0.045 : 0.026); }
  if (s.trommel) { [0, 3, 4].forEach(function (k, j) { trommel(t + k * a, j ? 0.16 : 0.3); }); }
  if ((q.art === 'lied' || q.art === 'harfe') && z.lied[q.k]) {
    mu2 = q.i * s.takt; z.lied[q.k].forEach(function (n) {
      if (!n.m || n.t < mu2 || n.t >= mu2 + s.takt) { return; } var o = n.m + z.tief + (s.hoch || 0), v = t + (n.t - mu2) * a + Math.random() * 0.012, d = n.d * a;
      if (s.all) { glockenspiel(o, v, 0.1, 0.25); } else if (s.laute) { zupf(o, v, 0.34, 0.6, 0.2); } else if (q.art === 'harfe' || (q.k === 1 && z.harfe)) { zupf(o + (s.hoch ? 0 : 12), v, 0.3, 0.7, 0.28); if (n.d >= 4) { zupf(o, v + 0.05, 0.16, 0.55, 0.28); } } else { floete(o, v, d * 0.94, z.nacht ? 0.05 : 0.07, 0.2); }
    });
  }
  return s.takt * a;
}
/* Immer ein paar Sekunden voraus. Läuft in der Hauptschleife mit */
function musikTick() {
  var t, welt; if (!ak || !laut || !musikWunsch || startAn || ak.state !== 'running') { if (mu && mu.an) { mu.an = false; mu.satz = null; mu.aus.gain.setTargetAtTime(0, ak.currentTime, 0.4); } return; } if (!musikBereit()) { return; }
  t = ak.currentTime; welt = musikWelt(); if (!mu.an) { mu.an = true; mu.ruhe = t + 2.5; mu.welt = welt; musikLautstaerke(); }
  if (mu.welt !== welt) { mu.welt = welt; mu.satz = null; mu.ruhe = t + (welt === 'kampf' ? 1.2 : 3.5); mu.aus.gain.cancelScheduledValues(t); mu.aus.gain.setTargetAtTime(0, t, 0.35); mu.wieder = mu.ruhe - 0.3; }
  if (mu.wieder && t > mu.wieder) { mu.wieder = 0; musikLautstaerke(); }
  if (!mu.satz) { if (t < mu.ruhe) { return; } mu.satz = satzNeu(welt !== 'kampf' && welt !== 'sterne' && Math.random() < 0.3 ? 'lager' : welt); mu.zeit = t + 0.15; }
  while (mu.satz && mu.zeit < t + 2.2) { mu.zeit += taktSpielen(mu.satz, mu.zeit); if (++mu.satz.n >= mu.satz.l.length) { if (mu.satz.name === 'kampf') { mu.satz.n = 0; } else { mu.satz = null; mu.ruhe = mu.zeit + 9 + Math.random() * 14; } } }
}
/* Beim Vorlesen geht die Musik in den Hintergrund */
function musikLautstaerke() { if (mu && mu.an && ak) { mu.aus.gain.cancelScheduledValues(ak.currentTime); mu.aus.gain.setTargetAtTime(MUSIK_LAUT * (liest ? 0.3 : 1), ak.currentTime, liest ? 0.15 : 0.6); } }
