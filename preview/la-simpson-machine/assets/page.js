(()=>{'use strict';const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const m=$('.menu'),n=$('#nav');m.onclick=()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)};n.onclick=e=>{if(e.target.closest('a')){n.classList.remove('open');m.setAttribute('aria-expanded',false)}};
const s=$('.stay');let t;all('[data-stay]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();s.textContent=a.textContent.trim()+' would open its own page on the finished site.';s.classList.add('on');clearTimeout(t);t=setTimeout(()=>s.classList.remove('on'),2800)}));
all('.pull button').forEach(b=>b.onclick=()=>{const l=b.parentNode,o=l.classList.toggle('open');b.setAttribute('aria-expanded',o);l.querySelector('.tray').inert=!o});
// the light over the milled plate follows the mouse, or the scroll on a phone
const p=$('.plate');if(matchMedia('(prefers-reduced-motion: reduce)').matches);else if(matchMedia('(hover:hover)').matches)$('.best').addEventListener('pointermove',e=>{const r=p.getBoundingClientRect();p.style.setProperty('--t',Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)).toFixed(3))});
else addEventListener('scroll',()=>{const r=p.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)p.style.setProperty('--t',Math.max(0,Math.min(1,1-(r.top+r.height/2)/innerHeight)).toFixed(3))},{passive:true});
$('#form').onsubmit=e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact L. A. Simpson Machine Company at 704-283-2072.'};
})();
