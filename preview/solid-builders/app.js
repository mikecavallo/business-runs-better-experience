(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const mb=$('#mb'),nav=$('#nav');mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('on'));nav.onclick=()=>{nav.classList.remove('on');mb.setAttribute('aria-expanded',false)};
let on=[false,false,false,false,false];const list=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a.at(-1):a[0];
const ch=$('#chips'),names=blocks.names||[];names.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-pressed',false);b.onclick=()=>blocks.flip(i);ch.append(b)});
const al=document.createElement('button');al.className='all';al.textContent='All five';al.onclick=()=>blocks.all(!on.every(x=>x));if(names.length)ch.append(al);
blocks.onstate=s=>{on=s.on;[...ch.children].forEach((b,i)=>i<5&&b.setAttribute('aria-pressed',on[i]));const n=on.filter(x=>x).length;al.textContent=n==5?'Start over':'All five';$('#say').textContent=n==5?'That’s a lot of house.':n?`${names[s.i]} ${on[s.i]?'on':'off'}. ${n} of 5 on the house.`:'Push a block onto the house.'};
/* leave room for the words on phones */
const fit=()=>{const h=$('.hero').getBoundingClientRect();blocks.top=$('.hd').getBoundingClientRect().bottom-h.top;blocks.bot=h.bottom-$('.kit').getBoundingClientRect().top;blocks.size&&blocks.size()};fit();document.fonts.ready.then(fit);addEventListener('resize',fit);
$$('.flip').forEach(b=>b.onclick=()=>{const v=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',b.querySelector('.t').textContent+(v?': turn over to see it before':': turn over to see it after'))});
const st=$('#strip'),fo=$('#fold');fo.onclick=()=>{const o=st.classList.toggle('shut');fo.setAttribute('aria-expanded',!o);fo.textContent=o?'Unfold the plan':'Fold it up'};
let sent='';$('#use').onclick=()=>{const t=$('[name=m]'),k=(blocks.kinds||[]).filter((_,i)=>on[i]),now=k.length?`I’d like to talk about ${list(k)}.`:'I’d like to talk about a project.';/* add below what the visitor typed; replace only our own earlier line */t.value=sent&&t.value.includes(sent)?t.value.replace(sent,()=>now):t.value.trim()?t.value.trimEnd()+'\n\n'+now:now;sent=now};
$('#f').onsubmit=e=>{e.preventDefault();$('#fm').textContent='This is a design preview. Please contact Solid Builders at (919) 388-3958.'}})();
