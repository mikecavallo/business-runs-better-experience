const $=i=>document.getElementById(i),calmA=matchMedia('(prefers-reduced-motion:reduce)').matches;
// salon / spa menu, also set by the doors
const tb=[$('t0'),$('t1')];
function pickDoor(i,f){tb.forEach((t,j)=>{t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1;$('p'+j).hidden=i!==j});if(f)tb[i].focus()}
tb.forEach((t,i)=>{t.onclick=()=>pickDoor(i);t.onkeydown=e=>{if(/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();pickDoor(1-i,true)}}});
// team
const li=[...$('ppl').children],fb=[...document.querySelectorAll('[data-f]')];
fb.forEach(b=>b.onclick=()=>{const f=b.dataset.f,old=new Map(li.filter(l=>!l.hidden).map(l=>[l,l.getBoundingClientRect()]));
 fb.forEach(x=>x.setAttribute('aria-pressed',x===b));let n=0;li.forEach(l=>{l.hidden=f!=='all'&&l.dataset.r!==f;n+=!l.hidden});$('n').textContent=n===1?'1 person':n+' people';$('ppl').classList.toggle('few',n<4);
 if(!calmA)li.filter(l=>!l.hidden).forEach(l=>{const r=l.getBoundingClientRect(),o=old.get(l);l.animate(o?[{transform:`translate(${o.left-r.left}px,${o.top-r.top}px)`},{transform:'none'}]:[{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'})})});
// hours, Wilmington time
const HR={2:[9,20],3:[9,20],4:[9,20],5:[9,19],6:[9,17]},DN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function hours(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));const d=DN.indexOf(p.weekday),h=+p.hour+p.minute/60,t=HR[d],s=x=>(x>12?x-12:x)+(x>=12?' pm':' am');
 let m;if(t&&h>=t[0]&&h<t[1])m=`Normally open now, until ${s(t[1])}.`;else if(t&&h<t[0])m=`Normally opens today at ${s(t[0])}.`;else{let k=1;while(!HR[(d+k)%7])k++;m=`Closed now. Normally opens ${k===1?'tomorrow':DN[(d+k)%7]} at 9 am.`}
 $('now').textContent=m+' Please call to check holiday hours.';document.querySelectorAll('#hrs tr').forEach(r=>r.classList.toggle('today',+r.dataset.d===d))}
hours();setInterval(hours,60000);
let tt;document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(!a)return;e.preventDefault();const t=$('toast');t.textContent=a.dataset.x+' will work on the finished site.';t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3200)});
$('form').onsubmit=e=>{e.preventDefault();$('sent').textContent='This is a preview, so nothing was sent. Please call 910-799-3207.'};
