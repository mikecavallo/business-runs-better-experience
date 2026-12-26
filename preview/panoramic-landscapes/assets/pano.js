(()=>{"use strict";
const $=s=>document.querySelector(s),rad=Math.PI/180,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),still=matchMedia("(prefers-reduced-motion:reduce)");
/* Five of their photos stand in a ring, 72 degrees each. Depth moves near things more than far things as the head turns. */
const G=[
 {n:"Stepping stone path",near:2.3,far:9,up:-.03,l:[1,1,.94]},
 {n:"Flagstone patio",near:1.7,far:16,up:.09,l:[1.05,1.02,.95]},
 {n:"Fireplace patio",near:1.5,far:16,up:.075,l:[1.08,1.02,.9]},
 {n:"Fire pit at dusk",near:1.5,far:14,up:-.03,l:[.5,.47,.5]},
 {n:"Round terrace at night",near:1.9,far:20,up:-.02,l:[.2,.165,.12]}];
const N=G.length,STEP=360/N,HALF=36.5,TX=Math.tan(HALF*rad),TY=TX*.75,HEAD=.2,PD=1.22,PW=.29;
const box=$("#pano"),cv=box.querySelector("canvas"),tape=$("#tape"),names=$("#names"),ticks=$(".ticks"),autoB=$("#auto");
let yaw=2*STEP-(still.matches?0:9),goal=null,vel=0,auto=false,lean=0,leanTo=0,seen=true,raf=0,last=0,W=0,H=0,tH=.7,tV=.35,scale=1,slow=0,drag=null,now=-1;
const wrap=a=>((a+180)%360+360)%360-180;

/* ---------- drawing ---------- */
const soft=(()=>{try{const g=document.createElement("canvas").getContext("webgl2"),x=g.getExtension("WEBGL_debug_renderer_info"),n=x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):"";g.getExtension("WEBGL_lose_context")?.loseContext();return/swift|llvm|software|basic render/i.test(n)}catch(e){return false}})();
const gl=cv.getContext("webgl2",{antialias:!soft,alpha:false,powerPreference:"high-performance"});let draw=()=>{},size=()=>{},fine=()=>{},full=[1,1],sharp=0;
if(gl){
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,"#version 300 es\nprecision highp float;\n"+s);gl.compileShader(o);return o};
 const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,"a");gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u}};
 const eye="uniform vec4 r;uniform vec3 c;uniform vec2 t;uniform float up;vec4 see(vec3 P){vec3 q=P-c;float w=q.x*r.y-q.z*r.x;return vec4((q.x*r.x+q.z*r.y)/t.x,q.y/t.y-up/t.y*w,w-.5,w);}";
 const A=prog("in vec2 a;out vec2 v;uniform sampler2D d;uniform vec4 k;"+eye+"void main(){v=a;float z=1./mix(1./k.y,1./k.x,textureLod(d,a,0.).r);gl_Position=see(vec3((a.x-.5)*2.*k.z,(.5-a.y)*2.*k.w,-1.)*z);}",
  "in vec2 v;out vec4 o;uniform sampler2D m;uniform float f;void main(){o=vec4(texture(m,v).rgb*f,1.);}");
 const B=prog("in vec2 a;out vec2 v;out float e;uniform sampler2D d;uniform vec4 b;uniform vec2 g;"+eye+`void main(){v=a;e=b.w;float h=(textureLod(d,vec2(a.x,a.y),0.).r-.45)*.045;float s=(a.x-.5)*b.y,o=b.y*.5;
  vec3 P=b.w==0.?vec3(s,0.,o+h):b.w<0.?vec3(-o-h,0.,s):vec3(o+h,0.,-s);P.y=(.5-a.y)*b.z;vec2 w=vec2(g.x*(P.z-b.x)*-1.+g.y*P.x,g.y*(P.z-b.x)+g.x*P.x);gl_Position=see(vec3(w.x*1.,P.y,w.y));}`,
  "in vec2 v;in float e;out vec4 o;uniform sampler2D m;uniform vec3 L,R;void main(){vec3 l=e==0.?mix(L,R,smoothstep(.1,.9,v.x)):e<0.?L*.72:R*.72;float x=abs(v.x-.5)*2.;o=vec4(texture(m,v).rgb*l*(1.-.28*x*x*x),1.);}");
 const grid=(nx,ny)=>{const p=[],q=[];for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++)p.push(x/nx,y/ny);for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const i=y*(nx+1)+x,j=i+nx+1;q.push(i,j,i+1,i+1,j,j+1)}
  const o=gl.createVertexArray();gl.bindVertexArray(o);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(p),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(q),gl.STATIC_DRAW);gl.bindVertexArray(null);return{o,n:q.length}};
 const land=grid(256,192),post=grid(24,72),an=gl.getExtension("EXT_texture_filter_anisotropic");
 const pic=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>(i.decode?i.decode():Promise.resolve()).then(()=>ok(i),()=>ok(i));i.onerror=no;i.src="assets/"+src});
 const tex=(i,fine)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);const P=(k,v)=>gl.texParameteri(gl.TEXTURE_2D,k,v);P(gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);P(gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  if(fine){gl.generateMipmap(gl.TEXTURE_2D);P(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4)}else{P(gl.TEXTURE_MIN_FILTER,gl.LINEAR);P(gl.TEXTURE_MAG_FILTER,gl.LINEAR)}return t};
 gl.enable(gl.DEPTH_TEST);gl.clearColor(.02,.12,.1,1);
 let stone=null,rough=null;const s=innerWidth<=700?"s":"";
 const load=async i=>{const g=G[i];if(g.go)return g.go;return g.go=Promise.all([pic("g"+i+s+".webp"),pic("d"+i+".webp")]).then(([m,d])=>{g.m=tex(m,1);g.d=tex(d);g.t0=performance.now();wake()})};
 size=()=>{const w=box.clientWidth,h=box.clientHeight;W=w;H=h;const a=w/h;tH=.8;tV=tH/a;if(tV>.365){tV=.365;tH=tV*a}
  const d=Math.min(devicePixelRatio||1,2),c=Math.min(1,Math.sqrt(2.4e6/(w*h*d*d)));full=[Math.round(w*d*c),Math.round(h*d*c)];fine(false)};
 fine=on=>{const k=on?1:scale,w=Math.round(full[0]*k),h=Math.round(full[1]*k);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}};
 draw=t=>{gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const f=((yaw/STEP)%N+N)%N,i0=Math.floor(f),k=f-i0,e=k*k*(3-2*k),up=G[i0].up*(1-e)+G[(i0+1)%N].up*e,reach=Math.atan(tH)/rad;let busy=false;
  const eyeAt=(u,a,ox,oz)=>{const c=Math.cos(a),n=Math.sin(a);gl.uniform4f(u.r,c,n,0,0);gl.uniform3f(u.c,HEAD*n+lean*c-ox,0,-HEAD*c+lean*n-oz);gl.uniform2f(u.t,tH,tV);gl.uniform1f(u.up,up)};
  gl.useProgram(A.p);gl.uniform1i(A.u.m,0);gl.uniform1i(A.u.d,1);gl.bindVertexArray(land.o);
  for(let i=0;i<N;i++){const g=G[i],a=wrap(yaw-i*STEP);if(Math.abs(a)>reach+HALF+5||!g.m)continue;
   let q=1;if(g.t0&&!g.first){q=clamp((t-g.t0)/500,0,1);if(q<1)busy=true}eyeAt(A.u,a*rad,0,-HEAD);gl.uniform1f(A.u.f,q);gl.uniform4f(A.u.k,g.near,g.far,TX,TY);
   gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,g.d);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,g.m);gl.drawElements(gl.TRIANGLES,land.n,gl.UNSIGNED_INT,0)}
  gl.useProgram(B.p);gl.uniform1i(B.u.m,0);gl.uniform1i(B.u.d,1);gl.bindVertexArray(post.o);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,rough);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,stone);
  for(let i=0;i<N;i++){const a=wrap(yaw-(i+.5)*STEP);if(Math.abs(a)>reach+16)continue;eyeAt(B.u,a*rad,0,0);gl.uniform2f(B.u.g,0,1);gl.uniform3fv(B.u.L,G[i].l);gl.uniform3fv(B.u.R,G[(i+1)%N].l);
   for(const e of[0,-1,1]){gl.uniform4f(B.u.b,PD,PW,PW*1398/512,e);gl.drawElements(gl.TRIANGLES,post.n,gl.UNSIGNED_INT,0)}}
  return busy};
 Promise.all([load(2),pic("pillar.webp"),pic("pillar-d.webp")]).then(async([,p,d])=>{G[2].first=1;stone=tex(p,1);rough=tex(d);size();draw(performance.now());box.classList.add("on");autoB.hidden=false;
  await load(3).catch(()=>{});if(!still.matches)turn(true);else label();for(const i of[1,4,0])await load(i).catch(()=>{})}).catch(()=>box.classList.add("flat"));
 cv.addEventListener("webglcontextlost",e=>{e.preventDefault();box.classList.remove("on");box.classList.add("flat");autoB.hidden=true;auto=false;draw=()=>{}});
}else box.classList.add("flat");

/* ---------- the strip under the view ---------- */
const li=G.map((g,i)=>{const l=document.createElement("li");l.textContent=g.n;l.dataset.i=i;names.append(l);return l});let tw=0,tk=null,lw=[];
/* no WebGL: the same photos, one at a time, still turned by the same controls */
const poster=$(".poster");let shown=2;const plain=()=>{if(!box.classList.contains("flat"))return;const i=((Math.round(yaw/STEP)%N)+N)%N,a=wrap(yaw-i*STEP);poster.style.objectPosition=`${50+a/STEP*100}% 45%`;
 if(i!==shown){shown=i;poster.parentElement.querySelector("source")?.remove();poster.src=`assets/g${i}${innerWidth<=700?"s":""}.webp`;poster.alt="";if(!still.matches)poster.animate([{opacity:0},{opacity:1}],450)}};
const strip=()=>{plain();const p=tw<600?4.4:11.2,x0=tw/2;li.forEach((l,i)=>{const a=wrap(yaw-i*STEP);let x=x0-a*p-lw[i]/2;if(tw<600){x=clamp(x,4,Math.max(4,tw-lw[i]-4));l.style.opacity=clamp((36-Math.abs(a))/6,0,1)}else l.style.opacity="";l.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`});
 const d=ticks.width/tw;tk.setTransform(d,0,0,d,0,0);tk.clearRect(0,0,tw,22);tk.fillStyle="#084035";for(let a=Math.ceil((yaw-x0/p)/3)*3;a<yaw+x0/p;a+=3){const g=((a%STEP)+STEP)%STEP,h=g<.01||g>STEP-.01?20:Math.abs(g-STEP/2)<.01?0:g%12<.01?13:8;if(h)tk.fillRect(x0+(a-yaw)*p-.75,0,1.5,h);else tk.fillRect(x0+(a-yaw)*p-6,0,12,14)}
 const n=((Math.round(yaw/STEP)%N)+N)%N;if(n!==now){now=n;li.forEach((l,i)=>l.classList.toggle("now",i===n));tape.setAttribute("aria-valuetext",G[n].n)}tape.setAttribute("aria-valuenow",Math.round(((yaw%360)+360)%360))};
const measure=()=>{tw=tape.clientWidth;const d=Math.min(devicePixelRatio||1,2);ticks.width=tw*d;ticks.height=22*d;tk=ticks.getContext("2d");lw=li.map(l=>{const o=l.className;l.className="now";const w=l.offsetWidth;l.className=o;return w})};

/* ---------- turning ---------- */
const label=()=>{autoB.textContent=auto?"Stop turning":"Turn slowly by itself"};
const turn=on=>{auto=on;goal=null;label();wake()};
const rest=a=>{const c=Math.round(a/STEP)*STEP,m=W<700?21:17;return clamp(a,c-m,c+m)}; /* never come to rest behind a pillar */
const step=(t)=>{raf=0;const dt=Math.min(60,t-last||16);if(last&&t-last<400&&(auto||goal!==null||drag)){slow=slow*.85+(t-last)*.15;if(slow>30&&scale>.45){scale=Math.max(.45,scale*.8);slow=16;size()}}last=t;let on=false;
 if(auto&&!drag){vel+=(.0042-vel)*Math.min(1,dt/900);yaw+=vel*dt;on=true}
 else if(goal!==null){const d=goal-yaw;yaw+=d*(1-Math.exp(-dt/300));if(Math.abs(d)<.02){yaw=goal;goal=null}else on=true}
 const l=leanTo-lean;if(Math.abs(l)>.0004){lean+=l*(1-Math.exp(-dt/180));on=true}
 clearTimeout(sharp);fine(false);if(draw(t))on=true;strip();if((on||drag)&&seen)wake();else if(scale<1)sharp=setTimeout(()=>{fine(true);draw(performance.now())},140)};
const wake=()=>{if(!raf&&seen)raf=requestAnimationFrame(step);};
const go=d=>{if(auto){auto=false;vel=0;label()}goal=still.matches?null:d;if(still.matches)yaw=d;last=0;wake()};
const by=k=>{const f=goal??yaw,c=Math.round(f/STEP);go((c+k)*STEP)};
$("#prev").onclick=()=>by(-1);$("#next").onclick=()=>by(1);autoB.onclick=()=>{vel=0;turn(!auto)};
addEventListener("keydown",e=>{const k={ArrowLeft:-12,ArrowRight:12,ArrowDown:-12,ArrowUp:12}[e.key];if(document.activeElement!==tape)return;if(k){e.preventDefault();go((goal??yaw)+k)}else if(e.key==="Home"){e.preventDefault();go(0)}else if(e.key==="End"){e.preventDefault();go((N-1)*STEP)}});
const pull=(el,perPx)=>{
 el.addEventListener("pointerdown",e=>{if(e.button)return;drag={x:e.clientX,y:e.clientY,yaw,h:[[e.timeStamp,e.clientX]],k:perPx(),moved:0,id:e.pointerId,t:e.target};if(auto){auto=false;label()}goal=null;vel=0;el.setPointerCapture(e.pointerId);el.classList.add("drag");leanTo=0;wake()});
 el.addEventListener("pointermove",e=>{if(!drag){if(e.pointerType==="mouse"&&el===box&&!still.matches){leanTo=((e.clientX-box.getBoundingClientRect().left)/W-.5)*.13;wake()}return}
  yaw=drag.yaw-(e.clientX-drag.x)*drag.k;drag.moved=Math.max(drag.moved,Math.abs(e.clientX-drag.x));drag.h.push([e.timeStamp,e.clientX]);while(drag.h.length>2&&e.timeStamp-drag.h[0][0]>90)drag.h.shift();wake()});
 const up=e=>{if(!drag)return;const d=drag,a=d.h[0];drag=null;el.classList.remove("drag");
  if(d.moved<6&&d.t.dataset?.i){const i=+d.t.dataset.i;go(yaw-wrap(yaw-i*STEP));return}
  const v=e.type==="pointercancel"||e.timeStamp-d.h[d.h.length-1][0]>80?0:-(e.clientX-a[1])*d.k/Math.max(16,e.timeStamp-a[0]);go(rest(yaw+clamp(v*300,-80,80)))};
 el.addEventListener("pointerup",up);el.addEventListener("pointercancel",up);el.addEventListener("pointerleave",()=>{if(!drag){leanTo=0;wake()}});
 el.addEventListener("wheel",e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)*1.2)return;e.preventDefault();go((goal??yaw)+e.deltaX*perPx())},{passive:false})};
pull(box,()=>2*Math.atan(tH)/rad/W*1.05);pull(tape,()=>1/(tw<600?4.4:11.2));
new IntersectionObserver(e=>{seen=e[0].isIntersecting;last=0;if(seen)wake()}).observe(box);
const fit=()=>{measure();size();last=0;if(!raf)raf=requestAnimationFrame(step)};new ResizeObserver(fit).observe(box);document.fonts?.ready.then(fit);
window.__pano={get:()=>({yaw,goal,auto,scale,lean}),set:a=>{auto=false;goal=null;yaw=a;label();wake()}};

/* ---------- magnifier ---------- */
const look=$("#look"),lens=$("#lens"),li0=look.querySelector("img");let lx=.445,ly=.42;
const glass=()=>{const w=li0.clientWidth,h=li0.clientHeight;if(!w)return;const s=Math.round(clamp(w*.24,128,300)),z=w<700?2.8:2.5;lens.style.setProperty("--l",s+"px");lens.style.transform=`translate(${lx*w-s/2}px,${ly*h-s/2}px)`;
 lens.style.backgroundSize=`${w*z}px ${h*z}px`;lens.style.backgroundPosition=`${s/2-5-lx*w*z}px ${s/2-5-ly*h*z}px`;lens.setAttribute("aria-valuenow",Math.round(lx*100))};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){lens.style.backgroundImage="url(assets/detail.webp)";glass();o.disconnect()}},{rootMargin:"600px"}).observe(look);
const put=(x,y)=>{lx=clamp(x,.02,.98);ly=clamp(y,.03,.97);glass()},at=e=>{const r=li0.getBoundingClientRect();put((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)};
look.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"||lens.hasPointerCapture(e.pointerId))at(e)});lens.addEventListener("pointerdown",e=>lens.setPointerCapture(e.pointerId));li0.addEventListener("click",at);
lens.addEventListener("keydown",e=>{const k={ArrowLeft:[-.03,0],ArrowRight:[.03,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[e.key];if(k){e.preventDefault();put(lx+k[0],ly+k[1])}});new ResizeObserver(glass).observe(li0);

/* ---------- project photos ---------- */
const dlg=$("#view"),im=dlg.querySelector("img"),bs=[...document.querySelectorAll("#wall button")];let vi=0;
const show=i=>{vi=(i+bs.length)%bs.length;const s=bs[vi].querySelector("img");im.src=s.src;im.alt=s.alt;dlg.querySelector("p").textContent=`${vi+1} of ${bs.length}`};
bs.forEach((b,i)=>b.onclick=()=>{show(i);dlg.showModal()});dlg.addEventListener("close",()=>bs[vi].focus());
dlg.querySelectorAll("button").forEach(b=>b.onclick=()=>+b.dataset.d?show(vi+ +b.dataset.d):dlg.close());dlg.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")show(vi-1);if(e.key==="ArrowRight")show(vi+1)});
let sx=null;im.addEventListener("pointerdown",e=>sx=e.clientX);im.addEventListener("pointerup",e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40)show(vi+(e.clientX<sx?1:-1));sx=null});im.draggable=false;

/* ---------- form and links ---------- */
$("#form").addEventListener("submit",e=>{e.preventDefault();$("#said").textContent="This is a design preview. Please contact Panoramic Landscapes at 919-661-7680."});
document.querySelectorAll("[data-stay]").forEach(a=>a.addEventListener("click",e=>e.preventDefault()));
})();
