(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const menu=$('.menu'),nav=$('#nav');
const shut=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};
menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){shut();menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.top'))shut()});
// campsite
const camp=$('.camp'),panel=$('.panel'),qs=$$('.q'),vanImg=$('[data-l=van]'),t1=$('.t1'),lit=$('.lit');
const calm=matchMedia('(prefers-reduced-motion:reduce)'),phone=matchMedia('(max-width:760px)');
let film=null,kind='',arrived=false;
function load(){
  const k=phone.matches?'m':'d'; if(film&&kind===k)return film; if(film)film.remove();
  kind=k; film=document.createElement('video'); film.muted=true; film.playsInline=true; film.preload='auto'; film.setAttribute('aria-hidden','true'); film.tabIndex=-1;
  for(const x of['webm','mp4']){const s=document.createElement('source');s.src=`assets/van-${k}.${x}`;s.type='video/'+x;film.append(s)}
  film.addEventListener('ended',()=>{if(arrived)settle()}); vanImg.parentNode.before(film); return film;
}
function settle(){vanImg.classList.add('on');const f=film;if(f)setTimeout(()=>{if(vanImg.classList.contains('on')){f.style.transition='none';f.classList.remove('on')}},620)}
function arrive(){
  arrived=true; if(calm.matches){settle();return}
  const f=load(); f.style.transition=''; try{f.currentTime=0}catch(e){}
  let begun=false; const go=()=>{if(arrived&&!begun){begun=true;f.classList.add('on')}};
  f.addEventListener('playing',go,{once:true}); const p=f.play(); if(p)p.catch(()=>{if(arrived)settle()});
  setTimeout(()=>{if(!begun&&arrived){begun=true;f.pause();settle()}},1600);
}
function leave(){arrived=false;vanImg.classList.remove('on');if(film){film.pause();film.style.transition='opacity .4s';film.classList.remove('on')}}
function set(q,on){
  q.setAttribute('aria-pressed',on); const im=$(`[data-l="${q.dataset.q}"]`); im.classList.remove('strike'); im.classList.toggle('on',on);
  if(on&&!calm.matches){void im.offsetWidth;im.classList.add('strike')}
  const n=qs.filter(x=>x.getAttribute('aria-pressed')==='true').length; camp.classList.toggle('yes',n>0); t1.textContent=n?'You need us!':'';
  if(n&&!arrived)arrive(); if(!n&&arrived)leave();
  panel.classList.remove('nudge');
}
qs.forEach(q=>q.addEventListener('click',()=>set(q,q.getAttribute('aria-pressed')!=='true')));
addEventListener('load',()=>{setTimeout(load,300);if(!calm.matches)setTimeout(()=>{if(!camp.classList.contains('yes'))panel.classList.add('nudge')},1800)});
phone.addEventListener('change',()=>{if(!arrived)load();else settle()});
// hours, by the clock in Erwin
const now=$('.now'),names=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function clock(){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',hour:'numeric',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const d=names.indexOf(p.weekday),m=+p.hour*60+ +p.minute,h=+p.hour%12||12,at=`${p.weekday} ${h}:${p.minute} ${+p.hour<12?'a.m.':'p.m.'}`;
  $$('.days b').forEach(b=>b.remove()); $$('.days span').forEach(s=>s.classList.toggle('today',+s.dataset.d===d));
  const inn=d>0&&d<6&&m>=540&&m<960; if(inn){const b=document.createElement('b');b.style.left=(m-540)/420*100+'%';$(`.days [data-d="${d}"] i`).append(b)}
  now.textContent=inn?`It's ${at} in Erwin, inside business hours.`:`It's ${at} in Erwin, outside business hours. You can leave a message anytime.`;
}
clock();setInterval(clock,20000);
// message starter
const msg=$('[name=msg]'),parts=$('.parts');let auto='';
function start(){const v=$('[name=need]:checked').value;parts.hidden=!/part/.test(v);if(msg.value===auto){msg.value=auto=v?v+' ':''}}
$$('[name=need]').forEach(r=>r.addEventListener('change',start));start();
$('.form').addEventListener('submit',e=>{e.preventDefault();$('.done').textContent="This is a design preview. Please contact Mario's RV Repair at 919-210-9695."});
// photos
const view=$('.view'),ph=$$('.ph img'),vi=$('.view img'),vp=$('.view p');let at=0;
const show=i=>{at=(i+ph.length)%ph.length;vi.src=ph[at].currentSrc||ph[at].src;vi.alt=ph[at].alt;vp.textContent=ph[at].alt+'.'};
$$('.ph').forEach((b,i)=>b.addEventListener('click',()=>{show(i);view.showModal()}));
$('.pv').onclick=()=>show(at-1);$('.nx').onclick=()=>show(at+1);$('.cl').onclick=()=>view.close();
view.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)});
view.addEventListener('click',e=>{if(e.target===view)view.close()});
let x0=null;view.addEventListener('pointerdown',e=>x0=e.clientX);view.addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>45)show(at+(e.clientX<x0?1:-1));x0=null});
})();
