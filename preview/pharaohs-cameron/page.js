(() => {
const jump = document.querySelector('.jump'), links = [...jump.querySelectorAll('a')], secs = links.map(a => document.querySelector(a.getAttribute('href')));
let now = -1, due = 0;
function mark() {
 due = 0; const line = jump.getBoundingClientRect().bottom+(innerWidth>820?innerHeight*.18:12); let i = -1;
 secs.forEach((s,k) => { if (s.getBoundingClientRect().top<=line) i = k; });
 if (i===now) return; now = i;
 links.forEach((a,k) => k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 if (i>=0) { const a = links[i]; jump.scrollLeft = a.offsetLeft-(jump.clientWidth-a.offsetWidth)/2; }
}
addEventListener('scroll', () => { due = due||requestAnimationFrame(mark); }, {passive:true}); mark();
// phones: each menu section folds; the links open the one they go to
const small = matchMedia('(max-width:820px)'), heads = secs.map(s => s.querySelector('h3')), names = heads.map(h => h.textContent);
const unfold = (k,on) => { secs[k].classList.toggle('open',on); const b = heads[k].querySelector('button'); if (b) b.setAttribute('aria-expanded',on); };
function fold() {
 document.querySelector('.menu').classList.toggle('folds', small.matches);
 secs.forEach((s,k) => {
  if (!small.matches) { heads[k].textContent = names[k]; return; }
  const b = document.createElement('button'), n = document.createElement('span'), c = s.querySelectorAll('li').length;
  b.type = 'button'; b.textContent = names[k]; n.textContent = c+(s.id==='beverages'?' drinks':' dishes'); b.append(n); heads[k].replaceChildren(b);
  b.onclick = () => unfold(k, !s.classList.contains('open')); unfold(k, k===0||'#'+s.id===location.hash);
 });
}
fold(); small.addEventListener('change', fold);
links.forEach((a,k) => a.addEventListener('click', () => unfold(k,true)));
addEventListener('hashchange', () => { const k = secs.findIndex(s => '#'+s.id===location.hash); if (k>=0) unfold(k,true); });
// header menu on phones and tablets
const burger = document.getElementById('burger'), main = document.getElementById('main');
const show = on => { main.classList.toggle('open',on); burger.setAttribute('aria-expanded',on); };
burger.onclick = () => show(!main.classList.contains('open'));
main.onclick = () => show(false);
addEventListener('keydown', e => { if (e.key==='Escape' && main.classList.contains('open')) { show(false); burger.focus(); } });
addEventListener('pointerdown', e => { if (!e.target.closest('.top')) show(false); });
document.getElementById('form').addEventListener('submit', e => { e.preventDefault(); document.getElementById('said').textContent = 'This is a design preview. Please contact Pharaoh’s at 910-835-4001.'; });
})();
