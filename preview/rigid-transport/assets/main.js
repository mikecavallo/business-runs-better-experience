(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// menus
const menu=$('.menu'),nav=$('#nav'),sb=$('.sub button');
const shut=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');sb.setAttribute('aria-expanded','false')};
menu.onclick=()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)};
sb.onclick=()=>sb.setAttribute('aria-expanded',sb.getAttribute('aria-expanded')!=='true');
addEventListener('keydown',e=>{if(e.key==='Escape'){const f=nav.contains(document.activeElement);const m=nav.classList.contains('open');shut();if(f)(m?menu:sb).focus()}});
addEventListener('pointerdown',e=>{if(!e.target.closest('header'))shut()});
document.querySelectorAll('[data-stay]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();shut()}));

// the load: frames 0-47 roll the tarp, 48-63 pull the straps, then a short film drives it away
const N=64,T=47,cv=$('#cv'),cx=cv.getContext('2d'),stage=$('#stage'),roll=$('#roll'),go=$('#go'),tip=$('#tip'),live=$('#live'),vid=$('#vid');
const tall=matchMedia('(max-aspect-ratio:11/10)');let set,f=0,shown=-1,mode='tarp',raf=0;
const sets={};
function load(k){
  if(sets[k])return sets[k];
  const s=sets[k]={im:Array(N),k,w:k==='t'?880:1760,h:k==='t'?1100:978},order=[];
  for(const st of[8,4,2,1])for(let i=st;i<N;i+=st)if(!order.includes(i))order.push(i);
  if(!order.includes(63))order.push(63);
  let q=0;const next=()=>{if(q>=order.length)return;const i=order[q++],m=new Image();m.decoding='async';m.onload=()=>{s.im[i]=m;if(set===s){shown=-1;draw()}next()};m.onerror=next;m.src=`assets/${k}/${String(i).padStart(2,'0')}.webp`};
  for(let i=0;i<5;i++)next();return s;
}
function use(){set=load(tall.matches?'t':'w');cv.width=set.w;cv.height=set.h;shown=-1;vid.removeAttribute('src');vid.classList.remove('show');if(mode==='gone'||mode==='going'){mode='strapped';f=63;ui()}draw()}
function draw(){
  let i=Math.round(f);if(i>0&&!set.im[i]){let b=0;for(let d=1;d<N;d++){if(i-d>0&&set.im[i-d]){b=i-d;break}if(i+d<N&&set.im[i+d]&&i+d<=(i<=T?T:63)){b=i+d;break}}i=b}
  if(i===shown)return;shown=i;cx.clearRect(0,0,cv.width,cv.height);if(i)cx.drawImage(set.im[i],0,0,cv.width,cv.height);
}
function ui(){
  const t=Math.min(f,T);roll.value=Math.round(t);roll.style.setProperty('--p',t/T*100+'%');
  const c=f>=T-3;
  if(mode==='tarp'){tip.textContent=c?'Covered. Now strap it down':'Drag the tarp over the load';go.textContent=c?'Strap it down':'Roll the tarp'}
  if(mode==='strapping')tip.textContent='Pulling the straps';
  if(mode==='strapped'){tip.textContent='Five straps, pulled tight';go.textContent='Send it'}
  if(mode==='going'){tip.textContent='Rolling out'}
  if(mode==='gone'){tip.textContent='On the road';go.textContent='Load another'}
  roll.setAttribute('aria-valuetext',f<2?'Load uncovered':c?'Load covered':Math.round(t/T*100)+' percent covered');
}
function play(to,ms,end){
  cancelAnimationFrame(raf);const a=f,t0=performance.now();
  if(calm||ms<=0){f=to;draw();ui();end&&end();return}
  const k=n=>{const u=Math.min(1,(n-t0)/ms),e=u<.5?2*u*u:1-(2-2*u)**2/2;f=a+(to-a)*e;draw();ui();if(u<1)raf=requestAnimationFrame(k);else end&&end()};raf=requestAnimationFrame(k);
}
const back=()=>{if(mode!=='tarp'){mode='tarp';vid.pause();vid.classList.remove('show');stage.classList.remove('done');cancelAnimationFrame(raf)}};
const readyVid=()=>{const s=`assets/${set.k}/go.mp4`;if(vid.getAttribute('src')!==s){vid.src=s;vid.preload='auto';vid.load()}};
function set_(v){back();cancelAnimationFrame(raf);f=Math.max(0,Math.min(T,v));draw();ui();if(f>30)readyVid()}
roll.addEventListener('input',()=>set_(+roll.value));
go.onclick=()=>{
  if(mode==='tarp'&&f<T-3){readyVid();play(T,2600*(1-f/T)+300,()=>live.textContent='The load is covered.')}
  else if(mode==='tarp'){readyVid();mode='strapping';ui();play(63,1900,()=>{mode='strapped';ui();live.textContent='Five straps are tight. Ready to send.'})}
  else if(mode==='strapping')return;
  else if(mode==='strapped'){
    mode='going';ui();stage.classList.add('done');readyVid();
    const fin=()=>{if(mode!=='going')return;mode='gone';ui();live.textContent='The truck has left the yard.'};
    const on=()=>{if(mode==='going')vid.classList.add('show')};
    vid.onended=fin;vid.onerror=()=>{if(mode==='going'){mode='strapped';stage.classList.remove('done');ui()}};
    if(calm){const e=()=>{vid.currentTime=vid.duration-.05;vid.onseeked=()=>{on();fin()}};vid.readyState>0?e():vid.onloadedmetadata=e}
    else{vid.currentTime=0;if('requestVideoFrameCallback'in vid)vid.requestVideoFrameCallback(on);else vid.onplaying=on;const p=vid.play();p&&p.catch(()=>{if(mode==='going'){mode='strapped';stage.classList.remove('done');ui()}})}
  }
  else if(mode==='gone'||mode==='going'){back();f=0;draw();ui();live.textContent='A new load is on the deck.'}
};
let sx,sf,pid=null;
stage.addEventListener('pointerdown',e=>{if(e.button||mode==='going'||mode==='gone'||mode==='strapping')return;pid=e.pointerId;sx=e.clientX;sf=Math.min(f,T);stage.classList.add('grab')});
addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;const d=(e.clientX-sx)/(stage.clientWidth*(set.k==='t'?.8:.72))*T*.84;if(Math.abs(e.clientX-sx)>3)set_(sf+d)});
const up=e=>{if(e.pointerId===pid){pid=null;stage.classList.remove('grab');if(mode==='tarp'&&f>37)play(T,400)}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
tall.addEventListener('change',use);use();ui();
// once, at the start: the tarp begins to roll, then waits for the visitor
if(!calm){let w=0;const s=setInterval(()=>{if(++w>60||f>0||pid!==null)return clearInterval(s);if(set.im[16]&&set.im[8]&&set.im[12]&&set.im[4]){clearInterval(s);setTimeout(()=>{if(f===0&&mode==='tarp'&&pid===null)play(13,1300)},500)}},200)}

// map
const H=[826.5,347.6],sel=$('#to'),ans=$('#ans'),route=$('#route'),dest=$('#dest'),st=[...document.querySelectorAll('#st path')];let cur,mr;
function pick(n){
  cur&&cur.classList.remove('sel');const p=cur=st.find(q=>q.dataset.n===n);cancelAnimationFrame(mr);
  if(!p){route.setAttribute('d','');dest.setAttribute('r',0);ans.textContent='Every trip on this map starts in Goldsboro.';return}
  sel.value=n;p.classList.add('sel');p.parentNode.append(p);const[x,y]=p.dataset.c.split(',').map(Number),on=p.classList.contains('on');
  if(!on){route.setAttribute('d','');dest.setAttribute('r',0);ans.innerHTML=`${n} is outside the area shaded on Rigid’s map. Call <a href="tel:+19197782040">919-778-2040</a> and ask.`;return}
  if(n==='North Carolina'){route.setAttribute('d','');dest.setAttribute('r',0);ans.textContent='North Carolina is home. Rigid is at 371 West Hill Street in Goldsboro.';return}
  const mi=Math.round(Math.hypot(x-H[0],y-H[1])*3959/1300/10)*10;
  ans.textContent=`${n==='District of Columbia'?'Washington, DC':n} is on Rigid’s map, roughly ${mi.toLocaleString('en-US')} miles from Goldsboro in a straight line to the middle of the state.`.replace('DC is on','DC is on').replace(/(DC.*)middle of the state/,'$1middle of the city');
  route.setAttribute('d',`M${H}Q${(x+H[0])/2} ${(y+H[1])/2-Math.hypot(x-H[0],y-H[1])*.22} ${x} ${y}`);const L=route.getTotalLength();route.style.strokeDasharray=L;dest.setAttribute('cx',x);dest.setAttribute('cy',y);
  const t0=performance.now(),d=calm?0:350+L*1.1,k=t=>{const u=d?Math.min(1,(t-t0)/d):1;route.style.strokeDashoffset=L*(1-u*(2-u));dest.setAttribute('r',u>.9?9*Math.min(1,(u-.9)*10):0);if(u<1)mr=requestAnimationFrame(k)};k(t0);
}
sel.onchange=()=>pick(sel.value);$('#st').addEventListener('click',e=>{const n=e.target.dataset.n;if(n)pick(n)});

// two ways to drive
const tabs=[$('#ta'),$('#tb')],tab=(i,foc)=>{tabs.forEach((t,j)=>{t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1;$('#'+t.getAttribute('aria-controls')).hidden=i!==j});if(foc)tabs[i].focus()};
tabs.forEach((t,i)=>{t.onclick=()=>tab(i);t.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();tab(e.key==='Home'?0:e.key==='End'?1:1-i,1)}}});

document.querySelectorAll('nav a,footer a,.logo').forEach(a=>a.addEventListener('click',()=>shut()));
document.querySelectorAll('[data-tab]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();tab(+a.dataset.tab);$('.pick').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});tabs[+a.dataset.tab].focus({preventScroll:true})}));

// form: shown only, nothing is sent
$('#form').addEventListener('submit',e=>{e.preventDefault();let bad;['n','e','m'].forEach(i=>{const q=$('#'+i),b=!q.checkValidity();q.setAttribute('aria-invalid',b);if(b&&!bad)bad=q});
  if(bad){$('#sent').textContent=bad.id==='e'?'Enter an e-mail address like name@example.com.':bad.id==='n'?'Enter your name.':'Write a short message.';bad.focus();return}
  $('#sent').textContent='This is a design preview. Please contact Rigid Transport at 919-778-2040.'});
})();
