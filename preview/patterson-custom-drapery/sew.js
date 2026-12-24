/* Sew the room: the photo starts with plain muslin drapes and pillows. Pull the needle along each seam and the real fabric fills in. */
(() => {
const $ = s => document.querySelector(s), hero = $('#hero'), room = $('#room'), gc = $('#gl'), tc = $('#thread'), nd = $('#needle'), cue = $('#cue'), cuet = $('#cuet'), again = $('#again'), knot = $('#knot');
const RM = matchMedia('(prefers-reduced-motion:reduce)');
const IW = 1920, IH = 1280, R = [400, 230, 1000, 570];
// seams, in photo pixels
const mk = p => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { p, L, len: L.at(-1) }; };
const lum = [[1024, 730], [1080, 738], [1130, 744.5], [1180, 752], [1206, 754], [1217, 715], [1228, 680], [1229.5, 655], [1200, 657], [1170, 663], [1130, 664], [1090, 662], [1055, 658.5], [1024, 653.5]];
const S = [{ s: [mk([[442, 258], [441, 789]])], gap: 14, box: [300, 150, 860, 860], cue: 'Pull the needle down the drape' }, { s: [mk([[712, 318], [710, 727]]), mk([[845, 348], [841, 681]])], gap: 13, box: [560, 210, 980, 800], cue: 'Now the pair at the window' }, { s: [mk(lum)], gap: 11, box: [880, 500, 1420, 840], cue: 'Last seam, around the pillow' }];
const at = (m, t) => { const d = Math.max(0, Math.min(1, t)) * m.len; let i = 1; while (i < m.L.length - 1 && m.L[i] < d) i++; const a = m.p[i - 1], b = m.p[i], u = (d - m.L[i - 1]) / (m.L[i] - m.L[i - 1]); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const prog = [0, 0, 0], want = [0, 0, 0]; let step = 0, held = false, touched = false, auto = false, W, H, ox, oy, rw, rh, dpr, cam, camTo, gl, U, last = 0, raf = 0, seen = true, fallen = null, still = 0, nudge = 0;

/* camera: fit a box, grow it to the frame's shape, stay inside the photo */
const frame = b => { let w = b[2] - b[0], h = b[3] - b[1]; const a = rw / rh; w / h < a ? w = h * a : h = w / a; if (w > IW) { h *= IW / w; w = IW; } if (h > IH) { w *= IH / h; h = IH; } const x = Math.max(0, Math.min(IW - w, (b[0] + b[2]) / 2 - w / 2)), y = Math.max(0, Math.min(IH - h, (b[1] + b[3]) / 2 - h / 2)); return [x, y, w, h]; };
const full = () => rw / rh < 1 ? [330, 0, 1420, IH] : [0, 0, IW, IH];
const aim = now => { camTo = frame(step < 3 ? S[step].box : full()); if (now || !cam) cam = camTo.slice(); };
const X = x => ox + (x - cam[0]) / cam[2] * rw, Y = y => oy + (y - cam[1]) / cam[3] * rh, K = () => rw / cam[2];

/* thread: small rope simulation, in screen pixels */
const rope = n => ({ x: new Float32Array(n), y: new Float32Array(n), px: new Float32Array(n), py: new Float32Array(n), n, ok: false });
const lead = rope(30), tail = rope(18);
const lay = (r, a, b, sag) => { for (let i = 0; i < r.n; i++) { const u = i / (r.n - 1); r.px[i] = r.x[i] = a[0] + (b[0] - a[0]) * u; r.py[i] = r.y[i] = a[1] + (b[1] - a[1]) * u + sag * 4 * u * (1 - u); } r.ok = true; };
const pull = (r, a, b, len, dt) => { const g = 1500 * dt * dt, n = r.n; for (let i = 0; i < n; i++) { const vx = (r.x[i] - r.px[i]) * .965, vy = (r.y[i] - r.py[i]) * .965; r.px[i] = r.x[i]; r.py[i] = r.y[i]; r.x[i] += vx; r.y[i] += vy + g; }
 const L = len / (n - 1); for (let k = 0; k < 16; k++) { if (a) { r.x[0] = a[0]; r.y[0] = a[1]; } if (b) { r.x[n - 1] = b[0]; r.y[n - 1] = b[1]; } for (let i = 1; i < n; i++) { const dx = r.x[i] - r.x[i - 1], dy = r.y[i] - r.y[i - 1], d = Math.hypot(dx, dy) || 1e-3; if (d <= L) continue; const q = (d - L) / d / 2; r.x[i - 1] += dx * q; r.y[i - 1] += dy * q; r.x[i] -= dx * q; r.y[i] -= dy * q; } } if (a) { r.x[0] = a[0]; r.y[0] = a[1]; } if (b) { r.x[n - 1] = b[0]; r.y[n - 1] = b[1]; } };

/* the photo */
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0,1);}';
const FS = `precision highp float;varying vec2 v;uniform sampler2D A,B,M;uniform vec4 c;uniform vec3 g;uniform vec3 n;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float s(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=c.xy+v*c.zw;vec3 a=texture2D(A,q/vec2(1920.,1280.)).rgb;vec2 r=(q-vec2(400.,230.))/vec2(1000.,570.);
if(r.x>.001&&r.x<.999&&r.y>.001&&r.y<.999){vec4 m=texture2D(M,r);float id=floor((m.b*255.-20.)/100.+.5);float t=id<.5?g.x:id<1.5?g.y:g.z;
float w=(s(q*vec2(.9,.06))-.5)*.05+(s(q*.045)-.5)*.07+(s(q*vec2(.05,.8))-.5)*.02;float e=t*1.09-m.g-.03+w*smoothstep(0.,.06,t)*(1.-smoothstep(.94,1.,t));
float k=t<=.0005?0.:t>=.9995?1.:smoothstep(-.004,.012,e);vec3 b=texture2D(B,r).rgb;
float d=length(q-n.xy);b*=1.-n.z*.13*smoothstep(60.,8.,d)*(.6+.4*sin(d*.5));
a=mix(a,b,m.r*(1.-k));}
gl_FragColor=vec4(a,1.);}`;
const load = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
const init = async () => {
 gl = gc.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true }); if (!gl) return false;
 const im = await Promise.all(['room.webp', 'muslin.webp', 'map.png'].map(n => load('assets/' + n)));
 const pr = gl.createProgram(); for (const [t, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return false; } gl.attachShader(pr, s); }
 gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false; gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr); gl.useProgram(pr); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
 U = {}; for (const n of ['A', 'B', 'M', 'c', 'g', 'n']) U[n] = gl.getUniformLocation(pr, n);
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
 im.forEach((m, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, m); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); });
 gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1); gl.uniform1i(U.M, 2); return true;
};
const layout = () => { const h = hero.getBoundingClientRect(), r = room.getBoundingClientRect(); W = h.width; H = h.height; ox = r.left - h.left; oy = r.top - h.top; rw = r.width; rh = r.height; dpr = Math.min(2, devicePixelRatio || 1); for (const [c, w, q] of [[tc, W, H], [gc, rw, rh]]) { c.width = Math.round(w * dpr); c.height = Math.round(q * dpr); } gl.viewport(0, 0, gc.width, gc.height); aim(true); lead.ok = tail.ok = false; wake(); };

/* needle pose: tip rides the seam, eye trails behind and above it */
let nx = 0, ny = 0, na = Math.PI / 2, flying = false, fvx = 0, fvy = 0;
const NL = () => Math.max(66, Math.min(92, rw * .1));
const seat = () => { const q = at(S[Math.min(step, 2)].s[0], prog[Math.min(step, 2)]); return [X(q[0]), Y(q[1]), q[2]]; };
const eye = () => { const l = NL(); return [nx - Math.cos(na) * l, ny - Math.sin(na) * l]; };
const knotAt = () => { const h = hero.getBoundingClientRect(), k = knot.getClientRects()[0], fs = parseFloat(getComputedStyle(knot).fontSize); return [k.left - h.left + k.width * .5, k.top - h.top + k.height / 2 + fs * .27]; };

const c = tc.getContext('2d');
const strand = (r, al = 1) => { const p = () => { c.beginPath(); c.moveTo(r.x[0], r.y[0]); for (let i = 1; i < r.n - 1; i++) c.quadraticCurveTo(r.x[i], r.y[i], (r.x[i] + r.x[i + 1]) / 2, (r.y[i] + r.y[i + 1]) / 2); c.lineTo(r.x[r.n - 1], r.y[r.n - 1]); };
 c.globalAlpha = al; c.lineCap = c.lineJoin = 'round'; c.save(); c.translate(3, 5); p(); c.strokeStyle = 'rgba(10,30,36,.16)'; c.lineWidth = 3.4; c.stroke(); c.restore(); p(); c.strokeStyle = '#a92514'; c.lineWidth = 3; c.stroke(); p(); c.strokeStyle = '#e8452d'; c.lineWidth = 2; c.stroke(); c.setLineDash([2.4, 3.4]); p(); c.strokeStyle = 'rgba(255,190,170,.75)'; c.lineWidth = .9; c.stroke(); c.setLineDash([]); c.globalAlpha = 1; };
const stitches = () => { const k = K(); S.forEach((q, i) => { if (prog[i] <= 0) return; for (const m of q.s) { const n = Math.round(m.len / q.gap), dash = .62; for (let j = 0; j < n; j++) { const t0 = (j + .19) / n, t1 = (j + .19 + dash) / n; if (t0 > prog[i]) break; const a = at(m, t0), b = at(m, Math.min(t1, prog[i])), x0 = X(a[0]), y0 = Y(a[1]), x1 = X(b[0]), y1 = Y(b[1]), w = Math.max(1.6, Math.min(4.2, 2.9 * k)); c.lineCap = 'round'; c.strokeStyle = 'rgba(8,24,30,.38)'; c.lineWidth = w; c.beginPath(); c.moveTo(x0 + w * .4, y0 + w * .5); c.lineTo(x1 + w * .4, y1 + w * .5); c.stroke(); c.strokeStyle = '#e03a22'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = 'rgba(255,196,178,.8)'; c.lineWidth = w * .3; c.beginPath(); c.moveTo(x0 - w * .18, y0); c.lineTo(x1 - w * .18, y1); c.stroke(); } } }); };
const needle = () => { const l = NL(), w = l * .037; const body = () => { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-l * .3, -w, -l * .8, -w); c.quadraticCurveTo(-l * 1.06, -w * 1.15, -l * 1.08, 0); c.quadraticCurveTo(-l * 1.06, w * 1.15, -l * .8, w); c.quadraticCurveTo(-l * .3, w, 0, 0); };
 c.save(); c.translate(nx + (held ? 5 : 8), ny + (held ? 7 : 12)); c.rotate(na); body(); c.fillStyle = 'rgba(8,24,30,.28)'; c.filter = 'blur(3px)'; c.fill(); c.filter = 'none'; c.restore();
 c.save(); c.translate(nx, ny); c.rotate(na); body(); const g = c.createLinearGradient(0, -w, 0, w); g.addColorStop(0, '#6e7f86'); g.addColorStop(.32, '#fdffff'); g.addColorStop(.55, '#b4c2c7'); g.addColorStop(1, '#4c5c63'); c.fillStyle = g; c.fill(); c.lineWidth = .7; c.strokeStyle = 'rgba(20,40,48,.55)'; c.stroke(); c.beginPath(); c.ellipse(-l * .985, 0, l * .055, w * .5, 0, 0, 7); c.fillStyle = '#20343b'; c.fill(); c.restore(); };

const say = t => { if (cuet.textContent !== t) cuet.textContent = t; };
const place = () => { nd.style.transform = `translate(${nx - ox - Math.cos(na) * NL() * .42}px,${ny - oy - Math.sin(na) * NL() * .42}px)`; };
const finish = snap => { prog[step] = want[step] = 1; held = auto = false; if (step === 0) fallen = { t: 0 }; step++; aim(snap); if (step < 3) { say(S[step].cue); nd.setAttribute('aria-valuenow', 0); if (snap) { const q = seat(); nx = q[0]; ny = q[1]; na = q[2]; } else flying = true; tail.ok = false; } else { nd.hidden = true; say('The room, sewn'); again.hidden = false; if (document.activeElement === nd || snap) again.focus({ preventScroll: true }); } wake(); };

const tick = t => { raf = 0; const dt = Math.min(.032, (t - last) / 1000 || .016); last = t; let busy = false; const calm = RM.matches;
 // camera
 for (let i = 0; i < 4; i++) { const d = camTo[i] - cam[i]; if (Math.abs(d) > .15) { cam[i] = calm ? camTo[i] : cam[i] + d * (1 - Math.exp(-dt * 3.4)); busy = true; } else cam[i] = camTo[i]; }
 if (step < 3) {
  if (auto) want[step] = Math.min(1, want[step] + dt / (step === 2 ? 1.7 : 1.15));
  const d = want[step] - prog[step]; if (Math.abs(d) > .0004) { prog[step] += calm ? d : d * (1 - Math.exp(-dt * (auto ? 22 : 16))); busy = true; } else prog[step] = want[step];
  if (prog[step] > .985 && !flying) { finish(false); }
 }
 if (step < 3) {
  const q = seat(); let dip = 0; if (!touched && !calm && step === 0 && nudge < 14) { nudge += dt; const p = nudge % 3.4; dip = p < .9 ? Math.sin(p / .9 * Math.PI) * 20 : 0; busy = true; }
  const tilt = step === 2 ? .42 : .3; let ta = q[2] + (step === 2 ? tilt : tilt);
  if (flying) { const k = 70, z = 15; fvx += ((q[0] - nx) * k - fvx * z) * dt; fvy += ((q[1] - ny) * k - fvy * z) * dt; nx += fvx * dt; ny += fvy * dt; busy = true; if (Math.hypot(q[0] - nx, q[1] - ny) < 1.2 && Math.hypot(fvx, fvy) < 14 || calm) { flying = false; fvx = fvy = 0; } }
  else { nx = q[0]; ny = q[1] + dip; }
  let da = ta - na; da = Math.atan2(Math.sin(da), Math.cos(da)); if (Math.abs(da) > .004) { na += calm ? da : da * (1 - Math.exp(-dt * 9)); busy = true; }
  place(); nd.setAttribute('aria-valuenow', Math.round(prog[step] * 100));
 }
 // threads
 const steps = 2, e = eye(), kn = knotAt();
 const st = S[0].s[0], a0 = at(st, 0), s0 = [X(a0[0]), Y(a0[1])];
 if (step === 0) { const end = prog[0] > .004 ? s0 : e, dist = Math.hypot(end[0] - kn[0], end[1] - kn[1]), len = dist * 1.09 + 16; if (!lead.ok) { lay(lead, kn, end, dist * .16); for (let i = 0; i < 120; i++) pull(lead, kn, end, len, .016); } if (!calm) for (let i = 0; i < steps; i++) pull(lead, kn, end, len, dt / steps); else lay(lead, kn, end, dist * .16); }
 else if (fallen) { fallen.t += dt; if (calm || fallen.t > 1) fallen = null; else { pull(lead, kn, null, 1e4, dt); busy = true; } }
 if (step < 3 && (prog[step] > .004 || step > 0)) { const q = at(S[step].s[0], prog[step]), a = prog[step] > .004 && !flying ? [X(q[0]), Y(q[1])] : null, l = NL(), len = a ? l * 1.75 : l * 1.5; if (!tail.ok) lay(tail, a || [e[0], e[1] + len * .8], e, 0); if (!calm) for (let i = 0; i < steps; i++) pull(tail, a, e, len, dt / steps); else lay(tail, a || [e[0], e[1] + len * .8], e, a ? 26 : 0); }
 // draw
 gl.uniform4f(U.c, cam[0], cam[1], cam[2], cam[3]); gl.uniform3f(U.g, prog[0], prog[1], prog[2]); const q = step < 3 ? at(S[step].s[0], prog[step]) : [0, 0]; gl.uniform3f(U.n, q[0], q[1], step < 3 && prog[step] > .01 && !flying ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
 c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.beginPath(); c.rect(ox, oy, rw, rh); c.clip(); stitches(); c.restore();
 if (step === 0) strand(lead); else if (fallen) strand(lead, Math.max(0, 1 - fallen.t));
 if (step < 3) { if (prog[step] > .004 || step > 0) strand(tail); needle(); }
 // rope still moving?
 let mv = 0; const live = step === 0 ? prog[0] > .004 ? [lead, tail] : [lead] : [tail]; for (const r of live) if (r.ok) { r.ox ||= new Float32Array(r.n); r.oy ||= new Float32Array(r.n); for (let i = 0; i < r.n; i++) { mv = Math.max(mv, Math.abs(r.x[i] - r.ox[i]) + Math.abs(r.y[i] - r.oy[i])); r.ox[i] = r.x[i]; r.oy[i] = r.y[i]; } } if (mv > .06) still = 0; else still++; if (!calm && step < 3 && still < 12) busy = true;
 window.__draws = (window.__draws || 0) + 1; if ((busy || held) && seen && !document.hidden && !raf) raf = requestAnimationFrame(tick); };
const wake = () => { still = 0; if (!raf && gl) { last = performance.now(); raf = requestAnimationFrame(tick); } };

/* hand */
const near = (x, y) => { const m = S[step].s[0]; let best = 1e9, bt = prog[step]; for (let i = 0; i <= 120; i++) { const t = i / 120; if (step === 2 && Math.abs(t - want[step]) > .3) continue; const q = at(m, t), d = Math.hypot(X(q[0]) - x, Y(q[1]) - y) + (step === 2 ? Math.abs(t - want[step]) * 40 : 0); if (d < best) { best = d; bt = t; } } return bt; };
let off = [0, 0], down = null;
nd.addEventListener('pointerdown', e => { if (e.button || step > 2) return; e.preventDefault(); nd.focus({ preventScroll: true, focusVisible: false }); const h = hero.getBoundingClientRect(); held = true; touched = true; auto = false; flying = false; off = [nx - (e.clientX - h.left), ny - (e.clientY - h.top)]; down = [e.clientX, e.clientY, performance.now(), false]; nd.setPointerCapture(e.pointerId); wake(); });
nd.addEventListener('pointermove', e => { if (!held || step > 2) return; if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) down[3] = true; if (!down[3]) return; const h = hero.getBoundingClientRect(); let t = near(e.clientX - h.left + off[0], e.clientY - h.top + off[1]); if (t > .96) t = 1; want[step] = t; wake(); });
const up = () => { if (!held) return; held = false; if (down && !down[3] && performance.now() - down[2] < 500) auto = true; wake(); };
nd.addEventListener('pointerup', up); nd.addEventListener('pointercancel', () => { held = false; wake(); }); nd.addEventListener('lostpointercapture', up);
nd.addEventListener('keydown', e => { if (step > 2) return; const k = { ArrowDown: .1, ArrowRight: .1, ArrowUp: -.1, ArrowLeft: -.1, PageDown: .3, PageUp: -.3, Home: -1, End: 1, Enter: 1, ' ': 1 }[e.key]; if (!k) return; e.preventDefault(); touched = true; auto = flying = false; const v = Math.max(0, Math.min(1, want[step] + k)); want[step] = prog[step] = v; tail.ok = false; if (v > .985) finish(true); wake(); });
again.addEventListener('click', e => { prog.fill(0); want.fill(0); step = 0; fallen = null; lead.ok = tail.ok = false; again.hidden = true; nd.hidden = false; nd.setAttribute('aria-valuenow', 0); say(S[0].cue); aim(e.detail === 0 || RM.matches); touched = true; if (e.detail === 0) nd.focus({ preventScroll: true }); wake(); });

(async () => { let ok = false; try { ok = await init(); } catch (e) { ok = false; } if (!ok) { gl = null; gc.remove(); return; } await (document.fonts?.ready); nd.hidden = cue.hidden = false; layout(); room.querySelector('img').style.visibility = 'hidden'; let lw = innerWidth; new ResizeObserver(() => { const r = room.getBoundingClientRect(), h = hero.getBoundingClientRect(); if (Math.abs(r.width - rw) > 1 || Math.abs(r.height - rh) > 1 || Math.abs(h.height - H) > 1) layout(); }).observe(hero); new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(hero); document.addEventListener('visibilitychange', wake); gc.addEventListener('webglcontextlost', () => { room.querySelector('img').style.visibility = ''; gc.hidden = nd.hidden = cue.hidden = true; tc.hidden = true; gl = null; });
 window.__sew = { prog, get step() { return step; }, get cam() { return cam; }, needle: () => [nx, ny] }; })();
})();
