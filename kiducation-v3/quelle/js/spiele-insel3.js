/* Spiele der Schildkröteninsel, Orte 13 bis 18 */
function geld(n, sorte) { return n + ' ' + GELDNAME[sorte][n === 1 ? 0 : 1]; }
function perlen(n) { return geld(n, 'perle'); }
function bilderreihe(name, n, frei) { var s = '', i; for (i = 0; i < n; i++) { s += ic(name); } for (i = 0; i < (frei || 0); i++) { s += '<i class="kid-frei"></i>'; } return s; }
/* Eine Figur sagt etwas */
function spruch(wer, laune, text, arme) { return x('div.kid-ereignis.kid-post.kid-spruch', {}, [x('span.kid-ereignisfigur', {}, f(wer, laune, arme)), x('div', {}, [x('b', {}, sagtWer(wer)), x('p', {}, '„' + text + '“')])]); }
function posten(name, klein, n, bild, art) { return x('div.kid-posten' + (art || ''), {}, [x('span', {}, [x('b', {}, name), klein ? x('i', {}, klein) : null]), x('strong', {}, [String(n).replace('-', '−'), bild ? b(bild) : null])]); }
function vergleichsbalken(zeilen, einheit) {
  var m = Math.max.apply(null, zeilen.map(function (z) { return z[1]; })) || 1;
  return x('div.kid-vergleich', {}, zeilen.map(function (z) { return x('div.kid-balken', {}, [x('span', {}, z[0]), x('span.kid-lauf', {}, [x('i' + (z[2] ? '.kid-o' : ''), { style: 'width:calc((100% - 7rem) * ' + (z[1] / m).toFixed(3) + ')', 'aria-hidden': 'true' }), x('b', {}, zahl(z[1]) + ' ' + einheit)])]); }));
}

/* 13 Geldwechsler */
SPIEL[12] = function (wo, fertig) {
  var kunden = WECHSEL[S.stufe];
  function tafel(zeilen) {
    return x('div.kid-tafel', { role: 'img', 'aria-label': 'Kurstafel. ' + zeilen.map(function (z) { return geld(z[0], z[1]) + ' sind ' + perlen(z[2]); }).join('. ') },
      zeilen.map(function (z) { return x('span', {}, [x('strong', {}, String(z[0])), b(z[1]), x('i', {}, '='), x('strong', {}, String(z[2])), b('perle')]); }));
  }
  function kunde(nr) {
    var k = kunden[nr], zur = k.zurueck, je = zur ? k.kurs[0] : k.kurs[1], hinein = zur ? k.kurs[1] : k.kurs[0], pakete = k.hat / hinein, ziel = pakete * je, bringt = zur ? 'perle' : k.geld, gibt = zur ? 'muschel' : 'perle';
    var n = 0, hilfe = !gross(), tisch = x('div.kid-pakete'), steuer = x('div'), unten = x('div');
    leer(wo);
    wo.appendChild(x('p.kid-aufgabe', {}, 'Kunde ' + (nr + 1) + ' von ' + kunden.length));
    wo.appendChild(aufgabe(k.neu || (nr ? 'Der Nächste, bitte! Wie viele Perlen bekommt er?' : 'Du hilfst heute Sami in der Wechselstube. Auf der Tafel steht der Kurs. Leg genau so viele Perlen hin, wie der Kunde bekommt!')));
    wo.appendChild(tafel(k.tafel)); wo.appendChild(spruch(k.wer, 'froh', k.sagt)); wo.appendChild(tisch); wo.appendChild(steuer); wo.appendChild(unten);
    /* Immer ein Päckchen auf dem Tisch: oben, was der Kunde bringt, unten, was er dafür bekommt */
    function male() {
      var i, rest = n, hier;
      leer(tisch);
      tisch.setAttribute('aria-label', 'Auf dem Tisch: ' + geld(k.hat, bringt) + '. Dafür liegen schon da: ' + geld(n, gibt)); tisch.setAttribute('role', 'img');
      if (!hilfe) {
        tisch.appendChild(x('div.kid-paket.kid-lose', {}, [x('span', { svg: bilderreihe(bringt, k.hat) }), x('span.kid-dafuer', { svg: bilderreihe(gibt, n) })])); return;
      }
      for (i = 0; i < pakete; i++) {
        hier = Math.min(rest, je); rest -= hier;
        tisch.appendChild(x('div.kid-paket' + (hier === je ? '.kid-an' : ''), {}, [x('span', { svg: bilderreihe(bringt, hinein) }), x('span.kid-dafuer', { svg: bilderreihe(gibt, hier, je - hier) })]));
      }
      if (rest) { tisch.appendChild(x('div.kid-paket.kid-zuviel', {}, x('span.kid-dafuer', { svg: bilderreihe(gibt, rest) }))); }
    }
    steuer.appendChild(x('div.kid-wechseln', {}, [drehregler(GELDNAME[gibt][1] + ' für den Kunden', GELDNAME[gibt][1], 0, 0, ziel + 4, function (w) { n = w; leer(unten); male(); }), knopf('Fertig gewechselt', pruefe)]));
    function pruefe() {
      leer(unten);
      if (n !== ziel) {
        ton('fast'); hilfe = true; male();
        unten.appendChild(antwort('hinweis', n < ziel ? 'Das ist noch zu wenig. Mach Päckchen: Immer ' + geld(hinein, bringt) + ' gegen ' + geld(je, gibt) + '.' : 'Halt, das ist zu viel! Sonst ist Samis Kasse bald leer. Immer ' + geld(hinein, bringt) + ' gegen ' + geld(je, gibt) + '.')); return;
      }
      var letzter = nr === kunden.length - 1;
      ton('gut'); hilfe = true; male(); leer(steuer);
      unten.appendChild(antwort('gut', 'Stimmt genau! ' + (zur ? 'Für jede Perle gibt es ' + je + ' Muscheln. ' + k.hat + ' mal ' + je + ' sind ' + ziel + '.' : geld(k.hat, bringt) + ' sind ' + pakete + ' Päckchen mit je ' + hinein + '. Dafür gibt es ' + geld(ziel, gibt) + '.')));
      weiterreihe(unten, letzter ? 'Weiter: Klunkers Idee' : 'Nächster Kunde', function () { if (letzter) { hinundher(); } else { kunde(nr + 1); nachOben(); } }).focus({ preventScroll: true });
    }
    male();
  }
  function hinundher() {
    var liste = x('div.kid-wahl');
    leer(wo);
    wo.appendChild(aufgabe('Käpt’n Klunker hat 27 Muscheln und eine Idee. Aber schau genau hin: Sami gibt 1 Perle für 3 Muscheln. Wer 1 Perle zurückbringt, bekommt dafür nur 2 Muscheln.'));
    wo.appendChild(spruch('klunker', 'frech', 'Ich wechsle einfach immer hin und her. Dann werde ich reich!', 'hoch'));
    wo.appendChild(x('p.kid-info', { style: 'margin-bottom:.8rem' }, 'Was passiert mit Klunkers Muscheln?'));
    misch(['Es werden immer weniger.', 'Es werden immer mehr.', 'Es bleiben gleich viele.']).forEach(function (t) { liste.appendChild(x('button', { klick: function () { wechsle(t.indexOf('weniger') > 0); } }, t)); });
    wo.appendChild(liste); nachOben();
  }
  function wechsle(richtig) {
    var n = 27, mal = 0, feld = x('div.kid-ereignis'), haufen = x('div.kid-menge'), kn = x('div.kid-reihe'), unten = x('div');
    leer(wo); wo.appendChild(aufgabe('Schauen wir nach! Lass Klunker dreimal hin und her wechseln.'));
    function male() { haufen.innerHTML = bilderreihe('muschel', n); }
    feld.appendChild(x('b', {}, 'Klunkers Muscheln')); feld.appendChild(haufen); male();
    kn.appendChild(knopf('Hin und her wechseln', function () {
      var p = n / 3, neu = p * 2; mal++;
      feld.appendChild(x('p.kid-rechnung', { 'aria-label': geld(n, 'muschel') + ' werden zu ' + perlen(p) + ' und dann zu ' + geld(neu, 'muschel') }, [String(n), b('muschel'), x('i', {}, '→'), String(p), b('perle'), x('i', {}, '→'), x('strong', {}, String(neu)), b('muschel')]));
      n = neu; male(); ton(mal < 3 ? 'tipp' : 'fast');
      if (mal === 3) {
        leer(kn);
        unten.appendChild(antwort('gut', [(richtig ? 'Du hattest recht! ' : '') + 'Von 27 Muscheln sind nur noch 8 übrig. Die anderen 19 liegen jetzt bei Sami.', 'Geldwechseln ist Samis Arbeit. Vom Unterschied zwischen den beiden Kursen lebt er.']));
        weiterreihe(unten, gross() ? 'Weiter: Klunkers eigene Wechselstube' : 'Und jetzt ein Eis!', gross() ? gebuehr : ende).focus({ preventScroll: true });
      }
    }));
    wo.appendChild(feld); wo.appendChild(kn); wo.appendChild(unten); nachOben();
  }
  function gebuehr() {
    var feld = x('div', { style: 'margin-top:1.2rem' });
    leer(wo); wo.appendChild(aufgabe('Klunker macht nebenan selbst eine Wechselstube auf. Lies beide Schilder genau!'));
    wo.appendChild(x('div.kid-zwei', {}, [
      x('div.kid-feld', {}, [x('h4', {}, 'Samis Wechselstube'), tafel([[3, 'muschel', 1]]), x('p.kid-info', {}, 'Keine Gebühr')]),
      x('div.kid-feld.kid-sand', {}, [x('h4', {}, 'Klunkers Super-Wechselstube'), tafel([[2, 'muschel', 1]]), x('p.kid-info', {}, 'Der beste Kurs der Insel!'), x('small', {}, 'Dazu kommen jedes Mal 4 Perlen Gebühr.')])]));
    wo.appendChild(feld);
    fragerunde(feld, [
      ['Noa hat 12 Muscheln. Wo bekommt sie mehr Perlen?', ['Bei Sami', 'Bei Klunker', 'Überall gleich viel'], 'Genau! Bei Sami sind es 4 Perlen. Klunker rechnet 6 aus, behält aber 4 davon als Gebühr. Da bleiben nur 2.'],
      ['Frau Taler hat 60 Muscheln. Wo bekommt sie mehr Perlen?', ['Bei Klunker', 'Bei Sami', 'Überall gleich viel'], 'Überraschung! Sami gibt 20 Perlen. Bei Klunker sind es 30 minus 4, also 26. Bei viel Geld fällt eine feste Gebühr kaum auf.'],
      ['Ben hat 24 Muscheln. Wo bekommt er mehr Perlen?', ['Überall gleich viel', 'Bei Sami', 'Bei Klunker'], 'Richtig gerechnet! Bei Sami sind es 8 Perlen. Bei Klunker sind es 12 minus 4, also auch 8.']
    ], 'Weiter: Endlich Eis!', ende);
    nachOben();
  }
  function ende() {
    schlussbild(wo, FERTIGBILD.wechsel(), 'mila', 'Endlich Eis! Es kostet 2 Perlen. Das sind heute 6 Muscheln. Jetzt kann ich auf jeder Insel rechnen!', ['Du hast ' + kunden.length + ' Kunden bedient und jedes Mal richtig gewechselt.',
      gross() ? 'Tipp für den nächsten Urlaub: Vergleiche immer, was du am Ende in der Hand hast. Gebühr und Kurs zählen beide.' : 'Im Urlaub kannst du das ausprobieren: Was kostet ein Eis dort in Euro?'], [['Noch einmal wechseln', function () { kunde(0); nachOben(); }]], fertig);
  }
  kunde(0);
};

/* 14 Drachenwerkstatt */
SPIEL[13] = function (wo, fertig) {
  var T = TEAM[S.stufe], namen = Object.keys(T.leute);
  function leine(n, von) {
    var d = x('div.kid-leine', { role: 'img', 'aria-label': n + ' von ' + von + ' Drachen sind fertig' }), i;
    for (i = 0; i < von; i++) { d.appendChild(x('span' + (i < n ? '.kid-an' : ''), {}, b('drachen'))); } return d;
  }
  /* Das beste Ergebnis, wenn alle auf ihrem besten Platz stehen */
  function bestes(i, frei) {
    if (i === T.stationen.length) { return 99; }
    return Math.max.apply(null, frei.map(function (p) { return Math.min(T.leute[p][i], bestes(i + 1, frei.filter(function (q) { return q !== p; }))); }));
  }
  function planen() {
    var platz = {}, stunden = 0, drachen = 0, stau = null, best = bestes(0, namen), feld = x('div.kid-stationen.kid-von' + T.stationen.length), oben = x('div'), unten = x('div'), kn = x('div.kid-reihe'), los;
    leer(wo);
    wo.appendChild(aufgabe('Wer übernimmt welche Arbeit? Die Zahl zeigt, wie viele Drachen jemand dort in einer Stunde schafft. Tippe an jeder Station auf ein Gesicht!'));
    wo.appendChild(oben); wo.appendChild(feld); wo.appendChild(kn); wo.appendChild(unten);
    los = knopf('Eine Stunde arbeiten', arbeite, false, 'uhr'); kn.appendChild(los);
    function tempo(s) { return platz[s] ? T.leute[platz[s]][T.stationen.indexOf(s)] : 0; }
    function male() {
      leer(oben); oben.appendChild(x('p.kid-zaehler', { role: 'status' }, drachen + ' von ' + T.ziel + ' Drachen sind fertig. Vergangen: ' + stunden + (stunden === 1 ? ' Stunde' : ' Stunden'))); oben.appendChild(leine(drachen, T.ziel));
      leer(feld);
      T.stationen.forEach(function (s, i) {
        feld.appendChild(x('div.kid-station' + (stau === s ? '.kid-stau' : ''), {}, [x('div.kid-stationname', {}, [b(STATION[s][1]), x('b', {}, STATION[s][0]), stau === s ? x('i', {}, 'Stau!') : null]),
          x('div.kid-gesichter', { role: 'group', 'aria-label': STATION[s][0] }, namen.map(function (p) {
            var an = platz[s] === p;
            return x('button.kid-gesicht', { 'aria-pressed': String(an), 'aria-label': sagtWer(p) + ' beim ' + STATION[s][0] + ', schafft ' + T.leute[p][i] + ' in der Stunde', klick: function () {
              T.stationen.forEach(function (q) { if (platz[q] === p) { platz[q] = null; } }); if (!an) { platz[s] = p; } stau = null; ton('tipp'); leer(unten); male();
              var neu = feld.querySelectorAll('.kid-station')[i].querySelectorAll('button')[namen.indexOf(p)]; neu.focus({ preventScroll: true });
            } }, [f(p, 'froh', an ? 'hoch' : ''), x('strong', {}, String(T.leute[p][i]))]);
          }))]));
      });
      los.disabled = T.stationen.some(function (s) { return !platz[s]; });
    }
    function arbeite() {
      var min = Math.min.apply(null, T.stationen.map(tempo)), gleich = T.stationen.every(function (s) { return tempo(s) === min; }), n = Math.min(min, T.ziel - drachen), satz;
      stau = gleich ? null : T.stationen.filter(function (s) { return tempo(s) === min; })[0];
      drachen += n; stunden++; male(); leer(unten);
      satz = (n === 1 ? 'In dieser Stunde ist 1 Drachen fertig geworden. ' : 'In dieser Stunde sind ' + n + ' Drachen fertig geworden. ') + (gleich ? 'Alle sind gleich schnell, nichts staut sich!' : min === best ? 'Beim ' + STATION[stau][0] + ' liegt zwar ein Stapel. Aber schneller geht es mit diesen Leuten nicht.' : 'Beim ' + STATION[stau][0] + ' staut es sich, dort schafft ' + sagtWer(platz[stau]) + ' nur ' + min + '. Kann das jemand schneller?');
      ton(min === best ? 'gut' : 'fast'); unten.appendChild(antwort(min === best ? 'gut' : 'hinweis', satz));
      if (drachen >= T.ziel) { leer(kn); fertigGebaut(); }
    }
    function fertigGebaut() {
      var schnell = Math.ceil(T.ziel / best);
      leer(unten); ton('gut'); feld.querySelectorAll('button').forEach(function (k) { k.disabled = true; });
      unten.appendChild(antwort('gut', [T.ziel + ' Drachen sind fertig! Ihr habt ' + stunden + ' Stunden gebraucht.', stunden > schnell ? 'Wenn jeder gleich am richtigen Platz steht, geht es sogar in ' + schnell + ' Stunden.' : 'Schneller geht es nicht. Du bist ein echter Meister!']));
      unten.appendChild(vergleichsbalken([['Noa allein', 12], ['Alle zusammen', stunden, 1]], 'Stunden'));
      weiterreihe(unten, gross() ? 'Weiter: Hilfe kommt!' : 'Weiter: Was ist Arbeit?', gross() ? hilfe : arbeit).focus({ preventScroll: true });
    }
    male(); if (wo.dataset.lief) { nachOben(); } wo.dataset.lief = 1;
  }
  /* Nur für Große: Ein fünfter Helfer nützt nur dort, wo es sich staut */
  function hilfe() {
    var team = [['schneiden', 'wolle', 6], ['kleben', 'noa', 5], ['malen', 'lin', 3], ['knoten', 'ben', 5]], feld = x('div.kid-stationen.kid-von4'), unten = x('div');
    leer(wo); wo.appendChild(aufgabe('Das ganze Dorf will Drachen! Es fehlen noch 20. Zum Glück kommt Tarik dazu. Er schafft überall 2 Drachen in der Stunde. Wo soll er mitmachen?'));
    team.forEach(function (t) {
      feld.appendChild(x('button.kid-station.kid-waehlbar', { klick: function () {
        var tempo = Math.min.apply(null, team.map(function (q) { return q[2] + (q === t ? 2 : 0); })), std = Math.ceil(20 / tempo);
        leer(unten);
        if (t[0] !== 'malen') { ton('fast'); unten.appendChild(antwort('hinweis', 'Beim ' + STATION[t[0]][0] + ' geht es jetzt schneller. Aber der Stapel vor dem Malen wird nur noch höher! Es bleibt bei 3 Drachen in der Stunde. Das dauert ' + std + ' Stunden.')); return; }
        feld.querySelectorAll('button').forEach(function (k) { k.disabled = true; }); this.classList.add('kid-gewaehlt');
        ton('gut'); unten.appendChild(antwort('gut', ['Genau! Beim Malen schaffen Lin und Tarik zusammen 5. Jetzt werden überall mindestens 5 Drachen in der Stunde fertig. Nach ' + std + ' Stunden ist alles geschafft.', 'Die langsamste Stelle heißt Engpass. Nur dort macht ein zusätzlicher Helfer alle schneller.']));
        weiterreihe(unten, 'Weiter: Wer bekommt wie viel?', lohn).focus({ preventScroll: true });
      } }, [x('span.kid-stationname', {}, [b(STATION[t[0]][1]), x('b', {}, STATION[t[0]][0])]), x('span.kid-gesicht.kid-an', {}, [f(t[1], 'froh', 'hoch'), x('strong', {}, String(t[2]))])]));
    });
    wo.appendChild(feld); wo.appendChild(unten); nachOben();
  }
  function lohn() {
    var gesehen = {}, akt = -1, wahl = x('div.kid-wahl.kid-regeln'), tafel = x('div'), unten = x('div'), team = ['wolle', 'noa', 'lin', 'ben', 'tarik'];
    function male() {
      leer(wahl); LOHN.forEach(function (l, i) { wahl.appendChild(x('button' + (akt === i ? '.kid-dran' : ''), { 'aria-pressed': String(akt === i), klick: function () { akt = i; gesehen[i] = 1; ton('tipp'); male(); wahl.querySelectorAll('button')[i].focus({ preventScroll: true }); } }, [x('b', {}, (gesehen[i] ? '✓ ' : '') + l[0]), x('span', {}, l[1])])); });
      leer(tafel); leer(unten); if (akt < 0) { return; }
      tafel.appendChild(x('div.kid-rat.kid-fuenf', {}, team.map(function (p, i) { return x('div.kid-kopfkarte.kid-an', {}, [f(p, LOHN[akt][2][i] < 8 ? 'denkt' : 'froh'), x('b', {}, sagtWer(p)), x('strong', {}, String(LOHN[akt][2][i]))]); })));
      tafel.appendChild(antwort('', LOHN[akt][3]));
      if (Object.keys(gesehen).length < 3) { unten.appendChild(x('p.kid-info', {}, 'Schau dir alle drei Vorschläge an. Dann entscheidest du.')); return; }
      weiterreihe(unten, 'Ich bin für: ' + LOHN[akt][0], function () { ende(LOHN[akt][0]); });
    }
    leer(wo); wo.appendChild(aufgabe('Das Dorf bezahlt 45 Perlen für die Drachen. Wolle, Noa, Lin und Ben waren den ganzen Tag da, Tarik erst ab Mittag. Wie teilt ihr das Geld auf?'));
    wo.appendChild(wahl); wo.appendChild(tafel); wo.appendChild(unten); male(); nachOben();
  }
  function arbeit() {
    leer(wo); wo.appendChild(aufgabe('Beim Drachenbauen haben alle geholfen, ganz ohne Geld. War das trotzdem Arbeit? Sortiere mit!'));
    sortiere(wo, misch(ARBEIT).map(function (a) { return { t: a[0], b: a[1], r: a[2], w: a[3] }; }), ['Arbeit mit Lohn', 'Arbeit ohne Lohn', 'Nur zum Spaß'], function () { ende(); }); nachOben();
  }
  function ende(regel) {
    schlussbild(wo, FERTIGBILD.drachen(12), 'noa', 'Schau mal nach oben! Allein hätte ich das nie geschafft. Zusammen waren wir richtig schnell.', regel ? ['Du hast dich entschieden für: ' + regel + '. Eine richtige Lösung gibt es hier nicht. Darüber, was gerechter Lohn ist, wird jedes Jahr neu verhandelt.', 'Übrigens: Kochen, trösten und aufräumen sind auch Arbeit. Dafür gibt es meistens überhaupt keinen Lohn.'] : ['Jeder hat gemacht, was er am besten kann. Das nennt man Arbeitsteilung.', 'Viele Arbeiten sind wichtig, auch wenn niemand dafür bezahlt.'], [['Noch einmal bauen', planen]], fertig);
  }
  planen();
};

/* 15 Bankchef */
SPIEL[14] = function (wo, fertig) {
  function los() {
    var kunden = gross() ? [['mila', 10], ['ben', 10], ['wolle', 20]] : [['mila', 5], ['ben', 5], ['wolle', 10]];
    var konten = 0, tresor, kredite = [], stand = x('div.kid-bankstand'), feld = x('div'), panik = false;
    kunden.forEach(function (k) { konten += k[1]; }); tresor = konten;
    function verliehen() { return kredite.reduce(function (s, k) { return s + k.betrag; }, 0); }
    /* Drei Kacheln: Was liegt im Tresor, was ist verliehen, was gehört den Kunden? */
    function maleStand() {
      function kachel(bild, name, n, unten, art) { return x('div.kid-kachel' + (art || ''), {}, [x('div.kid-kachelkopf', {}, [b(bild), x('b', {}, name)]), x('strong', { role: 'status' }, String(n)), unten]); }
      leer(stand);
      stand.appendChild(kachel('tresor', 'Im Tresor', tresor, x('div.kid-menge', { svg: bilderreihe('perle', tresor), 'aria-hidden': 'true' })));
      stand.appendChild(kachel('vertrag', 'Verliehen', verliehen(), x('p', {}, kredite.length ? kredite.map(function (k) { return sagtWer(k.wer) + ': ' + k.betrag; }).join(', ') : 'Noch an niemanden')));
      stand.appendChild(kachel('buch', gross() ? 'Auf den Konten' : 'Gehört den Kunden', konten, x('p', {}, gross() ? 'So viel hat die Bank verspro\u00ADchen.' : 'So viel muss die Bank zurück\u00ADgeben.')));
    }
    leer(wo);
    var auf = aufgabe('Heute bist du Bankchef! ' + kunden.map(function (k) { return sagtWer(k[0]) + ' bringt ' + k[1]; }).join(', ') + ' Perlen. ' + (gross() ? 'Einen Teil darfst du als Kredit vergeben.' : 'Einen Teil darfst du verleihen.') + ' Aber überleg gut, wem!');
    wo.appendChild(auf); wo.appendChild(stand); wo.appendChild(feld); maleStand();
    var liste = KREDIT[S.stufe];
    function anfrage(nr) {
      var k = liste[nr], unten = x('div'), kn = x('div.kid-reihe'), passt = gross() || tresor >= k.betrag;
      leer(feld); if (nr) { auf.lastChild.textContent = 'Du bist der Bankchef. Wem leihst du etwas?'; }
      feld.appendChild(x('p.kid-info', {}, 'Anfrage ' + (nr + 1) + ' von ' + liste.length));
      feld.appendChild(x('div.kid-ereignis.kid-post.kid-spruch', {}, [x('span.kid-ereignisfigur', {}, f(k.wer, k.wer === 'klunker' ? 'frech' : 'froh')), b(k.bild), x('div', {}, [x('b', {}, sagtWer(k.wer)), x('p', {}, '„' + k.sagt + '“')])]));
      function entschieden(ja) {
        leer(kn); ton(ja ? 'gut' : 'tipp');
        if (ja) { kredite.push(k); if (gross()) { konten += k.betrag; } else { tresor -= k.betrag; } maleStand(); }
        unten.appendChild(antwort('', [ja ? k.ja : k.nein, ja && gross() ? (kredite.length === 1 ? 'Schau auf die Kacheln: Du hast ' + k.betrag + ' auf das Konto geschrieben. Dafür hat niemand Perlen in den Tresor gelegt! So entsteht Buchgeld.' : 'Auf den Konten stehen jetzt wieder ' + k.betrag + ' mehr.') : null]));
        weiterreihe(unten, nr < liste.length - 1 ? 'Der Nächste, bitte!' : 'Ein paar Wochen später', function () { if (nr < liste.length - 1) { anfrage(nr + 1); } else if (gross()) { markttag(); } else { abheben(); } nachOben(); }).focus({ preventScroll: true });
      }
      if (passt) { kn.appendChild(knopf(gross() ? 'Kredit geben: ' + k.betrag : 'Verleihen: ' + k.betrag, function () { entschieden(true); }, false, 'daumen')); }
      else { feld.appendChild(antwort('hinweis', 'So viele Perlen sind nicht mehr im Tresor. Hier musst du leider Nein sagen.')); }
      kn.appendChild(knopf('Lieber nicht', function () { entschieden(false); }, true));
      feld.appendChild(kn); feld.appendChild(unten);
    }
    /* Kleine: Ben will sein Geld zurück */
    function abheben() {
      var unten = x('div'), kn = x('div.kid-reihe');
      auf.lastChild.textContent = 'Ein paar Wochen später: Der erste Kunde braucht sein Geld.';
      leer(feld); feld.appendChild(spruch('ben', 'froh', 'Ich möchte meine 5 Perlen wiederhaben. Ich kaufe mir einen Drachen!'));
      kn.appendChild(knopf('Tresor aufschließen', function () {
        leer(kn);
        if (tresor >= 5) { tresor -= 5; konten -= 5; ton('gut'); maleStand(); unten.appendChild(antwort('gut', 'Kein Problem! Ben bekommt seine 5 Perlen und läuft fröhlich los.')); }
        else {
          panik = true; ton('fast');
          unten.appendChild(antwort('hinweis', ['Oh nein! Im Tresor ' + (tresor === 1 ? 'liegt nur noch 1 Perle' : 'liegen nur noch ' + tresor + ' Perlen') + '. Ben muss warten.', 'Das erzählt er allen. Plötzlich stehen auch Mila und Frau Wolle vor der Tür und wollen ihr Geld! Du musst die Bank zuschließen, bis jemand etwas zurückzahlt.']));
        }
        weiterreihe(unten, 'Wer zahlt zurück?', function () { rueckzahlung(0); nachOben(); }).focus({ preventScroll: true });
      }, false, 'tresor'));
      feld.appendChild(kn); feld.appendChild(unten);
    }
    /* Große: Markttag, Gerücht, Bankrun */
    function markttag() {
      auf.lastChild.textContent = 'Ein paar Wochen später: Du schaust ins Kontobuch.'; leer(feld);
      if (kredite.length) {
        feld.appendChild(x('div', { style: 'height:1rem' }));
        var q = x('div'); feld.appendChild(q);
        fragerunde(q, [['Auf den Konten stehen ' + konten + ' Perlen, im Tresor liegen nur ' + tresor + '. Wie kann das sein?', ['Die Bank hat Kredite einfach auf die Konten geschrieben.', 'Jemand hat Perlen gestohlen.', 'Du hast dich verzählt.'], 'Genau. Das meiste Geld gibt es nur als Zahl auf dem Konto. Solange nicht alle auf einmal ihre Perlen holen, geht das gut.']], 'Weiter: Markttag', geruecht);
      } else { geruecht(); }
    }
    function geruecht() {
      tresor -= 22; konten -= 22; maleStand(); leer(feld); auf.lastChild.textContent = 'Heute ist Markttag.';
      feld.appendChild(antwort('', 'Auf dem Markt wollen alle mit echten Perlen bezahlen. Die Kunden heben zusammen 22 ab. Im Tresor liegen noch 18.'));
      feld.appendChild(spruch('klunker', 'frech', 'Habt ihr schon gehört? Die Bank hat gar nicht alles im Tresor!'));
      var unten = x('div'), kn = x('div.kid-reihe'), wahl = x('div.kid-wahl', { style: 'margin-top:1rem' });
      if (!kredite.length) {
        feld.appendChild(kn); feld.appendChild(unten);
        kn.appendChild(knopf('Tresor aufschließen', function () { leer(kn); ton('gut'); unten.appendChild(antwort('gut', 'Alle rennen herbei. Aber im Tresor liegen genau 18 Perlen, so viel wie auf den Konten. Jeder könnte sein Geld bekommen, also gehen alle beruhigt nach Hause.')); weiterreihe(unten, 'Abrechnung', abrechnung).focus({ preventScroll: true }); }, false, 'tresor'));
        nachOben(); return;
      }
      feld.appendChild(x('p.kid-info', {}, 'Jetzt bekommen alle Angst. ' + konten + ' Perlen wollen sie sofort haben, aber nur 18 sind da. Was machst du?'));
      [['Die Tür zuschließen', 'Jetzt haben alle erst recht Angst. Die Schlange vor der Tür wird immer länger.', 0],
        ['Allen das Kontobuch zeigen', 'Du erklärst, wer sich was geliehen hat. Einige gehen beruhigt nach Hause. Aber viele sagen: „Ich will es trotzdem lieber sehen!“', 0],
        ['Im Münzturm Perlen leihen', 'Turmwart Ota leiht dir Perlen, bis die Kredite zurückgezahlt sind. Jetzt bekommt jeder sein Geld, der es haben will. Und weil jeder es bekommt, will es plötzlich fast keiner mehr.', 1]].forEach(function (w) {
        wahl.appendChild(x('button', { klick: function () {
          leer(unten); this.disabled = true; this.classList.add(w[2] ? 'kid-richtig' : 'kid-daneben'); ton(w[2] ? 'gut' : 'fast');
          unten.appendChild(antwort(w[2] ? 'gut' : 'hinweis', [w[1], w[2] ? 'So ein Ansturm heißt Bankrun. Zentralbanken können dann einspringen. Und in der EU ist Geld auf dem Konto bis 100.000 Euro pro Person und Bank gesichert.' : null]));
          if (w[2]) { wahl.querySelectorAll('button').forEach(function (k) { k.disabled = true; }); weiterreihe(unten, 'Wer zahlt zurück?', function () { rueckzahlung(0); nachOben(); }).focus({ preventScroll: true }); }
        } }, w[0]));
      });
      feld.appendChild(wahl); feld.appendChild(unten); nachOben();
    }
    function rueckzahlung(nr) {
      var k = kredite[0];
      leer(feld); auf.lastChild.textContent = 'Jetzt zeigt sich, wer sein Versprechen hält.';
      if (!k) { if (nr) { abrechnung(); return; } feld.appendChild(antwort('', 'Du hast nichts verliehen. Also zahlt auch niemand etwas zurück.')); weiterreihe(feld, 'Abrechnung', abrechnung); return; }
      kredite = kredite.slice(1);
      /* Zurückgezahlt wird bei den Großen vom Konto, bei den Kleinen mit Perlen aus der Tasche */
      if (k.gibt) { if (gross()) { konten -= k.gibt; } else { tresor += k.gibt; } }
      maleStand(); ton(k.gibt ? 'gut' : 'fast');
      feld.appendChild(x('div.kid-ereignis.kid-post.kid-spruch', {}, [x('span.kid-ereignisfigur', {}, f(k.wer, k.gibt ? 'strahlt' : 'frech', k.gibt ? 'hoch' : '')), b(k.bild), x('div', {}, [x('b', {}, sagtWer(k.wer)), x('p', {}, k.gibt ? 'zahlt alles zurück: ' + k.betrag + ' geliehene Perlen und ' + (k.gibt - k.betrag) + ' extra.' : 'ist einfach davongesegelt! Die ' + k.betrag + ' Perlen sind weg.')])]));
      weiterreihe(feld, kredite.length ? 'Weiter' : 'Abrechnung', function () { rueckzahlung(nr + 1); nachOben(); }).focus({ preventScroll: true });
      erledigt.push(k);
    }
    var erledigt = [];
    function abrechnung() {
      var plus = 0, minus = 0, gewinn, gut, satz;
      erledigt.forEach(function (k) { if (k.gibt) { plus += k.gibt - k.betrag; } else { minus += k.betrag; } });
      gewinn = plus - minus; gut = gewinn > 0 && !panik;
      satz = gewinn > 0 ? (panik ? 'Am Ende hat es gereicht, aber alle haben sich sehr erschrocken. Eine Bank braucht immer genug im Tresor.' : 'Alle können ihr Geld wiederhaben und die Bank hat etwas verdient. Davon bezahlt Frau Taler ihre Arbeit.')
        : gewinn === 0 ? 'Alles ist sicher. Aber die Bank hat nichts verdient und niemand konnte etwas Neues anfangen. Ein bisschen Risiko gehört zu einer Bank dazu.'
          : 'Der Bank fehlen jetzt ' + perlen(-gewinn) + '. Die gehören eigentlich den Kunden! ' + (gross() ? 'In echt haftet zuerst die Bank mit ihrem eigenen Geld. Reicht das nicht, springt die Einlagensicherung ein.' : 'In echt gibt es dafür eine Sicherung, damit niemand sein Geld verliert.');
      schlussbild(wo, FERTIGBILD.bank(gut), 'taler', gut ? 'Du bist ein kluger Bankchef! Ada backt das beste Brot der Insel und alle vertrauen uns.' : gewinn < 0 ? 'Autsch, das war teuer! Aber jetzt weißt du, wem man besser nichts leiht.' : 'Das war gar nicht so leicht, oder? Beim nächsten Mal wird es noch besser.', [satz], [['Noch einmal Bankchef sein', function () { los(); nachOben(); }]], fertig,
        x('div.kid-bilanz', {}, [posten('Extra bekommen', 'Zinsen von allen, die zurückgezahlt haben', plus, 'perle'), minus ? posten('Nicht zurückbekommen', 'Käpt’n Klunker ist weg', minus, 'perle') : null, posten(gewinn < 0 ? 'Verlust' : 'Gewinn', plus + ' − ' + minus, Math.abs(gewinn), 'perle', gewinn < 0 ? '.kid-minus' : '.kid-plus')]));
    }
    anfrage(0);
  }
  los();
};

/* 16 Gartenjahr */
SPIEL[15] = function (wo, fertig) {
  var sorten = Object.keys(SAAT).filter(function (s) { return SAAT[s][S.stufe]; }), brauch = gross() ? 8 : 6;
  function ernte(s, w) { return SAAT[s][S.stufe][w]; }
  function summe(beete, w) { return beete.reduce(function (n, s) { return n + ernte(s, w); }, 0); }
  function koerbe(n) { return n === 1 ? '1 Korb' : n + ' Körbe'; }
  function los() {
    var jahre = gross() ? misch([0, 1, 2, 3, misch([0, 1, 2, 3])[0]]).slice(0, 4) : misch([0, 1, misch([2, 3])[0]]), jahr = 0, beete = [null, null, null, null, null, null], saat = sorten[0], vorrat = 0, hunger = 0, liste = [];
    function pflanzen() {
      var feld = x('div.kid-beete'), wahl = x('div.kid-auswahl.kid-saat.kid-von' + sorten.length), info = x('p.kid-info', { role: 'status' }), kn = x('div.kid-reihe'), los2;
      leer(wo);
      wo.appendChild(x('h4.kid-tag', {}, 'Jahr ' + (jahr + 1) + ' von ' + jahre.length));
      wo.appendChild(aufgabe(jahr ? 'Neues Jahr, neues Glück! Willst du etwas anders machen? Niemand weiß, wie das Wetter wird.' : 'Such dir eine Sorte aus und tippe dann auf die Beete. Zum Essen braucht ihr jedes Jahr ' + koerbe(brauch) + '. Wie das Wetter wird, weiß niemand!'));
      wo.appendChild(wahl); wo.appendChild(feld); wo.appendChild(info); wo.appendChild(kn);
      los2 = knopf('Das Jahr beginnt', function () { wachsen(); }, false, 'sonne'); kn.appendChild(los2);
      function male() {
        leer(wahl);
        sorten.forEach(function (s) { wahl.appendChild(x('button.kid-ding', { 'aria-pressed': String(saat === s), klick: function () { saat = s; ton('tipp'); male(); wahl.querySelectorAll('button')[sorten.indexOf(s)].focus({ preventScroll: true }); } }, [b(s), SAAT[s].name])); });
        info.textContent = SAAT[saat].name + ': ' + SAAT[saat].mag;
        leer(feld);
        beete.forEach(function (s, i) {
          feld.appendChild(x('button.kid-beet' + (s ? '.kid-an' : ''), { 'aria-label': 'Beet ' + (i + 1) + ': ' + (s ? SAAT[s].name : 'leer'), klick: function () { beete[i] = saat; ton('tipp'); male(); feld.querySelectorAll('button')[i].focus({ preventScroll: true }); } }, s ? [b(s), b(s), b(s)] : x('span', {}, 'leer')));
        });
        los2.disabled = beete.indexOf(null) >= 0;
      }
      male(); if (jahr || wo.dataset.lief) { nachOben(); } wo.dataset.lief = 1;
    }
    function wachsen() {
      var w = jahre[jahr], n = summe(beete, w), W = WETTER[w], rest, fehlt, satz;
      rest = vorrat + n - brauch; fehlt = rest < 0 ? -rest : 0; if (fehlt) { hunger++; }
      liste.push({ w: w, n: n, beete: beete.slice() });
      leer(wo);
      wo.appendChild(x('h4.kid-tag', {}, 'Jahr ' + (jahr + 1) + ': ' + W[0]));
      wo.appendChild(x('div.kid-ereignis.kid-post.kid-spruch', {}, [b(W[1]), x('p', {}, W[2])]));
      wo.appendChild(x('div.kid-beete.kid-ernte', {}, beete.map(function (s) { var e = ernte(s, w); return x('div.kid-beet' + (e ? '.kid-an' : '.kid-kahl'), {}, [b(s), x('strong', {}, e ? '+' + e : '0')]); })));
      wo.appendChild(x('div.kid-bilanz', {}, [posten('Geerntet', jahr ? 'Dazu kommt der Vorrat vom letzten Jahr: ' + vorrat : null, n, 'korb'), posten('Gegessen', 'So viel braucht ihr jedes Jahr', brauch, 'korb'), fehlt ? posten('Es fehlen', 'Yara hilft euch aus', fehlt, 'korb', '.kid-minus') : posten('Im Vorrat', 'Für schlechte Zeiten', rest, 'korb', '.kid-plus')]));
      vorrat = Math.max(0, rest);
      satz = n === 0 ? 'Alles kaputt! Kein einziger Korb. Du hattest nur eine Sorte gepflanzt und genau die mochte das Wetter nicht.' : fehlt ? 'Das reicht nicht zum Essen. Zum Glück hilft Yara euch aus.' : beete.some(function (s) { return ernte(s, w) === 0; }) ? 'Ein Teil ist kaputtgegangen. Aber andere Beete haben es geschafft!' : 'Überall ist etwas gewachsen!';
      wo.appendChild(antwort(fehlt ? 'hinweis' : 'gut', satz)); ton(fehlt ? 'fast' : 'gut');
      jahr++;
      weiterreihe(wo, jahr < jahre.length ? 'Nächstes Jahr' : 'Zum Erntefest', jahr < jahre.length ? pflanzen : ende); nachOben();
    }
    function ende() {
      var melonen = ['melone', 'melone', 'melone', 'melone', 'melone', 'melone'], bunt = gross() ? ['melone', 'melone', 'karotte', 'kaktus', 'kaktus', 'erdbeere'] : ['melone', 'melone', 'karotte', 'karotte', 'kaktus', 'kaktus'];
      function reihe(b2) { return liste.map(function (l) { return summe(b2, l.w); }); }
      var dein = liste.map(function (l) { return l.n; }), M = reihe(melonen), B = reihe(bunt), nurMelonen = liste.every(function (l) { return l.beete.join() === melonen.join(); });
      function sum(a) { return a.reduce(function (p, q) { return p + q; }, 0); }
      function min(a) { return Math.min.apply(null, a); }
      schlussbild(wo, FERTIGBILD.garten(), 'yara', min(dein) >= brauch ? 'Egal welches Wetter kam: Bei dir ist immer genug gewachsen. Das nenne ich einen klugen Garten!' : hunger ? 'Der Garten ist ein strenger Lehrer. Aber jetzt weißt du, worauf es ankommt!' : 'Das hast du gut gemacht! Dein Vorrat hat dich über die schlechten Jahre gebracht.', [
        'Zusammen hast du ' + koerbe(sum(dein)) + ' geerntet. In deinem schlechtesten Jahr waren es ' + min(dein) + '.',
        nurMelonen ? 'Du hast alles auf Melonen gesetzt. Bunt gemischt wären es ' + sum(B) + ' gewesen, im schlechtesten Jahr noch ' + min(B) + '.' : 'Nur mit Melonen wären es ' + sum(M) + ' gewesen, im schlechtesten Jahr aber ' + min(M) + '. ' + (sum(M) > sum(dein) ? 'Dieses Mal hätten Melonen also mehr gebracht. Vorher konnte das aber keiner wissen.' : 'Alles auf eine Sorte zu setzen hätte sich dieses Mal nicht gelohnt.'),
        gross() ? 'Beim Geld ist es ähnlich. Wer es verteilt, verdient vielleicht weniger als mit dem besten Beet. Aber es geht selten alles auf einmal verloren. Ganz ohne Risiko geht es nie.' : 'Beim Geld ist es genauso: Leg nie alles auf eine einzige Sache!'], [['Noch einmal gärtnern', los]], fertig,
        x('div.kid-rolle', {}, x('table', {}, [x('thead', {}, x('tr', {}, [x('th', {}, 'Garten')].concat(liste.map(function (l) { return x('th.kid-wetterkopf', {}, [b(WETTER[l.w][1]), x('span', {}, WETTER[l.w][0])]); })).concat([x('th', {}, 'Zusammen')]))),
          x('tbody', {}, [['Dein Garten', dein], ['Nur Melonen', M], ['Bunt gemischt', B]].map(function (z) { return x('tr', {}, [x('td', {}, z[0])].concat(z[1].map(function (n) { return x('td' + (n ? '' : '.kid-nichts'), {}, String(n)); })).concat([x('td', {}, String(sum(z[1])))])); }))])));
    }
    pflanzen();
  }
  los();
};

/* 17 Sturmtopf */
SPIEL[16] = function (wo, fertig) {
  var leute = ['wolle', 'ada', 'ben', 'lin', 'tarik', 'noa'], SCHADENPREIS = 12;
  function dorf(stand) {
    return x('div.kid-dorf', {}, leute.map(function (p, i) {
      var h = stand[i];
      return x('div.kid-hausplatz' + (h.weg ? '.kid-kaputt' : ''), {}, [b(h.weg ? 'hauskaputt' : 'haus'), x('b', {}, sagtWer(p)), x('span', { 'aria-label': perlen(h.hat) }, [String(h.hat), b('perle')])]);
    }));
  }
  function neu() { return leute.map(function () { return { hat: 10, weg: false }; }); }
  function ohne() {
    var stand = neu(), opfer = misch([0, 1, 2, 3, 4, 5]).slice(0, 3), nr = 0, feld = x('div'), unten = x('div'), kn = x('div.kid-reihe');
    leer(wo); wo.appendChild(aufgabe('Jede Familie hat 10 Perlen gespart. Ein neues Dach kostet 12. Drei Stürme ziehen auf. Wen wird es treffen?'));
    function male() { leer(feld); feld.appendChild(dorf(stand)); }
    kn.appendChild(knopf('Der Sturm kommt', function () {
      var o = opfer[nr++]; stand[o].weg = true; stand[o].hat = 0; ton('fast'); male(); leer(unten);
      unten.appendChild(antwort('hinweis', 'Sturm ' + nr + ' trifft ' + sagtWer(leute[o]) + '! Alle 10 Perlen sind weg und für das Dach reicht es trotzdem nicht.'));
      if (nr === 3) { leer(kn); unten.appendChild(antwort('', 'Drei Familien stehen ohne Dach und ohne Perlen da. Die anderen drei hatten einfach Glück.')); weiterreihe(unten, 'Weiter: Tildas Idee', mit).focus({ preventScroll: true }); }
    }, false, 'sturm'));
    wo.appendChild(feld); wo.appendChild(kn); wo.appendChild(unten); male();
  }
  function mit() {
    var stand = neu(), opfer = misch([0, 1, 2, 3, 4, 5]).slice(0, 2), nr = 0, topf = 0, feld = x('div'), pot = x('div'), unten = x('div'), kn = x('div.kid-reihe');
    leer(wo); wo.appendChild(aufgabe('Dieses Mal gibt es Tildas Topf. Vor jedem Sturm legt jede Familie 2 Perlen hinein. Wen der Sturm trifft, der bekommt daraus ein neues Dach.'));
    function male() { leer(feld); feld.appendChild(dorf(stand)); leer(pot); pot.appendChild(x('div.kid-topf', { role: 'status' }, [b('topf'), x('b', {}, 'Im Topf: ' + topf), x('div.kid-menge', { svg: bilderreihe('perle', topf), 'aria-hidden': 'true' })])); }
    function einzahlen() {
      stand.forEach(function (h) { h.hat -= 2; }); topf += 12; ton('tipp'); male(); leer(kn); leer(unten);
      kn.appendChild(knopf('Der Sturm kommt', nr < 2 ? sturm : klunker, false, 'sturm'));
    }
    function sturm() {
      var o = opfer[nr++]; topf -= SCHADENPREIS; ton('gut'); male(); leer(kn); leer(unten);
      feld.querySelectorAll('.kid-hausplatz')[o].classList.add('kid-geheilt');
      unten.appendChild(antwort('gut', 'Sturm ' + nr + ' trifft ' + sagtWer(leute[o]) + '. Aber keine Angst: Der Topf bezahlt das neue Dach!'));
      kn.appendChild(knopf('Alle legen 2 Perlen in den Topf', einzahlen, false, 'topf'));
    }
    /* Der dritte Sturm trifft Klunker, der nichts eingezahlt hat */
    function klunker() {
      leer(kn); leer(unten); ton('fast');
      unten.appendChild(antwort('hinweis', 'Sturm 3 trifft Käpt’n Klunker! Der hat nie etwas in den Topf gelegt.'));
      unten.appendChild(spruch('klunker', 'traurig', 'Mein Dach! Schnell, hier sind 2 Perlen. Und jetzt gebt mir 12 aus dem Topf!', 'hoch'));
      var wahl = x('div.kid-wahl', { style: 'margin-top:1rem' }), sagt = x('div');
      [['Ja, er bekommt ein neues Dach aus dem Topf', 0], ['Nein, einzahlen muss man vor dem Sturm', 1]].forEach(function (w) {
        wahl.appendChild(x('button', { klick: function () {
          leer(sagt); this.classList.add(w[1] ? 'kid-richtig' : 'kid-daneben'); ton(w[1] ? 'gut' : 'fast');
          sagt.appendChild(antwort(w[1] ? 'gut' : 'hinweis', w[1] ? ['Genau. Sonst zahlt niemand mehr ein, bevor etwas passiert, und der Topf bleibt leer.', 'Beim Aufräumen helfen ihm natürlich trotzdem alle. Und ab morgen zahlt auch Klunker ein.'] : 'Das ist nett von dir! Aber dann sagen alle: „Ich zahle auch erst, wenn mein Dach weg ist.“ Und beim nächsten Sturm ist der Topf leer. Überleg noch einmal!'));
          if (w[1]) { wahl.querySelectorAll('button').forEach(function (k) { k.disabled = true; }); vergleich(sagt); }
        } }, w[0]));
      });
      unten.appendChild(wahl); unten.appendChild(sagt);
    }
    function vergleich(da) {
      da.appendChild(x('div.kid-zwei', { style: 'margin-top:1rem' }, [
        x('div.kid-feld.kid-sand', {}, [x('h4', {}, 'Ohne Topf'), x('p', {}, 'Drei Familien haben alles verloren. Drei Familien haben noch 10 Perlen.')]),
        x('div.kid-feld', {}, [x('h4', {}, 'Mit Topf'), x('p', {}, 'Jede Familie hat ein Dach und noch 4 Perlen. Im Topf liegen 12 für den nächsten Sturm.')])]));
      weiterreihe(da, gross() ? 'Weiter: Wie viel muss in den Topf?' : 'Weiter: Was lohnt sich?', gross() ? beitrag : sortieren).focus({ preventScroll: true });
    }
    kn.appendChild(knopf('Alle legen 2 Perlen in den Topf', einzahlen, false, 'topf'));
    wo.appendChild(pot); wo.appendChild(feld); wo.appendChild(kn); wo.appendChild(unten); male(); nachOben();
  }
  /* Nur für Große: zehn Jahre mit demselben Wetter, aber verschiedenen Beiträgen. Im Schnitt ein Sturm im Jahr */
  function beitrag() {
    var wetter = misch([0, 0, 0, 1, 1, 1, 1, 2, 2, 2]), hoehe = 2, versucht = {}, bild = x('div'), sagt = x('div'), unten = x('div'), i;
    /* Die ersten Jahre dürfen nicht harmlos sein, sonst fällt nichts auf */
    while (wetter[0] + wetter[1] < 3) { wetter = misch(wetter); }
    function rechne(h) { var p = 0, leere = 0, w = wetter.map(function (s) { p += h * 6 - s * SCHADENPREIS; if (p < 0) { leere++; p = 0; } return p; }); return { w: w, leere: leere, ende: p }; }
    function zeigs() {
      var r = rechne(hoehe), hoch = Math.max(60, Math.max.apply(null, r.w)), p = 0;
      versucht[hoehe] = 1; leer(bild); leer(sagt); leer(unten);
      bild.appendChild(x('div.kid-jahre.kid-wetter', { role: 'img', 'aria-label': 'Der Topf in zehn Jahren. ' + r.w.map(function (n, j) { return 'Jahr ' + (j + 1) + ': ' + bilderText(wetter[j]) + ', ' + n + ' Perlen übrig'; }).join('. ') }, r.w.map(function (n, j) {
        var s = x('i'), reicht = p + hoehe * 6 >= wetter[j] * SCHADENPREIS; p = n; stil(s, 'height:' + Math.max(3, Math.round(n / hoch * 115)) + 'px');
        return x('div' + (reicht ? '' : '.kid-leer'), {}, [x('b', {}, reicht ? String(n) : 'leer!'), s, x('span', {}, wetter[j] === 2 ? [b('sturm'), b('sturm')] : wetter[j] ? b('sturm') : null)]);
      })));
      sagt.appendChild(antwort(r.leere ? 'hinweis' : 'gut', r.leere ? 'In ' + (r.leere === 1 ? 'einem Jahr' : r.leere + ' Jahren') + ' reicht der Topf nicht. Dann bekommt eine Familie kein neues Dach.' : r.ende > 60 ? 'Der Topf reicht immer. Aber am Ende liegen ' + r.ende + ' Perlen darin, die keiner braucht. Viele fragen sich: Zahlen wir zu viel?' : 'Der Topf reicht in jedem Jahr. Am Ende liegen ' + r.ende + ' Perlen als Reserve darin.'));
      if (Object.keys(versucht).length > 2) {
        unten.appendChild(antwort('', 'Im Schnitt kommt ein Sturm im Jahr. Dafür würden 2 Perlen je Familie genau reichen. Aber Stürme halten sich nicht an den Durchschnitt! Darum braucht der Topf eine Reserve und eine Versicherung kostet immer etwas mehr als der Durchschnitt.'));
        weiterreihe(unten, 'Weiter: Was soll man versichern?', sortieren);
      } else { unten.appendChild(x('p.kid-info', {}, 'Probier mindestens drei verschiedene Beiträge aus. Die Stürme bleiben gleich.')); }
    }
    function bilderText(n) { return n ? n === 1 ? '1 Sturm' : n + ' Stürme' : 'kein Sturm'; }
    leer(wo); wo.appendChild(aufgabe('Jetzt planst du zehn Jahre voraus. Mal kommt kein Sturm, mal kommen zwei. Du siehst sie unter den Säulen. Wie viele Perlen soll jede der sechs Familien im Jahr einzahlen?'));
    wo.appendChild(x('div', { style: 'max-width:340px' }, drehregler('Beitrag je Familie und Jahr', 'Perlen', hoehe, 1, 5, function (n) { hoehe = n; zeigs(); })));
    wo.appendChild(bild); wo.appendChild(sagt); wo.appendChild(unten); zeigs(); nachOben();
  }
  function sortieren() {
    leer(wo); wo.appendChild(aufgabe('Lohnt sich dafür ein gemeinsamer Topf? Oder bezahlt man das lieber selbst, wenn es passiert?'));
    sortiere(wo, misch(SCHADEN.filter(function (s) { return gross() || !s[4]; })).map(function (s) { return { t: s[0], b: s[1], r: s[2], w: s[3] }; }), ['Lieber versichern', 'Selbst bezahlen'], ende); nachOben();
  }
  function ende() {
    schlussbild(wo, FERTIGBILD.sturm(), 'wolle', 'Mein Dach ist wieder drauf! Und beim nächsten Sturm schlafe ich ganz ruhig.', ['Niemand kann den Sturm aufhalten. Aber zusammen kann man ihn bezahlen. Genau das macht eine Versicherung.', gross() ? 'Versichern lohnt sich vor allem bei Schäden, die dich ruinieren würden. Für kleine Pannen reicht ein Notgroschen.' : null], [['Noch einmal stürmen', function () { ohne(); nachOben(); }]], fertig);
  }
  ohne();
};

/* 18 Preiswächter */
SPIEL[17] = function (wo, fertig) {
  function los() {
    var MONATE = gross() ? 7 : 5, stand = 0, monat = 0, gruen = 0, hebel = 0, folge, bild = x('div.kid-uhr'), feld = x('div'), verlauf = [];
    /* Kleine: Der Hebel wirkt nach einem Monat, dann kommt das nächste Ereignis. Große: Ereignis und Wirkung kommen zusammen, dafür gibt es eine Vorschau */
    function lagen(art) { return misch(MARKTLAGE.filter(function (m) { return art === 0 ? m[2] === 0 : art > 0 ? m[2] >= art : m[2] <= art; })); }
    if (gross()) { folge = lagen(0).concat(misch(MARKTLAGE.filter(function (m) { return m[2]; })).slice(0, MONATE - 1)); }
    else { folge = [lagen(2)[0]].concat(misch(lagen(-1).slice(0, 2).concat(lagen(0), misch(MARKTLAGE.filter(function (m) { return m[2] === 1; })).slice(0, 1)))); }
    function begrenzt(n) { return Math.max(-4, Math.min(4, n)); }
    function zeichne() { bild.innerHTML = '<svg viewBox="0 0 240 216" role="img" aria-label="Preisuhr: ' + lage() + '">' + preisuhr(stand, 120, 108, 1) + '</svg>'; }
    function lage() { return Math.abs(stand) < 2 ? 'Die Preise sind ruhig.' : stand > 0 ? (stand > 3 ? 'Die Preise steigen viel zu schnell!' : 'Die Preise steigen zu schnell.') : (stand < -3 ? 'Die Preise fallen viel zu schnell!' : 'Die Preise fallen zu schnell.'); }
    function vorschau() { var m = folge[monat + 1]; return m && [2, 5].indexOf(monat) < 0 ? m : m ? misch(MARKTLAGE.filter(function (q) { return q[2] !== m[2]; }))[0] : null; }
    var HEBEL = gross() ? [[-2, 'Zinsen stark erhöhen'], [-1, 'Zinsen etwas erhöhen'], [0, 'Nichts ändern'], [1, 'Zinsen etwas senken'], [2, 'Zinsen stark senken']] : [[-2, 'Perlen einsammeln'], [0, 'Nichts tun'], [2, 'Perlen verteilen']];
    leer(wo);
    wo.appendChild(aufgabe(gross() ? 'Sieben Monate lang sitzt du am Hebel. Höhere Zinsen bremsen die Preise, niedrigere schieben sie an. Aber alles wirkt erst im nächsten Monat! Halte den Zeiger im grünen Bereich.' : 'Du sitzt am Hebel! Steigen die Preise zu schnell, sammelst du Perlen ein. Fallen sie zu schnell, verteilst du welche. Halte den Zeiger im grünen Bereich!'));
    wo.appendChild(x('div.kid-turmfeld', {}, [bild, feld])); zeichne();
    function neuerMonat() {
      var m = folge[monat], v, wahl = x('div.kid-wahl.kid-hebel'), vorher = stand;
      leer(feld);
      stand = begrenzt(stand + m[2] + (gross() ? hebel : 0)); zeichne();
      if (gross()) { zaehle(); }
      feld.appendChild(x('p.kid-info', { style: 'margin-top:0' }, 'Monat ' + (monat + 1) + ' von ' + MONATE));
      feld.appendChild(x('div.kid-ereignis.kid-post.kid-spruch', {}, [b(m[1]), x('p', {}, m[0])]));
      if (gross() && monat) { feld.appendChild(x('p.kid-info', {}, hebel ? 'Dein Hebel vom letzten Monat wirkt jetzt: ' + (hebel > 0 ? 'Er schiebt die Preise an.' : 'Er bremst die Preise.') : 'Letzten Monat hast du nichts geändert.')); }
      feld.appendChild(x('p.kid-info', { role: 'status' }, lage()));
      if (gross()) {
        if (monat === MONATE - 1) { weiterreihe(feld, 'Auswertung', auswertung).focus({ preventScroll: true }); return; }
        v = vorschau(); feld.appendChild(x('div.kid-ereignis.kid-vorschau', {}, [x('b', {}, 'Blick durch das Fernrohr'), x('p', {}, 'Nächsten Monat vielleicht: ' + v[0])]));
      }
      HEBEL.forEach(function (h) { wahl.appendChild(x('button', { klick: function () { hebel = h[0]; ton('tipp'); if (gross()) { monat++; neuerMonat(); nachOben(); } else { wirkt(h); } } }, h[1])); });
      feld.appendChild(wahl);
      return vorher;
    }
    function zaehle() { var ok = Math.abs(stand) < 2; if (ok) { gruen++; } verlauf.push(stand); ton(ok ? 'gut' : 'fast'); }
    /* Nur Kleine: Einen Monat später sieht man, was der Hebel gemacht hat */
    function wirkt(h) {
      var alt = stand, ok; stand = begrenzt(stand + h[0]); zeichne(); zaehle(); ok = Math.abs(stand) < 2;
      leer(feld);
      feld.appendChild(x('p.kid-info', { style: 'margin-top:0' }, 'Einen Monat später'));
      feld.appendChild(antwort(ok ? 'gut' : 'hinweis', ok ? (h[0] ? 'Gut gemacht! Die Preise sind wieder ruhig.' : 'Manchmal ist Nichtstun genau richtig. Die Preise bleiben ruhig.') :
        Math.abs(alt) < 2 && h[0] ? 'Zu viel gezogen! Vorher war alles ruhig. ' + lage() : (alt > 1 && h[0] > 0) || (alt < -1 && h[0] < 0) ? 'Das war die falsche Richtung. ' + lage() : lage() + ' Das reicht noch nicht.'));
      monat++;
      weiterreihe(feld, monat < MONATE ? 'Nächster Monat' : 'Weiter: Wer soll am Hebel sitzen?', function () { if (monat < MONATE) { neuerMonat(); } else { wer(); } nachOben(); }).focus({ preventScroll: true });
    }
    function auswertung() {
      leer(wo); ton('gut');
      wo.appendChild(antwort(gruen > 3 ? 'gut' : 'hinweis', [gruen + ' von ' + MONATE + ' Monaten waren im grünen Bereich. ' + (gruen === MONATE ? 'Besser geht es nicht!' : gruen > 3 ? 'Das ist richtig gut!' : 'Das ist wirklich schwer.'), 'Zweimal hat das Fernrohr etwas Falsches gezeigt. Genau so geht es echten Zentralbanken: Sie können nur vermuten, was kommt, und liegen manchmal daneben.', gruen > 3 ? null : 'Tipp: Wer nur auf den Zeiger schaut, kommt immer zu spät. Überleg schon jetzt, was nächsten Monat passiert!']));
      wo.appendChild(x('div.kid-verlauf', { role: 'img', 'aria-label': 'So stand der Zeiger: ' + verlauf.join(', ') }, verlauf.map(function (n, i) { var p = x('i' + (Math.abs(n) < 2 ? '.kid-an' : '')); p.style.setProperty('bottom', (n + 4) / 8 * 82 + 4 + '%', 'important'); return x('div', {}, [p, x('span', {}, String(i + 1))]); })));
      weiterreihe(wo, 'Weiter: Wer soll am Hebel sitzen?', wer); nachOben();
    }
    function wer() {
      var gesehen = {}, akt = -1, wahl = x('div.kid-wahl.kid-regeln'), tafel = x('div'), unten = x('div');
      function male() {
        leer(wahl); HEBELWER.forEach(function (h, i) { wahl.appendChild(x('button' + (akt === i ? '.kid-dran' : ''), { 'aria-pressed': String(akt === i), klick: function () { akt = i; gesehen[i] = 1; ton('tipp'); male(); wahl.querySelectorAll('button')[i].focus({ preventScroll: true }); } }, [x('b', {}, (gesehen[i] ? '✓ ' : '') + h[0]), x('span', {}, h[1])])); });
        leer(tafel); leer(unten); if (akt < 0) { return; }
        tafel.appendChild(x('div.kid-zwei', { style: 'margin-top:1rem' }, [x('div.kid-feld', {}, [x('h4', {}, 'Das spricht dafür'), x('p', {}, HEBELWER[akt][2])]), x('div.kid-feld.kid-sand', {}, [x('h4', {}, 'Das spricht dagegen'), x('p', {}, HEBELWER[akt][3])])]));
        if (Object.keys(gesehen).length < 3) { unten.appendChild(x('p.kid-info', {}, 'Schau dir alle drei Vorschläge an. Dann sagst du deine Meinung.')); return; }
        weiterreihe(unten, 'Ich bin für: ' + HEBELWER[akt][0], ende);
      }
      function ende() {
        schlussbild(wo, FERTIGBILD.turm(gruen > MONATE / 2), 'ota', gruen > MONATE / 2 ? 'Gut gemacht! Die Preise waren fast immer ruhig. Du hast ein Händchen für den Hebel.' : 'Ganz schön wackelig! Aber glaub mir, das ging mir am Anfang genauso.', ['Du bist für: ' + HEBELWER[akt][0] + '. Auch Erwachsene sind sich da nicht einig.', gross() ? 'Der Euro hat eine Zentralbank mit Fachleuten. Bei Bitcoin gilt eine feste Regel. Wie das ohne Turm und ohne Hebel funktioniert, erfährst du in der Sternenwelt.' : 'Hinter dem Turm steht eine Rakete. Sie fliegt in die Sternenwelt. Dort gibt es Geld ganz ohne Turm und ohne Hebel!'], [['Noch einmal an den Hebel', function () { los(); nachOben(); }]], fertig);
      }
      leer(wo); wo.appendChild(aufgabe('Wer soll bestimmen, wie viel Geld es gibt? Tippe die Vorschläge nacheinander an.'));
      wo.appendChild(wahl); wo.appendChild(tafel); wo.appendChild(unten); male(); nachOben();
    }
    neuerMonat();
  }
  los();
};
