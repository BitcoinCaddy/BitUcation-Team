/* Seit v3.0: Gesamtkarte zum Rauszoomen und die Reise von Gebiet zu Gebiet.
   WELTPLATZ: je Gebiet die Mitte und die Breite in Prozent, einmal für breite und einmal für schmale Schirme.
   Kommt ein neues Gebiet dazu, braucht es hier einen Platz. */
var WELTPLATZ = [
  { breit: [17.5, 71, 32], hoch: [29, 46, 56] },
  { breit: [50, 61, 32], hoch: [72, 63, 55] },
  { breit: [82.5, 71, 32], hoch: [28, 82, 55] },
  { breit: [50, 17, 62], hoch: [50, 17, 96] }
];
BILD.lupeminus = '<path d="M41 41l17 17" stroke="#8A5A3C" stroke-width="9" stroke-linecap="round"/><circle cx="27" cy="27" r="20" fill="#E4F4F7" stroke="#12303A" stroke-width="5"/><path d="M18 27h18" stroke="#CD550F" stroke-width="5" stroke-linecap="round"/>';
/* Wege zu Gebieten, die es (noch) nicht gibt, fallen weg */
INSELN.forEach(function (I) { I.wege = I.wege.filter(function (w) { return !!INSELN[w[0]]; }); });
function ruhig() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
function schmal() { return !!(window.matchMedia && window.matchMedia('(max-width: 700px)').matches); }

/* Verkleinertes Gebiet: dieselbe Karte ohne Meer dahinter, mit ihren sechs Orten */
function kleineKarte(k) {
  var I = INSELN[k], roh, s = '', i, p;
  if (I.klein) { return I.klein(); }
  roh = I.bild(); roh = roh.slice(roh.indexOf('>') + 1, roh.indexOf('</svg>')).replace(/^\s*<rect[^>]*>/, '');
  for (i = 0; i < 6; i++) { p = I.breit[i]; s += '<g transform="translate(' + (p[0] * 10 - 74) + ' ' + (p[1] * 6.2 - 84) + ') scale(1.24)">' + LANDMARKE[k * 6 + i] + '</g>'; }
  return '<svg viewBox="0 0 1000 620" aria-hidden="true">' + roh + s + '</svg>';
}
/* Weltall oben, unten die Erdkugel mit dem Meer */
function weltbild(hoch) {
  var w = hoch ? 400 : 1000, h = hoch ? 670 : 620, s = '', i, sx, sy;
  for (i = 0; i < (hoch ? 46 : 80); i++) { sx = (i * 137.5 + 31) % w; sy = (i * 89.3 + 17) % (hoch ? 250 : 330); s += '<circle cx="' + sx.toFixed(0) + '" cy="' + sy.toFixed(0) + '" r="' + (i % 5 === 0 ? 2.4 : 1.3) + '" fill="#fff" opacity="' + (i % 3 === 0 ? 0.9 : 0.5) + '"/>'; }
  function welle(px, py) { return 'M' + px + ' ' + py + 'q12-9 24 0t24 0'; }
  function wolke(px, py, m) { return '<g transform="translate(' + px + ' ' + py + ') scale(' + m + ')" fill="#fff" opacity=".85">' + WOLKE + '</g>'; }
  return '<svg class="kid-' + (hoch ? 'hoch' : 'breit') + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true"><rect width="' + w + '" height="' + h + '" fill="#14204A"/>' + s +
    (hoch ? '<ellipse cx="200" cy="640" rx="420" ry="444" fill="#2B4A86"/><ellipse cx="200" cy="646" rx="410" ry="434" fill="#7CC3E0"/><ellipse cx="200" cy="654" rx="404" ry="428" fill="#4FAFBE"/>' :
      '<ellipse cx="500" cy="900" rx="930" ry="694" fill="#2B4A86"/><ellipse cx="500" cy="908" rx="920" ry="686" fill="#7CC3E0"/><ellipse cx="500" cy="918" rx="912" ry="680" fill="#4FAFBE"/>') +
    '<path d="' + (hoch ? welle(300, 300) + welle(40, 422) + welle(326, 496) + welle(216, 590) : welle(330, 330) + welle(640, 330) + welle(330, 574) + welle(610, 590) + welle(470, 548)) + '" stroke="#8ED6DC" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<path d="' + (hoch ? 'M210 330Q300 336 306 372M250 456Q190 456 166 486M40 470Q8 300 90 176' : 'M326 440Q352 366 372 392M628 392Q650 366 676 432M880 356Q900 200 800 150') + '" fill="none" stroke="#FFF3DC" stroke-width="' + (hoch ? 5 : 7) + '" stroke-linecap="round" stroke-dasharray="' + (hoch ? '1 13' : '1 18') + '"/>' +
    (hoch ? setz('boot', 270, 306, 0.5) + setz('boot', 186, 440, 0.5) + setz('rakete', 12, 250, 0.6, 8) + wolke(296, 548, 0.7) : setz('boot', 330, 356, 0.7) + setz('boot', 636, 356, 0.7) + setz('rakete', 868, 216, 0.8, -18)) + '</svg>';
}
function welt() {
  var n = alle(), feld = x('div.kid-welt'), bild = x('div.kid-weltbild'), hier = S.insel, tipp;
  tipp = n === 0 ? 'Von hier oben siehst du alles! Fang am besten auf der Muschelinsel an. Tippe auf ein Gebiet, dann bist du dort.' :
    n === E.length ? 'Du hast wirklich alle ' + n + ' Orte entdeckt! Im Entdeckerpass wartet die große Urkunde.' : 'Du hast schon ' + n + ' von ' + E.length + ' Orten geschafft. Wohin willst du als Nächstes? Tippe es an!';
  bild.appendChild(x('div.kid-welthimmel', { svg: weltbild(false) + weltbild(true) }));
  INSELN.forEach(function (I, k) {
    var fertig = anzahl(k);
    bild.appendChild(x('button.kid-gebiet.kid-gebiet' + k + (k === hier ? '.kid-hier' : ''), {
      'aria-label': I.name + ', ' + fertig + ' von 6 Orten geschafft' + (k === hier ? '. Hier bist du gerade' : ''), klick: function () { zoomRein(bild, k); }
    }, [
      x('span.kid-gebiet-bild', { svg: kleineKarte(k) }),
      k === hier ? x('span.kid-bisthier', {}, 'Du bist hier') : null,
      x('span.kid-gebiet-name', {}, [x('strong', {}, I.name), x('span', {}, [b(fertig === 6 ? 'stern' : I.schatz), fertig + ' von 6'])])
    ]));
  });
  feld.appendChild(bild); legeWelt(feld); mitte(bild, hier); bild.classList.add('kid-raus');
  return x('div', {}, [x('div.kid-tipp.kid-fokus', { tabindex: '-1' }, [b(INSELN[hier].tier), x('p', {}, tipp), hoerknopf(tipp)]), feld]);
}
function legeWelt(feld) {
  feld = feld || buehne.querySelector('.kid-welt'); if (!feld) { return; }
  var g = feld.querySelectorAll('.kid-gebiet'), i, p;
  for (i = 0; i < g.length; i++) { p = weltplatz(i); stil(g[i], 'left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + '%'); }
}
function weltplatz(k) { return WELTPLATZ[k][schmal() ? 'hoch' : 'breit']; }
/* Dort liegt der Punkt, um den herum die Karte wächst oder schrumpft */
function mitte(bild, k) { var p = weltplatz(k); stil(bild, 'transform-origin:' + p[0] + '% ' + p[1] + '%'); }
window.addEventListener('resize', function () { if (S.blick === 'welt') { legeWelt(); } });

function zoomRein(bild, k) {
  if (bild.getAttribute('data-geht')) { return; }
  bild.setAttribute('data-geht', '1'); ton('tipp');
  function da() { if (S.blick !== 'welt') { return; } S.insel = k; zeige('karte'); }
  if (ruhig()) { da(); return; }
  mitte(bild, k); bild.classList.remove('kid-raus'); void bild.offsetWidth; bild.classList.add('kid-rein');
  window.setTimeout(da, 480);
}
/* Auf kleinen Schirmen soll die ganze Karte auf einmal zu sehen sein */
function zeigeWelt() {
  var feld, r, h = window.innerHeight;
  zeige('welt'); feld = buehne.querySelector('.kid-welt'); r = feld.getBoundingClientRect();
  if (r.bottom > h || r.top < 0) { window.scrollTo(0, window.pageYOffset + r.top - Math.max(8, (h - r.height) / 2)); }
}
function lupenknopf() {
  return x('button.kid-lupenknopf' + (INSELN[S.insel].lupe === 'links' ? '.kid-lupelinks' : ''), { klick: function () { ton('tipp'); zeigeWelt(); } }, [b('lupeminus'), x('span', {}, 'Ganze Karte')]);
}

/* Reisen: mit dem Boot ein Stück zur Seite, mit der Rakete über die Gesamtkarte */
function reise(nach) {
  var von = S.insel, flug = INSELN[von].wege.some(function (w) { return w[0] === nach && w[1] === 'rakete'; }), bild, r, a, z;
  ton('fest');
  if (!flug || ruhig()) {
    S.insel = nach; zeige('karte'); buehne.querySelector('.kid-karte').classList.add(nach > von ? 'kid-vonrechts' : 'kid-vonlinks'); return;
  }
  zeigeWelt(); bild = buehne.querySelector('.kid-weltbild'); bild.setAttribute('data-geht', '1');
  a = weltplatz(von); z = weltplatz(nach); r = bild.getBoundingClientRect();
  var fl = x('span.kid-flieger', { 'aria-hidden': 'true' }, b('rakete'));
  stil(fl, 'left:' + a[0] + '%;top:' + a[1] + '%'); stil(fl.firstChild, 'transform:rotate(' + Math.round(Math.atan2((z[0] - a[0]) * r.width, (a[1] - z[1]) * r.height) * 180 / Math.PI) + 'deg)');
  bild.appendChild(fl);
  window.setTimeout(function () { stil(fl, 'left:' + z[0] + '%;top:' + z[1] + '%'); }, 650);
  window.setTimeout(function () { if (S.blick === 'welt' && fl.parentNode === bild && bild.parentNode) { bild.removeAttribute('data-geht'); zoomRein(bild, nach); } }, 2050);
}
