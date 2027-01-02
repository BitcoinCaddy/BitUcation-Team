/* ---------- Kamera, Karte, Startbildschirm und die Schleife, die alles antreibt ---------- */
var bild, karteAn = false, startAn = true, startSchritt = '';
/* Frei bauen: acht Lieblinge in der Leiste, alle Blöcke im Fenster */
var FREIGRUPPEN = [['Wände', ['bretter', 'holz', 'stein', 'ziegel', 'putz', 'rot', 'marmor', 'goldblock', 'glas', 'tuer']], ['Dächer', ['dachrot', 'dachorange', 'dachsee', 'dachblau', 'dachlila', 'dachdunkel', 'stroh']], ['Boden', ['erde', 'moos', 'sand', 'weg', 'pflaster', 'lehm', 'glitzer', 'acker']], ['Möbel und Garten', ['zaun', 'laterne', 'tisch', 'bett', 'truhe', 'regal', 'fass', 'ofen', 'werkbank', 'schild', 'bank', 'vogelscheuche']], ['Bunte Wolle', ['wolleweiss', 'wollerot', 'wolleorange', 'wollegelb', 'wollegruen', 'wolleblau', 'wollelila', 'wollerosa']]];
function freiListe() { return spiel.daten.lieblinge || (spiel.daten.lieblinge = ['bretter', 'stein', 'ziegel', 'putz', 'dachrot', 'glas', 'tuer', 'laterne']); }
function alleBloecke() { fenster('Alle Blöcke', FREIGRUPPEN.map(function (g) { return el('div', {}, [el('h3', {}, g[0]), el('div.w-raster', {}, g[1].map(function (id) { return el('button.w-ding' + (gewaehlt === id ? '.w-an' : ''), { type: 'button', 'aria-label': DING[id].m, klick: function () { var l = freiListe(), i = l.indexOf(id); ton('tipp'); if (i < 0) { l.unshift(id); l.pop(); } fensterZu(); waehle(id); } }, [dingBild(id), el('span', {}, DING[id].m)]); }))]); }), { breit: 1 }); }

function groesse() { var r = Math.min(schaerfe, window.devicePixelRatio || 1), b = Math.max(1, Math.round(bild.clientWidth * r)), h = Math.max(1, Math.round(bild.clientHeight * r)); if (bild.width !== b || bild.height !== h) { bild.width = b; bild.height = h; } }
var schaerfe = 2, bildZeit = 0, bildZahl = 0;
/* Läuft es zu langsam, wird das Bild etwas gröber statt ruckelig */
function schaerfeTick(dt) { bildZeit += dt; bildZahl++; if (bildZeit < 2.5) { return; } var f = bildZahl / bildZeit; bildZeit = 0; bildZahl = 0; if (f < 27 && schaerfe > 0.75) { schaerfe = Math.max(0.75, Math.min(schaerfe, window.devicePixelRatio || 1) * 0.8); } }

function kameraDrehen(r) { kamera.zielDreh += r * Math.PI / 2; }
/* Vollbild: auf dem Handy verschwinden die Leisten des Browsers. Das iPhone erlaubt das Webseiten nicht, dort fehlt der Knopf */
function vollbildKann() { var e = document.documentElement; return !!((e.requestFullscreen && document.fullscreenEnabled) || (e.webkitRequestFullscreen && document.webkitFullscreenEnabled)); }
function vollbildAn() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
function vollbild(an) {
  var e = document.documentElement, p = null; if (!vollbildKann() || an === vollbildAn()) { return; }
  try { if (an) { p = e.requestFullscreen ? e.requestFullscreen({ navigationUI: 'hide' }) : e.webkitRequestFullscreen(); } else { p = document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen(); } if (p && p.then) { p.then(null, function () { /* der Browser will gerade nicht */ }); } } catch (err) { /* darf fehlen */ }
}
function kartenWeite() { var s = bild.clientWidth / bild.clientHeight; return klemme(Math.max(92, 172 / s), 92, 300); }
function karteUm() { if (karteAn) { karteAn = false; ui.kn.karte.classList.remove('w-an'); bild.focus({ preventScroll: true }); } else { karteAn = true; laufRichtung = null; ich.weg = null; ui.kn.karte.classList.add('w-an'); passiert('schaut', 'karte', 1); } hudStand.karte = null; }
function kameraTick(dt) {
  var x, y, z, w, n, s = 1 - Math.exp(-dt * 6), eng = bild.clientWidth / bild.clientHeight < 0.8, w0;
  if (karteAn) { x = 48; n = INSEL().karte || [48, 7, 37, 1]; y = n[1]; z = n[2]; w = kartenWeite() * n[3]; n = 1.02; s = 1 - Math.exp(-dt * 5); } else if (startAn) { if (startSchritt === 'figur') { x = ich.px + (eng ? 0 : 1.5); y = ich.py + (eng ? 0.1 : 0.9); z = ich.pz + (eng ? 0.6 : 0); w = 8.5; n = 0.42; } else { w = eng ? 190 : kartenWeite() * 0.9; x = 48 + Math.sin(zeit * 0.05) * 5 - (eng ? 0 : w * 0.16); y = 9; z = 38 + (eng ? 38 : 0); n = 0.86; } }
  else { x = ich.px; y = ich.py + 0.9; z = ich.pz + 0.4; w = kamera.zielWeit * (eng ? 1.12 : 1); n = 0.92 + (kamera.zielWeit < 18 ? (18 - kamera.zielWeit) * -0.03 : 0); if (kamera.fahrt) { x = kamera.fahrt[0]; y = kamera.fahrt[1]; z = kamera.fahrt[2]; w = kamera.fahrt[3] || w; s = 1 - Math.exp(-dt * 2.4); } }
  w0 = schnell(kamera.weit - w) > 25 ? s : s * 1.1; if (sofortBild) { s = w0 = 1; sofortBild = false; }
  kamera.x += (x - kamera.x) * s; kamera.y += (y - kamera.y) * s * 0.8; kamera.z += (z - kamera.z) * s; kamera.weit += (w - kamera.weit) * w0; kamera.neigung += (n - kamera.neigung) * w0; kamera.dreh += ((karteAn || startAn ? Math.round(kamera.zielDreh / 6.2831853) * 6.2831853 + (startAn && startSchritt !== 'figur' ? Math.sin(zeit * 0.07) * 0.3 : 0) : kamera.zielDreh) - kamera.dreh) * s;
  if (ruettel > 0) { ruettel -= dt; kamera.x += (Math.random() - 0.5) * ruettel * 0.4; kamera.y += (Math.random() - 0.5) * ruettel * 0.4; }
}
var sofortBild = true; function schnell(v) { return Math.abs(v); }
/* Verdeckt etwas das Kind, öffnet sich davor ein Guckloch */
function lochTick(dt) {
  var p, i, dx, dy, dz, l, b, zu = 0, h; if (karteAn || startAn) { loch.r = 0; return; }
  for (i = 0; i < 2 && !zu; i++) { h = ich.py + 0.5 + i * 1; dx = ich.px - kamera.ax; dy = h - kamera.ay; dz = ich.pz - kamera.az; l = Math.sqrt(dx * dx + dy * dy + dz * dz); b = blockTreffer({ x: kamera.ax, y: kamera.ay, z: kamera.az, dx: dx / l, dy: dy / l, dz: dz / l }); if (b && b.d.dicht && b.t < l - 0.9) { zu = 1; } }
  p = aufSchirm(ich.px, ich.py + 0.8, ich.pz); l = bild.width / bild.clientWidth; loch.ziel = zu; loch.staerke = (loch.staerke || 0) + (zu - (loch.staerke || 0)) * Math.min(1, dt * 7);
  loch.x = p[0] * l; loch.y = bild.height - p[1] * l; loch.r = loch.staerke < 0.03 ? 0 : loch.staerke * bild.height * 0.17 * klemme(24 / kamera.weit, 0.7, 1.4); loch.tief = p[2] - 0.7; loch.hoch = ich.py + 0.15;
}

/* ---------- Schilder über den Köpfen, Ausrufezeichen, Wegweiser ---------- */
var tafeln = {}, pfeilOrt = null;
function tafel(k, kl) { var t = tafeln[k]; if (!t) { t = tafeln[k] = { e: el('div.' + kl), an: true, x: 0, y: 0 }; ui.schilder.appendChild(t.e); } t.neu = true; return t; }
function stellTafel(t, x, y, z, inhalt) { var p = aufSchirm(x, y, z), s = 'translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px)'; if (t.pos !== s) { t.pos = s; t.e.style.transform = s; } if (t.inhalt !== inhalt) { t.inhalt = inhalt; t.e.innerHTML = inhalt; } }
/* Ein kleines Bett über dem Dach: Hier darfst du schlafen. Drinnen braucht es das nicht, da sieht man das Bett selbst */
var BETTMARKE = '<i>' + icon('bett') + '</i>';
function bettSchilder() { if (schnitt.modus) { return; } freieBetten().forEach(function (o, n) { if (Math.abs(o[0] - ich.px) < 26 && Math.abs(o[2] - ich.pz) < 26) { stellTafel(tafel('b' + n, 'w-bettschild'), o[0] + 0.5, o[1] + 3.2, o[2] + 1, BETTMARKE); } }); }
/* Ortsnamen auf der Karte: nie über den Rand hinaus. „Du bist hier“ rutscht unter einen Namen, der im Weg ist */
function kartenNamen() {
  var b = bild.clientWidth, l = [], p, i, y;
  function leg(k, kl, text, x, y, halb) { var t = tafel(k, kl), s = 'translate(' + klemme(x, halb, b - halb).toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; if (t.pos !== s) { t.pos = s; t.e.style.transform = s; } if (t.inhalt !== text) { t.inhalt = text; t.e.innerHTML = text; } return klemme(x, halb, b - halb); }
  KARTENNAMEN.forEach(function (n) { if (!n[3] && (aufBauplatz(4) || spiel.frei)) { return; } p = aufSchirm(n[1], n[0] === 'Leuchtturm' ? 13 : 16, n[2] + (n[0] === 'Leuchtturm' ? 4 : -1)); i = n[0].length * (b < 421 ? 3.6 : 4.5) + 6; l.push([leg('k' + n[0], 'w-ortsname', n[0], p[0], p[1], i), p[1], i]); });
  /* Das Bett: Steht dort schon „Deine Hütte“, kommt das Bild einfach darüber. Sonst steht „Dein Bett“ dabei */
  freieBetten().forEach(function (o, n) {
    var name = null; KARTENNAMEN.forEach(function (m) { if (/^Dein/.test(m[0]) && Math.abs(m[1] - o[0]) < 6 && Math.abs(m[2] - o[2]) < 6 && tafeln['k' + m[0]] && tafeln['k' + m[0]].neu) { name = m; } });
    if (name) { p = aufSchirm(name[1], 16, name[2] - 1); leg('b' + n, 'w-bettschild', BETTMARKE, p[0], p[1] - 11, 22); } else { p = aufSchirm(o[0] + 0.5, o[1] + 4.5, o[2] + 1); l.push([leg('b' + n, 'w-bettschild', BETTMARKE + '<b>Dein Bett</b>', p[0], p[1], 40), p[1] - 8, 40]); }
  });
  p = aufSchirm(ich.px, ich.py + 2, ich.pz); y = p[1]; l.sort(function (a, c) { return a[1] - c[1]; }).forEach(function (n) { if (Math.abs(n[0] - p[0]) < n[2] + 48 && Math.abs(n[1] - y + 18) < 17) { y = n[1] + 36; } }); leg('ich', 'w-bisthier', 'Du bist hier', p[0], y, 54);
}
function schilderTick(dt) {
  var k, t, z = zielJetzt(), ort = null, p, i, b = bild.clientWidth, h = bild.clientHeight, a, r, offen = !fensterOffen && !startAn, sicht = false,
    oben = b < 641 ? 150 : 96;   /* dort liegen Ziel und Knöpfe, auf dem Handy in zwei Reihen. Was dahinter läge, zeigt der Pfeil */
  for (k in tafeln) { tafeln[k].neu = false; }
  if (z && z.wo && !startAn) { ort = zielOrt(z.wo); } if (ort) { p = aufSchirm(ort[0], ort[1], ort[2]); sicht = p[0] > 30 && p[0] < b - 30 && p[1] > oben - 24 && p[1] < h - (kaempft() ? 138 : 88); }
  if (offen) {
    if (karteAn) { if (Math.abs(kamera.weit - kartenWeite() * (INSEL().karte || [0, 0, 0, 1])[3]) < 22) { kartenNamen(); } }
    else { bettSchilder(); leute.forEach(function (l) { if (Math.abs(l.px - ich.px) < 8 && Math.abs(l.pz - ich.pz) < 7 && !redeOffen && !(schnitt.modus === 2)) { stellTafel(tafel('n' + l.id, 'w-namensschild'), l.px, l.py + (l.wer.gross ? 2.35 : 2.1), l.pz, l.wer.name + (bitteVon(l.id) || nebenVon(l.id) ? '<em>!</em>' : '')); } }); }
    if (kaempft()) { gegnerTafeln(); } spiele4Tafeln();
    gaeste.forEach(function (g) { if (g.blase) { stellTafel(tafel('g' + g.nr, 'w-blase'), g.px, g.py + 2.3, g.pz, g.blase); } });
    if (ort && !redeOffen && !verkauf) { if (karteAn || sicht) { t = tafel('ziel', 'w-hier'); stellTafel(t, ort[0], ort[1], ort[2], '<i></i>'); i = typeof z.wo === 'string' && tafeln['n' + z.wo] && tafeln['n' + z.wo].neu; if (t.hoch !== !!i) { t.hoch = !!i; t.e.className = i ? 'w-hier w-hoch' : 'w-hier'; /* sonst verdeckt die Nadel den Namen */ } } }
  }
  a = ui.wegweiser.style; p = ort && offen && !karteAn && !redeOffen && !verkauf ? aufSchirm(ort[0], ort[1] - 1, ort[2]) : null;
  if (p && !sicht) { t = Math.atan2(p[1] - h / 2, p[0] - b / 2); r = Math.min((b / 2 - 46) / Math.max(0.001, Math.abs(Math.cos(t))), (h / 2 - (t < 0 ? oben : kaempft() ? 158 : 96)) / Math.max(0.001, Math.abs(Math.sin(t)))); pfeilOrt = [b / 2 + Math.cos(t) * r, h / 2 + Math.sin(t) * r]; a.display = 'block'; a.transform = 'translate(' + (b / 2 + Math.cos(t) * r - 24) + 'px,' + (h / 2 + Math.sin(t) * r - 24) + 'px) rotate(' + (t + Math.PI / 2) + 'rad)'; } else { a.display = 'none'; pfeilOrt = null; }
  for (k in tafeln) { t = tafeln[k]; if (t.an !== t.neu) { t.an = t.neu; t.e.style.display = t.neu ? '' : 'none'; } }
  for (i = plusListe.length - 1; i >= 0; i--) { t = plusListe[i]; t.t += dt; if (t.t > 1.5 || startAn) { ui.schilder.removeChild(t.e); plusListe.splice(i, 1); continue; } p = aufSchirm(ich.px, ich.py + 2.1 + t.t * 0.7 + i * 0.75, ich.pz); t.e.style.transform = 'translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px)'; t.e.style.opacity = t.t > 1.1 ? (1.5 - t.t) / 0.4 : 1; }
}

/* ---------- Alles Bewegliche in den Puffer malen ---------- */
function beweglichesMalen() {
  var i, t, d, r, f; lebend.p.n = 0; durch.p.n = 0;
  raketenMalen(); if (!(startAn && startSchritt !== 'figur') && !ich.unsichtbar) { figurLicht(ich, ich.px, ich.py, ich.pz); ich.rucksack = !aussehen.rolli; if (!ich.hand && !arbeit && habe('laterne') && (istNacht() || schnitt.modus === 2)) { ich.hand = 'laterne'; ich.leuchtet = 1; } else if (ich.leuchtet && ich.hand === 'laterne' && !(istNacht() || schnitt.modus === 2)) { ich.hand = ''; ich.leuchtet = 0; } if (ich.reitet) { i = ich.lauf; ich.lauf = 0; menschMalen(aussehen, ich, ich.px, ich.py + reitHoehe(), ich.pz); ich.lauf = i; } else { menschMalen(aussehen, ich, ich.px, ich.py, ich.pz); schattenFleck(ich.px, ich.py + 0.03, ich.pz, 0.52); } }
  wesenMalen();
  /* Türen gehen auf, wenn jemand davorsteht */
  for (i = 0; i < tuerListe.length; i++) {
    t = tuerListe[i]; if (Math.abs(t.x - kamera.x) > 60) { continue; } d = Math.abs(ich.px - t.x - 0.5) + Math.abs(ich.pz - t.z - 0.5) < 1.7; leute.forEach(function (l) { if (Math.abs(l.px - t.x - 0.5) + Math.abs(l.pz - t.z - 0.5) < 1.5 && Math.abs(l.py - t.y) < 2) { d = true; } });
    t.auf += ((d ? 1 : 0) - t.auf) * 0.16; r = { lso: undefined }; figurLicht(r, t.x + 0.5, t.y, t.z + 0.5); tl.so = t.quer ? inSonne(t.x, t.y, t.z + 1) : inSonne(t.x, t.y, t.z); tl.hi = Math.max(tl.hi, 11);
    if (t.quer) { figurSetzen(t.x, t.y, t.z + 0.72, 0, 1); teil(0, 0, 0, 0, 0, -t.auf * 1.5); } else { figurSetzen(t.x + 0.42, t.y, t.z, 0, 1); teil(0, 0, 0, 0, 0, -1.5708 + t.auf * 1.5); } f = t.farbe;
    kiste(0, 0, -1, 16, 31, 1, f, TEX.bretter); kiste(2, 18, 0.9, 7, 27, 1.300, heller(f, 0.35)); kiste(9, 18, 0.9, 14, 27, 1.300, heller(f, 0.35)); kiste(12, 13, 0.9, 13.800, 15, 2, '#FFC93C');
  }
  bootMalen();
  for (i = 0; i < teilchen.length; i++) { t = teilchen[i]; tl.so = 0.8; tl.hi = 14; tl.la = 0; tl.sx = klemme(Math.floor(t.x), 0, W - 1); tl.sz = klemme(Math.floor(t.z), 0, T - 1); r = t.r * (t.schwebt ? 1 : 1 - t.alt / t.t * 0.6) * 16; figurSetzen(t.x, t.y, t.z, t.alt * 4, 1); kiste(-r, -r, -r, r, r, r, t.f); }
  if (zielFleck) { zielFleck.t -= 0.016; if (zielFleck.t <= 0) { zielFleck = null; } else { d = boden(klemme(zielFleck.x, 0, W - 1), klemme(zielFleck.z, 0, T - 1), Math.min(H - 1, ich.y + 5)); tl.so = 1; tl.hi = 15; tl.la = 15; figurSetzen(zielFleck.x + 0.5, d + 0.05, zielFleck.z + 0.5, 0, 1); r = 4 + zielFleck.t * 8; kiste(-r, 0, -r, r, 0.6, -r + 1.2, '#FFFFFF'); kiste(-r, 0, r - 1.2, r, 0.6, r, '#FFFFFF'); kiste(-r, 0, -r, -r + 1.2, 0.6, r, '#FFFFFF'); kiste(r - 1.2, 0, -r, r, 0.6, r, '#FFFFFF'); } }
  if (LEUCHTFEUER && licht.tag < 0.55 && !schnitt.modus) { ziel = durch.p; tl.so = 1; tl.hi = 15; tl.la = 15; for (i = 0; i < 2; i++) { figurSetzen(LEUCHTFEUER[0] + 0.5, LEUCHTFEUER[1] + 0.5, LEUCHTFEUER[2] + 0.5, zeit * 0.5 + i * Math.PI, 1); teil(0, 0, 0, 0.09); kiste(-7, -7, 24, 7, 7, 420, '#FFF2C0', TEX.strahl); } ziel = null; }
  fundeFunkeln(); spieleMalen(); kampfMalen();
  planMalen(); vorschauMalen();
}

/* ---------- Die Schleife ---------- */
var letzteZeit = 0;
function simuliere(dt) {
  zeit += dt; weckerTick(dt); wetterTick(dt); funkenTick(dt);
  if (!startAn) { if (!spielSteht()) { uhrTick(dt); druckTick(dt); geldTick(dt); } if (!spiel.pause) { spielerTick(dt); leuteTick(dt); kampfTick(dt); if (!schlaeft) { geschichteTick(dt); } spieleTick(dt); nebenTick(dt); liegtTick(dt); } schnittPruefen(ich.vx !== ich.x && ich.t < 0.5 ? ich.vx : ich.x, ich.t < 0.5 ? ich.vy : ich.y, ich.vz !== ich.z && ich.t < 0.5 ? ich.vz : ich.z); } else { bewege(ich, dt); leuteTick(dt); }
  if (karteAn && schnitt.modus) { schnitt.modus = 0; schnittStand = ''; }
}
function zeige(dt) { lichtTick(); lichtNachholen(); netzeNachbauen(false); kameraTick(dt); groesse(); kameraRechnen(); lochTick(dt); beweglichesMalen(); zeichne(); schilderTick(dt); kampfSchilder(dt); if (!startAn) { hudTick(); blickTick(dt); } }
function schleife(t) {
  window.requestAnimationFrame(schleife); /* zuerst, damit ein einzelner Fehler nicht das ganze Spiel anhält */
  var dt = klemme((t - letzteZeit) / 1000, 0, 0.1); letzteZeit = t; if (!gl.isContextLost()) { simuliere(dt); zeige(dt); schaerfeTick(dt); musikTick(); leseTick(dt); }
}
function wetterTick(dt) {
  var w = wetter, r = ui.regen.style; w.sturm += (w.ziel - w.sturm) * Math.min(1, dt * 0.9); w.blitz = Math.max(0, w.blitz - dt * 3.5); if (w.ziel && Math.random() < dt * 0.4) { w.blitz = 1; w.donner = 0.5; } if (w.donner > 0) { w.donner -= dt; if (w.donner <= 0) { ton('donner'); wackeln(0.3); } }
  if (w.sturm > 0.05) { r.display = 'block'; r.opacity = w.sturm * 0.8; r.backgroundPosition = (zeit * -340 % 400) + 'px ' + (zeit * 1400 % 400) + 'px, ' + (zeit * -240 % 300) + 'px ' + (zeit * 1000 % 300) + 'px'; } else if (w.an !== 0) { r.display = 'none'; }
}

/* ---------- Startbildschirm ---------- */
function weltLicht() { leeren(sonnig); lichtOffen = null; lichtRechnen(0, W - 1, 0, T - 1); netzMerken(0, W - 1, 0, T - 1); netzeNachbauen(true); }
function spielNeu(n) {
  kamera.fahrt = null; szene = null; gegnerWeg(); spiel.insel = n || 0;
  weltNeu(); tasche = {}; leiste = []; gewaehlt = null; truhen = INSEL().truhen(); andere = {}; wecker = []; teilchen = []; arbeit = null; vorhaben = null; flott = 0; geld.art = null; geld.kassen = {}; geld.stufe = 1; geld.verlauf = []; geld.glas = 0; geld.buch = 0; wetter.ziel = wetter.sturm = 0;
  spiel.tag = 1; spiel.uhr = 8.5; spiel.frei = false; spiel.kapitel = 0; spiel.schritt = 0; spiel.daten = {}; spiel.schritte = 0; spiel.wegschritte = 0; spiel.tausche = 0; spiel.kaeufe = 0; spiel.gesetzt = 0; spiel.wuchs = []; spiel.nachwuchs = []; spiel.liegt = []; bettenStand = null; spiel.gelernt = []; spiel.entdeckt = {}; spiel.uhrSteht = false; spiel.nachMitternacht = false;
  raketenflug = null; ich.unsichtbar = 0; fracht = suche = blitzlauf = netzSturm = fahrt = null; dinge3d = []; reitenAus(); hinstellen(ich, INSEL().start[0], INSEL().start[1]); ich.dreh = ich.zielDreh = 0; ich.hand = ''; schnitt.modus = 0; schnittStand = ''; taschenNeu = true;
}
function losSpielen(neu) {
  if (spiel.vorlesen || musikWunsch) { tonGeraet(); } if (wunsch('voll', false)) { vollbild(true); } leseStand.ziel = ''; startAn = false; startSchritt = ''; spiel.an = true; document.getElementById('welt').classList.toggle('w-frei', !!spiel.frei); spiel.pause = false; document.getElementById('welt').classList.remove('w-amstart'); leer(ui.start); ui.start.style.display = 'none'; schutzSetzen(); raketeAufstellen(); leuteBauen(); if (!neu) { leute.forEach(function (l) { var p = platzFuer(l); hinstellen(l, p[0], p[1], p[2]); }); } weltLicht(); kamera.zielDreh = 0; anzeigeNeu(); schnittPruefen(ich.x, ich.y, ich.z, true); bild.focus({ preventScroll: true }); geschichteLos(neu); if (D().lohn) { lohnGeben(); } if (D().wachtAuf) { aufwachen(); } if (neu) { speichern(); }
}
function zumAnfang() { fensterZu(true); redeZu(); spiel.an = false; startAn = true; karteAn = false; schnitt.modus = 0; schnittStand = ''; spielNeu(); leuteBauen(); weltLicht(); startZeigen(); }
function startZeigen() {
  var s = staende(), k; startSchritt = ''; ui.start.classList.remove('w-figur'); document.getElementById('welt').classList.add('w-amstart'); leer(ui.start); ui.start.style.display = '';
  k = el('div.w-startkasten', {}, [el('div.w-logo', { html: LOGO_KID }), el('h1', {}, 'Die Insel ohne Geld'), el('p.w-unter', {}, 'Bauen, tauschen, entdecken: Hilf der Muschelinsel, ihr eigenes Geld zu erfinden!')]);
  s.slice(0, 3).forEach(function (a, i) { k.appendChild(el('div.w-stand', {}, [knopf('Weiterspielen: ' + standName(a), function () { tonWunsch(); laden2(a); losSpielen(false); }, i ? 'hell' : 'haupt', 'floss'), el('button.w-schliessen', { type: 'button', 'aria-label': 'Spielstand Tag ' + a.spiel.tag + ' löschen', klick: function () { fenster('Löschen?', [el('p', {}, 'Soll der Spielstand von Tag ' + a.spiel.tag + ' wirklich weg?'), el('div.w-reihe', {}, [knopf('Ja, löschen', function () { loeschen(a.nr); fensterZu(true); startZeigen(); }, 'hell'), knopf('Nein, behalten', function () { fensterZu(true); }, 'haupt')])]); } }, bildEl('zu'))])); });
  k.appendChild(knopf('Neues Abenteuer', function () { neuFragen(false); }, s.length ? 'hell' : 'haupt', 'schatzkarte')); k.appendChild(knopf('Freies Spiel', freiFragen, 'hell', 'hammer'));
  k.appendChild(el('div.w-reihe.w-klein', {}, [el('button.w-link', { type: 'button', klick: function () { sicherungZeigen(); } }, 'Spielstand sichern oder laden'), el('button.w-link', { type: 'button', klick: erwachseneZeigen }, 'Für Erwachsene')])); ui.start.appendChild(k); k.querySelector('button').focus({ preventScroll: true });
}
/* Spielstände als Datei sichern und wieder laden. bescheid: was gerade passiert ist, gut: ob es geklappt hat */
function sicherungZeigen(bescheid, gut) {
  var s = staende(), inhalt = [el('p', {}, 'Deine Spielstände liegen nur auf diesem Gerät. Als Datei kannst du sie aufheben oder auf ein anderes Gerät mitnehmen.')];
  if (bescheid) { inhalt.push(el('p.w-bescheid' + (gut ? '.w-gut' : '.w-schlecht'), { role: 'status' }, bescheid)); }
  if (s.length) { inhalt.push(el('div.w-sicherliste', {}, s.map(function (a) { var b = knopf('Sichern', function () { var ok = sicherungGeben(a); sicherungZeigen(ok ? 'Die Datei wird jetzt heruntergeladen. Du findest sie bei deinen Downloads.' : 'Das Sichern geht in diesem Browser leider nicht.', ok); }, 'hell', 'dateiab'); b.setAttribute('aria-label', 'Spielstand ' + standName(a) + ' als Datei sichern'); return el('div.w-sicherzeile', {}, [el('span', {}, standName(a)), b]); }))); }
  else { inhalt.push(el('p.w-leise', {}, 'Auf diesem Gerät gibt es noch keinen Spielstand.')); }
  inhalt.push(knopf('Sicherung laden', function () { sicherungWaehlen(sicherungAnnehmen); }, s.length ? 'hell' : 'haupt', 'dateiauf')); fenster('Spielstände', inhalt);
}
/* Eine gewählte Datei prüfen, zur Probe laden und auf einen Platz legen. Sind alle drei Plätze belegt, fragt das Spiel, welcher weichen soll */
function sicherungAnnehmen(text) {
  var q = sicherungLesen(text), nr; if (q.fehler) { sicherungZeigen(SICHERFEHLER[q.fehler], false); return; } if (!sicherungProbe(q.stand)) { sicherungZeigen(SICHERFEHLER.kaputt, false); return; }
  nr = freierPlatz(); if (nr) { sicherungFertig(q.stand, nr); return; }
  fenster('Kein Platz mehr', [el('p', {}, 'Auf diesem Gerät sind schon drei Spielstände. Welcher soll ersetzt werden?'), el('div.w-antworten', {}, staende().map(function (a) { return knopf(standName(a) + ' ersetzen', function () { sicherungFertig(q.stand, a.nr); }, 'hell'); })), knopf('Lieber keinen', function () { sicherungZeigen(); }, 'haupt')]);
}
function sicherungFertig(s, nr) {
  var a; if (!sicherungAblegen(s, nr)) { sicherungZeigen('Speichern geht hier leider nicht.', false); return; } startZeigen(); a = staende().filter(function (q) { return q.nr === nr; })[0];
  fenster('Geladen!', [el('p', {}, 'Der Spielstand ist wieder da.'), el('p.w-standname', {}, [el('b', {}, standName(a))]), el('div.w-reihe', {}, [knopf('Gleich weiterspielen', function () { fensterZu(true); tonWunsch(); laden2(a); losSpielen(false); }, 'haupt', 'floss'), knopf('Später', function () { fensterZu(true); }, 'hell')])]);
}
function tonWunsch() { musikWunsch = wunsch('lied', wunsch('ton', true)); tonAn(wunsch('ton', true)); }
function platzDa() { platzNr = freierPlatz(); if (!platzNr) { fenster('Kein Platz mehr', [el('p', {}, 'Auf diesem Gerät sind schon drei Spielstände. Lösche zuerst einen davon.'), knopf('Alles klar!', function () { fensterZu(true); }, 'haupt')]); return false; } return true; }
/* Freies Spiel: mit unbegrenzten Blöcken oder mit dem, was man selbst sammelt */
function freiFragen() {
  if (!platzDa()) { return; } startSchritt = ''; ui.start.classList.remove('w-figur'); leer(ui.start);
  ui.start.appendChild(el('div.w-startkasten', {}, [el('h1', {}, 'Wie willst du spielen?'), el('div.w-alter', {}, [[1, 'k', 'kisteoffen', 'Alles ist da', 'Bau los, ohne Ende.'], [2, 'g', 'rucksack', 'Ich sammle selbst', 'Werkzeug hast du schon.']].map(function (a) { return el('button.w-alterknopf.w-alter-' + a[1] + '.w-frei-' + a[0], { type: 'button', klick: function () { ton('tipp'); neuFragen(a[0]); } }, [bildEl(a[2], '.w-riesig'), el('strong', {}, a[3]), el('span', {}, a[4])]); })), knopf('Zurück', startZeigen, 'hell')])); ui.start.querySelector('button').focus({ preventScroll: true });
}
function neuFragen(frei) {
  if (!platzDa()) { return; }
  startSchritt = ''; ui.start.classList.remove('w-figur'); leer(ui.start); ui.start.appendChild(el('div.w-startkasten', {}, [el('h1', {}, 'Wie alt bist du?'), el('div.w-alter' + (MIT_KAMPF ? '.w-dreialter' : ''), {}, [['k', '6 bis 9', 'ben', 'Jahre'], ['g', '10 bis 14', 'lin', 'Jahre']].concat(MIT_KAMPF ? [['e', '15 bis 99', 'rosa', 'mit Kämpfen']] : []).map(function (a) { return el('button.w-alterknopf.w-alter-' + a[0], { type: 'button', klick: function () { ton('tipp'); spiel.stufe = a[0]; startInsel = 0; spielNeu(); spiel.stufe = a[0]; spiel.frei = frei; if (frei) { figurFragen(); } else { inselFragen(); } } }, [el('span', { html: gesicht(a[2]) }), el('strong', {}, a[1]), el('span', {}, a[3])]); })), knopf('Zurück', frei ? freiFragen : startZeigen, 'hell')])); ui.start.querySelector('button').focus({ preventScroll: true });
}
/* Wer die ersten Inseln schon kennt, kann gleich auf einer späteren anfangen */
var startInsel = 0;
function inselFragen() {
  startSchritt = ''; ui.start.classList.remove('w-figur'); leer(ui.start);
  ui.start.appendChild(el('div.w-startkasten.w-weit', {}, [el('h1', {}, 'Wo beginnt deine Reise?'), el('div.w-alter.w-inselwahl', {}, [[0, 'k', 'muschel', 'Muschelinsel', 'Hier fängt die Geschichte an.'], [1, 'g', 'papagei', 'Papageieninsel', 'Für alle, die weiterreisen.'], [2, 's', 'schildkroete', 'Schildkröteninsel', 'Für echte Weltenbummler.'], [3, 'w', 'rakete', 'Sternenwelt', 'Für alle, die hoch hinauswollen.']].map(function (a) { return el('button.w-alterknopf.w-alter-' + a[1] + '.w-insel-' + a[0], { type: 'button', klick: function () { ton('tipp'); startInsel = a[0]; figurFragen(); } }, [bildEl(a[2], '.w-riesig'), el('strong', {}, a[3]), el('span', {}, a[4])]); })), knopf('Zurück', function () { neuFragen(0); }, 'hell')])); ui.start.querySelector('button').focus({ preventScroll: true });
}
function aufInsel(n) {
  var s = spiel.stufe; spielNeu(n); spiel.stufe = s; spiel.kapitel = [0, 7, 13, 20][n]; D().boot = 1; D().urkunde = 1; if (n > 1) { D().urkunde2 = 1; } if (n > 2) { D().urkunde3 = 1; D().rakete = 1; D().fest = 1; D().reiten = 1; } geldFrisch(); ['axt', 'hacke', 'schaufel', 'laterne'].forEach(function (d) { spiel.entdeckt[d] = 1; nimmAuf(d, 1); }); nimmAuf('muschel', 10); geld.basis = geldmenge();
  /* Wer später einsteigt, bekommt die Ausrüstung, die er sonst schon hätte */
  if (erwachsen()) { D().xp = [0, 160, 390, 540][n]; [['', 'steinschwert', 'kristallschwert', 'kristallschwert'][n], 'holzschild', 'wollweste'].concat(n > 2 ? ['panzer'] : []).forEach(function (d) { nimmAuf(d, 1); }); nimmAuf('brot', 3); }
}
var WAHL = { haut: ['#F6D7B8', '#EDBE9A', '#D9A077', '#B97A4E', '#8A5636', '#5E3A26'], art: ['kurz', 'strubbel', 'pony', 'zoepfe', 'locken', 'dutt', 'kappe', 'tuch'], haar: ['#1F1512', '#5B3420', '#A5552A', '#E0B04A', '#C9672C', '#8C979B'], kleid: ['#FFC93C', '#ED7807', '#D9534F', '#F2A9C8', '#8B6FC0', '#3F92C4', '#1C8C94', '#5BAE52'] };
var ARTNAME = { kurz: 'Kurze Haare', strubbel: 'Strubbelhaare', pony: 'Lange Haare', zoepfe: 'Zöpfe', locken: 'Locken', dutt: 'Dutt', kappe: 'Kappe', tuch: 'Kopftuch' };
function figurFragen() {
  var mitTon = wunsch('ton', true), voll = wunsch('voll', false); musikWunsch = wunsch('lied', mitTon); spiel.vorlesen = kannVorlesen() ? leseWunsch(!gross() && stimmen.da === 2) : 0; startSchritt = 'figur'; ui.start.classList.add('w-figur'); hinstellen(ich, 15, 51); ich.zielDreh = ich.dreh = 0.25; leuteBauen(); hinstellen(zwick, 16, 52); weltLicht(); var k = el('div.w-startkasten.w-figurwahl');
  function zufall() { var w; for (w in WAHL) { aussehen[w] = WAHL[w][Math.floor(Math.random() * WAHL[w].length)]; } aussehen.rand = heller(aussehen.kleid, -0.18); aussehen.kappe = WAHL.kleid[Math.floor(Math.random() * 8)]; aussehen.hose = ['#2C6FA8', '#3F5560', '#8A5A3C', '#2F6B4F'][Math.floor(Math.random() * 4)]; }
  function male() {
    leer(k); k.appendChild(el('h1', {}, 'Wer bist du?'));
    function reihe(name, feld, inhalt) { k.appendChild(el('div.w-wahlreihe', { role: 'group', 'aria-label': name }, WAHL[feld].map(function (w, i) { return el('button.w-wahlknopf' + (feld === 'art' ? '.w-wort' : '') + (aussehen[feld] === w ? '.w-an' : ''), { type: 'button', 'aria-pressed': String(aussehen[feld] === w), 'aria-label': feld === 'art' ? ARTNAME[w] : name + ' ' + (i + 1), klick: function () { ton('tipp'); aussehen[feld] = w; if (feld === 'kleid') { aussehen.rand = heller(w, -0.18); } ich.jubelt = 1; male(); } }, inhalt(w)); }))); }
    reihe('Hautfarbe', 'haut', function (w) { return el('i', { style: 'background:' + w }); }); reihe('Frisur', 'art', function (w) { return el('span.w-frisur', {}, ARTNAME[w]); }); reihe(aussehen.art === 'tuch' || aussehen.art === 'kappe' ? 'Haarfarbe' : 'Haarfarbe', 'haar', function (w) { return el('i', { style: 'background:' + w }); }); reihe('Kleidung', 'kleid', function (w) { return el('i.w-eckig', { style: 'background:' + w }); });
    k.appendChild(el('div.w-wahlreihe', {}, [el('button.w-wahlknopf.w-wort' + (aussehen.rolli ? '.w-an' : ''), { type: 'button', 'aria-pressed': String(!!aussehen.rolli), klick: function () { ton('tipp'); if (aussehen.rolli) { delete aussehen.rolli; } else { aussehen.rolli = 1; } male(); } }, el('span.w-frisur', {}, 'Mit Rollstuhl')), el('button.w-wahlknopf.w-wort', { type: 'button', klick: function () { ton('tipp'); zufall(); male(); } }, el('span.w-frisur', {}, 'Überrasch mich!'))]));
    function chip(text, an, tun) { return el('button.w-wahlknopf.w-wort' + (an ? '.w-an' : ''), { type: 'button', 'aria-pressed': String(!!an), klick: function () { tun(); male(); } }, el('span.w-frisur', {}, text + (an ? ' an' : ' aus'))); }
    k.appendChild(el('div.w-wahlreihe', {}, [kannVorlesen() ? chip('Gespräche vorlesen:', spiel.vorlesen, function () { vorlesenAuf(spiel.vorlesen ? 0 : gross() ? 2 : 1); }) : null, chip('Töne', mitTon, function () { mitTon = !mitTon; tonAn(mitTon); ton('nimm'); }), chip('Musik', musikWunsch, function () { musikWunsch = !musikWunsch; ton('nimm'); }), vollbildKann() ? chip('Vollbild', voll, function () { voll = !voll; merken('voll', voll ? 1 : 0); ton('nimm'); vollbild(voll); }) : null]));
    k.appendChild(el('div.w-reihe', {}, [knopf('Zurück', function () { if (spiel.frei) { neuFragen(spiel.frei); } else { inselFragen(); } }, 'hell'), knopf('Los geht’s!', function () { tonAn(mitTon); merkeWunsch(); if (startInsel) { aufInsel(startInsel); } losSpielen(true); }, 'haupt')]));
  }
  male(); leer(ui.start); ui.start.appendChild(k);
}
function erwachseneZeigen() {
  fenster('Für Erwachsene', [el('p', {}, 'Dieses Spiel gehört zu KidUcation. Wer hier spielt, erlebt selbst, wie Geld funktioniert. Auf der Muschelinsel wird getauscht, Geld geprüft und auf ein Boot gespart. Auf der Papageieninsel geht es um Gewinn, Geheimnisse, Werbetricks, Steuern, Falschgeld und Schulden. Auf der Schildkröteninsel um Wechselkurse, Arbeitsteilung, Banken, Risiko, Versicherungen und die Zentralbank. In der Sternenwelt gibt es Anteile, ein Netz ohne Chef, geheime Schlüssel, Gebühren und wackelnde Preise. Das Sternengeld dort ähnelt Bitcoin. Das Spiel nennt Vorteile und Nachteile und überredet niemanden.'), el('p', {}, MIT_KAMPF ? 'Es gibt drei Fassungen: 6 bis 9, 10 bis 14 und 15 bis 99 Jahre. Nur in der Fassung ab 15 wird gekämpft, mit Comicfiguren und ohne Blut. Wer verliert, wacht am nächsten Morgen wieder auf. Im Menü lassen sich die Kämpfe abschalten. Eine Alterskontrolle gibt es nicht. Am besten wählen Eltern und Kind die Fassung zusammen aus. Ganz ohne Kämpfe gibt es das Spiel auf der Kinderseite kids.bitucation.com.' : 'Es gibt zwei Fassungen: 6 bis 9 und 10 bis 14 Jahre. Kämpfe kommen nicht vor.'), el('p', {}, 'Keine Werbung, keine Käufe, kein Chat, keine anderen Spieler. Es wird nichts ins Internet übertragen. Der Spielstand liegt nur im Browser dieses Geräts und lässt sich auf dem Startbildschirm löschen. Manche Browser räumen solche Daten weg, wenn man die Seite länger nicht besucht. Deshalb lässt sich jeder Spielstand dort auch als Datei sichern und später wieder laden, auch auf einem anderen Gerät.'), el('p', {}, 'Wer noch nicht gut liest, lässt sich alles vorlesen. Die Stimmen sind mit dem Computer erzeugt, kein Mensch hat diese Sätze gesprochen. Töne, Musik und Vorlesen lassen sich im Menü einzeln abschalten.'), el('p', {}, 'Eine Welt dauert geschätzt eine halbe bis eine ganze Stunde, mit Umwegen auch länger. Man kann jederzeit unterbrechen und später weiterspielen. Im freien Spiel gibt es keine Geschichte. Dort sammeln, bauen und handeln alle, wie sie wollen. Wer mag, hilft den Leuten bei kleinen Aufgaben.'), el('p.w-leise', { html: 'Lernspiel mit vereinfachten Modellen, keine Anlageberatung. Stand: Januar 2027.<br><a href="https://bitucation.com/kiducation/" target="_blank" rel="noopener noreferrer">Mehr über KidUcation</a> · <a href="https://bitucation.com/impressum/" target="_blank" rel="noopener noreferrer">Impressum</a> · <a href="https://bitucation.com/datenschutz/" target="_blank" rel="noopener noreferrer">Datenschutz</a>' })]);
}

function start() {
  var w = document.getElementById('welt'); bild = document.getElementById('bild'); w.removeChild(document.getElementById('lade')); hudBauen(); ui.start = el('div.w-start'); w.insertBefore(ui.start, ui.fenster); 
  spielNeu(); if (!zeichnerStart(bild)) { leer(w); w.appendChild(el('div.w-geht-nicht', {}, [el('h1', {}, 'Oje!'), el('p', {}, 'Dieses Gerät kann leider keine 3D-Welt zeichnen. Probiere es mit einem anderen Browser oder Gerät.')])); return; }
  bild.addEventListener('webglcontextlost', function (e) { e.preventDefault(); }); bild.addEventListener('webglcontextrestored', function () { zeichnerStart(bild); schnittStand = ''; netzMerken(0, W - 1, 0, T - 1); });
  leuteBauen(); weltLicht(); eingabeStart(); startZeigen(); window.addEventListener('pagehide', function () { if (spiel.an) { speichern(); } }); document.addEventListener('visibilitychange', function () { if (document.hidden && spiel.an) { speichern(); } if (!document.hidden) { tonWecken(); } else if (ak && ak.state === 'running') { ak.suspend(); } });
  ['pointerup', 'touchend', 'keydown'].forEach(function (was) { window.addEventListener(was, function () { if (laut || musikWunsch || liest || spiel.vorlesen) { tonWecken(); } }, true); }); stimmenliste();
  if (!window.__stumm) { window.requestAnimationFrame(schleife); }
}
start();
