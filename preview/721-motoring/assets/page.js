(function () {
  var id = function (x) { return document.getElementById(x); }, kids = function (x) { return [].slice.call(id(x).querySelectorAll('button')); };
  function press(g, i) { kids(g).forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); }); }
  var W = [.95, .94, .92], H = [{ h: [.70, .07, .09], g: [.66, .06, .09], c: '#a80f17' }, { h: [.15, .31, .48], g: [.12, .24, .38], c: '#1f3d61' }, { h: [.72, .47, .22], g: [.46, .26, .11], c: '#75421c' }];
  kids('hides').forEach(function (b, i) { b.addEventListener('click', function () { press('hides', i); document.documentElement.style.setProperty('--hide', H[i].c); if (Seat.ok) Seat.hide(H[i].h, W, H[i].g); }); });
  kids('list').forEach(function (b, i) { b.addEventListener('click', function () { press('list', i); [].forEach.call(id('show').children, function (d, n) { d.classList.toggle('on', n === i); }); }); });
  if (Seat.ok) {
    var full = false, rest = id('rest'), line = id('line'), intro = line.textContent;
    Seat.onrow = function (n, of) { full = n === of; rest.textContent = full ? 'Unpick it' : 'Sew the rest'; line.textContent = full ? 'That\u2019s a seat. Now see the real thing, below.' : n ? n + ' of ' + of + ' rows sewn. Keep pulling.' : intro; };
    rest.addEventListener('click', function () { if (full) Seat.unpick(); else Seat.rest(); });
    kids('cut').forEach(function (b, i) { b.addEventListener('click', function () { press('cut', i); Seat.style(b.dataset.s); }); });
    id('seat').addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); Seat.step(.2); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); Seat.step(0); } });
  }
  var run = id('run'), wait = false; function sew() { wait = false; var r = run.getBoundingClientRect().top; run.style.setProperty('--p', Math.max(0, Math.min(1, (innerHeight * .98 - r) / (innerHeight * .55))).toFixed(3)); }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { addEventListener('scroll', function () { if (!wait) { wait = true; requestAnimationFrame(sew); } }, { passive: true }); sew(); }
  id('form').addEventListener('submit', function (e) { e.preventDefault(); id('sent').textContent = 'This is a design preview. Please contact 721 Motoring at 910-763-7977.'; });
})();
