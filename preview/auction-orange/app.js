(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// links marked .x have no address on purpose: this is a preview of the homepage only
const nav = $('#nav'), burger = $('.burger');
const menu = on => { nav.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); burger.textContent = on ? 'Close' : 'Menu'; };
burger.onclick = () => menu(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!e.target.closest('.top') || e.target.closest('nav a[href]')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

// the practice auction: one lot for each of their services
const hero = $('.hero'), mine = $('#mine'), chant = $('#chant'), bid = $('#bid'), stamp = $('#stamp'), gavel = $('#gavel'), show = $('#show'), name = $('#name');
const lots = $$('.lot'), rivals = $$('.cr'), NAMES = ['Estate Auctions', 'Business & Commercial Liquidations', 'Consignments, Coins & Antiques', 'Insurance Industry', 'Certified Personal Property Appraisals', 'Online bidding'];
const OPEN = ['Who’ll start the bidding?', 'Next lot! Who’s in?', 'What am I bid?', 'Who’ll open this one?', 'Let’s hear it!', 'Last lot! Who wants it?'];
const wait = ms => new Promise(r => setTimeout(r, still ? Math.min(ms, 650) : ms));
let mx = innerWidth * .45, n = 0, step = 'open', x = innerWidth * .5, tx = x, up = 0, tup = 0, raf;
const phone = () => innerWidth <= 760;
const home = () => phone() ? innerWidth * .15 : innerWidth * .45;
function draw() {
  x += (tx - x) * .16; up += (tup - up) * .2;
  const lean = Math.max(-14, Math.min(14, (tx - x) * .12)), rest = phone() ? 48 : 62, top = phone() ? 6 : 12;
  mine.style.transform = `translate(${x}px,${rest - (rest - top) * up}%) rotate(${lean}deg)`;
  raf = Math.abs(tx - x) + Math.abs(tup - up) * 100 > .3 ? requestAnimationFrame(draw) : 0;
}
// a raised paddle keeps clear of the text and of the lot
const aim = () => { const V = innerWidth; if (!phone()) tx = tup ? (mx > V * .9 ? V * .94 : V * .45) : Math.max(V * .37, Math.min(V * .96, mx)); go(); };
const go = () => { if (still) { x = tx; up = tup; } if (!raf) raf = requestAnimationFrame(draw); };
hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX; aim(); } });
addEventListener('resize', () => { x = tx = home(); go(); }); x = tx = home(); go();
const call = t => { chant.textContent = t; if (!still) chant.animate([{transform:'scale(.94) rotate(-1.2deg)'}, {transform:'none'}], {duration:320, easing:'cubic-bezier(.23,1,.32,1)'}); };
const raise = async () => { tup = 1; aim(); await wait(520); };
async function sell() {
  step = 'busy'; call('Going once…'); await wait(900); call('Going twice…'); await wait(950);
  if (!still) { gavel.animate([{opacity:0, transform:'rotate(38deg)'}, {opacity:1, transform:'rotate(44deg)', offset:.35}, {opacity:1, transform:'rotate(-6deg)', offset:.6}, {opacity:1, transform:'rotate(4deg)', offset:.75}, {opacity:0, transform:'rotate(10deg)'}], {duration:900, easing:'cubic-bezier(.5,0,.3,1)'}); await wait(520); }
  call('Sold, to you!'); stamp.classList.add('on');
  if (!still) { stamp.animate([{opacity:0, transform:'translate(-50%,-50%) rotate(-3deg) scale(1.7)'}, {opacity:1, transform:'translate(-50%,-50%) rotate(-9deg) scale(1)'}], {duration:260, easing:'cubic-bezier(.23,1,.32,1)'}); show.parentElement.animate([{transform:'none'}, {transform:'translateY(7px)'}, {transform:'translateY(-3px)'}, {transform:'none'}], {duration:260}); }
  await wait(420); tup = 0; aim(); rivals.forEach(r => r.classList.remove('up'));
  bid.textContent = n === lots.length - 1 ? 'Start again' : 'Next lot'; step = 'sold';
}
async function next() {
  step = 'busy'; const old = lots[n]; n = (n + 1) % lots.length; const neu = lots[n];
  if (!still) await show.animate([{transform:'none', opacity:1}, {transform:'translateX(-60%) rotate(-5deg)', opacity:0}], {duration:260, easing:'cubic-bezier(.5,0,.75,.4)'}).finished;
  stamp.classList.remove('on'); old.setAttribute('hidden', ''); neu.removeAttribute('hidden'); name.textContent = NAMES[n]; bid.textContent = 'Raise your paddle';
  if (!still) await show.animate([{transform:'translateX(70%) rotate(5deg)', opacity:0}, {transform:'none', opacity:1}], {duration:480, easing:'cubic-bezier(.23,1,.32,1)'}).finished;
  call(OPEN[n]); step = 'open';
}
async function act() {
  if (step === 'busy') return;
  if (step === 'sold') return next();
  if (step === 'open') {
    step = 'busy'; await raise(); call('I have a bid!'); if (n === 0) { await wait(800); return sell(); }
    await wait(850); const r = rivals[phone() ? [4, 3][n % 2] : n % rivals.length]; r.classList.add('up'); tup = 0; aim();
    call('New bid! Go again?'); bid.textContent = 'Bid again'; step = 'again'; return;
  }
  step = 'busy'; await raise(); call('Back to you!'); await wait(800); sell();
}
bid.onclick = act;
$('#stage').onclick = act;

// countdown to the auction on their homepage
const T = Date.parse('2027-01-03T19:00:00-05:00'), put = (i, v) => { const e = $(i); if (e.textContent !== String(v)) { e.textContent = v; if (!still && i !== '#ss') e.animate([{transform:'translateY(-8px)'}, {transform:'none'}], {duration:240, easing:'cubic-bezier(.23,1,.32,1)'}); } };
function tick() {
  const s = Math.floor((T - Date.now()) / 1000);
  if (s <= 0) { $('#tiles').hidden = true; $('#clabel').textContent = 'This auction’s start time has passed. See all upcoming auctions for the next one.'; return; }
  put('#dd', Math.floor(s / 86400)); put('#hh', Math.floor(s / 3600) % 24); put('#mm', Math.floor(s / 60) % 60); put('#ss', s % 60); setTimeout(tick, 1000 - Date.now() % 1000);
}
tick();

// preview form: nothing is sent or stored
$('#form').onsubmit = e => { e.preventDefault(); $('#note').hidden = false; };
})();
