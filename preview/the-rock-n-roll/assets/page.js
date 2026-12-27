// The rental shelf, the neon sign, the menu and the preview form.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = (q, r = document) => [...r.querySelectorAll(q)], CW = 320, CH = 262, N = 21;
  const wait = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 900 }) : f => setTimeout(f, 60);
  // four pairs of colours: boot and wheels, then laces and toe stop
  const WAYS = [null, [[268, .74, .86], [48, .78, 1]], [[46, .80, 1], [272, .70, .80]], [[338, .60, 1], [172, .62, .88]]], sheets = [];
  const rgb = (h, s, v) => { h /= 60; const i = Math.floor(h), f = h - i, p = v * (1 - s), q = v * (1 - s * f), t = v * (1 - s * (1 - f)); return [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i % 6]; };
  function paint(img, way) {
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); if (!way) return Promise.resolve(c);
    const A = way.map(([h, s]) => rgb(h, s, 1)); let row = 0; // one strip of the sheet at a time, so nothing stalls
    return new Promise(ok => { const strip = () => { const I = x.getImageData(0, row, c.width, 131), d = I.data; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), s = (mx - mn) / (mx || 1); let w = -1, full; if (s > .035 && mn === r && b > g * .8 && g > r) { w = 0; full = .70; } else if (s > .2 && mx === r && b >= g * .98) { w = 1; full = .46; } if (w < 0) continue; const u = Math.min(1, s / full), T = A[w], v = mx * way[w][2]; d[i] = v * (1 - u + u * T[0]); d[i + 1] = v * (1 - u + u * T[1]); d[i + 2] = v * (1 - u + u * T[2]); } x.putImageData(I, 0, row); row += 131; row < c.height ? wait(strip) : ok(c); }; wait(strip); });
  }
  const boxes = $('.box').map(el => ({ el, c: +(el.dataset.c || el.parentNode.dataset.c), f: 0, cv: null, x: null, on: 0 }));
  // 21 real pictures, 3 degrees apart: always exactly one of them on screen
  const show = b => { const f = Math.max(0, Math.min(N - 1, Math.round(b.f))); if (f === b.drawn) return; b.drawn = f; b.x.clearRect(0, 0, CW, CH); b.x.drawImage(sheets[b.c], f % 7 * CW, Math.floor(f / 7) * CH, CW, CH, 0, 0, CW, CH); };
  const live = new Set(); let raf = 0; const FACE = N - 1;
  function tick(t) { raf = 0; for (const b of live) { const p = Math.min(1, Math.max(0, (t - b.t0) / b.ms)), e = p * p * (3 - 2 * p); b.f = b.from + (b.to - b.from) * e; show(b); if (p === 1) { live.delete(b); if (b.back) { b.back = 0; turn(b, 0, 1100, 500); } } } if (live.size) raf = requestAnimationFrame(tick); }
  function turn(b, to, ms = 1000, delay = 0) { if (calm || !b.x) return; b.t0 = performance.now() + delay; b.ms = ms; b.from = b.f; b.to = to; live.add(b); if (!raf) raf = requestAnimationFrame(tick); }
  // turn to face you, laces first, then back
  const whirl = b => { if (calm || !b.x) return; b.back = 1; turn(b, FACE); };
  const of = el => boxes.find(b => b.el === el || b.el.parentNode === el);
  const img = new Image(); let started = false;
  const start = () => { if (started) return; started = true; img.src = 'assets/shelf.webp'; img.decode().then(async () => {
    for (let i = 0; i < 4; i++) sheets[i] = await paint(img, WAYS[i]);
    const seen = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; seen.unobserve(e.target); const b = of(e.target), i = [...b.el.closest('ul,.line,.who').querySelectorAll('.box')].indexOf(b.el); b.f = FACE; show(b); turn(b, 0, 1200, 350 + i * 90); }), { threshold: .6 });
    boxes.forEach(b => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; b.cv = c; b.x = c.getContext('2d'); show(b); b.el.firstElementChild.replaceWith(c); seen.observe(b.el); });
  }).catch(() => { }); };
  new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); start(); } }, { rootMargin: '700px' }).observe(document.getElementById('rack'));

  // take a skate off the shelf: it turns to show itself. The names stay on this page.
  $('.cub').forEach(a => { const go = () => whirl(of(a)); a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { of(a).back = 0; turn(of(a), FACE); } }); a.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') turn(of(a), 0, 1000, 150); }); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) go(); }); a.addEventListener('click', e => { e.preventDefault(); if (!a.matches(':hover') || !matchMedia('(hover:hover)').matches) go(); pick(a); }); });
  let picked; function pick(a) { if (picked) picked.classList.remove('picked'); picked = a; a.classList.add('picked'); }
  $('a[data-stay]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
  $('.line .box,.who .box').forEach(el => el.addEventListener('pointerenter', () => whirl(of(el))));

  // menu names lead to their place on the shelf
  const menu = document.getElementById('menu');
  $('header nav a, footer nav a').forEach(a => a.addEventListener('click', e => { const t = document.querySelector(a.getAttribute('href')); menu.open = false; if (!t) return; if (t.classList.contains('cub') || t.classList.contains('bay')) { e.preventDefault(); t.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); const c = t.classList.contains('cub') ? t : null; if (c) { pick(c); c.focus({ preventScroll: true }); setTimeout(() => whirl(of(c)), 500); } else $('.cub', t).forEach((x, i) => setTimeout(() => whirl(of(x)), 500 + i * 110)); } }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.firstElementChild.focus(); } });
  document.addEventListener('click', e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });

  // the sign warms up one letter at a time, once
  const neon = document.getElementById('neon'); $('i', neon).forEach((l, i) => l.style.transitionDelay = i * 32 + 'ms');
  if (calm) neon.classList.add('lit'); else new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { neon.classList.add('lit'); o.disconnect(); } }, { threshold: .15 }).observe(neon);

  document.getElementById('send').addEventListener('click', () => { document.getElementById('note').textContent = 'This is a design preview. Please contact The Rock ‘n’ Roll at 910.719.4019.'; });
  document.getElementById('form').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); document.getElementById('send').click(); } });
  document.getElementById('form').addEventListener('submit', e => { e.preventDefault(); document.getElementById('send').click(); });
})();
