(()=>{
const $=s=>document.querySelector(s),D=document,still=matchMedia('(prefers-reduced-motion:reduce)');
/* links to their other pages are shown but stay put */
D.addEventListener('click',e=>{if(e.target.closest('[data-stay]'))e.preventDefault()});
const root=D.documentElement,mb=$('.menu'),shut=()=>{root.classList.remove('open');mb.setAttribute('aria-expanded','false')};
mb.onclick=()=>mb.setAttribute('aria-expanded',String(root.classList.toggle('open')));
$('#nav').addEventListener('click',e=>{if(e.target.closest('a:not([data-stay])'))shut()});
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});

/* glide only for a clicked link, so fast tabbing never fights the scroll */
let gl;D.addEventListener('pointerdown',e=>{if(!e.target.closest('a[href^="#"]:not([data-stay])'))return;root.classList.add('glide');clearTimeout(gl);gl=setTimeout(()=>root.classList.remove('glide'),1600)});
/* the table: same camera as the rendered cloth (47 degrees up, 4.4 radii away) */
const DISHES=[
['mansaf','Mansaf','The National Dish of Jordan: big lamb chunks in sheep’s milk yogurt sauce'],
['qatayef','Cream stuffed mini pancakes','Middle Eastern, mouthwatering!'],
['shrimp','Spicy Shrimp','Irresistible, with garlic, asparagus & red bell peppers'],
['shawarma','Chicken Shawarma slices','Bursting with flavor, layered with a special garlic sauce'],
['ouzi','Braised lamb shanks','With spiced rice dish (Ouzi), perfect for special occasions!'],
['tart','Fresh Fruit Tart','Homemade, to spoil your sweet tooth'],
['hen','Stuffed Cornish Hen','Tender and juicy'],
['alfredo','Chicken Fettuccini Alfredo','The real deal: scratch made rich and creamy white sauce'],
['cinnamon','Cinnamon Rolls','Fresh, sweet and yummy, scratch made']];
const N=DISHES.length,STEP=2*Math.PI/N,DIST=4.4,EL=47*Math.PI/180,sE=Math.sin(EL),cE=Math.cos(EL),F=640*DIST,ORB=.735,PS=.75,REF=DIST-.645*cE,
 elev=Y=>Math.atan2(DIST*sE,DIST*cE+Y),SQ=Math.sin(elev(-.645));
const scene=$('#scene'),origin=$('#origin'),inlay=$('#inlay'),box=$('#plates'),grab=$('#grab'),words=$('.words');
const pl=DISHES.map(d=>{const e=D.createElement('div');e.className='pl';e.innerHTML=(d[0]==='hen'?'':'<img src="assets/plate.webp" alt="" draggable="false">')+`<img src="assets/dish-${d[0]}.webp" alt="" draggable="false">`;box.append(e);return e});
const dim=D.createElement('div');dim.className='dim';box.append(dim);const lift=D.createElement('div');lift.className='lift';lift.style.zIndex=160;box.append(lift);let calm=0,star=-1;
let R=500,cx=0,cy=0,k=1,th=0,v=0,target=0,mode='rest',raf=0,last=0,shown=-1,seen=true;
const front=()=>((Math.round(-th/STEP)%N)+N)%N;
function draw(){
 inlay.style.transform=`matrix3d(${F/(640*DIST)},0,0,0, 0,${F*sE/(640*DIST)},0,${-cE/(640*DIST)}, 0,0,1,0, 0,0,0,1) rotate(${-th}rad)`;
 for(let i=0;i<N;i++){const a=-Math.PI/2+th+i*STEP,X=ORB*Math.cos(a),Y=ORB*Math.sin(a),d=DIST+Y*cE,s0=REF/d*PS,off=Math.abs(Math.atan2(Math.sin(th+i*STEP),Math.cos(th+i*STEP)))/STEP,up=calm*Math.max(0,1-off*2.2),s=s0*(1+.21*up);if(up>.02)lift.style.transform=`translate(${(F*X/d+26*up).toFixed(1)}px,${(-F*Y*sE/d+30*up).toFixed(1)}px) scale(${(s*.98).toFixed(3)})`;
  pl[i].style.transform=`translate(${(F*X/d).toFixed(2)}px,${(-F*Y*sE/d-20*up).toFixed(2)}px) scale(${s.toFixed(4)},${(s*Math.sin(elev(Y))/SQ).toFixed(4)})`;pl[i].style.zIndex=Math.round(100-Y*90)}
 dim.style.opacity=lift.style.opacity=calm.toFixed(3);
 const f=front(),q=calm>.25?f:-1;if(q!==star){if(star>=0)pl[star].classList.remove('star');if(q>=0)pl[q].classList.add('star');star=q}if(f!==shown){shown=f;say(f)}
}
/* names change as plates pass the front, so the space is never empty */
function say(i){$('#dn').textContent=DISHES[i][1];$('#dt').textContent=DISHES[i][2];if(words.animate&&!still.matches)words.animate([{opacity:.35},{opacity:1}],{duration:200,easing:'ease-out'})}
function fit(){
 const w=scene.clientWidth,h=scene.clientHeight;
 if(w<=760||(w<=1000&&h>w)){const H=$('.say h1'),top=H.offsetTop+$('.say').offsetTop+H.offsetHeight+8,low=h-Math.max(88,words.offsetHeight)-22,fr=low-top;R=Math.min(w*(w<=760?.63:.6),fr/1.55);cx=w*.5;cy=top+(fr-R*1.55)*.5+R*.645}
 else if(w<=1000){R=Math.min(w*.50,h*.55);cx=w*.62;cy=h-R*.92-14}
 else{R=Math.min(w*.345,h*.58);cx=w*.65;cy=h-R*.89-10}
 k=R/640;
 origin.style.transform=`translate(${cx}px,${cy}px) scale(${k})`;draw()
}
function run(t){
 const dt=Math.min(.032,(t-last)/1000||.016);last=t;
 if(mode==='spin'){ /* a heavy table: critically damped pull towards the next resting dish */
  const w=4.1,x=th-target,a=-w*w*x-2*w*v;v+=a*dt;th+=v*dt;
  if(Math.abs(v)<.004&&Math.abs(th-target)<.0008){th=target;v=0;mode='rest'}
 }
 const want=P||Math.abs(v)>1.1?0:1;calm=still.matches?want:calm+(want-calm)*(1-Math.exp(-dt*(want?5.5:9)));if(Math.abs(want-calm)<.004)calm=want;
 draw();raf=(mode==='rest'&&calm===want)||!seen?0:requestAnimationFrame(run)
}
const go=()=>{if(!raf&&seen){last=performance.now();raf=requestAnimationFrame(run)}};
function to(t){target=t;if(t!==0||root.dataset.t)root.classList.add('turned');root.dataset.t=1;if(still.matches){th=t;v=0;mode='rest';calm=1;draw();return}mode='spin';go()}
const step=n=>to((Math.round((mode==='spin'?target:th)/STEP)-n)*STEP);
$('#next').onclick=()=>step(1);$('#prev').onclick=()=>step(-1);
/* point on the table under the finger, so the wood stays under it */
const on=e=>{const b=scene.getBoundingClientRect(),x=(e.clientX-b.left-cx)/k,y=(e.clientY-b.top-cy)/k,Y=-y*DIST/(F*sE+y*cE),X=x*(DIST+Y*cE)/F;return[X,Y]};
let P=null;
grab.addEventListener('pointerdown',e=>{if(P||e.button)return;const[X,Y]=on(e);if(Math.hypot(X,Y)>1.12)return;P={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,a:Math.atan2(Y,X),th0:th,X,Y,moved:0,h:[]};grab.setPointerCapture(e.pointerId);if(mode==='spin'){v=0;mode='hold'}go()});
grab.addEventListener('pointermove',e=>{if(!P||e.pointerId!==P.id)return;P.moved=Math.max(P.moved,Math.hypot(e.clientX-P.x,e.clientY-P.y));if(P.moved<5)return;
 const[X,Y]=on(e),r=Math.hypot(X,Y),a=Math.atan2(Y,X);let d=a-P.a;d=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,r/.35);P.a=a;th+=d;P.h.push([e.timeStamp,th]);if(P.h.length>7)P.h.shift();mode='drag';grab.classList.add('on');go()});
const up=e=>{if(!P||e.pointerId!==P.id)return;const p=P;P=null;if(e.type==='pointerup')grab.focus({preventScroll:true});grab.classList.remove('on');
 if(p.moved<5&&e.type==='pointerup'){ /* tap a plate: bring it to the front */
  let b=-1,m=.30;for(let i=0;i<N;i++){const a=-Math.PI/2+th+i*STEP,q=Math.hypot(p.X-ORB*Math.cos(a),p.Y-ORB*Math.sin(a));if(q<m){m=q;b=i}}
  if(b<0)return to(Math.round(th/STEP)*STEP);const x=-b*STEP;return to(x+2*Math.PI*Math.round((th-x)/(2*Math.PI)))}
 const h=p.h;v=0;if(h.length>1){const q=h[h.length-1],o=h[0],dt=(q[0]-o[0])/1000;if(dt>.008&&e.timeStamp-q[0]<80)v=Math.max(-7,Math.min(7,(q[1]-o[1])/dt))}
 if(raf){cancelAnimationFrame(raf);raf=0}let n=Math.round((th+v*.42)/STEP);const n0=Math.round(p.th0/STEP),d=th-p.th0;if(n===n0&&Math.abs(d)>.11)n+=Math.sign(d);to(n*STEP)};
grab.addEventListener('pointerup',up);grab.addEventListener('pointercancel',up);
for(const z of[grab,$('#dish')])z.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
new IntersectionObserver(s=>{seen=s[0].isIntersecting;if(seen)go()}).observe(scene);
const ro=new ResizeObserver(fit);ro.observe(scene);ro.observe($('.say h1'));fit();if(still.matches){calm=1;draw()}
/* one slow turn as the page opens, then it rests on the mansaf */
const all=[...D.querySelectorAll('.scene img')].map(i=>i.decode?i.decode().catch(()=>{}):0);
if(!still.matches){th=2.6*STEP;shown=0;say(0);draw();shown=0;Promise.race([Promise.all(all),new Promise(r=>setTimeout(r,3500))]).then(()=>{if(mode==='rest'&&!P)to(0)})}

/* services and dishes you tap are written into the message; anything typed is kept */
const msg=$('#msg'),minis=$('#minis'),tents=[...D.querySelectorAll('.tent')];let auto='';
DISHES.forEach(d=>{const b=D.createElement('button');b.type='button';b.className='mini';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',d[1]);b.title=d[1];b.dataset.v=d[1];b.innerHTML=`<img src="assets/mini-${d[0]}.webp" alt="" width="224" height="188" loading="lazy">`;minis.append(b)});
const picks=[...minis.children],on1=a=>a.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.v);
function write(){const s=on1(tents),d=on1(picks);let t='';if(s.length)t+='I’d like to ask about: '+s.join('; ')+'.';if(d.length)t+=(t?'\n':'')+'Dishes: '+d.join(', ')+'.';
 const cur=msg.value;msg.value=auto&&cur.includes(auto)?cur.replace(auto,t).replace(/^\n+/,''):t?(cur?cur.replace(/\n*$/,'\n'):'')+t:cur;auto=t}
[...tents,...picks].forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));write()});
/* preview only: nothing is stored or sent */
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#out').textContent='This is a design preview. Please contact Befriend Cooking at (980) 226-8301.'});
window.__table={get th(){return th},get mode(){return mode},front};
})();
