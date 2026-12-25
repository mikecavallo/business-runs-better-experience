(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion:reduce)').matches, msg = $('#msg'); let own = false;
  // menu
  const bg = $('.burger'), nav = $('#menu'), sub = $('.sub'), sb = sub.querySelector('button'), tog = o => { nav.classList.toggle('open', o); bg.setAttribute('aria-expanded', o); }, so = o => { sub.classList.toggle('open', o); sb.setAttribute('aria-expanded', o); };
  bg.onclick = () => tog(!nav.classList.contains('open')); let over = false; sb.onclick = e => so(over && e.detail ? true : !sub.classList.contains('open')); nav.addEventListener('click', e => { if (e.target.getAttribute('href')) { tog(false); so(false); } });
  const wide = matchMedia('(min-width:1081px)'); sub.onpointerenter = e => { if (e.pointerType === 'mouse' && wide.matches) { over = true; so(true); } }; sub.onpointerleave = e => { if (over && e.pointerType === 'mouse') { over = false; so(false); } };
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (sub.classList.contains('open')) { so(false); sb.focus(); } else if (nav.classList.contains('open')) { tog(false); bg.focus(); } } }); document.addEventListener('click', e => { if (!sub.contains(e.target)) so(false); });

  // the request writes itself from what you touched
  let need = '', town = ''; const write = () => { if (!own) msg.value = need || town ? `I need help${need ? ' with my ' + need.toLowerCase() : ''}${town ? ' in ' + town : ''}.` : ''; };
  msg.addEventListener('input', () => { own = !!msg.value; });

  // the pipe under the basin ends at the manifold
  const help = $('#help'), main = $('.main'), fh = () => help.style.setProperty('--fh', main.getBoundingClientRect().top - help.getBoundingClientRect().top + 6 + 'px'); new ResizeObserver(fh).observe(help); fh();
  const V = $$('.valve'); V.forEach(v => v.onclick = () => { const on = v.getAttribute('aria-pressed') !== 'true'; V.forEach(q => q.setAttribute('aria-pressed', q === v && on)); need = on ? v.dataset.n : ''; $('#vn').innerHTML = on ? `${v.dataset.n} is open. <a href="#contact">Finish your request</a>` : 'Turn a valve to start your request.'; document.documentElement.classList.add('flowing'); write(); });

  // services through the round window
  const B = $$('#rows button'), I = $$('.gl img'); let at = 0; const show = n => { if (n === at) return; I.forEach(i => i.classList.remove('was')); I[at].classList.replace('on', 'was'); at = n; I[n].classList.add('on'); B.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); };
  B.forEach((b, i) => { b.onclick = () => show(i); b.onfocus = () => show(i); b.onpointerenter = e => e.pointerType === 'mouse' && show(i); });

  // towns: run a line down the coast from Wilmington
  const run = $('#run'), xy = {}; $$('.tw').forEach(g => { const c = g.querySelector('.dt'); xy[g.dataset.t] = [+c.getAttribute('cx'), +c.getAttribute('cy')]; });
  const via = { 'Southport, NC': [], 'Oak Island, NC': [[700, 352]], 'Leland, NC': [], 'Holden Beach, NC': [[600, 352]], 'Shallotte, NC': [], 'Sunset Beach, NC': [[472, 349]], 'Calabash, NC': [[472, 349]], 'Myrtle Beach, SC': [[472, 349], [332, 425]], 'Carolina Beach, NC': [[846, 200]], 'Wrightsville Beach, NC': [] };
  const pick = t => { const same = town === t; town = same ? '' : t; $$('.tw').forEach(g => g.classList.toggle('on', g.dataset.t === town)); $$('#tl button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === town)); if (town) { run.setAttribute('d', 'M' + [[820, 115], ...(via[t].length && !/Carolina/.test(t) ? [[700, 200]] : []), ...via[t], xy[t]].map(p => p.join(' ')).join('L')); const l = run.getTotalLength(); if (!still) run.animate([{ strokeDasharray: `0 ${l + 20}` }, { strokeDasharray: `${l} ${l + 20}` }], { duration: 300 + l, easing: 'ease-out' }); } else run.setAttribute('d', ''); write(); };
  $$('.tw').forEach(g => g.onclick = () => pick(g.dataset.t)); $$('#tl button').forEach(b => b.onclick = () => pick(b.dataset.t));

  // the leak
  const cv = $('#spray'), x = cv.getContext('2d'), lk = $('#leak'), line = $('.line'); let P = [], on = false, raf = 0, last = 0, off = false, W = 0, H = 0, D = 1;
  const size = () => { const r = line.getBoundingClientRect(); D = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * D; cv.height = H * D; still && draw(0); };
  const draw = dt => { const r = line.getBoundingClientRect(), b = lk.getBoundingClientRect(), cx = b.left - r.left + b.width / 2, k = Math.min(1, W / 900);
    if (!off) for (let i = 0; i < (still ? 260 : 9); i++) { const s = Math.random() < .5 ? -1 : 1, a = .12 + Math.random() * 1.25, v = (260 + Math.random() * 330) * (.55 + .45 * k); P.push({ x: cx + s * 3, y: 72 + Math.random() * 22, u: s * Math.sin(a) * v, v: (Math.random() < .3 ? -1.1 : .25) * Math.cos(a) * v * .75, r: .8 + Math.random() * 2.1, a: 1 }); }
    x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); x.lineCap = 'round'; for (const p of P) { const d = still ? Math.random() * .5 : dt; p.v += 900 * d; p.x += p.u * d; p.y += p.v * d; p.a -= d * .75; x.strokeStyle = `rgba(190,220,255,${Math.max(0, p.a) * .8})`; x.lineWidth = p.r; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.u * .022, p.y - p.v * .022); x.stroke(); } P = still ? [] : P.filter(p => p.y < H + 20 && p.a > 0); };
  const loop = n => { raf = 0; const dt = Math.min(.04, (n - last) / 1000 || .016); last = n; draw(dt); if (on && !document.hidden && (!off || P.length)) raf = requestAnimationFrame(loop); }, kick = () => { if (!still && on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  new ResizeObserver(size).observe(line); new IntersectionObserver(e => { on = e[0].isIntersecting; kick(); }).observe(line); document.addEventListener('visibilitychange', kick);
  lk.onclick = () => { off = !off; lk.setAttribute('aria-pressed', off); lk.querySelector('span').textContent = off ? 'Leak stopped' : 'Stop the leak'; still ? draw(0) : kick(); };

  $('#form').onsubmit = e => { e.preventDefault(); $('#note').textContent = 'This is a design preview. Please contact First Choice Drain Cleaning & Repair at 910\u2011444\u20119311.'; };
})();
