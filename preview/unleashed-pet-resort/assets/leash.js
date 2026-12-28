/* The leash is a small rope simulation. The dog is film: idle, run, wait, back. */
(()=>{
let cx;
const $=s=>document.querySelector(s),hero=$('.hero'),scene=$('#scene'),cv=$('#rope'),ctx0=cv.getContext('2d'),word=$('#word'),go=$('#go'),say=$('#say');
const still=(cx=ctx0,matchMedia('(prefers-reduced-motion:reduce)')),phone=matchMedia('(max-width:560px),(max-width:1100px) and (orientation:portrait)');
const RING=[.3451,.632],FPS=4;
const X={idle:[.297],run:[.297,.3,.31,.345,.414,.478,.537,.59,.625,.65,.67,.685,.69,.69,.685,.675,.668,.66,.652,.646,.642],wait:[.642],back:[.642,.63,.61,.53,.43,.37,.3,.24,.23,.245,.268,.285,.294,.297,.297,.297,.297]};
let state='idle',W=0,H=0,sw=0,sh=0,cam=0,camV=0,dpr=1,on=true,raf=0,last=0;

/* ---- film ---- */
const V={};
function film(n,loop){
  if(V[n])return V[n];
  const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.loop=loop;v.preload='auto';v.tabIndex=-1;
  for(const [e,t] of [['webm','video/webm'],['mp4','video/mp4']]){const s=document.createElement('source');s.src=`assets/${n}.${e}`;s.type=t;v.append(s)}
  scene.append(v);return V[n]=v;
}
let shown=$('#s-idle');
function show(el){if(el===shown)return;el.classList.add('on');el.style.zIndex=2;const o=shown;shown=el;o.style.zIndex=1;requestAnimationFrame(()=>requestAnimationFrame(()=>{o.classList.remove('on');el.style.zIndex='';if(o.pause)o.pause()}))}
function play(n,loop,fallback){
  return new Promise(done=>{
    const v=film(n,loop);let ok=false;v.currentTime=0;
    const start=()=>{if(ok)return;ok=true;clearTimeout(t);show(v);done(v)};
    const t=setTimeout(()=>{if(!ok){ok=true;v.pause();if(fallback)show(fallback);done(null)}},2600);
    const p=v.play();if(p)p.catch(()=>{});
    if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(start);else v.addEventListener('timeupdate',start,{once:true});
  });
}
const far=$('#s-far');
function ended(v){return new Promise(r=>{if(!v)return setTimeout(r,500);v.addEventListener('ended',r,{once:true});setTimeout(r,(v.duration||5)*1000+1500)})}

/* ---- rope ---- */
const N=26;let p=[],A=[0,0],seg=10,full=10,reel=1,hold=null,ptr=[0,0],down=[0,0],clip='on',snapT=0,away=0;
const ring=()=>[RING[0]*sw-cam,scene.offsetTop+RING[1]*sh];
function anchor(){const r=word.getBoundingClientRect(),h=hero.getBoundingClientRect(),f=parseFloat(getComputedStyle(word).fontSize);
  return[r.right-h.left-f*.13,r.top-h.top+f*.5,f]}
function measure(first){
  const b=hero.getBoundingClientRect();W=b.width;H=b.height;sw=scene.offsetWidth;sh=scene.offsetHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;
  A=anchor();cam=target();place();
  const R=ring(),d=Math.hypot(R[0]-A[0],R[1]-A[1]);full=d*(phone.matches?1.16:H<740?1.13:1.3)/(N-1);seg=full*reel;
  if(first||clip==='on'){p=[];for(let i=0;i<N;i++){const t=i/(N-1);p.push([A[0]+(R[0]-A[0])*t,A[1]+(R[1]-A[1])*t+Math.sin(t*Math.PI)*60,0,0])}p.forEach(q=>{q[2]=q[0];q[3]=q[1]});for(let k=0;k<240;k++)step(1/60)}
  draw();
}
function target(){
  if(sw<=W+1)return 0;let x=.297;const v=V[state];
  if(state==='run'||state==='back'){const t=X[state],k=v?v.currentTime*FPS:0,i=Math.min(t.length-1,Math.floor(k)),j=Math.min(t.length-1,i+1);x=t[i]+(t[j]-t[i])*(k-i)}
  else if(state==='wait')x=.642;
  return Math.max(0,Math.min(sw-W,(x+(state==='wait'?.03:.055))*sw-W*.5));
}
function place(){scene.style.transform=`translate3d(${-cam.toFixed(2)}px,0,0)`}
function step(dt){
  const g=2600*dt*dt,R=ring(),want=clip==='off'?(phone.matches?.16:.12):1;
  if(clip!=='off'||away>.12)reel+=(want-reel)*Math.min(1,dt*(clip==='off'?6:9));if(clip==='off')away+=dt;else away=0;
  seg=full*reel;
  const air=clip==='off'&&reel-want>.02&&away>.12?.86:.985;
  for(let i=1;i<N;i++){const q=p[i],vx=(q[0]-q[2])*air,vy=(q[1]-q[3])*air;q[2]=q[0];q[3]=q[1];q[0]+=vx;q[1]+=vy+g}
  if(clip==='back'){snapT=Math.min(1,snapT+dt*2.6)}
  for(let k=0;k<28;k++){
    p[0][0]=A[0];p[0][1]=A[1]+A[2]*.3;
    if(clip==='on'&&hold!==N-1){p[N-1][0]=R[0];p[N-1][1]=R[1]}
    if(clip==='back'){const e=1-Math.pow(1-snapT,3);p[N-1][0]+=(R[0]-p[N-1][0])*e;p[N-1][1]+=(R[1]-p[N-1][1])*e}
    if(hold!==null){p[hold][0]=ptr[0];p[hold][1]=ptr[1]}
    for(let i=0;i<N-1;i++){const a=p[i],b=p[i+1];let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const f=(d-seg)/d,l=i===0||i===hold,r=(i+1===N-1&&clip!=='off')||i+1===hold,wa=l?0:r?1:.5,wb=r?0:l?1:.5;a[0]+=dx*f*wa;a[1]+=dy*f*wa;b[0]-=dx*f*wb;b[1]-=dy*f*wb}
  }
  if(clip==='back'&&snapT>=1)clip='on';
  if(clip==='on'&&hold!==null){const d=Math.hypot(ptr[0]-R[0],ptr[1]-R[1])-(N-1-hold)*seg;if(d>38)unclip()}
}
/* drawing */
function curve(o,to){cx.beginPath();cx.moveTo(p[0][0]+o,p[0][1]+o);for(let i=1;i<to-1;i++){const mx=(p[i][0]+p[i+1][0])/2,my=(p[i][1]+p[i+1][1])/2;cx.quadraticCurveTo(p[i][0]+o,p[i][1]+o,mx+o,my+o)}cx.lineTo(p[to-1][0]+o,p[to-1][1]+o)}
function band(path,w){
  cx.lineCap='round';cx.lineJoin='round';
  cx.strokeStyle='#7d0b1a';cx.lineWidth=w+1.6;path(0);cx.stroke();
  cx.strokeStyle='#cf1830';cx.lineWidth=w-.6;path(0);cx.stroke();
  cx.strokeStyle='rgba(255,150,150,.5)';cx.lineWidth=1;cx.setLineDash([4,3.4]);path(-w*.22);cx.stroke();cx.setLineDash([]);
}
function draw(){
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
  const w=phone.matches?6.5:8.5,f=A[2];
  cx.save();cx.translate(5,8);cx.strokeStyle='rgba(18,48,26,.13)';cx.lineWidth=w;cx.lineCap='round';curve(0,N-1);cx.stroke();cx.restore();
  handle(w,f);
  band(o=>curve(o,N-1),w);
  hook();
}
/* the handle is slung over the letter from behind, so every letter stays whole */
function handle(w,f){
  const x=A[0],y=A[1],s=f*.135,t=y-f*.47;
  band(o=>{cx.beginPath();cx.moveTo(x+o,y+f*.3);cx.bezierCurveTo(x-s*1.25+o,y,x-s*.75+o,t,x+f*.045+o,t);cx.bezierCurveTo(x+s*1.75+o,t,x+s*1.2+o,y,x+o,y+f*.3)},w*.8);
}
function metal(x0,x1){const g=cx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#6d7377');g.addColorStop(.28,'#f4f6f7');g.addColorStop(.5,'#b4babd');g.addColorStop(.72,'#7f868a');g.addColorStop(1,'#3f4549');return g}
function hook(){
  const a=p[N-1],b=p[N-3],k=phone.matches?.82:1.05;let an=Math.atan2(a[1]-b[1],a[0]-b[0])-Math.PI/2;
  cx.save();cx.translate(a[0],a[1]);cx.rotate(an);cx.scale(k,k);cx.translate(0,-31);
  cx.fillStyle='#7d0b1a';cx.beginPath();cx.roundRect(-5.5,-13,11,12,2.5);cx.fill();
  cx.lineWidth=3;cx.strokeStyle=metal(-7,7);cx.beginPath();cx.roundRect(-6.5,-4,13,6,3);cx.stroke();
  cx.fillStyle=metal(-4,4);cx.beginPath();cx.roundRect(-3.4,2,6.8,8,2);cx.fill();
  const open=clip==='off'?1:0;
  cx.lineWidth=4.4;cx.lineCap='round';cx.strokeStyle=metal(-9,9);cx.beginPath();cx.moveTo(-4,11);cx.bezierCurveTo(-10,16,-10,31,0,32);cx.bezierCurveTo(6,32,8.6,28,8.2,24);cx.stroke();
  cx.lineWidth=3;cx.beginPath();cx.moveTo(3.4,11);cx.lineTo(open?1.5:8.2,open?21:23);cx.stroke();
  cx.fillStyle='#eceff0';cx.beginPath();cx.arc(5.6,15,2.1,0,7);cx.fill();
  cx.restore();
  if(clip==='on'&&state==='idle'&&hold===null&&!still.matches){const t=(performance.now()%2400)/2400,r=16+t*24;cx.strokeStyle=`rgba(255,255,255,${.95*(1-t)})`;cx.lineWidth=2.5;cx.beginPath();cx.arc(a[0],a[1]-14,r,0,7);cx.stroke()}
}
/* ---- loop ---- */
let acc=0;
function tick(t){
  raf=0;if(!on)return;
  const dt=Math.min(.05,(t-last)/1000||.016);last=t;acc+=dt;let c=0;
  const want=target();cam+=(want-cam)*Math.min(1,dt*(state==='run'?5:4));place();
  while(acc>1/60&&c<3){step(1/60);acc-=1/60;c++}if(c===3)acc=0;
  draw();raf=requestAnimationFrame(tick);
}
const wake=()=>{if(!raf&&on){last=performance.now();raf=requestAnimationFrame(tick)}};

/* ---- the moment ---- */
let busy=false;
function label(t,off){go.textContent=t;go.setAttribute('aria-disabled',off?'true':'false')}
async function unclip(){
  if(busy||clip!=='on')return;busy=true;clip='off';
  if(hold===null){p[N-1][2]=p[N-1][0]-9;p[N-1][3]=p[N-1][1]+11}
  far.src||(far.src=far.dataset.src);
  if(still.matches){state='wait';show(far);cam=target();place();for(let i=0;i<300;i++)step(1/60);draw();label('Call your dog back');say.textContent='The leash is off. The dog looks back at you from the grass.';busy=false;return}
  label('Off it goes',true);say.textContent='The leash is off. The dog runs through the grass.';
  film('back',false);
  const v=await play('run',false,far);state='run';
  await ended(v);
  if(v)await play('wait',true,far);state='wait';
  label('Call your dog back');say.textContent='The dog turns and looks back at you.';busy=false;
}
async function call(){
  if(busy||state!=='wait')return;busy=true;
  if(still.matches){state='idle';show($('#s-idle'));cam=target();place();clip='on';measure();label('Unclip the leash');say.textContent='The dog is back beside you, leash on.';busy=false;return}
  label('Here it comes',true);say.textContent='The dog runs back to you.';
  const v=await play('back',false,$('#s-idle'));state='back';
  await ended(v);
  if(v)await play('idle',true,$('#s-idle'));state='idle';snapT=0;clip='back';
  label('Unclip the leash');say.textContent='The dog is back beside you, leash on.';busy=false;
}
go.addEventListener('click',()=>{if(go.getAttribute('aria-disabled')==='true')return;state==='wait'?call():unclip()});

/* drag any part of the leash, or tap the clip */
const at=e=>{const b=hero.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
function near(q){let b=-1,d=1e9;for(let i=2;i<N;i++){const e=Math.hypot(p[i][0]-q[0],p[i][1]-q[1]);if(e<d){d=e;b=i}}const c=Math.hypot(p[N-1][0]-q[0],p[N-1][1]-14-q[1]);if(c<46)return N-1;return d<26?b:-1}
hero.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;const q=at(e),i=near(q);if(i<0)return;e.preventDefault();hold=i;ptr=q;down=q;hero.setPointerCapture(e.pointerId);hero.style.cursor='grabbing';wake()});
hero.addEventListener('touchstart',e=>{const t=e.touches[0];if(!e.target.closest('a,button')&&near(at(t))>=0)e.preventDefault()},{passive:false});
hero.addEventListener('pointermove',e=>{const q=at(e);if(hold!==null)ptr=q;else hero.style.cursor=near(q)>=0?'grab':''});
const drop=()=>{if(hold===null)return;const tap=Math.hypot(ptr[0]-down[0],ptr[1]-down[1])<6,was=hold;hold=null;hero.style.cursor='';if(tap&&was===N-1)clip==='on'?unclip():state==='wait'&&call()};
hero.addEventListener('pointerup',drop);hero.addEventListener('pointercancel',drop);

/* ---- start ---- */
new IntersectionObserver(([e])=>{on=e.isIntersecting;const v=shown.play&&shown;if(on){if(v&&v.loop)v.play().catch(()=>{});wake()}else if(v&&v.loop)v.pause()}).observe(hero);
let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{measure();wake()},120)});
measure(true);document.fonts.ready.then(()=>measure());
if(document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',()=>measure());
if(still.matches){on=true;draw()}else{wake();play('idle',true,$('#s-idle'));setTimeout(()=>film('run',false),1500)}

const m=$('.menu'),l=$('#links');m.addEventListener('click',()=>{const o=m.getAttribute('aria-expanded')!=='true';m.setAttribute('aria-expanded',o);l.classList.toggle('open',o)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&l.classList.contains('open')){m.click();m.focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('[data-still]');if(a)e.preventDefault();else if(l.classList.contains('open')&&!e.target.closest('nav'))m.click()});
l.addEventListener('click',e=>{if(e.target.closest('a[href="#contact"]')&&l.classList.contains('open'))m.click()});
})();
