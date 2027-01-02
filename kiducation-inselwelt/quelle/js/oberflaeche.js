/* ---------- Oberfläche: alles, was über der Welt liegt ---------- */
function el(was, a, kinder) {
  var t = was.match(/^[a-z0-9]+|[.#][\w-]+/g), e = document.createElement(t[0]), i, k; for (i = 1; i < t.length; i++) { if (t[i].charAt(0) === '#') { e.id = t[i].slice(1); } else { e.classList.add(t[i].slice(1)); } }
  for (k in a || {}) { if (k === 'klick') { e.addEventListener('click', a[k]); } else if (k === 'html') { e.innerHTML = a[k]; } else if (a[k] !== false && a[k] !== null && a[k] !== undefined) { e.setAttribute(k, a[k] === true ? '' : a[k]); } }
  (Array.isArray(kinder) ? kinder : kinder === undefined || kinder === null ? [] : [kinder]).forEach(function (c) { if (c) { e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); } }); return e;
}
function leer(e) { while (e.firstChild) { e.removeChild(e.firstChild); } return e; }
function bildEl(name, kl) { return el('span.w-bild' + (kl || ''), { html: icon(name), 'aria-hidden': 'true' }); }
function knopf(text, fn, art, bild) { return el('button.w-knopf' + (art ? '.w-' + art : ''), { type: 'button', klick: function (e) { ton('tipp'); fn(e); } }, [bild ? bildEl(bild) : null, el('span', {}, text)]); }

/* Kleine Würfelbilder für alles, was man hinstellen kann, gemalt aus denselben Oberflächen wie die Welt */
var atlasCanvas = null, dingBilder = {};
function wuerfelBild(nr) {
  var c, x, d = BLOCK[nr], l, S = 1.72, ox = 32, oy, i, m;
  if (!atlasCanvas) { atlasCanvas = document.createElement('canvas'); atlasCanvas.width = atlasCanvas.height = ATLAS; m = atlasCanvas.getContext('2d'); i = m.createImageData(ATLAS, ATLAS); i.data.set(atlasMalen()); m.putImageData(i, 0, 0); }
  c = document.createElement('canvas'); c.width = c.height = 128; x = c.getContext('2d'); x.scale(2, 2); x.imageSmoothingEnabled = false; oy = 21;
  if (d.dicht) { l = [[0, 0, 0, 16, 16, 16, 0, [255, 255, 255]]]; } else if (d.zaun) { l = [[6, 0, 1, 10, 15, 4, TEX.fein, HOLZ2], [7, 5, 4, 9, 7.500, 12, TEX.fein, HOLZ], [7, 10, 4, 9, 12.500, 12, TEX.fein, HOLZ], [6, 0, 12, 10, 15, 15, TEX.fein, HOLZ2]]; } else if (d.tuer) { l = [[2, 0, 6, 14, 16, 9, TEX.bretter, [255, 255, 255]], [11, 7, 9, 12.500, 9, 10, TEX.weiss, [255, 201, 60]]]; } else if (d.id === 'bettkopf') { l = [[3, 0, 0, 13, 4, 16, TEX.weiss, hex('#A66F3E')], [3, 0, 0, 13, 9, 1.500, TEX.weiss, hex('#8A5A3C')], [3.500, 4, 1.500, 12.500, 7, 6, TEX.weiss, hex('#FFFFFF')], [3.500, 4, 6, 12.500, 6.500, 15.500, TEX.weiss, hex('#ED7807')]]; } else { l = d.kaesten || []; }
  function p(a, b, e) { return [ox + (a - e) * 0.866 * S * 0.98, oy + (a + e) * 0.5 * S * 0.98 - b * S * 0.98 + 16 * S * 0.5]; }
  function seite(o, u, v, t, f, hell, bu, bv) { /* o: Ecke, u und v: Richtungen je Punkt */
    x.save(); x.transform(u[0], u[1], v[0], v[1], o[0], o[1]); x.drawImage(atlasCanvas, texU(t), texV(t), Math.max(1, Math.min(16, bu)), Math.max(1, Math.min(16, bv)), 0, 0, bu + 0.3, bv + 0.3);
    if (f[0] < 255 || f[1] < 255 || f[2] < 255) { x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgb(' + f.map(Math.round).join(',') + ')'; x.fillRect(0, 0, bu + 0.3, bv + 0.3); x.globalCompositeOperation = 'source-over'; }
    if (hell < 1) { x.fillStyle = 'rgba(18,48,58,' + (1 - hell) + ')'; x.fillRect(0, 0, bu + 0.3, bv + 0.3); } x.restore();
  }
  l.slice().sort(function (a, b) { return (a[0] + a[2] + a[1] * 1.2) - (b[0] + b[2] + b[1] * 1.2); }).forEach(function (k) {
    var o = d.dicht ? d.o : k[6], s = d.dicht ? d.s : k[6], v = d.dicht && d.v !== undefined ? d.v : s, f = k[7], w = S * 0.98;
    seite(p(k[0], k[4], k[2]), [0.866 * w, 0.5 * w], [-0.866 * w, 0.5 * w], o, f, 1, k[3] - k[0], k[5] - k[2]);
    seite(p(k[0], k[4], k[5]), [0.866 * w, 0.5 * w], [0, w], v, f, 0.88, k[3] - k[0], k[4] - k[1]);
    seite(p(k[3], k[4], k[5]), [0.866 * w, -0.5 * w], [0, w], s, f, 0.72, k[5] - k[2], k[4] - k[1]);
  });
  return c.toDataURL();
}
function dingBild(id, kl) {
  var d = DING[id]; if (d && d.block && !d.bild) { if (!dingBilder[id]) { dingBilder[id] = wuerfelBild(B[d.block]); } return el('span.w-bild' + (kl || ''), { 'aria-hidden': 'true' }, el('img', { src: dingBilder[id], alt: '' })); }
  return bildEl(d && d.bild ? d.bild : id, kl);
}

/* ---------- Grundgerüst ---------- */
var ui = {}, fensterOffen = null, redeOffen = null;
function hudBauen() {
  var w = document.getElementById('welt');
  ui.schilder = el('div.w-schilder', { 'aria-hidden': 'true' }); ui.wegweiser = el('div.w-wegweiser', { 'aria-hidden': 'true', html: '<svg viewBox="0 0 64 64"><path d="M32 6l20 26H40v24H24V32H12z" fill="#ED7807" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></svg>' });
  ui.zielBild = el('span.w-zielbild'); ui.zielText = el('span.w-zieltext'); ui.zielStand = el('span.w-zielstand');
  ui.ziel = el('button.w-ziel', { type: 'button', klick: function () { ton('tipp'); if (spiel.frei) { rucksackZeigen('album'); } else { zwickFragen(); } } }, [ui.zielBild, el('span.w-zielmitte', {}, [ui.zielText, ui.zielStand])]);
  ui.muscheln = el('div.w-geld'); ui.uhr = el('div.w-uhr');
  ui.kn = { karte: hudKnopf('schatzkarte', 'Karte', karteUm), rucksack: hudKnopf('rucksack', 'Rucksack', function () { rucksackZeigen('rucksack'); }), menue: hudKnopf('menue', 'Menü', menueZeigen) };
  ui.oben = el('div.w-oben', {}, [ui.ziel, el('div.w-rechts', {}, [el('div.w-werte', {}, [ui.muscheln, ui.uhr]), el('div.w-knoepfe', {}, [ui.kn.karte, ui.kn.rucksack, ui.kn.menue])])]);
  ui.leiste = el('div.w-leiste', { role: 'toolbar', 'aria-label': 'Bauleiste' }); ui.tun = el('button.w-tun', { type: 'button', klick: function () { vorneTun(); } }, [el('span.w-tunbild'), el('span.w-tuntext')]);
  ui.blick = el('div.w-blick', { 'aria-hidden': 'true' }); ui.meldungen = el('div.w-meldungen', { role: 'status' }); ui.rede = el('div.w-rede', { role: 'dialog', 'aria-live': 'polite' }); ui.fenster = el('div.w-fensterplatz'); ui.ring = el('div.w-ring'); ui.schwarz = el('div.w-schwarz', { 'aria-hidden': 'true' }); ui.regen = el('div.w-regen', { 'aria-hidden': 'true' }); ui.kasse = el('div.w-kasse', { role: 'status' });
  ui.dreh = el('button.w-dreh', { type: 'button', 'aria-label': 'Ansicht drehen', title: 'Ansicht drehen (Taste Q)', klick: function () { ton('tipp'); kameraDrehen(1); bild.focus({ preventScroll: true }); } }, bildEl('ansicht'));
  ui.bett = el('button.w-zumbett', { type: 'button', klick: function () { ton('tipp'); zumBett(); bild.focus({ preventScroll: true }); } }, [bildEl('bett'), el('span', {}, 'Zum Bett')]); ui.bett.style.display = 'none';
  ui.leben = el('button.w-leben', { type: 'button', klick: function () { if (!spielSteht()) { schnellEssen(); } } }); ui.leben.style.display = 'none'; ui.boss = el('div.w-boss', { 'aria-hidden': 'true' }); ui.rot = el('div.w-rot', { 'aria-hidden': 'true' }); ui.tafel4 = el('div.w-tafel4');
  [ui.regen, ui.rot, ui.boss, ui.leben, ui.dreh, ui.bett, ui.schilder, ui.blick, ui.wegweiser, ui.oben, ui.kasse, ui.tafel4, ui.ring, ui.leiste, ui.tun, ui.meldungen, ui.rede, ui.fenster, ui.schwarz].forEach(function (e) { w.appendChild(e); });
}
function hudKnopf(bild, name, fn) { return el('button.w-hud', { type: 'button', 'aria-label': name, title: name, klick: function () { ton('tipp'); fn(); } }, [bildEl(bild), el('span.w-hudname', {}, name)]); }
function spielSteht() { return !!(fensterOffen || redeOffen || spiel.pause || karteAn || schlaeft || verkauf || fahrt); }

var hudStand = {};
/* Alles oben neu malen. Das Ziel erscheint erst, wenn das erste Gespräch vorbei ist */
function anzeigeNeu() { hudStand = {}; taschenNeu = true; ui.ziel.style.display = ui.tun.style.display = 'none'; }
function hudTick() {
  var z, n, s, t, i, h, v;
  if (taschenNeu) { taschenNeu = false; leisteMalen(); if (fensterOffen && fensterOffen.neu) { fensterOffen.neu(); } hudStand.geld = null; }
  lebenMalen(); n = geldAnzeige(); if (hudStand.geld !== n) { hudStand.geld = n; leer(ui.muscheln); ui.muscheln.style.display = n ? '' : 'none'; if (n) { ui.muscheln.appendChild(dingBild(n.split('|')[0])); ui.muscheln.appendChild(el('b', {}, n.split('|')[1])); } }
  h = Math.floor(spiel.uhr); s = spiel.tag + '|' + (istNacht() ? 'n' : istAbend() ? 'd' : h < 11 ? 'm' : h < 17 ? 't' : 'a'); if (hudStand.uhr !== s) { hudStand.uhr = s; leer(ui.uhr); ui.uhr.classList.toggle('w-abend', istAbend()); ui.uhr.setAttribute('aria-label', 'Tag ' + spiel.tag + (istNacht() ? ', Nacht' : istAbend() ? ', Abend' : '')); ui.uhr.appendChild(bildEl(istNacht() ? 'mond' : istAbend() ? 'abend' : 'sonne')); ui.uhr.appendChild(el('b', {}, 'Tag ' + spiel.tag)); }
  i = spielSteht() ? 'w-ruhig' : ''; if (hudStand.ruhig !== i) { hudStand.ruhig = i; document.getElementById('welt').classList.toggle('w-ruhig', !!i); }
  if (fensterOffen || redeOffen) { return; }
  z = zielJetzt(); ui.ziel.style.display = z ? '' : 'none';
  if (z) { t = z.text + '|' + (z.bild || ''); if (hudStand.ziel !== t) { hudStand.ziel = t; ui.zielText.textContent = z.text; leer(ui.zielBild); ui.zielBild.innerHTML = LEUTE[z.bild] || z.bild === 'zwick' || z.bild === 'plapper' ? gesicht(z.bild) : ''; if (!ui.zielBild.innerHTML) { ui.zielBild.appendChild(dingBild(z.bild || 'stern')); } ui.ziel.classList.remove('w-neu'); void ui.ziel.offsetWidth; ui.ziel.classList.add('w-neu'); }
    t = z.stand ? Math.min(z.stand[0], z.stand[1]) + ' von ' + z.stand[1] : ''; if (hudStand.stand !== t) { hudStand.stand = t; ui.zielStand.textContent = t; ui.zielStand.style.display = t ? '' : 'none'; } }
  t = bettKnopf(); if (hudStand.bett !== t) { if (t === 'n' && hudStand.bett === '') { bettKnopfNeu(); } hudStand.bett = t; ui.bett.style.display = t ? '' : 'none'; ui.bett.className = 'w-zumbett' + (t === 'k' ? ' w-aufkarte' : ''); ui.bett.lastChild.textContent = t === 'k' ? 'Zum Bett laufen' : 'Zum Bett'; }
  v = spielSteht() ? null : vorneWas(); t = v ? v.text + '|' + v.bild : ''; if (hudStand.tun !== t) { hudStand.tun = t; ui.tun.style.display = v ? '' : 'none'; if (v) { leer(ui.tun.firstChild).appendChild(dingBild(v.bild)); ui.tun.lastChild.textContent = v.text; } }
}
function leisteMalen() {
  var l = endlos() ? freiListe() : leiste.filter(function (id) { return habe(id); });
  leer(ui.leiste); ui.leiste.style.display = l.length ? '' : 'none'; if (!l.length) { return; }
  ui.leiste.appendChild(el('button.w-fach' + (gewaehlt ? '' : '.w-an'), { type: 'button', 'aria-pressed': String(!gewaehlt), 'aria-label': 'Hand: laufen und sammeln', klick: function () { ton('tipp'); waehle(null); } }, bildEl('hand')));
  l.forEach(function (id) {
    ui.leiste.appendChild(el('button.w-fach' + (gewaehlt === id ? '.w-an' : ''), { type: 'button', 'aria-pressed': String(gewaehlt === id), 'aria-label': DING[id].m + (endlos() ? '' : ', ' + habe(id)), title: DING[id].m, klick: function () { ton('tipp'); waehle(gewaehlt === id ? null : id); } }, [dingBild(id), endlos() ? null : el('b', {}, String(habe(id)))]));
  });
  if (endlos()) { ui.leiste.appendChild(el('button.w-fach.w-mehr', { type: 'button', 'aria-label': 'Alle Blöcke zeigen', klick: function () { ton('tipp'); alleBloecke(); } }, [bildEl('kisteoffen')])); }
}
function waehle(id) { gewaehlt = id; if (id && !spiel.daten.bauhilfe) { spiel.daten.bauhilfe = 1; melde('Tippe dorthin, wo der Block hin soll. Lange drücken baut ihn wieder ab.', 'hammer'); } leisteMalen(); }

/* ---------- Meldungen und kleine Zahlen ---------- */
function melde(text, bild) {
  var e, l = ui.meldungen.children, i; for (i = 0; i < l.length; i++) { if (l[i].getAttribute('data-t') === text) { return; } }
  e = el('div.w-meldung', { 'data-t': text }, [bild ? dingBild(bild) : null, el('span', {}, text)]); ui.meldungen.appendChild(e); meldungLesen(text); if (l.length > 3) { ui.meldungen.removeChild(l[0]); }
  warte(2600 + text.length * 45, function () { e.classList.add('w-weg'); warte(400, function () { if (e.parentNode) { e.parentNode.removeChild(e); } }); });
}
var plusListe = [];
function plus(id, n) { var i, p; for (i = 0; i < plusListe.length; i++) { p = plusListe[i]; if (p.id === id && p.t < 0.8) { p.n += n; p.t = 0; p.e.lastChild.textContent = '+' + p.n; return; } } p = { id: id, n: n, t: 0, e: el('div.w-plus', {}, [dingBild(id), el('b', {}, '+' + n)]) }; ui.schilder.appendChild(p.e); plusListe.push(p); }

/* ---------- Gespräche ---------- */
/* zeilen: [wer, Laune, Text, Text zusätzlich für 10 bis 14] */
function rede(zeilen, danach) {
  var i = 0; zeilen = zeilen.filter(function (z) { return z && (z[2] || (gross() && z[3])); });
  function zeig() { var z = zeilen[i]; if (!z) { redeZu(); if (danach) { danach(); } return; } redeMalen(z[0], z[1], z[2] + (gross() && z[3] ? (z[2] ? ' ' : '') + z[3] : ''), [[i < zeilen.length - 1 || danach ? 'Weiter' : 'Alles klar!', function () { i++; zeig(); }]]); }
  zeig();
}
/* antworten: [[Text, Funktion, Bild], ...] */
function frage(wer, laune, text, antworten) { redeMalen(wer, laune, text, antworten.map(function (a) { return [a[0], function () { redeZu(); a[1](); }, a[2]]; }), true); }
/* Rätsel im Gespräch: falsche Antworten geben einen Hinweis, die richtige geht weiter */
function raetsel(wer, text, richtig, falsch, lob, danach) {
  var l = mischen([richtig].concat(falsch)); text = ab15(text);
  function stell(t, laune) { redeMalen(wer, laune, t, l.map(function (a) { return [a, function () { if (a === richtig) { ton('ja'); redeZu(); rede([[wer, 'strahlt', lob]], danach); } else { ton('nein'); l.splice(l.indexOf(a), 1); stell('Hm, das glaube ich nicht. ' + text, 'denkt'); } }]; }), true); }
  stell(text, 'denkt');
}
function hatGesicht(wer) { return !!LEUTE[wer] || !!GEGNER[wer] || ['zwick', 'plapper', 'tilda'].indexOf(wer) >= 0; }
function redeMalen(wer, laune, text, antworten, wahl) {
  text = ab15(text); antworten = antworten.map(function (a) { return [ab15(a[0]), a[1], a[2]]; }); var n = leuteName(wer), r = el('div.w-antworten' + (wahl && antworten.length > 1 ? '.w-wahl' : '')), npc = leuteFinden(wer), b, teile = redeTeile(wer, text, antworten, wahl); if (redeOffen && redeOffen.npc) { redeOffen.npc.redet = false; }
  leer(ui.rede); antworten.forEach(function (a) { b = knopf(a[0], a[1], wahl ? 'hell' : 'haupt'); if (a[2]) { b.insertBefore(dingBild(a[2]), b.firstChild); } r.appendChild(b); });
  ui.rede.appendChild(el('div.w-redekasten', {}, [el('div.w-gesicht', { html: hatGesicht(wer) ? gesicht(wer, laune) : '' }), el('div.w-redetext', {}, [n ? el('b.w-name', {}, n) : null, el('p', {}, satzSpannen(text)), r]), kannVorlesen() ? el('button.w-lesen', { type: 'button', 'aria-label': 'Vorlesen', klick: function () { lautsprecher(function () { vorlesen(teile); }); } }, bildEl('ton')) : null]));
  if (!hatGesicht(wer)) { ui.rede.querySelector('.w-gesicht').style.display = 'none'; }
  ui.rede.classList.add('w-da'); redeOffen = { npc: npc, antworten: antworten }; if (npc) { npc.redet = true; npc.redetBis = zeit + 1 + text.length * 0.045; schauZu(npc, ich.px, ich.pz); schauZu(ich, npc.px, npc.pz); }
  if (plapper && wer !== 'plapper') { plapperHoert(text); } laufRichtung = null; ich.weg = null; b = r.querySelector('button'); if (b && !finger) { b.focus({ preventScroll: true }); } if (spiel.vorlesen) { vorlesen(teile); }
}
function redeZu() { if (redeOffen && redeOffen.npc) { redeOffen.npc.redet = false; } redeOffen = null; ui.rede.classList.remove('w-da'); leer(ui.rede); schweig(); sperre = 0.15; bild.focus({ preventScroll: true }); }

/* ---------- Fenster ---------- */
function fenster(titel, inhalt, o) {
  o = o || {}; fensterZu(true); var k = el('div.w-fenster' + (o.breit ? '.w-breit' : ''), { role: 'dialog', 'aria-modal': 'true', 'aria-label': titel }, [el('div.w-fensterkopf', {}, [el('h2', { tabindex: '-1' }, titel), el('button.w-lautlesen', { type: 'button', 'aria-label': 'Vorlesen', klick: function () { lautsprecher(fensterLesen); } }, bildEl('ton')), o.fest ? null : el('button.w-schliessen', { type: 'button', 'aria-label': 'Schließen', klick: function () { ton('tipp'); fensterZu(); } }, bildEl('zu'))]), el('div.w-fensterinhalt', {}, inhalt)]);
  ui.fenster.appendChild(k); ui.fenster.classList.add('w-da'); fensterOffen = { neu: o.neu, zu: o.zu, fest: o.fest, leise: o.leise, e: k }; if (o.leise || !(stimme || fensterText(k).some(function (t) { return allesGesprochen('', t); }))) { k.querySelector('.w-lautlesen').style.display = 'none'; } laufRichtung = null; ich.weg = null; k.querySelector('h2').focus({ preventScroll: true }); return k;
}
function fensterZu(ersetzen) { var f = fensterOffen; if (!f) { return; } fensterOffen = null; leer(ui.fenster); ui.fenster.classList.remove('w-da'); schweig(); if (!ersetzen) { sperre = 0.15; bild.focus({ preventScroll: true }); if (f.zu) { f.zu(); } } }

/* Rucksack, Werkstatt und Notizen */
function rucksackZeigen(reiter, wieder) {
  var inhalt = el('div'), reihe = el('div.w-reiter', { role: 'tablist' }), k;
  function male() {
    leer(inhalt); leer(reihe); [['rucksack', 'Rucksack', 'rucksack'], ['werkstatt', 'Werkstatt', 'hammer'], ['notizen', 'Notizen', 'zettel'], ['album', 'Album', 'buch']].forEach(function (r) { reihe.appendChild(el('button.w-reiterknopf' + (r[0] === reiter ? '.w-an' : ''), { type: 'button', role: 'tab', 'aria-selected': String(r[0] === reiter), klick: function () { ton('tipp'); reiter = r[0]; male(); } }, [bildEl(r[2]), el('span', {}, r[1])])); });
    if (reiter === 'rucksack') { tascheMalen(); } else if (reiter === 'werkstatt') { werkstattMalen(inhalt, male); } else if (reiter === 'album') { albumMalen(inhalt); } else { notizenMalen(inhalt); }
  }
  function tascheMalen() {
    var g = Math.round(gewicht()), k = Object.keys(tasche), anteil = Math.min(100, g / (TRAGEN * 2) * 100);
    if (g) { inhalt.appendChild(el('div.w-last' + (g > TRAGEN ? '.w-schwer' : ''), {}, [el('div.w-lastbalken', {}, el('i', { style: 'width:' + anteil + '%' })), el('span', {}, g + ' Kilo. ' + (g > TRAGEN * 2 ? 'Viel zu schwer! Du kannst kaum laufen.' : g > TRAGEN ? 'Uff, ganz schön schwer. Du läufst langsam.' : 'Das trägst du leicht.'))])); }
    if (!k.length) { inhalt.appendChild(el('p.w-leise', {}, 'Dein Rucksack ist leer.')); return; }
    inhalt.appendChild(el('div.w-raster', {}, k.map(function (id) { return el('button.w-ding', { type: 'button', 'data-ding': id, 'aria-label': anzahl(id, habe(id)), klick: function () { ton('tipp'); dingZeigen(id, fensterOffen.e.querySelector('.w-fensterinhalt').scrollTop); } }, [dingBild(id), el('b', {}, String(habe(id))), el('span', {}, habe(id) === 1 ? DING[id].n : DING[id].m)]); })));
  }
  male(); fenster('Dein Rucksack', [reihe, inhalt], { breit: 1, neu: male, leise: 1 });
  /* Zurück aus dem Fenster zu einem Ding: gleiche Stelle, gleiches Ding */
  if (wieder) { fensterOffen.e.querySelector('.w-fensterinhalt').scrollTop = wieder[1]; k = inhalt.querySelector('[data-ding="' + wieder[0] + '"]'); if (k) { k.focus({ preventScroll: true }); } }
}
/* Ein Ding aus dem Rucksack in einem eigenen kleinen Fenster. Unter dem Raster hat man die Knöpfe auf dem Handy übersehen. Danach geht es zurück in den Rucksack */
function dingZeigen(id, stelle) {
  var d = DING[id], inhalt = el('div'), isst = !!ESSEN[id], spruch = '', name = d.n.charAt(0).toUpperCase() + d.n.slice(1);
  function ganzZu() { fensterOffen.zu = null; fensterZu(); }
  function zurueck() { fensterZu(); }
  function essen() { var h = kaempft() ? leben() : 0, n; aufessen(id); if (!habe(id)) { zurueck(); return; } n = kaempft() ? leben() - h : 0; spruch = !kaempft() ? 'Mmh, lecker! Jetzt läufst du ein bisschen schneller.' : n ? 'Das tat gut! ' + n + ' Leben zurück.' : 'Mmh, lecker!'; male(); }
  function male() {
    var v, m = maxLeben(), satt; leer(inhalt); if (!habe(id)) { inhalt.appendChild(knopf('Zurück', zurueck, 'haupt')); return; } v = kaempft() ? leben() : 0; satt = kaempft() && v >= m;
    inhalt.appendChild(el('div.w-lernkarte.w-einding', {}, [dingBild(id, '.w-riesig'), el('div', {}, [el('p', { role: 'status' }, (spruch ? spruch + ' ' : '') + dingSatz(id)), el('p.w-leise', {}, 'Du hast ' + anzahl(id, habe(id)) + '.'), isst && kaempft() ? el('div.w-wiefit', {}, [bildEl('herz'), lebensbalken(v, m)]) : null])]));
    inhalt.appendChild(el('div.w-reihe', {}, [
      isst ? knopf(id === 'limo' ? 'Austrinken' : 'Aufessen', essen, satt ? 'hell' : 'haupt') : null,
      d.block ? knopf('Zum Bauen nehmen', function () { waehle(id); ganzZu(); }, 'haupt') : null,
      id === 'drachen' ? knopf(D().fliegt ? 'Drachen einholen' : 'Steigen lassen', function () { if (D().fliegt) { drachenAus(); } else { drachenAn(); } ganzZu(); }, 'haupt') : null,
      knopf(isst ? 'Aufheben' : 'Zurück', zurueck, satt && isst ? 'haupt' : 'hell'),
      d.fund || d.werkzeug || d.fest || /^(bauplan|segel|wunschglas|bett|buch)$/.test(id) ? null : knopf('Eins weglegen', function () { if (!weglegen(id, 1)) { spruch = 'Hier ist kein Platz zum Weglegen.'; male(); return; } spruch = 'Das liegt jetzt neben dir am Boden.'; if (habe(id)) { male(); } else { zurueck(); } }, 'hell')
    ]));
  }
  male(); fenster(isst ? name + (id === 'limo' ? ' trinken?' : ' essen?') : name, [inhalt], { leise: 1, neu: male, zu: function () { rucksackZeigen('rucksack', [id, stelle]); } });
}
function aufessen(id) { var h; if (!gibWeg(id, 1)) { return; } flott = Math.max(flott, ESSEN[id]); ton('ja'); passiert('isst', id, 1); if (kaempft() && (h = heile(HEILT[id] || 2))) { zahlZeigen(ich.px, ich.py + 2, ich.pz, '+' + h, 'w-heil'); melde('Das tat gut! ' + h + ' Leben zurück.', id); return; } melde('Mmh, lecker! Jetzt läufst du ein bisschen schneller.', id); }
/* Was kann man mit dem Ding anfangen? */
function dingSatz(id) { var d = DING[id]; return d.waffe ? (id === 'schleuder' ? 'Schießt mit Kieselsteinen auf Gegner, die noch weg sind. Du benutzt sie von selbst.' : 'Schaden ' + WAFFEN.filter(function (w) { return w[0] === id; })[0][1] + '. Du kämpfst immer mit der stärksten Waffe, die du hast.') : d.schutz ? 'Jeder Treffer tut dir ' + RUESTUNG[id] * 10 + ' Prozent weniger weh, solange du ' + (d.der === 'die' ? 'sie' : 'ihn') + ' dabeihast.' : id === 'drachen' ? 'Bei gutem Wind steigt er bis über die Bäume.' : d.saat ? 'Pflanz ihn in ein Beet. In zwei Tagen ist er reif.' : ESSEN[id] ? (kaempft() ? 'Bringt dir ' + (HEILT[id] || 2) + ' Leben zurück. ' : 'Danach läufst du eine Weile schneller. ') + (d.tage ? 'Hält nur ' + (d.tage === 1 ? 'einen Tag' : zahlwort(d.tage) + ' Tage') + '.' : 'Hält lange.') : d.tage ? 'Hält nur ' + d.tage + ' Tage, dann verdirbt ' + (d.der === 'die' ? 'sie' : d.der === 'das' ? 'es' : 'er') + '.' : d.werkzeug ? 'Dein Werkzeug. Du benutzt es von selbst.' : d.kg > 4 ? 'Geht nie kaputt, ist aber furchtbar schwer.' : d.block ? 'Damit kannst du bauen.' : 'Hält lange.'; }
function werkstattMalen(inhalt, neu) {
  var nah = werkbankNah(); inhalt.appendChild(el('p.w-leise', {}, nah || endlos() ? 'Hier an der Werkbank kannst du alles bauen.' : 'Bretter und eine Werkbank gehen überall. Für alles andere musst du neben einer Werkbank stehen.'));
  inhalt.appendChild(el('div.w-rezepte', {}, REZEPT.concat(extraRezepte()).map(function (r) {
    var ok = kannBauen(r), z = Object.keys(r[2]).map(function (k) { var da = k === 'wolle' ? wolleGesamt() : habe(k); return el('span.w-zutat' + (da >= r[2][k] ? '' : '.w-fehlt'), {}, [dingBild(k === 'wolle' ? 'wolleweiss' : k), el('b', {}, Math.min(da, 99) + '/' + r[2][k])]); });
    return el('div.w-rezept' + (ok ? '' : '.w-geht-nicht'), {}, [dingBild(r[0]), el('div', {}, [el('b', {}, anzahl(r[0], r[1])), el('div.w-zutaten', {}, z)]), el('button.w-knopf.w-haupt', { type: 'button', disabled: !ok, 'aria-label': anzahl(r[0], r[1]) + ' herstellen', klick: function () { if (rezeptBauen(r)) { ton('holz'); passiert('stellt_her', r[0], r[1]); neu(); } } }, 'Bauen')]);
  })));
}
/* Das Sammelalbum: Was man schon einmal hatte, ist bunt, alles andere nur ein Schatten */
function albumMalen(inhalt) {
  var s = albumStand(); inhalt.appendChild(el('p.w-leise', {}, 'Du hast schon ' + s[0] + ' von ' + s[1] + ' Dingen entdeckt.'));
  albumGruppen().forEach(function (g) {
    var n = g[1].filter(entdeckt).length; inhalt.appendChild(el('h3', {}, g[0] + ': ' + n + ' von ' + g[1].length)); if (n < g[1].length) { inhalt.appendChild(el('p.w-leise.w-albumtipp', {}, g[2])); }
    inhalt.appendChild(el('div.w-raster', {}, g[1].map(function (id) { var da = entdeckt(id); return el('div.w-ding.w-albumding' + (da ? '' : '.w-geheim'), {}, [dingBild(id), el('span', {}, da ? DING[id].n : '?')]); })));
  });
}
function notizenMalen(inhalt) {
  var z = spiel.daten.zettel || {}, k = Object.keys(z);
  if (k.length && !geld.art) { inhalt.appendChild(el('h3', {}, 'Wer hat was?')); inhalt.appendChild(el('div.w-zettel', {}, k.map(function (w) { return el('div.w-zettelzeile', {}, [el('span.w-kopf', { html: gesicht(w) }), el('b', {}, LEUTE[w].name), el('span', {}, 'hat'), dingBild(z[w][0]), el('span', {}, 'und braucht'), dingBild(z[w][1])]); }))); }
  if (bittenListe()) { inhalt.appendChild(el('h3', {}, 'Wer braucht heute Hilfe?')); inhalt.appendChild(bittenListe()); }
  if (nebenListe()) { inhalt.appendChild(el('h3', {}, 'Nebenaufgaben')); inhalt.appendChild(nebenListe()); }
  if (kaempft() && codexListe()) { inhalt.appendChild(el('h3', {}, 'Gegner, die du kennst')); inhalt.appendChild(codexListe()); }
  if (spiel.gelernt.length) { inhalt.appendChild(el('h3', {}, 'Das weißt du jetzt')); spiel.gelernt.forEach(function (i) { var l = LERNKARTEN[i]; inhalt.appendChild(el('div.w-wissen', {}, [dingBild(l.bild), el('div', {}, [el('b', {}, l.titel), el('p', {}, kartenText(i)), erwachsen() && WISSEN[i] ? el('div.w-reihe', {}, [knopf('Mehr wissen', function () { mehrZeigen(i); }, 'hell', 'lupe'), (D().meister || {})[i] ? null : knopf('Meisterfrage', function () { fensterZu(true); meisterfrage(i); }, 'hell', 'stern')]) : null])])); }); }
  if (!k.length && !spiel.gelernt.length && !bittenListe() && !nebenListe()) { inhalt.appendChild(el('p.w-leise', {}, 'Noch steht hier nichts. Sprich mit den Leuten auf der Insel!')); }
}

/* Menü */
function menueZeigen() {
  var l = el('div.w-menue');
  l.appendChild(knopf('Weiterspielen', function () { fensterZu(); }, 'haupt', 'pfeil'));
  l.appendChild(knopf('Ton und Vorlesen', tonZeigen, 'hell', 'ton'));
  l.appendChild(knopf('Speichern', function () { if (speichern()) { gespeichertZeigen(); } else { fensterZu(); melde('Speichern geht hier leider nicht.', 'buch'); } }, 'hell', 'buch'));
  if (erwachsen() && MIT_KAMPF) { l.appendChild(knopf(D().friedlich ? 'Kämpfe einschalten' : 'Kämpfe ausschalten', function () { D().friedlich = D().friedlich ? 0 : 1; gegnerWeg(); fensterZu(); hudStand = {}; melde(D().friedlich ? 'Friedlich: Es kommen keine Gegner mehr.' : 'Achtung: Nachts und im Dunkeln kommen Gegner.', 'herz'); }, 'hell', 'herz')); }
  if (vollbildKann()) { l.appendChild(knopf(vollbildAn() ? 'Vollbild beenden' : 'Vollbild', function () { var an = !vollbildAn(); merken('voll', an ? 1 : 0); fensterZu(); vollbild(an); }, 'hell', 'vollbild')); }
  l.appendChild(knopf('So wird gespielt', hilfeZeigen, 'hell', 'fragekiste'));
  l.appendChild(knopf('Ich stecke fest!', function () { fensterZu(); befreien(); }, 'hell', 'krebs'));
  l.appendChild(knopf('Zum Anfang', function () { speichern(); zumAnfang(); }, 'hell', 'floss'));
  fenster('Pause', [l], { leise: 1 });
}
/* Nach dem Speichern: Wer mag, nimmt den Spielstand gleich als Datei mit */
function gespeichertZeigen() {
  fenster('Gespeichert', [el('p', {}, 'Gespeichert, nur auf diesem Gerät.'), el('p', {}, 'Als Datei kannst du den Spielstand aufheben oder auf ein anderes Gerät mitnehmen.'), el('div.w-reihe', {}, [knopf('Weiterspielen', function () { fensterZu(); }, 'haupt', 'pfeil'), knopf('Als Datei sichern', function () { var a = staende().filter(function (q) { return q.nr === platzNr; })[0], ok = !!a && sicherungGeben(a); fensterZu(); melde(ok ? 'Die Datei wird jetzt heruntergeladen. Du findest sie bei deinen Downloads.' : 'Das Sichern geht in diesem Browser leider nicht.', 'dateiab'); }, 'hell', 'dateiab')])]);
}
/* Schalter für die Ohren und die Wahl, was von selbst vorgelesen wird */
var VORLESEN = [[1, 'Alles', 'Gespräche, Ziele und Fenster'], [2, 'Nur Gespräche', 'Sobald jemand mit dir spricht'], [0, 'Nichts', 'Erst, wenn du auf den Lautsprecher tippst']];
function tonZeigen() {
  var inhalt = el('div');
  function schalter(text, an, bild, tun) { return el('button.w-schalter' + (an ? '.w-an' : ''), { type: 'button', role: 'switch', 'aria-checked': String(!!an), klick: function () { tun(); ton('tipp'); merkeWunsch(); male(); } }, [bildEl(bild), el('span', {}, text), el('i', { 'aria-hidden': 'true' })]); }
  function male() {
    leer(inhalt); inhalt.appendChild(schalter('Töne', laut, 'ton', function () { tonAn(!laut); })); inhalt.appendChild(schalter('Musik', musikWunsch, 'note', function () { musikWunsch = !musikWunsch; if (musikWunsch) { tonGeraet(); } }));
    if (kannVorlesen()) {
      inhalt.appendChild(el('h3', {}, 'Was soll von selbst vorgelesen werden?'));
      inhalt.appendChild(el('div.w-regeln', { role: 'radiogroup', 'aria-label': 'Was soll von selbst vorgelesen werden?' }, VORLESEN.map(function (v) { var an = +spiel.vorlesen === v[0]; return el('button.w-regel' + (an ? '.w-an' : ''), { type: 'button', role: 'radio', 'aria-checked': String(an), klick: function () { vorlesenAuf(v[0]); male(); } }, [el('b', {}, v[1]), el('span', {}, v[2])]); })));
    }
    inhalt.appendChild(el('div.w-reihe', {}, [knopf('Fertig', function () { fensterZu(); }, 'haupt')]));
  }
  male(); fenster('Ton und Vorlesen', [inhalt], { leise: 1 });
}
function befreien() {
  reitenAus(); D().tilda = null; if (tilda) { hinstellen(tilda, TILDAPLATZ[0], TILDAPLATZ[1]); }
  var o = spiel.daten.heim || INSEL().start, frei = o[2] && !istFest(o[0], o[2], o[1]) && !istFest(o[0], o[2] + 1, o[1]) && istFest(o[0], o[2] - 1, o[1]); hinstellen(ich, o[0], o[1], frei ? o[2] : undefined); ich.weg = null; vorhaben = null; schnittPruefen(ich.x, ich.y, ich.z, true); melde('Zwick hat dich befreit.', 'krebs');
}
function hilfeZeigen() {
  fenster('So wird gespielt', [el('div.w-hilfe', {}, [
    ['fuesse', 'Laufen', 'Tippe auf den Boden. Oder drück auf den Bildschirm und zieh dorthin, wohin du willst. Am Computer: Pfeiltasten oder W, A, S, D.'],
    ['hand', 'Machen', 'Tippe auf Leute, Äpfel, Bäume oder Muscheln. Am Computer: Leertaste für das, was vor dir ist.'],
    ['hammer', 'Bauen', 'Wähle unten einen Block und tippe dorthin, wo er hin soll. Möbel schauen zu dir. Mit „Drehen“ drehst du sie um.'],
    ['hacke', 'Abbauen', 'Halte den Finger lange auf einem Block. Am Computer geht auch die Taste X.'],
    ['schatzkarte', 'Karte', 'Zeigt die ganze Insel. Mit zwei Fingern oder dem Mausrad kommst du näher heran.'],
    ['ansicht', 'Ansicht drehen', 'Der Würfel mit dem Pfeil am Rand dreht die Ansicht. Es geht auch mit zwei Fingern. Am Computer: Taste Q.'],
    kaempft() ? [waffe()[0] || 'steinschwert', 'Kämpfen', 'Tippe einen Gegner an, dann schlägst du von selbst zu. Beim roten Ausrufezeichen gehst du schnell einen Schritt weg. Nachts und in der Höhle hilft Licht. Am Computer: Leertaste.'] : null,
    kaempft() ? ['herz', 'Leben', 'Tippe auf den Balken mit dem Herz, dann isst du etwas. In Ruhe erholst du dich auch von selbst.'] : null,
    kannVorlesen() ? ['ton', 'Vorlesen', 'Tippe auf den Lautsprecher, dann liest dir jemand den Text vor.'] : null,
    ['krebs', 'Zwick', 'Du weißt nicht weiter? Tippe oben auf dein Ziel oder auf Zwick. Der Krebs läuft dir überallhin nach.']
  ].filter(Boolean).map(function (h) { return el('div.w-hilfezeile', {}, [dingBild(h[0]), el('div', {}, [el('b', {}, h[1]), el('p', {}, h[2])])]); })), knopf('Alles klar!', function () { fensterZu(); }, 'haupt')]);
}
