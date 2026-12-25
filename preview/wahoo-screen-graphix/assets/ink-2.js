(()=>{"use strict";
const $=s=>document.querySelector(s),still=matchMedia("(prefers-reduced-motion:reduce)"),phone=matchMedia("(max-width:820px)");
const VS=`attribute vec4 a,b;attribute vec3 ca,cb;attribute float s;uniform vec2 res;uniform float t,time,dpr,swim,pond;uniform vec4 w[12];uniform vec2 wd[12];varying vec3 c;varying float al;
void main(){float p=clamp(t*1.6-s*.6,0.,1.);float e=p<.5?8.*p*p*p*p:1.-pow(-2.*p+2.,4.)/2.;
vec2 q=mix(a.xy,b.xy,e);float m=sin(3.14159*e);
q+=m*vec2(sin(q.y*.011+time*.9+s*5.),cos(q.x*.009+time*.7+s*7.))*(46.+s*60.);
float r=mix(a.z,b.z,e);
float f=mix(a.w,b.w,e)*swim;q.y+=sin(q.x*.013-time*2.6)*f;
if(pond>.5){float k=sin(q.x*.012+q.y*.006+time*.8)+sin(q.y*.017-time*.6);q+=vec2(k*2.,k*3.);r*=1.+k*.32;}
for(int i=0;i<12;i++){vec2 d=q-w[i].xy;float g=exp(-dot(d,d)/7200.)*w[i].w;float h=exp(-w[i].z*1.7)*cos(w[i].z*4.2);q+=(normalize(d+.01)*46.+wd[i]*34.)*g*h;}
c=mix(ca,cb,e);al=step(.05,r);gl_Position=vec4(q/res*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);gl_PointSize=max(r*2.*dpr,1.);}`;
const FS=`precision mediump float;varying vec3 c;varying float al;uniform float dpr,alpha;void main(){float d=length(gl_PointCoord-.5)*2.;float x=smoothstep(1.,.78,d)*al*alpha;gl_FragColor=vec4(c*x,x);}`;
const ease=(t,s)=>{const p=Math.min(1,Math.max(0,t*1.6-s*.6));return p<.5?8*p**4:1-(-2*p+2)**4/2};

class Ink{
 constructor(cv,slot,cap){this.cv=cv;this.slot=slot;this.N=cap;const g=this.g=cv.getContext("webgl",{alpha:true,antialias:false,premultipliedAlpha:true});if(!g)return;
  const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},P=this.P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,VS));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS)){this.g=null;return}g.useProgram(P);
  this.u={};for(const n of["res","t","time","dpr","swim","pond","w","wd","alpha"])this.u[n]=g.getUniformLocation(P,n);
  this.L={};for(const n of["a","b","ca","cb","s"]){this.L[n]=g.getAttribLocation(P,n);g.enableVertexAttribArray(this.L[n])}
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  const N=cap;this.A=new Float32Array(N*4);this.B=new Float32Array(N*4);this.CA=new Float32Array(N*3);this.CB=new Float32Array(N*3);this.S=new Float32Array(N);for(let i=0;i<N;i++)this.S[i]=Math.random();
  this.buf={};for(const n of["A","B","CA","CB","S","PA","PC","PS"])this.buf[n]=g.createBuffer();this.put("S",this.S);
  this.W=new Float32Array(48).fill(99);for(let i=3;i<48;i+=4)this.W[i]=0;this.D=new Float32Array(24);this.wi=0;this.t=1;this.dur=1.7;this.swim=0;this.pc=[0,0,0];this.pt=[0,0,0];this.on=true;this.size();
  const par=cv.parentElement;let last=null;par.addEventListener("pointermove",e=>{if(still.matches)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(last){const dx=x-last[0],dy=y-last[1],l=Math.hypot(dx,dy);if(l<16)return;const k=this.wi++%12;this.W.set([x,y,0,Math.min(1,.3+l/70)],k*4);this.D.set([dx/l,dy/l],k*2)}last=[x,y]});par.addEventListener("pointerleave",()=>last=null);
  par.addEventListener("pointerdown",e=>{if(still.matches||e.target.closest("a,button,input"))return;const r=cv.getBoundingClientRect();this.W.set([e.clientX-r.left,e.clientY-r.top,0,1.1],(this.wi++%12)*4)});
  new IntersectionObserver(([e])=>{this.on=e.isIntersecting;if(this.on)this.kick()}).observe(cv);
  let rz;new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(()=>{const w=cv.clientWidth,h=cv.clientHeight;if(w!==this.w||Math.abs(h-this.h)>70||(h!==this.h&&!phone.matches)){this.size();if(this.again)this.again()}},120)}).observe(cv)}
 put(n,d){const g=this.g;g.bindBuffer(g.ARRAY_BUFFER,this.buf[n]);g.bufferData(g.ARRAY_BUFFER,d,g.DYNAMIC_DRAW)}
 size(){const c=this.cv,g=this.g;this.d=Math.min(2,devicePixelRatio||1);this.w=c.clientWidth;this.h=c.clientHeight;c.width=this.w*this.d;c.height=this.h*this.d;g.viewport(0,0,c.width,c.height);
  const sp=phone.matches?20:24,L=[],cr=c.getBoundingClientRect(),ho=[...c.parentElement.querySelectorAll('[data-calm]')].map(e=>{const r=e.getBoundingClientRect();return[r.left-cr.left-10,r.top-cr.top-10,r.right-cr.left+10,r.bottom-cr.top+10]});const th=.26,co=Math.cos(th),si=Math.sin(th),R=Math.hypot(this.w,this.h)/2+40;for(let v=-R;v<R;v+=sp)for(let u=-R;u<R;u+=sp){const x=this.w/2+u*co-v*si,y=this.h/2+u*si+v*co;if(x>-20&&y>-20&&x<this.w+20&&y<this.h+20&&!ho.some(r=>x>r[0]&&y>r[1]&&x<r[2]&&y<r[3]))L.push(x,y,1.9,0)}
  this.pn=L.length/4;this.put("PA",new Float32Array(L));this.put("PS",new Float32Array(this.pn));this.PC=new Float32Array(this.pn*3);this.lp=null}
 box(){const r=this.slot.getBoundingClientRect(),c=this.cv.getBoundingClientRect();return[r.left-c.left,r.top-c.top,r.width,r.height]}
 // turn a picture into ink dots on a tilted screen, the way a halftone is made
 load(src,iw,ih,o={}){const[X,Y,W,H]=this.box(),k=Math.min(W/iw,H/ih,o.max||99),w=iw*k,h=ih*k,x0=X+(W-w)/2,y0=Y+(H-h)/2;
  let c=Math.max(o.cell||(phone.matches?1.75:2.2),w/(o.cols||280));const cv=document.createElement("canvas");let out;
  for(let tr=0;tr<6;tr++){const cw=Math.max(1,Math.round(w/c*1.5)),ch=Math.max(1,Math.round(h/c*1.5));cv.width=cw;cv.height=ch;const q=cv.getContext("2d",{willReadFrequently:true});q.imageSmoothingQuality="high";q.drawImage(src,0,0,cw,ch);const D=q.getImageData(0,0,cw,ch).data;out=[];
   const th=.26,co=Math.cos(th),si=Math.sin(th),R=Math.hypot(w,h)/2;for(let v=-R;v<R;v+=c)for(let u=-R;u<R;u+=c){const x=u*co-v*si,y=u*si+v*co,fx=x/w+.5,fy=y/h+.5;if(fx<0||fy<0||fx>=1||fy>=1)continue;const i=((fy*ch|0)*cw+(fx*cw|0))*4,al=D[i+3]/255;if(al<.1)continue;out.push([x0+w/2+x,y0+h/2+y,c*(.1+.55*al),o.band?Math.min(1,Math.max(0,(fy-o.band[0])/.13))*Math.min(1,Math.max(0,(o.band[1]-fy)/.05)):0,D[i]/255,D[i+1]/255,D[i+2]/255])}
   if(out.length<=this.N)break;c*=Math.sqrt(out.length/this.N)*1.02}
  return out}
 to(L,dur){const N=this.N,{A,B,CA,CB,S}=this,t=this.t;
  for(let i=0;i<N;i++){const e=ease(t,S[i]),j=i*4,k=i*3;for(let q=0;q<4;q++)A[j+q]+=(B[j+q]-A[j+q])*e;for(let q=0;q<3;q++)CA[k+q]+=(CB[k+q]-CA[k+q])*e}
  L.forEach(d=>d.o=d[0]+(Math.random()-.5)*this.w*.35);L.sort((p,q)=>p.o-q.o);const K=L.length;let pr=-1;
  for(let i=0;i<N;i++){const n=Math.min(K-1,Math.floor(i*K/N)),d=L[n],j=i*4,k=i*3,own=n!==pr;pr=n;if(!d){B[j+2]=0;continue}B[j]=d[0];B[j+1]=d[1];B[j+2]=own?d[2]:0;B[j+3]=d[3];CB[k]=d[4];CB[k+1]=d[5];CB[k+2]=d[6]}
  if(!this.first){this.first=1;for(let i=0;i<N;i++){const j=i*4;A[j]=Math.random()*this.w;A[j+1]=Math.random()*this.h;A[j+2]=B[j+2]?1.4:0;A[j+3]=0}CA.set(CB)}
  this.put("A",A);this.put("B",B);this.put("CA",CA);this.put("CB",CB);this.t=still.matches?1:0;this.dur=dur||1.7;this.kick()}
 pondColor(c){this.pt=c;if(!this.lp){this.pc=c.slice()}this.kick()}
 kick(){if(!this.run&&this.g){this.run=1;this.last=performance.now();requestAnimationFrame(n=>this.draw(n))}}
 bind(n,l,z){const g=this.g;g.bindBuffer(g.ARRAY_BUFFER,this.buf[n]);g.vertexAttribPointer(this.L[l],z,g.FLOAT,false,0,0)}
 draw(now){const g=this.g,u=this.u,dt=Math.min(.05,(now-this.last)/1000);this.last=now;this.run=0;this.t=Math.min(1,this.t+dt/this.dur);for(let i=2;i<48;i+=4)this.W[i]+=dt;
  let mv=0;for(let i=0;i<3;i++){const d=this.pt[i]-this.pc[i];if(Math.abs(d)>.002)mv=1;this.pc[i]+=still.matches?d:d*Math.min(1,dt*5)}
  if(mv||!this.lp){this.lp=1;for(let i=0;i<this.pn;i++)this.PC.set(this.pc,i*3);this.put("PC",this.PC)}
  g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform2f(u.res,this.w,this.h);g.uniform1f(u.dpr,this.d);g.uniform1f(u.time,still.matches?0:now/1000%600);g.uniform4fv(u.w,this.W);g.uniform2fv(u.wd,this.D);
  g.uniform1f(u.alpha,1);g.uniform1f(u.pond,1);g.uniform1f(u.t,1);g.uniform1f(u.swim,0);this.bind("PA","a",4);this.bind("PA","b",4);this.bind("PC","ca",3);this.bind("PC","cb",3);this.bind("PS","s",1);g.drawArrays(g.POINTS,0,this.pn);
  g.uniform1f(u.pond,0);g.uniform1f(u.t,this.t);g.uniform1f(u.swim,still.matches?0:this.swim);this.bind("A","a",4);this.bind("B","b",4);this.bind("CA","ca",3);this.bind("CB","cb",3);this.bind("S","s",1);g.drawArrays(g.POINTS,0,this.N);
  if(this.on&&(!still.matches||mv))this.kick()}
}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const dark=h=>{const c=hex(h);return .3*c[0]+.59*c[1]+.11*c[2]<.42};
const cloth=(sec,ink,h)=>{const d=dark(h);sec.dataset.tone=d?"dark":"light";sec.style.setProperty("--fab",h);sec.toggleAttribute("data-warm",h==="#f8861d"||h==="#f29a6e");if(ink.g)ink.pondColor(mix(hex(h),d?[.45,.66,.95]:[.12,.42,.72],d?.34:.3))};

/* the pond */
const PR=[["wahoo","Our own shirt","#f7f7f5"],["hollands","Hollands Shelter Creek","#151316"],["seapath","Seapath Yacht Club","#151316"],["frankfest","Frank Fest","#f7f7f5"],["neptune","King Neptune","#151316"],["street","Rainy street","#f29a6e"],["reddogs","Jimmy’s @ Red Dogs","#ece8df"],["skull","Painted animal skull","#151316"],["cruisers","Sun Coast Cruisers","#f1f0ec"],["robot","Big Something","#151316"],["driskill","Driskill","#2a2b31"],["cork","Cork-N-Cork","#1b2530"]];
const pond=$("#pond"),A=new Ink($("#ink"),$("#slot"),phone.matches?30000:60000),chips=$("#chips");let cur=0,ask=0;
if(A.g)pond.classList.add("gl");
const pics=PR.map(p=>{const i=new Image;i.src=`assets/ink-${p[0]}.webp`;return i});
const show=async(n,quick)=>{const me=++ask;cur=n;const[p,name,fab]=PR[n];[...chips.children].forEach((b,i)=>b.setAttribute("aria-pressed",i===n));$("#nm").textContent=name;$("#still").src=pics[n].src;$("#still").alt=name+" print";cloth(pond,A,fab);if(!A.g)return;try{await pics[n].decode()}catch(e){}if(me!==ask)return;
 A.swim=n===0?7:0;A.to(A.load(pics[n],pics[n].naturalWidth,pics[n].naturalHeight,{band:n===0?[.56,.92]:0}),quick?.01:1.7)};
PR.forEach((p,n)=>{const b=document.createElement("button");b.type="button";b.style.setProperty("--c",p[2]);b.setAttribute("aria-label",p[1]);b.innerHTML=`<img src="assets/ink-${p[0]}.webp" alt="" draggable="false">`;b.onclick=()=>{show(n);if(phone.matches)b.scrollIntoView({behavior:still.matches?"auto":"smooth",inline:"center",block:"nearest"})};chips.append(b)});
chips.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(cur+d+PR.length)%PR.length;show(n);chips.children[n].focus()}});
A.again=()=>show(cur,1);document.fonts.ready.then(()=>{if(A.g)A.size();show(cur)});

/* say it, print it */
const say=$("#say"),B=new Ink($("#ink2"),$("#slot2"),phone.matches?16000:26000),word=$("#word");
const F=[["Black","#151316"],["White","#f7f7f5"],["Navy","#10223f"],["Orange","#f8861d"],["Sea blue","#1f6fb5"]],I=[["Orange","#f8861d"],["White","#ffffff"],["Yellow","#ffd23c"],["Red","#e2372b"],["Black","#151316"],["Sky","#5bb7f0"]],T=["T-shirts","Hoodies","Koozies","Hats","Bags","Aprons","Cups"];
const S={f:0,i:0,t:0};
const text=(s,col)=>{const c=document.createElement("canvas"),q=c.getContext("2d"),[,,W,H]=B.box(),w=s.split(" ").filter(Boolean);let best=null;const f=z=>`400 ${z}px Ram, sans-serif`;
 for(let n=1;n<=Math.min(4,w.length);n++){q.font=f(100);const tot=q.measureText(w.join(" ")).width/n,lines=[];let l="";for(const x of w){const t=l?l+" "+x:x;if(l&&q.measureText(t).width>tot*1.12&&lines.length<n-1){lines.push(l);l=x}else l=t}lines.push(l);const mw=Math.max(...lines.map(x=>q.measureText(x).width)),z=Math.min(W/mw*100*.98,H/(lines.length*.98+.24));if(!best||z>best.z)best={z,lines}}
 const z=best.z*1.0;c.width=W;c.height=H;q.font=f(z);q.textAlign="center";q.textBaseline="alphabetic";q.fillStyle=col;const lh=z*.98,y0=(H-lh*best.lines.length)/2+z*.80;best.lines.forEach((x,i)=>q.fillText(x,W/2,y0+i*lh));return c};
const print=dur=>{if(!B.g)return;const s=word.value.trim()||"Your idea",c=text(s,I[S.i][1]);B.to(B.load(c,c.width,c.height,{cell:phone.matches?2.3:4.4,cols:phone.matches?190:330}),dur||.95)};
const paint=()=>{cloth(say,B,F[S.f][1]);[["#fab","f"],["#inks","i"],["#things","t"]].forEach(([q,k])=>[...$(q).children].forEach((b,n)=>b.setAttribute("aria-pressed",n===S[k])))};
const row=(q,k,L,sw)=>L.forEach((x,n)=>{const b=document.createElement("button");b.type="button";if(sw){b.style.setProperty("--c",x[1]);b.setAttribute("aria-label",x[0])}else b.textContent=x;b.onclick=()=>{S[k]=n;if(k==="f"&&F[n][1]===I[S.i][1]||k==="i"&&F[S.f][1]===I[n][1]){const o=k==="f"?"i":"f";S[o]=k==="f"?(F[n][0]==="White"?0:1):(dark(I[n][1])?1:0)}else if(k==="f"&&F[n][0]==="White"&&I[S.i][0]==="White")S.i=0;else if(k==="i"&&I[n][0]==="White"&&F[S.f][0]==="White")S.f=0;paint();if(k!=="t")print()};$(q).append(b)});
row("#fab","f",F,1);row("#inks","i",I,1);row("#things","t",T);paint();
let tm;word.addEventListener("input",()=>{clearTimeout(tm);tm=setTimeout(print,140)});
word.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();print()}});
B.again=()=>print(.01);document.fonts.ready.then(()=>{if(B.g)B.size()});document.fonts.load("400 40px Ram").then(()=>{let done=0;new IntersectionObserver(([e],o)=>{if(e.isIntersecting&&!done){done=1;print(1.6);o.disconnect()}},{threshold:.35}).observe($("#slot2"));if(still.matches){done=1;print()}});
$("#carry").onclick=()=>{$("#msg").value=`I’d like “${word.value.trim()||"my idea"}” on ${T[S.t].toLowerCase()}, in ${I[S.i][0].toLowerCase()} ink on ${F[S.f][0].toLowerCase()}.`};

/* menu, and links that only look the part */
const menu=$("#menu"),bg=$(".burger"),flip=o=>{menu.classList.toggle("on",o);bg.setAttribute("aria-expanded",o)};bg.onclick=()=>flip(!menu.classList.contains("on"));
document.addEventListener("click",e=>{const a=e.target.closest("a");if(a&&a.hasAttribute("data-x")){e.preventDefault();return}if(a||!e.target.closest("header"))flip(false);if(!e.target.closest(".wall"))pull(-1)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){flip(false);pull(-1)}});

/* the wall: every row filled edge to edge, any print pulls forward */
const wall=$("#wall"),tiles=[...wall.querySelectorAll("button")],ra=tiles.map(b=>+b.style.getPropertyValue("--r"));let held=-1;
const pull=n=>{if(held>=0)tiles[held].setAttribute("aria-pressed",false);held=n;if(n>=0)tiles[n].setAttribute("aria-pressed",true)};
const hang=()=>{const W=wall.clientWidth,gap=phone.matches?4:6,tot=ra.reduce((a,b)=>a+b),rows=Math.max(1,Math.round(tot*(phone.matches?92:W*.125)/W));let i=0,acc=0;
 for(let k=1;k<=rows;k++){const goal=tot*k/rows,st=i;let s=0;while(i<ra.length&&(k===rows||acc+ra[i]/2<=goal)){s+=ra[i];acc+=ra[i];i++}const h=(W-gap*(i-st-1)-.5)/s;let x=0;for(let q=st;q<i;q++){const w=h*ra[q],b=tiles[q];b.parentNode.style.flex=`0 0 ${w}px`;b.style.setProperty("--ox",(x+w/2)/W*100+"%");b.style.setProperty("--oy",k===1?"0%":k===rows?"100%":"50%");b.style.setProperty("--z",Math.max(1.25,Math.min(phone.matches?2:1.7,300/w)));x+=w+gap}}};
new ResizeObserver(hang).observe(wall);tiles[0].tabIndex=0;
tiles.forEach((b,n)=>{b.onclick=()=>pull(held===n?-1:n);b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const m=(n+d+tiles.length)%tiles.length;b.tabIndex=-1;tiles[m].tabIndex=0;tiles[m].focus();pull(m)}}});

/* products: one pool of ink, three things to wear or hold */
const goods=$("#products"),C=new Ink($("#ink3"),$("#slot3"),phone.matches?16000:32000),its=[...$("#items").children],G=["shirts","hoodie","koozies"].map(n=>{const i=new Image;i.src=`assets/${n}.webp`;return i});let gi=0,gask=0;
if(C.g)goods.classList.add("gl3");cloth(goods,C,"#1f6fb5");
const wear=async(n,d)=>{const me=++gask;gi=n;its.forEach((l,i)=>{l.classList.toggle("on",i===n);l.firstElementChild.setAttribute("aria-pressed",i===n)});const im=$("#slot3 img");im.src=G[n].src;im.alt=its[n].firstElementChild.textContent+" printed by Wahoo";if(!C.g)return;try{await G[n].decode()}catch(e){}if(me===gask)C.to(C.load(G[n],G[n].naturalWidth,G[n].naturalHeight,{cols:200}),d||1.3)};
its.forEach((l,n)=>l.firstElementChild.onclick=()=>wear(n));C.again=()=>wear(gi,.01);document.fonts.ready.then(()=>{if(C.g)C.size()});
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){wear(0,1.7);o.disconnect()}},{threshold:.3}).observe($("#slot3"));

$("#form").addEventListener("submit",e=>{e.preventDefault();$("#ok").textContent="This is a design preview. Please contact Wahoo Screen Graphix at 910-297-4827."});
})();
