/* Sammelt alles, was das Spiel vorlesen kann: Ein Roboter spielt jede Welt in jeder Altersstufe mehrmals durch, dazu kommen alle
   Texte, die er nicht anklickt (Plaudereien, Tipps, Flaschenpost, Wissen). Heraus kommt werkzeug/saetze.json, eine Liste mit einzelnen Sätzen.

     python3 bauen_welt.py --probe /tmp/probe.html
     node werkzeug/stimmen_sammeln.js /tmp/probe.html [Durchläufe] [--frisch]

   Was schon in der Liste steht, bleibt darin, denn Sätze mit seltenen Zahlen kommen nicht in jedem Durchlauf vor. Mit --frisch fängt sie neu an.
   Ein bekannter Satz behält auch sein Paket, selbst wenn der Roboter ihn diesmal an einer früheren Stelle findet. Sonst müsste das Plugin
   nach jeder kleinen Änderung viele Pakete neu holen. Sätze, die das Spiel nicht mehr braucht, nimmt man von Hand aus der Liste.
   Danach spricht werkzeug/stimmen_sprechen.py die Sätze, die es noch nicht gibt. Braucht Playwright mit Chromium. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), os = require('os');
const frisch = process.argv.indexOf('--frisch') > 0, [probe, laeufe] = process.argv.slice(2).filter((a) => a !== '--frisch'), ziel = path.join(__dirname, 'saetze.json'), HIER = path.join(__dirname, '..'), PLAETZE = Math.max(2, os.cpus().length);
const pruefer = fs.readFileSync(path.join(HIER, 'pruefen_welt.js'), 'utf8'), ROBOTER = eval(pruefer.match(/const ROBOTER = (String\.raw`[\s\S]*?`);/)[1]), ANTWORTEN = eval(pruefer.match(/const ANTWORTEN = ("[\s\S]*?");\n/)[1]), KAMPFWORT = eval(pruefer.match(/KAMPFWORT = (\/.*?\/[a-z]*)[,;]/)[1]);

/* Statt zu lesen, merkt sich das Spiel jeden Satz mit der Stelle, an der er zuerst vorkam */
const MITSCHRIFT = String.raw`(function(){window.__satz={};window.__merk=function(w,t,wo){if(!t){return}saetze(t).forEach(function(s){if(!s||!/[a-zäöüß0-9]/i.test(s)){return}var k=schluessel(w,s);if(!__satz[k]){__satz[k]=[hatGesicht(w)?w:'',s,wo===undefined?spiel.kapitel*100+spiel.schritt:wo]}})};
  vorlesen=function(l){l.forEach(function(q){__merk(q[0],q[1])})};dazuLesen=vorlesen;schweig=function(){};allesGesprochen=function(w,t){__merk(w,t);return false};stimmen.da=2;spiel.vorlesen=true})()`;
/* Alles, was fest in Listen steht. Die Zahl am Ende ist Kapitel mal hundert. 9000 bis 9300 sind die Plaudereien der vier Welten, danach kommt, was überall vorkommen kann. Das lädt das Spiel erst, wenn es gebraucht wird */
const LISTEN = String.raw`(function(){var insel0=spiel.insel,m=window.__merk,id;
  [[HALLO,ERZAEHL,FREITIPP],[HALLO2,ERZAEHL2,FREITIPP2],[HALLO3,ERZAEHL3,FREITIPP3],[HALLO4,ERZAEHL4,FREITIPP4]].forEach(function(l,i){var wo=9000+i*100;spiel.insel=i;
    for(id in l[0]){l[0][id].forEach(function(t){m(id,ab15(t),wo)});m(id,'Huch, so spät noch unterwegs?',wo)}for(id in l[1]){l[1][id].forEach(function(q){m(id,q[0],wo)})}l[2].forEach(function(t){m('zwick',t,wo)});
    (BITTEN[i]||[]).forEach(function(b){m(b[0],'Gern! Bringst du mir '+wieviel(b)+'? '+b[4],wo);m(b[0],'Dafür bekommst du '+anzahl(muenze(),b[3])+' von mir. Aber nur heute!',wo);m('','Hier, für dich: '+anzahl(b[1],b[2]),wo);m(b[0],'Vielen Dank! Genau das hat mir gefehlt.',wo)});
    INSELN[i]&&m('',reiseZiel(i).text,wo)});spiel.insel=insel0;
  ['Tauschen','Einkaufen','Erzähl mir etwas!','Tschüss!','Kann ich dir helfen?','Geld wechseln','Zum Sparbuch','Oder:','Alles klar!','Darf ich auf dir reiten?'].forEach(function(t){m('',t,1)});m('zwick','Ich lese dir alles vor.',0);m('zwick','Ich lese dir jedes Gespräch vor.',0);
  for(id=1;id<=40;id++){m('zwick','Für eine einzige Axt bist du rund '+tausend(id*50)+' Schritte gelaufen.',100)}for(id=3;id<=12;id++){m('zwick','Und du hast '+id+'-mal getauscht.',100)}
  for(id=5;id<=90;id++){m('yara','In '+zahlwort(gartenJahre())+' Jahren hast du '+id+' Körbe geerntet.',1600)}for(id=1;id<=18;id++){m('yara','Das macht '+anzahl('perle',id,2)+'!',1600)}
  nachStufe(SUCHE).forEach(function(q){for(var i=1;i<q.ziel;i++){m('quibu',i+' ist kleiner als '+q.ziel+'.',2300);if(q.robos){m('','Alle prüfen nach: '+i+' ist kleiner als '+q.ziel+'.',2300)}}});
  RANG.forEach(function(r){m('zwick','Dein neuer Titel: '+r[1]+'! Den hast du dir verdient.',9400)});TILDASPRUCH.forEach(function(t){m('tilda',t,9200)});m('zwick','Schau dich um! Am Strand findest du manchmal eine Flaschenpost.',9400);m('plapper','Krah! Plapper merkt sich alles! Krah!',9100);
  FLASCHEN.forEach(function(f){if(f[0]&&(f[0]==='k')===gross()){return}m('',ab15(f[1]),9500);f[2].forEach(function(t){m('',t,9500)});m('',f[3],9500)});WITZE.forEach(function(w){m('',w[0],9500);m('',w[1],9500)});m('','Flaschenpost!',9500);
  LERNKARTEN.forEach(function(l,i){var wo=i*100+99;m('',l.titel,wo);m('',kartenText(i),wo);if(erwachsen()&&WISSEN[i]){var w=WISSEN[i];m('','Mehr dazu: '+l.titel,wo);m('',w.mehr,wo);m('','Meisterfrage',wo);m('',w.f[0],wo);m('',w.f[1],wo);w.f[2].forEach(function(t){m('',t,wo)});m('','Das stimmt leider nicht.',wo);m('','Richtig! '+w.f[3],wo)}});
  for(id in FUNDTEXT){m('',DING[id].n.charAt(0).toUpperCase()+DING[id].n.slice(1)+'!',400);m('',FUNDTEXT[id],400);if(erwachsen()&&FUNDMEHR[id]){m('',FUNDMEHR[id],400)}m('',FUNDZEIT[id],400)}['obersten','zweiten','dritten','vierten','untersten'].forEach(function(t){m('','Gefunden in der '+t+' Kammer.',400)});
  ['Oh, da ist alles durcheinander.','Eins steht schon richtig.','Unter jedem Stück siehst du jetzt, in welcher Kammer es lag. Je tiefer, desto älter!','Unter jedem Stück siehst du jetzt, aus welcher Zeit es stammt.'].concat([2,3,4,5,6].map(function(i){var z=zahlwort(i);return z.charAt(0).toUpperCase()+z.slice(1)+' stehen schon richtig.'})).forEach(function(t){m('',t,400)});
  ['Spielstände','Deine Spielstände liegen nur auf diesem Gerät. Als Datei kannst du sie aufheben oder auf ein anderes Gerät mitnehmen.','Auf diesem Gerät gibt es noch keinen Spielstand.','Die Datei wird jetzt heruntergeladen. Du findest sie bei deinen Downloads.','Das Sichern geht in diesem Browser leider nicht.','Auf diesem Gerät sind schon drei Spielstände. Welcher soll ersetzt werden?','Geladen!','Der Spielstand ist wieder da.','Gespeichert','Gespeichert, nur auf diesem Gerät.','Als Datei kannst du den Spielstand aufheben oder auf ein anderes Gerät mitnehmen.'].concat(Object.keys(SICHERFEHLER).map(function(k){return SICHERFEHLER[k]})).forEach(function(t){m('',t,9400)});
  KASSENWORT.forEach(function(t){m('',t,1000)});m('','Die Sonne geht unter. Bald ist es Nacht.',9400);
  /* Seit Version 4.8: weglegen und der Knopf „Zum Bett“. Dazu zwei Lücken bei Sätzen mit Zahlen, die ein Roboter nur mit Glück trifft */
  m('','Das liegt jetzt neben dir am Boden. Einen Tag lang kannst du es wieder aufheben.',9400);m('','Dein Bündel lag einen Tag lang am Boden. Jetzt ist es weg.',9400);m('','Tipp auf „Zum Bett“, dann läufst du von selbst hin.',9400);
  [warenListe().length-1,warenListe().length].forEach(function(n){m('zwick','Du hast '+n+' von '+warenListe().length+' Schildern richtig durchschaut.',903)});GEHEIMWORT.forEach(function(g){for(var i=1;i<=(gross()?12:6);i++){m('','Wort '+i+': '+g[1],2102)}});if(erwachsen()&&MIT_KAMPF){m('','Die Sonne geht unter. Bald ist es Nacht, dann kommen Gegner! Such dir Licht oder geh in dein Haus.',9400)}
  /* Nebenaufgaben: Sie liegen bei den Plaudereien ihrer Welt, so sind sie in der Geschichte und im freien Spiel gleich da */
  NEBEN.forEach(function(q){var wo=9000+q.insel*100;[q.ruf,q.frage,q.merke[0],q.merke[gross()?2:1],'Mehr dazu: '+q.titel,'Nebenaufgabe geschafft!'].forEach(function(t){m('',t,wo)});if(erwachsen()&&q.mehr){m('',q.mehr,wo)}});m('','Nebenaufgaben',9400);
  for(id in FISCHWORT){m('',FISCHWORT[id],9000)}for(id in FISCHZEUG){if(FISCHZEUG[id][2]){m('',FISCHZEUG[id][2],9000)}}m('','Die Fischwette',9000);for(id in WAAGEWORT){m('',WAAGEWORT[id],9100)}m('','Die Münzwaage',9100);
  [[PUMPKARTEN,9200,['Leihen oder nicht?','Soll sich der Rat dafür Geld leihen?','Dafür leihen','Lieber nicht','Wer bezahlt die Schulden?','Jedes Jahr muss der Rat sechs Perlen zurückzahlen. Woher soll das Geld kommen?'],PUMPWEGE],[VERGLEICH,9300,['Der große Geldvergleich','Zu welchem Geld passt das am besten?','Gold','Euro','Bitcoin','Der Vergleich','Drei Punkte sind am besten.','Was ist dir am wichtigsten?','Kein Geld hat überall drei Punkte. Welches am besten passt, hängt davon ab, was du damit vorhast.'],WICHTIG]].forEach(function(l){
    var k=l[0].filter(function(q){return gross()||!q[4]});k.forEach(function(q,i){m('',ab15(q[0]),l[1]);m('',ab15(q[3]),l[1]);if(i){m('','Karte '+(i+1)+' von '+k.length+'. Was meinst du?',l[1])}});l[2].forEach(function(t){m('',ab15(t),l[1])});l[3].forEach(function(r){r.forEach(function(t){m('',ab15(t),l[1])})});['Das spricht dafür','Das spricht dagegen','Schau dir erst alle drei an'].forEach(function(t){m('',t,l[1])})});
  if(erwachsen()&&MIT_KAMPF){for(id in GEGNER){if(GEGNER[id].was){m('zwick',GEGNER[id].was,9400)}}}hilfeZeigen();fensterText(fensterOffen.e).forEach(function(t){m('',t,9400)});fensterZu(true)})()`;
/* Feste Ziele, Tipps und Meldungen direkt aus den Quellen */
const dateien = fs.readdirSync(path.join(HIER, 'quelle/js')).map((n) => [n, fs.readFileSync(path.join(HIER, 'quelle/js', n), 'utf8')]), quellen = dateien.map((d) => d[1]).join('\n'), feste = [];
/* Dazu alle Gesprächszeilen, auch solche, die der Roboter nie erreicht: ['wer', Laune, Text, Zusatz ab 10], frage('wer', Laune, Text, Antworten) und raetsel('wer', Text, richtig, falsch, Lob) */
function elemente(q, i) { /* ab der öffnenden Klammer: was zwischen den Kommas steht */
  const l = []; let tiefe = 0, a = i + 1, s = '';
  for (; i < q.length; i++) { const c = q[i]; if (s) { if (c === '\\') { i++; } else if (c === s) { s = ''; } } else if (c === "'" || c === '"') { s = c; } else if ('([{'.includes(c)) { tiefe++; } else if (')]}'.includes(c)) { if (!--tiefe) { l.push(q.slice(a, i).trim()); return l; } } else if (c === ',' && tiefe === 1) { l.push(q.slice(a, i).trim()); a = i + 1; } }
  return l;
}
/* Die festen Texte aus einem Ausdruck wie 'a' oder wenn ? 'a' : 'b' oder 'a' + (wenn ? 'b' : 'c'). Steckt in einem Zweig etwas Gerechnetes, fällt er weg */
function texte(t) {
  t = (t || '').trim(); const m = t.match(/^'((?:[^'\\]|\\.)*)'$/); if (m) { return [eval(t)]; } if (t[0] === '(' && elemente(t, 0).length && t.length === t.lastIndexOf(')') + 1) { let d = 0, s = '', zu = -1; for (let i = 0; i < t.length && zu < 0; i++) { const c = t[i]; if (s) { if (c === '\\') { i++; } else if (c === s) { s = ''; } } else if (c === "'") { s = c; } else if (c === '(') { d++; } else if (c === ')' && !--d) { zu = i; } } if (zu === t.length - 1) { return texte(t.slice(1, -1)); } }
  const plus = []; let tiefe = 0, s = '', frage = -1, offen = 0;
  for (let i = 0; i < t.length; i++) { const c = t[i]; if (s) { if (c === '\\') { i++; } else if (c === s) { s = ''; } } else if (c === "'" || c === '"') { s = c; } else if ('([{'.includes(c)) { tiefe++; } else if (')]}'.includes(c)) { tiefe--; } else if (tiefe) { continue; } else if (c === '?') { if (frage < 0) { frage = i; } offen++; } else if (c === ':' && offen && !--offen) { return texte(t.slice(frage + 1, i)).concat(texte(t.slice(i + 1))); } else if (c === '+' && frage < 0) { plus.push(i); } }
  if (!plus.length) { return []; } const teile = [-1].concat(plus).map((p, i) => texte(t.slice(p + 1, plus[i]))); return teile.reduce((l, n) => (l.length * n.length > 40 ? [] : l.flatMap((y) => n.map((z) => y + z))), ['']);
}
function zeilen(namen) {
  const wer = new RegExp("(\\[|frage\\(|raetsel\\()'(" + namen.join('|') + ")', ", 'g'), kennung = new Set(namen), merk = (w, t, s) => { if (!kennung.has(t)) { feste.push([w, t, s]); } };
  for (const [name, q] of dateien) { const alle = /^(erwachsen|kampf)\.js$/.test(name) ? 'e' : 'kge'; for (const m of q.matchAll(wer)) { const l = elemente(q, m.index + m[1].length - 1), w = m[2];
    if (m[1] === '[') { texte(l[2]).forEach((t) => merk(w, t, alle)); texte(l[3]).forEach((t) => merk(w, t, alle === 'e' ? 'e' : 'ge')); } else if (m[1] === 'frage(') { texte(l[2]).forEach((t) => merk(w, t, alle)); if (l[3] && l[3][0] === '[') { elemente(l[3], 0).filter((a) => a[0] === '[').forEach((a) => texte(elemente(a, 0)[0]).forEach((t) => merk('', t, alle))); } }
    else { [l[1], l[4]].forEach((x) => texte(x).forEach((t) => merk(w, t, alle))); texte(l[2]).concat(l[3] && l[3][0] === '[' ? elemente(l[3], 0).flatMap(texte) : []).forEach((t) => merk('', t, alle)); merk(w, 'Hm, das glaube ich nicht.', alle); } } }
}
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
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), auftraege = [], alle = {}, gruppe = (x) => x.s === 'e' ? 'e' : x.s.indexOf('k') >= 0 && x.s.indexOf('g') >= 0 ? 'a' : x.s.indexOf('k') >= 0 ? 'k' : 'g' /* wie in stimmen_sprechen.py */, war = {}; if (!frisch && fs.existsSync(ziel)) { JSON.parse(fs.readFileSync(ziel, 'utf8')).forEach((x) => { alle[x.k] = x; war[x.k] = [x.n, gruppe(x)]; }); } const vorher = Object.keys(alle).length, bekannt = new Set(Object.keys(alle)); for (let s = 1; s <= +(laeufe || 6); s++) { for (const st of 'kge') { for (let i = 0; i < 4; i++) { auftraege.push([st, i, s]); } } }
  await Promise.all(Array.from({ length: PLAETZE }, async () => { while (auftraege.length) { const [st, s] = await spielen(browser, ...auftraege.shift()); for (const k in s) { const a = alle[k] || (alle[k] = { k, w: s[k][0], t: s[k][1], s: '', n: s[k][2] }); if (a.w !== s[k][0] || a.t !== s[k][1]) { throw new Error('Zwei Sätze mit demselben Schlüssel: ' + a.t + ' / ' + s[k][1]); } if (a.s.indexOf(st) < 0) { a.s += st; } a.n = Math.min(a.n, s[k][2]); } } }));
  const seite = await browser.newPage(); await seite.goto('file://' + path.resolve(probe)); zeilen(await seite.evaluate(() => window.__welt.ev("Object.keys(LEUTE).concat(Object.keys(GEGNER),['zwick','plapper','tilda'])"))); const rest = await seite.evaluate((l) => l.map(([w, t, st]) => window.__welt.ev('saetze(' + JSON.stringify(t) + ')').map((s) => [window.__welt.ev('schluessel(' + JSON.stringify(w) + ',' + JSON.stringify(s) + ')'), w, s, st || 'kge'])).flat(), feste);
  for (const [k, w, t, s] of rest) { if (!alle[k] && /[a-zäöüß]{2}/i.test(t)) { alle[k] = { k, w, t, s, n: 9600 }; } }
  /* Die Gespräche der Nebenaufgaben gehören zu den Plaudereien ihrer Welt (9000 bis 9300), egal in welchem Kapitel der Roboter sie zufällig gefunden hat */
  const nebenDatei = dateien.find((d) => d[0] === 'neben.js')[1], nebenTeile = nebenDatei.split('/* ---------- ').slice(2), nebenZeilen = nebenDatei.split(/\n(?=  \{ id: ')/).map((z) => [z.split('\n];')[0], (z.match(/^  \{ id: '\w+', insel: (\d)/) || [])[1]]).filter((z) => z[1]), ueberall = ['Nebenaufgabe geschafft!', 'Nebenaufgaben', 'Die Sonne geht unter.', 'Bald ist es Nacht.', 'Bald ist es Nacht, dann kommen Gegner!', 'Such dir Licht oder geh in dein Haus.'];
  const steht = (q, t) => { for (let i = q.indexOf(t); i >= 0; i = q.indexOf(t, i + 1)) { const ganz = /[.!?…“]$/.test(t); if ((q[i - 1] === "'" || (ganz && /[.!?…:] $/.test(q.slice(i - 2, i)))) && (q[i + t.length] === "'" || (ganz && q[i + t.length] === ' '))) { return true; } } return false; }; /* als ganzer Satz oder ganzer Text, nicht als Stück davon */
  const nebenOrt = (x) => { const i = nebenTeile.findIndex((t) => steht(t, x.t)), z = nebenZeilen.filter((q) => steht(q[0], x.t))[0]; return ueberall.indexOf(x.t) >= 0 ? 9400 : i >= 0 ? 9000 + i * 100 : z ? 9000 + z[1] * 100 : -1; };
  /* Von der Meldung über verdorbenes Essen gibt es unzählige Fassungen, je nachdem, was im Rucksack lag. Die bekannten bleiben, neue kommen nicht dazu.
     Sonst brächte jeder Durchlauf ein paar zufällige neue Sätze und das Plugin müsste ihretwegen Pakete neu holen */
  Object.values(alle).forEach((x) => { if (/^Über Nacht verdorben: /.test(x.t) && !bekannt.has(x.k)) { delete alle[x.k]; } });
  /* Was vom Kämpfen handelt, kommt nie in den Ordner der Kinderseite */
  Object.values(alle).forEach((x) => { x.s = ['k', 'g', 'e'].filter((q) => x.s.indexOf(q) >= 0).join(''); if ((KAMPFWORT.test(x.t) || /roten Ausrufezeichen|gibt dir Leben/.test(x.t)) && x.s !== 'e') { if (x.n < 9600) { console.log('ACHTUNG, kommt bei 6 bis 14 vor: ' + x.t); } x.s = 'e'; } });
  /* Was bei 6 bis 9 und ab 15 vorkommt, gibt es auch bei 10 bis 14, der Roboter hat es dort nur nicht gefunden. Ohne diese Zeile läge der Satz
     im Paket für die Jüngsten und fehlte allen ab 10 */
  Object.values(alle).forEach((x) => { if (x.s === 'ke') { x.s = 'kge'; } });
  /* Bekannte Sätze bleiben in ihrem Paket, solange sie zur selben Gruppe gehören. Alles andere aus den Nebenaufgaben kommt zu den Plaudereien seiner Welt */
  Object.values(alle).forEach((x) => { const w = war[x.k], o = nebenOrt(x); if (w && w[1] === gruppe(x)) { x.n = w[0]; } else if (o >= 0) { x.n = o; } });
  await browser.close(); const l = Object.values(alle).sort((a, b) => a.n - b.n || (a.t < b.t ? -1 : 1)); fs.writeFileSync(ziel, '[\n' + l.map((x) => JSON.stringify(x)).join(',\n') + '\n]\n'); const summe = (f) => { const q = l.filter(f); return q.length + ' Sätze, ' + q.reduce((s, x) => s + x.t.length, 0) + ' Zeichen'; };
  console.log('Neu in der Liste:', l.length - vorher); console.log('Alles:', summe(() => true)); console.log('für 6 bis 14:', summe((x) => /[kg]/.test(x.s))); console.log('nur ab 15:', summe((x) => x.s === 'e'));
})();
