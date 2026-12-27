// A steel block you can really mill. The block is a height map cut by the tool's path; the machine around it is a rendered photo-style plate.
(()=>{'use strict';
const box=document.querySelector('.shop'),img=box.querySelector('img'),cv=box.querySelector('canvas'),say=document.querySelector('.say'),$=s=>document.querySelector(s);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,A='assets/';
// camera and sprite numbers come from the render (sprites are measured on a 2000 px wide frame)
const K=/*CAM*/{"p":[9.5,-27.5,21.5],"x":[0.945916,0.324412,-0.0],"y":[-0.1971,0.574702,0.794273],"z":[0.257671,-0.751315,0.607562],"f":1.445831,"sx":-0.13,"sy":0.035,"a":0.5625},SP=/*SPR*/{"wide":{"b":[905,0,696,1190],"s":[1172,948,211,242]},"small":{"b":[905,0,696,1169],"s":[1214,953,176,216]},"drill":{"b":[905,0,696,1153],"s":[1223,680,164,473]},"probe":{"b":[905,0,696,1153]}};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const proj=(x,y,z)=>{const d=[x-K.p[0],y-K.p[1],z-K.p[2]],Z=-dot(d,K.z);return[.5+K.f*dot(d,K.x)/Z-K.sx,.5-(K.f*dot(d,K.y)/Z-K.sy)/K.a,Z]};
const ray=(u,v)=>{const X=(u-.5+K.sx)/K.f,Y=((.5-v)*K.a+K.sy)/K.f;return[0,1,2].map(i=>K.x[i]*X+K.y[i]*Y-K.z[i])};
const T0=proj(0,0,0);
// block: 10 x 6, heights from 0 down
const GW=960,GH=576,Q=96,DEEP=-1.3,F=new Float32Array(GW*GH*4);
const R={wide:.95,small:.45,drill:.34},FEED={wide:7.5,small:8.5,drill:9};
const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:false});
const fail=()=>{box.classList.add('plain')};
if(!gl||!gl.getExtension('EXT_color_buffer_float')&&!gl){fail();return}
const V=`#version 300 es
in vec2 a;out vec2 q;void main(){q=a;gl_Position=vec4(a*2.-1.,0,1);}`;
const COM=`#version 300 es
precision highp float;precision highp sampler2D;
uniform vec3 cp,cx,cy,cz;uniform vec4 cam;uniform vec4 view;uniform vec2 res;
vec3 tm(vec3 x){x=max(x,0.);x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}
`;
const BLOCK=COM+`
uniform sampler2D H,E;uniform int SS;
layout(location=0) out vec4 o;layout(location=1) out vec4 w;
const vec2 G=vec2(960.,576.);const float LOW=-1.32,JAW=-1.35;
float h(vec2 p){return textureLod(H,p/vec2(10.,6.)+.5,0.).r;}
float hs(vec3 a){a=fract(a*.1031);a+=dot(a,a.zyx+31.32);return fract((a.x+a.y)*a.z);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+7.)*.15+ns(p*8.7+1.)*.08;}
vec3 env(vec3 d,float l){d=normalize(d);vec2 u=vec2(atan(d.x,d.y)/6.2831853+.5,.5-asin(clamp(d.z,-1.,1.))/3.14159265);u.y=(clamp(u.y,.006,.994)+l)/3.;vec3 c=textureLod(E,u,0.).rgb;c*=c;return c/max(1.-c,.03);}
// how open the sky is from p along d, inside the pockets
float open(vec3 p,vec3 d,float len){float m=1.;for(int i=1;i<9;i++){float t=len*float(i*i)/64.;vec3 q=p+d*t;if(abs(q.x)>5.||abs(q.y)>3.||q.z>0.)break;m=min(m,1.-smoothstep(-.02,.12,h(q.xy)-q.z));}return m;}
vec4 shade(vec2 uv,out vec3 pos){
 pos=vec3(0,0,-3.2);vec3 d=normalize(cx*(uv.x-.5+cam.y)/cam.x+cy*((.5-uv.y)*cam.w+cam.z)/cam.x-cz);
 vec3 a=(vec3(-5,-3,-3.2)-cp)/d,b=(vec3(5,3,0)-cp)/d,lo=min(a,b),hi=max(a,b);float t=max(lo.x,max(lo.y,lo.z)),te=min(hi.x,min(hi.y,hi.z));if(t>te)return vec4(0);
 float tj=(-3.-cp.y)/d.y;vec3 j=cp+d*tj;if(tj<=t+.001&&j.z<JAW&&abs(j.x)<6.)return vec4(0);
 vec3 p=cp+d*t,n;bool side=false,raw=false;float H0=h(clamp(p.xy,vec2(-4.99,-2.99),vec2(4.99,2.99)));
 if(p.z<=H0-.0005&&p.z<-.001){side=true;raw=true;n=lo.x>lo.y&&lo.x>lo.z?vec3(1,0,0):vec3(0,-1,0);}
 else if(H0<-.002||p.z<-.001){
  float tz=min(te,t+(p.z-LOW)/-d.z),dt=(tz-t)/72.,s=t;bool hit=false;
  for(int i=0;i<72;i++){s+=dt;p=cp+d*s;if(p.z<=h(p.xy)){hit=true;break;}}
  if(!hit)return vec4(0);float l=s-dt,r=s;for(int i=0;i<6;i++){float m=(l+r)*.5;vec3 q=cp+d*m;if(q.z<=h(q.xy))r=m;else l=m;}p=cp+d*r;
 }
 vec2 e=1./vec2(96.);float hc=h(p.xy);vec4 m=textureLod(H,p.xy/vec2(10.,6.)+.5,0.);
 vec2 g=vec2(h(p.xy+vec2(e.x,0))-h(p.xy-vec2(e.x,0)),h(p.xy+vec2(0,e.y))-h(p.xy-vec2(0,e.y)))*48.;
 bool wall=false;if(!side){n=normalize(vec3(-g*1.6,1.));wall=length(g)>2.2;if(!wall&&length(g)<.12)n=vec3(0,0,1);raw=!wall&&hc>-.012;}
 pos=p;vec3 c;
 if(raw){ // mill scale and saw marks, as the bar comes in
  float f=fb(p*vec3(1.3,1.7,2.1)+2.),k=fb(p*7.),saw=side?sin(p.z*70.+f*5.)*.5:sin((p.x+p.y*.12)*46.+f*3.)*.5;
  vec3 nn=normalize(n+(vec3(ns(p*21.),ns(p*21.+5.),ns(p*21.+9.))-.5)*.16+(side?vec3(0,0,1):vec3(1,0,0))*saw*.05);vec3 r=reflect(d,nn);
  vec3 alb=mix(vec3(.046,.051,.060),vec3(.066,.070,.077),smoothstep(.3,.75,f));alb=mix(alb,vec3(.15,.066,.032),smoothstep(.60,.80,k*.6+f*.45)*.5);
  c=alb*env(nn,2.)*1.5+mix(env(r,1.),env(r,0.),.12)*(.045+.035*smoothstep(.35,.75,f)+.02*ns(p*13.)+(n.x>.5?.03:.14)*pow(1.-max(dot(-d,nn),0.),5.));
  if(side)c*=mix(.35,1.,smoothstep(JAW-.02,-.65,p.z))*(n.x>.5?.55:1.);
 }else{
  vec2 gr=m.ba;float gl2=dot(gr,gr);vec3 gn;float amp;
  if(wall){vec2 tg=normalize(vec2(-n.y,n.x));gn=vec3(tg,0);amp=(ns(vec3(dot(p.xy,tg)*42.,atan(n.y,n.x)*9.,1.))-.5)*.5;}else{amp=m.g*(1.-smoothstep(.05,.9,length(g)));gn=gl2>.01?vec3(gr/sqrt(gl2),0):vec3(1,0,0);}
  vec3 F0=vec3(.61,.615,.62),sum=vec3(0);float ws=0.;
  for(int i=-3;i<4;i++){float x=float(i)/3.,k=exp(-2.2*x*x);vec3 nn=normalize(n+gn*(x*.20+amp*.13));sum+=env(reflect(d,nn)*7.+p*vec3(1.,1.5,0.),0.)*k;ws+=k;}
  vec3 r0=reflect(d,n);if(!wall&&r0.z<.02)r0.z=.02;vec3 r=normalize(r0+gn*amp*.1);float op=open(p+n*.03,r,3.2),sky=0.;
  for(int i=0;i<6;i++){float q=float(i)*1.0472+.4;sky+=open(p+n*.03,normalize(vec3(cos(q),sin(q),.75)),1.6);}sky/=6.;
  float sh=open(p+n*.03,normalize(vec3(-12.,-3.,19.)),2.6);
  vec3 refl=mix(sum/ws,env(r*7.+p*vec3(1.,1.5,0.),1.),.35),wallc=env(vec3(0,0,1),2.)*F0*(.30+.42*sky);
  c=mix(wallc,refl,op)*F0*(.33+.27*sky)*(1.-.17*amp)+env(n,2.)*F0*.10*sky*(.35+.65*sh);
  float tone=fb(p*2.4+4.);c*=.93+.14*tone;if(wall)c*=.95+.6*smoothstep(-1.4,0.,p.z);
 }
 if(!side){float lo2=min(min(h(p.xy+vec2(1.7,0)*e),h(p.xy-vec2(1.7,0)*e)),min(h(p.xy+vec2(0,1.7)*e),h(p.xy-vec2(0,1.7)*e)));if(!wall)c+=vec3(.5,.51,.53)*smoothstep(.03,.12,hc-lo2)*.8;}
 vec2 q=5.*vec2(1,.6)-abs(p.xy);if(!side&&min(q.x,q.y)<.028)c+=raw?vec3(.06):vec3(.4);
 return vec4(tm(c),1);}
void main(){vec4 s=vec4(0);vec3 P=vec3(0);float n=0.;for(int i=0;i<SS;i++){vec2 k=SS==1?vec2(0):vec2(float(i&1)*.5-.25+(i>1?.12:-.12),float(i>>1)*.5-.25+((i&1)==1?-.12:.12));vec2 f=gl_FragCoord.xy+k;vec3 p;vec4 c=shade(view.xy+vec2(f.x,res.y-f.y)*view.zw,p);s+=c;P+=p*c.a;n+=c.a;}
 o=s/float(SS);P/=max(n,1.);w=vec4((P.x+5.)/10.,(P.y+3.)/6.,(P.z+3.2)/3.2,o.a);}`;
const COMP=COM+`
uniform sampler2D C,W;uniform vec4 tool;in vec2 q;out vec4 o;
void main(){vec4 c=texture(C,q);if(c.a<.003)discard;vec3 p=texture(W,q).xyz*vec3(10.,6.,3.2)-vec3(5.,3.,3.2);
 vec2 r=p.xy-tool.xy;float up=max(tool.z-p.z,0.),d=length(r),s=0.;
 s+=.62*(1.-smoothstep(tool.w*.7,tool.w*(1.7+up),d))/(1.+up*1.6);
 vec2 l=normalize(vec2(12.,3.));float al=dot(r,l),pe=abs(dot(r,vec2(-l.y,l.x)));float z=al*1.54-up;s+=.34*smoothstep(tool.w*1.2,tool.w*.5,pe-max(z-2.6,0.)*.9)*step(0.,al)*smoothstep(-.2,.3,z)*smoothstep(7.,2.,z);
 o=vec4(c.rgb*(1.-clamp(s,0.,.8)),c.a);}`;
const SPV=`#version 300 es
in vec2 a;in vec4 P;in vec4 U;in vec4 X;uniform vec2 res;out vec2 uv,sc;out vec4 x;
void main(){vec2 c=a-.5;float s=sin(X.x),k=cos(X.x);vec2 p=P.xy+mat2(k,s,-s,k)*(c*P.zw);uv=U.xy+a*U.zw;x=X;sc=vec2(p.x,res.y-p.y)/res;gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0,1);}`;
const SPF=`#version 300 es
precision highp float;uniform sampler2D T,W;uniform vec4 tool;uniform int mode;uniform float time;in vec2 uv,sc;in vec4 x;out vec4 o;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){
 if(mode==0){vec4 c=texture(T,uv);vec4 w=texture(W,sc);if(w.a>.4){vec3 p=w.xyz*vec3(10.,6.,3.2)-vec3(5.,3.,3.2);float near=dot(p.xy-tool.xy,vec2(.324,-.946));if(near>tool.w*.25&&p.z>tool.z+.03)c.a*=1.-smoothstep(tool.z+.03,tool.z+.09,p.z);}
  o=vec4(c.rgb*c.a,c.a)*x.y;}
 else if(mode==1){vec4 c=texture(T,uv);o=vec4(c.rgb*c.a*x.z,c.a)*x.y;}
 else if(mode==2){float a=textureLod(T,uv,2.6).a;o=vec4(0,0,0,a*.55*x.y);}
 else if(mode==3){float v=(uv.x*2.-1.)*mix(1.,1.9,uv.y),n=ns(vec2(uv.x*7.,uv.y*5.-time*26.)),e=smoothstep(1.,.35,abs(v)+n*.35);float a=e*(.5+.4*n)*smoothstep(0.,.06,uv.y)*smoothstep(1.,.8,uv.y)*x.y;vec3 c=mix(vec3(.80,.87,.88),vec3(1),smoothstep(.45,.9,n+.3*(1.-abs(v+.3))));o=vec4(c*a,a);}
 else{vec2 c=uv*2.-1.;float a=smoothstep(1.,.2,length(c))*x.y;o=vec4(vec3(.93,.97,.98)*a,a);}}`;
const mk=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)}
 ['a','P','U','X'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join('\n'));
 const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u}};
let PB,PC,PS;try{PB=mk(V,BLOCK);PC=mk(V,COMP);PS=mk(SPV,SPF)}catch(e){console.error(e);fail();return}
const qb=gl.createBuffer(),ib=gl.createBuffer(),IA=new Float32Array(1600*12);
gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,IA.byteLength,gl.DYNAMIC_DRAW);
const inst=on=>{for(let i=1;i<4;i++){if(on){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,(i-1)*16);gl.vertexAttribDivisor(i,1)}else gl.disableVertexAttribArray(i)}};
const tex=(w,h,f,flt)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,flt],[gl.TEXTURE_MAG_FILTER,flt==gl.LINEAR_MIPMAP_LINEAR?gl.LINEAR:flt],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);if(w)gl.texStorage2D(gl.TEXTURE_2D,1,f,w,h);return t};
const HT=tex(GW,GH,gl.RGBA16F,gl.LINEAR);
const up=(x0,y0,x1,y1)=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,HT);gl.pixelStorei(gl.UNPACK_ROW_LENGTH,GW);gl.pixelStorei(gl.UNPACK_SKIP_PIXELS,x0);gl.pixelStorei(gl.UNPACK_SKIP_ROWS,y0);gl.texSubImage2D(gl.TEXTURE_2D,0,x0,y0,x1-x0,y1-y0,gl.RGBA,gl.FLOAT,F);gl.pixelStorei(gl.UNPACK_ROW_LENGTH,0);gl.pixelStorei(gl.UNPACK_SKIP_PIXELS,0);gl.pixelStorei(gl.UNPACK_SKIP_ROWS,0)};
const TX={},load=(n,mip)=>new Promise((ok,no)=>{const i=new Image;i.onload=async()=>{try{await i.decode()}catch(e){}gl.activeTexture(gl.TEXTURE3);const t=tex(0,0,0,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);if(mip)gl.generateMipmap(gl.TEXTURE_2D);TX[n]=t;ok()};i.onerror=no;i.src=A+n+'.webp'});
// sizes
let W=0,H=0,dpr=1,vw={x:0,y:0,w:1,h:1},fb,CT,WT,SS=4,dirty=[],ready=false;
const size=()=>{const b=cv.getBoundingClientRect(),i=img.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2,1900/b.width);const w=Math.round(b.width*dpr),h=Math.round(b.height*dpr);vw={x:(b.left-i.left)/i.width,y:(b.top-i.top)/i.height,w:b.width/i.width,h:b.height/i.height,px:i.width*dpr};
 if(w!=W||h!=H){W=cv.width=w;H=cv.height=h;[CT,WT].forEach(t=>t&&gl.deleteTexture(t));if(fb)gl.deleteFramebuffer(fb);CT=tex(W,H,gl.RGBA8,gl.LINEAR);WT=tex(W,H,gl.RGBA8,gl.NEAREST);fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,CT,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,gl.TEXTURE_2D,WT,0);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}
 all();wake()};
const px=(x,y,z)=>{const p=proj(x,y,z);return[(p[0]-vw.x)/vw.w*W,(p[1]-vw.y)/vw.h*H,p[2]]};
const mark=(x0,y0,x1,y1,m)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const x of[x0-m,x1+m])for(const y of[y0-m,y1+m])for(const z of[0,-1.4]){const p=px(Math.max(-5,Math.min(5,x)),Math.max(-3,Math.min(3,y)),z);a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}dirty.push([Math.max(0,Math.floor(a)-3),Math.max(0,Math.floor(b)-3),Math.min(W,Math.ceil(c)+3),Math.min(H,Math.ceil(d)+3)])};
const all=()=>{dirty.length=0;let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const x of[-5,5])for(const y of[-3,3])for(const z of[0,-3.2]){const p=px(x,y,z);a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}a=Math.max(0,a-3|0);b=Math.max(0,b-3|0);c=Math.min(W,c+4|0);d=Math.min(H,d+4|0);const N=slow?14:5,s=Math.ceil((d-b)/N);for(let y=b;y<d;y+=s)dirty.push([a,y,c,Math.min(d,y+s),1])};
const cams=u=>{gl.uniform3fv(u.cp,K.p);gl.uniform3fv(u.cx,K.x);gl.uniform3fv(u.cy,K.y);gl.uniform3fv(u.cz,K.z);gl.uniform4f(u.cam,K.f,K.sx,K.sy,K.a);gl.uniform4f(u.view,vw.x,vw.y,vw.w/W,vw.h/H);gl.uniform2f(u.res,W,H)};
let slow=false;
const bake=()=>{if(!dirty.length)return;let r;if(dirty[0][4]&&!dirty.some(d=>!d[4]))r=[dirty.shift()];else{const l=dirty.filter(d=>!d[4]);r=[[Math.min(...l.map(d=>d[0])),Math.min(...l.map(d=>d[1])),Math.max(...l.map(d=>d[2])),Math.max(...l.map(d=>d[3]))]];dirty=dirty.filter(d=>d[4])}
 const cap=slow?42e3:4e5,q=r[0],aw=q[2]-q[0];if(!q[4]&&aw*(q[3]-q[1])>cap){const y=q[1]+Math.max(8,cap/aw|0);if(y<q[3]){dirty.push([q[0],y,q[2],q[3]]);q[3]=y}}
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,W,H);gl.enable(gl.SCISSOR_TEST);gl.disable(gl.BLEND);gl.useProgram(PB.p);cams(PB.u);gl.uniform1i(PB.u.H,0);gl.uniform1i(PB.u.E,1);gl.uniform1i(PB.u.SS,slow?1:SS);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,HT);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,TX.light);
 for(const[a,b,c,d]of r){gl.scissor(a,H-d,c-a,d-b);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}gl.disable(gl.SCISSOR_TEST)};
// cutting: remove everything the cutter passes over, and keep the swirl it leaves
let run=0,cuts=0;
const cut=(x0,y0,x1,y1,r,z)=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),ux=L>1e-5?dx/L:0,uy=L>1e-5?dy/L:0;
 const a=Math.max(0,Math.floor((Math.min(x0,x1)-r+5)*Q)),b=Math.max(0,Math.floor((Math.min(y0,y1)-r+3)*Q)),c=Math.min(GW,Math.ceil((Math.max(x0,x1)+r+5)*Q)),d=Math.min(GH,Math.ceil((Math.max(y0,y1)+r+3)*Q));if(a>=c||b>=d)return 0;let gone=0;
 for(let j=b;j<d;j++){const y=(j+.5)/Q-3-y0;for(let i=a;i<c;i++){const x=(i+.5)/Q-5-x0,s=x*ux+y*uy,k=Math.max(0,Math.min(L,s)),ex=x-ux*k,ey=y-uy*k,q=ex*ex+ey*ey;if(q>r*r)continue;const o=(j*GW+i)*4,h=F[o],e0=Math.min(1,(r-Math.sqrt(q))*Q/2.4),v=z*e0*e0*(3-2*e0);if(h<v-.0004)continue;if(h>v+.0004){gone+=h-v;F[o]=v}
   if(L>1e-5){const e=-x*uy+y*ux,w=Math.sqrt(Math.max(r*r-e*e,.09*r*r)),fd=Math.min(1,(r-Math.abs(e))/(.16*r)),gx=ux-e/w*-uy*1,gy=uy-e/w*ux,n=Math.hypot(gx,gy);F[o+1]=(Math.sin((run+s+w)*66)*.8+Math.sin((run+s+w)*23)*.35)*fd;F[o+2]=gx/n;F[o+3]=gy/n}else{const m=Math.sqrt(q)+1e-4;F[o+1]=Math.sin(m*70)*.9;F[o+2]=ex/m;F[o+3]=ey/m}}}
 run+=L;up(a,b,c,d);mark(a/Q-5,b/Q-3,c/Q-5,d/Q-3,.35);return gone/Q/Q};
const hAt=(x,y)=>{const i=(x+5)*Q|0,j=(y+3)*Q|0;return x<=-5||y<=-3||i<0||j<0||i>=GW||j>=GH?-9:F[(j*GW+i)*4]};
// chips
const BX=[[-6.3,6.3,4.25,6.6,-1.05],[-6,6,-4.3,-3,-1.35],[-5.4,5.4,-6.9,-4.25,-1.75],[-5,5,-3,3,0]];
const ground=(x,y)=>{const h=hAt(x,y);if(h>-9)return h;for(let i=0;i<3;i++){const b=BX[i];if(x>b[0]&&x<b[1]&&y>b[2]&&y<b[3])return b[4]}return x>-8.8&&y>-10.6&&y<10.4?-5.4:-9.5};
const hid=(x,y,z)=>{const d=[K.p[0]-x,K.p[1]-y,K.p[2]-z];for(let i=0;i<4;i++){const b=BX[i];let a=.012,c=1;const top=i==3?-.02:b[4]-.03;for(const[o,v,l,h]of[[x,d[0],b[0],b[1]],[y,d[1],b[2],b[3]],[z,d[2],-6,top]]){const p=(l-o)/v,q=(h-o)/v;a=Math.max(a,Math.min(p,q));c=Math.min(c,Math.max(p,q))}if(a<c)return i<3||z<-.4&&hAt(x,y)<-8}return false};
const chips=[],drops=[];let tidy=false;
const chip=(x,y,z,vx,vy,vz,s)=>{if(chips.length>(slow?260:900)){const i=chips.findIndex(c=>c.on);if(i<0)return;chips.splice(i,1)}chips.push({x,y,z,vx,vy,vz,s,r:Math.random()*6.3,w:(Math.random()-.5)*22,t:Math.random()*16|0,l:.8+Math.random()*.4,o:1,on:false})};
const fly=(c,dt)=>{c.vz-=30*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.r+=c.w*dt;const g=ground(c.x,c.y);if(c.z<g+.04){if(g-c.z>.5){c.vx*=-.4;c.vy*=-.4;c.x+=c.vx*dt*2;c.y+=c.vy*dt*2;if(g-c.z>.9)c.z=Math.min(c.z,g)}else{c.z=g+.04;if(Math.abs(c.vz)<2.4&&Math.hypot(c.vx,c.vy)<2.2){if(tidy&&g>-1.36&&c.x>-5.2&&c.x<5.2&&c.y>-3&&c.y<3){c.vx=(c.x>0?1:-1)*12;c.vy=-6;c.vz=9;return}c.on=true;c.hid=hid(c.x,c.y,c.z)}c.vz*=-.32;c.vx*=.55;c.vy*=.55;c.w*=.5}}if(c.z<-9)c.o=0};
// tool state
const T={k:'wide',x:3.4,y:-1.4,z:3,tx:3.4,ty:-1.4,down:false,spin:0,f:0,load:0,swap:0,next:null,cool:0,probe:0};
let step=-.42,prog=null,busy=false,touched=false,done=false,told='';
const talk=s=>{if(s!=told){told=s;say.textContent=s}};
const sprites=(rows,t,mode)=>{if(!rows.length)return;let n=0;for(const r of rows){if(n>=1600)break;IA.set(r,n*12);n++}gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,IA.subarray(0,n*12));inst(true);gl.uniform1i(PS.u.mode,mode);if(t){gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,t)}gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);inst(false)};
const draw=now=>{gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 const key=T.probe?'probe':T.k,rad=T.probe?.17:R[T.k];
 gl.useProgram(PC.p);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,CT);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,WT);gl.uniform1i(PC.u.C,1);gl.uniform1i(PC.u.W,2);gl.uniform4f(PC.u.tool,T.x,T.y,T.z,rad);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 gl.useProgram(PS.p);gl.uniform1i(PS.u.T,3);gl.uniform1i(PS.u.W,2);gl.uniform2f(PS.u.res,W,H);gl.uniform4f(PS.u.tool,T.x,T.y,T.z,rad);gl.uniform1f(PS.u.time,now/1000);
 const u=vw.px/K.f,qd=(c,dx,dy)=>{const p=px(c.x,c.y,c.z),s=c.s*vw.px*K.f/p[2];return[p[0]+dx*s,p[1]+dy*s,s,s,(c.t&3)/4,(c.t>>2)/4,.25,.25,c.r,c.o,c.l,0]};
 const rest=[],air=[];for(const c of chips)if(!c.hid&&!(c.on?0:hid(c.x,c.y,c.z)))(c.on?rest:air).push(c);
 sprites(rest.map(c=>qd(c,.1,.12)),TX.chips,2);const front=T.x*.324-T.y*.946,nr=c=>c.x*.324-c.y*.946>front;sprites(rest.map(c=>qd(c,0,0)),TX.chips,1);sprites(air.filter(c=>!nr(c)).map(c=>qd(c,0,0)),TX.chips,1);
 // tool, scaled for its distance
 const jx=T.load*(Math.random()-.5)*.012,tp=px(T.x+jx,T.y,T.z),k=T0[2]/tp[2]*vw.px/2000,o=[T0[0]*2000,T0[1]*1125+563],s=SP[key],bx=(b,uv)=>[tp[0]+(b[0]+b[2]/2-o[0])*k,tp[1]+(b[1]+b[3]/2-o[1])*k,b[2]*k,b[3]*k,...uv,0,1,1,0];
 const spin=T.spin>.25&&!T.probe;sprites([bx(s.b,[0,0,1,1])],TX[T.probe&&T.ok?'probeok':key],0);
 if(spin){T.f=(T.f+1)%6;sprites([bx(s.s,[T.f/6,0,1/6,1])],TX[key+'-spin'],0)}
 if(T.cool>.02&&!T.probe){const a=px(T.x+2.02,T.y-.86,T.z+3.62),b=px(T.x+rad*.45,T.y-rad*.8,T.z+.3),L=Math.hypot(b[0]-a[0],b[1]-a[1]);sprites([[(a[0]+b[0])/2,(a[1]+b[1])/2,.42*vw.px*K.f/a[2],L*1.04,0,0,1,1,Math.atan2(a[0]-b[0],b[1]-a[1])*1,T.cool,1,0]],null,3)}
 sprites(air.filter(nr).map(c=>qd(c,0,0)),TX.chips,1);
 sprites(drops.map(c=>{const p=px(c.x,c.y,c.z),q=c.s*vw.px*K.f/p[2],v=px(c.x+c.vx*.02,c.y+c.vy*.02,c.z+c.vz*.02),l=Math.hypot(v[0]-p[0],v[1]-p[1]);return[p[0],p[1],q+l,q,0,0,1,1,Math.atan2(v[1]-p[1],v[0]-p[0]),c.o,1,0]}),null,4)};
// use every drawing step once while loading, so the first cut does not stutter
const warm=()=>{chip(0,0,-9,0,0,0,.01);chips.push({...chips[0],on:true});drops.push({x:0,y:0,z:-9,vx:0,vy:0,vz:0,s:.01,o:0,t:0});T.spin=1;T.cool=.05;draw(0);T.spin=T.cool=0;chips.length=drops.length=0};
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
let raf=0,last=0,idle=0,cost=0,frames=0;
const wake=()=>{idle=0;if(!raf&&ready&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop)}};
const swap=k=>{if(T.probe||k!=T.k){T.next=k}};
const move=dt=>{
 if(T.next){T.z+=dt*34;T.down=false;if(T.z>9&&!TX[T.next]){T.z=9}else if(T.z>9){if(T.next=='probe')T.probe=1;else{T.probe=0;T.k=T.next}T.next=null;T.z=9}return}
 const r=R[T.k];let want=T.down?(T.z>.2&&!prog&&Math.hypot(T.tx-T.x,T.ty-T.y)>.12?.5:step):.75;if(T.park)want=2.6;if(T.probe)want=T.pz;
 const cutting=T.down&&!T.probe,zs=cutting?(T.k=='drill'?3.2:5.5):T.probe?7:16,lz=T.z;
 const above=Math.max(hAt(lim(T.x,-4.99,4.99),lim(T.y,-2.99,2.99)),-9);
 T.z+=lim(want-T.z,-(T.z>.12?22:zs)*dt,16*dt);
 const ox=T.x,oy=T.y,dx=T.tx-T.x,dy=T.ty-T.y,D=Math.hypot(dx,dy),settled=!cutting||T.z<=step+.02||T.z>.02;let sp=T.probe?9:cutting?FEED[T.k]*(prog?1.75:1)*(1-.28*T.load):T.z>.3?30:0;
 if(cutting&&T.k=='drill'&&T.z<.3)sp=0;if(cutting&&T.z<.02&&T.z>step+.03)sp*=.25;
 const m=Math.min(D,sp*dt,D*(1-Math.exp(-dt*26))+(prog?sp*dt*.6:0));if(D>1e-4){T.x+=dx/D*m;T.y+=dy/D*m}
 let gone=0;if(cutting&&T.z<0)gone=cut(ox,oy,T.x,T.y,r,Math.max(T.z,DEEP));
 T.load+=((gone>0?Math.min(1,gone/dt/6+.25):0)-T.load)*Math.min(1,dt*14);T.spin+=((T.down||prog?1:0)-T.spin)*Math.min(1,dt*6);T.cool+=((T.down&&T.z<.5?1:0)-T.cool)*Math.min(1,dt*9);
 if(gone>0){tidy=false;cuts+=gone;done=false;if(!still){const n=Math.min(slow?3:9,gone/dt*1.1+Math.random()*1.5)|0;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=3+Math.random()*9;chip(T.x+Math.cos(a)*r,T.y+Math.sin(a)*r,Math.max(T.z,-.5)+.25,-Math.sin(a)*v*.7+Math.cos(a)*v*.8,Math.cos(a)*v*.7+Math.sin(a)*v*.8,4+Math.random()*8,.3+Math.random()*.32)}}}
 if(T.cool>.4&&!still)for(let i=0;i<(slow?1:5);i++){const a=Math.random()*6.283,v=2+Math.random()*7;drops.push({x:T.x+Math.cos(a)*r,y:T.y+Math.sin(a)*r,z:Math.max(T.z,-.3)+.2,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:2+Math.random()*5,s:.035+Math.random()*.05,o:.75,t:.35+Math.random()*.25})}
 if(T.down&&T.z<.2){const q=(r+.12)**2;for(const c of chips)if(c.on){const x=c.x-T.x,y=c.y-T.y;if(x*x+y*y<q&&c.z>-1.4){c.on=false;c.hid=false;const d=Math.hypot(x,y)+.01;c.vx=x/d*5-y/d*4;c.vy=y/d*5+x/d*4;c.vz=5+Math.random()*4;c.w=9}}}
 for(const c of chips)if(c.on&&c.x>-5&&c.x<5&&c.y>-3&&c.y<3&&c.z>hAt(c.x,c.y)+.09)c.on=false};
// the finished part, cut by itself
const ring=(x,y,r)=>Array.from({length:41},(_,i)=>[x+Math.cos(i/40*6.2832)*r,y+Math.sin(i/40*6.2832)*r]);
const JOB=[['wide',-.09,[[6.1,-2.3],[-6,-2.3],[-6,-.65],[6,-.65],[6,1],[-6,1],[-6,2.55],[6.2,2.55]]],['wide',-.62,[[1.15,-1],[3.1,-1],[3.1,1],[1.15,1],[1.15,-.2],[2.6,0]]],['wide',-1.05,[[-2.35,0]]],['small',-.4,ring(-2.35,0,1.72)],['small',-.86,[[1.25,.75],[3,.75]]],['small',-.62,[[3.4,-.0],[5.7,-.0]]],...[[-4.35,-2.35],[-.35,-2.35],[-.35,2.35],[-4.35,2.35],[4.35,-2.35],[4.35,2.35],[2.0,-2.4],[2.0,2.4]].map(p=>['drill',-1.1,[p]])];
const wait=f=>new Promise(r=>{const t=()=>{if(!prog||f())r();else{wake();setTimeout(t,16)}};t()}),near=(e=.05)=>Math.hypot(T.tx-T.x,T.ty-T.y)<e,sleep=s=>new Promise(r=>setTimeout(r,s*1000));
const go=async list=>{const me=prog={};const ok=()=>prog===me;for(const[k,z,pts]of list){if(!ok())return false;T.park=false;T.down=false;swap(k);await wait(()=>!T.next);if(!ok())return false;[T.tx,T.ty]=pts[0];await wait(()=>near()&&T.z<1.2);if(!ok())return false;step=z;T.down=true;await wait(()=>T.z<=z+.03);for(const p of pts.slice(1)){if(!ok())return false;[T.tx,T.ty]=p;await wait(()=>near(.09))}if(!ok())return false;T.down=false;await wait(()=>T.z>.25)}if(ok())prog=null;return true};
const btn={auto:$('.auto'),check:$('.check'),fresh:$('.fresh')},pick=k=>{document.querySelectorAll('.kit input').forEach(i=>i.checked=i.value==k)};
const blow=()=>{tidy=true;for(const c of chips)if(c.x>-5.3&&c.x<5.3&&c.y>-3.3&&c.y<4.4&&c.z>-2){c.on=false;c.hid=false;c.vx=(c.x>0?1:-1)*(9+Math.random()*9);c.vy=-3-Math.random()*8;c.vz=6+Math.random()*7}};
const full=()=>{F.fill(0);for(const[k,z,p]of JOB){if(p.length==1)cut(p[0][0],p[0][1],p[0][0],p[0][1],R[k],z);for(let i=1;i<p.length;i++)cut(...p[i-1],...p[i],R[k],z)}dirty.length=0;all()};
const clear=()=>{prog=null;T.down=false;F.fill(0);up(0,0,GW,GH);all();chips.length=0;done=false;cuts=0;T.ok=0};
const stop=()=>{if(prog){prog=null;T.down=false}touched=true;T.ok=0;if(T.probe||T.next=='probe')swap(T.k)};
const probe=async()=>{stop();const me=prog={},ok=()=>prog===me;talk('Checking the part with the probe.');blow();swap('probe');T.pz=2;await wait(()=>!T.next);
 const pts=[[-4.2,-1.2],[-2.35,0],[-.35,-.2],[2.2,0],[4.2,1.3]];for(const p of pts){if(!ok())return;T.pz=.9;[T.tx,T.ty]=p;await wait(()=>near()&&Math.abs(T.z-T.pz)<.06);if(!ok())return;const h=hAt(...p);T.pz=h;await wait(()=>Math.abs(T.z-h)<.012);if(!ok())return;T.ok=1;await sleep(.28);T.ok=0;T.pz=.9;await wait(()=>T.z>.7)}
 if(!ok())return;T.pz=2.4;prog=null;T.ok=1;done=true;talk('Checked. Put in a new block, or keep cutting this one.');wake()};
btn.auto.onclick=async()=>{clear();touched=true;wake();if(still){full();talk('Here is a finished part.');wake();return}talk('Cutting a part. Take the cutter back any time by dragging.');if(await go(JOB)){await sleep(.35);if(!prog){T.k='wide';pick('wide');probe()}}};
btn.check.onclick=()=>{wake();if(still){talk('Checked.');T.ok=1;return}probe()};
btn.fresh.onclick=()=>{stop();clear();swap(pickd());T.tx=2.6;T.ty=-1.2;T.park=false;talk('Fresh block. Drag across the steel to cut it.');wake()};
const pickd=()=>(document.querySelector('.kit input:checked')||{}).value||'wide';
document.querySelectorAll('.kit input').forEach(i=>i.onchange=()=>{stop();swap(i.value);T.down=false;talk(i.value=='drill'?'Press and hold on the steel to drill a hole.':'Drag across the steel. Go over it again to cut deeper.');wake()});
// pointer
const at=e=>{const b=cv.getBoundingClientRect(),d=ray(vw.x+(e.clientX-b.left)/b.width*vw.w,vw.y+(e.clientY-b.top)/b.height*vw.h),t=-K.p[2]/d[2];return[K.p[0]+d[0]*t,K.p[1]+d[1]*t]};
const on=p=>Math.abs(p[0])<5.7&&Math.abs(p[1])<3.7;let held=null;
const aim=p=>{T.tx=lim(p[0],-5.9,5.9);T.ty=lim(p[1],-3.6,3.6)};
const deeper=()=>{const h=hAt(lim(T.tx,-4.9,4.9),lim(T.ty,-2.9,2.9));step=T.k=='drill'||pickd()=='drill'?DEEP:Math.max(DEEP,h-.4)};
const zone=$('.steel');let hold=0,from=[0,0];const dig=()=>{if(held===null)return;deeper();T.down=true;wake()};
zone.addEventListener('pointerdown',e=>{if(e.button)return;const p=at(e);if(!on(p))return;stop();zone.classList.remove('keys');held=e.pointerId;try{zone.setPointerCapture(held)}catch(x){}aim(p);T.park=false;if(e.pointerType=='mouse'){e.preventDefault();dig()}else{from=[e.clientX,e.clientY];clearTimeout(hold);hold=setTimeout(dig,260)}zone.focus({preventScroll:true});wake()});
zone.addEventListener('pointermove',e=>{const p=at(e);if(held===e.pointerId&&!T.down&&e.pointerType!='mouse'){const a=Math.abs(e.clientX-from[0]);if(a>7&&a>Math.abs(e.clientY-from[1])){clearTimeout(hold);dig()}else return}if(held===e.pointerId||e.pointerType=='mouse'&&on(p)&&!prog&&held===null&&!T.probe){aim(p);T.park=false;wake()}zone.style.cursor=on(p)?'grab':''});
const off=e=>{if(held!==e.pointerId)return;clearTimeout(hold);held=null;T.down=false;if(cuts>0)talk(T.k=='drill'?'Hole drilled. Drill another, or change cutters.':'Go over it again to cut deeper, or change cutters.');wake()};
zone.addEventListener('pointerup',off);zone.addEventListener('pointercancel',off);zone.addEventListener('lostpointercapture',off);
zone.addEventListener('keydown',e=>{zone.classList.add('keys');const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(m){e.preventDefault();stop();aim([T.tx+m[0]*.3,T.ty+m[1]*.3]);T.park=false;wake()}else if(e.key==' '){e.preventDefault();if(e.repeat)return;if(T.down)T.down=false;else{stop();deeper();T.down=true}talk(T.down?'Cutter down. Move it with the arrow keys.':'Cutter up. Press space to lower it.');wake()}});
zone.addEventListener('focus',()=>{if(held===null)zone.classList.add('keys')});zone.addEventListener('blur',()=>{zone.classList.remove('keys');if(held===null&&!prog)T.down=false});
const loop=now=>{raf=0;const real=now-last;let dt=Math.min(.05,Math.max(.001,real/1000));last=now;frames++;if(frames>4){cost+=(Math.min(real,400)-cost)*.08;if(!slow&&cost>45){slow=true}}
 if(!T.next&&!T.probe)pick(T.k);const n=dt>.02?2:1;for(let i=0;i<n;i++)move(dt/n);
 for(const c of chips)if(!c.on)fly(c,dt);for(let i=chips.length;i--;)if(chips[i].o<=0)chips.splice(i,1);
 for(let i=drops.length;i--;){const c=drops[i];c.vz-=26*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.t-=dt;c.o=Math.min(.75,c.t*3);if(c.t<=0)drops.splice(i,1)}
 bake();draw(now);
 const mov=dirty.length||prog||T.next||T.down||drops.length||T.spin>.02||T.cool>.02||!near(.004)||chips.some(c=>!c.on)||Math.abs(T.z-(T.probe?T.pz:T.park?2.6:.75))>.01;
 if(mov)idle=0;else idle++;if(idle<4&&!document.hidden)raf=requestAnimationFrame(loop)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
// the first picture already has the block and cutter in it; the empty one goes behind the live block
const bare=new Image;bare.src=A+'mill-open.webp';
(async()=>{try{await Promise.all([img.decode().catch(()=>{}),bare.decode(),...['light','wide','wide-spin'].map(n=>load(n)),load('chips',1)])}catch(e){fail();return}
 Promise.all(['small-spin','drill-spin','probeok'].map(n=>load(n))).then(()=>['small','drill','probe'].forEach(n=>load(n)));
 {const g=gl.getExtension('WEBGL_debug_renderer_info');slow=/swiftshader|llvmpipe|software|basic render/i.test(g?gl.getParameter(g.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER))}up(0,0,GW,GH);ready=true;T.park=true;T.z=2.6;size();warm();draw(0);new ResizeObserver(size).observe(box);box.classList.add('live');img.src=bare.src;
 if(still){full();T.x=T.tx=4.4;T.y=T.ty=2.4;T.z=2.6;talk('Drag across the steel to cut it.');wake();return}
 await sleep(1.5);if(touched||scrollY>innerHeight*.6)return;T.park=false;if(await go([['wide',-.42,[[5.9,-1.3],[3.4,-1.5],[1.6,-.7],[.2,.6],[-1.2,1.2]]]])){if(!touched){T.tx=.4;T.ty=-1.6}}wake()})();
window.M={F,T,chips,get cuts(){return cuts},get prog(){return prog},get done(){return done},get idle(){return!raf},get slow(){return slow},get ready(){return ready&&!dirty.length},proj,JOB};
})();
