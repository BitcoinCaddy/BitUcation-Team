/* ---------- Leute, Läden und Rakete der Sternenwelt ----------
   Preise in Sterntalern. Sterntaler sind ausgedacht und funktionieren ähnlich wie Bitcoin. Wo echtes Bitcoin gemeint ist, steht es dabei. */
var LADEN4 = {
  blip: { verkauft: [['leuchte', 4, 3], ['platte', 8, 3]], kauft: [['splitter', 2, 1]] }, quibu: { verkauft: [], kauft: [['kristall', 2, 1]] }, mila: { verkauft: [['s_karotte', 4, 2], ['s_erdbeere', 4, 2]], kauft: [['karotte', 5, 1]] },
  ada: { verkauft: [['keks', 2, 1], ['brot', 1, 1]], kauft: [['erdbeere', 6, 1]] }, ben: { verkauft: [['limo', 1, 2]], kauft: [['splitter', 3, 1]] }, noa: { verkauft: [['metall', 8, 3], ['solar', 1, 3]], kauft: [['mondfels', 10, 1]] },
  lin: { verkauft: [['laterne', 2, 3]], kauft: [['splitter', 2, 1]] }, wolle: { verkauft: [['wolleweiss', 4, 1]], kauft: [['mond', 12, 1]] }, tarik: { verkauft: [['hacke', 1, 6], ['schaufel', 1, 3], ['axt', 1, 4]], kauft: [['kohle', 6, 1]] }, klunker: { verkauft: [['goldblock', 1, 5]], kauft: [] }
};
/* Begrüßung im Laden */
var GRUSS4 = {
  blip: 'Blip! Für Sternsplitter zahle ich gut.', quibu: 'Kristalle? Die kann ich immer gebrauchen!', mila: 'Samen, die sogar auf dem Mond wachsen!', ada: 'Mondkekse, frisch aus dem Ofen! Sie krümeln fast gar nicht.', ben: 'Kalte Limo! Bezahlt wird hier im Blitztempo.',
  noa: 'Platten und Sonnendächer, gerade mit der Rakete gekommen!', lin: 'Ich sammle alles, was funkelt. Hast du etwas für mich?', wolle: 'Warme Wolle ist hier oben doppelt so wichtig.', tarik: 'Gutes Werkzeug brauchst du auf jedem Planeten.', klunker: 'Echtes Gold! Etwas teurer, aber dafür von mir!'
};
var TAGPLATZ4 = { blip: [49, 39], quibu: [14, 25], mila: [58, 41], ada: [41, 39], ben: [88, 55], noa: [22, 54], lin: [74, 24], wolle: [46, 33], tarik: [15, 57], klunker: [45, 12] };
var NACHTPLATZ4 = { blip: [47, 39], quibu: [18, 24, 14], mila: [58, 36, 13], ada: [41, 35, 13], ben: [88, 54], noa: [18, 49, 12], lin: [74, 25], wolle: [42, 36, 13], tarik: [15, 58], klunker: [46, 12] };
INSELN.push({ name: 'Sternenwelt', all: 1, geld: 'stern', bauen: inselBauen4, ort: ORT4, bauplatz: BAUPLATZ4, start: [14, 59], frei: [16, 57], karte: [48, 9, 36, 1.13], steg: [13, 59], boot: [-99, 0, -99], einstieg: [0, 0, 0, 0], bootWo: [LANDEPLATZ[0], 12, LANDEPLATZ[1], 11], bettWo: [41, 13, 45, 2],
  leute: ['blip', 'quibu', 'mila', 'ada', 'ben', 'noa', 'lin', 'wolle', 'tarik', 'klunker'], tag: TAGPLATZ4, nacht: NACHTPLATZ4, laden: LADEN4,
  namen: [['Raketenhafen', 19, 58, '-'], ['Funkstation', 48, 37, '-'], ['Deine Kapsel', 41, 47, '-'], ['Schlüsselmond', 14, 21, '-'], ['Wackelplanet', 45, 9, '-'], ['Kristallplanet', 80, 18, '-'], ['Blitzplanet', 76, 55, '-']],
  fern: function () { return false; },
  truhen: function () { var t = {}; t[truheBei(4, 21)] = { splitter: 6, kristall: 4, keks: 2 }; t[truheBei(92, 17)] = { goldblock: 1, kristall: 6, solar: 2 }; t[truheBei(43, 46)] = { laterne: 2, keks: 3 }; return t; },
  tiere: function () {
    var l = [laeufer(10, 28, { tier: 'hund', id: 'kruemel', wer: { name: 'Krümel' }, pause: 1, darf: function (x, z) { return Math.sqrt((x - 14) * (x - 14) + (z - 22) * (z - 22)) < 9.5 && z > 13; } })];
    [[76, 23, '#ED7807'], [84, 22, '#5BB3D0'], [78, 25, '#8B6FC0']].forEach(function (p, i) { l.push(laeufer(p[0], p[1], { tier: 'robo', farbe: p[2], eigen: i * 2, pause: i, darf: function (x, z) { return x > 73 && x < 88 && z > 21 && z < 28; } })); }); return l;
  } });
BITTEN.push([
  ['blip', 'splitter', 4, 3, 'Daraus baue ich neue Lämpchen.'], ['blip', 'metall', 6, 3, 'Ein Mast wackelt.'], ['quibu', 'kristall', 4, 3, 'Kristalle sind bei uns Schmuck fürs Ohr. Also, wenn man eins hat.'], ['quibu', 'keks', 2, 2, 'Krümel hat meine Kekse gefressen. Alle.'],
  ['mila', 'mond', 8, 2, 'Ich probiere, ob darauf Tomaten wachsen.'], ['ada', 'erdbeere', 4, 3, 'Für meinen Mondkuchen.'], ['ben', 'splitter', 5, 3, 'Limo mit Glitzer! Das wird der Renner.'], ['noa', 'mondfels', 8, 3, 'Die Landeplätze brauchen neue Kanten.'],
  ['lin', 'kristall', 3, 3, 'Ich male mit Kristallstaub.'], ['wolle', 'splitter', 3, 2, 'Die nähe ich auf einen Schal.'], ['tarik', 'metall', 8, 4, 'Die Rakete braucht eine neue Klappe.'], ['klunker', 'kristall', 6, 5, 'Für meine Krone. Ich habe noch keine. Aber bald!']
]);
var HALLO4 = {
  blip: ['Blip! Schön, dich zu sehen.', 'Blip! Alle Masten funken.', 'Piep! Ist dein Helm auch zu?'], quibu: ['Hallo! Drei Augen sehen mehr als zwei.', 'Willkommen auf meinem Mond!', 'Hast du Krümel gesehen?'], mila: ['Hallo! Riechst du die Erdbeeren? Ach so, der Helm.', 'Von hier sieht man unser Zuhause!', 'Na, schon hoch gesprungen?'], ada: ['Hallo! Im All geht mein Teig von allein auf.', 'Mondkekse gefällig?', 'Vorsicht, die Krümel fliegen!'], ben: ['Hey! Willst du eine Limo?', 'Zisch! So bezahlt man hier.', 'Ich kann zwei Meter hoch springen!'],
  noa: ['Hallo! Die nächste Rakete startet gleich.', 'Mein Rollstuhl schwebt fast!', 'Pass auf, frisch beladen!'], lin: ['Hallo! Hier glitzert einfach alles.', 'Ich zähle Sterne. Ich bin bei 4.312.', 'Psst, hörst du die Kristalle klingen?'], wolle: ['Im Raumanzug ist mir endlich warm genug.', 'Schön, dich zu sehen!', 'Meine Wolle schwebt mir ständig davon.'], tarik: ['Hallo! Die Rakete ist frisch geölt.', 'Ein Segel hilft hier oben leider nicht.', 'Na, brauchst du Werkzeug?'], klunker: ['Sterntaler! Glitzernde Sterntaler!', 'Eine Runde Achterbahn gefällig?', 'Mir ist noch ein bisschen schlecht.']
};
var ERZAEHL4 = {
  blip: [['Unsere Liste gibt es jetzt sechsmal. Jeder Mast hat eine.'], ['Ich habe früher in einem Toaster gearbeitet. Das war mir zu warm.', 'strahlt'], ['Der Name Blip kommt von meinem ersten Wort. Es war Blip.', 'strahlt']],
  quibu: [['Meine geheimen Wörter liegen jetzt an zwei sicheren Orten. Wo, verrate ich nicht!'], ['Mein drittes Auge schläft manchmal schon ein bisschen früher ein.', 'strahlt'], ['Krümel ist ein guter Hund. Nur mit Papier darf man ihn nicht allein lassen.', 'denkt']],
  mila: [['Im Gewächshaus wachsen Karotten und Erdbeeren. Draußen wächst hier leider nichts.'], ['Wenn ich die Erde sehe, bekomme ich ein bisschen Heimweh.', 'denkt'], ['Wer in einem Netz ohne Chef lebt, muss selbst gut aufpassen.', 'denkt']],
  ada: [['Hier oben brauche ich keinen Tortenheber. Ich lasse einfach los!', 'strahlt'], ['Mein Ofen läuft mit Sonnenstrom. Davon gibt es hier genug.'], ['Warum gibt es auf dem Mond manchmal kein freies Zimmer? Weil gerade Vollmond ist!', 'strahlt']],
  ben: [['Durch die Blitzröhre geht das Geld schneller als mein Schluckauf.', 'strahlt'], ['Für ein Raumschiff würde ich lieber die Rakete nehmen. Das ist sicherer.', 'denkt'], ['Was sagt der große Stern zum kleinen? „Du bist noch zu klein, um nachts auszugehen!“', 'strahlt']],
  noa: [['Wer es nicht eilig hat, spart Trinkgeld. Einfach auf die nächste leere Rakete warten!'], ['In jede Rakete passt nur eine bestimmte Menge. Darum muss man manchmal warten.'], ['Welche Taste mögen Astronauten am liebsten? Die Leertaste!', 'strahlt']],
  lin: [['Die Suchroboter raten den ganzen Tag Zahlen. Mir wäre das zu langweilig.', 'denkt'], ['Ein Kristall ist mir auf den Fuß gefallen. Hier tut das gar nicht weh!', 'staunt'], ['Der blaue Punkt da unten ist die Erde. Eigentlich ist es ein ziemlich großer Punkt.']],
  wolle: [['Ich stricke Handschuhe für Raumanzüge. Mit sechs Fingern für Quibu.'], ['Auf der Rakete habe ich mich gut festgehalten. An Tarik.', 'strahlt'], ['Zu Hause passt Tilda auf meine Schafe auf. Kurt mag sie sehr.']],
  tarik: [['Eine Rakete ist wie ein Boot. Nur dass man daneben nicht schwimmen kann.', 'denkt'], ['Jedes Wochenende fliegt die Rakete mit Fracht. Davon haben alle etwas, die einen Anteil gekauft haben.'], ['Was machen Außerirdische vor einer großen Party? Sie planeten alles ganz genau!', 'strahlt']],
  klunker: [['Rauf, runter, rauf, runter. Und am Ende stehe ich wieder da, wo ich eingestiegen bin.', 'denkt'], ['Wer mir heute sagt, was der Preis morgen macht, der flunkert. Ich muss es wissen. Ich habe es ja selbst gesagt.', 'frech'], ['Ich setze nur noch, was ich verlieren kann. Also meinen zweitbesten Hut.', 'strahlt']]
};
var FREITIPP4 = [
  'Hier bist du leicht wie eine Feder. Du kannst zwei Stufen auf einmal hochspringen!', 'Auf dem Mond liegen Sternsplitter. An der Werkbank werden daraus Leuchtplatten.', 'Lila Kristalle baust du mit der Spitzhacke ab. Quibu kauft sie dir ab.', 'Auf dem Wackelplaneten fährt eine Achterbahn. Traust du dich?', 'Auf dem Kristallplaneten kannst du Zahlen suchen wie die Roboter.',
  'Unter jedem Planeten liegt harter Fels. Du kannst also nicht hinausfallen.', 'Ganz im Westen vom Schlüsselmond steht eine Truhe.', 'Bau dir deine eigene Sternenbrücke! Leuchtplatten sehen dafür besonders schön aus.', 'Krümel freut sich, wenn du ihn streichelst.', 'Mit der Rakete kommst du zurück zur Schildkröteninsel.'
];

/* ---------- Mit der Rakete unterwegs ----------
   Sie steht als Blöcke auf ihrem Platz: auf der Schildkröteninsel, sobald sie gebaut ist, und in der Sternenwelt. Beim Start wird aus den Blöcken eine fliegende Figur. */
var raketenflug = null;
function raketenOrt() { return spiel.insel === 3 ? LANDEPLATZ : spiel.insel === 2 ? RAKETENPLATZ : null; }
function raketenHoehe() { return spiel.insel === 3 ? 12 : GRUND + 1; }
function raketeDa() { return !!raketenOrt() && (!!spiel.frei || !!D().rakete) && !raketenflug; }
function anRakete(x, z) { var o = raketenOrt(); return raketeDa() && Math.abs(x - o[0]) <= 2 && Math.abs(z - o[1]) <= 2; }
function amRakete() { var o = raketenOrt(); return raketeDa() && abstand(o[0], o[1]) <= 4; }
/* Platz für die Rakete auf der Schildkröteninsel: ebnen und pflastern. Was das Kind dort gebaut hat, kommt zurück in den Rucksack */
function raketenplatzSchuetzen() { besitz('Dorf', RAKETENPLATZ[0] - 4, RAKETENPLATZ[1] - 4, RAKETENPLATZ[0] + 4, RAKETENPLATZ[1] + 4); }
/* Nur beim ersten Mal wird aufgeräumt. Danach stehen dort schon Teile der Rakete */
function raketenplatzBauen() {
  var x, z, y, d, r, g = GRUND; if (D().raketenplatz) { raketenplatzSchuetzen(); return; } D().raketenplatz = 1; for (z = -4; z < 5; z++) { for (x = -4; x < 5; x++) {
    r = Math.sqrt(x * x + z * z); if (r > 4.600 || !istFest(RAKETENPLATZ[0] + x, g - 1, RAKETENPLATZ[1] + z)) { continue; }
    for (y = g + 1; y < H; y++) { d = info(RAKETENPLATZ[0] + x, y, RAKETENPLATZ[1] + z); if (d.leer) { continue; } if (d.gibt && !d.ton && !d.baum && !d.blatt && DING[d.gibt[0]] && !spiel.frei && geaendert[platz(RAKETENPLATZ[0] + x, y, RAKETENPLATZ[1] + z)]) { nimmAuf(d.gibt[0], d.gibt[1]); } if (d.id === 'truhe') { truheLeeren(RAKETENPLATZ[0] + x, y, RAKETENPLATZ[1] + z); } setze(RAKETENPLATZ[0] + x, y, RAKETENPLATZ[1] + z, 0); }
    setze(RAKETENPLATZ[0] + x, g, RAKETENPLATZ[1] + z, B[r > 3.700 ? 'marmor' : 'pflaster']);
  } } raketenplatzSchuetzen(); [ich, zwick].concat(leute).forEach(function (l) { if (l && Math.abs(l.x - RAKETENPLATZ[0]) < 3 && Math.abs(l.z - RAKETENPLATZ[1]) < 3) { hinstellen(l, RAKETENPLATZ[0] + 3, RAKETENPLATZ[1] + 3); } });
}
/* Nach dem Laden und nach jeder Reise: Steht die Rakete da, wo sie hingehört? */
function raketeAufstellen() { var o = raketenOrt(); if (!o || raketenflug || !(spiel.frei || D().rakete)) { return; } if (spiel.insel === 2) { raketenplatzBauen(); } if (hol(o[0], raketenHoehe() + 8, o[1]) !== B.rot) { raketeStellen(o, raketenHoehe(), true); } }
function raketeFragen() {
  var hin = spiel.insel === 3 ? 2 : 3; if (!raketeDa() || schlaeft) { return; } if (!spiel.frei && spiel.insel === 2 && !D().urkunde3) { return; }
  frage('zwick', '', hin === 3 ? 'Alles angeschnallt! Fliegen wir in die Sternenwelt?' : 'Geht es zurück zur Schildkröteninsel?', [[hin === 3 ? 'Auf zu den Sternen!' : 'Ab nach Hause!', function () { raketenstart(hin); }, 'rakete'], ['Ich bleibe noch hier', function () { }, 'haus']]);
}
function zurRakete() { var o = raketenOrt(); if (amRakete()) { raketeFragen(); return; } geheNach(function (a, b, c) { return Math.max(Math.abs(a - o[0]), Math.abs(c - o[1])) <= 4; }, o[0], o[1] + 3, raketeFragen); }
/* Start: drei, zwei, eins, los. Dann wird es dunkel und die andere Welt lädt */
function raketenstart(hin) {
  var o = raketenOrt(), t = 0, n = 3; if (!o || schlaeft) { return; } schlaeft = true; ich.weg = null; laufRichtung = null; gegnerWeg(); raketeStellen(o, raketenHoehe(), false); raketenflug = { x: o[0] + 0.5, z: o[1] + 0.5, y: raketenHoehe(), an: 0 }; ich.unsichtbar = 1; kamera.fahrt = [o[0] + 0.5, raketenHoehe() + 5, o[1] + 1, 30];
  leer(ui.meldungen);
  function zaehl() { if (n) { countdown(String(n)); ton('tipp'); n--; warte(800, zaehl); return; } countdown('Los!'); ton('faellt'); ton('meer'); wackeln(1.2); raketenflug.an = 1; flug(); }
  function flug() { t += 0.05; raketenflug.y = raketenHoehe() + t * t * 2.6; kamera.fahrt = [o[0] + 0.5, raketenHoehe() + 5 + t * t * 1.3, o[1] + 1, 30 + t * 3]; if (t < 3.2) { warte(50, flug); return; } leer(ui.schwarz); ui.schwarz.appendChild(el('div', {}, [bildEl('rakete', '.w-gross'), el('p', {}, hin === 3 ? 'Ihr fliegt vorbei am Mond, immer weiter …' : 'Ihr fliegt zurück zur Schildkröteninsel …')])); ui.schwarz.classList.add('w-da');
    warte(1500, function () { raketenflug = null; ich.unsichtbar = 0; kamera.fahrt = null; inselWechseln(hin); if (hin === 2) { hinstellen(ich, RAKETENPLATZ[0] + 1, RAKETENPLATZ[1] + 4); hinstellen(zwick, ich.x + 1, ich.z); sofortBild = true; } warte(900, function () { schlaeft = false; ui.schwarz.classList.remove('w-da'); angekommen(); speichern(); }); }); }
  warte(500, zaehl);
}
function countdown(t) { var e = el('div.w-countdown', { 'aria-hidden': 'true' }, t); ui.rede.parentNode.insertBefore(e, ui.rede); warte(780, function () { if (e.parentNode) { e.parentNode.removeChild(e); } }); }
function raketenMalen() { var f = raketenflug; if (!f || startAn) { return; } tl.so = 1; tl.hi = 15; tl.la = 6; tl.sx = klemme(Math.floor(f.x), 0, W - 1); tl.sz = klemme(Math.floor(f.z), 0, T - 1); raketeMalen(f.x + (f.an ? (Math.random() - 0.5) * 0.06 : 0), f.y, f.z, 1, '#E2573F', f.an); if (f.an && f.y < H) { funken(f.x, f.y - 0.5, f.z, Math.random() < 0.5 ? '#FFB03A' : '#E6E6E6', 3, 2.6); } }

/* ---------- Kleines aus dem All ---------- */
/* Wer trotzdem einmal ins Leere fällt, wird von Blip aufgefangen */
function auffangen() { if (ich.t < 1) { return; } if (istFest(ich.x, ich.y - 1, ich.z)) { ich.sicher = [ich.x, ich.y, ich.z]; return; } if (ich.y > 3) { return; } var s = ich.sicher || [INSEL().start[0], undefined, INSEL().start[1]]; ich.weg = null; vorhaben = null; laufRichtung = null; hinstellen(ich, s[0], s[2], istFest(s[0], s[1] - 1, s[2]) ? s[1] : undefined); hinstellen(zwick, ich.x, ich.z, ich.y); sofortBild = true; ton('fund'); melde('Hoppla! Blip hat dich aufgefangen.', 'blip'); }
/* Jeden Morgen liegen neue Sternsplitter da, ab und zu eine Flaschenpost, und auf dem Kristallplaneten wachsen Kristalle nach */
function sternMorgen() {
  var i, x, z, y, n = 0, k = 0, fl = false, u; for (i = 0; i < 1500 && (n < 7 || k < 4); i++) { x = 2 + Math.floor(Math.random() * (W - 4)); z = 2 + Math.floor(Math.random() * (T - 4)); y = boden(x, z); if (y < 9 || y > 20 || hol(x, y, z) || gehoert(x, z) || (x === ich.x && z === ich.z)) { continue; } u = hol(x, y - 1, z); if (u === B.kristallboden && k < 4) { setze(x, y, z, B.kristall); k++; } else if ((u === B.mond || u === B.wackel) && n < 7) { setze(x, y, z, fl ? B.splitter : B.flasche); fl = true; n++; } }
}
function hundAntippen(h) { var s = jetzt(); if (s && s.hund) { s.hund(h); return; } geheZu(h.x, h.y, h.z, 2, function () { if (abstand(h.x, h.z) > 3) { hundAntippen(h); return; } schauZu(ich, h.px, h.pz); h.redet = true; h.redetBis = zeit + 1.5; h.pause = 2; h.froh = 1; ton('ja'); melde(['Wuff! Krümel wedelt mit dem Schwanz.', 'Krümel legt den Kopf schief.', 'Wuff wuff!'][Math.floor(Math.random() * 3)], 'hund'); }); }
