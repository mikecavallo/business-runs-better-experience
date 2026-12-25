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
const beds = [
 { n: '12 minute luxury beds', img: 'pacifica', w: 425, hgt: 500, c: '#6fe3d6', f: ['12 minutes', 'High intensity', 'Facials'] },
 { n: 'Stand up booth', img: 'standup', w: 375, hgt: 500, c: '#ffb457', f: ['9 minutes', 'VHR', 'Stand up'] },
 { n: 'Tan America Premiere', img: 'premier', w: 400, hgt: 308, c: '#ff9a4d', f: ['15 minutes', 'Two beds', 'Facials'] },
 { n: 'Sun Ergoline Classic 600', img: 'ergoline', w: 281, hgt: 500, c: '#ff7583', f: ['Level 4'] },
 { n: 'Tan America Matrix', img: 'matrix', w: 400, hgt: 308, c: '#8accff', f: [] },
 { n: 'KBL 8000 Hybrid Bed', img: 'kbl', w: 760, hgt: 824, c: '#d5b8ff', f: ['Red light therapy', 'Built-in AC', 'Aromatherapy', 'Body mist'] },
 { n: 'Sunless tanning', img: 'sunless', w: 300, hgt: 450, c: '#d79bff', f: ['UV free'] }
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
  const what = i === 6 ? 'sunless tanning' : 'the ' + b.n;
  info.replaceChildren(el('h3', { textContent: b.n }), ...(b.f.length ? [el('ul', { className: 'facts' }, ...b.f.map(x => el('li', { textContent: x })))] : []),
    el('a', { className: 'txt ask', href: '#visit', textContent: 'Ask about ' + (i === 6 ? 'sunless tanning' : i ? 'this one' : 'these beds'), onclick: () => { $('#asking').textContent = `Your question about ${what}`; $('#fm').value = `I have a question about ${what}: `; } }));
}
names.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(cur + d, true); } });
let sx = null; shot.addEventListener('pointerdown', e => { sx = e.clientX; shot.setPointerCapture(e.pointerId); });
shot.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 36) pick(cur + (e.clientX < sx ? 1 : -1)); sx = null; });
shot.addEventListener('pointercancel', () => sx = null);
pick(5);

/* 3. Goggles: a calm copy of the photo shows only inside the lenses */
const look = $('#look'), calm = $('#calm'), gs = $('#gsvg'); let gx = 0, gy = 0, tx = 0, ty = 0, gr = 0, vx = 0, vy = 0;
const gscale = () => Math.min(look.clientWidth * .8, 520) / 400;
function lens() {
  const s = gscale(), r = calm.getBoundingClientRect(), l = look.getBoundingClientRect(), ox = l.left - r.left, oy = l.top - r.top, e = (cx) => { const x = gx + cx * s + ox, y = gy + oy, a = 82 * s, b = 56 * s; return `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`; };
  calm.style.clipPath = `path("${e(-104)}${e(104)}")`;
  gs.style.width = 400 * s + 'px'; gs.style.transform = `translate(${gx - 200 * s}px,${gy - 80 * s}px)`;
}
function glide() {
  vx = (vx + (tx - gx) * .09) * .72; vy = (vy + (ty - gy) * .09) * .72; gx += vx; gy += vy;
  if (still.matches || Math.abs(tx - gx) + Math.abs(ty - gy) + Math.abs(vx) + Math.abs(vy) < .3) { gx = tx; gy = ty; vx = vy = 0; gr = 0; lens(); return; }
  lens(); gr = requestAnimationFrame(glide);
}
function to(x, y) { const s = gscale(), w = look.clientWidth, h = look.clientHeight; tx = Math.min(w - 150 * s, Math.max(150 * s, x)); ty = Math.min(h - 50 * s, Math.max(50 * s, y)); if (!gr) gr = requestAnimationFrame(glide); }
const at = e => { const l = look.getBoundingClientRect(); to(e.clientX - l.left, e.clientY - l.top); };
look.addEventListener('pointermove', at); look.addEventListener('pointerdown', at);
look.addEventListener('keydown', e => { const d = { ArrowLeft: [-50, 0], ArrowRight: [50, 0], ArrowUp: [0, -50], ArrowDown: [0, 50] }[e.key]; if (d) { e.preventDefault(); to(tx + d[0], ty + d[1]); } });
const home = () => { gx = tx = look.clientWidth * .5; gy = ty = look.clientHeight * .42; lens(); }; home(); addEventListener('resize', home); calm.addEventListener('load', home);

/* 4. Menu. Their other pages are shown here but go nowhere. */
const nav = $('#nav'), mb = $('#mbtn'), menu = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; };
mb.onclick = () => menu(!nav.classList.contains('open'));
document.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; if (a.dataset.bed) pick(+a.dataset.bed); if ('x' in a.dataset) e.preventDefault(); else if (nav.contains(a)) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mb.focus(); } });

$('#form').addEventListener('submit', e => { e.preventDefault(); $('#sent').textContent = 'This is a design preview. Please contact Saulë Tanning Salon at 910.794.9104.'; });
})();
