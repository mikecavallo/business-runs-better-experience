// Their homepage kitchen photo, with the cabinets repainted and the floor relaid piece by piece in the photo's own perspective.
(() => {
  const $ = s => document.querySelector(s), W = 1600, H = 800, calm = matchMedia('(prefers-reduced-motion:reduce)');
  const CAB = [['White', null, '#f4f3ef', '#16130f'], ['Sage', '#8fa08f', '#a9b7a8', '#16130f'], ['Blue', '#23364a', '#1f3850', '#ffffff'], ['Green', '#2f4a3e', '#254537', '#ffffff'], ['Black', '#1f2326', '#1f2326', '#ffffff'], ['Rust', '#6b3a2a', '#6a3020', '#ffffff']];
  // [label, file, row width, piece length, row shift] in inches
  const FLR = [['Hardwood', null, 5, 70, 'p'], ['Dark hardwood', 'walnut', 6, 66, 'p'], ['Tile', 'stone', 18, 36, .5], ['Checkered tile', 'check', 16, 16, 0], ['Laminate', 'sand', 8, 58, 'p'], ['Gray laminate', 'grey', 8, 58, 'p']];
  const cv = $('#cv'), c = cv.getContext('2d'), photo = $('#photo'), room = $('#room'), hint = $('#hint'), mini = $('#mini').getContext('2d');
  const U = [.7899921463, .0069297557, -.6130777987], V = [.6131169617, -.0089288878, .7899416853], N = [0, .9999361247, .0113025020], f = 1327.05501, h = 49;
  const ground = (x, y) => { const d = [(x - 800) / f, (y - 400) / f, 1], t = h / (d[1] * N[1] + d[2] * N[2]); return [t * (d[0] * U[0] + d[1] * U[1] + d[2] * U[2]), t * (d[0] * V[0] + d[1] * V[1] + d[2] * V[2])]; };
  const proj = (a, b) => { const p = [0, 1, 2].map(i => a * U[i] + b * V[i] + h * N[i]); return p[2] < 6 ? null : [800 + f * p[0] / p[2], 400 + f * p[1] / p[2]]; };
  const cache = {}, load = n => cache[n] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = n + '.webp'; }), paint = {};
  const mk = () => { const q = document.createElement('canvas'); q.width = W; q.height = H; return q; };
  let cab = 0, flr = 0, base = null, busy = 0, queue = null, touched = false, shade = null; const shown = mk(), sx = shown.getContext('2d'); let ready = false;
  const cabLayer = async i => { if (!CAB[i][1]) return null; if (paint[i]) return paint[i]; shade ||= await load('cab'); const q = mk(), x = q.getContext('2d'), n = parseInt(CAB[i][1].slice(1), 16), k = v => Math.min(255, Math.round(v / .6)); x.drawImage(shade, 0, 0, W, H); x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgb(${k(n >> 16)},${k(n >> 8 & 255)},${k(n & 255)})`; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-in'; x.drawImage(shade, 0, 0, W, H); return paint[i] = q; };
  const flrLayer = async i => FLR[i][1] ? load('f-' + FLR[i][1]) : null;
  const compose = async (ci, fi) => { const q = mk(), x = q.getContext('2d'), a = await cabLayer(ci), b = await flrLayer(fi); x.drawImage(base, 0, 0, W, H); if (a) x.drawImage(a, 0, 0); if (b) x.drawImage(b, 0, 560, W, 240); return q; };
  const pieces = (i, gx, gy) => { const [, , w, L, sh] = FLR[i], out = []; for (let r = Math.floor(20 / w); r * w < 300; r++) { const o = sh === 'p' ? ((r * .618034 % 1) + 1) % 1 * L : (r % 2) * sh * L; for (let k = Math.floor((-330 + o) / L); k * L - o < 90; k++) { const a0 = k * L - o, b0 = r * w, q = [proj(a0, b0), proj(a0 + L, b0), proj(a0 + L, b0 + w), proj(a0, b0 + w)]; if (q.some(p => !p)) continue; const X = q.map(p => p[0]), Y = q.map(p => p[1]); if (Math.max(...X) < 200 || Math.min(...X) > W || Math.max(...Y) < 570 || Math.min(...Y) > H + 30) continue; out.push([Math.hypot(a0 + L / 2 - gx, (b0 + w / 2 - gy) * 1.3), q]); } } return out.sort((a, b) => a[0] - b[0]); };
  const show = q => { sx.drawImage(q, 0, 0); c.drawImage(q, 0, 0); mini.drawImage(q, 0, 0, 800, 400); };
  const theme = () => { const r = document.documentElement.style; r.setProperty('--cab', CAB[cab][2]); r.setProperty('--on', CAB[cab][3]); document.querySelectorAll('#cabs button').forEach((b, i) => b.setAttribute('aria-pressed', i === cab)); document.querySelectorAll('#flrs button').forEach((b, i) => b.setAttribute('aria-pressed', i === flr)); dispatchEvent(new CustomEvent('look', { detail: { cab: CAB[cab], floor: FLR[flr], calm: calm.matches } })); };
  const change = async (ci, fi, at, who) => {
    if (who) { touched = true; hint.classList.add('off'); } if (!ready) { cab = ci; flr = fi; theme(); return; }
    if (busy) { queue = [ci, fi, at, who]; cab = ci; flr = fi; theme(); return; }
    const isF = fi !== shownF, isC = ci !== shownC; cab = ci; flr = fi; theme(); if (!isF && !isC) return; busy = 1;
    let to; try { to = await compose(ci, fi); } catch { busy = 0; return; }
    const end = () => { shownC = ci; shownF = fi; show(to); busy = 0; if (queue) { const q = queue; queue = null; change(...q); } };
    if (calm.matches || document.hidden) return end();
    const from = mk(); from.getContext('2d').drawImage(shown, 0, 0); const t0 = performance.now(), [mx, my] = at || (isF ? [760, 760] : [1180, 300]);
    const P = isF ? pieces(fi, ...ground(mx, Math.max(600, my))) : [], T = isF ? 1500 : 1000, D = 260, R = Math.hypot(Math.max(mx, W - mx), Math.max(my, H - my)) + 90; const far = P.length ? P[P.length - 1][0] : 1;
    const quad = (x, q, dy) => { x.moveTo(q[0][0], q[0][1] + dy); for (let i = 1; i < 4; i++) x.lineTo(q[i][0], q[i][1] + dy); x.closePath(); };
    const run = t => {
      const e = Math.max(0, t - t0); c.drawImage(from, 0, 0);
      if (isC) { const u = Math.min(1, e / 1000), r = R * (1 - (1 - u) ** 2); c.save(); c.beginPath(); for (let a = 0; a < 6.283; a += .05) c.lineTo(mx + (r + 16 * Math.sin(a * 9 + e / 160)) * Math.cos(a), my + (r + 16 * Math.sin(a * 9 + e / 160)) * Math.sin(a)); c.closePath(); c.clip(); if (isF) { c.beginPath(); c.rect(0, 0, W, 560); c.clip(); } c.drawImage(to, 0, 0); c.restore(); }
      if (isF) { const solid = new Path2D(), fresh = []; for (const [d, q] of P) { const a = (e - d / far * (T - D)) / D; if (a <= 0) break; if (a >= 1) quad(solid, q, 0); else fresh.push([a, q]); } c.save(); c.clip(solid); c.drawImage(to, 0, 0); c.restore(); for (const [a, q] of fresh) { const dy = -16 * (1 - a) ** 2; c.save(); c.globalAlpha = Math.min(1, a * 2.5); const z = new Path2D(); quad(z, q, dy); c.clip(z); c.drawImage(to, 0, dy); c.restore(); } }
      if (e < T + 40) requestAnimationFrame(run); else end();
    }; requestAnimationFrame(run);
  };
  let shownC = 0, shownF = 0;
  const btn = (host, L, fn, sty) => L.forEach((q, i) => { const b = document.createElement('button'), s = document.createElement('i'); b.type = 'button'; sty(s, q); b.append(s, q[0]); b.onclick = () => fn(i); host.append(b); });
  btn($('#cabs'), CAB, i => change(i, flr, null, 1), (s, q) => s.style.background = q[2]); btn($('#flrs'), FLR, i => change(cab, i, null, 1), (s, q) => s.style.backgroundImage = `url(flat-${q[1] || 'oak'}.webp)`); theme();
  cv.addEventListener('click', e => { const r = cv.getBoundingClientRect(), k = Math.max(r.width / W, r.height / H), x = (e.clientX - r.left + (W * k - r.width) * .46) / k, y = (e.clientY - r.top + (H * k - r.height)) / k; const floor = y > 690 || y > 600 && (x > 910 || x < 440); floor ? change(cab, (flr + 1) % 6, [x, y], 1) : change((cab + 1) % 6, flr, [x, y], 1); });
  const start = async () => { base = photo; const q = mk(); q.getContext('2d').drawImage(photo, 0, 0, W, H); ready = true; if (cab || flr) { try { show(await compose(cab, flr)); shownC = cab; shownF = flr; } catch { show(q); } } else show(q); room.classList.add('ready'); if (!touched && !cab && !flr) { if (calm.matches) { change(2, 0); } else { try { await cabLayer(2); await flrLayer(2); } catch { return; } setTimeout(() => !touched && change(2, 0, [1180, 300]), 700); setTimeout(() => !touched && change(2, 2, [700, 790]), 2100); } } };
  photo.complete && photo.naturalWidth ? start() : photo.addEventListener('load', start);
})();
