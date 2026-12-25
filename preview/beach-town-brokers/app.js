(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  $$('[data-x]').forEach(a => a.addEventListener('click', e => e.preventDefault()));

  // menus
  const mbtn = $('#mbtn'), nav = $('#nav'), subs = $$('.has>button');
  const shut = keep => subs.forEach(b => b !== keep && b.setAttribute('aria-expanded', 'false'));
  const menu = o => { nav.classList.toggle('open', o); mbtn.setAttribute('aria-expanded', o); };
  mbtn.addEventListener('click', () => menu(!nav.classList.contains('open')));
  subs.forEach(b => {
    b.addEventListener('click', () => { const o = b.getAttribute('aria-expanded') !== 'true'; shut(b); b.setAttribute('aria-expanded', o); });
    const li = b.parentElement;
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && innerWidth > 1000) { shut(b); b.setAttribute('aria-expanded', 'true'); } });
    li.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && innerWidth > 1000) b.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.has')) shut(); if (!e.target.closest('header')) menu(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const b = subs.find(b => b.getAttribute('aria-expanded') === 'true');
    if (b) { shut(); b.focus(); } else if (nav.classList.contains('open')) { menu(false); mbtn.focus(); }
  });
  $$('nav a[href="#connect"]').forEach(a => a.addEventListener('click', () => menu(false)));

  // the town
  const scene = $('#scene'), card = $('#card'), pcs = $$('.pc'), flat = $('#flat'), live = $('#live');
  const size = () => {
    const w = innerWidth, h = scene.clientHeight;
    scene.style.setProperty('--k', w > 1000 ? Math.max(.62, Math.min(w / (w < 1380 ? 1560 : 1440), h / (w < 1380 ? 1180 : 910), 1.3)) : Math.max(.4, w / 830));
  };
  size(); addEventListener('resize', size);
  // every piece has its own hinge: a chases the target with a little spring
  const hinge = pcs.map((p, i) => ({ p, a: calm ? 90 : 4, v: 0, wait: calm ? 0 : 160 + (parseFloat(getComputedStyle(p).getPropertyValue('--z')) + 200) * 1.5 + i * 60 }));
  let want = 90, yaw = 0, yawWant = 0, raf = 0, last = 0, t0 = performance.now(), seen = true;
  const draw = now => {
    raf = 0;
    const dt = Math.min(32, now - (last || now - 16)) / 1000; last = now;
    let busy = false;
    for (const h of hinge) {
      if (now - t0 < h.wait) { busy = true; continue; }
      h.v += ((want - h.a) * 95 - h.v * 12.5) * dt; h.a += h.v * dt;
      if (h.a > 97) { h.a = 97; h.v *= -.3; } if (h.a < 2) { h.a = 2; h.v *= -.2; }
      if (Math.abs(want - h.a) > .05 || Math.abs(h.v) > .2) busy = true; else { h.a = want; h.v = 0; }
      h.p.style.setProperty('--a', h.a.toFixed(2));
    }
    yaw += (yawWant - yaw) * (1 - Math.exp(-7 * dt));
    if (Math.abs(yawWant - yaw) > .01) busy = true;
    card.style.setProperty('--yaw', yaw.toFixed(3) + 'deg'); scene.style.setProperty('--yawn', yaw.toFixed(3));
    if (busy && seen) wake(); else last = 0;
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const jump = () => { hinge.forEach(h => { h.a = want; h.p.style.setProperty('--a', want); }); card.style.setProperty('--yaw', (yaw = yawWant) + 'deg'); };
  const go = () => calm ? jump() : wake();
  if (!calm) { hinge.forEach(h => h.p.style.setProperty('--a', 4)); wake(); }
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go(); }).observe(scene);

  const fold = down => { want = down ? 3 : 90; t0 = performance.now(); hinge.forEach((h, i) => h.wait = i * 45); flat.setAttribute('aria-pressed', down); flat.textContent = down ? 'Stand the town up' : 'Fold the town flat'; go(); };
  flat.addEventListener('click', () => fold(want > 45));

  const picks = $$('[data-pick]');
  const pick = k => {
    const cur = $('.pc.on'), off = !k || (cur && cur.dataset.s === k);
    pcs.forEach(p => p.classList.toggle('on', !off && p.dataset.s === k));
    picks.forEach(b => b.setAttribute('aria-pressed', !off && b.dataset.pick === k));
    card.classList.toggle('has-pick', !off);
    if (off) { live.textContent = ''; return; }
    const b = picks.find(b => b.dataset.pick === k);
    live.textContent = b.textContent + ' selected';
    if (want < 45) fold(false);
    if (k === 'dev' || !calm) { const p = $('.pc.on'); yawWant = Math.max(-4, Math.min(4, -(p.offsetLeft + parseFloat(getComputedStyle(p).getPropertyValue('--x')) + p.offsetWidth / 2) / 60)); go(); }
  };
  picks.forEach(b => b.addEventListener('click', () => pick(b.dataset.pick)));

  // drag to turn the card, and with a mouse up or down to work the fold
  let d = null;
  scene.addEventListener('pointerdown', e => { if (e.button) return; d = { x: e.clientX, y: e.clientY, yaw: yawWant, want, moved: false, mouse: e.pointerType === 'mouse', hit: e.target.closest('.pc[data-s]') }; });
  addEventListener('pointermove', e => {
    if (d) {
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.moved && Math.hypot(dx, dy) < 7) return;
      d.moved = true; scene.classList.add('drag');
      yawWant = Math.max(-24, Math.min(24, d.yaw + dx * .07));
      if (d.mouse) { want = Math.max(3, Math.min(90, d.want - dy * .4)); hinge.forEach(h => h.wait = 0); }
      go();
    } else if (e.pointerType === 'mouse' && !calm && e.target.closest('.hero')) { if (!$('.pc.on')) { yawWant = (e.clientX / innerWidth - .5) * -5; go(); } }
  });
  const end = e => {
    if (!d) return;
    scene.classList.remove('drag');
    if (!d.moved && e.type === 'pointerup' && d.hit) pick(d.hit.dataset.s);
    if (d.moved && d.mouse) fold(want < 48);
    d = null;
  };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);

  // the folded photographs
  const strip = $('#strip'), open = $('#open');
  let o = 100, moved = false;
  const show = v => { o = v; const th = (100 - v) * .78; strip.style.setProperty('--th', th.toFixed(2)); strip.style.setProperty('--cos', Math.cos(th * Math.PI / 180).toFixed(4)); open.value = v; };
  const glide = to => { const from = o, s = performance.now(); const f = n => { if (moved) return; const p = Math.min(1, (n - s) / 1300), q = 1 - Math.pow(1 - p, 4); show(from + (to - from) * q); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  open.addEventListener('input', () => { moved = true; show(+open.value); });
  if (!calm) {
    show(12);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); glide(100); } }, { threshold: .25 });
    io.observe(strip);
  }
  let g = null;
  strip.addEventListener('pointerdown', e => { if (!e.button) g = { x: e.clientX, o, side: e.clientX > innerWidth / 2 ? 1 : -1 }; });
  addEventListener('pointermove', e => { if (g && Math.abs(e.clientX - g.x) > 5) { moved = true; show(Math.max(0, Math.min(100, g.o + (e.clientX - g.x) * g.side * .22))); } });
  addEventListener('pointerup', () => g = null); addEventListener('pointercancel', () => g = null);

  $('#form').addEventListener('submit', e => { e.preventDefault(); $('#note').textContent = 'This is a design preview. Please contact Beach Town Brokers at 910-616-2123.'; });
})();
