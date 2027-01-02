(()=>{"use strict";
const $=q=>document.getElementById(q),room=$("top"),cv=$("wax"),img=$("wall"),btn=$("peel"),dim=$("dim");
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const burger=document.querySelector(".burger"),menu=$("menu");
burger.onclick=()=>{const o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o)};
menu.onclick=e=>{if(e.target.closest("a")){menu.classList.remove("open");burger.setAttribute("aria-expanded",false)}};
addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.classList.contains("open")){menu.classList.remove("open");burger.setAttribute("aria-expanded",false);burger.focus()}});
if(still)return;
const gl=cv.getContext("webgl2",{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)return;
const COMMON=`#version 300 es
precision highp float;precision highp int;
uniform vec2 uRes,uC,uH;uniform float uK,uL,uR,uA,uTen,uGrow;uniform vec4 uFly;uniform float uT;
const vec2 D=normalize(vec2(-1.,.13));
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float sdf(vec2 p){vec2 q=p/uK;
 q.y+=26.*(ns(vec2(q.x*.0052+3.,1.7))-.5)*2.;q.x+=30.*(ns(vec2(q.y*.007+9.,4.2))-.5)*2.;
 q+=7.*(vec2(ns(q*.021),ns(q*.021+7.))-.5);
 vec2 h=uH/uK*uGrow;float r=min(150.,min(h.x,h.y)*.9);vec2 d=abs(q)-h+r;return (length(max(d,0.))+min(max(d.x,d.y),0.)-r)*uK;}
`;
const MAP=`uniform sampler2D uM0,uM1;vec2 muv(vec2 p){return p/(uH+46.*uK)*.5+.5;}float sd(vec2 p){return texture(uM0,muv(p)).r;}
`;
const BV=`#version 300 es
in vec3 aP;out vec2 vQ;void main(){vQ=aP.xy;gl_Position=vec4(aP.xy,0.,1.);}`;
const BF=COMMON+`
in vec2 vQ;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform sampler2D uRel;uniform vec4 uBox;
float in01(vec2 u){vec2 a=smoothstep(vec2(-.02),vec2(.03),u)*smoothstep(vec2(1.02),vec2(.97),u);return a.x*a.y;}
float rel(vec2 p){vec2 u=(p+uC-uBox.xy)/uBox.zw;return texture(uRel,u).r*in01(u);}
float relB(vec2 p){vec2 u=(p+uC-uBox.xy)/uBox.zw;return textureLod(uRel,u,1.).g*in01(u);}
float H(vec2 p){float x=clamp(-sdf(p)/(30.*uK),0.,1.);float h=17.*sqrt(max(0.,1.-(1.-x)*(1.-x)));
 h+=3.5*exp(-(x-.75)*(x-.75)/.1225);vec2 q=p/uK;float m=smoothstep(0.,1.,x);
 vec2 o=vec2(ns(q*.0060+11.),ns(q*.0060+27.))*70.;vec2 g=q+o;h+=m*(6.5*ns(g*.0068+2.)+2.2*ns(mat2(.8,.6,-.6,.8)*g*.0135+5.)+.32*ns(mat2(.6,-.8,.8,.6)*g*.034+9.));
 return (h+m*4.2*relB(p))*uK;}
void main(){vec2 p=vQ*(uH+46.*uK),E=vec2(-D.y,D.x);float e=max(1.,2.6*uK),d=sdf(p);
 o0=vec4(d,H(p),(H(p+D*e)-H(p-D*e))/(2.*e),(H(p+E*e)-H(p-E*e))/(2.*e));
 o1=vec4((rel(p+D*e)-rel(p-D*e))/(2.*e),(rel(p+E*e)-rel(p-E*e))/(2.*e),(sdf(p+D*e)-d)/e,(sdf(p+E*e)-d)/e);}`;
const VS=COMMON+MAP+`
in vec3 aP;out vec2 vS;out vec3 vP,vN,vT;out float vZ;uniform int uMode;
float thick(vec2 p){float x=clamp(-sd(p)/(30.*uK),0.,1.);return 17.*uK*sqrt(1.-(1.-x)*(1.-x));}
void main(){vec2 p=aP.xy*(uH+46.*uK);float side=aP.z;vec2 E=vec2(-D.y,D.x);
 float s=dot(p,D),q=dot(p,E),qn=q/uH.y;
 float L=uL+uTen*(26.*qn*qn-10.+9.*(ns(vec2(q/uK*.011,uL/uK*.006))-.5))*uK;
 float a=s-L,th=0.,S=s,z=0.;
 float R=uR*(1.+.12*qn);
 if(a>0.){a*=1.+.07*uTen;float arc=R*uA;if(a<arc){th=a/R;S=L+R*sin(th);z=R*(1.-cos(th));}
  else{th=uA;float m=a-arc;S=L+R*sin(th)+cos(th)*m;z=R*(1.-cos(th))+sin(th)*m;
   float w=m/(uH.x*1.2);z+=uK*10.*sin(w*9.+uT*1.3+qn)*w;}}
 vec3 t=vec3(D*cos(th),sin(th)),n=vec3(-D*sin(th),cos(th));
 vec3 P=vec3(D*S+E*q,z);if(uMode<2&&side>0.)P+=n*thick(p);
 // once free, the strip turns and drops away
 float c=cos(uFly.w),sn=sin(uFly.w);P.xy=mat2(c,sn,-sn,c)*P.xy;t.xy=mat2(c,sn,-sn,c)*t.xy;n.xy=mat2(c,sn,-sn,c)*n.xy;P+=uFly.xyz;
 vS=p;vP=P;vN=n;vT=t;vZ=P.z;
 vec2 o=P.xy;float pz=P.z;if(uMode==2){o+=vec2(.16,.30)*P.z;pz=0.;}
 float w=1.-pz/1700.;vec2 scr=uC+o/w;vec2 ndc=scr/uRes*2.-1.;
 gl_Position=vec4(ndc.x,-ndc.y,uMode==2?0.:clamp(-P.z/1500.,-.99,.99),1.);}`;
const FS=COMMON+MAP+`
in vec2 vS;in vec3 vP,vN,vT;in float vZ;out vec4 o;uniform int uMode;uniform sampler2D uRel,uWall;uniform vec4 uBox,uImg;uniform vec2 uLight;
float rel(vec2 p){vec2 u=(p+uC-uBox.xy)/uBox.zw;return texture(uRel,u).r*step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
float in01(vec2 u){vec2 a=smoothstep(vec2(-.02),vec2(.03),u)*smoothstep(vec2(1.02),vec2(.97),u);return a.x*a.y;}
float relB(vec2 p){vec2 u=(p+uC-uBox.xy)/uBox.zw;return textureLod(uRel,u,1.).g*in01(u);}
// how much the lifted strip hides the key light from a point on the wax still on the wall
float over(vec2 p){vec2 E=vec2(-D.y,D.x);p-=vec2(.10,.20)*40.*uK;float s=dot(p,D),q=dot(p,E),e=uL+uR*sin(uA);if(cos(uA)>-.05)return 0.;
 float m=(s-e)/cos(uA);float z=uR*(1.-cos(uA))+sin(uA)*max(m,0.);float a=uR*uA+m;float d2=sd(D*(uL+a)+E*q);float soft=(14.*uK+z*.32);
 return smoothstep(soft*.6,-soft,d2)*smoothstep(-uR*.9,uR*.2,uL-s+uR*.6)*exp(-z/(520.*uK));}
vec3 env(vec3 r){vec3 c=mix(vec3(.30,.05,.12),vec3(.62,.30,.40),smoothstep(-.6,.9,-r.y));
 vec2 a=r.xy/(.35+max(r.z,0.))-uLight;
 float w=smoothstep(.42,.05,abs(a.x+.34+a.y*.25))*smoothstep(.95,.25,abs(a.y+.50));
 w+=.55*smoothstep(.5,.0,abs(a.x-.52+a.y*.25))*smoothstep(1.,.2,abs(a.y+.35));
 float b=smoothstep(.10,.03,abs(a.x-.95))*smoothstep(1.1,.5,abs(a.y));
 return c+vec3(2.5,2.3,2.4)*w*w+vec3(1.3,1.,1.15)*b;}
void main(){vec4 m0=texture(uM0,muv(vS)),m1=texture(uM1,muv(vS));float d=m0.r,aa=fwidth(d)+.01;
 if(uMode==2){float l=vZ/uK;float a=smoothstep(0.,-26.*uK-vZ*.12,d)*smoothstep(2.,30.,l)*mix(.62,.16,clamp(l/420.,0.,1.));
  vec2 g=gl_FragCoord.xy;o=vec4(vec3(.16,.01,.06)*a,a);return;}
 float cov=smoothstep(aa*.5,-aa*.5,d);if(cov<.02)discard;vec3 VV=normalize(vec3(-vP.xy,1700.-vP.z));float side=dot(vN,VV);if((uMode==0&&side<-.3)||(uMode==1&&side>.3))discard;
 vec2 E2=vec2(-D.y,D.x);vec3 T=normalize(vT),N=normalize(vN),B=vec3(E2,0.);
 bool top=uMode==0;float e=max(1.,2.6*uK);vec3 nn;float h=m0.g;
 if(top){float fl=smoothstep(.02,.45,side),a=m0.b*fl,b=m0.a*fl;nn=normalize(N-T*a-B*b);}
 else{float fl=smoothstep(.02,.45,-side),a=m1.r*9.*uK*fl,b=m1.g*9.*uK*fl;
  vec2 q=vS/uK;float g=.035*(ns(q*.4)-.5)+.07*(ns(q*.02)-.5);
  float k=smoothstep(-20.*uK,0.,d);k=k*k*1.5;vec2 gd=m1.ba;nn=normalize(-N-T*(a+g-gd.x*k)-B*(b-g-gd.y*k));}
 vec3 V=normalize(vec3(-vP.xy,1700.-vP.z));if(dot(nn,V)<0.)nn=normalize(nn-1.02*dot(nn,V)*V);
 float nv=clamp(dot(nn,V),0.,1.),Hk=h/uK;
 vec3 Ld=normalize(vec3(-.45+uLight.x,-.75+uLight.y,.62));float dif=clamp(dot(nn,Ld)*.62+.38,0.,1.);
 vec3 thin=vec3(1.,.36,.66),deep=vec3(.86,.10,.42);vec3 col=mix(thin,deep,smoothstep(2.,20.,Hk))*(.30+.78*dif);
 // neon behind the sheet, carried through the wax
 float lift=max(vZ,0.)/uK;vec2 behind=(vP.xy+uC-uBox.xy)/uBox.zw;
 float box=smoothstep(-.12,.16,behind.x)*smoothstep(1.12,.84,behind.x)*smoothstep(-.14,.2,behind.y)*smoothstep(1.1,.8,behind.y);
 float tube=mix(textureLod(uRel,behind,1.).g,textureLod(uRel,behind,2.).b,clamp(lift/60.,0.,1.))*in01(behind),halo=textureLod(uRel,behind,2.).b*in01(behind);
 float near=exp(-lift/150.);float tr=exp(-Hk*.055);
 col+=vec3(1.,.20,.74)*(tube*.62*exp(-lift/55.)+halo*.75*near)*tr;
 if(!top){col*=mix(.42,1.,smoothstep(0.,1.,clamp(nn.z*.75+.35,0.,1.)));col+=vec3(1.,.14,.72)*(.25+.9*near)*pow(1.-clamp(nn.z,0.,1.),1.5);}
 float oc=top&&lift<34.?over(vS):0.;col*=1.-.8*oc;
 vec3 R=reflect(-V,nn);float F=.045+.75*pow(1.-nv,5.);vec3 ev=env(R)*(1.-.75*oc);float k=smoothstep(0.,.5,top?side:-side);ev*=k;oc=max(oc,1.-k);
 if(!top){float hx=nn.x+.46-uLight.x*.5;float band=smoothstep(.05,.4,-side)*exp(-hx*hx/.020)+.35*exp(-(nn.x+.80)*(nn.x+.80)/.006);col+=vec3(1.,.62,.82)*band*.34;}
 col+=ev*(top?F*1.9+.15:min(F,.13)*1.6+.07);
 float sp=pow(max(dot(nn,normalize(Ld+V)),0.),top?190.:46.);col+=vec3(1.,.93,.96)*sp*(top?1.1:.45)*(1.-oc);
 col=col/(1.+.16*col);o=vec4(min(col,1.)*cov,cov);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
if(!gl.getExtension("EXT_color_buffer_float"))return;
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,"aP");gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p};
let pr,pb,cur;try{pr=prog(VS,FS);pb=prog(BV,BF)}catch(e){console.error(e.message);return}
const LU=new Map([[pr,{}],[pb,{}]]),use=p=>gl.useProgram(cur=p),u=n=>{const m=LU.get(cur);return n in m?m[n]:m[n]=gl.getUniformLocation(cur,n)};use(pr);
const NX=170,NY=90,mk=s=>{const a=[];for(let y=0;y<=NY;y++)for(let x=0;x<=NX;x++)a.push(x/NX*2-1,y/NY*2-1,s);return a};
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([...mk(1),...mk(0)]),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
const ix=[];for(const b of[0,(NX+1)*(NY+1)])for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){const i=b+y*(NX+1)+x;ix.push(i,i+1,i+NX+1,i+1,i+NX+2,i+NX+1)}
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);const CNT=NX*NY*6;
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
// ---- layout: where the sign sits on screen
let shapeAt=-1,W,Hh,dpr,K,C,HX,HY,box,sMax,sMin,ready=false;
const DX=-1/Math.hypot(1,.13),DY=.13/Math.hypot(1,.13);
function lay(){const r=cv.getBoundingClientRect();W=r.width;Hh=r.height;dpr=Math.min(devicePixelRatio||1,W<800?2:1.5)*scale;cv.width=W*dpr;cv.height=Hh*dpr;gl.viewport(0,0,cv.width,cv.height);
 const tall=matchMedia("(max-width:760px)").matches,bw=tall?1640:2600,bh=tall?2490:1400,bx=tall?190:1200,by=tall?1380:330;
 const k=Math.max(W/bw,Hh/bh),ox=(W-bw*k)*(tall?.5:1),oy=(Hh-bh*k)*(tall?1:.5);K=k;box=[ox+bx*k,oy+by*k,1260*k,840*k];
 C=[box[0]+616*k,box[1]+412*k];HX=(tall?628:668)*k;HY=(tall?424:442)*k;sMax=HX*-DX+HY*.1;sMin=-sMax-20*k;shapeAt=-1;room.style.setProperty('--sx',C[0]+'px');room.style.setProperty('--sy',C[1]+'px');room.style.setProperty('--sr',HX+'px')}
const fb=gl.createFramebuffer(),mt=[gl.createTexture(),gl.createTexture()];let mw=0,mh=0,scale=1;
function shape(grow){const w=Math.round(Math.min(1400,(HX+46*K)*2*dpr)),h=Math.round(Math.min(1000,(HY+46*K)*2*dpr));
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);mt.forEach((t,i)=>{gl.activeTexture(gl.TEXTURE1+i);gl.bindTexture(gl.TEXTURE_2D,t);if(w!==mw||h!==mh){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)}gl.bindTexture(gl.TEXTURE_2D,null);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0)});
 mw=w;mh=h;gl.activeTexture(gl.TEXTURE0);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);gl.viewport(0,0,w,h);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);use(pb);
 gl.uniform2f(u("uC"),...C);gl.uniform2f(u("uH"),HX,HY);gl.uniform1f(u("uK"),K);gl.uniform1f(u("uGrow"),grow);gl.uniform4f(u("uBox"),...box);gl.uniform1i(u("uRel"),0);
 gl.drawElements(gl.TRIANGLES,CNT,gl.UNSIGNED_SHORT,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);mt.forEach((t,i)=>{gl.activeTexture(gl.TEXTURE1+i);gl.bindTexture(gl.TEXTURE_2D,t)});gl.activeTexture(gl.TEXTURE0);
 gl.enable(gl.BLEND);gl.viewport(0,0,cv.width,cv.height);use(pr);gl.uniform1i(u("uM0"),1);gl.uniform1i(u("uM1"),2)}
// ---- state
const P={p:0,v:0,ten:0,grow:1,fly:0,mode:"rest",t:0,light:0};const REST=.125;P.p=0;let drag=null,raf=0,last=0,idleT=0,seen=true,slow=0;
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function draw(){if(shapeAt!==P.grow){shape(P.grow);shapeAt=P.grow}const L=sMax-(sMax-sMin)*P.p,lift=(sMax-L)/K,big=Math.min(1,lift/500);
 const R=(70+46*big-16*P.ten)*K*(W<761?1.15:1),A=Math.min(2.72,.75+lift/170*.62+(P.ten*.25))-P.fly*.9,f=P.fly;
 gl.uniform2f(u("uRes"),W,Hh);gl.uniform2f(u("uC"),...C);gl.uniform2f(u("uH"),HX,HY);gl.uniform1f(u("uK"),K);gl.uniform1f(u("uL"),L);gl.uniform1f(u("uR"),R);gl.uniform1f(u("uA"),Math.max(.3,A));gl.uniform1f(u("uTen"),P.ten);gl.uniform1f(u("uGrow"),P.grow);
 gl.uniform4f(u("uFly"),f*W*.75,(-.25*f+1.25*f*f)*Hh,160*Math.sin(Math.min(1,f)*3.14)+20*f,f*.55);gl.uniform1f(u("uT"),P.t);gl.uniform4f(u("uBox"),...box);gl.uniform1i(u("uRel"),0);
 gl.uniform2f(u("uLight"),Math.sin(P.t*.5)*.10+P.p*.55+P.light,Math.cos(P.t*.37)*.05);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const on=P.mode!=="gone";
 if(on){gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS);gl.uniform1i(u("uMode"),2);gl.drawElements(gl.TRIANGLES,CNT,gl.UNSIGNED_SHORT,CNT*2);gl.clear(gl.DEPTH_BUFFER_BIT);gl.depthFunc(gl.LEQUAL);
  gl.uniform1i(u("uMode"),1);gl.drawElements(gl.TRIANGLES,CNT,gl.UNSIGNED_SHORT,CNT*2);gl.uniform1i(u("uMode"),0);gl.drawElements(gl.TRIANGLES,CNT,gl.UNSIGNED_SHORT,0)}
 dim.style.opacity=(.34*(on?Math.max(0,1-P.p*1.02)*P.grow*(1-Math.min(1,f*3)):0)).toFixed(3)}
function label(){btn.textContent=P.mode==="gone"?"Pour it again":"Peel the wax"}
function step(now){raf=0;const raw=now-last,dt=Math.min(.05,raw/1000||.016);last=now;if(raw>45&&raw<900){if(++slow===7&&scale>.5){scale*=.7;slow=0;lay()}}else if(raw<30)slow=Math.max(0,slow-.5);P.t+=dt;let busy=true;
 if(P.mode==="rest"){const tgt=REST+.006*Math.sin(P.t*1.5);P.v+=((tgt-P.p)*90-P.v*11)*dt;P.p+=P.v*dt;P.ten+=(0-P.ten)*Math.min(1,dt*6);if(now-idleT>(scale<1?2500:9000)&&Math.abs(P.v)<.01)busy=false}
 else if(P.mode==="drag"){const d=drag.want-P.p;P.p+=d*Math.min(1,dt*13);P.ten+=(Math.min(1,.35+Math.abs(d)*7)-P.ten)*Math.min(1,dt*8);if(P.p>.93)free()}
 else if(P.mode==="auto"){P.a+=dt/2.1;const x=Math.min(1,P.a);P.p=P.a0+(1-P.a0)*ease(x);P.ten=Math.sin(Math.min(1,x*1.15)*Math.PI)*.9;if(P.p>.95)free()}
 else if(P.mode==="fly"){P.p=Math.min(1,P.p+dt*.5);P.ten*=.9;P.fly+=dt*(1.0+P.fly*.9);if(P.fly>1.25){P.mode="gone";label();draw();return}}
 else if(P.mode==="pour"){P.a+=dt/1.5;P.grow=Math.max(.04,1-Math.pow(1-Math.min(1,P.a),3));if(P.a>=1){P.grow=1;P.mode="rest";idleT=now}}
 if(busy&&seen&&!document.hidden){draw();raf=requestAnimationFrame(step)}else sharp()}
// at rest, one last frame at full sharpness
function sharp(){if(scale<1){const k=scale;scale=1;lay();draw();scale=k;crisp=true}else draw()}
let crisp=false;const wake=()=>{if(crisp){crisp=false;lay()}idleT=performance.now();if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
function free(){P.mode="fly";P.fly=0;drag=null}
btn.onclick=()=>{if(P.mode==="gone"){P.mode="pour";P.a=0;P.p=0;P.v=0;P.ten=0;P.fly=0;P.grow=.04;label()}else if(P.mode==="rest"){P.mode="auto";P.a=0;P.a0=P.p}wake()};
const on=(x,y)=>P.mode==="rest"&&Math.abs(x-C[0])<HX+20&&Math.abs(y-C[1])<HY+10;
const loc=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
// a vertical swipe scrolls the page (touch-action: pan-y); only a sideways pull reaches the wax
room.style.touchAction="pan-y";
room.addEventListener("pointerdown",e=>{if(e.target.closest("a,button")||e.button)return;const[x,y]=loc(e);if(!on(x,y))return;drag={id:e.pointerId,x,p0:P.p,want:P.p,go:false}});
addEventListener("pointermove",e=>{const[x,y]=loc(e);if(!drag){if(e.pointerType==="mouse"&&ready)room.style.cursor=on(x,y)?"grab":"";return}if(e.pointerId!==drag.id)return;const d=x-drag.x;
 if(!drag.go){if(Math.abs(d)<5)return;drag.go=true;P.mode="drag";room.style.cursor="grabbing";try{room.setPointerCapture(e.pointerId)}catch(_){}}
 const q=Math.max(0,d)/(HX*2);drag.want=Math.max(.02,Math.min(1,drag.p0+q*.8+.18*q*q+Math.min(0,d)/(HX*8)));wake()});
const up=e=>{if(!drag||e.pointerId!==drag.id)return;const g=drag;drag=null;room.style.cursor="";if(!g.go||P.mode!=="drag")return;if(P.p>.46){P.mode="auto";P.a0=P.p;P.a=.42;const e0=ease(.42);P.a0=(P.p-e0)/(1-e0)}else{P.mode="rest";P.v=0}wake()};
addEventListener("pointerup",up);addEventListener("pointercancel",up);
room.addEventListener("dragstart",e=>e.preventDefault());
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&ready&&P.mode!=="gone")wake()}).observe(room);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&ready&&P.mode!=="gone")wake()});
let rt;new ResizeObserver(()=>{if(!ready)return;cancelAnimationFrame(rt);rt=requestAnimationFrame(()=>{lay();draw()})}).observe(cv);
cv.addEventListener("webglcontextlost",e=>{e.preventDefault();ready=false;cv.style.display=btn.style.display="none";dim.style.opacity=0});
const ri=new Image;ri.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,ri);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);lay();ready=true;btn.hidden=false;label();wake()};
const start=()=>{ri.src="assets/relief.webp"};img.complete?start():img.addEventListener("load",start,{once:true});
window.__wax={s:()=>({...P}),set(p,ten=0,fly=0,mode="hold"){P.p=p;P.ten=ten;P.fly=fly;P.mode=mode;cancelAnimationFrame(raf);raf=0;draw()},geo:()=>({C,HX,HY,K,box})};
})();
