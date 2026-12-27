// The rink: a mirror ball you spin, its dots of light, and a pair of skates doing laps. Plain canvas, no graphics card needed.
(() => {
  const hero = document.getElementById('hero'), cv = document.getElementById('rink');
  if (!hero || !cv || !cv.getContext) return;
  const g = cv.getContext('2d', { alpha: false }), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w | 0); c.height = Math.max(1, h | 0); return c; };
  const IDLE = .16, MAX = 1.2, TAU = Math.PI * 2, CY = .35, ZB = 8.5, XW = 4.3, YC = 3.5, AX = 1.12, BZ = 1.75, CZ = 4.05;
  const cl = (x, a, b) => x < a ? a : x > b ? b : x, ss = (a, b, x) => { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const isSmall = () => hero.clientWidth < 760 || hero.clientWidth < hero.clientHeight * 1.1;
  // lap path, even steps along its length
  const P = [], D = [0]; for (let i = 0; i <= 720; i++) { const t = TAU * i / 720; P.push([AX * Math.sin(t), CZ - BZ * Math.cos(t)]); if (i) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); }
  const LEN = D[720];
  function at(s) { const d = (s - Math.floor(s)) * LEN; let a = 0, b = 720; while (b - a > 1) { const m = (a + b) >> 1; D[m] <= d ? a = m : b = m; } const f = (d - D[a]) / (D[b] - D[a]); return [P[a][0] + (P[b][0] - P[a][0]) * f, P[a][1] + (P[b][1] - P[a][1]) * f]; }

  const LAMPS = [ // position, colour
    { p: [-3.4, 3.3, 1.2], c: [255, 246, 226] }, { p: [3.6, 3.2, 1.6], c: [255, 122, 160] },
    { p: [3.2, 3.3, 7.2], c: [255, 214, 92] }, { p: [-3.4, 3.3, 7.0], c: [98, 232, 214] }];
  const dotSprite = LAMPS.map(l => { const c = mk(64, 64), x = c.getContext('2d'), G = x.createRadialGradient(32, 32, 0, 32, 32, 32), k = l.c.join(','); G.addColorStop(0, `rgba(${k},1)`); G.addColorStop(.52, `rgba(${k},.88)`); G.addColorStop(.74, `rgba(${k},.34)`); G.addColorStop(1, `rgba(${k},0)`); x.fillStyle = G; x.fillRect(0, 0, 64, 64); return c; });
  const star = (() => { const c = mk(128, 128), x = c.getContext('2d'); x.translate(64, 64); let G = x.createRadialGradient(0, 0, 0, 0, 0, 30); G.addColorStop(0, 'rgba(255,255,255,1)'); G.addColorStop(.25, 'rgba(255,250,240,.55)'); G.addColorStop(1, 'rgba(255,240,255,0)'); x.fillStyle = G; x.fillRect(-64, -64, 128, 128); for (let i = 0; i < 4; i++) { const L = i % 2 ? 34 : 62; G = x.createLinearGradient(0, 0, L, 0); G.addColorStop(0, 'rgba(255,255,255,.95)'); G.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = G; for (let k = 0; k < 2; k++) { x.beginPath(); x.moveTo(0, -2.1); x.lineTo(L, 0); x.lineTo(0, 2.1); x.fill(); x.rotate(Math.PI); } x.rotate(Math.PI / 4); } return c; })();

  let W = 0, H = 0, k = 1, f = 1, fp = 1, cx = 0, hy = 0, small = false, B = {}, bg, lb, lg, litS, mask, haze, shine, sk, sg, ft, fg, tiles = [], dots = [], im = {}, tab = [], F0 = 1300;
  let eco = 1, slow = 0, seen = 0, ang = .4, om = calm ? 0 : IDLE, sp = 0, s = .02, dragging = false, playing = !calm, ready = false, raf = 0, last = 0, spun = 0;

  function layout() {
    const r = hero.getBoundingClientRect(); W = Math.round(r.width); H = Math.round(r.height); small = isSmall();
    k = Math.min(devicePixelRatio || 1, small ? 2 : 1.25); if (W * k > 2000) k = 2000 / W; k *= eco;
    cx = W / 2;
    if (small) { hy = H * (H < 600 ? .555 : .61); f = W * 1.23; fp = Math.max(W * 1.36, hy / .85, (H - hy) / .55); }
    else { hy = H * .575; f = Math.max(W * .98, hy / .335, (H - hy) / .335, W * .77); fp = f; cx = W * .60; }
    const R = small ? Math.min(W * .175, H * .098) : Math.min(H * .185, W * .115), bx = small ? W - 22 - Math.min(W * .175, H * .098) : W * .79, by = small ? H * (H < 600 ? .455 : .425) : H * .30, Z = 3.9;
    B = { x: bx, y: by, R, Z, X: (bx - cx) / f * Z, Y: CY + (hy - by) / f * Z, r: R / f * Z };
    cv.width = W * k; cv.height = H * k;
    // still background at screen size
    const d = small ? im.darkM : im.dark, l = small ? im.litM : im.lit, U = small ? .38 : .66, V = small ? .86 : .34, S = small ? 1.42 : .68;
    const put = (x, i, q) => { x.imageSmoothingQuality = 'high'; x.drawImage(i, (cx - U * fp) * q, (hy - V * fp) * q, U * 2 * fp * q, S * fp * q); };
    bg = mk(cv.width, cv.height); let x = bg.getContext('2d'); x.fillStyle = '#160a26'; x.fillRect(0, 0, bg.width, bg.height); put(x, d, k);
    const q = small ? .75 : .5; lb = mk(W * q, H * q); lb.q = q; lg = lb.getContext('2d'); litS = mk(lb.width, lb.height); x = litS.getContext('2d'); x.fillStyle = '#5a3a80'; x.fillRect(0, 0, litS.width, litS.height); put(x, l, q); x.globalCompositeOperation = 'lighter'; x.fillStyle = 'rgba(120,96,150,.55)'; x.fillRect(0, 0, litS.width, hy * q); x.fillStyle = 'rgba(70,50,40,.5)'; x.fillRect(0, hy * q, litS.width, litS.height);
    // lamp beams meeting at the ball, painted once, with the cord
    x = bg.getContext('2d'); x.setTransform(k, 0, 0, k, 0, 0); x.globalCompositeOperation = 'lighter';
    [[-.52, -.55, 0], [.42, -.62, 1], [.12, -.7, 2]].forEach(([ax, ay, c]) => { const sx = bx + ax * H * 1.5, sy = by + ay * H * 1.3, a = Math.atan2(by - sy, bx - sx) + Math.PI / 2, G = x.createLinearGradient(sx, sy, bx, by), K = LAMPS[c].c.join(','); G.addColorStop(0, `rgba(${K},.16)`); G.addColorStop(1, `rgba(${K},.05)`); x.fillStyle = G; for (const m of [1, .72, .45]) { x.beginPath(); x.moveTo(sx + Math.cos(a) * 9 * m, sy + Math.sin(a) * 9 * m); x.lineTo(bx + Math.cos(a) * R * m, by + Math.sin(a) * R * m); x.lineTo(bx - Math.cos(a) * R * m, by - Math.sin(a) * R * m); x.lineTo(sx - Math.cos(a) * 9 * m, sy - Math.sin(a) * 9 * m); x.fill(); } });
    let G = x.createRadialGradient(bx, by, R * .8, bx, by, R * 3.2); G.addColorStop(0, 'rgba(190,140,255,.22)'); G.addColorStop(1, 'rgba(120,60,220,0)'); x.fillStyle = G; x.fillRect(bx - R * 4, by - R * 4, R * 8, R * 8);
    x.globalCompositeOperation = 'source-over'; x.strokeStyle = '#0c0616'; x.lineWidth = Math.max(2, R * .035); x.beginPath(); x.moveTo(bx, -5); x.lineTo(bx, by - R); x.stroke(); x.strokeStyle = 'rgba(214,180,255,.5)'; x.lineWidth = 1; x.beginPath(); x.moveTo(bx + R * .012, -5); x.lineTo(bx + R * .012, by - R); x.stroke();
    x.fillStyle = '#b9b3c9'; x.beginPath(); x.roundRect(bx - R * .13, by - R * 1.09, R * .26, R * .12, 3); x.fill(); x.fillStyle = 'rgba(20,8,36,.45)'; x.fillRect(bx + R * .03, by - R * 1.09, R * .1, R * .12);
    // keep the dots quieter behind the words
    const h = document.getElementById('words').getBoundingClientRect(); mask = mk(lb.width, lb.height); x = mask.getContext('2d'); x.filter = `blur(${26 * q}px)`; x.fillStyle = 'rgba(0,0,0,.74)'; x.fillRect((h.left - r.left - 30) * q, (h.top - r.top - 10) * q, (h.width + 44) * q, (h.height + 16) * q);
    whirl = null;
    // glassy shading over the ball
    shine = mk(R * 2 * k + 4, R * 2 * k + 4); x = shine.getContext('2d'); const c = R * k + 2; G = x.createRadialGradient(c - c * .3, c - c * .36, c * .1, c, c, c); G.addColorStop(0, 'rgba(255,255,255,.16)'); G.addColorStop(.45, 'rgba(255,255,255,0)'); G.addColorStop(.78, 'rgba(24,6,50,.26)'); G.addColorStop(1, 'rgba(14,4,34,.80)'); x.fillStyle = G; x.beginPath(); x.arc(c, c, R * k, 0, TAU); x.fill();
    sk = mk(660 * f / 1300 * k + 40, 700 * f / 1300 * k + 40); sg = sk.getContext('2d'); ft = mk(460 * f / 1300 * k + 30, 640 * f / 1300 * k + 30); fg = ft.getContext('2d');
    // mirror tiles; every other one in every other row also throws a dot
    tiles = []; dots = []; const rows = small ? 17 : 23, nn = small ? 34 : 46; let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < rows; i++) { const la0 = -Math.PI / 2 + Math.PI * i / rows, la1 = la0 + Math.PI / rows, la = (la0 + la1) / 2, n = Math.max(5, Math.round(nn * Math.cos(la))), off = rnd() * TAU;
      for (let j = 0; j < n; j++) tiles.push({ la, lo: off + TAU * j / n, a0: la0 + .012, a1: la1 - .012, w: Math.PI / n * .93, jy: (rnd() - .5) * .085, jx: (rnd() - .5) * .085, t: .8 + rnd() * .35 });
    }
    const dr = 13; for (let i = 0; i < dr; i++) { const la = -1.22 + 2.44 * i / (dr - 1), n = Math.max(4, Math.round(15 * Math.cos(la))), off = i * 1.9; for (let j = 0; j < n; j++) dots.push({ y: Math.sin(la), c: Math.cos(la), lo: off + TAU * j / n, a: .62 + .38 * rnd(), beam: rnd() < .07 }); }
    // phones show a narrow slice of floor: extra mirrors aimed at the boards in front
    if (small) for (let i = 0; i < 9; i++) { const la = -1.0 + i * .105, n = 13; for (let j = 0; j < n; j++) dots.push({ y: Math.sin(la), c: Math.cos(la), lo: i * 2.4 + TAU * j / n, a: .6 + .4 * rnd(), near: true }); }
  }
  // the ball as the eye sees it when it spins fast: tiles melt into soft bands
  let whirl = null;
  function makeWhirl() {
    const n = Math.round(B.R * k), c = mk(n * 2, n * 2), x = c.getContext('2d'), I = x.createImageData(n * 2, n * 2), h = Math.hypot(B.X, B.Y - CY, B.Z), vx = B.X / h, vy = (B.Y - CY) / h, vz = B.Z / h, o = [0, 0, 0, 0];
    for (let j = 0; j < n * 2; j++) for (let i = 0; i < n * 2; i++) { const X = (i + .5) / n - 1, Y = 1 - (j + .5) / n, q = X * X + Y * Y; if (q > 1) continue; let R = 0, G = 0, b = 0; const cl0 = Math.sqrt(1 - Y * Y), l0 = Math.asin(cl(X / cl0, -1, 1)); const Yr = Math.sin((Math.floor((Math.asin(Y) / Math.PI + .5) * (small ? 17 : 23)) + .5) / (small ? 17 : 23) * Math.PI - Math.PI / 2); for (let m = -3; m <= 3; m++) { const lo = l0 + m * .055, y = cl(Yr, -.999, .999), c1 = Math.sqrt(1 - y * y), nx = Math.sin(lo) * c1, nz = -Math.cos(lo) * c1, d = 2 * (vx * nx + vy * y + vz * nz); look(vx - d * nx, vy - d * y, vz - d * nz, o); R += Math.min(255, o[0]); G += Math.min(255, o[1]); b += Math.min(255, o[2]); }
      const p = (j * n * 2 + i) * 4, rw = (Math.asin(Y) / Math.PI + .5) * (small ? 17 : 23), fr = Math.abs(rw - Math.round(rw)) * Math.PI * B.R * k / (small ? 17 : 23) * cl0, row = (.42 + .58 * cl(fr / (1.1 * k), 0, 1)) * (1.12 + .16 * Math.sin(Math.floor(rw) * 2.4)) * 1.12; I.data[p] = R / 7 * row + 8; I.data[p + 1] = G / 7 * row + 4; I.data[p + 2] = b / 7 * row + 10; I.data[p + 3] = 255 * cl((1 - Math.sqrt(q)) * n, 0, 1); }
    x.putImageData(I, 0, 0); whirl = c;
  }
  // what a mirror tile sees when it looks in direction (x,y,z)
  const LD = [];
  function look(x, y, z, o) {
    let r, gg, b; const up = ss(-.35, .8, y);
    if (y < 0) { const t = ss(0, -.75, y); r = 34 + 92 * t; gg = 16 + 46 * t; b = 58 - 8 * t; } else { r = 40 + 26 * up; gg = 18 + 8 * up; b = 74 + 46 * up; }
    const e = Math.exp(-Math.pow((y - .30) / .055, 2)); r += 210 * e; gg += 80 * e; b += 220 * e;
    const w = .02 + .10 * Math.sin(Math.atan2(x, z) * 2), b1 = Math.exp(-Math.pow((y - w) / .03, 2)), b2 = Math.exp(-Math.pow((y - w + .075) / .03, 2)); r += 120 * b1 + 26 * b2; gg += 94 * b1 + 98 * b2; b += 20 * b1 + 92 * b2;
    o[3] = 0; for (let i = 0; i < 4; i++) { const L = LD[i], d = x * L[0] + y * L[1] + z * L[2]; if (d > .86) { const h = ss(.86, .992, d), q = h * h * h * 1.2 + h * .10, c = LAMPS[i].c; r += c[0] * q; gg += c[1] * q; b += c[2] * q; if (d > .982) o[3] = Math.max(o[3], ss(.982, .9985, d)); } }
    o[0] = r; o[1] = gg; o[2] = b;
  }
  const o4 = [0, 0, 0, 0];
  function ball(ctx, X, Y, R, flip) {
    const vx = B.X / Math.hypot(B.X, B.Y - CY, B.Z), vy = (B.Y - CY) / Math.hypot(B.X, B.Y - CY, B.Z), vz = B.Z / Math.hypot(B.X, B.Y - CY, B.Z), gl = [];
    ctx.fillStyle = '#0d0718'; ctx.beginPath(); ctx.arc(X, Y, R, 0, TAU); ctx.fill();
    const v = ss(.17, .27, Math.abs(om)), jt = 1 - v, gap = 1 + .10 * v; ctx.fillStyle = v ? '#2a1842' : '#0d0718'; if (v) { ctx.beginPath(); ctx.arc(X, Y, R, 0, TAU); ctx.fill(); }
    for (const t of tiles) { const lo = t.lo + ang, cz = Math.cos(lo), cs = Math.cos(t.la), z = cs * cz; if (z < -.02) continue;
      // facing us is -z in the room, so the visible half has z > 0 here
      const a = lo - t.w * gap, b = lo + t.w * gap, c0 = Math.cos(t.a0), c1 = Math.cos(t.a1), s0 = Math.sin(t.a0) * flip, s1 = Math.sin(t.a1) * flip;
      const jl = lo + t.jx * jt, ja = t.la + t.jy * jt, nx = Math.sin(jl) * Math.cos(ja), ny = Math.sin(ja), nz = -Math.cos(jl) * Math.cos(ja), d = 2 * (vx * nx + vy * ny + vz * nz); look(vx - d * nx, vy - d * ny, vz - d * nz, o4);
      const m = 1 + (t.t - 1) * jt, e = 0; if (v) { const l = Math.max(o4[0], o4[1], o4[2]); if (l > 190) { const q = 1 - v * (1 - (190 + (l - 190) * .12) / l); o4[0] *= q; o4[1] *= q; o4[2] *= q; } } ctx.fillStyle = `rgb(${Math.min(255, o4[0] * m + e) | 0},${Math.min(255, o4[1] * m + e * .6) | 0},${Math.min(255, o4[2] * m + e) | 0})`;
      ctx.beginPath(); ctx.moveTo(X + Math.sin(a) * c0 * R, Y - s0 * R); ctx.lineTo(X + Math.sin(b) * c0 * R, Y - s0 * R); ctx.lineTo(X + Math.sin(b) * c1 * R, Y - s1 * R); ctx.lineTo(X + Math.sin(a) * c1 * R, Y - s1 * R); ctx.fill();
      if (o4[3] * jt > .2 && z > .2) gl.push([X + Math.sin(lo) * cs * R, Y - Math.sin(t.la) * flip * R, o4[3] * jt]);
    }
    if (v) { if (!whirl) makeWhirl(); const A = ctx.globalAlpha; ctx.globalAlpha = A * v * .97; ctx.save(); ctx.translate(X, Y); ctx.scale(1, flip); ctx.drawImage(whirl, -R, -R, R * 2, R * 2); ctx.restore(); ctx.globalAlpha = A; }
    return gl;
  }
  const sx = (x, z) => cx + x / z * f, sy = (y, z) => hy - (y - CY) / z * f;
  const hits = [];
  function light() {
    const q = lb.q, w = Math.abs(om), T = w ? (.74 + .55 * w) * ss(.18, .40, w) / w : 0; lg.setTransform(1, 0, 0, 1, 0, 0); lg.globalCompositeOperation = 'source-over'; lg.globalAlpha = 1; lg.fillStyle = '#000'; lg.fillRect(0, 0, lb.width, lb.height); lg.globalCompositeOperation = 'lighter'; hits.length = 0;
    for (const t of dots) { const lo = t.lo + ang, nx = Math.sin(lo) * t.c, nz = -Math.cos(lo) * t.c, ny = t.y;
      for (let i = 0; i < 4; i++) { const L = LD[i], c = nx * L[0] + ny * L[1] + nz * L[2]; if (c < .12) continue;
        const dx = 2 * c * nx - L[0], dy = 2 * c * ny - L[1], dz = 2 * c * nz - L[2]; let tm = 1e9, hit = 0;
        if (dy < -.02) { tm = -B.Y / dy; } if (dz > .02) { const u = (ZB - B.Z) / dz; if (u < tm) { tm = u; hit = 1; } } if (Math.abs(dx) > .02) { const u = ((dx > 0 ? XW : -XW) - B.X) / dx; if (u < tm) { tm = u; hit = 2; } } if (dy > .02 && (YC - B.Y) / dy < tm) continue; if (tm > 9) continue;
        const x = B.X + dx * tm, y = B.Y + dy * tm, z = B.Z + dz * tm; if (z < (small ? .62 : .75) || (t.near && (hit || z > 1.9))) continue;
        const X = sx(x, z), Y = sy(y, z); if (X < -120 || X > W + 120 || Y > H + 90) continue;
        const rr = .036 + .0125 * tm; let ax, ay, az, bx, by, bz, cosi;
        if (hit === 0) { const h = Math.hypot(dx, dz) || 1, ux = dx / h, uz = dz / h; cosi = Math.max(.26, -dy); const la = rr / cosi, sm = rr + w * T * Math.hypot(x - B.X, z - B.Z) * .5; ax = ux * la; ay = 0; az = uz * la; bx = -uz * sm; by = 0; bz = ux * sm; cosi = rr / sm; }
        else if (hit === 1) { const c2 = Math.max(.3, dz), sm = rr / c2 + w * T * (ZB - B.Z) * .5; ax = sm; ay = 0; az = 0; bx = 0; by = rr / Math.max(.45, Math.hypot(dy, dz)); bz = 0; cosi = rr / c2 / sm; }
        else { const c2 = Math.max(.3, Math.abs(dx)), sm = rr / c2 + w * T * XW * .5; ax = 0; ay = 0; az = sm; bx = 0; by = rr; bz = 0; cosi = rr / c2 / sm; }
        const z1 = Math.max(.6, z + az), z2 = Math.max(.6, z + bz), a = t.a * Math.pow(cosi, .62) * cl(1.5 - tm * .11, .5, 1) * (small ? 1 : ss(.5, 2.4, z) * .45 + .55) * (1 - .3 * ss(.5, 1.1, w));
        lg.setTransform((sx(x + ax, z1) - X) * q, (sy(y + ay, z1) - Y) * q, (sx(x + bx, z2) - X) * q, (sy(y + by, z2) - Y) * q, X * q, Y * q); lg.globalAlpha = a; lg.drawImage(dotSprite[i], -1, -1, 2, 2);
        if (t.beam && w < .5) hits.push([X, Y, i, a * (1 - w / .5)]);
      } }
    lg.setTransform(1, 0, 0, 1, 0, 0); lg.globalAlpha = 1;
  }
  // each foot on its own: two neighbouring poses, both placed at that foot's exact spot, melt into one another
  const mix = (a, b, m) => a + (b - a) * m;
  function foot(tab, u, X, Z) {
    const n = tab.length; let lo = n - 1; if (u >= tab[0][6] && u < tab[n - 1][6]) { lo = 0; let hi = n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; tab[m][6] <= u ? lo = m : hi = m; } }
    const A = tab[lo], C = tab[(lo + 1) % n], m = ((u - A[6] + 1) % 1) / ((C[6] - A[6] + 1) % 1), x = X + mix(A[10], C[10], m), z = Z + mix(A[11], C[11], m), y = mix(A[9], C[9], m), gx = sx(x, z), gy = sy(y, z);
    const put = t => { const q = f / F0 * t[8] / z; return { t, x: gx + (t[4] - t[7] / t[8] * F0) * q, y: gy + (t[5] - (CY - t[9]) / t[8] * F0) * q, w: t[2] * q, h: t[3] * q }; };
    return { z, p: [[put(A), 1 - m], [put(C), m]] };
  }
  function skates() {
    const u = s - Math.floor(s), [X, Z] = at(u), F = [foot(tab[0], u, X, Z), foot(tab[1], u, X, Z)].sort((a, b) => b.z - a.z), all = [...F[0].p, ...F[1].p].map(q => q[0]), x = Math.min(...all.map(o => o.x)), y = Math.min(...all.map(o => o.y));
    return { F, x, y, w: Math.max(...all.map(o => o.x + o.w)) - x, h: Math.max(...all.map(o => o.y + o.h)) - y, Z, u };
  }
  function trail(u0) {
    const n = 30, L = .22, A = cl(sp * 5, .3, 1);
    for (const [c, off] of [['98,232,214', .075], ['255,122,160', -.075]]) for (const [wd, op] of [[.050, .16], [.011, .8]]) { let p = null;
      for (let i = 0; i <= n; i++) { const v = u0 - L * i / n, [x, z] = at(v), [x2, z2] = at(v + .004), h = Math.hypot(x2 - x, z2 - z), nx = (z2 - z) / h, nz = -(x2 - x) / h, e = (o) => { const X = x + nx * o, Z = z + nz * o; return [sx(X, Z), sy(0, Z)]; }, q = [e(off - wd), e(off + wd)];
        if (p) { g.fillStyle = `rgba(${c},${(Math.pow(1 - i / n, 1.5) * ss(0, .14, i / n) * A * op).toFixed(3)})`; g.beginPath(); g.moveTo(...p[0]); g.lineTo(...p[1]); g.lineTo(...q[1]); g.lineTo(...q[0]); g.fill(); } p = q; } }
  }
  function draw() {
    for (let i = 0; i < 4; i++) { const p = LAMPS[i].p, x = p[0] - B.X, y = p[1] - B.Y, z = p[2] - B.Z, h = Math.hypot(x, y, z); LD[i] = [x / h, y / h, z / h]; }
    light(); const S = skates();
    // light that lands on the leather
    const iw = Math.ceil(S.w * k), ih = Math.ceil(S.h * k), sheet = small ? im.sheetS : im.sheet; sg.setTransform(1, 0, 0, 1, 0, 0); sg.globalCompositeOperation = 'source-over'; sg.globalAlpha = 1; sg.clearRect(0, 0, sk.width, sk.height);
    for (const F of S.F) { // melt the two poses first, then lay this foot over the other
      const ox = Math.min(F.p[0][0].x, F.p[1][0].x), oy = Math.min(F.p[0][0].y, F.p[1][0].y); fg.setTransform(1, 0, 0, 1, 0, 0); fg.globalCompositeOperation = 'source-over'; fg.clearRect(0, 0, ft.width, ft.height); fg.globalCompositeOperation = 'lighter';
      for (const [o, al] of F.p) if (al > .01) { fg.globalAlpha = al; fg.drawImage(sheet, o.t[0], o.t[1], o.t[2], o.t[3], (o.x - ox) * k, (o.y - oy) * k, o.w * k, o.h * k); } fg.globalAlpha = 1;
      sg.drawImage(ft, (ox - S.x) * k, (oy - S.y) * k);
    }
    sg.globalCompositeOperation = 'source-atop'; const sh = sg.createLinearGradient(0, ih * .38, 0, ih * .62); sh.addColorStop(0, 'rgba(28,8,58,.04)'); sh.addColorStop(1, 'rgba(28,8,58,.42)'); sg.fillStyle = sh; sg.fillRect(0, 0, iw, ih);
    const q = lb.q; lg.globalCompositeOperation = 'multiply'; lg.drawImage(litS, 0, 0);
    // haze: a few beams from the ball to where their dots land
    lg.globalCompositeOperation = 'lighter'; for (const [X, Y, i, a] of hits) { const G = lg.createLinearGradient(B.x * q, B.y * q, X * q, Y * q), c = LAMPS[i].c.join(','); G.addColorStop(0, `rgba(${c},${.20 * a})`); G.addColorStop(1, `rgba(${c},${.02 * a})`); lg.fillStyle = G; const d = Math.atan2(Y - B.y, X - B.x) + Math.PI / 2, e = (small ? 7 : 13) * q; lg.beginPath(); lg.moveTo(B.x * q, B.y * q); lg.lineTo(X * q + Math.cos(d) * e, Y * q + Math.sin(d) * e); lg.lineTo(X * q - Math.cos(d) * e, Y * q - Math.sin(d) * e); lg.fill(); }
    lg.globalCompositeOperation = 'source-over'; lg.drawImage(mask, 0, 0);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'copy'; g.drawImage(bg, 0, 0); g.globalCompositeOperation = 'lighter'; g.imageSmoothingQuality = 'low'; g.drawImage(lb, 0, 0, cv.width, cv.height);
    g.setTransform(k, 0, 0, k, 0, 0); trail(S.u);
    g.globalCompositeOperation = 'source-over';
    const ry = hy + (CY + B.Y) / B.Z * f; if (ry - B.R < H) { g.globalAlpha = .13; ball(g, B.x, ry, B.R, -1); g.globalAlpha = 1; }
    const gl = ball(g, B.x, B.y, B.R, 1); g.drawImage(shine, B.x - B.R - 2 / k, B.y - B.R - 2 / k, shine.width / k, shine.height / k);
    sg.globalAlpha = .12; sg.globalCompositeOperation = 'source-atop'; sg.drawImage(lb, S.x * q, (S.y - S.h * .1) * q, S.w * q, S.h * q, 0, 0, iw, ih);
    g.drawImage(sk, 0, 0, iw, ih, S.x, S.y, S.w, S.h);
    g.globalCompositeOperation = 'lighter'; gl.sort((a, b) => b[2] - a[2]); const cut = gl[4] ? gl[4][2] : 0; for (const [x, y, a1] of gl.slice(0, 4)) { const a = (a1 - cut) / (1 - cut + .001) * a1, z = B.R * (.22 + .42 * a); g.globalAlpha = a * .5; g.drawImage(star, x - z, y - z, z * 2, z * 2); } g.globalAlpha = 1;
  }
  // same speed across the screen on every monitor
  const pace = () => (.036 + .036 * Math.abs(om)) * Math.min(1, 1300 / f);
  function step(dt) {
    if (!dragging) { const idle = calm ? 0 : IDLE * (om < 0 ? -1 : 1); om += (idle - om) * (1 - Math.exp(-dt / 2.4)); ang += om * dt; }
    const want = calm ? 0 : pace(); sp += (want - sp) * (1 - Math.exp(-dt / .9)); s += sp * dt; spun += Math.abs(om) * dt;
  }
  function loop(t) { raf = 0; if (!playing || document.hidden || !on) { last = 0; return; } const dt = last ? Math.min(.05, (t - last) / 1000) : .016; if (last && ++seen > 20 && t - last < 400) { slow += ((t - last > 27) - slow) * .03; if (slow > .55 && eco > .6) { eco *= .8; slow = 0; seen = 0; layout(); } } last = t; step(dt); draw(); raf = requestAnimationFrame(loop); }
  const go = () => { if (ready && playing && !raf) { last = 0; raf = requestAnimationFrame(loop); } };
  let on = true; new IntersectionObserver(e => { on = e[0].isIntersecting; go(); }).observe(hero); document.addEventListener('visibilitychange', go);

  // spin it: drag anywhere on the rink, or press the button
  let px = 0, pt = 0;
  hero.addEventListener('pointerdown', e => { if (!ready || e.button || e.target.closest('a,button')) return; dragging = true; px = e.clientX; pt = e.timeStamp; om = 0; hero.setPointerCapture(e.pointerId); hero.classList.add('grab'); });
  hero.addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - px, dt = Math.max(8, e.timeStamp - pt) / 1000; px = e.clientX; pt = e.timeStamp; const v = cl(dx / (B.R * 2.2) / dt, -MAX, MAX); om += (v - om) * .35; ang += cl(dx / (B.R * 2.2), -MAX * dt, MAX * dt); if (!playing) draw(); if (Math.abs(om) > .8) hero.classList.add('spun'); });
  const up = () => { if (!dragging) return; dragging = false; hero.classList.remove('grab'); if (calm) om = 0; }; hero.addEventListener('pointerup', up); hero.addEventListener('pointercancel', up);
  const spin = document.getElementById('spin'), pause = document.getElementById('pause');
  spin.addEventListener('click', () => { if (calm) { ang += .5; draw(); return; } if (!playing) toggle(); om = cl(Math.abs(om) + 1.05, 0, MAX) * (om < 0 ? -1 : 1); });
  function toggle() { playing = !playing; pause.lastElementChild.textContent = playing ? 'Pause' : 'Play'; pause.classList.toggle('off', !playing); go(); } pause.addEventListener('click', toggle);

  const load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => 0) : Promise.resolve()).then(() => ok(i)); i.onerror = no; i.src = 'assets/' + u; });
  const sm0 = isSmall(); let gotBig = !sm0, gotSmall = sm0;
  const need = sm => Promise.all((sm ? ['dark-m.webp', 'lit-m.webp', 'skates-s.webp'] : ['dark.webp', 'lit.webp', 'skates.webp']).map(load)).then(a => { if (sm) [im.darkM, im.litM, im.sheetS] = a; else [im.dark, im.lit, im.sheet] = a; });
  const setTab = () => { const sm = isSmall(); tab = sm ? window.LAPS : window.LAP; F0 = sm ? 820 : 1300; };
  function fit() { const sm = isSmall(); if (sm ? !im.darkM : !im.dark) { need(sm).then(fit).catch(() => { }); return; } setTab(); layout(); draw(); }
  need(sm0).then(() => (document.fonts ? document.fonts.ready : 0)).then(() => { fit(); hero.classList.add('ready'); if (calm) pause.hidden = true; setTimeout(() => { ready = true; go(); }, 650); }).catch(() => { });
  let rt, lw = innerWidth, lh = hero.clientHeight; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (ready && (innerWidth !== lw || hero.clientHeight !== lh)) { lw = innerWidth; lh = hero.clientHeight; fit(); } }, 150); });
  window.__rink = { light, ball: () => ball(g, B.x, B.y, B.R, 1), trail: () => trail(s), get: () => ({ pace: pace(), eco, ang, om, sp, s, playing, ready, k, W, H }), set: o => { if ('ang' in o) ang = o.ang; if ('om' in o) om = o.om; if ('s' in o) s = o.s; draw(); }, stop: () => { if (playing) toggle(); }, tick: (n, dt) => { for (let i = 0; i < n; i++) step(dt || 1 / 60); draw(); } };
})();
