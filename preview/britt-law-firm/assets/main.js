(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],G=window.stage&&window.stage.set?window.stage:null;
const nav=$('#menu'),bg=$('.burger'),shut=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded','false')};
bg.onclick=()=>bg.setAttribute('aria-expanded',nav.classList.toggle('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){shut();bg.focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.hasAttribute('data-ph'))e.preventDefault();else if(nav.contains(a))shut()});
const sun=$('#sun'),walk=$('#walk');
if(G){G.on=v=>{if(document.activeElement!==sun||G.held===false)sun.value=Math.round(v*100)};sun.oninput=()=>G.set(sun.value/100,true);
let d=null;const free=e=>!e.target.closest('.pan,a,button,input,.say p,.say h1');
walk.addEventListener('pointerdown',e=>{if(e.button||!free(e))return;d={x:e.clientX,y:e.clientY,s:G.sun,m:false};if(e.pointerType==='mouse')e.preventDefault()});
addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;if(!d.m&&Math.abs(dx)>6){d.m=true;walk.classList.add('drag')}if(d.m)G.set(d.s+dx/innerWidth*(innerWidth<760?3:2.4),true)});
const end=e=>{if(d&&!d.m&&e.type==='pointerup'){const i=G.hit(e.clientX,e.clientY);if(i>=0){const t=$(['#criminal','#family','#more','#more','#more','#more','#military'][i]);t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}}d=null;walk.classList.remove('drag');G.set(G.sun,false)};
addEventListener('pointerup',end);addEventListener('pointercancel',end);
const f=$$('.four button'),pick=i=>{f.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));G.peek(i)};f.forEach(b=>{b.setAttribute('aria-pressed','false');b.onclick=()=>pick(b.getAttribute('aria-pressed')==='true'?null:+b.dataset.i)});
new IntersectionObserver(e=>{if(!e[0].isIntersecting)pick(null)}).observe($('.four'));
}
else $$('.four button').forEach(b=>b.disabled=true);
const cs=$$('[data-c]'),show=(c)=>cs.forEach(b=>{const on=b.dataset.c===c;b.classList.toggle('on',on);if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',on)});
cs.forEach(b=>{b.addEventListener('click',()=>show(b.classList.contains('on')&&b.dataset.t!=='h'?null:b.dataset.c));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){b.dataset.t='h';show(b.dataset.c)}});b.addEventListener('pointerleave',()=>{delete b.dataset.t})});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact The Britt Law Firm, P.C. at (910) 671-4500.'});
})();
