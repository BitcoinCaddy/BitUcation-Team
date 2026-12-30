/* ---------- Töne, alle gerechnet, keine Dateien ---------- */
var AK = window.AudioContext || window.webkitAudioContext, ak = null, laut = false, meerTon = null;
function tonAn(an) {
  laut = an; if (!AK) { return; }
  if (an && !ak) { try { ak = new AK(); } catch (e) { ak = null; } } if (!ak) { return; }
  if (an && ak.state === 'suspended') { ak.resume(); }
  if (an && !meerTon) { meerTon = meeresrauschen(); } if (meerTon) { meerTon.gain.setTargetAtTime(an ? 0.02 : 0, ak.currentTime, 0.6); }
}
function note(f, von, dauer, art, stark, bisF) {
  var o = ak.createOscillator(), g = ak.createGain(), t = ak.currentTime + von; o.type = art || 'triangle'; o.frequency.setValueAtTime(f, t); if (bisF) { o.frequency.exponentialRampToValueAtTime(bisF, t + dauer); }
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(stark || 0.1, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dauer); o.connect(g); g.connect(ak.destination); o.start(t); o.stop(t + dauer + 0.02);
}
var rauschBild = null;
function rausch(von, dauer, f, stark, guete) {
  var n, i, d, s, g, b, t = ak.currentTime + von; if (!rauschBild) { n = ak.sampleRate; rauschBild = ak.createBuffer(1, n, n); d = rauschBild.getChannelData(0); for (i = 0; i < n; i++) { d[i] = Math.random() * 2 - 1; } }
  s = ak.createBufferSource(); s.buffer = rauschBild; s.loop = true; b = ak.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = guete || 1; g = ak.createGain(); g.gain.setValueAtTime(stark, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
  s.connect(b); b.connect(g); g.connect(ak.destination); s.start(t, Math.random() * 0.5); s.stop(t + dauer + 0.02);
}
function meeresrauschen() {
  var s, b, g, l, lg; rausch(0, 0.01, 400, 0.0001); s = ak.createBufferSource(); s.buffer = rauschBild; s.loop = true; b = ak.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = 520; g = ak.createGain(); g.gain.value = 0;
  l = ak.createOscillator(); l.frequency.value = 0.11; lg = ak.createGain(); lg.gain.value = 260; l.connect(lg); lg.connect(b.frequency); l.start(); s.connect(b); b.connect(g); g.connect(ak.destination); s.start(); return g;
}
var letzterTon = {};
function ton(was) {
  var t = Date.now(); if (!laut || !ak || t - (letzterTon[was] || 0) < 45) { return; } letzterTon[was] = t;
  try {
    switch (was) {
      case 'schritt': rausch(0, 0.05, 700 + Math.random() * 300, 0.035, 1.5); break;
      case 'platsch': rausch(0, 0.16, 1300, 0.06, 0.8); break;
      case 'nimm': note(620, 0, 0.09, 'triangle', 0.09); note(930, 0.06, 0.12, 'triangle', 0.08); break;
      case 'muschel': note(1180, 0, 0.12, 'sine', 0.09); note(1770, 0.05, 0.2, 'sine', 0.07); break;
      case 'holz': rausch(0, 0.09, 420, 0.3, 2.5); note(170, 0, 0.08, 'square', 0.04, 90); break;
      case 'stein': rausch(0, 0.1, 1900, 0.16, 2); note(320, 0, 0.06, 'square', 0.035, 160); break;
      case 'erde': rausch(0, 0.12, 380, 0.25, 0.9); break;
      case 'setz': note(210, 0, 0.09, 'square', 0.05, 130); rausch(0, 0.05, 900, 0.1, 1.5); break;
      case 'faellt': rausch(0, 0.5, 260, 0.4, 0.7); note(110, 0.02, 0.4, 'triangle', 0.12, 50); break;
      case 'nein': note(220, 0, 0.12, 'triangle', 0.09); note(165, 0.1, 0.18, 'triangle', 0.09); break;
      case 'ja': note(523, 0, 0.1, 'triangle', 0.09); note(659, 0.09, 0.1, 'triangle', 0.09); note(784, 0.18, 0.2, 'triangle', 0.09); break;
      case 'fest': [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { note(f, i * 0.12, 0.24, 'triangle', 0.1); }); break;
      case 'fund': [784, 988, 1175, 1568].forEach(function (f, i) { note(f, i * 0.07, 0.3, 'sine', 0.07); }); break;
      case 'glocke': [880, 1318, 1760].forEach(function (f, i) { note(f, 0, 1.4 - i * 0.3, 'sine', 0.09 / (i + 1)); }); note(880, 0.5, 1.2, 'sine', 0.08); break;
      case 'donner': rausch(0, 1.6, 90, 0.9, 0.6); break;
      case 'schlaf': [523, 440, 392, 330].forEach(function (f, i) { note(f, i * 0.28, 0.6, 'sine', 0.07); }); break;
      case 'meer': [0, 0.7, 1.4].forEach(function (v) { rausch(v, 1.1, 500, 0.3, 0.6); }); note(392, 0, 0.5, 'sine', 0.06); note(523, 0.4, 0.5, 'sine', 0.06); note(659, 0.8, 0.8, 'sine', 0.06); break;
      case 'hieb': rausch(0, 0.11, 1500, 0.12, 0.7); break;
      case 'treffer': rausch(0, 0.08, 700, 0.25, 1.4); note(190, 0, 0.09, 'square', 0.05, 110); break;
      case 'aua': note(300, 0, 0.16, 'sawtooth', 0.06, 150); rausch(0, 0.1, 400, 0.18, 1); break;
      case 'puff': rausch(0, 0.32, 900, 0.2, 0.5); note(520, 0, 0.2, 'sine', 0.06, 190); break;
      case 'stufe': [523, 659, 784, 1047, 1319].forEach(function (f, i) { note(f, i * 0.08, 0.3, 'triangle', 0.09); }); break;
      case 'tipp': note(480, 0, 0.05, 'triangle', 0.05); break;
      case 'schaf': note(330, 0, 0.35, 'sawtooth', 0.03, 290); break;
      default: break;
    }
  } catch (e) { laut = false; }
}

/* ---------- Vorlesen mit der Stimme des Geräts ---------- */
var stimme = null, kannLesen = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
function stimmeSuchen() { var l, i; if (!kannLesen) { return; } l = window.speechSynthesis.getVoices(); for (i = 0; i < l.length; i++) { if (/^de/i.test(l[i].lang) && (!stimme || /de.DE/i.test(l[i].lang))) { stimme = l[i]; } } }
if (kannLesen) { stimmeSuchen(); if (window.speechSynthesis.addEventListener) { window.speechSynthesis.addEventListener('voiceschanged', stimmeSuchen); } else { window.speechSynthesis.onvoiceschanged = stimmeSuchen; } }
function vorlesen(text) { var u; if (!kannLesen) { return; } window.speechSynthesis.cancel(); u = new window.SpeechSynthesisUtterance(text.replace(/[„“‚‘]/g, '')); u.lang = 'de-DE'; if (stimme) { u.voice = stimme; } u.rate = gross() ? 1 : 0.92; window.speechSynthesis.speak(u); }
function schweig() { if (kannLesen) { window.speechSynthesis.cancel(); } }
