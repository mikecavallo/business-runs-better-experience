import OUT from './outline.js';
import {note,HZ} from './note.js';
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],sec=$('.grow'),set=$('#set'),cv=$('#view'),hint=$('#hint'),thumb=$('#thumb'),keys=$('#keys');
const KIND=['Violin','Viola','Cello'],RENT=[20,25,45],STR=[['G3','D4','A4','E5'],['C3','G3','D4','A4'],['C2','G2','D3','A3']],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let goal=0,s=0,vs=0,size=-1,yaw=-.45,yawT=-.45,sway=0,vw=0,ring=[0,0,0,0],drag=null,A=null,ctx,muted=false,used=false,raf=0,last=0,lift=0,vl=0,seen=true,playing=[];
// ---- sound: nothing plays until a string is pressed
const buf={};
function play(k,i=size){if(muted)return;used=true;ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();
 const n=STR[i][k],id=n+i,b=buf[id]??=(()=>{const d=note(HZ[n],i,ctx.sampleRate),b=ctx.createBuffer(1,d.length,ctx.sampleRate);b.copyToChannel(d,0);return b})();
 for(const p of playing)p.g.gain.setTargetAtTime(0,ctx.currentTime,.05);
 const src=ctx.createBufferSource(),g=ctx.createGain();g.gain.value=.6;src.buffer=b;src.connect(g).connect(ctx.destination);src.start();playing=[{g}];
 ring=[0,0,0,0];ring[k]=1;const el=keys.children[k];$$('#keys .on').forEach(e=>e.classList.remove('on'));el.classList.add('on');src.onended=()=>el.classList.remove('on');wake()}
$('#mute').onclick=e=>{muted=!muted;e.currentTarget.setAttribute('aria-pressed',muted);if(muted&&ctx)for(const p of playing)p.g.gain.setTargetAtTime(0,ctx.currentTime,.03)};
// ---- size
function show(i){if(i===size)return;size=i;sec.dataset.size=i;
 document.body.dataset.pick=i;$$('#still img').forEach((m,k)=>m.classList.toggle('on',k===i));$$('.roll b').forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('past',k<i)});$('#kind').textContent=KIND[i].toLowerCase();
 $$('.rail button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));set.setAttribute('aria-valuenow',i);set.setAttribute('aria-valuetext',`${KIND[i]}, $${RENT[i]} a month`);
 keys.innerHTML='';STR[i].forEach((n,k)=>{const b=document.createElement('button');b.type='button';b.textContent=n[0];b.setAttribute('aria-label',`Play the open ${n[0]} string`);b.onclick=()=>play(k);keys.append(b)})}
function go(i,sound=true){const was=Math.round(goal);goal=i;hint.classList.add('off');if(calm){s=i;vs=0}if(sound&&used&&i!==was)setTimeout(()=>{if(goal===i&&!drag){show(i);play(0,i)}},calm?0:520);wake()}
$$('.rail button').forEach((b,i)=>b.onclick=()=>go(i));
set.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();go(Math.max(0,Math.min(2,Math.round(goal)+d)))}});
set.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,y:e.clientY,g:goal,m:0,t:e.pointerType,dir:0,lx:e.clientX};try{set.setPointerCapture(e.pointerId)}catch{}});
set.addEventListener('pointermove',e=>{const r=set.getBoundingClientRect();if(!drag){if(e.pointerType==='mouse'&&!calm){yawT=-.45+((e.clientX-r.left)/r.width-.66)*.5;wake()}return}
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y,d=drag.t==='mouse'?dx-dy:dx,span=Math.min(330,r.width*.62);drag.m=Math.max(drag.m,Math.hypot(dx,dy));if(drag.m<6)return;
 let g=drag.g+d/span*2;g=g<0?g*.15:g>2?2+(g-2)*.15:g;drag.dir=g-goal||drag.dir;goal=g;hint.classList.add('off');vw+=(e.clientX-drag.lx)*.0009;drag.lx=e.clientX;if(calm)s=Math.max(0,Math.min(2,goal));wake()});
const up=e=>{if(!drag)return;const d=drag;drag=null;if(d.m<6){if(A&&e.type==='pointerup'){const r=set.getBoundingClientRect(),k=A.pick(e.clientX-r.left,e.clientY-r.top);if(k>=0)play(k)}return}
 const near=Math.round(goal+Math.sign(goal-d.g)*.22),i=Math.max(0,Math.min(2,near));goal=d.g;go(i)};
set.addEventListener('pointerup',up);set.addEventListener('pointercancel',up);
// ---- picture
function fit(){if(!A)return;const r=sec.getBoundingClientRect(),w=r.width,h=r.height,ph=w<=700,tab=w<=1000,c=$('.ctl').getBoundingClientRect();
 const head=$('header').getBoundingClientRect(),top=(tab?head.bottom:head.top)-r.top+(ph?12:tab?26:34),fl=ph?c.top-r.top-30:h-Math.max(28,h*.045);
 // the cello just fits between the bar and the floor; the violin is half as tall, from nearly the same camera
 let v=1480*h/(fl-top);const o={dpr:Math.min(devicePixelRatio||1,2),x:ph?.17:tab?.2:w<1100?.17:.13,foot:1-fl/h,gap:tab?42:95};
 for(let i=0;i<7;i++){A.size(w,h,{...o,view:v});A.build(2);A.draw(2,yaw,0);const[a,b]=A.span();v*=(b-a)/(fl-top);o.foot+=(b-fl)/h}
 A.size(w,h,{...o,view:v});A.fl=fl;A.now=-1;wake()}
function frame(t){raf=0;const dt=Math.min(.034,(t-last)/1000||.016);last=t;
 const k=62/(1+Math.max(0,s)*.75),c=2*.74*Math.sqrt(k);let a=(goal-s)*k-vs*c;if(calm){s=Math.max(0,Math.min(2,goal));vs=a=0}vs+=a*dt;s+=vs*dt;   // bigger instruments answer more slowly
 yaw+=(yawT-yaw)*Math.min(1,dt*5);vw+=(-sway*60-vw*5-(calm?0:a*.006))*dt;sway+=vw*dt;if(calm)sway=vw=0;
 const q=Math.max(-.12,Math.min(2.1,s)),i=Math.max(0,Math.min(2,Math.round(q)));if(Math.abs(goal-i)<.75||drag)show(i);thumb.style.transform=`translateX(${q*$('.rail').clientWidth/3}px)`;
 // carried a little above the floor on the way up, then set down on its endpin
 const held=!calm&&q>1.15&&q<1.955&&(vs>.05||drag);if(held){lift+=(34-lift)*Math.min(1,dt*9);vl=0}else if(lift>0||vl){vl-=1500*dt;lift+=vl*dt;if(lift<=0){lift=0;if(vl<-70){vw+=vl*.0011;vl*=-.24}else vl=0}}
 let buzz=0;ring=ring.map(v=>{v*=Math.exp(-dt*1.5);buzz=Math.max(buzz,v);return v<.02?0:v});
 if(A){if(Math.abs(A.now-q)>.0004){A.build(q);A.now=q}A.draw(q,yaw+vs*-.035,Math.max(-.06,Math.min(.06,sway)),ring,lift);sec.style.setProperty('--floor',A.line().toFixed(1)+'px');if(!hint.classList.contains('off')){const[x]=A.box(),w=hint.offsetWidth;hint.style.transform=`translate(${Math.min(x-w/2,sec.clientWidth-w-16)}px,${A.fl+(sec.clientWidth<701?2:8)}px)`}}
 if(seen&&(Math.abs(goal-s)>.0006||Math.abs(vs)>.0006||Math.abs(yawT-yaw)>.001||Math.abs(sway)>.0004||Math.abs(vw)>.002||lift>0||buzz>.02))wake();else if(!drag&&Math.abs(goal-s)<=.0006){s=goal}}
function wake(){if(!raf)raf=requestAnimationFrame(frame)}
show(0);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;$('#strip').classList.toggle('show',!seen);if(seen)wake()}).observe(sec);
import('./grow.js').then(({make})=>{A=make(cv,OUT,'assets/top.webp',{ready:()=>{fit();requestAnimationFrame(()=>requestAnimationFrame(()=>sec.classList.add('live')))}});window.__grow={get s(){return s},get lift(){return lift},set yaw(v){yawT=v},A}}).catch(()=>{sec.classList.add('flat')});
addEventListener('resize',fit);document.fonts.ready.then(fit);

// ---- lower page: the three outlines at true scale, traced from the same photo
{const S=[[356,1],[410,1.13],[755,2.07]],path=k=>{const[L,w]=S[k],r=OUT.map(([x,v])=>[x*w,-L*(1-v)]),f=p=>p.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L');return'M'+f(r)+'L'+f(r.slice().reverse().map(([x,y])=>[-x,y]))+'Z'},g=$('#nested');if(g)g.innerHTML=[2,1,0].map(k=>`<path data-i="${k}" d="${path(k)}"/>`).join('')}
const form=$('#form');if(form)form.onsubmit=e=>{e.preventDefault();$('#said').textContent='This is a design preview, so nothing was sent. Please call (336) 449-7257 or email info@artleyviolins.com.'};
