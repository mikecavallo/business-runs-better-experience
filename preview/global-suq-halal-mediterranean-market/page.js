(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
// pages that are not part of this preview stay put
document.addEventListener('click',e=>{if(e.target.closest('a[href="#"]')){e.preventDefault();tip()}});
const note=$('.tip');let tt;function tip(){note.textContent='This preview is the homepage only.';note.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{note.classList.remove('on');setTimeout(()=>{if(!note.classList.contains('on'))note.textContent=''},250)},3200)}
const head=$('.head'),menu=$('.menu'),set=o=>{head.classList.toggle('on',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu'};
menu.onclick=()=>set(!head.classList.contains('on'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&head.classList.contains('on')){set(false);menu.focus()}});
document.addEventListener('click',e=>{if(head.classList.contains('on')&&(!head.contains(e.target)||e.target.closest('#nav a')))set(false)});
// the list
const ol=$('#pl'),empty=$('.empty'),send=$('#send'),clr=$('.clr'),its=$$('.it');
const pill=$('.pill');let padIn=false,listIn=false;const seen=()=>{pill.hidden=!ol.children.length||padIn||!listIn};
new IntersectionObserver(e=>{padIn=e[0].isIntersecting;seen()}).observe($('.pad'));new IntersectionObserver(e=>{listIn=e[0].isIntersecting;seen()}).observe($('.aisles'));
function sync(){const n=ol.children.length;pill.textContent=n+' on your list';seen();empty.hidden=n>0;send.disabled=!n;clr.hidden=!n}
function drop(b){b.setAttribute('aria-pressed','false');b.li.remove();sync()}
its.forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-pressed')==='true')return drop(b);b.setAttribute('aria-pressed','true');
  const li=b.li=document.createElement('li');li.textContent=b.textContent;const x=document.createElement('button');x.type='button';x.setAttribute('aria-label','Take '+b.textContent+' off the list');x.innerHTML='<svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg>';x.onclick=()=>{drop(b);b.focus({preventScroll:true})};li.append(x);ol.append(li);sync()});
clr.onclick=()=>{its.filter(b=>b.getAttribute('aria-pressed')==='true').forEach(drop);its[0].focus({preventScroll:true})};
const f=$('.msg');
send.onclick=()=>{f.s.value='My shopping list';f.m.value='Do you have these in the shop?\n'+[...ol.children].map(l=>'- '+l.firstChild.data).join('\n');f.m.rows=Math.min(12,ol.children.length+3);f.scrollIntoView({block:'center'});f.n.focus({preventScroll:true})};
// preview only: nothing is sent or kept
$$('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();$('.say',f).textContent='This is a design preview. Please contact Global Suq at (919) 666-7811.'}));
})();
