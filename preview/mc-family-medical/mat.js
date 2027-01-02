/* The mat. Six pictures of the same fibres (standing, leaning four ways, shoe prints) are mixed fibre by fibre
   wherever a hand has been. Plain 2D canvas: it looks the same with or without a graphics card. */
(function () {
  'use strict';
  var GEO = /*GEO*/{"d":{"quad":[129,28,1479,28,20,628,1588,628],"res":[2200,1090],"crop":[296,314,1628,659],"step":[1066,41,439,422],"feet":[[1216,278],[1355,226]]},"p":{"quad":[103,28,833,28,17,874,919,874],"res":[1250,2160],"crop":[157,976,956,904],"step":[374,203,458,429],"feet":[[524,447],[682,388]]}}/*END*/;
  var hero = document.getElementById('hero'), stage = document.getElementById('stage'), cv = document.getElementById('mat');
  if (!hero || !cv || !cv.getContext) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width:760px),(max-width:900px) and (orientation:portrait)');
  var C = 4, T = 32, M = null, token = 0, raf = 0, last = 0, tick = 0, inside = false;

  function load(src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); }
  function pixels(img, x, y, w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, -x, -y); return new Uint32Array(g.getImageData(0, 0, w, h).data.buffer); }

  function start() {
    var k = small.matches ? 'p' : 'd', g = GEO[k], me = ++token; M = null; hero.classList.remove('live'); if (!g) return;
    var a = 'assets/' + k + '-';
    Promise.all(['rest', 'l', 'r', 'u', 'd', 'step'].map(function (s) { return load(a + s + '.webp'); })).then(function (im) {
      if (me !== token) return;
      var w = g.crop[2], h = g.crop[3], m = { k: k, g: g, w: w, h: h };
      m.P = [pixels(im[0], g.crop[0], g.crop[1], w, h)]; for (var i = 1; i < 5; i++) m.P.push(pixels(im[i], 0, 0, w, h));
      m.S = pixels(im[5], 0, 0, g.step[2], g.step[3]);
      cv.width = w; cv.height = h; cv.style.left = 100 * g.crop[0] / g.res[0] + '%'; cv.style.top = 100 * g.crop[1] / g.res[1] + '%'; cv.style.width = 100 * w / g.res[0] + '%'; cv.style.height = 100 * h / g.res[1] + '%';
      m.ctx = cv.getContext('2d'); m.buf = m.ctx.createImageData(w, h); m.o = new Uint32Array(m.buf.data.buffer); m.o.set(m.P[0]); m.ctx.putImageData(m.buf, 0, 0);
      m.cw = Math.ceil(w / C) + 1; m.ch = Math.ceil(h / C) + 1; var n = m.cw * m.ch; m.A = new Float32Array(n); m.X = new Float32Array(n); m.Y = new Float32Array(n); m.Z = new Float32Array(n);
      var V = m.V = new Float32Array(n), vw = Math.ceil(m.cw / 3) + 2, W = new Float32Array(vw * (Math.ceil(m.ch / 2) + 2)), vq; for (vq = 0; vq < W.length; vq++) W[vq] = Math.random();
      for (vq = 0; vq < n; vq++) { var vx = vq % m.cw / 3, vy = (vq / m.cw | 0) / 2, vi = vx | 0, vj = vy | 0, vf = vx - vi, vg = vy - vj, v0 = vj * vw + vi; V[vq] = (W[v0] * (1 - vf) + W[v0 + 1] * vf) * (1 - vg) + (W[v0 + vw] * (1 - vf) + W[v0 + vw + 1] * vf) * vg; }
      m.tw = Math.ceil(w / T); m.th = Math.ceil(h / T); m.on = new Uint8Array(m.tw * m.th);
      // each fibre answers at its own moment: small slanted blocks of noise, plus a jitter on where it looks
      var N = m.N = new Uint8Array(w * h), J = m.J = new Int8Array(w * h), R = new Uint8Array(65536), q; for (q = 0; q < 65536; q++) R[q] = Math.random() * 256;
      for (var y = 0, p = 0; y < h; y++) for (var x = 0; x < w; x++, p++) { var b = ((y >> 2) * 211 + ((x + (y >> 1)) >> 1)) & 65535; N[p] = R[b]; J[p] = (R[(b * 7 + 13) & 65535] - 128) / 14; }
      M = m; hero.classList.add('live'); hero.dataset.k = k;
      if (!still.matches && !hero.dataset.greeted) { hero.dataset.greeted = 1; setTimeout(function () { if (M === m && !m.touched) stroke(hello(m), 1500); }, 700); }
    }).catch(function () { /* the still picture stays */ });
  }

  function wake(m, x0, y0, x1, y1) {
    var a = Math.max(0, (x0 / T) | 0), b = Math.max(0, (y0 / T) | 0), c = Math.min(m.tw - 1, (x1 / T) | 0), d = Math.min(m.th - 1, (y1 / T) | 0);
    for (var j = b; j <= d; j++) for (var i = a; i <= c; i++) m.on[j * m.tw + i] = 2;
    kick();
  }
  function reach(m, y) { return (m.k === 'd' ? 96 : 104) * (.84 + .28 * y / m.h); }

  /* only fibres bend: 0 at the mat's outline in the picture, 1 a little way in, so nothing past the edge ever changes */
  function onMat(m, x, y) { var q = m.g.quad, t = (y - q[1]) / (q[5] - q[1]), e = Math.min(x - q[0] - (q[4] - q[0]) * t, q[2] + (q[6] - q[2]) * t - x, y - q[1], q[5] - y); return e <= 0 ? 0 : e > 26 ? 1 : e / 26; }
  /* how far a fibre leans by its distance from the hand: all of them in the middle, fewer and fewer outward. Whole tufts differ, so the edge wanders */
  function fall(m, d, q) { d = (d * (.80 + .42 * m.V[q]) - .16) / .84; return d <= 0 ? 1 : d >= 1 ? 0 : 1 - d * d * (3 - 2 * d); }

  /* one pass of the hand from a to b (picture pixels) */
  function sweep(m, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy); if (L < .5) return; dx /= L; dy /= L;
    var r = reach(m, by), x0 = Math.min(ax, bx) - r, x1 = Math.max(ax, bx) + r, y0 = Math.min(ay, by) - r, y1 = Math.max(ay, by) + r;
    for (var j = Math.max(0, (y0 / C) | 0); j <= Math.min(m.ch - 1, y1 / C); j++) for (var i = Math.max(0, (x0 / C) | 0); i <= Math.min(m.cw - 1, x1 / C); i++) {
      var px = i * C - ax, py = j * C - ay, t = Math.max(0, Math.min(L, px * dx + py * dy)), ex = px - t * dx, ey = (py - t * dy) * 1.18, d = Math.sqrt(ex * ex + ey * ey) / r; if (d >= 1) continue;
      var q = j * m.cw + i, s = fall(m, d, q) * onMat(m, i * C, j * C), k = s * .75; if (s <= 0) continue;
      m.X[q] += (dx - m.X[q]) * k; m.Y[q] += (dy - m.Y[q]) * k; if (m.A[q] < 1.75 * s) m.A[q] = 1.75 * s;
    }
    wake(m, x0 - 8, y0 - 8, x1 + 8, y1 + 8);
  }
  /* a fingertip: fibres splay outward */
  function dab(m, x, y) {
    var r = reach(m, y) * 1.05;
    for (var j = Math.max(0, ((y - r) / C) | 0); j <= Math.min(m.ch - 1, (y + r) / C); j++) for (var i = Math.max(0, ((x - r) / C) | 0); i <= Math.min(m.cw - 1, (x + r) / C); i++) {
      var ex = i * C - x, ey = j * C - y, d = Math.hypot(ex, ey * 1.18) / r; if (d >= 1) continue; var q = j * m.cw + i, s = fall(m, d, q) * onMat(m, i * C, j * C), l = Math.hypot(ex, ey) || 1;
      m.X[q] = ex / l; m.Y[q] = ey / l; if (m.A[q] < 1.6 * s) m.A[q] = 1.6 * s;
    }
    wake(m, x - r, y - r, x + r, y + r);
  }
  /* a shoe goes down heel first; t from 0 to 1 */
  function shoe(m, n, t) {
    var f = m.g.feet[n], s = m.g.step, hy = 168, hx = 92;
    var y1 = f[1] + hy, y0 = y1 - 2 * hy * t, mid = (m.g.feet[0][0] + m.g.feet[1][0]) / 2;
    for (var j = Math.max(0, (y0 / C) | 0); j <= Math.min(m.ch - 1, y1 / C); j++) for (var i = Math.max(0, ((f[0] - hx) / C) | 0); i <= Math.min(m.cw - 1, (f[0] + hx) / C); i++) {
      var x = i * C; if (n ? x < mid : x >= mid) continue; if (x < s[0] + 4 || x > s[0] + s[2] - 8 || j * C < s[1] + 4 || j * C > s[1] + s[3] - 8) continue; m.Z[j * m.cw + i] = 2.6;
    }
    wake(m, f[0] - hx - 8, y0 - 8, f[0] + hx + 8, y1 + 8);
  }

  function paint(m, ti, tj) {
    var w = m.w, x0 = ti * T, y0 = tj * T, x1 = Math.min(w, x0 + T), y1 = Math.min(m.h, y0 + T), cw = m.cw, A = m.A, X = m.X, Y = m.Y, Z = m.Z, N = m.N, J = m.J, P = m.P, R = P[0], S = m.S, s = m.g.step, o = m.o, live = 0;
    for (var y = y0; y < y1; y++) for (var x = x0, p = y * w + x0; x < x1; x++, p++) {
      var jx = x + J[p], jy = y + J[p ^ 1]; if (jx < 0) jx = 0; if (jy < 0) jy = 0; var q = ((jy / C) | 0) * cw + ((jx / C) | 0), n = N[p] / 255 * .86 + .07, a = A[q], z = Z[q], c = R[p], f, e;
      if (a > .01) { live = 1; f = (a - n) * 6; if (f > 0) { var ux = X[q], uy = Y[q], hx = ux < 0 ? -ux : ux, hy = uy < 0 ? -uy : uy; e = hx > (hx + hy) * (N[p ^ 3] / 255 * .7 + .15) ? (ux < 0 ? P[1][p] : P[2][p]) : (uy < 0 ? P[3][p] : P[4][p]); c = f >= 1 ? e : mix(c, e, f * 256 | 0); } }
      if (z > .01) { live = 1; f = (z - n) * 6; if (f > 0) { var sx = x - s[0], sy = y - s[1]; if (sx >= 0 && sy >= 0 && sx < s[2] && sy < s[3]) { e = S[sy * s[2] + sx]; c = f >= 1 ? e : mix(c, e, f * 256 | 0); } } }
      o[p] = c;
    }
    return live;
  }
  function mix(a, b, f) { var g = 256 - f; return (((a & 0xff00ff) * g + (b & 0xff00ff) * f >>> 8) & 0xff00ff | ((a >>> 8 & 0xff) * g + (b >>> 8 & 0xff) * f) & 0xff00 | 0xff000000) >>> 0; }

  var jobs = [];
  function frame(now) {
    raf = 0; var m = M; if (!m) return; inside = true; var dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now; tick++;
    for (var i = jobs.length; i--;) if (jobs[i](now) === false) jobs.splice(i, 1);
    var rate = dt * (still.matches ? 0 : .3), A = m.A, Z = m.Z, n = A.length; if (rate) for (i = 0; i < n; i++) { if (A[i] > 0) A[i] = A[i] > rate ? A[i] - rate : 0; if (Z[i] > 0) Z[i] = Z[i] > rate ? Z[i] - rate : 0; }
    var busy = jobs.length > 0, t0 = performance.now();
    for (var j = 0; j < m.th; j++) { var a = -1; for (i = 0; i <= m.tw; i++) { var id = j * m.tw + i, go = i < m.tw && m.on[id] && (m.on[id] === 2 || (id + tick) % 4 === 0);
      if (go) { var l = paint(m, i, j); m.on[id] = l && !still.matches ? 1 : 0; if (a < 0) a = i; } else if (a >= 0) { m.ctx.putImageData(m.buf, 0, 0, a * T, j * T, (i - a) * T, T); a = -1; }
      if (i < m.tw && m.on[id]) busy = true; } }
    m.ms = performance.now() - t0; if (m.log) m.log.push([now, m.ms]);
    inside = false; if (busy && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && !inside) { last = 0; raf = requestAnimationFrame(frame); } }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && M) kick(); });

  /* strokes the page makes itself: on arrival, and for the Brush button */
  function hello(m) { var w = m.w, h = m.h, d = m.k === 'd'; return d ? [[.10, .36], [.30, .22], [.62, .27], [.86, .58], [.95, .80]].map(s) : [[.14, .26], [.35, .14], [.74, .22], [.84, .48], [.60, .62], [.24, .60], [.10, .74]].map(s); function s(p) { return [p[0] * w, p[1] * h]; } }
  function brushAll(m) { var w = m.w, h = m.h; return [[1, .22], [.5, .17], [.1, .26], [.06, .45], [.45, .52], [.9, .5], [.95, .74], [.5, .8], [0, .78]].map(function (p) { return [p[0] * w, p[1] * h]; }); }
  function along(P, t) { var f = t * (P.length - 1), i = Math.min(P.length - 2, f | 0), u = f - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; function q(k) { return .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u); } return [q(0), q(1)]; }
  function stroke(P, ms) {
    var m = M; if (!m) return; if (still.matches) { clear(m); var o = along(P, 0); for (var i = 1; i <= 60; i++) { var v = along(P, i / 60); sweep(m, o[0], o[1], v[0], v[1]); o = v; } return; }
    var t0 = 0, was = along(P, 0), done = 0;
    jobs.push(function (now) { if (!t0) t0 = now; var t = Math.min(1, (now - t0) / ms); t = t * t * (3 - 2 * t); var k = Math.max(1, Math.ceil((t - done) * 50)); for (var i = 1; i <= k; i++) { var v = along(P, done + (t - done) * i / k); sweep(m, was[0], was[1], v[0], v[1]); was = v; } done = t; return t < 1; }); kick();
  }
  function clear(m) { m.A.fill(0); m.Z.fill(0); m.on.fill(2); kick(); }

  function at(e) { var b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * M.w / b.width, (e.clientY - b.top) * M.h / b.height]; }
  var prev = null;
  cv.addEventListener('pointerdown', function (e) { if (!M) return; M.touched = 1; prev = at(e); dab(M, prev[0], prev[1]); });
  cv.addEventListener('pointermove', function (e) { if (!M) return; var p = at(e); if (prev) { M.touched = 1; sweep(M, prev[0], prev[1], p[0], p[1]); if (Math.hypot(p[0] - prev[0], p[1] - prev[1]) >= .5) prev = p; } else prev = p; });
  ['pointerleave', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { prev = null; }); });
  cv.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') prev = null; });

  var visit = document.getElementById('visit'), tip = document.getElementById('tip');
  document.getElementById('brush').addEventListener('click', function () { if (M) { M.touched = 1; stroke(brushAll(M), 2400); } });
  document.getElementById('step').addEventListener('click', function () {
    var m = M; visit.hidden = false; tip.hidden = true; hero.classList.add('in');
    if (!m) return; m.touched = 1;
    if (still.matches) { clear(m); shoe(m, 0, 1); shoe(m, 1, 1); return; }
    var t0 = 0, left = false; jobs.push(function (now) { if (!t0) t0 = now; var t = (now - t0) / 1000; if (!left) { shoe(m, 0, Math.min(1, t / .28)); left = t >= .28; } if (t > .48) shoe(m, 1, Math.min(1, (t - .48) / .28)); return t < .8; }); kick();
  });
  window.__mat = { get m() { return M; }, clear: function () { clear(M); } };
  small.addEventListener('change', start); start();
}());
