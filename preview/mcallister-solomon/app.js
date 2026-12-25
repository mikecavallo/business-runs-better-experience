(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', e => { if (e.target.closest('a.inert')) e.preventDefault(); });

  // the cats watch the pointer
  const cats = $$('.cat').map(el => ({ el, head: $('.head', el), eyes: $$('.eye', el).map(g => $('.pupil', g)) }));
  let raf = 0;
  const look = (x, y) => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => cats.forEach(c => {
    const r = c.head.getBoundingClientRect(); if (!r.width) return;
    const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160);
    c.eyes.forEach(p => p.style.transform = `translate(${dx / d * 7 * k}px,${dy / d * 4.5 * k}px)`);
    if (!calm) c.head.style.transform = `rotate(${Math.max(-6, Math.min(6, dx / 90))}deg)`;
  })); };
  addEventListener('pointermove', e => look(e.clientX, e.clientY), { passive: true });
  addEventListener('pointerdown', e => look(e.clientX, e.clientY), { passive: true });
  const blink = c => { c.el.classList.add('blink'); setTimeout(() => c.el.classList.remove('blink'), 150); };
  const bat = c => { c.el.classList.add('bat'); setTimeout(() => c.el.classList.remove('bat'), 320); };
  cats.forEach((c, i) => { c.el.addEventListener('click', () => { blink(c); bat(c); }); if (!calm) setInterval(() => blink(c), 4300 + i * 1700); });
  $$('button.sp').forEach(b => b.addEventListener('focus', () => { const r = b.getBoundingClientRect(); look(r.left + r.width / 2, r.top); }));

  // take a book down and open it
  const dlg = $('#open'), right = $('.right', dlg), plate = $('.plate', dlg); let from = null;
  const PL = { hours: '11 to 5<small>Tuesday to Saturday</small>', sale: '20%<small>off every book</small>', story: '1992<small>Our first catalog</small>', jackets: 'Mylar<small>on every dust jacket</small>', want: '30,000+<small>volumes in the shop</small>', sell: 'Call us<small>Tuesday to Saturday</small>', ship: '$5.00<small>First book, by book rate</small>', biblio: 'Biblio<small>Our online catalog</small>' };
  const cloth = { ox: '#7d1a26', gold: '#7d1a26', navy: '#1f3a5f', olive: '#5c5d1f', green: '#234b3b', tan: '#6b4423' };
  $$('button.sp').forEach(b => b.addEventListener('click', () => {
    from = b; b.classList.add('out'); cats.forEach(bat);
    dlg.style.setProperty('--cloth', cloth[b.classList[1]]);
    right.replaceChildren($('#t-' + b.dataset.book).content.cloneNode(true));
    const cat = $('.cat.lay').cloneNode(true); cat.removeAttribute('class'); cat.setAttribute('aria-hidden', 'true'); cat.setAttribute('viewBox', '20 10 380 275'); plate.innerHTML = PL[b.dataset.book]; plate.prepend(cat);
    setTimeout(() => dlg.showModal(), calm ? 0 : 230);
  }));
  dlg.addEventListener('close', () => { if (from) { from.classList.remove('out'); from.focus({ preventScroll: true }); } });
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('.back')) return dlg.close();
    const a = e.target.closest('a[href^="#"]:not(.inert)');
    if (a) { e.preventDefault(); const t = $(a.getAttribute('href')); dlg.close(); t.scrollIntoView(); }
  });

  // mylar protector
  const bk = $('.book3'), film = $('#film'), set = v => { bk.style.setProperty('--c', v + '%'); film.value = v; };
  film.addEventListener('input', () => set(film.value));
  const drag = e => { const r = bk.getBoundingClientRect(); set(Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100))); };
  bk.addEventListener('pointerdown', e => { bk.setPointerCapture(e.pointerId); drag(e); });
  bk.addEventListener('pointermove', e => { if (bk.hasPointerCapture(e.pointerId)) drag(e); });

  // want list, preview only
  $('form.card').addEventListener('submit', e => { e.preventDefault(); const f = e.target, m = $('.msg', f); let bad = null;
    $$('input[required]', f).forEach(i => { const ok = i.checkValidity(); i.setAttribute('aria-invalid', !ok); if (!ok && !bad) bad = i; });
    m.hidden = false;
    if (bad) { m.textContent = bad.name === 'e' ? 'Please enter your email address.' : 'Please tell us a title or subject.'; bad.focus(); }
    else m.innerHTML = 'This is a design preview. Please contact McAllister &amp; Solomon at <a href="tel:+19103500189">910-350-0189</a>.'; });

  // shipping
  const pile = $('.pile'), C = ['#7d1a26', '#1f3a5f', '#5a5b1d', '#234b3b', '#9c3b1b', '#6b4423'], money = v => '$' + v.toFixed(2); let n = 3;
  const calc = () => { const first = +$('input[name=r]:checked').value;
    $('#n').textContent = n + (n > 1 ? ' books' : ' book'); $('#sum').textContent = money(first + (n - 1) * 1.5);
    $('#how').textContent = money(first) + ' for the first book, $1.50 for each additional';
    $('#less').disabled = n < 2; $('#more').disabled = n > 11;
    while (pile.children.length > n) pile.lastChild.remove();
    while (pile.children.length < n) { const k = pile.children.length, i = document.createElement('i'); i.style.cssText = `--c:${C[k % 6]};--w:${330 - (k * 47) % 90}px;--x:${(k * 29) % 34 - 17}px`; pile.append(i); } };
  $('#less').addEventListener('click', () => { n--; calc(); }); $('#more').addEventListener('click', () => { n++; calc(); });
  $$('input[name=r]').forEach(i => i.addEventListener('change', calc)); calc();
  const day = new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'America/New_York' });
  $$('.visit tr').forEach(r => { if ($('th', r).textContent === day) r.classList.add('today'); });
})();
