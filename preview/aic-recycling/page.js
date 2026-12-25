(() => {
  const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)');
  // menu
  const bg = $('.burger'), nav = $('#menu'), tog = o => { nav.classList.toggle('open', o); bg.setAttribute('aria-expanded', o); };
  bg.onclick = () => tog(!nav.classList.contains('open')); nav.onclick = e => e.target.closest('a[href]') && tog(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { tog(false); bg.focus(); } });

  // words cut from their photo of copper and brass: the metal slides behind the letters
  const words = $('#words'), li = [...words.children]; let wx = 40, wy = 30;
  const metal = () => li.forEach((l, i) => { l.style.setProperty('--x', wx + i * 22 + '%'); l.style.setProperty('--y', wy + i * 26 + '%'); });
  words.addEventListener('pointermove', e => { const r = words.getBoundingClientRect(); wx = (e.clientX - r.left) / r.width * 70; wy = (e.clientY - r.top) / r.height * 60; metal(); });
  if (!calm.matches) addEventListener('scroll', () => { const r = words.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { wy = 60 * (1 - r.bottom / (innerHeight + r.height)); metal(); } }, { passive: true });
  metal();

  // the crusher: a photo is squeezed into a bale, and the next one unfolds out of it
  const bed = $('#bed'), cv = $('#bale'), g = cv.getContext('2d'), base = bed.querySelector('img'), cap = $('#cap'), btn = $('#crush'), picks = $('#picks');
  const P = [['yard-photo', 'The yard', .42, 'AIC’s excavator loading scrap into a trailer'], ['drop-off', 'Non-ferrous drop off', .5, 'The open bays at AIC, with a sign reading Non-ferrous drop off'], ['baler', 'Scrap, up close', .45, 'Piles of scrap metal around heavy steel machinery'], ['scale', 'On the truck scale', .58, 'A pickup and a trailer of scrap on the truck scale']];
  const im = P.map(([f], i) => { const q = new Image(); if (i) q.src = f + '.webp'; else q.src = base.getAttribute('src'); q.onload = () => draw(); return q; });
  let cur = 0, next = 1, t = 0, W = 0, H = 0, raf = 0, busy = false, drag = null, d = 1;
  const jag = Array.from({ length: 64 }, (_, i) => Math.sin(i * 12.9898) * 43758.5453 % 1);
  P.forEach(([f, n], i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<img src="${f}.webp" width="1920" height="455" alt="">`; b.setAttribute('aria-label', 'Show photo: ' + n); b.onclick = () => { if (i !== cur && !busy) { next = i; crush(); } }; picks.append(b); });
  const mark = () => { [...picks.children].forEach((b, i) => b.setAttribute('aria-pressed', i === cur)); cap.textContent = P[cur][1]; base.src = P[cur][0] + '.webp'; base.alt = P[cur][3]; base.style.objectPosition = P[cur][2] * 100 + '% 50%'; };
  function draw() {
    const q = im[cur]; if (!W || !q.complete || !q.naturalWidth) return; g.setTransform(d, 0, 0, d, 0, 0);
    if (t <= 0) { g.clearRect(0, 0, W, H); return; }
    g.fillStyle = '#0f0b09'; g.fillRect(0, 0, W, H);
    const z = Math.max(W / q.naturalWidth, H / q.naturalHeight), sw = W / z, sh = H / z, sx = (q.naturalWidth - sw) * P[cur][2], sy = (q.naturalHeight - sh) / 2, N = W < 700 ? 22 : 44;
    const bw = Math.min(W * .5, H * .92), w = W + (bw - W) * t, x0 = (W - w) / 2, cr = Math.min(1, t * 1.25), ins = H * .05 * t;
    // each fold turns away from its neighbour as the photo closes up
    let x = x0; const wd = jag.slice(0, N).map((j, i) => 1 + (i % 2 ? -.55 : .55) * cr * (.5 + Math.abs(j) * .5)), sum = wd.reduce((a, b) => a + b);
    for (let i = 0; i < N; i++) {
      const fw = wd[i] / sum * w, l = ins + Math.abs(jag[i]) * H * .07 * cr, r = ins + Math.abs(jag[i + 1]) * H * .07 * cr, k = i % 2 ? r : l;
      g.drawImage(q, sx + sw * i / N, sy, sw / N, sh, x, k, fw + .7, H - k * 2);
      g.fillStyle = i % 2 ? `rgba(12,7,4,${.62 * cr})` : `rgba(255,236,214,${.13 * cr})`; g.fillRect(x, k, fw + .7, H - k * 2); x += fw;
    }
    if (t > .8) { g.globalAlpha = (t - .8) * 5; g.fillStyle = '#1c1612'; for (const y of [.26, .5, .74]) g.fillRect(x0 - 2, H * y, w + 4, Math.max(3, H * .02)); g.globalAlpha = 1; }
    // two painted plates, in the same white as the arm
    g.fillStyle = '#fff'; for (const s of [-1, 1]) { const e = W / 2 + s * w / 2; g.beginPath(); for (let i = 0; i <= 16; i++) g.lineTo(e + s * (2 + Math.abs(jag[i]) * 3), H * i / 16); for (let i = 16; i >= 0; i--) g.lineTo(e + s * (W * .016 + 8 + Math.abs(jag[i + 20]) * 7), H * i / 16); g.fill();
      const y = H / 2, h = Math.max(8, H * .05); g.beginPath(); for (let i = 0; i <= 14; i++) g.lineTo(e + s * (14 + i / 14 * W / 2), y - h + jag[i + 30] * 3); for (let i = 14; i >= 0; i--) g.lineTo(e + s * (14 + i / 14 * W / 2), y + h + jag[i + 40] * 3); g.fill(); }
  }
  const go = (to, ms, ease, done) => { const a = t, s = performance.now(); if (calm.matches) { t = to; draw(); return done(); } const f = n => { const u = Math.min(1, (n - s) / ms); t = a + (to - a) * ease(u); draw(); u < 1 ? raf = requestAnimationFrame(f) : done(); }; raf = requestAnimationFrame(f); };
  function crush() { if (busy) return; busy = true; go(1, 700 * (1 - t) + 150, u => u * u * (3 - 2 * u), () => setTimeout(() => { cur = next; next = (cur + 1) % P.length; mark(); draw(); go(0, 750, u => 1 - Math.pow(1 - u, 4), () => { busy = false; }); }, calm.matches ? 0 : 260)); }
  btn.onclick = crush;
  bed.addEventListener('pointerdown', e => { if (busy || e.button) return; drag = { x: e.clientX, id: e.pointerId }; bed.setPointerCapture(e.pointerId); });
  bed.addEventListener('pointermove', e => { if (drag && e.pointerId === drag.id) { t = Math.min(1, Math.abs(e.clientX - drag.x) / (W * .42)); draw(); } });
  const up = e => { if (!drag || e.pointerId !== drag.id) return; drag = null; if (e.type === 'pointerup' && t > .4) crush(); else if (t > 0) { busy = true; go(0, 350, u => 1 - Math.pow(1 - u, 3), () => { busy = false; }); } };
  bed.addEventListener('pointerup', up); bed.addEventListener('pointercancel', up); base.draggable = false;
  const fit = () => { W = bed.clientWidth; H = bed.clientHeight; d = Math.min(2, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; draw(); }; addEventListener('resize', fit); fit(); mark();

  // the signal beside their truck scale follows the listed hours
  const D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], days = $('#days'), tm = $('#time'), sign = $('#sign'), visit = $('#visit');
  let now; try { const f = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()), v = k => f.find(p => p.type === k).value; now = [D.indexOf(v('weekday')), v('hour') * 60 + +v('minute')]; } catch (e) { now = [1, 720]; }
  let day = now[0]; tm.value = Math.max(360, Math.min(1080, now[1]));
  [1, 2, 3, 4, 5, 6, 0].forEach(i => { const b = document.createElement('button'); b.type = 'button'; b.textContent = D[i].slice(0, 3); b.setAttribute('aria-label', D[i]); b.dataset.d = i; b.onclick = () => { day = i; light(); }; days.append(b); });
  function light() {
    const m = +tm.value, c = day === 0 ? null : day === 6 ? [480, 720, '8AM - 12PM'] : [480, 960, '8AM - 4PM'], on = !!c && m >= c[0] && m < c[1], h = m / 60 | 0;
    $('#when').textContent = `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; tm.setAttribute('aria-valuetext', $('#when').textContent);
    [...days.children].forEach(b => b.setAttribute('aria-pressed', +b.dataset.d === day)); visit.classList.toggle('on', on); visit.classList.toggle('off', !on);
    const s = !c ? 'No Sunday hours listed' : on ? `Green light. ${D[day]}, ${c[2]}` : `Red light. ${D[day]} hours are ${c[2]}`; if (sign.textContent !== s) sign.textContent = s;
  }
  tm.oninput = light; light();

  $('#form').onsubmit = e => { e.preventDefault(); $('#note').textContent = 'This is a design preview. Please contact AIC Recycling at 910.399.4603.'; };
})();
