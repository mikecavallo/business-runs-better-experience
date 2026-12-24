(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* key: [width, height, size on the line (tallest = 100), name, alt text] */
const P = {
  229: [255, 238, 23, 'Storage stool', 'Small wooden storage stool with a lidded seat and a toy dog in it'],
  243: [583, 400, 37, 'Farmhouse table', 'Farmhouse table with tapered legs'],
  242: [564, 580, 54, 'Two-door cabinet', 'Two-door pine cabinet with a basket of apples beside it'],
  235: [439, 700, 80, 'Dressing table', 'Dressing table with a tall framed mirror'],
  256: [548, 688, 100, 'Hutch with plate shelves', 'Tall hutch with plate shelves, drawers and three doors'],
  '095': [1060, 558, 47, 'Bathroom vanity', 'Long cherry-red bathroom vanity with a white top'],
  '069': [461, 560, 56, 'Drawer base on turned feet', 'Three-drawer oak base cabinet on turned feet'],
  '028': [735, 560, 55, 'Island with a spice drawer', 'White kitchen island with a drawer full of spice jars pulled open'],
  '073': [823, 580, 56, 'Distressed kitchen island', 'Black distressed kitchen island with a sink'],
  257: [572, 422, 42, 'Scalloped plate rack', 'Wide three-shelf rack with scalloped edges'],
  252: [527, 620, 58, 'Sideboard with a tall back', 'Dark-stained sideboard with two drawers and two doors'],
  261: [299, 640, 92, 'Shelves over a cabinet', 'Tall open shelves over a two-door cabinet'],
  162: [489, 800, 94, 'Glass-front china cabinet', 'White china cabinet with glass doors, full of plates'],
  111: [441, 800, 100, 'Unpainted arched bookcase', 'Tall arched bookcase in bare wood'],
  155: [742, 560, 42, 'Breakfast booth', 'Solid wood breakfast booth with a built-in table'],
  153: [432, 560, 50, 'Lectern with an inlaid cross', 'Wooden lectern with a cross on the front'],
  268: [468, 600, 50, 'Movie headstone, 1996', 'Rounded headstone made of wood'],
  267: [398, 720, 74, 'Movie chair, 1996', 'High-backed wooden armchair, partly built'],
  266: [408, 860, 88, 'Movie headstone, 1996', 'Gothic arched headstone made of wood, with a cross'],
  188: [919, 860, 100, 'Garden bench with an arbor', 'Garden bench under a slatted arbor']
};
const SETS = {
  furniture: ['229', '243', '242', '235', '256'],
  cabinets: ['095', '069', '028', '073'],
  shelves: ['257', '252', '261', '162', '111'],
  oddities: ['155', '153', '268', '267', '266', '188']
};
const NOTE = { oddities: 'Three are props from a 1996 movie, The Grave.' };
const HINT = 'Pull the chalk line and let go.';

/* ---------- a chalk line, simulated as a string, with furniture standing on it ---------- */
class ChalkLine {
  constructor(el, opt) {
    this.el = el; this.opt = opt; this.box = $('.pieces', el); this.cv = $('canvas', el); this.g = this.cv.getContext('2d');
    this.grip = $('.grip', el); this.knob = $('i', this.grip);
    this.N = 97; this.y = new Float32Array(this.N); this.v = new Float32Array(this.N);
    this.items = []; this.dust = []; this.off = 0; this.offV = 0; this.awake = false; this.pull = null; this.seen = true;
    this.grain = Array.from({ length: 900 }, () => [Math.random(), (Math.random() + Math.random() - 1), Math.random()]);
    el.classList.add('live');
    this.measure(); this.bind();
  }
  measure() {
    const r = this.el.getBoundingClientRect(), s = getComputedStyle(this.el);
    this.W = r.width; this.H = r.height; this.floor = parseFloat(s.getPropertyValue('--floor')); this.Y = this.H - this.floor;
    this.pad = Math.max(parseFloat(getComputedStyle($('.wrap')).paddingLeft), (this.W - 1520) / 2 + parseFloat(getComputedStyle($('.wrap')).paddingLeft));
    this.dpr = Math.min(devicePixelRatio || 1, 2); this.cv.width = this.W * this.dpr; this.cv.height = this.H * this.dpr;
    this.c = 6 * this.W; this.max = this.W <= 820 ? 58 : 74; this.knobX = this.opt.knob ? this.opt.knob(this) : this.W / 2;
    this.layout(this.items.filter(i => !i.gone)); this.draw();
  }
  /* size and place a set so it fits the width and never covers the words */
  layout(list) {
    if (!list.length) return;
    const W = this.W, small = W <= 820, gap = small ? 18 : clamp(W * .008, 6, 20);
    const wide = list.reduce((s, i) => s + i.p[2] * i.p[0] / i.p[1], 0), tall = Math.max(...list.map(i => i.p[2]));
    let u;
    if (this.opt.unit) u = this.opt.unit(this);
    else {
      const text = $('.pitch').getBoundingClientRect(), top = this.el.getBoundingClientRect().top, below = this.Y - (text.bottom - top) - 14;
      if (small) u = Math.min(below / tall, below / 62, W * .94 / Math.max(...list.map(i => i.p[2] * i.p[0] / i.p[1])));
      else {
        u = Math.min((W - 2 * this.pad - gap * (list.length - 1)) / wide, (this.Y - 96) / 100);
        const right = Math.max(...$$('.pitch > *').map(e => e.getBoundingClientRect().right)) + 20;
        const clear = (x, sp) => list.every(i => { const w = i.p[2] * u * i.p[0] / i.p[1], ok = x >= right || i.p[2] * u <= below; x += w + sp; return ok; });
        for (let k = 0; k < 80; k++) {
          const left = W - 2 * this.pad - wide * u, n = list.length - 1;
          if (clear(this.pad, left / n)) { this.tight = false; break; }
          if (clear(this.pad + left - gap * n, gap)) { this.tight = true; break; }
          u *= .985;
        }
      }
    }
    const total = wide * u, room = W - 2 * this.pad;
    const sp = this.opt.unit ? gap * 2 : this.tight && !small ? gap : total + gap * (list.length - 1) <= room ? (room - total) / Math.max(1, list.length - 1) : gap;
    let x = this.opt.unit || (this.tight && !small) ? W - this.pad - total - sp * (list.length - 1) : this.pad;
    for (const i of list) {
      i.h = i.p[2] * u; i.w = i.h * i.p[0] / i.p[1]; i.x = x + i.w / 2; x += i.w + sp;
      i.el.style.width = i.w + 'px'; i.el.style.height = i.h + 'px';
    }
    this.min = Math.min(0, W - this.pad - (x - sp)); this.off = clamp(this.off, this.min, 0);
    this.place();
  }
  make(k, up) {
    const p = P[k]; let el = this.box.querySelector(`[data-k="${k}"]:not([data-used])`);
    if (!el) { el = document.createElement('button'); el.type = 'button'; el.className = 'piece'; el.dataset.k = k; el.innerHTML = `<img src="assets/p${k}.webp" width="${p[0]}" height="${p[1]}" alt="${p[4]}" draggable="false">`; this.box.append(el); }
    el.dataset.used = 1; el.type = 'button'; el.removeAttribute('style'); $('img', el).draggable = false;
    return { k, p, el, h: 0, w: 0, x: 0, a: up, va: 0, r: 0, vr: 0, rest: !up, hold: 0 };
  }
  show(keys, drop) {
    this.unpick();
    const old = this.items.filter(i => !i.gone); this.off = 0; this.offV = 0;
    if (this.opt.pick && this.W <= 820) keys = [...keys].reverse();
    const fresh = keys.map((k, n) => { const i = this.make(k, 0); if (drop) { i.a = this.Y + 60; i.hold = (old.length ? .12 : .1) + n * .075; i.rest = false; i.r = (n % 2 ? 1 : -1) * .05; } return i; });
    if (drop && old.length) { old.forEach((i, n) => { i.gone = true; i.hold = 0; i.va = Math.sqrt(6600 * Math.max(60, this.Y + 260 - i.a)) + n * 90; i.vr = (Math.random() - .5) * 2.4; i.rest = false; i.el.tabIndex = -1; }); }
    else { old.forEach(i => i.el.remove()); this.items = []; }
    this.items.push(...fresh); this.layout(fresh); if (drop) this.wake(); else this.draw();
  }
  at(x) { const f = clamp(x / this.W, 0, 1) * (this.N - 1), i = Math.min(this.N - 2, f | 0), t = f - i; return this.y[i] * (1 - t) + this.y[i + 1] * t; }
  vat(x) { return this.v[Math.round(clamp(x / this.W, 0, 1) * (this.N - 1))]; }
  kick(x, power) { const c = x / this.W * (this.N - 1); for (let i = 1; i < this.N - 1; i++) this.v[i] += power * Math.exp(-((i - c) ** 2) / 60); this.wake(); }
  snap(x, depth) { const N = this.N - 1, m = clamp(x / this.W, .03, .97) * N; for (let i = 0; i <= N; i++) { this.y[i] = -depth * (i < m ? i / m : (N - i) / (N - m)); this.v[i] = 0; } this.wake(); }
  wake() { if (!this.awake && !calm.matches) { this.awake = true; this.t = performance.now(); requestAnimationFrame(t => this.frame(t)); } }
  frame(now) {
    const dt = Math.min(.032, (now - this.t) / 1000); this.t = now;
    const dx = this.W / (this.N - 1), n = Math.max(6, Math.ceil(dt * this.c / dx / .8)), h = dt / n, k = (this.c / dx) ** 2;
    if (this.drag == null) { this.off += this.offV * dt; this.offV *= Math.exp(-3.2 * dt); if (this.off > 0 || this.off < this.min) { const to = clamp(this.off, this.min, 0); this.off += (to - this.off) * (1 - Math.exp(-14 * dt)); this.offV *= Math.exp(-14 * dt); } }
    let busy = this.pull != null || this.drag != null || Math.abs(this.offV) > 4 || this.off > .5 || this.off < this.min - .5, e = 0;
    const y = this.y, v = this.v, N = this.N;
    if (this.pull) { const { x, d } = this.pull, m = clamp(x / this.W, .03, .97) * (N - 1); for (let i = 0; i < N; i++) { const to = -d * (i < m ? i / m : (N - 1 - i) / (N - 1 - m)); v[i] = 0; y[i] += (to - y[i]) * Math.min(1, dt * 40); } }
    else for (let s = 0; s < n; s++) {
      for (let i = 1; i < N - 1; i++) v[i] += (k * (y[i - 1] - 2 * y[i] + y[i + 1]) - 4.2 * v[i]) * h;
      let a = v[0]; for (let i = 1; i < N - 1; i++) { const b = v[i]; v[i] += (a - 2 * b + v[i + 1]) * Math.min(.2, 60 * h); a = b; }
      for (let i = 1; i < N - 1; i++) y[i] += v[i] * h;
    }
    for (let i = 0; i < N; i++) e += Math.abs(v[i]) + Math.abs(y[i]) * 6;
    if (e / N > 3) busy = true; else if (!this.pull) { y.fill(0); v.fill(0); }
    for (const i of this.items) {
      if (i.hold > 0) { i.hold -= dt; busy = true; continue; }
      const x = i.x + (i.gone ? i.o ?? (i.o = this.off) : this.off), q = i.w * .3, L = (this.at(x - q) + this.at(x) + this.at(x + q)) / 3, lv = (this.vat(x - q) + this.vat(x) + this.vat(x + q)) / 3, slope = -(this.at(x + q) - this.at(x - q)) / (2 * q);
      i.va -= 3300 * dt; i.a += i.va * dt;
      if (!i.gone && i.a <= L) {
        const hit = lv - i.va; i.a = L;
        if (hit > 420) { this.kick(x, -hit * .12); this.puff(x, i.w, hit); i.va = lv * .8 + hit * .2; i.vr += (Math.random() - .5) * hit / 900; } else i.va = Math.max(lv, i.va);
        i.vr += (slope - i.r) * 260 * dt - i.vr * 13 * dt;
      } else i.vr -= i.r * 26 * dt;
      if (this.drag != null || Math.abs(this.offV) > 30) i.vr += clamp(-this.offV * .0011, -1.6, 1.6) * dt * 9;
      i.r = clamp(i.r + i.vr * dt, -.3, .3);
      if (i.gone && (i.a > this.Y + 80 || i.va < 0)) { i.el.remove(); i.dead = true; }
      if (Math.abs(i.r) + Math.abs(i.vr) > .004 || i.a - L > .4 || i.gone) busy = true; else if (e / N <= 3 && !this.pull) { i.r = 0; i.vr = 0; i.a = 0; i.va = 0; }
    }
    this.items = this.items.filter(i => !i.dead);
    for (const d of this.dust) { d[4] -= dt; d[0] += d[2] * dt; d[1] += d[3] * dt; d[2] *= .96; d[3] += 160 * dt; } this.dust = this.dust.filter(d => d[4] > 0); if (this.dust.length) busy = true;
    this.place(); this.draw();
    if (busy) requestAnimationFrame(t => this.frame(t)); else this.awake = false;
  }
  puff(x, w, hit) { const n = Math.min(26, hit / 60); for (let k = 0; k < n && this.dust.length < 180; k++) { const s = Math.random() < .5 ? -1 : 1; this.dust.push([x + s * w * (.2 + Math.random() * .35), this.Y - 2, s * (30 + Math.random() * 130), -Math.random() * 130, .35 + Math.random() * .45, 1 + Math.random() * 2]); } }
  place() {
    for (const i of this.items) i.el.style.transform = `translate3d(${(i.x + (i.gone ? i.o ?? this.off : this.off) - i.w / 2).toFixed(2)}px,${(-i.a).toFixed(2)}px,0) rotate(${i.r.toFixed(4)}rad)` + (i.lift ? ` scale(${i.lift})` : '');
    const kx = this.pull ? this.pull.x : this.knobX; this.knob.style.transform = `translate3d(${kx}px,${-this.at(kx)}px,0)`;
  }
  draw() {
    const g = this.g, W = this.W; g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.clearRect(0, 0, W, this.H);
    g.strokeStyle = '#fff'; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath();
    for (let i = 0; i < this.N; i++) { const x = i / (this.N - 1) * W, y = this.Y + 1.5 - this.y[i]; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    g.fillStyle = '#fff'; for (const [a, b, c] of this.grain.slice(0, W * .62)) { g.globalAlpha = .12 + c * .4; const x = a * W; g.fillRect(x, this.Y + 1.5 - this.at(x) + b * 9, 1.6, 1.2); }
    for (const d of this.dust) { g.globalAlpha = Math.min(.75, d[4] * 1.6); g.beginPath(); g.arc(d[0], d[1], d[5], 0, 7); g.fill(); } g.globalAlpha = 1;
  }
  unpick() { this.el.classList.remove('picked'); $$('.on', this.box).forEach(e => e.classList.remove('on')); this.items.forEach(i => i.lift = 0); this.sel = null; if (this.opt.pick) this.opt.pick(null); }
  bind() {
    const rel = e => { const r = this.el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    this.grip.addEventListener('pointerdown', e => { if (calm.matches || e.button) return; this.grip.setPointerCapture(e.pointerId); const [x, y] = rel(e); this.py = y; this.pull = { x: clamp(x, 20, this.W - 20), d: 0 }; this.touched = true; this.wake(); });
    this.grip.addEventListener('pointermove', e => { if (!this.pull) return; const [x, y] = rel(e); const d = y - this.py; this.pull.x = clamp(x, 20, this.W - 20); this.pull.d = d > 0 ? this.max * (1 - Math.exp(-d / this.max)) : Math.max(-40, d * .4); });
    const let_go = () => { if (!this.pull) return; const { x, d } = this.pull; this.pull = null; if (Math.abs(d) < 8) this.snap(x, this.max * .8); else this.snap(x, d); };
    this.grip.addEventListener('pointerup', let_go); this.grip.addEventListener('pointercancel', let_go);
    this.grip.addEventListener('click', e => { if (e.detail === 0 && !calm.matches) this.snap(this.knobX, this.max * .8); });
    this.grip.addEventListener('contextmenu', e => e.preventDefault());
    let sx, so, lx, lt, moved;
    this.box.addEventListener('pointerdown', e => { if (e.button) return; sx = lx = e.clientX; so = this.off; lt = e.timeStamp; moved = false; this.dn = true; });
    addEventListener('pointermove', e => {
      if (!this.dn) return; const d = e.clientX - sx;
      if (!moved && Math.abs(d) > 7 && this.min < 0) { moved = true; this.drag = 1; this.box.setPointerCapture?.(e.pointerId); if (calm.matches) this.drag = null; }
      if (!moved) return; let o = so + d; if (o > 0) o *= .35; if (o < this.min) o = this.min + (o - this.min) * .35; this.off = o;
      const dt = Math.max(8, e.timeStamp - lt); this.offV = .6 * this.offV + .4 * (e.clientX - lx) / dt * 1000; lx = e.clientX; lt = e.timeStamp;
      if (calm.matches) { this.off = clamp(this.off, this.min, 0); this.offV = 0; this.place(); } else this.wake();
    });
    const up = () => { if (!this.dn) return; this.dn = false; this.drag = null; if (performance.now() - lt > 90) this.offV = 0; this.wake(); };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    this.box.addEventListener('click', e => {
      const b = e.target.closest('.piece'); if (moved && e.detail) return; if (!b) return this.unpick();
      const i = this.items.find(q => q.el === b && !q.gone); if (!i) return; const same = this.sel === i; this.unpick(); if (same) return;
      this.sel = i; b.classList.add('on'); if (this.opt.pick) { this.el.classList.add('picked'); this.opt.pick(i); }
      if (e.detail) this.hop(i);
      const l = i.x - i.w / 2 + this.off, r = i.x + i.w / 2 + this.off; if (this.min < 0 && (l < 10 || r > this.W - 10)) { this.off = clamp(this.W / 2 - i.x, this.min, 0); this.place(); }
    });
    this.box.addEventListener('focusin', e => { const i = this.items.find(q => q.el === e.target); if (i && this.min < 0 && e.target.matches(':focus-visible')) { this.off = clamp(this.W / 2 - i.x, this.min, 0); this.place(); } this.el.scrollLeft = 0; this.box.scrollLeft = 0; });
    let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w || Math.abs(this.el.getBoundingClientRect().height - this.H) > 90) { w = innerWidth; this.measure(); } });
  }
  hop(i) { if (calm.matches) return; i.va = 620; i.a += 1; i.vr += (Math.random() < .5 ? -1 : 1) * .5; this.wake(); }
}

const plate = $('#plate'), project = $('#project');
let set = 'furniture';
const pick = i => {
  if (!i) { plate.innerHTML = `<span>${NOTE[set] || HINT}</span>`; return; }
  plate.innerHTML = `<b>${i.p[3]}</b><button type="button">Ask about this</button>`;
  $('button', plate).onclick = () => { project.value = `Something like this: ${i.p[3].toLowerCase()}. `; $('#estimate').scrollIntoView(); project.focus({ preventScroll: true }); project.setSelectionRange(999, 999); };
};
const line = new ChalkLine($('#stage'), { pick, knob: s => s.W <= 820 ? s.W / 2 : s.W * .5 });
const swap = (name, drop) => { set = name; $$('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === name)); if (drop) line.snap(line.W / 2, 60); line.show(SETS[name], drop); };
$$('.tabs button').forEach(b => b.addEventListener('click', e => { if (b.dataset.set !== set) swap(b.dataset.set, e.detail > 0 && !calm.matches); }));

const ready = Promise.all([document.fonts.ready, ...$$('#pieces img').map(i => i.decode().catch(() => {}))]);
line.show(SETS.furniture, false);
if (!calm.matches) line.items.forEach(i => { i.a = line.Y + 60; }), line.place();
ready.then(() => {
  line.measure();
  if (!calm.matches) { line.items.forEach((i, n) => { i.a = line.Y + 60; i.hold = .1 + n * .09; i.r = (n % 2 ? 1 : -1) * .05; }); line.wake(); }
  for (const k of [...SETS.cabinets, ...SETS.shelves, ...SETS.oddities]) new Image().src = `assets/p${k}.webp`;
  setTimeout(() => { if (!line.touched && !calm.matches && scrollY < 200 && set === 'furniture') line.kick(line.knobX, -420); }, 4200);
});

const foot = new ChalkLine($('#stage2'), { unit: s => Math.min(s.H - s.floor - 24, 330) / 62, knob: s => s.W <= 820 ? s.pad + 30 : s.W * .28 });
const low = matchMedia('(max-width:820px)');
const footSet = () => low.matches ? ['229', '242'] : ['229', '243', '242'];
foot.show(footSet(), false); low.addEventListener('change', () => foot.show(footSet(), false));
if (!calm.matches) { foot.items.forEach(i => { i.a = foot.Y + 60; }); foot.place(); new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { o.disconnect(); foot.items.forEach((i, n) => { i.hold = .05 + n * .12; i.r = .05; }); foot.wake(); } }, { threshold: .45 }).observe($('#stage2')); }

/* ---------- paint the built-in ---------- */
(() => {
  const el = $('#wall'), cv = $('canvas', el), g = cv.getContext('2d'), img = $('.over', el), brush = $('.brush', el), btn = $('#coat');
  const mask = document.createElement('canvas'), m = mask.getContext('2d'); let W, H, R, full = false, last = null, run = 0;
  const bristles = Array.from({ length: 34 }, () => { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()); return [Math.cos(a) * r, Math.sin(a) * r, .1 + Math.random() * .16]; });
  const size = () => { const r = el.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5), keep = document.createElement('canvas'); keep.width = mask.width; keep.height = mask.height; if (W) keep.getContext('2d').drawImage(mask, 0, 0); W = r.width * d; H = r.height * d; cv.width = mask.width = W; cv.height = mask.height = H; if (keep.width && keep.height) m.drawImage(keep, 0, 0, W, H); R = (low.matches ? 48 : 66) * d; el._d = d; paint(); };
  const paint = () => { g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.drawImage(mask, 0, 0); g.globalCompositeOperation = 'source-in'; const iw = 1500, ih = 1132, s = Math.max(W / iw, H / ih), w = iw * s, h = ih * s; g.drawImage(img, (W - w) * .5, (H - h) * .5, w, h); };
  const dab = (x, y) => { m.fillStyle = '#000'; m.beginPath(); m.arc(x, y, R * .8, 0, 7); m.fill(); for (const [a, b, c] of bristles) { m.beginPath(); m.arc(x + a * R * .97, y + b * R * .97, R * c, 0, 7); m.fill(); } };
  const stroke = (x, y) => { const f = last || [x, y], n = Math.max(1, Math.ceil(Math.hypot(x - f[0], y - f[1]) / (R * .1))); for (let i = 1; i <= n; i++) dab(f[0] + (x - f[0]) * i / n, f[1] + (y - f[1]) * i / n); last = [x, y]; paint(); };
  const label = () => { btn.textContent = full ? 'Back to bare wood' : 'Paint it all'; };
  const covered = () => { const s = document.createElement('canvas'); s.width = s.height = 24; const q = s.getContext('2d', { willReadFrequently: true }); q.drawImage(mask, 0, 0, 24, 24); const d = q.getImageData(0, 0, 24, 24).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) n++; return n / 576; };
  const start = () => {
    el.classList.add('live'); el.closest('section').classList.add('painting'); size();
    const pos = e => { const r = el.getBoundingClientRect(); return [(e.clientX - r.left) * el._d, (e.clientY - r.top) * el._d]; };
    const move = e => { const r = el.getBoundingClientRect(); brush.style.transform = `translate3d(${e.clientX - r.left}px,${e.clientY - r.top}px,0)`; };
    let down = false;
    el.addEventListener('pointerdown', e => { if (e.button) return; run++; down = true; last = null; if (e.pointerType === 'mouse') { el.setPointerCapture(e.pointerId); stroke(...pos(e)); } });
    el.addEventListener('pointermove', e => { move(e); el.classList.toggle('over-it', e.pointerType === 'mouse'); if (down || (e.pointerType === 'mouse' && e.buttons === 1 && down)) { const c = e.getCoalescedEvents?.() || []; (c.length ? c : [e]).forEach(q => stroke(...pos(q))); } });
    const up = () => { if (!down) return; down = false; last = null; if (!full && covered() > .93) { full = true; m.fillRect(0, 0, W, H); paint(); label(); } };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', () => el.classList.remove('over-it'));
    btn.addEventListener('click', e => {
      const id = ++run; last = null; full = !full; label();
      if (calm.matches || !e.detail) { full ? m.fillRect(0, 0, W, H) : m.clearRect(0, 0, W, H); return paint(); }
      if (full) roll(id, 0, 1, 950); else { const t0 = performance.now(); const back = t => { if (id !== run) return; const k = clamp((t - t0) / 420, 0, 1), e2 = 1 - (1 - k) ** 3; m.clearRect(0, 0, W, H * e2); paint(); if (k < 1) requestAnimationFrame(back); }; requestAnimationFrame(back); }
    });
    /* sweeps the brush in long rows */
    const roll = (id, from, to, ms) => { const rows = Math.ceil(H / (R * 1.35)), t0 = performance.now(); const go = t => { if (id !== run) return; const k = clamp((t - t0) / ms, 0, 1), s = (from + (to - from) * k) * rows, prev = last; const q = Math.min(rows - 1, s | 0), f = s - q, x = (q % 2 ? 1 - f : f) * W, y = (q + .5) * H / rows; if (prev && prev[1] !== y) { stroke(prev[0] < W / 2 ? 0 : W, prev[1]); stroke(prev[0], y); } stroke(x, y); if (k < 1) requestAnimationFrame(go); else { last = null; if (to === 1) { m.fillRect(0, 0, W, H); paint(); } } }; requestAnimationFrame(go); };
    /* one stroke on arrival shows what to do */
    const hint = () => { const id = run, t0 = performance.now(), y = H * .42; last = null; const go = t => { if (id !== run) return; const k = clamp((t - t0) / 1100, 0, 1), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; stroke(W * (-.02 + .5 * e), y + Math.sin(e * 9) * R * .35); if (k < 1) requestAnimationFrame(go); else last = null; }; requestAnimationFrame(go); };
    if (calm.matches) { m.fillRect(0, 0, W * .5, H); paint(); } else new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { o.disconnect(); if (!run) hint(); } }, { threshold: .5 }).observe(el);
    let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; size(); } });
  };
  img.decode().then(start).catch(() => {});
})();

/* ---------- the front door ---------- */
(() => {
  const s = $('#door'), step = $('#step'), flip = () => { const on = s.classList.toggle('inside'); step.setAttribute('aria-pressed', on); step.textContent = on ? 'Back to the porch' : 'Step inside'; $('.out', s).setAttribute('aria-hidden', on); $('.in', s).setAttribute('aria-hidden', !on); };
  step.addEventListener('click', flip); $('#leaf').addEventListener('click', flip);
})();

$('#form').addEventListener('submit', e => { e.preventDefault(); $('#note').innerHTML = 'This is a design preview. Please contact Barnhill Woodworks at <span class="nb">(910) 232-4854.</span>'; });
})();
