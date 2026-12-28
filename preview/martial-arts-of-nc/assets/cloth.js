/* The gi cloth: a grid of points joined by threads. Units are cells. Runs in the page and in the bake script. */
(function (root) {
  function Cloth(W, H, restX, restY) {
    const N = W * H, f = () => new Float32Array(N);
    const c = { W, H, N, x: f(), y: f(), z: f(), qx: f(), qy: f(), qz: f(), hx: f(), hy: f(), hz: f(), m: f().fill(1), edge: f(), stiff: f(), B: f(), grabs: [], g: .012, damp: .965, home: 0 };
    const { x, y, z, qx, qy, qz, hx, hy, hz, m, edge, stiff, B } = c;
    function pairs(dx, dy, rest, k, push) {
      const o = dy * W + dx, x0 = dx < 0 ? -dx : 0, x1 = dx > 0 ? W - dx : W;
      for (let j = 0; j < H - dy; j++) for (let i = j * W + x0, e = j * W + x1; i < e; i++) {
        const b = i + o, ma = m[i], mb = m[b], s = ma + mb; if (s === 0) continue;
        const X = x[b] - x[i], Y = y[b] - y[i], Z = z[b] - z[i], d2 = X * X + Y * Y + Z * Z;
        if (push && d2 >= rest * rest) continue;
        const l = Math.sqrt(d2) || 1e-6, u = (l - rest) / l * k / s, ua = u * ma, ub = u * mb;
        x[i] += X * ua; y[i] += Y * ua; z[i] += Z * ua; x[b] -= X * ub; y[b] -= Y * ub; z[b] -= Z * ub;
      }
    }
    const diag = Math.hypot(restX, restY);
    c.step = function (iters, bend) {
      const g = c.g, dm = c.damp, hm = c.home;
      for (let i = 0; i < N; i++) {
        if (m[i] === 0) { qx[i] = x[i]; qy[i] = y[i]; qz[i] = z[i]; continue; }
        const on = z[i] <= B[i] + .06 ? .9 : 1, k = hm + edge[i];
        const vx = (x[i] - qx[i]) * dm * on, vy = (y[i] - qy[i]) * dm * on, vz = (z[i] - qz[i]) * dm;
        qx[i] = x[i]; qy[i] = y[i]; qz[i] = z[i];
        x[i] += vx + (hx[i] - x[i]) * k; y[i] += vy + (hy[i] - y[i]) * k + (hm ? 0 : g); z[i] += vz + (hz[i] - z[i]) * k - .004;
      }
      for (let n = 0; n < iters; n++) {
        for (const G of c.grabs) G.apply(c);
        pairs(1, 0, restX, 1); pairs(0, 1, restY, 1);
        if (n % 2 === 0 || c.fine) { pairs(1, 1, diag, .45); pairs(-1, 1, diag, .45); }
        if (n % 2 || c.fine) { pairs(2, 0, restX * 2, bend, 1); pairs(0, 2, restY * 2, bend, 1); }
        if (c.fine ? n % 2 === 0 : n === 1) { pairs(5, 0, restX * 4.9, bend * .5, 1); pairs(0, 5, restY * 4.9, bend * .5, 1); }
        for (let i = 0; i < N; i++) if (z[i] < B[i]) z[i] = B[i];
      }
    };
    /* a hand: gathers the points near (cx,cy) into a fist, then carries them to (tx,ty) */
    c.grab = function (cx, cy, R) {
      const idx = [], w = [], ox = [], oy = [], oz = []; let sx = 0, sy = 0, n = 0;
      for (let i = 0; i < N; i++) { const d = Math.hypot(x[i] - cx, y[i] - cy); if (d < R) { idx.push(i); const t = 1 - d / R; w.push(t * t * (3 - 2 * t)); ox.push(x[i] - cx); oy.push(y[i] - cy); oz.push(z[i]); } }
      const G = { cx, cy, tx: cx, ty: cy, fx: cx, fy: cy, pinch: 0, idx, apply(c) {
        const s = 1 - .62 * G.pinch, up = 5.2 * G.pinch;
        for (let k = 0; k < idx.length; k++) {
          const i = idx[k], t = Math.min(1, w[k] * 1.5) * G.pinch; if (t <= 0) continue; const a = t * .8, l = Math.hypot(ox[k], oy[k]) / R;
          x[i] += (G.fx + ox[k] * s - x[i]) * a; y[i] += (G.fy + oy[k] * s - y[i]) * a; z[i] += (B[i] + up * (1 - l * l) + 1 + oz[k] * .3 - z[i]) * a;
        }
      }, move() { G.pinch += (1 - G.pinch) * .16; G.fx += (G.tx - G.fx) * .2; G.fy += (G.ty - G.fy) * .2; } };
      c.grabs.push(G); return G;
    };
    c.drop = function (G) { const i = c.grabs.indexOf(G); if (i >= 0) c.grabs.splice(i, 1); };
    c.speed = function () { let s = 0; for (let i = 0; i < N; i += 3) { const a = Math.abs(x[i] - qx[i]) + Math.abs(y[i] - qy[i]) + Math.abs(z[i] - qz[i]); if (a > s) s = a; } return s; };
    c.drift = function () { let s = 0, n = 0; for (let i = 0; i < N; i += 2) { s += Math.abs(x[i] - qx[i]) + Math.abs(y[i] - qy[i]) + Math.abs(z[i] - qz[i]); n++; } return s / n; };
    return c;
  }
  if (typeof module !== 'undefined') module.exports = Cloth; else root.Cloth = Cloth;
})(this);
