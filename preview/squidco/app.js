(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
const NAMES = {reeds:'reeds or flutes',brass:'brass',guitar:'guitar',strings:'strings',bass:'bass',keys:'piano or keys',drums:'drums',elec:'electronics',voice:'voice',objects:'objects'};
const url = c => 'https://www.squidco.com/miva/merchant.mvc?Screen=PROD&Store_Code=S&Product_Code=' + c;
const fams = new Map(RECORDS.map(r => [r, new Set(r.p.flatMap(p => p[2]))]));
const start = RECORDS.findIndex(r => r.c === '37884');
const all = [...RECORDS.slice(start), ...RECORDS.slice(0, start)];
const picked = new Set();
let deck = [...all], hoverRec = null, moved = false;

// sleeves
const box = $('#sleeves'), stage = $('#stage'), els = new Map(), SHOW = 20;
box.textContent = '';
all.forEach((r, i) => {
  const d = document.createElement('div'); d.className = 'sleeve';
  const im = new Image(460, 460); im.alt = ''; im.decoding = 'async'; im.draggable = false;
  if (i < 16) im.src = `assets/${r.c}.webp`; else im.dataset.src = `assets/${r.c}.webp`;
  d.append(im); d.addEventListener('click', () => { if (!moved && deck.indexOf(r) > 0) jump(r); });
  box.append(d); els.set(r, d);
});
const load = d => { const i = d.firstChild; if (i.dataset.src) { i.src = i.dataset.src; delete i.dataset.src; } };
addEventListener('load', () => setTimeout(() => els.forEach(load), 400));

function place(r, p) {
  const d = els.get(r), step = innerWidth < 761 ? 21 : Math.max(26, innerWidth * .0235);
  d.classList.toggle('back', p > 0);
  if (p < 0) { d.style.transform = `translate3d(${d._x || 0}px,118%,0)`; d.style.zIndex = 0; return; }
  const x = p ? 12 + step * p * (1 - p * .006) : 0; d._x = x;
  d.style.transform = p ? `translate3d(${x}px,${r === hoverRec ? -7 : 0}%,${-p * 14}px) rotateY(-16deg)` : 'translate3d(0,0,0)';
  d.style.zIndex = 60 - p;
  d.style.opacity = p > SHOW ? 0 : 1;
  d.style.visibility = p > SHOW + 1 ? 'hidden' : 'visible';
}
function layout() {
  deck.forEach((r, p) => { if (p < SHOW + 2) load(els.get(r)); place(r, p); });
  all.forEach(r => { if (!deck.includes(r)) place(r, -1); });
}
const quiet = (d, fn) => { d.style.transition = 'none'; fn(); d.offsetWidth; d.style.transition = ''; };

// the card on the bin front
const card = $('#card'); let shown = deck[0], timer;
function fill() {
  const r = deck[0];
  $('#t').textContent = r.t; $('#a').textContent = r.a; $('#m').textContent = `${r.f}, ${r.l}, ${r.y}`;
  $('#p').replaceChildren(...r.p.map(([n, i, f]) => {
    const li = document.createElement('li'), b = document.createElement('b'); b.textContent = n;
    li.append(b, ' ' + i); if (f.some(k => picked.has(k))) li.className = 'on'; return li;
  }));
  $('#t').className = r.t.length > 26 ? 'long' : ''; $('#p').className = 'players' + (r.p.length > 8 || r.p.some(p => p[1].length > 90) ? ' many' : '');
  $('#see').href = url(r.c); $('#askt').textContent = r.t;
  els.get(r).firstChild.alt = `Cover of ${r.t} by ${r.a}`;
  shown = r;
}
function show() {
  if (still.matches) return fill();
  card.classList.add('swap'); clearTimeout(timer);
  timer = setTimeout(() => { fill(); card.classList.remove('swap'); }, 150);
}
function nod(dir) {
  if (still.matches) return;
  $$('.squid').forEach(s => s.animate([{transform:'none'},{transform:`translateY(${dir ? 5 : 9}px) rotate(${-1.2 * dir}deg)`},{transform:'none'}], {duration:380, easing:'cubic-bezier(.32,.72,0,1)'}));
}

// digging
const DROP = 'translate3d(-14px,112%,0) rotate(-5deg)';
const over = d => { d.style.visibility = 'visible'; d.style.opacity = 1; d.style.zIndex = 61; d.classList.remove('back'); d.style.transform = DROP; };
function step(n) {
  if (deck.length < 2) return;
  if (n > 0) { // the front record drops into the bin, then waits at the end of the row
    const r = deck.shift(), d = els.get(r); deck.push(r); layout(); over(d);
    clearTimeout(d._t); d._t = setTimeout(() => { const p = deck.indexOf(r); if (p) quiet(d, () => place(r, p)); }, still.matches ? 0 : 420);
  } else {
    const r = deck.pop(), d = els.get(r); deck.unshift(r); clearTimeout(d._t);
    quiet(d, () => over(d)); layout();
  }
  nod(n); show();
}
function jump(r) {
  const i = deck.indexOf(r); deck = [...deck.slice(i), ...deck.slice(0, i)];
  hoverRec = null; layout(); nod(0); show();
}
$('#next').onclick = () => step(1); $('#prev').onclick = () => step(-1);
stage.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
});
let down = null;
stage.addEventListener('pointerdown', e => { if (e.button || down) return; down = {id:e.pointerId, x:e.clientX}; moved = false; });
addEventListener('pointermove', e => {
  if (!down || e.pointerId !== down.id) return;
  const dx = e.clientX - down.x;
  if (Math.abs(dx) > 44) { moved = true; stage.classList.add('drag'); down.x = e.clientX; step(dx < 0 ? 1 : -1); }
});
const up = e => { if (down && e.pointerId === down.id) { down = null; stage.classList.remove('drag'); setTimeout(() => moved = false); } };
addEventListener('pointerup', up); addEventListener('pointercancel', up);
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  const lift = r => { if (r === hoverRec || down) return; const old = hoverRec; hoverRec = r; [old, r].forEach(q => { const p = q ? deck.indexOf(q) : 0; if (p > 0) place(q, p); }); };
  box.addEventListener('pointerover', e => { const d = e.target.closest('.sleeve'); lift(all.find(q => els.get(q) === d) || null); });
  box.addEventListener('pointerleave', () => lift(null));
}

// choosing players
const match = set => all.filter(r => [...set].every(k => fams.get(r).has(k)));
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
function counts() {
  $$('.chip').forEach(b => {
    const k = b.dataset.k, on = picked.has(k), n = match(new Set([...picked, k])).length;
    b.setAttribute('aria-pressed', on); b.querySelector('.n').textContent = n; b.disabled = !on && !n;
  });
  const n = deck.length;
  $('#found').textContent = picked.size ? `${n} ${n === 1 ? 'record' : 'records'} with ${list([...picked].map(k => NAMES[k]))}` : `${n} records in the bin`;
  $('#clear').hidden = !picked.size;
}
function filter() {
  const m = match(picked), i = m.indexOf(deck[0]);
  deck = i > 0 ? [...m.slice(i), ...m.slice(0, i)] : m;
  all.forEach(r => clearTimeout(els.get(r)._t));
  layout(); counts(); nod(0); if (deck[0] === shown) fill(); else show();
}
$$('.chip').forEach(b => b.onclick = () => { const k = b.dataset.k; picked.has(k) ? picked.delete(k) : picked.add(k); filter(); });
$('#clear').onclick = () => { picked.clear(); filter(); $('.chip').focus({preventScroll:true}); };
addEventListener('resize', layout);
els.forEach(d => d.style.transition = 'none'); layout(); fill(); counts(); box.offsetWidth; els.forEach(d => d.style.transition = '');

// picture swaps: the new image slides up over the old one
function swap(img, src, alt) {
  if (img.getAttribute('src') === src) return img;
  const n = img.cloneNode(); n.src = src; n.alt = alt; n.loading = 'eager'; img.removeAttribute('id'); img.alt = '';
  n.style.opacity = 0; img.after(n);
  n.decode().catch(() => {}).then(() => {
    n.style.opacity = '';
    if (still.matches) return img.remove();
    n.animate([{transform:'translateY(100%)'},{transform:'none'}], {duration:460, easing:'cubic-bezier(.32,.72,0,1)'}).finished.then(() => img.remove(), () => {});
  });
  return n;
}
let oi = $('#oi');
function word(b) {
  if (b.getAttribute('aria-pressed') === 'true') return;
  $$('.word').forEach(w => w.setAttribute('aria-pressed', w === b));
  const d = b.dataset; oi = swap(oi, `assets/${d.i}.webp`, `${d.t} by ${d.a}`);
  $('#ot').textContent = d.t; $('#oa').textContent = d.a; $('#ow').textContent = d.w; $('#ol').href = url(d.c);
}
$$('.word').forEach(b => { b.onclick = () => word(b); b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); word(b); } }; b.onpointerenter = e => { if (e.pointerType === 'mouse') word(b); }; });
let si = $('#si');
$$('.sn').forEach(b => b.onclick = () => {
  $$('.sn').forEach(x => x.setAttribute('aria-pressed', x === b));
  si = swap(si, `assets/${b.dataset.i}.webp`, `Squidboy presenting ${b.querySelector('b').textContent} by ${b.querySelector('span').textContent}`);
});

// preview form: nothing is sent or stored
$('#ask').onclick = () => { $('#msg').value = `I'd like to know more about ${shown.t} by ${shown.a}.`; $('#msg').focus(); };
$('#form').onsubmit = e => { e.preventDefault(); $('#note').hidden = false; };
})();
