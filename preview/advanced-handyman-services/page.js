(() => {
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // menu
  const burger = $('.burger'), nav = $('#menu'), sub = $('.sub'), sb = $('.sub>button'), wide = matchMedia('(min-width:1181px)');
  const mo = v => { nav.classList.toggle('open', v); burger.setAttribute('aria-expanded', v); }, so = v => { sub.classList.toggle('open', v); sb.setAttribute('aria-expanded', v); };
  burger.onclick = () => { mo(!nav.classList.contains('open')); so(false); };
  let over = false; sb.onclick = e => so(over && e.detail ? true : !sub.classList.contains('open'));
  sub.onpointerenter = e => { if (e.pointerType === 'mouse' && wide.matches) { over = true; so(true); } }; sub.onpointerleave = e => { if (over && e.pointerType === 'mouse') { over = false; so(false); } };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (sub.classList.contains('open')) { so(false); if (sub.contains(document.activeElement)) sb.focus(); } else if (nav.classList.contains('open')) { mo(false); burger.focus(); } } });
  document.addEventListener('click', e => { if (!e.target.closest('header')) { mo(false); so(false); } });
  $$('#menu a[href]').forEach(a => a.addEventListener('click', () => mo(false)));
  sub.addEventListener('focusout', e => { if (wide.matches && e.relatedTarget && !sub.contains(e.relatedTarget)) so(false); });
  $$('.tag').forEach(t => ['pointerdown', 'click'].forEach(k => t.addEventListener(k, () => $('.hero').classList.add('used'))));

  // crooked frames: a damped pendulum that settles level; the bubble follows the one you touched
  const K = innerWidth < 760 ? .7 : 1; const frames = $$('.frames li').map(li => ({ li, h: $('.hang', li), b: $('button', li), a: parseFloat(li.style.getPropertyValue('--t')) * K, v: 0, goal: parseFloat(li.style.getPropertyValue('--t')) * K })), lv = $('#lv'), level = $('.level');
  frames.forEach(f => f.h.style.setProperty('--r', f.a + 'deg')); let on = null, raf = 0, last = 0;
  const bubble = a => level.style.setProperty('--b', (Math.max(-95, Math.min(95, -a * 13)) * level.clientWidth / 260).toFixed(1)); bubble(frames[0].a);
  const run = t => { raf = 0; const dt = Math.min(.03, (t - last) / 1000 || .016); last = t; let go = false; frames.forEach(f => { if (f.a === f.goal && !f.v) return; f.v += ((f.goal - f.a) * 95 - f.v * 4.2) * dt; f.a += f.v * dt; if (Math.abs(f.a - f.goal) < .03 && Math.abs(f.v) < .3) { f.a = f.goal; f.v = 0; } else go = true; f.h.style.setProperty('--r', f.a.toFixed(2) + 'deg'); if (f === on) bubble(f.a); }); if (go) raf = requestAnimationFrame(run); };
  frames.forEach(f => f.b.addEventListener('click', () => { const was = f.b.getAttribute('aria-pressed') === 'true'; on = f; if (was) f.v += f.a >= 0 ? 38 : -38; else { f.goal = 0; f.b.setAttribute('aria-pressed', 'true'); } if (calm) { f.a = f.goal; f.v = 0; f.h.style.setProperty('--r', f.a + 'deg'); bubble(f.a); } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(run); }
    const n = frames.filter(x => x.goal === 0).length; lv.textContent = n === frames.length ? 'All eight are level.' : n + ' of 8 level.'; }));

  // the list, the town and the message
  const boxes = $$('.list input'), sum = $('#sum'), use = $('#use'), towns = $$('.where button'), msg = $('#form textarea'); let auto = '', town = '';
  const join = a => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const write = () => { const p = boxes.filter(b => b.checked).map(b => b.value.toLowerCase().replace('life alert', 'Life Alert')); use.hidden = !p.length; sum.textContent = p.length ? 'On your list: ' + p.length + (p.length > 1 ? ' things.' : ' thing.') : 'Check off what you need done.';
    const next = p.length || town ? (p.length ? 'I need help with: ' + join(p) + '.' : '') + (town ? (p.length ? ' ' : '') + 'The house is in ' + town + '.' : '') : ''; if (msg.value === auto) { msg.value = next; auto = next; } };
  boxes.forEach(b => b.addEventListener('change', write)); towns.forEach(b => b.onclick = () => { const v = b.getAttribute('aria-pressed') !== 'true'; towns.forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', v); town = v ? b.textContent : ''; write(); });
  $('#form').addEventListener('submit', e => { e.preventDefault(); $('#note').textContent = 'This is a design preview. Please contact Advanced Handyman Services at 910\u2011575\u20116408.'; });
})();
