(function(){
const $=i=>document.getElementById(i),b=document.querySelector('.burger'),m=$('menu');
const shut=()=>{m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='Menu'};
b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu'});
m.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){shut();b.focus()}});
document.addEventListener('click',e=>{if(e.target.closest('[data-stay]'))e.preventDefault()});
// low sun slides along the hull as it passes, or follows the pointer
const t=$('tough'),lit=t.querySelector('.lit'),slide=()=>{const r=t.getBoundingClientRect(),v=innerHeight;if(r.bottom<0||r.top>v)return;lit.style.setProperty('--x',(-22+144*(1-(r.bottom)/(v+r.height))).toFixed(1)+'%')};
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let hand=0;addEventListener('scroll',()=>{hand=0;slide()},{passive:true});slide();t.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;hand=1;lit.style.setProperty('--x',(e.clientX/innerWidth*100).toFixed(1)+'%')})}
$('form').addEventListener('submit',e=>{e.preventDefault();$('sent').textContent='This is a design preview. Please contact Gilmore Marine at (336) 349-9209.'});
})();
