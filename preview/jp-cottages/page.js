(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
// six doors
const tabs = $$('.doors button'), cots = $$('.cot');
function pick(t, focus) { tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }); cots.forEach(c => c.hidden = c.id !== t.getAttribute('aria-controls')); if (focus) t.focus(); }
tabs.forEach(b => b.addEventListener('click', () => pick(b)));
$('.doors').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = tabs.filter(b => !b.classList.contains('no')), i = l.indexOf(document.activeElement); pick(l[(i + d + l.length) % l.length], true); });
const names = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1];
function filter() {
  const n = $('[name=n]:checked').value, w = $('[name=w]:checked').value, ok = [];
  tabs.forEach(b => { const y = (!n || b.dataset.n === n) && (!w || b.dataset.w === w); b.classList.toggle('no', !y); if (y) ok.push(b); });
  $('.count').textContent = n || w ? names(ok.map(b => b.textContent.trim())) : 'Pick a door'; if (!ok.some(b => b.getAttribute('aria-selected') === 'true')) pick(ok[0]);
}
$$('.pick input').forEach(i => i.addEventListener('change', filter)); pick(tabs[0]); filter();
// photos: a sideways strip, with buttons
cots.forEach(c => { const s = $('.shots', c), im = $$('img', s), lab = $('.turn span', c); let at = 0; const show = i => { at = Math.max(0, Math.min(im.length - 1, i)); lab.textContent = `${at + 1} of ${im.length}`; };
  $$('.turn button', c).forEach(b => b.addEventListener('click', () => { const i = (at + +b.dataset.d + im.length) % im.length; s.scrollTo({ left: im[i].offsetLeft - s.offsetLeft, behavior: calm ? 'auto' : 'smooth' }); show(i); }));
  let k; s.addEventListener('scroll', () => { clearTimeout(k); k = setTimeout(() => { const x = s.scrollLeft; let b = 0; im.forEach((m, i) => { if (Math.abs(m.offsetLeft - s.offsetLeft - x) < Math.abs(im[b].offsetLeft - s.offsetLeft - x)) b = i; }); show(s.scrollLeft > s.scrollWidth - s.clientWidth - 4 ? im.length - 1 : b); }, 90); }, { passive: true }); });
// the year: day numbers of a 365 day year
const M = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], N = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], D = (m, d) => M.slice(0, m - 1).reduce((a, b) => a + b, 0) + d - 1;
const S = [['off', 'Off Season', '10/9 – 4/1', 1, [[D(10, 9), 364], [0, D(4, 1)]]], ['pre', 'Pre-Season', '4/1 – 5/1 and 9/25 – 10/8', 2, [[D(4, 1), D(5, 1)], [D(9, 25), D(10, 8)]]], ['in', 'In-Season', '6/5 – 8/27', 3, [[D(6, 5), D(8, 27)]]], ['post', 'Post Season', '5/1 – 6/4 and 8/28 – 9/24', 4, [[D(5, 1), D(6, 4)], [D(8, 28), D(9, 24)]]]];
const bands = $('.bands'), day = $('#day'), rows = $$('.rates tbody tr'), cost = $('.cost');
S.forEach(s => s[4].forEach(([a, b]) => { const i = document.createElement('i'); i.className = s[0]; i.style.cssText = `left:${a / 365 * 100}%;width:${(b - a + 1) / 365 * 100}%`; bands.append(i); }));
cost.innerHTML = rows.map(r => `<li><b>${r.cells[0].textContent}</b><span></span></li>`).join('');
function year() {
  let v = +day.value, m = 0, d = v; while (d >= M[m]) d -= M[m++]; const on = S.filter(s => s[4].some(([a, b]) => v >= a && v <= b));
  $('.when').textContent = `${N[m]} ${d + 1}`; $('.season').innerHTML = on.map(s => `<b class="${s[0]}">${s[1]}</b> ${s[2].replace(/ – /g, '\u00a0–\u00a0')}`).join('<br>') + (on.length > 1 ? '<br>Two seasons share this day. Call to confirm the rate.' : on[0][0] === 'in' ? '<br>Saturday to Saturday' : '<br>A 3 Night Minimum is required');
  $$('li span', cost).forEach((e, i) => e.innerHTML = on.map(s => { const p = rows[i].cells[s[3]].innerHTML.split('<br>'), f = x => x.replace(/(\$\d+) (\w+)/, '<strong>$1</strong> $2'); return `<em>${on.length > 1 ? `<small>${s[1]}</small>` : ''}${p.map(f).join('<br>')}</em>`; }).join(''));
  day.setAttribute('aria-valuetext', `${N[m]} ${d + 1}, ${on.map(s => s[1]).join(' and ')}`); day.style.setProperty('--x', v / 364);
}
day.addEventListener('input', year); year();
let keep; day.addEventListener('pointerdown', () => keep = day.value); day.addEventListener('pointercancel', () => { day.value = keep; year(); }); // a finger that was only scrolling past
$('form').addEventListener('submit', e => { e.preventDefault(); $('.done').textContent = 'This is a design preview. Please contact JP Cottages at (252) 441-5478.'; });
})();
