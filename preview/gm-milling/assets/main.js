(() => {
'use strict';
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
// menu, tags, hours, form
const burger = $('.burger'), nav = $('#menu');
burger.onclick = () => burger.setAttribute('aria-expanded', nav.classList.toggle('open'));
nav.querySelector('[href]').onclick = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); };
document.querySelectorAll('.tag').forEach(t => {
  const [f, b] = t.querySelectorAll('.face');
  t.querySelectorAll('button').forEach(k => k.onclick = () => {
    const o = t.classList.toggle('over'); f.inert = o; b.inert = !o; (o ? b : f).querySelector('button').focus({preventScroll: true});
  });
});
const day = new Intl.DateTimeFormat('en-US', {weekday: 'long', timeZone: 'America/New_York'}).format(new Date());
[...$('#week').children].forEach(l => { if (l.firstChild.textContent === day) { l.className = 'today'; l.setAttribute('aria-current', 'date'); } });
$('#form').onsubmit = e => { e.preventDefault(); $('#said').textContent = 'This is a design preview. Please contact G&M Milling Co. at (704) 873-5758.'; };

// the animals: each one plays its own part of the same short film
(() => {
  const row = $('#row'), c = row.querySelector('canvas'), x = c.getContext('2d'), F = []; let asked = false, on = false, t0 = 0;
  const box = [[0, 0, 262, 416, 262, 0, 180, 238], [262, 238, 180, 178], [442, 220, 121, 196], [563, 220, 125, 196], [688, 220, 42, 196], [730, 220, 102, 196]], at = box.map(() => -1);
  const get = () => { if (asked) return; asked = true; let n = 0; const next = () => { if (n > 40) return; const i = new Image(); F[n] = i; i.onload = i.onerror = next; i.src = `assets/row/${String(n++).padStart(2, '0')}.webp`; }; next(); next(); };
  const draw = t => { const dt = Math.min(.05, (t - t0) / 1000); t0 = t; let busy = false; x.clearRect(0, 0, 832, 416);
    box.forEach((b, i) => { if (at[i] < 0) return; const k = Math.floor(at[i]), f = F[k]; const ready = f && f.complete && f.naturalWidth; if (ready) at[i] += dt * 13; else if (!F[0]) at[i] = -1; if (at[i] > 40) { at[i] = -1; return; } busy = true;
      const h = ready ? f : null; if (h) for (let j = 0; j < b.length; j += 4) x.drawImage(h, b[j], b[j + 1], b[j + 2], b[j + 3], b[j], b[j + 1], b[j + 2], b[j + 3]); });
    if (busy) requestAnimationFrame(draw); else on = false; };
  const play = i => { if (still) return; get(); if (at[i] < 0) at[i] = 3; if (!on) { on = true; t0 = performance.now(); requestAnimationFrame(draw); } };
  row.querySelectorAll('button').forEach((b, i) => { b.onclick = () => play(i); b.onpointerenter = e => { if (e.pointerType === 'mouse') play(i); }; });
  if (still) return;
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { get(); o.disconnect(); } }, {rootMargin: '500px'}).observe(row);
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); box.forEach((b, i) => setTimeout(() => play(i), 300 + i * 260)); } }, {threshold: .7}).observe(row);
})();

// the bag. All positions are in the picture's own pixels.
const cv = $('#scene'), g = cv.getContext('2d'), hero = $('#hero'), grab = $('#grab'), btn = $('#open');
const PW = 3124, PH = 1240, FX = 1550, FY = 130, FW = 720, FH = 1040, MID = 1902;
const X0 = 1646, X1 = 2160, SY = 249, LOOPS = 42, NF = 15, LOOSE = 11, NO = 40, OX = 1510, OY = 130, OW = 820, OH = 1090, LIPX = 1916, LIPY = 540, CUFF = 655, FLOOR = 1150;
const img = src => { const i = new Image(); i.src = src; return i; };
const plate = img('assets/bag.webp'), pel = img('assets/pellets.webp'), strip = img('assets/tape.webp'), fr = [], op = [];
const ok = i => i && i.complete && i.naturalWidth;
let next = 0;   // the pull first, then the opening, coarse to fine
const order = [...Array(12).keys()].map(i => [fr, i, 'f']).concat([39, 0, 20, 10, 30, 5, 15, 25, 35].map(i => [op, i, 'o']));
for (let i = 0; i < NO; i++) if (!order.some(q => q[0] === op && q[1] === i)) order.push([op, i, 'o']);
for (let i = 12; i < NF; i++) order.push([fr, i, 'f']);
const more = () => { if (next >= order.length) return; const [set, k, c] = order[next++], i = img(`assets/open/${c}${String(k).padStart(2, '0')}.webp`); set[k] = i; i.onload = i.onerror = () => { wake(); more(); }; };
const best = k => { k = Math.max(0, Math.min(NF - 1, k)); while (k > 0 && !ok(fr[k])) k--; return fr[k]; };
const bestO = k => { k = Math.max(0, Math.min(NO - 1, k)); for (let d = 0; d < NO; d++) { if (ok(op[k - d])) return op[k - d]; if (ok(op[k + d])) return op[k + d]; } };

let W, H, D, s, ox, oy, ts, bg = document.createElement('canvas');
let pull = 0, shown = 0, open = 0, free = false, held = false, hand = null, kick = 0, auto = 0, closing = false, pour = 0, fade = 1, relax = 0, tape = null, tapeT = 0;
let grains = [], heap = new Map();
const N = 20; let rope = [], len = 0;
const headX = () => X1 - (X1 - X0) * shown, restLen = () => 150 + shown * 330;
const sx = x => ox + x * s, sy = y => oy + y * s;

function size() {
  W = hero.clientWidth; H = hero.clientHeight; D = Math.min(devicePixelRatio || 1, W > 900 ? 1.5 : 2);
  const tall = innerHeight > innerWidth && innerWidth <= 1100;
  const drop = tall ? 74 : 0, at = tall ? .5 : Math.max(.58, Math.min(.7, H / PH * 1.09 * MID / W));
  s = tall ? Math.min((W * .86) / 640, (H - drop - $('.words').offsetHeight - 34) / (PH - 190)) : Math.max(H / PH * 1.09, at * W / MID, (1 - at) * W / (PW - MID));
  ox = W * at - MID * s; oy = H - drop - PH * s; ts = Math.max(1, .56 / s);
  cv.width = bg.width = W * D; cv.height = bg.height = H * D;
  if (!rope.length) { for (let i = 0; i < N; i++) { const y = SY + i * 150 / (N - 1); rope.push({x: X1 + 26, y, px: X1 + 26, py: y}); } len = 150; }
  paper(); wake();
}
function paper() {
  if (!ok(plate)) return; const b = bg.getContext('2d'); b.setTransform(D, 0, 0, D, 0, 0); b.imageSmoothingQuality = 'high';
  if (oy > 0) b.drawImage(plate, 0, 0, PW, 1, ox, 0, PW * s, oy + 1);
  b.drawImage(plate, ox, oy, PW * s, PH * s);
  const by = oy + PH * s; if (by < H) b.drawImage(plate, 0, PH - 2, PW, 1, ox, by - 1, PW * s, H - by + 2);
}
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

function drawBag() {
  g.drawImage(bg, 0, 0, W, H);
  if (open <= 0 && (!ok(fr[0]) || shown < .001 && !relax)) return;
  const iw = 576, ih = 832;
  if (open > 0) {   // tape is off: the mouth sags open and the rim folds out
    const k = Math.floor(open), a = open - k, A = bestO(k), B = bestO(k + 1); if (!A) return;
    g.drawImage(A, sx(OX), sy(OY), OW * s, OH * s);
    if (a > .02 && B && B !== A) { g.globalAlpha = a; g.drawImage(B, sx(OX), sy(OY), OW * s, OH * s); g.globalAlpha = 1; }
    return;
  }
  const step = 3, hx = headX();   // only the part that has lost its stitches is loose
  for (let x = 0; x < iw; x += step) {
    const at = FX + (x + step / 2) / iw * FW, gone = at - hx;
    let k = LOOSE * smooth((gone + 30) / 330) + kick * 3.2 * Math.exp(-(gone * gone) / 5200);
    k = Math.max(k, LOOSE * relax); const lo = Math.floor(k), a = k - lo;
    const l = sx(FX + x / iw * FW), w = step / iw * FW * s + .35;
    g.drawImage(best(lo), x, 0, step, ih, l, sy(FY), w, FH * s);
    if (a > .04) { g.globalAlpha = a; g.drawImage(best(lo + 1), x, 0, step, ih, l, sy(FY), w, FH * s); g.globalAlpha = 1; }
  }
}
function drawSeam() {
  const gap = (X1 - X0) / LOOPS, left = Math.round(LOOPS * (1 - shown));
  g.save(); g.translate(ox, oy); g.scale(s, s); g.lineCap = 'round';
  if (open < 1) for (let i = left; i < Math.min(LOOPS, left + 9); i++) {   // empty needle holes
    g.globalAlpha = .75 * (1 - (i - left) / 9); g.fillStyle = '#5b3c12'; g.beginPath(); g.ellipse(X0 + i * gap, SY, 3, 2.4, 0, 0, 7); g.fill();
  }
  g.globalAlpha = 1;
  for (let i = 0; i < left; i++) {
    const x = X0 + i * gap, near = Math.max(0, 1 - (left - i) / 5), y = SY + kick * near * 5 * Math.sin(i * 2);
    g.strokeStyle = 'rgba(70,40,8,.6)'; g.lineWidth = 7; g.beginPath(); g.ellipse(x + gap * .5, y + 3, gap * .62, 5, 0, 0, 7); g.stroke();
    g.strokeStyle = '#fffaf0'; g.lineWidth = 4; g.beginPath(); g.ellipse(x + gap * .5, y, gap * .62, 4.6, 0, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(120,85,40,.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 1, y - 2); g.lineTo(x + gap - 1, y + 1.5); g.stroke();
  }
  g.restore();
}
function line(off, c, w) {
  g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(rope[0].x + off, rope[0].y + off);
  for (let i = 1; i < N - 1; i++) { const a = rope[i], b = rope[i + 1]; g.quadraticCurveTo(a.x + off, a.y + off, (a.x + b.x) / 2 + off, (a.y + b.y) / 2 + off); }
  g.lineTo(rope[N - 1].x + off, rope[N - 1].y + off); g.stroke();
}
function drawRope() {
  g.save(); if (free) g.globalAlpha = fade; g.translate(ox, oy); g.scale(s, s); g.lineCap = g.lineJoin = 'round';
  line(6, 'rgba(40,0,0,.4)', 6); line(0, '#7d6238', 6.5); line(0, '#fffaf0', 4.6);
  const e = rope[N - 1], b = rope[N - 4]; let a = Math.atan2(e.y - b.y, e.x - b.x) - Math.PI / 2; if (free && e.y > FLOOR - 40) a = 1.42;
  a = Math.max(-1.35, Math.min(1.35, Math.atan2(Math.sin(a), Math.cos(a))));
  g.translate(e.x, e.y); g.rotate(a); g.scale(ts, ts);
  g.shadowColor = 'rgba(30,0,0,.5)'; g.shadowBlur = 12 * D * s; g.shadowOffsetX = 5 * D * s; g.shadowOffsetY = 8 * D * s;
  g.fillStyle = '#e8cc96'; g.beginPath(); g.moveTo(-22, -10); g.lineTo(22, -10); g.lineTo(44, 14); g.lineTo(44, 100); g.lineTo(-44, 100); g.lineTo(-44, 14); g.closePath(); g.fill();
  g.shadowColor = 'transparent'; g.strokeStyle = '#a5803f'; g.lineWidth = 2; g.stroke();
  g.fillStyle = '#5b3c12'; g.beginPath(); g.arc(0, 8, 6.5, 0, 7); g.fill();
  g.fillStyle = '#2b2829'; g.font = '31px Ultra, serif'; g.textAlign = 'center'; g.fillText('Pull', 0, 66); g.restore();
}
// the tan tape: a strip of paper that peels off, swings down and drops beside the bag
const TN = 25, TW = 564 / (TN - 1);
function tearTape() { tape = []; tapeT = 0; for (let i = 0; i < TN; i++) tape.push({x: 1622 + i * TW, y: 271, px: 1622 + i * TW, py: 271, d: 0}); }
function tapeStep(dt) {
  tapeT += dt; const f = Math.min(dt, .022); let move = 0;
  const held = i => tapeT < .04 + (TN - 1 - i) * .021 + (i === 0 ? .1 : 0);
  for (let i = 0; i < TN; i++) { const p = tape[i]; if (held(i)) continue; const vx = (p.x - p.px) * .985, vy = (p.y - p.py) * .975; p.px = p.x; p.py = p.y; p.x += vx - (tapeT < .8 ? 10 : 0) * f; p.y += vy + 1750 * f * f; move = Math.max(move, Math.abs(vx) + Math.abs(vy)); }
  for (let n = 0; n < 24; n++) {
    for (let i = 0; i < TN - 1; i++) { const a = tape[i], b = tape[i + 1], x = b.x - a.x, y = b.y - a.y, d = Math.hypot(x, y) || 1, e = (d - TW) / d, ha = held(i), hb = held(i + 1); const ma = ha ? 0 : hb ? 1 : .5, mb = hb ? 0 : ha ? 1 : .5; a.x += x * e * ma; a.y += y * e * ma; b.x -= x * e * mb; b.y -= y * e * mb; }
    for (const [st, q] of [[2, .97], [5, .92], [9, .8]]) for (let i = 0; i < TN - st; i++) { const a = tape[i], b = tape[i + st], x = b.x - a.x, y = b.y - a.y, d = Math.hypot(x, y) || 1, m = TW * st * q; if (d < m && !held(i) && !held(i + st)) { const e = (d - m) / d * .3; a.x += x * e; a.y += y * e; b.x -= x * e; b.y -= y * e; } }
    for (let i = 0; i < TN; i++) { const p = tape[i], fl = 1128 + 9 * Math.sin(i * .55); if (p.y > fl) { p.y = fl; p.px = p.x - (p.x - p.px) * .8; p.d = Math.min(1, p.d + .02); } }
  }
  return move > .08 || tapeT < 1.2;
}
function drawTape() {
  if (!tape || !ok(strip)) return; g.save(); g.globalAlpha = fade; g.translate(ox, oy); g.scale(s, s); g.lineCap = g.lineJoin = 'round';
  const low = tape.reduce((a, p) => a + p.d, 0) / TN;
  if (low > .05) { g.strokeStyle = `rgba(38,2,2,${.4 * low})`; g.lineWidth = 34; g.beginPath(); tape.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p.x + 12, p.y + 30)); g.stroke(); }
  for (let i = 0; i < TN - 1; i++) {
    const a = tape[i], b = tape[i + 1], x = (b.x - a.x) / TW, y = (b.y - a.y) / TW, flat = 1 - .5 * (a.d + b.d) / 2;
    g.save(); g.transform(x, y, -y * flat, x * flat + (1 - Math.abs(x)) * .12, a.x, a.y); const q = Math.min(TW + 9, 564 - i * TW); g.drawImage(strip, i * TW, 0, q, 133, 0, -66, q, 133);
    const sh = Math.min(.34, Math.abs(y) * .3); if (sh > .03 && low > .02) { g.globalAlpha = sh * fade * low; g.fillStyle = '#3a1c02'; g.fillRect(0, -58, TW + .5, 100); }
    g.restore();
  }
  g.restore(); g.globalAlpha = 1;
}

// the feed. One set of 28 photographed-style pellets is used in the bag, in the air and on the floor.
const C = 15, R = 11;
const top = (c, r) => heap.get(c + ',' + r) || 0;
function drawGrains() {
  if (!grains.length || !ok(pel)) return; const at = g.globalAlpha;
  const down = grains.reduce((n, p) => n + (p.still ? 1 : 0), 0) / grains.length;
  if (down) { g.save(); g.globalAlpha = fade; g.translate(sx(1932), sy(1166)); g.scale(1, .2); const r = (90 + 190 * Math.sqrt(down)) * s, q = g.createRadialGradient(0, 0, r * .2, 0, 0, r); q.addColorStop(0, 'rgba(34,2,2,.6)'); q.addColorStop(1, 'rgba(34,2,2,0)'); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
  for (const p of grains) if (p.on) {
    const z = p.z * s, x = sx(p.x), y = sy(p.y), c = Math.cos(p.a) * D, n = Math.sin(p.a) * D, air = p.y < 1100 && !p.hit, o = (air ? 13 : 4.5) * s;
    g.globalAlpha = fade * (air ? .4 * Math.min(1, Math.max(0, p.y - LIPY) / 60) : 1); g.setTransform(c, n, -n, c, (x + o) * D, (y + o * .9) * D); g.drawImage(pel, p.k * 64, 192, 64, 64, -z / 2, -z / 2, z, z);
    const deep = p.still ? Math.min(2, Math.max(0, top(p.c, p.r) - 1 - p.lift)) : 0;
    g.globalAlpha = fade * Math.min(1, p.age * 9); g.setTransform(c, n, -n, c, x * D, y * D); g.drawImage(pel, p.k * 64, deep * 64, 64, 64, -z / 2, -z / 2, z, z);
  }
  g.globalAlpha = at; g.setTransform(D, 0, 0, D, 0, 0);
}
const gauss = () => (Math.random() + Math.random() + Math.random() + Math.random() - 2) * .87;
function settle(p) {   // choose where it comes to rest: roll downhill, now and then catch on a neighbor
  let c = Math.round(p.gx / C), r = Math.max(0, Math.min(R - 1, p.row));
  if (!p.stray) for (let n = 0; n < 12; n++) {
    let bc = c, br = r, low = top(c, r) - .9;
    for (const [x, y] of [[-1, 0], [1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]]) { const rr = r + y; if (rr < 0 || rr >= R) continue; const v = top(c + x, rr) + (y < 0 ? .4 : 0) + Math.random() * .8; if (v < low) { low = v; bc = c + x; br = rr; } }
    if (bc === c && br === r || Math.random() < .13) break; c = bc; r = br;
  }
  const v = top(c, r); heap.set(c + ',' + r, v + 1); p.c = c; p.r = r; p.lift = v;
  p.tx = c * C + (Math.random() - .5) * 15; p.ty = 1131 + r * 8.6 - v * 9.5 + (Math.random() - .5) * 7; p.order = r * 100 + v;
}
function fill() {
  const n = W < 760 ? 330 : 440; grains = []; heap = new Map(); fade = 1; pour = 0;
  for (let i = 0; i < n; i++) {
    const stray = Math.random() < .1, side = Math.random() < .5 ? -1 : 1, u = gauss();
    const p = {x: LIPX + gauss() * 62, y: LIPY - 34 + Math.random() * 16, vx: 0, vy: 30 + Math.random() * 60, a: Math.random() * 6, w: (Math.random() - .5) * 15, z: 37 + Math.random() * 7, k: Math.floor(Math.random() * 28), t: 1.15 * Math.pow(i / n, .85) + Math.random() * .05, fan: u, stray, age: 0, b: 0, order: 999, on: false, still: false, hit: false, fa: (Math.random() - .5) * 1.1};
    p.gx = LIPX + 14 + u * 118; p.row = Math.round(3.4 + gauss() * 3.2);
    if (stray) { p.gx = LIPX + side * (150 + Math.pow(Math.random(), 1.7) * 230); p.row = Math.floor(2 + Math.random() * (R - 2)); }
    grains.push(p);
  }
}
function pourStep(dt) {
  pour += dt; let busy = false, sort = false;
  for (const p of grains) {
    if (p.still) continue; busy = true;
    if (!p.on) { if (pour < p.t) continue; p.on = true; settle(p); }
    p.age += dt;
    if (p.hit) {   // rolling out to its place
      const m = 1 - Math.exp(-dt * (p.stray ? 4.2 : 8)), mx = (p.tx - p.x) * m; p.x += mx; p.y += (p.ty - p.y) * Math.min(1, m * 1.5); p.a += (p.fa - p.a) * m + mx * .012;
      if (Math.abs(p.tx - p.x) < .8 && Math.abs(p.ty - p.y) < .8) { p.x = p.tx; p.y = p.ty; p.still = true; sort = true; } continue;
    }
    if (p.y < LIPY) { p.x += (LIPX + (p.x - LIPX) * .55 - p.x) * Math.min(1, dt * 7); p.vy += 900 * dt; p.vx = p.fan * 40; }   // funnels toward the low point of the lip
    else if (p.y < CUFF) { p.vy += 1050 * dt; p.vx += p.fan * 330 * dt; }                                   // slides down the folded paper
    else { p.vy += 2300 * dt; if (!p.free) { p.free = 1; const h = Math.max(60, p.ty - p.y), T = (-p.vy + Math.sqrt(p.vy * p.vy + 4600 * h)) / 2300; p.vx = ((LIPX + (p.tx - LIPX) * (p.stray ? .42 : .7)) - p.x) / T; } }   // drops off the fold
    p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt * (p.y < CUFF ? .5 : 1);
    if (p.vy > 0 && p.y >= p.ty) { p.y = p.ty; if (p.b < (p.stray ? 2 : 1 + (p.k % 2)) && p.vy > 160) { p.b++; p.vy *= -(.16 + Math.random() * .16); p.vx = (p.tx - p.x) * 1.6; } else p.hit = true; }
  }
  if (sort) grains.sort((a, b) => a.order - b.order); return busy;
}
function finishNow() { fill(); for (const p of grains) { settle(p); p.x = p.tx; p.y = p.ty; p.a = p.fa; p.age = 1; p.on = p.still = p.hit = true; } grains.sort((a, b) => a.order - b.order); }

function ropeStep(dt) {
  const hx = headX(), want = restLen(); let move = 0;
  if (held && hand) { const d = Math.hypot(hand.x - hx, hand.y - SY); len = Math.max(90, Math.min(d * 1.015, want + 700)); } else len += (want - len) * Math.min(1, dt * 7);
  const seg = len / (N - 1), f = Math.min(dt, .022);
  for (let i = 0; i < N; i++) { const p = rope[i]; if (i === 0 && !free) continue; if (i === N - 1 && held) continue;
    const vx = (p.x - p.px) * .978, vy = (p.y - p.py) * .978; p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + (i === N - 1 ? 2900 : 2300) * f * f; move = Math.max(move, Math.abs(vx) + Math.abs(vy)); }
  for (let n = 0; n < 26; n++) {
    if (!free) { rope[0].x = hx; rope[0].y = SY; } if (held && hand) { rope[N - 1].x = hand.x; rope[N - 1].y = hand.y; }
    for (let i = 0; i < N - 1; i++) { const a = rope[i], b = rope[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, e = (d - seg) / d;
      const ma = i === 0 && !free ? 0 : i === N - 2 ? .85 : .5, mb = i === N - 2 ? (held ? 0 : ma ? .15 : 1) : 1 - ma; a.x += dx * e * ma; a.y += dy * e * ma; b.x -= dx * e * mb; b.y -= dy * e * mb; }
    if (free) for (let i = 0; i < N; i++) { const p = rope[i], fl = FLOOR + 14 + 9 * Math.sin(i * .75); if (p.y > fl) { p.y = fl; p.px = p.x - (p.x - p.px) * .4; } }
  }
  return move > .06 || Math.abs(len - want) > 1;
}

let last = 0, run = false, seen = true;
function wake() { if (!run && seen) { run = true; last = performance.now(); requestAnimationFrame(tick); } }
function tick(now) {
  const dt = Math.min(.034, (now - last) / 1000 || .016); last = now; let busy = held;
  if (auto) {   // the button pulls the string for you
    auto = Math.min(1, auto + dt / 1.9); const t = smooth(auto), sp = span(); held = true;
    hand = {x: hand0.x + (X1 - sp * 1.32 - hand0.x) * t, y: hand0.y + (SY + 330 - hand0.y) * Math.sin(t * 1.57)}; reach(); pull = Math.max(pull, pull0 + (1 - pull0) * t); if (auto >= 1) { auto = 0; held = false; pull = 1; } busy = true;
  }
  const was = Math.round(shown * LOOPS);
  if (shown !== pull) { const d = pull - shown, m = dt * (closing ? 1.5 : 1.25); shown = Math.abs(d) < .002 ? pull : shown + Math.max(-m, Math.min(m, d * Math.min(1, dt * 15))); busy = true; }
  if (Math.round(shown * LOOPS) !== was) { kick = 1; if (!closing) for (let i = 1; i < 7; i++) rope[i].py += (i % 2 ? 1 : -1) * 2.6; }
  if (kick > .01) { kick *= Math.exp(-dt * 11); busy = true; } else kick = 0;
  if (!closing && shown >= .999 && open < NO - 1) {
    if (!free) { free = true; held = false; auto = 0; for (const p of rope) p.px += 7; grab.classList.remove('on'); }
    if (relax < 1) relax = Math.min(1, relax + dt * 5); else if (open > 0 || [0, 10, 20, 30, 39].every(i => ok(op[i])) && ok(strip) && ok(pel)) { if (!tape) tearTape(); open = Math.min(NO - 1, Math.max(.01, open) + dt * (9 + 17 * smooth(open / 18) - 6 * smooth((open - 28) / 12))); } busy = true;
  }
  if (closing) { fade = Math.max(0, fade - dt * 3.4); open = Math.max(0, open - dt * 50); if (open <= 0 && fade <= 0) { if (free) { free = false; tape = null; for (const p of rope) { p.x = p.px = X0 - 20; p.y = p.py = SY + 60; } fade = 1; grains = []; } pull = 0; relax = Math.max(0, relax - dt * 3); if (shown < .001 && !relax) { closing = false; say(); } } busy = true; }
  if (!closing && open > NO - 5) { if (!grains.length) fill(); if (pourStep(dt)) busy = true; }
  if (tape && tapeStep(dt)) busy = true;
  if (ropeStep(dt)) busy = true;
  g.setTransform(D, 0, 0, D, 0, 0); g.imageSmoothingQuality = 'medium';
  drawBag(); drawSeam(); if (!free) drawRope(); drawTape(); if (free) drawRope(); drawGrains();
  const e = rope[N - 1]; grab.style.transform = `translate(${sx(e.x)}px,${sy(e.y) + 44 * ts * s}px)`;
  say(); if (busy) requestAnimationFrame(tick); else run = false;
}
let told = '';
function say() {
  const v = Math.round(pull * 100), t = v >= 100 ? 'Open' : v ? v + ' percent of the stitches out' : 'Sewn shut'; if (t === told) return; told = t;
  grab.setAttribute('aria-valuenow', v); grab.setAttribute('aria-valuetext', t); btn.textContent = v >= 100 ? 'Sew it shut' : 'Open the bag';
}
const span = () => Math.min(W * .56, 360) / s;
let hand0 = {x: 0, y: 0}, pull0 = 0, dx = 0, dy = 0;
function reach() { const d = Math.hypot(hand.x - X1, hand.y - SY) - 230; pull = Math.max(pull, Math.min(1, d / span())); }
const at = e => { const r = hero.getBoundingClientRect(); return {x: (e.clientX - r.left - ox) / s, y: (e.clientY - r.top - oy) / s}; };
grab.addEventListener('pointerdown', e => { if (free || closing || auto) return; const p = at(e), t = rope[N - 1]; dx = t.x - p.x; dy = t.y - p.y; held = true; hand = {x: t.x, y: t.y}; grab.setPointerCapture(e.pointerId); grab.classList.add('on'); wake(); });
grab.addEventListener('pointermove', e => { if (!held || auto) return; const p = at(e); hand = {x: p.x + dx, y: p.y + dy}; reach(); wake(); });
const drop = () => { if (auto) return; held = false; grab.classList.remove('on'); wake(); };
grab.addEventListener('pointerup', drop); grab.addEventListener('pointercancel', drop);
function shut() { if (still) { pull = shown = open = relax = 0; free = false; tape = null; grains = []; } else closing = true; wake(); say(); }
function go() {
  if (closing || auto) return; if (pull >= 1) return shut();
  if (still) { if (![39].every(i => ok(op[i]))) { op[39] = img('assets/open/o39.webp'); op[39].onload = wake; } pull = shown = 1; open = NO - 1; free = true; relax = 1; tearTape(); for (let i = 0; i < 240; i++) { tapeStep(.016); ropeStep(.016); } finishNow(); wake(); return; }
  hand0 = {x: rope[N - 1].x, y: rope[N - 1].y}; hand = {...hand0}; auto = .001; pull0 = pull; pull = Math.min(.99, pull + .02); wake();
}
btn.onclick = go;
grab.addEventListener('keydown', e => {
  const k = {ArrowRight: .08, ArrowUp: .08, ArrowLeft: -.08, ArrowDown: -.08, PageUp: .25, PageDown: -.25, End: 1, Home: -1}[e.key];
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); return go(); }
  if (!k || closing || auto) return; e.preventDefault(); if (pull >= 1) { if (k < 0) shut(); return; }
  pull = Math.max(0, Math.min(1, pull + k)); wake();
});
plate.onload = () => { paper(); wake(); }; pel.onload = strip.onload = wake;
addEventListener('resize', size); document.fonts && document.fonts.load('31px Ultra').then(() => { size(); });
new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }).observe(hero);
size(); more(); more(); more();
if (!still) setTimeout(() => { if (!pull && !held) { rope[N - 1].px += 5; rope[N - 1].py += 1; wake(); } }, 1400);
})();
