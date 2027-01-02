#!/usr/bin/env node
/* Erzeugt die Arbeitsblätter als PDF aus derselben Quelle wie das Spiel.

     node pdfs_v3.js      schreibt arbeitsblaetter/kiducation-1-….pdf bis -24-….pdf und kiducation-arbeitsblaetter.pdf

   In der Gesamtdatei stehen hinter den 24 Blättern vier Seiten mit Lösungen und Tipps für Erwachsene.
   Dazu kommt kiducation-24-arbeitsblaetter-vorschau.webp, das Bild mit drei Blättern für die Elternseite.
   Braucht python3 und Playwright mit Chromium. */
'use strict';
const fs = require('fs'), os = require('os'), pfad = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const NAMEN = ['tauschen', 'geld-test', 'geldgeschichte', 'preis-detektive', 'inselbuch', 'wunschglas', 'saftstand', 'geheimscheibe', 'werbetricks', 'bruecke', 'falschgeld', 'leihen',
  'wechselstube', 'arbeitsteilung', 'bank', 'melonenbeet', 'sturmtopf', 'muenzturm', 'sternennetz', 'geheime-woerter', 'raketenpost', 'kristallsucher', 'blitzroehre', 'preis-achterbahn'];
/* Drei Blätter für das Vorschaubild: links, Mitte (ganz zu sehen), rechts */
const VORSCHAU = [18, 8, 21];
/* Im PDF stehen Datum und laufende Nummern. Hat sich sonst nichts geändert, bleibt die alte Datei liegen. */
const kern = (pdf) => pdf.toString('latin1').replace(/D:\d{14}/g, 'D:').replace(/node\d{8}/g, 'node');
const wieVorher = (datei, pdf) => fs.existsSync(datei) && kern(fs.readFileSync(datei)) === kern(pdf);
const seitenzahl = (pdf) => (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;

(async () => {
  const ordner = fs.mkdtempSync(pfad.join(os.tmpdir(), 'kiducation-')), probe = pfad.join(ordner, 'probe.html'), ziel = pfad.join(__dirname, 'arbeitsblaetter');
  execFileSync('python3', [pfad.join(__dirname, 'bauen_v3.py'), '--probe', probe]); fs.mkdirSync(ziel, { recursive: true });
  const browser = await chromium.launch(), p = await browser.newPage(); await p.goto('file://' + probe);
  const anzahl = await p.evaluate(() => window.__kid.E.length); if (anzahl !== NAMEN.length) { throw new Error('Für ' + anzahl + ' Blätter gibt es ' + NAMEN.length + ' Namen'); }
  const stil = await p.evaluate(() => [...document.querySelectorAll('style')].map((s) => (s.textContent.match(/@font-face\s*\{[^}]*\}/g) || []).join('')).join('') + '@page{size:A4 portrait;margin:12mm}*{box-sizing:border-box}body{font-family:"Space Grotesk",system-ui,sans-serif;color:#12303A;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.seite+.seite{break-before:page}' + window.__kid.BLATTSTIL);
  async function schreibe(datei, titel, seiten) {
    const w = await browser.newPage(); await w.setViewportSize({ width: 794, height: 1123 });
    await w.setContent('<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>' + titel + '</title><style>' + stil + '</style></head><body>' + seiten.map((s) => '<div class="seite">' + s + '</div>').join('') + '</body></html>');
    await w.evaluate(async () => { await document.fonts.ready; document.querySelectorAll('.b').forEach((b) => { const h = b.getBoundingClientRect().height / 96 * 25.4; if (h > 272) { b.style.zoom = Math.floor(27200 / h) / 100; } }); });
    const pdf = await w.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true }), n = seitenzahl(pdf); if (n !== seiten.length) { throw new Error(datei + ' hat ' + n + ' statt ' + seiten.length + ' Seiten'); }
    const gleich = wieVorher(pfad.join(ziel, datei), pdf); if (!gleich) { fs.writeFileSync(pfad.join(ziel, datei), pdf); }
    await w.close(); console.log(datei + ': ' + n + (n === 1 ? ' Seite, ' : ' Seiten, ') + Math.round(pdf.length / 1024) + ' KB' + (gleich ? ', unverändert' : ', neu geschrieben'));
  }
  async function schreibeVorschau() {
    const datei = 'kiducation-24-arbeitsblaetter-vorschau.webp', w = await browser.newPage(); await w.setViewportSize({ width: 900, height: 760 });
    const lage = ['left:54px;top:92px;transform:rotate(-7deg)', 'left:205px;top:25px;z-index:1', 'left:396px;top:118px;transform:rotate(7deg)'];
    await w.setContent('<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><style>' + stil + 'body{width:900px;height:760px;background:#F7E0AC;position:relative;overflow:hidden}.lage{position:absolute;width:480px;height:679px;background:#fff;box-shadow:0 10px 26px rgba(80,50,10,.35);overflow:hidden}.lage>div{width:794px;height:1123px;padding:12mm;transform:scale(.6045);transform-origin:0 0}</style></head><body>' +
      VORSCHAU.map((n, i) => '<div class="lage" style="' + lage[i] + '"><div>' + blaetter[n - 1][1] + '</div></div>').join('') + '</body></html>');
    await w.evaluate(() => document.fonts.ready);
    const png = (await w.screenshot()).toString('base64');
    const webp = await w.evaluate(async (daten) => { const bild = new Image(); bild.src = 'data:image/png;base64,' + daten; await bild.decode(); const c = document.createElement('canvas'); c.width = bild.width; c.height = bild.height; c.getContext('2d').drawImage(bild, 0, 0); return c.toDataURL('image/webp', 0.88).split(',')[1]; }, png);
    const roh = Buffer.from(webp, 'base64'); fs.writeFileSync(pfad.join(ziel, datei), roh); await w.close(); console.log(datei + ': 900 × 760, ' + Math.round(roh.length / 1024) + ' KB');
  }
  const blaetter = await p.evaluate(() => window.__kid.E.map((e, i) => [e.titel, window.__kid.blatt(i)])), loesungen = await p.evaluate(() => window.__kid.INSELN.map((I, i) => window.__kid.blattLoesungen(i)));
  for (let i = 0; i < blaetter.length; i++) { await schreibe('kiducation-' + (i + 1) + '-' + NAMEN[i] + '.pdf', 'KidUcation Arbeitsblatt: ' + blaetter[i][0], [blaetter[i][1]]); }
  await schreibe('kiducation-arbeitsblaetter.pdf', 'KidUcation: Alle Arbeitsblätter mit Lösungen', blaetter.map((b) => b[1]).concat(loesungen));
  await schreibeVorschau();
  await browser.close(); fs.rmSync(ordner, { recursive: true, force: true });
})().catch((e) => { console.error('Abgebrochen: ' + e.message); process.exit(1); });
