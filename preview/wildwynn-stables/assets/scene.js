// Rain or shine: a horse keeps trotting while you pull the weather across the sky.
// The scene is measured in metres. The horse is 7 m away and moves in 42 poses, each one the same distance along the ground.
(() => {
  const hero = document.getElementById('hero'), cv = document.getElementById('scene'), ctx = cv.getContext('2d');
  const words = [...document.querySelectorAll('[data-sky-set]')], pause = document.getElementById('pause');
  const POSES = 42, STEP = 17.9794 / 225, HORSE = 841 / 225, NEAR = 7, FAR = 16, FENCE = 21, BAY = 6, EYE = 1.6, EAVE = 4.5, SLOPE = .345;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)'), small = innerWidth < 700;
  const files = { horse: small ? 'horse-s' : 'horse', sun: 'sky-sun', storm: 'sky-rain', trees: 'trees', grass: 'grass', fence: 'fence', sand: 'sand', roof: 'roof', beam: 'beam', purlin: 'purlin', post: 'post', curtain: 'curtain' }, I = {};
  let c = ctx, W, H, k, D, hx, hy, gy, top, dark, CW, CH, ready = false, raf = 0, last = 0, acc = 0, n = 0, run = 0, clock = 0, playing = !reduce.matches, seen = true;
  let rain = 0, move = 0, edge = 99, from = 20, phase = 2, wet = 0, pull = 0;
  const R = (s => () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0, (s >>> 0) / 4294967296))(7);
  const drops = Array.from({ length: 420 }, () => [R(), R(), .6 + R() * .8]), specks = Array.from({ length: 300 }, () => [R() * 24, 3.4 + R() * 12, R()]), puffs = [];
  const pool = (z, w) => ({ x: R() * 40, z, w, r: Array.from({ length: 12 }, () => .78 + R() * .3), s: R() });
  const back = Array.from({ length: 13 }, (_, i) => ({ ...pool(17.2 + R() * 2.6, .7 + R() * 1.3), x: i * 3.1 + R() })), drip = Array.from({ length: 12 }, (_, i) => ({ ...pool(15 + R() * .7, .8 + R() * 1.1), x: i * 3.4 + R() * 1.4 }));
  const mod = (a, b) => (a % b + b) % b, lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), clamp = t => Math.max(0, Math.min(1, t));
  const X = (x, z) => hx + x * k * NEAR / z, Y = (y, z) => hy - (y - EYE) * k * NEAR / z, at = z => k * NEAR / z;
  const canvas = (w, h) => { const o = document.createElement('canvas'); o.width = w; o.height = h; return o; };
  const mk = canvas(2, 2), hb = canvas(2, 2), sb = canvas(2, 2), mir = canvas(2, 2), glow = canvas(256, 256);

  function size() {
    const r = hero.getBoundingClientRect(); D = Math.min(devicePixelRatio || 1, 1.5); W = r.width; H = r.height; cv.width = Math.round(W * D); cv.height = Math.round(H * D); ctx.setTransform(D, 0, 0, D, 0, 0);
    k = (W < 700 ? Math.min(W * .84, H * .62) : Math.min(W * .5, H * .86, 820)) / HORSE; gy = H - (W < 700 ? H * .20 : Math.max(H * .15, 104)); hy = gy - EYE * k; hx = W < 700 ? W * .5 : W * .56;
    for (top = 10; top > 3.2 && Y(EAVE + SLOPE * (FAR - top), top) > -40 - .5 * at(top); top -= .2); // carry the roof up past the top of the screen
    if (ready) draw();
  }
  function tile(im, off, y, h, w = im.width * h / im.height) { for (let x = -mod(off, w); x < W; x += w) c.drawImage(im, x, y, w + 1, h); }
  const progress = () => move ? clamp((from - edge) / (from + hx / at(FAR) + 4)) : 0, soft = () => Math.max(200, W * .3), frontX = () => lerp(W * 1.12, -W * .5, progress());
  const side = () => move ? (rain ? -1 : 1) : rain ? 1 : 0; // which side of `edge` is roofed: 1 right, -1 left, 0 no roof in view
  const wetSide = f => { if (!move) return f(); const x = frontX() + soft() * .45; c.save(); c.beginPath(); rain ? c.rect(-60, -10, x + 60, H + 20) : c.rect(x, -10, W + 60 - x, H + 20); c.clip(); f(); c.restore(); };

  function sky(im) { const h = hy + 30; tile(im, run * 3, 0, h, Math.max(im.width * h / im.height, W * 1.05)); }
  function front() {
    const x = frontX(), q = .5, h = hy + 30, w = Math.ceil(W * q), g = Math.ceil(h * q), m = mk.getContext('2d'); if (mk.width !== w || mk.height !== g) { mk.width = w; mk.height = g; }
    m.setTransform(q, 0, 0, q, 0, 0); m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, W, h); c = m; sky(rain ? I.sun : I.storm); c = ctx;
    const G = m.createLinearGradient(x, h * .5, x + soft(), h * .5 - soft() * .35); G.addColorStop(0, 'rgba(0,0,0,0)'); G.addColorStop(.3, 'rgba(0,0,0,.22)'); G.addColorStop(.7, 'rgba(0,0,0,.8)'); G.addColorStop(1, '#000');
    m.globalCompositeOperation = 'destination-in'; m.fillStyle = G; m.fillRect(0, 0, W, h); c.drawImage(mk, 0, 0, W, h);
  }
  function floor() { // outline of the dry ground under the roof
    const s = side(); if (!s) return; const f = X(edge, FAR), e = X(edge, 2.2), y0 = Y(0, FAR), y1 = Y(0, 2.2); s > 0 ? (c.moveTo(f, y0), c.lineTo(1e5, y0), c.lineTo(1e5, y1), c.lineTo(e, y1)) : (c.moveTo(f, y0), c.lineTo(-1e5, y0), c.lineTo(-1e5, y1), c.lineTo(e, y1)); c.closePath();
  }
  function sand() {
    const y0 = Y(0, FENCE), im = I.sand, st = W < 700 ? 4 : 3;
    for (let y = y0; y < H; y += st) {
      const z = EYE * k * NEAR / (y + st / 2 - hy), v = Math.min(.985, (y - y0) / (H - y0)), w = im.width * lerp(.55, 1.25, v);
      for (let x = -mod(run * at(z), w); x < W; x += w) c.drawImage(im, 0, v * im.height, im.width, Math.max(1, st * im.height / (H - y0)), x, y, w + 1, st + .6);
    }
    if (wet > .01) { // open ground darkens drop by drop, then all over; the covered footing stays dry
      c.save(); c.beginPath(); c.rect(-10, y0, W + 20, H - y0 + 10); floor(); c.clip('evenodd');
      const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, `rgba(66,38,36,${.50 * wet})`); g.addColorStop(1, `rgba(74,36,24,${.42 * wet})`); c.fillStyle = g; c.fillRect(0, y0, W, H - y0);
      if (wet < .95) { c.fillStyle = `rgba(84,42,28,${.5 * Math.sin(Math.PI * wet)})`; c.beginPath(); for (const [x, z, a] of specks) if (a < wet * 1.6) { const px = X(mod(x - run, 24) - 12, z), py = Y(0, z), q = .026 * at(z) * (.6 + a); c.moveTo(px + q * 1.6, py); c.ellipse(px, py, q * 1.6, q * .5, 0, 0, 7); } c.fill(); }
      c.restore();
    }
  }
  function water(list, amount, base = 0) { // base: mirror from the foot of the posts instead of the horizon
    if (amount < .04) return;
    const low = Math.ceil((base || Y(0, FENCE)) + 8), mw = Math.ceil(W / 2), mh = Math.ceil(low / 2); if (mir.width !== mw || mir.height !== mh) { mir.width = mw; mir.height = mh; }
    const m = mir.getContext('2d'); m.globalCompositeOperation = 'copy'; m.drawImage(cv, 0, 0, W * D, low * D, 0, 0, W / 2, low / 2); // one half-size copy feeds every puddle
    for (const p of list) {
      const z = p.z, px = X(mod(p.x - run, 40) - 20, z), py = Y(0, z), rx = p.w * at(z) * Math.min(1, .25 + amount), ry = Math.max(2, rx * .15); if (px + rx < 0 || px - rx > W) continue;
      const path = (sx, sy, dy) => { c.beginPath(); for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2, b = (i + 1) / 12 * Math.PI * 2, r = p.r[i % 12], q = p.r[(i + 1) % 12], x1 = px + Math.cos(a) * r * rx * sx, y1 = py + dy + Math.sin(a) * r * ry * sy, x2 = px + Math.cos(b) * q * rx * sx, y2 = py + dy + Math.sin(b) * q * ry * sy; i ? c.quadraticCurveTo(x1, y1, (x1 + x2) / 2, (y1 + y2) / 2) : c.moveTo((x1 + x2) / 2, (y1 + y2) / 2); } };
      c.fillStyle = `rgba(60,32,26,${.22 * amount})`; path(1.12, 1.4, 1); c.fill(); path(1.05, 1.18, .5); c.fill();
      c.save(); path(1, 1, 0); c.clip(); c.globalAlpha = Math.min(1, amount * 1.2);
      const y0 = Math.max(0, py - ry), y1 = py + ry, q = base ? 3 : 2.6, s1 = base ? base - (y0 - base) * q - 4 : hy - (y0 - hy) * q + 40, s0 = Math.max(0, s1 - (y1 - y0) * q), l = Math.max(0, px - rx), r = Math.min(W, px + rx); // mirror of what stands above the horizon
      c.translate(0, y1); c.scale(1, -1); if (r > l && s1 > s0) c.drawImage(mir, l / 2, s0 / 2, (r - l) / 2, (s1 - s0) / 2, l, 0, r - l, y1 - y0); c.scale(1, -1); c.translate(0, -y1);
      c.fillStyle = base ? 'rgba(150,176,190,.42)' : 'rgba(196,216,224,.20)'; c.fillRect(l, y0, r - l, y1 - y0); c.fillStyle = 'rgba(240,248,250,.34)'; c.fillRect(l, y0, r - l, Math.max(1, ry * .22));
      c.lineWidth = 1; for (let i = 0; i < 3; i++) { const t = mod(clock * 1.5 + p.s + i / 3, 1), j = Math.floor(clock * 1.5 + p.s + i / 3) * 7 + i * 3, x = px + Math.sin(j * 2.4) * rx * .7, y = py + Math.cos(j * 1.7) * ry * .5, w = 2 + .34 * at(z) * t; c.strokeStyle = `rgba(244,250,252,${.9 * (1 - t) * amount})`; c.beginPath(); c.ellipse(x, y, w, Math.max(.6, w * .26), 0, 0, 7); c.stroke(); }
      c.restore();
    }
  }
  function strip(im, x0, y0, x1, y1, ax, ay, u0, u1) { // lay a painted strip between two points, `ax, ay` thick
    c.save(); c.transform((x1 - x0) / (u1 - u0), (y1 - y0) / (u1 - u0), ax / im.height, ay / im.height, x0, y0); c.drawImage(im, u0, 0, u1 - u0, im.height, 0, 0, u1 - u0 + 1.5, im.height); c.restore();
  }
  function arena() {
    const s = side(); if (!s) return; const lim = Math.max(hx, W - hx) / at(FAR) + BAY, a = s > 0 ? Math.max(edge, -lim - 9) : -lim - 9, b = s > 0 ? lim + 9 : Math.min(edge, lim + 9); if (a >= b) return;
    const h = z => EAVE + SLOPE * (FAR - z), l = X(a, FAR), r = X(b, FAR), ye = Y(EAVE, FAR), y0 = Y(0, FAR);
    c.save(); c.beginPath(); floor(); c.clip(); const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, 'rgba(34,26,44,.40)'); g.addColorStop(.3, 'rgba(34,26,44,.24)'); g.addColorStop(1, 'rgba(34,26,44,.34)'); c.fillStyle = g; c.fillRect(-10, y0, W + 20, H);
    const first = mod(edge, BAY), xs = []; for (let x = first - Math.ceil(lim / BAY + 1) * BAY; x < lim + BAY; x += BAY) if (x >= a - .01 && x <= b + .01) xs.push(x);
    const lamps = xs.map(x => x + BAY / 2).filter(x => x > a && x < b); c.globalCompositeOperation = 'lighter';
    for (const x of lamps) { const q = 3.4 * at(9.5); c.globalAlpha = .34; c.drawImage(glow, X(x, 9.5) - q, Y(0, 9.5) - q * .24, q * 2, q * .48); } c.restore();
    c.save(); c.beginPath(); c.moveTo(l, ye); c.lineTo(X(a, top), Y(h(top), top)); c.lineTo(X(b, top), Y(h(top), top)); c.lineTo(r, ye); c.closePath(); c.clip(); // roof
    tile(I.roof, run * at(FAR), Math.min(0, ye - 430), Math.max(ye, 430), 1500);
    c.lineWidth = 2; for (const [o, col] of [[0, 'rgba(18,10,10,.30)'], [.09, 'rgba(214,160,130,.13)']]) { c.strokeStyle = col; c.beginPath(); for (let x = mod(edge, .5) - Math.ceil(lim * 2) * .5; x < lim; x += .5) { c.moveTo(X(x + o, FAR), ye); c.lineTo(X(x + o, top), Y(h(top), top)); } c.stroke(); }
    for (let z = FAR - 1.2; z > top; z -= 1.45) { const t = .22 * at(z); tile(I.purlin, run * at(z), Y(h(z), z), t, 1200 * at(z) / at(FAR)); } c.restore();
    for (const x of xs) {                                   // steel frames
      const N = 14; for (let i = 0; i < N; i++) { const z0 = lerp(FAR, top, i / N), z1 = lerp(FAR, top, (i + 1) / N), y1 = Y(h(z0), z0), y2 = Y(h(z1), z1), u = i * 90; c.filter = 'none';
        strip(I.beam, X(x, z0), y1, X(x, z1), y2, 0, .5 * at((z0 + z1) / 2), u, u + 90); strip(I.beam, X(x - .17, z0), y1 + .5 * at(z0), X(x - .17, z1), y2 + .5 * at(z1), .36 * at((z0 + z1) / 2), 0, u, u + 90); }
      const w = .75 * at(FAR); c.drawImage(I.post, X(x, FAR) - w / 2, ye, w, y0 - ye + 3);
    }
    c.save(); c.beginPath(); c.rect(l - 3, 0, r - l + 6, H); c.clip(); const bh = .46 * at(FAR); tile(I.beam, run * at(FAR), ye - 1, bh, 1500 * bh / 84);
    if (wet > .02) {                                        // water off the roof edge
      const y = ye + bh - 1, hh = y0 - y + 3; c.beginPath(); c.rect(l, y, r - l, hh); c.save(); c.clip();
      for (const [w, v, al] of [[700, 1.5, .40], [980, 1.15, .30]]) { c.globalAlpha = al * wet; const off = mod(clock * v, 1) * 320; tile(I.curtain, run * at(FAR) + w, y - 320 + off, 320, w); tile(I.curtain, run * at(FAR) + w, y + off, 320, w); if (hh > 320 - 0) tile(I.curtain, run * at(FAR) + w, y + 320 + off, 320, w); }
      c.restore(); c.globalAlpha = 1; c.strokeStyle = `rgba(236,244,246,${.75 * wet})`; c.lineWidth = 1.2; c.beginPath();
      for (let i = 0, m = Math.ceil((r - l) / 13); i < m; i++) { const d = drops[i % 420], t = mod(clock * 2.6 + d[0], 1), px = l + i * 13 + d[1] * 11, q = (3 + 7 * t) * d[2]; if (px < 0 || px > W || t > .7) continue; const py = y0 + 1 - Math.sin(t * 3.6) * 8 * d[2]; c.moveTo(px - q, py); c.lineTo(px - q - 1.5, py - 2); c.moveTo(px + q, py); c.lineTo(px + q + 1.5, py - 2); } c.stroke();
    }
    c.restore();
    c.save(); c.globalCompositeOperation = 'lighter';       // lamps, and their light on steel and roof
    for (const x of lamps) { const z = 12.5, px = X(x, z), py = Y(h(z) - .5, z), q = .22 * at(z), G = at(z) * 3.1; c.globalAlpha = .55; c.drawImage(glow, px - G, py - G * .72, G * 2, G * 1.44); c.globalAlpha = .9; c.drawImage(glow, px - q * 3, py - q * 2.4, q * 6, q * 4.8); }
    c.restore(); c.fillStyle = '#fff4d6'; for (const x of lamps) { const z = 12.5, q = .22 * at(z); c.beginPath(); c.ellipse(X(x, z), Y(h(z) - .5, z), q, q * .36, 0, 0, 7); c.fill(); }
    c.save(); c.beginPath(); floor(); c.clip(); water(drip, wet, y0); c.restore();
  }
  function shower(z, m, len, w, al, y0, y1) {
    c.strokeStyle = `rgba(218,231,236,${al * wet})`; c.lineWidth = w; c.beginPath();
    for (let i = 0; i < m; i++) { const d = drops[i], y = y0 - len + mod(d[1] + clock * d[2] * z, 1) * (y1 - y0 + len), x = mod(d[0] * W * 1.2 - clock * 60 * z, W * 1.2); c.moveTo(x, y); c.lineTo(x - len * .2, y + len * d[2]); } c.stroke();
  }
  const cover = () => { const s = side(); return s ? clamp(.5 + s * -edge / 3) : 0; };
  function horse() {                                        // light the current pose once, then stamp it
    const p = n % POSES, sx = p % 7 * CW, sy = Math.floor(p / 7) * CH, u = cover(), h = hb.getContext('2d'); h.globalCompositeOperation = 'copy'; h.drawImage(I.horse, sx, sy, CW, CH, 0, 0, CW, CH);
    const t = Math.max(u, wet * .8);
    if (t > .01) {
      h.globalCompositeOperation = 'multiply'; h.globalAlpha = t; const g = h.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#dfe5ea'); g.addColorStop(.45, '#c2ccd8'); g.addColorStop(1, '#a3afc0'); h.fillStyle = g; h.fillRect(0, 0, CW, CH);
      if (u > .01) { const lx = mod(phase + BAY / 2 + BAY / 2, BAY) - BAY / 2, near = 1 - Math.abs(lx) / (BAY / 2); h.globalCompositeOperation = 'soft-light'; h.globalAlpha = u * (.40 + .45 * near); const w = h.createRadialGradient(CW * (.5 + lx * .22), -CH * .1, 0, CW * (.5 + lx * .22), -CH * .1, CH * 1.0); w.addColorStop(0, 'rgba(255,206,128,1)'); w.addColorStop(.55, 'rgba(255,206,140,.55)'); w.addColorStop(1, 'rgba(255,206,140,0)'); h.fillStyle = w; h.fillRect(0, 0, CW, CH); }
      h.globalAlpha = 1; h.globalCompositeOperation = 'destination-in'; h.drawImage(I.horse, sx, sy, CW, CH, 0, 0, CW, CH);
    }
    if ((1 - u) * (1 - wet) > .02) { const q = sb.getContext('2d'); q.globalCompositeOperation = 'copy'; q.drawImage(I.horse, sx, sy, CW, CH, 0, 0, sb.width, sb.height); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#3a1f1c'; q.fillRect(0, 0, sb.width, sb.height); }
  }
  function stamp() {
    const w = HORSE * k, h = w * CH / CW, gr = h * 471 / 493, u = cover(), sun = (1 - u) * (1 - wet);
    if (sun > .02) { c.save(); c.globalAlpha = .34 * sun; c.translate(hx, gy); c.transform(1, 0, .55, -.20, 0, 0); c.drawImage(sb, -w / 2, -gr, w, h); c.restore(); }
    c.save(); c.translate(hx + w * .06, gy + 1); c.scale(1, .075); const q = w * .42, g = c.createRadialGradient(0, 0, 0, 0, 0, q), al = .26 + .18 * u; g.addColorStop(0, `rgba(26,14,20,${al})`); g.addColorStop(.6, `rgba(26,14,20,${al * .6})`); g.addColorStop(1, 'rgba(26,14,20,0)'); c.fillStyle = g; c.fillRect(-q, -q, q * 2, q * 2); c.restore();
    for (const p of puffs) { c.fillStyle = `rgba(240,212,174,${.38 * p.a * (1 - wet * .9)})`; c.beginPath(); c.ellipse(p.x, p.y, p.r, p.r * .5, 0, 0, 7); c.fill(); }
    c.drawImage(hb, hx - w / 2, gy - gr, w, h);
  }
  function draw() {
    c.clearRect(0, 0, W, H); sky(rain ? I.storm : I.sun); if (move) front();
    const th = Math.min(k * 1.15, hy * .5), ty = hy + 12; tile(I.trees, run * k * .05, ty - th, th); if (wet > .01) { c.globalAlpha = wet; tile(dark, run * k * .05, ty - th, th); c.globalAlpha = 1; }
    const g0 = hy + 10, g1 = Y(0, FENCE) + 2, fh = 1.5 * at(FENCE); tile(I.grass, run * k * .22, g0, g1 - g0, 1500); if (wet > .01) { c.fillStyle = `rgba(28,40,48,${.42 * wet})`; c.fillRect(0, g0, W, g1 - g0); }
    sand(); tile(I.fence, run * at(FENCE), g1 - fh, fh); water(back, wet); if (wet > .02) wetSide(() => shower(1.1, small ? 110 : 240, 26, 1.1, .5, 0, Y(0, FAR)));
    arena(); horse();
    if (wet > .02 && move) {
      const s = side(), e1 = X(edge, top), e2 = X(edge, 5), half = (o, f) => { c.save(); c.beginPath(); const x = o > 0 ? W + 50 : -50; c.moveTo(x, 0); c.lineTo(e1, 0); c.lineTo(e2, H); c.lineTo(x, H); c.clip(); f(); c.restore(); };
      stamp(); half(-s, () => wetSide(() => shower(1.5, small ? 55 : 120, 60, 1.7, .5, 0, H)));
    } else stamp();
  }
  const start = () => { const m = (W - hx) / at(FAR) + 3; return m + mod(phase - m, BAY); };
  function step(m) {                                        // m poses forward
    const dt = m / 60, go = m * STEP; n += m; run += go; clock += dt; phase = mod(phase - go, BAY);
    if (move) {
      const extra = Math.min(pull, 24 * dt) + go * .15; pull = Math.max(0, pull - 24 * dt); edge -= go + extra; phase = mod(phase - extra, BAY);
      const p = progress(); wet = rain ? 1 - ease(clamp((p - .1) / .8)) : ease(clamp(p / .8)); if (p >= 1) settle();
    } else if (rain) edge = phase - 60;
    const w = HORSE * k / 841, f = n % POSES; for (const [q, x] of [[1, 340], [1, 20], [22, 340], [22, 20]]) if (wet < .5 && f >= q && f < q + m) for (let i = 0; i < 4; i++) puffs.push({ x: hx + (x + (R() - .5) * 40) * w, y: gy - 1, r: (5 + R() * 6) * w, a: 1, v: -STEP * 60 * k * (.75 + R() * .2) });
    for (const p of puffs) { p.x += p.v * dt; p.y -= 14 * dt * w; p.r += 32 * dt * w; p.a -= dt * 1.9; } while (puffs.length && puffs[0].a <= 0) puffs.shift();
  }
  const coming = () => move ? !rain : !!rain;
  function label() { for (const b of words) b.setAttribute('aria-pressed', (b.dataset.skySet === 'rain') === coming()); hero.dataset.sky = coming() ? 'rain' : 'sun'; }
  function settle() { rain = rain ? 0 : 1; move = 0; pull = 0; wet = rain; edge = phase - 60; label(); }
  function turn(px = 0) {
    if (!ready) return; if (!playing) { move = 1; settle(); draw(); return; }
    if (!move) { move = 1; from = edge = start(); label(); } pull = Math.min(18, pull + px / at(FAR) * .9);
  }
  function loop(t) { raf = 0; acc += Math.min(60, t - last); last = t; const m = Math.min(3, Math.round(acc / 16.667)); if (m) { acc -= m * 16.667; if (playing) step(m); draw(); } if (playing && seen) raf = requestAnimationFrame(loop); }
  const wake = () => { if (!raf && ready && playing && seen) { last = performance.now(); acc = 0; raf = requestAnimationFrame(loop); } };

  let px = null, sum = 0, id = 0, done = false; // drag or flick the sky sideways; up and down still scrolls the page
  hero.addEventListener('pointerdown', e => { if (e.target.closest('a,.bar button') || e.button) return; px = e.clientX; sum = 0; done = false; id = e.pointerId; });
  addEventListener('pointermove', e => { if (px === null || e.pointerId !== id) return; const d = Math.abs(e.clientX - px); px = e.clientX; sum += d; if (sum < 14) return; hero.classList.add('drag'); if (playing) turn(d); else if (!done) { done = true; turn(); } });
  const up = () => { px = null; hero.classList.remove('drag'); }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  for (const b of words) b.addEventListener('click', e => { if (e.detail && sum >= 14) return; if ((b.dataset.skySet === 'rain') === coming()) return; if (move) { settle(); } turn(); });
  const play = v => { playing = v; if (!v && ready) { while ([4, 5, 27, 28, 33, 34].includes(n % POSES)) step(1); draw(); } pause.textContent = v ? 'Pause' : 'Play'; wake(); };
  pause.addEventListener('click', () => play(!playing)); reduce.addEventListener('change', () => play(!reduce.matches));
  new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(hero); new ResizeObserver(size).observe(hero);
  Promise.all(Object.entries(files).map(([key, f]) => { const i = new Image(); i.src = `assets/${f}.webp`; return i.decode().then(() => I[key] = i); })).then(() => {
    CW = I.horse.width / 7; CH = I.horse.height / 6; hb.width = CW; hb.height = CH; sb.width = CW / 2; sb.height = Math.round(CH / 2);
    dark = canvas(I.trees.width * .7, I.trees.height * .7); const x = dark.getContext('2d'), all = [0, 0, dark.width, dark.height]; x.drawImage(I.trees, ...all); x.globalCompositeOperation = 'multiply'; x.fillStyle = '#5b6b78'; x.fillRect(...all); x.globalCompositeOperation = 'destination-in'; x.drawImage(I.trees, ...all);
    const q = glow.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,214,140,.55)'); g.addColorStop(.25, 'rgba(255,196,120,.24)'); g.addColorStop(.6, 'rgba(255,180,100,.07)'); g.addColorStop(1, 'rgba(255,180,100,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256);
    ready = true; pause.textContent = playing ? 'Pause' : 'Play'; label(); size(); hero.classList.add('ready'); wake();
  }).catch(() => {});
  window.__scene = { get: () => ({ rain, move, edge, wet, n, run, p: progress(), k, gy, hx }), tick: m => { while (m-- > 0) step(1); draw(); }, stop: () => { playing = false; }, force: () => { move = 1; from = edge = start(); pull = 0; label(); } };
})();
