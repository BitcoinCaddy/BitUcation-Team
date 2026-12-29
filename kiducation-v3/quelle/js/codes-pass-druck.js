/* Bildercode: Je weiter die Reise geht, desto länger wird er. Vier Bilder für die erste Insel, fünf mit der zweiten,
   sechs mit der dritten, sieben mit der Sternenwelt. Das erste Bild verrät die Länge.
   Vier und fünf Bilder rechnen genau wie in v2.0, alte Codes bleiben also gültig.
   Sechs und sieben Bilder sind eine Zahl im 24er-System, die immer durch 25 teilbar ist. So fällt jedes einzelne falsche
   Bild auf und jedes Mal, wenn zwei Nachbarn vertauscht sind. Reihenfolge in CODE nie ändern, sonst gelten alte Codes nicht mehr. */
var CODE = ['muschel', 'apfel', 'fisch', 'stern', 'boot', 'palme', 'krebs', 'sonne', 'schluessel', 'krone', 'eis', 'ball', 'haus', 'hammer', 'wolke', 'brief', 'rakete', 'blitz', 'mond', 'herz', 'pilz', 'kaktus', 'schirm', 'drachen'];
var CODENAME = ['Muschel', 'Apfel', 'Fisch', 'Stern', 'Boot', 'Palme', 'Krebs', 'Sonne', 'Schlüssel', 'Krone', 'Eis', 'Ball', 'Haus', 'Hammer', 'Wolke', 'Brief', 'Rakete', 'Blitz', 'Mond', 'Herz', 'Pilz', 'Kaktus', 'Schirm', 'Drachen'];
/* Länge: [Basis, erstes Bild ab, Anzahl Orte] */
var CODEART = { 4: [8, 0, 6], 5: [16, 8, 12], 6: [24, 16, 18], 7: [24, 19, 24] };
var ZAHLWORT = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben'];
function pruefzahl(n) { return (n * 11 + 7) % 32; }
function pruefzahl2(n) { return (n * 2 + 17) % 61; }
function bits(ab, bis) { var n = 0, i; for (i = ab; i < bis; i++) { if (S.fertig[i]) { n += 1 << (i - ab); } } return n; }
/* Kleinste durch 25 teilbare Zahl, deren erstes Bild die Länge l anzeigt */
function codeStart(l) { return Math.ceil(CODEART[l][1] * Math.pow(24, l - 1) / 25) * 25; }
function macheCode() {
  var alt = gross() ? 1 : 0, l = anzahl(3) ? 7 : anzahl(2) ? 6 : anzahl(1) ? 5 : 4, a = CODEART[l], n = alt * Math.pow(2, a[2]) + bits(0, a[2]), v, c = [], i;
  v = l === 4 ? n * 32 + pruefzahl(n) : l === 5 ? 524288 + n * 64 + pruefzahl2(n) : codeStart(l) + n * 25;
  for (i = 0; i < l; i++) { c.unshift(v % a[0]); v = Math.floor(v / a[0]); }
  return c;
}
function codeLaenge(c) { return !c.length || c[0] < 8 ? 4 : c[0] < 16 ? 5 : c[0] < 19 ? 6 : 7; }
function leseCode(c) {
  var l = codeLaenge(c), a = CODEART[l], v = 0, n, i;
  if (c.length !== l) { return false; }
  for (i = 0; i < l; i++) { if (c[i] >= a[0]) { return false; } v = v * a[0] + c[i]; }
  if (l === 4) { n = v >> 5; if ((v & 31) !== pruefzahl(n)) { return false; } }
  else if (l === 5) { v -= 524288; n = v >> 6; if ((v & 63) !== pruefzahl2(n)) { return false; } }
  else { v -= codeStart(l); n = v / 25; if (v < 0 || v % 25 || n >= Math.pow(2, a[2] + 1)) { return false; } }
  S.stufe = Math.floor(n / Math.pow(2, a[2])) % 2 ? 'g' : 'k'; S.gewaehlt = true; S.fertig = nullen(); S.weit = nullen(); S.insel = 0;
  for (i = 0; i < a[2]; i++) { S.fertig[i] = n >> i & 1; if (S.fertig[i]) { S.insel = inselVon(i); } }
  return true;
}
/* Lange Ortsnamen dürfen auf schmalen Handys mit Trennstrich umbrechen */
function trennbar(ort) { return ort.replace(/(stube|mond|hafen|planet|warte|platz|turm|stand|haus|station|hof|höhle|statt)$/, '\u00AD$1'); }
function pass() {
  var n = alle(), k = x('div.kid-seite'), c = macheCode(), ein = [], platz = x('div.kid-code'), melde = x('div'), voll = INSELN.map(function (I, i) { return i; }).filter(function (i) { return anzahl(i) === 6; });
  k.appendChild(x('h3.kid-fokus', { tabindex: '-1' }, 'Dein Entdeckerpass'));
  INSELN.forEach(function (I, ins) {
    var stempel = x('div.kid-pass'), i;
    for (i = ins * 6; i < ins * 6 + 6; i++) { stempel.appendChild(x('div' + (S.fertig[i] ? '.kid-an' : ''), {}, [b(I.schatz), trennbar(E[i].ort)])); }
    k.appendChild(x('h4.kid-passname', {}, [I.name, x('span', {}, anzahl(ins) + ' von 6')])); k.appendChild(stempel);
  });
  if (voll.length) {
    var name = x('input.kid-eingabe', { type: 'text', maxlength: '30', id: 'bitu-kid-name', autocomplete: 'off', placeholder: 'Dein Vorname' });
    k.appendChild(x('div.kid-feld.kid-sand', { style: 'margin-bottom:1rem' }, [x('h4', {}, voll.length > 1 ? 'Deine Urkunden sind fertig!' : 'Deine Urkunde ist fertig!'), x('label', { 'for': 'bitu-kid-name', style: 'display:block;margin-bottom:.4rem' }, 'Schreib deinen Vornamen hinein. Er bleibt auf diesem Gerät und wird nirgendwohin geschickt.'), name,
      x('div.kid-reihe', {}, voll.map(function (i) { return knopf(voll.length > 1 ? 'Urkunde ' + INSELN[i].name + ' drucken' : 'Urkunde drucken', function () { urkunde(name.value, i); }, false, INSELN[i].schatz); })
        .concat(voll.length === INSELN.length ? knopf('Große Urkunde drucken', function () { urkunde(name.value, -1); }, false, 'krone') : []))]));
  }
  function maleEin() {
    leer(platz); var j, l = codeLaenge(ein); for (j = 0; j < l; j++) { platz.appendChild(ein[j] != null ? b(CODE[ein[j]]) : x('span.kid-platz')); }
  }
  maleEin();
  k.appendChild(x('div.kid-zwei', {}, [
    x('div.kid-feld', {}, [x('h4', {}, 'Später weitermachen'), x('p', {}, n ? 'Diese Seite merkt sich nichts. Mal dir deshalb diese ' + ZAHLWORT[c.length] + ' Bilder ab. Damit geht es beim nächsten Mal weiter.' : 'Wenn du den ersten Ort geschafft hast, bekommst du hier deinen Bildercode.'),
      n ? x('div.kid-code', { role: 'img', 'aria-label': 'Bildercode: ' + c.map(function (q) { return CODENAME[q]; }).join(', ') }, c.map(function (q) { return b(CODE[q]); })) : null,
      n ? x('p', {}, c.map(function (q) { return CODENAME[q]; }).join(', ')) : null]),
    x('div.kid-feld', {}, [x('h4', {}, 'Bildercode eingeben'), platz, x('div.kid-code.kid-tasten', {}, CODE.map(function (q, j) {
      return x('button', { 'aria-label': CODENAME[j], klick: function () {
        leer(melde); if (ein.length === codeLaenge(ein) && ein.length) { ein = []; } ein.push(j); maleEin(); ton('tipp');
        if (ein.length === codeLaenge(ein)) { if (leseCode(ein)) { ton('fest'); zeige('karte'); } else { ton('fast'); melde.appendChild(antwort('hinweis', 'Dieser Code passt nicht. Schau noch einmal genau hin und tippe ihn neu ein.')); ein = []; maleEin(); } }
      } }, b(CODE[j]));
    })), melde])
  ]));
  return k;
}
function woerter() {
  return x('div.kid-seite', {}, [x('h3.kid-fokus', { tabindex: '-1' }, 'Geldwörter'), x('p', { style: 'margin-top:.4rem' }, 'Tippe auf ein Wort und lies, was es bedeutet.'),
    x('div.kid-woerter', {}, WOERTER.filter(function (w) { return gross() || w[2] === 'k'; }).map(function (w) { return x('details', {}, [x('summary', {}, w[0]), x('p', {}, w[1])]); }))]);
}

/* Die Hausschrift kommt mit ins Druckfenster. Sonst druckt der Browser mit einer breiteren Ersatzschrift und Blätter laufen auf eine zweite Seite. */
function schriftMit(d) {
  var alle = document.querySelectorAll('style'), i, st, r;
  for (i = 0; i < alle.length; i++) {
    r = alle[i].textContent.match(/@font-face\s*\{[^}]*Space Grotesk[^}]*\}/g);
    if (r) { st = d.createElement('style'); st.textContent = r.join(''); d.head.appendChild(st); return; }
  }
}
/* Passt ein Blatt trotzdem nicht auf die Seite, wird es ein wenig kleiner. hoechstens: Millimeter, die auf eine Seite passen */
function passeAn(d, blattEl, hoechstens) {
  function miss() { var h = blattEl.getBoundingClientRect().height / 96 * 25.4; if (h > hoechstens) { blattEl.style.zoom = Math.floor(hoechstens * 100 / h) / 100; } }
  if (d.fonts && d.fonts.ready) { d.fonts.ready.then(miss); } else { miss(); }
}
function druckfenster(titel, quer, inhalt) {
  var w = window.open('', '_blank'), d, st, t;
  if (!w) { buehne.firstChild.appendChild(antwort('hinweis', 'Dein Browser hat das Druckfenster blockiert. Bitte einen Erwachsenen, es zu erlauben.')); return; }
  d = w.document; d.title = titel; schriftMit(d);
  st = d.createElement('style');
  st.textContent = '@page{size:A4 ' + (quer ? 'landscape' : 'portrait') + ';margin:12mm}*{box-sizing:border-box}body{font-family:"Space Grotesk",system-ui,sans-serif;color:#12303A;margin:0;padding:16px;-webkit-print-color-adjust:exact;print-color-adjust:exact}h1{font-size:30px;margin:0 0 6px}h2{font-size:19px;margin:18px 0 8px}p{font-size:17px;line-height:1.45;margin:0 0 8px}.f{border:2.500px solid #1C8C94;border-radius:16px;height:' + (quer ? '100' : '205') + 'px}.k{display:flex;gap:16px;align-items:center}.u{text-align:center;border:10px solid #1C8C94;outline:4px solid #FFC93C;outline-offset:-20px;border-radius:26px;padding:34px 40px;background:#FFFBF3;min-height:182mm;display:flex;flex-direction:column;justify-content:center}.u h1{font-size:52px;margin:4px 0}.u p{font-size:22px;text-wrap:balance}.u .n{font-size:50px;font-weight:700;color:#A8420A;margin:14px 0;overflow-wrap:anywhere}.r{display:flex;justify-content:center;align-items:flex-end;gap:10px;margin:14px 0}.logo svg{height:54px;width:auto;color:#0d0d0d}small{color:#4A626A;font-size:13px}button{font:inherit;font-size:18px;font-weight:700;padding:12px 26px;border:0;border-radius:14px;background:#ED7807;color:#12303A;margin-bottom:18px;cursor:pointer}@media print{button{display:none}body{padding:0}}';
  d.head.appendChild(st);
  t = d.createElement('button'); t.textContent = 'Drucken'; t.onclick = function () { w.print(); }; d.body.appendChild(t);
  inhalt(d); w.focus();
}
function dx(d, tag, klasse, text, svg) { var e = d.createElement(tag); if (klasse) { e.className = klasse; } if (text != null) { e.textContent = text; } if (svg) { e.innerHTML = svg; } return e; }
function druckFigur(id, h) { return '<svg viewBox="0 0 100 172" height="' + h + '">' + figurInhalt(id, 'froh', 'hoch') + '</svg>'; }
function arbeitsblatt(i) {
  druckfenster('KidUcation Arbeitsblatt ' + (i + 1), false, function (d) {
    var st = d.createElement('style'), k = d.createElement('div'); st.textContent = BLATTSTIL; d.head.appendChild(st);
    k.innerHTML = blatt(i); d.body.appendChild(k); passeAn(d, k.firstChild, 272);
  });
}
var GROSSE_URKUNDE = { wer: [['klunker', 150], ['mila', 130], ['tilda', 140], ['ben', 130], ['plapper', 130], ['blip', 140]],
  k: 'hat alle 24 Orte entdeckt und ist jetzt ein echter Geld-Entdecker!',
  g: 'hat alle 24 Orte entdeckt und kann jetzt bei Geld mitreden: vom Tauschen bis zu den Sternen.' };
/* ins -1 ist die große Urkunde für alle Gebiete zusammen */
function urkunde(name, ins) {
  druckfenster('KidUcation Urkunde', true, function (d) {
    var U = ins < 0 ? GROSSE_URKUNDE : INSELN[ins].urkunde;
    var u = dx(d, 'div', 'u'), r = dx(d, 'div', 'r', null, U.wer.map(function (w) { return druckFigur(w[0], w[1] * 1.15); }).join(''));
    u.appendChild(dx(d, 'div', 'logo', null, LOGO_KID)); u.appendChild(dx(d, 'h1', '', ins < 0 ? 'Große Urkunde' : 'Urkunde')); u.appendChild(dx(d, 'p', '', ins < 0 ? 'Alle Inseln und alle Sterne gratulieren' : 'Die ganze ' + INSELN[ins].name + ' gratuliert')); u.appendChild(dx(d, 'div', 'n', (name || '').trim() || '____________________'));
    u.appendChild(r); u.appendChild(dx(d, 'p', '', gross() ? U.g : U.k));
    u.appendChild(dx(d, 'p', '', new Date().toLocaleDateString('de-DE'))); d.body.appendChild(u); passeAn(d, u, 185);
  });
}

