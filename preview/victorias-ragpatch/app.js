(()=>{const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const b=$('.burger'),m=$('#menu'),t=o=>{b.setAttribute('aria-expanded',o);m.classList.toggle('open',o)};b.addEventListener('click',()=>t(b.getAttribute('aria-expanded')!='true'));m.addEventListener('click',()=>t(false));addEventListener('keydown',e=>{if(e.key=='Escape')t(false)});
/* the two clips play while they are on screen, unless someone paused them */
$$('.reels figure').forEach(f=>{const v=$('video',f),p=$('.play',f);let off=still;const go=()=>{const r=v.play();r&&r.catch(()=>{})};
 const s=()=>p.textContent=v.paused?'Play':'Pause';v.addEventListener('play',s);v.addEventListener('pause',s);
 p.addEventListener('click',()=>{if(v.paused){off=false;go()}else{off=true;v.pause()}});
 new IntersectionObserver(e=>{if(e[0].isIntersecting){if(!off)go()}else v.pause()},{threshold:.35}).observe(v)});
/* lights on at the store you point at, or the one on screen */
const a=$$('.stores article');a.forEach(x=>{x.addEventListener('pointerenter',()=>a.forEach(y=>y.classList.toggle('lit',y==x)));x.addEventListener('focusin',()=>a.forEach(y=>y.classList.toggle('lit',y==x)))});
new IntersectionObserver(e=>e.forEach(i=>i.target.classList.toggle('lit',i.isIntersecting)),{threshold:.6}).observe(a[0]);if(innerWidth<=760)new IntersectionObserver(e=>e.forEach(i=>i.target.classList.toggle('lit',i.isIntersecting)),{threshold:.6}).observe(a[1]);
$('.form').addEventListener('submit',e=>{e.preventDefault();$('.said').textContent="This is a design preview. Please contact Victoria's Ragpatch at (910) 579-2015."});
})();
