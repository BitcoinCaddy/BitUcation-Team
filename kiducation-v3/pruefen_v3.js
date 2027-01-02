#!/usr/bin/env node
/* Prüfprogramm für KidUcation v3.

     node pruefen_v3.js                     prüft alles, dauert etwa eine Minute
     node pruefen_v3.js codes rundgang      prüft nur die genannten Teile

   Teile: inhalte, codes, karten, kisten, drucken, elternseite, rundgang. Braucht python3 und Playwright mit Chromium.
   Der Rundgang tippt sich zufällig durch jedes Spiel und schaut nach jedem Tippen: Ragt etwas hinaus? Ist ein Knopf zu klein?
   Überlappen sich Knöpfe? Geht der Tastaturfokus verloren? Steht irgendwo undefined? */
'use strict';
const fs = require('fs'), os = require('os'), pfad = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const ORDNER = fs.mkdtempSync(pfad.join(os.tmpdir(), 'kiducation-')), PROBE = pfad.join(ORDNER, 'probe.html'), FERTIG = pfad.join(__dirname, 'fertig', 'index.html');
const GROESSEN = [[1100, 900], [768, 1024], [844, 390], [360, 740], [320, 568]];
const fehler = [], melde = (t) => { fehler.push(t); console.log('  FEHLER ' + t); };
let browser;

async function seite(breite, hoehe, datei, schnell) {
  const p = await (await browser.newContext({ viewport: { width: breite, height: hoehe } })).newPage();
  p.setDefaultTimeout(8000);
  p.on('pageerror', (e) => melde('Skriptfehler: ' + String(e.stack || e).slice(0, 300)));
  p.on('console', (m) => { if (m.type() === 'error') { melde('Konsole: ' + m.text()); } });
  p.on('request', (r) => { if (!/^(file|data|about|blob):/.test(r.url())) { melde('Externe Anfrage: ' + r.url()); } });
  if (schnell) { await p.addInitScript(() => { const o = window.setTimeout; window.setTimeout = (f, t, ...a) => o(f, Math.min(t || 0, 4), ...a); }); }
  await p.goto('file://' + (datei || PROBE));
  return p;
}
const zu = (p) => p.context().close();

/* ---------- inhalte: Fragen, Antworten, Bilder ---------- */
/* Alle Skripte teilen sich einen Namensraum: Gibt es einen Namen zweimal, überschreibt das spätere Skript still das frühere */
function doppelteNamen() {
  const ordner = pfad.join(__dirname, 'quelle', 'js'), wo = {};
  fs.readdirSync(ordner).filter((d) => /\.js$/.test(d)).forEach((d) => { (fs.readFileSync(pfad.join(ordner, d), 'utf8').match(/^(?:var|function) +[\w$]+/gm) || []).forEach((z) => { const n = z.split(/ +/)[1]; (wo[n] = wo[n] || []).push(d); }); });
  Object.keys(wo).filter((n) => wo[n].length > 1).forEach((n) => melde('Name doppelt vergeben: ' + n + ' in ' + wo[n].join(' und ')));
}
async function inhalte() {
  doppelteNamen();
  const p = await seite(1100, 900);
  const r = await p.evaluate(() => {
    const K = window.__kid, m = [], orte = new Set(), fragen = new Set(); let n = 0;
    const antworten = (q, w) => {
      if (q[1].length < 2 || new Set(q[1]).size !== q[1].length) { m.push('Antworten doppelt oder zu wenige: ' + w); }
      if (!q[2]) { m.push('Erklärung fehlt: ' + w); }
      q[1].concat((q[4] || []).map((b) => b + '|')).forEach((a) => { if (a.indexOf('|') > 0 && !K.BILD[a.split('|')[0]]) { m.push('Bild fehlt: ' + a + ' in ' + w); } });
    };
    K.E.forEach((e, i) => {
      ['ort', 'titel', 'kurz', 'spielname', 'mach'].forEach((s) => { if (!e[s]) { m.push('Ort ' + (i + 1) + ' ohne ' + s); } });
      if (e.fragen.length !== 2) { m.push('Ort ' + (i + 1) + ': nicht zwei Fragen zum Weiterdenken'); }
      ['k', 'g'].forEach((s) => e.raetsel[s].forEach((q) => { orte.add(q[0]); antworten(q, 'Ort ' + (i + 1) + s + ': ' + q[0]); n++; }));
      if (!K.SPIEL[i]) { m.push('Spiel ' + (i + 1) + ' fehlt'); }
    });
    if (K.TRUHE.length !== K.E.length) { m.push('Schatzkiste: ' + K.TRUHE.length + ' Einträge für ' + K.E.length + ' Orte'); }
    K.TRUHE.forEach((t, i) => ['alle', 'k', 'g'].forEach((s) => t[s].forEach((q) => {
      const w = 'Kiste ' + (i + 1) + s + ': ' + q[0]; antworten(q, w); n++;
      if (fragen.has(q[0])) { m.push('Frage doppelt: ' + w); } fragen.add(q[0]);
      if (orte.has(q[0])) { m.push('Frage gibt es schon an einem Ort: ' + w); }
    })));
    return { m, n, orte: K.E.length, gebiete: K.INSELN.length, kiste: fragen.size, witze: K.WITZE.length, woerter: K.WOERTER.length };
  });
  r.m.forEach(melde);
  console.log(`inhalte: ${r.gebiete} Gebiete, ${r.orte} Orte, ${r.n} Fragen, davon ${r.kiste} nur für die Kisten, ${r.witze} Witze, ${r.woerter} Geldwörter`);
  await zu(p);
}

/* ---------- codes: alte und neue Bildercodes ---------- */
/* So rechnete v2.0. Codes von damals müssen immer gelten */
const CODES_V2 = 'function pruefzahl(n){return(n*11+7)%32}function pruefzahl2(n){return(n*2+17)%61}function bits(f,a,b){var n=0,i;for(i=a;i<b;i++)if(f[i])n+=1<<(i-a);return n}' +
  'function code(f,alt){var n,v;if(!bits(f,6,12)){n=alt*64+bits(f,0,6);v=n*32+pruefzahl(n);return[v>>9&7,v>>6&7,v>>3&7,v&7]}n=alt*4096+bits(f,0,12);v=524288+n*64+pruefzahl2(n);return[v>>16&15,v>>12&15,v>>8&15,v>>4&15,v&15]}return code;';
async function codes() {
  const p = await seite(1100, 900);
  const r = await p.evaluate((quelle) => {
    const K = window.__kid, S = K.S, alt = new Function(quelle)(), m = [];
    const setze = (n, st) => { S.stufe = st; S.fertig = K.nullen().map((_, i) => Math.floor(n / Math.pow(2, i)) % 2); };
    const stand = () => S.fertig.reduce((a, b, i) => a + (b ? Math.pow(2, i) : 0), 0) + S.stufe;
    const hin = (n, st) => { setze(n, st); const c = K.macheCode(); setze(0, 'k'); return K.leseCode(c.slice()) && stand() === n + st ? c : null; };
    let a = 0, b = 0, unbemerkt = 0, versuche = 0;
    ['k', 'g'].forEach((st) => { for (let n = 0; n < 4096; n++) { const c = hin(n, st); if (!c || c.join() !== alt(K.nullen().map((_, i) => n >> i & 1), st === 'g' ? 1 : 0).join()) { a++; } } });
    for (let z = 0; z < 60000; z++) { const n = Math.floor(Math.random() * (z % 2 ? 262144 : 16777216)); if (!hin(n, z % 3 ? 'k' : 'g')) { b++; } }
    for (let z = 0; z < 800; z++) {
      const c = hin((z % 2 ? 131072 : 8388608) + Math.floor(Math.random() * 131072), 'k');
      c.forEach((alt2, i) => { for (let q = 0; q < 24; q++) { if (q !== alt2) { const d = c.slice(); d[i] = q; versuche++; if (K.leseCode(d)) { unbemerkt++; } } } });
      for (let i = 0; i < c.length - 1; i++) { if (c[i] !== c[i + 1]) { const d = c.slice(); d[i] = c[i + 1]; d[i + 1] = c[i]; versuche++; if (K.leseCode(d)) { unbemerkt++; } } }
    }
    if (a) { m.push(a + ' Codes aus v2.0 gelten nicht mehr'); } if (b) { m.push(b + ' neue Codes kommen falsch zurück'); } if (unbemerkt) { m.push(unbemerkt + ' Tippfehler in langen Codes bleiben unbemerkt'); }
    return { m, versuche };
  }, CODES_V2);
  r.m.forEach(melde); console.log(`codes: 8192 Stände aus v2.0, 60000 neue Stände, ${r.versuche} Tippfehler geprüft`);
  await zu(p);
}

/* ---------- karten: die fertige Datei mit echten Klicks bereisen ---------- */
async function karten() {
  for (const [b, h, ruhig] of [[1100, 800, false], [360, 740, false], [1100, 800, true]]) {
    const p = await seite(b, h, FERTIG), B = p.locator('#bitu-kid-buehne'); if (ruhig) { await p.emulateMedia({ reducedMotion: 'reduce' }); }
    const offen = await p.evaluate(() => Object.keys(window).filter((k) => /kid|INSEL|BILD|SPIEL/.test(k))); if (offen.length) { melde('Die fertige Datei gibt Namen nach außen: ' + offen); }
    await B.getByRole('button', { name: /6 bis 9 Jahre/ }).click();
    const orte = new Set();
    for (const ziel of ['Papageieninsel', 'Schildkröteninsel', 'Sternenwelt', null]) {
      await B.locator('.kid-lupenknopf').waitFor(); await p.waitForTimeout(ruhig ? 50 : 200);
      (await B.locator('.kid-ort-name').allInnerTexts()).filter((t) => /^\d/.test(t.trim())).forEach((t) => orte.add(t.replace(/\s+/g, ' ')));
      if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) { melde('Karte zu breit bei ' + b); }
      if (ziel) { await B.locator('.kid-faehre').filter({ hasText: ziel }).click(); await p.waitForTimeout(ruhig ? 100 : 3300); }
    }
    if (orte.size !== 24) { melde('Auf den Karten sind nur ' + orte.size + ' Orte zu sehen'); }
    await B.locator('.kid-lupenknopf').click(); await p.waitForTimeout(ruhig ? 100 : 1300);
    const g = await B.locator('.kid-gebiet').count(); if (g !== 4) { melde('Gesamtkarte zeigt ' + g + ' Gebiete'); }
    await B.locator('.kid-gebiet1').click(); await p.waitForTimeout(ruhig ? 100 : 1300);
    if (!(await B.innerText()).includes('Saftstand')) { melde('Hineinzoomen in die Papageieninsel klappt nicht'); }
    await zu(p);
  }
  console.log('karten: alle Gebiete bereist, 24 Orte sichtbar, Gesamtkarte auf und zu, auch mit reduzierter Bewegung');
}

/* ---------- kisten: jede Schatzkiste zweimal öffnen ---------- */
async function kisten() {
  await Promise.all([[1100, 900], [360, 740]].map(async ([b, h]) => {
    const p = await seite(b, h, null, true), B = p.locator('#bitu-kid-buehne');
    for (let ins = 0; ins < 4; ins++) {
      for (const st of ['k', 'g']) {
        const gesehen = new Set();
        for (let runde = 0; runde < 2; runde++) {
          await p.evaluate(([ins, st]) => { const K = window.__kid; K.S.stufe = st; K.S.gewaehlt = true; K.S.insel = ins; for (let i = ins * 6; i < ins * 6 + 6; i++) { K.S.fertig[i] = 1; } K.zeige('kiste'); }, [ins, st]);
          for (let nr = 0; nr < 5; nr++) {
            const d = await p.evaluate(() => { const f = document.querySelector('#bitu-kid-buehne .kid-frage').textContent, l = [].concat(...window.__kid.TRUHE.map((t) => t.alle.concat(t.k, t.g))), q = l.find((x) => x[0] === f), a = q[1][0].replace(/^.*\|/, ''); return { f, breit: document.documentElement.scrollWidth > innerWidth, nr: [...document.querySelectorAll('#bitu-kid-buehne .kid-wahl button')].findIndex((k) => k.textContent.trim() === a) }; });
            if (d.breit) { melde('Kiste zu breit bei ' + b + ': ' + d.f); } if (gesehen.has(d.f)) { melde('Kiste wiederholt schon in Runde 2: ' + d.f); } gesehen.add(d.f);
            await B.locator('.kid-wahl button').nth(d.nr).click(); await B.locator('.kid-reihe .kid-knopf').last().click();
          }
          await B.getByRole('button', { name: /Auflösung/ }).click();
        }
      }
    }
    await zu(p);
  }));
  console.log('kisten: 16 Kisten je Bildschirmgröße geöffnet, keine Frage kam in Runde 2 wieder');
}

/* ---------- drucken: Urkunden, Arbeitsblätter, Werbeplakat und Inselgeld als echtes PDF ---------- */
const seitenzahl = (pdf) => (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
async function drucken() {
  const p = await seite(1000, 900); let n = 0;
  const druck = async (name, tun, arg, von = p) => {
    const [w] = await Promise.all([von.waitForEvent('popup'), von.evaluate(tun, arg)]); w.on('dialog', (d) => { melde('Eingabe wird als Code ausgeführt: ' + name); d.dismiss(); });
    await w.evaluate(() => document.fonts.ready); await w.waitForTimeout(60);
    if (!(await w.evaluate(() => [...document.fonts].some((f) => f.status === 'loaded')))) { melde(name + ' druckt ohne Hausschrift'); }
    const s = seitenzahl(await w.pdf({ preferCSSPageSize: true, printBackground: true })); if (s !== 1) { melde(name + ' braucht ' + s + ' Seiten'); } n++; await w.close();
  };
  for (const st of ['k', 'g']) { for (const ins of [0, 1, 2, 3, -1]) { await druck('Urkunde ' + ins + st, ([ins, st]) => { window.__kid.S.stufe = st; window.__kid.urkunde(ins ? 'WWWWWWWWWWWWWW WWWWWWWWWWWWWWW' : '<img src=x onerror=alert(1)>', ins); }, [ins, st]); } }
  for (let i = 0; i < 24; i++) { await druck('Arbeitsblatt ' + (i + 1), (i) => window.__kid.arbeitsblatt(i), i); }
  await zu(p);
  /* Werbeplakat (Ort 9) und Inselgeld (Ort 11) lassen sich erst drucken, wenn das Spiel geschafft ist */
  const q = await seite(1100, 900, null, true); await q.evaluate(rundgangHilfe);
  for (const [i, was] of [[8, 'Werbeplakat'], [10, 'Inselgeld']]) {
    for (const st of ['k', 'g']) {
      if (!(await q.evaluate(([i, st]) => window.__nurSpiel(i, st), [i, st]))) { melde(was + ' ' + st + ': Spiel nicht zu Ende gebracht'); continue; }
      await druck(was + ' ' + st, () => [...document.querySelectorAll('#bitu-kid-buehne button')].find((b) => /drucken$/i.test(b.textContent.trim())).click(), null, q);
    }
  }
  console.log('drucken: ' + n + ' Druckfenster geprüft, jedes soll genau eine A4-Seite füllen'); await zu(q);
}

/* ---------- rundgang: jeder Ort, beide Altersstufen, fünf Bildschirmgrößen ---------- */
function rundgangHilfe() {
  const K = window.__kid, B = document.getElementById('bitu-kid-buehne'), W = document.getElementById('bitu-kid-wrap'), funde = new Map(); let wo = '';
  const fund = (art, was) => { const k = art + ': ' + was; if (!funde.has(k)) { funde.set(k, wo); } };
  const name = (e) => (e.textContent.trim() || e.getAttribute('aria-label') || e.tagName).slice(0, 46), sicht = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const warte = (ms) => new Promise((r) => setTimeout(r, ms)), kurz = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });
  function schau() {
    if (document.documentElement.scrollWidth > innerWidth) { fund('Seite zu breit', document.documentElement.scrollWidth + ' statt ' + innerWidth); }
    const rand = W.getBoundingClientRect().right + 1, kn = [...W.querySelectorAll('button')].filter(sicht), ka = kn.map((b) => b.getBoundingClientRect());
    kn.forEach((b, i) => {
      const r = ka[i]; if (r.height < 43.5 || r.width < 43.5) { fund('Knopf zu klein', name(b) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); }
      if (r.right > rand) { fund('Knopf ragt hinaus', name(b)); } if (b.scrollWidth > b.clientWidth + 2) { fund('Text ragt aus dem Knopf', name(b)); }
      for (let j = i + 1; j < kn.length; j++) { const q = ka[j]; if (Math.min(r.right, q.right) - Math.max(r.left, q.left) > 6 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > 6) { fund('Knöpfe überlappen', name(b) + ' / ' + name(kn[j])); } }
    });
    B.querySelectorAll('.kid-feld, .kid-antwort, .kid-text, .kid-sortkarte, .kid-frage, h4, p, td, th, label').forEach((e) => { if (sicht(e) && e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 2 && getComputedStyle(e).display !== 'inline') { fund('Text ragt hinaus', name(e)); } });
    const t = B.innerText.match(/.{0,30}(undefined|NaN|\[object|\bnull\b).{0,30}/); if (t) { fund('Kaputter Text', t[0]); }
  }
  async function klick(b) {
    const t = name(b); b.focus({ preventScroll: true }); b.click(); await kurz();
    for (let z = 0; z < 6 && document.activeElement === document.body; z++) { await warte(4); } if (document.activeElement === document.body) { fund('Fokus verloren nach', t); }
    schau();
  }
  const knoepfe = () => [...B.querySelectorAll('button')].filter((b) => !b.disabled && sicht(b) && !b.closest('.kid-schritte') && !b.classList.contains('kid-hoeren') && !/(^| )drucken$/i.test(b.textContent.trim()));
  const haupt = (b) => b.classList.contains('kid-knopf') && !b.classList.contains('kid-hell');
  async function spiel() {
    const oft = {};
    for (let n = 0, leer = 0; n < 4000;) {
      if (B.querySelector('.kid-weiter')) { return n; }
      const test = [...B.querySelectorAll('button')].find((b) => /Sonnensturm testen/.test(b.textContent));
      if (test) { /* Ort 19 löst der Zufall nicht: Netz gezielt bauen */
        const s = (i) => B.querySelectorAll('.kid-netz button')[i]; await klick([...B.querySelectorAll('button')].find((b) => /Alle Strahlen weg/.test(b.textContent)));
        for (const [a, c] of [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 5]].concat(K.S.stufe === 'g' ? [[0, 3], [1, 4], [2, 5]] : [])) { await klick(s(a)); await klick(s(c)); }
        await klick(test); await klick(knoepfe().find((b) => /Braucht man einen Chef/.test(b.textContent))); n += 20; continue;
      }
      /* Zahlen einstellen dauert mit Zufall ewig: dem Hinweis folgen, wie ein Kind es täte */
      const rat = /noch zu wenig/.test(B.innerText) ? '+' : /das ist zu viel/.test(B.innerText) ? '−' : '', regler = rat && knoepfe().find((b) => b.textContent.trim() === rat), fertig = rat && knoepfe().find((b) => /^Fertig/.test(b.textContent.trim()));
      if (regler && fertig) { await klick(regler); await klick(fertig); n += 2; continue; }
      const kn = knoepfe(); if (!kn.length) { if (leer++ > 500) { return -1; } await warte(4); continue; } leer = 0;
      B.querySelectorAll('input:not([disabled])').forEach((e) => { if (Math.random() < 0.3) { e.value = e.type === 'range' ? +e.min + Math.random() * (e.max - e.min) : 'Tim <b>&amp;'; ['input', 'change'].forEach((a) => e.dispatchEvent(new Event(a, { bubbles: true }))); } });
      const gew = kn.map((b) => (haupt(b) ? 3 : 1) / (1 + (oft[b.textContent] || 0) * 0.15)); let r = Math.random() * gew.reduce((a, c) => a + c, 0), j = 0; while ((r -= gew[j]) > 0 && j < kn.length - 1) { j++; }
      oft[kn[j].textContent] = (oft[kn[j].textContent] || 0) + 1; await klick(kn[j]); if (++n % 5 === 0) { await warte(0); }
    }
    return -2;
  }
  window.__rundgang = async (i, st) => {
    K.S.stufe = st; K.S.gewaehlt = true; K.S.fertig = K.nullen(); K.S.weit = K.nullen(); const ort = 'Ort ' + (i + 1) + st + ', ';
    wo = ort + 'Geschichte'; K.zeigeOrt(i, 0); schau(); for (let w; (w = knoepfe().find((b) => b.textContent.trim() === 'Weiter'));) { await klick(w); }
    wo = ort + 'Spiel'; await klick(knoepfe().find((b) => /^Zum Spiel/.test(b.textContent))); if (await spiel() < 0) { fund('Spiel nicht zu Ende gebracht', B.innerText.slice(0, 120)); return; }
    schau(); wo = ort + 'Rätsel'; await klick(B.querySelector('.kid-weiter button'));
    for (let z = 0; z < 300 && !K.S.fertig[i]; z++) { const kn = knoepfe(); await klick(kn.find(haupt) || kn[Math.floor(Math.random() * kn.length)]); }
    wo = ort + 'Mitmachen'; schau(); if (!K.S.fertig[i] || !B.querySelector('.kid-stempel')) { fund('Ort nicht geschafft', ort); }
  };
  window.__nurSpiel = async (i, st) => { K.S.stufe = st; K.S.gewaehlt = true; K.S.fertig = K.nullen(); K.S.weit = K.nullen(); K.zeigeOrt(i, 1); return await spiel() >= 0; };
  window.__funde = () => [...funde].map(([k, v]) => k + ' (' + v + ')');
}
async function rundgang() {
  const auftraege = []; GROESSEN.forEach((g) => { for (let i = 0; i < 24; i += 4) { auftraege.push([g[0], g[1], i]); } });
  let n = 0; const anfang = Date.now();
  await Promise.all(Array.from({ length: Math.max(2, Math.min(4, os.cpus().length)) }, async () => {
    for (let a; (a = auftraege.shift());) {
      const p = await seite(a[0], a[1], null, true); await p.evaluate(rundgangHilfe);
      for (let i = a[2]; i < a[2] + 4; i++) { for (const st of ['k', 'g']) { await p.evaluate(([i, st]) => window.__rundgang(i, st), [i, st]); n++; } }
      (await p.evaluate(() => window.__funde())).forEach((f) => melde(a[0] + 'x' + a[1] + ' ' + f)); await zu(p);
    }
  }));
  console.log(`rundgang: ${n} Durchgänge (24 Orte, 2 Altersstufen, ${GROESSEN.length} Größen) in ${Math.round((Date.now() - anfang) / 1000)} s`);
}

/* ---------- elternseite: Seite für Eltern und Schulen ---------- */
async function elternseite() {
  const bau = require('./elternseite_v3.js'), html = await bau.baue(bau.PDF), datei = pfad.join(ORDNER, 'eltern.html'), blaetter = pfad.join(__dirname, 'arbeitsblaetter'), fertig = pfad.join(__dirname, 'fertig', 'elternseite.html');
  const ohneOrdner = (s) => s.replace(/https:\/\/[^"]*\/(?=kiducation-)/g, '');
  if (!fs.existsSync(fertig) || ohneOrdner(fs.readFileSync(fertig, 'utf8')) !== ohneOrdner(html)) { melde('fertig/elternseite.html ist veraltet. Bitte node elternseite_v3.js ausführen'); }
  const namen = [...new Set(html.split(bau.PDF).slice(1).map((s) => s.split('"')[0]))];
  namen.filter((n) => !fs.existsSync(pfad.join(blaetter, n))).forEach((n) => melde('Elternseite verlinkt ' + n + ', die Datei fehlt aber in arbeitsblaetter'));
  fs.readdirSync(blaetter).filter((n) => !namen.includes(n)).forEach((n) => melde('Auf der Elternseite fehlt der Link zu ' + n));
  fs.writeFileSync(datei, bau.vorschau(html, bau.PDF).split('../arbeitsblaetter/').join('file://' + blaetter + '/'));
  const groessen = [1280, 820, 390, 320];
  await Promise.all(groessen.map(async (b) => {
    const p = await seite(b, 800, datei);
    const m = await p.evaluate(async () => {
      const m = [], w = document.querySelector('#bitu-eltern-wrap'), da = (s) => [...w.querySelectorAll(s)];
      da('details').forEach((d) => { d.open = true; }); await document.fonts.ready;
      for (const b of da('img')) { b.scrollIntoView(); await b.decode().catch(() => m.push('Bild lädt nicht: ' + b.src)); }
      if (document.documentElement.scrollWidth > innerWidth) { m.push('ist breiter als der Schirm'); }
      da('*').filter((e) => !e.closest('svg') && !e.matches('.el-nurvorlesen') && e.getBoundingClientRect().right > innerWidth + 1).slice(0, 3).forEach((e) => m.push('ragt hinaus: ' + (e.className || e.tagName)));
      da('a.el-pdf, a.el-knopf, summary').filter((e) => e.getBoundingClientRect().height < 44).forEach((e) => m.push('zu klein zum Tippen: ' + e.textContent.trim()));
      da('a[target="_blank"]').filter((a) => a.rel !== 'noopener noreferrer').forEach((a) => m.push('rel fehlt: ' + a.href));
      da('a[href^="#"]').filter((a) => !/^#elementor-action/.test(a.getAttribute('href')) && !document.getElementById(a.getAttribute('href').slice(1))).forEach((a) => m.push('Sprungziel fehlt: ' + a.getAttribute('href')));
      if (da('.el-orte li').length !== 24) { m.push(da('.el-orte li').length + ' statt 24 Orte'); }
      return m;
    });
    m.forEach((t) => melde('Elternseite bei ' + b + ' px: ' + t)); await zu(p);
  }));
  console.log(`elternseite: ${namen.length} Links auf Dateien, geprüft bei ${groessen.join(', ')} px`);
}

(async () => {
  const teile = { inhalte, codes, karten, kisten, drucken, elternseite, rundgang }, wunsch = process.argv.slice(2), falsch = wunsch.filter((w) => !teile[w]);
  if (falsch.length) { console.log('Unbekannter Teil: ' + falsch.join(', ') + '. Es gibt: ' + Object.keys(teile).join(', ')); process.exit(2); }
  execFileSync('python3', [pfad.join(__dirname, 'bauen_v3.py')]); execFileSync('python3', [pfad.join(__dirname, 'bauen_v3.py'), '--probe', PROBE]);
  browser = await chromium.launch();
  const los = (wunsch.length ? wunsch : Object.keys(teile)), leicht = los.filter((t) => t !== 'rundgang');
  await Promise.all(leicht.map(async (t) => { try { await teile[t](); } catch (e) { melde(t + ' abgebrochen: ' + String(e.message).split('\n')[0]); } }));
  if (los.includes('rundgang')) { try { await rundgang(); } catch (e) { melde('rundgang abgebrochen: ' + String(e.message).split('\n')[0]); } }
  await browser.close(); fs.rmSync(ORDNER, { recursive: true, force: true });
  console.log(fehler.length ? fehler.length + ' Fehler' : 'Alles in Ordnung'); process.exit(fehler.length ? 1 : 0);
})();
