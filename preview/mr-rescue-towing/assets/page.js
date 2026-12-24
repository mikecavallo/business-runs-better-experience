(function () {
  var id = function (x) { return document.getElementById(x); }, $ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  // plate, their service, what to tell them, how it reads in the call sentence
  var JOBS = [
    ['tire', 'Flat tire', 'Tire change', 'Tell us if you have a spare, and the nearest landmark.', 'I have a flat tire'],
    ['battery', 'Dead battery', 'Jump start', 'Tell us what you drive, and where it is parked.', 'my battery is dead'],
    ['lock', 'Locked out', 'Lockout help', 'Tell us the make and model, and where you are standing.', 'I am locked out'],
    ['fuel', 'Out of fuel', 'Fuel delivery', 'Tell us gas or diesel, and the nearest landmark.', 'I am out of fuel'],
    ['ditch', 'Off the road', 'Winch and recovery', 'Tell us how far off the road you are, and what you drive.', 'I am off the road'],
    ['wreck', 'In a wreck', 'Accident towing', 'If anyone is hurt, call 911 first. Then call us.', 'I have been in an accident'],
    ['tow', 'Needs a tow', 'Flatbed tow', 'Tell us what you drive, and where it needs to go.', 'I need a tow']];
  id('plates').innerHTML = JOBS.map(function (j) { return '<button data-k="' + j[0] + '" aria-pressed="false">' + j[1] + '</button>'; }).join('');
  id('say').insertAdjacentHTML('beforeend', JOBS.map(function (j) { return '<div data-k="' + j[0] + '"><h2 class="big">' + j[2] + '</h2><p>' + j[3] + '</p><a class="call" href="tel:+19104718034">Call 910-471-8034</a></div>'; }).join(''));
  Hook.onhook = function (k) {
    $('#say>div').forEach(function (d) { d.classList.toggle('on', d.dataset.k === k); });
    $('#plates button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === k); });
  };
  $('#plates button').forEach(function (b) { b.addEventListener('click', function () { Hook.fetch(b); }); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') Hook.drop(); });

  // sentence: the hooked problem fills itself in, and each blank is as wide as its words
  var job = id('f-job'), ruler = id('ruler'), blanks = [job, id('f-car'), id('f-near')];
  job.innerHTML = JOBS.map(function (j) { return '<option value="' + j[0] + '">' + j[4] + '</option>'; }).join('');
  function fit(el) {
    el.style.fontSize = ''; var base = parseFloat(getComputedStyle(el.closest('.line')).fontSize), room = el.closest('.line').clientWidth - base * .4;
    ruler.style.fontSize = base + 'px'; ruler.textContent = el === job ? job.options[job.selectedIndex].text : el.value || el.placeholder;
    var want = ruler.getBoundingClientRect().width + base * .1 + 1; if (want > room) el.style.fontSize = Math.max(.5, room / want) + 'em';
    el.style.width = Math.ceil(Math.min(want, room)) + 'px';
  }
  function fitAll() { blanks.forEach(fit); }
  blanks.forEach(function (el) { el.addEventListener('input', function () { fit(el); }); });
  addEventListener('resize', fitAll); if (document.fonts) document.fonts.ready.then(fitAll); fitAll();
  var shown = Hook.onhook; Hook.onhook = function (k) { shown(k); if (k) { job.value = k; fit(job); } };

  // what we carry
  var strip = id('strip'), names = $('#names button'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, at = 0;
  function go(i) { var f = strip.children[Math.max(0, Math.min(2, i))]; strip.scrollTo({ left: f.offsetLeft - strip.children[0].offsetLeft, behavior: calm ? 'auto' : 'smooth' }); }
  names.forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); });
  strip.addEventListener('scroll', function () { var w = strip.children[1].offsetLeft - strip.children[0].offsetLeft, end = strip.scrollLeft + strip.clientWidth > strip.scrollWidth - 4; at = end ? 2 : Math.round(strip.scrollLeft / w); names.forEach(function (b, i) { b.setAttribute('aria-pressed', i === at); }); }, { passive: true });
  strip.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(at + (e.key === 'ArrowRight' ? 1 : -1)); } });

  id('form').addEventListener('submit', function (e) { e.preventDefault(); id('sent').textContent = 'This is a design preview. Please contact Mr. Rescue Towing at 910-471-8034.'; });

})();
