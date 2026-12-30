(function () {
'use strict';
var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
var clamp = function (x, a, b) { return Math.min(b, Math.max(a, x)); }, mix = function (a, b, t) { return a + (b - a) * t; };

/* ---------- the room ---------- */
var pane = $('#stage'), outer = $('#pane'), cv = $('#room'), knobs = $('#knobs'), hint = $('#hint'), remote = $('#remote'), paint = $('#paint'), tabs = $$('#tabs [role=tab]');
var WIN = [[-.55, .33], [.47, 1.35], [1.49, 2.37]], Z0 = .52, Z1 = 2.36, P = .0795238, C = .0905, NAMES = ['Left', 'Middle', 'Right'];
var OPEN = .30, SHUT = 1.42;
var WALLS = [['White', [1, 1, 1]], ['Pale blue', [.50, .69, .90]], ['Sea green', [.42, .66, .58]], ['Sand', [.92, .70, .44]], ['Deep navy', [.10, .20, .38]]];
var HINTS = ['Tilt the louvers', 'Pull a shade down', 'Press the remote', 'Draw the drapes', 'Try a wall color'];
var S = {
  m: 0, from: 0, k: 1,
  th: [SHUT, SHUT, SHUT], thT: [.66, .60, .66],
  sd: [0, 0, 0], sdT: [.34, .62, .34],
  mo: [0, 0, 0], moT: [0, 0, 0], moWait: [0, 0, 0], sel: [1, 1, 1],
  dl: { x: -.52, v: 0, t: -.12, s: 0, sv: 0 }, dr: { x: 2.36, v: 0, t: 1.98, s: 0, sv: 0 },
  w0: WALLS[0][1], w1: WALLS[0][1], wp: 1, wi: 0
};
if (calm) { S.th = S.thT.slice(); S.sd = S.sdT.slice(); S.dl.x = S.dl.t; S.dr.x = S.dr.t; }
var room = null, raf = 0, last = 0, view = [0, 0, 1, 1], box = { w: 1, h: 1 }, shown = false, seen = true, slow = 0;

function light(m) { // how much skylight and sunlight this treatment lets in
  var i, a, tr = [0, 0, 0], op = [0, 0, 0], add = function (t, o) { for (var j = 0; j < 3; j++) { tr[j] += t[j] / 3; op[j] += o[j] / 3; } };
  if (m === 0) for (i = 0; i < 3; i++) { a = S.th[i]; var g = clamp(1 - (C * Math.abs(Math.sin(a) - Math.cos(a) * .53) + .009) / P, 0, 1) * .84 + .03, v = clamp(1 - (C * Math.abs(Math.sin(a)) + .009) / P, 0, 1), o = .46 + .52 * v; add([g, g, g], [o, o, o]); }
  else if (m === 1) for (i = 0; i < 3; i++) { a = S.sd[i]; add([mix(1, .36, a), mix(1, .33, a), mix(1, .28, a)], [mix(1, .76, a), mix(1, .73, a), mix(1, .66, a)]); }
  else if (m === 2) for (i = 0; i < 3; i++) { a = S.mo[i]; add([mix(.95, .10, a), mix(.95, .07, a), mix(.95, .04, a)], [mix(.96, .42, a), mix(.96, .36, a), mix(.96, .29, a)]); }
  else if (m === 3) for (i = 0; i < 3; i++) { var w = WIN[i], c = clamp((S.dl.x - w[0]) / .88, 0, 1) + clamp((w[1] - S.dr.x) / .88, 0, 1); a = clamp(c, 0, 1); add([mix(1, .13, a), mix(1, .16, a), mix(1, .23, a)], [mix(1, .46, a), mix(1, .52, a), mix(1, .64, a)]); }
  else add([3, 3, 3], [3, 3, 3]);
  return { tr: tr, op: op };
}
function paintRoom() {
  if (!room || !room.ready || room.lost) return;
  var a = light(S.from), b = light(S.m), k = S.k, l = function (x, y) { return [0, 1, 2].map(function (i) { return mix(x[i], y[i], k); }); };
  room.draw({ a: S.from, b: S.m, k: k, th: S.th, sd: S.sd, mo: S.mo, dr: [S.dl.x, S.dr.x, S.dl.s, -S.dr.s], w0: S.w0, w1: S.w1, wp: S.wp, open: l(a.op, b.op), tr: l(a.tr, b.tr) });
  if (!shown) { shown = true; cv.classList.add('on'); }
}
function ease(o, i, t, rate, dt) { var d = t - o[i]; if (Math.abs(d) < .0006) { o[i] = t; return false; } o[i] += d * (1 - Math.exp(-dt * rate)); return true; }
function cloth(c, dt) { // the leading edge follows the hand, the hem follows the edge
  var n = 4, h = dt / n, i, busy;
  for (i = 0; i < n; i++) { var a = (c.t - c.x) * 90 - c.v * 17; c.v += a * h; c.x += c.v * h; c.sv += (-c.s * 34 - c.sv * 4.2 - a * .16) * h; c.s = clamp(c.s + c.sv * h, -.34, .34); }
  busy = Math.abs(c.t - c.x) > .0008 || Math.abs(c.v) > .002 || Math.abs(c.s) > .0012 || Math.abs(c.sv) > .004;
  if (!busy) { c.x = c.t; c.v = c.s = c.sv = 0; } return busy;
}
function tick(now) {
  raf = 0; var gap = now - last, dt = clamp(gap / 1000, .001, .05), busy = false, i; last = now;
  if (gap > 42 && gap < 1500) { if (++slow > 5 && room && room.scale > .4) { slow = 0; room.scale *= .76; fit(); } } else if (slow) slow -= .25;
  if (S.k < 1) { S.k = calm ? 1 : Math.min(1, S.k + dt / 1.05); busy = true; }
  if (S.m === 0 || S.k < 1) for (i = 0; i < 3; i++) busy = ease(S.th, i, S.thT[i], calm ? 60 : (intro ? 2.3 : 13), dt) || busy;
  if (S.m === 1) for (i = 0; i < 3; i++) busy = ease(S.sd, i, S.sdT[i], calm ? 60 : (drag ? 16 : 4.2), dt) || busy;
  if (S.m === 2) { var moving = false; for (i = 0; i < 3; i++) if (S.mo[i] !== S.moT[i]) { moving = busy = true; if (S.moWait[i] > 0) { S.moWait[i] -= dt; continue; } var st = dt * (calm ? 9 : .30), d = S.moT[i] - S.mo[i]; S.mo[i] = Math.abs(d) <= st ? S.moT[i] : S.mo[i] + Math.sign(d) * st; } if (!moving) lit(''); }
  if (S.m === 3) { var x = cloth(S.dl, dt), y = cloth(S.dr, dt); busy = x || y || busy; }
  if (S.wp < 1) { S.wp = calm ? 1 : Math.min(1, S.wp + dt / 1.5); busy = true; }
  paintRoom(); place();
  if (busy && seen) wake(); else { last = 0; if (!busy) intro = false; }
}
var intro = true, drag = null;
function wake() { if (!raf) { if (!last) last = performance.now() - 16; raf = requestAnimationFrame(tick); } }

function fit() {
  var r = pane.getBoundingClientRect(); box = { w: r.width, h: r.height }; if (!r.width) return;
  var asp = r.width / r.height, s = Math.max(r.width / 2000, r.height / 1250), vw = r.width / s, vh = r.height / s, x0 = 2000 - vw, y0 = (1250 - vh) * .7;
  if (innerWidth <= 900) { vw = Math.min(1085, 1250 * asp); vh = vw / asp; if (asp > 1.05) { vh = Math.min(1250, vw / asp); vw = vh * asp; } x0 = Math.min(2000 - vw, 880); if (vh < 960) { vh = 960; vw = vh * asp; x0 = Math.min(880, 2000 - vw); } y0 = Math.min(1250 - vh, 170); }
  view = [x0 / 2000, y0 / 1250, vw / 2000, vh / 1250];
  var po = $('.poster'), z = r.width / vw; po.style.cssText = 'inset:auto;max-width:none;width:' + 2000 * z + 'px;height:' + 1250 * z + 'px;left:' + -x0 * z + 'px;top:' + -y0 * z + 'px';
  if (room) { var d = Math.min(devicePixelRatio || 1, 2), px = r.width * r.height * d * d; if (px > 2.4e6) d *= Math.sqrt(2.4e6 / px); room.size(r.width * d, r.height * d, view); paintRoom(); }
  var dk = $('#dock'); if (innerWidth > 900 && window.Room) { var e = at(-.66, 0, .395); dk.style.cssText = 'left:' + e[0] + 'px;top:' + (e[1] + 9) + 'px'; } else dk.style.cssText = '';
  place();
}
function at(x, y, z) { var p = Room.project(x, y, z); return [(p[0] - view[0]) / view[2] * box.w, (p[1] - view[1]) / view[3] * box.h]; }
var perM = function () { return at(0, .03, 1)[1] - at(0, .03, 2)[1]; };

/* handles: one per window, or one per drape */
var CH = '<svg viewBox="0 0 22 30" aria-hidden="true"><path d="M5 9.500 11 3.500 17 9.500M5 20.500 11 26.500 17 20.500"/></svg>', K = [];
function build() {
  knobs.innerHTML = ''; K = [];
  var n = S.m === 0 || S.m === 1 ? 3 : S.m === 3 ? 2 : 0;
  for (var i = 0; i < n; i++) (function (i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'knob' + (S.m === 3 ? ' h' : '') + ((n === 3 ? i === 1 : i === 0) ? ' lead' : ''); b.innerHTML = '<span>' + CH + '</span>';
    b.setAttribute('role', 'slider'); b.setAttribute('aria-orientation', S.m === 3 ? 'horizontal' : 'vertical'); b.setAttribute('aria-valuemin', 0); b.setAttribute('aria-valuemax', 100);
    b.setAttribute('aria-label', S.m === 0 ? NAMES[i] + ' shutter, how far open' : S.m === 1 ? NAMES[i] + ' shade, how far down' : (i ? 'Right' : 'Left') + ' drape, how far closed');
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); b.focus({ preventScroll: true }); grab(e, i, b); });
    b.addEventListener('keydown', function (e) { var s = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 3, PageDown: -3 }[e.key], v = get(i); if (e.key === 'Home') v = 0; else if (e.key === 'End') v = 1; else if (s) { if (S.m === 1 && /Up|Down/.test(e.key)) s = -s; if (S.m === 3 && i === 1 && /Left|Right/.test(e.key)) s = -s; v += s * .1; } else return; e.preventDefault(); put(i, v); });
    knobs.appendChild(b); K.push(b);
  })(i);
  place();
}
function get(i) { return S.m === 0 ? (SHUT - S.thT[i]) / (SHUT - OPEN) : S.m === 1 ? S.sdT[i] : i ? (2.36 - S.dr.t) / 1.45 : (S.dl.t + .52) / 1.45; }
function put(i, v) {
  v = clamp(v, 0, 1); intro = false; used();
  if (S.m === 0) S.thT[i] = SHUT - v * (SHUT - OPEN); else if (S.m === 1) S.sdT[i] = v; else if (i) S.dr.t = 2.36 - v * 1.45; else S.dl.t = -.52 + v * 1.45;
  if (S.m === 3 && S.dl.t > S.dr.t - .02) { if (i) S.dl.t = S.dr.t - .02; else S.dr.t = S.dl.t + .02; }
  wake();
}
function used() { knobs.classList.add('used'); }
function place() {
  for (var i = 0; i < K.length; i++) {
    var c = S.m < 3 ? (WIN[i][0] + WIN[i][1]) / 2 : 0, p, v;
    if (S.m === 0) { v = (SHUT - S.th[i]) / (SHUT - OPEN); p = at(c, .0, 1.18 + v * .62); }
    else if (S.m === 1) p = at(c, .0, Math.max(Z0 + .02, Z1 - S.sd[i] * (Z1 - Z0)) + .01);
    else p = at(i ? S.dr.x + S.dr.s * -.2 + .07 : S.dl.x + S.dl.s * .2 - .07, -.11, 1.30);
    K[i].style.transform = 'translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px)';
    K[i].setAttribute('aria-valuenow', Math.round(get(i) * 100));
  }
}
function grab(e, i, b) {
  if (e.button) return; var v0 = get(i), x0 = e.clientX, y0 = e.clientY, el = b || pane, m = S.m, span = m === 0 ? .62 : m === 1 ? 1.84 : 1.45, u = perM();
  drag = i + 1; if (b) b.classList.add('held'); try { el.setPointerCapture(e.pointerId); } catch (x) {}
  function mv(q) { if (S.m !== m) return; var d = m === 3 ? (q.clientX - x0) * (i ? -1 : 1) : (q.clientY - y0) * (m === 0 ? -1 : 1); put(i, v0 + d / (u * span)); }
  function up() { drag = null; if (b) b.classList.remove('held'); el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); wake(); }
  el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}
/* a mouse can take hold of the window itself */
function under(e) {
  var r = pane.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, a, b, i;
  if (S.m === 0 || S.m === 1) for (i = 0; i < 3; i++) { a = at(WIN[i][0], .03, Z1); b = at(WIN[i][1], .03, Z0); if (x > a[0] && x < b[0] && y > a[1] && y < b[1]) return i; }
  if (S.m === 3) { a = at(-.80, -.11, 2.54); b = at(S.dl.x, -.11, .05); if (x > a[0] && x < b[0] && y > a[1] && y < b[1]) return 0; a = at(S.dr.x, -.11, 2.54); b = at(2.75, -.11, .05); if (x > a[0] && x < b[0] && y > a[1] && y < b[1]) return 1; }
  return -1;
}
pane.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.target.closest('button')) return; var i = under(e); if (i >= 0) { e.preventDefault(); grab(e, i); } });
pane.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && !drag) pane.style.cursor = under(e) >= 0 ? 'grab' : ''; });

/* phones: the row of names fades at the edge until the last one shows */
var tl = $('#tabs'); tl.addEventListener('scroll', function () { tl.classList.toggle('end', tl.scrollLeft + tl.clientWidth > tl.scrollWidth - 30); }, { passive: true });
/* the remote */
function lit(k) { $$('.go', remote).forEach(function (b) { b.classList.toggle('lit', b.dataset.go === k); }); }
remote.addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return; intro = false;
  if (b.dataset.w) { var i = +b.dataset.w; S.sel[i] = S.sel[i] ? 0 : 1; b.setAttribute('aria-pressed', !!S.sel[i]); return; }
  var g = b.dataset.go, w = 0; for (i = 0; i < 3; i++) if (S.sel[i]) { if (g === 'stop') S.moT[i] = S.mo[i]; else { S.moT[i] = g === 'down' ? 1 : 0; S.moWait[i] = calm ? 0 : .38 * w++; } }
  lit(g === 'stop' ? '' : g); wake();
});
/* wall colours */
WALLS.forEach(function (w, i) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', w[0]); b.setAttribute('aria-pressed', i === 0); b.style.background = 'rgb(' + w[1].map(function (c) { return Math.round(Math.pow(c * .84, 1 / 2.2) * 255); }) + ')';
  b.addEventListener('click', function () { if (i === S.wi) return; roll(i); }); paint.appendChild(b); });
function roll(i) { S.w0 = S.wp > .5 ? S.w1 : S.w0; S.w1 = WALLS[i][1]; S.wi = i; S.wp = 0; $$('button', paint).forEach(function (q, j) { q.setAttribute('aria-pressed', i === j); }); wake(); }

/* choosing a treatment */
function choose(m, quiet) {
  if (m === S.m && !quiet) return; S.from = S.m; S.m = m; S.k = quiet ? 1 : 0; intro = false; S.th = S.thT.slice();
  if (m === 1) { S.sd = [.02, .02, .02]; if (calm) S.sd = S.sdT.slice(); }
  if (m === 2 && !calm) { S.mo = [0, 0, 0]; S.moT = [.72, .72, .72]; S.moWait = [1.0, 1.4, 1.8]; S.sel = [1, 1, 1]; $$('.nums button').forEach(function (b) { b.setAttribute('aria-pressed', true); }); lit('down'); }
  if (m === 2 && calm) S.mo = S.moT = [.72, .72, .72];
  tabs.forEach(function (t, i) { t.setAttribute('aria-selected', i === m); t.tabIndex = i === m ? 0 : -1; });
  var t = tabs[m], bx = t.parentNode; if (bx.scrollWidth > bx.clientWidth) bx.scrollTo({ left: t.offsetLeft - (bx.clientWidth - t.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  remote.hidden = m !== 2; paint.hidden = m !== 4; hint.textContent = HINTS[m]; outer.dataset.m = m; 
  if (m === 4 && S.wi === 0) setTimeout(function () { if (S.m === 4 && S.wi === 0) roll(1); }, calm ? 0 : 700);
  build(); wake();
}
window.pickTreatment = choose;
tabs.forEach(function (t, i) {
  t.addEventListener('click', function () { choose(i); });
  t.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); var n = (i + d + 5) % 5; choose(n); tabs[n].focus(); });
});

hint.textContent = HINTS[0];
if (window.Room) room = Room(cv, 'assets/');
if (room) {
  room.load.then(function () { fit(); wake(); }, function () { room = null; off(); });
  cv.addEventListener('roomlost', function () { cv.classList.remove('on'); off(); });
} else off();
function off() { knobs.hidden = true; $('#dock').hidden = true; hint.hidden = true; tabs.forEach(function (t) { t.disabled = true; }); } // the still picture stays
fit(); build();
new ResizeObserver(fit).observe(pane);
new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) wake(); }).observe(pane);

/* ---------- menus and links ---------- */
$$('.has').forEach(function (h) {
  var b = $('button', h), t; function set(o) { clearTimeout(t); h.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }
  h.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') set(true); });
  h.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') t = setTimeout(function () { set(false); }, 160); });
  b.addEventListener('click', function (e) { if (e.detail && matchMedia('(hover:hover)').matches) return set(true); set(!h.classList.contains('open')); });
  h.addEventListener('focusout', function (e) { if (!h.contains(e.relatedTarget)) set(false); });
  h.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); b.focus(); } });
});
document.addEventListener('click', function (e) { var a = e.target.closest('[data-stay]'); if (a) e.preventDefault(); });

/* phone menu */
var bg = $('.burger'), dw = $('#drawer');
function menu(o) { dw.style.setProperty('--dt', $('.head').getBoundingClientRect().bottom + 'px'); bg.setAttribute('aria-expanded', o); dw.hidden = !o; document.documentElement.classList.toggle('lock', o); }
bg.addEventListener('click', function () { menu(dw.hidden); });
dw.addEventListener('click', function (e) { if (e.target.closest('a[href="#contact"]')) menu(false); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dw.hidden) { menu(false); bg.focus(); } });
matchMedia('(min-width:901px)').addEventListener('change', function () { menu(false); });

/* five photographs that open like a folding shutter */
var pans = $$('.pan');
function open(p, first) { if (!first) p.parentNode.classList.add('live'); pans.forEach(function (x) { var o = x === p; x.classList.toggle('open', o); $('button', x).setAttribute('aria-expanded', o); $('a', x).tabIndex = o ? 0 : -1; }); }
pans.forEach(function (p) { p.addEventListener('click', function () { open(p); }); p.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') open(p); }); });
open(pans[0], true);

/* the towns, on the real shoreline */
var pins = $$('.pin'), tb = $$('#towns button');
function town(i) { pins.forEach(function (p) { p.classList.toggle('on', p.dataset.t === String(i)); }); tb.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.t === String(i)); }); }
tb.forEach(function (b) { b.addEventListener('click', function () { town(b.dataset.t); }); b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') town(b.dataset.t); }); });
pins.forEach(function (p) { p.addEventListener('pointerenter', function () { town(p.dataset.t); }); });
town(6);

$('#form').addEventListener('submit', function (e) { e.preventDefault(); $('#msg').textContent = 'This is a design preview. Please contact Window, Wall & Interior Décor at 252-838-0201.'; });
})();
