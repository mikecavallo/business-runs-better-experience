/* First screen: the back of a gi. Cloth physics from cloth.js, drawn with WebGL2. */
(function () {
  const box = document.querySelector('.gi'), cv = document.getElementById('gi'), $$ = q => [...document.querySelectorAll(q)];
  const gl = cv.getContext('webgl2', { antialias: true, alpha: false }), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!gl || !window.GI_REST) { box.classList.add('flat'); return; }
  const GIS = {
    white: { c: [.905, .893, .868], ink: '#17191d', seam: '#6d83a6', sheen: .05 }, black: { c: [.066, .068, .076], ink: '#f2efe8', seam: '#8a8d95', sheen: .16 },
    purple: { c: [.235, .125, .43], ink: '#f2efe8', seam: '#b9a5da', sheen: .1 }, gray: { c: [.50, .54, .61], ink: '#14161b', seam: '#27303d', sheen: .06 }, yellow: { c: [.86, .60, .085], ink: '#17191d', seam: '#7a5510', sheen: .05 }
  };
  const VS = `#version 300 es
  in vec3 p; in vec3 n; in vec2 uv; in vec2 s; uniform vec2 view; out vec3 N; out vec2 U; out vec2 S;
  void main(){ N=n; U=uv; S=s; vec2 q=(p.xy-view*.5)*(1.+p.z*.00055)+view*.5; gl_Position=vec4(q.x/view.x*2.-1.,1.-q.y/view.y*2.,-p.z*.002,1.); }`;
  const FS = `#version 300 es
  precision highp float; in vec3 N; in vec2 U; in vec2 S; out vec4 o; uniform sampler2D art,rel,weave,crumple; uniform vec2 view; uniform vec3 cloth,cloth2; uniform float wipe,sheen,sheen2,px;
  void main(){
    vec2 t=U/view; vec4 a=texture(art,t); vec4 r=texture(rel,t); float e=px;
    float hx=texture(rel,(U+vec2(e,0.))/view).r-texture(rel,(U-vec2(e,0.))/view).r, hy=texture(rel,(U+vec2(0.,e))/view).r-texture(rel,(U-vec2(0.,e))/view).r;
    float thread=r.g, sewn=r.b;
    vec3 w=texture(weave,U/44.).rgb; vec2 wn=(w.rg-.5)*2.; vec2 cr=(texture(crumple,U/430.).rg-.5)*2.+(texture(crumple,U.yx/171.+.3).rg-.5)*.9;
    vec3 n=normalize(N); float cover=max(thread,sewn);
    n.xy+=wn*.62*(1.-cover)+cr*.055*(1.-.5*cover); n.xy-=vec2(hx,hy)*2.6;
    float lum=dot(a.rgb,vec3(.3,.6,.1)); float ang=sewn>.5?(lum>.55?.5:lum>.24?-.75:1.35):.95; vec2 d=vec2(cos(ang),sin(ang)); float ph=dot(U,d)*(sewn>.5?2.5:2.25);
    n.xy+=d*sin(ph)*(.30*thread*(1.-sewn)+.20*sewn);
    n=normalize(n); vec3 L=normalize(vec3(-.52,-.62,.62)), F=normalize(vec3(.75,.1,.55));
    float k=max(dot(n,L),0.), f=max(dot(n,F),0.), sh=S.x, ao=S.y;
    float edge=smoothstep(wipe-60.,wipe+60.,U.x*.8+U.y*.6+cr.x*50.); vec3 base=mix(cloth2,cloth,edge); float ss=mix(sheen2,sheen,edge);
    base*=1.-.16*(1.-w.b)*(1.-cover); vec3 col=mix(base,a.rgb/max(a.a,.004),a.a); col=col*col;
    vec3 lit=vec3(1.26,1.225,1.15)*k*sh+vec3(.20,.225,.27)*f*ao+vec3(.235,.25,.28)*ao;
    vec3 h=normalize(L+vec3(0,0,1)); float sp=pow(max(dot(n,h),0.),thread>.4||sewn>.4?22.:9.)*sh; float rim=pow(1.-clamp(n.z,0.,1.),2.)*ao;
    vec3 c=col*lit+sp*(thread>.4||sewn>.4?.06:ss*.45)+rim*ss*.5;
    c=c*(1.+c*.12)/(1.+c*.22); o=vec4(sqrt(c),1.);
  }`;
  const prog = gl.createProgram(); [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([t, src]) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); gl.attachShader(prog, s); });
  gl.linkProgram(prog); gl.useProgram(prog); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
  const un = n => gl.getUniformLocation(prog, n), at = n => gl.getAttribLocation(prog, n), B = { p: gl.createBuffer(), n: gl.createBuffer(), uv: gl.createBuffer(), s: gl.createBuffer(), i: gl.createBuffer() };
  const texs = {}; ['art', 'rel', 'weave', 'crumple'].forEach((n, k) => { texs[n] = [gl.createTexture(), k]; gl.uniform1i(un(n), k); });
  function tex(n, src, w, h, wrap) {
    const [t, k] = texs[n]; gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, n === 'art');
    if (src instanceof Uint8Array) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, src); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    const m = wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, m); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, m);
  }
  function normals(h, n, amp) { const o = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = (X, Y) => h[((Y + n) % n) * n + (X + n) % n], i = (y * n + x) * 4; o[i] = 128 + 127 * Math.max(-1, Math.min(1, (a(x - 1, y) - a(x + 1, y)) * amp)); o[i + 1] = 128 + 127 * Math.max(-1, Math.min(1, (a(x, y - 1) - a(x, y + 1)) * amp)); o[i + 2] = 255 * Math.max(0, Math.min(1, h[y * n + x])); o[i + 3] = 255; } return o; }
  (function patterns() {
    /* pearl weave: rows of rice-shaped grains, every other row shifted by half */
    let n = 256, h = new Float32Array(n * n), cols = 8, rows = 14, gw = n / cols, gh = n / rows;
    for (let r = -1; r <= rows; r++) for (let c = -1; c <= cols; c++) { const cx = (c + (r & 1 ? .5 : 0) + .25) * gw, cy = (r + .5) * gh, tilt = r & 1 ? .22 : -.22; for (let y = Math.floor(cy - gh); y < cy + gh; y++) for (let x = Math.floor(cx - gw * .6); x < cx + gw * .6; x++) { const u = (x - cx), v = (y - cy) - u * tilt, d = (u / (gw * .5)) ** 2 + (v / (gh * .62)) ** 2; if (d < 1) { const i = ((y + n) % n) * n + (x + n) % n; h[i] = Math.max(h[i], Math.sqrt(1 - d) * (.94 + .06 * Math.sin((v + u * .5) * 2.1))); } } }
    tex('weave', normals(h, n, 3.2), n, n, 1);
    /* soft creases left by washing */
    n = 256; h = new Float32Array(n * n); let s = 11; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (const [q, amp] of [[8, .5], [16, .3], [32, .14]]) { const g = Array.from({ length: q * q }, R); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const X = x / n * q, Y = y / n * q, i = X | 0, j = Y | 0, f = t => t * t * (3 - 2 * t), u = f(X - i), v = f(Y - j), G = (a, b) => g[(b % q) * q + a % q]; const z = (G(i, j) * (1 - u) + G(i + 1, j) * u) * (1 - v) + (G(i, j + 1) * (1 - u) + G(i + 1, j + 1) * u) * v; h[y * n + x] += amp * (1 - Math.abs(z * 2 - 1)); } }
    tex('crumple', normals(h, n, 9), n, n, 1);
  })();

  let cl, W = 0, H = 0, S = 10, nw, nh, P, NN, SH, UV, count, gi = 'white', next = null, wipe = -1e4, scale = 1, iters = 6, cost = 0, crisp = true, img = new Image(), awake = 0, freed = 0, seen = 0, raf = 0, last = 0, slow = 0, patch = { x: 0, y: 0, r: 0 };
  const REST = (() => { const b = atob(GI_REST.d), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Int16Array(u.buffer); })();

  const tall = () => W < 700 || W < H * 1.08;
  function sew(inkOnly) { /* everything stitched to the cloth: seams, headline, patch */
    const d = Math.min(devicePixelRatio || 1, 2, 4096 / W, 4096 / H), mk = () => { const c = document.createElement('canvas'); c.width = W * d; c.height = H * d; const x = c.getContext('2d'); x.scale(d, d); return x; };
    const a = mk(), r = mk(), G = GIS[gi], small = tall(); r.fillStyle = '#000'; r.fillRect(0, 0, W, H); r.globalCompositeOperation = 'lighter';
    const R = patch.r = small ? Math.min(W * .335, H * .235) : Math.min(W * .165, H * .335), px = patch.x = small ? W * .5 : W * .715, py = patch.y = small ? R + H * .045 : H * .5;
    const soft = (blur, color, draw) => { if (inkOnly) return; r.save(); r.shadowColor = color; r.shadowBlur = blur * d; r.shadowOffsetX = 9000 * d; r.translate(-9000, 0); r.fillStyle = r.strokeStyle = '#fff'; draw(r); r.restore(); };
    const up = -(py / R + .2), seams = [[1.98, up, 1.86, -.86, .5, -.72], [2.32, up, 2.2, -.44, .5, -.3]], path = (c, q, m, o) => { c.beginPath(); c.moveTo(px + m * (q[0] * R + o), py + q[1] * R); c.bezierCurveTo(px + m * (q[0] * R + o), py + Math.max(-1.8, q[1] * .6) * R, px + m * q[2] * R, py + q[3] * R + o, px + m * q[4] * R, py + q[5] * R + o); };
    for (const m of [1, -1]) { soft(7, 'rgb(46,0,0)', c => { c.lineWidth = R * .3; path(c, seams[0].map((v, i) => (v + seams[1][i]) / 2), m, 0); c.stroke(); });
      for (const q of seams) for (const o of [-4.5, 4.5]) { a.strokeStyle = G.seam; a.lineWidth = 1.7; a.setLineDash([6.5, 3]); path(a, q, m, o); a.stroke(); soft(2, 'rgb(40,0,0)', c => { c.lineWidth = 1.6; c.setLineDash([6.5, 3]); path(c, q, m, o); c.stroke(); }); } }
    a.setLineDash([]);
    /* headline, in satin stitch */
    const L = ['Welcome to', 'Martial Arts', 'of NC'], fs = small ? Math.min(W * .152, H * .098) : Math.min(W * .083, H * .176), lh = fs * .98, x0 = small ? W * .06 : W * .05, y0 = small ? patch.y + R + (H - patch.y - R - lh * L.length) * .46 + fs * .8 : H * .5 - lh * L.length / 2 + fs * .8;
    const text = c => { c.font = `800 ${fs}px Rethink, sans-serif`; c.textBaseline = 'alphabetic'; if ('letterSpacing' in c) c.letterSpacing = -fs * .022 + 'px'; L.forEach((t, i) => c.fillText(t, x0, y0 + i * lh)); };
    soft(fs * .045, 'rgb(105,0,0)', text); soft(1.5, 'rgb(60,0,0)', text); a.fillStyle = G.ink; text(a); r.fillStyle = 'rgb(0,255,0)'; text(r);
    /* the patch: raised, with the cloth drawn in around its border */
    for (let i = 0; i < 46; i++) { const t = i / 46 * 6.283 + Math.sin(i * 12.9) * .05, l = R * (.1 + .13 * Math.abs(Math.sin(i * 7.7))); soft(3.5, `rgb(${34 + 26 * Math.abs(Math.sin(i * 3.1)) | 0},0,0)`, c => { c.lineWidth = 3.4; c.beginPath(); c.moveTo(px + Math.cos(t) * R, py + Math.sin(t) * R); c.lineTo(px + Math.cos(t) * (R + l), py + Math.sin(t) * (R + l)); c.stroke(); }); }
    const disc = k => c => { c.beginPath(); c.arc(px, py, R * k, 0, 7); c.fill(); };
    r.globalCompositeOperation = 'source-over'; soft(3, 'rgb(120,0,0)', disc(.995)); r.globalCompositeOperation = 'lighter'; r.fillStyle = 'rgb(0,0,255)'; disc(1)(r);
    a.save(); a.shadowColor = 'rgba(0,0,0,.55)'; a.shadowBlur = 7 * d; a.shadowOffsetX = 3 * d; a.shadowOffsetY = 4 * d; a.fillStyle = '#111'; disc(.99)(a); a.restore();
    if (img.complete && img.naturalWidth) { a.imageSmoothingQuality = 'high'; a.drawImage(img, px - R, py - R, R * 2, R * 2); }
    if (inkOnly) { tex('art', a.canvas); return; }
    r.lineWidth = 1.3; for (let i = 0, n = Math.round(R * 2.3); i < n; i++) { const t = i / n * 6.2832; r.strokeStyle = 'rgb(34,0,0)'; r.beginPath(); r.moveTo(px + Math.cos(t) * R * .955, py + Math.sin(t) * R * .955); r.lineTo(px + Math.cos(t + .012) * R, py + Math.sin(t + .012) * R); r.stroke(); }
    tex('art', a.canvas); tex('rel', r.canvas); gl.uniform1f(un('px'), Math.max(1 / d, .75));
  }

  function build() {
    W = box.clientWidth; H = box.clientHeight; const M = 9, sm = W < 700; S = Math.max(Math.sqrt(W * H / (sm ? 5800 : 9200)), W / (GI_REST.sx * (GI_REST.W - 2 * M - 2)), H / (GI_REST.sy * (GI_REST.H - 2 * M - 2)));
    nw = Math.min(GI_REST.W, Math.ceil(W / (S * GI_REST.sx)) + 2 * M); nh = Math.min(GI_REST.H, Math.ceil(H / (S * GI_REST.sy)) + 2 * M);
    const i0 = (GI_REST.W - nw) >> 1, j0 = Math.max(0, Math.min(GI_REST.H - nh, Math.round((GI_REST.H - nh) * .62))), N = nw * nh; cl = Cloth(nw, nh, 1, 1); cl.g = 0; cl.damp = .93; P = new Float32Array(N * 3); NN = new Float32Array(N * 3); SH = new Float32Array(N * 2); UV = new Float32Array(N * 2);
    for (let j = 0; j < nh; j++) for (let i = 0; i < nw; i++) { const k = j * nw + i, q = ((j + j0) * GI_REST.W + i + i0) * 3; cl.x[k] = cl.qx[k] = cl.hx[k] = (i - (nw - 1) / 2) * GI_REST.sx + REST[q] / 1000; cl.y[k] = cl.qy[k] = cl.hy[k] = (j - (nh - 1) / 2) * GI_REST.sy + REST[q + 1] / 1000; cl.z[k] = cl.qz[k] = cl.hz[k] = REST[q + 2] / 1000; cl.B[k] = 0; UV[k * 2] = cl.x[k] * S + W / 2; UV[k * 2 + 1] = cl.y[k] * S + H / 2; const e = Math.min(i, j, nw - 1 - i, nh - 1 - j); cl.edge[k] = e < 3 ? .12 : 0; if (e === 0) cl.m[k] = 0; }
    const I = new Uint32Array((nw - 1) * (nh - 1) * 6); let c = 0; for (let j = 0; j < nh - 1; j++) for (let i = 0; i < nw - 1; i++) { const k = j * nw + i; I.set([k, k + 1, k + nw, k + 1, k + nw + 1, k + nw], c); c += 6; } count = c;
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, B.i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.STATIC_DRAW); put('uv', UV, 2, gl.STATIC_DRAW); gl.uniform2f(un('view'), W, H); size(); sew(); geometry(); paint();
  }
  function put(n, a, k, use) { gl.bindBuffer(gl.ARRAY_BUFFER, B[n]); gl.bufferData(gl.ARRAY_BUFFER, a, use || gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(at(n)); gl.vertexAttribPointer(at(n), k, gl.FLOAT, false, 0, 0); }
  function size() { const d = Math.min(devicePixelRatio || 1, 2) * (crisp ? 1 : scale); cv.width = W * d; cv.height = H * d; gl.viewport(0, 0, cv.width, cv.height); }
  let tmp, blur;
  function geometry() {
    const { x, y, z, N } = cl; if (!blur || blur.length !== N) { blur = new Float32Array(N); tmp = new Float32Array(N); }
    for (let j = 0; j < nh; j++) { const j0 = j ? -nw : 0, j1 = j < nh - 1 ? nw : 0; for (let i = 0; i < nw; i++) { const k = j * nw + i, a = i ? k - 1 : k, b = i < nw - 1 ? k + 1 : k, c = k + j0, d = k + j1, ux = x[b] - x[a], uy = y[b] - y[a], uz = z[b] - z[a], vx = x[d] - x[c], vy = y[d] - y[c], vz = z[d] - z[c]; let X = uy * vz - uz * vy, Y = uz * vx - ux * vz, Z = ux * vy - uy * vx; const l = Math.hypot(X, Y, Z) || 1; NN[k * 3] = X / l; NN[k * 3 + 1] = Y / l; NN[k * 3 + 2] = Z / l; P[k * 3] = x[k] * S + W / 2; P[k * 3 + 1] = y[k] * S + H / 2; P[k * 3 + 2] = z[k] * S; } }
    const r = 4, q = 1 / (2 * r + 1); for (let j = 0; j < nh; j++) { let s = 0, o = j * nw; for (let i = -r; i <= r; i++) s += z[o + Math.max(0, i)]; for (let i = 0; i < nw; i++) { tmp[o + i] = s * q; s += z[o + Math.min(nw - 1, i + r + 1)] - z[o + Math.max(0, i - r)]; } }
    for (let i = 0; i < nw; i++) { let s = 0; for (let j = -r; j <= r; j++) s += tmp[Math.max(0, j) * nw + i]; for (let j = 0; j < nh; j++) { blur[j * nw + i] = s * q; s += tmp[Math.min(nh - 1, j + r + 1) * nw + i] - tmp[Math.max(0, j - r) * nw + i]; } }
    for (let j = 0; j < nh; j++) for (let i = 0; i < nw; i++) { const k = j * nw + i; let sh = 0; for (let s = 1; s < 7; s++) { const a = i - s, b = j - s; if (a < 0 || b < 0) break; const o = z[b * nw + a] - z[k] - s * 1.1; if (o > sh) sh = o; } SH[k * 2] = 1 / (1 + sh * 1.15); const a = 1 + (z[k] - blur[k]) * .3; SH[k * 2 + 1] = a < .35 ? .35 : a > 1.12 ? 1.12 : a; }
    put('p', P, 3); put('n', NN, 3); put('s', SH, 2);
  }
  function paint() { const a = GIS[gi], b = next ? GIS[next] : a; gl.uniform3fv(un('cloth'), a.c); gl.uniform3fv(un('cloth2'), b.c); gl.uniform1f(un('sheen'), a.sheen); gl.uniform1f(un('sheen2'), b.sheen); gl.uniform1f(un('wipe'), next ? wipe : -1e4); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0); }
  const soft3d = (() => { const e = gl.getExtension('WEBGL_debug_renderer_info'); return /swiftshader|llvmpipe|software|basic render/i.test(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''); })(); if (soft3d) { scale = .5; iters = 5; }
  function move() { const since = freed ? (performance.now() - freed) / 1000 : 9, ease = Math.min(1, since / 1.8); cl.home = cl.grabs.length || calm ? (cl.grabs.length ? .0008 : .006) : .0006 + .0054 * ease * ease; cl.damp = cl.grabs.length || calm ? .93 : .74 + .19 * ease; for (const G of cl.grabs) G.move(); cl.step(iters, .3); }
  function frame(t) {
    raf = 0; const dt = last ? t - last : 16; last = t; if (crisp && scale < 1) { crisp = false; size(); } const a = performance.now(); move(); cost += (performance.now() - a - cost) * .1; if (dt > 26 && cost < 7) move(); geometry(); paint();
    if (dt > 34 && dt < 400) { if (++slow > 6 && scale > .5) { scale -= .25; iters = 5; slow = -6; size(); paint(); } } else if (slow > 0) slow -= .5;
    /* once nothing is visibly moving, stop, and draw the still at full sharpness */
    if (cl.grabs.length) { seen = t; awake = 1; } else { const since = performance.now() - freed; if (cl.drift() * S > .1) seen = t; awake = since < 3200 && (since < 500 || t - seen < 350) ? 1 : 0; }
    if (awake > 0 || next) wake(); else { last = 0; if (scale < 1) { crisp = true; size(); paint(); } }
  }
  /* can this machine draw the cloth smoothly? If not, the opening pull is skipped and the sharp still stays. */
  function quick() { if (soft3d) return false; const px = new Uint8Array(4), one = () => { const a = performance.now(); cl.step(iters, .3); geometry(); paint(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return performance.now() - a; }, X = ['x', 'y', 'z', 'qx', 'qy', 'qz'].map(k => cl[k].slice()); one(); const ms = Math.min(one(), one(), one()); ['x', 'y', 'z', 'qx', 'qy', 'qz'].forEach((k, i) => cl[k].set(X[i])); geometry(); paint(); return ms < 22; }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }

  const cell = (X, Y) => { const b = box.getBoundingClientRect(); return [(X - b.left - W / 2) / S, (Y - b.top - H / 2) / S]; }, hands = new Map(), REACH = 24;
  function hold(id, X, Y) { const [x, y] = cell(X, Y), G = cl.grab(x, y, Math.max(6.5, 62 / S)); G.sx = x; G.sy = y; hands.set(id, G); box.classList.add('held'); wake(); return G; }
  function pull(id, X, Y) { const G = hands.get(id); if (!G) return; const [x, y] = cell(X, Y), dx = x - G.sx, dy = y - G.sy, l = Math.hypot(dx, dy) || 1, k = REACH * (1 - Math.exp(-l / REACH)) / l; G.tx = G.sx + dx * k; G.ty = G.sy + dy * k; wake(); }
  function letGo(id) { const G = hands.get(id); if (!G) return; cl.drop(G); hands.delete(id); if (!hands.size) box.classList.remove('held'); awake = 1; freed = performance.now(); wake(); }
  let touched = false;
  box.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.button) return; touched = true; box.setPointerCapture(e.pointerId); hold('m', e.clientX, e.clientY); e.preventDefault(); });
  box.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') pull('m', e.clientX, e.clientY); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => box.addEventListener(n, e => { if (e.pointerType !== 'touch') letGo('m'); }));
  /* touch: a finger on the patch, a sideways pull, or two fingers anywhere grabs. An up or down swipe still scrolls the page. */
  const pend = new Map();
  box.addEventListener('touchstart', e => { touched = true; const b = box.getBoundingClientRect(), two = e.targetTouches.length > 1; for (const t of e.changedTouches) { const on = Math.hypot(t.clientX - b.left - patch.x, t.clientY - b.top - patch.y) < patch.r; if (on || two) hold(t.identifier, t.clientX, t.clientY); else pend.set(t.identifier, [t.clientX, t.clientY]); } if (two) { pend.forEach((v, k) => hold(k, v[0], v[1])); pend.clear(); } if (hands.size) e.preventDefault(); }, { passive: false });
  box.addEventListener('touchmove', e => { for (const t of e.changedTouches) { const s = pend.get(t.identifier); if (s) { const dx = Math.abs(t.clientX - s[0]), dy = Math.abs(t.clientY - s[1]); if (dx > 6 && dx > dy) { pend.delete(t.identifier); hold(t.identifier, s[0], s[1]); } else if (dy > 6) pend.delete(t.identifier); } pull(t.identifier, t.clientX, t.clientY); } if (hands.size && e.cancelable) e.preventDefault(); }, { passive: false });
  ['touchend', 'touchcancel'].forEach(n => box.addEventListener(n, e => { for (const t of e.changedTouches) { pend.delete(t.identifier); letGo(t.identifier); } }));

  function tug(fx, fy, dx, dy, ms) { const b = box.getBoundingClientRect(), id = 'auto' + fx, X = b.left + fx, Y = b.top + fy; letGo(id); hold(id, X, Y); if (calm) { pull(id, X + dx, Y + dy); for (let i = 0; i < 40; i++) move(); setTimeout(() => { letGo(id); for (let i = 0; i < 400; i++) move(); geometry(); paint(); }, ms); return; } const t0 = performance.now(); (function go() { const t = Math.min(1, (performance.now() - t0) / (ms * .6)), e = t * t * (3 - 2 * t); const c = box.getBoundingClientRect(); pull(id, c.left + fx + dx * e, c.top + fy + dy * e); if (performance.now() - t0 < ms) requestAnimationFrame(go); else letGo(id); })(); }
  const demo = () => { touched = true; const k = Math.min(W, 900) / 900; tug(patch.x - patch.r * .55, patch.y + patch.r * .5, -210 * k, 90 * k, 1500); if (!tall()) tug(W * .3, H * .32, -160 * k, -60 * k, 1500); };
  document.querySelector('.tug').addEventListener('click', demo);
  box.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); touched = true; tug(patch.x, patch.y + patch.r * .7, d[0] * 190, d[1] * 150, 900); });
  function dye(k) {
    if (k === (next || gi)) return; $$('.dyes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.gi === k)); if (next) { gi = next; next = null; sew(1); }
    if (calm) { gi = k; sew(1); paint(); return; }
    next = k; wipe = -120; const end = W * .8 + H * .6 + 120, t0 = performance.now(); let sewn = false; (function go() { const t = (performance.now() - t0) / 900; if (next !== k) return; wipe = -120 + (end + 120) * Math.min(1, t); if (t > .5 && !sewn) { sewn = true; const o = gi; gi = k; sew(1); gi = o; } if (t < 1) { wake(); requestAnimationFrame(go); } else { gi = k; next = null; wake(); } })(); wake();
  }
  $$('.dyes button').forEach(b => b.addEventListener('click', () => dye(b.dataset.gi)));
  let wt; new ResizeObserver(() => { if (box.clientWidth === W && Math.abs(box.clientHeight - H) < 90 && box.clientHeight <= H) return; clearTimeout(wt); wt = setTimeout(build, 120); }).observe(box);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); box.classList.add('flat'); });
  img.src = 'assets/patch.webp'; Promise.all([img.decode().catch(() => 0), document.fonts.load('800 80px Rethink', 'Martial').catch(() => 0)]).then(() => { build(); box.classList.add('on'); if (!calm && quick()) setTimeout(() => { if (!touched && scrollY < 80) { demo(); touched = false; } }, 900); });
  window.GIstate = () => ({ soft3d, drift: cl && cl.drift() * S, W, H, S, nw, nh, patch, gi, next, scale, iters, hands: hands.size, awake, speed: cl && cl.speed(), move, geometry, paint, cl });
})();
