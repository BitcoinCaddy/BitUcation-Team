/* ---------- Das Triebwerk der Geschichte ----------
   KAPITEL steht in kapitel.js. Ein Schritt kann haben:
   ziel: Text oben links, bild: Zeichnung dazu, wo: wohin der Pfeil zeigt (Name, [x, y, z] oder Funktion), stand: [so viele, von so vielen],
   los: läuft einmal am Anfang, fertig: wird ständig geprüft, spricht: eigene Gespräche mit einzelnen Leuten, tipp: was Zwick rät,
   bei: reagiert auf Ereignisse (was, ding, zahl) */
var D = function () { return spiel.daten; };
function jetzt() { var k = !spiel.frei && KAPITEL[spiel.kapitel]; return k && (k.insel || 0) === spiel.insel ? k.schritte[spiel.schritt] : null; }
function wert(v) { return typeof v === 'function' ? v() : v; }
function zielJetzt() { var s = jetzt(), t; if (szeneLaeuft()) { return szeneZiel(); } if (spiel.frei) { return { text: 'Dein Sammelalbum', bild: 'buch', stand: albumStand(), wo: null }; } if (!s && naechsteInsel() >= 0 && naechsteInsel() !== spiel.insel) { return reiseZiel(naechsteInsel()); } if (!s) { return null; } t = wert(s.ziel); return t ? { text: t, bild: wert(s.bild), stand: wert(s.stand), wo: uebersMeer(wert(s.wo)) } : null; }
/* Wer auf der kleinen Schildkröte steht, braucht Tilda für den Rückweg */
function uebersMeer(wo) { var o; if (spiel.insel !== 2 || !wo || ich.reitet || kleineSchildkroete(ich.x, ich.z) > 2.5) { return wo; } o = zielOrt(wo); return o && kleineSchildkroete(o[0] - 0.5, o[2] - 0.5) < 2.5 ? wo : 'tilda'; }
/* Wo steht der Pfeil? Leute laufen herum, Orte sind fest */
function zielOrt(wo) { var l; if (!wo) { return null; } if (typeof wo === 'string') { l = leuteFinden(wo); return l ? [l.px, l.py + (l.wer.gross ? 2.9 : 2.6), l.pz] : null; } return [wo[0] + 0.5, wo[1] + (wo[3] === undefined ? 2.4 : wo[3]), wo[2] + 0.5]; }
function naechster() {
  /* Während eines Kampfes wartet die Geschichte, auch wenn man dabei mit jemandem redet. Sonst käme das nächste Gespräch dem Schlussgespräch in die Quere */
  if (szene && szene.key === szeneKey()) { szene.danach = true; D().endkampf = szene.key; return; }
  var k = szeneOffen(); if (k && k.wann === 'ende') { szeneLos(k, true); return; }
  D().endkampf = 0; spiel.schritt++; if (KAPITEL[spiel.kapitel] && spiel.schritt >= KAPITEL[spiel.kapitel].schritte.length) { spiel.kapitel++; spiel.schritt = 0; if (KAPITEL[spiel.kapitel]) { kapitelBanner(); } }
  losgehen(); hudStand.ziel = null;
}
function springe(n) { spiel.schritt = n; losgehen(); hudStand.ziel = null; }
/* Fehlt plötzlich etwas, das schon da war (verbaut, verkauft, weggeworfen), geht es still einen Schritt zurück */
function zurueckZu(n) { spiel.schritt = n; hudStand.ziel = null; speichern(); }
function losgehen() { var s = jetzt(); if (s && s.los) { s.los(); } if (s) { speichern(); } }
function kapitelBanner() { var k = KAPITEL[spiel.kapitel], e = el('div.w-banner', {}, [el('span', {}, 'Kapitel ' + (spiel.kapitel + 1)), el('b', {}, k.titel)]); ui.rede.parentNode.insertBefore(e, ui.rede); ton('fund'); warte(3400, function () { if (e.parentNode) { e.parentNode.removeChild(e); } }); }
var pruefZeit = 0;
function geschichteTick(dt) {
  var s; if (spiel.frei) { return; } pruefZeit += dt; if (pruefZeit < 0.2) { return; } pruefZeit = 0; s = jetzt();
  if (s && s.immer && !szene) { s.immer(); } if (spielSteht() || arbeit) { return; } if (szeneTick()) { return; } if (s && s.fertig && s.fertig()) { naechster(); return; }
  nebenbei();
}
function passiert(was, ding, zahl, x, y, z) { var s = jetzt(); if (s && s.bei) { s.bei(was, ding, zahl, x, y, z); } }
function geschichteLos(neu) {
  if (spiel.frei) {
    if (!geld.art) { geldStart(14); gibWeg('muschel', 6); geld.basis = geldmenge(); }
    if (neu) {
      hinstellen(ich, INSEL().frei[0], INSEL().frei[1]); hinstellen(zwick, ich.x + 1, ich.z); spiel.uhr = 10; fundeLegen(); if (!endlos()) { ['axt', 'hacke', 'schaufel', 'laterne'].forEach(function (d) { spiel.entdeckt[d] = 1; nimmAuf(d, 1); }); } if (endlos()) { D().friedlich = 1; /* zum Bauen erst einmal Ruhe, im Menü lassen sich Kämpfe einschalten */ } if (kaempft()) { nimmAuf('holzschwert', 1); melde('Achtung: Nachts und in der Höhle kommen Gegner. Licht hält sie fern.', 'herz'); }
      melde(endlos() ? 'Alles hier gehört dir. Wähle unten einen Block und bau los!' : 'Axt, Spitzhacke, Schaufel und Laterne hast du schon. Den Rest sammelst du!', 'hammer'); melde('Tippe an, was du haben willst. Es kommt in deinen Rucksack und ins Album.', 'rucksack'); melde('Am Steg im Süden liegt dein Boot. Damit kommst du zu den anderen Inseln. Auf einer steht sogar eine Rakete!', 'boot');
    }
    sofortBild = true; return;
  }
  if (neu) { kapitelBanner(); losgehen(); } else if (jetzt() && jetzt().wieder) { jetzt().wieder(); } /* ohne jetzt(): Das Kapitel spielt auf einer anderen Insel */ sofortBild = true;
}

/* ---------- Mit jemandem reden ---------- */
function sprich(id) {
  var s = jetzt(), f = s && s.spricht && s.spricht[id], l = leuteFinden(id); schauZu(ich, l.px, l.pz); if (szene && gegner.length) { melde('Erst müssen die Gegner weg!', 'herz'); ton('nein'); return; } if (f) { f(); return; }
  var a = [], g = angebot(id), h; if (g) { a.push(['Tauschen', function () { tauschen(id); }, 'tausch']); } if (geldDa() && LADEN[id] && LADEN[id].verkauft.concat(LADEN[id].kauft).length) { a.push(['Einkaufen', function () { ladenZeigen(id); }, muenze()]); } if (DIENST[id] && spiel.insel === 2) { a.unshift(DIENST[id]()); }
  h = bitteAntwort(id); if (h) { a.unshift(h); } h = nebenAntwort(id); if (h) { a.unshift(h); } a.push(['Erzähl mir etwas!', function () { erzaehl(id); }, 'sprechblase']); a.push(['Tschüss!', function () { }, 'hand']); frage(id, 'froh', istNacht() ? 'Huch, so spät noch unterwegs?' : (h = jeInsel([HALLO, HALLO2, HALLO3, HALLO4], id))[(spiel.tag + spiel.schritte) % h.length], a);
}
/* Texte, die auf jeder Insel anders sind. Fehlt etwas, gilt der Text der ersten Insel */
function jeInsel(l, id) { return l[spiel.insel][id] || l[0][id] || l[1][id] || l[3][id]; }
/* In die Sternenwelt kommt man nur mit der Rakete und die steht auf der Schildkröteninsel */
function reiseZiel(n) { var r = raketenOrt(), ueber = n === 3 && spiel.insel !== 2 ? 2 : spiel.insel === 3 ? 2 : n; if (spiel.insel === 3 || (n === 3 && spiel.insel === 2)) { return { text: spiel.insel === 3 ? 'Flieg zurück zur Schildkröteninsel' : 'Flieg zur Sternenwelt', bild: 'rakete', wo: [r[0], raketenHoehe(), r[1], 11] }; } return { text: 'Segle zur ' + INSELN[ueber].name, bild: 'boot', wo: uebersMeer(INSEL().bootWo) }; }
var erzaehlt = {};
function erzaehl(id) { var l = jeInsel([ERZAEHL, ERZAEHL2, ERZAEHL3, ERZAEHL4], id), i = (erzaehlt[id] === undefined ? spiel.tag : erzaehlt[id] + 1) % l.length; erzaehlt[id] = i; rede([[id, l[i][1] || 'froh', l[i][0]]]); }
function zwickFragen() { var s = jetzt(), t = s && wert(s.tipp); if (!t) { t = spiel.frei ? mischen([FREITIPP, FREITIPP2, FREITIPP3, FREITIPP4][spiel.insel])[0] : 'Schau dich um! Am Strand findest du manchmal eine Flaschenpost.'; } if (spielSteht()) { return; } if (szeneLaeuft()) { t = GEGNER[KAMPF[szene.key].gegner[0][0]].was; rede([['zwick', '', 'Tippe einen Gegner an, dann schlägst du zu. Beim roten Ausrufezeichen gehst du schnell einen Schritt weg. Essen gibt dir Leben zurück.'], ['zwick', '', t]]); return; } zwick.redet = true; zwick.redetBis = zeit + 2; if (s && s.zwick && s.zwick(t)) { return; } if (s && s.hilfe && s.hilfe()) { frage('zwick', 'froh', t, [s.hilfe(), ['Alles klar!', function () { }, 'daumen']]); return; } rede([['zwick', 'froh', t]]); }

/* ---------- Lernkarten ---------- */
var INSELZEICHEN = ['muschel', 'feder', 'perle', 'sterngeld'];
function lernen(i, danach) {
  var l = LERNKARTEN[i], w = erwachsen() && WISSEN[i], zu = w ? function () { meisterfrage(i, danach); } : danach; if (spiel.gelernt.indexOf(i) < 0) { spiel.gelernt.push(i); } ton('fest'); leute.forEach(function (m) { if (abstand(m.x, m.z) < 9) { m.jubel = 2.5; } });
  fenster(l.titel, [el('div.w-lernkarte', {}, [dingBild(l.bild, '.w-riesig'), el('p', {}, kartenText(i))]), el('div.w-stempel', { 'aria-label': spiel.gelernt.length + ' von ' + LERNKARTEN.length + ' Karten' }, LERNKARTEN.map(function (k, j) { return (k.insel || 0) !== (l.insel || 0) ? null : el('i' + (spiel.gelernt.indexOf(j) >= 0 ? '.w-an' : ''), { html: icon(INSELZEICHEN[k.insel || 0]) }); })), w ? el('div.w-reihe', {}, [knopf('Weiter', function () { fensterZu(); }, 'haupt'), knopf('Mehr wissen', function () { mehrZeigen(i, zu); }, 'hell', 'lupe')]) : knopf('Weiter', function () { fensterZu(); }, 'haupt')], { zu: zu });
}

/* ---------- Suchen in der Nähe ---------- */
var suchStand = {};
/* Der nächste Block, den man wirklich erreicht: Die sechs nächstgelegenen werden mit der Wegsuche geprüft */
function naechsterBlock(name, test, nochmal) {
  var s = suchStand[name], x, y, z, p, l = [], i, w, o; if (s && zeit - s.t < 1.5 && zeit >= s.t && (!s.ort || test(info(s.ort[0], s.ort[1], s.ort[2]), s.ort[0], s.ort[1], s.ort[2]))) { return s.ort; }
  for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) { if (INSEL().fern(x, z)) { continue; } p = x + z * W; for (y = 9; y < 22; y++) { if (test(BLOCK[welt[p + y * LAGE]], x, y, z)) { l.push([(x - ich.x) * (x - ich.x) + (z - ich.z) * (z - ich.z), x, y, z]); break; } } } }
  if (!l.length && !nochmal && name !== 'orange' && schnellWuchs(name, test)) { return naechsterBlock(name, test, true); }
  l.sort(function (a, b) { return a[0] - b[0]; }); o = l[0];
  function nah(q) { return function (a, b, c) { return Math.max(Math.abs(a - q[1]), Math.abs(c - q[3])) <= (info(q[1], q[2], q[3]).nimm ? 1 : 2) && q[2] - b < 6 && q[2] - b > -4; }; }
  for (i = 0; i < l.length && i < 6; i++) { w = wegSuchen(ich.x, ich.y, ich.z, l[i][1], l[i][3], nah(l[i]), 2500); if (w && w.da) { o = l[i]; break; } }
  o = o ? [o[1], o[2], o[3], 1.4] : null; suchStand[name] = { t: zeit, ort: o }; return o;
}
function apfelbaum() { return naechsterBlock('apfel', function (d) { return d.ernte === 'apfel'; }); }
function blumeNah() { return naechsterBlock('blume', function (d) { return d.nimm && d.nimm[0] === 'blume'; }); }
function palmeNah() { return naechsterBlock('palmblatt', function (d, x, y) { return d.ernte === 'palmblatt' && y < 18; }); }
function stockNah() { return naechsterBlock('stock', function (d) { return d.id === 'stock'; }); }
function muschelNah() { return naechsterBlock('muschel', function (d) { return d.id === 'muschel'; }); }
function baumNah() { return naechsterBlock('baum', function (d, x, y, z) { return d.baum && !gehoert(x, z) && !!info(x, y - 1, z).ton && !info(x, y - 1, z).blatt && echterBaum(x, y, z); }); }
/* Wer sein Bett eingepackt hat, muss es erst wieder aufstellen */
function bettZiel(t) { return bettOrt() ? t : 'Stell dein Bett wieder auf'; }
function bettWo() { return bettOrt() || INSEL().bettWo; }
function bettTipp(t) { return bettOrt() ? t : 'Dein Bett steckt im Rucksack. Stell es in dein Haus, dann kannst du schlafen.'; }
function bettOrt() { return naechsterBlock('bett', function (d, x, y, z) { return d.id === 'bettkopf' && !gehoert(x, z); }); }

/* ---------- Flaschenpost ---------- */
function flascheOeffnen() {
  var offen = FLASCHEN.filter(function (f, i) { return (!f[0] || (f[0] === 'k') === !gross()) && (D().flaschen || []).indexOf(i) < 0; }), f, i, w;
  D().post = (D().post || 0) + 1; if (D().post % 3 === 0 || !offen.length) { w = WITZE[Math.floor(Math.random() * WITZE.length)]; fenster('Flaschenpost!', [el('p.w-brief', {}, w[0]), knopf('Auflösung', function () { ton('ja'); fenster('Flaschenpost!', [el('p.w-brief', {}, w[1]), knopf('Haha!', function () { fensterZu(); }, 'haupt')]); }, 'haupt')]); return; }
  f = offen[Math.floor(Math.random() * offen.length)]; i = FLASCHEN.indexOf(f); if (!D().flaschen) { D().flaschen = []; } D().flaschen.push(i);
  var l = mischen(f[2]), erst = true, box = el('div'), k = el('div.w-antworten.w-wahl');
  l.forEach(function (a) { k.appendChild(knopf(a, function (e) { if (a === f[2][0]) { ton('ja'); leer(box); box.appendChild(el('p.w-brief.w-gut', {}, f[3])); if (erst && geldDa()) { nimmAuf(muenze(), 1); plus(muenze(), 1); box.appendChild(el('p.w-leise', {}, 'In der Flasche steckt noch eine ' + DING[muenze()].n + ' für dich!')); } box.appendChild(knopf('Weiter', function () { fensterZu(); }, 'haupt')); box.lastChild.focus(); } else { ton('nein'); erst = false; e.currentTarget.disabled = true; e.currentTarget.classList.add('w-falsch'); } }, 'hell')); });
  box.appendChild(el('p.w-brief', {}, ab15(f[1]))); box.appendChild(k); fenster('Flaschenpost!', [box]);
}

/* ---------- Bauen nach Plan ----------
   Auf der Muschelinsel eine Hütte aus eigenen Brettern. Andere Schritte bringen einen eigenen Plan mit:
   plan: Liste aus [x, y, z, Block], planNah: Steht das Kind nah genug? Das Material dafür liegt schon bereit. */
var PLANORT = [38, 55], PLANGROSS = [5, 4];
function planListe() { var s = jetzt(); return s && s.plan ? s.plan() : huettenPlan(); }
function huettenPlan() { var l = [], y, x, z, g = GRUND + 1, x0 = PLANORT[0], z0 = PLANORT[1], b = PLANGROSS[0], t = PLANGROSS[1]; for (y = 0; y < 2; y++) { for (z = 0; z < t; z++) { for (x = 0; x < b; x++) { if ((x === 0 || z === 0 || x === b - 1 || z === t - 1) && !(z === t - 1 && x === 2)) { l.push([x0 + x, g + y, z0 + z]); } } } } for (z = 0; z < t; z++) { for (x = 0; x < b; x++) { l.push([x0 + x, g + 2, z0 + z]); } } return l; }
function planOffen() { return planListe().filter(function (p) { return p[3] && !BLOCK[B[p[3]]].fest ? hol(p[0], p[1], p[2]) !== B[p[3]] : !istFest(p[0], p[1], p[2]); }); }
/* Plan mit fertigem Material: je Tippen vier Blöcke */
function planSetzen(viele) {
  var o = planOffen(), n = 0; function frei(p) { return !(p[0] === ich.x && p[2] === ich.z && (p[1] === ich.y || p[1] === ich.y + 1)) && !leute.some(function (l) { return l.x === p[0] && l.z === p[2] && (l.y === p[1] || l.y + 1 === p[1]); }); }
  function eins() { var i = 0, p, alt; while (i < o.length && !frei(o[i])) { i++; } p = o[i]; if (!p) { if (o.length) { beiseite(); } return; } o.splice(i, 1); alt = info(p[0], p[1], p[2]); if (alt.id === 'buendel') { buendelNehmen(p[0], p[1], p[2]); } if (alt.gibt && alt.kreuz === undefined) { nimmAuf(alt.gibt[0], alt.gibt[1]); } setze(p[0], p[1], p[2], B[p[3]]); spiel.gesetzt++; ton('setz'); schauZu(ich, p[0] + 0.5, p[2] + 0.5); funken(p[0] + 0.5, p[1] + 0.5, p[2] + 0.5, '#D9A468', 4, 1.2); if (++n < viele && o.length) { arbeite('baut', 0.12, eins); } }
  arbeite('baut', 0.12, eins);
}
/* Steht das Kind genau dort, wo noch etwas hinsoll, tritt es ein Stück zur Seite */
function beiseite() {
  var l = planListe(), r, a, b, y; function belegt(x, z) { return l.some(function (p) { return p[0] === x && p[2] === z; }); }
  for (r = 1; r < 7; r++) { for (a = -r; a <= r; a++) { for (b = -r; b <= r; b++) { if (Math.max(Math.abs(a), Math.abs(b)) !== r || belegt(ich.x + a, ich.z + b) || !drin(ich.x + a, 1, ich.z + b)) { continue; } y = standplatz(ich.x + a, ich.z + b); if (Math.abs(y - ich.y) < 3 && hol(ich.x + a, y, ich.z + b) !== B.wasser) { hinstellen(ich, ich.x + a, ich.z + b, y); return; } } } }
}
function planBauen() {
  if (jetzt() && jetzt().plan) { planSetzen(jetzt().viele || 4); return; }
  var o = planOffen(), n = 0, id; function eins() { var i, p; for (i = 0; i < o.length; i++) { p = o[i]; if (!(p[0] === ich.x && p[2] === ich.z && p[1] < ich.y + 2) && !leute.some(function (l) { return l.x === p[0] && l.z === p[2]; })) { break; } } p = o[i]; id = 'bretter'; if (!p || !habe(id)) { return; } o.splice(i, 1); if (hol(p[0], p[1], p[2]) === B.buendel) { buendelNehmen(p[0], p[1], p[2]); } if (!ersetzbar(p[0], p[1], p[2])) { return; } setze(p[0], p[1], p[2], B.bretter); gibWeg(id, 1); spiel.gesetzt++; ton('setz'); schauZu(ich, p[0] + 0.5, p[2] + 0.5); funken(p[0] + 0.5, p[1] + 0.5, p[2] + 0.5, '#D9A468', 4, 1.2); passiert('setzt', id, 1, p[0], p[1], p[2]); if (++n < 3 && o.length) { arbeite('baut', 0.13, eins); } }
  if (!habe('bretter')) { melde('Du brauchst mehr Bretter.', 'bretter'); ton('nein'); return; } arbeite('baut', 0.13, eins);
}
function planAn() { var s = jetzt(); return !!s && (!!s.plan || (spiel.kapitel === 1 && spiel.schritt === 2 && !!D().nachPlan)); }
function planNah() { var s = jetzt(); return s.planNah ? s.planNah() : aufBauplatz(2); }
/* Durchsichtige Blöcke zeigen, was noch fehlt. Der nächste blinkt */
function geist(x, y, z, f) { ziel = durch.p; tl.so = 1; tl.hi = 15; tl.la = 15; tl.sx = x; tl.sz = z; figurSetzen(x, y, z, 0, 1); kiste(0.3, 0.3, 0.3, 15.7, 15.7, 15.7, f, TEX.strahl); ziel = null; }
function planMalen() { var o, i; if (startAn || !planAn() || schnitt.modus) { return; } o = planOffen(); for (i = 0; i < o.length; i++) { geist(o[i][0], o[i][1], o[i][2], i < 3 && Math.sin(zeit * 6) > 0 ? '#FFC93C' : '#D9A468'); } }
/* Mit der Maus sieht man vorher, wo der gewählte Block landet */
function vorschauMalen() { var b, x, y, z; if (!gewaehlt || finger || !mausOrt || spielSteht() || startAn) { return; } b = blockTreffer(strahl(mausOrt[0], mausOrt[1])); if (!b || b.d.tun) { return; } x = b.x + b.seite[0]; y = b.y + b.seite[1]; z = b.z + b.seite[2]; if (ersetzbar(b.x, b.y, b.z)) { x = b.x; y = b.y; z = b.z; } if (abstand(x, z) > 9 || !drin(x, y, z)) { return; } geist(x, y, z, darfHier(x, y, z) ? '#FFC93C' : '#D9412F'); geist(x, y, z, darfHier(x, y, z) ? '#FFFFFF' : '#D9412F'); }
/* Steht auf dem Bauplatz ein Haus? Ein überdachter Raum mit mindestens vier Feldern und Wänden ringsum. Baumkronen zählen nicht als Dach */
function hausDa() {
  var x, z, y, ge = {}, i, j, l, a, b, n, wand, best = 0; if (spiel.gesetzt < 16) { return false; }
  function dach(a, b, y) { var k; for (k = y + 2; k < y + 9; k++) { if (istDicht(a, k, b) && !info(a, k, b).blatt && !info(a, k, b).baum) { return true; } } return false; } function innen(a, b) { y = GRUND + 1; while (y < 20 && istFest(a, y, b) && !(istFest(a, y, b) && !istDicht(a, y, b))) { y++; } return y === GRUND + 1 && dach(a, b, y); }
  for (z = BAUPLATZ[1] - 1; z <= BAUPLATZ[3] + 1; z++) { for (x = BAUPLATZ[0] - 1; x <= BAUPLATZ[2] + 1; x++) { if (ge[x + z * W] || !innen(x, z)) { continue; } l = [[x, z]]; ge[x + z * W] = 1; n = 0; wand = 0; for (i = 0; i < l.length; i++) { n++; for (j = 0; j < 4; j++) { a = l[i][0] + RICHTUNG[j][0]; b = l[i][1] + RICHTUNG[j][1]; if (istFest(a, GRUND + 1, b)) { wand++; } if (!ge[a + b * W] && innen(a, b)) { ge[a + b * W] = 1; l.push([a, b]); } } } if (wand > 4) { best = Math.max(best, n); } } }
  return best >= 4;
}

/* ---------- Höhle und Museum ---------- */
function fundListe() { return gross() ? [['f_bitcoin', 0, -2], ['f_euro', 0, 2], ['f_goldweg', 1, -2], ['f_karte', 1, 2], ['f_barren', 2, -2], ['f_schein', 2, 2], ['f_gold', 3, 0], ['f_muschel', 4, 0]] : [['f_handy', 0, 2], ['f_karte', 1, -2], ['f_schein', 2, 2], ['f_gold', 3, 0], ['f_muschel', 4, -1]]; }
function fundOrt(f) { var k = KAMMERN[f[1]]; return [k[0] + f[2], k[2], k[1] - k[4]]; }
function fundeLegen() { fundListe().forEach(function (f) { var o = fundOrt(f); if (!(D().funde || []).some(function (g) { return g === f[0]; })) { setze(o[0], o[1], o[2], B.fund); } }); }
function fundBergen(x, y, z) { var f = fundListe().filter(function (g) { var o = fundOrt(g); return o[0] === x && o[1] === y && o[2] === z; })[0]; if (!f) { return; } (D().funde || (D().funde = [])).push(f[0]); nimmAuf(f[0], 1); plus(f[0], 1); ton('fund'); fenster(DING[f[0]].n.charAt(0).toUpperCase() + DING[f[0]].n.slice(1) + '!', [el('div.w-lernkarte' + (FUNDTEXT[f[0]].length > 160 ? '.w-lang' : ''), {}, [dingBild(f[0], '.w-riesig'), el('div', {}, [el('p', {}, FUNDTEXT[f[0]]), erwachsen() && FUNDMEHR[f[0]] ? el('p.w-leise', {}, FUNDMEHR[f[0]]) : null])]), el('p.w-leise', {}, 'Gefunden in der ' + ['obersten', 'zweiten', 'dritten', 'vierten', 'untersten'][f[1]] + ' Kammer.'), knopf('Einstecken', function () { fensterZu(); }, 'haupt')]); passiert('birgt', f[0], 1); }
function naechsterFund() { var l = fundListe().filter(function (f) { return (D().funde || []).indexOf(f[0]) < 0; }); if (!l.length) { return null; } if (schnitt.modus !== 2) { return [46, 12, 16]; } /* ein Stück im Eingang, damit das Kind wirklich hineingeht */
  var f = l[0][0], g = fundStand; if (g.wer === f && zeit >= g.t && zeit - g.t < 1 && (!g.stein || hol(g.ort[0], g.ort[1], g.ort[2]) === B.geroell)) { return g.ort; } l = fundOrt(l[0]);
  g = geroellVor(l); fundStand = { wer: f, t: zeit, stein: !!g, ort: g || [l[0], l[1], l[2], 1.6] }; return fundStand.ort;
}
/* Versperrt Geröll den Weg zum nächsten Fund, zeigt die Nadel auf den ersten Brocken, an den das Kind herankommt. Gesucht wird nur unter der Erde */
var fundStand = { wer: '', t: -9 };
function geroellVor(l) {
  var offen = [[ich.x, ich.y, ich.z]], da = {}, i, n, c, x, z, y, h, dach, g = null, u = null; function fern(q) { return Math.abs(q[0] - l[0]) + Math.abs(q[2] - l[2]); } function naeher(alt, a, b, e) { var q = [a, b, e, 1.4]; return !alt || fern(q) < fern(alt) ? q : alt; } da[platz(ich.x, ich.y, ich.z)] = 1;
  for (n = 0; n < offen.length && n < 1200; n++) {
    c = offen[n]; if (Math.max(Math.abs(c[0] - l[0]), Math.abs(c[2] - l[2])) <= 1 && Math.abs(c[1] - l[1]) < 3) { return null; }
    for (i = 0; i < 4; i++) {
      x = c[0] + RICHTUNG[i][0]; z = c[2] + RICHTUNG[i][1]; for (h = 0; h < 3; h++) { if (hol(x, c[1] + h, z) === B.geroell) { g = naeher(g, x, c[1] + h, z); break; } } if (hol(x, c[1] - 1, z) === B.geroell) { u = naeher(u, x, c[1] - 1, z); }
      y = nachbar(c[0], c[1], c[2], RICHTUNG[i][0], RICHTUNG[i][1]); if (y < 1 || da[platz(x, y, z)]) { continue; } dach = false; for (h = 2; h < 12 && !dach; h++) { dach = istFest(x, y + h, z); } if (dach) { da[platz(x, y, z)] = 1; offen.push([x, y, z]); }
    }
  }
  return g || u || (hol(ich.x, ich.y - 1, ich.z) === B.geroell ? [ich.x, ich.y - 1, ich.z, 1.4] : null); /* erst, was im Weg steht, dann, worauf man steht: Die Gänge führen nach unten */
}
function museum() {
  var s = jetzt(), kammer = {}, alle = fundListe().map(function (f) { kammer[f[0]] = f[1]; return f[0]; }).reverse(), n = alle.length, plaetze = [], sicher = [], fehler = 0, inhalt = el('div'), spruch = 'Sortiere das Geld nach dem Alter! Das älteste kommt auf Platz eins.', gut = false;
  /* Kleine Hilfe: Nach dem ersten Fehler steht unter jedem Stück, wie tief es lag, danach auch, wie alt es ist */
  function hilfe(f) { return !fehler ? null : el('small', {}, fehler > 1 ? FUNDZEIT[f] : ['oberste', 'zweite', 'dritte', 'vierte', 'unterste'][kammer[f]] + ' Kammer'); }
  if (D().museum) { museumZeigen(alle); return; } if (spiel.frei && alle.some(function (f) { return !habe(f); })) { melde('Hier kannst du altes Geld aus der Zeithöhle ausstellen. Du hast ' + (D().funde || []).length + ' von ' + n + ' Stücken gefunden.', 'gold'); return; } if (!spiel.frei && (!s || !s.museum)) { melde('Hier will Opa Jonte einmal altes Geld ausstellen.', 'gold'); return; } plaetze = alle.map(function () { return null; });
  function male() {
    leer(inhalt); inhalt.appendChild(el('div.w-tauschkopf', {}, [el('span.w-kopf.w-grosskopf', { html: gesicht('jonte', gut ? 'strahlt' : 'froh') }), el('div.w-spruch' + (gut ? '.w-gut' : ''), { role: 'status' }, spruch)]));
    inhalt.appendChild(el('div.w-regale', {}, plaetze.map(function (p, i) { return el('button.w-sockel' + (p ? '.w-voll' : '') + (sicher[i] ? '.w-sicher' : ''), { type: 'button', disabled: gut || !!sicher[i], 'aria-label': 'Platz ' + (i + 1) + (p ? ': ' + DING[p].n + (sicher[i] ? ', stimmt' : '') : ', leer'), klick: function () { if (p) { ton('tipp'); plaetze[i] = null; male(); } } }, [p ? el('i', { 'aria-hidden': 'true' }, sicher[i] ? '✓' : String(i + 1)) : null, p ? dingBild(p, '.w-gross') : el('span.w-leerplatz', {}, String(i + 1)), el('small', {}, sicher[i] ? FUNDZEIT[p] : i === 0 ? 'am ältesten' : i === n - 1 ? 'am neuesten' : ' ')]); })));
    if (gut) { inhalt.appendChild(knopf('Fertig ist das Museum!', function () { fensterZu(true); D().museum = 1; alle.forEach(function (f) { gibWeg(f, 1); }); if (spiel.frei) { speichern(); } else { naechster(); } }, 'haupt')); return; }
    inhalt.appendChild(el('div.w-raster', {}, reihe.filter(function (f) { return plaetze.indexOf(f) < 0; }).map(function (f) { return el('button.w-ding', { type: 'button', klick: function () { var i = plaetze.indexOf(null); if (i >= 0) { ton('setz'); plaetze[i] = f; if (plaetze.indexOf(null) < 0) { pruefen(); } male(); } } }, [dingBild(f), el('span', {}, DING[f].n), hilfe(f)]); })));
  }
  function pruefen() {
    var da = 0; plaetze.forEach(function (p, i) { if (p === alle[i]) { sicher[i] = 1; da++; } else { plaetze[i] = null; } }); if (da === n) { gut = true; ton('fest'); spruch = 'Perfekt! So hat sich das Geld über die Jahrtausende verändert.'; return; }
    fehler++; ton('nein'); spruch = (!da ? 'Oh, da ist alles durcheinander.' : da === 1 ? 'Eins steht schon richtig.' : zahlwort(da).charAt(0).toUpperCase() + zahlwort(da).slice(1) + ' stehen schon richtig.') + (fehler > 1 ? ' Unter jedem Stück siehst du jetzt, aus welcher Zeit es stammt.' : ' Unter jedem Stück siehst du jetzt, in welcher Kammer es lag. Je tiefer, desto älter!');
  }
  var reihe = mischen(alle); male(); fenster('Opa Jontes Geldmuseum', [inhalt], { breit: 1 });
}
function museumZeigen(alle) { fenster('Opa Jontes Geldmuseum', [el('div.w-regale', {}, alle.map(function (f) { return el('div.w-sockel.w-voll', {}, [dingBild(f, '.w-gross'), el('small', {}, FUNDZEIT[f])]); })), knopf('Schön!', function () { fensterZu(); }, 'haupt')], { breit: 1 }); }
function fundeFunkeln() { var f, o, i; if (startAn || spiel.insel) { return; } if (schnitt.modus === 2 && Math.random() < 0.25) { f = fundListe(); i = Math.floor(Math.random() * f.length); o = fundOrt(f[i]); if (hol(o[0], o[1], o[2]) === B.fund) { teilchen.push({ x: o[0] + Math.random(), y: o[1] + 0.6 + Math.random() * 0.6, z: o[2] + 1.05, vx: 0, vy: 0.5, vz: 0, f: '#FFE27A', r: 0.05, t: 0.9, alt: 0, schwebt: 1 }); } }
  if (D().museum && !schnitt.modus) { fundListe().map(function (g) { return g[0]; }).reverse().forEach(function (g, j) { var s = SOCKEL[j]; if (Math.abs(s[0] - ich.x) < 16 && Math.abs(s[2] - ich.z) < 12) { stueckMalen(g, s[0] + 0.5, s[1] + 0.95, s[2] + 0.5); } }); } }
/* Kleine Modelle der Fundstücke auf den Sockeln */
function stueckMalen(f, x, y, z) {
  tl.so = 1; tl.hi = 15; tl.la = 0; tl.sx = Math.floor(x); tl.sz = Math.floor(z); figurSetzen(x, y + 0.04 + Math.sin(zeit * 2 + x) * 0.03, z, Math.sin(zeit * 0.8 + x) * 0.5, 1.1);
  switch (f) {
    case 'f_muschel': kiste(-3, 0, -2, 3, 4, 2, '#FFF1D6'); kiste(-0.7, 1, 1.8, 0.7, 3.5, 2.3, '#8A5A3C'); break; case 'f_gold': kiste(-3.5, 0, -0.8, 3.5, 7, 0.8, '#F2B705'); kiste(-2, 1.5, 0.7, 2, 5.5, 1.1, '#FFD766'); break; case 'f_schein': kiste(-3, 0, -0.3, 3, 9, 0.3, '#E6D3A3'); kiste(-2, 4.5, 0.2, -0.3, 7.5, 0.5, '#8A5A3C'); kiste(0.3, 4.5, 0.2, 2, 7.5, 0.5, '#8A5A3C'); kiste(-1, 1.2, 0.2, 1, 3.2, 0.5, '#C93E2B'); break;
    case 'f_barren': kiste(-5, 0, -2, 5, 3.5, 2, '#F2B705'); kiste(-4, 3.5, -1.3, 4, 4, 1.3, '#FFD766'); break; case 'f_karte': kiste(-5, 0, -0.4, 5, 6.5, 0.4, '#2C6FA8'); kiste(-5, 4, 0.3, 5, 5.3, 0.5, '#12303A'); kiste(-3.8, 1.2, 0.3, -1.6, 2.8, 0.6, '#FFC93C'); break; case 'f_goldweg': kiste(-5, 0, -0.4, 5, 7, 0.4, '#EDE6D6'); kiste(-4, 5, 0.3, 4, 6, 0.5, '#12303A'); kiste(-4, 1, 0.3, -0.5, 4, 0.5, '#FFC93C'); kiste(0.5, 1, 0.3, 4, 4, 0.5, '#C7BDA6'); break;
    case 'f_euro': kiste(-3.5, 0, -0.8, 3.5, 7, 0.8, '#D9B44A'); kiste(-2.2, 1.3, 0.7, 2.2, 5.7, 1.1, '#C7D5DA'); break; case 'f_bitcoin': kiste(-4, 0, -0.3, 4, 7, 0.3, '#FFFBF3'); kiste(-2, 1.5, 0.2, 2, 5.5, 0.6, '#ED7807'); break; default: kiste(-2.5, 0, -0.5, 2.5, 8, 0.5, '#12303A'); kiste(-2, 1, 0.4, 2, 7.2, 0.7, '#5BB3D0'); break;
  }
}

/* Ein Boot. fertig: mit Mast und Segel, muster: Streifen oder ein Fisch auf dem Segel */
function bootZeichnen(x, y, z, farbe, fertig, muster) {
  tl.sx = klemme(Math.floor(x), 0, W - 1); tl.sz = klemme(Math.floor(z), 0, T - 1); figurSetzen(x, y, z, 0, 1.15); teil(0, 0, 0, Math.sin(zeit * 1.1) * 0.03, Math.sin(zeit * 0.9) * 0.04);
  /* Der Boden liegt über den Wellen, sonst steht Wasser im Boot */
  kiste(-9, -4, -18, 9, 2.800, 16, '#A06C3A'); kiste(-11, -3, -20, -9, 6, 18, '#C08A52'); kiste(9, -3, -20, 11, 6, 18, '#C08A52'); kiste(-9, -3, -20, 9, 7, -18, '#C08A52'); kiste(-8, -3, 16, 8, 7, 20, '#C08A52'); kiste(-5, -1, 20, 5, 8, 24, '#B07B45'); kiste(-11.500, 6, -20.500, -8.500, 7.500, 18.500, farbe); kiste(8.500, 6, -20.500, 11.500, 7.500, 18.500, farbe); kiste(-9, 4.200, -6, 9, 5.600, -2, '#D9A468');
  if (!fertig) { return; }
  kiste(-1.200, 0, 1, 1.200, 52, 3.400, '#8A5A3C'); kiste(-14, 44, 1.200, 14, 46, 3, '#8A5A3C'); kiste(-13, 14, 1.800, 13, 44, 2.600, '#FFF7E6'); if (muster === 'streifen') { kiste(-13, 22, 1.700, 13, 28, 2.700, farbe); kiste(-13, 34, 1.700, 13, 38, 2.700, farbe); } else { kiste(-6, 25, 1.700, 5, 32, 2.700, farbe); kiste(5, 23, 1.700, 9, 34, 2.700, farbe); kiste(-4, 29.500, 2.600, -2.500, 31, 2.900, '#FFFFFF'); } kiste(1.200, 48, 1.800, 8, 52, 2.400, farbe === '#1C8C94' ? '#ED7807' : '#1C8C94');
}
/* ---------- Das Boot am Steg und das alte Floß am Strand ---------- */
function bootMalen() {
  var b = D().boot || spiel.frei, x, z, y, o = INSEL().boot;
  tl.so = 1; tl.hi = 15; tl.la = 0;
  if (!spiel.insel && (Math.abs(ich.px - 12) < 26 || startAn)) { tl.sx = 12; tl.sz = 54; figurSetzen(11.4, 10.72 + Math.sin(zeit) * 0.03, 54.6, 0.5, 1); kiste(-13, 0, -9, -8, 3, 9, '#B07B45'); kiste(-7, 0.6, -11, -2, 3.4, 7, '#A06C3A'); kiste(1, -0.500, -6, 6, 2.200, 11, '#B98350'); teil(10, 1, 4, 0, 0.3, 0.6); kiste(-2.500, 0, -7, 2.500, 2.600, 8, '#A06C3A'); teil(-4, 3, -4, 0, 1.2); kiste(-1, 0, -1, 1, 16, 1, '#8A5A3C'); }
  if (!b || startAn || imAll) { return; } y = o[1] + Math.sin(zeit * 1.3) * 0.04; x = o[0]; z = o[2]; if (D().abfahrt) { z += D().abfahrt * D().abfahrt * 0.09; x += Math.sin(D().abfahrt * 0.3) * D().abfahrt * 0.12; }
  bootZeichnen(x, y, z, '#ED7807', true, 'streifen');
  if (D().abfahrt) { ich.px = x; ich.pz = z - 0.35; ich.py = y + 0.2; ich.dreh = 0; ich.lauf = 0; zwick.px = x + 0.1; zwick.pz = z + 1.1; zwick.py = y + 0.45; zwick.dreh = 0; }
}
