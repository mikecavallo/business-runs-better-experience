/* Toss a line: rendered dawn dock, live water over its mirror view, and a rope with real weight. */
(() => {
const hero=document.querySelector('.hero'),cv=document.querySelector('#bay'),hand=document.querySelector('#hand'),go=document.querySelector('#toss'),say=document.querySelector('#say'),items=[...document.querySelectorAll('.ties li')];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||/[?&]still/.test(location.search);
const setTie=(i,on)=>items[i].classList.toggle('on',on);
const fallback=()=>{hero.classList.add('flat');items.forEach((_,i)=>setTie(i,true))};
if(still){fallback();return}
const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl){fallback();return}
const L=matchMedia('(max-width:700px),(max-aspect-ratio:4/5)').matches?'m':'d',m=L==='m';
const V=m?{W:1100,H:2200,F:2.0,HZ:.45,P:[[-1.42,8.6,2.15],[.12,10.8,2.3],[1.62,9.3,2.15]],bow:0.6832,hand:[.27,3.05,1.50]}:{W:2400,H:1760,F:.85,HZ:.50,P:[[-3.5,8.2,2.15],[.45,10.4,2.3],[4.1,9,2.15]],bow:0.7698,hand:[.86,3.3,1.50]};
const HINT=say.textContent,EYE=2.3,AR=V.W/V.H,CLEAT=[0,3.42,1.29],RR=.24,A='assets/';
const G=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,G(gl.VERTEX_SHADER,v));gl.attachShader(p,G(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}};
const FULL='out vec2 q;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;q=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,.9999,1);}';
const NX=160,NY=200,X0=-8,X1=8,Y0=3,Y1=19;
let S,R,B;
try{
S=prog(FULL,`in vec2 q;out vec4 o;uniform sampler2D dock,mir,mask,lp,lr,sim,noi,dock2,mir2;uniform vec4 fit;uniform vec3 on;uniform float t,day;
const float F=${V.F.toFixed(3)},HZ=${V.HZ.toFixed(3)},AR=${AR.toFixed(5)},E=${EYE.toFixed(2)};
vec2 g(vec2 p){vec2 u=(p-vec2(${X0}.,${Y0}.))/vec2(${X1-X0}.,${Y1-Y0}.);if(u.x<.01||u.x>.99||u.y<.01||u.y>.99)return vec2(0);vec2 e=.75/vec2(${NX}.,${NY}.);
 float a=texture(sim,u+vec2(e.x,0)).r-texture(sim,u-vec2(e.x,0)).r+.5*(texture(sim,u+e).r-texture(sim,u+vec2(-e.x,e.y)).r+texture(sim,u+vec2(e.x,-e.y)).r-texture(sim,u-e).r),b=texture(sim,u+vec2(0,e.y)).r-texture(sim,u-vec2(0,e.y)).r+.5*(texture(sim,u+e).r-texture(sim,u+vec2(e.x,-e.y)).r+texture(sim,u+vec2(-e.x,e.y)).r-texture(sim,u-e).r);
 vec2 k=smoothstep(vec2(0.01),vec2(.08),u)*smoothstep(vec2(.99),vec2(.9),u);return vec2(a/.3,b/.24)*k.x*k.y;}
void main(){vec2 d=(q-fit.xy)*fit.zw;float dn0=(d.y-HZ),dk=smoothstep(0.,.42,day*1.42-(dn0>0.?dn0/(1.-HZ):-dn0*.55));vec3 c=mix(texture(dock,d).rgb,texture(dock2,d).rgb,dk);float a=texture(mask,d).r;vec3 lam=texture(lp,d).rgb;vec3 warm=vec3(1.,.60,.24);
 c=1.-(1.-c)*(1.-clamp(dot(lam*lam,on)*warm*1.25,0.,1.));
 float dn=(d.y-HZ)/AR;
 if(a<.995&&dn>.0275){float y=F*E/dn;vec3 P=vec3((d.x-.5)*y/F,y,0);vec3 v=normalize(P-vec3(0,0,E));
  float far=clamp(9./y,0.,1.);
  vec2 n1=texture(noi,P.xy*vec2(.10,.17)+vec2(t*.011,-t*.019)).rg-.5,n2=texture(noi,P.xy*vec2(.29,.41)+vec2(-t*.028,-t*.023)).rg-.5,n3=texture(noi,P.xy*vec2(1.1,1.5)+vec2(t*.05,-t*.07)).rg-.5;
  vec2 am=(n1*.10+n2*.052)*(.35+.65*far)+n3*.020*far*far;vec2 w=g(P.xy);vec2 s=am+w;s=s/(1.+.9*length(s));
  vec3 N=normalize(vec3(-s,1));vec3 r=reflect(v,N);r.z=abs(r.z)+.004;vec3 Q=P+r*(7.+.25*y);
  vec2 h=vec2(.5+F*Q.x/Q.y,HZ+F*(E+Q.z)/Q.y*AR);h.y=clamp(h.y,HZ+.002,.998);h.x=1.-abs(1.-abs(h.x));
  vec3 rf=mix(texture(mir,h).rgb,texture(mir2,h).rgb,dk);vec3 l2=texture(lr,h).rgb;
  float co=max(dot(-v,N),0.);float fr=.055+.945*pow(1.-co,2.5);
  vec3 deep=mix(mix(vec3(.045,.056,.115),vec3(.07,.065,.10),1.-far),vec3(.26,.17,.115),dk);
  vec3 lin=rf*rf*mix(.86,1.,1.-far)+pow(rf,vec3(8.))*mix(.25,.9,dk);
  vec3 k=mix(deep*deep*3.+deep*.35,lin,clamp(fr*1.12+.10+.20*dk,0.,1.));
  k+=dot(l2*l2,on)*warm*warm*(.9*fr+.22);
  k+=vec3(1.,.55,.28)*max(0.,s.y)*.05*fr;
  c=mix(sqrt(max(k,0.)),c,a);}
 c*=mix(vec3(1),vec3(1.07,1.,.86),dk);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,mix(1.10,1.34,dk));c=mix(c,c*c*(3.-2.*c),.12);o=vec4(clamp(c,0.,1.),1);}`);
R=prog(`layout(location=0)in vec3 p;layout(location=1)in vec4 a;layout(location=2)in float t;out vec4 w;out float up1;out float z;void main(){w=a;up1=t;z=p.z;gl_Position=vec4(p.xy,p.z/40.*2.-1.,1);}`,
`in vec4 w;in float up1;in float z;out vec4 o;uniform sampler2D mask;uniform vec4 fit;uniform vec2 res;uniform vec3 on;uniform float mode,day;
void main(){float v=w.x;if(mode>1.5){o=vec4(0);return;}
 float n=sqrt(max(0.,1.-v*v));float ph=w.y*13.5+v*.62;float s=abs(fract(ph)-.5)*2.;float gr=smoothstep(.0,.34,s);float fi=.5+.5*sin((w.y*13.5*7.+v*9.)*3.1416);
 vec3 al=mix(vec3(.74,.69,.62),vec3(.95,.91,.84),fi*.5+.3)*mix(.36,1.,gr);al=mix(al,al*vec3(.45,.43,.46),w.w);
 float up=.5-.5*v*up1;vec3 li=mix(vec3(.36,.29,.36),vec3(.92,.78,.84),up*n+.18)+vec3(1.1,.52,.28)*pow(up,5.)*.6+w.z*vec3(1.1,.62,.22)*.55;li=mix(li*vec3(1.,.9,.88),li*vec3(1.34,1.12,.86)+vec3(.8,.45,.18)*pow(up,2.)*.35,day);
 vec3 c=al*li;float e=smoothstep(1.,.82,abs(v));
 if(mode>.5){vec2 q=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/res;vec2 d=(q-fit.xy)*fit.zw;e*=.42*(1.-texture(mask,d).r);c*=.62;}
 o=vec4(c,1)*e;}`);
B=prog(`uniform vec4 r;uniform vec3 k;uniform vec2 res;out vec2 q;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1);q=p;vec2 s=(r.xy+p*r.zw)*res;vec2 c=k.xy*res;s-=c;float a=k.z;s=mat2(cos(a),sin(a),-sin(a),cos(a))*s+c;s/=res;gl_Position=vec4(s.x*2.-1.,1.-s.y*2.,0,1);}`,`in vec2 q;out vec4 o;uniform sampler2D bow,bow2;uniform vec3 on;uniform float day;void main(){vec4 c=mix(texture(bow,q),texture(bow2,q),smoothstep(.35,1.,day));c.rgb*=1.+vec3(.30,.15,.03)*dot(on,vec3(.33));o=vec4(c.rgb*c.a,c.a);}`);
}catch(e){console.warn(e);fallback();return}
const tex=(unit,src,o={})=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);const w=o.wrap||gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,o.mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(src){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,src);if(o.mip)gl.generateMipmap(gl.TEXTURE_2D)}return t};
const load=n=>new Promise((y,x)=>{const i=new Image;i.onload=()=>i.decode().then(()=>y(i),()=>y(i));i.onerror=x;i.src=A+n+'-'+L+'.webp'});

/* water: one height field, the same numbers the rope and the hull push on */
let h=new Float32Array(NX*NY),hp=new Float32Array(NX*NY),hn=new Float32Array(NX*NY);const DX=(X1-X0)/NX,DY=(Y1-Y0)/NY,solid=new Uint8Array(NX*NY);
for(const[x,y]of V.P)for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=X0+(i+.5)*DX-x,b=Y0+(j+.5)*DY-y;if(a*a+b*b<.036)solid[j*NX+i]=1}
let calm=0;
const poke=(x,y,r,f)=>{const i0=Math.max(1,Math.floor((x-3*r-X0)/DX)),i1=Math.min(NX-2,Math.ceil((x+3*r-X0)/DX)),j0=Math.max(1,Math.floor((y-3*r-Y0)/DY)),j1=Math.min(NY-2,Math.ceil((y+3*r-Y0)/DY));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const a=X0+(i+.5)*DX-x,b=Y0+(j+.5)*DY-y,k=(a*a+b*b)/(r*r);if(k<9)h[j*NX+i]+=f*(1-k*.5)*Math.exp(-k)}calm=0};
const wave=()=>{const cx=.055,cy=.086;let e=0;for(let j=1;j<NY-1;j++){for(let i=1,k=j*NX+1;i<NX-1;i++,k++){if(solid[k]){hn[k]=0;continue}const c=h[k],v=(c-hp[k])*.9945;e+=v*v;hn[k]=(c+v+cx*(h[k-1]+h[k+1]-2*c)+cy*(h[k-NX]+h[k+NX]-2*c))*.9992}}
 for(let j=0;j<NY;j++){hn[j*NX]=hn[j*NX+1]*.6;hn[j*NX+NX-1]=hn[j*NX+NX-2]*.6}for(let i=0;i<NX;i++){hn[i]=hn[NX+i]*.6;hn[(NY-1)*NX+i]=hn[(NY-2)*NX+i]*.6}
 const t=hp;hp=h;h=hn;hn=t;return e};
const slope=(x,y)=>{const i=Math.floor((x-X0)/DX),j=Math.floor((y-Y0)/DY);if(i<2||j<2||i>NX-3||j>NY-3)return[0,0];const k=j*NX+i;return[(h[k+1]-h[k-1])/(2*DX),(h[k+NX]-h[k-NX])/(2*DY)]};

/* view */
let W=1,H=1,D=1,fit=[0,0,1,1],sc=1,ox=0,oy=0,px=0,py=0;
const size=()=>{const r=cv.getBoundingClientRect();D=Math.min(devicePixelRatio||1,m?2:1.6);W=r.width;H=r.height;cv.width=Math.round(W*D);cv.height=Math.round(H*D);sc=Math.max(W/V.W,H/V.H)*1.025;ox=(W-V.W*sc)/2;oy=(H-V.H*sc)*(m?.4:.6)};
const view=()=>{fit=[(ox+px)/W,(oy+py)/H,W/(V.W*sc),H/(V.H*sc)]};
const P2=(x,y,z)=>{y=Math.max(y,.6);return[ox+px+(.5+V.F*x/y)*V.W*sc,oy+py+(V.HZ+V.F*(EYE-z)/y*AR)*V.H*sc]};
const PX=y=>V.F*V.W*sc/y;

/* rope */
const N=30,clamp=(a,b,c)=>a<b?b:a>c?c:a,ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
class Line{constructor(){this.p=[];this.o=[];for(let i=0;i<N;i++){const t=i/(N-1);const q=[CLEAT[0]+(V.hand[0]-CLEAT[0])*t,CLEAT[1]+(V.hand[1]-CLEAT[1])*t,CLEAT[2]+(V.hand[2]-CLEAT[2])*t+.02*i%.01];this.p.push(q);this.o.push([...q])}this.c=[...V.hand];this.v=[0,0,0];this.tilt=1.25;this.roll=.3;this.spin=0;this.len=1.3;this.st='hand';this.t=0;this.wet=0;this.hit=-1;this.drop=0;this.grow=0}
 tail(){const c=Math.cos(this.spin),s=Math.sin(this.spin);return this.ring(Math.PI*1.5)}
 ring(a){const r=RR*(this.grow<1?.35+.65*ease(this.grow):1),k=this.snug||0,x=Math.cos(a)*r*(1+.03*Math.sin(2*a+1))*(1-.20*k*(1-.35*Math.sin(a))),y=Math.sin(a)*r*(1+.22*k)-.10*k,ct=Math.cos(this.tilt),s=Math.sin(this.tilt),cr=Math.cos(this.roll),sr=Math.sin(this.roll);let X=x,Yy=y*ct,Z=y*s;const X2=X*cr-Z*sr,Z2=X*sr+Z*cr,ya=k*Math.atan2(CLEAT[0]-this.c[0],this.c[1]-CLEAT[1]),cy=Math.cos(ya),sy=Math.sin(ya);return[this.c[0]+X2*cy-Yy*sy,this.c[1]+X2*sy+Yy*cy,this.c[2]+Z2+(this.st==='tied'?0:.012*Math.sin(3*a+this.t*6)*Math.min(1,Math.hypot(...this.v)))]}
 step(dt){this.t+=dt;const p=this.p,o=this.o,g=-9.8*dt*dt,end=this.ring(-Math.PI/2);let slap=0;
  for(let i=1;i<N-1;i++){const a=p[i],b=o[i],w=a[2]<.03,d=w?.86:.992;const vx=(a[0]-b[0])*d,vy=(a[1]-b[1])*d,vz=(a[2]-b[2])*d;b[0]=a[0];b[1]=a[1];b[2]=a[2];a[0]+=vx;a[1]+=vy;a[2]+=vz+(w?0:g);
   if(a[2]<.012){if(vz<-.012&&Math.random()<.5){poke(a[0],a[1],.13,clamp(vz*.5,-.035,0));slap=1}a[2]=.012;this.wet=Math.min(1,this.wet+.02)}}
  const seg=this.len/(N-1);for(let k=0;k<16;k++){p[0][0]=CLEAT[0]+bow.x;p[0][1]=CLEAT[1];p[0][2]=CLEAT[2]+bow.y;for(let j=0;j<3;j++)p[N-1][j]=end[j];
   for(let i=0;i<N-1;i++){const a=p[i],b=p[i+1],x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],l=Math.hypot(x,y,z)||1e-6;if(l<seg&&k<12&&this.len>this.span()*1.01)continue;const f=(l-seg)/l*.5,A=i===0?0:1,C=i===N-2?0:1,q=A+C?2/(A+C):0;a[0]+=x*f*A*q;a[1]+=y*f*A*q;a[2]+=z*f*A*q;b[0]-=x*f*C*q;b[1]-=y*f*C*q;b[2]-=z*f*C*q}}
  for(let i=2;i<N-1;i++){const a=p[i];if(a[2]<.012)a[2]=.012;/* rest on our own deck and rail */const t=(a[1]+.4)/4.85;if(t<1&&t>0){const hw=1.45*Math.pow(Math.max(0,1-Math.pow(t,2.35)),.86);if(Math.abs(a[0])<hw)a[2]=Math.max(a[2],1.15+.10*t*t+.04)}}}
 span(){const e=this.ring(-Math.PI/2);return Math.hypot(e[0]-CLEAT[0],e[1]-CLEAT[1],e[2]-CLEAT[2])}}
const bow={x:0,y:0,vx:0,vy:0,r:0};let lamp=[0,0,0],day=0,rise=0,riseAt=0,lines=[],cur=null,on=[0,0,0],lit=[0,0,0],tied=[false,false,false],auto=false,drag=null,aim=null,time=0,visible=true;
const fresh=()=>{cur=new Line;lines.push(cur);hand.disabled=false};
const left=()=>tied.findIndex(t=>!t);

function toss(target,pow){if(!cur||cur.st!=='hand')return;const l=cur;l.st='air';l.t=0;hand.disabled=true;l.hit=target;l.from=[...l.c];
 let to;if(target>=0){const p=V.P[target];to=[p[0],p[1],p[2]+.30]}else to=aim&&aim.to||[1.2,7,0];
 l.to=to;l.T=.78+.035*to[1];const T=l.T,g=7.2;l.v=[(to[0]-l.c[0])/T,(to[1]-l.c[1])/T,(to[2]-l.c[2])/T+g*T/2];l.g=g;l.s0=[l.tilt,l.roll];hero.classList.add('played')}
function update(dt){time+=dt;
 if(rise&&time>riseAt)rise=Math.min(1,rise+dt/5.2);else if(!rise&&day>0){day=Math.max(0,day-dt/1.5)}if(rise)day=ease(rise);
 bow.vx+=(-bow.x*5.5-bow.vx*1.5)*dt;bow.x+=bow.vx*dt;const by=.012*Math.sin(time*.9)+.006*Math.sin(time*1.7);bow.y=by;bow.r=.0035*Math.sin(time*.62)-bow.x*.10;
 px+=((-bow.x*70*(W/1440+.4))-px)*Math.min(1,dt*6);py=-2.2*Math.sin(time*.9-.5);
 for(const l of lines){l.grow=Math.min(1,l.grow+dt*2.4);
  if(l.st==='hand'){let g=V.hand;if(drag&&l===cur)g=drag.w;const k=drag?26:14;for(let j=0;j<3;j++){l.v[j]+=((g[j]-l.c[j])*k*k*.35-l.v[j]*k*.62)*dt;l.c[j]+=l.v[j]*dt}l.tilt=1.2+.06*Math.sin(time*1.3)+clamp(l.v[1]*.1,-.4,.4);l.roll=.16+.05*Math.sin(time*1.1)+clamp(l.v[0]*.12,-.6,.6);const s=l.span();l.len=s*1.05+.10}
  else if(l.st==='air'){const u=l.t/l.T;l.v[2]-=l.g*dt;for(let j=0;j<3;j++)l.c[j]+=l.v[j]*dt;l.tilt=l.s0[0]*(1-ease(u*1.25))+.16*Math.sin(l.t*13)*(1-u);l.roll=l.s0[1]*(1-ease(u))+.2*Math.sin(l.t*10)*(1-u);l.len=Math.max(l.len,l.span()*1.07+.12);
   if(l.t>=l.T){if(l.hit>=0){l.st='drop';l.c[0]=l.to[0];l.c[1]=l.to[1];l.v=[0,0,-2.2];l.wob=.34}else{l.st='swim';l.t=0;l.c[2]=.02;poke(l.c[0],l.c[1],.30,-.10);l.v=[l.v[0]*.12,l.v[1]*.12,0];l.tilt=.03;l.roll=0;say.textContent='Missed. Hauling it back in.'}}}
  else if(l.st==='drop'||l.st==='tied'){const rest=1.28;l.wob*=Math.exp(-dt*3.2);l.snug=ease(((l.tt||0)-.2)/1.1);l.tilt=.42*l.snug+l.wob*Math.sin(l.t*17);l.roll=l.wob*.8*Math.cos(l.t*14);
   if(l.st==='drop'){l.v[2]-=9*dt;l.c[2]+=l.v[2]*dt;if(l.c[2]<rest){l.c[2]=rest;if(l.v[2]<-1){l.v[2]*=-.22}else{l.st='tied';l.v=[0,0,0]}if(!l.snd){l.snd=1;l.tt=0;tied[l.hit]=true;poke(l.to[0],l.to[1]-.3,.24,-.05)}}}
   if(l.snd){l.tt+=dt;const s=l.span(),k=ease((l.tt-.25)/1.5);const s0=l.l0||(l.l0=l.len);l.len=s0+(s*1.004-s0)*k;
    if(l.tt>.5&&!l.lamp){l.lamp=1;on[l.hit]=1;setTie(l.hit,true);say.textContent='Tied up. '+items[l.hit].textContent+'.';if(tied.every(Boolean)){hero.classList.add('sunup');rise=.0001;riseAt=time+.7}}
    if(l.tt>1.15&&!l.pull){l.pull=1;bow.vx+=clamp(l.to[0]*.16,-.55,.55)+(l.hit===1?.14:0);for(let i=0;i<7;i++)poke(-1.1+i*.36,4.5-Math.abs(i-3)*.28,.26,.045*(l.to[0]>0?i/6:1-i/6)+.012)}
    if(l.tt>1.7&&!l.next){l.next=1;const n=tied.filter(Boolean).length;if(n<3)fresh();else{cur=null;hero.classList.add('done');go.textContent='Cast off';go.disabled=false}busy=false}}}
  else if(l.st==='swim'){if(l.t<.75){l.c[0]+=l.v[0]*dt;l.c[1]+=l.v[1]*dt;l.wet=1}else{const k=ease((l.t-.75)/1.5),f=l.f0||(l.f0=[...l.c]),nr=k<.8;for(let j=0;j<2;j++)l.c[j]=f[j]+(V.hand[j]-f[j])*k;l.c[2]=.02+(V.hand[2]-.02)*ease((k-.55)/.45);l.tilt=1.2*ease((k-.5)/.5);l.len=l.span()*1.05+.1;if(k<.6&&Math.random()<.5)poke(l.c[0],l.c[1],.17,-.012);if(k>=1){l.st='hand';l.f0=null;l.v=[0,0,0];hand.disabled=false;busy=false}}}
  l.step(dt);if(l.st==='tied'&&l.l0){const k=ease((l.tt-.3)/1.6)*.25,e=l.ring(-Math.PI/2),sg=.10+.035*Math.sin(time*.9+l.hit*2);for(let i=1;i<N-1;i++){const t=i/(N-1),w=[CLEAT[0]+bow.x,CLEAT[1],CLEAT[2]+bow.y];for(let j=0;j<3;j++){const q=w[j]+(e[j]-w[j])*t-(j===2?sg*4*t*(1-t):0);l.p[i][j]+=(q-l.p[i][j])*k}}}if(l.st!=='swim'&&l.wet>0)l.wet=Math.max(0,l.wet-dt*.08);
  if(l.wet>.3&&l.st==='tied'&&Math.random()<dt*7){const q=l.p[4+(Math.random()*(N-9)|0)];if(q[1]>4.6&&q[2]>.05)poke(q[0],q[1],.09,-.010)}}
 for(let i=0;i<3;i++){const f=on[i]>.5&&lit[i]<.9&&Math.random()<.10?.35:1;lit[i]+=(on[i]*f-lit[i])*Math.min(1,dt*11)}
 if(Math.random()<dt*.35)poke(X0+2+Math.random()*12,5+Math.random()*9,.10,-.012)}

/* drawing the rope as a twisted ribbon */
const vb=gl.createBuffer(),va=gl.createVertexArray(),buf=new Float32Array(72000);let n=0;gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,32,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,32,12);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,1,gl.FLOAT,false,32,28);const v0=gl.createVertexArray();
const put=(x,y,z,v,u,l,w,t=0)=>{if(n>buf.length-9)return;buf[n++]=x/W*2-1;buf[n++]=1-y/H*2;buf[n++]=z;buf[n++]=v;buf[n++]=u;buf[n++]=l;buf[n++]=w;buf[n++]=t};
const ribbon=(pts,rad,wet,mirror)=>{const M=pts.length;if(M<2)return;const s=pts.map(p=>{let x=p[0],y=p[1],z=p[2];if(mirror){const k=EYE/(EYE+z),g=slope(x*k,y*k);z=-z;x+=g[0]*2.2;z+=g[1]*1.6}const q=P2(x,y,z);return[q[0],q[1],y,Math.max(.75,rad*PX(y))]});let u=0;
 for(let i=0;i<M;i++){const a=s[Math.max(0,i-1)],b=s[Math.min(M-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;let nx=-dy,ny=dx;const r=s[i][3];if(i){const p=pts[i],q=pts[i-1];u+=Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])}
  let g=0;for(let k=0;k<3;k++){const d=Math.hypot(pts[i][0]-V.P[k][0],pts[i][1]-V.P[k][1]);g+=lamp[k]*Math.exp(-d*d/3)}
  const f=-ny,A=[s[i][0]+nx*r,s[i][1]+ny*r],C=[s[i][0]-nx*r,s[i][1]-ny*r];/* f: how far edge A faces up */
  if(i===0)put(A[0],A[1],s[i][2],-1,u,g,wet,f);put(A[0],A[1],s[i][2],-1,u,g,wet,f);put(C[0],C[1],s[i][2],1,u,g,wet,f);if(i===M-1)put(C[0],C[1],s[i][2],1,u,g,wet,f)}};
const spline=p=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<3;k++){const t=k/3,t2=t*t,t3=t2*t;o.push([0,1,2].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}o.push(p[p.length-1]);return o};
const RAD=.0165;
const geo=mirror=>{n=0;for(const l of lines){const p=spline(l.p);ribbon(p,RAD,l.wet*.8,mirror);const r=[];for(let i=0;i<=44;i++)r.push(l.ring(-Math.PI/2+i/44*Math.PI*2));ribbon(r,RAD*1.05,l.wet*.8,mirror);const e=l.p[N-1],f=l.p[N-3];ribbon([e,[(e[0]+f[0])/2,(e[1]+f[1])/2,(e[2]+f[2])/2],f],RAD*1.5,l.wet*.8,mirror)}
 if(!mirror&&aim&&drag&&aim.show){const a=cur.c,b=aim.to,T=.78+.035*b[1],g=7.2;for(let i=1;i<15;i++){const q=k=>{const t=k*T;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+((b[2]-a[2])/T+g*T/2)*t-g*t*t/2]};ribbon([q(i/15),q((i+.42)/15)],RAD*.55,0,false)}}};
const rect=(x0,y0,x1,y1,z)=>{const a=n;put(x0,y0,z,0,0,0,0);put(x0,y0,z,0,0,0,0);put(x1,y0,z,0,0,0,0);put(x0,y1,z,0,0,0,0);put(x1,y1,z,0,0,0,0);put(x1,y1,z,0,0,0,0)};
const flush=mode=>{gl.useProgram(R.p);gl.uniform1f(R.u.day,day);gl.uniform1f(R.u.mode,mode);gl.uniform1i(R.u.mask,2);gl.uniform4f(R.u.fit,...fit);gl.uniform2f(R.u.res,cv.width,cv.height);gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,buf,0,n);gl.drawArrays(gl.TRIANGLE_STRIP,0,n/8)};
let simT;
function draw(){view();gl.viewport(0,0,cv.width,cv.height);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,simT);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,NX,NY,gl.RED,gl.FLOAT,h);
 gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);gl.bindVertexArray(v0);gl.useProgram(S.p);for(const[k,i]of[['dock',0],['mir',1],['mask',2],['lp',3],['lr',4],['sim',5],['noi',6],['dock2',8],['mir2',9]])gl.uniform1i(S.u[k],i);gl.uniform1f(S.u.day,day);lamp=lit.map((v,i)=>v*(1-ease((day-.30-.17*i)/.10)));gl.uniform4f(S.u.fit,...fit);gl.uniform3f(S.u.on,...lamp);gl.uniform1f(S.u.t,time);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);geo(true);flush(1);
 gl.bindVertexArray(v0);gl.useProgram(B.p);gl.uniform1i(B.u.bow,7);const bx=bow.x*PX(4),byy=-bow.y*PX(4);gl.uniform4f(B.u.r,(ox+px+bx)/W,(oy+py+byy+V.bow*V.H*sc)/H,V.W*sc/W,(1-V.bow)*V.H*sc/H);gl.uniform3f(B.u.k,(ox+V.W*sc/2)/W,(oy+V.H*sc*1.25)/H,bow.r);gl.uniform2f(B.u.res,W,H);gl.uniform3f(B.u.on,...lamp);gl.uniform1i(B.u.bow2,10);gl.uniform1f(B.u.day,day);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.colorMask(false,false,false,false);n=0;for(const[x,y,z]of V.P){const a=P2(x-.168,y,z),b=P2(x+.168,y,0);rect(a[0],a[1],b[0],b[1],y);const c=P2(x-.196,y,z+.03),d=P2(x+.196,y,z-.05);rect(c[0],c[1],d[0],d[1],y);for(let i=0;i<5;i++){const w=.185*(1-i/5.2),e=P2(x-w,y,z+.03+.042*(i+1)),f=P2(x+w,y,z+.03+.042*i);rect(e[0],e[1],f[0],f[1],y)}}flush(2);
 gl.colorMask(true,true,true,true);gl.depthMask(false);geo(false);flush(0);gl.depthMask(true)}
const place=()=>{if(!cur)return;const q=P2(...cur.c),s=Math.max(64,RR*2.5*PX(cur.c[1]));hand.style.width=hand.style.height=s+'px';hand.style.transform=`translate(${q[0]-s/2}px,${q[1]-s/2}px)`};

/* the throw: pull back and let go, or flick it */
const back=(sx,sy,y)=>[((sx-ox-px)/(V.W*sc)-.5)*y/V.F,y,EYE-((sy-oy-py)/(V.H*sc)-V.HZ)*y/V.F/AR];
const pick=(dx,dy)=>{/* nearest open piling in the direction of the throw */const s=P2(...V.hand),l=Math.hypot(dx,dy);if(dy>l*.25||l<20)return null;let best=-1,ba=9;V.P.forEach((p,i)=>{if(tied[i])return;const q=P2(p[0],p[1],p[2]),X=q[0]-s[0],Y=q[1]-s[1],a=Math.acos(clamp((dx*X+dy*Y)/l/Math.hypot(X,Y),-1,1));if(a<ba){ba=a;best=i}});
 if(ba<.92){const p=V.P[best];return{show:1,i:best,to:[p[0],p[1],p[2]+.3]}}
 const yy=6+3.4*clamp(l/(m?120:170),.45,1),x=s[0]+dx/Math.max(.35,-dy/l)/l*Math.abs(s[1]-P2(0,yy,2)[1]);return{show:1,i:-1,to:[clamp(back(x,0,yy)[0],-yy*.55/V.F,yy*.55/V.F),yy,.02]}};
let busy=false;
hand.addEventListener('pointerdown',e=>{if(!cur||cur.st!=='hand'||busy)return;e.preventDefault();hand.setPointerCapture(e.pointerId);const r=cv.getBoundingClientRect(),q=P2(...cur.c);drag={sx:e.clientX,sy:e.clientY,ox:e.clientX-r.left-q[0],oy:e.clientY-r.top-q[1],w:[...cur.c],h:[[e.clientX,e.clientY,e.timeStamp]],t:e.timeStamp};hand.classList.add('held')});
hand.addEventListener('pointermove',e=>{if(!drag)return;const r=cv.getBoundingClientRect(),dx=e.clientX-drag.sx,dy=e.clientY-drag.sy,l=Math.hypot(dx,dy),k=l>0?Math.min(1,(m?120:190)/l)*.8:1;const s=P2(...V.hand);drag.w=back(s[0]+dx*k,Math.min(s[1]+dy*k,H-20),V.hand[1]);drag.d=[dx,dy];drag.h.push([e.clientX,e.clientY,e.timeStamp]);if(drag.h.length>8)drag.h.shift();aim=dy>0?pick(-dx,-dy):pick(dx,dy)});
const up=e=>{if(!drag)return;const d=drag,a=d.h[0],b=d.h[d.h.length-1],dt=Math.max(8,b[2]-a[2]),vx=(b[0]-a[0])/dt,vy=(b[1]-a[1])/dt;drag=null;hand.classList.remove('held');if(e.type==='pointercancel'){aim=null;return}
 const moved=d.d?Math.hypot(...d.d):0;if(moved<9){aim=null;return}
 let r=aim;if(vy<-.5)r=pick(vx*260,vy*260)||r;if(!r){aim=null;return}aim=r;busy=true;toss(r.i);aim=null};
hand.addEventListener('pointerup',up);hand.addEventListener('pointercancel',up);
const help=()=>{if(busy)return;if(!cur){reset();return}const i=left();if(i<0||cur.st!=='hand')return;busy=true;toss(i)};
hand.addEventListener('click',e=>{if(e.detail===0)help()});go.addEventListener('click',help);
function reset(){lines=[];on=[0,0,0];tied=[false,false,false];items.forEach((_,i)=>setTie(i,false));hero.classList.remove('done');go.textContent='Toss it for me';say.textContent=HINT;busy=false;rise=0;hero.classList.remove('sunup');bow.vx-=.12;for(let i=0;i<6;i++)poke(-1+i*.4,4.4,.3,.03);fresh()}

let last=0,acc=0,run=false;const slow=[];
const frame=ts=>{if(!run)return;const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;acc+=dt;let k=0;while(acc>1/120&&k<6){update(1/120);if(k%2===0)wave();acc-=1/120;k++}if(k===6)acc=0;draw();place();requestAnimationFrame(frame)};
const start=()=>{if(run||!visible||document.hidden)return;run=true;last=performance.now();requestAnimationFrame(frame)};
Promise.all(['dawn','mirror','mask','lamps','lampsr','bow','dawn2','mirror2','bow2'].map(load)).then(I=>{size();gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);tex(0,I[0]);tex(1,I[1],{mip:1});tex(2,I[2]);tex(3,I[3]);tex(4,I[4],{mip:1});
 simT=tex(5,null);gl.texStorage2D(gl.TEXTURE_2D,1,gl.R16F,NX,NY);
 {const n=128,a=new Uint8Array(n*n*4),K=[];let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const k=1+Math.floor(r()*r()*13),th=r()*6.283,x=Math.round(Math.cos(th)*k),y=Math.round(Math.sin(th)*k);if(x||y)K.push([x,y,r()*6.283,1/Math.pow(Math.hypot(x,y),.75)])}
  const gx=new Float32Array(n*n),gy=new Float32Array(n*n);let mx=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){let p=0,q=0;for(const[x,y,f,w]of K){const c=Math.cos(6.28318*(x*i+y*j)/n+f)*w;const l=Math.hypot(x,y);p+=c*x/l;q+=c*y/l}gx[j*n+i]=p;gy[j*n+i]=q;mx=Math.max(mx,Math.abs(p),Math.abs(q))}
  for(let i=0;i<n*n;i++){a[i*4]=127.5+gx[i]/mx*127;a[i*4+1]=127.5+gy[i]/mx*127;a[i*4+3]=255}
  gl.activeTexture(gl.TEXTURE6);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,a);gl.generateMipmap(gl.TEXTURE_2D)}
 tex(7,I[5]);tex(8,I[6]);tex(9,I[7],{mip:1});tex(10,I[8]);fresh();for(let i=0;i<150;i++){update(1/120)}
 draw();place();hero.classList.add('live');addEventListener('resize',()=>{size()});new IntersectionObserver(e=>{visible=e[0].isIntersecting;visible?start():run=false}).observe(hero);document.addEventListener('visibilitychange',()=>document.hidden?run=false:start());start()}).catch(e=>{console.warn(e);fallback()});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();run=false;fallback()});
window.__bay={get s(){return{st:cur&&cur.st,tied,lit,busy,day,hand:P2(...V.hand),pil:V.P.map(p=>P2(p[0],p[1],p[2]))}},step(k){run=false;for(let i=0;i<k;i++){update(1/120);if(i%2===0)wave()}draw();place()},toss,help,poke};
})();
