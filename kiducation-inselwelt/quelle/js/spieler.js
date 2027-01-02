/* ---------- Das Kind auf der Insel ---------- */
var spiel = { tag: 1, uhr: 8, stufe: 'k', frei: false, an: false, pause: false, vorlesen: false, kapitel: 0, schritt: 0, daten: {}, schritte: 0, tausche: 0, kaeufe: 0, gesetzt: 0, wuchs: [], nachwuchs: [], gelernt: [] };
var ich = laeufer(15, 51, { y: 11 }), aussehen = { haut: '#E3A983', haar: '#5B3420', kleid: '#FFC93C', rand: '#D99A00', art: 'kurz', hose: '#2C6FA8', kappe: '#D9534F' };
var TEMPO = 5.2, vorhaben = null, laufRichtung = null, sperre = 0, flott = 0, amRand = 0, arbeit = null, tuerListe = [];
function gross() { return spiel.stufe !== 'k'; } /* ab 10 Jahren. Die Fassung 15 bis 99 (stufe e) baut darauf auf, siehe kampf.js */
/* Freies Spiel: 1 heißt, alle Blöcke sind unbegrenzt da. 2 heißt, man sammelt alles selbst. Alte Spielstände haben hier true */
function endlos() { return !!spiel.frei && spiel.frei !== 2; }

/* Türen stehen als Block in der Welt, gezeichnet werden sie beweglich */
function tuerenSuchen() { var p, x, y, z, q; tuerListe = []; for (p = 0; p < welt.length; p++) { if (welt[p] === B.tuer) { q = p % LAGE; x = q % W; z = (q - x) / W; y = (p - q) / LAGE; tuerListe.push({ x: x, y: y, z: z, auf: 0, farbe: TUERFARBE[p] || '#A66F3E', quer: istFest(x - 1, y, z) || istFest(x + 1, y, z) || !(istFest(x, y, z - 1) || istFest(x, y, z + 1)) }); } } }

function tempo() { var g = gewicht(); return TEMPO * (g > TRAGEN * 2 ? 0.28 : g > TRAGEN ? 0.5 : 1) * (flott > 0 ? 1.7 : 1); }
/* Tastenrichtung nach Kamera drehen: oben ist immer vom Kind weg */
function gedreht(dx, dz) { var k = Math.round(kamera.zielDreh / (Math.PI / 2)) & 3, i, t; for (i = 0; i < k; i++) { t = dx; dx = dz; dz = -t; } return [dx, dz]; }
/* sonst: läuft, wenn man nicht hinkommt, am nächsten Punkt */
function geheNach(fertig, zx, zz, dann, sonst) { schwimmt = !!ich.reitet; var r = geheNach2(fertig, zx, zz, dann, sonst); schwimmt = false; return r; }
function geheNach2(fertig, zx, zz, dann, sonst) {
  var w = wegSuchen(ich.x, ich.y, ich.z, zx, zz, fertig), t; vorhaben = null; if (!w) { return false; }
  if (!w.da) { t = wegSuchen(ich.x, ich.y, ich.z, zx, zz, fertig, 0, SPRUNG); if (t) { if (t.da) { w = t; } else { w.eng = t.eng; } } }
  if (w.da) { ich.weg = w.weg; vorhaben = { dann: dann, neu: function () { geheNach(fertig, zx, zz, dann, sonst); } }; return true; }
  if (w.eng) { ich.weg = null; melde('Kommst du hier nicht weg? Im Menü hilft dir „Ich stecke fest!“.', 'krebs'); return false; }
  if (w.weg.length) { ich.weg = w.weg; if (sonst) { vorhaben = { dann: sonst }; } } else if (sonst) { sonst(); }
  return false;
}
function nichtHin() { ton('nein'); melde('Da kommst du noch nicht hin. Bau dir einen Weg!', 'bretter'); }
function abstand(x, z) { return Math.max(Math.abs(x - ich.x), Math.abs(z - ich.z)); }
/* Hingehen, bis man rankommt, dann handeln. hoch: so weit reicht das Kind nach oben */
function geheZu(x, y, z, weit, dann, hoch) {
  function nah(a, b, c) { var h = y - b; return Math.max(Math.abs(a - x), Math.abs(c - z)) <= weit && h < (hoch || 6) && h > -4 && !(a === x && c === z && weit > 0 && h >= 0 && h < 2 && istFest(x, y, z)); }
  if (nah(ich.x, ich.y, ich.z)) { ich.weg = null; vorhaben = null; dann(); return true; }
  return geheNach(nah, x, z, dann, nichtHin);
}
function spielerTick(dt) {
  var r, p, v, b;
  if (flott > 0) { flott -= dt; } if (sperre > 0) { sperre -= dt; }
  bewege(ich, dt); if (imAll) { auffangen(); }
  if (arbeit) { arbeit.t += dt; ich.schlag = klemme(arbeit.t / arbeit.dauer, 0, 1); ich.tut = arbeit.tut; if (!arbeit.traf && arbeit.t >= arbeit.dauer * 0.55) { arbeit.traf = true; arbeit.treffer(); } if (arbeit && arbeit.t >= arbeit.dauer) { b = arbeit; arbeit = null; ich.tut = ''; if (b.danach) { b.danach(); } } return; }
  if (ich.t < 1) { return; } if (fallen(ich)) { if (vorhaben) { ich.weg = []; vorhaben = { dann: vorhaben.neu || vorhaben.dann }; } return; } /* Nach dem Fall sucht es sich einen neuen Weg */
  if (spielSteht() || sperre > 0) { ich.lauf = Math.max(0, ich.lauf - dt * 6); return; }
  if (laufRichtung) {
    ich.weg = null; vorhaben = null; r = laufRichtung;
    if (gehe(r[0], r[1]) || (r[0] && r[1] && (gehe(r[0], 0) || gehe(0, r[1])))) { amRand = 0; return; }
    /* Wer an einer Kante weiter drückt, springt hinunter. Nur dagegenlaufen reicht nicht */
    amRand += dt; if (amRand > 0.6) { amRand = 0; if (gehe(r[0], 0, SPRUNG) || gehe(0, r[1], SPRUNG)) { return; } }
    ich.lauf = Math.max(0, ich.lauf - dt * 6); return;
  }
  if (ich.weg && ich.weg.length) {
    p = ich.weg.shift(); if (!gehe(p[0] - ich.x, p[2] - ich.z, SPRUNG)) { v = vorhaben; ich.weg = null; vorhaben = null; if (v && v.neu && !v.schon) { v.neu(); if (vorhaben) { vorhaben.schon = 1; } } }
    return;
  }
  ich.lauf = Math.max(0, ich.lauf - dt * 6);
  if (ich.weg) { ich.weg = null; if (vorhaben) { v = vorhaben; vorhaben = null; if (v.dann) { v.dann(); } } }
}
function gehe(dx, dz, tief) {
  if (!dx && !dz) { return false; } schwimmt = !!ich.reitet; tief = schritt(ich, dx, dz, tempo(), tief); schwimmt = false; if (!tief) { return false; }
  spiel.schritte++; spiel.wegschritte = (spiel.wegschritte || 0) + 1; if (hol(ich.x, ich.y, ich.z) === B.wasser) { ton('platsch'); funken(ich.x + 0.5, ich.y + 0.8, ich.z + 0.5, '#DFF6F8', 5, 1.6); } else if (spiel.schritte % 2) { ton('schritt'); }
  /* Was herumliegt, nimmt man im Vorbeigehen mit. Nur das eigene Bündel nicht: Das hat man ja gerade erst weggelegt */
  if (BLOCK[hol(ich.x, ich.y, ich.z)].nimm && hol(ich.x, ich.y, ich.z) !== B.buendel) { aufheben(ich.x, ich.y, ich.z); }
  return true;
}
function arbeite(tut, dauer, treffer, danach) { arbeit = { t: 0, dauer: dauer, tut: tut, treffer: treffer, danach: danach }; }
var WERKZEUG = { axt: 'eine Axt', hacke: 'eine Spitzhacke', schaufel: 'eine Schaufel' };

/* ---------- Etwas mit der Welt tun ---------- */
function gehoert(x, z) { return drin(x, 0, z) ? geschuetzt[x + z * W] : 0; }
function darfHier(x, y, z, laut) {
  var n = gehoert(x, z); if (endlos() || !n) { return true; }
  if (laut) { melde(laut === 'baum' ? 'Dieser Baum gehört ' + BESITZER[n] + '. Fäll lieber einen anderen!' : BESITZER[n] === 'Dorf' ? 'Das gehört allen im Dorf. Bau lieber woanders!' : 'Das gehört ' + BESITZER[n] + '. Bau lieber woanders!', 'haus'); ton('nein'); } return false;
}
function aufheben(x, y, z) {
  var d = info(x, y, z), n; if (!d.nimm) { return false; }
  if (d.id === 'buendel') { buendelNehmen(x, y, z); return true; } if (d.id === 'geldbeutel') { setze(x, y, z, 0); beutelHolen(); return true; } if (d.id === 'flasche') { setze(x, y, z, 0); ton('fund'); flascheOeffnen(); return true; } if (d.id === 'spur') { setze(x, y, z, 0); ton('nimm'); funken(x + 0.5, y + 0.2, z + 0.5, '#8B6FC0', 6, 1.2); passiert('spur', 'spur', 1, x, y, z); return true; }
  if (jetzt() && jetzt().beeternte && beetNr(x, z) >= 0 && y === GRUND + 1) { beetErnten(beetNr(x, z)); return true; }
  n = d.nimm; setze(x, y, z, 0); nimmAuf(n[0], n[1]); plus(n[0], n[1]); ton(n[0] === 'muschel' ? 'muschel' : 'nimm');
  if (n[0] === 'muschel') { spiel.daten.strandmuscheln = (spiel.daten.strandmuscheln || 0) + 1; geldRein(1); }
  merkeWuchs(x, y, z, d);
  passiert('nimmt', n[0], n[1]); return true;
}
function ernten(x, y, z) {
  var d = info(x, y, z), was = d.ernte, n = was === 'palmblatt' || was === 'beeren' ? 3 : 2; if (!was) { return; }
  schauZu(ich, x + 0.5, z + 0.5);
  arbeite(y > ich.y + 1 ? 'pflueckt' : 'baut', 0.34, function () {
    if (info(x, y, z).ernte !== was) { return; }
    if (was === 'apfel' || was === 'orange') { setze(x, y, z, B.laub); spiel.nachwuchs.push([x, y, z, d.nr]); } else if (was === 'beeren') { setze(x, y, z, B.laub); spiel.nachwuchs.push([x, y, z, d.nr]); }
    funken(x + 0.5, y + 0.4, z + 0.8, was === 'apfel' ? '#DB3F2C' : was === 'orange' ? '#F58A1F' : was === 'beeren' ? '#7A4FB5' : '#74C257', 6, 1.4); nimmAuf(was, n); plus(was, n); ton('nimm'); passiert('nimmt', was, n);
  });
}
/* Ein echter Baum hat oben Blätter. Selbst hingestellte Stämme, zum Beispiel in einer Blockhütte, baut man einzeln ab */
function echterBaum(x, y, z) {
  var nr = hol(x, y, z), n; if (!BLOCK[nr].baum) { return false; }
  for (n = 0; n < 12; n++) { if (hol(x, y + 1, z) === nr) { y++; } else if (hol(x + 1, y + 1, z) === nr) { x++; y++; } else if (hol(x - 1, y + 1, z) === nr) { x--; y++; } else { break; } } return !!info(x, y + 1, z).blatt;
}
/* Ein ganzer Baum: Stamm und alle Blätter, die an keinem anderen Stamm hängen */
function baumSammeln(x, y, z) {
  var st = [[x, y, z]], ge = {}, i, a, b, c, p, bl = [], fremd = {}, nr = hol(x, y, z); ge[platz(x, y, z)] = 1;
  for (i = 0; i < st.length && st.length < 24; i++) { for (a = -1; a <= 1; a++) { for (b = -1; b <= 1; b++) { for (c = -1; c <= 1; c++) { p = [st[i][0] + a, st[i][1] + b, st[i][2] + c]; if (drin(p[0], p[1], p[2]) && hol(p[0], p[1], p[2]) === nr && !ge[platz(p[0], p[1], p[2])] && (endlos() || !gehoert(p[0], p[2]))) { ge[platz(p[0], p[1], p[2])] = 1; st.push(p); } } } } }
  for (a = -7; a <= 7; a++) { for (b = -7; b <= 7; b++) { for (c = -3; c < 9; c++) { p = info(x + a, y + c, z + b); if (p.baum && !ge[platz(x + a, y + c, z + b)]) { fremd[x + a + ',' + (z + b)] = [x + a, z + b]; } } } }
  function naeher(q, w) { var k, m = 99; for (k = 0; k < w.length; k++) { m = Math.min(m, Math.pow(w[k][0] - q[0], 2) + Math.pow(w[k][w[k].length - 1] - q[2], 2)); } return m; }
  fremd = Object.keys(fremd).map(function (k) { return fremd[k]; });
  for (a = -5; a <= 5; a++) { for (b = -5; b <= 5; b++) { for (c = 0; c < 14; c++) { p = [x + a, y + c, z + b]; if (drin(p[0], p[1], p[2]) && info(p[0], p[1], p[2]).blatt && (endlos() || !gehoert(p[0], p[2])) && naeher(p, st) <= 19 && naeher(p, st) <= naeher(p, fremd)) { bl.push(p); } } } }
  return { stamm: st, laub: bl };
}
function faellen(x, y, z) {
  var b, nr = hol(x, y, z), art = nr === B.palme ? 'palme' : nr === B.urstamm ? 'dschungel' : 'baum', schlaege = 0, unten;
  if (!info(x, y, z).baum) { return; } if (!darfHier(x, y, z, 'baum')) { return; } if (!endlos() && !habe('axt')) { melde('Zum Fällen brauchst du eine Axt.', 'axt'); ton('nein'); return; }
  schauZu(ich, x + 0.5, z + 0.5); ich.hand = 'axt';
  function hau() {
    arbeite('hackt', 0.36, function () { ton('holz'); funken(x + 0.5, y + 0.6, z + 0.5, '#C99A6B', 6, 2); schlaege++; }, function () {
      if (schlaege < 4 && !spielSteht()) { hau(); return; } ich.hand = ''; if (hol(x, y, z) !== nr) { return; }
      b = baumSammeln(x, y, z); unten = b.stamm.reduce(function (m, p) { return p[1] < m[1] ? p : m; }, [0, 99, 0]);
      if (b.laub.some(function (p) { return /^(apfel|orange)$/.test(info(p[0], p[1], p[2]).ernte); }) || spiel.nachwuchs.some(function (n) { return b.laub.some(function (p) { return p[0] === n[0] && p[1] === n[1] && p[2] === n[2]; }); })) { art = spiel.insel ? 'orange' : 'apfel'; }
      spiel.nachwuchs = spiel.nachwuchs.filter(function (n) { return !b.laub.some(function (p) { return p[0] === n[0] && p[1] === n[1] && p[2] === n[2]; }); });
      b.laub.forEach(function (p, i) { if (i % 4 === 0) { funken(p[0] + 0.5, p[1] + 0.5, p[2] + 0.5, '#57AA4E', 2, 1.5); } setze(p[0], p[1], p[2], 0); }); b.stamm.forEach(function (p) { setze(p[0], p[1], p[2], 0); });
      ton('faellt'); wackeln(0.25); nimmAuf('holz', b.stamm.length); plus('holz', b.stamm.length);
      if (!hol(unten[0], unten[1], unten[2]) && [B.gras, B.erde, B.sand].indexOf(hol(unten[0], unten[1] - 1, unten[2])) >= 0) { setze(unten[0], unten[1], unten[2], B.setzling); spiel.wuchs.push([unten[0], unten[1], unten[2], art, spiel.tag + 3]); }
      passiert('nimmt', 'holz', b.stamm.length); passiert('faellt', art, 1);
    });
  }
  hau();
}
/* Kann man diesen Block abbauen? Antwort: '' ja, sonst der Grund */
function hindernis(x, y, z) {
  var d = info(x, y, z); if (d.leer || d.wasser) { return 'nichts'; } if (endlos()) { return y < 2 ? 'fest' : ''; }
  if (gehoert(x, z) && !(d.id === 'geroell' || d.id === 'fund')) { return 'gehoert'; } if (d.id === 'geroell' || d.id === 'fund') { return habe('hacke') ? '' : 'hacke'; }
  if (!d.mit) { return d.nimm || d.ernte || d.kreuz !== undefined ? '' : 'fest'; } if (d.mit !== 'hand' && !habe(d.mit)) { return d.mit; } if (y < 3) { return 'fest'; } return '';
}
function abbauen(x, y, z) {
  var d = info(x, y, z), h = hindernis(x, y, z), g, w;
  if (h) { if (h === 'gehoert') { darfHier(x, y, z, true); } else if (WERKZEUG[h]) { melde('Dafür brauchst du ' + WERKZEUG[h] + '.', h); ton('nein'); } else if (h === 'fest') { melde('Das ist zu hart. Hier geht es nicht weiter.', 'stein'); ton('nein'); } return false; }
  if (d.nimm) { return aufheben(x, y, z); } if (d.ernte && !endlos()) { ernten(x, y, z); return true; } if (!endlos() && echterBaum(x, y, z)) { faellen(x, y, z); return true; }
  schauZu(ich, x + 0.5, z + 0.5); w = d.mit && d.mit !== 'hand' ? d.mit : ''; ich.hand = w;
  arbeite(w ? 'hackt' : 'baut', endlos() ? 0.16 : w === 'hacke' ? 0.42 : 0.3, function () {
    if (hol(x, y, z) !== d.nr) { return; } blockWeg(x, y, z, d); ton(d.mit === 'hacke' ? 'stein' : d.mit === 'schaufel' ? 'erde' : 'holz');
    funken(x + 0.5, y + 0.5, z + 0.5, blockFarbe(d), 9, 2.2); if (d.id === 'fund') { fundBergen(x, y, z); return; }
    g = d.gibt || (d.ernte ? [d.ernte, 1] : null); if (g) { nimmAuf(g[0], g[1]); plus(g[0], g[1]); passiert('nimmt', g[0], g[1]); } passiert('baut_ab', d.id, 1);
  }, function () { ich.hand = ''; });
  return true;
}
function blockWeg(x, y, z, d) {
  var k = VORNE[drehung[platz(x, y, z)]]; setze(x, y, z, 0);
  if (d.id === 'bettkopf') { if (hol(x + k[0], y, z + k[1]) === B.bettfuss) { setze(x + k[0], y, z + k[1], 0); } } if (d.id === 'bettfuss') { if (hol(x - k[0], y, z - k[1]) === B.bettkopf) { setze(x - k[0], y, z - k[1], 0); } }
  if (d.id === 'tuer') { if (hol(x, y + 1, z) === B.tueroben) { setze(x, y + 1, z, 0); } tuerenSuchen(); } if (d.id === 'tueroben') { if (hol(x, y - 1, z) === B.tuer) { setze(x, y - 1, z, 0); } tuerenSuchen(); }
  if (d.id === 'truhe') { truheLeeren(x, y, z); }
  /* Was darauf stand und nicht schweben kann */
  var o = info(x, y + 1, z); if (o.id === 'buendel') { buendelNehmen(x, y + 1, z); } else if (o.kreuz !== undefined || o.nimm) { setze(x, y + 1, z, 0); if (o.nimm && DING[o.nimm[0]]) { nimmAuf(o.nimm[0], o.nimm[1]); merkeWuchs(x, y + 1, z, o); } }
}
function blockFarbe(d) { var t = d.s !== undefined ? d.s : d.kaesten ? d.kaesten[0][6] : d.kreuz, f = t === undefined ? '#D9A468' : MALER[t](5, 9) || MALER[t](7, 9) || '#6DB458'; return typeof f === 'string' ? f : '#888888'; }
/* Blumen, Steine und Stöcke stehen beim Bauen nicht im Weg: Das Kind steckt sie ein und setzt den Block an ihre Stelle */
function liegtHerum(d) { return !!d.nimm && !d.haengt && !!DING[d.nimm[0]]; }
function ersetzbar(x, y, z) { var d = info(x, y, z); return d.leer || d.wasser || d.id === 'halme' || d.id === 'farn' || d.id === 'setzling'; }
/* Einen Block aus dem Rucksack hinstellen */
/* ---------- Möbel drehen ----------
   Truhe, Ofen, Bank, Bett und ein paar andere haben eine Vorderseite. Beim Hinstellen schaut sie zum Kind. Danach dreht „Drehen“ sie um eine Vierteldrehung weiter.
   VORNE: wohin die Vorderseite bei 0 bis 3 Vierteldrehungen zeigt. Beim Bett liegt in dieser Richtung das Fußende */
var VORNE = [[0, 1], [1, 0], [0, -1], [-1, 0]], neuMoebel = null;
function dreheAuf(x, y, z, r) { var p = platz(x, y, z); drehung[p] = r & 3; geaendert[p] = welt[p]; netzMerken(x - 1, x + 1, z - 1, z + 1); }
function zuMir(x, z) { var a = ich.x - x, b = ich.z - z, v; if (!a && !b) { v = gedreht(0, 1); a = v[0]; b = v[1]; } return Math.abs(b) >= Math.abs(a) ? (b > 0 ? 0 : 2) : a > 0 ? 1 : 3; }
function darfDrehen(x, y, z) { var d = info(x, y, z); return !!d.dreht && (endlos() || !gehoert(x, z)); }
function bettFrei(x, y, z) { return x > 1 && z > 1 && x < W - 2 && z < T - 2 && ersetzbar(x, y, z) && !info(x, y, z).wasser && istFest(x, y - 1, z) && !(ich.x === x && ich.z === z) && (endlos() || !gehoert(x, z)) && !leute.some(function (l) { return l.x === x && l.z === z && Math.abs(l.y - y) < 2; }); }
function moebelDrehen(x, y, z) {
  var d = info(x, y, z), r = drehung[platz(x, y, z)], k = VORNE[r], i, n, f;
  if (!darfDrehen(x, y, z) || arbeit) { return false; }
  if (d.id === 'bettfuss') { x -= k[0]; z -= k[1]; d = info(x, y, z); if (d.id !== 'bettkopf') { return false; } }
  if (d.id === 'bettkopf') { /* Das Kopfende bleibt stehen, das Fußende wandert ringsum an die nächste freie Stelle */
    for (i = 1, f = null; i < 4 && !f; i++) { n = (r + i) & 3; if (bettFrei(x + VORNE[n][0], y, z + VORNE[n][1])) { f = [x + VORNE[n][0], z + VORNE[n][1]]; } }
    if (!f) { melde('Zum Drehen ist hier kein Platz. Ein Bett braucht zwei freie Felder.', 'bett'); ton('nein'); return false; }
    if (hol(x + k[0], y, z + k[1]) === B.bettfuss) { setze(x + k[0], y, z + k[1], 0); } setze(f[0], y, f[1], B.bettfuss); dreheAuf(x, y, z, n); dreheAuf(f[0], y, f[1], n);
  } else { dreheAuf(x, y, z, r + 1); }
  ton('setz'); schauZu(ich, x + 0.5, z + 0.5); funken(x + 0.5, y + 0.6, z + 0.5, '#FFF7E6', 4, 1); if (neuMoebel) { neuMoebel.t = zeit; } return true;
}
/* Gerade hingestellt: Ein paar Sekunden lang heißt der Knopf unten „Drehen“ */
function moebelGesetzt(x, y, z) { neuMoebel = { x: x, y: y, z: z, t: zeit }; if (!D().drehhilfe) { D().drehhilfe = 1; melde('Steht es falsch herum? Dann tippe auf „Drehen“.', 'hammer'); } }
function moebelNeu() { var m = neuMoebel; return m && zeit - m.t < 14 && zeit >= m.t && abstand(m.x, m.z) < 4 && darfDrehen(m.x, m.y, m.z) ? m : null; }
/* Ein Bett braucht zwei Felder hintereinander. Passt es dort nicht, wo das Kind hintippt, rückt es an den nächsten freien Platz, am liebsten unter ein Dach */
function bettGeht(x, y, z) {
  function frei(b) { return x > 1 && b > 1 && x < W - 2 && b < T - 2 && ersetzbar(x, y, b) && !info(x, y, b).wasser && istFest(x, y - 1, b) && !(ich.x === x && ich.z === b) && (endlos() || !gehoert(x, b)) && !leute.some(function (l) { return l.x === x && l.z === b && Math.abs(l.y - y) < 2; }); }
  return frei(z) && (frei(z + 1) || frei(z - 1));
}
/* Würde das Bett dem Kind den Ausgang versperren? */
function bettSperrt(x, y, z) {
  var u = platz(x, y, z), v = platz(x, y, z + (ersetzbar(x, y, z + 1) && istFest(x, y - 1, z + 1) && !(ich.x === x && ich.z === z + 1) ? 1 : -1)), a = welt[u], b = welt[v], w, vor;
  function raus() { var r = wegSuchen(ich.x, ich.y, ich.z, ich.x, ich.z + 9, function (p, q, s) { return Math.max(Math.abs(p - ich.x), Math.abs(s - ich.z)) > 7; }, 1500); return !!r && r.da; }
  vor = raus(); if (!vor) { return false; } welt[u] = welt[v] = B.bettkopf; w = raus(); welt[u] = a; welt[v] = b; return !w;
}
function bettPlatz(x, y, z) {
  var a, b, w, best = null, m = 9, h, dach; for (a = -2; a < 3; a++) { for (b = -2; b < 3; b++) { if (!bettGeht(x + a, y, z + b) || bettSperrt(x + a, y, z + b) || Math.max(Math.abs(x + a - ich.x), Math.abs(z + b - ich.z)) > 5) { continue; } dach = 0; for (h = y + 1; h < y + 8 && !dach; h++) { dach = istFest(x + a, h, z + b) ? 1 : 0; } w = Math.abs(a) + Math.abs(b) + (dach ? 0 : 2); if (w < m) { m = w; best = [x + a, y, z + b]; } } } return best;
}
function hinsetzen(x, y, z, id) {
  var nr = B[DING[id].block], d = BLOCK[nr], hier = x === ich.x && z === ich.z, i, e;
  if (d.id === 'bettkopf' && !endlos() && (!bettGeht(x, y, z) || Math.abs(y - ich.y) > 1 || bettSperrt(x, y, z))) { e = bettPlatz(x, Math.abs(y - ich.y) > 1 ? ich.y : y, z) || bettPlatz(ich.x, ich.y, ich.z); if (e) { return hinsetzen(e[0], e[1], e[2], id); } }
  if (!drin(x, y, z) || x < 2 || z < 2 || x > W - 3 || z > T - 3 || y > H - 4) { melde('Hier ist die Welt zu Ende.', 'boot'); return false; }
  if (!endlos() && !habe(id)) { return false; } if (!darfHier(x, y, z, true)) { return false; } if (liegtHerum(info(x, y, z))) { aufheben(x, y, z); } if (!ersetzbar(x, y, z)) { melde('Da steht schon etwas. Bau daneben!', id); ton('nein'); return false; }
  for (i = 0; i < leute.length; i++) { e = leute[i]; if (e.x === x && e.z === z && (y === e.y || y === e.y + 1)) { melde('Da steht gerade ' + leuteName(e.id) + '. Warte kurz oder bau daneben.', 'sprechblase'); return false; } }
  if (hier && (y === ich.y || y === ich.y + 1)) { if (y !== ich.y || !d.fest || istFest(x, ich.y + 2, z) || istFest(x, ich.y + 1, z)) { melde('Da stehst du selbst. Geh einen Schritt zur Seite!', 'fuesse'); ton('nein'); return false; } hinstellen(ich, x, z, y + 1); }
  if (d.id === 'werkbank' && Math.abs(y - ich.y) > 1 && !endlos()) { melde('Da oben kommst du nicht an die Werkbank. Stell sie neben dich auf den Boden!', 'werkbank'); ton('nein'); return false; }
  if (d.id === 'tuer') { if (!ersetzbar(x, y + 1, z)) { melde('Eine Tür braucht zwei Felder Platz nach oben.', 'haus'); return false; } setze(x, y, z, B.tuer); setze(x, y + 1, z, B.tueroben); tuerenSuchen(); } else if (d.id === 'bettkopf') { if (Math.abs(y - ich.y) > 1 && !endlos()) { melde('Da oben kommst du nicht ins Bett. Stell es neben dich auf den Boden!', 'bett'); return false; } if (ersetzbar(x, y, z + 1) && istFest(x, y - 1, z + 1) && !(ich.x === x && ich.z === z + 1)) { setze(x, y, z, B.bettkopf); setze(x, y, z + 1, B.bettfuss); moebelGesetzt(x, y, z); } else if (ersetzbar(x, y, z - 1) && istFest(x, y - 1, z - 1) && !(ich.x === x && ich.z === z - 1)) { setze(x, y, z - 1, B.bettkopf); setze(x, y, z, B.bettfuss); moebelGesetzt(x, y, z - 1); } else if (bettFrei(x + 1, y, z)) { setze(x, y, z, B.bettkopf); setze(x + 1, y, z, B.bettfuss); dreheAuf(x, y, z, 1); dreheAuf(x + 1, y, z, 1); moebelGesetzt(x, y, z); } else if (bettFrei(x - 1, y, z)) { setze(x, y, z, B.bettkopf); setze(x - 1, y, z, B.bettfuss); dreheAuf(x, y, z, 3); dreheAuf(x - 1, y, z, 3); moebelGesetzt(x, y, z); } else { melde('Ein Bett braucht zwei freie Felder.', 'bett'); return false; } } else { setze(x, y, z, nr); if (d.dreht) { dreheAuf(x, y, z, zuMir(x, z)); moebelGesetzt(x, y, z); } }
  platzMachen(x, y, z); if (!endlos()) { gibWeg(id, 1); } spiel.gesetzt++; ton('setz'); schauZu(ich, x + 0.5, z + 0.5); funken(x + 0.5, y + 0.1, z + 0.5, '#FFF7E6', 4, 1); arbeite('baut', 0.14, function () { }); passiert('setzt', id, 1, x, y, z); return true;
}

/* ---------- Zeit ---------- */
var LICHTPLAN = [[0, [0.17, 0.21, 0.38], [0.05, 0.07, 0.13], 0], [5, [0.17, 0.21, 0.38], [0.05, 0.07, 0.13], 0], [6.5, [0.46, 0.44, 0.54], [0.44, 0.30, 0.20], 0.6], [8, [0.56, 0.60, 0.70], [0.44, 0.39, 0.27], 1], [17.5, [0.56, 0.60, 0.70], [0.44, 0.39, 0.27], 1], [19.5, [0.49, 0.45, 0.56], [0.47, 0.29, 0.17], 0.6], [21, [0.17, 0.21, 0.38], [0.05, 0.07, 0.13], 0], [24, [0.17, 0.21, 0.38], [0.05, 0.07, 0.13], 0]];
var wetter = { sturm: 0, ziel: 0, blitz: 0 };
function istNacht() { return spiel.uhr >= 20.5 || spiel.uhr < 5.5; }
/* Die Stunde davor: Die Sonne steht tief, oben wird die Uhr orange und Zwick sagt Bescheid */
var ABEND = 19;
function istAbend() { return spiel.uhr >= ABEND && spiel.uhr < 20.5; }
function abendMelden() { var d = D(); if (d.abendTag === spiel.tag || !istAbend() || (!spiel.frei && spiel.kapitel < 2)) { return; } d.abendTag = spiel.tag; ton('glocke'); melde(kaempft() ? 'Die Sonne geht unter. Bald ist es Nacht, dann kommen Gegner! Such dir Licht oder geh in dein Haus.' : 'Die Sonne geht unter. Bald ist es Nacht.', 'abend'); }
function lichtTick() {
  var i = 0, a, b, t, k, w = wetter.sturm; while (i < LICHTPLAN.length - 2 && LICHTPLAN[i + 1][0] <= spiel.uhr) { i++; } a = LICHTPLAN[i]; b = LICHTPLAN[i + 1]; t = klemme((spiel.uhr - a[0]) / (b[0] - a[0]), 0, 1);
  for (k = 0; k < 3; k++) { licht.grund[k] = mitte(mitte(a[1][k], b[1][k], t), [0.25, 0.31, 0.44][k], w * 0.85) + wetter.blitz * 0.8; licht.sonne[k] = mitte(a[2][k], b[2][k], t) * (1 - w); }
  licht.tag = mitte(a[3], b[3], t) * (1 - w * 0.8); licht.wolken = imAll ? 0 : 1 - w * 0.5;
  licht.innen[0] = 0.86; licht.innen[1] = 0.82; licht.innen[2] = 0.76;
  licht.traeger[0] = ich.px; licht.traeger[1] = ich.py + 1; licht.traeger[2] = ich.pz; licht.traeger[3] = habe('laterne') || endlos() ? 1.35 : schnitt.modus === 2 ? 0.4 : 0.22;
}
function uhrTick(dt) {
  if (spiel.uhrSteht) { return; } spiel.uhr += dt / 20;                  /* eine Stunde dauert 20 Sekunden */
  if (istAbend()) { abendMelden(); }
  if (spiel.uhr >= 24) { spiel.uhr -= 24; spiel.nachMitternacht = true; }
  if (spiel.nachMitternacht && spiel.uhr >= 6) { spiel.nachMitternacht = false; neuerTag(); }
}
/* Blumen, Stöcke, Federn und so weiter kommen nach zwei Tagen wieder */
function merkeWuchs(x, y, z, d) { if (hol(x, y - 1, z) === B.acker) { return; } /* Im Beet muss man selbst neu säen */ if (d.kreuz !== undefined || ['stock', 'seestern', 'kiesel', 'feder', 'kokos', 'kaktus', 'melone', 'splitter'].indexOf(d.nimm[0]) >= 0) { spiel.wuchs.push([x, y, z, d.nr, spiel.tag + 2]); } }
/* Ist der alte Platz bebaut oder weggegraben, findet sich in der Nähe ein neuer */
function neuerPlatz(n, weit) {
  var i, x, y, z, u, d = BLOCK[n[3]]; if (d.haengt) { return false; }
  for (i = 0; i < 90; i++) {
    x = n[0] + Math.floor((Math.random() * 2 - 1) * weit); z = n[2] + Math.floor((Math.random() * 2 - 1) * weit); if (x < 3 || z < 3 || x > W - 4 || z > T - 4 || gehoert(x, z) || (x === ich.x && z === ich.z)) { continue; }
    y = boden(x, z); u = hol(x, y - 1, z); if (!hol(x, y, z) && y < 20 && (u === B.gras || (u === B.sand && d.kreuz === undefined) || (imAll && (u === B.mond || u === B.wackel || u === B.kristallboden)))) { setze(x, y, z, n[3]); return true; }
  }
  return false;
}
/* Von etwas Gesuchtem ist auf der ganzen Insel nichts mehr da: Dann wächst ein Teil sofort nach, sonst zeigt der Pfeil ins Leere */
var SAATGUT = { blume: 'blumerot', stock: 'stock' };
function schnellWuchs(name, test) {
  var n = 0, i;
  spiel.nachwuchs = spiel.nachwuchs.filter(function (e) { if (n > 5 || !test(BLOCK[e[3]], e[0], e[1], e[2]) || hol(e[0], e[1], e[2]) !== B.laub) { return true; } setze(e[0], e[1], e[2], e[3]); n++; return false; });
  spiel.wuchs = spiel.wuchs.filter(function (e) { if (n > 5 || typeof e[3] !== 'number' || !test(BLOCK[e[3]], e[0], e[1], e[2])) { return true; } if (!hol(e[0], e[1], e[2]) && istFest(e[0], e[1] - 1, e[2])) { setze(e[0], e[1], e[2], e[3]); } else if (!neuerPlatz(e, 9)) { return true; } n++; return false; });
  for (i = 0; !n && SAATGUT[name] && i < 6; i++) { neuerPlatz([ich.x, 0, ich.z, B[SAATGUT[name]]], 14); } return n || !!SAATGUT[name];
}
function nachwachsen() {
  spiel.nachwuchs.forEach(function (n) { if (hol(n[0], n[1], n[2]) === B.laub) { setze(n[0], n[1], n[2], n[3]); } }); spiel.nachwuchs = [];
  spiel.wuchs = spiel.wuchs.filter(function (n) {
    if (n[4] > spiel.tag) { return true; }
    if (SAAT[n[3]]) { if (hol(n[0], n[1], n[2]) === B.spross) { setze(n[0], n[1], n[2], B[n[3]]); } return false; }
    if (typeof n[3] === 'string') { if (hol(n[0], n[1], n[2]) !== B.setzling) { return false; } if (Math.abs(n[0] - ich.x) < 3 && Math.abs(n[2] - ich.z) < 3) { return true; } setze(n[0], n[1], n[2], 0); baumBauen(n[0], n[2], n[3], Math.random); return false; }
    if (!hol(n[0], n[1], n[2]) && istFest(n[0], n[1] - 1, n[2])) { setze(n[0], n[1], n[2], n[3]); } else { neuerPlatz(n, 9); } return false;
  });
}
/* Über Nacht: Obst reift nach, Verderbliches verdirbt, Bäume wachsen */
function neuerTag() {
  var k, l, i, weg = {}, d; spiel.tag++;
  nachwachsen();
  for (k in tasche) { d = DING[k]; l = tasche[k]; if (!d.tage) { continue; } for (i = l.length - 1; i >= 0; i--) { if (spiel.tag - l[i][1] >= d.tage) { weg[k] = (weg[k] || 0) + l[i][0]; l.splice(i, 1); } } if (!l.length) { delete tasche[k]; } }
  taschenNeu = true; k = Object.keys(weg); if (k.length) { spiel.daten.verdorben = weg; melde('Über Nacht verdorben: ' + k.map(function (w) { return anzahl(w, weg[w]); }).join(', '), k[0]); }
  strandMorgen(); geldNacht(); zinsenMorgen(); passiert('tag', spiel.tag, 1);
}
/* Jeden Morgen spült das Meer etwas an */
function strandMorgen() {
  if (imAll) { sternMorgen(); return; }
  var n = 0, i, x, z, wie = spiel.daten.flut ? 0 : 5, fl = false;
  for (i = 0; i < 900 && n < wie; i++) { x = 3 + Math.floor(Math.random() * (W - 6)); z = 3 + Math.floor(Math.random() * (T - 6)); if (hol(x, 10, z) === B.sand && !hol(x, 11, z) && !gehoert(x, z)) { setze(x, 11, z, !fl ? B.flasche : n % 2 ? B.seestern : spiel.insel === 2 ? B.auster : B.muschel); fl = true; n++; } }
}

/* ---------- Funken: kleine Würfel, die wegspringen ---------- */
var teilchen = [];
function funken(x, y, z, f, n, kraft) { var i, a; for (i = 0; i < n; i++) { a = Math.random() * 6.28; teilchen.push({ x: x, y: y, z: z, vx: Math.cos(a) * kraft * (0.3 + Math.random() * 0.7), vy: 1.5 + Math.random() * 2.5, vz: Math.sin(a) * kraft * (0.3 + Math.random() * 0.7), f: f, r: 0.04 + Math.random() * 0.06, t: 0.5 + Math.random() * 0.4, alt: 0 }); } if (teilchen.length > 260) { teilchen.splice(0, teilchen.length - 260); } }
function funkenTick(dt) { var i, t, b; for (i = teilchen.length - 1; i >= 0; i--) { t = teilchen[i]; t.alt += dt; if (t.alt > t.t) { teilchen.splice(i, 1); continue; } if (t.schwebt) { t.x += t.vx * dt; t.y += t.vy * dt; t.z += t.vz * dt; continue; } t.vy -= 11 * dt; t.x += t.vx * dt; t.z += t.vz * dt; b = t.y + t.vy * dt; if (istDicht(Math.floor(t.x), Math.floor(b), Math.floor(t.z))) { t.vy = 0; t.vx *= 0.7; t.vz *= 0.7; } else { t.y = b; } } }
function konfetti() { ['#ED7807', '#1C8C94', '#FFC93C', '#D9534F', '#8B6FC0', '#5BAE52'].forEach(function (f) { funken(ich.px, ich.py + 1.6, ich.pz, f, 9, 3.4); }); }
var ruettel = 0; function wackeln(s) { ruettel = Math.max(ruettel, s); }
