(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// menu on small screens
const top=$('.top'),menu=$('.menu'),shut=()=>{top.classList.remove('open');menu.setAttribute('aria-expanded','false')};
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',top.classList.toggle('open')));
$$('.top nav a').forEach(a=>a.addEventListener('click',shut));
addEventListener('keydown',e=>{if(e.key=='Escape'&&top.classList.contains('open')){shut();menu.focus()}});
// one light for every edge: it sits at the pointer, or in the middle of the screen while scrolling by touch
const lit=$$('.pane:not(.write),.rake'),near=new Set();let L=[innerWidth*.6,innerHeight*.4],q=0;
const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?near.add(e.target):near.delete(e.target));ask()},{rootMargin:'120px'});lit.forEach(x=>io.observe(x));
const fan=$('.fan'),light=()=>{q=0;const r=[...near].map(x=>[x,x.getBoundingClientRect()]),f=fan.getBoundingClientRect(),v=innerHeight;
 for(const [x,b] of r){x.style.setProperty('--x',(L[0]-b.left).toFixed(0)+'px');x.style.setProperty('--y',(L[1]-b.top).toFixed(0)+'px')}
 if(!calm&&f.top<v*1.2&&f.bottom>0)fan.style.setProperty('--open',Math.max(.12,Math.min(1,(v-f.top)/(v*.62))).toFixed(3))};
const ask=()=>{if(!q)q=requestAnimationFrame(light)};
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){L=[e.clientX,e.clientY];ask()}},{passive:true});
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
// material samples
const chips=$$('.fan img'),mats=$$('.mats button'),lift=i=>{chips.forEach((c,k)=>c.classList.toggle('up',k==i));mats.forEach((m,k)=>m.setAttribute('aria-pressed',k==i))};
mats.forEach((m,i)=>{m.addEventListener('click',()=>lift(i));m.addEventListener('focus',()=>lift(i));m.addEventListener('pointerenter',e=>e.pointerType=='mouse'&&lift(i))});
chips.forEach((c,i)=>{c.addEventListener('click',()=>lift(i));c.addEventListener('pointerenter',e=>e.pointerType=='mouse'&&lift(i))});lift(0);
// gallery
const picks=$$('.pick button'),shots=$$('.shot'),show=k=>{picks.forEach(p=>p.setAttribute('aria-pressed',p.dataset.k==k));shots.forEach(s=>s.hidden=!!k&&s.dataset.k!=k)};
picks.forEach(p=>p.addEventListener('click',()=>show(p.dataset.k)));$$('.three a').forEach(a=>a.addEventListener('click',()=>show(a.dataset.k)));
const view=$('.view');let at=0;const put=i=>{const s=shots.filter(x=>!x.hidden);at=(i+s.length)%s.length;const m=$('img',s[at]),o=$('img',view);o.src=m.getAttribute('src');o.width=m.width?m.getAttribute('width'):0;o.height=m.getAttribute('height');o.alt=m.alt;$('p',view).textContent=m.alt};
shots.forEach(s=>s.addEventListener('click',()=>{put(shots.filter(x=>!x.hidden).indexOf(s));view.showModal()}));
$$('button',view).forEach(b=>b.addEventListener('click',()=>+b.dataset.d?put(at+ +b.dataset.d):view.close()));
view.addEventListener('click',e=>e.target==view&&view.close());view.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d)put(at+d)});
// the message panel lights up as it is filled in; nothing is sent from this preview
const w=$('.write'),fs=$$('input,textarea',w);w.noValidate=true;
w.addEventListener('input',()=>w.style.setProperty('--fill',(fs.filter(x=>x.value.trim()).length/fs.length).toFixed(2)));
w.addEventListener('submit',e=>{e.preventDefault();$('.done').textContent='This is a design preview. Please contact CreativEdge at 919.659.5313.'});
})();
