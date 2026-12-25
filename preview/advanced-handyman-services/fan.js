// A room drawn in WebGL: pine ceiling, a fan that turns, a light that throws the blades' shadows, two chains you can pull.
(() => {
  const hero = document.querySelector('.hero'), cv = document.getElementById('room'), svg = document.getElementById('chains');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const tags = [...document.querySelectorAll('.tag')], root = document.documentElement;
  const S = window.ROOM = { light: 0, lit: 0, speed: 0, w: 0, a: .35 };
  const RATE = [0, .16, .3, 1.15], NAME = ['Off', 'Low', 'Medium', 'High'];   // turns a second
  const gl = cv.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'low-power' });
  let W = 1, H = 1, dpr = 1, ax = 0, ay = 0, s = 1, live = true, raf = 0, last = 0, ready = false;
  const EY = -4.6, CZ = 8, E0 = .45;
  const at = (x, y, z) => { const d = CZ - z; return [ax + s * x / d, ay - s * ((y - EY) / d - E0)]; };

  /* ---------- drawing ---------- */
  let draw = () => {};
  if (gl) {
    const sh = (t, c) => { const o = gl.createShader(t); gl.shaderSource(o, c); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
    const prog = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); } return { p, u }; };
    const common = `precision highp float; uniform vec2 res, an; uniform float s, lit, ang, smear; const vec3 L=vec3(0.,-1.72,0.); const vec3 WARM=vec3(1.,.74,.44);
      vec3 tone(vec3 c){ c=c/(1.+c*.32); return pow(clamp(c,0.,1.),vec3(1./2.2)); }`;
    const room = prog(`attribute vec2 p; void main(){ gl_Position=vec4(p,.999,1.); }`, common + `
      uniform sampler2D pine; uniform float glow;
      float blade(vec2 q){ float r=length(q), a=atan(q.y,q.x)-ang, sum=0.;
        float rad=smoothstep(.5,.75,r)*(1.-smoothstep(2.12,2.34,r));
        for(int i=0;i<7;i++){ float b=a+smear*(float(i)/6.-.5); b=mod(b+.62832,1.256637)-.62832; float w=(.2+.13*smoothstep(.6,1.5,r)); sum+=1.-smoothstep(w-.07,w+.1,abs(b)*r); }
        return max(rad*sum/7., 1.-smoothstep(.45,.75,r)); }
      void main(){ vec2 f=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y); vec3 d=vec3((f.x-an.x)/s,(an.y-f.y)/s+${E0},-1.); vec3 C=vec3(0.,${EY.toFixed(1)},${CZ.toFixed(1)});
        float tw=11.5, tc=d.y>0.?-C.y/d.y:1e5; vec3 alb,N,P,pw_=vec3(0.); float sh=1.;
        if(tc<tw){ P=C+d*tc; N=vec3(0.,-1.,0.); vec2 uv=vec2(P.x/4.6+.13,P.z/7.2); alb=pow(texture2D(pine,uv).rgb,vec3(2.2)); 
          float e=P.z+3.5; if(e<.34){ float k=e/.34; N=normalize(vec3(0.,-1.,.0)+vec3(0.,.0,1.3)*sin(k*9.)*.5+vec3(0.,0.,.7)); alb=vec3(.78,.77,.72)*(.72+.28*smoothstep(0.,.12,abs(fract(k*2.)-.02))); }
          float t=(-1.-L.y)/(P.y-L.y); vec2 q=L.xz+(P.xz-L.xz)*t; sh=1.-.8*blade(q); }
        else { P=C+d*tw; N=vec3(0.,0.,1.); alb=vec3(.011,.072,.1);
          float y=-P.y; if(y<.4){ float k=y/.4; N=normalize(vec3(0.,-.55+sin(k*8.)*.45,1.)); alb=vec3(.78,.77,.72)*(.78+.22*smoothstep(0.,.1,abs(k-.62))); }
          else { float nz=fract(sin(dot(floor(f*.5),vec2(12.98,78.2)))*43758.5); alb*=.985+.03*nz; alb*=1.-.45*exp(-(y-.4)*9.); } }
        vec3 l=L-P; float r2=dot(l,l); l/=sqrt(r2);
        float dif=max(dot(N,l),0.)*.75+.25*max(dot(N,l),0.)*max(dot(N,l),0.);
        vec3 lamp=WARM*(dif*17./(r2+3.2)*sh+.3*exp(-r2*.012));
        vec3 dusk=vec3(.16,.23,.36)*(.62+.38*smoothstep(9.,-6.,P.x)); 
        if(tc>=tw && lit<.98){ vec2 w=vec2(P.x-1.4+(P.y+4.)*.22,-P.y-1.5); w/=vec2(3.1,3.2); vec2 g=fract(w*vec2(2.,3.)); float pane=smoothstep(.04,.09,g.x)*smoothstep(.96,.91,g.x)*smoothstep(.03,.07,g.y)*smoothstep(.97,.93,g.y)*step(0.,w.x)*step(w.x,1.)*step(0.,w.y)*step(w.y,1.); dusk+=vec3(1.5,.68,.3)*pane*.6; pw_=vec3(.13,.05,.012)*pane*(1.-lit); }
        vec3 c=alb*mix(dusk*(tc>=tw&&P.y<-.4?1.8:1.25),lamp*2.1+vec3(.04,.07,.1),lit);
        vec2 b=(f-an)/s; b.y-=.055; c+=WARM*lit*(.16*exp(-dot(b,b)*90.)+.05*exp(-dot(b,b)*14.));
        if(tc>=tw) c+=pw_; c=tone(c); float edge=smoothstep(res.y,res.y*.86,f.y); vec3 wall=mix(vec3(.0275,.158,.196),vec3(.043,.243,.29),lit); c=mix(wall,c,mix(1.,edge,step(tw,tc)));
        gl_FragColor=vec4(c,1.); }`);
    const mesh = prog(`attribute vec3 p,n; attribute vec2 t; uniform vec2 res,an; uniform float s,rot; varying vec3 P,N; varying vec2 T;
      void main(){ float c=cos(rot),d=sin(rot); vec3 q=vec3(p.x*c-p.z*d,p.y,p.x*d+p.z*c); N=vec3(n.x*c-n.z*d,n.y,n.x*d+n.z*c); P=q; T=t;
        float w=${CZ.toFixed(1)}-q.z; vec2 px=vec2(an.x+s*q.x/w, an.y-s*((q.y-(${EY.toFixed(1)}))/w-${E0})); vec2 k=vec2(px.x/res.x*2.-1.,1.-px.y/res.y*2.); gl_Position=vec4(k*w,(w-9.)*.2*w,w); }`, common + `
      uniform float mat, alpha; varying vec3 P,N; varying vec2 T;
      float h(float x){ return fract(sin(x*127.1)*43758.5); }
      float ns(float x){ float i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(h(i),h(i+1.),f); }
      void main(){ vec3 V=normalize(vec3(0.,${EY.toFixed(1)},${CZ.toFixed(1)})-P), n=normalize(N); if(dot(n,V)<0.) n=-n; vec3 l=L-P; float r2=dot(l,l); l/=sqrt(r2); vec3 R=reflect(-V,n); float fr=pow(1.-max(dot(n,V),0.),4.); vec3 c;
        if(mat<.5){ float g=ns(T.y*26.+ns(T.x*3.+T.y*5.)*3.)*.6+ns(T.y*90.+T.x*2.)*.4; vec3 a=mix(vec3(.075,.03,.014),vec3(.2,.088,.04),g); float e=min(min(T.x*1.6,(1.-T.x)*1.6),min(T.y,1.-T.y)*.34); a*=.55+.45*smoothstep(0.,.012,e);
          float u=max(dot(vec3(0.,-1.,0.),l),0.); c=a*mix(vec3(.3,.4,.58),WARM*(u*2.4/(r2*.35+.35)+.42),lit); float sp=pow(max(dot(R,l),0.),18.); c+=WARM*lit*sp*.55; c+=mix(vec3(.05,.07,.11),vec3(.05,.03,.015),lit)*fr*2.; }
        else if(mat<1.5){ vec3 a=vec3(.62,.42,.2); float up=R.y; vec3 e=mix(vec3(.05,.07,.1),vec3(.34,.3,.28),smoothstep(-.2,.9,up)); e+=vec3(.5,.34,.24)*pow(max(dot(R,normalize(vec3(.75,.1,.6))),0.),9.)*(1.-lit); vec3 w=mix(vec3(.03,.05,.05),vec3(1.2,.72,.36),smoothstep(-.35,.85,up)); w+=WARM*2.6*pow(max(dot(R,l),0.),7.)+WARM*max(dot(n,l),0.)*.9/(r2+.5); c=a*mix(e*1.5,w,lit)+fr*.1; }
        else { float f=max(dot(n,V),0.); vec3 off=vec3(.42,.46,.52)*(.45+.55*max(n.y*-.2+n.x*-.45+.6,0.)); off+=vec3(.5,.52,.55)*pow(max(dot(R,normalize(vec3(-.7,.35,.6))),0.),24.); vec3 on=mix(vec3(1.35,.86,.46),vec3(2.6,2.25,1.7),smoothstep(.1,.85,f)); c=mix(off*.55,on,lit); }
        gl_FragColor=vec4(tone(c),alpha); }`);
    const buf = a => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); return b; };
    const quad = buf([-1, -1, 3, -1, -1, 3]);
    const lathe = (pr, seg = 56) => { const v = [], nr = pr.map((q, i) => { const a = pr[Math.max(0, i - 1)], b = pr[Math.min(pr.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1; return [-dy / m, dx / m]; });
      for (let i = 0; i < pr.length - 1; i++) for (let j = 0; j < seg; j++) { const g = (k, m) => { const t = m / seg * 6.28318, c = Math.cos(t), d = Math.sin(t); v.push(pr[k][0] * c, pr[k][1], pr[k][0] * d, nr[k][0] * c, nr[k][1], nr[k][0] * d, m / seg, k / pr.length); }; g(i, j); g(i + 1, j); g(i, j + 1); g(i, j + 1); g(i + 1, j); g(i + 1, j + 1); }
      return { b: buf(v), n: v.length / 8 }; };
    const arc = (r, y, h, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [r * Math.cos(t), y - h * Math.sin(t)]; });
    const upper = lathe([[.4, 0], [.4, -.05], [.36, -.14], [.24, -.24], [.09, -.3], [.055, -.31], [.055, -.5], [.12, -.52], [.14, -.58], [.38, -.62], [.52, -.7], [.57, -.8], [.57, -.86], [.53, -.88], [.53, -.93], [.56, -.95], [.5, -1.06], [.34, -1.14], [.27, -1.16]]);
    const lower = lathe([[.27, -1.14], [.27, -1.2], [.24, -1.22], [.24, -1.4], [.3, -1.43], [.5, -1.46], [.55, -1.49], [.55, -1.54], [.5, -1.56]]);
    const bowl = lathe(arc(.53, -1.54, .43, 0, 1.5, 14)), fin = lathe([[.09, -1.955], [.08, -1.985], [.03, -2.0], [.045, -2.04], [.02, -2.08], [0, -2.085]], 20);
    const bl = [], ir = []; for (let k = 0; k < 5; k++) { const a = k * 1.256637, ca = Math.cos(a), sa = Math.sin(a), tl = Math.tan(.21);
      const pt = (o, r, w, u, v, y0, t) => { const x = r * ca - w * sa, z = r * sa + w * ca, m = Math.hypot(1, t); o.push(x, y0 + w * t, z, t * sa / m, 1 / m, -t * ca / m, u, v); };
      const half = u => { const r = u; return (.2 + .13 * Math.min(1, r * 1.7)) * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, (r - .86) / .14), 2.4))) * (r < .05 ? .72 + r * 5.6 : 1); };
      const n = 26; for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, r0 = .72 + 1.52 * u0, r1 = .72 + 1.52 * u1, h0 = half(u0), h1 = half(u1); const q = (r, w, u, v) => pt(bl, r, w, u, v, -1, tl); q(r0, -h0, u0, 0); q(r1, -h1, u1, 0); q(r0, h0, u0, 1); q(r0, h0, u0, 1); q(r1, -h1, u1, 0); q(r1, h1, u1, 1); }
      const P2 = [[.4, .06], [.62, .045], [.74, .13], [.92, .12], [1.02, .03]]; for (let i = 0; i < 4; i++) { const [r0, w0] = P2[i], [r1, w1] = P2[i + 1]; const q = (r, w) => pt(ir, r, w, 0, 0, -1.025, tl); q(r0, -w0); q(r1, -w1); q(r0, w0); q(r0, w0); q(r1, -w1); q(r1, w1); } }
    const blades = { b: buf(bl), n: bl.length / 8 }, irons = { b: buf(ir), n: ir.length / 8 };
    const tex = gl.createTexture(), im = new Image(); im.onload = () => { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const x = gl.getExtension('EXT_texture_filter_anisotropic'); if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 8); ready = true; hero.classList.add('drawn'); start(); }; im.src = 'pine.webp';
    const common_ = (o, sm) => { gl.useProgram(o.p); gl.uniform2f(o.u.res, W * dpr, H * dpr); gl.uniform2f(o.u.an, ax * dpr, ay * dpr); gl.uniform1f(o.u.s, s * dpr); gl.uniform1f(o.u.lit, S.lit); if (o.u.ang) gl.uniform1f(o.u.ang, S.a); if (o.u.smear) gl.uniform1f(o.u.smear, sm); };
    const put = (m, mat, rot, al) => { gl.bindBuffer(gl.ARRAY_BUFFER, m.b); [['p', 3, 0], ['n', 3, 12], ['t', 2, 24]].forEach(([k, n, o]) => { const l = gl.getAttribLocation(mesh.p, k); if (l < 0) return; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 32, o); }); gl.uniform1f(mesh.u.mat, mat); gl.uniform1f(mesh.u.rot, rot); gl.uniform1f(mesh.u.alpha, al); gl.drawArrays(gl.TRIANGLES, 0, m.n); };
    draw = () => { if (!ready) return; const w = Math.abs(S.w) * 6.28318; gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
      common_(room, Math.min(1.256, w * .05 + Math.max(0, w - 2.2) * .3)); const l = gl.getAttribLocation(room.p, 'p'); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); common_(mesh, 0); put(upper, 1, 0, 1); put(lower, 1, 0, 1); put(bowl, 2, 0, 1); put(fin, 1, 0, 1);
      const sm = w * .045, n = sm < .02 ? 1 : Math.min(16, 3 + Math.ceil(sm / .025)); if (n > 1) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); }
      for (let i = 0; i < n; i++) { const r = S.a + (n > 1 ? sm * (i / (n - 1) - .5) : 0), al = n > 1 ? Math.min(1, 2.3 / n) : 1; put(blades, 0, r, al); put(irons, 1, r, al); } gl.depthMask(true); };
  } else hero.classList.add('flat');

  /* ---------- chains: a short rope each, with the tag as its weight ---------- */
  const ropes = tags.map((el, i) => ({ el, i, n: 9, len: 0, p: [], hold: null, armed: true, tug: 0, line: svg.children[i * 2], shine: svg.children[i * 2 + 1] }));
  const anchor = r => at((r.i ? 1 : -1) * (W < 760 ? Math.max(.5, 272 / s) : .4), -1.47, .22);
  const settle = r => { const [x, y] = anchor(r); r.p = Array.from({ length: r.n }, (_, k) => { const yy = y + r.len * k / (r.n - 1); return { x, y: yy, ox: x, oy: yy }; }); };
  const fire = r => { if (r.i === 0) setLight(!S.light); else setSpeed((S.speed + 1) % 4); };
  const step = (r, dt, t) => { const [x, y] = anchor(r), seg = r.len / (r.n - 1), breeze = S.w * 11 * Math.sin(t * .0021 + r.i * 2) + S.w * 4 * Math.sin(t * .0067 + r.i);
    for (let k = 1; k < r.n; k++) { const q = r.p[k], vx = (q.x - q.ox) * .985, vy = (q.y - q.oy) * .985; q.ox = q.x; q.oy = q.y; q.x += vx + breeze * dt * dt * (k / r.n) * 8; q.y += vy + 1500 * dt * dt; }
    const e = r.p[r.n - 1]; if (r.hold) { const dx = r.hold.x - x, dy = r.hold.y - y, d = Math.hypot(dx, dy) || 1, m = Math.min(d, r.len * 1.34); e.x = x + dx / d * m; e.y = y + dy / d * m; } else if (r.tug > 0) { r.tug -= dt; e.y = y + r.len * 1.2; }
    const free = r.hold || r.tug > 0; for (let it = 0; it < 14; it++) { r.p[0].x = x; r.p[0].y = y; for (let k = 0; k < r.n - 1; k++) { const a = r.p[k], b = r.p[k + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - seg) / d; if (f < 0 && !free) continue; const wa = k === 0 ? 0 : .5, wb = k === r.n - 2 && free ? 0 : 1 - wa; a.x += dx * f * wa; a.y += dy * f * wa; b.x -= dx * f * wb; b.y -= dy * f * wb; } }
    r.p[0].x = x; r.p[0].y = y; const pull = Math.hypot(e.x - x, e.y - y) / r.len; if (r.hold) { if (r.armed && pull > 1.14) { r.armed = false; r.fired = true; fire(r); } else if (pull < 1.05) r.armed = true; } };
  const lay = r => { let d = ''; for (let k = 0; k < r.n; k++) d += (k ? 'L' : 'M') + r.p[k].x.toFixed(1) + ' ' + r.p[k].y.toFixed(1); r.line.setAttribute('d', d); r.shine.setAttribute('d', d); const e = r.p[r.n - 1], b = r.p[r.n - 3], a = Math.atan2(e.x - b.x, e.y - b.y); r.el.style.transform = `translate(${e.x.toFixed(1)}px,${e.y.toFixed(1)}px) translateX(-50%) rotate(${(-a * .7).toFixed(3)}rad)`; };
  ropes.forEach(r => { const pos = e => { const b = hero.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    r.el.addEventListener('pointerdown', e => { if (e.button) return; const q = pos(e), t = r.p[r.n - 1]; r.off = { x: t.x - q.x, y: t.y - q.y }; r.from = q; r.fired = false; r.armed = true; r.hold = { x: t.x, y: t.y }; r.el.setPointerCapture(e.pointerId); r.el.classList.add('held'); start(); });
    r.el.addEventListener('pointermove', e => { if (!r.hold) return; const q = pos(e); r.hold = { x: q.x + r.off.x, y: q.y + r.off.y }; start(); });
    const up = e => { if (!r.hold) return; r.hold = null; r.el.classList.remove('held'); start(); }; r.el.addEventListener('pointerup', up); r.el.addEventListener('pointercancel', up);
    r.el.addEventListener('click', e => { if (r.fired && e.detail) { r.fired = false; return; } r.tug = .13; setTimeout(() => fire(r), 90); start(); }); });

  /* ---------- switches ---------- */
  const say = document.getElementById('roomsay');
  function setLight(v, quiet) { S.light = v ? 1 : 0; root.classList.toggle('dark', !v); tags[0].setAttribute('aria-pressed', !!v); tags[0].querySelector('i').textContent = v ? 'On' : 'Off'; if (!quiet) say.textContent = v ? 'Light on' : 'Light off'; start(); }
  function setSpeed(n, quiet) { S.speed = n; tags[1].querySelector('i').textContent = NAME[n]; tags[1].setAttribute('aria-label', 'Fan speed: ' + NAME[n] + '. Pull to change'); if (!quiet) say.textContent = 'Fan ' + NAME[n].toLowerCase(); start(); }
  window.ROOMSET = { setLight, setSpeed };

  /* ---------- size and loop ---------- */
  const size = () => { const b = hero.getBoundingClientRect(); W = Math.round(b.width); H = Math.round(b.height); const small = W < 760, mid = W < 1100; dpr = Math.min(devicePixelRatio || 1, small ? 2 : 1.75, Math.sqrt(3.4e6 / (W * H)));
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const say_ = hero.querySelector('.say'), hb = hero.querySelector('h1'), rg = document.createRange(); rg.selectNodeContents(hb); const t = rg.getBoundingClientRect(), hTop = t.top - b.top, hRight = t.right - b.left; let len = [92, 150];
    if (small) { len = hTop < 330 ? [34, 44] : [52, 78]; s = Math.max(300, Math.min(720, W * 1.74, (hTop - len[1] - 66) / .288)); ax = W * .5; ay = s * .24; } else if (mid) { s = Math.min(1000, W * 1.05); ax = W * .62; ay = s * .23; } else { s = Math.min(1500, Math.max(1050, W * .84), H * 1.5); ax = W * .69; ay = s * .235; }
    if (!small) { const tagEnd = ay + s * .048 + len[0] + 74, need = hRight + 74 + .4 * s / 7.78; if (tagEnd > hTop) ax = Math.min(W * .8, Math.max(ax, need)); }
    const hint = document.querySelector('.pull'); hint.style.left = (ax + s * (small ? .5 : .4) / 7.78 + (small ? 50 : 62)) + 'px'; hint.style.top = (ay - s * ((-1.47 - EY) / 7.78 - E0) + (len[1] + 16)) + 'px';
    hero.style.setProperty('--trim', (ay + s * (E0 - 4.2 / 11.5)).toFixed(0) + 'px');
    ropes.forEach((r, i) => { r.len = len[i]; settle(r); }); start(); };
  const frame = t => { raf = 0; const dt = Math.min(.033, (t - last) / 1000 || .016); last = t; const goal = RATE[S.speed]; S.w += (goal - S.w) * Math.min(1, dt * (goal > S.w ? 1.1 : .55)); if (goal === 0 && S.w < .002) S.w = 0; S.a = (S.a + S.w * 6.28318 * dt) % 6.28318;
    S.lit += (S.light - S.lit) * Math.min(1, dt * 11); if (Math.abs(S.light - S.lit) < .004) S.lit = S.light;
    let move = 0; ropes.forEach(r => { step(r, dt / 2, t); step(r, dt / 2, t); lay(r); r.p.forEach(q => move += Math.abs(q.x - q.ox) + Math.abs(q.y - q.oy)); }); draw();
    if (live && (S.w || S.lit !== S.light || move > .35 || ropes.some(r => r.hold || r.tug > 0))) raf = requestAnimationFrame(frame); };
  function start() { if (!raf && live) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  new IntersectionObserver(e => { live = e[0].isIntersecting && !document.hidden; start(); }).observe(hero);
  document.addEventListener('visibilitychange', () => { live = !document.hidden && hero.getBoundingClientRect().bottom > 0; start(); });
  cv.addEventListener('webglcontextlost', () => { hero.classList.remove('drawn'); hero.classList.add('flat'); });
  let rw = 0; new ResizeObserver(() => { const b = hero.getBoundingClientRect(); if (Math.round(b.width) !== W || Math.abs(b.height - H) > 1) { cancelAnimationFrame(rw); rw = requestAnimationFrame(size); } }).observe(hero); size();
  if (calm) { S.lit = 1; setLight(true, true); setSpeed(0, true); } else { setLight(false, true); setSpeed(0, true); setTimeout(() => { if (S.touched) return; ropes[0].tug = .14; start(); setTimeout(() => { setLight(true, true); setSpeed(1, true); }, 100); }, 900); }
  tags.forEach(t => t.addEventListener('pointerdown', () => S.touched = 1));
})();
