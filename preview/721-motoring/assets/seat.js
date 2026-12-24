/* A seat cushion you sew. Flat vinyl over foam, chalk lines, a presser foot. Each seam pulls the vinyl down and the foam rises around it. */
(function () {
  var cv = document.getElementById('seat'), gl = cv.getContext('webgl2', { antialias: false, alpha: false });
  var API = window.Seat = { ok: !!gl, onrow: null }; if (!gl) { document.documentElement.classList.add('nogl'); return; }
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, N = 12;
  var FS = `#version 300 es
precision highp float;out vec4 o;uniform vec2 R,C,B,L;uniform float S,Q,K;uniform vec3 H,W,G;uniform vec4 E[12];uniform float P[12];uniform vec4 F;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float face(vec2 p){p.y-=.030*cos(p.x*1.5)*clamp(p.y/B.y,-1.6,1.);p.x/=1.-.085*(p.y/B.y);return box(p,B,.17);}
float puff(float x){x=clamp(x,0.,1.);return sqrt(max(0.,1.-(1.-x)*(1.-x)));}
float ease(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}
// height of the top face, in seat units
float hgt(vec2 p){
  float b=face(p),w=.020;float tb=w*w-(b+w)*(b+w);float tube=tb>0.?.030+sqrt(tb)*1.5:0.;if(b>-w*1.2)return max(tube,.0);
  float e=puff((B.x*(1.-.085*(p.y/B.y))-abs(p.x)-w)/.34)*puff((B.y-abs(p.y)-w)/.34);float hh=.012+.105*e;float m=1.,k=0.;
  for(int i=0;i<12;i++){if(P[i]<=0.)continue;vec2 A=E[i].xy,D=E[i].zw-A;float l=length(D);D/=l;vec2 q=p-A;float t=dot(q,D),c=clamp(t,0.,l*P[i]);float d=length(q-D*c);
    m*=puff(d/S);
    float sd=dot(q,vec2(-D.y,D.x));k+=((n(vec2(t*21.,float(i)*7.+step(0.,sd)*3.))-.5)*.016+(n(vec2(t*52.,float(i)*3.))-.5)*.006)*exp(-d*24.)*smoothstep(0.,.02,d);}
  hh+=Q*.085*(m-1.)*mix(.45,1.,e)+Q*.034*m*e+k;
  hh+=.007*(n(p*vec2(4.,3.)+9.)-.5);
  return hh;}
vec3 tone(vec3 c){c=c*(1.02+c*.10)/(1.+c*.30);return pow(max(c,0.),vec3(1./2.2));}
void main(){
  vec2 px=gl_FragCoord.xy;px.y=R.y-px.y;vec2 p=(px-C)/K;p.y=-p.y;
  const float SK=.235;float b=face(p),px1=1./K,w=.020;vec3 g=pow(G,vec3(2.2)),wh=pow(W,vec3(2.2));
  float vg=length((px/R-vec2(.62,.40))*vec2(R.x/R.y,1.));vec3 c=g*(1.12-.36*smoothstep(.1,1.35,vg));
  // the skirt: the same outline, lowered; how far down it are we?
  vec2 sp=p+vec2(0.,SK);sp.x*=1.018;float sk=face(sp);float a=min(b,max(sk,p.y));
  float s1=face(p+vec2(-.050,SK+.12)),s2=face(p+vec2(-.010,SK+.030));c*=1.-.55*smoothstep(.24,-.14,s1);c*=1.-.62*smoothstep(.050,-.03,s2);
  vec3 l1=normalize(vec3(L.x-p.x*.25,L.y-p.y*.25,1.15));
  if(b>=0.&&sk<px1*1.5&&p.y<.2){
    float v=clamp(b/SK,0.,1.);float cx=p.x/(B.x*1.05);float side=sign(cx)*smoothstep(.80,1.,abs(cx));
    float bul=(v-.46)*1.5;float wr=(n(vec2(p.x*9.,v*2.+4.))-.5)*.35+(n(vec2(p.x*23.,v*3.))-.5)*.12;
    vec3 nn=normalize(vec3(side*1.5+wr*.45,-bul*.95-.42+wr*.25,.85));
    float df=max(dot(nn,l1),0.);float wrp=max((dot(nn,l1)+.5)/1.5,0.);vec3 hv=normalize(l1+vec3(0,0,1));
    float ao=smoothstep(-.02,.10,v)*.45+.55;ao*=mix(1.,.55,smoothstep(.72,1.,v));
    vec3 sc=wh*(.62*df+.42*wrp+.12)*ao+mix(g,vec3(1.),.15)*.10*smoothstep(.45,1.,v);sc+=pow(max(dot(nn,hv),0.),26.)*.16;
    // stitched hem under the welt
    float hy=abs(b-.050);float hs=(fract(p.x/.040)-.5)*.040;float hq=length(vec2(max(abs(hs)-.0125,0.),hy))/.0046;sc*=1.-.30*exp(-hy*70.);sc=mix(sc,wh*.80,smoothstep(1.1,.7,hq)*(1.-abs(side)));
    c=mix(c,sc,smoothstep(px1*1.2,-px1*1.2,sk));
  }
  if(b<px1*1.5){
    float ep=max(px1*1.3,.0030);
    vec2 gr=vec2(hgt(p+vec2(ep,0))-hgt(p-vec2(ep,0)),hgt(p+vec2(0,ep))-hgt(p-vec2(0,ep)))/(2.*ep);
    bool ins=b<-w*2.;vec2 gp=p*150.;float g0=n(gp)+.5*n(gp*2.03);vec2 gn=vec2(n(gp+vec2(.6,0))+.5*n(gp*2.03+vec2(1.2,0))-g0,n(gp+vec2(0,.6))+.5*n(gp*2.03+vec2(0,1.2))-g0);
    vec3 nn=normalize(vec3(-gr*(ins?1.:.42)-gn*.075*float(ins),1.));vec3 V=vec3(0,0,1);
    vec3 alb=pow(ins?H:W,vec3(2.2));
    float df=max(dot(nn,l1),0.);float wrp=max((dot(nn,l1)+.35)/1.35,0.);float fill=.5+.5*dot(nn,normalize(vec3(-L.x,-.55,.6)));
    vec3 hv=normalize(l1+V);float nh=max(dot(nn,hv),0.);
    vec3 r=reflect(-V,nn);float sb=smoothstep(.34,.0,abs(r.y-.62-.12*L.y))*smoothstep(1.15,.2,abs(r.x-L.x*.5));float rim=pow(1.-nn.z,2.5);
    float ao=1.;if(ins)for(int i=0;i<12;i++){if(P[i]<=0.)continue;vec2 A=E[i].xy,D=E[i].zw-A;float l=length(D);D/=l;vec2 q=p-A;float t=clamp(dot(q,D),0.,l*P[i]);float d=length(q-D*t);ao*=1.-.66*exp(-d*26.)*Q;}
    ao*=ins?mix(.40,1.,smoothstep(0.,.085,-b-w*2.)):1.;ao*=1.-.16*smoothstep(.1,1.,length(p-vec2(L.x,L.y)*.35));
    c=alb*(1.10*wrp*df*.9+.30*wrp+(ins?.20:.42)*fill)*ao;if(!ins)c*=1.-.45*smoothstep(-w*1.5,-w*2.05,b);
    c+=vec3(1.,.97,.93)*(pow(nh,60.)*.10+sb*.20*(.80+.28*g0))*(ins?1.:.4)*ao;c+=alb*rim*.35;
    if(ins)for(int i=0;i<12;i++){vec2 A=E[i].xy,D=E[i].zw-A;float l=length(D);if(l<.001)continue;D/=l;vec2 q=p-A;float t=dot(q,D),sd=dot(q,vec2(-D.y,D.x)),d=abs(sd);float pr=l*P[i];
      if(t>pr&&t<l){float dust=n(p*150.)*.6+n(p*61.)*.4;float ch=smoothstep(.0105,.001,d+dust*.0052)*smoothstep(.20,.62,dust);c=mix(c,vec3(.90,.89,.86),ch*.62);}
      if(t>=0.&&t<pr){float sl=.040;float f=(fract(t/sl)-.5)*sl;float hl=sl*.33;float r0=.0052;vec2 z=vec2(max(abs(f)-hl,0.),d);float q0=length(z)/r0;
        c*=1.-.50*smoothstep(2.1,.8,length(vec2(max(abs(f-.001)-hl,0.),sd+.0035))/r0);
        float hole=length(vec2(abs(f)-sl*.5,d))/.0046;c*=1.-.8*smoothstep(1.25,.5,hole);
        if(q0<1.){float zz=sqrt(1.-q0*q0);vec3 th=wh*(.34+.66*zz)*(.86+.14*sin((f+sd*1.6)*1500.));c=mix(c,th,smoothstep(1.,.72,q0));}}}
    c=mix(wh*.62,c,smoothstep(px1*1.2,-px1*1.2,b));
  }
  // presser foot from above: two chrome toes, a bridge and the needle
  if(F.w>0.){vec2 d=p-F.xy;float cs=cos(F.z),sn=sin(F.z);vec2 q=vec2(cs*d.x+sn*d.y,-sn*d.x+cs*d.y);float k=1.75;q/=k;
    vec2 qs=q-vec2(.012,-.026)/k;float sh=min(box(vec2(qs.x-.004,abs(qs.y)-.030),vec2(.075,.021),.016),box(qs+vec2(.052,0),vec2(.026,.050),.016));c*=1.-.55*F.w*smoothstep(.030,-.012,sh);
    float toe=box(vec2(q.x-.004-.010*smoothstep(.02,.08,q.x),abs(q.y)-.030),vec2(.075,.021),.016);float br=box(q+vec2(.052,0),vec2(.026,.050),.016);float f=min(toe,br);
    float post=length(q+vec2(.052,0))-.021;
    float e=.010;float nx=clamp(1.+f/e,0.,1.);vec2 dir=vec2(q.x*.35,sign(q.y)*(abs(q.y)-.030));
    float band=.5+.5*sin(q.y*62.+q.x*14.+1.2);vec3 ch=mix(vec3(.20,.21,.23),vec3(.96,.97,1.),smoothstep(.25,.85,band));ch=mix(ch,vec3(1.),nx*step(q.y,0.)*.35);ch*=1.-.45*nx*step(0.,-q.y);ch=mix(ch,g*1.6,.10);
    c=mix(c,ch,smoothstep(px1,-px1,f*k)*F.w);
    float pr=clamp(-post/.021,0.,1.);vec3 pc=mix(vec3(.10),vec3(.95),smoothstep(.1,.9,.5+.5*sin(q.y*150.+2.)));pc=mix(pc,vec3(.04),smoothstep(.55,.6,pr));c=mix(c,pc,smoothstep(px1,-px1,post*k)*F.w);
    float nd=length(q-vec2(.004,0.))-.0058;c=mix(c,vec3(.95),smoothstep(px1,-px1,nd*k)*F.w);}
  o=vec4(tone(c)+(h1(px)-.5)/255.,1.);
}`;
  function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }
  var pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); gl.useProgram(pg);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  var U = {}; ['R', 'C', 'B', 'L', 'S', 'Q', 'K', 'H', 'W', 'G', 'E', 'P', 'F'].forEach(function (k) { U[k] = gl.getUniformLocation(pg, k); });
  var W = 1, H = 1, d = 1, box = { x: 0, y: 0, k: 300 }, B = [1.0, .66], I = [1.0, .66], segs = [], gap = .2, style = 'pleats';
  var foot = { x: 0, y: 0, a: 0, o: 0, tx: 0, ty: 0 }, hide = [.70, .07, .09], piping = [.95, .94, .92], page = [.70, .07, .09], to = { h: hide, w: piping, g: page }, light = [-.35, .75], lt = [-.35, .75], puff = 1, pv = 0, held = null, queue = false, seen = true, raf = 0, last = 0;

  function lay() {
    var y = I[1] - .052, i, wd = function (v) { return 1 - .085 * (v / B[1]) - .050; }; segs = [];
    if (style === 'pleats') { var n = 5; gap = 2 * I[1] / (n + 1); for (i = 1; i <= n; i++) { var yy = I[1] - gap * i; segs.push({ a: [-wd(yy), yy], b: [wd(yy), yy], p: 0, t: 0 }); } }
    else { var st = .44; gap = st * .72; [1, -1].forEach(function (s) { for (var k = -2; k <= 2; k++) { var c0 = k * st * 1.18, m = s * .78, pts = []; for (var x = -1; x <= 1; x += .004) { var Y = m * x + c0; if (Math.abs(Y) <= y && Math.abs(x) <= wd(Y)) pts.push([x, Y]); }
      if (pts.length > 60) { segs.push({ a: pts[0], b: pts[pts.length - 1], p: 0, t: 0 }); } } }); }
  }
  function count() { return segs.filter(function (s) { return s.t >= 1; }).length; }
  function tell() { if (API.onrow) API.onrow(count(), segs.length); }
  function done(s) { if (s.t < 1) { s.t = 1; tell(); if (count() === segs.length) pv = calm ? 0 : 2.6; } }
  function size() { var r = cv.getBoundingClientRect(); if (!r.width) return; W = r.width; H = r.height; d = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.round(W * d); cv.height = Math.round(H * d); gl.viewport(0, 0, cv.width, cv.height);
    var s = document.getElementById('spot').getBoundingClientRect(); box.x = s.left - r.left + s.width / 2; box.y = s.top - r.top + s.height / 2; box.k = Math.min(s.width / 2.16, s.height / 1.60); box.y -= box.k * .115; wake(); }
  function mix(a, b, e) { return a.map(function (v, i) { return v + (b[i] - v) * e; }); }
  function frame(t) {
    raf = 0; if (!seen) return; var dt = Math.min(.05, (t - last) / 1000 || .016), busy = false, i, s; last = t;
    if (queue && !held) { s = segs.filter(function (z) { return z.t < 1; })[0]; if (!s) queue = false; else { held = s; s.auto = true; } }
    for (i = 0; i < segs.length; i++) { s = segs[i]; if (s.auto) { s.t = Math.min(s.stop || 1, s.t + dt * (queue ? 2.1 : .8)); if (s.t >= (s.stop || 1)) { s.auto = false; if (held === s) held = null; if (!s.stop) { s.t = .999; done(s); } s.stop = 0; } }
      if (Math.abs(s.t - s.p) > .0005) { var v = Math.min(1, dt * 16) * (s.t - s.p), mx = dt * 3.4; s.p += Math.max(-mx, Math.min(mx, v)); busy = true; } else s.p = s.t; if (s.auto) busy = true; }
    s = held || foot.s; if (s) { foot.s = s; var dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1]; foot.tx = s.a[0] + dx * s.p; foot.ty = s.a[1] + dy * s.p; foot.a = Math.atan2(dy, dx); }
    var e = 1 - Math.exp(-(held ? 40 : 12) * dt); foot.x += (foot.tx - foot.x) * e; foot.y += (foot.ty - foot.y) * e; if (Math.abs(foot.tx - foot.x) + Math.abs(foot.ty - foot.y) > .001) busy = true;
    var wo = count() === segs.length && !held ? 0 : 1; foot.o += (wo - foot.o) * Math.min(1, dt * 7); if (Math.abs(wo - foot.o) > .01) busy = true; else foot.o = wo;
    pv += ((1 - puff) * 160 - pv * 13) * dt; puff += pv * dt; if (Math.abs(1 - puff) + Math.abs(pv) > .004) busy = true; else { puff = 1; pv = 0; }
    var ec = 1 - Math.exp(-7 * dt); hide = mix(hide, to.h, ec); piping = mix(piping, to.w, ec); page = mix(page, to.g, ec); light = mix(light, lt, 1 - Math.exp(-5 * dt)); if (Math.abs(hide[0] - to.h[0]) + Math.abs(hide[2] - to.h[2]) + Math.abs(page[0] - to.g[0]) + Math.abs(page[2] - to.g[2]) + Math.abs(light[0] - lt[0]) + Math.abs(light[1] - lt[1]) > .004) busy = true;
    draw(); if (busy || held || queue) raf = requestAnimationFrame(frame);
  }
  function draw() { var E = new Float32Array(N * 4), P = new Float32Array(N); segs.forEach(function (s, i) { E.set([s.a[0], s.a[1], s.b[0], s.b[1]], i * 4); P[i] = s.p; });
    gl.uniform2f(U.R, cv.width, cv.height); gl.uniform2f(U.C, box.x * d, box.y * d); gl.uniform1f(U.K, box.k * d); gl.uniform2fv(U.B, B); gl.uniform2fv(U.L, light); gl.uniform1f(U.S, style === 'pleats' ? gap * .62 : gap * .60); gl.uniform1f(U.Q, puff); gl.uniform3fv(U.H, hide); gl.uniform3fv(U.W, piping); gl.uniform3fv(U.G, page); gl.uniform4fv(U.E, E); gl.uniform1fv(U.P, P); gl.uniform4f(U.F, foot.x, foot.y, foot.a, foot.o); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function wake() { if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function flip(s) { var a = s.a; s.a = s.b; s.b = a; }
  function at(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left - box.x) / box.k, -(e.clientY - r.top - box.y) / box.k]; }
  function along(s, q) { var dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], l = dx * dx + dy * dy, t = ((q[0] - s.a[0]) * dx + (q[1] - s.a[1]) * dy) / l, c = Math.max(0, Math.min(1, t)); return { t: t, d: Math.hypot(q[0] - s.a[0] - dx * c, q[1] - s.a[1] - dy * c) }; }
  function pick(q) { var best = null, bd = 9; segs.forEach(function (s) { if (s.t >= 1) return; var w = along(s, q).d; if (w < bd) { bd = w; best = s; } }); return bd < .34 ? best : null; }
  function follow(q) { var s = held; if (!s) return; s.t = Math.max(s.t, Math.min(1, along(s, q).t * 1.03)); if (s.t >= .97) { s.t = .999; done(s); held = pick(q); if (held) start(held, q); } }
  function start(s, q) { if (s.p < .02 && along(s, q).t > .5) flip(s); foot.s = s; }
  API.hide = function (h, w, g) { to = { h: h, w: w, g: g }; if (calm) { hide = h; piping = w; page = g; } wake(); };
  API.style = function (n) { style = n; held = null; queue = false; foot.s = null; lay(); foot.s = segs[0]; tell(); if (calm) { wake(); return; } segs[0].stop = .4; segs[0].auto = true; wake(); };
  API.rest = function () { held = null; if (calm) { segs.forEach(function (s) { s.p = s.t = 1; }); tell(); wake(); return; } segs.forEach(function (s) { s.auto = false; s.stop = 0; }); queue = true; wake(); };
  API.unpick = function () { queue = false; held = null; segs.forEach(function (s) { s.t = 0; s.auto = false; }); foot.s = segs[0]; tell(); wake(); };
  API.step = function (k) { queue = false; var s = segs.filter(function (z) { return z.t < 1; })[0]; if (!s) return; s.auto = false; s.stop = 0; foot.s = s; if (k) s.t = Math.min(1, s.t + k); else s.t = 1; if (s.t >= .97) { s.t = .999; done(s); } wake(); };
  cv.addEventListener('pointerdown', function (e) { if (!e.isPrimary || e.button) return; var q = at(e); if (Math.abs(q[0]) > B[0] || Math.abs(q[1]) > B[1]) return; queue = false; segs.forEach(function (s) { s.auto = false; s.stop = 0; }); held = pick(q); if (!held) return; start(held, q); cv.setPointerCapture(e.pointerId); cv.classList.add('on'); follow(q); wake(); });
  cv.addEventListener('pointermove', function (e) { var q = at(e); if (e.pointerType === 'mouse') lt = [Math.max(-.9, Math.min(.9, q[0] * .45 - .1)), .55 + Math.max(-.3, Math.min(.35, q[1] * .3))]; cv.style.cursor = Math.abs(q[0]) < B[0] && Math.abs(q[1]) < B[1] ? (cv.classList.contains('on') ? 'grabbing' : 'grab') : 'default'; if (cv.classList.contains('on')) follow(q); wake(); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { cv.addEventListener(n, function () { if (cv.classList.contains('on')) { held = null; cv.classList.remove('on'); wake(); } }); });
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) wake(); }).observe(cv); new ResizeObserver(size).observe(cv);
  lay(); size(); foot.s = segs[0]; foot.x = segs[0].a[0]; foot.y = segs[0].a[1]; foot.o = 1;
  if (!calm) setTimeout(function () { if (!held && !count()) { segs[0].stop = .42; segs[0].auto = true; wake(); } }, 700); else { segs[0].t = segs[0].p = .42; wake(); }
})();
