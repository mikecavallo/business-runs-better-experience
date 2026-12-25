(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)');
root.classList.add('js');
// menu, links without a page, form
const menu=$('#menu'),burger=$('.burger'),shut=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded','false')};
burger.onclick=()=>burger.setAttribute('aria-expanded',String(menu.classList.toggle('open')));
menu.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){shut();burger.focus()}});
$$('[data-none]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact Tarheel Tooling & Precision Machining at 919.965.6160.'});
// shop photos: buttons and mouse drag, normal swiping on touch
const strip=$('#strip');$('.shop .nav').hidden=false;
$$('[data-go]').forEach(b=>b.onclick=()=>strip.scrollBy({left:+b.dataset.go*Math.min(strip.clientWidth*.8,1000),behavior:calm.matches?'auto':'smooth'}));
let sd=null;
strip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;sd={x:e.clientX,l:strip.scrollLeft,v:0,t:e.timeStamp};strip.setPointerCapture(e.pointerId);strip.classList.add('held')});
strip.addEventListener('pointermove',e=>{if(!sd)return;const n=sd.l-(e.clientX-sd.x);sd.v=(n-strip.scrollLeft)/Math.max(1,e.timeStamp-sd.t);sd.t=e.timeStamp;strip.scrollLeft=n});
const letgo=()=>{if(!sd)return;let v=calm.matches?0:Math.max(-3,Math.min(3,sd.v));sd=null;strip.classList.remove('held');let l=performance.now();const f=t=>{const d=Math.min(40,t-l);l=t;if(sd||Math.abs(v)<.03)return;strip.scrollLeft+=v*d;v*=Math.exp(-d/260);requestAnimationFrame(f)};requestAnimationFrame(f)};
strip.addEventListener('pointerup',letgo);strip.addEventListener('pointercancel',letgo);
// gallery: pick a picture, hold a magnifier over it
const look=$('#look'),big=$('#big'),lens=$('#lens'),picks=$$('.picks button');
picks.forEach(b=>b.onclick=()=>{
  picks.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));lens.classList.remove('on');look.classList.add('swap');
  const n=new Image();n.src='assets/'+b.dataset.i+'.webp';const put=()=>{big.width=b.dataset.w;big.height=b.dataset.h;big.src=n.src;big.alt=b.dataset.a;look.classList.remove('swap')};
  setTimeout(()=>n.decode().then(put,put),calm.matches?0:160);
});
function glass(e){
  const r=big.getBoundingClientRect(),w=big.naturalWidth,h=big.naturalHeight;if(!w)return;const k=Math.min(r.width/w,r.height/h),iw=w*k,ih=h*k,x0=r.left+(r.width-iw)/2,y0=r.top+(r.height-ih)/2,x=e.clientX-x0,y=e.clientY-y0;
  if(x<0||y<0||x>iw||y>ih){lens.classList.remove('on');return}
  const Z=1.9,L=lens.clientWidth,o=lens.offsetWidth,q=look.getBoundingClientRect(),up=e.pointerType==='touch'?-L*.75:0;
  lens.style.backgroundImage=`url(${big.currentSrc||big.src})`;lens.style.backgroundSize=`${iw*Z}px ${ih*Z}px`;lens.style.backgroundPosition=`${L/2-x*Z}px ${L/2-y*Z}px`;lens.style.transform=`translate(${e.clientX-q.left-o/2}px,${e.clientY-q.top-o/2+up}px)`;lens.classList.add('on');
}
look.addEventListener('pointermove',glass);look.addEventListener('pointerdown',glass);for(const n of['pointerleave','pointercancel','pointerup'])look.addEventListener(n,e=>{if(n!=='pointerup'||e.pointerType==='touch')lens.classList.remove('on')});

// the lathe: pictures rendered ahead of time, put together on a canvas for any cutter position
const run=$('#run'),pin=$('#pin'),scene=$('#scene'),cv=$('#cv'),cx=cv.getContext('2d'),off=document.createElement('canvas'),ox=off.getContext('2d'),slides=$$('.slides>div'),play=$('#play'),feed=$('#feed');
if(!cx||!ox)return;
const BOX={chuck0:[157,320,758,1074],chuck2:[157,320,731,1074],chuck4:[157,320,758,1074],chuck6:[157,320,762,1077],chuckb:[157,321,763,1077],raw:[563,544,1872,1179],rough:[565,550,1827,1066],fin0:[568,557,1815,1053],fin1:[568,557,1815,1053],fin3:[568,557,1815,1053],face:[562,543,731,948],tool:[153,747,739,1524],saddle:[0,845,1242,1700]};
const cY=Math.cos(24*Math.PI/180),sY=Math.sin(24*Math.PI/180),cE=Math.cos(27*Math.PI/180),sE=Math.sin(27*Math.PI/180),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>x*x*(3-2*x);
const at=(x,y,z)=>[1250+50*((x-13.2)*cY+y*sY),850-50*(-(x-13.2)*sY*sE+y*cY*sE+(z-.4)*cE)]; // cm to picture pixels
const O=at(0,0,0),A=at(1,0,0),ANG=Math.atan2(A[1]-O[1],A[0]-O[0]),SH=Math.hypot(A[0]-O[0],A[1]-O[1])/50,MI=Math.sqrt(1-SH*SH);
const RAW=4.1,STUB=1.6,OUT=26.4;
const fin=x=>1.3*(x<4.2?2.95:x<4.35?2.95-(x-4.2):x<9.6?2.35:x<9.75?2.35-(x-9.6):x<10.3?2.2-.55*Math.sqrt(1-Math.min(1,((10.3-x)/.55))**2):x<13.2?1.65:x<17.6?1.65-.43*(x-13.2)/4.4:x<24.72?1.22:1.22-.28*(x-24.72)/.28);
const rough=x=>1.27*(x<4.9?3.12:x<10.6?2.55:x<15?1.95:x<18.4?1.62:1.42);
const img={};let W=0,H=0,dpr=1,k=1,sx=0,sy=0,ready=false,raf=0,last=0;
let p=.1,goal=.1,auto=0,spin=1,ang=0,light=0,lightTo=0,air=[],mode='scroll',ownScroll=0,seen=true;
// where the cutter is for progress p
function cutter(p){
  if(p<.47){const x=OUT+(STUB-OUT)*(p/.47);return{x,pass:1,r:rough(Math.min(x,25)),y:0,cut:x<25}}
  if(p<.54){const u=(p-.47)/.07,o=Math.min(1,u*5,(1-u)*5);return{x:STUB+(OUT-STUB)*sm(u),pass:2,r:RAW,y:o*1.2,cut:false,back:true}}
  if(p<.93){const x=OUT+(STUB-OUT)*((p-.54)/.39);return{x,pass:3,r:fin(Math.min(x,25)),y:0,cut:x<25}}
  const u=sm((p-.93)/.07);return{x:STUB+(OUT+2-STUB)*u,pass:4,r:RAW,y:Math.min(1,u*6)*1.6,cut:false};
}
// chips: each belongs to one moment of the cut, so running back removes it
let sdv=7;const rnd=()=>(sdv=(sdv*16807)%2147483647)/2147483647,CH=[];
for(let i=0;i<116;i++){const a=i<76?.03+.43*(i+rnd()*.7)/76:.56+.36*(i-76+rnd()*.7)/40,c=cutter(a);if(!c.cut)continue;const back=rnd()<.5,y=back?5.5+rnd()*2.2:-3.6+rnd()*7.6;CH.push({p:a,n:Math.floor(rnd()*8),s:(i<76?1.15:.85)*(.75+rnd()*.5),r:rnd()*6.28,w:(rnd()-.5)*16,x0:c.x,r0:c.r,x1:c.x+(back?1:4)+rnd()*8,y1:y,z1:back?-9.1+rnd()*.3:-13.6+rnd()*.9,h:3.4+rnd()*3,t:-1})}
function S(n,dx=0,dy=0,z=1,ax=0,ay=0){const b=BOX[n];ox.drawImage(img[n],b[0]+dx+(ax-b[0]-dx)*(1-z),b[1]+dy+(ay-b[1]-dy)*(1-z),(b[2]-b[0])*z,(b[3]-b[1])*z)}
function side(x,dir,r){ // clip to one side of the cut; the far side follows the round edge of the bar
  const c=at(x,0,0),co=Math.cos(ANG),si=Math.sin(ANG),F=4000;ox.beginPath();
  if(dir>0&&r){const a0=ANG-Math.PI/2;ox.moveTo(c[0]+si*F,c[1]-co*F);ox.lineTo(c[0]+si*r*50,c[1]-co*r*50);ox.ellipse(c[0],c[1],r*50*MI,r*50,ANG,-Math.PI/2,Math.PI/2,true);ox.lineTo(c[0]-si*F,c[1]+co*F)}
  else{ox.moveTo(c[0]+si*F,c[1]-co*F);ox.lineTo(c[0]-si*F,c[1]+co*F)}
  ox.lineTo(c[0]-si*F+dir*co*F,c[1]+co*F+dir*si*F);ox.lineTo(c[0]+si*F+dir*co*F,c[1]-co*F+dir*si*F);ox.closePath();ox.clip();
}
function part(n,x0,r0,x1,a=1){ox.save();if(x0>-9)side(x0,1,r0);if(x1<90)side(x1,-1);ox.globalAlpha=a;S(n);ox.restore()}
function face(x,r){const c=at(x,0,0);S('face',c[0]-O[0],c[1]-O[1],r/RAW,c[0],c[1])}
function shine(x,r){part('fin0',x,r,99);const v=light;if(v<-.02)part('fin1',x,r,99,Math.min(1,-v));if(v>.02)part('fin3',x,r,99,Math.min(1,v))}
function chip(c,X,Y,s,r,a=1){const q=150*.72*s;ox.save();ox.globalAlpha=a;ox.translate(X,Y);ox.rotate(r);ox.drawImage(img.chips,c*img.cw,0,img.cw,img.cw,-q/2,-q/2,q,q);ox.restore()}
function draw(now){
  const c=cutter(p),x=Math.max(c.x,STUB),e=at(c.x,0,0),dx=e[0]-O[0],dy=e[1]-O[1];
  ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,off.width,off.height);ox.setTransform(dpr*k,0,0,dpr*k,dpr*sx,dpr*sy);ox.imageSmoothingQuality='low';
  if(spin<1){const i=((Math.floor(ang/30)%4)+4)%4;S('chuck'+i*2)}if(spin>0){ox.globalAlpha=spin;S('chuckb');ox.globalAlpha=1}
  for(const q of CH)if(q.p<=p&&q.t<0){const g=at(q.x1,q.y1,q.z1);chip(q.n,g[0],g[1],q.s,q.r+q.w*.4)}
  S('saddle',dx,dy);
  const bx=Math.min(x,25);
  if(c.pass===1){part('raw',-99,0,bx);if(bx<25){face(bx,RAW);part('rough',bx,rough(bx),99)}}
  else{part('raw',-99,0,STUB);face(STUB,RAW);
    if(c.pass===4)shine(STUB,fin(STUB));
    else{const m=c.pass===2||bx>24.9?99:bx;part('rough',STUB,rough(STUB),m);if(m<25){if(rough(m)-fin(m)>.02)face(m,rough(m));shine(m,fin(m))}}}
  const t=at(c.x,-c.r-c.y,0);S('tool',t[0]-O[0],t[1]-O[1]);
  if(c.cut){ // the chip still curling off the edge
    const g=p*90,i=Math.floor(g)%3,f=g%1;chip([1,2,5][i],t[0]+6+20*f,t[1]-22-10*f,(.45+.65*f)*(c.pass===1?1:.7),-g*2.4);
    if(auto>.02){ox.globalAlpha=Math.min(1,auto)*.9;const G=ox.createRadialGradient(t[0],t[1]-3,0,t[0],t[1]-3,34);G.addColorStop(0,'#fff');G.addColorStop(.3,'rgba(255,238,205,.75)');G.addColorStop(1,'rgba(255,225,170,0)');ox.fillStyle=G;ox.fillRect(t[0]-34,t[1]-37,68,68);ox.globalAlpha=1}
  }
  for(const q of air){const u=cl((now-q.t)/760),a=at(q.x0,-q.r0,0),b=at(q.x1,q.y1,q.z1);chip(q.n,a[0]+(b[0]-a[0])*u+60*Math.sin(u*Math.PI),a[1]+(b[1]-a[1])*u*u-q.h*50*Math.sin(u*Math.PI*.9)*(1-u*.5),q.s*(1+.45*Math.sin(Math.PI*u)),q.r+q.w*(.4-(1-u)))}
  cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(off,0,0);
}
const wake=()=>{if(!raf&&ready&&seen)raf=requestAnimationFrame(tick)};
let slide=-1;
function words(){const s=p<.36?0:p<.74?1:2;if(s!==slide){slide=s;slides.forEach((d,i)=>d.classList.toggle('on',i===s))}feed.value=Math.round(p*1000);feed.setAttribute('aria-valuetext',Math.round(p*100)+' percent done')}
function tick(now){
  raf=0;const dt=last?Math.min(.05,(now-last)/1000):.016;last=now;let move=false;const c=calm.matches,was=p;
  if(mode==='play'){goal=Math.min(1,goal+dt/9);if(goal>=1&&p>=1)stop()}
  const d=goal-p,step=c?Math.abs(d):Math.max(Math.abs(d)*(1-Math.exp(-dt*7)),.0004);p=Math.abs(d)<=step?goal:p+Math.sign(d)*Math.min(step,dt*.55);
  if(p!==was){move=true;for(const q of CH){if(q.p<=p&&q.p>was&&!c&&d>0){q.t=now;air.push(q)}else if(q.p>p&&q.t>=0){q.t=-1;air=air.filter(a=>a!==q)}}words()}
  air=air.filter(q=>{if(now-q.t<760)return true;q.t=-1;return false});if(air.length)move=true;
  const cut=p!==was&&cutter(p).cut?1:0;auto+=(cut-auto)*(1-Math.exp(-dt*(cut?14:6)));if(auto>.02)move=true;else auto=0;
  const sp=p<.985&&(p!==was||now-moved<450)?1:0;if(p!==was)moved=now;if(spin!==sp){spin=c?sp:spin+cl(sp-spin,-dt*1.6,dt*5);move=true}else if(sp&&p===was)move=true;ang+=dt*spin*420;
  const lt=p>.93?(lightTo||Math.sin((p-.93)/.07*Math.PI*2)):Math.sin(p*40)*.35;const l2=c?lt:light+(lt-light)*(1-Math.exp(-dt*8));if(Math.abs(l2-lt)>.004){light=l2;move=true}else if(light!==lt){light=lt;move=true}
  draw(now);if(move)wake();else last=0; // nothing changed: stop drawing
}
let moved=0;
function fromScroll(){const r=run.getBoundingClientRect(),n=r.height-pin.offsetHeight,y=cl((parseFloat(getComputedStyle(pin).top)-r.top)/n);return .16+.84*cl(y/.9)}
function stop(){if(mode==='play'){mode='hold';play.textContent='Run it again'}}
let lastY=scrollY;
addEventListener('scroll',()=>{if(!ready||Math.abs(scrollY-lastY)<3)return;lastY=scrollY;if(!seen)return;if(mode!=='scroll'){mode='scroll';play.textContent='Run the lathe'}goal=fromScroll();wake()},{passive:true});
play.onclick=()=>{if(mode==='play'){mode='hold';goal=p;play.textContent='Run the lathe';return}if(p>.95||goal>.95){goal=p=.02;air=[];CH.forEach(q=>q.t=-1);spin=1}mode='play';play.textContent='Stop';if(calm.matches){goal=1}wake()};
feed.addEventListener('input',()=>{mode='hold';play.textContent='Run the lathe';goal=feed.value/1000;wake()});
// drag the cutter itself; sideways only, so a finger can still scroll the page
let dr=null;const near=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left-sx)/k,y=(e.clientY-r.top-sy)/k,c=cutter(p),t=at(c.x,-c.r-c.y,0),X=x-t[0]+O[0],Y=y-t[1]+O[1];return X>130&&X<800&&Y>700&&Y<1560};
cv.addEventListener('pointerdown',e=>{if(!ready||e.button||!near(e))return;const c=cutter(p);dr={x:e.clientX,cx:c.x,pass:p<.5?1:3,id:e.pointerId};cv.setPointerCapture(e.pointerId);cv.classList.add('held')});
cv.addEventListener('pointermove',e=>{
  if(!dr){if(e.pointerType==='mouse'){cv.classList.toggle('hot',near(e));if(p>.93&&ready){lightTo=cl((e.clientX/W-.45)*2.6,-1,1)||.01;wake()}}return}
  const x=cl(dr.cx+(e.clientX-dr.x)/(k*50*cY),STUB,OUT),u=(OUT-x)/(OUT-STUB);mode='hold';play.textContent='Run the lathe';
  if(dr.pass===1&&u>=.999&&p>.46){dr={x:e.clientX,cx:OUT,pass:3,id:dr.id};return}
  goal=dr.pass===1?.47*u*.9999:.54+.389*u;wake();
});
const lift=()=>{if(dr){dr=null;cv.classList.remove('held')}};cv.addEventListener('pointerup',lift);cv.addEventListener('pointercancel',lift);
function size(){
  const w=pin.clientWidth,h=pin.clientHeight,a=pin.getBoundingClientRect(),b=scene.getBoundingClientRect();if(!w||!h)return;
  k=b.width/2500;sx=b.left-a.left;sy=b.top-a.top;const d=Math.min(2,devicePixelRatio||1,Math.sqrt(3.4e6/(w*h)));
  if(w!==W||h!==H||d!==dpr||!cv.width){W=w;H=h;dpr=d;cv.width=off.width=Math.round(w*d);cv.height=off.height=Math.round(h*d)}
  if(ready){shrink();draw(performance.now());wake()}
}
const full={};
function shrink(){for(const n in BOX){const b=BOX[n],w=Math.round((b[2]-b[0])*k*dpr),im=full[n];if(w<im.width*.85){const c=document.createElement('canvas');c.width=w;c.height=Math.round((b[3]-b[1])*k*dpr);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);img[n]=c}else img[n]=im}img.chips=full.chips;img.cw=full.chips.height}
(async()=>{
  const suf=matchMedia('(max-width:860px)').matches?'-s':'';
  await Promise.all([...Object.keys(BOX),'chips'].map(async n=>{const i=new Image();i.src='assets/'+n+(n==='chips'?'':suf)+'.webp';await i.decode();full[n]=i}));
  size();ready=true;goal=p=fromScroll();if(p<.17)p=calm.matches?p:.1;lastY=scrollY;shrink();words();draw(performance.now());root.classList.add('live');play.hidden=false;$('#feedl').hidden=false;
  new ResizeObserver(size).observe(pin);new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){if(mode==='scroll')goal=fromScroll();wake()}else if(mode==='play'){mode='hold';play.textContent='Run the lathe'}}).observe(pin);
  moved=performance.now();wake();
})().catch(()=>{});
})();
