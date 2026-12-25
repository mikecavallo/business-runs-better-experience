(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-dead]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
/* menu */
const burger=$('.burger'),menu=$('#menu');const setMenu=o=>{menu.hidden=!o;burger.setAttribute('aria-expanded',o);burger.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''};
burger.onclick=()=>setMenu(menu.hidden);menu.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]:not([data-dead])'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key=='Escape'&&!menu.hidden){setMenu(false);burger.focus()}});matchMedia('(min-width:941px)').addEventListener('change',e=>e.matches&&setMenu(false));

const hd=$(".top");addEventListener("scroll",()=>hd.classList.toggle("stuck",scrollY>120),{passive:true});
/* ---------- the pond ---------- */
const pond=$('#pond'),cv=$('#water'),links=$$('.ripples a');links.forEach((a,i)=>a.style.setProperty('--i',i));
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;uniform vec2 R;uniform float T,H,S,X,D;uniform sampler2D B,A;uniform vec4 K[5];uniform float G[5];uniform float V;uniform vec3 N[6];uniform vec4 Q;
float h2(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 scene(vec2 q){vec2 u=vec2((q.x-X)/(1124.*S),1.-(H-q.y)/(440.*S));u.x=abs(mod(u.x+1.,2.)-1.);
 vec3 c=texture2D(B,vec2(u.x,clamp(u.y,.004,.996))).rgb;if(u.y<.0){float k=clamp(-u.y,0.,1.);c=mix(c,c*vec3(.55,.72,.92),k);}return c*1.09;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;vec3 c;
 if(p.y<H){c=scene(p);}
 else{float d=p.y-H;float L=R.y-H;float z=d/L;vec2 n=vec2(0.);
  float dep=60./(d+14.);vec2 w=vec2((p.x-R.x*.5)*dep*.055,dep*26.);
  n.x=(ns(w*vec2(1.6,1.)+vec2(T*.35,T*.8))-.5)+(ns(w*vec2(4.1,2.3)-vec2(T*.6,T*1.1))-.5)*.6;
  n.y=(ns(w*vec2(1.3,1.6)+vec2(9.-T*.4,T*.7))-.5)+(ns(w*vec2(3.7,3.1)+vec2(T*.5,4.-T*.9))-.5)*.6;
  float hi=0.;vec2 rg=vec2(0.);
  for(int i=0;i<5;i++){float a=G[i];if(a<0.)continue;vec2 q=(p-K[i].xy)/vec2(1.,K[i].w);float r=length(q)+.001;float f=a*150.;float e=exp(-abs(r-f)*.028)*exp(-a*.75);float s=sin((r-f)*.13);rg+=q/r*s*e*9.;hi+=max(s,0.)*e*.32;}
  for(int i=0;i<6;i++){float a=T-N[i].z;if(a>2.6||a<0.)continue;vec2 q=(p-N[i].xy)/vec2(1.,.42);float r=length(q)+.001;float f=a*95.;float e=exp(-abs(r-f)*.06)*exp(-a*1.7);float s=sin((r-f)*.26);rg+=q/r*s*e*4.;hi+=max(s,0.)*e*.16;}
  float am=5.+z*30.;vec2 rq=vec2(p.x+n.x*am+rg.x*2.,H-d*.94-abs(n.y)*am*1.1+rg.y*1.5);rq.y=min(rq.y,H-1.5);
  vec3 rf=scene(rq);rf=mix(rf,scene(rq+vec2(5.,-9.)*(1.+z*2.)),.5);
  vec3 deep=mix(vec3(.18,.38,.34),vec3(.09,.27,.27),z);float fr=mix(.86,.5,smoothstep(0.,1.,z));c=mix(deep,rf*vec3(.86,1.,.95),fr);
  c+=vec3(.75,.88,1.)*(hi+smoothstep(.42,.75,n.y+n.x*.4)*.10*(1.-z*.5));c*=1.-.35*exp(-d*.12);
  for(int i=0;i<5;i++){float a=G[i];if(a<0.)continue;vec2 q=(p-K[i].xy)/vec2(1.,K[i].w);float g=1.-exp(-a*2.6);g*=1.+.12*sin(a*7.)*exp(-a*2.);float an=atan(q.y,q.x);float r=length(q)+sin(an*3.+T*1.1+float(i))*1.6+sin(an*5.-T*.8)*1.1+rg.x*.25;float Rr=K[i].z*g;
   vec2 uv=(p-K[i].xy)/vec2(K[i].z,K[i].z*K[i].w)*.5+.5;uv+=(n*.010+rg*.0009)+vec2(sin(uv.y*22.+T*1.6),0.)*.0022*(1.+3.*exp(-a));uv=clamp(uv,.012,.988);
   vec2 at=vec2((uv.x+float(i))/5.,(uv.y+V)/3.);vec3 im=texture2D(A,at).rgb;im*=1.04;
   float m=smoothstep(Rr+1.5,Rr-1.5,r);float rim=exp(-abs(r-Rr)*.34);float sh=smoothstep(Rr-18.,Rr,r);
   c=mix(c,im*(1.-sh*.18),m*step(1.,Rr));c+=vec3(.9,.97,1.)*rim*.62*step(1.,Rr);c-=.16*exp(-abs(r-Rr-7.)*.2)*step(Rr,r);}
 }
 if(Q.w>0.){vec2 s=(p-Q.xy-vec2(0.,-Q.z))/vec2(Q.w,Q.w*.5);float l=length(s);vec2 sd=(p-Q.xy)/vec2(Q.w,Q.w*.32);c*=1.-.45*smoothstep(1.1,.5,length(sd))*step(H,p.y);c=mix(c,mix(vec3(.16,.17,.18),vec3(.62,.63,.62),clamp(.55-s.y*.6-s.x*.2,0.,1.)),smoothstep(1.06,.94,l));}
 gl_FragColor=vec4(c,1.);}`;
let gl,U,W,HH,H,Sc,Xo,cut=1,rings=[],born=[-9,-9,-9,-9,-9],set=0,drops=[],di=0,stone=null,t0=0,now=0,vis=true,ready=false,raf=0;
function layout(dir=1,x0=null){W=pond.clientWidth;HH=pond.clientHeight;const ph=W<=640;
 H=ph?404:Math.round(HH*.6);Sc=ph?.6:Math.max(W/1124,1.1);const tx=ph?W*.60:Math.min(W*.6,W-300);Xo=tx-617*Sc;if(!ph){Xo=Math.min(0,Math.max(W-1124*Sc,Xo))}
 const L=(ph?708:HH-14)-H;for(const[k,v]of[['h',H],['bx',Xo],['by',H-440*Sc],['bw',1124*Sc],['bh',440*Sc]])pond.style.setProperty('--'+k,v+'px');
 const sz=ph?[92,80,69,58,49].map(v=>v*Math.min(1.1,W/390)):[.112,.098,.084,.072,.062].map(v=>Math.min(v*W,L*v*3.9)),as=ph?.5:.46;
 const ys=ph?[.81,.635,.45,.28,.13]:[.77,.60,.435,.29,.155],xs=ph?[.27,.74,.25,.73,.36]:[.13,.335,.52,.69,.84];
 rings=sz.map((r,i)=>{let x=xs[i];if(dir<0)x=1-x;return{x:x*W,y:H+ys[i]*L,r,a:as}});
 links.forEach((a,i)=>{const g=rings[i];a.style.width=g.r*2+'px';a.style.height=g.r*2*g.a+'px';a.style.transform=`translate(${g.x-g.r}px,${g.y-g.r*g.a}px)`});}
function size(){layout(curDir);if(!gl)return;cut=Math.min(devicePixelRatio||1,W<=640?2:1.5);cv.width=W*cut;cv.height=HH*cut;gl.viewport(0,0,cv.width,cv.height)}
let curDir=1;
function shader(){gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl)return false;
 const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,VS));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error('link');gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 U=n=>gl.getUniformLocation(pr,n);const m={};const u0=U;U=n=>m[n]===undefined?(m[n]=u0(n)):m[n];return true}
const tex=(i,im)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)};
const load=s=>new Promise((k,n)=>{const i=new Image;i.onload=()=>k(i);i.onerror=n;i.src=s});
function draw(){gl.uniform2f(U('R'),W,HH);gl.uniform1f(U('T'),now);gl.uniform1f(U('H'),H);gl.uniform1f(U('S'),Sc);gl.uniform1f(U('X'),Xo);gl.uniform1f(U('D'),cut);gl.uniform1i(U('B'),0);gl.uniform1i(U('A'),1);gl.uniform1f(U('V'),set);
 gl.uniform4fv(U('K[0]'),rings.flatMap(r=>[r.x,r.y,r.r,r.a]));gl.uniform1fv(U('G[0]'),born.map(b=>b<0?-1:Math.max(-1,now-b)));
 const n=[];for(let i=0;i<6;i++){const d=drops[i]||[0,0,-99];n.push(...d)}gl.uniform3fv(U('N[0]'),n);
 let q=[0,0,0,0];if(stone){const s=stone,k=(now-s.t)/s.seg;let i=Math.floor(k),f=k-i;const P=s.path;if(i>=P.length-1)stone=null;else{const a=P[i],b=P[i+1],hop=(i?46-i*6:70);q=[a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f,4*hop*f*(1-f)*(i?1:.5)+(i?0:(1-f)*60),15-9*(k/(P.length-1))]}}
 gl.uniform4f(U('Q'),...q);gl.drawArrays(gl.TRIANGLES,0,3)}
function loop(ms){raf=0;if(!vis)return;now=(ms-t0)/1000;draw();raf=requestAnimationFrame(loop)}
const go=()=>{if(!raf&&ready&&!calm&&vis)raf=requestAnimationFrame(loop)};
let timers=[],thrown=0;
function toss(dir,x0,y0){timers.forEach(clearTimeout);timers=[];curDir=dir||(thrown%2?-1:1);if(thrown)set=(set+1)%3;thrown++;layout(curDir);links.forEach(a=>a.classList.remove('on'));
 if(!ready){links.forEach(a=>{a.style.backgroundPosition=`calc(var(--i)*25%) ${set*50}%`;a.classList.add('on')});return}
 if(calm){born=[0,0,0,0,0];now=30;draw();links.forEach(a=>a.classList.add('on'));return}
 const seg=.30,s0={x:x0??(curDir>0?-40:W+40),y:y0??HH-10};stone={t:now,seg,path:[s0,...rings,{x:rings[4].x+curDir*W*.07,y:H+8}]};
 born=rings.map((r,i)=>now+seg*(i+1));links.forEach((a,i)=>timers.push(setTimeout(()=>a.classList.add('on'),(seg*(i+1)+.35)*1000)))}
let down=null;
const xy=e=>{const r=pond.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
pond.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;const[x,y]=xy(e);if(y>H)down={x,y,t:performance.now()}});
pond.addEventListener('pointermove',e=>{if(!ready||calm)return;const[x,y]=xy(e);if(y<H+4)return;const l=drops[(di+5)%6];if(l&&now-l[2]<.16)return;drops[di]=[x,y,now];di=(di+1)%6});
addEventListener('pointerup',e=>{if(!down)return;const[x,y]=xy(e);const dx=x-down.x;const d=down;down=null;if(Math.abs(y-d.y)>90&&Math.abs(dx)<30)return;toss(Math.abs(dx)>18?Math.sign(dx):(x<W/2?1:-1),x,Math.max(y,H+30))});
addEventListener('pointercancel',()=>down=null);
$('#throw').onclick=()=>toss();
layout();
(async()=>{try{if(!shader())throw 0;const[b,a]=await Promise.all([load('assets/bank.webp'),load('assets/ripples.webp')]);tex(0,b);tex(1,a);size();ready=true;t0=performance.now();now=0;draw();document.documentElement.classList.add('gl');
 if(calm)toss(1);else{go();setTimeout(()=>thrown||toss(1),650)}}catch(e){gl=null;ready=false;document.documentElement.classList.add('nogl');toss(1)}})();
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;document.documentElement.classList.remove('gl');document.documentElement.classList.add('nogl');links.forEach(a=>a.classList.add('on'))});
let lw=0;new ResizeObserver(()=>{if(pond.clientWidth==lw&&pond.clientHeight==HH)return;lw=pond.clientWidth;size();if(ready&&(calm||!raf))draw()}).observe(pond);
new IntersectionObserver(([e])=>{vis=e.isIntersecting;go()}).observe(pond);

/* ---------- wedding film ---------- */
const film=$('.film');let fd=null;film.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'){fd={x:e.clientX,s:film.scrollLeft};film.classList.add('drag')}});addEventListener('pointermove',e=>{if(fd)film.scrollLeft=fd.s-(e.clientX-fd.x)});addEventListener('pointerup',()=>{fd=null;film.classList.remove('drag')});film.addEventListener('dragstart',e=>e.preventDefault());

/* ---------- string lights ---------- */
const den=$('.den'),lc=$('#lights'),lx=lc.getContext('2d'),sw=$('#switch');let on=true,strands=[],lW,lH,lvis=false,lr=0,ptr=null,glow=1;
function hang(){lW=lc.clientWidth;lH=lc.clientHeight;const d=Math.min(devicePixelRatio||1,2);lc.width=lW*d;lc.height=lH*d;lx.setTransform(d,0,0,d,0,0);
 const defs=lW<700?[[-10,24,lW+10,60,.16],[-10,84,lW+10,12,.13]]:[[-10,40,lW*.52,14,.11],[lW*.48,14,lW+10,64,.11],[lW*.40,-6,lW+10,130,.10]];
 strands=defs.map(([x1,y1,x2,y2,sag])=>{const n=Math.max(12,Math.round((x2-x1)/44)),P=[];for(let i=0;i<=n;i++){const k=i/n;P.push({x:x1+(x2-x1)*k,y:y1+(y2-y1)*k+4*sag*(x2-x1)*.5*k*(1-k)})}const L=P.slice(1).map((p,i)=>Math.hypot(p.x-P[i].x,p.y-P[i].y));P.forEach(p=>{p.px=p.x;p.py=p.y});return{P,L}})}
function step(){for(const{P,L}of strands){for(let i=1;i<P.length-1;i++){const p=P[i];let vx=(p.x-p.px)*.985,vy=(p.y-p.py)*.985;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+.16;if(ptr){const dx=p.x-ptr.x,dy=p.y-ptr.y,r=Math.hypot(dx,dy);if(r<60){p.x+=ptr.vx*.10*(1-r/60);p.y+=ptr.vy*.10*(1-r/60)}}}
 for(let k=0;k<6;k++)for(let i=0;i<L.length;i++){const a=P[i],b=P[i+1],dx=b.x-a.x,dy=b.y-a.y,r=Math.hypot(dx,dy)||1,f=(r-L[i])/r/2;const fa=i==0?0:1,fb=i+1==P.length-1?0:1,s=2/(fa+fb||1);if(fa){a.x+=dx*f*s*(fb?1:1);a.y+=dy*f*s}if(fb){b.x-=dx*f*s;b.y-=dy*f*s}}}if(ptr){ptr.vx*=.8;ptr.vy*=.8}}
function paint(){lx.clearRect(0,0,lW,lH);glow+=((on?1:0)-glow)*(calm?1:.09);for(const{P}of strands){lx.strokeStyle='#26211b';lx.lineWidth=2;lx.beginPath();P.forEach((p,i)=>i?lx.lineTo(p.x,p.y):lx.moveTo(p.x,p.y));lx.stroke();
 lx.globalCompositeOperation='lighter';for(let i=1;i<P.length-1;i++){const p=P[i],y=p.y+9;if(glow>.02){const g=lx.createRadialGradient(p.x,y,0,p.x,y,30);g.addColorStop(0,`rgba(255,196,96,${.75*glow})`);g.addColorStop(.25,`rgba(255,160,60,${.26*glow})`);g.addColorStop(1,'rgba(255,140,40,0)');lx.fillStyle=g;lx.fillRect(p.x-30,y-30,60,60)}}
 lx.globalCompositeOperation='source-over';for(let i=1;i<P.length-1;i++){const p=P[i],k=glow;lx.fillStyle='#1a1613';lx.fillRect(p.x-2.5,p.y-1,5,5);lx.fillStyle=`rgb(${90+165*k},${84+150*k},${74+106*k})`;lx.beginPath();lx.ellipse(p.x,p.y+9,4.2,5.4,0,0,7);lx.fill()}}}
function lloop(){lr=0;if(!lvis)return;if(!calm)step();paint();if(!calm)lr=requestAnimationFrame(lloop)}
const barn=$('.barn');barn.addEventListener('pointermove',e=>{const r=lc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;ptr={vx:ptr?x-ptr.x:0,vy:ptr?y-ptr.y:0,x,y}});barn.addEventListener('pointerleave',()=>ptr=null);
sw.onclick=()=>{on=!on;sw.setAttribute('aria-pressed',on);den.classList.toggle('off',!on);if(calm)paint()};
new ResizeObserver(()=>{if(lc.clientWidth!=lW||lc.clientHeight!=lH){hang();paint()}}).observe(lc);new IntersectionObserver(([e])=>{lvis=e.isIntersecting;if(lvis&&!lr)lloop()}).observe(barn);

/* ---------- RV site ---------- */
const plan=$('#plan'),tg=$('#trees');[[60,70,46],[128,36,30],[42,190,38],[104,268,26],[470,60,44],[560,120,52],[500,190,32],[600,250,40],[470,300,30],[580,340,24],[36,330,22]].forEach(([x,y,r])=>{tg.innerHTML+=`<circle cx="${x+5}" cy="${y+7}" r="${r}" fill="#17231d" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r}" fill="#2f6b3c"/><circle cx="${x-r*.2}" cy="${y-r*.22}" r="${r*.62}" fill="#3f8149"/><circle cx="${x-r*.3}" cy="${y-r*.34}" r="${r*.28}" fill="#58975a"/>`});
const park=()=>{plan.classList.remove('in');plan.classList.add('reset');void plan.offsetWidth;plan.classList.remove('reset');requestAnimationFrame(()=>requestAnimationFrame(()=>plan.classList.add('in')))};
$$('[data-m]').forEach(b=>b.onclick=()=>{$$('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x==b));plan.dataset.mode=b.dataset.m;park()});
if(calm)plan.classList.add('in');else{const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();plan.classList.add('in')}},{threshold:.45});io.observe(plan)}

/* ---------- 365 chickens ---------- */
const pc=$('#pan'),px=pc.getContext('2d');let pW=0,ps=[],pv=false,pr0=0,pp=null,heat=0;
function drum(){const o=document.createElement('canvas');o.width=o.height=96;const x=o.getContext('2d');x.translate(48,48);x.scale(1.55,1.55);x.lineCap='round';x.strokeStyle='#f6ecd8';x.lineWidth=5;x.beginPath();x.moveTo(4,4);x.lineTo(17,17);x.stroke();x.fillStyle='#f6ecd8';for(const[a,b]of[[19.5,15.5],[15.5,19.5]]){x.beginPath();x.arc(a,b,3.6,0,7);x.fill()}const g=x.createRadialGradient(-10,-11,2,-5,-5,19);g.addColorStop(0,'#f2b45a');g.addColorStop(.55,'#cf7d27');g.addColorStop(1,'#8f4511');x.fillStyle=g;x.beginPath();x.ellipse(-5,-5,15.5,11.5,Math.PI/4,0,7);x.fill();x.fillStyle='rgba(255,236,190,.55)';x.beginPath();x.ellipse(-10,-8,5,2.2,-.7,0,7);x.fill();return o}
const leg=drum();
function fry(){const w=pc.clientWidth;if(!w)return;pW=w;const d=Math.min(devicePixelRatio||1,2);pc.width=pc.height=w*d;px.setTransform(d,0,0,d,0,0);const R=w*.4;ps=[];for(let i=0;i<365;i++){const r=R*Math.sqrt((i+.5)/365),a=i*2.39996;const x=w/2+r*Math.cos(a),y=w/2+r*Math.sin(a);ps.push({x,y,hx:x,hy:y,vx:0,vy:0,a:i*1.7})}}
function pan(){const w=pW,c=w/2;px.clearRect(0,0,w,w);const D=(r,f)=>{px.fillStyle=f;px.beginPath();px.arc(c,c,r,0,7);px.fill()};D(w*.49,'#0f1312');D(w*.478,'#2b3130');D(w*.455,'#141817');D(w*.44,'#1d2221');const S=w*.076;for(const p of ps){px.save();px.translate(p.x,p.y);px.rotate(p.a);px.drawImage(leg,-S/2,-S/2,S,S);px.restore()}}
function cook(){pr0=0;if(!pv)return;const w=pW,Rm=w*.415;for(const p of ps){if(pp){const dx=p.x-pp.x,dy=p.y-pp.y,r=Math.hypot(dx,dy)||1,q=w*.11;if(r<q){const f=(1-r/q);p.vx+=dx/r*f*1.7+pp.vx*f*.12;p.vy+=dy/r*f*1.7+pp.vy*f*.12;p.a+=(pp.vx-pp.vy)*f*.01}}
p.vx+=(p.hx-p.x)*.012;p.vy+=(p.hy-p.y)*.012;p.vx*=.88;p.vy*=.88;p.x+=p.vx;p.y+=p.vy;p.a+=(p.vx+p.vy)*.012;const ex=p.x-w/2,ey=p.y-w/2,l=Math.hypot(ex,ey);if(l>Rm){p.x=w/2+ex/l*Rm;p.y=w/2+ey/l*Rm}}if(pp){pp.vx*=.8;pp.vy*=.8}pan();pr0=requestAnimationFrame(cook)}
const at=e=>{const r=pc.getBoundingClientRect(),x=(e.clientX-r.left),y=(e.clientY-r.top);pp={vx:pp?x-pp.x:0,vy:pp?y-pp.y:0,x,y}};pc.addEventListener('pointermove',at);pc.addEventListener('pointerdown',at);for(const n of['pointerleave','pointercancel'])pc.addEventListener(n,()=>pp=null);pc.addEventListener('pointerup',e=>e.pointerType!='mouse'&&(pp=null));
new ResizeObserver(()=>{if(pc.clientWidth!=pW){fry();pan()}}).observe(pc);new IntersectionObserver(([e])=>{pv=e.isIntersecting;if(pv&&!pr0&&!calm)cook()}).observe(pc);

/* ---------- gallery ---------- */
const G=[['106','e','Barn set for dinner under string lights and a chandelier'],['174','f','Horse eating in the pasture at sundown'],['214','a','Row of sunflowers'],['070','f','White gazebo with garlands'],['242','a','Crate of striped turban squash'],['068','f','Sitting room with sofas and a chandelier'],['108','e','Centerpiece of cream roses and blue hydrangeas'],['217','a','Watermelon on the vine'],['192','f','Clouds reflected in the pond'],['079','f','Shady nature trail'],['248','a','Fresh strawberries, close up'],['090','e','Gazebo covered in lights at night'],['067','f','Long dining table under chandeliers'],['247','a','Ears of fresh corn'],['085','f','Welcome to Tate Farm sign beside the snowy pond'],['165','f','Livestock behind the fence, past rows of young plants'],['239','a','Pink and purple mums'],['133','f','Tate Farm sign at dusk'],['232','a','Leafy greens in the field'],['066','f','Bedroom with a striped quilt and yellow sofa'],['225','a','Freshly plowed field'],['197','f','Purple sunset over the farm'],['059','f','Red farm buildings behind a green lawn'],['098','e','Tables dressed for a banquet in the barn']];
const wall=$('#wall'),box=$('#box'),bi=$('img',box);let cur=0;G.forEach(([id,g,alt],i)=>{const b=document.createElement('button');b.type='button';b.dataset.g=g;b.innerHTML=`<img src="assets/g-${id}.webp" width="480" height="640" loading="lazy" alt="${alt}">`;b.onclick=()=>{show(i);box.showModal()};wall.append(b)});
const btns=$$('button',wall),show=i=>{cur=i;bi.src=`assets/g-${G[i][0]}.webp`;bi.alt=G[i][2]};
const mv=d=>{let i=cur;do i=(i+d+G.length)%G.length;while(btns[i].hidden);show(i)};
$$('[data-d]',box).forEach(b=>b.onclick=()=>+b.dataset.d?mv(+b.dataset.d):box.close());box.addEventListener('click',e=>e.target==box&&box.close());box.addEventListener('keydown',e=>{if(e.key=='ArrowRight')mv(1);if(e.key=='ArrowLeft')mv(-1)});box.addEventListener('close',()=>btns[cur].focus());
$$('.galhead [data-g]').forEach(b=>b.onclick=()=>{$$('.galhead [data-g]').forEach(x=>x.setAttribute('aria-pressed',x==b));btns.forEach(x=>x.hidden=b.dataset.g!='all'&&x.dataset.g!=b.dataset.g)});
/* form: preview only */
$('#form').addEventListener('submit',e=>{e.preventDefault();let bad=null;$$('input',e.target).forEach(i=>{const x=!i.checkValidity();i.setAttribute('aria-invalid',x);if(x&&!bad)bad=i});const s=$('.say');if(bad){bad.focus();s.textContent='Please fill in your name and a valid email.';return}s.textContent='This is a design preview. Please contact Tate Farm by the Pond at (910) 552-5013.'});
})();
