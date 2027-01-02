/* ---------- Mehrere Inseln ----------
   Geladen ist immer nur eine. Jede hat ihre eigene Landschaft, eigene Leute, Läden, Kassen und Truhen und eine eigene Liste der Änderungen.
   Rucksack, Album, Tage und Muscheln in der Tasche nimmt das Kind überallhin mit.
   Eine neue Insel braucht einen Eintrag in INSELN und eine Funktion, die ihre Landschaft baut. */
var KARTENNAMEN = [['Mila', 22, 42, 'mila'], ['Bens Werkstatt', 23, 28, 'ben'], ['Adas Bäckerei', 44, 30, 'ada'], ['Frau Wolle', 58, 30, 'wolle'], ['Zeithöhle', 47, 17, 'jonte'], ['Leuchtturm', 80, 20, 'klunker'], ['Baumhaus', 77, 49, 'lin'], ['Steg', 63, 61, 'tarik'], ['Dein Bauplatz', 41, 57, '']];
var LADEN2 = {
  noa: { verkauft: [['orange', 4, 1]], kauft: [['feder', 2, 2], ['kokos', 3, 2]] },
  rosa: { verkauft: [['ziegel', 6, 2], ['glas', 4, 2], ['seil', 1, 4]], kauft: [['bretter', 10, 2], ['bambus', 8, 2]] },
  ben: { verkauft: [], kauft: [['glitzer', 1, 2], ['tempel', 6, 2]] },
  lin: { verkauft: [['laterne', 2, 4]], kauft: [['seestern', 2, 1], ['kiesel', 4, 1]] },
  wolle: { verkauft: [['wolleweiss', 3, 2], ['markise', 4, 3]], kauft: [['blume', 5, 2]] },
  ada: { verkauft: [['brot', 1, 2]], kauft: [['ananas', 2, 2], ['beeren', 6, 1]] },
  tarik: { verkauft: [['angel', 1, 6], ['schaufel', 1, 6], ['axt', 1, 8], ['hacke', 1, 12]], kauft: [['fisch', 2, 2]] },
  klunker: { verkauft: [['muetze', 1, 9], ['topf', 1, 8]], kauft: [] }
};
var TAGPLATZ2 = { noa: [21, 47], ben: [73, 40], lin: [70, 24], rosa: [56, 44], wolle: [60, 37], ada: [60, 42], tarik: [67, 58], klunker: [75, 39] };
var NACHTPLATZ2 = { noa: [22, 42, 12], ben: [78, 49, 12], lin: [67, 21, 12], rosa: [56, 46], wolle: [60, 33, 12], ada: [62, 34, 12], tarik: [67, 55, 12], klunker: [75, 32, 12] };
/* Preise auf der Schildkröteninsel in Perlen */
var LADEN3 = {
  sami: { verkauft: [], kauft: [] }, taler: { verkauft: [], kauft: [] },
  yara: { verkauft: [['s_melone', 4, 1], ['s_karotte', 4, 1], ['s_kaktus', 4, 1], ['s_erdbeere', 4, 1]], kauft: [['melone', 5, 1], ['kaktus', 5, 1]] },
  ada: { verkauft: [['brot', 1, 1]], kauft: [['erdbeere', 8, 1], ['karotte', 6, 1]] },
  wolle: { verkauft: [['wolleweiss', 4, 1], ['markise', 4, 2]], kauft: [['blume', 8, 1], ['moos', 12, 1]] },
  ben: { verkauft: [], kauft: [['glitzer', 1, 1]] },
  lin: { verkauft: [['drachen', 1, 4]], kauft: [['seestern', 4, 1], ['kiesel', 8, 1]] },
  noa: { verkauft: [['seil', 1, 2]], kauft: [['stock', 12, 1]] },
  tarik: { verkauft: [['angel', 1, 3], ['schaufel', 1, 3], ['axt', 1, 4], ['hacke', 1, 6]], kauft: [['fisch', 2, 1]] },
  ota: { verkauft: [['laterne', 2, 2]], kauft: [['glitzer', 1, 1], ['kohle', 8, 1]] },
  klunker: { verkauft: [['eis', 1, 2], ['goldblock', 1, 5], ['muetze', 1, 4]], kauft: [] }
};
var TAGPLATZ3 = { sami: [54, 47], taler: [36, 31, 14], yara: [20, 52], ota: [42, 21, 17], ada: [41, 45], wolle: [50, 37], ben: [28, 52], lin: [66, 53], noa: [68, 57], tarik: [48, 53], klunker: [36, 49] };
var NACHTPLATZ3 = { sami: [55, 46], taler: [33, 30, 14], yara: [19, 41, 12], ota: [41, 21, 17], ada: [32, 43, 12], wolle: [49, 32, 14], ben: [64, 52], lin: [66, 52], noa: [69, 52], tarik: [65, 52], klunker: [65, 13, 12] };
function truheBei(x, z) { for (var y = 9; y < 24; y++) { if (hol(x, y, z) === B.truhe) { return platz(x, y, z); } } return 0; }
var INSELN = [  { name: 'Muschelinsel', bauen: inselBauen, ort: ORT, bauplatz: BAUPLATZ, start: [15, 51], frei: [41, 52], steg: [63, 62], boot: [66.8, 10.84, 64], einstieg: [61, 60, 66, 69], bootWo: [66, 11, 64, 4], bettWo: [40, 12, 57, 2],
    leute: ['mila', 'ben', 'wolle', 'jonte', 'ada', 'tarik', 'lin', 'klunker'], tag: TAGPLATZ, nacht: NACHTPLATZ, laden: LADEN, namen: KARTENNAMEN,
    fern: function (x, z) { return x < 14 && z > 59; }, /* Die Sandbank zählt bei Hinweisen nicht: Dorthin kommt man nur mit einer Brücke */
    truhen: function () { var t = {}; t[platz(ORT.sandbank[0], 11, ORT.sandbank[1])] = { glitzer: 6, wollerosa: 4, laterne: 2 }; return t; },
    tiere: function () {
      var l = []; [[66, 37], [69, 39], [70, 36]].forEach(function (p) { l.push(laeufer(p[0], p[1], { tier: 'schaf', pause: Math.random() * 4 })); });
      [[12, 54], [30, 63], [84, 48], [20, 58]].forEach(function (p) { l.push(laeufer(p[0], p[1], { tier: 'moewe', pause: Math.random() * 5, takt: 0 })); });
      [[27, 46], [40, 52], [60, 47], [36, 48], [68, 48]].forEach(function (p, i) { l.push(falter(p, i)); }); return l;
    } },
  { name: 'Papageieninsel', bauen: inselBauen2, ort: ORT2, bauplatz: BAUPLATZ2, start: [16, 60], frei: [28, 52], karte: [48, 8, 34, 1.06], steg: [16, 60], boot: [19.8, 10.84, 61], einstieg: [14, 56, 19, 68], bootWo: [19, 11, 61, 4], bettWo: [35, 12, 48, 2],
    leute: ['noa', 'rosa', 'ben', 'lin', 'wolle', 'ada', 'tarik', 'klunker'], tag: TAGPLATZ2, nacht: NACHTPLATZ2, laden: LADEN2,
    namen: [['Hafen', 16, 60, '-'], ['Noa', 21, 41, 'noa'], ['Deine Hütte', 35, 48, '-'], ['Saftstand', 28, 57, '-'], ['Furt', 51, 26, '-'], ['Brücke', 50, 45, '-'], ['Ratsplatz', 63, 45, '-'], ['Druckerei', 60, 32, '-'], ['Kaufhaus', 75, 31, '-'], ['Schule', 79, 49, '-'], ['Werft', 67, 54, 'tarik'], ['Lin', 67, 20, 'lin'], ['Tempel', 79, 12, '-'], ['Wasserfall', 49, 14, '-'], ['Papageienfelsen', 20, 21, '-']],
    fern: function () { return false; },
    truhen: function () { var t = {}; t[platz(78, 14, 12)] = { glitzer: 4, feder: 3, kokos: 2 }; t[platz(37, 12, 49)] = { laterne: 2, wolleweiss: 3 }; return t; },
    tiere: function () {
      var l = []; [[24, 60], [38, 63], [84, 40]].forEach(function (p) { l.push(laeufer(p[0], p[1], { tier: 'moewe', pause: Math.random() * 5, takt: 0 })); });
      [[17, 21], [40, 28], [62, 22], [76, 24], [30, 27]].forEach(function (p, i) { l.push({ tier: 'papagei', px: p[0] + 0.5, pz: p[1] + 0.5, py: boden(p[0], p[1]), dreh: i, takt: i, eigen: i * 1.7, pause: 2 + i * 2, farben: [['#2C6FA8', '#FFC93C', '#5BB3D0'], ['#3E9A4A', '#FFC93C', '#D9412F'], ['#D9412F', '#2C6FA8', '#FFC93C'], ['#F2A9C8', '#FFFFFF', '#8B6FC0'], ['#FFC93C', '#3E9A4A', '#2C6FA8']][i] }); });
      [[30, 47], [40, 55], [62, 46], [58, 22], [75, 22]].forEach(function (p, i) { l.push(falter(p, i)); }); return l;
    } },
  { name: 'Schildkröteninsel', geld: 'perle', bauen: inselBauen3, ort: ORT3, bauplatz: BAUPLATZ3, start: [44, 60], frei: [44, 53], karte: [49, 8, 34, 1.1], steg: [44, 60], boot: [48.3, 10.84, 62], einstieg: [42, 57, 47, 68], bootWo: [48, 11, 62, 4], bettWo: [60, 12, 43, 2],
    leute: ['sami', 'taler', 'yara', 'ota', 'ada', 'wolle', 'ben', 'lin', 'noa', 'tarik', 'klunker'], tag: TAGPLATZ3, nacht: NACHTPLATZ3, laden: LADEN3,
    namen: [['Hafen', 44, 60, '-'], ['Perlenplatz', 44, 47, '-'], ['Eisdiele', 35, 52, '-'], ['Wechselstube', 55, 48, 'sami'], ['Deine Hütte', 62, 44, '-'], ['Bäckerei', 30, 44, 'ada'], ['Garten', 20, 53, 'yara'], ['Bank', 35, 33, 'taler'], ['Frau Wolle', 50, 32, 'wolle'], ['Münzturm', 42, 21, 'ota'], ['Werkhof', 67, 53, 'noa'], ['Sturmwarte', 81, 30, '-'], ['Klunkers Villa', 65, 14, '-'], ['Kleine Schildkröte', 86, 55, '-']],
    fern: function (x, z) { return kleineSchildkroete(x, z) < 2; },
    truhen: function () { var t = {}; t[truheBei(90, 50)] = { perle: 12, goldblock: 2, s_erdbeere: 4 }; t[truheBei(7, 35)] = { glitzer: 3, seil: 1, s_melone: 4 }; t[truheBei(63, 44)] = { laterne: 2, brot: 1 }; return t; },
    tiere: function () {
      var l = []; [[37, 55], [78, 40], [9, 58], [74, 60]].forEach(function (p) { l.push(laeufer(p[0], p[1], { tier: 'moewe', pause: Math.random() * 5, takt: 0 })); });
      [[80, 38], [83, 36], [76, 39]].forEach(function (p, i) { l.push(laeufer(p[0], p[1], { tier: 'kroete', pause: i, eigen: i * 2 })); });
      [[20, 50], [24, 53], [34, 46], [50, 38], [60, 36]].forEach(function (p, i) { l.push(falter(p, i)); }); return l;
    } }
];
function falter(p, i) { return { tier: 'falter', px: p[0], py: 13, pz: p[1], mx: p[0], mz: p[1], eigen: i * 2.1, dreh: 0, farbe: ['#FFC93C', '#F2A9C8', '#5BB3D0', '#FFFFFF', '#ED7807'][i % 5] }; }
function INSEL() { return INSELN[spiel.insel || 0]; }
/* Alles, was es nur einmal gibt, zeigt auf die geladene Insel */
function inselEinrichten() { var i = INSEL(); ORT = i.ort; BAUPLATZ = i.bauplatz; TAGPLATZ = i.tag; NACHTPLATZ = i.nacht; LADEN = i.laden; KARTENNAMEN = i.namen; LEUCHTFEUER = null; SOCKEL.length = 0; suchStand = {}; imAll = !!i.all; dinge3d = []; if (bild) { bild.setAttribute('aria-label', 'Die ' + i.name); } }
function weltNeu() { weltFertig = false; geaendert = {}; leeren(drehung); inselEinrichten(); INSEL().bauen(); weltFertig = true; tuerenSuchen(); }

/* In der Geschichte gehören Brücke und Saftstand den Leuten. Im freien Spiel darf man auch dort bauen */
function schutzSetzen() { if (spiel.insel === 1 && !spiel.frei) { besitz('Dorf', BRUECKE[0], BRUECKE[1], BRUECKE[2], BRUECKE[3]); besitz('Noa', STANDORT[0] - 1, STANDORT[1] - 2, STANDORT[0] + 4, STANDORT[1] + 1); } if (spiel.insel === 2 && !spiel.frei && spiel.kapitel < 17) { beeteGehoeren('Yara'); } }

/* ---------- Was auf den anderen Inseln gerade ist ---------- */
var andere = {};
function weltPacken() { var l = 0; return Object.keys(geaendert).map(Number).sort(function (a, b) { return a - b; }).map(function (p) { var s = (p - l).toString(36) + '.' + geaendert[p].toString(36) + (drehung[p] ? '.' + drehung[p] : ''); l = p; return s; }).join(','); }
function weltAuspacken(s) { var p = 0; if (s) { s.split(',').forEach(function (e) { var t = e.split('.'); p += parseInt(t[0], 36); welt[p] = parseInt(t[1], 36); geaendert[p] = welt[p]; drehung[p] = +t[2] & 3; }); tuerenSuchen(); } }
/* Neue Insel, neue Kassen: Dort bekommt man für seine Muscheln erst einmal den normalen Preis */
function geldFrisch() { geld = { art: INSEL().geld || 'muschel', basis: 100, kassen: {}, stufe: 1, verlauf: [], glas: 0, buch: 0 }; INSEL().leute.forEach(function (k) { geld.kassen[k] = 14; }); geld.basis = geldmenge(); geld.verlauf = [[spiel.tag, brotPreis()]]; }
function inselWechseln(n) {
  var a; andere[spiel.insel] = { welt: weltPacken(), truhen: truhen, geld: geld, wuchs: spiel.wuchs, nachwuchs: spiel.nachwuchs, liegt: spiel.liegt, heim: D().heim, tag: spiel.tag };
  reitenAus(); D().tilda = null; spiel.insel = n; weltNeu(); a = andere[n]; delete andere[n]; D().plaetze = null; vorhaben = null; arbeit = null; teilchen = []; wetter.ziel = wetter.sturm = 0;
  if (n === 3 && spiel.frei) { sternGeschenk(20); }
  if (a) { weltAuspacken(a.welt); truhen = a.truhen || {}; geld = geldHeil(a.geld); spiel.wuchs = a.wuchs || []; spiel.nachwuchs = a.nachwuchs || []; spiel.liegt = a.liegt || []; D().heim = a.heim; buendelAufraeumen(false); if (spiel.tag > a.tag) { nachwachsen(); } if (!geld.art && (spiel.frei || spiel.kapitel > 6)) { geldFrisch(); } } else { truhen = INSEL().truhen(); spiel.wuchs = []; spiel.nachwuchs = []; spiel.liegt = []; D().heim = null; geldFrisch(); if (n === 1 && spiel.frei) { standPlan().forEach(function (p) { setze(p[0], p[1], p[2], B[p[3]]); }); } if (n === 2 && spiel.frei) { tresorStellen(20); } }
  gaeste = []; werkstatt = null; flieger = null; bettenStand = null; gegnerWeg(); schutzSetzen(); raketeAufstellen();
  hinstellen(ich, INSEL().steg[0], INSEL().steg[1]); ich.zielDreh = ich.dreh = 0; leuteBauen(); leute.forEach(function (l) { var p = platzFuer(l); hinstellen(l, p[0], p[1], p[2]); }); schnitt.modus = 0; schnittStand = ''; weltLicht(); sofortBild = true; anzeigeNeu();
}

/* ---------- Mit dem Boot unterwegs ---------- */
function bootDa() { return !imAll && !!(D().boot || spiel.frei) && !D().abfahrt; }
function amBoot() { var e = INSEL().einstieg; return bootDa() && ich.x >= e[0] && ich.x <= e[2] && ich.z >= e[1] && ich.z <= e[3] && Math.abs(ich.z + 0.5 - INSEL().boot[2]) < 3.6; }
function bootFragen() {
  if (!spiel.frei && spiel.insel === 0 && !D().urkunde) { ablegenFragen(); return; }
  var a = []; INSELN.forEach(function (i, n) { if (n !== spiel.insel && !i.all) { a.push(['Auf zur ' + i.name + '!', function () { segeln(n); }, 'boot']); } }); a.push(['Ich bleibe noch hier', function () { }, 'haus']); frage('zwick', '', 'Der Wind steht gut. Wohin segeln wir?', a);
}
function zumBoot() { var s = INSEL().steg; if (amBoot()) { bootFragen(); return; } geheNach(function (a, b, c) { return Math.abs(a - s[0]) < 2 && Math.abs(c - s[1]) < 2; }, s[0], s[1], bootFragen); }
function segeln(n) {
  if (schlaeft || n === spiel.insel) { return; } fensterZu(true); schlaeft = true; ich.weg = null; laufRichtung = null; ton('meer'); leer(ui.schwarz);
  ui.schwarz.appendChild(el('div', {}, [bildEl('boot', '.w-gross'), el('p', {}, 'Ihr segelt zur ' + INSELN[n].name + ' …')])); ui.schwarz.classList.add('w-da');
  warte(1200, function () { inselWechseln(n); warte(900, function () { schlaeft = false; ui.schwarz.classList.remove('w-da'); angekommen(); speichern(); }); });
}
/* Die Geschichte geht auf der nächsten Insel weiter */
function angekommen() {
  var s; if (spiel.frei) { return; } if (spiel.insel === 1 && spiel.kapitel === 6 && D().urkunde) { spiel.kapitel = 7; spiel.schritt = 0; kapitelBanner(); losgehen(); return; }
  if (spiel.insel === 2 && spiel.kapitel === 12 && D().urkunde2) { spiel.kapitel = 13; spiel.schritt = 0; kapitelBanner(); losgehen(); return; }
  if (spiel.insel === 3 && spiel.kapitel === 19 && D().rakete) { spiel.kapitel = 20; spiel.schritt = 0; kapitelBanner(); losgehen(); return; }
  s = jetzt(); if (s && s.wieder) { s.wieder(); }
}
/* Wohin geht die Geschichte weiter, wenn hier alles geschafft ist? */
function naechsteInsel() { return spiel.kapitel === 6 && D().urkunde ? 1 : spiel.kapitel === 12 && D().urkunde2 ? 2 : KAPITEL[spiel.kapitel] ? KAPITEL[spiel.kapitel].insel || 0 : -1; }
