/* ---------- Tauschen und Bezahlen ----------
   Am Anfang gibt es kein Geld: Jeder nimmt nur, was er gerade braucht. Später haben alle eine Kasse mit Streifenmuscheln.
   Die Preise hängen daran, wie viele Muscheln es auf der Insel gibt. */
var geld = { art: null, basis: 100, kassen: {}, stufe: 1, verlauf: [], glas: 0, buch: 0 };
/* Wer gibt was wofür? gibt und will: [Ding, Anzahl] */
var TAUSCH = {
  k: { ada: { gibt: ['brot', 1], will: ['apfel', 6] }, jonte: { gibt: ['fisch', 1], will: ['brot', 1] }, wolle: { gibt: ['muetze', 1], will: ['fisch', 1] }, ben: { gibt: ['axt', 1], will: ['muetze', 1] } },
  g: { ada: { gibt: ['brot', 1], will: ['apfel', 8] }, lin: { gibt: ['topf', 1], will: ['brot', 1] }, jonte: { gibt: ['fisch', 1], will: ['topf', 1] }, tarik: { gibt: ['seil', 1], will: ['fisch', 1] }, wolle: { gibt: ['muetze', 1], will: ['seil', 1] }, ben: { gibt: ['axt', 1], will: ['muetze', 1] } }
};
var WOLLETAUSCH = { gibt: ['wolleweiss', 3], will: ['blume', 5] };
function angebot(id) {
  if (geld.art) { return null; } if (id === 'wolle' && habe('axt')) { return WOLLETAUSCH; }
  var a = nachStufe(TAUSCH)[id]; if (!a || habe('axt')) { return null; } return a;
}
var NEINDANKE = {
  apfel: { ben: 'Äpfel? Davon habe ich selbst genug.', mila: 'Äpfel? Ich habe doch einen ganzen Garten voll!', '': 'Äpfel mag ich gerade nicht.' }, brot: { ada: 'Brot? Ich bin doch die Bäckerin!', '': 'Danke, ich bin satt.' },
  fisch: { jonte: 'Den habe ich doch selbst gefangen!', '': 'Fisch? Puh, der riecht mir zu sehr.' }, muetze: { wolle: 'Die habe ich doch selbst gestrickt!', '': 'Danke, mir ist warm genug.' }, seil: { '': 'Ein Seil? Was soll ich damit?' }, topf: { '': 'Einen Topf habe ich schon.' },
  muschel: { '': 'Hübsch! Aber was soll ich mit einer Muschel?' }, blume: { '': 'Wie nett! Aber ich brauche gerade keine Blumen.' }, beeren: { '': 'Lecker, aber ich brauche etwas anderes.' }, stock: { '': 'Ein Stock? Die liegen doch überall herum.' }, kiesel: { '': 'Ein Kieselstein? Davon ist der Strand voll.' }, seestern: { '': 'Der ist hübsch, aber ich brauche ihn nicht.' }, palmblatt: { '': 'Palmblätter? Die wachsen hier an jeder Ecke.' }, axt: { '': 'Behalte die Axt lieber, die brauchst du noch!' }
};
function neinDanke(id, ding) { var n = NEINDANKE[ding]; return n ? n[id] || n[''] : 'Das brauche ich gerade nicht.'; }
function akk(id, n) { var d = DING[id]; return n > 1 ? (ZAHLWORT[n] || n) + ' ' + d.m : (d.der === 'der' ? 'einen ' : d.der === 'die' ? 'eine ' : 'ein ') + d.n; }

/* Tauschfenster: Das Kind bietet etwas aus dem Rucksack an und hört, ob es gebraucht wird */
function tauschen(id) {
  var a = angebot(id), inhalt = el('div'), spruch = '', gut = false; if (!a) { return; }
  merkeZettel(id, a.gibt[0], a.will[0]);
  function male() {
    leer(inhalt); inhalt.appendChild(el('div.w-tauschkopf', {}, [el('span.w-kopf.w-grosskopf', { html: gesicht(id, gut ? 'strahlt' : spruch ? 'denkt' : 'froh') }), el('div.w-spruch' + (gut ? '.w-gut' : ''), { role: 'status' }, spruch || 'Ich gebe dir ' + akk(a.gibt[0], a.gibt[1]) + '. Aber ich brauche dafür ' + akk(a.will[0], a.will[1]) + '.')]));
    if (gut) { inhalt.appendChild(knopf('Danke!', function () { fensterZu(); }, 'haupt')); inhalt.querySelector('button').focus(); return; }
    inhalt.appendChild(el('div.w-handel', {}, [el('div.w-seite', {}, [el('span', {}, 'Du gibst'), dingBild(a.will[0], '.w-gross'), el('b', {}, habe(a.will[0]) + ' von ' + a.will[1])]), bildEl('tausch', '.w-gross'), el('div.w-seite', {}, [el('span', {}, 'Du bekommst'), dingBild(a.gibt[0], '.w-gross'), el('b', {}, anzahl(a.gibt[0], a.gibt[1]))])]));
    var k = Object.keys(tasche); if (!k.length) { inhalt.appendChild(el('p.w-leise', {}, 'Dein Rucksack ist leer. Du hast nichts zum Tauschen.')); return; }
    inhalt.appendChild(el('p.w-leise', {}, 'Was bietest du an?')); inhalt.appendChild(el('div.w-raster', {}, k.map(function (d) { return el('button.w-ding', { type: 'button', 'aria-label': anzahl(d, habe(d)) + ' anbieten', klick: function () { biete(d); } }, [dingBild(d), el('b', {}, String(habe(d))), el('span', {}, habe(d) === 1 ? DING[d].n : DING[d].m)]); })));
  }
  function biete(d) {
    if (d !== a.will[0]) { ton('nein'); spruch = neinDanke(id, d); spiel.daten.absagen = (spiel.daten.absagen || 0) + 1; male(); return; }
    if (habe(d) < a.will[1]) { ton('nein'); spruch = 'Das ist ein guter Anfang! Aber ich brauche ' + akk(a.will[0], a.will[1]) + '. Du hast erst ' + habe(d) + '.'; male(); return; }
    gibWeg(d, a.will[1]); nimmAuf(a.gibt[0], a.gibt[1]); spiel.tausche++; spiel.daten.kette = (spiel.daten.kette || 0) + 1; gut = true; ton('ja'); spruch = 'Abgemacht! Hier hast du ' + akk(a.gibt[0], a.gibt[1]) + '.'; male(); passiert('tauscht', a.gibt[0], a.gibt[1]);
  }
  male(); fenster('Tauschen mit ' + LEUTE[id].name, [inhalt], { neu: function () { if (!gut) { male(); } } });
}
function merkeZettel(id, hat, will) { var z = spiel.daten.zettel || (spiel.daten.zettel = {}); if (!z[id]) { z[id] = [hat, will]; passiert('erfaehrt', id, 1); } }

/* ---------- Läden: erst wenn die Insel Geld hat ----------
   verkauft: [Ding, Stück, Preis], kauft: [Ding, Stück, Preis]. Preise gelten, solange die Muschelmenge gleich bleibt */
var LADEN = {
  ada: { verkauft: [['brot', 1, 2]], kauft: [['apfel', 3, 1], ['beeren', 6, 1]] },
  ben: { verkauft: [['hacke', 1, 12], ['schaufel', 1, 6], ['laterne', 2, 4], ['tuer', 1, 2]], kauft: [['holz', 3, 2], ['kohle', 4, 2]] },
  wolle: { verkauft: [['segel', 1, 18], ['wolleweiss', 3, 2], ['muetze', 1, 6]], kauft: [['blume', 5, 2]] },
  jonte: { verkauft: [['fisch', 1, 3]], kauft: [['glitzer', 1, 2], ['stein', 6, 2]] },
  tarik: { verkauft: [['seil', 1, 4]], kauft: [['bretter', 10, 2], ['brot', 1, 1]] },
  lin: { verkauft: [['glas', 4, 2], ['topf', 1, 4]], kauft: [['seestern', 2, 1], ['kiesel', 4, 1]] },
  mila: { verkauft: [['apfel', 3, 1]], kauft: [['fisch', 1, 2]] },
  klunker: { verkauft: [], kauft: [] }
};
var EINMAL = { hacke: 1, schaufel: 1, segel: 1, axt: 1, angel: 1 };
/* Jede Insel hat ihr eigenes Geld: Muscheln oder Perlen. In Kapitel 3 steht hier auch einmal etwas anderes zur Probe */
function geldDa() { return geld.art === 'muschel' || geld.art === 'perle' || geld.art === 'stern'; }
function muenze() { return geld.art === 'perle' || geld.art === 'stern' ? geld.art : 'muschel'; }
function brotPreis() { return preis(LADEN.ada ? LADEN.ada.verkauft[0][2] : 2); }
function geldmenge() { var k, s = habe(muenze()) + geld.glas + geld.buch; for (k in geld.kassen) { s += geld.kassen[k]; } return s; }
function preis(p) { return Math.max(1, Math.round(p * geld.stufe)); }
function geldStart(jeder) { var k; geld.art = 'muschel'; geld.kassen = {}; for (k in LADEN) { geld.kassen[k] = jeder; } nimmAuf('muschel', jeder); geld.basis = geldmenge(); geld.stufe = 1; geld.verlauf = [[spiel.tag, preis(2)]]; }
function geldRein() { /* Funde vom Strand liegen schon im Rucksack, die Preise folgen von selbst */ }
/* Die Preise laufen der Muschelmenge langsam hinterher */
function geldTick(dt) { if (!geldDa()) { return; } var z = geldmenge() / geld.basis, a = spiel.daten.preisruhe ? 0 : 1 - Math.exp(-dt / 70); if (Math.abs(z - 1) < 0.12) { z = 1; } geld.stufe += (z - geld.stufe) * a; }
/* Nachts kaufen die Leute untereinander ein, danach ist keine Kasse ganz leer */
function geldNacht() { var k, s = 0, n = 0; if (!geldDa()) { return; } for (k in geld.kassen) { s += geld.kassen[k]; n++; } for (k in geld.kassen) { geld.kassen[k] = Math.round(geld.kassen[k] * 0.4 + s / n * 0.6); } geld.stufe = Math.abs(geldmenge() / geld.basis - 1) < 0.12 ? 1 : geldmenge() / geld.basis; geld.verlauf.push([spiel.tag, brotPreis()]); if (geld.verlauf.length > 12) { geld.verlauf.shift(); } }
function geldBild() { return DING[muenze()].bild || muenze(); }
function geldName() { return DING[muenze()].m === 'Streifenmuscheln' ? 'Muscheln' : DING[muenze()].m; }
function geldAnzeige() { return geldDa() ? muenze() + '|' + tausend(habe(muenze())) : geld.art ? geld.art + '|' + tausend(habe(geld.art)) : ''; }

function ladenZeigen(id) {
  var inhalt = el('div'), L = kaempft() && KAMPFWAREN[spiel.insel] && KAMPFWAREN[spiel.insel][id] ? { verkauft: LADEN[id].verkauft.concat(KAMPFWAREN[spiel.insel][id]), kauft: LADEN[id].kauft } : LADEN[id], spruch = '', M = muenze();
  function male() {
    leer(inhalt); var kasse = geld.kassen[id];
    inhalt.appendChild(el('div.w-tauschkopf', {}, [el('span.w-kopf.w-grosskopf', { html: gesicht(id) }), el('div.w-spruch', { role: 'status' }, spruch || begruessung(id))]));
    inhalt.appendChild(el('div.w-kassen', {}, [el('span', {}, [bildEl(geldBild()), el('b', {}, 'Du: ' + tausend(habe(M)))]), el('span', {}, [bildEl(geldBild()), el('b', {}, LEUTE[id].name + ': ' + tausend(kasse))])]));
    function zeile(w, kaufen) {
      var p = preis(w[2]), n = w[1], da = kaufen ? habe(M) >= p : habe(w[0]) >= n && kasse >= p, alt = kaufen && Math.round(w[2]) < p;
      return el('div.w-ware', {}, [dingBild(w[0]), el('div', {}, [el('b', {}, anzahl(w[0], n)), kaufen ? (alt ? el('small', {}, 'früher ' + w[2]) : null) : el('small', {}, 'du hast ' + habe(w[0]))]), el('span.w-preis' + (alt ? '.w-teurer' : ''), {}, [bildEl(geldBild()), el('b', {}, String(p))]), el('button.w-knopf.' + (kaufen ? 'w-haupt' : 'w-hell'), { type: 'button', disabled: !da, 'aria-label': anzahl(w[0], n) + (kaufen ? ' kaufen für ' : ' verkaufen für ') + anzahl(M, p), klick: function () { handeln(w, p, kaufen); } }, kaufen ? 'Kaufen' : 'Verkaufen')]);
    }
    var v = L.verkauft.filter(function (w) { return !(EINMAL[w[0]] && habe(w[0])) && !(w[0] === 'segel' && (spiel.daten.segelWeg || spiel.kapitel !== 6)); });
    if (v.length) { inhalt.appendChild(el('h3', {}, 'Das kannst du kaufen')); v.forEach(function (w) { inhalt.appendChild(zeile(w, true)); }); }
    if (L.kauft.length) { inhalt.appendChild(el('h3', {}, 'Das kauft ' + LEUTE[id].name + ' dir ab')); L.kauft.forEach(function (w) { inhalt.appendChild(zeile(w, false)); }); }
  }
  function handeln(w, p, kaufen) {
    if (kaufen) { if (!gibWeg(M, p)) { return; } geld.kassen[id] += p; nimmAuf(w[0], w[1]); spiel.kaeufe++; spruch = ['Bitte schön!', 'Viel Freude damit!', 'Hier, für dich!'][spiel.kaeufe % 3]; ton('ja'); passiert('kauft', w[0], w[1]); } else { if (habe(w[0]) < w[1] || geld.kassen[id] < p) { return; } gibWeg(w[0], w[1]); geld.kassen[id] -= p; nimmAuf(M, p); spruch = geld.kassen[id] < 1 ? 'Danke! Jetzt ist meine Kasse leer. Kauf doch mal etwas bei uns, dann kommen die ' + geldName() + ' zurück.' : 'Danke, das kann ich gut gebrauchen!'; ton('muschel'); passiert('verkauft', w[0], w[1]); }
    male();
  }
  male(); fenster('Bei ' + LEUTE[id].name, [inhalt], { neu: male });
}
function begruessung(id) { var s = geld.stufe; if (s > 1.4 && LADEN[id].verkauft.length) { return id === 'ada' ? 'Alle haben jetzt so viele ' + geldName() + '. Darum kostet mein Brot mehr als früher.' : 'Die Preise sind gestiegen. Auch ich muss für alles mehr bezahlen.'; } if (spiel.insel === 3) { return GRUSS4[id]; } return { ada: 'Frisches Brot! Und für Äpfel zahle ich gut.', ben: 'Schau dich um! Gutes Werkzeug hält lange.', wolle: 'Willkommen! Bei mir ist alles aus guter Wolle.', jonte: 'Frischer Fisch, heute Morgen gefangen!', tarik: 'Seile, stark wie ein Wal!', lin: 'Ich sammle Schönes vom Strand. Hast du etwas für mich?', mila: 'Die süßesten Äpfel der Insel!', klunker: spiel.insel ? 'Beste Ware! Etwas teurer, aber dafür von mir!' : 'Was willst du?', noa: spiel.insel === 2 ? 'Für Drachen brauche ich immer Nachschub!' : 'Orangen, frisch vom Baum! Und für Federn zahle ich gut.', yara: 'Samen, Samen, Samen! Und deine Ernte kaufe ich dir gern ab.', ota: 'Glitzersteine? Die brauche ich für die Turmuhr!', sami: 'Willkommen! Was darf ich wechseln?', taler: 'Guten Tag! Bei mir ist dein Geld gut aufgehoben.', rosa: 'Hier gibt es alles für den Bau!' }[id]; }

/* Die Preistafel auf dem Markt */
function tafelZeigen(preise) {
  var inhalt = [], v, m, viele = geldName(); if (!geldDa()) { melde(geld.art ? 'Ein Brot kostet heute ' + anzahl(geld.art, spiel.daten.probepreis || 5) + '.' : 'Auf der Tafel steht noch nichts. Es gibt ja kein Geld.', 'zettel'); return; }
  if (preise !== true) { fenster('Die Tafel', [el('h3.w-oben0', {}, 'Wer braucht heute Hilfe?'), bittenListe(), el('div.w-reihe', {}, [knopf('Alles klar!', function () { fensterZu(); }, 'haupt'), knopf('Preise ansehen', function () { tafelZeigen(true); }, 'hell', 'brot')])]); return; }
  v = geld.verlauf.concat([[spiel.tag, brotPreis()]]).filter(function (p, i, a) { return !a[i + 1] || a[i + 1][0] !== p[0]; }).slice(-8); m = Math.max.apply(null, v.map(function (p) { return p[1]; }));
  inhalt.push(el('p', {}, 'So viele ' + viele + ' kostet ein Brot:')); inhalt.push(el('div.w-kurve', {}, v.map(function (p) { return el('div.w-saeule', {}, [el('b', {}, String(p[1])), el('i', { style: 'height:' + (20 + 90 * p[1] / m) + 'px' }), el('span', {}, 'Tag ' + p[0])]); })));
  inhalt.push(el('div.w-kassen', {}, [el('span', {}, [bildEl(geldBild()), el('b', {}, tausend(geldmenge()) + ' ' + viele + (INSEL().all ? ' in der Sternenwelt' : ' auf der Insel'))]), el('span', {}, [bildEl('brot'), el('b', {}, 'jeden Tag 30 Brote')])])); inhalt.push(knopf('Alles klar!', function () { fensterZu(); }, 'haupt')); fenster('Die Preistafel', inhalt);
}
