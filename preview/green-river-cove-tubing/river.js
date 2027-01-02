// The river: a picture drawn for this page (not a map), with real moving water over it. One unit is about two and a half feet wide on screen terms; the strip is 64 x 11.
(() => {
const L = 64, H = 11, $ = s => document.querySelector(s);
const box = $('.river'), cv = $('#river'), ctx = cv.getContext('2d', { alpha: false });
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const ROCKS = [[7.2, 0.777, 0.42], [10.2, -1.887, 0.5], [13.1, -0.327, 0.36], [13.9, 0.051, 0.28], [17.4, -2.538, 0.55], [20.6, -0.352, 0.5], [21.5, -4.156, 0.44], [24.7, -0.954, 0.42], [25.5, -0.33, 0.3], [28.8, -2.1, 0.6], [31.6, 0.064, 0.48], [34.6, -0.8, 0.52], [35.4, -1.332, 0.3], [38.6, 1.45, 0.5], [40.6, -1.972, 0.46], [43.6, -1.196, 0.56], [46.2, -3.497, 0.5], [47.2, -0.839, 0.4], [50.4, -2.121, 0.45], [53.0, 0.082, 0.52], [56, -3.017, 0.5], [60, 0.332, 0.45], [3.4, -2.738, 0.5]];
const yc = x => -1.15 + .75 * Math.sin(x * .21 + .6) + .38 * Math.sin(x * .47 + 2) + .12 * Math.sin(x * 1.1);
const hw = x => 2.35 + .35 * Math.sin(x * .33 + 1) + .16 * Math.sin(x * .9 + .4);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const FACTS = [ // word for word from their Rules and FAQ pages
  'Children must be 42 inches tall to tube. There are no exceptions.',
  'This is NOT a lazy river, we have class 1 and 2 rapids.',
  'We recommend shoes and sunscreen.',
  'We ask if life jackets are needed to please bring your own.',
  'We recommend not taking anything you can’t afford to lose.',
  'Alcohol is not allowed on the Green River.',
  'Our rates are $15.00 flat rate. Cash Only.'];
const WAIT = [[13.5, -.15], [20.2, -.1], [27.3, .45], [34.2, .42], [42.4, -.1], [50.6, .42]];
let START = 6.2;
const END = 60.5, R = .62;
let W = 0, HH = 0, dpr = 1, vert = false, k = 80, camX = 0, camY = 0, q = 1;
let base = null, data = null, body = null, detail = null, gl = null, G = {}, glc = null, ready = false;
let mode = 'idle', lead, wait, tail, trail, target = null, keys = 0, last = 0, t = 0, raf = 0, seen = true, got = 1, bits = [], slow = 0, frames = 0, bump = 0, slide = 1, lite = false, tag = 1, since = 0, early = false;

const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
function reset() {
  lead = { x: START, y: yc(START) + .1, vx: 0, vy: 0, a: .4, va: .1 };
  wait = WAIT.map(([x, o], i) => ({ x, y: yc(x) + o * hw(x), a: i * 1.3, i: i + 1, on: false }));
  tail = []; trail = []; got = 1; target = null;
  for (let i = 0; i < 400; i++) trail.push([START - i * .03, yc(START - i * .03) + .1]);
}
function size() {
  W = box.clientWidth; HH = box.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2);
  vert = W < 760 || (W < 1100 && W < HH);
  k = vert ? W / 7.3 : Math.max(HH / 9.7, W / 19);
  START = vert ? 8.6 : 6.2; if (mode === 'idle' && lead) lead.x = START;
  cv.width = Math.round(W * dpr); cv.height = Math.round(HH * dpr);
  cam(1);
}
function cam(f) {
  if (!lead) return;
  const ahead = vert ? HH * (mode === 'idle' ? .62 : .34) : W * (mode === 'idle' ? .44 : .3);
  const view = (vert ? HH : W) / k;
  camX = lerp(camX, clamp(lead.x - ahead / k, 0, L - view), f);
  camY = vert ? lerp(camY, clamp(yc(lead.x), -1.75, 1.75), f) : 0;
}
const SX = (x, y) => vert ? W / 2 + (y - camY) * k : (x - camX) * k;
const SY = (x, y) => vert ? (x - camX) * k : (5.5 - y) * k;
const toWorld = (px, py) => vert ? [camX + py / k, camY + (px - W / 2) / k] : [camX + px / k, 5.5 - py / k];

const FS = `precision highp float;uniform sampler2D B,D;uniform vec2 R;uniform float K,T,V,Q;uniform vec2 C;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 uv(vec2 w){return vec2(w.x/64.,.5-w.y/11.);}
void main(){vec2 s=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
vec2 w=V>.5?vec2(C.x+s.y/K,C.y+(s.x-R.x*.5)/K):vec2(C.x+s.x/K,5.5-s.y/K);
vec3 c=texture2D(B,uv(w)).rgb;vec3 d=texture2D(D,uv(w)).rgb;
if(d.g>.08){float sl=.1575*cos(w.x*.21+.6)+.1786*cos(w.x*.47+2.);vec2 dir=vec2(1.,sl);
float v=w.y-(-1.15+.75*sin(w.x*.21+.6)+.38*sin(w.x*.47+2.));
vec2 f=vec2(w.x-T*1.25,v);if(Q>.5)f*=.62;float a=n(f*vec2(1.7,5.))-.5,b=n(f*vec2(3.9,11.)+7.)-.5;float e=n(vec2(w.x-T*.8,v)*vec2(1.1,2.6)+3.)-.5;
if(Q<.5){vec2 o=vec2(a*.5+b*.4,b+e*.7)*.085;vec2 u2=uv(w+o);if(texture2D(D,u2).g>.6)c=texture2D(B,u2).rgb;}
float lt=mix(.34,1.,smoothstep(.45,.86,d.b));
c*=1.+(a*.24+b*.20)*(.5+.5*lt);
float ph=T*.55+n(w*.8)*1.;float p0=fract(ph),p1=fract(ph+.5),m=abs(2.*p0-1.);
vec2 j=vec2(a,b)*.10;float fo=mix(texture2D(D,uv(w-dir*(p0-.5)*.95+j)).r,texture2D(D,uv(w-dir*(p1-.5)*.95+j)).r,m);
float lace=n(f*vec2(4.,8.))*.6+n(f*vec2(9.,19.))*.4;fo=smoothstep(.10,.72,fo*(.55+.9*lace))*.95;
float gls=pow(clamp(n(f*vec2(3.2,13.)+e*3.)*n(f*vec2(6.1,23.)+19.)*1.5,0.,1.),5.)*lt;
c+=vec3(1.,.97,.86)*gls*.34;c=mix(c,vec3(.93,.98,.95)*mix(.50,1.,lt),fo*smoothstep(.1,.9,d.g));
float al=smoothstep(.12,.75,d.g);
if(Q>.5){float sh=(a*.62+b*.5)*(.45+.55*lt);vec3 k=vec3(.80,1.,.86)*max(sh,0.)*.34+vec3(1.,.97,.86)*gls*.5;float da=max(-sh,0.)*.62;float fm=fo*smoothstep(.1,.9,d.g);
gl_FragColor=vec4(mix(k,vec3(.93,.98,.95)*mix(.5,1.,lt),fm),mix(da,1.,fm))*al;return;}
gl_FragColor=vec4(c*al,al);}else gl_FragColor=vec4(0.);}`;
function initGL() {
  try {
    glc = document.createElement('canvas');
    gl = glc.getContext('webgl', { alpha: true, antialias: false, preserveDrawingBuffer: true });
    if (!gl || gl.getParameter(gl.MAX_TEXTURE_SIZE) < base.naturalWidth) { gl = null; return; }
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    [base, data].forEach((im, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [n, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, n, v); });
    const ri = gl.getExtension('WEBGL_debug_renderer_info'); if (/swiftshader|llvmpipe|software|basic render/i.test(ri ? gl.getParameter(ri.UNMASKED_RENDERER_WEBGL) : '')) { lite = true; q = .5; }
    for (const n of ['B', 'D', 'R', 'K', 'T', 'V', 'C', 'Q']) G[n] = gl.getUniformLocation(p, n); gl.uniform1i(G.B, 0); gl.uniform1i(G.D, 1);
    glc.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; });
  } catch (e) { gl = null; }
}
function water() {
  ctx.save(); if (vert) { ctx.translate(SX(0, 5.5), SY(0, 0)); ctx.rotate(Math.PI / 2); } else ctx.translate(-camX * k, 0);
  ctx.drawImage(base, 0, 0, L * k, H * k); ctx.restore(); // trees, rocks and banks stay sharp whatever the water costs
  if (gl) {
    const s = q * Math.min(dpr, 1.5), w = Math.round(W * s), h = Math.round(HH * s);
    if (glc.width !== w || glc.height !== h) { glc.width = w; glc.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(G.R, w, h); gl.uniform1f(G.K, k * s); gl.uniform1f(G.T, t); gl.uniform1f(G.Q, lite ? 1 : 0); gl.uniform1f(G.V, vert ? 1 : 0); gl.uniform2f(G.C, camX, camY);
    gl.drawArrays(gl.TRIANGLES, 0, 3); ctx.drawImage(glc, 0, 0, W, HH);
  }
}
function tube(o, rot, s = 1) {
  const x = SX(o.x, o.y), y = SY(o.x, o.y), d = 2 * R * k * s * 1.01;
  ctx.save(); ctx.translate(x + d * .07, y + d * .10); ctx.strokeStyle = 'rgba(4,26,18,.42)'; ctx.lineWidth = d * .27; ctx.beginPath(); ctx.arc(0, 0, d * .35, 0, 7); ctx.stroke(); ctx.restore();
  ctx.drawImage(body, x - d / 2, y - d / 2, d, d);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.drawImage(detail, -d / 2, -d / 2, d, d); ctx.restore();
}
function draw() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); water();
  ctx.lineCap = 'round';
  for (const b of bits) { ctx.fillStyle = `rgba(240,252,246,${.75 * b.l})`; ctx.beginPath(); ctx.arc(SX(b.x, b.y), SY(b.x, b.y), b.r * k * (1.4 - b.l * .5), 0, 7); ctx.fill(); }
  const all = [lead, ...tail];
  for (let i = 0; i < all.length - 1; i++) { const a = all[i], b = all[i + 1], ax = SX(a.x, a.y), ay = SY(a.x, a.y), bx = SX(b.x, b.y), by = SY(b.x, b.y), m = Math.hypot(bx - ax, by - ay) || 1, u = R * .8 * k / m; if (m > R * 1.2 * k) { ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = Math.max(2.5, k * .05); ctx.beginPath(); ctx.moveTo(lerp(ax, bx, u), lerp(ay, by, u)); ctx.lineTo(lerp(bx, ax, u), lerp(by, ay, u)); ctx.stroke(); } }
  for (const w of wait) if (!w.on) {
    const p = calm ? .5 : (t * .55 + w.i * .3) % 1, x = SX(w.x, w.y), y = SY(w.x, w.y);
    if (mode !== 'idle') { ctx.strokeStyle = `rgba(255,255,255,${.8 * (1 - p)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, k * R * (1.05 + p * .55), 0, 7); ctx.stroke(); }
    tube(w, w.a + Math.sin(t * .7 + w.i) * .25);
  }
  for (let i = tail.length - 1; i >= 0; i--) tube(tail[i], tail[i].a);
  const x = SX(lead.x, lead.y), y = SY(lead.x, lead.y), u = R * k;
  ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(4, k * .065); ctx.beginPath(); ctx.arc(x, y, u * 1.17, 0, 7); ctx.stroke();
  tube(lead, lead.a);
  if (tag > .01) { // the sign that says which one you steer
    ctx.globalAlpha = tag; ctx.font = `${Math.round(clamp(k * .27, 17, 25))}px "Titan One"`; const s = 'You steer this one', w = ctx.measureText(s).width + 34, hh = 42, by = y - u * 1.36 - hh, bx = clamp(x - w / 2, 12, W - w - 12);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(bx, by, w, hh, 21); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 10, by + hh - 1); ctx.lineTo(x + 10, by + hh - 1); ctx.lineTo(x, by + hh + 11); ctx.fill();
    ctx.fillStyle = '#10241a'; ctx.textBaseline = 'middle'; ctx.fillText(s, bx + 17, by + hh / 2 + 1); ctx.globalAlpha = 1;
  }
}
function splash(x, y, n) { if (calm) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.3; bits.push({ x: x + Math.cos(a) * .3, y: y + Math.sin(a) * .3, vx: .9 + Math.cos(a) * 1.2, vy: Math.sin(a) * 1.2, r: .03 + Math.random() * .05, l: 1 }); } }
function link(w) {
  w.on = true; got++; tail.push({ x: w.x, y: w.y, a: w.a, j: 0 }); splash(w.x, w.y, 16); say(FACTS[w.i]); rings(w.i);
}
function step(dt) {
  t += dt; since = mode === 'play' ? since + dt : 0; tag = lerp(tag, mode === 'idle' || (mode === 'play' && since < 3) ? 1 : 0, Math.min(1, dt * 5));
  for (const b of bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vx = lerp(b.vx, 1.1, dt * 2); b.vy *= 1 - dt * 2; b.l -= dt * 1.1; } bits = bits.filter(b => b.l > 0);
  for (const w of wait) if (!w.on) { w.y += Math.sin(t * .9 + w.i * 2) * .0015; }
  if (mode === 'idle') { lead.y = yc(START) + .1 + Math.sin(t * .8) * .06; lead.x = START + Math.sin(t * .5) * .08; lead.a += dt * .07; cam(.06); return; }
  if (mode === 'end') { lead.x = Math.min(lead.x + dt * .15, END + .6); lead.a += dt * .05; }
  else {
    const spd = 1.65; lead.vx += (spd - lead.vx) * dt * 1.4;
    let ay = 0; const c = yc(lead.x);
    if (keys) { ay = keys * 7; target = null; } else if (target !== null) ay = clamp((target - lead.y) * 6, -7, 7); else ay = (c - lead.y) * .25;
    if (bump > 0) { bump -= dt; ay = slide * 9; } lead.vy += ay * dt; lead.vy *= 1 - 2.6 * dt;
    const lim = hw(lead.x) - R - .12, off = lead.y - c; if (Math.abs(off) > lim) { lead.vy -= (off - Math.sign(off) * lim) * 22 * dt; }
    for (const [rx, ry, rr] of ROCKS) { const dx = lead.x - rx, dy = lead.y - ry, m = Math.hypot(dx, dy), g = rr + R; if (m < g) { const nx = dx / m, ny = dy / m || .1, v = lead.vx * nx + lead.vy * ny; lead.x = rx + nx * g; lead.y = ry + ny * g; if (v < 0) { lead.vx -= 1.25 * v * nx; lead.vy -= 1.25 * v * ny; if (v < -.5) { splash(rx + nx * rr, ry + ny * rr, 9); lead.va = ny * 2.2; } } if (nx < 0 && bump <= 0) { const lo = ry - rr - 2 * R > c - hw(rx), hi = ry + rr + 2 * R < c + hw(rx); slide = !lo ? 1 : !hi ? -1 : Math.sign(ny); bump = .5; } } }
    lead.x += lead.vx * dt; lead.y += lead.vy * dt; lead.va = lerp(lead.va, .1 + lead.vy * .35, dt * 1.2); lead.a += lead.va * dt;
    if (Math.hypot(lead.x - trail[0][0], lead.y - trail[0][1]) > .03) { trail.unshift([lead.x, lead.y]); trail.length = Math.min(trail.length, 420); }
    for (const w of wait) if (!w.on && (Math.hypot(w.x - lead.x, w.y - lead.y) < 1.55 || tail.some(o => Math.hypot(w.x - o.x, w.y - o.y) < 1.3))) link(w);
    if (lead.x > END) finish();
  }
  tail.forEach((o, i) => { const p = trail[Math.min(trail.length - 1, Math.round((i + 1) * 1.42 / .03))]; o.j = Math.min(1, o.j + dt * .7); const f = 1 - Math.pow(.02, dt * (.25 + o.j * 1.4)); o.x = lerp(o.x, p[0], f); o.y = lerp(o.y, p[1] + Math.sin(t * 1.1 + i * 1.7) * .07, f); o.a += dt * (.12 * (i % 2 ? 1 : -1)); });
  cam(1 - Math.pow(.12, dt));
}
function loop(now) {
  raf = 0; if (!ready || !seen || document.hidden) { last = 0; return; }
  const gap = last ? now - last : 16; last = now;
  if (++frames > 8 && frames < 400) { if (gap > 45) { if (++slow > 5) { if (!lite) { lite = true; q = Math.min(q, .6); } else q = Math.max(.25, q * .75); slow = 0; } } else slow = Math.max(0, slow - .25); }
  let dt = Math.min(gap, 120) / 1000; while (dt > 0) { step(Math.min(dt, .03)); dt -= .03; }
  draw(); if (!calm || mode === 'play') raf = requestAnimationFrame(loop);
}
const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };

const push = $('.push'), stop = $('.stop'), count = $('.count'), hint = $('.hint'), caught = $('.caught'), dots = [...document.querySelectorAll('.rings i')];
const coarse = matchMedia('(pointer:coarse)').matches;
function say(s) { caught.replaceChildren(); if (s) { const p = document.createElement('p'); p.textContent = s; caught.append(p); } }
function rings(n) { dots.forEach((d, i) => d.classList.toggle('on', i < got)); $('.num').textContent = got + ' of 7'; const d = dots[got - 1]; d.classList.add('pop'); setTimeout(() => d.classList.remove('pop'), 260); dispatchEvent(new CustomEvent('tube', { detail: n })); }
function go() {
  if (!ready) { early = true; return; }
  if (calm) return hop();
  reset(); mode = 'play'; box.classList.add('playing'); push.hidden = true; stop.hidden = false; count.hidden = false; hint.hidden = false;
  hint.textContent = coarse ? 'Slide your finger across the river to steer.' : 'Move the mouse or use the arrow keys to steer.'; say(FACTS[0]); rings(0); wake(); stop.focus({ preventScroll: true });
  setTimeout(() => { if (mode === 'play') hint.hidden = true; }, 7000);
}
function finish() {
  mode = 'end'; stop.hidden = true; push.hidden = false; push.textContent = 'Float it again'; hint.hidden = true;
  say(got === 7 ? 'All seven! That’s how many tubes Jackie and Cecil Gillespie started with.' : got + ' of 7 linked. The rest are still on the river.');
}
function end() { mode = 'idle'; reset(); camX = 0; box.classList.remove('playing'); push.hidden = false; push.textContent = 'Push off'; stop.hidden = true; count.hidden = true; hint.hidden = false; hint.textContent = 'It all started with 7 tubes. Steer down the river and link them up.'; say(''); cam(1); push.focus({ preventScroll: true }); wake(); }
function hop() { // reduced motion: one tube at a time, no drifting
  if (mode !== 'hop') { reset(); mode = 'hop'; tag = 0; box.classList.add('playing'); count.hidden = false; stop.hidden = false; hint.hidden = true; push.textContent = 'Next tube'; say(FACTS[0]); rings(0); cam(1); draw(); return; }
  const w = wait.find(w => !w.on); if (!w) { mode = 'idle'; return end(); }
  lead.x = w.x + 1.3; lead.y = yc(lead.x); trail = []; for (let i = 0; i < 420; i++) { const x = lead.x - i * .03; trail.push([x, yc(x)]); }
  link(w); tail.forEach((o, i) => { const p = trail[Math.round((i + 1) * 1.42 / .03)]; o.x = p[0]; o.y = p[1]; }); cam(1); draw(); if (got === 7) { push.textContent = 'Start over'; say(FACTS[w.i] + ' That’s all seven.'); }
}
push.addEventListener('click', go); stop.addEventListener('click', end);
const steer = e => { if (mode !== 'play') return; const r = cv.getBoundingClientRect(); target = toWorld(e.clientX - r.left, e.clientY - r.top)[1]; };
cv.addEventListener('pointerdown', steer);
cv.addEventListener('click', e => { if (mode === 'idle' && !calm) { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (Math.hypot(x - SX(lead.x, lead.y), y - SY(lead.x, lead.y)) < k) go(); } });
box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) steer(e); });
addEventListener('keydown', e => {
  if (mode !== 'play') return; if (e.key === 'Escape') return end();
  const d = { ArrowUp: vert ? 0 : 1, ArrowDown: vert ? 0 : -1, ArrowLeft: vert ? -1 : 1, ArrowRight: vert ? 1 : -1 }[e.key]; if (d && scrollY < HH * .5 && (document.activeElement === document.body || box.contains(document.activeElement))) { keys = d; hint.hidden = true; e.preventDefault(); }
});
addEventListener('keyup', e => { if (e.key.startsWith('Arrow')) keys = 0; });

size(); reset(); size();
const s = vert ? '-m' : '';
Promise.all([document.fonts.load('20px "Titan One"', 'You').catch(() => 0), img(`assets/river-base${s}.webp`), img(`assets/river-data${s}.webp`), img('assets/tube-body.webp'), img('assets/tube-detail.webp')]).then(r => {
  [, base, data, body, detail] = r; initGL(); ready = true; cam(1); draw(); box.classList.add('ready'); wake(); if (early) go();
}).catch(() => {});
new ResizeObserver(() => { size(); if (ready) { draw(); wake(); } }).observe(box);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }, { rootMargin: '60px' }).observe(box);
document.addEventListener('visibilitychange', wake);
window.__river = { get s() { return { mode, got, x: lead.x, y: lead.y, q, gl: !!gl }; }, steerTo: y => target = y, yc, wait: () => wait };
})();

// menu
(() => {
  const b = document.querySelector('.burger'), m = document.querySelector('#menu');
  const set = o => { b.setAttribute('aria-expanded', o); m.classList.toggle('open', o); };
  b.addEventListener('click', () => set(b.getAttribute('aria-expanded') !== 'true'));
  m.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) { set(false); b.focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.nav')) set(false); if (e.target.closest('[data-stay]')) e.preventDefault(); });
})();

// the rope through the seven tubes
(() => {
  const ol = document.querySelector('.line'), p = ol.querySelector('path');
  const rope = () => { const o = ol.getBoundingClientRect(), small = innerWidth <= 900; const pts = [...ol.querySelectorAll('li')].map((li, i) => { const r = li.getBoundingClientRect(), d = small ? 78 : 104; return [(i % 2 ? 0 : small ? 20 : 64) + d / 2, r.top - o.top + d / 2, d * .46]; });
    p.setAttribute('d', pts.slice(1).map((b, i) => { const a = pts[i], m = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[0] - a[0]) / m, y = (b[1] - a[1]) / m; return `M${a[0] + x * a[2]} ${a[1] + y * a[2]}L${b[0] - x * b[2]} ${b[1] - y * b[2]}`; }).join('')); };
  new ResizeObserver(rope).observe(ol);
})();

// the 42 inch post
(() => {
  const s = document.querySelector('.tall'), post = s.querySelector('.post'), wood = s.querySelector('.wood'), arm = s.querySelector('.arm'), num = s.querySelector('.in'), say = s.querySelector('.verdict'), t = s.querySelector('.ticks');
  const TOP = 60, MIN = 28, MAX = 56; let v = 36, held = false;
  for (let i = 2; i < TOP; i += 2) { const e = document.createElement('i'); e.style.bottom = i / TOP * 100 + '%'; if (i % 6 === 0) e.className = 'f'; t.append(e); }
  const place = () => { const h = wood.offsetHeight; arm.style.bottom = 60 + v / TOP * h + 'px'; s.querySelector('.mark42').style.bottom = 60 + 42 / TOP * h + 'px'; };
  const set = n => { v = Math.max(MIN, Math.min(MAX, Math.round(n))); place(); const ok = v >= 42; num.textContent = v; s.querySelector('.tag').textContent = v; say.textContent = ok ? 'Tall enough to tube' : 'Not tall enough yet'; s.classList.toggle('ok', ok); arm.setAttribute('aria-valuenow', v); arm.setAttribute('aria-valuetext', v + ' inches. ' + say.textContent); };
  const at = e => { const r = wood.getBoundingClientRect(); set((r.bottom - e.clientY) / r.height * TOP); };
  arm.addEventListener('pointerdown', e => { held = true; arm.setPointerCapture(e.pointerId); });
  arm.addEventListener('pointermove', e => { if (held) at(e); });
  for (const n of ['pointerup', 'pointercancel']) arm.addEventListener(n, () => held = false);
  post.addEventListener('click', e => { if (!e.target.closest('.arm')) at(e); });
  arm.addEventListener('keydown', e => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 6, PageDown: -6, Home: -99, End: 99 }[e.key]; if (d) { e.preventDefault(); set(v + d); } });
  new ResizeObserver(place).observe(wood); set(36);
})();

// photos
(() => {
  const r = document.querySelector('.reel'), a = document.querySelector('.prev'), b = document.querySelector('.next'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const go = d => { const pad = parseFloat(getComputedStyle(r).paddingLeft), xs = [...r.children].map(i => i.offsetLeft - r.offsetLeft - pad), x = r.scrollLeft; const to = d > 0 ? xs.find(n => n > x + 8) : xs.filter(n => n < x - 8).pop(); if (to !== undefined) r.scrollTo({ left: to, behavior: calm ? 'auto' : 'smooth' }); };
  const ends = () => { a.disabled = r.scrollLeft < 8; b.disabled = r.scrollLeft > r.scrollWidth - r.clientWidth - 8; };
  a.addEventListener('click', () => go(-1)); b.addEventListener('click', () => go(1)); r.addEventListener('scroll', ends, { passive: true }); new ResizeObserver(ends).observe(r);
  r.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(d); } });
})();

document.querySelector('form').addEventListener('submit', e => { e.preventDefault(); e.target.querySelector('.sent').textContent = 'This is a design preview. Please contact Green River Cove Tubing at (828) 749-3781.'; });
