(()=>{const b=document.querySelector('.burger'),m=document.getElementById('menu');
const set=o=>{b.setAttribute('aria-expanded',o);m.classList.toggle('open',o)};
b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('[data-still]');if(a)e.preventDefault();if(m.classList.contains('open')&&!e.target.closest('.top'))set(false)});
})();
// services: names, lit stage and photo stay in step
(()=>{const T=[...document.querySelectorAll('.tabs [role=tab]')],I=[...document.querySelectorAll('.shot img')],P=document.querySelectorAll('.scene img'),ask=document.querySelector('.ask span'),shot=document.getElementById('shot');let cur=0;
const go=(n,f)=>{cur=n=(n+T.length)%T.length;T.forEach((t,i)=>{t.setAttribute('aria-selected',i===n);t.tabIndex=i===n?0:-1});I.forEach((m,i)=>{m.classList.toggle('on',i===n);i===n?m.removeAttribute('aria-hidden'):m.setAttribute('aria-hidden','true')});P.forEach((g,i)=>g.classList.toggle('on',i===n));ask.textContent=T[n].textContent.trim();shot.setAttribute('aria-labelledby','t'+n);if(f)T[n].focus()};
T.forEach((t,i)=>{t.addEventListener('click',()=>go(i));t.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();go(cur+k,1)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:T.length-1,1)}})});
document.querySelectorAll('.hits path').forEach(h=>h.addEventListener('click',()=>go(+h.dataset.h)));
I.slice(1).forEach(m=>{m.loading='lazy'});new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){[...I,...P].forEach(m=>m.loading='eager');o.disconnect()}},{rootMargin:'600px'}).observe(document.querySelector('.scene'));
document.querySelector('.ask').addEventListener('click',()=>{document.getElementById('subj').value=T[cur].textContent.trim()});go(2)})();
// photo viewer
(()=>{const V=document.getElementById('view'),im=V.querySelector('img'),cp=V.querySelector('p'),B=[...document.querySelectorAll('.shelf button')];let n=0,sx=null;
const show=i=>{n=(i+B.length)%B.length;im.src=B[n].querySelector('img').src;im.alt=cp.textContent=B[n].textContent.trim()};
B.forEach((b,i)=>b.addEventListener('click',()=>{show(i);V.showModal()}));V.addEventListener('click',e=>{const d=e.target.dataset.d;if(d)show(n+ +d);else if(e.target===V||e.target.classList.contains('x'))V.close()});
V.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(n+1);if(e.key==='ArrowLeft')show(n-1)});V.addEventListener('close',()=>B[n].focus());
im.addEventListener('pointerdown',e=>{sx=e.clientX});im.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40)show(n+(e.clientX<sx?1:-1));sx=null});im.draggable=false;im.style.touchAction='pan-y'})();
document.getElementById('form').addEventListener('submit',e=>{e.preventDefault();document.getElementById('note').textContent='This is a design preview. Please contact Carolina Sound, Stage & Lighting at (980) 999-2775.'});
