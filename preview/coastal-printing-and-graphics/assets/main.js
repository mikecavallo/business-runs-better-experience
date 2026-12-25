(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],A=window.ART,Y=window.press;
const nav=$('#menu'),bg=$('.burger'),shut=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded','false')};
bg.onclick=()=>bg.setAttribute('aria-expanded',nav.classList.toggle('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){shut();bg.focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.hasAttribute('data-ph'))e.preventDefault();else if(nav.contains(a))shut()});
// pick a job for the press
const jb=$$('.jobs button');if(Y&&Y.go){Y.on=k=>jb.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));jb.forEach((b,i)=>b.onclick=()=>Y.go(i,true))}
// the wall of pieces
const tl=$$('.tile'),paint=()=>tl.forEach(t=>{const c=$('canvas',t),r=t.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=c.width=Math.max(8,Math.round(r.width*d)),h=c.height=Math.max(8,Math.round(r.height*d)),g=c.getContext('2d');A.U[t.dataset.k](g,w,h,0)});
let ran=0;const later=()=>{cancelAnimationFrame(ran);ran=requestAnimationFrame(paint)};if(A){paint();new ResizeObserver(later).observe($('.sheet'));document.fonts&&document.fonts.load('800 40px Spartan').then(later).catch(()=>{})}
const ta=$('textarea'),ls=$('#list');let mine='';
tl.forEach((t,i)=>{t.style.setProperty('--t',(i%2?2.6:-3)+'deg');t.onclick=()=>{t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')!=='true');const n=tl.filter(x=>x.getAttribute('aria-pressed')==='true').map(x=>x.textContent);ls.textContent=n.length?n.join(', '):'Nothing picked yet';const line=n.length?'I need: '+n.join(', ')+'.\n':'';ta.value=mine&&ta.value.startsWith(mine)?line+ta.value.slice(mine.length):line+ta.value;mine=line}});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact Coastal Printing & Graphics at (910) 754-5929.'});
})();
