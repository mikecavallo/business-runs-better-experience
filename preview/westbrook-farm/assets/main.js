(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],G=window.gate;
const nav=$('#menu'),bg=$('.burger'),shut=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded','false')};
bg.onclick=()=>bg.setAttribute('aria-expanded',nav.classList.toggle('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){shut();bg.focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.hasAttribute('data-ph'))e.preventDefault();else if(nav.contains(a))shut()});
const press=(L,i)=>L.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
const sw=$('#swing'),hb=$$('.herd button');if(G&&G.set){G.on=j=>{sw.textContent=(G.busy||G.to)?'Close the gate':'Open the gate';press(hb,j===undefined?G.i:j)};sw.onclick=()=>{if(!G.busy)G.set(G.to?0:1)};hb.forEach((b,i)=>b.onclick=()=>{if(i===G.i&&!G.busy)G.set(1);else G.show(i)})}
const st=$$('.stall');st.forEach((b,i)=>b.onclick=()=>press(st,i));
const m=$('.map'),ks=$$('.keys button');ks.forEach(b=>b.onclick=()=>{m.classList.remove('wait');if(m.getAnimations)m.getAnimations({subtree:true}).forEach(a=>a.finish());const on=b.getAttribute('aria-pressed')!=='true';press(ks,on?ks.indexOf(b):-1);$$('g',m).forEach(g=>g.classList.toggle('on',on&&g.classList.contains(b.dataset.k)));on?m.dataset.on=1:delete m.dataset.on});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){m.classList.add('wait');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){m.classList.remove('wait');o.disconnect()}},{threshold:.25}).observe(m)}
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact Westbrook Farm at 910.540.6020.'});
})();
