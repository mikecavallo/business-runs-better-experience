(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, { sin, cos, PI, min, max, hypot, floor, atan2, sqrt, acos, abs } = Math;
const mix = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => max(a, min(b, v)), R = PI / 180;
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const program = (cv, fs) => {
  const gl = cv.getContext('webgl', { alpha: false, antialias: false }); if (!gl) { cv.hidden = true; return null; }
  const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const u = {}; return { gl, u: n => u[n] || (u[n] = gl.getUniformLocation(pr, n)) };
};
const fit = (cv, G, cap) => { const r = cv.getBoundingClientRect(), d = min(devicePixelRatio || 1, cap); cv.width = max(1, Math.round(r.width * d)); cv.height = max(1, Math.round(r.height * d)); G.gl.viewport(0, 0, cv.width, cv.height); return r; };

/* ---- the body: a side view with real limb lengths, posed by hand and feet that stay planted ---- */
const L = { low: .13, up: .16, neck: .062, thigh: .25, shin: .245, arm: .152, fore: .14 };
/* f,b: front and back ankle; fa,ba: foot angle; h: hip; s1,s2: spine from vertical; n: neck; w: wrist [angle,reach] from the shoulder or {x,y} on the mat; e: elbow side; ha: hand angle */
const air = (a, r) => ({ a, r }), mat = (x, y = .028) => ({ x, y });
const P = [
  { f: [0, .04], b: [.004, .04], fa: 0, ba: 0, h: [-.005, .532], s1: 2, s2: -3, n: 6, w: air(118, .155), e: 1, ha: 12 },
  { f: [0, .04], b: [.004, .04], fa: 0, ba: 0, h: [.022, .53], s1: -7, s2: -17, n: -26, w: air(-14, .289), e: 1, ha: -18 },
  { f: [0, .04], b: [.004, .04], fa: 0, ba: 0, h: [-.045, .528], s1: 128, s2: 165, n: 176, w: mat(.115), e: -1, ha: 96 },
  { f: [0, .04], b: [-.63, .095], fa: 0, ba: -62, h: [-.215, .262], s1: 68, s2: 74, n: 58, w: mat(.12), e: -1, ha: 96 },
  { f: [-.622, .095], b: [-.63, .095], fa: -62, ba: -62, h: [-.155, .245], s1: 73, s2: 73, n: 76, w: mat(.12), e: -1, ha: 96 },
  { f: [-.6, .095], b: [-.608, .095], fa: -62, ba: -62, h: [-.118, .142], s1: 87, s2: 84, n: 78, w: mat(.12), e: -1, ha: 96 },
  { f: [-.47, .032], b: [-.478, .032], fa: -172, ba: -172, h: [.012, .088], s1: 58, s2: 6, n: -14, w: mat(.12), e: -1, ha: 96 },
  { f: [-.615, .058], b: [-.623, .058], fa: -24, ba: -24, h: [-.322, .438], s1: 131, s2: 134, n: 150, w: mat(.12), e: -1, ha: 96 },
  { f: [0, .04], b: [-.63, .095], fa: 0, ba: -62, h: [-.215, .262], s1: 68, s2: 74, n: 58, w: mat(.12), e: -1, ha: 96 },
  { f: [0, .04], b: [.004, .04], fa: 0, ba: 0, h: [-.045, .528], s1: 128, s2: 165, n: 176, w: mat(.115), e: -1, ha: 96 },
  { f: [0, .04], b: [.004, .04], fa: 0, ba: 0, h: [.022, .53], s1: -7, s2: -17, n: -26, w: air(-14, .289), e: 1, ha: -18 },
  { f: [0, .04], b: [.004, .04], fa: 0, ba: 0, h: [-.005, .532], s1: 2, s2: -3, n: 6, w: air(118, .155), e: 1, ha: 12 }];
const go = (p, a, l) => [p[0] + sin(a * R) * l, p[1] + cos(a * R) * l];
const spine = q => { const m = go(q.h, q.s1, L.low), s = go(m, q.s2, L.up); return [m, s, go(s, mix(q.s2, q.n, .6), L.neck)]; };
const ik = (a, t, l1, l2, side) => { let dx = t[0] - a[0], dy = t[1] - a[1], d = hypot(dx, dy) || 1e-4; const D = clamp(d, abs(l1 - l2) + .002, l1 + l2 - .0015); dx *= D / d; dy *= D / d; d = D; const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = sqrt(max(0, l1 * l1 - k * k)) * side; return [[a[0] + dx / d * k + dy / d * h, a[1] + dy / d * k - dx / d * h], [a[0] + dx, a[1] + dy]]; };
const wristAng = (q, s) => q.w.a !== undefined ? q.w : { a: atan2(q.w.x - s[0], q.w.y - s[1]) / R, r: hypot(q.w.x - s[0], q.w.y - s[1]) };
const J = new Float32Array(32), pose = t => {
  const n = P.length - 1, x = clamp(t, 0, 1) * n, i = min(n - 1, floor(x)); let k = x - i; k = k * k * (3 - 2 * k);
  const A = P[i], C = P[i + 1], q = { h: [mix(A.h[0], C.h[0], k), mix(A.h[1], C.h[1], k)], s1: mix(A.s1, C.s1, k), s2: mix(A.s2, C.s2, k), n: mix(A.n, C.n, k) };
  const [m, s, nk] = spine(q), head = go(nk, q.n, .058); let w;
  if (A.w.x !== undefined && C.w.x !== undefined) w = [mix(A.w.x, C.w.x, k), mix(A.w.y, C.w.y, k)];
  else { const a = wristAng(A, spine(A)[1]), c = wristAng(C, spine(C)[1]); let d = c.a - a.a; if (a.a < 60 && c.a > 0 && d < 0) d += 360; w = go(s, mix(a.a, c.a, k), mix(a.r, c.r, k) + sin(k * PI) * (abs(d) > 60 ? .03 : 0)); }
  const step = (u, v, lag) => { const g = clamp(k * 1.25 - lag, 0, 1), far = abs(u[0] - v[0]) > .3; return [mix(u[0], v[0], far ? g : k), mix(u[1], v[1], far ? g : k) + (far ? sin(g * PI) * .06 : 0)]; };
  const [kf, af] = ik(q.h, step(A.f, C.f, .12), L.thigh, L.shin, -1), [kb, ab] = ik(q.h, step(A.b, C.b, 0), L.thigh, L.shin, -1), [el, wr] = ik(s, w, L.arm, L.fore, mix(A.e, C.e, k) >= 0 ? 1 : -1);
  const toe = (p, a) => [p[0] + cos(a * R) * .088, p[1] - .024 + sin(a * R) * .088], hand = go(wr, mix(A.ha, C.ha, k), .072);
  [q.h, m, s, nk, head, el, wr, hand, kf, af, toe(af, mix(A.fa, C.fa, k)), kb, ab, toe(ab, mix(A.ba, C.ba, k))].forEach((v, j) => { J[j * 2] = v[0]; J[j * 2 + 1] = v[1]; });
  /* hair hangs with gravity */ J[28] = head[0] - cos(q.n * R) * .05; J[29] = head[1] + sin(q.n * R) * .05;
  let lx = 9, hx = -9, hy = -9; for (let j = 0; j < 14; j++) { lx = min(lx, J[j * 2]); hx = max(hx, J[j * 2]); hy = max(hy, J[j * 2 + 1]); } return [lx - .09, hx + .09, hy + .1];
};

const FS = `precision highp float;
uniform vec2 r,S;uniform vec4 F,B;uniform float T,hz,sr,up,ph,tb;uniform vec2 J[16];
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.17;}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float cp(vec2 p,vec2 a,vec2 b,float ra,float rb){vec2 q=p-a,d=b-a;float h=clamp(dot(q,d)/max(dot(d,d),1e-5),0.,1.);return length(q-d*h)-mix(ra,rb,h);}
float bump(vec2 p,vec2 a,vec2 b,float ra,float rm,float rb,float c){vec2 q=p-a,d=b-a;float h=clamp(dot(q,d)/max(dot(d,d),1e-5),0.,1.);float w=h<c?mix(ra,rm,smoothstep(0.,1.,h/c)):mix(rm,rb,smoothstep(0.,1.,(h-c)/(1.-c)));return length(q-d*h)-w;}
float leg(vec2 p,vec2 h,vec2 k,vec2 a,vec2 t){float d=bump(p,h,k,.060,.055,.035,.35);d=sm(d,bump(p,k,a,.033,.038,.0175,.32),.018);vec2 u=normalize(a-k),heel=a+u*.012;return sm(d,min(cp(p,heel,t,.0165,.0085),cp(p,a,t,.015,.008)),.014);}
float body(vec2 p){
 vec2 h=J[0],m=J[1],s=J[2],n=J[3],c=J[4];
 vec2 sp=normalize(m-h),sd=vec2(sp.y,-sp.x);
 float d=bump(p,h-sd*.006,m,.056,.050,.041,.4);
 vec2 up2=normalize(s-m),sf=vec2(up2.y,-up2.x);
 d=sm(d,bump(p,m,s-up2*.018,.041,.050,.036,.55),.03);
 d=sm(d,length(p-(mix(m,s,.62)+sf*.026))-.030,.022);
 d=sm(d,length(p-(h-sd*.026-sp*.012))-.040,.03);
 d=sm(d,cp(p,s,c,.026,.023),.03);
 vec2 hu=normalize(c-n),hf=vec2(hu.y,-hu.x);vec2 q=p-c;q=vec2(dot(q,hf),dot(q,hu));
 float hd=length(q/vec2(.046,.057));hd=(hd-1.)*.048;
 hd=sm(hd,length(q-vec2(.014,-.030))-.021,.02);hd=sm(hd,cp(q,vec2(.036,-.006),vec2(.053,-.013),.010,.004),.012);
 d=sm(d,hd,.014);d=sm(d,length(p-J[14]-hu*.028)-.026,.012);
 d=sm(d,leg(p,h,J[8],J[9],J[10]),.03);d=sm(d,leg(p,h,J[11],J[12],J[13]),.03);
 float a=bump(p,s-up2*.012,J[5],.028,.025,.0185,.4);a=sm(a,bump(p,J[5],J[6],.0185,.0195,.0115,.25),.012);a=sm(a,cp(p,J[6],J[7],.0135,.0085),.014);
 return min(sm(d,a,.012),a);}
vec3 sky(vec2 x){float y=max(0.,(x.y-hz)/(1.-hz));
 vec3 top=mix(vec3(.105,.035,.25),vec3(.24,.045,.33),up),md=mix(vec3(.36,.05,.36),vec3(.62,.07,.34),up),lo=mix(vec3(.86,.18,.26),vec3(.98,.34,.18),up),hor=mix(vec3(1.,.50,.17),vec3(1.,.70,.28),up);
 float side=mix(smoothstep(.62,.16,x.x)*.30,smoothstep(tb-.20,tb+.03,x.y)*.26,ph);y+=side;vec3 c=mix(hor,lo,smoothstep(0.,.20,y));c=mix(c,md,smoothstep(.12,.44,y));c=mix(c,top,smoothstep(.36,1.,y));
 vec2 q=vec2(x.x*r.x/r.y,x.y);float cl=fb(vec2(q.x*1.5+T*.006,q.y*9.));cl=smoothstep(.52,.86,cl)*smoothstep(1.,.25,y)*smoothstep(0.,.1,y);
 c=mix(c,mix(vec3(1.,.42,.26),vec3(1.,.76,.44),up),cl*.42);
 vec2 e=(x-S)*vec2(r.x/r.y,1.);float d=length(e);c+=vec3(1.,.42,.12)*(exp(-d*4.6)*.42+exp(-d*13.)*.35);
 float disc=smoothstep(sr+1.6/r.y,sr-1.6/r.y,d);return mix(c,mix(vec3(1.,.62,.16),vec3(1.,.90,.55),smoothstep(-sr,sr,x.y-S.y)*.65+up*.3),disc);}
void main(){
 vec2 x=gl_FragCoord.xy/r;float asp=r.x/r.y,sand=F.y+.035;vec3 c;
 if(x.y>hz)c=sky(x);
 else{
  float dp=(hz-x.y)/max(hz,.01);float wet=smoothstep(sand+.010,sand-.012,x.y+(ns(vec2(x.x*asp*3.,T*.22))-.5)*.03);
  float z=1./(dp+.035);vec2 w=vec2((x.x-.5)*asp*z*1.6,z*2.4);
  float a=fb(w*vec2(1.2,2.6)+vec2(T*.10,T*.32)),b=fb(w*vec2(3.,7.)-vec2(T*.17,-T*.5));
  float wob=((a-.5)*.09+(b-.5)*.045)*mix(1.,.16,wet);
  wob+=(ns(vec2(x.y*r.y*.11,T*.8))-.5)*.05*min(1.,dp*3.);vec2 m=vec2(x.x+wob*.9,2.*hz-x.y+abs(wob)*1.4);m.y=hz+(m.y-hz)*1.25;c=sky(m);c=mix(c,vec3(.95,.34,.20),smoothstep(sr*1.02,sr*.7,length((m-S)*vec2(asp,1.)))*.55)*mix(vec3(.50,.34,.50),vec3(.66,.48,.58),wet);
  float gl=exp(-pow((x.x-S.x)*asp/(.05+dp*.17),2.));c+=vec3(1.,.55,.2)*gl*smoothstep(.5,.72,b*.6+a*.5)*(1.-wet)*1.05;
  c+=vec3(1.,.72,.55)*smoothstep(.68,.80,a)*smoothstep(.0,.35,dp)*(1.-wet)*.28;
  float ln=abs(x.y-sand-(ns(vec2(x.x*asp*3.,T*.22))-.5)*.03);c+=vec3(1.,.80,.70)*exp(-ln*170.)*.5;
  c=mix(c,c*vec3(.52,.38,.60),smoothstep(sand,0.,x.y)*.75);
 }
 vec2 p=vec2((x.x-F.x)*asp,x.y-F.y)/F.z;
 if(p.x>B.x&&p.x<B.y){
  if(p.y>-.02&&p.y<B.z){float d=body(p),px=1.2/(r.y*F.z);float in_=smoothstep(px,-px,d);
   if(in_>0.){vec2 e=vec2(.004,0.);vec2 g=normalize(vec2(body(p+e.xy)-d,body(p+e.yx)-d)+1e-6);vec2 ls=normalize((S-x)*vec2(asp,1.)+1e-4);
    float rim=smoothstep(-.017,-.001,d)*smoothstep(-.1,.8,dot(g,ls));vec3 k=mix(vec3(.085,.02,.14),vec3(.17,.035,.19),smoothstep(0.,1.,p.y));k+=vec3(1.,.40,.14)*rim*1.05;c=mix(c,k,in_);}}
  else if(p.y<=-.02+.02&&p.y>-B.z*.8){float wv=(fb(vec2(p.x*9.,p.y*34.+T*.5))-.5)*.05*min(1.,-p.y*5.+.2);vec2 q=vec2(p.x+wv,-p.y*1.16);if(q.y<B.z){float d=body(q);c=mix(c,vec3(.10,.025,.16),smoothstep(.010,-.012,d)*.72*smoothstep(-B.z*.8,0.,p.y));}}
 }
 if(p.y>-.05&&p.y<.02){float mx=(B.x+B.y)*.5,hw=max(.09,(B.y-B.x)*.5-.05);vec2 q=(p-vec2(mx,-.004))/vec2(hw,.02);c=mix(c,vec3(.07,.015,.12),exp(-dot(q,q)*1.6)*.55);}
 c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.022;c*=1.-.40*(1.-ph)*smoothstep(.66,.24,x.x)*smoothstep(1.,.35,x.y);c*=1.-.30*ph*smoothstep(tb-.14,tb+.03,x.y);gl_FragColor=vec4(c,1.);}`;

const sea = $('#sea'), day = $('#day'), flow = $('#flow'), G = program(sea, FS); let rect, t = .06, goal = null, playing = !calm, seen = true, clock = 0, prev = 0, slow = 0, cap = 2;
const phone = () => innerWidth <= 800;
/* right edge of the words, so the sun never slides behind them */
let words = 0; const measure = () => { const o = document.createRange(), L0 = sea.getBoundingClientRect().left; words = max(...$$('h1,.say p,.say .acts').map(e => { o.selectNodeContents(e); return o.getBoundingClientRect().right - L0; })); };
/* where the figure stands, how tall, where the horizon is */
const stage = () => {
  const H = rect.height, W = rect.width;
  if (phone()) { const top = $('.say').offsetTop + $('.say').offsetHeight, bot = $('.sun').offsetTop, room = bot - top, u = min(room * .70, W * .80); return { x: .5 + .245 * u / W, y: 1 - (bot - room * .13) / H, u, hz: 1 - (bot - room * .34) / H, cx: .5, ax: .6, ay: min(.74, (room * .66 - 14) / u - .27 - .10) }; }
  const u = min(H * .56, W * .40); return { x: .735 + .235 * u / W, y: .185, u, hz: .32, cx: .735, ax: clamp((W * .735 - words - 40) / u - .27, .25, .6), ay: .74 };
};
const paint = () => {
  if (!G || !rect) return; const { gl, u } = G, s = stage(), H = rect.height, W = rect.width, th = PI * (1 - t), b = pose(t);
  gl.uniform2f(u('r'), sea.width, sea.height); gl.uniform1f(u('T'), clock); gl.uniform1f(u('hz'), s.hz); gl.uniform1f(u('up'), sin(th));
  gl.uniform1f(u('ph'), phone() ? 1 : 0); gl.uniform1f(u('tb'), 1 - ($('.say').offsetTop + $('.say').offsetHeight) / H); gl.uniform1f(u('sr'), s.u * .27 / H); gl.uniform2f(u('S'), s.cx + cos(th) * s.u * s.ax / W, s.hz + (.10 + sin(th) * s.ay) * s.u / H);
  gl.uniform4f(u('F'), s.x, s.y, s.u / H, 0); gl.uniform4f(u('B'), ...b, 0); gl.uniform2fv(u('J[0]'), J); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
};
const LAP = 34;
const tick = now => {
  if (!seen) return; const dt = min(.05, (now - prev) / 1000 || .016); prev = now; clock += dt;
  if (goal !== null) { t += (goal - t) * (1 - Math.exp(-dt * 7)); if (abs(goal - t) < .0008) goal = null; }
  else if (playing) { t += dt / LAP; if (t >= 1) t = 0; }
  if (document.activeElement !== day || playing) day.value = Math.round(t * 1000);
  /* slower devices get fewer pixels */ slow = dt > .034 ? slow + 1 : max(0, slow - 1); if (slow > 40 && cap > .8) { cap *= .75; slow = 0; rect = fit(sea, G, cap); }
  paint(); requestAnimationFrame(tick);
};
const hold = () => { if (!playing) return; playing = false; flow.textContent = 'Play'; flow.setAttribute('aria-pressed', 'false'); };
const seek = v => { goal = clamp(v, 0, 1); if (calm) { t = goal; goal = null; paint(); } };
day.addEventListener('input', () => { hold(); seek(day.value / 1000); });
flow.onclick = () => { if (calm) { t = (t + 1 / 11) % 1; day.value = t * 1000; paint(); return; } if (playing) hold(); else { playing = true; goal = null; flow.textContent = 'Pause'; flow.setAttribute('aria-pressed', 'true'); } };
if (calm) { flow.textContent = 'Next pose'; flow.removeAttribute('aria-pressed'); }
let grab = null;
sea.addEventListener('pointerdown', e => { grab = [e.clientX, t]; sea.classList.add('held'); hold(); });
addEventListener('pointermove', e => { if (grab) seek(grab[1] + (e.clientX - grab[0]) / (stage().u * 1.5)); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { grab = null; sea.classList.remove('held'); });
if (G) {
  new ResizeObserver(() => { rect = fit(sea, G, cap); measure(); paint(); }).observe(sea); document.fonts.ready.then(() => { rect = fit(sea, G, cap); measure(); paint(); }); day.value = t * 1000;
  if (!calm) new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) { prev = performance.now(); requestAnimationFrame(tick); } }).observe(sea), requestAnimationFrame(tick);
}

/* ---- the singing bowl: circle the rim, the water inside starts to dance ---- */
const BF = `precision highp float;uniform vec2 r,C,M;uniform float T,R,E,on;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float H(vec2 p){float d=length(p),a=atan(p.y,p.x);float w=0.;w+=cos(a*4.)*cos(d*30.-T*9.)*pow(d,1.6);w+=cos(a*8.+.4)*cos(d*46.+T*13.)*pow(d,2.4)*.7;w+=cos(d*24.-T*7.)*.22;w+=cos(p.x*52.+T*5.)*cos(p.y*52.-T*4.)*.25*d*d;return w*E+(ns(p*5.+T*.25)-.5)*.10;}
vec3 flame(vec2 q,float s){float d=length(q*vec2(1.,.72));return vec3(1.,.62,.20)*exp(-d*d*s)+vec3(1.,.30,.06)*exp(-d*3.2)*.30;}
vec3 lights(vec2 q){vec3 c=vec3(.030,.014,.045);for(int i=0;i<7;i++){float a=float(i)*.8976+.35;float k=.85+.15*sin(T*(3.+float(i))+a*9.);c+=flame(q-vec2(cos(a),sin(a))*(.62+.10*sin(a*3.)),190.)*k;}return c;}
void main(){vec2 p=(gl_FragCoord.xy-C)/R;float d=length(p),a=atan(p.y,p.x),px=1.5/R;vec2 li=normalize(vec2(-.5,.8));
 vec3 c=vec3(.050,.028,.085)*(1.15-.35*min(d,2.));float wood=ns(vec2(p.x*1.2,p.y*26.))*.6+ns(vec2(p.x*3.,p.y*70.))*.4;c*=.62+wood*.75;
 for(int i=0;i<9;i++){float b=float(i)*.6981+.2,rr=1.50+.12*sin(b*5.);if(i==4)continue;vec2 q=p-vec2(cos(b),sin(b))*rr;float k=.86+.14*sin(T*(2.6+float(i)*.7)+b*7.),e=length(q);c+=vec3(1.,.40,.10)*exp(-e*3.4)*.36*k;c=mix(c,vec3(.78,.70,.66)*(.35+.65*smoothstep(.13,.0,e)),smoothstep(.115+px,.115,e)*.9);c=mix(c,vec3(1.,.72,.36),smoothstep(.098+px,.098,e)*.72);c+=vec3(1.,.80,.42)*exp(-e*e*900.)*1.6*k;}
 c*=1.-.72*smoothstep(1.34,1.0,length(p+vec2(-.05,.07)));
 if(d<1.03){vec2 n=p/max(d,.001);
  if(d>.90){float t=(d-.965)/.065;float up=sqrt(max(0.,1.-t*t));vec3 N=normalize(vec3(n*t,up));float hm=ns(vec2(a*15.,d*40.))*.5+ns(vec2(a*34.,d*60.))*.5;N.xy+=(hm-.5)*.38;float df=max(0.,dot(normalize(N),normalize(vec3(li,.75)))),sp=pow(max(0.,dot(reflect(vec3(0,0,-1),normalize(N)),normalize(vec3(li,.6)))),14.);
   vec3 br=mix(vec3(.24,.10,.03),vec3(.95,.62,.22),df)+vec3(1.,.82,.5)*sp*.8;br+=vec3(1.,.5,.15)*E*.35*exp(-pow(abs(sin((a-atan(M.y,M.x))*.5))*3.,2.));c=mix(c,br,smoothstep(1.03,1.03-px*1.5,d));}
  else{float e=.012,h=H(p);vec2 g=vec2(H(p+vec2(e,0.))-h,H(p+vec2(0.,e))-h)/e;vec2 q=p+g*.035;vec3 w=lights(q*1.02);float sl=clamp(dot(g,li)*.055,-1.,1.);w+=vec3(1.,.56,.22)*pow(max(0.,sl),1.4)*1.5+vec3(.45,.16,.55)*max(0.,-sl)*.7;w+=vec3(.12,.05,.13)*(1.-d);w*=smoothstep(.90,.70,d+dot(n,-li)*.08)*.75+.25;float ed=smoothstep(.862,.90,d);c=mix(w,vec3(.20,.09,.035)*(.6+.8*max(0.,dot(-n,li))),ed);}
 }
 if(on>.01){vec2 m=normalize(M+1e-4),q=p-m*1.05;vec2 ax=normalize(m+vec2(m.y,-m.x)*.55);float al=clamp(dot(q,ax),-.12,.86);float dd=length(q-ax*al),w=mix(.066,.050,(al+.12)/.98);c*=1.-.5*on*exp(-pow(max(0.,length(q-ax*al-vec2(.03,-.05))-w)*18.,2.))*step(w,dd);float s=(q-ax*al).x*li.x+(q-ax*al).y*li.y;vec3 wd=mix(vec3(.16,.06,.05),vec3(.62,.32,.16),.5+.5*s/w)*(.85+.25*ns(vec2(al*60.,s*30.)));if(al<.18)wd=mix(vec3(.30,.03,.12),vec3(.80,.12,.30),.5+.5*s/w);c=mix(c,wd,smoothstep(w+px,w-px,dd)*on);}
 gl_FragColor=vec4(c+(h1(gl_FragCoord.xy)-.5)*.02,1.);}`;
const bc = $('#bowl'), K = program(bc, BF);
if (K) {
  let br, E = .0, near = false, bt = 0, bp = 0, live = false, ang = 2.2, aim = 2.2, last = null, auto = 0, dirty = true;
  const cen = () => phone() ? [br.width / 2, br.width * .52, br.width * .30] : [br.width * .73, br.height * .5, min(br.width * .185, br.height * .31)];
  const pb = () => { const { gl, u } = K, [x, y, R0] = cen(), d = bc.width / br.width; gl.uniform2f(u('r'), bc.width, bc.height); gl.uniform2f(u('C'), x * d, bc.height - y * d); gl.uniform1f(u('R'), R0 * d); gl.uniform1f(u('T'), bt); gl.uniform1f(u('E'), E); gl.uniform2f(u('M'), cos(ang), sin(ang)); gl.uniform1f(u('on'), 1); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  let ac, out, wantSound = false;
  const vol = () => { if (out) out.gain.setTargetAtTime(wantSound ? E * .22 : 0, ac.currentTime, .12); };
  const sound = () => { if (ac || !window.AudioContext) return; ac = new AudioContext(); out = ac.createGain(); out.gain.value = 0; out.connect(ac.destination); for (const [f, g] of [[174, .55], [174.9, .45], [471, .30], [473.4, .22], [887, .10], [890, .07]]) { const o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = f; v.gain.value = g; o.connect(v).connect(out); o.start(); } };
  const loop = now => {
    const dt = min(.05, (now - bp) / 1000 || .016); bp = now; bt += dt;
    if (auto > 0) { auto -= dt; aim += dt * 4.6; E = min(1, E + dt * .5); }
    ang += (aim - ang) * (1 - Math.exp(-dt * 14)); if (auto <= 0) E *= Math.exp(-dt * .42); vol(); pb(); if (near) requestAnimationFrame(loop); else live = false;
  };
  const wake = () => { if (!live && near) { live = true; bp = performance.now(); requestAnimationFrame(loop); } };
  const at = e => { const q = bc.getBoundingClientRect(), [x, y, R0] = cen(), dx = e.clientX - q.left - x, dy = y - (e.clientY - q.top); return [atan2(dy, dx), hypot(dx, dy) / R0]; };
  let sing = false;
  bc.addEventListener('pointerdown', e => { const [a, d] = at(e); if (d < 1.7) { sing = true; last = a; auto = 0; e.preventDefault(); bc.setPointerCapture(e.pointerId); } });
  bc.addEventListener('touchstart', e => { const f = e.touches[0]; if (at(f)[1] < 1.45) e.preventDefault(); }, { passive: false });
  bc.addEventListener('pointermove', e => { const [a, d] = at(e); if (!sing && (e.pointerType !== 'mouse' || d > 1.35 || d < .5)) { last = null; return; } if (last !== null) { let k = a - last; k -= Math.round(k / (2 * PI)) * 2 * PI; if (calm) { ang += k; aim = ang; E = min(.6, E + abs(k) * .06); pb(); } else { aim += k; E = min(1, E + abs(k) * .075); } } last = a; });
  for (const n of ['pointerup', 'pointercancel']) bc.addEventListener(n, () => { sing = false; last = null; });
  $('#ring').onclick = () => { if (calm) { E = E > .3 ? 0 : .6; bt += .3; pb(); return; } auto = 3.2; };
  $('#snd').onclick = e => { wantSound = !wantSound; e.currentTarget.setAttribute('aria-pressed', wantSound); e.currentTarget.textContent = 'Sound is ' + (wantSound ? 'on' : 'off'); if (wantSound) sound(); if (ac) wantSound ? ac.resume() : setTimeout(() => wantSound || ac.suspend(), 500); vol(); };
  new ResizeObserver(() => { br = fit(bc, K, 1.5); pb(); }).observe(bc); br = fit(bc, K, 1.5); pb();
  if (!calm) new IntersectionObserver(([e]) => { near = e.isIntersecting; if (!near && out) out.gain.setTargetAtTime(0, ac.currentTime, .1); wake(); }).observe(bc);
}

/* ---- menus and links ---- */
const mb = $('#mbtn'), nav = $('#nav'), has = $('.has'), hb = $('button', has);
const menu = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; }, sub = o => { has.classList.toggle('open', o); hb.setAttribute('aria-expanded', o); };
mb.onclick = () => menu(!nav.classList.contains('open')); hb.onclick = () => sub(!has.classList.contains('open')); nav.addEventListener('click', e => { if (e.target.closest('a')) { menu(false); sub(false); } });
document.addEventListener('click', e => { if (e.target.closest('[data-x]')) e.preventDefault(); if (!e.target.closest('.has')) sub(false); });
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (has.classList.contains('open')) { sub(false); hb.focus(); } else if (nav.classList.contains('open')) { menu(false); mb.focus(); } });
})();
