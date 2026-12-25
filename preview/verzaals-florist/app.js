(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
// links marked .x have no address on purpose: this is a preview of the homepage only

// menus
const dds = $$('.dd > button'), nav = $('#nav'), burger = $('.burger');
const set = (b, on) => { b.setAttribute('aria-expanded', on); $('#' + b.getAttribute('aria-controls')).hidden = !on; };
const shut = not => dds.forEach(b => b !== not && set(b, false));
const phone = on => { nav.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); burger.textContent = on ? 'Close' : 'Menu'; if (!on) shut(); };
dds.forEach(b => b.onclick = () => { shut(b); set(b, b.getAttribute('aria-expanded') !== 'true'); });
burger.onclick = () => phone(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!e.target.closest('.dd')) shut(); if (!e.target.closest('.top') || e.target.closest('nav a[href]')) phone(false); });
addEventListener('keydown', e => { if (e.key !== 'Escape') return; const o = dds.find(b => b.getAttribute('aria-expanded') === 'true'); if (o) { shut(); o.focus(); } else if (nav.classList.contains('open')) { phone(false); burger.focus(); } });
$('.search').onsubmit = e => e.preventDefault();

// the drive-thru: each occasion sends in a truck with that kind of flowers in the bed
const LOADS = {
  all: [68, 49, 22, 114, 23, 28, 43], birthday: [47, 49, 35, 51, 44, 46, 43], anniversary: [59, 58, 33, 35, 32, 40, 60],
  getwell: [81, 90, 86, 82, 80, 85, 78], congrats: [61, 67, 66, 65, 68, 70, 43], weddings: [35, 90, 94, 58, 113, 28, 60]
};
// left %, height (cqw), bottom (cqw), lean, order: four at the back, three in front
const SLOTS = [[56, 47, 12.5, -7, 1], [66, 54, 13, -3, 2], [76, 51, 13, 2, 2], [85, 43, 13, 4, 1], [59, 33, 13, -4, 4], [71, 36, 12, 1, 5], [84, 32, 13, 3, 4]];
const TAIL = 96; // nothing may reach past the tailgate, lean included
const truck = $('#truck'), load = $('#load'), wheels = $$('.wheel'), cap = $('#cap');
function fill(k) {
  load.replaceChildren(...LOADS[k].map((id, i) => {
    const [x, h, b, r, z] = SLOTS[i], [name, ratio] = FLOWERS[id]; let H = h, W = h * ratio; const M = i > 3 ? 27 : i === 3 ? 28 : 34; if (W > M) { H *= M / W; W = M; }
    const t = Math.abs(r) * Math.PI / 180, reach = W / 2 * Math.cos(t) + (r > 0 ? H * Math.sin(t) : 0), cx = Math.min(x, TAIL - reach);
    const e = document.createElement('button'), im = new Image(); e.type = 'button'; e.setAttribute('aria-label', name);
    im.src = `assets/f${String(id).padStart(3, '0')}.webp`; im.alt = ''; im.draggable = false; e.append(im);
    e.style.cssText = `left:${cx - W / 2}%;bottom:${b}cqw;width:${W}cqw;height:${H}cqw;z-index:${z};--rot:${r}deg;transform:rotate(${r}deg)`;
    e.onclick = () => { cap.textContent = `That’s ${name}.`; hop(e, r); }; e.onpointerenter = q => { if (q.pointerType === 'mouse' && !busy) cap.textContent = `That’s ${name}.`; };
    return e;
  }));
}
const hop = (e, r) => still.matches || e.animate([{transform:`rotate(${r}deg)`}, {transform:`rotate(${-r}deg) translateY(-9%) scale(1.05)`}, {transform:`rotate(${r}deg)`}], {duration:460, easing:'cubic-bezier(.32,.72,0,1)'});
const sway = () => [...load.children].forEach((e, i) => { const r = SLOTS[i][3]; e.animate([{transform:`rotate(${r - 9}deg)`}, {transform:`rotate(${r + 5}deg)`, offset:.45}, {transform:`rotate(${r - 2}deg)`, offset:.75}, {transform:`rotate(${r}deg)`}], {duration:900 + i * 40, easing:'cubic-bezier(.23,1,.32,1)'}); });
let busy = 0;
async function go(k, first) {
  const me = ++busy, off = truck.offsetWidth + innerWidth;
  await Promise.all(LOADS[k].map(id => { const i = new Image(); i.src = `assets/f${String(id).padStart(3, '0')}.webp`; return i.decode().catch(() => {}); }));
  if (still.matches) { fill(k); busy = 0; return; }
  if (!first) {
    wheels.forEach(w => w.animate([{transform:'none'}, {transform:'rotate(-900deg)'}], {duration:620, easing:'cubic-bezier(.6,0,.85,.4)'}));
    await truck.animate([{transform:'none'}, {transform:'translateX(8px) rotate(.6deg)', offset:.16}, {transform:`translateX(${-off}px)`}], {duration:620, easing:'cubic-bezier(.6,0,.85,.4)', fill:'forwards'}).finished.catch(() => {});
    if (me !== busy) return;
  }
  truck.getAnimations().forEach(a => a.cancel()); fill(k);
  wheels.forEach(w => w.animate([{transform:'rotate(1080deg)'}, {transform:'none'}], {duration:1100, easing:'cubic-bezier(.16,1,.3,1)'}));
  setTimeout(sway, 420);
  await truck.animate([{transform:`translateX(${innerWidth}px)`}, {transform:'translateX(-10px) rotate(-.5deg)', offset:.72}, {transform:'none'}], {duration:1100, easing:'cubic-bezier(.16,1,.3,1)'}).finished.catch(() => {});
  if (me === busy) { busy = 0; if (!first) cap.textContent = 'Tap a flower to see its name.'; }
}
$$('.chip').forEach(b => b.onclick = () => {
  if (b.getAttribute('aria-pressed') === 'true') return sway();
  $$('.chip').forEach(c => c.setAttribute('aria-pressed', c === b)); cap.textContent = `${b.textContent}, coming right up.`; go(b.dataset.k);
});
fill('all'); go('all', true);

// the Christmas greeting has a date on it
if (new Date() >= new Date(2026, 11, 26)) { $('#xh').textContent = 'Order bouquets, gifts, decor and more'; $('#xp').textContent = 'Christmas and winter arrangements from the shop.'; }

// delivery map: the van drives the road to the town you choose
const van = $('#van'), trip = $('#trip'), W = MAP.pos.Wilmington, map = $('#map'); let raf, at = W;
const put = (x, y, flip) => { van.style.left = x / 6.4 + '%'; van.style.top = y / 8 + '%'; van.firstChild.style.transform = flip ? 'scaleX(-1)' : ''; };
put(...W);
$$('.town').forEach(b => b.onclick = () => {
  $$('.town').forEach(t => t.setAttribute('aria-pressed', t === b)); const n = b.dataset.t; $('#town').textContent = n; cancelAnimationFrame(raf);
  trip.setAttribute('d', `M${W} ` + (MAP.route[n] || []).map(t => 'L' + MAP.pos[t]).join(' '));
  const L = trip.getTotalLength(); if (!L) return put(...W);
  trip.style.strokeDasharray = L; const end = trip.getPointAtLength(L), flip = end.x > W[0];
  if (still.matches) { trip.style.strokeDashoffset = 0; return put(end.x, end.y, flip); }
  const t0 = performance.now(), D = 700 + L * 1.6;
  const f = t => { const p = Math.min(1, (t - t0) / D), e = p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2, q = trip.getPointAtLength(L * e); trip.style.strokeDashoffset = L * (1 - e); put(q.x, q.y, flip); if (p < 1) raf = requestAnimationFrame(f); };
  raf = requestAnimationFrame(f);
});

// preview form: nothing is sent or stored
$('#form').onsubmit = e => { e.preventDefault(); $('#note').hidden = false; };
})();
