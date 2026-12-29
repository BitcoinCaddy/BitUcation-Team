function tausend(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.'); }
function muscheln(n) { return n === 1 ? '1 Muschel' : tausend(n) + ' Muscheln'; }
function weiterreihe(wo, text, klick, hell) { var k = knopf(text, klick, hell); wo.appendChild(x('div.kid-reihe', {}, k)); return k; }
/* Regler mit Minus und Plus, neu(wert) meldet jede Änderung */
function drehregler(titel, name, wert, min, max, neu) {
  var z = x('span', { 'aria-live': 'polite' }), runter, rauf;
  function male() { z.textContent = wert; runter.disabled = wert <= min; rauf.disabled = wert >= max; }
  function setze(n) { wert = Math.max(min, Math.min(max, n)); ton('tipp'); male(); neu(wert); }
  runter = x('button', { 'aria-label': 'Weniger ' + name, klick: function () { setze(wert - 1); } }, '−');
  rauf = x('button', { 'aria-label': 'Mehr ' + name, klick: function () { setze(wert + 1); } }, '+');
  male();
  return x('div.kid-haufen', {}, [x('b', {}, titel), x('div.kid-regler', { role: 'group', 'aria-label': titel }, [runter, z, rauf])]);
}
/* Am Ende jedes Spiels: großes Bild, ein stolzer Satz und was du geschafft hast */
function schlussbild(wo, bild, wer, satz, texte, nochmal, fertig, extra) {
  leer(wo); ton('fest');
  wo.appendChild(x('div.kid-buehne', { svg: bild }));
  wo.appendChild(x('div.kid-text', {}, [hoerknopf(sagtWer(wer) + ' sagt: ' + satz), x('p.kid-sagt', {}, [x('b', {}, sagtWer(wer)), '„' + satz + '“'])]));
  if (texte) { wo.appendChild(antwort('gut', texte)); }
  if (extra) { wo.appendChild(extra); }
  wo.appendChild(x('div.kid-reihe', {}, nochmal.map(function (n) { return knopf(n[0], n[1], true); })));
  fertig(); nachOben();
}
