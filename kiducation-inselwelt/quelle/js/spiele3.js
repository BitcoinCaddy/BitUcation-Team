/* ---------- Die Spiele der Schildkröteninsel ----------
   Wechselstube, Drachenwerkstatt, Bank, Garten, Sturmtopf und Münzturm. Zahlen und Texte wie an den Orten 13 bis 18 der ersten Kinderwelt.
   Wechselstube, Bank, Garten, Drachen und das Reiten auf Tilda bleiben auch nach der Geschichte und im freien Spiel. */
function regler(bildname, text, wertText, runter, hoch, aus1, aus2) { return el('div.w-regler', {}, [el('span', {}, [bildEl(bildname), el('b', {}, text)]), el('div', {}, [anzahlKnopf('−', 'Weniger', runter, aus1), el('strong', {}, String(wertText)), anzahlKnopf('+', 'Mehr', hoch, aus2)])]); }
function kopfzeile(id, laune, text, gut) { return el('div.w-tauschkopf', {}, [el('span.w-kopf.w-grosskopf', { html: gesicht(id, laune) }), el('div.w-spruch' + (gut ? '.w-gut' : ''), { role: 'status' }, text)]); }
function wieLeute(a) { return { name: 'Du', haut: a.haut, haar: a.haar, kleid: a.kleid, rand: a.rand, art: a.art, hose: a.hose, kappe: a.kappe }; }
function meinGesicht(laune) { WER.ich = wieLeute(aussehen); return gesicht('ich', laune); }
function blockBild(name) { return BILD[name] ? bildEl(name) : el('span.w-bild', { 'aria-hidden': 'true' }, el('img', { src: wuerfelBild(B[name]), alt: '' })); }
function perlenLohn(n) { nimmAuf('perle', n); plus('perle', n); geld.basis += n; } /* Lohn aus der Geschichte soll die Preise auf der Insel nicht hochtreiben */
function zahlwort(n, f) { return n === 1 ? (f ? 'eine' : 'ein') : ZAHLWORT[n] || String(n); }

/* ---------- Tilda ---------- */
var TILDASPRUCH = ['Immer mit der Ruhe! Wer langsam geht, sieht mehr.', 'Ich bin 150 Jahre alt. Und kein bisschen eilig.', 'Von oben sieht unsere Insel aus wie ich. Schau mal auf die Karte!', 'Früher haben die Leute hier mit Fischen bezahlt. Das hat vielleicht gerochen!', 'Mein Haus habe ich immer dabei. Sehr praktisch.'];
function tildaFragen() {
  var s = jetzt(), a = []; if (s && s.spricht && s.spricht.tilda) { s.spricht.tilda(); return; }
  if (darfReiten()) { a.push(['Darf ich auf dir reiten?', aufsteigen, 'schildkroete']); } a.push(['Erzähl mir etwas!', function () { D().tildaspruch = ((D().tildaspruch || 0) + 1) % TILDASPRUCH.length; rede([['tilda', '', TILDASPRUCH[D().tildaspruch]]]); }, 'sprechblase'], ['Tschüss!', function () { }, 'hand']); frage('tilda', '', 'Guten Tag, kleines Menschenkind!', a);
}

/* ---------- Kapitel 14: Wechselstube ----------
   Für wie viele Muscheln gibt es eine Perle? Der Kurs ändert sich von Tag zu Tag. Bei den Großen kostet die Perle eine Muschel mehr, als man zurückbekommt */
function kursHeute() { if (!spiel.frei && spiel.kapitel < 14) { return { kauf: 2, zurueck: 2 }; } var k = hasch(spiel.tag, 7, 301) > 0.62 ? 3 : 2; return { kauf: gross() ? k + 1 : k, zurueck: k }; }
function samiKasse() { var d = D(); if (!d.sami || d.sami.tag !== spiel.tag) { d.sami = { tag: spiel.tag, perle: 40, muschel: 60 }; } return d.sami; }
function wechselZeigen() {
  var s = jetzt(), n = 1, hin = true, inhalt = el('div'), k = kursHeute(), spruch = '', gut = false; if (s && s.wechselt) { s.wechselt(); return; }
  if (spiel.insel !== 2) { return; }
  function max() { var c = samiKasse(); return hin ? Math.min(Math.floor(habe('muschel') / k.kauf), c.perle) : Math.min(habe('perle'), Math.floor(c.muschel / k.zurueck)); }
  function male() {
    var m = max(), je = hin ? k.kauf : k.zurueck; n = klemme(n, 1, Math.max(1, m)); leer(inhalt);
    inhalt.appendChild(kopfzeile('sami', gut ? 'strahlt' : 'froh', spruch || (hin ? 'Heute bekommst du für ' + zahlwort(je) + ' Muscheln eine Perle.' : 'Heute gebe ich dir für eine Perle ' + zahlwort(je) + ' Muscheln.'), gut));
    inhalt.appendChild(el('div.w-kursreihe', {}, [[true, 'Muscheln in Perlen'], [false, 'Perlen in Muscheln']].map(function (r) { return el('button.w-knopf.' + (hin === r[0] ? 'w-haupt' : 'w-hell'), { type: 'button', 'aria-pressed': String(hin === r[0]), klick: function () { ton('tipp'); hin = r[0]; n = 1; spruch = ''; gut = false; male(); } }, r[1]); })));
    inhalt.appendChild(el('div.w-handel', {}, [el('div.w-seite', {}, [el('span', {}, 'Du gibst'), bildEl(hin ? 'muschel' : 'perle', '.w-gross'), el('b', {}, String(hin ? n * je : n))]), bildEl('tausch', '.w-gross'), el('div.w-seite', {}, [el('span', {}, 'Du bekommst'), bildEl(hin ? 'perle' : 'muschel', '.w-gross'), el('b', {}, String(hin ? n : n * je))])]));
    if (!m) { inhalt.appendChild(el('p.w-brief', {}, hin ? 'Dafür hast du zu wenige Muscheln. Du brauchst mindestens ' + zahlwort(je) + '.' : habe('perle') ? 'Sami hat für heute keine Muscheln mehr. Komm morgen wieder!' : 'Du hast keine Perlen.')); } else { inhalt.appendChild(regler('perle', hin ? 'Wie viele Perlen?' : 'Wie viele Perlen gibst du?', n, function () { n--; spruch = ''; gut = false; male(); }, function () { n++; spruch = ''; gut = false; male(); }, n < 2, n >= m)); }
    inhalt.appendChild(el('p.w-leise', {}, 'Du hast ' + anzahl('muschel', habe('muschel')) + ' und ' + anzahl('perle', habe('perle')) + '.' + (k.kauf > k.zurueck ? ' Beim Zurücktauschen bekommst du nur ' + zahlwort(k.zurueck) + ' Muscheln für eine Perle. Vom Unterschied lebt die Wechselstube.' : '')));
    inhalt.appendChild(el('div.w-reihe', {}, [m ? knopf('Wechseln', wechseln, 'haupt') : null, knopf('Fertig', function () { fensterZu(); }, 'hell')]));
  }
  function wechseln() {
    var je = hin ? k.kauf : k.zurueck, c = samiKasse(), k0; if (n > max()) { return; } /* Perlen kommen zuerst aus Samis Kasse, der Rest von außerhalb. So bleiben die Preise auf der Insel gleich */ if (hin) { gibWeg('muschel', n * je); nimmAuf('perle', n); c.perle -= n; c.muschel += n * je; } else { gibWeg('perle', n); nimmAuf('muschel', n * je); c.muschel -= n * je; c.perle += n; }
    k0 = geld.kassen.sami || 0; if (hin) { geld.kassen.sami = Math.max(0, k0 - n); geld.basis += n - Math.min(k0, n); } else { geld.kassen.sami = k0 + n; } ton('muschel'); gut = true; spruch = 'Bitte schön! ' + (hin ? anzahl('muschel', n * je) + ' gegen ' + anzahl('perle', n) : anzahl('perle', n) + ' gegen ' + anzahl('muschel', n * je)) + '.'; passiert('wechselt', hin ? 'perle' : 'muschel', n); male();
  }
  male(); fenster('Samis Wechselstube', [inhalt]);
}
/* Das Kind steht selbst hinter dem Tisch. hat: so viel legt der Kunde hin, je: so viel davon gibt es für eine Perle, zurueck: Perlen werden zu Muscheln */
var KUNDEN = {
  k: [
    { hat: 4, je: 2, sagt: 'Ich habe 4 Muscheln. Wie viele Perlen bekomme ich dafür?' }, { hat: 10, je: 2, sagt: 'Ich habe 10 Muscheln dabei. Was gibst du mir?' },
    { hat: 12, je: 3, sagt: 'Ich habe 12 Muscheln. Gestern hätte ich dafür 6 Perlen bekommen.', neu: 'Der Kurs hat sich geändert! Heute wollen sehr viele Leute Perlen haben. Darum kostet eine Perle jetzt drei Muscheln.' },
    { hat: 3, je: 3, zurueck: 1, sagt: 'Ich fahre nach Hause und habe noch 3 Perlen. Dafür hätte ich gern wieder Muscheln.', neu: 'Jetzt geht es andersherum: Für jede Perle gibst du Muscheln zurück.' }
  ],
  g: [
    { hat: 14, je: 2, sagt: 'Ich habe 14 Muscheln dabei. Was gibst du mir?' }, { hat: 20, je: 5, paar: 2, ding: 'feder', sagt: 'Ich habe nur Federn. Hier sind 20 Stück!', neu: 'Federn haben einen anderen Kurs: Für 5 Federn gibt es 2 Perlen.' },
    { hat: 18, je: 3, sagt: 'Ich habe 18 Muscheln. Gestern hätte ich dafür 9 Perlen bekommen.', neu: 'Der Kurs hat sich geändert! Heute wollen sehr viele Leute Perlen haben. Wovon viele etwas haben wollen, das wird teurer.' },
    { hat: 6, je: 3, zurueck: 1, sagt: 'Ich fahre nach Hause und habe noch 6 Perlen. Dafür hätte ich gern wieder Muscheln.', neu: 'Jetzt geht es andersherum: Für jede Perle gibst du Muscheln zurück.' }
  ]
};
/* Alles, was der Kunde hinlegt. Nach einer falschen Antwort liegt es in Haufen, dann kann man abzählen */
function haufenBild(c, ding, gruppen) {
  var l = el('div.w-haufen' + (gruppen ? '.w-gruppen' : ''), { 'aria-hidden': 'true' }), i, k, h = null;
  for (i = 0; i < c.hat; i++) { if (!h || gruppen && (c.zurueck || i % c.je === 0)) { h = el('span'); l.appendChild(h); } h.appendChild(bildEl(ding)); if (c.zurueck && gruppen) { h.appendChild(el('b', {}, '=')); for (k = 0; k < c.je; k++) { h.appendChild(bildEl('muschel')); } } }
  return l;
}
function kundeZeigen(danach) {
  var l = KUNDEN[spiel.stufe], i = D().kunde || 0, c = l[i], soll = c.zurueck ? c.hat * c.je : c.hat / c.je * (c.paar || 1), gibt = c.zurueck ? 'muschel' : 'perle', nimmt = c.zurueck ? 'perle' : c.ding || 'muschel', n = 0, inhalt = el('div'), text = c.sagt, gut = false, falsch = false, g = gaeste[0]; WER.gast = wieLeute(g ? g.wer : gastAussehen());
  function male() {
    leer(inhalt); inhalt.appendChild(kopfzeile('gast', gut ? 'strahlt' : falsch ? 'denkt' : 'froh', text, gut)); inhalt.appendChild(haufenBild(c, nimmt, falsch || gut));
    if (c.neu && !gut && !falsch) { inhalt.appendChild(el('p.w-brief', {}, c.neu)); }
    inhalt.appendChild(el('div', {}, el('div.w-kurstafel', { 'aria-label': 'Kurstafel' }, [el('b', {}, 'Heute'), el('span', {}, [String(c.je), bildEl(c.zurueck ? 'muschel' : nimmt), ' = ', String(c.paar || 1), bildEl('perle')])])));
    if (gut) { inhalt.appendChild(knopf('Weiter', function () { fensterZu(true); D().kunde = i + 1; hudStand.stand = null; if (g) { g.zustand = 'geht'; g.jubel = 0.9; g.pause = 0.9; } danach(); }, 'haupt')); return; }
    inhalt.appendChild(regler(gibt, 'So viele gibst du:', n, function () { n--; male(); }, function () { n++; male(); }, n < 1, n > 29));
    inhalt.appendChild(knopf('Hier, bitte!', function () {
      if (n === soll) { ton('ja'); gut = true; text = 'Danke! Genau richtig.'; } else { ton('nein'); falsch = true; text = (n < soll ? 'Hm, das ist zu wenig.' : 'Oh, das ist zu viel!') + ' ' + (c.zurueck ? 'Für jede Perle gibt es ' + zahlwort(c.je) + ' Muscheln.' : c.paar ? 'Auf jedem Haufen liegen 5 Federn. Für jeden Haufen gibt es 2 Perlen.' : 'Auf jedem Haufen liegen ' + zahlwort(c.je) + ' Muscheln. Für jeden Haufen gibt es eine Perle.'); } male();
    }, 'haupt'));
  }
  male(); fenster('Kunde ' + (i + 1) + ' von ' + l.length, [inhalt], { fest: 1 });
}
/* Kunden kommen vom Hafen herauf und stellen sich vor den Tisch */
function kundeKommt() { var g = laeufer(48, 52, { wer: gastAussehen(), nr: 90 + (D().kunde || 0), zustand: 'kommt', art: 'kunde', eigen: spiel.tag + (D().kunde || 0), pause: 0 }); gaeste = [g]; gastWeg(g, [54, 50]); }
function kundeTick(g, dt) {
  var p; bewege(g, dt); if (g.jubel > 0) { g.jubel -= dt; g.tut = 'jubelt'; } else { g.tut = ''; } if (g.t < 1) { return; } if (g.weg && g.weg.length) { p = g.weg.shift(); if (!schritt(g, p[0] - g.x, p[2] - g.z, 4.4)) { g.weg = null; } return; }
  g.lauf = Math.max(0, g.lauf - dt * 6); g.pause -= dt; if (g.pause > 0) { return; } if (g.zustand === 'kommt') { g.zustand = 'wartet'; g.zielDreh = Math.PI; } else if (g.zustand === 'geht') { g.zustand = 'weg'; gastWeg(g, [48, 52]); } else if (g.zustand === 'weg') { g.zustand = 'fort'; }
}

/* ---------- Kapitel 15: Drachenwerkstatt ----------
   Wie viele Drachen schafft jeder in einer Stunde, in der Reihenfolge der Stationen */
var STATION = { st_schneiden: ['Schneiden', 'schere'], st_kleben: ['Kleben', 'leim'], st_malen: ['Malen', 'pinsel'], st_knoten: ['Knoten', 'seil'] };
var TEAM = {
  k: { stationen: ['st_schneiden', 'st_malen', 'st_knoten'], leute: { wolle: [3, 1, 2], lin: [1, 3, 1], ben: [2, 1, 3] } },
  g: { stationen: ['st_schneiden', 'st_kleben', 'st_malen', 'st_knoten'], leute: { wolle: [6, 4, 2, 3], noa: [5, 5, 2, 4], lin: [3, 2, 3, 2], ben: [6, 3, 1, 5] } }
};
var werkstatt = null;
function stationOrt(s) { var i; for (i = 0; i < 4; i++) { if (STATIONEN[i][0] === s) { return [STATIONEN[i][1], STATIONZ]; } } return null; }
/* Allein: von Tisch zu Tisch laufen, jeder Handgriff dauert */
function alleinNaechste() { return TEAM[spiel.stufe].stationen[D().handgriff || 0]; }
function stationZeigen(x) {
  var s = jetzt(), st = STATIONEN.filter(function (q) { return q[1] === x; })[0], l = TEAM[spiel.stufe].stationen; if (!st) { return; }
  if (!s || !s.allein) { if (s && s.team) { teamZeigen(); return; } melde('Hier wird ' + { st_schneiden: 'Papier geschnitten', st_kleben: 'geklebt', st_malen: 'gemalt', st_knoten: 'die Schnur geknotet' }[st[0]] + '.', STATION[st[0]][1]); return; }
  if (!alleinNaechste()) { return; } /* schon alles fertig */
  if (st[0] !== alleinNaechste()) { ton('nein'); melde(l.indexOf(st[0]) < 0 ? 'Diesen Tisch brauchst du heute nicht.' : 'Erst kommt etwas anderes: ' + STATION[alleinNaechste()][0] + '!', STATION[alleinNaechste()][1]); return; }
  if (!D().alleinSeit) { D().alleinSeit = Math.max(0.01, zeit); } arbeite('baut', 1.7, function () { ton('holz'); funken(x + 0.5, GRUND + 2.2, STATIONZ + 0.5, DRACHENFARBEN[(D().handgriff || 0) % 6][0], 8, 1.4); }, function () { D().handgriff = (D().handgriff || 0) + 1; hudStand.ziel = null; ton('setz'); if (D().handgriff >= l.length) { D().alleinZeit = Math.max(8, Math.round(zeit - D().alleinSeit)); ton('fest'); } });
}
/* Zu viert: Wer steht an welchem Tisch? */
function teamZeigen() {
  var t = TEAM[spiel.stufe], wer = D().team || (D().team = {}), an = null, inhalt = el('div'), namen = Object.keys(t.leute); if (werkstatt) { return; }
  function frei() { return namen.filter(function (n) { return !t.stationen.some(function (s) { return wer[s] === n; }); }); }
  function sterne(n, i) { var w = t.leute[n][i]; return el('span.w-koennen', { 'aria-label': w + ' in der Stunde' }, [0, 1, 2, 3, 4, 5].slice(0, gross() ? 6 : 3).map(function (k) { return el('i' + (k < w ? '.w-an' : '')); })); }
  function male() {
    leer(inhalt); inhalt.appendChild(el('p', { role: 'status' }, D().teamtipp || (gross() ? 'Jeder kann etwas anderes gut. Die Punkte zeigen, wie viele Drachen jemand in einer Stunde schafft. Wer kommt an welchen Tisch?' : 'Jeder kann etwas anderes gut. Je mehr Punkte, desto schneller! Wer kommt an welchen Tisch?')));
    inhalt.appendChild(el('div.w-teamwahl', {}, namen.map(function (n) { var frei2 = frei().indexOf(n) >= 0; return el('button.w-teamkarte' + (an === n ? '.w-an' : '') + (frei2 ? '' : '.w-weg'), { type: 'button', 'aria-pressed': String(an === n), klick: function () { ton('tipp'); an = an === n ? null : n; male(); } }, [el('span.w-kopf', { html: gesicht(n) }), el('b', {}, LEUTE[n].name), el('span.w-talente', {}, t.stationen.map(function (s, i) { return el('span', {}, [bildEl(STATION[s][1]), sterne(n, i)]); }))]); })));
    inhalt.appendChild(el('p.w-leise', {}, an ? 'Tippe jetzt den Tisch für ' + LEUTE[an].name + ' an.' : t.stationen.every(function (s) { return wer[s]; }) ? 'Alle Tische sind besetzt. Zum Tauschen tippst du einfach wieder jemanden an.' : 'Tippe zuerst jemanden an, dann einen Tisch.'));
    inhalt.appendChild(el('div.w-tische', {}, t.stationen.map(function (s) { return el('button.w-tischknopf' + (wer[s] ? '.w-voll' : ''), { type: 'button', 'aria-label': STATION[s][0] + (wer[s] ? ': ' + LEUTE[wer[s]].name : ', noch frei'), klick: function () { if (an) { t.stationen.forEach(function (q) { if (wer[q] === an) { delete wer[q]; } }); wer[s] = an; an = null; ton('setz'); } else if (wer[s]) { an = wer[s]; delete wer[s]; ton('tipp'); } else { ton('nein'); } male(); } }, [bildEl(STATION[s][1]), el('b', {}, STATION[s][0]), wer[s] ? el('span.w-kopf', { html: gesicht(wer[s]) }) : el('span.w-leerplatz', {}, '?')]); })));
    inhalt.appendChild(knopf('An die Arbeit!', function () { if (frei().length > namen.length - t.stationen.length) { ton('nein'); D().teamtipp = 'An jedem Tisch muss jemand stehen.'; male(); return; } fensterZu(true); werkstattStart(); }, 'haupt', 'drachen'));
  }
  male(); fenster('Wer macht was?', [inhalt], { breit: 1 });
}
/* Die Werkstatt läuft im Zeitraffer: Eine Stunde dauert fünf Sekunden. stapel[i] liegt vor Tisch i und wartet */
function werkstattStart() {
  var t = TEAM[spiel.stufe], p = {}; werkstatt = { t: 0, fertig: 0, stapel: t.stationen.map(function (s, i) { return i ? 0 : 12; }), arbeit: t.stationen.map(function () { return 0; }), tempo: t.stationen.map(function (s, i) { return t.leute[D().team[s]][i]; }) };
  t.stationen.forEach(function (s) { var o = stationOrt(s); p[D().team[s]] = [o[0], STATIONZ - 1, null, 'still', 0]; }); D().plaetze = p; Object.keys(p).forEach(function (n) { var l = leuteFinden(n); hinstellen(l, p[n][0], p[n][1]); l.zielDreh = 0; }); ton('glocke'); kasseMalen3();
}
function werkstattTick(dt) {
  var w = werkstatt, i, n = w.stapel.length, l, h = dt / 5 * 3 / Math.min.apply(null, w.tempo); w.t += h; /* langsame Gruppen laufen schneller ab, damit niemand lange warten muss */
  for (i = 0; i < n; i++) { if (w.stapel[i] > 0) { w.arbeit[i] += h * w.tempo[i]; l = leuteFinden(D().team[TEAM[spiel.stufe].stationen[i]]); l.tut = 'hackt'; l.schlag = (w.arbeit[i] * 3) % 1; if (w.arbeit[i] >= 1) { w.arbeit[i] = 0; w.stapel[i]--; if (i < n - 1) { w.stapel[i + 1]++; } else { w.fertig++; ton('setz'); kasseMalen3(); } } } else { w.arbeit[i] = 0; l = leuteFinden(D().team[TEAM[spiel.stufe].stationen[i]]); l.tut = ''; } }
  if (w.fertig >= 12) { TEAM[spiel.stufe].stationen.forEach(function (s) { leuteFinden(D().team[s]).tut = ''; }); werkstattEnde(); }
}
function kasseMalen3() { var an = !!werkstatt; leer(ui.kasse); ui.kasse.classList.toggle('w-da', an); document.getElementById('welt').classList.toggle('w-verkauf', an); if (an) { ui.kasse.appendChild(el('span', {}, [bildEl('drachen'), el('b', {}, werkstatt.fertig + ' von 12')])); ui.kasse.appendChild(el('span', {}, [bildEl('uhr'), el('b', {}, Math.max(1, Math.ceil(werkstatt.t)) + (werkstatt.t > 1 ? ' Stunden' : ' Stunde'))])); } }
function werkstattEnde() {
  var w = werkstatt, t = TEAM[spiel.stufe], eng = Math.min.apply(null, w.tempo), stau = w.tempo.indexOf(eng), gut = eng >= 3, h = Math.ceil(12 / eng), allein = 12; werkstatt = null; kasseMalen3(); D().versuche = (D().versuche || 0) + 1; ton(gut ? 'fest' : 'ja'); if (gut) { konfetti(); }
  fenster(gut ? 'Zwölf Drachen sind fertig!' : 'Geschafft, aber es ging langsam', [el('div.w-rechnungen', {}, [el('div.w-rechnung', {}, [el('span', {}, 'Noa ganz allein'), el('b', {}, allein + ' Stunden')]), el('div.w-rechnung.w-gewinn', {}, [el('span', {}, 'Alle zusammen'), el('b', {}, h + ' Stunden')])]),
    el('p.w-brief', {}, gut ? (gross() ? 'Schneller geht es nicht: Beim Malen schafft auch Lin nur drei Drachen in der Stunde. Alle zusammen sind nur so schnell wie die langsamste Stelle. Fachleute sagen Engpass dazu.' : 'Jeder hat gemacht, was er am besten kann. Und keiner musste dauernd das Werkzeug wechseln!') : 'Beim ' + STATION[t.stationen[stau]][0] + ' hat sich alles gestaut. Wer kann das schneller?'),
    el('div.w-reihe', {}, gut ? [knopf('Weiter', function () { fensterZu(true); naechster(); }, 'haupt')] : [knopf('Noch einmal, aber besser', function () { fensterZu(true); D().teamtipp = 'Beim ' + STATION[t.stationen[stau]][0] + ' hat es gestaut. Setz dort jemanden mit mehr Punkten hin!'; teamZeigen(); }, 'haupt'), D().versuche > 1 ? knopf('Das reicht uns', function () { fensterZu(true); naechster(); }, 'hell') : null])], { fest: 1 });
}
/* 45 Perlen Lohn für fünf Leute: Name, Erklärung, Anteile für Wolle, Noa, Lin, Ben, Tarik, was auffällt */
var LOHN = [
  ['Gleich viel für alle', 'Jeder bekommt 9 Perlen.', [9, 9, 9, 9, 9], 'Einfach und schnell verteilt. Aber Tarik kam erst mittags dazu und bekommt trotzdem genauso viel.'],
  ['Nach Stunden', 'Wer länger da war, bekommt mehr.', [10, 10, 10, 10, 5], 'Tarik war nur halb so lange da, darum bekommt er die Hälfte. Wie fleißig jemand war, zählt dabei nicht.'],
  ['Nach Können', 'Malen kann kaum jemand, darum gibt es dort mehr.', [7, 7, 16, 7, 8], 'Lin kann etwas, das hier sonst kaum jemand kann. Ben findet das trotzdem ungerecht: Er hat sich genauso angestrengt.']
], LOHNLEUTE = ['wolle', 'noa', 'lin', 'ben', 'tarik'];
function dreiWege(titel, frageText, liste, zeigen, fertigText, danach) { /* Drei Vorschläge ansehen, dann einen wählen. Es gibt keine richtige Antwort */
  var inhalt = el('div'), an = -1, da = {};
  function male() {
    var alle = da[0] && da[1] && da[2]; leer(inhalt); inhalt.appendChild(el('p', {}, frageText));
    inhalt.appendChild(el('div.w-regeln', {}, liste.map(function (r, i) { return el('button.w-regel' + (an === i ? '.w-an' : ''), { type: 'button', 'aria-pressed': String(an === i), klick: function () { ton('tipp'); an = i; da[i] = 1; male(); } }, [el('b', {}, r[0]), el('span', {}, r[1]), da[i] ? el('i.w-haken', { html: icon('haken2') }) : null]); }))); if (an < 0) { return; }
    zeigen(liste[an]).forEach(function (e) { inhalt.appendChild(e); });
    inhalt.appendChild(knopf(alle ? fertigText : 'Schau dir erst alle drei an', function () { if (!alle) { ton('nein'); return; } ton('ja'); fensterZu(true); danach(an); }, alle ? 'haupt' : 'hell'));
  }
  male(); fenster(titel, [inhalt], { breit: 1 });
}
function lohnZeigen() {
  dreiWege('Wie verteilen wir den Lohn?', 'Für die Drachen gibt es 45 Perlen. Fünf haben mitgeholfen. Wie würdest du sie verteilen?', LOHN, function (r) {
    return [el('div.w-ratsliste.w-voll2', {}, LOHNLEUTE.map(function (id, i) { return el('div.w-ratszeile', {}, [el('span.w-kopf', { html: gesicht(id) }), el('div.w-besitz', {}, el('i', { style: 'width:' + r[2][i] / 16 * 100 + '%' })), el('span.w-klein2', {}, anzahl('perle', r[2][i]))]); })), el('p.w-brief', {}, r[3])];
  }, 'So machen wir es', function (n) { D().lohn = n; rede([['noa', 'froh', 'Gut, so machen wir es!'], ['zwick', '', 'Was gerecht ist, sehen Leute verschieden. Wichtig ist, dass man vorher darüber redet.']], naechster); });
}

/* ---------- Drachen steigen lassen ----------
   Zwölf Drachen stehen nach dem Fest über dem Werkhof am Himmel. Der eigene fliegt hinter dem Kind her */
var DRACHENHIMMEL = [[60, 8.5, 56], [64, 10.5, 54], [68, 9, 57], [72, 11, 54], [76, 9.5, 57], [62, 12.5, 58], [66, 13.5, 59], [70, 14, 58], [74, 13, 60], [78, 12, 56], [58, 11, 59], [80, 10, 53]], flieger = null,
  DRACHENFEST = [[33.5, 5, 50], [32, 7, 46], [34.5, 8.5, 42.5], [38, 9, 41], [41, 10, 40], [44, 10.5, 39.5], [47, 10, 40], [50, 9, 41], [53.5, 8.5, 42.5], [56, 7, 46], [54.5, 5, 50], [44, 13, 43]]; /* beim großen Fest am Ende stehen sie im Halbkreis über dem Perlenplatz */
/* Die zwölf Drachen treiben zur Seite, wenn sie zwischen Kamera und Kind geraten. Sonst sieht man vor lauter Papier nichts mehr */
var drachenAb = [];
function ausweichen(i) {
  var o = (D().fest === 2 ? DRACHENFEST : DRACHENHIMMEL)[i], x = o[0], y = GRUND + o[1], z = o[2], dx = kamera.x - kamera.ax, dy = kamera.y - kamera.ay, dz = kamera.z - kamera.az, l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1, t, rx, rz, r, q, ab = drachenAb[i] || 0, soll = 0;
  if (!karteAn && !kamera.fahrt) { t = ((x - kamera.ax) * dx + (y - kamera.ay) * dy + (z - kamera.az) * dz) / l; q = Math.sqrt(dx * dx + dz * dz) || 1; rx = -dz / q; rz = dx / q; r = (x - kamera.ax) * rx + (z - kamera.az) * rz; l = 6.5 * klemme(t / l + 0.35, 0.5, 1); if (t > -2 && Math.abs(r) < l && t < Math.sqrt(dx * dx + dy * dy + dz * dz) + 2) { soll = (r >= 0 ? 1 : -1) * (l - Math.abs(r)); } ab += (soll - ab) * 0.06; drachenAb[i] = ab; x += rx * ab; z += rz * ab; }
  return [x, y, z];
}
function drachenAn() { D().fliegt = 1; flieger = null; melde('Dein Drachen steigt! Lauf ein Stück, dann fliegt er dir nach.', 'drachen'); ton('nimm'); }
function drachenAus() { D().fliegt = 0; flieger = null; }
function drachenTick(dt) {
  var f = flieger, zx, zz, zy; if (!D().fliegt || !habe('drachen')) { flieger = null; return; } if (!f) { f = flieger = { x: ich.px, y: ich.py + 2, z: ich.pz - 0.5 }; }
  zx = ich.px - Math.sin(ich.dreh) * 2.4 + Math.sin(zeit * 0.7) * 0.5; zz = ich.pz - 1.2 - Math.cos(ich.dreh) * 0.8; zy = ich.py + 4.6 + Math.sin(zeit * 1.1) * 0.25; if (Math.abs(f.x - ich.px) > 14 || Math.abs(f.z - ich.pz) > 14) { f.x = zx; f.z = zz; } f.x += (zx - f.x) * Math.min(1, dt * 1.6); f.z += (zz - f.z) * Math.min(1, dt * 1.6); f.y += (zy - f.y) * Math.min(1, dt * 1.2);
}

/* ---------- Kapitel 16: Die Perlenbank ----------
   wer sich etwas leihen möchte. gibt: so viel kommt am Ende zurück */
var KREDIT = {
  k: [
    { wer: 'ada', bild: 'ofen', betrag: 8, gibt: 10, sagt: 'Ich brauche 8 Perlen für einen neuen Ofen. Dann backe ich doppelt so viel Brot. Zurück bekommst du 10.', dank: 'Vielen Dank! Das erste Brot aus dem neuen Ofen ist für dich.', ja: 'Mehr Brot heißt mehr Perlen. Davon kann Ada alles zurückzahlen.', pech: 'Schade. Dann muss der alte Ofen noch halten.', nein: 'Arme Ada! Sie hätte die Perlen bestimmt zurückgebracht.' },
    { wer: 'klunker', bild: 'hut', betrag: 10, gibt: 0, sagt: 'Ich brauche 10 Perlen für einen Hut mit Goldrand. Zurückzahlen? Ähm, irgendwann bestimmt!', dank: 'Ha! Den Hut kaufe ich sofort!', ja: 'Oje. Mit einem Hut verdient man nichts. Womit will er das zurückzahlen?', pech: 'Pah! Dann eben nicht!', nein: 'Gut aufgepasst! „Irgendwann bestimmt“ ist kein Plan.' },
    { wer: 'tarik', bild: 'angel', betrag: 6, gibt: 7, sagt: 'Mein Netz ist gerissen. Ein neues kostet 6 Perlen. Sobald ich wieder Fische verkaufe, bringe ich dir 7.', dank: 'Super! Gleich morgen fahre ich wieder hinaus.', ja: 'Mit dem Netz fängt er Fische und verdient Perlen. Das klappt bestimmt.', pech: 'Dann muss ich mein altes Netz flicken. Das dauert.', nein: 'Schade. Jetzt gibt es erst einmal weniger Fisch.' }
  ],
  g: [
    { wer: 'ada', bild: 'ofen', betrag: 8, gibt: 10, sagt: 'Ich brauche 8 Perlen für einen Ofen. Jeden Morgen ist mein Brot schon um neun ausverkauft. Zurück bekommst du 10.', dank: 'Danke! Der Ofen ist so gut wie bestellt.', ja: 'Klug. Sie weiß genau, womit sie das Geld verdient.', pech: 'Schade. Dann bleibt es morgens bei der langen Schlange.', nein: 'Hm. Eigentlich war das ein guter Plan.' },
    { wer: 'klunker', bild: 'krone', betrag: 20, gibt: 0, sagt: 'Ich brauche 20 Perlen für eine Statue von mir. Wie ich das zurückzahle? Mach dir doch nicht so viele Sorgen!', dank: 'Wunderbar! In Lebensgröße und mit Krone!', ja: 'Eine Statue verdient keine Perlen. Ob wir die je wiedersehen?', pech: 'Diese Bank versteht nichts von Kunst!', nein: 'Gut aufgepasst. Wer nicht sagen kann, wie er zurückzahlt, sollte nichts leihen.' },
    { wer: 'noa', bild: 'schere', betrag: 12, gibt: 14, sagt: 'Ich habe drei Aufträge für neue Drachen. Für Papier und Stoff brauche ich 12 Perlen. Du bekommst 14 zurück und mein bestes Werkzeug als Pfand.', dank: 'Danke! Ich lege gleich los.', ja: 'Drei Aufträge und ein Pfand. Das ist ziemlich sicher.', pech: 'Dann muss ich zwei Aufträge absagen.', nein: 'Schade. Sie hatte Aufträge und sogar ein Pfand.' },
    { wer: 'tarik', bild: 'angel', betrag: 6, gibt: 7, sagt: 'Mein Netz ist gerissen. Ein neues kostet 6 Perlen. Sobald ich wieder Fische verkaufe, bringe ich dir 7.', dank: 'Super! Gleich morgen fahre ich wieder hinaus.', ja: 'Mit dem Netz verdient er wieder Geld. Das klappt bestimmt.', pech: 'Dann muss ich mein altes Netz flicken. Das dauert Wochen.', nein: 'Schade. Ohne Netz verdient er jetzt gar nichts.' }
  ]
};
function bank() { return D().bank || (D().bank = { guthaben: 0, tag: spiel.tag }); }
function tresorVoll() { return gross() ? 30 : 20; }
/* Im Tresorraum liegen Perlenhaufen, einer je zehn Perlen */
function tresorStellen(n) { [[33, 29], [34, 29], [36, 29], [37, 29]].forEach(function (q, i) { setze(q[0], GRUND + 3, q[1], n > i * 10 ? B.perlen : 0); }); }
function bankZeigen() {
  var s = jetzt(), n = 1, inhalt = el('div'), spruch = 'Guten Tag! Möchtest du Perlen bringen oder abholen?', b = bank(); if (s && s.bank) { s.bank(); return; }
  function male() {
    leer(inhalt); inhalt.appendChild(kopfzeile('taler', 'froh', spruch)); n = klemme(n, 1, Math.max(1, habe('perle'), b.guthaben));
    inhalt.appendChild(el('div.w-kassen', {}, [el('span', {}, [bildEl('rucksack'), el('b', {}, 'Bei dir: ' + habe('perle'))]), el('span', {}, [bildEl('sparbuch'), el('b', {}, 'Im Sparbuch: ' + b.guthaben)])])); inhalt.appendChild(regler('perle', 'Wie viele Perlen?', n, function () { n--; male(); }, function () { n++; male(); }, n < 2, n >= Math.max(habe('perle'), b.guthaben)));
    inhalt.appendChild(el('div.w-reihe', {}, [el('button.w-knopf.w-haupt', { type: 'button', disabled: habe('perle') < n, klick: function () { gibWeg('perle', n); b.guthaben += n; ton('muschel'); spruch = 'Danke! Ich passe gut darauf auf. Es steht alles in deinem Sparbuch.'; passiert('spart', 'perle', n); male(); } }, 'Einzahlen'), el('button.w-knopf.w-hell', { type: 'button', disabled: b.guthaben < n, klick: function () { b.guthaben -= n; nimmAuf('perle', n); ton('muschel'); spruch = 'Hier sind deine Perlen. Bis bald!'; male(); } }, 'Abheben'), knopf('Fertig', function () { fensterZu(); }, 'hell')]));
    inhalt.appendChild(el('p.w-leise', {}, 'Für je zehn Perlen im Sparbuch bekommst du jeden Morgen eine dazu, höchstens drei. Das sind Zinsen.'));
  }
  male(); fenster('Frau Talers Perlenbank', [inhalt]);
}
function zinsenMorgen() { var b = D().bank, z; if (D().fest === 2) { D().fest = 1; } /* nach dem Fest ziehen die Drachen wieder zum Werkhof */ if (!b || b.guthaben < 10) { return; } z = Math.min(3, Math.floor(b.guthaben / 10)); b.guthaben += z; if (spiel.insel === 2) { melde('Dein Sparbuch hat ' + anzahl('perle', z) + ' Zinsen bekommen.', 'sparbuch'); } }
function tresorZeigen() { var s = jetzt(); if (s && s.tresor) { s.tresor(); return; } melde(D().bankfertig || spiel.frei ? 'Der Tresor. Ein Teil der Perlen ist gerade verliehen.' : 'Der Tresor ist aus dickem Stahl.', 'tresor'); }
/* Bankchef: Einer nach dem anderen fragt nach Geld */
function kreditZeigen(danach) {
  var l = KREDIT[spiel.stufe], d = D(), i = d.kredite ? d.kredite.length : 0, k = l[i], inhalt = el('div'), da = d.tresorinhalt === undefined ? (d.tresorinhalt = tresorVoll()) : d.tresorinhalt; if (!d.kredite) { d.kredite = []; }
  inhalt.appendChild(kopfzeile(k.wer, k.gibt ? 'froh' : 'frech', k.sagt)); inhalt.appendChild(el('div.w-kassen', {}, [el('span', {}, [bildEl('tresor'), el('b', {}, 'Im Tresor: ' + da)]), el('span', {}, [blockBild(k.bild), el('b', {}, 'Braucht ' + k.betrag)])]));
  inhalt.appendChild(el('p.w-leise', {}, 'Die Perlen gehören den Leuten, die sie zur Bank gebracht haben. Überleg gut: Kommen sie wieder zurück?'));
  inhalt.appendChild(el('div.w-antworten.w-wahl', {}, [da >= k.betrag ? knopf('Ja, das leihen wir', function () { entscheide(1); }, 'hell', 'daumen') : null, knopf(da >= k.betrag ? 'Nein, lieber nicht' : 'So viel haben wir nicht mehr', function () { entscheide(0); }, 'hell', 'zu')]));
  function entscheide(ja) { d.kredite.push(ja); if (ja) { d.tresorinhalt -= k.betrag; tresorStellen(d.tresorinhalt); ton('muschel'); } else { ton('tipp'); } hudStand.stand = null; if (k.wer === 'ada' && ja) { d.adaofen = 1; } fensterZu(true); rede([[k.wer, ja ? 'strahlt' : k.gibt ? 'traurig' : 'frech', ja ? k.dank : k.pech], ['zwick', '', ja ? k.ja : k.nein]], danach); }
  fenster('Heute bist du der Bankchef', [inhalt], { fest: 1 });
}
function kreditFolgen() { var l = KREDIT[spiel.stufe], d = D(), zurueck = 0, weg = 0, extra = 0; l.forEach(function (k, i) { if (d.kredite[i]) { zurueck += k.gibt; if (k.gibt) { extra += k.gibt - k.betrag; } else { weg += k.betrag; } } }); return { zurueck: zurueck, weg: weg, extra: extra }; }
/* Adas neuer Ofen und Klunkers Statue sieht man danach auf der Insel */
function kreditSpuren() { var d = D(), g = GRUND + 1; if (d.kredite && d.kredite[0]) { setze(29, g, 41, B.ofen); } if (gross() && d.kredite && d.kredite[1]) { [[0, 'marmor'], [1, 'goldblock'], [2, 'goldblock'], [3, 'laterne']].forEach(function (q) { setze(32, g + q[0], 52, B[q[1]]); }); } }

/* ---------- Kapitel 17: Garten ----------
   Ernte je Beet bei gutem Wetter, Hitze, Dauerregen, Schnecken */
var SAAT = {
  melone: { name: 'Melonen', k: [5, 0, 2, 1], g: [8, 0, 3, 1], mag: 'Bringt sehr viel, verträgt aber keine Hitze.' },
  karotte: { name: 'Karotten', k: [3, 2, 3, 0], g: [3, 2, 3, 0], mag: 'Wächst fast immer. Aber Schnecken lieben sie.' },
  kaktus: { name: 'Kaktusfeigen', k: [1, 5, 0, 2], g: [1, 6, 0, 3], mag: 'Mag Hitze und hasst Dauerregen.' },
  erdbeere: { name: 'Erdbeeren', g: [4, 1, 4, 1], mag: 'Mag Regen und braucht viel Wasser.' }
};
var GARTENWETTER = [['Gutes Wetter', 'sonne', 'Sonne und Regen wechseln sich ab.'], ['Große Hitze', 'kaktus', 'Es ist heiß und trocken. Wochenlang fällt kein Tropfen.'], ['Dauerregen', 'regen', 'Es regnet und regnet. Die Beete stehen unter Wasser.'], ['Schneckenplage', 'schnecke', 'Hunderte Schnecken kommen zu Besuch. Und sie haben Hunger!']];
function sorten() { return Object.keys(SAAT).filter(function (s) { return SAAT[s][spiel.stufe]; }); }
function garten() { return D().garten || (D().garten = { jahr: 0, saat: [], wetter: [1].concat(gross() ? mischen([0, 2, 3]) : [0].concat(mischen([2, 3]).slice(0, 1))), ernte: [], ben: [] }); }
function beetNr(x, z) { var i; for (i = 0; i < 6; i++) { if (x >= BEETE[i][0] && x < BEETE[i][0] + 2 && z >= BEETE[i][1] && z < BEETE[i][1] + 2) { return i; } } return -1; }
function beetZellen(i) { var b = BEETE[i]; return [[b[0], b[1]], [b[0] + 1, b[1]], [b[0], b[1] + 1], [b[0] + 1, b[1] + 1]]; }
function bensZellen() { var l = []; BENSBEETE.forEach(function (b) { for (var i = 0; i < 6; i++) { l.push([b[0] + i % 2, b[1] + Math.floor(i / 2)]); } }); return l; }
function bepflanze(zellen, block) { zellen.forEach(function (c) { if (hol(c[0], GRUND, c[1]) !== B.acker) { setze(c[0], GRUND, c[1], B.acker); } setze(c[0], GRUND + 1, c[1], block); }); }
/* Ein Beet antippen: in der Geschichte das ganze Beet, sonst eigene Samen aus dem Rucksack */
function beetZeigen(x, y, z) {
  var s = jetzt(), i = beetNr(x, z), inhalt = el('div'), g, l, n, alle = 0, wahl, male; if (hol(x, y + 1, z)) { return; }
  if (s && s.pflanzt) {
    if (i < 0) { melde('Das ist Bens Beet. Deine sechs Beete sind weiter links.', 'melone'); return; } g = garten();
    inhalt.appendChild(el('p', {}, 'Was willst du pflanzen?')); n = 6 - g.saat.filter(Boolean).length; wahl = el('div.w-kursreihe'); male = function () { leer(wahl); [[0, 'Nur in dieses Beet'], [1, 'In alle leeren Beete']].forEach(function (r) { wahl.appendChild(el('button.w-knopf.' + (alle === r[0] ? 'w-haupt' : 'w-hell'), { type: 'button', 'aria-pressed': String(alle === r[0]), klick: function () { ton('tipp'); alle = r[0]; male(); } }, r[1])); }); }; male(); if (n > 1) { inhalt.appendChild(wahl); }
    inhalt.appendChild(el('div.w-sorten', {}, sorten().map(function (n) { return el('button.w-sorte', { type: 'button', klick: function () { ton('setz'); [0, 1, 2, 3, 4, 5].forEach(function (k) { if (k === i || alle && !g.saat[k]) { g.saat[k] = n; bepflanze(beetZellen(k), B.spross); funken(BEETE[k][0] + 1, GRUND + 1.3, BEETE[k][1] + 1, '#57AA4E', 6, 1.2); } }); hudStand.stand = null; fensterZu(); } }, [bildEl(n, '.w-gross'), el('b', {}, SAAT[n].name), el('span', {}, SAAT[n].mag)]); }))); fenster('Beet ' + (i + 1), [inhalt]); return;
  }
  if (gehoert(x, z) && !endlos()) { melde('Dieses Beet gehört ' + BESITZER[gehoert(x, z)] + '.', 'melone'); return; }
  l = Object.keys(DING).filter(function (d) { return DING[d].saat && (endlos() || habe(d)); }); if (!l.length) { melde(spiel.insel === 2 ? 'Dafür brauchst du Samen. Yara verkauft welche.' : 'Dafür brauchst du Samen. Die gibt es bei Yara auf der Schildkröteninsel.', 'samen'); return; }
  inhalt.appendChild(el('p', {}, 'Was willst du pflanzen? In zwei Tagen ist es reif.')); inhalt.appendChild(el('div.w-raster', {}, l.map(function (d) { return el('button.w-ding', { type: 'button', 'aria-label': anzahl(d, habe(d)), klick: function () { pflanzen(x, y, z, d); fensterZu(); } }, [dingBild(DING[d].saat), endlos() ? null : el('b', {}, String(habe(d))), el('span', {}, DING[d].n)]); }))); fenster('Dein Beet', [inhalt]);
}
/* Setzt den Samen und dazu gleich die Nachbarfelder im selben Beet, solange Samen da sind */
function pflanzen(x, y, z, d) {
  var l = [[x, z]], i, a, b, n = 0; for (i = 0; i < l.length && n < 4; i++) { a = l[i][0]; b = l[i][1]; if (hol(a, y, b) !== B.acker || (hol(a, y + 1, b) && n) || !(endlos() || habe(d))) { continue; } setze(a, y + 1, b, B.spross); spiel.wuchs.push([a, y + 1, b, DING[d].saat, spiel.tag + 2]); if (!endlos()) { gibWeg(d, 1); } n++; [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(function (q) { if (!l.some(function (e) { return e[0] === a + q[0] && e[1] === b + q[1]; }) && hol(a + q[0], y, b + q[1]) === B.acker && !hol(a + q[0], y + 1, b + q[1])) { l.push([a + q[0], b + q[1]]); } }); }
  ton('setz'); funken(x + 0.5, y + 1.2, z + 0.5, '#57AA4E', 7, 1.2); passiert('pflanzt', DING[d].saat, n);
}
function keimZeigen(x, y, z) { var w = spiel.wuchs.filter(function (e) { return e[0] === x && e[1] === y && e[2] === z; })[0]; if (jetzt() && jetzt().pflanzt) { melde('Hier wächst schon etwas.', 'samen'); return; } melde(w && DING[w[3]] ? DING[w[3]].m + '. In ' + (w[4] - spiel.tag > 1 ? zahlwort(w[4] - spiel.tag) + ' Tagen' : 'einem Tag') + ' ist es reif.' : 'Hier wächst etwas. Es braucht noch Zeit.', 'samen'); }
/* Ein Gartenjahr im Zeitraffer: Wetter zieht vorbei, dann stehen die reifen Pflanzen da */
function gartenJahr(danach) {
  var g = garten(), w = g.wetter[g.jahr], t = GARTENWETTER[w]; schlaeft = true; leer(ui.schwarz); ui.schwarz.appendChild(el('div', {}, [bildEl('samen', '.w-gross'), el('p', {}, 'Alles wächst und wächst …')])); ui.schwarz.classList.add('w-da'); wetter.ziel = w === 2 ? 0.7 : 0;
  warte(1500, function () { leer(ui.schwarz); ui.schwarz.appendChild(el('div', {}, [bildEl(t[1], '.w-gross'), el('p', {}, t[0] + '!'), el('p', {}, t[2])])); ton(w === 2 ? 'donner' : w === 0 ? 'ja' : 'nein'); });
  warte(4800, function () {
    var gesamt = 0; g.saat.forEach(function (s, i) { var n = SAAT[s][spiel.stufe][w]; gesamt += n; beetZellen(i).forEach(function (c, k) { setze(c[0], GRUND + 1, c[1], n > k || n > 3 ? B[s] : B.welk); }); }); g.ernte[g.jahr] = gesamt; g.ben[g.jahr] = SAAT.melone[spiel.stufe][w] * 6; bensZellen().forEach(function (c, k) { setze(c[0], GRUND + 1, c[1], SAAT.melone[spiel.stufe][w] * 2 > k ? B.melone : B.welk); });
    spiel.tag += 20; neuerTag(); spiel.uhr = 10; wetter.ziel = wetter.sturm = 0; schlaeft = false; ui.schwarz.classList.remove('w-da'); sofortBild = true; danach();
  });
}
/* Bis das Kind seine Beete geschenkt bekommt, gehören sie Yara. Sonst könnte jemand sie vorher umgraben oder zubauen */
function beeteGehoeren(wem) { BEETE.forEach(function (b) { besitz(wem, b[0], b[1], b[0] + 1, b[1] + 1); }); }
function gartenLeer() { [0, 1, 2, 3, 4, 5].forEach(function (i) { beetZellen(i).forEach(function (c) { if (hol(c[0], GRUND + 1, c[1])) { setze(c[0], GRUND + 1, c[1], 0); } }); }); garten().saat = []; }
function bensGarten() { bepflanze(bensZellen(), B.spross); }
function ernteBlock() { var i, c, l = []; for (i = 0; i < 6; i++) { l = l.concat(beetZellen(i)); } for (i = 0; i < l.length; i++) { c = l[i]; if (info(c[0], GRUND + 1, c[1]).nimm) { return [c[0], GRUND + 1, c[1], 1.4]; } } return null; }
/* In der Geschichte erntet ein Griff das ganze Beet. Die Körbe trägt Yara gleich weg, sonst würden sie bis zum nächsten Jahr verderben */
function beetErnten(i) {
  var g = garten(), s = g.saat[i], n = SAAT[s][spiel.stufe][g.wetter[g.jahr]]; beetZellen(i).forEach(function (c) { if (info(c[0], GRUND + 1, c[1]).nimm) { setze(c[0], GRUND + 1, c[1], 0); funken(c[0] + 0.5, GRUND + 1.5, c[1] + 0.5, '#F2B705', 6, 1.6); } });
  plus(s, n); ton('nimm'); hudStand.ziel = null; if (!ernteBlock()) { melde('Geschafft! Yara bringt deine Körbe in den Schuppen.', 'korb'); }
}
/* Welches Beet ist noch leer? */
function beetFrei() { var i, g = garten(); for (i = 0; i < 6; i++) { if (!g.saat[i]) { return i; } } return -1; }
function ernteZeigen(danach) {
  var g = garten(), j = g.jahr, w = GARTENWETTER[g.wetter[j]], m = Math.max(1, g.ernte[j], g.ben[j]), arten = {}, n; g.saat.forEach(function (s) { arten[s] = 1; }); n = Object.keys(arten).length;
  function zeile(id, name, z) { return el('div.w-ratszeile', {}, [el('span.w-kopf', { html: id === 'ich' ? meinGesicht(z ? 'froh' : 'traurig') : gesicht(id, z ? 'froh' : 'traurig') }), el('div.w-besitz', {}, el('i', { style: 'width:' + z / m * 100 + '%' })), el('span.w-klein2', {}, name + ': ' + z)]); }
  function urteil(du, er) {
    if (!du) { return er ? 'Oje, bei dir ist alles kaputt! Genau dieses Wetter mag deine Sorte nicht. Mit verschiedenen Sorten wäre etwas übrig geblieben.' : 'Oje, alles kaputt! Genau wie bei Ben. Probier es nächstes Mal mit verschiedenen Sorten.'; }
    if (!er) { return 'Bei Ben ist alles vertrocknet, er hatte ja nur Melonen. ' + (n > 1 ? 'Bei dir hat trotzdem etwas überlebt.' : 'Du hattest auch nur eine Sorte, aber diesmal Glück.'); }
    if (er > du) { return 'Diesmal hat Ben mehr. Melonen bringen am meisten, wenn alles gut geht. Aber was ist, wenn es wieder heiß wird?'; }
    if (er === du) { return n > 1 ? 'Gleich viel wie Ben! Und falls eine Sorte ausfällt, hast du noch die anderen.' : 'Gleich viel wie Ben. Kein Wunder, ihr hattet ja beide nur eine Sorte.'; }
    return n > 1 ? 'Deine Mischung hat sich gelohnt!' : 'Glück gehabt! Deine Sorte mag genau so ein Wetter. Nächstes Mal kann es anders kommen.';
  }
  fenster('Die Ernte im ' + ['ersten', 'zweiten', 'dritten', 'vierten'][j] + ' Jahr', [el('div.w-tauschkopf', {}, [bildEl(w[1], '.w-gross'), el('div.w-spruch', {}, w[0] + '. ' + w[2])]), el('div.w-ratsliste.w-voll2', {}, [zeile('ich', 'Du', g.ernte[j]), zeile('ben', 'Ben', g.ben[j])]),
    el('p.w-leise', {}, 'So viele Körbe habt ihr dieses Jahr geerntet.'), el('p.w-brief', {}, urteil(g.ernte[j], g.ben[j])),
    knopf('Weiter', function () { fensterZu(true); danach(); }, 'haupt')], { fest: 1 });
}

/* ---------- Kapitel 18: Sturm ---------- */
function dachWeg(liste, lassen) { liste.forEach(function (p, i) { if (i % lassen) { if (hol(p[0], p[1], p[2]) === B[p[3]]) { setze(p[0], p[1], p[2], 0); } } }); }
var DACHTEILE = [[45, 40], [54, 38], [40, 40], [57, 41], [48, 52], [86, 48], [89, 52], [91, 50]];
function dachteileLegen() { D().teile = DACHTEILE.map(function (q) { var y = standplatz(q[0], q[1]); setze(q[0], y, q[1], B.dachteil); return [q[0], y, q[1]]; }); }
function dachteilNaechstes() {
  var l = (D().teile || []).filter(function (t) { return hol(t[0], t[1], t[2]) === B.dachteil; }), hier = l.filter(function (t) { return kleineSchildkroete(t[0], t[2]) >= 2; }), da; if (!l.length) { return null; } if (hier.length) { return hier.sort(function (a, b) { return abstand(a[0], a[2]) - abstand(b[0], b[2]); })[0].concat(1.4); }
  da = kleineSchildkroete(ich.x, ich.z) < 3; return ich.reitet || da ? l.sort(function (a, b) { return abstand(a[0], a[2]) - abstand(b[0], b[2]); })[0].concat(1.4) : 'tilda';
}
function dachteilZahl() { return (D().teile || []).filter(function (t) { return hol(t[0], t[1], t[2]) !== B.dachteil; }).length; }
function amWolledach() { return Math.abs(ich.x - 50) < 8 && Math.abs(ich.z - 34) < 7; }
function amWerkdach() { return Math.abs(ich.x - 67) < 10 && Math.abs(ich.z - 54) < 7; }
/* Alle im Dorf legen Beiträge in den Topf. Klunker will nicht */
function topfListe() { return gross() ? ['ada', 'sami', 'taler', 'noa', 'yara', 'klunker'] : ['ada', 'sami', 'noa', 'klunker']; }

/* ---------- Kapitel 19: Der Hebel im Münzturm ---------- 
   Ereignisse: [Text, Bild, so stark bewegen sich die Preise] */
var MARKTLAGE = [
  ['Ein Schiff voller Perlen läuft ein. Alle haben plötzlich mehr Geld und wollen einkaufen.', 'boot', 2], ['Die Fischer fangen kaum noch etwas. Für die wenigen Fische bezahlen alle mehr.', 'fisch', 2], ['Viele Leute haben Angst vor der Zukunft und sparen lieber. In den Läden ist es still.', 'glas', -2],
  ['Es gibt eine Riesenernte. Die Marktstände sind übervoll.', 'melone', -2], ['Bald ist Drachenfest! Alle kaufen Leinen, Farbe und Limo.', 'drachen', 1], ['Ein ruhiger Monat. Nichts Besonderes passiert.', 'wolke', 0], ['Alle Bäcker haben neue Öfen. Brot gibt es jetzt mehr als genug.', 'brot', -1],
  ['Ein Sturm hat Lagerhäuser zerstört. Vieles ist knapp.', 'sturm', 2], ['Die Bank ist vorsichtig und verleiht kaum noch Perlen.', 'tresor', -2], ['Viele Gäste machen hier Urlaub und kaufen Andenken.', 'muetze', 1]
];
var HEBELWER = [
  ['Fachleute im Turm', 'So wie Ota. In echt: eine Zentralbank.', 'Sie kennen sich aus und können schnell helfen, wenn etwas schiefgeht.', 'Sie können sich irren. Und alle müssen ihnen vertrauen.'],
  ['Alle stimmen ab', 'Jeden Monat wird gewählt.', 'Jeder darf mitreden. Niemand entscheidet allein.', 'Das dauert lange. Und vielleicht stimmen alle immer für mehr Geld, bis alles teurer wird.'],
  ['Eine feste Regel', 'Niemand sitzt am Hebel. Es steht für immer fest, wie viel es gibt.', 'Niemand kann schummeln oder heimlich mehr Geld machen.', 'Wenn etwas Schlimmes passiert, kann auch niemand helfen.']
];
var uhrzeiger = 0;
function uhrStand() { return D().uhrstand || 0; }
function preisLage(n) { return Math.abs(n) < 2 ? 'Die Preise sind ruhig.' : n > 0 ? (n > 3 ? 'Die Preise steigen viel zu schnell!' : 'Die Preise steigen zu schnell.') : n < -3 ? 'Die Preise fallen viel zu schnell!' : 'Die Preise fallen zu schnell.'; }
function hebelZeigen() {
  var s = jetzt(), monate = gross() ? 7 : 5, stand = 0, monat = 0, gruen = 0, hebel = 0, folge, inhalt = el('div'); if (!(s && s.hebel) && !spiel.frei && !D().urkunde3) { melde('Vorsicht, nicht anfassen! Ota passt auf den Hebel auf.', 'hebel'); return; }
  function lagen(art) { return mischen(MARKTLAGE.filter(function (m) { return art === 0 ? m[2] === 0 : art > 0 ? m[2] >= art : m[2] <= art; })); }
  /* Kleine: Der Hebel wirkt nach einem Monat, dann kommt das nächste Ereignis. Große: Ereignis und Wirkung kommen zusammen, dafür gibt es eine Vorschau */
  if (gross()) { folge = lagen(0).concat(mischen(MARKTLAGE.filter(function (m) { return m[2]; })).slice(0, monate - 1)); } else { folge = [lagen(2)[0]].concat(mischen(lagen(-1).slice(0, 2).concat(lagen(0), mischen(MARKTLAGE.filter(function (m) { return m[2] === 1; })).slice(0, 1)))); }
  var HEBEL = gross() ? [[-2, 'stark erhöhen'], [-1, 'etwas erhöhen'], [0, 'so lassen'], [1, 'etwas senken'], [2, 'stark senken']] : [[-2, 'Perlen einsammeln'], [0, 'Nichts tun'], [2, 'Perlen verteilen']], monatsliste = [];
  function punkte() { return el('div.w-monate', { 'aria-label': 'Monat ' + Math.min(monate, monat + 1) + ' von ' + monate }, [el('b', {}, 'Monat ' + Math.min(monate, monat + 1) + ' von ' + monate)].concat(lagen2())); }
  function lagen2() { var l = [], i; for (i = 0; i < monate; i++) { l.push(el('i' + (monatsliste[i] === undefined ? '' : monatsliste[i] ? '.w-ja' : '.w-nein'))); } return l; }
  function uhr() { D().uhrstand = stand; return el('div.w-preisuhr', { 'aria-label': 'Preisuhr: ' + preisLage(stand), html: preisuhrBild(stand) }); }
  function zaehle() { var ok = Math.abs(stand) < 2; monatsliste.push(ok); if (ok) { gruen++; ton('ja'); } else { ton('nein'); } }
  function neuerMonat() {
    var m = folge[monat], v; stand = klemme(stand + m[2] + (gross() ? hebel : 0), -4, 4); if (gross()) { zaehle(); } leer(inhalt); inhalt.appendChild(punkte()); inhalt.appendChild(uhr());
    inhalt.appendChild(el('div.w-tauschkopf', {}, [bildEl(m[1], '.w-gross'), el('div.w-spruch', { role: 'status' }, m[0])])); inhalt.appendChild(el('p.w-brief', {}, (gross() && monat ? (hebel ? 'Dein Hebel vom letzten Monat wirkt jetzt. ' : 'Letzten Monat hast du nichts geändert. ') : '') + preisLage(stand)));
    if (gross()) { if (monat === monate - 1) { inhalt.appendChild(knopf('Auswertung', auswertung, 'haupt')); return; } v = folge[monat + 1]; if ([2, 5].indexOf(monat) >= 0) { v = mischen(MARKTLAGE.filter(function (q) { return q[2] !== v[2]; }))[0]; } inhalt.appendChild(el('p.w-leise', {}, 'Blick durch das Fernrohr. Nächsten Monat vielleicht: ' + v[0])); }
    if (gross()) { inhalt.appendChild(el('p.w-zinsen', {}, 'Was machst du mit den Zinsen?')); }
    inhalt.appendChild(el('div.w-antworten.w-hebelreihe', {}, HEBEL.map(function (h) { return knopf(h[1], function () { hebel = h[0]; D().hebelzug = zeit; ton('holz'); if (gross()) { monat++; neuerMonat(); } else { wirkt(h); } }, 'hell'); })));
  }
  function wirkt(h) {
    var alt = stand, ok; stand = klemme(stand + h[0], -4, 4); ok = Math.abs(stand) < 2; zaehle(); leer(inhalt); inhalt.appendChild(punkte()); inhalt.appendChild(uhr());
    inhalt.appendChild(el('p.w-brief' + (ok ? '.w-gut' : ''), { role: 'status' }, 'Einen Monat später: ' + (ok ? (h[0] ? 'Gut gemacht! Die Preise sind wieder ruhig.' : 'Manchmal ist Nichtstun genau richtig. Die Preise bleiben ruhig.') : Math.abs(alt) < 2 && h[0] ? 'Zu viel gezogen! Vorher war alles ruhig. ' + preisLage(stand) : alt > 1 && h[0] > 0 || alt < -1 && h[0] < 0 ? 'Das war die falsche Richtung. ' + preisLage(stand) : preisLage(stand) + ' Das reicht noch nicht.')));
    monat++; inhalt.appendChild(knopf(monat < monate ? 'Nächster Monat' : 'Auswertung', monat < monate ? neuerMonat : auswertung, 'haupt'));
  }
  function auswertung() {
    var gut = gruen > monate / 2; leer(inhalt); ton(gut ? 'fest' : 'ja'); D().hebelgruen = gruen; D().uhrstand = 0; inhalt.appendChild(kopfzeile('ota', gut ? 'strahlt' : 'froh', gut ? (gruen > monate * 0.7 ? 'Gut gemacht! Die Preise waren fast immer ruhig. Du hast ein Händchen für den Hebel.' : 'Gut gemacht! Meistens waren die Preise ruhig. Das schaffen nicht viele beim ersten Mal.') : 'Ganz schön wackelig! Aber glaub mir, das ging mir am Anfang genauso.', gut));
    inhalt.appendChild(el('p.w-brief', {}, gruen + ' von ' + monate + ' Monaten waren im grünen Bereich.' + (gross() ? ' Zweimal hat das Fernrohr etwas Falsches gezeigt. Genau so geht es echten Zentralbanken: Sie können nur vermuten, was kommt. Manchmal liegen sie daneben.' : '')));
    inhalt.appendChild(el('div.w-reihe', {}, [knopf('Weiter', function () { fensterZu(true); if (s && s.hebel) { naechster(); } }, 'haupt'), knopf('Noch einmal', function () { fensterZu(true); hebelZeigen(); }, 'hell')]));
  }
  neuerMonat(); fenster(gross() ? 'Monat für Monat am Hebel' : 'Du sitzt am Hebel!', [inhalt], { breit: gross() ? 1 : 0 });
}
function hebelWer() { dreiWege('Wer soll bestimmen, wie viel Geld es gibt?', 'Auch Erwachsene sind sich da nicht einig. Schau dir alle drei Vorschläge an.', HEBELWER, function (r) { return [el('div.w-angebote', {}, [el('div.w-angebot.w-dafuer', {}, [el('b', {}, 'Das spricht dafür'), el('p', {}, r[2])]), el('div.w-angebot.w-dagegen', {}, [el('b', {}, 'Das spricht dagegen'), el('p', {}, r[3])])])]; }, 'Dafür bin ich', function (n) { D().hebelwer = n; naechster(); }); }

/* ---------- Läuft und malt mit ---------- */
function spiele3Tick(dt) { if (werkstatt) { werkstattTick(dt); } gaeste.forEach(function (g) { if (g.art === 'kunde') { kundeTick(g, dt); } }); if (gaeste.length && gaeste[0].art === 'kunde') { gaeste = gaeste.filter(function (g) { return g.zustand !== 'fort'; }); } }
function spiele3Malen() {
  var i, w, o, t, a, x, y, z, n; if (flieger && D().fliegt && !schnitt.modus) { drachenMalen(flieger.x, flieger.y, flieger.z, 0, 1); schnurMalen(ich.px + 0.3, ich.py + 0.9 + (ich.reitet ? reitHoehe() : 0), ich.pz, flieger.x, flieger.y - 0.3, flieger.z, 12); }
  if (spiel.insel !== 2) { return; }
  gaeste.forEach(function (g) { if (g.art !== 'kunde') { return; } figurLicht(g, g.px, g.py, g.pz); menschMalen(g.wer, g, g.px, g.py, g.pz); schattenFleck(g.px, g.py + 0.02, g.pz, 0.5); });
  if (D().fest || spiel.frei) { for (i = 0; i < 12; i++) { o = ausweichen(i); if (karteAn || Math.abs(o[0] - kamera.x) < 32 && Math.abs(o[2] - kamera.z) < 32) { drachenMalen(o[0], o[1], o[2], i, 1.15); } } }
  if (werkstatt) { w = werkstatt; t = TEAM[spiel.stufe].stationen; for (i = 0; i < t.length; i++) { o = stationOrt(t[i]); tl.so = 1; tl.hi = 15; tl.la = 0; tl.sx = o[0]; tl.sz = o[1]; for (n = 0; n < w.stapel[i]; n++) { figurSetzen(o[0] + 0.5 + (n % 2) * 0.1, GRUND + 1 + n * 0.13, STATIONZ + 1.5, n * 0.5, 0.9); kiste(-5, 0, -5, 5, 1.300, 5, DRACHENFARBEN[n % 6][i ? 0 : 1]); } } }
  /* Preisuhr am Münzturm */
  if ((Math.abs(ich.px - TURM[0]) < 26 && ich.pz < 48 || karteAn) && !(schnitt.modus === 1 && imTurm())) { x = TURM[0] + 0.5; y = GRUND + 10.6; z = TURM[1] + 5.02; tl.so = 1; tl.hi = 15; tl.la = 6; tl.sx = TURM[0]; tl.sz = TURM[1] + 6; figurSetzen(x, y, z, 0, 1.5); kiste(-17, -17, -1, 17, 17, 1, '#8A5A3C'); kiste(-15, -15, 0.800, 15, 15, 1.400, '#FFF7E6'); kiste(-13, 4, 1.300, -6, 13, 1.800, '#5BB3D0'); kiste(-5, 8, 1.300, 5, 13, 1.800, '#5BAE52'); kiste(6, 4, 1.300, 13, 13, 1.800, '#E2573F'); a = uhrzeiger += (uhrStand() / 4 * 0.95 - uhrzeiger) * 0.04; teil(0, -7, 2, 0, -a); kiste(-1, -2, 0, 1, 15, 0.800, '#12303A'); teil(0, -7, 2); kiste(-2.200, -2.200, 0, 2.200, 2.200, 1.200, '#FFC93C'); }
  /* Der Hebel steht schräg, je nachdem, wohin man ihn zuletzt gezogen hat */
  if (Math.abs(ich.px - TURM[0]) < 9 && Math.abs(ich.pz - TURM[1]) < 9) { tl.so = 0.4; tl.hi = 12; tl.la = 10; tl.sx = TURM[0]; tl.sz = TURM[1] - 2; figurSetzen(TURM[0] + 0.5, GRUND + 6.7, TURM[1] - 1.5, 0, 1); teil(0, 0, 0, 0, Math.sin(Math.min(1.5, Math.max(0, (zeit - (D().hebelzug || -9)) * 2)) * 2) * 0.8 - 0.35); kiste(-0.900, 0, -0.900, 0.900, 15, 0.900, '#8C979B'); kiste(-2.200, 14, -2.200, 2.200, 18.500, 2.200, '#D9412F'); }
  /* Windsack auf der Sturmwarte */
  if (ich.px > 58 && ich.pz < 52 || karteAn) { tl.so = 1; tl.hi = 15; tl.la = 0; tl.sx = WARTE[0]; tl.sz = WARTE[1]; figurSetzen(WARTE[0] - 3 + 0.5, GRUND + 6, WARTE[1] + 0.5, 0, 1.2); kiste(-0.600, 0, -0.600, 0.600, 30, 0.600, '#8C979B'); a = 0.25 + wetter.sturm * 0.5; for (i = 0; i < 4; i++) { teil(i * 5.500, 27 - i * (1 - wetter.sturm) * 2.200, 0, 0, -0.35 * (1 - wetter.sturm) + Math.sin(zeit * (3 + wetter.sturm * 8) - i) * 0.12); kiste(0, -2.600 + i * 0.400, -2.600 + i * 0.400, 5.700, 2.600 - i * 0.400, 2.600 - i * 0.400, i % 2 ? '#FFFFFF' : '#D9412F'); } }
}
/* Was die Leute über ihr Geschäft hinaus anbieten */
var DIENST = {
  sami: function () { return ['Geld wechseln', wechselZeigen, 'perle']; }, taler: function () { return ['Zum Sparbuch', bankZeigen, 'sparbuch']; }
};
