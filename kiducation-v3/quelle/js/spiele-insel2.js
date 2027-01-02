
/* 7 Saftstand */
SPIEL[6] = function (wo, fertig) {
  function los() {
    var tage = gross() ? [{ w: 'sonne' }, { w: 'wolke' },
      { w: 'sonne', kosten: 2, text: 'Heute ist es wieder heiß. Aber die Äpfel sind teurer geworden: Jeder Becher kostet dich jetzt 2 Muscheln.' },
      { w: 'wolke', echt: misch(['sonne', 'regen'])[0], text: 'Der Himmel ist grau. Vielleicht kommt die Sonne heraus, vielleicht regnet es. Das weiß noch keiner.' },
      { w: 'sonne', konkurrenz: 1, text: 'Heute ist es heiß. Aber Käpt’n Klunker macht nebenan auch einen Stand auf. Sein Saft kostet 2 Muscheln.' }
    ] : [{ w: 'sonne' }].concat(misch([{ w: 'wolke' }, { w: 'regen' }]));
    var tag = 0, kasse = 10, becher = 5, preis = 2, liste = [];
    function kaeufer(t, p) { var n = SAFT[t.echt || t.w].max.filter(function (m) { return m >= p; }).length; return t.konkurrenz && p > 2 ? Math.min(n, p === 3 ? 4 : 1) : n; }
    function bester(t) { var k = t.kosten || 1, p, n, best = null; for (p = 1; p < 6; p++) { n = kaeufer(t, p); if (!best || n * (p - k) > best.g) { best = { p: p, g: n * (p - k) }; } } return best; }
    function planen() {
      var t = tage[tag], k = t.kosten || 1, hilfe = '', hoechst, bild = x('div.kid-buehne'), info = x('p.kid-info', { role: 'status' });
      leer(wo);
      if (kasse < 2 * k) { kasse += 5; hilfe = 'Die Kasse ist fast leer. Mila hilft Frau Wolle beim Blumengießen und bekommt dafür 5 Muscheln. Weiter geht es!'; }
      hoechst = Math.min(14, Math.floor(kasse / k)); becher = Math.min(becher, hoechst);
      function male() {
        bild.innerHTML = saftbild(t.w, preis, becher, 0, 0, t.konkurrenz);
        info.textContent = 'In der Kasse sind ' + muscheln(kasse) + '. Die Äpfel für ' + becher + ' Becher kosten ' + becher * k + '. Dann bleiben noch ' + (kasse - becher * k) + '.';
      }
      wo.appendChild(x('h4.kid-tag', {}, 'Tag ' + (tag + 1) + ' von ' + tage.length));
      wo.appendChild(aufgabe((tag ? '' : 'Hilf Mila am Saftstand! ') + (t.text || SAFT[t.w].text) + (tag ? '' : ' Wie viele Becher Saft macht ihr? Und was kostet ein Becher?')));
      if (hilfe) { wo.appendChild(antwort('', hilfe)); }
      wo.appendChild(bild);
      wo.appendChild(x('div.kid-marktplatz.kid-luftig', {}, [
        drehregler('So viele Becher', 'Becher', becher, 2, hoechst, function (n) { becher = n; male(); }),
        drehregler('Preis für einen Becher', 'Muscheln', preis, 1, 5, function (n) { preis = n; male(); })]));
      wo.appendChild(info); male();
      weiterreihe(wo, 'Stand öffnen', oeffnen);
      if (tag) { nachOben(); }
    }
    function oeffnen() {
      var t = tage[tag], k = t.kosten || 1, w = t.echt || t.w, gaeste = SAFT[w].max.length, wollen = kaeufer(t, preis), verkauft = Math.min(wollen, becher), ein = verkauft * preis, aus = becher * k, gewinn = ein - aus, rest = becher - verkauft, satz = [];
      kasse += gewinn; liste.push({ g: gewinn, p: preis, v: verkauft, best: bester(t) });
      function zeile(name, klein, n, art) { return x('div.kid-posten' + (art || ''), {}, [x('span', {}, [x('b', {}, name), klein ? x('i', {}, klein) : null]), x('strong', {}, [String(n), b('muschel')])]); }
      leer(wo);
      wo.appendChild(x('h4.kid-tag', {}, 'Tag ' + (tag + 1) + ': Der Stand ist offen!'));
      wo.appendChild(x('div.kid-buehne', { svg: saftbild(w, preis, becher, gaeste, verkauft, t.konkurrenz) }));
      wo.appendChild(x('div.kid-bilanz', {}, [
        zeile('Eingenommen', verkauft === 1 ? '1 Becher verkauft für ' + preis : verkauft + ' Becher verkauft für je ' + preis, ein),
        zeile('Für Äpfel bezahlt', k === 1 ? becher + ' Becher gemacht' : becher + ' Becher gemacht für je ' + k, aus),
        gewinn < 0 ? zeile('Verlust', 'Du hast mehr bezahlt als eingenommen', -gewinn, '.kid-minus') : zeile('Gewinn', ein + ' − ' + aus, gewinn, '.kid-plus')]));
      if (t.echt) { satz.push((w === 'sonne' ? 'Glück gehabt, die Sonne kommt heraus!' : 'Pech gehabt, es regnet!') + ' Vorher konnte das keiner wissen. So etwas nennt man Risiko.'); }
      if (preis <= k) { satz.push('Ein Becher kostet dich selbst ' + muscheln(k) + ' und du verkaufst ihn für ' + preis + '. So bleibt nie etwas übrig. Probier einen höheren Preis!'); }
      else if (t.konkurrenz && preis > 2) { satz.push('Viele Gäste gehen zu Käpt’n Klunker, weil sein Saft billiger ist.'); }
      else if (wollen * 2 < gaeste) { satz.push('Vielen Gästen war der Saft zu teuer. Sie sind weitergegangen.'); }
      if (verkauft < wollen) { satz.push('Ausverkauft! ' + (wollen - verkauft === 1 ? '1 Gast hätte' : (wollen - verkauft) + ' Gäste hätten') + ' gern noch einen Becher gekauft.'); }
      else if (rest) { satz.push((rest === 1 ? '1 Becher ist' : rest + ' Becher sind') + ' übrig geblieben. Die Äpfel dafür hast du trotzdem bezahlt.'); }
      else if (preis > k) { satz.push('Gut geschätzt! Du hast genau so viele Becher gemacht, wie die Gäste kaufen wollten.'); }
      wo.appendChild(antwort(gewinn > 0 ? 'gut' : 'hinweis', satz)); ton(gewinn > 0 ? 'gut' : 'fast');
      tag++;
      weiterreihe(wo, tag < tage.length ? 'Weiter zu Tag ' + (tag + 1) : 'Kasse machen', tag < tage.length ? planen : ende);
      nachOben();
    }
    function ende() {
      var summe = 0, best = 0, moeglich = 0, texte;
      liste.forEach(function (l, i) { summe += l.g; moeglich += l.best.g; if (l.g > liste[best].g) { best = i; } });
      texte = [summe > 0 ? 'Zusammen habt ihr ' + muscheln(summe) + ' Gewinn gemacht. Am besten lief es an Tag ' + (best + 1) + '.' : 'Dieses Mal ist nichts übrig geblieben. Das passiert auch echten Verkäufern. Jetzt weißt du mehr als vorher!',
        gross() ? (summe === moeglich ? 'Mehr war nicht möglich. Du bist ein echter Profi!' : 'Mit dem besten Preis und genau passend vielen Bechern wären ' + muscheln(moeglich) + ' möglich gewesen. Das kann aber niemand vorher wissen.') : 'An heißen Tagen bezahlen die Gäste mehr. An Regentagen kommen nur wenige.'];
      schlussbild(wo, FERTIGBILD.saft(summe > 0), 'mila', summe > 0 ? 'Unser Saftstand läuft! Alles bezahlt und trotzdem ist etwas übrig. Das ist unser Gewinn!' : 'Das war schwerer, als ich dachte. Aber jetzt habe ich schon eine neue Idee!', texte, [['Noch einmal verkaufen', los]], fertig,
        gross() ? x('div.kid-rolle', {}, x('table', {}, [x('thead', {}, x('tr', {}, ['Tag', 'Dein Preis', 'Dein Gewinn', 'Bester Preis', 'Möglich'].map(function (t) { return x('th', {}, t); }))),
          x('tbody', {}, liste.map(function (l, i) { return x('tr', {}, [i + 1, l.p, l.g, l.best.p, l.best.g].map(function (z) { return x('td', {}, String(z).replace('-', '−')); })); }))])) : null);
    }
    planen(); if (wo.dataset.lief) { nachOben(); } wo.dataset.lief = 1;
  }
  los();
};

/* 8 Geheimscheibe: s = Buchstabe, der im inneren Ring unter dem A steht */
function dreh(text, s) { return text.replace(/[A-Z]/g, function (c) { return ABC.charAt((ABC.indexOf(c) + s + 52) % 26); }); }
function zettel(geheim, s) {
  var klar = dreh(geheim, -s).split(' ');
  return x('div.kid-zettel', { role: 'img', 'aria-label': 'Geheimschrift: ' + geheim + '. So eingestellt steht da: ' + klar.join(' ') }, geheim.split(' ').map(function (w, i) {
    return x('span.kid-zettelwort', {}, w.split('').map(function (c, j) { return x('span', {}, [x('b', {}, klar[i].charAt(j)), x('i', {}, c)]); }));
  }));
}
/* Drehen mit dem Finger, mit der Maus oder mit den Knöpfen */
function drehscheibe(neu) {
  var bild = x('div.kid-scheibe', { svg: scheibeBild() }), innen = bild.querySelector('.kid-innen'), stand = 0, zieh = null, W = 360 / 26, sagt = x('span', { 'aria-live': 'polite' });
  function wert() { return ((Math.round(stand) % 26) + 26) % 26; }
  function male() { innen.style.setProperty('transform', 'rotate(' + (-stand * W).toFixed(2) + 'deg)', 'important'); leer(sagt); sagt.appendChild(document.createTextNode('Unter dem A steht ')); sagt.appendChild(x('b', {}, ABC.charAt(wert()))); }
  function setze(n) { stand = n; male(); neu(wert()); }
  function winkel(ev) { var r = bild.getBoundingClientRect(); return Math.atan2(ev.clientY - r.top - r.height / 2, ev.clientX - r.left - r.width / 2) * 180 / Math.PI; }
  bild.addEventListener('pointerdown', function (ev) { zieh = winkel(ev); bild.classList.add('kid-zieht'); try { bild.setPointerCapture(ev.pointerId); } catch (e) { /* egal */ } ev.preventDefault(); });
  bild.addEventListener('pointermove', function (ev) {
    if (zieh === null) { return; }
    var w = winkel(ev), d = w - zieh, vorher = wert(); if (d > 180) { d -= 360; } if (d < -180) { d += 360; }
    zieh = w; stand -= d / W; male(); if (wert() !== vorher) { neu(wert()); }
  });
  ['pointerup', 'pointercancel'].forEach(function (n) { bild.addEventListener(n, function () { if (zieh === null) { return; } zieh = null; bild.classList.remove('kid-zieht'); setze(Math.round(stand)); }); });
  male();
  return x('div.kid-scheibenfeld', {}, [bild, x('div.kid-regler', { role: 'group', 'aria-label': 'Scheibe drehen' }, [
    x('button', { 'aria-label': 'Zurück drehen', klick: function () { ton('tipp'); setze(Math.round(stand) - 1); } }, '−'), sagt, x('button', { 'aria-label': 'Weiter drehen', klick: function () { ton('tipp'); setze(Math.round(stand) + 1); } }, '+')])]);
}
SPIEL[7] = function (wo, fertig) {
  function hallo() {
    var blatt = x('div'), unten = x('div'), geheim = dreh('HALLO', 1), offen = true;
    leer(wo);
    wo.appendChild(aufgabe('Lin hat dir einen Zettel in Geheimschrift geschrieben. Dreh an der Scheibe, bis unter dem A ein B steht!'));
    blatt.appendChild(zettel(geheim, 0));
    wo.appendChild(x('div.kid-geheim', {}, [drehscheibe(function (s) {
      leer(blatt); blatt.appendChild(zettel(geheim, s));
      if (s === 1 && offen) { offen = false; ton('gut'); unten.appendChild(antwort('gut', 'HALLO! Du kannst Geheimschrift lesen. Unten steht immer der geheime Buchstabe, oben im gelben Feld der echte.')); weiterreihe(unten, 'Weiter: Lins Schlüssel', suche); }
    }), x('div', {}, [blatt, unten])]));
  }
  function suche() {
    var v = misch(VERSTECK)[0], key = 4 + Math.floor(Math.random() * 18), geheim = dreh(v[gross() ? 2 : 1], key), blatt = x('div'), unten = x('div'), wahl = x('div.kid-auswahl');
    leer(wo);
    wo.appendChild(aufgabe('Lin hat den Schlüssel für ihre Schatzkiste neu versteckt. Wo er liegt, steht auf diesem Zettel. Aber wie die Scheibe stehen muss, hat sie vergessen! Dreh so lange, bis du etwas lesen kannst.'));
    blatt.appendChild(zettel(geheim, 0));
    misch(VERSTECK).forEach(function (q) {
      wahl.appendChild(x('button.kid-ding', { klick: function () {
        leer(unten);
        if (q !== v) { ton('fast'); unten.appendChild(antwort('hinweis', 'Hier ist kein Schlüssel. Was steht auf dem Zettel?')); return; }
        wahl.querySelectorAll('button').forEach(function (k) { k.disabled = true; }); this.classList.add('kid-gefunden');
        ton('gut'); unten.appendChild(x('div.kid-stempel', {}, [b('schluessel'), x('p', {}, 'Da ist er ja! Käpt’n Klunker hat den Zettel auch gesehen. Aber er konnte ihn nicht lesen.')]));
        weiterreihe(unten, gross() ? 'Weiter: Klunker gibt nicht auf' : 'Weiter: Deine Geheimbotschaft', gross() ? knacken : eigene);
      } }, [b(q[0]), q[3]]));
    });
    wo.appendChild(x('div.kid-geheim', {}, [drehscheibe(function (s) { leer(blatt); blatt.appendChild(zettel(geheim, s)); }), x('div', {}, [blatt, x('p.kid-info', {}, 'Wo ist der Schlüssel? Tippe auf das Versteck!'), wahl, unten])]));
    nachOben();
  }
  function knacken() {
    var text = 'TREFFEN AM LEUCHTTURM UM ACHT', key = 5 + Math.floor(Math.random() * 16), geheim = dreh(text, key), liste = x('div.kid-probier'), unten = x('div'), i;
    leer(wo);
    wo.appendChild(aufgabe('Käpt’n Klunker hat noch einen Zettel gefunden. Er kennt den Schlüssel nicht. Also probiert er einfach alle 25 Stellungen aus! Welche Zeile kann er lesen?'));
    for (i = 1; i < 26; i++) {
      (function (i) {
        liste.appendChild(x('button', { klick: function () {
          if (i !== key) { ton('fast'); this.disabled = true; this.lastChild.textContent = 'Das ergibt keinen Sinn.'; return; }
          ton('gut'); leer(liste); wo.insertBefore(x('div.kid-probier.kid-treffer', {}, x('button.kid-richtig', { disabled: true }, [x('i', {}, ABC.charAt(i)), text])), unten);
          unten.appendChild(antwort('gut', ['Geknackt! Eine Geheimscheibe hat nur 25 Schlüssel. Ein Computer hat die alle durchprobiert, bevor du blinzeln kannst.', 'Bei Bitcoin ist der geheime Schlüssel eine riesige Zahl. So viele verschiedene gibt es:']));
          unten.appendChild(x('p.kid-riesenzahl', {}, '115.792.089.237.316.195.423.570.985.008.687.907.852.837.564.279.074.904.382.605.163.141.518.161.494.336'));
          unten.appendChild(antwort('', 'Die kann kein Computer der Welt alle ausprobieren. Darum versuchen Betrüger etwas anderes: Sie fragen dich nach deinem Schlüssel. Den verrätst du natürlich nie.'));
          weiterreihe(unten, 'Weiter: Deine Geheimbotschaft', eigene); nachOben();
        } }, [x('i', {}, ABC.charAt(i)), x('span', {}, dreh(geheim, -i))]));
      })(i);
    }
    wo.appendChild(unten); wo.appendChild(liste); nachOben();
  }
  function eigene() {
    var s = 3, feld = x('input.kid-eingabe', { type: 'text', maxlength: '30', id: 'bitu-kid-geheim', autocomplete: 'off', placeholder: 'Zum Beispiel: Komm zum Strand' }), blatt = x('div'), scheibe;
    leer(wo);
    function male() {
      var t = feld.value.toUpperCase().replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/ß|ẞ/g, 'SS').replace(/[^A-Z ]/g, '').replace(/ +/g, ' ').trim() || 'KOMM ZUM STRAND';
      leer(blatt); blatt.appendChild(zettel(dreh(t, s), s));
    }
    feld.addEventListener('input', male);
    scheibe = drehscheibe(function (n) { s = n; male(); });
    wo.appendChild(aufgabe('Jetzt bist du dran! Schreib etwas und stell die Scheibe ein, wie du willst.'));
    wo.appendChild(x('div.kid-geheim', {}, [scheibe, x('div', {}, [x('label', { 'for': 'bitu-kid-geheim', style: 'display:block;margin-bottom:.4rem;font-weight:600' }, 'Deine Botschaft (bleibt auf diesem Gerät)'), feld, blatt,
      x('p.kid-info', {}, 'Schreib die unteren Buchstaben auf einen Zettel und gib ihn jemandem. Welcher Buchstabe unter dem A stehen muss, flüsterst du ins Ohr. Aber nicht, wenn Plapper zuhört!'),
      x('div.kid-reihe', {}, knopf('Weiter: Darf Plapper das hören?', plappern))])]));
    s = 0; male(); nachOben();
  }
  function plappern() {
    leer(wo); wo.appendChild(aufgabe('Plapper sagt alles weiter, was er hört. Was bleibt geheim? Was sagst du einem Erwachsenen? Und was darf ruhig jeder wissen?'));
    sortiere(wo, misch(GEHEIM.filter(function (g) { return gross() || !g[4]; })).map(function (g) { return { t: g[0], b: g[1], r: g[2], w: g[3] }; }), ['Bleibt geheim', 'Einem Erwachsenen sagen', 'Darf jeder wissen'], function () {
      schlussbild(wo, FERTIGBILD.geheim(), 'lin', 'Meine Schatzkiste ist wieder sicher! Und du bist jetzt ein echter Geheimschrift-Profi.', ['Gute Geheimnisse machen Freude, zum Beispiel ein Geschenk. Schlechte Geheimnisse machen Bauchweh. Die darfst du immer jemandem erzählen, dem du vertraust.', gross() ? 'Passwörter und geheime Schlüssel verrätst du niemandem, der danach fragt. Auch nicht, wenn es eilig klingt.' : null], [['Noch eine Geheimbotschaft', eigene]], fertig);
    });
    nachOben();
  }
  hallo();
};

/* 9 Trickdetektive */
SPIEL[8] = function (wo, fertig) {
  var waren = misch(WARE.filter(function (w) { return gross() || w[7] !== 'g'; })), stand = {}, entlarvt = 0;
  function schild(w, kl) { return [b(w[0]), x('b', {}, w[1]), x('span.kid-werbung', {}, w[2]), w[3] ? x('span.kid-kleingedruckt', {}, w[3]) : null]; }
  function regal(rolle) {
    var fertige = Object.keys(stand).length;
    leer(wo);
    wo.appendChild(aufgabe(fertige ? 'Noch ' + (waren.length - fertige) + (waren.length - fertige === 1 ? ' Schild' : ' Schilder') + '! Wo ist ein Trick versteckt und wo ist alles ehrlich?' : 'In Klunkers Kaufhaus sind Tricks versteckt. Aber nicht überall! Tippe auf ein Schild und prüf es genau.'));
    wo.appendChild(x('div.kid-regal', {}, waren.map(function (w) {
      var f = stand[w[0]];
      return x('button.kid-ware' + (f ? '.kid-geprueft' : ''), { disabled: !!f, klick: function () { ton('tipp'); pruefe(w); } }, schild(w).concat(f ? [x('span.kid-befundzettel' + (w[4] ? '' : '.kid-ehrlich'), {}, w[4] ? 'Trick!' : 'Ehrlich')] : []));
    })));
    if (rolle) { nachOben(); }
  }
  function pruefe(w) {
    var unten = x('div'), kn = x('div.kid-toepfe', { style: 'margin-top:1rem' });
    leer(wo); wo.appendChild(aufgabe('Lies das Schild genau. Auch das Kleine! Ist hier ein Trick?'));
    wo.appendChild(x('div.kid-ware.kid-grossesschild', {}, schild(w)));
    function urteil(trick) {
      var gut = trick === !!w[4]; stand[w[0]] = 1; if (gut) { entlarvt++; }
      kn.querySelectorAll('button').forEach(function (k) { k.disabled = true; });
      ton(gut ? 'gut' : 'fast');
      unten.appendChild(antwort(gut ? 'gut' : 'hinweis', [(gut ? (w[4] ? 'Erwischt! Das ist ' + w[4].replace(/^Der /, 'der ') + '.' : 'Stimmt, alles ehrlich!') : (w[4] ? 'Hoppla, da hat dich Klunker hereingelegt! Das ist ' + w[4].replace(/^Der /, 'der ') + '.' : 'Dieses Mal nicht!')), w[5], gross() ? w[6] : null]));
      var alle = Object.keys(stand).length === waren.length; weiterreihe(unten, alle ? 'Alles geprüft! Jetzt machst du Werbung' : 'Weiter suchen', alle ? werben : function () { regal(true); }).focus({ preventScroll: true });
    }
    kn.appendChild(knopf('Trick!', function () { urteil(true); }, true, 'lupe')); kn.appendChild(knopf('Alles ehrlich', function () { urteil(false); }, true, 'daumen'));
    wo.appendChild(kn); wo.appendChild(unten); nachOben();
  }
  function werben() {
    var drauf = [], bild = x('div.kid-plakat'), ben = x('div.kid-sparglas', { role: 'status' }), wahl = x('div.kid-auswahl'), unten = x('div');
    function male() {
      var n = drauf.length, s = BENSAGT[n]; bild.innerHTML = plakat(drauf, 'Dein Werbeplakat für einen ganz normalen Stein mit ' + n + (n === 1 ? ' Trick' : ' Tricks'));
      leer(ben); ben.appendChild(f('ben', s[0], s[1])); ben.appendChild(x('p', {}, 'Ben: „' + s[2] + '“'));
      leer(wahl); PLAKATTRICKS.forEach(function (t) {
        var an = drauf.indexOf(t[0]) >= 0;
        wahl.appendChild(x('button.kid-ding', { 'aria-pressed': String(an), disabled: !an && n > 2, klick: function () { if (an) { drauf.splice(drauf.indexOf(t[0]), 1); ton('tipp'); } else { drauf.push(t[0]); ton('gut'); } male(); } }, [b(t[2]), t[1]]));
      });
      leer(unten); if (n > 2) { weiterreihe(unten, 'Plakat aufhängen', haengt); }
    }
    function haengt() {
      schlussbild(wo, FERTIGBILD.stein(), 'noa', 'Ben! Das ist ein Stein. Davon liegen draußen tausend herum!', ['Der Stein ist immer noch derselbe. Nur das Plakat hat Ben verzaubert. Genau so wirkt Werbung.', 'Du hast ' + entlarvt + ' von ' + waren.length + ' Schildern in Klunkers Kaufhaus richtig erkannt.' + (entlarvt === waren.length ? ' Dir macht so schnell keiner etwas vor!' : ' Beim nächsten Mal siehst du noch genauer hin.'), gross() ? 'Übrigens: Auch gute Dinge brauchen manchmal Werbung, sonst kennt sie ja keiner. Wichtig ist, dass du selbst entscheidest.' : null],
        [['Noch ein Plakat', werben], ['Plakat drucken', function () { druckfenster('Mein Werbeplakat', true, function (d) { var h = dx(d, 'div', '', null, plakat(drauf)); h.firstChild.setAttribute('style', 'width:100%;max-height:170mm'); d.body.appendChild(h); }); }]], fertig);
    }
    leer(wo); wo.appendChild(aufgabe('Kannst du Ben einen ganz normalen Stein verkaufen? Kleb drei Werbetricks auf das Plakat. Schau, was Ben dazu sagt!'));
    wo.appendChild(x('div.kid-werbefeld', {}, [bild, x('div', {}, [ben, x('div', { style: 'height:.7rem' }), wahl, unten])])); male(); nachOben();
  }
  regal();
};

/* 10 Gemeinsame Kasse */
SPIEL[9] = function (wo, fertig) {
  var gewaehlt = null;
  function balken(n) { var i = x('i'); i.style.setProperty('width', n / 30 * 100 + '%', 'important'); return x('div.kid-kassenbalken', { role: 'status' }, [i, x('span', {}, 'In der Kasse: ' + n + ' von 30')]); }
  function freiwillig() {
    var nr = 0, summe = 0, zurueck = false, feld = x('div.kid-rat'), kasse = x('div'), sagt = x('div'), kn;
    leer(wo); wo.appendChild(aufgabe('Rosa braucht 30 Muscheln für die neue Brücke. Vielleicht geben alle freiwillig genug? Frag herum!'));
    function male() {
      leer(feld); RAT.forEach(function (r, i) {
        var weg = zurueck && r[0] === 'ben', gibt = weg ? 0 : r[2];
        feld.appendChild(x('div.kid-kopfkarte' + (i < nr ? '.kid-an' : ''), {}, [f(r[0], weg ? 'traurig' : i < nr ? (gibt ? 'froh' : 'frech') : 'denkt'), x('b', {}, sagtWer(r[0])), x('span', {}, 'hat ' + r[1]), x('strong', {}, i < nr ? 'gibt ' + gibt : '?')]));
      });
      leer(kasse); kasse.appendChild(balken(summe));
    }
    function frag() {
      var r = RAT[nr++]; summe += r[2]; male(); leer(sagt); ton(r[2] ? 'gut' : 'fast');
      sagt.appendChild(antwort(r[2] ? '' : 'hinweis', sagtWer(r[0]) + ': „' + r[5] + '“'));
      if (nr === RAT.length) {
        leer(kn); kn.appendChild(knopf('Reicht das?', function () {
          leer(kn); leer(sagt); zurueck = true; summe -= 2; male(); ton('fast');
          sagt.appendChild(antwort('hinweis', ['Nein. Es sind nur 20 von 30 Muscheln. Und jetzt sagt Ben: „Wenn Klunker nichts gibt, nehme ich meine 2 auch zurück!“', 'Manchmal klappt so eine Sammlung. Dieses Mal nicht. Also braucht die Insel eine Regel, an die sich alle halten.']));
          kn.appendChild(knopf('Weiter: Drei Vorschläge', regeln));
        }));
      }
    }
    kn = x('div.kid-reihe', {}, knopf('Den Nächsten fragen', frag));
    wo.appendChild(kasse); wo.appendChild(feld); wo.appendChild(sagt); wo.appendChild(kn); male();
  }
  function regeln() {
    var gesehen = {}, akt = -1, wahl = x('div.kid-wahl.kid-regeln'), tafel = x('div'), unten = x('div');
    function zahlt(r, i) { return i === 0 ? 5 : r[i === 1 ? 3 : 4]; }
    function male() {
      leer(wahl); REGEL.forEach(function (g, i) { wahl.appendChild(x('button' + (akt === i ? '.kid-dran' : ''), { 'aria-pressed': String(akt === i), klick: function () { akt = i; gesehen[i] = 1; ton('tipp'); male(); } }, [x('b', {}, (gesehen[i] ? '✓ ' : '') + g[0]), x('span', {}, g[1])])); });
      leer(tafel); leer(unten); if (akt < 0) { return; }
      var g = REGEL[akt];
      tafel.appendChild(x('div.kid-rolle', {}, x('table.kid-steuer', {}, [x('thead', {}, x('tr', {}, ['Wer', 'hat', 'zahlt', 'behält'].map(function (t) { return x('th', {}, t); }))), x('tbody', {}, RAT.map(function (r) {
        var z = zahlt(r, akt), rest = r[1] - z; return x('tr', {}, [x('td', {}, sagtWer(r[0])), x('td', {}, String(r[1])), x('td.kid-zahlt', {}, String(z)), x('td' + (rest === 0 ? '.kid-nichts' : ''), {}, String(rest))]);
      }))])));
      tafel.appendChild(antwort('', ['Zusammen sind es genau 30 Muscheln. ' + g[2], gross() ? g[3] : null]));
      if (Object.keys(gesehen).length < 3) { unten.appendChild(x('p.kid-info', {}, 'Schau dir alle drei Vorschläge an. Dann darfst du entscheiden.')); return; }
      weiterreihe(unten, 'Ich bin für: ' + g[0], function () { gewaehlt = akt; gebaut(); });
    }
    leer(wo); wo.appendChild(aufgabe('Jeder dieser Vorschläge bringt genau 30 Muscheln. Aber welcher ist gerecht? Tippe sie nacheinander an.'));
    wo.appendChild(wahl); wo.appendChild(tafel); wo.appendChild(unten); male(); nachOben();
  }
  function gebaut() {
    leer(wo); ton('fest');
    wo.appendChild(x('div.kid-stempel', {}, [b('hammer'), x('p', {}, 'Abgemacht! Rosa hat ihre 30 Muscheln und baut los.')]));
    wo.appendChild(antwort('', ['Du hast dich entschieden für: ' + REGEL[gewaehlt][0] + '. Andere finden vielleicht einen anderen Vorschlag gerechter. Darüber streiten auch Erwachsene. Frag mal nach!', (gewaehlt === 2 ? 'Wer nur für das Benutzen bezahlt, zahlt eine Gebühr. ' : '') + 'Geld, das alle in eine gemeinsame Kasse zahlen, heißt Steuern.']));
    weiterreihe(wo, 'Weiter: Was bezahlen alle zusammen?', gemeinsam); nachOben();
  }
  function gemeinsam() {
    leer(wo); wo.appendChild(aufgabe('Rosa baut. Du hilfst inzwischen beim Sortieren: Was bezahlen alle zusammen? Und was bezahlt jeder selbst?'));
    sortiere(wo, misch(GEMEINSAM.filter(function (g) { return gross() || !g[4]; })).map(function (g) { return { t: g[0], b: g[1], r: g[2], w: g[3] }; }), ['Alle zusammen', 'Jeder selbst'], gross() ? inselrat : ende); nachOben();
  }
  function inselrat() {
    var an = {}, wahl = x('div.kid-auswahl'), kasse = x('p.kid-info', { role: 'status' }), unten = x('div');
    function summe() { return HAUSHALT.reduce(function (s, h) { return s + (an[h[0]] ? h[2] : 0); }, 0); }
    function male() {
      var s = summe(); leer(wahl);
      HAUSHALT.forEach(function (h) { wahl.appendChild(x('button.kid-ding.kid-wunsch', { 'aria-pressed': String(!!an[h[0]]), klick: function () { an[h[0]] = !an[h[0]]; ton('tipp'); male(); } }, [b(h[1]), h[0], x('b', {}, String(h[2]))])); });
      kasse.textContent = s > 20 ? 'Das kostet ' + s + ' Muscheln. In der Kasse sind aber nur 20! Streich noch etwas.' : 'Bisher ausgegeben: ' + s + ' von 20 Muscheln.'; kasse.classList.toggle('kid-zuviel', s > 20);
      leer(unten); if (s && s <= 20) { weiterreihe(unten, 'So machen wir es', function () { ende(HAUSHALT.filter(function (h) { return !an[h[0]]; }), s); }); }
    }
    leer(wo); wo.appendChild(aufgabe('Letzte Aufgabe: Du bist der Inselrat. In der gemeinsamen Kasse sind 20 Muscheln. Alle Wünsche zusammen kosten 33. Was ist dir am wichtigsten?'));
    wo.appendChild(wahl); wo.appendChild(kasse); wo.appendChild(unten); male(); nachOben();
  }
  function ende(fehlt, s) {
    schlussbild(wo, FERTIGBILD.bruecke(), 'rosa', 'Die Brücke ist fertig! Noa darf als Erste hinüber. Diese Brücke gehört uns allen.', [fehlt ? 'Du hast ' + muscheln(s) + ' ausgegeben. Dafür fehlt jetzt etwas anderes: ' + fehlt.map(function (h) { return h[3]; }).join(' ') : 'Allein hätte das niemand geschafft. Zusammen ging es.', fehlt ? 'Genau so ist es auch bei einer Stadt oder einem Staat: Jede Muschel kann man nur einmal ausgeben.' : 'Übrigens: Käpt’n Klunker läuft jetzt auch jeden Tag über die Brücke.'], [['Noch einmal von vorn', freiwillig]], fertig);
  }
  freiwillig();
};

/* 11 Scheinprüfer und Geldwerkstatt */
SPIEL[10] = function (wo, fertig) {
  var NR = 1000 + Math.floor(Math.random() * 8000), PRUEF = [['fuehlen', 'hand', 'Fühlen'], ['licht', 'lampe', 'Gegen das Licht'], ['kippen', 'kippen', 'Kippen']];
  var TEXT = { fuehlen: ['Du fühlst kleine Rillen am Rand. Gut!', 'Der Rand ist ganz glatt. Da fehlen die Rillen!'], licht: ['Ein Papagei und ein dunkler Faden leuchten durch. Gut!', 'Da leuchtet nichts durch. Kein Papagei, kein Faden!'], kippen: ['Die Zahl wechselt die Farbe, von Grün zu Blau. Gut!', 'Die Zahl bleibt immer gleich. Sie wechselt die Farbe nicht!'] };
  /* fehler: '' = echt, sonst welche Prüfung danebengeht */
  function pruefplatz(schein, beim) {
    var bild = x('div.kid-schein'), sagt = x('div'), kn = x('div.kid-auswahl.kid-pruefer'), akt = null, gemacht = {};
    function male(blau) {
      var o = { farbe: 5, muster: schein.muster || 0, wert: 5, name: schein.name || 'Papageientaler', motiv: 'papagei', nr: schein.nr, kipp: '#1F7A4A', titel: 'Ein Papageientaler' };
      if (akt === 'fuehlen') { o.rillen = schein.fehler !== 'fuehlen'; }
      if (akt === 'licht') { o.licht = schein.fehler === 'licht' ? 1 : 'echt'; }
      if (akt === 'kippen' && blau && schein.fehler !== 'kippen') { o.kipp = '#1B5FA8'; }
      bild.innerHTML = geldschein(o); bild.classList.toggle('kid-dunkel', akt === 'licht'); bild.classList.toggle('kid-gekippt', akt === 'kippen' && !!blau);
    }
    PRUEF.forEach(function (p) {
      kn.appendChild(x('button.kid-ding', { 'aria-pressed': 'false', klick: function () {
        akt = p[0]; gemacht[p[0]] = 1; ton('tipp'); male(false); if (akt === 'kippen') { window.setTimeout(function () { if (akt === 'kippen') { male(true); } }, 350); }
        kn.querySelectorAll('button').forEach(function (k) { k.setAttribute('aria-pressed', 'false'); }); this.setAttribute('aria-pressed', 'true');
        leer(sagt); sagt.appendChild(antwort('', TEXT[p[0]][schein.fehler === p[0] ? 1 : 0])); beim(gemacht);
      } }, [b(p[1]), p[2]]));
    });
    male(); return x('div', {}, [bild, kn, sagt]);
  }
  function lernen() {
    var unten = x('div'), fertigGelernt = false;
    leer(wo); wo.appendChild(aufgabe('Frau Wolle zeigt dir einen echten Papageientaler. Er hat drei Geheimzeichen. Probier alle drei Prüfungen aus!'));
    wo.appendChild(pruefplatz({ fehler: '', nr: NR }, function (g) { if (Object.keys(g).length === 3 && !fertigGelernt) { fertigGelernt = true; weiterreihe(unten, 'Jetzt prüfe ich die Scheine vom Markt', markt); } }));
    wo.appendChild(unten);
  }
  function markt() {
    var stapel = misch(gross() ? ['', '', 'fuehlen', 'licht', 'kippen', 'name'] : ['', '', misch(['fuehlen', 'licht'])[0], 'kippen']), nr = 0, gut = 0;
    function male() {
      var fehler = stapel[nr], g = {}, unten = x('div'), kn = x('div.kid-toepfe', { style: 'margin-top:1rem' }), echt, falsch;
      leer(wo);
      wo.appendChild(x('p.kid-aufgabe', {}, 'Schein ' + (nr + 1) + ' von ' + stapel.length));
      wo.appendChild(aufgabe(nr ? 'Prüf auch diesen Schein. Echt oder falsch?' : 'Ein einziger Fehler reicht, dann ist der Schein falsch. Für echt müssen alle drei Prüfungen stimmen.'));
      wo.appendChild(pruefplatz({ fehler: fehler, nr: NR + 7 + nr * 13, name: fehler === 'name' ? 'Papagaientaler' : null }, function (q) { g = q; echt.disabled = Object.keys(g).length < 3; falsch.disabled = false; }));
      function urteil(sagtEcht) {
        var stimmt = sagtEcht === !fehler, satz; echt.disabled = falsch.disabled = true; kn.querySelectorAll('button').forEach(function (k) { k.disabled = true; });
        wo.querySelectorAll('.kid-pruefer button').forEach(function (k) { k.disabled = true; });
        if (stimmt) { gut++; } ton(stimmt ? 'gut' : 'fast');
        satz = !fehler ? (stimmt ? 'Richtig, dieser Schein ist echt!' : 'Doch, der ist echt! Alle drei Geheimzeichen stimmen.') : fehler === 'name' ? (stimmt ? 'Adlerauge! Da steht Papagaientaler, mit a statt e. Klunker kann nicht richtig schreiben.' : 'Hereingelegt! Lies mal genau: Da steht Papagaientaler, mit a statt e. Genaues Hinsehen gehört auch zum Prüfen.')
          : (stimmt ? 'Erwischt, der ist falsch! ' : 'Leider falsch! ') + TEXT[fehler][1];
        unten.appendChild(antwort(stimmt ? 'gut' : 'hinweis', satz));
        nr++; weiterreihe(unten, nr < stapel.length ? 'Nächster Schein' : 'Fertig geprüft', nr < stapel.length ? function () { male(); nachOben(); } : function () { werkstatt(gut, stapel.length); }).focus({ preventScroll: true });
      }
      echt = knopf('Echt', function () { urteil(true); }, true, 'daumen'); falsch = knopf('Falsch', function () { urteil(false); }, true, 'lupe'); echt.disabled = falsch.disabled = true;
      kn.appendChild(echt); kn.appendChild(falsch); wo.appendChild(kn); wo.appendChild(unten);
    }
    male(); nachOben();
  }
  function werkstatt(gut, alle) {
    var o = { farbe: Math.floor(Math.random() * 6), muster: Math.floor(Math.random() * 4), wert: 10, name: '', motiv: 'stern', nr: '0001', spiel: 1, rillen: 1 }, bild = x('div.kid-schein', { role: 'img', 'aria-label': 'Vorschau deines Geldscheins' });
    var name = x('input.kid-eingabe', { type: 'text', maxlength: '16', id: 'bitu-kid-geldname', autocomplete: 'off', placeholder: 'Zum Beispiel: Muscheltaler' });
    var MOTIV = ['stern', 'papagei', 'sonne', 'krebs', 'palme', 'boot', 'krone', 'eis'], FARBNAME = ['Grün', 'Blau', 'Orange', 'Lila', 'Rot', 'Gelb'];
    function schein(nr) { var q = {}, k; for (k in o) { q[k] = o[k]; } q.name = o.name || 'Mein Geld'; q.nr = nr || o.nr; return geldschein(q); }
    function male() { bild.innerHTML = schein(); }
    function gruppe(titel, werte, feld, inhalt, kl) {
      var r = x('div.kid-auswahl' + (kl || ''), { role: 'group', 'aria-label': titel });
      werte.forEach(function (w, i) {
        var wert = feld === 'motiv' || feld === 'wert' ? w : i;
        r.appendChild(x('button.kid-ding', { 'aria-pressed': String(o[feld] === wert), 'aria-label': titel + ': ' + (feld === 'motiv' ? w : feld === 'farbe' ? FARBNAME[i] : w), klick: function () {
          o[feld] = wert; ton('tipp'); r.querySelectorAll('button').forEach(function (k) { k.setAttribute('aria-pressed', 'false'); }); this.setAttribute('aria-pressed', 'true'); male();
        } }, inhalt(w, i)));
      });
      return x('div.kid-gruppe', {}, [x('b', {}, titel), r]);
    }
    name.addEventListener('input', function () { o.name = name.value.trim(); male(); });
    leer(wo);
    wo.appendChild(antwort('gut', 'Du hast ' + gut + ' von ' + alle + ' Scheinen richtig erkannt.' + (gut === alle ? ' Klunker hat bei dir keine Chance!' : ' Beim Geld lohnt es sich, genau hinzusehen.')));
    wo.appendChild(aufgabe('Zur Belohnung darfst du in Frau Wolles Werkstatt. Entwirf deinen eigenen Geldschein!'));
    wo.appendChild(x('div.kid-werkbank', {}, [bild, x('div', {}, [
      x('div.kid-gruppe', {}, [x('label', { 'for': 'bitu-kid-geldname' }, 'Wie heißt dein Geld?'), name]),
      gruppe('Wert', [1, 5, 10, 20, 50, 100], 'wert', function (w) { return x('strong', {}, String(w)); }, '.kid-flach'),
      gruppe('Farbe', GELDFARBE, 'farbe', function (w) { var p = x('i.kid-farbe'); stil(p, 'background:' + w[1]); return p; }, '.kid-flach'),
      gruppe('Muster', GELDMUSTER, 'muster', function (w) { return x('span', {}, w); }, '.kid-flach'),
      gruppe('Bild in der Mitte', MOTIV, 'motiv', function (w) { return b(w); }, '.kid-flach')])]));
    male();
    weiterreihe(wo, 'Fertig, ab in die Druckpresse!', function () {
      schlussbild(wo, FERTIGBILD.druck(schein()), 'wolle', 'So einen schönen Schein habe ich noch nie gedruckt!', ['Dein Geld heißt ' + (o.name || 'Mein Geld') + '. Was kann man damit bezahlen? Nur das, was andere dir dafür geben. Geld funktioniert erst, wenn viele daran glauben.', gross() ? 'Auf jedem Euro-Schein steht eine eigene Nummer. Bei deinen auch. So fällt auf, wenn jemand einen Schein einfach kopiert.' : null],
        [['Meine Scheine drucken', function () {
          druckfenster('Mein Inselgeld', false, function (d) {
            var h = dx(d, 'div'), i; h.setAttribute('style', 'display:grid;grid-template-columns:1fr 1fr;gap:5mm');
            for (i = 1; i < 11; i++) { h.appendChild(dx(d, 'div', '', null, schein(('000' + i).slice(-4)))); }
            d.body.appendChild(dx(d, 'p', '', 'Spielgeld aus deiner Geldwerkstatt. Ausschneiden, spielen, tauschen!')); d.body.appendChild(h);
          });
        }], ['Noch einen Schein entwerfen', function () { werkstatt(gut, alle); }]], fertig);
    });
    nachOben();
  }
  lernen();
};

/* 12 Bootsbauer */
SPIEL[11] = function (wo, fertig) {
  function klunker() {
    var unten = x('div'), liste = x('div.kid-wahl');
    leer(wo); wo.appendChild(aufgabe('Käpt’n Klunker sagt: „Ich leihe dir 1 Muschel. Jede Woche werden deine Schulden doppelt so groß.“ Was schätzt du: Wie viele Muscheln schuldest du ihm nach 10 Wochen?'));
    [20, 100, 1024].forEach(function (n) { liste.appendChild(x('button', { klick: function () { wachse(n); } }, muscheln(n))); });
    wo.appendChild(liste); wo.appendChild(unten);
  }
  function wachse(tipp) {
    var n = 1, woche = 0, bild = x('div.kid-schulden'), text = x('p.kid-zaehler', { role: 'status' }), kn = x('div.kid-reihe', { style: 'justify-content:center' }), unten = x('div'), weiter;
    function male() { bild.innerHTML = schuldenbild(n); text.textContent = (woche ? 'Woche ' + woche + ': ' : 'Am Anfang: ') + muscheln(n); }
    leer(wo); wo.appendChild(aufgabe('Du tippst auf ' + muscheln(tipp) + '. Schauen wir nach! Lass die Wochen vergehen.')); wo.appendChild(bild); wo.appendChild(text);
    weiter = knopf('Eine Woche später', function () {
      woche++; n *= 2; ton(woche < 8 ? 'tipp' : 'fast'); male();
      if (woche === 10) {
        leer(kn);
        unten.appendChild(antwort(tipp === 1024 ? 'gut' : 'hinweis', [tipp === 1024 ? 'Du hattest recht: 1.024 Muscheln! Und das für eine einzige geliehene.' : '1.024 Muscheln! Und das für eine einzige geliehene. Fast alle schätzen hier viel zu wenig.', 'Am Anfang sieht Verdoppeln harmlos aus. Dann wird es plötzlich riesig. Darum nimmt Tarik lieber Adas Angebot.']));
        weiterreihe(unten, 'Weiter: Tarik baut sein Boot', boot);
      }
    });
    kn.appendChild(weiter); wo.appendChild(kn); wo.appendChild(unten); male(); nachOben();
  }
  /* Rechnet den Plan „immer alles zurückzahlen“ durch, zum Vergleich */
  function zinsAuf(rest) { return gross() ? Math.ceil(rest / 10) : 1; }
  function sparsam() { var rest = 20, zinsen = 0, w = 0, z; while (rest > 0) { w++; z = zinsAuf(rest); zinsen += z; rest += z; if (!(gross() && w === 3)) { rest -= Math.min(rest, gross() ? 6 : 5); } } return { w: w, z: zinsen }; }
  function boot() {
    var rest = 20, woche = 0, zinsen = 0, lohn = gross() ? 6 : 5, netz = false, genuss = 0, freude = misch(LUST), feld = x('div'), links = x('div.kid-schuldzettel'), rechts = x('div');
    leer(wo);
    wo.appendChild(aufgabe('Tarik hat sich 20 Muscheln geliehen und ein Boot gebaut. Jede Woche verkauft er Fische für ' + lohn + ' Muscheln. ' + (gross() ? 'Solange er Schulden hat, kommen jede Woche 10 Prozent Zinsen dazu. Das ist 1 von 10 Muscheln, aufgerundet.' : 'Solange er Schulden hat, kommt jede Woche 1 Muschel Zinsen dazu.') + ' Hilf ihm beim Zurückzahlen!'));
    feld.className = 'kid-werftfeld'; feld.appendChild(links); feld.appendChild(rechts); wo.appendChild(feld);
    function zeige2() {
      var i, s = ''; for (i = 0; i < rest; i++) { s += ic('muschel'); }
      leer(links); links.appendChild(x('b', {}, 'Schulden bei Ada')); links.appendChild(x('strong', {}, String(rest))); links.appendChild(x('div.kid-menge', { svg: s, 'aria-hidden': 'true' }));
    }
    function karte(inhalt, art) { rechts.appendChild(x('div.kid-ereignis' + (art || ''), { role: 'status' }, inhalt)); }
    function rechne(alt, plus, minus) {
      return x('p.kid-rechnung', { 'aria-label': alt + ' plus ' + plus + ' Zinsen' + (minus ? ' minus ' + minus : '') + ' ist ' + (alt + plus - minus) }, [String(alt), x('i', {}, '+'), String(plus)].concat(minus ? [x('i', {}, '−'), String(minus)] : []).concat([x('i', {}, '='), x('strong', {}, String(alt + plus - minus)), b('muschel')]));
    }
    function neueWoche() {
      woche++; leer(rechts); zeige2();
      var plus = zinsAuf(rest), sturm = gross() && woche === 3, alles = Math.min(lohn, rest + plus), wahl = [], l;
      function zahle(minus, extra) {
        var alt = rest; rest = alt + plus - minus; zinsen += plus; leer(rechts); zeige2();
        karte([x('b', {}, 'Woche ' + woche), extra || null, x('p', {}, (minus ? 'Tarik zahlt ' + minus + ' zurück. ' : 'Tarik zahlt nichts zurück. ') + 'Zinsen in dieser Woche: ' + plus + '.'), rechne(alt, plus, minus)]);
        ton(minus ? 'gut' : 'fast');
        weiterreihe(rechts, rest ? 'Nächste Woche' : 'Geschafft! Zum Boot', rest ? neueWoche : fertigGebaut).focus({ preventScroll: true });
      }
      if (sturm) {
        karte([x('b', {}, 'Woche ' + woche), b('sturm'), x('p', {}, 'Ein Sturm! Tarik kann nicht hinausfahren und verdient nichts. Die Zinsen kommen trotzdem dazu.')]);
        weiterreihe(rechts, 'Abwarten', function () { zahle(0); }); return;
      }
      karte([x('b', {}, 'Woche ' + woche), b('fisch'), x('p', {}, 'Tarik hat Fische verkauft und ' + lohn + ' Muscheln verdient. Was macht er damit?')]);
      wahl.push(knopf('Schulden zurückzahlen: ' + alles, function () { zahle(alles); }));
      if (gross() && woche === 2) {
        karte([b('netz'), x('p', {}, 'Ein größeres Netz kostet genau 6 Muscheln. Damit verdient Tarik ab nächster Woche 10 statt 6.')], '.kid-post');
        wahl.push(knopf('Das Netz kaufen', function () { netz = true; lohn = 10; zahle(0, x('p', {}, 'Das neue Netz ist da! Diese Woche bleibt dafür nichts zum Zurückzahlen.')); }, true));
      } else if (alles === lohn && lohn > 3) {
        l = freude[genuss % freude.length]; wahl.push(knopf('Nur 3 zurückzahlen und ' + l[1] + ' kaufen', function () { genuss++; zahle(3, b(l[0])); }, true));
      }
      rechts.appendChild(x('div.kid-reihe', {}, wahl));
    }
    function fertigGebaut() {
      var s = sparsam(), kl = 20 * Math.pow(2, woche);
      schlussbild(wo, FERTIGBILD.boot(), 'tarik', 'Alles zurückgezahlt! Jetzt gehört das Boot wirklich mir.', ['Tarik hat sich 20 Muscheln geliehen und ' + (20 + zinsen) + ' zurückgezahlt. ' + (zinsen === 1 ? 'Eine Muschel davon war' : zinsen + ' davon waren') + ' Zinsen. Das hat ' + woche + ' Wochen gedauert.',
        netz ? 'Das Netz war mutig! Die Schulden wurden erst einmal größer. Aber dafür verdient Tarik jetzt jede Woche 10 Muscheln statt 6.' : genuss ? 'Zwischendurch hat er sich etwas gegönnt. ' + (zinsen > s.z ? 'Ohne das wäre er nach ' + s.w + ' Wochen fertig gewesen und hätte nur ' + s.z + ' Zinsen bezahlt. ' : '') + 'Du hast entschieden, beides ist in Ordnung.' : 'Schneller geht es nicht. Je früher man zurückzahlt, desto weniger Zinsen kostet es.',
        'Und bei Käpt’n Klunker? Da hätte Tarik nach ' + woche + ' Wochen ' + muscheln(kl) + ' Schulden gehabt!', gross() ? 'Übrigens: 10 Prozent in einer einzigen Woche sind sehr viel. So hohe Zinsen verlangt eine Bank eher für ein ganzes Jahr.' : null], [['Noch einmal zurückzahlen', boot]], fertig);
    }
    neueWoche(); nachOben();
  }
  klunker();
};

