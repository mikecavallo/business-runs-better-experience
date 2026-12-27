(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)');
  $$('[data-x]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
  const menu = $('.menu'); $$('a', menu).forEach(a => a.addEventListener('click', () => { menu.open = false; }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
  addEventListener('click', e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });

  // the barn doors slide open as you reach them
  const door = $('.door'); let due = 0;
  const slide = () => { due = 0; const r = door.getBoundingClientRect(), t = calm.matches ? 1 : Math.max(0, Math.min(1, (innerHeight * .92 - r.top) / (innerHeight * .62))); door.style.setProperty('--open', (t * t * (3 - 2 * t)).toFixed(3)); };
  addEventListener('scroll', () => { due = due || requestAnimationFrame(slide); }, { passive: true }); addEventListener('resize', slide); slide();

  // hoofprints walk the rail of the arena you choose, and the choice goes into the form
  const NS = 'http://www.w3.org/2000/svg', box = { covered: [8, 33, 100, 100], open: [132, 8, 300, 150] }, ask = $('.ask a'), subject = $('#s'), auto = { covered: 'Covered arena', open: 'Open arena', both: 'Both arenas, rain or shine' };
  const prints = (name, wait) => {
    const g = $(`.${name} .hoof`), [x, y, w, h] = box[name], m = 11, r = 14, p = document.createElementNS(NS, 'path'); g.replaceChildren();
    p.setAttribute('d', `M${x + m + r} ${y + h - m}H${x + w - m - r}a${r} ${r} 0 0 0 ${r} ${-r}V${y + m + r}a${r} ${r} 0 0 0 ${-r} ${-r}H${x + m + r}a${r} ${r} 0 0 0 ${-r} ${r}V${y + h - m - r}a${r} ${r} 0 0 0 ${r} ${r}`);
    const L = p.getTotalLength(), n = Math.round(L / 8.5);
    for (let i = 0; i < n; i++) { const a = p.getPointAtLength(i / n * L), b = p.getPointAtLength((i / n * L + 1) % L), t = Math.atan2(b.y - a.y, b.x - a.x), s = i % 2 ? 2.6 : -2.6, q = document.createElementNS(NS, 'path'); q.setAttribute('d', 'M-2 2.2C-3.3-.8-2-2.9 0-2.9S3.3-.8 2 2.2L.5.2Q0-.5-.5.2Z'); q.setAttribute('transform', `translate(${(a.x - Math.sin(t) * s).toFixed(1)} ${(a.y + Math.cos(t) * s).toFixed(1)}) rotate(${(t * 180 / Math.PI + 90).toFixed(0)})`); q.style.animationDelay = `${wait + i * 16}ms`; g.append(q); }
    return wait + n * 16;
  };
  let choice = 'both', drawn = false;
  const choose = c => {
    choice = c; $$('.pick button').forEach(b => b.setAttribute('aria-pressed', b.dataset.a === c)); let wait = 0;
    for (const a of ['covered', 'open']) { const on = c === a || c === 'both'; $(`.ar.${a}`).classList.toggle('off', !on); if (on) wait = prints(a, wait * .5); else $(`.${a} .hoof`).replaceChildren(); }
    ask.textContent = c === 'both' ? 'Ask about both arenas' : `Ask about the ${c} arena`;
  };
  $$('.pick button').forEach(b => b.addEventListener('click', () => { drawn = true; choose(b.dataset.a); }));
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); if (!drawn) choose('both'); } }, { threshold: .4 }).observe($('.plan svg'));
  ask.addEventListener('click', () => { if (!subject.value || Object.values(auto).includes(subject.value)) subject.value = auto[choice]; });

  $('form').addEventListener('submit', e => { e.preventDefault(); $('.sent').textContent = 'This is a design preview. Please contact Wildwynn Stables at (518) 231-9475.'; });
})();
