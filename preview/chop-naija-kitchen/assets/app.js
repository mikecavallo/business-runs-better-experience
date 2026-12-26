(()=>{const $=s=>document.querySelector(s),D=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=innerWidth<=820;
D.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(a)e.preventDefault();if(e.target.closest('#nav a'))nav(false)});
const hd=$('header'),bg=$('.burger'),nav=o=>{hd.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};bg.onclick=()=>nav(!hd.classList.contains('open'));addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)});
// pot
const hero=$('.hero'),pot=$('#pot'),hit=$('#hit'),pad=$('.paddle'),cv=$('#stew'),stop=$('#stop'),again=$('#again'),say=$('#say');
let s=null;try{s=Stew(cv,{small})}catch(e){console.info('pot: clip')}
// no graphics card: the same stew as a recorded clip that plays while the paddle moves
function clip(p){const v=D.createElement('video');Object.assign(v,{muted:true,playsInline:true,preload:'auto',src:'assets/cook.mp4',className:'cook'});v.setAttribute('aria-hidden','true');cv.after(v);pot.classList.add('lite');let t0=p;const L=()=>v.duration||16;v.addEventListener('loadedmetadata',()=>{if(t0)v.currentTime=Math.min(.999,t0)*L()});v.addEventListener('playing',()=>v.classList.add('on'));v.addEventListener('seeked',()=>v.classList.add('on'));
 return{lite:true,st:{get p(){return v.ended?1:v.readyState?v.currentTime/L():t0},set p(x){t0=x;if(v.readyState)v.currentTime=x*L()-.03}},size(){},step(){},draw(){},reset(){v.currentTime=0},run(on,f){if(on&&!v.ended){v.playbackRate=f;if(v.paused)v.play().catch(()=>{})}else if(!v.paused)v.pause()},get w(){return v.videoWidth}}}
if(!s||s.soft)s=clip(0);
let P=0,R=0,x=.42,y=-.1,tx=x,ty=y,a=2.4,drag=false,auto=!rm,seen=true,last=0,raf=0,rest=0,q=1,slow=0,frames=0,done=false,turn=0,loaded=1e9;
const HX=1.75,HY=1.25; // where the hand would be, in pot radii
function fit(){P=pot.offsetWidth;R=P*522/1600;if(s){s.size(Math.min(1300,P*.6625*Math.min(devicePixelRatio||1,small?2:1.6)*q));s.draw()}place()}
function place(){const w=pad.offsetWidth,h=pad.offsetHeight,ang=Math.atan2(HX-x,HY+ -(-y))*0+Math.atan2(HX-x,-(HY-y))*1;const bob=Math.sin(a*2)*.6;pad.style.transform=`translate(${P/2+x*R-w/2}px,${P/2+y*R-h*.865}px) rotate(${ang*180/Math.PI+bob}deg)`}
function finish(){done=true;hero.classList.add('done');again.hidden=false;stop.hidden=true;auto=false;rest=2.2;say.textContent='The jollof rice is ready.';const v=$('#served video');if(!v.getAttribute('src'))v.src=v.dataset.src;if(!rm)v.play().catch(()=>{})}
function tick(n){raf=0;if(!seen||!s)return;const real=(n-last)/1000;let dt=Math.min(.04,real||.016);last=n;
 if(real>0&&real<1&&n>loaded+900&&++frames>4){slow+=(real-slow)*.12;if(frames>24&&(slow>.045&&q>.73||slow>.085&&q>.4)){q*=.72;frames=0;fit()}else if(frames>30&&slow>.1&&!s.lite){s=clip(s.st.p)}}
 if(drag){x+=(tx-x)*Math.min(1,dt*16);y+=(ty-y)*Math.min(1,dt*16)}
 else if(turn>0||auto){const sp=turn>0?4.2:2.05;a+=sp*dt;if(turn>0)turn-=sp*dt;const r=.5+.13*Math.sin(a*.43);const gx=r*Math.cos(a),gy=r*Math.sin(a);x+=(gx-x)*Math.min(1,dt*5);y+=(gy-y)*Math.min(1,dt*5)}
 const ox=tick.x??x,oy=tick.y??y,mv=Math.hypot(x-ox,y-oy);tick.x=x;tick.y=y;
 if(!done){if(s.lite)s.run(drag?mv>.002:auto||turn>0,drag||turn>0?1.8:1);else s.st.p=Math.min(1,s.st.p+Math.min(mv,.08)/15);if(s.st.p>=1)finish()}
 s.step(dt,x,-y);s.draw();place();if(rest>0)rest-=dt;
 if(drag||auto||turn>0||rest>0)go();else if(s.lite)s.run(false)}
function go(){if(!raf&&s){if(!last||performance.now()-last>200)last=performance.now();raf=requestAnimationFrame(tick)}}
function at(e){const b=pot.getBoundingClientRect();let u=(e.clientX-b.left-P/2)/R,v=(e.clientY-b.top-P/2)/R;const d=Math.hypot(u,v);if(d>.8){u*=.8/d;v*=.8/d}tx=u;ty=v}
let moved=0;
hit.addEventListener('pointerdown',e=>{if(e.button)return;moved=0;at(e);if(e.pointerType==='mouse'){hit.setPointerCapture(e.pointerId);drag=true;hero.classList.add('stirred');go()}else hit._t=e.pointerId});
hit.addEventListener('pointermove',e=>{if(hit._t===e.pointerId&&!drag){drag=true;hero.classList.add('stirred')}if(!drag)return;moved+=Math.abs(e.movementX)+Math.abs(e.movementY);at(e);go()});
const up=()=>{hit._t=null;if(drag){drag=false;a=Math.atan2(y,x);rest=1.8;go()}};hit.addEventListener('pointerup',up);hit.addEventListener('pointercancel',up);
hit.addEventListener('click',e=>{if(e.detail&&moved>8)return;hero.classList.add('stirred');a=Math.atan2(y,x);turn=6.3;go()});
stop.onclick=()=>{const on=stop.getAttribute('aria-pressed')!=='true';stop.setAttribute('aria-pressed',on);stop.textContent=on?'Start the stirring':'Stop the stirring';auto=!on;hero.classList.toggle('still',on);if(!on){a=Math.atan2(y,x);go()}};
again.onclick=()=>{done=false;hero.classList.remove('done','still');again.hidden=true;stop.hidden=false;stop.setAttribute('aria-pressed',rm);stop.textContent=rm?'Start the stirring':'Stop the stirring';s.reset();s.st.p=0;auto=!rm;$('#served video').pause();rest=.2;say.textContent='A new pot of stew.';hit.focus({preventScroll:true});go()};
{if(rm){s.st.p=1;for(let i=0;i<260;i++){a+=.05;x=.5*Math.cos(a);y=.5*Math.sin(a);s.step(.03,x,-y)}done=true;hero.classList.add('done');again.hidden=false;stop.hidden=true;$('#served video').src='assets/jollof.mp4'}
 else for(let i=0;i<12;i++)s.step(.03,x,-y);}
fit();let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(fit,120)});addEventListener('load',()=>{loaded=performance.now();fit()});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&(auto||drag||rest>0))go();else if(s.lite)s.run(false)},{rootMargin:'-60px'}).observe(cv);
D.addEventListener('visibilitychange',()=>{last=0});
// food photos: a stack of trays
const tray=$('#tray'),im=[...tray.querySelectorAll('img')],lay=()=>im.forEach((m,i)=>{m.dataset.p=i;m.setAttribute('aria-hidden',i>0)});lay();let busy=false;
function next(){if(busy)return;busy=true;im[0].classList.add('off');setTimeout(()=>{const f=im.shift();im.push(f);lay();f.classList.remove('off');busy=false},rm?0:330)}
$('#next').onclick=next;tray.addEventListener('click',e=>{if(e.target.tagName==='IMG')next()});
// clips play only on screen
new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.getAttribute('src'))v.src=v.dataset.src;if(!rm)v.play().catch(()=>{})}else v.pause()}),{threshold:.2}).observe($('.bowl video'));
new IntersectionObserver(e=>{const v=$('#served video');if(!done)return;e[0].isIntersecting&&!rm?v.play().catch(()=>{}):v.pause()}).observe($('#served'));
// poster hangs and swings
const po=$('#poster'),dl=$('#big');let th=0,om=0,pr=0,plast=0;po.onclick=()=>dl.showModal();dl.onclick=e=>{if(e.target===dl||e.target.closest('button'))dl.close()};
function sw(n){const dt=Math.min(.03,(n-plast)/1000||.016);plast=n;om+=(-th*22-om*1.1)*dt;th+=om*dt;po.style.transform=`rotate(${th}deg)`;if(Math.abs(om)+Math.abs(th)>.04)pr=requestAnimationFrame(sw);else pr=0}
const push=f=>{if(rm)return;om+=f;if(!pr){plast=performance.now();pr=requestAnimationFrame(sw)}};po.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')push(Math.max(-3,Math.min(3,e.movementX*.22)))});
new IntersectionObserver(e=>{if(e[0].isIntersecting)push(17)},{threshold:.35}).observe(po);
// today's hours, on Raleigh time
const d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'America/New_York'}).format());D.querySelectorAll('[data-days]').forEach(e=>e.classList.toggle('now',e.dataset.days.includes(d)));
window.__pot=()=>({p:s&&s.st.p,lite:!!s.lite,q,slow,w:s&&s.w,x,y});
})();
