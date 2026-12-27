(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, out = t => 1 - Math.pow(1 - t, 3);

// Links to pages that are not part of this preview stay put.
document.addEventListener('click', e => { if (e.target.closest('[data-x]')) e.preventDefault(); });
const menu = $('.menu'), nav = $('#nav');
const setNav = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.firstChild.textContent = o ? 'Close' : 'Menu'; };
menu.onclick = () => setNav(!nav.classList.contains('open'));
nav.addEventListener('click', () => setNav(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); menu.focus(); } });

/* ---------- The front door ---------- */
const stage = $('#stage'), ext = $('#ext'), leaf = $('#leaf'), ring = $('#ring'), phone = $('#phone'), cv = $('#gym'), cx = cv.getContext('2d');
const outside = $('.outside'), inside = $('.inside');
const lit = new Image(); let ready = false;
lit.onload = () => { ready = true; night(); paint(); };
lit.src = 'assets/gym.webp';
const LAMPS = 7, on = new Float32Array(LAMPS);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let dark, rings = [], tmp, mask;
// The gym photo with its lights off: the same photo, only darker. Nothing in the room is changed.
function night() {
  const w = 998, h = 750;
  dark = mk(w, h); const d = dark.getContext('2d');
  d.drawImage(lit, 0, 0, w, h);
  d.globalCompositeOperation = 'multiply'; d.fillStyle = '#20262d'; d.fillRect(0, 0, w, h);
  // Each lamp lights one stretch of the arch, from the back wall toward the door.
  const S = [0, 1.05, 1.35, 1.75, 2.3, 3.1, 4.3, 12], mw = 100, mh = 75, k = mw / 998;
  const arch = (g, s) => { const vx = 489 * k, vy = 372 * k, hw = 172 * s * k, top = vy - 152 * s * k, bot = vy + 66 * s * k; g.beginPath(); g.moveTo(vx - hw, bot); g.lineTo(vx - hw, vy); g.bezierCurveTo(vx - hw, top + (vy - top) * .2, vx - hw * .5, top, vx, top); g.bezierCurveTo(vx + hw * .5, top, vx + hw, top + (vy - top) * .2, vx + hw, vy); g.lineTo(vx + hw, bot); g.closePath(); };
  rings = S.slice(1).map((s, i) => { const c = mk(mw, mh), g = c.getContext('2d'); g.fillStyle = '#fff'; arch(g, s); g.fill(); if (S[i]) { g.globalCompositeOperation = 'destination-out'; arch(g, S[i]); g.fill(); } return c; });
  mask = mk(mw, mh);
}
function fit() {
  const r = stage.getBoundingClientRect(), q = Math.min(devicePixelRatio || 1, 2, 1996 / r.width);
  const w = Math.round(r.width * q), h = Math.round(r.height * q);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; tmp = mk(w, h); }
}
function paint(zoom = 1) {
  if (!ready) return; fit();
  const W = cv.width, H = cv.height, s = Math.max(W / 998, H / 750) * zoom, w = 998 * s, h = 750 * s;
  const x = clamp(W / 2 - 489 * s, W - w, 0), y = clamp(H * .47 - 372 * s, H - h, 0);
  const all = on.every(v => v === 1), none = on.every(v => v === 0);
  cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1;
  if (all) { cx.drawImage(lit, x, y, w, h); return; }
  cx.drawImage(dark, x, y, w, h); if (none) return;
  const m = mask.getContext('2d'); m.clearRect(0, 0, 100, 75); m.globalCompositeOperation = 'lighter';
  rings.forEach((r, i) => { m.globalAlpha = on[i]; m.drawImage(r, 0, 0); }); m.globalAlpha = 1;
  const t = tmp.getContext('2d'); t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, W, H); t.drawImage(mask, x, y, w, h);
  t.globalCompositeOperation = 'source-in'; t.drawImage(lit, x, y, w, h); cx.drawImage(tmp, 0, 0);
}

// The phone: home spot, drag, snap to the scanner.
let px = 0, py = 0, home = [0, 0], busy = false, isIn = false, drag = null, raf = 0;
const spot = () => { const a = stage.getBoundingClientRect(), b = ring.getBoundingClientRect(); return [b.left + b.width / 2 - a.left, b.top + b.height / 2 - a.top]; };
const put = (x, y, r = 0) => { px = x; py = y; phone.style.transform = `translate(${x}px,${y}px) translate(-50%,-22%) rotate(${r}deg)`; };
function rest() { const [x, y] = spot(), n = innerWidth <= 900; home = n ? [x + 128, y - 6] : [x + Math.max(150, stage.clientWidth * .122), y + 6]; if (!drag && !busy) put(home[0], home[1], 9); }
const tween = (ms, f) => new Promise(ok => { if (calm) { f(1); return ok(); } const t0 = performance.now(); const go = t => { const p = clamp((t - t0) / ms); f(p); p < 1 ? raf = requestAnimationFrame(go) : ok(); }; raf = requestAnimationFrame(go); });
const lerp = (a, b, t) => a + (b - a) * t;
const swap = i => { isIn = i; outside.hidden = i; inside.hidden = !i; outside.inert = i; inside.inert = !i; };
inside.inert = true;
function cam(t) { // t: 0 outside, 1 through the door
  const e = ease(t), w = stage.clientWidth, h = stage.clientHeight, z = Math.exp(Math.log(8.5) * e);
  const ox = ext.offsetLeft + ext.offsetWidth * .2405, oy = ext.offsetTop + ext.offsetHeight * .667;
  const m = out(clamp(t * 1.25)), W = ext.offsetWidth * z, H = ext.offsetHeight * z;
  // Move the door to the middle, but never far enough to show past the edge of the photo.
  const X = clamp(lerp(ox, w / 2, m), w - W * .7595, W * .2405), Y = clamp(lerp(oy, h / 2, m), h - H * .333, H * .667);
  ext.style.transform = t ? `translate(${X - ox}px,${Y - oy}px) scale(${z})` : '';
  ext.style.opacity = 1 - clamp((t - .72) / .24);
}
const door = t => leaf.style.transform = t ? `rotateY(${-104 * t}deg)` : '';
async function enter() {
  if (busy || isIn) return; busy = true; $('#scan').disabled = true;
  const [sx, sy] = spot(), a = px, b = py;
  await tween(Math.hypot(sx - a, sy - b) > 30 ? 620 : 160, t => { const e = ease(t); put(lerp(a, sx, e), lerp(b, sy, e) - Math.sin(e * Math.PI) * 18, 9 * (1 - e)); });
  ring.classList.add('ok'); if (navigator.vibrate) try { navigator.vibrate(30); } catch (_) {}
  await tween(320, () => {});
  on.fill(0); cv.style.visibility = 'visible'; paint(.8);
  tween(420, t => phone.style.opacity = 1 - t);
  ring.style.opacity = 0;
  await tween(720, t => door(ease(t)));
  await tween(1250, t => { cam(t); });
  ext.style.visibility = 'hidden'; phone.style.visibility = 'hidden';
  swap(true); $('#in').focus({preventScroll: true});
  // Lamps catch one after another, back wall first, each with a short flicker.
  await tween(1900, t => { for (let i = 0; i < LAMPS; i++) { const p = (t * 1.12 - i * .125) / .2; on[i] = p <= 0 ? 0 : p >= 1 ? 1 : p < .18 ? .75 : p < .38 ? .12 : p < .5 ? .9 : p < .62 ? .45 : .62 + .38 * (p - .62) / .38; } if (t === 1) on.fill(1); paint(lerp(1.06, 1, out(t))); });
  busy = false;
}
async function leave() {
  if (busy || !isIn) return; busy = true;
  await tween(380, t => { on.fill(1 - t); paint(); });
  ext.style.visibility = phone.style.visibility = ''; swap(false);
  await tween(1000, t => cam(1 - t));
  phone.style.opacity = ''; put(home[0], home[1], 9);
  await tween(560, t => door(1 - ease(t)));
  ring.classList.remove('ok'); ring.style.opacity = ''; cv.style.visibility = ''; $('#scan').disabled = false; $('#scan').focus({preventScroll: true}); busy = false;
}
$('#scan').onclick = enter; $('#out').onclick = leave;
phone.addEventListener('pointerdown', e => { if (busy || isIn) return; drag = [e.clientX - px, e.clientY - py, e.clientX, e.clientY]; phone.setPointerCapture(e.pointerId); e.preventDefault(); });
phone.addEventListener('pointermove', e => {
  if (!drag) return;
  const w = stage.clientWidth, h = stage.clientHeight; put(clamp(e.clientX - drag[0], 20, w - 20), clamp(e.clientY - drag[1], 30, h - 60), 4);
  const [x, y] = spot(); if (Math.hypot(px - x, py - y) < 44) { drag = null; enter(); }
});
const drop = e => { if (!drag) return; const tap = Math.hypot(e.clientX - drag[2], e.clientY - drag[3]) < 6; drag = null; if (tap) return enter(); const a = px, b = py; busy = true; tween(420, t => put(lerp(a, home[0], out(t)), lerp(b, home[1], out(t)), lerp(4, 9, t))).then(() => busy = false); };
phone.addEventListener('pointerup', drop); phone.addEventListener('pointercancel', drop);
let lw = 0; new ResizeObserver(() => { rest(); if (isIn || stage.clientWidth !== lw) { lw = stage.clientWidth; paint(); } }).observe(stage);
rest();

/* ---------- Photos ---------- */
const P = [
  ['gym', 1996, 1500, 'The gym floor and turf lane under the steel arch'],
  ['sled', 1600, 1202, 'Weight sled on the turf'],
  ['floor', 1400, 1052, 'Benches, bikes and open floor'],
  ['rack', 1280, 608, 'Dumbbells, kettlebells and medicine balls on the wall'],
  ['rowers', 1400, 663, 'Rowers, with the hills painted on the wall behind'],
  ['cardio', 1400, 663, 'The cardio room and its mural'],
  ['outside', 1300, 975, 'The Members and Guests doors'],
  ['team', 672, 627, 'On the gym floor in Fort sweatshirts'],
  ['flag', 900, 874, 'A wooden flag on the fence']];
const rail = $('#rail');
P.forEach(([n, w, h, t], i) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.v = i; b.setAttribute('aria-label', 'Open photo: ' + t); b.innerHTML = `<img src="assets/${n === 'gym' ? 'gym-m' : n}.webp" width="${w}" height="${h}" loading="lazy" alt="" style="aspect-ratio:${w}/${h}">`; rail.append(b); });
const view = $('#view'), vi = $('#vimg'), vc = $('#vcap'); let at = 0;
const show = i => { at = (i + P.length) % P.length; const [n, w, h, t] = P[at]; vi.src = `assets/${n}.webp`; vi.width = w; vi.height = h; vi.alt = t; vc.textContent = t; };
document.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { show(+b.dataset.v); view.showModal(); } });
$('.vp').onclick = () => show(at - 1); $('.vn').onclick = () => show(at + 1); $('.vx').onclick = () => view.close();
view.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
let sx0 = null; const box = $('.vbox');
box.addEventListener('pointerdown', e => sx0 = e.clientX); box.addEventListener('pointerup', e => { if (sx0 !== null && Math.abs(e.clientX - sx0) > 45) show(at + (e.clientX < sx0 ? 1 : -1)); sx0 = null; });

/* ---------- Can't to can ---------- */
const tee = $('#tee'), push = $('#push'), say = $('#say');
let lean = 0, aim = 0, vel = 0, fell = false, tr = 0, td = null;
const pose = (r, x = 0, y = 0, o = 1) => { tee.style.transform = `translate(${x}px,${y}px) rotate(${r}deg)`; tee.style.opacity = o; };
function sway() { vel += (aim - lean) * .09; vel *= .8; lean += vel; pose(lean); if (lean > 21) return topple(); if (Math.abs(vel) > .01 || Math.abs(aim - lean) > .02) tr = requestAnimationFrame(sway); else tr = 0; }
const kick = () => { if (!tr) tr = requestAnimationFrame(sway); };
function done() { fell = true; tr = 0; say.textContent = 'Can'; tee.disabled = true; push.textContent = 'Put it back'; }
function topple() {
  tr = 0; if (calm) { pose(0, 0, 0, 0); return done(); }
  let r = lean, w = 1.2, x = 0, y = 0, vy = 0, b = 0; const ground = tee.offsetHeight * .02; done(); tee.style.visibility = 'visible';
  const go = () => { if (r < 90) { w += .55; r += w; if (r >= 90) { r = 90; if (b++ < 2) { w = -w * .28; r = 89; } } x += 1.2; }
    pose(r, x, y); if (r < 89.9 && b < 3) return requestAnimationFrame(go);
    tween(500, t => pose(90, x + t * 24, ground, 1 - t)).then(() => tee.style.visibility = ''); };
  requestAnimationFrame(go);
}
function shove(n = 8.5) { if (fell) return; aim += n; kick(); clearTimeout(shove.t); shove.t = setTimeout(() => { if (!fell) { aim = 0; kick(); } }, 1100); }
function back() { fell = false; aim = lean = vel = 0; tee.disabled = false; say.textContent = 'Can’t'; push.textContent = 'Push harder'; tween(400, t => pose(0, 0, -20 * (1 - out(t)), t)); }
push.onclick = () => fell ? back() : calm ? topple() : shove();
tee.addEventListener('click', e => { if (e.detail === 0) calm ? topple() : shove(); });
tee.addEventListener('pointerdown', e => { if (fell) return; td = [e.clientX, 0]; tee.setPointerCapture(e.pointerId); });
tee.addEventListener('pointermove', e => { if (!td || fell) return; const d = e.clientX - td[0]; td[1] = Math.max(td[1], Math.abs(d)); aim = clamp(d * .28, -4, 26); kick(); });
const letgo = () => { if (!td) return; const m = td[1]; td = null; if (fell) return; if (m < 6) return calm ? topple() : shove(); aim = 0; kick(); };
tee.addEventListener('pointerup', letgo); tee.addEventListener('pointercancel', letgo);

$('#form').addEventListener('submit', e => { e.preventDefault(); $('.sent').textContent = 'This is a design preview. Please contact The Fort Strength and Fitness at (252) 305-9899.'; });
window.__fort = { state: () => ({ isIn, busy, on: [...on], ready }) };
})();
