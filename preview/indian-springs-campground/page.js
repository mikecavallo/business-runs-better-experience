(() => {
const $ = s => document.querySelector(s), tabs = [...document.querySelectorAll('.lamps button')], pans = [...document.querySelectorAll('.pan')];
function pick(t, f) { tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }); pans.forEach(p => p.hidden = p.id !== t.getAttribute('aria-controls')); if (f) t.focus(); }
tabs.forEach((b, i) => { b.addEventListener('click', () => pick(b)); b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); pick(tabs[(i + d + 3) % 3], true); } }); }); pick(tabs[0]);
$('form').addEventListener('submit', e => { e.preventDefault(); $('.done').textContent = 'This is a design preview. Please contact Indian Springs Campground at 828-397-5700.'; });
const map = $('.big-map'); $('.zoom').addEventListener('click', () => map.showModal()); map.addEventListener('click', e => { if (e.target === map || e.target.closest('.go')) map.close(); });
// the way in: the road on the sign fills as you read down it
const ol = $('.way ol'); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) { const f = () => { const r = ol.getBoundingClientRect(); ol.style.setProperty('--d', Math.max(0, Math.min(1, (innerHeight * .68 - r.top) / r.height))); }; addEventListener('scroll', f, { passive: true }); f(); } else ol.style.setProperty('--d', 1);
})();
