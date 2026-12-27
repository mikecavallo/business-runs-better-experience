const SHEET={"run":{"cols":5,"n":25,"mouth":[[539,174],[551,189],[560,202],[567,212],[572,215],[574,206],[572,191],[570,180],[571,173],[572,170],[576,172],[580,180],[586,189],[592,204],[597,219],[599,224],[596,213],[587,194],[577,175],[568,162],[561,156],[555,154],[555,157],[555,165],[556,177]]},"pick":{"cols":3,"n":9,"mouth":[[571,382],[571,383],[570,386],[573,387],[577,356],[594,297],[594,211],[584,159],[574,140]]},"wait":{"cols":4,"n":12,"mouth":[0,0,0,0,0,0,0,0,0,0,0,0]}};
(() => {
const $ = s => document.querySelector(s), hero = $('#hero'), cv = $('#scene'), cx = cv.getContext('2d'), hit = $('#ball'), btn = $('#throw');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const CW = 640, CH = 420, FOOT = 14, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const img = {}; let left = 0;
for (const n of ['field', 'grass', 'ball', 'wait', 'run', 'pick']) { const i = img[n] = new Image(); left++; i.onload = () => { left--; draw(); }; i.src = `assets/${n}.webp`; }
let off = 0, W, H, q, s, gy, world, home, cam = 0, R;
function size() {
  W = hero.clientWidth; H = hero.clientHeight; q = Math.min(devicePixelRatio || 1, 2); cv.width = W * q; cv.height = H * q;
  s = Math.min(clamp(W * .43, 316, 720) / CW, H * .46 / 400); gy = H - Math.max(96, H * .13); R = 21 * s;   // scale, ground line, ball size
  const f = Math.max(H / 1012 * (W > 760 ? 1.26 : 1.46), W * 1.18 / 1800); off = W > 760 ? 0 : 396 * f; world = 1800 * f - off;   // phones start further along, where the trees are lower
  home = Math.max(W * .27, 300 * s + 14);   // the whole wagging tail stays on screen
  if (mode === 'wait') setBall(); draw();
}
// dog: x of the body middle, which way it faces, and which painted frame to show
let mode = 'wait', dog = {x: 0, dir: 1, clip: 'wait', f: 0, sq: 1}, ball = {x: 0, y: 0, on: true, r: 0}, t0 = 0, plan = {}, last = 0, tick = 0;
const nose = () => home + 235 * s;
function setBall() { dog.x = home; ball.x = Math.min(nose() + 58 * s, W - 30); ball.y = gy - 6 * s; ball.on = true; ball.r = 0; }
const at = (clip, f, x, dir) => { const m = SHEET[clip].mouth[f]; return [x + dir * (m[0] - CW / 2) * s, gy + (m[1] - (CH - FOOT)) * s]; };
let ghost = null, bits = [];
// turn: the body dips and stretches a little, with a slight smear for a few frames, while the pose changes
function sprite() {
  if (!ghost) { pose(dog, 1, 1, 1); if (mode === 'back') carry(1, 1, dog); return; }
  const k = ghost.k, d = k < .5 ? ghost.a : dog, e = 1 - Math.abs(k - .5) * 2, sx = 1 + .07 * e, sy = 1 - .08 * e, blur = Math.max(0, e - .35) * 30 * s, x = d.x;
  if (blur > 1) for (const [o, a] of [[-1, .22], [1, .22], [-.5, .4], [.5, .4]]) pose({...d, x: x + o * blur}, a, sx, sy);
  pose(d, blur > 1 ? .8 : 1, sx, sy); if (d === dog && dog.clip === 'run') carry(sx, sy, dog); else if (d === ghost.a && d.clip === 'run') carry(sx, sy, d);
}
function pose(dog, al, sx, sy) {
  const c = SHEET[dog.clip], i = img[dog.clip]; if (!i.complete || !i.naturalWidth) return;
  const f = Math.floor(dog.f) % c.n, dir = dog.dir * (dog.clip === 'wait' ? -1 : 1);
  if (al <= 0) return; cx.save(); cx.globalAlpha = al; cx.translate(dog.x - cam, gy); cx.scale(dir * s * sx, s * sy); cx.drawImage(i, f % c.cols * CW, Math.floor(f / c.cols) * CH, CW, CH, -CW / 2, FOOT - CH, CW, CH); cx.restore();
}
function shade(x, y, w, h, a) { cx.save(); cx.translate(x - cam, y); cx.scale(w, h); const g = cx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(20,44,20,${a})`); g.addColorStop(.6, `rgba(20,44,20,${a * .6})`); g.addColorStop(1, 'rgba(20,44,20,0)'); cx.fillStyle = g; cx.fillRect(-1, -1, 2, 2); cx.restore(); }
function tennis() {
  if (!ball.on) return; const up = clamp((gy - ball.y) / (H * .5), 0, 1);
  if (mode !== 'back' && mode !== 'turn') shade(ball.x + 3, gy + 17 * s, R * (1.5 + up), R * .42, .5 * (1 - up * .7));
  // painted ball: 8 brush-painted turns of the seam
  const i = img.ball, f = ((Math.floor(ball.r / (Math.PI / 8)) % 8) + 8) % 8, d = R * 96 / 40; if (!i.naturalWidth) return;
  cx.drawImage(i, f * 96, 0, 96, 96, ball.x - cam - d / 2, ball.y - d / 2, d, d);
}
// the ball carried in the mouth: ball first, then the upper lip and nose painted over its top edge
function carry(sx, sy, dog) {
  const f = Math.floor(dog.f), c = SHEET.run, m = c.mouth[f], d = 21 * 96 / 40, i = img.ball; if (!i.naturalWidth) return;
  cx.save(); cx.translate(dog.x - cam, gy); cx.scale(dog.dir * s * sx, s * sy); cx.translate(-CW / 2, FOOT - CH);
  cx.drawImage(i, 0, 0, 96, 96, m[0] - 1 - d / 2, m[1] + 4 - d / 2, d, d);
  const x0 = m[0] - 60, y0 = Math.max(0, m[1] - 60), w = Math.min(95, CW - x0), h = m[1] - 11 - y0; cx.drawImage(img.run, f % c.cols * CW + x0, Math.floor(f / c.cols) * CH + y0, w, h, x0, y0, w, h);
  cx.restore();
}
function draw() {
  if (!W || !img.field.naturalWidth) return; cx.setTransform(q, 0, 0, q, 0, 0); cx.imageSmoothingQuality = 'high';
  const fw = world + off; cx.drawImage(img.field, -off - cam * .82, 0, fw, fw * 1012 / 1800); if (!img.wait.naturalWidth) return;
  shade(dog.x - 8 * s, gy + 1, 225 * s , 20 * s, .62); shade(dog.x + 20 * s, gy + 3, 130 * s, 12 * s, .4);
  tennis(); sprite();
  for (const b of bits) { cx.save(); cx.translate(b.x - cam, b.y); cx.rotate(b.a); cx.drawImage(img.ball, b.c * 64, 96, 64, 64, -b.l, -b.l, b.l * 2, b.l * 2); cx.restore(); }
  const g = img.grass; if (g.naturalWidth) { const gw = 1600 * s * 1.1, gh = 110 * s * .62; for (let x = -((cam) % gw); x < W; x += gw) cx.drawImage(g, x, gy - gh * .60, gw, gh); }
  hit.style.transform = `translate(${ball.x - cam}px,${ball.y}px)`;
}
function toss(power, y) {
  if (mode !== 'wait' && mode !== 'hold' || left) return;
  const far = world - W * .10 - 120 * s, x = clamp(nose() + lerp(.35, 1, power) * (Math.min(far, W * (W > 760 ? 1.02 : 1.75)) - nose()), nose() + 260 * s, far);
  plan = {x0: ball.x, y0: ball.y, x1: x, h: H * lerp(.26, .5, power)}; btn.disabled = true; hit.hidden = true;
  if (calm) { dog.clip = 'pick'; dog.f = 8; ball.on = false; mode = 'still'; draw(); setTimeout(() => { mode = 'wait'; reset(); }, 1600); return; }
  const stop = x - (SHEET.pick.mouth[2][0] - CW / 2) * s; plan.from = dog.x; plan.to = stop;
  plan.n = clamp(Math.round((stop - dog.x) / (62 * s)), 14, 25); plan.run = plan.n / 19; mode = 'go'; t0 = performance.now(); loop();
}
function kick(x, d) { for (let i = 0; i < 16; i++) bits.push({x: x + (Math.random() - .5) * 110 * s, y: gy, vx: -d * (30 + Math.random() * 130) * s, vy: -(150 + Math.random() * 230) * s, a: Math.random() * 6, l: (9 + Math.random() * 8) * s, c: i % 12, t: 0}); }
function reset() { ghost = null; plan.t = 0; dog = {x: home, dir: 1, clip: 'wait', f: 0, sq: 1}; setBall(); btn.disabled = false; hit.hidden = false; draw(); }
const flight = .95;
function step(now) {
  const t = (now - t0) / 1000;
  if (mode === 'wait') { tick += (now - last) / 1000 * 12; const n = 22, k = Math.floor(tick) % n; dog.f = k < 12 ? k : 22 - k; }
  if (mode === 'go') {
    const p = plan, u = t / flight; ball.r = t * 9;
    if (u < 1) { ball.x = lerp(p.x0, p.x1 - 90 * s, u); ball.y = lerp(p.y0, gy, u) - 4 * p.h * u * (1 - u); }
    else { const v = clamp((t - flight) / .55, 0, 1); ball.x = lerp(p.x1 - 90 * s, p.x1, out(v)); ball.y = gy - Math.abs(Math.sin(v * Math.PI * 2)) * 60 * s * (1 - v); }
    const w = t - Math.max(.28, flight + .3 - p.run); if (w <= 0) { dog.f = Math.floor(t * 12) % 12; }
    else { const k = clamp(w / p.run, 0, 1); dog.clip = 'run'; dog.f = Math.min(Math.floor(k * p.n), 24); dog.x = lerp(p.from, p.to, k < .15 ? k * k / .15 * .5 + k * .5 : k); if (k === 1 && t > flight + .3) { mode = 'pick'; t0 = now; dog.clip = 'pick'; dog.f = 0; ball.x = p.x1; ball.y = gy - 6 * s; } else if (k === 1) { dog.clip = 'pick'; dog.f = 0; } }
  } else if (mode === 'pick') { const f = Math.floor(t * 11); dog.f = Math.min(f, 8); ball.on = f < 2; if (t > .98) { mode = 'turn'; t0 = now; } }
  else if (mode === 'turn') { if (!ghost) { ghost = {a: {...dog}, k: 0}; dog.dir = -1; dog.clip = 'run'; dog.f = 9; kick(dog.x + 90 * s, -1); } ghost.k = clamp(t / .26, 0, 1); if (ghost.k === 1) { ghost = null; mode = 'back'; t0 = now; plan.back = dog.x; } }
  else if (mode === 'back') { const k = clamp(t / (plan.run * 1.08), 0, 1); dog.f = (9 + Math.floor(k * plan.n)) % 25; if (dog.f < 9 && plan.n < 25) dog.f = Math.min(24, 9 + Math.floor(k * plan.n)) ; dog.x = lerp(plan.back, home, k); if (k === 1) { mode = 'home'; t0 = now; } }
  else if (mode === 'home') { const k = clamp(t / .26, 0, 1); if (!plan.t) { plan.t = 1; ghost = {a: {...dog}, k: 0}; dog.dir = 1; dog.clip = 'wait'; dog.f = 4; kick(dog.x - 90 * s, 1); } if (ghost) ghost.k = k; if (k === 1) ghost = null; const u = clamp(t / .5, 0, 1), m = Math.min(nose() + 58 * s, W - 30); if (k > .5) { ball.on = true; ball.x = lerp(nose() - 20 * s, m, u); ball.r = u * 6; ball.y = gy - 6 * s - (1 - u) * (1 - u) * 250 * s * Math.abs(Math.cos(u * 4.7)); } if (u === 1) { mode = 'wait'; reset(); } }
  if (mode === 'turn' || mode === 'back') ball.on = false;   // carried: drawn with the dog
  const dt = Math.min(.05, (now - last) / 1000); for (const b of bits) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 1900 * s * dt; b.a += 4 * dt; } bits = bits.filter(b => b.y < gy + 10 && b.t < .5);
  // the view follows the dog
  const want = dog.clip === 'wait' ? 0 : clamp(Math.min(dog.x + dog.dir * W * (W > 760 ? .12 : .2) - W * .45, dog.x - (dog.dir > 0 ? 310 : 250) * s), 0, world - W); cam = mode === 'wait' || mode === 'hold' ? lerp(cam, 0, .12) : lerp(cam, want * (mode === 'home' ? 0 : 1), .13); if (cam < .3) cam = 0;
}
const out = t => 1 - (1 - t) * (1 - t);
let raf = 0, seen = true; function loop() { if (raf) return; last = performance.now(); raf = requestAnimationFrame(go); }
function go(now) { raf = 0; if (!seen || document.hidden) return; step(now); last = now; draw(); if (!calm) raf = requestAnimationFrame(go); }
new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && !calm) { if (mode !== 'wait' && mode !== 'hold') { mode = 'wait'; reset(); } loop(); } }).observe(hero); document.addEventListener('visibilitychange', () => { if (!document.hidden && !calm) { if (mode !== 'wait') { mode = 'wait'; reset(); } loop(); } });
let g = null;
hit.addEventListener('pointerdown', e => { if (mode !== 'wait') return; mode = 'hold'; g = [[e.clientX, e.clientY, performance.now()]]; hit.setPointerCapture(e.pointerId); });
hit.addEventListener('pointermove', e => { if (!g) return; const b = hero.getBoundingClientRect(); ball.x = clamp(e.clientX - b.left, R, W - R); ball.y = clamp(e.clientY - b.top, 40, gy + 6 * s); g.push([e.clientX, e.clientY, performance.now()]); if (g.length > 6) g.shift(); draw(); });
const let_go = () => { if (!g) return; const a = g[0], b = g[g.length - 1], v = Math.hypot(b[0] - a[0], b[1] - a[1]) / Math.max(16, performance.now() - a[2]); g = null; skip = performance.now(); toss(clamp(v / 1.6 + .25, .25, 1)); };
let skip = 0; hit.addEventListener('pointerup', let_go); hit.addEventListener('pointercancel', let_go);
hit.addEventListener('click', () => { if (performance.now() - skip > 400) toss(.7); }); btn.addEventListener('click', () => toss(.75));
new ResizeObserver(size).observe(hero);
window.__dog = {get: () => ({mode, dog: {...dog}, ball: {...ball}, cam}), seek(m, t) { mode = m; t0 = performance.now() - t * 1000; }};
})();
// the painted ball rolls along the grass as the page scrolls
(() => {
  const strip = document.querySelector('.roll'), ball = strip.firstElementChild; if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  let on = false, q = 0;
  const go = () => { q = 0; const b = strip.getBoundingClientRect(), k = 1 - (b.top + b.height) / (innerHeight + b.height), x = k * (b.width + 160) - 80, d = ball.offsetWidth * .83; ball.style.transform = `translateX(${x}px)`; ball.style.backgroundPositionX = `${-(((Math.floor(x / (d * Math.PI) * 16) % 8) + 8) % 8) * ball.offsetWidth}px`; };
  new IntersectionObserver(e => { on = e[0].isIntersecting; if (on) go(); }).observe(strip); addEventListener('scroll', () => { if (on && !q) q = requestAnimationFrame(go); }, {passive: true});
})();
// gallery: drag, arrow buttons, or plain scrolling
(() => {
  const g = document.querySelector('.reel'), b = document.querySelectorAll('.arrows button'); let d = null;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, end = () => { b[0].disabled = g.scrollLeft < 4; b[1].disabled = g.scrollLeft > g.scrollWidth - g.clientWidth - 4; };
  b.forEach((x, i) => x.addEventListener('click', () => g.scrollBy({left: (i ? 1 : -1) * g.clientWidth * .7, behavior: calm ? 'auto' : 'smooth'})));
  g.addEventListener('scroll', end, {passive: true}); new ResizeObserver(end).observe(g); end();
  g.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) { d = [e.clientX, g.scrollLeft]; g.setPointerCapture(e.pointerId); g.classList.add('held'); } });
  g.addEventListener('pointermove', e => { if (d) g.scrollLeft = d[1] - (e.clientX - d[0]); });
  for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { d = null; g.classList.remove('held'); });
})();
// preview only: menu links stay on the page and the form sends nothing
(() => {
  const say = document.querySelector('.toast'); let t;
  document.addEventListener('click', e => { const a = e.target.closest('a'), m = document.querySelector('.menu'); if (a && a.dataset.x !== undefined) { e.preventDefault(); say.textContent = `“${a.dataset.x || a.textContent.trim()}” isn’t part of this design preview.`; say.classList.add('on'); clearTimeout(t); t = setTimeout(() => say.classList.remove('on'), 3200); }
    for (const x of document.querySelectorAll('nav details[open]')) if (!x.contains(e.target) || a) x.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') for (const x of document.querySelectorAll('nav details[open]')) { x.open = false; x.firstElementChild.focus(); } });
  document.querySelector('form').addEventListener('submit', e => { e.preventDefault(); document.querySelector('.sent').textContent = 'This is a design preview. Please contact Creekwood Acres at 704-226-2543.'; });
})();
