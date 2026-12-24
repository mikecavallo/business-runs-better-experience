/* The hook from the logo, on a real chain: a small rope simulation with pre-rendered steel. */
(function () {
  var hero = document.getElementById('top'), cv = document.getElementById('rope'), grab = document.getElementById('grab'), g = cv.getContext('2d');
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, img = {}, left = 3;
  var AIR = .9875, U, PITCH, D, HANG = 0, N, W = 0, H = 0, rest = { x: 0, y: 0 }, P = [], anchor = { x: 0, y: 0 }, small = false;
  var seek = null, drag = null, load = null, raf = 0, last = 0, still = 0, seen = true, cool = 0, winch = 0, API = window.Hook = { onhook: null, fetch: fetchPlate, drop: drop };

  ['link-front', 'link-side', 'hook'].forEach(function (n) { var i = new Image(); i.onload = function () { if (!--left) { size(); intro(); } }; i.src = 'assets/' + n + '.webp'; img[n] = i; });

  function size() {
    var r = hero.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; small = W < 861;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0);
    U = small ? 50 : Math.max(78, Math.min(100, W * .064)); PITCH = U * .40 * 1.27; D = U * 2.135; HANG = U * .40 * 1.42;
    rest = small ? { x: W * .72, y: 78 } : { x: W * .54, y: H * .235 };
    var L = Math.hypot(W, H) * .95; N = Math.ceil(L / PITCH);
    anchor = { x: rest.x, y: rest.y - N * PITCH }; build();
  }
  function build() {
    P = []; for (var i = 0; i <= N + 1; i++) { var y = i <= N ? anchor.y + i * PITCH : rest.y + D; P.push({ x: rest.x, y: y, ox: rest.x, oy: y, m: i === N ? .3 : i === N + 1 ? .16 : 1 }); }
    P[0].m = 0; if (load) addLoad();
  }
  function addLoad() {
    var b = P[N + 1]; P.length = N + 2;
    [[HANG, .3], [HANG + load.h * .6, .22]].forEach(function (q) { P.push({ x: b.x, y: b.y + q[0], ox: b.x, oy: b.y + q[0], m: q[1] }); });
  }
  function intro() { if (!calm) { for (var i = 1; i < P.length; i++) P[i].ox -= 3.2 * i / N; } wake(); }

  function lock(a, b, len) {
    var dx = b.x - a.x, dy = b.y - a.y, q = Math.hypot(dx, dy) || 1e-3, w = a.m + b.m; if (!w) return; var f = (q - len) / q / w;
    a.x += dx * f * a.m; a.y += dy * f * a.m; b.x -= dx * f * b.m; b.y -= dy * f * b.m;
  }
  function reach(x, y) { var dx = x - anchor.x, L = N * PITCH * .998; return Math.min(-10, y - Math.sqrt(Math.max(0, L * L - dx * dx))); }
  function sim(dt) {
    var hold = null, i, k;
    if (drag) hold = { x: drag.x, y: drag.y };
    else if (seek) {
      seek.t = Math.min(1, seek.t + dt / seek.d); var e = seek.t < .5 ? 4 * Math.pow(seek.t, 3) : 1 - Math.pow(-2 * seek.t + 2, 3) / 2;
      hold = { x: seek.x0 + (seek.x - seek.x0) * e, y: seek.y0 + (seek.y - seek.y0) * e - Math.sin(e * Math.PI) * seek.arc };
    }
    var wantY = hold ? reach(hold.x, hold.y) : rest.y - N * PITCH; var pull = wantY - anchor.y; if (hold) { anchor.y = wantY; winch = 0; } else { winch = Math.min(1, winch + dt * 1.6); var stepY = pull * (1 - Math.exp(-4.5 * winch * dt)), cap = 1100 * dt; anchor.y += Math.max(-cap, Math.min(cap, stepY)); }
    P[0].x = anchor.x; P[0].y = anchor.y;
    var sub = 3, h = dt / sub, moved = 0;
    for (var s = 0; s < sub; s++) {
      for (i = 1; i < P.length; i++) { var p = P[i], vx = (p.x - p.ox) * AIR, vy = (p.y - p.oy) * AIR; p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + 3400 * h * h; }
      if (hold && !load) { var tip = P[N + 1]; tip.x += (hold.x - tip.x) * .05; tip.y += (hold.y + D - tip.y) * .05; }
      for (k = 0; k < 16; k++) {
        if (hold) { P[N].x = hold.x; P[N].y = hold.y; }
        for (i = 0; i < N; i++) lock(P[i], P[i + 1], PITCH);
        lock(P[N], P[N + 1], D); if (P.length > N + 2) { lock(P[N + 1], P[N + 2], HANG); lock(P[N + 2], P[N + 3], load.h * .6); }
      }
    }
    for (i = N; i < P.length; i++) moved = Math.max(moved, Math.abs(P[i].x - P[i].ox) + Math.abs(P[i].y - P[i].oy));
    still = moved < .02 && !hold && Math.abs(wantY - anchor.y) < .3 ? still + 1 : 0;
    if (seek && seek.t >= 1) { var b = seek.b; seek = null; latch(b); }
    if (drag) check();
  }

  function spr(im, x, y, w, h, a) { g.save(); g.translate(x, y); g.rotate(a); g.drawImage(im, -w / 2, -h / 2, w, h); g.restore(); }
  function draw() {
    g.clearRect(0, 0, W, H); var lh = U * .40 * 1.9, lw = lh * 160 / 280, i, pass;
    for (pass = 0; pass < 2; pass++) for (i = N - 1; i >= 0; i--) {
      if (((N - 1 - i) % 2) !== pass) continue; var a = P[i], b = P[i + 1]; if (b.y < -40) continue;
      spr(pass ? img['link-front'] : img['link-side'], (a.x + b.x) / 2, (a.y + b.y) / 2, lw, lh, Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2);
    }
    var e = P[N], w = P[N + 1], an = Math.atan2(w.y - e.y, w.x - e.x) - Math.PI / 2;
    if (load) {
      var t = P[N + 2], c = P[N + 3], pa = Math.atan2(c.y - t.y, c.x - t.x) - Math.PI / 2;
      g.save(); g.translate(t.x, t.y); g.rotate(pa); var x = -load.w / 2, y = -load.hole;
      g.fillStyle = '#ffe800'; g.beginPath(); g.roundRect(x, y, load.w, load.h, 6); g.moveTo(6.5, 0); g.arc(0, 0, 6.5, 0, Math.PI * 2, true); g.fill('evenodd');
      g.fillStyle = '#08090b'; g.font = load.font; if ('fontStretch' in g) g.fontStretch = 'extra-condensed'; g.textAlign = 'center'; g.textBaseline = 'middle';
      var tw = g.measureText(load.text).width, sx = Math.min(1, load.tw / tw); g.scale(sx, 1); g.fillText(load.text, 0, y + load.ty); g.restore();
    }
    // the hook sprite is 560 x 900 at 3.35 units tall; its eye sits at (279, 158)
    var k = U / (900 / 3.35); g.save(); g.translate(e.x, e.y); g.rotate(an); g.drawImage(img.hook, -279 * k, -158 * k, 560 * k, 900 * k); g.restore();
    if (load) spr(img['link-side'], (P[N + 1].x + P[N + 2].x) / 2, (P[N + 1].y + P[N + 2].y) / 2, lw, lh, Math.atan2(P[N + 2].y - P[N + 1].y, P[N + 2].x - P[N + 1].x) - Math.PI / 2);
    grab.style.transform = 'translate(' + e.x + 'px,' + e.y + 'px)';
  }
  function tick(t) {
    raf = 0; if (!seen) return; var dt = last ? Math.min(.032, (t - last) / 1000) : .016; last = t; sim(dt); draw();
    if (still < 30 || drag) raf = requestAnimationFrame(tick); else last = 0;
  }
  function wake() { still = 0; if (left) return; if (calm) { settle(); return; } if (!raf && seen) { last = 0; raf = requestAnimationFrame(tick); } }
  function settle() { anchor.y = rest.y - N * PITCH; build(); draw(); }

  function rect(b) { var r = b.getBoundingClientRect(), h = hero.getBoundingClientRect(); return { x: r.left - h.left, y: r.top - h.top, w: r.width, h: r.height }; }
  function latch(b) {
    if (load && load.b === b) return; if (load) load.b.classList.remove('taken');
    var r = rect(b), cs = getComputedStyle(b), rg = document.createRange(); rg.selectNodeContents(b); var hole = 17, body = small ? 72 : r.h;
    load = { b: b, text: b.textContent, w: small ? Math.min(r.w, 170) : r.w, h: body, hole: hole, ty: small ? 45 : 53, font: cs.fontWeight + ' ' + cs.fontSize + ' Saira', tw: rg.getBoundingClientRect().width };
    b.classList.add('taken'); b.classList.remove('hot'); addLoad(); cool = performance.now(); if (API.onhook) API.onhook(b.dataset.k); wake();
  }
  function drop() { if (load) load.b.classList.remove('taken'); load = null; seek = null; P.length = N + 2; if (API.onhook) API.onhook(''); wake(); }
  function fetchPlate(b) {
    if (left) { if (API.onhook) API.onhook(b.dataset.k); return; } if (load && load.b === b) { drop(); return; }
    if (load) { load.b.classList.remove('taken'); load = null; P.length = N + 2; }
    if (calm) { latch(b); return; }
    var r = rect(b), x = r.x + r.w / 2, y = r.y + 17 - D - HANG * .75, e = P[N];
    seek = { b: b, x: x, y: y, x0: e.x, y0: e.y, t: 0, d: .4 + Math.min(.3, Math.hypot(x - e.x, y - e.y) / 2600), arc: 0 }; wake();
  }
  // while dragging: a plate under the bowl of the hook is snagged
  function check() {
    var b = P[N + 1], now = performance.now(), hot = null;
    [].forEach.call(document.querySelectorAll('#plates button'), function (q) {
      var r = rect(q), inx = b.x > r.x - 6 && b.x < r.x + r.w + 6; q.classList.toggle('hot', inx && b.y > r.y - 110 && !(load && load.b === q));
      if (inx && b.y > r.y - 34 && b.y < r.y + r.h && !(load && load.b === q)) hot = q;
    });
    if (hot && now - cool > 450) latch(hot);
  }
  grab.addEventListener('pointerdown', function (e) { if (!e.isPrimary || left || calm) return; e.preventDefault(); seek = null; var r = hero.getBoundingClientRect(); drag = { id: e.pointerId, dx: P[N].x - (e.clientX - r.left), dy: P[N].y - (e.clientY - r.top), x: P[N].x, y: P[N].y }; grab.setPointerCapture(e.pointerId); grab.classList.add('on'); wake(); });
  grab.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var r = hero.getBoundingClientRect(); drag.x = Math.max(20, Math.min(W - 20, e.clientX - r.left + drag.dx)); drag.y = Math.max(-40, Math.min(floor(), e.clientY - r.top + drag.dy)); wake(); });
  function floor() { var q = document.querySelector('#plates button:last-child'); return rect(q).y + 14 - D; }
  function up(e) { if (!drag || e.pointerId !== drag.id) return; drag = null; grab.classList.remove('on'); [].forEach.call(document.querySelectorAll('#plates .hot'), function (q) { q.classList.remove('hot'); }); wake(); }
  grab.addEventListener('pointerup', up); grab.addEventListener('pointercancel', up);
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) wake(); }).observe(hero);
  new ResizeObserver(function () { if (left) return; var r = hero.getBoundingClientRect(); if (Math.abs(r.width - W) > 1 || Math.abs(r.height - H) > 1) { size(); wake(); } }).observe(hero);
})();
