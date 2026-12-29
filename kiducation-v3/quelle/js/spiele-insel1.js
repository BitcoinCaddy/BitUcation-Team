var SPIEL = [];

/* 1 Tauschmarkt */
SPIEL[0] = function (wo, fertig) {
  var leute = TAUSCH[S.stufe], hat = 'apfel', wege = 0, wegeOhne = 0, getauscht = {}, runde = 1;
  var traegt = x('div.kid-traegt'), feld = x('div.kid-leute'), sagt = x('div'), auf = aufgabe();
  feld.style.setProperty('--sp', leute.length === 6 ? 3 : 4);
  wo.appendChild(auf); wo.appendChild(traegt); wo.appendChild(feld); wo.appendChild(sagt);
  function trage() {
    leer(traegt); traegt.appendChild(b(hat)); traegt.appendChild(x('span', {}, 'Mila hat: ' + DING[hat]));
    traegt.appendChild(x('span.kid-luft')); traegt.appendChild(x('span.kid-gelaufen', {}, [b('fuesse'), 'Gelaufen: ' + wege + ' Mal']));
  }
  function rede(art, wer, text) { leer(sagt); sagt.appendChild(antwort(art, wer ? sagtWer(wer) + ': „' + text + '“' : text)); }
  function male() {
    auf.lastChild.textContent = runde === 1 ? 'Mila möchte einen Angelhaken. Schau, was jeder hat und was er sucht. Zu wem soll sie zuerst laufen? Wir zählen mit, wie oft sie laufen muss.' : 'Jetzt gibt es Muschelgeld! Verkauf zuerst die Äpfel und kauf dann den Haken. Wie oft muss Mila jetzt laufen?';
    trage(); leer(feld);
    leute.forEach(function (p) {
      var kauft = runde === 2 && p[2] === 'apfel', wunsch = getauscht[p[0]] ? x('span.kid-zufrieden', {}, 'zufrieden!') : x('span.kid-schild', {}, [zeile('hat', kauft ? 'muschel' : p[1]), zeile('sucht', runde === 2 && !kauft ? 'muschel' : p[2])]);
      var kn = x('button.kid-person' + (getauscht[p[0]] ? '.kid-getauscht' : ''), { klick: function () { runde === 1 ? tausche(p, kn) : handle(p, kn); } }, [f(p[0], getauscht[p[0]] ? 'froh' : 'denkt', getauscht[p[0]] ? 'hoch' : ''), x('span', {}, sagtWer(p[0])), wunsch]);
      feld.appendChild(kn);
    });
  }
  function zeile(wort, ding) { return x('span.kid-zeile.kid-' + wort, {}, [x('i', {}, wort), b(ding), x('span', {}, ding === 'haken' ? 'Haken' : DING[ding])]); }
  function wackel(kn) { kn.classList.remove('kid-wackelt'); void kn.offsetWidth; kn.classList.add('kid-wackelt'); ton('fast'); }
  function tausche(p, kn) {
    if (getauscht[p[0]]) { rede('', p[0], 'Danke, ich habe schon alles.'); return; }
    wege++;
    if (hat !== p[2]) { trage(); wackel(kn); rede('hinweis', p[0], (p[0] === 'ben' && hat === 'apfel' ? 'Äpfel habe ich selbst genug. ' : 'Das brauche ich nicht. ') + 'Ich tausche ' + EIN[p[1]] + ' gegen ' + (p[2] === 'haken' ? 'einen Haken' : EIN[p[2]]) + '.'); return; }
    hat = p[1]; getauscht[p[0]] = 1; ton('gut'); male();
    if (hat === 'haken') {
      wegeOhne = wege; rede('gut', null, ['Geschafft! Mila hat ihren Angelhaken. Dafür musste sie ' + wege + ' Mal zu jemandem laufen.']);
      sagt.appendChild(x('div.kid-reihe', {}, knopf('Geht das auch einfacher?', function () { runde = 2; hat = 'apfel'; wege = 0; getauscht = {}; leer(sagt); sagt.appendChild(antwort('', gross() ? 'Am Abend einigen sich alle auf etwas, das jeder annimmt: Streifenmuscheln. Sie halten lange, sind leicht und selten.' : 'Am Abend haben alle eine Idee: Wir bezahlen mit Streifenmuscheln! Jeder nimmt sie an.')); male(); nachOben(); })));
      feld.querySelectorAll('button').forEach(function (q) { q.disabled = true; });
    } else { rede('gut', p[0], 'Oh ja, genau das brauche ich! Hier hast du ' + EIN[p[1]] + '.'); }
  }
  function handle(p, kn) {
    wege++;
    if (hat === 'apfel' && p[2] === 'apfel') { hat = 'muschel'; getauscht[p[0]] = 1; ton('gut'); male(); rede('gut', p[0], 'Äpfel? Lecker! Hier sind 5 Muscheln dafür.'); return; }
    if (hat === 'muschel' && p[1] === 'haken') {
      hat = 'haken'; getauscht[p[0]] = 1; ton('fest'); male();
      feld.querySelectorAll('button').forEach(function (q) { q.disabled = true; });
      leer(sagt);
      sagt.appendChild(antwort('gut', ['Fertig! Schau dir den Unterschied an:']));
      var m = Math.max(wegeOhne, wege), ohne = x('i', {}, wegeOhne + ' Mal gelaufen'), mit = x('i.kid-o', {}, wege + ' Mal gelaufen');
      ohne.style.setProperty('width', Math.max(30, wegeOhne / m * 100) + '%', 'important'); mit.style.setProperty('width', Math.max(30, wege / m * 100) + '%', 'important');
      sagt.appendChild(x('div.kid-vergleich', {}, [x('div.kid-balken', {}, [x('span', {}, 'Nur tauschen'), ohne]), x('div.kid-balken', {}, [x('span', {}, 'Mit Muscheln'), mit])]));
      fertig(); return;
    }
    trage(); wackel(kn);
    rede('hinweis', p[0], hat === 'apfel' ? 'Ich brauche gerade keine Äpfel. Frag mal Ada!' : (p[1] === 'haken' ? 'Einen Haken? Der kostet 5 Muscheln.' : 'Bei mir gibt es ' + EIN[p[1]] + '. Suchst du nicht einen Haken?'));
  }
  male();
};

/* 2 Testlabor */
SPIEL[1] = function (wo, fertig) {
  var dinge = STOFF.filter(function (d) { return !d.nurG || gross(); }), noetig = gross() ? 5 : 4, akt = null, wissen = {}, geprueft = 0, treffer = 0, gewaehlt = false;
  var wahl = x('div.kid-auswahl'), masch = x('div.kid-maschinen'), stand = x('div'), tab = x('div'), ende = x('div');
  wo.appendChild(aufgabe('Such dir etwas aus. Rate bei jeder Maschine: Ja oder Nein? Teste mindestens ' + noetig + ' Dinge.'));
  wo.appendChild(wahl); wo.appendChild(masch); wo.appendChild(stand); wo.appendChild(tab); wo.appendChild(ende);
  function maleWahl() {
    leer(wahl);
    dinge.forEach(function (d) { wahl.appendChild(x('button.kid-ding', { 'aria-pressed': String(akt === d), klick: function () { akt = d; wissen[d.b] = wissen[d.b] || [null, null, null, null]; ton('tipp'); maleWahl(); maleMasch(); } }, [b(d.b), d.n])); });
  }
  function maleMasch() {
    leer(masch); if (!akt) { return; }
    TESTS.forEach(function (t, i) {
      var box = x('div.kid-maschine', {}, [b(t[0]), x('b', {}, t[1])]);
      if (wissen[akt.b][i] === null) {
        box.appendChild(x('div.kid-janein', {}, [['Ja', 1], ['Nein', 0]].map(function (w) {
          return x('button', { 'aria-label': t[1] + ' ' + w[0], klick: function () { wissen[akt.b][i] = w[1] === akt.r[i] ? 1 : 0; treffer += wissen[akt.b][i]; ton(wissen[akt.b][i] ? 'gut' : 'fast'); maleMasch(); pruefe(); } }, w[0]);
        })));
      } else {
        box.appendChild(x('div.kid-befund', { role: 'status' }, [x('strong.' + (akt.r[i] ? 'kid-j' : 'kid-n'), {}, akt.r[i] ? 'Ja!' : 'Nein!'), akt.w[i]]));
      }
      masch.appendChild(box);
    });
  }
  function voll(d) { var w = wissen[d.b]; return w && w.indexOf(null) < 0; }
  function pruefe() {
    var fertige = dinge.filter(voll); if (fertige.length === geprueft) { return; } geprueft = fertige.length;
    leer(tab); leer(stand);
    if (geprueft < noetig) { stand.appendChild(antwort('', akt.n + ' ist getestet. Noch ' + (noetig - geprueft) + (noetig - geprueft === 1 ? ' Ding' : ' Dinge') + '!')); }
    var zeilen = fertige.map(function (d) { return x('tr', {}, [x('td', {}, [b(d.b), d.n])].concat(d.r.map(function (r) { return x('td', {}, r ? '✓' : '–'); })).concat([x('td', {}, String(d.r[0] + d.r[1] + d.r[2] + d.r[3]))])); });
    tab.appendChild(x('div.kid-rolle', {}, x('table', {}, [x('thead', {}, x('tr', {}, [x('th', {}, 'Test')].concat(TESTS.map(function (t) { return x('th', {}, t[2]); })).concat([x('th', {}, 'Punkte')]))), x('tbody', {}, zeilen)])));
    if (geprueft >= noetig && !gewaehlt) {
      leer(ende); ende.appendChild(x('h4', { style: 'margin-top:1.3rem' }, 'Du bist der Inselrat: Was soll unser Geld sein?'));
      ende.appendChild(x('div.kid-auswahl', { style: 'margin-top:.6rem' }, fertige.map(function (d) {
        return x('button.kid-ding', { klick: function () {
          gewaehlt = true; var p = d.r[0] + d.r[1] + d.r[2] + d.r[3]; leer(ende);
          ende.appendChild(antwort('gut', [p === 4 ? 'Gold! Es hat alle vier Tests bestanden. Darum haben Menschen Tausende Jahre lang damit bezahlt.' : d.b === 'muschel' ? 'Muscheln! Drei von vier Punkten. Viele Völker haben wirklich mit Muscheln bezahlt.' : d.n + '? Mutig! Das hat ' + p + ' von 4 Punkten. ' + (p < 2 ? 'Das könnte beim Einkaufen lustig werden.' : 'Das hat gute und schlechte Seiten.'), 'Du hast ' + treffer + ' Mal richtig geraten.', gross() ? 'Perfektes Geld gibt es nicht. Gold ist zum Beispiel schwer zu verschicken und man sieht nicht sofort, ob es echt ist.' : null]));
          ton('fest'); fertig();
        } }, [b(d.b), d.n]);
      })));
    }
  }
  maleWahl();
};

/* 3 Zeitpfad */
SPIEL[2] = function (wo, fertig) {
  var reihe = ZEIT[S.stufe], nr = 0, rest = misch(reihe), pfad = x('ol.kid-pfad'), unten = x('div'), wahl = x('div.kid-auswahl');
  wo.appendChild(aufgabe('Tippe immer auf das Bild, das als Nächstes kommt. Das Älteste zuerst!'));
  wo.appendChild(wahl); wo.appendChild(unten); wo.appendChild(x('div', { style: 'height:1rem' })); wo.appendChild(pfad);
  function male() {
    leer(pfad); leer(wahl);
    reihe.forEach(function (k, i) { if (i < nr) { pfad.appendChild(x('li', {}, [b(k[0]), x('div', {}, [x('b', {}, k[1]), x('span', {}, k[2] + ': ' + k[3])])])); } });
    if (nr < reihe.length) { pfad.appendChild(x('li.kid-leer', {}, nr === 0 ? 'Was war das erste Geld?' : 'Was kam danach?')); }
    rest.forEach(function (k) {
      wahl.appendChild(x('button.kid-ding', { klick: function () {
        leer(unten);
        if (k === reihe[nr]) { nr++; rest.splice(rest.indexOf(k), 1); ton(nr === reihe.length ? 'fest' : 'gut'); male(); unten.appendChild(antwort('gut', nr === reihe.length ? 'Fantastisch! Opa Jonte tanzt vor Freude. Der Zeitpfad ist wieder komplett.' : 'Richtig! ' + k[2] + '.')); if (nr === reihe.length) { fertig(); } }
        else { ton('fast'); unten.appendChild(antwort('hinweis', 'Noch nicht. Davor kam etwas anderes.')); }
      } }, [b(k[0]), k[2]]));
    });
  }
  male();
};

/* 4 Marktmaschine: Preis = Muscheln geteilt durch Brote (Modell) */
SPIEL[3] = function (wo, fertig) {
  var MU = [20, 40, 60, 80], BR = [10, 20, 40], m = 0, br = 0, auftrag = 0, spar = 8;
  function preis() { return MU[m] / BR[br]; }
  var alle = [
    { frage: 'Es gibt doppelt so viele Muscheln, aber gleich viele Brote. Was passiert mit dem Preis?', wahl: ['Er steigt', 'Er bleibt gleich', 'Er sinkt'], ok: 0, danach: 'Lass es regnen! Drück bei den Muscheln auf Plus, bis 40 da sind.', ziel: function () { return m === 1 && br === 0; }, fazit: 'Siehst du? Alle bieten mehr Muscheln. Das Brot kostet jetzt doppelt so viel.' },
    { frage: 'Frau Wolle hat 8 Muscheln gespart. Was passiert mit ihrem Glas, wenn es noch mehr regnet?', wahl: ['Sie bekommt weniger Brote dafür', 'Ihr Glas wird voller', 'Sie bekommt mehr Brote dafür'], ok: 0, danach: 'Lass es weiter regnen, bis 80 Muscheln da sind. Schau dabei auf ihr Glas.', ziel: function () { return m === 3 && br === 0; }, fazit: 'Im Glas liegen immer noch 8 Muscheln. Aber sie reichen nur noch für 1 Brot statt für 4.' },
    { frage: 'Ada baut neue Öfen und backt mehr Brot. Was passiert mit dem Preis?', wahl: ['Er sinkt', 'Er steigt', 'Er bleibt gleich'], ok: 0, danach: 'Back mehr Brot, bis eines wieder nur 2 Muscheln kostet!', ziel: function () { return m === 3 && preis() === 2; }, fazit: 'Geschafft! Es gibt viermal so viele Muscheln und auch viermal so viel Brot. Darum passt der alte Preis wieder.' }
  ];
  if (gross()) { alle.push({ frage: 'Letzte Aufgabe für Profis: Wann wird Brot billiger als am Anfang?', wahl: ['Wenn das Brot schneller mehr wird als die Muscheln', 'Wenn die Muscheln schneller mehr werden als das Brot', 'Das geht nicht'], ok: 0, danach: 'Beweis es! Stell die Maschine so ein, dass ein Brot weniger als 2 Muscheln kostet.', ziel: function () { return preis() < 2; }, fazit: 'Stark! Wenn Preise insgesamt sinken, nennt man das Deflation. Auch das kann Probleme machen, zum Beispiel wenn alle mit dem Kaufen warten.' }); }
  var kopf = x('div'), platz = x('div.kid-marktplatz'), pr = x('div.kid-preis', { role: 'status' }), glas = x('div.kid-sparglas'), frei = false;
  wo.appendChild(kopf); wo.appendChild(pr); wo.appendChild(platz); wo.appendChild(x('div', { style: 'height:.8rem' })); wo.appendChild(glas);
  function regler(text, wert, runter, rauf) {
    return x('div.kid-regler', { role: 'group', 'aria-label': text }, [x('button', { 'aria-label': 'Weniger ' + text, klick: runter, disabled: !frei || wert[0] }, '−'), x('span', {}, String(wert[2])), x('button', { 'aria-label': 'Mehr ' + text, klick: rauf, disabled: !frei || wert[1] }, '+')]);
  }
  function menge(n, bild, kl) { var d = x('div.kid-menge' + (kl || ''), { role: 'img', 'aria-label': n + ' ' + (kl ? 'Brote' : 'Muscheln') }), i, s = ''; for (i = 0; i < n; i++) { s += ic(bild); } d.innerHTML = s; return d; }
  function male() {
    leer(platz); leer(pr); leer(glas);
    var p = preis(), n = Math.floor(spar / p);
    pr.appendChild(x('span', {}, p < 1 ? zahl(1 / p) + ' Brote kosten' : 'Ein Brot kostet')); pr.appendChild(x('strong', {}, p < 1 ? '1 Muschel' : zahl(p) + (p === 1 ? ' Muschel' : ' Muscheln')));
    platz.appendChild(x('div.kid-haufen', {}, [x('b', {}, 'Muscheln auf dem Markt'), menge(MU[m], 'muschel'), regler('Muscheln', [m === 0, m === 3, MU[m]], function () { m--; ton('tipp'); male(); }, function () { m++; ton('tipp'); male(); })]));
    platz.appendChild(x('div.kid-haufen', {}, [x('b', {}, 'Brote am Stand'), menge(BR[br], 'brot', '.kid-brote'), regler('Brote', [br === 0, br === 2, BR[br]], function () { br--; ton('tipp'); male(); }, function () { br++; ton('tipp'); male(); })]));
    glas.appendChild(f('wolle', n >= 4 ? 'froh' : n >= 2 ? 'denkt' : 'traurig')); glas.appendChild(x('p', {}, 'Frau Wolles Sparglas: ' + spar + ' Muscheln. Dafür bekommt sie ' + n + (n === 1 ? ' Brot.' : ' Brote.')));
    if (frei && alle[auftrag] && alle[auftrag].ziel()) { frei = false; geloest(); }
  }
  function geloest() {
    var a = alle[auftrag]; ton('gut'); geklickt = 0;
    leer(kopf); kopf.appendChild(antwort('gut', a.fazit)); auftrag++;
    if (auftrag < alle.length) { kopf.appendChild(x('div.kid-reihe', { style: 'margin-bottom:1rem' }, knopf('Nächste Aufgabe', function () { frage(); }))); male(); nachOben(); }
    else { frei = true; male(); kopf.appendChild(x('p.kid-aufgabe', { style: 'margin-top:.8rem' }, 'Jetzt darfst du frei ausprobieren. Oder du gehst weiter.')); var w = x('div'); wo.insertBefore(w, pr); weiterknopf(w, 'Weiter zum Rätsel', function () { zeigeOrt(3, 2); }); stil(w, 'margin-bottom:1rem'); ton('fest'); }
  }
  function frage() {
    var a = alle[auftrag], liste = x('div.kid-wahl'), unten = x('div'); frei = false; if (auftrag === 0) { m = 0; br = 0; } male(); leer(kopf);
    kopf.appendChild(x('p.kid-aufgabe', {}, 'Aufgabe ' + (auftrag + 1) + ' von ' + alle.length));
    kopf.appendChild(x('div.kid-text', {}, [hoerknopf(a.frage), x('p.kid-frage', {}, a.frage)]));
    misch(a.wahl).forEach(function (t) {
      liste.appendChild(x('button', { klick: function () {
        var gut = t === a.wahl[a.ok]; leer(kopf);
        kopf.appendChild(antwort(gut ? 'gut' : 'hinweis', [(gut ? 'Gute Idee! Schauen wir nach. ' : 'Das probieren wir aus! ') + a.danach])); kopf.appendChild(x('div', { style: 'height:.6rem' })); ton('tipp'); frei = true; male();
      } }, t));
    });
    kopf.appendChild(liste); kopf.appendChild(unten); if (auftrag) { nachOben(); }
  }
  frage();
};

/* 5 Buchdetektive, Zahlenschloss, drei Arten von Geld */
SPIEL[4] = function (wo, fertig) {
  var runden = BUCHRUNDEN[S.stufe], nr = 0;
  function buecher() {
    leer(wo);
    var r = runden[nr], falsch = Math.floor(Math.random() * 5), feld = x('div.kid-buecher'), unten = x('div'), i;
    wo.appendChild(aufgabe('Runde ' + (nr + 1) + ' von ' + runden.length + ': In einem Buch hat jemand geschummelt. Vergleiche die Bücher und tippe das falsche an!'));
    for (i = 0; i < 5; i++) {
      (function (i) {
        var zeilen = r.l.map(function (z, j) { return x('span', {}, [z[0], x('em', {}, String(i === falsch && j === r.f[0] ? r.f[1] : z[1]))]); });
        var kn = x('button.kid-buch', { klick: function () {
          leer(unten);
          if (i !== falsch) { ton('fast'); unten.appendChild(antwort('hinweis', 'Dieses Buch sieht genauso aus wie die meisten anderen. Such weiter!')); return; }
          var alle = feld.querySelectorAll('button'), j; for (j = 0; j < 5; j++) { alle[j].classList.add(j === falsch ? 'kid-falsch' : 'kid-echt'); alle[j].disabled = true; }
          ton('gut');
          unten.appendChild(antwort('gut', ['Erwischt! Vier Bücher sagen: ' + r.l[r.f[0]][0] + ' hat ' + r.l[r.f[0]][1] + '. Nur eines sagt ' + r.f[1] + '. Das falsche Buch wird verbessert.']));
          var letzte = nr === runden.length - 1; unten.appendChild(x('div.kid-reihe', {}, knopf(letzte ? 'Weiter: Das Zahlenschloss' : 'Nächste Runde', function () { if (letzte) { schloss(); } else { nr++; buecher(); } })));
        } }, [x('b', {}, 'Buch ' + (i + 1))].concat(zeilen));
        feld.appendChild(kn);
      })(i);
    }
    wo.appendChild(feld); wo.appendChild(unten);
  }
  function augen(n) {
    var P = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[26, 26], [50, 50], [74, 74]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[27, 27], [73, 27], [50, 50], [27, 73], [73, 73]], 6: [[28, 24], [28, 50], [28, 76], [72, 24], [72, 50], [72, 76]] }[n];
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="#fff" stroke="#CFC6B3" stroke-width="5"/>' + P.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9.500" fill="#12303A"/>'; }).join('') + '</svg>';
  }
  function schloss() {
    leer(wo); var stufe = 0, versuche = 0, werte = [6, 6];
    var auf = aufgabe(), w = x('div.kid-wuerfel'), z = x('p.kid-zaehler', { role: 'status' }), kn = x('div.kid-reihe', { style: 'justify-content:center' }), unten = x('div');
    wo.appendChild(x('h4', {}, 'Das Zahlenschloss')); wo.appendChild(x('div', { style: 'height:.4rem' })); wo.appendChild(auf); wo.appendChild(w); wo.appendChild(z); wo.appendChild(kn); wo.appendChild(unten);
    function grenze() { return 5; }
    function summe() { return werte.reduce(function (a, c) { return a + c; }, 0); }
    function male() { leer(w); werte.forEach(function (n) { w.appendChild(x('span', { svg: augen(n) })); }); z.textContent = versuche ? 'Zusammen ' + summe() + '. Versuche: ' + versuche : 'Versuche: 0'; }
    function wirf(n) {
      var i; for (i = 0; i < n; i++) { versuche++; werte = werte.map(function () { return 1 + Math.floor(Math.random() * 6); }); if (summe() <= grenze()) { break; } }
      male(); if (summe() <= grenze()) { offen(); } else { ton('tipp'); }
    }
    function offen() {
      ton('gut'); leer(kn); leer(unten);
      if (stufe === 0) {
        unten.appendChild(antwort('gut', ['Klick! Das Schloss ist offen. Du hast ' + versuche + (versuche === 1 ? ' Versuch' : ' Versuche') + ' gebraucht.', 'Nachsehen, ob deine Zahl stimmt, geht ganz schnell. Eine zu finden dauert.']));
        unten.appendChild(x('div.kid-reihe', {}, knopf('Jetzt schwerer: drei Würfel', function () { stufe = 1; versuche = 0; werte = [6, 6, 6]; leer(unten); start(); })));
      } else {
        unten.appendChild(antwort('gut', ['Geknackt, nach ' + versuche + (versuche === 1 ? ' Versuch' : ' Versuchen') + '! Im Durchschnitt braucht man hier ungefähr 22.', gross() ? 'Bei Bitcoin suchen sehr viele Computer gleichzeitig nach so einer Zahl. Das heißt Mining und braucht viel Strom. Wer sie findet, darf die nächste Seite anhängen und bekommt neue Bitcoin.' : 'So ähnlich machen es die Computer bei Bitcoin. Wer die Zahl findet, darf die nächste Seite ins Buch schreiben.']));
        if (gross()) {
          var l = [['2009', 50], ['2012', 25], ['2016', 12.5], ['2020', 6.25], ['2024', 3.125]];
          unten.appendChild(x('h4', { style: 'margin-top:1.2rem' }, 'Belohnung je Seite: Sie halbiert sich ungefähr alle vier Jahre'));
          unten.appendChild(x('div.kid-halb', {}, l.map(function (q) { var s = x('i'); s.style.setProperty('height', q[1] / 50 * 68 + '%', 'important'); return x('div', {}, [x('span', {}, String(q[1]).replace('.', ',')), s, x('span', {}, 'ab ' + q[0])]); })));
          unten.appendChild(x('p', { style: 'margin-top:.6rem' }, 'Weil immer weniger dazukommen, wird es nie mehr als 21 Millionen Bitcoin geben.'));
        }
        unten.appendChild(x('div.kid-reihe', {}, knopf('Weiter: Drei Arten von Geld', drei)));
      }
    }
    function start() {
      auf.lastChild.textContent = stufe === 0 ? 'Wer darf die nächste Seite ins Buch schreiben? Der, der das Schloss knackt! Würfle, bis beide Würfel zusammen 5 oder weniger zeigen.' : 'Jetzt müssen drei Würfel zusammen 5 oder weniger zeigen. Das dauert! Wer schummeln will, müsste jedes alte Schloss noch einmal knacken.';
      leer(kn); kn.appendChild(knopf('Würfeln', function () { wirf(1); })); if (stufe) { kn.appendChild(knopf('10 Mal würfeln', function () { wirf(10); }, true)); }
      male();
    }
    start(); nachOben();
  }
  function drei() {
    leer(wo); wo.appendChild(aufgabe('Bargeld, Bankkonto oder Bitcoin? Was passt?'));
    var karten = misch(DREI.slice(0, gross() ? 8 : 6)).map(function (d) { return { t: d[0], b: d[1], r: [d[2]], w: d[3] }; });
    sortiere(wo, karten, ['Bargeld', 'Bankkonto', 'Bitcoin'], function () {
      ton('fest'); wo.appendChild(antwort('gut', ['Alles sortiert! Jede Art von Geld hat gute und schlechte Seiten.', gross() ? 'Welche dir am besten gefällt, entscheidest du selbst. Auch Erwachsene sind sich da nicht einig.' : 'Welche findest du am besten? Erzähl es jemandem!'])); fertig();
    });
    nachOben();
  }
  buecher();
};

/* 6 Sparabenteuer */
SPIEL[5] = function (wo, fertig) {
  function teil1() {
    wo.appendChild(aufgabe('Brauchst du das oder wünschst du es dir? Manchmal stimmt beides!'));
    sortiere(wo, misch(BRAUCH).slice(0, gross() ? 8 : 6).map(function (d) { return { t: d[0], b: d[1], r: d[2], w: d[3] }; }), ['Das brauche ich', 'Das wünsche ich mir'], function () { sparen(WUNSCH[1]); });
  }
  function auswahl() {
    leer(wo); wo.appendChild(aufgabe('Worauf soll Ben als Nächstes sparen?'));
    wo.appendChild(x('div.kid-auswahl', {}, WUNSCH.map(function (w) { return x('button.kid-ding', { klick: function () { sparen(w); } }, [b(w[0]), w[1], x('span', {}, w[2] + ' Muscheln')]); })));
    nachOben();
  }
  /* Im Glas liegen genau so viele Muscheln, wie die Zahl sagt. Freie Plätze sind gestrichelte Kreise. */
  function glasBild(hat, ziel, neu) {
    var plaetze = Math.max(hat, ziel), sp = 6, r = Math.ceil(plaetze / sp), g = Math.min(21, 110 / r), i, px, py,
      s = '<svg viewBox="0 0 160 210" role="img" aria-label="Im Glas sind ' + hat + ' von ' + ziel + ' Muscheln"><path d="M36 26h88v16c16 10 24 22 24 40v96c0 16-8 24-24 24H36c-16 0-24-8-24-24V82c0-18 8-30 24-40z" fill="#E4F3F7" stroke="#A9CDD8" stroke-width="4"/>';
    for (i = 0; i < plaetze; i++) {
      px = 20 + (i % sp) * 20.500; py = 197 - g - Math.floor(i / sp) * g;
      s += i < hat ? '<g transform="translate(' + px + ' ' + py + ')"><g class="kid-imglas' + (i >= hat - neu ? ' kid-neu' : '') + '"><g transform="scale(' + (Math.min(20, g) / 64) + ')">' + BILD.muschel + '</g></g></g>'
        : '<circle cx="' + (px + g / 2 - 0.500) + '" cy="' + (py + g / 2) + '" r="' + (g / 2 - 3.500) + '" fill="none" stroke="#7FB3C1" stroke-width="1.300" stroke-dasharray="2.500 2.500"/>';
    }
    return s + '<rect x="30" y="8" width="100" height="22" rx="8" fill="#ED7807"/><text x="80" y="70" text-anchor="middle" font-weight="700" fill="#12303A"><tspan font-size="27">' + hat + '</tspan><tspan font-size="15"> von ' + ziel + '</tspan></text></svg>';
  }
  function sparen(w) {
    leer(wo);
    var glas = 0, preis = w[2], woche = 0, geld = 3, einnahmen = [], ausgegeben = 0, teurer = false, stapel = [],
      feld = x('div.kid-glasreihe'), links = x('div.kid-glas'), rechts = x('div');
    wo.appendChild(aufgabe('Hilf Ben beim Sparen! ' + w[3].charAt(0).toUpperCase() + w[3].slice(1) + ' gibt es für ' + preis + ' Muscheln. Jede Woche kommen ' + geld + ' Muscheln Taschengeld ins Glas.'));
    feld.appendChild(links); feld.appendChild(rechts); wo.appendChild(feld);
    /* Jede Änderung im Glas passiert einzeln und wird vorgerechnet */
    function aendere(n) {
      var alt = glas; glas += n; links.innerHTML = glasBild(glas, preis, Math.max(0, n));
      return x('p.kid-rechnung', { 'aria-label': alt + (n < 0 ? ' minus ' : ' plus ') + Math.abs(n) + ' ist ' + glas }, [String(alt), x('i', {}, n < 0 ? '−' : '+'), String(Math.abs(n)), x('i', {}, '='), x('strong', {}, String(glas)), b('muschel')]);
    }
    function karte(inhalt, art) { var k = x('div.kid-ereignis' + (art || ''), { role: 'status' }, inhalt); rechts.appendChild(k); return k; }
    function weiter(knoepfe) { rechts.appendChild(x('div.kid-reihe', {}, knoepfe)); try { knoepfe[0].focus({ preventScroll: true }); } catch (e) { /* egal */ } }
    function bild(name) { return WER[name] ? x('span.kid-ereignisfigur', { svg: figur(name, 'froh', 'hoch') }) : b(name); }
    function neueWoche() {
      woche++; einnahmen.push(geld); leer(rechts);
      karte([x('b', {}, 'Woche ' + woche), x('p', {}, geld + ' Muscheln Taschengeld fallen ins Glas.'), aendere(geld)]); ton('tipp');
      if (glas >= preis) { reicht(); return; }
      if (gross() && !teurer && woche === 3 && w[2] >= 18) {
        teurer = true; preis += 2; links.innerHTML = glasBild(glas, preis, 0);
        karte([b('schein'), x('p', {}, 'Oje, ein neues Preisschild! ' + w[1] + ' kostet jetzt ' + preis + ' Muscheln statt ' + w[2] + '.')], '.kid-post'); weiter([knopf('Trotzdem weitersparen', neueWoche)]); return;
      }
      if (!stapel.length) { stapel = misch(EREIGNIS.filter(function (e) { return e[0] !== w[0]; })); }
      var e = stapel.pop();
      karte([bild(e[0]), x('p', {}, e[1])], '.kid-post');
      if (!e[2]) { weiter([knopf('Nächste Woche', neueWoche)]); return; }
      weiter([knopf(e[3], function () { danach(e, true); }), e[4] ? knopf(e[4], function () { danach(e, false); }, true) : null].filter(Boolean));
    }
    function danach(e, ja) {
      leer(rechts);
      var n = ja ? e[2] : 0; if (n < 0) { ausgegeben -= n; } else { einnahmen[einnahmen.length - 1] += n; }
      karte([bild(e[0]), x('p', {}, ja ? e[5] : e[6]), n ? aendere(n) : x('p', {}, 'Im Glas bleiben ' + glas + (glas === 1 ? ' Muschel.' : ' Muscheln.'))]); ton(n > 0 ? 'gut' : 'tipp');
      if (!n) { links.innerHTML = glasBild(glas, preis, 0); }
      if (glas >= preis) { reicht(); } else { weiter([knopf('Nächste Woche', neueWoche)]); }
    }
    function reicht() {
      ton('gut'); karte([b(w[0]), x('p', {}, 'Das reicht! Im Glas sind ' + glas + ' Muscheln und Ben braucht ' + preis + '.')], '.kid-post');
      weiter([knopf(w[3].charAt(0).toUpperCase() + w[3].slice(1) + ' kaufen', kaufen)]);
    }
    function kaufen() {
      var sum = 0, ohne = 0, i, rest = glas - preis, frueher;
      for (i = 0; i < einnahmen.length; i++) { sum += einnahmen[i]; ohne++; if (sum >= preis) { break; } }
      frueher = woche - ohne; leer(wo); ton('fest');
      wo.appendChild(x('div.kid-buehne', { svg: wunschbild(w[0], 'Ben steht stolz da: ' + w[1] + ' gehört jetzt ihm. Seine Freunde jubeln.') }));
      wo.appendChild(x('div.kid-text', {}, [hoerknopf('Ben sagt: ' + w[4]), x('p.kid-sagt', {}, [x('b', {}, 'Ben'), '„' + w[4] + '“'])]));
      wo.appendChild(antwort('gut', ['Geschafft in ' + woche + ' Wochen! Ben hatte ' + glas + ' Muscheln im Glas und hat ' + preis + ' bezahlt. ' + (rest ? (rest === 1 ? 'Eine Muschel bleibt übrig.' : rest + ' Muscheln bleiben übrig.') : 'Jetzt ist das Glas wieder leer.'),
        ausgegeben ? 'Unterwegs hat er ' + (ausgegeben === 1 ? 'eine Muschel' : ausgegeben + ' Muscheln') + ' für andere Dinge ausgegeben. ' + (frueher > 0 ? 'Ohne das wäre er ' + (frueher === 1 ? 'eine Woche' : frueher + ' Wochen') + ' früher fertig gewesen.' : 'Das hat ihn keine einzige Woche gekostet.') + ' Beides ist in Ordnung. Du hast für ihn entschieden.' : 'Zwischendurch hat er nichts ausgegeben. Ganz schön stark!',
        teurer ? 'Und du hast gemerkt: Wenn Preise steigen, dauert Sparen länger.' : null]));
      wo.appendChild(x('div.kid-reihe', {}, knopf('Noch einmal sparen', auswahl, true))); fertig(); nachOben();
    }
    neueWoche(); nachOben();
  }
  teil1();
};

