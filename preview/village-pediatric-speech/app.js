(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const hero=$('#hero'),stage=$('#stage'),how=$('#how'),clear=$('#clear'),time=$('#time'),snd=$('#snd');
const still=matchMedia('(prefers-reduced-motion:reduce)');
const order=['be','cause','it','takes','a','vil','lage'];
const say={be:['Be','the little house'],cause:['cause','the tall house'],it:['it','the trees'],takes:['takes','the clock tower'],a:['a','the street lamp'],vil:['vil','the corner shop'],lage:['lage','the family home']};
const pc=k=>$(`.pc[data-k=${k}]`),syl=k=>$(`.syl[data-k=${k}]`),gr=k=>$$('.s-'+k);
let timers=[],eve=true;const ready=()=>stage.classList.add('ready');
const later=(f,t)=>timers.push(setTimeout(f,t)),stop=()=>{timers.forEach(clearTimeout);timers=[]};
const up=k=>pc(k).classList.contains('up'),lit=k=>pc(k).classList.contains('on');
const play=(e,c)=>{e.classList.remove('drop','hop','lift');if(still.matches)return;void e.offsetWidth;e.classList.add(c)};
const light=(k,v)=>[pc(k),...gr(k)].forEach(e=>e.classList.toggle('on',v));
const ground=(k,v)=>gr(k).forEach(e=>e.classList.toggle('up',v));
const place=(k,v)=>{pc(k).classList.toggle('up',v);syl(k).setAttribute('aria-pressed',v);v&&!still.matches?later(()=>ground(k,true),240):ground(k,v)};
const settle=()=>{stop();ready();order.forEach(k=>ground(k,up(k)))};
const setTime=v=>{eve=v;hero.dataset.t=v?'eve':'day';time.setAttribute('aria-pressed',v)};
// day pictures load after the evening ones
const more=()=>$$('img[data-src]').forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')});
// optional wood-block note: only after a press, and only when Sound is on
let ac;const note=k=>{if(snd.getAttribute('aria-pressed')!=='true')return;try{ac??=new AudioContext;ac.resume();const t=ac.currentTime,f=[262,294,330,392,440,523,587][order.indexOf(k)];[[1,.22,.5],[3.9,.05,.12]].forEach(([m,v,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.05)})}catch{}};
const count=()=>order.filter(up).length;
const cascade=()=>{setTime(true);order.forEach((k,i)=>still.matches?light(k,true):later(()=>light(k,true),350+i*170))};
const done='Because it takes a village. Every light goes on.';
function press(k){
 settle();more();note(k);
 if(!up(k)){place(k,true);play(pc(k),'drop');light(k,eve);
  const n=7-count();
  if(n)how.textContent=`“${say[k][0]}” puts down ${say[k][1]}. ${n} to go.`;
  else{how.textContent=done;still.matches?cascade():later(cascade,650)}
 }else{play(pc(k),'hop');
  if(eve){light(k,!lit(k));how.textContent=`“${say[k][0]}”: lights ${lit(k)?'on':'off'} at ${say[k][1]}.`}
  else how.textContent=`“${say[k][0]}” is ${say[k][1]}. Switch to evening to see its lights.`}
 clear.textContent=count()?'Clear the board':'Build it all';
}
$$('.syl').forEach(b=>b.addEventListener('click',()=>press(b.dataset.k)));
clear.addEventListener('click',()=>{settle();more();
 if(count()){order.forEach(k=>{if(up(k))play(pc(k),'lift');light(k,false);place(k,false)});setTime(false);clear.textContent='Build it all';how.textContent='Now build it back. Press each part of the slogan, in any order.'}
 else{order.forEach((k,i)=>{const f=()=>{place(k,true);play(pc(k),'drop');note(k)};still.matches?f():later(f,i*190)});clear.textContent='Clear the board';how.textContent=done;still.matches?cascade():later(cascade,2000)}});
time.addEventListener('click',()=>{settle();more();setTime(!eve);order.forEach(k=>light(k,eve&&up(k)));clear.textContent=count()?'Clear the board':'Build it all';how.textContent=eve?'Evening, with the lights on.':'Daytime. Press a building to give it a knock.'});
snd.addEventListener('click',()=>{const v=snd.getAttribute('aria-pressed')!=='true';snd.setAttribute('aria-pressed',v);if(v)note('it')});
// pressing a building: read the picture's own pixels so gaps between buildings don't count
const masks={};
const mask=k=>{if(k in masks)return masks[k];const i=$('.lit',pc(k));if(!i.complete||!i.naturalWidth)return null;const c=document.createElement('canvas');c.width=c.height=60;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,60,60);try{return masks[k]=g.getImageData(0,0,60,60).data}catch{return masks[k]=null}};
const hit=e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
 for(const p of $$('.pc').reverse()){const s=$('.lit',p).style,u=(x-parseFloat(s.left))/parseFloat(s.width),v=(y-parseFloat(s.top))/parseFloat(s.height);if(u<0||v<0||u>=1||v>=1||!p.classList.contains('up'))continue;const m=mask(p.dataset.k);if(!m||m[((v*60|0)*60+(u*60|0))*4+3]>90)return p.dataset.k}};
stage.addEventListener('click',e=>{const k=hit(e);if(k)press(k)});
stage.addEventListener('pointermove',e=>{stage.style.cursor=hit(e)?'pointer':'default'});
// first view: the finished evening village is there from the start; it is set down once if the pictures arrive quickly
$$('.pc,.sh,.sp').forEach(e=>e.classList.add('up','on'));
const t0=performance.now();Promise.all($$('.lit,img.eve[src]',stage).map(i=>i.complete?0:new Promise(r=>i.onload=i.onerror=r))).then(()=>{
 if(!still.matches&&performance.now()-t0<900&&scrollY<200)order.forEach((k,i)=>{const p=pc(k);p.style.animationDelay=i*110+'ms';play(p,'drop');setTimeout(()=>p.style.animationDelay='',i*110+700)});
 ready();
 setTimeout(more,900)});
// reading lane: the road is laid as you scroll and each toy is set down when you reach it
const lane=$('.lane'),edge=$('.edge'),fill=$('.fill'),toys=$$('.toy');let len=0,q=0;
const roll=()=>{q=0;const L=lane.getBoundingClientRect(),v=still.matches?1:Math.min(1,Math.max(0,(innerHeight*.72-L.top)/L.height));let a=0,b=len;if(v>=1)a=len;else for(let i=0;i<14;i++){const m=(a+b)/2;fill.getPointAtLength(m).y<v*(L.height+40)?a=m:b=m}fill.style.strokeDashoffset=len-a};
const lay=()=>{const L=lane.getBoundingClientRect();let d;
 if(innerWidth<=720)d=`M26 30V${L.height+30}`;
 else{const c=toys.map(t=>{let e=t,y=t.offsetTop+t.offsetHeight-22,s=t.closest('.step');return[t.getBoundingClientRect().left+t.offsetWidth/2-L.left,s.offsetTop+t.offsetTop+t.offsetHeight-22,s.offsetTop+s.offsetHeight+62]});
  d=`M${c[0][0]} ${c[0][1]}`;c.forEach(([x,y,g],i)=>{const n=c[i+1],r=60,X=n?n[0]:L.width/2,s=Math.sign(X-x);d+=`V${g-r}Q${x} ${g} ${x+s*r} ${g}H${X-s*r}Q${X} ${g} ${X} ${g+r}V${n?n[1]:L.height+40}`})}
 edge.setAttribute('d',d);fill.setAttribute('d',d);len=fill.getTotalLength();fill.style.strokeDasharray=len;roll()};
addEventListener('scroll',()=>{q||=requestAnimationFrame(roll)},{passive:true});
new ResizeObserver(lay).observe(lane);
if(!still.matches&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.remove('wait');e.target.classList.add('drop')}}),{threshold:.35});toys.forEach(t=>{if(t.getBoundingClientRect().top>innerHeight){t.classList.add('wait');io.observe(t)}})}
toys.forEach(t=>$('button',t).addEventListener('click',e=>{const b=e.currentTarget;t.classList.remove('drop','wait');b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')}));
// menu and preview-only links
const mb=$('.mb'),nav=$('#menu'),shut=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false')};
mb.addEventListener('click',()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){shut();mb.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))shut()});
const toast=$('#toast');let tt;$$('[data-x]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();shut();toast.textContent='This is a design preview, so this link stays here.';toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),2600)}));
})();
