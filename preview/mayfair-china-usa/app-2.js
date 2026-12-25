(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', e => { if (e.target.closest('a.inert')) e.preventDefault(); });
  const burger = $('.burger'), nav = $('#nav'), menu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // ---- porcelain: every piece is a profile spun on a wheel ----
  const K = 72;
  const smooth = pts => { for (let k = 0; k < 2; k++) { const o = [pts[0]]; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; o.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } o.push(pts[pts.length - 1]); pts = o; } return pts; };
  const spread = (pts, n) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const T = L[L.length - 1], o = []; let j = 0; for (let i = 0; i < n; i++) { const d = T * i / (n - 1); while (j < L.length - 2 && L[j + 1] < d) j++; const f = (d - L[j]) / ((L[j + 1] - L[j]) || 1); o.push([pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f]); } return o; };
  const form = (out, inn) => { const a = spread(smooth(out), K / 2 + 1), b = spread(smooth(inn), K / 2); return new Float32Array([...a.slice(0, K / 2), ...b].flat()); };
  const foot = (r, h = .05) => [[0, h], [r * .86, h], [r * .9, 0], [r, 0]];
  const F = {
    plate: { p: form([...foot(.98), [1.06, .06], [1.3, .12], [1.68, .23], [1.72, .25]], [[1.72, .25], [1.69, .285], [1.62, .275], [1.3, .19], [1.2, .125], [1.05, .1], [0, .1]]), R: 1.72, h: 0, s: 0 },
    platter: { p: form([...foot(1.1), [1.3, .05], [1.75, .2], [1.86, .28]], [[1.86, .28], [1.84, .33], [1.74, .3], [1.38, .12], [1.2, .09], [0, .09]]), R: 1.86, h: 0, s: 0, ov: .64 },
    saucer: { p: form([...foot(.55), [.7, .07], [1.05, .22], [1.13, .28]], [[1.13, .28], [1.1, .32], [1, .27], [.7, .14], [.5, .13], [.42, .09], [0, .09]]), R: 1.13, h: 0, s: 0 },
    bowl: { p: form([...foot(.5, .06), [.62, .1], [1, .34], [1.2, .74], [1.24, .86]], [[1.24, .86], [1.22, .9], [1.17, .86], [1.12, .72], [.92, .38], [.56, .16], [0, .13]]), R: 1.24, h: 0, s: 0 },
    cup: { p: form([...foot(.4, .05), [.48, .06], [.66, .28], [.72, .66], [.78, 1.0]], [[.78, 1.0], [.77, 1.03], [.73, 1.0], [.67, .66], [.6, .3], [.4, .12], [0, .1]]), R: .78, h: 1, hy: .56, hr: .68, hs: .32, s: 0 },
    vase: { p: form([...foot(.44, .05), [.52, .08], [.84, .5], [.86, 1.05], [.52, 1.62], [.3, 2.1], [.36, 2.5], [.48, 2.66]], [[.48, 2.66], [.46, 2.69], [.42, 2.65], [.29, 2.48], [.24, 2.1], [.45, 1.6], [.78, 1.05], [.76, .52], [.4, .14], [0, .12]]), R: .86, h: 0, s: 0 },
    jug: { p: form([...foot(.52, .05), [.6, .08], [.84, .42], [.84, .9], [.62, 1.42], [.58, 1.72], [.68, 1.98]], [[.68, 1.98], [.66, 2.01], [.62, 1.97], [.52, 1.72], [.56, 1.42], [.77, .9], [.77, .44], [.46, .14], [0, .12]]), R: .84, h: 1, hy: 1.12, hr: .62, hs: .52, s: 1 },
    pot: { p: form([...foot(.62, .05), [.78, .08], [1.04, .44], [1.04, .9], [.86, 1.2], [.84, 1.25]], [[.84, 1.25], [.86, 1.3], [.8, 1.34], [.5, 1.48], [.16, 1.55], [.1, 1.62], [.2, 1.74], [.13, 1.85], [0, 1.87]]), R: 1.04, h: 2, hy: .8, hr: 1, hs: .24, s: 0 }
  };
  const VS = `layout(location=0) in vec2 a;uniform mat4 VP;uniform vec2 P[${K}];uniform vec4 O;uniform vec4 Q;uniform vec4 G;uniform vec2 cs;uniform vec2 Hr;uniform float tube;out vec3 w;out vec3 N;out vec3 o;out float u;
    vec2 pf(float t){float s=clamp(t,0.,1.)*float(${K}-1);int i=int(min(floor(s),float(${K}-2)));return mix(P[i],P[i+1],s-float(i));}
    float sq(float th){float n=mix(2.,9.,Q.x*Q.x);vec2 c=abs(vec2(cos(th),sin(th)))+1e-4;return pow(pow(c.x,n)+pow(c.y,n),-1./n)*(1.-.12*Q.x);}
    vec3 lat(float t,float th){vec2 p=pf(t);float k=sq(th),d=abs(mod(th,6.28318)-3.14159);float lip=smoothstep(.72,1.,p.y/Q.z)*Q.y;k*=1.+lip*.42*exp(-d*d*9.);float up=lip*.09*exp(-d*d*9.);return vec3(p.x*k*cos(th),p.y+up,p.x*k*sin(th)*Q.w);}
    vec3 hnd(float t,float th){float an=mix(-1.45,1.45,t),R=G.z;float sx=sq(tube>1.5?3.14159:0.);float hb=mix(Hr.x,Hr.y,t);vec3 c=vec3(hb*sx+.005+(cos(an)-.12)*R*1.15,G.x+sin(an)*R,0.);vec3 d1=vec3(cos(an),sin(an),0.);float r=.075*(1.+.25*abs(t-.5));vec3 q=c+d1*cos(th)*r*.8+vec3(0.,0.,1.)*sin(th)*r*1.25;q=mix(vec3(hb*sx*.95,G.x,0.),q,G.w);if(tube>1.5)q.x=-q.x;return q;}
    vec3 at(float t,float th){return tube>.5?hnd(t,th):lat(t,th);}
    void main(){float th=a.y*6.283185,e=.006;vec3 p=at(a.x,th);vec3 du=at(a.x+e,th)-at(a.x-e,th),dv=at(a.x,th+.012)-at(a.x,th-.012);if(tube<.5&&length(dv)<1e-4)dv=vec3(0.,0.,1.);vec3 n=cross(dv,du);if(tube>1.5)n=-n;if(tube>.5)n=-n;if(tube<.5&&(a.x<.03||a.x>.97))n=vec3(0.,a.x<.5?-1.:1.,0.);n=normalize(n);o=p;u=a.x;vec3 q=vec3(cs.x*p.x-cs.y*p.z,p.y,cs.y*p.x+cs.x*p.z);N=vec3(cs.x*n.x-cs.y*n.z,n.y,cs.y*n.x+cs.x*n.z);w=O.xyz+q*O.w;gl_Position=VP*vec4(w,1.);}`;
  const ENV = `uniform vec3 T;vec3 lin(vec3 c){return pow(c,vec3(2.2));}float box(vec2 p,vec2 c,vec2 s,float b){vec2 d=abs(p-c)-s;return 1.-smoothstep(-b,b,max(d.x,d.y));}
    vec3 env(vec3 d,float b){vec3 t=lin(T);float h=smoothstep(-.12-b,.12+b,d.y);vec3 c=mix(t*.62,mix(t*.50+.10,vec3(.42,.43,.45),smoothstep(0.,.9,d.y)),h);if(d.y>.02){vec2 p=d.xz/(d.y+.35);float g=box(p,vec2(-.95,-.35),vec2(.42,.62),.03+b);float mu=smoothstep(.02,.05+b,abs(p.x+.95))*smoothstep(.02,.05+b,abs(p.y+.30));c+=vec3(1.,.985,.95)*2.7*g*mix(1.,mu,1.-min(1.,b*3.));c+=vec3(.95,.97,1.)*1.1*box(p,vec2(1.15,.1),vec2(.13,.95),.05+b);}return c;}
    vec3 tone(vec3 c){c=c*(1.+c*.12)/(1.+c*.38);return pow(clamp(c,0.,1.),vec3(1./2.2));}`;
  const FS = `in vec3 w;in vec3 N;in vec3 o;in float u;out vec4 c;uniform vec3 E;uniform vec3 A,B;uniform vec4 H;uniform float tube,top,deep,ink;uniform sampler2D D;${ENV}
    void main(){vec3 n=normalize(N),V=normalize(E-w);if(dot(n,V)<0.)n=-n;vec3 L=normalize(vec3(-.62,1.,.18));float loc=clamp(H.x*1.7-(o.y/top)*.28-length(o.xz)*.10-.12,0.,1.3);float hot=smoothstep(0.,.38,loc)*(1.-smoothstep(.42,1.15,loc));vec3 g=mix(lin(A),lin(B),smoothstep(.36,.5,loc));
      float inn=tube<.5?smoothstep(.49,.52,u):0.,lipd=clamp((top-o.y)/top,0.,1.);float ao=mix(1.,1.-.62*deep*lipd,inn);ao*=mix(1.,mix(.42,1.,smoothstep(0.,.32,o.y)),1.-inn);
      float edge=tube<.5?exp(-pow((u-.5)/.014,2.)):0.;float lum=dot(g,vec3(.3,.6,.1));vec3 raw=vec3(.78,.66,.50);g=mix(g,mix(g,raw,.55),edge*(1.-smoothstep(.45,.8,lum)));
      float dl=max(dot(n,L),0.);float wr=max(dot(n,L)*.6+.4,0.);vec3 amb=mix(lin(T)*.62,vec3(.60,.61,.64),n.y*.5+.5);vec3 d=g*(amb*ao*.92+vec3(1.,.97,.92)*(dl*.62+wr*.12)*mix(1.,ao,.75));
      float ma=0.;if(ink>.5&&inn>.5){vec2 q=o.xz/2.02+.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&length(o.xz)<1.18){ma=texture(D,q).a;}}
      float f=.045+.955*pow(1.-max(dot(n,V),0.),5.);vec3 R=reflect(-V,n);vec3 s=env(R,.02)*f*mix(1.,ao,.5)*1.25+max(env(R,.02)-1.,0.)*.055;
      vec3 au=vec3(.62,.36,.07);if(lum<.45)au=vec3(.95,.68,.26);d=mix(d,au*(amb*.7+.55*dl)+au*env(R,.3)*.45,ma);s*=1.-.6*ma;
      vec3 k=d+s;vec3 gl=mix(vec3(.55,.03,.0),vec3(2.5,.60,.07),smoothstep(.3,.95,hot));gl=mix(gl,vec3(3.1,1.15,.26),smoothstep(.75,1.,hot)*pow(max(dot(n,V),0.),1.5));k=mix(k,gl*(.55+.6*max(dot(n,V),0.)),smoothstep(0.,.55,hot)*.94);c=vec4(tone(k),1.);}`;
  const TV = `layout(location=0) in vec2 a;uniform mat4 VP;out vec3 w;void main(){w=vec3(a.x*26.,0.,a.y*26.);gl_Position=VP*vec4(w,1.);}`;
  const TF = `in vec3 w;out vec4 c;uniform vec4 S[4];uniform vec4 J[4];uniform float X[4];uniform float Z[4];uniform vec4 Gc;uniform float flat_;${ENV}
    float fp(vec2 p,vec4 s,float sq,float ov){float a=s.w;p=vec2(cos(a)*p.x+sin(a)*p.y,-sin(a)*p.x+cos(a)*p.y);p.y/=ov;float n=mix(2.,9.,sq*sq);vec2 q=abs(p)/(1.-.12*sq);return pow(pow(q.x+1e-4,n)+pow(q.y+1e-4,n),1./n);}
    void main(){vec3 t=lin(T);float d=length(w.xz-Gc.xy);vec3 k=t*mix(1.,1.+.16*exp(-d*d/9.),flat_);float sh=1.,gl=0.;for(int i=0;i<4;i++){vec4 s=S[i];if(s.z<.01)continue;vec2 p=w.xz-s.xy;float ht=J[i].x;float f=fp(p-vec2(.40,-.08)*ht,s,X[i],Z[i]);float b=.10+.34*ht;sh*=1.-.50*(1.-smoothstep(s.z-b,s.z+b*1.5,f));float g=fp(p,s,X[i],Z[i]);sh*=1.-.42*(1.-smoothstep(J[i].y*.8,J[i].y+.30,g));gl+=J[i].z*exp(-max(g-J[i].y,0.)*1.7);}
      k*=mix(vec3(sh),pow(vec3(sh),vec3(.80,1.,1.22)),.8);k+=vec3(1.3,.30,.03)*gl*.55;c=vec4(pow(clamp(k,0.,1.),vec3(1./2.2)),1.);}`;
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  // frames are drawn off screen and copied to the page: without graphics acceleration Chrome loses parts of a WebGL canvas on scroll
  const flat = cv => {
    const off = document.createElement('canvas'), gl = off.getContext('webgl2', { antialias: true, alpha: false }); if (!gl) return null;
    const out = cv.getContext('2d'); if (!out) return null;
    gl.fit = () => { if (off.width !== cv.width || off.height !== cv.height) { off.width = cv.width; off.height = cv.height; } gl.viewport(0, 0, cv.width, cv.height); };
    gl.copy = () => { if (cv.width && cv.height) out.drawImage(off, 0, 0); };
    off.addEventListener('webglcontextlost', e => { e.preventDefault(); cv.dispatchEvent(new Event('webglcontextlost')); });
    return gl;
  };
  const kit = cv => {
    const gl = flat(cv); if (!gl) return null;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, '#version 300 es\nprecision highp float;\n' + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
    const prog = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); } return { p, u }; };
    const grid = (n, m) => { const v = [], x = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) v.push(i / n, j / m); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = i * (m + 1) + j; x.push(k, k + 1, k + m + 1, k + 1, k + m + 2, k + m + 1); } const o = gl.createVertexArray(); gl.bindVertexArray(o); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(x), gl.STATIC_DRAW); return { o, n: x.length }; };
    const it = prog(VS, FS), tb = prog(TV, TF), body = grid(K * 2, 168), tube = grid(28, 20);
    const quad = gl.createVertexArray(); gl.bindVertexArray(quad); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); const an = gl.getExtension('EXT_texture_filter_anisotropic');
    const decal = c => { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); };
    let W = 1, H = 1, VP = new Float32Array(16), eye = [0, 0, 1], view = null;
    const fit = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return false; cv.width = Math.round(W * d); cv.height = Math.round(H * d); gl.fit(); return true; };
    // look from (yaw, pitch, dist) at a point; ox, oy shift the picture on screen
    const cam = (T, yaw, pit, D, fov, ox, oy) => { const cp = Math.cos(pit), b = [Math.sin(yaw) * cp, Math.sin(pit), Math.cos(yaw) * cp]; eye = T.map((t, i) => t + b[i] * D); const r = [Math.cos(yaw), 0, -Math.sin(yaw)], u = [b[1] * r[2] - b[2] * r[1], b[2] * r[0] - b[0] * r[2], b[0] * r[1] - b[1] * r[0]], dt = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], f = 1 / Math.tan(fov / 2), n = .5, z = 80, pr = [f * H / W, 0, 0, 0, 0, f, 0, 0, -ox, -oy, -(z + n) / (z - n), -1, 0, 0, -2 * z * n / (z - n), 0], vw = [r[0], u[0], b[0], 0, r[1], u[1], b[1], 0, r[2], u[2], b[2], 0, -dt(r, eye), -dt(u, eye), -dt(b, eye), 1]; VP = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) VP[i * 4 + j] += pr[k * 4 + j] * vw[i * 4 + k]; view = { r, u, b, f, ox, oy }; };
    const toScreen = p => { const c = [0, 1, 3].map(j => VP[j] * p[0] + VP[4 + j] * p[1] + VP[8 + j] * p[2] + VP[12 + j]); return [(c[0] / c[2] * .5 + .5) * W, (.5 - c[1] / c[2] * .5) * H, view.f * H / 2 / c[2]]; };
    const draw = (L, floor, flat) => { gl.enable(gl.DEPTH_TEST); gl.clearColor(...floor, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); let u = tb.u; gl.useProgram(tb.p); gl.bindVertexArray(quad); gl.uniformMatrix4fv(u.VP, false, VP); gl.uniform3fv(u.T, floor); gl.uniform1f(u.flat_, flat); gl.uniform4f(u.Gc, L[0].x, L[0].z, 0, 0);
      const S = [], J = [], X = [], Z = []; for (let i = 0; i < 4; i++) { const q = L[i]; if (!q) { S.push(0, 0, 0, 0); J.push(0, 0, 0, 0); X.push(0); Z.push(1); continue; } S.push(q.x, q.z, q.R * q.s, q.a); J.push(q.top * q.s, q.p[(6) * 2] * q.s * 1.05, q.hot, 0); X.push(q.sq); Z.push(q.ov); } gl.uniform4fv(u.S, S); gl.uniform4fv(u.J, J); gl.uniform1fv(u.X, X); gl.uniform1fv(u.Z, Z); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      u = it.u; gl.useProgram(it.p); gl.uniformMatrix4fv(u.VP, false, VP); gl.uniform3fv(u.E, eye); gl.uniform3fv(u.T, floor); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u.D, 0);
      const rad = (q, y) => { let b = q.R; for (let i = 0; i < 36; i++) if (q.p[i * 2 + 1] >= y && i > 4) { b = q.p[i * 2]; break; } return b; };
      for (const q of L) { gl.uniform2fv(u.P, q.p); gl.uniform4f(u.O, q.x, q.y || 0, q.z, q.s); gl.uniform4f(u.Q, q.sq, q.sp, q.top, q.ov); gl.uniform4f(u.G, q.hy, q.hr, q.hs, Math.min(1, q.hn)); gl.uniform2f(u.cs, Math.cos(q.a), Math.sin(q.a)); gl.uniform3fv(u.A, q.A); gl.uniform3fv(u.B, q.B); gl.uniform4f(u.H, q.fire, 0, 0, 0); gl.uniform1f(u.top, q.top); gl.uniform1f(u.deep, Math.min(1, q.top / q.R * .9)); gl.uniform1f(u.ink, q.ink ? 1 : 0); gl.uniform2f(u.Hr, rad(q, q.hy - q.hs), rad(q, q.hy + q.hs)); gl.uniform1f(u.tube, 0); gl.bindVertexArray(body.o); gl.drawElements(gl.TRIANGLES, body.n, gl.UNSIGNED_INT, 0); for (let k = 1; k <= 2; k++) if (q.hn > k - .98) { gl.uniform1f(u.tube, k); gl.uniform4f(u.G, q.hy, q.hr, q.hs, Math.min(1, q.hn - k + 1)); gl.bindVertexArray(tube.o); gl.drawElements(gl.TRIANGLES, tube.n, gl.UNSIGNED_INT, 0); } } gl.copy(); };
    return { gl, fit, cam, draw, decal, toScreen, size: () => [W, H] };
  };
  const make = (k, x, z, s, a = 0) => { const f = F[k]; return { k, p: Float32Array.from(f.p), top: 1, R: f.R, x, z, s, a, a0: a, v: 0, sq: 0, sv: 0, sp: f.s, hn: f.h, hy: f.hy || .5, hr: f.hr || .5, hs: f.hs || .1, ov: f.ov || 1, A: rgb('#f1efe8'), B: rgb('#f1efe8'), fire: 1, hot: 0 }; };
  const top = q => { let m = 0; for (let i = 1; i < q.p.length; i += 2) m = Math.max(m, q.p[i]); q.top = m; };
  const burn = (q, dt) => { if (q.fire < 1) { q.fire = Math.min(1, q.fire + dt / 1.9); const t = q.fire; q.hot = Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 2 * (t < .87 ? 1 : 0); if (q.fire >= 1) { q.A = q.B; q.hot = 0; } } };
  const glaze = (q, c) => { q.A = q.fire > .45 ? q.B : q.A; q.B = c; q.fire = calm ? 1 : 0; if (calm) q.A = c; };
  const loop = (cv, tick) => { let on = true, raf = 0, last = 0; const fr = n => { raf = 0; const dt = Math.min(.034, (n - last) / 1000 || .016); last = n; tick(dt); if (on && !document.hidden && !calm) raf = requestAnimationFrame(fr); }; const wake = () => { if (calm) { tick(1); return; } if (!raf && on && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(fr); } }; new IntersectionObserver(e => { on = e[0].isIntersecting; wake(); }).observe(cv); document.addEventListener('visibilitychange', wake); return wake; };
  const grab = (cv, L, G, on) => { let d = null, lx = 0; const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }; const near = (x, y) => { let b = null, m = 1e9; for (const q of L) { const s = G.toScreen([q.x, q.top * q.s * .5, q.z]), k = Math.hypot(x - s[0], (y - s[1]) * 1.25) / (s[2] * q.R * q.s * 1.1); if (k < 1.05 && k < m) { m = k; b = q; } } return b; };
    cv.addEventListener('pointerdown', e => { if (e.button) return; const [x, y] = pos(e); d = near(x, y); lx = x; if (d) { d.held = true; cv.classList.add('drag'); try { cv.setPointerCapture(e.pointerId); } catch (_) {} } });
    cv.addEventListener('pointermove', e => { const [x] = pos(e), [W] = G.size(); if (d) { const k = (x - lx) / W * (W < 700 ? 7 : 9); d.a -= k; d.v = d.v * .5 - k * 30; lx = x; } on(e); }); const up = () => { if (d) d.held = false; d = null; cv.classList.remove('drag'); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); };

  const TA = Math.PI * 2, GOLD = rgb('#d0a03a'), CLAY = rgb('#2b2723');
  // the set
  (() => {
    const cv = $('#set'), G = kit(cv); if (!G) { cv.hidden = true; $('.still').hidden = false; $('.bench').hidden = true; $$('[data-go]').forEach(b => { b.hidden = true; }); return; }
    const plate = make('plate', 0, .55, 1.12), bowl = make('bowl', -1.95, -1.72, .84, .3), cup = make('cup', 2.3, -.9, .92, .62), vase = make('vase', .5, -2.3, .74, .2), L = [plate, bowl, cup, vase]; plate.ink = true; L.forEach(top); let want = 0, small = false, mx = 0, my = 0, sx = 0, sy = 0;
    const lion = new Image(), pad = document.createElement('canvas'); pad.width = pad.height = 1024; const name = $('#name');
    const print = () => { const c = pad.getContext('2d'); c.clearRect(0, 0, 1024, 1024); c.fillStyle = '#000'; c.textAlign = 'center'; c.textBaseline = 'middle'; const t = name.value.trim().replace(/\s+/g, ' ');
      if (!t) { if (lion.complete && lion.naturalWidth) c.drawImage(lion, 212, 250, 600, 353); c.font = '112px Gilda, Georgia, serif'; c.fillText('MAYFAIR', 512, 688, 640); }
      else { const w = t.split(' '); let best = null; for (let n = 1; n <= Math.min(3, w.length); n++) { const cut = (i, k) => { if (k === 1) return [[w.slice(i).join(' ')]]; const o = []; for (let j = i + 1; j <= w.length - k + 1; j++) cut(j, k - 1).forEach(r => o.push([w.slice(i, j).join(' '), ...r])); return o; }; for (const ls of cut(0, n)) { c.font = '100px Gilda, Georgia, serif'; let f = 230; ls.forEach((s, i) => { const y = Math.abs(i - (n - 1) / 2) + .5; for (; f > 20; f -= 4) { const hw = c.measureText(s).width / 100 * f / 2, hy = y * f * 1.04; if (Math.hypot(hw, hy) < 432) break; } }); if (!best || f > best.f) best = { f, ls }; } } c.font = `${best.f}px Gilda, Georgia, serif`; best.ls.forEach((s, i) => c.fillText(s, 512, 512 + (i - (best.ls.length - 1) / 2) * best.f * 1.04)); }
      try { G.decal(pad); } catch (_) {} };
    lion.onload = () => { print(); wake(); }; lion.src = 'assets/lion.webp'; document.fonts.load('100px Gilda').then(() => { print(); wake(); }).catch(() => {});
    const tick = dt => { sx += (mx - sx) * Math.min(1, dt * 4); sy += (my - sy) * Math.min(1, dt * 4); for (const q of L) { if (calm) { q.sq = want; q.v = 0; } else { q.sv += ((want - q.sq) * 90 - q.sv * 11) * dt; q.sq = Math.max(0, Math.min(1.06, q.sq + q.sv * dt)); if (!q.held) { const t = q.a0 + Math.round((q.a - q.a0) / TA) * TA; q.v += (t - q.a) * 7 * dt; q.v *= Math.exp(-dt * 1.7); q.a += q.v * dt; } } burn(q, dt); }
      const [W, H] = G.size(), asp = W / H; small ? G.cam([.2, 0, -.55], sx * .10, .80 + sy * .05, Math.max(12.6, 14.6 / asp), .46, 0, -.04) : G.cam([0, 0, 0], .05 + sx * .10, .74 + sy * .05, Math.max(14.2 * Math.max(1, 720 / H), 26 / asp), .46, .43, H < 720 ? .05 : 0); G.draw(L, GOLD, 1); };
    const wake = loop(cv, tick), size = () => { small = innerWidth <= 900; if (G.fit()) { tick(0); wake(); } }; new ResizeObserver(size).observe(cv); size(); print();
    const look = e => { const r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1; }; grab(cv, L, G, look); $('.hero').addEventListener('pointermove', look);
    name.addEventListener('input', () => { print(); if (!calm && Math.abs(plate.v) < .5) plate.v += .9; wake(); });
    $$('.sw button').forEach(b => b.addEventListener('click', () => { $$('.sw button').forEach(q => q.setAttribute('aria-pressed', q === b)); const c = rgb(b.dataset.c); L.forEach((q, i) => calm ? glaze(q, c) : setTimeout(() => { glaze(q, c); wake(); }, i * 110)); wake(); }));
    const sh = $('#shape'); sh.addEventListener('input', () => { want = sh.value / 100; sh.style.setProperty('--q', sh.value); sh.setAttribute('aria-valuetext', want < .2 ? 'Round' : want > .8 ? 'Square' : 'Between round and square'); wake(); });
    $$('[data-go]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.go; $('#top').scrollIntoView({ block: 'start' }); const f = k === 'name' ? name : k === 'shape' ? sh : $('.sw button:nth-child(3)'); f.focus({ preventScroll: true }); setTimeout(() => { if (k === 'color') f.click(); if (k === 'shape') { sh.value = 100; sh.dispatchEvent(new Event('input')); } }, calm ? 0 : 650); }));
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); cv.hidden = true; $('.still').hidden = false; });
  })();
  // the wheel in the About section
  (() => {
    const cv = $('#wheel'), G = kit(cv); if (!G) { cv.parentNode.hidden = true; $('.about').style.display = 'block'; return; }
    const q = make('vase', 0, 0, 1), L = [q]; top(q); let to = F.vase, spin = 1.1; const vh = { t: 2.69, r: .86 };
    const tick = dt => { const e = calm ? 1 : 1 - Math.exp(-dt * 6.5); for (let i = 0; i < q.p.length; i++) q.p[i] += (to.p[i] - q.p[i]) * e; const g = (k, v) => { q[k] += (v - q[k]) * e; }; g('sp', to.s); g('hn', to.h); g('ov', to.ov || 1); g('R', to.R); if (to.h) { g('hy', to.hy); g('hr', to.hr); g('hs', to.hs); } top(q); vh.t += (q.top - vh.t) * (calm ? 1 : Math.min(1, dt * 5)); vh.r += (q.R - vh.r) * (calm ? 1 : Math.min(1, dt * 5)); if (!q.held && !calm) { spin += (.55 - spin) * Math.min(1, dt * 1.4); q.v *= Math.exp(-dt * 1.6); q.a += (spin + q.v) * dt; } burn(q, dt);
      const [W, H] = G.size(), asp = W / H, D = Math.max(vh.r * 2.5 / Math.min(1, asp), vh.t * 1.55) * 2.35 + 1.4; G.cam([0, vh.t * .46, 0], 0, .46 - Math.min(.12, vh.t * .05) + (vh.t < .5 ? .24 : 0), D, .46, 0, 0); G.draw(L, CLAY, 1); };
    const wake = loop(cv, tick); new ResizeObserver(() => { if (G.fit()) { tick(0); wake(); } }).observe(cv); if (G.fit()) tick(0); grab(cv, L, G, () => {});
    $$('.word[data-k]').forEach(b => b.addEventListener('click', () => { $$('.word[data-k]').forEach(o => o.setAttribute('aria-pressed', o === b)); to = F[b.dataset.k]; if (!to.h) q.hn = Math.min(q.hn, 1); spin = 9; wake(); }));
    const heat = e => { e.preventDefault(); glaze(q, q.B); wake(); }; $('#fire').addEventListener('click', heat); $('#fire').addEventListener('keydown', e => { if (e.key === ' ') heat(e); });
  })();

  // ---- preview form: shows the notice only ----
  const fm = $('form'), msg = $('.msg');
  fm.addEventListener('submit', e => { e.preventDefault(); const n = fm.elements.n, m = fm.elements.e; [n, m].forEach(f => f.removeAttribute('aria-invalid')); const bad = (f, t) => { f.setAttribute('aria-invalid', 'true'); msg.textContent = t; f.focus(); }; if (!n.value.trim()) return bad(n, 'Please add your name.'); if (!/^\S+@\S+\.\S+$/.test(m.value.trim())) return bad(m, m.value ? 'Please check the email address.' : 'Please add your email address.'); msg.innerHTML = 'This is a design preview. Please contact Mayfair China USA at <a href="tel:+19105757975">910-575-7975</a>.'; });
})();
