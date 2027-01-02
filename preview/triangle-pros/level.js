(()=>{"use strict";
const $=i=>document.getElementById(i),hero=$('hero'),spot=$('spot'),cv=$('gl'),hit=$('hit'),say=$('say'),tabs=[...document.querySelectorAll('.tabs button')];
const JOBS=[['gazebo','Gazebo assembly, Raleigh NC','#gazebos'],['patio','Patio stone, Clayton NC','#patios'],['floor','Floor polish, Spring Lake NC','#floors'],['porch','Deck stain, Spring Lake NC','#decks']];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,START=-.118,SNAP=.0062,FULL=.05;
// a: angle of the TV (radians, + is anticlockwise), w: its speed, t: where the arm holds it, b/bv: bubble along the vial -1..1
let a=START,w=0,t=START,b=-1,bv=0,drop=0,dv=0,on=false,lit=0,cur=0,prev=0,mix=1,grab=null,auto=false,raf=0,last=0,still=0,vis=true;
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x));
/* ---------- drawing ---------- */
const VS='#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}';
const FS=`#version 300 es
precision highp float;out vec4 O;
uniform sampler2D sun,sky,mir,lev,pa,pb;uniform vec2 R;uniform vec4 V,W;uniform vec2 C,H;uniform float a,b,lit,mx,dr,ls;
// V: visible wall rectangle in metres (x0,zTop,w,h). W: what the room pictures cover. C,H: TV centre and half size. ls: level scale
vec2 uvW(vec2 p){return clamp(vec2((p.x-W.x)/W.z,(W.y-p.y)/W.w),.0005,.9995);}
float dn(float lo,float hi,float x){return 1.-smoothstep(lo,hi,x);}
mat2 rot(float k){float c=cos(k),s=sin(k);return mat2(c,-s,s,c);}
float rr(vec2 p,vec2 h,float r){vec2 d=abs(p)-h+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
vec3 pic(vec2 u,float l){return mix(textureLod(pa,u,l).rgb,textureLod(pb,u,l).rgb,mx);}
void main(){
 vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R;vec2 P=vec2(V.x+f.x*V.z,V.y-f.y*V.w);float px=V.z/R.x;
 vec2 u=uvW(P);vec3 S=texture(sun,u).rgb,K=texture(sky,u).rgb;
 mat2 M=rot(a);vec2 c=C+vec2(0,dr);float onWall=smoothstep(.0,.02,P.y-.15);
 // the sun throws the TV's shadow down and to the right: smear it over the gap to the wall
 float sh=0.;for(int i=0;i<6;i++){float k=float(i)/5.;vec2 q=M*(P-c-vec2(.15,-.055)*k);sh=max(sh,1.-smoothstep(-.012-.01*k,.012+.012*k,rr(q,H,.01)));}
 vec2 L0=vec2(0,H.y+.0425*ls+.001);for(int i=0;i<3;i++){float k=.35+.3*float(i);vec2 q=M*(P-c-vec2(.15,-.055)*k)-L0;sh=max(sh,1.-smoothstep(-.006,.012,rr(q,vec2(.39,.04)*ls,.004)));}
 vec3 col=mix(S,mix(K,S,.16),sh*onWall);
 // soft daylight shadow close in
 vec2 q=M*(P-c);float d=rr(M*(P-c-vec2(.035,-.05)),H,.02);col*=1.-onWall*(.42*exp(-max(d,0.)/.075)+.09*exp(-max(d,0.)/.3));
 // light from the screen on the wall, and on the polished floor
 if(lit>.001){vec2 su=vec2(q.x/H.x*.5+.5,.5-q.y/H.y*.5);float e=max(rr(q,H,.02),0.);
  vec3 g=pic(clamp(su,.08,.92),6.);col+=onWall*lit*g*(.34*exp(-e/.16)+.1*exp(-e/.6))*(.35+col);
  if(P.y<0.){vec2 fu=vec2((P.x-c.x)/H.x*.42+.5,.95+P.y*.8);float gx=(P.x-c.x)/(H.x*1.15);gx*=gx;float s=exp(-gx*gx)*dn(-.05,0.,P.y);col+=lit*s*pic(clamp(fu,.06,.94),5.5)*.3;}}
 // the television
 float e=rr(q,H,.012),cov=dn(-px*.7,px*.7,e);
 if(cov>0.){vec2 ih=H-vec2(.011,.011);ih.y-=.006;vec2 sq=q-vec2(0,.006);float i=rr(sq,ih,.004);
  vec3 refl=texture(mir,u).rgb;vec3 body=vec3(.035,.037,.042)+.10*smoothstep(-.0045,-.001,e)*(q.y>0.?1.6:.5);
  vec2 su=vec2(sq.x/ih.x*.5+.5,.5-sq.y/ih.y*.5);vec3 im=pic(su,0.);float vg=.86+.14*dn(.3,1.,length(su-.5)*1.3);
  vec3 off=vec3(.014,.015,.018)+refl*.62;vec3 sc=off*(1.-.72*lit)+im*lit*1.04*vg;
  vec3 tv=mix(sc,body,smoothstep(-px*.5,px*.5,i));
  float led=length(q-vec2(H.x-.05,-H.y+.0085));tv+=(1.-step(.5,lit))*vec3(1.,.08,.04)*dn(.001,.0035+px*.5,led);
  col=mix(col,tv,cov);}
 // the level on its top edge, and the bubble
 vec2 l=(q-L0)/ls;if(abs(l.x)<.41&&abs(l.y)<.05){vec4 T=texture(lev,vec2(l.x/.82+.5,.5-l.y/.1));
  vec3 lc=T.rgb;vec2 v=l-vec2(b*.062,.0035-.0035*b*b);float bd=rr(v,vec2(.0185,.0098),.0098),ap=px/ls;
  float inb=dn(-ap,ap,bd);lc=mix(lc,lc*.38,dn(0.,.0035+ap,abs(bd))*.9);
  vec3 bc=mix(vec3(.93,1.,.62),vec3(.72,.86,.18),smoothstep(-.009,.0,bd));bc+=.5*dn(.001,.0045,length((v-vec2(-.007,.004))*vec2(.55,1.)));lc=mix(lc,bc,inb*step(abs(l.x),.085));
  for(int s=-1;s<2;s+=2){float ln=abs(l.x-float(s)*.0245);lc=mix(lc,vec3(.05),dn(.0005,.0011+ap*.6,ln)*step(abs(l.y),.0165));}
  col=mix(col,lc,T.a);}
 O=vec4(clamp(col,0.,1.),1);}`;
let gl,pr,U={},ok=false,geo=null,tex={};
function setup(){gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl)return false;
 const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 const B=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,B);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const p=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
 for(const n of['sun','sky','mir','lev','pa','pb','R','V','W','C','H','a','b','lit','mx','dr','ls'])U[n]=gl.getUniformLocation(pr,n);return true}
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
function up(i,mip){const o=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,o);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);return o}
const WIDE=[-2.35,2.5175,4.7,2.9375],TALL=[-2.18,3,2.16,3.36];let tall=null;
async function room(){const n=innerWidth<=760;if(n===tall)return;tall=n;const s=n?'-tall':'';const[x,y,z]=await Promise.all(['room'+s,'shade'+s,'mirror'+s].map(k=>load('assets/'+k+'.webp')));if(tall!==n)return;tex.sun=up(x,1);tex.sky=up(y,1);tex.mir=up(z);ok=!!tex.lev;cv.dataset.ready=ok?1:'';size()}
function size(){if(!gl)return;const r=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,1.75),W=tall?TALL:WIDE;cv.width=Math.round(r.width*k);cv.height=Math.round(r.height*k);
 // same crop as object-fit:cover with the floor kept in view
 const m=Math.max(r.width/W[2],r.height/W[3]),vw=r.width/m,vh=r.height/m,x0=W[0]+(W[2]-vw)/2,zt=W[1]-W[3]+vh,s=spot.getBoundingClientRect();
 geo={V:[x0,zt,vw,vh],W,C:[x0+(s.left-r.left+s.width/2)/m,zt-(s.top-r.top+s.height/2)/m],H:[s.width/2/m,s.height/2/m],ls:clamp(s.width*.56/m/.8,.5,1.6)*(tall?1.15:1)};draw()}
function draw(){if(!gl){dom();return}if(!ok||!geo)return;gl.viewport(0,0,cv.width,cv.height);let i=0;const T=(n,o)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,o);gl.uniform1i(U[n],i++)};
 T('sun',tex.sun);T('sky',tex.sky);T('mir',tex.mir);T('lev',tex.lev);T('pa',tex.p[prev]||tex.p[0]);T('pb',tex.p[cur]||tex.p[0]);
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform4fv(U.V,geo.V);gl.uniform4fv(U.W,geo.W);gl.uniform2fv(U.C,geo.C);gl.uniform2fv(U.H,geo.H);gl.uniform1f(U.a,a);gl.uniform1f(U.b,b);gl.uniform1f(U.lit,lit);gl.uniform1f(U.mx,mix);gl.uniform1f(U.dr,drop);gl.uniform1f(U.ls,geo.ls);gl.drawArrays(gl.TRIANGLES,0,3)}
function dom(){const d=$('dom');d.style.transform=`rotate(${-a}rad)`;d.querySelector('.bub').style.left=50+b*7.5+'%'}
/* ---------- weight ---------- */
function step(h){
 if(auto&&!grab)t+=clamp(0-t,-h*.085,h*.085);
 const k=grab?190:150,c=grab?15:on?17:7.5,acc=k*(t-a)-c*w;w+=acc*h;a+=w*h;
 // the bubble runs to the high side, overshoots and settles; a jolt of the frame throws it about
 const eq=clamp(a/FULL,-1.25,1.25),ba=120*(eq-b)-6.5*bv-acc*.55;bv+=ba*h;b+=bv*h;if(b>1){b=1;bv*=-.28}if(b<-1){b=-1;bv*=-.28}
 const da=-900*drop-26*dv;dv+=da*h;drop+=dv*h;
 if(!on&&Math.abs(a)<SNAP&&Math.abs(w)<.06&&Math.abs(t)<SNAP*1.6){if(++still>8)click()}else still=0;
 if(on){lit=Math.min(1,lit+h/(lit<.35?.9:.45));}mix=Math.min(1,mix+h*2.6)}
function loop(n){raf=0;let d=Math.min(.05,(n-last)/1000);last=n;while(d>0){const h=Math.min(d,1/240);step(h);d-=h}draw();
 if(vis&&(grab||auto||Math.abs(w)+Math.abs(bv)+Math.abs(t-a)+Math.abs(dv)*9>.0009||(on&&lit<1)||mix<1))kick()}
function kick(){if(!raf){if(!last||performance.now()-last>80)last=performance.now();raf=requestAnimationFrame(loop)}}
function click(){on=true;auto=false;grab=null;t=0;w*=.3;dv=-.16;spot.classList.remove('drag');hero.classList.add('on');const f=document.activeElement===$('level');$('before').hidden=true;$('after').hidden=false;hit.hidden=false;show(cur,true);if(f)tabs[cur].focus();say.textContent='Level. The TV is on, showing '+JOBS[cur][1]+'.';if(calm){a=b=drop=w=bv=dv=0;lit=1;draw()}else kick()}
function show(i,q){if(i!==cur){prev=cur;cur=i;mix=calm?1:0}tabs.forEach((e,j)=>e.setAttribute('aria-pressed',j===i));const[,c,h]=JOBS[i];$('cap').textContent=c;$('cap').href=hit.href=h;hit.setAttribute('aria-label','See this job: '+c);$('pic').src='assets/tv-'+JOBS[i][0]+'.webp';if(!q)say.textContent='On the TV: '+c;draw();kick()}
$('level').onclick=()=>{if(calm){a=t=0;click()}else{auto=true;kick()}};
$('again').onclick=()=>{on=false;lit=0;auto=false;still=0;t=START;hero.classList.remove('on');$('after').hidden=true;$('before').hidden=false;hit.hidden=true;$('level').focus({preventScroll:true});say.textContent='The TV is crooked again.';if(calm){a=START;b=-1;draw()}else kick()};
tabs.forEach((e,i)=>e.onclick=()=>show(i));
const ang=e=>{const r=spot.getBoundingClientRect();return Math.atan2(-(e.clientY-r.top-r.height/2),e.clientX-r.left-r.width/2)};
spot.addEventListener('pointerdown',e=>{if(on||e.button)return;const r=spot.getBoundingClientRect();if(Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)<r.width*.07)return;e.preventDefault();auto=false;grab={id:e.pointerId,p:ang(e)};spot.setPointerCapture(e.pointerId);spot.classList.add('drag');kick()});
spot.addEventListener('pointermove',e=>{if(!grab||e.pointerId!==grab.id)return;let n=ang(e),d=n-grab.p;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;grab.p=n;t=clamp(t+d,-.3,.3);if(calm){a=t;b=clamp(a/FULL,-1,1);if(Math.abs(a)<SNAP)click();draw()}else kick()});
const end=e=>{if(!grab||e.pointerId!==grab.id)return;grab=null;spot.classList.remove('drag');if(Math.abs(t)<.016)t=0;w+=clamp(t*9,-.55,.55)+(t<0?-.05:.05);dv-=.035;kick()};spot.addEventListener('pointerup',end);spot.addEventListener('pointercancel',end);
new IntersectionObserver(r=>{vis=r[0].isIntersecting;if(vis){draw();kick()}}).observe(hero);
(async()=>{try{if(!setup())throw 0;const[l,p]=await Promise.all([load('assets/level.webp'),load('assets/tv-gazebo.webp')]);tex.lev=up(l,1);tex.p=[up(p,1)];await room();
 for(const i of[1,2,3])load('assets/tv-'+JOBS[i][0]+'.webp').then(m=>{tex.p[i]=up(m,1);draw()});
 new ResizeObserver(()=>{room();size()}).observe(hero);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;hero.classList.add('nogl');cv.hidden=true;dom()})}
 catch(e){if(e)console.error(e);gl=null;hero.classList.add('nogl');cv.hidden=true;dom()}})();
window.__tv=()=>({a,b,t,on,lit,auto});
})();
