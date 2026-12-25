(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,B=window.boat;
const nav=$('#menu'),bg=$('.burger'),shut=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded','false')};
bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){shut();bg.focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.hasAttribute('data-ph'))e.preventDefault();else if(nav.contains(a))shut()});
// hero controls, with a short show until the visitor takes over
const r=$('#size'),ms=$$('.modes button');let hand=false,tm=[];
const mode=m=>{ms.forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==m));if(B&&B.set)B.set(+m)};
const size=v=>{r.value=v;r.setAttribute('aria-valuetext',v<8?'One man skiff':v>92?'USCG certified passenger vessel':v+' percent of the way from a one man skiff to a passenger vessel');if(B)B.goal=v/100};
const take=()=>{hand=true;tm.forEach(clearTimeout)};
if(B&&B.draw){if(calm){B.t=B.goal=.64;r.value=64;mode(2);B.kick()}
else{B.t=0;size(0);let c0=null;const grow=(a,b,ms_)=>{const s=performance.now();const f=n=>{if(hand)return;const u=Math.min(1,(n-s)/ms_),e=u*u*(3-2*u);size(Math.round((a+(b-a)*e)*10)/10);if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 const show=()=>{if(hand)return;mode(0);tm=[[500,()=>grow(+r.value,34,2300)],[3600,()=>mode(1)],[5600,()=>grow(34,64,2200)],[8600,()=>mode(2)],[11600,()=>grow(64,100,3000)],[19000,()=>{grow(100,0,3200)}],[22600,show]].map(([t,f])=>setTimeout(()=>{if(!hand&&!document.hidden)f()},t))};show()}
r.addEventListener('input',()=>{take();size(+r.value);if(calm)B.kick()});ms.forEach(b=>b.onclick=()=>{take();mode(b.dataset.m);if(calm)B.kick()});$('#stage').addEventListener('pointerdown',take)}
// magnifier
const pan=$('.pan'),g=$('.glass'),im=$('img',pan);let gx=.32,gy=.305;
const lens=()=>{const w=pan.clientWidth,h=pan.clientHeight,d=g.offsetWidth,z=Math.max(2,1300/w*1.15);if(!w)return;g.style.transform=`translate(${gx*w-d/2}px,${gy*h-d/2}px)`;g.style.backgroundImage='url(assets/b16.webp)';g.style.backgroundSize=`${w*z}px ${h*z}px`;const k=(d-6)/2;g.style.backgroundPosition=`${k-gx*w*z}px ${k-gy*h*z}px`};
const at=e=>{const b=pan.getBoundingClientRect(),m=innerWidth<700?.1:.03;gx=Math.min(1-m,Math.max(m,(e.clientX-b.left)/b.width));gy=Math.min(.95,Math.max(.05,(e.clientY-b.top)/b.height));lens()};
pan.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)at(e)});pan.addEventListener('pointerdown',e=>{at(e);if(e.target===g)g.setPointerCapture(e.pointerId)});
g.addEventListener('keydown',e=>{const k={ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.06],ArrowDown:[0,.06]}[e.key];if(!k)return;e.preventDefault();gx=Math.min(.97,Math.max(.03,gx+k[0]));gy=Math.min(.95,Math.max(.05,gy+k[1]));lens()});
new ResizeObserver(lens).observe(pan);lens();
// larger pictures
const dl=$('#big'),di=$('img',dl),all=$$('.s');let cur=0;const put=i=>{cur=(i+all.length)%all.length;const s=$('img',all[cur]);di.src=s.getAttribute('src');di.alt=s.alt;di.width=s.width;di.height=s.height};
all.forEach((b,i)=>b.onclick=()=>{put(i);dl.showModal()});dl.addEventListener('click',e=>{if(e.target===dl)return dl.close();const d=e.target.dataset&&e.target.dataset.d;if(d==='0')dl.close();else if(d)put(cur+ +d)});
dl.addEventListener('keydown',e=>{if(e.key==='ArrowRight')put(cur+1);if(e.key==='ArrowLeft')put(cur-1)});dl.addEventListener('close',()=>all[cur].focus({preventScroll:false}));
let sx=null;di.addEventListener('pointerdown',e=>sx=e.clientX);di.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40)put(cur+(e.clientX<sx?1:-1));sx=null});di.draggable=false;
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact MW Marine Design at (919) 812-6991.'});
})();
