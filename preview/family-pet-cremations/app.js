(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
document.addEventListener('click', e => { if (e.target.closest('[data-x]')) e.preventDefault(); });
const nav = $('#nav'), mb = $('#mbtn');
const menu = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; };
mb.addEventListener('click', () => menu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mb.focus(); } });
$('#form').addEventListener('submit', e => { e.preventDefault(); $('#fs').textContent = 'This is a design preview. Please call Family Pet Cremations at 252-799-6765.'; });

/* ---------- daylight moving slowly over the carving: 0 = from the left, 1 = above, 2 = from the right ---------- */
const plaque = $('#plaque'), cast = $('#cast'); let u = .55, goal = .55, raf = 0, last = 0, seen = true, first = 0, small = innerWidth < 761;
const light = () => { for (const s of $$('.set')) { const i = s.children; i[1].style.opacity = Math.min(1, u).toFixed(3); i[2].style.opacity = Math.max(0, u - 1).toFixed(3); }
  const k = small ? .55 : 1; cast.style.transform = `translate(${((1 - u) * 34 * k).toFixed(1)}px,${(34 * k).toFixed(1)}px) scale(1.05)`; };
function tick(t) {
  raf = 0; const dt = Math.min(3, (t - (last || t)) / 16.7); last = t;
  if (first) { const q = Math.min(1, (t - first) / 7000); goal = u = .1 + 1.15 * q * q * (3 - 2 * q); if (q === 1) first = 0; } // one slow pass when the page opens
  else { u += (goal - u) * (1 - Math.pow(.955, dt)); if (Math.abs(goal - u) < .002) u = goal; }
  light(); if ((first || u !== goal) && seen) raf = requestAnimationFrame(tick); else last = 0;
}
const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
if (!calm) {
  addEventListener('load', () => { first = performance.now(); wake(); });
  plaque.addEventListener('pointermove', e => { const b = plaque.getBoundingClientRect(); first = 0; goal = Math.max(0, Math.min(2, (e.clientX - b.left) / b.width * 2)); wake(); });
  new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) wake(); }).observe(plaque);
}
addEventListener('resize', () => { small = innerWidth < 761; light(); }); light();
const SAY = { dog: 'a sleeping dog', cat: 'a sleeping cat', bird: 'a bird resting on a branch' };
let want = 'dog';
$('#kinds').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const n = want = b.dataset.n;
  $$('#kinds button').forEach(x => x.setAttribute('aria-pressed', x === b));
  let s = $(`.set[data-n=${n}]`);
  if (!s) { s = document.createElement('div'); s.className = 'set'; s.dataset.n = n; s.setAttribute('role', 'img'); s.setAttribute('aria-label', `A wood carving of ${SAY[n]} inside a wreath of leaves`);
    for (const d of 'ltr') { const i = new Image(1000, 1000); i.alt = ''; i.src = `assets/${n}-${d}.webp`; s.append(i); } plaque.append(s); light(); }
  try { await Promise.all([...s.children].map(i => i.decode())); } catch {}
  if (want !== n) return; $$('.set').forEach(x => { x.classList.toggle('on', x === s); x.toggleAttribute('aria-hidden', false); if (x !== s) x.setAttribute('aria-hidden', 'true'); else x.removeAttribute('aria-hidden'); });
});

/* ---------- the area they cover ---------- */
const map = $('#map'), L = [...map.querySelectorAll('g path')], pins = $$('button.pin');
pins.forEach((p, i) => p.addEventListener('click', () => { const o = p.getAttribute('aria-pressed') !== 'true'; pins.forEach((q, j) => { q.setAttribute('aria-pressed', o && i === j); L[j].classList.toggle('on', o && i === j); }); }));
if (!calm && map.getBoundingClientRect().top > innerHeight) { map.classList.add('wait'); new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { map.classList.add('draw'); ob.disconnect(); } }, { threshold: .3 }).observe(map); }
})();
