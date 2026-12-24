(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, small = matchMedia('(max-width: 800px)');
  const LEVEL = n => n < 17 ? 'Front Street level' : n < 24 ? 'Intermediate level' : 'Parking lot level';
  const KIND = { s: 'Shop', f: 'Food and drink', v: 'Service' };
  const NOTE = {
    7: 'Flip flops, sandals and casual shoes. Here since 2004.', 8: 'Essential oils and body care, blended in-house.',
    13: 'Buy, sell or learn about coins. Appraisals by appointment.', 17: 'The map shows its patio here.',
    18: 'Paint your own pottery, ceramics and wood cutouts. Walk-ins welcome.', 21: 'Manicures, pedicures and powder gel. Walk-ins welcome.'
  };
  const shops = new Map($$('#board [data-n]').map(b => [+b.dataset.n, { name: $('span', b).textContent, kind: b.dataset.k, b }]));
  const plate = $('#plate'), hint = $('#hint'), tip = $('#tip'), hero = $('.hero'), canvas = $('#model'), board = $('#board');
  let kind = 'a', chosen = null, model = null;

  // ---- the building
  function paint(now) {
    const open = new Set(); shops.forEach((s, n) => { if (chosen ? n === chosen : kind === 'a' || s.kind === kind) open.add(n); });
    if (model) { model.show(open, chosen, now); if (!chosen) model.light(kind === 'a' ? null : open); }
    hero.classList.toggle('picked', !!chosen); if (!chosen) { plate.hidden = true; return; }
    const s = shops.get(chosen); plate.hidden = false;
    $('#pn').textContent = chosen; $('#pt').textContent = s.name; $('#pl').textContent = KIND[s.kind] + ', ' + LEVEL(chosen).toLowerCase().replace('front street', 'Front Street'); $('#pd').textContent = NOTE[chosen] || '';
    $('#say').textContent = s.name + ', number ' + chosen + ', ' + LEVEL(chosen);
  }
  function choose(n, now) { chosen = n; tip.classList.remove('on'); hint.classList.add('gone'); paint(now); }
  function frame() {
    if (!model) return; const w = canvas.clientWidth, h = canvas.clientHeight;
    model.frame(small.matches ? { x: .5, y: .5, near: .27, dist: 36.5 * Math.max(1, h / w), pitch: .92 } : { x: .69, y: .575, slide: .06, dist: 36.5 * Math.max(1, 1.62 / (w / h)), pitch: .84 });
  }
  function boot() {
    try {
      model = window.CottonModel(canvas, {
        still, kind: n => shops.get(n).kind, onPick(n) { if (n) choose(n === chosen ? null : n); else if (chosen) choose(null); },
        onTurn() { hint.classList.add('gone'); },
        onHover(n, e) { tip.classList.toggle('on', !!n && n !== chosen); if (n) { tip.textContent = shops.get(n).name; const b = hero.getBoundingClientRect(); tip.style.transform = `translate(${e.clientX - b.left + 16}px,${e.clientY - b.top + 18}px)`; } }
      });
      frame(); paint(); canvas.classList.add('on');
      new ResizeObserver(frame).observe(canvas);
      new IntersectionObserver(e => model.visible(e[0].isIntersecting)).observe(canvas);
    } catch (err) { // no WebGL: show their printed plan instead
      model = null; const i = new Image(); i.src = 'assets/printed-map.webp'; i.alt = 'Floor plan of The Cotton Exchange with 29 numbered spaces'; i.className = 'flat'; canvas.replaceWith(i); $('.dock').hidden = true;
    }
  }
  Promise.race([Promise.all([document.fonts.load('800 100px Besley', '29'), document.fonts.load('700 100px Besley', 'Street')]), new Promise(r => setTimeout(r, 2500))]).then(boot, boot);

  $$('input[name=kind]').forEach(i => i.addEventListener('change', () => { kind = i.value; chosen = null; paint(); }));
  $('#pc').addEventListener('click', () => choose(null));
  addEventListener('keydown', e => { if (e.key === 'Escape' && chosen && !board.open) choose(null, true); });

  // ---- directory
  let byKey = false; addEventListener('keydown', () => byKey = true, true); addEventListener('pointerdown', () => byKey = false, true);
  const q = $('#q');
  $('#open').addEventListener('click', () => { board.classList.toggle('now', byKey); q.value = ''; sift(); board.showModal(); if (small.matches) $('#shut').focus(); else q.focus(); });
  $('#shut').addEventListener('click', () => { board.classList.toggle('now', byKey); board.close(); });
  board.addEventListener('click', e => { if (e.target === board) board.close(); });
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '');
  function sift() { const v = plain(q.value.trim()); let any = 0; shops.forEach(s => { const ok = plain(s.name).includes(v); s.b.parentNode.hidden = !ok; any += ok; }); $$('#board section').forEach(s => s.hidden = !$('li:not([hidden])', s)); $('#none').hidden = !!any; }
  q.addEventListener('input', sift);
  q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); const f = $('#board li:not([hidden]) button'); if (f) f.click(); } });
  shops.forEach((s, n) => s.b.addEventListener('click', () => { board.classList.toggle('now', byKey); board.close(); choose(n, byKey); }));
  $$('[data-go]').forEach(a => a.addEventListener('click', () => choose(+a.dataset.go, byKey)));

  // ---- the walk: mouse drag with a little glide; touch scrolls natively
  const strip = $('#strip'); let d = null, glide = 0;
  strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; cancelAnimationFrame(glide); d = { x: e.clientX, s: strip.scrollLeft, v: 0, lx: e.clientX, t: e.timeStamp }; strip.setPointerCapture(e.pointerId); strip.classList.add('drag'); });
  strip.addEventListener('pointermove', e => { if (!d) return; const t = e.timeStamp - d.t; if (t > 0) d.v = d.v * .6 + (e.clientX - d.lx) / t * .4; d.lx = e.clientX; d.t = e.timeStamp; strip.scrollLeft = d.s - (e.clientX - d.x); });
  const drop = () => { if (!d) return; let v = d.v * 16; d = null; strip.classList.remove('drag'); if (still) return; (function go() { v *= .95; if (Math.abs(v) < .3) return; strip.scrollLeft -= v; glide = requestAnimationFrame(go); })(); };
  strip.addEventListener('pointerup', drop); strip.addEventListener('pointercancel', drop);
  strip.addEventListener('wheel', () => cancelAnimationFrame(glide), { passive: true });

  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { $$('img', strip).forEach(i => i.loading = 'eager'); o.disconnect(); } }, { rootMargin: '700px' }).observe(strip);

  // ---- the painted wall
  const signs = $$('.sign'), notes = $$('.note'); let was = null;
  function year(i) { signs.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('was', k === was && k !== i); }); notes.forEach((n, k) => n.hidden = k !== i); was = i; }
  year(4); $$('input[name=year]').forEach(r => r.addEventListener('change', () => year(+r.value)));

  // ---- the ticket
  const t = $('#t'), ink = $('#ink'), st = $('#stamp'), tf = $('#tf'); let ok = false;
  const say = m => { const h = Math.floor(m / 60); return (h % 12 || 12) + ':' + String(m % 60).padStart(2, '0') + (h < 12 ? ' am' : ' pm'); };
  function clock() { const m = +t.value; $('#to').textContent = $('#ti').textContent = say(m); t.setAttribute('aria-valuetext', say(m)); tf.classList.toggle('off', !ok); tf.textContent = ok ? say(m + 180) : 'Not stamped yet'; }
  t.addEventListener('input', clock); clock();
  st.addEventListener('click', () => {
    if (st.classList.contains('hit')) return; const quick = byKey || still;
    const land = () => { ok = !ok; ink.classList.toggle('on', ok); $('#sl').textContent = ok ? 'Start over' : 'Stamp it'; clock(); if (ok && !quick) $('.ticket').animate([{ transform: 'rotate(-3deg)' }, { transform: 'rotate(-3deg) translateY(5px) scale(.992)' }, { transform: 'rotate(-3deg)' }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' }); };
    if (ok || quick) return land();
    st.classList.add('hit'); setTimeout(() => { land(); setTimeout(() => st.classList.remove('hit'), 110); }, 130);
  });

  // ---- preview form: nothing is sent or stored
  $('#form').addEventListener('submit', e => { e.preventDefault(); let bad = null; $$('#form [required]').forEach(i => { const v = i.checkValidity(); i.setAttribute('aria-invalid', !v); if (!v && !bad) bad = i; }); const o = $('#done'); if (bad) { o.textContent = bad.id === 'em' && bad.value ? 'Check the email address.' : 'Fill in your name, email and message.'; bad.focus(); return; } o.textContent = 'This is a design preview. Please contact The Cotton Exchange at 910-343-9896.'; });
})();
