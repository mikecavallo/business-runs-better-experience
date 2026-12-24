(function () {
  var id = function (x) { return document.getElementById(x); }, kids = function (x) { return [].slice.call(id(x).querySelectorAll('button')); };
  var COL = [[.385, .77, .75], [.86, .89, .90], [.075, .125, .235]], HEX = ['#62c4bf', '#dfe5e8', '#7ea6dc'], hero = id('hero');
  function boat(i) {
    kids('paint').forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); }); kids('pick').forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); });
    [].forEach.call(id('pair').children, function (d, n) { d.classList.toggle('on', n === i); });
    document.documentElement.style.setProperty('--hull', HEX[i]); hero.classList.toggle('deep', i === 2); if (Hull.ok) Hull.color(COL[i]);
  }
  ['paint', 'pick'].forEach(function (g) { kids(g).forEach(function (b, i) { b.addEventListener('click', function () { boat(i); }); }); });
  if (Hull.ok) {
    var full = false; Hull.color(COL[0]);
    Hull.onshine = function (s) {
      var n = Math.min(100, Math.round(s * 100)); id('pct').textContent = n + '% buffed'; if ((n === 100) === full) return; full = n === 100;
      id('auto').textContent = full ? 'Let it chalk again' : 'Buff it for me'; id('line').textContent = full ? 'There is the marina. This hull is drawn. The real ones are below.' : 'Oxidation turns gel coat to chalk. Go ahead, buff it.';
    };
    id('auto').addEventListener('click', function () { if (full) Hull.reset(); else Hull.auto(); });
    id('hull').addEventListener('keydown', function (e) { var k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (k) { e.preventDefault(); Hull.nudge(k[0], k[1]); } });
  }
  // the year: a tide line, a mark for each wash, a sun for each quarterly polish
  var svg = id('year'), M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], monthly = false;
  function year() {
    var small = innerWidth < 861, w = small ? 350 : 1200, rows = small ? 4 : 1, h = small ? 112 : 210, out = '', y = function (x, r) { return r * h + (small ? 58 : 108) - Math.sin(x / w * Math.PI * (small ? 2 : 8)) * (small ? 9 : 22); };
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + rows * h);
    for (var r = 0; r < rows; r++) { var d = ''; for (var x = 0; x <= w; x += 6) d += (x ? 'L' : 'M') + x + ' ' + y(x, r).toFixed(1); out += '<path d="' + d + '"/>'; }
    var pos = function (t) { var a = t * rows, r = Math.min(rows - 1, Math.floor(a)), x = (a - r) * w; return [x, y(x, r)]; };
    for (var q = 0; q < 4; q++) { var c = pos((q + .5) / 4 + .0001); out += '<circle class="q" cx="' + c[0].toFixed(1) + '" cy="' + (c[1] - (small ? 32 : 58)).toFixed(1) + '" r="' + (small ? 12 : 20) + '"/>'; }
    for (var i = 0; i < 26; i++) { var p = pos((i + .5) / 26); out += '<circle class="w b" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (small ? 5 : 6.5) + '"/>'; }
    for (i = 0; i < 12; i++) { p = pos((i + .5) / 12); out += '<circle class="w m" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (small ? 5 : 6.5) + '"/>'; }
    for (i = 0; i < 12; i++) { var a = (i + .5) / 12 * rows, rr = Math.floor(a); out += '<text x="' + ((a - rr) * w).toFixed(1) + '" y="' + (rr * h + (small ? 96 : 188)) + '">' + M[i] + '</text>'; }
    svg.innerHTML = out; plan();
  }
  function plan() { [].forEach.call(svg.querySelectorAll('.w'), function (c, i) { c.style.transitionDelay = (i % 26) * 12 + 'ms'; c.classList.toggle('off', c.classList.contains('m') !== monthly); }); id('count').textContent = monthly ? '12 washes' : '26 washes'; }
  kids('seg').forEach(function (b, i) { b.addEventListener('click', function () { monthly = i === 1; kids('seg').forEach(function (z, n) { z.setAttribute('aria-pressed', n === i); }); id('seg').classList.toggle('m', monthly); plan(); }); });
  var was; addEventListener('resize', function () { var s = innerWidth < 861; if (s !== was) { was = s; year(); } }); was = innerWidth < 861; year();
  id('form').addEventListener('submit', function (e) { e.preventDefault(); id('sent').textContent = 'This is a design preview. Please contact Attention 2 Details at 910-520-2919.'; });
})();
