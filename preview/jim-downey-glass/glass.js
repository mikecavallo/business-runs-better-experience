// The torch. Five glass rods, one flame. Drawn with analytic shapes (no 3D library).
(() => {
const $ = s => document.querySelector(s), hero = $('.hero'), cv = $('#gl'), btns = [...document.querySelectorAll('.rod')];
const RM = matchMedia('(prefers-reduced-motion: reduce)'), D = window.JDG;
const gl = cv.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
if (!gl) return;

const V = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const COMMON = `#version 300 es
precision highp float;precision highp sampler2DArray;
uniform vec2 R;uniform float S;uniform vec4 F;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
`;
// bench, slab and burner: painted once per size
const FB = COMMON + `
uniform vec4 K;
float bx(vec2 p,vec2 c,vec2 b,float r){vec2 q=abs(p-c)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
vec3 steel(float x,vec3 c){float s=.16+.62*exp(-pow((x+.42)/.2,2.))+.2*exp(-pow((x-.72)/.13,2.))+.12*exp(-pow((x-.1)/.5,2.));return c*s;}
void main(){vec2 p=vec2(gl_FragCoord.x,gl_FragCoord.y)/S;p.y=R.y-p.y;
 vec3 c=mix(vec3(.052,.058,.064),vec3(.098,.106,.114),smoothstep(0.,1.,p.y/R.y));
 c*=1.12-.5*smoothstep(.2,1.1,length((p-vec2(R.x*.62,R.y*.55))/R));
 c+=(ns(p*.9)-.5)*.012+(ns(p*.05)-.5)*.004;
 // graphite slab the rods rest on
 float d=bx(p,vec2(K.x+K.z*.5+30.,K.y+K.w*.5),vec2(K.z*.5+30.,K.w*.5),14.);
 c*=1.-.45*smoothstep(34.,0.,d-6.)*step(0.,d);
 vec3 s=vec3(.128,.137,.146)+(ns(p*vec2(.02,1.7))-.5)*.022+(ns(p*vec2(.5,.8))-.5)*.02;
 s+=.05*smoothstep(1.6,0.,abs(d+1.2));
 for(int i=0;i<5;i++){float fi=float(i);vec2 a=vec2(h1(vec2(fi,3.))*K.z,h1(vec2(fi,7.))*K.w)+K.xy;float g=h1(vec2(fi,1.))*3.14;vec2 q=p-a;float l=abs(q.x*sin(g)-q.y*cos(g)),t=abs(q.x*cos(g)+q.y*sin(g));s+=.035*smoothstep(.8,0.,l)*smoothstep(46.,10.,t);}
 c=mix(c,s,smoothstep(.7,-.7,d));
 // burner
 float w=F.w,x=(p.x-F.x),y=p.y-F.y;
 float h=smoothstep(.7,-.7,abs(x)-w-3.);if(y>-3.&&y<R.y){
  vec3 m=steel(x/(w+3.),vec3(.78,.82,.86));if(y<5.)m=mix(m,vec3(.36,.38,.4),.4);
  if(y>=34.){float ww=w-4.;h=smoothstep(.7,-.7,abs(x)-ww);m=steel(x/ww,vec3(.86,.63,.33))*(.85+.15*sin(y*1.3));}
  if(y>=62.){float ww=w*.5;h=smoothstep(.7,-.7,abs(x)-ww);m=steel(x/ww,vec3(.72,.76,.8));}
  m*=.55+.45*exp(-y/60.);c=mix(c,m,h*smoothstep(-3.,-2.,y));}
 o=vec4(pow(max(c,0.),vec3(.92)),1.);}`;
const FS = COMMON + `
uniform float T;uniform sampler2D bgT;uniform sampler2DArray ph;uniform vec4 rod[5];uniform vec4 st[5];uniform vec2 sq[5];uniform vec3 tint[5];uniform vec3 tin2[5];uniform int ord[5];uniform float rr;uniform vec3 fl;// flare power, flare y, warm light
vec3 bg(vec2 p){vec2 d=p-vec2(F.x,fl.y-20.);vec3 c=texture(bgT,vec2(p.x/R.x,1.-p.y/R.y)).rgb;
 float q=dot(d,d);return c*(1.+vec3(3.1,1.7,.65)*fl.z/(1.+q/26000.)+vec3(.25,.4,.9)*.55/(1.+q/9000.))+vec3(.075,.034,.008)*fl.z/(1.+q/60000.);}
vec3 bb(float h){return vec3(smoothstep(.02,.5,h)*1.25,smoothstep(.1,1.,h)*.86,smoothstep(.62,1.25,h)*.62);}
vec4 glass(int i,vec2 p,inout vec3 c){
 vec4 r=rod[i];float g=r.z,he=st[i].x,rv=st[i].y;vec2 e=p-r.xy;
 float hl=he>.02?90.+g:0.;
 if(e.x<-g*1.3-hl||abs(e.y)>max(g*1.3,rr)+hl+14.)return vec4(0);
 vec2 q=e/(1.+sq[i]);float lc=length(q),dc=lc-g,dr=e.x>0.?abs(e.y)-rr:length(e)-rr;
 float k=max((g-rr)*.42,.01),h=g<rr*1.04?0.:clamp(.5+.5*(dr-dc)/k,0.,1.),d=mix(dr,dc,h)-k*h*(1.-h);
 vec2 gr=mix(e.x>0.?vec2(0.,mix(sign(e.y),clamp(e.y/rr,-1.,1.),smoothstep(0.,.25,h))):e/max(length(e),.001),q/max(lc,.001),h);
 float w=mix(rr,g,h);float u=clamp(1.+d/w,0.,1.);vec2 n=gr*u;float nz=sqrt(max(1.-dot(n,n),0.));
 float heat=he*exp(-max(e.x-g*.4,0.)/(26.+g*.5));
 // shadow on the slab, halo in the air
 if(d>0.){float sh=smoothstep(16.,0.,(e.x>0.?abs(e.y-9.)-rr*.6:length(e-vec2(0.,9.))-rr*.6));if(st[i].z>.5)c*=1.-.5*sh;
  c+=bb(he*.9)*exp(-d/(16.+g*.22))*.42*he*exp(-max(e.x-g*.5,0.)/(20.+g*.45));}
 float a=smoothstep(.75/S,-.75/S,d);if(a<=0.)return vec4(0);
 vec3 back=bg(p-n*w*1.7);
 vec3 tn=mix(tint[i],tin2[i],smoothstep(.35,.65,.5+.5*sin(e.x*.05+asin(clamp(n.y,-1.,1.))*1.+float(i)*2.)*st[i].w)*(1.-smoothstep(0.,.12,h)));
 vec3 m=back*tn*1.2+tn*(.2+.95*exp(-pow((n.y-.52)/.26,2.)))*(.6+.4*nz);
 m+=vec3(1.,.98,.95)*(.85*exp(-pow((n.y+.6)/.085,2.))+.16*exp(-pow((n.y+.28)/.05,2.)));
 m*=.55+.45*smoothstep(1.,.82,u);
 if(g>rr*1.6){float l=clamp(lc/g,0.,1.),big=smoothstep(rr*1.7,rr*4.5,g)*h;
  vec3 N=vec3(q/g,sqrt(max(1.-l*l,0.)));vec3 rf=vec3(2.*N.z*N.xy,2.*N.z*N.z-1.);float ax=atan(rf.x,rf.z),ay=asin(clamp(rf.y,-1.,1.));
  float l4=l*l*l*l;vec2 uv=.5+.5*N.xy*(.8+.19*l4);vec3 P=texture(ph,vec3(uv,float(i))).rgb;
  vec3 wall=bg(p-N.xy*g*.62)*1.25+tn*.05;
  vec3 G=mix(wall,P*(1.-.3*l4*l*l),rv*smoothstep(.985,.945,l));
  float win=smoothstep(.03,-.03,abs(ax+1.0)-.3)*smoothstep(.03,-.03,abs(ay+.78)-.24);win*=1.-.75*smoothstep(.035,.015,abs(ax+1.0));win*=1.-.75*smoothstep(.03,.012,abs(ay+.78));
  float win2=smoothstep(.05,-.05,abs(ax-1.25)-.16)*smoothstep(.08,-.08,abs(ay-.62)-.3);
  G+=vec3(.96,.98,1.)*(win*.62+win2*.1);
  G+=vec3(.75,.85,.92)*(.55*pow(1.-N.z,3.5)*smoothstep(1.,.96,l)+.5*exp(-pow((l-.972)/.012,2.))*(.35+.65*smoothstep(.2,-.9,N.y+N.x*.4)));
  vec2 fd=normalize(F.xy-vec2(0.,F.z*.55)-r.xy);float along=dot(N.xy,fd),ac=dot(N.xy,vec2(-fd.y,fd.x));
  G+=mix(vec3(.35,.5,1.)*.5,vec3(1.,.62,.2)*1.2,min(fl.z,1.))*exp(-pow((along-.86)/.05,2.)-pow(ac/.17,2.))*.75;
  vec3 em=bb(he)*(.74+.5*l4);G=mix(G,em,smoothstep(.03,.7,he)*(1.-.0*rv));
  m=mix(m,G,big);}
 float hh=smoothstep(.05,.55,heat);vec3 E=bb(heat)*(.72+.38*nz)+vec3(1.)*.18*exp(-pow((n.y+.6)/.1,2.));
 m=mix(m,E,hh*(1.-smoothstep(rr*1.7,rr*4.5,g)*h));
 c=mix(c,m,a);return vec4(m,a);}
vec3 flame(vec2 p){float v=(F.y-p.y)/F.z,x=p.x-F.x;if(v<-.03||v>1.75||abs(x)>F.w*5.)return vec3(0);
 float t=T;x+=(ns(vec2(v*2.6-t*2.1,t*.35))-.5)*F.w*.55*v+(ns(vec2(v*7.-t*4.6,3.))-.5)*F.w*.22*v;
 float w=F.w*(.82+.35*smoothstep(0.,.35,v))*(1.-.8*smoothstep(.3,1.08,v));
 float r=abs(x)/w;vec3 c=vec3(0);float up=smoothstep(-.01,.03,v)*(1.-smoothstep(.45,1.06,v));
 c+=(vec3(.1,.19,.72)*smoothstep(1.,.1,r)+vec3(.16,.3,.95)*.8*exp(-pow((r-.8)/.22,2.)))*up*.95;
 float cx=clamp(x/F.w,-1.,1.);float cell=(fract((cx*.5+.5)*5.)-.5)*2.;float ch=.15*(1.+.05*sin(t*9.+floor((cx*.5+.5)*5.)*2.));
 float cn=1.-abs(cell);float k=v/ch;c+=vec3(.5,.86,1.)*smoothstep(0.,.28,cn-k)*smoothstep(-.02,.02,v)*step(abs(x),F.w)*(.55+.6*exp(-pow((cn-k-.1)/.13,2.)));
 if(fl.x>.005){float y2=(fl.y+10.-p.y)/(F.z*(.62+.3*fl.x));float x2=p.x-F.x;x2+=(ns(vec2(y2*2.4-t*2.8,7.+t*.5))-.5)*F.w*1.5*max(y2,0.)+(ns(vec2(y2*6.-t*6.,11.))-.5)*F.w*.55*max(y2,0.);
  float w2=F.w*(1.25+.2*sin(y2*3.))*(1.-.86*smoothstep(.12,1.05,y2))*(.55+.45*fl.x);float r2=abs(x2)/max(w2,1.);
  float s=smoothstep(1.,.0,r2)*smoothstep(-.18,.08,y2)*(1.-smoothstep(.5,1.05,y2));
  c*=1.-.8*s*fl.x;c+=(vec3(1.05,.5,.08)*s+vec3(1.,.82,.36)*s*s*1.25)*fl.x;}
 return c;}
void main(){vec2 p=vec2(gl_FragCoord.x,gl_FragCoord.y)/S;p.y=R.y-p.y;vec3 c=bg(p);
 for(int k=0;k<5;k++)glass(ord[k],p,c);
 c+=flame(p);c+=(h1(gl_FragCoord.xy)-.5)/190.;
 o=vec4(1.-exp(-max(c,0.)*1.0)*(1.-.0),1.);o.rgb=mix(max(c,0.),o.rgb*1.35,smoothstep(.75,1.5,max(c.r,max(c.g,c.b))));}`;

const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, 35713)) throw Error(gl.getShaderInfoLog(x)); return x; };
const prog = f => { const p = gl.createProgram(); gl.attachShader(p, sh(35633, V)); gl.attachShader(p, sh(35632, f)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, 35718); i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a.replace('[0]', '')] = gl.getUniformLocation(p, a); } return { p, u }; };
const PB = prog(FB), PM = prog(FS);
gl.bindBuffer(34962, gl.createBuffer()); gl.bufferData(34962, new Float32Array([-1, -1, 3, -1, -1, 3]), 35044); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, 5126, false, 0, 0);
const bgT = gl.createTexture(), fbo = gl.createFramebuffer(), ph = gl.createTexture(), N = 640;
gl.activeTexture(33985); gl.bindTexture(35866, ph); gl.texStorage3D(35866, 10, 32856, N, N, 5);
gl.texParameteri(35866, 10241, 9987); gl.texParameteri(35866, 10242, 33071); gl.texParameteri(35866, 10243, 33071);
gl.activeTexture(33984);

// ---- state ----
const rods = D.pieces.map((d, i) => ({ i, m: 'rack', x: 0, y: 0, g: 10, vx: 0, vy: 0, vg: 0, h: 0, rv: 0, qx: 0, qy: 0, wx: 0, wy: 0, ready: false }));
const P = { W: 0, H: 0, rr: 10, F: [0, 0, 300, 24], G: [0, 0, 150], K: [0, 0, 0, 0] };
let S = 1, scaleQ = 1, order = [0, 1, 2, 3, 4], act = -1, flare = 0, light = 0, T = 3, on = true, raf = 0, last = 0, calm = 0, slow = 0, dirty = true, drag = null;
const rackX = r => P.K[0] + (r.i % 2 ? 8 : 0) - 26, tint = c => c.map(x => Math.pow(x / 255, 1.5));

function layout() {
  const h = hero.getBoundingClientRect(), b = s => { const r = $(s).getBoundingClientRect(); return [r.left - h.left, r.top - h.top, r.width, r.height]; };
  P.W = h.width; P.H = h.height;
  const t = b('#torch'), g = b('#globe'), k = b('#rack');
  P.F = [t[0] + t[2] / 2, t[1] + t[3], t[3], t[2] / 2]; P.G = [g[0] + g[2] / 2, g[1] + g[3] / 2, g[2] / 2]; P.K = k;
  btns.forEach((e, i) => { const r = e.getBoundingClientRect(); rods[i].hy = r.top - h.top + r.height / 2; });
  P.rr = Math.min(12, k[3] / 5 * .24);
  size(); rods.forEach(r => { if (r.m === 'rack') { r.x = rackX(r); r.y = r.hy; r.g = P.rr; } else if (r.m === 'globe') { [r.x, r.y, r.g] = P.G; } r.vx = r.vy = r.vg = r.qx = r.qy = r.wx = r.wy = 0; });
  dirty = true; kick();
}
function size() {
  const cap = P.W < 700 ? 2 : 1.5, dpr = Math.min(devicePixelRatio || 1, cap) * scaleQ;
  const w = Math.round(P.W * dpr), hh = Math.round(P.H * dpr); S = w / P.W;
  if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
  gl.bindTexture(3553, bgT); gl.texImage2D(3553, 0, 32856, w, hh, 0, 6408, 5121, null);
  gl.texParameteri(3553, 10241, 9729); gl.texParameteri(3553, 10242, 33071); gl.texParameteri(3553, 10243, 33071);
  gl.bindFramebuffer(36160, fbo); gl.framebufferTexture2D(36160, 36064, 3553, bgT, 0); gl.viewport(0, 0, w, hh);
  gl.useProgram(PB.p); common(PB); gl.uniform4fv(PB.u.K, P.K); gl.disable(3089); gl.drawArrays(4, 0, 3); gl.bindFramebuffer(36160, null);
}
function common(p) { gl.uniform2f(p.u.R, P.W, P.H); gl.uniform1f(p.u.S, S); gl.uniform4fv(p.u.F, P.F); }

function draw(boxOnly) {
  gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(PM.p); common(PM); const u = PM.u;
  gl.uniform1f(u.T, T); gl.uniform1i(u.bgT, 0); gl.uniform1i(u.ph, 1); gl.uniform1f(u.rr, P.rr);
  const hot = rods.reduce((a, r) => r.h > a.h ? r : a, rods[0]);
  gl.uniform3f(u.fl, flare, P.F[1] - P.F[2] * .62, light);
  const a = [], b = [], c = [], d = [], e = [];
  rods.forEach((r, i) => { a.push(r.x, r.y, r.g, 0); b.push(r.h, r.rv, r.m === 'rack' && Math.abs(r.y - r.hy) < 6 ? 1 : 0, D.pieces[i].twist); c.push(r.qx, r.qy); d.push(...tint(D.pieces[i].a)); e.push(...tint(D.pieces[i].b)); });
  gl.uniform4fv(u.rod, a); gl.uniform4fv(u.st, b); gl.uniform2fv(u.sq, c); gl.uniform3fv(u.tint, d); gl.uniform3fv(u.tin2, e); gl.uniform1iv(u.ord, order);
  if (boxOnly) { const [x, y, H, w] = P.F; gl.enable(3089); gl.scissor((x - w * 3) * S, (P.H - y - 6) * S, w * 6 * S, H * 1.15 * S); } else gl.disable(3089);
  gl.drawArrays(4, 0, 3); window.__draws = (window.__draws || 0) + 1;
}

// ---- movement ----
const spr = (r, k, v, to, s, z, dt) => { r[v] += ((to - r[k]) * s - r[v] * z) * dt; r[k] += r[v] * dt; };
const inFlame = r => Math.abs(r.x - P.F[0]) < P.F[3] * 2 && r.y < P.F[1] - 10 && r.y > P.F[1] - P.F[2] * 1.1;
function step(dt) {
  let moving = false, fw = 0;
  for (const r of rods) {
    let tx, ty, tg, s = 90, z = 17; const ox = r.vx, oy = r.vy;
    if (r.m === 'rack') { tx = rackX(r) - (r.hov ? 14 : 0); ty = r.hy; tg = P.rr; }
    if (r.m === 'flame') { tx = P.F[0] + 4; ty = P.F[1] - P.F[2] * .64; tg = P.rr + r.h * P.rr * 2.5; s = 130; z = 21; }
    if (r.m === 'drag') { tx = drag.x; ty = drag.y; tg = P.rr + r.h * P.rr * 2.5; s = 420; z = 38; }
    if (r.m === 'globe') { [tx, ty, tg] = P.G; if (r.pull) { tx += r.pull[0]; ty += r.pull[1]; s = 300; z = 30; } }
    spr(r, 'x', 'vx', tx, s, z, dt); spr(r, 'y', 'vy', ty, s, z, dt); spr(r, 'g', 'vg', tg, r.m === 'globe' ? 62 : 80, r.m === 'globe' ? 10.5 : 17, dt); r.g = Math.max(P.rr * .9, r.g);
    const f = inFlame(r) && r.m !== 'globe'; if (f) fw = 1;
    r.h += f ? dt / 1.05 : -dt * (r.m === 'globe' ? .85 : .8); r.h = Math.min(1, Math.max(0, r.h));
    const want = r.m === 'globe' && r.g > P.G[2] * .55 ? 1 : 0; r.rv += Math.max(-dt * 3, Math.min(dt * 1.5, want - r.rv));
    // the melt lags and wobbles like honey
    const soft = r.m === 'globe' ? .0000 + r.h * .00006 : r.h * .00012;
    r.wx += (-(r.vx - ox) / dt * soft * 1.2 - r.qx * 190 - r.wx * 9) * dt; r.wy += ((r.vy - oy) / dt * soft * 1.2 + r.h * (r.m === 'globe' ? 1 : 9) - r.qy * 190 - r.wy * 9) * dt;
    r.qx = Math.max(-.2, Math.min(.2, r.qx + r.wx * dt)); r.qy = Math.max(-.2, Math.min(.2, r.qy + r.wy * dt));
    if (r.m === 'flame' && r.h >= 1) open(r);
    if (Math.abs(r.vx) + Math.abs(r.vy) + Math.abs(r.vg) > .6 || r.h > 0 || Math.abs(want - r.rv) > .001 || Math.abs(tx - r.x) + Math.abs(ty - r.y) > .3 || Math.abs(r.qx) + Math.abs(r.qy) > .0008 || r.m === 'drag' || r.m === 'flame') moving = true;
  }
  const hot = Math.max(...rods.map(r => inFlame(r) && r.m !== 'globe' ? .35 + .65 * r.h : 0));
  flare += (hot - flare) * Math.min(1, dt * (hot > flare ? 5 : 2.6)); if (flare < .004) flare = 0;
  const wl = Math.max(flare, ...rods.map(r => r.h * .55)); light += (wl - light) * Math.min(1, dt * 7); if (light < .004) light = 0;
  hero.style.setProperty('--lit', light.toFixed(3));
  return moving || flare > 0 || light > 0;
}
function frame(t) {
  raf = 0; if (!on) return; const dt = Math.min(.034, Math.max(.004, (t - last) / 1000)), gap = t - last; last = t;
  let mv = false; for (let i = 0; i < 2; i++) mv = step(dt / 2) || mv;
  if (mv) { calm = 0; T += dt; draw(false); dirty = false;
    // weak graphics chip: draw fewer pixels while things move, sharpen at rest
    if (gap > 30 && gap < 400) slow++; else slow = Math.max(0, slow - 1);
    if (slow > 10 && scaleQ > .5) { scaleQ = Math.max(.5, scaleQ - .17); slow = 0; size(); draw(false); }
    raf = requestAnimationFrame(frame); return; }
  if (dirty || calm === 0) { if (scaleQ < 1) { const q = scaleQ; scaleQ = 1; size(); draw(false); scaleQ = q; } else draw(false); dirty = false; }
  // at rest only the flame moves, in its own small box, and it settles after a while
  calm += dt; if (RM.matches || calm > 14) return;
  T += dt * Math.min(1, (14 - calm) / 3); if ((frame.n = (frame.n || 0) + 1) % 2) draw(true); raf = requestAnimationFrame(frame);
}
function kick() { if (P.W && !raf && on && !document.hidden) { last = performance.now(); if (calm > 0 && scaleQ < 1) size(); calm = 0; raf = requestAnimationFrame(frame); } }

function open(r) { rods.forEach(o => { if (o !== r && o.m === 'globe') o.m = 'rack'; }); r.m = 'globe'; act = r.i; order = [...order.filter(i => i !== r.i), r.i]; D.show(r.i); }
function melt(i) {
  const r = rods[i]; if (r.m === 'globe') { r.wx += 2.4; r.wy -= 2; r.vg += 160; kick(); return; }
  rods.forEach(o => { if (o !== r && o.m !== 'rack') o.m = 'rack'; }); order = [...order.filter(k => k !== i), i]; D.wait(i);
  if (RM.matches) { r.m = 'globe'; Object.assign(r, { h: 0, rv: 1, x: P.G[0], y: P.G[1], g: P.G[2] }); rods.forEach(o => { if (o !== r) Object.assign(o, { m: 'rack', h: 0, rv: 0, g: P.rr, x: rackX(o), y: o.hy }); }); act = i; dirty = true; D.show(i); }
  else r.m = 'flame';
  kick();
}
btns.forEach((e, i) => {
  const r = rods[i]; let sx, sy, moved, id = null;
  e.addEventListener('pointerenter', v => { if (v.pointerType === 'mouse') { r.hov = 1; kick(); } }); e.addEventListener('pointerleave', () => { r.hov = 0; kick(); });
  e.addEventListener('pointerdown', v => { if (v.button || RM.matches || r.m === 'globe') return; id = v.pointerId; sx = v.clientX; sy = v.clientY; moved = false; });
  e.addEventListener('pointermove', v => { if (id !== v.pointerId) return; const dx = v.clientX - sx, dy = v.clientY - sy;
    if (!moved && Math.hypot(dx, dy) > 8) { moved = true; try { e.setPointerCapture(id); } catch {} order = [...order.filter(k => k !== i), i]; drag = { ox: rackX(r), oy: r.hy }; r.m = 'drag'; hero.classList.add('drag'); D.wait(i); }
    if (moved) { drag.x = Math.max(P.rr * 3, Math.min(P.W - 60, drag.ox + dx)); drag.y = Math.max(60, Math.min(P.H - 16, drag.oy + dy)); kick(); } });
  const up = v => { if (id !== v.pointerId) return; id = null; if (!moved) return; hero.classList.remove('drag');
    if (r.m === 'drag') { if (inFlame(r) || r.h > .55) { r.m = r.h >= .55 ? 'globe' : 'flame'; if (r.m === 'globe') open(r); } else { r.m = 'rack'; D.show(act); } } kick(); setTimeout(() => moved = false, 0); };
  e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up);
  e.addEventListener('click', v => { if (moved) return; melt(i); });
});
// the finished globe can be pulled; it swings back on its rod
const gb = $('#globe'); let gp = null;
gb.addEventListener('pointerdown', v => { if (act < 0 || RM.matches || v.button) return; gp = [v.clientX, v.clientY, v.pointerId]; gb.setPointerCapture(v.pointerId); });
gb.addEventListener('pointermove', v => { if (!gp) return; const k = 1 / (1 + Math.hypot(v.clientX - gp[0], v.clientY - gp[1]) / 90); rods[act].pull = [(v.clientX - gp[0]) * k, (v.clientY - gp[1]) * k]; kick(); });
for (const n of ['pointerup', 'pointercancel']) gb.addEventListener(n, () => { if (gp) { gp = null; rods[act].pull = null; kick(); } });

new IntersectionObserver(e => { on = e[0].isIntersecting; if (on) kick(); }, { rootMargin: '-12% 0px' }).observe(cv);
document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { if (Math.abs(hero.clientWidth - P.W) > 1 || Math.abs(hero.clientHeight - P.H) > 1) layout(); }, 60); }).observe(hero);
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); on = false; document.documentElement.classList.remove('gl'); });

const load = i => new Promise(ok => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, N, N); gl.activeTexture(33985); gl.texSubImage3D(35866, 0, 0, 0, i, N, N, 1, 6408, 5121, c); gl.generateMipmap(35866); gl.activeTexture(33984); dirty = true; kick(); ok(); }; im.onerror = ok; im.src = D.pieces[i].src; });
document.documentElement.classList.add('gl');
document.fonts.ready.then(async () => { layout(); await load(0); melt(0); for (let i = 1; i < 5; i++) load(i); });
window.__rods = rods;
})();
