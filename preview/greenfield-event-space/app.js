(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', e => { if (e.target.closest('a.inert')) e.preventDefault(); });
  const burger = $('.burger'), nav = $('#nav'), menu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // Paint the party into the empty room. Both photos were taken from the same spot.
  const room = $('.room'), cv = $('.room canvas'), x = cv.getContext('2d'), base = $('.room img'), party = new Image(), mask = document.createElement('canvas'), m = mask.getContext('2d', { willReadFrequently: true }), btn = $('#fill'), hint = $('#hint');
  const MW = 480; let W, H, D, box, R, bits = [], raf = 0, last = null, full = false, drops = [];
  const size = () => { W = room.clientWidth; H = room.clientHeight; D = Math.min(2, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D; const k = Math.max(W / 1637, H / 960), w = 1637 * k, h = 960 * k, [px, py] = getComputedStyle(base).objectPosition.split(' ').map(v => parseFloat(v) / 100); box = [(W - w) * px, (H - h) * py, w, h]; R = Math.max(74, Math.min(170, W * .1)); };
  const reset = () => { mask.width = MW; mask.height = Math.round(MW * 960 / 1637); };
  const dab = (px, py, r) => { const k = MW / box[2], u = (px - box[0]) * k, v = (py - box[1]) * k, q = r * k, g = m.createRadialGradient(u, v, q * .45, u, v, q); g.addColorStop(0, '#000'); g.addColorStop(1, '#0000'); m.fillStyle = g; m.fillRect(u - q, v - q, q * 2, q * 2); };
  const C = ['#ff3f93', '#ffc93a', '#2b6bff', '#19b85a', '#ffffff'];
  const toss = (px, py, n) => { if (calm) return; for (let i = 0; i < n && bits.length < 240; i++) bits.push({ x: px, y: py, vx: (Math.random() - .5) * 420, vy: -120 - Math.random() * 330, a: Math.random() * 6, s: 5 + Math.random() * 7, c: C[Math.random() * 5 | 0], t: 0, w: 5 + Math.random() * 9 }); };
  const line = (px, py) => { const a = last || [px, py], n = Math.max(1, Math.ceil(Math.hypot(px - a[0], py - a[1]) / (R * .22))); for (let i = 1; i <= n; i++) dab(a[0] + (px - a[0]) * i / n, a[1] + (py - a[1]) * i / n, R); last = [px, py]; };
  let t0 = 0; const layer = document.createElement('canvas'), l = layer.getContext('2d');
  const draw = ms => {
    const dt = Math.min(.04, (ms - t0) / 1000 || .016); t0 = ms;
    drops = drops.filter(d => { d.t += dt * 1000; if (d.t < 0) return true; const p = Math.min(1, d.t / 650), e = 1 - (1 - p) ** 3; dab(d.x, d.y, Math.max(8, d.r * e)); if (!d.f) { d.f = 1; toss(d.x, d.y, 9); } return p < 1; });
    if (layer.width !== cv.width || layer.height !== cv.height) { layer.width = cv.width; layer.height = cv.height; }
    l.setTransform(D, 0, 0, D, 0, 0); l.globalCompositeOperation = 'source-over'; l.clearRect(0, 0, W, H); l.drawImage(mask, ...box); l.globalCompositeOperation = 'source-in'; l.drawImage(party, ...box);
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(layer, 0, 0); x.setTransform(D, 0, 0, D, 0, 0);
    bits = bits.filter(b => { b.t += dt; b.vy += 620 * dt; b.vx *= .985; b.x += b.vx * dt; b.y += Math.min(b.vy, 260) * dt; x.save(); x.globalAlpha = Math.max(0, Math.min(1, (2.1 - b.t) * 2)); x.translate(b.x, b.y); x.rotate(b.a + b.t * 3); x.scale(1, Math.cos(b.t * b.w)); x.fillStyle = b.c; x.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * .66); x.restore(); return b.t < 2.1 && b.y < H + 20; });
    raf = bits.length || drops.length ? requestAnimationFrame(draw) : 0;
  };
  const kick = () => { if (box && !raf) { t0 = performance.now(); raf = requestAnimationFrame(draw); } };
  const setFull = v => { full = v; btn.textContent = v ? 'Clear the room' : 'Set it all up'; btn.setAttribute('aria-pressed', v); };
  const covered = () => { const d = m.getImageData(0, 0, mask.width, mask.height).data; let n = 0, c = 0; for (let j = 3; j < d.length; j += 4 * 97) { c++; if (d[j] > 128) n++; } return n / c; };
  const touched = () => { hint.textContent = 'Same room, same spot. Keep going.'; };
  const at = e => { const r = room.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  let down = false;
  room.addEventListener('pointerdown', e => { if (!box || e.target.closest('.bar')) return; down = true; last = null; const p = at(e); line(...p); toss(...p, 12); touched(); kick(); });
  room.addEventListener('pointermove', e => { if (!box || e.target.closest('.bar') || (e.pointerType !== 'mouse' && !down)) { last = null; return; } const p = at(e); if (e.pointerType === 'mouse' && !down) { if (!last) last = p; } line(...p); if (Math.random() < .35) toss(...p, 2); kick(); });
  const up = () => { if (!down) { last = null; return; } down = false; last = null; if (!full && covered() > .62) setFull(true); };
  room.addEventListener('pointerup', up); room.addEventListener('pointercancel', up); room.addEventListener('pointerleave', () => { last = null; if (!full && covered() > .62) setFull(true); });
  btn.addEventListener('click', () => { if (!box) return; if (full) { reset(); drops = []; setFull(false); hint.textContent = 'Drag across the room to set up the party.'; draw(performance.now()); return; }
    setFull(true); hint.textContent = 'Same room, same spot.'; if (calm) { m.fillStyle = '#000'; m.fillRect(0, 0, mask.width, mask.height); draw(performance.now()); return; }
    const n = Math.ceil(W / R / 1.1), k = Math.ceil(H / R / 1.1); for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) drops.push({ x: W * i / n, y: H * j / k, r: R * 1.5, t: -(i * 55 + j * 90 + Math.random() * 90) }); kick(); });
  party.onload = () => { size(); reset(); document.documentElement.classList.add('ready');
    if (calm) { m.fillStyle = '#000'; m.fillRect(0, 0, mask.width * .5, mask.height); draw(performance.now()); return; }
    const pts = Array.from({ length: 12 }, (_, i) => [W * (.02 + i * .043), H * (.42 + Math.sin(i * 1.15) * .2)]); pts.forEach(([a, b], i) => drops.push({ x: a, y: b, r: R * 1.45, t: -(350 + i * 85) })); kick(); };
  party.src = 'assets/party.webp';
  addEventListener('resize', () => { if (party.complete && party.naturalWidth) { size(); draw(performance.now()); } });

  // the glass bay door: drag it, or use the button
  const bay = $('.bay'), door = $('.door'), ob = $('#open'); let o = .1, goal = .1, vel = 0, dr = null, id = 0, moved = false;
  const paint = () => door.style.setProperty('--o', o);
  const step = () => { vel += (goal - o) * .02; vel *= .84; o += vel; if (o > 1) { o = 1; vel *= -.2; } if (o < 0) { o = 0; vel *= -.3; } paint(); id = Math.abs(vel) > .0004 || Math.abs(goal - o) > .002 ? requestAnimationFrame(step) : 0; };
  const go = v => { goal = v; const open = v > .5; ob.textContent = open ? 'Close the bay door' : 'Open the bay door'; ob.setAttribute('aria-pressed', open); if (calm) { o = v; paint(); } else if (!id) id = requestAnimationFrame(step); };
  ob.addEventListener('click', () => go(goal > .5 ? .1 : 1));
  bay.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { dr = [e.clientY, o]; moved = false; bay.setPointerCapture(e.pointerId); cancelAnimationFrame(id); id = 0; vel = 0; } });
  bay.addEventListener('pointermove', e => { if (!dr) return; const d = dr[0] - e.clientY; if (Math.abs(d) > 4) moved = true; o = Math.max(0, Math.min(1, dr[1] + d / bay.clientHeight)); paint(); });
  const drop = () => { if (!dr) return; const was = dr[1]; dr = null; if (moved) go(o > was ? (o - was > .12 ? 1 : was > .5 ? 1 : .1) : (was - o > .12 ? .1 : was > .5 ? 1 : .1)); };
  bay.addEventListener('pointerup', drop); bay.addEventListener('pointercancel', drop); bay.addEventListener('click', () => { if (!moved) go(goal > .5 ? .1 : 1); moved = false; });

  // floor plan
  const svg = $('.draw svg'), keys = $$('.key button');
  keys.forEach(b => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; keys.forEach(k => k.setAttribute('aria-pressed', k === b && on)); svg.classList.toggle('on', on); $$('g', svg).forEach(g => g.classList.toggle('sel', on && g.dataset.g === b.dataset.k)); }));

  const strip = $('.strip'), slide = d => strip.scrollBy({ left: d * strip.clientWidth * .7, behavior: calm ? 'auto' : 'smooth' });
  $('#prev').addEventListener('click', () => slide(-1)); $('#next').addEventListener('click', () => slide(1));

  $('form').addEventListener('submit', e => { e.preventDefault(); const p = $('.msg'); let bad; $$('[required]', e.target).forEach(i => { const ok = i.checkValidity(); i.setAttribute('aria-invalid', !ok); if (!ok) bad = bad || i; }); p.hidden = false;
    if (bad) { p.textContent = { n: 'Please enter your name.', e: 'Please enter your email address.', s: 'Please add a subject.' }[bad.name]; bad.focus(); } else p.innerHTML = 'This is a design preview. Please contact The Greenfield Event Space at <a href="tel:+18436986075">843-698-6075</a>.'; });
})();
