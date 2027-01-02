(()=>{
const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)'),small=matchMedia('(max-width:820px)'),OUT='cubic-bezier(.23,1,.32,1)';
// services: one white plate slides over the two columns that make up each list
const fuse=$('fuse'),cols=fuse.querySelector('.cols'),cut=()=>{const h=cols.offsetHeight;cols.style.setProperty('--cut-b',fuse.querySelector('.i').offsetHeight/h*100+'%');cols.style.setProperty('--cut-t',fuse.querySelector('.a').offsetHeight/h*100+'%')};
new ResizeObserver(cut).observe(cols);
$$('.pick button').forEach(b=>b.addEventListener('click',()=>{fuse.dataset.side=b.dataset.s;$$('.pick button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(small.matches&&!calm.matches)cols.animate([{opacity:.25},{opacity:1}],{duration:280,easing:OUT})}));
// portfolio
const D=window.SF,index=$('index'),rows=$$('#index li'),pane=$('pane'),side=$('side'),shot=$('shot'),a=$('s1'),b=$('s2'),flip=$('flip');let cur=-1,built=false,job=0;
// wide screens: the whole description always shows; a long one takes its room from the photo,
// and on a low screen the panel lets its top scroll away so that its last line can be read
const about=pane.querySelector('.about');
function fit(){shot.style.height=pane.style.top='';if(small.matches)return;const room=innerHeight-document.querySelector('.top').offsetHeight-40,w=shot.offsetWidth,left=room-about.offsetHeight;shot.style.height=Math.round(Math.min(w/1.5,Math.max(170,left)))+'px';if(left<170)pane.style.top=innerHeight-pane.offsetHeight-16+'px'}
addEventListener('resize',fit);
const btn=i=>rows[i].firstElementChild,shown=()=>rows.map((r,i)=>i).filter(i=>!rows[i].hidden);
function fill(i){
 const p=D[i],n=++job;cur=i;built=false;$$('[aria-current]',index).forEach(x=>x.removeAttribute('aria-current'));btn(i).setAttribute('aria-current','true');
 $('pn').textContent=p.n;$('pp').textContent=small.matches?p.m:p.p+(p.m?'. '+p.m:'');$('pd').textContent=p.d;
 b.getAnimations().forEach(x=>x.cancel());b.hidden=true;flip.hidden=!p.w;flip.textContent='See it built';shot.classList.toggle('whole',!!p.c);fit();
 const im=new Image;im.onload=()=>{if(n!==job)return;a.src=im.src;a.alt=(p.w||p.k?'Drawing of ':'')+p.n;a.hidden=false;if(!calm.matches)a.animate([{opacity:.2},{opacity:1}],{duration:260,easing:OUT})};a.hidden=true;im.src=p.w||p.f;
}
function place(i){ // fills the panel and, on phones, moves it under its row without the row moving on screen
 if(!small.matches){fill(i);if(pane.parentNode!==side)side.append(pane);fit();return}
 const t=btn(i).getBoundingClientRect().top;fill(i);rows[i].append(pane);const d=btn(i).getBoundingClientRect().top-t;if(Math.abs(d)>1)scrollBy({top:d,behavior:'instant'});
}
index.addEventListener('click',e=>{const k=e.target.closest('button[data-i]');if(!k)return;const i=+k.dataset.i;if(small.matches&&i===cur&&pane.parentNode===rows[i]&&!pane.hidden){pane.hidden=true;k.setAttribute('aria-expanded',false);return}pane.hidden=false;place(i);if(small.matches)$$('button',index).forEach(x=>x.dataset.i&&x.setAttribute('aria-expanded',x===k))});
const go=d=>{if(cur+d>9||cur+d<0)index.classList.add('all');const l=shown(),k=l.indexOf(cur),i=l[(k+d+l.length)%l.length];place(i);if(small.matches){$$('button[data-i]',index).forEach(x=>x.setAttribute('aria-expanded',+x.dataset.i===i));btn(i).scrollIntoView({block:'start',behavior:'instant'})}};
$('next').addEventListener('click',()=>go(1));$('prev').addEventListener('click',()=>go(-1));
// drawing to building: the same widening circle as the bell
flip.addEventListener('click',()=>{const p=D[cur],n=job;if(built){built=false;flip.textContent='See it built';a.alt='Drawing of '+p.n;if(calm.matches){b.hidden=true;return}const k=b.animate([{opacity:1},{opacity:0}],{duration:300,easing:OUT});k.onfinish=()=>{if(!built)b.hidden=true};return}
 const im=new Image;im.onload=()=>{if(n!==job)return;b.src=im.src;b.alt=p.n+' as built';b.hidden=false;built=true;flip.textContent='See the drawing';b.getAnimations().forEach(x=>x.cancel());if(!calm.matches){const w=shot.offsetWidth,h=shot.offsetHeight,c=`at ${w-80}px ${h-40}px`;b.animate([{clipPath:`circle(0px ${c})`},{clipPath:`circle(${Math.hypot(w,h)}px ${c})`}],{duration:1100,easing:'cubic-bezier(.45,0,.3,1)'})}};im.src=p.f});
$$('.filters button').forEach(f=>f.addEventListener('click',()=>{$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===f));index.classList.add('all');rows.forEach(r=>r.hidden=f.dataset.f!==''&&!r.dataset.g.split(' ').includes(f.dataset.f));
 if(small.matches){side.append(pane);pane.hidden=true;$$('button[data-i]',index).forEach(x=>x.setAttribute('aria-expanded',false));return}if(rows[cur]&&rows[cur].hidden)fill(shown()[0])}));
// the first photo waits until the portfolio is near
const start=+pane.dataset.start;
$('more').addEventListener('click',()=>{index.classList.add('all');btn(10).focus({preventScroll:true})});
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();if(cur<0){const i=small.matches?0:start;place(i);if(small.matches)btn(i).setAttribute('aria-expanded',true)}}},{rootMargin:'500px'}).observe($('portfolio'));
small.addEventListener('change',()=>{const i=cur<0?start:cur;if(small.matches&&i>9)index.classList.add('all');pane.hidden=false;place(i)});
// the form is a picture of a form: nothing is sent or kept
const said=$('said');$('form').addEventListener('submit',e=>{e.preventDefault();said.innerHTML='This is a design preview. Please contact Studio Fusion at <a href="mailto:contact@studiofusionpa.com">contact@studiofusionpa.com</a>.'});$('form').addEventListener('reset',()=>said.textContent='');
})();
