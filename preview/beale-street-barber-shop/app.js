(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  $$('[data-x]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
  /* menus */
  const burger = $('.burger'), top = $('.top'), more = $('.more'), mb = $('.more button');
  const setMenu = o => { top.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; };
  const setMore = o => { more.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
  burger.onclick = () => setMenu(!top.classList.contains('open')); mb.onclick = () => setMore(!more.classList.contains('open'));
  document.addEventListener('click', e => { if (!more.contains(e.target)) setMore(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { setMore(false); if (top.classList.contains('open')) { setMenu(false); burger.focus(); } } });
  /* look around the shop */
  const room = $('.room'), four = $$('.four button');
  four.forEach(b => { const on = () => { const same = b.classList.contains('on'); four.forEach(x => x.classList.remove('on')); if (!same) b.classList.add('on'); room.dataset.view = same ? 'all' : b.dataset.v; four.forEach(x => x.setAttribute('aria-pressed', x.classList.contains('on'))); }; b.setAttribute('aria-pressed', 'false'); b.onclick = on; });
  /* the price list writes the text */
  const strips = $$('.strip'), days = $$('.days button'), bubble = $('#bubble'), send = $('#sendtext');
  const write = () => { const s = strips.filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.dataset.s), d = days.find(x => x.getAttribute('aria-pressed') === 'true');
    const list = s.length > 1 ? s.slice(0, -1).join(', ') + ' and ' + s[s.length - 1] : s[0], t = `Hi Mark, I'd like ${list || 'an appointment'}${d ? ' on a ' + d.dataset.d : ''}, please.`;
    bubble.textContent = t; send.href = 'sms:9107690368?&body=' + encodeURIComponent(t); bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop'); };
  strips.forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); write(); });
  days.forEach(b => { b.setAttribute('aria-pressed', 'false'); b.onclick = () => { const on = b.getAttribute('aria-pressed') === 'true'; days.forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', !on); write(); }; });
  /* gallery */
  const shelf = $('.shelf'), big = $('#big'), pics = $$('.shelf img'); let at = 0;
  $$('.shelfnav [data-go]').forEach(b => b.onclick = () => shelf.scrollBy({ left: b.dataset.go * shelf.clientWidth * .7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  const show = i => { at = (i + pics.length) % pics.length; $('img', big).src = pics[at].src; $('img', big).alt = pics[at].alt; };
  pics.forEach((p, i) => p.parentElement.onclick = () => { show(i); big.showModal(); });
  big.addEventListener('click', e => { if (e.target.tagName === 'IMG') show(at + 1); else big.close(); });
  big.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
  /* preview-only form */
  $('#form').addEventListener('submit', e => { e.preventDefault(); $('#form [role=status]').textContent = 'This is a design preview. Please contact Beale Street Barber Shop at 910-769-0368.'; });
})();
