/* ---------- Vorlesen ----------
   Zuerst die vorab gesprochenen Sätze aus dem Ordner stimmen/ neben dem Spiel. Dort hat jede Figur ihre eigene Stimme.
   Fehlt ein Satz oder der ganze Ordner, springt die Stimme des Geräts ein. Das Spiel läuft also auch als einzelne Datei.
   In stimmen/liste.json stehen die Pakete: [Name, Gruppe, Kapitel, Schlüssel, Länge, Schlüssel, Länge, …]. Ein Paket ist eine Datei mit vielen MP3-Stücken
   hintereinander, die Gruppe sagt, für wen: a alle, k nur 6 bis 9, g ab 10, e nur ab 15. Die Sätze ab 15 liegen im Ordner stimmen-ab15/.
   Gebaut wird der Ordner mit werkzeug/stimmen_sammeln.js und werkzeug/stimmen_sprechen.py, siehe UEBERGABE.md. */
var STIMMENORT = (document.documentElement.getAttribute('data-stimmen') || 'stimmen/' + (MIT_KAMPF ? ' stimmen-ab15/' : '')).split(' ').filter(function (o) { return o !== '-'; }), stimmen = { da: 0, wo: {}, pakete: [], daten: {}, reihe: [], warten: {}, kapitel: '' };
/* Kommt an die Adresse der Liste, damit der Browser keine veraltete aus dem Speicher nimmt. Das WordPress-Plugin gibt eine Marke mit, die sich mit den Stimmen ändert. Sonst gilt der Tag */
var STIMMENSTAND = document.documentElement.getAttribute('data-stand') || Math.floor(Date.now() / 864e5);
/* liest: was gerade vorgelesen wird, { l: Rest der Teile, stopp: hält das laufende Stück an } */
var liest = null, stimme = null, geraetKann = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);

function saubererText(t) { return String(t).replace(/\u00ad/g, '').replace(/\s+/g, ' ').replace(/^ | $/g, ''); }
function schluessel(wer, text) { var t = (hatGesicht(wer) ? wer : '') + '|' + saubererText(text), h = 2166136261, i; for (i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = (h + (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)) >>> 0; } return h.toString(36); }
/* Gesprochen und gemerkt wird Satz für Satz. So passt „Kurz.“ auch zu „Kurz. Und noch etwas mehr.“ */
function saetze(text) { return saubererText(text).replace(/([.!?…][“”"»)]*) (?=[„"»(]?[A-ZÄÖÜ0-9])(?!Jahrhundert|Becher)/g, '$1\n').split('\n'); }
function gibtStimme(wer, satz) { return stimmen.wo[schluessel(wer, satz)] || null; }
function allesGesprochen(wer, text) { return saetze(text).every(function (s) { return !!gibtStimme(wer, s); }); }
function kannVorlesen() { return stimmen.da === 2 || !!stimme; }

/* ---------- Laden ---------- */
function holen(name, art, danach) {
  var x = new XMLHttpRequest(); try { x.open('GET', name); x.responseType = art; } catch (e) { danach(null); return; }
  x.onload = function () { danach(x.status === 200 || (x.status === 0 && x.response) ? x.response : null); }; x.onerror = x.ontimeout = function () { danach(null); }; try { x.send(); } catch (f) { danach(null); }
}
/* Höchstens einen Tag alt, denn die Namen der Pakete ändern sich mit ihrem Inhalt. Fehlt eines, gibt es wohl gerade neue Stimmen: dann die Liste einmal frisch holen.
   Ob ein Paket stimmt, sagt seine Länge. WordPress schickt für fehlende Dateien nämlich gern irgendeine Seite statt einer Fehlermeldung */
function stimmenliste(frisch) {
  if ((stimmen.da && !frisch) || !/^http/.test(window.location.protocol)) { return; } var offen = STIMMENORT.length; if (!frisch) { stimmen.da = offen ? 1 : -1; }
  STIMMENORT.forEach(function (ort) {
    holen(ort + 'liste.json?t=' + (frisch ? Date.now() : STIMMENSTAND), 'text', function (t) {
      var l; try { l = JSON.parse(t); } catch (e) { l = null; } offen--;
      if (l && l.pakete) { if (frisch) { frisch = 0; stimmen.wo = {}; stimmen.pakete = []; stimmen.daten = {}; stimmen.reihe = []; stimmen.warten = {}; stimmen.kapitel = ''; } l.pakete.forEach(function (p) { var i, ab = 0, n = stimmen.pakete.length; stimmen.pakete.push({ url: ort + p[0], art: p[1], kapitel: p[2] }); for (i = 3; i < p.length; i += 2) { stimmen.wo[p[i]] = [n, ab, p[i + 1]]; ab += p[i + 1]; } stimmen.pakete[n].laenge = ab; }); stimmen.da = 2; } else if (!offen && stimmen.da === 1) { stimmen.da = -1; }
    });
  });
}
/* Ein Paket laden. Die letzten zwölf bleiben im Speicher, das sind höchstens sieben Megabyte */
function paketHolen(n, danach) {
  var d = stimmen.daten[n], w = stimmen.warten, p = stimmen.pakete[n]; if (d) { stimmen.reihe.splice(stimmen.reihe.indexOf(n), 1); stimmen.reihe.push(n); if (danach) { danach(d); } return; }
  if (w[n]) { if (danach) { w[n].push(danach); } return; } w[n] = danach ? [danach] : [];
  holen(p.url, 'arraybuffer', function (a) { var l = w[n]; delete w[n]; if (a && a.byteLength !== p.laenge) { a = null; } if (!a && !stimmen.frisch) { stimmen.frisch = 1; stimmenliste(1); } if (a && w === stimmen.warten) { stimmen.daten[n] = a; stimmen.reihe.push(n); if (stimmen.reihe.length > 12) { delete stimmen.daten[stimmen.reihe.shift()]; } } l.forEach(function (f) { f(a); }); });
}
/* Beim Vorlesen: zu Beginn eines Kapitels alles dafür holen, damit niemand auf eine Stimme warten muss. Danach die Plaudereien dieser Welt, die Kapitel 91 bis 94 */
function kapitelHolen() {
  var k = spiel.frei ? 0 : spiel.kapitel + 1, w = 91 + spiel.insel, marke = k + spiel.stufe + w; if (stimmen.kapitel === marke) { return; } stimmen.kapitel = marke;
  [k, w].forEach(function (nr) { stimmen.pakete.forEach(function (p, n) { if (p.kapitel === nr && (p.art === 'a' || p.art === (gross() ? 'g' : 'k') || (p.art === 'e' && erwachsen()))) { paketHolen(n); } }); });
}
/* Was gleich gebraucht wird, schon einmal holen */
function vorladen(teile) { if (stimmen.da === 2) { teile.forEach(function (t) { var e = gibtStimme(t[0], t[1]); if (e) { paketHolen(e[0]); } }); } }

/* ---------- Lesen ---------- */
/* teile: [[wer, Text], …]. Was gerade gelesen wird, hört dafür auf */
function inSaetzen(teile) { var l = []; teile.forEach(function (t) { saetze(t[1]).forEach(function (s) { if (s) { l.push([t[0], s]); } }); }); return l; }
function vorlesen(teile) { schweig(); teile = inSaetzen(teile); if (!teile.length) { return; } liest = { l: teile, stopp: null }; vorladen(teile); tonGeraet(true); musikLautstaerke(); leserWeiter(liest); }
function dazuLesen(teile) { if (liest) { teile = inSaetzen(teile); liest.l = liest.l.concat(teile); vorladen(teile); } else { vorlesen(teile); } }
function schweig() { var s = liest && liest.stopp; liest = null; if (s) { s(); } satzZeigen(''); musikLautstaerke(); }
/* Der Satz, der gerade gelesen wird, leuchtet. Auch der Knopf mit der Antwort, denn wer noch nicht lesen kann, muss wissen, welcher gemeint ist */
function satzSpannen(text) { var l = []; saetze(text).forEach(function (s, i) { if (i) { l.push(' '); } l.push(el('span.w-satz', {}, s)); }); return l; }
/* Der Lautsprecher: einmal tippen liest vor, noch einmal tippen hört auf. Beim ersten Mal steht dabei, wo man das einstellt */
function lautsprecher(lesen) {
  if (liest) { schweig(); if (spiel.vorlesen) { leseTipp('Es soll nichts mehr von selbst vorgelesen werden? Das stellst du im Menü bei „Ton und Vorlesen“ ein.'); } return; }
  lesen(); if (!spiel.vorlesen) { leseTipp('Im Menü bei „Ton und Vorlesen“ kannst du einstellen, dass Gespräche von selbst vorgelesen werden.'); }
}
function leseTipp(text) { if (!leseStand.tipp) { leseStand.tipp = 1; melde(text, 'sprechblase'); } }
function satzZeigen(satz) {
  var ort = redeOffen ? ui.rede : ui.fenster, l = ort.querySelectorAll('.w-satz, .w-wahl .w-knopf, .w-fensterinhalt p, .w-spruch'), i, da; [].forEach.call(document.querySelectorAll('.w-dran'), function (e) { e.classList.remove('w-dran'); }); [].forEach.call(document.querySelectorAll('.w-lesen, .w-lautlesen'), function (e) { e.classList.toggle('w-an', !!liest); }); if (!satz) { return; }
  for (i = 0; i < l.length; i++) { da = saetze(l[i].textContent).indexOf(satz) >= 0; if (da) { l[i].classList.add('w-dran'); return; } }
}
function leserWeiter(leser) {
  var t, e, fertig = false; if (liest !== leser) { return; } leser.stopp = null; t = leser.l.shift(); if (!t) { liest = null; satzZeigen(''); musikLautstaerke(); return; }
  e = ak && gibtStimme(t[0], t[1]); if (!e) { geraetLiest(leser, t); return; }
  paketHolen(e[0], function (a) { if (fertig || liest !== leser) { return; } fertig = true; if (a) { stueckLiest(leser, t, a.slice(e[1], e[1] + e[2])); } else { geraetLiest(leser, t); } });
  if (!fertig) { window.setTimeout(function () { if (!fertig && liest === leser) { fertig = true; geraetLiest(leser, t); } }, stimme ? 5000 : 20000); } /* ohne Ersatzstimme lohnt sich mehr Geduld */
}
/* Pause nach jedem Satz: Mit der Stille in der Aufnahme sind das 0,65 Sekunden, so lange wie bei echten Vorlesern. Nach einem Ausruf ist sie kürzer */
function stueckLiest(leser, t, daten) {
  var p = ak.decodeAudioData(daten, function (b) {
    var s, g, npc; if (liest !== leser) { return; } s = ak.createBufferSource(); g = ak.createGain(); s.buffer = b; g.gain.value = 1; s.connect(g); g.connect(ak.destination);
    s.onended = function () { window.setTimeout(function () { leserWeiter(leser); }, !leser.l.length ? 0 : t[1].length < 14 ? 260 : 500); }; leser.stopp = function () { s.onended = null; g.gain.setTargetAtTime(0, ak.currentTime, 0.02); s.stop(ak.currentTime + 0.12); };
    s.start(); satzZeigen(t[1]); npc = redeOffen && redeOffen.npc; if (npc && npc.id === t[0]) { npc.redetBis = zeit + b.duration; }
  }, function () { if (liest === leser) { geraetLiest(leser, t); } }); if (p && p['catch']) { p['catch'](function () { }); }
}

/* ---------- Ersatz: die Stimme des Geräts ----------
   Nur Stimmen, die auf dem Gerät selbst rechnen. Manche Browser schicken den Text sonst zu Google oder Microsoft, das wollen wir bei Kindern nicht. */
function stimmePunkte(v) {
  var n = (v.name + ' ' + v.voiceURI).toLowerCase(), p = 10; if (!/^de/i.test(v.lang) || v.localService === false || /online/.test(n)) { return 0; }
  if (/^de.de/i.test(v.lang)) { p += 2; } if (/premium|hochwertig/.test(n)) { p += 8; } else if (/enhanced|erweitert|verbessert/.test(n)) { p += 6; } else if (/siri|natural|neural|vocalizer/.test(n)) { p += 5; } else if (/google|anna|petra|markus|viktor|katja|hedda|helena/.test(n)) { p += 3; }
  if (/eloquence|espeak|pico|festival|mbrola/.test(n)) { p -= 9; } if (v['default']) { p += 1; } return p;
}
function stimmeSuchen() { var l = window.speechSynthesis.getVoices() || [], i, p, b = 0; stimme = null; for (i = 0; i < l.length; i++) { p = stimmePunkte(l[i]); if (p > b) { b = p; stimme = l[i]; } } }
if (geraetKann) { stimmeSuchen(); if (window.speechSynthesis.addEventListener) { window.speechSynthesis.addEventListener('voiceschanged', stimmeSuchen); } else { window.speechSynthesis.onvoiceschanged = stimmeSuchen; } }
/* Satz für Satz, sonst hören manche Geräte mittendrin auf */
function geraetLiest(leser, t) {
  var l = saubererText(t[1]).replace(/[„“‚‘»«]/g, '').match(/[^.!?:]+[.!?:]*/g) || [], i = 0; if (!stimme || !l.length) { window.setTimeout(function () { leserWeiter(leser); }, 0); return; }
  leser.stopp = function () { window.speechSynthesis.cancel(); };
  function weiter() { var u; if (liest !== leser) { return; } if (i >= l.length) { leserWeiter(leser); return; } u = new window.SpeechSynthesisUtterance(l[i++]); u.voice = stimme; u.lang = stimme.lang; u.rate = gross() ? 1 : 0.94; u.onend = weiter; u.onerror = function () { if (liest === leser) { i = l.length; weiter(); } }; window.speechSynthesis.speak(u); }
  window.speechSynthesis.cancel(); satzZeigen(t[1]); weiter();
}

/* ---------- Was im Spiel gelesen wird ---------- */
/* Alles Lesbare in einem Fenster: Überschrift, Absätze, Sprüche und die Antworten zum Antippen. Zahlen, Zähler und Beschriftungen bleiben weg */
function fensterText(e, l) {
  var i, n = e.childNodes, k = ' ' + (e.getAttribute('class') || '') + ' ', eigen = false, t; l = l || [];
  if (e.getAttribute('aria-hidden') === 'true' || e.tagName === 'svg' || e.style.display === 'none' || / w-schliessen | w-stempel /.test(k)) { return l; }
  if (e.tagName === 'BUTTON') { if (/ w-wahl /.test(' ' + e.parentNode.className + ' ')) { t = saubererText(e.textContent); if (t) { l.push(t); } } else if (/ w-regel | w-sorte /.test(k)) { for (i = 0; i < n.length; i++) { t = n[i].nodeType === 1 && n[i].tagName !== 'svg' ? saubererText(n[i].textContent) : ''; if (/[a-zäöüß]{3}/i.test(t)) { l.push(t); } } } return l; }
  for (i = 0; i < n.length; i++) { if (n[i].nodeType === 3 && /\S/.test(n[i].nodeValue)) { eigen = true; } }
  if (!eigen) { for (i = 0; i < n.length; i++) { if (n[i].nodeType === 1) { fensterText(n[i], l); } } return l; }
  t = saubererText(e.textContent); if ((/^(H2|H3|P)$/.test(e.tagName) || / w-spruch /.test(k)) && /[a-zäöüß]{3}/i.test(t) && !/^[^.!?]{0,24}\d von \d+[^.!?]{0,12}$/.test(t)) { l.push(t); } return l;
}
function fensterLesen() { if (fensterOffen) { fensterOffen.gelesen = {}; vorlesen(fensterText(fensterOffen.e).map(function (t) { fensterOffen.gelesen[t] = 1; return ['', t]; })); } }
/* Gespräch: erst die Figur, dann die Antworten mit der Erzählstimme */
function redeTeile(wer, text, antworten, wahl) { var l = [[wer, text]]; if (wahl) { antworten.forEach(function (a, i) { if (i) { l.push(['', 'Oder:']); } l.push(['', a[0]]); }); } return l; }
/* Wer „Alles“ gewählt hat, hört auch neue Absätze in Fenstern, neue Ziele und Meldungen. Hier nur mit den gesprochenen Sätzen, damit nie eine zweite Stimme dazwischenredet */
var leseStand = { ziel: '', t: 0, gemeldet: {} };
function leseTick(dt) {
  var f = fensterOffen, z, n, l; leseStand.t -= dt; if (!spiel.vorlesen || stimmen.da !== 2 || startAn || leseStand.t > 0) { return; } leseStand.t = 0.25; kapitelHolen(); if (+spiel.vorlesen !== 1 || (f && f.leise)) { return; }
  if (f) { /* Ändert sich ein Fenster, zum Beispiel nach einer Antwort, geht es gleich mit dem Neuen weiter */
    n = f.gelesen ? 0 : 1; if (n) { f.gelesen = {}; } l = fensterText(f.e).filter(function (t) { var neu = !f.gelesen[t]; f.gelesen[t] = 1; return neu && allesGesprochen('', t); }).map(function (t) { return ['', t]; }); if (l.length) { (n ? dazuLesen : vorlesen)(l); } return;
  }
  if (redeOffen || spielSteht()) { return; } z = zielJetzt(); if (z && z.text !== leseStand.ziel) { leseStand.ziel = z.text; if (allesGesprochen('', z.text)) { dazuLesen([['', z.text]]); } }
}
function meldungLesen(text) { if (+spiel.vorlesen === 1 && !startAn && !/^Neu im Album/.test(text) && !liest && !leseStand.gemeldet[text] && allesGesprochen('', text)) { leseStand.gemeldet[text] = 1; dazuLesen([['', text]]); } }
