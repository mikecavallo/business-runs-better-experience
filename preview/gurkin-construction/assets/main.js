(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav=$('#menu'),bg=$('.burger'),shut=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded','false')};
bg.onclick=()=>bg.setAttribute('aria-expanded',nav.classList.toggle('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){shut();bg.focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.hasAttribute('data-ph'))e.preventDefault();else if(nav.contains(a))shut()});
// crane controls
const Y=window.yard,c=$('#count'),nx=$('#next');
if(Y&&Y.next){const show=()=>{const l=Y.total-Y.n;c.textContent=l?l+(l===1?' piece':' pieces')+' to go':'The platform is built';nx.disabled=!l};Y.on=show;show();nx.onclick=()=>Y.next();$('#again').onclick=()=>Y.reset()}
// structure and crew
const sl=$('.slide'),ra=$('input',sl);ra.addEventListener('input',()=>sl.style.setProperty('--x',ra.value+'%'));
let sd=null;const mv=e=>{const b=sl.getBoundingClientRect();ra.value=Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100));sl.style.setProperty('--x',ra.value+'%')};
sl.addEventListener('pointerdown',e=>{sd=e.pointerId;e.preventDefault();ra.focus({preventScroll:true});sl.setPointerCapture(sd);mv(e)});sl.addEventListener('pointermove',e=>{if(e.pointerId===sd)mv(e)});for(const k of ['pointerup','pointercancel'])sl.addEventListener(k,()=>sd=null);
// photos hang from the beam and swing when moved
const ul=$('.line ul'),li=$$('li',ul),st=li.map((_,i)=>({a:0,v:0,k:16+((i*7)%5)*1.6}));let ls=0,run=false,lt=0,to=null,pv=0;
function tick(n){const dt=Math.min(.033,(n-lt)/1000||.016);lt=n;if(to!==null){const d=to-ul.scrollLeft;ul.scrollLeft+=d*(1-Math.exp(-dt*7));if(Math.abs(d)<2)to=null}else if(!drag&&Math.abs(pv)>.3){ul.scrollLeft-=pv;pv*=.94}
 const s=ul.scrollLeft,vx=(s-ls)/dt;ls=s;let live=to!==null||drag||Math.abs(pv)>.3;st.forEach((o,i)=>{const t=Math.max(-7,Math.min(7,vx*.0052));o.v+=(-(o.a-t)*o.k-o.v*1.5)*dt;o.a+=o.v*dt;if(Math.abs(o.a)>.02||Math.abs(o.v)>.05)live=true;li[i].style.transform=`rotate(${o.a.toFixed(3)}deg)`});
 if(live)requestAnimationFrame(tick);else{run=false}}
const go=()=>{if(calm||run)return;run=true;lt=performance.now();ls=ul.scrollLeft;requestAnimationFrame(tick)};ul.addEventListener('scroll',go,{passive:true});
let drag=false,dx=0;ul.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;drag=true;to=null;pv=0;dx=e.clientX;ul.setPointerCapture(e.pointerId);ul.classList.add('hold')});ul.addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-dx;dx=e.clientX;ul.scrollLeft-=d;pv=d;go()});for(const k of ['pointerup','pointercancel'])ul.addEventListener(k,()=>{drag=false;ul.classList.remove('hold');if(calm)pv=0;go()});
const by=d=>{const t=Math.max(0,Math.min(ul.scrollWidth-ul.clientWidth,(to??ul.scrollLeft)+d*Math.min(innerWidth*.7,760)));if(calm)ul.scrollLeft=t;else{to=t;pv=0;go()}};$$('.arrows button').forEach(b=>b.onclick=()=>by(+b.dataset.d));
ul.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();by(e.key==='ArrowRight'?1:-1)}});
if(!calm)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();st.forEach((s,i)=>s.v=9+(i%3)*4);go()}},{threshold:.3}).observe(ul);
// today, in their time zone
try{const d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'America/New_York'}).format(new Date()));const r=$$('tr[data-days]').find(r=>r.dataset.days.includes(d));if(r){r.classList.add('now');r.setAttribute('aria-current','date')}}catch(_){}
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact Gurkin Construction Co. at 910.655.4875.'});
})();
