/* ---------- Oberflächen ----------
   Jede Oberfläche ist ein Bild aus 16 mal 16 Punkten und wird beim Start gerechnet, nicht geladen.
   Eine Malfunktion bekommt Spalte und Zeile (Zeile 0 ist oben) und gibt eine Farbe zurück, null heißt durchsichtig. */
var KACHEL = 16, ZELLE = 32, ATLAS = 512, REIHE = ATLAS / ZELLE, TEX = {}, MALER = [];
function tex(name, male) { TEX[name] = MALER.length; MALER.push(male); }
/* Farbmischung: [[Farbe, Anteil], ...], der Rest bekommt die erste Farbe */
function korn(farben, grob) {
  var s = MALER.length * 7 + 3;
  return function (x, y) {
    var r = grob ? hasch(Math.floor(x / grob), Math.floor(y / grob), s) * 0.6 + hasch(x, y, s + 1) * 0.4 : hasch(x, y, s), i, a = 0;
    for (i = 1; i < farben.length; i++) { a += farben[i][1]; if (r < a) { return farben[i][0]; } }
    return farben[0][0];
  };
}
function heller(f, t) { var c = hex(f), i; for (i = 0; i < 3; i++) { c[i] = Math.round(klemme(t > 0 ? mitte(c[i], 255, t) : c[i] * (1 + t), 0, 255)); } return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''); }

var ERDE = korn([['#B9855B'], ['#AE7A50', 0.28], ['#C39167', 0.2]], 2);
var GRAS = korn([['#80C567'], ['#76BC5E', 0.3], ['#8CCF73', 0.22]], 2);
tex('weiss', function () { return '#FFFFFF'; });
tex('fein', korn([['#FFFFFF'], ['#F1F1F1', 0.3], ['#F8F8F8', 0.3]]));
tex('gras_o', GRAS);
tex('gras_s', function (x, y) { return y < 3 + Math.floor(hasch(x, 1, 5) * 3) ? GRAS(x, y) : ERDE(x, y); });
tex('erde', ERDE);
tex('sand', korn([['#F6E1AE'], ['#F1D9A1', 0.25], ['#FAEAC2', 0.25], ['#E8CD93', 0.03]]));
tex('stein', function (x, y) {
  var r = korn([['#B2BDC1'], ['#A6B2B7', 0.3], ['#BFC9CC', 0.22]], 3)(x, y);
  return (x === 4 && y > 2 && y < 7) || (y === 7 && x > 3 && x < 8) || (x === 12 && y > 9 && y < 14) || (y === 9 && x > 10 && x < 13) ? '#95A2A8' : r;
});
tex('fels', function (x, y) {
  var g = korn([['#9C94A8'], ['#908799', 0.3], ['#A9A1B4', 0.25]], 4)(x, y);
  return (y === 5 && x < 7) || (y === 11 && x > 6) || (x === 7 && y > 4 && y < 12) ? '#857C91' : g;
});
tex('tief', korn([['#5D556E'], ['#524A63', 0.35], ['#675F79', 0.2]], 3));
tex('geroell', function (x, y) {
  var a = Math.min(Math.abs((x * 3 + y) % 9 - 4), Math.abs((x - y * 2 + 40) % 11 - 5));
  return a === 0 ? '#6F667C' : korn([['#B1A8BD'], ['#A59CB1', 0.4]], 2)(x, y);
});
tex('stamm_s', function (x, y) { var r = hasch(x, 0, 9) * 0.7 + hasch(x, Math.floor(y / 4), 10) * 0.3; return r < 0.3 ? '#7A5036' : r < 0.62 ? '#8C5F40' : '#9B6D4B'; });
tex('stamm_o', function (x, y) { var d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); return d > 6.6 ? '#7A5036' : Math.floor(d) % 2 ? '#C99A6B' : '#DDB283'; });
tex('laub', korn([['#57AA4E'], ['#4A9A44', 0.3], ['#66B95B', 0.22], ['#3F8839', 0.08]], 2));
tex('apfel', function (x, y) {
  var i, a = [[3, 3], [10, 8], [4, 11]];
  for (i = 0; i < 3; i++) { if (x >= a[i][0] && x < a[i][0] + 4 && y >= a[i][1] && y < a[i][1] + 4 && !((x === a[i][0] || x === a[i][0] + 3) && (y === a[i][1] || y === a[i][1] + 3))) { return x === a[i][0] + 1 && y === a[i][1] + 1 ? '#FF9E85' : '#DB3F2C'; } }
  return korn([['#57AA4E'], ['#4A9A44', 0.3], ['#66B95B', 0.22]], 2)(x, y);
});
tex('palme_s', function (x, y) { return y % 5 === 4 ? '#A87546' : hasch(x, Math.floor(y / 5), 3) < 0.3 ? '#C08E5A' : '#CF9F6A'; });
tex('palmblatt', function (x, y) { return (x + y) % 4 === 0 ? '#549C3E' : hasch(x, y, 4) < 0.3 ? '#66B24B' : '#74C257'; });
tex('bretter', function (x, y) { var z = Math.floor(y / 4); return y % 4 === 3 ? '#B07B45' : x === (z * 7 + 3) % 16 ? '#BB8650' : hasch(x >> 1, z, 6) < 0.3 ? '#D09B61' : z % 2 ? '#DCA96E' : '#D6A268'; });
tex('ziegel', function (x, y) { var z = Math.floor(y / 4); return y % 4 === 3 || (x + z * 4) % 8 === 7 ? '#EBC3AC' : hasch(Math.floor((x + z * 4) / 8), z, 8) < 0.45 ? '#D06449' : '#DB7156'; });
[['rot', '#E05A41'], ['see', '#1F949C'], ['lila', '#93517F'], ['orange', '#EE8420'], ['blau', '#3576B2']].forEach(function (d) {
  tex('dach_' + d[0], function (x, y) { var z = Math.floor(y / 4), s = (x + (z % 2) * 4) % 8; return y % 4 === 3 ? heller(d[1], -0.24) : s === 7 ? heller(d[1], -0.12) : y % 4 === 0 ? heller(d[1], 0.14) : d[1]; });
});
tex('putz', korn([['#FFF7E6'], ['#FAEFD9', 0.25]], 2));
tex('rot', korn([['#E2573F'], ['#D94E37', 0.25]], 2));
tex('glas', function (x, y) { return x < 1 || y < 1 || x > 14 || y > 14 ? '#FFFFFF' : (x + y) % 16 === 9 || (x + y) % 16 === 10 || (x + y) % 16 === 13 ? '#E9F9FD' : '#A9DDEB'; });
[['weiss', '#F7F4EE'], ['rot', '#D9534F'], ['orange', '#ED7807'], ['gelb', '#FFC93C'], ['gruen', '#5BAE52'], ['blau', '#3F92C4'], ['lila', '#8B6FC0'], ['rosa', '#F2A9C8']].forEach(function (w) {
  tex('wolle_' + w[0], function (x, y) { var r = hasch(x >> 1, y >> 1, 12); return (x + y) % 4 === 0 && r < 0.5 ? heller(w[1], -0.08) : r > 0.75 ? heller(w[1], 0.1) : w[1]; });
});
tex('stroh', function (x, y) { return hasch(x, y >> 2, 14) < 0.35 ? '#D9B251' : y % 8 === 7 ? '#C79D3F' : '#EACB6C'; });
tex('weg', korn([['#E3D0A6'], ['#D9C497', 0.28], ['#EDDDB9', 0.2], ['#C9B286', 0.05]], 2));
tex('pflaster', function (x, y) { var z = Math.floor(y / 8), s = (x + z * 4) % 8; return y % 8 === 7 || s === 7 ? '#A89E90' : hasch(Math.floor((x + z * 4) / 8), z, 15) < 0.5 ? '#CFC6B7' : '#C4BAAA'; });
tex('kohle', function (x, y) { return hasch(x >> 1, y >> 1, 21) < 0.3 ? '#3A3F47' : korn([['#9C94A8'], ['#908799', 0.3]], 3)(x, y); });
tex('glitzer', function (x, y) { var r = hasch(x >> 1, y >> 1, 23); return r < 0.13 ? '#FFFFFF' : r < 0.34 ? '#59D6D0' : korn([['#9C94A8'], ['#908799', 0.3]], 3)(x, y); });
tex('lehm', korn([['#CC9275'], ['#C2876A', 0.3], ['#D69F83', 0.2]], 3));
tex('kiste_s', function (x, y) { return x < 1 || x > 14 || y < 1 || y > 14 ? '#6B4630' : y === 6 || y === 7 ? '#E0A63A' : x === 7 || x === 8 ? '#B98048' : '#A66F3E'; });
tex('kiste_v', function (x, y) { return x > 5 && x < 10 && y > 4 && y < 10 ? (x > 6 && x < 9 && y > 6 && y < 9 ? '#6B4630' : '#FFD766') : x < 1 || x > 14 || y < 1 || y > 14 ? '#6B4630' : y === 6 || y === 7 ? '#E0A63A' : '#A66F3E'; });
tex('kiste_o', function (x, y) { return x < 1 || x > 14 || y < 1 || y > 14 ? '#6B4630' : x === 3 || x === 12 ? '#E0A63A' : '#B47A46'; });
tex('werkbank_o', function (x, y) { return x < 1 || x > 14 || y < 1 || y > 14 ? '#8A5A3C' : (x > 2 && x < 5 && y > 3 && y < 12) ? '#8C979B' : (x > 3 && x < 9 && y > 4 && y < 7) ? '#6B4630' : (y === 11 && x > 7 && x < 14) || (x === 10 && y > 7 && y < 14) ? '#D9A468' : '#E3B77E'; });
tex('werkbank_s', function (x, y) { return y < 4 ? '#8A5A3C' : x < 3 || x > 12 ? '#A8703F' : y < 9 ? '#5E3B26' : y === 9 ? '#8A5A3C' : '#C08A52'; });
tex('ofen_v', function (x, y) { return y > 6 && y < 14 && x > 3 && x < 12 ? (y > 10 ? (hasch(x, y, 31) < 0.5 ? '#FFB03A' : '#ED7807') : '#3A3F47') : (y % 4 === 3 || (x + Math.floor(y / 4) * 4) % 8 === 7) ? '#8D9AA0' : '#AAB6BB'; });
tex('ofen_s', function (x, y) { return y % 4 === 3 || (x + Math.floor(y / 4) * 4) % 8 === 7 ? '#8D9AA0' : '#AAB6BB'; });
tex('regal', function (x, y) { var f = ['#D9534F', '#1C8C94', '#FFC93C', '#8B6FC0', '#5BAE52', '#ED7807']; return y % 8 === 7 || y < 1 || x < 1 || x > 14 ? '#8A5A3C' : y % 8 < 2 + (hasch(x >> 1, y >> 3, 33) < 0.4 ? 1 : 0) ? '#5E3B26' : f[Math.floor(hasch(x >> 1, y >> 3, 34) * 6)]; });
tex('fass_s', function (x, y) { return y === 3 || y === 12 ? '#6E7F86' : x % 4 === 3 ? '#8A5A3C' : '#B07B45'; });
tex('flamme', function (x, y) { var d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); return d < 4 ? '#FFF6CF' : d < 6.6 ? '#FFE08A' : '#F7B733'; });
/* Pflanzen: zwei gekreuzte Flächen, Rest durchsichtig */
function blume(f, m) { return function (x, y) { var d = Math.abs(x - 7.5) + Math.abs(y - 5.5); return d < 1.6 ? m : (d < 4.2 && !(Math.abs(x - 7.5) > 2 && Math.abs(y - 5.5) > 2)) ? f : (x === 7 || x === 8) && y > 7 ? '#3F8839' : (y === 12 && (x === 5 || x === 6)) || (y === 11 && (x === 9 || x === 10)) || (y === 11 && x === 4) || (y === 10 && x === 11) ? '#57AA4E' : null; }; }
tex('blumerot', blume('#E2573F', '#FFD766')); tex('blumegelb', blume('#FFC93C', '#B5651D')); tex('blumeblau', blume('#6D8FE0', '#FFF3C4'));
tex('halme', function (x, y) { var h = [9, 4, 12, 7, 3, 10, 5, 13, 6, 2, 11, 5, 8, 4, 10, 7][x], b = x % 2; return y >= h + 1 && !(b && y > 13) ? (y < h + 4 ? '#9AD97F' : x % 3 ? '#6DB458' : '#5CA24A') : null; });
tex('beeren', function (x, y) { return hasch(x >> 1, y >> 1, 41) < 0.16 ? '#7A4FB5' : korn([['#4E9E49'], ['#418C3D', 0.3], ['#5EAF57', 0.22]], 2)(x, y); });
tex('setzling', function (x, y) { var d = Math.abs(x - 7.5) + Math.abs(y - 6) * 0.9; return d < 5 ? (hasch(x, y, 43) < 0.35 ? '#4A9A44' : '#66B95B') : (x === 7 || x === 8) && y > 9 ? '#8C5F40' : null; });
tex('schatten', function (x, y) { var d = Math.sqrt((x - 7.5) * (x - 7.5) + (y - 7.5) * (y - 7.5)) / 7.5; return d > 1 ? null : [18, 48, 58, Math.round(255 * 0.55 * Math.pow(1 - d * d, 0.7))]; });
tex('strahl', function (x, y) { return [255, 255, 255, 34]; });
tex('perle', function (x, y) { return x > 1 && x < 6 && y > 1 && y < 6 ? '#FFFFFF' : '#EFE9F7'; });

/* Alle Oberflächen auf einem großen Bild. Um jede liegt ein Rand von 8 Punkten, der sie fortsetzt,
   sonst sieht man zwischen den Blöcken feine Linien von der Nachbaroberfläche */
function atlasMalen() {
  var d = new Uint8Array(ATLAS * ATLAS * 4), i, x, y, f, c, p, m, luft;
  for (i = 0; i < MALER.length; i++) {
    m = []; luft = false;
    for (y = 0; y < KACHEL; y++) { for (x = 0; x < KACHEL; x++) { f = MALER[i](x, y); if (!f) { luft = true; } m.push(f ? (typeof f === 'string' ? hex(f) : f) : null); } }
    for (y = -8; y < KACHEL + 8; y++) {
      for (x = -8; x < KACHEL + 8; x++) {
        c = luft && (x < 0 || y < 0 || x >= KACHEL || y >= KACHEL) ? null : m[((y + KACHEL) % KACHEL) * KACHEL + (x + KACHEL) % KACHEL];
        p = ((Math.floor(i / REIHE) * ZELLE + y + 8) * ATLAS + (i % REIHE) * ZELLE + x + 8) * 4;
        if (!c) { d[p] = 87; d[p + 1] = 170; d[p + 2] = 78; d[p + 3] = 0; continue; }
        d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; d[p + 3] = c.length > 3 ? c[3] : 255;
      }
    }
  }
  return d;
}
/* Wo beginnt eine Oberfläche auf dem großen Bild? */
function texU(t) { return (t % REIHE) * ZELLE + 8; }
function texV(t) { return Math.floor(t / REIHE) * ZELLE + 8; }

/* ---------- Blöcke ----------
   Die Reihenfolge steht in den Spielständen. Deshalb Neues nur hinten anhängen, nie dazwischen.
   o, s, v: Oberfläche oben, an den Seiten, vorn. fest: man kann nicht hindurchlaufen. dicht: verdeckt alles dahinter und wirft Schatten.
   mit: womit man ihn abbaut (hand, schaufel, axt, hacke), fehlt es, geht er nie kaputt. gibt: [Ding, Anzahl]. licht: leuchtet, 1 bis 15.
   nimm: liegt lose herum, ein Tippen genügt. kreuz: Pflanze. kaesten: Modell aus [x0, y0, z0, x1, y1, z1, Oberfläche, Farbe] in Sechzehnteln. */
var B = {}, BLOCK = [];
function block(id, d) { d.id = id; d.nr = BLOCK.length; d.sicht = !d.leer; B[id] = d.nr; BLOCK.push(d); }
function wuerfelblock(id, name, o, s, mit, gibt, mehr) {
  var d = { name: name, o: TEX[o], s: TEX[s || o], fest: 1, dicht: 1, mit: mit, gibt: gibt }, k;
  for (k in mehr || {}) { d[k] = mehr[k]; } if (d.v) { d.v = TEX[d.v]; } block(id, d);
}
function modell(id, name, kaesten, mehr) {
  var d = { name: name, kaesten: kaesten.map(function (k) { return [k[0], k[1], k[2], k[3], k[4], k[5], TEX[k[6] || 'weiss'], k[7] ? hex(k[7]) : [255, 255, 255]]; }) }, k;
  for (k in mehr || {}) { d[k] = mehr[k]; } block(id, d);
}
block('luft', { name: '', leer: 1 });
wuerfelblock('gras', 'Wiese', 'gras_o', 'gras_s', 'schaufel', ['erde', 1], { ton: 2 });
wuerfelblock('erde', 'Erde', 'erde', 0, 'schaufel', ['erde', 1], { ton: 1 });
wuerfelblock('sand', 'Sand', 'sand', 0, 'schaufel', ['sand', 1], { ton: 1 });
wuerfelblock('stein', 'Stein', 'stein', 0, 'hacke', ['stein', 1], { ton: 1 });
wuerfelblock('fels', 'Fels', 'fels', 0, 'hacke', ['stein', 1], { ton: 1 });
wuerfelblock('tief', 'Harter Fels', 'tief', 0, '', null, { ton: 1 });
block('wasser', { name: 'Meer', wasser: 1 });
wuerfelblock('stamm', 'Baum', 'stamm_o', 'stamm_s', 'axt', ['holz', 1], { baum: 1 });
wuerfelblock('laub', 'Blätter', 'laub', 0, 'hand', null, { ton: 2, blatt: 1 });
wuerfelblock('apfellaub', 'Apfelbaum', 'apfel', 0, 'hand', null, { ton: 2, blatt: 1, ernte: 'apfel' });
modell('palme', 'Palme', [[4, 0, 4, 12, 16, 12, 'palme_s']], { fest: 1, mit: 'axt', gibt: ['holz', 1], baum: 1 });
wuerfelblock('palmblatt', 'Palmblätter', 'palmblatt', 0, 'hand', null, { ton: 1, blatt: 1, ernte: 'palmblatt' });
wuerfelblock('bretter', 'Bretter', 'bretter', 0, 'hand', ['bretter', 1]);
wuerfelblock('ziegel', 'Ziegel', 'ziegel', 0, 'hacke', ['ziegel', 1]);
wuerfelblock('dachrot', 'Rotes Dach', 'dach_rot', 0, 'hand', ['dachrot', 1]);
wuerfelblock('dachsee', 'Türkises Dach', 'dach_see', 0, 'hand', ['dachsee', 1]);
wuerfelblock('dachlila', 'Lila Dach', 'dach_lila', 0, 'hand', ['dachlila', 1]);
wuerfelblock('dachorange', 'Oranges Dach', 'dach_orange', 0, 'hand', ['dachorange', 1]);
wuerfelblock('dachblau', 'Blaues Dach', 'dach_blau', 0, 'hand', ['dachblau', 1]);
wuerfelblock('putz', 'Weiße Wand', 'putz', 0, 'hand', ['putz', 1]);
wuerfelblock('rot', 'Rote Wand', 'rot', 0, 'hand', ['rot', 1]);
wuerfelblock('glas', 'Fenster', 'glas', 0, 'hand', ['glas', 1]);
[['weiss', 'Weiße'], ['rot', 'Rote'], ['orange', 'Orange'], ['gelb', 'Gelbe'], ['gruen', 'Grüne'], ['blau', 'Blaue'], ['lila', 'Lila'], ['rosa', 'Rosa']].forEach(function (w) { wuerfelblock('wolle' + w[0], w[1] + ' Wolle', 'wolle_' + w[0], 0, 'hand', ['wolle' + w[0], 1]); });
wuerfelblock('stroh', 'Stroh', 'stroh', 0, 'hand', ['stroh', 1]);
wuerfelblock('weg', 'Weg', 'weg', 0, 'schaufel', ['weg', 1], { schnell: 1 });
wuerfelblock('pflaster', 'Pflaster', 'pflaster', 0, 'hacke', ['pflaster', 1], { schnell: 1 });
wuerfelblock('kohle', 'Kohle', 'kohle', 0, 'hacke', ['kohle', 2]);
wuerfelblock('glitzer', 'Glitzerstein', 'glitzer', 0, 'hacke', ['glitzer', 1], { licht: 6 });
wuerfelblock('lehm', 'Lehm', 'lehm', 0, 'schaufel', ['lehm', 1], { ton: 1 });
wuerfelblock('geroell', 'Lockere Steine', 'geroell', 0, 'hacke', ['stein', 1]);
wuerfelblock('truhe', 'Truhe', 'kiste_o', 'kiste_s', 'hand', ['truhe', 1], { v: 'kiste_v', tun: 'truhe' });
wuerfelblock('werkbank', 'Werkbank', 'werkbank_o', 'werkbank_s', 'hand', ['werkbank', 1], { tun: 'werkbank' });
wuerfelblock('ofen', 'Ofen', 'ofen_s', 0, 'hacke', ['ofen', 1], { v: 'ofen_v', licht: 7 });
wuerfelblock('regal', 'Bücherregal', 'bretter', 'regal', 'hand', ['regal', 1]);
wuerfelblock('fass', 'Fass', 'stamm_o', 'fass_s', 'hand', ['fass', 1]);
modell('laterne', 'Laterne', [[6, 0, 6, 10, 1.500, 10, '', '#5E3B26'], [7, 1.500, 7, 9, 6, 9, '', '#7A5036'], [4.500, 6, 4.500, 11.500, 13, 11.500, 'flamme'], [4, 13, 4, 12, 14.500, 12, '', '#5E3B26'], [6.500, 14.500, 6.500, 9.500, 16, 9.500, '', '#5E3B26']], { fest: 1, mit: 'hand', gibt: ['laterne', 1], licht: 14, hell: 1 });
block('zaun', { name: 'Zaun', zaun: 1, fest: 1, mit: 'hand', gibt: ['zaun', 1] });
[['rot', 'Mohnblume'], ['gelb', 'Butterblume'], ['blau', 'Kornblume']].forEach(function (f) { block('blume' + f[0], { name: f[1], kreuz: TEX['blume' + f[0]], nimm: ['blume', 1], wiegt: 1 }); });
block('halme', { name: 'Hohes Gras', kreuz: TEX.halme, mit: 'hand', gibt: ['stroh', 1], wiegt: 1, ton: 2 });
wuerfelblock('beeren', 'Beerenbusch', 'beeren', 0, 'hand', null, { ton: 1, ernte: 'beeren' });
modell('muschel', 'Streifenmuschel', [[5, 0, 5, 11, 1.500, 10.500, '', '#F6A877'], [4, 1, 5.500, 12, 2.600, 9.500, '', '#FFF1E2'], [5.500, 1.500, 4.500, 7, 3.200, 9.800, '', '#ED7807'], [9, 1.500, 4.500, 10.500, 3.200, 9.800, '', '#ED7807'], [6.800, 0, 9.500, 9.200, 2, 11.500, '', '#F6A877']], { nimm: ['muschel', 1] });
modell('stock', 'Stock', [[3, 0, 7, 13, 1.600, 8.700, '', '#8C5F40'], [9, 0, 4.500, 10.500, 1.400, 7, '', '#7A5036']], { nimm: ['stock', 1] });
modell('kiesel', 'Kieselstein', [[5, 0, 6, 11, 2.500, 11, '', '#A6B2B7'], [6, 1, 5, 10, 3.200, 9, '', '#BFC9CC']], { nimm: ['kiesel', 1] });
modell('schild', 'Schild', [[7, 0, 7, 9, 8, 9, '', '#7A5036'], [1, 7, 6.500, 15, 15, 8.500, 'bretter']], { fest: 1, mit: 'hand', gibt: ['schild', 1], tun: 'schild' });
modell('bettkopf', 'Bett', [[0, 0, 0, 16, 5, 16, '', '#A66F3E'], [0, 0, 0, 16, 11, 2, '', '#8A5A3C'], [1, 5, 2, 15, 8, 16, '', '#FFFFFF'], [3, 8, 3, 13, 10, 9, '', '#FFF3C4']], { fest: 1, mit: 'hand', gibt: ['bett', 1], tun: 'bett' });
modell('bettfuss', 'Bett', [[0, 0, 0, 16, 5, 16, '', '#A66F3E'], [0, 0, 14, 16, 8, 16, '', '#8A5A3C'], [1, 5, 0, 15, 9, 14, '', '#ED7807'], [1, 9, 2, 15, 9.300, 4, '', '#FFD766']], { fest: 1, mit: 'hand', gibt: ['bett', 1], tun: 'bett' });
modell('tisch', 'Tisch', [[0, 12, 0, 16, 14.500, 16, 'bretter'], [1, 0, 1, 3.500, 12, 3.500, '', '#8A5A3C'], [12.500, 0, 1, 15, 12, 3.500, '', '#8A5A3C'], [1, 0, 12.500, 3.500, 12, 15, '', '#8A5A3C'], [12.500, 0, 12.500, 15, 12, 15, '', '#8A5A3C']], { fest: 1, mit: 'hand', gibt: ['tisch', 1] });
[['weiss', '#FFF7E6'], ['rot', '#E2573F'], ['see', '#1C8C94'], ['gelb', '#FFC93C'], ['lila', '#8C4A7A']].forEach(function (p) { modell('stoff' + p[0], 'Markise', [[0, 4, 0, 16, 7, 16, 'fein', p[1]], [0, 1, 14, 16, 4, 16, 'fein', p[1]]], { mit: 'hand' }); });
block('setzling', { name: 'Setzling', kreuz: TEX.setzling, wiegt: 1 });
modell('sockel', 'Sockel', [[1, 0, 1, 15, 3, 15, 'stein'], [3, 3, 3, 13, 12, 13, 'stein'], [1, 12, 1, 15, 15, 15, 'stein']], { fest: 1, tun: 'sockel' });
modell('seestern', 'Seestern', [[6, 0, 6, 10, 1.500, 10, '', '#F2843A'], [7, 0, 2.500, 9, 1.200, 6, '', '#F2843A'], [2.500, 0, 6.500, 6, 1.200, 8.500, '', '#F2843A'], [10, 0, 6.500, 13.500, 1.200, 8.500, '', '#F2843A'], [4.500, 0, 10, 6.500, 1.200, 13, '', '#F2843A'], [9.500, 0, 10, 11.500, 1.200, 13, '', '#F2843A']], { nimm: ['seestern', 1] });
modell('flasche', 'Flaschenpost', [[3, 0, 6, 10, 4, 10, '', '#8FD3B6'], [10, 1, 7, 13, 3, 9, '', '#8FD3B6'], [13, 0.800, 6.800, 14.500, 3.200, 9.200, '', '#B07B45'], [4.500, 1, 6.700, 9, 4.300, 9.300, '', '#FFF7E6']], { nimm: ['flasche', 1], tun: 'flasche' });
modell('glocke', 'Glocke', [[1, 0, 7, 3, 16, 9, '', '#8A5A3C'], [13, 0, 7, 15, 16, 9, '', '#8A5A3C'], [1, 14, 6.500, 15, 16, 9.500, '', '#7A5036'], [5.500, 7, 5.500, 10.500, 13, 10.500, '', '#FFC93C'], [4.500, 5.500, 4.500, 11.500, 7, 11.500, '', '#E0A63A'], [7.200, 4, 7.200, 8.800, 5.500, 8.800, '', '#6E7F86']], { fest: 1, tun: 'glocke' });
modell('tafel', 'Preistafel', [[1, 0, 7, 3, 16, 9, '', '#7A5036'], [13, 0, 7, 15, 16, 9, '', '#7A5036'], [0, 5, 6, 16, 16, 9.500, '', '#2C4A44'], [0, 15, 5.500, 16, 16.500, 10, '', '#8A5A3C']], { fest: 1, tun: 'tafel' });
modell('korb', 'Korb', [[2, 0, 2, 14, 7, 14, '', '#C08A52'], [1, 6, 1, 15, 8, 15, '', '#D9A468'], [3, 7, 3, 7, 10, 7, '', '#DB3F2C'], [8, 7, 4, 12, 10.500, 8, '', '#E2573F'], [4, 7, 8.500, 8, 10, 12.500, '', '#DB3F2C'], [9, 7, 9, 12.500, 9.800, 12.500, '', '#F2843A']], { fest: 1 });
modell('brotkorb', 'Brot', [[1, 0, 2, 15, 3, 14, '', '#C08A52'], [2, 3, 3, 7, 7, 13, '', '#C98645'], [9, 3, 3, 14, 7, 13, '', '#D9974F'], [3, 7, 5, 6, 7.600, 6.500, '', '#F0C48A'], [10, 7, 5, 13, 7.600, 6.500, '', '#F0C48A'], [3, 7, 9, 6, 7.600, 10.500, '', '#F0C48A'], [10, 7, 9, 13, 7.600, 10.500, '', '#F0C48A']], { fest: 1 });
modell('buch', 'Inselbuch', [[2, 0, 2, 14, 11, 14, '', '#8A5A3C'], [1, 11, 1, 15, 12.500, 15, '', '#A8703F'], [2, 12.500, 3, 14, 14, 13, '', '#D9534F'], [2.500, 14, 3.500, 13.500, 14.700, 12.500, '', '#FFFBF3'], [7.700, 14, 3, 8.300, 14.900, 13, '', '#D8CFBB']], { fest: 1, tun: 'buch' });
wuerfelblock('fund', 'Hier steckt etwas drin!', 'geroell', 0, 'hacke', null, { funkelt: 1 });
modell('steg', 'Steg', [[0, 12, 0, 16, 16, 16, 'bretter'], [1, 0, 1, 4, 12, 4, '', '#7A5036'], [12, 0, 12, 15, 12, 15, '', '#7A5036']], { fest: 1, schnell: 1 });
block('tuer', { name: 'Tür', tuer: 1, mit: 'hand', gibt: ['tuer', 1] });
block('tueroben', { name: 'Tür', tuer: 2, mit: 'hand', gibt: ['tuer', 1] });
modell('glas3', 'Wunschglas', [[4, 0, 4, 12, 1, 12, '', '#CFEFF5'], [4, 1, 4, 5, 11, 12, '', '#CFEFF5'], [11, 1, 4, 12, 11, 12, '', '#CFEFF5'], [5, 1, 4, 11, 6, 11, '', '#F6A877'], [5, 11, 5, 11, 13, 11, '', '#B07B45']], { fest: 1, tun: 'glas' });
