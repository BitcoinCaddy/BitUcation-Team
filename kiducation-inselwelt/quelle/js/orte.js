/* ---------- Dinge in der Welt benutzen: Bett, Truhe, Glocke, Schild ---------- */
var schlaeft = false, truhen = {};
function benutze(x, y, z) {
  switch (info(x, y, z).tun) {
    case 'werkbank': rucksackZeigen('werkstatt'); break;
    case 'bett': bettFragen(x, y, z); break;
    case 'truhe': truheZeigen(x, y, z); break;
    case 'sockel': museum(); break;
    case 'buch': buchZeigen(); break;
    case 'tafel': tafelZeigen(); break;
    case 'theke': standZeigen(); break;
    case 'ware': wareZeigen(x, z); break;
    case 'presse': presseZeigen(); break;
    case 'beet': beetZeigen(x, y, z); break;
    case 'keim': keimZeigen(x, y, z); break;
    case 'wechsel': wechselZeigen(); break;
    case 'bank': bankZeigen(); break;
    case 'tresor': tresorZeigen(); break;
    case 'hebel': hebelZeigen(); break;
    case 'station': stationZeigen(x, z); break;
    case 'mast': mastZeigen(x, z); break;
    case 'zahl': zahlSuchen(x, z); break;
    case 'wort': wortZeigen(x, z); break;
    case 'pult': pultZeigen(x, z); break;
    case 'limo': limoZeigen(); break;
    case 'glocke': ton('glocke'); melde('Ding dong!', 'stern'); passiert('laeutet', 'glocke', 1); break;
    case 'schild': melde(x === BAUPLATZ[0] && z === BAUPLATZ[1] - 1 ? 'Hier darfst du bauen, was du willst!' : 'Auf dem Schild steht: Hier wohnt jemand Nettes.', 'zettel'); break;
    default: break;
  }
}
function bettFragen(x, y, z) {
  if (gegnerKommtRan()) { melde('Hier sind noch Gegner in der Nähe. So kannst du nicht schlafen!', 'mond'); ton('nein'); return; }
  if (endlos()) { frage('zwick', 'froh', 'Willst du schlafen?', [['Ja, bis zum Morgen', function () { schlafen(); }, 'sonne'], ['Nur bis zum Abend', function () { spiel.uhr = 20.6; }, 'mond'], ['Nein', function () { }]]); return; } if (gehoert(x, z)) { melde('Das ist nicht dein Bett. Bau dir ein eigenes!', 'bett'); return; }
  if (!istNacht() && spiel.uhr < 18 && !spiel.daten.muede) { frage('zwick', 'froh', 'Es ist noch hell. Willst du trotzdem schlafen, bis es Morgen wird?', [['Ja, gute Nacht!', function () { schlafen(); }], ['Nein, noch nicht', function () { }]]); return; } schlafen();
}
/* Bildschirm wird dunkel, ein neuer Tag beginnt, der Spielstand wird gesichert */
function schlafen(danach) {
  reitenAus(); schlaeft = true; ton('schlaf'); leer(ui.schwarz); ui.schwarz.appendChild(el('div', {}, [bildEl('mond', '.w-gross'), el('p', {}, 'Gute Nacht!')])); ui.schwarz.classList.add('w-da'); ich.weg = null; laufRichtung = null;
  var szene = jetzt() && jetzt().nacht; if (szene) { warte(1700, function () { leer(ui.schwarz); ui.schwarz.appendChild(szene()); }); }
  warte(szene ? 5200 : 1500, function () {
    spiel.uhr = 7; spiel.nachMitternacht = false; spiel.daten.muede = 0; if (!szene) { gegnerWeg(); } D().wachtAuf = 1; neuerTag(); leute.forEach(function (l) { var p = platzFuer(l); hinstellen(l, p[0], p[1], p[2]); }); if (danach) { danach(); }
    leer(ui.schwarz); ui.schwarz.appendChild(el('div', {}, [bildEl('sonne', '.w-gross'), el('p', {}, 'Tag ' + spiel.tag)])); lichtNachholen(); netzeNachbauen(true);
    warte(1300, function () { schlaeft = false; ui.schwarz.classList.remove('w-da'); aufwachen(); speichern(); });
  });
}
/* ---------- Der Schlafplatz ----------
   In welchem Bett darf man schlafen? Auf der Muschelinsel im eigenen Haus. Auf den anderen Inseln und im Weltraum steht eine Hütte bereit.
   Ein kleines Bett über dem Dach und auf der Karte zeigt, wo das ist. Der Knopf „Zum Bett“ lässt die Figur hinlaufen: immer auf der Karte, draußen von der Dämmerung bis zum Morgen */
var bettenStand = null;
function freieBetten() {
  var s = bettenStand, l, x, y, z, p; if (s && s.insel === spiel.insel && zeit >= s.t && zeit - s.t < 2) { return s.l; }
  l = []; for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) { p = x + z * W; for (y = 9; y < 22; y++) { if (welt[p + y * LAGE] === B.bettkopf && !gehoert(x, z)) { l.push([x, y, z]); } } } }
  bettenStand = { insel: spiel.insel, t: zeit, l: l }; return l;
}
function amBett() { return freieBetten().some(function (o) { return Math.max(Math.abs(o[0] - ich.x), Math.abs(o[2] - ich.z)) <= 2 && Math.abs(o[1] - ich.y) < 3; }); }
/* '' kein Knopf, 'k' auf der Karte, 'n' draußen am Abend und in der Nacht */
function bettKnopf() {
  if (startAn || !spiel.an || fensterOffen || redeOffen || schlaeft || spiel.pause || verkauf || fahrt || szene || kamera.fahrt) { return ''; }
  if (karteAn) { return freieBetten().length ? 'k' : ''; }
  return (istAbend() || istNacht()) && freieBetten().length && !amBett() ? 'n' : '';
}
/* Der Weg kann weit sein. Reicht die Wegsuche nicht bis ans Ziel, geht es vom nächsten Punkt aus weiter */
function zumBett() {
  var o, rest = 8; if (karteAn) { karteUm(); } if (spielSteht() || arbeit || ich.t < 1) { return; } o = bettOrt() || freieBetten()[0]; if (!o) { return; }
  function da(a, b, c) { return Math.max(Math.abs(a - o[0]), Math.abs(c - o[2])) <= 1 && Math.abs(b - o[1]) < 2; }
  function angekommen() { schauZu(ich, o[0] + 0.5, o[2] + 0.5); }
  function los() { if (da(ich.x, ich.y, ich.z)) { ich.weg = null; vorhaben = null; angekommen(); return; } geheNach(da, o[0], o[2], angekommen, function () { if (--rest > 0 && !spielSteht()) { los(); } else { nichtHin(); } }); }
  if (gewaehlt) { waehle(null); } zielFleck = { x: o[0], z: o[2], t: 0.5 }; los();
}
/* Beim ersten und zweiten Mal erklärt eine Meldung, wozu der neue Knopf da ist */
function bettKnopfNeu() { var d = D(); if ((d.bettTipp || 0) < 2) { d.bettTipp = (d.bettTipp || 0) + 1; melde('Tipp auf „Zum Bett“, dann läufst du von selbst hin.', 'bett'); } }
/* Wer die Seite genau in diesem Augenblick schließt, wacht beim Weiterspielen auf. Sonst käme die Nacht der Geschichte zweimal */
function aufwachen() { D().wachtAuf = 0; passiert('wacht_auf', spiel.tag, 1); }
function truheZeigen(x, y, z) {
  if (gehoert(x, z) && !endlos()) { melde('Diese Truhe gehört dir nicht.', 'kiste'); return; } var k = platz(x, y, z), t = truhen[k] || (truhen[k] = {}), inhalt = el('div');
  function male() {
    leer(inhalt); inhalt.appendChild(el('h3', {}, 'In der Truhe')); inhalt.appendChild(raster(Object.keys(t), function (d) { return t[d]; }, function (d) { nimmAuf(d, t[d]); delete t[d]; male(); }, 'Die Truhe ist leer.'));
    inhalt.appendChild(el('h3', {}, 'In deinem Rucksack')); inhalt.appendChild(raster(Object.keys(tasche).filter(function (d) { return !DING[d].werkzeug; }), habe, function (d) { var n = habe(d); if (DING[d].tage) { n = habe(d); } gibWeg(d, n); t[d] = (t[d] || 0) + n; male(); }, 'Dein Rucksack ist leer.'));
  }
  function raster(l, zahl, tun, nichts) { return l.length ? el('div.w-raster', {}, l.map(function (d) { return el('button.w-ding', { type: 'button', 'aria-label': anzahl(d, zahl(d)), klick: function () { ton('nimm'); tun(d); } }, [dingBild(d), el('b', {}, String(zahl(d))), el('span', {}, zahl(d) === 1 ? DING[d].n : DING[d].m)]); })) : el('p.w-leise', {}, nichts); }
  male(); fenster('Deine Truhe', [inhalt], { breit: 1 });
}
function truheLeeren(x, y, z) { var k = platz(x, y, z), t = truhen[k], d; if (t) { for (d in t) { nimmAuf(d, t[d]); } delete truhen[k]; } }

/* Zeit im Spiel, nicht der Uhr: Läuft auch im Prüfprogramm im Zeitraffer richtig */
var wecker = [];
function warte(ms, fn) { wecker.push({ t: ms / 1000, fn: fn }); }
function weckerTick(dt) { var i, l = wecker; wecker = []; for (i = 0; i < l.length; i++) { l[i].t -= dt; if (l[i].t > 0) { wecker.push(l[i]); } } for (i = 0; i < l.length; i++) { if (l[i].t <= 0) { l[i].fn(); } } }
