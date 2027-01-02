// The drive in at dusk: a short film of a scene we built, steered by the visitor. Sharp stills at both ends, the film between them.
(() => {
const $ = s => document.querySelector(s), box = $('.park'), stage = $('.stage'), frame = $('.frame'), way = $('#way'), go = $('.go'), lab = $('.lit'), rule = $('.rule'), vid = $('#film'), A = $('.still.a'), B = $('.still.b'), fires = [...document.querySelectorAll('.fire')];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, tall = matchMedia('(max-aspect-ratio:1/1)'), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let p = 0, want = 0, auto = false, ok = false, seen = true, raf = 0, last = 0, drag = null, kind = '', shown = '', url = '';
const D = () => window.DRIVE[kind], N = 143 / 24;
function pick() { const k = tall.matches ? 'm' : 'd'; if (k === kind) return; kind = k; ok = false; fires.forEach((f, i) => { f.style.left = D().fires[i][0] * 100 + '%'; f.style.top = D().fires[i][1] * 100 + '%'; }); if (calm) return paint(); const e = k === 'm' && vid.canPlayType('video/mp4; codecs="avc1.640028"') ? 'mp4' : 'webm';
  // the whole film is fetched first, so dragging along the road never waits for the network
  fetch(`assets/drive-${k}.${e}`).then(r => r.ok ? r.blob() : Promise.reject()).then(b => { if (kind !== k) return; if (url) URL.revokeObjectURL(url); vid.src = url = URL.createObjectURL(b); vid.load(); }).catch(() => {}); }
vid.addEventListener('loadeddata', () => { ok = true; vid.pause(); vid.currentTime = clamp(p * N, .001, N); wake(); });
function paint() {
  const film = ok && !calm && p > .004; vid.style.opacity = film ? 1 : 0; B.style.opacity = (film ? p > .996 : p > .5) ? 1 : 0; // the film lies over the first still, the last still fades in over the film
  const s = p > .985 ? 'We are a Small Park Only 30 Sites' : ''; if (s !== shown) { shown = s; lab.setAttribute('aria-live', p > .985 ? 'polite' : 'off'); lab.textContent = s; }
  const e = clamp(p / .8, 0, 1); frame.style.setProperty('--up', (1 - e * e * (3 - 2 * e)).toFixed(4)); // short screens: start low on the camper, end high on the pond
  box.classList.toggle('in', p > .9); way.style.setProperty('--x', p * 100 + '%'); if (document.activeElement !== way || auto || drag) way.value = Math.round(p * 1000);
  way.setAttribute('aria-valuetext', p < .02 ? 'At the gate' : p > .985 ? 'Parked' : 'Driving through the park'); const g = want > .98 ? 'Back to the gate' : 'Drive in'; if (go.textContent !== g) go.textContent = g;
}
function loop(now) {
  raf = 0; if (!seen || document.hidden) { vid.pause(); last = 0; return; } const dt = Math.min(last ? now - last : 16, 100) / 1000; last = now;
  if (calm || !ok) p = calm || Math.abs(want - p) < dt * .5 ? want : p + Math.sign(want - p) * dt * .5;
  else if (auto && want === 1) { if (vid.paused && !vid.ended) { if (Math.abs(vid.currentTime - p * N) > .08) vid.currentTime = p * N; vid.playbackRate = .82; vid.play().catch(() => { auto = false; }); } p = vid.ended ? 1 : clamp(vid.currentTime / N, p, 1); if (p > .9975) { p = 1; vid.pause(); auto = false; } }
  else { vid.pause(); const d = want - p; p = Math.abs(d) < .002 ? want : p + d * (1 - Math.pow(.0015, dt)); if (!vid.seeking && Math.abs(vid.currentTime - p * N) > .02) vid.currentTime = clamp(p * N, .001, N - .01); }
  paint(); if (p !== want || auto) wake(); else last = 0;
}
const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
way.addEventListener('input', () => { auto = false; want = way.value / 1000; wake(); });
go.addEventListener('click', () => { if (want > .98) { auto = false; want = 0; } else { auto = true; want = 1; } paint(); wake(); });
// a sideways drag on the picture drives too; up and down always scrolls the page
stage.addEventListener('pointerdown', e => { drag = [e.clientX, p]; stage.setPointerCapture(e.pointerId); }); stage.addEventListener('pointermove', e => { if (drag && Math.abs(e.clientX - drag[0]) > 6) { auto = false; want = clamp(drag[1] + (e.clientX - drag[0]) / (box.clientWidth * .9), 0, 1); wake(); } }); for (const k of ['pointerup', 'pointercancel']) stage.addEventListener(k, () => drag = null);
let keep = 0; way.addEventListener('pointerdown', () => keep = want); way.addEventListener('pointercancel', () => { want = keep; way.value = want * 1000; wake(); });
pick(); paint(); tall.addEventListener('change', () => { pick(); paint(); });
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }, { rootMargin: '60px' }).observe(box); document.addEventListener('visibilitychange', wake);
window.__park = { set(v) { auto = false; want = v; wake(); }, get s() { return { p, want, ok, ready: A.complete && (ok || calm), kind, t: vid.currentTime }; } };
})();
(() => { const b = document.querySelector('.burger'), m = document.querySelector('#menu'), set = o => { b.setAttribute('aria-expanded', o); m.classList.toggle('open', o); };
  b.addEventListener('click', () => set(b.getAttribute('aria-expanded') !== 'true')); m.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) { set(false); b.focus(); } }); document.addEventListener('click', e => { if (!e.target.closest('.nav')) set(false); }); })();
