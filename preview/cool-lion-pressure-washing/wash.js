/* A grimy wall and a pressure washer. The grime is a layer that the jet cuts away; the siding and lion are underneath. */
const Washer = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  // four ragged brush marks, so no pass has a machine-made edge
  const stamps = [0, 1, 2, 3].map(n => { const c = document.createElement('canvas'), s = c.width = c.height = 160, g = c.getContext('2d'), d = g.createImageData(s, s); let r = 11 + n * 97; const R = () => (r = r * 16807 % 2147483647) / 2147483647, ph = [R() * 6, R() * 6, R() * 6];
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const u = x / s * 2 - 1, v = y / s * 2 - 1, a = Math.atan2(v, u), q = Math.hypot(u, v), e = .74 + .07 * Math.sin(a * 5 + ph[0]) + .05 * Math.sin(a * 11 + ph[1]) + .035 * Math.sin(a * 23 + ph[2]); let k = (e - q) / .17 + (R() - .5) * .5; d.data[(y * s + x) * 4 + 3] = Math.max(0, Math.min(1, k)) * 255; }
    g.putImageData(d, 0, 0); return c; });
  let turn = 0;
  function cut(g, x, y, w, h, a = 1) { const s = stamps[turn++ % 4]; g.save(); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = a; g.translate(x, y); if (turn % 3) g.scale(-1, 1); g.drawImage(s, -w / 2, -h / 2, w, h); g.restore(); }
  function line(g, a, b, w, h) { const d = Math.hypot(b.x - a.x, b.y - a.y), n = Math.max(1, Math.ceil(d / (Math.min(w, h) * .22))); for (let i = 1; i <= n; i++) cut(g, a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n, w, h); }
  // the lance, the fan of water, the bounce and the mist
  class Jet {
    constructor(cv) { this.cv = cv; this.g = cv.getContext('2d'); this.p = []; this.on = 0; this.x = this.y = 0; this.lean = 0; }
    size(w, h, d) { this.w = w; this.h = h; this.d = d; this.cv.width = w * d; this.cv.height = h * d; }
    hit(x, y, s) { this.lean += (Math.max(-1, Math.min(1, (x - this.x) / 30)) - this.lean) * .2; this.x = x; this.y = y; this.s = s; this.on = 1; for (let i = 0; i < 7; i++) this.p.push({ x: x + (Math.random() - .5) * s, y: y + (Math.random() - .5) * s * .4, vx: (Math.random() - .5) * 420, vy: -Math.random() * 300 - 20, l: 1, r: .8 + Math.random() * 2.4 }); if (Math.random() < .7) this.p.push({ x, y, vx: (Math.random() - .5) * 90, vy: -30 - Math.random() * 40, l: 1, m: s * (.35 + Math.random() * .4) }); }
    draw(dt) {
      const g = this.g, { x, y, s } = this; g.setTransform(this.d, 0, 0, this.d, 0, 0); g.clearRect(0, 0, this.w, this.h);
      if (this.on > .02) {
        const nx = x + s * (1.25 - this.lean * .3), ny = y + s * 1.85, hw = s * .52; g.globalAlpha = Math.min(1, this.on * 1.6);
        const gr = g.createLinearGradient(nx, ny, x, y); gr.addColorStop(0, '#ffffffee'); gr.addColorStop(1, '#ffffff66'); g.fillStyle = gr; g.beginPath(); g.moveTo(nx - 2, ny); g.lineTo(x - hw, y - s * .04); g.quadraticCurveTo(x, y + s * .16, x + hw, y + s * .08); g.lineTo(nx + 2, ny); g.fill();
        g.strokeStyle = '#ffffffcc'; for (let i = 0; i < 16; i++) { const u = Math.random() * 2 - 1, k = Math.random() * .6; g.lineWidth = .6 + Math.random() * 1.6; g.beginPath(); g.moveTo(nx + (x + u * hw - nx) * k, ny + (y + s * .05 - ny) * k); g.lineTo(nx + (x + u * hw - nx) * (k + .4), ny + (y + s * .05 - ny) * (k + .4)); g.stroke(); }
        const dx = nx - x, dy = ny - y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; g.lineCap = 'round';
        for (const [a, b, w, c] of [[8, 900, 9, '#10222c'], [8, 900, 3, '#5d7682'], [0, 22, 15, '#ffd34d'], [s * 1.5 + 70, s * 1.5 + 230, 24, '#0b6f9e']]) { g.strokeStyle = c; g.lineWidth = w * Math.max(.62, s / 120); g.beginPath(); g.moveTo(nx + ux * a, ny + uy * a); g.lineTo(nx + ux * b, ny + uy * b); g.stroke(); }
        g.globalAlpha = 1;
      }
      this.on -= dt * 3; const P = this.p; for (let i = P.length; i--;) { const q = P[i]; q.l -= dt * (q.m ? 1.5 : 1.9); if (q.l <= 0) { P.splice(i, 1); continue; } q.x += q.vx * dt; q.y += q.vy * dt; if (!q.m) q.vy += 900 * dt;
        if (q.m) { const r = q.m * (1.5 - q.l * .6), m = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, r); m.addColorStop(0, `rgba(255,255,255,${.3 * q.l})`); m.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = m; g.fillRect(q.x - r, q.y - r, r * 2, r * 2); } else { g.fillStyle = `rgba(255,255,255,${q.l * .9})`; g.fillRect(q.x, q.y, q.r, q.r * 1.7); } }
      return this.on > 0 || P.length > 0;
    }
  }
  return { cut, line, Jet, calm };
})();

(() => {
  const { cut, line, Jet, calm } = Washer, hero = document.getElementById('hero'), gc = document.getElementById('grime'), g = gc.getContext('2d'), jet = new Jet(document.getElementById('spray')), lion = document.getElementById('lion'), copy = document.getElementById('copy'), btn = document.getElementById('wash'), im = new Image();
  let W = 0, H = 0, S = 120, ready = false, path = null, at = 0, prev = null, runs = [], raf = 0, last = 0, seen = true, grid, cells = 0, clean = false, touched = false;
  const N = 30, M = 18;
  function mark(x, y, w, h) { const a = Math.max(0, (x - w * .36) / W * N | 0), b = Math.min(N - 1, (x + w * .36) / W * N | 0), c = Math.max(0, (y - h * .36) / H * M | 0), d = Math.min(M - 1, (y + h * .36) / H * M | 0); for (let i = a; i <= b; i++) for (let j = c; j <= d; j++) if (!grid[j * N + i]) { grid[j * N + i] = 1; cells++; } }
  function dirty(keepText = true) {
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, W, H); const tw = W < 701 ? 1100 : 1520, th = tw * 840 / 1520; for (let y = 0; y < H; y += th) for (let x = 0; x < W; x += tw) g.drawImage(im, x, y, tw + 1, th + 1);
    grid = new Uint8Array(N * M); cells = 0; runs = []; clean = false;
    if (keepText) { const r = hero.getBoundingClientRect(); for (const e of copy.children) { const q = e.getBoundingClientRect(); let x1 = 0; const rg = document.createRange(); rg.selectNodeContents(e); for (const c of rg.getClientRects()) x1 = Math.max(x1, c.right); const y0 = q.top - r.top - 16, y1 = q.bottom - r.top + 16, h = Math.min(120, y1 - y0 + 30), n = Math.max(1, Math.ceil((y1 - y0 - h * .55) / (h * .5)));
      for (let i = 0; i <= n; i++) { const y = n ? y0 + h * .3 + (y1 - y0 - h * .6) * i / n : (y0 + y1) / 2, end = x1 - r.left + 34 + (i % 2) * 26; for (let x = -10; x < end; x += h * .2) { cut(g, x, y, h, h); mark(x, y, h, h); } } } }
  }
  function size() {
    const w = hero.clientWidth, h = hero.clientHeight; if (w === W && Math.abs(h - H) < 90 && ready) return; W = w; H = h; S = W < 701 ? 74 : Math.max(92, Math.min(150, W * .085)); const d = Math.min(1.5, devicePixelRatio || 1); gc.width = W * d; gc.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); jet.size(W, H, d);
    if (ready) { dirty(); if (touched || calm.matches) showLion(); }
  }
  function showLion() { const r = hero.getBoundingClientRect(), q = lion.getBoundingClientRect(), x = q.left - r.left + q.width / 2, y = q.top - r.top + q.height / 2; for (let a = 0; a < 1; a += .04) for (let t = 0; t < 6.28; t += .3) { cut(g, x + Math.cos(t) * a * q.width * .5, y + Math.sin(t) * a * q.height * .5, S, S); mark(x + Math.cos(t) * a * q.width * .5, y + Math.sin(t) * a * q.height * .5, S, S); } }
  function sweep(x0, y0, x1, y1, gap) { const p = []; let k = 0; for (let y = y0; y <= y1 + gap * .4; y += gap, k++) { const a = { x: x0, y }, b = { x: x1, y: y + gap * .12 }; p.push(...(k % 2 ? [b, a] : [a, b])); } return p; }
  function go(p, v) { path = p; at = 0; prev = null; path.v = v; path.pos = { ...p[0] }; wake(); }
  function wash(x, y) {
    const c = { x, y }, w = S * 1.12, h = S * .86; if (prev) line(g, prev, c, w, h); else cut(g, x, y, w, h);
    const n = prev ? Math.ceil(Math.hypot(x - prev.x, y - prev.y) / 20) : 1; for (let i = 1; i <= n; i++) mark(prev ? prev.x + (x - prev.x) * i / n : x, prev ? prev.y + (y - prev.y) * i / n : y, w, h);
    prev = c; jet.hit(x, y, S); if (Math.random() < .3 && runs.length < 40) runs.push({ x: x + (Math.random() - .5) * w * .8, y: y + h * .3, l: 40 + Math.random() * 150, w: 2 + Math.random() * 5 });
    if (!clean && touched && cells > N * M * .94) { clean = true; g.clearRect(0, 0, W, H); btn.textContent = 'Get it dirty again'; } wake();
  }
  function frame(now) {
    raf = 0; const dt = Math.max(0, Math.min(.04, (now - last) / 1000 || .016)); last = now; let busy = false;
    if (path) { let m = path.v * dt; while (m > 0 && path) { const b = path[at + 1]; if (!b) { path = null; prev = null; break; } const d = Math.hypot(b.x - path.pos.x, b.y - path.pos.y); if (d <= m) { path.pos = { ...b }; at++; m -= d; } else { path.pos.x += (b.x - path.pos.x) * m / d; path.pos.y += (b.y - path.pos.y) * m / d; m = 0; } wash(path ? path.pos.x : b.x, path ? path.pos.y : b.y); } busy = true; }
    for (let i = runs.length; i--;) { const r = runs[i], s = Math.min(r.l, 190 * dt); cut(g, r.x + Math.sin(r.y / 23) * 1.2, r.y, r.w * 2.4, r.w * 3 + s, .5); r.y += s; r.l -= s; if (r.l <= 0) runs.splice(i, 1); busy = true; }
    if (jet.draw(dt)) busy = true; if (busy) wake();
  }
  function wake() { if (!raf && seen) { raf = requestAnimationFrame(frame); } }
  const pos = e => { const r = hero.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const mine = () => { touched = true; if (path) { path = null; prev = null; } };
  hero.addEventListener('pointermove', e => { if (!ready || e.pointerType === 'touch' && !e.pressure && !e.buttons) return; if (path && !path.stop) return; wash(...pos(e)); touched = true; });
  hero.addEventListener('pointerdown', e => { if (!ready || e.target.closest('a,button')) return; mine(); prev = null; wash(...pos(e)); });
  for (const t of ['pointerleave', 'pointerup', 'pointercancel']) hero.addEventListener(t, () => { if (!path) prev = null; });
  btn.addEventListener('click', () => { if (!ready) return; touched = true; if (clean) { btn.textContent = 'Wash the wall'; dirty(); return; } if (calm.matches) { clean = true; g.clearRect(0, 0, W, H); btn.textContent = 'Get it dirty again'; return; } const q = sweep(-S * .3, S * .3, W + S * .3, H + S * .3, S * .46); go(q, (W + S) / (W < 701 ? .24 : .32)); });
  const lioness = () => { const r = hero.getBoundingClientRect(), q = lion.getBoundingClientRect(), x = q.left - r.left, y = q.top - r.top, p = sweep(x - S * .15, y + S * .25, x + q.width + S * .15, y + q.height, S * .45); go(p, q.width / .16); };
  im.onload = () => { ready = true; size(); if (!W) return; dirty(); hero.classList.add('live'); if (calm.matches || scrollY > 300) showLion(); else setTimeout(() => { if (!touched && !path) lioness(); }, 500); };
  size(); im.src = 'grime.webp';
  if (document.fonts) document.fonts.ready.then(() => { if (ready && !touched && !path) { dirty(); if (calm.matches || scrollY > 300) showLion(); } });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { last = performance.now(); wake(); } }).observe(hero); addEventListener('resize', size);
})();
