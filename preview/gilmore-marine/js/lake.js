/* A lake at first light. The water is a small wave simulation, the boat is a set of rendered headings,
   and the headline stands on the water behind a bank of mist that the boat opens. */
(function(){
const stage=document.getElementById('lake'),cv=document.getElementById('water'),h1=document.getElementById('line'),grip=document.getElementById('boat'),go=document.getElementById('go'),how=document.getElementById('how');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
const fail=()=>{root.classList.remove('gl');root.classList.add('still')};
if(!gl){fail();return}
// ---- world: metres. Camera H above the water, looking level; the boat runs D away.
const H=3.2,D=16,GX=280,GZ=220,CELL=.1,X0=-14,Z0=8;
const hgt=new Float32Array(GX*GZ),vel=new Float32Array(GX*GZ),foam=new Float32Array(GX*GZ),tex=new Float32Array(GX*GZ*4);
const soft1=new Float32Array(192),NM=192,mist=new Float32Array(NM),mout=new Uint8Array(NM);
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2D;out vec4 o;
uniform vec2 R;uniform float dpr,hz,s,t,sunx,bk,spd,yaw0,calm,mob;uniform vec4 boat,cell,lbox;uniform float roll,flip;
uniform sampler2D back,sprA,sprB,wave,clr,noi,word;
const float H=3.2,D=16.;
vec3 lin(vec3 c){return c*c;}
vec3 sky(vec2 q,float b){ // q in css px, y measured up from the horizon
  float u=(q.x-sunx)/(3400.*bk)+.6118,v=clamp(1.-q.y/(760.*bk),.002,.998);return lin(textureLod(back,vec2(u,v),b).rgb);}
float n(vec2 p){return textureLod(noi,p,0.).r;}
float fbm(vec2 p){return n(p)*.5+n(p*2.03+.37)*.28+n(p*4.1+.71)*.15+n(p*8.3+.13)*.07;}
float letter(vec2 q,float b){vec2 u=(q-lbox.xy)/lbox.zw;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;return textureLod(word,u,b).r;}
vec4 spr(sampler2D T,vec2 q,float top,float ch,float rows){ // q: metres from the boat, y up
  float c=cos(roll),d=sin(roll);q=vec2(c*q.x+d*q.y,-d*q.x+c*q.y);if(flip>.5)q.x=-q.x;
  vec2 k=vec2(q.x*155./1024.+.4995,(top-q.y)*155./ch);if(k.x<.004||k.y<.004||k.x>.996||k.y>.996)return vec4(0.);
  vec4 a=texture(T,(cell.xy+k)/vec2(4.,rows));return a;}
float bank(vec2 q,float yl){ // how thick the mist is here: q css px
  float x=q.x/R.x,w=fbm(vec2(q.x*.00085-t*.0045,q.y*.0021+t*.0016)),w2=fbm(vec2(q.x*.0021+t*.006,q.y*.0046-t*.003)+.4);
  float op=texture(clr,vec2(clamp(x+(w-.5)*.07+(w2-.5)*.02,0.,1.),.5)).r;
  float up=(yl-q.y)/lbox.w; // 0 at the letters' waterline, 1 at their top
  float shape=smoothstep(1.55,.15,up+(w-.5)*1.1)*smoothstep(-1.15,.10,up+(w2-.5)*.5);
  float thick=shape*(.52+.62*w+.25*(w2-.5));
  return clamp(thick*mix(1.,.05,smoothstep(.02,.92,op+(w2-.5)*.10)),0.,1.);}
void main(){
  vec2 q=vec2(gl_FragCoord.x,R.y*dpr-gl_FragCoord.y)/dpr;float f=s*D,yl=lbox.y+lbox.w;vec3 c;
  float sg=exp(-pow(abs(q.x-sunx)/(330.*bk*2.),1.4));vec3 mc=mix(vec3(.80,.865,.875),vec3(1.,.905,.70),sg*.85);vec3 ink=vec3(.0065,.030,.066);
  float m=bank(q,yl);
  if(q.y<hz){c=sky(vec2(q.x,hz-q.y),0.);}
  float dy=q.y-hz,sx=0.,sz=0.,fo=0.,z=1e4,X=0.;
  if(dy>=0.){
    z=H*f/max(dy,.6);X=(q.x-R.x*.5)*z/f;
    vec2 g=vec2((X+14.)/28.,(z-8.)/22.);float ed=smoothstep(0.,.03,g.x)*smoothstep(1.,.97,g.x)*smoothstep(1.,.86,g.y);
    vec4 w=texture(wave,g);sx=w.x*ed;sz=w.y*ed;fo=w.z*ed;
    float far=1./(1.+z*z*.0011);
    vec2 r1=vec2(X*.055+t*.006,z*.060-t*.010),r2=vec2(X*.13-t*.011,z*.17+t*.014);
    float a=fbm(r1),b=fbm(r2),patchy=smoothstep(.35,.7,n(vec2(X*.012+t*.002,z*.009)));
    float am=(.016+.030*patchy)*far;sz+=(a-.5)*am*1.5+(b-.5)*am;sx+=(n(r1+.3)-.5)*am+(n(r2+.6)-.5)*am;
    float gz=H/sqrt(H*H+z*z),tilt=2.*sz;
    // sky and trees, far away
    float up=max(0.,f*(H/z+tilt));vec3 re=sky(vec2(q.x+f*sx*1.2,abs(up)+.5),1.2+2.5*far);
    // the letters stand in the water at depth zl
    float zl=H*f/(yl-hz);
    if(z<zl){float hh=(zl-z)*(H/z+tilt),px=q.x+2.*sx*(zl-z)*f/zl*.55;vec2 lq=vec2(px,yl-hh*f/zl);
      float L=letter(lq,1.5+1.5*far),lm=bank(vec2(px,lq.y),yl);re=mix(re,ink*1.6,L*.86);re=mix(re,mc,lm*.80);}
    float F=.10+.86*pow(1.-gz,2.6);F=clamp(F-sz*1.6,.06,1.);
    F*=mix(1.,.42,smoothstep(300.,480.,dy/s*85.));vec3 body=mix(vec3(.014,.075,.105),vec3(.10,.25,.28),smoothstep(420.,40.,dy/s*85.));
    // boat reflection, broken by the same waves
    float db=boat.z-z;vec2 bq=(q-boat.xy)/boat.w;
    if(db>-1.2){float k=max(db,0.)+.25;vec2 rq=vec2(bq.x+sx*k*1.3,-(bq.y)+sz*k*2.6);if(rq.y<.42){vec4 B=spr(sprB,rq,.42,404.,5.);float ru=smoothstep(.0,.5,spd)*.35;re=mix(re,lin(B.rgb/max(B.a,.001))*.92,B.a*(1.-ru));body=mix(body,body*.6,B.a*.7);}}
    c=mix(body,re,F);
    // sun glitter on the ripples
    float glit=exp(-pow(abs(q.x-sunx+f*sx*2.)/(46.*bk*2.+dy*.10),2.));c+=vec3(1.,.80,.46)*glit*smoothstep(.004,.05,sz+.010+(b-.5)*.05)*.55;
    // white water
    float fn=fbm(vec2(X*.11,z*.13))*.55+fbm(vec2(X*.31+.2,z*.36))*.45;float fm=smoothstep(.50,.80,fn*.55+fo*.62)*smoothstep(.03,.30,fo);
    c=mix(c,mix(vec3(.72,.80,.82),vec3(1.,.95,.84),sg*.6+.25),clamp(fm,0.,1.)*.92);
    // low vapour over the far water
    float va=smoothstep(150.,0.,dy/s*85.)*.50+smoothstep(330.,40.,dy/s*85.)*.22*fbm(vec2(q.x*.0016-t*.008,q.y*.006));c=mix(c,mc,clamp(va,0.,.8));
  }
  c=mix(c,mc*(1.+.05*sg),m);
  // the boat, with a little mist in front of it
  vec2 bq=(q-boat.xy)/boat.w;bq.y=-bq.y;
  if(abs(bq.x)<3.4&&bq.y<1.8&&bq.y>-.72){vec4 B=spr(sprA,bq,1.8,388.,5.);
    if(B.a>.002){vec3 bc=lin(B.rgb/B.a);bc=mix(bc,mc,.05);
      c=mix(c,bc,B.a);}
  }
  if(spd>.08&&abs(bq.x)<3.2&&abs(bq.y)<.8){float bx=flip>.5?-bq.x:bq.x,pr=smoothstep(.55,.0,yaw0),k=smoothstep(.10,.85,spd);
    float yw=-.165*smoothstep(1.95,.5,bx)-.012,a0=1.95-bx,on=smoothstep(0.,.12,a0)*smoothstep(4.7,3.4,a0);
    float e1=n(vec2(bx*.55+t*1.15,.2))-.5,e2=n(vec2(bx*1.9+t*3.1,.6))-.5;
    float top=yw+k*(.155*exp(-a0*.62)*smoothstep(0.,.30,a0)+.030)*(1.+e1*.9+e2*.7),bot=yw-k*(.05+.07*smoothstep(0.,2.4,a0))*(1.+e2*.8-e1*.5);
    float in_=smoothstep(top+.008,top-.012,bq.y)*smoothstep(bot-.02,bot+.02,bq.y)*on*pr*k;
    float hv=(bq.y-bot)/max(top-bot,.01),tx=n(vec2(bx*1.4+t*2.2,bq.y*5.));vec3 wc=mix(vec3(.50,.62,.66),vec3(.97,.97,.93),smoothstep(.15,.85,hv*.7+tx*.5));wc=mix(wc,wc*vec3(1.,.93,.80),sg*.6);
    c=mix(c,wc,in_*(.62+.38*smoothstep(.3,.6,tx)));}
  float op=texture(clr,vec2(q.x/R.x,.5)).r;c=mix(c,mc,(1.-op)*.34*smoothstep(.40,.75,fbm(vec2(q.x*.0013-t*.012,q.y*.0040+.2)))*smoothstep(hz+40.,hz+150.,q.y)*smoothstep(hz+3.6*s,hz+2.6*s,q.y)*(1.-calm));
  c=mix(c,vec3(.020,.075,.105)+c*.16,smoothstep(R.y-225.,R.y-100.,q.y)*.87);c=sqrt(clamp(c,0.,1.));o=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);
}`;
function sh(k,src){const x=gl.createShader(k);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x}
let pr,U={};
try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr))}catch(e){console.warn(e.message);fail();return}
gl.useProgram(pr);for(let i=0,n=gl.getProgramParameter(pr,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(pr,i);U[a.name]=gl.getUniformLocation(pr,a.name)}
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const ap=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
const names=['back','sprA','sprB','wave','clr','noi','word'],T={};names.forEach((k,i)=>{T[k]=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[k]);gl.uniform1i(U[k],i)});
const bind=(k,min,mag,ws,wt)=>{gl.activeTexture(gl.TEXTURE0+names.indexOf(k));gl.bindTexture(gl.TEXTURE_2D,T[k]);const q=gl.TEXTURE_2D;gl.texParameteri(q,gl.TEXTURE_MIN_FILTER,min);gl.texParameteri(q,gl.TEXTURE_MAG_FILTER,mag);gl.texParameteri(q,gl.TEXTURE_WRAP_S,ws);gl.texParameteri(q,gl.TEXTURE_WRAP_T,wt)};
let noise;const CL=gl.CLAMP_TO_EDGE,LI=gl.LINEAR,LM=gl.LINEAR_MIPMAP_LINEAR;
bind('wave',LI,LI,CL,CL);bind('clr',LI,LI,CL,CL);
{const N=256,d=new Uint8Array(N*N);let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const g=new Float32Array(N*N);for(let i=0;i<N*N;i++)g[i]=rnd();
 // smooth tiling noise, 8 px cells
 const M=32,c=8;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const gx=x/c,gy=y/c,ix=gx|0,iy=gy|0,fx=gx-ix,fy=gy-iy,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy),v=(a,b)=>g[(b%M)*N+(a%M)];d[y*N+x]=255*((v(ix,iy)*(1-sx)+v(ix+1,iy)*sx)*(1-sy)+(v(ix,iy+1)*(1-sx)+v(ix+1,iy+1)*sx)*sy)}
 noise=d;bind('noi',LI,LI,gl.REPEAT,gl.REPEAT);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,N,N,0,gl.RED,gl.UNSIGNED_BYTE,d)}
const top=document.getElementById('letters'),tc=top.getContext('2d'),veil=document.createElement('canvas'),vc=veil.getContext('2d');let ink=null;
const word=document.createElement('canvas'),wc=word.getContext('2d',{willReadFrequently:true});
// ---- layout
const caps=e=>e.className?e.textContent:e.textContent.toUpperCase();
let W=0,Hh=0,dpr=1,hz=0,s=0,bk=0,sunx=0,lbox=[0,0,1,1],by=0,mob=false;
function layout(){
  W=stage.clientWidth;Hh=stage.clientHeight;mob=W<760;dpr=Math.min(devicePixelRatio||1,mob?2:1.6)*soft;if(W*Hh*dpr*dpr>3.2e6)dpr=Math.sqrt(3.2e6/(W*Hh));
  s=mob?Math.min(60,W/8.7):Math.min(104,Math.max(56,Math.min(W/16.4,Hh/9.6)));
  h1.style.top='';const spans=[...h1.children],r0=stage.getBoundingClientRect(),fs=parseFloat(getComputedStyle(h1).fontSize);
  const need=H*s; // waterline of the boat below the horizon
  hz=Math.round(Math.min(Hh*(mob?.43:.475),Hh-need-(mob?150:118)));
  const yl=hz+H*s*D/48; // letters stand 48 m out
  const last=spans[spans.length-1].getBoundingClientRect(),h0=h1.getBoundingClientRect(),cap=.72*fs,base=last.top-h0.top+last.height/2+cap/2-.012*fs;
  h1.style.top=(yl-base)+'px';
  bk=(hz+4)/760*1.02;if(mob)bk=Math.max(bk,.42);sunx=mob?W*.74:W*.68;
  const h2=h1.getBoundingClientRect(),x=h2.left-r0.left-6,y0=h2.top-r0.top-fs*.1,w=Math.max(...spans.map(e=>e.getBoundingClientRect().width))+14;lbox=[x,y0,w,yl-y0];
  word.width=Math.min(2048,Math.ceil(w*dpr));const k=word.width/w;word.height=Math.ceil(lbox[3]*k);wc.setTransform(k,0,0,k,0,0);wc.fillStyle='#000';wc.fillRect(0,0,w,lbox[3]);wc.fillStyle='#fff';
  const cs=getComputedStyle(h1);wc.font=`${cs.fontWeight} ${fs}px Archivo`;wc.textBaseline='alphabetic';if('letterSpacing'in wc)wc.letterSpacing=cs.letterSpacing;
  spans.forEach(e=>{const r=e.getBoundingClientRect();const z=parseFloat(getComputedStyle(e).fontSize);wc.font=`${cs.fontWeight} ${mob?'semi-condensed ':''}${z}px Archivo`;wc.fillText(caps(e),r.left-r0.left-x,r.top-r0.top+r.height/2+.348*z-y0)});
  bind('word',LM,LI,CL,CL);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,word);gl.generateMipmap(gl.TEXTURE_2D);
  {const o=Math.min(devicePixelRatio||1,3),q=lbox;ink=document.createElement('canvas');top.width=ink.width=Math.ceil(q[2]*o);top.height=ink.height=Math.ceil(q[3]*o);top.style.cssText=`left:${q[0]}px;top:${q[1]}px;width:${top.width/o}px;height:${top.height/o}px`;
   const c=ink.getContext('2d');c.setTransform(o,0,0,o,0,0);c.fillStyle='#122c45';c.textBaseline='alphabetic';if('letterSpacing'in c)c.letterSpacing=wc.letterSpacing;spans.forEach(e=>{const r=e.getBoundingClientRect(),z=parseFloat(getComputedStyle(e).fontSize);c.font=`${cs.fontWeight} ${mob?'semi-condensed ':''}${z}px Archivo`;c.fillText(caps(e),r.left-r0.left-x,r.top-r0.top+r.height/2+.348*z-y0)});
   veil.width=72;veil.height=26}
  cv.width=Math.round(W*dpr);cv.height=Math.round(Hh*dpr);lim=Math.max(.2,W/2/s-(mob?3.15:3.3));if(!trip)B.x=Math.max(-lim,Math.min(lim,B.x));B.to=Math.max(-lim,Math.min(lim,B.to));dirty=true}
// ---- the boat. yaw 0 points right, 1 points left; it turns through facing you.
const ever=new Uint8Array(NM);let lim=5,soft=1,slow=0,seenN=0;const B={x:-3,z:D,to:-3,v:0,yaw:0,turn:0,face:0,roll:0};let dirty=true,time=0,trip=null;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,ease=q=>q*q*(3-2*q);
function drive(dt){
  const dx=B.to-B.x,ad=Math.abs(dx);let want=B.face;if(ad>(drag?.5:1))want=dx<0?1:0;
  if(want!==B.face&&B.v<1.6)B.face=want;                      // slow down first, then come about
  const turning=Math.abs(B.turn-B.face)>.001;if(turning)B.turn=clamp(B.turn+Math.sign(B.face-B.turn)*dt/1.25,0,1);
  B.yaw=ease(B.turn)*Math.PI;const ahead=Math.cos(B.yaw)*dx>0;
  const goal=turning?1.5:(ahead&&ad>.06?Math.min(5.6,Math.sqrt(4.4*ad)*.92):0),acc=goal>B.v?3.4:(want!==B.face?6.5:4.5);
  B.v+=clamp(goal-B.v,-acc*dt,acc*dt);if(B.v<.01&&goal===0)B.v=0;
  const nx=B.x+Math.cos(B.yaw)*B.v*dt;B.x=B.x<-lim-.3?nx:clamp(nx,-lim-.3,lim+.3);const zt=D-Math.sin(B.yaw)*1.7;B.z+=(zt-B.z)*Math.min(1,dt*6);
  const rt=(B.v/5.6)**1.4*.052*Math.cos(B.yaw);B.roll+=(rt+Math.sin(time*1.1)*.004-B.roll)*Math.min(1,dt*3.2)}
const at=(x,z)=>{const i=Math.round((x-X0)/CELL),j=Math.round((z-Z0)/CELL);return i>1&&j>1&&i<GX-2&&j<GZ-2?j*GX+i:-1};
function blob(x,z,r,a,arr,cap){const n=Math.ceil(r/CELL);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d=(i*i+j*j)*CELL*CELL/(r*r);if(d>1)continue;const k=at(x+i*CELL,z+j*CELL);if(k>=0){arr[k]+=a*(1-d)*(1-d);if(cap&&arr[k]>cap)arr[k]=cap}}}
let act=0;
function water(dt){
  const c=Math.cos(B.yaw),n=-Math.sin(B.yaw),v=B.v,k=v/5.6; // heading in world x,z (z grows away from you)
  if(v>.15){act=1;const a=Math.min(1,k*1.5)*dt;
    for(const u of[-.24,0,.24]){blob(B.x+c*2.05-n*u,B.z+n*2.05+c*u,.42,2.6*a*v,vel)}
    blob(B.x-c*1.2,B.z-n*1.2,.75,-1.0*a*v,vel);blob(B.x-c*2.75,B.z-n*2.75,.40,1.9*a*v,vel);
    if(k>.10){const q=Math.min(1,(k-.10)*1.6);blob(B.x-c*3.0,B.z-n*3.0,.55,q*8*dt,foam,1);
      for(const e of[-1,1]){for(let u=1.75;u>-2.4;u-=.35){const hw=.12+.86*Math.min(1,(2.35-u)/2.1);blob(B.x+c*u-n*e*hw,B.z+n*u+c*e*hw,.30,q*(u>.2?2.6:1.5)*dt,foam,.8)}}}}
  if(!act)return;let e=0;const kk=(2.05*dt/CELL)**2/dt,dm=Math.exp(-dt*.42),fd=Math.exp(-dt*.62),r2=1/(2*CELL);
  for(let j=1;j<GZ-1;j++){let q=j*GX+1;for(let i=1;i<GX-1;i++,q++)vel[q]=(vel[q]+kk*(hgt[q-1]+hgt[q+1]+hgt[q-GX]+hgt[q+GX]-4*hgt[q]))*dm}
  for(let j=1;j<GZ-1;j++){let q=j*GX+1;for(let i=1;i<GX-1;i++,q++){const h=hgt[q]=(hgt[q]+vel[q]*dt)*.9988;e=Math.max(e,h<0?-h:h);const f=foam[q];if(f>.002)foam[q]=(f+(foam[q-1]+foam[q+1]+foam[q-GX]+foam[q+GX]-4*f)*.012)*fd}}
  for(let j=3;j<GZ-3;j++){let q=j*GX+3;for(let i=3;i<GX-3;i++,q++){const o=q*4;tex[o]=(hgt[q+1]-hgt[q-1])*r2;tex[o+1]=(hgt[q+GX]-hgt[q-GX])*r2;tex[o+2]=foam[q]}}
  if(e<.0004&&v<.1)act=0;upWave()}
function upWave(){gl.activeTexture(gl.TEXTURE0+3);gl.bindTexture(gl.TEXTURE_2D,T.wave);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,GX,GZ,0,gl.RGBA,gl.FLOAT,tex)}
function fog(dt){const px=W/2+B.x*s*D/B.z,half=(mob?5.4:3.5)*s;let pv=mist[0];
  for(let i=0;i<NM;i++){const x=(i+.5)/NM*W,d=Math.abs(x-px)/half;let m=mist[i];const nx=mist[Math.min(NM-1,i+1)];m+=(pv+nx-2*m)*Math.min(.45,dt*3);pv=mist[i];
    m-=dt/26;if(d<1&&(B.v>.4||m>.02))m+=(1-d*d)*(.35+B.v*.75)*dt*2.4;if(m>.9)ever[i]=1;mist[i]=calm?1:clamp(m,0,1.25)}
  for(let i=0;i<NM;i++){let a=0,w=0;for(let j=-14;j<=14;j+=2){const k=clamp(i+j,0,NM-1),g=1-Math.abs(j)/16;a+=mist[k]*g;w+=g}soft1[i]=a/w;mout[i]=Math.min(255,soft1[i]*204)}
  gl.activeTexture(gl.TEXTURE0+4);gl.bindTexture(gl.TEXTURE_2D,T.clr);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,NM,1,0,gl.RED,gl.UNSIGNED_BYTE,mout)}
// the mist inside the letters: the same bank as in the shader, worked out coarsely and laid softly over sharp type
const sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};const nd=noise;
const n2=(x,y)=>{x=(x-Math.floor(x))*256;y=(y-Math.floor(y))*256;const i=x|0,j=y|0,f=x-i,g=y-j,a=nd[j*256+i],b=nd[j*256+(i+1&255)],c=nd[(j+1&255)*256+i],d=nd[(j+1&255)*256+(i+1&255)];return((a*(1-f)+b*f)*(1-g)+(c*(1-f)+d*f)*g)/255},fb=(x,y)=>n2(x,y)*.5+n2(x*2.03+.37,y*2.03+.37)*.28+n2(x*4.1+.71,y*4.1+.71)*.15+n2(x*8.3+.13,y*8.3+.13)*.07;
function letters(){
  const w=veil.width,h=veil.height,d=vc.createImageData(w,h),p=d.data;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=lbox[0]+(i+.5)/w*lbox[2],up=1-(j+.5)/h,y=lbox[1]+(1-up)*lbox[3],k=clamp(x/W*NM-.5,0,NM-1.001),a=k|0,op=(soft1[a]*(1-k+a)+soft1[a+1]*(k-a))*.8;
    const q=fb(x*.0011-time*.0045,y*.0026+time*.0016),e=(ever[a]?.13:.66),m=clamp(sst(1.7,.1,up+(q-.5)*1.1)*(.62+.8*(q-.35)),0,1)*(1-sst(.12,.8,op)),sg=Math.exp(-Math.pow(Math.abs(x-sunx)/(660*bk),1.4))*.85,o=(j*w+i)*4;
    p[o]=229+26*sg;p[o+1]=237+5*sg;p[o+2]=238-26*sg;p[o+3]=255*Math.min(e,m*e*1.35)}
  vc.putImageData(d,0,0);tc.globalCompositeOperation='copy';tc.drawImage(ink,0,0);tc.globalCompositeOperation='source-atop';tc.imageSmoothingEnabled=true;tc.imageSmoothingQuality='high';tc.drawImage(veil,0,0,top.width,top.height)}
function draw(){
  letters();
  gl.viewport(0,0,cv.width,cv.height);const zs=s*D/B.z,yw=B.yaw*180/Math.PI,fl=yw>90,fr=clamp(Math.round((fl?180-yw:yw)/5),0,18);const px=W/2+B.x*zs,py=hz+H*zs+Math.sin(time*1.7)*.8-(B.v/5.6)*2.5;
  gl.uniform2f(U.R,W,Hh);gl.uniform1f(U.dpr,cv.height/Hh);gl.uniform1f(U.hz,hz);gl.uniform1f(U.s,s);gl.uniform1f(U.t,time);gl.uniform1f(U.sunx,sunx);gl.uniform1f(U.bk,bk);gl.uniform1f(U.spd,Math.min(1,B.v/5.6));gl.uniform1f(U.yaw0,Math.sin(B.yaw));gl.uniform1f(U.calm,calm?1:0);
  gl.uniform4f(U.boat,px,py,B.z,zs);gl.uniform4f(U.cell,fr%4,Math.floor(fr/4),0,0);gl.uniform1f(U.roll,B.roll);gl.uniform1f(U.flip,fl?1:0);gl.uniform4f(U.lbox,...lbox);
  gl.drawArrays(gl.TRIANGLES,0,3);
  const bw=5.8*zs,hh=Math.max(64,1.9*zs);grip.style.transform=`translate(${px-bw/2}px,${py-1.35*zs}px)`;grip.style.width=bw+'px';grip.style.height=hh+'px';
  const val=Math.round((B.x+lim)/(2*lim)*100);if(grip.getAttribute('aria-valuenow')!=val)grip.setAttribute('aria-valuenow',clamp(val,0,100))}
// ---- time
let last=0,seen=true,on=false;
function step(dt){time+=dt;if(trip&&!drag){trip.t+=dt;if(trip.t>trip.d){B.to=trip.x;trip=null}}drive(dt);water(dt);fog(dt)}
function tick(n){if(!on)return;const raw=(n-last)/1000;let dt=Math.min(.1,raw||.016);last=n;
  if(raw<.5&&++seenN>20){slow+=(raw-slow)*.06;if(slow>.027&&soft>.5&&seenN>60){soft*=.78;seenN=0;slow=.016;layout()}} // slower devices get fewer pixels
  if(!calm||B.v>0||drag||act||dirty||Math.abs(B.to-B.x)>.05){for(let k=Math.max(1,Math.min(5,Math.round(dt*60))),i=0;i<k;i++)step(dt/k);draw();dirty=false}requestAnimationFrame(tick)}
function run(v){if(v&&!on){on=true;last=performance.now();requestAnimationFrame(tick)}else if(!v)on=false}
// ---- hands
let drag=null;const toX=cx=>clamp((cx-stage.getBoundingClientRect().left-W/2)/s,-lim,lim);
stage.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('a,button:not(#boat),header'))return;const r=grip.getBoundingClientRect(),onb=e.clientX>r.left-30&&e.clientX<r.right+30&&e.clientY>r.top-30&&e.clientY<r.bottom+40;if(!onb&&e.pointerType==='mouse'&&e.target!==cv)return;trip=null;drag={id:e.pointerId,off:onb?toX(e.clientX)-B.x:0,sx:e.clientX,sy:e.clientY,live:e.pointerType==='mouse',x0:B.x};if(drag.live){stage.setPointerCapture(e.pointerId);stage.classList.add('drag');if(!onb)B.to=toX(e.clientX)}});
stage.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;if(!drag.live){if(Math.abs(e.clientX-drag.sx)<7)return;drag.live=true;try{stage.setPointerCapture(e.pointerId)}catch(_){}}
  const k=e.pointerType==='mouse'?1:1.5;B.to=clamp(drag.x0+(e.clientX-drag.sx)/s*k+(e.pointerType==='mouse'&&drag.off===0?toX(drag.sx)-drag.x0:0),-lim,lim);});
const up=e=>{if(drag&&e.pointerId===drag.id){drag=null;stage.classList.remove('drag')}};stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
grip.addEventListener('keydown',e=>{const k={ArrowRight:1.6,ArrowUp:1.6,ArrowLeft:-1.6,ArrowDown:-1.6}[e.key];if(k)B.to=clamp(B.to+k,-lim,lim);else if(e.key==='Home')B.to=-lim;else if(e.key==='End')B.to=lim;else return;trip=null;e.preventDefault()});
go.addEventListener('click',()=>{trip=null;B.to=B.to>0?-lim:lim});
// ---- start
const img=u=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=u});
Promise.all([img('images/back.webp'),img('images/boat.webp'),img('images/refl.webp'),document.fonts.load('800 80px Archivo')]).then(([a,b,c])=>{
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);const put=(k,i,w,pm)=>{bind(k,LM,LI,w,CL);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pm);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D)};
  put('back',a,gl.MIRRORED_REPEAT,false);put('sprA',b,CL,true);put('sprB',c,CL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  root.classList.add('gl');layout();if(calm)B.x=B.to=lim*.25;else{B.x=-W/2/s-3.4;B.v=4;B.to=lim*(mob?.2:.45)}upWave();fog(.016);draw();root.classList.add('ready');
  addEventListener('resize',()=>{layout();draw()});new IntersectionObserver(e=>{run(e[0].isIntersecting)}).observe(stage);
  window.__lake={get soft(){return soft},bare(){lbox=[-9,-9,1,1];mist.fill(1.25);mout.fill(255);B.v=0;B.roll=0},gl,cv,B,step,draw,layout,mist,run,get s(){return s},get lim(){return lim},get hz(){return hz},get lbox(){return lbox}}
}).catch(fail);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=false;fail()});
})();
