// A drawn cottage room. 36 pictures of the door, from shut to wide open, with a see-through doorway; the beach behind it is alive.
(() => {
const $ = s => document.querySelector(s), box = $('.room'), cv = $('#scene'), c = cv.getContext('2d', { alpha: false }), leaf = $('.leaf'), go = $('.go'), hint = $('.hint');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, N = 36, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
// per layout: picture size, focal length and horizon as shares of the picture, doorway left/right/top/bottom as shares
const SETS = { d: { dir: 'd', w: 1440, h: 900, f: .6944 * 1.6, hz: .5 - .012 * 1.6, band: [.455, .86], door: null }, m: { dir: 'm', w: 640, h: 1180, f: .8611, hz: .6, band: [.585, .86], door: null } };
// doorway in world units seen from the camera 4.3 back: x .35..1.35 (camera -.25) and -.5..0.5 (camera -.06), top 2.08, camera height 1.36 / 1.38
for (const k in SETS) { const s = SETS[k], cx = k === 'd' ? -.25 : -.06, a = k === 'd' ? [.35, 1.35] : [-.5, .5], ch = k === 'd' ? 1.36 : 1.38, q = s.f * s.h / 4.3; s.door = [.5 + (a[0] - cx) * q / s.w, .5 + (a[1] - cx) * q / s.w, s.hz - (2.08 - ch) * q / s.h, s.hz + ch * q / s.h]; }
let S, W = 0, H = 0, dpr = 1, open = 0, want = 0, walk = 0, walkTo = 0, t = 0, last = 0, raf = 0, seen = true, ready = false, drag = null, frames = [], back = null, dat = null, sky = null, gl = null, gc = null, U = {}, q = 1, slow = 0, nf = 0, auto = false, R = [0, 0, 1];
const img = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => i.decode ? i.decode().then(() => ok(i), () => ok(i)) : ok(i); i.onerror = no; i.src = s; });

const FS = `precision highp float;uniform sampler2D B,D;uniform vec2 R;uniform vec4 P;uniform float T,F,Z,A,M,J,L;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.25+n(p*4.3+7.)*.125+n(p*8.7)*.0625;}
float fq(vec2 p){float s=0.,a=.5;for(int i=0;i<7;i++){s+=a*n(p);p=mat2(1.62,1.18,-1.18,1.62)*p+5.3;a*=.52;}return s;}
float cd(vec2 k){vec2 w=vec2(n(k*1.1+4.),n(k*1.1+9.))*.7;return fq(k+w);}
vec3 skyc(vec2 v){float y=clamp((Z-v.y)/Z,0.,1.);vec3 s=mix(vec3(1.,.80,.55),vec3(.90,.82,.70),smoothstep(0.,.25,y));s=mix(s,vec3(.38,.57,.68),smoothstep(.18,.95,y));
vec2 k=vec2((v.x-.5)*A*2.1+2.2,(Z-v.y)*5.2+1.7);float c=cd(k),l=cd(k+vec2(.13,-.10));float m=smoothstep(.505,.60,c)*smoothstep(.05,.2,y);
vec3 lit=mix(vec3(1.,.76,.52),vec3(1.,.93,.82),smoothstep(.1,.8,y)),sh=mix(vec3(.80,.55,.47),vec3(.64,.62,.66),smoothstep(.1,.8,y));
vec3 q=mix(sh,lit,clamp(.55+(c-l)*5.5,0.,1.));s=mix(s,q,m*.94);
float g=exp(-length((v-vec2(J,Z-.09))*vec2(A,1.))*4.5);return mix(s,vec3(1.,.93,.78),min(g*1.1,1.));}
void main(){vec2 v=vec2(gl_FragCoord.x/R.x,1.-gl_FragCoord.y/R.y);v=P.xy+v*P.zw;if(M>.5){gl_FragColor=vec4(skyc(v),1.);return;}
vec4 d=texture2D(D,v);float sw=(sin(T*1.5+v.x*26.)+.6*sin(T*2.7+v.x*61.+v.y*20.))*.0016*d.g;vec2 w=vec2(v.x+sw,v.y);vec4 b=texture2D(B,w);d=texture2D(D,w);
vec3 c=b.rgb;if(d.r>.2&&v.y>Z){float e=max(v.y-Z,.0006),dep=F*3.41/e,x=(v.x-.5)*A/F*dep;
float sh=smoothstep(95.,30.,dep);vec3 deep=mix(vec3(.13,.36,.45),vec3(.26,.52,.53),sh);deep=mix(deep,vec3(.80,.72,.58),smoothstep(300.,1500.,dep)*.75);
float r=n(vec2(x*.5,dep*1.1+T*.9))*.6+n(vec2(x*1.3-T*.2,dep*2.7+T*1.3))*.4;float fade=smoothstep(260.,40.,dep);c=deep*(1.+(r-.5)*.5*fade);
float wob=n(vec2(x*.07,T*.05))*7.+n(vec2(x*.35,T*.12))*1.6;float ph=fract(log2(dep+wob)*2.6+T*.085);float br=smoothstep(125.,48.,dep);
float face=smoothstep(.16,.0,ph);float fo=smoothstep(.0,.04,ph)*smoothstep(.50,.06,ph);float lace=n(vec2(x*2.6,dep*3.+T*.5))*.6+n(vec2(x*6.,dep*7.-T*.4))*.4;
c*=1.-.30*smoothstep(.86,1.,ph)*br;c=mix(c,vec3(.97,.97,.93),clamp(fo*br*smoothstep(.16,.62,lace+.30*face),0.,1.)*.95);
float edge=smoothstep(34.5,31.,dep+wob*.25+sin(T*.5)*.9);c=mix(c,vec3(.95,.94,.88),edge*smoothstep(.25,.6,lace)*.8);
float gl=exp(-abs(v.x-J)*A*3.4);float sp=smoothstep(.34,.62,n(vec2(x*2.2/(1.+dep*.012),e*430.+T*1.6))*n(vec2(x*1.1/(1.+dep*.012)+9.,e*270.-T*1.2)));c+=vec3(1.,.84,.58)*(sp*.75*gl+gl*gl*.2);c=mix(b.rgb,c,smoothstep(.2,.75,d.r));}
float o=L>.5?b.a*smoothstep(.2,.75,d.r)*step(Z,v.y):b.a;gl_FragColor=vec4(c*o,o);}`;
function initGL() {
  try {
    gc = document.createElement('canvas'); gl = gc.getContext('webgl', { alpha: true, antialias: false, preserveDrawingBuffer: true }); if (!gl) return;
    const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    for (const k of ['B', 'D', 'R', 'P', 'T', 'F', 'Z', 'A', 'M', 'J', 'L']) U[k] = gl.getUniformLocation(p, k); gl.uniform1i(U.B, 0); gl.uniform1i(U.D, 1);
    const ri = gl.getExtension('WEBGL_debug_renderer_info'); if (/swiftshader|llvmpipe|software|basic render/i.test(ri ? gl.getParameter(ri.UNMASKED_RENDERER_WEBGL) : '')) q = .6;
  } catch (e) { gl = null; window.__err = String(e); }
}
function textures() {
  if (gl) {
    [back, dat].forEach((im, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); for (const [n, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, n, v); });
  }
  sky = document.createElement('canvas'); const w = sky.width = S.dir === 'd' ? 1600 : 900, h = sky.height = Math.round(w * S.h / S.w * (S.hz + .03)); const k = sky.getContext('2d');
  if (gl) { pass(w, h, [0, 0, 1, S.hz + .03], 1); k.drawImage(gc, 0, 0); } else { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5b97c0'); g.addColorStop(.75, '#bcd3d8'); g.addColorStop(1, '#fbd6a2'); k.fillStyle = g; k.fillRect(0, 0, w, h); }
}
function pass(w, h, r, m) {
  w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h)); if (gc.width !== w || gc.height !== h) { gc.width = w; gc.height = h; } gl.viewport(0, 0, w, h);
  gl.uniform2f(U.R, w, h); gl.uniform4f(U.P, ...r); gl.uniform1f(U.T, t); gl.uniform1f(U.F, S.f); gl.uniform1f(U.Z, S.hz); gl.uniform1f(U.A, S.w / S.h); gl.uniform1f(U.M, m); gl.uniform1f(U.L, q < .95 ? 1 : 0); gl.uniform1f(U.J, S.dir === 'd' ? .80 : .86); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
}
function size() {
  W = box.clientWidth; H = box.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const k = Math.max(W / S.w, H / S.h), y = S.dir === 'm' ? H - S.h * k : (H - S.h * k) * .6, d = S.door; let x = (W - S.w * k) / 2;
  if (S.dir === 'd' && W < S.w * k) x = clamp(W * .97 - (d[1] + .14) * S.w * k, W - S.w * k, 0); R = [x, y, k]; place();
}
function place() { // the part of the door you can take hold of, moving with the leaf
  const d = S.door, k = R[2], a = open * 105 * Math.PI / 180, hx = R[0] + d[1] * S.w * k, w = (d[1] - d[0]) * S.w * k, ed = hx - w * Math.cos(a) * (1 + .22 * Math.sin(a)); const l = Math.min(ed, hx), r = Math.max(ed, hx);
  leaf.style.cssText = `left:${l - 14}px;width:${Math.max(56, r - l + 28)}px;top:${R[1] + d[2] * S.h * k}px;height:${(d[3] - d[2]) * S.h * k}px`;
}
const motes = Array.from({ length: 46 }, (_, i) => ({ a: (i * .618) % 1, b: (i * .377) % 1, s: .4 + (i * .71) % 1, p: i * 2.1 }));
function draw() {
  const [x, y, k] = R, e = ease(walk), d = S.door; c.setTransform(dpr, 0, 0, dpr, 0, 0);
  // the beach: far away, so it hardly grows as you walk out
  const cx = lerp((d[0] + d[1]) / 2, .5, e), px = x + (d[0] + d[1]) / 2 * S.w * k, hy = S.hz, z = 1 + .16 * e, X = lerp(px, W / 2, e) - cx * S.w * k * z, Y0 = y + hy * S.h * k, Y = lerp(Y0, S.dir === 'm' ? H * .56 : H * .5, e) - hy * S.h * k * z, w = S.w * k * z, h = S.h * k * z;
  const inside = walk < .999; c.save();
  if (inside) { const s = 1 + e * 5, ox = x + (d[0] + d[1]) / 2 * S.w * k, oy = Y0, l = ox + (x + d[0] * S.w * k - ox) * s, r = ox + (x + (d[1] + .16) * S.w * k - ox) * s; c.fillStyle = '#1c0b05'; c.fillRect(0, 0, W, H); c.beginPath(); c.rect(l - 2, 0, r - l + 4, H); c.clip(); }
  c.fillStyle = '#8fb4c6'; c.fillRect(0, 0, W, H); c.drawImage(sky, X, Y, w, h * (S.hz + .03)); c.fillStyle = '#d9bf98';
  if (Y + h < H) c.fillRect(0, Y + h - 2, W, H);
  if (gl) {
    const [b0, b1] = S.band; let u0 = clamp(-X / w, 0, 1), u1 = clamp((W - X) / w, 0, 1); if (inside && walk === 0) { u0 = d[0] - .01; u1 = d[1] + .16; }
    const sw = (u1 - u0) * w, sh = (b1 - b0) * h, rs = q * Math.min(dpr, 1.5); if (q < .95) c.drawImage(back, X, Y, w, h); /* slow machine: sharp still beach, only the water moves */ pass(sw * rs, sh * rs, [u0, b0, u1 - u0, b1 - b0], 0); c.drawImage(gc, X + u0 * w, Y + b0 * h, sw, sh);
    const sy = b1 * back.naturalHeight; c.drawImage(back, 0, sy, back.naturalWidth, back.naturalHeight - sy, X, Y + b1 * h - .5, w, (1 - b1) * h + .5);
  } else c.drawImage(back, X, Y, w, h);
  c.restore();
  if (inside) {
    const s = 1 + e * 5, ox = x + (d[0] + d[1]) / 2 * S.w * k, oy = Y0, i = Math.round(open * (N - 1)); let f = frames[i]; for (let j = 1; !f && j < N; j++) f = frames[i - j] || frames[i + j];
    c.save(); c.translate(ox, oy); c.scale(s, s); c.translate(-ox, -oy); c.globalAlpha = 1 - clamp((e - .55) / .4, 0, 1); if (f) c.drawImage(f, x, y, S.w * k, S.h * k); c.restore();
    const g = open * (1 - e); if (g > .01) haze(g);
  }
}
function haze(g) { // salt haze hanging in the beam
  const [x, y, k] = R, d = S.door, w = S.w * k, h = S.h * k, l = x + d[0] * w, r = l + (d[1] - d[0]) * w * Math.min(1, g * 1.35), top = y + d[2] * h, bot = y + d[3] * h, dx = -w * (S.dir === 'd' ? .30 : .42), by = bot + h * .2;
  c.save(); c.beginPath(); c.rect(0, 0, W, H); c.rect(l, top, (d[1] - d[0]) * w, bot - top); c.clip('evenodd'); c.globalCompositeOperation = 'lighter'; const gr = c.createLinearGradient(l, top, l + dx, by); gr.addColorStop(0, `rgba(255,214,150,${.30 * g})`); gr.addColorStop(.55, `rgba(255,186,110,${.11 * g})`); gr.addColorStop(1, 'rgba(255,170,90,0)');
  c.fillStyle = gr; for (const o of [0, .5, 1]) { c.globalAlpha = .42; c.beginPath(); c.moveTo(l - o * 9, top + o * 10); c.lineTo(r + o * 5, top + o * 10); c.lineTo(r + dx * .55 + o * 26, by + 40); c.lineTo(l + dx - o * 26, by + 40); c.closePath(); c.fill(); }
  c.globalAlpha = 1; const cx = (l + r) / 2, cy = (top + bot) / 2, gg = c.createRadialGradient(cx, cy, 0, cx, cy, h * .55); gg.addColorStop(0, `rgba(255,206,140,${.22 * g})`); gg.addColorStop(1, 'rgba(255,180,100,0)'); c.fillStyle = gg; c.fillRect(0, 0, W, H);
  for (const m of motes) { const v = (m.b + t * .012 * m.s) % 1, u = m.a, mx = lerp(l, r, u) + dx * v * .8 + Math.sin(t * .4 + m.p) * 9, my = lerp(top, by, v) + Math.cos(t * .33 + m.p) * 8, al = g * .6 * Math.sin(v * 3.14) * (.5 + .5 * Math.sin(t * .8 + m.p)); c.fillStyle = `rgba(255,232,190,${Math.max(0, al)})`; c.beginPath(); c.arc(mx, my, 1 + m.s * .9, 0, 7); c.fill(); }
  c.restore();
}
let said = -1;
function tell() {
  const p = Math.round(open * 100); if (p !== said) { said = p; leaf.setAttribute('aria-valuenow', p); leaf.setAttribute('aria-valuetext', p < 3 ? 'Closed' : p > 96 ? 'Wide open' : p + ' percent open'); }
  const o = walkTo > .5; box.classList.toggle('outside', o); $('.yard').setAttribute('aria-hidden', !o); const s = o ? 'Go back inside' : want > .8 ? 'Step outside' : 'Open the door'; if (go.textContent !== s) go.textContent = s; hint.hidden = o || want > (S.dir === 'm' ? .04 : .8);
}
function loop(now) {
  raf = 0; if (!ready || !seen || document.hidden) { last = 0; return; }
  const gap = last ? now - last : 16; last = now; if (++nf > 8 && gap > 45) { if (++slow > 5 && q > .3) { q = Math.max(.3, q * .75); slow = 0; } } else slow = Math.max(0, slow - .25);
  const dt = Math.min(gap, 100) / 1000; t += dt; open = calm ? want : auto ? (Math.abs(want - open) < .004 ? want : open + clamp((want - open) * 2.6 * dt, -.9 * dt, .9 * dt)) : lerp(open, want, 1 - Math.pow(.0004, dt));
  if (Math.abs(open - want) < .002) open = want; const st = dt / 1.5; walk = calm ? walkTo : clamp(walk + clamp(walkTo - walk, -st, st), 0, 1); place(); tell(); draw(); if (!calm) raf = requestAnimationFrame(loop);
}
const wake = () => { if (!raf) raf = requestAnimationFrame(loop); }, set = (v, a) => { want = clamp(v, 0, 1); auto = !!a; tell(); wake(); };
leaf.addEventListener('pointerdown', e => { drag = [e.clientX, want, e.clientY]; leaf.setPointerCapture(e.pointerId); });
leaf.addEventListener('pointermove', e => { if (drag) set(drag[1] + (e.clientX - drag[0]) / ((S.door[1] - S.door[0]) * S.w * R[2] * 1.35)); });
for (const k of ['pointerup', 'pointercancel']) leaf.addEventListener(k, e => { if (drag && k === 'pointerup' && Math.hypot(e.clientX - drag[0], e.clientY - drag[2]) < 6) set(want > .5 ? 0 : 1, true); drag = null; });
leaf.addEventListener('keydown', e => { const d = { ArrowRight: .1, ArrowUp: .1, ArrowLeft: -.1, ArrowDown: -.1, Home: -1, End: 1 }[e.key]; if (d) { e.preventDefault(); set(want + d); } });
go.addEventListener('click', () => { if (walkTo) { walkTo = 0; } else if (want > .8) { want = 1; walkTo = 1; } else set(1, true); tell(); wake(); });
let turn = 0;
async function load() {
  const my = ++turn, n = innerWidth < 760 || innerWidth < innerHeight * .8 ? 'm' : 'd'; S = SETS[n]; frames = []; ready = false; size();
  const p = `assets/${n}/`, f0 = img(p + '00.webp').then(i => { if (my === turn) frames[0] = i; }); [back, dat] = await Promise.all([img(p + 'beach.webp'), img(p + 'mask.webp'), f0]); if (my !== turn) return;
  textures(); ready = true; draw(); box.classList.add('ready'); wake();
  const order = [35, 18, 9, 27, 4, 13, 22, 31]; for (let i = 1; i < N; i++) if (!order.includes(i)) order.push(i);
  let at = 0; const next = async () => { while (at < order.length && my === turn) { const i = order[at++]; try { const g = await img(p + String(i).padStart(2, '0') + '.webp'); if (my === turn) { frames[i] = g; if (calm) wake(); } } catch (e) {} } }; for (let i = 0; i < 4; i++) next();
}
initGL(); S = SETS.d; load().catch(() => {});
new ResizeObserver(() => { const n = innerWidth < 760 || innerWidth < innerHeight * .8 ? 'm' : 'd'; if (n !== S.dir) load().catch(() => {}); else { size(); if (ready) { draw(); wake(); } } }).observe(box);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }, { rootMargin: '60px' }).observe(box);
document.addEventListener('visibilitychange', wake);
window.__door = { set: v => set(v), get s() { return { open, want, walk, q, gl: !!gl, n: frames.filter(Boolean).length, err: window.__err }; } };
})();
// menu
(() => { const b = document.querySelector('.burger'), m = document.querySelector('#menu'), set = o => { b.setAttribute('aria-expanded', o); m.classList.toggle('open', o); };
  b.addEventListener('click', () => set(b.getAttribute('aria-expanded') !== 'true')); m.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) { set(false); b.focus(); } }); document.addEventListener('click', e => { if (!e.target.closest('.nav')) set(false); }); })();
