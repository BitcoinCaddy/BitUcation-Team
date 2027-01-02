/* ---------- Kämpfen, nur in der Fassung 15 bis 99 ----------
   Gegner kommen nachts und im Dunkeln. Licht und ein Haus mit Tür schützen. Angegriffen wird durch Antippen, dann schlägt das Kind von selbst weiter zu.
   Wer ausholt, neigt sich vorher zurück: Ein Schritt zur Seite, und der Schlag geht ins Leere. Niemand stirbt, es fließt kein Blut, kein Gegner ist ein Mensch.
   Jeder Gegner steht für etwas, das mit Geld schiefgehen kann. Das steht in den Notizen. */
function erwachsen() { return spiel.stufe === 'e'; }
function kaempft() { return MIT_KAMPF && erwachsen() && !D().friedlich; }
/* Daten, die es für 15 bis 99 nicht eigens gibt, kommen aus der Fassung 10 bis 14 */
function nachStufe(o) { return spiel.stufe === 'k' ? o.k : o[spiel.stufe] || o.g; }

/* hp: Leben, schaden, tempo: Schritte je Sekunde, sicht: so weit sieht er, xp: Erfahrung, beute: [Ding, Chance, höchstens], lichtscheu, gross: Größe */
var GEGNER = {
  nebling: { n: 'Nebling', hp: 9, schaden: 2, tempo: 2.1, sicht: 9, xp: 5, beute: [['kohle', 0.3, 1], ['beeren', 0.3, 2]], lichtscheu: 1, was: 'Er steht für alles, was man im Dunkeln nicht erkennt. Bei Geld hilft dagegen Licht: nachfragen, nachlesen, nachrechnen.' },
  langfinger: { n: 'Langfinger', hp: 12, schaden: 1, tempo: 3.4, sicht: 10, xp: 8, beute: [], dieb: 1, was: 'Er nimmt, was offen herumliegt. Geld, das du gerade nicht brauchst, ist in einer Truhe oder auf der Bank besser aufgehoben als im Rucksack.' },
  schimmel: { n: 'Schimmelschleim', hp: 12, schaden: 1, tempo: 1.6, sicht: 7, xp: 6, beute: [['beeren', 0.4, 2]], frisst: 1, was: 'Er verdirbt deine Vorräte. Genau darum taugen Äpfel nicht als Geld: Was verdirbt, kann man nicht aufheben.' },
  steinling: { n: 'Steinling', hp: 22, schaden: 3, tempo: 1.7, sicht: 7, xp: 12, beute: [['stein', 1, 3], ['kohle', 0.5, 2], ['glitzer', 0.35, 1]], was: 'Er bewacht, was lange vergessen war. Alte Schätze sind selten einfach nur Glück: Meist hat sie jemand gut versteckt.' },
  doppler: { n: 'Doppler', hp: 8, schaden: 1, tempo: 1.9, sicht: 9, xp: 3, beute: [], doppelt: 9, was: 'Er verdoppelt sich alle paar Sekunden, so wie Schulden mit hohen Zinsen. Früh handeln ist leicht. Wer wartet, kommt kaum noch hinterher.' },
  blase: { n: 'Blase', hp: 11, schaden: 0, tempo: 1.3, sicht: 12, xp: 7, beute: [['glitzer', 0.2, 1]], waechst: 1, was: 'Sie wächst, solange alle an sie glauben. Je größer sie wird, desto mehr reißt sie mit, wenn sie platzt.' },
  truhenbeisser: { n: 'Truhenbeißer', hp: 28, schaden: 3, tempo: 2.4, sicht: 3, xp: 12, beute: [['goldblock', 0.15, 1], ['glitzer', 0.4, 1]], getarnt: 1, was: 'Er sieht aus wie ein Schatz und beißt. Klingt etwas zu gut, um wahr zu sein? Dann ist es das meistens auch.' },
  schnecke: { n: 'Riesenschnecke', hp: 20, schaden: 2, tempo: 1, sicht: 8, xp: 7, beute: [['s_karotte', 0.5, 2]], was: 'Sie frisst, was du gesät hast. Kein Gärtner plant sie ein. Ein guter Plan rechnet trotzdem mit ihr.' },
  papierling: { n: 'Papierling', hp: 7, schaden: 1, tempo: 2.7, sicht: 12, xp: 2, beute: [], was: 'Der Druckteufel druckt immer mehr von ihnen, und jeder neue ist schwächer. Mit Geldscheinen ist es genauso.' },
  stoerer: { n: 'Störer', hp: 24, schaden: 2, tempo: 2.6, sicht: 12, xp: 10, beute: [['kristall', 0.5, 1]], fliegt: 1, was: 'Er will das Netz lahmlegen. Solange die Mehrheit der Stationen arbeitet, gelingt ihm das nicht.' },
  oberlangfinger: { n: 'Chef der Langfinger', hp: 90, schaden: 3, tempo: 2.9, sicht: 12, xp: 30, beute: [['glitzer', 1, 2]], dieb: 1, gross: 1.45, was: 'Er klaut nicht selbst, wenn er es vermeiden kann. Lieber lässt er sich verraten, wo etwas liegt.' },
  steinriese: { n: 'Steinriese', hp: 125, schaden: 4, tempo: 1.4, sicht: 14, xp: 45, beute: [['glitzer', 1, 4], ['stein', 1, 6]], gross: 2, boss: 1, was: 'Er liegt seit Jahrhunderten auf dem ältesten Geld der Insel. Was so lange hält, geht nicht leicht kaputt.' },
  nebelkoenig: { n: 'Nebelkönig', hp: 175, schaden: 4, tempo: 1.9, sicht: 16, xp: 70, beute: [['glitzer', 1, 3], ['goldblock', 1, 1]], gross: 2.1, boss: 1, ruft: ['nebling', 11, 3], was: 'Er will, dass niemand mehr weiß, wem was gehört. Gegen eine Liste, die viele haben, kommt er nicht an.' },
  druckteufel: { n: 'Druckteufel', hp: 210, schaden: 4, tempo: 1.3, sicht: 16, xp: 85, beute: [['goldblock', 1, 2]], gross: 1.7, boss: 1, ruft: ['papierling', 6, 7], was: 'Er druckt Geld, bis es nichts mehr wert ist. Jeder neue Papierling ist schwächer als der davor.' },
  sturmgeist: { n: 'Sturmgeist', hp: 270, schaden: 5, tempo: 2.2, sicht: 18, xp: 100, beute: [['goldblock', 1, 2], ['glitzer', 1, 4]], gross: 1.9, boss: 1, fliegt: 1, blitzt: 3.4, was: 'Niemand weiß, wen er trifft. Genau dafür gibt es Versicherungen: Viele zahlen ein bisschen, damit der Schaden keinen Einzelnen ruiniert.' },
  nimmersatt: { n: 'Nimmersatt', hp: 430, schaden: 6, tempo: 1.8, sicht: 30, xp: 200, beute: [['kristall', 1, 8]], gross: 2.4, boss: 1, fliegt: 1, blitzt: 4, ruft: ['stoerer', 14, 3], was: 'Er frisst, was glänzt, und wird nie satt. Gier ist bei Geld der teuerste Fehler, den man machen kann.' }
};
/* Waffen vom stärksten zum schwächsten: [Ding, Schaden]. Benutzt wird immer die beste. Jeder Punkt Rüstung hält ein Zehntel ab */
var WAFFEN = [['sternenklinge', 9], ['kristallschwert', 6], ['steinschwert', 4], ['holzschwert', 3], ['knueppel', 2], ['axt', 2], ['hacke', 2]], RUESTUNG = { wollweste: 1, holzschild: 1, panzer: 2, kristallhelm: 1 };
/* Was heilt wie viel? */
var HEILT = { apfel: 3, beeren: 2, brot: 7, orange: 4, ananas: 6, kokos: 5, melone: 6, karotte: 4, kaktus: 4, erdbeere: 3, eis: 6, suppe: 14, keks: 6, limo: 5 };
/* Nur für 15 bis 99: neue Rezepte und Waren. Aufbau wie REZEPT und LADEN */
var KAMPFREZEPT = [['knueppel', 1, { stock: 2 }, 0], ['holzschwert', 1, { bretter: 3, stock: 1 }, 0], ['steinschwert', 1, { stein: 6, stock: 1 }, 1], ['kristallschwert', 1, { glitzer: 5, stock: 1, kohle: 2 }, 1], ['sternenklinge', 1, { kristall: 8, glitzer: 2 }, 1], ['schleuder', 1, { stock: 2, liane: 2 }, 0], ['holzschild', 1, { bretter: 6 }, 1], ['wollweste', 1, { wolle: 6 }, 1], ['panzer', 1, { stein: 8, muschel: 10 }, 1], ['kristallhelm', 1, { glitzer: 4 }, 1], ['suppe', 1, { fisch: 1, beeren: 2 }, 1]];
var KAMPFWAREN = [
  { ben: [['steinschwert', 1, 14]], wolle: [['wollweste', 1, 10]], tarik: [['schleuder', 1, 6]], ada: [['suppe', 1, 4]] }, { rosa: [['holzschild', 1, 9]], ada: [['suppe', 1, 4]], klunker: [['kristallschwert', 1, 45]], tarik: [['schleuder', 1, 7]] },
  { tarik: [['panzer', 1, 14]], ada: [['suppe', 1, 2]], ota: [['kristallhelm', 1, 12]], noa: [['schleuder', 1, 4]] }, { quibu: [['kristallschwert', 1, 24]], ada: [['suppe', 1, 2]], noa: [['panzer', 1, 14]], blip: [['kristallhelm', 1, 12]] }
];
var gegner = [], angriff = null, gegnerNr = 0, kampfStand = { spawn: 3, seit: 99, regen: 0, schutz: 0, rot: 0 }, zahlen = [], blitze = [];

/* ---------- Leben, Stufe, Ausrüstung ---------- */
function stufeVon(xp) { return Math.floor((1 + Math.sqrt(1 + 8 * xp / 25)) / 2); }
function meineStufe() { return stufeVon(D().xp || 0); }
function maxLeben() { return Math.min(64, 20 + (meineStufe() - 1) * 4); }
function leben() { var d = D(); if (d.hp === undefined) { d.hp = maxLeben(); } return d.hp; }
function heile(n) { var d = D(), v = leben(); d.hp = Math.min(maxLeben(), v + n); return d.hp - v; }
function waffe() { var i; for (i = 0; i < WAFFEN.length; i++) { if (habe(WAFFEN[i][0])) { return WAFFEN[i]; } } return ['', 1]; }
function ruestung() { var k, n = 0; for (k in RUESTUNG) { if (habe(k)) { n += RUESTUNG[k]; } } return n; }
function erfahrung(n) { var d = D(), alt = meineStufe(); d.xp = (d.xp || 0) + n; if (meineStufe() > alt) { d.hp = maxLeben(); ton('stufe'); konfetti(); melde('Stufe ' + meineStufe() + '! Du hast jetzt ' + maxLeben() + ' Leben und schlägst fester zu.', 'stern'); } }
/* Wer mehrmals verliert, bekommt es etwas leichter */
function nachsicht() { return 1 - Math.min(5, D().nachsicht || 0) * 0.13; }

/* ---------- Gegner kommen und gehen ---------- */
function gegnerSetzen(art, x, z, y, o) {
  var d = GEGNER[art], g = laeufer(x, z, { y: y === undefined || y === null ? standplatz(x, z) : y, art: art, wer: { name: d.n, gross: d.gross > 1.3 ? 1 : 0 }, nr: ++gegnerNr, pause: 0.6 + Math.random() * 0.8, alt: 0, groesse: 0.05 }), k;
  g.max = g.hp = Math.max(2, Math.round(d.hp * nachsicht())); for (k in o || {}) { g[k] = o[k]; } gegner.push(g); funken(x + 0.5, g.y + 0.6, z + 0.5, '#5E6C9A', 7, 1.6); return g;
}
/* Ein freier Platz in der Nähe, auf den man auch wirklich kommt */
function platzNahe(x, z, y, weit) {
  var i, a, b, c, w; for (i = 0; i < 70; i++) { a = x + Math.round((Math.random() * 2 - 1) * weit); b = z + Math.round((Math.random() * 2 - 1) * weit); if (!drin(a, 1, b) || a < 2 || b < 2 || a > W - 3 || b > T - 3 || (a === ich.x && b === ich.z)) { continue; } c = platzHoehe(a, b, y); if (c < 0 || gegner.some(function (g) { return g.x === a && g.z === b; })) { continue; } w = wegSuchen(x, y, z, a, b, function (p, q, r) { return p === a && r === b && q === c; }, 260); /* auch die Höhe muss stimmen, sonst steht er auf dem Vordach */ if (w && w.da) { return [a, c, b]; } } return [x, y, z];
}
function platzHoehe(x, z, y) { var c; for (c = y + 3; c > y - 4; c--) { if (istFest(x, c - 1, z) && !istFest(x, c, z) && !istFest(x, c + 1, z)) { return hol(x, c, z) === B.wasser ? -1 : c; } } return -1; }
function gegnerUm(art, x, z, zahl, weit, o, y) { var i, p, l = []; if (y === undefined) { y = standplatz(x, z); } for (i = 0; i < zahl; i++) { p = platzNahe(x, z, y, weit || 4); l.push(gegnerSetzen(art, p[0], p[2], p[1], o)); } return l; }
function gegnerWeg() { gegner = []; angriff = null; blitze = []; }
function naechsterGegner(weit) { var best = null, m = weit || 99; gegner.forEach(function (g) { var d = Math.max(Math.abs(g.px - ich.px), Math.abs(g.pz - ich.pz)); if (d < m && !(GEGNER[g.art].getarnt && !g.wach && !g.geschichte)) { m = d; best = g; } }); return best; }
function gegnerNah(weit) { return !!naechsterGegner(weit); }
/* Kommt einer bis ans Bett? Durch eine Tür nicht */
function gegnerKommtRan() { return gegner.some(function (g) { var w; if (abstand(g.x, g.z) > 9 || (GEGNER[g.art].getarnt && !g.wach)) { return false; } w = wegSuchen(g.x, g.y, g.z, ich.x, ich.z, function (x, y, z) { return Math.max(Math.abs(x - ich.x), Math.abs(z - ich.z)) <= 1 && Math.abs(y - ich.y) < 2; }, 900); return !!w && w.da && !w.weg.some(function (p) { return BLOCK[hol(p[0], p[1], p[2])].tuer; }); }); }
/* Ist es an dieser Stelle dunkel genug für Neblinge? */
function finster(x, y, z) { var p = platz(x, y, z); return lampen[p] < 6 && (istNacht() || himmel[p] < 5); }
/* In den Höhlen einer Insel warten jeden Tag nur drei bis fünf Gegner, höchstens zwei auf einmal. Wer besiegt ist, kommt erst am nächsten Tag wieder.
   Gemerkt wird [Insel, Tag, wie viele noch da sind]. Die Kämpfe der Geschichte zählen nicht mit. Ist eine Höhle geräumt, gibt es dafür einmal am Tag Erfahrung, damit man für den Steinriesen stark genug wird */
function hoehlenTag() { var d = D(), h = d.hoehle; if (!h || h[0] !== spiel.insel || h[1] !== spiel.tag) { h = d.hoehle = [spiel.insel, spiel.tag, Math.min(5, 3 + Math.floor(meineStufe() / 4))]; } return h; }
function hoehleLeerer(g) { var h; if (!g.hoehle) { return; } h = hoehlenTag(); if (h[2] > 0 && !--h[2]) { warte(1200, function () { if (!schlaeft) { ton('fest'); zahlZeigen(ich.px, ich.py + 2.2, ich.pz, '+25 Erfahrung', 'w-xp'); melde('Geschafft! In der Höhle ist es jetzt ruhig. Neue Gegner kommen erst morgen wieder.', 'herz'); erfahrung(25); } }); } }
function brutTick(dt) {
  var s = kampfStand, h = schnitt.modus === 2, n, i, a, r, x, z, y, art, w; s.spawn -= dt; if (s.spawn > 0) { return; } s.spawn = 2.6; if (!(istNacht() || h) || szene || D().abfahrt || (!spiel.frei && spiel.kapitel < 1)) { return; }
  /* Nachts draußen: höchstens zwei auf einmal, ab Stufe 4 drei. Nach jedem neuen Gegner ist je nach Stufe 9,5 bis 15 Sekunden Ruhe (siehe unten), bis Version 4.7 waren es 3,7 bis 7.
     So kommen in einer Nacht rund 12 bis 19 statt 26 bis 49 und dazwischen bleibt Zeit für die Aufgaben. Eine Grenze für die ganze Nacht gibt es bewusst nicht */
  n = gegner.filter(function (g) { return !g.geschichte; }).length; if (n >= (h ? Math.min(2, hoehlenTag()[2]) : Math.min(2 + Math.floor(meineStufe() / 4), 3))) { return; }
  for (i = 0; i < 14; i++) {
    a = Math.random() * 6.283; r = h ? 5 + Math.random() * 5 : 8 + Math.random() * 5; x = Math.round(ich.x + Math.cos(a) * r); z = Math.round(ich.z + Math.sin(a) * r); if (x < 3 || z < 3 || x > W - 4 || z > T - 4 || gehoert(x, z)) { continue; } y = platzHoehe(x, z, ich.y); if (y < 0 || !finster(x, y, z)) { continue; }
    if (!h && [B.gras, B.sand, B.erde, B.weg, B.moos, B.mond, B.mondfels, B.kristallboden, B.wackel].indexOf(hol(x, y - 1, z)) < 0) { continue; } if (h) { w = wegSuchen(ich.x, ich.y, ich.z, x, z, function (p, q, t) { return p === x && t === z && q === y; }, 300); if (!w || !w.da) { continue; } }
    art = brutArt(h); gegnerSetzen(art, x, z, y, { hoehle: h ? 1 : 0 }); n = meineStufe(); s.spawn = h ? 12 : n < 2 ? 15 : n < 4 ? 12 : 9.5; return;
  }
}
function brutArt(h) {
  var r = Math.random(); if (h && !spiel.insel) { return r < 0.55 ? 'steinling' : 'nebling'; } if (spiel.insel === 3) { return r < 0.6 ? 'stoerer' : r < 0.85 ? 'blase' : 'langfinger'; }
  if (r < 0.18 && habe(muenze()) > 4) { return 'langfinger'; } if (r < 0.32) { return 'schimmel'; } if (spiel.insel === 1 && !h && r < 0.42) { return 'doppler'; /* nicht in Höhlen, dort sollen es ja nur ein paar bleiben */ } if (spiel.insel === 2 && r < 0.44) { return 'blase'; } return 'nebling';
}

/* ---------- Schlagen und schießen ---------- */
function angreifen(g) { if (!g || gegner.indexOf(g) < 0) { return; } angriff = { ziel: g, pause: angriff && angriff.pause > 0 ? angriff.pause : 0, such: 0 }; vorhaben = null; if (gewaehlt) { waehle(null); } }
function armlang(g) { return GEGNER[g.art].gross > 1.6 ? 2 : 1; }
function reicht(g) { return Math.max(Math.abs(g.x - ich.x), Math.abs(g.z - ich.z)) <= armlang(g) && Math.abs(g.y - ich.y) <= 2; }
function freieBahn(g) { var i, n = Math.ceil(Math.max(Math.abs(g.px - ich.px), Math.abs(g.pz - ich.pz)) * 2), h; for (i = 1; i < n; i++) { h = i / n; if (istFest(Math.floor(mitte(ich.px, g.px, h)), Math.floor(mitte(ich.py + 1, g.py + 0.7, h)), Math.floor(mitte(ich.pz, g.pz, h)))) { return false; } } return true; }
function angriffTick(dt) {
  var a = angriff, g, w; if (!a) { return; } g = a.ziel; if (gegner.indexOf(g) < 0) { angriff = null; g = naechsterGegner(2.6); if (g && !laufRichtung) { angreifen(g); angriff.pause = 0.25; } return; }
  a.pause -= dt; a.such -= dt; w = Math.max(Math.abs(g.px - ich.px), Math.abs(g.pz - ich.pz)); if (w > 9) { angriff = null; return; }
  /* Ausweichen unterbricht nur kurz: Kommt der Gegner nach, geht es von selbst weiter */
  if (laufRichtung || (ich.weg && ich.weg.length && !a.geht)) { a.geht = 0; a.wich = 1; return; } if (arbeit || ich.t < 1 || a.pause > 0 || (a.wich && w > 3)) { return; } a.wich = 0;
  if (reicht(g)) { ich.weg = null; a.geht = 0; schlage(g); return; }
  if (habe('schleuder') && habe('kiesel') && Math.max(Math.abs(g.x - ich.x), Math.abs(g.z - ich.z)) <= 6 && freieBahn(g)) { schiesse(g); return; }
  if (a.such <= 0) { a.such = 0.5; w = wegSuchen(ich.x, ich.y, ich.z, g.x, g.z, function (x, y, z) { return Math.max(Math.abs(x - g.x), Math.abs(z - g.z)) <= armlang(g) && Math.abs(y - g.y) <= 2; }, 1500); if (w && w.weg.length) { a.geht = 1; ich.weg = w.weg.slice(0, 3); } else if (w && !w.da) { a.fehl = (a.fehl || 0) + 1; if (a.fehl > 6) { angriff = null; } } }
}
function schlage(g) {
  var w = waffe(), n = w[1] + Math.floor((meineStufe() - 1) / 3) + Math.floor(Math.random() * (1.4 + w[1] / 4)); schauZu(ich, g.px, g.pz); ich.hand = w[0];
  arbeite('hackt', 0.3, function () { ton('hieb'); if (gegner.indexOf(g) >= 0 && reicht(g)) { trefferAuf(g, n); } }, function () { if (!(angriff && angriff.ziel)) { ich.hand = ''; } }); if (angriff) { angriff.pause = 0.74; }
}
function schiesse(g) { schauZu(ich, g.px, g.pz); ich.hand = 'schleuder'; arbeite('hackt', 0.32, function () { gibWeg('kiesel', 1); ton('hieb'); teilchen.push({ x: ich.px, y: ich.py + 1.2, z: ich.pz, vx: (g.px - ich.px) * 5, vy: (g.py + 0.6 - ich.py - 1.2) * 5, vz: (g.pz - ich.pz) * 5, f: '#8C979B', r: 0.09, t: 0.2, alt: 0, schwebt: 1 }); trefferAuf(g, 2 + Math.floor(meineStufe() / 4) + Math.floor(Math.random() * 1.5)); }, function () { ich.hand = ''; }); angriff.pause = 0.95; }
function trefferAuf(g, n) {
  var d = GEGNER[g.art], dx, dz, c; g.wach = 1; g.hp -= n; g.zuckt = 0.18; ton('treffer'); zahlZeigen(g.px, g.py + 1.2 * (g.groesse || 1), g.pz, String(n), 'w-hieb'); funken(g.px, g.py + 0.7, g.pz, '#FFFFFF', 4, 1.8); if (g.hp <= 0) { besiege(g); return; }
  if (!d.boss && !d.waechst && g.t >= 1 && Math.random() < 0.3) { g.holt = 0; g.pause = Math.max(g.pause, 0.4); dx = Math.sign(g.x - ich.x); dz = Math.sign(g.z - ich.z); c = nachbar(g.x, g.y, g.z, dx, dz); if (c > 0 && gegnerFrei(g, g.x + dx, g.z + dz)) { schritt(g, dx, dz, 7); g.zielDreh = Math.atan2(-dx, -dz); } }
}
function besiege(g) {
  var d = GEGNER[g.art], i, c, m; i = gegner.indexOf(g); if (i < 0) { return; } gegner.splice(i, 1); hoehleLeerer(g); ton('puff'); funken(g.px, g.py + 0.7, g.pz, '#8FA0D8', 16, 2.6); funken(g.px, g.py + 0.7, g.pz, '#FFFFFF', 6, 1.6); if (d.boss) { wackeln(0.4); konfetti(); }
  d.beute.forEach(function (b) { if (Math.random() < b[1]) { c = 1 + Math.floor(Math.random() * b[2]); if (DING[b[0]]) { nimmAuf(b[0], c); plus(b[0], c); } } }); if (g.beutel) { nimmAuf(g.beutel[0], g.beutel[1]); plus(g.beutel[0], g.beutel[1]); }
  m = D().codex || (D().codex = {}); if (!m[g.art]) { melde('Neu in deinen Notizen: ' + d.n, 'zettel'); } m[g.art] = (m[g.art] || 0) + 1; zahlZeigen(g.px, g.py + 1.7, g.pz, '+' + d.xp + ' Erfahrung', 'w-xp'); erfahrung(d.xp); D().besiegt = (D().besiegt || 0) + 1; if (szene && g.geschichte && !g.helfer) { szene.besiegt++; } passiert('besiegt', g.art, 1); if (angriff && angriff.ziel === g) { angriff.pause = 0.2; }
}
function zahlZeigen(x, y, z, text, kl) { var e = el('div.w-zahl.' + kl, {}, text); ui.schilder.appendChild(e); zahlen.push({ e: e, x: x + (Math.random() - 0.5) * 0.5, y: y, z: z, t: 0 }); if (zahlen.length > 14) { ui.schilder.removeChild(zahlen.shift().e); } }

/* ---------- Das Kind wird getroffen ---------- */
function verletzt(n, g) {
  var d = D(), s = kampfStand; if (s.schutz > 0 || schlaeft || !kaempft()) { return; } n = Math.max(1, Math.round(n * nachsicht() * (1 - ruestung() * 0.1))); leben(); d.hp -= n; s.schutz = 0.45; s.seit = 0; s.rot = 0.35; ton('aua'); wackeln(0.12); zahlZeigen(ich.px, ich.py + 2, ich.pz, '-' + n, 'w-aua'); if (navigator.vibrate && finger) { try { navigator.vibrate(40); } catch (e) { /* darf fehlen */ } }
  if (d.hp > 0 && d.hp < maxLeben() * 0.35 && !s.gewarnt) { s.gewarnt = 1; melde(bestesEssen() ? 'Du hast nur noch wenig Leben. Tippe auf den Balken mit dem Herz, dann isst du etwas!' : 'Du hast nur noch wenig Leben. Lauf weg, dann erholst du dich!', 'herz'); } if (d.hp <= 0) { ohnmaechtig(g); }
}
/* Statt zu sterben, wird man ohnmächtig: draußen eine Nacht und etwas Kleingeld ärmer, in der Geschichte beginnt nur der Kampf von vorn */
function ohnmaechtig() {
  var d = D(), n = 0, m = muenze(), ort = [ich.x, ich.y, ich.z], story = szeneLaeuft(); if (story) { szene.an = false; } d.hp = 0; d.nachsicht = (d.nachsicht || 0) + 1; schlaeft = true; angriff = null; ich.weg = null; laufRichtung = null; vorhaben = null; arbeit = null; ich.hand = ''; ton('faellt');
  leer(ui.schwarz); ui.schwarz.appendChild(el('div', {}, [bildEl('herz', '.w-gross'), el('p', {}, 'Dir wird schwarz vor Augen …')])); ui.schwarz.classList.add('w-da');
  if (!story) { n = geldDa() ? Math.floor(habe(m) * 0.3) : 0; if (n > 0) { gibWeg(m, n); d.verloren = { insel: spiel.insel, ort: ort, art: m, zahl: n }; } }
  warte(2100, function () {
    var o = d.heim || INSEL().start; gegnerWeg(); d.hp = Math.ceil(maxLeben() * 0.7); if (story && szene) { d.hp = maxLeben(); melde('Zwick hat dich weggezogen. Noch ein Versuch! Die Gegner sind schon etwas müde.', 'krebs'); warte(900, function () { if (szene && szeneOffen()) { aufstellen(szeneOffen()); } }); } else { reitenAus(); spiel.uhr = 7; spiel.nachMitternacht = false; neuerTag(); hinstellen(ich, o[0], o[1], o[2] && istFest(o[0], o[2] - 1, o[1]) && !istFest(o[0], o[2], o[1]) ? o[2] : undefined); hinstellen(zwick, ich.x, ich.z, ich.y); beutelLegen(); melde(n ? 'Du bist wieder wach. ' + anzahl(m, n) + ' hast du verloren. Dein Beutel liegt noch dort, die gelbe Nadel zeigt hin.' : 'Du bist wieder wach. Iss etwas, bevor du weiterziehst!', n ? m : 'herz'); if (n && !d.banktipp) { d.banktipp = 1; warte(3500, function () { melde('Was in einer Truhe oder auf der Bank liegt, kann dir niemand nehmen.', 'kiste'); }); } }
    schlaeft = false; ui.schwarz.classList.remove('w-da'); sofortBild = true; speichern();
  });
}
function beutelLegen() { var v = D().verloren; if (v && v.insel === spiel.insel && !hol(v.ort[0], v.ort[1], v.ort[2])) { setze(v.ort[0], v.ort[1], v.ort[2], B.geldbeutel); } }
function beutelHolen() { var v = D().verloren; if (!v) { return; } nimmAuf(v.art, v.zahl); plus(v.art, v.zahl); D().verloren = null; ton('fund'); melde('Da ist dein Beutel wieder! ' + anzahl(v.art, v.zahl) + ' sind noch drin.', v.art); }
function bestesEssen() { var fehlt = maxLeben() - leben(), k, best = null, m = 99, a; for (k in HEILT) { if (habe(k)) { a = Math.abs(HEILT[k] - fehlt); if (a < m) { m = a; best = k; } } } return best; }
function schnellEssen() { var k = bestesEssen(); if (leben() >= maxLeben()) { melde('Dir geht es prima. Du hast ' + leben() + ' von ' + maxLeben() + ' Leben.', 'herz'); return; } if (!k) { melde('Du hast nichts zu essen dabei. Äpfel, Brot und Suppe machen dich wieder fit.', 'herz'); ton('nein'); return; } D().kannEssen = 1; aufessen(k); }
function lebensbalken(v, m) { return el('span.w-lebensbalken', {}, [el('i', { style: 'width:' + v / m * 100 + '%' }), el('b', {}, v + ' / ' + m)]); }

/* ---------- Kampfszenen in der Geschichte ----------
   Welche es gibt, steht in erwachsen.js. Solange eine läuft, wartet die Geschichte. Wer verliert, versucht es gleich noch einmal */
var szene = null;
function szeneKey() { return (spiel.kapitel + 1) + '.' + spiel.schritt; }
function szeneOffen() { var k = !spiel.frei && kaempft() && jetzt() ? KAMPF[szeneKey()] : null; return k && !(D().szenen || {})[szeneKey()] ? k : null; }
function szeneLaeuft() { return !!(szene && szene.an); }
function schenke(l) { (l || []).forEach(function (g) { nimmAuf(g[0], g[1]); plus(g[0], g[1]); }); }
/* true: Die Geschichte soll noch warten */
function szeneTick() {
  var k, w; if (szene && szene.nachspiel) { if (szene.nachspiel === 2) { szeneEnde(); } return true; } k = szeneOffen();
  /* endkampf merkt sich im Spielstand, dass der Schritt schon geschafft ist und nur noch der Kampf fehlt. Wer die Seite mitten darin schließt, kämpft danach noch einmal. War der Kampf schon gewonnen, geht es gleich weiter */
  if (!szene && D().endkampf === szeneKey()) { if (k) { szeneLos(k, true); } else { naechster(); } return true; }
  if (!k) { if (szene) { w = szene.danach && szene.key === szeneKey(); szene = null; gegnerWeg(); if (w) { naechster(); return true; } } return false; }
  if (!szene || szene.key !== szeneKey()) { if (k.wann === 'ende' || (k.wann && !k.wann())) { return false; } szeneLos(k); return true; }
  if (szene.an && !gegner.some(function (g) { return g.geschichte && !g.helfer; })) { szeneGewonnen(k); } return true;
}
function szeneLos(k, danach) { gegnerWeg(); if (danach) { D().endkampf = szeneKey(); } szene = { key: szeneKey(), an: false, danach: danach, gesamt: 0, besiegt: 0 }; D().hp = maxLeben(); if (k.nacht) { spiel.uhr = 21.3; } ton('nein'); wackeln(0.15); rede(k.vor, function () { schenke(k.gibt); if (szene) { aufstellen(k); } }); }
function aufstellen(k) { szene.an = true; szene.gesamt = szene.besiegt = 0; k.gegner.forEach(function (g) { var o = g[3]; szene.gesamt += g[1]; gegnerUm(g[0], o ? o[0] : ich.x, o ? o[1] : ich.z, g[1], g[2], { geschichte: 1, wacht: o ? 1 : 0 }, o ? undefined : ich.y); }); hudStand.ziel = null; }
function szeneGewonnen(k) {
  var w = szene, d = D(); szene.an = false; szene.nachspiel = 1; gegnerWeg(); (d.szenen || (d.szenen = {}))[w.key] = 1; d.lohn = w.key; d.nachsicht = Math.max(0, (d.nachsicht || 0) - 1); kampfStand.spawn = 30; hudStand.ziel = null; if (k.uhr) { spiel.uhr = k.uhr; }
  warte(800, function () { ton('fest'); w.nachspiel = 2; rede(k.nach, szeneEnde); });
}
/* Nach dem Schlussgespräch. Kommt ein anderes Gespräch dazwischen, ruft szeneTick das hier auf, so geht es immer genau einmal weiter */
function szeneEnde() { var w = szene; if (!w) { return; } lohnGeben(); szene = null; speichern(); if (w.danach && w.key === szeneKey()) { naechster(); } }
/* Die Belohnung gibt es genau einmal. Wer das Spiel im Gespräch nach dem Kampf verlässt, bekommt sie beim Weiterspielen */
function lohnGeben() { var k = KAMPF[D().lohn]; D().lohn = 0; if (k) { schenke(k.lohn); } }
function szeneZiel() {
  var k = KAMPF[szene.key], a = k.gegner[0][0], d = GEGNER[a], g = null, m = 99; gegner.forEach(function (q) { var w = abstand(q.x, q.z); if (q.geschichte && !q.helfer && w < m) { m = w; g = q; } });
  return { text: k.ziel, bild: 'g_' + a, stand: d.boss || d.doppelt ? null : [szene.besiegt, szene.gesamt], wo: g && (m > 4 || d.getarnt && !g.wach) ? [g.x, g.y, g.z, 1.5 + (GEGNER[g.art].gross || 1)] : null };
}
/* Hängt ein Gegner der Geschichte fest oder ist weit weg, taucht er neben dem Kind wieder auf. Sonst ginge es nie weiter */
function umsetzen(g) { var p = platzNahe(ich.x, ich.z, ich.y, 6); g.steht = g.lang = 0; g.weg = null; funken(g.px, g.py + 0.6, g.pz, '#8FA0D8', 9, 1.8); g.x = g.vx = p[0]; g.y = g.vy = p[1]; g.z = g.vz = p[2]; g.t = 1; g.px = g.x + 0.5; g.py = g.y; g.pz = g.z + 0.5; g.pause = 1; funken(g.px, g.py + 0.6, g.pz, '#8FA0D8', 9, 1.8); }

/* ---------- So denken die Gegner ---------- */
function gegnerFrei(g, x, z) { return !(x === ich.x && z === ich.z) && !gegner.some(function (h) { return h !== g && h.x === x && h.z === z; }) && !(hol(x, g.y, z) === B.tuer || hol(x, g.y, z) === B.tueroben); }
function gegnerSchritt(g, zx, zz, weg, tempo) {
  var i, r, c, d, l = [], fl = GEGNER[g.art].fliegt; for (i = 0; i < 8; i++) { r = RICHTUNG[i]; c = nachbar(g.x, g.y, g.z, r[0], r[1]); if (c < 0 || Math.abs(c - g.y) > (fl ? 3 : 2) || !gegnerFrei(g, g.x + r[0], g.z + r[1]) || (hol(g.x + r[0], c, g.z + r[1]) === B.wasser && !fl)) { continue; } d = Math.max(Math.abs(g.x + r[0] - zx), Math.abs(g.z + r[1] - zz)) + (Math.abs(g.x + r[0] - zx) + Math.abs(g.z + r[1] - zz)) * 0.1; l.push([weg ? -d : d, r]); }
  if (!l.length) { return false; } l.sort(function (a, b) { return a[0] - b[0]; }); return schritt(g, l[0][1][0], l[0][1][1], tempo);
}
function gegnerTick(g, dt) {
  var d = GEGNER[g.art], ab, hoch, p, w, n; g.alt += dt; g.zuckt = Math.max(0, (g.zuckt || 0) - dt); g.groesse += ((d.gross || 1) * (d.waechst ? 0.6 + Math.min(1.5, g.alt * 0.075) : 1) - g.groesse) * Math.min(1, dt * 5); bewege(g, dt); if (g.t < 1 || (!d.fliegt && fallen(g))) { return; } g.lauf = Math.max(0, g.lauf - dt * 5); g.pause -= dt;
  if (imAll && g.y < 3) { if (g.geschichte) { umsetzen(g); } else { gegner.splice(gegner.indexOf(g), 1); } return; }
  ab = Math.max(Math.abs(g.x - ich.x), Math.abs(g.z - ich.z)); hoch = Math.abs(g.y - ich.y); if (g.wacht) { if (ab > d.sicht) { return; } g.wacht = 0; }
  if (g.geschichte && !(d.getarnt && !g.wach)) { if (g.wox !== g.x || g.woz !== g.z || reicht(g)) { g.wox = g.x; g.woz = g.z; g.steht = 0; } g.steht = (g.steht || 0) + dt; g.lang = reicht(g) ? 0 : (g.lang || 0) + dt; if (g.lang > 26 || ((g.steht > 7 || ab > 18) && (schnitt.modus === 2 || himmel[platz(ich.x, klemme(ich.y + 1, 0, H - 1), ich.z)] > 8))) { umsetzen(g); return; } }
  if (!g.geschichte && (ab > 22 || (!istNacht() && schnitt.modus !== 2 && himmel[platz(g.x, klemme(g.y, 0, H - 1), g.z)] > 8))) { gegner.splice(gegner.indexOf(g), 1); if (ab < 22) { funken(g.px, g.py + 0.6, g.pz, '#B9C6E8', 9, 1.6); } return; }
  p = platz(g.x, klemme(g.y, 0, H - 1), g.z); if (d.lichtscheu && lampen[p] > 9) { g.brennt = (g.brennt || 0) + dt; if (g.brennt > 0.7) { g.brennt = 0; g.hp--; zahlZeigen(g.px, g.py + 1.1, g.pz, '1', 'w-hieb'); if (g.hp <= 0) { besiege(g); return; } } if (ab > 1) { gegnerSchritt(g, ich.x, ich.z, true, d.tempo); return; } }
  if (d.doppelt) { g.teilt = (g.teilt === undefined ? d.doppelt : g.teilt) - dt; if (g.teilt <= 0) { g.teilt = d.doppelt + Math.random(); n = gegner.filter(function (h) { return h.art === g.art; }).length; if (n < 24) { p = platzNahe(g.x, g.z, g.y, 2); gegnerSetzen(g.art, p[0], p[2], p[1], { geschichte: g.geschichte, teilt: d.doppelt + Math.random() }); ton('setz'); } } }
  if (d.waechst && g.groesse > 1.9) { platze(g); return; }
  if (d.ruft && (ab < d.sicht || g.geschichte)) { g.rufe = (g.rufe === undefined ? 4 : g.rufe) - dt; if (g.rufe <= 0) { g.rufe = d.ruft[1]; n = gegner.filter(function (h) { return h.art === d.ruft[0]; }).length; if (n < d.ruft[2]) { p = platzNahe(g.x, g.z, g.y, 3); g.zahl = (g.zahl || 0) + 1; w = gegnerSetzen(d.ruft[0], p[0], p[2], p[1], { geschichte: g.geschichte, helfer: 1 }); if (g.art === 'druckteufel') { w.hp = w.max = Math.max(1, 7 - g.zahl); w.groesse = 0.4; } ton('setz'); } } }
  if (d.blitzt && ab < d.sicht) { g.blitz = (g.blitz === undefined ? 2.5 : g.blitz) - dt; if (g.blitz <= 0) { g.blitz = d.blitzt; blitzZielen(g); } }
  if (d.getarnt && !g.wach) { if (ab <= 2) { g.wach = 1; g.pause = 0.5; ton('nein'); wackeln(0.15); zahlZeigen(g.px, g.py + 1.4, g.pz, 'Schnapp!', 'w-aua'); } return; }
  if (g.holt > 0) { g.holt -= dt; g.zielDreh = Math.atan2(ich.px - g.px, ich.pz - g.pz); if (g.holt <= 0) { g.pause = d.boss ? 1.3 : 1.15; if (reicht(g) && hoch <= 2) { gegnerTrifft(g, d); } } return; }
  if (g.pause > 0) { return; } if (d.waechst) { gegnerSchritt(g, ich.x, ich.z, false, d.tempo); g.pause = 0.5; return; }
  if (g.flieht) { g.flieht -= 1; if (!gegnerSchritt(g, ich.x, ich.z, true, d.tempo) || (g.flieht <= 0 && !g.geschichte && ab > 12)) { g.pause = 0.4; } if (g.flieht <= 0) { g.flieht = 0; } return; }
  if (reicht(g) && hoch <= 2) { g.holt = d.boss ? 0.7 : 0.55; g.zielDreh = Math.atan2(ich.px - g.px, ich.pz - g.pz); return; }
  if (ab <= d.sicht || g.geschichte) {
    if (g.weg && g.weg.length) { w = g.weg.shift(); if (gegnerFrei(g, w[0], w[2]) && schritt(g, w[0] - g.x, w[2] - g.z, d.tempo)) { return; } g.weg = null; } n = ab; if (gegnerSchritt(g, ich.x, ich.z, false, d.tempo) && Math.max(Math.abs(g.x - ich.x), Math.abs(g.z - ich.z)) < n) { g.stur = 0; return; }
    g.stur = (g.stur || 0) + 1; if (g.stur > 2) { g.stur = 0; w = wegSuchen(g.x, g.y, g.z, ich.x, ich.z, function (x, y, z) { return Math.max(Math.abs(x - ich.x), Math.abs(z - ich.z)) <= 1 && Math.abs(y - ich.y) <= 2; }, 420); if (w && w.weg.length) { g.weg = w.weg.slice(0, 7); } g.pause = 0.2; } return;
  }
  g.pause = 0.8 + Math.random() * 2; w = RICHTUNG[Math.floor(Math.random() * 8)]; gegnerSchritt(g, g.x + w[0] * 3, g.z + w[1] * 3, false, d.tempo * 0.6);
}
function gegnerTrifft(g, d) {
  var m = muenze(), n, k, l; verletzt(d.schaden, g); if (D().hp <= 0) { return; }
  if (d.dieb && !g.beutel && geldDa() && habe(m) > 0 && !(g.geschichte && !d.dieb)) { n = Math.min(habe(m), 2 + Math.floor(Math.random() * 4)); gibWeg(m, n); g.beutel = [m, n]; g.flieht = 14; g.pause = 0; melde('Der Langfinger hat dir ' + anzahl(m, n) + ' geklaut! Hol sie dir zurück.', m); }
  if (d.frisst) { l = Object.keys(tasche).filter(function (q) { return DING[q].tage; }); if (l.length) { k = l[Math.floor(Math.random() * l.length)]; gibWeg(k, 1); melde('Der Schimmel hat dir etwas verdorben: ' + DING[k].n + '.', k); } }
}
/* Eine Blase platzt und trifft alle in der Nähe, je größer, desto schlimmer */
function platze(g) { var r = 2.5, n = 7; gegner.splice(gegner.indexOf(g), 1); hoehleLeerer(g); ton('faellt'); wackeln(0.3); funken(g.px, g.py + 0.8, g.pz, '#F2A9C8', 26, 4); zahlZeigen(g.px, g.py + 1.6, g.pz, 'Geplatzt!', 'w-aua'); if (Math.abs(g.px - ich.px) < r && Math.abs(g.pz - ich.pz) < r) { verletzt(n, g); } D().geplatzt = (D().geplatzt || 0) + 1; passiert('geplatzt', 'blase', 1); }
/* Blitze kündigen sich auf dem Boden an. Wer rechtzeitig wegläuft, bleibt heil */
function blitzZielen(g) { var i, a = [[ich.x, ich.z]]; for (i = 0; i < 4; i++) { a.push([ich.x + Math.floor(Math.random() * 7) - 3, ich.z + Math.floor(Math.random() * 7) - 3]); } a.forEach(function (q) { var y = platzHoehe(q[0], q[1], ich.y); if (y > 0) { blitze.push({ x: q[0], y: y, z: q[1], t: 1.15, art: g.art }); } }); ton('tipp'); }
function blitzTick(dt) { blitze = blitze.filter(function (b) { b.t -= dt; if (b.t > 0) { return true; } ton('donner'); wetter.blitz = Math.max(wetter.blitz, 0.35); funken(b.x + 0.5, b.y + 0.3, b.z + 0.5, '#FFE27A', 12, 3); if (Math.max(Math.abs(ich.px - b.x - 0.5), Math.abs(ich.pz - b.z - 0.5)) < 0.95) { verletzt(b.art === 'nimmersatt' ? 6 : 5, null); } return false; }); }

function kampfTick(dt) {
  var s = kampfStand, i; if (!kaempft()) { if (gegner.length) { gegnerWeg(); } return; } if (spielSteht()) { return; } s.schutz = Math.max(0, s.schutz - dt); s.seit += dt;
  brutTick(dt); for (i = gegner.length - 1; i >= 0; i--) { if (gegner[i]) { gegnerTick(gegner[i], dt); } if (schlaeft) { return; } } blitzTick(dt); angriffTick(dt);
  if (leben() < maxLeben() && s.seit > 5 && !gegnerNah(7)) { s.regen += dt; if (s.regen > 2.4) { s.regen = 0; heile(1); } } if (leben() > maxLeben() * 0.5) { s.gewarnt = 0; }
  if (D().verloren && D().verloren.insel === spiel.insel && Math.abs(D().verloren.ort[0] - ich.x) < 14) { beutelLegen(); }
}
/* Die Nadel zeigt auf den verlorenen Beutel, wenn man in der Nähe ist */
function beutelZiel() { var v = D().verloren; return v && v.insel === spiel.insel && hol(v.ort[0], v.ort[1], v.ort[2]) === B.geldbeutel ? v.ort : null; }

/* ---------- Anzeige ---------- */
function lebenMalen() {
  var an = kaempft() && !startAn, t, v, m, x, n, k; ui.leben.style.display = an ? '' : 'none'; if (hudStand.mitLeben !== an) { hudStand.mitLeben = an; document.getElementById('welt').classList.toggle('w-mitleben', an); } if (!an) { return; } v = Math.max(0, leben()); m = maxLeben(); x = D().xp || 0; n = meineStufe(); k = v < m ? bestesEssen() : null; t = [v, m, x, leiste.length || endlos() ? 1 : 0, k, D().kannEssen].join(); if (hudStand.leben === t) { return; } hudStand.leben = t;
  leer(ui.leben); ui.leben.classList.toggle('w-tief', !(endlos() || leiste.some(function (id) { return habe(id); }))); ui.leben.classList.toggle('w-knapp', v < m * 0.35); ui.leben.setAttribute('aria-label', 'Leben ' + v + ' von ' + m + ', Stufe ' + n + (k ? '. Antippen isst ' + anzahl(k, 1) + '.' : '.'));
  /* Wer verletzt ist und etwas zu essen dabeihat, sieht das statt seiner Stufe. Bis man es einmal benutzt hat, wippt es */
  ui.leben.classList.toggle('w-hungrig', !!k); ui.leben.classList.toggle('w-wippt', !!k && !D().kannEssen);
  ui.leben.appendChild(bildEl('herz')); ui.leben.appendChild(lebensbalken(v, m)); ui.leben.appendChild(k ? el('span.w-happen', {}, [dingBild(k), el('b', {}, k === 'limo' ? 'Trinken' : 'Essen')]) : el('span.w-stufe', {}, [el('b', {}, 'Stufe ' + n), el('i', {}, el('u', { style: 'width:' + klemme((x - 12.5 * n * (n - 1)) / (25 * n), 0, 1) * 100 + '%' }))]));
}
/* Name und Leben über jedem Gegner, ein Ausrufezeichen, wenn er ausholt, eine gelbe Nadel am verlorenen Beutel */
function gegnerTafeln() {
  var v = beutelZiel(), k; if (v) { stellTafel(tafel('beutel', 'w-hier w-beutelnadel'), v[0] + 0.5, v[1] + 1.4, v[2] + 0.5, '<i></i>'); } if (karteAn) { return; }
  gegner.forEach(function (g) { var d = GEGNER[g.art]; if (g.holt > 0) { stellTafel(tafel('a' + g.nr, 'w-holtaus'), g.px, g.py + 1.1 * g.groesse + 0.8, g.pz, '<i>!</i>'); } if (d.boss || (d.getarnt && !g.wach) || Math.abs(g.px - ich.px) > 11 || Math.abs(g.pz - ich.pz) > 9) { return; } stellTafel(tafel('e' + g.nr, 'w-gegner'), g.px, g.py + 1.35 * g.groesse + 0.25, g.pz, '<b>' + d.n + '</b><i><u style="width:' + Math.max(0, Math.round(g.hp / g.max * 100)) + '%"></u></i>'); });
  for (k in tafeln) { if (/^[ae]\d/.test(k) && !tafeln[k].neu) { ui.schilder.removeChild(tafeln[k].e); delete tafeln[k]; } }
}
function kampfSchilder(dt) {
  var i, q, p, b = null; for (i = zahlen.length - 1; i >= 0; i--) { q = zahlen[i]; q.t += dt; if (q.t > 1.1 || startAn) { ui.schilder.removeChild(q.e); zahlen.splice(i, 1); continue; } p = aufSchirm(q.x, q.y + q.t * 0.9, q.z); q.e.style.transform = 'translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px)'; q.e.style.opacity = q.t > 0.7 ? (1.1 - q.t) / 0.4 : 1; }
  gegner.forEach(function (g) { if (GEGNER[g.art].boss && !g.wacht) { b = g; } });
  i = b && !fensterOffen && !redeOffen ? Math.round(b.hp / b.max * 100) + b.art : ''; if (hudStand.boss !== i) { hudStand.boss = i; ui.boss.classList.toggle('w-da', !!i); if (i) { leer(ui.boss); ui.boss.appendChild(el('b', {}, GEGNER[b.art].n)); ui.boss.appendChild(el('i', {}, el('u', { style: 'width:' + Math.max(0, b.hp / b.max * 100) + '%' }))); } }
  kampfStand.rot = Math.max(0, kampfStand.rot - dt); ui.rot.style.opacity = kaempft() ? Math.max(kampfStand.rot * 1.6, leben() < maxLeben() * 0.25 ? 0.16 + Math.sin(zeit * 5) * 0.06 : 0) : 0;
}
function codexListe() { var m = D().codex || {}, k = Object.keys(m); return k.length ? el('div', {}, k.map(function (a) { return el('div.w-wissen', {}, [bildEl('g_' + a), el('div', {}, [el('b', {}, GEGNER[a].n + ', ' + m[a] + '-mal besiegt'), el('p', {}, GEGNER[a].was)])]); })) : null; }

/* ---------- Gegner malen ---------- */
function gegnerMalen(g) {
  var x = g.px, y = g.py, z = g.pz, s = g.groesse, t = zeit + g.nr * 1.7, h = g.holt > 0 ? 1 : 0, l = g.lauf || 0, i, a, b, f; figurLicht(g, x, y, z); if (g.zuckt > 0) { tl.la = 15; tl.hi = 15; tl.so = 1; }
  function augen(ax, ay, az, f2, d2) { var la = tl.la, hi = tl.hi; tl.la = 15; tl.hi = 15; d2 = d2 || 1.3; kiste(-ax - d2, ay, az, -ax + d2 * 0.4, ay + d2 * 1.5, az + 0.5, f2); kiste(ax - d2 * 0.4, ay, az, ax + d2, ay + d2 * 1.5, az + 0.5, f2); tl.la = la; tl.hi = hi; }
  switch (g.art) {
    case 'nebling': case 'nebelkoenig': b = g.art === 'nebling' ? ['#46558C', '#5A6BA8', '#36437A'] : ['#37305E', '#4E4480', '#2A2450']; figurSetzen(x, y + 0.12 + Math.sin(t * 2.3) * 0.07, z, g.dreh, s); teil(0, 0, 0, h * -0.35 + l * 0.15); kiste(-5, 2, -4, 5, 9, 4, b[0]); kiste(-4, 9, -3.2, 4, 12.5, 3.2, b[1]); for (i = 0; i < 4; i++) { a = Math.sin(t * 3 + i * 1.6) * 1; kiste(-5 + i * 2.6, -0.8 + a, -3 + (i % 2) * 2, -3 + i * 2.6, 2.5, -0.5 + (i % 2) * 2, b[2]); } teil(-5, 7, 0, h ? -2.3 : -0.5 + Math.sin(t * 2) * 0.2); kiste(-2, -4, -1, 0, 0.5, 1, b[1]); teil(5, 7, 0, h ? -2.3 : -0.5 - Math.sin(t * 2) * 0.2); kiste(0, -4, -1, 2, 0.5, 1, b[1]); teil(0, 0, 0, h * -0.35); augen(2, 7, 4, '#FFE27A'); if (g.art === 'nebelkoenig') { kiste(-4, 12.4, -3.3, 4, 13.8, 3.3, '#FFC93C'); for (i = -1; i < 2; i++) { kiste(i * 3 - 0.8, 13.6, 2.4, i * 3 + 0.8, 16, 3.4, '#FFC93C'); kiste(i * 3 - 0.8, 13.6, -3.4, i * 3 + 0.8, 16, -2.4, '#FFC93C'); } } break;
    case 'langfinger': case 'oberlangfinger': a = Math.sin(g.takt) * 0.7 * l; figurSetzen(x, y, z, g.dreh, s); teil(-1.8, 3.5, 0, a); kiste(-1.2, -3.5, -1.3, 1.2, 0.5, 1.6, '#4A4F57'); teil(1.8, 3.5, 0, -a); kiste(-1.2, -3.5, -1.3, 1.2, 0.5, 1.6, '#4A4F57'); teil(0, 3, 0, h * -0.3); kiste(-3.4, 0, -2.4, 3.4, 6, 2.4, '#7C848C'); kiste(-2.2, 0.5, 2, 2.2, 5, 2.8, '#B9BFC4'); kiste(-3.7, 6, -2.8, 3.7, 11, 3, '#8C949B'); kiste(-3.8, 7.6, 2.6, 3.8, 9.6, 3.5, '#23272C'); kiste(-1.4, 6, 2.8, 1.4, 7.8, 5, '#D5DADD'); kiste(-0.6, 7.2, 4.8, 0.6, 8, 5.4, '#23272C'); kiste(-3.9, 10.6, -1, -2, 13, 1, '#5C636A'); kiste(2, 10.6, -1, 3.9, 13, 1, '#5C636A'); augen(1.9, 7.9, 3.4, '#FFFFFF', 0.8);
      teil(-3.6, 5, 0, h ? -2.4 : -0.6 + a); kiste(-1.5, -4, -1, 0.3, 0.5, 1, '#5C636A'); teil(3.6, 5, 0, h ? -2.4 : -0.6 - a); kiste(-0.3, -4, -1, 1.5, 0.5, 1, '#5C636A'); for (i = 0; i < 4; i++) { teil(0, 4, -2, 0.5 + i * 0.12, Math.sin(t * 3 + i * 0.4) * 0.3); kiste(-1.3, 0, -3 - i * 2.2, 1.3, 2.4, -0.8 - i * 2.2, i % 2 ? '#23272C' : '#8C949B'); } if (g.beutel) { teil(0, 6, -4); kiste(-3, -3, -3.5, 3, 3.5, 1.5, '#C9A46A'); kiste(-1.2, 3.2, -2, 1.2, 4.6, 0, '#8A5A3C'); } if (g.art === 'oberlangfinger') { teil(0, 14, 0); kiste(-4.4, -0.4, -4, 4.4, 0.6, 4, '#2A2450'); kiste(-3, 0.5, -2.6, 3, 5, 2.6, '#2A2450'); kiste(-3.1, 0.6, -2.7, 3.1, 1.8, 2.7, '#D9412F'); } break;
    case 'schimmel': case 'doppler': f = g.art === 'schimmel' ? ['#6E9A4E', '#8DB866', '#4F7A3A'] : ['#B4405E', '#D9647E', '#8A2C46']; a = Math.sin(t * 5) * 0.8 * (0.4 + l) + h * 2.5; figurSetzen(x, y, z, g.dreh, s * 0.95); kiste(-5.5 - a * 0.4, 0, -5 - a * 0.4, 5.5 + a * 0.4, 7 - a, 5 + a * 0.4, f[0]); kiste(-4, 7 - a, -3.6, 4, 9 - a * 1.2, 3.6, f[1]); for (i = 0; i < 4; i++) { kiste(-4.6 + i * 2.7, 1.4 + (i * 7 % 4), 4.9 + a * 0.4, -3 + i * 2.7, 3 + (i * 7 % 4), 5.5 + a * 0.4, f[2]); } augen(2.1, 4.6 - a * 0.7, 5 + a * 0.4, '#FFFFFF', 1.2); kiste(-1.8, 1.8 - a * 0.2, 5 + a * 0.4, 1.8, 2.8 - a * 0.2, 5.6 + a * 0.4, '#23272C'); break;
    case 'blase': figurSetzen(x, y + 0.5 + Math.sin(t * 1.9) * 0.12, z, t * 0.3, s); f = s > 1.5 ? ['#F0588F', '#FFC3DA'] : ['#F2A9C8', '#FFE6F0']; kiste(-5, 0, -5, 5, 10, 5, f[0]); kiste(-6, 1.5, -4, 6, 8.5, 4, f[0]); kiste(-4, 1.5, -6, 4, 8.5, 6, f[0]); kiste(-3.6, 10, -3.6, 3.6, 11.2, 3.6, f[1]); kiste(-3.6, 7, 5.9, -1.4, 9, 6.3, '#FFFFFF'); kiste(5.9, 6.6, 0.8, 6.3, 8.6, 2.8, '#FFFFFF'); break;
    case 'steinling': case 'steinriese': a = Math.sin(g.takt) * 0.5 * l; f = g.art === 'steinling' ? ['#7E8A8F', '#98A4A8', '#5F6B70'] : ['#6B6B78', '#878796', '#4E4E5C']; figurSetzen(x, y, z, g.dreh, s); teil(-2.4, 4, 0, a); kiste(-1.9, -4, -2, 1.9, 0.6, 2.2, f[2]); teil(2.4, 4, 0, -a); kiste(-1.9, -4, -2, 1.9, 0.6, 2.2, f[2]); teil(0, 4, 0, h * -0.25); kiste(-5, 0, -3.4, 5, 8, 3.4, f[0]); kiste(-3, 2, 3.2, 1, 5, 3.9, f[1]); kiste(-3.2, 8, -2.6, 3.2, 12.6, 2.8, f[1]); kiste(-3.6, 11, -3, 3.6, 13, 3.1, f[2]); augen(1.6, 9.2, 2.8, '#FF9A3C', 0.9); teil(-5.6, 11, 0, h ? -2.7 : a); kiste(-2.6, -8, -2.2, 0.6, 1, 2.2, f[1]); kiste(-3, -10, -2.6, 0.9, -7, 2.6, f[2]); teil(5.6, 11, 0, h ? -2.7 : -a); kiste(-0.6, -8, -2.2, 2.6, 1, 2.2, f[1]); kiste(-0.9, -10, -2.6, 3, -7, 2.6, f[2]); break;
    case 'truhenbeisser': figurSetzen(x, y + (g.wach ? Math.abs(Math.sin(g.takt)) * 0.25 * l : 0), z, g.dreh, s); a = g.wach ? h ? 1.15 : 0.35 + Math.abs(Math.sin(t * 5)) * 0.3 : 0; kiste(-6, 0, -4.5, 6, 6, 4.5, '#A66F3E'); kiste(-6.2, 0, -4.7, -4.6, 6.1, 4.7, '#5E3B26'); kiste(4.6, 0, -4.7, 6.2, 6.1, 4.7, '#5E3B26'); if (a) { for (i = 0; i < 5; i++) { kiste(-4.6 + i * 2, 6, 3.4, -3.4 + i * 2, 7.8, 4.4, '#FFFFFF'); } kiste(-2.4, 5.6, -1, 2.4, 6.6, 6.5, '#D9412F'); } teil(0, 6, -4.5, -a); kiste(-6, 0, 0, 6, 4.2, 9, '#B9814C'); kiste(-6.2, 0, -0.2, -4.6, 4.4, 9.2, '#5E3B26'); kiste(4.6, 0, -0.2, 6.2, 4.4, 9.2, '#5E3B26'); kiste(-1.2, -1.6, 8.8, 1.2, 1.6, 9.8, g.wach ? '#D9412F' : '#C98B12'); if (a) { augen(2.8, 2, 9, '#FFE27A', 1.2); for (i = 0; i < 5; i++) { kiste(-4.6 + i * 2, -1.6, 8, -3.4 + i * 2, 0, 8.9, '#FFFFFF'); } } break;
    case 'schnecke': figurSetzen(x, y, z, g.dreh, s * 1.1); a = Math.sin(t * 2) * 0.6; kiste(-2.6, 0, -7, 2.6, 3, 7, '#D9B07A'); kiste(-2.2, 2.6, 4, 2.2, 7, 8, '#E3C08F'); kiste(-3.6, 2.6, -6, 3.6, 11, 2.6, '#8C5A7A'); kiste(-4.2, 4.2, -4.4, 4.2, 9.4, 1, '#A8718F'); kiste(-4.5, 5.8, -2.8, 4.5, 7.8, -0.6, '#F2C9DF'); kiste(-2, 7, 6.6, -1.2, 10 + a, 7.4, '#E3C08F'); kiste(1.2, 7, 6.6, 2, 10 - a, 7.4, '#E3C08F'); kiste(-2.4, 9.6 + a, 6.3, -0.8, 11.2 + a, 7.8, '#FFFFFF'); kiste(0.8, 9.6 - a, 6.3, 2.4, 11.2 - a, 7.8, '#FFFFFF'); kiste(-2, 10 + a, 7.6, -1.2, 10.8 + a, 8.1, '#12303A'); kiste(1.2, 10 - a, 7.6, 2, 10.8 - a, 8.1, '#12303A'); kiste(-1.2, 3.8, 7.8, 1.2, 4.6 + h * 1.5, 8.2, '#7E1F12'); break;
    case 'papierling': figurSetzen(x, y + 0.15 + Math.abs(Math.sin(t * 6)) * 0.12, z, g.dreh, s); teil(0, 5, 0, h * -0.5, Math.sin(t * 5) * 0.2); kiste(-4, -4, -0.4, 4, 7, 0.4, '#EAD9A8'); kiste(-3, -2.6, 0.3, 3, 5.6, 0.7, '#7FA56B'); kiste(-1.6, -1.4, 0.6, 1.6, 1.6, 0.9, '#EAD9A8'); augen(1.4, 2.8, 0.7, '#D9412F', 0.8); break;
    case 'druckteufel': figurSetzen(x, y, z, g.dreh, s); a = Math.sin(g.takt) * 0.4 * l; for (i = -1; i < 2; i += 2) { teil(i * 4, 3, 0, a * i); kiste(-1.4, -3, -1.6, 1.4, 1, 2.4, '#3A2A25'); } teil(0, 0, 0, h * -0.2); kiste(-7, 3, -4.5, 7, 12, 4.5, '#A9402F'); kiste(-7.6, 11, -5, 7.6, 13.4, 5, '#7E2A1E'); kiste(-5, 5, 4.3, 5, 8, 5, '#23272C'); b = Math.abs(Math.sin(t * 2.6)) * 4; kiste(-3.8, 5.6 - b * 0.6, 4.8, 3.8, 7, 5.6, '#EAD9A8'); augen(3, 9, 4.6, '#FFE27A', 1.4); kiste(-6, 13, -1, -4.2, 17.4, 1, '#E8D9B8'); kiste(4.2, 13, -1, 6, 17.4, 1, '#E8D9B8'); teil(7.4, 9, 0, t * 4); kiste(0, -0.8, -5, 1.2, 0.8, 5, '#C98B12'); kiste(0, -5, -0.8, 1.2, 5, 0.8, '#C98B12'); break;
    case 'sturmgeist': figurSetzen(x, y + 1 + Math.sin(t * 1.6) * 0.25, z, g.dreh, s); teil(0, 0, 0, h * -0.3); f = ['#54627A', '#6E7E98', '#3E4A60']; kiste(-7, 2, -4.5, 7, 9, 4.5, f[0]); kiste(-5, 8, -3.5, 3, 12, 3.5, f[1]); kiste(0, 7, -3.8, 6.5, 11, 3.8, f[1]); kiste(-8.6, 3.4, -3, -5, 7.4, 3, f[1]); kiste(5, 3, -3, 9, 7, 3, f[1]); for (i = 0; i < 4; i++) { a = Math.sin(t * 7 + i * 2) * 0.8; tl.la = 15; kiste(-5 + i * 3 + a, -2 - (i % 2) * 2, -0.5, -4 + i * 3 + a, 2, 0.5, '#FFE27A'); } augen(2.6, 5, 4.6, '#9BE7F2', 1.6); kiste(-3, 3, 4.4, 3, 4 + h * 1.4, 5, '#1E2636'); break;
    case 'stoerer': figurSetzen(x, y + 0.75 + Math.sin(t * 2.6) * 0.12, z, g.dreh, s); teil(0, 0, 0, l * 0.25 - h * 0.4); kiste(-5, 1, -5, 5, 4, 5, '#6B7780'); kiste(-3.2, 4, -3.2, 3.2, 6.6, 3.2, '#8C979B'); kiste(-0.5, 6.4, -0.5, 0.5, 10, 0.5, '#3F5560'); i = tl.la; tl.la = 15; kiste(-1, 9.6, -1, 1, 11.4, 1, Math.sin(t * 9) > 0 ? '#FF5A4A' : '#7E1F12'); kiste(-2.4, 1.8, 4.8, 2.4, 3.4, 5.4, '#FF5A4A'); tl.la = i; for (a = 0; a < 4; a++) { teil(0, 2.6, 0, 0, 0, t * 14 + a * 1.571); kiste(5, -0.2, -0.8, 9, 0.2, 0.8, '#B7C3C7'); } break;
    case 'nimmersatt': figurSetzen(x, y + 0.9 + Math.sin(t * 1.3) * 0.2, z, g.dreh, s); f = ['#1A1430', '#2A2048', '#5B3FA0']; kiste(-6, 0, -6, 6, 12, 6, f[0]); kiste(-7.2, 2, -4.6, 7.2, 10, 4.6, f[0]); kiste(-4.6, 2, -7.2, 4.6, 10, 7.2, f[1]); kiste(-4.4, 12, -4.4, 4.4, 13.4, 4.4, f[1]); a = 1.2 + Math.abs(Math.sin(t * 3)) * 1.4 + h * 2; kiste(-4, 5 - a, 7, 4, 5 + a, 7.6, '#0A0616'); for (i = 0; i < 4; i++) { kiste(-3.6 + i * 2, 5 + a - 1.2, 7.5, -2.4 + i * 2, 5 + a, 8, '#FFFFFF'); kiste(-3.6 + i * 2, 5 - a, 7.5, -2.4 + i * 2, 6.2 - a, 8, '#FFFFFF'); } augen(3, 9.2, 7, '#FF5AC8', 1.3); for (i = 0; i < 6; i++) { teil(0, 6, 0, 0.35, 0, t * 1.4 + i * 1.047); tl.la = 15; kiste(9, -0.6, -1.4, 11, 0.6, 1.4, i % 2 ? '#C9A6FF' : '#FFC93C'); } break;
    default: figurSetzen(x, y, z, g.dreh, s); kiste(-4, 0, -4, 4, 8, 4, '#888888');
  }
}
function kampfMalen() {
  gegner.forEach(function (g) { if (Math.abs(g.px - kamera.x) > 34 || Math.abs(g.pz - kamera.z) > 28 || (schnitt.modus === 2 && !schnitt.maske[klemme(Math.floor(g.px), 0, W - 1) + klemme(Math.floor(g.pz), 0, T - 1) * W])) { return; } gegnerMalen(g); schattenFleck(g.px, g.py + 0.02, g.pz, 0.42 * g.groesse); if (angriff && angriff.ziel === g) { tl.so = 1; tl.hi = 15; tl.la = 15; figurSetzen(g.px, g.py + 0.05, g.pz, zeit * 1.5, Math.max(1, g.groesse)); [0, 1, 2, 3].forEach(function (i) { teil(0, 0, 0, 0, 0, i * 1.571); kiste(-3, 0, 8.4, 3, 0.5, 9.4, '#D9412F'); }); } });
  blitze.forEach(function (b) { var r = 7.6 * (1.1 - b.t * 0.3); tl.so = 1; tl.hi = 15; tl.la = 15; figurSetzen(b.x + 0.5, b.y + 0.04, b.z + 0.5, 0, 1); kiste(-r, 0, -r, r, 0.4, r, b.t < 0.35 ? '#FFFFFF' : Math.sin(zeit * 22) > 0 ? '#FF6B4A' : '#FFC93C'); if (b.t < 0.14) { figurSetzen(b.x + 0.5, b.y, b.z + 0.5, 0, 1); kiste(-1.4, 0, -1.4, 1.4, 150, 1.4, '#FFF7C0'); } });
}
