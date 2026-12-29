#!/usr/bin/env node
/* Baut die Seite für Eltern und Schulen (bitucation.com/kiducation) aus quelle/elternseite.html.

     node elternseite_v3.js                  schreibt fertig/elternseite.html und fertig/elternseite-vorschau.html
     node elternseite_v3.js --pdf ADRESSE    wie oben, aber mit einem anderen Ordner für PDFs und Vorschaubild,
                                             zum Beispiel https://bitucation.com/wp-content/uploads/2027/01/

   fertig/elternseite.html kommt als Ganzes in das HTML-Widget der Seite und ersetzt dort den alten Block.
   fertig/elternseite-vorschau.html ist nur zum Anschauen im Browser.
   Die Zeichnungen holt sich das Skript aus dem Spiel. Ändert sich dort ein Ort, baut man die Seite einfach neu.
   Braucht python3 und Playwright mit Chromium. */
'use strict';
const fs = require('fs'), os = require('os'), pfad = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const PDF = 'https://bitucation.com/wp-content/uploads/2026/12/';

function ordnerAusAufruf() {
  const i = process.argv.indexOf('--pdf'); if (i < 0) { return PDF; }
  const a = process.argv[i + 1] || ''; if (!/^https:\/\/[^\s"<>]+$/.test(a)) { throw new Error('Nach --pdf fehlt eine Adresse, die mit https:// anfängt'); }
  return a.replace(/\/*$/, '/');
}
async function zeichnungen() {
  const ordner = fs.mkdtempSync(pfad.join(os.tmpdir(), 'kiducation-')), probe = pfad.join(ordner, 'probe.html');
  execFileSync('python3', [pfad.join(__dirname, 'bauen_v3.py'), '--probe', probe]);
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage(); await p.goto('file://' + probe);
    return await p.evaluate(() => {
      const K = window.__kid, innen = (s) => s.slice(s.indexOf('>') + 1, s.lastIndexOf('</svg>')), kurz = (s) => s.replace(/(\d+\.\d\d)\d+/g, '$1');
      let karte = innen(K.weltbild(false));
      K.INSELN.forEach((I, k) => { const p = K.WELTPLATZ[k].breit, f = p[2] / 100, b = K.kleineKarte(k), h = +b.match(/viewBox="0 0 1000 ([\d.]+)"/)[1]; karte += '<g transform="translate(' + (p[0] * 10 - f * 500).toFixed(1) + ' ' + (p[1] * 6.2 - f * h / 2).toFixed(1) + ') scale(' + f + ')">' + innen(b) + '</g>'; });
      return { karte: kurz(karte), orte: K.LANDMARKE.map((s) => kurz(s)), namen: K.E.map((e) => e.ort), gebiete: K.INSELN.map((I) => I.name), bild: { muschel: K.BILD.muschel, feder: K.BILD.feder, schildkroete: K.BILD.schildkroete, sternschnuppe: K.BILD.sternschnuppe } };
    });
  } finally { await browser.close(); fs.rmSync(ordner, { recursive: true, force: true }); }
}
async function baue(pdf) {
  const z = await zeichnungen(); let seite = fs.readFileSync(pfad.join(__dirname, 'quelle', 'elternseite.html'), 'utf8');
  z.namen.forEach((n, i) => { if (seite.indexOf('{{ORT ' + (i + 1) + '}}') < 0 || seite.indexOf('aria-label="Arbeitsblatt zu ' + n + ' als PDF"') < 0) { throw new Error('Ort ' + (i + 1) + ' (' + n + ') fehlt in quelle/elternseite.html'); } });
  z.gebiete.forEach((n) => { if (seite.indexOf('<strong>' + n + '</strong>') < 0) { throw new Error('Das Gebiet ' + n + ' fehlt in quelle/elternseite.html'); } });
  seite = seite
    .replace(/\{\{ORT (\d+)\}\}/g, (m, n) => '<svg viewBox="0 0 120 112" aria-hidden="true">' + z.orte[n - 1] + '</svg>')
    .replace(/\{\{SYMBOL (\w+)\}\}/g, (m, n) => '<svg viewBox="0 0 64 64" aria-hidden="true">' + z.bild[n] + '</svg>')
    .replace('{{GESAMTKARTE}}', '<svg viewBox="0 0 1000 620" role="img" aria-label="Gezeichnete Karte: unten Muschelinsel, Papageieninsel und Schildkröteninsel im Meer, darüber die Sternenwelt mit sechs Planeten und Monden">' + z.karte + '</svg>')
    .replace(/\{\{PDF\}\}/g, pdf);
  if (/\{\{|undefined|NaN/.test(seite)) { throw new Error('In der fertigen Seite steht noch ein Platzhalter: ' + seite.match(/.{0,40}(\{\{|undefined|NaN).{0,40}/)[0]); }
  return seite;
}
/* Zum Anschauen: eigene Schrift und die lokalen Dateien statt der Adressen auf dem Server */
function vorschau(seite, pdf) {
  const schrift = (fs.readFileSync(pfad.join(__dirname, 'quelle', 'schrift.css'), 'utf8').match(/@font-face\s*\{[^}]*\}/g) || []).join('');
  return '<!DOCTYPE html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="robots" content="noindex">\n<title>Vorschau: Seite für Eltern und Schulen</title>\n<style>' + schrift + 'body{margin:0;padding:1.5rem 1rem 3rem;background:#fff}</style>\n</head>\n<body>\n' + seite.split(pdf).join('../arbeitsblaetter/') + '</body>\n</html>\n';
}
module.exports = { baue, vorschau, PDF };

if (require.main === module) {
  (async () => {
    const pdf = ordnerAusAufruf(), seite = await baue(pdf), ziel = pfad.join(__dirname, 'fertig'); fs.mkdirSync(ziel, { recursive: true });
    fs.writeFileSync(pfad.join(ziel, 'elternseite.html'), seite); fs.writeFileSync(pfad.join(ziel, 'elternseite-vorschau.html'), vorschau(seite, pdf));
    console.log('Geschrieben: fertig/elternseite.html (' + Math.round(Buffer.byteLength(seite) / 1024) + ' KB) und fertig/elternseite-vorschau.html\nPDFs und Vorschaubild erwartet die Seite unter ' + pdf);
  })().catch((e) => { console.error('Abgebrochen: ' + e.message); process.exit(1); });
}
