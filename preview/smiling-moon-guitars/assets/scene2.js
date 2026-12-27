// "Tune the moon". Pictures of the headstock are pre-rendered; strings, moon and sound are made here.
(() => {
  const hero = document.getElementById('hero'), cv = document.getElementById('scene'); if (!hero || !cv) return;
  const x = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, NAMES = ['E', 'A', 'D', 'G', 'B', 'E'], HZ = [82.41, 110, 146.83, 196, 246.94, 329.63];
  const WHO = ['low E', 'A', 'D', 'G', 'B', 'high E'], START = [.20, .10, .16, .12, .15, .08];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = p => p * p * (3 - 2 * p), lerp = (a, b, t) => a + (b - a) * t;
  let G, mode = '', im = {}, W = 0, H = 0, k = 1, ox = 0, oy = 0, dpr = 1, glow = 0, tw = 0, seen = true, last = 0, raf = 0, eco = 0, slow = 0, vw = 0, vh = 0; const room = hero.querySelector('.room'), ctl = hero.querySelector('.ctl');
  const S = NAMES.map((n, i) => ({ t: START[i], goal: null, turn: START[i] * 1.2 + i * .17, amp: 0, ph: 0, lit: 0, held: 0, spd: 0 }));
  const inTune = s => s.t >= 1, count = () => S.filter(inTune).length;
  const pic = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode() : Promise.resolve()).then(() => ok(i), () => ok(i)); i.onerror = no; i.src = 'assets/' + src; });
  const at = p => [p[0] * k + ox, p[1] * k + oy];

  // ---- the six tuners: real sliders, so keyboard, touch and screen readers all work
  const tun = [...hero.querySelectorAll('.tuner')], say = document.getElementById('say');
  const label = i => { const s = S[i], p = Math.round(s.t * 100); tun[i].setAttribute('aria-valuenow', p); tun[i].setAttribute('aria-valuetext', inTune(s) ? 'in tune' : p < 45 ? 'slack' : p < 80 ? 'too low' : 'nearly there'); tun[i].classList.toggle('ok', inTune(s)); };
  function set(i, t, pluckIt) {
    const s = S[i], was = inTune(s); t = clamp(t); if (t > .975) t = 1; s.turn += (t - s.t) * 1.2; s.amp = Math.max(s.amp, Math.min(1, Math.abs(t - s.t) * 9) * (1 - .55 * t)); s.t = t; label(i); bend(i);
    if (!was && t === 1) { pluck(i, .8); const n = count(); say.textContent = n === 6 ? 'All six strings are in tune. The moon is full.' : 'The ' + WHO[i] + ' string is in tune. ' + n + ' of 6.'; hero.dataset.tuned = n; if (n === 6) finish(); else hero.classList.remove('full'); }
    if (was && t < 1) { hero.dataset.tuned = count(); hero.classList.remove('full'); document.documentElement.classList.remove('moonlit'); auto.textContent = 'Tune it for me'; }
    wake();
  }
  const ramp = (i, to, ms, then) => { const s = S[i]; if (calm) { set(i, to); then && then(); return; } s.goal = { from: s.t, to, t0: 0, ms, then }; wake(); };
  function finish() { document.documentElement.classList.add('moonlit'); hero.classList.add('full'); auto.textContent = 'Start again'; if (!calm) setTimeout(() => count() === 6 && strum(), 650); }
  tun.forEach((b, i) => {
    let id = null, sx, sy, st, moved, tm;
    b.addEventListener('pointerdown', e => { id = e.pointerId; sx = e.clientX; sy = e.clientY; st = S[i].t; moved = false; stop(i); tm = setTimeout(() => { if (id !== null && !moved) { S[i].held = 1; wake(); } }, 260); });
    b.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const d = mode === 'd' ? Math.max(Math.abs(e.clientX - sx), Math.abs(e.clientY - sy)) * Math.sign(Math.abs(e.clientX - sx) > Math.abs(e.clientY - sy) ? e.clientX - sx : sy - e.clientY) : (e.clientX - sx) * (i < 3 ? -1 : 1); if (!moved && Math.abs(d) < 6) return; if (!moved) { moved = true; S[i].held = 0; clearTimeout(tm); try { b.setPointerCapture(id); } catch (_) {} } set(i, st + d / 130); });
    const up = e => { if (e.pointerId !== id) return; id = null; clearTimeout(tm); const h = S[i].held; S[i].held = 0; if (e.type === 'pointerup' && !moved && !h) ramp(i, Math.min(1, S[i].t + .28), 420); };
    ['pointerup', 'pointercancel'].forEach(n => b.addEventListener(n, up)); b.addEventListener('contextmenu', e => e.preventDefault());
    b.addEventListener('keydown', e => { const m = { ArrowUp: .08, ArrowRight: .08, PageUp: .25, ArrowDown: -.08, ArrowLeft: -.08, PageDown: -.25 }[e.key]; if (m) { e.preventDefault(); stop(i); set(i, S[i].t + m); } else if (e.key === 'End' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stop(i); ramp(i, 1, 700); } else if (e.key === 'Home') { e.preventDefault(); stop(i); set(i, 0); } });
  });
  let run = 0; const stop = i => { S[i].goal = null; run++; };
  const auto = document.getElementById('auto');
  auto.addEventListener('click', () => { const r = ++run; S.forEach(s => s.goal = null); if (count() === 6) { S.forEach((s, i) => ramp(i, START[i], 700)); return; } const next = () => { if (r !== run) return; const i = S.findIndex(s => !inTune(s)); if (i >= 0) ramp(i, 1, 520 + 620 * (1 - S[i].t), next); }; next(); });
  document.getElementById('strum').addEventListener('click', () => strum());

  // ---- sound: six plucked strings worked out from their real pitches (Karplus-Strong). Silent until asked.
  let ac = null, on = false, out, buf = [], voice = []; const snd = document.getElementById('sound');
  function make(hz) { const n = ac.sampleRate, N = Math.round(n / hz), L = Math.round(n * 3.2), b = ac.createBuffer(1, L, n), d = b.getChannelData(0), r = new Float32Array(N); let p = 0, seed = N * 7919; for (let i = 0; i < N; i++) { seed = (seed * 16807) % 2147483647; p += ((seed / 1073741823 - 1) - p) * .42; r[i] = p; } const pick = Math.round(N * .18), q = r.slice(); for (let i = 0; i < N; i++) r[i] = q[i] - q[(i + N - pick) % N] * .8; const damp = Math.pow(.001, 1 / (hz * (hz < 150 ? 5.2 : 3.6))); let j = 0; for (let i = 0; i < L; i++) { const a = r[j], c = r[(j + 1) % N]; d[i] = a * Math.min(1, (L - i) / 6000); r[j] = (a * .56 + c * .44) * damp; j = (j + 1) % N; } let m = 0; for (let i = 0; i < L; i++) m = Math.max(m, Math.abs(d[i])); for (let i = 0; i < L; i++) d[i] *= .8 / m; return b; }
  const rate = i => Math.pow(2, -(1 - S[i].t) * 7 / 12);
  function bend(i) { const v = voice[i]; if (v && ac) v.src.playbackRate.setTargetAtTime(rate(i) * v.fix, ac.currentTime, .03); }
  function ring(i, g) { if (!on || !ac) return; const o = voice[i]; if (o) { o.g.gain.setTargetAtTime(0, ac.currentTime, .015); o.src.stop(ac.currentTime + .12); } const s = ac.createBufferSource(), a = ac.createGain(), N = Math.round(ac.sampleRate / HZ[i]) , fix = HZ[i] * (N - .44) / ac.sampleRate; s.buffer = buf[i]; s.playbackRate.value = rate(i) * fix; a.gain.value = .32 * g; s.connect(a).connect(out); s.start(); voice[i] = { src: s, g: a, fix }; s.onended = () => { if (voice[i] && voice[i].src === s) voice[i] = null; }; }
  snd.addEventListener('click', () => { if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); out = ac.createDynamicsCompressor(); const f = ac.createBiquadFilter(); f.type = 'peaking'; f.frequency.value = 190; f.gain.value = 4; out.connect(f).connect(ac.destination); buf = HZ.map(make); } on = !on; ac.resume(); snd.setAttribute('aria-pressed', on); snd.lastChild.textContent = on ? 'Sound on' : 'Sound off'; if (on) strum(); else voice.forEach(v => v && v.src.stop()); });
  // the wall of strings further down uses the same six voices, each instrument at its own standard tuning
  const wall = {}; function play(m, g = .2) { if (!on || !ac) return; const hz = 440 * Math.pow(2, (m - 69) / 12), s = ac.createBufferSource(), a = ac.createGain(), t = ac.currentTime; s.buffer = wall[m] = wall[m] || make(hz); s.playbackRate.value = hz * (Math.round(ac.sampleRate / hz) - .44) / ac.sampleRate; a.gain.setValueAtTime(g, t); a.gain.setTargetAtTime(0, t + .7, .4); s.connect(a).connect(out); s.start(); s.stop(t + 2.8); }
  function pluck(i, g = 1) { const s = S[i]; s.amp = Math.max(s.amp, calm ? 0 : g * lerp(1.25, .62, s.t)); ring(i, g); wake(); }
  function strum() { S.forEach((s, i) => setTimeout(() => pluck(i, .9), i * 62)); }

  // ---- strumming: crossing a string plucks it; a tap plucks the nearest one
  let lp = null; const local = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const side = (i, p) => { const s = G.strings[i], a = at(s.nut), b = at(s.end); return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); };
  const beyond = p => { const n = at(G.strings[0].nut), m = at(G.strings[5].nut); return mode === 'd' ? p[0] < Math.max(n[0], m[0]) : p[1] > n[1]; };
  hero.addEventListener('pointermove', e => { if (!G || e.target.closest('.tuner,button,a')) { lp = null; return; } const p = local(e); if (lp && beyond(p)) { const v = Math.min(1, .45 + Math.hypot(p[0] - lp[0], p[1] - lp[1]) / 60); for (let i = 0; i < 6; i++) if (Math.sign(side(i, p)) !== Math.sign(side(i, lp))) pluck(i, v); } lp = p; });
  hero.addEventListener('pointerleave', () => lp = null); hero.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') lp = null; });
  hero.addEventListener('click', e => { if (!G || e.target.closest('.tuner,button,a')) return; const p = local(e); if (!beyond(p)) return; let b = -1, d = 26; for (let i = 0; i < 6; i++) { const s = G.strings[i], a = at(s.nut), c = at(s.end), q = Math.abs(side(i, p)) / Math.hypot(c[0] - a[0], c[1] - a[1]); if (q < d) { d = q; b = i; } } if (b >= 0) pluck(b); });

  // ---- drawing
  // two finished layers, night and moonlit; a tuner is redrawn into both only when it turns
  const LA = document.createElement('canvas'), LB = document.createElement('canvas'), drawn = [];
  function base() { [[LA, im.a], [LB, im.b]].forEach(([c, p]) => { c.width = cv.width; c.height = cv.height; const q = c.getContext('2d'); q.setTransform(dpr, 0, 0, dpr, 0, 0); q.drawImage(p, ox, oy, G.w * k, G.h * k); if (oy > 0) { q.save(); q.beginPath(); q.rect(0, 0, W, oy + 1); q.clip(); q.translate(0, 2 * oy); q.scale(1, -1); q.drawImage(p, ox, oy, G.w * k, G.h * k); q.restore(); } }); drawn.length = 0; }
  function tuner(i) { const c = G.crops[i], f = ((Math.round(S[i].turn * 12) % 12) + 12) % 12; if (drawn[i] === f) return; drawn[i] = f; [[LA, im.ta, im.a], [LB, im.tb, im.b]].forEach(([l, sheet, b]) => { const q = l.getContext('2d'), z = [c[0] * k + ox, c[1] * k + oy, G.cw * k, G.ch * k], u = b.width / G.w; q.drawImage(b, c[0] * u, c[1] * u, G.cw * u, G.ch * u, ...z); q.drawImage(sheet, f * G.cw, i * G.ch, G.cw, G.ch, ...z); }); }
  function moonFace(a) {
    const m = G.moon, c = m.c, ux = [m.x[0] - c[0], m.x[1] - c[1]], uy = [m.y[0] - c[0], m.y[1] - c[1]]; x.save(); x.translate(c[0] * k + ox, c[1] * k + oy);
    // disc space: +v is "up" for the reader on both layouts
    if (mode === 'd') { const q = .26, cs = Math.cos(q), sn = Math.sin(q); x.transform(ux[0] * k, ux[1] * k, -uy[0] * k, -uy[1] * k, 0, 0); x.rotate(-q); } else x.transform(-uy[0] * k, -uy[1] * k, -ux[0] * k, -ux[1] * k, 0, 0);
    x.beginPath(); x.arc(0, 0, .985, 0, 7); x.clip();
    x.fillStyle = 'rgba(10,17,42,.93)'; x.fillRect(-1, -1, 2, 2); let g = x.createRadialGradient(-.3, -.35, .1, 0, 0, 1.05); g.addColorStop(0, 'rgba(92,120,185,.34)'); g.addColorStop(1, 'rgba(20,30,70,.1)'); x.fillStyle = g; x.fillRect(-1, -1, 2, 2);
    // lit part: a real terminator, from a thin crescent to full
    const f = clamp(a), e = Math.cos(Math.PI * f); if (f > .002) { x.save(); x.beginPath(); x.arc(0, 0, 1, -Math.PI / 2, Math.PI / 2, false); for (let q = 0; q <= 24; q++) { const an = Math.PI / 2 - q / 24 * Math.PI; x.lineTo(Math.cos(an) * e, Math.sin(an)); } x.closePath(); x.clip(); g = x.createRadialGradient(-.15, -.2, .1, 0, 0, 1.05); g.addColorStop(0, '#fffbe9'); g.addColorStop(.7, '#fdeebd'); g.addColorStop(1, '#e9c878'); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.fillStyle = 'rgba(190,150,84,.20)'; for (const [q, w, r] of [[-.55, -.42, .2], [.5, -.62, .13], [.66, .1, .16], [-.72, .28, .12], [.2, .78, .13], [-.25, -.78, .09]]) { x.beginPath(); x.arc(q, w, r, 0, 7); x.fill(); } x.restore(); }
    // the face: asleep, then smiling
    const j = ease(clamp((a - .72) / .28)), ink = mix([120, 146, 205], [112, 66, 18], clamp(a * 1.6 - .5)); x.strokeStyle = ink; x.lineCap = 'round'; x.lineWidth = .075;
    for (const q of [-.36, .36]) { x.beginPath(); x.moveTo(q - .17, -.13 + .05 * j); x.quadraticCurveTo(q, lerp(.03, -.31, j), q + .17, -.13 + .05 * j); x.stroke(); }
    x.beginPath(); x.moveTo(.0, -.06); x.quadraticCurveTo(-.1, .16, .03, .18); x.lineWidth = .055; x.stroke(); x.lineWidth = .08; x.beginPath(); x.moveTo(-lerp(.2, .46, j), lerp(.45, .34, j)); x.quadraticCurveTo(0, lerp(.45, .82, j), lerp(.2, .46, j), lerp(.45, .34, j)); x.stroke();
    if (j > .02) { x.fillStyle = `rgba(226,128,70,${.34 * j})`; for (const q of [-.6, .6]) { x.beginPath(); x.arc(q, .22, .15, 0, 7); x.fill(); } } x.restore();
  }
  const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`;
  // one string: post, over the nut, then away down the neck. Slack ones bow and snake; tight ones are straight.
  function shape(i, off, z) {
    const g = G.strings[i], s = S[i], a = at(z ? g.fb : g.nut), b = at(z ? g.fbEnd : g.end), L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, sl = Math.pow(1 - s.t, 1.25), u = (mode === 'd' ? 62 : 46) * k, dir = mode === 'd' ? -1 : 1, P = [];
    const far = Math.min(1, (mode === 'd' ? a[0] + 60 : H - a[1] + 60) / Math.max(1, mode === 'd' ? a[0] - b[0] : b[1] - a[1]));
    for (let q = 0; q <= 26; q++) { const v = q / 26 * far, h = Math.sin(Math.PI * Math.min(1, v * 1.05)) , w = sl * u * dir * (h * 1.1 +   .28 * Math.sin(v * 19 + i * .5) * Math.min(1, v * 14)) + off * 24 * k * Math.min(1, h * 1.9), pr = 1; P.push([a[0] + (b[0] - a[0]) * v + nx * w * pr, a[1] + (b[1] - a[1]) * v + ny * w * pr]); }
    return P;
  }
  const path = P => { x.beginPath(); x.moveTo(P[0][0], P[0][1]); for (let q = 1; q < P.length - 1; q++) x.quadraticCurveTo(P[q][0], P[q][1], (P[q][0] + P[q + 1][0]) / 2, (P[q][1] + P[q + 1][1]) / 2); x.lineTo(P[P.length - 1][0], P[P.length - 1][1]); };
  function string(i, a) {
    const g = G.strings[i], s = S[i], w = Math.max(1, g.g * k * (mode === 'd' ? 1 : .9)), sl = 1 - s.t, off = s.amp * Math.sin(s.ph) * .5, po = at(g.post), nu = at(g.nut), pS = at(g.postS), nS = at(g.nutS), wound = i < 4, col = i < 3 ? [206, 160, 96] : i === 3 ? [214, 178, 122] : [222, 226, 232], sh = mode === 'd' ? [1.5 * k, 3 * k] : [3 * k, 1 * k];
    const bowed = (p, q, w) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(p[0] + q[0]) / 2 - (q[1] - p[1]) / L * w, (p[1] + q[1]) / 2 + (q[0] - p[0]) / L * w]; }, hb = (Math.pow(sl, 1.25) * 15 * (mode === 'd' ? -1 : 1) + off * 1.5) * k;
    x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = 'rgba(30,14,6,.36)'; x.lineWidth = w * 1.2; x.beginPath(); let c = bowed(pS, nS, hb); x.moveTo(...pS); x.quadraticCurveTo(c[0], c[1], nS[0], nS[1]); x.stroke();
    const Q = shape(i, off, 1); x.save(); x.translate(...sh); x.strokeStyle = 'rgba(4,2,6,.5)'; path(Q); x.stroke(); x.restore();
    const head = () => { const c = bowed(po, nu, hb); x.beginPath(); x.moveTo(...po); x.quadraticCurveTo(c[0], c[1], nu[0], nu[1]); x.stroke(); };
    // fast shaking blurs into a band, as a real string does
    const blur = s.amp > .03 ? 6 : 1, fast = clamp(s.t * 2.4 - .5); for (let q = blur - 1; q >= 0; q--) { const o = blur === 1 ? off : q ? s.amp * .5 * [0, -1, 1, -.55, .55, 0][q] * lerp(.0, 1, fast) + off * (1 - fast) * (1 - q * .12) : off * (1 - fast), al = blur === 1 ? 1 : q ? .22 : .9, P = shape(i, o, 0); x.globalAlpha = al; x.strokeStyle = mix(col.map(v => v * .42), col.map(v => v * .55), a); x.lineWidth = w; path(P); x.stroke(); x.strokeStyle = mix(col.map(v => v * .92), col.map(v => Math.min(255, v * 1.14)), a); x.lineWidth = w * .52; path(P); x.stroke(); }
    x.globalAlpha = 1; x.strokeStyle = mix(col.map(v => v * .45), col.map(v => v * .6), a); x.lineWidth = w; head(); x.strokeStyle = mix(col, col.map(v => Math.min(255, v * 1.14)), a); x.lineWidth = w * .52; head();
  }
  function draw() {
    for (let i = 0; i < 6; i++) tuner(i); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.drawImage(LA, 0, 0); if (glow > .004) { x.globalAlpha = glow; x.drawImage(LB, 0, 0); x.globalAlpha = 1; } x.setTransform(dpr, 0, 0, dpr, 0, 0);
    moonFace(tw); for (let i = 0; i < 6; i++) string(i, glow);
    const c = at(G.moon.c), R = Math.hypot(G.moon.x[0] - G.moon.c[0], G.moon.x[1] - G.moon.c[1]) * k; if (tw > .01) { x.globalCompositeOperation = 'lighter'; const r = R * lerp(1.7, 5.2, glow), g = x.createRadialGradient(...c, R * .7, ...c, r), v = .10 * tw + .30 * glow; g.addColorStop(0, `rgba(255,226,150,${v})`); g.addColorStop(.35, `rgba(255,214,140,${v * .36})`); g.addColorStop(1, 'rgba(255,210,140,0)'); x.fillStyle = g; x.fillRect(c[0] - r, c[1] - r, r * 2, r * 2); x.globalCompositeOperation = 'source-over'; }
  }
  function step(now) {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016), gap = now - last; last = now; let busy = false;
    if (gap > 40 && gap < 400) { if (++slow > 10 && eco < 2) { eco++; slow = 0; fit(); } } else slow = Math.max(0, slow - .3);
    S.forEach((s, i) => {
      if (s.goal) { const g = s.goal; g.t0 = g.t0 || now; const p = clamp((now - g.t0) / g.ms); set(i, lerp(g.from, g.to, ease(p))); if (p >= 1 && s.goal === g) { s.goal = null; g.then && g.then(); } busy = true; }
      if (s.held) { set(i, s.t + dt * .5); if (inTune(s)) s.held = 0; busy = true; }
      if (s.amp > .008) { s.ph += dt * 2 * Math.PI * .9; s.amp *= Math.exp(-dt * lerp(2.6, 1.5, s.t)); busy = true; } else s.amp = 0;
    });
    const n = count(), wantM = n / 6, wantG = n === 6 ? 1 : n * .05; if (calm) { tw = wantM; glow = wantG; } else { if (Math.abs(wantM - tw) > .002) { tw += clamp(wantM - tw, -dt * .5, dt * .32); busy = true; } else tw = wantM; if (Math.abs(wantG - glow) > .002) { glow += clamp(wantG - glow, -dt * .6, dt * .36); busy = true; } else glow = wantG; }
    hero.style.setProperty('--glow', glow.toFixed(3)); draw(); if (busy) wake();
  }
  function wake() { if (!raf && seen && im.a) { if (performance.now() - last > 200) last = performance.now() - 16; raf = requestAnimationFrame(step); } }
  async function fit() {
    const r = hero.getBoundingClientRect(), m = r.width < 760 || r.width < r.height * .95 ? 'm' : 'd'; W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, [2, 1.25, 1][eco]); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    if (m !== mode) { mode = m; hero.dataset.mode = m; const g = window.SMG[m], L = {}; const [a, b, ta, tb] = await Promise.all(['a', 'b', 'ta', 'tb'].map(n => pic(m + '-' + n + '.webp'))); if (mode !== m) return; im = { a, b, ta, tb }; G = g; return fit(); }
    if (!G) return; if (mode === 'd') { ctl.style.top = ''; k = Math.max(H / G.h, W / G.w); ox = W - G.w * k; oy = 0; } else { const c = hero.querySelector('.copy'), top = c.offsetTop + c.offsetHeight; if (vw !== W) { vw = W; vh = innerHeight; } const foot = 56, room0 = vh - (r.top + scrollY) - top - foot, free = room0 - 30; k = Math.max(W / 900, Math.min(W / 665, .85, Math.max(W / 780, free / 611))); ox = W / 2 - 450 * k; oy = top + 10 - 262 * k; const end = Math.min(10 + 960 * k, Math.max(10 + 604 * k + 20, room0)); room.style.height = end + foot + 'px'; ctl.style.top = top + end + 'px'; ctl.style.setProperty('--ty', 14 - end + 'px'); H = hero.offsetHeight; cv.height = Math.round(H * dpr); }
    base(); tun.forEach((b, i) => { const c = at(G.tuners[i].c), z = Math.max(46, Math.min(84, 96 * k)); b.style.cssText = `left:${c[0]}px;top:${c[1]}px;width:${z}px;height:${mode === 'd' ? z * 1.12 : Math.max(46, 122 * k)}px`; }); draw();
  }
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fit, 80); });
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }).observe(hero);
  // heading and header can change height when their font arrives: lay the scene out again whenever they do
  const parts = [hero.querySelector('.copy'), ...document.querySelectorAll('.concept,.top')], tall = () => parts.map(e => e.offsetHeight).join(); let ch = tall(); const ro = new ResizeObserver(() => { if (tall() !== ch) { ch = tall(); fit(); } }); parts.forEach(e => ro.observe(e));
  S.forEach((s, i) => label(i)); hero.dataset.tuned = 0;
  fit().then(() => { hero.classList.add('ready'); if (!calm) { const r = run; setTimeout(() => { if (r === run && !inTune(S[0])) ramp(0, 1, 2300); }, 1100); } });
  window.__moon = { play, make: h => { const o = ac; ac = { sampleRate: 48000, createBuffer: (a, L) => { const d = new Float32Array(L); return { getChannelData: () => d }; } }; const b = make(h).getChannelData(); ac = o; return b; }, S, set, pluck, strum, state: () => ({ mode, glow, tw, n: count(), k, ox, oy, eco, sound: on, t: S.map(s => +s.t.toFixed(2)) }) };
})();
