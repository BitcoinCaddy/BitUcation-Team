/* ---------- Spielstände: nur auf diesem Gerät, nichts wird übertragen ---------- */
var SPEICHER = 'kiducation-inselwelt', platzNr = 0, VERSION = 1;
function lager() { try { var l = window.localStorage; l.setItem(SPEICHER + '-test', '1'); l.removeItem(SPEICHER + '-test'); return l; } catch (e) { return null; } }
function paeckchen() {
  return { v: VERSION, wann: Date.now(), spiel: spiel, ich: [ich.x, ich.y, ich.z], aussehen: aussehen, tasche: tasche, leiste: leiste, geld: geld, truhen: truhen, welt: weltPacken(), andere: andere };
}
function speichern() {
  var l = lager(), a, p, s; if (!l || !platzNr) { return false; } a = spiel.an; p = spiel.pause; spiel.an = false; spiel.pause = false; s = JSON.stringify(paeckchen()); spiel.an = a; spiel.pause = p;
  try { l.setItem(SPEICHER + '-' + platzNr, s); return true; } catch (e) { return false; }
}
function staende() { var l = lager(), i, s, a = []; if (!l) { return a; } for (i = 1; i < 4; i++) { try { s = JSON.parse(l.getItem(SPEICHER + '-' + i)); if (s && s.v === VERSION) { s.nr = i; a.push(s); } } catch (e) { /* kaputter Stand: überspringen */ } } return a.sort(function (x, y) { return y.wann - x.wann; }); }
function loeschen(nr) { var l = lager(); if (l) { l.removeItem(SPEICHER + '-' + nr); } }
function freierPlatz() { var s = staende(), i; for (i = 1; i < 4; i++) { if (!s.some(function (a) { return a.nr === i; })) { return i; } } return 0; }
/* Ein Spielstand darf Felder weglassen oder leer lassen, alte Stände und Sicherungen tun das. Leer heißt dann: so wie in einem neuen Spiel.
   Würde das Leere übernommen, griffe später etwas hinein, zum Beispiel die Flut in Kapitel 5 in Kassen, die es nicht gibt */
function geldHeil(g) { g = g || {}; if (!g.kassen) { g.kassen = {}; } if (!g.verlauf) { g.verlauf = []; } if (typeof g.stufe !== 'number') { g.stufe = 1; } if (typeof g.glas !== 'number') { g.glas = 0; } if (typeof g.buch !== 'number') { g.buch = 0; } if (g.art === undefined) { g.art = null; } return g; }
function laden2(s) {
  var k; spielNeu(s.spiel.insel); platzNr = s.nr; for (k in s.spiel) { if (s.spiel[k] !== null) { spiel[k] = s.spiel[k]; } } for (k in s.aussehen) { aussehen[k] = s.aussehen[k]; } if (!s.aussehen.rolli) { delete aussehen.rolli; }
  tasche = s.tasche; leiste = s.leiste; if (!s.spiel.entdeckt) { spiel.entdeckt = {}; for (k in tasche) { spiel.entdeckt[k] = 1; } } for (k in s.geld) { if (s.geld[k] !== null) { geld[k] = s.geld[k]; } } geldHeil(geld); truhen = s.truhen || {}; andere = s.andere || {};
  weltAuspacken(s.welt); bettenStand = null;
  hinstellen(ich, s.ich[0], s.ich[2], s.ich[1]); ich.reitet = D().reitet ? 1 : 0; taschenNeu = true; spiel.vorlesen = leseWunsch(spiel.vorlesen);
}
/* Töne, Musik und Vorlesen merkt sich das Gerät getrennt vom Spielstand. Beim Vorlesen nur, was jemand selbst gewählt hat, sonst gilt je nach Alter etwas anderes */
function merken(was, wert) { var l = lager(); if (l) { try { l.setItem(SPEICHER + '-' + was, String(wert)); } catch (e) { } } }
function merkeWunsch() { merken('ton', laut ? 1 : 0); merken('lied', musikWunsch ? 1 : 0); }
/* spiel.vorlesen: 0 nur auf Tippen, 1 alles von selbst, 2 nur Gespräche von selbst. In alten Spielständen steht true oder false */
function vorlesenAuf(n) { spiel.vorlesen = n; merken('lesen', n); if (n) { vorlesen([['zwick', n === 2 ? 'Ich lese dir jedes Gespräch vor.' : 'Ich lese dir alles vor.']]); } else { schweig(); } }
function leseWunsch(sonst) { var l = lager(), w = l && l.getItem(SPEICHER + '-lesen'); return +(w || sonst) || 0; }
function wunsch(was, sonst) { var l = lager(), w = l && l.getItem(SPEICHER + '-' + was); return w ? w === '1' : sonst; }

/* ---------- Sicherung als Datei ----------
   Ein Spielstand lässt sich als Textdatei herunterladen und später wieder laden, auch auf einem anderen Gerät. Ins Netz geht dabei nichts.
   Eine Datei kann von irgendwoher stammen. Deshalb wird jede vor dem Laden streng geprüft: Form, Zahlen, erlaubte Zeichen, Welt, Rucksack und Fassung.
   Danach wird sie zur Probe geladen. Erst wenn auch das klappt, kommt sie auf einen Platz.
   SICHER_TEXT: Nur solche Zeichen dürfen in Texten stehen. Spitze Klammern und Anführungszeichen fehlen mit Absicht, so kann niemand über eine Datei etwas in die Seite schmuggeln.
   Kommt in einem echten Spielstand einmal ein anderes Zeichen vor, meldet das Prüfprogramm es bei jedem Speichern */
var SICHERUNG = 'insel-ohne-geld', SICHER_GROESSE = 6000000, SICHER_TEXT = /^[0-9A-Za-zÄÖÜäöüß #,.!?:_+\-„“’…]*$/, SICHER_NAME = /^[A-Za-z0-9_.]{1,40}$/, FARBWERT = /^#[0-9A-Fa-f]{6}$/;
var SICHERFEHLER = { fremd: 'Das ist keine Sicherung von diesem Spiel.', kaputt: 'Diese Sicherung ist beschädigt. Sie lässt sich leider nicht laden.', version: 'Diese Sicherung passt nicht zu dieser Fassung des Spiels.', ab15: 'Dieser Spielstand gehört zur Fassung ab 15 Jahren. Hier lässt er sich nicht laden.' };
function standName(s) { return 'Tag ' + s.spiel.tag + (s.spiel.frei ? ', freies Spiel' : ', Kapitel ' + (s.spiel.kapitel + 1)); }
function ohneNr(s) { var k, n = {}; for (k in s) { if (k !== 'nr') { n[k] = s[k]; } } return n; }
function sicherungText(s) { return JSON.stringify({ hinweis: 'Spielstand von „Die Insel ohne Geld“. Wieder laden: im Spiel auf der Startseite unter „Spielstand sichern oder laden“. Bitte nichts darin ändern.', was: SICHERUNG, v: VERSION, fassung: MIT_KAMPF ? 'bitucation' : 'kinderseite', wann: Date.now(), stand: ohneNr(s) }); }
function sicherungName(s) { return 'insel-ohne-geld-tag-' + s.spiel.tag + (s.spiel.frei ? '-freies-spiel' : '-kapitel-' + (s.spiel.kapitel + 1)) + '.txt'; }
/* Herunterladen: ein unsichtbarer Verweis auf die Datei im Speicher, den das Spiel selbst antippt */
function sicherungGeben(s) {
  var u, a; try { u = window.URL.createObjectURL(new window.Blob([sicherungText(s)], { type: 'text/plain;charset=utf-8' })); a = document.createElement('a'); a.href = u; a.download = sicherungName(s); a.style.display = 'none'; document.body.appendChild(a); a.click(); document.body.removeChild(a); window.setTimeout(function () { window.URL.revokeObjectURL(u); }, 30000); return true; } catch (e) { return false; }
}
/* Datei aussuchen lassen und als Text lesen. danach bekommt den Text, bei einem Fehler null */
function sicherungWaehlen(danach) {
  var e = document.createElement('input'); e.type = 'file'; e.accept = '.txt,text/plain'; e.style.display = 'none'; e.setAttribute('aria-hidden', 'true');
  e.addEventListener('change', function () { var f = e.files && e.files[0], r; if (e.parentNode) { e.parentNode.removeChild(e); } if (!f) { return; } if (f.size > SICHER_GROESSE) { danach(null); return; } r = new window.FileReader(); r.onload = function () { danach(String(r.result || '')); }; r.onerror = function () { danach(null); }; r.readAsText(f); });
  document.body.appendChild(e); e.click();
}
function istGanz(n, a, b) { return typeof n === 'number' && isFinite(n) && Math.floor(n) === n && n >= a && n <= b; }
function istObjekt(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
function fehlt(o) { return o === undefined || o === null; }
/* Nur Zahlen, Ja und Nein, harmlose Texte, Listen und einfache Objekte. zahl zählt mit, damit eine riesige Datei nicht ewig rechnet */
function sicherSauber(o, tiefe, zahl) {
  var k, i; if (tiefe > 12 || ++zahl.n > 600000) { return false; } if (o === null || typeof o === 'boolean') { return true; } if (typeof o === 'number') { return isFinite(o); } if (typeof o === 'string') { return SICHER_TEXT.test(o); }
  if (Array.isArray(o)) { for (i = 0; i < o.length; i++) { if (!sicherSauber(o[i], tiefe + 1, zahl)) { return false; } } return true; } if (typeof o !== 'object') { return false; }
  for (k in o) { if (!Object.prototype.hasOwnProperty.call(o, k) || !SICHER_NAME.test(k) || k === '__proto__' || k === 'constructor' || k === 'prototype' || !sicherSauber(o[k], tiefe + 1, zahl)) { return false; } } return true;
}
/* Die veränderten Blöcke einer Welt: Abstand, Blocknummer und vielleicht eine Drehung, siehe weltPacken in inseln.js. Kein Eintrag darf außerhalb der Welt liegen oder einen Block nennen, den es nicht gibt */
function weltGueltig(s) {
  var p = 0, l, i, t, n; if (typeof s !== 'string') { return false; } if (!s) { return true; } l = s.split(',');
  for (i = 0; i < l.length; i++) { t = l[i].split('.'); if (t.length < 2 || t.length > 3 || !/^[0-9a-z]{1,6}$/.test(t[0]) || !/^[0-9a-z]{1,3}$/.test(t[1]) || (t.length === 3 && !/^[0-3]$/.test(t[2]))) { return false; } p += parseInt(t[0], 36); n = parseInt(t[1], 36); if (p >= LAGE * H || (n && !BLOCK[n])) { return false; } } return true;
}
function dingeGueltig(o) { var k; if (!istObjekt(o)) { return false; } for (k in o) { if (!DING[k] || typeof o[k] !== 'number' || o[k] < 0) { return false; } } return true; }
/* Was am Boden liegt: Ort und die Stunde, zu der es verschwindet. Bei Essen steht dahinter, von welchem Tag es ist */
function liegtGueltig(o) {
  return fehlt(o) || (Array.isArray(o) && o.length < 500 && o.every(function (q) {
    var k; if (!Array.isArray(q) || (q.length !== 4 && q.length !== 5) || !istGanz(q[0], 0, W - 1) || !istGanz(q[1], 0, H - 1) || !istGanz(q[2], 0, T - 1) || typeof q[3] !== 'number' || !(q[3] >= 0 && q[3] < 1e9)) { return false; }
    if (q.length === 5) { if (!istObjekt(q[4])) { return false; } for (k in q[4]) { if (!Object.prototype.hasOwnProperty.call(DING, k) || !istGanz(q[4][k], 0, 1e7)) { return false; } } } return true;
  }));
}
function truhenGueltig(o) { var k; if (fehlt(o)) { return true; } if (!istObjekt(o)) { return false; } for (k in o) { if (!/^\d{1,7}$/.test(k) || !dingeGueltig(o[k])) { return false; } } return true; }
function taschenGueltig(o) { var k, i, l; if (!istObjekt(o)) { return false; } for (k in o) { l = o[k]; if (!DING[k] || !Array.isArray(l)) { return false; } for (i = 0; i < l.length; i++) { if (!Array.isArray(l[i]) || typeof l[i][0] !== 'number' || l[i][0] < 0 || typeof l[i][1] !== 'number') { return false; } } } return true; }
function zahlenListen(o) { return fehlt(o) || (Array.isArray(o) && o.every(function (q) { return Array.isArray(q) && q.every(function (n) { return typeof n === 'number'; }); })); }
/* Was nachwächst: Ort, dann Art und Tag. Die Art ist eine Blocknummer oder ein kurzer Name */
function wuchsGueltig(o) { return fehlt(o) || (Array.isArray(o) && o.every(function (q) { return Array.isArray(q) && q.length < 9 && istGanz(q[0], 0, W - 1) && istGanz(q[1], 0, H - 1) && istGanz(q[2], 0, T - 1) && q.every(function (n) { return typeof n === 'number' || (typeof n === 'string' && n.length < 30); }); })); }
function geldGueltig(g) {
  var k; if (!istObjekt(g) || (!fehlt(g.art) && ['muschel', 'perle', 'stern', 'palmblatt', 'apfel', 'brocken'].indexOf(g.art) < 0) || (!fehlt(g.kassen) && !istObjekt(g.kassen)) || !zahlenListen(g.verlauf)) { return false; }
  for (k in g.kassen || {}) { if (typeof g.kassen[k] !== 'number') { return false; } } return ['basis', 'stufe', 'glas', 'buch'].every(function (q) { return fehlt(g[q]) || typeof g[q] === 'number'; });
}
function andereGueltig(o) {
  var k, a; if (fehlt(o)) { return true; } if (!istObjekt(o)) { return false; }
  for (k in o) { a = o[k]; if (!INSELN[+k] || !/^\d$/.test(k) || !istObjekt(a) || !weltGueltig(a.welt) || !truhenGueltig(a.truhen) || (!fehlt(a.geld) && !geldGueltig(a.geld)) || !wuchsGueltig(a.wuchs) || !wuchsGueltig(a.nachwuchs) || !liegtGueltig(a.liegt) || (!fehlt(a.tag) && typeof a.tag !== 'number')) { return false; } } return true;
}
/* Stimmt die Form eines Spielstands? Gibt '' zurück oder den Namen des Fehlers */
function standFehler(s) {
  var p = s && s.spiel, a = s && s.aussehen, k;
  if (!istObjekt(s) || s.v !== VERSION || typeof s.wann !== 'number' || !sicherSauber(s, 0, { n: 0 }) || !istObjekt(p) || !istObjekt(a)) { return 'kaputt'; }
  if (!istGanz(p.tag, 1, 1e7) || !istGanz(p.kapitel, 0, KAPITEL.length) || !istGanz(p.schritt, 0, 60) || !istGanz(p.insel, 0, INSELN.length - 1) || typeof p.uhr !== 'number' || p.uhr < 0 || p.uhr > 24.5 || ['k', 'g', 'e'].indexOf(p.stufe) < 0 || !istObjekt(p.daten)) { return 'kaputt'; }
  if (p.stufe === 'e' && !MIT_KAMPF) { return 'ab15'; }
  if ((!fehlt(p.frei) && typeof p.frei !== 'boolean' && !istGanz(p.frei, 0, 2)) || (!fehlt(p.gelernt) && !(Array.isArray(p.gelernt) && p.gelernt.every(function (n) { return istGanz(n, 0, LERNKARTEN.length - 1); }))) || !wuchsGueltig(p.wuchs) || !wuchsGueltig(p.nachwuchs) || !liegtGueltig(p.liegt) || (!fehlt(p.entdeckt) && !istObjekt(p.entdeckt))) { return 'kaputt'; }
  for (k in p.entdeckt || {}) { if (!DING[k]) { return 'kaputt'; } }
  if (!Array.isArray(s.ich) || s.ich.length !== 3 || !istGanz(s.ich[0], 0, W - 1) || !istGanz(s.ich[1], 0, H - 1) || !istGanz(s.ich[2], 0, T - 1)) { return 'kaputt'; }
  if (['haut', 'haar', 'kleid', 'rand', 'hose', 'kappe'].some(function (q) { return !FARBWERT.test(a[q]); }) || !ARTNAME[a.art] || (!fehlt(a.rolli) && typeof a.rolli !== 'boolean' && !istGanz(a.rolli, 0, 1))) { return 'kaputt'; }
  if (!taschenGueltig(s.tasche) || !Array.isArray(s.leiste) || s.leiste.some(function (d) { return !DING[d]; }) || !geldGueltig(s.geld) || !truhenGueltig(s.truhen) || !weltGueltig(s.welt) || !andereGueltig(s.andere)) { return 'kaputt'; }
  return '';
}
/* Aus dem Text einer Datei wird ein Spielstand oder ein Fehler */
function sicherungLesen(text) {
  var o, f; if (typeof text !== 'string' || !text || text.length > SICHER_GROESSE) { return { fehler: 'fremd' }; } try { o = JSON.parse(text); } catch (e) { return { fehler: 'fremd' }; }
  if (!istObjekt(o) || o.was !== SICHERUNG || !istObjekt(o.stand)) { return { fehler: 'fremd' }; } if (o.v !== VERSION || o.stand.v !== VERSION) { return { fehler: typeof o.v === 'number' && typeof o.stand.v === 'number' ? 'version' : 'kaputt' }; }
  f = standFehler(o.stand); return f ? { fehler: f } : { stand: ohneNr(o.stand) };
}
/* Zur Probe laden. Wirft das Spiel dabei einen Fehler, ist die Datei nichts für uns. Danach steht wieder der Anfang da */
function sicherungProbe(s) { var gut = true, kopie; try { kopie = JSON.parse(JSON.stringify(s)); kopie.nr = 0; laden2(kopie); } catch (e) { gut = false; } zumAnfang(); return gut; }
function sicherungAblegen(s, nr) { var l = lager(), n = ohneNr(s); if (!l || !istGanz(nr, 1, 3)) { return false; } n.wann = Date.now(); try { l.setItem(SPEICHER + '-' + nr, JSON.stringify(n)); return true; } catch (e) { return false; } }
