(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', e => { if (e.target.closest('a.inert')) e.preventDefault(); });
  const burger = $('.burger'), nav = $('#nav'), menu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // ---- pieces that fly home on the old map ----
  const table = $('.table'), cv = $('canvas', table), send = $('#send'), nm = $('.tag .nm'), pl = $('.tag .pl');
  // frames are drawn off screen and copied to the page: without graphics acceleration Chrome loses parts of a WebGL canvas on scroll
  const flat = cv => {
    const off = document.createElement('canvas'), gl = off.getContext('webgl2', { antialias: true, alpha: false }); if (!gl) return null;
    const out = cv.getContext('2d'); if (!out) return null;
    gl.fit = () => { if (off.width !== cv.width || off.height !== cv.height) { off.width = cv.width; off.height = cv.height; } gl.viewport(0, 0, cv.width, cv.height); };
    gl.copy = () => { if (cv.width && cv.height) out.drawImage(off, 0, 0); };
    off.addEventListener('webglcontextlost', e => { e.preventDefault(); cv.dispatchEvent(new Event('webglcontextlost')); });
    return gl;
  };
  const gl = flat(cv);
  const plain = () => { cv.hidden = true; $('.still').hidden = false; $('.tag').hidden = true; };
  if (!gl) plain(); else scene();
  function scene() {
    const MW = 10, MH = 6.695, FOV = 30 * Math.PI / 180, TILT = .36, U = (u, v) => [(u - .5) * MW, (.5 - v) * MH, 0], TAU = Math.PI * 2;
    const V = { add: (a, b, k = 1) => a.map((x, i) => x + b[i] * k), sub: (a, b) => a.map((x, i) => x - b[i]), dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm: a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); }, mix: (a, b, t) => a.map((x, i) => x + (b[i] - x) * t) };
    const qa = (ax, an) => { const s = Math.sin(an / 2); return [ax[0] * s, ax[1] * s, ax[2] * s, Math.cos(an / 2)]; }, qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
    const slerp = (a, b, t) => { let d = a.reduce((s, x, i) => s + x * b[i], 0); if (d < 0) { b = b.map(x => -x); d = -d; } const r = a.map((x, i) => x + (b[i] - x) * t), l = Math.hypot(...r); return r.map(x => x / l); };
    const q3 = ([x, y, z, w]) => [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)];
    // name, place, file, true spot, resting spot, size, turn, aspect (0 = coin), metal
    const DEF = [
      ['Twenty pesos', 'from Cuba', 'cuba', [.487, .452], [.452, .487], .36, .16, 0, [.93, .72, .28]], ['1910 Indian Head', 'from the United States', 'indian1910', [.423, .345], [.408, .335], .36, -.12, 0, [.95, .77, .24]],
      ['Trinidad & Tobago note', 'from Port of Spain', 'trinidad', [.527, .495], [.590, .540], .56, -.10, 1.32, [1, 1, 1]], ['Welsh dragon medal', 'from Wales', 'dragon', [.672, .285], [.668, .262], .38, .1, 0, [.86, .80, .70]], ['One-dollar note', 'from the Bank of New York', 'newyork', [.513, .335], [.574, .322], .46, .09, 2.366, [1, 1, 1]]];
    DEF[2][1] = 'from Trinidad & Tobago'; DEF[2][0] = 'Hibiscus banknote';
    const P = DEF.map((d, i) => ({ n: d[0], pl: d[1], f: d[2], spot: U(...d[3]), home: U(...d[4]), r: d[5], turn: d[6], asp: d[7], metal: d[8], st: 'wait', t: 1, T: 1, land: 9, from: null, now: null, i }));
    P[3].st = 'home'; P[4].st = 'home'; P[0].st = 'hand';
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, '#version 300 es\nprecision highp float;\n' + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
    const prog = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); } return { p, u }; };
    const mapP = prog('in vec2 a;uniform mat4 VP;out vec2 w;void main(){w=a*vec2(5.,3.3475);gl_Position=VP*vec4(w,0.,1.);}', `in vec2 w;out vec4 o;uniform sampler2D T;uniform float ready;uniform vec3 L;uniform vec4 S[5];uniform vec4 B[5];uniform vec4 R[5];
      float star(vec2 p,float r){const vec2 a=vec2(.809017,-.587785),b=vec2(-.809017,-.587785);p.x=abs(p.x);p-=2.*max(dot(a,p),0.)*a;p-=2.*max(dot(b,p),0.)*b;p.x=abs(p.x);p.y-=r;vec2 e=.45*vec2(-a.y,a.x)-vec2(0.,1.);float h=clamp(dot(p,e)/dot(e,e),0.,r);return length(p-e*h)*sign(p.y*e.x-p.x*e.y);}
      void main(){vec2 uv=w/vec2(10.,6.695)+.5;uv.y=1.-uv.y;vec3 c=mix(vec3(.20,.47,.44),texture(T,uv).rgb,ready);float d=length(w-L.xy);c*=.70+.62*exp(-d*d/9.);
      for(int i=0;i<5;i++){vec4 s=S[i];if(s.w<.01)continue;vec2 p=w-s.xy-vec2(.16,-.22)*s.z*.55-vec2(.03,-.045);float ca=cos(B[i].z),sa=sin(B[i].z);p=vec2(ca*p.x+sa*p.y,-sa*p.x+ca*p.y);float e=B[i].x<.01?length(p*vec2(1.,1./max(B[i].w,.12)))-s.w:length(max(abs(p)-B[i].xy,0.));float b=.05+s.z*.30;c*=1.-.62/(1.+s.z*.7)*(1.-smoothstep(-b*.6,b,e));}
      for(int i=0;i<5;i++){vec4 s=R[i];vec2 p=w-s.xy;float l=length(p);if(l<1.4){float g=s.w;float ring=exp(-pow((l-g*1.1)/.05,2.))*max(0.,1.-g);c=mix(c,vec3(1.,.93,.80),ring*.8);float D=star(p,.115+.05*s.z);c=mix(c,vec3(1.),1.-smoothstep(.010,.026,D));c=mix(c,vec3(.66,.12,.14),1.-smoothstep(-.012,.002,D));}}
      o=vec4(c,1.);}`);
    const itemP = prog('layout(location=0) in vec3 a;layout(location=1) in vec3 n;layout(location=2) in vec2 t;uniform mat4 VP;uniform mat3 M;uniform vec3 O;uniform vec3 K;uniform vec4 F;out vec3 w;out vec3 N;out vec2 v;out float e;out float ang;void main(){vec3 p=a*K;if(F.x>0.){float k=sin(a.x*2.6+F.y);p.z+=F.x*(k+.45*sin(a.x*5.1-F.y*1.3+a.y*2.))+F.z*a.x*a.x;}v=t;e=1.-abs(n.z);ang=atan(a.y,a.x);N=M*n;w=O+M*p;gl_Position=VP*vec4(w,1.);}', `in vec3 w;in vec3 N;in vec2 v;in float e;in float ang;out vec4 o;uniform sampler2D T;uniform float ready,note;uniform vec3 L,E,metal;uniform mat3 M;
      float lu(vec2 q){return dot(texture(T,q).rgb,vec3(.3,.6,.1));}
      void main(){vec3 n=normalize(N),l=normalize(L-w),V=normalize(E-w);vec3 c;if(note>.5){vec3 g=normalize(cross(dFdx(w),dFdy(w)));if(dot(g,V)<0.)g=-g;n=g;c=mix(vec3(.86,.87,.82),texture(T,v).rgb,ready);float d=dot(n,l);c*=.50+.48*max(d,0.);c+=.06*pow(max(dot(reflect(-l,n),V),0.),18.);o=vec4(c,1.);return;}
      if(e>.5){float k=.5+.5*sin(ang*150.);float d=max(dot(n,l),0.);o=vec4(metal*(.30+.55*d)*(.55+.6*k)+metal*.5*pow(max(dot(reflect(-l,n),V),0.),10.),1.);return;}
      c=mix(metal*.8,texture(T,v).rgb,ready);vec2 s=vec2(1.6/900.);float gx=(lu(v+vec2(s.x,0.))-lu(v-vec2(s.x,0.)))*ready,gy=(lu(v+vec2(0.,s.y))-lu(v-vec2(0.,s.y)))*ready;vec3 tn=normalize(vec3(-gx*1.9,gy*1.9,1.));if(N.z*0.+dot(n,M*vec3(0.,0.,1.))<0.)tn.z=-tn.z;vec3 b=normalize(M*tn);if(dot(b,V)<0.)b=n;
      float d=max(dot(b,l),0.);vec3 h=normalize(l+V);float sp=pow(max(dot(b,h),0.),46.),br=pow(max(dot(b,h),0.),9.);vec3 r=reflect(-V,b);float band=smoothstep(.0,.9,sin(r.x*5.+r.y*3.5+.6)*.5+.5);float rim=smoothstep(.485,.5,length(v-.5));
      c=c*(.44+.50*d+.16*band)+metal*(br*.13)+vec3(1.,.97,.88)*sp*.38;c*=1.-rim*.25;o=vec4(c,1.);}`);
    const buf = (a, ix) => { const o = gl.createVertexArray(); gl.bindVertexArray(o); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); [[0, 3, 0], [1, 3, 12], [2, 2, 24]].forEach(([l, n, f]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 32, f); }); const e = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW); return { o, n: ix.length }; };
    const coin = (() => { const a = [], x = [], n = 128, H = .055; for (const s of [1, -1]) { const c = a.length / 8; a.push(0, 0, s * H, 0, 0, s, .5, .5); for (let i = 0; i <= n; i++) { const t = i / n * TAU, X = Math.cos(t), Y = Math.sin(t); a.push(X, Y, s * H, 0, 0, s, .5 + X * .497 * s, .5 - Y * .497); if (i < n) s > 0 ? x.push(c, c + i + 1, c + i + 2) : x.push(c, c + i + 2, c + i + 1); } } const c = a.length / 8; for (let i = 0; i <= n; i++) { const t = i / n * TAU, X = Math.cos(t), Y = Math.sin(t); a.push(X, Y, H, X, Y, 0, 0, 0, X, Y, -H, X, Y, 0, 0, 0); if (i < n) { const k = c + i * 2; x.push(k, k + 1, k + 2, k + 2, k + 1, k + 3); } } return buf(a, x); })();
    const note = (() => { const a = [], x = [], n = 40, m = 6; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) a.push(i / n * 2 - 1, 1 - j / m * 2, 0, 0, 0, 1, i / n, j / m); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = j * (n + 1) + i; x.push(k, k + n + 1, k + 1, k + 1, k + n + 1, k + n + 2); } return buf(a, x); })();
    const quad = gl.createVertexArray(); gl.bindVertexArray(quad); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); const al = gl.getAttribLocation(mapP.p, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
    const an = gl.getExtension('EXT_texture_filter_anisotropic');
    const tex = src => { const o = { t: gl.createTexture(), ok: 0 }; gl.bindTexture(gl.TEXTURE_2D, o.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([120, 120, 110, 255])); const i = new Image(); i.onload = () => { gl.bindTexture(gl.TEXTURE_2D, o.t); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); } catch (_) { seen = false; plain(); return; } gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); o.ok = 1; wake(); }; i.src = `assets/${src}.webp`; return o; };
    const mapT = tex('map'); P.forEach(p => { p.tex = tex(p.f); });

    let W = 1, H = 1, small = false, VP, eye, fw, rt, up, tgt, D, seen = true, raf = 0, last = 0, clock = 0, hold = null, next = 0;
    const ptr = { x: .3, y: .2, sx: .3, sy: .2 }, tH = Math.tan(FOV / 2);
    const ray = (x, y) => V.nrm(V.add(V.add(fw, rt, x * tH * W / H), up, y * tH));
    const hit = (x, y) => { const r = ray(x, y), k = -eye[2] / r[2]; return V.add(eye, r, k); };
    const cam = () => { const back = [0, -Math.sin(TILT), Math.cos(TILT)]; eye = V.add(tgt, back, D); fw = V.nrm(V.sub(tgt, eye)); rt = [1, 0, 0]; up = V.cross(rt, fw); };
    const size = () => {
      const dpr = Math.min(2, devicePixelRatio || 1); W = table.clientWidth; H = table.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.fit(); small = innerWidth <= 880; const asp = W / H, view = small ? 3.7 : 7.5; D = Math.max(view / (2 * tH * asp), small ? 5.2 : 0); let a = small ? .545 : .385, v = small ? .455 : .475;
      for (let k = 0; k < 40; k++) { tgt = U(a, v); cam(); const c = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(q => hit(...q)), l = Math.max(-4.93 - Math.min(...c.map(q => q[0])), 0), r = Math.max(Math.max(...c.map(q => q[0])) - 4.93, 0), t = Math.max(Math.max(...c.map(q => q[1])) - 3.3, 0), b = Math.max(-3.3 - Math.min(...c.map(q => q[1])), 0); if (l + r + t + b < .001) break; if ((l && r) || (t && b)) D *= .985; else { a += (l - r) / MW; v += (t - b) / MH; } }
      const n = .1, f = 60, F = 1 / tH, pr = [F / asp, 0, 0, 0, 0, F, 0, 0, 0, 0, -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0], vw = [rt[0], up[0], -fw[0], 0, rt[1], up[1], -fw[1], 0, rt[2], up[2], -fw[2], 0, -V.dot(rt, eye), -V.dot(up, eye), V.dot(fw, eye), 1];
      VP = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) VP[i * 4 + j] += pr[k * 4 + j] * vw[i * 4 + k];
    };
    const faceQ = () => qa([1, 0, 0], TILT);
    const poseHome = p => { const s = p.r * (small ? .74 : 1), L = p.land, w = L < 1.4 && !p.asp ? .30 * Math.exp(-L * 4.2) : 0, a = L * 21; return { pos: [p.home[0], p.home[1], (p.asp ? .012 : s * .055) + w * s * .8], q: qm(qa([Math.cos(a), Math.sin(a), 0], w), qa([0, 0, 1], p.turn)), s }; };
    const poseHand = p => { const x = small ? .02 : .50, dh = D * .56, R = (small ? Math.min(W * .235, H * .27) : Math.min(W * .118, H * .225)) * (p.asp ? 1.22 : 1), y = 1 - 2 * Math.min(H * (small ? .58 : .62), H - (small ? 86 : 116) - R * (p.asp ? .55 : 1.06)) / H, s = R * 2 * tH * dh / H; let c = V.add(eye, ray(x, y), dh); c = V.add(c, up, Math.sin(clock * 1.3) * s * .035); if (hold && hold.p === p) c = V.add(eye, ray(hold.x, hold.y), dh); const tx = ptr.sx * .55 + Math.sin(clock * .8) * .12, ty = ptr.sy * .42 + Math.cos(clock * .67) * .10; return { pos: c, q: qm(faceQ(), qm(qa([0, 1, 0], tx), qa([1, 0, 0], -ty))), s }; };
    const poseWait = p => { const h = poseHand(p); return { pos: V.add(h.pos, up, -h.s * 4.4), q: qm(h.q, qa([0, 1, 0], 2.4)), s: h.s * .8 }; };
    const goal = p => p.st === 'home' ? poseHome(p) : p.st === 'hand' ? poseHand(p) : poseWait(p);
    const go = (p, st) => { p.from = p.now || goal(p); p.st = st; p.t = 0; p.T = calm ? .001 : st === 'home' ? (p.asp ? 1.45 : 1.15) : st === 'hand' ? .75 : .6; p.land = st === 'home' ? -p.T : 9; };
    const inHand = () => P.find(p => p.st === 'hand');
    const say = () => { const p = inHand(), left = P.some(q => q.st === 'wait'); if (p) { nm.textContent = p.n; pl.textContent = p.pl; send.textContent = 'Send it home'; } else if (!left) { nm.textContent = 'All home'; pl.textContent = 'Tap one to pick it up'; send.textContent = 'Bring them back'; } };
    const deal = () => { if (inHand()) return; const p = P.find(q => q.st === 'wait'); if (p) go(p, 'hand'); say(); wake(); };
    const launch = () => { const p = inHand(); if (p) { go(p, 'home'); clearTimeout(next); next = setTimeout(deal, calm ? 0 : 820); if (calm) deal(); } else if (!P.some(q => q.st === 'wait')) { P.forEach((q, i) => { if (i) go(q, 'wait'); }); go(P[0], 'hand'); say(); } wake(); };
    const pick = p => { const h = inHand(); if (h && h !== p) go(h, 'home'); clearTimeout(next); go(p, 'hand'); say(); wake(); };
    const step = dt => {
      clock += dt; ptr.sx += (ptr.x - ptr.sx) * Math.min(1, dt * 6); ptr.sy += (ptr.y - ptr.sy) * Math.min(1, dt * 6);
      for (const p of P) { p.t = Math.min(1, p.t + dt / p.T); if (p.st === 'home') p.land += dt; const g = goal(p); if (p.t >= 1 || !p.from) { p.now = g; continue; }
        const t = p.t, fly = p.st === 'home', e = fly ? t * t * (3 - 2 * t) : 1 - Math.pow(1 - t, 3), pos = V.mix(p.from.pos, g.pos, e); if (fly) pos[2] += Math.sin(Math.PI * Math.min(1, t * 1.02)) * (p.asp ? .35 : .75) * (1 - t * .3); let q = slerp(p.from.q, g.q, e);
        if (fly) q = p.asp ? qm(q, qa([Math.cos(t * 9), .5, 0], Math.sin(t * 12.6) * .55 * (1 - t))) : qm(q, qa([Math.cos(.5), Math.sin(.5), 0], TAU * 3 * e)); p.now = { pos, q, s: p.from.s + (g.s - p.from.s) * e }; }
    };
    const draw = () => {
      gl.enable(gl.DEPTH_TEST); gl.clearColor(.2, .47, .44, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); const m = hit(ptr.sx * .8, ptr.sy * .8), L = [m[0], m[1] + .6, 3.1];
      gl.useProgram(mapP.p); gl.bindVertexArray(quad); let u = mapP.u; gl.uniformMatrix4fv(u.VP, false, VP); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, mapT.t); gl.uniform1i(u.T, 0); gl.uniform1f(u.ready, mapT.ok); gl.uniform3fv(u.L, L);
      const S = [], B = [], R = []; for (const p of P) { const n = p.now, M = q3(n.q), up1 = Math.abs(M[8]); S.push(n.pos[0], n.pos[1], Math.max(0, n.pos[2] - .02), p.st === 'wait' && p.t >= 1 ? 0 : n.s); B.push(p.asp ? n.s * p.asp / 2 * (.35 + .65 * up1) : 0, p.asp ? n.s / 2 : 0, p.asp ? Math.atan2(M[1], M[0]) : 0, p.asp ? 1 : up1); const done = p.st === 'home'; R.push(p.spot[0], p.spot[1], inHand() === p ? .5 + .5 * Math.sin(clock * 4) : 0, done && p.land > 0 && p.land < 1 ? p.land : 1); }
      gl.uniform4fv(u.S, S); gl.uniform4fv(u.B, B); gl.uniform4fv(u.R, R); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.useProgram(itemP.p); u = itemP.u; gl.uniformMatrix4fv(u.VP, false, VP); gl.uniform1i(u.T, 0); gl.uniform3fv(u.L, L); gl.uniform3fv(u.E, eye);
      for (const p of P) { if (p.st === 'wait' && p.t >= 1) continue; const n = p.now; const tl = V.add(V.add(V.add(n.pos, V.nrm(V.sub(eye, n.pos)), 2.6), rt, -1.1 + ptr.sx * 2.2), up, 1.3 + ptr.sy * 1.5); gl.uniform3fv(u.L, tl); gl.bindTexture(gl.TEXTURE_2D, p.tex.t); gl.uniform1f(u.ready, p.tex.ok); gl.uniform1f(u.note, p.asp ? 1 : 0); gl.uniformMatrix3fv(u.M, false, q3(n.q)); gl.uniform3fv(u.O, n.pos); gl.uniform3fv(u.metal, p.metal); const a = p.asp; gl.uniform3f(u.K, a ? n.s * a / 2 : n.s, a ? n.s / 2 : n.s, a ? 1 : n.s); const fl = p.st === 'home' ? Math.sin(Math.PI * Math.min(1, p.t)) * .10 + .004 : .035 * n.s / .4; gl.uniform4f(u.F, a ? fl * n.s * 1.6 : 0, clock * (p.st === 'home' && p.t >= 1 ? 0 : 3.2), a && p.st === 'home' ? .035 * n.s : 0, 0); const g = a ? note : coin; gl.bindVertexArray(g.o); gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0); }
      gl.copy();
    };
    const frame = n => { raf = 0; const dt = Math.min(.034, (n - last) / 1000 || .016); last = n; step(dt); draw(); if (seen && !document.hidden && !calm) raf = requestAnimationFrame(frame); };
    function wake() { if (!VP) return; if (calm) { step(1); step(0); draw(); return; } if (!raf && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    const xy = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / W * 2 - 1, 1 - (e.clientY - r.top) / H * 2]; };
    const scr = q => { const c = [0, 1, 3].map(j => VP[j] * q[0] + VP[4 + j] * q[1] + VP[8 + j] * q[2] + VP[12 + j]); return [c[0] / c[2], c[1] / c[2], c[2]]; };
    const over = (x, y) => [...P].sort((a, b) => b.now.pos[2] - a.now.pos[2]).find(p => { if (p.st === 'wait') return false; const s = scr(p.now.pos), R = p.now.s / (tH * s[2]) * (p.asp ? .55 : 1), dx = (x - s[0]) * W / H, dy = y - s[1], k = Math.max(R, 44 / H); return Math.abs(dy) < k && Math.abs(dx) < Math.max(k, p.asp ? R * p.asp : R); });
    let dn = null;
    cv.addEventListener('pointerdown', e => { if (e.button) return; const [x, y] = xy(e), p = over(x, y); dn = { p, x, y, m: 0 }; if (p && p.st === 'hand' && !calm) { const s = scr(p.now.pos); hold = { p, x: s[0], y: s[1], ox: s[0] - x, oy: s[1] - y }; cv.classList.add('drag'); try { cv.setPointerCapture(e.pointerId); } catch (_) {} } });
    const look = e => { const [x, y] = xy(e); ptr.x = Math.max(-1, Math.min(1, x)); ptr.y = Math.max(-1, Math.min(1, y)); return [x, y]; };
    cv.addEventListener('pointermove', e => { const [x, y] = look(e); if (dn) dn.m = Math.max(dn.m, Math.hypot(x - dn.x, y - dn.y)); if (hold) { hold.x = x + hold.ox; hold.y = y + hold.oy; } });
    $('.flip').addEventListener('pointermove', look);
    const rel = ok => { if (!dn) return; const d = dn, h = hold; dn = hold = null; cv.classList.remove('drag'); if (h) { launch(); return; } if (ok && d.p && d.m < .05) d.p.st === 'hand' ? launch() : pick(d.p); };
    cv.addEventListener('pointerup', () => rel(true)); cv.addEventListener('pointercancel', () => rel(false)); send.addEventListener('click', launch);
    new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(table); document.addEventListener('visibilitychange', wake);
    new ResizeObserver(() => { size(); step(0); draw(); wake(); }).observe(table);
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); plain(); });
    size(); P.forEach(p => { p.now = goal(p); }); step(0); draw(); say(); wake();
  }

  // ---- the loupe ----
  const piece = $('.piece'), loupe = $('.loupe'), Z = 2.4; let lx = .42, ly = .47;
  const put = () => { const im = $('img', piece), a = piece.getBoundingClientRect(), b = { l: im.offsetLeft, t: im.offsetTop, w: im.offsetWidth, h: im.offsetHeight }, R = loupe.offsetWidth / 2, bw = parseFloat(getComputedStyle(loupe).borderLeftWidth); if (!b.w) return; const x = lx * a.width, y = ly * a.height; loupe.style.left = x + 'px'; loupe.style.top = y + 'px'; loupe.style.backgroundSize = `${b.w * Z}px ${b.h * Z}px`; loupe.style.backgroundPosition = `${R - bw - (x - b.l) * Z}px ${R - bw - (y - b.t) * Z}px`; };
  const load = () => { const im = $('img', piece); loupe.style.backgroundImage = `url(${im.src})`; put(); };
  const mv = e => { const a = piece.getBoundingClientRect(); lx = Math.max(0, Math.min(1, (e.clientX - a.left) / a.width)); ly = Math.max(0, Math.min(1, (e.clientY - a.top) / a.height)); put(); };
  piece.addEventListener('pointermove', mv); piece.addEventListener('pointerdown', mv);
  piece.addEventListener('keydown', e => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!k) return; e.preventDefault(); lx = Math.max(0, Math.min(1, lx + k[0] * .04)); ly = Math.max(0, Math.min(1, ly + k[1] * .04)); put(); });
  $$('.picks button').forEach(b => b.addEventListener('click', () => { $$('.picks button').forEach(q => q.setAttribute('aria-pressed', q === b)); const o = $('img', piece), i = new Image(+b.dataset.w, +b.dataset.h); i.src = `assets/${b.dataset.s}.webp`; i.alt = $('span', b).textContent; piece.classList.toggle('round', b.dataset.r === '1'); o.replaceWith(i); i.onload = load; if (i.complete) load(); }));
  const first = $('img', piece); first.complete && first.naturalWidth ? load() : first.addEventListener('load', load); new ResizeObserver(put).observe(piece);

  // ---- preview form: shows the notice only ----
  const form = $('form'), msg = $('.msg');
  $('[data-pick]').addEventListener('click', e => { form.elements.s.value = e.currentTarget.dataset.pick; });
  form.addEventListener('submit', e => { e.preventDefault(); const n = form.elements.n, m = form.elements.e; [n, m].forEach(f => f.removeAttribute('aria-invalid')); const bad = (f, t) => { f.setAttribute('aria-invalid', 'true'); msg.textContent = t; f.focus(); }; if (!n.value.trim()) return bad(n, 'Please add your name.'); if (!/^\S+@\S+\.\S+$/.test(m.value.trim())) return bad(m, m.value ? 'Please check the email address.' : 'Please add your email address.'); msg.innerHTML = 'This is a design preview. Please contact Cottage Coins at <a href="tel:+19105086689">(910) 508-6689</a>.'; });
})();
