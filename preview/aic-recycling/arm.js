/* The excavator from AIC's own "Scrap A Life" logo, painted onto the end of their real one. */
(() => {
  const hero = document.getElementById('hero'), strip = document.getElementById('strip'), back = document.getElementById('back'), front = document.getElementById('front'),
    cv = document.getElementById('arm'), cx = cv.getContext('2d'), word = document.getElementById('word'), hint = document.getElementById('hint');
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), S = { x: 822, y: 108 }, RIM = 150;
  const LINES = ['Top prices', 'Excellent customer service', 'Safety', 'Honesty', 'Integrity', 'Family owned and operated', 'Highest prices paid for scrap metal'];
  const BITS = [['valve', 226, 217, .6, 1120, 322, 'brass valve'], ['sheet', 147, 208, .62, 905, 352, 'crumpled sheet of metal'], ['tank', 228, 102, .68, 1005, 402, 'copper tank'], ['wheel', 108, 147, .72, 1238, 372, 'wheel'],
    ['brass', 103, 121, .85, 1022, 318, 'brass fitting'], ['pipe', 291, 109, .56, 1140, 416, 'length of pipe'], ['panel', 169, 99, .74, 1282, 408, 'metal panel']];
  const SLOT = [[1096, 128], [1172, 122], [1252, 130], [1212, 92], [1134, 88], [1180, 58], [1262, 84]];
  let L1 = 372, L2 = 330, k = 1, ox = 0, oy = 0, W = 0, H = 0, dpr = 1, loaded = 0, held = null, drag = null, auto = null, open = 1, raf = 0, last = 0, seen = true;
  const c = { x: 1080, y: 120, vx: 0, vy: 0 }, t = { x: 1080, y: 120 };

  const bits = BITS.map(([n, w, h, z, x, y, label], i) => {
    const b = document.createElement('button'), im = new Image(); b.type = 'button'; b.className = 'bit'; im.src = `s-${n}.webp`; im.alt = ''; im.draggable = false;
    b.append(im); b.setAttribute('aria-label', `Load the ${label} into the truck`); b.style.width = w * z + 'px'; front.append(b);
    return { b, w: w * z, h: h * z, x, y, hx: x, hy: y, r: 0, vy: 0, s: 'rest', i };
  });

  /* painted parts, drawn once with a dry brush */
  function part(w, h, draw) { const q = document.createElement('canvas'), z = Math.min(2, k * dpr * 1.2); q.width = w * z; q.height = h * z; const g = q.getContext('2d'); g.scale(z, z); draw(g); q.w = w; q.h = h; return q; }
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function dry(g, pts, n, spread) { // scratches the orange back through, along the stroke
    g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round';
    for (let i = 0; i < n; i++) { const o = (rnd() - .5) * spread, a = rnd() * .8, b = a + .08 + rnd() * .3; g.lineWidth = .5 + rnd() * 2.2; g.beginPath();
      for (let u = a; u <= Math.min(1, b); u += .03) { const m = (pts.length - 1) * u, j = Math.min(pts.length - 2, m | 0), f = m - j; g.lineTo(pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f + o + (rnd() - .5) * .8); } g.stroke(); }
    g.globalCompositeOperation = 'source-over';
  }
  function rough(g, p) { g.beginPath(); p.forEach((a, i) => { const b = p[(i + 1) % p.length], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, d / 9 | 0); for (let j = 0; j < n; j++) g.lineTo(a[0] + (b[0] - a[0]) * j / n + (rnd() - .5) * 2.6, a[1] + (b[1] - a[1]) * j / n + (rnd() - .5) * 2.6); }); g.closePath(); g.fill(); }
  let boom, stick, jaw, head;
  function paint() {
    seed = 7;
    boom = part(432, 150, g => { g.fillStyle = '#fff'; rough(g, [[6, 128], [40, 84], [130, 34], [215, 24], [300, 52], [392, 108], [418, 126], [402, 146], [372, 138], [290, 96], [212, 74], [140, 82], [66, 120], [30, 148]]);
      dry(g, [[20, 138], [80, 98], [170, 54], [250, 56], [330, 92], [400, 132]], 46, 34); g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineWidth = 9; g.beginPath(); g.moveTo(150, 108); g.lineTo(300, 118); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(290, 117); g.lineTo(385, 132); g.stroke(); });
    stick = part(400, 70, g => { g.fillStyle = '#fff'; rough(g, [[2, 22], [34, 4], [120, 10], [330, 26], [368, 34], [330, 48], [110, 56], [30, 60], [6, 46]]); dry(g, [[10, 34], [180, 34], [360, 36]], 36, 34); });
    jaw = part(80, 110, g => { g.fillStyle = '#fff'; rough(g, [[56, 4], [72, 18], [40, 40], [28, 66], [40, 88], [66, 104], [40, 100], [16, 84], [6, 58], [16, 30]]); dry(g, [[60, 12], [26, 44], [20, 70], [44, 96]], 12, 14); });
    head = part(70, 60, g => { g.fillStyle = '#fff'; rough(g, [[24, 0], [46, 0], [48, 20], [62, 34], [58, 52], [12, 52], [8, 34], [22, 20]]); dry(g, [[10, 20], [60, 40]], 8, 40); });
  }
  function put(q, x, y, r, ax, ay, s) { cx.save(); cx.translate(x, y); cx.rotate(r); cx.scale(s, s); cx.drawImage(q, -ax, -ay, q.w, q.h); cx.restore(); }

  function size() {
    W = hero.clientWidth; H = hero.clientHeight; dpr = Math.min(2, devicePixelRatio || 1);
    const small = W < 701, mid = !small && W < 1100, q = small && H < 640 ? .82 : 1; L1 = 372 * q; L2 = 330 * q;
    k = mid ? Math.max(W / 1920, Math.min(.85, H * .42 / 455)) : small ? Math.max(.5, Math.min(.72, W / 700, H * .4 / 455)) : Math.max(W / 1920, Math.min(1.05, H * .585 / 455));
    ox = small || mid ? W - 1322 * k : Math.max(W - 1920 * k, Math.min(0, W * .985 - 1560 * k)); if (small || mid) ox = Math.max(W - 1920 * k, Math.min(0, ox)); oy = H - 455 * k;
    strip.style.transform = `translate(${ox}px,0) scale(${k})`; cv.width = W * dpr; cv.height = H * dpr;
    const cp = hero.querySelector('.copy'); hero.style.setProperty('--wt', hint.offsetTop - 2 + 'px'); paint(); wake();
  }
  const floor = x => 330 + 34 * Math.sin(x / 90) + (x < 940 ? 20 : 0);
  function place(b) { b.b.style.transform = `translate(${b.x - b.w / 2}px,${b.y - b.h / 2}px) rotate(${b.r}rad)`; }
  function say(s, n) { word.textContent = s; word.classList.remove('in'); void word.offsetWidth; word.classList.add('in'); hero.classList.add('said'); if (n) hint.textContent = n; }
  function grab(b) { held = b; b.s = 'held'; front.append(b.b); }
  function drop() {
    const b = held; if (!b) return; held = null;
    if (b.x > 1030 && b.x < 1500 && b.y < RIM + 10) { const [x, y] = SLOT[loaded % 7]; b.s = 'in'; b.tx = x; b.ty = y; b.vy = 0; b.b.tabIndex = -1; back.append(b.b); const s = LINES[loaded++];
      say(s, loaded < 7 ? `${7 - loaded} more piece${loaded < 6 ? 's' : ''} to load.` : 'The truck is full. Unloading for the next one.'); if (loaded === 7) setTimeout(unload, 4200); }
    else { b.s = 'fall'; b.vy = 0; b.ty = Math.max(floor(b.x), Math.min(b.y, 420)); }
  }
  function unload() { loaded = 0; word.textContent = ''; hero.classList.remove('said'); hint.textContent = 'Drag a piece of scrap into the truck.'; bits.forEach(b => { front.append(b.b); b.b.tabIndex = 0; b.x = b.hx; b.y = -40 - b.i * 50; b.vy = 0; b.r = 0; b.s = 'fall'; b.ty = b.hy; }); wake(); }
  function load(b) { if (auto || held || b.s !== 'rest') return; auto = { b, step: 0, at: 0 }; wake(); }

  function step(now) {
    raf = 0; const dt = Math.min(.033, (now - last) / 1000 || .016); last = now; let busy = false;
    if (auto) { const b = auto.b, near = (x, y, d = 9) => { t.x = x; t.y = y; return Math.hypot(c.x - x, c.y - y) < d; }; auto.at += dt;
      const q = [() => near(b.x, 60, 26), () => near(b.x, b.y - b.h * .3), () => { grab(b); return true; }, () => auto.at > .22, () => near(b.x, 40, 30), () => near(1180, 40, 14), () => { drop(); return true; }, () => auto.at > .3];
      if (q[auto.step]() || auto.at > 2) { auto.step++; auto.at = 0; if (auto.step === q.length) auto = null; } busy = true; }
    const st = calm.matches && !drag ? 1 : 0;
    // the arm has weight: it follows with a spring, and never reaches past its own length
    const dx = t.x - S.x, dy = t.y - S.y, R = L1 + L2 - 22, d0 = Math.hypot(dx, dy), f = d0 > R ? R / d0 : 1, gx = Math.max(860, S.x + dx * f), gy = Math.min(425, S.y + dy * f);
    if (st) { c.x = gx; c.y = gy; c.vx = c.vy = 0; } else { const K = drag ? 190 : 62, D = drag ? 24 : 14; for (let i = 0; i < 2; i++) { const h = dt / 2; c.vx += ((gx - c.x) * K - c.vx * D) * h; c.vy += ((gy - c.y) * K - c.vy * D) * h; c.x += c.vx * h; c.y += c.vy * h; } }
    if (Math.abs(gx - c.x) + Math.abs(gy - c.y) + Math.abs(c.vx) + Math.abs(c.vy) > .6) busy = true;
    const want = held ? .12 : 1; if (Math.abs(open - want) > .01) { open += (want - open) * Math.min(1, dt * 14); busy = true; }
    for (const b of bits) {
      if (b.s === 'held') { b.x = c.x; b.y = c.y + b.h * .3; b.r += (Math.max(-.5, Math.min(.5, -c.vx / 1500)) - b.r) * Math.min(1, dt * 9); busy = true; }
      else if (b.s === 'fall' || b.s === 'in') { b.vy += 2300 * dt; b.y += b.vy * dt; if (b.s === 'in') b.x += (b.tx - b.x) * Math.min(1, dt * 9); b.r *= 1 - Math.min(1, dt * 3); if (b.y >= b.ty) { b.y = b.ty; if (b.vy > 260 && !calm.matches) b.vy *= -.22; else { if (b.s === 'in') { b.x = b.tx; b.s = 'loaded'; } else b.s = 'rest'; b.vy = 0; } } busy = true; }
      place(b);
    }
    draw(); if (busy) wake();
  }
  function draw() {
    cx.setTransform(dpr * k, 0, 0, dpr * k, dpr * ox, dpr * oy); cx.clearRect(-ox / k - 5, -oy / k - 5, W / k + 10, H / k + 10);
    const dx = c.x - S.x, dy = c.y - 62 - S.y, d = Math.min(L1 + L2 - 1, Math.max(60, Math.hypot(dx, dy))), a = Math.atan2(dy, dx), q = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)))), r1 = a - q, ex = S.x + Math.cos(r1) * L1, ey = S.y + Math.sin(r1) * L1, wx = c.x, wy = c.y - 62, r2 = Math.atan2(wy - ey, wx - ex), sw = Math.max(-.3, Math.min(.3, -c.vx / 2600));
    put(stick, ex, ey, r2, 18, 33, L2 / 330); put(boom, S.x, S.y, r1, 22, 136, L1 / 372);
    cx.save(); cx.translate(wx, wy); cx.rotate(sw); const o = .1 + open * .5;
    for (const m of [1, -1]) { cx.save(); cx.scale(m, 1); cx.translate(-6, 34); cx.rotate(o); cx.drawImage(jaw, -58, -10, jaw.w, jaw.h); cx.restore(); }
    cx.drawImage(head, -35, -8, head.w, head.h); cx.restore();
  }
  function wake() { if (!raf && seen) { raf = requestAnimationFrame(step); } }
  const pt = e => { const r = hero.getBoundingClientRect(); return { x: (e.clientX - r.left - ox) / k, y: (e.clientY - r.top - oy) / k }; };
  hero.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' && !drag) return; if (auto || drag && drag.id !== e.pointerId) return; const p = pt(e); if (drag) { if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) { drag.moved = true; grab(drag.b); } if (!drag.moved) return; } t.x = p.x; t.y = p.y - (held ? held.h * .3 : 0); wake(); });
  bits.forEach(b => {
    b.b.addEventListener('pointerdown', e => { if (auto || b.s !== 'rest' || drag || e.button) return; drag = { b, id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }; hero.setPointerCapture(e.pointerId); t.x = b.x; t.y = b.y - b.h * .3; wake(); });
    b.b.addEventListener('click', e => { if (e.detail === 0) load(b); });
  });
  const end = e => { if (!drag || drag.id !== e.pointerId) return; const g = drag; drag = null; if (g.moved) drop(); else if (e.type === 'pointerup') load(g.b); wake(); };
  hero.addEventListener('pointerup', end); hero.addEventListener('pointercancel', end);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { last = performance.now(); wake(); } }).observe(hero);
  addEventListener('resize', size); size(); hero.classList.add('live');
  // one piece loads itself, to show how
  if (!calm.matches) setTimeout(() => { if (!drag && !loaded && scrollY < 200) load(bits[0]); }, 1100);
})();
