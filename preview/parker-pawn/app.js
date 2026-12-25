(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  $$('a.inert').forEach(a => a.addEventListener('click', e => e.preventDefault()));

  // ---- menu ----
  const nav = $('#nav'), burger = $('.burger'), drops = $$('.drop');
  const shut = but => drops.forEach(d => { if (d !== but) { d.classList.remove('open'); $('.dbtn', d).setAttribute('aria-expanded', 'false'); } });
  const menu = on => { nav.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); burger.textContent = on ? 'Close' : 'Menu'; if (!on) shut(); };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  drops.forEach(d => $('.dbtn', d).addEventListener('click', () => { shut(d); $('.dbtn', d).setAttribute('aria-expanded', d.classList.toggle('open')); }));
  document.addEventListener('click', e => { if (!e.target.closest('header')) menu(false); else if (!e.target.closest('.drop')) shut(); });
  nav.addEventListener('click', e => { if (e.target.closest('a:not(.inert)')) menu(false); });
  document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const d = $('.drop.open'); if (d) { shut(); $('.dbtn', d).focus(); } else if (nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // ---- the ring: 60 rendered frames, 3 degrees apart. Half a turn looks the same as a full one. ----
  const N = 60, cv = $('#ring'), c = cv.getContext('2d'), deg = $('#deg'), im = [];
  let pos = 0, want = 0, vel = 0, raf = 0, held = false, last = 0, shown = -1, touched = false;
  const mod = v => ((v % N) + N) % N;
  const best = i => { if (im[i] && im[i].ok) return i; for (let d = 1; d <= N / 2; d++) for (const k of [mod(i + d), mod(i - d)]) if (im[k] && im[k].ok) return k; return -1; };
  const paint = () => { const i = best(Math.round(mod(pos)) % N); if (i < 0 || i === shown) return; shown = i; c.drawImage(im[i], 0, 0, 840, 840); };
  const step = t => { raf = 0; const dt = Math.min(50, t - last || 16); last = t;
    if (!held && Math.abs(vel) > .0004) { want += vel * dt; vel *= Math.pow(.9965, dt); } else if (!held) vel = 0;
    pos += (want - pos) * (1 - Math.pow(.985, dt)); if (Math.abs(want - pos) < .02 && !vel) pos = want;
    paint(); label(); if (pos !== want || vel) go(); };
  const go = () => { if (!raf) raf = requestAnimationFrame(step); };
  const label = () => { const v = Math.round(((pos * 3) % 360 + 360) % 360 / 3) * 3 % 360; if (document.activeElement !== deg || held) deg.value = v; deg.setAttribute('aria-valuetext', v + ' degrees'); };
  const load = i => new Promise(r => { if (im[i]) return r(); const m = im[i] = new Image(); m.onload = () => { m.ok = true; if (best(Math.round(mod(pos)) % N) === i) { shown = -1; paint(); } r(); }; m.onerror = r; m.src = `assets/r/${i}.webp`; });
  (async () => { await load(0); for (const s of [8, 4, 2, 1]) await Promise.all(Array.from({ length: Math.ceil(N / s) }, (_, k) => load(k * s)));
    if (!calm && !touched && scrollY < innerHeight / 2) { want = pos + 65; last = 0; go(); } })();
  let px = 0, pt = 0;
  cv.addEventListener('pointerdown', e => { if (e.button) return; held = touched = true; vel = 0; want = pos; px = e.clientX; pt = e.timeStamp; cv.setPointerCapture(e.pointerId); cv.classList.add('held'); });
  cv.addEventListener('pointermove', e => { if (!held) return; const dx = e.clientX - px, dt = Math.max(1, e.timeStamp - pt), f = -dx / cv.clientWidth * 48; want += f; vel = vel * .6 + f / dt * .4; px = e.clientX; pt = e.timeStamp; go(); });
  const drop = e => { if (!held) return; held = false; if (calm || e.timeStamp - pt > 90) vel = 0; vel = Math.max(-.05, Math.min(.05, vel)); cv.classList.remove('held'); last = 0; go(); };
  cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop);
  deg.addEventListener('input', () => { touched = true; vel = 0; const cur = ((pos % 120) + 120) % 120; let d = deg.value / 3 - cur; if (d > 60) d -= 120; if (d < -60) d += 120; want = pos + d; if (calm) pos = want; go(); });

  // ---- pick an item and a store, get a ticket ----
  const its = $$('.it'), sts = $$('.st'), paper = $('#paper'), call = $('.call');
  const show = whole => { const i = +$('[name=item]:checked').value, s = +$('[name=store]:checked').value; its.forEach((x, k) => x.hidden = k !== i); sts.forEach((x, k) => x.hidden = k !== s);
    const a = $('a[href^="tel:"]', sts[s]); call.href = a.href; call.textContent = a.textContent.replace('Call ', '');
    if (calm) return; if (whole) paper.animate([{ transform: 'translateY(-46%)', clipPath: 'inset(46% -40px -60px)' }, { transform: 'none', clipPath: 'inset(0 -40px -60px)' }], { duration: 620, easing: 'cubic-bezier(.16,.84,.3,1)' }); else $('.stub').animate([{ transform: 'translateY(-14px) rotate(-1.200deg)' }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1)' }); };
  $$('[name=item]').forEach(x => x.addEventListener('change', () => show(true))); $$('[name=store]').forEach(x => x.addEventListener('change', () => show(false))); 
  if ($('[name=item]:checked').value !== '0' || $('[name=store]:checked').value !== '0') show(false);

  // ---- reviews ----
  const all = $('#all'), rev = $('#rev'), first = all.textContent;
  all.addEventListener('click', () => { const on = rev.classList.toggle('full'); all.setAttribute('aria-expanded', on); all.textContent = on ? 'Show fewer reviews' : first; if (!on) $('.reviews').scrollIntoView(); });

  // ---- preview form: shows a note, sends nothing ----
  const form = $('#quote'), msg = $('.msg');
  form.addEventListener('submit', e => { e.preventDefault(); let bad = null; for (const i of $$('[required]', form)) { const good = i.value.trim() && i.checkValidity(); i.removeAttribute('aria-invalid'); if (!good) { i.setAttribute('aria-invalid', 'true'); bad = bad || i; } } if (bad) { msg.textContent = bad.type === 'email' ? 'Please enter your email address.' : 'Please enter your name.'; bad.focus(); return; } msg.textContent = `This is a design preview. Please contact Parker Pawn & Jewelry at ${call.textContent.replace(/-/g, '\u2011')}.`; });
  form.addEventListener('input', e => e.target.removeAttribute('aria-invalid'));
})();
