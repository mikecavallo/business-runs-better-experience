(()=>{const $=s=>document.querySelector(s),R=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mb=$('#mb'),nav=$('#nav');mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)};nav.onclick=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded',false)};
document.querySelectorAll('[data-x]').forEach(a=>a.onclick=e=>e.preventDefault());
const pl=[...document.querySelectorAll('.planks button')];pl.forEach(b=>{const on=()=>pl.forEach(x=>x.setAttribute('aria-pressed',x==b));b.onclick=on;b.onpointerenter=e=>{if(e.pointerType=='mouse')on()}});
/* sheet pilings: each panel carries its own strip of the after photo and drops with a few hammer blows */
const box=$('#sheets'),pile=$('#pile'),sl=$('#drive'),n=innerWidth<700?9:16,S=[];
for(let i=0;i<n;i++){const d=document.createElement('div');d.style.cssText=`left:${100*i/n}%;width:${100/n+.06}%;transform:translateY(-101%)`;const m=document.createElement('i');m.style.cssText=`width:${n*100}%;left:${-i*100}%`;d.append(m);box.append(d);S.push({d,y:0,v:0,t:0})}
let want=0,raf=0,last=0,ran=false,tw=null;
const blow=x=>{/* target depth: four blows, each a quick drop then a rest */const k=Math.min(4,x*4),a=Math.floor(k),f=k-a;return Math.min(1,(a+Math.min(1,f*2.2))/4)};
function put(){S.forEach(s=>{s.d.style.transform=`translateY(${(-101*(1-s.y)).toFixed(2)}%)`;s.d.classList.toggle('in',s.y>.995)})}
function loop(t){raf=0;const dt=Math.min(.05,(t-last)/1e3||.016);last=t;if(tw!=null){want=Math.min(1,want+dt/3.4);sl.value=want*100;if(want>=1)tw=null}let mv=tw!=null;S.forEach((s,i)=>{const x=Math.max(0,Math.min(1,want*(n+3)/4-i/4*1)),g=blow(Math.max(0,Math.min(1,(want*(n+3)-i)/4)));s.y+=(g-s.y)*Math.min(1,dt*20);if(Math.abs(g-s.y)>.001)mv=true;else s.y=g});put();if(mv)raf=requestAnimationFrame(loop)}
const go=()=>{if(R){S.forEach((s,i)=>s.y=want*n>i+.5?1:0);put()}else if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}};
sl.oninput=()=>{tw=null;ran=true;want=sl.value/100;go()};
let dg=false;const at=e=>{const r=pile.getBoundingClientRect();tw=null;ran=true;want=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width*1.04));sl.value=want*100;go()};
pile.onpointerdown=e=>{dg=true;try{pile.setPointerCapture(e.pointerId)}catch(_){}at(e)};pile.onpointermove=e=>{if(dg)at(e)};pile.onpointerup=pile.onpointercancel=()=>dg=false;
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();box.classList.add('ld');setTimeout(()=>{if(!ran){ran=true;if(R){want=1;sl.value=100}else tw=1;go()}},900)}},{threshold:.45}).observe(pile);
window.pileState=()=>({want,in:S.filter(s=>s.y>.99).length,n});
const f=$('form');f.onsubmit=e=>{e.preventDefault();$('#fs').textContent='This is a design preview. Please contact Riverfront Docks at (252) 349-0797.'}})();
