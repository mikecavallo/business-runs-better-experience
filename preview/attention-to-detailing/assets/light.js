/* The inspection light: one WebGL quad that relights the shop's own photo.
   Mask: red = glass, green = paint, blue = wheels. Lighting only; the car itself is never altered. */
(function () {
  var stage = document.getElementById('stage'), cv = document.getElementById('gl');
  var AR = 1310 / 2223, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // light position, camera centre and push-in for each service
  var SPOT = {
    film:    { l: [.105, .43], c: [.20, .66], z: 1.36 },
    coating: { l: [.47, .52],  c: [.46, .62], z: 1.18 },
    tint:    { l: [.55, .34],  c: [.55, .40], z: 1.42 },
    detail:  { l: [.70, .77],  c: [.66, .70], z: 1.36 }
  };
  var ORDER = ['film', 'coating', 'tint', 'detail'];
  // the walk along the car on phones: pan position, light position
  var WALK = [[.10, .105, .45], [.40, .42, .52], [.58, .56, .36], [.74, .70, .76]];
  var gl = null, U = {}, W = 0, H = 0, raf = 0, last = 0, seen = true, ready = false;
  var now = { x: .5, y: .45, z: 1, lx: -.1, ly: .45, i: 0, w: [0, 0, 0, 0] };
  var to = { x: .5, y: .45, z: 1, lx: .52, ly: .5, i: 1, w: [0, 0, 0, 0] };
  var ease = 5, on = null, phone = false, api = window.Light = { onpick: null, onhover: null, pick: pick, order: ORDER };

  var VS = 'attribute vec2 a;varying vec2 q;void main(){q=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
  var FS = 'precision highp float;varying vec2 q;uniform sampler2D P,M;uniform vec4 V,R;uniform vec3 L;' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
    'void main(){vec2 u=V.xy+vec2(q.x,1.-q.y)*V.zw;vec3 c=pow(texture2D(P,u).rgb,vec3(2.2));vec3 m=texture2D(M,u).rgb;' +
    'float X=u.x*100.,Y=u.y*58.93,k=Y-30.;float fr=1.-smoothstep(-.25,.25,X-(17.4+k*k*(k<0.?.044:.0155)));' +
    'float car=clamp(m.r+m.g+m.b,0.,1.);' +
    'vec2 d=(u-L.xy)*vec2(1.,.5893);d.x+=d.y*.22;' +
    'float t=length(vec2(d.x,max(abs(d.y)-.055,0.)));float f=1./(1.+pow(t/.15,2.));f*=f;' +
    // the tube seen in the paint: it bends over the shoulder and sill lines
    'float b=.013*sin((Y-26.)*.17);float g=smoothstep(.15,.0,abs(d.y));' +
    'float s=(.42*exp(-pow((d.x+b)/.019,2.))+.40*exp(-pow((d.x+b)/.0032,2.)))*g;' +
    's*=m.g*.55+m.r*.10;' +
    'float any=clamp(R.x+R.y+R.z+R.w,0.,1.);' +
    'float sel=R.x*m.g*fr+R.y*m.g+R.z*m.r+R.w*m.b;' +
    'float lit=L.z*(f*3.1+.17);' +
    'float e=mix(lit,lit*.20+sel*(1.7+1.5*f),any);' +
    'float gain=mix(.30,1.,car)+m.r*1.1+m.b*1.5;' +
    'vec3 o=c*e*gain+vec3(.80,.93,1.)*s*L.z*mix(1.,.15+sel,any)*(.35+c.b*2.2);' +
    'o=1.-exp(-o*1.9);o=pow(o,vec3(1./2.2));o+=(h(gl_FragCoord.xy)-.5)/160.;gl_FragColor=vec4(o,1.);}';

  function img(src, cb) { var i = new Image(); i.onload = function () { cb(i); }; i.src = src; }
  function tex(n, im) {
    var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (p) { gl.texParameteri(gl.TEXTURE_2D, p[0], p[1]); });
  }
  function start(photo, mask) {
    gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return;
    var pr = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (s) { var o = gl.createShader(s[0]); gl.shaderSource(o, s[1]); gl.compileShader(o); gl.attachShader(pr, o); });
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; return; }
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    ['P', 'M', 'V', 'R', 'L'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
    tex(0, photo); tex(1, mask); gl.uniform1i(U.P, 0); gl.uniform1i(U.M, 1);
    ready = true; size(); if (phone) walk(1.35, true); if (calm) snap(); else { now.lx = phone ? .1 : -.06; ease = 1.7; }
    cv.classList.add('on'); go();
    setTimeout(function () { ease = 5; }, 1600);
  }
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); ready = false; cv.classList.remove('on'); });

  function size() {
    var r = stage.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, r.width < 861 ? 2 : 1.5);
    phone = r.width < 861; W = r.width; H = r.height; cv.width = Math.round(W * d); cv.height = Math.round(H * d);
    if (gl) gl.viewport(0, 0, cv.width, cv.height); view(); go();
  }
  // visible part of the photo, in photo units
  function box(s) {
    var over = phone ? 1.16 : 1.0, pw = Math.max(W, H / AR) * over * s.z, w = W / pw, h = H / (pw * AR);
    return [Math.min(1 - w, Math.max(0, s.x - w / 2)), Math.min(1 - h, Math.max(0, s.y - h / 2)), w, h];
  }
  function view() {
    if (phone) { to.z = on ? 1.1 : 1; to.y = on === 'detail' ? .68 : .5; }
    else if (on) { var s = SPOT[on]; to.x = s.c[0]; to.y = s.c[1]; to.z = s.z; }
    else { to.x = .5; to.y = .62; to.z = 1; }
  }
  function snap() { ['x', 'y', 'z', 'lx', 'ly', 'i'].forEach(function (k) { now[k] = to[k]; }); now.w = to.w.slice(); }
  function draw() {
    var v = box(now); gl.uniform4f(U.V, v[0], v[1], v[2], v[3]);
    gl.uniform4f(U.R, now.w[0], now.w[1], now.w[2], now.w[3]); gl.uniform3f(U.L, now.lx, now.ly, now.i);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function go() { if (!raf && ready && seen) { last = 0; raf = requestAnimationFrame(tick); } }
  function tick(t) {
    raf = 0; if (!ready || !seen) return;
    var dt = last ? Math.min(.05, (t - last) / 1000) : .016, move = 0; last = t;
    function step(o, p, k, r) { var a = 1 - Math.exp(-r * dt), g = p[k] - o[k]; o[k] += g * a; if (Math.abs(g) > .0006) move = 1; else o[k] = p[k]; }
    if (calm) snap(); else {
      step(now, to, 'x', 4.5); step(now, to, 'y', 4.5); step(now, to, 'z', 4.5); step(now, to, 'i', 3);
      step(now, to, 'lx', ease * 1.8); step(now, to, 'ly', ease * 1.8);
      for (var n = 0; n < 4; n++) step(now.w, to.w, n, 7);
    }
    draw(); if (move) raf = requestAnimationFrame(tick);
  }

  function pick(name, quiet) {
    on = name; to.w = ORDER.map(function (o) { return o === name ? 1 : 0; });
    if (name) { if (phone) walk(ORDER.indexOf(name)); else { to.lx = SPOT[name].l[0]; to.ly = SPOT[name].l[1]; } }
    else if (!phone) { to.lx = .52; to.ly = .5; }
    view(); go(); if (!quiet && api.onpick) api.onpick(name);
  }

  // phone: one number from 0 (nose) to 3 (rear wheel) moves camera and light together
  var pos = 1.35;
  function walk(p) {
    pos = Math.max(0, Math.min(3, p)); var i = Math.min(2, Math.floor(pos)), f = pos - i, a = WALK[i], b = WALK[i + 1];
    to.x = a[0] + (b[0] - a[0]) * f; to.lx = a[1] + (b[1] - a[1]) * f; to.ly = a[2] + (b[2] - a[2]) * f;
  }

  // which part is under this point: read from the same mask that draws the light
  var hit = null;
  function mapHits(im) { var c = document.createElement('canvas'); c.width = im.width; c.height = im.height; var g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); hit = g.getImageData(0, 0, c.width, c.height); }
  function part(x, y) {
    if (hit && x >= 0 && x < 1 && y >= 0 && y < 1) {
      var i = (Math.floor(y * hit.height) * hit.width + Math.floor(x * hit.width)) * 4, r = hit.data[i], g = hit.data[i + 1], b = hit.data[i + 2];
      if (Math.max(r, g, b) > 90) return b > r && b > g ? 'detail' : r > g ? 'tint' : x * 100 < 18.4 ? 'film' : 'coating';
    }
    return near(x, y);
  }
  // mirror, lamps and other gaps in the mask still belong to the car
  function near(x, y) {
    var X = x * 100, Y = y * 58.93, e = function (cx, cy, rx, ry) { return Math.pow((X - cx) / rx, 2) + Math.pow((Y - cy) / ry, 2) < 1; };
    if (e(9.4, 34.3, 5.8, 6.9) || e(70.3, 45.6, 10.7, 10.1)) return 'detail';
    if (X > 25 && X < 84 && Y < 23 + (X - 25) * .055 && Y > (X < 39 ? 23 - (X - 23) * .52 : X < 63 ? 15 + (X - 39) * .06 : 16.5 + (X - 63) * .44)) return 'tint';
    if (X > 2 && X < 18.5 && Y > 25 - X * .3 && Y < 39) return 'film';
    if (X >= 18.5 && X < 97 && Y > 13 && Y < 40 + (X - 20) * .16 && Y > (X < 39 ? 23.5 - (X - 21) * .55 : X > 81 ? 15 + (X - 81) * .75 : 12)) return 'coating';
    return null;
  }
  function at(e) { var r = stage.getBoundingClientRect(), v = box(now); return [v[0] + (e.clientX - r.left) / r.width * v[2], v[1] + (e.clientY - r.top) / r.height * v[3]]; }

  var hero = document.getElementById('top'), drag = null, used = false;
  function use() { if (!used) { used = true; stage.classList.add('used'); } }
  hero.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse' || phone || !ready) return;
    var p = at(e); to.lx = p[0]; to.ly = p[1]; ease = 5; go();
    var over = e.target === cv ? part(p[0], p[1]) : null; if (over) use();
    if (api.onhover) api.onhover(over, e);
  });
  hero.addEventListener('pointerleave', function () { if (api.onhover) api.onhover(null); if (on && !phone) { to.lx = SPOT[on].l[0]; to.ly = SPOT[on].l[1]; go(); } });
  cv.addEventListener('pointerdown', function (e) {
    if (!e.isPrimary) return; drag = { x: e.clientX, p: pos, t: e.timeStamp, moved: 0, id: e.pointerId };
  });
  cv.addEventListener('pointermove', function (e) {
    if (!drag || !phone || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 6) return;
    if (!drag.moved) { drag.moved = 1; cv.setPointerCapture(e.pointerId); use(); if (on) pick(null); }
    var p = drag.p - dx / (W * .42); if (p < 0) p *= .3; if (p > 3) p = 3 + (p - 3) * .3;
    walk(p); drag.v = dx / Math.max(1, e.timeStamp - drag.t); go();
    if (api.onhover) api.onhover(ORDER[Math.round(pos)]);
  });
  function end(e) {
    if (!drag || e.pointerId !== drag.id) return; var d = drag; drag = null;
    if (d.moved) { var s = Math.round(pos - (Math.abs(d.v) > .45 ? (d.v > 0 ? .5 : -.5) : 0)); pick(ORDER[Math.max(0, Math.min(3, s))]); return; }
    if (e.type === 'pointercancel') return;
    var p = at(e), n = part(p[0], p[1]); use(); if (n !== on) pick(n);
  }
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);

  new IntersectionObserver(function (en) { seen = en[0].isIntersecting; go(); }).observe(stage);
  new ResizeObserver(function () { size(); if (on) pick(on, true); else if (phone) walk(pos); }).observe(stage);
  img(CAR.p, function (p) { img(CAR.m, function (m) { try { start(p, m); mapHits(m); } catch (x) { ready = false; } }); });
})();
