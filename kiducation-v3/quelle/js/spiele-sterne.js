/* Spiele der Sternenwelt, Orte 19 bis 24 */
function sterntaler(n) { return tausend(n) + ' Sterntaler'; }
/* Linien zwischen Punkten. punkte [[links, oben], …] in Prozent, linien [[von, nach, Klasse], …] */
function strahlenbild(punkte, linien) {
  return '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + linien.map(function (l) {
    var a = punkte[l[0]], c = punkte[l[1]];
    return '<path class="' + (l[2] || 'kid-strahl') + '" vector-effect="non-scaling-stroke" d="M' + a[0] + ' ' + a[1] + 'L' + c[0] + ' ' + c[1] + '"/>';
  }).join('') + '</svg>';
}
function anPlatz(e, p) { stil(e, 'left:' + p[0] + '%;top:' + p[1] + '%'); return e; }
/* Liste mit und: 1, 2 und 3 */
function undliste(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' und ' + a[a.length - 1]; }

/* 19 Sternennetz */
SPIEL[18] = function (wo, fertig) {
  var R = STERNENNETZ[S.stufe], n = SATELLITEN.length;
  /* Wer hört die größte Gruppe nicht mehr? aus: ausgefallene Satelliten */
  function allein(kanten, aus) {
    var gruppen = [], da = {}, i;
    for (i = 0; i < n; i++) {
      if (aus.indexOf(i) >= 0 || da[i]) { continue; }
      var g = [i], j = 0; da[i] = 1;
      while (j < g.length) { kanten.forEach(function (k) { var z = k[0] === g[j] ? k[1] : k[1] === g[j] ? k[0] : -1; if (z >= 0 && !da[z] && aus.indexOf(z) < 0) { da[z] = 1; g.push(z); } }); j++; }
      gruppen.push(g);
    }
    gruppen.sort(function (a, b2) { return b2.length - a.length; });
    return gruppen.slice(1).reduce(function (a, g) { return a.concat(g); }, []).sort();
  }
  function stuerme() {
    var r = [], i, j;
    for (i = 0; i < n; i++) { r.push([i]); if (R.stuerme > 1) { for (j = i + 1; j < n; j++) { r.push([i, j]); } } }
    return r;
  }
  function nummern(a) { return (a.length === 1 ? 'Satellit ' : 'die Satelliten ') + undliste(a.map(function (i) { return i + 1; })); }
  function zentrale() {
    var feld = x('div.kid-netz'), unten = x('div'), aus = false, alle6 = SATELLITEN.map(function (p, i) { return [i, 6]; }), punkte = SATELLITEN.concat([[50, 50]]);
    leer(wo);
    wo.appendChild(aufgabe('In diesem Netz hängen alle Satelliten an einer Zentrale in der Mitte. Was passiert wohl, wenn sie ausfällt? Tippe auf die Zentrale!'));
    wo.appendChild(feld); wo.appendChild(unten);
    function male() {
      leer(feld);
      feld.appendChild(x('div.kid-netzlinien', { svg: strahlenbild(punkte, aus ? [] : alle6) }));
      SATELLITEN.forEach(function (p, i) { feld.appendChild(anPlatz(x('div.kid-sat' + (aus ? '.kid-stumm' : ''), {}, [b('satellit'), x('b', {}, aus ? '?' : i + 1)]), p)); });
      feld.appendChild(anPlatz(x('button.kid-sat.kid-mitte' + (aus ? '.kid-aus' : ''), { disabled: aus, 'aria-label': aus ? 'Die Zentrale ist ausgefallen' : 'Zentrale ausschalten', klick: function () {
        aus = true; ton('fast'); male();
        unten.appendChild(antwort('hinweis', ['Alles dunkel! Kein Satellit hört noch etwas.', 'Wenn alles an einer einzigen Stelle hängt, reicht ein einziger Ausfall.']));
        weiterreihe(unten, 'Ich baue ein besseres Netz', function () { bauen([]); }).focus({ preventScroll: true });
      } }, [b('funkturm'), x('b', {}, 'Zentrale')]), [50, 50]));
    }
    male(); if (wo.dataset.lief) { nachOben(); } wo.dataset.lief = 1;
  }
  function bauen(kanten) {
    var feld = x('div.kid-netz'), stand = x('p.kid-zaehler', { role: 'status' }), kn = x('div.kid-reihe', { style: 'justify-content:center' }), unten = x('div'), an = -1, aus = [], weg = [], versuche = 0, test, hilfe;
    leer(wo);
    wo.appendChild(aufgabe('Baue ein Netz ohne Zentrale! Tippe auf einen Satelliten und dann auf einen zweiten. Schon verbindet sie ein Funkstrahl. ' + (gross() ? 'Das Ziel: Selbst wenn zwei Satelliten gleichzeitig ausfallen, hören sich alle anderen noch.' : 'Das Ziel: Fällt einer aus, hören sich alle anderen noch.')));
    wo.appendChild(stand); wo.appendChild(feld); wo.appendChild(kn); wo.appendChild(unten);
    function nachbarn(i) { return kanten.filter(function (k) { return k[0] === i || k[1] === i; }).map(function (k) { return k[0] === i ? k[1] : k[0]; }).sort(); }
    function male(fokus) {
      var frei = R.strahlen - kanten.length;
      stand.textContent = frei ? 'Du hast noch ' + frei + (frei === 1 ? ' Funkstrahl.' : ' Funkstrahlen.') : 'Alle Funkstrahlen sind verteilt. Jetzt kommt der Sonnensturm!';
      leer(feld);
      feld.appendChild(x('div.kid-netzlinien', { svg: strahlenbild(SATELLITEN, kanten.map(function (k) { return [k[0], k[1], aus.indexOf(k[0]) >= 0 || aus.indexOf(k[1]) >= 0 ? 'kid-strahl kid-tot' : 'kid-strahl']; })) }));
      SATELLITEN.forEach(function (p, i) {
        var kaputt = aus.indexOf(i) >= 0, still2 = weg.indexOf(i) >= 0, nb = nachbarn(i);
        feld.appendChild(anPlatz(x('button.kid-sat' + (kaputt ? '.kid-aus' : still2 ? '.kid-stumm' : ''), { 'aria-pressed': String(an === i), 'aria-label': 'Satellit ' + (i + 1) + (nb.length ? ', verbunden mit ' + undliste(nb.map(function (q) { return q + 1; })) : ', noch ohne Verbindung') + (kaputt ? ', ausgefallen' : still2 ? ', hört die anderen nicht mehr' : ''), klick: function () { tippe(i); } },
          [b(kaputt ? 'blitz' : 'satellit'), x('b', {}, still2 ? (i + 1) + '?' : i + 1)]), p));
      });
      if (fokus != null) { feld.querySelectorAll('button')[fokus].focus({ preventScroll: true }); }
      test.disabled = kanten.length < 5;
    }
    function tippe(i) {
      var da = -1; leer(unten); aus = []; weg = [];
      if (an < 0) { an = i; ton('tipp'); male(i); return; }
      if (an !== i) {
        kanten.forEach(function (k, nr) { if (k[0] === Math.min(an, i) && k[1] === Math.max(an, i)) { da = nr; } });
        if (da >= 0) { kanten.splice(da, 1); ton('tipp'); }
        else if (kanten.length < R.strahlen) { kanten.push([Math.min(an, i), Math.max(an, i)]); ton('gut'); }
        else { ton('fast'); unten.appendChild(antwort('hinweis', 'Alle Strahlen sind schon verteilt. Tippe auf zwei verbundene Satelliten, dann bekommst du einen zurück.')); }
      }
      an = -1; male(i);
    }
    /* Nach drei Versuchen legt Blip den Anfang. Den letzten Schritt macht das Kind selbst */
    function helfen() {
      kanten = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 5]].slice(0, gross() ? 6 : 4); an = -1; aus = []; weg = []; leer(unten); ton('gut'); male();
      unten.appendChild(antwort('hinweis', gross() ? ['Blip hat dir einen Ring gelegt. Jetzt hat jeder Satellit zwei Nachbarn.', 'Drei Strahlen hast du noch. Gib damit jedem Satelliten einen dritten Nachbarn!'] : ['Blip hat angefangen. Zwei Strahlen reichen jetzt noch.', 'Such die Satelliten, die erst einen Nachbarn haben oder gar keinen. Mach daraus einen Ring!']));
    }
    function pruefe() {
      var alle2 = stuerme(), schlimm = null, i, w;
      an = -1; leer(unten); versuche++;
      if (versuche === 3) { hilfe = knopf('Blip, hilf mir!', helfen, true, 'blip'); kn.appendChild(hilfe); }
      w = allein(kanten, []);
      if (w.length) { weg = w; aus = []; male(); ton('fast'); unten.appendChild(antwort('hinweis', 'Noch bevor der Sturm kommt, ' + (w.length === 1 ? 'ist ' : 'sind ') + nummern(w) + ' ganz allein. Verbinde zuerst alle miteinander.')); return; }
      for (i = 0; i < alle2.length; i++) { w = allein(kanten, alle2[i]); if (w.length && (!schlimm || w.length > schlimm[1].length)) { schlimm = [alle2[i], w]; } }
      if (schlimm) {
        aus = schlimm[0]; weg = schlimm[1]; male(); ton('fast');
        unten.appendChild(antwort('hinweis', ['Der Sonnensturm trifft ' + nummern(aus) + '. Jetzt ' + (weg.length === 1 ? 'hört ' : 'hören ') + nummern(weg) + ' die anderen nicht mehr.',
          versuche > 1 ? (gross() ? 'Tipp: Zähle nach. Jeder Satellit braucht drei Nachbarn. Bleiben ihm nur zwei, können genau die beiden ausfallen.' : 'Tipp: Jeder Satellit braucht mindestens zwei Nachbarn. Dann bleibt ihm immer noch einer.') : 'Bau dein Netz um und versuch es noch einmal!']));
        return;
      }
      aus = misch(alle2.filter(function (s) { return s.length === R.stuerme; }))[0]; weg = []; male(); ton('gut'); leer(kn);
      feld.querySelectorAll('button').forEach(function (k) { k.disabled = true; });
      unten.appendChild(antwort('gut', ['Blip! Ich habe alle ' + alle2.length + ' Stürme ausprobiert. Egal, wen es trifft: Die anderen hören sich noch!', 'Dein Netz hat keine Zentrale. Darum kann es auch niemand mit einem Schlag ausschalten.']));
      weiterreihe(unten, 'Weiter: Braucht man einen Chef?', function () { karten(kanten); }).focus({ preventScroll: true });
    }
    test = knopf('Sonnensturm testen', pruefe, false, 'blitz'); kn.appendChild(test);
    kn.appendChild(knopf('Alle Strahlen weg', function () { kanten = []; an = -1; aus = []; weg = []; leer(unten); ton('tipp'); male(); }, true));
    male(); nachOben();
  }
  function karten(kanten) {
    leer(wo); wo.appendChild(aufgabe('Manchmal ist ein Chef genau richtig, manchmal geht es besser gemeinsam. Wie ist es bei diesen Dingen?'));
    sortiere(wo, misch(CHEFKARTEN.filter(function (c) { return gross() || !c[4]; })).map(function (c) { return { t: c[0], b: c[1], r: c[2], w: c[3] }; }), ['Einer bestimmt', 'Viele gemeinsam'], function () { ende(kanten); });
    nachOben();
  }
  function ende(kanten) {
    schlussbild(wo, FERTIGBILD.netz(kanten), 'blip', 'Blip! Dein Netz leuchtet am ganzen Himmel. Es braucht keinen Chef und hält trotzdem!',
      ['Genau so passen die Satelliten auf das Sternengeld auf: viele gemeinsam, und keiner ist unersetzlich.', gross() ? 'Fachleute nennen das dezentral. Bitcoin funktioniert so. Der Nachteil: Wenn du einen Fehler machst, gibt es niemanden, der ihn für dich rückgängig macht.' : 'Ein Chef kann dafür schneller helfen, wenn etwas schiefgeht. Beides ist manchmal gut.'],
      [['Noch ein Netz bauen', function () { bauen([]); }]], fertig);
  }
  zentrale();
};

/* 20 Wörterhüter */
SPIEL[19] = function (wo, fertig) {
  var N = gross() ? 6 : 4, worte, wahl;
  function wortkarten(liste, frei) {
    var d = x('div.kid-worte.kid-von' + N), i, w;
    for (i = 0; i < N; i++) { w = liste[i]; d.appendChild(x('div.kid-wort' + (w ? '' : '.kid-wortfrei'), {}, [x('i', {}, String(i + 1)), w ? b(w[0]) : null, x('span', {}, w ? w[1] : frei || '')])); }
    return d;
  }
  function merken() {
    worte = misch(GEHEIMWORT).slice(0, N); wahl = [];
    leer(wo);
    wo.appendChild(aufgabe('Das sind Quibus geheime Wörter. Merk dir, welches an welcher Stelle steht! ' + (gross() ? 'In echt sind es 12 oder 24, wir üben mit 6. ' : '') + 'Am besten geht es mit einer kleinen Geschichte dazu.'));
    wo.appendChild(wortkarten(worte));
    weiterreihe(wo, 'Ich habe sie mir gemerkt', verstecken);
    if (wo.dataset.lief) { nachOben(); } wo.dataset.lief = 1;
  }
  function verstecken() {
    var liste = x('div.kid-auswahl.kid-verstecke'), kn, namen = Object.keys(WOERTERVERSTECK);
    wahl = []; leer(wo);
    wo.appendChild(aufgabe('Nur im Kopf ist es zu riskant. Such zwei Verstecke aus, an denen Quibu die Wörter aufschreibt! Welche halten ein ganzes Jahr?'));
    namen.forEach(function (v) {
      var k = x('button.kid-ding', { 'aria-pressed': 'false', klick: function () {
        var i = wahl.indexOf(v); if (i >= 0) { wahl.splice(i, 1); } else { wahl.push(v); if (wahl.length > 2) { wahl.shift(); } }
        liste.querySelectorAll('button').forEach(function (e, j) { e.setAttribute('aria-pressed', String(wahl.indexOf(namen[j]) >= 0)); });
        kn.disabled = wahl.length < 2; ton('tipp');
      } }, [b(WOERTERVERSTECK[v][1]), WOERTERVERSTECK[v][0]]);
      liste.appendChild(k);
    });
    wo.appendChild(liste); kn = weiterreihe(wo, 'Hier verstecken wir sie', jahr); kn.disabled = true; nachOben();
  }
  /* Ein Jahr vergeht: vier Missgeschicke nacheinander */
  function jahr() {
    var arten = Object.keys(MISSGESCHICK), nr = 0, stand = x('div.kid-zwei'), feld = x('div'), kn = x('div.kid-reihe'), unten = x('div'), hin = {}, dieb = false;
    leer(wo); wo.appendChild(aufgabe('Ein ganzes Jahr vergeht. Mal sehen, ob die Verstecke halten!')); wo.appendChild(stand); wo.appendChild(feld); wo.appendChild(kn); wo.appendChild(unten);
    function male() {
      leer(stand);
      wahl.forEach(function (v) { var d = hin[v]; stand.appendChild(x('div.kid-versteckt' + (d ? '.kid-weg' : ''), {}, [b(WOERTERVERSTECK[v][1]), x('div', {}, [x('b', {}, WOERTERVERSTECK[v][0]), x('span', {}, d ? (MISSGESCHICK[d][3] ? 'Gestohlen!' : 'Kaputt!') : 'Alles in Ordnung')])])); });
    }
    function passiere() {
      var art = arten[nr], m = MISSGESCHICK[art], getroffen = wahl.filter(function (v) { return WOERTERVERSTECK[v][2] === art; })[0], letzter;
      leer(kn); leer(feld); if (getroffen) { hin[getroffen] = art; if (m[3]) { dieb = true; } } male(); ton(getroffen ? 'fast' : 'tipp');
      feld.appendChild(x('div.kid-ereignis.kid-post.kid-spruch', { role: 'status' }, [b(m[0]), x('div', {}, [x('b', {}, m[1]), x('p', {}, getroffen ? m[2] : 'Deinen Verstecken macht das nichts aus.')])]));
      nr++; letzter = nr === arten.length;
      if (!letzter) { var w = knopf('Und dann?', passiere, true); kn.appendChild(w); w.focus({ preventScroll: true }); } else { bilanz(); }
    }
    function bilanz() {
      var heil = wahl.filter(function (v) { return !hin[v]; }).length;
      if (dieb || !heil) {
        ton('fast');
        unten.appendChild(antwort('hinweis', dieb ? ['Jemand kennt jetzt die geheimen Wörter! Quibus Sternengeld ist futsch, da hilft auch keine zweite Abschrift.', 'Zum Glück üben wir nur. Welche Verstecke sind besser?'] : ['Beide Verstecke sind hin. Weg ist weg!', 'Zum Glück üben wir nur. Welche Verstecke sind besser?']));
        weiterreihe(unten, 'Andere Verstecke suchen', verstecken).focus({ preventScroll: true }); return;
      }
      ton('gut');
      unten.appendChild(antwort('gut', heil === 2 ? 'Perfekt! Beide Verstecke haben gehalten. Metall verbrennt nicht, und Omas Tresor steht in einem anderen Haus.' : 'Puh, ein Versteck hat gehalten! Genau darum schreibt man die Wörter an zwei verschiedenen Orten auf.'));
      weiterreihe(unten, 'Weiter: Post für Quibu', function () { post(0); }).focus({ preventScroll: true });
    }
    male(); passiere(); nachOben();
  }
  function post(nr) {
    var p = FUNKSPRUCH[nr], kn = x('div.kid-reihe'), unten = x('div'), fig = p[1] === 'mila';
    leer(wo); wo.appendChild(aufgabe('Quibu bekommt eine Nachricht. Was soll Quibu tun?')); wo.appendChild(x('p.kid-info', {}, 'Nachricht ' + (nr + 1) + ' von ' + FUNKSPRUCH.length));
    wo.appendChild(x('div.kid-ereignis.kid-post.kid-spruch', {}, [fig ? x('span.kid-ereignisfigur', {}, f('all-mila', 'froh')) : b(p[1]), x('div', {}, [x('b', {}, p[0]), x('p', {}, '„' + p[2] + '“')])]));
    function wahl2(text, ja) {
      var k = knopf(text, function () {
        leer(unten);
        if (!!p[3] !== ja) { k.disabled = true; ton('fast'); unten.appendChild(antwort('hinweis', p[5])); return; }
        kn.querySelectorAll('button').forEach(function (e) { e.disabled = true; }); ton('gut'); unten.appendChild(antwort('gut', p[4]));
        var letzte = nr === FUNKSPRUCH.length - 1;
        weiterreihe(unten, letzte ? 'Weiter: Weißt du die Wörter noch?' : 'Nächste Nachricht', function () { if (letzte) { erinnern(); } else { post(nr + 1); nachOben(); } }).focus({ preventScroll: true });
      }, true);
      return k;
    }
    kn.appendChild(wahl2(fig ? 'Adresse schicken' : 'Wörter schicken', true)); kn.appendChild(wahl2('Nicht antworten', false));
    wo.appendChild(kn); wo.appendChild(unten); if (!nr) { nachOben(); }
  }
  function erinnern() {
    var tafel = x('div'), liste = x('div.kid-auswahl.kid-verstecke.kid-wortwahl'), unten = x('div'), da = [], daneben = 0, geschaut = false;
    var karten = misch(worte.concat(misch(GEHEIMWORT.filter(function (w) { return worte.indexOf(w) < 0; })).slice(0, gross() ? 4 : 2)));
    leer(wo); wo.appendChild(aufgabe('Quibu hat ein neues Handy und braucht die Wörter. Weißt du sie noch? Tippe sie in der richtigen Reihenfolge an!'));
    wo.appendChild(tafel); wo.appendChild(liste); wo.appendChild(unten);
    function male() { leer(tafel); tafel.appendChild(wortkarten(da, '?')); }
    karten.forEach(function (w) {
      var k = x('button.kid-ding', { klick: function () {
        leer(unten);
        if (w !== worte[da.length]) {
          daneben++; ton('fast');
          unten.appendChild(antwort('hinweis', worte.indexOf(w) < 0 ? '„' + w[1] + '“ war gar nicht dabei. Denk an deine Geschichte!' : '„' + w[1] + '“ kommt vor, aber an einer anderen Stelle.'));
          if (daneben > 1) { hilfe(); } return;
        }
        da.push(w); k.disabled = true; k.classList.add('kid-gefunden'); ton('gut'); male(); if (da.length === N) { geschafft(); }
      } }, [b(w[0]), w[1]]);
      liste.appendChild(k);
    });
    function hilfe() {
      weiterreihe(unten, 'Im Versteck nachsehen', function () {
        geschaut = true; leer(unten); unten.appendChild(antwort('', 'Wie gut, dass es eine sichere Abschrift gibt! Schau in Ruhe nach:')); unten.appendChild(wortkarten(worte));
        weiterreihe(unten, 'Alles klar, Zettel wieder weg', function () { leer(unten); }, true).focus({ preventScroll: true });
      }, true);
    }
    function geschafft() {
      leer(liste); leer(unten);
      unten.appendChild(antwort('gut', [geschaut ? 'Geschafft! Ohne die Abschrift wäre es knapp geworden. Genau dafür ist sie da.' : 'Unglaublich, du hast dir alle gemerkt! Aufschreiben ist trotzdem sicherer, denn nach einem Jahr vergisst man vieles.', gross() ? 'Schon mit einem falschen Wort oder einer falschen Reihenfolge käme Quibu nicht an das Sternengeld.' : null]));
      weiterreihe(unten, 'Quibu holt das Sternengeld', ende).focus({ preventScroll: true });
    }
    male(); nachOben();
  }
  function ende() {
    schlussbild(wo, FERTIGBILD.schluessel(), 'quibu', 'Mein Sternengeld ist wieder da! Auf dich kann man sich verlassen. Und Krümel bekommt ab jetzt einen Knochen statt Papier.',
      ['Du weißt jetzt: Die geheimen Wörter schreibt man auf, versteckt sie gut und gibt sie niemals weiter.', gross() ? 'Bei echten Bitcoin ist das genauso. Wer den Schlüssel hat, hat das Geld. Darum lassen manche Menschen lieber jemand anderen darauf aufpassen. Dann müssen sie aber dem vertrauen.' : 'Bei wichtigen Schlüsseln holst du dir am besten Hilfe von deinen Eltern.'],
      [['Mit neuen Wörtern spielen', merken]], fertig);
  }
  merken();
};

/* 21 Frachtmeister */
SPIEL[20] = function (wo, fertig) {
  var F = FRACHT[S.stufe], summe = 0;
  function beste(pakete) {
    var gut = 0, m, i, p, g;
    for (m = 0; m < 1 << pakete.length; m++) { p = 0; g = 0; for (i = 0; i < pakete.length; i++) { if (m & 1 << i) { p += pakete[i][0]; g += pakete[i][1]; } } if (p <= F.platz && g > gut) { gut = g; } }
    return gut;
  }
  function plaetze(n) { return n === 1 ? '1 Platz' : n + ' Plätze'; }
  function packen(nr) {
    var L = F.runden[nr], P = L.pakete, drin = [], bild = x('div.kid-laderaum', { 'aria-hidden': 'true' }), schiff = x('div.kid-frachter'), liste = x('div.kid-auswahl.kid-fracht'), stand = x('p.kid-zaehler', { role: 'status' }), kn = x('div.kid-reihe', { style: 'justify-content:center' }), unten = x('div'), versuche = 0, tip = P.some(function (p) { return p[1]; }), max = beste(P), letzte = nr === F.runden.length - 1;
    leer(wo); wo.appendChild(x('p.kid-aufgabe', {}, 'Rakete ' + (nr + 1) + ' von ' + F.runden.length)); wo.appendChild(aufgabe(L.sagt));
    wo.appendChild(bild); wo.appendChild(stand); wo.appendChild(liste); wo.appendChild(kn); wo.appendChild(unten);
    function voll() { return drin.reduce(function (s, i) { return s + P[i][0]; }, 0); }
    function trinkgeld() { return drin.reduce(function (s, i) { return s + P[i][1]; }, 0); }
    function male(fokus) {
      var frei = F.platz - voll(), i, z = x('div.kid-ladung');
      leer(bild); bild.appendChild(schiff);
      leer(schiff); drin.forEach(function (q, j) { for (i = 0; i < P[q][0]; i++) { z.appendChild(x('i.kid-kiste' + j % 4, {}, i === 0 ? b('paket') : null)); } });
      for (i = 0; i < frei; i++) { z.appendChild(x('i.kid-leerplatz')); }
      schiff.appendChild(x('span.kid-raketenspitze', { 'aria-hidden': 'true' })); schiff.appendChild(z); schiff.appendChild(x('span.kid-raketenfeuer', { 'aria-hidden': 'true' }, b('feuer')));
      stand.textContent = voll() + ' von ' + F.platz + ' Plätzen sind belegt.' + (tip ? ' Trinkgeld: ' + trinkgeld() : '');
      leer(liste);
      P.forEach(function (p, i2) {
        var kaestchen = '', c; for (c = 0; c < p[0]; c++) { kaestchen += '<i></i>'; }
        liste.appendChild(x('button.kid-ding', { 'aria-pressed': String(drin.indexOf(i2) >= 0), 'aria-label': 'Paket, braucht ' + plaetze(p[0]) + (tip ? ', Trinkgeld ' + p[1] : ''), klick: function () { tippe(i2); } }, [b('paket'), x('span.kid-kaestchen', { svg: kaestchen }), tip ? x('strong', {}, [String(p[1]), b('sterngeld')]) : null]));
      });
      if (fokus != null) { liste.querySelectorAll('button')[fokus].focus({ preventScroll: true }); }
    }
    function tippe(i) {
      var j = drin.indexOf(i); leer(unten);
      if (j >= 0) { drin.splice(j, 1); ton('tipp'); } else if (voll() + P[i][0] > F.platz) { ton('fast'); unten.appendChild(antwort('hinweis', 'Das passt nicht mehr hinein. Es ' + (F.platz - voll() === 1 ? 'ist nur noch 1 Platz' : 'sind nur noch ' + (F.platz - voll()) + ' Plätze') + ' frei. Tippe auf ein Paket, das schon drin ist, dann kommt es wieder heraus.')); return; } else { drin.push(i); ton('tipp'); }
      male(i);
    }
    function start() {
      var g = trinkgeld(), frei = F.platz - voll(), ok = tip ? (L.ziel ? g >= L.ziel : g === max) : !frei, k2;
      leer(unten); versuche++;
      if (!ok && !(versuche > 3 && tip && frei < 3)) {
        ton('fast');
        unten.appendChild(antwort('hinweis', !tip ? 'Da ' + (frei === 1 ? 'ist noch 1 Platz' : 'sind noch ' + frei + ' Plätze') + ' frei. Probier andere Pakete, bis alles genau passt!' :
          versuche === 1 ? 'Schon ' + sterntaler(g) + '! Aber es geht noch mehr.' + (gross() ? '' : ' Welche Pakete sind klein und bringen trotzdem viel?') : 'Tipp: Schau, was jeder einzelne Platz bringt. Ein Paket mit 2 Plätzen und ' + (gross() ? 8 : 4) + ' Trinkgeld bringt ' + (gross() ? 4 : 2) + ' für jeden Platz.'));
        return;
      }
      summe += g; ton('gut'); leer(kn); bild.classList.add('kid-fliegt'); liste.querySelectorAll('button').forEach(function (e) { e.disabled = true; });
      k2 = P.length - drin.length;
      unten.appendChild(antwort('gut', [tip ? (ok ? (L.ziel ? 'Zisch! ' + sterntaler(g) + ' Trinkgeld fliegen mit.' : 'Zisch! ' + sterntaler(g) + ', mehr geht nicht!') : 'Zisch! Mit ' + sterntaler(g) + ' geht es los. Höchstens möglich wären ' + max + '.') : 'Zisch! Die Rakete ist genau voll.', (k2 === 1 ? 'Ein Paket muss' : k2 + ' Pakete müssen') + ' auf die nächste Rakete warten.', gross() && letzte ? 'So machen es auch die Computer bei Bitcoin: Zuerst kommen die Zahlungen in den Block, die für ihren Platz am meisten Gebühr bezahlen.' : null]));
      weiterreihe(unten, letzte ? 'Weiter: Jetzt bist du Kunde' : 'Nächste Rakete', function () { if (letzte) { absenden(0); } else { packen(nr + 1); nachOben(); } }).focus({ preventScroll: true });
    }
    kn.appendChild(knopf('Rakete starten', start, false, 'rakete')); male(); if (wo.dataset.lief && !nr) { nachOben(); } wo.dataset.lief = 1;
  }
  function absenden(nr) {
    var alle2 = ABSENDER.filter(function (a) { return gross() || !a.g; }), a = alle2[nr], liste = x('div.kid-wahl.kid-abflug'), unten = x('div'), letzter = nr === alle2.length - 1;
    leer(wo); wo.appendChild(aufgabe('Heute ist am Hafen viel los. Auf der Anzeigetafel steht, wie viel Trinkgeld man braucht. Welcher Flug passt?'));
    wo.appendChild(spruch(a.wer, 'froh', a.text)); wo.appendChild(x('div', { style: 'height:.9rem' }));
    FRACHTTAFEL.forEach(function (t, i) {
      liste.appendChild(x('button', { 'aria-label': t[0] + ', Trinkgeld ' + t[1], klick: function () {
        leer(unten);
        if (i !== a.wahl) { this.disabled = true; this.classList.add('kid-daneben'); ton('fast'); unten.appendChild(antwort('hinweis', Array.isArray(a.nein) ? a.nein[i] : a.nein)); return; }
        this.classList.add('kid-richtig'); liste.querySelectorAll('button').forEach(function (k) { k.disabled = true; }); ton('gut'); unten.appendChild(antwort('gut', a.gut));
        weiterreihe(unten, letzter ? 'Weiter: Wann ist es sicher?' : 'Nächster Kunde', function () { if (letzter) { warten(0); } else { absenden(nr + 1); } nachOben(); }).focus({ preventScroll: true });
      } }, [x('span', {}, t[0]), x('strong', {}, [String(t[1]), b('sterngeld')])]));
    });
    wo.appendChild(liste); wo.appendChild(unten); if (!nr) { nachOben(); }
  }
  function warten(nr) {
    var W = WARTEN[nr], liste = x('div.kid-wahl'), unten = x('div'), letzter = nr === WARTEN.length - 1;
    leer(wo); wo.appendChild(aufgabe(nr ? 'Und jetzt? Je mehr Raketen hinterherfliegen, desto fester sitzt die Zahlung in allen Listen.' : 'Jetzt verkaufst du selbst etwas! Fliegt eine Zahlung mit, steht sie in den Listen. Mit jeder weiteren Rakete kann man sie schwerer rückgängig machen.'));
    wo.appendChild(x('div.kid-ereignis.kid-post.kid-spruch', {}, [b(W.bild), x('p', {}, W.text)])); wo.appendChild(x('div', { style: 'height:.9rem' }));
    ['Sofort', 'Nach der nächsten Rakete', 'Nach sechs Raketen, also etwa in einer Stunde'].forEach(function (t, i) {
      liste.appendChild(x('button', { klick: function () {
        leer(unten);
        if (i !== W.wahl) { this.disabled = true; this.classList.add('kid-daneben'); ton('fast'); unten.appendChild(antwort('hinweis', W.nein)); return; }
        this.classList.add('kid-richtig'); liste.querySelectorAll('button').forEach(function (k) { k.disabled = true; }); ton('gut');
        unten.appendChild(antwort('gut', [W.gut, letzter && gross() ? 'Bei Bitcoin heißt das: sechs Bestätigungen. Für kleine Beträge reichen weniger.' : null]));
        weiterreihe(unten, letzter ? 'Alles fertig verladen!' : 'Nächster Verkauf', function () { if (letzter) { ende(); } else { warten(nr + 1); nachOben(); } }).focus({ preventScroll: true });
      } }, t));
    });
    wo.appendChild(liste); wo.appendChild(unten);
  }
  function ende() {
    schlussbild(wo, FERTIGBILD.fracht(), 'all-noa', 'Drei, zwei, eins, los! Mit dir als Frachtmeister läuft der Raketenhafen wie geschmiert.',
      ['Du hast ' + F.runden.length + ' Raketen beladen und zusammen ' + sterntaler(summe) + ' Trinkgeld eingesammelt.', gross() ? 'Genau darüber wird bei Bitcoin viel gestritten: Wenig Platz hält das Netz klein und unabhängig, macht es aber an vollen Tagen langsam und teuer.' : 'Merk dir: Wer es eilig hat, zahlt mehr. Wer warten kann, spart.'],
      [['Noch einmal beladen', function () { summe = 0; packen(0); nachOben(); }]], fertig);
  }
  packen(0);
};

/* 22 Zahlensucher */
SPIEL[21] = function (wo, fertig) {
  var ergebnis = [];
  /* Im Schnitt so viele Versuche, wenn r Roboter je eine Zahl von 1 bis 100 ziehen und alles bis s passt */
  function schnitt(r, s) { return 1 / (1 - Math.pow(1 - s / 100, r)); }
  function suche(roboter, bis, text, danach) {
    var feld = x('div.kid-roboter'), stand = x('p.kid-zaehler', { role: 'status' }), kn = x('div.kid-reihe', { style: 'justify-content:center' }), unten = x('div'), versuche = 0;
    leer(wo); wo.appendChild(aufgabe(text)); wo.appendChild(x('div.kid-preis', {}, [x('span', {}, 'Gesucht: eine Zahl von 1 bis'), x('strong', {}, String(bis))]));
    wo.appendChild(feld); wo.appendChild(stand); wo.appendChild(kn); wo.appendChild(unten);
    function male(zahlen) {
      leer(feld); var i;
      for (i = 0; i < roboter; i++) { feld.appendChild(x('div.kid-robo' + (zahlen && zahlen[i] <= bis ? '.kid-treffer' : ''), {}, [b('suchrobo'), x('strong', {}, zahlen ? String(zahlen[i]) : '?')])); }
    }
    male(); stand.textContent = 'Jeder Roboter zieht bei jedem Versuch eine Zahl zwischen 1 und 100.';
    kn.appendChild(knopf('Suchen!', function () {
      var z = [], i, treffer;
      versuche++;
      for (i = 0; i < roboter; i++) { z.push(1 + Math.floor(Math.random() * 100)); }
      if (versuche >= 9 && !z.some(function (q) { return q <= bis; })) { z[Math.floor(Math.random() * roboter)] = 1 + Math.floor(Math.random() * bis); }
      treffer = z.filter(function (q) { return q <= bis; }); male(z); ton(treffer.length ? 'gut' : 'tipp');
      stand.textContent = treffer.length ? 'Gefunden: ' + treffer[0] + '! Das war Versuch ' + versuche + '.' : 'Versuch ' + versuche + ': Leider nichts dabei. Noch einmal!';
      if (treffer.length) { leer(kn); ergebnis.push([roboter, bis, versuche]); danach(unten, versuche); }
    }));
    nachOben();
  }
  function eins() {
    ergebnis = [];
    suche(2, 12, 'Zwei Roboter suchen eine passende Zahl. Ausrechnen kann man sie nicht, nur ausprobieren. Hilf mit!', function (unten, v) {
      unten.appendChild(antwort('gut', ['Gefunden, nach ' + v + (v === 1 ? ' Versuch' : ' Versuchen') + '! Dafür gibt es neues Sternengeld. Im Durchschnitt braucht man hier ungefähr 4 Versuche.', 'Das spricht sich herum. Alle wollen jetzt mitsuchen!']));
      weiterreihe(unten, 'Mehr Roboter holen', mehr).focus({ preventScroll: true });
    });
    if (!wo.dataset.lief) { wo.dataset.lief = 1; }
  }
  function mehr() {
    var n = 6;
    leer(wo); wo.appendChild(aufgabe('Wie viele Roboter sollen mitsuchen? Mit jedem geht es im Schnitt schneller.'));
    var bild = x('div.kid-menge.kid-robotermenge'); function male() { bild.innerHTML = bilderreihe('suchrobo', n); } male();
    wo.appendChild(x('div', { style: 'max-width:420px' }, drehregler('Roboter', 'Roboter', n, 4, 10, function (w) { n = w; male(); }))); wo.appendChild(bild);
    weiterreihe(wo, 'Los geht’s!', function () {
      suche(n, 12, 'Jetzt suchen ' + n + ' Roboter nach einer Zahl von 1 bis 12.', function (unten, v) {
        unten.appendChild(antwort('gut', ['Gefunden, ' + (v === 1 ? 'gleich beim ersten Versuch' : 'nach ' + v + ' Versuchen') + '! Im Durchschnitt brauchen ' + n + ' Roboter nur noch ' + zahl(Math.round(schnitt(n, 12) * 10) / 10) + ' Versuche.', 'Aber halt: Die Raketen sollen nur etwa alle zehn Minuten starten. Sonst kommt viel zu schnell neues Sternengeld dazu. Darum macht das Netz das Rätsel jetzt von selbst schwerer.']));
        weiterreihe(unten, 'Das schwere Rätsel probieren', function () { schwer(n); }).focus({ preventScroll: true });
      });
    }); nachOben();
  }
  function schwer(n) {
    var bis = Math.max(2, Math.round(24 / n));
    suche(n, bis, 'Das Rätsel ist schwerer geworden: Jetzt passen nur noch die Zahlen von 1 bis ' + bis + '. Wie lange brauchen ' + n + ' Roboter wohl dafür?', function (unten, v) {
      unten.appendChild(antwort('gut', ['Gefunden, nach ' + v + (v === 1 ? ' Versuch' : ' Versuchen') + '! ' + (v < 3 ? 'Das war Glück. ' : '') + 'So lange dauert es im Durchschnitt:']));
      unten.appendChild(vergleichsbalken([['2 Roboter, leichtes Rätsel', Math.round(schnitt(2, 12) * 10) / 10], [n + ' Roboter, leichtes Rätsel', Math.round(schnitt(n, 12) * 10) / 10], [n + ' Roboter, schweres Rätsel', Math.round(schnitt(n, bis) * 10) / 10, 1]], 'Versuche'));
      unten.appendChild(x('p.kid-info', {}, 'Mehr Roboter bringen also nicht mehr Sternengeld. Aber je mehr mitsuchen, desto schwerer kann jemand schummeln.' + (gross() ? ' Bei Bitcoin wird das Rätsel alle 2.016 Blöcke neu eingestellt, also ungefähr alle zwei Wochen.' : '')));
      weiterreihe(unten, 'Weiter: Die Belohnung schrumpft', gross() ? menge : treppe).focus({ preventScroll: true });
    });
  }
  /* Kleine: immer die Hälfte */
  function treppe() {
    var zeigen = [16, 8], feld = x('div.kid-treppe'), fragen = x('div', { style: 'margin-top:1rem' });
    leer(wo); wo.appendChild(aufgabe('Die Belohnung wird mit der Zeit kleiner. Erst gab es 16 Sterntaler für jeden Fund, dann nur noch 8. Erkennst du die Regel?'));
    wo.appendChild(feld); wo.appendChild(fragen);
    function male() { leer(feld); feld.setAttribute('role', 'img'); feld.setAttribute('aria-label', 'Belohnungen: ' + zeigen.join(', ')); zeigen.forEach(function (n) { feld.appendChild(x('div', {}, [x('div.kid-stapel', { svg: bilderreihe('sterngeld', n) }), x('b', {}, String(n))])); }); }
    male();
    fragerunde(fragen, [
      ['Wie viele Sterntaler gibt es als Nächstes?', ['4', '6', '0'], 'Genau, es halbiert sich jedes Mal.'],
      ['Und danach?', ['2', '3', '4'], 'Richtig. Danach kommt 1, dann ein halber und so weiter.'],
      ['Stell dir eine Tafel Schokolade vor. Jeden Tag isst du die Hälfte vom Rest. Wie viel isst du insgesamt?', ['Nie mehr als eine Tafel', 'Jeden Tag eine Tafel', 'Unendlich viel'], 'Genau so ist es beim Sternengeld: Es kommt immer noch ein bisschen dazu, aber nie mehr als eine feste Menge.']
    ], 'Weiter: Strom für die Roboter', strom, function (nr) { if (nr < 2) { zeigen.push([4, 2][nr]); male(); } });
    nachOben();
  }
  /* Große: Wie viele der 21 Millionen gibt es schon? */
  function menge() {
    var wert = 10, unten = x('div'), kn = x('div.kid-reihe'), stufen = [['bis 2012', 10.5], ['bis 2016', 15.75], ['bis 2020', 18.375], ['bis 2024', 19.6875], ['bis 2028', 20.34375], ['bis 2140', 21]];
    leer(wo); wo.appendChild(aufgabe('Bei Bitcoin halbiert sich die Belohnung ungefähr alle vier Jahre: 50, 25, 12,5 und so weiter. Darum wird es nie mehr als 21 Millionen geben. Schätz mal: Wie viele Millionen gibt es heute schon?'));
    wo.appendChild(x('div', { style: 'max-width:420px' }, drehregler('Millionen Bitcoin', 'Millionen', wert, 1, 21, function (w) { wert = w; }))); wo.appendChild(kn); wo.appendChild(unten);
    kn.appendChild(knopf('So schätze ich', function () {
      var nah = Math.abs(wert - 20) < 2, saeulen = x('div.kid-jahre.kid-millionen');
      leer(kn); wo.querySelectorAll('.kid-regler button').forEach(function (k) { k.disabled = true; }); ton('gut');
      unten.appendChild(antwort('gut', [(nah ? 'Sehr gut geschätzt! ' : 'Überraschung! ') + 'Seit März 2026 sind es über 20 Millionen. Am Anfang kam sehr viel dazu, heute nur noch wenig.', 'Für die allerletzte Million braucht es dagegen noch mehr als hundert Jahre.']));
      stufen.forEach(function (s) { var i = x('i'); stil(i, 'height:' + Math.round(s[1] / 21 * 120) + 'px'); saeulen.appendChild(x('div', { role: 'img', 'aria-label': s[0] + ': ' + zahl(Math.round(s[1] * 10) / 10) + ' Millionen' }, [x('b', {}, zahl(Math.round(s[1] * 10) / 10)), i, x('span', {}, s[0])])); });
      unten.appendChild(x('p.kid-info', {}, 'So viele Millionen Bitcoin gibt es:')); unten.appendChild(saeulen);
      weiterreihe(unten, 'Weiter: Strom für die Roboter', strom).focus({ preventScroll: true });
    })); nachOben();
  }
  function strom() {
    var liste = x('div.kid-auswahl.kid-verstecke'), unten = x('div'), gesehen = {};
    leer(wo); wo.appendChild(aufgabe('Die Roboter brauchen viel Strom. Wo sollen sie stehen? Schau dir an, was jeweils passiert!'));
    STANDORT.forEach(function (o, i) {
      liste.appendChild(x('button.kid-ding', { 'aria-pressed': 'false', klick: function () {
        gesehen[i] = 1; leer(unten); ton('tipp'); liste.querySelectorAll('button').forEach(function (k, j) { k.setAttribute('aria-pressed', String(i === j)); });
        unten.appendChild(antwort(i === 2 ? 'gut' : 'hinweis', [o[2], i === 2 ? 'Kritiker sagen trotzdem: Diesen Strom könnte man auch speichern und für etwas anderes nehmen.' : null]));
        if (Object.keys(gesehen).length < 3) { unten.appendChild(x('p.kid-info', {}, 'Schau dir auch die anderen Plätze an.')); return; }
        weiterreihe(unten, gross() ? 'Weiter: Der Stromstreit' : 'Weiter: Was meinst du?', gross() ? streit : meinung);
      } }, [b(o[1]), o[0]]));
    });
    wo.appendChild(liste); wo.appendChild(unten); nachOben();
  }
  function streit() {
    leer(wo); wo.appendChild(aufgabe('Lohnt sich der viele Strom für das Suchen? Darüber wird heftig gestritten. Sortiere erst einmal die Argumente!'));
    sortiere(wo, misch(STROMSTREIT).map(function (a) { return { t: a[0], b: a[1], r: a[2], w: a[3] }; }), ['Spricht dafür', 'Spricht dagegen'], meinung); nachOben();
  }
  function meinung() {
    var liste = x('div.kid-wahl');
    leer(wo); wo.appendChild(aufgabe('Und was meinst du? Ist das Suchen den vielen Strom wert? Hier gibt es kein Richtig und kein Falsch.'));
    [['Ja, das ist es mir wert.', 'Du findest: Ein Geld, bei dem niemand schummeln kann, ist den Strom wert.'], ['Nein, das ist zu viel Strom.', 'Du findest: So viel Strom sollte man lieber für andere Dinge verwenden.'], ['Ich weiß es noch nicht.', 'Du bist noch unentschieden. Das ist völlig in Ordnung, man darf in Ruhe weiter nachdenken.']].forEach(function (m) {
      liste.appendChild(x('button', { klick: function () { ende(m[1]); } }, m[0]));
    });
    wo.appendChild(liste); nachOben();
  }
  function ende(satz) {
    schlussbild(wo, FERTIGBILD.kristall(), 'quibu', 'Klick, klack, gefunden! Meine Roboter und ich sind stolz auf dich.',
      [satz + ' Frag auch einmal andere, wie sie das sehen!', gross() ? 'Du kennst jetzt den Trick von Bitcoin: Neue Bitcoin gibt es nur fürs Suchen, und die Menge steht von Anfang an fest.' : 'Du weißt jetzt: Neues Sternengeld gibt es nur fürs Suchen. Und es kommt immer weniger neues dazu.'],
      [['Noch einmal suchen', eins]], fertig);
  }
  eins();
};

/* 23 Blitzlotse */
SPIEL[22] = function (wo, fertig) {
  function perlenreihe(n, art) { var s = '', i; for (i = 0; i < n; i++) { s += ic('sterngeld'); } return x('div.kid-rohrseite' + (art || ''), { svg: s }); }
  function roehre() {
    var links = 5, rechts = 1, nr = 0, bild = x('div.kid-rohr'), auf = aufgabe(), kn = x('div.kid-reihe', { style: 'justify-content:center' }), unten = x('div'), hin, her, ok;
    var teil = [
      { l: 3, sagt: 'Das ist die Röhre zwischen Ben und dem Limostand. Eine Limo kostet 2 Sterntaler. Schieb sie hinüber und tippe dann auf „Fertig“!', gut: 'Zisch! Die Limo ist bezahlt. Schneller als du „Prost“ sagen kannst.', mehr: 'Das ist zu viel. Eine Limo kostet nur 2.', weniger: 'Das reicht noch nicht. Eine Limo kostet 2.' },
      { l: 4, sagt: 'Ben bringt die leere Flasche zurück. Dafür bekommt er 1 Sterntaler Pfand. Schieb ihn wieder zu Ben!', gut: 'Genau. In der Röhre sind immer noch zusammen 6 Sterntaler. Sie rutschen nur hin und her.', mehr: 'Da fehlt noch etwas. Ben bekommt 1 Sterntaler zurück.', weniger: 'Jetzt hat Ben zu viel bekommen. Das Pfand ist nur 1 Sterntaler.' }
    ];
    leer(wo); wo.appendChild(auf); wo.appendChild(bild); wo.appendChild(kn); wo.appendChild(unten);
    function male() {
      leer(bild);
      bild.setAttribute('role', 'img'); bild.setAttribute('aria-label', 'Röhre: bei Ben ' + links + ', beim Limostand ' + rechts + ' Sterntaler');
      bild.appendChild(x('div.kid-rohrende', {}, [f('all-ben', 'froh'), x('b', {}, 'Ben: ' + links)]));
      bild.appendChild(x('div.kid-rohrmitte', {}, [perlenreihe(links), x('i'), perlenreihe(rechts, '.kid-drueben')]));
      bild.appendChild(x('div.kid-rohrende', {}, [b('limo'), x('b', {}, 'Limo: ' + rechts)]));
      hin.disabled = !links; her.disabled = !rechts;
    }
    function schieb(d) { links -= d; rechts += d; ton('tipp'); leer(unten); male(); }
    hin = knopf('1 hinüber →', function () { schieb(1); }, true); her = knopf('← 1 zurück', function () { schieb(-1); }, true);
    ok = knopf('Fertig', function () {
      var t = teil[nr]; leer(unten);
      if (links !== t.l) { ton('fast'); unten.appendChild(antwort('hinweis', links < t.l ? t.mehr : t.weniger)); return; }
      ton('gut'); leer(kn); unten.appendChild(antwort('gut', t.gut)); nr++;
      weiterreihe(unten, 'Weiter', function () { if (nr < teil.length) { zeigt(); } else { zuviel(); } }).focus({ preventScroll: true });
    });
    function zeigt() { auf.lastChild.textContent = teil[nr].sagt; leer(unten); leer(kn); kn.appendChild(her); kn.appendChild(ok); kn.appendChild(hin); male(); }
    function zuviel() {
      var q = x('div'); auf.lastChild.textContent = 'Jetzt hat Ben große Pläne: Limo für die ganze Mannschaft! Das kostet 6 Sterntaler.'; leer(unten); leer(kn); kn.appendChild(q);
      stil(kn, 'display:block');
      fragerunde(q, [['Geht das durch diese Röhre?', ['Nein, auf Bens Seite liegen nur 4.', 'Ja, man muss nur kräftig schieben.', 'Ja, in der Röhre sind ja 6.'], 'Richtig. Hinüber kann nur, was auf Bens Seite liegt. Er müsste eine größere Röhre aufmachen oder mit der Rakete bezahlen.']], 'Weiter: Das ganze Blitznetz', function () { netz(); });
      male();
    }
    zeigt(); if (wo.dataset.lief) { nachOben(); } wo.dataset.lief = 1;
  }
  function netz() {
    var N = BLITZNETZ[S.stufe], gebuehr = N.gebuehr || [0, 0, 0, 0, 0, 0], hoch = schmal(), rohre = N.roehren.map(function (r) { return r.slice(); }), nr = 0, sparsam = 0, bezahlt = 0;
    var P = BLITZPLANET.map(function (p) { return hoch ? [p[2] === 50 ? 50 : p[2] < 50 ? 17 : 83, p[1] === 9 ? 8 : p[1] === 91 ? 92 : p[1] < 50 ? 31 : 69] : [p[1], p[2]]; });
    var feld = x('div.kid-netz.kid-blitznetz' + (hoch ? '.kid-hochkant' : '')), auf = aufgabe(), stand = x('p.kid-zaehler', { role: 'status' }), kn = x('div.kid-reihe', { style: 'justify-content:center' }), unten = x('div'), weg = [0], zu = false;
    function rohr(a, c) { return rohre.filter(function (r) { return r[0] === a && r[1] === c || r[0] === c && r[1] === a; })[0]; }
    function da(a, c) { var r = rohr(a, c); return r ? (r[0] === a ? r[2] : r[3]) : -1; }
    /* Billigster Weg, der gerade offen ist */
    function billig(von, besucht, betrag) {
      if (von === 5) { return 0; }
      var gut = 99, i, k;
      for (i = 1; i < 6; i++) { if (besucht.indexOf(i) < 0 && da(von, i) >= betrag) { k = billig(i, besucht.concat([i]), betrag) + gebuehr[i]; if (k < gut) { gut = k; } } }
      return gut;
    }
    function kosten() { return weg.reduce(function (s, i) { return s + gebuehr[i]; }, 0); }
    function einkauf() { return N.kauf[nr]; }
    function sagt() { var k = einkauf(); return (nr ? 'Jetzt möchte Ben ' : 'Ben möchte ') + k[1] + ' für ' + sterntaler(k[2]) + ' kaufen. ' + (nr ? 'Schau genau hin, in den Röhren hat sich etwas verschoben!' : 'Finde einen Weg von Ben zum Stand: Tippe Planet für Planet an. Es geht nur weiter, wenn auf deiner Seite der Röhre genug liegt.' + (gross() ? ' Jeder Planet unterwegs verlangt eine kleine Gebühr. Such den billigsten Weg!' : '')); }
    function male(fokus) {
      var hier = weg[weg.length - 1];
      leer(feld);
      feld.appendChild(x('div.kid-netzlinien', { svg: strahlenbild(P, rohre.map(function (r) { var i = weg.indexOf(r[0]), j = weg.indexOf(r[1]), an = i >= 0 && j >= 0 && Math.abs(i - j) === 1; return [r[0], r[1], 'kid-roehre' + (an ? ' kid-wegan' : '')]; })) }));
      rohre.forEach(function (r) {
        var a = P[r[0]], c = P[r[1]], t = hoch ? 0.36 : 0.32;
        [[a, c, r[2]], [c, a, r[3]]].forEach(function (q) { feld.appendChild(anPlatz(x('span.kid-stand' + (q[2] ? '' : '.kid-null'), { 'aria-hidden': 'true' }, String(q[2])), [q[0][0] + (q[1][0] - q[0][0]) * t, q[0][1] + (q[1][1] - q[0][1]) * t])); });
      });
      BLITZPLANET.forEach(function (p, i) {
        var frei = da(hier, i), text = p[0] + (i === hier ? ', hier bist du' : frei >= 0 ? ', Röhre mit ' + sterntaler(frei) + ' auf deiner Seite' : '') + (gebuehr[i] ? ', Gebühr ' + gebuehr[i] : '');
        var k = x('button.kid-planet' + (weg.indexOf(i) >= 0 ? '.kid-besucht' : '') + (i === hier ? '.kid-binhier' : ''), { 'aria-label': text, disabled: zu, klick: function () { gehe(i); } }, [i === 0 ? f('all-ben', 'froh') : i === 5 ? b(einkauf()[0]) : null, x('b', {}, p[0]), gebuehr[i] ? x('i', {}, '+' + gebuehr[i]) : null]);
        k.style.setProperty('background', p[3], 'important'); feld.appendChild(anPlatz(k, P[i]));
      });
      stand.textContent = 'Einkauf ' + (nr + 1) + ' von ' + N.kauf.length + ': ' + sterntaler(einkauf()[2]) + (gross() ? ', Gebühr bisher: ' + kosten() : '');
      if (fokus != null) { feld.querySelectorAll('button')[fokus].focus({ preventScroll: true }); }
    }
    function gehe(i) {
      var hier = weg[weg.length - 1], frei = da(hier, i), betrag = einkauf()[2]; leer(unten);
      if (i === hier) { return; }
      if (weg.indexOf(i) >= 0) { weg = weg.slice(0, weg.indexOf(i) + 1); ton('tipp'); male(i); return; }
      if (frei < 0) { ton('fast'); unten.appendChild(antwort('hinweis', 'Von ' + BLITZPLANET[hier][0] + (i === 5 ? ' zum Stand' : ' nach ' + BLITZPLANET[i][0]) + ' gibt es keine Röhre.')); return; }
      if (frei < betrag) { ton('fast'); unten.appendChild(antwort('hinweis', frei ? 'Hier geht es nicht weiter. Auf dieser Seite liegen nur ' + sterntaler(frei) + ', du brauchst aber ' + betrag + '. Such einen anderen Weg!' : 'Hier geht es nicht weiter. Auf dieser Seite der Röhre liegt gerade gar nichts. Such einen anderen Weg!')); return; }
      weg.push(i); ton('tipp'); male(i); if (i === 5) { da2(); }
    }
    function da2() {
      var betrag = einkauf()[2], kost = kosten(), min = billig(0, [0], betrag), letzter = nr === N.kauf.length - 1, texte;
      zu = true; ton('gut'); male();
      texte = ['Zisch! Der Blitz ist da, über ' + undliste(weg.slice(1, -1).map(function (i) { return BLITZPLANET[i][0]; })) + '.'];
      if (gross()) { texte.push(kost === min ? 'Gebühr: ' + kost + '. Billiger geht es gerade nicht!' : 'Gebühr: ' + kost + '. Es gab auch einen Weg für ' + min + '. Siehst du ihn?'); }
      if (!nr) { texte.push('In jeder Röhre auf dem Weg sind jetzt ' + betrag + ' Sterntaler auf die andere Seite gerutscht.'); }
      unten.appendChild(antwort('gut', texte));
      var reihe = x('div.kid-reihe'), w = knopf(letzter ? 'Weiter: Rakete oder Blitz?' : 'Nächster Einkauf', function () {
        var i, r;
        for (i = 0; i < weg.length - 1; i++) { r = rohr(weg[i], weg[i + 1]); if (r[0] === weg[i]) { r[2] -= betrag; r[3] += betrag; } else { r[3] -= betrag; r[2] += betrag; } }
        if (kost === min) { sparsam++; } bezahlt += kost; zu = false; weg = [0];
        if (letzter) { karten(sparsam, bezahlt); return; }
        nr++; auf.lastChild.textContent = sagt(); leer(unten); male(); nachOben();
      });
      reihe.appendChild(w); if (gross() && kost > min) { reihe.appendChild(knopf('Anderen Weg suchen', function () { zu = false; weg = [0]; leer(unten); male(0); }, true)); }
      unten.appendChild(reihe); w.focus({ preventScroll: true });
    }
    kn.appendChild(knopf('Zurück zu Ben', function () { if (zu) { return; } weg = [0]; leer(unten); ton('tipp'); male(0); }, true));
    leer(wo); auf.lastChild.textContent = sagt(); wo.appendChild(auf); wo.appendChild(stand); wo.appendChild(feld); wo.appendChild(kn); wo.appendChild(unten); male(); nachOben();
  }
  function karten(sparsam, bezahlt) {
    leer(wo); wo.appendChild(aufgabe('Langsame Rakete oder schneller Blitz? Was passt besser?'));
    sortiere(wo, misch(EILKARTEN.filter(function (c) { return gross() || !c[4]; })).map(function (c) { return { t: c[0], b: c[1], r: c[2], w: c[3] }; }), ['Mit der Rakete', 'Mit dem Blitz'], function () { ende(sparsam, bezahlt); }); nachOben();
  }
  function ende(sparsam, bezahlt) {
    schlussbild(wo, FERTIGBILD.limo(), 'all-ben', 'Prost! Du hast den Blitz durch das ganze Netz gelenkt. Und meine Limo ist noch richtig kalt!',
      [gross() ? 'Drei Einkäufe, zusammen ' + bezahlt + ' Gebühr. ' + (sparsam === 3 ? 'Du hast jedes Mal den billigsten Weg gefunden!' : sparsam ? sparsam + ' Mal hast du den billigsten Weg gefunden.' : 'Beim nächsten Mal findest du bestimmt billigere Wege.') : 'Alle drei Einkäufe sind angekommen!', gross() ? 'Im echten Lightning-Netz sucht eine App den Weg in Sekunden. Nachteile gibt es auch: Große Beträge bleiben öfter stecken, und das Netz ist komplizierter.' : 'Für kleine Sachen nimmst du den Blitz, für große die Rakete.'],
      [['Noch einmal blitzen', function () { netz(); }]], fertig);
  }
  roehre();
};

/* 24 Achterbahn */
SPIEL[23] = function (wo, fertig) {
  function kurve(werte) {
    var w = 600, h = 220, max = Math.max.apply(null, werte.concat([40])), n = 6, p = werte.map(function (v, i) { return [42 + i * (w - 84) / (n - 1), h - 26 - v / max * (h - 116)]; }), e = p[p.length - 1];
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true"><rect width="' + w + '" height="' + h + '" fill="#3B1D4E"/>' + '<path d="M0 ' + (h - 24) + 'h' + w + '" stroke="#E0679A" stroke-width="5"/>' +
      p.map(function (q) { return '<path d="M' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + 'V' + (h - 24) + '" stroke="#F4F7F8" stroke-width="3" opacity=".45"/>'; }).join('') +
      '<path d="M' + p.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L') + '" fill="none" stroke="#FFE27A" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(' + (e[0] - 24).toFixed(1) + ' ' + (e[1] - 42).toFixed(1) + ') scale(.750)">' + BILD.wagen + '</g>' +
      '<text x="' + e[0].toFixed(1) + '" y="' + (e[1] - 44).toFixed(1) + '" text-anchor="middle" font-size="34" font-weight="700" fill="#fff">' + werte[werte.length - 1] + '</text></svg>';
  }
  function raten() {
    var werte = [20], treffer = 0, runden = 5, bild = x('div.kid-buehne.kid-kurve'), stand = x('p.kid-zaehler', { role: 'status' }), kn = x('div.kid-reihe', { style: 'justify-content:center' }), unten = x('div');
    leer(wo); wo.appendChild(aufgabe('So viele Muscheln kosten 10 Sterntaler heute. Fährt der Preis morgen nach oben oder nach unten? Du darfst fünfmal raten!'));
    wo.appendChild(bild); wo.appendChild(stand); wo.appendChild(kn); wo.appendChild(unten);
    function male() { bild.innerHTML = kurve(werte); }
    function tippe(rauf) {
      var alt = werte[werte.length - 1], hoch = Math.random() < 0.5, um = misch([2, 3, 5, 8, 12])[0], neu, recht;
      neu = hoch ? alt + um : Math.max(2, alt - um); if (neu === alt) { neu = alt + um; hoch = true; }
      werte.push(neu); recht = hoch === rauf; if (recht) { treffer++; } ton(recht ? 'gut' : 'fast'); male();
      stand.textContent = (hoch ? 'Rauf auf ' : 'Runter auf ') + neu + '! ' + (recht ? 'Richtig geraten.' : 'Leider falsch geraten.') + ' Bisher ' + treffer + ' von ' + (werte.length - 1) + '.';
      if (werte.length > runden) {
        leer(kn);
        unten.appendChild(antwort('', [treffer === 5 ? 'Fünf von fünf, wow! Das war aber Glück: Ungefähr jeder Zweiunddreißigste schafft das, ganz ohne etwas zu wissen.' : treffer === 0 ? 'Fünfmal falsch! Das ist genauso selten wie fünfmal richtig.' : 'Du hast ' + treffer + ' von 5 Mal richtig geraten.', 'Mit einer geworfenen Münze liegt man im Schnitt genauso oft richtig. Hier hat nämlich der Zufall entschieden. Auch echte Preise von einem Tag auf den anderen kann niemand zuverlässig vorhersagen.']));
        weiterreihe(unten, 'Weiter: Wünsche und Pläne', function () { plan(0); }).focus({ preventScroll: true });
      }
    }
    kn.appendChild(knopf('▲ Rauf', function () { tippe(true); }, true)); kn.appendChild(knopf('▼ Runter', function () { tippe(false); }, true));
    male(); stand.textContent = 'Heute kosten 10 Sterntaler 20 Muscheln.'; if (wo.dataset.lief) { nachOben(); } wo.dataset.lief = 1;
  }
  function viel(v) { return v >= 1000 ? tausend(v) : zahl(v); }
  function plan(nr) {
    var liste = STERNWUNSCH.filter(function (w) { return gross() || !w.g; }), W = liste[nr], letzter = nr === liste.length - 1, wahl = x('div.kid-auswahl.kid-verstecke.kid-plan'), unten = x('div'), gesehen = {};
    leer(wo); wo.appendChild(x('p.kid-aufgabe', {}, 'Wunsch ' + (nr + 1) + ' von ' + liste.length));
    wo.appendChild(aufgabe('Mila hat ' + muscheln(W.hat) + ' gespart. ' + W.wann.charAt(0).toUpperCase() + W.wann.slice(1) + ' möchte sie davon ' + W.satz + ' bezahlen. Sparschwein oder Achterbahn? Probier aus, was bis dahin passieren kann!'));
    wo.appendChild(x('div.kid-ereignis.kid-post.kid-spruch', {}, [b(W.bild), x('div', {}, [x('b', {}, W.name + ' ' + W.wann), x('p', {}, W.braucht === W.hat ? 'Kostet ' + muscheln(W.hat) + '.' : 'Heute kostet das ' + muscheln(W.hat) + '. In 15 Jahren sind es ungefähr ' + tausend(W.braucht) + ', weil alles langsam teurer wird.')])]));
    wo.appendChild(x('div', { style: 'height:.9rem' }));
    [['Alles ins Sparschwein', 'sparschwein', 0, 'schweinsagt'], ['Halb und halb', 'tausch', 0.5, 'halbsagt'], ['Alles in Sternengeld', 'wagen', 1, 'bahnsagt']].forEach(function (a, i) {
      wahl.appendChild(x('button.kid-ding', { 'aria-pressed': 'false', klick: function () {
        var werte = W.fahrten.map(function (v) { return Math.round((W.hat * (1 - a[2]) + v * a[2]) * 10) / 10; }), gut = werte.filter(function (v) { return v >= W.braucht; }).length, reihe = x('div.kid-fahrten');
        gesehen[i] = 1; ton('tipp'); leer(unten); wahl.querySelectorAll('button').forEach(function (k, j) { k.setAttribute('aria-pressed', String(i === j)); });
        reihe.setAttribute('role', 'img'); reihe.setAttribute('aria-label', 'Zehn Beispiele: ' + werte.map(viel).join(', ') + '. ' + gut + ' Mal reicht es.');
        misch(werte).forEach(function (v) { reihe.appendChild(x('span' + (v >= W.braucht ? '.kid-reicht' : ''), {}, [x('b', {}, viel(v)), x('i', {}, v >= W.braucht ? '✓' : '✗')])); });
        unten.appendChild(x('p.kid-info', { style: 'margin-bottom:.5rem' }, 'So viele Muscheln sind es am Ende. Zehn ausgedachte Beispiele:')); unten.appendChild(reihe);
        unten.appendChild(antwort('', ['Es reicht bei ' + gut + ' von 10.', W[a[3]]]));
        if (Object.keys(gesehen).length < 2) { unten.appendChild(x('p.kid-info', {}, 'Probier noch etwas anderes aus. Dann geht es weiter.')); return; }
        weiterreihe(unten, letzter ? 'Weiter: Was stimmt wirklich?' : 'Nächster Wunsch', function () { if (letzter) { geruechte(); } else { plan(nr + 1); } });
      } }, [b(a[1]), a[0]]));
    });
    wo.appendChild(wahl); wo.appendChild(unten); nachOben();
  }
  function geruechte() {
    leer(wo); wo.appendChild(aufgabe('Über Bitcoin wird viel erzählt. Was stimmt, was stimmt nicht und wo kommt es darauf an?'));
    sortiere(wo, misch(GERUECHT.filter(function (g) { return gross() || !g[4]; })).map(function (g) { return { t: g[0], b: g[1], r: g[2], w: g[3] }; }), ['Stimmt', 'Stimmt nicht', 'Kommt darauf an'], meinung); nachOben();
  }
  function meinung() {
    var gewaehlt = { gut: [], schlecht: [] }, kn, feld = x('div.kid-zwei');
    leer(wo); wo.appendChild(aufgabe('Jetzt bist du gefragt! Was findest du an Geld wie Bitcoin gut und was nicht so gut? Such auf jeder Seite mindestens eins aus.'));
    [['gut', 'Das finde ich gut'], ['schlecht', 'Das finde ich nicht so gut']].forEach(function (s) {
      var l = x('div.kid-wahl.kid-meinung');
      MEINUNG[s[0]].filter(function (m) { return gross() || !m[1]; }).forEach(function (m) {
        l.appendChild(x('button', { 'aria-pressed': 'false', klick: function () { var a = gewaehlt[s[0]], i = a.indexOf(m[0]); if (i >= 0) { a.splice(i, 1); } else { a.push(m[0]); } this.setAttribute('aria-pressed', String(i < 0)); ton('tipp'); kn.disabled = !gewaehlt.gut.length || !gewaehlt.schlecht.length; } }, m[0]));
      });
      feld.appendChild(x('div.kid-feld' + (s[0] === 'gut' ? '' : '.kid-sand'), {}, [x('h4', {}, s[1]), l]));
    });
    wo.appendChild(feld); kn = weiterreihe(wo, 'Das ist meine Meinung', function () { ende(gewaehlt); }); kn.disabled = true; nachOben();
  }
  function ende(m) {
    schlussbild(wo, FERTIGBILD.achterbahn(), 'all-klunker', '‚Garantiert‘ sage ich nie wieder! Mir ist immer noch ganz schwindelig. Du hättest mich ruhig vorher warnen können.',
      ['Du findest gut: ' + m.gut.join(' '), 'Du findest nicht so gut: ' + m.schlecht.join(' '), 'Eine eigene Meinung mit Gründen dafür und dagegen: Das schaffen viele Erwachsene nicht!'],
      [['Noch einmal fahren', raten]], fertig);
  }
  raten();
};
