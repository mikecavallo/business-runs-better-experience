(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  document.addEventListener('click', e => { if (e.target.closest('a.inert')) e.preventDefault(); });
  const cb = () => document.documentElement.style.setProperty('--cb', $('.concept').offsetHeight + 'px'); cb(); addEventListener('resize', cb);

  // ---- menus ----
  const burger = $('.burger'), nav = $('#nav'), dr = $('.drop'), menu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; }, drop = o => { dr.classList.toggle('open', o); $('.dbtn').setAttribute('aria-expanded', o); };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open'))); $('.dbtn').addEventListener('click', () => drop(!dr.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) { menu(false); drop(false); } });
  document.addEventListener('click', e => { if (!e.target.closest('header')) { drop(false); menu(false); } });
  document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (dr.classList.contains('open')) { drop(false); $('.dbtn').focus(); } else if (nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // ---- the hoop: positions are in hoop units, the hoop's radius is 1 ----
  const stage = $('#stage'), cloth = $('#cloth'), sew = $('#sew'), foot = $('#foot'), chalk = $('#chalk path'), live = $('#live'), cx = cloth.getContext('2d'), sx = sew.getContext('2d');
  let W = 1, H = 1, R = 1, X = 0, Y = 0, dpr = 1, color = '#f4f2ec', base = '#1f3270', done = [], queue = [], last = [0, 0], raf = 0, prev = 0, seen = true, carry = 0;
  const pic = n => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = `assets/${n}.webp`; });
  let IM = null;
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), tone = (c, k, a = 1) => { const f = k > 1 ? c.map(v => v + (255 - v) * (k - 1)) : c.map(v => v * k); return `rgba(${f.map(v => v | 0).join()},${a})`; };
  const shades = new Map(), shade = (hex, k) => { const q = Math.round(k * 12), id = hex + q; if (!shades.has(id)) { const c = rgb(hex), b = q / 12; shades.set(id, [tone(c, .64 + b * .16), tone(c, .87 + b * .13), tone(c, 1 + b * .7)]); } return shades.get(id); };
  // one thread: a shadow, the thread, and a shine that depends on which way it lies to the light
  const G = .0112, stitch = s => { const [x0, y0, x1, y1, hex] = s, k = R * dpr, o = 1.06 * k, dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1e-6, along = Math.abs((dx * .73 + dy * .68) / l), sh = shade(hex, Math.pow(1 - along * along, 1.2)), w = Math.max(1, G * k), a = x0 * k + o, b = y0 * k + o, ux = dx * k, uy = dy * k;
    const line = (f, t, st, lw, ox = 0) => { sx.strokeStyle = st; sx.lineWidth = lw; sx.beginPath(); sx.moveTo(a + ux * f + ox, b + uy * f + ox); sx.lineTo(a + ux * t + ox, b + uy * t + ox); sx.stroke(); };
    line(0, 1, 'rgba(4,8,24,.2)', w * 1.1, w * .9); line(0, 1, sh[0], w); line(.09, .91, sh[1], w * .8); line(.27, .7, sh[2], w * .36, -w * .12); };
  const paint = () => { if (!IM) return; const [c, h] = IM, k = dpr; cx.setTransform(k, 0, 0, k, 0, 0); cx.globalCompositeOperation = 'source-over'; const col = rgb(base).map(v => Math.min(255, v * 1.22 + 6) | 0); cx.fillStyle = `rgb(${col})`; cx.fillRect(0, 0, W, H); cx.globalCompositeOperation = 'multiply'; cx.imageSmoothingQuality = 'high';
    const w = 6.4 * R, hh = 4 * R; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const x = X + (i - .5) * w, y = Y + (j - .5) * hh; if (x > W || y > H || x + w < 0 || y + hh < 0) continue; cx.save(); cx.translate(x + w / 2, y + hh / 2); cx.scale(i ? -1 : 1, j ? -1 : 1); if (i || j) { cx.beginPath(); cx.rect(-w / 2, -hh / 2, w, hh); cx.clip(); } cx.drawImage(c, -w / 2, -hh / 2, w, hh); cx.restore(); }
    cx.globalCompositeOperation = 'source-over'; cx.drawImage(h, X - 1.25 * R, Y - 1.25 * R, 2.75 * R, 2.5 * R); };
  const redraw = () => { sx.setTransform(1, 0, 0, 1, 0, 0); sx.clearRect(0, 0, sew.width, sew.height); sx.lineCap = 'round'; for (const s of done) stitch(s); };
  const size = () => { W = stage.clientWidth; H = stage.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2); const small = innerWidth <= 800; R = small ? Math.min((W - 28) / 2.3, (H - 18) / 2.3) : Math.min(H * .405, W * .235); X = small ? W / 2 : W - Math.max(R * 1.36, W * .29); Y = H * (small ? .5 : .515);
    cloth.width = W * dpr; cloth.height = H * dpr; const d = Math.ceil(2.12 * R * dpr); sew.width = sew.height = d; sew.style.cssText = `left:${X - 1.06 * R}px;top:${Y - 1.06 * R}px;width:${2.12 * R}px;height:${2.12 * R}px`;
    const [i, b] = foot.children, f = R, ft = Math.round(-.62 * f); i.style.cssText = `left:${-.3 * f}px;top:${ft}px;width:${.8 * f}px;height:${.8 * f}px`; b.style.cssText = `left:${-.3 * f}px;top:${ft - Math.ceil(2.6 * f)}px;width:${.8 * f}px;height:${Math.ceil(2.6 * f)}px`; paint(); redraw(); place(0); line(); };
  const place = up => { foot.style.transform = `translate(${Math.round(X + last[0] * R)}px,${Math.round(Y + last[1] * R - up)}px)`; };
  // the dotted line shows where the needle still has to go
  let guide = []; const line = () => { let d = ''; const from = queue.length ? queue[0][5] : 1e9; for (const g of guide) if (g[2] >= from) d += `${g[3] || !d ? 'M' : 'L'}${(X + g[0] * R).toFixed(1)} ${(Y + g[1] * R).toFixed(1)}`; chalk.setAttribute('d', d); };
  let id = 0; const add = (x0, y0, x1, y1) => { queue.push([x0, y0, x1, y1, color, id++]); };
  const tick = t => { raf = 0; const dt = Math.min(.05, (t - prev) / 1000 || .016); prev = t; if (!queue.length) { if (pen) return; guide = []; line(); foot.classList.remove('on'); dispatchEvent(new Event('sewn')); return; }
    carry += dt * (pen ? Math.max(420, queue.length * 1.8) : speed); let n = calm ? queue.length : Math.min(queue.length, Math.floor(carry), 160); carry -= Math.floor(carry); for (const s of queue.splice(0, n)) { stitch(s); done.push(s); last = [(s[0] + s[2]) / 2, (s[1] + s[3]) / 2]; } if (done.length > 14000) done.splice(0, done.length - 14000); foot.classList.toggle('on', !calm); place((raf0 = !raf0) ? R * .012 : 0); if (guide.length) line(); if (seen) raf = requestAnimationFrame(tick); };
  let raf0 = false, speed = 700, pen = null; const go = () => { if (!raf && IM && seen) { prev = performance.now(); raf = requestAnimationFrame(tick); } };
  const wipe = () => { queue = []; done = []; guide = []; redraw(); line(); };

  // ---- lettering: fill the letters with rows of thread, one stroke at a time ----
  const word = async t => { try { await document.fonts.load('700 100px Oleo', t); } catch (e) { } wipe(); const N = 900, u = N / 2, m = document.createElement('canvas'); m.width = m.height = N; const c = m.getContext('2d', { willReadFrequently: true }), skew = .3, tilt = -.1; c.font = '700 100px Oleo'; const b = c.measureText(t), w = b.actualBoundingBoxLeft + b.actualBoundingBoxRight, h = b.actualBoundingBoxAscent + b.actualBoundingBoxDescent, k = Math.min(1.7 * u / w, 1.02 * u / h, 5.4);
    c.translate(u, u); c.rotate(skew + tilt); c.scale(k, k); c.fillText(t, -w / 2 + b.actualBoundingBoxLeft, h / 2 - b.actualBoundingBoxDescent); const D = c.getImageData(0, 0, N, N).data, rows = [], step = .0074 * u;
    for (let y = 1, r = 0; y < N; y += step, r++) { const a = [], o = (y | 0) * N * 4; let s = -1; for (let x = 0; x <= N; x++) { const on = x < N && D[o + x * 4 + 3] > 110; if (on && s < 0) s = x; if (!on && s >= 0) { if (x - s > 2) a.push({ a: s, b: x, y, r }); s = -1; } } rows.push(a); }
    const ca = Math.cos(-skew), sa = Math.sin(-skew), P = (x, y) => { x = x / u - 1; y = y / u - 1; return [x * ca - y * sa, x * sa + y * ca]; }, all = rows.flat().sort((p, q) => P(p.a, p.y)[0] - P(q.a, q.y)[0]); let flip = false;
    const put = q => { const wide = (q.b - q.a) / u, parts = Math.max(1, Math.round(wide / .17)), j = () => (Math.random() - .5) * .006; let e = [q.a - 1.5, q.b + 1.5]; const cut = parts > 1 ? [0, ...Array.from({ length: parts - 1 }, (_, i) => (i + 1 + ((q.r % 3) - 1) * .22) / parts), 1] : [0, 1]; for (let i = 0; i + 1 < cut.length; i++) { const s = P(e[0] + (e[1] - e[0]) * cut[i], q.y), f = P(e[0] + (e[1] - e[0]) * cut[i + 1], q.y); add(s[0] + j(), s[1] + j(), f[0] + j(), f[1] + j()); } };
    for (const q0 of all) { if (q0.u) continue; let top = q0, hop = true; while (hop) { const n = (rows[top.r - 1] || []).find(z => !z.u && z.a < top.b && z.b > top.a); if (n && top.r > q0.r - 400) top = n; else hop = false; } let q = top; while (q) { q.u = 1; put(q); q = (rows[q.r + 1] || []).find(z => !z.u && z.a < q.b && z.b > q.a); } }
    speed = Math.max(120, queue.length / 4.6); live.textContent = `Sewing ${t}.`; go(); };

  // ---- signing: thread follows the finger ----
  const at = e => { const b = sew.getBoundingClientRect(); return [(e.clientX - b.left) / R - 1.06, (e.clientY - b.top) / R - 1.06]; }, ok = p => Math.hypot(p[0], p[1]) < .93;
  const lay = p => { let [x, y] = pen.p, dx = p[0] - x, dy = p[1] - y, l = Math.hypot(dx, dy); if (l < .004) return; const tx = dx / l, ty = dy / l; if (!pen.n || pen.tx * tx + pen.ty * ty < .2) { pen.tx = tx; pen.ty = ty; } else { pen.tx += (tx - pen.tx) * .5; pen.ty += (ty - pen.ty) * .5; } const q = Math.hypot(pen.tx, pen.ty) || 1, nx = -pen.ty / q * .94 + pen.tx / q * .34, ny = pen.tx / q * .94 + pen.ty / q * .34; let d = pen.rest; while (d <= l) { pen.n++; const wd = .036 * Math.min(1, .35 + pen.n / 16), px = x + tx * d, py = y + ty * d; add(px - nx * wd, py - ny * wd, px + nx * wd, py + ny * wd); d += .0076; } pen.rest = d - l; pen.p = p; guide.push([p[0], p[1], id, 0]); };
  sew.addEventListener('pointerdown', e => { if (e.button) return; const p = at(e); if (!ok(p)) return; e.preventDefault(); sew.setPointerCapture(e.pointerId); if (!signed) { wipe(); signed = true; } speed = 700; pen = { p, tx: 1, ty: 0, n: 0, rest: 0 }; guide.push([p[0], p[1], id, 1]); last = p; place(0); foot.classList.toggle('on', !calm); go(); });
  sew.addEventListener('pointermove', e => { if (!pen) return; for (const v of e.getCoalescedEvents ? e.getCoalescedEvents() : [e]) { const p = at(v); if (ok(p)) lay(p); } go(); });
  const lift = () => { if (!pen) return; if (!pen.n) lay([pen.p[0] + .03, pen.p[1]]); pen = null; speed = Math.max(500, queue.length / 1.6); live.textContent = 'Sewing your signature.'; go(); }; sew.addEventListener('pointerup', lift); sew.addEventListener('pointercancel', lift); let signed = false;

  $('#namer').addEventListener('submit', e => { e.preventDefault(); const v = $('#nm').value.trim(); if (!v) { $('#nm').focus(); return; } signed = false; $('#nm').blur(); word(v); });
  $('#clear').addEventListener('click', () => { wipe(); signed = true; foot.classList.remove('on'); live.textContent = 'The hoop is empty.'; dispatchEvent(new Event('sewn')); });
  $$('[name=thread]').forEach(r => r.addEventListener('change', () => { color = r.value; if (!signed) { for (const s of done) s[4] = color; for (const s of queue) s[4] = color; redraw(); dispatchEvent(new Event('sewn')); } }));
  $$('[name=cloth]').forEach(r => r.addEventListener('change', () => { base = r.value; paint(); }));
  Promise.all([pic('cloth'), pic('hoop'), pic('foot')]).then(a => { if (!a[0] || !a[1]) return; IM = a; size(); let w = W, h = H; new ResizeObserver(() => { if (stage.clientWidth !== w || stage.clientHeight !== h) { w = stage.clientWidth; h = stage.clientHeight; size(); } }).observe(stage); new IntersectionObserver(v => { seen = v[0].isIntersecting; if (queue.length) go(); }).observe(stage); if (!signed && !done.length) word('Welcome'); });

  // ---- shirts: as many as you ask for ----
  const tees = $('#tees'), tc = tees.getContext('2d'), qty = $('#qty'), QN = [1, 6, 12, 24, 48, 72, 144, 288, 500]; let tee = null, shown = 0, near = false, ta = 0;
  const shirts = from => { if (!tee || !near) return; const n = QN[qty.value], w = tees.clientWidth, h = tees.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (tees.width !== Math.round(w * d) || tees.height !== Math.round(h * d)) { tees.width = Math.round(w * d); tees.height = Math.round(h * d); from = n; }
    let best = 0, cols = 1; for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), z = Math.min((w - 24) / (c * .84 + .16), (h - 24) / (r * 1.13)); if (z > best) { best = z; cols = c; } } if (n === 1) best = Math.min(w * .84, h * .76);
    const one = document.createElement('canvas'), tw = Math.ceil(best * d), th = Math.ceil(tw * 581 / 458); one.width = tw; one.height = th; const o = one.getContext('2d'); o.imageSmoothingQuality = 'high'; o.drawImage(tee, 0, 0, tw, th); if (done.length) o.drawImage(sew, tw * .29, th * .2, tw * .42, tw * .42);
    const rows = Math.ceil(n / cols), sxp = best * .84, syp = best * 1.13, ox = (w - ((cols - 1) * sxp + best)) / 2, oy = (h - ((rows - 1) * syp + best * 1.27)) / 2, t0 = performance.now(), id = ++ta;
    const draw = t => { if (id !== ta) return; const k = calm ? 1 : clamp((t - t0) / 420, 0, 1); tc.setTransform(1, 0, 0, 1, 0, 0); tc.clearRect(0, 0, tees.width, tees.height); for (let i = 0; i < n; i++) { const p = i < from ? 1 : clamp(k * 2 - (i - from) / Math.max(1, n - from), 0, 1); if (!p) continue; const r = (i / cols) | 0, c = i % cols, e = 1 - Math.pow(1 - p, 3), inRow = r === rows - 1 ? n - r * cols : cols, x = ox + c * sxp + (cols - inRow) * sxp / 2, y = oy + r * syp - (1 - e) * 40; tc.globalAlpha = e; tc.drawImage(one, x * d, y * d); } tc.globalAlpha = 1; if (k < 1) requestAnimationFrame(draw); }; shown = n; requestAnimationFrame(draw); };
  qty.addEventListener('input', () => { const n = QN[qty.value]; $('#qn').textContent = n; qty.setAttribute('aria-valuetext', n === 1 ? '1 shirt' : n + ' shirts'); shirts(Math.min(shown, n)); });
  addEventListener('sewn', () => shirts(1e9)); addEventListener('resize', () => shirts(1e9));
  new IntersectionObserver((v, ob) => { if (!v[0].isIntersecting) return; ob.disconnect(); near = true; pic('tee').then(i => { tee = i; shirts(0); }); }, { rootMargin: '500px' }).observe(tees);

  // ---- what we offer ----
  const tabs = $$('.tabs button'), oi = $('.offimg img'), pick = (b, f) => { tabs.forEach(t => { const on = t === b; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; }); $('#offimg').setAttribute('aria-labelledby', b.id); oi.src = `assets/${b.dataset.i}.webp`; oi.alt = b.dataset.a; if (!calm) oi.animate([{ opacity: .3 }, { opacity: 1 }], { duration: 260 }); if (f) b.focus(); };
  tabs.forEach((b, i) => { b.addEventListener('click', () => pick(b)); b.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(tabs[(i + d + 6) % 6], true); } }); });

  // ---- testimonials ----
  const Q = $$('#quotes li'), NB = $$('.names button'); let qi = 0; const say = i => { qi = (i + Q.length) % Q.length; Q.forEach((q, k) => q.classList.toggle('on', k === qi)); NB.forEach((b, k) => k === qi ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); $('#qc').textContent = `${qi + 1} of ${Q.length}`; };
  $('#qp').addEventListener('click', () => say(qi - 1)); $('#qx').addEventListener('click', () => say(qi + 1)); NB.forEach((b, k) => b.addEventListener('click', () => say(k)));

  // ---- preview form: shows a note, sends nothing ----
  const form = $('#quote'), msg = $('.msg');
  form.addEventListener('submit', e => { e.preventDefault(); let bad = null; for (const i of $$('[required]', form)) { const good = i.value.trim() && i.checkValidity(); i.removeAttribute('aria-invalid'); if (!good) { i.setAttribute('aria-invalid', 'true'); bad = bad || i; } } if (bad) { msg.textContent = bad.type === 'email' ? 'Please enter your email address.' : 'Please enter your name.'; bad.focus(); return; } msg.textContent = 'This is a design preview. Please contact JEB Designs at 910\u2011423\u20117676.'; });
  form.addEventListener('input', e => e.target.removeAttribute('aria-invalid'));
})();
