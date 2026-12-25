(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', e => { if (e.target.closest('a.inert')) e.preventDefault(); });
  const burger = $('.burger'), nav = $('#nav'), menu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // which day is it on Princess Street
  const day = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'America/New_York' }).format(new Date());
  $$('.hrs [data-days]').forEach(d => d.classList.toggle('on', d.dataset.days.split(' ').includes(day)));
  const rail = $('.rail'), today = $(`.tk[data-d="${day}"]`);
  if (today) { today.classList.add('today'); const go = () => { if (innerWidth <= 700) rail.scrollLeft = today.offsetLeft - rail.offsetLeft - 20; }; go(); addEventListener('load', go); }

  // the burner: tattoo flames, one shader
  const hero = $('.hero'), cv = $('canvas', hero), knob = $('#knob'), out = $('#lv'), stove = $('.stove'), NAMES = ['Off', 'Low', 'Medium', 'High', 'Hell'], ticks = $$('.dial>span');
  // frames are drawn off screen and copied to the page: without graphics acceleration Chrome loses parts of a WebGL canvas on scroll
  const flat = cv => {
    const off = document.createElement('canvas'), gl = off.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null;
    const out = cv.getContext('2d'); if (!out) return null;
    gl.fit = () => { if (off.width !== cv.width || off.height !== cv.height) { off.width = cv.width; off.height = cv.height; } gl.viewport(0, 0, cv.width, cv.height); };
    gl.copy = () => { if (cv.width && cv.height) { out.globalCompositeOperation = 'copy'; out.drawImage(off, 0, 0); } };
    return gl;
  };
  const gl = flat(cv);
  let level = 1, turn = 1, heat = 0, id = 0, last = 0, clock = 3, seen = true, px = -1, blow = 0, pr;
  const uni = {};
  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
    pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 r;uniform float t,h,d,m,b,cell,side;
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(fract(sin(i*127.1)*43758.5),fract(sin((i+1.)*127.1)*43758.5),f);}
float smin(float a,float b,float k){float q=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,q)-k*q*(1.-q);}
float amp(float x){float s=mix(1.,smoothstep(.1,.78,x/r.x),side);return h*mix(.2,1.,s)*r.y/d;}
// signed distance to a row of flame tongues, in css px
float fire(vec2 q,float w,float seed,float tall){float o=1e3;float c=floor(q.x/w);
 for(int k=-2;k<=2;k++){float i=c+float(k),a=n1(i*3.7+seed),e=n1(i*9.1+seed+40.);float bx=(i+.5+(a-.5)*.5)*w;
  float H=amp(bx)*tall*(.5+.62*e)*(.72+.5*n1(t*1.25+a*31.+seed))+b*60.*exp(-pow((bx-m)/120.,2.))*step(0.,m);
  float v=q.y/max(H,1.);float S=(sin(q.y/(H*.16+26.)-t*3.1+a*6.3+i)*.2+sin(q.y/(H*.1+15.)-t*4.6+e*6.)*.07)*w*smoothstep(0.,.65,v)*(.55+.6*v);
  float W=w*(.47+.14*a)*pow(max(0.,1.-v),.72)*(1.+.2*sin(v*7.-t*2.6+e*6.));
  float D=v<1.?abs(q.x-bx-S)-W:length(vec2(q.x-bx-S,q.y-H));o=smin(o,D*.86,7.);}
 return smin(o,q.y-amp(q.x)*.09-4.,10.);}
void main(){vec2 q=gl_FragCoord.xy/d;if(h<.02){gl_FragColor=vec4(0.);return;}
 float B=fire(q+vec2(cell*.5,0.),cell*1.18,3.,1.),F=fire(q,cell,11.,.74),I=fire(q-vec2(cell*.2,0.),cell*.8,23.,.4);
 float g=1./d,l=2.6;float y=q.y/max(amp(q.x),30.);
 vec3 K=vec3(.09,.05,.063),P=vec3(1.,.13,.43),O=vec3(1.,.40,.17),Y=vec3(1.,.68,.05),Z=vec3(1.,.87,.33);
 vec3 cb=mix(O,P,smoothstep(.2,.62,y)),cf=mix(Y,mix(O,P,smoothstep(.5,.85,y)),smoothstep(.16,.56,y));
 vec4 c=vec4(0.);
 #define L(D,C) {float s=1.-smoothstep(-g,g,D);vec3 u=mix(C,K,smoothstep(-l-g,-l+g,D));c=vec4(mix(c.rgb,u,s),max(c.a,s));}
 L(B,cb) L(F,cf) {float s=1.-smoothstep(-g,g,I);c=vec4(mix(c.rgb,Z,s),max(c.a,s));}
 gl_FragColor=vec4(c.rgb*c.a,c.a);}`));
    gl.linkProgram(pr); gl.useProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(pr));
    const bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    for (const k of ['r', 't', 'h', 'd', 'm', 'b', 'cell', 'side']) uni[k] = gl.getUniformLocation(pr, k);
  }
  const TALL = [0, .2, .4, .66, 1.02];
  const size = () => { if (!gl) return; const r = hero.getBoundingClientRect(), d = Math.min(1.75, devicePixelRatio || 1), H = r.height - stove.offsetHeight + 4; cv.style.height = H + 'px'; cv.width = Math.round(r.width * d); cv.height = Math.round(H * d); gl.fit(); gl.uniform2f(uni.r, cv.width, cv.height); gl.uniform1f(uni.d, d); gl.uniform1f(uni.cell, innerWidth <= 700 ? 58 : 92); gl.uniform1f(uni.side, innerWidth <= 700 ? .0 : 1); };
  const draw = ms => {
    const dt = Math.min(.04, (ms - last) / 1000 || .016); last = ms;
    const i = Math.min(3, Math.floor(turn)), goal = TALL[i] + (TALL[i + 1] - TALL[i]) * (turn - i);
    heat = calm ? goal : heat + (goal - heat) * (1 - Math.exp(-dt * 4.2)); clock += dt * (.75 + heat * .6); blow *= Math.exp(-dt * 2.4);
    if (gl) { gl.uniform1f(uni.h, heat * (innerWidth <= 700 ? .62 : .86)); gl.uniform1f(uni.t, clock); gl.uniform1f(uni.m, px); gl.uniform1f(uni.b, blow); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.copy(); }
    id = seen && gl && !calm ? requestAnimationFrame(draw) : 0;
  };
  const kick = () => { if (!gl) return; if (calm) draw(performance.now()); else if (!id) { last = performance.now(); id = requestAnimationFrame(draw); } };
  const show = v => { turn = v; const n = Math.round(v); $('i', knob).style.setProperty('--r', -120 + v * 60 + 'deg'); if (n !== level) { level = n; } knob.setAttribute('aria-valuenow', n); knob.setAttribute('aria-valuetext', NAMES[n]); out.textContent = NAMES[n]; ticks.forEach((t, j) => t.classList.toggle('on', j <= n && n > 0)); hero.classList.toggle('hell', v > 3.5); kick(); };
  let g = null; const ang = e => { const r = knob.getBoundingClientRect(); return Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180 / Math.PI; };
  knob.addEventListener('pointerdown', e => { knob.setPointerCapture(e.pointerId); g = { a: ang(e), v: turn, m: 0 }; });
  knob.addEventListener('pointermove', e => { if (!g) return; let a = ang(e), s = a - g.a; if (s > 180) s -= 360; if (s < -180) s += 360; g.a = a; g.v += s / 60; g.m += Math.abs(s); show(Math.max(0, Math.min(4, g.v))); });
  const end = () => { if (!g) return; const m = g.m; g = null; show(m < 5 ? (Math.round(turn) + 1) % 5 : Math.round(turn)); };
  knob.addEventListener('pointerup', end); knob.addEventListener('pointercancel', end);
  knob.addEventListener('keydown', e => { const n = Math.round(turn), v = { ArrowUp: n + 1, ArrowRight: n + 1, ArrowDown: n - 1, ArrowLeft: n - 1, Home: 0, End: 4, Enter: (n + 1) % 5, ' ': (n + 1) % 5 }[e.key]; if (v === undefined) return; e.preventDefault(); show(Math.max(0, Math.min(4, v))); });
  hero.addEventListener('pointermove', e => { px = e.clientX; blow = Math.min(1.6, blow + Math.abs(e.movementX || 0) * .012); });
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) kick(); }).observe(hero);
  show(1); size(); kick(); if (!calm) setTimeout(() => { if (turn === 1 && !g) show(2); }, 1300); else show(2);
  addEventListener('resize', () => { size(); kick(); }); addEventListener('load', () => { size(); kick(); });

  // order tickets swing when brushed
  if (!calm) {
    const tk = $$('.tk').map(el => ({ el, a: 0, v: 0 })); let on = 0, t0 = 0;
    const sway = t => { const dt = Math.min(.03, (t - t0) / 1000 || .016); t0 = t; let live = 0; for (const k of tk) { k.v += (-k.a * 60 - k.v * 2.6) * dt; k.a += k.v * dt; if (Math.abs(k.a) + Math.abs(k.v) > .03) live = 1; else k.a = k.v = 0; k.el.style.transform = k.a ? `rotate(${k.a.toFixed(3)}deg)` : ''; } on = live ? requestAnimationFrame(sway) : 0; };
    const nudge = (k, f) => { k.v = Math.max(-34, Math.min(34, k.v + f)); if (!on) { t0 = performance.now(); on = requestAnimationFrame(sway); } };
    tk.forEach(k => { k.el.addEventListener('pointermove', e => nudge(k, -(e.movementX || 0) * .55)); });
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); tk.forEach((k, i) => setTimeout(() => nudge(k, i % 2 ? 17 : -17), i * 70)); } }, { threshold: .2 }).observe(rail);
  }

  // balloon drop
  const nye = $('.nye'), bc = $('canvas', nye), x = bc.getContext('2d'); let bs = [], bid = 0, bl = 0, BW = 0, BH = 0;
  const bsize = () => { const d = Math.min(2, devicePixelRatio || 1); BW = nye.clientWidth; BH = nye.clientHeight; bc.width = BW * d; bc.height = BH * d; x.setTransform(d, 0, 0, d, 0, 0); };
  const COL = [['#ffb41f', '#ffe08a'], ['#170d10', '#6b575e'], ['#fff', '#fff'], ['#f4b28c', '#ffe0cc']];
  const one = b => { x.save(); x.translate(b.x, b.y); x.rotate(b.r); x.strokeStyle = '#170d10'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, b.s * 1.2); x.quadraticCurveTo(Math.sin(b.w) * 14, b.s * 1.6, 0, b.s * 2); x.stroke(); x.fillStyle = b.c[0]; x.beginPath(); x.moveTo(-6, b.s * 1.27); x.lineTo(6, b.s * 1.27); x.lineTo(0, b.s * 1.08); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(0, b.s * 1.12); x.bezierCurveTo(-b.s * 1.25, b.s * .35, -b.s * 1.1, -b.s, 0, -b.s); x.bezierCurveTo(b.s * 1.1, -b.s, b.s * 1.25, b.s * .35, 0, b.s * 1.12); x.fill(); x.stroke(); x.strokeStyle = b.c[1]; x.lineWidth = b.s * .13; x.lineCap = 'round'; x.beginPath(); x.arc(0, 0, b.s * .66, 3.5, 4.3); x.stroke(); x.restore(); };
  const fall = t => {
    const dt = Math.min(.03, (t - bl) / 1000 || .016); bl = t;
    for (const b of bs) { b.w += dt * 3; b.vy += (165 - b.vy) * dt * 1.5; b.vx += (Math.sin(b.w * .7 + b.k) * 46 - b.vx) * dt * 1.6; b.x += b.vx * dt; b.y += b.vy * dt; b.r += (b.vx * .004 - b.r) * dt * 4; const f = BH - b.s * 1.25; if (b.y > f && b.hit < 2) { b.y = f; b.vy *= -.62; b.hit++; } }
    for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) { const a = bs[i], b = bs[j], dx = b.x - a.x, dy = b.y - a.y, m = (a.s + b.s) * .92, q = dx * dx + dy * dy; if (q < m * m && q > 1) { const l = Math.sqrt(q), p = (m - l) / l * .25; a.x -= dx * p; a.y -= dy * p; b.x += dx * p; b.y += dy * p; } }
    bs = bs.filter(b => b.y < BH + b.s * 2.5); x.clearRect(0, 0, BW, BH); bs.forEach(one); bid = bs.length ? requestAnimationFrame(fall) : 0;
  };
  const drop = () => { bsize(); const n = BW < 700 ? 16 : 34; if (bs.length > 70) return; const q = nye.getBoundingClientRect().top, T = Math.max(0, $('header').getBoundingClientRect().bottom - q), V = Math.min(BH, innerHeight - q) - T; for (let i = 0; i < n; i++) { const s = (BW < 700 ? 26 : 34) + Math.random() * 16; bs.push({ x: Math.random() * BW, y: calm ? T + 40 + Math.max(0, V - 110) * Math.random() : T - s * 2 - (i % 4 ? 30 + Math.random() * 560 : Math.random() * 18), s, r: 0, w: Math.random() * 6, k: Math.random() * 6, vx: 0, vy: 165, hit: 0, c: COL[i % 4] }); } if (calm) { x.clearRect(0, 0, BW, BH); bs.slice(0, 10).forEach(one); bs = []; setTimeout(() => x.clearRect(0, 0, BW, BH), 2500); } else if (!bid) { bl = performance.now(); bid = requestAnimationFrame(fall); } };
  $('#drop').addEventListener('click', drop); addEventListener('resize', () => { if (bs.length) bsize(); });

  $('form').addEventListener('submit', e => { e.preventDefault(); const p = $('.msg'), bad = $$('input[required]').find(i => { const ok = i.checkValidity(); i.setAttribute('aria-invalid', !ok); return !ok; }); $$('input[required]').forEach(i => i.setAttribute('aria-invalid', !i.checkValidity())); p.hidden = false; if (bad) { p.textContent = bad.name === 'n' ? 'Please enter your name.' : 'Please enter your email address.'; bad.focus(); } else p.innerHTML = 'This is a design preview. Please contact Hell’s Kitchen at <a href="tel:+19107634133">910-763-4133</a>.'; });
})();
