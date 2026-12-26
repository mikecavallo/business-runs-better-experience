(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

document.addEventListener('click', e => { if (e.target.closest('[data-x]')) e.preventDefault(); });
const nav = $('#nav'), mb = $('#mbtn');
const menu = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; };
mb.addEventListener('click', () => menu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a:not([data-x])')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mb.focus(); } });
$('#form').addEventListener('submit', e => { e.preventDefault(); $('#fs').textContent = 'This is a design preview. Please contact Ransomshire Shepherds at 919-757-2975.'; });

/* ---------- the dogs, from first weeks to adult ---------- */
// w,h = cutout size; a,b = its eyes; t = height as a share of the pen; sink = how far the cut edge hides behind the ledge
const P = [
  { w: 464, h: 436, a: [150, 112], b: [222, 114], t: 0.53, sink: 0 },
  { w: 362, h: 483, a: [131, 124], b: [210, 122], t: 0.63, sink: 0 },
  { w: 401, h: 393, a: [124, 114], b: [218, 117], t: 0.64, sink: 12 },
  { w: 311, h: 412, a: [91, 159], b: [181, 161], t: 0.69, sink: 12 },
  { w: 384, h: 484, a: [151, 213], b: [248, 223], t: 0.81, sink: 12 },
  { w: 255, h: 430, a: [72, 202], b: [159, 206], t: 0.84, sink: 12 },
  { w: 334, h: 676, a: [103, 281], b: [231, 284], t: 0.985, sink: 12 }];
const ALT = ['A black puppy a few weeks old', 'A puppy carrying a green rope', 'A young shepherd whose ears fold out to the sides', 'A young shepherd with one ear up', 'A young shepherd whose fluffy ears stand up', 'A young shepherd with tall, straight ears', 'A grown shepherd in a bandana'];
const LAST = 6, pen = $('#pen');
const pics = P.map((p, i) => { const im = new Image(p.w, p.h); im.alt = ''; im.draggable = false; im.src = `assets/d${i}.webp`; pen.append(im); return im; });
const names = ['First Weeks', '6-8 Weeks', 'Adolescents', 'Adult'], group = v => v < .5 ? 0 : v < 1.5 ? 1 : v < 5.5 ? 2 : 3;
const age = $('#age'), stage = $('#stage'), lead = $('#lead'), lp = lead.querySelectorAll('path'), cue = $('#cue'), stops = $$('#stops button');
let v = 0, goal = 0, tilt = 0, tv = 0, sway = 0, sv = 0, gNow = -1, iNow = -1, run = 0, raf = 0, seen = false, playing = 0, nudge = 0;
let G = [], W = 0, H = 0, off = [0, 0], tall = 0;
function measure() { // where each dog's eyes land when it stands on the ledge
  W = pen.clientWidth; H = pen.clientHeight; const L = lead.getBoundingClientRect(), b = pen.getBoundingClientRect(); off = [b.left - L.left, b.top - L.top];
  G = P.map(p => { const t = W < 500 ? p.t + (.985 - p.t) * .2 : p.t, s = Math.min(t * H / p.h, W * 1.04 / p.w), dx = p.b[0] - p.a[0], dy = p.b[1] - p.a[1]; return { s, d: Math.hypot(dx, dy) * s, x: W / 2 + ((p.a[0] + p.b[0]) / 2 - p.w / 2) * s, y: H + p.sink * H / 800 - (p.h - (p.a[1] + p.b[1]) / 2) * s, h: p.h * s }; });
}
function place() {
  const g = group(v), n = Math.round(v), k = Math.min(LAST - 1, Math.floor(v)), f = v - k, t = smooth(.1, .9, f), A = G[k], B = G[k + 1], mx = (a, b) => a + (b - a) * t;
  if (g !== gNow) { gNow = g; stage.textContent = names[g]; age.setAttribute('aria-valuetext', names[g]); stops.forEach((b, i) => b.setAttribute('aria-pressed', i === g)); }
  if (n !== iNow) { iNow = n; pen.setAttribute('aria-label', ALT[n]); }
  const ex = mx(A.x, B.x), ey = mx(A.y, B.y), ed = mx(A.d, B.d), r = tilt * Math.PI / 180, cs = Math.cos(r), sn = Math.sin(r), px = W / 2, py = H; tall = mx(A.h, B.h);
  pics.forEach((im, i) => {
    const o = i === k ? 1 - smooth(.5, .82, f) : i === k + 1 ? smooth(.2, .55, f) : 0;
    im.style.visibility = o ? 'visible' : 'hidden'; if (!o) return; im.style.opacity = o.toFixed(3); im.style.zIndex = i;
    const p = P[i], s = ed / (G[i].d / G[i].s), x = ex - (p.a[0] + p.b[0]) / 2 * s - px, y = ey - (p.a[1] + p.b[1]) / 2 * s - py;
    im.style.transform = `matrix(${(s * cs).toFixed(4)},${(s * sn).toFixed(4)},${(-s * sn).toFixed(4)},${(s * cs).toFixed(4)},${(px + x * cs - y * sn).toFixed(2)},${(py + x * sn + y * cs).toFixed(2)})`;
  });
  const r2 = off[0] + W / 2 - tall * .05, y1 = off[1] + H - tall * .34, a = age.offsetWidth, L0 = age.offsetLeft + ageX, x2 = L0 + 30 + (a - 60) * v / LAST, y2 = ageY + 8;
  const d = Math.abs(x2 - r2), sag = Math.max(20, 120 - d * .08);
  const q = `M${r2.toFixed(1)} ${y1.toFixed(1)}C${(r2 + (x2 - r2) * .35 + sway).toFixed(1)} ${(y1 + sag).toFixed(1)} ${(x2 + (r2 - x2) * .25 + sway * 1.3).toFixed(1)} ${(y2 - sag * .5).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  lp[0].setAttribute('d', q); lp[1].setAttribute('d', q);
}
let ageX = 0, ageY = 0;
const size = () => { const L = lead.getBoundingClientRect(), a = age.getBoundingClientRect(); ageX = a.left - L.left - age.offsetLeft; ageY = a.top - L.top; measure(); place(); };
function tick(t) {
  raf = 0; const dt = Math.min(2, (t - (run || t)) / 16.7) || 1; run = t; const v0 = v;
  if (playing) { // rest a moment on every dog
    const u = clamp((t - playing) / 1150, 0, LAST), k = Math.floor(u); goal = Math.min(LAST, k + smooth(.35, 1, u - k)); age.value = goal; if (u >= LAST) { playing = 0; label(); }
  }
  v += (goal - v) * (1 - Math.pow(.76, dt)); if (Math.abs(goal - v) < .002) v = goal;
  const vel = (v - v0) / dt;
  tv = (tv + (clamp(vel * 40, -4, 4) + nudge - tilt) * .06 * dt) * Math.pow(.87, dt); tilt += tv * dt;
  sv = (sv + (-vel * 420 - sway) * .07 * dt) * Math.pow(.9, dt); sway += sv * dt;
  const still = v === goal && !playing && Math.abs(tv) + Math.abs(tilt - nudge) < .02 && Math.abs(sv) + Math.abs(sway) < .06;
  if (still) { tilt = nudge; sway = 0; }
  place();
  if (!still && seen) raf = requestAnimationFrame(tick); else run = 0;
}
const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
const label = () => $('#auto').textContent = goal > LAST - .5 ? 'Back to the puppies' : 'Watch them grow up';
const go = n => { goal = clamp(n, 0, LAST); age.value = goal; if (calm) v = goal = Math.round(goal); cue.classList.add('off'); playing = 0; label(); seen = true; wake(); };
const settle = () => go(Math.round(goal)); // always finish on one whole dog
age.addEventListener('input', () => go(+age.value));
age.addEventListener('change', settle);
age.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (k) { e.preventDefault(); go(Math.round(goal) + k); } });
stops.forEach(b => b.addEventListener('click', () => go(+b.dataset.v)));
$('#auto').addEventListener('click', () => {
  if (goal > LAST - .5) return go(0);
  if (calm) return go(LAST);
  cue.classList.add('off'); seen = true; goal = 0; playing = performance.now(); wake();
});
// the dog itself can be pulled too
let fd = null;
pen.addEventListener('pointerdown', e => { fd = [e.clientX, goal]; pen.setPointerCapture(e.pointerId); });
pen.addEventListener('pointermove', e => { if (fd && Math.abs(e.clientX - fd[0]) > 4) go(fd[1] + (e.clientX - fd[0]) / Math.min(W, 620) * 5); });
for (const n of ['pointerup', 'pointercancel']) pen.addEventListener(n, () => { if (fd) { fd = null; if (!playing) settle(); } });
pen.addEventListener('pointerenter', e => { if (!calm && e.pointerType === 'mouse') { nudge = 1.6; wake(); } }); pen.addEventListener('pointerleave', () => { nudge = 0; wake(); });
new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) wake(); }).observe($('#grow'));
new ResizeObserver(size).observe($('#grow')); size();

/* ---------- tags on a chain ---------- */
const box = $('#tags'), cp = $$('#chain path'), T = $$('.tag').map((el, i) => ({ el, a: 0, w: 0, x: 0, y: 0, k: .010 + i * .0012 }));
let tr = 0, tl = 0, tseen = false, lim = 60;
function hang() {
  const W = box.clientWidth, rows = W < 761 ? 2 : 1; lim = rows === 1 ? 60 : 24; const per = 4 / rows, sag = rows === 1 ? 96 : 52;
  cp.forEach((p, r) => { p.setAttribute('d', r < rows ? `M-20 ${20 + r * 250}Q${W / 2} ${20 + r * 250 + sag * 2} ${W + 20} ${20 + r * 250}` : ''); });
  const pad = W > 1440 ? (W - 1440) / 2 : 0;
  T.forEach((t, i) => { const r = i / per | 0, u = ((i % per) + .5) / per; t.x = pad + (W - 2 * pad) * (rows === 1 ? .1 + u * .8 : .02 + u * .96); const q = (t.x + 20) / (W + 40); t.y = 20 + r * 250 + 4 * sag * q * (1 - q); draw(t); });
}
const draw = t => t.el.style.transform = `translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px) rotate(${t.a.toFixed(2)}deg)`;
function swing(now) {
  tr = 0; const dt = Math.min(2, (now - (tl || now)) / 16.7) || 1; tl = now; let on = false;
  for (const t of T) { t.w = (t.w - t.a * t.k * dt) * Math.pow(.985, dt); t.a = clamp(t.a + t.w * dt, -lim, lim); if (Math.abs(t.a) + Math.abs(t.w) * 10 > .12) on = true; else t.a = t.w = 0; draw(t); }
  if (on && tseen) tr = requestAnimationFrame(swing); else tl = 0;
}
const stir = () => { if (!tr) tr = requestAnimationFrame(swing); };
const kick = (t, w) => { t.w = clamp(t.w + w, -4.5, 4.5); if (!calm) stir(); };
let px = null;
box.addEventListener('pointermove', e => { const b = box.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, dx = px === null ? 0 : x - px; px = x; const D = T[0].el.offsetWidth; for (const t of T) if (Math.hypot(x - t.x, y - t.y - D / 2) < D * .62) kick(t, -clamp(dx, -26, 26) * .05); });
box.addEventListener('pointerleave', () => px = null);
T.forEach((t, i) => t.el.addEventListener('pointerdown', e => { const b = t.el.getBoundingClientRect(); kick(t, e.clientX < b.left + b.width / 2 ? -2.6 : 2.6); if (T[i + 1]) kick(T[i + 1], .7); if (T[i - 1]) kick(T[i - 1], -.7); }));
let first = true;
new IntersectionObserver(es => { tseen = es[0].isIntersecting; if (tseen && first && !calm) { first = false; T.forEach((t, i) => setTimeout(() => kick(t, i % 2 ? -1.5 : 1.7), i * 90)); } if (tseen) stir(); }, { threshold: .35 }).observe(box);
new ResizeObserver(hang).observe(box); hang();

/* ---------- toss a photo ---------- */
const deck = $('#deck'); let D = [...deck.children], busy = false; const lean = [0, -4, 5, -7, 8];
function stack() { D.forEach((im, i) => { im.style.zIndex = D.length - i; im.style.transform = `rotate(${i < 5 ? lean[i] : 0}deg)`; im.style.opacity = i < 4 ? 1 : 0; im.style.pointerEvents = i ? 'none' : 'auto'; im.toggleAttribute('aria-hidden', !!i); if (i) im.setAttribute('aria-hidden', 'true'); if (i < 5) im.loading = 'eager'; }); }
function toss(dx, dy) {
  if (busy) return; busy = true; const im = D[0]; im.classList.remove('drag');
  const L = Math.hypot(dx, dy) || 1, far = deck.clientWidth * 1.25;
  im.style.transform = `translate(${dx / L * far}px,${dy / L * far}px) rotate(${dx > 0 ? 24 : -24}deg)`; im.style.opacity = 0;
  D.push(D.shift()); const rest = D.slice(0, -1); rest.forEach((x, i) => { x.style.zIndex = D.length - i; x.style.transform = `rotate(${i < 5 ? lean[i] : 0}deg)`; x.style.opacity = i < 4 ? 1 : 0; }); im.style.zIndex = 99;
  setTimeout(() => { im.style.transition = 'none'; stack(); im.offsetWidth; im.style.transition = ''; busy = false; }, calm ? 20 : 340);
}
let dr = null;
deck.addEventListener('pointerdown', e => { if (busy || e.target !== D[0]) return; dr = { x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, dy: 0 }; D[0].setPointerCapture(e.pointerId); D[0].classList.add('drag'); });
deck.addEventListener('pointermove', e => { if (!dr) return; dr.dx = e.clientX - dr.x; dr.dy = e.clientY - dr.y; D[0].style.transform = `translate(${dr.dx}px,${dr.dy}px) rotate(${dr.dx * .05}deg)`; });
const drop = e => { if (!dr) return; const d = dr, L = Math.hypot(d.dx, d.dy), sp = L / Math.max(1, e.timeStamp - d.t); dr = null; D[0].classList.remove('drag'); if (e.type === 'pointerup' && (L > 90 || (sp > .35 && L > 18))) toss(d.dx, d.dy); else stack(); };
deck.addEventListener('pointerup', drop); deck.addEventListener('pointercancel', drop);
let sd = 1; $('#next').addEventListener('click', () => { toss(sd, -.35); sd = -sd; });
stack();
})();
