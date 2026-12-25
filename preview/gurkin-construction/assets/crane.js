// A small crane that sets a steel platform, piece by piece. Drag the load, or let it work.
(function(){
const cv=document.getElementById('yard'),root=document.documentElement;const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
if(!gl){root.classList.add('nogl');return}
const mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=t=>{t=cl(t);return t*t*(3-2*t)},add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],len=a=>Math.hypot(a[0],a[1],a[2]),nm=a=>mul(a,1/(len(a)||1)),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],lerp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// materials: 0 matte 1 galvanized 2 grating 3 paint 4 outline 5 glass 6 wood
const YE=[.96,.72,.02],GA=[.60,.63,.65],OX=[.40,.115,.09],WH=[.90,.90,.88],BK=[.05,.055,.06],DK=[.17,.18,.19];
// ---- parts lists: [shape(0 box,1 cylinder y,2 ball), center, size, color, mat, axis?]
const beamX=(l,y,c=OX,m=0)=>[[0,[0,y,0],[l,.035,.26],c,m],[0,[0,y-.36,0],[l,.035,.26],c,m],[0,[0,y-.18,0],[l,.34,.03],c,m]];
const beamZ=(l,y,c=OX,m=0)=>beamX(l,y,c,m).map(p=>[p[0],[p[1][2],p[1][1],p[1][0]],[p[2][2],p[2][1],p[2][0]],p[3],p[4]]);
const tube=(a,b,r,c=YE,m=3)=>[1,mul(add(a,b),.5),[r*2,len(sub(b,a)),r*2],c,m,nm(sub(b,a))];
const railX=(l,n)=>{const o=[];for(const y of [.55,1.07])o.push(tube([-l/2,y,0],[l/2,y,0],.032));for(let i=0;i<=n;i++){const x=-l/2+l*i/n;o.push(tube([x,0,0],[x,1.07,0],.032))}o.push([0,[0,.07,0],[l,.13,.02],YE,3]);return o};
const railZ=(l,n)=>railX(l,n).map(p=>[p[0],[p[1][2],p[1][1],p[1][0]],p[5]?p[2]:[p[2][2],p[2][1],p[2][0]],p[3],p[4],p[5]&&[p[5][2],p[5][1],p[5][0]]]);
const grate=(l,w)=>[[0,[0,0,0],[l,.05,w],GA,2],[0,[0,0,w/2],[l,.07,.02],GA,1],[0,[0,0,-w/2],[l,.07,.02],GA,1],[0,[l/2,0,0],[.02,.07,w],GA,1],[0,[-l/2,0,0],[.02,.07,w],GA,1]];
const H=3.1,X=4,Z=2.1,DY=H+.05;
const stairs=()=>{const o=[],n=11,run=3.5;for(const z of [-.48,.48]){const a=[0,0,z],b=[run,-DY,z],d=nm(sub(b,a));o.push([0,mul(add(a,b),.5),[len(sub(b,a)),.24,.04],GA,1,null,d]);for(const h of [.55,1.02])o.push(tube([0,h,z],[run,-DY+h,z],.03));for(let i=0;i<4;i++){const t=.02+i*.32;o.push(tube([run*t,-DY*t,z],[run*t,-DY*t+1.02,z],.03))}}for(let i=0;i<n;i++){const t=(i+.6)/n;o.push([0,[run*t,-DY*t,0],[.3,.045,.94],GA,1])}return o};
// pieces: parts, place, pick height, sling half-width (x,z)
const PC=[{p:beamX(2*X+.26,0),at:[0,H,Z],s:[2,0]},{p:beamX(2*X+.26,0),at:[0,H,-Z],s:[2,0]},
{p:beamZ(2*Z-.1,0),at:[-X,H,0],s:[0,1.1]},{p:beamZ(2*Z-.1,0),at:[0,H,0],s:[0,1.1]},{p:beamZ(2*Z-.1,0),at:[X,H,0],s:[0,1.1]},
{p:grate(X+.1,2*Z+.3),at:[-X/2-.02,DY,0],s:[1.2,1.2]},{p:grate(X+.1,2*Z+.3),at:[X/2+.02,DY,0],s:[1.2,1.2]},
{p:railX(2*X+.2,6),at:[0,DY+.03,-Z-.1],s:[1.8,0],top:1.07},{p:railZ(2*Z+.2,3),at:[-X-.1,DY+.03,0],s:[0,1],top:1.07},{p:stairs(),at:[X+.16,DY,0],s:[.9,0],top:.1,off:[1.6,-.5,0]},{p:railX(2*X+.2,6),at:[0,DY+.03,Z+.1],s:[1.8,0],top:1.07}];
const START=3;
const base=[];{const W=(x,z)=>{for(const s of [-1,1])base.push([0,[x,H/2-.1,z+s*.13],[.28,H-.2,.035],OX,0]);base.push([0,[x,H/2-.1,z],[.03,H-.2,.25],OX,0],[0,[x,.17,z],[.5,.035,.5],OX,0],[0,[x,.07,z],[.95,.18,.95],[.66,.65,.62],0]);for(const a of [-.18,.18])for(const b of [-.18,.18])base.push([1,[x+a,.21,z+b],[.05,.09,.05],GA,1])};
 for(const x of [-X,0,X])for(const z of [-Z,Z])W(x,z);
 for(const z of [-Z,Z])for(const s of [-1,1])base.push(tube([s*X,H-.55-.0,z],[s*(X-1.05),H-.38,z],.0001,OX,0));
 // steel waiting on timbers
 for(const x of [-6.9,-4.1])base.push([0,[x,.09,5.2],[.2,.18,2.4],[.52,.37,.22],6]);for(let i=0;i<4;i++)for(const q of beamX(4.6,0))base.push([q[0],add(q[1],[-5.5,.57,4.4+i*.42]),q[2],i%2?GA:OX,i%2?1:0]);
 // cones
 for(const [x,z] of [[-7.6,3.2],[-2.4,5.6],[6.2,3.6]])base.push([0,[x,.025,z],[.42,.05,.42],[.93,.27,.05],0],[3,[x,.38,z],[.3,.7,.3],[.95,.29,.05],0],[3,[x,.42,z],[.235,.2,.235],[.95,.95,.93],0]);
}
const CB=[8.6,1.55,-5.2];// crane pedestal on the truck
const truck=[];{const T=(x,y,z,a,b,c,co,m=3,ax,dir)=>truck.push([0,[x,y,z],[a,b,c],co,m,ax,dir]);const z0=CB[2];
 T(9.9,.78,z0,9.6,.26,.95,BK,0);T(8.0,1.1,z0,6.6,.16,2.5,DK,0);T(8.0,1.2,z0,6.6,.06,2.46,[.44,.33,.22],6);for(const s of [-1,1])T(8,1.12,z0+s*1.26,6.6,.2,.05,WH);
 T(12.7,1.75,z0,1.9,1.5,2.3,WH);T(12.55,2.62,z0,1.45,.5,2.14,WH);T(14.25,1.42,z0,1.5,.85,2.0,WH);T(12.75,2.42,z0,1.5,.62,2.33,[.05,.08,.10],5);T(13.55,2.35,z0,.25,.72,2.0,[.05,.08,.10],5,null,nm([.45,.9,0]));T(15.02,1.35,z0,.06,.6,1.4,[.25,.26,.27],1);T(15.05,.85,z0,.2,.26,2.25,[.72,.74,.75],1);for(const s of [-1,1]){T(15.04,1.42,z0+s*.85,.06,.2,.26,[1,.97,.85],0);T(13.6,2.0,z0+s*1.36,.1,.42,.18,BK,0);T(14.3,1.12,z0+s*1.02,1.35,.12,.34,BK,0)}
 for(const x of [6.0,7.35,14.25])for(const s of [-1,1]){truck.push([1,[x,.52,z0+s*1.0],[1.04,.36,1.04],[.045,.045,.05],0,[0,0,1]],[1,[x,.52,z0+s*1.19],[.56,.03,.56],[.78,.79,.79],1,[0,0,1]],[1,[x,.52,z0+s*1.21],[.22,.07,.22],[.3,.3,.3],1,[0,0,1]])}
 for(const x of [4.9,10.9])for(const s of [-1,1]){T(x,.95,z0+s*1.7,.24,.2,1.3,WH);truck.push([1,[x,.5,z0+s*2.3],[.16,.95,.16],[.7,.72,.73],1]);T(x,.05,z0+s*2.3,.6,.1,.6,[.5,.36,.22],6)}
 truck.push([1,[CB[0],1.6,z0],[1.0,.8,1.0],DK,0]);
}
// the crew: hard hats in the maroon from their photos
function crew(o,x,z,y,yaw,arm){const c=Math.cos(yaw),s=Math.sin(yaw),q=(a,b,d)=>[x+a*c+d*s,y+b,z-a*s+d*c],ME=[.62,.63,.63],VE=[.68,.88,.08],JE=[.12,.17,.27];
 for(const k of [-1,1])o.push(tube(q(0,.06,.1*k),q(0,.86,.09*k),.082,JE,0),[0,q(.05,.05,.1*k),[.27,.1,.12],BK,0,null,[c,0,-s]]);
 o.push([1,q(0,1.13,0),[.32,.62,.44],VE,0],[1,q(0,1.13,0),[.325,.06,.445],[.93,.93,.88],0]);const L=q(.02,1.36,-.23),R=q(.02,1.36,.23);
 if(arm){o.push(tube(L,q(.14,1.62,-.38),.052,VE,0),tube(q(.14,1.62,-.38),q(.2,1.95,-.34),.045,ME,0))}else o.push(tube(L,q(.06,.88,-.3),.05,VE,0));o.push(tube(R,q(.08,.88,.3),.05,VE,0),tube(q(0,1.42,0),q(0,1.56,0),.055,ME,0),[2,q(.01,1.66,0),[.21,.26,.2],ME,0],[2,q(.005,1.735,0),[.285,.22,.27],[.30,.045,.055],3],[1,q(.03,1.715,0),[.35,.02,.3],[.30,.045,.055],3])}
// ---- meshes
const ST=16;function mesh(k){const v=[];const t=(a,b,c,na,nb,nc)=>v.push(...a,...na,...b,...(nb||na),...c,...(nc||na));
 if(k===0){for(const [n,u] of [[[1,0,0],[0,1,0]],[[-1,0,0],[0,1,0]],[[0,1,0],[0,0,1]],[[0,-1,0],[0,0,1]],[[0,0,1],[1,0,0]],[[0,0,-1],[1,0,0]]]){const w=cr(n,u),p=(a,b)=>add(add(mul(n,.5),mul(u,a*.5)),mul(w,b*.5));t(p(-1,-1),p(1,-1),p(1,1),n);t(p(-1,-1),p(1,1),p(-1,1),n)}}
 else if(k===2){const g=(i,j)=>{const a=i/10*Math.PI,b=j/16*6.28318;return[Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)]};for(let i=0;i<10;i++)for(let j=0;j<16;j++){const A=g(i,j),B=g(i+1,j),C=g(i+1,j+1),D=g(i,j+1);t(mul(A,.5),mul(B,.5),mul(C,.5),A,B,C);t(mul(A,.5),mul(C,.5),mul(D,.5),A,C,D)}}
 else for(let i=0;i<ST;i++){const a=i/ST*6.28318,b=(i+1)/ST*6.28318,T=k===3?.12:1,A=[Math.cos(a),0,Math.sin(a)],B=[Math.cos(b),0,Math.sin(b)],p=(q,y,r)=>[q[0]*.5*r,y,q[2]*.5*r],a0=p(A,-.5,1),b0=p(B,-.5,1),a1=p(A,.5,T),b1=p(B,.5,T);t(a0,b0,b1,A,B,B);t(a0,b1,a1,A,B,A);t([0,.5,0],b1,a1,[0,1,0]);t([0,-.5,0],a0,b0,[0,-1,0])}return new Float32Array(v)}
const M=[0,1,2,3].map(k=>{const d=mesh(k),a=gl.createVertexArray(),b=gl.createBuffer(),ib=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);for(const i of [0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}gl.bindBuffer(gl.ARRAY_BUFFER,ib);for(let i=0;i<5;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,80,i*16);gl.vertexAttribDivisor(2+i,1)}return{a,ib,n:d.length/6,d:[],c:0}});
// push a part, placed at o with a yaw-free tilt basis
function put(p,o,tilt,co,mat){let c=p[1],[sx,sy,sz]=p[2],x=[1,0,0],y=[0,1,0],z=[0,0,1];if(p[5]){y=p[5];x=Math.abs(y[1])>.9?nm(cr(y,[0,0,1])):nm(cr([0,1,0],y));if(Math.abs(y[1])>.9)x=nm(sub([1,0,0],mul(y,y[0])));z=cr(x,y)}else if(p[6]){x=p[6];z=nm(cr(x,[0,1,0]));y=cr(z,x)}
 if(tilt){const r=v=>add(add(mul(tilt[0],v[0]),mul(tilt[1],v[1])),mul(tilt[2],v[2]));c=r(c);x=r(x);y=r(y);z=r(z)}c=add(c,o);const k=co||p[3];M[p[0]].d.push(x[0]*sx,x[1]*sx,x[2]*sx,sx,y[0]*sy,y[1]*sy,y[2]*sy,sy,z[0]*sz,z[1]*sz,z[2]*sz,sz,c[0],c[1],c[2],0,k[0],k[1],k[2],mat===undefined?p[4]:mat)}
// ---- shaders
const HD=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;`;
const CM=`uniform vec3 eye;uniform float T;uniform mat4 LP;uniform sampler2DShadow sm;const vec3 S=normalize(vec3(-.52,.68,.62));
float h1(vec2 p){uvec2 q=uvec2(ivec2(floor(p)))*uvec2(1597334673u,3812015801u);uint n=(q.x^q.y)*1597334673u;return float(n>>8)/16777215.;}
float ns(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float shd(vec3 w,float b){vec4 q=LP*vec4(w,1);vec3 c=q.xyz*.5+.5;if(c.x<.01||c.y<.01||c.x>.99||c.y>.99)return 1.;float s=0.;for(int i=0;i<4;i++){vec2 o=vec2(float(i&1),float(i>>1))-.5;s+=texture(sm,vec3(c.xy+o*1.5/float(textureSize(sm,0).x),c.z-b));}return s*.25;}
vec3 skyc(vec3 d){float h=max(d.y,0.);return mix(vec3(.90,.94,.955),vec3(.52,.72,.89),pow(h,.62)*1.25);}`;
const VB=HD+`out vec2 q;void main(){q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(q,.99999,1);}`;
const FB=HD+CM+`uniform mat4 iP;in vec2 q;out vec4 o;
float trees(float a,float k){float x=a*mix(44.,56.,k)+k*9.;return .50+.34*fbm(vec2(x,k*5.))+.30*ns(vec2(x*2.7,k+3.))+.12*ns(vec2(x*11.,k));}
void main(){vec4 a=iP*vec4(q,-1,1),b=iP*vec4(q,1,1);vec3 rd=normalize(b.xyz/b.w-a.xyz/a.w);vec3 c;
 if(rd.y>-.0005){c=skyc(rd);vec2 p=rd.xz/(rd.y+.10);float f=fbm(p*.62+vec2(T*.006,4.2));float d=smoothstep(.50,.78,f)*smoothstep(.0,.22,rd.y);float li=fbm(p*.62+vec2(T*.006,4.2)+vec2(-.09,.07));c=mix(c,mix(vec3(.80,.85,.90),vec3(1.),clamp(.55+(f-li)*3.6,0.,1.)),d*.92);}
 else{float t=-eye.y/rd.y;vec3 p=eye+rd*t;float n=fbm(p.xz*.35),m=ns(p.xz*9.),g=ns(p.xz*34.);c=mix(vec3(.70,.63,.52),vec3(.56,.49,.39),n);c*=.90+.12*m+.08*g*exp(-t*.02);
  float tr=0.;for(int i=0;i<2;i++){float z=p.z+3.95+float(i)*2.1+sin(p.x*.11)*.35*step(9.,p.x);tr+=smoothstep(.36,.1,abs(z))*(.6+.4*step(.5,fract(p.x*2.6+abs(z)*.8)));}c=mix(c,vec3(.42,.36,.29),tr*.45*smoothstep(3.,6.,p.x));
  float gr=smoothstep(.50,.72,n+smoothstep(14.,46.,length(p.xz-vec2(2,0)))*.42)*.9;c=mix(c,mix(vec3(.42,.45,.22),vec3(.58,.57,.33),ns(p.xz*2.5))*(.8+.35*m),gr);
  vec2 k=abs(p.xz-vec2(0.,0.))-vec2(5.15,3.25);float sl=max(k.x,k.y);if(sl<0.){c=vec3(.69,.68,.655)*(.93+.08*fbm(p.xz*3.)+.03*g);float j=min(abs(fract(p.x/3.43+.5)-.5)*3.43,abs(p.z)<.03?abs(p.z):1.);c*=1.-.35*(1.-smoothstep(.0,.03,j));}c*=1.-.4*exp(-max(sl,0.)*9.)*step(0.,sl);
  float s=shd(p,.0016);c*=mix(vec3(.40,.47,.58),vec3(1.10,1.04,.95),s);c=mix(c,vec3(.83,.88,.90),1.-exp(-t*t*.000012));}
 float az=atan(rd.x,-rd.z),e=rd.y;for(int i=0;i<2;i++){float k=float(i),ft=-eye.y/mix(150.,88.,k),tr=trees(az,k),hh=ft+mix(.050,.058,k)*tr;if(i==0)hh=max(hh,-.006+.026*tr);if(e<hh&&e>ft-.012){float u=(e-ft)/(hh-ft);float lf=fbm(vec2(az*150.,e*260.)+k*5.);vec3 tc=mix(vec3(.37,.46,.42),mix(vec3(.15,.22,.12),vec3(.33,.43,.21),lf*1.1+u*.25-.1),k);tc*=.62+.62*smoothstep(0.,.75,u+lf*.3);tc=mix(tc,vec3(.33,.27,.20),k*(1.-smoothstep(.10,.34,u))*step(.72,ns(vec2(az*230.,1.)))*.8);c=mix(c,mix(tc,vec3(.74,.82,.86),mix(.55,.20,k)),smoothstep(ft-.012,ft-.002,e)*(1.-smoothstep(hh-.0016,hh,e)));}}
 o=vec4(pow(c,vec3(1.)),1);}`;
const VI=HD+`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec4 X;layout(location=3)in vec4 Y;layout(location=4)in vec4 Z;layout(location=5)in vec4 C;layout(location=6)in vec4 K;uniform mat4 VP;out vec3 w,N,l;out vec3 k;flat out float m;flat out vec3 sz;void main(){w=X.xyz*a.x+Y.xyz*a.y+Z.xyz*a.z+C.xyz;N=X.xyz/(X.w*X.w)*n.x+Y.xyz/(Y.w*Y.w)*n.y+Z.xyz/(Z.w*Z.w)*n.z;sz=vec3(X.w,Y.w,Z.w);l=a*sz;k=K.rgb;m=K.a;gl_Position=VP*vec4(w,1);}`;
const GR=`bool hole(vec3 l){vec2 a=abs(fract(l.xz/vec2(.46,.105)-.5)-.5)*vec2(.46,.105);return a.x>.022&&a.y>.017;}`;
const FI=HD+CM+GR+`in vec3 w,N,l;in vec3 k;flat in float m;flat in vec3 sz;out vec4 o;void main(){vec3 V=normalize(eye-w),n=normalize(N);float al=1.;if(m>1.5&&m<2.5){vec2 per=vec2(.46,.105),hw=vec2(.026,.02),f=max(fwidth(l.xz),vec2(1e-4)),a=abs(fract(l.xz/per-.5)-.5)*per;vec2 cv=clamp((hw-a)/f+.5,0.,1.)*min(vec2(1.),2.*hw/f);cv=mix(cv,2.*hw/per,smoothstep(.35,.9,f/per));al=1.-(1.-cv.x)*(1.-cv.y);al=mix(al,1.,.10+.55*pow(1.-abs(dot(V,n)),4.));if(abs(n.y)<.5)al=1.;}
 if(m>3.5&&m<4.5){float st=smoothstep(.45,.55,fract((w.x+w.y+w.z)*2.2-T*.55));o=vec4(mix(vec3(1.,.80,.05),vec3(1.,.93,.55),st),.30+.34*st);return;}
 if(dot(n,V)<0.)n=-n;vec3 c=k;float gl=.05,pw=24.;if(m>.5&&m<2.5){float s=ns(l.xz*31.+l.y*23.)*.5+ns(l.xy*47.+3.)*.5;c*=.84+.32*s;gl=.28;pw=36.;}else if(m>2.5&&m<3.5){gl=.34;pw=70.;}else if(m>4.5&&m<5.5){gl=.9;pw=160.;}else if(m>5.5){c*=.8+.3*ns(vec2(l.x*2.,l.z*60.+l.y*60.));}else c*=.94+.1*ns(l.xz*19.+l.y*13.);
 float s=shd(w+n*.03,.0012),d=max(dot(n,S),0.)*s;vec3 am=mix(vec3(.40,.37,.32),vec3(.60,.70,.82),n.y*.5+.5);am*=.72+.28*smoothstep(0.,.7,w.y);
 vec3 r=reflect(-V,n);float fr=(.05+.95*pow(1.-max(dot(n,V),0.),5.))*gl;vec3 e=r.y>0.?skyc(r):vec3(.50,.46,.39);c=c*(am*.78+vec3(1.12,1.05,.94)*d)+vec3(1.,.97,.9)*pow(max(dot(n,normalize(S+V)),0.),pw)*gl*s;c=mix(c,e,clamp(fr+gl*.10,0.,1.));
 float ds=length(w-eye);c=mix(c,vec3(.83,.88,.90),1.-exp(-ds*ds*.000012));o=vec4(c,al);}`;
const FS=HD+GR+`in vec3 w,N,l;in vec3 k;flat in float m;flat in vec3 sz;void main(){if(m>1.5&&m<2.5&&hole(l))discard;}`;
const VD=HD+`layout(location=0)in vec4 a;uniform mat4 VP;uniform float px;out float t;void main(){t=a.w;gl_Position=VP*vec4(a.xyz,1);gl_PointSize=px*(26.+70.*(1.-a.w))/gl_Position.w;}`,FD=HD+`in float t;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;o=vec4(.80,.74,.64,(1.-smoothstep(.2,1.,d))*t*.32);}`;
const prog=(v,f)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}};
let PB,PI,PS,PD;try{PB=prog(VB,FB);PI=prog(VI,FI);PS=prog(VI,FS);PD=prog(VD,FD)}catch(e){console.warn(e.message);root.classList.add('nogl');return}
const soft=/swiftshader|llvmpipe|software/i.test((()=>{const e=gl.getExtension('WEBGL_debug_renderer_info');return e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):''})()),SZ=soft?1024:2048;
const smt=gl.createTexture(),fbo=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,smt);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SZ,SZ);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,smt,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
const A0=gl.createVertexArray(),dv=gl.createVertexArray(),db=gl.createBuffer();gl.bindVertexArray(dv);gl.bindBuffer(gl.ARRAY_BUFFER,db);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);
const mm=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
const inv=m=>{const a=Array.from(m),o=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];for(let i=0;i<4;i++){let p=i;for(let r=i+1;r<4;r++)if(Math.abs(a[r*4+i])>Math.abs(a[p*4+i]))p=r;for(let c=0;c<4;c++){[a[i*4+c],a[p*4+c]]=[a[p*4+c],a[i*4+c]];[o[i*4+c],o[p*4+c]]=[o[p*4+c],o[i*4+c]]}const d=a[i*4+i];for(let c=0;c<4;c++){a[i*4+c]/=d;o[i*4+c]/=d}for(let r=0;r<4;r++)if(r!==i){const f=a[r*4+i];for(let c=0;c<4;c++){a[r*4+c]-=f*a[i*4+c];o[r*4+c]-=f*o[i*4+c]}}}return new Float32Array(o)};
const view=(e,t)=>{const z=nm(sub(e,t)),x=nm(cr([0,1,0],z)),y=cr(z,x);return{m:new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]),x,y,z}};
const SD=nm([-.52,.68,.62]),lv=view(add([3,2,-1],mul(SD,30)),[3,2,-1]),LP=mm(new Float32Array([1/12.5,0,0,0,0,1/10.5,0,0,0,0,-2/56,0,0,0,-1-2*2/56,1]),lv.m);
const PT=prog(HD+`layout(location=0)in vec3 a;uniform mat4 VP;uniform vec3 o,x,y;out vec2 t;void main(){t=vec2(a.x,1.-a.y);gl_Position=VP*vec4(o+x*(a.x-.5)+y*(a.y-.5),1);}`,HD+`uniform sampler2D tx;in vec2 t;out vec4 o;void main(){o=vec4(.05,.055,.06,texture(tx,t).a*.94);}`);
const tv=gl.createVertexArray(),tb=gl.createBuffer(),tx=gl.createTexture();gl.bindVertexArray(tv);gl.bindBuffer(gl.ARRAY_BUFFER,tb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,0,1,1,0,0,0,0,1,1,0,0,1,0]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
function letter(){const c=document.createElement('canvas');c.width=1024;c.height=128;const g=c.getContext('2d');g.font='800 124px Shoulders,Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('GURKIN CO.',512,70,1000);gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
let BM=null;function sign(VP){if(!BM)return;gl.useProgram(PT.p);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.bindTexture(gl.TEXTURE_2D,tx);gl.uniform1i(PT.u.tx,0);gl.uniformMatrix4fv(PT.u.VP,false,VP);gl.bindVertexArray(tv);const {b,x,y,z,L}=BM,s=dot(sub(cam.e,b),z)>0?1:-1,rt=dot(x,cam.v.x)>0?1:-1;gl.uniform3fv(PT.u.o,add(add(add(b,mul(x,.215*L)),mul(z,s*.228)),mul(y,.03)));gl.uniform3fv(PT.u.x,mul(x,2.9*rt));gl.uniform3fv(PT.u.y,mul(y,.37));gl.drawArrays(gl.TRIANGLES,0,6);gl.disable(gl.BLEND);gl.bindTexture(gl.TEXTURE_2D,smt)}
// ---- state
const Y=window.yard={n:START,total:PC.length,st:'carry',u:0,user:null,idle:9,fast:false,on:()=>{}};let T=0,W=0,Hc=0,q=1,slow=0,vis=true,last=0,cam=null,dust=[],flash=[];
const PILE=[-5.4,1.5,4.9],grab=i=>{const p=PC[i],o=p.off||[0,0,0];return add(add(p.at,o),[0,(p.top||0)+.02,0])};// pick point when set
let tip=[1,9.3,0],hook=[1,6.9,0],vel=[0,0,0],want=[1,7,0];const SL=1.35;// sling height
function cur(){return Y.n<PC.length?PC[Y.n]:null}
function start(i){Y.n=i;Y.st='carry';Y.u=0;Y.on(Y.n)}
Y.next=()=>{if(Y.st==='done')return;Y.fast=true;Y.idle=9;Y.user=null;if(calm){place()}};Y.reset=()=>{start(START);want=[1,7,0];Y.fast=false;if(calm){settle();draw(0)}};
function place(){const p=PC[Y.n];const g=grab(Y.n);if(!calm)for(let i=0;i<14;i++)dust.push([g[0]+(Math.random()-.5)*(p.s[0]*2+.6),p.at[1]-.1,g[2]+(Math.random()-.5)*(p.s[1]*2+.6),1,(Math.random()-.5)*.8,Math.random()*.5,(Math.random()-.5)*.8]);
 Y.n++;Y.fast=false;Y.on(Y.n);if(Y.n>=PC.length){Y.st='done';Y.u=0}else{Y.st='empty';Y.u=0}if(calm){settle();draw(0)}}
function settle(){if(Y.n<PC.length){Y.st='carry';hook=add(grab(Y.n),[0,SL+1.5,0])}else{Y.st='done';hook=[4.4,7.4,-2.4]}tip=[hook[0],9.3,hook[2]];vel=[0,0,0]}
function step(dt){T+=dt;Y.idle+=dt;Y.u+=dt;const g=cur()?add(grab(Y.n),[0,SL,0]):[4.4,7.4,-2.4],auto=!Y.user&&Y.idle>1.6;
 if(Y.st==='carry'){if(Y.user){want=Y.user}else if(auto){const hi=add(g,[0,1.5,0]),d=Math.hypot(hook[0]-g[0],hook[2]-g[2]);if(d>(Y.fast?1.2:.35)&&Y.u<9)want=hi;else want=add(g,[0,-.05,0]);}
  const d=len(sub(hook,g));if(d<(Y.user?.75:Y.fast?.95:.42)||Y.fast&&!Y.user&&Y.u>.8){Y.dur=Math.min(.8,.36+d*.16);Y.st='set';Y.u=0;Y.h0=hook.slice()}}
 else if(Y.st==='set'){const t=ss(Y.u/Y.dur);hook=lerp(Y.h0,g,t);tip[0]=mix(tip[0],g[0],.2);tip[2]=mix(tip[2],g[2],.2);vel=[0,0,0];if(Y.u>Y.dur+.04)place();}
 else if(Y.st==='empty'){// back for the next piece, swung in from the side
  const a=PC[Y.n-1],h=add(grab(Y.n-1),[0,SL,0]);want=Y.u<.35?add(h,[0,1.4,0]):[mix(g[0],8,.62),7.0,mix(g[2],-3,.55)];if(Y.u>(Y.fast?.35:.85)){Y.st='carry';Y.u=0;Y.grow=0}}
 else want=[4.4+Math.sin(T*.25)*.5,7.4,-2.4];
 Y.grow=cl((Y.grow??1)+dt*3.2);
 if(Y.st!=='set'){// boom tip chases, load hangs below it
  const k=1-Math.exp(-dt*(Y.user?7:Y.fast?9:4.2));tip[0]+=(want[0]-tip[0])*k;tip[2]+=(want[2]-tip[2])*k;tip[1]=9.3;Y.L=mix(Y.L||3.4,Math.max(1.2,tip[1]-want[1]),k);
  vel[1]-=9.8*dt;const dp=Math.exp(-dt*(Y.user?1.7:Y.fast?6:3));vel=mul(vel,dp);let p=add(hook,mul(vel,dt));let d=sub(p,tip);const l=len(d);p=add(tip,mul(d,Y.L/l));vel=mul(sub(p,hook),1/Math.max(dt,.004));const s=len(vel);if(s>7)vel=mul(vel,7/s);const ox=p[0]-tip[0],oz=p[2]-tip[2],oh=Math.hypot(ox,oz),mx=Y.L*.42;if(oh>mx){const f=mx/oh;p[0]=tip[0]+ox*f;p[2]=tip[2]+oz*f;vel=mul(vel,.8)}p[1]=tip[1]-Math.sqrt(Math.max(.2,Y.L*Y.L-(p[0]-tip[0])**2-(p[2]-tip[2])**2));hook=p}
 dust=dust.filter(d=>{d[3]-=dt*1.1;d[0]+=d[4]*dt;d[1]+=d[5]*dt;d[2]+=d[6]*dt;return d[3]>0})}
const go=document.querySelector('.go');
function scene(){for(const m of M)m.d.length=0;for(const p of base)put(p,[0,0,0]);for(const p of truck)put(p,[0,0,0]);
 for(let i=0;i<Math.min(Y.n,PC.length);i++)for(const p of PC[i].p)put(p,PC[i].at);
 const men=[];const dn=Y.n>=PC.length,a=Math.atan2(-(hook[2]-4.6),hook[0]+1.2);crew(men,-1.3,4.75,0,a*.6+.5,1);crew(men,7.1,2.6,0,2.5,0);if(dn)crew(men,-2.3,.4,DY+.03,-.9,0);for(const p of men)put(p,[0,0,0]);
 // boom
 const b=[CB[0],2.25,CB[2]],d=sub(tip,b),L=len(d),x=nm(d),z=nm(cr(x,[0,1,0])),y=cr(z,x),bx=(s,e,h,w,c,off=0,m=3)=>{const at=add(add(b,mul(x,(s+e)/2*L)),mul(y,off));M[0].d.push(...mul(x,(e-s)*L),(e-s)*L,...mul(y,h),h,...mul(z,w),w,...at,0,...c,m)};
 BM={b,x,y,z,L};bx(-.07,.42,.58,.44,WH);bx(.40,.72,.46,.34,WH);bx(.70,1.0,.35,.25,WH);bx(.405,.425,.66,.5,DK);bx(.705,.725,.53,.4,DK);bx(.965,1.02,.5,.2,DK,-.08);bx(-.06,.10,.2,.7,DK,-.32,0);
 const cy=add(add(b,mul(x,.24*L)),mul(y,-.3));put(tube([b[0]-Math.sign(b[0]-tip[0])*.75,1.75,b[2]+(tip[2]-b[2])*.07],cy,.095,[.72,.74,.75],1),[0,0,0]);
 // hook and slings
 const C=[.09,.09,.1],hk=hook;put(tube(tip,add(hk,[0,.35,0]),.022,C,0),[0,0,0]);put(tube(add(tip,[.07,0,0]),add(hk,[.07,.35,0]),.022,C,0),[0,0,0]);put([0,add(hk,[.03,.28,0]),[.24,.36,.17],YE,3],[0,0,0]);put([1,add(hk,[.03,.02,0]),[.07,.22,.07],DK,1],[0,0,0]);
 const p=cur();if(p&&Y.st!=='empty'){const up=nm(lerp([0,1,0],nm(sub(tip,hk)),Y.st==='set'?0:.8)),xx=nm(cr(up,[0,0,1])),R=[xx,up,cr(xx,up)],rot=v=>add(add(mul(R[0],v[0]),mul(R[1],v[1])),mul(R[2],v[2])),o=p.off||[0,0,0],g=Y.st==='carry'?ss(Y.grow??1):1;
  const at=add(hk,rot(mul([-o[0],-SL-(p.top||0)-.02-o[1],-o[2]],1)));if(g>.02){const S0=M.map(m=>m.d.length);for(const q of p.p)put(q,at,R);if(g<1)M.forEach((m,i)=>{for(let j=S0[i];j<m.d.length;j+=20){for(const k of [0,1,2,3,4,5,6,7,8,9,10,11])m.d[j+k]*=g;const c=[m.d[j+12],m.d[j+13],m.d[j+14]],n=lerp(hk,c,g);m.d[j+12]=n[0];m.d[j+13]=n[1];m.d[j+14]=n[2]}})}
  const y0=-SL-.02;const ps=p.s[0]&&p.s[1]?[[1,1],[1,-1],[-1,1],[-1,-1]]:p.s[0]?[[1,0],[-1,0]]:[[0,1],[0,-1]];for(const s of ps)put(tube(hk,add(hk,rot([p.s[0]*s[0]*g,y0*g,p.s[1]*s[1]*g])),.016,C,0),[0,0,0])}
 // where it goes
 Y.gh=M.map(m=>m.d.length/20);if(p&&Y.st!=='set')for(const q of p.p)put(q,p.at,null,null,4);
 M.forEach((m,i)=>{gl.bindBuffer(gl.ARRAY_BUFFER,m.ib);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.d),gl.DYNAMIC_DRAW);m.c=m.d.length/20})}
function inst(from){M.forEach((m,i)=>{const a=from?Y.gh[i]:0,n=from?m.c-a:Y.gh[i];if(n<1)return;gl.bindVertexArray(m.a);if(from){gl.bindBuffer(gl.ARRAY_BUFFER,m.ib);for(let k=0;k<5;k++)gl.vertexAttribPointer(2+k,4,gl.FLOAT,false,80,a*80+k*16)}gl.drawArraysInstanced(gl.TRIANGLES,0,m.n,n);if(from)for(let k=0;k<5;k++)gl.vertexAttribPointer(2+k,4,gl.FLOAT,false,80,k*16)})}
function draw(dt){const dpr=Math.min(devicePixelRatio||1,2)*q;W=Math.max(2,Math.round(cv.clientWidth*dpr));Hc=Math.max(2,Math.round(cv.clientHeight*dpr));if(cv.width!==W||cv.height!==Hc){cv.width=W;cv.height=Hc}scene();
 const asp=W/Hc,wide=asp>1.15,cr0=cv.getBoundingClientRect(),tf0=wide?0:cl((go.getBoundingClientRect().bottom-cr0.top)/cr0.height,.1,.75),fov=.50,tf=Math.tan(fov/2);
 const span=wide?mix(22.5,20.5,cl((asp-1.3)/.8)):13.4,tgt=wide?[3.0,4.3,-.6]:[1.5,4.1,-.4],hgt=wide?13.2:12.3;let dist=Math.max(span/(2*tf*asp),hgt/(2*tf*(1-tf0)));const sway=calm?0:Math.sin(T*.13)*.045,yaw=-.40+sway,pt=wide?.062:.10;
 const e=add(tgt,[Math.sin(yaw)*Math.cos(pt)*dist,Math.sin(pt)*dist,Math.cos(yaw)*Math.cos(pt)*dist]),v=view(e,tgt),n=1,f=260,g=1/tf,sx=wide?.25:0,sy=wide?-.16:-tf0*.97;const P=new Float32Array([g/asp,0,0,0,0,g,0,0,-sx,-sy,-(f+n)/(f-n),-1,0,0,-2*f*n/(f-n),0]),VP=mm(P,v.m),iP=inv(VP);cam={VP,iP,v,e,tf,asp};
 gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,SZ,SZ);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(PS.p);gl.uniformMatrix4fv(PS.u.VP,false,LP);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);inst(0);gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 gl.viewport(0,0,W,Hc);gl.clear(gl.DEPTH_BUFFER_BIT);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,smt);const use=o=>{const u=o.u;gl.useProgram(o.p);gl.uniform3fv(u.eye,e);gl.uniform1f(u.T,calm?2:T);gl.uniformMatrix4fv(u.LP,false,LP);gl.uniform1i(u.sm,0);gl.uniformMatrix4fv(u.VP,false,VP);gl.uniformMatrix4fv(u.iP,false,iP)};
 gl.depthMask(false);use(PB);gl.bindVertexArray(A0);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true);use(PI);gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);inst(0);gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);sign(VP);use(PI);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);inst(1);if(dust.length){use(PD);gl.uniform1f(PD.u.px,dpr*6);gl.bindVertexArray(dv);gl.bindBuffer(gl.ARRAY_BUFFER,db);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(dust.flatMap(d=>d.slice(0,4))),gl.DYNAMIC_DRAW);gl.drawArrays(gl.POINTS,0,dust.length)}gl.depthMask(true)}
// pointer to a point in the plane that faces the camera through the drop spot
function aim(ev){const r=cv.getBoundingClientRect(),nx=(ev.clientX-r.left)/r.width*2-1,ny=1-(ev.clientY-r.top)/r.height*2,I=cam.iP,h=z=>{const o=[0,1,2,3].map(i=>I[i]*nx+I[4+i]*ny+I[8+i]*z+I[12+i]);return[o[0]/o[3],o[1]/o[3],o[2]/o[3]]},a=h(-1),b=h(1),d=nm(sub(b,a)),g=cur()?add(grab(Y.n),[0,SL,0]):[3,7,0],nn=nm([cam.v.z[0],0,cam.v.z[2]]),t=dot(sub(g,a),nn)/dot(d,nn);const p=add(a,mul(d,t));return[cl(p[0],-7.5,10),cl(p[1]+SL*.75,g[1]-.12,8.1),cl(p[2],-5,5)]}
let id=null;const dn=e=>{if(!cam)return;id=e.pointerId;Y.user=aim(e);Y.idle=0;cv.classList.add('hold');try{cv.setPointerCapture(id)}catch(_){}if(calm){}};cv.addEventListener('pointerdown',dn);cv.addEventListener('pointermove',e=>{if(e.pointerId===id&&cam){Y.user=aim(e);Y.idle=0}});const up=()=>{id=null;Y.user=null;Y.idle=0;cv.classList.remove('hold')};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
Y.peek=()=>({T,hook,tip,n:Y.n,st:Y.st,scr:p=>{const V=cam.VP,o=[0,1,3].map(i=>V[i]*p[0]+V[4+i]*p[1]+V[8+i]*p[2]+V[12+i]),r=cv.getBoundingClientRect();return[r.left+(o[0]/o[2]+1)/2*r.width,r.top+(1-o[1]/o[2])/2*r.height]},goal:cur()&&add(grab(Y.n),[0,SL,0])});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();vis=false;root.classList.add('nogl')});
function loop(n){if(!vis)return;const raw=n-last,dt=Math.min(.034,raw/1000||.016);last=n;step(dt/2);step(dt/2);draw(dt);if(raw>40&&raw<900){if(++slow>14&&q>.4){q*=.75;slow=0}}else slow=Math.max(0,slow-1);requestAnimationFrame(loop)}
try{if(calm){Y.n=PC.length;settle()}letter();draw(0);root.classList.add('gl');document.fonts&&document.fonts.load('800 40px Shoulders').then(letter).catch(()=>{})}catch(e){console.warn(e);root.classList.add('nogl');return}
if(calm){new ResizeObserver(()=>draw(0)).observe(cv);document.fonts&&document.fonts.ready.then(()=>draw(0))}else{requestAnimationFrame(loop);new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=true;last=performance.now();requestAnimationFrame(loop)}else vis=v}).observe(cv)}
})();
