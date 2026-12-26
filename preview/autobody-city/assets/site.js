const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],menu=$('#menu'),nav=$('#nav'),bar=$('#bar'),view=$('#view'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const shut=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));nav.onclick=e=>e.target.closest('a')&&shut();
$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
new IntersectionObserver(([e])=>bar.classList.toggle('on',!e.isIntersecting)).observe($('.hero'));
/* video: plays while on screen, with a visible control */
const label=(v,b)=>b.textContent=v.paused?'Play video':'Pause video';
$$('.play').forEach(b=>{const v=document.getElementById(b.dataset.v);let user=false;b.onclick=()=>{user=true;v.paused?v.play():v.pause()};v.onplay=v.onpause=()=>label(v,b);if(!calm)new IntersectionObserver(([e])=>{if(user&&v.paused)return;e.isIntersecting?v.play().catch(()=>{}):v.pause()},{threshold:.45}).observe(v)});
/* one light over the four painted samples: it follows the pointer, or the scroll on touch */
const row=$('#cards'),drops=$$('#cards i');let lx=.1,tx=.1,lr=0;
const lay=()=>{lr=0;lx+=(tx-lx)*(calm?1:.16);const R=row.getBoundingClientRect(),X=R.left+lx*R.width;for(const d of drops){const r=d.getBoundingClientRect(),u=(X-r.left-r.width/2)/r.width;d.style.setProperty('--f',Math.max(0,Math.min(13,Math.round(6.5+u*6.2))))}if(Math.abs(tx-lx)>.002)lr=requestAnimationFrame(lay)},go=()=>{if(!lr)lr=requestAnimationFrame(lay)};
row.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=row.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;go()});
if(!calm){let on=false;new IntersectionObserver(([e])=>on=e.isIntersecting).observe(row);addEventListener('scroll',()=>{if(!on||row.matches(':hover')&&matchMedia('(hover:hover)').matches)return;const r=row.getBoundingClientRect();tx=1.25-(innerHeight-r.top)/(innerHeight+r.height)*1.5;go()},{passive:true})}go();
/* photo viewer */
const pics=$$('[data-full]');let at=0,from;const show=i=>{at=(i+pics.length)%pics.length;const s=pics[at].querySelector('img'),d=view.querySelector('img');d.src=s.currentSrc||s.src;d.alt=s.alt;view.querySelector('p').textContent=s.alt};
pics.forEach((b,i)=>b.onclick=()=>{from=b;show(i);view.showModal()});view.onclick=e=>{const b=e.target.closest('button');if(e.target===view||b&&'x'in b.dataset)return view.close();if(b)show(at+ +b.dataset.d)};view.onkeydown=e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)};view.onclose=()=>from&&from.focus();
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Autobody City at +1 919 322 0024.'});
