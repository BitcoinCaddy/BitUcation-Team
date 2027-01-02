/* ---------- Die Spiele der Papageieninsel ----------
   Saftstand, Geheimschrift, Kaufhaus, gemeinsame Kasse, Druckerei, Schulden und Angeln. Zahlen und Texte wie an den Orten 7 bis 12
   der ersten Kinderwelt. */
var verkauf = null, gaeste = [], angel = null;
function anzahlKnopf(text, name, fn, aus) { return el('button.w-knopf.w-hell.w-rund', { type: 'button', 'aria-label': name, disabled: aus, klick: function () { ton('tipp'); fn(); } }, text); }

/* ---------- Kapitel 8: Saftstand ----------
   max: So viel ist jeder Gast höchstens bereit zu bezahlen */
var STANDORT = [27, 57];
var SAFT = {
  sonne: { bild: 'sonne', text: 'Die Sonne brennt. Viele Gäste haben großen Durst.', max: [5, 5, 4, 4, 4, 4, 3, 3, 2, 2, 2, 1] },
  wolke: { bild: 'wolke', text: 'Es ist bewölkt. Da kommen weniger Gäste.', max: [4, 3, 3, 3, 2, 2, 2, 1] },
  regen: { bild: 'regen', text: 'Es regnet. Nur ein paar Gäste kommen vorbei.', max: [3, 2, 2, 2, 1] }
};
var SAFTWETTER = ['sonne', 'wolke', 'sonne', 'regen'], KLUNKERPREIS = 2;
function saftZiel() { return gross() ? 20 : 10; }
function saft() { return D().saft || (D().saft = { runde: 0, gewinn: 0, becher: 8, preis: 3 }); }
function standPlan() {
  var x = STANDORT[0], z = STANDORT[1], g = GRUND + 1, l = [], i; for (i = 0; i < 4; i++) { l.push([x + i, g, z, i === 1 ? 'theke' : 'tisch']); }
  [[0, 0, 1], [3, 0, 1], [0, -1, 0], [3, -1, 0], [0, -1, 1], [3, -1, 1]].forEach(function (p) { l.push([x + p[0], g + p[2], z + p[1], 'zaun']); }); for (i = 0; i < 4; i++) { l.push([x + i, g + 2, z - 1, i % 2 ? 'stoffweiss' : 'stoffgelb'], [x + i, g + 2, z, i % 2 ? 'stoffweiss' : 'stoffgelb']); } return l;
}
function amStand() { return Math.abs(ich.x - STANDORT[0] - 1.5) < 5 && Math.abs(ich.z - STANDORT[1]) < 5; }
/* Klunker macht den Großen ab der zweiten Runde Konkurrenz */
function konkurrenz() { return gross() && saft().runde > 0; }
function standZeigen() {
  var s = saft(), w = SAFT[SAFTWETTER[s.runde % 4]], inhalt = el('div'), extra = false, darf = jetzt() && jetzt().saft || spiel.frei || spiel.kapitel > 7; if (!darf) { melde('Der Stand ist noch nicht fertig.', 'becher'); return; }
  function male() {
    var max = Math.min(12, habe('orange')), je = extra ? 2 : 1; s.becher = klemme(s.becher, 1, Math.max(1, max)); leer(inhalt);
    inhalt.appendChild(el('div.w-tauschkopf', {}, [bildEl(w.bild, '.w-gross'), el('div.w-spruch', { role: 'status' }, w.text + (konkurrenz() ? ' Nebenan verkauft Käpt’n Klunker einen Becher für ' + KLUNKERPREIS + ' Muscheln.' : ''))]));
    if (!max) { inhalt.appendChild(el('p.w-brief', {}, 'Du hast keine Orangen mehr. Pflück dir neue in Noas Garten.')); inhalt.appendChild(knopf('Alles klar!', function () { fensterZu(); }, 'haupt')); return; }
    inhalt.appendChild(el('div.w-regler', {}, [el('span', {}, [bildEl('becher'), el('b', {}, 'Wie viele Becher?')]), el('div', {}, [anzahlKnopf('−', 'Ein Becher weniger', function () { s.becher--; male(); }, s.becher < 2), el('strong', {}, String(s.becher)), anzahlKnopf('+', 'Ein Becher mehr', function () { s.becher++; male(); }, s.becher >= max)])]));
    inhalt.appendChild(el('div.w-regler', {}, [el('span', {}, [bildEl('muschel'), el('b', {}, 'Was kostet ein Becher?')]), el('div', {}, [1, 2, 3, 4, 5].map(function (p) { return el('button.w-knopf.w-rund.' + (s.preis === p ? 'w-haupt' : 'w-hell'), { type: 'button', 'aria-pressed': String(s.preis === p), 'aria-label': anzahl('muschel', p), klick: function () { ton('tipp'); s.preis = p; male(); } }, String(p)); }))]));
    if (konkurrenz()) { inhalt.appendChild(el('button.w-knopf.w-breitknopf.' + (extra ? 'w-haupt' : 'w-hell'), { type: 'button', 'aria-pressed': String(extra), klick: function () { ton('tipp'); extra = !extra; male(); } }, [bildEl('ananas'), el('span', {}, 'Mit frischer Ananas. Schmeckt besser, kostet dich aber eine Muschel mehr.')])); }
    inhalt.appendChild(el('p.w-leise', {}, 'Kosten: ' + s.becher * je + ' Muscheln. ' + (s.runde ? 'Zuletzt verkauft: ' + (s.letztes || 0) + ' Becher. ' : '') + (habe('orange') < 12 ? 'Deine Orangen reichen für ' + habe('orange') + ' Becher.' : '')));
    inhalt.appendChild(knopf('Stand öffnen!', function () { fensterZu(true); verkaufStart(extra); }, 'haupt', 'becher'));
  }
  male(); fenster('Dein Saftstand', [inhalt]);
}
function verkaufStart(ananas) {
  var s = saft(), w = SAFTWETTER[s.runde % 4], d = konkurrenz(); verkauf = { wetter: w, becher: s.becher, da: s.becher, preis: s.preis, ananas: ananas, max: mischen(SAFT[w].max), nr: 0, t: 0.4, ein: 0, verkauft: 0, teuer: 0, leer: 0, drueben: 0, gegner: d, tempo: 1 }; gaeste = [];
  hinstellen(ich, STANDORT[0] + 1, STANDORT[1] - 1); ich.zielDreh = ich.dreh = 0; waehle(null); if (w === 'regen') { wetter.ziel = 0.55; } if (d) { D().plaetze = D().plaetze || {}; D().plaetze.klunker = [STANDORT[0] + 9, STANDORT[1] - 1, null, 'still', 0]; hinstellen(leuteFinden('klunker'), STANDORT[0] + 9, STANDORT[1] - 1); [0, 1].forEach(function (i) { setze(STANDORT[0] + 9 + i, GRUND + 1, STANDORT[1], B.tisch); }); } ton('glocke'); kasseMalen();
}
function kasseMalen() {
  leer(ui.kasse); ui.kasse.classList.toggle('w-da', !!verkauf); document.getElementById('welt').classList.toggle('w-verkauf', !!verkauf); if (!verkauf) { return; }
  ui.kasse.appendChild(el('span', {}, [bildEl('becher'), el('b', {}, String(verkauf.da))])); ui.kasse.appendChild(el('span', {}, [bildEl('muschel'), el('b', {}, String(verkauf.ein))])); ui.kasse.appendChild(el('button.w-knopf.w-hell', { type: 'button', 'aria-pressed': String(verkauf.tempo > 1), klick: function () { ton('tipp'); verkauf.tempo = verkauf.tempo > 1 ? 1 : 3; kasseMalen(); } }, verkauf.tempo > 1 ? 'Langsamer' : 'Schneller'));
}
/* Gäste kommen über den Strand, schauen auf den Preis und kaufen oder gehen weiter */
function gastKommt() {
  var v = verkauf, links = v.nr % 2 === 0, a = links ? [22, 53] : [43, 58], max = v.max[v.nr], geht = false, z, g; if (v.gegner) { /* Bei Klunker ist es vielleicht billiger */ geht = v.ananas ? v.preis > KLUNKERPREIS + 2 : v.preis > KLUNKERPREIS || (v.preis === KLUNKERPREIS && v.nr % 2 === 1); }
  z = geht ? [STANDORT[0] + 9 + v.nr % 2, STANDORT[1] + 2] : [STANDORT[0] + (v.nr + 1) % 4, STANDORT[1] + 1 + v.nr % 2];
  g = laeufer(a[0], a[1], { wer: gastAussehen(), nr: v.nr, max: max + (v.ananas ? 2 : 0), geht: geht, zustand: 'kommt', eigen: v.nr, pause: 0 }); g.ziel = z; v.nr++; gaeste.push(g); gastWeg(g, z);
}
function gastWeg(g, z) { var w = wegSuchen(g.x, g.y, g.z, z[0], z[1], function (a, b, c) { return a === z[0] && c === z[1]; }, 1500); if (w && w.da) { g.weg = w.weg; } else { hinstellen(g, z[0], z[1]); } }
function gastTick(g, dt) {
  var v = verkauf, p; bewege(g, dt); if (g.jubel > 0) { g.jubel -= dt; g.tut = 'jubelt'; } else { g.tut = ''; } if (g.t < 1) { return; }
  if (g.weg && g.weg.length) { p = g.weg.shift(); if (!schritt(g, p[0] - g.x, p[2] - g.z, 4.2)) { g.weg = null; if (g.zustand === 'geht') { g.zustand = 'fort'; } } return; }
  g.lauf = Math.max(0, g.lauf - dt * 6); g.pause -= dt; if (g.pause > 0) { return; }
  if (g.zustand === 'kommt') { g.zustand = 'schaut'; g.zielDreh = Math.PI; g.pause = 0.7; return; }
  if (g.zustand === 'schaut') {
    if (g.geht) { v.drueben++; g.blase = icon('becher'); } else if (!v.da) { v.leer++; g.blase = '<b>leer!</b>'; ton('nein'); } else if (g.max < v.preis) { v.teuer++; g.blase = '<b>zu teuer!</b>'; ton('nein'); } else { v.da--; v.verkauft++; v.ein += v.preis; g.blase = icon('becher'); g.jubel = 0.9; ton('muschel'); arbeite('baut', 0.3, function () { }); }
    kasseMalen(); g.zustand = 'weiter'; g.pause = 1; return;
  }
  if (g.zustand === 'weiter') { g.blase = ''; g.zustand = 'geht'; gastWeg(g, g.nr % 2 ? [22, 53] : [43, 58]); return; } g.zustand = 'fort';
}
function verkaufTick(dt) {
  var v = verkauf, i; dt *= v.tempo; v.t -= dt; if (v.t <= 0 && v.nr < v.max.length) { v.t = 1.15; gastKommt(); }
  for (i = 0; i < v.tempo; i++) { gaeste.forEach(function (g) { gastTick(g, dt / v.tempo); }); } gaeste = gaeste.filter(function (g) { return g.zustand !== 'fort'; });
  if (v.nr >= v.max.length && gaeste.every(function (g) { return g.zustand === 'geht'; })) { gaeste = []; verkaufEnde(); }
}
function verkaufEnde() {
  var v = verkauf, s = saft(), je = v.ananas ? 2 : 1, kosten = v.becher * je, g = v.ein - kosten, uebrig = v.becher - v.verkauft, rat, zeile = function (t, n, kl) { return el('div.w-rechnung' + (kl || ''), {}, [el('span', {}, t), el('b', {}, n)]); };
  verkauf = null; kasseMalen(); wetter.ziel = 0; if (D().plaetze) { D().plaetze.klunker = null; } gibWeg('orange', Math.min(v.becher, habe('orange'))); geld.basis += v.ein; geld.kassen.noa = (geld.kassen.noa || 0) + kosten; if (g > 0) { nimmAuf('muschel', g); } else if (g < 0) { gibWeg('muschel', Math.min(-g, habe('muschel'))); }
  s.runde++; s.gewinn = Math.max(0, s.gewinn + g); s.letztes = v.verkauft; s.verkauft = (s.verkauft || 0) + v.verkauft; ton(g > 0 ? 'fest' : 'nein'); if (g > 0) { konfetti(); }
  rat = v.drueben > 3 ? 'Viele Gäste sind zu Klunker gegangen. Dort war es billiger. Entweder du wirst auch billiger oder dein Saft wird besser.' : v.teuer > v.max.length / 2 ? 'Den meisten war der Saft zu teuer. Wer zu viel verlangt, verkauft fast nichts.' : uebrig > 2 ? ZAHLWORT[uebrig].charAt(0).toUpperCase() + ZAHLWORT[uebrig].slice(1) + ' Becher hat niemand gekauft. Bezahlen musstest du sie trotzdem.' : v.leer > 2 ? 'Ausverkauft! Ein paar Gäste gingen durstig nach Hause.' : v.teuer < 1 && v.preis < 3 ? 'Alle haben sofort gekauft. Vielleicht wären manche bereit, mehr zu bezahlen?' : 'Das war ein guter Preis!';
  fenster('Feierabend am Saftstand', [el('div.w-rechnungen', {}, [zeile('Verkauft', v.verkauft + ' von ' + v.becher + ' Bechern'), zeile('Eingenommen', anzahl('muschel', v.ein)), zeile('Kosten für die Becher', '− ' + kosten), zeile(g < 0 ? 'Verlust' : 'Gewinn', String(Math.abs(g)), g < 0 ? '.w-verlust' : '.w-gewinn')]), el('p.w-brief', {}, rat), el('p.w-leise', {}, spiel.frei ? '' : 'Gewinn bisher: ' + s.gewinn + ' von ' + saftZiel()), knopf('Weiter', function () { fensterZu(); }, 'haupt')], { zu: function () { hudStand.ziel = null; speichern(); } });
}

/* ---------- Kapitel 9: Geheimschrift ---------- */
var GEHEIMTEXT = { tempel: { k: 'VOR DEM TEMPEL', g: 'GRABE VOR DEM TEMPEL', ziel: 'Grab vor dem Tempel', wo: 'Vor dem Tempel' }, wasserfall: { k: 'BEIM WASSERFALL', g: 'GRABE RECHTS VOM WASSERFALL', ziel: 'Grab neben dem Wasserfall', wo: 'Beim Wasserfall' } };
function geheim() { return D().geheim || (D().geheim = { ort: Math.random() < 0.5 ? 'tempel' : 'wasserfall', dreh: gross() ? 3 + Math.floor(Math.random() * 9) : 1 + Math.floor(Math.random() * 3) }); }
function verschieben(t, n) { return t.replace(/[A-Z]/g, function (c) { return String.fromCharCode((c.charCodeAt(0) - 65 + n + 26) % 26 + 65); }); }
function scheibenBild(n) {
  var s = '<svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="117" fill="#FFE27A" stroke="#D99A00" stroke-width="4"/><circle cx="120" cy="120" r="84" fill="#fff" stroke="#1C8C94" stroke-width="4"/><path d="M120 2l-9 -1h18z" fill="#D9412F"/>', i, a;
  for (i = 0; i < 26; i++) { a = i / 26 * Math.PI * 2; s += '<text x="' + (120 + Math.sin(a) * 100).toFixed(1) + '" y="' + (120 - Math.cos(a) * 100 + 6).toFixed(1) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#12303A">' + String.fromCharCode(65 + (i + n) % 26) + '</text><text x="' + (120 + Math.sin(a) * 68).toFixed(1) + '" y="' + (120 - Math.cos(a) * 68 + 5).toFixed(1) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#136A70">' + String.fromCharCode(65 + i) + '</text>'; }
  return s + '<path d="M107 6h26v64h-26z" fill="none" stroke="#D9412F" stroke-width="4" rx="6"/></svg>';
}
function geheimZeigen() {
  var g = geheim(), t = nachStufe(GEHEIMTEXT[g.ort]), code = verschieben(t, g.dreh), n = 0, inhalt = el('div'), spruch = gross() ? 'Dreh an der Scheibe, bis du Lins Nachricht lesen kannst. Außen steht der geheime Buchstabe, innen der echte.' : 'Lin sagt: Dreh, bis außen über dem A ein ' + String.fromCharCode(65 + g.dreh) + ' steht. Dann kannst du alles lesen!', frage2 = false;
  function male() {
    var links = el('div'); leer(inhalt); links.appendChild(el('p', { role: 'status' }, spruch));
    links.appendChild(el('div.w-geheimtext', { 'aria-label': 'Nachricht: ' + verschieben(code, -n) }, code.split(' ').map(function (w) { return el('span', {}, w.split('').map(function (c) { return el('i', {}, [el('small', {}, c), el('b', {}, verschieben(c, -n))]); })); })));
    if (frage2) { inhalt.appendChild(links); inhalt.appendChild(el('p.w-brief', {}, 'Wo hat Lin ihre Kiste vergraben?')); inhalt.appendChild(el('div.w-antworten.w-wahl', {}, mischen(['Vor dem Tempel', 'Beim Wasserfall', 'Unter der Schule']).map(function (a) { return knopf(a, function () { if (a === GEHEIMTEXT[g.ort].wo) { ton('ja'); fensterZu(true); naechster(); } else { ton('nein'); frage2 = false; spruch = 'Lies noch einmal ganz genau! Dreh weiter, bis echte Wörter dastehen.'; male(); } }, 'hell'); }))); return; }
    links.appendChild(knopf('Ich kann es lesen!', function () { frage2 = true; male(); }, 'haupt', 'lupe')); inhalt.appendChild(el('div.w-geheimteile', {}, [links, el('div.w-scheibe', {}, [anzahlKnopf('◀', 'Zurückdrehen', function () { n = (n + 25) % 26; male(); }), el('div.w-scheibenbild', { html: scheibenBild(n) }), anzahlKnopf('▶', 'Weiterdrehen', function () { n = (n + 1) % 26; male(); })])]));
  }
  male(); fenster('Lins Geheimschrift', [inhalt], { breit: 1 });
}
function schatzOrt() { return SCHATZORT[geheim().ort]; }
function schatzLegen() { var o = schatzOrt(); if (D().schatzDa || hol(o[0], GRUND, o[1]) === B.schatz) { return; } fuelle(o[0], GRUND + 1, o[1], o[0], GRUND + 2, o[1], 0); setze(o[0], GRUND, o[1], B.schatz); setze(o[0], GRUND - 1, o[1], B.erde); if (!habe('schaufel')) { nimmAuf('schaufel', 1); } }
function schatzFund() {
  D().schatzDa = 1; ton('fund'); konfetti(); nimmAuf('feder', 3); nimmAuf('brueckenplan', 1);
  fenster('Lins zweite Kiste!', [el('div.w-lernkarte', {}, [bildEl('kisteoffen', '.w-riesig'), el('p', {}, 'In der Kiste liegen Lins Murmeln, drei Papageienfedern und ein alter Bauplan. Darauf ist eine Brücke gezeichnet!')]), knopf('Alles einpacken', function () { fensterZu(); }, 'haupt')], { zu: naechster });
}

/* ---------- Kapitel 10: Klunkers Kaufhaus ----------
   [Bild, Name, Schild, klein gedruckt, Trick oder leer, Erklärung, Zusatz für Große, k nur Kleine, g nur Große] */
var WARE = [
  ['knusper', 'Knusper-Kapitän', 'Das Müsli der Helden!', '', 'Der Figuren-Trick', 'Der Kapitän macht das Müsli nicht leckerer. Er soll dich nur anlocken.', 'Solche Packungen stehen oft genau so hoch im Regal, dass Kinder sie sehen.'],
  ['ball', 'Ball', 'Nur heute!', '', 'Der Beeil-dich-Trick', 'Du sollst schnell kaufen und nicht nachdenken. Meistens gibt es den Ball morgen auch noch.', 'Im Internet läuft dazu gern eine Uhr rückwärts.'],
  ['apfel', 'Apfel', '1 Muschel', '', '', 'Hier ist kein Trick. Der Preis steht klar da und niemand drängelt dich.'],
  ['schuh', 'Turnschuhe', 'Statt 100 nur 20!', '', 'Der Durchstreich-Trick', 'Vielleicht haben die Schuhe nie 100 gekostet. Frag dich nur: Sind sie mir 20 wert?', 'In der EU muss ein Laden bei einem Rabatt den niedrigsten Preis der letzten 30 Tage nennen. Achte darauf!'],
  ['fragekiste', 'Fragekiste', 'Was ist wohl drin?', '4 Muscheln', 'Der Überraschungs-Trick', 'Du bezahlst und weißt nicht, wofür. Meistens ist nur etwas Kleines drin.', 'In Computerspielen heißen solche Kisten Lootboxen. Das ist fast wie ein Glücksspiel.'],
  ['topf', 'Blumentopf', '2 statt 3 Muscheln', 'weil er einen Kratzer hat', '', 'Hier ist kein Trick. Klunker sagt ehrlich, warum der Topf billiger ist.'],
  ['lolli', 'Lolli', 'Geschenkt!', 'wenn du 5 Ketten kaufst', 'Der Geschenkt-Trick', 'Geschenkt ist der Lolli nicht. Du musst ja erst fünf Ketten kaufen. Lies immer auch das Kleine!', 'Oft bezahlst du auch mit deinen Daten, zum Beispiel bei Gratis-Spielen.'],
  ['diamant', 'Edelsteine', '100 Steine für 5 Muscheln', 'für das Spiel „Piratenbucht“', 'Der Spielgeld-Trick', 'Mit Edelsteinen merkst du nicht mehr, wie viel echtes Geld du ausgibst.', 'Und das Kostüm im Spiel kostet dann zum Beispiel 120 Steine. Du musst also zwei Pakete kaufen.', 'g'],
  ['handy', 'Handy', 'Popstar Polly liebt es!', '', 'Der Star-Trick', 'Polly bekommt Geld dafür, dass sie das sagt. Vielleicht benutzt sie selbst ein ganz anderes.', 'Wer im Internet Werbung macht, muss es dazuschreiben. Achte auf die Wörter Werbung oder Anzeige.', 'g']
];
function warenListe() { return WARE.filter(function (w) { return !w[7] || (w[7] === 'k') === !gross(); }); }
function wareOffen() { var i, l = warenListe(), d = D().geprueft || []; for (i = 0; i < l.length; i++) { if (d.indexOf(l[i][0]) < 0) { return [WARENPLATZ[i][0], GRUND + 1, WARENPLATZ[i][1], 2.3]; } } return null; }
function wareZeigen(x, z) {
  var l = warenListe(), i, w, inhalt = el('div'), stand = '', s = jetzt(), aktiv = !!(s && s.waren); for (i = 0; i < WARENPLATZ.length; i++) { if (WARENPLATZ[i][0] === x && WARENPLATZ[i][1] === z) { w = l[i]; } } if (!w) { melde('Hier ist noch Platz im Regal.', 'kiste'); return; } if ((D().geprueft || []).indexOf(w[0]) >= 0) { stand = 'fertig'; }
  function schild() { return el('div.w-ladenschild', {}, [bildEl(w[0], '.w-riesig'), el('div', {}, [el('b', {}, w[1]), el('strong', {}, w[2]), w[3] ? el('small', {}, w[3]) : null])]); }
  function male(richtig) {
    leer(inhalt); inhalt.appendChild(schild());
    if (stand) { inhalt.appendChild(el('p.w-brief' + (richtig === false ? '' : '.w-gut'), { role: 'status' }, (richtig === true ? 'Richtig! ' : richtig === false ? 'Schau genau hin! ' : '') + (w[4] ? w[4] + ': ' : '') + w[5] + (gross() && w[6] ? ' ' + w[6] : ''))); if (w[0] === 'fragekiste' && habe('muschel') >= 4 && (D().fragekisten || 0) < 3) { inhalt.appendChild(knopf('Trotzdem eine kaufen, 4 Muscheln', fragekiste, 'hell', 'fragekiste')); } inhalt.appendChild(knopf('Weiter', function () { fensterZu(); }, 'haupt')); return; }
    if (!aktiv) { inhalt.appendChild(knopf('Aha!', function () { fensterZu(); }, 'haupt')); return; }
    inhalt.appendChild(el('p', {}, 'Was meinst du?')); inhalt.appendChild(el('div.w-antworten.w-wahl', {}, [knopf('Da steckt ein Trick dahinter!', function () { urteil(true); }, 'hell', 'lupe'), knopf('Das ist ehrlich', function () { urteil(false); }, 'hell', 'daumen')]));
  }
  function urteil(trick) { var gut = trick === !!w[4]; stand = 'fertig'; ton(gut ? 'ja' : 'nein'); (D().geprueft || (D().geprueft = [])).push(w[0]); D().tricksGut = (D().tricksGut || 0) + (gut ? 1 : 0); hudStand.ziel = null; male(gut); }
  function fragekiste() { var was = Math.random() < 0.8 ? 'kiesel' : 'stock'; gibWeg('muschel', 4); geld.kassen.klunker = (geld.kassen.klunker || 0) + 4; nimmAuf(was, 1); D().fragekisten = (D().fragekisten || 0) + 1; ton('nein'); fensterZu(true); rede([['klunker', 'frech', 'Und in der Fragekiste ist … ' + (was === 'kiesel' ? 'ein Kieselstein' : 'ein Stock') + '! Vielleicht hast du beim nächsten Mal mehr Glück.'], ['zwick', '', 'Vier Muscheln dafür? Davon liegt doch der ganze Strand voll!']]); }
  male(); fenster(w[1], [inhalt]);
}
/* Die Waren stehen als kleine Modelle auf den Podesten */
function wareMalen(id, x, y, z) {
  var d = Math.sin(zeit * 0.9 + x) * 0.45; tl.so = 0.4; tl.hi = 14; tl.la = 8; tl.sx = Math.floor(x); tl.sz = Math.floor(z); figurSetzen(x, y + 0.02 + Math.abs(Math.sin(zeit * 1.6 + x)) * 0.04, z, d, 1.25);
  switch (id) {
    case 'knusper': kiste(-4, 0, -1.500, 4, 10, 1.500, '#8C4A7A'); kiste(-4, 8, 1.400, 4, 10, 1.700, '#FFC93C'); kiste(-2, 3, 1.400, 2, 6.500, 1.800, '#EFBE98'); kiste(-3, 6, 1.400, 3, 7.300, 2, '#1C2A52'); break;
    case 'ball': kiste(-3.500, 0.500, -2.500, 3.500, 6.500, 2.500, '#D9534F'); kiste(-2.500, 0, -2.400, 2.500, 7, 2.400, '#FFFFFF'); kiste(-2.500, 0.500, -3.500, 2.500, 6.500, 3.500, '#3F92C4'); break;
    case 'apfel': kiste(-3, 0, -3, 3, 5.500, 3, '#D9412F'); kiste(-0.400, 5.500, -0.400, 0.400, 7.500, 0.400, '#6B4029'); kiste(0.400, 6.500, -0.600, 2.600, 7.300, 0.600, '#4E8F3A'); break;
    case 'schuh': kiste(-2, 0, -5, 2, 1.500, 5, '#FFFFFF'); kiste(-2, 1.500, -5, 2, 5.500, -0.500, '#1C8C94'); kiste(-2, 1.500, -0.500, 2, 3.600, 5, '#1C8C94'); kiste(-1.200, 3.600, 0, 1.200, 4, 3, '#FFFFFF'); break;
    case 'fragekiste': kiste(-4, 0, -4, 4, 6, 4, '#5B4B8A'); kiste(-4.600, 5.500, -4.600, 4.600, 8, 4.600, '#7564AB'); kiste(-0.700, 1, 3.900, 0.700, 2, 4.300, '#FFE27A'); kiste(-1.500, 2.800, 3.900, 1.500, 5, 4.300, '#FFE27A'); break;
    case 'topf': kiste(-3, 0, -3, 3, 5, 3, '#C25B3A'); kiste(-3.600, 5, -3.600, 3.600, 6.500, 3.600, '#DB7650'); kiste(-0.500, 6.500, -0.500, 0.500, 9.500, 0.500, '#3F8839'); kiste(-1.800, 9, -1.800, 1.800, 11.500, 1.800, '#F0588F'); break;
    case 'lolli': kiste(-0.400, 0, -0.400, 0.400, 6, 0.400, '#FFF7E6'); kiste(-3, 5, -0.900, 3, 11, 0.900, '#D9412F'); kiste(-1.500, 6.500, 0.800, 1.500, 9.500, 1.100, '#FFFFFF'); break;
    case 'diamant': kiste(-3.500, 3, -2, 3.500, 6, 2, '#5BB3D0'); kiste(-2.300, 6, -1.300, 2.300, 7.500, 1.300, '#8FD3E6'); kiste(-2, 1.500, -1.300, 2, 3, 1.300, '#3E9FC0'); kiste(-0.800, 0, -0.700, 0.800, 1.500, 0.700, '#3E9FC0'); break;
    default: kiste(-2.500, 0, -0.500, 2.500, 9, 0.500, '#12303A'); kiste(-2, 1, 0.400, 2, 8.200, 0.700, '#F2A9C8'); break;
  }
}

/* ---------- Kapitel 11: Wer bezahlt die Brücke? ----------
   [wer, hat, gibt freiwillig, danach nur noch, zahlt bei „ein Fünftel“, läuft so oft hinüber] */
var RAT = [['ada', 30, 6, 3, 6, 4], ['tarik', 20, 4, 2, 4, 6], ['noa', 10, 5, 4, 2, 10], ['wolle', 15, 3, 1, 3, 3], ['ben', 5, 2, 0, 1, 5], ['klunker', 70, 0, 0, 14, 2]];
var REGEL = [
  ['Alle zahlen gleich viel', 'Jeder gibt 5 Muscheln.', 'Einfach und schnell erklärt. Aber Ben hat danach gar nichts mehr. Und Klunker merkt es kaum.', 'So eine Steuer heißt Kopfsteuer. Sie gibt es heute fast nirgends mehr.'],
  ['Wer mehr hat, zahlt mehr', 'Von je 5 Muscheln gibt jeder 1 ab.', 'Jeder behält noch etwas. Klunker zahlt am meisten und hat trotzdem am meisten übrig. Er findet das ungerecht.', 'Eine von fünf Muscheln, das sind 20 Prozent. Bei uns zahlen Menschen, die viel verdienen, sogar einen höheren Anteil.'],
  ['Wer hinüberläuft, zahlt', 'Jedes Mal kostet 1 Muschel.', 'Wer die Brücke oft benutzt, zahlt viel. Noa und Ben müssen jeden Tag zur Schule. Am Ende haben beide nichts mehr.', 'So etwas heißt Maut oder Gebühr. In manchen Ländern gibt es das auf Autobahnen.']
];
function zahltNach(r, regel) { return regel === 0 ? 5 : regel === 1 ? r[4] : r[5]; }
/* Warum gibt jemand so viel? Ein Satz für jeden, in der Reihenfolge von RAT */
var KASSENWORT = ['Sechs Muscheln von mir! Über die Brücke kommen meine Kunden.', 'Ich gebe vier. Den Rest brauche ich für mein Boot.', 'Fünf! Das ist die Hälfte von allem, was ich habe. Aber ich muss jeden Tag hinüber.', 'Drei Muscheln. Ich gehe selten hinüber. Aber eine Brücke ist für alle gut.', 'Zwei. Ich habe ja selbst nur fünf.', 'Ich gebe nichts. Aber ruft mich, wenn die Brücke fertig ist!'];
function kasseZeigen() {
  var inhalt = el('div'), n = 0, phase = 0, wer = 'rosa', laune = 'froh', text = 'Wir brauchen 30 Muscheln für Holz und Seile. Wer gibt freiwillig etwas dazu?', dazu = '';
  function summe() { return RAT.reduce(function (s, r, i) { return s + (i < n ? r[phase ? 3 : 2] : 0); }, 0); }
  function male() {
    leer(inhalt); inhalt.appendChild(kopfzeile(wer, laune, text)); if (dazu) { inhalt.appendChild(el('p.w-dazu', { role: 'status' }, dazu)); }
    inhalt.appendChild(el('div.w-ratsliste.w-kassenliste', {}, RAT.map(function (r, i) { return el('div.w-ratszeile' + (i < n ? '' : '.w-wartet'), {}, [el('span.w-kopf', { html: gesicht(r[0], i < n && r[0] === 'klunker' ? 'frech' : phase && i < n && r[3] < r[2] ? 'traurig' : 'froh') }), el('span', {}, LEUTE[r[0]].name), el('b' + (phase && r[3] < r[2] ? '.w-weniger' : ''), {}, i < n ? String(r[phase ? 3 : 2]) : '')]); })));
    inhalt.appendChild(el('div.w-topf', {}, [bildEl('muschel'), el('div.w-balken', {}, el('i', { style: 'width:' + summe() / 30 * 100 + '%' })), el('b', {}, summe() + ' von 30')]));
    inhalt.appendChild(knopf(phase ? 'Wir brauchen eine Regel!' : n < RAT.length ? (n ? 'Und ' + LEUTE[RAT[n][0]].name + '?' : 'Weiter') : 'Weiter', weiter, 'haupt'));
  }
  /* Einer nach dem anderen kommt zu Wort. Weiter geht es erst auf Knopfdruck, so bleibt Zeit zum Lesen und Zuhören */
  function weiter() {
    if (phase) { fensterZu(true); naechster(); return; }
    if (n < RAT.length) { wer = RAT[n][0]; laune = wer === 'klunker' ? 'frech' : wer === 'ben' ? 'denkt' : 'froh'; text = KASSENWORT[n]; n++; ton(RAT[n - 1][2] ? 'muschel' : 'nein'); male(); return; }
    phase = 1; ton('nein'); wer = 'ben'; laune = 'traurig'; text = 'Wenn Klunker nichts gibt, gebe ich auch nichts!'; dazu = 'Und schon wollen die anderen auch weniger geben.'; male();
  }
  male(); fenster('Die Sammelkasse', [inhalt], { fest: 1 });
}
function regelZeigen() {
  var inhalt = el('div'), an = -1, da = {};
  function male() {
    leer(inhalt); inhalt.appendChild(el('p', {}, an < 0 ? 'Schau dir alle drei Regeln an. Welche findest du am gerechtesten?' : 'Jedes Mal kommen genau 30 Muscheln zusammen. Aber für jeden fühlt es sich anders an.'));
    inhalt.appendChild(el('div.w-regeln', {}, REGEL.map(function (r, i) { return el('button.w-regel' + (an === i ? '.w-an' : ''), { type: 'button', 'aria-pressed': String(an === i), klick: function () { ton('tipp'); an = i; da[i] = 1; male(); } }, [el('b', {}, r[0]), el('span', {}, r[1]), da[i] ? el('i.w-haken', { html: icon('haken2') }) : null]); })));
    if (an < 0) { return; }
    inhalt.appendChild(el('div.w-ratsliste.w-voll2', {}, RAT.map(function (r) { var p = zahltNach(r, an), h = r[1]; return el('div.w-ratszeile', {}, [el('span.w-kopf', { html: gesicht(r[0], h - p ? 'froh' : 'traurig') }), el('div.w-besitz', { 'aria-label': LEUTE[r[0]].name + ' hatte ' + h + ', zahlt ' + p + ' und behält ' + (h - p) }, [el('i', { style: 'width:' + (h - p) / 70 * 100 + '%' }), el('i.w-abgabe', { style: 'width:' + p / 70 * 100 + '%' })]), el('span.w-klein2', {}, 'zahlt ' + p + ', behält ' + (h - p))]); })));
    inhalt.appendChild(el('p.w-brief', {}, REGEL[an][2] + (gross() ? ' ' + REGEL[an][3] : ''))); inhalt.appendChild(knopf(da[0] && da[1] && da[2] ? 'Diese Regel nehmen wir' : 'Schau dir erst alle drei an', function () { if (!(da[0] && da[1] && da[2])) { ton('nein'); return; } fensterZu(true); D().regel = an; ton('ja'); regelGewaehlt(); }, da[0] && da[1] && da[2] ? 'haupt' : 'hell'));
  }
  male(); fenster('Welche Regel ist gerecht?', [inhalt], { breit: 1 });
}
function brueckenPlan() {
  var l = [], a, i, z, g = GRUND; for (i = 1; i < 5; i++) { [BRUECKE[2] - i, BRUECKE[0] + i].forEach(function (x, j) { if (j && x >= BRUECKE[2] - i) { return; } for (z = BRUECKE[1]; z <= BRUECKE[3]; z++) { l.push([x, g, z, 'bretter']); } l.push([x, g + 1, BRUECKE[1], 'zaun'], [x, g + 1, BRUECKE[3], 'zaun']); }); }
  a = {}; return l.filter(function (p) { var k = p.slice(0, 3).join(); if (a[k]) { return false; } a[k] = 1; return true; });
}
function anDerBruecke() { return ich.x > BRUECKE[0] - 7 && ich.x < BRUECKE[2] + 8 && ich.z > BRUECKE[1] - 6 && ich.z < BRUECKE[3] + 6; }
function wegLaenge(x0, z0, x1, z1) { var w = wegSuchen(x0, standplatz(x0, z0), z0, x1, z1, function (a, b, c) { return a === x1 && c === z1; }, 9000); return w && w.da ? w.weg.length : 0; }

/* ---------- Kapitel 12: Papageientaler ---------- */
var SCHEINFARBE = [['#6FAF8E', '#2F6B4F', '#DDF1E6'], ['#E8A24C', '#8F4F12', '#FFF0D3'], ['#8FB8E0', '#24517E', '#E6F1FB'], ['#C79BD3', '#6E365E', '#F6E8FA']], SCHEINMOTIV = ['papagei', 'krebs', 'palme', 'boot'];
/* o.licht: Wasserzeichen sichtbar, o.kipp: Zahl hat die andere Farbe, o.rand: rauer Rand hervorgehoben */
function scheinBild(s, o) {
  var f = SCHEINFARBE[s.farbe], i, r = ''; o = o || {}; for (i = 0; i < 14; i++) { r += '<path d="M' + (12 + i * 17) + ' 5v8M' + (12 + i * 17) + ' 117v8" stroke="' + f[1] + '" stroke-width="' + (o.rand ? 5 : 2.500) + '" stroke-linecap="round"/>'; }
  return '<svg viewBox="0 0 250 130" aria-hidden="true"><rect x="2" y="2" width="246" height="126" rx="10" fill="' + (o.licht ? '#FFF9DC' : f[0]) + '" stroke="' + f[1] + '" stroke-width="3"/>' + (o.glatt ? '' : r) + '<rect x="16" y="17" width="218" height="96" rx="6" fill="' + f[2] + '" opacity="' + (o.licht ? 0.6 : 1) + '"/><circle cx="82" cy="65" r="38" fill="#fff" opacity=".8"/><g transform="translate(52 35) scale(.940)">' + BILD[SCHEINMOTIV[s.motiv]] + '</g>' +
    '<text x="176" y="78" text-anchor="middle" font-size="44" font-weight="700" fill="' + (o.kipp ? '#2C6FA8' : '#1E8449') + '">10</text><text x="176" y="101" text-anchor="middle" font-size="13" font-weight="700" fill="' + f[1] + '">Papageientaler</text>' + (o.licht && !o.ohneBild ? '<g transform="translate(196 22) scale(.560)" opacity=".5">' + BILD.papagei + '</g>' : '') + '</svg>';
}
function schein() { return D().schein || { motiv: 0, farbe: 0 }; }
function presseZeigen() {
  var s = jetzt(), e = { motiv: schein().motiv, farbe: schein().farbe }, inhalt = el('div'); if (!(s && s.presse)) { if (D().schein) { fenster('Dein Papageientaler', [el('div.w-schein', { html: scheinBild(schein()) }), knopf('Schön!', function () { fensterZu(); }, 'haupt')]); } else { melde('Das ist Frau Wolles Druckerpresse.', 'taler'); } return; }
  function male() {
    leer(inhalt); inhalt.appendChild(el('div.w-schein', { html: scheinBild(e) })); inhalt.appendChild(el('h3', {}, 'Was soll darauf sein?')); inhalt.appendChild(el('div.w-reihe', {}, SCHEINMOTIV.map(function (m, i) { return el('button.w-wahlknopf.w-motiv' + (e.motiv === i ? '.w-an' : ''), { type: 'button', 'aria-pressed': String(e.motiv === i), 'aria-label': ['Papagei', 'Krebs', 'Palme', 'Boot'][i], klick: function () { ton('tipp'); e.motiv = i; male(); } }, bildEl(m)); })));
    inhalt.appendChild(el('h3', {}, 'Welche Farbe?')); inhalt.appendChild(el('div.w-reihe', {}, SCHEINFARBE.map(function (f, i) { return el('button.w-wahlknopf' + (e.farbe === i ? '.w-an' : ''), { type: 'button', 'aria-pressed': String(e.farbe === i), 'aria-label': ['Grün', 'Orange', 'Blau', 'Lila'][i], klick: function () { ton('tipp'); e.farbe = i; male(); } }, el('i.w-eckig', { style: 'background:' + f[0] })); }))); inhalt.appendChild(knopf('Drucken!', function () { D().schein = e; fensterZu(true); ton('stein'); wackeln(0.2); s.presse(); }, 'haupt', 'taler'));
  }
  male(); fenster('Entwirf deinen Geldschein', [inhalt]);
}
var PRUEFUNG = [['fuehlen', 'Fühlen', 'hand'], ['licht', 'Ans Licht halten', 'sonne'], ['kippen', 'Kippen', 'dreh']];
var PRUEFTEXT = { fuehlen: ['Der Rand ist rau. Du spürst kleine Striche.', 'Der Rand ist ganz glatt.'], licht: ['Im Licht erscheint oben rechts ein kleiner Papagei.', 'Im Licht ist nichts zu sehen.'], kippen: ['Die Zahl wechselt von Grün zu Blau.', 'Die Zahl bleibt immer grün.'] };
function prueferListe() { return gross() ? ['ada', 'ben', 'tarik', 'noa'] : ['ada', 'ben', 'tarik']; }
/* fehlt: welche Geheimzeichen dem falschen Schein fehlen. Bei den Großen ist es nur eins */
function scheineVerteilen() { var d = {}; prueferListe().forEach(function (id) { var l = mischen(PRUEFUNG.map(function (p) { return p[0]; })), f = gross() ? l.slice(0, 1) : l.slice(0, 2); d[id] = mischen([{ echt: 1, fehlt: [] }, { echt: 0, fehlt: f }]); if (gross() && id === 'noa') { d[id] = [{ echt: 1, fehlt: [] }, { echt: 1, fehlt: [] }]; } }); D().scheine = d; D().scheinGeprueft = []; }
function scheinPruefen(id) {
  var l = D().scheine[id], i = 0, art = '', gesehen = {}, inhalt = el('div'), urteil = '', gut = true;
  function male() {
    var s = l[i], f = s.fehlt.indexOf(art) >= 0 ? 1 : 0; leer(inhalt); inhalt.appendChild(el('div.w-tauschkopf', {}, [el('span.w-kopf', { html: gesicht(id) }), el('div.w-spruch' + (urteil && gut ? '.w-gut' : ''), { role: 'status' }, urteil || (art ? PRUEFTEXT[art][f] : 'Schein ' + (i + 1) + ' von ' + l.length + ': Ist der echt?'))]));
    inhalt.appendChild(el('div.w-schein.w-pr-' + art, { html: scheinBild(schein(), { licht: art === 'licht', ohneBild: s.fehlt.indexOf('licht') >= 0, kipp: art === 'kippen' && !f, rand: art === 'fuehlen' && !f, glatt: art === 'fuehlen' && !!f }) }));
    if (urteil) { inhalt.appendChild(knopf(i < l.length - 1 ? 'Nächster Schein' : 'Fertig', function () { urteil = ''; art = ''; gesehen = {}; gut = true; if (++i >= l.length) { fensterZu(true); D().scheinGeprueft.push(id); hudStand.ziel = null; ton('ja'); if (D().scheinGeprueft.length >= prueferListe().length) { return; } rede([[id, 'froh', { ada: 'Danke! Falsche Scheine nehme ich nicht mehr an.', ben: 'Den falschen gebe ich gleich ab. Weitergeben darf man ihn nicht!', tarik: 'Gut, dass du so genau hinschaust.', noa: 'Beide echt? Puh, da bin ich froh!' }[id]]]); return; } male(); }, 'haupt')); return; }
    inhalt.appendChild(el('div.w-pruefen', {}, PRUEFUNG.map(function (p) { return el('button.w-knopf.' + (art === p[0] ? 'w-gewaehlt' : 'w-hell'), { type: 'button', klick: function () { ton('tipp'); art = p[0]; gesehen[p[0]] = 1; male(); } }, [bildEl(p[2]), el('span', {}, p[1])]); })));
    if (Object.keys(gesehen).length > 1) { inhalt.appendChild(el('div.w-antworten.w-wahl', {}, [knopf('Der ist echt', function () { entscheide(true); }, 'haupt'), knopf('Der ist falsch', function () { entscheide(false); }, 'haupt')])); } else { inhalt.appendChild(el('p.w-leise', {}, 'Prüf mindestens zwei Geheimzeichen.')); }
  }
  function entscheide(echt) { var s = l[i]; gut = echt === !!s.echt; ton(gut ? 'ja' : 'nein'); art = s.fehlt[0] || art; urteil = gut ? (s.echt ? 'Stimmt, der ist echt. Alle drei Zeichen sind da.' : 'Erwischt! ' + PRUEFTEXT[s.fehlt[0]][1]) : s.echt ? 'Doch, der ist echt! Alle drei Zeichen stimmen.' : 'Hoppla, der ist falsch. ' + PRUEFTEXT[s.fehlt[0]][1]; D().scheineGut = (D().scheineGut || 0) + (gut ? 1 : 0); male(); }
  male(); fenster('Echt oder falsch?', [inhalt]);
}
/* Farbspuren von der Druckerei bis hinter den Wasserfall */
function spurenLegen() {
  var w = wegSuchen(60, 12, 36, 50, 9, function (a, b, c) { return Math.abs(a - 50) < 2 && c === 9; }, 9000), l = []; if (w && w.da) { w.weg.forEach(function (p, i) { if (i % 2 === 0 && p[2] > 14 && ersetzbar(p[0], p[1], p[2]) && hol(p[0], p[1], p[2]) !== B.wasser && istFest(p[0], p[1] - 1, p[2]) && !info(p[0], p[1] - 1, p[2]).blatt) { setze(p[0], p[1], p[2], B.spur); l.push([p[0], p[1], p[2]]); } }); } D().spuren = l;
}
function spurNaechste() { var i, l = D().spuren || []; for (i = 0; i < l.length; i++) { if (hol(l[i][0], l[i][1], l[i][2]) === B.spur) { return [l[i][0], l[i][1], l[i][2], 1.4]; } } return [50, 11, 9, 2.4]; }
function spurenWeg() { (D().spuren || []).forEach(function (p) { if (hol(p[0], p[1], p[2]) === B.spur) { setze(p[0], p[1], p[2], 0); } }); D().spuren = null; }
function inHoehle2() { return ich.z < 11 && ich.x > 43 && ich.x < 56 && ich.y < 15; }

/* ---------- Kapitel 13: Schulden, die sich verdoppeln ---------- */
function kistenStellen(n) { var i, x = KISTENPLATZ[0], z = KISTENPLATZ[1], y, a, b; if (n && ich.x >= x && ich.x < x + 4 && ich.z >= z && ich.z < z + 4) { hinstellen(ich, x + 5, z + 4); } for (y = 0; y < 4; y++) { for (a = 0; a < 4; a++) { for (b = 0; b < 4; b++) { i = a + b * 4 + y * 16; setze(x + a, GRUND + 1 + y, z + b, i < n ? B.fracht : 0); } } } D().kisten = n; lichtNachholen(); }
function leihenZeigen(danach) {
  var w = 0, inhalt = el('div'), text = 'Tarik braucht 20 Muscheln, um Klunker auszuzahlen. Wer soll sie ihm leihen? Schau dir an, was Woche für Woche passiert.';
  function schulden(ada, n) { return ada ? Math.max(0, 20 - n * 5) : 20 * Math.pow(2, n); }
  function spalte(id, ada) { var s = schulden(ada, w); return el('div.w-angebot', {}, [el('span.w-kopf.w-grosskopf', { html: gesicht(id, ada ? 'froh' : 'frech') }), el('b', {}, ada ? 'Jede Woche 5 zurück und 1 extra' : 'Erst einmal gar nichts zahlen'), el('small', {}, ada ? 'Zusammen sind das 24.' : 'Die Schulden verdoppeln sich nur jede Woche.'), el('div.w-turm', { 'aria-label': 'Schulden: ' + s }, el('i', { style: 'height:' + (s ? Math.max(3, Math.min(100, s / 3.2)) : 0) + '%' })), el('strong', {}, 'Schulden: ' + s)]); }
  function male() {
    leer(inhalt); inhalt.appendChild(el('p', { role: 'status' }, text)); inhalt.appendChild(el('div.w-angebote', {}, [spalte('ada', true), spalte('klunker', false)]));
    inhalt.appendChild(el('div.w-regler', {}, [el('b', {}, w ? 'Nach ' + (ZAHLWORT[w] === 'ein' ? 'einer Woche' : ZAHLWORT[w] + ' Wochen') : 'Am Anfang'), el('div', {}, [anzahlKnopf('−', 'Eine Woche zurück', function () { w--; male(); }, w < 1), anzahlKnopf('+', 'Eine Woche weiter', function () { w++; if (w > 2 && !D().leihtipp) { D().leihtipp = 1; text = 'Siehst du? Verdoppeln fängt klein an und wird dann riesig.'; } male(); }, w > 3)])]));
    if (w > 2 || D().leihtipp) { inhalt.appendChild(el('div.w-antworten.w-wahl', {}, [knopf('Tarik nimmt Adas Angebot', function () { ton('ja'); fensterZu(true); danach(); }, 'haupt'), knopf('Tarik nimmt Klunkers Angebot', function () { ton('nein'); text = 'Wirklich? Schau noch einmal auf Woche vier: ' + schulden(false, 4) + ' Muscheln! So viele gibt es auf der ganzen Insel nicht.'; w = 4; male(); }, 'hell')])); }
  }
  male(); fenster('Wer leiht Tarik Geld?', [inhalt], { breit: 1 });
}

/* ---------- Angeln: auswerfen, warten, im richtigen Moment ziehen ---------- */
function angelOrt() {
  var v = vorne(), i, r, x, z, best = null, w; for (i = 0; i < 24; i++) { r = 2 + Math.floor(i / 8); x = ich.x + RICHTUNG[i % 8][0] * r; z = ich.z + RICHTUNG[i % 8][1] * r; if (!drin(x, 10, z) || wasserTiefe(x, z) < 2 || hol(x, 11, z)) { continue; } w = (RICHTUNG[i % 8][0] === v[0] && RICHTUNG[i % 8][1] === v[1] ? 0 : 5) + r; if (!best || w < best[0]) { best = [w, x, z]; } } return best && ich.y > 10 && ich.y < 14 ? [best[1], best[2]] : null;
}
function angelStart() { var o = angelOrt(); if (!o || arbeit) { return; } schauZu(ich, o[0] + 0.5, o[1] + 0.5); ich.hand = 'angel'; arbeite('hackt', 0.45, function () { ton('platsch'); funken(o[0] + 0.5, 11, o[1] + 0.5, '#DFF6F8', 6, 1.2); angel = { x: o[0] + 0.5, z: o[1] + 0.5, phase: 'wartet', t: 1.6 + Math.random() * 3 }; }); }
function angelKnopf() { return angel.phase === 'biss' ? { text: 'Ziehen!', bild: 'fisch', tun: angelZiehen } : { text: 'Warten …', bild: 'angel', tun: function () { melde('Zu früh! Warte, bis der Schwimmer untergeht.', 'angel'); angelWeg(); } }; }
function angelWeg() { angel = null; if (ich.hand === 'angel') { ich.hand = ''; } }
function angelZiehen() {
  var r = Math.random(), a = angel, erst = jetzt() && jetzt().fische; if (!a || a.phase !== 'biss') { return; } angelWeg(); funken(a.x, 11, a.z, '#DFF6F8', 10, 2); ton('fund');
  if (r < 0.84 || erst && r < 0.94) { nimmAuf('fisch', 1); plus('fisch', 1); passiert('angelt', 'fisch', 1); } else if (r < 0.95) { nimmAuf('stiefel', 1); plus('stiefel', 1); melde('Oh. Ein alter Stiefel.', 'stiefel'); passiert('angelt', 'stiefel', 1); } else { flascheOeffnen(); } ich.jubel = 0.6;
}
function angelTick(dt) {
  var a = angel; if (ich.t < 1 || (ich.weg && ich.weg.length) || laufRichtung || gewaehlt || spielSteht()) { angelWeg(); return; } ich.hand = 'angel'; a.t -= dt; if (a.t > 0) { return; }
  if (a.phase === 'wartet') { a.phase = 'biss'; a.t = gross() ? 1.5 : 2.4; ton('platsch'); funken(a.x, 11, a.z, '#FFFFFF', 9, 1.6); } else { melde('Zu spät! Der Fisch ist weg.', 'fisch'); angelWeg(); }
}

/* ---------- Läuft und malt mit, was gerade gespielt wird ---------- */
function spieleTick(dt) { if (verkauf) { verkaufTick(dt); } if (angel) { angelTick(dt); } spiele3Tick(dt); spiele4Tick(dt); drachenTick(dt); }
function spieleMalen() {
  var d; spiele3Malen(); spiele4Malen(); if (spiel.insel !== 1) { if (angel) { posMalen(); } return; }
  gaeste.forEach(function (g) { figurLicht(g, g.px, g.py, g.pz); menschMalen(g.wer, g, g.px, g.py, g.pz); schattenFleck(g.px, g.py + 0.02, g.pz, 0.5); });
  if (Math.abs(ich.x - 75) < 22 && Math.abs(ich.z - 32) < 16) { warenListe().forEach(function (w, i) { var p = WARENPLATZ[i]; if (hol(p[0], GRUND + 1, p[1]) === B.podest) { wareMalen(w[0], p[0] + 0.5, GRUND + 1.82, p[1] + 0.5); } }); }
  d = !spiel.frei && spiel.kapitel < 12 ? 0 : spiel.frei || D().taufe ? 2 : 1; if (d && !startAn) { tl.so = 1; tl.hi = 15; tl.la = 0; bootZeichnen(WERKSTATTBOOT[0], WERKSTATTBOOT[1] + Math.sin(zeit * 1.1 + 2) * 0.05, WERKSTATTBOOT[2], '#1C8C94', d === 2, 'fisch'); }
  if (angel) { posMalen(); }
}
/* Schnur und Schwimmer */
function posMalen() {
  var a = angel, t = a.phase === 'biss' ? Math.sin(zeit * 22) * 0.12 - 0.12 : Math.sin(zeit * 2.4) * 0.03, x0 = ich.px + Math.sin(ich.dreh) * 1.3, z0 = ich.pz + Math.cos(ich.dreh) * 1.3, y0 = ich.py + 1.35, i; tl.so = 1; tl.hi = 15; tl.la = 0; tl.sx = Math.floor(a.x); tl.sz = Math.floor(a.z);
  figurSetzen(a.x, MEER + 0.8 + t, a.z, 0, 1); kiste(-1.500, 0, -1.500, 1.500, 2, 1.500, '#FFFFFF'); kiste(-1.500, 2, -1.500, 1.500, 4, 1.500, '#D9412F'); for (i = 1; i < 9; i++) { figurSetzen(mitte(x0, a.x, i / 9), mitte(y0, MEER + 1 + t, i / 9) - Math.sin(i / 9 * Math.PI) * 0.18, mitte(z0, a.z, i / 9), 0, 1); kiste(-0.300, -0.300, -0.300, 0.300, 0.300, 0.300, '#FFFFFF'); }
}
