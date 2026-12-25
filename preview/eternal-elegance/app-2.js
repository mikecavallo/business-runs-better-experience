(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', e => { if (e.target.closest('a.inert')) e.preventDefault(); });

  const burger = $('.burger'), nav = $('#nav'), sb = $('.has button');
  const menu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; }, sub = o => sb.setAttribute('aria-expanded', o);
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  sb.addEventListener('click', () => sub(sb.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => { if (!e.target.closest('.has')) sub(false); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { menu(false); } });
  document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (sb.getAttribute('aria-expanded') === 'true') { sub(false); sb.focus(); } else if (nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // The veil: a sheet of tulle in WebGL. Each row follows the one above it, and touches ripple across.
  // frames are drawn off screen and copied to the page: without graphics acceleration Chrome loses parts of a WebGL canvas on scroll
  const flat = cv => {
    const off = document.createElement('canvas'), gl = off.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true }); if (!gl) return null;
    const out = cv.getContext('2d'); if (!out) return null;
    gl.fit = () => { if (off.width !== cv.width || off.height !== cv.height) { off.width = cv.width; off.height = cv.height; } gl.viewport(0, 0, cv.width, cv.height); };
    gl.copy = () => { if (cv.width && cv.height) { out.globalCompositeOperation = 'copy'; out.drawImage(off, 0, 0); } };
    off.addEventListener('webglcontextlost', e => { e.preventDefault(); cv.dispatchEvent(new Event('webglcontextlost')); });
    return gl;
  };
  const hero = $('.hero'), pic = $('.pic'), cv = $('.veil'), lift = $('#lift'), gl = flat(cv);
  let open = false;
  if (!gl) lift.hidden = true; else {
    const C = 72, R = 44, n = (C + 1) * (R + 1), pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), nor = new Float32Array(n * 4), idx = [];
    for (let j = 0; j <= R; j++) for (let i = 0; i <= C; i++) { const k = j * (C + 1) + i; uv[k * 2] = i / C; uv[k * 2 + 1] = j / R; if (i < C && j < R) idx.push(k, k + 1, k + C + 1, k + 1, k + C + 2, k + C + 1); }
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
    gl.getExtension('OES_standard_derivatives');
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec3 p;attribute vec2 t;attribute vec4 m;uniform vec2 s;varying vec2 v;varying vec4 k;void main(){v=t;k=m;gl_Position=vec4(p.x/s.x*2.-1.,1.-p.y/s.y*2.,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec2 v;varying vec4 k;uniform vec2 z;
float ring(vec2 q,float r,float w){return 1.-smoothstep(w,w+.05,abs(length(q)-r));}
void main(){vec3 N=normalize(k.xyz);float d=k.w;float lit=clamp(dot(N,normalize(vec3(-.45,-.25,.85))),0.,1.);float edge=1.-abs(N.z);
 vec2 g=v*z/8.;g=vec2(g.x+g.y,g.x-g.y);vec2 f=fwidth(g);vec2 a=abs(fract(g)-.5);float net=max(1.-smoothstep(.06,.06+f.x*1.2,.5-a.x),1.-smoothstep(.06,.06+f.y*1.2,.5-a.y));net=mix(net,.3,clamp(max(f.x,f.y)*1.5-.35,0.,1.));
 float al=.13+.2*net+.62*edge;al=1.-pow(1.-clamp(al,0.,.94),d);
 float n=floor(z.x/46.+.5);float u=v.x*n;vec2 c=vec2(fract(u)-.5,(1.-v.y)*z.y/46.);
 float scal=.42-sqrt(max(0.,.25-c.x*c.x))*.84;if(c.y<scal)discard;
 float lace=1.-smoothstep(.0,.07,c.y-scal);lace=max(lace,ring(c-vec2(0.,.62),.2,.035));lace=max(lace,1.-smoothstep(.07,.1,length(c-vec2(0.,.62))));
 for(int i=0;i<6;i++){float w=float(i)*1.0472;lace=max(lace,1.-smoothstep(.052,.085,length(c-vec2(0.,.62)-.31*vec2(cos(w),sin(w)))));}
 vec2 e=vec2(fract(u+.5)-.5,c.y-1.12);lace=max(lace,ring(e,.13,.03));lace=max(lace,1.-smoothstep(.02,.05,abs(c.y-1.42)));lace=max(lace,1.-smoothstep(.02,.05,abs(c.y-1.55)));
 if(c.y>1.62){vec2 h=v*z/64.;h.x+=mod(floor(h.y),2.)*.5;lace=max(lace,.62*(1.-smoothstep(.028,.05,length(fract(h)-.5))));}
 al=max(al,lace*.92);vec3 col=mix(vec3(.86,.74,.78),vec3(1.,.985,.98),.2+.8*lit);gl_FragColor=vec4(col*al,al);}`));
    gl.linkProgram(pr); gl.useProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(pr)); cv.remove(); lift.hidden = true; return rest(); }
    const buf = (d, name, w, dyn) => { const b = gl.createBuffer(), l = gl.getAttribLocation(pr, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, w, gl.FLOAT, false, 0, 0); return b; };
    const bp = buf(pos, 'p', 3, 1), bn = buf(nor, 'm', 4, 1); buf(uv, 't', 2); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    let W, H, X0, VW, VH, D; const small = () => innerWidth <= 760;
    const size = () => { const p = pic.getBoundingClientRect(), h = hero.getBoundingClientRect(), L = small() ? 0 : Math.min(84, h.width * .055); D = Math.min(2, devicePixelRatio || 1); VW = p.width + L * .55; VH = p.height + (small() ? 24 : -12); W = p.width + L; H = VH + 10; X0 = L * .45; cv.width = W * D; cv.height = H * D; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.style.top = p.top - h.top + 'px'; gl.fit(); gl.uniform2f(gl.getUniformLocation(pr, 's'), W, H); gl.uniform2f(gl.getUniformLocation(pr, 'z'), VW, VH); };
    const g = new Float32Array(R + 1), gv = new Float32Array(R + 1), hh = new Float32Array(n), hv = new Float32Array(n); let goal = 0, last = 0, id = 0, seen = true, drag = null, intro = calm ? 9 : 0;
    const wave = dt => { for (let j = 1; j <= R; j++) for (let i = 0; i <= C; i++) { const k = j * (C + 1) + i, l = i ? k - 1 : k, r = i < C ? k + 1 : k, u = k - C - 1, d = j < R ? k + C + 1 : k; hv[k] += ((hh[l] + hh[r] + hh[u] + hh[d] - 4 * hh[k]) * 210 - hh[k] * 16) * dt; hv[k] *= 1 - 2.1 * dt; } for (let k = C + 1; k < n; k++) hh[k] += hv[k] * dt; };
    const put = T => {
      for (let j = 0; j <= R; j++) { const v = j / R, a = Math.max(-.02, Math.min(1.04, g[j])), keep = 1 - .8 * a, sway = calm ? 0 : (Math.sin(T * .9 - v * 2.2) * 7 + Math.sin(T * 1.7 - v * 4) * 3) * v * v;
        for (let i = 0; i <= C; i++) { const k = j * (C + 1) + i, u = i / C, w = calm ? 0 : T; const fold = Math.sin(u * 38 + Math.sin(u * 17 + 2) * 1.5 + Math.sin(v * 3 + u * 5) * .9 + w * .25) * (9 + a * 8 + 4 * Math.sin(u * 13 + 1)) * (.5 + .5 * v) + Math.sin(u * 15 - v * 2.2 + w * .8) * (13 - a * 7) * (.3 + v);
          pos[k * 3] = X0 + VW * u * keep + sway * (.4 + u * .6) + hh[k] * .16; pos[k * 3 + 1] = VH * v + (j ? 0 : 0) - a * Math.sin(u * 3.1416) * -10 * (1 - v) + Math.sin(u * 9 + w * .7) * 4 * v * (1 - a); pos[k * 3 + 2] = fold + hh[k]; } }
      for (let j = 0; j <= R; j++) for (let i = 0; i <= C; i++) { const k = j * (C + 1) + i, l = i ? k - 1 : k, r = i < C ? k + 1 : k, u = j ? k - C - 1 : k, d = j < R ? k + C + 1 : k, ax = pos[r * 3] - pos[l * 3], az = pos[r * 3 + 2] - pos[l * 3 + 2], by = pos[d * 3 + 1] - pos[u * 3 + 1], bz = pos[d * 3 + 2] - pos[u * 3 + 2]; nor[k * 4] = -az * by; nor[k * 4 + 1] = -ax * bz; nor[k * 4 + 2] = Math.max(.001, ax * by); nor[k * 4 + 3] = Math.min(4.2, VW / C * (r - l) / Math.max(1, ax)); }
      gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos); gl.bindBuffer(gl.ARRAY_BUFFER, bn); gl.bufferSubData(gl.ARRAY_BUFFER, 0, nor); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0); gl.copy();
    };
    const frame = ms => { const dt = Math.min(.03, (ms - last) / 1000 || .016); last = ms; intro += dt; const aim = drag ? goal : !open && intro > 1 && intro < 2.3 ? .34 : goal;
      if (calm) g.fill(goal); else { for (let s = 0; s < 2; s++) for (let j = 0; j <= R; j++) { const t = j ? g[j - 1] * .86 + aim * .14 : aim; gv[j] += ((t - g[j]) * (j ? 900 : 60) - gv[j] * (j ? 34 : 13)) * dt / 2; g[j] += gv[j] * dt / 2; } wave(dt / 2); wave(dt / 2); }
      put(ms / 1000); id = seen && !calm ? requestAnimationFrame(frame) : 0; };
    const kick = () => { if (calm) frame(performance.now()); else if (!id) { last = performance.now(); id = requestAnimationFrame(frame); } };
    const set = o => { open = o; goal = o ? 1 : 0; lift.textContent = o ? 'Lower the veil' : 'Lift the veil'; lift.setAttribute('aria-pressed', o); kick(); };
    const poke = (e, f) => { const c = cv.getBoundingClientRect(), x = e.clientX - c.left, y = e.clientY - c.top, j0 = Math.round(y / VH * R); for (let j = Math.max(1, j0 - 4); j <= Math.min(R, j0 + 4); j++) { const keep = 1 - .8 * Math.max(0, g[j]), i0 = (x - X0) / (VW * keep) * C; for (let i = Math.max(0, Math.ceil(i0 - 6)); i <= Math.min(C, i0 + 6); i++) hv[j * (C + 1) + i] += f * Math.exp(-((i - i0) ** 2 / 9 + (j - j0) ** 2 / 5)); } };
    const gAt = e => { const c = cv.getBoundingClientRect(); return Math.max(0, Math.min(1, (1 - (e.clientX - c.left - X0) / VW) / .8)); };
    pic.addEventListener('pointerdown', e => { drag = { x: e.clientX, g0: open ? 1 : 0, off: 0, t: e.pointerType }; intro = 9; poke(e, 330); if (e.pointerType === 'mouse') pic.setPointerCapture(e.pointerId); kick(); });
    pic.addEventListener('pointermove', e => { if (drag && Math.abs(e.clientX - drag.x) > 5) { drag.m = 1; const c = VW * .8; goal = Math.max(0, Math.min(1, drag.g0 - (e.clientX - drag.x) / c * 1.25)); } poke(e, Math.min(60, 12 + Math.hypot(e.movementX || 0, e.movementY || 0) * 3)); kick(); });
    const end = () => { if (!drag) return; const d = drag; drag = null; if (d.m) set(d.g0 ? goal > .82 : goal > .18); else set(!open); };
    pic.addEventListener('pointerup', end); pic.addEventListener('pointercancel', () => { if (drag) { drag = null; set(open); } });
    lift.addEventListener('click', () => { intro = 9; set(!open); });
    new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) kick(); }).observe(hero);
    size(); kick(); addEventListener('resize', () => { size(); kick(); }); addEventListener('load', () => { size(); kick(); });
    cv.addEventListener('webglcontextlost', () => { cv.hidden = true; lift.hidden = true; });
  }
  rest();
  function rest() {
    // clapperboard
    const slate = $('#slate'), arm = $('.arm'), take = $('#take'); let tk = 1;
    slate.addEventListener('click', () => { arm.classList.add('hit'); tk = tk % 99 + 1; take.textContent = tk; setTimeout(() => arm.classList.remove('hit'), calm ? 500 : 170); });
    // compact mirror
    const cmp = $('.cmp'), bs = $$('.names button'), qs = $$('.qs blockquote'), fs = $$('.mir img'); let tm = 0;
    bs.forEach((b, i) => b.addEventListener('click', () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); qs.forEach((q, j) => { q.hidden = j !== i; }); clearTimeout(tm); const swap = () => fs.forEach((f, j) => { f.hidden = j !== i; }); if (calm) return swap(); cmp.classList.add('shut'); tm = setTimeout(() => { swap(); cmp.classList.remove('shut'); }, 560); }));
    if (!calm) { cmp.classList.add('shut'); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { cmp.classList.remove('shut'); o.disconnect(); } }, { threshold: .45 }).observe(cmp); }
    $('form').addEventListener('submit', e => { e.preventDefault(); const p = $('.msg'), i = $('[name=e]'), ok = i.checkValidity(); i.setAttribute('aria-invalid', !ok); p.hidden = false; if (!ok) { p.textContent = 'Please enter your email address.'; i.focus(); } else p.innerHTML = 'This is a design preview. Please contact Eternal Elegance at <a href="tel:+19106502451">910-650-2451</a>.'; });
  }
})();
