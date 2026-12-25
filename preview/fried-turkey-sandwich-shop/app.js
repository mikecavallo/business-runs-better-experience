(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // menus
  const nav = $('#nav'), bg = $('.burger'), shut = k => $$('.drop.open').forEach(d => { if (d !== k) { d.classList.remove('open'); $('.dbtn', d).setAttribute('aria-expanded', 'false'); } });
  const menu = o => { nav.classList.toggle('open', o); bg.setAttribute('aria-expanded', o); bg.textContent = o ? 'Close' : 'Menu'; if (!o) shut(); };
  bg.onclick = () => menu(!nav.classList.contains('open'));
  $$('.dbtn').forEach(b => b.onclick = () => { const d = b.parentNode; shut(d); b.setAttribute('aria-expanded', d.classList.toggle('open')); });
  addEventListener('click', e => { if (!e.target.closest('.drop')) shut(); if (!e.target.closest('header')) menu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { const d = $('.drop.open'); if (d) { shut(); $('.dbtn', d).focus(); } else if (nav.classList.contains('open')) { menu(false); bg.focus(); } } });
  $$('.inert').forEach(a => a.addEventListener('click', e => e.preventDefault()));
  nav.addEventListener('click', e => { if (e.target.closest('a:not(.inert)')) menu(false); });
  // dishes
  const tabs = $$('[role=tab]'), pick = (t, f) => { tabs.forEach(x => { const on = x === t, p = $('#' + x.getAttribute('aria-controls')); x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; p.hidden = !on; p.classList.toggle('in', on); }); if (f) t.focus(); };
  tabs.forEach((t, i) => { t.onclick = () => pick(t); t.onkeydown = e => { const n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n !== undefined) { e.preventDefault(); pick(tabs[(n + tabs.length) % tabs.length], 1); } }; });
  // today, from the shop's own time zone
  const day = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'America/New_York' }).format(new Date()); $$('#week li').forEach(l => { if ($('span', l).textContent === day) { l.classList.add('now'); l.setAttribute('aria-current', 'date'); } });
  // preview form
  $('#form').onsubmit = e => { e.preventDefault(); $('.res').hidden = false; };
  // the sauce
  const cv = $('#sauce'), box = $('#plate'), photo = $('.photo'), st = $('.stream'), z = new Image(); let P, kind = 0, raf = 0, last = 0, seen = true, src = null, auto = null, quiet = calm ? 99 : 0, slow = 0, owed = 0;
  $$('.pick button').forEach(b => b.onclick = () => { kind = +b.dataset.k; $$('.pick button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('.stream').classList.toggle('c', !!kind); });
  const LIVE = 11, wake = () => { quiet = 0; if (!raf && P && seen) { last = 0; raf = requestAnimationFrame(tick); } };
  const PATH = [[.345, .07], [.47, .06], [.55, .13], [.45, .17], [.385, .24], [.49, .24], [.575, .33]];
  const at = u => { const s = u * (PATH.length - 1), i = Math.min(PATH.length - 2, s | 0), f = s - i, e = f * f * (3 - 2 * f), a = PATH[i], b = PATH[i + 1]; return [(a[0] + (b[0] - a[0]) * e) * P.W, (a[1] + (b[1] - a[1]) * e) * P.H]; };
  const drop = (x, y, n) => { const lump = kind ? .45 + Math.random() * 1.1 : 1; P.add(x + (kind ? (Math.random() - .5) * 5 : 0), y + (kind ? (Math.random() - .5) * 4 : 0), .95 * lump * n, kind ? 5 + Math.random() * 3.4 : 7, kind); };
  let px = 0, py = 0;
  const pour = (x, y, n) => { const d = Math.hypot(x - px, y - py), k = Math.min(12, Math.max(1, Math.ceil(d / 3))); for (let i = 1; i <= k; i++) drop(px + (x - px) * i / k, py + (y - py) * i / k, n / k); px = x; py = y; };
  const stream = (x, y) => { if (x === null) { st.classList.remove('on'); return; } st.style.left = x / P.W * 100 + '%'; st.style.height = `calc(${y / P.H * 100}% + 24px)`; st.classList.add('on'); };
  function tick(t) { raf = 0; const dt = last ? Math.min(.05, (t - last) / 1000) : .016; if (last) slow = slow * .9 + (t - last) * .1; last = t; quiet += dt;
    if (auto !== null) { const first = auto === 0; auto += dt / 3; if (auto >= 1) { auto = null; if (!src) stream(null); } else { const [x, y] = at(auto); if (first) { px = x; py = y; } pour(x, y, dt * 60); stream(x, y); quiet = 0; } }
    if (src) { pour(src[0], src[1], dt * 60); stream(src[0], src[1]); quiet = 0; }
    owed += dt * 420 * Math.min(1, (LIVE - quiet) / 3); let n = Math.min(slow > 40 ? 6 : 14, owed | 0); owed = Math.min(20, owed - n); const s0 = performance.now(); while (n-- > 0 && performance.now() - s0 < 14) P.step(); P.shade();
    if (quiet < LIVE && seen) raf = requestAnimationFrame(tick); }
  const xy = e => { const r = photo.getBoundingClientRect(); return [Math.max(4, Math.min(P.W - 5, (e.clientX - r.left) / r.width * P.W)), Math.max(4, Math.min(P.H - 8, (e.clientY - r.top) / r.height * P.H))]; };
  let held = null, hx = 0, timer = 0;
  const begin = p => { held = null; clearTimeout(timer); auto = null; src = p; [px, py] = src; wake(); }; // on touch, wait a moment so a scroll never pours
  box.addEventListener('pointerdown', e => { if (!P || e.button) return; if (e.pointerType === 'mouse') { e.preventDefault(); box.setPointerCapture(e.pointerId); begin(xy(e)); } else { held = xy(e); hx = e.clientX; clearTimeout(timer); timer = setTimeout(() => held && begin(held), 170); } });
  box.addEventListener('pointermove', e => { if (held && Math.abs(e.clientX - hx) > 7) begin(xy(e)); if (src) { src = xy(e); wake(); } });
  const end = e => { clearTimeout(timer); if (held && e && e.type === 'pointerup') { begin(held); setTimeout(end, 260); return; } held = null; if (src) { src = null; stream(null); } }; ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => box.addEventListener(n, end)); addEventListener('blur', end);
  $('#go').onclick = () => { if (!P) return; auto = 0; wake(); };
  $('#again').onclick = () => { if (!P) return; auto = null; end(); stream(null); cv.classList.add('gone'); setTimeout(() => { cancelAnimationFrame(raf); raf = 0; P.clear(); cv.classList.remove('gone'); }, calm ? 0 : 280); };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) { if (quiet < LIVE) wake(); } else { end(); cancelAnimationFrame(raf); raf = 0; } }).observe(box);
  z.onload = () => { const img = $('img', photo), start = () => { P = Pour(cv, z, img); if (calm) { [px, py] = at(0); let k = 0; const f = () => { for (let i = 0; i < 26 && k < 180; i++, k++) { const [x, y] = at(k / 180); pour(x, y, 1); for (let j = 0; j < 6; j++) P.step(); } if (k < 180) setTimeout(f, 0); else P.shade(); }; f(); } else setTimeout(() => { if (auto === null && !src && !P.total()) { auto = 0; wake(); } }, 700); }; img.complete ? start() : img.addEventListener('load', start, { once: true }); };
  z.src = 'assets/z.png';
})();
