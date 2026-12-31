/* The comb: every tooth is a spring you can pluck. Canvas 2D, draws only while something moves. */
(() => {
  const stage = document.getElementById('stage'), comb = document.getElementById('comb'), hero = document.querySelector('.hero'), zone = comb.parentElement;
  const lights = document.getElementById('lights'), gx = lights.getContext('2d'), sx = stage.getContext('2d'), cx = comb.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)');
  const LIGHTS = [[46, 214, 120], [64, 110, 255], [255, 178, 60], [255, 62, 58]]; // the four lamps over their stage
  let W, H, CW, CH, dpr, teeth = [], stars = [], base, beams, lit = true, tortoise, glow = [0, 0, 0, 0], ring = [], raf = 0, last = 0, geo = {}, seed = 1957;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  /* ---------- parts drawn once ---------- */
  function tortoiseShell(w, h) { // clear amber with crisp dark brown clouds, like real shell
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), u = dpr * (w / dpr < 700 ? .62 : 1);
    const b = g.createLinearGradient(0, 0, w, h); for (let i = 0; i <= 6; i++) b.addColorStop(i / 6, i % 2 ? '#f0a03a' : '#d9771f'); g.fillStyle = b; g.fillRect(0, 0, w, h);
    const blob = (x, y, r, col, soft) => { const n = 11, P = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283, q = r * (.62 + rnd() * .62); P.push([x + Math.cos(a) * q * 1.7, y + Math.sin(a) * q * .8]); }
      g.beginPath(); for (let i = 0; i < n; i++) { const A = P[i], B = P[(i + 1) % n], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; i ? g.quadraticCurveTo(A[0], A[1], ...m) : g.moveTo((P[n - 1][0] + A[0]) / 2, (P[n - 1][1] + A[1]) / 2), i || g.quadraticCurveTo(A[0], A[1], ...m); } g.closePath(); g.shadowColor = col; g.shadowBlur = soft; g.fillStyle = col; g.fill(); };
    const n = Math.round(w * h / (u * u) / 5200);
    for (let i = 0; i < n; i++) blob(rnd() * w, rnd() * h, (20 + rnd() * 34) * u, 'rgba(120,44,8,.42)', 22 * u);
    for (let i = 0; i < n * .8; i++) { const x = rnd() * w, y = rnd() * h, r = (11 + rnd() * 26) * u; blob(x, y, r, 'rgba(52,15,4,.72)', 9 * u); if (rnd() > .4) blob(x + 6 * u, y, r * .55, 'rgba(18,4,1,.8)', 6 * u); }
    for (let i = 0; i < n * .7; i++) blob(rnd() * w, rnd() * h, (3 + rnd() * 7) * u, 'rgba(38,10,2,.7)', 3 * u);
    for (let i = 0; i < n * .35; i++) blob(rnd() * w, rnd() * h, (8 + rnd() * 16) * u, 'rgba(255,206,110,.3)', 14 * u);
    g.shadowBlur = 0; return c;
  }
  function curtain() {
    base = document.createElement('canvas'); base.width = stage.width; base.height = stage.height; const g = base.getContext('2d'); g.scale(dpr, dpr);
    g.fillStyle = '#080a1a'; g.fillRect(0, 0, W, H);
    for (let x = -20; x < W;) { const w = 26 + rnd() * 46, l = g.createLinearGradient(x, 0, x + w, 0), p = .5 + rnd() * .5;
      l.addColorStop(0, 'rgba(0,0,8,.75)'); l.addColorStop(.42, `rgba(48,58,120,${.36 * p})`); l.addColorStop(.6, `rgba(70,82,160,${.26 * p})`); l.addColorStop(1, 'rgba(0,0,8,.75)');
      g.fillStyle = l; g.fillRect(x, 0, w + 1, H); x += w * .86; }
    const v = g.createLinearGradient(0, 0, 0, H); v.addColorStop(0, 'rgba(4,5,16,.5)'); v.addColorStop(.35, 'rgba(4,5,16,0)'); v.addColorStop(1, 'rgba(3,4,12,.9)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
    stars = []; const px = W < 700 ? 46 : 58, py = W < 700 ? 52 : 60;
    for (let r = 0, y = 26; y < H * .8; y += py, r++) for (let i = -1; i * px < W + px; i++) stars.push({ x: i * px + (r % 2) * px / 2 + (rnd() - .5) * 20, y: y + (rnd() - .5) * 20, r: .8 + rnd() * .9, a: .3 + rnd() * .5 });
    beams = LIGHTS.map((c, i) => { // one beam per lamp, drawn once and then only faded up and down
      const X = W * (.14 + i * .24), r = Math.max(W, H) * .62, fx = W * (.2 + i * .2), x0 = Math.max(0, Math.min(X - 150, fx - r * .3)), x1 = Math.min(W, Math.max(X + 150, fx + r * .3)), k = document.createElement('canvas'); k.width = Math.ceil((x1 - x0) / 2); k.height = Math.ceil(H / 2); const q = k.getContext('2d'); q.scale(.5, .5); q.translate(-x0, 0);
      const l = q.createRadialGradient(X, -30, 0, X, -30, r); l.addColorStop(0, `rgba(${c},.62)`); l.addColorStop(.25, `rgba(${c},.3)`); l.addColorStop(1, `rgba(${c},0)`); q.fillStyle = l; for (const s of [.17, .24, .3]) { q.globalAlpha = .5; q.beginPath(); q.moveTo(X - 9, -12); q.lineTo(fx - r * s, H); q.lineTo(fx + r * s, H); q.lineTo(X + 9, -12); q.fill(); } q.globalAlpha = 1;
      const o = q.createRadialGradient(X, 3, 0, X, 3, 140); o.addColorStop(0, 'rgba(255,255,255,.95)'); o.addColorStop(.09, `rgba(${c},.8)`); o.addColorStop(.35, `rgba(${c},.3)`); o.addColorStop(1, `rgba(${c},0)`); q.fillStyle = o; q.fillRect(X - 150, 0, 300, 150); return { c: k, x: x0 }; });
    g.globalCompositeOperation = 'lighter'; beams.forEach(b => { g.globalAlpha = .42; g.drawImage(b.c, b.x, 0, b.c.width * 2, b.c.height * 2); }); g.globalAlpha = 1;
    LIGHTS.forEach((c, i) => { const X = W * (.14 + i * .24), o = g.createRadialGradient(X, 2, 0, X, 2, 46); o.addColorStop(0, '#fff'); o.addColorStop(.18, `rgba(${c},.95)`); o.addColorStop(1, `rgba(${c},0)`); g.fillStyle = o; g.fillRect(X - 50, 0, 100, 50); });
    for (const s of stars) { g.fillStyle = `rgba(255,246,222,${s.a})`; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 6.3); g.fill(); if (s.a > .6) { g.fillStyle = 'rgba(255,246,222,.08)'; g.beginPath(); g.arc(s.x, s.y, s.r * 4, 0, 6.3); g.fill(); } }
    sx.setTransform(1, 0, 0, 1, 0, 0); sx.drawImage(base, 0, 0); base = null; lit = true;
  }
  function layout() {
    seed = 1957; dpr = Math.min(devicePixelRatio || 1, 2); W = hero.clientWidth; H = hero.clientHeight; CW = zone.clientWidth; CH = zone.clientHeight;
    for (const [c, w, h] of [[stage, W, H], [comb, CW, CH]]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    lights.width = Math.ceil(W / 2); lights.height = Math.ceil(H / 2); curtain();
    const small = CW < 700, n = small ? 18 : CW < 1100 ? 28 : 38, coarse = Math.round(n * .42), pc = CW / (coarse + (n - coarse) * .78), spine = CH * .4;
    geo = { spine, top: CH * .1, bottom: CH - spine, small }; tortoise = tortoiseShell(comb.width, comb.height);
    const scale = [0, 3, 5, 6, 7, 10], root = small ? 52 : 40; let x = 0, k = 0; teeth = []; // E blues, low teeth on the left
    for (let i = 0; i < n; i++) { const c = i < coarse, p = c ? pc : pc * .78; if (i) k += c || (i - coarse) % 2 === 0 ? 1 : 0;
      teeth.push({ x: x + p / 2, w: p * .7, d: 0, v: 0, g: 0, m: root + 12 * Math.floor(k / 6) + scale[k % 6], L: Math.min(3, Math.floor((x + p / 2) / CW * 4)) }); x += p; }
    draw(performance.now());
  }

  /* ---------- one frame ---------- */
  function toothPath(t) {
    const { top, bottom } = geo, w = t.w / 2, N = 7, tip = w * .7, h = bottom - top - tip, L = [], R = [];
    for (let i = 0; i <= N; i++) { const k = i / N, y = bottom - k * h, hw = w * (1 - .36 * k), dx = t.d * Math.pow(k, 1.9); L.push([t.x - hw + dx, y]); R.push([t.x + hw + dx, y]); }
    const p = new Path2D(); p.moveTo(L[0][0] - w * .4, bottom + 6); p.quadraticCurveTo(L[0][0], bottom, L[1][0], L[1][1]);
    for (let i = 2; i <= N; i++) p.lineTo(...L[i]); const a = L[N], b = R[N]; p.bezierCurveTo(a[0] + t.d * .05, a[1] - tip * 1.3, b[0] + t.d * .05, b[1] - tip * 1.3, b[0], b[1]);
    for (let i = N - 1; i > 0; i--) p.lineTo(...R[i]); p.quadraticCurveTo(R[0][0], bottom, R[0][0] + w * .4, bottom + 6); p.closePath(); return p;
  }
  function draw(now) {
    if (glow.some(g => g) || ring.length || lit) { lit = glow.some(g => g) || ring.length > 0; // half-size layer: only the light that changes
      gx.setTransform(1, 0, 0, 1, 0, 0); gx.clearRect(0, 0, lights.width, lights.height); gx.scale(.5, .5);
      for (let i = 0; i < 4; i++) if (glow[i]) { gx.globalAlpha = Math.min(1, glow[i]); gx.drawImage(beams[i].c, beams[i].x, 0, beams[i].c.width * 2, beams[i].c.height * 2); } gx.globalAlpha = 1;
      if (ring.length) for (const s of stars) { let k = 0, L = 0; for (const r of ring) { const age = (now - r.t) / 1000, d = Math.hypot(s.x - r.x, s.y - H * .8), q = Math.exp(-Math.pow((d - age * 900) / 95, 2)) * Math.max(0, 1 - age / 1.3); if (q > k) k = q, L = r.L; }
        if (k > .08) { const c = LIGHTS[L].map(z => z + (255 - z) * .5 | 0); gx.fillStyle = `rgba(${c},${k * .3})`; gx.beginPath(); gx.arc(s.x, s.y, s.r * 5 * (.6 + k), 0, 6.3); gx.fill(); gx.fillStyle = `rgba(${c},${Math.min(1, k * 1.4)})`; gx.beginPath(); gx.arc(s.x, s.y, s.r * (1 + k), 0, 6.3); gx.fill(); } } }
    const { top, bottom: y, spine, small } = geo; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, comb.width, comb.height);
    const pat = cx.createPattern(tortoise, 'no-repeat'); pat.setTransform(new DOMMatrix([1 / dpr, 0, 0, 1 / dpr, 0, 0])); cx.scale(dpr, dpr);
    for (const t of teeth) { const p = toothPath(t), c = LIGHTS[t.L]; cx.fillStyle = pat; cx.fill(p);
      let g = cx.createLinearGradient(t.x - t.w / 2, 0, t.x + t.w / 2, 0); g.addColorStop(0, 'rgba(26,6,0,.78)'); g.addColorStop(.2, 'rgba(60,18,0,.12)'); g.addColorStop(.33, 'rgba(255,228,176,.66)'); g.addColorStop(.43, 'rgba(255,200,120,.08)'); g.addColorStop(.76, 'rgba(40,10,0,.32)'); g.addColorStop(.93, 'rgba(16,3,0,.8)'); g.addColorStop(1, 'rgba(255,170,90,.35)'); cx.fillStyle = g; cx.fill(p);
      g = cx.createLinearGradient(0, top, 0, y); const e = .3 + t.g * .7; g.addColorStop(0, `rgba(${c},${e})`); g.addColorStop(.5, `rgba(${c},${e * .35})`); g.addColorStop(1, `rgba(${c},${t.g * .3})`); cx.globalCompositeOperation = 'screen'; cx.fillStyle = g; cx.fill(p); cx.globalCompositeOperation = 'source-over'; }
    cx.fillStyle = pat; cx.fillRect(0, y, CW, spine); const dk = cx.createLinearGradient(0, y, 0, CH); dk.addColorStop(0, 'rgba(34,9,2,0)'); dk.addColorStop(.2, 'rgba(34,9,2,.62)'); dk.addColorStop(.6, 'rgba(34,9,2,.62)'); dk.addColorStop(1, 'rgba(34,9,2,.2)'); cx.fillStyle = dk; cx.fillRect(0, y, CW, spine); const g0 = cx.createLinearGradient(0, y, 0, CH);
    g0.addColorStop(0, 'rgba(20,4,0,.5)'); g0.addColorStop(.05, 'rgba(255,214,150,.5)'); g0.addColorStop(.13, 'rgba(255,190,110,.05)'); g0.addColorStop(.5, 'rgba(30,8,0,.25)'); g0.addColorStop(.64, 'rgba(255,226,180,.2)'); g0.addColorStop(.7, 'rgba(255,220,170,.03)'); g0.addColorStop(1, 'rgba(14,2,0,.85)'); cx.fillStyle = g0; cx.fillRect(0, y, CW, spine);
    cx.globalCompositeOperation = 'screen'; for (let i = 0; i < 4; i++) { const X = CW * (.125 + i * .25), q = cx.createRadialGradient(X, y, 0, X, y, CW * .2); q.addColorStop(0, `rgba(${LIGHTS[i]},${.1 + glow[i] * .45})`); q.addColorStop(1, `rgba(${LIGHTS[i]},0)`); cx.fillStyle = q; cx.fillRect(X - CW * .2, y, CW * .4, spine); } cx.globalCompositeOperation = 'source-over';
    const fs = small ? 21 : Math.min(38, CW / 36), ty = y + spine * .38, txt = small ? 'Beale Street Barber Shop' : 'Beale Street Barber Shop   \u00b7   Wilmington, North Carolina'; // gold stamp, as on an old pocket comb
    cx.textBaseline = 'middle'; cx.textAlign = 'center'; cx.font = `${fs}px Shrikhand, serif`; cx.fillStyle = 'rgba(20,4,0,.85)'; cx.fillText(txt, CW / 2, ty - 1.3); cx.shadowColor = 'rgba(20,4,0,.7)'; cx.shadowBlur = 8 * dpr;
    const f = cx.createLinearGradient(0, ty - fs / 2, 0, ty + fs / 2); f.addColorStop(0, '#fff3c4'); f.addColorStop(.5, '#f0c05c'); f.addColorStop(1, '#ffe59c'); cx.fillStyle = f; cx.fillText(txt, CW / 2, ty); cx.shadowBlur = 0; cx.shadowColor = 'transparent';
  }
  function step(now) {
    const dt = Math.min(.034, (now - last) / 1000 || .016); last = now; let busy = false;
    for (const t of teeth) { const f = 2 * Math.PI * (7.5 + (t.m - 40) * .11); for (let i = 0; i < 6; i++) { t.v += (-f * f * t.d - 5.2 * t.v) * dt / 6; t.d += t.v * dt / 6; } t.g *= Math.exp(-dt * 2.7);
      if (Math.abs(t.d) > .12 || Math.abs(t.v) > 4 || t.g > .012) busy = true; else t.d = t.v = t.g = 0; }
    glow = glow.map(g => { g *= Math.exp(-dt * 2.4); if (g > .012) busy = true; return g > .012 ? g : 0; }); ring = ring.filter(r => now - r.t < 1300); if (ring.length) busy = true;
    draw(now); raf = busy && !document.hidden ? requestAnimationFrame(step) : 0;
  }
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };

  /* ---------- sound: plucked strings worked out in the browser, nothing downloaded ---------- */
  let ac, out, muted = false; const cache = {};
  function audio() { const A = window.AudioContext || window.webkitAudioContext; if (!ac && A) { ac = new A(); out = ac.createGain(); out.gain.value = .55; const k = ac.createDynamicsCompressor(); out.connect(k); k.connect(ac.destination); } if (ac && ac.state === 'suspended') ac.resume(); }
  function string(m) {
    if (cache[m]) return cache[m]; const sr = ac.sampleRate, f = 440 * 2 ** ((m - 69) / 12), P = sr / f, N = Math.max(2, Math.floor(P - .5)), len = Math.floor(sr * 1.7), b = ac.createBuffer(1, len, sr), o = b.getChannelData(0), r = new Float32Array(N), damp = .9965 - Math.min(.012, f / 180000);
    let lp = 0; for (let i = 0; i < N; i++) { lp += ((Math.random() * 2 - 1) - lp) * .5; r[i] = lp; }
    for (let i = 0, j = 0; i < len; i++) { const n = (j + 1) % N, y = r[j]; r[j] = (y + r[n]) * .5 * damp; j = n; o[i] = y * Math.min(1, (len - i) / 4000) * 1.6; }
    return cache[m] = { b, rate: (N + .5) / P };
  }
  function sound(m, v) { if (!ac || muted) return; const q = string(m), s = ac.createBufferSource(), g = ac.createGain(); s.buffer = q.b; s.playbackRate.value = q.rate; g.gain.value = v; s.connect(g); g.connect(out); s.start(); }
  function pluck(i, dir = 1, vol = .8, quiet) {
    const t = teeth[i]; if (!t) return; if (!still.matches) { t.d = dir * Math.min(15, t.w * .8); t.v = 0; ring.push({ x: t.x, t: performance.now(), L: t.L }); if (ring.length > 7) ring.shift(); }
    t.g = 1; glow[t.L] = Math.min(1, glow[t.L] + .5); if (!quiet) sound(t.m, vol); wake();
  }
  const at = x => { let b = 0, d = 1e9; teeth.forEach((t, i) => { const e = Math.abs(t.x - x); if (e < d) d = e, b = i; }); return b; };

  /* ---------- hands ---------- */
  let prev = null, cur = 6, down = false, hinted = false; const hintEl = document.getElementById('hint');
  const hint = () => { if (!hinted) { hinted = true; hintEl.classList.add('gone'); } };
  function run(e) { const i = at(e.offsetX); if (prev === null) pluck(i); else if (i !== prev) { const s = Math.sign(i - prev); for (let k = prev + s; k !== i + s; k += s) pluck(k, s, .62); } prev = cur = i; hint(); }
  zone.addEventListener('pointerdown', e => { stop(); audio(); down = true; prev = null; run(e); });
  zone.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' && !down) return; if (!down && prev === null) { prev = at(e.offsetX); return; } if (timer) return; run(e); });
  for (const n of ['pointerup', 'pointercancel', 'pointerleave']) zone.addEventListener(n, () => { down = false; prev = null; });
  zone.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (d) { e.preventDefault(); stop(); audio(); cur = (cur + d + teeth.length) % teeth.length; pluck(cur, d); hint(); } else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); audio(); pluck(cur); hint(); } });

  /* an original 12-bar line on the same teeth */
  const bar = { I: [0, 12, 15, 17, 18, 17, 15, 12], IV: [5, 17, 15, 17, 22, 17, 15, 12], V: [7, 19, 22, 19, 17, 15, 12, 10], T: [24, 22, 19, 18, 17, 15, 12, 7] }, song = 'I IV I I IV IV I I V IV I T'.split(' ').flatMap(b => bar[b]);
  const play = document.getElementById('play'), mute = document.getElementById('mute'); let timer = 0, pos = 0;
  function stop() { if (!timer) return; clearTimeout(timer); timer = 0; play.textContent = 'Play the blues'; }
  function beat() {
    if (pos >= song.length) { stop(); pluck(0); return; } let m = 40 + song[pos]; const lo = teeth[0].m, hi = teeth[teeth.length - 1].m; while (m < lo) m += 12; while (m > hi) m -= 12;
    const c = teeth.flatMap((t, i) => t.m === m ? [i] : []), long = pos % 2 === 0; if (c.length) pluck(c[pos % c.length], long ? 1 : -1, long ? .85 : .6); pos++; timer = setTimeout(beat, long ? 285 : 155);
  }
  play.addEventListener('click', () => { audio(); hint(); if (timer) return stop(); pos = 0; play.textContent = 'Stop the blues'; beat(); });
  mute.addEventListener('click', () => { muted = !muted; mute.textContent = muted ? 'Sound is off' : 'Sound is on'; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else wake(); });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) stop(); }).observe(hero);

  let rw = innerWidth; layout(); document.fonts.load('30px Shrikhand').then(() => draw(performance.now())).catch(() => {});
  addEventListener('resize', () => { if (innerWidth === rw && matchMedia('(pointer: coarse)').matches) return; rw = innerWidth; layout(); });
  if (!still.matches) teeth.forEach((t, i) => setTimeout(() => { if (!hinted) pluck(i, 1, 0, true); }, 500 + i * (geo.small ? 60 : 34)));
  window.__comb = { state: () => ({ teeth, raf, playing: !!timer, muted, ac: ac && ac.state }) };
})();
