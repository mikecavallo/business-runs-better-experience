(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', e => { if (e.target.closest('a.inert')) e.preventDefault(); });

  // menu
  const heads = $$('.has button'), shut = x => heads.forEach(b => b !== x && b.setAttribute('aria-expanded', 'false'));
  heads.forEach(b => b.addEventListener('click', () => { const o = b.getAttribute('aria-expanded') === 'true'; shut(b); b.setAttribute('aria-expanded', !o); }));
  document.addEventListener('click', e => { if (!e.target.closest('.has')) shut(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const o = heads.find(b => b.getAttribute('aria-expanded') === 'true'); shut(); if (o) o.focus(); } });
  const burger = $('.burger'), nav = $('#nav');
  burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; });

  // lens outlines, 72 points each, for the left lens (outer side is -x)
  const M = 72, pw = (v, p) => Math.sign(v) * Math.abs(v) ** p;
  const S = {
    round: t => [Math.cos(t) * .92, Math.sin(t) * .88],
    oval: t => [Math.cos(t) * 1.04, Math.sin(t) * .68],
    rect: t => [pw(Math.cos(t), .5) * 1.05, pw(Math.sin(t), .5) * .62],
    aviator: t => { const c = Math.cos(t), s = Math.sin(t); return [pw(c, .8) * (1.02 - .2 * Math.max(0, s)) - .16 * Math.max(0, s), pw(s, s < 0 ? .55 : .95) * (s < 0 ? .6 : 1)]; },
    cat: t => { const c = Math.cos(t), s = Math.sin(t); return [pw(c, .7) * 1.06 - (s < 0 && c < 0 ? .12 * -s : 0), pw(s, .72) * .62 - (c < 0 ? .3 * c * c * Math.max(0, -s + .25) : 0)]; }
  };
  const pts = k => Array.from({ length: M }, (_, i) => S[k](i / M * 2 * Math.PI));

  const sea = $('.sea'), cv = $('canvas'), x = cv.getContext('2d'), h1 = $$('h1 span');
  let W, H, D, hz, A, B, fs, text = [];
  const mk = () => { const c = document.createElement('canvas'); c.width = W * D; c.height = H * D; const g = c.getContext('2d'); g.scale(D, D); return [c, g]; };
  const rnd = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(9);
  const glit = Array.from({ length: 420 }, () => ({ x: rnd(), y: rnd() ** 1.25, p: rnd() * 6.3, s: .6 + rnd() * 1.6, w: .5 + rnd() }));
  const FC = [['#ff9a3d', '#fff2d8'], ['#ffd447', '#1d3b57'], ['#f2604e', '#ffe1c9'], ['#cfe9ee', '#5ba3b3'], ['#ff9a3d', '#fff2d8']];
  const fish = Array.from({ length: 17 }, (_, i) => ({ x: rnd(), y: .12 + rnd() * .74, v: (.008 + rnd() * .016) * (i % 3 ? 1 : -1), s: .6 + rnd() * .8, c: FC[i % 5], p: rnd() * 6 }));
  const land = (g, c1, c2) => { g.fillStyle = c1; g.beginPath(); g.moveTo(W * .5, hz); g.bezierCurveTo(W * .62, hz - 16, W * .74, hz - 22, W * .86, hz - 14); g.bezierCurveTo(W * .93, hz - 10, W, hz - 20, W, hz - 20); g.lineTo(W, hz); g.fill();
    const bx = W * .72, k = Math.max(.7, W / 1440) * 1.15; g.fillStyle = c2; g.beginPath(); g.moveTo(bx, hz - 6 * k); g.lineTo(bx, hz - 82 * k); g.quadraticCurveTo(bx + 46 * k, hz - 40 * k, bx + 50 * k, hz - 6 * k); g.fill(); g.beginPath(); g.moveTo(bx - 6 * k, hz - 6 * k); g.lineTo(bx - 6 * k, hz - 66 * k); g.quadraticCurveTo(bx - 30 * k, hz - 30 * k, bx - 32 * k, hz - 6 * k); g.fill(); g.fillStyle = c1; g.beginPath(); g.moveTo(bx - 38 * k, hz); g.lineTo(bx + 56 * k, hz); g.lineTo(bx + 42 * k, hz + 12 * k); g.lineTo(bx - 28 * k, hz + 12 * k); g.fill(); };
  function size() {
    W = sea.clientWidth; H = sea.clientHeight; D = Math.min(2, devicePixelRatio || 1); hz = H * (W < 760 ? .46 : .4); cv.width = W * D; cv.height = H * D;
    let g; [A, g] = mk(); let l = g.createLinearGradient(0, 0, 0, hz); l.addColorStop(0, '#cde9f3'); l.addColorStop(1, '#fbfdfb'); g.fillStyle = l; g.fillRect(0, 0, W, hz);
    land(g, '#a9cdd5', '#fff'); l = g.createLinearGradient(0, hz, 0, H); l.addColorStop(0, '#f7fcfb'); l.addColorStop(.4, '#c9e6ea'); l.addColorStop(1, '#9fd0d8'); g.fillStyle = l; g.fillRect(0, hz, W, H - hz);
    [B, g] = mk(); l = g.createLinearGradient(0, 0, 0, hz); l.addColorStop(0, '#0f6f9e'); l.addColorStop(1, '#8fd0e0'); g.fillStyle = l; g.fillRect(0, 0, W, hz); land(g, '#0c4450', '#ffefc9');
    l = g.createLinearGradient(0, hz, 0, H); l.addColorStop(0, '#0f8a94'); l.addColorStop(.45, '#08616f'); l.addColorStop(1, '#043743'); g.fillStyle = l; g.fillRect(0, hz, W, H - hz);
    const r2 = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(5); g.fillStyle = '#e8c98a'; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .93); for (let i = 0; i <= 12; i++) g.quadraticCurveTo(W * (i + .5) / 13, H * (.88 + r2() * .05), W * (i + 1) / 13, H * (.93 + r2() * .03)); g.lineTo(W, H); g.fill();
    for (let i = 0; i < 26; i++) { const bx = r2() * W, h = 24 + r2() * 60; g.strokeStyle = i % 3 ? '#1d9a6c' : '#e05a58'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx, H * .95); g.quadraticCurveTo(bx + 18, H * .95 - h * .5, bx + (i % 2 ? 6 : -8), H * .95 - h); g.stroke(); }
    const R = sea.getBoundingClientRect(); fs = parseFloat(getComputedStyle(h1[0]).fontSize); text = h1.map(s => { const r = s.getBoundingClientRect(); return [s.textContent, r.left - R.left, r.top - R.top + r.height / 2]; });
  }
  const words = c => { x.font = `800 ${fs}px Unb`; try { x.letterSpacing = -.05 * fs + 'px'; } catch (_) {} x.textBaseline = 'alphabetic'; x.fillStyle = c; text.forEach(([t, l, m]) => { const q = x.measureText(t); x.fillText(t, l, m + (q.fontBoundingBoxAscent - q.fontBoundingBoxDescent) / 2); }); };

  let pos = { x: 0, y: 0 }, to = null, shape = pts('rect'), goal = shape, th = 1.95, vth = 0, up = false, last = 0;
  const swim = (f, T) => { let u = ((f.x + f.v * T) % 1.2 + 1.2) % 1.2 - .1; const y = hz + (H - hz) * f.y * .86 + 18 + Math.sin(T * .8 + f.p) * 5, k = f.s * Math.max(.62, Math.min(1.15, W / 1300)) * (.62 + f.y * .6), w = 34 * k, tail = Math.sin(T * 7 + f.p) * 5 * k;
    x.save(); x.translate(u * W, y); if (f.v < 0) x.scale(-1, 1); x.fillStyle = f.c[0]; x.beginPath(); x.moveTo(-w * .8, 0); x.lineTo(-w * 1.5, -w * .42 + tail); x.quadraticCurveTo(-w * 1.25, 0, -w * 1.5, w * .42 + tail); x.fill(); x.beginPath(); x.moveTo(-w * .3, -w * .4); x.quadraticCurveTo(0, -w * .95, w * .35, -w * .4); x.fill();
    x.beginPath(); x.ellipse(0, 0, w, w * .5, 0, 0, 7); x.fill(); x.save(); x.clip(); x.fillStyle = f.c[1]; x.fillRect(w * .18, -w, w * .2, w * 2); x.fillRect(-w * .42, -w, w * .2, w * 2); x.restore(); x.fillStyle = '#fff'; x.beginPath(); x.arc(w * .64, -w * .1, w * .13, 0, 7); x.fill(); x.fillStyle = '#0b2229'; x.beginPath(); x.arc(w * .67, -w * .1, w * .07, 0, 7); x.fill(); x.restore(); };
  function outline(cx, side, a, k, sy, hinge) { x.beginPath(); shape.forEach(([px, py], i) => { const X = cx + side * px * a * k, y0 = py * a * k, Y = hinge === null ? pos.y + y0 : pos.y + hinge + (y0 - hinge) * sy; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); }
  function draw(ms) {
    const T = calm ? 2 : ms / 1000, dt = Math.min(.04, (ms - last) / 1000 || .016); last = ms;
    const a = Math.min(168, Math.max(66, W * .105)), d = a * 1.28;
    if (!to) { const s = Math.sin(T * .45); pos.x = W * (W < 760 ? .5 : .64) + s * W * (W < 760 ? .12 : .13); pos.x = Math.max(d + a * 1.3, Math.min(W - d - a * 1.3, pos.x)); pos.y = hz + (H - hz) * .46 + Math.sin(T * .9) * 12; }
    else { const k = calm ? 1 : 1 - Math.exp(-dt * 11); pos.x += (to.x - pos.x) * k; pos.y += (to.y - pos.y) * k; }
    const want = up ? 1.95 : 0; if (calm) th = want; else { vth += ((want - th) * 120 - vth * 13) * dt; th += vth * dt; }
    shape = shape.map((p, i) => calm ? goal[i] : [p[0] + (goal[i][0] - p[0]) * Math.min(1, dt * 11), p[1] + (goal[i][1] - p[1]) * Math.min(1, dt * 11)]);
    const top = Math.min(...shape.map(p => p[1])) * a, c = Math.cos(th), see = Math.max(0, Math.min(1, (c + .05) * 1.4)), L = [[pos.x - d, 1], [pos.x + d, -1]];
    x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(A, 0, 0); x.setTransform(D, 0, 0, D, 0, 0);
    x.fillStyle = '#fff'; glit.forEach(g => { const al = .35 + .65 * Math.sin(T * 2.2 * g.w + g.p); if (al <= .05) return; const y = hz + 4 + (H - hz) * g.y, q = .35 + g.y * 1.2, cx = .5 + (g.x - .5) * (.72 + g.y * .9); x.globalAlpha = al; x.beginPath(); x.ellipse(cx * W, y, 26 * g.s * q * Math.max(.6, W / 1440), 3.1 * g.s * q, 0, 0, 7); x.fill(); }); x.globalAlpha = 1; words('#0b2229');
    // through the clip
    L.forEach(([cx, side]) => { x.save(); outline(cx, side, a, 1, c, top); x.clip(); if (see > 0) { x.globalAlpha = see; x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(B, 0, 0); x.setTransform(D, 0, 0, D, 0, 0); fish.forEach(f => swim(f, T)); words('#fff'); x.globalAlpha = 1; } x.fillStyle = see > .02 ? 'rgba(6,47,56,.13)' : 'rgba(10,60,70,.72)'; x.fillRect(0, 0, W, H); const g = x.createLinearGradient(cx - a, pos.y - a, cx + a, pos.y + a); g.addColorStop(.18, '#fff0'); g.addColorStop(.26, '#ffffff38'); g.addColorStop(.36, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore(); });
    // eyeglasses underneath
    x.lineJoin = x.lineCap = 'round'; const br = pos.y + top * .45, in1 = d - a * .98;
    x.strokeStyle = '#0b2229'; x.lineWidth = a * .062; L.forEach(([cx, side]) => { if (th > .35) { x.save(); outline(cx, side, a, .95, 1, null); x.fillStyle = 'rgba(255,255,255,.16)'; x.fill(); x.stroke(); x.restore(); } x.beginPath(); x.moveTo(cx - side * a * 1.02, pos.y + top * .55); x.lineTo(cx - side * a * 1.24, pos.y + top * .62); x.stroke(); });
    x.beginPath(); x.moveTo(pos.x - in1, br); x.quadraticCurveTo(pos.x, br - a * .2, pos.x + in1, br); x.stroke();
    // the clip-on rim, bridge bar and prongs
    x.strokeStyle = '#b8863b'; x.lineWidth = Math.max(2.4, a * .026); L.forEach(([cx, side]) => { outline(cx, side, a, 1, c, top); x.stroke(); });
    x.lineWidth = Math.max(4, a * .05); x.beginPath(); x.moveTo(pos.x - d + a * .55, pos.y + top); x.quadraticCurveTo(pos.x, pos.y + top - a * .1, pos.x + d - a * .55, pos.y + top); x.stroke();
  }
  let seen = true, id; const loop = ms => { draw(ms); id = seen && !calm ? requestAnimationFrame(loop) : 0; }; const kick = () => { if (!B) return; if (calm) draw(performance.now()); else if (!id) id = requestAnimationFrame(loop); };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) kick(); }).observe(sea);
  const aim = e => { const r = sea.getBoundingClientRect(); if (!to) to = {}; to.x = e.clientX - r.left; to.y = e.clientY - r.top; kick(); };
  sea.addEventListener('pointermove', aim); sea.addEventListener('pointerdown', aim); sea.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && to) kick(); });
  const flip = $('#flip'), turn = () => { up = !up; flip.textContent = up ? 'Flip the clip down' : 'Flip the clip up'; flip.setAttribute('aria-pressed', up); kick(); };
  flip.addEventListener('click', turn); sea.addEventListener('click', e => { if (matchMedia('(hover: hover)').matches) turn(); });
  $$('input[name=shape]').forEach(i => i.addEventListener('change', () => { goal = pts(i.value); if (calm) shape = goal; kick(); }));
  const start = () => { size(); document.documentElement.classList.add('lit'); kick(); };
  document.fonts.load('800 60px Unb').then(start, start); addEventListener('resize', () => { if (B) { size(); kick(); } });

  // shape wall
  const wall = $('#wall'), tabs = $$('.tabs button');
  const pick = b => { tabs.forEach(t => { const on = t === b; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; }); wall.setAttribute('aria-labelledby', b.id); const [n, L] = LINES[b.dataset.i];
    wall.innerHTML = L.map((s, k) => `<li style="--i:${k}"><img src="assets/s/${s}" width="200" height="130" alt="${n}, shape ${k + 1}"></li>`).join(''); b.scrollIntoView({ block: 'nearest', inline: 'center' }); };
  tabs.forEach((b, i) => { b.addEventListener('click', () => pick(b)); b.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); const t = tabs[(i + k + tabs.length) % tabs.length]; t.focus(); pick(t); } }); });

  // eye chart magnifier
  const eye = $('.eye'), lens = $('.lens'), inner = $('.lens .lines'), Z = 1.55;
  const mag = (px, py) => { const r = lens.offsetWidth / 2; inner.style.width = eye.offsetWidth + 'px'; lens.style.transform = `translate(${px - r}px,${py - r}px)`; inner.style.transform = `translate(${r - px * Z}px,${r - py * Z}px) scale(${Z})`; eye.classList.add('on'); };
  const at = e => { const r = eye.getBoundingClientRect(); mag(e.clientX - r.left, e.clientY - r.top); };
  eye.addEventListener('pointermove', at); eye.addEventListener('pointerdown', at);
  const rest = () => { const l = $$('h2.lines span', eye)[3].getBoundingClientRect(), r = eye.getBoundingClientRect(); mag(Math.min(l.right - r.left - (innerWidth < 760 ? 52 : 72), eye.offsetWidth - lens.offsetWidth / 2), l.top - r.top + l.height / 2); }; document.fonts.ready.then(rest); eye.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') rest(); }); addEventListener('resize', rest);

  $('form').addEventListener('submit', e => { e.preventDefault(); const m = $('.msg'); let bad; $$('[required]', e.target).forEach(i => { const ok = i.checkValidity(); i.setAttribute('aria-invalid', !ok); if (!ok) bad = bad || i; }); m.hidden = false;
    if (bad) { m.textContent = { n: 'Please enter your name.', e: 'Please enter your email address.', m: 'Please add your question or comment.' }[bad.name]; bad.focus(); } else m.innerHTML = 'This is a design preview. Please contact Opsales at <a href="tel:+15168895800">516-889-5800</a>.'; });
})();
