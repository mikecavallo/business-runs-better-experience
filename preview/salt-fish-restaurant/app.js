(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, INK = '#1d191b', AQ = '#54c6d5', TAU = Math.PI * 2;
  document.addEventListener('click', e => { if (e.target.closest('a.inert')) e.preventDefault(); });
  const burger = $('.burger'), nav = $('#nav'), menu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // ---- the squid ----
  const hero = $('.hero'), cv = $('canvas', hero), c = cv.getContext('2d');
  if (!c) { cv.hidden = true; $('.still').hidden = false; $('.play').hidden = true; }
  else {
    let W = 0, H = 0, S = 1, bx = 0, by = 0, small = false, t = 0, last = 0, raf = 0, seen = true, front = -1, grab = null, blink = 0, jolt = 0, rx0 = 0, ry0 = 0, rw = 1, rh = 1;
    const eye = { x: 0, y: 0, tx: 0, ty: 0 }, ink = [];
    const IM = ['6022', '6027', '6021', '6030'].map(k => { const i = new Image(); i.src = `assets/plate-${k}.webp`; i.onload = () => wake(); return i; });
    const AR = [625 / 760, .9, .69, .985];
    const mk = (kind, side, k) => ({ kind, side, k, p: [], ph: Math.random() * TAU, x: 0, y: 0, vx: 0, vy: 0, hx: 0, hy: 0, a: 0, r: 0 });
    // outside arms first, so the plates sit in front
    const arms = [mk('fork', -1, 0), mk('knife', 1, 0), mk('free', -1, 0), mk('free', 1, 0), mk('plate', -1, 0), mk('plate', 1, 1), mk('plate', -1, 2), mk('plate', 1, 3)];
    const plates = arms.slice(4), N = 26;
    const base = a => { const o = { fork: .30, knife: .30, free: .06, plate: a.k < 2 ? .22 : .12 }[a.kind]; return [bx + a.side * o * S, by + (a.kind === 'fork' || a.kind === 'knife' ? -.04 : .03) * S]; };
    const size = first => {
      const d = Math.min(2, devicePixelRatio || 1); W = hero.clientWidth; H = hero.clientHeight; cv.width = Math.round(W * d); cv.height = Math.round(H * d); c.setTransform(d, 0, 0, d, 0, 0); small = W <= 1000;
      const q = hero.getBoundingClientRect().top, top = $('.say').getBoundingClientRect().bottom - q, low = $('.play').getBoundingClientRect().top - q;
      if (small) { rx0 = 0; rw = W; ry0 = top - 4; rh = low - top; } else { rx0 = W * .43; rw = W * .57; ry0 = 0; rh = H; }
      S = small ? Math.min(rw * .6, rh * .455) : Math.min(rw * .56, rh * .455); bx = rx0 + rw * .5; by = ry0 + S * (small ? 1.13 : 1.05) + 6;
      const hp = small ? [[.18, .46], [.82, .45], [.27, .835], [.74, .815]] : [[.19, .545], [.815, .51], [.315, .83], [.70, .815]], pr = small ? Math.min(rw * .165, rh * .185) : Math.min(rw * .165, rh * .185);
      plates.forEach((a, i) => { a.hx = rx0 + rw * hp[i][0]; a.hy = ry0 + rh * hp[i][1]; a.r = pr * [1.12, 1.02, 1.1, 1][i]; a.zf = Math.max(1.42, Math.min(1.7, ((small ? ry0 + rh + 14 : H) - by - S * .14) / (2 * a.r * AR[a.k]))); });
      const u = small ? .74 : .80; arms[0].hx = bx - S * u; arms[0].hy = by - S * .62; arms[1].hx = bx + S * u; arms[1].hy = by - S * .62; arms[2].hx = bx - S * .16; arms[2].hy = by + S * .92; arms[3].hx = bx + S * .2; arms[3].hy = by + S * .86;
      if (first) arms.forEach(a => { a.x = a.hx; a.y = a.hy; const [x, y] = base(a); a.p = Array.from({ length: N }, (_, i) => { const f = i / (N - 1); const X = x + (a.hx - x) * f, Y = y + (a.hy - y) * f + Math.sin(f * Math.PI) * S * .14; return [X, Y, X, Y]; }); });
    };
    const goal = (a, i) => { // where each arm wants its tip
      if (a.kind === 'plate') { if (grab && grab.a === a) return [grab.x, grab.y]; if (front === a.k) return [rx0 + rw * .5 + Math.sin(t * .8) * S * .02, Math.min(by + S * .07 + a.r * a.zf * AR[a.k], (small ? ry0 + rh + 14 : H) - S * .09 - a.r * a.zf * AR[a.k]) + Math.cos(t) * S * .012]; const w = a.k === front ? 0 : 1, push = front >= 0 ? a.side * S * (small ? .10 : .13) : 0; return [a.hx + push * w + Math.sin(t * .7 + a.ph) * S * .02, a.hy + Math.cos(t * .9 + a.ph) * S * .025]; }
      return [a.hx + Math.sin(t * .8 + a.ph) * S * (a.kind === 'free' ? .13 : .035) + eye.x * S * .03, a.hy + Math.cos(t * 1.05 + a.ph) * S * .045];
    };
    const sim = dt => {
      arms.forEach((a, n) => {
        const [gx, gy] = goal(a, n), held = grab && grab.a === a, k = held ? 260 : a.kind === 'plate' ? 62 : 34, d = held ? 24 : a.kind === 'plate' ? 9.5 : 8;
        a.vx += ((gx - a.x) * k - a.vx * d) * dt; a.vy += ((gy - a.y) * k - a.vy * d) * dt; a.x += a.vx * dt; a.y += a.vy * dt; a.a += (Math.max(-.5, Math.min(.5, a.vx / 1500)) - a.a) * Math.min(1, dt * 9);
        const [x0, y0] = base(a), p = a.p, tx = a.x + (a.kind === 'plate' ? (x0 - a.x) * .0 : 0), ty = a.kind === 'plate' ? a.y + a.r * AR[a.k] * .62 : a.y;
        const dist = Math.hypot(tx - x0, ty - y0), L = Math.max(dist * 1.16, S * (a.kind === 'free' ? 1.05 : .86)) / (N - 1);
        for (let i = 1; i < N - 1; i++) { const q = p[i], vx = (q[0] - q[2]) * .93, vy = (q[1] - q[3]) * .93; q[2] = q[0]; q[3] = q[1]; const f = i / N, w = Math.sin(t * 2.1 + a.ph - f * 7) * S * .85 * dt * dt * 6 * f; q[0] += vx + a.side * w + a.side * S * .9 * dt * dt * Math.sin(f * Math.PI); q[1] += vy + S * (a.kind === 'fork' || a.kind === 'knife' ? 1.4 : 2.1) * dt * dt + jolt * Math.sin(i * .9 + a.ph) * S * .004; }
        for (let it = 0; it < 14; it++) {
          p[0][0] = x0; p[0][1] = y0; p[N - 1][0] = tx; p[N - 1][1] = ty;
          for (let i = 0; i < N - 1; i++) { const A = p[i], B = p[i + 1], X = B[0] - A[0], Y = B[1] - A[1], l = Math.hypot(X, Y) || 1, e = (l - L) / l * .5; if (i) { A[0] += X * e; A[1] += Y * e; } if (i < N - 2) { B[0] -= X * e; B[1] -= Y * e; } }
          for (let i = 1; i < N - 1; i++) { const A = p[i - 1], B = p[i], C = p[i + 1]; B[0] += ((A[0] + C[0]) / 2 - B[0]) * .16; B[1] += ((A[1] + C[1]) / 2 - B[1]) * .16; }
        }
      });
      eye.x += (eye.tx - eye.x) * Math.min(1, dt * 7); eye.y += (eye.ty - eye.y) * Math.min(1, dt * 7); jolt *= Math.exp(-dt * 5);
      if ((blink -= dt) < -6 - Math.sin(t) * 1.5) blink = .16;
      for (let i = ink.length - 1; i >= 0; i--) { const b = ink[i]; b.l -= dt; if (b.l <= 0) { ink.splice(i, 1); continue; } b.vx *= Math.exp(-dt * 2.2); b.vy *= Math.exp(-dt * 2.2); b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.g * dt; b.g *= Math.exp(-dt * 1.6); }
    };
    // an arm: tapered ink shape, a pale working line and rows of suckers
    const wid = (a, f) => S * (a.kind === 'free' ? .062 : .072) * (1 - f * .78) + S * .006;
    const arm = (p, a, f0, f1) => {
      const n = p.length, L = [], R = [], NO = []; for (let i = 0; i < n; i++) { const A = p[Math.max(0, i - 1)], B = p[Math.min(n - 1, i + 1)], x = B[0] - A[0], y = B[1] - A[1], l = Math.hypot(x, y) || 1, w = wid(a, f0 + (f1 - f0) * i / (n - 1)); NO.push([-y / l, x / l, w]); L.push([p[i][0] - y / l * w, p[i][1] + x / l * w]); R.push([p[i][0] + y / l * w, p[i][1] - x / l * w]); }
      const sm = q => { for (let i = 1; i < q.length - 1; i++) c.quadraticCurveTo(q[i][0], q[i][1], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2); const z = q[q.length - 1]; c.lineTo(z[0], z[1]); };
      c.beginPath(); c.moveTo(L[0][0], L[0][1]); sm(L); const e = p[n - 1]; c.arc(e[0], e[1], NO[n - 1][2], Math.atan2(NO[n - 1][1], NO[n - 1][0]), Math.atan2(NO[n - 1][1], NO[n - 1][0]) - Math.PI, true); R.reverse(); sm(R); c.closePath(); c.lineWidth = Math.max(3, S * .016); c.strokeStyle = AQ; c.lineJoin = 'round'; c.stroke(); c.fillStyle = INK; c.fill();
      c.beginPath(); for (let i = 1; i < n - 1; i++) { const q = NO[i], s = a.side * .52; const X = p[i][0] - q[0] * q[2] * s, Y = p[i][1] - q[1] * q[2] * s; i > 1 ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.lineWidth = Math.max(1, S * .0045); c.strokeStyle = '#8fdbe5'; c.stroke();
      c.strokeStyle = AQ; c.lineWidth = Math.max(1, S * .0055); for (let i = 1; i < n - 1; i++) for (const h of [0]) { const q = NO[i], z = p[Math.min(n - 1, i + 1)], s = a.side * .42, r = q[2] * .33; if (r < 1) continue; const X = p[i][0] + (z[0] - p[i][0]) * h + q[0] * q[2] * s, Y = p[i][1] + (z[1] - p[i][1]) * h + q[1] * q[2] * s; c.beginPath(); c.arc(X, Y, r, 0, TAU); c.stroke(); }
    };
    const tool = a => { const e = a.p[N - 1], b = a.p[N - 5], an = -Math.PI / 2 + a.side * .16 + a.a + Math.sin(t * 1.3 + a.ph) * .06, l = S * .4; c.save(); c.translate(e[0], e[1]); c.rotate(an + Math.PI / 2); c.lineCap = 'round'; c.lineJoin = 'round';
      const shape = () => { c.beginPath(); if (a.kind === 'fork') { const w = l * .105; c.moveTo(-l * .025, l * .36); c.lineTo(-l * .02, -l * .38); c.quadraticCurveTo(-w * 1.25, -l * .44, -w * 1.2, -l * .6); c.lineTo(-w * 1.15, -l * .95); c.lineTo(-w * .75, -l * .95); c.lineTo(-w * .7, -l * .62); c.lineTo(-w * .22, -l * .62); c.lineTo(-w * .2, -l * .97); c.lineTo(w * .2, -l * .97); c.lineTo(w * .22, -l * .62); c.lineTo(w * .7, -l * .62); c.lineTo(w * .75, -l * .95); c.lineTo(w * 1.15, -l * .95); c.lineTo(w * 1.2, -l * .6); c.quadraticCurveTo(w * 1.25, -l * .44, l * .02, -l * .38); c.lineTo(l * .025, l * .36); } else { c.moveTo(-l * .028, l * .36); c.lineTo(-l * .03, -l * .3); c.lineTo(-l * .055, -l * .36); c.lineTo(-l * .055, -l * .98); c.quadraticCurveTo(l * .1, -l * .84, l * .085, -l * .36); c.lineTo(l * .03, -l * .3); c.lineTo(l * .028, l * .36); } c.closePath(); };
      shape(); c.strokeStyle = INK; c.lineWidth = Math.max(4, S * .026); c.stroke(); c.fillStyle = '#fff'; c.fill(); c.restore();
      const s = a.side, r = S * .055; c.lineCap = 'round'; for (const [w, col] of [[S * .05 + 4, AQ], [S * .042, INK]]) { c.beginPath(); c.moveTo(b[0], b[1]); c.quadraticCurveTo(e[0] - s * r * 1.4, e[1] + r * .8, e[0] - s * r, e[1]); c.quadraticCurveTo(e[0], e[1] - r * .9, e[0] + s * r, e[1] - r * .2); c.lineWidth = w; c.strokeStyle = col; c.stroke(); } };
    const hook = (a, w, h) => { const s = a.side, d = w * .035 + S * .062, y = h * .5, q = []; for (let i = 0; i < 5; i++) q.push([-s * d, y - w * (.20 - i * .045)]); for (let i = 0; i < 9; i++) { const n = Math.PI * (1 - i / 8); q.push([s * Math.cos(n) * d, y + w * .0 + Math.sin(n) * (w * .03 + S * .055)]); } for (let i = 1; i < 11; i++) { const f = i / 10, n = f * f * 4.2, R = (w * .03 + S * .045) * (1.25 - f * .6); q.push([s * (d + (1 - Math.cos(n)) * R * .9 * f), y - w * .15 * Math.min(1, f * 1.25) - Math.sin(n) * R * .5 * f]); } return q; };
    const plate = a => { const im = IM[a.k], w = a.r * 2 * a.z, h = w * AR[a.k], q = hook(a, w, h); c.save(); c.translate(a.x, a.y); c.rotate(a.a);
      c.fillStyle = 'rgba(12,60,72,.26)'; c.beginPath(); c.ellipse(w * .03, h * .1, w * .5, h * .5, 0, 0, TAU); c.fill(); arm(q, a, .3, .97);
      if (im.complete && im.naturalWidth) c.drawImage(im, -w / 2, -h / 2, w, h); else { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, 0, w / 2, h / 2, 0, 0, TAU); c.fill(); }
      c.beginPath(); c.rect(a.side > 0 ? 0 : -w, 0, w, h); c.clip(); arm(q, a, .3, .97); c.restore(); };
    const body = () => {
      const br = 1 + Math.sin(t * 1.7) * .018 + jolt * .06, w = .27 * S / br, h = .82 * S * br, y = by, st = Math.max(3, S * .02); c.save(); c.translate(bx, y); c.rotate(eye.x * .035); c.lineJoin = 'round';
      const f = Math.sin(t * 2.2) * .035 * S; const fin = s => { c.beginPath(); c.moveTo(s * w * .28, -h * 1.0); c.bezierCurveTo(s * w * 1.3, -h * 1.02 + f, s * (w * 1.95), -h * .84 + f, s * w * 1.7, -h * .68 + f); c.bezierCurveTo(s * w * 1.35, -h * .6 + f * .4, s * w * .9, -h * .52, s * w * .62, -h * .5); c.closePath(); c.strokeStyle = AQ; c.lineWidth = st; c.stroke(); c.fillStyle = INK; c.fill(); c.strokeStyle = '#8fdbe5'; c.lineWidth = Math.max(1, S * .0045); for (let i = 0; i < 6; i++) { const g = i / 5; c.beginPath(); c.moveTo(s * w * (.6 + g * .08), -h * (.92 - g * .34)); c.quadraticCurveTo(s * w * 1.1, -h * (.9 - g * .27) + f * .6, s * w * (1.42 + Math.sin(g * 3) * .2), -h * (.89 - g * .2) + f); c.stroke(); } }; fin(-1); fin(1);
      c.beginPath(); c.moveTo(0, -h * 1.2); c.bezierCurveTo(w * .5, -h * 1.08, w * .98, -h * .72, w * .94, -h * .34); c.bezierCurveTo(w * .92, -h * .22, w * .78, -h * .2, w * .8, -h * .13); c.bezierCurveTo(w * 1.34, -h * .1, w * 1.36, h * .06, w * .98, h * .1); c.quadraticCurveTo(0, h * .2, -w * .98, h * .1); c.bezierCurveTo(-w * 1.36, h * .06, -w * 1.34, -h * .1, -w * .8, -h * .13); c.bezierCurveTo(-w * .78, -h * .2, -w * .92, -h * .22, -w * .94, -h * .34); c.bezierCurveTo(-w * .98, -h * .72, -w * .5, -h * 1.08, 0, -h * 1.2); c.closePath(); c.strokeStyle = AQ; c.lineWidth = st; c.stroke(); c.fillStyle = INK; c.fill();
      // working lines, as in a tattoo sheet
      c.strokeStyle = '#8fdbe5'; c.lineCap = 'round'; c.lineWidth = Math.max(1.2, S * .006); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * w * .12, -h * 1.08); c.bezierCurveTo(s * w * .5, -h * .95, s * w * .78, -h * .68, s * w * .76, -h * .38); c.stroke(); for (let i = 0; i < 9; i++) { const g = i / 8, x = s * w * (.72 - g * .06), yy = -h * (.42 + g * .36); c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x - s * w * .18, yy + h * .012, x - s * w * (.34 - g * .16), yy + h * .035); c.stroke(); } }
      c.fillStyle = AQ; for (let i = 0; i < 15; i++) { const g = (i * .618) % 1, x = Math.sin(i * 2.4) * w * .36 * (1 - g * .5), yy = -h * (.36 + g * .62); c.beginPath(); c.arc(x, yy, S * (.006 + (i % 3) * .004), 0, TAU); c.fill(); }
      c.beginPath(); c.moveTo(-w * .78, -h * .24); c.quadraticCurveTo(0, -h * .16, w * .78, -h * .24); c.stroke();
      for (const s of [-1, 1]) { const X = s * w * .8, Y = -h * .015, r = w * .36, sh = blink > 0 ? .08 : 1; c.save(); c.translate(X, Y); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, 0, r, r * sh, 0, 0, TAU); c.fill(); if (sh === 1) { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip(); const px = eye.x * r * .42, py = eye.y * r * .42; c.fillStyle = '#e29ad0'; c.beginPath(); c.arc(px, py, r * .7, 0, TAU); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(px, py, r * (.42 + jolt * .15), 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(px - r * .16, py - r * .18, r * .13, 0, TAU); c.fill(); } c.restore(); c.strokeStyle = '#8fdbe5'; c.beginPath(); c.arc(X, Y, r * 1.2, s > 0 ? -2.2 : -2.6, s > 0 ? -.5 : -.95); c.stroke(); }
      c.restore();
    };
    const draw = () => {
      c.fillStyle = AQ; c.fillRect(0, 0, W, H);
      // sunburst rays behind it
      c.save(); c.translate(bx, by - S * .3); c.rotate(t * .02); c.fillStyle = 'rgba(255,255,255,.13)'; const R = Math.hypot(W, H); for (let i = 0; i < 18; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R, i * TAU / 18, (i + .5) * TAU / 18); c.closePath(); c.fill(); } c.restore();
      const z = plates.map(a => { const g = front === a.k || (grab && grab.a === a) ? a.zf : front >= 0 ? .86 : 1; a.z = a.z === undefined || calm ? g : a.z + (g - a.z) * .13; return a; });
      for (const a of arms) if (a.kind !== 'plate') arm(a.p, a, 0, 1); tool(arms[0]); tool(arms[1]);
      const order = z.slice().sort((a, b) => a.z - b.z); for (const a of order) arm(a.p, a, 0, .9); body(); for (const a of order) plate(a);
      c.fillStyle = INK; for (const b of ink) { c.beginPath(); c.arc(b.x, b.y, b.r * Math.min(1, b.l * 2.4), 0, TAU); c.fill(); }
    };
    const frame = n => { raf = 0; const dt = Math.min(.033, (n - last) / 1000 || .016); last = n; t += dt; sim(dt / 2); sim(dt / 2); draw(); if (seen && !document.hidden) raf = requestAnimationFrame(frame); };
    const settle = () => { for (let i = 0; i < 260; i++) sim(.016); draw(); };
    const wake = () => { if (calm) { if (W) settle(); return; } if (!raf && W && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const under = (x, y) => plates.slice().sort((a, b) => b.z - a.z).find(a => Math.hypot((x - a.x) / (a.r * a.z), (y - a.y) / (a.r * a.z * AR[a.k])) < 1.08);
    const onBody = (x, y) => Math.abs(x - bx) < S * .36 && y > by - S * 1 && y < by + S * .12;
    const squirt = () => { jolt = 1; blink = 0; if (calm) return; for (let i = 0; i < 90; i++) { const a = Math.PI / 2 + (Math.random() - .5) * 2.7, v = S * (.2 + Math.random() * Math.random() * 3.4); ink.push({ x: bx, y: by + S * .1, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: S * (.015 + Math.random() * .05), g: S * (.03 + Math.random() * Math.random() * .3), l: .7 + Math.random() * .9 }); } wake(); };
    const serve = k => { front = front === k ? -1 : k; $('#serve').textContent = front < 0 ? 'Serve me a plate' : 'Next plate'; if (front >= 0) { eye.tx = 0; eye.ty = .9; } else eye.ty = 0; wake(); };
    const xy = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    let from = null;
    cv.addEventListener('pointerdown', e => { if (e.button) return; const [x, y] = xy(e), a = under(x, y); from = [x, y, 0]; if (a && !calm) { grab = { a, x: a.x, y: a.y, ox: a.x - x, oy: a.y - y }; cv.classList.add('drag'); try { cv.setPointerCapture(e.pointerId); } catch (_) {} } });
    cv.addEventListener('pointermove', e => { const [x, y] = xy(e); eye.tx = Math.max(-1, Math.min(1, (x - bx) / (S * 1.1))); eye.ty = Math.max(-1, Math.min(1, (y - by) / (S * .9))); if (from) from[2] = Math.max(from[2], Math.hypot(x - from[0], y - from[1])); if (grab) { const q = grab.a.r * 1.4; grab.x = Math.max(rx0 + q * .8, Math.min(W - q * .4, x + grab.ox)); grab.y = Math.max(ry0 + q * .7, Math.min(H - q * .4, y + grab.oy)); } });
    const drop = ok => { if (!from) return; const g = grab, f = from; grab = from = null; cv.classList.remove('drag'); if (!ok || f[2] > 9) return; const a = g ? g.a : under(f[0], f[1]); if (a) serve(a.k); else if (onBody(f[0], f[1])) squirt(); else if (front >= 0) serve(front); };
    cv.addEventListener('pointerup', () => drop(true)); cv.addEventListener('pointercancel', () => drop(false));
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && e.target !== cv) { const [x, y] = xy(e); if (y > -100 && y < H) { eye.tx = Math.max(-1, Math.min(1, (x - bx) / (S * 1.4))); eye.ty = Math.max(-1, Math.min(1, (y - by) / S)); } } }, { passive: true });
    $('#serve').addEventListener('click', () => serve((front + 1) % 4)); $('#poke').addEventListener('click', () => { squirt(); if (calm) settle(); });
    new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(hero); document.addEventListener('visibilitychange', wake);
    addEventListener('resize', () => { size(false); if (calm) settle(); else if (!raf) draw(); }); document.fonts?.ready.then(() => { size(false); if (calm) settle(); });
    size(true); for (let i = 0; i < 90; i++) sim(.016); draw(); wake();
  }

  // weekly specials
  const days = $$('.days button'), deal = $('.deal');
  days.forEach(b => b.addEventListener('click', () => { days.forEach(q => q.setAttribute('aria-pressed', q === b)); const s = document.createElement('span'); s.textContent = b.dataset.t; s.className = b.dataset.t.length < 25 ? 'big' : ''; deal.replaceChildren(s); }));
  const today = new Date().getDay() - 2; if (days[today]) days[today].click();

  // reviews
  const names = $$('.who button'), quotes = $$('.quotes blockquote'); let kick = 0;
  names.forEach((b, i) => b.addEventListener('click', () => { names.forEach(q => q.setAttribute('aria-pressed', q === b)); quotes.forEach((q, j) => { q.hidden = j !== i; }); kick = 1; }));

  // the mermaid swims: their drawing, moved in thin slices
  const mer = $('.mer'), mi = $('img', mer), mc = $('canvas', mer), m = mc.getContext('2d');
  if (m && !calm) {
    let on = false, r = 0, tm = 0, l = 0, pull = 0, want = 0;
    const paint = n => { r = 0; const dt = Math.min(.04, (n - l) / 1000 || .016); l = n; tm += dt * (1 + kick * 2.5); kick *= Math.exp(-dt * 1.2); pull += (want - pull) * dt * 3; const w = mc.clientWidth, h = mc.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (mc.width !== Math.round(w * d)) { mc.width = Math.round(w * d); mc.height = Math.round(h * d); } m.setTransform(d, 0, 0, d, 0, 0); m.clearRect(0, 0, w, h); const iw = w / 1.28, x0 = (w - iw) / 2, st = 2; for (let y = 0; y < h; y += st) { const f = y / h, dx = Math.sin(f * 5.2 - tm * 1.9) * iw * (.012 + f * f * .075) * (1 + kick) + pull * (1 - f) * iw * .05; m.drawImage(mi, 0, f * mi.naturalHeight, mi.naturalWidth, st / h * mi.naturalHeight + .5, x0 + dx, y + Math.sin(tm * .9) * 0, iw, st + .4); } mer.classList.add('live'); if (on && !document.hidden) r = requestAnimationFrame(paint); };
    const go = () => { if (on && !r && !document.hidden && mi.complete && mi.naturalWidth) { l = performance.now(); r = requestAnimationFrame(paint); } };
    mi.addEventListener('load', go); new IntersectionObserver(e => { on = e[0].isIntersecting; go(); }, { rootMargin: '80px' }).observe(mer); document.addEventListener('visibilitychange', go); $('.rev').addEventListener('pointermove', e => { const q = mer.getBoundingClientRect(); want = Math.max(-1, Math.min(1, (e.clientX - q.left - q.width / 2) / q.width)); });
  }

  // preview form: shows the notice only
  const form = $('form'), msg = $('.msg');
  form.addEventListener('submit', e => { e.preventDefault(); const f = form.elements.e, v = f.value.trim(), ok = /^\S+@\S+\.\S+$/.test(v); f.toggleAttribute('aria-invalid', false); if (!ok) { f.setAttribute('aria-invalid', 'true'); msg.textContent = v ? 'Please check the email address.' : 'Please add your email address.'; f.focus(); return; } msg.innerHTML = 'This is a design preview. Please contact Salt Fish Restaurant at <a href="tel:+19107071225">910-707-1225</a>.'; });
})();
