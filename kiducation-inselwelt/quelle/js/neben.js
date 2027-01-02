/* ---------- Nebenaufgaben: vier kleine Geschichten neben der großen ----------
   Je Welt eine. Man bekommt sie im Gespräch bei einer bestimmten Person, sobald die Geschichte weit genug ist (ab: Kapitel wie in spiel.kapitel), im freien Spiel sofort.
   Sie gehören nicht zu den Kapiteln: Wer sie auslässt, verpasst nichts für die Urkunde. Gemerkt wird in D().neben: 1 angefangen, 2 geschafft.
   merke: [Überschrift, Text für 6 bis 9, Text ab 10]. mehr: Hintergrund für 15 bis 99. lohn: so viel Geld der Insel gibt es am Ende.
   Die Ideen stammen aus zwei Büchern von Saifedean Ammous, „Der Bitcoin-Standard“ und „Der Fiat-Standard“: der Fischer, der erst hungert und sich dann eine Angel baut,
   Münzen, denen heimlich Silber fehlt, und Schulden, die andere später bezahlen. Beide Bücher haben eine klare Meinung. Deshalb stehen hier auch die Einwände. */
var NEBEN = [
  { id: 'fisch', insel: 0, wer: 'tarik', ab: 3, titel: 'Die Fischwette', frage: 'Was ist das für eine Wette?', bild: 'netz', ruf: 'Tarik hat eine Wette für dich. Du findest ihn am Steg.', lohn: 4, los: fischwette,
    merke: ['Erst sparen, dann bauen, dann ernten', 'Wer alles sofort aufisst, fängt jeden Tag von vorn an. Wer etwas aufhebt, kann sich Werkzeug bauen. Damit geht es später viel schneller.', 'Mit der Hand gab es einen Fisch am Tag, mit der Angel drei und mit dem Netz zehn. Dafür musstest du erst verzichten und von deinem Vorrat leben. Werkzeug, das dir morgen hilft, heißt Kapital.'],
    mehr: 'Die Geschichte vom Fischer steht so ähnlich im Buch „Der Bitcoin-Standard“. Dass Kapital durch Verzicht entsteht, sehen fast alle Ökonomen so. Das Buch folgert daraus: Nur Geld, das seinen Wert behält, belohnt das Sparen. Hier gibt es Einwände. Sparen kann nur, wer mehr hat, als er zum Leben braucht. Klunker konnte keinen Tag aussetzen, weil abends nie ein Fisch übrig war. Aus dieser Falle hilft oft erst ein Kredit oder ein Nachbar, der einen Fisch abgibt. Und sparen alle gleichzeitig, fehlen den Händlern die Kunden. Wie gern jemand wartet, nennen Fachleute übrigens Zeitpräferenz.' },
  { id: 'waage', insel: 1, wer: 'lin', ab: 9, titel: 'Die leichten Münzen', frage: 'Was sind das für Münzen?', bild: 'waage', ruf: 'Lin hat alte Münzen gefunden. Mit einer stimmt etwas nicht. Besuch sie an ihrem Zelt!', lohn: 5, los: muenzwaage,
    merke: ['Wenn Geld heimlich leichter wird', 'Fehlt einer Münze Silber, ist sie weniger wert. Wer das merkt, gibt sie schnell weiter und behält die guten. Darum haben Münzen Rillen am Rand.', 'Wer Münzen Silber wegnimmt, macht aus wenig Metall mehr Geld. Gewonnen hat nur der Betrüger. Alle anderen bekommen für ihre Münzen weniger. Die guten Münzen verschwinden, weil jeder sie behält.'],
    mehr: 'Der römische Denar war unter Kaiser Augustus fast reines Silber. Gut 250 Jahre später enthielten die Münzen nur noch wenige Prozent davon. In derselben Zeit stiegen die Preise stark. Das Buch „Der Bitcoin-Standard“ sieht darin eine Hauptursache für den Niedergang Roms. Viele Historiker halten das für zu einfach: Bürgerkriege, Seuchen und teure Grenzkriege kamen zuerst, die schlechteren Münzen waren auch eine Folge davon. Unstrittig ist, wie es wirkt: Wer Geld verdünnt, nimmt allen etwas weg, die es besitzen. Dass schlechtes Geld gutes verdrängt, heißt Greshamsches Gesetz.' },
  { id: 'pump', insel: 2, wer: 'taler', ab: 16, titel: 'Das Fest auf Pump', frage: 'Was wollte der Inselrat?', bild: 'vertrag', ruf: 'Frau Taler braucht deinen Rat. Der Inselrat will sich Geld leihen. Besuch sie in der Bank!', lohn: 5, los: festAufPump,
    merke: ['Schulden sind eine Rechnung für später', 'Für etwas, das lange hält, darf man sich Geld leihen. Für ein Feuerwerk lieber nicht. Am Ende muss immer jemand bezahlen.', 'Schulden für einen Leuchtturm oder eine Schule können sich lohnen, weil auch die Zahler von morgen etwas davon haben. Zurückzahlen kann ein Staat auf drei Wegen: mehr einnehmen, weniger ausgeben oder neues Geld machen. Jeder Weg trifft andere.'],
    mehr: 'Ende 2025 hatte Deutschland rund 2,8 Billionen Euro Staatsschulden. Das sind 63,5 Prozent dessen, was das Land in einem Jahr erwirtschaftet. Ob das viel ist, darüber wird gestritten. Die einen sagen: Ein Staat kann alte Schulden durch neue ersetzen, solange die Wirtschaft schneller wächst als die Zinsen. Kredite für Brücken, Schulen und Netze nützen auch den nächsten Generationen. Die anderen halten dagegen, so auch das Buch „Der Fiat-Standard“: Weil sich die Rechnung mit neuem Geld bequem verschieben lässt, wachsen die Schulden fast überall. Die Inflation trifft dann vor allem Sparer und Menschen mit kleinem Einkommen. In Deutschland begrenzt die Schuldenbremse im Grundgesetz neue Kredite. Auch über sie wird heftig gestritten.' },
  { id: 'vergleich', insel: 3, wer: 'blip', ab: 25, titel: 'Der große Geldvergleich', frage: 'Was vergleichst du da?', bild: 'lupe', ruf: 'Blip hat noch eine Aufgabe für dich: den großen Geldvergleich.', lohn: 5, los: geldVergleich,
    merke: ['Kein Geld kann alles', 'Mit dem Euro kannst du überall bezahlen. Gold und Bitcoin sind selten. Bei Bitcoin passt du ganz allein auf dein Geld auf. Jedes Geld hat Stärken und Schwächen.', 'Der Euro ist zum Bezahlen am bequemsten, verliert aber langsam an Wert. Gold ist knapp und haltbar, aber unpraktisch. Bitcoin ist knapp und gehört mit dem eigenen Schlüssel nur dir, schwankt aber stark. Welches Geld passt, hängt davon ab, was du damit vorhast.'] }
];
/* Die beiden Merkzettel im Spielstand. Steht dort nach einer verfälschten Sicherung etwas anderes als ein Objekt, fängt der Zettel neu an */
function nebenZettel(name) { var d = D(); if (!istObjekt(d[name])) { d[name] = {}; } return d[name]; }
function nebenStand(id) { return nebenZettel('neben')[id] === 2 ? 2 : nebenZettel('neben')[id] ? 1 : 0; }
function nebenDa(q) { return q.insel === spiel.insel && geldDa() && (spiel.frei || spiel.kapitel >= q.ab); }
function nebenVon(id) { return NEBEN.filter(function (q) { return q.wer === id && nebenDa(q) && nebenStand(q.id) < 2; })[0] || null; }
/* Eine Antwort mehr im Gespräch, wie bei den Bitten */
function nebenAntwort(id) { var q = nebenVon(id); return q ? [q.frage, function () { var erst = !nebenStand(q.id); nebenZettel('neben')[q.id] = 1; q.los(erst); }, q.bild] : null; }
/* Sobald es eine neue Nebenaufgabe gibt, sagt das Spiel einmal Bescheid */
var nebenZeit = 0;
function nebenTick(dt) {
  var q; nebenZeit += dt; if (nebenZeit < 3 || spielSteht() || szene || schlaeft) { return; } nebenZeit = 0;
  q = NEBEN.filter(function (n) { return nebenDa(n) && !nebenStand(n.id) && !nebenZettel('nebenRuf')[n.id]; })[0]; if (q) { nebenZettel('nebenRuf')[q.id] = 1; melde(q.ruf, q.bild); }
}
function nebenLohn(q) { var m = muenze(); nimmAuf(m, q.lohn); plus(m, q.lohn); geld.basis += q.lohn; /* soll die Preise nicht hochtreiben */ }
function nebenGeschafft(id) {
  var q = NEBEN.filter(function (n) { return n.id === id; })[0], w = erwachsen() && q.mehr; nebenZettel('neben')[id] = 2; nebenLohn(q); ton('fest'); konfetti(); leute.forEach(function (m) { if (abstand(m.x, m.z) < 9) { m.jubel = 2.5; } }); speichern();
  function zu() { fensterZu(); }
  fenster(q.merke[0], [el('div.w-lernkarte', {}, [dingBild(q.bild, '.w-riesig'), el('p', {}, q.merke[gross() ? 2 : 1])]), el('p.w-leise', {}, 'Nebenaufgabe geschafft!'), w ? el('div.w-reihe', {}, [knopf('Weiter', zu, 'haupt'), knopf('Mehr wissen', function () { nebenMehr(q); }, 'hell', 'lupe')]) : knopf('Weiter', zu, 'haupt')]);
}
function nebenMehr(q) { fensterZu(true); fenster('Mehr dazu: ' + q.titel, [el('p.w-mehrtext', {}, q.mehr), knopf('Weiter', function () { fensterZu(); }, 'haupt')]); }
/* Für die Notizen: was es gerade gibt und was schon geschafft ist */
function nebenListe() {
  var l = NEBEN.filter(function (q) { return nebenStand(q.id) === 2 || nebenDa(q); }); if (!l.length) { return null; }
  return el('div', {}, l.map(function (q) { var da = nebenStand(q.id) === 2; return el('div.w-wissen' + (da ? '' : '.w-offen'), {}, [dingBild(q.bild), el('div', {}, [el('b', {}, q.titel + (da ? '' : ': noch offen')), el('p', {}, da ? q.merke[gross() ? 2 : 1] : q.ruf), da && erwachsen() && q.mehr ? el('div.w-reihe', {}, [knopf('Mehr wissen', function () { nebenMehr(q); }, 'hell', 'lupe')]) : null])]); }));
}

/* ---------- Muschelinsel: Die Fischwette ----------
   Mit der Hand gibt es einen Fisch am Tag, und den isst man abends auf. Wer einen Tag hungert, hat danach eine Angel. Wer vom Vorrat lebt, kann ein Netz knüpfen.
   tage: so lange läuft die Wette, ziel: so viele Fische müssen am Ende im Korb liegen, netz: Es gibt auch das Netz */
var FISCH = { k: { tage: 5, ziel: 6, netz: 0 }, g: { tage: 7, ziel: 12, netz: 1 }, e: { tage: 7, ziel: 15, netz: 1 } };
var FISCHWORT = {
  los: 'Jeden Tag darfst du eins tun. Abends isst du einen Fisch. Am Ende zählt, was im Korb liegt.', hand: 'Ein Fisch gefangen, ein Fisch gegessen. Genau wie ich!', angelbau: 'Heute gab es nichts zu essen und dein Magen knurrt. Aber die Angel ist fertig!',
  angel: 'Drei Fische an einem Tag! Einen isst du, zwei bleiben übrig.', vorrat: 'Ein Netz knüpfen dauert zwei Tage. Dafür brauchst du zwei Fische im Korb, sonst hast du nichts zu essen.', spaet: 'Für ein Netz reicht die Zeit nicht mehr.', netzbau: 'Zwei Tage hast du geknüpft und von deinem Vorrat gelebt. Jetzt hast du ein Netz!',
  netz: 'Zehn Fische auf einen Streich! So viele fängt Klunker in einer ganzen Woche nicht.', sieg: 'Was? So viele Fische? Und ich stand jeden Tag im kalten Wasser!', knapp: 'Das reicht noch nicht. Versuch es noch einmal und bau dein Werkzeug früher!', knappNetz: 'Das reicht noch nicht. Mit einem Netz fängst du viel mehr. Fang früh damit an!'
};
var FISCHWAHL = { hand: ['Mit der Hand: ein Fisch', 'hand'], angelbau: ['Angel bauen: heute kein Fisch', 'hammer'], angel: ['Angeln: drei Fische', 'angel'], netzbau: ['Netz knüpfen: zwei Tage kein Fisch', 'hammer'], netz: ['Mit dem Netz: zehn Fische', 'netz'] };
function fischwette(erst) {
  rede(erst ? [['tarik', 'froh', 'Käpt’n Klunker fängt seine Fische mit der Hand. Jeden Morgen steht er bis zum Bauch im Wasser.'], ['tarik', 'denkt', 'Einen ganzen Tag braucht er für einen einzigen Fisch. Abends isst er ihn auf. Am nächsten Morgen fängt er von vorn an.'], ['tarik', 'froh', 'Ich habe ihm geraten: Bau dir eine Angel! Da hat er nur gelacht. Dafür hat er keine Zeit, sagt er. Sonst bleibt abends der Teller leer.'], ['tarik', 'zeigt', 'Jetzt haben wir gewettet: Wer hat nach ein paar Tagen mehr Fische im Korb? Hilfst du mir?', 'Ich warne dich: Erst einmal knurrt dir der Magen.']] : [['tarik', 'froh', 'Noch ein Versuch? Dann los!']], fischSpiel);
}
function fischSpiel() {
  var R = nachStufe(FISCH), inhalt = el('div.w-neben'), tag, korb, werk, hungrig, lauf, ende, wer, laune, text;
  function neu() { tag = 0; korb = 0; werk = 0; hungrig = false; lauf = []; ende = 0; wer = 'tarik'; laune = 'froh'; text = FISCHWORT.los; }
  function abend(was, fang) { korb += fang; hungrig = korb < 1; if (!hungrig) { korb--; } lauf.push([was, fang, hungrig]); tag++; }
  function sag(w, l, t) { wer = w; laune = l; text = t; }
  function tun(was) {
    if (ende) { return; }
    if (was === 'hand') { abend('hand', 1); sag('klunker', 'frech', FISCHWORT.hand); ton('platsch'); }
    else if (was === 'angelbau') { abend('hammer', 0); werk = 1; sag('tarik', 'denkt', FISCHWORT.angelbau); ton('holz'); }
    else if (was === 'angel') { abend('angel', 3); sag('tarik', 'froh', FISCHWORT.angel); ton('platsch'); }
    else if (was === 'netzbau') { if (tag > R.tage - 2) { sag('tarik', 'denkt', FISCHWORT.spaet); ton('nein'); male(); return; } if (korb < 2) { sag('tarik', 'denkt', FISCHWORT.vorrat); ton('nein'); male(); return; } abend('hammer', 0); abend('hammer', 0); werk = 2; sag('tarik', 'strahlt', FISCHWORT.netzbau); ton('holz'); }
    else { abend('netz', 10); sag('tarik', 'strahlt', FISCHWORT.netz); ton('platsch'); }
    if (tag >= R.tage) { ende = korb >= R.ziel ? 1 : 2; if (ende === 1) { ton('fest'); sag('klunker', 'staunt', FISCHWORT.sieg); } else { sag('tarik', 'denkt', R.netz && werk < 2 ? FISCHWORT.knappNetz : FISCHWORT.knapp); } }
    male();
  }
  function male() {
    var i, l = [], wahl = werk === 0 ? ['hand', 'angelbau'] : werk === 1 ? (R.netz ? ['angel', 'netzbau'] : ['angel']) : ['netz'];
    leer(inhalt); inhalt.appendChild(kopfzeile(wer, laune, text, ende === 1));
    for (i = 0; i < R.tage; i++) { l.push(el('div.w-fischtag' + (i < lauf.length ? '.w-war' + (lauf[i][2] ? '.w-hunger' : '') : i === tag && !ende ? '.w-heute' : ''), {}, [el('small', {}, [el('span.w-tagwort', {}, 'Tag '), String(i + 1)]), i < lauf.length ? bildEl(lauf[i][0]) : el('span.w-bild'), el('b', {}, i < lauf.length ? (lauf[i][1] ? '+' + lauf[i][1] : '0') : '')])); }
    inhalt.appendChild(el('div.w-fischtage', { style: 'grid-template-columns:repeat(' + R.tage + ',1fr)', 'aria-label': 'Tag ' + Math.min(tag + 1, R.tage) + ' von ' + R.tage }, l));
    inhalt.appendChild(el('div.w-koerbe', {}, [el('div.w-korb' + (korb >= R.ziel ? '.w-voll' : ''), { 'aria-label': 'Dein Korb: ' + korb + ' von ' + R.ziel }, [el('span.w-kopf', { html: meinGesicht(hungrig ? 'traurig' : 'froh') }), bildEl('fisch'), el('b', {}, String(korb)), el('small', {}, 'von ' + R.ziel)]), el('div.w-korb', { 'aria-label': 'Klunkers Korb: 0' }, [el('span.w-kopf', { html: gesicht('klunker', 'frech') }), bildEl('fisch'), el('b', {}, '0')])]));
    if (ende === 1) { inhalt.appendChild(knopf('Wette gewonnen!', function () { fensterZu(true); fischEnde(korb); }, 'haupt')); return; }
    if (ende === 2) { inhalt.appendChild(el('div.w-reihe', {}, [knopf('Noch einmal', function () { neu(); male(); }, 'haupt'), knopf('Später', function () { fensterZu(); }, 'hell')])); return; }
    inhalt.appendChild(el('div.w-antworten.w-wahl', {}, wahl.map(function (w) { return knopf(FISCHWAHL[w][0], function () { tun(w); }, 'hell', FISCHWAHL[w][1]); })));
  }
  neu(); male(); fenster('Die Fischwette', [inhalt]);
}
function fischEnde(korb) {
  var neu = !habe('angel');
  rede([['tarik', 'strahlt', 'Gewonnen! In Klunkers Korb liegt kein einziger Fisch. Satt war er trotzdem jeden Abend, das muss man ihm lassen.'], ['tarik', 'froh', 'Du hast einen Tag gehungert und dir dafür eine Angel gebaut. Danach ging alles leichter.', 'Solches Werkzeug nennt man Kapital. Es entsteht, wenn jemand heute auf etwas verzichtet.'], korb >= 20 ? ['tarik', 'strahlt', 'Und dein Netz hat sich richtig gelohnt. So viele Fische hatte hier noch keiner!'] : null, ['tarik', 'zeigt', 'Hier sind vier Muscheln für dich. Die hast du dir verdient!'], neu ? ['tarik', 'froh', 'Und meine alte Angel schenke ich dir. Stell dich an tiefes Wasser und tippe auf „Angeln“.'] : null], function () { if (neu) { nimmAuf('angel', 1); plus('angel', 1); } nebenGeschafft('fisch'); });
}

/* ---------- Papageieninsel: Die leichten Münzen ----------
   Eine Münze ist zu leicht, weil jemand etwas vom Rand abgefeilt hat. Mit der Waage findet man sie: drei Münzen mit einmal Wiegen, neun mit zweimal */
var WAAGE = { k: { muenzen: 3, best: 1 }, g: { muenzen: 9, best: 2 } };
var WAAGEWORT = { los: 'Eine Münze ist zu leicht. Tippe Münzen an: einmal für Blau, zweimal für Gelb.', ungleich: 'Auf beiden Schalen müssen gleich viele Münzen liegen.', blau: 'Die blaue Schale geht nach oben. Dort liegt die leichte Münze!', gelb: 'Die gelbe Schale geht nach oben. Dort liegt die leichte Münze!', gleich: 'Beide Schalen sind gleich schwer. Die leichte Münze liegt also noch auf dem Tisch.', raten: 'Welche Münze ist zu leicht? Tippe sie an!', nein: 'Nein, die ist in Ordnung. Wiege lieber noch einmal.', da: 'Gefunden! Ihr fehlt wirklich ein Stück vom Rand.', stark: 'Gefunden! Und das mit so wenig Wiegen. Stark!' };
function muenzwaage(erst) {
  rede(erst ? [['lin', 'froh', 'In meiner zweiten Kiste lagen auch alte Silbermünzen. Sie sehen alle gleich aus.'], ['zwick', '', 'Vorsicht! Früher haben Betrüger heimlich etwas vom Rand abgefeilt. Aus den Spänen machten sie sich neue Münzen.', 'Das hieß Münzen beschneiden. Darauf standen harte Strafen.'], ['lin', 'denkt', 'Dann ist vielleicht eine von meinen zu leicht! Hilfst du mir suchen? Hier ist meine Waage.', 'Wer schlau ist, muss nur zweimal wiegen.']] : [['lin', 'froh', 'Die Waage steht noch da. Versuch es ruhig noch einmal!']], waageSpiel);
}
function waageSpiel() {
  var R = nachStufe(WAAGE), n = R.muenzen, falsch = Math.floor(Math.random() * n), wo = [], mal = 0, raten = false, oben = 0, fertig = false, laune = 'froh', text = WAAGEWORT.los, inhalt = el('div.w-neben'), i;
  for (i = 0; i < n; i++) { wo.push(0); } /* 0 auf dem Tisch, 1 blaue Schale, 2 gelbe Schale */
  function auf(s) { return wo.filter(function (w) { return w === s; }).length; }
  function wiegen() { var a = auf(1); if (!a || a !== auf(2)) { laune = 'denkt'; text = WAAGEWORT.ungleich; ton('nein'); male(); return; } mal++; oben = wo[falsch]; laune = 'denkt'; text = oben === 1 ? WAAGEWORT.blau : oben === 2 ? WAAGEWORT.gelb : WAAGEWORT.gleich; ton('setz'); male(); }
  function tipp(i) {
    if (fertig) { return; } if (!raten) { ton('tipp'); wo[i] = (wo[i] + 1) % 3; oben = 0; male(); return; }
    if (i === falsch) { fertig = true; ton('fest'); laune = 'strahlt'; text = mal <= R.best ? WAAGEWORT.stark : WAAGEWORT.da; } else { raten = false; ton('nein'); laune = 'denkt'; text = WAAGEWORT.nein; } male();
  }
  function muenze2(i) { return el('button.w-muenze' + (fertig && i === falsch ? '.w-leicht' : ''), { type: 'button', 'aria-label': 'Münze ' + (i + 1) + (wo[i] === 1 ? ', blaue Schale' : wo[i] === 2 ? ', gelbe Schale' : ', auf dem Tisch'), klick: function () { tipp(i); } }, [bildEl('silber'), el('b', {}, String(i + 1))]); }
  function ort(s) { var l = []; wo.forEach(function (w, i) { if (w === s) { l.push(muenze2(i)); } }); return l; }
  function male() {
    leer(inhalt); inhalt.appendChild(kopfzeile('lin', laune, text, fertig));
    inhalt.appendChild(el('div.w-waage' + (oben ? '.w-hoch' + oben : ''), {}, [el('div.w-waagbalken', { 'aria-hidden': 'true' }), el('div.w-schale.w-blau', { 'aria-label': 'Blaue Schale' }, ort(1)), el('div.w-waagfuss', { 'aria-hidden': 'true' }), el('div.w-schale.w-gelb', { 'aria-label': 'Gelbe Schale' }, ort(2))]));
    inhalt.appendChild(el('div.w-muenztisch', { 'aria-label': 'Tisch' }, ort(0)));
    inhalt.appendChild(el('div.w-wiegzeile', {}, [el('span.w-wiegzahl', {}, [el('span', {}, 'Gewogen: '), el('b', {}, String(mal))]), !fertig && !raten && auf(1) + auf(2) ? el('button.w-leeren', { type: 'button', klick: function () { ton('tipp'); wo = wo.map(function () { return 0; }); oben = 0; male(); } }, 'Schalen leeren') : null]));
    if (fertig) { inhalt.appendChild(knopf('Weiter', function () { fensterZu(true); waageEnde(); }, 'haupt')); return; }
    if (raten) { inhalt.appendChild(el('div.w-reihe', {}, [knopf('Lieber noch wiegen', function () { raten = false; laune = 'froh'; text = WAAGEWORT.los; male(); }, 'hell')])); return; }
    inhalt.appendChild(el('div.w-reihe', {}, [knopf('Wiegen', wiegen, 'haupt', 'waage'), knopf('Ich weiß es!', function () { raten = true; oben = 0; laune = 'froh'; text = WAAGEWORT.raten; wo = wo.map(function () { return 0; }); male(); }, 'hell')]));
  }
  male(); fenster('Die Münzwaage', [inhalt]);
}
function waageEnde() {
  function schluss() { rede([['lin', 'froh', 'Darum haben Münzen heute Rillen am Rand. Feilt jemand etwas ab, sieht man es sofort.'], ['lin', 'strahlt', 'Danke für deine Hilfe! Hier sind fünf Muscheln für dich.']], function () { nebenGeschafft('waage'); }); }
  function dann(ehrlich) { rede([['zwick', '', ehrlich ? 'Sehr ehrlich! Aber die meisten geben zuerst die leichte her und behalten die guten.' : 'Das machen fast alle so. Die guten Münzen behält man lieber.'], ['zwick', '', 'Darum sind bald nur noch leichte Münzen unterwegs. Die guten liegen in den Sparstrümpfen.', 'Das heißt Greshamsches Gesetz: Schlechtes Geld verdrängt gutes.']], schluss); }
  rede([['zwick', '', 'Auch Kaiser und Könige haben früher gemogelt. Sie ließen immer weniger Silber in ihre Münzen mischen.', 'Im alten Rom war am Ende fast nur noch Kupfer drin. Die Münzen waren immer weniger wert und alles wurde teurer.'], ['lin', 'denkt', 'Jetzt habe ich gute Münzen und eine leichte. Ein Brot kostet eine Münze.']], function () {
    frage('lin', 'denkt', 'Welche Münze würdest du Ada geben?', [['Die leichte', function () { dann(false); }, 'silber'], ['Eine gute', function () { dann(true); }, 'silber']]);
  });
}

/* ---------- Schildkröteninsel: Das Fest auf Pump ----------
   Erst Karten sortieren: Wofür darf sich der Inselrat Geld leihen? Dann drei Wege, die Schulden zurückzuzahlen. Dabei gibt es kein Richtig und kein Falsch, aber jeder Weg trifft jemand anderen */
var PUMPKARTEN = [
  ['Ein neuer Leuchtturm. Er steht hundert Jahre.', 'leuchtturm', [0], 'Auch wer erst in zwanzig Jahren hier wohnt, hat etwas davon. Dann ist es fair, wenn er mitbezahlt.'], ['Ein riesiges Feuerwerk heute Abend.', 'sternschnuppe', [1], 'Morgen ist es verpufft. Abbezahlen müssten es die Leute aber noch in zehn Jahren.'],
  ['Eine Schule für alle Inselkinder.', 'buch', [0], 'Was Kinder heute lernen, nützt der Insel noch sehr lange.'], ['Jeden Tag Eis für alle.', 'eis', [1], 'Was man jeden Tag braucht, sollte man auch jeden Tag bezahlen können. Sonst wächst der Schuldenberg immer weiter.'],
  ['Ein Deich gegen die nächste Sturmflut.', 'sturm', [0], 'Er schützt die Insel viele Jahre. Und ein Schaden ohne Deich wäre noch viel teurer.', 1], ['Die Zinsen für alte Schulden.', 'vertrag', [1], 'Wer sich Geld leiht, um Zinsen zu bezahlen, rutscht immer tiefer hinein. So ging es Tarik mit Klunkers Kisten.', 1]
];
var PUMPWEGE = [
  ['Alle zahlen mehr', 'Jeder gibt eine Perle mehr in die Inselkasse.', 'Das ist ehrlich. Jeder sieht, was der Leuchtturm kostet.', 'Jeder hat weniger übrig. Wer wenig hat, spürt es am meisten.'], ['Der Rat spart', 'Dafür gibt es weniger Geld für anderes.', 'Niemand muss mehr bezahlen als bisher.', 'Dann fehlt das Geld woanders, zum Beispiel für die Wege oder das Inselfest.'],
  ['Ota macht neue Perlen', 'Der Rat bezahlt mit frischem Geld.', 'Heute muss niemand etwas abgeben.', 'Mehr Perlen machen nicht mehr Brot. Alles wird teurer und wer gespart hat, verliert. So war es beim Muschelregen.']
];
function festAufPump(erst) {
  rede(erst ? [['taler', 'denkt', 'Der Inselrat war gerade hier. Er möchte sich sechzig Perlen leihen.'], ['taler', 'denkt', 'Zurückzahlen sollen es alle zusammen, über viele Jahre. Auch die, die heute noch gar nicht hier wohnen.', 'Leiht sich ein Staat Geld, heißt das Staatsschulden.'], ['taler', 'froh', 'Der Rat hat viele Wünsche. Hilf mir beim Sortieren: Wofür darf er sich Geld leihen?']] : [['taler', 'froh', 'Schön, dass du wieder da bist. Sortieren wir die Wünsche noch einmal!']], function () {
    kartenRunde('Leihen oder nicht?', 'taler', 'Soll sich der Rat dafür Geld leihen?', PUMPKARTEN, ['Dafür leihen', 'Lieber nicht'], pumpWege);
  });
}
function pumpWege() {
  rede([['taler', 'froh', 'Der Rat hat sich für den Leuchtturm entschieden. Jetzt kommt jedes Jahr die Rechnung.'], ['taler', 'denkt', 'Woher sollen die Perlen dafür kommen? Es gibt drei Vorschläge.']], function () {
    dreiWege('Wer bezahlt die Schulden?', 'Jedes Jahr muss der Rat sechs Perlen zurückzahlen. Woher soll das Geld kommen?', PUMPWEGE, function (r) { return [el('div.w-angebote', {}, [el('div.w-angebot.w-dafuer', {}, [el('b', {}, 'Das spricht dafür'), el('p', {}, r[2])]), el('div.w-angebot.w-dagegen', {}, [el('b', {}, 'Das spricht dagegen'), el('p', {}, r[3])])])]; }, 'Dafür bin ich', function (n) {
      D().pumpweg = n; rede([['taler', 'froh', 'Eine gute Wahl. Es gibt hier kein Richtig oder Falsch.'], ['taler', 'zeigt', 'Nur eins stimmt immer: Irgendjemand bezahlt. Schulden verschieben die Rechnung auf später oder auf andere.'], ['zwick', '', 'Darum lohnt sich bei Schulden immer die Frage: Wofür ist das Geld? Und wer zahlt es zurück?']], function () { nebenGeschafft('pump'); });
    });
  });
}

/* ---------- Sternenwelt: Der große Geldvergleich ----------
   Gold, Euro und Bitcoin an denselben Maßstäben messen. Keins gewinnt überall, und am Ende entscheidet jeder selbst, was ihm am wichtigsten ist.
   VERGLEICHSTAFEL: [Maßstab, Punkte für Gold, Euro, Bitcoin], drei Punkte sind am besten */
var VERGLEICH = [
  ['Du kannst es anfassen. Es glänzt noch nach tausend Jahren.', 'barren', [0], 'Gold rostet nicht. Darum heben Menschen es seit Jahrtausenden auf.'], ['Damit bezahlst du beim Bäcker um die Ecke.', 'brot', [1], 'Mit dem Euro darf man bei uns überall bezahlen. Fast jeder Laden nimmt ihn.'],
  ['Mehr als 21 Millionen kann es davon nie geben.', 'schloss', [2], 'Diese Grenze steht in den Regeln von Bitcoin. Ändern ließe sie sich nur, wenn fast alle mitmachen.'], ['Eine Zentralbank passt auf, dass die Preise nur langsam steigen.', 'turmuhr', [1], 'Die Europäische Zentralbank möchte, dass die Preise jedes Jahr um zwei Prozent steigen. Das klappt nicht immer.'],
  ['Hast du deinen Schlüssel verloren, hilft dir niemand.', 'zettel', [2], 'Bei Bitcoin gibt es keinen Chef und kein Kundentelefon. Dafür kann dich auch niemand aussperren.'], ['Jedes Jahr wird nur ein kleines bisschen mehr davon ausgegraben.', 'hacke', [0], 'Die Menge an Gold wächst nur um ein bis zwei Prozent im Jahr. Schneller geht es kaum, auch wenn der Preis steigt.'],
  ['Sein Preis kann in einem Jahr um die Hälfte fallen.', 'blitz', [2], 'Das ist bei Bitcoin schon mehrmals passiert. Gold schwankt auch, aber viel weniger.', 1], ['Du kannst es in wenigen Minuten um die ganze Welt schicken, auch am Sonntag.', 'rakete', [2], 'Eine Überweisung in Euro dauert ins ferne Ausland oft Tage. Gold muss man sogar hintragen.', 1],
  ['Betrügt jemand mit deiner Karte, kann die Bank das Geld oft zurückholen.', 'karte', [1], 'Das geht nur, weil es beim Euro jemanden gibt, der eingreifen darf. Bei Bitcoin ist genau das nicht möglich.', 1], ['In fünfzig Jahren kauft man dafür viel weniger Brot als heute.', 'uhr', [1], 'Bei zwei Prozent im Jahr halbiert sich die Kaufkraft in etwa 35 Jahren. Darum legen viele Menschen ihr Erspartes an.', 1]
];
var VERGLEICHSTAFEL = [['Im Laden bezahlen', 1, 3, 1], ['Ist knapp', 2, 1, 3], ['Preis bleibt ruhig', 2, 3, 1], ['Schnell verschicken', 1, 2, 3], ['Hilfe bei Fehlern', 1, 3, 1], ['Nicht zu verbieten', 2, 2, 3]];
var WICHTIG = [
  ['Überall bezahlen', 'Ich will damit einkaufen können.', 'Dazu passt der Euro am besten. Fast jeder Laden nimmt ihn und sein Preis bleibt ruhig.', 'Jedes Jahr kauft man etwas weniger dafür. Und eine Bank oder ein Staat kann ein Konto sperren.'], ['Lange aufheben', 'Es soll in vielen Jahren noch etwas wert sein.', 'Dazu passen Gold und Bitcoin. Von beiden gibt es nur wenig und es kommt kaum etwas dazu.', 'Der Preis schwankt, bei Bitcoin sogar sehr stark. Wer das Geld bald braucht, kann Pech haben.'],
  ['Selbst bestimmen', 'Niemand soll mir hineinreden können.', 'Dazu passt Bitcoin am besten. Mit dem eigenen Schlüssel gehört es nur dir. Kein Amt und keine Bank kann es sperren.', 'Dafür hilft dir auch niemand. Ist der Schlüssel weg, ist das Geld weg.']
];
function geldVergleich(erst) {
  rede(erst ? [['blip', 'froh', 'Blip! Ich habe alles über Geld gesammelt, was du auf deiner Reise gesehen hast.'], ['blip', 'zeigt', 'Gold, Euro und Bitcoin: Welches ist das beste Geld? Finden wir es heraus!', 'Unser Sternengeld funktioniert übrigens wie Bitcoin.']] : [['blip', 'froh', 'Blip! Vergleichen wir noch einmal.']], function () {
    kartenRunde('Der große Geldvergleich', 'blip', 'Zu welchem Geld passt das am besten?', VERGLEICH, ['Gold', 'Euro', 'Bitcoin'], vergleichTafel);
  });
}
function vergleichTafel() {
  function punkte(n) { return el('td', { 'aria-label': n + ' von 3 Punkten' }, el('span.w-punkte.w-p' + n, { 'aria-hidden': 'true' }, [el('i'), el('i'), el('i')])); }
  fenster('Der Vergleich', [el('div.w-neben', {}, [el('p', {}, 'Drei Punkte sind am besten.'), el('table.w-vergleich', {}, [el('thead', {}, el('tr', {}, [el('th'), el('th', {}, [bildEl('barren'), el('span', {}, 'Gold')]), el('th', {}, [bildEl('euro'), el('span', {}, 'Euro')]), el('th', {}, [bildEl('bitcoin'), el('span', {}, 'Bitcoin')])])), el('tbody', {}, VERGLEICHSTAFEL.map(function (z) { return el('tr', {}, [el('th', {}, z[0]), punkte(z[1]), punkte(z[2]), punkte(z[3])]); }))]), knopf('Weiter', function () { fensterZu(true); vergleichWahl(); }, 'haupt')])], { breit: 1 });
}
function vergleichWahl() {
  dreiWege('Was ist dir am wichtigsten?', 'Kein Geld hat überall drei Punkte. Welches am besten passt, hängt davon ab, was du damit vorhast.', WICHTIG, function (r) { return [el('div.w-angebote', {}, [el('div.w-angebot.w-dafuer', {}, [el('b', {}, 'Das passt dazu'), el('p', {}, r[2])]), el('div.w-angebot.w-dagegen', {}, [el('b', {}, 'Der Haken'), el('p', {}, r[3])])])]; }, 'Das ist mir am wichtigsten', function (n) {
    D().wichtig = n; rede([['blip', 'strahlt', 'Eine gute Wahl! Andere wählen anders und das ist in Ordnung.'], ['blip', 'zeigt', 'Viele Menschen benutzen deshalb mehr als ein Geld: eins zum Bezahlen und ein anderes zum Aufheben.'], ['zwick', '', 'Jetzt weißt du, worauf es bei Geld ankommt. Dafür hat sich die ganze Reise gelohnt!']], function () { nebenGeschafft('vergleich'); });
  });
}
