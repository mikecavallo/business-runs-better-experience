(function () {
  var $ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); }, id = function (x) { return document.getElementById(x); };
  var NAMES = { film: 'Paint protection film', coating: 'Ceramic coating', tint: 'Window tint', detail: 'Full detail' };
  var btns = $('#pick button'), says = $('#say>div'), tag = id('tag'), stage = id('stage');

  // the light: buttons, car and captions share one state
  Light.onpick = function (k) {
    tag.classList.remove('on');
    btns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === k); b.classList.remove('near'); });
    says.forEach(function (d) { d.classList.toggle('on', d.dataset.k === (k || '')); });
  };
  Light.onhover = function (k, e) {
    btns.forEach(function (b) { b.classList.toggle('near', b.dataset.k === k && b.getAttribute('aria-pressed') !== 'true'); });
    tag.classList.toggle('on', !!(k && e)); if (k && e) { var r = stage.getBoundingClientRect(); tag.textContent = NAMES[k]; tag.style.transform = 'translate(' + Math.min(r.width - 190, e.clientX - r.left + 18) + 'px,' + (e.clientY - r.top + 16) + 'px)'; }
    stage.style.cursor = k && e ? 'pointer' : '';
  };
  // Escape resets the car, unless that same key press just closed the photo viewer
  var shutAt = -1e4; id('dlg').addEventListener('cancel', function () { shutAt = performance.now(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !id('dlg').open && performance.now() - shutAt > 250) Light.pick(null); });
  btns.forEach(function (b, i) {
    b.addEventListener('click', function () { stage.classList.add('used'); Light.pick(b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.k); });
    b.addEventListener('keydown', function (e) {
      var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
      e.preventDefault(); var n = btns[(i + d + 4) % 4]; n.focus(); stage.classList.add('used'); Light.pick(n.dataset.k);
    });
  });

  // guided price: every number is from the shop's own published list
  var CARS = ['Sedan or hatch', 'Small SUV, crossover or wagon', 'Large SUV, truck or van'];
  var B_EXT = ['Safe hand wash', 'Paint protection for 2 to 3 months', 'Wheels and tires cleaned, tires dressed'];
  var B_INT = ['Thorough vacuum, windows cleaned', 'Compressed air for tight areas', 'Seats, dash, console and doors wiped down'];
  var M_EXT = ['Hand wash and bug removal', 'Clay bar, tar and iron decontamination', 'Paint sealant for up to 6 months', 'Door jambs and exterior windows'];
  var M_INT = ['Vents and surfaces steam cleaned', 'Seats deep cleaned, leather conditioned', 'Headliner deep cleaned', 'Vacuum, windows and tight areas'];
  var DATA = {
    full: { n: 'Inside and out', l: [
      ['Beginner', [250, 280, 400], ['2 to 4 hours', '2.5 to 4.5 hours', '3 to 5 hours'], ['Safe hand wash', 'Paint protection for 2 to 3 months', 'Wheels, tires and windows cleaned', 'Vacuum and full interior wipe-down']],
      ['Intermediate', [580, 850, 1200], ['3 to 4 hours', '3.5 to 4.5 hours', '4 to 5 hours'], ['Clay bar, tar and iron decontamination', 'Paint sealant for up to 6 months', 'Interior steam cleaned, headliner included', 'Seats deep cleaned, leather conditioned']],
      ['PRO', [1470, 1720, 2170], ['15 to 22 hours', '16 to 23 hours', '16 to 25 hours'], ['Enhancement polish for gloss', 'Ceramic protection for 1 year or more', 'Carpet and seat stains extracted', 'Ozone treatment for odors']]] },
    ext: { n: 'Exterior', l: [
      ['Beginner', [125, 140, 200], ['1 to 2 hours', '1.5 to 2.5 hours', '1.5 to 2.5 hours'], B_EXT],
      ['Intermediate', [290, 350, 425], ['2 to 4 hours', '2 to 4 hours', '2 to 4 hours'], M_EXT]] },
    int: { n: 'Interior', l: [
      ['Beginner', [125, 140, 200], ['1 to 2 hours', '1.5 to 2.5 hours', '2 to 3 hours'], B_INT],
      ['Intermediate', [290, 350, 425], ['3 to 3.5 hours', '3 to 4 hours', '3 to 4.5 hours'], M_INT],
      ['PRO', [520, 565, 770], ['5 to 6 hours', '5.5 to 6.5 hours', '7 to 8 hours'], ['Everything in Intermediate', 'Carpet and seat stains extracted', 'Ozone treatment for odors']]] },
    coating: { n: 'Ceramic coating', l: [
      ['Multi-stage correction', [1700, 2000, 2400], ['2 to 3 days', '2 to 3 days', '2 to 3 days'], ['Multi-stage paint correction', 'Armour PRO Quartz, up to 5 years with proper maintenance', 'Glass coating and trim protection', '$100 deposit to book, non-refundable']]] },
    tint: { n: 'Window tint', l: [
      ['Carbon Ceramic', [360, 360, 360], ['', '', 'Starting price for trucks. Large SUVs and minivans from $420'], ['Kepler Carbon Ceramic film', 'Front two windows only, $150']],
      ['Ceramic IR Plus', [510, 510, 510], ['', '', 'Starting price for trucks. Large SUVs and minivans from $570'], ['Rejects up to 98% of infrared heat', 'Shades of 5, 20, 35, 50 and 70%', 'Lifetime warranty', 'Front two windows only, $180']]] }
  };
  var car = 0, svc = 'full', lvl = 0, num = id('num'), shown = '';
  function val(n) { return (document.querySelector('input[name=' + n + ']:checked') || {}).value; }
  function digits(n) {
    var t = '$' + n.toLocaleString('en-US');
    if (t.replace(/\d/g, '0') !== shown) {
      shown = t.replace(/\d/g, '0');
      num.innerHTML = t.split('').map(function (c) { return /\d/.test(c) ? '<i><u>' + '0123456789'.split('').map(function (d) { return '<em>' + d + '</em>'; }).join('') + '</u></i>' : '<span>' + c + '</span>'; }).join('');
      num.offsetWidth;
    }
    var ds = t.replace(/\D/g, ''); $('u', num).forEach(function (u, i) { u.style.transform = 'translateY(-' + ds[i] * 10 + '%)'; });
  }
  function levels() {
    id('lvls').innerHTML = DATA[svc].l.map(function (l, i) { return '<label><input type="radio" name="lvl" value="' + i + '"' + (i === lvl ? ' checked' : '') + '><span>' + l[0] + '</span></label>'; }).join('');
    id('lvl').querySelector('legend').textContent = svc === 'tint' ? 'Film' : svc === 'coating' ? 'Package' : 'Level';
  }
  var timer;
  function price(first) {
    var l = DATA[svc].l[lvl], inc = id('inc');
    digits(l[1][car]);
    id('what').textContent = DATA[svc].n + ', ' + (svc === 'coating' ? 'with correction' : l[0]);
    id('time').textContent = l[2][car] ? (svc === 'tint' ? l[2][car] : 'Starting price. About ' + l[2][car]) : 'Starting price, full vehicle';
    id('live').textContent = first ? '' : id('what').textContent + ', from $' + l[1][car].toLocaleString('en-US');
    var html = l[3].map(function (x) { return '<li>' + x + '</li>'; }).join('');
    if (first) { id('list').innerHTML = html; return; }
    if (id('list').innerHTML === html) return;
    inc.classList.add('out'); clearTimeout(timer); timer = setTimeout(function () { id('list').innerHTML = html; inc.classList.remove('out'); }, 160);
  }
  function setSvc(s) { svc = s; lvl = 0; levels(); price(); }
  id('prices').addEventListener('change', function (e) {
    var t = e.target; if (t.name === 'car') { car = +t.value; price(); } else if (t.name === 'svc') setSvc(t.value); else { lvl = +t.value; price(); }
  });
  levels(); price(true);
  $('[data-svc]').forEach(function (a) { a.addEventListener('click', function () { document.querySelector('input[name=svc][value=' + a.dataset.svc + ']').checked = true; setSvc(a.dataset.svc); }); });
  id('use').addEventListener('click', function () {
    var l = DATA[svc].l[lvl]; id('msg').value = 'Vehicle: ' + CARS[car] + '\nService: ' + DATA[svc].n + ', ' + l[0] + ' (from $' + l[1][car].toLocaleString('en-US') + ')\nYear, make and model: ';
    setTimeout(function () { id('f').querySelector('input').focus({ preventScroll: true }); }, calm ? 0 : 700);
  });

  // shop photos
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PICS = [
    ['s-polish', 1500, 844, 'Machine polishing', '16/10'], ['s-seal', 1000, 1500, 'Cleaning out a window seal', '3/4'],
    ['s-wheel', 1400, 933, 'Wheels scrubbed clean by hand', '3/2'], ['s-steam', 1400, 933, 'Steam cleaning', '3/2'],
    ['s-door', 1500, 844, 'Brushing out a fuel door', '16/10'], ['s-integra', 720, 1280, '2024 Acura Integra Type S, in for film and paint correction', '3/4']];
  var strip = id('strip'), reel = id('reel'), dlg = id('dlg'), cur = 0;
  strip.innerHTML = PICS.map(function (p, i) { return '<button style="--r:' + p[4] + '" data-i="' + i + '" aria-label="Open photo: ' + p[3] + '"><img src="assets/' + p[0] + '.webp" width="' + p[1] + '" height="' + p[2] + '" alt="" loading="lazy" draggable="false"></button>'; }).join('');
  reel.innerHTML = PICS.map(function (p) { return '<figure><img src="assets/' + p[0] + '.webp" width="' + p[1] + '" height="' + p[2] + '" alt="' + p[3] + '" loading="lazy"></figure>'; }).join('');
  function label() { id('cap').textContent = PICS[cur][3]; id('prev').disabled = !cur; id('next').disabled = cur === PICS.length - 1; }
  function show(i, jump) { cur = Math.max(0, Math.min(PICS.length - 1, i)); reel.scrollTo({ left: cur * reel.clientWidth, behavior: jump || calm ? 'instant' : 'smooth' }); label(); }
  var sd = null, dragged = false;
  strip.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && !e.button) { sd = { x: e.clientX, s: strip.scrollLeft }; dragged = false; } });
  addEventListener('pointermove', function (e) { if (!sd) return; var d = e.clientX - sd.x; if (Math.abs(d) > 5) { dragged = true; strip.classList.add('drag'); } if (dragged) strip.scrollLeft = sd.s - d; });
  addEventListener('pointerup', function () { if (sd) { sd = null; setTimeout(function () { strip.classList.remove('drag'); dragged = false; }, 0); } });
  strip.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || dragged) return; dlg.showModal(); document.documentElement.style.overflow = 'hidden'; show(+b.dataset.i, true); });
  dlg.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
  id('shut').addEventListener('click', function () { dlg.close(); });
  id('prev').addEventListener('click', function () { show(cur - 1); }); id('next').addEventListener('click', function () { show(cur + 1); });
  dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1, true); } if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1, true); } });
  var st; reel.addEventListener('scroll', function () { clearTimeout(st); st = setTimeout(function () { cur = Math.round(reel.scrollLeft / reel.clientWidth); label(); }, 90); }, { passive: true });

  id('f').addEventListener('submit', function (e) { e.preventDefault(); id('n').hidden = false; });

})();
