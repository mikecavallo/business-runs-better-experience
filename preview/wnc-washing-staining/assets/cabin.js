// The cabin: four season pictures, three states of the same timber, one map of where the weather bites first.
(() => {
const st = document.getElementById('stage'), cv = document.getElementById('cv'), fx = document.getElementById('fx'), go = document.getElementById('go'), say = document.getElementById('say');
if (!st || !cv) return;
const RM = matchMedia('(prefers-reduced-motion: reduce)'), small = innerWidth < 700, dir = 'assets/' + (small ? 'm/' : 'd/');
const gl = cv.getContext('webgl', {alpha: false, antialias: false, powerPreference: 'high-performance'}); if (!gl) { st.classList.add('still'); return; }
const AR = small ? 1.1022 : 16 / 9, WX = small ? .161 : .40;
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;varying vec2 v;uniform vec4 crop;uniform sampler2D A,B,gray,bare,wet,mask,paint,cloud,honey;uniform float sm,W,T,rain;uniform vec3 skA0,skA1,skB0,skB1;
vec3 L(vec3 c){return c*c;}vec3 E(vec3 c){return sqrt(max(c,0.));}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 beads(vec2 u,float s){vec2 g=u*s,i=floor(g),f=fract(g)-.5;float k=h2(i);float sl=fract(T*(.05+.10*k)+k*7.);vec2 c=(vec2(h2(i+3.1),h2(i+9.7))-.5)*.5;c.y+=k>.80?(sl-.5)*.9:0.;vec2 d=(f-c)*vec2(1.,.82);float R=(.07+.17*h2(i+5.))*step(.28,h2(i+1.7))+.001;float a=smoothstep(R,R*.72,length(d));return vec3(d/R*a,a);}
void main(){
 vec2 q=vec2(crop.x+v.x*crop.z,crop.y+(1.-v.y)*crop.w);
 vec4 a=texture2D(A,q),b=texture2D(B,q);vec3 m=texture2D(mask,q).rgb;
 float edge=texture2D(cloud,q*vec2(1.7,1.)).r;float t=clamp(sm*1.5-edge*.5,0.,1.);
 vec2 cu=vec2(q.x*.55+T*.0022,q.y*.75);float cl=texture2D(cloud,cu).r*.62+texture2D(cloud,cu*2.7+vec2(T*.0016,.3)).g*.38;
 float hz=clamp(q.y/.52,0.,1.);
 vec3 sky=mix(mix(skA0,skA1,pow(hz,.8)),mix(skB0,skB1,pow(hz,.8)),t);float c2=smoothstep(.50,.74,cl+.10*hz);sky=mix(sky,mix(vec3(.80,.84,.90),vec3(1.),smoothstep(.55,.8,cl)),c2*.72);
 vec3 col=mix(mix(sky,a.rgb,a.a),mix(sky,b.rgb,b.a),t);
 float tim=smoothstep(.35,.65,m.g);
 if(tim>.004){
  vec4 P=texture2D(paint,q);vec3 lc=L(col),h=L(texture2D(honey,q).rgb)+.010;
  float w=smoothstep(m.r-.10,m.r+.05,W*1.18-.09);
  vec3 g=L(texture2D(gray,q).rgb)+.010,ba=L(texture2D(bare,q).rgb)+.010,we=L(texture2D(wet,q).rgb)+.010;
  vec3 fd=mix(h,vec3(dot(h,vec3(.4,.5,.1)))*vec3(1.16,.98,.78),smoothstep(.05,.85,W)*.62);vec3 r=mix(fd,g,w);r=mix(r,r*.42,rain*w*.8*(1.-P.r));
  float bl=smoothstep(.30,.62,P.r+(m.r-.5)*.30);r=mix(r,ba,bl);
  float sn=smoothstep(.28,.60,P.g+(m.r-.5)*.22);r=mix(r,mix(we,h,smoothstep(0.,1.,P.b)),sn);
  float gn=clamp((dot(lc,vec3(.35,.55,.1))+.012)/(dot(h,vec3(.35,.55,.1))+.002),.25,2.6);vec3 o=(r-.010)*gn;
  float bead=rain*sn;
  if(bead>.01){vec2 u=vec2(q.x*${AR.toFixed(4)},q.y);vec3 d1=beads(u,72.),d2=beads(u+7.3,40.);float al=max(d1.z,d2.z);vec2 n=d2.z>.02?d2.xy:d1.xy;float hi=smoothstep(.42,.05,length(n-vec2(-.32,-.40))),lo=smoothstep(.1,.95,n.y);o=mix(o,o*(.50+1.5*lo),al*bead)+al*bead*(hi*.62+lo*.05)*vec3(.95,.98,1.);}
  col=mix(col,E(o),tim);
 }
 float al2=mix(a.a,b.a,t);col=mix(col,mix(mix(vec3(.74,.79,.85),vec3(.88,.91,.93),hz),col,.35),rain*.85*(1.-al2));col*=1.-rain*.20*al2;col=mix(col,vec3(dot(col,vec3(.3,.6,.1))),rain*.22);
 gl_FragColor=vec4(col,1.);}`;
const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
const pr = gl.createProgram(); try { gl.attachShader(pr, sh(35633, VS)); gl.attachShader(pr, sh(35632, FS)); gl.linkProgram(pr); } catch (e) { console.warn(e); st.classList.add('still'); return; }
gl.useProgram(pr); gl.bindBuffer(34962, gl.createBuffer()); gl.bufferData(34962, new Float32Array([-1, -1, 3, -1, -1, 3]), 35044); const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, 5126, false, 0, 0);
const u = {}; for (const n of 'crop A B gray bare wet mask paint cloud honey sm W T rain skA0 skA1 skB0 skB1'.split(' ')) u[n] = gl.getUniformLocation(pr, n);
const UN = {A: 0, B: 1, gray: 2, bare: 3, wet: 4, mask: 5, paint: 6, cloud: 7}, HON = gl.getParameter(34930) > 8 ? 8 : 0; for (const k in UN) gl.uniform1i(u[k], UN[k]); gl.uniform1i(u.honey, HON);
function tex(src, w, h, data, rep) { const t = gl.createTexture(); gl.activeTexture(33984); gl.bindTexture(3553, t); if (src) gl.texImage2D(3553, 0, 6408, 6408, 5121, src); else gl.texImage2D(3553, 0, 6408, w, h, 0, 6408, 5121, data); for (const [a, b] of [[10240, 9729], [10241, 9729], [10242, rep ? 10497 : 33071], [10243, rep ? 10497 : 33071]]) gl.texParameteri(3553, a, b); return t; }
const X = {}, load = n => new Promise((ok, no) => { const i = new Image(); i.onload = () => { (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => { X[n] = tex(i); ok(); }); }; i.onerror = () => no(n); i.src = dir + n + '.webp'; });
const bind = (n, t) => { gl.activeTexture(33984 + n); gl.bindTexture(3553, t); };
X.cloud = (() => { const n = 256, d = new Uint8Array(n * n * 4); const lat = (s, sd) => { const r = new Float32Array(s * s); let x = sd; for (let i = 0; i < r.length; i++) { x = (x * 16807) % 2147483647; r[i] = x / 2147483647; } return r; };
  const O = [[4, 11], [8, 23], [16, 37], [32, 51], [64, 77]].map(([s, k]) => [lat(s, k * 991), lat(s, k * 577), s]), V = (r, s, x, y) => { const X0 = Math.floor(x), Y0 = Math.floor(y); let a = x - X0, b = y - Y0; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const g = (i, j) => r[(j % s) * s + i % s]; return (g(X0, Y0) * (1 - a) + g(X0 + 1, Y0) * a) * (1 - b) + (g(X0, Y0 + 1) * (1 - a) + g(X0 + 1, Y0 + 1) * a) * b; };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let a = 0, b = 0, am = .5; for (const [r, q, s] of O) { a += am * V(r, s, x / n * s, y / n * s); b += am * V(q, s, x / n * s, y / n * s); am *= .5; } const i = (y * n + x) * 4; d[i] = a * 263; d[i + 1] = b * 263; d[i + 3] = 255; } return tex(null, n, n, d, true); })();
// what the visitor has done to the wall: r blasted, g stained, b dried
const PH = 135, PW = Math.round(PH * AR), pb = new Float32Array(PW * PH), ps = new Float32Array(PW * PH), pd = new Float32Array(PW * PH), pa = new Uint8Array(PW * PH * 4); let wall = null, pdirty = true; X.paint = tex(null, PW, PH, pa);
const SKY = {summer: [[.47, .67, .90], [.84, .91, .96]], autumn: [[.50, .68, .88], [.95, .92, .86]], winter: [[.62, .73, .84], [.91, .93, .95]], spring: [[.54, .73, .91], [.89, .94, .96]]}, ORD = ['summer', 'autumn', 'winter', 'spring'];
const S = {year: -2, W: 0, T: 0, rain: 0, stage: 0, hold: false, sweep: 0, blown: 0, laid: 0, vis: true, ready: false, full: false, intro: true, done: 0};
let crop = [0, 0, 1, 1], cw = 1, ch = 1; const ctx = fx.getContext('2d');
function size() { const r = cv.parentNode.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, small ? 2 : 1.5); cw = r.width; ch = r.height; const w = Math.round(cw * d), h = Math.round(ch * d); if (cv.width !== w || cv.height !== h) { cv.width = fx.width = w; cv.height = fx.height = h; ctx.setTransform(d, 0, 0, d, 0, 0); gl.viewport(0, 0, w, h); } const a = cw / ch; if (a >= AR) { const k = AR / a; crop = [0, (1 - k) * .62, 1, k]; } else { const k = a / AR; crop = [small ? Math.min(1 - k, Math.max(0, .52 - k / 2)) : (1 - k) * .12, 0, k, 1]; } }
const toQ = (x, y) => [crop[0] + x / cw * crop[2], crop[1] + y / ch * crop[3]], toS = (x, y) => [(x - crop[0]) / crop[2] * cw, (y - crop[1]) / crop[3] * ch];
function dab(qx, qy, r, amt, k = 1) { const A = S.stage === 1 ? pb : S.stage === 2 ? ps : null; if (!A) return; const R = r * PH, cx = qx * PW, cy = qy * PH; for (let y = Math.max(0, cy - R | 0); y < Math.min(PH, cy + R + 1); y++) for (let x = Math.max(0, cx - R | 0); x < Math.min(PW, cx + R + 1); x++) { const d = Math.hypot((x + .5 - cx) / k, y + .5 - cy) / R; if (d < 1) { const i = y * PW + x; A[i] = Math.min(1, A[i] + (1 - d * d) * amt); } } pdirty = true; }
function seen() { let n = 0, a = 0, b = 0; const x0 = crop[0] * PW | 0, x1 = (crop[0] + crop[2]) * PW | 0; for (let y = 0; y < PH; y++) for (let x = x0; x < x1; x++) { const i = y * PW + x; if (wall[i]) { n++; if (pb[i] > .5) a++; if (ps[i] > .5) b++; } } S.blown = a / (n || 1); S.laid = b / (n || 1); }
// the tool works along the logs, row by row, over the part in view
const path = t => { const rows = 8, f = Math.min(.9999, t) * rows, r = Math.floor(f), k = f - r, x0 = Math.max(WX, crop[0] - .02), x1 = Math.min(1.02, crop[0] + crop[2] + .02); return [r % 2 ? x1 - (x1 - x0) * k : x0 + (x1 - x0) * k, .19 + .66 * (r + .5) / rows + .006 * Math.sin(t * 190)]; };
const TXT = [['Hold to let the seasons pass', 'Watch what mountain weather does to a log wall.'], ['Hold to blast the logs', 'Media blasting removes the old finish. You can also drag across the logs.'], ['Hold to stain the logs', 'Bare wood again. Now brush on the stain. You can also drag across the logs.'], ['Start again', 'Here comes the rain.']];
function setStage(n) { S.stage = n; S.sweep = 0; go.textContent = TXT[n][0]; say.textContent = TXT[n][1]; st.dataset.stage = n; if (n === 3) S.done = S.T; }
function restart() { S.W = 0; pb.fill(0); ps.fill(0); pd.fill(0); pdirty = true; setStage(0); }
function down() { if (!S.full) return; S.intro = false; if (S.stage === 3) { restart(); kick(); return; } S.hold = true; go.classList.add('on'); kick(); }
function up() { if (!S.hold) return; S.hold = false; go.classList.remove('on'); if (S.stage === 0 && S.W > .30) setStage(1); kick(); }
go.addEventListener('pointerdown', e => { if (e.button) return; try { go.setPointerCapture(e.pointerId); } catch (x) {} down(); }); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) go.addEventListener(k, up); go.addEventListener('contextmenu', e => e.preventDefault());
go.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) down(); } }); go.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); up(); } });
// one press from a screen reader does the whole step
let pk = 0; go.addEventListener('pointerdown', () => pk = performance.now()); go.addEventListener('click', e => { if (e.detail !== 0 || performance.now() - pk < 1e3 || !S.full) return; S.intro = false; if (S.stage === 0) { S.W = 1; S.year = 0; setStage(1); } else if (S.stage === 1) { pb.fill(1); setStage(2); } else if (S.stage === 2) { ps.fill(1); setStage(3); } else restart(); pdirty = true; kick(); });
let drag = null; const loc = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
cv.parentNode.addEventListener('pointerdown', e => { if (e.button || S.stage < 1 || S.stage > 2) return; drag = loc(e); kick(); }); addEventListener('pointermove', e => { if (!drag) return; const n = loc(e), k = Math.min(24, 1 + Math.hypot(n[0] - drag[0], n[1] - drag[1]) / 14 | 0); for (let i = 1; i <= k; i++) dab(...toQ(drag[0] + (n[0] - drag[0]) * i / k, drag[1] + (n[1] - drag[1]) * i / k), .078, .5, S.stage === 2 ? .5 : .85); drag = n; }); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => drag = null);
// weather, grit and brush in front of the picture
const fade = [1, 1, 1], P = [], rnd = (a, b) => a + Math.random() * (b - a), TOOL = {};
function front(dt, wt, tool) { ctx.clearRect(0, 0, cw, ch); if (RM.matches) { P.length = 0; return; } const area = cw * ch / 9e5, add = (k, n) => { n *= dt * area; n = (n | 0) + (Math.random() < n % 1 ? 1 : 0); while (n-- > 0 && P.length < 900) P.push(k()); }, sc = Math.max(.62, ch / 860);
  if (wt.rain > .02) add(() => ({k: 0, x: rnd(-60, cw), y: -30, v: rnd(1100, 1500), z: rnd(.4, 1)}), 420 * wt.rain); if (wt.snow > .02) add(() => ({k: 1, x: rnd(-20, cw + 60), y: -8, v: rnd(60, 150), z: rnd(.8, 2.6), p: rnd(0, 6)}), 120 * wt.snow); if (wt.leaf > .02) add(() => ({k: 2, x: rnd(-40, cw), y: rnd(-20, ch * .4), v: rnd(60, 120), z: rnd(3.5, 7), p: rnd(0, 6), c: ['#b4501a', '#c9862a', '#8f2f16', '#d9a23a'][Math.random() * 4 | 0]}), 26 * wt.leaf);
  ['rain', 'snow', 'leaf'].forEach((n, i) => fade[i] = wt[n] > .02 ? 1 : Math.max(0, fade[i] - dt * 3.2));
  if (tool && S.stage === 1) { const [x, y] = tool, ox = x - 170 * sc, oy = y + 235 * sc; let g = ctx.createLinearGradient(ox, oy, x, y); g.addColorStop(0, 'rgba(255,250,238,0)'); g.addColorStop(.3, 'rgba(255,250,238,.40)'); g.addColorStop(1, 'rgba(255,248,232,.08)'); ctx.fillStyle = g; const w = 44 * sc; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(x - .81 * w, y - .59 * w); ctx.lineTo(x + .81 * w, y + .59 * w); ctx.fill(); g = ctx.createRadialGradient(x, y, 0, x, y, 92 * sc); g.addColorStop(0, 'rgba(255,246,228,.6)'); g.addColorStop(1, 'rgba(255,246,228,0)'); ctx.fillStyle = g; ctx.fillRect(x - 92 * sc, y - 92 * sc, 184 * sc, 184 * sc); for (let i = 0; i < 7; i++) { const a = rnd(0, 6.28), v = rnd(60, 420) * sc; P.push({k: 3, x: x + rnd(-20, 20), y: y + rnd(-20, 20), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, l: rnd(.25, .8), z: rnd(.7, 2.2) * sc, c: Math.random() < .35 ? '#6e675d' : '#f2e6cf'}); } if (Math.random() < .7) P.push({k: 4, x, y, vx: rnd(-50, 70), vy: rnd(-70, 10), l: 1.3, r: rnd(24, 60) * sc}); }
  for (let i = P.length; i--;) { const p = P[i]; let dead; ctx.globalAlpha = p.k < 3 ? fade[p.k] : 1; if (p.k === 0) { p.y += p.v * dt; p.x += p.v * .10 * dt; ctx.strokeStyle = `rgba(225,235,245,${.34 * p.z})`; ctx.lineWidth = p.z; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 2.6 * p.z, p.y - 27 * p.z); ctx.stroke(); dead = p.y > ch + 30; }
    else if (p.k === 1) { p.y += p.v * dt; p.x += (Math.sin(S.T * 1.4 + p.p) * 26 - 18) * dt; ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.z, 0, 7); ctx.fill(); dead = p.y > ch + 9; }
    else if (p.k === 2) { p.y += p.v * dt; p.x += (90 + Math.sin(S.T * 2 + p.p) * 80) * dt; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(S.T * 1.6 + p.p); ctx.scale(1, .35 + .6 * Math.abs(Math.sin(S.T * 2.3 + p.p))); ctx.fillStyle = p.c; ctx.beginPath(); ctx.moveTo(-p.z, 0); ctx.quadraticCurveTo(0, -p.z * .9, p.z, 0); ctx.quadraticCurveTo(0, p.z * .9, -p.z, 0); ctx.fill(); ctx.restore(); dead = p.y > ch + 9 || p.x > cw + 30; }
    else if (p.k === 3) { p.l -= dt; p.vy += 620 * dt; p.x += p.vx * dt; p.y += p.vy * dt; ctx.globalAlpha = Math.max(0, Math.min(1, p.l * 2)); ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.z, p.z); ctx.globalAlpha = 1; dead = p.l <= 0; }
    else { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += 60 * dt; const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, `rgba(246,236,216,${Math.max(0, p.l / 1.3) * .16})`); g.addColorStop(1, 'rgba(246,236,216,0)'); ctx.fillStyle = g; ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); dead = p.l <= 0; }
    if (dead || p.k < 3 && !fade[p.k]) P.splice(i, 1); }
  ctx.globalAlpha = 1;
  const im = S.stage === 1 ? TOOL.gun : TOOL.brush; if (tool && im && S.stage < 3) { const w = (S.stage === 1 ? 250 : 300) * sc; ctx.save(); ctx.translate(...tool); if (S.stage === 2) ctx.rotate(-.42 + .035 * Math.sin(S.T * 9)); else ctx.translate(-150 * sc + rnd(-1, 1), 208 * sc + rnd(-1, 1)); const h = w * im.height / im.width; if (S.stage === 1) ctx.drawImage(im, -w * .93, -h * .05, w, h); else ctx.drawImage(im, -w * .185, -h * .115, w, h); ctx.restore(); } }
let last = 0, raf = 0, chk = 0;
const kick = () => { if (!raf && S.vis && S.ready && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } }, stop = () => { cancelAnimationFrame(raf); raf = 0; up(); drag = null; };
function tick(now) { raf = 0; const dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now; S.T += dt; let tool = null;
  if (S.intro) { S.year = Math.min(0, S.year + dt * .62); if (S.year >= 0) S.intro = false; }
  else if (S.hold && S.stage === 0) { S.year += dt / 1.5; S.W = Math.min(1, S.W + dt / 9); }
  else if (S.hold && S.stage < 3) { S.sweep += dt / 9; if (S.sweep >= 1) S.sweep = 0; for (let i = 0; i < 3; i++) dab(...path(Math.max(0, S.sweep - dt / 9 * i / 3)), .082, dt * (S.stage === 2 ? 16 : 9), S.stage === 2 ? .42 : .85); tool = toS(...path(S.sweep)); }
  else { const w = S.stage > 0 || S.W > .30, to = Math.ceil((S.year - .001) / 4) * 4, n = Math.round(S.year); if (w) S.year = Math.min(to, S.year + dt * 1.1); else S.year += (n - S.year) * Math.min(1, dt * 4); }
  if (drag && S.stage > 0 && S.stage < 3) { dab(...toQ(...drag), .078, dt * 9, S.stage === 2 ? .5 : .85); tool = drag; }
  if (wall && (S.stage === 1 || S.stage === 2) && (chk += dt) > .15) { chk = 0; seen(); if (S.stage === 1 && S.blown > .94) { pb.fill(1); pdirty = true; up(); drag = null; setStage(2); } else if (S.stage === 2 && S.laid > .94) { ps.fill(1); pdirty = true; up(); drag = null; setStage(3); } }
  if (S.stage >= 2) for (let i = 0; i < pd.length; i++) if (ps[i] > .3 && pd[i] < 1) { pd[i] = Math.min(1, pd[i] + dt / 4.5); pdirty = true; }
  const y4 = ((S.year % 4) + 4) % 4, i0 = Math.floor(y4 + 1e-4) % 4, f = Math.max(0, y4 - Math.floor(y4 + 1e-4)), sm = f < .45 ? 0 : (f - .45) / .55, A = X[ORD[i0]] ? ORD[i0] : 'summer', B = X[ORD[(i0 + 1) % 4]] ? ORD[(i0 + 1) % 4] : A;
  const of = n => (A === n ? 1 - sm : 0) + (B === n ? sm : 0), mv = S.hold && S.stage === 0, near = n => { const d = Math.abs((y4 - n + 6) % 4 - 2); return Math.max(0, 1 - d * 1.5); }, wt = {rain: mv ? near(3.25) : 0, snow: (mv || S.intro) && S.stage === 0 ? Math.max(0, of('winter') * 1.5 - .5) : 0, leaf: mv ? Math.max(0, of('autumn') * 1.5 - .5) : 0}; if (S.stage === 3) { const t = S.T - S.done; wt.rain = t < 3 ? 0 : t < 13 ? Math.min(1, (t - 3) / 1.5) : Math.max(0, 1 - (t - 13) / 2); }
  S.rain += (wt.rain - S.rain) * Math.min(1, dt * 3);
  if (pdirty) { for (let i = 0; i < pb.length; i++) { pa[i * 4] = pb[i] * 255; pa[i * 4 + 1] = ps[i] * 255; pa[i * 4 + 2] = pd[i] * 255; pa[i * 4 + 3] = 255; } bind(6, X.paint); gl.texSubImage2D(3553, 0, 0, 0, PW, PH, 6408, 5121, pa); pdirty = false; }
  bind(0, X[A]); bind(1, X[B]); bind(6, X.paint); bind(7, X.cloud); if (HON) bind(8, X.summer); for (const k of ['gray', 'bare', 'wet', 'mask']) bind(UN[k], X[k] && X.mask ? X[k] : X.paint0);
  const c = (n, a) => gl.uniform3fv(u[n], a); c('skA0', SKY[A][0]); c('skA1', SKY[A][1]); c('skB0', SKY[B][0]); c('skB1', SKY[B][1]); gl.uniform4fv(u.crop, crop); gl.uniform1f(u.sm, sm); gl.uniform1f(u.W, S.W); gl.uniform1f(u.T, S.T); gl.uniform1f(u.rain, S.rain); gl.drawArrays(4, 0, 3);
  front(dt, wt, tool); raf = requestAnimationFrame(tick); }
X.paint0 = tex(null, 1, 1, new Uint8Array([0, 0, 0, 255]));
new IntersectionObserver(e => { S.vis = e[e.length - 1].isIntersecting; if (S.vis) kick(); else stop(); }).observe(cv); document.addEventListener('visibilitychange', () => document.hidden ? stop() : kick());
new ResizeObserver(() => { size(); kick(); }).observe(cv.parentNode); cv.addEventListener('webglcontextlost', () => { st.classList.remove('live'); S.ready = false; stop(); });
if (RM.matches) { S.intro = false; S.year = 0; }
go.disabled = true;
Promise.all((RM.matches ? ['summer'] : ['summer', 'winter', 'spring']).map(load)).then(() => { size(); S.ready = true; st.classList.add('live'); kick(); return Promise.all(['mask', 'gray', 'bare', 'wet', 'autumn', 'winter', 'spring'].filter(n => !X[n]).map(load)); }).then(() => new Promise(ok => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = PW; c.height = PH; const g = c.getContext('2d'); g.drawImage(i, 0, 0, PW, PH); const d = g.getImageData(0, 0, PW, PH).data; wall = new Uint8Array(PW * PH); for (let k = 0; k < wall.length; k++) wall[k] = d[k * 4 + 1] > 150 ? 1 : 0; ok(); }; i.src = dir + 'mask.webp'; })).then(() => { S.full = true; go.disabled = false; for (const n of ['brush', 'gun']) { const b = new Image(); b.onload = () => TOOL[n] = b; b.src = 'assets/' + n + '.webp'; } }).catch(e => { console.warn('cabin', e); });
window.__c = () => ({year: S.year, W: S.W, stage: S.stage, blown: S.blown, laid: S.laid, rain: S.rain, full: S.full, P: P.length, crop, raf: !!raf});
window.__set = o => { S.intro = false; if (o.stage != null) setStage(o.stage); for (const k of ['year', 'W', 'rain']) if (k in o) S[k] = o[k]; if ('blow' in o) pb.fill(o.blow); if ('lay' in o) ps.fill(o.lay); if ('dry' in o) pd.fill(o.dry); pdirty = true; kick(); };
})();
