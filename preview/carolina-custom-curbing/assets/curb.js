(()=>{
const $=(s,r=document)=>r.querySelector(s),stage=$('.yard'),img=$('.yard img'),cv=$('.yard canvas'),say=$('.say'),gl=cv.getContext('webgl2',{alpha:true,antialias:true,stencil:true,premultipliedAlpha:true});
if(!gl||!stage){stage&&stage.classList.add('plain');return}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// The photo is treated as a flat lawn seen from standing height
const IW=1600,YH=446,F=1715,EYE=1.6,K=1.25,CW=.152*K,CH=.102*K;
const EDGE=[[0,640],[308,649],[523,639],[615,672],[708,727],[831,750],[954,750],[1108,730],[1277,708],[1446,711],[1600,727]];
const edge=x=>{x=Math.max(0,Math.min(1599,x));let i=0;while(EDGE[i+1][0]<x)i++;const a=EDGE[i],b=EDGE[i+1];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])};
let W=1,H=1,s=1,ox=0,oy=0,P=new Float32Array(16);
// tuned so the sunlit top of the border matches their palette chart
const COLORS={'Chocolate Brown':[0.281,0.207,0.190],'Brite Red':[0.441,0.231,0.244],'Mahogany':[0.211,0.152,0.150],'Sandstone':[0.490,0.397,0.361],'10-285 Red':[0.459,0.222,0.206],'Jet Black':[0.190,0.204,0.219],'Terra Cotta':[0.499,0.254,0.209]};
const PATS=['Aussie Cobble','Out Back','Random Rock','Brick','Running Brick','Tumble Brick'],SHAPES=['Decorative Mower Edge','6x4 Curb','Angle Curb','6x6 Curb'];
let color=[...COLORS['Chocolate Brown']],want=color,pat=2,shape=2,lines=[],cur=null,dirty=true,run=null;
// ---------- profiles: across (-.5 lawn side to .5 bed side), height
const arc=(cx,cy,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return[cx+Math.cos(t)*r,cy+Math.sin(t)*r]});
const PROF=[
 [[-.5,0],[-.5,.2],...arc(-.4,.24,.1,170,90,4),[-.2,.36],[-.06,.46],[.02,.62],[.08,.8],...arc(.24,.84,.16,165,15,8),[.46,.6],[.5,.3],[.5,0]],
 [[-.5,0],[-.49,.5],...arc(-.32,.82,.17,175,95,6),[0,1],...arc(.32,.82,.17,85,5,6),[.49,.5],[.5,0]],
 [[-.5,0],[-.49,.22],...arc(-.37,.33,.12,180,115,5),[-.1,.62],[.12,.8],...arc(.32,.82,.17,112,5,6),[.49,.5],[.5,0]],
 [[-.5,0],[-.49,.9],...arc(-.36,1.34,.13,175,95,5),[0,1.47],...arc(.36,1.34,.13,85,5,5),[.49,.9],[.5,0]]];
// ---------- shaders
const sh=(v,f)=>{const p=gl.createProgram();for(const[t,c]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 ['p','n','t'].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}};
const NOISE=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h22(vec2 p){float n=h2(p);return vec2(n,h2(p+n+7.1));}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+9.)*.15+ns(p*8.7)*.08;}`;
const L='const vec3 L=vec3(.56,.80,.16);';
const curbP=sh(`in vec3 p,n;in vec4 t;uniform mat4 P;uniform float flat_;out vec3 N,W;out vec4 T;${L}
void main(){vec3 q=p;if(flat_>.5){q=p-L*(p.y/L.y);q.y=.004;}N=n;W=p;T=t;gl_Position=P*vec4(q,1.);}`,
`in vec3 N,W;in vec4 T;uniform vec3 col;uniform float len,shut,flat_;uniform int pat;out vec4 o;${NOISE}${L}
float vor(vec2 x,float sq){vec2 n=floor(x),f=fract(x);float a=9.,b=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),r=g+h22(n+g)*.82+.09-f;float d=mix(length(r),max(abs(r.x),abs(r.y)),sq);if(d<a){b=a;a=d;}else if(d<b)b=d;}return (b-a)*.5;}
float cell(vec2 q,vec2 sz,float off){float r=floor(q.y/sz.y);q.x+=off*sz.x*mod(r,2.);vec2 f=mod(q,sz);f=min(f,sz-f);return min(f.x,f.y);}
// distance in metres to the nearest stamped line
float lineD(vec2 q,float w){q.x+=(ns(q*22.)-.5)*.006;
 if(pat==0)return vor((q+vec2(sin(q.y*30.),sin(q.x*21.))*.018)*vec2(8.2,12.),0.)*.1;
 if(pat==2)return vor(q*vec2(9.,12.),.6)*.1;
 if(pat==3)return cell(q,vec2(.17,9.),0.);
 if(pat==4)return cell(q,vec2(.2,w*.5),.5);
 if(pat==5)return cell(q+vec2((ns(q*9.)-.5)*.012),vec2(.155,w*.334),.5);
 float m=mod(q.x,.48);if(m<.16)return min(min(m,.16-m),9.);if(m<.32)return min(min(m-.16,.32-m),abs(q.y-w*.5));return min(min(m-.32,.48-m),abs(q.y-w*(mod(q.x,.96)<.48?.36:.64)));}
void main(){if(flat_>.5){o=vec4(0,0,0,1);return;}
 vec3 n=normalize(N);float u=T.x,v=T.y,top=T.z,w=T.w,age=len-u;
 // grass laps the foot of the curb
 float g=ns(vec2(u*140.+W.y*30.,1.))*.5+ns(vec2(u*330.-W.y*40.,5.))*.5;float gh=g*g*(.016+.034*ns(vec2(u*7.,2.)));if(W.y<gh)discard;
 float px=max(length(fwidth(vec2(u,v))),.0008);
 float set=shut>.5?1.:smoothstep(.45,1.25,age),cut=shut>.5?1.:smoothstep(.9,1.0,age);
 vec2 q=vec2(u,v);float d=lineD(q,w),gw=.0026;
 float in_=smoothstep(.0,.35,top)*set;
 float gr=(1.-smoothstep(gw-px*.4,gw+px*1.1,d))*in_*clamp(.014/px,.35,1.);
 float e=.004;float hx=smoothstep(0.,.02,lineD(q+vec2(e,0),w))-smoothstep(0.,.02,lineD(q-vec2(e,0),w));float hy=smoothstep(0.,.02,lineD(q+vec2(0,e),w))-smoothstep(0.,.02,lineD(q-vec2(0,e),w));
 float grain=fb(vec2(u,v)*70.),trowel=fb(vec2(u*5.,v*60.)),blot=fb(vec2(u*3.,v*7.)+4.);
 vec3 nn=normalize(n+vec3(-hx,0.,hy)*.34*in_*clamp(.02/px,0.,1.)+vec3(ns(vec2(u,v)*150.)-.5,0,ns(vec2(u,v)*150.+30.)-.5)*.16);
 float dif=max(dot(nn,L),0.),sky=.5+.5*nn.y;
 float J=1.05,jd=abs(mod(u+J*.5,J)-J*.5);float jt=(1.-smoothstep(.0045,.0045+px*1.2,jd))*cut*clamp(.012/px,.4,1.)*step(.3,u);
 vec3 c=col*(.80+.24*grain+.16*trowel*(1.-.4*set)+.2*blot);
 c=mix(c,c*vec3(1.05,1.,.94)+.03,smoothstep(.55,.8,ns(vec2(u*40.,v*40.)))*.35);
 float ao=mix(.62,1.,smoothstep(0.,.07,W.y));
 vec3 li=vec3(1.18,1.12,1.0)*dif*1.02+vec3(.50,.51,.50)*sky+vec3(.13,.15,.08)*(1.-nn.y)*.9+vec3(.16,.155,.14)*max(-nn.z,0.);
 vec3 r=c*li*ao;
 r*=1.-gr*.46;r*=1.-jt*.58;
 // fresh concrete is darker and slightly shiny
 float wet=shut>.5?0.:1.-smoothstep(.1,1.5,age);vec3 V=normalize(vec3(-W.x,1.6-W.y,-W.z)),hv=normalize(V+L);
 r=mix(r,r*.66,wet);r+=pow(max(dot(nn,hv),0.),26.)*(.05+.34*wet);
 o=vec4(pow(clamp(r,0.,1.),vec3(.93)),1.);}`);
const bedP=sh(`in vec3 p;uniform mat4 P;out vec3 W;void main(){W=p;gl_Position=P*vec4(p,1.);}`,
`in vec3 W;uniform sampler2D tx;uniform vec2 mid;uniform float grow;out vec4 o;${NOISE}
void main(){float d=distance(W.xz,mid)+(ns(W.xz*9.)-.5)*.3;if(d>grow)discard;
 vec3 a=texture(tx,W.xz*vec2(.72,.60)).rgb,b=texture(tx,W.zx*vec2(.41,.37)+.37).rgb;vec3 c=mix(a,b,.42);c*=.72+.56*fb(W.xz*2.6);
 o=vec4(clamp(c*1.04,0.,1.),1.);}`);
const ribP=sh(`in vec3 p;in vec4 t;uniform mat4 P;out vec4 T;void main(){T=t;gl_Position=P*vec4(p,1.);}`,`in vec4 T;uniform float a;out vec4 o;void main(){float k=1.-abs(T.y);o=vec4(0,0,0,a*k*k);}`);
const plaP=sh(`in vec3 p;in vec4 t;uniform mat4 P;out vec4 T;void main(){T=t;gl_Position=P*vec4(p,1.);}`,
`in vec4 T;uniform sampler2D tx;uniform float blob;out vec4 o;void main(){if(blob>.5){float d=length(T.xy);o=vec4(0,0,0,.5*smoothstep(1.,.1,d));return;}vec4 c=texture(tx,T.xy,blob<-.5?2.5:0.);if(blob<-.5){o=vec4(0,0,0,c.a*.44*(.45+.55*T.w));return;}if(c.a<.04)discard;c.rgb*=T.z*mix(.45,1.06,T.w);o=c;}`);
// ---------- textures
const tex=(src,rep)=>new Promise(r=>{const i=new Image;i.onload=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!rep);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);dirty=true;kick();r(t)};i.src=src});
let tMul,tPla;tex('assets/mulch.webp',1).then(t=>tMul=t);tex('assets/plants.webp',0).then(t=>tPla=t);
const AT={rose:[0,440,560,.74],hosta:[448,397,520,.62],gold:[853,363,330,.44],gold2:[1224,341,330,.42],leaf:[1573,378,250,.25],grass:[1959,448,380,.34]},AW=2415,AH=560;
// ---------- buffers
const mk=()=>{const v=gl.createVertexArray(),b=gl.createBuffer(),i=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);[[0,3,0],[1,3,12],[2,4,24]].forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,40,o)});gl.bindVertexArray(null);return{v,b,i,n:0}};
const put=(m,v,i)=>{gl.bindVertexArray(m.v);gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.DYNAMIC_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(i),gl.DYNAMIC_DRAW);m.n=i.length;gl.bindVertexArray(null)};
const draw=(m,mode)=>{if(!m.n)return;gl.bindVertexArray(m.v);gl.drawElements(mode??gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0)};
// ---------- path work, all in metres on the lawn
const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const total=p=>{let l=0;for(let i=1;i<p.length;i++)l+=D(p[i-1],p[i]);return l};
function even(p,st){const L=total(p),n=Math.max(2,Math.round(L/st)),o=[p[0]];let i=1,acc=0;for(let k=1;k<n;k++){const g=k*L/n;while(i<p.length-1&&acc+D(p[i-1],p[i])<g){acc+=D(p[i-1],p[i]);i++}const d=D(p[i-1],p[i])||1,t=(g-acc)/d;o.push([p[i-1][0]+(p[i][0]-p[i-1][0])*t,p[i-1][1]+(p[i][1]-p[i-1][1])*t])}o.push(p[p.length-1]);return o}
function soft(p,closed,sig){const n=p.length,r=Math.ceil(sig*2.5),w=[];for(let k=-r;k<=r;k++)w.push(Math.exp(-k*k/2/sig/sig));return p.map((_,i)=>{const R=closed?r:Math.min(r,i,n-1-i);let x=0,z=0,a=0;for(let k=-R;k<=R;k++){const q=p[closed?(i+k+n*9)%n:i+k],g=w[k+r];x+=q[0]*g;z+=q[1]*g;a+=g}return[x/a,z/a]})}
const area=p=>{let a=0;for(let i=0;i<p.length;i++){const b=p[(i+1)%p.length];a+=p[i][0]*b[1]-b[0]*p[i][1]}return a/2};
function shapeUp(raw,closed){let p=raw.filter((q,i)=>!i||D(q,raw[i-1])>.004);if(p.length<2)return null;if(closed){p=even([...p,p[0]],.05);p.pop();p=soft(soft(p,1,4),1,4);p=even([...p,p[0]],.05)}else p=even(soft(even(p,.05),0,4.5),.05);
 // the machine cannot turn tighter than its own width: ease out any pinched corner
 const n=p.length-(closed?1:0),at=i=>p[closed?(i+n)%n:i];for(let k=0;k<60;k++){let hit=false;const o=p.map(q=>q.slice());for(let i=closed?0:1;i<n-(closed?0:1);i++){const A=at(i-1),B=p[i],C=at(i+1),t=Math.abs(Math.atan2((B[0]-A[0])*(C[1]-B[1])-(B[1]-A[1])*(C[0]-B[0]),(B[0]-A[0])*(C[0]-B[0])+(B[1]-A[1])*(C[1]-B[1])));if(t>.30){hit=true;for(let m=-3;m<=3;m++){const j=closed?(i+m+n)%n:i+m;if(!closed&&(j<1||j>n-2))continue;const x=at(j-1),y=at(j+1);o[j]=[(x[0]+y[0]+p[j][0]*2)/4,(x[1]+y[1]+p[j][1]*2)/4]}}}p=o;if(closed)p[n]=p[0].slice();if(!hit)break}
 return even(p,.05)}
function build(l){
 const p=shapeUp(l.raw,l.shut);l.path=p;if(!p){l.m.n=0;l.r.n=0;return}
 l.len=total(p);const n=p.length,a=area(p),pr=PROF[shape],M=pr.length,v=[],ix=[],rb=[],ri=[],sd=a>0?1:-1,ends=[];
 if(l.side===undefined||l.shut||Math.abs(a)>.25)l.side=sd;const S=l.side; // bed side is to the left for a positive area
 const vv=[0];for(let j=1;j<M;j++)vv.push(vv[j-1]+Math.hypot((pr[j][0]-pr[j-1][0])*CW,(pr[j][1]-pr[j-1][1])*CH));
 const pn=pr.map((_,j)=>{const A=pr[Math.max(0,j-1)],B=pr[Math.min(M-1,j+1)],x=(B[0]-A[0])*CW,y=(B[1]-A[1])*CH,d=Math.hypot(x,y);return[-y/d,x/d]});
 const vt=vv.slice(),j0=pn.findIndex(q=>q[1]>.45),j1=M-1-[...pn].reverse().findIndex(q=>q[1]>.45),tw=vv[j1]-vv[j0];
 const nrm=i=>{let A=p[i-1],B=p[i+1];if(l.shut){A=A||p[n-2];B=B||p[1]}A=A||p[i];B=B||p[i];const d=D(A,B)||1;return[(B[0]-A[0])/d,(B[1]-A[1])/d]},side=Array(n).fill(S);
 if(l.shut){const q=p.slice(0,-1);for(let i=0;i<n;i++){const[a,b]=nrm(i),o=k=>inside([p[i][0]-b*S*k,p[i][1]+a*S*k],q);if(!o(.13)&&o(-.13))side[i]=-S}for(let i=0;i<n;i++)if(side[i]!=side[(i+n-2)%n]&&side[i]!=side[(i+2)%n])side[i]=side[(i+2)%n]}
 let u=0;for(let i=0;i<n;i++){const S=side[i];if(i)u+=D(p[i-1],p[i]);let A=p[i-1],B=p[i+1];if(l.shut){A=A||p[n-2];B=B||p[1]}A=A||p[i];B=B||p[i];const d=D(A,B)||1,tx=(B[0]-A[0])/d,tz=(B[1]-A[1])/d,nx=-tz*S,nz=tx*S;
  for(let j=0;j<M;j++){const q=pr[j],w=q[0]*CW;v.push(p[i][0]+nx*w,q[1]*CH,p[i][1]+nz*w,nx*pn[j][0],pn[j][1],nz*pn[j][0],u,vt[j]-vv[j0],Math.max(0,pn[j][1]),tw);if(i&&j&&side[i]==side[i-1]){const b=i*M+j;ix.push(b,b-1,b-M,b-1,b-M-1,b-M)}}
  for(const k of[-1,0,1]){const w=k*CW*1.25;rb.push(p[i][0]+nx*w,.003,p[i][1]+nz*w,0,1,0,u,k,0,0)}if(i&&side[i]==side[i-1]){const b=i*3;ri.push(b,b+1,b-3,b+1,b-2,b-3,b+1,b+2,b-2,b+2,b-1,b-2)}
  if(!l.shut&&(i==0||i==n-1))ends.push(()=>{const e=i?1:-1,U=i?l.len:0,b0=v.length/10;for(let j=0;j<M;j++){const q=pr[j];v.push(p[i][0]+nx*q[0]*CW,q[1]*CH,p[i][1]+nz*q[0]*CW,tx*e,.15,tz*e,U,q[0]*CW+.1,0,tw)}l.cap=l.cap||[];l.cap.push([b0,M])})}
 for(const e of ends)e();
 for(const[b,m]of l.cap||[])for(let j=1;j<m-1;j++)ix.push(b,b+j,b+j+1);l.cap=null;
 put(l.m,v,ix);put(l.r,rb,ri);
 if(l.shut&&!l.f){const f=[],fi=[];for(const q of p)f.push(q[0],.035,q[1],0,1,0,0,0,0,0);for(let i=1;i<n-1;i++)fi.push(0,i,i+1);l.f=mk();put(l.f,f,fi);plant(l)}}
const inside=(q,p)=>{let w=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if((a[1]>q[1])!=(b[1]>q[1])&&q[0]<(b[0]-a[0])*(q[1]-a[1])/(b[1]-a[1])+a[0])w+=b[1]>a[1]?1:-1}return w!=0};
function plant(l){const p=l.path;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const q of p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}
 l.box=[x0,x1,z0,z1];l.mid=[(x0+x1)/2,(z0+z1)/2];l.rad=Math.hypot(x1-x0,z1-z0)/2+.5;let sd=Math.abs(Math.floor(p.length*977+x0*1000));const R=()=>(sd=(sd*16807+11)%2147483647)/2147483647;
 const away=q=>{let m=9;for(let i=0;i<p.length;i+=2)m=Math.min(m,D(q,p[i]));return m},c=[];
 const pick=(kinds,need,gap,cap)=>{let k=0;for(let t=0;t<420&&k<cap;t++){const q=[x0+R()*(x1-x0),z0+R()*(z1-z0)];if(!inside(q,p)||away(q)<need||c.some(o=>D(o.q,q)<(o.gap+gap)/2))continue;c.push({q,gap,k:kinds[k%kinds.length],s:(k%4>1?.70:.98)+R()*.16,d:R(),flip:((k>>1)+(k&1&&kinds[0]!='rose'?1:0))%2==1});k++}};
 const big=Math.sqrt(Math.abs(area(p)));pick(['rose','hosta','gold','rose','hosta','gold'],Math.min(.5,big*.24),.62,Math.min(6,Math.ceil(big*1.6)));pick(['gold','hosta','gold'],.3,.46,7);pick(['leaf','grass'],.2,.32,16);
 l.plants=c.sort((a,b)=>b.q[1]-a.q[1])}
const pm=mk(),bm=mk(),km=mk(),qm=mk();
const ease=t=>t<=0?0:t>=1?1:1+2.1*Math.pow(t-1,3)+1.1*Math.pow(t-1,2);
function garden(l,g){const v=[],ix=[],b=[],bi=[],k=[];for(const o of l.plants){const t=ease((g-.35-o.d*.45)/.2*1);if(t<=0)continue;const[ax,aw,ah,hh]=AT[o.k],h=hh*o.s*t,w=h*aw/ah*(.7+.3*t),[x,z]=o.q,n=v.length/10;let u0=ax/AW,u1=(ax+aw)/AW;if(o.flip)[u0,u1]=[u1,u0];
  for(const[a,c]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])v.push(x+a*w,.03+(c-.045)*h,z,0,0,0,a<0?u0:u1,(1-c)*ah/AH,.98,c*.55+.45*Math.min(1,c*3));ix.push(n,n+1,n+2,n,n+2,n+3);
  for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.push(x-w*.1+a*w*.5,.037,z-.03+c*w*.3,0,0,0,a,c,0,0);bi.push(n,n+1,n+2,n,n+2,n+3);for(const[a,c]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])k.push(x+a*w*.95-c*h*.62,.038,z-.02-c*h*.34+a*w*.05,0,0,0,a<0?u0:u1,(1-c)*ah/AH,0,1-c)}put(pm,v,ix);put(bm,b,bi);put(km,k,ix)}
// ---------- drawing the scene
function fit(){const r=cv.getBoundingClientRect(),i=img.getBoundingClientRect();if(!r.width)return;const d=Math.min(devicePixelRatio||1,2,Math.sqrt(2.6e6/(r.width*r.height)));W=r.width;H=r.height;const w=Math.round(W*d),h=Math.round(H*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}s=i.width/IW;ox=i.left-r.left;oy=i.top-r.top;
 const n=.5,f=60;P.fill(0);P[0]=2*s*F/W;P[8]=2*(s*800+ox)/W-1;P[5]=2*s*F/H;P[9]=-(2*(s*YH+oy)/H-1);P[13]=-2*s*F*EYE/H;P[10]=(f+n)/(f-n);P[14]=-2*f*n/(f-n);P[11]=1;dirty=true;kick()}
const use=o=>{gl.useProgram(o.p);gl.uniformMatrix4fv(o.u.P,false,P);return o.u};
function render(now){
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clearStencil(0);gl.stencilMask(255);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.CULL_FACE);let more=false,u;
 const all=cur?[...lines,cur]:lines;
 for(const l of all){l.g=l.shut?(calm?1:Math.min(1,(now-l.t0)/2100)):0;if(l.shut&&l.g<1)more=true}
 gl.disable(gl.DEPTH_TEST);
 for(const l of all)if(l.shut&&tMul&&l.f){gl.enable(gl.STENCIL_TEST);gl.colorMask(false,false,false,false);gl.stencilFunc(gl.ALWAYS,0,255);gl.stencilOpSeparate(gl.FRONT,gl.KEEP,gl.KEEP,gl.INCR_WRAP);gl.stencilOpSeparate(gl.BACK,gl.KEEP,gl.KEEP,gl.DECR_WRAP);u=use(bedP);gl.uniform1f(u.grow,99);gl.uniform2f(u.mid,0,0);draw(l.f);
  gl.colorMask(true,true,true,true);gl.stencilFunc(gl.NOTEQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.ZERO);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tMul);gl.uniform1i(u.tx,0);gl.uniform2f(u.mid,...l.mid);gl.uniform1f(u.grow,.1+l.rad*1.15*Math.min(1,l.g*2.2));const[a,b,c,d]=l.box,e=.5;put(qm,[a-e,.035,c-e,0,1,0,0,0,0,0,b+e,.035,c-e,0,1,0,0,0,0,0,b+e,.035,d+e,0,1,0,0,0,0,0,a-e,.035,d+e,0,1,0,0,0,0,0],[0,1,2,0,2,3]);draw(qm);gl.clear(gl.STENCIL_BUFFER_BIT);gl.disable(gl.STENCIL_TEST)}
 // soft contact, then one sun shadow for every curb together
 u=use(ribP);gl.uniform1f(u.a,.42);for(const l of all)draw(l.r);
 u=use(curbP);gl.uniform1f(u.flat_,1);gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.blendColor(0,0,0,.38);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);for(const l of all)draw(l.m);gl.disable(gl.STENCIL_TEST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.uniform1f(u.flat_,0);gl.uniform3fv(u.col,color);gl.uniform1i(u.pat,pat);for(const l of all){gl.uniform1f(u.len,l.len||0);gl.uniform1f(u.shut,l.done?1:0);draw(l.m)}
 if(tPla)for(const l of [...all].filter(l=>l.plants).sort((a,b)=>b.mid[1]-a.mid[1])){garden(l,l.g);u=use(plaP);gl.depthMask(false);gl.uniform1f(u.blob,1);draw(bm);gl.bindTexture(gl.TEXTURE_2D,tPla);gl.uniform1i(u.tx,0);gl.uniform1f(u.blob,-1);draw(km);gl.uniform1f(u.blob,0);draw(pm);gl.depthMask(true)}
 return more}
// first use of each shader and texture is slow, so do it before anyone draws, one per frame
const warm=[()=>[bedP,tMul],()=>[plaP,tPla],()=>[ribP],()=>[curbP]];const heat=()=>{if(!tMul||!tPla||!W)return setTimeout(heat,60);const f=warm.shift();if(!f)return;const[o,t]=f(),u=use(o);if(t){gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u.tx,0)}if(u.grow)gl.uniform1f(u.grow,99);gl.colorMask(false,false,false,false);put(qm,[-1,.01,5,0,1,0,.1,.1,1,.1,1,.01,5,0,1,0,.2,.1,1,.1,0,.01,7,0,1,0,.1,.2,1,.1],[0,1,2]);draw(qm);gl.colorMask(true,true,true,true);dirty=true;kick();requestAnimationFrame(heat)};setTimeout(heat,0);
let raf=0;const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
function tick(now){raf=0;let more=false;
 if(run){const t=calm?1:Math.min(1,(now-run.t)/run.ms),k=Math.max(2,Math.ceil(run.pts.length*(t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2)));cur.raw=run.pts.slice(0,k);if(t<1){build(cur);more=true}else{run=null;finish(true)}dirty=true}
 for(let i=0;i<3;i++){const d=want[i]-color[i];if(Math.abs(d)>.002){color[i]=calm?want[i]:color[i]+d*.2;dirty=more=true}}
 if(dirty){dirty=false;if(render(now)){dirty=more=true}}if(more)kick()}
// ---------- laying a line
const fresh=()=>({raw:[],m:mk(),r:mk(),shut:false});
const drop=l=>{for(const m of[l.m,l.r,l.f])if(m){gl.deleteVertexArray(m.v);gl.deleteBuffer(m.b);gl.deleteBuffer(m.i)}};
const room=()=>{while(lines.length>3)drop(lines.shift())};
const tell=t=>{say.textContent=t};
const left=()=>innerWidth>900?$('.pitch').getBoundingClientRect().right-cv.getBoundingClientRect().left+24:14;
function ground(e){const r=cv.getBoundingClientRect(),x=Math.max(left(),Math.min(W-16,e.clientX-r.left)),y=e.clientY-r.top;const ix=(x-ox)/s,top=edge(ix)+34;const iy=Math.max(top,Math.min((H-22-oy)/s,(y-oy)/s)),Z=F*EYE/(iy-YH);return[(ix-800)*Z/F,Z]}
const cross=(a,b,c,d)=>{const q=(o,p,r)=>(p[0]-o[0])*(r[1]-o[1])-(p[1]-o[1])*(r[0]-o[0]);return q(a,b,c)*q(a,b,d)<0&&q(c,d,a)*q(c,d,b)<0};
const ring=(c,r)=>Array.from({length:40},(_,i)=>[c[0]+Math.cos(i*Math.PI/20)*r,c[1]+Math.sin(i*Math.PI/20)*r*1.05]);
function finish(auto){const l=cur;cur=null;if(!l)return;let r=l.raw,len=r.length>1?total(r):0,x=r.map(q=>q[0]),z=r.map(q=>q[1]);const span=len?Math.max(Math.max(...x)-Math.min(...x),Math.max(...z)-Math.min(...z)):0;let shut=false;
 if(!r.length)return drop(l);
 if(span<.42){const c=[x.reduce((a,b)=>a+b)/x.length,z.reduce((a,b)=>a+b)/z.length];l.raw=ring(c,.46);shut=true}
 else{if(D(r[0],r[r.length-1])<Math.max(.45,len*.16))shut=true;else{const p=even(r,.1);let best=null;for(let i=0;i<p.length-1;i++)for(let j=i+2;j<p.length-1;j++)if(cross(p[i],p[i+1],p[j],p[j+1])&&(!best||j-i>best[1]-best[0]))best=[i,j];if(best&&(best[1]-best[0])*.1>Math.max(1.4,len*.45)){l.raw=p.slice(best[0]+1,best[1]+1);shut=true}}}
 lines.push(l);room();if(shut)close(l);else{l.done=false;build(l);$('.shut').hidden=false;tell('Border laid. Leave it as an edge, or close it into a bed.')}
 dirty=true;kick()}
function close(l){l.shut=true;l.done=true;l.t0=performance.now();build(l);$('.shut').hidden=true;if(!demo)tell('Bed closed and planted. Draw another one, or change the color.');dirty=true;kick()}
const halt=()=>{if(run){run=null;if(cur){drop(cur);cur=null}}};
const wipe=()=>{halt();lines.forEach(drop);lines=[];$('.shut').hidden=true;dirty=true;kick()};
let id=null,arm=false,demo=true;const touchMode=on=>{arm=on;stage.classList.toggle('arm',on);const b=$('.finger');if(b){b.setAttribute('aria-pressed',on);b.textContent=on?'Now draw on the lawn':'Draw with your finger'}};
cv.addEventListener('pointerdown',e=>{if(e.button||id!==null||(e.pointerType=='touch'&&!arm))return;halt();if(demo){wipe();demo=false}id=e.pointerId;try{cv.setPointerCapture(id)}catch(_){}cur=fresh();cur.raw.push(ground(e));$('.shut').hidden=true;stage.classList.add('used');tell('Bring the line back to where it started to plant the bed.');e.preventDefault()});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==id||!cur)return;for(const c of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const g=ground(c),k=cur.raw[cur.raw.length-1];if(D(g,k)>.02&&cur.raw.length<4000)cur.raw.push(g)}build(cur);dirty=true;kick()});
const up=e=>{if(e.pointerId!==id)return;id=null;if(arm)touchMode(false);finish()};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
// ready-made beds, in screen fractions of the free lawn
const BEDS=[[[.12,.46],[.3,.30],[.52,.33],[.72,.24],[.93,.36],[.95,.6],[.78,.76],[.58,.66],[.4,.78],[.2,.74]],[[.3,.42],[.5,.28],[.72,.38],[.8,.6],[.62,.8],[.38,.76],[.24,.6]],[[.08,.62],[.2,.36],[.42,.3],[.58,.44],[.76,.42],[.94,.5],[.9,.72],[.66,.82],[.42,.64],[.24,.8]]];let bi=0;
function lay(){halt();if(id!==null)return;wipe();const b=BEDS[bi++%3],r=cv.getBoundingClientRect(),x0=left(),n=b.length,pts=[];
 const at=([x,y])=>{const X=x0+x*(W-x0-20),t=edge((X-ox)/s)*s+oy+30*s;return ground({clientX:r.left+X,clientY:r.top+t+y*(H-t-10)})};
 for(let i=0;i<=n*14;i++){const k=Math.floor(i/14)%n,t=(i%14)/14,[a,c,d,e]=[b[(k+n-1)%n],b[k],b[(k+1)%n],b[(k+2)%n]];pts.push(at([0,1].map(q=>.5*(2*c[q]+(d[q]-a[q])*t+(2*a[q]-5*c[q]+4*d[q]-e[q])*t*t+(3*c[q]-a[q]-3*d[q]+e[q])*t*t*t))))}
 cur=fresh();const q=even(pts,.05);q.pop();run={pts:q,t:performance.now(),ms:3600};kick()}
$('.lay').onclick=()=>{demo=false;stage.classList.add('used');tell('Laying a border.');lay()};$('.wipe').onclick=()=>{demo=false;wipe();tell('Lawn cleared.')};$('.shut').onclick=()=>{const l=lines[lines.length-1];if(l&&!l.shut)close(l);$('.lay').focus()};$('.finger').onclick=()=>{if(demo){wipe();demo=false}touchMode(!arm)};
for(const i of document.querySelectorAll('.mix input'))i.onchange=()=>{const w=i.closest('fieldset').querySelector('.pick');if(w)w.textContent=i.value;if(i.name=='color')want=COLORS[i.value];if(i.name=='pattern')pat=PATS.indexOf(i.value);if(i.name=='shape'){shape=SHAPES.indexOf(i.value);const f=l=>l.path&&build(l);lines.forEach(f);if(cur&&!run)f(cur)}dirty=true;kick()};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();stage.classList.add('plain')});
new ResizeObserver(fit).observe(stage);new ResizeObserver(fit).observe(img);if(img.complete)fit();else img.onload=fit;
stage.classList.add('live');window.C={get lines(){return lines},get cur(){return cur},get run(){return run},lay,wipe,get idle(){return !raf}};
if(navigator.maxTouchPoints>0){stage.closest('.hero').classList.add('touch');if(innerWidth<=900)tell('Tap “Draw with your finger”, then draw on the lawn.')}
const go=()=>{if(demo&&!cur&&!lines.length&&id===null)lay()};Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]).then(()=>setTimeout(function f(){if(tMul&&tPla||performance.now()>6000)go();else setTimeout(f,80)},calm?0:700));
})();
