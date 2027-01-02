/* Fünf Fragen aus kistenfragen.js, nur von Orten, die schon geschafft sind. Zuerst kommen Fragen, die noch nicht dran waren,
   und wenn es geht von jeder Art höchstens zwei. Wie oft eine Frage dran war, steht nur im Speicher der Seite. */
function kistenwahl() {
  var ab = S.insel * 6, topf = [], wahl = [], arten = {}, i;
  for (i = ab; i < ab + 6; i++) { if (S.fertig[i]) { topf = topf.concat(TRUHE[i].alle, TRUHE[i][S.stufe]); } }
  topf = misch(topf);
  function nimm(oft, hoechstens) {
    topf.forEach(function (q) { var a = arten[q[3]] || 0; if (wahl.length < 5 && (q.oft || 0) === oft && a < hoechstens && wahl.indexOf(q) < 0) { arten[q[3]] = a + 1; wahl.push(q); } });
  }
  for (i = 0; i < 99 && wahl.length < 5; i++) { nimm(i, 2); nimm(i, 5); }
  return misch(wahl);
}
/* Witze wie ein Kartenstapel: Erst wenn alle dran waren, geht es von vorn los */
var witzstapel = [];
function witzkarte() { if (!witzstapel.length) { witzstapel = misch(WITZE); } return witzstapel.pop(); }
function kiste() {
  var fragen = kistenwahl(), k = x('div.kid-seite'), schloesser = x('div.kid-schlossreihe', { 'aria-hidden': 'true' }), feld = x('div'), offen = [];
  function maleSchloesser() { leer(schloesser); fragen.forEach(function (q, j) { schloesser.appendChild(x('span' + (offen[j] ? '.kid-an' : ''), {}, b(offen[j] === 2 ? 'stern' : offen[j] ? 'schluessel' : 'schloss'))); }); }
  k.appendChild(x('h3.kid-fokus', { tabindex: '-1' }, 'Die Schatzkiste'));
  k.appendChild(aufgabe('Fünf Schlösser, fünf neue Fragen! Jede richtige Antwort öffnet ein Schloss. Klappt es sofort, gibt es einen Stern.'));
  k.appendChild(schloesser); k.appendChild(feld); maleSchloesser();
  fragerunde(feld, fragen, 'Kiste öffnen', auf, function (nr, sofort) { fragen[nr].oft = (fragen[nr].oft || 0) + 1; offen[nr] = sofort ? 2 : 1; maleSchloesser(); });
  function auf() {
    var sterne = offen.filter(function (o) { return o === 2; }).length, witz = x('div.kid-witz');
    leer(k); ton('fest');
    function male() {
      var w = witzkarte(), r = x('div.kid-reihe', {}, knopf('Auflösung', function () {
        ton('gut'); leer(r); witz.appendChild(antwort('gut', w[1])); r.appendChild(knopf('Noch ein Witz', male, true)); witz.appendChild(r); r.firstChild.focus({ preventScroll: true });
      }));
      leer(witz); witz.appendChild(aufgabe(w[0])); witz.appendChild(r);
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

