(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- a satin ribbon in WebGL. The tip dances, the ribbon follows where the tip has been. ---- */
const VS = `attribute vec3 p;attribute vec3 n;attribute vec3 g;attribute vec2 u;uniform vec2 r;varying vec3 N,G;varying vec2 U;varying vec2 X;
void main(){N=n;G=g;U=u;float k=1.0/(1.0-p.z/1700.0);vec2 c=(p.xy-r*.5)*k;X=c/r+.5;gl_Position=vec4(c.x/r.x*2.0,-c.y/r.y*2.0,-p.z/2200.0,1.0);}`;
const FS = `precision highp float;varying vec3 N,G;varying vec2 U;varying vec2 X;uniform vec3 f,A,B;uniform float fade;
void main(){vec3 n=normalize(N),t=normalize(G);float back=step(n.z,0.0);if(back>.5)n=-n;
vec3 L=normalize(vec3(-.45,-.75,.62)),H=normalize(L+vec3(0.,0.,1.));
float d=.5+.5*dot(n,L);float th=dot(t,H);float s=pow(max(0.,1.-th*th),18.)*pow(max(0.,dot(n,H)),3.);
vec3 a=mix(A,B,back),lo=a*a*.62+a*.12;
vec3 c=mix(lo,a,smoothstep(.18,.86,d));c+=vec3(1.,.93,.97)*s*.62;
float e=abs(U.y-.5)*2.;c*=1.-.16*smoothstep(.86,.9,e)*(1.-smoothstep(.94,.98,e));
c*=.985+.015*sin(U.y*150.);
c=mix(c,vec3(.93,.80,.97),f.z*max(1.-smoothstep(f.x-.12,f.x+.1,X.x),smoothstep(f.y-.05,f.y+.02,X.y)));float o=mix(1.,smoothstep(1.,.9,U.x),fade);gl_FragColor=vec4(c*o,o);}`;
const N = 420, STEP = 1 / 120;
const DYE = [[.93, .10, .47], [.04, .60, .65]]; /* the pink and teal of the logo */
class Ribbon {
  constructor(cv, opt) {
    this.cv = cv; this.o = opt; this.path = opt.path; this.t = opt.t0 || 0; this.lead = null; this.mix = 0;
    const gl = this.gl = cv.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) { cv.hidden = true; return; }
    const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); return x; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    this.r = gl.getUniformLocation(pr, 'r'); this.f = gl.getUniformLocation(pr, 'f'); this.u = Object.fromEntries(['A', 'B', 'fade'].map(k => [k, gl.getUniformLocation(pr, k)])); this.dye = opt.dye || DYE; this.tint = this.dye.map(c => [...c]); this.spin = .4; this.vs = 0; this.data = new Float32Array(N * 2 * 11);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
    [['p', 3, 0], ['n', 3, 12], ['g', 3, 24], ['u', 2, 36]].forEach(([a, c, off]) => { const l = gl.getAttribLocation(pr, a); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, 44, off); });
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
    this.size(); this.reset();
    new ResizeObserver(() => { const w = this.w, h = this.h; this.size(); if (w !== this.w || h !== this.h) { this.reset(); this.draw(); } }).observe(cv);
    this.on = false;
    new IntersectionObserver(e => { this.on = e[0].isIntersecting; if (this.on && !calm) { this.last = 0; requestAnimationFrame(x => this.tick(x)); } }).observe(cv);
    this.draw();
  }
  size() { const b = this.cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); this.w = b.width; this.h = b.height; this.cv.width = Math.round(b.width * d); this.cv.height = Math.round(b.height * d); this.gl.viewport(0, 0, this.cv.width, this.cv.height); this.gl.uniform2f(this.r, this.w, this.h); this.wide = this.o.wide(this.w); const m = this.o.mist && this.o.mist(this.w, this.h); this.gl.uniform3f(this.f, ...(m || [-1, 2, 0])); }
  goal() {
    const b = this.o.box(this.w, this.h), q = this.path(this.t), k = Math.min(b.rx, b.ry);
    let x = b.x + q[0] * b.rx, y = b.y + q[1] * b.ry, z = (q[2] || 0) * k;
    if (this.mix > .001 && this.lead) { const m = this.mix, a = this.t * 6.2, r = Math.min(74, this.w * .1); x += (this.lead[0] + Math.cos(a) * r - x) * m; y += (this.lead[1] + Math.sin(a) * r - y) * m; z += (Math.sin(a + 1) * r - z) * m; }
    return [x, y, z];
  }
  reset() { if (this.o.shape) { this.s = { length: N }; return; } this.s = []; this.p = this.goal(); this.v = [0, 0, 0]; this.W = [0, 1, 0]; this.T = [1, 0, 0]; for (let i = 0; i < N * 2 + 60; i++) this.step(); }
  step() {
    if (this.o.shape) { this.vs += ((this.held ? 0 : .22) - this.vs) * .02; this.spin += this.vs * STEP; return; }
    this.tint.forEach((c, i) => c.forEach((v, k) => c[k] += (this.dye[i][k] - v) * .03));
    this.t += STEP; this.mix += ((this.leading ? 1 : 0) - this.mix) * (this.leading ? .06 : .012);
    const g = this.goal(), p = this.p, v = this.v, k = this.o.stiff || 260, c = 2 * Math.sqrt(k) * .86; let d = [];
    for (let i = 0; i < 3; i++) { v[i] += ((g[i] - p[i]) * k - v[i] * c) * STEP; d[i] = v[i] * STEP; p[i] += d[i]; }
    const l = Math.hypot(...d);
    if (l > .02) {
      const T = d.map(a => a / l), m = .5; let q = this.T.map((a, i) => a + (T[i] - a) * m), ql = Math.hypot(...q) || 1; q = q.map(a => a / ql); this.T = q;
      let W = this.W, e = W[0] * q[0] + W[1] * q[1] + W[2] * q[2]; W = W.map((a, i) => a - e * q[i]);
      const a = l / 420, cr = [q[1] * W[2] - q[2] * W[1], q[2] * W[0] - q[0] * W[2], q[0] * W[1] - q[1] * W[0]]; W = W.map((x, i) => x * Math.cos(a) + cr[i] * Math.sin(a));
      const wl = Math.hypot(...W); this.W = wl > .001 ? W.map(x => x / wl) : [0, 0, 1];
    }
    if ((this.k = !this.k)) { this.s.unshift([...p, ...this.W]); if (this.s.length > N) this.s.pop(); }
  }
  tick(now) {
    if (!this.on) return; const dt = this.last ? Math.min(.05, (now - this.last) / 1000) : .016; this.last = now; this.acc = (this.acc || 0) + dt;
    while (this.acc > STEP) { this.step(); this.acc -= STEP; }
    this.draw(); requestAnimationFrame(x => this.tick(x));
  }
  pt(i) { if (this.o.shape) return this.o.shape(Math.max(0, Math.min(N - 1, i)) / (N - 1), this.spin, this.w, this.h); const s = this.s[Math.max(0, Math.min(N - 1, i))], a = i / N; return [s[0] + (this.o.wind || 0) * a * a, s[1] + (this.o.fall || 60) * a * a + Math.sin(a * 15 - this.t * 3) * 9 * a, s[2]]; }
  draw() {
    const gl = this.gl, D = this.data; if (!gl || this.s.length < N) return; let j = 0;
    for (let i = 0; i < N; i++) {
      const c = this.pt(i), a = this.pt(i - 2), b = this.pt(i + 2), s = c.length > 3 ? c : this.s[i]; let t = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], l = Math.hypot(...t) || 1; t = t.map(x => x / l);
      const h = this.wide / 2 * (this.o.shape ? 1 : Math.min(1, .25 + i / 10)), W = [s[3], s[4], s[5]], n = [t[1] * W[2] - t[2] * W[1], t[2] * W[0] - t[0] * W[2], t[0] * W[1] - t[1] * W[0]];
      for (const q of [-1, 1]) { D[j++] = c[0] + W[0] * h * q; D[j++] = c[1] + W[1] * h * q; D[j++] = c[2] + W[2] * h * q; D[j++] = n[0]; D[j++] = n[1]; D[j++] = n[2]; D[j++] = t[0]; D[j++] = t[1]; D[j++] = t[2]; D[j++] = i / (N - 1); D[j++] = q * .5 + .5; }
    }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.bufferSubData(gl.ARRAY_BUFFER, 0, D);
    const u = this.u; gl.uniform3f(u.A, ...this.tint[0]); gl.uniform3f(u.B, ...this.tint[1]); gl.uniform1f(u.fade, this.o.shape ? 0 : 1); gl.drawArrays(gl.TRIANGLE_STRIP, 0, N * 2);
  }
}
/* let a mouse or finger take the lead */
const takeLead = (area, rb) => {
  if (calm || !rb.gl) return; let off;
  const at = e => { const b = rb.cv.getBoundingClientRect(); rb.lead = [e.clientX - b.left, e.clientY - b.top]; rb.leading = true; clearTimeout(off); off = setTimeout(() => rb.leading = false, 1600); };
  area.addEventListener('pointermove', at); area.addEventListener('pointerdown', at); area.addEventListener('pointerleave', () => { rb.leading = false; });
};
const { sin, cos, abs, PI } = Math;
/* sharp lines from point to point, for the styles that hit their marks */
const marks = (pts, beat) => t => { const k = t / beat, i = Math.floor(k), f = Math.min(1, (k - i) * 1.9), e = 1 - (1 - f) ** 3, a = pts[i % pts.length], b = pts[(i + 1) % pts.length]; return [0, 1, 2].map(j => a[j] + (b[j] - a[j]) * e); };
const swap = (fs, every) => t => { const k = t / every, i = Math.floor(k), f = k - i, m = f > .8 ? (f - .8) / .2 : 0, e = m * m * (3 - 2 * m), a = fs[i % fs.length](t), b = fs[(i + 1) % fs.length](t); return a.map((x, j) => x + (b[j] - x) * e); };
const swirl = t => [.66 * sin(.6 * t) + .26 * cos(3.4 * t), .62 * sin(3.4 * t), .4 * cos(.6 * t)];
const hop = t => [.85 * sin(.6 * t), .6 - 1.2 * abs(sin(2.2 * t)), .5 * cos(.6 * t)];
const loop = t => [.62 * sin(.6 * t) + .3 * cos(4.2 * t), .62 * sin(4.2 * t), .35 * cos(2.1 * t)];
const STAR = marks([[-.9, .6, 0], [-.1, -.85, .4], [.15, .5, 0], [.9, -.6, -.3], [.55, .75, 0], [-.6, -.5, .4]], .62);
const DANCE = {
  lyrical: t => [.86 * sin(.85 * t), .62 * sin(1.7 * t), .5 * cos(.85 * t)],
  contemporary: t => [.8 * sin(.9 * t) + .16 * sin(3.1 * t), .85 * sin(1.35 * t + .8) ** 3 + .2 * cos(2.2 * t), .7 * cos(1.1 * t)],
  jazz: t => { const [x, y, z] = STAR(t), a = .23 * t, c = cos(a), s = sin(a); return [.95 * (x * c - y * s), .95 * (x * s + y * c), z + .5 * sin(.4 * t)]; },
  tap: t => [.9 * sin(.62 * t), .75 - 1.5 * abs(sin(3.1 * t)) * (.62 + .38 * sin(1.7 * t)), .5 * cos(.62 * t)],
  pointe: t => [.34 * cos(5 * t) + .3 * sin(.5 * t), .92 * cos(.8 * t), .34 * sin(5 * t)],
  musical: t => [.6 * cos(.95 * t) + .3 * cos(4.75 * t), .5 * sin(.95 * t) + .42 * sin(4.75 * t), .4 * sin(1.9 * t)],
  creative: loop, first: t => [.8 * sin(.5 * t), .55 - 1.1 * abs(sin(1.5 * t)), .5 * cos(.5 * t)],
  combo34: swap([swirl, hop], 2.4), combo45: swap([swirl, hop, loop], 2.2),
  free: t => [.74 * sin(.72 * t) + .17 * cos(4.4 * t), .62 * sin(1.13 * t + .7) + .22 * sin(4.4 * t), .55 * cos(.9 * t)]
};
const headTop = () => $('h1').getBoundingClientRect().top - $('#lead').getBoundingClientRect().top;
/* each class wears its own two colors, taken from that class's stage costumes */
const WEAR = { lyrical: [[.80, .36, .55], [.98, .86, .88]], contemporary: [[.56, .07, .25], [.90, .47, .60]], jazz: [[.50, .13, .72], [.98, .83, .15]], tap: [[.80, .10, .16], [.16, .11, .18]], pointe: [[.97, .70, .68], [.30, .22, .34]], musical: [[.84, .11, .14], [.30, .34, .45]], creative: [[.88, .10, .18], [.99, .97, .98]], first: [[.99, .82, .22], [.95, .32, .60]], combo34: [[.10, .68, .66], [.20, .15, .22]], combo45: [[.86, .64, .24], [.28, .20, .16]] };
const hero = new Ribbon($('#lead'), { path: DANCE.free, t0: 3.4, mist: (w, h) => w < 800 ? [-1, headTop() / h, .66] : [.64, 2, .62], wide: w => w < 800 ? 40 : 88, fall: 90, wind: -90,
  box: (w, h) => w < 800 ? { x: w * .56, y: (150 + headTop() - 40) / 2, rx: w * .4, ry: Math.max(46, (headTop() - 150) * .42) } : { x: w * .62, y: h * .44, rx: w * .36, ry: h * .34 } });
takeLead($('.stagefront'), hero);

document.fonts && document.fonts.ready.then(() => { if (hero.gl) { hero.size(); hero.draw(); } });

/* ---- classes ---- */
const solo = new Ribbon($('#solo'), { path: DANCE.lyrical, dye: WEAR.lyrical, t0: 2, wide: w => innerWidth <= 800 ? 38 : 80, fall: 30, stiff: 420,
  box: (w, h) => innerWidth <= 800 ? { x: w / 2, y: h * .42, rx: w * .44, ry: h * .35 } : { x: w * .5, y: h * .48, rx: w * .43, ry: h * .37 } });
takeLead($('#stage'), solo);
const names = $$('#names button');
const pick = b => {
  names.forEach(n => n.setAttribute('aria-pressed', n === b)); const c = b.dataset.c;
  $('#cname').textContent = b.textContent;
  $$('#shots img').forEach(m => { const on = m.dataset.s === c; if (on && m.classList.contains('on')) return; m.classList.toggle('was', !on && m.classList.contains('on')); m.classList.toggle('on', on); });
  solo.path = DANCE[c]; solo.dye = WEAR[c]; solo.leading = false; if (calm && solo.gl) { solo.tint = WEAR[c].map(x => [...x]); solo.reset(); solo.draw(); }
};
names.forEach((b, i) => {
  b.addEventListener('click', () => pick(b));
  b.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = names[(i + d + names.length) % names.length]; n.focus(); pick(n); } });
});

/* ---- the birthday bow: loops of the same satin, turned by hand ---- */
const LOOPS = [[9, 1, .06, 0], [7, .72, .3, .3], [4, .42, .52, .1]], ALL = 20;
const bow = new Ribbon($('#bow'), { wide: w => w * .115, shape: (u, spin, w, h) => {
  const k = Math.min(ALL - 1e-6, u * ALL); let n = Math.floor(k), tier = 0; const s = k - n; while (n >= LOOPS[tier][0]) n -= LOOPS[tier++][0];
  const [c, R, lift, off] = LOOPS[tier], a = (n + off) / c * 2 * PI + spin, q = w * .4 * R * sin(PI * s) ** .8, up = w * .4 * (lift * (.35 + .65 * sin(PI * s)) - .24 * R * sin(2 * PI * s));
  const X = cos(a) * q, Y = sin(a) * q, ct = cos(.82), st = sin(.82), W = [-sin(a), cos(a), 0];
  return [w / 2 + X, h * .56 + Y * st - up * ct, Y * ct + up * st, W[0], W[1] * st, W[1] * ct];
} });
if (bow.gl && !calm) {
  const bb = $('#bowbox'); let px = null;
  bb.addEventListener('pointerdown', e => { px = e.clientX; bow.held = true; });
  bb.addEventListener('pointermove', e => { if (px !== null) { bow.vs = -(e.clientX - px) * .35; px = e.clientX; } });
  for (const n of ['pointerup', 'pointerleave', 'pointercancel']) bb.addEventListener(n, () => { px = null; bow.held = false; });
}

/* ---- the barre: seven ribbons that swing when brushed ---- */
const tags = $$('.tag').map(el => ({ el, a: 0, v: 0, b: 0, w: 0 })); let running = false, prev = 0;
const swing = now => {
  const dt = Math.min(.033, (now - prev) / 1000 || .016); prev = now; let live = false;
  for (const g of tags) {
    g.v += (-34 * g.a - 1.5 * g.v) * dt; g.a += g.v * dt; g.w += (-26 * g.b - 1.7 * g.w) * dt; g.b += g.w * dt;
    if (abs(g.a) + abs(g.v) + abs(g.b) + abs(g.w) > .25) live = true;
    g.el.style.transform = live || abs(g.a) > .05 ? `rotate(${g.a.toFixed(2)}deg) rotateX(${g.b.toFixed(2)}deg)` : '';
  }
  running = live; if (live) requestAnimationFrame(swing);
};
const push = (g, a, b) => { if (calm) return; g.v = Math.max(-90, Math.min(90, g.v + a)); g.w = Math.max(-130, Math.min(130, g.w + b)); if (!running) { running = true; prev = performance.now(); requestAnimationFrame(swing); } };
tags.forEach((g, i) => {
  g.el.addEventListener('pointermove', e => push(g, -e.movementX * 2.2, e.movementY * 2));
  g.el.addEventListener('click', () => { push(g, i % 2 ? 60 : -60, 90); [i - 1, i + 1].forEach(k => tags[k] && setTimeout(() => push(tags[k], (k < i ? 1 : -1) * 24, 20), 110)); });
});
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); tags.forEach((g, i) => setTimeout(() => push(g, 42, 50), i * 70)); } }, { threshold: .5 }).observe($('#barre'));

/* ---- reviews ---- */
const tr = $('#track'), rp = $('#rp'), rn = $('#rn'), ends = () => { rp.disabled = tr.scrollLeft < 8; rn.disabled = tr.scrollLeft > tr.scrollWidth - tr.clientWidth - 8; };
const go = d => tr.scrollBy({ left: d * Math.min(tr.clientWidth * .8, 980), behavior: calm ? 'auto' : 'smooth' });
rp.onclick = () => go(-1); rn.onclick = () => go(1); tr.addEventListener('scroll', ends, { passive: true });

/* ---- menu, links, form, hours ---- */
const mb = $('#mbtn'), nav = $('#nav'), subs = $$('.sub>button'), wide = matchMedia('(min-width:1121px)');
const shut = x => subs.forEach(b => b !== x && b.setAttribute('aria-expanded', 'false'));
mb.onclick = () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; };
subs.forEach(b => {
  b.onclick = () => { const o = b.getAttribute('aria-expanded') !== 'true' || b.dataset.h; delete b.dataset.h; shut(b); b.setAttribute('aria-expanded', !!o); };
  const li = b.parentElement;
  li.addEventListener('pointerenter', e => { if (wide.matches && e.pointerType === 'mouse') { shut(b); if (b.getAttribute('aria-expanded') !== 'true') b.dataset.h = 1; b.setAttribute('aria-expanded', 'true'); } });
  li.addEventListener('pointerleave', e => { if (wide.matches && e.pointerType === 'mouse') { delete b.dataset.h; b.setAttribute('aria-expanded', 'false'); } });
});
addEventListener('keydown', e => { if (e.key === 'Escape') { const o = subs.find(b => b.getAttribute('aria-expanded') === 'true'); if (o) { shut(); o.focus(); } else if (nav.classList.contains('open')) { mb.click(); mb.focus(); } } });
document.addEventListener('click', e => { if (!e.target.closest('nav')) shut(); const x = e.target.closest('[data-x]'); if (x) e.preventDefault(); });
$('#form').addEventListener('submit', e => { e.preventDefault(); $('#note').textContent = 'This is a design preview. Please contact South East Dance Academy at (910) 791-7660.'; });
const day = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[new Date().toLocaleDateString('en-US', { weekday: 'short', timeZone: 'America/New_York' })];
const ymd = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
if (day && ymd >= '2027-01-02') $$('#hours li').forEach(l => l.dataset.d.includes(day) && l.classList.add('now'));
})();
