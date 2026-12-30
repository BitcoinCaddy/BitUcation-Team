#!/usr/bin/env node
/* Prüfprogramm für die Inselwelt.

     node pruefen_welt.js                      prüft alles, dauert gut fünf Minuten
     node pruefen_welt.js geschichte groessen  prüft nur die genannten Teile

   Teile:
     daten       Gibt es zu jedem Ding ein Bild, passen Rezepte, Läden und Tauschkette zusammen, stimmen die Anführungszeichen?
     insel       Kommt man auf allen Inseln überall hin, ist die Höhle verschlossen, trennt der Fluss wirklich, hat jeder Platz zum Stehen?
     geschichte  Ein Roboter spielt alle 26 Kapitel in allen drei Altersstufen durch, in zufälliger Reihenfolge und mit falschen Antworten
     speichern   Wie geschichte, aber nach jedem Schritt wird gespeichert, neu geladen und von dort weitergespielt
     affe        Ein Affe tippt, gräbt, baut, verkauft und wirft weg, wie er will. Danach muss die Geschichte noch zu schaffen sein
     kind        Ein Kind ohne Vorwissen tippt nur auf Nadel, Pfeil, Knopf und Fenster. Kommt es bis zum Ende jeder Insel?
     kampf       Fassung 15 bis 99: Lässt sich jede Kampfszene gewinnen, hält Licht die Gegner fern, was passiert nach einer Niederlage, bleiben die Jüngeren verschont?
     kinderseite Die Fassung ohne Kämpfe: Bietet sie nur zwei Altersstufen an, taucht wirklich nirgends ein Kampf auf, lässt sie sich durchspielen?
     vorlesen    Stimmen und Musik: Sind die Tondateien heil, gibt es zu jedem Gespräch eine Aufnahme, was passiert ohne sie, wird die Musik beim Lesen leiser?
     hausbau     Ein Haus nur durch Antippen, ohne Bauplan: Wird es erst mit Dach anerkannt?
     frei        Beide Arten des freien Spiels: Lässt sich alles sammeln, verkaufen, bauen und wieder laden?
     perlen      Freies Spiel auf der Schildkröteninsel: wechseln, säen, ernten, essen, sparen, Drachen, auf Tilda übers Meer
     sterne      Freies Spiel in der Sternenwelt: Rakete, Einkaufen, Achterbahn, Zahlensteine, Bauen und Heimflug
     klicks      Tippt wie ein Kind auf alles, was zu sehen ist, sammelt und baut: Klappt es, oder sagt das Spiel wenigstens, warum nicht?
     bedienung   Echte Mausklicks, Tasten und Finger bei laufendem Spiel
     groessen    Alle Fenster auf fünf Bildschirmgrößen: Ragt etwas hinaus? Ist ein Knopf zu klein?

   Braucht python3 und Playwright mit Chromium. */
'use strict';
const fs = require('fs'), os = require('os'), pfad = require('path'), http = require('http'), { createHash } = require('crypto'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const ORDNER = fs.mkdtempSync(pfad.join(os.tmpdir(), 'inselwelt-')), PROBE = pfad.join(ORDNER, 'probe.html'), KINDERPROBE = pfad.join(ORDNER, 'kinderseite.html');
const fehler = [], melde = (t) => { if (fehler.indexOf(t) < 0) { fehler.push(t); console.log('  FEHLER ' + t); } };
let browser;

/* still: ohne eigene Schleife, die Zeit läuft nur, wenn das Prüfprogramm sie weiterdreht */
/* So viele Seiten dürfen zugleich offen sein. Mehr macht alles langsamer und lässt Klicks ins Leere laufen */
const PLAETZE = Math.max(3, os.cpus().length + 1), schlange = []; let offen = 0;
function platzFrei() { offen--; if (schlange.length) { schlange.shift()(); } }
async function seite(breite, hoehe, o) {
  if (offen >= PLAETZE) { await new Promise((r) => schlange.push(r)); } offen++; o = o || {}; const c = await browser.newContext({ viewport: { width: breite, height: hoehe }, hasTouch: !!o.finger, reducedMotion: o.ruhig ? 'reduce' : 'no-preference' }), p = await c.newPage(); p.setDefaultTimeout(8000);
  if (o.saat) { await p.addInitScript((s) => { Math.random = () => { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }, o.saat); } /* gleicher Zufall, damit sich ein Fehler wiederholen lässt */
  p.on('pageerror', (e) => melde('Skriptfehler: ' + String(e.stack || e).slice(0, 400))); p.on('console', (m) => { if (m.type() === 'error' && !(o.adresse && /404/.test(m.text()))) { melde('Konsole: ' + m.text().slice(0, 300)); } }); p.on('request', (r) => { if (!/^(file|data|about|blob):/.test(r.url()) && !(o.adresse && r.url().indexOf(o.adresse) === 0)) { melde('Externe Anfrage: ' + r.url()); } });
  if (!o.laeuft) { await p.addInitScript(() => { window.__stumm = true; }); } await p.goto(o.adresse || 'file://' + (o.datei || PROBE)); return p;
}
const pause = (p, ms) => p.waitForTimeout(ms), ev = (p, t) => p.evaluate((t) => window.__welt.ev(t), t), zu = async (p) => { await p.context().close(); platzFrei(); };
/* frei: 1 alle Blöcke sind da, 2 selbst sammeln. ab: 1 heißt, die Geschichte beginnt auf der Papageieninsel */
async function neuesSpiel(p, stufe, frei, ab) { await p.click(frei ? 'text=Freies Spiel' : 'text=Neues Abenteuer'); if (frei) { await p.click('.w-frei-' + frei); } await p.click('.w-alter-' + stufe); if (!frei) { await p.click('.w-insel-' + (ab || 0)); } await p.click('text=Los geht'); }

/* ---------- Der Roboter läuft im Spiel mit und tut, was ein Kind täte, das den Hinweisen folgt ---------- */
const ROBOTER = String.raw`(function () {
  var R = window.__robot = { log: [], probe: ['palmblatt', 'brocken', 'apfel', 'muschel'], still: 0, letzter: '' };
  function klick(b) { if (b && !b.disabled) { b.click(); return true; } return false; }
  function sag(t) { R.log.push('Kapitel ' + (spiel.kapitel + 1) + ', Tag ' + spiel.tag + ', ' + (zeit / 60).toFixed(1) + ' min: ' + t); }
  function machRezept(id) { var r = REZEPT.concat(extraRezepte()).filter(function (q) { return q[0] === id; })[0]; if (kannBauen(r)) { rezeptBauen(r); passiert('stellt_her', r[0], r[1]); return true; } return false; }
  function hin(o) { var d = info(o[0], o[1], o[2]); if (d.nimm) { geheZu(o[0], o[1], o[2], 1, function () { if (info(o[0], o[1], o[2]).nimm) { aufheben(o[0], o[1], o[2]); } }); } else if (d.ernte) { geheZu(o[0], o[1], o[2], 2, function () { ernten(o[0], o[1], o[2]); }); } else if (d.baum) { geheZu(o[0], o[1], o[2], 2, function () { faellen(o[0], o[1], o[2]); }); } else if (d.tun) { geheZu(o[0], o[1], o[2], 1, function () { benutze(o[0], o[1], o[2]); }); } else if (d.id === 'fund') { graben(o); } else { geheNach(function (a, b, c) { return Math.max(Math.abs(a - o[0]), Math.abs(c - o[2])) <= 1; }, o[0], o[2], null); } }
  /* Selbst eingemauert? Dann räumt der Roboter Blöcke weg, wie es ein Kind auch täte */
  function raeumen(x, z) { var l = [], a, b, c; for (a = -1; a < 2; a++) { for (b = -1; b < 2; b++) { for (c = 0; c < 2; c++) { if ((a || b) && istFest(ich.x + a, ich.y + c, ich.z + b) && !hindernis(ich.x + a, ich.y + c, ich.z + b) && !info(ich.x + a, ich.y + c, ich.z + b).tun && !info(ich.x + a, ich.y + c, ich.z + b).ernte) { l.push([Math.abs(ich.x + a - x) + Math.abs(ich.z + b - z) + Math.random(), ich.x + a, ich.y + c, ich.z + b]); } } } } l.sort(function (p, q) { return p[0] - q[0]; }); if (l.length) { abbauen(l[0][1], l[0][2], l[0][3]); } }
  function graben(o) { if (schnitt.modus !== 2 && !(ich.x > 44 && ich.x < 48 && ich.z < 20 && ich.z > 13)) { geheNach(function (a, b, c) { return a === 46 && c === 17; }, 46, 17, null); return; } var w = wegSuchen(ich.x, ich.y, ich.z, o[0], o[2], function (a, b, c) { return Math.max(Math.abs(a - o[0]), Math.abs(c - o[2])) <= 1 && Math.abs(b - o[1]) < 2; }); if (w && w.da) { geheZu(o[0], o[1], o[2], 1, function () { abbauen(o[0], o[1], o[2]); }); } else { geroellSuchen(); } }
  function geroellSuchen() { var x, y, z, b = null, m = 1e9, d, w; for (y = 1; y < 16; y++) { for (z = 8; z < 34; z++) { for (x = 38; x < 74; x++) { if (hol(x, y, z) === B.geroell) { d = Math.abs(x - ich.x) + Math.abs(z - ich.z) + Math.abs(y - ich.y) * 2; if (d < m) { w = wegSuchen(ich.x, ich.y, ich.z, x, z, function (a, q, c) { return Math.max(Math.abs(a - x), Math.abs(c - z)) <= 1 && Math.abs(q - y) < 3; }, 900); if (w && w.da) { m = d; b = [x, y, z]; } } } } } } if (b) { geheZu(b[0], b[1], b[2], 1, function () { abbauen(b[0], b[1], b[2]); }); } else { if (!R.sagte) { R.sagte = 1; sag('kein Geröll erreichbar von ' + [ich.x, ich.y, ich.z]); } } }
  R.takt = function () {
    var a, z = zielJetzt(), k, s, o, i, w;
    s = spiel.kapitel + '.' + spiel.schritt + (z ? ' ' + z.text : ''); if (s !== R.letzter) { R.letzter = s; R.still = 0; sag(z ? z.text + (z.stand ? ' (' + z.stand.join('/') + ')' : '') : 'kein Ziel'); } R.still++;
    if (schlaeft || verkauf) { return; } if (angel) { if (angel.phase === 'biss') { angelZiehen(); } return; }
    if (redeOffen) {
      a = [].slice.call(ui.rede.querySelectorAll('.w-antworten button')); if (ui.rede.querySelector('.w-name') && !ui.rede.querySelector('.w-gesicht svg')) { R.ohneBild = ui.rede.querySelector('.w-name').textContent; } if (R.texte !== ui.rede.textContent) { R.texte = ui.rede.textContent; if (R.laut) { sag('   ' + ui.rede.querySelector('.w-redetext').innerText.replace(/\n+/g, ' | ')); } }
      if (a.length === 1) { klick(a[0]); return; }
      if (/Womit wollen wir|Was probieren wir/.test(ui.rede.textContent)) { k = KANDIDAT[R.probe.filter(function (q) { return !D().probe[q]; })[0]][0]; klick(a.filter(function (b) { return b.textContent === k; })[0]); return; }
      i = R.wahl ? R.wahl(ui.rede.textContent, a) : -1; klick(a[i >= 0 ? i : Math.floor(Math.random() * a.length)]); return;
    }
    if (fensterOffen) {
      w = fensterOffen.e; if (fenster3(w)) { return; } if (w.querySelector('.w-handel')) { a = [].slice.call(w.querySelectorAll('.w-raster .w-ding')); k = nachStufe(TAUSCH); klick(a[Math.floor(Math.random() * a.length)]); if (R.still % 6 === 5) { fensterZu(); } return; }
      if (w.querySelector('.w-regale') && w.querySelector('.w-raster')) { o = fundListe().map(function (f) { return f[0]; }).reverse(); a = [].slice.call(w.querySelectorAll('.w-raster .w-ding')); i = [].slice.call(w.querySelectorAll('.w-sockel')).findIndex(function (q) { return !q.classList.contains('w-voll'); }); klick(a.filter(function (b) { return b.textContent === DING[o[i]].n; })[0]); return; }
      if (w.querySelector('.w-buchzeile')) { a = [].slice.call(w.querySelectorAll('button.w-buchzeile')); klick(a[Math.floor(Math.random() * a.length)]); return; } if (w.querySelector('.w-buchknopf')) { a = [].slice.call(w.querySelectorAll('.w-buchknopf')); klick(a[Math.floor(Math.random() * a.length)]); return; }
      if (w.querySelector('.w-ware')) { fensterZu(); return; }
      if (w.querySelector('.w-scheibe')) { a = [].slice.call(w.querySelectorAll('.w-geheimtext b')).map(function (b) { return b.textContent; }).join(''); if (a === nachStufe(GEHEIMTEXT[geheim().ort]).replace(/ /g, '')) { klick(w.querySelector('.w-haupt')); } else { klick(w.querySelectorAll('.w-scheibe button')[1]); } return; }
      if (/Saftstand/.test(w.textContent) && w.querySelector('.w-regler')) { s = saft(); i = konkurrenz() ? 4 : 3; if (Math.random() < 0.2) { i = 1 + Math.floor(Math.random() * 5); } o = w.querySelector('.w-breitknopf.w-hell'); if (o && Math.random() < 0.8) { klick(o); return; } a = [].slice.call(w.querySelectorAll('.w-regler')); if (s.becher > 7) { klick(a[0].querySelectorAll('button')[0]); return; } if (s.becher < 5 && !a[0].querySelectorAll('button')[1].disabled) { klick(a[0].querySelectorAll('button')[1]); return; } if (s.preis !== i && R.still % 4) { klick(a[1].querySelectorAll('button')[i - 1]); return; } klick([].slice.call(w.querySelectorAll('.w-haupt')).pop()); return; }
      if (w.querySelector('.w-regel')) { a = [].slice.call(w.querySelectorAll('.w-regel')); i = a.filter(function (b) { return !b.querySelector('.w-haken'); }); if (i.length) { klick(i[0]); } else { klick(a[Math.floor(Math.random() * 3)]); klick(ui.fenster.querySelector('.w-haupt')); } return; }
      if (w.querySelector('.w-pruefen') && !w.querySelector('.w-antworten')) { a = w.querySelectorAll('.w-pruefen button'); klick(a[Math.floor(Math.random() * a.length)]); return; }
      if (w.querySelector('.w-angebote') && !w.querySelector('.w-antworten')) { a = w.querySelectorAll('.w-regler button'); klick(a[a.length - 1]); return; }
      if (fensterOffen.fest && !w.querySelector('.w-haupt, .w-antworten button, .w-tafelreihe')) { return; } a = [].slice.call(w.querySelectorAll('.w-haupt, .w-antworten button, .w-tafelreihe')).filter(function (b) { return !b.disabled; }); if (a.length) { klick(a[Math.floor(Math.random() * a.length)]); } else { fensterZu(); } return;
    }
    if (kaempft() && (kampfTakt() || szene)) { return; }
    if (arbeit || ich.t < 1 || (ich.weg && ich.weg.length) || !z) { return; }
    if (R.still > 60 && R.still % 3 === 0 && (o = zielOrt(z.wo))) { raeumen(Math.floor(o[0]), Math.floor(o[2])); if (arbeit) { return; } }
    if (R.still > 260 && R.still % 200 === 0) { menueZeigen(); klick([].slice.call(ui.fenster.querySelectorAll('button')).filter(function (b) { return /stecke fest/.test(b.textContent); })[0]); return; }
    if (/^Stell dein Bett wieder/.test(z.text)) { if (ich.x !== 44 || ich.z !== 60) { geheNach(function (a, b, c) { return a === 44 && c === 60; }, 44, 60, null); if (ich.weg && ich.weg.length) { return; } } for (i = 0; i < 16 && habe('bett'); i++) { hinsetzen(ich.x - 2 + i % 4, ich.y, ich.z - 2 + Math.floor(i / 4), 'bett'); } return; }
    /* Aufgaben, die mehr brauchen als hingehen */
    if (/^Segle zur/.test(z.text)) { if (amBoot()) { bootFragen(); } else { zumBoot(); } return; }
    if (spiel.insel === 1) { s = jetzt(); if (s.plan) { if (planNah()) { planBauen(); } else { hin(z.wo); } return; } if (s.saft && habe('orange') >= 4 && amStand()) { standZeigen(); return; } if (/^Entziffere/.test(z.text)) { geheimZeigen(); return; } if (/^Findet eine/.test(z.text)) { regelZeigen(); return; } if (/^Hilf Tarik/.test(z.text)) { leihenZeigen(leihenFertig); return; }
      if (/^Grab/.test(z.text) && z.wo[0] === schatzOrt()[0]) { geheZu(z.wo[0], GRUND, z.wo[2], 1, function () { abbauen(z.wo[0], GRUND, z.wo[2]); }); return; } if (s.fische) { if (abstand(73, 65) < 3 && angelOrt()) { angelStart(); } else { hin(z.wo); } return; } if (/^Läute/.test(z.text) && D().plaetze && D().plaetze.rosa) { kasseZeigen(); return; }
      if (s.saft && habe('orange') < 4 && orangeNah()) { hin(orangeNah()); return; } if (/neue Orangen wachsen/.test(z.text)) { R.muede = 1; hin(bettWo()); return; } }
    if (spiel.insel === 2 && ziel3(z)) { return; } if (/^Steig in die Rakete|^Flieg /.test(z.text)) { if (amRakete()) { raketeFragen(); } else { zurRakete(); } return; } if (spiel.insel === 3 && ziel4(z)) { return; }
    if (/^Steig in dein Boot/.test(z.text)) { geheNach(function (a, b, c) { return a === 64 && c === 64; }, 64, 64, null); return; }
    if (/^Säge/.test(z.text)) { machRezept('bretter'); return; }
    if (/^Bau dein Haus/.test(z.text) && D().bauart && !D().nachPlan) { zwickFragen(); return; }
    if (/^Bau dein Haus/.test(z.text)) { if (!aufBauplatz(1)) { hin([40, 12, 59]); } else if (planAn()) { if (!habe('bretter')) { if (habe('holz')) { machRezept('bretter'); } else { hin(baumNah()); } } else { planBauen(); } } return; }
    if (/^Besorge drei Knäuel/.test(z.text) && typeof z.wo !== 'string') { hin(z.wo); return; }
    if (spiel.kapitel === 1 && spiel.schritt === 4) { if (habe('bretter') < 4 && habe('holz')) { machRezept('bretter'); return; } if (werkbankNah()) { if (habe('bretter') < 4) { hin(baumNah()); return; } machRezept('bett'); return; } if (habe('werkbank')) { if (ich.x !== 41 || ich.z !== 60) { hin([41, 12, 60]); if (ich.weg && ich.weg.length) { return; } } for (i = 0; i < 9; i++) { if (hinsetzen(ich.x - 1 + i % 3, ich.y, ich.z - 1 + Math.floor(i / 3), 'werkbank')) { break; } } return; } if (habe('bretter') < 4) { hin(baumNah()); return; } machRezept('werkbank'); return; }
    if (/^Stell das Bett/.test(z.text) && habe('bett')) { if (ich.x !== 40 || ich.z !== 57) { geheNach(function (a, b, c) { return a === 40 && c === 57; }, 40, 57, null); return; } if (!(hinsetzen(39, 12, 56, 'bett') || hinsetzen(41, 12, 56, 'bett'))) { for (i = 0; i < 25 && habe('bett'); i++) { hinsetzen(ich.x - 2 + i % 5, ich.y, ich.z - 2 + Math.floor(i / 5), 'bett'); } } return; }
    if (/Spitzhacke$/.test(z.text) && /Verdiene/.test(z.text)) { if (habe('apfel') >= 3 && abstand(leuteFinden('ada').x, leuteFinden('ada').z) < 3) { kaufe('ada', 'apfel', false); return; } if (habe('apfel') >= 12 || (habe('apfel') >= 3 && !apfelbaum())) { ansprechen(leuteFinden('ada')); } else { hin(apfelbaum()); } return; }
    if (/^Kauf dir bei Ben/.test(z.text)) { if (abstand(leuteFinden('ben').x, leuteFinden('ben').z) < 3) { kaufe('ben', 'hacke', true); } else { ansprechen(leuteFinden('ben')); } return; }
    if (/^Spar auf das Segel/.test(z.text) || (/^Kauf zwei Seile/.test(z.text) && habe('muschel') < preis(4))) { verdienen(); return; }
    if (/^Kauf das Segel bei Frau Wolle/.test(z.text) && spiel.kapitel === 6) { if (abstand(leuteFinden('wolle').x, leuteFinden('wolle').z) < 3) { kaufe('wolle', 'segel', true); } else { ansprechen(leuteFinden('wolle')); } return; }
    if (/^Kauf zwei Seile/.test(z.text)) { if (abstand(leuteFinden('tarik').x, leuteFinden('tarik').z) < 3) { kaufe('tarik', 'seil', true); } else { ansprechen(leuteFinden('tarik')); } return; }
    if (/^Besorge 24/.test(z.text) && habe('holz')) { machRezept('bretter'); return; }
    if (/^Mach (drei|vier)/.test(z.text) && habe('palmblatt') >= 2 && habe('stock')) { machRezept('buch'); return; }
    if (typeof z.wo === 'string') { ansprechen(leuteFinden(z.wo)); return; } if (z.wo) { o = z.wo; if (/Höhle$/.test(z.text) && z.bild === 'lupe') { var f = fundListe().filter(function (q) { return (D().funde || []).indexOf(q[0]) < 0; })[0]; if (f) { graben(fundOrt(f)); } return; } if (/Sockel|Funde vor/.test(z.text)) { hin([54, 12, 23]); return; } hin(o); }
  };
  /* Fassung 15 bis 99: angreifen, manchmal ausweichen, essen, wenn es knapp wird */
  function kampfTakt() {
    var g = naechsterGegner(szeneLaeuft() ? 99 : 5), i, r, w; if (!g) { return false; } R.kaempfe = (R.kaempfe || 0) + 1; if (leben() < maxLeben() * 0.4 && bestesEssen()) { schnellEssen(); }
    if (g.holt > 0 && !arbeit && ich.t >= 1 && Math.random() < 0.5) { for (i = 0; i < 8; i++) { r = RICHTUNG[i]; if (Math.max(Math.abs(ich.x + r[0] - g.x), Math.abs(ich.z + r[1] - g.z)) > armlang(g) && nachbar(ich.x, ich.y, ich.z, r[0], r[1]) > 0) { gehe(r[0], r[1]); return true; } } }
    w = Math.max(Math.abs(g.x - ich.x), Math.abs(g.z - ich.z)); if (w > 8) { if (!arbeit && ich.t >= 1 && !(ich.weg && ich.weg.length)) { hin([g.x, g.y, g.z]); } return true; } if (!angriff || gegner.indexOf(angriff.ziel) < 0) { angreifen(g); } return true;
  }
  /* Schildkröteninsel: Fenster, die mehr brauchen als einen Klick auf den ersten Knopf. Ab und zu macht der Roboter absichtlich etwas falsch */
  function regler(w, soll) { var a = w.querySelectorAll('.w-regler button'), n = +w.querySelector('.w-regler strong').textContent; if (n < soll && !a[1].disabled) { return klick(a[1]); } return n > soll ? klick(a[0]) : false; }
  function fenster3(w) {
    var a, i, s, c, t, wer; if (w.querySelector('.w-sorte')) { a = [].slice.call(w.querySelectorAll('.w-haupt')).filter(function (b) { return !b.disabled && !/Beet/.test(b.textContent); }); if (a.length && !w.querySelector('.w-kursreihe') && Math.random() < 0.6) { klick(a[0]); } else { a = w.querySelectorAll('.w-sorte'); klick(a[Math.floor(Math.random() * a.length)]); } return true; } if (spiel.insel !== 2) { return false; }
    if (w.querySelector('.w-sorten')) { a = [].slice.call(w.querySelectorAll('.w-kursreihe button')); if (a.length && Math.random() < 0.1) { klick(a[1]); } a = w.querySelectorAll('.w-sorte'); klick(a[Math.floor(Math.random() * a.length)]); return true; }
    if (w.querySelector('.w-kursreihe')) { a = [].slice.call(w.querySelectorAll('.w-reihe .w-haupt')).filter(function (b) { return !b.disabled; }); i = spiel.kapitel === 13 && spiel.schritt < 3 ? eisFehlt() - habe('perle') : 1 - habe('perle'); if (i > 0 && a.length) { if (!regler(w, i)) { klick(a[0]); } } else { fensterZu(); } return true; }
    if (w.querySelector('.w-kurstafel') && w.querySelector('.w-regler')) { c = nachStufe(KUNDEN)[D().kunde || 0]; s = c.zurueck ? c.hat * c.je : c.hat / c.je * (c.paar || 1); if (R.patzer !== D().kunde) { if (regler(w, s - 1)) { return true; } R.patzer = D().kunde; } else if (regler(w, s)) { return true; } klick(w.querySelector('.w-haupt')); return true; }
    if (w.querySelector('.w-teamwahl')) { t = nachStufe(TEAM); wer = D().team || {}; if (!R.team || R.teamnr !== D().versuche) { R.teamnr = D().versuche; R.team = (D().versuche ? (gross() ? ['wolle', 'noa', 'lin', 'ben'] : ['wolle', 'lin', 'ben']) : Object.keys(t.leute).sort(function () { return Math.random() - 0.5; })); }
      i = t.stationen.findIndex(function (q, k) { return wer[q] !== R.team[k]; }); if (i < 0) { klick([].slice.call(w.querySelectorAll('.w-haupt')).pop()); return true; } a = [].slice.call(w.querySelectorAll('.w-teamkarte')); c = a[Object.keys(t.leute).indexOf(R.team[i])]; if (!c.classList.contains('w-an')) { klick(c); return true; } klick(w.querySelectorAll('.w-tischknopf')[i]); return true; }
    if (w.querySelector('.w-preisuhr') && w.querySelector('.w-antworten')) { a = [].slice.call(w.querySelectorAll('.w-antworten button')); s = D().uhrstand; i = s > 1 ? 0 : s < -1 ? a.length - 1 : Math.floor(a.length / 2); klick(a[Math.random() < 0.2 ? Math.floor(Math.random() * a.length) : i]); return true; }
    return false;
  }
  /* Sternenwelt: Masten verbinden, Fracht laden, hämmern, den Blitz tragen */
  function ziel4(z) {
    var s = jetzt(), n, p, i, j, k, m, g, t, b, w; if (!s) { return false; } if (netzSturm || (fracht && fracht.flug)) { return true; }
    if (s.netzspiel) { n = netz(); p = gross() ? [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 3], [1, 4], [2, 5]] : [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]];
      if (!R.netzfalsch && n.kabel.length > 4) { R.netzfalsch = 1; netzTesten(); return true; } p = p.filter(function (q) { return !n.kabel.some(function (k) { return k[0] === Math.min(q[0], q[1]) && k[1] === Math.max(q[0], q[1]); }); }); if (!p.length) { netzTesten(); return true; } i = n.wahl < 0 ? p[0][0] : null; if (i === null) { m = p.filter(function (q) { return q.indexOf(n.wahl) >= 0; })[0]; i = m ? m[0] === n.wahl ? m[1] : m[0] : n.wahl; } geheZu(MASTEN[i][0], 13, MASTEN[i][1], 1, function () { mastZeigen(MASTEN[i][0], MASTEN[i][1]); }); return true; }
    if (/^Fang Krümel/.test(z.text)) { hin(z.wo); return true; } if (s.wortspiel) { i = woerter().da; if (i >= wortZahl()) { return true; } if (!R.wortfalsch) { R.wortfalsch = 1; i = 3; } p = WORTPLATZ[i]; geheZu(p[0], wortHoehe(i), p[1], 1, function () { wortZeigen(p[0], p[1]); }); return true; }
    if (fracht) { k = fracht.kisten; b = -1; w = 0; for (m = 0; m < 1 << k.length; m++) { g = t = 0; for (i = 0; i < k.length; i++) { if (m & 1 << i) { g += k[i].g; t += k[i].t; } } j = fracht.ziel === 'voll' ? g : t; if (g <= fracht.platz && j > b) { b = j; w = m; } } if (!R.frachtfalsch) { R.frachtfalsch = 1; kisteLegen(k[0]); frachtStarten(); return true; } for (i = 0; i < k.length; i++) { if (k[i].drin && !(w & 1 << i)) { kisteLegen(k[i]); return true; } } for (i = 0; i < k.length; i++) { if (!k[i].drin && w & 1 << i) { kisteTippen(k[i]); return true; } } if (k.some(function (q) { return q.drin && q.weg < 1; })) { return true; } frachtStarten(); return true; }
    if (s.suchspiel) { if (!suche) { return true; } p = ZAHLENPLATZ.slice().sort(function (a, c) { return abstand(a[0], a[1]) - abstand(c[0], c[1]); })[0]; geheZu(p[0], 13, p[1], 1, function () { zahlSuchen(p[0], p[1]); }); return true; }
    if (s.blitzspiel) { if (!blitzlauf || blitzlauf.warte) { return true; } i = blitzlauf.weg[blitzlauf.weg.length - 1]; m = blitzWeg(i); if (Math.random() < 0.12) { m = ROEHREN.filter(function (q) { return q[0] === i || q[1] === i; })[0]; m = m[0] === i ? m[1] : m[0]; } p = KNOTEN[m]; k = ROEHREN.filter(function (q) { return q.indexOf(i) >= 0 && q.indexOf(m) >= 0 && q.indexOf(i) < 2 && q.indexOf(m) < 2; })[0]; ich.weg = roehrenLauf(k, i, m); return true; }
    if (/^Fahr mit der/.test(z.text)) { if (!fahrt) { if (abstand(49, 9) < 3) { pultZeigen(49, 9); } else { hin([49, 14, 9]); } } return true; } return false;
  }
  function roehrenLauf(r, von, nach) { var w = wegSuchen(ich.x, ich.y, ich.z, KNOTEN[nach][1], KNOTEN[nach][2], function (x, y, z) { return x === KNOTEN[nach][1] && z === KNOTEN[nach][2]; }, 9000); return w ? w.weg : null; }
  function ziel3(z) {
    var s = jetzt(), o, i; if (!s) { return false; } if (werkstatt) { return true; }
    if (s.plan) { if (s.planNah()) { planBauen(); } else { hin(z.wo); } return true; }
    if (/^Kauf zwei Eis/.test(z.text)) { if (abstand(leuteFinden('klunker').x, leuteFinden('klunker').z) < 3) { kaufe('klunker', 'eis', true); } else { ansprechen(leuteFinden('klunker')); } return true; }
    if (/^Teil die Arbeit/.test(z.text) && s.knopf()) { teamZeigen(); return true; } if (/Bankchef/.test(z.text) && inBank()) { naechsterKredit(); return true; }
    if (/^Halte die Preise/.test(z.text) && imTurm()) { hebelZeigen(); return true; }
    if (/^Lass deinen Drachen/.test(z.text)) { for (i = 0; i < 9 && !(ich.weg && ich.weg.length); i++) { o = [ich.x + Math.floor(Math.random() * 9) - 4, ich.z + Math.floor(Math.random() * 9) - 4]; geheNach(function (a, b, c) { return a === o[0] && c === o[1]; }, o[0], o[1], null); } return true; }
    if (/^Steig auf Tilda/.test(z.text)) { if (abstand(tilda.x, tilda.z) < 3) { aufsteigen(); } else { ansprechen(tilda); } return true; }
    if (z.wo === 'tilda') { ansprechen(tilda); return true; }
    return false;
  }
  function kaufe(id, d, kaufen) { ladenZeigen(id); var n = 0, b; do { b = [].slice.call(ui.fenster.querySelectorAll('.w-ware .w-knopf')).filter(function (q) { return q.getAttribute('aria-label').indexOf(kaufen ? 'kaufen' : 'verkaufen') >= 0 && !(kaufen && /verkaufen/.test(q.getAttribute('aria-label'))) && new RegExp('(^| )' + '(' + DING[d].n + '|' + DING[d].m + ')').test(q.getAttribute('aria-label')); })[0]; } while (klick(b) && ++n < (kaufen ? 1 : 9)); fensterZu(); }
  function verdienen() { var ada = leuteFinden('ada'), w = leuteFinden('wolle'); if (habe('apfel') >= 12) { if (abstand(ada.x, ada.z) < 3) { kaufe('ada', 'apfel', false); if (habe('apfel') >= 12) { gibWeg('apfel', habe('apfel')); } } else { ansprechen(ada); } return; } if (habe('blume') >= 10) { if (abstand(w.x, w.z) < 3) { kaufe('wolle', 'blume', false); if (habe('blume') >= 10) { gibWeg('blume', habe('blume')); } } else { ansprechen(w); } return; } if (apfelbaum()) { hin(apfelbaum()); return; } if (blumeNah()) { hin(blumeNah()); return; } R.muede = 1; hin(bettOrt() || [44, 12, 60]); }
  R.kampf = kampfTakt;
  R.spiele = function (sek) { var n = Math.round(sek * 30), i; for (i = 0; i < n; i++) { simuliere(1 / 30); if (R.stop && R.stop()) { break; } if (i % 5 === 0) { R.takt(); lichtNachholen(); } } return R.log.splice(0); };
})();`;
const ANTWORTEN = "window.__robot.wahl = function (t, a) { var i = a.map(function (b) { return b.textContent; }); return /Bens Plan/.test(t) && i.indexOf('Nach Bens Plan') >= 0 ? i.indexOf('Nach Bens Plan') : i.indexOf('Zeig mir doch Bens Plan') >= 0 ? i.indexOf('Zeig mir doch Bens Plan') : i.indexOf('Weiter nach Bens Plan') >= 0 ? 0 : /Willst du ablegen/.test(t) ? i.indexOf('Leinen los!') : /trotzdem schlafen/.test(t) ? i.indexOf(window.__robot.muede ? 'Ja, gute Nacht!' : 'Nein, noch nicht') : -1; }";
const AB = +(process.env.AB || 0), KARTEN = [26, 19, 13, 6][AB];
async function durchspielen(stufe, reihe, laden, kinder) {
  const p = await seite(900, 640, { datei: kinder ? KINDERPROBE : PROBE }), wer = ({ k: '6 bis 9', g: '10 bis 14', e: '15 bis 99' })[stufe] + (laden ? ' mit Laden' : '') + (kinder ? ' auf der Kinderseite' : ''), anfang = Date.now(); let alt = '', gleich = 0, schritte = 0, geladen = 0, letzter = '';
  await neuesSpiel(p, stufe, 0, AB); await ev(p, ROBOTER); await ev(p, ANTWORTEN); await ev(p, 'window.__robot.probe = ' + JSON.stringify(reihe));
  /* Merken, welche Schritte an die Reihe kommen: Keiner darf übersprungen werden */
  await ev(p, '(function(){var a=losgehen;window.__ge={};__ge[spiel.kapitel+"."+spiel.schritt]=1;losgehen=function(){__ge[spiel.kapitel+"."+spiel.schritt]=1;return a.apply(null,arguments)}})()');
  for (let i = 0; i < 900; i++) {
    const log = await p.evaluate(() => window.__robot.spiele(6)); schritte += log.length; if (process.env.LAUT) { log.forEach((z) => console.log('    ' + stufe + ' ' + z)); }
    const s = await ev(p, 'spiel.kapitel+"."+spiel.schritt+"|"+JSON.stringify(zielJetzt()&&zielJetzt().stand)+"|"+Object.keys(tasche).map(function(k){return k+habe(k)}).join()'), kurz = s.split('|')[0];
    if (/undefined|NaN|\[object/.test(await p.evaluate(() => document.getElementById('welt').innerText))) { melde(wer + ': kaputter Text bei ' + kurz); }
    const ohne = await p.evaluate(() => window.__robot.ohneBild); if (ohne) { melde(wer + ': ' + ohne + ' spricht ohne Bild'); }
    if (s === alt) { if (++gleich > 25) { melde(wer + ' hängt bei Schritt ' + s + ' ' + await ev(p, 'JSON.stringify({ich:[ich.x,ich.y,ich.z],rede:ui.rede.textContent.slice(0,120),fenster:ui.fenster.textContent.slice(0,120),wo:zielJetzt()&&zielJetzt().wo})')); break; } } else { gleich = 0; alt = s; }
    if (laden && kurz !== letzter && !(await ev(p, 'schlaeft||!!arbeit||!!redeOffen||!!fensterOffen'))) { /* speichern, zum Anfang, laden: Ist alles noch da? */
      letzter = kurz; const vor = await ev(p, 'speichern();JSON.stringify([spiel.kapitel,spiel.schritt,spiel.tag,Math.round(spiel.uhr*10),tasche,geld.kassen,jetzt()&&jetzt().blitzspiel?[D().blitz]:[ich.x,ich.y,ich.z],aussehen.haar,Object.keys(geaendert).length])'); await ev(p, 'zumAnfang()'); await p.click('text=/^Weiterspielen/'); const nach = await ev(p, 'JSON.stringify([spiel.kapitel,spiel.schritt,spiel.tag,Math.round(spiel.uhr*10),tasche,geld.kassen,jetzt()&&jetzt().blitzspiel?[D().blitz]:[ich.x,ich.y,ich.z],aussehen.haar,Object.keys(geaendert).length])'); if (vor !== nach && !(await ev(p, 'spiel.kapitel===6&&spiel.schritt>4'))) { melde(wer + ': Nach dem Laden ist etwas anders bei ' + kurz + '\n    ' + vor + '\n    ' + nach); } geladen++;
    }
    if (await ev(p, '!!D().urkunde4')) { break; }
    if (fehler.length > 8) { break; }
  }
  const da = await ev(p, 'JSON.stringify([!!D().urkunde4,spiel.gelernt.length,(zeit/60).toFixed(0),spiel.tag,spiel.tausche,LERNKARTEN.map(function(l,i){return spiel.gelernt.indexOf(i)<0?l.titel:""}).filter(String).slice(-3).join(", ")])').then(JSON.parse), soll = KARTEN; if (!da[0] || da[1] !== soll) { melde(wer + ': Ende nicht erreicht, ' + da[1] + ' von ' + soll + ' Lernkarten, es fehlt ' + da[5]); }
  const nie = await ev(p, 'KAPITEL.map(function(c,k){return k<' + [0, 7, 13, 20][AB] + '?"":c.schritte.map(function(s,i){return __ge[k+"."+i]?"":(k+1)+"."+i}).filter(String).join(" ")}).filter(String).join(" ")'); if (da[0] && nie) { melde(wer + ': Übersprungene Schritte: ' + nie); }
  console.log(`geschichte ${wer}: ${KARTEN} Kapitel in ${da[2]} Spielminuten, ${da[3]} Tage, ${da[4]}-mal getauscht${laden ? ', ' + geladen + '-mal gespeichert und geladen' : ''} (${Math.round((Date.now() - anfang) / 1000)} s)`); await zu(p);
}
const mische = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const nur = (l) => l.filter((s) => !process.env.STUFE || process.env.STUFE.indexOf(s) >= 0);
async function geschichte() { await Promise.all(nur(['k', 'g', 'e']).map((s) => durchspielen(s, (s === 'k' ? [] : mische(['palmblatt', 'apfel', 'brocken'])).concat('muschel')))); }
async function speichern() { await Promise.all([fremdeInsel()].concat(nur(['k', 'g', 'e']).map((s) => durchspielen(s, mische(['palmblatt', 'apfel', 'brocken']).slice(0, s === 'k' ? 3 : 1).concat('muschel'), true)))); }
/* Mitten in der Geschichte zu Besuch auf einer anderen Insel, speichern und laden: Zeigt das Ziel den Weg zurück? */
async function fremdeInsel() {
  const p = await seite(800, 600); let n = 0; for (const [kap, daheim] of [[2, 0], [8, 1], [15, 2], [19, 2], [22, 3]]) { for (const ort of [0, 1, 2, 3]) { if (ort === daheim) { continue; } n++;
    await ev(p, `startInsel=${daheim};spielNeu(0);spiel.stufe='g';if(${daheim}){aufInsel(${daheim})}spiel.kapitel=${kap};spiel.schritt=0;D().rakete=${kap > 19 ? 1 : 0};D().boot=1;platzNr=1;startAn=false;losSpielen(false);redeZu();fensterZu(true);inselWechseln(${ort});speichern();zumAnfang()`); await p.click('text=/^Weiterspielen/');
    const z = await ev(p, 'JSON.stringify([spiel.insel,(zielJetzt()||{}).text,(zielJetzt()||{}).wo])').then(JSON.parse); if (z[0] !== ort || !/Insel|insel|Sterne/.test(z[1] || '') || !z[2]) { melde('Kapitel ' + (kap + 1) + ', geladen auf Insel ' + (ort + 1) + ': kein Weg zurück ' + JSON.stringify(z)); }
  } } console.log('speichern: ' + n + '-mal auf einer fremden Insel geladen'); await zu(p);
}

/* ---------- kampf ---------- */
async function kampf() {
  let n = 0; const soll = (gut, t) => { n++; if (!gut) { melde('Kampf: ' + t); } };
  const spielE = `window.__e = function (insel, frei, stufe) { stufe = stufe || 'e'; spiel.stufe = stufe; startInsel = insel; spielNeu(0); spiel.stufe = stufe; spiel.frei = frei; if (insel) { aufInsel(insel); } losSpielen(true); fensterZu(true); while (redeOffen) { redeOffen.antworten[0][1](); } fensterZu(true); gegnerWeg(); ui.meldungen.innerHTML = ''; }; window.__t = function (s) { for (var i = 0; i < s * 30; i++) { simuliere(1 / 30); if (i % 6 === 0) { lichtNachholen(); } } };`;
  await Promise.all([
    /* Bei 6 bis 14 gibt es nachts und in der Höhle keine Gegner und nirgends eine Waffe */
    (async () => { const p = await seite(700, 500); await ev(p, spielE); for (const s of ['k', 'g']) { for (const i of [0, 1, 2, 3]) { const r = JSON.parse(await ev(p, `__e(${i}, 2, '${s}'); spiel.uhr = 21; __t(60); JSON.stringify([gegner.length, ui.leben.style.display, extraRezepte().filter(function (q) { return DING[q[0]].waffe || DING[q[0]].schutz || q[0] === 'suppe'; }).length, Object.keys(LADEN).filter(function (w) { ladenZeigen(w); var t = /schwert|Schleuder|suppe/.test(ui.fenster.textContent); fensterZu(true); return t; }).length])`)); soll(!r[0] && r[1] === 'none' && !r[2] && !r[3], 'In der Fassung ' + s + ' taucht auf Insel ' + (i + 1) + ' etwas vom Kämpfen auf: ' + r); } } await zu(p); })(),
    /* Nachts kommen Gegner, aber nicht ins Licht und nicht durch die Tür. Ausgeschaltet kommt keiner */
    (async () => {
      const p = await seite(700, 500); await ev(p, spielE); soll(await ev(p, `__e(0, 2); hinstellen(ich, 40, 48); spiel.uhr = 21; spiel.uhrSteht = true; var m = 0; for (var q = 0; q < 40; q++) { __t(1); D().hp = 20; m = Math.max(m, gegner.length); } m`) > 1, 'Nachts kommen keine Gegner');
      soll(await ev(p, `__e(0, 2); hinstellen(ich, 40, 48); spiel.uhr = 12; spiel.uhrSteht = true; __t(30); gegner.length`) === 0, 'Am Tag kommen Gegner');
      soll(await ev(p, `__e(0, 2); spiel.uhr = 21; spiel.uhrSteht = true; hinstellen(ich, 50, 41); [[48, 39], [52, 39], [48, 43], [52, 43]].forEach(function (l) { setze(l[0], 12, l[1], B.laterne); }); lichtNachholen(); var nah = 0; for (var q = 0; q < 80; q++) { __t(0.5); D().hp = 20; gegner.forEach(function (g) { if (g.art === 'nebling' && lampen[platz(g.x, g.y, g.z)] > 11) { nah++; } }); } nah`) < 12, 'Neblinge fürchten kein Licht');
      soll(await ev(p, `__e(0, 2); D().friedlich = 1; spiel.uhr = 21; spiel.uhrSteht = true; hinstellen(ich, 40, 48); __t(40); gegner.length`) === 0, 'Ausgeschaltet kommen trotzdem Gegner');
      soll(await ev(p, `__e(0, 1); spiel.uhr = 21; __t(30); gegner.length`) === 0, 'Wer nur bauen will, wird angegriffen');
      /* Milas Haus hat eine Tür: Drinnen ist man sicher */
      const haus = await ev(p, `__e(0, 2); spiel.uhr = 21; spiel.uhrSteht = true; hinstellen(ich, NACHTPLATZ.ada[0], NACHTPLATZ.ada[1], NACHTPLATZ.ada[2]); D().hp = 20; gegnerUm('nebling', 50, 40, 3, 4); __t(50); JSON.stringify([D().hp, gegner.some(function (g) { return abstand(g.x, g.z) < 3 && himmel[platz(g.x, g.y, g.z)] < 8; })])`).then(JSON.parse); soll(haus[0] >= 20 && !haus[1], 'Gegner kommen durch die Tür: ' + haus);
      /* Ohnmacht: etwas Geld liegt im Beutel, der Rest in der Truhe ist sicher */
      const ohn = await ev(p, `__e(0, 2); geld.art = 'muschel'; nimmAuf('muschel', 100 - habe('muschel')); hinstellen(ich, 40, 48); truhen[1] = { muschel: 50 }; D().hp = 1; verletzt(9, null); __t(6); JSON.stringify([habe('muschel'), D().verloren && D().verloren.zahl, hol(40, ich.y, 48), D().hp > 5, spiel.tag, truhen[1].muschel, spielSteht()])`).then(JSON.parse); soll(ohn[0] === 70 && ohn[1] === 30 && ohn[3] && ohn[4] === 2 && ohn[5] === 50 && !ohn[6], 'Ohnmacht: ' + ohn);
      soll(await ev(p, `(function () { var v = D().verloren.ort; hinstellen(ich, v[0] + 2, v[2]); __t(1); if (hol(v[0], v[1], v[2]) !== B.geldbeutel) { return 'kein Beutel'; } geheZu(v[0], v[1], v[2], 1, function () { aufheben(v[0], v[1], v[2]); }); __t(3); return habe('muschel') + ' ' + !!D().verloren; })()`) === '100 false', 'Der verlorene Beutel lässt sich nicht holen');
      soll(await ev(p, `__e(0, 2); D().hp = 5; nimmAuf('brot', 1); schnellEssen(); D().hp`) === 12, 'Essen heilt nicht richtig');
      await zu(p);
    })(),
    /* Jede Szene: aufstellen, gewinnen, danach geht die Geschichte weiter. Und nach drei Niederlagen ist es leichter */
    (async () => {
      const p = await seite(700, 500); await ev(p, spielE); await ev(p, ROBOTER); const l = await ev(p, 'Object.keys(KAMPF)');
      for (const key of l) {
        const [k, s] = key.split('.').map(Number), insel = k < 8 ? 0 : k < 14 ? 1 : k < 21 ? 2 : 3, ort = { '2.5': [44, 60], '3.3': [44, 44], '4.1': [46, 17], '4.2': [48, 28], '5.1': [44, 50], '6.7': [50, 44], '7.2': [40, 47], '8.3': [30, 58], '9.2': [52, 24], '10.3': [75, 43], '11.2': [57, 45], '12.6': [63, 43], '13.2': [61, 58], '14.4': [54, 52], '16.4': [36, 42], '17.2': [24, 53], '18.5': [56, 48], '19.1': [42, 26], '20.2': [30, 44], '21.1': [48, 42], '22.4': [13, 27], '23.1': [23, 58], '24.1': [77, 20], '25.2': [88, 56], '26.4': [50, 14] }[key];
        const r = await ev(p, `(function () { __e(${insel}, 0); spiel.kapitel = ${k - 1}; spiel.schritt = ${s}; D().szenen = {}; D().probe = {}; D().xp = 390; nimmAuf('kristallschwert', 1); nimmAuf('panzer', 1); nimmAuf('brot', 6); ${ort ? 'hinstellen(ich, ' + ort + '); hinstellen(zwick, ich.x + 1, ich.z);' : ''} var a = 0, t = 0; szene = null; wecker = []; szeneLos(KAMPF['${key}'], false); while (redeOffen) { redeOffen.antworten[0][1](); } a = gegner.length; while (t < 240 && szene) { t++; __robot.still = 0; for (var i = 0; i < 30; i++) { simuliere(1 / 30); if (i % 5 === 0) { if (redeOffen) { redeOffen.antworten[0][1](); } else if (!schlaeft && !fensterOffen) { __robot.kampf(); } } } } return JSON.stringify([a, t, !szene, D().nachsicht || 0, spielSteht()]); })()`).then(JSON.parse);
        soll(r[0] > 0 && r[2], 'Szene ' + key + ' geht nicht zu Ende: ' + r); if (process.env.LAUT) { console.log('    Szene ' + key + ': ' + r[0] + ' Gegner, ' + r[1] + ' Sekunden, noch ' + r[3] + ' Punkte Nachsicht'); }
      }
      await zu(p);
    })()
  ]);
  console.log(`kampf: ${n} Prüfungen`);
}

/* ---------- kinderseite: die Fassung ohne Kämpfe ---------- */
const KAMPFWORT = /kämpf|gegner|waffe|schwert|schleuder|rüstung|endboss|15 bis 99/i;
async function kinderseite() {
  let n = 0; const soll = (gut, t) => { n++; if (!gut) { melde('Kinderseite: ' + t); } }, sauber = async (p, wo) => { const t = await p.evaluate(() => document.getElementById('welt').innerText), f = t.match(KAMPFWORT); soll(!f, wo + ' spricht vom Kämpfen: ' + (f && t.slice(Math.max(0, f.index - 40), f.index + 40).replace(/\s+/g, ' '))); };
  /* Die Dateien, die wirklich hochgeladen werden: Welche Altersstufen bieten sie an? */
  await Promise.all([['kinderseite', 2, 0], ['bitucation', 3, 1]].map(async ([name, knoepfe, kampf]) => {
    const p = await seite(900, 640, { datei: pfad.join(__dirname, 'fertig', name, 'index.html') });
    for (const weg of ['Neues Abenteuer', 'Freies Spiel']) { await p.reload(); await p.click('text=' + weg); if (weg === 'Freies Spiel') { await p.click('.w-frei-2'); } const t = await p.locator('.w-startkasten').innerText(); soll(await p.locator('.w-alterknopf').count() === knoepfe && KAMPFWORT.test(t) === !!kampf, name + ', ' + weg + ': falsche Altersstufen ' + t.replace(/\s+/g, ' ')); }
    soll(await p.evaluate(() => typeof window.__welt) === 'undefined', name + ' ist versehentlich eine Prüffassung'); await zu(p);
  }));
  await Promise.all([
    (async () => {
      const p = await seite(900, 640, { datei: KINDERPROBE }); await p.click('text=Für Erwachsene'); const t = await p.locator('.w-fenster').innerText(); soll(/Es gibt zwei Fassungen/.test(t) && /Kämpfe kommen nicht vor/.test(t) && !/15 bis 99|Comicfiguren/.test(t), 'Die Auskunft für Erwachsene passt nicht'); await p.keyboard.press('Escape');
      /* Jede Welt, beide Altersstufen, eine ganze Nacht: kein Gegner, kein Leben, kein Wort davon */
      for (const s of ['k', 'g']) { for (const i of [0, 1, 2, 3]) { const r = await ev(p, `(function () { spiel.stufe = '${s}'; startInsel = ${i}; spielNeu(0); spiel.stufe = '${s}'; if (${i}) { aufInsel(${i}); } platzNr = 1; losSpielen(true); redeZu(); fensterZu(true); spiel.uhr = 20; spiel.uhrSteht = true; for (var q = 0; q < 1200; q++) { simuliere(1 / 30); if (q % 6 === 0) { lichtNachholen(); } if (redeOffen) { redeZu(); } } zeige(1 / 30); return JSON.stringify([gegner.length, ui.leben.style.display, kaempft()]); })()`).then(JSON.parse); soll(!r[0] && r[1] === 'none' && !r[2], 'Fassung ' + s + ', Welt ' + (i + 1) + ': ' + r); await sauber(p, 'Welt ' + (i + 1)); } }
      for (const [wo, tun] of [['Menü', 'menueZeigen()'], ['Hilfe', 'hilfeZeigen()'], ['Rucksack', "rucksackZeigen('rucksack')"], ['Werkstatt', "nimmAuf('kristall',9);nimmAuf('glitzer',4);nimmAuf('bretter',9);nimmAuf('stein',9);rucksackZeigen('werkstatt')"], ['Notizen', "spiel.gelernt=LERNKARTEN.map(function(l,i){return i});rucksackZeigen('notizen')"], ['Album', "rucksackZeigen('album')"]]) { await ev(p, 'fensterZu(true);' + tun); await sauber(p, wo); } await ev(p, 'fensterZu(true)');
      for (const i of [0, 1, 2, 3]) { await ev(p, `inselWechseln(${i})`); for (const w of await ev(p, 'Object.keys(LADEN)')) { await ev(p, `fensterZu(true);ladenZeigen('${w}')`); await sauber(p, 'Laden von ' + w + ' in Welt ' + (i + 1)); } } await ev(p, 'fensterZu(true)');
      /* Wer hier einen Spielstand der Fassung ab 15 lädt, spielt ihn ohne Kämpfe weiter */
      const alt = await ev(p, `(function () { spiel.stufe = 'e'; startInsel = 0; spielNeu(0); spiel.stufe = 'e'; spiel.frei = 0; platzNr = 1; losSpielen(true); redeZu(); fensterZu(true); spiel.kapitel = 2; spiel.schritt = 3; D().szenen = {}; spiel.uhr = 21; spiel.uhrSteht = true; speichern(); zumAnfang(); return 1; })()`); await p.click('text=/^Weiterspielen/'); soll(alt && await ev(p, '(function(){for(var i=0;i<1200;i++){simuliere(1/30)}return spiel.stufe==="e"&&!gegner.length&&!szene&&!szeneOffen()})()'), 'Ein Spielstand ab 15 bringt Kämpfe mit'); await zu(p);
    })(),
    durchspielen('k', ['muschel'], false, true), durchspielen('g', mische(['palmblatt', 'apfel', 'brocken']).slice(0, 1).concat('muschel'), false, true)
  ]);
  console.log(`kinderseite: ${n} Prüfungen${fehler.some((f) => /^Kinderseite/.test(f)) ? '' : ', nirgends ein Kampf'}`);
}

/* ---------- affe ---------- */
const AFFE = `window.__affe = function (sek) {
  var n = Math.round(sek * 30), i, r, k, b, x = function (m) { return Math.floor(Math.random() * m); };
  for (i = 0; i < n; i++) {
    simuliere(1 / 30); if (i % 3 === 0) { lichtNachholen(); } if (i % 6 || schlaeft) { continue; } kameraTick(1); kameraRechnen(); r = Math.random();
    b = [].slice.call(document.querySelectorAll('.w-rede button, .w-fensterplatz button')).filter(function (q) { return !q.disabled && q.getClientRects().length && !/Zum Anfang|Löschen/.test(q.textContent); });
    if (b.length) { b[x(b.length)].click(); continue; } if (redeOffen || fensterOffen) { throw new Error('Fenster ohne Knopf: ' + (ui.rede.textContent || ui.fenster.textContent).slice(0, 90)); }
    if (karteAn) { karteUm(); continue; }
    if (r < 0.5) { tippen(x(bild.clientWidth), x(bild.clientHeight)); } else if (r < 0.62) { vorneTun(); } else if (r < 0.74) { vorneWeg(); } else if (r < 0.82) { k = leiste.filter(function (q) { return habe(q); }); waehle(Math.random() < 0.3 ? null : k[x(k.length)] || null); }
    else if (r < 0.9) { laufRichtung = [x(3) - 1, x(3) - 1]; if (!laufRichtung[0] && !laufRichtung[1]) { laufRichtung = null; } } else if (r < 0.93) { laufRichtung = null; } else if (r < 0.96) { rucksackZeigen(['rucksack', 'werkstatt', 'notizen', 'album'][x(4)]); } else if (r < 0.965) { kameraDrehen(1); } else if (r < 0.97) { menueZeigen(); } else if (r < 0.98) { ansprechen(leute[x(leute.length)]); }
    if (!(ich.px > 0 && ich.px < W && ich.pz > 0 && ich.pz < T && ich.y > 0 && ich.y < H) || isNaN(gewicht()) || isNaN(geldmenge()) || geldmenge() < 0) { throw new Error('Unmöglicher Zustand: ' + [ich.px, ich.y, ich.pz, gewicht(), geldmenge()]); }
  }
  laufRichtung = null; waehle(null); kamera.zielDreh = 0; if (karteAn) { karteUm(); } return 1;
};`;
/* Je Altersstufe ein Affe auf jeder Insel. Jeder spielt seine Insel bis zum Fest am Ende */
async function affe() {
  /* Einen Fehler wiederholen: SAAT=4711 NUR=k3 node pruefen_welt.js affe */
  await Promise.all([['k', 0], ['g', 0], ['k', 1], ['g', 1], ['k', 2], ['g', 2], ['k', 3], ['g', 3], ['e', 1], ['e', 3]].filter(([s, i]) => !process.env.NUR || process.env.NUR === s + (i + 1)).map(async ([stufe, ab]) => { const ENDE = '!!D().' + ['urkunde', 'urkunde2', 'urkunde3', 'urkunde4'][ab];
    const saat = +(process.env.SAAT || 0) || 1 + Math.floor(Math.random() * 1e6), p = await seite(900, 640, { saat }), wer = 'Affe ' + saat + ' (' + ({ k: '6 bis 9', g: '10 bis 14', e: '15 bis 99' })[stufe] + ', Insel ' + (ab + 1) + ')'; let alt = '', gleich = 0, tobt = 0, letztes = -1; const logs = []; await neuesSpiel(p, stufe, 0, ab); await ev(p, ROBOTER); await ev(p, ANTWORTEN); await ev(p, AFFE); await ev(p, "window.__robot.probe=['apfel','brocken','palmblatt','muschel']");
    for (let i = 0; i < 900; i++) {
      const k = await ev(p, 'spiel.kapitel*20+spiel.schritt'); if (k !== letztes && !(await ev(p, '!!D().abfahrt||!!verkauf||schlaeft'))) { letztes = k; try { await p.evaluate((s) => window.__affe(s), 25); } catch (e) { melde(wer + ' bei Schritt ' + k + ': ' + String(e.message).split('\n')[0]); break; } tobt++; await ev(p, 'if(redeOffen&&redeOffen.antworten.length===1){}'); }
      try { (await p.evaluate(() => window.__robot.spiele(6))).forEach((z) => logs.push(z)); } catch (e) { melde(wer + ' danach bei Schritt ' + k + ', ' + await ev(p, 'spiel.kapitel+1+"."+spiel.schritt+" "+JSON.stringify(zielJetzt())') + ': ' + String(e.stack || e).split('\n').slice(0, 3).join(' ')); break; } const s = await ev(p, 'spiel.kapitel+"."+spiel.schritt+"|"+Object.keys(tasche).map(function(k){return k+habe(k)}).join()+"|"+geld.verlauf.length');
      if (s === alt) { if (++gleich > 40) { melde(wer + ': Nach dem Toben geht es nicht weiter bei ' + s + ' ' + await ev(p, 'JSON.stringify({ich:[ich.x,ich.y,ich.z],ziel:zielJetzt()&&zielJetzt().text,wo:zielJetzt()&&zielJetzt().wo,rede:ui.rede.textContent.slice(0,90),fenster:ui.fenster.textContent.slice(0,90)})')); break; } } else { gleich = 0; alt = s; } if (await ev(p, ENDE)) { break; }
    }
    const e = await ev(p, 'JSON.stringify([' + ENDE + ',(zeit/60).toFixed(0),spiel.gesetzt,Object.keys(geaendert).length])').then(JSON.parse); if (!e[0] && !fehler.some((f) => f.indexOf('Affe ' + saat) >= 0)) { melde(wer + ' wird nicht fertig. Zuletzt:\n    ' + logs.slice(-8).join('\n    ')); } console.log(`affe ${wer}: ${tobt}-mal getobt, ${e[0] ? 'Geschichte trotzdem geschafft' : 'Geschichte NICHT geschafft'}, ${e[1]} Spielminuten, ${e[3]} Blöcke verändert`); await zu(p);
  }));
}

/* ---------- kind: tippt nur auf das, was zu sehen ist ----------
   Anders als der Roboter kennt dieses Kind keine Lösungen. Es tippt auf die Nadel, den Pfeil, den Kasten mit dem Ziel, den großen Knopf und in Fenster.
   Bleibt es hängen, fehlt an dieser Stelle ein Hinweis. */
const KIND = `(function () {
  function dreh(s, bis) { for (var i = 0; i < s * 30; i++) { simuliere(1 / 30); if (i % 5 === 0) { lichtNachholen(); } if (bis && bis()) { return; } } }
  function ruht() { return redeOffen || fensterOffen || (!arbeit && ich.t >= 1 && !(ich.weg && ich.weg.length) && !vorhaben); }
  function knopfMit(css, test) { return [].slice.call(ui.fenster.querySelectorAll(css)).filter(function (e) { return !e.disabled && test(e.getAttribute('aria-label') || ''); })[0]; }
  window.__kind = function () {
    var z = zielJetzt(), d = z && DING[z.bild], o, s, v, x, y, r, b = bild.clientWidth, h = bild.clientHeight, w = fensterOffen && fensterOffen.e;
    if (w && w.querySelector('[aria-label$=" herstellen"]')) { v = d ? knopfMit('[aria-label$=" herstellen"]', function (t) { return t.indexOf(d.m) >= 0 || t.indexOf(d.n) >= 0; }) : null; if (v) { v.click(); } else { fensterZu(); } dreh(0.2); return 'Werkstatt'; }
    if (w && w.querySelector('.w-ware')) { v = (d && knopfMit('.w-ware .w-knopf', function (t) { return t.indexOf(d.n + ' kaufen') >= 0; })) || knopfMit('.w-ware .w-knopf', function (t) { return t.indexOf('verkaufen') >= 0; }); if (v && Math.random() < 0.9) { v.click(); } else { fensterZu(); } dreh(0.3); return 'Laden'; }
    if (redeOffen || w || schlaeft || werkstatt || verkauf || angel) { window.__robot.takt(); dreh(0.3); return 'Fenster'; }
    if (arbeit || ich.t < 1 || (ich.weg && ich.weg.length)) { dreh(0.4); return ''; }
    kameraTick(1); kameraRechnen(); lochTick(1); schilderTick(0.01); v = vorneWas();
    if (v && (v.text !== 'Bauen' || gewaehlt) && Math.random() < (v.text === 'Reden' ? 0.3 : 0.55)) { vorneTun(); dreh(0.5); return 'Knopf ' + v.text; }
    o = z && z.wo ? zielOrt(z.wo) : null;
    if (!o && z && Math.random() < 0.4) { ui.ziel.click(); dreh(0.3); return 'Zielkasten'; } if (!o) { tippen(b * (0.2 + Math.random() * 0.6), h * (0.3 + Math.random() * 0.4)); dreh(1.5); return 'irgendwohin'; }
    s = aufSchirm(o[0], o[1], o[2]);
    if (!pfeilOrt && s[0] > 25 && s[0] < b - 25 && s[1] > 60 && s[1] < h - 80) { tippen(s[0] + (Math.random() - 0.5) * 30, s[1] - (Math.random() < 0.7 ? 26 : -8) + (Math.random() - 0.5) * 20); dreh(6, ruht); return 'Nadel'; }
    if (pfeilOrt && Math.random() < 0.5) { tippen(pfeilOrt[0] + (Math.random() - 0.5) * 30, pfeilOrt[1] + (Math.random() - 0.5) * 30); dreh(9, ruht); return 'Pfeil getippt'; }
    x = s[0] - b / 2; y = s[1] - h / 2; r = Math.min((b / 2 - 60) / Math.max(1, Math.abs(x)), (h / 2 - 130) / Math.max(1, Math.abs(y)), 1) * (0.5 + Math.random() * 0.5); tippen(b / 2 + x * r + (Math.random() - 0.5) * 60, h / 2 + y * r + (Math.random() - 0.5) * 60); dreh(5, ruht); return 'Pfeil';
  };
})()`;
async function kind() { /* einzeln: NUR=k4 node pruefen_welt.js kind */
  await Promise.all([['k', 0], ['g', 0], ['k', 1], ['g', 1], ['k', 2], ['g', 2], ['k', 3], ['g', 3], ['e', 0], ['e', 1], ['e', 2], ['e', 3]].filter(([s, i]) => !process.env.NUR || process.env.NUR === s + (i + 1)).map(async ([stufe, ab]) => {
    const handy = Math.random() < 0.5, p = await seite(handy ? 390 : 1000, handy ? 844 : 700), wer = `Kind (${({ k: '6 bis 9', g: '10 bis 14', e: '15 bis 99' })[stufe]}, Insel ${ab + 1}, ${handy ? 'Handy' : 'Tablet'})`, ende = '!!D().' + ['urkunde', 'urkunde2', 'urkunde3', 'urkunde4'][ab]; await neuesSpiel(p, stufe, 0, ab); await ev(p, ROBOTER); await ev(p, ANTWORTEN); await ev(p, KIND);
    let n = 0, letzter = '', seit = 0, fertig = false; const was = {};
    while (!fertig && seit < 900) {
      JSON.parse(await ev(p, '(function(){var l=[],i;for(i=0;i<8;i++){l.push([spiel.kapitel+1+"."+spiel.schritt,__kind()])}return JSON.stringify(l)})()')).forEach(([k, w]) => { n++; if (k !== letzter) { letzter = k; seit = 0; Object.keys(was).forEach((q) => delete was[q]); } seit++; if (w) { was[w] = (was[w] || 0) + 1; } }); fertig = await ev(p, ende);
    }
    if (!fertig) { melde(`${wer} kommt nicht weiter bei ${letzter}: ${await ev(p, 'JSON.stringify([[ich.x,ich.y,ich.z],zielJetzt()])')} ${JSON.stringify(was)}`); } console.log(`kind: ${wer} ${fertig ? 'schafft die Insel mit ' + n + '-mal Tippen und Warten' : 'hängt'}, ${await ev(p, '(zeit/60).toFixed(0)')} Spielminuten`); await zu(p);
  }));
}

/* ---------- daten ---------- */
async function daten() {
  const p = await seite(800, 600), r = await ev(p, `(function () {
    var m = [], k, i, n = 0, alles;
    function bild(d, wo) { var x = DING[d]; if (x && x.block && !x.bild) { if (B[x.block] === undefined) { m.push('Block fehlt: ' + x.block); } return; } if (!BILD[x && x.bild ? x.bild : d]) { m.push('Bild fehlt: ' + d + ' (' + wo + ')'); } }
    for (k in DING) { n++; bild(k, 'Ding'); if (!DING[k].n || !DING[k].m || !/^(der|die|das)$/.test(DING[k].der)) { m.push('Name unvollständig: ' + k); } if (DING[k].block) { wuerfelBild(B[DING[k].block]); } }
    REZEPT.forEach(function (r) { if (!DING[r[0]]) { m.push('Rezept für Unbekanntes: ' + r[0]); } for (k in r[2]) { if (k !== 'wolle' && !DING[k]) { m.push('Zutat unbekannt: ' + k); } } });
    BLOCK.forEach(function (b) { if (b.gibt && !DING[b.gibt[0]]) { m.push('Block gibt Unbekanntes: ' + b.id); } if (b.nimm && !DING[b.nimm[0]] && ['flasche', 'spur', 'geldbeutel'].indexOf(b.nimm[0]) < 0) { m.push('Fundsache unbekannt: ' + b.id); } if (b.ernte && !DING[b.ernte]) { m.push('Ernte unbekannt: ' + b.id); } });
    INSELN.forEach(function (I) { for (k in I.laden) { I.laden[k].verkauft.concat(I.laden[k].kauft).forEach(function (w) { if (!DING[w[0]]) { m.push('Ware unbekannt: ' + w[0]); } }); if (I.leute.indexOf(k) < 0) { m.push('Laden ohne Besitzer: ' + k); } } I.leute.forEach(function (l) { if (!I.tag[l] || !I.nacht[l] || !I.laden[l] || !LEUTE[l]) { m.push(I.name + ': unvollständig ' + l); } }); });
    /* Niemand darf durch Hin- und Herverkaufen reich werden */
    var ALLE = {}, PERLE = 2; /* so viele Muscheln ist eine Perle an gewöhnlichen Tagen wert */
    function muscheln(I, l) { return l.map(function (w) { return [w[0], w[1], w[2] * (I.geld === 'perle' ? PERLE : 1)]; }); }
    INSELN.forEach(function (I, n) { for (k in I.laden) { ALLE[k + ' auf Insel ' + (n + 1)] = { kauft: muscheln(I, I.laden[k].kauft), verkauft: muscheln(I, I.laden[k].verkauft) }; } }); for (k in ALLE) { ALLE[k].kauft.forEach(function (w) { for (i in ALLE) { ALLE[i].verkauft.forEach(function (v) { if (v[0] === w[0] && w[2] / w[1] > v[2] / v[1]) { m.push('Geldmaschine: ' + v[0] + ' bei ' + i + ' kaufen und bei ' + k + ' verkaufen'); } }); } }); }
    BITTEN.forEach(function (l, n) { l.forEach(function (b) { if (!DING[b[1]] || INSELN[n].leute.indexOf(b[0]) < 0) { m.push('Bitte passt nicht: ' + b.join()); } for (i in ALLE) { ALLE[i].verkauft.forEach(function (v) { if (v[0] === b[1] && v[2] / v[1] * b[2] < b[3] * (INSELN[n].geld === 'perle' ? PERLE : 1) - 3) { m.push('Bitte zu großzügig: ' + b.join()); } }); } }); });
    ['k', 'g'].forEach(function (s) { var T = TAUSCH[s], id = 'ben', z = 0, j; while (id && z++ < 9) { var w = T[id].will[0]; if (w === 'apfel') { break; } id = null; for (j in T) { if (T[j].gibt[0] === w) { id = j; } } } if (!id) { m.push('Tauschkette ' + s + ' hat eine Lücke'); } if (s === 'k' && z !== 4 || s === 'g' && z !== 6) { m.push('Tauschkette ' + s + ' hat ' + z + ' Glieder'); } });
    KAPITEL.forEach(function (c, a) { c.schritte.forEach(function (s, b) { if (s.bild && typeof s.bild === 'string' && !LEUTE[s.bild] && !BILD[s.bild] && !DING[s.bild]) { m.push('Bild zum Ziel fehlt: ' + s.bild); } if (typeof s.wo === 'string' && s.wo !== 'tilda' && !LEUTE[s.wo]) { m.push('Ziel zeigt auf niemanden: ' + s.wo); } }); });
    LERNKARTEN.forEach(function (l) { bild(l.bild, 'Lernkarte'); }); WARE.forEach(function (w) { if (!BILD[w[0]]) { m.push('Ware ohne Bild: ' + w[0]); } }); ALBUM.forEach(function (g) { (g[1] || []).forEach(function (d) { if (!DING[d]) { m.push('Album kennt nicht: ' + d); } }); });
    ['gleich', 'Anteil', 'Maut'].forEach(function (n, r) { var s = RAT.reduce(function (a, q) { return a + zahltNach(q, r); }, 0); if (s !== 30) { m.push('Regel ' + n + ' ergibt ' + s + ' statt 30'); } RAT.forEach(function (q) { if (zahltNach(q, r) > q[1]) { m.push(q[0] + ' kann Regel ' + n + ' nicht bezahlen'); } }); }); for (k in FUNDTEXT) { if (!FUNDZEIT[k] || !DING[k]) { m.push('Fundstück unvollständig: ' + k); } }
    i = spiel.insel; INSELN.forEach(function (I, n) { spiel.insel = n; LADEN = I.laden; geld.stufe = 1; for (k in I.laden) { if (!begruessung(k)) { m.push('Kein Gruß im Laden auf ' + I.name + ': ' + k); } } }); spiel.insel = i; LADEN = INSELN[i].laden;
    FLASCHEN.forEach(function (f) { if (f[2].length < 2 || !f[3]) { m.push('Flaschenpost unvollständig: ' + f[1]); } }); i = spiel.insel; INSELN.forEach(function (I, n) { spiel.insel = n; I.leute.forEach(function (k) { if (!(jeInsel([HALLO, HALLO2, HALLO3, HALLO4], k) || []).length || !(jeInsel([ERZAEHL, ERZAEHL2, ERZAEHL3, ERZAEHL4], k) || []).length || !WER[k]) { m.push('Texte fehlen auf ' + I.name + ': ' + k); } }); }); spiel.insel = i;
    /* Sternenwelt: Karten, Fracht, Netz und Röhren müssen lösbar sein */
    [[CHEFKARTEN, 2], [STROMSTREIT, 2], [EILKARTEN, 2], [GERUECHT, 3]].forEach(function (q, a) { [false, true].forEach(function (alt) { var da = {}, l = q[0].filter(function (c) { return alt || !c[4]; }); l.forEach(function (c) { if (!BILD[c[1]] || !c[3] || !c[2].length || c[2].some(function (t) { return t >= q[1]; })) { m.push('Karte kaputt: ' + c[0]); } c[2].forEach(function (t) { da[t] = 1; }); }); if (Object.keys(da).length < q[1]) { m.push('Bei Kartenrunde ' + (a + 1) + ' bleibt ein Topf leer'); } }); });
    GEHEIMWORT.concat(STANDORT4.map(function (q) { return [q[1]]; }), FUNKSPRUCH.map(function (q) { return [q[1]]; }), STERNWUNSCH.map(function (q) { return [q.bild]; }), Object.keys(VERSTECK4).map(function (q) { return [VERSTECK4[q][1]]; }), Object.keys(MISSGESCHICK).map(function (q) { return [MISSGESCHICK[q][0]]; })).forEach(function (q) { if (!BILD[q[0]]) { m.push('Bild fehlt in der Sternenwelt: ' + q[0]); } });
    ABSENDER.concat(WARTEN, STERNWUNSCH).forEach(function (q) { if (!hatGesicht(q.wer)) { m.push('Niemand mit Namen ' + q.wer); } }); if (GEHEIMWORT.length !== 12 || WORTPLATZ.length !== 12) { m.push('Es sind nicht zwölf Wörter'); } if (Object.keys(VERSTECK4).filter(function (q) { return !VERSTECK4[q][2]; }).length !== 2) { m.push('Es gibt nicht genau zwei sichere Verstecke'); }
    i = spiel.stufe; ['k', 'g', 'e'].forEach(function (s) { var a, b, n, d; spiel.stufe = s; a = anteilListe().reduce(function (z, q) { return z + ANTEILTEXT[q].n; }, 0); if (a > 11 || a < 8 || anteilListe().some(function (q) { return ANTEILTEXT[q].n > 5; })) { m.push('Anteile gehen nicht auf: ' + a); }
      nachStufe(FRACHT).runden.forEach(function (r, nr) { var g, t, c, e = 0, voll = 0; for (c = 1; c < 1 << r.pakete.length; c++) { g = t = 0; r.pakete.forEach(function (q, j) { if (c & 1 << j) { g += q[0]; t += q[1]; } }); if (g === nachStufe(FRACHT).platz) { voll = 1; } if (g <= nachStufe(FRACHT).platz && t > e) { e = t; } } if (r.pakete.length > FRACHTKISTEN.length || (r.ziel === 'voll' && !voll) || (typeof r.ziel === 'number' && e < r.ziel)) { m.push('Fracht nicht zu schaffen: ' + s + nr); } });
      a = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 5]].concat(s === 'k' ? [] : [[0, 3], [1, 4], [2, 5]]); if (a.length > nachStufe(NETZMAX) || netzSchwach(a, nachStufe(NETZAUS))) { m.push('Das Netz ist mit so wenigen Kabeln nicht zu schaffen: ' + s); } if (!netzSchwach(a.slice(1), nachStufe(NETZAUS))) { m.push('Das Netz ist zu leicht: ' + s); }
      /* Egal, welchen Weg das Kind mit dem Blitz nimmt: Danach muss es weitergehen */
      b = nachStufe(BLITZ4); n = 0; d = 0; (function lauf(kap, runde) { if (runde === b.kauf.length) { return; } var wege = []; (function geh(w) { var o = w[w.length - 1]; if (o === 5) { wege.push(w); return; } ROEHREN.forEach(function (r, j) { var v = r[0] === o ? r[1] : r[1] === o ? r[0] : -1; if (v >= 0 && w.indexOf(v) < 0 && kap[j][r[0] === o ? 0 : 1] >= b.kauf[runde][2]) { geh(w.concat(v)); } }); })([0]); n++; if (!wege.length) { d++; return; } wege.forEach(function (w) { var c = kap.map(function (q) { return q.slice(); }); w.forEach(function (o, j) { if (!j) { return; } ROEHREN.forEach(function (r, x) { var s = r[0] === w[j - 1] && r[1] === o ? 0 : r[1] === w[j - 1] && r[0] === o ? 1 : -1; if (s >= 0) { c[x][s] -= b.kauf[runde][2]; c[x][1 - s] += b.kauf[runde][2]; } }); }); lauf(c, runde + 1); }); })(b.kap, 0); if (d) { m.push('Blitzröhren: In ' + d + ' von ' + n + ' Fällen kommt man nicht weiter (' + s + ')'); }
    }); spiel.stufe = i;
    /* Fassung 15 bis 99 */
    for (k in GEGNER) { if (!BILD['g_' + k] || !GEGNER[k].n || !GEGNER[k].was) { m.push('Gegner unvollständig: ' + k); } GEGNER[k].beute.forEach(function (b) { if (!DING[b[0]]) { m.push('Beute unbekannt: ' + b[0]); } }); if (GEGNER[k].ruft && !GEGNER[GEGNER[k].ruft[0]]) { m.push('Helfer unbekannt: ' + k); } }
    for (k in KAMPF) { i = k.split('.'); if (!KAPITEL[i[0] - 1] || !KAPITEL[i[0] - 1].schritte[i[1]]) { m.push('Kampfszene ohne Schritt: ' + k); } KAMPF[k].gegner.forEach(function (g) { if (!GEGNER[g[0]]) { m.push('Kampfszene mit unbekanntem Gegner: ' + k); } }); (KAMPF[k].gibt || []).concat(KAMPF[k].lohn || []).forEach(function (g) { if (!DING[g[0]]) { m.push('Kampfszene schenkt Unbekanntes: ' + k); } }); KAMPF[k].vor.concat(KAMPF[k].nach).forEach(function (z) { if (!hatGesicht(z[0]) || !leuteName(z[0]) || !z[2]) { m.push('Kampfszene mit kaputter Zeile: ' + k); } }); }
    KAMPFREZEPT.forEach(function (r) { if (!DING[r[0]]) { m.push('Rezept für Unbekanntes: ' + r[0]); } for (k in r[2]) { if (k !== 'wolle' && !DING[k]) { m.push('Zutat unbekannt: ' + k); } } }); KAMPFWAREN.forEach(function (I, n) { for (k in I) { if (INSELN[n] && INSELN[n].leute.indexOf(k) < 0) { m.push('Waffenladen ohne Besitzer: ' + k); } I[k].forEach(function (w) { if (!DING[w[0]]) { m.push('Ware unbekannt: ' + w[0]); } }); } });
    WAFFEN.forEach(function (w) { if (!DING[w[0]]) { m.push('Waffe unbekannt: ' + w[0]); } }); for (k in RUESTUNG) { if (!DING[k]) { m.push('Rüstung unbekannt: ' + k); } } for (k in HEILT) { if (!ESSEN[k] || !DING[k]) { m.push('Heilt, ist aber nicht essbar: ' + k); } } for (k in ESSEN) { if (!HEILT[k]) { m.push('Essbar, heilt aber nicht: ' + k); } }
    LERNKARTEN.forEach(function (l, i) { var q = WISSEN[i], a; if (!q || !q.e || !q.mehr || !q.f || q.f.length !== 4 || q.f[2].length !== 2 || !q.f[3]) { m.push('Wissen für Erwachsene fehlt: ' + l.titel); return; } a = q.mehr.split(' ').length; if (a < 70 || a > 130) { m.push('Hintergrund zu kurz oder zu lang (' + a + ' Wörter): ' + l.titel); } if ([q.f[1]].concat(q.f[2]).some(function (t) { return t.length > 90; })) { m.push('Antwort zu lang: ' + l.titel); } });
    return JSON.stringify([m, n, REZEPT.length, FLASCHEN.length, KAPITEL.reduce(function (s, c) { return s + c.schritte.length; }, 0), BLOCK.length]);
  })()`).then(JSON.parse); r[0].forEach(melde);
  /* Licht und Schatten stehen als Byte im Netz. Was über 255 liegt, läuft um und wird schwarz. Die Farben davor begrenzt ecke() selbst */
  await neuesSpiel(p, 'k', 1); JSON.parse(await ev(p, `(function () {
    var alt = Puffer.prototype.ecke, m = {}, n, i, k, l; fensterZu(true); redeZu();
    Puffer.prototype.ecke = function () { for (var a = 8; a < 15; a++) { if (!(arguments[a] >= 0 && arguments[a] < 256)) { m['Licht läuft über, Wert ' + a] = Math.round(arguments[a]); } } return alt.apply(this, arguments); };
    for (n = 0; n < INSELN.length; n++) { if (spiel.insel !== n) { inselWechseln(n); } netzeNachbauen(true); l = leute.slice(); for (i = 0; i < l.length + 4; i++) { if (l[i]) { hinstellen(ich, Math.floor(l[i].px), Math.floor(l[i].pz) + 1); } else { hinstellen(ich, 30 + 9 * (i - l.length), 44); } if (plapper) { abflug(plapper, ich.x + 3 - i % 6, ich.y + 1, ich.z - 3 + i % 5); } for (k = 0; k < 24; k++) { laufRichtung = [k % 3 - 1, k % 5 > 2 ? 1 : -1]; simuliere(1 / 30); beweglichesMalen(); } } }
    for (i = 0; i < 4000; i++) { figurSetzen(40, 14, 40, Math.random() * 6.283, 1); teil(0, 0, 0, Math.random() * 6.283, Math.random() * 6.283, Math.random() * 6.283); kiste(0, 0, 0, 1, 1, 1, '#FFFFFF'); if (lebend.p.n > 20000) { lebend.p.n = 0; } }
    Puffer.prototype.ecke = alt; laufRichtung = null; return JSON.stringify(Object.keys(m).map(function (q) { return q + ': ' + m[q]; }));
  })()`)).forEach(melde);
  /* Texte: deutsche Anführungszeichen paarweise, kein Gedankenstrich, kein gerades Anführungszeichen in Sätzen */
  const quelle = ['kapitel', 'handel', 'geschichte', 'flaschenpost', 'oberflaeche', 'spieler', 'orte', 'start', 'eingabe', 'inseln', 'aufgaben', 'spiele2', 'kapitel2', 'spiele3', 'kapitel3', 'sterne', 'spiele4', 'kapitel4', 'insel4', 'kampf', 'erwachsen'].map((n) => [n, fs.readFileSync(pfad.join(__dirname, 'quelle', 'js', n + '.js'), 'utf8')]);
  quelle.forEach(([n, t]) => { (t.match(/'(?:[^'\\\n]|\\.)*'/g) || []).forEach((s) => { if ((s.match(/„/g) || []).length !== (s.match(/“/g) || []).length && !/„ich|„Ich/.test(s)) { melde(n + ': Anführungszeichen nicht paarweise: ' + s.slice(0, 80)); } if (/[–—]/.test(s)) { melde(n + ': Gedankenstrich: ' + s.slice(0, 80)); } if (/[a-zäöü] ?"[A-ZÄÖÜ]/.test(s) && !/[<=[]/.test(s)) { melde(n + ': gerade Anführungszeichen: ' + s.slice(0, 80)); } }); });
  /* Kachel für die Tools-Seite: ein Schnipsel für WordPress. Nichts von außen laden und nichts am Rest der Seite verändern */
  const kachel = fs.readFileSync(pfad.join(__dirname, 'webseite', 'kachel-tools-seite.html'), 'utf8'), stil = (kachel.match(/<style>([\s\S]*?)<\/style>/g) || []).join('\n').replace(/<\/?style>|\/\*[\s\S]*?\*\//g, '').replace(/url\("data:[^"]*"\)/g, 'x');
  if (/<(!doctype|html|head|body|link|script|iframe)\b/i.test(kachel)) { melde('Kachel: Das ist kein reiner Schnipsel mehr'); } if (/(src\s*=\s*["']?|url\(\s*["']?|@import)\s*(https?:)?\/\//i.test(kachel)) { melde('Kachel: lädt etwas von einer fremden Adresse'); }
  stil.replace(/@keyframes [\w-]+ \{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '').replace(/@media [^{]*\{/g, '').split('}').forEach((s) => { const w = s.split('{')[0].trim(); if (w) { w.split(',').forEach((t) => { if (t.trim().indexOf('#bitu-insel-wrap') !== 0) { melde('Kachel: Regel gilt für die ganze Seite: ' + t.trim()); } }); } });
  (kachel.match(/<a [^>]*target="_blank"[^>]*>/g) || []).forEach((a) => { if (!/rel="noopener noreferrer"/.test(a)) { melde('Kachel: rel fehlt bei ' + a); } }); if (!/href="\/insel\/"/.test(kachel) || !/href="https:\/\/kids\.bitucation\.com\/"/.test(kachel)) { melde('Kachel: Ein Verweis fehlt'); }
  console.log(`daten: ${r[1]} Dinge, ${r[5]} Blöcke, ${r[2]} Rezepte, ${r[3]} Rätsel in Flaschen, ${r[4]} Schritte`); await zu(p);
}

/* ---------- insel ---------- */
async function insel() { await Promise.all([insel1(), insel2(), insel3(), insel4()]); }
async function insel1() {
  const p = await seite(800, 600), r = await ev(p, `(function () {
    var m = [], k, o, w, n = 0, x, z, y, s; spielNeu(); leuteBauen();
    function hin(name, x, z, y, von) { n++; von = von || [15, 11, 51]; w = wegSuchen(von[0], von[1], von[2], x, z, function (a, b, c) { return Math.max(Math.abs(a - x), Math.abs(c - z)) <= 1 && (y === undefined || Math.abs(b - y) < 2); }, 9000); if (!w || !w.da) { m.push('Kein Weg: ' + name); } }
    for (k in TAGPLATZ) { hin(k + ' am Tag', TAGPLATZ[k][0], TAGPLATZ[k][1]); hin(k + ' in der Nacht', NACHTPLATZ[k][0], NACHTPLATZ[k][1], NACHTPLATZ[k][2]); hin(k + ' auf dem Markt', MARKTRUNDE[k][0], MARKTRUNDE[k][1]); hin(k + ' am Steg', STEGRUNDE[k][0], STEGRUNDE[k][1]); }
    hin('Inselbuch', 80, 19, 12); hin('Glocke', 50, 39); hin('Sockel', 54, 23); hin('Bauplatz', 41, 57); hin('Boot', 64, 64); hin('Höhleneingang', 46, 17, 12); hin('Bens Werkbank', 20, 27, 12);
    /* Zur Sandbank kommt man nur über eine selbst gebaute Brücke */
    [0, SPRUNG].forEach(function (t) { w = wegSuchen(15, 11, 51, ORT.sandbank[0], ORT.sandbank[1], function (a, b, c) { return Math.abs(a - ORT.sandbank[0]) < 2 && Math.abs(c - ORT.sandbank[1]) < 2; }, 9000, t); if (w && w.da) { m.push('Man kommt ohne Brücke auf die Sandbank' + (t ? ', wenn man springt' : '')); } });
    s = 0; for (x = 10; x < 22; x++) { for (z = 55; z < 66; z++) { if (hol(x, 10, z) === B.wasser && hol(x, 9, z) === B.wasser) { s++; } } } if (s < 5) { m.push('Um die Sandbank ist kein tiefes Wasser'); }
    /* Wer sich den Boden unter den Füßen weggräbt, fällt und kommt wieder heraus */
    hinstellen(ich, 41, 57); setze(41, 11, 57, 0); setze(41, 10, 57, 0); startAn = false; for (k = 0; k < 40; k++) { spielerTick(1 / 30); } if (ich.y !== 10) { m.push('Kind schwebt über dem Loch auf Höhe ' + ich.y); } startAn = true;
    /* Holz gibt es nur von Bäumen, nicht aus der Luft */
    tasche = {}; nimmAuf('axt', 1); startAn = false; arbeit = null; faellen(41, 14, 55); for (k = 0; k < 90; k++) { spielerTick(1 / 30); } if (habe('holz')) { m.push('Holz aus der Luft: ' + habe('holz')); } startAn = true;
    /* Die Höhle ist zu, bis man das Geröll weghaut. Danach kommt man an jeden Fund */
    [0, SPRUNG].forEach(function (t) { w = wegSuchen(15, 11, 51, 55, 14, function (a, b, c) { return b < 10 && Math.abs(a - 55) < 3 && Math.abs(c - 14) < 3; }, 9000, t); if (w && w.da) { m.push('Man kommt ohne Spitzhacke in die zweite Kammer' + (t ? ', wenn man springt' : '')); } });
    ['k', 'g'].forEach(function (s) { spiel.stufe = s; fundListe().forEach(function (f) { var q = fundOrt(f); if (info(q[0], q[1], q[2]).dicht && hol(q[0], q[1], q[2]) !== B.tief && hol(q[0], q[1], q[2]) !== B.fels) { m.push('Fundstelle belegt: ' + f[0]); } }); });
    for (y = 1; y < 20; y++) { for (z = 5; z < 35; z++) { for (x = 35; x < 75; x++) { if (hol(x, y, z) === B.geroell) { setze(x, y, z, 0); } } } }
    ['k', 'g'].forEach(function (s) { spiel.stufe = s; fundListe().forEach(function (f) { var q = fundOrt(f); hin('Fund ' + f[0], q[0], q[2] + 1, q[1]); }); });
    leute.forEach(function (l) { if (l.y > 13 || l.y < 10) { m.push(l.id + ' steht auf Höhe ' + l.y); } if (info(l.x, l.y - 1, l.z).blatt) { m.push(l.id + ' steht auf einem Baum'); } });
    /* Nichts von der Hülle darf aus dem Boden ragen */
    for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) { y = boden(x, z); if (hol(x, y - 1, z) === B.tief) { m.push('Höhlenhülle liegt offen bei ' + x + ',' + z); } } }
    s = [0, 0, 0]; for (k = 0; k < welt.length; k++) { if (BLOCK[welt[k]].ernte === 'apfel') { s[0]++; } if (welt[k] === B.stock) { s[1]++; } if (BLOCK[welt[k]].nimm && BLOCK[welt[k]].nimm[0] === 'blume') { s[2]++; } } if (s[0] < 14) { m.push('Zu wenig Äpfel: ' + s[0]); } if (s[1] < 15) { m.push('Zu wenig Stöcke: ' + s[1]); } if (s[2] < 15) { m.push('Zu wenig Blumen: ' + s[2]); }
    /* Alles abgepflückt: Der Pfeil zeigt trotzdem auf etwas. Was gepflückt ist, wächst nach, auch wenn der alte Platz weg ist */
    function alle(t, tu) { var a = 0, x, y, z; for (y = 1; y < H; y++) { for (z = 0; z < T; z++) { for (x = 0; x < W; x++) { if (t(info(x, y, z))) { a++; if (tu) { tu(x, y, z); } } } } } return a; }
    function blume(d) { return d.nimm && d.nimm[0] === 'blume'; } function apfel(d) { return d.ernte === 'apfel'; }
    alle(blume, function (x, y, z) { setze(x, y, z, 0); }); spiel.wuchs = []; suchStand = {}; zeit += 9; if (!blumeNah()) { m.push('Keine Blume mehr: Der Pfeil zeigt ins Leere'); }
    alle(apfel, function (x, y, z) { spiel.nachwuchs.push([x, y, z, hol(x, y, z)]); setze(x, y, z, B.laub); }); suchStand = {}; zeit += 9; if (!apfelbaum()) { m.push('Kein Apfel mehr: Der Pfeil zeigt ins Leere'); }
    k = 0; for (x = 36; x < 46; x += 3) { z = 56; y = standplatz(x, z); setze(x, y, z, k % 2 ? B.feder : B.blumerot); if (k < 2) { aufheben(x, y, z); } else { blockWeg(x, y - 1, z, info(x, y - 1, z)); setze(x, y - 1, z, 0); } k++; } w = alle(blume) + alle(function (d) { return d.id === 'feder'; }); neuerTag(); neuerTag(); neuerTag(); if (alle(blume) + alle(function (d) { return d.id === 'feder'; }) < w + 4) { m.push('Gepflücktes wächst nicht nach'); }
    return JSON.stringify([m.slice(0, 12), n, s]);
  })()`).then(JSON.parse); r[0].forEach(melde); console.log(`insel: ${r[1]} Wege gefunden, ${r[2][0]} Apfelstellen, ${r[2][1]} Stöcke, ${r[2][2]} Blumen`); await zu(p);
}

async function insel2() {
  const p = await seite(800, 600), r = await ev(p, `(function () {
    var m = [], k, w, n = 0, x, z, y, s = {}, i; spielNeu(1); spiel.frei = 2; leuteBauen(); hinstellen(ich, 16, 60);
    function weg(x0, y0, z0, x, z, y) { return wegSuchen(x0, y0, z0, x, z, function (a, b, c) { return Math.max(Math.abs(a - x), Math.abs(c - z)) <= 1 && (y === undefined || Math.abs(b - y) < 2); }, 9000); }
    function hin(name, x, z, y) { n++; w = weg(16, 11, 60, x, z, y); if (!w || !w.da) { m.push('Kein Weg: ' + name); } }
    for (k in TAGPLATZ2) { hin(k + ' am Tag', TAGPLATZ2[k][0], TAGPLATZ2[k][1]); hin(k + ' in der Nacht', NACHTPLATZ2[k][0], NACHTPLATZ2[k][1], NACHTPLATZ2[k][2]); }
    [['Rat', RATSRUNDE], ['Brücke', BRUECKENRUNDE], ['Werft', WERFTRUNDE]].forEach(function (q) { for (k in q[1]) { hin(k + ' bei ' + q[0], q[1][k][0], q[1][k][1]); } });
    WARENPLATZ.forEach(function (q, i) { hin('Ware ' + i, q[0], q[1], 12); }); FALSCHGELD.forEach(function (q) { hin('Versteck', q[0], q[1], 11); if (hol(q[0], 11, q[1])) { m.push('Versteck belegt bei ' + q); } });
    hin('Presse', 61, 31, 12); hin('Bett in der Hütte', 34, 48, 12); hin('Glocke', 63, 42); hin('Tafel', 66, 39); hin('Saftstand', 28, 56); hin('Boot', 17, 60); hin('Angelplatz', 73, 65); hin('Kisten', 59, 58); hin('Truhe im Tempel', 78, 12, 14); hin('Schatz am Tempel', 78, 21); hin('Schatz am Wasserfall', 57, 18); hin('Papageienfelsen', 17, 21, 17); hin('Höhle', 50, 8, 11);
    /* Alle Orangenbäume sind erreichbar und tragen genug */
    for (y = 10; y < 22; y++) { for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) { k = info(x, y, z); if (k.ernte || k.nimm) { i = k.ernte || k.nimm[0]; s[i] = (s[i] || 0) + 1; } } } }
    [['orange', 14], ['palmblatt', 60], ['blume', 20], ['feder', 12], ['kokos', 6], ['ananas', 4], ['liane', 12], ['stock', 12]].forEach(function (q) { if ((s[q[0]] || 0) < q[1]) { m.push('Zu wenig ' + q[0] + ': ' + (s[q[0]] || 0)); } });
    /* Der Weg ins Dorf führt oben durch die Furt. Mit fertiger Brücke ist er viel kürzer */
    w = wegSuchen(30, 12, 52, 63, 43, function (a, b, c) { return Math.max(Math.abs(a - 63), Math.abs(c - 43)) <= 1; }, 9000, SPRUNG); if (!w.weg.some(function (q) { return q[2] < 28; })) { m.push('Man kommt mit einem Sprung über den Fluss'); }
    w = weg(30, 12, 52, 63, 43); if (!w.weg.some(function (q) { return q[2] < 28; })) { m.push('Man kommt ohne Furt über den Fluss: ' + JSON.stringify(w.weg.filter(function (q) { return q[1] < 11; }).slice(0, 4))); } brueckenPlan().forEach(function (q) { setze(q[0], q[1], q[2], B[q[3]]); }); w = weg(30, 12, 52, 63, 43); if (!w || !w.da || w.weg.some(function (q) { return q[2] < 40; })) { m.push('Die fertige Brücke wird nicht benutzt'); }
    leute.forEach(function (l) { if (l.y > 13 || l.y < 10) { m.push(l.id + ' steht auf Höhe ' + l.y); } });
    for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) { for (y = 11; y < H - 1; y++) { if (info(x, y, z).blatt && !info(x, y, z).haengt) { for (k = 0, i = 0; i < 27 && !k; i++) { w = info(x + i % 3 - 1, y + Math.floor(i / 9) - 1, z + Math.floor(i / 3) % 3 - 1); if (w.blatt && i !== 13 || w.baum) { k = 1; } } if (!k) { m.push('Blatt schwebt bei ' + [x, y, z]); } } } } }
    return JSON.stringify([m.slice(0, 14), n, s]);
  })()`).then(JSON.parse); r[0].forEach((f) => melde('Papageieninsel: ' + f)); console.log(`insel 2: ${r[1]} Wege gefunden, ${r[2].orange} Orangenstellen, ${r[2].feder} Federn, ${r[2].liane} Lianen`); await zu(p);
}

async function insel3() {
  const p = await seite(800, 600), r = await ev(p, `(function () {
    var m = [], k, w, n = 0, x, z, y, s = {}, i, S = [44, 11, 60]; spielNeu(2); spiel.frei = 2; leuteBauen(); hinstellen(ich, S[0], S[2]); S[1] = ich.y;
    function weg(x, z, y, sprung) { return wegSuchen(S[0], S[1], S[2], x, z, function (a, b, c) { return Math.max(Math.abs(a - x), Math.abs(c - z)) <= 1 && (y === undefined || y === null || Math.abs(b - y) < 2); }, 9000, sprung); }
    function hin(name, x, z, y) { n++; w = weg(x, z, y); if (!w || !w.da) { m.push('Kein Weg: ' + name); } }
    /* Wo Leute stehen, muss Platz für Beine und Kopf sein und Boden unter den Füßen */
    function steht(name, q) { var b = q[2] === undefined || q[2] === null ? standplatz(q[0], q[1]) : q[2]; if (istFest(q[0], b, q[1]) || istFest(q[0], b + 1, q[1]) || !istFest(q[0], b - 1, q[1])) { m.push('Kein Platz zum Stehen: ' + name + ' bei ' + q); } hin(name, q[0], q[1], b); }
    [['am Tag', TAGPLATZ3], ['in der Nacht', NACHTPLATZ3], ['in der Schlange', SCHLANGE], ['beim Fest', FESTRUNDE3]].forEach(function (l) { for (k in l[1]) { steht(k + ' ' + l[0], l[1][k]); } }); BANKREIHE.forEach(function (q, i) { steht('Bankkunde ' + i, q); });
    [['ben', 36, 54], ['sami', 44, 58], ['noa', 75, 57], ['lin', 60, 57], ['ben', 59, 55], ['wolle', 60, 53], ['yara', 20, 52], ['ben', 28, 52], ['wolle', 50, 38], ['ben', 52, 38], ['wolle', 51, 37], ['ben', 47, 37], ['ada', 54, 36], ['noa', 67, 57], ['klunker', 70, 58], ['klunker', 59, 57], ['ben', 60, 54], ['lin', 75, 54]].forEach(function (q) { steht(q[0] + ' in der Geschichte', [q[1], q[2]]); });
    STATIONEN.forEach(function (q) { hin(q[0], q[1], STATIONZ, 12); steht('hinter ' + q[0], [q[1], STATIONZ - 1]); }); BEETE.concat(BENSBEETE).forEach(function (q, i) { hin('Beet ' + i, q[0], q[1], 12); }); for (i = 0; i < 6; i++) { beetZellen(i).forEach(function (c) { if (hol(c[0], GRUND, c[1]) !== B.acker || hol(c[0], GRUND + 1, c[1])) { m.push('Beet ' + i + ' ist nicht bereit'); } }); }
    hin('Tresor', 32, 29, 14); hin('Hebel', TURM[0], TURM[1] - 2, 17); hin('Sturmwarte', WARTE[0], WARTE[1]); hin('Bett in der Hütte', 60, 43, 12); hin('Boot', 44, 60); hin('Tilda', TILDAPLATZ[0], TILDAPLATZ[1]); for (k in truhenOrte()) { hin('Truhe', truhenOrte()[k][0], truhenOrte()[k][1]); }
    /* Zur kleinen Schildkröte kommt man nur übers Wasser, auf Tilda aber schon */
    [0, SPRUNG].forEach(function (t) { w = weg(88, 50, null, t); if (w && w.da) { m.push('Man kommt trocken zur kleinen Schildkröte' + (t ? ', wenn man springt' : '')); } });
    schwimmt = true; w = weg(88, 50); schwimmt = false; if (!w || !w.da) { m.push('Tilda schwimmt nicht bis zur kleinen Schildkröte'); }
    function truhenOrte() { return [[7, 35], [63, 44]]; }
    /* Dachteile liegen frei, auch die drei auf der kleinen Schildkröte */
    dachteileLegen(); if (D().teile.length !== DACHTEILE.length) { m.push('Dachteile fehlen'); } D().teile.forEach(function (t) { if (hol(t[0], t[1], t[2]) !== B.dachteil || !istFest(t[0], t[1] - 1, t[2]) || info(t[0], t[1] - 1, t[2]).blatt) { m.push('Dachteil liegt schlecht bei ' + t); } if (kleineSchildkroete(t[0], t[2]) > 0) { hin('Dachteil', t[0], t[2], t[1]); } setze(t[0], t[1], t[2], 0); }); if (D().teile.filter(function (t) { return kleineSchildkroete(t[0], t[2]) < 1; }).length !== 3) { m.push('Auf der kleinen Schildkröte liegen nicht drei Dachteile'); }
    [DACHWOLLE, DACHWERK, DACHVILLA].forEach(function (d, i) { if (d.length < 30 || d.some(function (q) { return hol(q[0], q[1], q[2]) !== B[q[3]]; })) { m.push('Dachliste ' + i + ' stimmt nicht: ' + d.length); } });
    for (y = 10; y < 26; y++) { for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) { k = info(x, y, z); if (k.ernte || k.nimm) { i = k.ernte || k.nimm[0]; s[i] = (s[i] || 0) + 1; } } } }
    [['perle', 8], ['palmblatt', 40], ['blume', 20], ['stock', 12], ['kiesel', 8], ['seestern', 4], ['kaktus', 4]].forEach(function (q) { if ((s[q[0]] || 0) < q[1]) { m.push('Zu wenig ' + q[0] + ': ' + (s[q[0]] || 0)); } });
    for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) { for (y = 11; y < H - 1; y++) { if (info(x, y, z).blatt && !info(x, y, z).haengt) { for (k = 0, i = 0; i < 27 && !k; i++) { w = info(x + i % 3 - 1, y + Math.floor(i / 9) - 1, z + Math.floor(i / 3) % 3 - 1); if (w.blatt && i !== 13 || w.baum) { k = 1; } } if (!k) { m.push('Blatt schwebt bei ' + [x, y, z]); } } } } }
    return JSON.stringify([m.slice(0, 16), n, s]);
  })()`).then(JSON.parse); r[0].forEach((f) => melde('Schildkröteninsel: ' + f)); console.log(`insel 3: ${r[1]} Wege gefunden, ${r[2].perle} Austern, ${r[2].kaktus} Kakteen, ${r[2].stock} Stöcke, ${r[2].blume} Blumen`); await zu(p);
}

async function insel4() {
  const p = await seite(800, 600), r = await ev(p, `(function () {
    var m = [], k, w, n = 0, x, z, y, s = {}, i, j, S = [16, 12, 59]; spielNeu(3); spiel.frei = 2; leuteBauen(); hinstellen(ich, S[0], S[2]); S[1] = ich.y;
    function weg(a, x, z, y) { return wegSuchen(a[0], a[1], a[2], x, z, function (q, b, c) { return Math.max(Math.abs(q - x), Math.abs(c - z)) <= 1 && (y === undefined || y === null || Math.abs(b - y) < 2); }, 9000); }
    function hin(name, x, z, y) { n++; w = weg(S, x, z, y); if (!w || !w.da) { m.push('Kein Weg: ' + name); return null; } return w.weg.length ? w.weg[w.weg.length - 1] : S; }
    /* hin und wieder zurück: Nirgends darf man festsitzen */
    function rund(name, x, z, y) { var e = hin(name, x, z, y); if (!e) { return; } w = weg(e, S[0], S[2]); if (!w || !w.da) { m.push('Kein Rückweg: ' + name); } }
    function steht(name, q) { var b = q[2] === undefined || q[2] === null ? standplatz(q[0], q[1]) : q[2]; if (istFest(q[0], b, q[1]) || istFest(q[0], b + 1, q[1]) || !istFest(q[0], b - 1, q[1])) { m.push('Kein Platz zum Stehen: ' + name + ' bei ' + q); } rund(name, q[0], q[1], b); }
    [['am Tag', TAGPLATZ4], ['in der Nacht', NACHTPLATZ4], ['beim Fest', STERNRUNDE]].forEach(function (l) { for (k in l[1]) { steht(k + ' ' + l[0], l[1][k]); } });
    /* Plätze aus der Geschichte stehen als [x, z, …, 'still', …] in kapitel4.js */
    KAPITEL.forEach(function (c, a) { if (c.insel !== 3) { return; } c.schritte.forEach(function (q, b) { [q.los, q.wieder].forEach(function (f) { (String(f).match(/[a-z]+: \\[\\d+, \\d+, null/g) || []).forEach(function (t) { var u = t.match(/([a-z]+): \\[(\\d+), (\\d+)/); steht(u[1] + ' in Kapitel ' + (a + 1), [+u[2], +u[3]]); }); }); if (q.wo && typeof q.wo === 'object') { rund('Ziel in Kapitel ' + (a + 1) + '.' + b, q.wo[0], q.wo[2]); } }); });
    MASTEN.forEach(function (q, i) { rund('Mast ' + (i + 1), q[0], q[1]); }); KNOTEN.forEach(function (q) { rund('Blitzinsel ' + q[0], q[1], q[2]); }); ZAHLENPLATZ.forEach(function (q, i) { rund('Zahlenstein ' + i, q[0], q[1], 13); if (hol(q[0], 13, q[1]) !== B.zahlenstein) { m.push('Zahlenstein fehlt bei ' + q); } }); FRACHTKISTEN.forEach(function (q, i) { rund('Paket ' + i, Math.floor(q[0]), Math.floor(q[1])); });
    spiel.stufe = 'g'; spiel.kapitel = 21; D().woerter = null; wortsteineLegen(); WORTPLATZ.forEach(function (q, i) { rund('Wortstein ' + (i + 1), q[0], q[1], wortHoehe(i)); if (hol(q[0], wortHoehe(i), q[1]) !== B.wortstein) { m.push('Wortstein fehlt: ' + (i + 1)); } });
    rund('Landeplatz', LANDEPLATZ[0], LANDEPLATZ[1] + 3); rund('Pult der Bahn', 49, 9); rund('Limostand', 90, 53); rund('Bauplatz', BAUPLATZ4[0], BAUPLATZ4[1]); rund('Bett', INSEL().bettWo[0], INSEL().bettWo[2], INSEL().bettWo[1]); rund('Aussicht auf den Türmen', 45, 9);
    /* Keine Welt hat ein Loch, durch das man fällt: Unter jedem Feld, das man betreten kann, liegt fester Grund. Und die Bahn fährt durch nichts hindurch */
    var ge = {}, l = [S], q, c; ge[platz(S[0], S[1], S[2])] = 1; while (l.length) { q = l.pop(); for (i = 0; i < 8; i++) { c = nachbar(q[0], q[1], q[2], RICHTUNG[i][0], RICHTUNG[i][1]); if (c < 0) { continue; } k = platz(q[0] + RICHTUNG[i][0], c, q[2] + RICHTUNG[i][1]); if (ge[k]) { continue; } ge[k] = 1; l.push([q[0] + RICHTUNG[i][0], c, q[2] + RICHTUNG[i][1]]); if (c < 8) { m.push('Man fällt aus der Welt bei ' + [q[0], q[2]]); } } } j = Object.keys(ge).length; if (j < 3000) { m.push('Zu wenig Platz zum Laufen: ' + j); }
    bahnPunkte().forEach(function (q) { if (istFest(Math.floor(q[0]), Math.floor(q[1] + 1.2), Math.floor(q[2]))) { m.push('Die Bahn fährt durch ' + info(Math.floor(q[0]), Math.floor(q[1] + 1.2), Math.floor(q[2])).id + ' bei ' + q); } });
    for (y = 8; y < 30; y++) { for (z = 1; z < T - 1; z++) { for (x = 1; x < W - 1; x++) { k = info(x, y, z); if (k.ernte || k.nimm) { i = k.ernte || k.nimm[0]; s[i] = (s[i] || 0) + 1; } if (k.id === 'kristall') { s.kristall = (s.kristall || 0) + 1; } if (k.id === 'wasser' || k.id === 'sand') { m.push('Im All gibt es ' + k.id + ' bei ' + [x, y, z]); } } } }
    [['splitter', 10], ['kristall', 20]].forEach(function (q) { if ((s[q[0]] || 0) < q[1]) { m.push('Zu wenig ' + q[0] + ': ' + (s[q[0]] || 0)); } });
    return JSON.stringify([m.slice(0, 16), n, s, j]);
  })()`).then(JSON.parse); r[0].forEach((f) => melde('Sternenwelt: ' + f)); console.log(`insel 4: ${r[1]} Wege hin und zurück, ${r[3]} Felder zum Laufen, ${r[2].kristall} Kristalle, ${r[2].splitter} Splitter`); await zu(p);
}

/* ---------- sterne: freies Spiel in der Sternenwelt ---------- */
async function sterne() {
  let n = 0;
  await Promise.all([1, 2].map(async (art) => {
    const p = await seite(1000, 700, { laeuft: true }), wer = 'Sternenwelt, ' + (art === 1 ? 'alles da' : 'selbst sammeln'), soll = (gut, t) => { n++; if (!gut) { melde(wer + ': ' + t); } }, hat = (d) => ev(p, `habe(${JSON.stringify(d)})`), warte = async (test, ms) => { for (let t = 0; t < (ms || 6000); t += 80) { if (await ev(p, test)) { return true; } await p.waitForTimeout(80); } return false; };
    const ruhe = async () => { await warte('ich.t>=1&&!(ich.weg&&ich.weg.length)&&!arbeit&&!laufRichtung'); await p.waitForTimeout(120); };
    await neuesSpiel(p, art === 1 ? 'g' : 'k', art); await p.waitForTimeout(300);
    /* Die Rakete steht im freien Spiel von Anfang an auf der Schildkröteninsel. Hinfliegen mit echten Klicks */
    await ev(p, 'redeZu();fensterZu(true);inselWechseln(2);spiel.uhr=9;spiel.uhrSteht=true;hinstellen(ich,21,18);sofortBild=true'); await p.waitForTimeout(400); soll(await ev(p, 'raketeDa()&&hol(21,13,15)!==0'), 'Auf der Schildkröteninsel steht keine Rakete'); await ev(p, 'zurRakete()'); await ruhe(); soll(/Einsteigen/.test(await p.locator('.w-tun').innerText().catch(() => '')) || await ev(p, '!!redeOffen'), 'Knopf „Einsteigen“ fehlt'); if (!(await ev(p, '!!redeOffen'))) { await p.click('.w-tun'); } await warte('!!redeOffen'); await p.click('text=Auf zu den Sternen!'); soll(await warte('spiel.insel===3&&!schlaeft&&!raketenflug', 16000), 'Die Rakete kommt nicht an');
    soll(await ev(p, "imAll&&muenze()==='stern'&&habe('stern')===20"), 'Am Anfang fehlen die Sterntaler: ' + await hat('stern')); await ev(p, 'fensterZu(true);redeZu()');
    /* Zwei Stufen auf einmal */
    await ev(p, "hinstellen(ich,14,60);setze(16,12,60,B.mondfels);setze(16,13,60,B.mondfels);laufeZu(16,60)"); await ruhe(); soll(await ev(p, 'ich.x===16&&ich.y===14'), 'Im All springt man keine zwei Stufen: ' + await ev(p, '[ich.x,ich.y,ich.z]')); await ev(p, 'setze(16,13,60,0);setze(16,12,60,0);hinstellen(ich,14,60)');
    /* Einkaufen, aufheben, Preis-Achterbahn, Zahlenstein, Limo */
    await ev(p, "ladenZeigen('ada')"); const st = await hat('stern'), kauf = p.locator('.w-ware .w-knopf:not([disabled])[aria-label*="kaufen"]').first(); soll(await kauf.count() === 1, 'Ada verkauft im All nichts'); await kauf.click(); soll(await hat('stern') < st, 'Einkaufen kostet nichts'); await ev(p, 'fensterZu(true);redeZu()');
    await ev(p, 'hinstellen(ich,50,10);benutze(49,14,9)'); await p.waitForTimeout(200); await p.click('text=Alles einsteigen!'); soll(await warte('!!fahrt', 1500), 'Die Achterbahn fährt nicht los'); await p.waitForTimeout(2500); soll(await ev(p, '!!fahrt&&!!kamera.fahrt&&spielSteht()'), 'Während der Fahrt läuft das Spiel weiter'); soll(await warte('!fahrt', 40000), 'Die Achterbahn kommt nicht an'); await p.waitForTimeout(300); soll(await ev(p, '!kamera.fahrt&&!spiel.pause&&istFest(ich.x,ich.y-1,ich.z)'), 'Nach der Fahrt steht das Kind nicht auf dem Boden');
    await ev(p, "redeZu();hinstellen(ich,76,17);nimmAuf('hacke',1);zahlSuchen(76,15)"); await ruhe(); soll(await ev(p, 'hol(76,13,15)===B.zahlenstein'), 'Der Zahlenstein ist weg'); await ev(p, 'redeZu();hinstellen(ich,90,55);limoZeigen()'); soll(await ev(p, '!!fensterOffen'), 'Am Limostand gibt es nichts'); await ev(p, 'fensterZu(true)');
    /* Bauen, speichern, laden, heimfliegen */
    await ev(p, "hinstellen(ich,53,31);hinstellen(zwick,50,31);nimmAuf('platte',2);sofortBild=true"); await p.waitForTimeout(200); await ev(p, "hinsetzen(54,standplatz(54,29),29,'platte')"); await ruhe(); soll(await ev(p, 'hol(54,standplatz(54,29)-1,29)===B.platte'), 'Im All lässt sich nichts bauen'); await ev(p, 'speichern();zumAnfang()'); await p.click('text=/freies Spiel/'); await p.waitForTimeout(400); soll(await ev(p, "spiel.insel===3&&imAll&&geld.art==='stern'&&hol(54,standplatz(54,29)-1,29)===B.platte"), 'Nach dem Laden stimmt die Sternenwelt nicht');
    const sn = await hat('stern'); await ev(p, 'raketenstart(2)'); soll(await warte('spiel.insel===2&&!schlaeft&&!raketenflug', 16000), 'Heimflug klappt nicht'); soll(await ev(p, "!imAll&&muenze()==='perle'") && await hat('stern') === sn, 'Nach dem Heimflug stimmt das Geld nicht'); await zu(p);
    const q = await seite(900, 640); await neuesSpiel(q, art === 1 ? 'k' : 'e', art); await ev(q, 'redeZu();fensterZu(true);inselWechseln(3)'); await ev(q, AFFE); for (let i = 0; i < 8; i++) { try { await q.evaluate((s) => window.__affe(s), 40); } catch (e) { melde(wer + ' mit Affe: ' + String(e.message).split('\n')[0]); break; } } n++; await zu(q);
  }));
  console.log(`sterne: ${n} Prüfungen im freien Spiel in der Sternenwelt`);
}

/* ---------- bedienung: echte Eingaben bei laufendem Spiel ---------- */
async function bedienung() {
  const ort = (p) => ev(p, '[ich.x,ich.y,ich.z]'), punkt = (p, x, y, z) => ev(p, `aufSchirm(${x},${y},${z}).slice(0,2)`), block = (p, x, y, z) => ev(p, `info(${x},${y},${z}).id`), pause = (p, ms) => p.waitForTimeout(ms); let n = 0;
  const soll = (gut, t) => { n++; if (!gut) { melde('Bedienung: ' + t); } }, ruhe = async (p) => { for (let i = 0; i < 40 && !(await ev(p, 'ich.t>=1&&!(ich.weg&&ich.weg.length)&&!arbeit&&!laufRichtung')); i++) { await pause(p, 60); } await pause(p, 350); };
  async function maus() {
    const p = await seite(1000, 700, { laeuft: true }); await neuesSpiel(p, 'k', 1); await pause(p, 1200); await ruhe(p); let o = await ort(p), q;
    q = await punkt(p, 44.5, 12, 51.5); await p.mouse.click(q[0], q[1]); await ruhe(p); o = await ort(p); soll(o[0] === 44 && o[2] === 51, 'Klick auf den Boden führt nicht hin, sondern nach ' + o);
    for (const [t, dx, dz] of [['ArrowLeft', -1, 0], ['w', 0, -1], ['ArrowRight', 1, 0], ['s', 0, 1]]) { const a = await ort(p); await p.keyboard.down(t); await pause(p, 420); await p.keyboard.up(t); await ruhe(p); const b = await ort(p); soll(Math.sign(b[0] - a[0]) === dx && Math.sign(b[2] - a[2]) === dz, 'Taste ' + t + ' läuft falsch: ' + a + ' nach ' + b); }
    o = await ort(p); await p.mouse.move(500, 350); await p.mouse.down(); await p.mouse.move(500, 150, { steps: 5 }); await pause(p, 600); await p.mouse.up(); await ruhe(p); q = await ort(p); soll(q[2] < o[2], 'Ziehen nach oben läuft nicht nach oben');
    await ev(p, 'hinstellen(ich,41,56)'); await ruhe(p); await p.click('.w-fach:nth-child(2)'); q = await punkt(p, 43.5, 12, 54.5); await p.mouse.click(q[0], q[1]); await ruhe(p); soll(await block(p, 43, 12, 54) === 'bretter', 'Klick setzt keinen Block');
    /* Zwick steht gern im Weg. Mit einem Block in der Hand baut man durch ihn hindurch, ohne Block kann man mit ihm reden */
    await ev(p, 'hinstellen(zwick,39,55);sofortBild=true'); await pause(p, 60); q = await punkt(p, 39.5, 12.3, 55.6); await p.mouse.click(q[0], q[1]); await pause(p, 450); soll(await block(p, 39, 12, 55) === 'bretter' && !(await ev(p, '!!redeOffen')), 'Zwick steht beim Bauen im Weg'); soll(await ev(p, '!(zwick.x===39&&zwick.z===55&&zwick.y===12)'), 'Zwick steckt im Block');
    await ev(p, 'setze(39,12,55,0)'); await p.keyboard.press('Escape'); await ev(p, 'hinstellen(zwick,39,56);sofortBild=true'); await pause(p, 60); q = await punkt(p, 39.5, 12.3, 56.5); await p.mouse.click(q[0], q[1]); for (let i = 0; i < 20 && !(await ev(p, '!!redeOffen')); i++) { await pause(p, 60); } soll(await ev(p, '!!redeOffen&&redeOffen.npc===zwick'), 'Ohne Block kann man Zwick nicht ansprechen'); await p.keyboard.press('Escape'); await ruhe(p); await ev(p, 'fensterZu(true);redeZu();hinstellen(ich,41,56)'); await p.click('.w-fach:nth-child(2)'); await ruhe(p);
    q = await punkt(p, 43.5, 13, 54.5); await p.mouse.click(q[0], q[1]); await ruhe(p); soll(await block(p, 43, 13, 54) === 'bretter', 'Klick auf einen Block stapelt nicht'); q = await punkt(p, 43.5, 13.5, 55); await p.mouse.click(q[0], q[1]); await ruhe(p); soll(await block(p, 43, 13, 55) === 'bretter', 'Klick auf die Vorderseite baut nicht davor');
    await p.keyboard.press('Escape'); soll(await ev(p, 'gewaehlt===null'), 'Esc legt den Block nicht weg'); q = await punkt(p, 43.5, 13.5, 56); await p.mouse.move(q[0], q[1]); await p.mouse.down(); await pause(p, 620); await p.mouse.up(); await ruhe(p); soll(await block(p, 43, 13, 55) === 'luft', 'Lange drücken baut nicht ab');
    await p.keyboard.press('3'); await p.keyboard.press(' '); await ruhe(p); soll(await ev(p, 'gewaehlt') === 'ziegel', 'Zahlentaste wählt nicht'); soll((await ev(p, 'spiel.gesetzt')) >= 4, 'Leertaste baut nicht'); await p.keyboard.press('x'); await ruhe(p); await p.keyboard.press('0');
    /* Vom Turm herunter: Ein kurzer Druck reicht nicht, wer weiter drückt, springt. Oder einfach unten hintippen. Und im Laufen einen Block setzen */
    await ev(p, 'waehle(null);for(var i=12;i<18;i++){setze(41,i,57,B.stein)}hinstellen(ich,41,57,18);sofortBild=true'); await ruhe(p); await p.keyboard.down('ArrowRight'); await pause(p, 250); soll((await ort(p))[1] === 18, 'Kind fällt sofort vom Turm'); for (let i = 0; i < 40 && (await ort(p))[1] === 18; i++) { await pause(p, 60); } await p.keyboard.up('ArrowRight'); await ruhe(p); o = await ort(p); soll(o[1] <= 12, 'Kind kommt mit den Tasten nicht vom Turm: ' + o);
    await ev(p, 'hinstellen(ich,41,57,18);sofortBild=true'); await ruhe(p); await ev(p, 'laufeZu(44,55)'); for (let i = 0; i < 40 && (await ort(p))[0] !== 44; i++) { await pause(p, 60); } await ruhe(p); o = await ort(p); soll(o[0] === 44 && o[2] === 55 && o[1] <= 12, 'Kind springt nicht zum Ziel hinunter: ' + o);
    await ev(p, "hinstellen(ich,38,56);waehle('bretter');laufeZu(44,56)"); for (let i = 0; i < 40 && await ev(p, 'ich.t>=1'); i++) { await pause(p, 15); } await ev(p, 'setzeAn({x:40,y:11,z:54,seite:[0,1,0],d:info(40,11,54)})'); await ruhe(p); soll(await block(p, 40, 12, 54) === 'bretter', 'Im Laufen lässt sich kein Block setzen'); await ev(p, "waehle(null);setze(40,12,54,0);for(var i=12;i<18;i++){setze(41,i,57,0)}hinstellen(ich,41,56);sofortBild=true"); await ruhe(p);
    await p.mouse.move(500, 300); const z = await ev(p, 'kamera.zielWeit'); await p.mouse.wheel(0, 300); await pause(p, 200); soll(await ev(p, 'kamera.zielWeit') > z, 'Mausrad zoomt nicht'); await p.keyboard.press('m'); await pause(p, 200); soll(await ev(p, 'karteAn'), 'Taste M öffnet die Karte nicht'); await p.keyboard.press('m'); await pause(p, 200); soll(!(await ev(p, 'karteAn')), 'Karte geht nicht zu');
    await p.keyboard.press('q'); await pause(p, 900); o = await ort(p); await p.keyboard.down('ArrowUp'); await pause(p, 420); await p.keyboard.up('ArrowUp'); await ruhe(p); q = await ort(p); soll(q[0] < o[0] && q[2] === o[2], 'Nach dem Drehen läuft Pfeil hoch nicht vom Kind weg');
    await p.click('.w-mehr'); await pause(p, 200); await p.click('.w-ding:has-text("Blaue"), .w-ding:has-text("blaue")'); soll(/blau/.test(await ev(p, 'String(gewaehlt)')), 'Blockfenster wählt nicht'); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await pause(p, 200); soll(await ev(p, '!!fensterOffen'), 'Esc öffnet die Pause nicht'); soll(await ev(p, '!AK||laut'), 'Am Anfang sind keine Töne an'); await p.click('text=Töne ausschalten'); await pause(p, 200); soll(await ev(p, '!laut'), 'Töne lassen sich nicht ausschalten'); await p.keyboard.press('Escape'); await pause(p, 200); await p.click('text=Töne einschalten'); await pause(p, 300); await ev(p, "['schritt','platsch','nimm','muschel','holz','stein','erde','setz','faellt','nein','ja','fest','fund','glocke','donner','schlaf','tipp','schaf'].forEach(ton)"); soll(await ev(p, '!AK||laut'), 'Töne gehen beim Abspielen aus'); await zu(p);
  }
  async function fingern() {
    const p = await seite(420, 800, { laeuft: true, finger: true }); await neuesSpiel(p, 'k', 1); await pause(p, 1200); await ruhe(p); let q = await punkt(p, 38.5, 12, 54.5), o; await p.touchscreen.tap(q[0], q[1]); await ruhe(p); o = await ort(p); soll(o[0] === 38 && o[2] === 54, 'Antippen führt nicht hin, sondern nach ' + o); soll(await ev(p, 'finger'), 'Finger nicht erkannt');
    await ev(p, 'hinstellen(ich,41,56)'); await ruhe(p); await p.click('.w-fach:nth-child(3)'); q = await punkt(p, 39.5, 12, 54.5); await p.touchscreen.tap(q[0], q[1]); await ruhe(p); soll(await block(p, 39, 12, 54) === 'stein', 'Antippen setzt keinen Block'); await zu(p);
  }
  async function reden() { /* Gespräch und Tausch nur mit der Tastatur */
    const p = await seite(1000, 700, { laeuft: true }); await neuesSpiel(p, 'k'); await pause(p, 700); soll(!(await p.isVisible('.w-ziel')), 'Beim Aufwachen steht oben schon ein Ziel'); for (let i = 0; i < 3; i++) { await p.keyboard.press('Enter'); await pause(p, 250); } soll(await p.isVisible('.w-ziel'), 'Nach dem ersten Gespräch fehlt das Ziel'); soll(!(await ev(p, '!!redeOffen')), 'Gespräch lässt sich nicht mit Enter beenden');
    await ev(p, 'hinstellen(ich,24,49);hinstellen(leuteFinden("mila"),24,47)'); await ruhe(p); await p.keyboard.press(' '); await pause(p, 400); soll(await ev(p, '!!redeOffen&&redeOffen.npc.id==="mila"'), 'Leertaste spricht Mila nicht an'); for (let i = 0; i < 3; i++) { await p.keyboard.press('Enter'); await pause(p, 250); } soll(await ev(p, 'spiel.schritt') === 1, 'Nach Milas Gespräch geht die Geschichte nicht weiter');
    const w = await ev(p, `(function(){var x,y,z,q,b,l=[];for(y=11;y<20;y++){for(z=40;z<58;z++){for(x=24;x<36;x++){if(info(x,y,z).ernte==='apfel'){q=aufSchirm(x+.5,y+.5,z+1);if(q[0]>60&&q[0]<940&&q[1]>130&&q[1]<560){b=blockTreffer(strahl(q[0],q[1]));if(b&&b.x===x&&b.y===y&&b.z===z){l.push([q[0],q[1]])}}}}}}return JSON.stringify(l)})()`).then(JSON.parse); soll(w.length > 0, 'Kein Apfel zu sehen');
    if (w.length) { await p.mouse.click(w[0][0], w[0][1]); for (let i = 0; i < 60 && !(await ev(p, 'habe("apfel")')); i++) { await pause(p, 80); } soll(await ev(p, 'habe("apfel")') > 0, 'Klick auf einen Apfel pflückt nicht'); }
    await p.keyboard.press('r'); await pause(p, 250); soll(await ev(p, '!!fensterOffen'), 'Taste R öffnet den Rucksack nicht'); await p.keyboard.press('Escape'); await pause(p, 200); soll(!(await ev(p, '!!fensterOffen')), 'Esc schließt den Rucksack nicht'); await zu(p);
  }
  await Promise.all([maus(), fingern(), reden()]); console.log(`bedienung: ${n} Eingaben mit Maus, Tasten und Finger geprüft`);
}

/* ---------- frei: beide Arten des freien Spiels mit echten Klicks ---------- */
async function frei() {
  let n = 0; const album = [];
  await Promise.all([1, 2].map(async (art) => {
    const p = await seite(1000, 700, { laeuft: true }), wer = art === 1 ? 'Freies Spiel, alles da' : 'Freies Spiel, selbst sammeln', soll = (gut, t) => { n++; if (!gut) { melde(wer + ': ' + t); } }, hat = (d) => ev(p, `habe(${JSON.stringify(d)})`);
    const ruhe = async () => { for (let i = 0; i < 60 && !(await ev(p, 'ich.t>=1&&!(ich.weg&&ich.weg.length)&&!arbeit&&!laufRichtung')); i++) { await p.waitForTimeout(60); } await p.waitForTimeout(120); };
    await neuesSpiel(p, 'k', art); await p.waitForTimeout(500); soll(await ev(p, "spiel.frei===" + art + "&&geld.art==='muschel'&&habe('muschel')===8"), 'Start ohne Muscheln'); soll(await ev(p, "habe('axt')+habe('hacke')") === (art === 2 ? 2 : 0), 'Falsches Werkzeug am Anfang');
    /* Etwas suchen, das man auf dem Bildschirm wirklich sieht, und anklicken. Das Kind steht dafür ein paar Felder davor */
    async function hol(name, ding, test, vorher, halten) {
      if (vorher) { await ev(p, vorher); } const davor = await hat(ding);
      const orte = await ev(p, `(function(){var x,y,z,d,l=[],a,b,w;for(y=10;y<18;y++){for(z=6;z<T-8;z++){for(x=6;x<W-6;x++){d=info(x,y,z);if(${test}){for(a=3;a<5;a++){b=standplatz(x,z+a);if(Math.abs(b-y)<5&&b<14&&hol(x,b,z+a)===0&&!gehoert(x,z+a)){w=wegSuchen(x,b,z+a,INSEL().frei[0],INSEL().frei[1],function(e,f,g){return e===INSEL().frei[0]&&g===INSEL().frei[1]},6000);if(w&&w.da){l.push([Math.abs(x-41)+Math.abs(z-52),x,z+a])}break}}}}}}return JSON.stringify(l.sort(function(q,r){return q[0]-r[0]}).slice(0,60))})()`).then(JSON.parse); let gesehen = 0;
      for (let v = 0; v < orte.length && v < 60 && !(await hat(ding) > davor); v += 6) {
        await ev(p, `redeZu();fensterZu(true);waehle(null);hinstellen(ich,${orte[v][1]},${orte[v][2]});hinstellen(zwick,${orte[v][1]},${orte[v][2]});sofortBild=true`); await ruhe(); await p.waitForTimeout(200);
        const l = await ev(p, `(function(){var x,y,z,q,b,d,l=[];for(y=10;y<20;y++){for(z=Math.max(1,ich.z-9);z<Math.min(T-1,ich.z+7);z++){for(x=Math.max(1,ich.x-10);x<Math.min(W-1,ich.x+10);x++){d=info(x,y,z);if(!(${test})){continue}q=aufSchirm(x+.5,y+(d.dicht?.5:.2),z+(d.dicht?1:.5));if(q[0]>70&&q[0]<930&&q[1]>150&&q[1]<540&&!wesenTreffer(strahl(q[0],q[1]))){b=blockTreffer(strahl(q[0],q[1]));if(b&&b.x===x&&b.y===y&&b.z===z){l.push([Math.abs(x-ich.x)+Math.abs(z-ich.z),q[0],q[1]])}}}}}return JSON.stringify(l.sort(function(a,b){return a[0]-b[0]}).slice(0,3))})()`).then(JSON.parse); gesehen += l.length;
        for (const q of l) { await p.mouse.move(q[1], q[2]); await p.waitForTimeout(100); if (halten) { await p.mouse.down(); await p.waitForTimeout(900); await p.mouse.up(); } else { await p.mouse.click(q[1], q[2]); } await p.waitForTimeout(120); await ruhe(); if (await hat(ding) > davor) { break; } }
      }
      soll(gesehen > 0, name + ' ist nirgends zu sehen'); soll(await hat(ding) > davor, name + ' lässt sich nicht einsammeln');
    }
    await hol('Apfel', 'apfel', "d.ernte==='apfel'"); await hol('Muschel', 'muschel', "d.id==='muschel'", "[[13,49],[14,52],[17,49]].forEach(function(q){setze(q[0],standplatz(q[0],q[1]),q[1],B.muschel)})"); await hol('Blume', 'blume', "d.nimm&&d.nimm[0]==='blume'"); await hol('Stock', 'stock', "d.id==='stock'"); await hol('Palmblatt', 'palmblatt', "d.ernte==='palmblatt'&&y<18"); await hol('Baum', 'holz', "echterBaum(x,y,z)&&!gehoert(x,z)");
    if (art === 2) { await hol('Stein', 'stein', "d.id==='stein'&&!gehoert(x,z)&&y>11"); }
    /* Zwick sitzt genau auf dem Seestern und stört trotzdem nicht */
    await ev(p, "redeZu();fensterZu(true);waehle(null);hinstellen(ich,43,55);setze(41,12,54,B.seestern);hinstellen(zwick,41,54);zwick.pause=9;sofortBild=true"); await ruhe(); const vorSeestern = await hat('seestern'), qz = await ev(p, "(function(){var a,b,q,s,t;for(a=.2;a<.9;a+=.1){for(b=.2;b<.9;b+=.1){q=aufSchirm(41+a,12.1,54+b);s=strahl(q[0],q[1]);t=blockTreffer(s);if(t&&t.d.id==='seestern'&&wesenTreffer(s)){return JSON.stringify(q)}}}return 'null'})()").then(JSON.parse); soll(qz, 'Probe mit Zwick auf dem Seestern geht nicht'); if (qz) { await p.mouse.click(qz[0], qz[1]); await p.waitForTimeout(150); await ruhe(); soll(await hat('seestern') === vorSeestern + 1 && !(await ev(p, '!!redeOffen')), 'Zwick steht beim Sammeln im Weg'); }
    /* Im Album und in der Anzeige oben */
    soll(await ev(p, 'albumStand()[0]') >= 6, 'Album zählt nicht mit'); await p.click('.w-ziel'); await p.waitForTimeout(150); soll(await p.locator('.w-albumding:not(.w-geheim)').count() >= 6, 'Album zeigt nichts'); await p.keyboard.press('Escape');
    /* Verkaufen, kaufen und bauen */
    await ev(p, "nimmAuf('apfel',9);ladenZeigen('ada')"); const m = await hat('muschel'); await p.click('[aria-label*="Äpfel verkaufen"]'); soll(await hat('muschel') > m, 'Ada kauft keine Äpfel'); await p.click('[aria-label*="Brot kaufen"]'); soll(await hat('brot') === 1, 'Ada verkauft kein Brot'); await p.keyboard.press('Escape');
    const holz = await hat('holz'); await p.keyboard.press('b'); await p.waitForTimeout(150); await p.click('[aria-label*="Bretter herstellen"]'); soll(await hat('bretter') === 4 && await hat('holz') === holz - 1, 'Aus Holz werden keine Bretter'); await p.keyboard.press('Escape');
    /* Bretter setzen: unbegrenzt oder aus dem Rucksack. Abgebautes kommt immer in den Rucksack */
    await ev(p, "hinstellen(ich,41,57);sofortBild=true"); await p.waitForTimeout(200); await ev(p, "hinsetzen(43,12,57,'bretter')"); await ruhe(); soll(await hat('bretter') === (art === 1 ? 4 : 3), 'Beim Bauen stimmt der Vorrat nicht: ' + await hat('bretter')); await ev(p, 'abbauen(43,12,57)'); await ruhe(); soll(await hat('bretter') === (art === 1 ? 5 : 4), 'Abgebautes kommt nicht in den Rucksack');
    /* Eine Blockhütte aus Stämmen fällt nicht wie ein Baum um */
    await ev(p, "[[39,12],[39,13],[40,12],[40,13]].forEach(function(q){setze(q[0],q[1],54,B.stamm)})"); const h2 = await hat('holz'); await ev(p, 'hinstellen(ich,40,56);abbauen(40,13,54)'); await ruhe(); await p.waitForTimeout(400); soll(await hat('holz') === h2 + 1 && await ev(p, 'hol(39,12,54)===B.stamm'), 'Eine Wand aus Stämmen fällt ganz um');
    /* Speichern und laden */
    await ev(p, 'speichern();zumAnfang()'); const vor = await p.locator('text=/freies Spiel/').count(); soll(vor === 1, 'Spielstand fehlt auf dem Startbildschirm'); const a1 = JSON.stringify([await ev(p, "habe('apfel')")]); await p.click('text=/freies Spiel/'); await p.waitForTimeout(400); soll(a1 === '[0]' && await hat('apfel') > 0 && await ev(p, 'spiel.frei') === art && await ev(p, 'albumStand()[0]') >= 8, 'Nach dem Laden fehlt etwas'); 
    /* Jemandem helfen: Das Ausrufezeichen verschwindet, die Muscheln kommen */
    const hilfe = await ev(p, "(function(){var b=bittenHeute()[0],n;nimmAuf(b[1],b[2]);n=habe('muschel');sprich(b[0]);return JSON.stringify([b[0],b[3],n,bittenHeute().length])})()").then(JSON.parse); await p.click('text=/^Hier, für dich/'); await p.waitForTimeout(150); soll(await hat('muschel') === hilfe[2] + hilfe[1] && !(await ev(p, `!!bitteVon('${hilfe[0]}')`)) && hilfe[3] === 3, 'Helfen bringt keine Muscheln'); await p.keyboard.press('Enter'); await p.waitForTimeout(150); soll(/Dein neuer Titel: Flinke Krabbe/.test(await ev(p, 'ui.rede.textContent')), 'Nach dem ersten Helfen gibt es keinen Titel'); await p.keyboard.press('Enter'); await p.waitForTimeout(150); soll(!(await ev(p, '!!redeOffen')), 'Gespräch nach dem Helfen geht nicht zu');
    /* Mit dem Boot hinüber und zurück: Rucksack bleibt, jede Insel merkt sich, was man gebaut hat */
    await ev(p, "setze(41,14,57,B.ziegel);zumBoot()"); for (let i = 0; i < 90 && !(await ev(p, '!!redeOffen')); i++) { await p.waitForTimeout(100); } await p.click('text=/Auf zur Papageieninsel/'); for (let i = 0; i < 60 && !(await ev(p, 'spiel.insel===1&&!schlaeft')); i++) { await p.waitForTimeout(100); } soll(await ev(p, "spiel.insel===1&&leuteFinden('noa')&&!leuteFinden('mila')&&habe('bretter')>0"), 'Boot kommt nicht auf der Papageieninsel an');
    await hol('Orange', 'orange', "d.ernte==='orange'"); await hol('Feder', 'feder', "d.id==='feder'"); await hol('Bambus', 'bambus', "d.id==='bambus'&&hol(x,y+1,z)!==B.bambus&&y<15", art === 2 ? null : "nimmAuf('axt',1)", true); await ev(p, 'setze(30,14,52,B.ziegel);speichern()');
    /* Angeln am Steg */
    await ev(p, "nimmAuf('angel',1);waehle(null);hinstellen(ich,17,66)"); await p.waitForTimeout(200); soll(await ev(p, '!!angelOrt()'), 'Am Steg kann man nicht angeln'); const fisch = await hat('fisch') + await hat('stiefel'); for (let v = 0; v < 3 && await hat('fisch') + await hat('stiefel') === fisch; v++) { await p.keyboard.press(' '); for (let i = 0; i < 90 && !(await ev(p, 'angel&&angel.phase==="biss"')); i++) { await p.waitForTimeout(80); } await p.keyboard.press(' '); await p.waitForTimeout(300); if (await ev(p, '!!fensterOffen')) { await p.keyboard.press('Escape'); } } soll(await hat('fisch') + await hat('stiefel') > fisch, 'Beim Angeln beißt nichts an');
    /* Neu laden auf der zweiten Insel, dann zurücksegeln */
    await ev(p, 'fensterZu(true);redeZu();speichern();zumAnfang()'); await p.click('text=/freies Spiel/'); await p.waitForTimeout(400); soll(await ev(p, "spiel.insel===1&&hol(30,14,52)===B.ziegel&&habe('orange')>0"), 'Die zweite Insel lädt nicht richtig'); await ev(p, 'segeln(0)'); for (let i = 0; i < 60 && !(await ev(p, 'spiel.insel===0&&!schlaeft')); i++) { await p.waitForTimeout(100); } soll(await ev(p, "hol(41,14,57)===B.ziegel&&habe('orange')>0&&!!leuteFinden('mila')"), 'Zurück auf der Muschelinsel fehlt etwas'); await ev(p, 'segeln(1)'); for (let i = 0; i < 60 && !(await ev(p, 'spiel.insel===1&&!schlaeft')); i++) { await p.waitForTimeout(100); } soll(await ev(p, 'hol(30,14,52)===B.ziegel'), 'Beim zweiten Besuch ist die Papageieninsel vergessen');
    album.push(await ev(p, 'albumStand().join(" von ")')); await zu(p);
    /* Ein Affe tobt sich aus, dabei darf nichts abstürzen */
    const q = await seite(900, 640); await neuesSpiel(q, art === 1 ? 'g' : 'k', art); await ev(q, AFFE); for (let i = 0; i < 6; i++) { if (i === 3) { await ev(q, 'fensterZu(true);redeZu();if(!schlaeft&&!verkauf){segeln(1)}'); } try { await q.evaluate((s) => window.__affe(s), 40); } catch (e) { melde(wer + ' mit Affe: ' + String(e.message).split('\n')[0]); break; } } n++; await zu(q);
  }));
  console.log(`frei: ${n} Prüfungen in beiden Arten, im Album ${album.join(' und ')}`);
}

/* ---------- klicks ----------
   Klickt wie ein Kind auf irgendetwas, das gerade zu sehen ist, ohne vorher zu überlegen, auch mitten im Laufen.
   Erst sammeln, dann bauen. Klappt es? Und wenn nicht, sagt das Spiel, warum? */
async function klicks() {
  const zahl = { klicks: 0, gut: 0, meldung: 0, jemand: 0, bau: 0, bauGut: 0, bauMeldung: 0, stumm: [] };
  await Promise.all([[1, 0], [2, 0], [1, 1], [2, 1], [1, 2], [2, 2], [1, 3], [2, 3]].map(async ([art, insel]) => {
    const p = await seite(1000, 700); await neuesSpiel(p, 'k', art);
    await ev(p, `(function(){var alt=melde,nein={},gesagt=0;var altz=zahlZeigen;zahlZeigen=function(){gesagt++;return altz.apply(null,arguments)};melde=function(){gesagt++;return alt.apply(null,arguments)};redeZu();fensterZu(true);if(${insel}){inselWechseln(${insel})}spiel.uhr=10;spiel.uhrSteht=true;
      function dreh(s,bis){for(var i=0;i<s*30;i++){simuliere(1/30);if(bis&&bis()){return}}} function voll(){var n=0,k;for(k in tasche){n+=habe(k)}return n}
      window.__klick=function(){var x,y,b,l=[],q,vor,erg,name;kameraTick(1);kameraRechnen();lochTick(1);
        for(y=70;y<620;y+=13){for(x=20;x<980;x+=13){b=blockTreffer(strahl(x,y));if(b&&(b.d.nimm||b.d.ernte||echterBaum(b.x,b.y,b.z))&&!nein[b.x+','+b.z+b.d.id]){l.push([x,y,b])}}}
        if(!l.length||Math.random()<0.12){laufeZu(klemme(ich.x+Math.floor(Math.random()*25)-12,8,W-9),klemme(ich.z+Math.floor(Math.random()*21)-10,8,T-9));dreh(4,function(){return ich.t>=1&&!(ich.weg&&ich.weg.length)});return null}
        q=l[Math.floor(Math.random()*l.length)];b=q[2];name=b.d.id+' bei '+[b.x,b.y,b.z]+', Kind bei '+[ich.x,ich.y,ich.z];vor=voll();gesagt=0;tippen(q[0],q[1]);dreh(30,function(){return voll()>vor||redeOffen||fensterOffen||(gesagt&&!(ich.weg&&ich.weg.length))});
        erg=voll()>vor?'gut':b.d.id==='flasche'&&fensterOffen?'gut':redeOffen?(redeOffen.npc===zwick||redeOffen.npc===plapper?'Zwick oder Plapper steht im Weg bei '+name:'jemand'):gesagt?'meldung':'Nichts passiert bei '+name;dreh(0.4);if(erg!=='gut'){nein[b.x+','+b.z+b.d.id]=1}redeZu();fensterZu(true);return erg};
      /* Bauen: irgendwohin tippen. Der Block kommt danach wieder weg, sonst mauert sich das Kind ein */
      window.__bau=function(){var x,y,b,vor,ort=null,alt=setze,erg;nimmAuf('bretter',3);if(Math.random()<0.4){waehle(null);laufeZu(klemme(ich.x+Math.floor(Math.random()*25)-12,8,W-9),klemme(ich.z+Math.floor(Math.random()*21)-10,8,T-9));dreh(Math.random()*3)}
        kameraTick(1);kameraRechnen();lochTick(1);x=60+Math.random()*880;y=130+Math.random()*400;b=blockTreffer(strahl(x,y));if(!b){return null}waehle('bretter');vor=spiel.gesetzt;gesagt=0;
        setze=function(X,Y,Z,n){if(n===B.bretter){ort=[X,Y,Z]}return alt.apply(null,arguments)};tippen(x,y);dreh(30,function(){return spiel.gesetzt>vor||redeOffen||fensterOffen||(gesagt&&!(ich.weg&&ich.weg.length))});setze=alt;
        erg=spiel.gesetzt>vor?'gut':redeOffen||fensterOffen?'jemand':gesagt?'meldung':'Kein Block auf '+b.d.id+' bei '+[b.x,b.y,b.z]+', Kind bei '+[ich.x,ich.y,ich.z];if(ort){setze(ort[0],ort[1],ort[2],0)}waehle(null);redeZu();fensterZu(true);return erg}})()`);
    let ende = Date.now() + 10000; while (Date.now() < ende) { JSON.parse(await ev(p, '(function(){var l=[],i,r;for(i=0;i<5;i++){r=__klick();if(r){l.push(r)}}return JSON.stringify(l)})()')).forEach((r) => { zahl.klicks++; if (r === 'gut') { zahl.gut++; } else if (r === 'meldung') { zahl.meldung++; } else if (r === 'jemand') { zahl.jemand++; } /* Steht Ben genau vor dem Busch, ist auch Ben gemeint */ else { zahl.stumm.push('Insel ' + (insel + 1) + ': ' + r); } }); }
    ende = Date.now() + 6000; while (Date.now() < ende) { JSON.parse(await ev(p, '(function(){var l=[],i,r;for(i=0;i<5;i++){r=__bau();if(r){l.push(r)}}return JSON.stringify(l)})()')).forEach((r) => { zahl.bau++; if (r === 'gut') { zahl.bauGut++; } else if (r === 'meldung' || r === 'jemand') { zahl.bauMeldung++; } else { zahl.stumm.push('Insel ' + (insel + 1) + ': ' + r); } }); } await zu(p);
  }));
  zahl.stumm.slice(0, 6).forEach((t) => melde('Klicks: ' + t)); if (zahl.gut < zahl.klicks * 0.95) { melde('Sammeln klappt nur in ' + Math.round(zahl.gut / zahl.klicks * 100) + ' % der Fälle'); }
  console.log(`klicks: ${zahl.klicks}-mal gesammelt, ${(zahl.gut / zahl.klicks * 100).toFixed(1)} % geklappt, ${zahl.meldung}-mal mit Erklärung nicht. ${zahl.bau}-mal gebaut, ${(zahl.bauGut / zahl.bau * 100).toFixed(1)} % geklappt, ${zahl.bauMeldung}-mal mit Erklärung nicht`);
}

/* ---------- perlen: freies Spiel auf der Schildkröteninsel ---------- */
async function perlen() {
  let n = 0; const wegeUeberSee = [];
  await Promise.all([1, 2].map(async (art) => {
    const p = await seite(1000, 700, { laeuft: true }), wer = 'Schildkröteninsel, ' + (art === 1 ? 'alles da' : 'selbst sammeln'), soll = (gut, t) => { n++; if (!gut) { melde(wer + ': ' + t); } }, hat = (d) => ev(p, `habe(${JSON.stringify(d)})`), warte = async (test, ms) => { for (let t = 0; t < (ms || 6000); t += 80) { if (await ev(p, test)) { return true; } await p.waitForTimeout(80); } return false; };
    const ruhe = async () => { await warte('ich.t>=1&&!(ich.weg&&ich.weg.length)&&!arbeit&&!laufRichtung'); await p.waitForTimeout(120); }, klickWelt = async (x, y, z) => { const q = await ev(p, `aufSchirm(${x},${y},${z}).slice(0,2)`); await p.mouse.move(q[0], q[1]); await p.waitForTimeout(60); await p.mouse.click(q[0], q[1]); };
    await neuesSpiel(p, art === 1 ? 'g' : 'k', art); await p.waitForTimeout(300); await ev(p, "redeZu();fensterZu(true);inselWechseln(2);spiel.uhr=9;spiel.uhrSteht=true;hinstellen(ich,53,52);sofortBild=true"); await p.waitForTimeout(300);
    /* Hier zählen nur Perlen. Muscheln wechselt Sami */
    soll(await ev(p, "muenze()==='perle'&&habe('perle')===0"), 'Bezahlt wird nicht mit Perlen'); await ev(p, "ladenZeigen('klunker')"); soll(await p.locator('[aria-label*="Eis kaufen"]:not([disabled])').count() === 0, 'Klunker verkauft Eis ohne Perlen'); await ev(p, 'fensterZu(true)');
    await ev(p, "nimmAuf('muschel',40);ansprechen(leuteFinden('sami'))"); soll(await warte('!!redeOffen'), 'Sami lässt sich nicht ansprechen'); await p.click('text=Geld wechseln'); const kurs = JSON.parse(await ev(p, 'JSON.stringify(kursHeute())')), m0 = await hat('muschel');
    for (let i = 0; i < 4; i++) { await p.click('.w-fenster [aria-label="Mehr"]'); } await p.click('.w-reihe .w-haupt'); soll(await hat('perle') === 5 && await hat('muschel') === m0 - 5 * kurs.kauf, 'Beim Wechseln stimmt der Betrag nicht'); await p.click('text=Perlen in Muscheln'); await p.click('.w-reihe .w-haupt'); soll(await hat('perle') === 4 && await hat('muschel') === m0 - 5 * kurs.kauf + kurs.zurueck, 'Zurückwechseln stimmt nicht'); soll(await ev(p, 'Math.abs(geldmenge()/geld.basis-1)<0.12'), 'Wechseln treibt die Preise'); await p.click('text=Fertig'); await ev(p, 'redeZu()');
    /* Samen kaufen, säen, zwei Nächte warten, ernten, aufessen */
    await ev(p, "ladenZeigen('yara')"); await p.click('[aria-label*="Karottensamen kaufen"]'); soll(await hat('s_karotte') === 4 && await hat('perle') === 3, 'Yara verkauft keine Samen'); await p.keyboard.press('Escape'); await ev(p, 'redeZu();hinstellen(ich,20,51);hinstellen(zwick,24,52);sofortBild=true;leuteFinden("yara").pause=99;hinstellen(leuteFinden("yara"),12,51)'); await p.waitForTimeout(250); await klickWelt(18.5, 12, 49.5); soll(await warte('!!fensterOffen'), 'Das Beet lässt sich nicht antippen'); await p.click('.w-raster .w-ding:has-text("Karotten")'); await ruhe();
    soll(await ev(p, "beetZellen(1).every(function(c){return hol(c[0],12,c[1])===B.spross})&&habe('s_karotte')===" + (art === 1 ? 4 : 0)), 'Ein Griff bepflanzt nicht das ganze Beet'); await ev(p, 'neuerTag()'); soll(await ev(p, 'hol(18,12,49)===B.spross'), 'Karotten sind nach einem Tag schon reif'); await ev(p, 'speichern();zumAnfang()'); await p.click('text=/freies Spiel/'); await p.waitForTimeout(300); soll(await ev(p, "spiel.insel===2&&hol(18,12,49)===B.spross&&habe('perle')===3&&geld.art==='perle'"), 'Beet oder Perlen fehlen nach dem Laden'); await ev(p, 'neuerTag()'); soll(await ev(p, 'beetZellen(1).every(function(c){return hol(c[0],12,c[1])===B.karotte})'), 'Karotten sind nach zwei Tagen nicht reif');
    await ev(p, 'redeZu();fensterZu(true);hinstellen(ich,20,51);hinstellen(zwick,24,52);sofortBild=true;hinstellen(leuteFinden("yara"),12,51)'); await p.waitForTimeout(250); await klickWelt(18.5, 12.3, 49.5); await warte("habe('karotte')>0"); await ruhe(); soll(await hat('karotte') >= 2, 'Reife Karotten lassen sich nicht ernten'); await p.keyboard.press('i'); await p.waitForTimeout(150); if (!(await ev(p, '!!fensterOffen'))) { await ev(p, "rucksackZeigen('rucksack')"); } await p.click('.w-raster [aria-label*="Karotte"]:not([aria-label*="samen"])'); await p.click('text=Aufessen'); soll(await ev(p, 'flott>0'), 'Essen macht nicht schneller'); await ev(p, 'fensterZu(true)');
    /* Sparbuch mit Zinsen am Morgen */
    await ev(p, "nimmAuf('perle',9);geld.basis+=9;ansprechen(leuteFinden('taler'))"); soll(await warte('!!redeOffen', 15000), 'Frau Taler lässt sich nicht ansprechen'); await p.click('text=Zum Sparbuch'); for (let i = 0; i < 9; i++) { await p.click('.w-fenster [aria-label="Mehr"]'); } await p.click('text=Einzahlen'); soll(await ev(p, 'bank().guthaben===10&&habe("perle")===2'), 'Einzahlen stimmt nicht'); await ev(p, 'fensterZu(true);redeZu();neuerTag()'); soll(await ev(p, 'bank().guthaben===11'), 'Zinsen fehlen');
    /* Eigener Drachen: herstellen, steigen lassen, einholen */
    await ev(p, "redeZu();hinstellen(ich,62,43);nimmAuf('stock',3);nimmAuf('palmblatt',9);nimmAuf('seil',1);rucksackZeigen('werkstatt')"); await p.click('[aria-label*="Drachen herstellen"]'); soll(await hat('drachen') === 1, 'Drachen lässt sich nicht herstellen'); await ev(p, "rucksackZeigen('rucksack')"); await p.click('.w-raster [aria-label*="Drachen"]'); await p.click('text=Steigen lassen'); await p.waitForTimeout(700); soll(await ev(p, '!!flieger&&flieger.y>ich.py+2'), 'Der Drachen steigt nicht');
    /* Auf Tilda über das Meer zur kleinen Schildkröte, dort an die Truhe, wieder zurück. Vom Wasser aus kommt man nirgends ins Bodenlose */
    await ev(p, 'fensterZu(true);redeZu();hinstellen(zwick,TILDAPLATZ[0]-4,TILDAPLATZ[1]);hinstellen(ich,TILDAPLATZ[0]-1,TILDAPLATZ[1]+2);hinstellen(tilda,TILDAPLATZ[0],TILDAPLATZ[1]);sofortBild=true'); await p.waitForTimeout(300); soll(/Aufsteigen/.test(await p.locator('.w-tun').innerText().catch(() => '')), 'Knopf „Aufsteigen“ fehlt'); await p.click('.w-tun'); soll(await warte('!!ich.reitet'), 'Kind sitzt nicht auf Tilda'); await ev(p, 'laufeZu(86,42)'); soll(await warte('ich.x>=85&&ich.z>=41', 20000), 'Tilda schwimmt nicht aufs Meer: ' + await ev(p, '[ich.x,ich.y,ich.z]')); soll(await ev(p, "info(ich.x,ich.y-1,ich.z).wasser||hol(ich.x,ich.y-1,ich.z)===B.wasser||hol(ich.x,ich.y,ich.z)===B.wasser"), 'Tilda schwimmt nicht im Wasser');
    await ev(p, 'speichern();zumAnfang()'); await p.click('text=/freies Spiel/'); await p.waitForTimeout(300); const nachLaden = JSON.parse(await ev(p, 'JSON.stringify([!!ich.reitet,istFest(ich.x,ich.y-1,ich.z)])')); soll(nachLaden[0] || nachLaden[1], 'Nach dem Laden steht das Kind im Meer'); if (!nachLaden[0]) { await ev(p, 'hinstellen(ich,TILDAPLATZ[0]-1,TILDAPLATZ[1]+2);hinstellen(tilda,TILDAPLATZ[0],TILDAPLATZ[1]);aufsteigen()'); await warte('!!ich.reitet'); }
    await ev(p, 'laufeZu(88,51)'); soll(await warte('kleineSchildkroete(ich.x,ich.z)<1&&ich.t>=1&&!(ich.weg&&ich.weg.length)', 20000), 'Tilda kommt nicht zur kleinen Schildkröte: ' + await ev(p, '[ich.x,ich.y,ich.z]')); await ev(p, 'absteigen()'); await p.waitForTimeout(300); soll(await ev(p, '!ich.reitet&&istFest(ich.x,ich.y-1,ich.z)&&kleineSchildkroete(ich.x,ich.z)<2'), 'Absteigen klappt nicht'); await ev(p, 'benutze(90,standplatz(90,50)-1,50)'); await p.waitForTimeout(200); soll(await ev(p, '!!fensterOffen||!!redeOffen'), 'Die Truhe auf der kleinen Schildkröte geht nicht auf'); await ev(p, 'fensterZu(true);redeZu();aufsteigen()'); await warte('!!ich.reitet'); await ev(p, 'laufeZu(76,36)'); soll(await warte('kleineSchildkroete(ich.x,ich.z)>8&&ich.t>=1&&!(ich.weg&&ich.weg.length)', 20000), 'Zurück kommt man nicht'); await ev(p, 'absteigen()');
    /* Hebel, Tresor und Werkstatt tun auch hier etwas */
    await ev(p, 'fensterZu(true);redeZu();hebelZeigen()'); soll(await p.locator('.w-preisuhr').count() === 1, 'Hebel geht im freien Spiel nicht'); await ev(p, 'fensterZu(true);tresorZeigen();stationZeigen(61)'); soll(!(await ev(p, '!!fensterOffen')), 'Tresor öffnet ein Fenster');
    /* Heimfahrt: Dort gelten wieder Muscheln, die Perlen bleiben im Rucksack, das Sparbuch auch */
    const pl = await hat('perle'); await ev(p, 'segeln(0)'); await warte('spiel.insel===0&&!schlaeft', 9000); soll(await ev(p, "muenze()==='muschel'&&geld.art==='muschel'") && await hat('perle') === pl && await ev(p, 'bank().guthaben===11'), 'Nach der Heimfahrt stimmt das Geld nicht'); await ev(p, 'neuerTag();segeln(2)'); await warte('spiel.insel===2&&!schlaeft', 9000); soll(await ev(p, "geld.art==='perle'&&bank().guthaben>=11"), 'Beim zweiten Besuch stimmt das Geld nicht'); await zu(p);
    const q = await seite(900, 640); await neuesSpiel(q, art === 1 ? 'k' : 'g', art); await ev(q, 'redeZu();fensterZu(true);inselWechseln(2)'); await ev(q, AFFE); for (let i = 0; i < 6; i++) { try { await q.evaluate((s) => window.__affe(s), 40); } catch (e) { melde(wer + ' mit Affe: ' + String(e.message).split('\n')[0]); break; } } n++; await zu(q);
  }));
  console.log(`perlen: ${n} Prüfungen im freien Spiel auf der Schildkröteninsel`);
}

/* ---------- hausbau ---------- */
async function hausbau() {
  const p = await seite(1100, 760), dreh = (s) => ev(p, `(function(){for(var i=0;i<${Math.round(s * 30)};i++){simuliere(1/30)}for(i=0;i<3;i++){zeige(1/30)}})()`), X = 39, Z = 54, waende = []; await neuesSpiel(p, 'k');
  await ev(p, "redeZu();spiel.kapitel=1;spiel.schritt=2;D().bauart=1;nimmAuf('bretter',70);nimmAuf('dachrot',30);hinstellen(ich,41,60);sofortBild=true;waehle('bretter')"); await dreh(0.6);
  const tipp = async (x, y, z) => { await ev(p, `(function(){var q=aufSchirm(${x},${y},${z});tippen(q[0],q[1])})()`); await dreh(0.3); }, da = async (x, y, z, id) => { if (await ev(p, `info(${x},${y},${z}).id`) !== id) { melde('Hausbau: ' + id + ' fehlt bei ' + [x, y, z]); } };
  for (let z = 0; z < 4; z++) { for (let x = 0; x < 4; x++) { if ((x === 0 || z === 0 || x === 3 || z === 3) && !(z === 3 && x === 1)) { waende.push([X + x, Z + z]); } } }
  for (const y of [12, 13]) { for (const [x, z] of waende) { await tipp(x + 0.5, y, z + 0.5); await da(x, y, z, 'bretter'); } } if (await ev(p, 'hausDa()')) { melde('Hausbau: Wände ohne Dach gelten schon als Haus'); }
  await ev(p, "waehle('dachrot')"); for (let z = 0; z < 4; z++) { for (let x = 0; x < 4; x++) { if (z === 0 || x === 0 || x === 3 || (z === 3 && x !== 1)) { await tipp(X + x + 0.5, 14, Z + z + 0.5); } else { await tipp(X + x + 0.5, 14.5, Z + z); } await da(X + x, 14, Z + z, 'dachrot'); } }
  if (!(await ev(p, 'hausDa()'))) { melde('Hausbau: Fertiges Haus wird nicht erkannt'); } await dreh(1); if (await ev(p, 'spiel.schritt') !== 3) { melde('Hausbau: Die Geschichte geht nach dem Haus nicht weiter'); }
  await ev(p, 'redeZu();hinstellen(ich,40,55,12)'); await dreh(0.3); if (await ev(p, 'schnitt.modus') !== 1) { melde('Hausbau: Drinnen verschwindet das Dach nicht'); } await ev(p, 'hinstellen(ich,40,59)'); await dreh(0.3); if (await ev(p, 'schnitt.modus') !== 0) { melde('Hausbau: Draußen bleibt das Dach weg'); }
  console.log('hausbau: Hütte mit ' + (waende.length * 2 + 16) + ' Blöcken durch Antippen gebaut'); await zu(p);
}

/* ---------- groessen ---------- */
const GROESSEN = [[1280, 800], [768, 1024], [844, 390], [360, 740], [320, 568]];
const SZENEN = [
  ['Start', ''], ['Freiwahl', 'freiFragen()'], ['Alter', 'neuFragen(false)'], ['Inselwahl', 'inselFragen()'], ['Figur', 'spiel.stufe="g";spielNeu();spiel.stufe="g";figurFragen()'], ['Los', 'losSpielen(true)'],
  ['Gespräch', 'redeZu();rede([["jonte","froh","In diesem Berg liegt altes Geld aus aller Welt. Aber Geröll versperrt den Weg.","So machen es auch Archäologen: Was unten liegt, lag zuerst da."]],function(){})'], ['Auswahl', 'D().probe={};geldWaehlen()'], ['Rätsel', 'raetsel("ada","Und wer hat beim Muschelregen den größten Vorteil?","Wer die neuen Muscheln als Erster ausgibt.",["Wer als Letzter einkaufen geht.","Wer vorher am meisten gespart hat."],"Ja",null)'],
  ['Tauschen', 'redeZu();nimmAuf("apfel",8);nimmAuf("stock",3);nimmAuf("palmblatt",12);nimmAuf("seestern",1);tauschen("ada")'], ['Rucksack', 'nimmAuf("bretter",142);nimmAuf("holz",9);nimmAuf("wollerosa",3);nimmAuf("dachsee",12);nimmAuf("hacke",1);nimmAuf("laterne",2);nimmAuf("blume",6);nimmAuf("stein",22);nimmAuf("kohle",4);rucksackZeigen("rucksack")'], ['Werkstatt', 'rucksackZeigen("werkstatt")'], ['Notizen', 'D().zettel={ben:["axt","muetze"],wolle:["muetze","seil"],tarik:["seil","fisch"]};spiel.gelernt=[0,1,2,3];rucksackZeigen("notizen")'], ['Album', 'rucksackZeigen("album")'],
  ['Laden', 'geldStart(14);geld.stufe=2;ladenZeigen("ben")'], ['Tafel', 'geld.verlauf=[[2,2],[3,2],[4,2],[5,4],[6,4]];spiel.tag=7;tafelZeigen()'], ['Museum', 'fensterZu(true);spiel.kapitel=3;spiel.schritt=2;fundListe().forEach(function(f){nimmAuf(f[0],1)});museum()'], ['Buch', 'fensterZu(true);spiel.kapitel=5;spiel.schritt=4;buchZeigen()'], ['Bücher', 'fensterZu(true);schummelRunde()'], ['Lernkarte', 'fensterZu(true);lernen(5)'], ['Pause', 'fensterZu(true);redeZu();menueZeigen()'], ['Hilfe', 'hilfeZeigen()'], ['Urkunde', 'spiel.gelernt=[0,1,2,3,4,5,6];spiel.schritte=12873;urkundeZeigen()'], ['Flaschenpost', 'fensterZu(true);D().post=0;flascheOeffnen()'],
  ['Aufgaben', 'fensterZu(true);redeZu();geldStart(14);tafelZeigen()'],
  ['Spiel', 'fensterZu(true);redeZu();spiel.kapitel=5;spiel.schritt=4;D().zettelDa=["mila"];hudStand={};melde("Das gehört allen im Dorf. Bau lieber woanders!","haus")'], ['Karte', 'karteUm()'], ['Blöcke', 'karteUm();alleBloecke()'], ['Erwachsene', 'erwachseneZeigen()'],
  /* Papageieninsel */
  ['Karte 2', 'fensterZu(true);redeZu();waehle(null);inselWechseln(1);spiel.kapitel=7;spiel.schritt=3;D().saft=null;nimmAuf("orange",9);karteUm()'], ['Saftstand', 'karteUm();saft().runde=1;standZeigen()'], ['Verkauf', 'fensterZu(true);saft().runde=0;verkaufStart(false);for(var j=0;j<240;j++){simuliere(1/30)}'], ['Feierabend', 'verkaufEnde()'], ['Geheimschrift', 'fensterZu(true);D().geheim={ort:"wasserfall",dreh:7};geheimZeigen()'], ['Ware', 'fensterZu(true);spiel.kapitel=9;spiel.schritt=2;wareZeigen(71,30)'], ['Ware 2', 'fensterZu(true);D().geprueft=["fragekiste"];wareZeigen(79,30)'],
  ['Sammelkasse', 'fensterZu(true);kasseZeigen();ui.fenster.querySelector(".w-haupt").click();ui.fenster.querySelector(".w-haupt").click()'], ['Regeln', 'fensterZu(true);regelZeigen();ui.fenster.querySelectorAll(".w-regel")[1].click()'], ['Geldschein', 'fensterZu(true);spiel.kapitel=11;spiel.schritt=2;presseZeigen()'], ['Scheinprüfung', 'fensterZu(true);scheineVerteilen();scheinPruefen("ada");ui.fenster.querySelectorAll(".w-pruefen button")[0].click();ui.fenster.querySelectorAll(".w-pruefen button")[1].click()'], ['Leihen', 'fensterZu(true);leihenZeigen(function(){});for(var j=0;j<4;j++){[].slice.call(ui.fenster.querySelectorAll(".w-regler button")).pop().click()}'], ['Urkunde 2', 'fensterZu(true);D().gefangen=6;urkundeZeigen2()'], ['Spiel 2', 'fensterZu(true);spiel.kapitel=7;spiel.schritt=3;D().urkunde2=0;hinstellen(ich,62,45)'],
  /* Schildkröteninsel */
  ['Karte 3', 'fensterZu(true);redeZu();waehle(null);inselWechseln(2);spiel.kapitel=13;spiel.schritt=1;hudStand={};karteUm()'], ['Wechselstube', 'karteUm();nimmAuf("muschel",30);spiel.kapitel=14;wechselZeigen()'], ['Kunde', 'fensterZu(true);spiel.kapitel=13;spiel.schritt=4;D().kunde=1;kundeZeigen(function(){});ui.fenster.querySelector(".w-haupt").click()'], ['Kunde zurück', 'fensterZu(true);D().kunde=3;kundeZeigen(function(){});ui.fenster.querySelector(".w-haupt").click()'],
  ['Mannschaft', 'fensterZu(true);spiel.kapitel=14;spiel.schritt=2;D().team={st_schneiden:"wolle",st_malen:"lin"};teamZeigen()'], ['Drachen fertig', 'fensterZu(true);werkstatt={t:4,fertig:12,stapel:[],arbeit:[],tempo:[6,5,3,5]};werkstattEnde()'], ['Lohn', 'fensterZu(true);lohnZeigen();ui.fenster.querySelectorAll(".w-regel")[2].click()'], ['Sparbuch', 'fensterZu(true);spiel.schritt=9;bank().guthaben=12;nimmAuf("perle",7);bankZeigen()'], ['Kredit', 'fensterZu(true);D().kredite=[1];D().tresorinhalt=22;kreditZeigen(function(){})'], ['Ansturm', 'fensterZu(true);D().kredite=[1,1,0,0];D().tresorinhalt=2;bankrun();ui.fenster.querySelector(".w-haupt").click()'],
  ['Beet', 'fensterZu(true);spiel.kapitel=16;spiel.schritt=1;D().garten=null;beetZeigen(14,11,49)'], ['Ernte', 'fensterZu(true);var g=garten();g.ernte=[24];g.ben=[0];g.saat=["melone","karotte","kaktus","kaktus","kaktus","karotte"];ernteZeigen(function(){})'], ['Hebel', 'fensterZu(true);spiel.kapitel=18;spiel.schritt=1;hebelZeigen();ui.fenster.querySelectorAll(".w-hebelreihe button")[0].click()'], ['Wer bestimmt', 'fensterZu(true);hebelWer();ui.fenster.querySelectorAll(".w-regel")[2].click()'], ['Urkunde 3', 'fensterZu(true);D().hebelgruen=4;garten().ernte=[24,30,12,40];urkundeZeigen3()'], ['Spiel 3', 'fensterZu(true);spiel.kapitel=14;spiel.schritt=2;D().urkunde3=0;werkstatt=null;hinstellen(ich,67,57)'], ['Auf Tilda', 'D().reiten=1;hinstellen(ich,77,37);hinstellen(tilda,77,35);aufsteigen()'],
  /* Rakete und Sternenwelt */
  ['Rakete', 'reitenAus();spiel.kapitel=19;spiel.schritt=3;D().anteile=["ada"];hinstellen(ich,21,18);raketenplatzBauen()'], ['Karte 4', 'fensterZu(true);redeZu();waehle(null);inselWechseln(3);spiel.kapitel=20;spiel.schritt=1;D().netz={kabel:[[0,1],[1,2]],wahl:3};hudStand={};karteUm()'], ['Funknetz', 'karteUm();hinstellen(ich,48,44)'], ['Kartenrunde', 'kartenRunde("Wer bestimmt hier?","blip","Bestimmt hier einer oder machen es viele gemeinsam?",CHEFKARTEN,["Einer bestimmt","Viele gemeinsam"],function(){})'], ['Kartenrunde 2', 'fensterZu(true);kartenRunde("Stimmt das?","blip","Stimmt das, stimmt es nicht oder kommt es darauf an?",GERUECHT.slice(2),["Stimmt","Stimmt nicht","Kommt darauf an"],function(){});ui.fenster.querySelectorAll(".w-antworten button")[1].click()'],
  ['Verstecke', 'fensterZu(true);versteckZeigen(function(){})'], ['Missgeschick', 'ui.fenster.querySelectorAll(".w-sorte")[0].click();ui.fenster.querySelectorAll(".w-sorte")[1].click();ui.fenster.querySelector(".w-haupt").click()'], ['Nachrichten', 'fensterZu(true);funkspruchZeigen(function(){})'], ['Wortsteine', 'fensterZu(true);spiel.kapitel=21;spiel.schritt=2;D().woerter=null;wortsteineLegen();hinstellen(ich,10,20)'], ['Fracht', 'spiel.kapitel=22;spiel.schritt=1;hinstellen(ich,24,59);frachtStart(1);kisteLegen(fracht.kisten[1]);kisteLegen(fracht.kisten[2])'], ['Absender', 'fracht=null;dinge3d=[];spiele4Tick(0.1);absenderZeigen(function(){});ui.fenster.querySelectorAll(".w-tafelreihe")[1].click()'], ['Warten', 'fensterZu(true);wartenZeigen(function(){})'],
  ['Zahlen', 'fensterZu(true);spiel.kapitel=23;spiel.schritt=1;hinstellen(ich,79,16);sucheStart(1)'], ['Roboter', 'suche=null;standortZeigen(function(){});ui.fenster.querySelectorAll(".w-sorte")[1].click()'], ['Blitz', 'fensterZu(true);spiel.kapitel=24;spiel.schritt=1;blitzStart()'], ['Bahn', 'blitzlauf=null;spiel.kapitel=25;spiel.schritt=1;fahrtStart(null);fahrt.t=17'], ['Wünsche', 'fahrt=null;spiel.uhrSteht=false;kamera.fahrt=null;hinstellen(ich,50,14);wunschZeigen(function(){});ui.fenster.querySelectorAll(".w-sorte")[1].click()'], ['Meinung', 'fensterZu(true);meinungZeigen(function(){})'], ['Urkunde 4', 'fensterZu(true);urkundeZeigen4()'], ['Laden 4', 'fensterZu(true);nimmAuf("stern",30);ladenZeigen("tarik")'], ['Album 4', 'fensterZu(true);rucksackZeigen("album")'],
  /* Fassung 15 bis 99 */
  ['Notizen 99', 'fensterZu(true);spiel.stufe="e";D().urkunde4=0;D().szenen={};D().codex={nebling:3,langfinger:1,steinriese:1,nimmersatt:1};D().meister={0:1,3:1};spiel.gelernt=LERNKARTEN.map(function(l,i){return i});rucksackZeigen("notizen")'], ['Lernkarte 99', 'fensterZu(true);lernen(24)'], ['Hintergrund', 'fensterZu(true);mehrZeigen(23)'], ['Meisterfrage', 'fensterZu(true);meisterfrage(19)'], ['Werkstatt 99', 'fensterZu(true);nimmAuf("kristall",9);nimmAuf("glitzer",2);rucksackZeigen("werkstatt")'], ['Laden 99', 'fensterZu(true);ladenZeigen("ben")'], ['Pause 99', 'fensterZu(true);menueZeigen()'], ['Hilfe 99', 'fensterZu(true);hilfeZeigen()'], ['Kampf', 'fensterZu(true);spiel.kapitel=25;spiel.schritt=4;hinstellen(ich,50,14);D().hp=9;D().xp=200;nimmAuf("brot",2);gegnerUm("nimmersatt",50,14,1,4);gegnerUm("stoerer",50,14,3,4)']
];
function messen() {
  const a = [], W = innerWidth, H = innerHeight, sicht = (e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden', rollt = (e) => { for (let s = e.parentElement; s; s = s.parentElement) { const c = getComputedStyle(s); if (/auto|scroll/.test(c.overflowX + c.overflowY)) { return true; } } return false; };
  document.querySelectorAll('#welt button').forEach((e) => { if (!sicht(e)) { return; } const r = e.getBoundingClientRect(), t = (e.textContent.trim() || e.getAttribute('aria-label') || '').slice(0, 30); if (r.width < 43.5 || r.height < 43.5) { a.push('Knopf klein ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' ' + t); } if (!rollt(e) && (r.left < -1 || r.right > W + 1 || r.top < -1 || r.bottom > H + 1)) { a.push('ragt hinaus: ' + t); } if (e.scrollWidth > e.clientWidth + 2) { a.push('Text zu breit: ' + t); } });
  document.querySelectorAll('#welt p, #welt h1, #welt h2, #welt h3, #welt span, #welt b, #welt small').forEach((e) => { if (sicht(e) && e.clientWidth > 4 && e.scrollWidth > e.clientWidth + 3 && getComputedStyle(e).display !== 'inline' && !e.closest('.w-schilder,.w-hudname')) { a.push('Text ragt: ' + e.textContent.slice(0, 30)); } });
  document.querySelectorAll('.w-redekasten,.w-fenster,.w-startkasten,.w-werte,.w-ziel').forEach((e) => { if (!sicht(e)) { return; } const r = e.getBoundingClientRect(); if (r.width > W + 1 || r.left < -1 || r.right > W + 1) { a.push('Kasten zu breit: ' + e.className); } if (!e.classList.contains('w-startkasten') && (r.top < -1 || r.bottom > H + 1)) { a.push('Kasten zu hoch: ' + e.className); } }); return [...new Set(a)];
}
async function groessen() {
  let n = 0; await Promise.all(GROESSEN.map(async ([b, h]) => {
    const p = await seite(b, h, { ruhig: true }); await ev(p, 'stimmen.da=2;allesGesprochen=function(){return true}'); /* mit allen Knöpfen zum Vorlesen */
    for (const [name, tun] of SZENEN) { await ev(p, `(function(){${tun};sofortBild=true;schlaeft=false;for(var i=0;i<4;i++){simuliere(1/30);zeige(1/30)}document.querySelectorAll('.w-banner').forEach(function(e){e.parentNode.removeChild(e)})})()`); await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); (await p.evaluate(messen)).forEach((f) => melde(b + 'x' + h + ' ' + name + ': ' + f)); n++; if (process.env.BILDER) { await p.screenshot({ path: pfad.join(process.env.BILDER, b + '-' + name + '.png') }); } }
    await zu(p);
  })); console.log(`groessen: ${n} Ansichten auf ${GROESSEN.length} Bildschirmgrößen gemessen`);
}

/* ---------- vorlesen ---------- */
/* Ein kleiner Webserver: das Spiel und daneben die Stimmen, wie auf der echten Seite. ohne: diese Dateien fehlen */
async function webserver(spiel, ohne) {
  const s = http.createServer((q, r) => { const n = decodeURIComponent(q.url.split('?')[0]).slice(1), d = n ? pfad.join(__dirname, n) : spiel; if (n && (!/^stimmen(-ab15)?\/[\w-]+\.(json|mp3)$/.test(n) || !fs.existsSync(d) || (ohne && ohne.test(n)))) { r.statusCode = 404; r.end(); return; } r.setHeader('Content-Type', n ? (/json$/.test(n) ? 'application/json' : 'audio/mpeg') : 'text/html; charset=utf-8'); r.end(fs.readFileSync(d)); });
  await new Promise((r) => s.listen(0, '127.0.0.1', r)); s.adresse = 'http://127.0.0.1:' + s.address().port + '/'; return s;
}
async function vorlesen() {
  let n = 0; const soll = (gut, t) => { n++; if (!gut) { melde('Vorlesen: ' + t); } }, wo = {}, ORDNERNAMEN = ['stimmen', 'stimmen-ab15'];
  if (!ORDNERNAMEN.some((o) => fs.existsSync(pfad.join(__dirname, o)))) { console.log('vorlesen: übersprungen. Die Ordner stimmen und stimmen-ab15 fehlen, im ZIP sind sie nicht dabei. Sie liegen im Repository'); return; }
  for (const o of ORDNERNAMEN) {
    const lies = (x) => fs.readFileSync(pfad.join(__dirname, o, x)); if (!fs.existsSync(pfad.join(__dirname, o, 'liste.json'))) { melde('Vorlesen: Der Ordner ' + o + ' fehlt'); return; } const namen = ['LIZENZ.txt', 'liste.json'];
    for (const p of JSON.parse(lies('liste.json')).pakete) {
      const d = lies(p[0]); let ab = 0; namen.push(p[0]); for (let i = 3; i < p.length; i += 2) { if (d[ab] !== 0xFF || (d[ab + 1] & 0xE0) !== 0xE0) { melde('Vorlesen: ' + p[0] + ', Stück ' + p[i] + ' ist kein MP3'); } if (wo[p[i]]) { melde('Vorlesen: Satz doppelt: ' + p[i]); } wo[p[i]] = [0, 0, p[i + 1]]; ab += p[i + 1]; }
      soll(ab === d.length, p[0] + ' hat die falsche Länge'); soll(p[0].indexOf(createHash('sha256').update(d).digest('hex').slice(0, 8)) > 0, p[0] + ' passt nicht zu seinem Namen');
    }
    soll(fs.readdirSync(pfad.join(__dirname, o)).sort().join() === namen.sort().join(), 'Im Ordner ' + o + ' liegt etwas Fremdes'); soll(/Computer erzeugt/.test(lies('LIZENZ.txt')), 'Der Hinweis auf die Computerstimmen fehlt in ' + o);
  }
  const liste = JSON.parse(fs.readFileSync(pfad.join(__dirname, 'werkzeug', 'saetze.json'), 'utf8')), ohne = liste.filter((x) => !wo[x.k]); soll(!ohne.length && liste.length === Object.keys(wo).length, 'werkzeug/saetze.json und die Pakete passen nicht zusammen, es fehlt ' + (ohne[0] || { t: 'ein Eintrag in der Liste' }).t); liste.forEach((x) => { if (x.s !== 'e' && KAMPFWORT.test(x.t)) { melde('Vorlesen: Im Ordner der Kinderseite geht es ums Kämpfen: ' + x.t); } });
  /* Das WordPress-Plugin holt die Stimmen aus einem bestimmten Commit. Liegen dort genau diese Dateien? */
  const nummer = (fs.readFileSync(pfad.join(__dirname, 'wordpress', 'stimmen-quelle.txt'), 'utf8').match(/\/zip\/([0-9a-f]{40})\s*$/) || [])[1]; soll(nummer, 'In wordpress/stimmen-quelle.txt steht kein Commit');
  if (nummer) { let dort = null; try { dort = execFileSync('git', ['ls-tree', '-r', '--name-only', nummer, '--'].concat(ORDNERNAMEN), { cwd: __dirname, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim().split('\n').sort().join(); } catch (e) { console.log('  Hinweis: Ohne Git lässt sich nicht prüfen, ob das Plugin die richtigen Stimmen holt'); } if (dort !== null) { soll(dort === ORDNERNAMEN.flatMap((o) => fs.readdirSync(pfad.join(__dirname, o)).map((x) => o + '/' + x)).sort().join(), 'Das Plugin holt alte Stimmen. In wordpress/stimmen-quelle.txt die Nummer des neuesten Commits mit Stimmen eintragen'); } }
  /* Ein Roboter spielt alles durch und zählt, zu welchen Sätzen es keine Aufnahme gibt */
  const fehlt = {}; let da = 0;
  const abdeckung = Promise.all(nur(['k', 'g', 'e']).flatMap((s) => [0, 1, 2, 3].map(async (i) => {
    const p = await seite(900, 640, { saat: 4711 + i }); await p.click('text=Neues Abenteuer'); await p.click('.w-alter-' + s); await p.click('.w-insel-' + i);
    await ev(p, `(function(){stimmen.wo=${JSON.stringify(wo)};stimmen.da=2;window.__vor={da:0,fehlt:{}};vorlesen=function(l){inSaetzen(l).forEach(function(q){if(gibtStimme(q[0],q[1])){__vor.da++}else{__vor.fehlt[(q[0]||'erzählt')+': '+q[1]]=1}})};dazuLesen=vorlesen;schweig=function(){};spiel.vorlesen=true})()`); await p.click('text=Los geht'); await ev(p, ROBOTER); await ev(p, ANTWORTEN);
    for (let j = 0; j < 900; j++) { if (await ev(p, `(function(){window.__robot.stop=function(){return false};for(var i=0;i<4;i++){spiel.vorlesen=true;window.__robot.takt();for(var j=0;j<4;j++){simuliere(1/30)}lichtNachholen();leseStand.t=0;leseTick(0)}return spiel.insel!==${i}||(!!D().urkunde4&&!fensterOffen&&!redeOffen)})()`)) { break; } }
    const v = await ev(p, '__vor'); da += v.da; Object.assign(fehlt, v.fehlt); await zu(p);
  })));
  const spur = "(function(){window.__spur=[];var a=stueckLiest,g=geraetLiest;stueckLiest=function(l,t,d){__spur.push('Aufnahme '+t[1]);return a(l,t,d)};geraetLiest=function(l,t){__spur.push('Gerät '+t[1]);return g(l,t)}})()", bis = async (p, t, s) => { for (let i = 0; i < s * 5; i++) { if (await ev(p, t)) { return true; } await pause(p, 200); } return false; };
  await Promise.all([abdeckung,
    (async () => { /* Kinderseite mit Stimmen: Zwick spricht sofort, Fenster und Ziele werden gelesen, Zumachen bringt ihn zum Schweigen */
      const s = await webserver(KINDERPROBE), p = await seite(900, 640, { adresse: s.adresse, laeuft: 1 }); soll(await bis(p, 'stimmen.da===2', 5), 'Die Liste wird nicht geladen'); soll(await ev(p, 'STIMMENORT.join()') === 'stimmen/', 'Die Kinderseite sucht die Stimmen ab 15'); await p.click('text=Neues Abenteuer'); await p.click('.w-alter-k'); await p.click('.w-insel-0');
      soll(/Töne an/.test(await p.locator('.w-figurwahl').innerText()) && /Vorlesen an/.test(await p.locator('.w-figurwahl').innerText()), 'Für die Jüngsten sind Töne und Vorlesen nicht an'); await ev(p, spur); await p.click('text=Los geht'); soll(await bis(p, '__spur.length>2', 15), 'Nach 15 Sekunden erst ' + await ev(p, '__spur.length') + ' Sätze'); soll(!(await ev(p, '__spur.join()')).match(/Gerät/), 'Zu Beginn fehlt eine Aufnahme: ' + await ev(p, '__spur.join(" / ")')); soll(await p.locator('.w-lesen').count() === 1, 'Im Gespräch fehlt der Knopf zum Vorlesen');
      const dran = () => p.evaluate(() => [].map.call(document.querySelectorAll('.w-dran'), (e) => e.textContent).join()); await ev(p, "rede([['zwick','','Ich bin Zwick. Dein Floß ist leider Kleinholz.']])"); soll(await bis(p, "!!document.querySelector('.w-satz.w-dran')", 5), 'Der gelesene Satz leuchtet nicht'); await ev(p, "frage('mila','froh','Oh, hallo!',[['Tauschen',function(){}],['Tschüss!',function(){}]])"); const knoepfe = []; for (let i = 0; i < 40 && !(await ev(p, '!liest')); i++) { const d = await dran(); if (d && knoepfe[knoepfe.length - 1] !== d) { knoepfe.push(d); } await pause(p, 120); } soll(knoepfe.join('|') === 'Oh, hallo!|Tauschen|Tschüss!', 'Beim Lesen leuchtet das Falsche: ' + knoepfe.join('|')); soll(!(await dran()), 'Nach dem Lesen leuchtet noch etwas');
      await ev(p, 'redeZu()'); soll(await ev(p, '!liest||!liest.stopp'), 'Zwick redet nach dem Zumachen weiter'); await ev(p, '__spur=[];leseStand.ziel=(zielJetzt()||{}).text;hilfeZeigen()'); soll(await bis(p, '__spur.length>1', 8) && /So wird gespielt/.test(await ev(p, '__spur[0]')), 'Das Hilfefenster wird nicht gelesen'); soll(await p.locator('.w-lautlesen').isVisible(), 'Im Fenster fehlt der Knopf zum Vorlesen'); await p.click('.w-schliessen'); soll(await ev(p, '!liest'), 'Nach dem Fenster wird weitergelesen');
      await ev(p, "spiel.vorlesen=false;__spur=[];rede([['mila','froh','Hallo!']])"); await pause(p, 600); soll(!(await ev(p, '__spur.length')), 'Trotz Ausschalten wird gelesen'); await zu(p); s.close();
    })(),
    (async () => { /* Volle Fassung: Musik spielt, wird beim Lesen leiser und lässt sich abschalten */
      const s = await webserver(PROBE), p = await seite(900, 640, { adresse: s.adresse, laeuft: 1 }); await bis(p, 'stimmen.da===2', 5); await p.click('text=Neues Abenteuer'); await p.click('.w-alter-e'); await p.click('.w-insel-0'); soll(/Vorlesen aus/.test(await p.locator('.w-figurwahl').innerText()), 'Für Erwachsene ist Vorlesen von selbst an'); await p.click('text=Los geht'); await ev(p, 'redeZu()');
      soll(await bis(p, 'mu&&mu.satz&&mu.aus.gain.value>MUSIK_LAUT*0.8', 12), 'Die Musik fängt nicht an'); await ev(p, "vorlesen([['zwick','Dein Floß ist leider Kleinholz. Aber keine Sorge: Auf der Muschelinsel hilft man sich.']])"); await pause(p, 1500); soll(await ev(p, 'mu.aus.gain.value<MUSIK_LAUT*0.5'), 'Beim Lesen wird die Musik nicht leiser'); await ev(p, 'schweig()'); soll(await bis(p, 'mu.aus.gain.value>MUSIK_LAUT*0.8', 6), 'Nach dem Lesen bleibt die Musik leise');
      await ev(p, 'menueZeigen()'); await p.click('text=Musik ausschalten'); soll(await bis(p, 'mu.aus.gain.value<0.01', 5), 'Die Musik lässt sich nicht abschalten'); soll(await ev(p, "wunsch('musik',true)===false&&laut"), 'Der Wunsch ohne Musik wird nicht gemerkt'); await ev(p, 'menueZeigen()'); await p.click('text=Töne ausschalten'); await ev(p, 'menueZeigen()'); soll(await p.locator('.w-menue >> text=Musik').count() === 0, 'Ohne Töne steht die Musik noch im Menü'); await zu(p); s.close();
    })(),
    ...[[/liste/, 'ohne den Ordner', -1], [/mp3$/, 'ohne die Pakete', 2]].map(async ([ohne, name, stand]) => { /* Fehlt etwas, läuft das Spiel trotzdem */
      const s = await webserver(PROBE, ohne), p = await seite(900, 640, { adresse: s.adresse, laeuft: 1 }); soll(await bis(p, 'stimmen.da===' + stand, 5), name + ': falscher Stand ' + await ev(p, 'stimmen.da')); await p.click('text=Neues Abenteuer'); await p.click('.w-alter-k'); await p.click('.w-insel-0'); soll((await p.locator('.w-figurwahl >> text=/^Vorlesen/').count() === 1) === (stand === 2), name + ': Schalter zum Vorlesen passt nicht'); await p.click('text=Los geht');
      soll(await p.locator('.w-rede .w-knopf').first().isVisible(), name + ': kein Gespräch'); soll(await bis(p, '!liest', 10), name + ': Das Vorlesen bleibt hängen'); for (let i = 0; i < 6 && await p.locator('.w-rede .w-knopf').count(); i++) { await p.locator('.w-rede .w-knopf').first().click(); await pause(p, 150); } soll(!(await ev(p, '!!redeOffen')), name + ': Das Gespräch geht nicht zu Ende'); await zu(p); s.close();
    })
  ]);
  const l = Object.keys(fehlt), quote = da / Math.max(1, da + l.length); soll(quote > 0.97, 'Nur zu ' + Math.round(quote * 100) + ' Prozent der Sätze gibt es Aufnahmen');
  console.log(`vorlesen: ${n} Prüfungen, ${Object.keys(wo).length} Aufnahmen, zu ${(quote * 100).toFixed(1)} Prozent der gelesenen Sätze gibt es eine${l.length ? '. Es fehlen ' + l.length + ', zum Beispiel ' + l.slice(0, process.env.LAUT ? 99 : 4).join(' / ') : ''}`);
}

(async () => {
  const teile = { daten, insel, geschichte, speichern, affe, kind, kampf, kinderseite, vorlesen, hausbau, frei, perlen, sterne, klicks, bedienung, groessen }, wunsch = process.argv.slice(2), falsch = wunsch.filter((w) => !teile[w]);
  if (falsch.length) { console.log('Unbekannter Teil: ' + falsch.join(', ') + '. Es gibt: ' + Object.keys(teile).join(', ')); process.exit(2); }
  execFileSync('python3', [pfad.join(__dirname, 'bauen_welt.py')]); execFileSync('python3', [pfad.join(__dirname, 'bauen_welt.py'), '--probe', PROBE]); execFileSync('python3', [pfad.join(__dirname, 'bauen_welt.py'), '--probe', KINDERPROBE, 'kinderseite']); browser = await chromium.launch();
  const los = wunsch.length ? wunsch : Object.keys(teile), tu = async (t) => { try { await teile[t](); } catch (e) { platzFrei(); melde(t + ' abgebrochen: ' + String(e.message).split('\n').slice(0, 4).join(' ').slice(0, 300) + ' ' + ((String(e.stack).match(/pruefen_welt\.js:\d+/) || [''])[0])); } };
  /* Echte Klicks brauchen flüssige Bilder, deshalb laufen diese Teile vor den anderen */
  const echt = ['bedienung', 'frei', 'perlen', 'sterne', 'vorlesen'];
  await Promise.all(los.filter((t) => echt.indexOf(t) >= 0).map(tu)); await Promise.all(los.filter((t) => echt.indexOf(t) < 0).map(tu));
  await browser.close(); fs.rmSync(ORDNER, { recursive: true, force: true }); console.log(fehler.length ? fehler.length + ' Fehler' : 'Alles in Ordnung'); process.exit(fehler.length ? 1 : 0);
})();
