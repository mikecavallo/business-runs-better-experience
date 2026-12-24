(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)');
/* the yard: stone hangs from a lifting bar and really swings */
const D=[['blue','Blue slab','Soft blue stone with cream veins.','A slab of blue stone with cream veins','50% 60%',750/971],
['agate','Blue agate','Slices of agate, lit from behind.','Blue and white agate slices glowing with light behind them','50% 60%',750/1022],
['island','Kitchen island','Pale stone across the whole island, with the sink cut in.','A large pale stone kitchen island with fine gray veins','30% 62%'],
['basin','Stone sink','A basin in the same stone as the counter around it.','A white veined stone sink and counter with wall-mounted taps','60% 78%'],
['fireplace','Fireplace','Dark bands run across the surround and down to the hearth.','A fireplace faced in dark banded stone','20% 90%'],
['shower','Shower walls','Tall veined panels, with corner shelves to match.','A walk-in shower with tall white veined walls','40% 30%']];
const stage=$('#stage'),rack=$('#rack'),piece=$('#piece'),els=[...stage.querySelectorAll('.rig')];
const R=els.map((e,i)=>({e,h:e.querySelector('.hang'),im:e.querySelector('img'),x:0,v:0,t:0,q:0,w:0,on:i===0}));let A=R[0],B=R[1],cur=0,raf=0,last=0,drag=null;
const bt=D.map((d,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',d[1]);b.setAttribute('aria-pressed',i===0);b.style.backgroundImage=`url(assets/${d[0]}.webp)`;b.style.backgroundPosition=d[4];b.onclick=()=>go(i,i>cur?1:-1);rack.append(b);return b});
const put=r=>{r.e.style.transform=`translate3d(${r.x.toFixed(2)}px,0,0)`;r.h.style.transform=`rotate(${r.q.toFixed(4)}rad)`};
function go(i,dir){i=(i+D.length)%D.length;if(i===cur)return;cur=i;const d=D[i],W=stage.offsetWidth/2+Math.min(560,innerWidth*.6);
 [A,B]=[B,A];B.t=-dir*W;A.im.src=`assets/${d[0]}.webp`;A.im.alt=d[3];A.h.style.setProperty('--a',d[5]||1);B.im.alt='';A.x=dir*W;A.v=0;A.t=0;A.q=0;A.w=0;A.on=true;A.e.hidden=false;
 bt.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));piece.innerHTML='';const b=document.createElement('b'),s=document.createElement('span');b.textContent=d[1];s.textContent=d[2];piece.append(b,s);
 if(still.matches){A.x=0;put(A);B.e.hidden=true;B.on=false;return}put(A);kick()}
function tick(t){raf=0;let dt=Math.min(.034,(t-last)/1000||.016);last=t;let busy=!!drag;
 for(const r of R){if(!r.on)continue;for(let n=0;n<4;n++){const h=dt/4,held=drag&&drag.r===r,k=held?260:46,c=held?30:11.5,a=-k*(r.x-r.t)-c*r.v;r.v+=a*h;r.x+=r.v*h;r.w+=(-17*Math.sin(r.q)-1.9*r.w-a*Math.cos(r.q)/1350)*h;r.q+=r.w*h;r.q=Math.max(-.3,Math.min(.3,r.q))}
  if(Math.abs(r.x-r.t)+Math.abs(r.v)*.1+Math.abs(r.q)*300+Math.abs(r.w)*80>.6)busy=true;else{r.x=r.t;r.v=r.q=r.w=0}
  if(r===B&&Math.abs(r.x-r.t)<30){r.on=false;r.e.hidden=true}else put(r)}
 Y.ticks++;if(busy)raf=requestAnimationFrame(tick)}
const kick=()=>{if(!raf&&!still.matches){last=performance.now();raf=requestAnimationFrame(tick)}};
stage.addEventListener('pointerdown',e=>{if(e.button||drag)return;drag={r:A,id:e.pointerId,x:e.clientX,o:A.x,lx:e.clientX,lt:e.timeStamp,v:0};stage.setPointerCapture(e.pointerId);kick()});
stage.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dt=e.timeStamp-drag.lt;if(dt>0){drag.v=drag.v*.6+(e.clientX-drag.lx)/dt*.4;drag.lx=e.clientX;drag.lt=e.timeStamp}if(!still.matches){drag.r.t=drag.o+e.clientX-drag.x;kick()}});
const end=e=>{if(!drag||e.pointerId!==drag.id)return;const m=e.clientX-drag.x,g=drag,go2=e.type==='pointerup'&&(Math.abs(m)>90||Math.abs(g.v)>.45&&Math.abs(m)>24);drag=null;if(g.r!==A)return;A.t=0;if(go2)go(cur+(m<0?1:-1),m<0?1:-1);kick()};
stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
const Y=window.__yard={ticks:0,get cur(){return cur},R};
// say hello once: a small sway when the yard comes into view
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();D.forEach(d=>{new Image().src=`assets/${d[0]}.webp`});if(!still.matches){A.w=.3;kick()}}},{threshold:.35}).observe(stage);

/* the color wheel */
const cast=$('#cast'),wheel=$('#wheel'),dot=$('#dot'),mixed=$('#mixed'),plain=$('#plain');let hue=205,sat=0;
const names=[[12,'Brick'],[32,'Clay'],[50,'Sand'],[72,'Straw'],[105,'Moss'],[150,'Sage'],[178,'Sea glass'],[200,'Lagoon'],[225,'Slate blue'],[255,'Dusk'],[290,'Plum'],[330,'Rose'],[350,'Coral'],[361,'Brick']];
function show(){const r=wheel.clientWidth/2-23,a=hue*Math.PI/180;dot.style.transform=`translate(${Math.cos(a)*sat*r}px,${Math.sin(a)*sat*r}px)`;
 const on=sat>.03;const g=hue>60&&hue<175?.5:1,c=`hsl(${hue} ${Math.round(5+sat*27*g)}% ${Math.round(82-sat*32)}%)`;cast.style.setProperty('--c',c);cast.style.setProperty('--o',on?1:0);dot.style.background=on?c:'#d9d0c2';
 const n=!on?'As poured':(sat<.45?'Pale ':'')+names.find(x=>hue<x[0])[1].replace(/^./,m=>sat<.45?m.toLowerCase():m);mixed.textContent=n;plain.hidden=!on;dot.setAttribute('aria-valuenow',Math.round(hue));dot.setAttribute('aria-valuetext',n)}
let w=null;const at=e=>{const b=wheel.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;hue=(Math.atan2(y,x)*180/Math.PI+360)%360;sat=Math.min(1,Math.hypot(x,y)/(b.width/2-23));show()};
wheel.addEventListener('pointerdown',e=>{if(e.button)return;w=e.pointerId;wheel.setPointerCapture(w);at(e);dot.focus({preventScroll:true});e.preventDefault()});
wheel.addEventListener('pointermove',e=>{if(w===e.pointerId)at(e)});for(const k of ['pointerup','pointercancel'])wheel.addEventListener(k,()=>{w=null});
dot.addEventListener('keydown',e=>{const k={ArrowRight:[8,0],ArrowLeft:[-8,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(!k)return;e.preventDefault();if(k[0]&&sat<.1)sat=.7;hue=(hue+k[0]+360)%360;sat=Math.max(0,Math.min(1,sat+k[1]));show()});
plain.onclick=()=>{sat=0;show();dot.focus({preventScroll:true})};addEventListener('resize',show);show();

$('#form').addEventListener('submit',e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Bluewater Surfaces at 910-547-1980.'});
})();
