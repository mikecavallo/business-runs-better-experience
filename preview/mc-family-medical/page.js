/* Below the doorstep: the clock line, sun on the name plates, the paper roll, and the form that only previews. */
(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion: reduce)'), $ = function (i) { return document.getElementById(i); };
  // today's row and the time in Charlotte
  try {
    var f = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (p) { f[p.type] = p.value; });
    Array.prototype.forEach.call(document.querySelectorAll('.d'), function (d) { if (d.firstChild.textContent !== f.weekday) return; d.classList.add('now'); var s = document.createElement('s'); s.style.left = (+f.hour * 60 + +f.minute) / 14.4 + '%'; d.lastChild.appendChild(s); });
  } catch (e) { /* the chart is complete without it */ }
  // the glint crosses the plates with the pointer, or with the scroll on a phone
  var wall = $('providers'), plates = wall.querySelectorAll('.plate'), px = null, due = 0;
  function glint() { due = 0; var H = innerHeight, b = wall.getBoundingClientRect(); if (b.bottom < 0 || b.top > H) return; var x = px === null ? innerWidth * (1.15 - 1.3 * (b.top + b.height * .5) / H) : px; for (var i = 0; i < plates.length; i++) { var r = plates[i].getBoundingClientRect(); plates[i].style.setProperty('--sun', Math.max(-60, Math.min(160, (x - r.left) / r.width * 100)).toFixed(1) + '%'); } }
  function ask() { if (!due && !calm.matches) due = requestAnimationFrame(glint); }
  wall.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { px = e.clientX; ask(); } }); addEventListener('scroll', ask, { passive: true });
  // a fresh sheet: the used one goes off the foot of the table while the roll turns
  var lay = $('lay'), sheet = $('sheet'), skin = $('rollskin'), busy = false, turn = 0;
  $('fresh').addEventListener('click', function () {
    if (busy || calm.matches || !sheet.animate) return; busy = true;
    var old = sheet.cloneNode(true), h = sheet.offsetHeight + 40, o = { duration: 1700, easing: 'cubic-bezier(.45,.05,.25,1)' }; old.removeAttribute('id'); old.setAttribute('aria-hidden', 'true'); old.classList.add('old'); lay.appendChild(old);
    old.animate([{ transform: 'none' }, { transform: 'translateY(' + h * 1.25 + 'px)' }], o);
    skin.animate([{ backgroundPositionY: turn + 'px' }, { backgroundPositionY: turn + h + 'px' }], o); turn = (turn + h) % 4000; skin.style.backgroundPositionY = turn + 'px';
    sheet.animate([{ transform: 'translateY(' + -h + 'px)' }, { transform: 'none' }], o).onfinish = function () { old.remove(); busy = false; };
  });
  $('form').addEventListener('submit', function (e) { e.preventDefault(); $('fm').textContent = 'This is a design preview. Please contact MC Family Medical at 704-921-1000.'; });
}());
