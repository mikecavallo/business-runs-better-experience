(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', e => { if (e.target.closest('a.inert')) e.preventDefault(); });
  const burger = $('.burger'), nav = $('#nav'), menu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // ---- the bagel: a real mesh, with real seeds that fall and stick ----
  // frames are drawn off screen and copied to the page: without graphics acceleration Chrome loses parts of a WebGL canvas on scroll
  const flat = cv => {
    const off = document.createElement('canvas'), gl = off.getContext('webgl2', { antialias: true, alpha: false }); if (!gl) return null;
    const out = cv.getContext('2d'); if (!out) return null;
    gl.fit = () => { if (off.width !== cv.width || off.height !== cv.height) { off.width = cv.width; off.height = cv.height; } gl.viewport(0, 0, cv.width, cv.height); };
    gl.copy = () => { if (cv.width && cv.height) out.drawImage(off, 0, 0); };
    off.addEventListener('webglcontextlost', e => { e.preventDefault(); cv.dispatchEvent(new Event('webglcontextlost')); });
    return gl;
  };
  const hero = $('.hero'), cv = $('canvas', hero), gl = flat(cv);
  const TAU = Math.PI * 2, MAX = 4200, F = 9;
  // ring shape: R = distance to tube centre, A = tube width, H = height
  const R = u => 1 + .02 * Math.sin(u * 2 + 1) + .018 * Math.sin(u * 3 + 4), A = u => .63 + .03 * Math.sin(u * 2 + .4) + .02 * Math.sin(u * 5 + 2), H = u => .58 + .035 * Math.sin(u * 3 + 2) + .02 * Math.sin(u * 4);
  const BASE = .4, surf = (u, v) => { const c = Math.cos(v), s = Math.sin(v), d = R(u) + A(u) * Math.sign(c) * Math.pow(Math.abs(c), .92), y = BASE + H(u) * (s > 0 ? s : s * .7); return [d * Math.cos(u), y, d * Math.sin(u)]; };
  const top = (x, z) => { const u = Math.atan2(z, x), d = (Math.hypot(x, z) - R(u)) / A(u); return Math.abs(d) >= 1 ? -1 : BASE + H(u) * Math.pow(1 - Math.pow(Math.abs(d), 2.17), .5); };
  const norm = (x, z) => { const e = .012, a = top(x - e, z), b = top(x + e, z), c = top(x, z - e), d = top(x, z + e); if (Math.min(a, b, c, d) < 0) return [0, .2, 0]; const n = [(a - b) / (2 * e), 1, (c - d) / (2 * e)], l = Math.hypot(...n); return n.map(q => q / l); };
  const seeds = new Float32Array(MAX * F); let n = 0, cur = 0, th = .6, kind = 0, pour = 0, poured = 0, px = 0, pz = 1, tx = 0, ty = 0, mx = 0, my = 0, W = 0, HH = 0, cam, raf = 0, last = 0, seen = true, G;
  const vel = new Float32Array(MAX), mode = new Uint8Array(MAX), out = new Float32Array(MAX * 2); // mode 0 falling, 1 on bagel, 2 on table
  const add = (x, y, z, k) => { const i = cur; cur = (cur + 1) % MAX; n = Math.min(MAX, n + 1); const o = i * F; seeds.set([x, y, z, Math.random() - .5, 1, Math.random() - .5, Math.random() * TAU, k, 0], o); vel[i] = -1.4 - Math.random(); mode[i] = 0; out[i * 2] = out[i * 2 + 1] = 0; return i; };
  const land = i => {
    const o = i * F, x = seeds[o], z = seeds[o + 2], c = Math.cos(th), s = Math.sin(th), lx = c * x - s * z, lz = s * x + c * z, y = top(lx, lz);
    if (y > 0 && seeds[o + 1] <= y + .01) { const q = norm(lx, lz); if (q[1] > .42) { seeds.set([lx, y, lz, q[0] + (Math.random() - .5) * .3, q[1], q[2] + (Math.random() - .5) * .3, seeds[o + 6], seeds[o + 7], 1], o); mode[i] = 1; return; } const r = Math.hypot(x, z) || 1, g = r > 1 ? 1.6 : -1; out[i * 2] = x / r * g; out[i * 2 + 1] = z / r * g; vel[i] *= .5; }
    if (seeds[o + 1] <= .02) { seeds[o + 1] = .015; seeds[o + 3] = (Math.random() - .5) * .2; seeds[o + 4] = 1; seeds[o + 5] = (Math.random() - .5) * .2; mode[i] = 2; seeds[o + 8] = 2; }
  };
  const drop = (x, z, m) => { for (let j = 0; j < m; j++) { const k = kind === 2 ? (Math.random() < .6 ? 1 : 0) : kind, r = Math.sqrt(-2 * Math.log(1 - Math.random() * .97)) * .2, a = Math.random() * TAU, i = add(x + r * Math.cos(a), 1.7 + Math.random() * .5, z + r * Math.sin(a), k); if (calm) { const o = i * F, y = top(...(() => { const c = Math.cos(th), s = Math.sin(th); return [c * seeds[o] - s * seeds[o + 2], s * seeds[o] + c * seeds[o + 2]]; })()); seeds[o + 1] = Math.max(0, y); land(i); if (!mode[i]) { seeds[o + 1] = 0; land(i); } } } };
  const ring = m => { for (let j = 0; j < m; j++) { const a = Math.random() * TAU, d = 1 + (Math.random() + Math.random() - 1) * .5; const k = kind; kind = k; const s = kind === 2 ? (Math.random() < .6 ? 1 : 0) : kind, i = add(d * Math.cos(a), 0, d * Math.sin(a), s), o = i * F; seeds[o + 1] = 0; const c = Math.cos(th), q = Math.sin(th), y = top(c * seeds[o] - q * seeds[o + 2], q * seeds[o] + c * seeds[o + 2]); seeds[o + 1] = y; land(i); if (!mode[i]) { seeds[o + 1] = 0; land(i); } } };

  if (gl) {
    const NOI = `float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return no(p)*.5+no(p*2.1+3.)*.27+no(p*4.3+7.)*.15+no(p*8.7)*.08;}`;
    const V = `uniform vec4 cam;uniform vec3 eye,rx,ry,rz;vec4 pj(vec3 w){vec3 d=w-eye;float z=dot(d,rz);return vec4(dot(d,rx)*cam.z+cam.x*z,dot(d,ry)*cam.w+cam.y*z,((z-1.)/45.*2.-1.)*z,z);}`;
    const mk = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, '#version 300 es\nprecision highp float;' + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const q = gl.getActiveUniform(p, i).name; u[q] = gl.getUniformLocation(p, q); } return { p, u }; };
    const LI = 'const vec3 L=normalize(vec3(-.55,.95,-.35));';
    // tablecloth: blue gingham, with the bagel's shadow on it
    const cloth = mk(V + 'in vec2 a;out vec3 w;void main(){w=vec3(a.x,0.,a.y);gl_Position=pj(w);}', `in vec3 w;out vec4 o;
float st(float x){float f=fwidth(x)*.75,t=abs(fract(x)-.5);return smoothstep(.25-f,.25+f,t);}
void main(){vec2 q=w.xz*1.15+vec2(.2,.1);float a=st(q.x),b=st(q.y),th=sin(q.x*180.)*sin(q.y*180.);float fd=smoothstep(.012,.004,fwidth(q.x));
 vec3 c=mix(vec3(.80,.888,.953),vec3(.655,.79,.9),.5*(a+b));c+=th*.012*fd;
 float s0=abs(length(w.xz)-1.)-.6,s1=abs(length(w.xz-vec2(.34,.24))-1.02)-.6;float sh=(1.-smoothstep(-.3,.42,s1))*.42,ct=(1.-smoothstep(-.06,.16,s0))*.4;
 c=mix(c,vec3(.12,.2,.36),1.-(1.-sh)*(1.-ct));o=vec4(c,1.);}`);
    const crust = mk(V + 'uniform vec2 rot;in vec3 a,b;out vec3 l,nn,w;vec3 r(vec3 p){return vec3(rot.x*p.x+rot.y*p.z,p.y,-rot.y*p.x+rot.x*p.z);}void main(){l=a;w=r(a);nn=r(b);gl_Position=pj(w);}', NOI + LI + `in vec3 l,nn,w;uniform vec3 eye;uniform vec2 rot;out vec4 o;
float bh(vec3 p){return fb(p*3.2)*.05+no(p*17.)*.0065+pow(no(p*9.+4.),6.)*.035;}
void main(){vec3 N=normalize(nn),E=normalize(eye-w);vec3 p=l;float e=.012,h=bh(p);vec3 g=vec3(bh(p+vec3(e,0,0))-h,bh(p+vec3(0,e,0))-h,bh(p+vec3(0,0,e))-h)/e;g=vec3(rot.x*g.x+rot.y*g.z,g.y,-rot.y*g.x+rot.x*g.z);N=normalize(N-(g-N*dot(g,N))*.85);
 float f=fb(p*2.3+1.),m=fb(p*6.+9.);float bake=smoothstep(.12,.9,l.y+(f-.5)*.3);
 vec3 c=mix(vec3(.955,.79,.5),vec3(.85,.53,.205),smoothstep(0.,.55,bake));c=mix(c,vec3(.66,.315,.085),smoothstep(.45,1.,bake)*(.42+.42*smoothstep(.3,.75,m)));c=mix(c,vec3(.98,.86,.62),smoothstep(.62,.8,no(p*13.+2.))*.13);
 float d=dot(N,L),dif=smoothstep(-.35,1.,d);float r=length(l.xz);float ao=mix(.42,1.,smoothstep(.0,.62,l.y));ao*=mix(.62,1.,smoothstep(.36,.78,r+max(0.,l.y-.55)));
 vec3 lit=c*(vec3(1.22,1.12,.98)*dif*1.02+vec3(.33,.37,.45)*(.55+.45*N.y)+vec3(.24,.13,.05)*(1.-dif));
 vec3 Hv=normalize(L+E);float sp=pow(max(dot(N,Hv),0.),34.)*.3+pow(max(dot(N,Hv),0.),9.)*.09;float fr=pow(1.-max(dot(N,E),0.),3.5);
 lit=lit*ao+vec3(1.,.95,.86)*sp*ao+vec3(.5,.62,.75)*fr*.2*ao;lit=lit/(1.+lit*.12);o=vec4(pow(lit,vec3(.98)),1.);}`);
    const seed = mk(V + `uniform vec2 rot;uniform float sh;in vec3 a,ip,iq;in vec3 im;out vec3 nn,w;flat out float k;vec3 r(vec3 p){return vec3(rot.x*p.x+rot.y*p.z,p.y,-rot.y*p.x+rot.x*p.z);}
void main(){k=im.y;vec3 n=normalize(iq),t=normalize(cross(n,abs(n.z)<.9?vec3(0,0,1):vec3(1,0,0))),b=cross(n,t);float c=cos(im.x),s=sin(im.x);vec3 T=t*c+b*s,B=b*c-t*s;vec3 S=k>.5?vec3(.0175):vec3(.046,.0155,.027);vec3 q=a;if(k<.5)q.z*=1.-.55*smoothstep(-.2,1.,q.x);
 bool lo=im.z>.5&&im.z<1.5;vec3 c0=ip;vec3 v=(T*q.x*S.x+n*(q.y*S.y+S.y*.55)+B*q.z*S.z);vec3 N=T*a.x/S.x+n*a.y/S.y+B*a.z/S.z;
 if(sh>.5){if(im.z<.5){gl_Position=vec4(9.);return;}v=(T*q.x*S.x*1.35+n*.006+B*q.z*S.z*1.5);}
 vec3 P=c0+v;if(lo){P=r(P);N=r(N);}if(sh>.5)P+=vec3(.016,0.,.012);w=P;nn=N;gl_Position=pj(P);if(sh>.5)gl_Position.z-=.0006*gl_Position.w;}`, LI + `in vec3 nn,w;flat in float k;uniform vec3 eye;uniform float sh;out vec4 o;void main(){if(sh>.5){o=vec4(.2,.09,.03,.3);return;}vec3 N=normalize(nn),E=normalize(eye-w);vec3 c=k>.5?vec3(.15,.155,.2):vec3(.985,.895,.69);float d=smoothstep(-.4,1.,dot(N,L));float s=pow(max(dot(N,normalize(L+E)),0.),k>.5?18.:30.);o=vec4(c*(d*.78+.34)+s*(k>.5?.28:.18),1.);}`);
    const buf = (d, t = gl.ARRAY_BUFFER, u = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, u); return b; };
    const at = (p, name, size, stride, off, div = 0) => { const l = gl.getAttribLocation(p, name); if (l < 0) return; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride, off); gl.vertexAttribDivisor(l, div); };
    const grid = (nu, nv, fn) => { const v = [], ix = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) v.push(...fn(i / nu, j / nv)); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); } return [new Float32Array(v), new Uint16Array(ix)]; };
    const vao = (p, set) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); set(p); gl.bindVertexArray(null); return a; };
    const [bv, bi] = grid(180, 72, (a, b) => { const u = a * TAU, v = b * TAU, e = .004, P = surf(u, v), U = surf(u + e, v), Q = surf(u, v + e), x = [0, 1, 2].map(i => U[i] - P[i]), y = [0, 1, 2].map(i => Q[i] - P[i]); let c = [y[1] * x[2] - y[2] * x[1], y[2] * x[0] - y[0] * x[2], y[0] * x[1] - y[1] * x[0]]; const l = Math.hypot(...c) || 1; return [...P, ...c.map(q => q / l)]; });
    const [sv, si] = grid(8, 6, (a, b) => { const u = a * TAU, v = (b - .5) * Math.PI; return [Math.cos(v) * Math.cos(u), Math.sin(v), Math.cos(v) * Math.sin(u)]; });
    const v0 = vao(cloth.p, p => { buf(new Float32Array([-30, -30, 30, -30, -30, 3.4, 30, 3.4])); at(p, 'a', 2, 0, 0); });
    const v1 = vao(crust.p, p => { buf(bv); at(p, 'a', 3, 24, 0); at(p, 'b', 3, 24, 12); buf(bi, gl.ELEMENT_ARRAY_BUFFER); });
    let sb; const v2 = vao(seed.p, p => { buf(sv); at(p, 'a', 3, 0, 0); buf(si, gl.ELEMENT_ARRAY_BUFFER); sb = buf(seeds, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); at(p, 'ip', 3, F * 4, 0, 1); at(p, 'iq', 3, F * 4, 12, 1); at(p, 'im', 3, F * 4, 24, 1); });
    gl.enable(gl.DEPTH_TEST); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const view = () => { const yaw = mx * .16, pit = .86 + my * .07, D = 6.4, e = [D * Math.cos(pit) * Math.sin(yaw), D * Math.sin(pit) + .3, D * Math.cos(pit) * Math.cos(yaw)], f = [-e[0], .3 - e[1], -e[2]], l = Math.hypot(...f), z = f.map(q => q / l), x = [-z[2], 0, z[0]], xl = Math.hypot(...x), X = x.map(q => q / xl), Y = [X[1] * z[2] - X[2] * z[1], X[2] * z[0] - X[0] * z[2], X[0] * z[1] - X[1] * z[0]]; return { e, X, Y, z, D }; };
    const place = () => { const m = W <= 1000, gap = low - capy, S = m ? Math.min(W * .94, gap * 1.12) : Math.min(W * .485, HH * .96); return { cx: m ? W / 2 : W * .75, cy: m ? capy + gap * .5 : HH * .5, f: S * 6.4 / 3.3 }; };
    let capy = 0, low = 0;
    const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = hero.clientWidth; HH = hero.clientHeight; const q = $('.acts').getBoundingClientRect().bottom - hero.getBoundingClientRect().top; capy = q; low = $('.seeds').getBoundingClientRect().top - hero.getBoundingClientRect().top; cv.width = Math.round(W * d); cv.height = Math.round(HH * d); G = place(); };
    const hit = (x, y) => { const v = cam || view(), a = (x - G.cx) / G.f, b = -(y - G.cy) / G.f, d = [0, 1, 2].map(i => v.z[i] + v.X[i] * a + v.Y[i] * b), t = (.6 - v.e[1]) / d[1]; return [v.e[0] + d[0] * t, v.e[2] + d[2] * t]; };
    const draw = () => {
      cam = view(); const v = cam, c = [G.cx / W * 2 - 1, 1 - G.cy / HH * 2, 2 * G.f / W, 2 * G.f / HH], set = q => { gl.useProgram(q.p); gl.uniform4f(q.u.cam, ...c); gl.uniform3f(q.u.eye, ...v.e); gl.uniform3f(q.u.rx, ...v.X); gl.uniform3f(q.u.ry, ...v.Y); gl.uniform3f(q.u.rz, ...v.z); if (q.u.rot) gl.uniform2f(q.u.rot, Math.cos(th), Math.sin(th)); };
      gl.fit(); gl.clearColor(.663, .796, .902, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      set(cloth); gl.bindVertexArray(v0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      set(crust); gl.bindVertexArray(v1); gl.drawElements(gl.TRIANGLES, bi.length, gl.UNSIGNED_SHORT, 0);
      if (n) { set(seed); gl.bindBuffer(gl.ARRAY_BUFFER, sb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, seeds, 0, n * F); gl.bindVertexArray(v2); gl.enable(gl.BLEND); gl.depthMask(false); gl.uniform1f(seed.u.sh, 1); gl.drawElementsInstanced(gl.TRIANGLES, si.length, gl.UNSIGNED_SHORT, 0, n); gl.disable(gl.BLEND); gl.depthMask(true); gl.uniform1f(seed.u.sh, 0); gl.drawElementsInstanced(gl.TRIANGLES, si.length, gl.UNSIGNED_SHORT, 0, n); }
      gl.bindVertexArray(null); gl.copy();
    };
    let spin = .22, auto = calm ? 0 : 1.5;
    const step = t => {
      const dt = Math.min(.034, (t - last) / 1000 || .016); last = t; raf = 0;
      if (auto > 0) { auto -= dt; const a = -th * 0 + (1.5 - auto) * 7; for (let j = 0; j < 4; j++) { const d = 1 + (Math.random() - .5) * .5; drop(d * Math.cos(a + j), d * Math.sin(a + j), kind === 0 ? 4 : 5); } }
      if (pour > 0) { if (pour !== 9) pour = Math.max(0, pour - dt); drop(px, pz, kind === 0 ? 7 : 10); }
      if (shakes > 0) { shakes -= dt; for (let j = 0; j < 5; j++) { const a = Math.random() * TAU, d = 1 + (Math.random() - .5) * .6; drop(d * Math.cos(a), d * Math.sin(a), 2); } }
      spin += ((pour > 0 || shakes > 0 ? 1.1 : .22) - spin) * dt * 4; th += spin * dt; mx += (tx - mx) * dt * 4; my += (ty - my) * dt * 4;
      for (let i = 0; i < n; i++) if (!mode[i]) { const o = i * F; vel[i] -= 9 * dt; seeds[o] += out[i * 2] * dt; seeds[o + 2] += out[i * 2 + 1] * dt; seeds[o + 1] += vel[i] * dt; seeds[o + 6] += dt * 9; land(i); }
      draw(); if (seen && !document.hidden) raf = requestAnimationFrame(step);
    };
    let shakes = 0; const wake = () => { if (calm) { draw(); return; } if (!raf && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(step); } };
    const xy = e => { const r = cv.getBoundingClientRect(); [px, pz] = hit(e.clientX - r.left, e.clientY - r.top); };
    cv.addEventListener('pointerdown', e => { if (e.button) return; xy(e); if (calm) { drop(px, pz, 60); draw(); return; } pour = 9; try { cv.setPointerCapture(e.pointerId); } catch (_) {} wake(); });
    cv.addEventListener('pointermove', e => { if (pour === 9) xy(e); if (e.pointerType === 'mouse' && !calm) { const r = cv.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; } });
    for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(k, () => { if (pour === 9) pour = .25; });
    cv.addEventListener('contextmenu', e => e.preventDefault());
    $('#shake').addEventListener('click', () => { if (calm) { ring(260); draw(); } else { shakes = 1.1; wake(); } });
    $$('.pick button').forEach(b => b.addEventListener('click', () => { kind = +b.dataset.k; $$('.pick button').forEach(q => q.setAttribute('aria-pressed', q === b)); if (calm) { ring(160); draw(); } else { shakes = .7; wake(); } }));
    $('#plain').addEventListener('click', () => { n = cur = 0; auto = shakes = pour = 0; wake(); });
    new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(hero); document.addEventListener('visibilitychange', wake);
    addEventListener('resize', () => { size(); if (!raf) draw(); }); document.fonts?.ready.then(() => { size(); draw(); });
    cv.addEventListener('webglcontextlost', () => { cv.hidden = true; $('.still').hidden = false; });
    size(); ring(300); wake();
  } else { cv.hidden = true; $('.still').hidden = false; $('.seeds').hidden = true; }

  // chalkboard
  const rows = $$('.board li button'), pics = $$('.pics img'); let zi = 0;
  const show = i => { if (i === zi) return; zi = i; rows.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); pics.forEach((p, j) => p.classList.toggle('on', j === i)); };
  rows.forEach((b, i) => { b.addEventListener('click', () => show(i)); b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(i); }); });

  // party of four
  const table = $('.table'), seats = $$('.seat'), tally = $('.tally');
  seats.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); const c = seats.filter(s => s.getAttribute('aria-pressed') === 'true').length, big = $('.top strong'); big.textContent = c === 4 ? '20%' : c; $('.top span').textContent = c === 4 ? 'off for your party' : 'of 4 seated'; table.classList.toggle('full', c === 4); tally.textContent = c === 4 ? 'Party of 4. That’s 20% off!' : c ? `Party of ${c}. ${4 - c} more for 20% off.` : 'Seat your party: tap a chair.'; }));

  // toaster gallery
  const toast = $('.toaster'), slice = $('.slice img'), cap = $('.cap'), lever = $('#lever'), arm = $('i', lever), thumbs = $$('.thumbs button'); let g = 0, busy = 0;
  const go = i => { if (busy) return; busy = 1; g = (i + thumbs.length) % thumbs.length; const im = new Image(), t = thumbs[g], th = $('img', t), src = th.getAttribute('src'); im.src = src; const set = () => { slice.src = src; slice.alt = cap.textContent = t.getAttribute('aria-label').replace(/^Photo \d+: /, ''); thumbs.forEach(q => q === t ? q.setAttribute('aria-current', 'true') : q.removeAttribute('aria-current')); }; const ready = im.decode ? im.decode().catch(() => {}) : Promise.resolve();
    if (calm) { ready.then(() => { set(); busy = 0; }); return; }
    toast.classList.remove('up'); toast.classList.add('down'); arm.style.transform = `translateY(${lever.clientHeight - 34}px)`;
    Promise.all([Promise.race([ready, new Promise(r => setTimeout(r, 4000))]), new Promise(r => setTimeout(r, 620))]).then(() => { set(); toast.classList.add('up'); toast.classList.remove('down'); arm.style.transform = ''; setTimeout(() => { busy = 0; }, 300); }); };
  let ly = null, moved = 0; lever.addEventListener('pointerdown', e => { ly = e.clientY; moved = 0; try { lever.setPointerCapture(e.pointerId); } catch (_) {} });
  lever.addEventListener('pointermove', e => { if (ly === null || busy) return; const d = Math.max(0, Math.min(lever.clientHeight - 34, e.clientY - ly)); moved = Math.max(moved, d); arm.style.transition = 'none'; arm.style.transform = `translateY(${d}px)`; slice.parentNode.style.transition = 'none'; slice.parentNode.style.transform = `translateY(${d / (lever.clientHeight - 34) * 60}%)`; });
  const free = () => { if (ly === null) return; ly = null; arm.style.transition = slice.parentNode.style.transition = slice.parentNode.style.transform = ''; if (!busy) arm.style.transform = ''; };
  lever.addEventListener('pointerup', free); lever.addEventListener('pointercancel', free); lever.addEventListener('click', () => go(g + 1)); thumbs.forEach((b, i) => b.addEventListener('click', () => { if (i !== g) go(i); }));

  // preview form: shows the notice only
  const form = $('form'), msg = $('.msg');
  form.addEventListener('submit', e => { e.preventDefault(); let bad = null; $$('[required]', form).forEach(f => { const no = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value.trim())); f.toggleAttribute('aria-invalid', false); if (no) { f.setAttribute('aria-invalid', 'true'); bad = bad || f; } }); if (bad) { msg.textContent = bad.type === 'email' && bad.value ? 'Please check the email address.' : 'Please fill in the highlighted fields.'; bad.focus(); return; } msg.innerHTML = 'This is a design preview. Please contact Mr Bagel Meister at <a href="tel:+19103838383">910-383-8383</a>.'; });
})();
