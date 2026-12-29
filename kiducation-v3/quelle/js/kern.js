var WURZEL = document.getElementById('bitu-kid-wrap');
var APP = document.getElementById('bitu-kid-app');
if (!WURZEL || !APP || APP.getAttribute('data-an')) { return; }
APP.setAttribute('data-an', '1');

/* Alles bleibt nur im Arbeitsspeicher: keine Cookies, keine Ablage, nichts wird verschickt. */
function nullen() { return E.map(function () { return 0; }); }
var S = { stufe: 'k', fertig: nullen(), ton: false, blick: 'start', gewaehlt: false, offen: -1, weit: nullen(), insel: 0 };

/* !important auch bei einzelnen Angaben, sonst gewinnt Elementor */
function stil(e, text) { text.split(';').forEach(function (t) { var p = t.split(':'); e.style.setProperty(p[0].trim(), p[1].trim(), 'important'); }); }
function x(tag, attr, kinder) {
  var t = tag.split('.'), e = document.createElement(t[0]), k, i;
  if (t.length > 1) { e.className = t.slice(1).join(' '); }
  for (k in (attr || {})) {
    if (k === 'klick') { e.addEventListener('click', attr[k]); }
    else if (k === 'svg') { e.innerHTML = attr[k]; }
    else if (k === 'style') { stil(e, attr[k]); }
    else if (attr[k] === true) { e.setAttribute(k, ''); }
    else if (attr[k] !== false && attr[k] != null) { e.setAttribute(k, attr[k]); }
  }
  if (e.tagName === 'BUTTON') { e.type = 'button'; }
  kinder = kinder == null ? [] : (Array.isArray(kinder) ? kinder : [kinder]);
  for (i = 0; i < kinder.length; i++) {
    if (kinder[i] == null || kinder[i] === false) { continue; }
    e.appendChild(typeof kinder[i] === 'object' ? kinder[i] : document.createTextNode(String(kinder[i])));
  }
  return e;
}
function b(name, klasse) { return x('span', { svg: ic(name, klasse) }).firstChild; }
function f(id, laune, arme) { return x('span', { svg: figur(id, laune, arme) }).firstChild; }
function leer(e) { while (e.firstChild) { e.removeChild(e.firstChild); } return e; }
function misch(a) { var r = a.slice(), i, j, t; for (i = r.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = r[i]; r[i] = r[j]; r[j] = t; } return r; }
function zahl(n) { return String(Math.round(n * 100) / 100).replace('.', ','); }
function knopf(text, klick, hell, bild) { return x('button.kid-knopf' + (hell ? '.kid-hell' : ''), { klick: klick }, [bild ? b(bild) : null, x('span', {}, text)]); }
function gross() { return S.stufe === 'g'; }
function sagtWer(id) { return WER[id].name; }

var tonquelle = null;
function ton(art) {
  if (!S.ton) { return; }
  try {
    tonquelle = tonquelle || new (window.AudioContext || window.webkitAudioContext)();
    var folge = { gut: [523, 659, 784], fast: [330, 294], tipp: [440], fest: [523, 659, 784, 1047] }[art] || [440], t = tonquelle.currentTime, i, o, g;
    for (i = 0; i < folge.length; i++) {
      o = tonquelle.createOscillator(); g = tonquelle.createGain();
      o.type = 'triangle'; o.frequency.value = folge[i];
      g.gain.setValueAtTime(0.0001, t + i * 0.11); g.gain.exponentialRampToValueAtTime(0.16, t + i * 0.11 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.11 + 0.2);
      o.connect(g); g.connect(tonquelle.destination); o.start(t + i * 0.11); o.stop(t + i * 0.11 + 0.22);
    }
  } catch (e) { S.ton = false; }
}

var stimme = null;
function sucheStimme() {
  if (!('speechSynthesis' in window)) { return; }
  var v = window.speechSynthesis.getVoices(), i, vorher = !!stimme;
  for (i = 0; i < v.length; i++) { if (v[i].localService && /^de/i.test(v[i].lang)) { stimme = v[i]; break; } }
  if (stimme && !vorher) { WURZEL.classList.add('kid-kannlesen'); }
}
function still() { if (stimme) { window.speechSynthesis.cancel(); } }
function lies(text) {
  if (!stimme) { return; }
  var u = new window.SpeechSynthesisUtterance(text);
  still(); u.voice = stimme; u.lang = 'de-DE'; u.rate = 0.92;
  window.speechSynthesis.speak(u);
}
function hoerknopf(text) {
  return x('button.kid-hoeren.kid-nurstimme', { klick: function () { lies(typeof text === 'function' ? text() : text); }, 'aria-label': 'Vorlesen',
    svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="#fff"/><path d="M15.500 8.500c2 2 2 5 0 7M18 6c3.500 3.500 3.500 8.500 0 12" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>' });
}
if ('speechSynthesis' in window) {
  sucheStimme();
  if (window.speechSynthesis.addEventListener) { window.speechSynthesis.addEventListener('voiceschanged', sucheStimme); }
}

var leiste = x('div.kid-leiste'), buehne = x('div', { id: 'bitu-kid-buehne' });
APP.appendChild(leiste); APP.appendChild(buehne);

function zeichneLeiste() {
  leer(leiste);
  WURZEL.classList.toggle('kid-drin', S.blick !== 'karte' && S.blick !== 'start' && S.blick !== 'welt');
  WURZEL.classList.toggle('kid-amstart', S.blick === 'start');
  if (S.blick !== 'karte') { leiste.appendChild(x('button.kid-klein', { klick: function () { zeige('karte'); } }, '← ' + (S.blick === 'welt' ? 'Zur ' + INSELN[S.insel].name : INSELN[S.insel].zurueck))); }
  if (S.gewaehlt) { leiste.appendChild(x('button.kid-klein', { 'aria-label': 'Alter ändern, jetzt ' + (gross() ? '10 bis 14' : '6 bis 9') + ' Jahre', klick: function () { zeige('start'); } }, 'Alter: ' + (gross() ? '10 bis 14' : '6 bis 9'))); }
  leiste.appendChild(x('span.kid-leiste-luft'));
  leiste.appendChild(x('button.kid-klein', { klick: function () { zeige('pass'); } }, 'Entdeckerpass ' + (S.blick === 'welt' ? alle() + '/' + E.length : anzahl() + '/6')));
  leiste.appendChild(x('button.kid-klein', { klick: function () { zeige('woerter'); } }, 'Geldwörter'));
  leiste.appendChild(x('button.kid-klein', { 'aria-pressed': String(S.ton), klick: function () { S.ton = !S.ton; ton('gut'); zeichneLeiste(); } }, S.ton ? 'Töne an' : 'Töne aus'));
}
function setzeStufe(st) {
  if (S.stufe !== st) { S.stufe = st; S.weit = nullen(); }
  S.gewaehlt = true; ton('gut'); zeige('karte');
}
/* Startbild: erst das Alter, dann die Insel */
function start() {
  function wahl(st, wer, alter, text) {
    return x('button.kid-alter.kid-alter-' + st + (S.gewaehlt && S.stufe === st ? '.kid-gewaehlt' : ''), { klick: function () { setzeStufe(st); } }, [
      x('span.kid-alter-bild', {}, wer.map(function (w) { return f(w[0], 'froh', w[1]); })), x('strong', {}, alter), x('span', {}, text)]);
  }
  var frage = 'Wie alt bist du?';
  return x('div.kid-seite.kid-start', {}, [
    x('div.kid-startfrage', {}, [x('h3.kid-fokus', { tabindex: '-1' }, frage), hoerknopf(frage + ' Tippe links, wenn du 6 bis 9 Jahre alt bist. Tippe rechts, wenn du 10 bis 14 Jahre alt bist.')]),
    x('div.kid-alterwahl', {}, [
      wahl('k', [['mila', 'hoch'], ['ben', '']], '6 bis 9 Jahre', 'Kurze Geschichten und leichte Spiele'),
      wahl('g', [['lin', 'hoch'], ['tarik', '']], '10 bis 14 Jahre', 'Mehr Wissen und knifflige Spiele')
    ]),
    x('div.kid-reihe', { style: 'justify-content:center' }, knopf('Ich habe schon einen Bildercode', function () { zeige('pass'); }, true, 'muschel'))
  ]);
}
/* Je Gebiet sechs Orte: 0 bis 5 Muschelinsel, 6 bis 11 Papageieninsel und so weiter, in der Reihenfolge von INSELN */
function inselVon(i) { return Math.floor(i / 6); }
/* Wie viele Orte überall zusammen geschafft sind */
function alle() { return S.fertig.filter(Boolean).length; }
function anzahl(ins) { var n = 0, i, a = (ins == null ? S.insel : ins) * 6; for (i = a; i < a + 6; i++) { n += S.fertig[i] ? 1 : 0; } return n; }
function nachOben(e) {
  var o = WURZEL.getBoundingClientRect().top; geklickt = 0;
  if (e) { try { e.focus({ preventScroll: true }); } catch (err) { e.focus(); } }
  var ziel = leiste.getBoundingClientRect().top;
  if (o < 60 || ziel > window.innerHeight * 0.6) { window.scrollTo(0, window.pageYOffset + ziel - (window.innerWidth > 700 ? 150 : 92)); }
}
/* Neue Antworten und Weiter-Knöpfe rücken auf kleinen Schirmen von selbst ins Bild */
var geklickt = 0, gedrueckt = null;
function aufschrift(k) { return k.getAttribute('aria-label') || k.textContent; }
function gleichnamige(name) { return Array.prototype.filter.call(buehne.querySelectorAll('button'), function (k) { return aufschrift(k) === name; }); }
APP.addEventListener('click', function (ev) {
  var k = ev.target; geklickt = Date.now();
  while (k && k !== APP && k.tagName !== 'BUTTON') { k = k.parentNode; }
  gedrueckt = k && k !== APP && buehne.contains(k) ? { knopf: k, name: aufschrift(k), nr: gleichnamige(aufschrift(k)).indexOf(k), stelle: Array.prototype.indexOf.call(buehne.querySelectorAll('button'), k) } : null;
}, true);
function fokusFehlt() { var a = document.activeElement; return gedrueckt && !buehne.contains(gedrueckt.knopf) && (!a || a === document.body); }
/* Verschwindet der gedrückte Knopf, fällt der Fokus im Browser an den Anfang der Seite zurück. Wer mit Tastatur oder
   Vorleseprogramm spielt, landet deshalb auf dem gleichnamigen neuen Knopf, auf dem ersten Satz des neuen Inhalts oder,
   wenn auch der fehlt, auf dem Knopf, der jetzt an derselben Stelle steht */
function halteFokus(liste) {
  var k, ziel = null;
  if (!fokusFehlt()) { return; }
  k = gleichnamige(gedrueckt.name).filter(function (q) { return !q.disabled; });
  if (k.length) { ziel = k[Math.min(gedrueckt.nr, k.length - 1)]; }
  else {
    liste.forEach(function (m) {
      Array.prototype.forEach.call(m.addedNodes, function (e) {
        var s = e.nodeType !== 1 || !buehne.contains(e) ? null : /^(P|H4)$/.test(e.tagName) ? e : e.querySelector('p, h4');
        if (s && (!ziel || ziel.compareDocumentPosition(s) & 2)) { ziel = s; }
      });
    });
    if (ziel) { ziel.setAttribute('tabindex', '-1'); }
  }
  if (ziel) { gedrueckt = null; ziel.focus({ preventScroll: true }); }
  else { window.setTimeout(function () { var q; if (fokusFehlt()) { q = buehne.querySelectorAll('button:not([disabled])'); if (q.length) { q[Math.min(gedrueckt.stelle, q.length - 1)].focus({ preventScroll: true }); } gedrueckt = null; } }, 400); }
}
if (window.MutationObserver) {
  new MutationObserver(function (liste) {
    halteFokus(liste);
    if (Date.now() - geklickt > 400) { return; }
    var ziel = null;
    liste.forEach(function (m) { var i, k; for (i = 0; i < m.addedNodes.length; i++) { k = m.addedNodes[i].className; if (typeof k === 'string' && /kid-antwort|kid-weiter|kid-vergleich|kid-reihe/.test(k)) { ziel = m.addedNodes[i]; } } });
    if (!ziel) { return; }
    window.setTimeout(function () { var r = ziel.getBoundingClientRect(), h = window.innerHeight; if (r.height && r.bottom > h - 8 && r.top < h * 1.6) { window.scrollBy({ top: r.bottom - h + 24, behavior: 'smooth' }); } }, 30);
  }).observe(buehne, { childList: true, subtree: true });
}
function zeige(blick) {
  if (blick === 'karte' && !S.gewaehlt) { blick = 'start'; }
  still(); S.blick = blick; S.offen = -1; zeichneLeiste(); leer(buehne);
  var k = blick === 'start' ? start() : blick === 'karte' ? karte() : blick === 'welt' ? welt() : blick === 'pass' ? pass() : blick === 'kiste' ? kiste() : woerter();
  buehne.appendChild(k); nachOben(k.querySelector('.kid-fokus'));
}

function karte() {
  var ins = S.insel, I = INSELN[ins], ab = ins * 6, n = anzahl(), naechster = -1, i, orte = [], tipp;
  for (i = ab; i < ab + 6; i++) { if (!S.fertig[i] && naechster < 0) { naechster = i; } }
  function ort(i) {
    var gast = S.fertig[i] ? '<g transform="translate(-16 48) scale(.360)">' + figurInhalt(E[i].gast, 'froh', 'hoch') + '</g>' : '';
    return x('button.kid-ort' + (S.fertig[i] ? '.kid-fertig' : '') + (i === naechster ? '.kid-naechster' : ''), {
      klick: function () { zeigeOrt(i, 0); },
      'aria-label': (i + 1) + '. ' + E[i].ort + ': ' + E[i].titel + (S.fertig[i] ? ', geschafft' : '')
    }, [
      x('span.kid-ort-bild', { svg: '<svg viewBox="0 0 120 112" aria-hidden="true">' + LANDMARKE[i] + gast + '</svg>' }),
      x('span.kid-ort-name', {}, [S.fertig[i] ? x('span.kid-ort-zahl', { svg: ic(I.schatz) }) : x('span.kid-ort-zahl', {}, i + 1), x('span', {}, E[i].ort)])
    ]);
  }
  function extra(klasse, bild, name, klick) { return x('button.kid-ort.kid-extra.' + klasse, { klick: klick }, [x('span.kid-ort-bild', {}, b(bild)), x('span.kid-ort-name', {}, x('span', {}, name))]); }
  var feld = x('div.kid-karte.kid-insel' + ins, {}, x('div.kid-karte-bild', { svg: I.bild() }));
  for (i = ab; i < ab + 6; i++) { orte.push(ort(i)); feld.appendChild(orte[orte.length - 1]); }
  I.wege.forEach(function (w) { feld.appendChild(extra('kid-faehre', w[1], 'Zur ' + INSELN[w[0]].name, function () { reise(w[0]); })); });
  if (n > 1) { feld.appendChild(extra('kid-truhe', 'kiste', 'Schatzkiste', function () { zeige('kiste'); })); }
  feld.appendChild(lupenknopf());
  lege(feld);
  tipp = n === 0 ? I.tipp.start : n === 6 ? I.tipp.ganz :
    (n === 2 ? I.tipp.truhe : I.tipp.lob + n + ' ' + (n === 1 ? I.einer : I.viele) + I.tipp.lobende) + 'Als Nächstes: ' + E[naechster].ort + '. Du darfst aber gehen, wohin du willst.';
  return x('div', {}, [
    x('div.kid-tipp.kid-fokus', { tabindex: '-1' }, [b(I.tier), x('p', {}, tipp), hoerknopf(tipp)]), feld,
    n === 6 ? x('div.kid-seite', {}, knopf('Urkunde holen', function () { zeige('pass'); }, false, 'stern')) : null
  ]);
}
function lege(feld) {
  var I = INSELN[S.insel], nr = window.matchMedia && window.matchMedia('(max-width: 700px)').matches ? 1 : 0, p = nr ? I.hoch : I.breit, i, orte, e;
  feld = feld || buehne.querySelector('.kid-karte'); if (!feld) { return; }
  function hin(e, q) { e.style.setProperty('left', q[0] + '%', 'important'); e.style.setProperty('top', q[1] + '%', 'important'); }
  orte = feld.querySelectorAll('.kid-ort:not(.kid-extra)');
  for (i = 0; i < orte.length; i++) { hin(orte[i], p[i]); }
  e = feld.querySelectorAll('.kid-faehre'); for (i = 0; i < e.length; i++) { hin(e[i], I.wege[i][2 + nr]); }
  e = feld.querySelector('.kid-truhe'); if (e) { hin(e, I.kiste[nr]); }
}
window.addEventListener('resize', function () { if (S.blick === 'karte') { lege(); } });

var SCHRITT = ['Geschichte', 'Spiel', 'Rätsel', 'Mitmachen'];
function zeigeOrt(i, schritt) {
  still(); S.blick = 'ort'; S.offen = i; S.insel = inselVon(i); if (schritt > S.weit[i]) { S.weit[i] = schritt; }
  zeichneLeiste(); leer(buehne);
  var e = E[i], inhalt = x('div'), kopf = x('h3.kid-fokus', { tabindex: '-1' }, e.titel), reihe = x('div.kid-schritte', { role: 'group', 'aria-label': 'Schritte' }), s;
  for (s = 0; s < 4; s++) {
    (function (s) {
      reihe.appendChild(x('button' + (s <= S.weit[i] || S.fertig[i] ? '.kid-da' : ''), {
        'aria-current': s === schritt ? 'step' : null, disabled: !(s <= S.weit[i] || S.fertig[i]), klick: function () { zeigeOrt(i, s); }
      }, SCHRITT[s]));
    })(s);
  }
  buehne.appendChild(x('div.kid-seite', {}, [kopf, reihe, inhalt]));
  if (schritt === 0) { geschichte(inhalt, i); }
  else if (schritt === 1) { SPIEL[i](inhalt, function () { weiterknopf(inhalt, 'Weiter zum Rätsel', function () { zeigeOrt(i, 2); }); }); }
  else if (schritt === 2) { raetsel(inhalt, i); }
  else { mitmachen(inhalt, i); }
  nachOben(kopf);
}
function weiterknopf(wo, text, klick) {
  if (wo.querySelector('.kid-weiter')) { return; }
  var r = x('div.kid-reihe.kid-weiter', {}, knopf(text, klick)); wo.appendChild(r);
}
function geschichte(wo, i) {
  var nr = 0, seiten = E[i].seiten;
  function male() {
    leer(wo);
    var s = seiten[nr], text = (gross() && s.g) || s.k, plus = gross() ? s.plus : null, alles = (s.wer ? sagtWer(s.wer) + ' sagt: ' : '') + text + (plus ? ' ' + plus : ''), punkte = x('div.kid-punkte', { 'aria-hidden': 'true' }), j;
    for (j = 0; j < seiten.length; j++) { punkte.appendChild(x('i' + (j <= nr ? '.kid-an' : ''))); }
    wo.appendChild(x('div.kid-buehne', { svg: szene.apply(null, s.bild) }));
    wo.appendChild(x('div.kid-text', { 'aria-live': 'polite' }, [hoerknopf(alles), x('div', {}, [
      x('p' + (s.wer ? '.kid-sagt' : ''), {}, [s.wer ? x('b', {}, sagtWer(s.wer)) : null, s.wer ? '„' + text + '“' : text]),
      plus ? x('p', {}, plus) : null])]));
    wo.appendChild(x('div.kid-reihe.kid-auseinander', {}, [
      nr > 0 ? knopf('Zurück', function () { nr--; still(); male(); }, true) : x('span'), punkte,
      nr < seiten.length - 1 ? knopf('Weiter', function () { nr++; still(); ton('tipp'); male(); }) : knopf('Zum Spiel: ' + E[i].spielname, function () { zeigeOrt(i, 1); })
    ]));
  }
  male();
}
function antwort(art, texte) {
  texte = (Array.isArray(texte) ? texte : [texte]).filter(Boolean);
  return x('div.kid-antwort' + (art ? '.kid-' + art : ''), { role: 'status' }, [hoerknopf(texte.join(' ')), x('div', {}, texte.map(function (t) { return x('p', {}, t); }))]);
}
/* Arbeitsauftrag mit Vorlese-Knopf. Der Text steht in lastChild und darf sich ändern */
function aufgabe(text) { var p = x('p.kid-aufgabe', {}, text || ''); return x('div.kid-auftrag', {}, [hoerknopf(function () { return p.textContent; }), p]); }
/* Fragen nacheinander, richtige Antwort steht in den Daten immer vorn. beim(nr, sofort) meldet jede gelöste Frage.
   Die Schatzkiste nutzt auch q[3] (Art der Frage), q[4] (kleine Bilder) und Antworten mit Bild ('muschel|Muschel') */
function fragerunde(wo, fragen, schlusstext, ende, beim) {
  var nr = 0;
  function ohneBild(a) { return a.slice(a.indexOf('|') + 1); }
  function male() {
    leer(wo);
    var q = fragen[nr], richtig = q[1][0], art = q[3], bilder = art === WERBIN ? ['fragekiste'] : q[4], wahl = art === STIMMT ? STIMMT_JA : misch(q[1]), mitBild = richtig.indexOf('|') > 0, unten = x('div'), versuche = 0;
    var liste = x('div.kid-wahl' + (mitBild ? '.kid-bildwahl.kid-zu' + wahl.length : art === STIMMT ? '.kid-janein' : ''));
    wo.appendChild(x('p.kid-aufgabe', {}, ['Frage ' + (nr + 1) + ' von ' + fragen.length, art ? x('span.kid-art', {}, [b(ARTBILD[art]), art]) : null]));
    if (bilder) { wo.appendChild(x('div.kid-fragebilder', { 'aria-hidden': 'true' }, bilder.map(function (n) { return b(n); }))); }
    wo.appendChild(x('div.kid-text', {}, [hoerknopf((art === STIMMT ? art + ' ' : '') + q[0] + ' ' + wahl.map(function (a) { return ohneBild(a).replace(/[.!]$/, ''); }).join('? Oder: ') + '?'), x('p.kid-frage', { tabindex: '-1' }, q[0])]));
    wahl.forEach(function (a) {
      var kn = x('button', { klick: function () {
        if (a === richtig) {
          var alle = liste.querySelectorAll('button'), j; for (j = 0; j < alle.length; j++) { alle[j].disabled = true; }
          kn.classList.add('kid-richtig'); ton('gut'); leer(unten);
          unten.appendChild(antwort('gut', q[2])); if (beim) { beim(nr, versuche === 0); }
          var letzte = nr === fragen.length - 1, w = knopf(letzte ? schlusstext : 'Nächste Frage', function () { still(); if (letzte) { ende(); } else { nr++; male(); } });
          unten.appendChild(x('div.kid-reihe', {}, w)); w.focus({ preventScroll: true });
        } else {
          versuche++; kn.disabled = true; kn.classList.add('kid-daneben'); ton('fast'); leer(unten);
          unten.appendChild(antwort('hinweis', versuche === 1 ? 'Fast! Überleg noch einmal.' : 'Noch nicht. Du bist ganz nah dran.'));
        }
      } }, mitBild ? [b(a.split('|')[0]), x('span', {}, ohneBild(a))] : a);
      liste.appendChild(kn);
    });
    wo.appendChild(liste); wo.appendChild(unten);
    if (nr) { wo.querySelector('.kid-frage').focus({ preventScroll: true }); }
  }
  male();
}
function raetsel(wo, i) {
  fragerunde(wo, E[i].raetsel[S.stufe], INSELN[S.insel].einer + ' abholen', function () { S.fertig[i] = 1; ton('fest'); zeigeOrt(i, 3); });
}
function mitmachen(wo, i) {
  var e = E[i], n = anzahl(), I = INSELN[S.insel];
  if (S.fertig[i]) { wo.appendChild(x('div.kid-stempel', {}, [b(I.schatz), x('p', {}, n === 6 ? 'Das war die letzte ' + I.einer + '! Du hast die ganze ' + I.name + ' entdeckt.' : 'Geschafft! Diese ' + I.diese + ' gehört dir. Du hast jetzt ' + n + ' von 6.')])); }
  var ul = x('ul', {}, e.fragen.map(function (t) { return x('li', {}, t); }));
  wo.appendChild(x('div.kid-zwei', { style: 'margin-top:1.1rem' }, [
    x('div.kid-feld', {}, [x('h4', {}, 'Zum Weiterdenken'), ul, x('div.kid-reihe', {}, hoerknopf(e.fragen.join(' ')))]),
    x('div.kid-feld.kid-sand', {}, [x('h4', {}, 'Mach mit, ganz ohne Bildschirm'), x('p', {}, e.mach), x('div.kid-reihe', {}, [hoerknopf(e.mach), knopf('Arbeitsblatt drucken', function () { arbeitsblatt(i); }, true)])])
  ]));
  wo.appendChild(x('div.kid-reihe', {}, n === 6 ? knopf('Urkunde holen', function () { zeige('pass'); }, false, 'stern') : knopf('Zurück ' + I.zurueck.replace('Zur', 'zur'), function () { zeige('karte'); })));
}

function sortiere(wo, karten, toepfe, fertig) {
  var nr = 0, feld = x('div.kid-sortier'); wo.appendChild(feld);
  function male() {
    leer(feld);
    var k = karten[nr], unten = x('div', { style: 'width:100%' }), reihe = x('div.kid-toepfe');
    feld.appendChild(x('p.kid-zaehler', {}, 'Karte ' + (nr + 1) + ' von ' + karten.length));
    feld.appendChild(x('div.kid-sortkarte', {}, [b(k.b), x('span', {}, k.t)]));
    toepfe.forEach(function (t, i) {
      reihe.appendChild(knopf(t, function () {
        leer(unten);
        if (k.r.indexOf(i) >= 0) {
          ton('gut'); unten.appendChild(antwort('gut', k.w));
          var alle = reihe.querySelectorAll('button'), j; for (j = 0; j < alle.length; j++) { alle[j].disabled = true; }
          var letzte = nr === karten.length - 1, w = knopf(letzte ? 'Fertig sortiert' : 'Nächste Karte', function () { if (letzte) { leer(feld); fertig(); } else { nr++; male(); } });
          unten.appendChild(x('div.kid-reihe', { style: 'justify-content:center' }, w)); w.focus({ preventScroll: true });
        } else { ton('fast'); unten.appendChild(antwort('hinweis', 'Hm, passt das wirklich? Probier etwas anderes.')); }
      }, true));
    });
    feld.appendChild(reihe); feld.appendChild(unten);
  }
  male();
}

