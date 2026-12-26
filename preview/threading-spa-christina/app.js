(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const visible = (el, fn) => new IntersectionObserver(e => fn(e[0].isIntersecting)).observe(el);

/* ---------- links that stay put ---------- */
document.addEventListener('click', e => { if (e.target.closest('[data-x]')) e.preventDefault(); });
const nav = $('#nav'), mb = $('#mbtn');
const menu = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; };
mb.onclick = () => menu(!nav.classList.contains('open'));
nav.addEventListener('click', e => { if (e.target.closest('a:not([data-x])')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mb.focus(); } });

/* ---------- the brow ---------- */
{
const hero = $('#hero'), eye = $('#eye'), sc = $('#skin'), lc = $('#live'), s = sc.getContext('2d'), c = lc.getContext('2d');
const tw = $('#twist'), cue = $('#cue'), say = $('#say'), tally = $('#tally'), btn = $('#auto');
const K = [[0, .262, .062], [.12, .222, .1], [.3, .158, .1], [.5, .092, .086], [.64, .066, .07], [.78, .09, .05], [.9, .148, .03], [1, .226, .004]];
const cr = (a, b, d, e, t) => .5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t);
const at = (t, i) => { let k = 0; while (k < K.length - 2 && t > K[k + 1][0]) k++; const p = n => K[clamp(n, 0, K.length - 1)][i], u = (t - K[k][0]) / (K[k + 1][0] - K[k][0]); return cr(p(k - 1), p(k), p(k + 1), p(k + 2), u); };
const mid = t => at(t, 1), half = t => at(t, 2) / 2;
const lid = t => .5 + .155 * Math.sin(Math.PI * clamp(t, 0, 1)) - .055 * t;   // closed lash line, t from inner to outer corner
const lx = t => .1 + .84 * t;
const tones = ['#2b0a10', '#34101a', '#3f1520', '#220709', '#4a1a22'];
const hair = (g, x, y, a, l, w, bend) => {
  const ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l, nx = -Math.sin(a), ny = Math.cos(a), mx = (x + ex) / 2 + nx * bend * l, my = (y + ey) / 2 + ny * bend * l;
  g.beginPath(); g.moveTo(x + nx * w * .35, y + ny * w * .35); g.quadraticCurveTo(mx + nx * w * .6, my + ny * w * .6, ex, ey); g.quadraticCurveTo(mx - nx * w * .6, my - ny * w * .6, x - nx * w * .35, y - ny * w * .35); g.fill();
};
const slope = t => Math.atan2(mid(Math.min(1, t + .02)) - mid(Math.max(0, t - .02)), Math.min(1, t + .02) - Math.max(0, t - .02));
const grow = (t, v) => { const head = Math.max(0, 1 - t / .2); return slope(t) + lerp(v > 0 ? -.42 : .1, -1.12, head * head) * (1 - t * .45); };
// normalized hairs, brow width = 1
const core = [], stray = [], lash = [];
for (let i = 0; i < 2100; i++) { let t = rnd() * .985; if (t < .1 && rnd() > .35 + t * 6.5) t = .1 + rnd() * .5; const v = rnd() * 2 - 1, h = half(t); core.push({ x: t, y: mid(t) + v * h * .86, a: grow(t, v) + (rnd() - .5) * .22, l: lerp(.074, .04, t) * (.75 + rnd() * .5), w: (t < .1 ? .0027 : lerp(.0038, .0026, t)) * (.7 + rnd() * .6), b: (rnd() - .3) * .16, c: tones[rnd() * 5 | 0] }); }
core.sort((a, b) => b.x - a.x);
const put = (x, y, a, l) => stray.push({ x, y, a, l, w: .0021 + rnd() * .0016, b: (rnd() - .5) * .5, c: tones[rnd() * 5 | 0], s: 0, g: 1 });
for (let i = 0; i < 190; i++) { const t = .1 + rnd() * .88, d = Math.pow(rnd(), 1.5) * .105; put(t, mid(t) + half(t) + .012 + d, slope(t) - .35 + (rnd() - .5) * 1.5, .026 + rnd() * .032); }
for (let i = 0; i < 90; i++) { const t = .04 + rnd() * .92, d = Math.pow(rnd(), 1.6) * .06; put(t, mid(t) - half(t) - .01 - d, slope(t) - .5 + (rnd() - .5) * 1.5, .024 + rnd() * .032); }
for (let i = 0; i < 42; i++) put(-.012 - Math.pow(rnd(), 1.4) * .085, .2 + rnd() * .12, -1.3 + (rnd() - .5) * 1.2, .026 + rnd() * .03);
for (let i = 0; i < 66; i++) { const t = i / 65; lash.push({ t, l: (.052 + .05 * Math.sin(Math.PI * Math.pow(t, 1.5) * .86)) * (.86 + rnd() * .28), a: lerp(2.2, .42, Math.pow(t, .92)) + (rnd() - .5) * .16, w: .0058 }); }

let W, H, S, X, Y, D, ready = false;
const P = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, roll: 0, vib: 0 };
let N = { x: .06, y: .4 };       // twist position in brow units
const draw0 = () => {
  s.setTransform(D, 0, 0, D, 0, 0); s.clearRect(0, 0, W, H); s.translate(X, Y); s.scale(S, S);
  s.lineCap = 'round';
  // eyelid: one deeper marigold shape and its fold
  s.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40; s[i ? 'lineTo' : 'moveTo'](lx(t), lid(t)); }
  s.bezierCurveTo(.8, .315, .32, .315, lx(0), lid(0)); s.closePath(); s.fillStyle = '#ee8c12'; s.fill();
  s.fillStyle = '#a8480a'; s.beginPath(); s.moveTo(lx(1), lid(1)); s.bezierCurveTo(.8, .311, .32, .311, lx(0), lid(0)); s.bezierCurveTo(.32, .3195, .8, .3195, lx(1), lid(1)); s.fill();
  // lash line, thick in the middle
  s.fillStyle = tones[3]; s.beginPath();
  for (let i = 0; i <= 50; i++) { const t = i / 50; s[i ? 'lineTo' : 'moveTo'](lx(t), lid(t) - .0085 * Math.sin(Math.PI * t) - .001); }
  for (let i = 50; i >= 0; i--) { const t = i / 50; s.lineTo(lx(t), lid(t) + .005 * Math.sin(Math.PI * t) + .001); } s.fill();
  for (const h of lash) { s.fillStyle = tones[3]; hair(s, lx(h.t), lid(h.t), h.a, h.l, h.w, h.t < .3 ? .16 : -.2); }
  for (const h of core) { s.fillStyle = h.c; hair(s, h.x, h.y, h.a, h.l, h.w, h.b); }
};
const size = () => {
  const r = hero.getBoundingClientRect(), e = eye.getBoundingClientRect();
  W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, W > 900 ? 1.75 : 2);
  for (const k of [sc, lc]) { k.width = W * D; k.height = H * D; }
  S = Math.min(e.width / 1.06, e.height / .74); X = e.left - r.left + (e.width - S) / 2 + S * .02; Y = e.top - r.top + (e.height - S * .74) / 2 + S * .02;
  P.x = P.tx = X + N.x * S; P.y = P.ty = Y + N.y * S; draw0(); ready = true; frame0();
};
const strand = (ax, ay, bx, by, sgn, time) => {
  const n = 14, v = P.vib * sgn * Math.sin(time * .05); c.beginPath(); c.moveTo(ax, ay);
  for (let i = 1; i <= n; i++) { const u = i / n; c.lineTo(lerp(ax, bx, u), lerp(ay, by, u) + Math.sin(Math.PI * u) * v); }
};
const cotton = w => { c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#fff'; c.lineWidth = w; c.stroke(); c.setLineDash([w * .7, w * 1.1]); c.lineCap = 'butt'; c.strokeStyle = 'rgba(150,95,75,.42)'; c.lineWidth = w * .34; c.stroke(); c.setLineDash([]); };
const thread = time => {
  const L = S * .1, A = S * .0125, w = clamp(S * .0052, 2.4, 4.6), sw = Math.sin(P.roll * .35), gl = S * (.15 + .07 * sw), gr = S * (.15 - .07 * sw);
  const lxx = -30, rx = W + 30, wide = W > 760, la = wide ? H * (.555 - .02 * sw) : P.y - gl * 1.1, lb = wide ? H * (.735 + .02 * sw) : P.y + gl * 1.5, ends = [[P.x - L, P.y - A, lxx, la], [P.x - L, P.y + A, lxx, lb], [P.x + L, P.y - A, rx, P.y - gr], [P.x + L, P.y + A, rx, P.y + gr]];
  const n = 72, ph = 2.6 * Math.sin(P.roll * .55), th = (u, k) => k * Math.PI + u * Math.PI * 6 + ph * Math.sin(Math.PI * u), pt = (u, k) => [P.x - L + 2 * L * u, P.y - Math.cos(th(u, k)) * A];
  c.save(); c.translate(S * .006, S * .02); c.strokeStyle = 'rgba(120,48,0,.26)'; c.lineWidth = w; ends.forEach((e, i) => { strand(...e, i % 2 ? 1 : -1, time); c.stroke(); }); c.beginPath(); for (const k of [0, 1]) for (let i = 0; i <= n; i++) c[i ? 'lineTo' : 'moveTo'](...pt(i / n, k)); c.stroke(); c.restore();
  ends.forEach((e, i) => { strand(...e, i % 2 ? 1 : -1, time); cotton(w); });
  // the twist: two plies wound round each other, drawn back to front
  for (const front of [0, 1]) for (let i = 0; i < n; i++) for (const k of [0, 1]) {
    const u = i / n, z = Math.sin(th(u + .5 / n, k)) > 0 ? 1 : 0; if (z !== front) continue;
    const a = pt(u, k), b = pt(u + 1.15 / n, k); c.lineCap = 'butt'; c.beginPath(); c.moveTo(...a); c.lineTo(...b);
    if (front) { c.strokeStyle = 'rgba(120,48,0,.5)'; c.lineWidth = w * 1.75; c.stroke(); } c.strokeStyle = front ? '#fff' : '#f3ddd0'; c.lineWidth = w * 1.18; c.stroke();
  }
};
const one = h => { const g = h.g; if (g <= 0) return; c.globalAlpha = h.o ?? 1; c.fillStyle = h.c; hair(c, h.px, h.py, h.a, h.l * S * g, h.w * S, h.b); };
const paint = time => {
  c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H);
  for (const h of stray) { if (h.s === 3) continue; if (!h.s) { h.px = X + h.x * S; h.py = Y + h.y * S; } if (h.s < 2) one(h); }
  c.globalAlpha = 1; thread(time);
  for (const h of stray) if (h.s === 2) one(h); c.globalAlpha = 1;
  const q = `translate(${P.x.toFixed(1)}px,${P.y.toFixed(1)}px)`; tw.style.transform = q;
  const cw = cue.offsetWidth; cue.style.transform = `translate(${clamp(P.x - cw / 2, 10, W - cw - 10).toFixed(1)}px,${(P.y + S * .05 + 14).toFixed(1)}px)`;
};
let raf = 0, last = 0, on = true, held = false, auto = null, done = false, grown = 1;
const left = () => stray.reduce((n, h) => n + (h.s === 0), 0);
const grab = (x, y) => { const L = S * .1, R = S * .034; for (const h of stray) if (!h.s && h.g >= 1) { const hx = X + h.x * S + Math.cos(h.a) * h.l * S * .5, hy = Y + h.y * S + Math.sin(h.a) * h.l * S * .5; if (Math.abs(hx - x) < L && Math.abs(hy - y) < R) { h.s = 1; h.t = .05 + Math.random() * .16; h.dx = clamp(hx - x, -L * .8, L * .8); h.dy = (hy - y) * .4; h.a0 = h.a; } } };
let shown = -1; const count = () => { const n = left(); if (!done && n !== shown) { shown = n; tally.textContent = n + ' strays left'; } };
const finish = () => { tally.textContent = ''; done = true; auto = null; say.textContent = 'Every stray is gone.'; btn.textContent = 'Start again'; };
const step = (dt, time) => {
  if (auto) { auto.t += dt / auto.d; const p = auto.path(clamp(auto.t, 0, 1)); P.tx = X + p[0] * S; P.ty = Y + p[1] * S; if (auto.t >= 1) { const f = auto.end; auto = null; f && f(); } }
  const ox = P.x, oy = P.y, k = 1 - Math.exp(-dt * 20); P.x += (P.tx - P.x) * k; P.y += (P.ty - P.y) * k;
  const mx = P.x - ox, my = P.y - oy, m = Math.hypot(mx, my); P.vx = mx / dt; P.vy = my / dt; P.roll += (mx + my * .5) / S * 26;
  P.vib = Math.min(S * .02, P.vib * Math.exp(-dt * 4.2) + m * .02); if (P.vib < .12) P.vib = 0;
  if (m > .05) { const n = Math.ceil(m / (S * .025)); for (let i = 1; i <= n; i++) grab(ox + mx * i / n, oy + my * i / n); }
  let live = m > .05 || P.vib > 0 || auto || held;
  for (const h of stray) {
    if (h.s === 1) { live = true; h.px = P.x + h.dx; h.py = P.y + h.dy; h.a += dt * 16; if ((h.t -= dt) < 0) { h.s = 2; h.o = 1; h.vx = P.vx * .3 + (Math.random() - .5) * S * .5; h.vy = P.vy * .3 - S * (.25 + Math.random() * .4); h.va = (Math.random() - .5) * 14; } }
    else if (h.s === 2) { live = true; h.vy += S * 1.9 * dt; h.px += h.vx * dt; h.py += h.vy * dt; h.a += h.va * dt; h.o -= dt * 1.25; if (h.o <= 0) { h.s = 3; h.o = 1; } }
    else if (!h.s && h.g < 1) { live = true; h.g = Math.min(1, h.g + dt * 2.4); }
  }
  if (!done && ready && !auto) { const n = left(); if (n <= stray.length * .035) { for (const h of stray) if (!h.s) { h.s = 2; h.o = 1; h.vx = (Math.random() - .5) * S * .3; h.vy = -S * .3; h.va = 6; h.px = X + h.x * S; h.py = Y + h.y * S; } finish(); live = true; } }
  return live;
};
const tick = now => { raf = 0; if (!on) return; const dt = Math.min(.04, (now - last) / 1000 || .016); last = now; const live = step(dt, now); paint(now); count(); if (live) raf = requestAnimationFrame(tick); };
const wake = () => { if (!raf && on && ready) { last = performance.now(); raf = requestAnimationFrame(tick); } };
const frame0 = () => { paint(0); count(); wake(); };
const seen = () => cue.classList.add('off');
const box = (x, y) => { P.tx = clamp(x, X - S * .08, X + S * 1.02); P.ty = clamp(y, Y - S * .1, Y + S * .68); N = { x: (P.tx - X) / S, y: (P.ty - Y) / S }; };
let id = null, off = [0, 0];
const down = e => { if (id !== null || e.button) return; id = e.pointerId; auto = null; held = true; seen(); e.currentTarget.setPointerCapture(id); e.currentTarget.classList.add('drag'); const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; off = e.currentTarget === tw ? [P.x - x, P.y - y] : [0, 0]; box(x + off[0], y + off[1]); wake(); };
const move = e => { if (e.pointerId !== id) return; const r = hero.getBoundingClientRect(); box(e.clientX - r.left + off[0], e.clientY - r.top + off[1]); wake(); };
const up = e => { if (e.pointerId !== id) return; id = null; held = false; e.currentTarget.classList.remove('drag'); P.vib = S * .014; wake(); };
for (const el of [eye, tw]) { el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); }
tw.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); auto = null; seen(); box(P.tx + d[0] * S * .05, P.ty + d[1] * S * .035); wake(); });
const under = o => t => [t, mid(t) + half(t) + o], over = o => t => [1 - t, mid(1 - t) - half(1 - t) - o];
const legs = [t => [lerp(.06, -.05, t), lerp(.42, .3, t)], t => [-.05, lerp(.32, .18, t)], over(.05), over(.022), under(.03), t => [1 - t, mid(1 - t) + half(1 - t) + .062], under(.1), t => [lerp(1, .5, t), lerp(mid(1) + half(1) + .1, .41, t)]].map((f, i) => i === 2 ? t => over(.05)(1 - t) : f);
const route = t => { const n = legs.length, i = Math.min(n - 1, t * n | 0), u = t * n - i; return legs[i](u); };
btn.onclick = () => {
  seen(); say.textContent = '';
  if (done) { done = false; shown = -1; btn.textContent = 'Thread it for me'; for (const h of stray) { h.s = 0; h.o = 1; h.g = still ? 1 : 0; if (h.a0 !== undefined) h.a = h.a0; } wake(); return; }
  if (still) { for (const h of stray) h.s = 3; finish(); paint(0); return; }
  auto = { t: 0, d: 6.2, path: route, end: () => { N = { x: (P.tx - X) / S, y: (P.ty - Y) / S }; if (!done) { for (const h of stray) if (!h.s) { h.s = 1; h.t = .1; h.dx = h.dy = 0; h.a0 = h.a; } finish(); } } }; wake();
};
let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(size, ready ? 80 : 0); }).observe(hero);
visible(hero, v => { on = v; v ? wake() : (cancelAnimationFrame(raf), raf = 0); });
size();
if (!still) setTimeout(() => { if (cue.classList.contains('off')) return; auto = { intro: 1, t: 0, d: 1.9, path: t => { const e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; const u = lerp(.1, .4, e); return [u, lerp(.4, mid(u) + half(u) + .05, Math.min(1, e * 2.2))]; }, end: () => { N = { x: (P.tx - X) / S, y: (P.ty - Y) / S }; } }; wake(); }, 900);
}

/* ---------- popular services ---------- */
{
const pk = $$('.pick'), im = $$('#shots img'), knot = $('#knot'), box = $('#picks'); let cur = 0;
const place = () => { const a = box.getBoundingClientRect(), b = pk[cur].getBoundingClientRect(), col = getComputedStyle($('.line')).display === 'none'; knot.style.transform = col ? `translateY(${b.top - pk[0].getBoundingClientRect().top}px)` : `translateX(${b.left - a.left}px)`; };
const go = i => { if (i === cur) return; im.forEach(x => x.classList.remove('was')); im[cur].classList.replace('on', 'was'); pk[cur].classList.remove('on'); pk[cur].querySelector('button').setAttribute('aria-pressed', false); cur = i; im[i].classList.add('on'); pk[i].classList.add('on'); pk[i].querySelector('button').setAttribute('aria-pressed', true); place(); };
pk.forEach((p, i) => p.querySelector('button').onclick = () => go(i));
new ResizeObserver(place).observe(box); place();
}

/* ---------- strings you can pluck ---------- */
{
const li = $$('#harp li'), st = li.map(l => { l.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20H1000"/></svg>'); return { p: l.querySelector('path'), a: 0, x: 500, t: 0 }; });
let raf = 0, last = null;
const run = now => { raf = 0; let live = false; for (const s of st) if (s.a) { const e = s.a * Math.exp(-(now - s.t) / 420); if (Math.abs(e) < .25) { s.a = 0; s.p.setAttribute('d', 'M0 20H1000'); continue; } live = true; const y = e * Math.cos((now - s.t) * .042); s.p.setAttribute('d', `M0 20Q${s.x} ${(20 + 2 * y).toFixed(1)} 1000 20`); } if (live) raf = requestAnimationFrame(run); };
const pluck = (i, x, f) => { if (still) return; st[i].x = clamp(x, 120, 880); st[i].a = f; st[i].t = performance.now(); if (!raf) raf = requestAnimationFrame(run); };
$('#harp').addEventListener('pointermove', e => { const y = e.clientY; if (last !== null) li.forEach((l, i) => { const b = l.getBoundingClientRect().bottom; if ((last - b) * (y - b) < 0) pluck(i, e.clientX / innerWidth * 1000, clamp((y - last) * 1.4, -17, 17) || 8); }); last = y; });
$('#harp').addEventListener('pointerleave', () => last = null);
$('#harp').addEventListener('pointerdown', e => { const l = e.target.closest('li'); if (l) pluck(li.indexOf(l), e.clientX / innerWidth * 1000, 15); });
li.forEach((l, i) => l.addEventListener('focusin', () => pluck(i, 300, 10)));
if (!still) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); li.forEach((_, i) => setTimeout(() => pluck(i, 500, 13), i * 90)); } }, { threshold: .35 }).observe($('#harp'));
}

/* ---------- henna ---------- */
{
const cv = $('#hc'), g = cv.getContext('2d'), N = 12, ink = '#6b1a12'; let R = 0, D = 1, strokes = [], cur = null;
const base = [];                                    // each stroke: {p:[[r,angle]...], w, dot}
const curve = (f, n = 26, w = .011) => ({ p: Array.from({ length: n + 1 }, (_, i) => f(i / n)), w });
const A = Math.PI / N;
const petal = (r0, r1, wide, w) => curve(t => [lerp(r0, r1, Math.sin(Math.PI * t)), (t * 2 - 1) * wide * A * Math.cos((Math.sin(Math.PI * t)) * 1.15)], 36, w);
const dot = (r, a, w) => ({ p: [[r, a]], w, dot: 1 });
base.push(petal(.1, .3, .98, .012), petal(.1, .235, .6, .007), dot(.075, 0, .02), dot(.335, 0, .016), dot(.3, A, .013),
  curve(t => [.375 + .018 * Math.sin(t * Math.PI), (t * 2 - 1) * A], 12, .013), curve(t => [.412, (t * 2 - 1) * A], 10, .005),
  petal(.43, .66, .98, .013), petal(.45, .59, .66, .007), petal(.45, .53, .34, .007), dot(.625, 0, .012), dot(.625, A, .017), dot(.575, A, .011), dot(.535, A, .007), dot(.7, 0, .014),
  curve(t => [.745 + .012 * Math.sin(t * Math.PI), (t * 2 - 1) * A], 12, .014), curve(t => [.78, (t * 2 - 1) * A], 10, .005),
  curve(t => { const a = t * 7.4, r = .062 * (1 - t); return [.862 + Math.sin(a) * r, (Math.cos(a) * r) / .862 - .05]; }, 44, .01), petal(.795, .955, .96, .011), dot(.9, A, .013), dot(.945, A, .008), dot(.982, 0, .009));
const path = (s, to = 1) => {
  const n = Math.max(1, Math.ceil(s.p.length * to));
  for (let k = 0; k < N; k++) {
    const o = k * 2 * A - Math.PI / 2, q = i => [Math.cos(s.p[i][1] + o) * s.p[i][0] * R, Math.sin(s.p[i][1] + o) * s.p[i][0] * R];
    if (s.dot || s.p.length === 1) { const a = q(0); g.beginPath(); g.arc(a[0], a[1], s.w * R, 0, 7); g.fill(); continue; }
    g.beginPath(); g.moveTo(...q(0)); for (let i = 1; i < n - 1; i++) { const a = q(i), b = q(i + 1); g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } if (n > 1) g.lineTo(...q(n - 1));
    g.lineWidth = s.w * R; g.stroke();
  }
};
const draw = (amt = 1) => {
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, R * 2, R * 2); g.translate(R, R);
  g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
  g.fillStyle = g.strokeStyle = ink; g.lineCap = g.lineJoin = 'round';
  if (!strokes.length && !cur) { g.globalAlpha = .3; g.lineWidth = 1.5; for (const r of [.3, .6, .9]) { g.beginPath(); g.arc(0, 0, r * R, 0, 7); g.stroke(); } g.globalAlpha = 1; }
  const n = strokes.length; strokes.forEach((s, i) => { const to = clamp(amt * n * .55 - i * .5 + (amt >= 1 ? 99 : 0), 0, 1); if (to > 0) path(s, to); }); if (cur) path(cur);
  $('#undo').disabled = $('#clear').disabled = !n;
};
const fit = () => { const w = cv.clientWidth; if (!w) return; D = Math.min(devicePixelRatio || 1, 2); R = w / 2; cv.width = cv.height = w * D; draw(); };
const pos = e => { const b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / R - 1, y = (e.clientY - b.top) / R - 1; return [Math.min(.985, Math.hypot(x, y)), Math.atan2(y, x) + Math.PI / 2]; };
let playing = 0, q = 0; const ask = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
const stop = () => { cancelAnimationFrame(playing); playing = 0; };
cv.addEventListener('pointerdown', e => { if (e.button || cur) return; stop(); cv.setPointerCapture(e.pointerId); cur = { p: [pos(e)], w: .013, id: e.pointerId }; ask(); });
cv.addEventListener('pointermove', e => { if (!cur || e.pointerId !== cur.id) return; for (const v of (e.getCoalescedEvents?.() || [e])) { const p = pos(v), l = cur.p[cur.p.length - 1]; if (Math.hypot(p[0] * Math.cos(p[1]) - l[0] * Math.cos(l[1]), p[0] * Math.sin(p[1]) - l[0] * Math.sin(l[1])) > .012) cur.p.push(p); } ask(); });
const end = e => { if (!cur || e.pointerId !== cur.id) return; strokes.push(cur); cur = null; ask(); }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
$('#undo').onclick = () => { stop(); strokes.pop(); draw(); }; $('#clear').onclick = () => { stop(); strokes = []; more = 0; draw(); };
let more = 0; const rings = [[.12, .34], [.38, .62], [.66, .92], [.2, .5], [.5, .8]];
$('#petal').onclick = () => { stop(); const r = rings[more++ % rings.length]; strokes.push(petal(r[0], r[1], .9 - .1 * (more % 3), .012)); draw(); };
strokes = base.slice(); new ResizeObserver(fit).observe(cv); fit();
if (!still) { let t0; const play = now => { t0 ??= now; const a = Math.min(1, (now - t0) / 2200); draw(a); playing = a < 1 ? requestAnimationFrame(play) : 0; }; new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); playing = requestAnimationFrame(play); } }, { threshold: .4 }).observe(cv); }
}

/* ---------- preview-only form ---------- */
$('#form').addEventListener('submit', e => { e.preventDefault(); $('#fs').textContent = 'This is a design preview. Please contact Threading & Spa by Christina at 919-455-3940.'; });
})();
