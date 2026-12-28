(function () {
  const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
  const m = $('.menu'); m.addEventListener('click', () => { const o = $('.top').classList.toggle('open'); m.setAttribute('aria-expanded', o); });
  /* Links to pages that don't exist in this preview do nothing. */
  document.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; const h = a.getAttribute('href'); if (h.startsWith('#')) { $('.top').classList.remove('open'); m.setAttribute('aria-expanded', false); return; } if (/^(tel|mailto):/.test(h) || a.closest('.concept,footer')) return; e.preventDefault(); });
  const names = { a: 'ages 4-6', b: 'ages 7-15', c: 'adults', d: 'appointment only' };
  $$('.pick button').forEach(b => b.addEventListener('click', () => { const f = b.dataset.f; let n = 0; $$('.pick button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.week li').forEach(l => { const on = !f || l.dataset.w.includes(f); l.classList.toggle('off', !on); n += on; }); $$('.day').forEach(d => d.classList.toggle('none', !d.querySelector('li:not(.off)'))); $('#found').textContent = f ? `${n} classes this week for ${names[f]}. `.replace('for appointment', 'by appointment') : ''; }));
  const d = $('.deal button'); d.addEventListener('click', () => { const p = $('#deal'); p.hidden = !p.hidden; d.setAttribute('aria-expanded', !p.hidden); });
  $('form').addEventListener('submit', e => { e.preventDefault(); $('.said').textContent = 'This is a design preview. Please contact Martial Arts of NC at 910-493-3288.'; });
})();
