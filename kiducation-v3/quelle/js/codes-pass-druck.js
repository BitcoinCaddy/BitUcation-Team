var CODE = ['muschel', 'apfel', 'fisch', 'stern', 'boot', 'palme', 'krebs', 'sonne', 'schluessel', 'krone', 'eis', 'ball', 'haus', 'hammer', 'wolke', 'brief'];
var CODENAME = ['Muschel', 'Apfel', 'Fisch', 'Stern', 'Boot', 'Palme', 'Krebs', 'Sonne', 'Schlüssel', 'Krone', 'Eis', 'Ball', 'Haus', 'Hammer', 'Wolke', 'Brief'];
function pruefzahl(n) { return (n * 11 + 7) % 32; }
function pruefzahl2(n) { return (n * 2 + 17) % 61; }
function bits(ab, bis) { var n = 0, i; for (i = ab; i < bis; i++) { if (S.fertig[i]) { n += 1 << (i - ab); } } return n; }
function macheCode() {
  var alt = gross() ? 1 : 0, n, v;
  if (!anzahl(1)) { n = alt * 64 + bits(0, 6); v = n * 32 + pruefzahl(n); return [v >> 9 & 7, v >> 6 & 7, v >> 3 & 7, v & 7]; }
  n = alt * 4096 + bits(0, 12); v = 524288 + n * 64 + pruefzahl2(n); return [v >> 16 & 15, v >> 12 & 15, v >> 8 & 15, v >> 4 & 15, v & 15];
}
function codeLaenge(c) { return c.length && c[0] > 7 ? 5 : 4; }
function leseCode(c) {
  var lang = codeLaenge(c) === 5, v = 0, n, i;
  for (i = 0; i < c.length; i++) { if (!lang && c[i] > 7) { return false; } v = v * (lang ? 16 : 8) + c[i]; }
  if (lang) { v -= 524288; n = v >> 6; if ((v & 63) !== pruefzahl2(n)) { return false; } } else { n = v >> 5; if ((v & 31) !== pruefzahl(n)) { return false; } }
  S.stufe = n & (lang ? 4096 : 64) ? 'g' : 'k'; S.gewaehlt = true; S.fertig = nullen(); S.weit = nullen();
  for (i = 0; i < (lang ? 12 : 6); i++) { S.fertig[i] = n >> i & 1; }
  S.insel = anzahl(1) ? 1 : 0; return true;
}
function pass() {
  var n = anzahl(0) + anzahl(1), k = x('div.kid-seite'), c = macheCode(), ein = [], platz = x('div.kid-code'), melde = x('div'), voll = [0, 1].filter(function (i) { return anzahl(i) === 6; });
  k.appendChild(x('h3.kid-fokus', { tabindex: '-1' }, 'Dein Entdeckerpass'));
  INSELN.forEach(function (I, ins) {
    var stempel = x('div.kid-pass'), i;
    for (i = ins * 6; i < ins * 6 + 6; i++) { stempel.appendChild(x('div' + (S.fertig[i] ? '.kid-an' : ''), {}, [b(I.schatz), E[i].ort])); }
    k.appendChild(x('h4.kid-passname', {}, [I.name, x('span', {}, anzahl(ins) + ' von 6')])); k.appendChild(stempel);
  });
  if (voll.length) {
    var name = x('input.kid-eingabe', { type: 'text', maxlength: '30', id: 'bitu-kid-name', autocomplete: 'off', placeholder: 'Dein Vorname' });
    k.appendChild(x('div.kid-feld.kid-sand', { style: 'margin-bottom:1rem' }, [x('h4', {}, voll.length > 1 ? 'Deine Urkunden sind fertig!' : 'Deine Urkunde ist fertig!'), x('label', { 'for': 'bitu-kid-name', style: 'display:block;margin-bottom:.4rem' }, 'Schreib deinen Vornamen hinein. Er bleibt auf diesem Gerät und wird nirgendwohin geschickt.'), name,
      x('div.kid-reihe', {}, voll.map(function (i) { return knopf(voll.length > 1 ? 'Urkunde ' + INSELN[i].name + ' drucken' : 'Urkunde drucken', function () { urkunde(name.value, i); }, false, INSELN[i].schatz); }))]));
  }
  function maleEin() {
    leer(platz); var j, l = codeLaenge(ein); for (j = 0; j < l; j++) { platz.appendChild(ein[j] != null ? b(CODE[ein[j]]) : x('span.kid-platz')); }
  }
  maleEin();
  k.appendChild(x('div.kid-zwei', {}, [
    x('div.kid-feld', {}, [x('h4', {}, 'Später weitermachen'), x('p', {}, n ? 'Diese Seite merkt sich nichts. Mal dir deshalb diese ' + (c.length === 5 ? 'fünf' : 'vier') + ' Bilder ab. Damit geht es beim nächsten Mal weiter.' : 'Wenn du die erste Muschel oder Feder hast, bekommst du hier deinen Bildercode.'),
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

function druckfenster(titel, quer, inhalt) {
  var w = window.open('', '_blank'), d, st, t;
  if (!w) { buehne.firstChild.appendChild(antwort('hinweis', 'Dein Browser hat das Druckfenster blockiert. Bitte einen Erwachsenen, es zu erlauben.')); return; }
  d = w.document; d.title = titel;
  st = d.createElement('style');
  st.textContent = '@page{size:A4 ' + (quer ? 'landscape' : 'portrait') + ';margin:12mm}*{box-sizing:border-box}body{font-family:"Space Grotesk",system-ui,sans-serif;color:#12303A;margin:0;padding:16px;-webkit-print-color-adjust:exact;print-color-adjust:exact}h1{font-size:30px;margin:0 0 6px}h2{font-size:19px;margin:18px 0 8px}p{font-size:17px;line-height:1.45;margin:0 0 8px}.f{border:2.500px solid #1C8C94;border-radius:16px;height:' + (quer ? '100' : '205') + 'px}.k{display:flex;gap:16px;align-items:center}.u{text-align:center;border:10px solid #1C8C94;outline:4px solid #FFC93C;outline-offset:-20px;border-radius:26px;padding:44px 30px;background:#FFFBF3}.u h1{font-size:46px}.u .n{font-size:40px;font-weight:700;color:#A8420A;margin:16px 0;overflow-wrap:anywhere}.r{display:flex;justify-content:center;align-items:flex-end;gap:10px;margin:14px 0}.logo svg{height:54px;width:auto;color:#0d0d0d}small{color:#4A626A;font-size:13px}button{font:inherit;font-size:18px;font-weight:700;padding:12px 26px;border:0;border-radius:14px;background:#ED7807;color:#12303A;margin-bottom:18px;cursor:pointer}@media print{button{display:none}body{padding:0}}';
  d.head.appendChild(st);
  t = d.createElement('button'); t.textContent = 'Drucken'; t.onclick = function () { w.print(); }; d.body.appendChild(t);
  inhalt(d); w.focus();
}
function dx(d, tag, klasse, text, svg) { var e = d.createElement(tag); if (klasse) { e.className = klasse; } if (text != null) { e.textContent = text; } if (svg) { e.innerHTML = svg; } return e; }
function druckFigur(id, h) { return '<svg viewBox="0 0 100 172" height="' + h + '">' + figurInhalt(id, 'froh', 'hoch') + '</svg>'; }
function arbeitsblatt(i) {
  druckfenster('KidUcation Arbeitsblatt ' + (i + 1), false, function (d) {
    var st = d.createElement('style'), k = d.createElement('div'); st.textContent = BLATTSTIL; d.head.appendChild(st);
    k.innerHTML = blatt(i); d.body.appendChild(k);
  });
}
function urkunde(name, ins) {
  druckfenster('KidUcation Urkunde', true, function (d) {
    var wer = ins ? [['noa', 134], ['rosa', 150], ['mila', 130], ['tarik', 150], ['ben', 130], ['plapper', 150]] : [['mila', 130], ['ada', 150], ['ben', 130], ['jonte', 150], ['lin', 130], ['wolle', 150]];
    var u = dx(d, 'div', 'u'), r = dx(d, 'div', 'r', null, wer.map(function (w) { return druckFigur(w[0], w[1]); }).join(''));
    u.appendChild(dx(d, 'div', 'logo', null, LOGO_KID)); u.appendChild(dx(d, 'h1', '', 'Urkunde')); u.appendChild(dx(d, 'p', '', 'Die ganze ' + INSELN[ins].name + ' gratuliert')); u.appendChild(dx(d, 'div', 'n', (name || '').trim() || '____________________'));
    u.appendChild(r); u.appendChild(dx(d, 'p', '', ins ? (gross() ? 'hat alle sechs Orte entdeckt und kennt sich jetzt aus mit Gewinn, Geheimnissen, Werbetricks, Steuern, Falschgeld und Schulden.' : 'hat alle sechs Orte entdeckt und lässt sich von Käpt’n Klunker nicht mehr hereinlegen!') :
      gross() ? 'hat alle sechs Orte entdeckt und weiß jetzt, was gutes Geld ausmacht, warum Preise steigen und wer auf die Listen aufpasst.' : 'hat alle sechs Orte entdeckt und weiß jetzt richtig viel über Geld!'));
    u.appendChild(dx(d, 'p', '', new Date().toLocaleDateString('de-DE'))); d.body.appendChild(u);
  });
}

