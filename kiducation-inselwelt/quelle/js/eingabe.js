/* ---------- Finger, Maus und Tasten ---------- */
var finger = false, druck = null, tasten = {}, zwei = null, mausOrt = null;
var HALTEN = 0.34, WEIT = 14;
function stelle(e) { var r = bild.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
function runter(p, knopfNr) {
  ton('an'); if (karteAn) { karteUm(); return; } if (spielSteht()) { return; }
  if (knopfNr === 2) { tippen(p[0], p[1]); return; } druck = { x: p[0], y: p[1], sx: p[0], sy: p[1], t: 0, art: '' };
}
function zieh(p) { if (!druck) { return; } druck.x = p[0]; druck.y = p[1]; if (!druck.art && Math.abs(p[0] - druck.sx) + Math.abs(p[1] - druck.sy) > WEIT) { druck.art = 'lauf'; } }
function hoch() { var d = druck; druck = null; laufRichtung = null; ringZeigen(0); if (d && !d.art && !spielSteht()) { tippen(d.x, d.y); } }
function eingabeStart() {
  bild.addEventListener('mousedown', function (e) { finger = false; e.preventDefault(); bild.focus({ preventScroll: true }); runter(stelle(e), e.button); });
  window.addEventListener('mousemove', function (e) { mausOrt = e.target === bild ? stelle(e) : null; zieh(stelle(e)); }); window.addEventListener('mouseup', hoch); bild.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  bild.addEventListener('touchstart', function (e) {
    finger = true; e.preventDefault(); if (e.touches.length === 2) { druck = null; laufRichtung = null; ringZeigen(0); zwei = { a: abst(e), w: kamera.zielWeit, r: winkel(e) }; return; } if (e.touches.length === 1) { runter(stelle(e.touches[0]), 0); }
  }, { passive: false });
  bild.addEventListener('touchmove', function (e) { e.preventDefault(); if (zwei && e.touches.length === 2) { zweiFinger(e); return; } if (e.touches.length === 1) { zieh(stelle(e.touches[0])); } }, { passive: false });
  bild.addEventListener('touchend', function (e) { e.preventDefault(); if (e.touches.length < 2) { zwei = null; } if (!e.touches.length) { hoch(); } }, { passive: false });
  bild.addEventListener('touchcancel', function () { druck = null; zwei = null; laufRichtung = null; ringZeigen(0); });
  bild.addEventListener('wheel', function (e) { e.preventDefault(); if (karteAn) { karteUm(); return; } zoomen(kamera.zielWeit * (e.deltaY > 0 ? 1.1 : 0.91)); }, { passive: false });
  ui.leiste.addEventListener('wheel', function (e) { ui.leiste.scrollLeft += e.deltaY + e.deltaX; e.preventDefault(); }, { passive: false });
  window.addEventListener('keydown', function (e) { if (tasteRunter(e)) { e.preventDefault(); } }); window.addEventListener('keyup', function (e) { delete tasten[e.keyCode]; tastenLauf(); });
  window.addEventListener('blur', function () { tasten = {}; laufRichtung = null; druck = null; });
}
/* Zwei Finger: auseinanderziehen holt heran, drehen dreht die Ansicht um eine Vierteldrehung */
function winkel(e) { var a = e.touches[0], b = e.touches[1]; return Math.atan2(b.clientY - a.clientY, b.clientX - a.clientX); }
function zweiFinger(e) {
  var d = winkel(e) - zwei.r; d = Math.atan2(Math.sin(d), Math.cos(d));
  if (Math.abs(d) > 0.55 && !karteAn && !spielSteht()) { kameraDrehen(d > 0 ? 1 : -1); ton('tipp'); zwei = { a: abst(e), w: kamera.zielWeit, r: winkel(e) }; return; }
  zoomen(zwei.w * zwei.a / Math.max(20, abst(e)));
}
function abst(e) { var a = e.touches[0], b = e.touches[1]; return Math.sqrt(Math.pow(a.clientX - b.clientX, 2) + Math.pow(a.clientY - b.clientY, 2)); }
function zoomen(w) { kamera.zielWeit = klemme(w, 13, 44); }
var LAUFTASTEN = { 37: [-1, 0], 65: [-1, 0], 38: [0, -1], 87: [0, -1], 39: [1, 0], 68: [1, 0], 40: [0, 1], 83: [0, 1] };
function tasteRunter(e) {
  var k = e.keyCode, f, tippt = /^(INPUT|TEXTAREA)$/.test(e.target.tagName || ''); if (e.ctrlKey || e.metaKey || e.altKey || tippt || !spiel.an) { return false; } finger = false;
  if (k === 27) { if (karteAn) { karteUm(); } else if (fensterOffen && !fensterOffen.fest) { fensterZu(); } else if (redeOffen) { if (redeOffen.antworten.length === 1) { redeOffen.antworten[0][1](); } } else if (gewaehlt) { waehle(null); } else { menueZeigen(); } return true; }
  if (karteAn) { if (k === 77 || k === 32 || k === 13) { karteUm(); return true; } return false; }
  if (spielSteht()) { /* Im Gespräch wählen Pfeile und Zahlen die Antwort */
    f = redeOffen ? Array.prototype.slice.call(ui.rede.querySelectorAll('.w-antworten button')) : []; if (redeOffen && k >= 49 && k < 49 + f.length && !e.repeat) { f[k - 49].click(); return true; }
    if (redeOffen && f.length > 1 && (k === 40 || k === 39 || k === 38 || k === 37)) { f[(f.indexOf(document.activeElement) + (k > 38 ? 1 : f.length - 1)) % f.length].focus(); return true; } return false;
  }
  if (LAUFTASTEN[k]) { tasten[k] = 1; tastenLauf(); return true; }
  if (document.activeElement && document.activeElement !== bild && document.activeElement !== document.body && (k === 32 || k === 13)) { return false; }
  if (k === 32 || k === 13 || k === 69) { if (!e.repeat || !arbeit) { vorneTun(); } return true; } if (k === 88 || k === 46 || k === 8) { vorneWeg(); return true; }
  if (k === 82 || k === 73) { rucksackZeigen('rucksack'); return true; } if (k === 66) { rucksackZeigen('werkstatt'); return true; } if (k === 77) { karteUm(); return true; } if (k === 81) { kameraDrehen(1); return true; }
  if (k >= 48 && k <= 57) { f = endlos() ? freiListe() : leiste.filter(function (id) { return habe(id); }); if (k === 48) { waehle(null); } else if (f[k - 49]) { waehle(f[k - 49]); } return true; }
  if (k === 187 || k === 107) { zoomen(kamera.zielWeit * 0.88); return true; } if (k === 189 || k === 109) { zoomen(kamera.zielWeit * 1.13); return true; } return false;
}
function tastenLauf() { var x = 0, z = 0, k; for (k in tasten) { x += LAUFTASTEN[k][0]; z += LAUFTASTEN[k][1]; } x = klemme(x, -1, 1); z = klemme(z, -1, 1); laufRichtung = (x || z) && !spielSteht() ? gedreht(x, z) : null; }
/* Finger oder Maus gedrückt: ziehen heißt laufen, still halten heißt abbauen */
function druckTick(dt) {
  var p, w, a, b, h; if (!druck) { return; } if (spielSteht()) { druck = null; laufRichtung = null; ringZeigen(0); return; } druck.t += dt;
  if (!druck.art && druck.t > HALTEN) { b = blockTreffer(strahl(druck.x, druck.y)); h = b ? hindernis(b.x, b.y, b.z) : 'nichts'; druck.art = b && b.d.mit && h !== 'gehoert' && h !== 'nichts' && !(WERKZEUG[h] && b.seite[1]) && h !== 'fest' && Math.max(Math.abs(b.x - ich.x), Math.abs(b.z - ich.z)) <= 5 ? 'abbau' : 'lauf'; }
  if (druck.art === 'lauf') { p = aufSchirm(ich.px, ich.py + 0.6, ich.pz); a = druck.x - p[0]; b = druck.y - p[1]; if (Math.sqrt(a * a + b * b) < 26) { laufRichtung = null; return; } w = Math.round(Math.atan2(b * 1.25, a) / (Math.PI / 4)); laufRichtung = gedreht(Math.round(Math.cos(w * Math.PI / 4)), Math.round(Math.sin(w * Math.PI / 4))); }
  if (druck.art === 'abbau') { if (arbeit) { druck.pause = 0.2; ringZeigen(klemme(arbeit.t / arbeit.dauer, 0, 1)); return; } if (druck.pause > 0) { druck.pause -= dt; return; } ringZeigen(0.02); if (ich.t < 1) { return; } b = blockTreffer(strahl(druck.x, druck.y)); if (b && Math.max(Math.abs(b.x - ich.x), Math.abs(b.z - ich.z)) <= 5 && !hindernis(b.x, b.y, b.z)) { abbauen(b.x, b.y, b.z); } else if (b && WERKZEUG[hindernis(b.x, b.y, b.z)]) { abbauen(b.x, b.y, b.z); druck.art = 'aus'; ringZeigen(0); } }
}
function ringZeigen(a) { var s = ui.ring.style; if (!a || !druck) { s.display = 'none'; return; } s.display = 'block'; s.left = druck.x + 'px'; s.top = druck.y + 'px'; s.background = 'conic-gradient(#ED7807 ' + Math.round(a * 360) + 'deg, rgba(255,251,243,.75) 0)'; }

/* Kinder tippen auf die orange Nadel und auf den Pfeil am Rand. Beides heißt: Geh zum Ziel und tu dort, was zu tun ist */
function nadelGetroffen(px, py) {
  var z, o, p; if (gewaehlt || karteAn || spielSteht()) { return false; } if (pfeilOrt && Math.abs(px - pfeilOrt[0]) < 34 && Math.abs(py - pfeilOrt[1]) < 34) { return true; }
  if (!tafeln.ziel || !tafeln.ziel.an) { return false; } z = zielJetzt(); o = z && z.wo ? zielOrt(z.wo) : null; if (!o) { return false; } p = aufSchirm(o[0], o[1], o[2]); return Math.abs(px - p[0]) < 27 && py > p[1] - (tafeln.ziel.hoch ? 78 : 58) && py < p[1] + 4;
}
function zumZiel() {
  var z = zielJetzt(), o = z && z.wo, l, x, y, w, i, d; if (!o) { return; } if (typeof o === 'string') { l = leuteFinden(o); if (l) { ansprechen(l); } return; }
  x = Math.floor(o[0]); w = Math.floor(o[2]); for (i = 0; i < 3; i++) { y = Math.floor(o[1]) + [0, 1, -1][i]; d = info(x, y, w); if (d.nimm || d.ernte || d.tun || d.id === 'fund' || d.id === 'geroell' || d.id === 'schatz' || echterBaum(x, y, w)) { tippeAuf({ x: x, y: y, z: w, d: d, seite: [0, 0, 0] }); return; } }
  function da(a, b, c) { return Math.max(Math.abs(a - x), Math.abs(c - w)) <= 1 && Math.abs(b - o[1]) < 3; } if (da(ich.x, ich.y, ich.z)) { zwickFragen(); return; } /* schon da: Dann erklärt Zwick, was hier zu tun ist */
  zielFleck = { x: x, z: w, t: 0.5 }; geheNach(da, x, w, null);
}
function tippen(px, py) {
  if (nadelGetroffen(px, py) && !gegnerNah(3)) { zumZiel(); return; }
  var s = strahl(px, py), b = blockTreffer(s), w = wesenTreffer(s), t, q, r;
  if (wesenVorn(w, b)) { ansprechen(w.wer); return; }
  if (bootDa() && !gewaehlt) { q = INSEL().boot; r = trifftKasten(s, q[0] - 0.8, q[1], q[2] - 1.5, q[0] + 0.8, q[1] + 3.6, q[2] + 1.7); if (r >= 0 && (!b || r < b.t + 0.3)) { zumBoot(); return; } }
  if (b && b.d.wasser && habe('angel') && !gewaehlt && wasserTiefe(b.x, b.z) > 1 && abstand(b.x, b.z) < 5 && angelOrt()) { if (angel) { if (angel.phase === 'biss') { angelZiehen(); } } else { schauZu(ich, b.x + 0.5, b.z + 0.5); angelStart(); } return; }
  if (!b) { t = (MEER - s.y) / s.dy; laufeZu(Math.floor(s.x + s.dx * t), Math.floor(s.z + s.dz * t)); return; } tippeAuf(b);
}
function tippeAuf(b) {
  var d = b.d, t, q, w, x, y, z, r; if (!gewaehlt && b.y > raketenHoehe() - 1 && anRakete(b.x, b.z)) { zurRakete(); return; }
  if (gewaehlt && !d.tun) { setzeAn(b); return; }
  if (d.nimm) { geheZu(b.x, b.y, b.z, 1, function () { if (info(b.x, b.y, b.z).nimm) { aufheben(b.x, b.y, b.z); } }, d.haengt ? 14 : 0); return; }
  /* Kinder zielen nicht genau: Ein Tipp auf die Blätter daneben pflückt den nächsten Apfel in der Nähe */
  if (d.blatt && !d.ernte) { t = null; w = 9; for (q = 0; q < 125; q++) { x = b.x + q % 5 - 2; y = b.y + Math.floor(q / 5) % 5 - 2; z = b.z + Math.floor(q / 25) - 2; if (info(x, y, z).ernte === 'apfel') { r = Math.abs(x - b.x) + Math.abs(y - b.y) + Math.abs(z - b.z); if (r < w) { w = r; t = [x, y, z]; } } } if (t) { b = { x: t[0], y: t[1], z: t[2] }; d = info(t[0], t[1], t[2]); } }
  if (d.ernte) { geheZu(b.x, b.y, b.z, 2, function () { ernten(b.x, b.y, b.z); }, 14); return; }
  if (echterBaum(b.x, b.y, b.z)) { geheZu(b.x, b.y, b.z, 2, function () { faellen(b.x, b.y, b.z); }, 14); return; }
  if (d.id === 'schatz') { geheZu(b.x, b.y, b.z, 1, function () { schauZu(ich, b.x + 0.5, b.z + 0.5); abbauen(b.x, b.y, b.z); }); return; } /* das rote Kreuz */
  if (d.tun) { geheZu(b.x, b.y, b.z, d.tun === 'bett' ? 2 : 1, function () { schauZu(ich, b.x + 0.5, b.z + 0.5); benutze(b.x, b.y, b.z); }); return; }
  if (d.dreht && !d.tun && !gewaehlt && darfDrehen(b.x, b.y, b.z)) { geheZu(b.x, b.y, b.z, 2, function () { moebelDrehen(b.x, b.y, b.z); }); return; }
  if (d.mit === 'hacke' && (!b.seite[1] || b.y >= ich.y) && (habe('hacke') || d.id === 'geroell' || d.id === 'fund') && !endlos() && !gehoertAnderen(b.x, b.z, d)) { geheZu(b.x, b.y, b.z, 1, function () { abbauen(b.x, b.y, b.z); }); return; }
  laufeZu(b.x + (b.seite[1] ? 0 : b.seite[0]), b.z + (b.seite[1] ? 0 : b.seite[2]));
}
function gehoertAnderen(x, z, d) { return gehoert(x, z) && d.id !== 'geroell' && d.id !== 'fund'; }
function laufeZu(x, z) { zielFleck = { x: x, z: z, t: 0.5 }; geheNach(function (a, b, c) { return a === x && c === z; }, x, z, null); if (!spiel.daten.laufhilfe && ++laufversuche > 3) { spiel.daten.laufhilfe = 1; } }
var zielFleck = null, laufversuche = 0;
/* Den gewählten Block an die getroffene Seite setzen */
function setzeAn(b) {
  var x = b.x + b.seite[0], y = b.y + b.seite[1], z = b.z + b.seite[2], id = gewaehlt; if ((ersetzbar(b.x, b.y, b.z) || liegtHerum(b.d)) && !b.d.wasser) { x = b.x; y = b.y; z = b.z; } if (b.d.wasser) { x = b.x; y = b.y; z = b.z; }
  if (Math.max(Math.abs(x - ich.x), Math.abs(z - ich.z)) > 6) { geheZu(x, y, z, 5, function () { hinsetzen(x, y, z, id); }); return; }
  /* Wer im Laufen tippt, macht den Schritt noch zu Ende. Dann steht der Block */
  if (ich.t < 1) { ich.weg = []; vorhaben = { dann: function () { hinsetzen(x, y, z, id); } }; return; } hinsetzen(x, y, z, id);
}

/* Mit der Maus: Was liegt unter dem Zeiger und was passiert, wenn ich klicke? */
function blickText() {
  var s, b, w, d; if (finger || !mausOrt || spielSteht() || druck) { return ''; } if (nadelGetroffen(mausOrt[0], mausOrt[1])) { return 'Hier geht es weiter'; } s = strahl(mausOrt[0], mausOrt[1]); b = blockTreffer(s); w = wesenTreffer(s);
  if (wesenVorn(w, b)) { return w.wer.art && GEGNER[w.wer.art] ? GEGNER[w.wer.art].getarnt && !w.wer.wach ? 'Überraschungskiste: öffnen' : w.wer.wer.name + ': angreifen' : w.wer.tier === 'schaf' ? 'Schaf' : w.wer === zwick ? 'Zwick: um Rat fragen' : w.wer === plapper ? 'Plapper: ansprechen' : w.wer.wer.name + ': reden'; } if (!b || gewaehlt) { return ''; } d = b.d;
  if (d.nimm) { return d.id === 'flasche' ? 'Flaschenpost: öffnen' : d.name + ': aufheben'; } if (d.ernte) { return d.name + ': pflücken'; }
  if (echterBaum(b.x, b.y, b.z)) { return gehoert(b.x, b.z) && !endlos() ? d.name + ' von ' + BESITZER[gehoert(b.x, b.z)] : d.name + (habe('axt') || endlos() ? ': fällen' : ': dafür brauchst du eine Axt'); } if (d.id === 'fund' || d.id === 'geroell') { return d.name + (habe('hacke') ? '' : ' Dafür brauchst du eine Spitzhacke.'); } if (d.tun && TUNNAME[d.tun]) { return d.name; } if (d.dreht && darfDrehen(b.x, b.y, b.z)) { return d.name + ': drehen'; } if (d.kaesten && d.name) { return d.name; } return '';
}
var blickZeit = 0, blickAlt = '';
function blickTick(dt) { var t, s = ui.blick.style; blickZeit += dt; if (blickZeit > 0.08) { blickZeit = 0; t = blickText(); if (t !== blickAlt) { blickAlt = t; ui.blick.textContent = t; s.display = t ? 'block' : 'none'; bild.style.cursor = t ? 'pointer' : 'default'; } } if (blickAlt && mausOrt) { s.transform = 'translate(' + Math.min(mausOrt[0] + 16, bild.clientWidth - 230) + 'px,' + (mausOrt[1] + 20) + 'px)'; } }

/* Was ist direkt vor dem Kind? Für die Leertaste und den Knopf unten rechts */
function vorne() { var a = Math.round(ich.zielDreh / (Math.PI / 4)); return [Math.round(Math.sin(a * Math.PI / 4)), Math.round(Math.cos(a * Math.PI / 4))]; }
function vorneWas() {
  if (gegner.length && (q = naechsterGegner(3.2))) { b = q; return { text: GEGNER[b.art].getarnt && !b.wach ? 'Öffnen' : 'Angreifen', bild: GEGNER[b.art].getarnt && !b.wach ? 'kiste' : waffe()[0] || 'hand', tun: function () { angreifen(angriff && gegner.indexOf(angriff.ziel) >= 0 && reicht(angriff.ziel) ? angriff.ziel : b); } }; }
  if (moebelNeu()) { return { text: 'Drehen', bild: 'dreh', tun: function () { var m = moebelNeu(); if (m) { moebelDrehen(m.x, m.y, m.z); } } }; }
  if (ich.reitet && abstieg()) { return { text: 'Absteigen', bild: 'schildkroete', tun: absteigen }; } /* Pflücken und reden geht auch vom Panzer aus: einfach antippen */
  var best = null, d = 9, v = vorne(), i, x, y, z, b, q, r, s = jetzt(); if (angel) { return angelKnopf(); } if (planAn() && planNah() && planOffen().length) { return { text: 'Nach Plan bauen', bild: 'bauplan', tun: planBauen }; } if (s && s.knopf && (r = s.knopf())) { return r; } leute.forEach(function (l) { q = Math.max(Math.abs(l.px - ich.px), Math.abs(l.pz - ich.pz)); if (q < 2.1 && Math.abs(l.py - ich.py) < 2 && q < d) { d = q; best = l; } }); if (amBoot() && !best) { return { text: 'Einsteigen', bild: 'boot', tun: bootFragen }; } if (amRakete() && !best && !gewaehlt) { return { text: 'Einsteigen', bild: 'rakete', tun: raketeFragen }; } if (best) { r = best; return { text: 'Reden', bild: 'sprechblase', tun: function () { ansprechen(r); } }; }
  if (tilda && !ich.reitet && darfReiten() && !gewaehlt && abstand(tilda.x, tilda.z) < 3 && Math.abs(tilda.y - ich.y) < 3) { return { text: 'Aufsteigen', bild: 'schildkroete', tun: aufsteigen }; }
  for (i = 0; i < 6; i++) { x = ich.x + (i < 3 ? v[0] : 0); z = ich.z + (i < 3 ? v[1] : 0); y = ich.y + [0, 1, -1, 0, 1, -1][i]; b = info(x, y, z); if ((i === 5 || (i === 2 && !b.nimm)) && b.id !== 'schatz') { continue; } r = dranTun(x, y, z, b); if (r) { return r; } }
  if (!endlos() || !gewaehlt) { for (y = 0; y < 6; y++) { for (i = 0; i < 25; i++) { x = ich.x + (i % 5) - 2; z = ich.z + Math.floor(i / 5) - 2; b = info(x, ich.y + y, z); if (b.ernte || b.nimm && Math.abs(x - ich.x) < 2 && Math.abs(z - ich.z) < 2 && y < 1) { return dranTun(x, ich.y + y, z, b); } } } }
  if (!gewaehlt && !ich.reitet && habe('angel') && angelOrt()) { return { text: 'Angeln', bild: 'angel', tun: angelStart }; }
  if (gewaehlt) { x = ich.x + v[0]; z = ich.z + v[1]; for (y = ich.y - 1; y < ich.y + 3; y++) { if (ersetzbar(x, y, z) && istFest(x, y - 1, z)) { q = y; return { text: 'Bauen', bild: gewaehlt, tun: function () { hinsetzen(x, q, z, gewaehlt); } }; } } }
  return null;
}
function dranTun(x, y, z, b) {
  if (b.nimm) { return { text: 'Nehmen', bild: b.id === 'flasche' ? 'zettel' : b.nimm[0], tun: function () { aufheben(x, y, z); } }; } if (b.ernte) { return { text: 'Pflücken', bild: b.ernte, tun: function () { ernten(x, y, z); } }; } if (echterBaum(x, y, z)) { return { text: 'Fällen', bild: 'axt', tun: function () { faellen(x, y, z); } }; }
  if (b.id === 'schatz') { return { text: 'Graben', bild: 'schaufel', tun: function () { abbauen(x, y, z); } }; }
  if (b.tun && TUNNAME[b.tun]) { return { text: TUNNAME[b.tun][0], bild: TUNNAME[b.tun][1], tun: function () { benutze(x, y, z); } }; }
  if (b.dreht && !gewaehlt && darfDrehen(x, y, z)) { return { text: 'Drehen', bild: 'dreh', tun: function () { moebelDrehen(x, y, z); } }; }
  if (b.mit === 'hacke' && (habe('hacke') || b.id === 'geroell' || b.id === 'fund') && !gehoertAnderen(x, z, b)) { return { text: 'Hacken', bild: 'hacke', tun: function () { abbauen(x, y, z); } }; } return null;
}
var TUNNAME = { bett: ['Schlafen', 'bett'], werkbank: ['Werkbank', 'werkbank'], truhe: ['Öffnen', 'kiste'], sockel: ['Ausstellen', 'fragekiste'], buch: ['Lesen', 'buch'], tafel: ['Lesen', 'zettel'], glocke: ['Läuten', 'stern'], schild: ['Lesen', 'zettel'], theke: ['Saft verkaufen', 'becher'], ware: ['Ansehen', 'lupe'], presse: ['Drucken', 'taler'], beet: ['Pflanzen', 'samen'], wechsel: ['Wechseln', 'perle'], bank: ['Zur Bank', 'sparbuch'], tresor: ['Ansehen', 'tresor'], hebel: ['Hebel', 'hebel'], station: ['Arbeiten', 'schere'], mast: ['Verbinden', 'funkturm'], zahl: ['Hämmern', 'hacke'], wort: ['Nehmen', 'zettel'], pult: ['Ansehen', 'zahnrad'], limo: ['Limo', 'limo'] };
function vorneTun() { var v; if (angel && angel.phase === 'biss') { angelZiehen(); return; } if (arbeit || ich.t < 1 || spielSteht() || sperre > 0) { return; } v = vorneWas(); if (v) { ich.weg = null; vorhaben = null; v.tun(); } }
function vorneWeg() { var v = vorne(), i, x, y, z, d; if (arbeit || ich.t < 1 || spielSteht()) { return; } for (i = 0; i < 4; i++) { x = ich.x + v[0]; z = ich.z + v[1]; y = ich.y + [1, 0, -1, 2][i]; d = info(x, y, z); if (d.mit) { abbauen(x, y, z); return; } } }
