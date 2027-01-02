var BILD = {
  apfel: '<path d="M32 20c-6-6-20-4-20 12 0 14 10 24 20 21 10 3 20-7 20-21 0-16-14-18-20-12z" fill="#D9412F"/><path d="M20 26c-4 3-4 9-3 13" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/><path d="M32 21c0-6 1-9 4-12" stroke="#6B4029" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M36 14c4-6 11-6 14-4-2 6-9 8-14 4z" fill="#4E8F3A"/>',
  brot: '<path d="M8 34c-3-12 9-18 24-18s27 6 24 18c-1 3-3 4-3 6v8H11v-8c0-2-2-3-3-6z" fill="#C98645"/><path d="M12 32c0-8 9-12 20-12s20 4 20 12" fill="none" stroke="#E7B375" stroke-width="4" stroke-linecap="round"/><path d="M22 26l4 8M31 25l4 8M40 26l4 8" stroke="#8F5524" stroke-width="3" stroke-linecap="round"/>',
  fisch: '<path d="M6 32c8-14 26-16 38-2l12-9c-3 8-3 14 0 22l-12-9C32 48 14 46 6 32z" fill="#3E8FB0"/><path d="M12 34c8 7 18 8 28 0" stroke="#BFE3EE" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="17" cy="29" r="3" fill="#12303A"/><path d="M27 24c3 5 3 11 0 16" stroke="#2A6E8A" stroke-width="2.5" fill="none"/>',
  muetze: '<path d="M12 42c0-18 8-26 20-26s20 8 20 26z" fill="#8C4A7A"/><path d="M20 40c0-12 3-18 6-22M32 40V17M44 40c0-12-3-18-6-22" stroke="#A9689A" stroke-width="3" fill="none"/><rect x="8" y="40" width="48" height="11" rx="5.5" fill="#F2C9DF"/><circle cx="32" cy="13" r="7" fill="#F2C9DF"/>',
  haken: '<path d="M38 8v26c0 10-6 17-14 17S11 45 11 37" fill="none" stroke="#6E7F86" stroke-width="6" stroke-linecap="round"/><path d="M11 37l-4 7 10-1z" fill="#6E7F86"/><circle cx="38" cy="9" r="6" fill="none" stroke="#6E7F86" stroke-width="4"/><path d="M38 6c6-4 12 0 17-3" stroke="#ED7807" stroke-width="2.5" fill="none"/>',
  seil: '<ellipse cx="32" cy="40" rx="22" ry="12" fill="none" stroke="#C9A163" stroke-width="7"/><ellipse cx="32" cy="32" rx="22" ry="12" fill="none" stroke="#DDBB82" stroke-width="7"/><path d="M52 30c4-8 2-14-4-18" fill="none" stroke="#DDBB82" stroke-width="6" stroke-linecap="round"/><path d="M14 28l5 4M24 22l4 5M37 21l1 6M47 26l-4 4" stroke="#A97F41" stroke-width="2.2"/>',
  topf: '<path d="M12 26h40l-4 26c-1 4-3 5-6 5H22c-3 0-5-1-6-5z" fill="#C25B3A"/><rect x="8" y="20" width="48" height="10" rx="5" fill="#DB7650"/><path d="M18 36h28" stroke="#F3B79C" stroke-width="3" stroke-dasharray="5 4"/>',
  muschel: '<path d="M32 54c-4 0-8-2-10-5C10 42 6 30 12 20c4 0 6-4 9-7 4 1 7-2 11-3 4 1 7 4 11 3 3 3 5 7 9 7 6 10 2 22-10 29-2 3-6 5-10 5z" fill="#FFD3B0" stroke="#D9763F" stroke-width="2.400"/><path d="M32 50V13M27 49L20 16M37 49l7-33M23 46L13 24M41 46l10-22" stroke="#DB4B2A" stroke-width="3.2" stroke-linecap="round"/><path d="M24 50h16l-2 6H26z" fill="#F0B48C"/>',
  gold: '<circle cx="32" cy="32" r="23" fill="#D99A00"/><circle cx="32" cy="30" r="23" fill="#FFC93C"/><circle cx="32" cy="30" r="17" fill="none" stroke="#D99A00" stroke-width="2.5"/><path d="M32 19l3.4 7 7.6 1-5.5 5.300 1.400 7.700L32 36.300 25.100 40l1.400-7.700L21 27l7.600-1z" fill="#D99A00"/>',
  eis: '<path d="M20 32l12 26 12-26z" fill="#D9A05B"/><path d="M24 36l12 14M40 36L29 50" stroke="#B57C3A" stroke-width="2"/><circle cx="32" cy="20" r="13" fill="#F7A8B8"/><circle cx="23" cy="28" r="8" fill="#F7A8B8"/><circle cx="41" cy="28" r="8" fill="#F7A8B8"/><path d="M41 32v7" stroke="#F7A8B8" stroke-width="5" stroke-linecap="round"/><path d="M25 15c2-3 5-4 7-4" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>',
  sand: '<path d="M4 52c8-4 14-26 26-26s18 20 30 26z" fill="#EBC77B"/><path d="M14 50c7-6 10-16 16-18" stroke="#F8E1AC" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#C99B45"><circle cx="34" cy="38" r="1.8"/><circle cx="40" cy="45" r="1.800"/><circle cx="26" cy="46" r="1.800"/><circle cx="47" cy="49" r="1.800"/><circle cx="30" cy="31" r="1.800"/></g>',
  stein: '<path d="M8 50c-4-10 2-28 16-34 12-4 28 2 32 18 2 8 0 14-3 17z" fill="#8C979B"/><path d="M18 26c4-5 10-7 16-6" stroke="#C3CCCF" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36 30l6 8-3 9M20 38l6 4" stroke="#667378" stroke-width="2.600" fill="none" stroke-linecap="round"/>',
  kuh: '<ellipse cx="34" cy="34" rx="20" ry="13" fill="#fff"/><path d="M30 22c8-2 14 2 14 8s-10 6-14 2-6-8 0-10zM20 38c4-2 8 0 8 4s-7 5-10 2 0-5 2-6z" fill="#3A2A25"/><path d="M20 44v12M28 46v10M42 46v10M50 42v14" stroke="#EDE6E0" stroke-width="5" stroke-linecap="round"/><ellipse cx="13" cy="26" rx="9" ry="10" fill="#fff"/><ellipse cx="12" cy="32" rx="8" ry="5" fill="#F3B3B3"/><circle cx="10" cy="24" r="1.800" fill="#12303A"/><circle cx="17" cy="24" r="1.800" fill="#12303A"/><path d="M5 17c-2-3-1-6 1-7M20 17c3-2 3-6 1-7" stroke="#C9A163" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M54 30c5 2 4 10 3 14" stroke="#EDE6E0" stroke-width="3" fill="none"/>',
  ball: '<circle cx="32" cy="33" r="22" fill="#fff" stroke="#D8DEE0" stroke-width="1.500"/><path d="M32 11a22 22 0 0 1 19 11L32 33z" fill="#D9412F"/><path d="M51 44a22 22 0 0 1-19 11V33z" fill="#1C8C94"/><path d="M13 44a22 22 0 0 1 0-22l19 11z" fill="#FFC93C"/><circle cx="32" cy="33" r="5" fill="#fff"/>',
  drachen: '<path d="M34 4l20 20-22 26L16 18z" fill="#1C8C94"/><path d="M34 4l-2 46L16 18z" fill="#ED7807"/><path d="M16 18l38 6M34 4l-2 46" stroke="#12303A" stroke-width="1.800"/><path d="M32 50c-8 2-4 8-12 8" stroke="#12303A" stroke-width="2" fill="none"/><path d="M26 51l-5-3 1 7zM19 60l-6-3 2 6z" fill="#D9412F"/>',
  zelt: '<path d="M32 10L4 54h56z" fill="#4E8F3A"/><path d="M32 10l-10 44h20z" fill="#2F6B22"/><path d="M32 22l-6 32h12z" fill="#F8E1AC"/><path d="M32 12V4l9 3-9 3" fill="#ED7807"/>',
  wasser: '<path d="M16 12h32l-4 42c0 2-2 4-4 4H24c-2 0-4-2-4-4z" fill="#E4F3F7"/><path d="M18 26c5-4 9 3 14 0s9-3 14 0l-3 28c0 1-1 2-2 2H23c-1 0-2-1-2-2z" fill="#5BB3D0"/><path d="M24 34l1 14" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>',
  jacke: '<path d="M22 10l10 6 10-6 14 10-6 14-5-3v26H19V31l-5 3L8 20z" fill="#2C6FA8"/><path d="M32 16v41" stroke="#fff" stroke-width="2.500"/><circle cx="36" cy="28" r="1.800" fill="#fff"/><circle cx="36" cy="38" r="1.800" fill="#fff"/><path d="M22 10l10 6 10-6-4-3H26z" fill="#F2B705"/>',
  haus: '<path d="M10 30h44v26H10z" fill="#F8E1AC"/><path d="M4 32L32 8l28 24-4 4-24-20L8 36z" fill="#CD550F"/><rect x="27" y="38" width="11" height="18" rx="2" fill="#6B4029"/><rect x="15" y="36" width="8" height="8" fill="#5BB3D0"/><rect x="42" y="36" width="8" height="8" fill="#5BB3D0"/>',
  sticker: '<path d="M10 14c0-3 2-4 4-4h36c3 0 4 2 4 4v26L40 54H14c-3 0-4-2-4-4z" fill="#FFE27A"/><path d="M54 40L40 54V44c0-2 2-4 4-4z" fill="#D9A92B"/><circle cx="26" cy="27" r="2.500" fill="#12303A"/><circle cx="38" cy="27" r="2.500" fill="#12303A"/><path d="M23 35c5 6 13 6 18 0" stroke="#12303A" stroke-width="3" fill="none" stroke-linecap="round"/>',
  ranzen: '<path d="M22 14c0-8 20-8 20 0" fill="none" stroke="#6B4029" stroke-width="4"/><rect x="10" y="14" width="44" height="42" rx="8" fill="#CD550F"/><path d="M10 22c0-5 3-8 8-8h28c5 0 8 3 8 8v14H10z" fill="#ED7807"/><rect x="18" y="32" width="6" height="11" rx="2" fill="#FFE27A"/><rect x="40" y="32" width="6" height="11" rx="2" fill="#FFE27A"/>',
  rad: '<circle cx="16" cy="42" r="11" fill="none" stroke="#12303A" stroke-width="4"/><circle cx="48" cy="42" r="11" fill="none" stroke="#12303A" stroke-width="4"/><path d="M16 42l10-20h16l6 20M26 22l8 20h-18M34 42l8-20" fill="none" stroke="#D9412F" stroke-width="4" stroke-linejoin="round"/><path d="M42 22l-2-8h7M22 20h8" stroke="#12303A" stroke-width="4" fill="none" stroke-linecap="round"/>',
  konsole: '<rect x="4" y="18" width="56" height="30" rx="12" fill="#5B4B8A"/><rect x="18" y="23" width="28" height="20" rx="3" fill="#BFE8D5"/><path d="M22 38l5-6 4 4 6-8 5 10z" fill="#4E8F3A"/><path d="M11 29v8M7 33h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="53" cy="30" r="2.500" fill="#FFC93C"/><circle cx="53" cy="37" r="2.500" fill="#F7A8B8"/>',
  schein: '<rect x="4" y="16" width="56" height="32" rx="4" fill="#6FAF8E"/><rect x="8" y="20" width="48" height="24" rx="2" fill="none" stroke="#DDF1E6" stroke-width="2"/><circle cx="32" cy="32" r="8" fill="#DDF1E6"/><path d="M35 28.500c-4-2-7 0-7 3.500s3 5.500 7 3.500M26.500 31h6M26.500 33.500h5" stroke="#2F6B4F" stroke-width="1.800" fill="none"/>',
  karte: '<rect x="6" y="14" width="52" height="36" rx="6" fill="#2C6FA8"/><rect x="6" y="21" width="52" height="7" fill="#12303A"/><rect x="12" y="33" width="11" height="9" rx="2" fill="#FFC93C"/><path d="M30 41h20" stroke="#BFE3EE" stroke-width="3" stroke-linecap="round"/>',
  handy: '<rect x="17" y="4" width="30" height="56" rx="6" fill="#12303A"/><rect x="21" y="11" width="22" height="38" rx="1" fill="#BFE3EE"/><circle cx="32" cy="54.500" r="2.500" fill="#5B7780"/><path d="M26 30l5 5 8-10" stroke="#1E8449" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  bitcoin: '<circle cx="32" cy="32" r="24" fill="#CD550F"/><circle cx="32" cy="30" r="24" fill="#ED7807"/><path d="M26 19h9c9 0 9 10 2 11 9 1 9 12-1 12H26zM26 30h10M23 19h4M23 42h4M29 14v5M35 14v5M29 42v5M35 42v5" fill="none" stroke="#fff" stroke-width="3.400" stroke-linejoin="round"/>',
  barren: '<path d="M18 22h28l10 24H8z" fill="#FFC93C"/><path d="M18 22h28l3 7H15z" fill="#FFE27A"/><path d="M8 46h48v4H8z" fill="#D99A00"/>',
  fuesse: '<path d="M14 34c-5-10-2-22 6-22s10 10 7 20c-1 4-11 6-13 2zM15 42l11-2c1 7-1 12-5 12s-6-5-6-10z" fill="#12303A"/><path d="M38 26c-3-10 0-20 7-20s11 12 6 22c-2 4-12 2-13-2zM39 32l11 2c0 6-3 10-6 10-4 0-6-5-5-12z" fill="#CD550F"/>',
  goldweg: '<path d="M18 22h28l10 24H8z" fill="#FFC93C"/><path d="M18 22h28l3 7H15z" fill="#FFE27A"/><path d="M8 46h48v4H8z" fill="#D99A00"/><path d="M14 12l36 44M50 12L14 56" stroke="#D9412F" stroke-width="6" stroke-linecap="round"/>',
  stern: '<path d="M32 6l8 17 18 2-13 13 3 19-16-9-16 9 3-19L6 25l18-2z" fill="#FFC93C"/><path d="M32 14l-4 13-12 2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>',
  boot: '<path d="M6 42h52c-3 9-8 13-14 13H20c-6 0-11-4-14-13z" fill="#CD550F"/><path d="M31 6v34H10z" fill="#fff"/><path d="M35 14v26h18z" fill="#FFE27A"/><path d="M33 4v38" stroke="#6B4029" stroke-width="3"/><path d="M4 58c5-4 9 2 14 0s9-2 14 0 9 2 14 0 9-2 14 0" stroke="#1C8C94" stroke-width="3" fill="none"/>',
  palme: '<path d="M33 28c-1 12-2 20-6 30h9c2-10 2-20 1-30z" fill="#A9744F"/><path d="M34 26C24 14 12 18 7 28c10-5 18-5 27-2zM34 26C28 10 18 6 12 8c10 3 16 9 22 18zM34 26c6-14 17-16 23-13-10 2-16 6-23 13zM34 26c12-6 20 0 23 11-8-7-14-10-23-11z" fill="#3E9A4A"/><circle cx="30" cy="29" r="3.500" fill="#6B4029"/><circle cx="37" cy="30" r="3.500" fill="#6B4029"/>',
  krebs: '<path d="M16 40L6 46M18 46l-9 8M48 40l10 6M46 46l9 8" stroke="#C93E2B" stroke-width="4" stroke-linecap="round"/><path d="M16 32C8 30 6 22 10 14c3 4 4 6 7 6 0-3 2-5 4-6 3 8 1 15-5 18zM48 32c8-2 10-10 6-18-3 4-4 6-7 6 0-3-2-5-4-6-3 8-1 15 5 18z" fill="#E4573D"/><ellipse cx="32" cy="42" rx="19" ry="14" fill="#E4573D"/><path d="M26 30v-6M38 30v-6" stroke="#C93E2B" stroke-width="3.500"/><circle cx="26" cy="22" r="5" fill="#fff"/><circle cx="38" cy="22" r="5" fill="#fff"/><circle cx="27" cy="22" r="2.400" fill="#12303A"/><circle cx="37" cy="22" r="2.400" fill="#12303A"/><path d="M25 43c4 5 10 5 14 0" stroke="#7E1F12" stroke-width="3" fill="none" stroke-linecap="round"/>',
  sonne: '<g stroke="#F2A900" stroke-width="5" stroke-linecap="round"><path d="M32 4v7M32 53v7M4 32h7M53 32h7M12 12l5 5M47 47l5 5M12 52l5-5M47 17l5-5"/></g><circle cx="32" cy="32" r="16" fill="#FFC93C"/><path d="M26 34c3 4 9 4 12 0" stroke="#A36F00" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="27" cy="29" r="1.800" fill="#A36F00"/><circle cx="37" cy="29" r="1.800" fill="#A36F00"/>',
  buch: '<path d="M6 14c10-4 20-3 26 3 6-6 16-7 26-3v38c-10-3-20-2-26 4-6-6-16-7-26-4z" fill="#CD550F"/><path d="M10 13c8-2 16-1 22 5v34c-6-4-14-5-22-3zM54 13c-8-2-16-1-22 5v34c6-4 14-5 22-3z" fill="#FFF8EC"/><path d="M15 23c4-1 8 0 12 2M15 31c4-1 8 0 12 2M15 39c4-1 8 0 12 2M49 23c-4-1-8 0-12 2M49 31c-4-1-8 0-12 2M49 39c-4-1-8 0-12 2" stroke="#8A9BA1" stroke-width="2.200" fill="none"/>',
  schloss: '<path d="M20 28v-8c0-16 24-16 24 0v8" fill="none" stroke="#6E7F86" stroke-width="6"/><rect x="12" y="27" width="40" height="31" rx="7" fill="#FFC93C"/><circle cx="32" cy="40" r="4.500" fill="#12303A"/><path d="M32 42v8" stroke="#12303A" stroke-width="4" stroke-linecap="round"/>',
  glas: '<path d="M18 10h28v8c6 4 8 9 8 15v18c0 5-3 8-8 8H18c-5 0-8-3-8-8V33c0-6 2-11 8-15z" fill="#E4F3F7"/><rect x="16" y="6" width="32" height="8" rx="3" fill="#ED7807"/><path d="M17 34v14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
  uhr: '<circle cx="32" cy="34" r="22" fill="#1C8C94"/><circle cx="32" cy="34" r="16" fill="#fff"/><path d="M32 24v10l7 5" stroke="#12303A" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M26 6h12M32 6v6" stroke="#12303A" stroke-width="4" stroke-linecap="round"/>',
  saege: '<path d="M4 26l40-8v20z" fill="#B7C3C7"/><path d="M4 26l5 6 3-3 4 5 4-4 4 6 4-4 4 6 4-4 4 6 4-4v2L4 28z" fill="#6E7F86"/><path d="M42 14h14c4 0 5 4 4 8l-4 18c-1 4-10 4-14 0z" fill="#CD550F"/><circle cx="50" cy="27" r="4" fill="#FFF8EC"/>',
  rucksack: '<path d="M22 16c0-12 20-12 20 0" fill="none" stroke="#2F6B22" stroke-width="4"/><path d="M12 30c0-10 6-16 20-16s20 6 20 16v22c0 4-2 6-6 6H18c-4 0-6-2-6-6z" fill="#4E8F3A"/><rect x="18" y="36" width="28" height="16" rx="4" fill="#79B862"/><path d="M18 26h28" stroke="#2F6B22" stroke-width="4"/><rect x="29" y="34" width="6" height="8" rx="2" fill="#FFC93C"/>',
  lupe: '<circle cx="26" cy="26" r="17" fill="#E4F3F7" stroke="#12303A" stroke-width="5"/><path d="M39 39l16 16" stroke="#CD550F" stroke-width="8" stroke-linecap="round"/><path d="M17 24c1-5 5-8 9-8" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>',
  tausch: '<path d="M10 24h34M36 14l10 10-10 10" fill="none" stroke="#1C8C94" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M54 44H20M28 34L18 44l10 10" fill="none" stroke="#ED7807" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
  euro: '<circle cx="32" cy="32" r="23" fill="#B9B2AC"/><circle cx="32" cy="32" r="16" fill="#FFD766"/><path d="M38 25c-7-4-13 0-13 7s6 11 13 7M21 30h12M21 35h11" stroke="#7A5C00" stroke-width="3" fill="none" stroke-linecap="round"/>'
};

function ic(name, klasse) {
  return '<svg class="kid-ic ' + (klasse || '') + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#kid-i-' + name + '"></use></svg>';
}
function icRoh(name, px) {
  return '<svg viewBox="0 0 64 64" width="' + px + '" height="' + px + '">' + BILD[name] + '</svg>';
}
function symbole() {
  var s = '<svg width="0" height="0" aria-hidden="true" focusable="false">', n;
  for (n in BILD) { s += '<symbol id="kid-i-' + n + '" viewBox="0 0 64 64">' + BILD[n] + '</symbol>'; }
  return s + '</svg>';
}

var WER = {
  mila: { name: 'Mila', haut: '#A0653F', haar: '#2B1B17', kleid: '#ED7807', rand: '#CD550F', art: 'zoepfe' },
  ben: { name: 'Ben', haut: '#F6CFAE', haar: '#C9672C', kleid: '#1C8C94', rand: '#136A70', art: 'strubbel', hose: '#2C6FA8', streifen: 1, punkte: 1 },
  wolle: { name: 'Frau Wolle', haut: '#EDBE9A', haar: '#D5D2CE', kleid: '#8C4A7A', rand: '#6E365E', art: 'dutt', brille: 1, schal: 1, gross: 1 },
  jonte: { name: 'Opa Jonte', haut: '#E3A983', haar: '#F4F1EC', kleid: '#F2B705', rand: '#C69300', art: 'kappe', hose: '#3F5560', bart: 1, gross: 1 },
  ada: { name: 'Ada', haut: '#6B4029', haar: '#1F1512', kleid: '#5BB3D0', rand: '#3E8FB0', art: 'haube', schuerze: 1, gross: 1 },
  tarik: { name: 'Tarik', haut: '#C98A5B', haar: '#2A1C18', kleid: '#4E8F3A', rand: '#2F6B22', art: 'kurz', hose: '#8A5A3C', gross: 1 },
  lin: { name: 'Lin', haut: '#F3CFA5', haar: '#1D1A1F', kleid: '#D9534F', rand: '#A93430', art: 'pony' },
  klunker: { name: 'Käpt’n Klunker', haut: '#EFBE98', haar: '#5B3420', kleid: '#2C3E70', rand: '#1C2A52', art: 'hut', hose: '#5E3B26', schnurr: 1, gross: 1 },
  noa: { name: 'Noa', haut: '#E8B48C', haar: '#7A3B1E', kleid: '#7564AB', rand: '#5B4B8A', art: 'locken', hose: '#2F6B4F', rolli: 1 },
  rosa: { name: 'Rosa', haut: '#C98A5B', haar: '#3A2A25', kleid: '#ED7807', rand: '#CD550F', art: 'helm', hose: '#3F5560', weste: 1, gross: 1 },
  plapper: { name: 'Plapper', tier: 'papagei', lage: 'translate(-4 58) scale(1.780)' },
  /* Gäste am Saftstand */
  g1: { name: 'Gast', haut: '#8A5636', haar: '#1F1512', kleid: '#5BB3D0', rand: '#3E8FB0', art: 'kurz', hose: '#6B4029' },
  g2: { name: 'Gast', haut: '#F6D7B8', haar: '#E0B04A', kleid: '#4E8F3A', rand: '#2F6B22', art: 'pony' },
  g3: { name: 'Gast', haut: '#D9A077', haar: '#5B3420', kleid: '#F2B705', rand: '#C69300', art: 'strubbel', hose: '#8C4A7A' },
  g4: { name: 'Gast', haut: '#6B4029', haar: '#1F1512', kleid: '#D9534F', rand: '#A93430', art: 'zoepfe' }
};
function figurInhalt(id, laune, arme) {
  var w = WER[id], s = '', mund, y = 0;
  if (w.malt) { return w.malt(laune, arme); }
  if (w.tier) { return '<ellipse cx="50" cy="164" rx="' + (w.schatten || 24) + '" ry="5" fill="#12303A" opacity=".16"/><g transform="' + w.lage + '">' + BILD[w.tier] + '</g>'; }
  s += '<ellipse cx="50" cy="166" rx="' + (w.rolli ? 36 : 26) + '" ry="5" fill="#12303A" opacity=".16"/>';
  if (w.rolli) {
    s += '<g fill="none"><ellipse cx="20" cy="130" rx="7" ry="33" stroke="#3A2A25" stroke-width="5"/><ellipse cx="80" cy="130" rx="7" ry="33" stroke="#3A2A25" stroke-width="5"/><ellipse cx="20" cy="130" rx="3" ry="24" stroke="#B7C3C7" stroke-width="2.500"/><ellipse cx="80" cy="130" rx="3" ry="24" stroke="#B7C3C7" stroke-width="2.500"/></g><rect x="27" y="92" width="46" height="42" rx="7" fill="#3F5560"/><path d="M20 130h60" stroke="#6E7F86" stroke-width="4"/>' +
      '<path d="M38 136v20M62 136v20" stroke="' + w.hose + '" stroke-width="12"/><path d="M29 163h17v-8h-9c-5 0-8 3-8 8zM71 163H54v-8h9c5 0 8 3 8 8z" fill="#3A2A25"/><path d="M27 165h46" stroke="#6E7F86" stroke-width="4" stroke-linecap="round"/><path d="M32 122h36c5 0 7 5 7 10l-1 9H26l-1-9c0-5 2-10 7-10z" fill="' + w.hose + '"/><g transform="translate(0 13)">';
  } else { s += '<path d="M42 130v30M58 130v30" stroke="' + (w.anzug || w.haut) + '" stroke-width="9"/><path d="M34 164h14v-6h-8c-4 0-6 3-6 6zM66 164H52v-6h8c4 0 6 3 6 6z" fill="#3A2A25"/>'; }
  if (w.art === 'zoepfe') { s += '<circle cx="22" cy="36" r="13" fill="' + w.haar + '"/><circle cx="78" cy="36" r="13" fill="' + w.haar + '"/>'; }
  if (w.art === 'pony') { s += '<path d="M20 48c0-40 60-40 60 0v34H20z" fill="' + w.haar + '"/>'; }
  if (w.art === 'dutt') { s += '<circle cx="50" cy="14" r="12" fill="' + w.haar + '"/>'; }
  if (w.art === 'locken') { s += '<g fill="' + w.haar + '"><circle cx="21" cy="44" r="12"/><circle cx="20" cy="62" r="11"/><circle cx="79" cy="44" r="12"/><circle cx="80" cy="62" r="11"/><circle cx="30" cy="28" r="13"/><circle cx="70" cy="28" r="13"/><circle cx="50" cy="21" r="14"/></g>'; }
  if (w.art === 'helm') { s += '<path d="M21 44h12v34c-9 0-12-8-12-34zM79 44H67v34c9 0 12-8 12-34z" fill="' + w.haar + '"/>'; }
  if (arme === 'hoch') {
    s += '<path d="M34 92L16 66M66 92l18-26" stroke="' + (w.anzug || w.haut) + '" stroke-width="9" stroke-linecap="round"/>';
  } else if (arme === 'stolz') { /* eine Hand in der Hüfte, die andere hält etwas hoch */
    s += '<path d="M34 92L15 104l15 13M66 92l20-30" stroke="' + (w.anzug || w.haut) + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  } else if (arme === 'zeigt') {
    s += '<path d="M34 92L20 116M66 92l24-8" stroke="' + (w.anzug || w.haut) + '" stroke-width="9" stroke-linecap="round"/>';
  } else {
    s += '<path d="M34 92L20 116M66 92l14 24" stroke="' + (w.anzug || w.haut) + '" stroke-width="9" stroke-linecap="round"/>';
  }
  if (w.hose) {
    s += (w.rolli ? '' : '<path d="M31 114h38l1 40H53l-3-26-3 26H30z" fill="' + w.hose + '"/>') + '<path d="M34 82q16-8 32 0l5 38q-21 7-42 0z" fill="' + w.kleid + '"/><path d="M29.600 115l-.600 5q21 7 42 0l-.600-5q-20 7-40.800 0z" fill="' + w.rand + '"/>';
  } else {
    s += '<path d="M34 82q16-8 32 0l11 52q-27 9-54 0z" fill="' + w.kleid + '"/><path d="M23.500 128l-.500 6q27 9 54 0l-1-6q-26 9-52.500 0z" fill="' + w.rand + '"/>';
  }
  if (w.streifen) { s += '<path d="M33 92q17 6 34 0M31.500 104q18 6 37 0" stroke="#EAF6F6" stroke-width="4" fill="none"/>'; }
  if (w.weste) { s += '<path d="M41 80l-2 40M59 80l2 40M32 104q18 6 36 0" stroke="#FFF3C4" stroke-width="4" fill="none"/>'; }
  if (w.schuerze) { s += '<path d="M39 90h22l6 42q-17 6-34 0z" fill="#fff"/>'; }
  if (w.art === 'hut') { s += '<path d="M50 84v32" stroke="#FFC93C" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round"/>'; }
  s += '<circle cx="23" cy="54" r="5" fill="' + w.haut + '"/><circle cx="77" cy="54" r="5" fill="' + w.haut + '"/><circle cx="50" cy="52" r="28" fill="' + w.haut + '"/>';
  if (w.schal) { s += '<path d="M31 78q19 12 38 0l2 9q-21 12-42 0z" fill="#F2C9DF"/><path d="M60 88l4 22 9-2-5-22z" fill="#E3A9C8"/>'; }
  if (w.bart) { s += '<path d="M24 56c2 34 50 34 52 0-6 8-12 6-26 6s-20 2-26-6z" fill="' + w.haar + '"/>'; }
  if (w.art === 'zoepfe') { s += '<path d="M22 50c0-34 56-34 56 0-8-16-20-18-28-18s-20 2-28 18z" fill="' + w.haar + '"/><circle cx="26" cy="44" r="3.500" fill="#FFC93C"/><circle cx="74" cy="44" r="3.500" fill="#FFC93C"/>'; }
  if (w.art === 'strubbel') { s += '<path d="M21 50c-4-14 4-22 8-22 0-6 8-10 12-6 4-6 14-6 16 0 8-3 14 3 14 9 6 2 10 10 8 19-6-6-8-12-14-12-6 2-12-2-16-4-6 6-18 4-28 16z" fill="' + w.haar + '"/>'; }
  if (w.art === 'kurz') { s += '<path d="M21 48c-2-34 60-34 58 0-4-10-8-14-14-14H35c-6 0-10 4-14 14z" fill="' + w.haar + '"/>'; }
  if (w.art === 'pony') { s += '<path d="M22 52c-2-36 58-36 56 0-6-4-4-12-8-12H30c-4 0-2 8-8 12z" fill="' + w.haar + '"/>'; }
  if (w.art === 'dutt') { s += '<path d="M22 48c-2-32 58-32 56 0-10-16-18-16-28-16s-18 0-28 16z" fill="' + w.haar + '"/>'; }
  if (w.art === 'kappe') { s += '<path d="M23 40c0-28 54-28 54 0z" fill="#1C2A52"/><path d="M18 40h64c0 5-12 6-32 6s-32-1-32-6z" fill="#12303A"/><circle cx="50" cy="28" r="5" fill="#FFC93C"/>'; }
  if (w.art === 'haube') { s += '<path d="M26 38c-14-10-2-26 10-22 4-14 26-14 30 0 12-4 22 12 8 22z" fill="#fff"/><path d="M26 36h48v7H26z" fill="#E4EDF0"/>'; }
  if (w.art === 'locken') { s += '<g fill="' + w.haar + '"><circle cx="31" cy="33" r="9"/><circle cx="44" cy="28" r="9"/><circle cx="58" cy="28" r="9"/><circle cx="70" cy="34" r="9"/></g><path d="M36 21c10-6 22-4 30 3" stroke="#FFC93C" stroke-width="5" fill="none" stroke-linecap="round"/>'; }
  if (w.art === 'helm') { s += '<path d="M22 39c0-32 56-32 56 0z" fill="#FFC93C"/><path d="M15 39h70c0 5-10 7-35 7s-35-2-35-7z" fill="#D99A00"/><path d="M45 14c3-2 7-2 10 0v25H45z" fill="#FFE27A"/>'; }
  if (w.art === 'hut') { s += '<path d="M10 38c10 4 14-22 40-22s30 26 40 22c-8 12-20 8-40 8s-32 4-40-8z" fill="#1C2A52"/><path d="M12 39c14 8 62 8 76 0" stroke="#FFC93C" stroke-width="3" fill="none"/>'; }
  s += (laune === 'strahlt' ? '<path d="M34.500 54q5.500-8 11 0M54.500 54q5.500-8 11 0" stroke="#12303A" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<circle cx="40" cy="' + (52 + y) + '" r="3.400" fill="#12303A"/><circle cx="60" cy="52" r="3.400" fill="#12303A"/>') + '<circle cx="33" cy="61" r="4.500" fill="#E4573D" opacity=".28"/><circle cx="67" cy="61" r="4.500" fill="#E4573D" opacity=".28"/>';
  if (w.brille) { s += '<circle cx="40" cy="52" r="8" fill="none" stroke="#12303A" stroke-width="2.200"/><circle cx="60" cy="52" r="8" fill="none" stroke="#12303A" stroke-width="2.200"/><path d="M48 52h4" stroke="#12303A" stroke-width="2.200"/>'; }
  if (w.punkte) { s += '<g fill="#C9672C" opacity=".7"><circle cx="45" cy="59" r="1"/><circle cx="50" cy="61" r="1"/><circle cx="55" cy="59" r="1"/></g>'; }
  if (laune === 'staunt') { mund = '<ellipse cx="50" cy="67" rx="4.500" ry="6" fill="#7E1F12"/><path d="M35 43l8-2M65 43l-8-2" stroke="#12303A" stroke-width="2.200" stroke-linecap="round"/>'; }
  else if (laune === 'traurig') { mund = '<path d="M42 69q8-7 16 0" stroke="#7E1F12" stroke-width="3" fill="none" stroke-linecap="round"/>'; }
  else if (laune === 'denkt') { mund = '<path d="M44 67h11" stroke="#7E1F12" stroke-width="3" stroke-linecap="round"/><path d="M56 42l9-3" stroke="#12303A" stroke-width="2.200" stroke-linecap="round"/>'; }
  else if (laune === 'frech') { mund = '<path d="M42 66q10 6 17-3" stroke="#7E1F12" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M35 42l9 3M65 42l-9 3" stroke="#12303A" stroke-width="2.600" stroke-linecap="round"/>'; }
  else if (laune === 'strahlt') { mund = '<path d="M38 61q12 17 24 0z" fill="#7E1F12"/><path d="M40.500 62.500h19l-1.500 2.500h-16z" fill="#fff"/>'; }
  else { mund = '<path d="M41 64q9 10 18 0z" fill="#7E1F12"/>'; }
  if (w.schnurr) { s += '<path d="M50 60c-8-4-16 0-18 6 8-1 12 0 18-3 6 3 10 2 18 3-2-6-10-10-18-6z" fill="' + w.haar + '"/>'; mund = mund.replace(/cy="67"/, 'cy="72"'); if (laune !== 'staunt') { mund = '<path d="M44 70q6 4 12 0" stroke="#7E1F12" stroke-width="2.600" fill="none" stroke-linecap="round"/>' + (laune === 'frech' ? '<path d="M35 42l9 3M65 42l-9 3" stroke="#12303A" stroke-width="2.600" stroke-linecap="round"/>' : ''); } }
  /* Raumhelm */
  if (w.anzug) { mund += '<circle cx="50" cy="47" r="45" fill="#BFE8F5" opacity=".2"/><circle cx="50" cy="47" r="45" fill="none" stroke="#E4F6FB" stroke-width="3" opacity=".9"/><path d="M17 33q7-15 21-22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/><path d="M30 84q20 9 40 0" stroke="#C7D5DA" stroke-width="7" fill="none" stroke-linecap="round"/>'; }
  return s + mund + (w.rolli ? '</g>' : '');
}
function figur(id, laune, arme) {
  return '<svg class="kid-figur" viewBox="0 0 100 172" aria-hidden="true" focusable="false">' + figurInhalt(id, laune, arme) + '</svg>';
}

function himmel(f, m) {
  return '<rect width="800" height="400" fill="' + f + '"/>' + (m ? '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="34" fill="' + m[2] + '"/>' : '');
}
var WOLKE = '<path d="M0 30c0-14 18-18 24-8 6-16 34-14 36 4 14-4 24 14 8 20H8C2 46 0 38 0 30z" fill="#fff" opacity=".9"/>';
var ORT = {
  strand: himmel('#BDE6EC', [690, 70, '#FFD766']) + '<g transform="translate(120 50)">' + WOLKE + '</g><g transform="translate(430 86) scale(.8)">' + WOLKE + '</g><path d="M0 190h800v90H0z" fill="#1C8C94"/><path d="M0 206c60-12 90 12 150 0s90 12 150 0 90 12 150 0 90 12 150 0 130 12 200 0" stroke="#7CC7CC" stroke-width="5" fill="none"/><path d="M0 270c140-34 300-10 440-24 140-12 250-4 360 14v140H0z" fill="#F7E0AC"/><path d="M0 300c180-20 420 10 800-10v110H0z" fill="#EFCF8C"/>',
  dorf: himmel('#CDEBDD', [90, 70, '#FFD766']) + '<g transform="translate(560 44)">' + WOLKE + '</g><path d="M0 230c120-80 220-60 340-20s280-70 460-10v200H0z" fill="#8CC47A"/><g transform="translate(60 120) scale(2.200)">' + BILD.haus + '</g><g transform="translate(610 110) scale(2.400)">' + BILD.haus + '</g><g transform="translate(470 130) scale(1.700)">' + BILD.palme + '</g><path d="M0 290c200-30 520-20 800 0v110H0z" fill="#6FAE5F"/><path d="M260 400c20-60 90-90 140-110h60c-30 30-50 70-50 110z" fill="#EFCF8C"/>',
  labor: '<rect width="800" height="400" fill="#F3E3CF"/><path d="M0 0h800v300H0z" fill="#EBD3B6"/><path d="M0 60h800M0 130h800M0 200h800M0 270h800" stroke="#DDBF9B" stroke-width="4"/><rect x="60" y="50" width="150" height="120" rx="10" fill="#BDE6EC"/><path d="M135 50v120M60 110h150" stroke="#A9744F" stroke-width="8"/><rect x="60" y="50" width="150" height="120" rx="10" fill="none" stroke="#A9744F" stroke-width="10"/><rect x="560" y="60" width="190" height="14" fill="#A9744F"/><g transform="translate(570 10) scale(.8)">' + BILD.topf + '</g><g transform="translate(630 8) scale(.8)">' + BILD.uhr + '</g><g transform="translate(690 10) scale(.8)">' + BILD.schloss + '</g><rect y="300" width="800" height="100" fill="#A9744F"/><path d="M0 330h800M0 364h800" stroke="#8A5A3C" stroke-width="4"/>',
  hoehle: '<rect width="800" height="400" fill="#4A3A4A"/><path d="M0 0h800v90c-40 30-60-20-100 10s-70 40-110-10-80 50-130 10-90 40-130 0-80 30-120-6-70 40-110 10-70 20-100-10z" fill="#342737"/><path d="M0 320c120-30 260 10 400-10s280-10 400 10v80H0z" fill="#342737"/><ellipse cx="150" cy="210" rx="90" ry="90" fill="#ED7807" opacity=".18"/><path d="M140 240h20l-4 60h-12z" fill="#A9744F"/><path d="M150 180c22 24 22 58 0 62-22-4-22-38 0-62z" fill="#FFC93C"/><path d="M150 206c10 14 10 30 0 34-10-4-10-20 0-34z" fill="#ED7807"/><g opacity=".55" transform="translate(330 120)"><g transform="scale(1.100)">' + BILD.muschel + '</g><g transform="translate(110 10) scale(1.100)">' + BILD.gold + '</g><g transform="translate(220 0) scale(1.100)">' + BILD.schein + '</g></g>',
  markt: himmel('#FCE3C4', [700, 64, '#FFC93C']) + '<path d="M0 250c200-40 500-40 800 0v150H0z" fill="#EFCF8C"/><g transform="translate(40 90)"><path d="M10 40h180v150H10z" fill="#A9744F"/><path d="M0 40l16-40h168l16 40z" fill="#D9412F"/><path d="M40 40l8-40h28l-4 40zM104 40V0h28l6 40z" fill="#fff"/><path d="M22 60h156v60H22z" fill="#5E3B26"/></g><g transform="translate(560 90)"><path d="M10 40h180v150H10z" fill="#A9744F"/><path d="M0 40l16-40h168l16 40z" fill="#1C8C94"/><path d="M40 40l8-40h28l-4 40zM104 40V0h28l6 40z" fill="#fff"/><path d="M22 60h156v60H22z" fill="#5E3B26"/></g><path d="M0 300c220-20 560-20 800 0v100H0z" fill="#E3BD74"/><path d="M200 60q200 60 400 0" stroke="#12303A" stroke-width="2" fill="none"/><path d="M250 72l24 6-16 20zM320 86l24 2-14 20zM400 90h24l-12 20zM470 84l24-4-8 22zM540 72l22-6-6 22z" fill="#ED7807"/>',
  turm: himmel('#2C3E70', [120, 80, '#FFF3C4']) + '<g fill="#FFF3C4"><circle cx="260" cy="60" r="3"/><circle cx="360" cy="110" r="2.500"/><circle cx="480" cy="50" r="3"/><circle cx="740" cy="90" r="3"/><circle cx="200" cy="150" r="2.500"/></g><path d="M620 92L0 40v90zM620 92l180-30v60z" fill="#FFE27A" opacity=".25"/><path d="M0 260h800v140H0z" fill="#17496A"/><path d="M440 330c40-70 320-80 360-10v80H440z" fill="#6FAE5F"/><path d="M586 120h72l18 190H568z" fill="#fff"/><path d="M582 160h80l5 46H577zM572 254h100l5 46H567z" fill="#D9412F"/><rect x="592" y="74" width="60" height="44" fill="#FFE27A"/><path d="M584 76l38-34 38 34z" fill="#D9412F"/><rect x="580" y="114" width="84" height="10" rx="4" fill="#12303A"/><path d="M0 330c160-24 420-10 800 0v70H0z" fill="#4C8C46"/>',
  baumhaus: himmel('#BDE6EC', [80, 70, '#FFD766']) + '<path d="M0 300c220-40 560-40 800 0v100H0z" fill="#8CC47A"/><path d="M560 400c20-90 10-170-10-250h90c-20 90-20 160 10 250z" fill="#8A5A3C"/><circle cx="520" cy="110" r="80" fill="#3E9A4A"/><circle cx="670" cy="110" r="86" fill="#3E9A4A"/><circle cx="600" cy="60" r="90" fill="#4FB05A"/><rect x="510" y="150" width="170" height="100" rx="6" fill="#D9A05B"/><path d="M494 156l101-60 101 60z" fill="#CD550F"/><rect x="535" y="176" width="40" height="40" rx="4" fill="#FFF3C4"/><rect x="610" y="176" width="42" height="74" rx="4" fill="#6B4029"/><rect x="490" y="246" width="212" height="12" rx="4" fill="#8A5A3C"/><path d="M500 258v142M528 258v142M500 290h28M500 324h28M500 358h28" stroke="#A9744F" stroke-width="6"/>'
};
ORT.wiese = himmel('#BDE6EC', [92, 74, '#FFD766']) + '<g transform="translate(180 40)">' + WOLKE + '</g><g transform="translate(640 150) scale(.8)">' + WOLKE + '</g><path d="M0 262c140-60 300-60 440-20s240 20 360-24v182H0z" fill="#A6D58F"/><path d="M0 330c150-70 330-90 470-40s230 30 330-6v116H0z" fill="#7DBB66"/>' +
  '<g fill="#fff"><circle cx="70" cy="366" r="6"/><circle cx="132" cy="344" r="5"/><circle cx="514" cy="380" r="6"/><circle cx="706" cy="372" r="6"/><circle cx="655" cy="330" r="5"/></g><g fill="#FFC93C"><circle cx="70" cy="366" r="2.500"/><circle cx="132" cy="344" r="2"/><circle cx="514" cy="380" r="2.500"/><circle cx="706" cy="372" r="2.500"/><circle cx="655" cy="330" r="2"/></g>';
/* Schlussbild im Baumhaus: Ben steht stolz mit dem, was er sich zusammengespart hat */
function wunschbild(ding, titel) {
  var gx = 262, gm = 1.900, gy = 392 - 166 * gm, hand = [gx + 86 * gm, gy + 61 * gm], s = '<svg class="kid-szene" viewBox="0 0 800 400" role="img" aria-label="' + titel + '">' + ORT.wiese, i,
    konfetti = [[40, 210], [112, 150], [214, 118], [250, 40], [452, 44], [520, 230], [610, 250], [752, 226], [690, 40], [770, 110]];
  for (i = 0; i < konfetti.length; i++) { s += '<g class="kid-konfetti" transform="translate(' + konfetti[i][0] + ' ' + konfetti[i][1] + ') rotate(' + (i * 47 % 60 - 30) + ') scale(.340)">' + BILD[i % 2 ? 'stern' : 'muschel'] + '</g>'; }
  s += '<g transform="translate(70 ' + (388 - 166 * 1.350) + ') scale(1.350)">' + figurInhalt('lin', 'froh', 'hoch') + '</g><g transform="translate(' + (ding === 'zelt' ? 150 : 672) + ' ' + (388 - 166 * 1.350) + ') scale(' + (ding === 'zelt' ? '' : '-') + '1.350 1.350)">' + (ding === 'zelt' ? '' : figurInhalt('mila', 'froh', 'hoch')) + '</g>';
  if (ding === 'drachen') {
    s += '<path d="M' + hand[0] + ' ' + hand[1] + 'C' + (hand[0] + 70) + ' ' + (hand[1] + 40) + ' 540 215 577 168" stroke="#12303A" stroke-width="2.500" fill="none"/><g transform="translate(498 6) scale(2.700)">' + BILD.drachen + '</g><g stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"><path d="M420 92q30-14 60 0M690 210q30-14 60 0M400 150q22-10 44 0"/></g>';
  } else if (ding === 'zelt') {
    s += '<g transform="translate(452 116) scale(4.300)">' + BILD.zelt + '</g>';
  }
  s += '<g transform="translate(' + gx + ' ' + gy + ') scale(' + gm + ')">' + figurInhalt('ben', 'strahlt', ding === 'ball' ? 'hoch' : 'stolz') + '</g>';
  if (ding === 'ball') { s += '<g transform="translate(' + (gx + 50 * gm - 62) + ' ' + (gy - 74) + ') scale(1.940)">' + BILD.ball + '</g>'; }
  if (ding === 'zelt') { s += '<path d="M' + hand[0] + ' ' + (hand[1] + 4) + 'v-86" stroke="#6B4029" stroke-width="6" stroke-linecap="round"/><path d="M' + (hand[0] + 3) + ' ' + (hand[1] - 82) + 'l52 17-52 17z" fill="#ED7807"/>'; }
  return s + '</svg>';
}
/* fig: [[wer, x, laune, arme, spiegeln]], ding: [[bild, x, y, massstab]] */
function szene(ort, fig, ding, titel) {
  var s = '<svg class="kid-szene" viewBox="0 0 800 400" role="img" aria-label="' + titel + '">' + ORT[ort], i, f, d, g;
  for (i = 0; i < (ding || []).length; i++) { d = ding[i]; if (!d[4]) { s += '<g transform="translate(' + d[1] + ' ' + d[2] + ') scale(' + d[3] + ')">' + BILD[d[0]] + '</g>'; } }
  for (i = 0; i < (fig || []).length; i++) {
    f = fig[i]; g = WER[f[0]].gross ? 1.95 : 1.62;
    s += '<g transform="translate(' + (f[1] + (f[4] ? 100 * g : 0)) + ' ' + (382 - 166 * g) + ') scale(' + (f[4] ? -g : g) + ' ' + g + ')">' + figurInhalt(f[0], f[2], f[3]) + '</g>';
  }
  for (i = 0; i < (ding || []).length; i++) { d = ding[i]; if (d[4]) { s += '<g transform="translate(' + d[1] + ' ' + d[2] + ') scale(' + d[3] + ')">' + BILD[d[0]] + '</g>'; } }
  return s + '</svg>';
}

var LANDMARKE = [
  '<path d="M6 92q54-22 108 0-6 18-54 18T6 92z" fill="#EFCF8C"/><path d="M62 34l-4 66" stroke="#fff" stroke-width="5"/><path d="M22 48c4-36 74-42 86-4-14-6-22-4-28 4-6-7-20-8-28 0-6-6-20-7-30 0z" fill="#D9412F"/><path d="M52 47c-2-20 2-28 9-31 8 2 14 12 18 32-6-7-20-8-27-1z" fill="#fff"/><g transform="translate(76 74) scale(.480)">' + BILD.apfel + '</g><g transform="translate(18 78) scale(.420)">' + BILD.muschel + '</g>',
  '<path d="M20 52h80v54H20z" fill="#D9A05B"/><path d="M12 56l48-34 48 34z" fill="#1C8C94"/><rect x="82" y="18" width="11" height="26" fill="#8A5A3C"/><rect x="48" y="70" width="24" height="36" rx="3" fill="#6B4029"/><rect x="27" y="66" width="15" height="15" rx="2" fill="#FFE27A"/><g transform="translate(74 60) scale(.420)">' + BILD.uhr + '</g><circle cx="60" cy="43" r="6" fill="#FFE27A"/>',
  '<path d="M4 106c2-60 28-92 56-92s54 32 56 92z" fill="#7B6B7C"/><path d="M20 60c8-22 20-34 34-38" stroke="#A596A6" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M34 106c0-34 10-50 26-50s26 16 26 50z" fill="#342737"/><g transform="translate(47 68) scale(.420)">' + BILD.uhr + '</g><path d="M92 106c0-10 4-18 9-22 5 4 9 12 9 22z" fill="#3E9A4A"/>',
  '<path d="M12 58h96v48H12z" fill="#A9744F"/><path d="M4 58l12-30h88l12 30z" fill="#D9412F"/><path d="M22 58l8-30h14l-3 30zM60 58V28h15l4 30zM96 58l-8-30h13l12 30z" fill="#fff"/><path d="M20 66h80v22H20z" fill="#5E3B26"/><g transform="translate(24 62) scale(.420)">' + BILD.brot + '</g><g transform="translate(50 62) scale(.420)">' + BILD.brot + '</g><g transform="translate(74 62) scale(.420)">' + BILD.apfel + '</g>',
  '<path d="M20 106q40-24 80 0z" fill="#8C979B"/><path d="M46 34h28l10 66H36z" fill="#fff"/><path d="M44 50h32l2.500 15h-37zM39 80h42l2.500 15h-47z" fill="#D9412F"/><rect x="47" y="16" width="26" height="18" fill="#FFE27A"/><path d="M42 17l18-15 18 15z" fill="#D9412F"/><rect x="42" y="32" width="36" height="5" rx="2" fill="#12303A"/>',
  '<path d="M52 108c4-24 2-40-2-56h22c-4 16-6 32 0 56z" fill="#8A5A3C"/><circle cx="34" cy="38" r="25" fill="#3E9A4A"/><circle cx="86" cy="38" r="26" fill="#3E9A4A"/><circle cx="60" cy="24" r="25" fill="#4FB05A"/><rect x="36" y="44" width="50" height="28" rx="2" fill="#D9A05B"/><path d="M30 46l31-19 31 19z" fill="#CD550F"/><rect x="43" y="51" width="13" height="13" rx="1" fill="#FFE27A"/><rect x="66" y="51" width="13" height="21" rx="1" fill="#6B4029"/><path d="M34 72h54v4H34z" fill="#6B4029"/>'
];
var PLATZ_BREIT = [[16, 69], [32, 32], [51, 67], [62, 27], [85, 38], [80, 74]];
var PLATZ_HOCH = [[70, 13], [28, 27], [71, 43], [29, 58], [70, 74], [29, 88]];
function inselBreit(ohneBoot) {
  return '<svg class="kid-breit" viewBox="0 0 1000 620" aria-hidden="true"><rect width="1000" height="620" fill="#5FBAC0"/>' +
    '<g stroke="#8FD3D6" stroke-width="5" fill="none" stroke-linecap="round"><path d="M40 60q14-10 28 0t28 0M860 560q14-10 28 0t28 0M900 70q14-10 28 0t28 0M30 330q10-8 20 0t20 0M480 596q14-10 28 0t28 0"/></g>' +
    '<path d="M70 470C20 370 90 330 130 240S280 70 420 90s210-50 340-30 220 100 200 220 40 190-90 250-250 20-370 40S130 600 70 470z" fill="#A5DADB"/>' +
    '<path d="M90 460C50 370 110 330 150 246S290 92 424 110s210-46 332-28 196 90 180 200 32 172-84 226-246 18-360 38S140 570 90 460z" fill="#F7E0AC"/>' +
    '<path d="M190 420c-24-60 0-110 40-170s120-116 214-100 200-40 300-20 160 80 144 160 10 140-90 176-220 0-330 20-242 20-278-66z" fill="#8CC47A"/>' +
    '<path d="M430 330c40-46 120-60 190-34s60 80 0 92-230 0-190-58z" fill="#79B567"/><path d="M700 250c30-30 100-30 130 0s-20 50-60 48-96-20-70-48z" fill="#79B567"/>' +
    '<path d="M190 470C280 440 250 330 330 290S420 470 510 460 560 260 640 250 760 300 830 300 900 410 820 470" fill="none" stroke="#FFF3DC" stroke-width="13" stroke-linecap="round" stroke-dasharray="2 27"/>' +
    '<g transform="translate(560 400) scale(1.200)">' + BILD.palme + '</g><g transform="translate(420 170) scale(1.100)">' + BILD.palme + '</g><g transform="translate(260 480) scale(1.100)">' + BILD.palme + '</g><g transform="translate(690 430) scale(1)">' + BILD.palme + '</g>' + (ohneBoot ? '' : '<g transform="translate(20 180) scale(1.500)">' + BILD.boot + '</g>') + '<g transform="translate(330 540) scale(.900)">' + BILD.krebs + '</g></svg>';
}
function inselHoch(ohneBoot) {
  return '<svg class="kid-hoch" viewBox="0 0 400 820" aria-hidden="true"><rect width="400" height="820" fill="#5FBAC0"/>' +
    '<path d="M30 760C-20 640 20 600 14 480S-10 240 30 130 140 6 240 14s150 60 150 180-10 190-4 300 20 200-50 270S80 850 30 760z" fill="#A5DADB"/>' +
    '<path d="M44 742C2 640 38 590 32 480S14 250 48 144 150 26 236 34s132 60 132 164-8 190-2 296 14 190-48 256S88 826 44 742z" fill="#F7E0AC"/>' +
    '<path d="M70 640c-20-70 0-110-4-190S50 260 84 170 170 62 236 72s100 60 98 134-6 180 0 276-4 150-60 190-180 40-204-32z" fill="#8CC47A"/>' +
    '<path d="M120 700C150 630 290 660 280 590S110 540 116 470 290 430 284 350 110 300 112 220 230 180 280 120" fill="none" stroke="#FFF3DC" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 21"/>' +
    '<g transform="translate(170 510) scale(.800)">' + BILD.palme + '</g><g transform="translate(180 270) scale(.800)">' + BILD.palme + '</g><g transform="translate(250 700) scale(.800)">' + BILD.palme + '</g><g transform="translate(150 60) scale(.700)">' + BILD.palme + '</g>' + (ohneBoot ? '' : '<g transform="translate(300 750) scale(.900)">' + BILD.boot + '</g>') + '</svg>';
}

