/* The Cotton Exchange as a brick model, traced from the floor plan on their own map page. Not to scale. */
(function () {
  'use strict';
  const T = window.T3;
  const box = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];

  // Room outlines, in the pixel coordinates of the plan (1600 wide). Level: 2 Front Street, 1 Intermediate, 0 Parking lot.
  const ROOMS = {
    1: [2, box(1354, 90, 1457, 184)], 2: [2, box(1354, 184, 1457, 290)],
    3: [2, [[1354, 290], [1457, 290], [1457, 577], [1354, 516]]],
    4: [2, [[1344, 660], [1365, 645], [1405, 645], [1405, 682], [1457, 682], [1457, 908], [1430, 908], [1430, 842], [1365, 842], [1344, 828]]],
    5: [2, box(1174, 90, 1277, 266)],
    6: [2, [[1174, 266], [1277, 266], [1277, 424], [1320, 476], [1277, 516], [1208, 516], [1208, 495], [1174, 495]]],
    7: [2, [[1178, 642], [1302, 642], [1310, 672], [1310, 808], [1264, 842], [1223, 842], [1223, 880], [1262, 880], [1262, 908], [1178, 908]]],
    8: [2, box(996, 90, 1174, 266)], 9: [2, box(880, 90, 996, 195)], 10: [2, box(880, 195, 996, 266)],
    11: [2, box(880, 266, 1174, 357)], 12: [2, box(880, 357, 1027, 433)],
    13: [2, [[1027, 357], [1174, 357], [1174, 516], [880, 516], [880, 433], [1027, 433]]],
    14: [2, [[409, 90], [757, 90], [757, 235], [660, 235], [660, 383], [409, 383]]],
    15: [2, box(660, 253, 757, 383)], 16: [2, box(1063, 622, 1178, 908)],
    17: [1, box(83, 654, 277, 775)], 18: [1, box(884, 750, 1004, 842)], 19: [1, box(884, 842, 1004, 1006)],
    20: [1, box(725, 750, 840, 863)],
    21: [1, [[726, 898], [780, 898], [780, 914], [884, 914], [884, 1006], [726, 1006]]],
    22: [1, box(445, 750, 617, 863)],
    23: [1, [[277, 750], [395, 750], [395, 898], [617, 898], [617, 1006], [277, 1006]]],
    24: [0, [[1015, 1088], [1326, 1088], [1326, 1202], [1184, 1202], [1184, 1344], [1015, 1344]]],
    25: [0, box(937, 1088, 1015, 1344)], 26: [0, box(829, 1088, 937, 1344)], 27: [0, box(732, 1088, 829, 1344)],
    28: [0, box(421, 1088, 622, 1344)], 29: [0, box(282, 1088, 421, 1344)]
  };
  // Where each number is painted on its floor.
  const SPOT = { 3: [1405, 400], 4: [1402, 762], 6: [1224, 372], 7: [1240, 745], 13: [1090, 446], 14: [540, 200], 21: [806, 958], 23: [345, 945], 24: [1110, 1190] };
  const CLOSED = [ // offices and unnumbered blocks on the plan: roofs stay on
    [2, [[169, 90], [409, 90], [409, 383], [387, 383], [387, 175], [169, 175]]],
    [1, box(83, 216, 277, 578)], [1, box(617, 750, 725, 863)]
  ];
  const PLINTH = [
    [0, box(258, 1070, 1356, 1365)],
    [1, [[67, 200], [296, 200], [296, 545], [388, 545], [446, 632], [570, 632], [570, 734], [1023, 734], [1023, 1030], [256, 1030], [256, 795], [67, 795]]],
    [2, [[136, 60], [1485, 60], [1485, 940], [1053, 940], [1053, 642], [658, 642], [658, 602], [544, 602], [544, 540], [502, 482], [378, 482], [378, 182], [136, 182]]],
    [2, box(136, -78, 1485, 60)], // the Front Street sidewalk
    [2, box(542, 603, 660, 706)] // the landing at the top of the courtyard stairs
  ];
  const BRICK = [
    [2, [[757, 90], [880, 90], [880, 516], [1174, 516], [1174, 622], [680, 622], [680, 530], [556, 530], [508, 455], [409, 455], [409, 383], [757, 383]]],
    [1, [[83, 580], [373, 580], [425, 652], [425, 710], [545, 710], [545, 748], [277, 748], [277, 652], [83, 652]]]
  ];
  const STAIRS = [ // x, z, width, depth, along x?, from level, to level
    [430, 656, 112, 50, 1, 1, 2], [618, 1030, 50, 118, 0, 0, 1], [1284, 940, 82, 170, 0, 0, 2]
  ];
  const TREES = [[700, 604, 2], [741, 604, 2], [781, 604, 2], [821, 604, 2], [570, 508, 2], [300, 700, 1], [300, 732, 1]];

  const S = 1 / 100, CX = 776, CZ = 712, STEP = 1.05, FLOOR = .16, WALL = .5;
  const P = ([x, z]) => [(x - CX) * S, (z - CZ) * S];
  const top = l => l * STEP + FLOOR;

  function shape(poly, inset) {
    let pts = poly.map(P);
    if (inset) pts = shrink(pts, inset);
    const s = new T.Shape();
    pts.forEach(([x, z], i) => i ? s.lineTo(x, -z) : s.moveTo(x, -z));
    s.closePath();
    return s;
  }
  function shrink(pts, d) {
    let a = 0; const n = pts.length;
    pts.forEach((p, i) => { const q = pts[(i + 1) % n]; a += p[0] * q[1] - q[0] * p[1]; });
    const sg = a > 0 ? 1 : -1;
    return pts.map((p, i) => {
      const o = pts[(i + n - 1) % n], q = pts[(i + 1) % n];
      const u = norm(p[0] - o[0], p[1] - o[1]), v = norm(q[0] - p[0], q[1] - p[1]);
      const n1 = [-u[1] * sg, u[0] * sg], n2 = [-v[1] * sg, v[0] * sg];
      const k = d / Math.max(.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
      return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
    });
  }
  const norm = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };

  function brickTexture(paver) {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'); let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
    g.fillStyle = paver ? '#a8553c' : '#c98e72'; g.fillRect(0, 0, 256, 256);
    const rows = 8, h = 32, w = 64;
    for (let y = 0; y < rows; y++) for (let x = -1; x < 5; x++) {
      const t = rnd(), L = paver ? 40 + t * 9 : 37 + t * 11;
      g.fillStyle = `hsl(${11 + rnd() * 6} ${paver ? 46 : 58}% ${L}%)`;
      g.fillRect(x * w + (y % 2) * w / 2 + 1.5, y * h + 1.5, w - 3, h - 3);
    }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    return t;
  }
  function word(txt, px, color, w, h, weight, halo) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.font = `${weight || 700} ${px}px Besley, Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    if (halo) { g.strokeStyle = halo; g.lineWidth = 26; g.strokeText(txt, w / 2, h / 2 + px * .04); }
    g.fillStyle = color; g.fillText(txt, w / 2, h / 2 + px * .04);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  }

  window.CottonModel = function (canvas, opt) {
    const still = opt.still;
    const ren = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.shadowMap.autoUpdate = false;
    ren.toneMapping = T.NoToneMapping;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 100), world = new T.Group();
    scene.add(world);
    scene.add(new T.HemisphereLight(0xffffff, 0xd9975a, 1.35));
    const sun = new T.DirectionalLight(0xffedd0, 1.95); sun.position.set(-7, 13, 6.5); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 34 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sun.shadow.radius = 5;
    world.add(sun, sun.target); // the light turns with the building

    const brick = brickTexture(false); brick.repeat.set(1.7, 1.7);
    const paver = brickTexture(true); paver.repeat.set(1.5, 1.5);
    const std = o => new T.MeshStandardMaterial(Object.assign({ roughness: .92, metalness: 0 }, o));
    const M = { wall: std({ map: brick }), cap: std({ color: 0xf6e8cf }), slab: std({ color: 0xe9d9bd }), pave: std({ map: paver }), roof: std({ color: 0x3a302b }), roofSide: std({ color: 0x241c18 }), step: std({ color: 0xf0e2c8 }), leaf: std({ color: 0x3f6b3c }), pot: std({ color: 0xe7e1d4 }) };
    const lie = (g, y) => { g.rotateX(-Math.PI / 2); g.translate(0, y, 0); return g; };
    const add = (parent, geo, mat, cast, recv) => { const m = new T.Mesh(geo, mat); m.castShadow = !!cast; m.receiveShadow = recv !== false; parent.add(m); return m; };

    PLINTH.forEach(([l, p]) => add(world, lie(new T.ExtrudeGeometry(shape(p), { depth: top(l), bevelEnabled: false }), 0), [M.slab, M.wall], true));
    BRICK.forEach(([l, p]) => add(world, lie(new T.ShapeGeometry(shape(p)), top(l) + .006), M.pave, false));
    STAIRS.forEach(([x, z, w, d, ax, l0, l1]) => {
      const n = 8 * (l1 - l0), base = top(l0) - FLOOR * (l0 ? 0 : 1), rise = (top(l1) - base) / n;
      for (let i = 0; i < n; i++) {
        const [a, b] = P([x, z]), hh = rise * (i + 1), ww = ax ? w * S / n : w * S, dd = ax ? d * S : d * S / n;
        const g = new T.BoxGeometry(ww, hh, dd);
        g.translate(a + (ax ? ww * (i + .5) : ww / 2), base + hh / 2, b + (ax ? dd / 2 : dd * (n - i - .5)));
        add(world, g, M.step, true);
      }
    });
    TREES.forEach(([x, z, l]) => {
      const [a, b] = P([x, z]);
      const pot = new T.CylinderGeometry(.12, .09, .16, 14); pot.translate(a, top(l) + .08, b); add(world, pot, M.pot, true);
      const leaf = new T.ConeGeometry(.15, .5, 14); leaf.translate(a, top(l) + .4, b); add(world, leaf, M.leaf, true);
    });

    const lidGeo = p => lie(new T.ExtrudeGeometry(shape(p, -.025), { depth: .1, bevelEnabled: false }), 0);
    const walls = (p, h) => { const o = shape(p, .015), hole = shape(p, .085); o.holes.push(hole); return lie(new T.ExtrudeGeometry(o, { depth: h, bevelEnabled: false }), 0); };
    CLOSED.forEach(([l, p]) => {
      const g = new T.Group(); g.position.y = top(l); world.add(g);
      add(g, walls(p, WALL), [M.cap, M.wall], true); const m = add(g, lidGeo(p), [M.roof, M.roofSide], true); m.position.y = WALL;
    });

    // Plain furniture so each room reads as a shop, a dining room or a salon. It is not their real stock.
    const wood = std({ color: 0x8a5a36 }), stool = std({ color: 0x3a302b }), white = std({ color: 0xffffff });
    const goods = [0x9c2718, 0xf0b33e, 0x2f6d6a, 0xf7efe0, 0x3f6b3c, 0x274b6d].map(c => new T.Color(c));
    const G = { shelf: new T.BoxGeometry(.3, .2, .13), good: new T.BoxGeometry(.075, .1, .08), table: new T.CylinderGeometry(.11, .11, .025, 18), leg: new T.CylinderGeometry(.018, .03, .17, 8), stool: new T.CylinderGeometry(.042, .035, .1, 10), seat: new T.BoxGeometry(.17, .11, .17), back: new T.BoxGeometry(.17, .2, .045) };
    const inside = (pts, x, z) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const a = pts[i], b = pts[j]; if (a[1] > z !== b[1] > z && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    function furnish(g, poly, kind, nx, nz, seed) {
      const pts = shrink(poly.map(P), .22), xs = pts.map(q => q[0]), zs = pts.map(q => q[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
      const sx = kind === 's' ? .42 : kind === 'f' ? .74 : .62, sz = kind === 's' ? .4 : kind === 'f' ? .66 : .6, nX = Math.max(1, Math.round((x1 - x0) / sx)), nZ = Math.max(1, Math.round((z1 - z0) / sz)), at = [];
      for (let i = 0; i <= nX; i++) for (let j = 0; j <= nZ; j++) { const x = x0 + (x1 - x0) * i / nX, z = z0 + (z1 - z0) * j / nZ; if (Math.abs(x - nx) < .46 && z - nz < .3 && nz - z < .66) continue; if (inside(shrink(poly.map(P), .2), x + (x < nx ? .001 : -.001), z + (z < nz ? .001 : -.001))) at.push([x, z]); }
      const put = (geo, mat, list, color) => { if (!list.length) return; const m = new T.InstancedMesh(geo, mat, list.length), q = new T.Matrix4(); list.forEach((v, i) => { q.makeTranslation(v[0], v[1], v[2]); m.setMatrixAt(i, q); if (color) m.setColorAt(i, goods[(i * 7 + seed * 3 + (i >> 2)) % goods.length]); }); m.castShadow = true; m.receiveShadow = true; g.add(m); };
      if (kind === 's') { put(G.shelf, wood, at.map(([x, z]) => [x, .11, z])); put(G.good, white, at.flatMap(([x, z]) => [-.1, 0, .1].map(d => [x + d, .26, z])), true); }
      else if (kind === 'f') { put(G.table, white, at.map(([x, z]) => [x, .19, z])); put(G.leg, stool, at.map(([x, z]) => [x, .1, z])); put(G.stool, stool, at.flatMap(([x, z]) => [[x - .17, .06, z], [x + .17, .06, z]])); }
      else { const red = std({ color: 0x9c2718 }); put(G.seat, red, at.map(([x, z]) => [x, .09, z])); put(G.back, red, at.map(([x, z]) => [x, .18, z - .08])); }
    }
    const KINDS = {}; for (let i = 1; i < 30; i++) KINDS[i] = opt.kind(i);
    const patio = k => +k === 17, rooms = {}, hit = [];
    Object.keys(ROOMS).forEach((k, i) => {
      const [l, p] = ROOMS[k], g = new T.Group(); g.position.y = top(l); world.add(g);
      const floorMat = std({ color: 0xf3e4cb, emissive: 0xffa21f, emissiveIntensity: 0 });
      add(g, walls(p, patio(k) ? .22 : WALL), [M.cap, M.wall], true);
      const f = add(g, lie(new T.ShapeGeometry(shape(p, .05)), .012), floorMat, false); f.userData.n = +k; hit.push(f);
      const base = add(g, lie(new T.ExtrudeGeometry(shape(p, .02), { depth: .9, bevelEnabled: false }), -.9), [M.slab, M.wall], false, false); base.visible = false;
      const xs = p.map(q => q[0]), zs = p.map(q => q[1]);
      const c = SPOT[k] || [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...zs) + Math.max(...zs)) / 2], [cx, cz] = P(c);
      const num = new T.Mesh(new T.PlaneGeometry(.74, .74), new T.MeshBasicMaterial({ map: word(k, 100, '#8e2418', 160, 160, 800, '#f3e4cb'), transparent: true, depthWrite: false, depthTest: false }));
      num.renderOrder = 5;
      num.rotation.x = -Math.PI / 2; num.position.set(cx, patio(k) ? .22 : WALL, cz); g.add(num);
      const lid = add(g, lidGeo(p), [std({ color: 0x3a302b, transparent: true }), std({ color: 0x241c18, transparent: true })], true); lid.userData.n = +k; hit.push(lid);
      const h = patio(k) ? .22 : WALL;
      furnish(g, p, KINDS[k], cx, cz, i);
      rooms[k] = { g, lid, num, f, floorMat, base, h, level: l, y0: top(l), cx, cz, delay: i, lift: still ? 1 : 0, vl: 0, tl: 1, rise: 0, vr: 0, tr: 0, glow: 0, tg: 0 };
    });

    // Street names lie on the ground, as they do on the printed plan.
    [['Front Street', 776, -10, 0, 5.6, 2], ['Nutt Street', 776, 1440, 0, 5], ['Walnut Street', -14, 500, Math.PI / 2, 5.4], ['Grace Street', 1570, 500, -Math.PI / 2, 5]].forEach(([s, x, z, r, w, l]) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, w / 6), new T.MeshBasicMaterial({ map: word(s, 118, '#7a1d12', 1024, 170, 700), transparent: true, depthWrite: false }));
      m.rotation.set(-Math.PI / 2, 0, r); const [a, b] = P([x, z]); m.position.set(a, l ? top(l) + .01 : .01, b); world.add(m);
    });
    const ground = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ color: 0x6b2c00, opacity: .34 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; world.add(ground);
    const lamp = new T.PointLight(0xffc35a, 0, 5, 1.6); world.add(lamp);

    // ---- motion: every value is a spring, so any of it can be interrupted
    const st = { yaw: -.5, vy: 0, ty: -.5, zoom: 0, vz: 0, tz: 0, fx: 0, fz: 0, fy: 0, tfx: 0, tfz: 0, tfy: 0 };
    let sel = null, W = 1, H = 1, frame = { x: .5, y: .5, dist: 30, pitch: .72 }, last = 0, raf = 0, visible = true, born = 0, instant = still;
    const spring = (v, vel, to, k, c, dt) => { vel += (k * (to - v) - c * vel) * dt; return [v + vel * dt, vel]; };

    function place() {
      const f = frame, d = f.dist * (1 - .27 * st.zoom), y = Math.sin(f.pitch) * d, r = Math.cos(f.pitch) * d;
      world.rotation.y = st.yaw;
      const v = new T.Vector3(st.fx, st.fy, st.fz).applyAxisAngle(new T.Vector3(0, 1, 0), st.yaw).multiplyScalar(st.zoom * .85);
      cam.position.set(v.x, y + v.y, r + v.z); cam.lookAt(v.x, v.y + .4, v.z);
      cam.setViewOffset(W, H, (.5 - f.x - (f.slide || 0) * Math.max(0, st.yaw + .5) * (1 - st.zoom)) * W, (.5 - (f.y + ((f.near || f.y) - f.y) * st.zoom)) * H, W, H);
    }
    function apply() {
      let moving = false;
      for (const k in rooms) {
        const r = rooms[k];
        r.lid.position.y = r.h + r.lift * 2.1;
        const o = Math.max(0, 1 - r.lift * 1.25); r.lid.material[0].opacity = r.lid.material[1].opacity = o; r.lid.visible = o > .01; r.lid.castShadow = o > .35;
        r.g.position.y = r.y0 + r.rise; r.base.visible = r.rise > .01; r.floorMat.emissiveIntensity = r.glow * .42; r.num.visible = r.lift > .5; r.num.material.opacity = Math.min(1, r.lift * 2 - 1);
        if (Math.abs(r.tl - r.lift) + Math.abs(r.vl) > .002 || Math.abs(r.tr - r.rise) + Math.abs(r.vr) > .002 || Math.abs(r.tg - r.glow) > .004) moving = true;
      }
      if (sel) { const r = rooms[sel]; lamp.position.set(r.cx, r.g.position.y + 1.3, r.cz); lamp.intensity = 1.1 * r.glow; } else lamp.intensity = 0;
      return moving;
    }
    function draw(now) {
      raf = 0; if (!visible) return;
      const dt0 = Math.min(.05, (now - last) / 1000 || .016); last = now; if (!born) born = now;
      let rm = true;
      if (instant) { for (const k in rooms) { const r = rooms[k]; r.lift = r.tl; r.rise = r.tr; r.glow = r.tg; r.vl = r.vr = 0; } st.zoom = st.tz; st.fx = st.tfx; st.fz = st.tfz; st.fy = st.tfy; st.yaw = st.ty; st.vy = st.vz = 0; instant = still; }
      else for (let s = 0; s < 3; s++) {
        const dt = dt0 / 3;
        for (const k in rooms) {
          const r = rooms[k];
          if (now - born > 350 + r.delay * 45) [r.lift, r.vl] = spring(r.lift, r.vl, r.tl, 60, r.tl ? 15 : 13.5, dt);
          if (r.lift < 0) { r.lift = 0; r.vl *= -.18; }
          [r.rise, r.vr] = spring(r.rise, r.vr, r.tr, 120, 16, dt); r.glow += (r.tg - r.glow) * Math.min(1, dt * 9);
        }
        if (!drag) [st.yaw, st.vy] = spring(st.yaw, st.vy, st.ty, 70, 15, dt);
        [st.zoom, st.vz] = spring(st.zoom, st.vz, st.tz, 46, 13.5, dt);
        const e = Math.min(1, dt * 7); st.fx += (st.tfx - st.fx) * e; st.fz += (st.tfz - st.fz) * e; st.fy += (st.tfy - st.fy) * e;
      }
      rm = apply(); place(); ren.shadowMap.needsUpdate = true; // only drawn while something moves
      ren.render(scene, cam);
      const cm = Math.abs(st.ty - st.yaw) + Math.abs(st.vy) + Math.abs(st.tz - st.zoom) + Math.abs(st.vz) + Math.abs(st.tfx - st.fx) + Math.abs(st.tfz - st.fz) > .003;
      if (rm || cm || drag || (!still && now - born < 2400)) kick();
    }
    function kick() { if (!raf && visible) raf = requestAnimationFrame(draw); }

    // ---- turning it
    const LIM = 1; let drag = null;
    const soft = a => { const o = Math.abs(a) - LIM; return o > 0 ? Math.sign(a) * (LIM + o / (1 + o * 2.4)) : a; };
    const ray = new T.Raycaster(), m2 = new T.Vector2();
    function pick(e) { const b = canvas.getBoundingClientRect(); m2.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); ray.setFromCamera(m2, cam); const h = ray.intersectObjects(hit.filter(o => o.visible), false)[0]; return h ? h.object.userData.n : null; }
    canvas.addEventListener('pointerdown', e => { if (drag || e.button) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, a: st.yaw, moved: false, lx: e.clientX, lt: e.timeStamp, v: 0 }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => {
      if (!drag) { if (e.pointerType === 'mouse') { const n = pick(e); canvas.style.cursor = n ? 'pointer' : 'grab'; opt.onHover && opt.onHover(n, e); } return; }
      if (e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x; if (!drag.moved && Math.hypot(dx, e.clientY - drag.y) > 6) { drag.moved = true; canvas.style.cursor = 'grabbing'; opt.onHover && opt.onHover(null); opt.onTurn && opt.onTurn(); }
      if (drag.moved) { const t = e.timeStamp - drag.lt; if (t > 0) drag.v = drag.v * .5 + (e.clientX - drag.lx) / t * .5; drag.lx = e.clientX; drag.lt = e.timeStamp; st.yaw = st.ty = soft(drag.a + dx * .0058); st.vy = 0; kick(); }
    });
    const end = (e, cancel) => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; canvas.style.cursor = 'grab';
      if (d.moved) { st.vy = still ? 0 : d.v * 5.8 * .5; st.ty = Math.max(-LIM, Math.min(LIM, st.yaw + (still ? 0 : d.v * .55))); kick(); }
      else if (!cancel) opt.onPick(pick(e)); };
    canvas.addEventListener('pointerup', e => end(e)); canvas.addEventListener('pointercancel', e => end(e, true));
    canvas.addEventListener('pointerleave', () => opt.onHover && opt.onHover(null));

    const api = {
      frame(f) { frame = f; const b = canvas.getBoundingClientRect(); W = b.width; H = b.height; ren.setPixelRatio(Math.min(devicePixelRatio, W < 700 ? 2 : 1.75)); ren.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); kick(); },
      show(open, n, now) { // open: Set of room numbers without a roof; n: the chosen room or null
        for (const k in rooms) { const r = rooms[k], me = +k === n; r.tl = open.has(+k) ? 1 : 0; r.tr = me ? .8 : 0; r.tg = me ? 1 : 0; }
        if (n) { const r = rooms[n]; st.tfx = r.cx; st.tfz = r.cz; st.tfy = r.y0; if (!st.zoom) { st.fx = r.cx; st.fz = r.cz; st.fy = r.y0; } }
        sel = n || null; st.tz = n ? 1 : 0; if (now) { instant = true; born = -1e5; } kick();
      },
      light(set) { for (const k in rooms) rooms[k].tg = +k === sel ? 1 : set && set.has(+k) ? .5 : 0; kick(); },
      turn(d, now) { st.ty = Math.max(-LIM, Math.min(LIM, st.ty + d)); if (now) instant = true; kick(); },
      visible(v) { visible = v; if (v) { last = 0; kick(); } }
    };
    return api;
  };
})();
