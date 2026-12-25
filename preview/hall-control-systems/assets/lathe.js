(()=>{"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia("(prefers-reduced-motion:reduce)").matches,phone=matchMedia("(max-width:820px)"),hq=/hq/.test(location.search);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
/* matrices, column major */
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
const look=(e,t)=>{const z=norm(sub(e,t)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])};
const persp=(f,a,sx,sy)=>{const n=.5,r=80,k=1/Math.tan(f/2);return new Float32Array([k/a,0,0,0,0,k,0,0,-sx,-sy,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])};
const place=(x,y,z,r=0)=>{const c=Math.cos(r),s=Math.sin(r);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,x,y,z,1])};
const hex=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);
const M=(h,m)=>[...hex(h),m],K={green:M("#3f7565",.12),dark:M("#234a40",.12),steel:M("#b9c3c4",.9),chrome:M("#dfe6e6",1),iron:M("#4b5757",.55),black:M("#1b2423",.2),brass:M("#c79a4b",.9),red:M("#c43a2c",.15),hose:M("#2f8a5b",.15),wall:M("#24564a",0),amber:M("#ffb23e",.1),cream:M("#e6ece4",.1)};
/* shapes: position 3, normal 3, colour 3, metal 1 */
class Geo{constructor(){this.a=[]}
 tri(p,q,r,c,n,n2,n3){const f=n||norm(cross(sub(q,p),sub(r,p)));this.a.push(...p,...f,...c,...q,...(n2||f),...c,...r,...(n3||f),...c)}
 quad(p,q,r,s,c){this.tri(p,q,r,c);this.tri(p,r,s,c)}
 box(x,y,z,w,h,d,c,b=.04){w/=2;h/=2;d/=2;b=Math.min(b,w*.5,h*.5,d*.5);const S=[-1,1];for(const[A,B,D]of[[0,1,2],[1,2,0],[2,0,1]]){const H=[w,h,d];for(const s of S){const P=(u,v,o)=>{const q=[0,0,0];q[A]=s*(H[A]-o);q[B]=u*(H[B]-b);q[D]=v*(H[D]-b);return[q[0]+x,q[1]+y,q[2]+z]};const v=[P(-1,-1,0),P(1,-1,0),P(1,1,0),P(-1,1,0)];s>0?this.quad(...v,c):this.quad(v[3],v[2],v[1],v[0],c)}
  for(const s of S)for(const t of S){const e=(k,on)=>{const q=[0,0,0];q[D]=k*(H[D]-b);q[A]=s*(on?H[A]:H[A]-b);q[B]=t*(on?H[B]-b:H[B]);return[q[0]+x,q[1]+y,q[2]+z]};const v=[e(-1,1),e(-1,0),e(1,0),e(1,1)];s*t>0?this.quad(...v,c):this.quad(v[3],v[2],v[1],v[0],c)}}return this}
 /* lathe-turned part about the x axis: list of [x, radius] */
 turn(L,c,y=0,z=0,n=40){for(let i=0;i<L.length-1;i++){const[x0,r0]=L[i],[x1,r1]=L[i+1],l=Math.hypot(x1-x0,r1-r0)||1,nx=-(r1-r0)/l,nr=(x1-x0)/l;for(let k=0;k<n;k++){const a=k/n*6.2832,b=(k+1)/n*6.2832,P=(X,R,t)=>[X,y+Math.cos(t)*R,z+Math.sin(t)*R],N=t=>[nx,Math.cos(t)*nr,Math.sin(t)*nr],p=P(x0,r0,a),q=P(x0,r0,b),r=P(x1,r1,b),s=P(x1,r1,a);this.tri(p,q,r,c,N(a),N(b),N(b));this.tri(p,r,s,c,N(a),N(b),N(a))}}return this}
 tube(P,w,c,n=10){const pts=[];for(let i=0;i<=22;i++){const t=i/22*(P.length-1),k=Math.min(P.length-2,t|0),f=t-k,g=j=>P[cl(j,0,P.length-1)];pts.push([0,1,2].map(d=>{const a=g(k-1)[d],b=g(k)[d],e=g(k+1)[d],h=g(k+2)[d];return .5*(2*b+(e-a)*f+(2*a-5*b+4*e-h)*f*f+(3*b-a-3*e+h)*f*f*f)}))}let u=null;const R=pts.map((p,i)=>{const d=norm(sub(pts[Math.min(i+1,22)],pts[Math.max(i-1,0)]));u=norm(cross(d,u?cross(u,d):Math.abs(d[1])>.9?[1,0,0]:[0,1,0]));const v=cross(d,u);return Array.from({length:n+1},(_,k)=>{const a=k/n*6.2832,N=[0,1,2].map(j=>u[j]*Math.cos(a)+v[j]*Math.sin(a));return[p.map((m,j)=>m+N[j]*w),N]})});for(let i=0;i<22;i++)for(let k=0;k<n;k++){const a=R[i][k],b=R[i][k+1],e=R[i+1][k+1],f=R[i+1][k];this.tri(a[0],b[0],e[0],c,a[1],b[1],e[1]);this.tri(a[0],e[0],f[0],c,a[1],e[1],f[1])}return this}}
const chuck=()=>{const b=new Geo;b.turn([[-.95,.02],[-.95,.7],[-.62,.78],[-.6,1.12],[-.52,1.18],[-.06,1.18],[0,1.12],[0,.5]],K.steel,0,0,56);b.turn([[-.45,1.185],[-.42,1.2],[-.16,1.2],[-.13,1.185]],K.iron,0,0,56);return b.a};
const jaws=()=>{const o=[];for(let j=0;j<3;j++){const b=new Geo,a=j*2.0944;b.box(.16,.86,0,.4,.52,.34,K.chrome,.03).box(.36,.62,0,.52,.24,.24,K.steel,.03).box(.02,1.0,0,.12,.2,.5,K.iron,.02);const c=Math.cos(a),s=Math.sin(a);for(let i=0;i<b.a.length;i+=10){for(const k of[1,4]){const y=b.a[i+k],z=b.a[i+k+1];b.a[i+k]=y*c-z*s;b.a[i+k+1]=y*s+z*c}}for(const v of b.a)o.push(v)}return o};
const flip=a=>{const o=[];for(let i=0;i<a.length;i+=30)for(const k of[0,20,10]){const v=a.slice(i+k,i+k+10);v[0]*=-1;v[3]*=-1;o.push(...v)}return o};
const HOT=`vec3 bb(float T){float t=clamp((T-.22)/1.0,0.,1.);return vec3(smoothstep(0.,.38,t),smoothstep(.14,.8,t)*.8,smoothstep(.45,1.15,t)*.62)*(t*t*2.3+t*.3);}
vec3 env(vec3 d){vec3 c=mix(vec3(.05,.11,.1),vec3(.32,.46,.42),smoothstep(-.5,.9,d.y));float a=smoothstep(.66,.72,d.y)*smoothstep(.98,.9,d.y);c+=vec3(1.,.98,.92)*a*2.2*smoothstep(.75,.6,abs(d.x));c+=vec3(.8,.95,.95)*smoothstep(.12,.2,d.y)*smoothstep(.42,.34,d.y)*smoothstep(.2,.5,d.z)*.9;return c;}`;
const V1=`#version 300 es
precision highp float;layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec4 c;uniform mat4 M,VP,LP;out vec3 N,W;out vec4 C,S;void main(){vec4 w=M*vec4(p,1.);W=w.xyz;N=mat3(M)*n;C=c;S=LP*w;gl_Position=VP*w;}`;
const F1=`#version 300 es
precision highp float;in vec3 N,W;in vec4 C,S;out vec4 o;uniform highp sampler2DShadow sh;uniform vec3 eye,key;uniform vec4 hot;uniform float flame,tx,span,on;
${HOT}
float shade(){vec3 q=S.xyz/S.w*.5+.5;if(any(lessThan(q.xy,vec2(0.)))||any(greaterThan(q.xy,vec2(1.))))return 1.;float s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(sh,vec3(q.xy+vec2(i,j)/1536.,q.z-.0016));return s/9.;}
void main(){vec3 n=normalize(N),v=normalize(eye-W);if(dot(n,v)<0.)n=-n;float m=C.a;vec3 k=C.rgb;float nl=max(dot(n,key),0.)*shade();vec3 r=reflect(-v,n);float fr=pow(1.-max(dot(n,v),0.),4.);
vec3 c=k*(1.-m*.75)*(mix(vec3(.13,.17,.18),vec3(.5,.62,.6),n.y*.5+.5)*.62+nl*vec3(1.12,1.1,1.02));c+=env(r)*mix(vec3(.05),k,m)*(m*.85+.12+fr*.5);
float hx=clamp(W.x,hot.x-hot.z,hot.x+hot.z);vec3 L=vec3(hx,0.,.05)-W;float d2=dot(L,L);L/=sqrt(d2);float g=hot.w*(max(dot(n,L),0.)*.9+.1)/(d2*.55+.45);vec3 hc=vec3(1.,.5,.17);c+=(k*(1.-m*.4)+.05)*hc*g*3.;c+=hc*pow(max(dot(r,L),0.),mix(9.,46.,m))*hot.w*m*1.6/(d2*.18+.6);
vec3 F=vec3(tx,-.85,.55)-W;float f2=dot(F,F);c+=k*vec3(.32,.5,1.)*flame*max(dot(n,normalize(F)),0.)/(f2*1.6+.4)*1.3;
if(W.z<-4.4){float e=length((W.xy-vec2(-1.,3.4))*vec2(.075,.12));c*=mix(1.16,.5,smoothstep(.1,1.,e));}
c=c/(1.+max(max(c.r,c.g),c.b)*.24);o=vec4(pow(c,vec3(1./2.2)),1.);}`;
/* glass: rings read x, radius, heat and slope from a small texture */
const V2=`#version 300 es
precision highp float;layout(location=0)in vec2 g;uniform mat4 VP;uniform highp sampler2D st;out vec3 N,W;out float T,R;void main(){vec4 s=texelFetch(st,ivec2(int(g.x),0),0);float c=cos(g.y),q=sin(g.y);W=vec3(s.x,c*s.y,q*s.y);N=normalize(vec3(-s.w,c,q));T=s.z;R=s.y;gl_Position=VP*vec4(W,1.);}`;
const F2=`#version 300 es
precision highp float;in vec3 N,W;in float T,R;out vec4 o;uniform vec3 eye;uniform vec4 hot;uniform float back;
${HOT}
void main(){vec3 n=normalize(N),v=normalize(eye-W);float cs=abs(dot(n,v));if(back>.5)n=-n;float s=sqrt(max(0.,1.-cs*cs)),k=.8,ch=2.*(sqrt(max(0.,1.-s*s))-sqrt(max(0.,k*k-s*s)));float fr=.05+.95*pow(1.-cs,4.5);vec3 r=reflect(-v,n);
vec3 c=env(r)*(fr+.07)*(back>.5?.7:1.9);float rim=smoothstep(.62,.8,s)*smoothstep(1.,.86,s);c+=vec3(.6,.86,.82)*rim*.42;
float d=abs(W.x-hot.x);c+=vec3(1.,.5,.17)*hot.w*(rim*1.1+fr*.7)*exp(-max(d-hot.z,0.)*1.15);
vec3 e=bb(T);c+=e*(.3+ch*.95+(1.-cs)*.35);float a=clamp(.05+rim*.26+fr*.4+smoothstep(.3,.75,T)*.86,0.,1.);if(back>.5)a*=.45;c=c/(1.+max(max(c.r,c.g),c.b)*.2);o=vec4(pow(c,vec3(1./2.2))*max(a,.0)+pow(max(c-.35,0.),vec3(1./2.2))*(1.-a)*.55,a);}`;
/* flame and glow cards, additive */
const V3=`#version 300 es
precision highp float;layout(location=0)in vec2 q;uniform mat4 VP;uniform vec3 A,U,X;out vec2 u;void main(){u=q;gl_Position=VP*vec4(A+X*q.x+U*q.y,1.);}`;
const F3=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform float t,kind,pw;uniform vec3 tint;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){if(kind>.5){float d=length(u);o=vec4(tint*pw*(exp(-d*d*5.)*.5+exp(-d*d*28.)*.45)*smoothstep(1.,.6,d),0.);return;}
float y=u.y,w=(n(vec2(u.x*3.,y*5.-t*9.))-.5)*.2*y;float x=u.x+w;vec3 c=vec3(0.);for(int i=0;i<5;i++){float cx=(float(i)-2.)*.23,l=.3+.03*sin(t*23.+float(i)*2.);float d=abs(x-cx)/(.075*max(0.,1.-y/l)+.004);c+=vec3(.35,.75,1.)*smoothstep(1.2,.1,d)*step(y,l)*.9;}
float wd=.56-.12*y+.42*smoothstep(.55,1.,y);float b=smoothstep(wd,wd*.25,abs(x))*smoothstep(1.,.62,y);c+=mix(vec3(.10,.26,.95),vec3(.95,.42,.14),smoothstep(.45,.95,y))*b*(.42+.35*n(vec2(x*7.,y*4.-t*11.)));o=vec4(c*pw*smoothstep(0.,.03,y),0.);}`;
const VS=`#version 300 es
layout(location=0)in vec3 p;uniform mat4 M,LP;void main(){gl_Position=LP*M*vec4(p,1.);}`,FS=`#version 300 es
precision mediump float;void main(){}`;

/* ---------- the glass itself ---------- */
const N=180,R0=.44,X0=-3.2,X1=3.2;
const G={l:new Float32Array(N),R:new Float32Array(N),T:new Float32Array(N),x:new Float32Array(N),tx:-1.6,want:-1.6,fire:1,act:0,v:0,reset:0,msg:""};
const fresh=()=>{G.l.fill((X1-X0)/N);G.R.fill(R0);G.T.fill(.05)};fresh();
const total=()=>{let s=0;for(const v of G.l)s+=v;return s};
function step(dt){const{l,R,T,x}=G;let c=X0;for(let i=0;i<N;i++){x[i]=c+l[i]/2;c+=l[i]}const end=c;
 G.tx+=cl(G.want-G.tx,-dt*3.4,dt*3.4);G.tx=cl(G.tx,X0+.75,end-.75);
 for(let i=0;i<N;i++){const d=(x[i]-G.tx)/.4;T[i]+=dt*(G.fire*Math.exp(-d*d)*.98-T[i]*.36*(.6+T[i]*.4))}
 for(let i=0;i<N;i++)T[i]=Math.min(T[i],1.06);for(let k=0;k<2;k++)for(let i=1;i<N-1;i++)T[i]+=(T[i-1]+T[i+1]-2*T[i])*Math.min(.3,dt*2.2);
 const clampEnd=i=>cl(Math.min(i-7,N-8-i)/7),soft=i=>Math.max(0,T[i]-.5)**2*clampEnd(i)*4;let S=0,mn=9,mx=0,hotSum=0;for(let i=0;i<N;i++){S+=l[i]*soft(i)/R[i];mn=Math.min(mn,R[i]);if(soft(i)>.05)mx=Math.max(mx,R[i])}
 const goal=G.act===1?.62:G.act===2?-.55:0,ok=S>.14&&(goal>0?mn>.13&&end<4.9:goal<0?mx<1.02&&end>1.7:1);G.v+=((ok?goal:0)-G.v)*Math.min(1,dt*7);
 if(Math.abs(G.v)>.002&&S>.03){const q=G.v*dt/S;for(let i=0;i<N;i++){const e=cl(1+q*soft(i)/R[i],.9,1.1);l[i]*=e;R[i]/=Math.sqrt(e)}}
 if(G.act===3)for(let i=0;i<N;i++)R[i]+=dt*Math.min(.85,soft(i))*.95*cl(1.08-R[i],0,.6);
 for(let i=1;i<N-1;i++){const s=Math.min(.32,soft(i)*dt*(G.act===3?9:1.8));R[i]+=(R[i-1]+R[i+1]-2*R[i])*s}
 if(G.reset>0){G.reset-=dt;const k=Math.min(1,dt*6),L=(X1-X0)/N;for(let i=0;i<N;i++){R[i]+=(R0-R[i])*k;l[i]+=(L-l[i])*k;T[i]*=1-k*.8}}
 G.msg=G.act&&S<=.14?"Glass is still cold. Hold the flame on it.":G.act===1&&!ok?"That is as thin as it goes.":G.act===2&&!ok||G.act===3&&mx>1.02?"That is as wide as it goes.":""}
/* the automatic program: [seconds, torch position, action] */
const PRG=[[2.6,-.2,0],[1.9,-.2,1],[1.1,-.2,0],[2.5,-1.75,0],[1.7,-1.75,3],[2.5,1.95,0],[1.7,1.95,3],[1.5,1.2,0],[2.6,0,4],[1.1,-.2,5]];let auto=true,pi=0,pt=0;
const program=dt=>{pt+=dt;if(pt>PRG[pi][0]){pt=0;pi=(pi+1)%PRG.length;if(PRG[pi][2]===5)G.reset=1.1}const[,x,a]=PRG[pi];G.want=x;G.fire+=((a>3?0:1)-G.fire)*Math.min(1,dt*6);G.act=a<4?a:0};

function lathe(){const cv=$("#lathe"),hero=$("#top"),g=cv.getContext("webgl2",{antialias:true,alpha:false,powerPreference:"high-performance"});if(!g)throw Error("no webgl2");
 const prog=(v,f)=>{const P=g.createProgram();for(const[T,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const x=g.createShader(T);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(P,x)}g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw Error(g.getProgramInfoLog(P));const U={};return{P,u:n=>U[n]===undefined?U[n]=g.getUniformLocation(P,n):U[n]}};
 const A=prog(V1,F1),B=prog(V2,F2),C=prog(V3,F3),D=prog(VS,FS);
 const mesh=(d,L)=>{const v=g.createVertexArray();g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(d),g.STATIC_DRAW);const st=L.reduce((a,b)=>a+b);let o=0;L.forEach((n,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,st*4,o*4);o+=n});return{v,n:d.length/st}};const solid=d=>mesh(d,[3,3,4]);
 /* fixed parts */
 const b=new Geo;b.quad([-26,-9,-4.5],[26,-9,-4.5],[26,14,-4.5],[-26,14,-4.5],K.wall);
 b.box(-6.1,-.35,0,3.6,3.7,2.9,K.green,.16).box(-6.1,1.62,0,3,.34,2.3,K.dark,.08).box(-4.2,-.02,0,.3,2.5,2.4,K.dark,.08);b.turn([[-4.1,.86],[-3.95,.86],[-3.93,.6],[-3.7,.6]],K.steel);b.box(-6.1,.3,1.5,1.9,1.2,.1,K.black,.03);for(let i=0;i<3;i++)b.turn([[-6.72+i*.62-.11,.02],[-6.72+i*.62-.11,.13],[-6.72+i*.62+.11,.13],[-6.72+i*.62+.11,.02]],[K.red,K.amber,K.hose][i],.3,1.62,18);
 for(const z of[-.95,.95]){b.box(1.5,-2.55,z,19,.5,.5,K.iron,.05);b.turn([[-7.5,.16],[11,.16]],K.chrome,-2.22,z,20)}b.box(1.5,-3.15,0,19.4,.8,2.9,K.green,.1);b.box(1.5,-3.9,0,18.6,.8,2.5,K.dark,.08);b.turn([[-7,.1],[11,.1]],K.steel,-2.62,1.42,14);for(let i=0;i<150;i++)b.turn([[-7+i*.12,.1],[-6.97+i*.12,.128],[-6.94+i*.12,.1]],K.steel,-2.62,1.42,8);
 const fix=solid(b.a),ck=solid(chuck()),jw=solid(jaws()),ck2=solid(flip(chuck())),jw2=solid(flip(jaws()));
 const ts=new Geo;ts.box(2.35,-.35,0,2.5,2.9,2.3,K.green,.14).box(2.35,1.24,0,2,.3,1.8,K.dark,.07).box(2.35,-2.02,0,3,.5,2.7,K.iron,.06);ts.turn([[.7,.62],[.95,.62],[.96,.8],[1.15,.8]],K.steel);ts.turn([[3.6,.3],[4.1,.3]],K.steel);ts.turn([[3.95,.62],[3.98,.68],[4.12,.68],[4.15,.62]],K.chrome,0,0,40);ts.box(2.35,.1,1.2,1.3,.72,.08,K.black,.03);const tail=solid(ts.a);
 const cg=new Geo;cg.box(0,-2.05,.1,2,.42,2.9,K.iron,.06).box(0,-1.78,.95,1.1,.3,1,K.steel,.05).box(0,-1.52,1.05,.34,.6,.34,K.steel,.04).box(0,-1.22,.98,1.34,.3,.36,K.brass,.05);for(let i=0;i<5;i++)cg.tube([[(i-2)*.25,-1.1,.94],[(i-2)*.25,-1.02,.84],[(i-2)*.25,-.93,.72]],.06,K.brass,12);cg.tube([[-.5,-1.24,1.1],[-.9,-1.2,1.6],[-1.5,-1.9,1.95],[-2.1,-2.9,1.9],[-2.6,-3.9,1.75]],.085,K.red);cg.tube([[-.3,-1.28,1.12],[-.6,-1.3,1.75],[-1.15,-2.1,2.1],[-1.7,-3,2],[-2.2,-3.9,1.8]],.085,K.hose);cg.turn([[-.08,.02],[-.08,.4],[.02,.44],[.1,.4],[.1,.02]],K.chrome,-2.05,1.72,30);const car=solid(cg.a);
 const gd=[],SD=48;for(let i=0;i<N-1;i++)for(let k=0;k<SD;k++){const a=k/SD*6.2832,e=(k+1)/SD*6.2832;gd.push(i,a,i,e,i+1,e,i,a,i+1,e,i+1,a)}const glass=mesh(gd,[2]);
 const fq=mesh([-1,0,1,0,1,1,-1,0,1,1,-1,1],[2]),gq=mesh([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1],[2]);
 const st=g.createTexture(),sd=new Float32Array(N*4);g.bindTexture(g.TEXTURE_2D,st);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA32F,N,1);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST);
 const Z=1536,tex=g.createTexture(),fb=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,tex);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,Z,Z);for(const[k,x]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE]])g.texParameteri(g.TEXTURE_2D,k,x);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,tex,0);g.drawBuffers([g.NONE]);
 let W=1,H=1,q=1,spin=0,t=0,mx=0,my=0,cx=0,cy=0,cam,pr,Vw,busy=0;const size=()=>{const d=Math.min(2,devicePixelRatio||1)*q;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d};size();
 const key=norm([-.35,.8,.62]),LV=look([key[0]*24,key[1]*24-1,key[2]*24],[0,-1,0]),sp=9.5,LP=mul(new Float32Array([1/sp,0,0,0,0,1/sp,0,0,0,0,-2/46,0,0,0,-1.04,1]),LV);
 const draw=()=>{const end=X0+total();let hi=0,ht=0,sx=0,sw=0;for(let i=0;i<N;i++){const j=Math.max(0,i-1),k=Math.min(N-1,i+1);sd[i*4]=i===0?X0:i===N-1?end:G.x[i]||X0+(i+.5)/N*(end-X0);sd[i*4+1]=G.R[i];sd[i*4+2]=G.T[i];const w=Math.max(0,G.T[i]-.3);sx+=w*G.x[i]*G.l[i];sw+=w*G.l[i];hi=Math.max(hi,G.T[i])}for(let i=0;i<N;i++){const j=Math.max(0,i-1),k=Math.min(N-1,i+1);sd[i*4+3]=(sd[k*4+1]-sd[j*4+1])/Math.max(.004,sd[k*4]-sd[j*4])}
  const hot=[sw>.001?sx/sw:G.tx,0,cl(sw*.6,0,1.3),cl(sw*1.25,0,1.25)];
  const ph=phone.matches,as=W/H,mid=ph?(G.tx*.3+(X0+end)/2*.7):.5,yb=ph?$(".work").offsetHeight+20+168:0,d=ph?14.2:as>1.9?13.4:14.6;cam={e:[mid+(ph?-1.6:-2.6)+cx*1.1,2.7-cy*.7,d],t:[mid,-.3,0]};Vw=look(cam.e,cam.t);pr=persp(ph?2*Math.atan(H/(2*55*14.4)):.62,as,ph?0:.02,ph?-1+2*yb/H:-.34);const VP=mul(pr,Vw);
  const L=[[fix,place(0,0,0)],[ck,place(X0+.12,0,0,spin)],[jw,place(X0+.12,0,0,spin)],[ck2,place(end-.12,0,0,spin)],[jw2,place(end-.12,0,0,spin)],[tail,place(end-.12,0,0)],[car,place(G.tx,0,0)]];
  g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,Z,Z);g.enable(g.DEPTH_TEST);g.depthMask(true);g.disable(g.BLEND);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(D.P);g.uniformMatrix4fv(D.u("LP"),false,LP);for(const[m,X]of L){g.uniformMatrix4fv(D.u("M"),false,X);g.bindVertexArray(m.v);g.drawArrays(g.TRIANGLES,0,m.n)}
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,cv.width,cv.height);g.clearColor(.07,.2,.17,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tex);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,st);g.texSubImage2D(g.TEXTURE_2D,0,0,0,N,1,g.RGBA,g.FLOAT,sd);
  g.useProgram(A.P);g.uniformMatrix4fv(A.u("VP"),false,VP);g.uniformMatrix4fv(A.u("LP"),false,LP);g.uniform1i(A.u("sh"),0);g.uniform3fv(A.u("eye"),cam.e);g.uniform3fv(A.u("key"),key);const fl=still?1:.94+.06*Math.sin(t*31)*Math.sin(t*17);g.uniform4f(A.u("hot"),hot[0],0,hot[2],hot[3]*fl);g.uniform1f(A.u("flame"),G.fire*fl);g.uniform1f(A.u("tx"),G.tx);for(const[m,X]of L){g.uniformMatrix4fv(A.u("M"),false,X);g.bindVertexArray(m.v);g.drawArrays(g.TRIANGLES,0,m.n)}
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false);g.useProgram(B.P);g.uniformMatrix4fv(B.u("VP"),false,VP);g.uniform1i(B.u("st"),1);g.uniform3fv(B.u("eye"),cam.e);g.uniform4f(B.u("hot"),hot[0],0,hot[2],hot[3]*fl);g.bindVertexArray(glass.v);g.enable(g.CULL_FACE);for(const k of[1,0]){g.cullFace(k?g.BACK:g.FRONT);g.uniform1f(B.u("back"),k);g.drawArrays(g.TRIANGLES,0,glass.n)}g.disable(g.CULL_FACE);
  g.useProgram(C.P);g.uniformMatrix4fv(C.u("VP"),false,VP);g.uniform1f(C.u("t"),t);g.uniform1f(C.u("kind"),0);g.uniform1f(C.u("pw"),G.fire*1.1);g.uniform3f(C.u("A"),G.tx,-.95,.74);g.uniform3f(C.u("U"),0,1.62,-.86);g.uniform3f(C.u("X"),.62,0,0);g.bindVertexArray(fq.v);g.drawArrays(g.TRIANGLES,0,6);
  g.disable(g.DEPTH_TEST);g.uniform1f(C.u("kind"),1);g.uniform1f(C.u("pw"),hot[3]*fl*.8);g.uniform3f(C.u("tint"),1,.46,.14);const R=[Vw[0],Vw[4],Vw[8]],U=[Vw[1],Vw[5],Vw[9]];g.uniform3f(C.u("A"),hot[0],0,0);g.uniform3f(C.u("X"),...R.map(v=>v*(3.1+hot[2])));g.uniform3f(C.u("U"),...U.map(v=>v*2.7));g.bindVertexArray(gq.v);g.drawArrays(g.TRIANGLES,0,6);g.enable(g.DEPTH_TEST);g.depthMask(true);hero.dataset.ready=1};
 const say=$("#say"),rng=$("#torch"),bt=$$("#work button");let lastMsg="";
 const tick=dt=>{t+=dt;if(!still)spin+=dt*3.1;if(auto)program(dt);else G.fire+=(1-G.fire)*Math.min(1,dt*6);for(let k=0,n=Math.ceil(dt/.017);k<n;k++)step(dt/n);cx+=(mx-cx)*Math.min(1,dt*3);cy+=(my-cy)*Math.min(1,dt*3);if(auto)rng.value=G.tx;if(G.msg!==lastMsg){lastMsg=G.msg;if(!auto)say.textContent=G.msg||"Move the flame, then stretch, press or blow."}};
 let vis=false,on=0,last=0,n=0,sum=0;const f=now=>{on=0;const dt=cl((now-last)/1000,0,.05);last=now;tick(dt);draw();if(++n>8){sum+=dt;if(n===48){if(sum/40>.027&&q>.6&&!hq&&!still){q*=.78;size()}n=0;sum=0}}if(vis&&(!still||busy>now||G.act))go()},go=()=>{if(!on){on=1;requestAnimationFrame(f)}};
 const wake=()=>{busy=performance.now()+1600;if(!on)last=performance.now();go()};
 const mine=()=>{if(auto){auto=false;G.act=0;bt.at(-1).setAttribute("aria-pressed",false);say.textContent="Move the flame, then stretch, press or blow."}wake()};
 const aim=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,p=x/1,k=pr[0],d=cam.e[2],s=pr[8];G.want=cl(cam.t[0]+((p-(-s))/k)*Math.hypot(d,cam.e[1]),X0+.75,X0+total()-.75);rng.value=G.want};
 let drag=false;cv.addEventListener("pointerdown",e=>{drag=true;mine();aim(e);if(e.pointerType==="mouse")cv.setPointerCapture(e.pointerId)});cv.addEventListener("pointermove",e=>{if(drag||(!auto&&e.pointerType==="mouse")){aim(e);wake()}});for(const k of["pointerup","pointercancel"])cv.addEventListener(k,()=>drag=false);
 hero.addEventListener("pointermove",e=>{if(!still&&e.pointerType==="mouse"){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}});
 rng.addEventListener("input",()=>{mine();G.want=+rng.value});
 bt.forEach((b,i)=>{const a=i+1;if(a<4){let t0=0,tm;const dn=()=>{mine();clearTimeout(tm);t0=performance.now();G.act=a;b.classList.add("hold")},up=()=>{if(!b.classList.contains("hold"))return;b.classList.remove("hold");tm=setTimeout(()=>{if(G.act===a)G.act=0},Math.max(0,700-(performance.now()-t0)))};b.addEventListener("pointerdown",dn);for(const k of["pointerup","pointerleave","pointercancel","blur"])b.addEventListener(k,up);b.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&!e.repeat){e.preventDefault();dn()}});b.addEventListener("keyup",e=>{if(e.key==="Enter"||e.key===" ")up()});b.addEventListener("contextmenu",e=>e.preventDefault())}
  else if(a===4)b.onclick=()=>{mine();G.reset=1.1};else b.onclick=()=>{if(auto){mine();return}auto=true;pi=0;pt=0;G.reset=1.1;b.setAttribute("aria-pressed",true);say.textContent="The program is running. Take the flame any time.";wake()}});
 if(still||hq){for(let i=0;i<900;i++){program(.0167);step(.0167)}if(still){auto=false;G.act=0;G.want=G.tx;bt.at(-1).setAttribute("aria-pressed",false);say.textContent="Move the flame, then stretch, press or blow."}}else for(let i=0;i<110;i++){program(.0167);step(.0167)}
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis){last=performance.now();go()}}).observe(cv);new ResizeObserver(()=>{size();go()}).observe(cv)}
try{lathe()}catch(e){console.warn(e);$("#lathe").remove();$("#top").classList.add("flat")}

/* ---------- shop lights ---------- */
const dim=$("#dim"),shop=$("#shop"),lit=()=>shop.style.setProperty("--l",dim.value/100);dim.addEventListener("input",lit);lit();
$$("#lamps button").forEach(b=>b.onclick=()=>b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true"));
/* ---------- ladder logic ---------- */
const rg=$$("#ladder button");let own=false;rg.forEach(b=>b.onclick=()=>{own=true;b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true")});new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();rg.forEach((b,i)=>setTimeout(()=>{if(!own)b.setAttribute("aria-pressed",true)},still?0:350+i*330))}},{threshold:.55}).observe($("#ladder"));
/* ---------- one dial, four motors ---------- */
(()=>{const cv=$("#trace"),c=cv.getContext("2d"),dl=$("#dial"),hand=$("#hand"),sh=$$("#motors i"),col=["#123a33","#c43a2c","#1c6fa8","#8a5a00"];let W,H,D,tg=.42,vis=false,last=0,acc=0,idle=0;const m=[{p:.1},{p:.1,v:0},{p:.1,v:0},{p:.1,v:0}],hist=[];
 const size=()=>{D=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;draw()};
 const show=()=>{hand.style.transform=`rotate(${-135+tg*270}deg)`;dl.setAttribute("aria-valuenow",Math.round(tg*100));sh.forEach((e,i)=>e.style.transform=`rotate(${-135+m[i].p*270}deg)`)};
 const sim=dt=>{const S=1/24,s=m[0];s.t=(s.t||0)+dt;if(s.t>.085){s.t=0;const d=Math.round(tg/S)-Math.round(s.p/S);s.p=(Math.round(s.p/S)+Math.sign(d))*S}
  const v=m[1];v.v+=((tg-v.p)*120-v.v*9.5)*dt;v.p+=v.v*dt;const d=m[2];d.v+=(cl((tg-d.p)*5,-.9,.9)-d.v)*dt*4;d.p+=d.v*dt;const a=m[3];const w=cl((tg-a.p)*1.6,-.3,.3);a.v+=cl(w-a.v,-dt*.42,dt*.42);a.p+=a.v*dt};
 const draw=()=>{c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);const y=p=>H-14-p*(H-28);c.strokeStyle="#123a3326";c.lineWidth=1;for(let i=0;i<=8;i++){const Y=y(i/8);c.beginPath();c.moveTo(0,Y);c.lineTo(W,Y);c.stroke()}const off=(acc*60)%48;for(let X=W-off;X>0;X-=48){c.beginPath();c.moveTo(X,0);c.lineTo(X,H);c.stroke()}
  const k=W/420;for(let j=0;j<5;j++){c.beginPath();c.lineJoin="round";c.lineWidth=j?3:2;c.strokeStyle=j?col[j-1]:"#123a3380";c.setLineDash(j?[]:[5,6]);hist.forEach((h,i)=>{const X=W-10-(hist.length-1-i)*k,Y=y(h[j]);i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke();const h=hist.at(-1);if(j&&h){c.setLineDash([]);c.fillStyle=col[j-1];c.beginPath();c.arc(W-10,y(h[j]),6,0,7);c.fill()}}c.setLineDash([])};
 const push=()=>{hist.push([tg,...m.map(o=>o.p)]);if(hist.length>420)hist.shift()};
 const f=now=>{const dt=cl((now-last)/1000,0,.05);last=now;acc+=dt;idle+=dt;if(!still&&idle>3.4){idle=0;tg=tg>.5?.12+Math.random()*.25:.62+Math.random()*.3}for(let k=0;k<4;k++)sim(dt/4);push();draw();show();if(vis&&!still)requestAnimationFrame(f)};
 const set=v=>{tg=cl(v);idle=-4;if(still){hist.length=0;for(const o of m)o.v=0;for(let i=0;i<420;i++){for(let k=0;k<4;k++)sim(.0042);push()}draw()}show()};
 const at=e=>{const r=dl.getBoundingClientRect(),a=Math.atan2(e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2))*57.3;set((cl(a,-135,135)+135)/270)};let dr=false;dl.addEventListener("pointerdown",e=>{dr=true;dl.setPointerCapture(e.pointerId);at(e)});dl.addEventListener("pointermove",e=>dr&&at(e));for(const k of["pointerup","pointercancel"])dl.addEventListener(k,()=>dr=false);
 dl.addEventListener("keydown",e=>{const d={ArrowUp:.05,ArrowRight:.05,ArrowDown:-.05,ArrowLeft:-.05,PageUp:.2,PageDown:-.2}[e.key];if(d){e.preventDefault();set(tg+d)}else if(e.key==="Home"||e.key==="End"){e.preventDefault();set(e.key==="End"?1:0)}});
 for(let i=0;i<420;i++){if(i===70)tg=.8;if(i===250)tg=.35;for(let k=0;k<4;k++)sim(.0042);push()}
 new IntersectionObserver(([e])=>{const w=vis;vis=e.isIntersecting;if(vis&&!w&&!still){last=performance.now();requestAnimationFrame(f)}}).observe(cv);new ResizeObserver(size).observe(cv);show()})();
/* ---------- menu, quiet links, form ---------- */
const bg=$(".burger"),nav=$("#menu"),op=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v)};bg.onclick=()=>op(!nav.classList.contains("open"));nav.addEventListener("click",e=>e.target.closest("a")&&op(false));addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){op(false);bg.focus()}});
$$("[data-x]").forEach(a=>a.addEventListener("click",e=>e.preventDefault()));
$("#form").addEventListener("submit",e=>{e.preventDefault();$("#ok").textContent="This is a design preview. Please contact Hall Control Systems at 910-399-6179."});
})();
