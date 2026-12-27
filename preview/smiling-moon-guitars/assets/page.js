// The wall of strings, the menu and the preview form.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = (s, r = document) => [...r.querySelectorAll(s)];
  const menu = document.getElementById('menu'), toast = document.getElementById('toast'); let tt;
  $('header nav a, footer nav a').forEach(a => a.addEventListener('click', e => { menu.open = false; if (a.hash === '#videos') { e.preventDefault(); toast.textContent = 'The Videos page is not part of this homepage preview.'; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 4200); } }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.firstElementChild.focus(); } });
  document.addEventListener('click', e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  const form = document.getElementById('form'), note = document.getElementById('note'), tell = () => { note.textContent = 'This is a design preview. Please contact Smiling Moon Guitars at 704-517-1759.'; };
  document.getElementById('send').addEventListener('click', tell); form.addEventListener('submit', e => { e.preventDefault(); tell(); });

  // every instrument on the list, strung: cross the strings, tap or press a name to pluck them
  const wall = document.getElementById('wall'), box = wall.parentElement, x = wall.getContext('2d'), rows = $('button', box); let W, H, d, L = [];
  // checked: string counts and tunings (qa/facts.md). g = gap before the string, s = short fifth string, soft = sympathetic string
  const n = (...a) => a.map(m => ({ m })), pair = (...a) => a.flatMap(m => [{ m }, { m, g: .28 }]), TUNE = {
    'Electric and Acoustic Guitars': n(40, 45, 50, 55, 59, 64), Basses: n(28, 33, 38, 43), Dobros: n(43, 47, 50, 55, 59, 62), 'Lap Steels': n(48, 52, 55, 57, 60, 64),
    'Pedal Steels': n(47, 50, 52, 54, 56, 59, 64, 68, 63, 66), Mandolins: pair(55, 62, 69, 76), Banjos: [{ m: 67, s: 1 }, ...n(50, 55, 59, 62)], Ukuleles: [67, 60, 64, 69].map(m => ({ m, c: '#f3ead2' })),
    Dulcimers: [{ m: 50 }, { m: 57 }, { m: 62 }, { m: 62, g: .28 }], Sitars: [54, 49, 44, 37, 56, 61, 73].flatMap((m, j) => j < 6 ? [{ m, g: .5 }, { m, soft: 1, g: .5 }, { m, soft: 1, g: .5 }] : [{ m, g: .5 }, { m, soft: 1, g: .5 }]),
    Veenas: [{ m: 34 }, { m: 39 }, { m: 46 }, { m: 51 }, { m: 51, g: 1.9 }, { m: 58 }, { m: 63 }].map(o => ({ ...o, c: '#e3e8ee' })) };
  let raf = 0, last = 0, seen = false;
  function fit() {
    const b = box.getBoundingClientRect(); W = b.width; H = b.height; d = Math.min(devicePixelRatio || 1, 1.5); wall.width = W * d; wall.height = H * d; const wide = W > 760;
    const pad = parseFloat(getComputedStyle(box).paddingLeft); L = []; rows.forEach((r, i) => { const q = r.getBoundingClientRect(), T = TUNE[r.textContent], top = q.top - b.top, t = r.firstElementChild.getBoundingClientRect(), x0 = wide ? Math.max(W * .38, pad + 350) : pad + 4, x1 = W - pad - 4, y0 = wide ? top + 15 : t.bottom - b.top + 13, y1 = top + q.height - (wide ? 15 : 14);
      let u = 0; const at = T.map((m, j) => { if (j) u += m.g === undefined ? 1 : m.g; return u; }), gap = (y1 - y0) / u;
      T.forEach((m, j) => L.push({ r: i, j, m: m.m, soft: m.soft, y: y0 + at[j] * gap, x0: m.s ? x0 + (x1 - x0) * .25 : x0, x1, w: m.soft ? .7 : Math.max(.9, 3.3 - (m.m - 28) * .055), a: 0, z: Math.min(8, gap * 1.3), c: m.soft ? '#b9a77c' : m.c || (m.m < 57 ? '#d9a662' : '#e3e8ee') })); }); draw();
  }
  function draw() {
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H);
    for (const s of L) { const m = (s.x0 + s.x1) / 2, n = s.a > .04 ? 5 : 1; x.lineCap = 'round'; for (let q = 0; q < n; q++) { const v = n === 1 ? 0 : s.a * s.z * [-1, 1, -.5, .5, 0][q]; x.globalAlpha = n === 1 || q === 4 ? 1 : .28; x.beginPath(); x.moveTo(s.x0, s.y); x.quadraticCurveTo(m, s.y + v * 2, s.x1, s.y); x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = s.w + 1.4; x.stroke(); x.strokeStyle = s.c; x.lineWidth = s.w; x.stroke(); } x.globalAlpha = 1; for (const e of [s.x0, s.x1]) { x.fillStyle = '#8a5a16'; x.beginPath(); x.arc(e, s.y, Math.min(3.4, s.w + 1.5), 0, 7); x.fill(); x.fillStyle = '#ffe0a0'; x.beginPath(); x.arc(e - .7, s.y - .8, Math.min(1.7, s.w * .7), 0, 7); x.fill(); } }
  }
  function step(t) { raf = 0; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; let b = false; for (const s of L) if (s.a > .01) { s.a *= Math.exp(-dt * 2.2); b = true; } else s.a = 0; draw(); if (b && seen) raf = requestAnimationFrame(step); }
  const hit = (s, g = 1) => { if (calm) return; s.a = Math.min(1, g); if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  const sound = (s, g) => { if (!s.soft && window.__moon) __moon.play(s.m, g); };
  const strum = i => { rows.forEach((r, k) => r.classList.toggle('on', k === i)); let j = 0; L.filter(s => s.r === i).forEach(s => { setTimeout(() => { hit(s, s.soft ? .35 : .9); sound(s, .2); }, (s.soft ? j : j++) * 46); }); };
  rows.forEach((r, i) => r.addEventListener('click', () => strum(i)));
  let ly = null; box.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = box.getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top; if (ly !== null && Math.abs(py - ly) < 150) for (const s of L) if (px > s.x0 && px < s.x1 && (s.y - py) * (s.y - ly) <= 0 && py !== ly) { hit(s, .45 + Math.min(.55, Math.abs(py - ly) / 40)); sound(s, .16); } ly = py; }); box.addEventListener('pointerleave', () => ly = null);
  let first = true; new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && first && !calm) { first = false; rows.forEach((r, i) => setTimeout(() => L.filter(s => s.r === i).forEach((s, j) => setTimeout(() => hit(s, .6), j * 24)), i * 110)); } }, { threshold: .15 }).observe(box);
  let rt, ow = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fit, 90); }); fit(); document.fonts && document.fonts.ready.then(fit);
})();
