/* ---------- Spiele der Sternenwelt ----------
   Funkmasten verbinden, geheime Wörter sammeln und verstecken, Fracht laden, Zahlen suchen, Blitze durch Röhren tragen, Achterbahn fahren.
   Alle Zahlen und Karten stammen aus der ersten KidUcation-Welt oder sind darauf abgestimmt. k: 6 bis 9, g: ab 10. */

/* Karten einsortieren: [Text, Bild, [richtige Töpfe], Erklärung, nur ab 10]. toepfe: Namen der Knöpfe */
function kartenRunde(titel, wer, einleitung, karten, toepfe, danach) {
  var l = karten.filter(function (k) { return gross() || !k[4]; }), i = 0, inhalt = el('div'), sagt = einleitung, fertig = false, nein = [];
  function male() {
    var k = l[i]; leer(inhalt); inhalt.appendChild(kopfzeile(wer, fertig ? 'strahlt' : nein.length ? 'denkt' : 'froh', sagt)); inhalt.appendChild(el('div.w-lernkarte.w-sortkarte', {}, [bildEl(k[1], '.w-riesig'), el('p', {}, ab15(k[0]))]));
    if (fertig) { inhalt.appendChild(knopf(i < l.length - 1 ? 'Nächste Karte' : 'Fertig!', function () { if (i === l.length - 1) { fensterZu(true); danach(); return; } i++; fertig = false; nein = []; sagt = 'Karte ' + (i + 1) + ' von ' + l.length + '. Was meinst du?'; male(); }, 'haupt')); return; }
    inhalt.appendChild(el('div.w-antworten.w-wahl', {}, toepfe.map(function (t, n) { var b = knopf(t, function () { if (k[2].indexOf(n) >= 0) { ton('ja'); fertig = true; sagt = ab15(k[3]); } else { ton('nein'); nein.push(n); sagt = 'Hm, denk noch einmal nach!'; } male(); }, 'hell'); if (nein.indexOf(n) >= 0) { b.disabled = true; } return b; })));
  }
  male(); fenster(titel, [inhalt], { fest: 1 });
}
/* Eine leuchtende Leitung von Punkt zu Punkt */
function leitungMalen(a, b, f, d) { var x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], w = Math.sqrt(x * x + z * z); tl.sx = klemme(Math.floor((a[0] + b[0]) / 2), 0, W - 1); tl.sz = klemme(Math.floor((a[2] + b[2]) / 2), 0, T - 1); figurSetzen(a[0], a[1], a[2], Math.atan2(x, z), 1); teil(0, 0, 0, -Math.atan2(y, w)); kiste(-d, -d, 0, d, d, Math.sqrt(w * w + y * y) * 16, f); }
/* Die Anzeige unter dem Ziel: Frachtraum, Suche */
var anzeige4 = '';
function anzeigeZeigen(kennung, bauen) { if (anzeige4 === kennung) { return; } anzeige4 = kennung; leer(ui.tafel4); ui.tafel4.classList.toggle('w-da', !!kennung); if (kennung) { bauen(ui.tafel4); } }

/* ---------- Kapitel 20: Anteile an der Rakete ----------
   n: so viele nimmt jemand, sagt: Sorge, ab: Antwort auf Unsinn, ja: Zusage */
var ANTEILLEUTE = { k: ['ada', 'yara', 'klunker', 'tarik'], g: ['ada', 'yara', 'ota', 'klunker', 'sami', 'tarik'] };
var ANTEILTEXT = {
  ada: { n: 2, sagt: 'Bekomme ich meine Perlen ganz bestimmt wieder?', richtig: 'Nein, versprechen kann ich das nicht.', falsch: ['Ja, hundertprozentig!', 'Klar, sogar doppelt so viele!'], ab: 'Hm. Das klingt zu schön, um wahr zu sein.', ja: 'Danke, dass du ehrlich bist. Ich nehme zwei Anteile!' },
  yara: { n: 2, sagt: 'Ich habe zehn Perlen gespart. Soll ich alle in die Rakete stecken?', richtig: 'Nein, nur so viel, wie du verlieren kannst.', falsch: ['Ja, alle auf einmal!', 'Leih dir noch etwas dazu!'], ab: 'Alles in ein Beet? Das kenne ich von Ben. Lieber nicht.', ja: 'Guter Rat! Dann nehme ich zwei. Den Rest behalte ich.' },
  ota: { n: 1, sagt: 'Woher weiß ich, wofür ihr das Geld ausgebt?', richtig: 'Wir schreiben alles auf und jeder darf nachsehen.', falsch: ['Das geht dich nichts an.', 'Vertrau uns einfach!'], ab: 'Nein danke. Ohne Zahlen kaufe ich nichts.', ja: 'So gehört sich das. Einen Anteil, bitte!' },
  klunker: { n: 3, sagt: 'Ich kaufe alle zwölf! Dann bestimme ich, wohin die Rakete fliegt.', richtig: 'Du bekommst höchstens drei.', falsch: ['Na gut, alle zwölf!', 'Sieben sind auch in Ordnung.'], ab: 'Prima! Mehr als die Hälfte, dann höre ich nur noch auf mich. Moment, warum schüttelt Zwick den Kopf?', ja: 'Drei? Na schön. Aber ich sitze am Fenster!' },
  sami: { n: 1, sagt: 'Und wenn ich meinen Anteil wieder loswerden will?', richtig: 'Dann kannst du ihn an jemand anderen verkaufen.', falsch: ['Dann gebe ich dir das Geld sofort zurück.', 'Dann musst du mitfliegen.'], ab: 'Wie soll das gehen? Meine Perlen stecken doch dann in der Rakete.', ja: 'Weiterverkaufen, das gefällt mir. Einen Anteil, bitte!', mehr: 'An einer Börse machen Menschen das den ganzen Tag. Dort heißen die Anteile Aktien.' },
  tarik: { n: 2, sagt: 'Was habe ich davon, wenn die Rakete gut fliegt?', richtig: 'Ein Stück vom Gewinn, so groß wie dein Anteil', falsch: ['Ein Stück Mondkäse', 'Nichts, du darfst nur zuschauen'], ab: 'Dann behalte ich meine Perlen lieber.', ja: 'Das ist fair. Zwei Anteile! Und beim Bauen helfe ich auch.' }
};
function anteilListe() { return nachStufe(ANTEILLEUTE); }
function anteilOffen() { return anteilListe().filter(function (i) { return (D().anteile || []).indexOf(i) < 0; })[0]; }
function anteilFragen(id) {
  return function () {
    var a = ANTEILTEXT[id], d = D(), l; if (anteilListe().indexOf(id) < 0 || d.anteile.indexOf(id) >= 0) { standard(id); return; } l = mischen([a.richtig].concat(a.falsch));
    function stell(laune) { frage(id, laune, a.sagt, l.map(function (t) { return [t, function () { if (t === a.richtig) { ton('ja'); rede([[id, 'strahlt', a.ja, a.mehr]], function () { d.anteile.push(id); d.anteilzahl = (d.anteilzahl || 0) + a.n; ton('muschel'); plusText(zahlwort(d.anteilzahl) + ' von zwölf Anteilen sind verkauft.', 'vertrag'); hudStand.ziel = null; }); return; } ton('nein'); l.splice(l.indexOf(t), 1); rede([[id, 'denkt', a.ab]], function () { stell('denkt'); }); }]; })); }
    stell('froh');
  };
}
function blipHolen() { if (spiel.insel === 2 && !leuteFinden('blip')) { leute.push(laeufer(TAGPLATZ3.blip[0], TAGPLATZ3.blip[1], { id: 'blip', wer: LEUTE.blip, eigen: 4, pause: 1, ziel: null })); } }

/* ---------- Kapitel 21: Das Sternennetz ---------- */
var NETZMAX = { k: 7, g: 9 }, NETZAUS = { k: 1, g: 2 }, netzSturm = null;
function netz() { return D().netz || (D().netz = { kabel: [], wahl: -1 }); }
function mastNr(x, z) { var i; for (i = 0; i < 6; i++) { if (MASTEN[i][0] === x && MASTEN[i][1] === z) { return i; } } return -1; }
function mastKopf(i) { return [MASTEN[i][0] + 0.5, 15.85, MASTEN[i][1] + 0.5]; }
/* Erreicht jeder übrige Mast noch alle anderen, wenn die Masten in aus ausfallen? Antwort: wer allein dasteht */
function netzAllein(kabel, aus) { var da = [0, 1, 2, 3, 4, 5].filter(function (i) { return aus.indexOf(i) < 0; }), ge = [da[0]], i; function dazu(n) { if (ge.indexOf(n) < 0 && aus.indexOf(n) < 0) { ge.push(n); } } for (i = 0; i < ge.length; i++) { kabel.forEach(function (k) { if (k[0] === ge[i]) { dazu(k[1]); } if (k[1] === ge[i]) { dazu(k[0]); } }); } da = da.filter(function (n) { return ge.indexOf(n) < 0; }); return da.length > ge.length ? ge : da; }
function netzSchwach(kabel, n) { var i, j, r; for (i = 0; i < 6; i++) { for (j = n > 1 ? i + 1 : i; j < (n > 1 ? 6 : i + 1); j++) { r = netzAllein(kabel, n > 1 ? [i, j] : [i]); if (r.length) { return { aus: n > 1 ? [i, j] : [i], allein: r }; } } } return null; }
function mastZeigen(x, z) {
  var s = jetzt(), n = netz(), i = mastNr(x, z), a, b, k, max = nachStufe(NETZMAX); if (i < 0) { return; } if (netzSturm) { return; }
  if (!(s && s.netzspiel)) { melde(n.fertig || spiel.frei ? 'Dieser Mast hat dieselbe Liste wie alle anderen.' : 'Ein Funkmast. Er ist mit niemandem verbunden.', 'funkturm'); return; }
  if (n.wahl < 0) { n.wahl = i; ton('tipp'); melde('Das Kabel hängt an Mast ' + (i + 1) + '. Lauf zum nächsten!', 'funkturm'); return; } if (n.wahl === i) { n.wahl = -1; ton('tipp'); melde('Kabel wieder aufgerollt.', 'funkturm'); return; }
  a = Math.min(i, n.wahl); b = Math.max(i, n.wahl); k = -1; n.kabel.forEach(function (q, j) { if (q[0] === a && q[1] === b) { k = j; } });
  if (k >= 0) { n.kabel.splice(k, 1); n.wahl = -1; ton('holz'); melde('Dieses Kabel ist wieder weg. Du hast eins mehr übrig.', 'funkturm'); hudStand.stand = null; return; }
  if (n.kabel.length >= max) { n.wahl = -1; ton('nein'); melde('Alle Kabel sind verlegt. Willst du eins wegnehmen? Tippe seine beiden Masten an.', 'funkturm'); return; }
  n.kabel.push([a, b]); ton('fund'); funken(MASTEN[i][0] + 0.5, 16, MASTEN[i][1] + 0.5, '#7CE3F0', 10, 2); n.wahl = n.kabel.length < max ? i : -1; hudStand.stand = null; hudStand.ziel = null;
}
function netzTesten() {
  var n = netz(), a = nachStufe(NETZAUS), s = netzSchwach(n.kabel, a); if (netzSturm) { return; } n.wahl = -1; netzSturm = { t: 0, aus: s ? s.aus : mischen([0, 1, 2, 3, 4, 5]).slice(0, a), allein: s ? s.allein : null }; ich.weg = null; sperre = 4; ton('donner'); wackeln(0.6); wetter.blitz = 1; kamera.fahrt = [48, 13, 37, 46];
}
function netzTick(dt) {
  var s = netzSturm, w; if (!s) { return; } s.t += dt; if (Math.random() < dt * 3 && s.t < 1.6) { wetter.blitz = 0.8; } s.aus.forEach(function (i) { if (Math.random() < dt * 14) { funken(MASTEN[i][0] + 0.5, 15.5, MASTEN[i][1] + 0.5, '#FF6B4A', 2, 1.6); } }); if (s.t < 4) { return; }
  netzSturm = null; kamera.fahrt = null; w = s.allein;
  if (w) { rede([['blip', 'traurig', 'Blip! ' + (s.aus.length > 1 ? 'Die Masten ' + (s.aus[0] + 1) + ' und ' + (s.aus[1] + 1) + ' sind ausgefallen.' : 'Mast ' + (s.aus[0] + 1) + ' ist ausgefallen.') + ' Und jetzt hört ' + (w.length > 1 ? 'ein Teil der Masten' : 'Mast ' + (w[0] + 1)) + ' die anderen nicht mehr!'], ['zwick', '', gross() ? 'Jeder Mast braucht drei Kabel. Verbinde nicht nur Nachbarn, sondern auch quer!' : 'Jeder Mast braucht mindestens zwei Kabel. Leg sie doch einmal rundherum!']], function () { var n = netz(); n.fehl = (n.fehl || 0) + 1; if (n.fehl > 2) { frage('blip', 'froh', 'Soll ich dir mit einem Kabel helfen?', [['Ja, bitte!', netzHilfe, 'funkturm'], ['Ich probiere es weiter', function () { }, 'hand']]); } }); return; }
  netz().fertig = 1; ton('fest'); konfetti(); rede([['blip', 'strahlt', 'Blip! ' + (s.aus.length > 1 ? 'Zwei Masten sind ausgefallen' : 'Ein Mast ist ausgefallen') + ' und alle anderen reden einfach weiter!'], ['quibu', 'staunt', 'Kein Chef und trotzdem funktioniert es!']], naechster);
}
/* Nach drei Fehlversuchen hängt Blip auf Wunsch ein Kabel um, immer hin zu der Lösung, die dem Netz am ähnlichsten ist. So bleibt niemand stecken */
var netzLoesung = {};
function netzHilfe() {
  var n = netz(), a = nachStufe(NETZAUS), zahl = a > 1 ? 9 : 6, alle = [], i, j, m, l, best = null, meiste = -1, weg, dazu; function drin(liste, k) { return liste.some(function (q) { return q[0] === k[0] && q[1] === k[1]; }); }
  for (i = 0; i < 6; i++) { for (j = i + 1; j < 6; j++) { alle.push([i, j]); } } if (!netzLoesung[a]) { netzLoesung[a] = []; for (m = 0; m < 32768; m++) { l = alle.filter(function (k, b) { return m >> b & 1; }); if (l.length === zahl && !netzSchwach(l, a)) { netzLoesung[a].push(l); } } }
  netzLoesung[a].forEach(function (s) { var g = s.filter(function (k) { return drin(n.kabel, k); }).length; if (g > meiste) { meiste = g; best = s; } }); weg = n.kabel.length >= nachStufe(NETZMAX) ? n.kabel.filter(function (k) { return !drin(best, k); })[0] : null; dazu = best.filter(function (k) { return !drin(n.kabel, k); })[0]; if (!dazu) { return; }
  if (weg) { n.kabel.splice(n.kabel.indexOf(weg), 1); } n.kabel.push(dazu); n.wahl = -1; hudStand.stand = null; ton('fund'); dazu.forEach(function (k) { funken(MASTEN[k][0] + 0.5, 16, MASTEN[k][1] + 0.5, '#7CE3F0', 10, 2); });
  rede([['blip', 'froh', 'Blip! Mast ' + (dazu[0] + 1) + ' und Mast ' + (dazu[1] + 1) + ' sind jetzt verbunden.' + (weg ? ' Dafür habe ich das Kabel zwischen Mast ' + (weg[0] + 1) + ' und Mast ' + (weg[1] + 1) + ' weggenommen.' : '')], ['zwick', '', 'Lass den Sturm noch einmal kommen!']]);
}
function netzMalen() {
  var n = D().netz, s = netzSturm, t; if (!n) { return; } tl.so = 1; tl.hi = 15; tl.la = 15;
  n.kabel.forEach(function (k, j) { var a = mastKopf(k[0]), b = mastKopf(k[1]), tot = s && (s.aus.indexOf(k[0]) >= 0 || s.aus.indexOf(k[1]) >= 0), h; leitungMalen(a, b, tot ? '#6B4A5A' : '#7CE3F0', 0.8); if (tot) { return; } for (t = 0; t < 2; t++) { h = (zeit * 0.45 + j * 0.37 + t * 0.5) % 1; figurSetzen(mitte(a[0], b[0], h), mitte(a[1], b[1], h), mitte(a[2], b[2], h), 0, 1); kiste(-1.6, -1.6, -1.6, 1.6, 1.6, 1.6, '#FFF7DC'); } });
  if (n.wahl >= 0 && jetzt() && jetzt().netzspiel) { leitungMalen(mastKopf(n.wahl), [ich.px, ich.py + 1, ich.pz], '#FFC93C', 0.7); } if (s) { s.aus.forEach(function (i) { var o = mastKopf(i); figurSetzen(o[0], o[1], o[2], zeit * 3, 1); kiste(-5, -5, -5, 5, 5, 5, Math.sin(zeit * 20) > 0 ? '#D9412F' : '#7E1F12'); }); }
}

/* ---------- Kapitel 22: Zwölf geheime Wörter ---------- */
var GEHEIMWORT = [['apfel', 'Apfel'], ['boot', 'Boot'], ['krone', 'Krone'], ['kaktus', 'Kaktus'], ['fisch', 'Fisch'], ['mond', 'Mond'], ['brot', 'Brot'], ['drachen', 'Drachen'], ['ball', 'Ball'], ['schnecke', 'Schnecke'], ['uhr', 'Uhr'], ['herz', 'Herz']];
function woerter() { var d = D(); return d.woerter || (d.woerter = { folge: mischen([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), da: 0 }); }
function wortZahl() { return gross() ? 12 : 6; }
function wortHoehe(i) { var p = WORTPLATZ[i], y; for (y = 9; y < 20; y++) { if (hol(p[0], y, p[1]) === B.wortstein) { return y; } } return boden(p[0], p[1]); }
function wortsteineLegen() { var w = woerter(), i, p, y; for (i = 0; i < wortZahl(); i++) { p = WORTPLATZ[i]; if (i < w.da) { continue; } y = wortHoehe(i); if (hol(p[0], y, p[1]) !== B.wortstein) { setze(p[0], y, p[1], B.wortstein); } } }
function wortZeigen(x, z) {
  var w = woerter(), i = -1, s = jetzt(), g; WORTPLATZ.forEach(function (p, j) { if (p[0] === x && p[1] === z) { i = j; } }); if (i < 0) { return; } if (!(s && s.wortspiel)) { melde('Darauf steht ein Wort. Es ist geheim!', 'zettel'); return; }
  g = GEHEIMWORT[w.folge[i]]; if (i !== w.da) { ton('nein'); melde('Das ist Wort ' + (i + 1) + '. Erst fehlt noch Wort ' + (w.da + 1) + '. Die Reihenfolge zählt!', 'zettel'); return; }
  setze(x, wortHoehe(i), z, 0); w.da++; ton('nimm'); funken(x + 0.5, ich.y + 0.6, z + 0.5, '#FFE27A', 9, 1.8); melde('Wort ' + (i + 1) + ': ' + g[1], g[0]); hudStand.stand = null;
}
/* Verstecke [Name, Bild, was damit passiert]. Fehlt das dritte, ist es sicher */
var VERSTECK4 = {
  anzug: ['In der Tasche vom Raumanzug', 'anzug', 'wasch'], foto: ['Als Foto auf dem Handy', 'handy', 'virus'], metall: ['Auf einer Metallplatte im Geheimfach', 'metallplatte'], tresor: ['Auf Papier in Omas Tresor', 'tresorzuhause'], tuer: ['Auf einem Zettel an der Tür', 'tuer', 'besuch'], kissen: ['Auf Papier unter dem Kopfkissen', 'zettel', 'feuer']
};
var MISSGESCHICK = {
  wasch: ['waschmaschine', 'Waschtag! Quibus Raumanzug kommt in die Maschine.', 'Der Zettel aus der Tasche ist nur noch Matsch.'], virus: ['virus', 'Ein Virus schleicht sich auf Quibus Handy.', 'Ein Dieb hat jetzt das Foto mit allen Wörtern!', 1],
  feuer: ['feuer', 'Oh nein! In Quibus Kapsel brennt es. Zum Glück ist niemand verletzt.', 'Das Papier unter dem Kissen ist verbrannt. Metall hält so etwas aus.'], besuch: ['hut', 'Klunker kommt zu Besuch und schaut sich ganz genau um.', 'Er hat den Zettel an der Tür gelesen und abgeschrieben!', 1]
};
function versteckZeigen(danach) {
  var l = mischen(Object.keys(VERSTECK4)), an = [], inhalt = el('div'), ereignis, i, dieb, uebrig, phase = 0;
  function male() {
    var e, trifft; leer(inhalt);
    if (!phase) {
      inhalt.appendChild(kopfzeile('quibu', 'froh', 'Zwei Abschriften mache ich. Such zwei Verstecke aus, die ein ganzes Jahr lang halten!')); inhalt.appendChild(el('div.w-sorten.w-drei', {}, l.map(function (v) { var o = an.indexOf(v) >= 0; return el('button.w-sorte' + (o ? '.w-an' : ''), { type: 'button', 'aria-pressed': String(o), klick: function () { ton('tipp'); if (o) { an.splice(an.indexOf(v), 1); } else { if (an.length > 1) { an.shift(); } an.push(v); } male(); } }, [bildEl(VERSTECK4[v][1], '.w-gross'), el('b', {}, VERSTECK4[v][0])]); }))); e = knopf('Verstecken!', function () { phase = 1; i = 0; dieb = false; uebrig = an.slice(); ereignis = mischen(['wasch', 'virus', 'feuer', 'besuch']); male(); }, 'haupt'); e.disabled = an.length < 2; inhalt.appendChild(e); return;
    }
    if (phase === 1) {
      e = MISSGESCHICK[ereignis[i]]; trifft = uebrig.filter(function (v) { return VERSTECK4[v][2] === ereignis[i]; })[0]; if (trifft) { uebrig.splice(uebrig.indexOf(trifft), 1); if (e[3]) { dieb = true; } ton('nein'); } else { ton('ja'); }
      inhalt.appendChild(kopfzeile('quibu', trifft ? 'traurig' : 'froh', trifft ? e[2] : 'Puh! Davon ist keine Abschrift betroffen.')); inhalt.appendChild(el('div.w-lernkarte', {}, [bildEl(e[0], '.w-riesig'), el('p', {}, e[1])])); inhalt.appendChild(knopf('Weiter', function () { i++; if (i > 3) { phase = 2; } male(); }, 'haupt')); return;
    }
    e = !dieb && uebrig.length; ton(e ? 'fest' : 'nein'); inhalt.appendChild(kopfzeile('quibu', e ? 'strahlt' : 'traurig', dieb ? 'Ein Dieb kennt meine Wörter und hat alles genommen. Zurückholen kann das niemand.' : uebrig.length ? 'Ein Jahr ist vorbei und meine Wörter sind noch da!' : 'Beide Abschriften sind weg. Jetzt kommt keiner mehr an das Sternengeld.'));
    inhalt.appendChild(el('p.w-brief', {}, e ? (uebrig.length > 1 ? 'Beide Verstecke haben gehalten: sicher vor Feuer, Wasser und neugierigen Augen.' : 'Gut, dass es zwei waren! Eine Abschrift hat überlebt.') : 'Überleg noch einmal: Wo kommt kein Wasser, kein Feuer und kein Fremder hin?')); inhalt.appendChild(knopf(e ? 'Geschafft!' : 'Andere Verstecke suchen', function () { if (e) { fensterZu(true); danach(); return; } phase = 0; an = []; male(); }, 'haupt'));
  }
  male(); fenster('Quibus Verstecke', [inhalt], { fest: 1, breit: 1 });
}
/* Nachrichten: [Absender, Bild, Text, darf Quibu antworten?, Lob, Hinweis, nur ab 10] */
var FUNKSPRUCH = [
  ['Sternengeld-Hilfe', 'handy', 'Achtung! Dein Sternengeld ist in Gefahr. Schick uns sofort deine geheimen Wörter, dann retten wir es!', 0, 'Richtig! Kein echter Helfer fragt nach den geheimen Wörtern. Niemals. Und wer dir Angst macht, will meistens, dass du nicht nachdenkst.', 'Halt! Wer die Wörter kennt, kann alles nehmen. Die gibt man niemals weiter.'],
  ['Mila', 'sprechblase', 'Ich möchte dir 3 Sterntaler schicken. Wie lautet deine Adresse?', 1, 'Genau. Die Adresse ist wie ein Briefkasten: Wer sie kennt, kann etwas hineinwerfen, aber nichts herausnehmen.', 'Die Adresse darf Mila ruhig wissen. Damit kann sie nur etwas schicken, nichts wegnehmen. Geheim sind die Wörter.'],
  ['Glücksrad', 'stern', 'Du hast 100 Sterntaler gewonnen! Gib nur kurz deine geheimen Wörter ein, dann kommt der Gewinn.', 0, 'Gut aufgepasst! Um etwas zu bekommen, braucht niemand deinen Schlüssel.', 'Vorsicht, eine Falle! Um dir etwas zu schicken, braucht niemand deine geheimen Wörter.'],
  ['Klunker', 'hut', 'Schick mir 5 Sterntaler, dann schicke ich dir morgen 10 zurück. Ehrenwort!', 0, 'Richtig. Wer so etwas verspricht, schickt nie etwas zurück. Solche Nachrichten gibt es in echt jeden Tag.', 'Und wenn morgen nichts kommt? Zurückholen kann das Geld niemand.', 1],
  ['Blip', 'blip', 'Blip! Ich frage mich, ob du deine zweite Abschrift schon geprüft hast. Verrate mir aber nicht, wo sie liegt!', 1, 'Stimmt. Blip fragt nicht nach den Wörtern und nicht nach dem Versteck. Ein guter Freund erinnert dich nur.', 'Diese Nachricht ist harmlos. Blip will gar nichts Geheimes wissen.', 1]
];
function funkspruchZeigen(danach) {
  var l = FUNKSPRUCH.filter(function (f) { return gross() || !f[6]; }), i = 0, inhalt = el('div'), sagt = '', gut = false;
  function male() {
    var f = l[i]; leer(inhalt); inhalt.appendChild(kopfzeile('quibu', gut ? 'strahlt' : sagt ? 'staunt' : 'denkt', sagt || (i ? 'Und diese hier? Soll ich antworten?' : 'Ich bekomme so viele Nachrichten. Soll ich darauf antworten?'))); inhalt.appendChild(el('div.w-brief.w-funk', {}, [bildEl(f[1], '.w-gross'), el('div', {}, [el('b', {}, 'Von: ' + f[0]), el('p', {}, f[2])])]));
    if (gut) { inhalt.appendChild(knopf(i < l.length - 1 ? 'Nächste Nachricht' : 'Fertig!', function () { if (i === l.length - 1) { fensterZu(true); danach(); return; } i++; gut = false; sagt = ''; male(); }, 'haupt')); return; }
    inhalt.appendChild(el('div.w-antworten.w-wahl', {}, [['Ja, antworte ruhig', 1], ['Nein, löschen!', 0]].map(function (a) { return knopf(a[0], function () { gut = a[1] === f[3]; ton(gut ? 'ja' : 'nein'); sagt = gut ? f[4] : f[5]; male(); }, 'hell'); })));
  }
  male(); fenster('Nachrichten für Quibu', [inhalt], { fest: 1 });
}

/* ---------- Kapitel 23: Fracht laden ----------
   Pakete als [Plätze, Trinkgeld]. ziel: 'voll', eine Zahl oder leer für das Beste, was geht */
var FRACHT = {
  k: { platz: 6, runden: [{ pakete: [[3, 0], [2, 0], [2, 0], [1, 0], [3, 0]], ziel: 'voll', sagt: 'Auf jedem Paket steht, wie viele Plätze es braucht. Tippe Pakete an, bis die Rakete genau voll ist!' }, { pakete: [[3, 2], [2, 4], [2, 3], [1, 3], [1, 1], [3, 3]], ziel: 10, sagt: 'Jetzt liegt auf jedem Paket ein Trinkgeld. Schaffst du zusammen mindestens zehn Sterntaler?' }] },
  g: { platz: 8, runden: [{ pakete: [[4, 8], [3, 9], [2, 8], [2, 3], [1, 2], [3, 4]], sagt: 'Auf jedem Paket liegt ein Trinkgeld. Pack die Rakete so, dass am meisten zusammenkommt!' }, { pakete: [[5, 11], [3, 6], [3, 10], [2, 7], [2, 5], [1, 1], [4, 9]], sagt: 'Der Andrang wird größer. Wieder gilt: So viel Trinkgeld wie möglich!' }] }
};
var FRACHTKISTEN = [[21, 57.6], [23.4, 57.6], [25.8, 57.6], [28.2, 57.6], [22, 60.2], [24.6, 60.2], [27.2, 60.2]], KISTENFARBE = ['#D9A05B', '#5BB3D0', '#E88BB4', '#8CC47A', '#C9B8F0', '#F2B705', '#E2573F'], fracht = null;
function frachtStart(r) {
  var f = nachStufe(FRACHT), q = f.runden[r]; fracht = { runde: r, platz: f.platz, ziel: q.ziel, flug: 0, kisten: q.pakete.map(function (p, i) { var s = 0.55 + p[0] * 0.23, k = { px: FRACHTKISTEN[i][0], py: 12, pz: FRACHTKISTEN[i][1], x0: FRACHTKISTEN[i][0], z0: FRACHTKISTEN[i][1], h: s + 0.3, r: s / 2 + 0.1, s: s, g: p[0], t: p[1], drin: 0, f: KISTENFARBE[i], nr: i }; k.tun3 = kisteTippen; return k; }) }; dinge3d = fracht.kisten.slice(); anzeige4 = '';
}
function frachtSumme(w) { return fracht.kisten.reduce(function (s, k) { return s + (k.drin ? k[w] : 0); }, 0); }
/* Das meiste Trinkgeld, das in die Rakete passt */
function frachtBestes() { var l = fracht.kisten, m, i, g, t, best = 0; for (m = 0; m < 1 << l.length; m++) { g = t = 0; for (i = 0; i < l.length; i++) { if (m & 1 << i) { g += l[i].g; t += l[i].t; } } if (g <= fracht.platz && t > best) { best = t; } } return best; }
function kisteTippen(k) { if (!fracht || fracht.flug) { return; } geheZu(Math.floor(k.px), 12, Math.floor(k.pz), 3, function () { kisteLegen(k); }); }
function kisteLegen(k) {
  if (!fracht || fracht.flug) { return; } if (k.drin) { k.drin = 0; k.px = k.x0; k.pz = k.z0; ton('holz'); if (dinge3d.indexOf(k) < 0) { dinge3d.push(k); } return; }
  if (frachtSumme('g') + k.g > fracht.platz) { ton('nein'); melde('Das passt nicht mehr hinein. Tippe oben auf ein Paket, dann kommt es wieder heraus.', 'paket'); return; } k.drin = 1; k.weg = 0; ton('nimm'); dinge3d.splice(dinge3d.indexOf(k), 1);
}
function frachtStarten() {
  var f = fracht, g = frachtSumme('g'), t = frachtSumme('t'), b = frachtBestes(); if (!f || f.flug || !g) { return; }
  if (f.ziel === 'voll' && g < f.platz) { ton('nein'); rede([['noa', 'denkt', 'Da ist noch Platz! ' + (f.platz - g === 1 ? 'Ein Platz ist' : zahlwort(f.platz - g).charAt(0).toUpperCase() + zahlwort(f.platz - g).slice(1) + ' Plätze sind') + ' frei. Tausch ruhig ein paar Pakete aus.']], frachtFehl); return; }
  if (typeof f.ziel === 'number' && t < f.ziel) { ton('nein'); rede([['noa', 'denkt', 'Das sind erst ' + zahlwort(t) + ' Sterntaler Trinkgeld. Kleine Pakete mit viel Trinkgeld lohnen sich besonders!']], frachtFehl); return; }
  if (f.ziel === undefined && t < b) { ton('nein'); rede([['noa', 'denkt', 'Mit ' + zahlwort(t) + ' Sterntalern fliegt sie los. Aber es geht noch mehr!', 'Schau nicht nur auf das Trinkgeld. Wichtig ist, wie viel Trinkgeld es je Platz gibt.']], frachtFehl); return; }
  f.flug = 0.01; ton('faellt'); ton('meer'); wackeln(0.4); kamera.fahrt = [26, 15, 54, 30];
}
/* Nach drei Fehlversuchen tauscht Noa auf Wunsch ein Paket aus */
var KISTENNAME = ['braune', 'blaue', 'rosa', 'grüne', 'lila', 'gelbe', 'rote'];
function frachtFehl() { if (!fracht) { return; } fracht.fehl = (fracht.fehl || 0) + 1; if (fracht.fehl > 2) { frage('noa', 'froh', 'Soll ich dir mit einem Paket helfen?', [['Ja, bitte!', frachtHilfe, 'paket'], ['Ich probiere es weiter', function () { }, 'hand']]); } }
function frachtHilfe() {
  var f = fracht, l = f.kisten, b = frachtBestes(), m, i, g, t, n, best = 0, meiste = -99, raus, rein; for (m = 1; m < 1 << l.length; m++) { g = t = n = 0; for (i = 0; i < l.length; i++) { if (m & 1 << i) { g += l[i].g; t += l[i].t; n += l[i].drin ? 1 : 0; } else if (l[i].drin) { n--; } } if (g > f.platz || (f.ziel === 'voll' ? g < f.platz : t < (f.ziel || b))) { continue; } if (n > meiste) { meiste = n; best = m; } }
  raus = l.filter(function (k, j) { return k.drin && !(best & 1 << j); })[0]; if (raus) { kisteLegen(raus); } rein = l.filter(function (k, j) { return !k.drin && best & 1 << j && frachtSumme('g') + k.g <= f.platz; })[0]; if (rein) { kisteLegen(rein); }
  rede([['noa', 'froh', (raus ? 'Das ' + KISTENNAME[raus.nr] + ' Paket nehme ich wieder heraus.' : '') + (raus && rein ? ' ' : '') + (rein ? 'Das ' + KISTENNAME[rein.nr] + ' Paket kommt hinein.' : '')], ['zwick', '', 'Ob es jetzt passt?']]);
}
function frachtTick(dt) {
  var f = fracht, nah, hoch; if (!f) { anzeigeZeigen(''); return; } f.kisten.forEach(function (k) { if (k.drin && k.weg < 1) { k.weg = Math.min(1, k.weg + dt * 1.6); k.px = mitte(k.x0, FRACHTPLATZ[0] + 0.5, k.weg); k.pz = mitte(k.z0, FRACHTPLATZ[1] + 0.5, k.weg); } });
  if (f.flug) { f.flug += dt; if (f.flug > 3.4) { kamera.fahrt = null; frachtFertig(); } return; }
  /* An der Rampe bleibt der Blick stehen, damit die Anzeige oben keine Pakete verdeckt */
  nah = abstand(25, 58) < 7; hoch = bild.clientWidth < bild.clientHeight * 0.8; if (nah !== !!f.blick) { f.blick = nah; kamera.fahrt = nah ? hoch ? [24.6, 12.5, 57.4, 38] : [25, 12.5, bild.clientHeight < 480 ? 57.2 : 56, bild.clientHeight < 480 ? 24 : 22] : null; }
  anzeigeZeigen(f.runde + '|' + f.kisten.map(function (k) { return k.drin; }).join(''), function (e) {
    var g = frachtSumme('g'), t = frachtSumme('t'); e.appendChild(el('div.w-frachtraum', { role: 'group', 'aria-label': 'Frachtraum: ' + g + ' von ' + f.platz + ' Plätzen belegt' }, f.kisten.filter(function (k) { return k.drin; }).map(function (k) { return el('button.w-frachtstueck', { type: 'button', style: 'flex:' + k.g + ';background:' + k.f, 'aria-label': 'Paket mit ' + k.g + ' Plätzen wieder herausnehmen', klick: function () { kisteLegen(k); } }, String(k.g)); }).concat(g < f.platz ? [el('span.w-frachtfrei', { style: 'flex:' + (f.platz - g) }, String(f.platz - g) + ' frei')] : [])));
    e.appendChild(el('div.w-frachtzeile', {}, [f.ziel === 'voll' ? el('b', {}, g + ' von ' + f.platz + ' Plätzen') : el('span', {}, [bildEl('sterngeld'), el('b', {}, 'Trinkgeld: ' + t)]), knopf('Rakete starten', frachtStarten, 'haupt', 'rakete')]));
  });
}
function frachtFertig() {
  var r = fracht.runde, n = nachStufe(FRACHT).runden.length; fracht = null; dinge3d = []; anzeigeZeigen(''); if (r + 1 < n) { rede([['noa', 'strahlt', 'Voll beladen und los! Und schon steht die nächste Rakete da.'], ['noa', 'froh', nachStufe(FRACHT).runden[r + 1].sagt]], function () { D().frachtrunde = r + 1; frachtStart(r + 1); }); return; }
  rede([['blip', 'strahlt', 'Blip! Perfekt gepackt. Alle Zahlungen sind unterwegs zu den Masten.', 'Bei Bitcoin heißt so eine Ladung Block. Auch da kommt etwa alle zehn Minuten einer dazu.'], ['noa', 'froh', 'Die anderen Pakete warten einfach auf die nächste Rakete.']], naechster);
}
/* Wer verschickt etwas? wahl: Nummer der Reihe auf der Anzeigetafel, die gut passt */
var FRACHTTAFEL = [['Nächste Rakete', 9], ['In etwa einer Stunde', 4], ['Irgendwann heute Nacht', 1]];
var ABSENDER = [
  { wer: 'noa', text: 'Mein Rollstuhl hat einen Platten. Die Werkstatt schließt gleich und will vorher ihr Geld sehen!', wahl: 0, gut: 'Genau. Hier lohnt sich das hohe Trinkgeld. Die Räder rollen wieder, bevor die Werkstatt schließt.', nein: 'So lange kann ich nicht warten. Die Werkstatt schließt gleich!' },
  { wer: 'ben', text: 'Oma hat nächste Woche Geburtstag. Ich schicke ihr fünf Sterntaler.', wahl: 2, gut: 'Stimmt, bis nächste Woche ist noch viel Zeit. Da spare ich mir das hohe Trinkgeld.', nein: 'Das ist mir zu teuer. Omas Geburtstag ist doch erst nächste Woche!' },
  { wer: 'mila', text: 'Ich kaufe Tariks alten Mondroller. Er bringt ihn mir in ungefähr einer Stunde vorbei.', wahl: 1, gut: 'Passt genau. In einer Stunde ist das Geld da und mein Roller auch.', nein: ['Das ist schneller als nötig. Der Roller kommt ja erst in einer Stunde.', 0, 'Zu langsam! Dann steht Tarik schon mit dem Roller da und mein Geld fehlt noch.'], g: 1 }
];
/* Auf wie viele Raketen soll man warten? */
var WARTEN = [
  { wer: 'lin', bild: 'eis', text: 'Ein Mondeis für einen Sterntaler, bitte! Das Geld ist schon unterwegs. Wann gibst du mir das Eis?', wahl: 0, gut: 'Danke! Bei einem Eis kannst du nicht viel verlieren. Und schmelzen soll es ja auch nicht.', nein: 'Bis dahin ist mein Eis geschmolzen! Es geht doch nur um einen Sterntaler.' },
  { wer: 'klunker', bild: 'rakete', text: 'Ich kaufe das Raumschiff da! 5.000 Sterntaler sind schon unterwegs. Wann bekomme ich den Schlüssel?', wahl: 2, gut: 'Na gut, dann warte ich. Nach sechs Raketen steht die Zahlung ganz fest in allen Listen.', nein: 'So früh schon? Ha! Und wenn das Geld gar nicht ankommt? Bei so viel Geld würde ich ja länger warten.' }
];
function fallRunde(titel, l, antworten, danach) { /* Fälle mit je drei Antworten */
  var i = 0, inhalt = el('div'), sagt = '', gut = false;
  function male() {
    var f = l[i]; leer(inhalt); inhalt.appendChild(kopfzeile(f.wer, gut ? 'strahlt' : sagt ? 'denkt' : 'froh', sagt || f.text)); if (sagt && !gut) { inhalt.appendChild(el('p.w-leise', {}, f.text)); }
    if (gut) { inhalt.appendChild(knopf(i < l.length - 1 ? 'Der Nächste, bitte!' : 'Fertig!', function () { if (i === l.length - 1) { fensterZu(true); danach(); return; } i++; gut = false; sagt = ''; male(); }, 'haupt')); return; }
    inhalt.appendChild(el('div.w-tafelreihen', {}, antworten.map(function (a, n) { return el('button.w-tafelreihe', { type: 'button', klick: function () { gut = n === f.wahl; ton(gut ? 'ja' : 'nein'); sagt = gut ? f.gut : typeof f.nein === 'string' ? f.nein : f.nein[n]; male(); } }, [el('b', {}, a[0]), a[1] === undefined ? null : el('span.w-preis', {}, [bildEl('sterngeld'), el('b', {}, String(a[1]))])]); })));
  }
  male(); fenster(titel, [inhalt], { fest: 1 });
}
function absenderZeigen(danach) { fallRunde('Wer hat es eilig?', ABSENDER.filter(function (a) { return gross() || !a.g; }), FRACHTTAFEL, danach); }
function wartenZeigen(danach) { fallRunde('Wie lange warten?', WARTEN, [['Sofort'], ['Nach einer Rakete'], ['Nach sechs Raketen']], danach); }

/* ---------- Kapitel 24: Zahlen suchen ----------
   ziel: Die Zahl muss kleiner sein. robos: so viele suchen mit */
var SUCHE = { k: [{ ziel: 25, lohn: 8, robos: 0 }, { ziel: 12, lohn: 4, robos: 3 }], g: [{ ziel: 20, lohn: 8, robos: 0 }, { ziel: 8, lohn: 4, robos: 3 }, { ziel: 8, lohn: 2, robos: 3 }] }, suche = null, ROBOPLATZ = [[78, 17, 0], [82, 19, 1], [80, 21, 2]];
var ROBONAME = ['Orange', 'Blau', 'Lila'], ROBOFARBE = ['#ED7807', '#5BB3D0', '#8B6FC0'];
function sucheStart(r) { var q = nachStufe(SUCHE)[r]; suche = { runde: r, ziel: q.ziel, lohn: q.lohn, versuche: 0, verloren: 0, pause: 1.5, robos: q.robos ? ROBOPLATZ.map(function (p, i) { return { px: p[0] + 0.5, py: 13, pz: p[1] + 0.5, dreh: 0.6 * (i - 1), zielDreh: 0, lauf: 0, takt: 0, hackt: 1, farbe: ROBOFARBE[i], t: 1 + i * 0.6 }; }) : [] }; }
function zahlSuchen(x, z) {
  var s = jetzt(); if (!(s && s.suchspiel) && !spiel.frei && !D().urkunde4) { melde('In diesem Stein klackert etwas. Quibu weiß bestimmt mehr.', 'kristall'); return; } schauZu(ich, x + 0.5, z + 0.5); ich.hand = 'hacke';
  arbeite('hackt', 0.4, function () {
    var q = suche, n = 1 + Math.floor(Math.random() * 100), y = 13; if (q && q.fertig) { return; } /* schon gefunden: Wer weiterhämmert, darf nicht zweimal gewinnen */ ton('stein'); funken(x + 0.5, y + 0.9, z + 0.5, '#B79CF2', 5, 1.6); if (!q) { zahlZeigen(x + 0.5, y + 1.6, z + 0.5, String(n), n < 5 ? 'w-heil' : 'w-hieb'); if (n < 5 && D().zahltag !== spiel.tag) { D().zahltag = spiel.tag; nimmAuf('stern', 2); plus('stern', 2); ton('fest'); melde('Eine Zahl unter 5! Das gibt heute zwei Sterntaler.', 'stern'); } return; }
    q.versuche++; if (q.versuche > Math.ceil(170 / q.ziel)) { n = 1 + Math.floor(Math.random() * (q.ziel - 1)); } /* Pech soll nicht ewig dauern */ zahlZeigen(x + 0.5, y + 1.6, z + 0.5, String(n), n < q.ziel ? 'w-heil' : 'w-hieb'); if (n < q.ziel) { zahlGefunden(n); }
  }, function () { ich.hand = ''; });
}
function sucheTick(dt) {
  var q = suche; if (!q || spielSteht() || q.fertig) { return; } if (q.pause > 0) { q.pause -= dt; return; }
  q.robos.forEach(function (r, i) { if (q.pause > 0) { return; } r.t -= dt; if (r.t > 0) { return; } r.t = 1.7 + Math.random() * 1.1; var n = 1 + Math.floor(Math.random() * 100); if (n < q.ziel && (q.verloren > 1 || q.versuche < 2)) { n += q.ziel; } zahlZeigen(r.px, 14.4, r.pz, String(n), n < q.ziel ? 'w-aua' : 'w-xp'); if (n < q.ziel) { q.verloren++; q.pause = 2.6; q.versuche = Math.floor(q.versuche / 2); ton('nein'); melde('Roboter ' + ROBONAME[i] + ' war schneller. Alle prüfen nach: ' + n + ' ist kleiner als ' + q.ziel + '. Stimmt! Weiter geht es.', 'suchrobo'); } });
}
function zahlGefunden(n) {
  var q = suche, r = q.runde, l = nachStufe(SUCHE); q.fertig = 1; ton('fest'); konfetti(); nimmAuf('stern', q.lohn); plus('stern', q.lohn); geld.basis += q.lohn;
  warte(900, function () {
    suche = null; if (r === 0) { rede([['quibu', 'strahlt', 'Gefunden! ' + n + ' ist kleiner als ' + q.ziel + '. Suchen dauert lange, nachprüfen geht sofort.', 'Bei Bitcoin heißt diese Suche Mining. Dort probieren Computer viele Trillionen Zahlen in der Sekunde aus.'], ['quibu', 'froh', 'Zur Belohnung gibt es ' + zahlwort(q.lohn) + ' neue Sterntaler. Nur so kommt überhaupt neues Sternengeld dazu.'], ['quibu', 'zeigt', 'Jetzt suchen meine drei Roboter auch mit. Damit es nicht schneller geht, wird das Rätsel schwerer. Die Zahl muss jetzt kleiner als ' + l[1].ziel + ' sein!']], function () { D().suchrunde = 1; sucheStart(1); }); return; }
    if (r + 1 < l.length) { rede([['quibu', 'strahlt', 'Schneller als drei Roboter! Dafür gab es nur noch ' + zahlwort(q.lohn) + ' Sterntaler.'], ['quibu', 'denkt', 'Denn die Belohnung halbiert sich mit der Zeit. Beim nächsten Mal sind es noch ' + zahlwort(l[r + 1].lohn) + '.', 'Bei Bitcoin waren es am Anfang 50 Stück für jeden Block. Etwa alle vier Jahre halbiert sich das. Seit 2024 sind es 3,125.']], function () { D().suchrunde = r + 1; sucheStart(r + 1); }); return; }
    rede([['quibu', 'strahlt', gross() ? 'Schon wieder du! Und es gab nur noch ' + zahlwort(q.lohn) + ' Sterntaler.' : 'Schneller als drei Roboter! Diesmal gab es nur noch ' + zahlwort(q.lohn) + ' Sterntaler.'], ['quibu', 'denkt', 'Die Belohnung wird mit der Zeit immer kleiner. Irgendwann kommt gar kein neues Sternengeld mehr dazu.', 'Bei Bitcoin ist bei 21 Millionen Schluss. Wer mehr machen will, den lehnen die anderen Computer ab.']], naechster);
  });
}
var STANDORT4 = [
  ['Neben die Stadt', 'haus', 'In der Stadt flackern die Lampen, denn die Roboter nehmen den Leuten Strom weg. Das gibt Ärger.'], ['Neben das alte Kohlekraftwerk', 'kraftwerk', 'Strom gibt es hier genug. Aber aus dem Schornstein kommt noch mehr Rauch. Die Luft wird schlecht.'], ['Neben die Windräder', 'windrad', 'Nachts weht viel Wind, aber alle schlafen. Den übrigen Strom nehmen jetzt die Roboter. Weht kein Wind, stehen sie still.']
];
function standortZeigen(danach) {
  var inhalt = el('div'), an = -1, da = {};
  function male() {
    leer(inhalt); inhalt.appendChild(kopfzeile('quibu', an < 0 ? 'denkt' : an === 2 ? 'froh' : 'staunt', an < 0 ? 'Meine Roboter brauchen viel Strom. Wo soll ich sie hinstellen? Probier alle drei Plätze aus!' : STANDORT4[an][2])); inhalt.appendChild(el('div.w-sorten', {}, STANDORT4.map(function (s, i) { return el('button.w-sorte' + (an === i ? '.w-an' : ''), { type: 'button', 'aria-pressed': String(an === i), klick: function () { ton('tipp'); an = i; da[i] = 1; male(); } }, [bildEl(s[1], '.w-gross'), el('b', {}, s[0])]); })));
    var b = knopf('Hier bleiben sie', function () { fensterZu(true); D().robos = an; rede([['quibu', an === 2 ? 'strahlt' : 'denkt', an === 2 ? 'Gute Idee! Ganz ohne Nachteil ist es trotzdem nicht. Ohne Wind verdienen sie nichts.' : 'Na gut, erst einmal. Aber auf Dauer suche ich lieber einen besseren Platz.']], danach); }, 'haupt'); b.disabled = Object.keys(da).length < 3; inhalt.appendChild(b);
  }
  male(); fenster('Wohin mit den Robotern?', [inhalt], { fest: 1, breit: 1 });
}

/* ---------- Kapitel 25: Blitzröhren ----------
   kap: zu jeder Röhre aus ROEHREN [so viel passt vom ersten Knoten aus, so viel vom zweiten]. Die Zahlen sind so gesucht, dass man sich nie festfahren kann */
var BLITZ4 = {
  k: { kap: [[1, 8], [9, 0], [6, 0], [4, 2], [8, 0], [0, 8], [0, 4], [0, 4]], kauf: [['limo', 'eine Limo', 2], ['eis', 'ein Eis', 3], ['ball', 'einen Ball', 2]] },
  g: { kap: [[13, 1], [0, 14], [9, 0], [7, 2], [12, 0], [0, 12], [7, 0], [3, 4]], kauf: [['limo', 'eine Kiste Limo', 3], ['eis', 'fünf Eis', 5], ['ball', 'einen Ball', 4]] }
}, blitzlauf = null, roehrenKarte = null;
function roehrenBauen() { roehrenKarte = {}; ROEHREN.forEach(function (r, i) { roehrenFelder(r).forEach(function (f) { roehrenKarte[f[0] + f[1] * W] = i; }); }); }
function knotenBei(x, z) { var i, k; for (i = 0; i < 6; i++) { k = KNOTEN[i]; if (Math.sqrt((x - k[1]) * (x - k[1]) + (z - k[2]) * (z - k[2])) <= k[3]) { return i; } } return -1; }
function passt(r, von) { return blitzlauf.kap[r][ROEHREN[r][0] === von ? 0 : 1]; }
function blitzStart() { var b = D().blitz || { runde: 0, kap: nachStufe(BLITZ4).kap }; blitzlauf = { runde: b.runde, kap: b.kap.map(function (k) { return k.slice(); }), weg: [0], rohr: -1 }; if (!roehrenKarte) { roehrenBauen(); } hinstellen(ich, 62, 55); hinstellen(zwick, 61, 55); }
function blitzKauf() { return nachStufe(BLITZ4).kauf[blitzlauf.runde]; }
function blitzTick4() {
  var b = blitzlauf, s = jetzt(), k, r, n, von, da, w; if (!b) { return; } if (!(s && s.blitzspiel)) { blitzlauf = null; return; } if (spielSteht() || b.warte) { return; } n = knotenBei(ich.x, ich.z); r = roehrenKarte[ich.x + ich.z * W]; w = b.weg; von = w[w.length - 1];
  if (n >= 0) { b.rohr = -1; if (n === von) { return; } k = w.indexOf(n); if (k >= 0) { w.length = k + 1; return; } da = -1; ROEHREN.forEach(function (q, i) { if ((q[0] === von && q[1] === n) || (q[1] === von && q[0] === n)) { da = i; } }); if (da < 0) { w.length = 1; hinstellen(ich, 62, 55); return; } w.push(n); ton('fund'); funken(ich.px, ich.py + 1, ich.pz, '#FFE27A', 8, 2); if (n === 5) { blitzDa(); } return; }
  if (r === undefined || r === b.rohr) { return; } k = ROEHREN[r]; if (k[0] !== von && k[1] !== von) { return; } b.rohr = r; n = k[0] === von ? k[1] : k[0]; if (w.indexOf(n) >= 0) { return; } /* zurück geht immer */
  if (passt(r, von) < blitzKauf()[2]) { ton('nein'); wackeln(0.15); k = KNOTEN[von]; ich.weg = null; vorhaben = null; laufRichtung = null; hinstellen(ich, k[1], k[2] + 1); hinstellen(zwick, k[1], k[2]); b.rohr = -1; melde(passt(r, von) ? 'Durch diese Röhre passen in deine Richtung nur ' + passt(r, von) + '. Dein Blitz braucht ' + blitzKauf()[2] + '.' : 'Auf dieser Seite der Röhre liegt nichts. Hier geht es gerade nur andersherum.', 'blitz'); b.fehl = (b.fehl || 0) + 1; if (b.fehl === 4) { rede([['zwick', '', 'Warte, ich habe einen Weg gefunden! Folge einfach der Nadel. Und achte auf die grünen Zahlen.']]); } }
}
/* Die nächste Station auf einem Weg, durch den der Blitz passt. Geht es nur zurück, dann die vorige */
function blitzWeg(i) { var l = [[i]], ge = {}, q, a, r, n; blitzlauf.weg.forEach(function (w) { ge[w] = 1; }); while (l.length) { q = l.shift(); a = q[q.length - 1]; if (a === 5) { return q[1]; } for (r = 0; r < ROEHREN.length; r++) { n = ROEHREN[r][0] === a ? ROEHREN[r][1] : ROEHREN[r][1] === a ? ROEHREN[r][0] : -1; if (n >= 0 && !ge[n] && passt(r, a) >= blitzKauf()[2]) { ge[n] = 1; l.push(q.concat(n)); } } } return blitzlauf.weg[Math.max(0, blitzlauf.weg.length - 2)]; }
function blitzZiel() { var b = blitzlauf, k = KNOTEN[b && !b.warte && b.fehl > 3 ? blitzWeg(b.weg[b.weg.length - 1]) : 5]; return [k[1], 12, k[2], 2.6]; }
/* Angekommen: In jeder Röhre auf dem Weg wandert der Betrag auf die andere Seite */
function blitzDa() {
  var b = blitzlauf, q = blitzKauf(), l = nachStufe(BLITZ4).kauf, i, r, a; b.warte = 1; for (i = 0; i < b.weg.length - 1; i++) { ROEHREN.forEach(function (k, j) { if ((k[0] === b.weg[i] && k[1] === b.weg[i + 1]) || (k[1] === b.weg[i] && k[0] === b.weg[i + 1])) { r = j; } }); a = ROEHREN[r][0] === b.weg[i] ? 0 : 1; b.kap[r][a] -= q[2]; b.kap[r][1 - a] += q[2]; } ton('fest'); konfetti(); wetter.blitz = 0.5; b.runde++; D().blitz = b.runde < l.length ? { runde: b.runde, kap: b.kap } : null;
  if (b.runde < l.length) { rede([['ada', 'strahlt', 'Zisch! Das Geld für ' + q[1] + ' ist da.'], ['blip', 'zeigt', b.runde === 1 ? 'Schau, die Zahlen haben sich geändert! In jeder Röhre liegt das Geld jetzt auf der anderen Seite.' : 'Wieder haben sich die Zahlen geändert. Such dir den Weg genau aus!'], ['ben', 'froh', 'Als Nächstes möchte ich ' + l[b.runde][1] + '. Das macht ' + zahlwort(l[b.runde][2]) + ' Sterntaler.']], function () { b.weg = [0]; b.rohr = -1; b.warte = b.fehl = 0; hinstellen(ich, 62, 55); hinstellen(zwick, 61, 55); sofortBild = true; hudStand.stand = null; }); return; }
  rede([['ben', 'strahlt', 'Bezahlt, bevor ich „Limo“ sagen konnte! Und das, obwohl ich gar keine eigene Röhre bis zum Limostand habe.'], ['blip', 'froh', 'Das Geld wandert von Röhre zu Röhre. Die Stationen unterwegs reichen es nur weiter.', 'Bei Bitcoin heißt das Lightning, auf Deutsch Blitz. Behalten können die Stationen das Geld nicht, sie bekommen nur eine winzige Gebühr.']], function () { blitzlauf = null; naechster(); });
}

/* ---------- Kapitel 26: Die Preis-Achterbahn ---------- */
var fahrt = null, bahnListe = null;
function fahrtOrt(t) { var l = bahnListe, i = Math.floor(t) % l.length, a = l[i], b = l[(i + 1) % l.length], h = weich(t - Math.floor(t)) * 0.35 + (t - Math.floor(t)) * 0.65; return [mitte(a[0], b[0], h) + 0.5, mitte(a[1], b[1], h) + 0.2, mitte(a[2], b[2], h) + 0.5]; }
function fahrtStart(danach) { bahnListe = bahnListe || bahnPunkte(); fahrt = { t: 0, danach: danach }; schlaeft = false; ich.weg = null; vorhaben = null; laufRichtung = null; spiel.uhrSteht = true; ton('glocke'); }
function fahrtTick(dt) {
  var f = fahrt, a, b, n, i, v; if (!f) { return; } n = BAHNPREIS.length; a = fahrtOrt(f.t); b = fahrtOrt(f.t + 0.3); v = f.t < 1 ? 1.4 : klemme(4.2 - (b[1] - a[1]) * 5, 2, 9); if (f.t > n) { v = 9; } f.t += v * dt; if (Math.floor(f.t * 2) !== f.klack) { f.klack = Math.floor(f.t * 2); ton('tipp'); }
  a = fahrtOrt(f.t); b = fahrtOrt(f.t + 0.25); f.o = a; f.dreh = Math.atan2(b[0] - a[0], b[2] - a[2]); f.steil = -Math.atan2(b[1] - a[1], Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[2] - a[2], 2))); sperre = 0.3; ich.px = a[0]; ich.py = a[1] + 0.1; ich.pz = a[2]; ich.dreh = ich.zielDreh = f.dreh; ich.lauf = 0; zwick.px = a[0]; zwick.py = a[1] + 1; zwick.pz = a[2]; kamera.fahrt = [a[0], a[1] + 0.5, a[2] + 1.5, 19];
  i = Math.floor(f.t); if (i < n && i !== f.i) { if (BAHNPREIS[i] < (BAHNPREIS[f.i] || 0) - 1) { ton('faellt'); } f.i = i; }
  if (f.t >= bahnListe.length - 1) { fahrt = null; spiel.uhrSteht = false; kamera.fahrt = null; hinstellen(ich, 50, 14); hinstellen(zwick, 51, 14); ich.zielDreh = 3.14; sofortBild = true; if (f.danach) { f.danach(); } else { melde('Uff! Das hat gekitzelt.', 'wagen'); } }
}
function fahrtPreis() { var i = Math.floor(fahrt.t); return i < BAHNPREIS.length ? BAHNPREIS[i] * 2 : 0; }
var STERNWUNSCH = [
  { wer: 'mila', name: 'Geschenk für Mama', satz: 'Ich möchte in vier Wochen ein Geschenk für Mama kaufen. Es kostet 10 Muscheln und genau 10 habe ich.', bild: 'herz', hat: 10, braucht: 10, fahrten: [6, 7, 8, 9, 10, 10, 11, 12, 13, 15],
    schwein: 'Auf das Sparschwein ist Verlass: Nach vier Wochen sind noch alle 10 Muscheln da.', bahn: 'In vier Wochen kann der Preis tief fallen. Bei vier von zehn Fahrten reicht es nicht mehr für Mamas Geschenk.', halb: 'Halb und halb wackelt weniger. Trotzdem fehlt bei vier von zehn Fahrten etwas. Was du bald brauchst, gehört nicht in die Achterbahn.' },
  { wer: 'ben', name: 'Fahrrad', satz: 'Ich spare auf ein Fahrrad. In einem Jahr will ich es kaufen. Es kostet 100 Muscheln und die habe ich schon.', bild: 'uhr', hat: 100, braucht: 100, fahrten: [20, 40, 50, 70, 90, 100, 130, 160, 200, 260],
    schwein: 'Mit dem Sparschwein klappt es. Langweilig, aber verlässlich!', bahn: 'Bei fünf Fahrten reicht es, manchmal sogar für zwei Räder. Bei den anderen fünf gibt es kein Fahrrad. Einmal sind nur 20 Muscheln übrig.', halb: 'Halb und halb macht die schlimmsten Abstürze kleiner. Aber bei fünf von zehn Fahrten fehlt trotzdem etwas.' },
  { wer: 'quibu', name: 'Weltraumreise', satz: 'In 15 Jahren will ich eine große Reise machen. Ich habe 1.000 Muscheln. Bis dahin kostet sie aber 1.300, denn alles wird teurer.', bild: 'rakete', hat: 1000, braucht: 1300, fahrten: [0, 100, 400, 700, 900, 1300, 1600, 2000, 3000, 4500], g: 1,
    schwein: 'In 15 Jahren ist vieles teurer geworden. Mit den 1.000 aus dem Sparschwein klappt es nicht mehr.', bahn: 'Mal kommt sehr viel heraus, mal fast nichts. Einmal ist sogar alles weg. Auch viel Zeit ist keine Garantie.', halb: 'Halb und halb schützt davor, alles zu verlieren. Es reicht aber nur bei vier von zehn Fahrten. Ganz ohne Risiko geht es hier nicht.' }
];
function wunschZeigen(danach) {
  var l = STERNWUNSCH.filter(function (w) { return gross() || !w.g; }), i = 0, art = '', da = {}, inhalt = el('div');
  function male() {
    var w = l[i], erg = art && w.fahrten.map(function (f) { return art === 'schwein' ? w.hat : art === 'bahn' ? f : Math.floor((w.hat + f) / 2); }); leer(inhalt); inhalt.appendChild(kopfzeile(w.wer, art ? 'staunt' : 'froh', art ? w[art] : w.satz));
    if (erg) { inhalt.appendChild(el('p.w-leise', {}, 'Zehn Beispiele. Grün heißt: Es reicht für ' + (w.braucht === 1300 ? '1.300' : w.braucht) + ' Muscheln.')); inhalt.appendChild(el('div.w-fahrten', {}, erg.map(function (n) { return el('span.w-fahrt' + (n >= w.braucht ? '.w-ja' : '.w-nein'), {}, tausend(n)); }))); }
    inhalt.appendChild(el('div.w-sorten', {}, [['schwein', 'Sparschwein', 'sparschwein'], ['bahn', 'Preis-Achterbahn', 'wagen'], ['halb', 'Halb und halb', 'tausch']].map(function (a) { return el('button.w-sorte' + (art === a[0] ? '.w-an' : ''), { type: 'button', 'aria-pressed': String(art === a[0]), klick: function () { ton('tipp'); art = a[0]; da[art] = 1; male(); } }, [bildEl(a[2], '.w-gross'), el('b', {}, a[1])]); })));
    var b = knopf(i < l.length - 1 ? 'Dabei bleibt es. Der Nächste!' : 'Dabei bleibt es', function () { if (i === l.length - 1) { fensterZu(true); danach(); return; } i++; art = ''; da = {}; male(); }, 'haupt'); b.disabled = Object.keys(da).length < 2; inhalt.appendChild(b); if (b.disabled) { inhalt.appendChild(el('p.w-leise', {}, 'Probier mindestens zwei Möglichkeiten aus!')); }
  }
  male(); fenster('Wohin mit dem Geld?', [inhalt], { fest: 1, breit: 1 });
}
/* Für die eigene Meinung: [Text, nur ab 10] */
var MEINUNG4 = { gut: [['Kein Chef kann heimlich mehr davon machen.'], ['Man kann es um die ganze Welt schicken.'], ['Jeder darf mitmachen und nachprüfen.'], ['Niemand kann mir den Zugang sperren.', 1]], schlecht: [['Der Preis wackelt sehr stark.'], ['Verlorene Schlüssel bekommt man nie zurück.'], ['Es braucht viel Strom.'], ['Bezahlen kann man damit bisher nur an wenigen Orten.', 1]] };
function meinungZeigen(danach) {
  var phase = 0, wahl = [], inhalt = el('div'); function male() {
    var l = MEINUNG4[phase ? 'schlecht' : 'gut'].filter(function (m) { return gross() || !m[1]; }); leer(inhalt);
    if (phase === 2) { inhalt.appendChild(kopfzeile('blip', 'strahlt', 'Blip! Eine kluge Meinung hat immer zwei Seiten. Und du darfst sie jederzeit ändern.')); inhalt.appendChild(el('div.w-meinung', {}, [el('p', {}, [el('b', {}, 'Das finde ich gut: '), wahl[0]]), el('p', {}, [el('b', {}, 'Das finde ich nicht so gut: '), wahl[1]])])); inhalt.appendChild(knopf('Das ist meine Meinung', function () { D().meinung = wahl; fensterZu(true); danach(); }, 'haupt')); return; }
    inhalt.appendChild(kopfzeile('blip', 'froh', phase ? 'Und was findest du nicht so gut?' : 'Sternengeld funktioniert fast wie Bitcoin auf der Erde. Was findest du daran am besten?')); inhalt.appendChild(el('div.w-antworten.w-wahl', {}, l.map(function (m) { return knopf(m[0], function () { wahl.push(m[0]); phase++; ton('ja'); male(); }, 'hell'); })));
  } male(); fenster('Deine Meinung', [inhalt], { fest: 1 });
}

/* ---------- Schaltpulte, Limostand, Zeichnen und Zeit ---------- */
function pultZeigen(x, z) {
  var s = jetzt(); if (s && s.pult) { s.pult(x, z); return; } if (z < 18 && x > 30 && x < 62) { frage('zwick', '', 'Eine Runde mit der Achterbahn?', [['Alles einsteigen!', function () { fahrtStart(null); }, 'wagen'], ['Lieber nicht', function () { }]]); return; }
  melde(x < 30 ? 'Auf dem Schirm steht: Nächste Frachtrakete in zehn Minuten.' : x > 60 ? 'Hier öffnet man eine Blitzröhre. Einmal Sternengeld hineinlegen, dann saust es hin und her.' : D().netz && D().netz.fertig ? 'Alle sechs Masten haben dieselbe Liste.' : 'Der Schirm flackert. Hier fehlt ein Netz.', x < 30 ? 'rakete' : x > 60 ? 'blitz' : 'funkturm');
}
function limoZeigen() { if (geldDa() && !(blitzlauf)) { ladenZeigen('ben'); } }
function spiele4Tick(dt) { if (spiel.insel !== 3) { if (anzeige4) { anzeigeZeigen(''); } return; } netzTick(dt); frachtTick(dt); sucheTick(dt); blitzTick4(); fahrtTick(dt); }
function spiele4Malen() {
  var i, a, k; if (spiel.insel !== 3) { if (spiel.insel === 2 && !spiel.frei && spiel.kapitel === 19 && spiel.schritt < 3) { tl.so = 1; tl.hi = 15; tl.la = 5; tl.sx = 26; tl.sz = 13; figurSetzen(26.5, boden(26, 13) - 0.2, 13.5, 0.5, 1); teil(0, 0, 0, 0.35, 0.2); kiste(-9, 0, -9, 9, 16, 9, '#F4F7F8'); kiste(-9.5, 5, -9.5, 9.5, 8, 9.5, '#ED7807'); kiste(-6, 16, -6, 6, 20, 6, '#E2573F'); kiste(-4, 9, 8.8, 4, 14, 9.6, '#7CC9E0'); if (Math.random() < 0.15) { funken(26.5, boden(26, 13) + 1, 13.5, '#C9CED2', 1, 0.6); } } return; }
  netzMalen(); tl.so = 1; tl.hi = 15; tl.la = 4;
  /* Frachtrakete, Kisten, Windräder, Wagen der Achterbahn */
  a = fracht && fracht.flug ? Math.pow(fracht.flug, 2) * 2.4 : 0; tl.sx = FRACHTPLATZ[0]; tl.sz = FRACHTPLATZ[1]; if (Math.abs(ich.px - 28) < 40) { raketeMalen(FRACHTPLATZ[0] + 0.5, 12 + a, FRACHTPLATZ[1] + 0.5, 0.72, '#3F92C4', !!a); if (a && Math.random() < 0.6) { funken(FRACHTPLATZ[0] + 0.5, 12 + a, FRACHTPLATZ[1] + 0.5, '#E6E6E6', 2, 2.4); } }
  if (fracht) { fracht.kisten.forEach(function (q) { var s = q.s * 8, y = 12; if (q.drin && q.weg >= 1) { return; } if (q.drin) { y = 12 + Math.sin(q.weg * Math.PI) * 4 + q.weg * 2; } tl.sx = klemme(Math.floor(q.px), 0, W - 1); tl.sz = klemme(Math.floor(q.pz), 0, T - 1); figurSetzen(q.px, y, q.pz, q.drin ? q.weg * 6 : 0, 1); kiste(-s, 0, -s, s, s * 1.9, s, q.f); kiste(-s - 0.3, s * 0.7, -s - 0.3, s + 0.3, s * 1.2, s + 0.3, heller(q.f, -0.25)); kiste(-s * 0.25, 0, -s - 0.4, s * 0.25, s * 1.95, s + 0.4, heller(q.f, 0.45)); }); }
  if (Math.abs(ich.px - 88) < 40 || karteAn || startAn) { [[88, 14], [91, 19], [88, 23]].forEach(function (p, n) { var y = 0, q; for (q = 24; q > 10; q--) { if (hol(p[0], q, p[1]) === B.stuetze) { y = q + 1; break; } } if (!y) { return; } tl.sx = p[0]; tl.sz = p[1]; figurSetzen(p[0] + 0.5, y - 0.1, p[1] + 0.75, 0, 1); kiste(-1.6, -1.6, -6, 1.6, 1.6, 1.5, '#ED7807'); for (i = 0; i < 3; i++) { teil(0, 0, 1, 0, zeit * 1.5 + n + i * 2.094); kiste(-1.1, 0, 0, 1.1, 24, 0.7, '#F4F7F8'); } }); }
  if (suche) { suche.robos.forEach(function (r) { tl.sx = Math.floor(r.px); tl.sz = Math.floor(r.pz); tl.la = 5; suchroboMalen(r, r.px, r.py, r.pz); schattenFleck(r.px, r.py + 0.02, r.pz, 0.4); }); }
  k = fahrt; a = k ? k.o : [49.5, 15.2, 12.5]; if (a) { tl.la = 4; tl.sx = klemme(Math.floor(a[0]), 0, W - 1); tl.sz = klemme(Math.floor(a[2]), 0, T - 1); figurSetzen(a[0], a[1], a[2], k ? k.dreh : 1.571, 1); teil(0, 0, 0, k ? k.steil : 0); kiste(-7, 0, -10, 7, 3, 10, '#136A70'); kiste(-8, 3, -11, -6, 10, 11, '#1C8C94'); kiste(6, 3, -11, 8, 10, 11, '#1C8C94'); kiste(-6, 3, 9, 6, 10, 11, '#2BA8B0'); kiste(-6, 3, -11, 6, 13, -9, '#2BA8B0'); kiste(-3, 5, 10.8, 3, 9, 11.4, '#FFC93C'); }
  if (blitzlauf) { tl.la = 15; figurSetzen(ich.px, ich.py + 2.5 + Math.sin(zeit * 6) * 0.06, ich.pz, zeit * 2, 1); kiste(-0.5, 2, -1.2, 3.5, 7, 1.2, '#FFE27A'); kiste(-3.5, -3, -1.2, 0.5, 3, 1.2, '#FFC93C'); }
}
/* Schilder in der Welt: Zahlen an den Röhren, Wörter, Pakete, Preis */
function spiele4Tafeln() {
  var b = blitzlauf, w, i; if (spiel.insel !== 3 || karteAn || redeOffen) { return; }
  if (b && !b.warte) { w = b.weg[b.weg.length - 1]; ROEHREN.forEach(function (r, j) { [0, 1].forEach(function (s) { var a = KNOTEN[r[s]], c = KNOTEN[r[1 - s]], dx = c[1] - a[1], dz = c[2] - a[2], l = Math.sqrt(dx * dx + dz * dz), q = (a[3] + 0.9) / l, hier = r[s] === w, n = b.kap[j][s]; stellTafel(tafel('rohr' + j + s, 'w-rohrzahl'), a[1] + dx * q + 0.5 + (Math.abs(dx) < 2 ? (r[2] || 0) + 0.5 : 0), 13, a[2] + dz * q + 0.5, '<b class="' + (!hier ? 'w-fern' : n >= blitzKauf()[2] ? 'w-gut' : 'w-schlecht') + '">' + n + '</b>'); }); }); }
  if (jetzt() && jetzt().wortspiel) { for (i = woerter().da; i < wortZahl(); i++) { w = WORTPLATZ[i]; if (Math.abs(w[0] - ich.px) < 14 && Math.abs(w[1] - ich.pz) < 12) { stellTafel(tafel('wort' + i, 'w-wortschild'), w[0] + 0.5, wortHoehe(i) + 1.3, w[1] + 0.5, String(i + 1)); } } }
  if (fracht && !fracht.flug) { fracht.kisten.forEach(function (k) { if (!k.drin) { stellTafel(tafel('kiste' + k.nr, 'w-kistenschild'), k.px, 12.5 + k.s * 1.05, k.pz, '<b>' + k.g + (k.g > 1 ? ' Plätze' : ' Platz') + '</b>' + (fracht.ziel === 'voll' ? '' : '<i>' + icon('sterngeld') + k.t + '</i>')); } }); }
  if (netz().kabel && jetzt() && jetzt().netzspiel && !netzSturm) { MASTEN.forEach(function (m, j) { var n = netz().kabel.filter(function (q) { return q[0] === j || q[1] === j; }).length; stellTafel(tafel('mast' + j, 'w-wortschild'), m[0] + 0.5, 17.1, m[1] + 0.5, 'Mast ' + (j + 1) + ': ' + n); }); }
  if (fahrt && fahrt.o && fahrtPreis()) { stellTafel(tafel('preis', 'w-preisschild'), fahrt.o[0], fahrt.o[1] + 2.9, fahrt.o[2], icon('sterngeld') + 'Preis: ' + fahrtPreis()); }
}
