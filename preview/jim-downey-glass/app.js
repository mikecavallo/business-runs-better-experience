(() => {
const $ = s => document.querySelector(s);
const pieces = [
  { n: 'Sea Turtle Hatchling', src: 'assets/g-hatchling.webp', a: [58, 62, 70], b: [236, 238, 240], twist: 1 },
  { n: 'Dragonfly', src: 'assets/dragonfly.webp', a: [38, 176, 74], b: [196, 214, 70], twist: 1 },
  { n: 'Hummingbird', src: 'assets/hummingbird.webp', a: [36, 104, 214], b: [36, 104, 214], twist: 0 },
  { n: 'Sea Glass Seahorse', src: 'assets/seahorse.webp', a: [196, 158, 232], b: [214, 186, 236], twist: 1 },
  { n: 'Santa Ducky', src: 'assets/ducky.webp', a: [255, 158, 20], b: [255, 158, 20], twist: 0 }];
let cur = 0;
window.JDG = { pieces,
  show(i) { if (i < 0) return; cur = i; $('#cn').textContent = pieces[i].n; clearTimeout(this.t); this.t = setTimeout(() => { $('#cap').classList.add('on'); $('#cue').classList.remove('off'); }, this.used ? 620 : 380); document.querySelectorAll('.rod').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); if (this.used++) $('#cue').textContent = 'Now try another color'; },
  wait() { clearTimeout(this.t); $('#cap').classList.remove('on'); $('#cue').classList.add('off'); }, used: 0 };

// ---- the piece in the globe goes to the form ----
const pick = $('#pick');
$('#want').addEventListener('click', () => { const p = pieces[cur]; pick.hidden = false; pick.querySelector('img').src = p.src; pick.querySelector('b').textContent = p.n; });
$('#drop').addEventListener('click', () => { pick.hidden = true; $('#form').elements.name.focus({ preventScroll: true }); });
$('#form').addEventListener('submit', e => { e.preventDefault(); $('#note').textContent = 'This is a design preview. Please contact Jim Downey Glass at (910) 228-5461.'; });

// ---- the marble: scroll handle, and a real marble's upside-down view of the shelf ----
const rail = $('#rail'), run = $('#run'), mb = $('#marble'), cv = mb.querySelector('canvas'), figs = [...rail.querySelectorAll('figure')];
const RM = matchMedia('(prefers-reduced-motion: reduce)');
let span = 1, max = 1, size = 92, tx = 0, goal = null, raf = 0, last = 0, vel = 0;
const measure = () => { size = mb.offsetWidth; const c = getComputedStyle(run); span = run.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight) - size; max = rail.scrollWidth - rail.clientWidth; strip(); place(); };
const gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false }); let U, tw = 1, th = 1;
if (gl) {
  const sh = (t, x) => { const o = gl.createShader(t); gl.shaderSource(o, x); gl.compileShader(o); return o; }, p = gl.createProgram();
  gl.attachShader(p, sh(35633, 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p, sh(35632, `precision highp float;varying vec2 v;uniform sampler2D t;uniform float x,w,a;
void main(){float r=length(v);if(r>1.){gl_FragColor=vec4(0.);return;}float z=sqrt(1.-r*r);
 vec2 q=v*(1.+.9*r*r*r);                       // a ball lens turns the world over
 vec2 uv=vec2(x-q.x*w,.36+q.y*.52);vec3 c=mix(vec3(.62,.78,.80),texture2D(t,clamp(uv,0.,1.)).rgb,step(uv.y,1.)*step(0.,uv.y));
 if(uv.y<0.)c=vec3(.80,.89,.90);
 float ca=cos(a),sa=sin(a);vec3 n=vec3(v,z);    // ribbon of color rolling inside
 vec3 e=vec3(n.x*.62,n.y*.62,z*.5);vec3 k=vec3(ca*e.x-sa*e.y,sa*e.x+ca*e.y,e.z);
 float tw=k.x*cos(k.z*5.)+k.y*sin(k.z*5.),edge=1.-smoothstep(.34,.4,abs(k.x*sin(k.z*5.)-k.y*cos(k.z*5.))*0.+length(k.xy));
 float s=smoothstep(.075,.045,abs(tw))*edge;c=mix(c,mix(vec3(.05,.35,.72),vec3(.1,.72,.5),smoothstep(-.3,.3,k.z+k.x)),s*.9);
 s=smoothstep(.03,.012,abs(tw-.105))*edge;c=mix(c,vec3(.98),s*.85);
 c*=1.-.55*smoothstep(.72,1.,r);c+=vec3(.75,.88,.9)*pow(r,9.)*.35*smoothstep(-.3,.9,v.y);
 vec2 h=v-vec2(-.36,.44);float g=smoothstep(.03,-.03,abs(h.x+h.y*.25)-.13)*smoothstep(.03,-.03,abs(h.y-h.x*.2)-.1);g*=1.-.8*smoothstep(.03,.01,abs(h.x+h.y*.25));c+=g*.75;
 c+=vec3(.9,1.,1.)*.4*exp(-dot(v-vec2(.38,-.52),v-vec2(.38,-.52))*16.);
 gl_FragColor=vec4(c,smoothstep(1.,.975,r));}`));
  gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(34962, gl.createBuffer()); gl.bufferData(34962, new Float32Array([-1, -1, 3, -1, -1, 3]), 35044); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, 5126, false, 0, 0);
  U = n => gl.getUniformLocation(p, n); U = { x: U('x'), w: U('w'), a: U('a') };
  gl.bindTexture(3553, gl.createTexture()); gl.pixelStorei(37440, 1); for (const [k, v] of [[10241, 9729], [10242, 33071], [10243, 33071]]) gl.texParameteri(3553, k, v);
}
function strip() { // small copy of the shelf for the marble to look at
  if (!gl) return; const c = document.createElement('canvas'), H = figs[0].offsetHeight * 1.04, k = 170 / H; c.width = Math.min(2048, tw = rail.scrollWidth * k); th = c.height = 170; const kx = c.width / rail.scrollWidth, x = c.getContext('2d');
  x.fillStyle = '#9cc3c8'; x.fillRect(0, 0, c.width, th); for (const f of figs) { const i = f.firstElementChild; if (i.complete && i.naturalWidth) x.drawImage(i, f.offsetLeft * kx, th - i.offsetHeight * k, i.offsetWidth * kx, i.offsetHeight * k); }
  gl.texImage2D(3553, 0, 6408, 6408, 5121, c);
}
function place() {
  tx = max > 0 ? rail.scrollLeft / max * span : 0; mb.style.setProperty('--x', tx + 'px');
  const cx = rail.scrollLeft + mb.parentElement.getBoundingClientRect().left + parseFloat(getComputedStyle(run).paddingLeft) + tx + size / 2;
  let b = 0, bd = 1e9; figs.forEach((f, i) => { const d = Math.abs(f.offsetLeft + f.offsetWidth / 2 - cx); if (d < bd) { bd = d; b = i; } });
  mb.setAttribute('aria-valuenow', b + 1); mb.setAttribute('aria-valuetext', figs[b].querySelector('b').textContent);
  if (gl) { gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(U.x, cx / rail.scrollWidth); gl.uniform1f(U.w, rail.clientWidth > 700 ? 340 / rail.scrollWidth : 230 / rail.scrollWidth); gl.uniform1f(U.a, -tx / (size / 2) * -1); gl.clear(16384); gl.drawArrays(4, 0, 3); }
}
let q = 0; rail.addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; place(); }); }, { passive: true });
new ResizeObserver(measure).observe(rail);
figs.forEach(f => { const i = f.firstElementChild; i.loading = 'lazy'; i.addEventListener('load', () => measure()); });
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { figs.forEach(f => f.firstElementChild.loading = 'eager'); o.disconnect(); } }, { rootMargin: '900px' }).observe(rail);
// one mover for flicks and marble throws
function glide(t) { raf = 0; const dt = Math.min(.034, (t - last) / 1000 || .016); last = t;
  if (goal !== null) { vel = 0; if (Math.abs(goal - pos) < .6) { rail.scrollLeft = goal; goal = null; return; } pos += (goal - pos) * (1 - Math.exp(-dt * 9)); rail.scrollLeft = pos; }
  else { pos += vel * dt; vel *= Math.exp(-dt * 3.2); if (pos < 0 || pos > max) { hit = pos < 0 ? 0 : max; pos = hit; vel *= -.14; } rail.scrollLeft = pos; if (Math.abs(vel) < 60 && (goal = hit !== null ? hit : end(pos)) === null && Math.abs(vel) < 12) return; }
  raf = requestAnimationFrame(glide); }
// resting close to either end: finish the trip so the first or last photo is whole
const end = p => p > max - 150 ? max : p < 150 ? 0 : null;
let pos = 0, hit = null; const go = () => { hit = null; pos = rail.scrollLeft; if (!raf) { last = performance.now(); raf = requestAnimationFrame(glide); } }, halt = () => { cancelAnimationFrame(raf); raf = 0; goal = null; vel = 0; };
const dragger = (el, gain, mouseOnly) => { let d = null;
  el.addEventListener('pointerdown', e => { if (e.button || (mouseOnly && e.pointerType !== 'mouse')) return; halt(); d = { x: e.clientX, s: rail.scrollLeft, t: e.timeStamp, l: e.clientX, v: 0 }; el.setPointerCapture(e.pointerId); el.classList.add('drag'); });
  el.addEventListener('pointermove', e => { if (!d) return; const g = gain(); rail.scrollLeft = d.s + (e.clientX - d.x) * g; const dt = Math.max(1, e.timeStamp - d.t); d.v = d.v * .6 + (e.clientX - d.l) / dt * 1000 * g * .4; d.t = e.timeStamp; d.l = e.clientX; });
  const up = e => { if (!d) return; el.classList.remove('drag'); vel = e.timeStamp - d.t > 80 ? 0 : Math.max(-5200, Math.min(5200, d.v)); d = null; if (RM.matches) { const g = end(rail.scrollLeft); if (g !== null) rail.scrollLeft = g; } else { if (Math.abs(vel) <= 40) { vel = 0; goal = end(rail.scrollLeft); } if (vel || goal !== null) go(); } };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); };
dragger(rail, () => -1, true); dragger(mb, () => max / span, false);
const key = e => { const c = +mb.getAttribute('aria-valuenow') - 1; let n = { ArrowRight: c + 1, ArrowUp: c + 1, ArrowLeft: c - 1, ArrowDown: c - 1, Home: 0, End: figs.length - 1 }[e.key]; if (n === undefined) return; e.preventDefault(); n = Math.max(0, Math.min(figs.length - 1, n));
  // the marble sits above piece n when scroll s solves: s + left + s/max*span + r = centre of n
  const f = figs[n], left = parseFloat(getComputedStyle(run).paddingLeft) + run.getBoundingClientRect().left, s = (f.offsetLeft + f.offsetWidth / 2 - left - size / 2) / (1 + span / max); halt(); rail.scrollLeft = n === 0 ? 0 : n === figs.length - 1 ? max : Math.max(0, Math.min(max, s)); place(); };
mb.addEventListener('keydown', key);
measure();
})();
