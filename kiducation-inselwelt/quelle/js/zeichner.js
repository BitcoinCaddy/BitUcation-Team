/* ---------- Zeichnen mit WebGL ---------- */
var gl = null, leinwand = null, prog = {}, feldPuffer = [], stifte = null, atlasBild = null, maskenBild = null;
var kamera = { x: 20, y: 12, z: 50, weit: 24, neigung: 0.92, dreh: 0, zielDreh: 0, zielWeit: 24, winkel: 0.52, matrix: null, umkehr: null, ax: 0, ay: 0, az: 0 };
var licht = { grund: [0.56, 0.60, 0.70], sonne: [0.44, 0.39, 0.27], lampe: [1, 0.76, 0.46], traeger: [0, 0, 0, 0], wolken: 1, tag: 1, innen: [0.82, 0.8, 0.76] };
/* Schnitt: Unter einem Dach verschwindet alles, was über dem Kopf liegt. modus 1 Haus, 2 Höhle */
var schnitt = { modus: 0, hoehe: 99, maske: new Uint8Array(LAGE), deckel: null, deckelZahl: 0 };
var loch = { x: 0, y: 0, r: 0, tief: 0, hoch: 0, ziel: 0 };
var zeit = 0;

var ECKEN_PROG = 'attribute vec3 aOrt; attribute vec2 aBild; attribute vec4 aFarbe; attribute vec4 aLicht; attribute vec2 aSaeule;' +
  'uniform mat4 uMatrix; uniform float uZeit; uniform vec2 uGroesse; varying vec2 vBild; varying vec4 vFarbe; varying vec4 vLicht; varying vec3 vOrt; varying vec2 vSaeule; varying float vTief;' +
  'void main() { vec3 p = aOrt; float w = aFarbe.a; p.x += w * .09 * sin(uZeit * 1.7 + p.x * 1.1 + p.z * .8); p.z += w * .05 * sin(uZeit * 1.3 + p.x * .7);' +
  'vBild = aBild; vFarbe = aFarbe; vLicht = aLicht; vOrt = aOrt; vSaeule = (aSaeule * 255. + .5) / uGroesse; gl_Position = uMatrix * vec4(p, 1.); vTief = gl_Position.w; }';
var KOPF = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n';
var LAND_PROG = KOPF + 'uniform sampler2D uAtlas; uniform sampler2D uMaske; uniform vec3 uGrund; uniform vec3 uSonne; uniform vec3 uLampe; uniform vec3 uInnen; uniform vec4 uTraeger; uniform vec4 uLoch; uniform float uLochY; uniform float uSchnitt; uniform float uModus; uniform float uZeit; uniform float uWolken; uniform float uDeck; uniform float uKante; uniform float uTag;' +
  'varying vec2 vBild; varying vec4 vFarbe; varying vec4 vLicht; varying vec3 vOrt; varying vec2 vSaeule; varying float vTief;' +
  'void main() { float m = texture2D(uMaske, vSaeule).a;' +
  'if (uModus > 1.5) { if (m < .2 || vOrt.y > uSchnitt + .01) discard; } else if (uModus > .5 && m > .2 && vOrt.y > uSchnitt + .01) discard;' +
  'if (uLoch.z > 1. && vTief < uLoch.w && vOrt.y > uLochY) { float d = distance(gl_FragCoord.xy, uLoch.xy) / uLoch.z; if (d < 1. && (d < .62 || mod(floor(gl_FragCoord.x * .5) + floor(gl_FragCoord.y * .5), 2.) < 1.)) discard; }' +
  'vec4 t = texture2D(uAtlas, vBild); if (t.a < uKante) discard;' +
  'float wo = 1. - uWolken * .3 * smoothstep(.25, .75, .5 + .25 * sin(vOrt.x * .13 + uZeit * .16 + 1.7 * sin(vOrt.z * .11 + uZeit * .05)) + .25 * sin(vOrt.z * .17 - uZeit * .07 + 1.3 * sin(vOrt.x * .09)));' +
  'float e = max(0., 1. - distance(vOrt, uTraeger.xyz) / 10.); float hi = vLicht.w;' +
  'vec3 l = uGrund * vLicht.x * (.10 + .90 * hi * hi) + uSonne * vLicht.y * wo + uLampe * vLicht.x * (vLicht.z * vLicht.z * 1.15 + e * e * uTraeger.w) * (1. - .86 * uTag * hi);' +
  'if (uModus > .5 && uModus < 1.5 && m > .7) l = max(l, uInnen * vLicht.x);' +
  'gl_FragColor = vec4(t.rgb * vFarbe.rgb * l, t.a * uDeck); }';
var MEER_ECKEN = 'attribute vec3 aOrt; attribute vec4 aFarbe; attribute vec4 aLicht; uniform mat4 uMatrix; uniform float uZeit; varying vec2 vMeer; varying vec4 vLicht; varying vec3 vOrt;' +
  'void main() { vec3 p = aOrt; float r = clamp(min(min(p.x, 96. - p.x), min(p.z, 72. - p.z)) / 5., 0., 1.); p.y += r * aLicht.x * (.05 * sin(uZeit * 1.2 + p.x * .8 + p.z * .6) + .04 * sin(uZeit * .9 + p.z * 1.1)); vMeer = aFarbe.xy; vLicht = aLicht; vOrt = aOrt; gl_Position = uMatrix * vec4(p, 1.); }';
var MEER_PROG = KOPF + 'uniform vec3 uGrund; uniform vec3 uSonne; uniform vec3 uLampe; uniform vec4 uTraeger; uniform float uZeit; uniform float uTag; varying vec2 vMeer; varying vec4 vLicht; varying vec3 vOrt;' +
  'void main() { vec2 p = floor(vOrt.xz * 8.) / 8.; float t = uZeit;' +
  /* Wasserfall: Streifen, die nach unten laufen */
  'if (vLicht.x < .5) { float a = floor((vOrt.x + vOrt.z) * 6.); float g = 3.2 + 2.2 * fract(sin(a * 7.13) * 43.7); float h = fract(sin(a * 12.9 + floor((vOrt.y + t * g) * 2.2) * 4.1) * 437.58); vec3 c = mix(vec3(.42, .78, .86), vec3(.93, .99, 1.), step(.55, h) * .75 + step(.86, h) * .25); c = mix(c, vec3(1.), smoothstep(11.6, 10.8, vOrt.y) * .8); gl_FragColor = vec4(c * (uGrund * 1.08 + uSonne * mix(.6, 1., vLicht.y)), .9); return; }' +
  'float w = sin(p.x * 1.3 + t * .9 + 1.6 * sin(p.y * 1.1 + t * .5)) * sin(p.y * 1.5 - t * .7 + 1.4 * sin(p.x * .9 - t * .3));' +
  'vec3 f = mix(vec3(.45, .83, .84), vec3(.16, .57, .68), smoothstep(.1, .55, vMeer.x)); f = mix(f, vec3(.10, .44, .57), smoothstep(.55, 1., vMeer.x));' +
  'f += .05 * step(.76, w) + .05 * step(.92, w); f -= .02 * step(w, -.84);' +
  'float s = vMeer.y + .16 * sin(t * 1.3 + p.x * 1.7 + 1.2 * sin(p.y * 1.9)) - .1; float schaum = step(.74, s) * step(s, .97) + .55 * step(.47, s) * step(s, .54);' +
  'float a = mix(.62, 1., smoothstep(.1, .6, vMeer.x)); f = mix(f, vec3(1.), schaum * .85); a = mix(a, 1., schaum * .7);' +
  'float e = max(0., 1. - distance(vOrt, uTraeger.xyz) / 9.);' +
  'vec3 l = uGrund * 1.08 + uSonne * mix(.72, 1., vLicht.y) + uLampe * (vLicht.z * vLicht.z * .9 + e * e * uTraeger.w * .7) * (1. - .9 * uTag); gl_FragColor = vec4(f * l * .97, a); }';

/* Sternenhimmel hinter allem: eine Fläche über das ganze Bild. Aus der Blickrichtung wird ein Punkt auf einer Ebene tief unten, die sich ein wenig mitbewegt */
var ALL_ECKEN = 'attribute vec3 aOrt; varying vec2 vP; void main() { vP = aOrt.xy; gl_Position = vec4(aOrt.xy, .99995, 1.); }';
var ALL_PROG = KOPF + 'uniform mat4 uUmkehr; uniform vec2 uWeg; uniform float uZeit; uniform float uTag; varying vec2 vP;' +
  'float z(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }' +
  'float r(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(z(i), z(i + vec2(1., 0.)), f.x), mix(z(i + vec2(0., 1.)), z(i + vec2(1., 1.)), f.x), f.y); }' +
  'void main() { vec4 a = uUmkehr * vec4(vP, -1., 1.), b = uUmkehr * vec4(vP, 1., 1.); vec3 d = normalize(b.xyz / b.w - a.xyz / a.w); vec2 q = d.xz / max(.22, -d.y) * 46. + uWeg, k = floor(q * 2.) / 2.;' +
  'float n = r(k * .045) * .6 + r(k * .12 + 7.) * .4; vec3 c = mix(vec3(.035, .032, .105), vec3(.15, .075, .27), smoothstep(.42, .8, n)); c = mix(c, vec3(.05, .17, .30), smoothstep(.5, .85, r(k * .06 + 31.)) * .65);' +
  'for (int i = 0; i < 2; i++) { float g = i == 0 ? 1.1 : .42; vec2 o = floor(q * g + float(i) * 17.); float h = z(o); if (h > .93) { vec2 m = fract(q * g + float(i) * 17.) - .5 - (vec2(z(o + 3.1), z(o + 9.7)) - .5) * .6; float s = max(abs(m.x), abs(m.y)); float w = .65 + .35 * sin(uZeit * (1. + h * 2.) + h * 90.); float gr = (i == 0 ? .06 : .04) + .035 * fract(h * 57.); c += step(s, gr) * w * mix(vec3(.75, .85, 1.), vec3(1., .9, .65), fract(h * 91.)) * (i == 0 ? .8 : 1.1); } }' +
  /* Die Erde */
  'vec2 e = (k - vec2(-27., -44.)) / 15.; float l = length(e); if (l < 1.) { float hoch = sqrt(1. - l * l); vec2 u = e / (.55 + .45 * hoch) * 2.1 + vec2(uZeit * .006, 0.); float t = r(u * 1.3 + 4.) * .6 + r(u * 3.1 + 11.) * .4; vec3 f = t > .54 ? mix(vec3(.36, .62, .30), vec3(.72, .66, .42), step(.66, t)) : mix(vec3(.10, .36, .62), vec3(.16, .52, .72), step(.44, t)); f = mix(f, vec3(.95), step(.62, r(u * 2.2 + vec2(uZeit * .02, 40.))) * .75); float li = clamp(.35 + dot(vec3(e.x, hoch, e.y), normalize(vec3(-.5, .75, .35))), .12, 1.); c = f * li; } else { c += vec3(.25, .5, .8) * smoothstep(1.16, 1., l) * .55; }' +
  'gl_FragColor = vec4(c * (.72 + .28 * uTag), 1.); }';

function shader(art, text) {
  var s = gl.createShader(art); gl.shaderSource(s, text); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) { throw new Error('Shader: ' + gl.getShaderInfoLog(s)); }
  return s;
}
function programm(ecken, punkte) {
  var p = gl.createProgram(), o = { p: p, u: {}, a: {} }, i, n, d;
  gl.attachShader(p, shader(gl.VERTEX_SHADER, ecken)); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, punkte)); gl.bindAttribLocation(p, 0, 'aOrt'); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) { throw new Error('Programm: ' + gl.getProgramInfoLog(p)); }
  n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (i = 0; i < n; i++) { d = gl.getActiveUniform(p, i); o.u[d.name] = gl.getUniformLocation(p, d.name); }
  n = gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); for (i = 0; i < n; i++) { d = gl.getActiveAttrib(p, i); o.a[d.name] = gl.getAttribLocation(p, d.name); }
  return o;
}
function bildchen(b, h, art, daten, klein) {
  var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, art, b, h, 0, art, gl.UNSIGNED_BYTE, daten);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, klein ? gl.NEAREST_MIPMAP_LINEAR : gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  if (klein) { gl.generateMipmap(gl.TEXTURE_2D); }
  return t;
}
function zeichnerStart(c) {
  var i, l, o = { antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false };
  leinwand = c; gl = c.getContext('webgl', o) || c.getContext('experimental-webgl', o); if (!gl) { return false; }
  prog.land = programm(ECKEN_PROG, LAND_PROG); prog.meer = programm(MEER_ECKEN, MEER_PROG); prog.all = programm(ALL_ECKEN, ALL_PROG);
  atlasBild = bildchen(ATLAS, ATLAS, gl.RGBA, atlasMalen(), true); maskenBild = bildchen(W, T, gl.ALPHA, schnitt.maske, false);
  l = new Uint16Array(16000 * 6); for (i = 0; i < 16000; i++) { l[i * 6] = i * 4; l[i * 6 + 1] = i * 4 + 1; l[i * 6 + 2] = i * 4 + 2; l[i * 6 + 3] = i * 4; l[i * 6 + 4] = i * 4 + 2; l[i * 6 + 5] = i * 4 + 3; }
  stifte = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, stifte); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, l, gl.STATIC_DRAW);
  feldPuffer = []; for (i = 0; i < FX * FZ; i++) { feldPuffer.push({ land: gl.createBuffer(), n: 0, meer: gl.createBuffer(), m: 0 }); }
  schnitt.deckel = gl.createBuffer(); lebend.gl = gl.createBuffer(); durch.gl = gl.createBuffer(); weitMeerBauen();
  gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.enable(gl.DEPTH_TEST);
  return true;
}
/* Beweglich: Figuren und lose Dinge. Durchsichtig: Schatten, Vorschau beim Bauen */
var lebend = { p: new Puffer(24000), gl: null }, durch = { p: new Puffer(6000), gl: null }, weitMeer = null, himmelsflaeche = null;
function weitMeerBauen() {
  var p = new Puffer(16), r = 260, y = MEER + 0.82;
  [[-r, -r, W + r, 0], [-r, T, W + r, T + r], [-r, 0, 0, T], [W, 0, W + r, T]].forEach(function (q) {
    p.ecke(q[0], y, q[3], 0, 0, 255, 0, 0, 0, 255, 255, 0, 255, 0, 0); p.ecke(q[2], y, q[3], 0, 0, 255, 0, 0, 0, 255, 255, 0, 255, 0, 0);
    p.ecke(q[2], y, q[1], 0, 0, 255, 0, 0, 0, 255, 255, 0, 255, 0, 0); p.ecke(q[0], y, q[1], 0, 0, 255, 0, 0, 0, 255, 255, 0, 255, 0, 0);
  });
  weitMeer = gl.createBuffer(); laden(weitMeer, p, gl.STATIC_DRAW);
  p.n = 0; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) { p.ecke(q[0], q[1], 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0); }); himmelsflaeche = gl.createBuffer(); laden(himmelsflaeche, p, gl.STATIC_DRAW);
}
function laden(b, p, art) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(p.roh, 0, p.n * ECKE), art); }
function anlegen(pr, b) {
  var a = pr.a; gl.bindBuffer(gl.ARRAY_BUFFER, b);
  function f(name, zahl, art, norm, ab) { if (a[name] === undefined) { return; } gl.enableVertexAttribArray(a[name]); gl.vertexAttribPointer(a[name], zahl, art, norm, ECKE, ab); }
  f('aOrt', 3, gl.FLOAT, false, 0); f('aBild', 2, gl.UNSIGNED_SHORT, true, 12); f('aFarbe', 4, gl.UNSIGNED_BYTE, true, 16); f('aLicht', 4, gl.UNSIGNED_BYTE, true, 20); f('aSaeule', 2, gl.UNSIGNED_BYTE, true, 24);
}
function malen(pr, b, ecken) { if (!ecken) { return; } anlegen(pr, b); gl.drawElements(gl.TRIANGLES, ecken / 4 * 6, gl.UNSIGNED_SHORT, 0); }

/* Neu zu bauende Felder: die nächsten zuerst, je Bild höchstens so viele, dass es nicht ruckelt */
function netzeNachbauen(alle) {
  var l = Object.keys(netzOffen), t0 = Date.now(), i, k, fx, fz;
  if (!l.length) { return; }
  function fern(n) { var a = (n % FX + 0.5) * FELD - kamera.x, b = (Math.floor(n / FX) + 0.5) * FELD - kamera.z; return a * a + b * b; }
  l.sort(function (a, b) { return fern(+a) - fern(+b); });
  for (i = 0; i < l.length && (alle || i < 1 || Date.now() - t0 < 10); i++) {
    k = +l[i]; fx = k % FX; fz = Math.floor(k / FX); delete netzOffen[k]; feldBauen(fx, fz);
    laden(feldPuffer[k].land, landNetz, gl.DYNAMIC_DRAW); feldPuffer[k].n = landNetz.n; laden(feldPuffer[k].meer, meerNetz, gl.DYNAMIC_DRAW); feldPuffer[k].m = meerNetz.n;
  }
}

function kameraRechnen() {
  var b = leinwand.width, h = leinwand.height, c = Math.cos(kamera.neigung) * kamera.weit;
  kamera.ax = kamera.x + Math.sin(kamera.dreh) * c; kamera.ay = kamera.y + Math.sin(kamera.neigung) * kamera.weit; kamera.az = kamera.z + Math.cos(kamera.dreh) * c;
  kamera.matrix = mMal(mPerspektive(kamera.winkel, b / h, Math.max(0.5, kamera.weit - Math.max(40, kamera.weit * 0.3)), kamera.weit + 90), mBlick(kamera.ax, kamera.ay, kamera.az, kamera.x, kamera.y, kamera.z));
  kamera.umkehr = mUmkehr(kamera.matrix);
}
/* Ort in der Welt → Punkt auf dem Bildschirm (in CSS-Pixeln) */
function aufSchirm(x, y, z) { var p = mPunkt(kamera.matrix, x, y, z); return [(p[0] + 1) / 2 * leinwand.clientWidth, (1 - p[1]) / 2 * leinwand.clientHeight, p[3]]; }

function gemeinsam(pr) {
  var u = pr.u; gl.useProgram(pr.p); gl.uniformMatrix4fv(u.uMatrix, false, kamera.matrix); gl.uniform1f(u.uZeit, zeit % 3600);
  gl.uniform3fv(u.uGrund, licht.grund); gl.uniform3fv(u.uSonne, licht.sonne); gl.uniform3fv(u.uLampe, licht.lampe); gl.uniform4fv(u.uTraeger, licht.traeger);
}
function zeichne() {
  var u = prog.land.u, i, x, z, weit = kamera.weit * 0.95 + 16, sicht = [], hoehle = schnitt.modus === 2;
  gl.viewport(0, 0, leinwand.width, leinwand.height);
  if (hoehle || imAll) { gl.clearColor(0.075, 0.065, 0.11, 1); } else { gl.clearColor(0.10 * licht.grund[0] * 1.6, 0.44 * licht.grund[1] * 1.4, 0.57 * licht.grund[2] * 1.3, 1); }
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  for (i = 0; i < FX * FZ; i++) { x = (i % FX + 0.5) * FELD - kamera.x; z = (Math.floor(i / FX) + 0.5) * FELD - kamera.z; if (Math.sqrt(x * x + z * z) < weit * Math.max(1, leinwand.width / leinwand.height * 0.72)) { sicht.push(feldPuffer[i]); } }
  if (imAll && !hoehle) { gl.useProgram(prog.all.p); gl.uniformMatrix4fv(prog.all.u.uUmkehr, false, kamera.umkehr); gl.uniform2f(prog.all.u.uWeg, kamera.x * 0.15, kamera.z * 0.15); gl.uniform1f(prog.all.u.uZeit, zeit % 3600); gl.uniform1f(prog.all.u.uTag, licht.tag); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, stifte); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.depthMask(false); malen(prog.all, himmelsflaeche, 4); gl.enable(gl.DEPTH_TEST); }
  gemeinsam(prog.land);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atlasBild); gl.uniform1i(u.uAtlas, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, maskenBild); gl.uniform1i(u.uMaske, 1);
  gl.uniform2f(u.uGroesse, W, T); gl.uniform3fv(u.uInnen, licht.innen); gl.uniform1f(u.uSchnitt, schnitt.hoehe); gl.uniform1f(u.uModus, schnitt.modus); gl.uniform1f(u.uWolken, licht.wolken); gl.uniform1f(u.uTag, licht.tag); gl.uniform1f(u.uDeck, 1); gl.uniform1f(u.uKante, 0.4);
  gl.uniform4f(u.uLoch, loch.x, loch.y, loch.r, loch.tief); gl.uniform1f(u.uLochY, loch.hoch);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, stifte); gl.disable(gl.BLEND); gl.depthMask(true);
  for (i = 0; i < sicht.length; i++) { malen(prog.land, sicht[i].land, sicht[i].n); }
  gl.uniform4f(u.uLoch, 0, 0, 0, 0);
  if (schnitt.modus) { gl.uniform1f(u.uSchnitt, schnitt.hoehe + 0.01); malen(prog.land, schnitt.deckel, schnitt.deckelZahl); gl.uniform1f(u.uSchnitt, schnitt.hoehe); }
  gl.uniform1f(u.uSchnitt, schnitt.hoehe + 1.4);
  laden(lebend.gl, lebend.p, gl.DYNAMIC_DRAW); malen(prog.land, lebend.gl, lebend.p.n);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
  if (!hoehle && !imAll) {
    gemeinsam(prog.meer); gl.uniform1f(prog.meer.u.uTag, licht.tag);
    for (i = 0; i < sicht.length; i++) { malen(prog.meer, sicht[i].meer, sicht[i].m); }
    malen(prog.meer, weitMeer, 16); gl.useProgram(prog.land.p);
  }
  if (durch.p.n) { gl.uniform1f(u.uKante, 0.02); laden(durch.gl, durch.p, gl.DYNAMIC_DRAW); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -2); malen(prog.land, durch.gl, durch.p.n); gl.disable(gl.POLYGON_OFFSET_FILL); }
  gl.depthMask(true);
}

/* ---------- Dach und Berg aufschneiden ---------- */
function dachUeber(x, y, z) { for (var i = y + 2; i < H; i++) { var d = info(x, i, z); if (d.dicht && !d.blatt && !d.baum) { return d; } } return null; }
/* Eine Höhle ist nur, wo der Berg dick über einem liegt: harter Fels und Erz oder mindestens zwei Blöcke aus der Natur über dem Kopf.
   Ein einzelner Stein ist keine Höhle, auch nicht der Sturz über einer Tür oder ein Findling auf einer Baumkrone. Sonst wird dort alles schwarz */
function hoehleUeber(x, y, z) {
  var i, d, erster = null, n = 0;
  for (i = y + 2; i < H; i++) {
    d = info(x, i, z); if (!d.dicht || d.blatt || d.baum) { continue; }
    if (!erster) { erster = d; if (d.id === 'tief' || d.id === 'kohle' || d.id === 'glitzer' || d.id === 'geroell') { return true; } if (!d.ton) { return false; } }
    if (d.ton && ++n > 1) { return true; }
  }
  return false;
}
/* Unter einem Dachvorsprung bleibt das Haus zu: Drinnen ist nur, wer in mindestens drei Richtungen vor einer Wand steht */
function schnittDach(x, y, z) {
  var d = dachUeber(x, y, z), i, k, a, b, n = 0; if (!d || hoehleUeber(x, y, z)) { return d; }
  for (i = 0; i < 4; i++) { for (k = 1; k < 12; k++) { a = x + [1, -1, 0, 0][i] * k; b = z + [0, 0, 1, -1][i] * k; if (istFest(a, y, b) && istFest(a, y + 1, b) || info(a, y, b).tuer) { n++; break; } if (!dachUeber(a, y, b)) { break; } } }
  return n > 2 ? d : null;
}
var schnittStand = '';
function schnittPruefen(px, py, pz, sofort) {
  var d = schnittDach(px, py, pz), modus = d ? (hoehleUeber(px, py, pz) ? 2 : 1) : 0, stand = modus ? modus + '/' + px + '/' + py + '/' + pz : '', liste, gesehen, i, j, x, y, z, a, b, c, m = schnitt.maske, grenze;
  if (stand === schnittStand && !sofort) { return; } schnittStand = stand;
  if (!modus) { if (schnitt.modus) { schnitt.modus = 0; schnitt.hoehe = 99; } return; }
  for (i = 0; i < m.length; i++) { m[i] = 0; }
  liste = [[px, py, pz]]; gesehen = {}; gesehen[px + pz * W] = 1; grenze = modus === 2 ? 700 : 260;
  for (i = 0; i < liste.length && liste.length < grenze; i++) {
    x = liste[i][0]; y = liste[i][1]; z = liste[i][2];
    for (j = 0; j < 4; j++) {
      a = x + [1, -1, 0, 0][j]; b = z + [0, 0, 1, -1][j]; if (!drin(a, y, b) || gesehen[a + b * W]) { continue; }
      for (c = y + 1; c >= y - 4 && c > 0; c--) { if (!istDicht(a, c, b) && !istDicht(a, c + 1, b) && istFest(a, c - 1, b)) { break; } }
      if (c < y - 3 || c < 1 || istDicht(a, c, b)) { if (!istDicht(a, y, b) || !istDicht(a, y + 1, b)) { gesehen[a + b * W] = 1; m[a + b * W] = 255; } continue; }
      if (modus === 2 && c < py - 3) { gesehen[a + b * W] = 1; continue; } /* viel tiefere Räume zeigt erst der Abstieg */
      if (!dachUeber(a, c, b)) { if (modus === 2) { gesehen[a + b * W] = 1; m[a + b * W] = 255; } continue; }
      gesehen[a + b * W] = 1; liste.push([a, c, b]);
    }
  }
  /* Drinnen und die Wände (255) bekommen Zimmerlicht, beim Dachüberstand (128) wird nur geschnitten, was gebaut ist */
  function gebaut(a, b) { var q, i2; for (q = py + 2; q < py + 9; q++) { i2 = info(a, q, b); if (!i2.leer && !i2.ton && !i2.blatt && !i2.baum) { return true; } } return false; }
  liste.forEach(function (l) { m[l[0] + l[2] * W] = 255; });
  liste.forEach(function (l) { var r = modus === 1 ? 2 : 1, e, f, k; for (e = -r; e <= r; e++) { for (f = -r; f <= r; f++) { if (!drin(l[0] + e, 1, l[2] + f)) { continue; } k = l[0] + e + (l[2] + f) * W; if (m[k] === 255) { continue; } if (modus === 2) { m[k] = 255; } else if (Math.abs(e) < 2 && Math.abs(f) < 2 && istFest(l[0] + e, py, l[2] + f) && !info(l[0] + e, py, l[2] + f).ton) { m[k] = 255; } else if (gebaut(l[0] + e, l[2] + f)) { m[k] = 128; } } } });
  schnitt.innen = {}; liste.forEach(function (l) { if (l[1] <= py + 1) { schnitt.innen[l[0] + l[2] * W] = 1; } });
  schnitt.modus = modus; schnitt.hoehe = py + (modus === 2 ? 1 : 2); /* in der Höhle nur kniehohe Wände, sonst verdecken sie die schmalen Gänge */
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, maskenBild); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.ALPHA, W, T, 0, gl.ALPHA, gl.UNSIGNED_BYTE, m);
  deckelBauen();
}
/* Schnittkanten: Wo der Schnitt durch einen Block geht, kommt ein dunkler Deckel darauf */
function deckelBauen() {
  var p = landNetz, x, z, i, nah, y = schnitt.hoehe, f = schnitt.modus === 2 ? [70, 62, 92] : [18, 48, 58], t = uvVon(TEX.weiss, 8, 8);
  p.n = 0;
  for (z = 0; z < T; z++) { for (x = 0; x < W; x++) {
    if (!schnitt.maske[x + z * W] || !istDicht(x, y - 1, z) || !istDicht(x, y, z)) { continue; }
    /* In der Höhle sind nur die Wände der Räume hell, auf denen man gerade steht. Höhere Räume bleiben dunkel */
    if (schnitt.modus === 2) { nah = false; for (i = 0; i < 9 && !nah; i++) { nah = !!schnitt.innen[x + i % 3 - 1 + (z + Math.floor(i / 3) - 1) * W]; } if (!nah) { continue; } }
    [[0, 1], [1, 1], [1, 0], [0, 0]].forEach(function (e) { p.ecke(x + e[0], y, z + e[1], t[0], t[1], f[0], f[1], f[2], 0, 255, 0, 255, 255, x, z); });
  } }
  laden(schnitt.deckel, p, gl.DYNAMIC_DRAW); schnitt.deckelZahl = p.n;
}
/* Ist dieser Block gerade weggeschnitten? */
function weggeschnitten(x, y, z) { var m; if (!schnitt.modus) { return false; } m = drin(x, 1, z) && schnitt.maske[x + z * W]; return schnitt.modus === 2 ? !m || y >= schnitt.hoehe : !!m && y >= schnitt.hoehe; }

/* ---------- Antippen: Welcher Block liegt unter dem Finger? ---------- */
function strahl(px, py) {
  var x = px / leinwand.clientWidth * 2 - 1, y = 1 - py / leinwand.clientHeight * 2, a = mPunkt(kamera.umkehr, x, y, -1), b = mPunkt(kamera.umkehr, x, y, 1), dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.sqrt(dx * dx + dy * dy + dz * dz);
  return { x: a[0], y: a[1], z: a[2], dx: dx / l, dy: dy / l, dz: dz / l };
}
function trifftKasten(s, x0, y0, z0, x1, y1, z1) {
  var a = -1e9, b = 1e9, i, o = [s.x, s.y, s.z], d = [s.dx, s.dy, s.dz], u = [x0, y0, z0], v = [x1, y1, z1], t1, t2;
  for (i = 0; i < 3; i++) { if (Math.abs(d[i]) < 1e-9) { if (o[i] < u[i] || o[i] > v[i]) { return -1; } continue; } t1 = (u[i] - o[i]) / d[i]; t2 = (v[i] - o[i]) / d[i]; a = Math.max(a, Math.min(t1, t2)); b = Math.min(b, Math.max(t1, t2)); }
  return a <= b && b > 0 ? Math.max(a, 0) : -1;
}
function blockTreffer(s) {
  var t = 0, x, y, z, ix, iy, iz, tx, ty, tz, sx = s.dx > 0 ? 1 : -1, sy = s.dy > 0 ? 1 : -1, sz = s.dz > 0 ? 1 : -1, seite = [0, 1, 0], n, d, r;
  /* bis knapp über die Welt springen */
  if (s.y > H && s.dy < 0) { t = (H - s.y) / s.dy; }
  x = s.x + s.dx * t; y = s.y + s.dy * t; z = s.z + s.dz * t; ix = Math.floor(x); iy = Math.floor(y - 1e-4); iz = Math.floor(z);
  /* Läuft der Strahl genau entlang einer Achse, wird diese Richtung nie weitergezählt */
  tx = Math.abs(s.dx) < 1e-7 ? 1e9 : t + (ix + (sx > 0 ? 1 : 0) - x) / s.dx; ty = Math.abs(s.dy) < 1e-7 ? 1e9 : t + (iy + (sy > 0 ? 1 : 0) - y) / s.dy; tz = Math.abs(s.dz) < 1e-7 ? 1e9 : t + (iz + (sz > 0 ? 1 : 0) - z) / s.dz;
  for (n = 0; n < 400 && iy >= 0; n++) {
    if (drin(ix, iy, iz) && !weggeschnitten(ix, iy, iz)) {
      d = BLOCK[welt[platz(ix, iy, iz)]];
      if (d.dicht) { return { x: ix, y: iy, z: iz, seite: seite, t: t, d: d }; }
      if (!d.leer && !d.wasser) { r = trifftKasten(s, ix + 0.1, iy, iz + 0.1, ix + 0.9, iy + (d.nimm ? 0.6 : 0.95), iz + 0.9); if (r >= 0) { return { x: ix, y: iy, z: iz, seite: [0, 1, 0], t: r, d: d }; } }
      if (d.wasser && !hol(ix, iy + 1, iz)) { return { x: ix, y: iy, z: iz, seite: [0, 1, 0], t: t, d: d }; }
    }
    if (tx < ty && tx < tz) { t = tx; ix += sx; tx += sx / s.dx; seite = [-sx, 0, 0]; } else if (ty < tz) { t = ty; iy += sy; ty += sy / s.dy; seite = [0, -sy, 0]; } else { t = tz; iz += sz; tz += sz / s.dz; seite = [0, 0, -sz]; }
  }
  return null;
}
