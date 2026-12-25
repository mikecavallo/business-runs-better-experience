// Blueprint sheets: vector tracings on paper that rolls back.
(() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, BLUE = '#15397f';
  const grid = (c, w, h, ox = 0, oy = 0) => { c.lineWidth = 1; for (const [s, a] of [[8, .035], [40, .085]]) { c.strokeStyle = `rgba(255,255,255,${a})`; c.beginPath(); for (let x = ox % s; x < w; x += s) { c.moveTo(x, 0); c.lineTo(x, h) } for (let y = oy % s; y < h; y += s) { c.moveTo(0, y); c.lineTo(w, y) } c.stroke() } };
  // draw segments from..to (fractions of the list); L is sorted longest first
  const lines = (c, L, k, ox, oy, from = 0, to = 1, fade = null) => {
    const n = L.s.length / 4, a = Math.floor(n * from), b = Math.floor(n * to); c.lineCap = 'round';
    for (let i = a; i < b; i++) { let [x1, y1, x2, y2] = L.s.slice(i * 4, i * 4 + 4); const d = Math.hypot(x2 - x1, y2 - y1), e = d > 90 ? 5 / d : 0, dx = (x2 - x1) * e, dy = (y2 - y1) * e;
      x1 = (x1 - dx) * k + ox; x2 = (x2 + dx) * k + ox; y1 = (y1 - dy) * k + oy; y2 = (y2 + dy) * k + oy;
      let al = d > 90 ? .95 : d > 34 ? .8 : .62; if (fade) al *= Math.min(1, Math.max(0, ((x1 + x2) / 2 - fade[0]) / fade[1])); if (al < .03) continue;
      c.strokeStyle = `rgba(236,244,255,${al})`; c.lineWidth = (d > 150 ? 1.9 : d > 60 ? 1.3 : .95) * Math.max(.8, Math.min(1.3, k)); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke() }
  };
  // the rolled part: a paper cylinder lying across the sheet at x=r
  const cylinder = (c, r, R, h, turn, ghost, gk) => {
    let g = c.createLinearGradient(r + R * .7, 0, r + R * 2.6, 0); g.addColorStop(0, 'rgba(6,16,40,.55)'); g.addColorStop(1, 'rgba(6,16,40,0)'); c.fillStyle = g; c.fillRect(r + R * .7, -h, R * 2, h * 3);
    g = c.createLinearGradient(r - R * 1.7, 0, r - R * .8, 0); g.addColorStop(0, 'rgba(6,16,40,0)'); g.addColorStop(1, 'rgba(6,16,40,.4)'); c.fillStyle = g; c.fillRect(r - R * 1.7, -h, R, h * 3);
    g = c.createLinearGradient(r - R, 0, r + R, 0); for (const [p, q] of [[0, '#a3a89f'], [.1, '#cfd0c4'], [.34, '#f7f4e9'], [.6, '#ece9dc'], [.85, '#c9c9bd'], [1, '#8d9390']]) g.addColorStop(p, q); c.fillStyle = g; c.fillRect(r - R, -h, 2 * R, h * 3);
    if (ghost) { c.globalAlpha = .34; const gw = ghost.width / gk; for (let x = -R; x < R; x += 1.5) { const sx = r + R * (Math.PI - Math.asin(x / R)); if (sx >= 0 && sx < gw - 2) c.drawImage(ghost, sx * gk, 0, 1.5 * gk, ghost.height, r + x, 0, 1.7, h) } c.globalAlpha = 1 }
    c.lineWidth = 1; for (let s = -((turn % 40) + 40) % 40 - 80; s < R * 1.6; s += 40) { const t = s / R; if (Math.abs(t) > 1.5) continue; c.strokeStyle = `rgba(21,57,127,${.2 * Math.cos(t)})`; c.beginPath(); c.moveTo(r + R * Math.sin(t), -h); c.lineTo(r + R * Math.sin(t), h * 2); c.stroke() }
    for (let y = -h; y < h * 2; y += 40) { c.strokeStyle = 'rgba(21,57,127,.09)'; c.beginPath(); c.moveTo(r - R, y); c.lineTo(r + R, y); c.stroke() }
    const T = ((turn / R) % 6.283 + 6.283) % 6.283 - 3.14; if (Math.abs(T) < 1.5) { c.strokeStyle = 'rgba(19,32,58,.5)'; c.lineWidth = 1.6; const x = r + R * Math.sin(T); c.beginPath(); c.moveTo(x, -h); c.lineTo(x, h * 2); c.stroke() }
  };
  const paint = (c, W, H, dpr, sheet, r, R, tilt, turn, ghost) => {
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); if (r > W + R * 3) { c.drawImage(sheet, 0, 0, W, H); return }
    c.save(); c.beginPath(); const t = Math.tan(tilt) * H / 2; c.moveTo(0, 0); c.lineTo(r + t, 0); c.lineTo(r - t, H); c.lineTo(0, H); c.clip(); c.drawImage(sheet, 0, 0, W, H); c.restore();
    c.save(); c.translate(r, H / 2); c.rotate(tilt); c.translate(-r, -H / 2); cylinder(c, r, R, H, turn, ghost, dpr); c.restore();
  };
  const mk = (w, h, d) => { const c = document.createElement('canvas'); c.width = w * d; c.height = h * d; const x = c.getContext('2d'); x.scale(d, d); return [c, x] };
  window.PLAN = { grid, lines, paint, mk, calm, BLUE };

  const hero = document.querySelector('.hero'), cv = document.getElementById('plan'), im = hero.querySelector('.under'), grip = document.getElementById('grip'), hint = hero.querySelector('.hint'), c = cv.getContext('2d'), L = LINES.hero;
  let W, H, dpr, P, sheet, sx, ghost, r, v = 0, goal = null, tilt = 0, raf = 0, drag = null, drawn = 0, min, max, used = false, vis = true;
  const rad = () => Math.sqrt((W < 821 ? 13 : 20) ** 2 + Math.max(0, max - r) * (W < 821 ? 1.1 : 1.35));
  const cover = () => { const b = im.getBoundingClientRect(), h = hero.getBoundingClientRect(), k = Math.max(b.width / 930, b.height / 692), f = W < 821 ? .34 : .3; return { x: b.left - h.left, w: b.width, h: b.height, k: k * 930 / L.w, ox: b.left - h.left + (b.width - 930 * k) * f, oy: (b.height - 692 * k) * .5 } };
  function size() {
    const rest = r === undefined ? null : (r - min) / (max - min); W = cv.clientWidth; H = cv.clientHeight; dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; P = cover();
    [sheet, sx] = mk(W, H, dpr); sx.fillStyle = BLUE; sx.fillRect(0, 0, W, H); grid(sx, W, H); if (drawn) lines(sx, L, P.k, P.ox, P.oy, 0, drawn, W < 821 ? null : [P.x - 10, 110]);
    { const [g, x] = mk(W, H, dpr); lines(x, L, P.k, P.ox, P.oy, 0, .7); x.globalCompositeOperation = 'source-in'; x.fillStyle = BLUE; x.fillRect(0, 0, W, H); ghost = g }
    min = P.x + (W < 821 ? 46 : 40); max = W + 60; r = rest === null ? max + 60 : min + rest * (max - min); goal = null; place(); paint(c, W, H, dpr, sheet, r, rad(), tilt, max - r, ghost)
  }
  function place() { const x = Math.min(W - 34, r), y = W < 821 ? H * .8 : H * .74; grip.style.transform = `translate(${x}px,${y}px)`; const hw = hint.offsetWidth; hint.style.transform = `translate(${Math.max(12, Math.min(W - hw - 12, x - hw / 2))}px,${y - 72}px)`; grip.setAttribute('aria-valuenow', Math.round(100 * (1 - Math.max(0, Math.min(1, (r - min) / (max - min)))))) }
  function step() {
    raf = 0; const lim = Math.max(min, Math.min(max, r));
    if (drag !== null) { v = (drag - r) * .38; r += v } else if (goal !== null) { v += (goal - r) * .014; v *= .84; r += v; if (Math.abs(goal - r) < .3 && Math.abs(v) < .3) goal = null } else { v *= .95; r += v; if (r !== lim) { v += (lim - r) * .08; v *= .8 } }
    tilt += (Math.max(-.07, Math.min(.07, -v * .0028)) + .012 - tilt) * .16; paint(c, W, H, dpr, sheet, r, rad(), tilt, max - r, ghost); place();
    if (vis && (drag !== null || goal !== null || Math.abs(v) > .06 || Math.abs(lim - r) > .5)) run()
  }
  const run = () => { raf = raf || requestAnimationFrame(step) };
  const go = x => { goal = Math.max(min, Math.min(max, x)); if (calm) { r = goal; goal = null; v = 0 } run() };
  const down = e => { if (e.button) return; if (e.currentTarget === cv && W > 820 && e.offsetX < P.x - 30) return; e.currentTarget.setPointerCapture(e.pointerId); const o = r - e.clientX; drag = r; goal = null; used = true; hint.classList.add('off'); cv.classList.add('grab'); const t = e.currentTarget, mv = e => { drag = Math.max(min - 14, Math.min(max + 10, e.clientX + o)); run() }, up = () => { drag = null; cv.classList.remove('grab'); t.removeEventListener('pointermove', mv); t.removeEventListener('pointerup', up); t.removeEventListener('pointercancel', up); run() }; t.addEventListener('pointermove', mv); t.addEventListener('pointerup', up); t.addEventListener('pointercancel', up) };
  cv.addEventListener('pointerdown', down); grip.addEventListener('pointerdown', down);
  grip.addEventListener('keydown', e => { const s = (max - min) / 8, m = { ArrowLeft: r - s, ArrowDown: r - s, ArrowRight: r + s, ArrowUp: r + s, Home: max, End: min }[e.key]; if (m === undefined) return; e.preventDefault(); hint.classList.add('off'); go(m) });
  new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) run() }).observe(cv);
  const rest = () => min + (max - min) * (W < 821 ? .5 : .47);
  function start() {
    size(); let q; addEventListener('resize', () => { clearTimeout(q); q = setTimeout(size, 90) });
    if (calm) { drawn = 1; size(); r = rest(); tilt = .012; run(); return }
    const t0 = performance.now(), f = W < 821 ? null : [P.x - 10, 110];
    (function draft(t) { const p = Math.max(drawn, Math.min(1, ((t || t0) - t0) / 1100)); lines(sx, L, P.k, P.ox, P.oy, drawn, p, f); drawn = p; paint(c, W, H, dpr, sheet, r, rad(), tilt, max - r); if (p < 1) requestAnimationFrame(draft); else if (!used) go(rest()) })()
  }
  window.HERO = { get: () => ({ r, min, max, tilt, drawn }), go }; start();
})();
