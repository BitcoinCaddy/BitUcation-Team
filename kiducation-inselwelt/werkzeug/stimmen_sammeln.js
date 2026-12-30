/* Sammelt alles, was das Spiel vorlesen kann: Ein Roboter spielt jede Welt in jeder Altersstufe mehrmals durch, dazu kommen alle
   Texte, die er nicht anklickt (Plaudereien, Tipps, Flaschenpost, Wissen). Heraus kommt eine Liste mit einzelnen Sätzen.

     python3 bauen_welt.py --probe /tmp/probe.html
     node werkzeug/stimmen_sammeln.js /tmp/probe.html /tmp/saetze.json [Durchläufe]

   Danach spricht werkzeug/stimmen_sprechen.py die Sätze, die es noch nicht gibt. Braucht Playwright mit Chromium. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), os = require('os');
const [, , probe, ziel, laeufe] = process.argv, HIER = path.join(__dirname, '..'), PLAETZE = Math.max(2, os.cpus().length);
const pruefer = fs.readFileSync(path.join(HIER, 'pruefen_welt.js'), 'utf8'), ROBOTER = eval(pruefer.match(/const ROBOTER = (String\.raw`[\s\S]*?`);/)[1]), ANTWORTEN = eval(pruefer.match(/const ANTWORTEN = ("[\s\S]*?");\n/)[1]);

/* Statt zu lesen, merkt sich das Spiel jeden Satz mit der Stelle, an der er zuerst vorkam */
const MITSCHRIFT = String.raw`(function(){window.__satz={};window.__merk=function(w,t,wo){if(!t){return}saetze(t).forEach(function(s){if(!s||!/[a-zäöüß0-9]/i.test(s)){return}var k=schluessel(w,s);if(!__satz[k]){__satz[k]=[hatGesicht(w)?w:'',s,wo===undefined?spiel.kapitel*100+spiel.schritt:wo]}})};
  vorlesen=function(l){l.forEach(function(q){__merk(q[0],q[1])})};dazuLesen=vorlesen;schweig=function(){};allesGesprochen=function(w,t){__merk(w,t);return false};stimmen.da=2;spiel.vorlesen=true})()`;
/* Alles, was fest in Listen steht. Die Zahl am Ende ist Kapitel mal hundert. 9000 bis 9300 sind die Plaudereien der vier Welten, danach kommt, was überall vorkommen kann. Das lädt das Spiel erst, wenn es gebraucht wird */
const LISTEN = String.raw`(function(){var insel0=spiel.insel,m=window.__merk,id;
  [[HALLO,ERZAEHL,FREITIPP],[HALLO2,ERZAEHL2,FREITIPP2],[HALLO3,ERZAEHL3,FREITIPP3],[HALLO4,ERZAEHL4,FREITIPP4]].forEach(function(l,i){var wo=9000+i*100;spiel.insel=i;
    for(id in l[0]){l[0][id].forEach(function(t){m(id,t,wo)});m(id,'Huch, so spät noch unterwegs?',wo)}for(id in l[1]){l[1][id].forEach(function(q){m(id,q[0],wo)})}l[2].forEach(function(t){m('zwick',t,wo)});
    (BITTEN[i]||[]).forEach(function(b){m(b[0],'Gern! Bringst du mir '+wieviel(b)+'? '+b[4],wo);m(b[0],'Dafür bekommst du '+anzahl(muenze(),b[3])+' von mir. Aber nur heute!',wo);m('','Hier, für dich: '+anzahl(b[1],b[2]),wo);m(b[0],'Vielen Dank! Genau das hat mir gefehlt.',wo)});
    INSELN[i]&&m('',reiseZiel(i).text,wo)});spiel.insel=insel0;
  ['Tauschen','Einkaufen','Erzähl mir etwas!','Tschüss!','Kann ich dir helfen?','Geld wechseln','Zum Sparbuch','Oder:','Alles klar!','Darf ich auf dir reiten?'].forEach(function(t){m('',t,1)});m('zwick','Ich lese dir alles vor.',0);
  RANG.forEach(function(r){m('zwick','Dein neuer Titel: '+r[1]+'! Den hast du dir verdient.',9400)});TILDASPRUCH.forEach(function(t){m('tilda',t,9200)});m('zwick','Schau dich um! Am Strand findest du manchmal eine Flaschenpost.',9400);m('plapper','Krah! Plapper merkt sich alles! Krah!',9100);
  FLASCHEN.forEach(function(f){if(f[0]&&(f[0]==='k')===gross()){return}m('',f[1],9500);f[2].forEach(function(t){m('',t,9500)});m('',f[3],9500)});WITZE.forEach(function(w){m('',w[0],9500);m('',w[1],9500)});m('','Flaschenpost!',9500);
  LERNKARTEN.forEach(function(l,i){var wo=i*100+99;m('',l.titel,wo);m('',kartenText(i),wo);if(erwachsen()&&WISSEN[i]){var w=WISSEN[i];m('','Mehr dazu: '+l.titel,wo);m('',w.mehr,wo);m('','Meisterfrage',wo);m('',w.f[0],wo);m('',w.f[1],wo);w.f[2].forEach(function(t){m('',t,wo)});m('','Das stimmt leider nicht.',wo);m('','Richtig! '+w.f[3],wo)}});
  for(id in FUNDTEXT){m('',DING[id].n.charAt(0).toUpperCase()+DING[id].n.slice(1)+'!',400);m('',FUNDTEXT[id],400);m('',FUNDZEIT[id],400)}['obersten','zweiten','dritten','vierten','untersten'].forEach(function(t){m('','Gefunden in der '+t+' Kammer.',400)});
  if(erwachsen()&&MIT_KAMPF){for(id in GEGNER){if(GEGNER[id].was){m('zwick',GEGNER[id].was,9400)}}}hilfeZeigen();fensterText(fensterOffen.e).forEach(function(t){m('',t,9400)});fensterZu(true)})()`;
/* Feste Ziele, Tipps und Meldungen direkt aus den Quellen */
const quellen = fs.readdirSync(path.join(HIER, 'quelle/js')).map((n) => fs.readFileSync(path.join(HIER, 'quelle/js', n), 'utf8')).join('\n'), feste = [];
for (const [muster, wer] of [[/\bmelde\('((?:[^'\\]|\\.)*)'[,)]/g, ''], [/\bziel: '((?:[^'\\]|\\.)*)'[,} ]/g, ''], [/\btipp: '((?:[^'\\]|\\.)*)'[,} ]/g, 'zwick']]) { for (const t of quellen.matchAll(muster)) { feste.push([wer, eval("'" + t[1] + "'")]); } }

async function spielen(browser, stufe, insel, saat) {
  const seite = await browser.newPage({ viewport: { width: 900, height: 700 } }), fehler = []; seite.on('pageerror', (e) => fehler.push(String(e.stack).slice(0, 300)));
  await seite.addInitScript((s) => { window.__stumm = true; let x = s * 7919 + 17; Math.random = () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; }, saat);
  await seite.goto('file://' + path.resolve(probe)); const ev = (t) => seite.evaluate((x) => window.__welt.ev(x), t);
  await seite.click('text=Neues Abenteuer'); await seite.click('.w-alter-' + stufe); await seite.click('.w-insel-' + insel); await ev(MITSCHRIFT); await seite.click('text=Los geht'); await ev(ROBOTER); await ev(ANTWORTEN); if (saat === 1) { await ev(LISTEN); }
  let ende = false; const t0 = Date.now(); while (!ende && Date.now() - t0 < 90000) { ende = await ev(`(function(){window.__robot.stop=function(){return false};for(var i=0;i<4;i++){spiel.vorlesen=true;window.__robot.takt();leseStand.t=0;leseTick(0);for(var j=0;j<4;j++){simuliere(1/30);}lichtNachholen();leseStand.t=0;leseTick(0);var s=jetzt();if(s&&s!==window.__letzter){window.__letzter=s;__merk('zwick',wert(s.tipp));if(s.hilfe){var h=s.hilfe();if(h){__merk('',h[0])}}}}return spiel.insel!==${insel}||(!!D().urkunde4&&!fensterOffen&&!redeOffen)})()`); }
  const s = JSON.parse(await ev('JSON.stringify(__satz)')); await seite.close(); if (!ende || fehler.length) { console.log('ACHTUNG', stufe, insel, saat, ende ? '' : 'nicht fertig geworden', fehler[0] || ''); } return [stufe, s];
}
(async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), auftraege = [], alle = {}; for (let s = 1; s <= +(laeufe || 6); s++) { for (const st of 'kge') { for (let i = 0; i < 4; i++) { auftraege.push([st, i, s]); } } }
  await Promise.all(Array.from({ length: PLAETZE }, async () => { while (auftraege.length) { const [st, s] = await spielen(browser, ...auftraege.shift()); for (const k in s) { const a = alle[k] || (alle[k] = { k, w: s[k][0], t: s[k][1], s: '', n: s[k][2] }); if (a.w !== s[k][0] || a.t !== s[k][1]) { throw new Error('Zwei Sätze mit demselben Schlüssel: ' + a.t + ' / ' + s[k][1]); } if (a.s.indexOf(st) < 0) { a.s += st; } a.n = Math.min(a.n, s[k][2]); } } }));
  const seite = await browser.newPage(); await seite.goto('file://' + path.resolve(probe)); const rest = await seite.evaluate((l) => l.map(([w, t]) => window.__welt.ev('saetze(' + JSON.stringify(t) + ')').map((s) => [window.__welt.ev('schluessel(' + JSON.stringify(w) + ',' + JSON.stringify(s) + ')'), w, s])).flat(), feste); for (const [k, w, t] of rest) { if (!alle[k] && /[a-zäöüß]{2}/i.test(t)) { alle[k] = { k, w, t, s: 'kge', n: 9600 }; } }
  await browser.close(); const l = Object.values(alle).sort((a, b) => a.n - b.n || (a.t < b.t ? -1 : 1)); fs.writeFileSync(ziel, '[\n' + l.map((x) => JSON.stringify(x)).join(',\n') + '\n]\n'); const summe = (f) => { const q = l.filter(f); return q.length + ' Sätze, ' + q.reduce((s, x) => s + x.t.length, 0) + ' Zeichen'; };
  console.log('Alles:', summe(() => true)); console.log('für 6 bis 14:', summe((x) => /[kg]/.test(x.s))); console.log('nur ab 15:', summe((x) => x.s === 'e'));
})();
