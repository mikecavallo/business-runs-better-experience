/* The hose in their photo runs out of the frame. Here it keeps going: into the ground, into the tank. */
(() => {
  const $ = s => document.getElementById(s), earth = $('earth'), cv = $('tank'), g = cv.getContext('2d'), truck = $('truck'), go = $('go'), lvl = $('lvl'), how = $('how'), calm = matchMedia('(prefers-reduced-motion:reduce)'), UP = 60, con = new Image();
  let W = 0, H = 0, T, nose, want, level = .9, pat = null, auto = null, fill = false, drag = false, raf = 0, last = 0, clock = 0, suck = 0, seen = true, said = '';
  const N = 96, h = new Float32Array(N), v = new Float32Array(N), bub = [], bits = Array.from({ length: 26 }, (_, i) => ({ x: (i * .618) % 1, r: 3 + (i * 7 % 9), a: i * 1.7, o: (i * .37) % 1 }));
  const cl = (a, b, c) => Math.max(b, Math.min(c, a)), yOf = l => T.b - l * (T.b - T.t);
  function size() {
    const r = earth.getBoundingClientRect(), q = truck.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), old = T && { x: (nose.x - T.l) / (T.r - T.l), y: (nose.y - T.t) / (T.b - T.t) };
    if (!r.width || !q.width) return; W = r.width; H = r.height + UP; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    // where the real hose leaves the photo (52.4% across, 2.6% of its width thick), allowing for how the photo is cropped
    const z = Math.max(q.width / 720, q.height / 500), iw = 720 * z, x0 = q.left - r.left + (q.width - iw) / 2, ex = x0 + iw * .5215, small = W < 761, hw = Math.max(13, iw * .0262);
    const tw = small ? W - 70 : Math.min(q.width * .98, 640), tl = small ? 35 : cl(ex - tw * .36, W * .47, W - tw - 40), top = UP + (small ? 48 : 64), bot = H - (small ? 88 : 34);
    T = { l: tl, r: tl + tw, t: top + 14, b: bot, top, w: small ? 12 : 17, ex, hw, z, rx: cl(ex + hw * 2.1, tl + 60, tl + tw - 60), rw: hw * 2.6, small, iw, x0, lip: UP - 6 };
    nose = old ? { x: T.l + old.x * tw, y: T.t + old.y * (T.b - T.t) } : { x: T.rx + 10, y: yOf(level) + 26 }; want = { ...nose }; if (con.naturalWidth && !pat) pat = g.createPattern(con, 'repeat'); draw();
  }
  const surf = x => yOf(level) - h[cl(Math.round((x - T.l) / (T.r - T.l) * (N - 1)), 0, N - 1)];
  const clampN = p => ({ x: cl(p.x, T.l + 16, T.r - 16), y: cl(p.y, T.t + 12, T.b - 5) });
  function hosePath() { const { ex, rx, z } = T, a = { x: ex - 8 * z, y: UP - 26 * z }, b = { x: ex, y: UP }; g.beginPath(); g.moveTo(a.x, a.y); g.quadraticCurveTo(ex - 3.4 * z, UP - 11 * z, b.x, b.y); const m = { x: rx, y: T.top + 4 }; g.bezierCurveTo(ex + 6 * z, UP + 17 * z, rx, T.top - 34, m.x, m.y); const k = Math.max(12, (nose.y - m.y) * .55); g.bezierCurveTo(m.x, m.y + k, nose.x, nose.y - k * .9, nose.x, nose.y); }
  function pipe(x1, x2, y, w) { const l = g.createLinearGradient(0, y - w / 2, 0, y + w / 2); l.addColorStop(0, '#c9ccc8'); l.addColorStop(.3, '#fbfbf8'); l.addColorStop(1, '#8e918c'); g.fillStyle = '#0005'; g.fillRect(x1, y - w / 2 + 3, x2 - x1, w + 3); g.fillStyle = l; g.fillRect(x1, y - w / 2, x2 - x1, w); }
  function draw() {
    if (!T) return; g.clearRect(0, 0, W, H); const { l, r, t, b, top, w } = T, py = t + 22, S = pat || '#a9aba6';
    pipe(-5, l - 2, py, T.small ? 13 : 20); pipe(r + 2, W + 5, py + 8, T.small ? 13 : 20);
    // concrete shell, cut open
    g.save(); g.shadowColor = '#0009'; g.shadowBlur = 26; g.shadowOffsetY = 10; g.fillStyle = '#a9aba6'; g.beginPath(); g.roundRect(l - w, top - w * .3, r - l + w * 2, b - top + w * 1.4, 5); g.fill(); g.restore();
    g.fillStyle = S; g.beginPath(); g.roundRect(l - w, top - w * .3, r - l + w * 2, b - top + w * 1.4, 5); g.fill(); g.fillStyle = S; g.fillRect(T.rx - T.rw, T.lip, T.rw * 2, top - T.lip + 4);
    g.fillStyle = '#ffffff40'; g.fillRect(l - w, top - w * .3, r - l + w * 2, 3); g.fillStyle = '#0003'; g.fillRect(l - w, b + w * .55, r - l + w * 2, w * .55);
    // inside
    const ig = g.createLinearGradient(0, t, 0, b); ig.addColorStop(0, '#191512'); ig.addColorStop(1, '#3a322a'); g.fillStyle = ig; g.fillRect(l, t, r - l, b - t); g.fillRect(T.rx - T.rw + 7, T.lip - 1, T.rw * 2 - 14, t - T.lip + 2);
    g.save(); g.beginPath(); g.rect(l, t, r - l, b - t); g.clip();
    g.fillStyle = '#5e4a2455'; g.fillRect(l, yOf(.9), r - l, b); for (let i = 0; i < 24; i++) { g.fillStyle = '#4a391c66'; const x = l + (i * .618 % 1) * (r - l), y = yOf(.9), q = 12 + (i * 29 % 50); g.fillRect(x, y, 2 + i % 3, q); }
    // back of the tank, then what is in it
    const y0 = yOf(level), step = (r - l) / (N - 1); g.beginPath(); g.moveTo(l, b + 2); for (let i = 0; i < N; i++) g.lineTo(l + i * step, y0 - h[i]); g.lineTo(r, b + 2); g.closePath();
    const fg = g.createLinearGradient(0, y0, 0, b); fg.addColorStop(0, '#8d7434'); fg.addColorStop(.16, '#6e5826'); fg.addColorStop(.7, '#4a3a1b'); fg.addColorStop(1, '#2d2210'); g.fillStyle = fg; g.fill(); g.save(); g.clip();
    for (const q of bub) { g.strokeStyle = `rgba(205,180,110,${.5 * q.l})`; g.lineWidth = 1.3; g.beginPath(); g.arc(q.x, q.y, q.r, 0, 7); g.stroke(); } g.restore();
    if (level > .03) { g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < N; i++) g.lineTo(l + i * step, y0 - h[i]); g.strokeStyle = '#c2a75a'; g.lineWidth = 3.5; g.stroke(); for (const q of bits) { const x = l + 8 + q.x * (r - l - 16), y = surf(x); g.save(); g.translate(x, y); g.rotate(Math.sin(clock * 1.1 + q.a) * .12); g.fillStyle = q.o > .5 ? '#a58a45' : '#7c6630'; g.beginPath(); g.ellipse(0, -1, q.r * 1.7, q.r * .5, 0, 0, 7); g.fill(); g.restore(); } }
    if (fill) { const fx = l + 10; g.fillStyle = '#7c6531'; g.beginPath(); g.moveTo(l, py - 5); g.quadraticCurveTo(fx + 16, py, fx + 15, surf(fx + 14) + 4); g.lineTo(fx + 3, surf(fx) + 4); g.quadraticCurveTo(fx + 4, py + 7, l, py + 6); g.fill(); }
    g.restore();
    g.fillStyle = '#0005'; g.fillRect(l, t, r - l, 9);
    // the hose
    g.lineCap = 'butt'; const hw = T.hw, st = (c, k, dash = [], off = 0) => { g.setLineDash(dash); g.lineDashOffset = off; g.strokeStyle = c; g.lineWidth = k; hosePath(); g.stroke(); };
    g.save(); g.shadowColor = '#0008'; g.shadowBlur = 8; g.shadowOffsetX = -3; g.shadowOffsetY = 4; st('#4f9a86', hw); g.restore();
    if (suck > .05) { const o = clock * 190; g.lineCap = 'round'; st('#4f9a86', hw * (1 + .34 * suck), [hw * .7, hw * 3.6], o); st('#8fd6c0', hw * (.9 + .32 * suck), [hw * .7, hw * 3.6], o); g.lineCap = 'butt'; }
    st('#8fd6c0', hw * .86); g.save(); g.translate(-hw * .16, 0); st('#c8f3e6', hw * .3); g.restore(); st('#2f7a6850', hw * (1 + (suck > .05 ? .1 : 0)), [1.5, 2.6]);
    // steel end
    g.setLineDash([]); const a = Math.atan2(0, 1); g.save(); g.translate(nose.x, nose.y); g.rotate(a); const ng = g.createLinearGradient(-hw * .7, 0, hw * .7, 0); ng.addColorStop(0, '#6d767a'); ng.addColorStop(.35, '#f1f5f6'); ng.addColorStop(1, '#5a6367'); g.fillStyle = ng; g.fillRect(-hw * .62, -hw * 1.15, hw * 1.24, hw * 1.15); g.fillStyle = '#2b3235'; g.fillRect(-hw * .62, -hw * 1.2, hw * 1.24, 3); g.restore();
    if (!drag && !auto && level > .04) { g.strokeStyle = `rgba(255,255,255,${.55 + .3 * Math.sin(clock * 3)})`; g.lineWidth = 2; g.beginPath(); g.arc(nose.x, nose.y - hw * .5, hw * 1.35, 0, 7); g.stroke(); }
    // front lip of the hatch, in their green
    g.fillStyle = '#5f8f74'; g.beginPath(); g.roundRect(T.rx - T.rw - 5, T.lip - 3, 14, 13, 3); g.roundRect(T.rx + T.rw - 9, T.lip - 3, 14, 13, 3); g.fill(); g.fillStyle = '#93bfa4'; g.fillRect(T.rx - T.rw - 3, T.lip - 2, 10, 3); g.fillRect(T.rx + T.rw - 7, T.lip - 2, 10, 3);
  }
  function say() { const t = level <= .03 ? 'All pumped out' : Math.round(level * 100) + '% full'; if (t !== said) { said = t; lvl.textContent = t; } go.textContent = level <= .03 ? 'Fill it back up' : auto ? 'Stop' : 'Pump it out'; }
  function step(now) {
    raf = 0; const dt = cl((now - last) / 1000 || .016, 0, .04); last = now; clock += dt;
    if (fill) { level += dt * .34; h[3] += Math.sin(clock * 30) * 1.2; if (level >= .9) { level = .9; fill = false; } }
    if (auto) { const y = Math.min(T.b - 5, yOf(level) + 22); want = clampN({ x: T.rx + Math.sin(clock * 1.3) * (T.r - T.l) * .16, y }); if (level <= auto.to) auto = null; }
    const px = nose.x, k = 1 - Math.exp(-dt * 11); nose.x += (want.x - nose.x) * k; nose.y += (want.y - nose.y) * k;
    const s = surf(nose.x), wet = nose.y > s + 2 || nose.y > T.b - 8, on = (drag || auto) && wet && level > .02 && !fill; suck += ((on ? 1 : 0) - suck) * Math.min(1, dt * 7);
    const i = (nose.x - T.l) / (T.r - T.l) * (N - 1); if (on) { level = Math.max(.02, level - dt * (T.small ? .3 : .24)); for (let j = -5; j <= 5; j++) { const n = Math.round(i + j); if (n >= 0 && n < N) v[n] -= 230 * dt * Math.exp(-j * j / 8); } if (Math.random() < .35) bub.push({ x: nose.x + (Math.random() - .5) * 60, y: nose.y + 6 + Math.random() * 10, r: 1.5 + Math.random() * 4, l: 1 }); }
    if (wet) for (let j = -2; j <= 2; j++) { const n = Math.round(i + j); if (n >= 0 && n < N) v[n] += Math.abs(nose.x - px) * 2.2; }
    if (level <= .03 && level > 0 && !fill) level = .02;
    for (let q = 0; q < 2; q++) { for (let n = 0; n < N; n++) { const a = h[Math.max(0, n - 1)], b = h[Math.min(N - 1, n + 1)]; v[n] += ((a + b - 2 * h[n]) * 300 - h[n] * 9) * dt / 2 * 1.6; v[n] *= 1 - 1.5 * dt; } for (let n = 0; n < N; n++) { h[n] = cl(h[n] + v[n] * dt / 2, -16 * Math.min(1, level * 5), 16 * Math.min(1, level * 5)); } }
    let mean = 0; for (const q of h) mean += q; mean /= N; for (let n = 0; n < N; n++) h[n] -= mean;
    for (let n = bub.length; n--;) { const q = bub[n]; q.y -= 34 * dt; q.x += Math.sin(q.y / 6) * .3; q.l -= dt * .8; if (q.l <= 0 || q.y < surf(q.x)) bub.splice(n, 1); }
    say(); draw(); wake();
  }
  function wake() { if (!raf && seen && !calm.matches) raf = requestAnimationFrame(step); }
  const at = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  cv.addEventListener('pointerdown', e => { const p = at(e); if (!T || p.y < T.t - 30 || p.x < T.l - 30 || p.x > T.r + 30) return; auto = null; drag = true; want = clampN(p); how.textContent = 'Keep the end of the hose under the surface.'; try { cv.setPointerCapture(e.pointerId); } catch {} if (calm.matches) still(); });
  cv.addEventListener('pointermove', e => { const p = at(e); cv.style.cursor = T && p.y > T.t && p.x > T.l && p.x < T.r ? drag ? 'grabbing' : 'grab' : ''; if (drag) { want = clampN(p); if (calm.matches) still(); } });
  for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, () => { drag = false; });
  cv.addEventListener('touchmove', e => { if (drag) e.preventDefault(); }, { passive: false }); cv.addEventListener('touchstart', e => { const r = cv.getBoundingClientRect(), t = e.touches[0]; if (T && Math.hypot(t.clientX - r.left - nose.x, t.clientY - r.top - nose.y) < 60) e.preventDefault(); }, { passive: false });
  function still() { nose = { ...want }; if (nose.y > yOf(level)) level = Math.max(.02, 1 - (nose.y - T.t) / (T.b - T.t)); say(); draw(); }
  go.addEventListener('click', () => { if (level <= .03) { if (calm.matches) level = .9; else fill = true; auto = null; want = clampN({ x: T.rx, y: yOf(.9) + 26 }); if (calm.matches) nose = { ...want }; } else if (auto) auto = null; else if (calm.matches) { level = .02; nose = want = clampN({ x: T.rx, y: T.b }); } else { fill = false; auto = { to: .02 }; } say(); draw(); wake(); });
  con.onload = () => { if (T) { pat = g.createPattern(con, 'repeat'); draw(); } }; con.src = 'concrete.webp';
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { last = performance.now(); wake(); } }).observe(earth);
  new ResizeObserver(size).observe(earth); addEventListener('resize', size); if (!truck.complete) truck.addEventListener('load', size); size(); say();
  setTimeout(() => { if (!calm.matches && !drag && !auto && level > .8 && scrollY < 200) { auto = { to: .58 }; wake(); } }, 900);
})();
