(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)');
/* What each dog stands for. Facts from the Classes and Learning Center pages. */
const D={
 fred:{at:[.54,.42],h:['New puppy','at home?'],p:'Handling, potty habits, leash training and meeting the world. Drop off for the day, or we can come to you.',b:'Ask about puppy programs',m:'I have a new puppy and would like to ask about puppy programs.'},
 roxy:{at:[.72,.585],h:['Home alone','all day?'],p:'Drop them at The Learning Center for a day of training and play. It suits dogs who already have some basic skills.',b:'Ask about day training',m:'I would like to ask about day training at The Learning Center.'},
 skipper:{at:[.64,.575],h:['Starting from','the first sit?'],p:'Basic Obedience: five weeks, $150. Mondays or Wednesdays at 6:30 pm.',b:'Ask about Basic Obedience',m:'I would like to ask about Basic Obedience.'},
 cosmo:{at:[.6,.395],h:['Ready to','show off?'],p:'Tricks Class: five weeks, $150. Wednesdays, 6:30 to 7:30 pm. You choose ten tricks.',b:'Ask about Tricks Class',m:'I would like to ask about Tricks Class.'},
 boxers:{at:[.545,.445],h:['Already know','the basics?'],p:'Advanced Obedience: four weeks, $175. Wednesdays at 5:00 pm, once you’ve passed Basic Obedience.',b:'Ask about Advanced Obedience',m:'I would like to ask about Advanced Obedience.'}
};
const hero=$('#hero'),line=$('#line'),more=$('#more'),ask=$('#ask'),dogs=$$('.dog'),names=$$('#names span'),clip=$('#clip');
const strap=$('#strap'),strapS=$('#strapS'),stitch=$('#stitch');
let on=null;
const say=h=>line.innerHTML=`<span>${h[0]}</span> <span>${h[1]}</span>`;
function pick(k,quiet){
 if(k===on)return; on=k;hero.dataset.on=k;hero.classList.add('tied');const d=D[k];
 dogs.forEach(b=>{const y=b.dataset.d===k;b.classList.toggle('on',y);b.setAttribute('aria-pressed',y)});
 names.forEach(n=>n.classList.toggle('on',n.dataset.d===k));
 say(d.h);more.textContent=d.p;ask.textContent=d.b;ask.href='#contact';ask.dataset.msg=d.m;
 if(!still.matches&&!quiet)[line,more.parentNode].forEach((e,i)=>e.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:300,delay:i*45,easing:'cubic-bezier(.23,1,.32,1)',fill:'backwards'}));
 wake();
}
dogs.forEach(b=>{b.setAttribute('aria-pressed','false');b.addEventListener('click',e=>pick(b.dataset.d,e.detail===0))});
names.forEach(n=>n.addEventListener('click',()=>pick(n.dataset.d)));

/* Rope: a chain of points that keeps its length, falls, and swings. */
const N=24;let P=[],A={x:0,y:0},L=200,Lt=200,held=null,W=0,H=0,raf=0,last=0,calm=0,ang=0,seen=true;
const box=()=>hero.getBoundingClientRect();
function collar(k){let b=dogs.find(x=>x.dataset.d===k),x=b.offsetLeft,y=b.offsetTop,w=b.offsetWidth,h=b.offsetHeight,[u,v]=D[k].at,s=k===on?1.045:on?.965:1,ph=$('#photo');
 return{x:ph.offsetLeft+x+w/2+(u-.5)*w*s,y:ph.offsetTop+y+h-(1-v)*h*s}}
function lay(){const r=box();W=r.width;H=r.height;const m=W<=760;A=m?{x:W-34,y:$('#ask').getBoundingClientRect().top-r.top+22}:{x:W*.865,y:126};
 $('#peg').setAttribute('transform',`translate(${A.x} ${A.y-(m?30:40)}) scale(${m?.72:1})`);
 L=Lt=free();const q=m?.6:.5;P=Array.from({length:N},(_,i)=>{const t=i/(N-1),x=A.x+Math.sin(q)*L*t,y=A.y+Math.cos(q)*L*t;return{x,y,px:x,py:y}});
 names.forEach(n=>{const b=dogs.find(x=>x.dataset.d===n.dataset.d);n.style.left=b.offsetLeft+b.offsetWidth/2+'px'});
 if(still.matches)settle();else wake()}
const free=()=>W<=760?56:Math.min(190,H*.2);
function step(dt){
 const T=held||(on&&collar(on)),e=P[N-1];
 if(T){const d=Math.hypot(T.x-A.x,T.y-A.y);Lt=held?Math.max(free()*.8,d*1.03):d*(1.005+.1*Math.abs(T.x-A.x)/d)}else Lt=free();
 L+=(Lt-L)*(1-Math.exp(-dt*11));
 const g=2600*dt*dt,f=Math.pow(.985,dt*60);
 for(const p of P){const vx=(p.x-p.px)*f,vy=(p.y-p.py)*f;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+g}
 if(T){const k=1-Math.exp(-dt*(held?40:15));e.x=e.px+(T.x-e.px)*k;e.y=e.py+(T.y-e.py)*k}
 const s=L/(N-1);
 for(let n=0;n<34;n++){P[0].x=A.x;P[0].y=A.y;
  for(let i=1;i<N;i++){const a=P[i-1],b=P[i];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,o=(d-s)/d;const wa=i===1?0:.5,wb=(i===N-1&&T)?0:.5,t=wa+wb||1;a.x+=dx*o*wa/t;a.y+=dy*o*wa/t;b.x-=dx*o*wb/t;b.y-=dy*o*wb/t}}
}
function draw(){let d=`M${P[0].x.toFixed(1)} ${P[0].y.toFixed(1)}`;for(let i=1;i<N-1;i++){const a=P[i],b=P[i+1];d+=`Q${a.x.toFixed(1)} ${a.y.toFixed(1)} ${((a.x+b.x)/2).toFixed(1)} ${((a.y+b.y)/2).toFixed(1)}`}
 const e=P[N-1],q=P[N-4];d+=`L${e.x.toFixed(1)} ${e.y.toFixed(1)}`;strap.setAttribute('d',d);strapS.setAttribute('d',d);stitch.setAttribute('d',d);
 const want=Math.atan2(-(e.x-q.x),e.y-q.y)*180/Math.PI;let dl=((want-ang+540)%360)-180;ang+=dl*(still.matches?1:.35);
 clip.setAttribute('transform',`translate(${e.x.toFixed(1)} ${e.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${W<=760?.8:1})`)}
function tick(t){const dt=Math.min(.033,(t-last)/1000||.016);last=t;step(dt/2);step(dt/2);draw();
 let v=0;for(const p of P)v=Math.max(v,Math.abs(p.x-p.px)+Math.abs(p.y-p.py));calm=v<.05&&!held?calm+1:0;
 raf=calm>30||!seen?0:requestAnimationFrame(tick)}
function wake(){if(!P.length)return;calm=0;if(still.matches){settle();return}if(!raf&&seen){last=performance.now();raf=requestAnimationFrame(tick)}}
function settle(){for(let i=0;i<500;i++)step(.016);draw();draw()}
/* drag */
const near=p=>{let k=null,m=1e9;for(const b of dogs){const c=collar(b.dataset.d),d=Math.hypot(c.x-p.x,c.y-p.y);if(d<m){m=d;k=b.dataset.d}}return m<(W<=760?95:190)?k:null};
const pt=e=>{const r=box();return{x:e.clientX-r.left,y:e.clientY-r.top}};
clip.addEventListener('pointerdown',e=>{e.preventDefault();clip.setPointerCapture(e.pointerId);clip.classList.add('held');held=pt(e);hero.classList.remove('tied');wake()});
clip.addEventListener('pointermove',e=>{if(!held)return;held=pt(e);const k=near(held);names.forEach(n=>n.classList.toggle('on',n.dataset.d===(k||on)));if(still.matches)settle()});
const drop=()=>{if(!held)return;const k=near(held);held=null;clip.classList.remove('held');if(on)hero.classList.add('tied');if(k&&k!==on)pick(k);else wake()};
clip.addEventListener('pointerup',drop);clip.addEventListener('pointercancel',drop);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)wake()}).observe(hero);
let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(lay,80)});
Promise.all([document.fonts.ready,...dogs.map(b=>$('img',b).decode().catch(()=>{}))]).then(lay);

/* message helper: fills the preview form unless the visitor has typed their own */
const msg=$('#msg');let own=false;msg.addEventListener('input',()=>own=msg.value.trim()!=='');
const fill=t=>{if(!own&&t)msg.value=t};
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#contact"]');if(a&&a.dataset.msg)fill(a.dataset.msg)});

/* choose ten */
const wall=$('#wall'),cnt=$('#n'),what=$('#what'),send=$('#sendten');let ten=[];
$$('.t').forEach(t=>{t.append(document.createElement('i'));t.lastChild.setAttribute('aria-hidden','true')});
wall.addEventListener('click',e=>{const t=e.target.closest('.t');if(!t)return;
 if(ten.includes(t))ten=ten.filter(x=>x!==t);
 else if(ten.length===10){what.textContent='That’s ten. Tap one to take it off first.';if(!still.matches)t.animate([{transform:'none'},{transform:'translateX(-5px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:220});return}
 else{ten.push(t);what.textContent=t.dataset.x}
 $$('.t').forEach(x=>{const i=ten.indexOf(x);x.classList.toggle('on',i>=0);x.setAttribute('aria-pressed',i>=0);if(i>=0)x.lastChild.textContent=i+1});
 cnt.textContent=ten.length;wall.classList.toggle('full',ten.length===10);
 if(ten.length===10)what.textContent='That’s your ten. Send the list and bring the treats.';
 else if(!ten.includes(t))what.textContent='Five weeks, $150. Wednesdays, 6:30 to 7:30 pm.';
 send.textContent=ten.length?'Ask with my list':'Ask about Tricks Class'});
send.addEventListener('click',()=>fill('I would like to ask about Tricks Class.'+(ten.length?' My list: '+ten.map(t=>t.firstChild.textContent.toLowerCase()).join(', ')+'.':'')));

$$('.t').find(t=>t.firstChild.textContent==='High five').click(); /* one is already picked, so the wall explains itself */

/* free days */
const days=$$('.days button'),rows=$$('.row'),none=$('#none');
days.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 const f=days.filter(x=>x.getAttribute('aria-pressed')==='true').map(x=>x.dataset.day);
 rows.forEach(r=>{const ok=r.dataset.days.split(' ').every(d=>f.includes(d));r.classList.toggle('off',!ok);r.inert=!ok});
 none.textContent=f.length?'':'No days picked. Tap a day to see its classes.'}));

$('#form').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact Clever K9 Dog Training at 910-620-8295.'});
})();
