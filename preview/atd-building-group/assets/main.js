(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const h=$('#house'),grip=$('.grip'),keys=$$('.keys button'),narrow=()=>innerWidth<=760;
let a=.3,b=.57,ta=a,tb=b,raf=0,touched=false;
const band=()=>narrow()?.36:.27,rest=()=>narrow()?[.3,.66]:[.3,.57];
const paint=()=>{h.style.setProperty('--a',a.toFixed(4));h.style.setProperty('--b2',b.toFixed(4))};
const mark=()=>{const s=ta>.98?'draw':tb<.02?'done':ta<.02&&tb>.98?'frame':'';keys.forEach(k=>k.setAttribute('aria-pressed',k.dataset.s===s));grip.setAttribute('aria-valuenow',Math.round((ta+tb)*50));grip.setAttribute('aria-valuetext',s==='draw'?'Drawing':s==='done'?'Finished':s==='frame'?'Framing':'Drawing, framing and finished side by side')};
const step=()=>{raf=0;const k=still?1:.11;a+=(ta-a)*k;b+=(tb-b)*k;if(Math.abs(ta-a)+Math.abs(tb-b)<.0006){a=ta;b=tb}else raf=requestAnimationFrame(step);paint()};
const to=(x,y)=>{ta=x;tb=y;mark();if(!raf)raf=requestAnimationFrame(step)};
const at=p=>{const w=band(),c=p*(1+w)-w/2;to(Math.max(0,Math.min(1,c-w/2)),Math.max(0,Math.min(1,c+w/2)))};
const from=e=>{const r=h.getBoundingClientRect();at(Math.max(0,Math.min(1,((e.clientX-r.left)/r.width-.06)/.88)))};
let held=null;
h.addEventListener('pointerdown',e=>{if(e.button)return;held={x:e.clientX,go:e.target===grip||e.pointerType==='mouse'};touched=true;if(held.go)h.setPointerCapture(e.pointerId)});
h.addEventListener('pointermove',e=>{if(!held)return;if(!held.go&&Math.abs(e.clientX-held.x)>8){held.go=true;h.setPointerCapture(e.pointerId)}if(held.go)from(e)});
h.addEventListener('pointerup',e=>{if(held)from(e);held=null});h.addEventListener('pointercancel',()=>held=null);
grip.addEventListener('keydown',e=>{const d={ArrowLeft:-.08,ArrowDown:-.08,ArrowRight:.08,ArrowUp:.08}[e.key];if(d===undefined&&e.key!=='Home'&&e.key!=='End')return;e.preventDefault();touched=true;const w=band(),p=((ta+tb)/2+w/2)/(1+w);at(e.key==='Home'?0:e.key==='End'?1:Math.max(0,Math.min(1,p+d)))});
keys.forEach(k=>k.onclick=()=>{touched=true;const s=k.dataset.s,on=k.getAttribute('aria-pressed')==='true';on?to(...rest()):s==='draw'?to(1,1):s==='frame'?to(0,1):to(0,0)});
/* opening: the drawing draws itself, then the house goes up behind the line */
root.classList.add('js');[a,b]=rest();ta=a;tb=b;paint();mark();
if(!still&&scrollY<200){a=b=ta=tb=1;paint();root.classList.add('wait');void h.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('wait')));
const ready=i=>i.complete?Promise.resolve():new Promise(r=>{i.onload=i.onerror=r});Promise.all([ready($('.done img')),ready($('.frame img')),new Promise(r=>setTimeout(r,1150))]).then(()=>{if(!touched)to(...rest())})}
addEventListener('resize',()=>{if(!touched)to(...rest())});
/* photo strips: drag with a mouse, swipe, arrows, keyboard */
$$('.projects article').forEach(s=>{const u=s.querySelector('.strip');let g=null;
s.querySelectorAll('.arrows button').forEach(x=>x.onclick=()=>{const w=u.querySelector('li').offsetWidth+12;u.scrollBy({left:w*x.dataset.d,behavior:still?'auto':'smooth'})});
u.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;g={x:e.clientX,s:u.scrollLeft};u.setPointerCapture(e.pointerId);u.classList.add('held')});
u.addEventListener('pointermove',e=>{if(g)u.scrollLeft=g.s-(e.clientX-g.x)});const up=()=>{g=null;u.classList.remove('held')};u.addEventListener('pointerup',up);u.addEventListener('pointercancel',up)});
$$('[data-ph]').forEach(x=>x.addEventListener('click',e=>e.preventDefault()));
const bg=$('.burger'),mn=$('#menu');bg.onclick=()=>bg.setAttribute('aria-expanded',mn.classList.toggle('open'));mn.querySelectorAll('a:not([data-ph])').forEach(x=>x.addEventListener('click',()=>{mn.classList.remove('open');bg.setAttribute('aria-expanded',false)}));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').innerHTML='This is a design preview. Please contact ATD Building Group at <span style="white-space:nowrap">910.399.3240.</span>'});
})();
