/* The rug bench: a real hide photo is cut into tiles that turn and land as a rug in the room.
   Floor camera measured from the rug pattern in Bellaire Dynamik's own room photo. */
(function(){
'use strict';
const H=[[55.488659039108754,-135.4181327004176,692.4041296401485],[13.936952367062121,18.495464815394033,200.60720816586806],[-0.0633064930229485,-0.06829347105541347,1]];
const F=1427,CX=640,CY=-250;
// height axis of the room, from the camera
const c1=[H[0][0]-CX*H[2][0],H[1][0]-CY*H[2][0],H[2][0]*F],c2=[H[0][1]-CX*H[2][1],H[1][1]-CY*H[2][1],H[2][1]*F];
const L1=Math.hypot(...c1),L2=Math.hypot(...c2);
let r3=[c1[1]*c2[2]-c1[2]*c2[1],c1[2]*c2[0]-c1[0]*c2[2],c1[0]*c2[1]-c1[1]*c2[0]].map(v=>v/L2);
if(r3[1]>0)r3=r3.map(v=>-v);
const UP=[r3[0]+CX*r3[2]/F,r3[1]+CY*r3[2]/F,r3[2]/F];
const RUG={u:.30,v:-.36,w:3.70,l:5.16,b:.085};
const HS=4.25/1000; // floor units per hide pixel

function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* Patterns copied from their own rug photos (see qa concept notes) */
const PATTERNS={
 blocks(){const T=[],nx=14,w=RUG.iw/nx,h=RUG.il/11.5;for(let i=0;i<nx;i++)for(let j=-1;j<13;j++){const y0=Math.max(0,(j+(i%2?.5:0))*h),y1=Math.min(RUG.il,(j+1+(i%2?.5:0))*h);if(y1-y0<.02)continue;T.push({a:(i+.5)*w,b:(y0+y1)/2,hw:w/2,hh:(y1-y0)/2,r:[0,Math.PI],pick:'centre'})}return T},
 squares(){const T=[],nx=12,w=RUG.iw/nx,ny=Math.round(RUG.il/w),h=RUG.il/ny;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)T.push({a:(i+.5)*w,b:(j+.5)*h,hw:w/2,hh:h/2,r:[0,Math.PI/2,Math.PI,-Math.PI/2],pick:'mixed'});return T},
 chevron(){const T=[],nx=14,w=RUG.iw/nx,h=.215,sh=.72;for(let i=0;i<nx;i++){const s=(i%2?-1:1)*sh;for(let j=-1;j<RUG.il/h+1;j++)T.push({a:(i+.5)*w,b:(j+.5)*h,hw:w/2,hh:h/2,s,r:[0],pick:j%2?'dark':'light',clip:1})}return T},
 stripes(){const T=[];const R=rng(7);let y=0,k=0;while(y<RUG.il-.001){let h=[.24,.12,.30,.09,.18,.13][k%6];if(y+h>RUG.il-.06)h=RUG.il-y;const cut=[.30,.68].map(c=>c+(R()-.5)*.22);const xs=[0,cut[0],cut[1],1];for(let q=0;q<3;q++)T.push({a:RUG.iw*(xs[q]+xs[q+1])/2,b:y+h/2,hw:RUG.iw*(xs[q+1]-xs[q])/2,hh:h/2,r:[0,Math.PI],pick:k%2?'dark':'light'});y+=h;k++}return T},
 frames(){const T=[],nx=11,w=RUG.iw/nx,ny=Math.round(RUG.il/w),h=RUG.il/ny;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const o=(i+j)%2;T.push({a:(i+.5)*w,b:(j+.5)*h,hw:w/2,hh:h/2,r:[0,Math.PI/2,Math.PI,-Math.PI/2],pick:o?'dark':'light'});T.push({a:(i+.5)*w,b:(j+.5)*h,hw:w*.25,hh:h*.25,r:[0,Math.PI/2],pick:o?'light':'dark',up:.012})}return T}
};
RUG.iw=RUG.w-2*RUG.b;RUG.il=RUG.l-2*RUG.b;

const VS=`#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec2 c;
layout(location=1) in vec4 hA; // hide centre xy, half size
layout(location=2) in vec4 fA; // floor centre xy, shear, rotation
layout(location=3) in vec4 mA; // delay, raise, tint, seam flag
uniform mat4 P; uniform vec4 view; uniform float t; uniform vec4 hpos; uniform int mode; uniform vec4 rug; uniform float lift;
out vec2 hp; out vec2 lc; out vec2 hs; flat out vec4 m; flat out vec2 ctr; out vec2 fl; out float tt; flat out float rot;
vec4 clip(vec3 q){ return vec4(2.*view.z*(q.x-view.x*q.z)/view.w-q.z, 0., 1.207*q.z-.331, q.z); }
uniform float vh;
vec4 toClip(vec3 q){ vec4 r=clip(q); r.y=q.z-2.*view.z*(q.y-view.y*q.z)/vh; return r; }
vec3 floorQ(vec2 p,float h){ return (P*vec4(p,h,1.)).xyz; }
vec3 hideQ(vec2 p){ return vec3(hpos.x*hpos.z+p.x*hpos.w,hpos.y*hpos.z+p.y*hpos.w,hpos.z); }
void main(){
  m=mA; lc=c; hs=hA.zw; ctr=hA.xy; rot=fA.w; tt=1.;
  if(mode==1){ // whole hide
    vec2 p=c*hA.zw; hp=p; fl=vec2(0); tt=0.; gl_Position=toClip(hideQ(p)); gl_Position.z+=.004*gl_Position.w; return; }
  if(mode==2){ // soft shadow or border, straight on the floor
    vec2 p=fA.xy+c*hA.zw; hp=p; fl=p; gl_Position=toClip(floorQ(p,mA.y)); return; }
  float k=clamp(t*1.62-mA.x*.62,0.,1.); float e=k<.5?4.*k*k*k:1.-pow(-2.*k+2.,3.)/2.; tt=e;
  vec2 l=vec2(c.x*hA.z,c.y*hA.w+fA.z*c.x*hA.z);
  hp=hA.xy+l;
  if(mode==3){ vec2 p=fA.xy+l*1.25; fl=p; gl_Position=toClip(floorQ(p,0.)); return; }
  float a=fA.w*e, s=sin(a), o=cos(a); vec2 r=vec2(o*l.x-s*l.y,s*l.x+o*l.y);
  fl=fA.xy+r;
  float arc=sin(3.14159*e)*(.35+.5*mA.x);
  vec3 q=mix(hideQ(hA.xy+r),floorQ(fl,mA.y+arc),e);
  gl_Position=toClip(q);
}`;
const FS=`#version 300 es
precision highp float; precision highp int;
in vec2 hp; in vec2 lc; in vec2 hs; flat in vec4 m; flat in vec2 ctr; in vec2 fl; in float tt; flat in float rot;
uniform sampler2D hide; uniform sampler2D hair; uniform vec2 hsz; uniform int mode; uniform float alpha; uniform float cut; uniform vec4 rug; uniform vec2 sun; uniform float bord; uniform vec2 clipR;
out vec4 o;
float room(vec2 f){ return mix(.70,1.05,smoothstep(-.6,4.4,f.y))*(1.-.10*exp(-pow((f.x-.2)/.5,2.))); }
void main(){
  if(mode==2){
    if(m.w<.5){ vec2 d=abs(lc)*hs-(hs-vec2(.17)); float s=length(max(d,0.))/.17; o=vec4(0,0,0,alpha*.55*pow(1.-clamp(s,0.,1.),1.7)); return; }
    vec2 g=vec2(hs.x>hs.y?fl.x:fl.y, hs.x>hs.y?fl.y:fl.x); float n=texture(hair,fl*vec2(1.7,1.7)).b;
    float along=hs.x>hs.y?lc.x:lc.y; if(along*.5+.5>bord) discard;
    float e=(1.-abs(hs.x>hs.y?lc.y:lc.x)); float sh=.72+.42*smoothstep(0.,.6,e);
    vec3 c=vec3(.150,.094,.066)*(.8+.5*n)*sh; c+=.035*smoothstep(.55,.9,e); o=vec4(c*room(fl),1.)*alpha; return; }
  if(mode==3){ vec2 d=1.-abs(lc); float s=smoothstep(0.,.55,min(d.x,d.y)); o=vec4(0,0,0,alpha*.38*s*smoothstep(.35,.85,tt)*(1.-smoothstep(.97,1.,tt))); return; }
  if(mode==0&&m.w>1.5&&tt>.5){ if(fl.x<clipR.x||fl.y<clipR.y||fl.x>rug.x||fl.y>rug.y) discard; }
  // which way the hair lies on this part of the hide: away from the spine and toward the tail
  float x=mode==1?hp.x:ctr.x; vec2 d=normalize(vec2(.85*tanh(x*2.2),1.));
  vec2 rel=mode==1?hp:hp-ctr; float k=mode==1?0.:fract(m.z*7.31);
  vec2 hc=vec2(dot(rel,vec2(d.y,-d.x)),dot(rel,d));
  vec3 n1=texture(hair,hc*vec2(1.25,1.05)+vec2(k,k*3.7)).rgb, n2=texture(hair,hc*vec2(2.7,2.1)+vec2(k*5.1,k)).rgb;
  float st=n1.r*.62+n2.r*.38;
  vec2 p=hp+d*(n1.g-.5)*.055+vec2(d.y,-d.x)*(n2.g-.5)*.010;
  vec4 s=texture(hide,p/hsz+.5,-.4);
  if(mode==1){ if(s.a<.02) discard; }
  vec3 c=pow(s.rgb/max(s.a,.4),vec3(2.0));
  float lum=dot(c,vec3(.3,.59,.11));
  float a=rot*tt, sn=sin(a), cs=cos(a); vec2 w=vec2(cs*d.x-sn*d.y,sn*d.x+cs*d.y);
  float lean=dot(w,normalize(sun)), side=abs(dot(w,vec2(-sun.y,sun.x))/length(sun));
  float amp=mix(1.0,.42,smoothstep(.02,.55,lum));
  c*=1.+amp*(st-.5)*1.25;
  c*=1.+.24*lean*tt;
  float glint=pow(clamp(side+(st-.5)*.75,0.,1.),5.);
  c+=mix(vec3(1.,.90,.78),vec3(.8,.9,1.),.25)*(.006+.022*amp)*glint*(.35+.65*tt);
  c*=.94+.12*n1.b+(m.z-.5)*.12*tt;
  if(mode==0){
    vec2 e2=(1.-abs(lc))*hs; float e=min(e2.x,e2.y);
    float w1=fwidth(e)*.9; float se=smoothstep(-.003,.012+w1,e+(st-.5)*.012);
    float on=max(tt,cut*step(.5,m.w>1.5?m.w-2.:m.w)); c*=mix(1.,mix(.20,1.,se),on);
    c*=1.+.10*on*smoothstep(.05,.012,e)*se*sign(dot(abs(lc.x)*hs.y>abs(lc.y)*hs.x?vec2(sign(lc.x),0.):vec2(0.,sign(lc.y)),sun));
  }
  c*=mix(1.02,room(fl),tt);
  c=pow(max(c,0.),vec3(.5));
  float al=mode==1?s.a*alpha:alpha; o=vec4(c*al,al);
}`;

function hairTexture(){ // thousands of drawn hairs: r brightness, g end offset, b slow unevenness
  const N=512,c=document.createElement('canvas');c.width=c.height=N;const out=new Uint8ClampedArray(N*N*4),R=rng(11);
  const layer=(count,len,wid,lo,hi,base)=>{const g=c.getContext('2d',{willReadFrequently:true});g.globalAlpha=1;g.fillStyle=`rgb(${base},${base},${base})`;g.fillRect(0,0,N,N);
    for(let i=0;i<count;i++){const x=R()*N,y=R()*N,l=len*(.5+R()),b=(R()-.5)*l*.32,v=lo+R()*(hi-lo)|0;g.strokeStyle=`rgba(${v},${v},${v},${.35+R()*.5})`;g.lineWidth=wid*(.5+R());g.lineCap='round';
      for(const dx of[-N,0,N])for(const dy of[-N,0,N]){if(x+dx<-60||x+dx>N+60||y+dy<-l-20||y+dy>N+20)continue;g.beginPath();g.moveTo(x+dx,y+dy);g.quadraticCurveTo(x+dx+b*.2,y+dy+l*.55,x+dx+b,y+dy+l);g.stroke()}}
    return g.getImageData(0,0,N,N).data};
  let a=layer(5200,58,2.1,20,238,120);for(let i=0;i<N*N;i++)out[i*4]=a[i*4];
  a=layer(1500,74,7,0,255,128);for(let i=0;i<N*N;i++)out[i*4+1]=a[i*4];
  a=layer(120,260,90,70,190,128);for(let i=0;i<N*N;i++){out[i*4+2]=a[i*4];out[i*4+3]=255}
  return new ImageData(out,N,N)}

class Rug{
  constructor(show,opts){this.show=show;this.o=opts;this.g2=show.getContext('2d');this.gc=document.createElement('canvas');
    const gl=this.gl=this.gc.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!gl)throw new Error('no webgl2');
    this.pr=this.prog(VS,FS);gl.useProgram(this.pr);this.U={};const n=gl.getProgramParameter(this.pr,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const u=gl.getActiveUniform(this.pr,i).name;this.U[u]=gl.getUniformLocation(this.pr,u)}
    const q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);this.q=q;
    this.tiles=this.vao();this.aux=this.vao();
    const h=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,h);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,hairTexture());gl.generateMipmap(gl.TEXTURE_2D);this.aniso();
    const P=new Float32Array([H[0][0],H[1][0],H[2][0],0,H[0][1],H[1][1],H[2][1],0,UP[0],UP[1],UP[2],0,H[0][2],H[1][2],H[2][2],0]);
    gl.uniformMatrix4fv(this.U.P,false,P);gl.uniform1i(this.U.hide,0);gl.uniform1i(this.U.hair,1);
    gl.uniform4f(this.U.rug,RUG.u+RUG.w-RUG.b,RUG.v+RUG.l-RUG.b,0,0);gl.uniform2f(this.U.clipR,RUG.u+RUG.b,RUG.v+RUG.b);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
    this.s={t:1,cut:0,hide:0,alpha:1,shadow:1,bord:1};this.sun=[.75,-.66];this.hides={};this.q1=1;this.aux.data(new Float32Array(12*6))}
  aniso(){const gl=this.gl,e=gl.getExtension('EXT_texture_filter_anisotropic');gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4)}
  prog(v,f){const gl=this.gl,p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(p,x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x))}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p}
  vao(){const gl=this.gl,v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,this.q);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,b);for(let i=0;i<3;i++){gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,4,gl.FLOAT,false,48,i*16);gl.vertexAttribDivisor(i+1,1)}
    return{v,n:0,data(d){gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.DYNAMIC_DRAW);this.n=d.length/12}}}
  async load(name,url){if(this.hides[name])return this.hides[name];const im=new Image();im.src=url;await im.decode();if(this.hides[name])return this.hides[name];const gl=this.gl,t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);this.aniso();gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    const c=document.createElement('canvas'),k=.125;c.width=im.width*k|0;c.height=im.height*k|0;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,c.width,c.height);const d=g.getImageData(0,0,c.width,c.height).data;
    return this.hides[name]={t,w:im.width*HS,h:im.height*HS,at(x,y){const i=Math.round((x/this.w+.5)*(c.width-1)),j=Math.round((y/this.h+.5)*(c.height-1));if(i<0||j<0||i>=c.width||j>=c.height)return null;const o=(j*c.width+i)*4;return d[o+3]>250?(d[o]*.3+d[o+1]*.59+d[o+2]*.11):null}}}
  layout(hide,pattern){const h=this.h=this.hides[hide],R=rng(pattern.length*31+hide.length*7+3),T=PATTERNS[pattern]();
    const bank={},cells=(hw,hh,s)=>{const key=[hw,hh,s].map(v=>v.toFixed(3)).join();if(bank[key])return bank[key];const L=[];const test=(x,y,g)=>{let sum=0,n=0,sq=0;for(let a=-1;a<=1;a+=.5)for(let b=-1;b<=1;b+=.5){const v=h.at(x+a*hw,y+b*hh+s*a*hw);if(v===null)return;sum+=v;sq+=v*v;n++}const m=sum/n;L.push({x,y,m,sd:Math.sqrt(Math.max(0,sq/n-m*m)),g,use:0})};
      const x0=-Math.floor(h.w/2/(2*hw))*2*hw;for(let x=x0;x<h.w/2;x+=2*hw)for(let y=-h.h/2+hh;y<h.h/2;y+=2*hh)test(x+hw,y+((Math.round((x-x0)/(2*hw)))%2?0:0),1);
      for(let i=0;i<700&&L.length<260;i++)test((R()-.5)*h.w,(R()-.5)*h.h,0);return bank[key]=L};
    const all=[];
    for(const t of T){let L=cells(t.hw,t.hh,t.s||0);if(!L.length)L=cells(t.hw*.6,t.hh,t.s||0);if(!L.length){L=[{x:0,y:0,m:0,sd:0,use:0}]}
      const S=L.sorted||(L.sorted=[...L].sort((a,b)=>a.m-b.m)),n=S.length;let from=0,to=n;
      if(t.pick==='dark')to=Math.max(1,n*.34|0);else if(t.pick==='light')from=Math.min(n-1,n*.70|0);
      else if(t.pick==='centre'){const e=Math.min(1,Math.hypot((t.a/RUG.iw-.5)*2,(t.b/RUG.il-.5)*2)/1.15),c=(1-e)*n;from=Math.max(0,c-n*.24|0);to=Math.min(n,from+(n*.48|0)+1)}
      let best=null;const mx=t.pick==='mixed'&&R()<.62;for(let i=0;i<9;i++){const c=S[from+(R()*(to-from)|0)];if(!best||(mx?c.sd-c.use*18>best.sd-best.use*18:c.use<best.use)||(!mx&&c.use===best.use&&c.g>best.g))best=c}
      best.use++;all.push({t,c:best,first:best.use===1&&best.g})}
    const D=new Float32Array(all.length*12);
    all.forEach(({t,c,first},i)=>{const rot=t.r[R()*t.r.length|0];const sw=Math.abs(Math.abs(rot)-Math.PI/2)<.01;
      const du=(t.b/RUG.il*.72+t.a/RUG.iw*.16+R()*.12);
      D.set([c.x,c.y,sw?t.hh:t.hw,sw?t.hw:t.hh,RUG.u+RUG.b+t.a,RUG.v+RUG.b+t.b,t.s||0,rot,du,t.up||0,R(),(first?1:0)+(t.clip?2:0)],i*12)});
    this.tiles.data(D);
    const B=RUG.b,u=RUG.u,v=RUG.v,w=RUG.w,l=RUG.l,q=(hx,hy,x,y,z,k)=>[0,0,hx,hy,x,y,0,0,0,z,0,k];
    this.aux.data(new Float32Array([...q(w/2+.12,l/2+.12,u+w/2+.02,v+l/2+.05,0,0),...q(w/2,B/2,u+w/2,v+B/2,.004,1),...q(w/2,B/2,u+w/2,v+l-B/2,.004,1),...q(B/2,l/2,u+B/2,v+l/2,.004,1),...q(B/2,l/2,u+w-B/2,v+l/2,.004,1),0,0,h.w/2,h.h/2,0,0,0,0,0,0,0,0]))}
  size(w,h,dpr){this.w=w;this.hh=h;this.dpr=dpr;const W=Math.round(w*dpr*this.q1),Hh=Math.round(h*dpr*this.q1);if(this.gc.width!==W||this.gc.height!==Hh){this.gc.width=W;this.gc.height=Hh;this.show.width=W;this.show.height=Hh}}
  view(x,y,s,hx,hy,hsc){this.v=[x,y,s];this.hp=[hx,hy,.55,hsc]}
  draw(){const gl=this.gl,U=this.U,s=this.s,v=this.v;if(!this.h||!v)return;
    gl.viewport(0,0,this.gc.width,this.gc.height);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.h.t);gl.uniform2f(U.hsz,this.h.w,this.h.h);
    gl.uniform4f(U.view,v[0],v[1],v[2],this.w);gl.uniform1f(U.vh,this.hh);gl.uniform4f(U.hpos,this.hp[0],this.hp[1],this.hp[2],this.hp[3]*this.hp[2]*(s.scale||1));
    gl.uniform1f(U.t,s.t);gl.uniform1f(U.cut,s.cut);gl.uniform2f(U.sun,this.sun[0],this.sun[1]);gl.uniform1f(U.bord,s.bord);
    const one=(i,mode,a)=>{gl.uniform1i(U.mode,mode);gl.uniform1f(U.alpha,a);gl.bindVertexArray(this.aux.v);this.off(i);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,1)};
    gl.depthMask(false);if(s.shadow>0)one(0,2,s.shadow*s.alpha);
    if(s.t<1&&s.t>0){gl.uniform1i(U.mode,3);gl.uniform1f(U.alpha,s.alpha);gl.bindVertexArray(this.tiles.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,this.tiles.n)}
    gl.depthMask(true);
    if(s.t>0||s.cut>0){gl.uniform1i(U.mode,0);gl.uniform1f(U.alpha,s.t<1?1:s.alpha);gl.bindVertexArray(this.tiles.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,this.tiles.n)}
    if(s.bord>0)for(let i=1;i<5;i++)one(i,2,s.alpha);
    if(s.hide>0)one(5,1,s.hide);
    this.g2.clearRect(0,0,this.show.width,this.show.height);this.g2.drawImage(this.gc,0,0)}
  off(i){const gl=this.gl;gl.bindBuffer(gl.ARRAY_BUFFER,this.auxBuf||(this.auxBuf=gl.getVertexAttrib(1,gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING)));for(let k=0;k<3;k++)gl.vertexAttribPointer(k+1,4,gl.FLOAT,false,48,i*48+k*16)}
}
window.BDRug={Rug,RUG,PATTERNS:Object.keys(PATTERNS)};
})();
