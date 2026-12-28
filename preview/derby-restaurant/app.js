const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)]
const still=matchMedia('(prefers-reduced-motion: reduce)'),V=['break','lunch','daily'],hat=$('#hat'),food=$('#food'),brim=$('i',hat),tabs=$$('.tabs button')
const ALT={break:'A breakfast plate with eggs and biscuits',lunch:'A sandwich on a big round bun with a side',daily:'A blue plate with a daily special and two sides'}
const cache={},load=v=>cache[v]||(cache[v]=new Promise((ok,no)=>{const m=new Image;m.onload=()=>m.decode().then(()=>ok(m),()=>ok(m));m.onerror=()=>{delete cache[v];no()};m.alt=ALT[v];m.className=v;m.src=`assets/${v}.webp`}))
// one spring drives the hat: 0 is on the hut, 1 is lifted
let l=0,vel=0,goal=0,want=null,shown=null,raf=0,last=0,drag=null
const unit=()=>hat.offsetWidth/425
function draw(){const u=unit(),k=Math.max(0,l)
  hat.style.transform=`translateY(${(-164*l*u).toFixed(1)}px) rotate(${(-7.5*l).toFixed(2)}deg)`
  brim.style.transform=`scaleY(${Math.min(1,k*1.2).toFixed(3)})`
  const s=Math.min(1,k/.8),e=s*s*(3-2*s);food.style.transform=`scale(${(.5+.5*e).toFixed(3)})`;food.style.visibility=k>.03?'visible':'hidden'}
function put(){if(want){shown=want.v;food.replaceChildren(want.m);want=null;goal=1}}
function tick(t){raf=0;const dt=Math.min(.032,(t-last)/1000||.016);last=t
  if(!drag){const to=want?0:goal,down=to<l;vel+=((to-l)*(down?420:150)-vel*(down?34:15))*dt;l+=vel*dt;if(l<0){l=0;vel=want?0:-vel*.22}
    if(want&&l<.02){vel=0;put()}}
  draw();if(drag||want||Math.abs(goal-l)>.001||Math.abs(vel)>.01)run();else{l=goal;vel=0;draw()}}
const run=()=>{if(!raf){if(performance.now()-last>60)last=performance.now();raf=requestAnimationFrame(tick)}}
const note=$('.note'),NOTE=note.textContent
let turn=0
function mark(v){tabs.forEach(b=>{const on=b.dataset.v===v;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});$$('#say p').forEach(p=>p.hidden=p.dataset.p!==v);$('#say').setAttribute('aria-labelledby','t-'+v)}
async function pick(v){const n=++turn;mark(v);if(shown===v&&!want){goal=1;run();return}
  let m;note.textContent=NOTE;try{m=await load(v)}catch{if(n===turn){if(shown)mark(shown);note.textContent='That photo did not load. Please try again.'}return}if(n!==turn)return;want={v,m}
  if(still.matches){put();l=1;vel=0;draw()}else run()}
const cur=()=>tabs.find(b=>b.getAttribute('aria-selected')==='true').dataset.v,next=()=>pick(V[(V.indexOf(cur())+1)%3])
tabs.forEach((b,i)=>{b.onclick=()=>pick(b.dataset.v);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const t=tabs[(i+d+3)%3];t.focus();pick(t.dataset.v)}}})
hat.addEventListener('pointerdown',e=>{if(e.button)return;drag={y:e.clientY,l,m:0,py:e.clientY,t:performance.now()};hat.setPointerCapture(e.pointerId)})
hat.addEventListener('pointermove',e=>{if(!drag)return;const d=drag.y-e.clientY;drag.m=Math.max(drag.m,Math.abs(d));if(drag.m<5)return;const t=performance.now(),nl=Math.max(0,Math.min(1.15,drag.l+d/(164*unit())));vel=(nl-l)/Math.max(.008,(t-drag.t)/1000)*.5;drag.t=t;l=nl;if(want&&l<.03)put();run()})
const up=()=>{if(!drag)return;const m=drag.m;drag=null;if(m>=5){hat.dataset.s=1;setTimeout(()=>delete hat.dataset.s,60);goal=l+vel*.12>.45?1:0;vel=Math.max(-4,Math.min(4,vel))}run()}
hat.addEventListener('pointerup',up);hat.addEventListener('pointercancel',up)
hat.onclick=()=>{if(hat.dataset.s)return;if(goal<.5&&shown){goal=1;run()}else next()}
// first lift: once the photo and the first plate are in
const ph=$('.photo');Promise.all([ph.complete?0:new Promise(r=>{ph.onload=ph.onerror=r}),$('img',hat).decode().catch(()=>0),load('break').catch(()=>0)]).then(()=>setTimeout(()=>{if(!turn)pick('break');V.slice(1).forEach(v=>load(v).catch(()=>0))},still.matches?0:650))
draw();addEventListener('resize',draw)
document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(a)e.preventDefault()})
const mb=$('#mb'),nav=$('#nav'),menu=o=>{nav.classList.toggle('on',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};mb.onclick=()=>menu(!nav.classList.contains('on'));addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);mb.focus()}})
// hours: a line of pennants like the ones on the hut; today is picked first
const line=$('#line'),days=$$('button',line),READ=d=>d===1?'Closed on Mondays':d===0?'Sunday: 7AM – 3PM':'Tues–Sat: 7AM – 8PM'
function day(d,sway){days.forEach(b=>{const on=+b.dataset.d===d;b.setAttribute('aria-pressed',on);if(on&&sway){const i=days.indexOf(b);[i-1,i,i+1].forEach((k,n)=>{const li=days[k]&&days[k].parentNode;if(!li)return;li.classList.remove('sway');void li.offsetWidth;li.style.animationDelay=Math.abs(n-1)*70+'ms';li.classList.add('sway')})}});$('#read b').innerHTML=READ(d).split(': ').map(t=>`<span>${t}</span>`).join(': ')}
let today;try{today=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Date().toLocaleDateString('en-US',{weekday:'short',timeZone:'America/New_York'}))}catch{today=new Date().getDay()}
day(today<0?2:today);days.forEach(b=>b.onclick=()=>day(+b.dataset.d,true))
// the whole old photo, with a glass to look closer
const pr=$('#print'),gl=$('#glass'),pi=$('img',pr);let gx=.215,gy=.36
function look(x,y){gx=Math.max(0,Math.min(1,x));gy=Math.max(0,Math.min(1,y));const w=pi.offsetWidth,h=pi.offsetHeight,g=gl.offsetWidth,z=Math.max(1.9,1500/w);pr.classList.add('on');gl.style.transform=`translate(${pi.offsetLeft+gx*w-g/2}px,${pi.offsetTop+gy*h-g/2}px)`;gl.style.backgroundSize=`${w*z}px ${h*z}px`;const b=gl.clientWidth/2;gl.style.backgroundPosition=`${b-gx*w*z}px ${b-gy*h*z}px`}
const at=e=>look(e.offsetX/pi.offsetWidth,e.offsetY/pi.offsetHeight);pi.addEventListener('pointermove',at);pi.addEventListener('pointerdown',at);pr.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&document.activeElement!==pr)pr.classList.remove('on')})
pr.addEventListener('focus',()=>{if(pr.matches(':focus-visible'))look(gx,gy)});pr.addEventListener('blur',()=>pr.classList.remove('on'))
pr.addEventListener('keydown',e=>{const d={ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[e.key];if(d){e.preventDefault();look(gx+d[0],gy+d[1])}else if(e.key==='Escape')pr.classList.remove('on')})
// preview form: nothing is sent
const err=(id,t)=>{const i=$('#'+id);$('#'+id+'e').textContent=t;i.setAttribute('aria-invalid',!!t);if(t)i.setAttribute('aria-describedby',id+'e');else i.removeAttribute('aria-describedby');return!t},vn=()=>err('fn',$('#fn').value.trim()?'':'Please add your name.'),ve=()=>err('fe',/^\S+@\S+\.\S+$/.test($('#fe').value.trim())?'':'Please add an email address like name@example.com.')
$('#fn').oninput=()=>{if($('#fne').textContent)vn()};$('#fe').oninput=()=>{if($('#fee').textContent)ve()}
$('#form').onsubmit=e=>{e.preventDefault();const a=vn(),b=ve();$('#done').innerHTML=a&&b?'This is a design preview. Please contact The Derby Restaurant at <span style="white-space:nowrap">336-786-7082.</span>':'';if(!a)$('#fn').focus();else if(!b)$('#fe').focus()}
