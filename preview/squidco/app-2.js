(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const file = c => `assets/${c === '37988' || c === '37931' ? c + '-2' : c}.webp`;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const NAMES = {reeds:'reeds or flutes',brass:'brass',guitar:'guitar',strings:'strings',bass:'bass',keys:'piano or keys',drums:'drums',elec:'electronics',voice:'voice',objects:'objects'};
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
  if (i < 16) im.src = file(r.c); else im.dataset.src = file(r.c);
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
  $('#askt').textContent = r.t;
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
  $('#ot').textContent = d.t; $('#oa').textContent = d.a; $('#ow').textContent = d.w;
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

const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
const inert = (t, c) => { const a = el('a', 'x' + (c ? ' ' + c : ''), t); a.setAttribute('role', 'link'); a.tabIndex = 0; return a; };

// menus. Links marked .x have no address on purpose: this is a preview of the homepage only
const mbs = $$('.mb'), burger = $('.burger'), sheet = $('#m-all');
const setMenu = (b, on) => { b.setAttribute('aria-expanded', on); $('#' + b.getAttribute('aria-controls')).hidden = !on; };
const closeMenus = not => mbs.forEach(b => b !== not && setMenu(b, false));
mbs.forEach(b => b.onclick = () => { closeMenus(b); setMenu(b, b.getAttribute('aria-expanded') !== 'true'); });
const quick = el('div', 'quick');
$$('.bar .x').forEach(a => quick.append(a.cloneNode(true)));
quick.append(inert('Cart'), inert('Log In/Register')); const fs = el('a', '', 'Search'); fs.href = '#new'; quick.append(fs); const oc = el('a', '', 'Contact'); oc.href = '#visit'; quick.append(oc);
sheet.append(quick);
$$('.mega .mcol').forEach(c => { const d = el('details'), s = el('summary', '', c.querySelector('h3').textContent); d.append(s, c.querySelector('ul').cloneNode(true)); sheet.append(d); });
const setSheet = on => { sheet.style.top = $('.top').getBoundingClientRect().bottom + 'px'; setMenu(burger, on); burger.textContent = on ? 'Close' : 'Menu'; document.documentElement.style.overflow = on ? 'hidden' : ''; };
burger.onclick = () => setSheet(sheet.hidden);
sheet.addEventListener('click', e => { if (e.target.closest('a[href]')) setSheet(false); });
$$('.mega').forEach(m => m.addEventListener('click', e => { if (e.target.closest('a[href]')) closeMenus(); }));
addEventListener('keydown', e => { if (e.key !== 'Escape') return; const o = mbs.find(b => b.getAttribute('aria-expanded') === 'true'); closeMenus(); if (o) o.focus(); if (!sheet.hidden) { setSheet(false); burger.focus(); } });
document.addEventListener('click', e => { if (!e.target.closest('.top')) closeMenus(); });
$('.top').addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('.top')) closeMenus(); });
matchMedia('(max-width:760px)').addEventListener('change', () => { closeMenus(); setSheet(false); });

// the sales have an end date
if (new Date() >= new Date(2026, 11, 28)) $('#sale').hidden = true;

// new in: covers on the wall, one record read at a time
const byCode = new Map(ALBUMS.map(a => [a.c, a])), covers = $('#covers'), tabBtns = $$('#tabs button'), detail = $('#detail');
const meta = a => [a.r, a.l].filter(Boolean).join(', ');
const pic = (a, n) => { const i = new Image(n, n); i.src = file(a.c); i.alt = n > 150 ? `Cover of ${a.t} by ${a.a}` : ''; return i; };
function read(a) {
  const k = [pic(a, 250), el('h3', '', a.t), el('p', 'by', a.a), el('p', 'mt', meta(a))];
  if (a.d) k.push(el('p', 'ds', a.d)); k.push(inert('See the record')); detail.replaceChildren(...k);
  [...covers.children].forEach(li => li.firstChild.setAttribute('aria-pressed', li.firstChild._a === a));
}
function hang(list) {
  covers.replaceChildren(...list.map(a => {
    const li = el('li'), b = el('button'); b.type = 'button'; b._a = a; b.setAttribute('aria-label', `${a.t} by ${a.a}`); const i = pic(a, 125); i.loading = 'lazy';
    b.append(i); b.onclick = () => read(a); li.append(b); return li;
  }));
  covers.scrollLeft = 0; covers.classList.toggle('few', list.length < 7); detail.classList.toggle('none', !list.length); if (list.length) read(list[0]); else detail.replaceChildren(el('h3', '', 'Nothing here matches that.'), el('p', '', 'Try fewer letters, or another format.'));
}
const tabList = n => ALBUMS.filter(a => a.g.includes(n)).sort((a, b) => !!b.d - !!a.d);
function tab(n) { tabBtns.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); $('#hits').hidden = true; $('#s1').reset(); hang(tabList(n)); }
tabBtns.forEach((b, i) => b.onclick = () => { $('#s2').reset(); tab(i); });
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function find() {
  const f = new FormData($('#s2')), q = plain(f.get('q').trim()), fm = f.get('f'), keys = ['a', 't', 'l'].filter(k => f.has(k));
  if (!q && !fm) return tab(0);
  const hit = ALBUMS.filter(a => (!fm || a.f === fm) && (!q || (keys.length ? keys : ['a', 't', 'l']).some(k => plain(a[k]).includes(q))));
  tabBtns.forEach(b => b.setAttribute('aria-pressed', false)); hang(hit);
  const back = el('button', '', 'Clear search'); back.type = 'button'; back.onclick = () => { $('#s2').reset(); tab(0); };
  $('#hits').hidden = false; $('#hits').replaceChildren(`${hit.length} ${hit.length === 1 ? 'album' : 'albums'} from this page`, back);
}
$('#s2').addEventListener('input', find); $('#s2').onsubmit = e => { e.preventDefault(); find(); };
$('#s1').onsubmit = e => { e.preventDefault(); $('#s2').reset(); $('#s2').elements.q.value = e.target.elements.q.value; find(); $('#new').scrollIntoView(); };
tab(0);

// top 25: spines on a shelf
const shelf = $('#shelf');
const dark = h => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b < .19; };
TOP25.forEach((c, n) => {
  const a = byCode.get(c), li = el('li', 'sp'), b = el('button'), s = el('span', '', a.t), p = el('div', 'pane'), t = el('div'), h = el('div', 'hd');
  b.type = 'button'; b.setAttribute('aria-expanded', false); b.setAttribute('aria-label', `${a.t} by ${a.a}`); s.append(el('i', '', a.a)); b.append(s);
  li.style.setProperty('--k', a.k); li.style.setProperty('--c', dark(a.k) ? '#fff' : '#0b1266');
  const im = pic(a, 250); im.loading = 'lazy'; h.append(el('h3', '', a.t), el('p', 'by', a.a), el('p', 'mt', meta(a))); t.append(h, el('p', 'ds', a.d)); p.append(im, t);
  li.append(b, p); shelf.append(li); b.onclick = () => pullOut(li);
});
function pullOut(li) {
  const kids = [...shelf.children], old = kids.map(k => k.getBoundingClientRect());
  kids.forEach(k => { const on = k === li; k.classList.toggle('on', on); k.firstChild.setAttribute('aria-expanded', on); });
  if (still.matches || !old[0].width) return;
  kids.forEach((k, i) => { const r = k.getBoundingClientRect(), dx = old[i].x - r.x, dy = old[i].y - r.y; if (dx || dy) k.animate([{transform:`translate(${dx}px,${dy}px)`}, {transform:'none'}], {duration:380, easing:'cubic-bezier(.32,.72,0,1)'}); });
  li.lastChild.animate([{clipPath:'inset(0 100% 0 0)'}, {clipPath:'inset(0)'}], {duration:380, easing:'cubic-bezier(.32,.72,0,1)'});
}
pullOut(shelf.firstChild);

// updates
let kind = '', many = 5;
const KIND = {n:'New at Squidco', r:'New reviews at The Squid’s Ear', s:''};
function log() {
  const L = LOG.filter(e => !kind || e[1] === kind);
  $('#logl').replaceChildren(...L.slice(0, many).map(([d, k, es]) => {
    const li = el('li', 'day'), b = el('div'), u = el('ul'); li.append(el('time', '', d), b);
    if (KIND[k]) b.append(el('h3', '', KIND[k])); b.append(u);
    es.forEach(([a, t]) => { const i = el('li'); i.append(inert(a), t ? ', ' + t : ''); u.append(i); }); return li;
  }));
  $('#logmore').textContent = many < L.length ? 'Read more' : 'Read less'; $('#logmore').hidden = L.length <= 5;
}
$$('#kinds button').forEach(b => b.onclick = () => { kind = b.dataset.k; many = 5; $$('#kinds button').forEach(x => x.setAttribute('aria-pressed', x === b)); log(); });
$('#logmore').onclick = () => { const n = LOG.filter(e => !kind || e[1] === kind).length; if (many >= n) { many = 5; log(); $('#log').scrollIntoView(); } else { many = many === 5 ? 30 : n; log(); } };
log();

// genres, formats and the month archive
const gt = $$('.gtabs button');
const pickTab = b => { gt.forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; }); };
gt.forEach((b, i) => { b.onclick = () => pickTab(b); b.onkeydown = e => { const s = {ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1}[e.key]; if (!s) return; e.preventDefault(); const n = gt[(i + s + gt.length) % gt.length]; pickTab(n); n.focus(); }; });
const MO = 'January February March April May June July August September October November December'.split(' '); let yr = 2026;
function months() {
  $('#yy').textContent = yr; $('#yp').disabled = yr === 2005; $('#yn').disabled = yr === 2026;
  const m = yr === 2005 ? ['November', 'December', 'Before November 2005'] : MO.filter(x => !(yr === 2017 && x === 'September'));
  $('#mm').replaceChildren(...m.map(x => { const li = el('li'); li.append(inert(x)); return li; }));
}
$('#yp').onclick = () => { yr--; months(); }; $('#yn').onclick = () => { yr++; months(); }; months();

// customers
const short = COMMENTS.filter(c => c[0].length < 230); let qi = short.findIndex(c => c[0].includes('Hallowed Squid'));
$('#qn').onclick = () => { qi = (qi + 1) % short.length; const [t, w] = short[qi]; $('#q').className = t.length > 130 ? 'lng' : t.length > 55 ? 'mid' : ''; $('#q').replaceChildren(el('p', '', t), el('footer', '', w)); };
$('#qa').onclick = () => { const l = $('#ql'), on = l.hidden; if (!l.children.length) COMMENTS.forEach(([t, w]) => { const p = el('p', '', t); p.append(el('span', '', w)); l.append(p); }); l.hidden = !on; $('#qa').setAttribute('aria-expanded', on); $('#qa').textContent = on ? 'Close the list' : 'Read all of them'; };
$('#tm').onclick = () => { const t = $('#tmt'), on = t.hidden; t.hidden = !on; $('#tm').setAttribute('aria-expanded', on); $('#tm').textContent = on ? 'Show less' : 'Tell me more'; };
})();
