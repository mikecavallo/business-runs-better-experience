(() => {
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)');
const el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; };

/* 1. Dimmer: two photos of one bed, joined by a camera move.
   Every point is held in the magenta photo's coordinates; SIM and AFF map the white photo onto it. */
const stage = $('#stage'), white = $('#white'), red = $('#red'), redwrap = $('#redwrap'), tint = $('#tint'), dim = $('#dim'), hero = $('.hero');
const W = 1134, H = 2016, SIM = [1.69775, -.24351, .24351, 1.69775, -864.33, -436.27], AFF = [1.74237, -.38869, .20516, 1.62634, -847.19, -246.17];
const K = Math.hypot(SIM[0], SIM[1]), ANG = Math.atan2(SIM[1], SIM[0]), A = [598, 1650];
const mul = (m, n) => [m[0]*n[0]+m[2]*n[1], m[1]*n[0]+m[3]*n[1], m[0]*n[2]+m[2]*n[3], m[1]*n[2]+m[3]*n[3], m[0]*n[4]+m[2]*n[5]+m[4], m[1]*n[4]+m[3]*n[5]+m[5]];
const mix = (a, b, t) => a + (b - a) * t, ss = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
let cam, t = 0, goal = 0, raf = 0;
function measure() {
  const w = stage.clientWidth, h = stage.clientHeight, z = Math.max(w / W, h / H);
  const fit = (scale, cx, cy, sy) => [Math.min(0, Math.max(w - W * scale, w / 2 - cx * scale)), Math.min(0, Math.max(h - H * scale, h * sy - cy * scale))];
  const z0 = z * 1.02, z1 = z * 1.16, s0 = fit(z0, 600, 960, w < 700 ? .6 : .5), s1 = fit(z1, 640, 1130, w < 700 ? .56 : .5);
  const d = SIM[0]*SIM[3] - SIM[1]*SIM[2], x = A[0] - SIM[4], y = A[1] - SIM[5];
  const wa = [(SIM[3]*x - SIM[2]*y) / d, (SIM[0]*y - SIM[1]*x) / d];
  cam = { l0: Math.log(z0 / K), l1: Math.log(z1), p0: [s0[0] + wa[0]*z0, s0[1] + wa[1]*z0], p1: [s1[0] + A[0]*z1, s1[1] + A[1]*z1] };
  draw();
}
function draw() {
  const e = ss(0, 1, t), z = Math.exp(mix(cam.l0, cam.l1, e)), a = -ANG * (1 - e), c = Math.cos(a) * z, s = Math.sin(a) * z;
  const C = [c, s, -s, c, mix(cam.p0[0], cam.p1[0], e) - (c*A[0] - s*A[1]), mix(cam.p0[1], cam.p1[1], e) - (s*A[0] + c*A[1])];
  white.style.transform = `matrix(${mul(C, SIM.map((v, i) => mix(v, AFF[i], e)))})`;
  red.style.transform = `matrix(${C})`;
  redwrap.style.opacity = ss(.25, .8, t);
  tint.style.opacity = ss(.15, .75, t);
  const q = ss(.1, .85, t);
  hero.style.setProperty('--hero', `rgb(${mix(217,255,q)|0},${mix(200,110,q)|0},${mix(255,214,q)|0})`);
}
function tick() {
  t += (goal - t) * .14;
  if (Math.abs(goal - t) < .0008) { t = goal; raf = 0; draw(); return; }
  draw(); raf = requestAnimationFrame(tick);
}
function light(v, now) {
  goal = Math.min(1, Math.max(0, v));
  dim.setAttribute('aria-valuetext', goal < .35 ? 'White light' : goal > .65 ? 'Magenta light' : 'Between white and magenta');
  if (now || still.matches) { t = goal; draw(); } else if (!raf) raf = requestAnimationFrame(tick);
}
let touched = false;
dim.addEventListener('input', () => { touched = true; light(dim.value / 1000); });
let from = null;
stage.addEventListener('pointerdown', e => { from = [e.clientX, goal]; touched = true; stage.setPointerCapture(e.pointerId); });
stage.addEventListener('pointermove', e => { if (from) { light(from[1] + (e.clientX - from[0]) / (stage.clientWidth * .6)); dim.value = goal * 1000; } });
['pointerup', 'pointercancel'].forEach(n => stage.addEventListener(n, () => from = null));
measure(); addEventListener('resize', measure);
if (!still.matches) setTimeout(() => { if (!touched) { light(.3); dim.value = 300; setTimeout(() => { if (!touched) { light(0); dim.value = 0; } }, 900); } }, 1900);

/* 2. Beds */
const FIVE = (a, b, c, m, v) => [['1 session', a], ['5 sessions', b], ['10 sessions', c], ['Month unlimited', m], ['VIP monthly', v]];
const beds = [
 { n: 'Pacifica lie down', h: '12 minutes', img: 'pacifica', w: 425, hgt: 500, c: '#6fe3d6', d: 'Tan America Pacifica, for more tan in less time.', p: [['1 session', 6], ['5 sessions', 25], ['10 sessions', 44], ['3 months unlimited', 100], ['VIP monthly', 25]] },
 { n: 'Sundazzler stand up', h: '9 minutes, standing', img: 'standup', w: 375, hgt: 500, c: '#ffb457', d: '360 degrees of bulbs for total coverage, with a high-powered exhaust system for comfort.', p: FIVE(15, 55, 85, 65, 45) },
 { n: 'Premier', h: '15 minutes', img: 'premier', w: 400, hgt: 308, c: '#ff9a4d', d: 'Two Tan America Premier beds with facials and high-output built-in fans.', p: FIVE(15, 55, 85, 65, 45) },
 { n: 'Ergoline Classic 600', h: 'Four 500 watt facials', img: 'ergoline', w: 281, hgt: 500, c: '#ff7583', d: 'Fifty 170 watt reflector bulbs, plus five more just for the shoulders.', p: FIVE(20, 80, 120, 75, 55) },
 { n: 'Matrix', h: 'Half off your first time', img: 'matrix', w: 400, hgt: 308, c: '#8accff', d: 'More of the browning rays, for your deepest, darkest golden color.', p: [['1 session', 32], ['3 sessions', 84], ['5 sessions', 127], ['10 sessions', 215], ['Month unlimited', 100], ['VIP monthly', 85]] },
 { n: 'KBL 8000 hybrid', h: 'The newest bed', img: 'kbl', w: 760, hgt: 824, c: '#d5b8ff', d: 'Red light therapy, built-in AC, aromatherapy and body mist.', p: FIVE(40, 160, 250, 120, 85) },
 { n: 'Airbrush, no bed', h: 'UV free', img: 'sunless', w: 300, hgt: 450, c: '#d79bff', d: 'Norvell Amber Sun spray. The bronzer shows right away and color develops over 2 to 3 hours.', p: [['1 full body', 50], ['3 full body', 135], ['5 full body', 225], ['10 full body', 445], ['Half body', 45], ['Legs or arms', 22]] }
];
const names = $('#names'), shot = $('#shot'), info = $('#info'), amb = $('#amb'), sec = $('#beds'); let cur = -1;
beds.forEach((b, i) => {
  const src = `assets/${b.img}.webp`, btn = el('button', { type: 'button', id: 'b' + i }, el('img', { src, alt: '', width: 44, height: 52 }), el('span', { textContent: b.n }));
  btn.setAttribute('role', 'tab'); btn.setAttribute('aria-controls', 'info'); btn.onclick = () => pick(i); names.append(btn);
  shot.append(el('img', { src, alt: `${b.n} at Saulë Tanning Salon`, width: b.w, height: b.hgt }));
  /* the room light is the same photo, shrunk to a few pixels and stretched, so it costs nothing to blur */
  const wash = el('i'), im = new Image();
  im.onload = () => { const c = el('canvas', { width: 10, height: 8 }), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; const m = el('canvas', { width: 80, height: 64 }), y = m.getContext('2d'); y.drawImage(im, 0, 0, 80, 64); x.drawImage(m, 0, 0, 10, 8);
    const g = el('canvas', { width: 160, height: 128 }), z = g.getContext('2d'); z.imageSmoothingQuality = 'high'; z.filter = 'blur(9px)'; z.drawImage(c, -12, -12, 184, 152);
    try { wash.style.backgroundImage = `url(${g.toDataURL('image/jpeg', .8)})`; } catch { wash.style.background = b.c; } };
  im.src = src; amb.append(wash);
});
function pick(i, focus) {
  i = (i + beds.length) % beds.length; if (i === cur) return; cur = i; const b = beds[i];
  sec.style.setProperty('--lamp', b.c);
  [names, shot, amb].forEach(p => [...p.children].forEach((k, j) => { k.classList.toggle('on', j === i); if (p === names) { k.setAttribute('aria-selected', j === i); k.tabIndex = j === i ? 0 : -1; } if (p === shot) k.setAttribute('aria-hidden', j !== i); }));
  if (focus) names.children[i].focus();
  info.setAttribute('aria-labelledby', 'b' + i);
  info.replaceChildren(el('h3', { textContent: b.n }), el('p', {}, el('span', { className: 'deal', textContent: b.h + '. ' }), b.d),
    el('dl', { className: 'price' }, ...b.p.map(([k, v]) => el('div', { className: /VIP/.test(k) ? 'v' : '' }, el('dt', { textContent: k }), el('dd', { textContent: '$' + v })))),
    el('a', { className: 'txt ask', href: '#visit', textContent: 'Ask about ' + (i === 6 ? 'airbrush' : 'this bed'), onclick: () => { $('#asking').textContent = `Your question about ${b.n === 'Airbrush, no bed' ? 'airbrush tanning' : 'the ' + b.n}`; $('#fm').value = `I have a question about ${b.n === 'Airbrush, no bed' ? 'airbrush tanning' : 'the ' + b.n}: `; } }));
}
names.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(cur + d, true); } });
let sx = null; shot.addEventListener('pointerdown', e => { sx = e.clientX; shot.setPointerCapture(e.pointerId); });
shot.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 36) pick(cur + (e.clientX < sx ? 1 : -1)); sx = null; });
shot.addEventListener('pointercancel', () => sx = null);
pick(1);

/* 3. VIP switchboard */
const plans = [
 { p: 25, n: '12 minute', on: 1, s: 'The 12 minute beds are yours, unlimited. Step up to anything else for half off.' },
 { p: 45, n: 'Premier and stand up', on: 3, s: 'Premier, stand up and the 12 minute beds, unlimited. Upgrades are half off.' },
 { p: 55, n: 'Classic 600', on: 4, s: 'The 600 and every bed below it, unlimited. Upgrades are half off.' },
 { p: 85, n: 'Around the World', on: 6, s: 'Every bed in the building, unlimited.' }];
const rack = $('#rack'), pl = $('#plans'), pill = el('i'); let plan = -1; pl.append(pill);
beds.slice(0, 6).forEach((b, i) => { const li = el('li', {}, el('div', { className: 'cell' }, el('img', { src: `assets/${b.img}.webp`, alt: '', loading: 'lazy' }), el('span', { className: 'half', textContent: 'Half off' })), el('h3', { textContent: b.n })); li.style.setProperty('--g', b.c); li.style.setProperty('--d', i * 55 + 'ms'); rack.append(li); });
plans.forEach((p, i) => { const b = el('button', { type: 'button', onclick: () => choose(i) }, el('b', { textContent: '$' + p.p }), el('span', { textContent: p.n })); b.setAttribute('role', 'radio'); pl.append(b); });
const place = () => { const n = innerWidth <= 820; pill.style.transform = n ? `translate(${plan % 2 * 100}%,${(plan / 2 | 0) * 100}%)` : `translateX(${plan * 100}%)`; };
function choose(i, focus) {
  plan = (i + 4) % 4; const bs = pl.querySelectorAll('button');
  bs.forEach((b, j) => { b.setAttribute('aria-checked', j === plan); b.tabIndex = j === plan ? 0 : -1; }); if (focus) bs[plan].focus();
  place(); [...rack.children].forEach((l, j) => l.classList.toggle('on', j < plans[plan].on));
  $('#vipsay').textContent = `$${plans[plan].p} a month. ${plans[plan].s}`;
}
pl.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); choose(plan + d, true); } });
addEventListener('resize', place); choose(1);

$('#form').addEventListener('submit', e => { e.preventDefault(); $('#sent').textContent = 'This is a design preview. Please contact Saulë Tanning Salon at 910.794.9104.'; });
})();
