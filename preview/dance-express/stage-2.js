import * as T from './three.js';
const { sin, cos, PI, min, max, abs, sign, exp, hypot, acos } = Math, R = PI / 180;
const clamp = (v, a = 0, b = 1) => max(a, min(b, v)), mix = (a, b, k) => a + (b - a) * k, ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const curve = p => t => { let i = 0; while (i < p.length - 2 && t > p[i + 1][0]) i++; const [a, u] = p[i], [b, v] = p[i + 1]; return mix(u, v, clamp((t - a) / (b - a))); };
const smooth = p => { const f = curve(p); return t => (f(t - .025) + f(t) * 2 + f(t + .025)) / 4; };
export async function makeStage(cv, { calm = false, onLand = () => {}, onFrame = () => {} } = {}) {
  /* drawn off screen and copied to the page; computers without a graphics card get their own way of drawing, further down */
  let ren, off, soft = false; const make = aa => { off = document.createElement('canvas'); return new T.WebGLRenderer({ canvas: off, antialias: aa, powerPreference: 'high-performance', preserveDrawingBuffer: !aa }); };
  try { ren = make(true); const g = ren.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); soft = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''); if (soft) { ren.dispose(); ren.forceContextLoss(); ren = make(false); } } catch { return null; }
  const out = cv.getContext('2d');
  ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.12;
  const sc = new T.Scene(); sc.background = new T.Color('#0d0420');
  /* soft boxes to give satin and patent leather something to reflect */
  { const e = new T.Scene(), box = (c, i, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
    e.background = new T.Color('#1c0d3a'); box('#fff1dc', 9, -4, 5, 5, 4, 2.4); box('#ffd9ef', 6, 5, 3, 4, 2, 4); box('#8f7bff', 4, 0, 4, -5, 7, 2); box('#c98a4a', 1.2, 0, -4, 0, 9, 9);
    const pm = new T.PMREMGenerator(ren); sc.environment = pm.fromScene(e, .03).texture; sc.environmentIntensity = .5; }
  const sunL = new T.DirectionalLight('#fff0dc', 2.7); sunL.position.set(-3.6, 4.0, 5.2); sunL.castShadow = true; sunL.shadow.mapSize.set(2048, 2048); Object.assign(sunL.shadow.camera, { left: -3.6, right: 3.6, top: 2.6, bottom: -1.4, near: 1, far: 14 }); sunL.shadow.radius = 5; sunL.shadow.bias = -.0006; sunL.shadow.normalBias = .012; sc.add(sunL, sunL.target);
  sc.add(new T.HemisphereLight('#fff0e2', '#a8642c', .55));
  const spot = new T.SpotLight('#ffe9a8', 26, 9, .115, .45, 1.2); spot.position.set(.2, 5, 3.4); sc.add(spot, spot.target);

  /* ---- materials ---- */
  const M = (c, o = {}) => new T.MeshPhysicalMaterial({ color: c, roughness: .6, side: T.DoubleSide, ...o });
  const cloth = c => M(c, { roughness: .82, sheen: .7, sheenRoughness: .5, sheenColor: new T.Color(c).lerp(new T.Color('#fff'), .5) }), satin = c => M(c, { roughness: .3, sheen: 1, sheenRoughness: .3, sheenColor: new T.Color('#fff0f2'), clearcoat: .15 }), patent = c => M(c, { roughness: .22, clearcoat: 1, clearcoatRoughness: .05 }), leather = c => M(c, { roughness: .48, clearcoat: .25, clearcoatRoughness: .4 }), metal = M('#dfe3ea', { metalness: 1, roughness: .22 });
  const mesh = (g, m, cast = true) => { const o = new T.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };

  /* ---- shoes: lofted heel to toe ---- */
  const HEEL = .1, LEN = .36;
  const W = smooth([[0, .012], [.03, .032], [.1, .047], [.26, .046], [.45, .051], [.66, .066], [.8, .066], [.89, .06], [.95, .049], [1, .024]]), Hf = smooth([[0, .05], [.06, .11], [.16, .15], [.32, .15], [.46, .112], [.64, .078], [.82, .058], [.94, .044], [1, .026]]);
  const EX = .72, pw = (v, e) => sign(v) * Math.pow(abs(v), e);
  const loft = ({ w = W, h = Hf, top = null, y = () => 0, ex = EX, from = 0, to = 1, n = 40, k = 26 }) => {
    const pos = [], idx = [], rim = [[], []];
    for (let i = 0; i <= n; i++) {
      const t = mix(from, to, i / n), end = (i === n && to === 1) || (i === 0 && !from) ? .02 : 1, ww = w(t) * end, hh = h(t), z = -HEEL + t * LEN, yo = y(t); let pm = PI;
      if (top) { const yl = min(hh, top(t)); if (yl < hh * .995) { const c = 1 - 2 * yl / hh; pm = acos(clamp(pw(c, 1 / ex), -1, 1)); rim[0].push([ww * pw(sin(pm), ex), yl + yo, z]); rim[1].push([-ww * pw(sin(pm), ex), yl + yo, z]); } }
      for (let j = 0; j <= k; j++) { const f = -pm + 2 * pm * j / k; pos.push(ww * pw(sin(f), ex), hh / 2 - hh / 2 * pw(cos(f), ex) + yo, z); }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j, b = a + k + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    g.rim = [...rim[0], ...rim[1].reverse()].map(p => new T.Vector3(...p)); return g;
  };
  const tube = (pts, r, closed = false, seg = 64) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : new T.Vector3(...p)), closed), seg, r, 7, closed);
  const over = (t, lift = 0, a = 1.02) => { const w = W(t) * a, h = Hf(t) * a, z = -HEEL + t * LEN; return Array.from({ length: 9 }, (_, i) => { const f = mix(.62, 2 * PI - .62, i / 8); return [w * pw(sin(f), EX), h / 2 - h / 2 * pw(cos(f), EX) + lift, z]; }); };
  const foot = (m, hl = 0) => mesh(loft({ w: t => W(t) * .9, h: t => Hf(t) * .92, y: t => .014 + hl * (1 - ss(.36, .66, t)), from: .03, to: .74 }), m);
  const bow = (m, s = 1) => { const g = new T.Group(); for (const d of [-1, 1]) { const l = mesh(new T.TorusGeometry(.03, .0105, 8, 22), m); l.scale.set(1.25, .8, 1.5); l.position.set(d * .034, .008, 0); l.rotation.z = d * .35; g.add(l); const e = mesh(tube([[0, 0, 0], [d * .022, -.012, .02], [d * .04, -.03, .034]], .0075, false, 12), m); g.add(e); } g.add(mesh(new T.SphereGeometry(.014, 12, 10), m)); g.scale.setScalar(s); return g; };
  const shoe = s => {
    const g = new T.Group(), hl = s.heel || 0, y = t => (s.solid || .012) + hl * (1 - ss(.36, .66, t));
    const up = mesh(loft({ w: t => W(t) * (s.fat || 1), h: t => Hf(t) * (s.fat ? 1.04 : 1), top: s.top, y, to: s.cap ? .82 : 1 }), s.mat); g.add(up);
    if (s.cap) g.add(mesh(loft({ w: t => W(t) * s.fat * 1.02, h: t => Hf(t) * 1.07, y, from: .8, n: 14 }), s.cap));
    if (s.top && up.geometry.rim.length > 6) g.add(mesh(tube(up.geometry.rim, s.rim || .0055, true, 90), s.rimMat || s.mat));
    g.add(mesh(loft({ w: t => W(t) * (s.fat ? s.fat * 1.09 : 1.05), h: () => s.solid || .012, y: t => hl * (1 - ss(.36, .66, t)), ex: .3 }), s.sole));
    if (hl) { const h = mesh(new T.CylinderGeometry(.043, .036, hl, 24), s.sole); h.position.set(0, hl / 2, -HEEL + .052); g.add(h); }
    if (s.taps) { const a = mesh(loft({ w: t => W(t) * 1.02, h: () => .009, y: () => -.007, from: .66, n: 14, ex: .3 }), metal), b = mesh(new T.CylinderGeometry(.043, .043, .009, 24), metal); b.position.set(0, -.002, -HEEL + .052); g.add(a, b); g.position.y = .01; }
    if (s.laces) for (let i = 0; i < 5; i++) { const t = .36 + i * .075, w = W(t) * .62, z = -HEEL + t * LEN, h = Hf(t) * 1.05 + y(t) + .004; g.add(mesh(tube([[-w, h - .012, z], [0, h + .003, z + .012], [w, h - .012, z + .024]], .0065, false, 14), s.laces), mesh(tube([[w, h - .012, z], [0, h + .004, z + .012], [-w, h - .012, z + .024]], .0065, false, 14), s.laces)); }
    if (s.stripe) for (const d of [-1, 1]) for (let i = 0; i < 2; i++) { const t0 = .34 + i * .09; g.add(mesh(tube([0, .33, .66, 1].map(u => { const t = t0 + u * .1, h = Hf(t) * mix(.75, .22, u), c = 1 - 2 * h / Hf(t); return [d * W(t) * s.fat * 1.02 * Math.pow(max(0, 1 - Math.pow(abs(c), 2 / EX)), EX / 2), h + y(t), -HEEL + t * LEN]; }), .007, false, 14), s.stripe)); }
    if (s.strap) for (const t of s.strap) g.add(mesh(tube(over(t, y(t), 1.03), .0085, false, 30), s.mat));
    if (s.bow) { const b = bow(s.bow); b.position.set(0, Hf(.5) + y(.5) + .016, -HEEL + .5 * LEN); b.rotation.x = .5; g.add(b); }
    return g;
  };

  /* ---- legs ---- */
  const L1 = .52, L2 = .52, ANK = .105, seg = (pts, m, k = 26) => mesh(new T.LatheGeometry(pts.map(([r, y]) => new T.Vector2(r, y)), k), m);
  const thigh = (m, f = 1) => seg([[.07 * f, -L1], [.0705 * f, -L1 + .03], [.075 * f, -L1 + .1], [.086 * f, -L1 + .2], [.1 * f, -L1 + .36], [.108 * f, 0]], m);
  const shin = (m, f = 1) => seg([[.034 * f, -L2 - .01], [.036 * f, -L2 + .05], [.044 * f, -L2 + .13], [.064 * f, -L2 + .25], [.072 * f, -L2 + .34], [.0675 * f, -L2 + .43], [.0695 * f, -.03], [.07 * f, 0]], m);
  const leg = (d, side) => {
    const g = new T.Group(), th = new T.Group(), sh = new T.Group(), ft = new T.Group(), k = d.girth || 1;
    th.add(thigh(d.tights, k)); const kn = mesh(new T.SphereGeometry(.0702 * k, 26, 18), d.tights); kn.position.y = -L1; th.add(kn); sh.position.y = -L1; sh.add(shin(d.tights, k)); ft.position.y = -L2;
    const body = new T.Group(); body.position.y = -ANK; body.add(foot(d.sock || d.tights, d.shoe.heel), shoe(d.shoe)); ft.add(body); const an = mesh(new T.SphereGeometry(.036, 16, 12), d.sock || d.tights); ft.add(an);
    d.extra && d.extra({ th, sh, ft, body, side }); sh.add(ft); th.add(sh); g.add(th); g.position.x = side * .085; return { g, th, sh, ft, side };
  };
  const cuff = (m, r0, r1, y0, y1, wob = 0) => { const n = 18; return seg(Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [mix(r0, r1, u) + sin(u * 40) * wob, mix(y0, y1, u)]; }), m, 40); };
  const frill = (m, r, y, amp, h, n = 14, k = 168, q0 = .62) => { const g = new T.CylinderGeometry(r * q0, r, h, k, 5, true), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), v = (h / 2 - p.getY(i)) / h; const q = 1 + sin(a * n) * amp * v; p.setX(i, x * q); p.setZ(i, z * q); p.setY(i, p.getY(i) + cos(a * n) * amp * .08 * v); } g.computeVertexNormals(); const o = mesh(g, m); o.position.y = y; return o; };
  const low = (b, t0, t1) => t => mix(b, .2, ss(t0, t1, t)), white = leather('#fbf7f2'), gum = M('#d9a066'), dark = M('#1a1420');
  const pinkT = cloth('#ffc9d2'), tulle = c => M(c, { transparent: true, opacity: .74, roughness: .9, sheen: 1, sheenColor: new T.Color('#fff'), depthWrite: true });
  const CAST = [
    { name: 'Hip Hop', move: 'knee', tights: cloth('#2743d6'), girth: 1.36, sock: cloth('#fff'), shoe: { mat: leather('#ff6a2b'), fat: 1.13, solid: .042, sole: white, cap: white, top: t => .155, rim: .01, rimMat: cloth('#ffd23f'), laces: cloth('#fff'), stripe: cloth('#fff') }, extra: ({ sh }) => { const m = cloth('#2743d6'); sh.add(cuff(m, .062, .118, -L2 + .1, -.08, .004), cuff(cloth('#ffd23f'), .061, .064, -L2 + .055, -L2 + .11, .002)); } },
    { name: 'Tap', move: 'shuffle', tights: cloth('#ffc21a'), shoe: { mat: patent('#120c18'), sole: dark, heel: .036, taps: 1, top: low(.07, .34, .56), strap: [.4], bow: satin('#ff3f86') } },
    { name: 'Pointe', move: 'high', pointe: 1, tights: pinkT, shoe: { mat: satin('#ff9fb4'), sole: M('#e8c7a8'), top: low(.062, .34, .56), rim: .004 }, extra: ({ sh, body, side }) => { const m = satin('#ff9fb4'), h = [0, 1].map(o => tube(Array.from({ length: 30 }, (_, i) => { const u = i / 29, a = (o ? 1 : -1) * (.6 + u * 7.4), r = mix(.043, .05, u); return [sin(a) * r, -L2 - .01 + u * .15, cos(a) * r]; }), .0062, false, 90)); h.forEach(g => { const r = mesh(g, m); sh.add(r); }); }, skirt: g => { const m = tulle('#ffb3c8'); g.add(frill(m, .45, 1.03, .05, .07, 24), frill(m, .43, 1.0, .07, .08, 19), frill(m, .38, .965, .09, .09, 15)); } },
    { name: 'Jazz', move: 'kick', tights: cloth('#17121f'), shoe: { mat: leather('#c98d5a'), sole: dark, heel: .02, top: low(.1, .3, .5), laces: cloth('#8a5a32') }, extra: ({ sh }) => { const m = cloth('#17121f'); sh.add(cuff(m, .115, .069, -L2 + .035, -.02), cuff(satin('#ff3f86'), .1165, .1125, -L2 + .035, -L2 + .06)); } },
    { name: 'Clogging', move: 'stomp', tights: cloth('#ffe6d2'), sock: cloth('#fff'), shoe: { mat: leather('#fffaf4'), sole: dark, heel: .03, taps: 1, top: low(.11, .32, .5), laces: cloth('#fff') }, extra: ({ sh }) => { sh.add(cuff(cloth('#fff'), .042, .046, -L2 + .0, -L2 + .1, .003)); const f = frill(cloth('#ff3b3b'), .072, -L2 + .1, .16, .04, 11, 99); sh.add(f); }, skirt: g => { g.add(frill(cloth('#ff3b3b'), .37, .975, .09, .13, 14, 168, .72), frill(cloth('#fff'), .35, .925, .12, .08, 19, 168, .8)); } },
    { name: 'You', you: 1, move: 'kick', tights: cloth('#fff7ea'), shoe: { mat: patent('#ff2d78'), sole: white, heel: .03, taps: 1, top: low(.07, .34, .56), strap: [.4], bow: satin('#ffd23f') } },
    { name: 'Ballet', move: 'high', tights: cloth('#fff'), shoe: { mat: leather('#ffb9c4'), sole: M('#d7a48f'), top: low(.058, .32, .55), rim: .005, strap: [.36] }, skirt: g => { const m = tulle('#c9b2ff'); g.add(frill(m, .45, 1.03, .05, .07, 26), frill(tulle('#e6dcff'), .43, 1.0, .07, .08, 20), frill(m, .38, .965, .09, .09, 16)); } },
    { name: 'Gymnastics', move: 'high', tights: cloth('#00b8b0'), shoe: { mat: cloth('#fff'), sole: M('#efe7dd'), top: low(.085, .3, .5), rim: .006, rimMat: cloth('#00b8b0') }, extra: ({ sh, th }) => { for (const d of [-1, 1]) sh.add(mesh(tube([[d * .07, -.02, 0], [d * .073, -.16, 0], [d * .066, -.27, 0], [d * .046, -.39, 0], [d * .038, -.48, 0]], .009, false, 24), cloth('#ffd23f'))); } },
    { name: 'Musical Theatre', move: 'kick', tights: cloth('#ff8fb0'), shoe: { mat: M('#e3122f', { roughness: .3, metalness: .35, clearcoat: 1, clearcoatRoughness: .2 }), sole: dark, heel: .05, top: low(.066, .36, .58), strap: [.36], bow: satin('#e3122f') } },
    { name: 'Lyrical', move: 'high', tights: cloth('#8f6bff'), shoe: { mat: leather('#e0a883'), sole: M('#c98d5a'), top: low(.05, .3, .56), rim: .004 }, extra: ({ sh }) => sh.add(cuff(cloth('#fff'), .052, .083, -L2 + .1, -L2 + .34, .0045)) },
  ];
  const GAP = .5, line = []; for (let k = 0; k < CAST.length; k++) { if (soft) await new Promise(r => setTimeout(r, 12)); line.push((d => { const i = k;
    const g = new T.Group(); g.position.set((i - (CAST.length - 1) / 2) * GAP, 0, -.27); sc.add(g); if (d.skirt) { const k = new T.Group(); d.skirt(k); k.scale.z = .5; k.position.y = -.1; g.add(k); }
    const legs = [leg(d, -1), leg(d, 1)]; legs.forEach(l => g.add(l.g)); return { ...d, i, g, x: g.position.x, legs, t: 9, side: i % 2, kick: 0, bob: 0, inn: d.you ? 0 : 1, landed: 1, style: d.move };
  })(CAST[k])); }
  /* the empty pair, waiting */
  const me = line.find(d => d.you), wait = new T.Group(); for (const s of [-1, 1]) { const b = new T.Group(); b.add(shoe(me.shoe)); b.position.set(s * .1, 0, .16 + (s > 0 ? .05 : 0)); b.rotation.y = s * .32; wait.add(b); } wait.position.x = me.x; sc.add(wait); spot.target.position.set(me.x, 0, .16); spot.position.x = me.x + .3;

  /* ---- velvet curtain with a gold fringe ---- */
  const NX = 420, NY = 16, CW = 11, CH = 3.6, HEM = 1.02, cg = new T.PlaneGeometry(CW, CH, NX, NY), cp = cg.attributes.position, velvet = new T.MeshPhysicalMaterial({ color: '#4a1fa8', roughness: .74, sheen: 1, sheenRoughness: .36, sheenColor: new T.Color('#8c5cff'), side: T.DoubleSide, envMapIntensity: .55 });
  const cur = mesh(cg, velvet); sc.add(cur);
  const fc = document.createElement('canvas'); fc.width = 512; fc.height = 64; { const q = fc.getContext('2d'); for (let x = 0; x < 512; x += 4) { const l = 50 + sin(x * 1.7) * 6 + sin(x * .37) * 5; const a = q.createLinearGradient(x, 0, x + 4, 0); a.addColorStop(0, '#b87a14'); a.addColorStop(.45, '#ffe08a'); a.addColorStop(1, '#a8690c'); q.fillStyle = a; q.fillRect(x, 0, 3.4, l); } q.fillStyle = '#ffd05a'; q.fillRect(0, 0, 512, 9); q.fillStyle = '#a8690c'; q.fillRect(0, 9, 512, 2); }
  const ft = new T.CanvasTexture(fc); ft.colorSpace = T.SRGBColorSpace; ft.wrapS = T.RepeatWrapping; ft.repeat.x = 22; ft.anisotropy = 8;
  const fg = new T.PlaneGeometry(CW, .1, NX, 1), fp = fg.attributes.position, fr = mesh(fg, new T.MeshStandardMaterial({ map: ft, alphaTest: .4, side: T.DoubleSide, roughness: .45, metalness: .25 })); sc.add(fr);
  const X0 = Array.from({ length: NX + 1 }, (_, i) => -CW / 2 + CW * i / NX), hemZ = new Float32Array(NX + 1), hemY = new Float32Array(NX + 1);
  const drape = t => {
    const act = line.filter(d => d.kick > .01);
    for (let j = 0; j <= NY; j++) { const v = 1 - j / NY, low2 = (1 - v) * (1 - v); for (let i = 0; i <= NX; i++) { const x = X0[i]; let z = ((1 - Math.pow(abs(sin(x * 7.2 + sin(x * 1.9) * 1.5)), .75) * 2) * -.072 + sin(x * 23 + 1.3) * .014) * mix(.8, 1.05, 1 - v) + sin(x * 1.3 + t * .7) * .018 * low2, y = 0; for (const d of act) { const q = (x - d.x) / .19, b = exp(-q * q) * d.kick; z += b * .22 * Math.pow(1 - v, 5); y += b * .055 * Math.pow(1 - v, 5); } const n = j * (NX + 1) + i; cp.setZ(n, z + .03); cp.setY(n, HEM + v * CH + y); if (j === NY) { hemZ[i] = z + .036; hemY[i] = HEM + y; } } }
    for (let i = 0; i <= NX; i++) { fp.setZ(i, hemZ[i]); fp.setZ(i + NX + 1, hemZ[i] + .004); fp.setY(i, hemY[i] + .012); fp.setY(i + NX + 1, hemY[i] - .088); } cp.needsUpdate = fp.needsUpdate = true; cg.computeVertexNormals(); fg.computeVertexNormals(); };

  /* ---- boards ---- */
  const wc = document.createElement('canvas'); wc.width = wc.height = 1024; { const q = wc.getContext('2d'); let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 8; i++) { const x = i * 128, l = 58 + rnd() * 9; q.fillStyle = `hsl(${35 + rnd() * 5} ${74 + rnd() * 8}% ${l - 6}%)`; q.fillRect(x, 0, 128, 1024); for (let k = 0; k < 46; k++) { q.strokeStyle = `hsl(28 60% ${l - 12 + rnd() * 16}% / ${.1 + rnd() * .2})`; q.lineWidth = .6 + rnd() * 2.2; const a = x + rnd() * 128, s = rnd() * 9; q.beginPath(); q.moveTo(a, 0); for (let y = 0; y <= 1024; y += 64) q.lineTo(clamp(a + sin(y / 170 + k) * s, x + 1, x + 127), y); q.stroke(); } q.fillStyle = 'rgb(66 28 8 / .75)'; q.fillRect(x, 0, 2.5, 1024); q.fillRect(x, (i * 389) % 1024, 128, 2.5); } }
  const wt = new T.CanvasTexture(wc); wt.colorSpace = T.SRGBColorSpace; wt.wrapS = wt.wrapT = T.RepeatWrapping; wt.repeat.set(9, 6); wt.anisotropy = 16;
  const fl = mesh(new T.PlaneGeometry(14, 9), new T.MeshPhysicalMaterial({ map: wt, roughness: .42, clearcoat: .55, clearcoatRoughness: .22, envMapIntensity: .45 }), false); fl.rotation.x = -PI / 2; fl.position.z = 2.6; sc.add(fl);

  /* ---- confetti ---- */
  const CN = 170, conf = new T.InstancedMesh(new T.PlaneGeometry(.045, .028), new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: .5 }), CN), bits = []; conf.frustumCulled = false; conf.visible = false; ['#ffd23f', '#ff2d78', '#00b8b0', '#fff', '#8f6bff', '#ff6a2b'].forEach((c, k, a) => { for (let i = k; i < CN; i += a.length) conf.setColorAt(i, new T.Color(c)); }); sc.add(conf); const dm = new T.Object3D();
  const pop = () => { conf.visible = true; bits.length = 0; for (let i = 0; i < CN; i++) { const a = Math.random() * PI * 2, v = Math.random(); bits.push({ x: me.x, y: .5, z: .3, vx: cos(a) * v * 2.2, vy: 2.4 + Math.random() * 2.6, vz: .3 + Math.random() * 1.3, r: Math.random() * 6, s: 4 + Math.random() * 9 }); } };

  /* ---- posing ---- */
  const setLeg = (l, k, drop, d) => { /* k: lift angle deg, drop: plié depth */
    const y = d.base - drop, reach = min(y - ANK * (d.pointe ? 0 : 1) - (d.pointe ? d.toe : 0), L1 + L2 - .0005), a = acos(clamp(reach / (L1 + L2), -1, 1)), f = clamp(k / 24), knee = d.style === 'knee' || d.style === 'stomp' ? 1 : 0;
    const th = -(a * (1 - f) + k * R), sh = mix(2 * a, knee * k * 1.02 * R + .06, f); l.th.rotation.x = th; l.sh.rotation.x = sh; const flat = -(th + sh); l.ft.rotation.x = d.pointe ? mix(flat + 86 * R, 62 * R, f) : mix(flat, knee ? .25 : 48 * R, f); l.g.rotation.y = mix(l.side * (d.pointe ? .42 : .6), -.1, f); l.g.rotation.z = f * .06; l.g.position.y = y;
  };
  line.forEach(d => { d.toe = LEN - HEEL + .012; d.base = d.pointe ? L1 + L2 - .004 + d.toe : L1 + L2 - .004 + ANK; });
  const env = { high: [84, .16, .34, .52], kick: [70, .13, .28, .44], knee: [82, .1, .24, .38], stomp: [66, .08, .2, .3], shuffle: [40, .06, .16, .26] };
  const poseAll = t => { for (const d of line) {
    const [A, p, u, e] = env[d.style], x = d.t; let k = 0, dip = 0;
    if (x < e + .5) { dip = .05 * sin(PI * clamp(x / (p * 1.6))) + .045 * sin(PI * clamp((x - e - .02) / .3)); k = x < p ? 0 : x < u + p ? A * (1 - Math.pow(1 - (x - p) / u, 3)) : A * (1 - ss(u + p, e + u, x)); if (d.style === 'shuffle' && x < .5) k = max(k * .0, 30 * abs(sin(x * 12.6)) * (x < .5 ? 1 : 0)); if (d.style === 'shuffle' && x >= .5) k = 0; }
    if (!d.landed && k < 3 && x > p + u) { d.landed = 1; onLand(d); }
    d.kick += (clamp((k - 34) / 50) * d.inn - d.kick) * .5; const beat = calm || soft ? 0 : (1 - cos(t * 4.4)) / 2 * .016;
    if (d.you) { const v = d.inn; d.legs.forEach(l => { l.g.visible = v > .001; }); d.g.position.y = (1 - v) * 1.25; }
    setLeg(d.legs[d.side], k, dip + beat, d); setLeg(d.legs[1 - d.side], 0, dip + beat, d); } };

  const cam = new T.PerspectiveCamera(24, 1, .5, 40); let Wd = 1, Hd = 1, foot0 = 0, camX = 0, aim = 0, half = 1, phone = false, PX = 1;

  /* ---- without a graphics card: only the part of the stage around moving dancers is redrawn, small enough to keep up; once they land it is sharpened in narrow strips, and nothing is drawn after that ---- */
  const { round, ceil, floor, sqrt } = Math, px = new Uint8Array(4), J = [[0, 0], [.25, .5], [-.25, -.5], [.5, -.25]]; let offY = 0, full = true, acc = null, area = null, fine = 0, strips = 0, budget = .25, late = 0, hot = true, warm = [];
  const pose = () => { drape(api.clock); poseAll(api.clock); cam.position.x = camX; sunL.position.x = camX - 3.6; sunL.target.position.x = camX; };
  const sync = () => { const g = ren.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); };
  const across = (x, y, z) => { cam.updateMatrixWorld(); V.set(x, y, z).project(cam); return (V.x + 1) / 2 * off.width; };
  const span = d => [min(across(d.x - .36, .5, -.3), across(d.x - .36, 1, 1.2)), max(across(d.x + 1.1, .5, -.3), across(d.x + .36, 1, 1.2))];
  const keep = (a, b) => { for (const d of line) { const [l, r] = span(d); d.g.visible = r > a && l < b; } };
  const region = (x, w, vw, vh) => { ren.setViewport(0, 0, vw, vh); ren.setScissor(max(0, floor(x) - 3), 0, ceil(w) + 6, vh); ren.setScissorTest(true); };
  const warmUp = () => { const t0 = performance.now(); pose(); region(0, 16, 16, 16); const lit = warm.all; lit.forEach(o => { o.visible = false; }); while (warm.length && performance.now() - t0 < 60) { const o = warm.shift(), was = []; o.visible = true; o.traverse(c => { was.push([c, c.frustumCulled]); c.frustumCulled = false; }); ren.render(sc, cam); sync(); was.forEach(([c, v]) => { c.frustumCulled = v; }); o.visible = false; } lit.forEach(o => { o.visible = o !== conf; }); wait.visible = !api.joined || me.inn < 1; };
  const paint = () => {
    const W = off.width, H = off.height, act = calm ? [] : line.filter(d => d.t < env[d.style][3] + .55 || d.kick > .004);
    if (full || act.length || hot) {
      hot = act.length > 0; if (!hot) line.forEach(d => { d.kick = 0; }); pose(); let a = 0, b = W; if (!full && act.length) { a = W; b = 0; for (const d of act) { const [l, r] = span(d); a = min(a, l); b = max(b, r); } } else if (!full && area) [a, b] = area; a = max(0, floor(a)); b = min(W, ceil(b)); full = false; if (b <= a) return;
      const k = min(1, sqrt(budget * 1e6 / ((b - a) * H))), vw = max(8, round(W * k)), vh = max(8, round(H * k)), t0 = performance.now(); keep(a - 4, b + 4); ren.shadowMap.autoUpdate = true; region(a * vw / W, (b - a) * vw / W, vw, vh); ren.render(sc, cam); sync(); const t = performance.now() - t0; out.drawImage(off, a * vw / W, H - vh, (b - a) * vw / W, vh, a, 0, b - a, H); api.draws++; onFrame();
      area = area ? [min(area[0], a), max(area[1], b)] : [a, b]; fine = 0; if (t > 130) budget = max(.05, budget * .75); else if (t < 65) budget = min(1.6, budget * 1.15); late = t > 450 && budget <= .06 ? late + 1 : 0; if (late > 4) api.dead = true; return;
    }
    if (!area) return; const [a, b] = area;
    if (!fine) { strips = clamp(ceil((b - a) * H / 1e6 / max(.08, budget) * 1.2), 1, 14); pose(); line.forEach(d => { d.g.visible = true; }); ren.shadowMap.autoUpdate = false; ren.shadowMap.needsUpdate = true; region(0, 8, 8, 8); ren.render(sc, cam); sync(); fine = 1; return; }
    const i = fine - 1, p = floor(i / strips), n = i % strips, x = round(mix(a, b, n / strips)), x2 = round(mix(a, b, (n + 1) / strips)), pr = W / Wd;
    keep(x - 4, x2 + 4); cam.setViewOffset(Wd, Hd, J[p][0] / pr, offY + J[p][1] / pr, Wd, Hd); region(x, x2 - x, W, H); ren.render(sc, cam); sync(); cam.setViewOffset(Wd, Hd, 0, offY, Wd, Hd); api.draws++;
    if (n === strips - 1) { if (!acc) { acc = document.createElement('canvas'); acc.width = W; acc.height = H; } const g = acc.getContext('2d'), w = b - a; g.globalAlpha = .25; g.globalCompositeOperation = 'lighter'; if (!p) { g.clearRect(a, 0, w, H); out.drawImage(off, a, 0, w, H, a, 0, w, H); } g.drawImage(off, a, 0, w, H, a, 0, w, H); if (p === 3) { out.drawImage(acc, a, 0, w, H, a, 0, w, H); area = null; fine = 0; return; } }
    fine++;
  };
  const V = new T.Vector3(), api = {
    line, me, joined: false,
    size(pxRatio, floorPx, legPx, across) { const r = cv.getBoundingClientRect(); Wd = max(1, r.width); Hd = max(1, r.height); const pr = min(devicePixelRatio || 1, soft ? 1.75 : pxRatio); if (soft) ren.setSize(round(Wd * pr), round(Hd * pr), false); else { ren.setPixelRatio(pr); ren.setSize(Wd, Hd, false); } cv.width = off.width; cv.height = off.height; acc = null; phone = across < CAST.length; PX = min(Wd / (across * GAP + (phone ? 0 : .5)), legPx / HEM); half = Wd / PX / 2; cam.aspect = Wd / Hd; cam.rotation.set(0, 0, 0); const vis = Hd / PX, dist = vis / 2 / Math.tan(12 * R); cam.position.set(camX, 1.42, dist); offY = Hd / 2 + 1.42 * PX - (Hd - floorPx); cam.setViewOffset(Wd, Hd, 0, offY, Wd, Hd); cam.updateProjectionMatrix(); foot0 = floorPx; api.pan(aim, true); },
    peek(x, y, z, tx, ty, tz) { cam.clearViewOffset(); cam.position.set(x, y, z); cam.lookAt(tx, ty, tz); api.tilted = 1; cam.updateProjectionMatrix(); ren.render(sc, cam); },
    pan(x, now) { const lim = max(0, (CAST.length * GAP + .3) / 2 - half); aim = clamp(x, -lim, lim); if (now || calm) { camX = aim; full = true; } },
    at(cx, cy) { const r = cv.getBoundingClientRect(), wx = camX + (cx - r.left - Wd / 2) / PX, wy = (Hd - foot0 - (cy - r.top)) / PX; let b = null; for (const d of line) if (abs(d.x - wx) < GAP * .5) b = d; return wy < 1.25 && wy > -.6 ? b : null; },
    kick(d, style) { if (d.you && !api.joined) return false; if (d.t < .42) return false; d.style = style || d.move; d.t = 0; d.landed = 0; d.side = 1 - d.side; if (calm) { d.t = .3; api.draw(); } return true; },
    wave(style = 'kick', gap = .085, from = 0) { line.forEach((d, i) => setTimeout(() => { d.side = 0; api.kick(d, style); }, 1000 * gap * abs(i - from))); },
    join() { if (api.joined) return; api.joined = true; api.pan(me.x); if (calm) { me.inn = 1; wait.visible = false; spot.intensity = 9; full = true; api.draw(); } },
    spotOf(d) { V.set(d.x, 0, .2).project(cam); return [(V.x + 1) / 2 * Wd, (1 - V.y) / 2 * Hd]; },
    lower() { if (api.low) return; api.low = 1; sunL.shadow.mapSize.set(1024, 1024); sunL.shadow.map?.dispose(); sunL.shadow.map = null; }, clock: 0,
    draw() { if (soft) { full = true; return; } pose(); ren.render(sc, cam); out.drawImage(off, 0, 0); api.draws++; onFrame(); }, soft, draws: 0, dead: false,
    step(dt) { if (soft && warm.length) { warmUp(); return; } if (!soft) api.clock += dt; if (!calm) for (const d of line) d.t += dt; if (soft && abs(aim - camX) > .001) full = true; if (abs(aim - camX) > .001) camX += (aim - camX) * (1 - exp(-dt * 4));
      if (!calm && api.joined && me.inn < 1) { full = true; me.inn = min(1, me.inn + dt / .55); const q = me.inn; if (q >= 1) { wait.visible = false; pop(); spot.intensity = 9; me.t = .3; onLand(me); setTimeout(() => api.wave('kick', .11, me.i), 380); } }
      if (!api.joined && !soft) { const h = max(0, sin(api.clock * 2.2)) ** 8; wait.children.forEach((b, i) => { b.position.y = h * .045 * (i ? 1 : .55); }); }
      if (bits.length) { full = true; let on = 0; bits.forEach((b, i) => { b.vy -= 5.2 * dt; b.vx *= 1 - dt * .9; b.vy = max(b.vy, -1.3); if (b.y > .006 || b.vy > 0) { b.x += b.vx * dt; b.y = max(.006, b.y + b.vy * dt); b.z += b.vz * dt * (b.y > .01 ? 1 : 0); b.r += b.s * dt; on++; } dm.position.set(b.x, b.y, b.z); dm.rotation.set(b.y < .01 ? PI / 2 : b.r, b.r * .6, b.r * .3); dm.updateMatrix(); conf.setMatrixAt(i, dm.matrix); }); conf.instanceMatrix.needsUpdate = true; if (!on) bits.length = 0; }
      if (soft) paint(); else api.draw(); }
  };
  if (soft) { warm = sc.children.filter(o => !o.isLight && o !== sunL.target && o !== spot.target); warm.all = warm.slice(); }
  return api;
}
