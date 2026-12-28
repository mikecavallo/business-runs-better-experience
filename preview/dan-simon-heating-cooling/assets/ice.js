(() => {
const $ = s => document.querySelector(s), stage = $('.stage'), cv = $('#ice'), pic = $('.stage img'), go = $('#thaw'), fanB = $('#fan'), say = $('#say');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, W = 2000, H = 1250, B = window.ICEBOX, KB = window.FANBOX;
const lerp = (a, b, t) => a + (b - a) * t, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
$('.acts').hidden = false;
let thawed = false;
function label() {
  go.textContent = thawed ? 'Freeze it again' : 'Thaw it out'; fanB.hidden = !thawed || flat; stage.classList.toggle('done', thawed);
  say.textContent = thawed ? 'The ice is off and the fan is running.' : '';
}
let flat = false;
function plain() {   // no moving picture: the button swaps two stills
  if (flat) return; flat = true; cv.hidden = true; const sun = new Image(); sun.className = 'sun'; sun.alt = ''; sun.src = 'assets/warm' + (stage.clientWidth < 760 ? '-m' : '') + '.webp'; stage.querySelector('picture').after(sun); $('#hint').hidden = true; stage.classList.add('flat');
  go.onclick = () => { thawed = !thawed; stage.classList.toggle('warm', thawed); label(); say.textContent = thawed ? 'The ice is off.' : 'Iced over again.'; };
}
const gl = !calm && cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
if (!gl) return plain();
const ph = () => stage.clientWidth < 760, setM = ph(), sfx = setM ? '-m' : '', X0 = setM ? 830 : 0, IW = W - X0;

const AA = gl.getExtension('OES_standard_derivatives');
const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
const prog = (v, f, at) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, (AA ? '#extension GL_OES_standard_derivatives : enable\n#define AA(x) fwidth(x)\n' : '#define AA(x) .03\n') + 'precision highp float;' + f)); at.forEach((a, i) => gl.bindAttribLocation(p, i, a)); gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
let base, ice, dot, copy;
try {
  // the scene behind the ice: frosted, bare, sunlit, and the turning fan
  base = prog('attribute vec2 a;varying vec2 q;uniform vec4 view;void main(){q=(a*.5+.5)*view.zw+view.xy;gl_Position=vec4(a.x,a.y,0,1);}',
  `varying vec2 q;uniform sampler2D F,C,Wm,K,M;uniform vec4 crop,kb;uniform float melt,warm,fan,f0,f1,fm;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  vec3 k(float fr,vec2 t){return texture2D(K,(vec2(mod(fr,2.),floor(fr/2.))+t)/vec2(2.,4.)).rgb;}
  void main(){vec2 u=(q-crop.xy)/crop.zw;vec3 f=texture2D(F,u).rgb,c=texture2D(C,u).rgb;
  float loc=texture2D(M,q/vec2(2000.,1250.)).r,d=length((q-vec2(1420.,800.))/vec2(1500.,900.)),no=n(q*.02)*.5+n(q*.09)*.35+n(q*.3)*.15;
  float t=smoothstep(0.,.22,loc*1.35-no*1.1)+smoothstep(0.,.22,melt*2.1-d-no*.8);
  vec3 col=mix(f,c,clamp(t,0.,1.));vec3 w=texture2D(Wm,u).rgb;
  vec2 kt=(q-kb.xy)/(kb.zw-kb.xy);if(fan>0.&&kt.x>0.&&kt.x<1.&&kt.y>0.&&kt.y<1.){vec2 e=min(kt,1.-kt);float m=smoothstep(0.,.03,min(e.x,e.y));kt=clamp(kt,.004,.996);w=mix(w,mix(k(f0,kt),k(f1,kt),fm),fan*m);}
  float sw=smoothstep(0.,1.,warm*1.7-(1.-q.x/2000.)*.7);gl_FragColor=vec4(mix(col,w,sw),1.);}`, ['a']);
  // plates of ice: still ones show the render, loose ones bend the live scene behind them
  ice = prog(`attribute vec2 p,o;attribute vec4 e,s;uniform vec4 view;varying vec2 q,sc;varying vec4 ee,ss;
  void main(){q=o;ee=e;ss=s;vec2 z=(p-view.xy)/view.zw;sc=z;gl_Position=vec4(z.x*2.-1.,1.-z.y*2.,0,1);}`,
  `varying vec2 q,sc;varying vec4 ee,ss;uniform sampler2D I,N,E,S;uniform vec4 crop,ib;uniform float warm,flip;
  void main(){vec2 t=(q-ib.xy)/(ib.zw-ib.xy);if(t.x<0.||t.y<0.||t.x>1.||t.y>1.)discard;vec3 nm=texture2D(N,t).rgb;float a=smoothstep(.25,.7,nm.b)*ss.y;float ed=max(ee.w,step(.01,abs(ss.x)));a*=mix(1.,smoothstep(0.,min(AA(ee.x)*1.8,.2),ee.x),ed);if(a<.01)discard;
  if(ss.x<-.5){gl_FragColor=vec4(0.,.02,.06,a*.30);return;}
  vec3 still=texture2D(I,(q-crop.xy)/crop.zw).rgb;float k=max(ss.x,smoothstep(.0,.6,warm));
  vec3 col=still;if(k>.003){vec2 n=nm.xy*2.-1.;float rim=1.-smoothstep(0.,.30,ee.x);n+=ee.yz*rim*.9*ss.x+ss.zw*ss.x;
   vec2 r=sc+vec2(-n.x*.026,n.y*.026*flip);vec3 b=texture2D(S,r).rgb;b=mix(b,texture2D(S,r+vec2(n.x,-n.y)*.006).rgb,.5);float bl=dot(b,vec3(.3,.55,.15));b=mix(b,bl*vec3(.86,1.,1.14),.45*(1.-warm));
   vec3 L=normalize(vec3(.55,.55,.62)),nn=normalize(vec3(n,.85));float sp=pow(max(dot(nn,L),0.),26.);vec3 lt=mix(vec3(.78,.90,1.),vec3(1.,.80,.56),warm);
   vec3 e=texture2D(E,t).rgb;e=mix(e,vec3(dot(e,vec3(.3,.5,.2))),.55);
   vec3 live=b*vec3(.80,.90,.95)+e*lt*.80+sp*.34*lt+rim*ss.x*vec3(.07,.10,.12)*lt+smoothstep(.05,.0,ee.x)*ss.x*.22*lt;col=mix(still,live,k*.92);}
  // a broken edge shows how thick the ice is
  float ex=ee.w*(1.-ss.x);if(ex>.01){float w=1.-smoothstep(.02,.24,ee.x),lit=dot(ee.yz,normalize(vec2(.55,.83)));vec2 r=sc+vec2(-ee.y,ee.z*flip)*.02*w;vec3 b=texture2D(S,r).rgb;
   vec3 c2=mix(col,b*vec3(.70,.86,.95),.55*w)+w*(.05+.20*max(lit,0.)-.10*max(-lit,0.))*vec3(.8,.93,1.)+smoothstep(.05,.0,ee.x)*(.16+.22*max(lit,0.));col=mix(col,c2,ex);}
  gl_FragColor=vec4(col,a);}`, ['p', 'o', 'e', 's']);
  // cracks, drops and spray
  dot = prog('attribute vec2 p,o;attribute vec4 e;uniform vec4 view;varying vec2 q,sc;varying vec4 c;void main(){q=o;c=e;vec2 z=(p-view.xy)/view.zw;sc=z;gl_Position=vec4(z.x*2.-1.,1.-z.y*2.,0,1);}',
  `varying vec2 q,sc;varying vec4 c;uniform sampler2D N,S;uniform vec4 ib;uniform float warm;void main(){
  if(c.x<.5){vec2 t=(c.zw-ib.xy)/(ib.zw-ib.xy);float m=smoothstep(.4,.8,texture2D(N,t).b);float w=1.-abs(q.x);gl_FragColor=vec4(mix(vec3(.02,.09,.18),vec3(.93,.98,1.),step(0.,q.y)),m*c.y*smoothstep(0.,.75,w));}
  else{float d=length(q);if(d>1.)discard;vec3 b=texture2D(S,vec2(sc.x-q.x*.012,sc.y-q.y*.02)).rgb;float h=smoothstep(.42,.0,length(q-vec2(-.3,-.42)));gl_FragColor=vec4(b*(.85+.4*q.y)+h*mix(vec3(.9,.97,1.),vec3(1.,.9,.75),warm)+smoothstep(.55,1.,d)*.12,c.y*smoothstep(1.,.8,d));}}`, ['p', 'o', 'e']);
  copy = prog('attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}', 'varying vec2 u;uniform sampler2D S;void main(){gl_FragColor=texture2D(S,u);}', ['a']);
} catch (e) { return plain(); }

const tex = (img, unit) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
const load = n => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode() : Promise.resolve()).then(() => ok(i), () => ok(i)); i.onerror = no; i.src = 'assets/' + n + '.webp'; });

// ---- plates
const inRef = (x, y) => x > B[0] - 30 && x < B[2] + 30 && y > B[1] - 30 && y < B[3] + 30;
const cells = PLATES.c.map((c, i) => {
  const pts = []; let x = 0, y = 0; for (let k = 1; k < c.length; k += 2) { pts.push([c[k], c[k + 1]]); x += c[k]; y += c[k + 1]; } x /= pts.length; y /= pts.length;
  const mx = cl(x, B[0] + 40, B[2] - 40), my = cl(y, B[1] + 40, B[3] - 40);
  return { i, pts, x, y, mx, my, area: c[0], dmg: 0, st: 0, t: 0, dx: 0, dy: 0, vx: 0, vy: 0, a: 0, va: 0, ph: 0, vph: 0, k: 0, al: 1, off: [0, 0], nb: [], jx: rnd(-1, 1), jy: rnd(-1, 1) };
});
const ridges = PLATES.r.map(r => { const p = []; for (let k = 2; k < r.length; k += 2) p.push([r[k], r[k + 1]]); if (r[0] >= 0 && r[1] >= 0) { cells[r[0]].nb.push(cells[r[1]]); cells[r[1]].nb.push(cells[r[0]]); } return { a: cells[r[0]], b: cells[r[1]], p, g: 0, rev: Math.random() < .5 }; });
{ const K = {}, id = (a, b) => a[0] + ',' + a[1] + ';' + b[0] + ',' + b[1]; for (const r of ridges) if (r.a && r.b) for (let i = 1; i < r.p.length; i++) { const v = [r.a, r.b]; K[id(r.p[i - 1], r.p[i])] = v; K[id(r.p[i], r.p[i - 1])] = v; }
  for (const c of cells) c.ng = c.pts.map((p, i) => { const v = K[id(p, c.pts[(i + 1) % c.pts.length])]; return v ? (v[0] === c ? v[1] : v[0]) : null; }); }
const total = cells.reduce((s, c) => s + c.area, 0);
// where the sides of the unit meet the pad, and where the lid ends
const G = window.GEO, line = (p, x) => { if (x <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (x <= p[i][0]) return lerp(p[i - 1][1], p[i][1], (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0])); return p[p.length - 1][1]; };
const pad = x => line(G.foot, x), lip = x => line(G.lid, x);
let chips = [], drops = [], stars = [], melt = 0, warm = 0, fan = 0, fanOn = true, fa = 0, spin = 0, gone = 0, running = false, last = 0, visible = true, sweep = -1, touched = false, shake = 0, freeze = 0;
const thawMap = new Uint8Array(64 * 40), tm = new Float32Array(64 * 40);

function warmSpot(x, y, r) { const cx = x / W * 64, cy = y / H * 40, R = r / W * 64; for (let j = Math.max(0, cy - R | 0); j < Math.min(40, cy + R + 1); j++) for (let i = Math.max(0, cx - R | 0); i < Math.min(64, cx + R + 1); i++) { const d = Math.hypot(i + .5 - cx, j + .5 - cy) / R; if (d < 1) spots.push([j * 64 + i, 1 - d * d]); } }
let spots = [];
function star(x, y, f) {   // hairline fractures running out from the press
  const n = 5 + rnd(4) | 0, a0 = rnd(6.28);
  for (let k = 0; k < n; k++) { let a = a0 + k / n * 6.28 + rnd(-.3, .3), px = x, py = y, L = rnd(40, 110) * f, p = [[x, y]]; while (L > 0) { const s = rnd(9, 20); a += rnd(-.42, .42); px += Math.cos(a) * s; py += Math.sin(a) * s * .85; p.push([px, py]); L -= s; } stars.push({ p, g: 0, c: near(x, y) }); }
  if (stars.length > 90) stars.splice(0, stars.length - 90);
}
const near = (x, y) => { let b = null, d = 1e9; for (const c of cells) { if (c.st > 1) continue; const q = (c.mx - x) ** 2 + (c.my - y) ** 2; if (q < d) { d = q; b = c; } } return d < 26000 ? b : null; };
function hit(x, y, pow, first) {
  let any = false;
  for (const c of cells) { if (c.st) continue; const d = Math.hypot(c.mx - x, c.my - y), r = 165; if (d < r) { const f = (1 - d / r) * pow; c.dmg += f; any = true; if (c.dmg > .3) { const l = Math.max(d, 20); c.off[0] = (c.mx - x) / l * 2.6; c.off[1] = (c.my - y) / l * 2.6; } } }
  if (any && first) { star(x, y, 1); for (let i = 0; i < 9; i++) spray(x, y, 130, 1.8); }
  if (any) wake(); return any;
}
function spray(x, y, v, s) { if (drops.length > 170) return; const a = rnd(3.5, 5.9); drops.push({ x, y, vx: Math.cos(a) * rnd(.3, 1) * v, vy: Math.sin(a) * rnd(.4, 1) * v, r: rnd(1.4, 3) * s, a: 1, g: y + rnd(60, 200), sp: 1 }); }
function drip(x, y) { if (drops.length < 170) drops.push({ x, y, vx: 0, vy: 0, r: rnd(3, 5.4), a: 1, g: pad(x) + rnd(0, 45), h: rnd(.15, .7) }); }
function release(c, d = 0) { if (c.st) return; c.st = 1; c.t = -d; c.dmg = Math.max(c.dmg, 1); }
function shatter(c) {
  const n = c.pts.length, m = 4 + (c.area > 5000) + (c.area > 9000), sp = Math.min(1, c.vy / 900);
  for (let k = 0; k < m; k++) {
    const a = Math.round(k / m * n), b = Math.round((k + 1) / m * n), pts = []; for (let i = a; i <= b; i++) pts.push(c.pts[i % n]); pts.push([c.x + c.jx * 14, c.y + c.jy * 14]);
    let x = 0, y = 0; pts.forEach(p => { x += p[0]; y += p[1]; }); x /= pts.length; y /= pts.length; const rx = x - c.x, ry = y - c.y, s = Math.sin(c.a), q = Math.cos(c.a);
    chips.push({ pts, x, y, dx: c.dx + (rx * q - ry * s) - rx, dy: c.dy + (rx * s + ry * q) * .8 - ry, vx: rx * rnd(1.4, 3.2) * sp + rnd(-60, 60), vy: -rnd(60, 230) * sp, a: c.a, va: rnd(-4, 4), ph: c.ph, g: pad(c.mx + c.dx + rx) + 26 + rnd(0, 70) - y, t: 0, al: 1, s: 1, life: rnd(1.1, 2.6) });
  }
  const px = c.mx + c.dx, py = c.my + c.dy + 30; for (let i = 0; i < 9; i++) spray(px + rnd(-40, 40), py, 260 * sp + 60, 2); shake = Math.min(5, shake + sp * 2.2 * (c.area > 6000 ? 1 : .5));
}
function step(dt) {
  let busy = false;
  if (sweep >= 0) { sweep += dt; busy = true; for (const c of cells) if (!c.st && !c.q && sweep * 760 > (c.my - B[1]) + Math.abs(c.mx - (B[0] + B[2]) / 2) * .45) { c.q = 1; c.dmg = .7; c.off = [c.jx * 3, c.jy * 3]; release(c, rnd(.18, .75)); if (Math.random() < .3) star(c.mx, c.my, .8); } if (sweep > 2.2) sweep = -1; }
  if (freeze > 0) { freeze = Math.max(0, freeze - dt * .8); busy = true; }
  for (const c of cells) {
    if (!c.st) {
      if (c.dmg >= 1) release(c, rnd(.02, .2));
      else if (c.dmg > 0 || c.nb.length) { let f = 0; for (const o of c.nb) if (o.st > 1) f++; if (f && f >= c.nb.length * .55 && touched) { c.dmg = Math.max(c.dmg, .4); c.w = (c.w || rnd(.5, 1.6)) - dt; busy = true; if (c.w <= 0) release(c); } }
    } else if (c.st === 1) {
      c.t += dt; busy = true;
      if (c.t > 0) { if (!c.z) { c.z = 1; c.top = c.my < lip(c.mx) + 8; if (c.top) { const s = c.mx < G.nose ? -1 : 1; c.vx = s * rnd(6, 20); } } c.k = Math.min(1, c.k + dt * 6);
        // it creeps first, held by the wet film, then lets go
        const fr = c.t < .38 ? .16 : 1; c.vy += (c.top && c.my + c.dy < lip(c.mx + c.dx) ? 420 : 1500) * fr * dt; if (c.top) c.vx += Math.sign(c.vx) * 90 * dt;
        c.dy += c.vy * dt; c.dx += c.vx * dt; if (c.t > .3) { c.va += c.jx * 2.6 * dt; c.vph += c.jy * 3.4 * dt; c.a += c.va * dt; c.ph += c.vph * dt; }
        if (c.t > .3 && !c.lo) { c.lo = 1; gone += c.area; warmSpot(c.mx, c.my, 230); if (Math.random() < .7) c.dr = 3; }
        if (c.my + c.dy > pad(c.mx + c.dx) + 6 + c.jy * 12) { c.st = 2; if (!c.lo) { c.lo = 1; gone += c.area; warmSpot(c.mx, c.my, 230); } shatter(c); } }
    } else if (c.dr > 0 && c.my < lip(c.mx) + 160) { c.dr -= dt; busy = true; if (Math.random() < dt * 1.7) drip(cl(c.mx + rnd(-40, 40), B[0] + 45, B[2] - 45), lip(c.mx) + rnd(6, 20)); }
  }
  for (const c of chips) { c.t += dt; busy = true; if (c.dy < c.g || c.vy < 0) { c.vy += 1500 * dt; c.dy += c.vy * dt; c.dx += c.vx * dt; c.a += c.va * dt; if (c.dy >= c.g && c.vy > 0) { c.dy = c.g; c.vy = c.vy > 220 ? -c.vy * .18 : 0; c.vx *= .45; c.va *= .3; } } else { c.vx *= Math.exp(-7 * dt); c.dx += c.vx * dt; } if (c.t > c.life) { c.s = Math.max(.35, c.s - dt * .30); c.al -= dt * .62; } }
  chips = chips.filter(c => c.al > 0);
  for (const d of drops) { busy = true; if (d.h > 0) { d.h -= dt; continue; } d.vy += 1300 * dt; d.x += d.vx * dt; d.y += d.vy * dt; if (d.y > d.g) { if (!d.sp) for (let i = 0; i < 3; i++) spray(d.x, d.g, 70, .8); d.a = 0; } }
  drops = drops.filter(d => d.a > 0);
  for (let i = spots.length; i--;) { const s = spots[i]; tm[s[0]] = Math.min(1, tm[s[0]] + s[1] * dt * .55); s[2] = (s[2] || 0) + dt; if (s[2] > 2.4) spots.splice(i, 1); busy = true; }
  const f = gone / total, tw = thawed ? 1 : cl((f - .45) / .55) * .55, tl = thawed ? 1 : cl(f * .45); 
  if (Math.abs(warm - tw) > .001) { warm += cl(tw - warm, -dt * .9, dt * .42); busy = true; } if (Math.abs(melt - tl) > .001) { melt += cl(tl - melt, -dt * 1.2, dt * .30); busy = true; }
  if (!thawed && f > .985 && sweep < 0) { thawed = true; fanOn = true; fanB.textContent = 'Stop the fan'; label(); }
  if (!thawed && touched && f > .80 && sweep < 0) for (const c of cells) if (!c.st) release(c, rnd(.1, 1.1));
  const want = thawed && fanOn && warm > .55 ? 1 : 0; spin += cl(want - spin, -dt * .5, dt * .32); fan = cl(fan + (want || spin > .02 ? dt * 3 : -dt * 3)); if (spin > .001 || fan > 0) busy = true; fa += dt * spin * 26;
  for (const r of ridges) { const lv = Math.max(r.a ? r.a.dmg : 0, r.b ? r.b.dmg : 0), g = cl((lv - .12) * 2); if (r.g < g) { r.g = Math.min(g, r.g + dt * 5); busy = true; } }
  for (const s of stars) if (s.g < 1) { s.g = Math.min(1, s.g + dt * 7); busy = true; }
  if (shake > .05) { shake *= Math.exp(-9 * dt); busy = true; } else shake = 0;
  return busy;
}

// ---- drawing
const buf = gl.createBuffer(), dbuf = gl.createBuffer(), qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
let A = new Float32Array(400000), n = 0, D = new Float32Array(160000), m = 0, scr, fbo, vw = [0, 0, 1, 1], cw = 1, chh = 1, q = 1, ready = false;
function tri(c, pts, cx, cy, k, al, sx, sy) {
  const s = Math.sin(c.a) * (c.s || 1), co = Math.cos(c.a) * (c.s || 1), fs = Math.cos(c.ph || 0), ox = c.x + c.dx + (sx || 0) + (c.off ? c.off[0] * cl(c.dmg * 1.4) : 0), oy = c.y + c.dy + (sy || 0) + (c.off ? c.off[1] * cl(c.dmg * 1.4) : 0), tz = Math.sin(c.ph || 0) * .9, ta = Math.sin(c.a) * .35, L = pts.length;
  const put = (p, e, nx, ny, w) => { const x = p[0] - c.x, y = p[1] - c.y; A[n++] = ox + x * co - y * s; A[n++] = oy + (x * s + y * co) * fs; A[n++] = p[0]; A[n++] = p[1]; A[n++] = e; A[n++] = nx * co - ny * s; A[n++] = nx * s + ny * co; A[n++] = w; A[n++] = k; A[n++] = al; A[n++] = ta; A[n++] = tz; };
  const ce = [cx, cy]; for (let i = 0; i < L; i++) { const p = pts[i], r = pts[(i + 1) % L]; let nx = r[1] - p[1], ny = p[0] - r[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; if (nx * (p[0] - cx) + ny * (p[1] - cy) < 0) { nx = -nx; ny = -ny; } const o = c.ng && c.ng[i], w = o && !c.st && o.lo ? 1 : 0; put(ce, 1, nx, -ny, w); put(p, 0, nx, -ny, w); put(r, 0, nx, -ny, w); }
}
function ribbon(p, g, rev, a, wd, off) {
  if (g <= 0) return; const L = p.length - 1, N = g * L; for (let i = 0; i < N; i++) { const i0 = rev ? L - i : i, i1 = rev ? L - i - 1 : i + 1; let p0 = p[i0], p1 = p[i1]; const fr = Math.min(1, N - i); if (fr < 1) p1 = [lerp(p0[0], p1[0], fr), lerp(p0[1], p1[1], fr)];
    let nx = p0[1] - p1[1], ny = p1[0] - p0[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; const w = wd * (.55 + .45 * Math.abs(Math.sin(i * 1.7 + p[0][0]))); if (m > D.length - 60) return;
    for (const [q0, s] of [[p0, -1], [p0, 1], [p1, -1], [p1, -1], [p0, 1], [p1, 1]]) { D[m++] = q0[0] + nx * s * w + off; D[m++] = q0[1] + ny * s * w + off; D[m++] = s; D[m++] = off ? -1 : 1; D[m++] = 0; D[m++] = a * (.45 + .55 * Math.abs(Math.sin(i * .9 + p[0][1] * .7))); D[m++] = q0[0]; D[m++] = q0[1]; } }
}
const at = (p, s, a) => { let o = 0; a.forEach((z, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, z, gl.FLOAT, false, s * 4, o * 4); o += z; }); for (let i = a.length; i < 4; i++) gl.disableVertexAttribArray(i); };
const NM = { F: 0, C: 1, Wm: 2, I: 3, N: 4, E: 5, K: 6, M: 7, S: 8 };
function use(p) { gl.useProgram(p.p); for (const k in NM) if (p.u[k]) gl.uniform1i(p.u[k], NM[k]); if (p.u.view) gl.uniform4f(p.u.view, vw[0], vw[1], vw[2], vw[3]); if (p.u.crop) gl.uniform4f(p.u.crop, X0, 0, IW, H); if (p.u.ib) gl.uniform4f(p.u.ib, ...B); if (p.u.warm) gl.uniform1f(p.u.warm, warm); }
function size() {
  const w = stage.clientWidth, h = stage.clientHeight, d = Math.min(devicePixelRatio || 1, 2), cap = Math.sqrt(Math.min(1, 2.2e6 / (w * h * d * d))); cw = Math.max(2, w * d * cap * q | 0); chh = Math.max(2, h * d * cap * q | 0); cv.width = cw; cv.height = chh;
  const s = Math.max(w / IW, h / H), op = getComputedStyle(pic).objectPosition.split(' ').map(parseFloat); vw = [X0 + (IW - w / s) * op[0] / 100, (H - h / s) * op[1] / 100, w / s, h / s];
  gl.activeTexture(gl.TEXTURE8); if (!scr) { scr = tex(null, 8); fbo = gl.createFramebuffer(); } gl.bindTexture(gl.TEXTURE_2D, scr); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, cw, chh, 0, gl.RGB, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, scr, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
function draw() {
  if (!ready) return; const v = vw.slice(); if (shake) { vw[0] += rnd(-1, 1) * shake * .5; vw[1] += rnd(-1, 1) * shake * .6; }
  for (let i = 0; i < tm.length; i++) thawMap[i] = tm[i] * 255; gl.activeTexture(gl.TEXTURE7); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 64, 40, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, thawMap);
  gl.viewport(0, 0, cw, chh); gl.disable(gl.BLEND); gl.bindBuffer(gl.ARRAY_BUFFER, qb); at(0, 2, [2]); gl.activeTexture(gl.TEXTURE8); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); use(base);
  // drawn upside down on purpose: row 0 of the picture is the bottom row of the buffer
  const fr = fa % 8; gl.uniform1f(base.u.melt, melt); gl.uniform1f(base.u.fan, fan); gl.uniform1f(base.u.f0, Math.floor(fr)); gl.uniform1f(base.u.f1, Math.floor(fr + 1) % 8); gl.uniform1f(base.u.fm, fr % 1); gl.uniform4f(base.u.kb, ...KB); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindTexture(gl.TEXTURE_2D, scr); flipOn(copy); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  n = 0; m = 0; const al0 = 1 - freeze;
  for (const c of cells) if (c.st < 2 && !c.lo && c.nb.some(o => o.lo)) tri(c, c.pts, c.x, c.y, -1, .95 * al0, -9, 12);
  for (const c of cells) if (c.st < 2 && !c.lo) tri(c, c.pts, c.x, c.y, c.k, al0);
  const still = n; for (const c of cells) if (c.st === 1 && c.lo) tri(c, c.pts, c.x, c.y, -1, .8, -26, 22);
  for (const c of chips) tri(c, c.pts, c.x, c.y, -1, c.al * .8, -7, 9); for (const c of chips) tri(c, c.pts, c.x, c.y, 1, cl(c.al * 1.6));
  for (const c of cells) if (c.st === 1 && c.lo) tri(c, c.pts, c.x, c.y, 1, 1);
  if (n) { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, A.subarray(0, n), gl.DYNAMIC_DRAW); at(0, 12, [2, 2, 4, 4]); use(ice); gl.uniform1f(ice.u.flip, vw[2] / vw[3]); gl.drawArrays(gl.TRIANGLES, 0, n / 12); }
  const px = vw[2] / stage.clientWidth;
  for (const r of ridges) { const on = c => c && c.st < 2 && !c.lo; if (r.g > 0 && (on(r.a) || on(r.b))) { const both = on(r.a) && on(r.b); if (!both) continue; ribbon(r.p, r.g, r.rev, .45 * al0, 1.3 * px, 1.4 * px); ribbon(r.p, r.g, r.rev, .8 * al0, .95 * px, 0); } }
  for (const s of stars) if (s.c && s.c.st < 2 && !s.c.lo) { ribbon(s.p, s.g, 0, .35, .9 * px, 1.2 * px); ribbon(s.p, s.g, 0, .7, .7 * px, 0); }
  for (const d of drops) { if (d.h > 0 || m > D.length - 60) continue; const st = cl(1 + Math.abs(d.vy) / 700, 1, 1.9), r = d.r; for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [-1, 1], [1, -1], [1, 1]]) { D[m++] = d.x + x * r; D[m++] = d.y + y * r * st; D[m++] = x; D[m++] = y; D[m++] = 1; D[m++] = .95; D[m++] = 0; D[m++] = 0; } }
  if (m) { gl.bindBuffer(gl.ARRAY_BUFFER, dbuf); gl.bufferData(gl.ARRAY_BUFFER, D.subarray(0, m), gl.DYNAMIC_DRAW); at(0, 8, [2, 2, 4]); use(dot); gl.drawArrays(gl.TRIANGLES, 0, m / 8); }
  vw = v;
}
const flipOn = p => use(p);
let slow = 0, cnt = 0;
function frame(now) {
  if (!running) return; const raw = (now - last) / 1000; last = now; const busy = step(Math.min(raw, .034)); draw();
  if (cnt++ > 4 && raw < .5) { slow = slow * .9 + raw * .1; if (slow > .036 && q > .34 && cnt > 18) { q *= .74; cnt = 0; slow = .02; size(); } }
  if (busy && visible) requestAnimationFrame(frame); else { running = false; if (q < 1 && visible) { const o = q; q = 1; size(); draw(); q = o; dull = true; } }
}
let dull = false;
function wake() { if (!ready || running || !visible) return; running = true; if (dull) { dull = false; size(); } last = performance.now(); requestAnimationFrame(frame); }

function reset() { thawed = false; gone = 0; sweep = -1; chips = []; drops = []; stars = []; spots = []; tm.fill(0); fanOn = true; freeze = 1; for (const c of cells) Object.assign(c, { dmg: 0, st: 0, t: 0, dx: 0, dy: 0, vx: 0, vy: 0, a: 0, va: 0, ph: 0, vph: 0, k: 0, off: [0, 0], z: 0, lo: 0, q: 0, w: 0, dr: 0 }); for (const r of ridges) r.g = 0; touched = false; label(); say.textContent = 'Iced over again.'; $('#hint').classList.remove('off'); wake(); }
go.onclick = () => { if (!ready) return; if (thawed) return reset(); touched = true; $('#hint').classList.add('off'); sweep = 0; wake(); };
fanB.onclick = () => { fanOn = !fanOn; fanB.textContent = fanOn ? 'Stop the fan' : 'Start the fan'; say.textContent = fanOn ? 'The fan is running.' : 'The fan has stopped.'; wake(); };
const pt = e => { const r = cv.getBoundingClientRect(); return [vw[0] + (e.clientX - r.left) / r.width * vw[2], vw[1] + (e.clientY - r.top) / r.height * vw[3]]; };
let held = null;
const use1 = () => { touched = true; $('#hint').classList.add('off'); };
cv.addEventListener('pointerdown', e => { if (e.button) return; const p = pt(e); if (!inRef(...p)) return; held = p; if (e.pointerType === 'mouse') cv.setPointerCapture(e.pointerId); if (hit(p[0], p[1], 1.15, true)) use1(); });
cv.addEventListener('pointermove', e => { const p = pt(e); cv.classList.toggle('on', !thawed && inRef(...p)); if (!held) return; const d = Math.hypot(p[0] - held[0], p[1] - held[1]); if (d < 26) return; held = p; if (hit(p[0], p[1], Math.min(.85, d / 85), Math.random() < .3)) use1(); });
for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(t, () => { held = null; });
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; running = false; plain(); });

Promise.all([load('frost' + sfx), load('cold' + sfx), load('warm' + sfx), load('iced' + sfx), load('icen'), load('icee'), load('fan')]).then(im => {
  im.forEach((i, k) => tex(i, k)); const t = tex(null, 7); size(); ready = true; draw(); stage.classList.add('live');
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) wake(); }).observe(stage);
  let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { if (ready) { size(); draw(); wake(); } }, 60); }).observe(stage);
  // one plate lets go by itself, so people see what the ice does
  setTimeout(() => { if (touched || thawed) return; const c = cells.reduce((a, b) => Math.hypot(b.mx - G.hint[0], b.my - G.hint[1]) < Math.hypot(a.mx - G.hint[0], a.my - G.hint[1]) ? b : a); star(c.mx, c.my, 1.1); c.dmg = .8; wake(); setTimeout(() => { if (!c.st) { release(c); for (const o of c.nb) if (!o.st) o.dmg = Math.max(o.dmg, .26); } wake(); }, 650); }, 1100);
  window.__ice = () => ({ q, gone: gone / total, warm, melt, fan, spin, chips: chips.length, drops: drops.length, thawed, running });
}).catch(plain);
})();
