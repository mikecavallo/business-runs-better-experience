(()=>{const nav=document.querySelector('#nav'),m=document.querySelector('.menu'),open=v=>{nav.classList.toggle('on',v);m.setAttribute('aria-expanded',v)};
m.addEventListener('click',()=>open(!nav.classList.contains('on')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){open(false);m.focus()}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.bar'))open(false)});
nav.addEventListener('click',e=>{if(e.target.closest('a[href]'))open(false)});
// this preview never sends anything
const f=document.querySelector('#form');f.querySelector('button').addEventListener('click',()=>{f.querySelector('.sent').textContent='This is a design preview. Please contact CLT Locksmith at (980) 521-6952.'})})();
