(() => {
const $ = (s, r = document) => r.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* menu, inactive links, preview form */
const burger = $('.burger'), nav = $('#menu');
const menu = o => { nav.classList.toggle('on', o); burger.setAttribute('aria-expanded', o); };
burger.onclick = () => menu(!nav.classList.contains('on'));
nav.addEventListener('click', e => { if (e.target.closest('a[href]')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('on') && !document.querySelector('.has.open')) { menu(false); burger.focus(); } });
$('#form').addEventListener('submit', e => { e.preventDefault(); $('#said').textContent = 'This is a design preview. Please contact Woof Pack Pet Services at (828) 773-4811.'; });

/* ---------- follow the treat ----------
   Poses: S looks at you, L left, U up, R right, D lying down. Each edge is a short film between two poses,
   so the puppy only ever moves through real in-between pictures. */
const EDGE = /*EDGES*/{ sl: 14, su: 14, sr: 14, lu: 20, ur: 20, ld: 28 }/*END*/, EAT = /*EAT*/28/*END*/, BL = 9;
const hero = $('#hero'), dog = $('#dog'), cv = $('#pup'), cx = cv.getContext('2d'), treat = $('#treat'), say = $('#say');
const pics = {}, load = (e, i) => { const k = e + i; if (!pics[k]) { const m = pics[k] = new Image(); m.decoding = 'async'; m.onload = () => { m.ok = 1; draw(); }; m.src = `assets/p/${e}${String(i).padStart(2, '0')}.webp`; } return pics[k]; };
load('sl', 0);
const rest = () => { for (const e in EDGE) for (const i of [0, EDGE[e] - 1]) load(e, i); for (const st of [4, 2, 1]) for (const e in EDGE) for (let i = 0; i < EDGE[e]; i += st) load(e, i); for (let i = 0; i < EAT; i++) load('eat', i); for (let i = 0; i < BL; i++) load('bl', i); };
addEventListener('load', () => setTimeout(rest, 60));

const ends = { sl: 'SL', su: 'SU', sr: 'SR', lu: 'LU', ur: 'UR', ld: 'LD' };
/* place on the graph: edge + position along it */
let at = { e: 'sl', k: 0 }, want = { e: 'sl', k: 0 }, eating = -1, blink = -1, last = '';
const dist = {}; for (const a of 'SLURD') { dist[a] = {}; for (const b of 'SLURD') dist[a][b] = a === b ? [0, null] : [1e9, null]; }
for (const e in ends) { const [a, b] = ends[e], n = EDGE[e] - 1; dist[a][b] = [n, e]; dist[b][a] = [n, e]; }
for (const m of 'SLURD') for (const a of 'SLURD') for (const b of 'SLURD') { const d = dist[a][m][0] + dist[m][b][0]; if (d < dist[a][b][0]) dist[a][b] = [d, dist[a][m][1]]; }
function plan() { /* signed distance to walk on this edge now, and the whole distance left */
  if (at.e === want.e) return [want.k - at.k, Math.abs(want.k - at.k)];
  const [a, b] = ends[at.e], n = EDGE[at.e] - 1, [c, d] = ends[want.e], m = EDGE[want.e] - 1;
  const out = x => Math.min(dist[x][c][0] + want.k, dist[x][d][0] + m - want.k), da = at.k + out(a), db = n - at.k + out(b);
  const back = Math.abs(da - db) < 1e-6 ? at.k > n / 2 : da < db; /* on a tie, take the way that moves */
  return back ? [-at.k, da] : [n - at.k, db];
}
function hop() { /* standing on a pose: take the next edge towards the goal */
  const n = EDGE[at.e] - 1, p = at.k <= 0 ? ends[at.e][0] : at.k >= n ? ends[at.e][1] : ''; if (!p || at.e === want.e) return;
  const [c, d] = ends[want.e], m = EDGE[want.e] - 1, vc = dist[p][c][0] + want.k, vd = dist[p][d][0] + m - want.k, g = vc <= vd ? c : d;
  const e = p === g ? want.e : dist[p][g][1]; at = { e, k: ends[e][0] === p ? 0 : EDGE[e] - 1 };
}
const pose = p => { for (const e in ends) { const i = ends[e].indexOf(p); if (i >= 0) return { e, k: i ? EDGE[e] - 1 : 0 }; } };
/* D 0, L 1, U 2, R 3 */
const chain = t => t < 1 ? { e: 'ld', k: (1 - t) * (EDGE.ld - 1) } : t < 2 ? { e: 'lu', k: (t - 1) * (EDGE.lu - 1) } : { e: 'ur', k: (t - 2) * (EDGE.ur - 1) };

let W = 0, H = 0, box = { x: 0, y: 0, w: 1, h: 1 }, T = { x: 0, y: 0, a: 0 }, home = { x: 0, y: 0 }, held = false, fly = null, moved = false, raf = 0, idle = 0;
const HEAD = [.602, .27], NOSE = [.624, .445];
const P = (fx, fy) => ({ x: box.x + box.w * fx, y: box.y + box.h * fy });
function size() {
  const h = hero.getBoundingClientRect(), d = dog.getBoundingClientRect(); W = h.width; H = h.height; box = { x: d.left - h.left, y: d.top - h.top, w: d.width, h: d.height };
  const tw = treat.offsetWidth / 2; home = P(.2, .52); home.x = clamp(home.x, tw + 6, W - tw - 6);
  if (!moved) Object.assign(T, home); put();
}
const put = () => { treat.style.transform = `translate(${T.x - treat.offsetWidth / 2}px,${T.y - treat.offsetHeight / 2}px) rotate(${T.a}deg) scale(${T.s || 1})`; };
function look() { /* which way the treat pulls the puppy */
  const fx = (T.x - box.x) / box.w, fy = (T.y - box.y) / box.h, dx = (fx - HEAD[0]) * 1.083, dy = fy - HEAD[1];
  if (Math.hypot(dx - .02, dy - .1) < .13) return pose('S');
  if (dy > .1 && fx < .68) { const f = clamp((fy - .44) / .34, 0, 1); return chain(1 - f); }
  if (dy > .1) return chain(3);
  let a = Math.atan2(-dy, dx) * 180 / Math.PI; if (a < -90) a += 360; /* 0 right, 90 up, 180 left */
  return chain(clamp(3 - (a - 12) / 78, 1, 3));
}
function draw() {
  const src = blink >= 0 ? ['bl', Math.min(BL - 1, Math.floor(blink))] : eating >= 0 ? ['eat', Math.min(EAT - 1, Math.floor(eating))] : [at.e, Math.round(at.k)];
  let m = load(...src); if (!m.ok) { /* nearest ready picture on the same film */
    for (let j = 1; j < 40 && !m.ok; j++) for (const s of [-j, j]) { const q = pics[src[0] + (src[1] + s)]; if (q && q.ok) { m = q; break; } } if (!m.ok) return; }
  if (m.src === last) return; last = m.src; cx.clearRect(0, 0, 832, 768); cx.drawImage(m, 0, 0, 832, 768);
}
let t0 = 0;
function tick(now) {
  const dt = Math.min(50, now - (t0 || now)) / 16.67; t0 = now; let busy = held;
  if (fly) { fly.t += dt * 16.67 / fly.d; const u = Math.min(1, fly.t), s = fly.ease ? u * u * (3 - 2 * u) : u, q = fly.path;
    T.x = (1 - s) ** 2 * q[0].x + 2 * (1 - s) * s * q[1].x + s * s * q[2].x; T.y = (1 - s) ** 2 * q[0].y + 2 * (1 - s) * s * q[1].y + s * s * q[2].y; T.a = fly.spin * s; T.s = 1 - (fly.shrink || 0) * Math.max(0, s - .5) * 2; put(); busy = true;
    if (u >= 1) { const f = fly.then; fly = null; f && f(); } }
  if (eating >= 0) { eating += dt * (eating < OPEN + 1 ? .22 : .32); busy = true; if (eating >= EAT - 1) { eating = -1; fly = null; at = pose('S'); back(); } }
  else { want = goal || look(); let step = 0, left = 0; [, left] = plan(); if (left > .01) blink = -1; else if (blink >= 0) { blink += dt * .42; busy = true; if (blink >= BL) blink = -1; } step = still ? 1e9 : Math.min(left, clamp(left * .16, .45, 1.7) * dt);
    for (let g = 0; g < 8 && step > 1e-4; g++) { const [d] = plan(), s = Math.min(Math.abs(d), step); at.k += Math.sign(d) * s; step -= s; if (Math.abs(d) - s < 1e-6) { at.k = Math.round(at.k * 1e4) / 1e4; hop(); } }
    if (plan()[1] > .01) busy = true; else if (arrive) { const f = arrive; arrive = null; f(); busy = true; } }
  draw(); if (busy || fly) raf = requestAnimationFrame(tick); else { raf = 0; t0 = 0; }
}
const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
let goal = null, arrive = null;
const tell = s => { say.textContent = s; };
const glide = (to, d, then, via) => { const a = { x: T.x, y: T.y }; fly = { path: [a, via || { x: (a.x + to.x) / 2, y: (a.y + to.y) / 2 }, to], d: still ? 1 : d, t: 0, spin: 0, ease: 1, then }; wake(); };
function back() { treat.classList.remove('gone'); Object.assign(T, home); moved = false; T.a = 0; T.s = 1; goal = pose('S'); put(); tell('The puppy ate the treat and is sitting.'); wake(); }
/* the treat comes up from below, into the open mouth, and is gone as the mouth closes */
const MOUTH = [.642, .5], OPEN = 7;
function give() {
  if (eating >= 0) return; goal = pose('S'); fly = null; treat.classList.remove('held');
  arrive = () => {
    if (still) { treat.classList.add('gone'); setTimeout(back, 500); return; }
    const a = { x: T.x, y: T.y }, n = P(...MOUTH), high = a.y > n.y + box.h * .1 ? P(.62, .95) : a.x < n.x - 4 ? P(.02, 1) : P(1.25, .95);
    eating = 0; fly = { path: [a, high, n], d: 560, t: 0, spin: 90, shrink: .45, ease: 1, then: () => treat.classList.add('gone') };
  };
  wake();
}
/* where the treat may rest: on screen, and never on top of a button */
const inside = q => {
  const w = treat.offsetWidth / 2 + 6, t = treat.offsetHeight / 2 + 6, h = hero.getBoundingClientRect();
  let x = clamp(q.x, w, W - w), y = clamp(q.y, 24, H - 30);
  for (const b of hero.querySelectorAll('.main, .cues button')) {
    const r = b.getBoundingClientRect(), l = r.left - h.left - w, R = r.right - h.left + w, u = r.top - h.top - t, d = r.bottom - h.top + t;
    if (!r.width || x <= l || x >= R || y <= u || y >= d) continue;
    const ways = [[R - x, R, y], [x - l, l, y], [d - y, x, d], [y - u, x, u]].filter(m => m[1] >= w && m[1] <= W - w && m[2] >= 24 && m[2] <= H - 20).sort((m, n) => m[0] - n[0]);
    if (ways.length) [, x, y] = ways[0];
  }
  return { x, y };
};
const cue = {
  sit() { T.a = 0; T.s = 1; if (eating >= 0) return; arrive = null; goal = null; moved = true; const n = P(...NOSE); glide(inside(P(.61, .045)), 620, () => { tell('The puppy looks up and sits.'); }, { x: n.x - box.w * .5, y: n.y - box.h * .25 }); },
  down() { T.a = 0; T.s = 1; if (eating >= 0) return; arrive = null; goal = null; moved = true; glide(inside(P(.09, .775)), 760, () => tell('The puppy lies down.'), P(.06, .42)); },
  treat: give
};
document.querySelectorAll('[data-cue]').forEach(b => b.onclick = () => { moved = true; cue[b.dataset.cue](); });

/* drag the treat, or point anywhere in the scene */
const local = e => { const h = hero.getBoundingClientRect(); return { x: clamp(e.clientX - h.left, 20, W - 20), y: clamp(e.clientY - h.top, 14, H - 20) }; };
let from = null;
treat.addEventListener('pointerdown', e => { if (eating >= 0 || e.button) return; treat.setPointerCapture(e.pointerId); const p = local(e); from = { dx: T.x - p.x, dy: T.y - p.y, x: p.x, y: p.y, far: 0 }; held = true; fly = null; arrive = null; goal = null; moved = true; treat.classList.add('held'); wake(); });
treat.addEventListener('pointermove', e => { if (!held) return; const p = local(e); from.far = Math.max(from.far, Math.hypot(p.x - from.x, p.y - from.y)); T.x = clamp(p.x + from.dx, treat.offsetWidth / 2 + 6, W - treat.offsetWidth / 2 - 6); T.y = clamp(p.y + from.dy, 14, H - 20); put(); });
const drop = e => { if (!held) return; held = false; treat.classList.remove('held'); if (e.type === 'pointerup') { quiet = 1; setTimeout(() => quiet = 0, 60); give(); } else glide(inside(T), 200); };
let quiet = 0; treat.addEventListener('pointerup', drop); treat.addEventListener('pointercancel', drop);
treat.addEventListener('click', () => { if (!quiet) give(); });
treat.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d || eating >= 0) return; e.preventDefault(); goal = null; arrive = null; fly = null; moved = true; const s = box.w * .06; T.x = clamp(T.x + d[0] * s, treat.offsetWidth / 2 + 6, W - treat.offsetWidth / 2 - 6); T.y = clamp(T.y + d[1] * s, 20, H - 30); { const q = inside(T); T.x = q.x; T.y = q.y; } put(); wake(); });
dog.addEventListener('click', e => { if (eating >= 0) return; goal = null; arrive = null; moved = true; glide(inside(local(e)), 420); });
if (!still) setInterval(() => { if (raf || held || eating >= 0 || document.hidden || scrollY > H || plan()[1] > .01 || !pics.bl8 || !pics.bl8.ok) return; const p = at.e[0] === 's' && at.k < .01; if (p) { blink = 0; wake(); } }, 3600);
goal = pose('S'); addEventListener('resize', size); size(); document.fonts && document.fonts.ready.then(size); addEventListener('load', size);
new ResizeObserver(size).observe(hero);

/* ---------- two driveways ---------- */
const map = $('#map'), m = map.getContext('2d'), roads = [[[90, 655], [250, 600], [285, 430], [255, 250]], [[90, 655], [560, 640], [790, 520], [745, 300]]];
const bez = (p, t) => { const u = 1 - t, a = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return [0, 1].map(i => a.reduce((s, k, j) => s + k * p[j][i], 0)); };
const R = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(7), stones = Array.from({ length: 900 }, () => [R(), R() * 2 - 1, 1.5 + R() * 3.4, R()]);
let way = 0, walk = still ? 1 : 0, mr = 0, mt = 0;
function road(p, w, c) { m.strokeStyle = c; m.lineWidth = w; m.lineCap = 'round'; m.beginPath(); m.moveTo(...p[0]); m.bezierCurveTo(...p[1], ...p[2], ...p[3]); m.stroke(); }
function paw(x, y, a, s) { m.save(); m.translate(x, y); m.rotate(a); m.scale(s, s); m.beginPath(); m.ellipse(0, 5, 9, 7.5, 0, 0, 7); for (const [i, j] of [[-10, -5], [-4, -11], [4, -11], [10, -5]]) { m.moveTo(i + 3.6, j); m.ellipse(i, j, 3.6, 4.8, 0, 0, 7); } m.fill(); m.restore(); }
function house(x, y, w, h, on, label) { m.fillStyle = on ? '#1b1f18' : '#fff'; m.strokeStyle = '#1b1f18'; m.lineWidth = 5; m.lineJoin = 'round'; m.beginPath(); m.moveTo(x - w / 2, y); m.lineTo(x - w / 2, y - h); m.lineTo(x, y - h - 62); m.lineTo(x + w / 2, y - h); m.lineTo(x + w / 2, y); m.closePath(); m.fill(); m.stroke(); m.fillStyle = on ? '#a5e04a' : '#1b1f18'; m.fillRect(x - 22, y - 62, 44, 62); m.font = '800 34px Gabarito, sans-serif'; m.textAlign = 'center'; m.fillText(label, x, y - h + 12); }
function scene() {
  m.fillStyle = '#d9f3ae'; m.fillRect(0, 0, 1000, 760); m.fillStyle = '#c3e98a'; m.beginPath(); m.moveTo(0, 250); m.bezierCurveTo(200, 120, 380, 215, 520, 165); m.bezierCurveTo(700, 100, 860, 190, 1000, 120); m.lineTo(1000, 0); m.lineTo(0, 0); m.fill();
  road(roads[0].map((q, i) => i ? q : [200, 680]), 64, '#5a6155');
  const g = roads[1].map((q, i) => i ? q : [600, 690]); road(g, 64, '#e6dcc4');
  for (const [t, o, r, c] of stones) { const [x, y] = bez(g, t), [x2, y2] = bez(g, Math.min(1, t + .01)), a = Math.atan2(y2 - y, x2 - x); if (y > 645) continue; m.fillStyle = c < .4 ? '#a89d85' : c < .7 ? '#c9bda1' : '#fffaf0'; m.beginPath(); m.arc(x - Math.sin(a) * o * 29, y + Math.cos(a) * o * 29, r, 0, 7); m.fill(); }
  road([[-60, 700], [300, 700], [700, 725], [1060, 700]], 92, '#5a6155');
  m.setLineDash([26, 24]); m.lineCap = 'butt'; m.strokeStyle = '#ffffffb0'; m.lineWidth = 5; m.beginPath(); m.moveTo(-10, 700); m.bezierCurveTo(300, 700, 700, 725, 1010, 700); m.stroke(); m.setLineDash([]);
  house(255, 262, 240, 118, way === 0, 'Boarding'); house(745, 312, 220, 118, way === 1, 'Training');
  m.fillStyle = '#1b1f18'; m.font = '700 27px Assistant, sans-serif'; m.textAlign = 'left'; m.fillText('paved', 335, 470); m.textAlign = 'right'; m.fillText('gravel', 690, 470);
  const p = way ? g : roads[0].map((q, i) => i ? q : [200, 680]), n = 13;
  for (let i = 0; i < n; i++) { const t = .06 + i / n * .86, k = clamp(walk * (n + 2) - i, 0, 1); if (!k) break; const [x, y] = bez(p, t), [x2, y2] = bez(p, t + .02), a = Math.atan2(y2 - y, x2 - x), o = i % 2 ? 13 : -13; m.globalAlpha = k; m.fillStyle = way ? '#1b1f18' : '#a5e04a'; paw(x - Math.sin(a) * o, y + Math.cos(a) * o, a + Math.PI / 2, 1.05); m.globalAlpha = 1; }
}
function step(now) { walk = Math.min(1, walk + Math.min(50, now - mt) / 1500); mt = now; scene(); mr = walk < 1 ? requestAnimationFrame(step) : 0; }
const go = () => { if (still) { walk = 1; scene(); return; } walk = 0; mt = performance.now(); if (!mr) mr = requestAnimationFrame(step); };
document.querySelectorAll('[data-way]').forEach(b => b.onclick = () => { way = +b.dataset.way; document.querySelectorAll('[data-way]').forEach(x => x.setAttribute('aria-pressed', x === b)); go(); });
scene(); document.fonts && document.fonts.ready.then(scene); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); go(); } }, { threshold: .4 }).observe(map);
})();

/* a service leads to its own driveway */
document.querySelectorAll('[data-pick]').forEach(a => a.addEventListener('click', () => document.querySelector(`[data-way="${a.dataset.pick}"]`).click()));
/* submenus open and close; their items stay put */
const subs = [...document.querySelectorAll('.has')], shut = x => subs.forEach(d => { if (d !== x) { d.classList.remove('open'); d.firstElementChild.setAttribute('aria-expanded', false); } });
subs.forEach(d => d.firstElementChild.addEventListener('click', () => { shut(d); d.firstElementChild.setAttribute('aria-expanded', d.classList.toggle('open')); }));
addEventListener('click', e => { if (!e.target.closest('.has')) shut(); });
addEventListener('keydown', e => { if (e.key !== 'Escape') return; const o = document.querySelector('.has.open'); if (o) { shut(); o.firstElementChild.focus(); } });
