// A small parametric boat, drawn three ways: ink lines, height-coloured model, finished vessel on water.
(function(){
const cv=document.getElementById('stage');const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
if(!gl){document.documentElement.classList.add('nogl');return}
const mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
// key designs: length, beam, freeboard, draft, sheer rise, bulwark, house start, house end, house height
const K=[[0,4.6,1.75,.56,.17,.42,.40,.42,.66,1.9],[.34,8.2,2.65,1.02,.42,.42,.62,.40,.68,1.9],[.64,11.6,3.5,1.35,.58,.46,.72,.33,.70,2.1],[1,21,5.9,1.75,.95,.40,.5,.17,.79,2.35]];
const des=t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const u=ss(0,1,(t-K[i][0])/(K[i+1][0]-K[i][0]));return K[i].map((v,k)=>mix(v,K[i+1][k],u))};
let V=[],E=[];let top=0;
const tri=(a,b,c,na,nb,nc,m)=>{V.push(...a,...na,m,...b,...nb,m,...c,...nc,m)};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
const quad=(a,b,c,d,m)=>{const n=nm(cr(sub(c,a),sub(d,b)));tri(a,b,c,n,n,n,m);tri(a,c,d,n,n,n,m)};
const line=(a,b,k=0)=>{for(const [e,s] of [[0,-1],[0,1],[1,-1],[1,-1],[0,1],[1,1]])E.push(...a,...b,e,s,k)};
const poly=(p,k=0,close)=>{for(let i=0;i<p.length-1;i++)line(p[i],p[i+1],k);if(close)line(p[p.length-1],p[0],k)};
function strip(R,m,flip){const n=R.length,k=R[0].length,N=[];for(let i=0;i<n;i++){N[i]=[];for(let j=0;j<k;j++){const du=sub(R[Math.min(n-1,i+1)][j],R[Math.max(0,i-1)][j]),dv=sub(R[i][Math.min(k-1,j+1)],R[i][Math.max(0,j-1)]);let q=nm(cr(du,dv));if(flip)q=q.map(x=>-x);N[i][j]=q}}
 for(let i=0;i<n-1;i++)for(let j=0;j<k-1;j++){tri(R[i][j],R[i+1][j],R[i+1][j+1],N[i][j],N[i+1][j],N[i+1][j+1],m);tri(R[i][j],R[i+1][j+1],R[i][j+1],N[i][j],N[i+1][j+1],N[i][j+1],m)}}
// rings of ellipses from bottom to top
function lathe(x,z,S,m,n=14,ln,p=.72){const R=S.map(([y,rx,rz,ox=0])=>{const r=[];for(let i=0;i<=n;i++){const a=i/n*6.28318,c=Math.cos(a),s=Math.sin(a);r.push([x+ox+rx*Math.sign(c)*Math.pow(Math.abs(c),p),y,z+rz*Math.sign(s)*Math.pow(Math.abs(s),p)])}return r});strip(R,m,true);if(ln)for(const i of ln)poly(R[i]);top=Math.max(top,S[S.length-1][0])}
function box(b,t,m,ed=1){ // b,t: [x0,x1,y,zAft,zFwd]
 const c=([x0,x1,y,za,zf])=>[[x0,y,-za],[x1,y,-zf],[x1,y,zf],[x0,y,za]],A=c(b),B=c(t);
 for(let i=0;i<4;i++){const j=(i+1)%4;quad(A[j],A[i],B[i],B[j],m)}quad(B[3],B[2],B[1],B[0],m);if(ed){poly(B,0,1);poly(A,0,1);for(let i=0;i<4;i++)line(A[i],B[i])}top=Math.max(top,t[2]);return[A,B]}
function panes(A,B,i,j,n,u0,u1,v0,v1,gap){const L=(a,b,t)=>a.map((x,k)=>mix(x,b[k],t)),nn=nm(cr(sub(B[i],A[j]),sub(B[j],A[i]))).map(x=>-x*.055);
 const P=(u,v)=>L(L(A[i],A[j],u),L(B[i],B[j],u),v).map((x,k)=>x+nn[k]);const w=(u1-u0)/n;
 for(let q=0;q<n;q++){const a=u0+w*q+w*gap,b=u0+w*(q+1)-w*gap,p=[P(a,v0),P(b,v0),P(b,v1),P(a,v1)];const N=nn.map(x=>x/.055);tri(p[0],p[1],p[2],N,N,N,3);tri(p[0],p[2],p[3],N,N,N,3);poly(p,0,1)}}
function person(x,y,z,g=1){const f=q=>y+q*g;if(g<.05)return;const el=(ox,oz,S)=>lathe(x+ox,z+oz,S,5,12,0,1);
 for(const k of [-1,1]){el(0,.1*k,[[f(0),.13,.05,.05],[f(.06),.1,.055,.03],[f(.1),.05,.05],[f(.32),.062,.062],[f(.48),.055,.058],[f(.72),.082,.085],[f(.9),.09,.09]]);
  el(0,.235*k,[[f(.76),.02,.015,.08],[f(.84),.035,.03,.07],[f(1.08),.04,.036,.02],[f(1.3),.05,.045],[f(1.41),.045,.04],[f(1.45),.01,.01]])}
 el(0,0,[[f(.82),.09,.12],[f(.92),.115,.17],[f(1.08),.1,.145],[f(1.28),.125,.185],[f(1.4),.11,.2],[f(1.46),.07,.12],[f(1.49),.05,.055],[f(1.56),.05,.05]]);
 const s=[];for(let i=0;i<=8;i++){const a=-1.57+3.14*i/8;s.push([f(1.665+.125*Math.sin(a)),.1*Math.cos(a)+.001,.08*Math.cos(a)+.001,.015])}el(0,0,s)}
let D;
function build(t){V=[];E=[];top=0;const [,L,B,F,dr,sr,bul,h0,h1,hh]=des(t);
 const fb=s=>s<.5?mix(.9,1,ss(0,.5,s)):Math.pow(1-Math.pow((s-.5)/.5,2.5),.82);
 const sy=s=>F*(1+sr*Math.pow(s,2.4)),ky=s=>-dr+(sy(1)+dr)*Math.pow(Math.max(0,(s-.58)/.42),3.6);
 const chine=s=>{const h=B/2*fb(s),k=ky(s),q=sy(s);return[k+(q-k)*(.2+.28*s*s*s),h*(.9-.34*Math.pow(s,4))]};
 const N=44,S=[...Array(N+1)].map((_,i)=>1-Math.pow(1-i/N,1.35));
 const topz=(s,v)=>{const c=chine(s),h=B/2*fb(s);return mix(c[1],h,v)-Math.sin(3.1416*v)*h*.16*s*s};
 for(const g of [-1,1]){const lo=[],up=[],gu=[],inn=[],sol=[];
  const soleY=sy(0)-bul;
  for(const s of S){const x=L*s,c=chine(s),k=ky(s),q=sy(s),a=[],b=[];
   for(let j=0;j<=4;j++){const v=j/4;a.push([x,mix(k,c[0],v)+Math.sin(3.14*v)*(-.05*(c[0]-k)),g*c[1]*v])}
   for(let j=0;j<=8;j++){const v=j/8;b.push([x,mix(c[0],q,v),g*topz(s,v)])}
   lo.push(a);up.push(b);const h=B/2*fb(s),w=Math.max(0,h-.05-.03*B/2);gu.push([[x,q,g*h],[x,q+.012,g*w]]);
   const fy=Math.min(q-.01,Math.max(soleY,k+.02)),v=cl((fy-c[0])/(q-c[0])),iw=Math.max(0,Math.min(w,(fy<c[0]?c[1]*cl((fy-k)/(c[0]-k+1e-4)):topz(s,v))-.05));
   {const r=[[x,q+.012,g*w]];for(let j=1;j<=6;j++){const y=mix(q,fy,j/6),vv=cl((y-c[0])/(q-c[0])),z=Math.max(0,Math.min(w,(y<c[0]?c[1]*cl((y-k)/(c[0]-k+1e-4)):topz(s,vv))-.05-.03*B/2));r.push([x,y,g*z])}inn.push(r);r[6][2]=g*Math.min(iw,Math.abs(r[6][2]))}{const zz=inn[inn.length-1][6][2];sol.push([[x,fy,zz],[x,fy,0]])}}
  strip(lo,0,g<0);strip(up,0,g<0);strip(gu,2,g<0);strip(inn,1,g<0);strip(sol,1,g<0);
  poly(lo.map(r=>r[4]));poly(up.map(r=>r[8]));poly(gu.map(r=>r[1]));poly(up.map(r=>r[6]).filter((_,i)=>i<N-1),2);if(g>0)poly(lo.map(r=>r[0]));
  const T=[...lo[0],...up[0].slice(1)];for(let j=0;j<T.length-1;j++){const a=T[j],b=T[j+1],o=[0,a[1],0],p=[0,b[1],0],n=[-1,0,0];tri(a,b,p,n,n,n,0);tri(a,p,o,n,n,n,0)}poly(T)}
 const wid=x=>{const s=x/L,c=chine(s),y=Math.max(sy(0)-bul,c[0]);return topz(s,cl((y-c[0])/(sy(s)-c[0])))};const deck=sy(0)-bul,G=(a,b)=>ss(a,b,t);
 // skiff bench
 const wb=1-G(.1,.24);if(wb>.02)for(const u of [.2,.55])box([L*u,L*u+.26,deck+.3*wb-.05,B*.4,B*.4],[L*u,L*u+.26,deck+.32*wb,B*.4,B*.4],1);
 // console and top
 const wc=G(.13,.3)*(1-G(.46,.56));if(wc>.02){const x=L*.43;let R=box([x,x+1.05,deck,.42,.36],[x+.12,x+.8,deck+1.05*wc,.4,.34],2);R=box([x+.35,x+.8,deck+1.05*wc,.4,.33],[x+.3,x+.5,deck+1.5*wc,.38,.33],3);
  const y=deck+2.12*wc;for(const z of [-.78,.78])for(const [a,b] of [[x-.35,x-.75],[x+.75,x+1.05]]){line([a,deck,z],[b,y,z*1.02],1);}
  box([x-1.05,x+1.5,y,1.02,.86],[x-1,x+1.42,y+.09,.98,.82],2);box([x-.95,x-.4,deck,.42,.42],[x-.95,x-.4,deck+.85*wc,.42,.42],1)}
 // deckhouse
 const wh=G(.5,.62);if(wh>.02){const z=B/2*mix(.74,.86,G(.7,1)),x0=L*h0,x1=L*h1,h=hh*wh,y=deck+h;
  const zf=Math.min(z*.86,wid(x1)-.12),zt=Math.min(z*.82,zf*.97);const R=box([x0,x1,deck,z,zf],[x0+.12,x1-mix(1.0,.7,G(.7,1)),y,z*.93,zt],2),n=Math.round(mix(3,9,G(.68,.95)));
  panes(R[0],R[1],3,2,n,.05,.93,.45,.84,.06);panes(R[0],R[1],1,0,n,.07,.95,.45,.84,.06);panes(R[0],R[1],2,1,3,.05,.95,.45,.86,.05);panes(R[0],R[1],0,3,1,.1,.36,.06,.86,0);
  box([x0-.55,x1-.55,y,z*.99,zt*1.04],[x0-.5,x1-.72,y+.1,z*.96,zt],2);
  // upper deck
  const wu=G(.78,.95),yy=y+.1;if(wu>.02){const a=L*.53,b=L*.70,zz=z*.6;const Q=box([a,b,yy,zz,zz*.86],[a+.1,b-.62,yy+2.05*wu,zz*.94,zz*.8],2);panes(Q[0],Q[1],3,2,3,.05,.93,.45,.84,.06);panes(Q[0],Q[1],1,0,3,.07,.95,.45,.84,.06);panes(Q[0],Q[1],2,1,3,.05,.95,.45,.86,.05);
   box([a-.4,b-.4,yy+2.05*wu,zz,zz*.86],[a-.35,b-.55,yy+2.05*wu+.09,zz*.97,zz*.82],2);
   const X0=x0-.35,X1=a-.2,Z=z*.88,H=1.02*wu;for(const k of [.5,1])poly([[X1,yy+H*k,Z],[X0,yy+H*k,Z],[X0,yy+H*k,-Z],[X1,yy+H*k,-Z]],1);for(let i=0;i<=7;i++)for(const q of [-Z,Z]){const x=mix(X0,X1,i/7);line([x,yy,q],[x,yy+H,q],1)}for(const q of [-.5,0,.5])line([X0,yy,Z*q],[X0,yy+H,Z*q],1);
   person(mix(X0,X1,.24),yy,-Z*.45,wu);person(mix(X0,X1,.47),yy,Z*.5,wu);person(mix(X0,X1,.74),yy,-Z*.1,wu)}
  // mast
  const mx=wu>.02?L*.585:mix(x0,x1,.5),my=wu>.02?yy+2.14*wu:y+.1;line([mx,my,-.3],[mx-.12,my+.75*wh,0],1);line([mx,my,.3],[mx-.12,my+.75*wh,0],1);line([mx-.12,my+.75*wh,0],[mx-.12,my+1.5*wh,0],1);lathe(mx+.1,0,[[my+.72*wh,.02,.02],[my+.73*wh,.3,.3],[my+.9*wh,.28,.28],[my+.92*wh,.02,.02]],2,16,[1,2])}
 // bow rail
 const wr=G(.52,.68);if(wr>.02)for(const g of [-1,1]){const p=[],q=[];for(let i=0;i<=9;i++){const s=mix(.6,.985,i/9),z=g*Math.max(0,B/2*fb(s)-.1),y=sy(s),H=.72*wr;p.push([L*s,y+H,z]);q.push([L*s,y+H*.5,z]);line([L*s,y,z],[L*s,y+H,z],1)}poly(p,1);poly(q,1)}
 // outboards
 const wo=1-G(.74,.88);if(wo>.02){const k=mix(.62,1.12,G(.05,.5))*wo,tw=G(.2,.34),y=sy(0)+.02;const one=(z,k)=>{if(k<.05)return;const x=-.34*k;
  lathe(x,z,[[y,.13*k,.12*k],[y+.03*k,.28*k,.2*k],[y+.3*k,.33*k,.22*k,-.02*k],[y+.52*k,.29*k,.2*k,-.03*k],[y+.62*k,.18*k,.13*k,-.03*k],[y+.64*k,.02,.02,-.03*k]],4,16,[1,3]);
  lathe(x-.03*k,z,[[-dr-.42*k,.05*k,.015],[-dr-.12*k,.17*k,.05*k],[y,.15*k,.1*k]],4,12);lathe(x-.05*k,z,[[-dr-.17*k,.02,.01],[-dr-.09*k,.3*k,.075*k],[-dr,.2*k,.01]],4,12);
  box([x,.06,y-.32*k,.09*k,.09*k],[x,.06,y-.02*k,.09*k,.09*k],4,0)};
  if(tw<.02)one(0,k);else{const d=B*.2*tw;one(-d,k);one(d,k*mix(.25,1,tw))}}
 // a figure for scale
 const px=L*(t<.34?mix(.36,.355,t/.34):t<.64?mix(.355,.13,ss(.36,.56,t)):mix(.13,.075,ss(.64,1,t)));person(px,deck,mix(0,-.3,G(.3,.6)),1);
 top=Math.max(top,sy(1),deck+1.8);D={L,B,F,dr,top}}
// ---- shaders
const H=`#version 300 es
precision highp float;precision highp int;`;
const common=`uniform float T,wipe,ma,mb,L,B,dr,Hh,sea;uniform vec2 R;uniform vec3 eye;
float h1(vec2 p){uvec2 q=uvec2(ivec2(floor(p)))*uvec2(1597334673u,3812015801u);uint n=(q.x^q.y)*1597334673u;return float(n>>8)/16777215.;}
float ns(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(vec3(.93,.945,.95),vec3(.70,.79,.855),pow(h,.55));float s=max(dot(d,normalize(vec3(.35,.42,-.8))),0.);return c+vec3(1.,.93,.82)*(pow(s,60.)*.35+pow(s,6.)*.07);}
vec3 heat(float h){h=clamp(h,0.,1.);vec3 a=vec3(.36,.12,.78),b=vec3(.05,.42,.95),c=vec3(.05,.78,.52),d=vec3(.98,.84,.12),e=vec3(.93,.28,.12);return h<.25?mix(a,b,h*4.):h<.5?mix(b,c,h*4.-1.):h<.75?mix(c,d,h*4.-2.):mix(d,e,h*4.-3.);}
float mode(){return gl_FragCoord.x<wipe*R.x?mb:ma;}`;
const FS_BG=H+common+`uniform mat4 iP;in vec2 q;out vec4 o;
float grid(vec2 p,float s,float w){vec2 g=abs(fract(p/s-.5)-.5)*s,f=fwidth(p);vec2 a=1.-smoothstep(f*w*.5,f*(w*.5+1.),g);a*=clamp(s/(f*7.)-.5,0.,1.);return max(a.x,a.y);}
void main(){vec4 a=iP*vec4(q,-1,1),b=iP*vec4(q,1,1);vec3 ro=a.xyz/a.w,rd=normalize(b.xyz/b.w-ro);float m=mode();vec3 c;
 if(m<1.5){float y0=m<.5?-dr-.02:-dr-.35;float t=(y0-eye.y)/rd.y;vec3 p=eye+rd*max(t,0.);bool hit=rd.y<-1e-3;vec2 e=vec2((p.x-L*.5)/(L*.62),p.z/(B*.95));float far=hit?exp(-length(p.xz-vec2(L*.5,0))/(L*1.9)):0.;
  float sh=hit?exp(-dot(e,e)*1.9):0.;
  if(m<.5){c=vec3(.882,.912,.922)+(.5-ns(gl_FragCoord.xy*.7))*.012;c=mix(c,vec3(.40,.53,.62),grid(p.xz-vec2(0.),1.,1.)*far*.42);c=mix(c,vec3(.32,.44,.53),sh*.34);}
  else{c=mix(vec3(.90,.905,.92),vec3(.80,.80,.86),1.-smoothstep(-.1,.5,q.y+.4));vec3 fl=vec3(.70,.14,.62);float dots=step(.55,h1(floor(p.xz*16.)))*.35+.65;c=mix(c,mix(fl,vec3(.42,.2,.78),smoothstep(0.,1.6,length(e)*.7))*dots,far*far*.75);c=mix(c,vec3(1),grid(p.xz,2.,1.)*far*.5);c*=1.-sh*.45;}}
 else{float t=-eye.y/rd.y;if(rd.y>-1e-3)c=sky(rd);else{vec3 p=eye+rd*t;float d=t;vec2 w=p.xz;float sp=T*mix(2.2,3.4,clamp(L/20.,0.,1.));vec2 u=(w+vec2(sp,0.))/clamp(L*.085,.75,1.5);
   float lod=1./(1.+d*.02);float e=.06+d*.004;
   #define W(P) (ns((P)*vec2(.34,.22)+T*.15)*.62+fbm((P)*vec2(.95,.75)+T*.12)*.34+ns((P)*vec2(3.1,2.6)-T*.4)*.045*lod)
   float h=W(u),hx=W(u+vec2(e,0)),hz=W(u+vec2(0,e));
   float s=w.x/L,hb=B*.43*(s<.5?1.:pow(max(0.,1.-pow((s-.5)/.47,2.5)),.82));float az=abs(w.y),fo=0.,n1=fbm(u*vec2(1.5,3.2)),n2=ns(u*7.);
   float aft=max(0.,.93-s)*L;float arm=B*.40+aft*.30;{float nose=1.-smoothstep(.90,.955,s);float bw=.16+aft*.09;float k=exp(-pow((az-arm*step(0.,1.)+B*.4*exp(-aft*.5))/bw,2.))*exp(-aft/(L*.9));fo+=k*1.15*nose*smoothstep(.32,.62,n1+n2*.16);
    if(s>0.){float g=az-hb;fo+=smoothstep(.55+aft*.05,.0,g)*step(-.3,g)*nose*smoothstep(.28,.6,n1+.12)*.95;}
    else{float bk=-s*L;float ww=B*.46+bk*.05;fo+=smoothstep(ww+.5,ww-.5,az)*exp(-bk/(L*1.1))*(.45+.9*smoothstep(.3,.65,n1+.1*n2));}}
   vec3 N=normalize(vec3(-(hx-h)/e*.85,1.,-(hz-h)/e*.85));N=normalize(mix(vec3(0,1,0),N,1./(1.+d*.018)));
   vec3 V=-rd,rf=reflect(rd,N);rf.y=abs(rf.y);float fr=.03+.97*pow(1.-max(dot(N,V),0.),5.);vec3 deep=mix(vec3(.045,.17,.255),vec3(.07,.27,.35),h);
   c=mix(deep,sky(rf),clamp(fr*1.05,0.,1.));float shd=smoothstep(B*.5,0.,az-hb-.1)*smoothstep(-.03,.1,s)*(1.-smoothstep(.72,.97,s));c*=1.-shd*.38;
   vec3 sn=normalize(vec3(.35,.42,-.8));c+=vec3(1.,.95,.85)*pow(max(dot(N,normalize(sn+V)),0.),220.)*.9;
   fo=clamp(fo,0.,1.);c=mix(c,vec3(.90,.945,.955)*(.86+.2*n2),fo*.92);c=mix(c,sky(vec3(rd.x,.0,rd.z)),1.-exp(-d*d/(L*L*70.)));}}
 float wl=abs(gl_FragCoord.x-wipe*R.x);if(wipe>0.&&wipe<1.)c=mix(vec3(.74,.05,.58),c,smoothstep(1.,2.5,wl/R.x*1440.));
 o=vec4(c,1);}`;
const VS=H+`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in float m;uniform mat4 P,M;out vec3 w,N,l;flat out float mt;void main(){vec4 p=M*vec4(a,1);w=p.xyz;l=a;N=mat3(M)*n;mt=m;gl_Position=P*p;}`;
const FS=H+common+`in vec3 w,N,l;flat in float mt;out vec4 o;
float ln(float v,float s,float w){float f=fwidth(v);return (1.-smoothstep(f*w*.5,f*(w*.5+1.),abs(fract(v/s-.5)-.5)*s))*clamp(s/(f*6.)-.4,0.,1.);}
void main(){float m=mode();vec3 V=normalize(eye-w),n=normalize(N);if(dot(n,V)<0.)n=-n;vec3 S=normalize(vec3(.35,.62,.72));float df=max(dot(n,S)*.78+.22,0.),amb=.5+.5*n.y;vec3 c;bool hull=mt<.5;
 if(m<.5){float tone=.80+.13*amb+.10*df;c=vec3(.955,.965,.965)*tone;if(mt>2.5&&mt<3.5)c=vec3(.70,.79,.84)*(.9+.2*df);if(mt>3.5&&mt<4.5)c=vec3(.80,.835,.85)*tone;if(mt>4.5)c=vec3(.62,.67,.70)*(.7+.45*df);
  if(hull){vec3 ink=vec3(.10,.24,.35);float k=max(max(ln(l.x,L/18.,1.)*.62,ln(l.y+dr,Hh/7.,1.)*.62),ln(l.z+.0001,B/9.,1.)*.4);c=mix(c,ink,k);}
  float rim=1.-abs(dot(n,V));if(mt<.5||mt>3.5)c=mix(c,vec3(.10,.24,.35),smoothstep(.86,.97,rim)*.55);}
 else if(m<1.5){float h=(l.y+dr)/(Hh*1.02);if(!hull)h=.62+.38*clamp((l.y+dr)/(Hh*2.4),0.,1.);vec3 q=l*26.;float sp=h1(q.xy+q.z*31.)*.24+.84;c=heat(h)*(.42+.40*amb+.36*df)*sp;if(mt>2.5&&mt<3.5)c*=.55;if(mt>4.5)c=vec3(.55)*(.5+.6*df);if(hull)c=mix(c,vec3(1),max(ln(l.x,L/36.,1.),ln(l.y+dr,Hh/14.,1.))*.20);c+=pow(max(dot(n,normalize(S+V)),0.),40.)*.18;}
 else{float wv=(ns(w.xz*1.3+vec2(T*2.4,0.))-.5)*.09+.02;if(w.y<wv)discard;vec3 b=vec3(.93,.94,.94);float gl=.18,pw=60.;
  if(hull){b=vec3(.075,.17,.26);float str=smoothstep(.0,.01,l.y-.05-.08*Hh)*(1.-smoothstep(.0,.01,l.y-.05-.115*Hh));b=mix(b,vec3(.90,.92,.92),str);if(l.y<.05+.08*Hh)b=vec3(.05,.06,.075);gl=.55;}
  else if(mt<1.5){b=vec3(.74,.73,.69);gl=.03;b*=.96+.04*step(.5,fract(l.z*5.));}
  else if(mt>2.5&&mt<3.5){b=vec3(.035,.06,.08);gl=.95;pw=200.;}
  else if(mt>3.5&&mt<4.5){b=vec3(.10,.115,.13);gl=.4;}
  else if(mt>4.5){b=vec3(.50,.53,.55);gl=.0;}
  vec3 sk=mix(vec3(.22,.33,.40),vec3(.86,.91,.96),amb);c=b*(sk*.72+vec3(1.,.95,.87)*df*.62);
  vec3 r=reflect(-V,n);float fr=(.04+.96*pow(1.-max(dot(n,V),0.),5.))*gl;vec3 env=r.y>0.?sky(r):mix(vec3(.10,.24,.32),sky(vec3(r.x,0.,r.z)),smoothstep(-.35,0.,r.y));c=mix(c,env,clamp(fr+gl*.12,0.,1.));c+=vec3(1.,.96,.9)*pow(max(dot(n,normalize(S+V)),0.),pw)*(gl*.7+.04);
  c=mix(vec3(.85,.92,.94),c,smoothstep(0.,.10,w.y-wv));}
 o=vec4(c,1);}`;
const VL=H+`layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec3 e;uniform mat4 P,M;uniform vec2 R;uniform float px;out vec3 w;flat out float k;out float sd;void main(){vec4 A=P*M*vec4(a,1),B=P*M*vec4(b,1);vec2 s=normalize((B.xy/B.w-A.xy/A.w)*R+1e-6),n=vec2(-s.y,s.x);vec4 p=e.x<.5?A:B;w=(M*vec4(e.x<.5?a:b,1)).xyz;k=e.z;float W=(k>.5&&k<1.5?1.9:k>1.5?.9:1.35)*px;p.xy+=n*e.y*(W+1.)/R*p.w;p.z-=.0009*p.w;sd=e.y*(W+1.);gl_Position=p;}`;
const FL=H+common+`uniform float px;in vec3 w;flat in float k;in float sd;out vec4 o;void main(){float m=mode();float W=(k>.5&&k<1.5?1.9:k>1.5?.9:1.35)*px;float a=1.-smoothstep(W-.5,W+.7,abs(sd)*1.);vec3 c=vec3(.07,.19,.29);
 if(m>.5&&m<1.5){c=k>.5&&k<1.5?vec3(.85,.35,.15):vec3(1);a*=k>.5&&k<1.5?.95:.32;}if(m>1.5){if(k<.5||k>1.5)discard;if(w.y<.05)discard;c=mix(vec3(.50,.56,.60),vec3(.95),clamp(sd/W*.5+.5,0.,1.));}o=vec4(c,a);}`;
const prog=(v,f)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}};
let P1,P2,P3;try{P1=prog(H+`out vec2 q;void main(){q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(q,.9999,1);}`,FS_BG);P2=prog(VS,FS);P3=prog(VL,FL)}catch(e){console.warn(e.message);document.documentElement.classList.add('nogl');return}
const vao=()=>{const a=gl.createVertexArray(),b=gl.createBuffer();return{a,b,n:0}},A0=gl.createVertexArray(),A1=vao(),A2=vao();
gl.bindVertexArray(A1.a);gl.bindBuffer(gl.ARRAY_BUFFER,A1.b);[[0,3,0],[1,3,12],[2,1,24]].forEach(([i,n,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,28,o)});
gl.bindVertexArray(A2.a);gl.bindBuffer(gl.ARRAY_BUFFER,A2.b);[[0,3,0],[1,3,12],[2,3,24]].forEach(([i,n,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,36,o)});
const up=()=>{gl.bindBuffer(gl.ARRAY_BUFFER,A1.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.DYNAMIC_DRAW);A1.n=V.length/7;gl.bindBuffer(gl.ARRAY_BUFFER,A2.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(E),gl.DYNAMIC_DRAW);A2.n=E.length/9};
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
const inv=m=>{const a=Array.from(m),o=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];for(let i=0;i<4;i++){let p=i;for(let r=i+1;r<4;r++)if(Math.abs(a[r*4+i])>Math.abs(a[p*4+i]))p=r;for(let c=0;c<4;c++){[a[i*4+c],a[p*4+c]]=[a[p*4+c],a[i*4+c]];[o[i*4+c],o[p*4+c]]=[o[p*4+c],o[i*4+c]]}const d=a[i*4+i];for(let c=0;c<4;c++){a[i*4+c]/=d;o[i*4+c]/=d}for(let r=0;r<4;r++)if(r!==i){const f=a[r*4+i];for(let c=0;c<4;c++){a[r*4+c]-=f*a[i*4+c];o[r*4+c]-=f*o[i*4+c]}}}return new Float32Array(o)};
// ---- state
const S=window.boat={t:.5,goal:.5,a:0,b:0,wipe:1,yaw:.62,pitch:.2,vy:0,user:false};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let q=1,slow=0,W=0,Hc=0,last=0,built=-1,T=0,vis=true;
S.set=(m)=>{if(m===S.b&&S.wipe>0)return;S.a=S.b;S.b=m;S.wipe=calm?1:0};
function size(){const d=Math.min(devicePixelRatio||1,2)*q;W=Math.max(2,Math.round(cv.clientWidth*d));Hc=Math.max(2,Math.round(cv.clientHeight*d));if(cv.width!==W||cv.height!==Hc){cv.width=W;cv.height=Hc}return d}
const hd=document.querySelector('.go');
function draw(dt){const d=size();S.t+=(S.goal-S.t)*(calm?1:1-Math.exp(-dt*5));if(Math.abs(S.t-built)>.0004){build(S.t);up();built=S.t}
 if(S.wipe<1)S.wipe=Math.min(1,S.wipe+dt/1.5);const e=S.wipe,wipe=e<1?e*e*(3-2*e):1;
 const asp=W/Hc,wide=asp>1.15,cr0=cv.getBoundingClientRect(),bb=0,topf=(wide?.30:cl((hd.getBoundingClientRect().bottom-cr0.top)/cr0.height,.1,.7));
 const fov=.46,tf=Math.tan(fov/2),area=1-topf-bb;const need=(D.L*(Math.abs(Math.cos(S.yaw))*.98)+D.B*Math.abs(Math.sin(S.yaw))),fr=(wide?.60:.90)*mix(.72,1,S.t);
 let dist=need/(2*tf*asp*fr);dist=Math.max(dist,(D.top+D.dr+D.L*.10)/(2*tf*area*(wide?.98:.92)))+D.L*.18;
 const tg=[D.L*.47,(D.top-D.dr)*.42,0],cp=Math.cos(S.pitch),ey=[tg[0]+Math.sin(S.yaw)*cp*dist,tg[1]+Math.sin(S.pitch)*dist,tg[2]+Math.cos(S.yaw)*cp*dist];
 const z=nm(sub(ey,tg)),x=nm(cr([0,1,0],z)),y=cr(z,x),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const Vw=new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,ey),-dot(y,ey),-dot(z,ey),1]);const n=dist*.15,f=dist*40,g=1/tf;
 const sx=wide?.10:0,syy=(bb-topf)*(wide?.72:1)-(wide?.04:.03);const Pj=new Float32Array([g/asp,0,0,0,0,g,0,0,-sx,-syy,-(f+n)/(f-n),-1,0,0,-2*f*n/(f-n),0]);const VP=mul(Pj,Vw),iP=inv(VP);
 const sea=(S.b===2?wipe:0)+(S.a===2?1-wipe:0),pr=calm?0:(Math.sin(T*1.1)*.012+Math.sin(T*1.9)*.006)*sea,ro=calm?0:Math.sin(T*.8)*.018*sea,hv=calm?0:Math.sin(T*1.3)*.03*sea;
 const c=Math.cos(pr),s=Math.sin(pr),Mz=new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,D.L*.4*(1-c),hv-s*D.L*.4,0,1]),c2=Math.cos(ro),s2=Math.sin(ro),M=mul(Mz,new Float32Array([1,0,0,0,0,c2,s2,0,0,-s2,c2,0,0,0,0,1]));
 gl.viewport(0,0,W,Hc);gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);
 const use=o=>{const u=o.u;gl.useProgram(o.p);gl.uniform1f(u.T,calm?3:T);gl.uniform1f(u.wipe,wipe);gl.uniform1f(u.ma,S.a);gl.uniform1f(u.mb,S.b);gl.uniform1f(u.L,D.L);gl.uniform1f(u.B,D.B);gl.uniform1f(u.dr,D.dr);gl.uniform1f(u.Hh,D.F*1.42+D.dr);gl.uniform2f(u.R,W,Hc);gl.uniform3fv(u.eye,ey);gl.uniform1f(u.px,d*.5);gl.uniformMatrix4fv(u.P,false,VP);gl.uniformMatrix4fv(u.iP,false,iP);gl.uniformMatrix4fv(u.M,false,M)};
 gl.depthMask(false);gl.disable(gl.BLEND);use(P1);gl.bindVertexArray(A0);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true);
 use(P2);gl.bindVertexArray(A1.a);gl.drawArrays(gl.TRIANGLES,0,A1.n);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);use(P3);gl.bindVertexArray(A2.a);gl.drawArrays(gl.TRIANGLES,0,A2.n);gl.depthMask(true)}
S.draw=draw;S.kick=()=>{if(calm||!vis)draw(1)};
function loop(n){if(!vis)return;const dt=Math.min(.05,(n-last)/1000||.016),raw=n-last;last=n;T+=dt;if(!S.drag){S.yaw+=S.vy;S.vy*=.93;if(!S.touched)S.yaw=.62+Math.sin(T*.22)*.16}draw(dt);
 if(raw>40&&raw<900){if(++slow>14&&q>.4){q*=.75;slow=0}}else slow=Math.max(0,slow-1);requestAnimationFrame(loop)}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();vis=false;document.documentElement.classList.add('nogl')});
try{draw(1);document.documentElement.classList.add('gl')}catch(e){console.warn(e);document.documentElement.classList.add('nogl');return}
if(calm){S.yaw=.62;new ResizeObserver(()=>draw(1)).observe(cv);document.fonts&&document.fonts.ready.then(()=>draw(1))}
else{requestAnimationFrame(loop);new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=true;last=performance.now();requestAnimationFrame(loop)}else vis=v}).observe(cv)}
// turn the boat
let id=null,px=0,py=0;cv.addEventListener('pointerdown',e=>{id=e.pointerId;px=e.clientX;py=e.clientY;S.drag=S.touched=true;cv.setPointerCapture(id);cv.classList.add('hold')});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dx=e.clientX-px,dy=e.clientY-py;px=e.clientX;py=e.clientY;S.vy=-dx*.0035;S.yaw+=-dx*.0055;if(e.pointerType==='mouse')S.pitch=cl(S.pitch+dy*.003,.06,.75);if(calm)draw(1)});
const end=()=>{id=null;S.drag=false;cv.classList.remove('hold')};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
})();
