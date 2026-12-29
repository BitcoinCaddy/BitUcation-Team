function kiste() {
  var ab = S.insel * 6, fragen = [], k = x('div.kid-seite'), schloesser = x('div.kid-schlossreihe', { 'aria-hidden': 'true' }), feld = x('div'), offen = [], i;
  for (i = ab; i < ab + 6; i++) { if (S.fertig[i]) { fragen = fragen.concat(E[i].raetsel[S.stufe]); } }
  fragen = misch(fragen).slice(0, 5);
  function maleSchloesser() { leer(schloesser); fragen.forEach(function (q, j) { schloesser.appendChild(x('span' + (offen[j] ? '.kid-an' : ''), {}, b(offen[j] === 2 ? 'stern' : offen[j] ? 'schluessel' : 'schloss'))); }); }
  k.appendChild(x('h3.kid-fokus', { tabindex: '-1' }, 'Die Schatzkiste'));
  k.appendChild(aufgabe('An dieser Kiste hängen ' + fragen.length + ' Schlösser. Jede richtige Antwort öffnet eines. Klappt es beim ersten Versuch, bekommst du sogar einen Stern!'));
  k.appendChild(schloesser); k.appendChild(feld); maleSchloesser();
  fragerunde(feld, fragen, 'Kiste öffnen', auf, function (nr, sofort) { offen[nr] = sofort ? 2 : 1; maleSchloesser(); });
  function auf() {
    var w = misch(WITZE), nr = 0, sterne = offen.filter(function (o) { return o === 2; }).length, witz = x('div.kid-witz');
    leer(k); ton('fest');
    function male() {
      leer(witz); witz.appendChild(aufgabe(w[nr][0]));
      var r = x('div.kid-reihe', {}, knopf('Auflösung', function () { ton('gut'); leer(r); witz.appendChild(antwort('gut', w[nr][1])); nr++; if (nr < w.length) { r.appendChild(knopf('Noch ein Witz', male, true)); witz.appendChild(r); } }));
      witz.appendChild(r);
    }
    k.appendChild(x('h3.kid-fokus', { tabindex: '-1' }, 'Die Schatzkiste ist offen!'));
    k.appendChild(x('div.kid-truhenbild', {}, b('kisteoffen')));
    k.appendChild(antwort('gut', (sterne === fragen.length ? 'Alle Sterne geholt! Besser geht es nicht.' : sterne ? 'Du hast ' + (sterne === 1 ? 'einen Stern' : sterne + ' Sterne') + ' geholt.' : 'Alle Schlösser sind offen!') + ' In der Kiste liegt ein Zettel mit einem Witz:'));
    k.appendChild(witz); male();
    k.appendChild(x('div.kid-reihe', {}, [knopf('Zurück ' + INSELN[S.insel].zurueck.replace('Zur', 'zur'), function () { zeige('karte'); }), knopf('Neue Fragen', function () { zeige('kiste'); }, true)]));
    nachOben(k.querySelector('.kid-fokus'));
  }
  return k;
}

