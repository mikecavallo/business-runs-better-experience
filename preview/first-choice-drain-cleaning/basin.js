/* The first screen: a basin of standing water. Clear the drain and it whirls away. */
(() => {
  const hero = document.querySelector('#top-basin'), cv = document.querySelector('#water'), sv = document.querySelector('#suds'), btn = document.querySelector('#drain'), hint = document.querySelector('#hint'), again = document.querySelector('#again');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, S = sv.getContext('2d');
  let T1 = [0, 0, 1, 1], T2 = T1, W = 0, H = 0, D = 1, cx = 0, cy = 0, R = 0, far = 1, level = 1.2, vortex = 0, gunk = 1, state = 'full', t0 = 0, clock = 0, seen = true, last = 0, raf = 0, ready = false;
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });

  // ripples: a small wave grid worked out here and handed to the picture as a texture
  let gw = 8, gh = 8, A, B, px;
  const poke = (x, y, f, r = 2) => { const i = x / W * gw | 0, j = y / H * gh | 0; for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const X = i + a, Y = j + b; if (X > 0 && Y > 0 && X < gw - 1 && Y < gh - 1) A[Y * gw + X] += f * Math.max(0, 1 - Math.hypot(a, b) / (r + 1)); } };
  const ripple = () => { for (let y = 1; y < gh - 1; y++) for (let x = 1, i = y * gw + 1; x < gw - 1; x++, i++) B[i] = ((A[i - 1] + A[i + 1] + A[i - gw] + A[i + gw]) / 2 - B[i]) * .982; const t = A; A = B; B = t; };

  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;uniform vec2 sz,c,g;uniform vec4 b1,b2;uniform float R,far,lv,vx,gk,t,calm;uniform sampler2D w,dr,gu;
  float n(vec2 p){return sin(p.x)*sin(p.y);}
  float caus(vec2 p){p*=.021;float s=0.;for(int i=0;i<4;i++){float k=float(i);p+=vec2(sin(p.y*1.3+t*.55+k),cos(p.x*1.2-t*.45+k*1.7))*.75;s+=1./(.35+abs(n(p*1.25+k)*7.));}return pow(clamp(s*.16,0.,1.4),2.4);}
  float h(vec2 q){vec4 a=texture2D(w,q);return(a.r*65280.+a.g*255.)/65535.-.5;}
  float box(vec2 p,vec4 b){vec2 m=max(max(b.xy-p,p-b.zw),0.);return 1.-smoothstep(2.,R*1.15,length(m));}
  void main(){vec2 p=v*sz,d=p-c;float r=length(d),a=atan(d.y,d.x);
    float rise=pow(r/far,1.25),depth=lv-rise+vx*.02*sin(a*2.+t*5.);
    vec2 e=1./g;float hx=h(v+vec2(e.x,0.))-h(v-vec2(e.x,0.)),hy=h(v+vec2(0.,e.y))-h(v-vec2(0.,e.y));
    vec2 s=vec2(hx,hy)*9.;
    float rr=r/R,arm=a*3.+log(rr+.25)*5.5-t*9.;vec2 u=d/max(r,1.),tg=vec2(-u.y,u.x);
    float env=vx*smoothstep(.75,1.5,rr)*exp(-rr*.30)*1.35;
    s+=u*env*(1.1+.75*sin(arm))+tg*env*.55*cos(arm);
    float wet=smoothstep(0.,.035,depth),dd=clamp(depth,0.,1.3);
    float tw=vx*.55*exp(-rr*1.1)*sin(t*7.+rr*5.);vec2 q0=c+mat2(cos(tw),sin(tw),-sin(tw),cos(tw))*d;vec2 q=mix(p,q0,wet)+s*(20.+30.*dd)*wet;vec2 qd=q-c;float qr=length(qd);
    vec3 en=mix(vec3(.235,.125,.42),vec3(.105,.05,.215),smoothstep(0.,1.05,qr/far));
    vec2 L=vec2(-.35,-.55);en+=vec3(.30,.24,.46)*pow(max(0.,1.-length(qd/far-vec2(-.32,-.42))*1.5),2.)*.55;
    en*=1.-.55*smoothstep(R*2.,R*.9,qr);
    vec2 du=qd/(R*2.116)+.5;if(du.x>0.&&du.y>0.&&du.x<1.&&du.y<1.){vec4 k=texture2D(dr,du);en=mix(en,k.rgb/max(k.a,.01),k.a);}
    vec2 gu2=qd/(R*3.)+.5;if(gk>0.&&gu2.x>0.&&gu2.y>0.&&gu2.x<1.&&gu2.y<1.){vec4 k=texture2D(gu,gu2);en=mix(en,k.rgb/max(k.a,.01),k.a*gk);}
    float ab=1.-exp(-dd*1.35);vec3 wc=vec3(.17,.33,.70);
    vec3 col=mix(en,wc*(.62+.5*en),ab*.62*wet);if(gk>0.&&gu2.x>0.&&gu2.y>0.&&gu2.x<1.&&gu2.y<1.){vec4 k=texture2D(gu,gu2);col=mix(col,k.rgb/max(k.a,.01)*vec3(.95,1.,1.25)+vec3(.02,.03,.08),k.a*gk*.72);}
    float quiet=calm*smoothstep(R*2.1,R*3.4,r);
    col+=vec3(.42,.62,1.)*caus(q+s*20.)*wet*(.10+.42*ab)*(1.-.72*quiet);
    float sa=a*2.+log(rr+.3)*7.-t*8.;float str=pow(.5+.5*sin(sa+sin(rr*3.-t*2.)*.5),7.)+.6*pow(.5+.5*sin(sa*2.+1.7+rr*2.),12.);col+=vec3(.62,.78,1.)*str*vx*wet*smoothstep(.9,1.7,rr)*exp(-rr*.42)*.95*(1.-.5*quiet);
    vec3 N=normalize(vec3(-s*1.3,1.));vec3 V=normalize(vec3(-.42,-.62,.75)),V2=normalize(vec3(.7,.3,.8));
    float sp=pow(max(dot(N,V),0.),42.)*.75+pow(max(dot(N,V2),0.),42.)*.22;col+=vec3(.95,.97,1.)*sp*wet*(1.-.6*quiet);
    col*=1.-vx*.80*smoothstep(.95,.1,rr)*wet;
    float rim=smoothstep(.0,.012,depth)*(1.-smoothstep(.012,.05,depth));col+=vec3(.72,.82,1.)*rim*.55;
    col+=vec3(.5,.42,.75)*(1.-wet)*.10*pow(max(0.,1.-abs(depth+.05)*9.),1.);
    float over=max(max(col.r/.26,col.g/.255),col.b/.55);col/=mix(1.,max(1.,over),max(box(p,b1),box(p,b2)));
    gl_FragColor=vec4(col,1.);}`;
  let U = {}, prog, tw;
  const tex = (unit, src) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); if (src) { gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); } return t; };

  // what is blocking the drain: a wad of hair, suds and leaves
  const clog = () => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; x.translate(256, 256); x.lineCap = 'round';
    for (let i = 0; i < 26; i++) { const a = r() * 6.28, q = r() * 86; x.fillStyle = `hsla(${26 + r() * 16},${30 + r() * 18}%,${15 + r() * 14}%,.94)`; x.beginPath(); x.ellipse(Math.cos(a) * q, Math.sin(a) * q * .85, 20 + r() * 34, 14 + r() * 24, r() * 3, 0, 7); x.fill(); }
    for (let i = 0; i < 230; i++) { const a = r() * 6.28, q = 20 + r() * 88, l = 40 + r() * 90; x.strokeStyle = `hsla(${22 + r() * 20},${25 + r() * 20}%,${8 + r() * 26}%,.85)`; x.lineWidth = .8 + r() * 1.8; x.beginPath(); const X = Math.cos(a) * q, Y = Math.sin(a) * q; x.moveTo(X, Y); x.bezierCurveTo(X + (r() - .5) * l, Y + (r() - .5) * l, X + (r() - .5) * l * 1.3, Y + (r() - .5) * l * 1.3, X + (r() - .5) * l * 1.6, Y + (r() - .5) * l * 1.6); x.stroke(); }
    for (let i = 0; i < 7; i++) { x.save(); x.rotate(r() * 6.28); x.translate(40 + r() * 70, 0); x.rotate(r() * 6); const h = 44 + r() * 50; x.fillStyle = `hsl(${h},45%,${36 + r() * 14}%)`; x.beginPath(); x.moveTo(-26, 0); x.quadraticCurveTo(0, -17, 28, 0); x.quadraticCurveTo(0, 17, -26, 0); x.fill(); x.strokeStyle = 'rgba(255,240,190,.35)'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(-26, 0); x.lineTo(26, 0); x.stroke(); x.restore(); } return c; };

  // suds that ride the whirlpool
  let foam = [], ball;
  const mkBall = () => { ball = document.createElement('canvas'); ball.width = ball.height = 64; const x = ball.getContext('2d'), g = x.createRadialGradient(32, 32, 14, 32, 32, 30); g.addColorStop(0, 'rgba(255,255,255,.04)'); g.addColorStop(.82, 'rgba(220,226,255,.26)'); g.addColorStop(.94, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); x.ellipse(22, 20, 6, 3.6, -.7, 0, 7); x.fill(); x.fillStyle = 'rgba(255,214,130,.55)'; x.beginPath(); x.ellipse(43, 45, 5, 2.4, -.7, 0, 7); x.fill(); };
  const suds = () => { foam = []; const lim = W < 900 ? R * 1.42 : Math.min(R * 2.9, Math.max(cx, W - cx)); for (let c = 0; c < 9; c++) { const a = c * .7 + Math.random() * .4, q = R * 1.25 + Math.random() * (lim - R * 1.25); for (let i = 0; i < 12; i++) { const s = 4 + Math.random() ** 2 * 17; foam.push({ a: a + (Math.random() - .5) * 34 / q, r: q + (Math.random() - .5) * 40, s: s * (R / 120 * .5 + .5), v: .7 + Math.random() * .6, w: Math.random() * 6.28 }); } } };

  const fit = () => { const r = hero.getBoundingClientRect(), b = btn.getBoundingClientRect(); const nw = Math.round(r.width), nh = Math.round(r.height); if (!nw || !nh) return; const fresh = nw !== W; W = nw; H = nh; cx = b.left - r.left + b.width / 2; cy = b.top - r.top + b.height / 2; R = b.width / 2 / 1.058; far = Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => Math.hypot(x - cx, y - cy)));
    const area = (...q) => { const k = q.map(s => hero.querySelector(s).getBoundingClientRect()); return [Math.min(...k.map(i => i.left)) - r.left, Math.min(...k.map(i => i.top)) - r.top, Math.max(...k.map(i => i.right)) - r.left, Math.max(...k.map(i => i.bottom)) - r.top]; }; T1 = area('h1 span', '.say>p'); T1[1] = hero.querySelector('h1').getBoundingClientRect().top - r.top; T2 = area('.go .tel');
    D = Math.min(devicePixelRatio || 1, W * H > 9e5 ? 1 : 1.5); cv.width = W * D; cv.height = H * D; sv.width = W * D; sv.height = H * D; gw = Math.min(220, Math.max(60, W / 7 | 0)); gh = Math.max(40, gw * H / W | 0); A = new Float32Array(gw * gh); B = new Float32Array(gw * gh); px = new Uint8Array(gw * gh * 4); if (fresh || !foam.length) state === 'full' && suds(); paint(0); };

  const draw = () => { if (!ready) return; for (let i = 0; i < gw * gh; i++) { const z = Math.max(0, Math.min(65535, (A[i] * .5 + .5) * 65535 | 0)); px[i * 4] = z >> 8; px[i * 4 + 1] = z & 255; px[i * 4 + 3] = 255; }
    gl.viewport(0, 0, cv.width, cv.height); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tw); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gw, gh, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
    gl.uniform2f(U.sz, W, H); gl.uniform2f(U.c, cx, cy); gl.uniform2f(U.g, gw, gh); gl.uniform4f(U.b1, ...T1); gl.uniform4f(U.b2, ...T2); for (const [k, v] of [['R', R], ['far', far], ['lv', level], ['vx', vortex], ['gk', gunk], ['t', clock], ['calm', 1]]) gl.uniform1f(U[k], v); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const bubbles = dt => { S.setTransform(D, 0, 0, D, 0, 0); S.clearRect(0, 0, W, H); const edge = far * Math.max(0, level) ** .8; for (const b of foam) { const q = b.r / R; if (state === 'drain') { b.a += dt * b.v * (.5 + 5.2 * vortex / (q + .25)); b.r -= dt * R * (.12 + 1.05 * vortex / (q * .55 + .5)) * b.v; b.r = Math.min(b.r, edge - b.s); } else b.a += dt * .035 * b.v; if (b.r < R * .5) { b.gone = 1; continue; } const m = state === 'full' ? Math.sin(clock * .9 + b.w) * 2 : 0, k = Math.min(1, b.r / R), X = cx + Math.cos(b.a) * b.r, Y = cy + Math.sin(b.a) * b.r; S.globalAlpha = Math.min(1, ...[T1, T2].map(q => Math.max(0, (Math.hypot(Math.max(q[0] - X, X - q[2], 0), Math.max(q[1] - Y, Y - q[3], 0)) - b.s) / 14))); S.drawImage(ball, cx + Math.cos(b.a) * b.r - b.s, cy + Math.sin(b.a) * b.r + m - b.s, b.s * 2 * k, b.s * 2 * k); } S.globalAlpha = 1; foam = foam.filter(b => !b.gone); };
  const paint = dt => { draw(); bubbles(dt); };

  const ease = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const set = s => { state = s; hero.dataset.state = s; document.documentElement.classList.toggle('flowing', s === 'drain' || s === 'clear'); };
  const tick = now => { raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; clock += dt;
    if (state === 'drain') { const e = (t0 += dt); gunk = 1 - ease(.1, .75, e); vortex = ease(.35, 1.3, e) * (1 - ease(4.3, 5.2, e)); level = 1.2 * (1 - ease(.7, 5.2, e)) - .06 * ease(4.6, 5.2, e); if (e > .1 && e < .7) poke(cx + (Math.random() - .5) * R, cy + (Math.random() - .5) * R, .1, 3); if (e > 5.25) { set('clear'); foam = []; vortex = 0; level = -.1; hint.textContent = 'Drain cleared'; again.hidden = false; } }
    if (state === 'fill') { const e = (t0 += dt); level = -.1 + 1.3 * ease(0, 2.6, e); if (Math.random() < .5) poke(cx + (Math.random() - .5) * R * 5, cy + (Math.random() - .5) * R * 4, .12, 2); if (e > 2.6) { gunk = 1; set('full'); suds(); btn.setAttribute('aria-pressed', 'false'); hint.textContent = 'Tap the drain'; } }
    if (state === 'full' && Math.random() < .012) poke(Math.random() * W, Math.random() * H, .16, 2);
    if (state !== 'clear') ripple(); paint(dt); if (seen && !document.hidden && state !== 'clear') raf = requestAnimationFrame(tick); };
  const go = () => { if (!still && !raf && seen && !document.hidden && state !== 'clear') { last = performance.now(); raf = requestAnimationFrame(tick); } };

  const clear = () => { if (state !== 'full') return; btn.setAttribute('aria-pressed', 'true'); hint.textContent = 'Here it goes'; t0 = 0; set('drain'); if (still) { gunk = 0; level = -.1; foam = []; set('clear'); hint.textContent = 'Drain cleared'; again.hidden = false; paint(0); } else go(); };
  const fill = () => { again.hidden = true; btn.focus({ preventScroll: true }); t0 = 0; if (still) { gunk = 1; level = 1.2; set('full'); suds(); btn.setAttribute('aria-pressed', 'false'); hint.textContent = 'Tap the drain'; paint(0); } else { set('fill'); hint.textContent = 'Filling up'; go(); } };
  btn.onclick = clear; again.onclick = fill;
  hero.addEventListener('pointermove', e => { if (still || state === 'clear' || !A) return; const r = hero.getBoundingClientRect(); poke(e.clientX - r.left, e.clientY - r.top, .09, 2); }); hero.addEventListener('pointerdown', e => { if (still || state === 'clear' || !A) return; const r = hero.getBoundingClientRect(); poke(e.clientX - r.left, e.clientY - r.top, .5, 3); });
  new IntersectionObserver(e => { seen = e[0].isIntersecting; go(); }).observe(hero); document.addEventListener('visibilitychange', go); addEventListener('scroll', () => { if (state === 'full' && scrollY > H * .3) clear(); }, { passive: true });

  document.fonts?.ready.then(fit); mkBall(); set('full'); new ResizeObserver(fit).observe(hero); fit();
  const art = new Image(); art.onload = () => { if (!gl) return; try { const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; }; prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error('link'); } catch (e) { console.warn('basin', e.message); return; }
    gl.useProgram(prog); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); for (const k of ['sz', 'c', 'g', 'R', 'far', 'lv', 'vx', 'gk', 't', 'calm', 'b1', 'b2', 'w', 'dr', 'gu']) U[k] = gl.getUniformLocation(prog, k);
    const c = document.createElement('canvas'); c.width = c.height = 512; c.getContext('2d').drawImage(art, 0, 0, 512, 512); tw = tex(0); tex(1, c); tex(2, clog()); gl.uniform1i(U.w, 0); gl.uniform1i(U.dr, 1); gl.uniform1i(U.gu, 2); ready = true; clock = 3; paint(0); hero.classList.add('live'); go(); }; art.src = 'drain.svg';
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; hero.classList.remove('live'); });
})();
