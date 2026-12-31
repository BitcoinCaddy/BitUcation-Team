/* ---------- Spielstände: nur auf diesem Gerät, nichts wird übertragen ---------- */
var SPEICHER = 'kiducation-inselwelt', platzNr = 0, VERSION = 1;
function lager() { try { var l = window.localStorage; l.setItem(SPEICHER + '-test', '1'); l.removeItem(SPEICHER + '-test'); return l; } catch (e) { return null; } }
function paeckchen() {
  return { v: VERSION, wann: Date.now(), spiel: spiel, ich: [ich.x, ich.y, ich.z], aussehen: aussehen, tasche: tasche, leiste: leiste, geld: geld, truhen: truhen, welt: weltPacken(), andere: andere };
}
function speichern() {
  var l = lager(), a, p, s; if (!l || !platzNr) { return false; } a = spiel.an; p = spiel.pause; spiel.an = false; spiel.pause = false; s = JSON.stringify(paeckchen()); spiel.an = a; spiel.pause = p;
  try { l.setItem(SPEICHER + '-' + platzNr, s); return true; } catch (e) { return false; }
}
function staende() { var l = lager(), i, s, a = []; if (!l) { return a; } for (i = 1; i < 4; i++) { try { s = JSON.parse(l.getItem(SPEICHER + '-' + i)); if (s && s.v === VERSION) { s.nr = i; a.push(s); } } catch (e) { /* kaputter Stand: überspringen */ } } return a.sort(function (x, y) { return y.wann - x.wann; }); }
function loeschen(nr) { var l = lager(); if (l) { l.removeItem(SPEICHER + '-' + nr); } }
function freierPlatz() { var s = staende(), i; for (i = 1; i < 4; i++) { if (!s.some(function (a) { return a.nr === i; })) { return i; } } return 0; }
function laden2(s) {
  var k; spielNeu(s.spiel.insel); platzNr = s.nr; for (k in s.spiel) { spiel[k] = s.spiel[k]; } for (k in s.aussehen) { aussehen[k] = s.aussehen[k]; } if (!s.aussehen.rolli) { delete aussehen.rolli; }
  tasche = s.tasche; leiste = s.leiste; if (!s.spiel.entdeckt) { spiel.entdeckt = {}; for (k in tasche) { spiel.entdeckt[k] = 1; } } for (k in s.geld) { geld[k] = s.geld[k]; } truhen = s.truhen || {}; andere = s.andere || {};
  weltAuspacken(s.welt);
  hinstellen(ich, s.ich[0], s.ich[2], s.ich[1]); ich.reitet = D().reitet ? 1 : 0; taschenNeu = true; spiel.vorlesen = leseWunsch(spiel.vorlesen);
}
/* Töne, Musik und Vorlesen merkt sich das Gerät getrennt vom Spielstand. Beim Vorlesen nur, was jemand selbst gewählt hat, sonst gilt je nach Alter etwas anderes */
function merken(was, wert) { var l = lager(); if (l) { try { l.setItem(SPEICHER + '-' + was, String(wert)); } catch (e) { } } }
function merkeWunsch() { merken('ton', laut ? 1 : 0); merken('lied', musikWunsch ? 1 : 0); }
/* spiel.vorlesen: 0 nur auf Tippen, 1 alles von selbst, 2 nur Gespräche von selbst. In alten Spielständen steht true oder false */
function vorlesenAuf(n) { spiel.vorlesen = n; merken('lesen', n); if (n) { vorlesen([['zwick', n === 2 ? 'Ich lese dir jedes Gespräch vor.' : 'Ich lese dir alles vor.']]); } else { schweig(); } }
function leseWunsch(sonst) { var l = lager(), w = l && l.getItem(SPEICHER + '-lesen'); return +(w || sonst) || 0; }
function wunsch(was, sonst) { var l = lager(), w = l && l.getItem(SPEICHER + '-' + was); return w ? w === '1' : sonst; }
