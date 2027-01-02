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

/* Papageieninsel. Neue Oberflächen immer hier hinten anfügen, sonst ändern sich die Muster der alten */
tex('orange', function (x, y) {
  var i, a = [[2, 9], [9, 3], [10, 10], [4, 2]];
  for (i = 0; i < 4; i++) { if (x >= a[i][0] && x < a[i][0] + 4 && y >= a[i][1] && y < a[i][1] + 4 && !((x === a[i][0] || x === a[i][0] + 3) && (y === a[i][1] || y === a[i][1] + 3))) { return x === a[i][0] + 1 && y === a[i][1] + 1 ? '#FFD39A' : '#F58A1F'; } }
  return korn([['#4C9E4A'], ['#3F8E40', 0.3], ['#5CAF57', 0.22]], 2)(x, y);
});
tex('dschungel', korn([['#2F8A4C'], ['#277A42', 0.3], ['#3E9E58', 0.22], ['#1F6837', 0.1]], 2));
tex('ur_s', function (x, y) { var r = hasch(x, 0, 61) * 0.7 + hasch(x, Math.floor(y / 5), 62) * 0.3, m = hasch(x >> 1, y >> 1, 63); return m < 0.12 ? '#4F8A47' : r < 0.32 ? '#5E4334' : r < 0.64 ? '#6E5040' : '#7D5D4A'; });
tex('ur_o', function (x, y) { var d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); return d > 6.6 ? '#5E4334' : Math.floor(d) % 2 ? '#B08A6B' : '#C9A585'; });
tex('liane', function (x, y) { var m = 7 + Math.round(Math.sin(y * 0.7) * 1.6), n = 11 + Math.round(Math.sin(y * 0.6 + 2) * 1.4); return x === m || x === m + 1 ? '#3F8839' : (x === n && y < 11) ? '#4E9A45' : ((y % 5 === 1 || y % 5 === 2) && (x === m - 1 || x === m - 2)) || (y % 5 > 2 && y % 5 < 5 && (x === m + 2 || x === m + 3)) ? '#63B457' : null; });
tex('farn', function (x, y) { var d = Math.abs(x - 7.5), h = 15 - y; return h < 1 ? null : d < 1 && h < 9 ? '#2F7A3E' : (Math.abs(h - (11 - d * d * 0.16)) < 1.3 && d < 7.5) || (Math.abs(h - (7 - d * d * 0.1)) < 1.1 && d < 7) ? (hasch(x, y, 64) < 0.4 ? '#3E9450' : '#52AB5C') : (x + y) % 3 === 0 && d < 5 && h < 9 && h > 3 ? '#3E9450' : null; });
tex('bambus_s', function (x, y) { return y % 8 === 7 ? '#8AA03C' : y % 8 === 0 ? '#D3DE8A' : x % 4 === 3 ? '#A3B84E' : hasch(x >> 1, y >> 3, 65) < 0.4 ? '#B7CA5F' : '#C2D46C'; });
tex('tempel', function (x, y) { var z = Math.floor(y / 8), s = (x + z * 8) % 16, m = hasch(x >> 1, y >> 1, 66); return m < 0.13 ? '#6FA05A' : y % 8 === 7 || s === 15 ? '#8F8A74' : y % 8 === 0 ? '#D2CCB2' : hasch(z, Math.floor((x + z * 8) / 16), 67) < 0.5 ? '#BDB79C' : '#B3AD92'; });
tex('ananas', function (x, y) { var d = Math.abs(x - 7.5); return y > 6 && y < 15 && d < 3.6 - (y > 13 ? 1 : 0) ? ((x + y) % 3 === 0 || (x - y + 30) % 3 === 0 ? '#D79A0C' : '#FFC93C') : y <= 6 && (Math.abs(d - (6 - y) * 0.6) < 1 || d < 1) ? '#4E9A45' : null; });
tex('blumepink', blume('#F0588F', '#FFE27A'));
tex('fracht', function (x, y) { return x < 2 || x > 13 || y < 2 || y > 13 ? '#8A5A3C' : Math.abs(x - y) < 2 ? '#9C6A41' : (x + 1) % 4 === 0 ? '#B47A46' : '#CC935A'; });
tex('schatz', function (x, y) { return (Math.abs(x - y) < 2 || Math.abs(x + y - 15) < 2) && x > 1 && x < 14 ? '#D9412F' : ERDE(x, y); });

/* Schildkröteninsel */
var MOOS = korn([['#4C8E4B'], ['#427F43', 0.3], ['#589C54', 0.22], ['#6BAA5E', 0.05]], 2);
tex('moos_o', MOOS);
tex('moos_s', function (x, y) { return y < 4 + Math.floor(hasch(x, 1, 71) * 3) ? MOOS(x, y) : ERDE(x, y); });
tex('acker_o', function (x, y) { return y % 4 === 3 ? '#6B4730' : y % 4 === 0 ? '#9A6E4B' : hasch(x, y, 72) < 0.25 ? '#7D553A' : '#8A5F41'; });
tex('acker_s', korn([['#8A5F41'], ['#7D553A', 0.3], ['#976B49', 0.2]], 2));
tex('gold', function (x, y) { return x < 1 || y < 1 ? '#FFF0B0' : x > 14 || y > 14 ? '#C98F0C' : (x + y) % 13 === 4 || (x + y) % 13 === 5 ? '#FFE27A' : hasch(x >> 1, y >> 1, 73) < 0.2 ? '#F7BE2E' : '#FFC93C'; });
tex('marmor', function (x, y) { var a = (x * 2 + y + Math.floor(hasch(0, y >> 2, 74) * 3)) % 17; return a === 0 ? '#D5D9DE' : a === 1 ? '#E4E7EA' : hasch(x >> 1, y >> 1, 75) < 0.2 ? '#F1F2F4' : '#F8F8F9'; });
tex('dach_dunkel', function (x, y) { var z = Math.floor(y / 4), s = (x + (z % 2) * 4) % 8; return y % 4 === 3 ? '#2B3642' : s === 7 ? '#33404E' : y % 4 === 0 ? '#4A5B6B' : '#3C4A58'; });
tex('spross', function (x, y) { return (x === 7 || x === 8) && y > 9 ? '#57AA4E' : (y === 8 && (x === 4 || x === 5 || x === 10 || x === 11)) || (y === 9 && x > 3 && x < 7) || (y === 9 && x > 8 && x < 12) || (y === 10 && (x === 6 || x === 9)) ? '#7CCB62' : null; });
tex('karotte', function (x, y) { var d = Math.abs(x - 7.5), k = (x + 32) % 8, e = Math.abs(k - 3.5); return y > 11 ? (e < 2 - (y - 12) * 0.4 ? (y % 2 ? '#F58A1F' : '#ED7807') : null) : y > 2 && e < 0.6 ? '#3F8839' : y > 3 && y < 11 && (x + y) % 3 === 0 && e < 3 && d < 8 ? '#66B95B' : null; });
tex('erdbeere', function (x, y) { var i, a = [[2, 9], [9, 7], [6, 12], [12, 11]]; for (i = 0; i < 4; i++) { if (x >= a[i][0] && x < a[i][0] + 3 && y >= a[i][1] && y < a[i][1] + 3 && !(y === a[i][1] + 2 && x !== a[i][0] + 1)) { return (x + y) % 3 === 0 ? '#FFD6CC' : '#E03A3A'; } } return y > 5 && Math.abs(x - 7.5) < 3 + (y - 5) * 0.55 && hasch(x >> 1, y >> 1, 76) < 0.72 ? (hasch(x, y, 77) < 0.3 ? '#3F8839' : '#57AA4E') : null; });
tex('welk', function (x, y) { return (x === 7 || x === 8) && y > 8 ? '#9A7B4F' : (y === 9 && x > 8 && x < 12) || (y > 9 && y < 13 && x === 12) || (y === 10 && x > 3 && x < 7) || (y > 10 && y < 14 && x === 3) ? '#B8985E' : null; });
tex('kaktus_s', function (x, y) { return x % 4 === 3 ? '#3C8A4E' : y % 5 === 2 && x % 4 === 1 ? '#F4F1DC' : x % 4 === 0 ? '#6CBF72' : '#53A861'; });
tex('melone', function (x, y) { var s = (x + Math.round(Math.sin(y * 0.9) * 0.8) + 32) % 5; return s < 2 ? '#2F7D3B' : hasch(x, y >> 1, 78) < 0.2 ? '#6BBF5B' : '#7CCB66'; });
tex('tresor_v', function (x, y) { var d = Math.sqrt((x - 7.5) * (x - 7.5) + (y - 7.5) * (y - 7.5)); return x < 1 || y < 1 || x > 14 || y > 14 ? '#5D6E76' : d < 1.6 ? '#FFC93C' : d < 4.6 && (Math.abs(x - 7.5) < 0.9 || Math.abs(y - 7.5) < 0.9) ? '#3F5560' : d > 4.4 && d < 5.8 ? '#3F5560' : (x < 3 && (y === 4 || y === 11)) ? '#3F5560' : '#A9B7BC'; });
tex('tresor_s', function (x, y) { return x < 1 || y < 1 || x > 14 || y > 14 ? '#5D6E76' : (x === 3 || x === 12) && (y === 3 || y === 12) ? '#5D6E76' : '#A9B7BC'; });

/* Sternenwelt */
function kachel(rand, flaeche2, punkt) { return function (x, y) { return x < 1 || y < 1 ? heller(rand, 0.25) : x > 14 || y > 14 ? heller(rand, -0.18) : punkt && (x === 3 || x === 12) && (y === 3 || y === 12) ? punkt : hasch(x >> 2, y >> 2, 81) < 0.25 ? heller(flaeche2, 0.06) : flaeche2; }; }
tex('mond', korn([['#D6CFE4'], ['#C9C1DA', 0.3], ['#E3DDEE', 0.2], ['#B5ABC9', 0.05]], 3));
tex('mondfels', function (x, y) { var g = korn([['#938CAC'], ['#8780A1', 0.3], ['#A19ABA', 0.25]], 4)(x, y); return (y === 5 && x < 7) || (y === 11 && x > 6) || (x === 7 && y > 4 && y < 12) ? '#787193' : g; });
tex('platte', kachel('#C3CFD6', '#EDF2F4', '#A9B7BC'));
tex('metall', kachel('#4C5C6B', '#5F7182', '#8FA2B2'));
tex('leuchte', function (x, y) { var d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); return d > 6.6 ? '#4FB9CF' : d > 5.4 ? '#BDEFF8' : '#FFFFFF'; });
tex('sternenweg', function (x, y) { var r = hasch(x, y, 83); return x < 1 || y < 1 || x > 14 || y > 14 ? '#FFD45E' : r > 0.95 ? '#FFFFFF' : r < 0.2 ? '#FFE49A' : '#FFECB8'; });
tex('kristallboden', korn([['#7A65B6'], ['#6C57A8', 0.3], ['#8A76C6', 0.22], ['#B7A2EB', 0.04]], 3));
tex('zahlenstein', function (x, y) { var q = '011100100010000010000110000100000000000100'.charAt((x - 5) + (y - 4) * 6); return x > 4 && x < 11 && y > 3 && y < 11 && q === '1' ? '#FFE27A' : x < 1 || y < 1 || x > 14 || y > 14 ? '#5B4699' : hasch(x >> 1, y >> 1, 84) < 0.18 ? '#A98BE8' : '#7F68BE'; });
tex('kristall', function (x, y) { return (x * 2 + y) % 11 === 3 ? '#FFFFFF' : (x + y * 2) % 9 < 3 ? '#B79CF2' : '#9C7FE0'; });
tex('wackel_o', function (x, y) { return ((x >> 2) + (y >> 2)) % 2 ? '#F7B8D4' : '#FBD3E4'; });
tex('wackel_s', function (x, y) { return y < 4 ? ((x >> 2) % 2 ? '#F7B8D4' : '#FBD3E4') : y % 5 === 4 ? '#8ED3C7' : '#A9E3D8'; });
tex('rohr', function (x, y) { return y < 2 || y > 13 ? '#3FA3BD' : x % 8 === 3 && y > 4 && y < 11 ? '#FFE27A' : '#BDEBF5'; });
tex('rumpf', function (x, y) { return y === 0 || x === 0 ? '#D5DDE1' : y === 15 ? '#B7C3C7' : hasch(x >> 2, y >> 2, 85) < 0.2 ? '#F4F7F8' : '#FBFCFD'; });
tex('bullauge', function (x, y) { var d = Math.sqrt((x - 7.5) * (x - 7.5) + (y - 7.5) * (y - 7.5)); return d < 3.6 ? (x + y < 13 ? '#D9F6FB' : '#7CC9E0') : d < 5.6 ? '#ED7807' : y === 0 || x === 0 ? '#D5DDE1' : '#FBFCFD'; });
tex('duese', function (x, y) { return y > 11 ? (hasch(x, y, 86) < 0.5 ? '#FFB03A' : '#ED7807') : x % 4 === 3 ? '#3F4A57' : '#596675'; });
tex('helmglas', function (x, y) { return x < 1 || y < 1 || x > 14 || y > 14 ? [255, 255, 255, 135] : x > 9 && y < 7 && x - y > 6 && x - y < 9 ? [255, 255, 255, 120] : [205, 240, 255, 42]; });
tex('solar', function (x, y) { return x % 5 === 4 || y % 5 === 4 ? '#A9BCC4' : (x + y) % 5 === 1 ? '#5B8EF0' : '#2F5FC0'; });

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

/* ---------- Ab hier: Blöcke der Papageieninsel ---------- */
wuerfelblock('orangenlaub', 'Orangenbaum', 'orange', 0, 'hand', null, { ton: 2, blatt: 1, ernte: 'orange' });
wuerfelblock('dschungel', 'Dschungelblätter', 'dschungel', 0, 'hand', null, { ton: 2, blatt: 1 });
wuerfelblock('urstamm', 'Urwaldbaum', 'ur_o', 'ur_s', 'axt', ['holz', 1], { baum: 1 });
block('liane', { name: 'Liane', kreuz: TEX.liane, nimm: ['liane', 1], blatt: 1, haengt: 1 });
block('farn', { name: 'Farn', kreuz: TEX.farn, mit: 'hand', gibt: ['stroh', 1], wiegt: 1, ton: 2 });
modell('bambus', 'Bambus', [[2.500, 0, 3, 6.500, 16, 7, 'bambus_s'], [9, 0, 2, 12.500, 16, 5.500, 'bambus_s'], [8, 0, 9, 12, 16, 13, 'bambus_s'], [2, 0, 10.500, 5, 16, 13.500, 'bambus_s']], { fest: 1, mit: 'axt', gibt: ['bambus', 1] });
wuerfelblock('tempel', 'Tempelstein', 'tempel', 0, 'hacke', ['tempel', 1]);
block('fall', { name: 'Wasserfall', fall: 1 });
modell('feder', 'Papageienfeder', [[3, 0.300, 7.400, 13, 1, 8.600, '', '#FFF7E6'], [4, 0.600, 5.800, 9, 1.300, 10.200, '', '#D9412F'], [8.500, 0.600, 6.200, 11.500, 1.300, 9.800, '', '#FFC93C'], [11, 0.600, 6.800, 13.500, 1.300, 9.200, '', '#2C6FA8']], { nimm: ['feder', 1] });
modell('kokos', 'Kokosnuss', [[4.500, 0, 4.500, 11.500, 7, 11.500, '', '#7A5036'], [5.500, 6.500, 5.500, 10.500, 8, 10.500, '', '#8C6044'], [6, 5, 11.300, 7.200, 6.200, 11.800, '', '#3A2A25'], [8.800, 5, 11.300, 10, 6.200, 11.800, '', '#3A2A25']], { nimm: ['kokos', 1] });
block('ananas', { name: 'Ananas', kreuz: TEX.ananas, nimm: ['ananas', 1], wiegt: 1 });
block('blumepink', { name: 'Hibiskus', kreuz: TEX.blumepink, nimm: ['blume', 1], wiegt: 1 });
modell('theke', 'Saftstand', [[0, 12, 0, 16, 14.500, 16, 'bretter'], [0, 0, 1, 16, 12, 3, '', '#D9A468'], [1, 0, 12.500, 3.500, 12, 15, '', '#8A5A3C'], [12.500, 0, 12.500, 15, 12, 15, '', '#8A5A3C'], [2, 14.500, 4, 7, 21, 9, '', '#F58A1F'], [1.600, 21, 3.600, 7.400, 22, 9.400, '', '#FFF7E6'], [9.500, 14.500, 5, 12, 18, 7.500, '', '#FFF7E6'], [12.500, 14.500, 9, 15, 18, 11.500, '', '#FFF7E6'], [9, 14.500, 10, 11.500, 18, 12.500, '', '#FFF7E6']], { fest: 1, tun: 'theke' });
wuerfelblock('schatz', 'Rotes Kreuz', 'schatz', 'erde', 'schaufel', null);
modell('spur', 'Farbspur', [[3, 0, 3, 6.500, 0.400, 9, '', '#8B6FC0'], [3.300, 0, 9.600, 6.200, 0.400, 12, '', '#8B6FC0'], [9.500, 0, 5, 13, 0.400, 11, '', '#8B6FC0'], [9.800, 0, 11.600, 12.700, 0.400, 14, '', '#8B6FC0']], { nimm: ['spur', 1] });
modell('presse', 'Druckerpresse', [[0, 0, 1, 16, 5, 15, '', '#6B4630'], [0, 5, 6, 2.500, 16, 10, '', '#8A5A3C'], [13.500, 5, 6, 16, 16, 10, '', '#8A5A3C'], [0, 14, 5.500, 16, 16, 10.500, '', '#A66F3E'], [7, 9, 7, 9, 14, 9, '', '#8C979B'], [3, 7.500, 4, 13, 9.500, 12, '', '#3F5560'], [2.500, 5, 3.500, 13.500, 6, 12.500, '', '#FFFBF3'], [4, 11.800, 7.500, 12, 12.800, 8.500, '', '#12303A']], { fest: 1, tun: 'presse' });
modell('podest', 'Ware', [[1, 0, 1, 15, 11, 15, '', '#D9534F'], [0, 11, 0, 16, 13, 16, '', '#FFE27A']], { fest: 1, tun: 'ware' });
wuerfelblock('fracht', 'Leere Fischkiste', 'fracht', 0, '', null);
modell('bank', 'Bank', [[0, 6, 4, 16, 8, 13, 'bretter'], [0, 8, 2.500, 16, 15, 4.500, 'bretter'], [1, 0, 5, 3, 6, 12, '', '#8A5A3C'], [13, 0, 5, 15, 6, 12, '', '#8A5A3C']], { fest: 1, mit: 'hand', gibt: ['bank', 1] });
modell('scheine', 'Ein Stapel Geldscheine', [[1, 0, 3, 8, 7, 7.500, '', '#FFE27A'], [8.500, 0, 2.500, 15, 5, 7, '', '#FFE27A'], [2, 0, 8.500, 9, 9, 13, '', '#FFE27A'], [9.500, 0, 8, 15.500, 6, 12.500, '', '#FFE27A'], [3.500, 0, 2.900, 5.500, 7.100, 7.600, '', '#D99A00'], [11, 0, 2.400, 12.500, 5.100, 7.100, '', '#D99A00'], [5, 0, 8.400, 6.500, 9.100, 13.100, '', '#D99A00'], [12, 0, 7.900, 13.500, 6.100, 12.600, '', '#D99A00']], { fest: 1 });
BLOCK[B.stoffgelb].gibt = ['markise', 1];

/* ---------- Ab hier: Blöcke der Schildkröteninsel ---------- */
wuerfelblock('moos', 'Moos', 'moos_o', 'moos_s', 'schaufel', ['moos', 1], { ton: 1 });
wuerfelblock('acker', 'Beet', 'acker_o', 'acker_s', 'schaufel', ['acker', 1], { tun: 'beet' });
wuerfelblock('goldblock', 'Goldblock', 'gold', 0, 'hacke', ['goldblock', 1]);
wuerfelblock('marmor', 'Marmor', 'marmor', 0, 'hacke', ['marmor', 1]);
wuerfelblock('dachdunkel', 'Dunkles Dach', 'dach_dunkel', 0, 'hand', ['dachdunkel', 1]);
/* Was auf dem Beet wächst. Welche Sorte aus einem Keim wird, steht in spiel.wuchs */
block('spross', { name: 'Kleiner Keim', kreuz: TEX.spross, tun: 'keim' });
block('karotte', { name: 'Karotten', kreuz: TEX.karotte, nimm: ['karotte', 2], wiegt: 1 });
block('erdbeere', { name: 'Erdbeeren', kreuz: TEX.erdbeere, nimm: ['erdbeere', 3], wiegt: 1 });
modell('kaktus', 'Kaktus', [[5, 0, 5, 11, 14, 11, 'kaktus_s'], [1, 5, 6, 5, 8, 10, 'kaktus_s'], [1, 8, 6, 4, 12, 10, 'kaktus_s'], [11, 3, 6, 15, 6, 10, 'kaktus_s'], [12, 6, 6, 15, 10, 10, 'kaktus_s'], [6, 14, 6, 10, 16, 10, '', '#F0588F'], [1.500, 12, 7, 3.500, 13.500, 9, '', '#F0588F'], [12.500, 10, 7, 14.500, 11.500, 9, '', '#F0588F']], { nimm: ['kaktus', 2] });
modell('melone', 'Melone', [[2.500, 0, 2.500, 13.500, 9, 13.500, 'melone'], [3.500, 9, 3.500, 12.500, 10.500, 12.500, 'melone'], [7, 10.500, 7, 9, 12.500, 9, '', '#8A7A3C']], { nimm: ['melone', 2] });
block('welk', { name: 'Vertrocknet', kreuz: TEX.welk, mit: 'hand', gibt: ['stroh', 1] });
modell('auster', 'Auster', [[3, 0, 4, 13, 2, 12, '', '#8C979B'], [4, 2, 4.500, 12, 2.800, 11.500, '', '#EFE9F7'], [3, 2, 3, 13, 7, 4.500, '', '#7B888D'], [4, 2.500, 4.300, 12, 6.200, 4.800, '', '#D8CCEC'], [6.500, 2.800, 7, 9.500, 5.500, 10, '', '#FFFFFF']], { nimm: ['perle', 1] });
modell('perlen', 'Perlen', [[1, 0, 1, 15, 4, 15, 'perle'], [2.500, 4, 2.500, 13.500, 8, 13.500, 'perle'], [4.500, 8, 4.500, 11.500, 11, 11.500, 'perle'], [6.500, 11, 6.500, 9.500, 13, 9.500, 'perle']], { fest: 1 });
wuerfelblock('tresor', 'Tresor', 'tresor_s', 0, '', null, { v: 'tresor_v', tun: 'tresor' });
modell('schalter', 'Bankschalter', [[0, 0, 2, 16, 12, 14, '', '#2C6FA8'], [0, 12, 1, 16, 14, 15, 'marmor'], [1, 1, 13.800, 15, 11, 14.500, '', '#3F92C4']], { fest: 1, tun: 'bank' });
modell('wechseltisch', 'Wechselstube', [[0, 0, 2, 16, 12, 14, '', '#2F6B4F'], [0, 12, 1, 16, 14, 15, 'bretter'], [1, 1, 13.800, 15, 11, 14.500, '', '#4E8F3A'], [2.500, 14, 5, 6.500, 16, 9, '', '#F6A877'], [9.500, 14, 5, 13, 16.500, 8.500, '', '#FFFFFF']], { fest: 1, tun: 'wechsel' });
modell('kurstafel', 'Kurstafel', [[7, 0, 7, 9, 6, 9, '', '#7A5036'], [0, 5, 6, 16, 16, 9.500, '', '#2C4A44'], [0, 15, 5.500, 16, 16.500, 10, '', '#8A5A3C'], [2, 9, 9.300, 5.500, 13, 10, '', '#F6A877'], [6.800, 11.800, 9.300, 9.200, 12.500, 9.900, '', '#FFFFFF'], [6.800, 9.800, 9.300, 9.200, 10.500, 9.900, '', '#FFFFFF'], [10.500, 9, 9.300, 14, 13, 10, '', '#EFE9F7']], { fest: 1, tun: 'wechsel' });
modell('hebel', 'Der große Hebel', [[1, 0, 1, 15, 6, 15, 'stein'], [3, 6, 3, 13, 10, 13, '', '#6E7F86'], [2, 10, 6.500, 14, 12, 9.500, '', '#3F5560']], { fest: 1, tun: 'hebel' });
modell('st_schneiden', 'Schneiden', [[0, 11, 0, 16, 14, 16, 'bretter'], [1, 0, 1, 3.500, 11, 3.500, '', '#8A5A3C'], [12.500, 0, 1, 15, 11, 3.500, '', '#8A5A3C'], [1, 0, 12.500, 3.500, 11, 15, '', '#8A5A3C'], [12.500, 0, 12.500, 15, 11, 15, '', '#8A5A3C'], [2, 14, 3, 9, 14.600, 12, '', '#FFF7E6'], [10.500, 14, 4, 11.500, 15, 12, '', '#A9B7BC'], [12.500, 14, 4, 13.500, 15, 12, '', '#A9B7BC'], [10, 14, 10.500, 14, 15.200, 13, '', '#D9412F']], { fest: 1, tun: 'station' });
modell('st_kleben', 'Kleben', [[0, 11, 0, 16, 14, 16, 'bretter'], [1, 0, 1, 3.500, 11, 3.500, '', '#8A5A3C'], [12.500, 0, 1, 15, 11, 3.500, '', '#8A5A3C'], [1, 0, 12.500, 3.500, 11, 15, '', '#8A5A3C'], [12.500, 0, 12.500, 15, 11, 15, '', '#8A5A3C'], [3, 14, 4, 7.500, 19, 8.500, '', '#FFFBF3'], [4.200, 19, 5.200, 6.300, 21, 7.300, '', '#ED7807'], [9, 14, 5, 14, 14.800, 13, '', '#FFE27A']], { fest: 1, tun: 'station' });
modell('st_malen', 'Malen', [[0, 11, 0, 16, 14, 16, 'bretter'], [1, 0, 1, 3.500, 11, 3.500, '', '#8A5A3C'], [12.500, 0, 1, 15, 11, 3.500, '', '#8A5A3C'], [1, 0, 12.500, 3.500, 11, 15, '', '#8A5A3C'], [12.500, 0, 12.500, 15, 11, 15, '', '#8A5A3C'], [2, 14, 3, 5, 17, 6, '', '#D9412F'], [6.500, 14, 3, 9.500, 17, 6, '', '#2C6FA8'], [11, 14, 3, 14, 17, 6, '', '#FFC93C'], [3, 14, 9, 12, 14.700, 13.500, '', '#FFF7E6']], { fest: 1, tun: 'station' });
modell('st_knoten', 'Knoten', [[0, 11, 0, 16, 14, 16, 'bretter'], [1, 0, 1, 3.500, 11, 3.500, '', '#8A5A3C'], [12.500, 0, 1, 15, 11, 3.500, '', '#8A5A3C'], [1, 0, 12.500, 3.500, 11, 15, '', '#8A5A3C'], [12.500, 0, 12.500, 15, 11, 15, '', '#8A5A3C'], [4, 14, 4, 12, 18, 12, '', '#E8D3A6'], [3.500, 14.800, 3.500, 12.500, 15.600, 12.500, '', '#C9B286'], [3.500, 16.600, 3.500, 12.500, 17.400, 12.500, '', '#C9B286']], { fest: 1, tun: 'station' });
modell('dachteil', 'Ein Stück vom Dach', [[1, 0, 3, 15, 2, 9, 'dach_lila'], [3, 1.500, 7, 13, 4, 13.500, 'dach_lila'], [5, 3, 1.500, 9, 5, 5, 'dach_lila']], { nimm: ['dachlila', 1], teil: 1 });
modell('eistheke', 'Eistheke', [[0, 0, 1, 16, 12, 15, '', '#F2A9C8'], [0, 12, 0, 16, 14, 16, '', '#FFFFFF'], [1.500, 13, 3, 5, 15.500, 7, '', '#FFF3C4'], [6.200, 13, 3, 9.800, 15.500, 7, '', '#8A5A3C'], [11, 13, 3, 14.500, 15.500, 7, '', '#F0588F'], [2, 14, 9.500, 4.500, 18, 12, '', '#D9A468'], [1.700, 18, 9.200, 4.800, 21, 12.300, '', '#FFF3C4'], [11.500, 14, 9.500, 14, 18, 12, '', '#D9A468'], [11.200, 18, 9.200, 14.300, 21, 12.300, '', '#F0588F']], { fest: 1 });
modell('vogelscheuche', 'Vogelscheuche', [[7, 0, 7, 9, 16, 9, '', '#8A5A3C'], [1, 10.500, 7, 15, 12.500, 9, '', '#8A5A3C'], [4, 5, 5.500, 12, 13, 10.500, '', '#1C8C94'], [1.500, 9.800, 6, 14.500, 13, 10, '', '#1C8C94'], [4.500, 14, 4.500, 11.500, 21, 11.500, '', '#EACB6C'], [3, 20.500, 3, 13, 22, 13, '', '#8A5A3C'], [5, 22, 5, 11, 25, 11, '', '#8A5A3C'], [6, 17, 11.300, 7.200, 18.500, 11.800, '', '#12303A'], [8.800, 17, 11.300, 10, 18.500, 11.800, '', '#12303A']], { fest: 1, mit: 'hand', gibt: ['vogelscheuche', 1] });

/* ---------- Ab hier: Blöcke der Fassung 4 ---------- */
modell('geldbeutel', 'Dein verlorener Beutel', [[4, 0, 4.500, 12, 6, 11.500, '', '#A8703F'], [5, 6, 5.500, 11, 8, 10.500, '', '#C08A52'], [6, 8, 6.500, 10, 9, 9.500, '', '#FFC93C'], [4.800, 9, 5.500, 11.200, 11, 10.500, '', '#C08A52'], [6.500, 2, 11.200, 9.500, 5, 11.900, '', '#FFC93C']], { nimm: ['geldbeutel', 1], licht: 7 });

/* ---------- Ab hier: Blöcke der Sternenwelt ---------- */
wuerfelblock('mond', 'Mondstaub', 'mond', 0, 'schaufel', ['mond', 1], { ton: 1 });
wuerfelblock('mondfels', 'Mondstein', 'mondfels', 0, 'hacke', ['mondfels', 1], { ton: 1 });
wuerfelblock('platte', 'Weiße Platte', 'platte', 0, 'hacke', ['platte', 1], { schnell: 1 });
wuerfelblock('metall', 'Metallplatte', 'metall', 0, 'hacke', ['metall', 1], { schnell: 1 });
wuerfelblock('leuchte', 'Leuchtplatte', 'leuchte', 0, 'hand', ['leuchte', 1], { licht: 13, schnell: 1 });
wuerfelblock('sternenweg', 'Sternenstraße', 'sternenweg', 0, '', null, { licht: 10, schnell: 1 });
wuerfelblock('kristallboden', 'Kristallboden', 'kristallboden', 0, 'hacke', ['mondfels', 1], { ton: 1 });
wuerfelblock('zahlenstein', 'Zahlenstein', 'zahlenstein', 0, '', null, { tun: 'zahl', licht: 5 });
modell('kristall', 'Kristall', [[5.500, 0, 5.500, 10.500, 13, 10.500, 'kristall'], [2, 0, 8, 5.500, 7, 11.500, 'kristall'], [10.500, 0, 3.500, 14, 9, 7, 'kristall'], [4.500, 0, 2.500, 7, 5, 5, 'kristall'], [9, 0, 11, 11.500, 6, 13.500, 'kristall'], [6.700, 13, 6.700, 9.300, 15, 9.300, 'weiss', '#E8DCFF']], { fest: 1, mit: 'hacke', gibt: ['kristall', 1], licht: 9 });
wuerfelblock('wackel', 'Wackelboden', 'wackel_o', 'wackel_s', 'schaufel', ['wackel', 1]);
wuerfelblock('rohr', 'Blitzröhre', 'rohr', 0, '', null, { licht: 9, schnell: 1 });
wuerfelblock('rumpf', 'Raketenwand', 'rumpf', 0, 'hacke', ['rumpf', 1]);
wuerfelblock('bullauge', 'Bullauge', 'bullauge', 'bullauge', 'hacke', ['bullauge', 1], { licht: 6 });
wuerfelblock('duese', 'Düse', 'metall', 'duese', 'hacke', ['duese', 1], { licht: 8 });
modell('solar', 'Sonnendach', [[7, 0, 7, 9, 8, 9, '', '#8C979B'], [0, 8, 1, 16, 10, 15, 'solar'], [0, 7, 0, 16, 8, 16, '', '#A9BCC4']], { fest: 1, mit: 'hacke', gibt: ['solar', 1] });
modell('mast', 'Funkmast', [[4, 0, 4, 12, 3, 12, '', '#5F7182'], [6.500, 3, 6.500, 9.500, 16, 9.500, '', '#A9BCC4'], [5, 7, 5, 11, 8.200, 11, '', '#5F7182']], { fest: 1, tun: 'mast' });
modell('mastspitze', 'Funkmast', [[7, 0, 7, 9, 11, 9, '', '#A9BCC4'], [3, 5, 7.300, 13, 6.300, 8.700, '', '#5F7182'], [4.500, 8.500, 7.300, 11.500, 9.700, 8.700, '', '#5F7182'], [6, 11, 6, 10, 15, 10, 'flamme']], { fest: 1, licht: 11, hell: 1, tun: 'mast' });
modell('schuessel', 'Funkschüssel', [[6.500, 0, 6.500, 9.500, 7, 9.500, '', '#8C979B'], [1, 7, 4, 15, 9, 13, '', '#EDF2F4'], [0, 9, 3, 16, 13, 5, '', '#EDF2F4'], [0, 9, 12, 16, 11, 14, '', '#EDF2F4'], [0, 9, 5, 2, 11, 12, '', '#D5DDE1'], [14, 9, 5, 16, 11, 12, '', '#D5DDE1'], [7.300, 9, 8, 8.700, 15, 9.400, '', '#ED7807']], { fest: 1, mit: 'hacke', gibt: ['schuessel', 1] });
modell('pult', 'Schaltpult', [[1, 0, 3, 15, 9, 13, '', '#5F7182'], [0, 9, 2, 16, 11, 14, '', '#EDF2F4'], [2, 11, 3, 14, 12, 8, '', '#12303A'], [3, 11, 9.500, 5, 12.200, 11.500, '', '#D9412F'], [7, 11, 9.500, 9, 12.200, 11.500, '', '#FFC93C'], [11, 11, 9.500, 13, 12.200, 11.500, '', '#5BAE52']], { fest: 1, tun: 'pult', licht: 4 });
modell('schiene', 'Schiene', [[1, 0, 2, 3, 1.500, 3.500, '', '#8A5A3C'], [0, 0, 1, 16, 1.200, 3, '', '#8A5A3C'], [0, 0, 7, 16, 1.200, 9, '', '#8A5A3C'], [0, 0, 13, 16, 1.200, 15, '', '#8A5A3C'], [3, 1.200, 0, 5, 3, 16, '', '#C3CFD6'], [11, 1.200, 0, 13, 3, 16, '', '#C3CFD6']], {});
modell('stuetze', 'Stütze', [[6.500, 0, 6.500, 9.500, 16, 9.500, '', '#FBFCFD'], [6.300, 5, 6.300, 9.700, 9, 9.700, '', '#D9412F']], { fest: 1 });
modell('splitter', 'Sternsplitter', [[5, 0, 6, 11, 2, 10, 'weiss', '#FFE27A'], [6.500, 0, 4, 9.500, 3, 12, 'weiss', '#FFC93C'], [7, 2, 7, 9, 5, 9, 'weiss', '#FFF7DC']], { nimm: ['splitter', 1], licht: 7 });
modell('wortstein', 'Wortstein', [[3, 0, 5, 13, 11, 11, 'mondfels'], [2, 0, 4, 14, 2, 12, 'mondfels'], [4.500, 3, 11, 11.500, 9.500, 11.600, '', '#FFFBF3']], { fest: 1, tun: 'wort', licht: 5 });
modell('limostand', 'Limostand', [[0, 0, 1, 16, 12, 14, '', '#FFC93C'], [0, 12, 0, 16, 14, 16, '', '#FFFFFF'], [2, 14, 5, 5.500, 20, 8.500, '', '#FFD24D'], [2, 20, 5, 5.500, 21, 8.500, '', '#EAF7FB'], [9, 14, 4, 13, 18, 8, '', '#D9412F'], [2, 3, 14, 14, 9, 14.500, '', '#F58A1F']], { fest: 1, tun: 'limo' });
modell('hundehuette', 'Krümels Hütte', [[1, 0, 2, 15, 9, 15, 'bretter'], [0, 9, 1, 16, 11, 16, 'dach_rot'], [2, 11, 1, 14, 13, 16, 'dach_rot'], [5, 13, 1, 11, 15, 16, 'dach_rot'], [5, 0, 14.500, 11, 7, 15.200, '', '#3A2A25']], { fest: 1 });
modell('bodenluke', 'Landeplatz', [[0, 0, 0, 16, 1, 16, 'metall'], [2, 1, 2, 14, 1.300, 14, 'leuchte']], { licht: 9, schnell: 1 });
/* Diese Möbel haben eine Vorderseite und lassen sich drehen. Wie herum sie stehen, merkt sich die Welt in drehung */
['truhe', 'ofen', 'bettkopf', 'bettfuss', 'schild', 'bank', 'vogelscheuche', 'schuessel', 'stoffweiss', 'stoffrot', 'stoffsee', 'stoffgelb', 'stofflila'].forEach(function (id) { BLOCK[B[id]].dreht = 1; });
/* Was man aus dem Rucksack weglegt, liegt als Bündel am Boden. Was darin steckt, steht wie bei einer Truhe in truhen. Seit Version 4.8, deshalb ganz hinten */
modell('buendel', 'Bündel', [[4, 0, 4, 12, 5.500, 12, '', '#C9A06B'], [5, 5.500, 5, 11, 7.500, 11, '', '#B98D5A'], [6.500, 7.500, 6.500, 9.500, 10, 9.500, '', '#A8703F'], [4.800, 6.500, 4.800, 11.200, 7.400, 11.200, '', '#D9412F']], { nimm: ['buendel', 1] });
