(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
document.documentElement.classList.add('js')
// menu links are shown but stay put
document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(a)e.preventDefault()})
const mb=$('#mb'),nav=$('#nav');mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){mb.click();mb.focus()}})

const YAW=[-38,-30,-22,-14,-7,0,7,14,22],Z=5
const NAME={pet:'a white llama',show:'a white and rust llama in a red halter',guard:'a dark brown llama standing tall',trek:'a rust llama in a blue halter carrying a rolled blanket',fiber:'a silver llama with a long silky coat and a fringe',mask:'a black and white llama',appy:'a spotted llama',pal:'a tan llama beside a black-faced sheep'}
const COL=[['mask','Black and white'],['appy','Spotted'],['pet','White'],['fiber','Silver'],['guard','Dark brown']]
const stage=$('#stage'),herd=$('#herd'),cv=$('#cv'),cx=cv.getContext('2d'),gh=$('#gh'),gx=gh.getContext('2d'),pic=$('#pic'),tag=$('#tag'),still=matchMedia('(prefers-reduced-motion:reduce)')
const src=(v,i)=>`assets/ll/${v}_${YAW[i]}.avif`,store={}
const load=(v,i)=>{const s=store[v]??=[];return s[i]??=new Promise(ok=>{const m=new Image();m.onload=async()=>{try{await m.decode()}catch{}s[i].im=m;ok(m);kick()};m.onerror=()=>ok(null);m.src=src(v,i)})}
const im=(v,i)=>store[v]?.[i]?.im
const rest=async v=>{for(const i of[4,6,3,7,2,1,0,8]){if(cur!==v)return;await load(v,i)}if(!hi&&!still.matches){hi=1;if(!moved){want=1.6;t0();setTimeout(()=>{if(!moved){want=Z;t0()}},1100)}}}
let hi=0,moved=0;const t0=()=>{if(!raf)last=performance.now();kick()}
let cur='pet',pos=Z,want=Z,vel=0,raf=0,last=0,drawn='',walk=null,pend='',tilt=0,tiltTo=0,seq=0
function draw(){const a=Math.floor(pos),f=pos-a,near=i=>{for(let d=0;d<9;d++){if(im(cur,i-d))return im(cur,i-d);if(im(cur,i+d))return im(cur,i+d)}}
  const A=near(a),B=f>.02?near(a+1):null,e=f*f*(3-2*f);if(!A)return false
  const key=[cur,A.src,B?.src,B&&B!==A?e.toFixed(2):0].join();if(key===drawn)return true;drawn=key
  cx.globalCompositeOperation='copy';cx.globalAlpha=1
  if(B&&B!==A){cx.globalAlpha=1-e;cx.drawImage(A,0,0);cx.globalCompositeOperation='lighter';cx.globalAlpha=e;cx.drawImage(B,0,0)}else cx.drawImage(A,0,0)
  cx.globalAlpha=1;herd.classList.add('live');return true}
const io=t=>t<.5?2*t*t:1-(2-2*t)**2/2,out=t=>1-(1-t)**3
function frame(t){raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;let busy=false
  const goal=Math.abs(want-pos)<.6&&Math.abs(vel)<1?Math.round(want):want
  vel+=((goal-pos)*70-vel*15)*dt;pos=Math.max(0,Math.min(8,pos+vel*dt))
  if(Math.abs(goal-pos)>.004||Math.abs(vel)>.02)busy=true;else{pos=goal;vel=0}
  tilt+=(tiltTo-tilt)*Math.min(1,dt*7);if(Math.abs(tiltTo-tilt)>.01)busy=true
  let x=0,y=0,s=1,r=tilt,o=1
  if(walk){const p=Math.max(0,Math.min(1,(t-walk.t)/walk.d));busy=true
    const e=out(p),k=1-p;x=(1-e)*30;y=(1-e)*11;s=1-(1-e)*.16;o=Math.min(1,p*7)
    const b=Math.sin(p*Math.PI*5);y+=Math.abs(b)*1.1*k;r+=b*1.5*k
    if(p>=1)walk=null}
  cv.style.transform=pic.style.transform=`translate(${x.toFixed(2)}%,${y.toFixed(2)}%) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`;cv.style.opacity=o
  draw();if(busy)kick()}
function kick(){if(!raf){raf=requestAnimationFrame(frame)}}
// the old llama only leaves once the new one is ready, and they pass each other
async function choose(v,b){if(v===cur&&!pend){good=now();return}const id=++seq;pend=v;b.classList.add('wait')
  const m=await load(v,Z);b.classList.remove('wait');if(id!==seq)return;pend=''
  if(!m){store[v]=[];undo();return}
  good=now();if(v===cur)return
  if(!still.matches&&cv.width&&herd.classList.contains('live')){gx.clearRect(0,0,1300,1250);gx.drawImage(cv,0,0);const t=getComputedStyle(cv).transform
    gh.getAnimations().forEach(a=>a.cancel());gh.animate([{transform:t,opacity:1},{transform:'translate(16%,3%) rotate(2deg) scale(.95)',opacity:1,offset:.45},{transform:'translate(40%,12%) scale(.86)',opacity:0}],{duration:620,easing:'cubic-bezier(.45,0,.75,.6)',fill:'both'})}
  stage.dataset.v=good.v;cur=v;pos=want=Z;vel=0;drawn='';cv.setAttribute('aria-label','Artwork of '+NAME[v]+' looking over the fence at you');draw()
  walk=still.matches?null:{d:950,t:performance.now()+120};last=performance.now();kick();rest(v)}
const btn=$$('.rail button'),notes=$$('.note'),NOTE=notes[0].textContent
COL.forEach(([v,n],i)=>{const b=document.createElement('button');b.dataset.c=v;b.setAttribute('aria-label',n);b.style.backgroundPosition=i*25+'% 0';b.onclick=()=>{mark('color',v);choose(v,b)};tag.append(b)})
const cn=document.createElement('b');cn.setAttribute('aria-live','polite');tag.append(cn)
const now=()=>({v:$('.rail [aria-pressed=true]').dataset.v,c:$('[aria-pressed=true]',tag).dataset.c})
function mark(v,c){btn.forEach(o=>{const on=o.dataset.v===v;o.setAttribute('aria-pressed',on);if(on)$$('[data-w]').forEach(e=>e.textContent=o.textContent)})
  $$('button',tag).forEach(o=>o.setAttribute('aria-pressed',o.dataset.c===c));cn.textContent=COL.find(o=>o[0]===c)[1];tag.hidden=v!=='color';notes.forEach(n=>n.textContent=NOTE);const f=$(`#form [value=${v}]`);if(f)f.checked=true}
// a llama that fails to load: the one at the fence stays, and so does its choice
function undo(){mark(good.v,good.c);notes.forEach(n=>n.textContent='That llama did not load. Please try again.')}
mark('pet','mask');let good=now()
btn.forEach(b=>b.onclick=()=>{const v=b.dataset.v,c=now().c;mark(v,c);choose(v==='color'?c:v,b)})
// the head follows the pointer or finger
function look(e){moved=1;const q=herd.getBoundingClientRect(),hx=q.left+q.width*.64,hy=q.top+q.height*.24,d=e.clientX-hx,W=innerWidth
  want=d<0?Z+Z*Math.max(-1,d/Math.max(150,Math.min(hx-20,W*.62))):Z+3*Math.min(1,d/Math.max(120,W*.24));tiltTo=still.matches?0:Math.max(-1,Math.min(1,(e.clientY-hy)/innerHeight))*(d<0?-1.1:1.1);last=last||performance.now();if(!raf)last=performance.now();kick()}
stage.addEventListener('pointermove',look,{passive:true});stage.addEventListener('pointerdown',look,{passive:true})
stage.addEventListener('pointerleave',()=>{want=Z;tiltTo=0;last=performance.now();kick()})
// photos hang from one nail each and swing as you walk along the wall
const walk$=$('#walk'),L=$$('li',walk$),bar=$('#bar'),sw=L.map((_,i)=>({a:0,v:0,k:46+(i*37%23),c:3.1+(i%3)*.5}));let px=0,pt=0,sr=0,grab=null,glide=0
function swing(t){sr=0;const dt=Math.min(.033,(t-pt)/1000||.016);pt=t;let x=walk$.scrollLeft
  if(!grab&&Math.abs(glide)>14){x+=glide*dt;walk$.scrollLeft=x;glide*=Math.exp(-dt*2.6)}else if(!grab)glide=0
  const sp=(x-px)/dt;px=x;let on=!!glide
  sw.forEach((s,i)=>{const F=still.matches?0:Math.max(-1,Math.min(1,sp/1500));s.v+=(-s.k*s.a-s.c*s.v+F*300)*dt;s.a+=s.v*dt;s.a=Math.max(-9,Math.min(9,s.a));if(Math.abs(s.a)>.02||Math.abs(s.v)>.05)on=true;L[i].style.transform=`rotate(${s.a.toFixed(2)}deg)`})
  bar.style.transform=`translateX(${(x/Math.max(1,walk$.scrollWidth-walk$.clientWidth)*300).toFixed(1)}%)`;ends();if(on||grab)go()}
const go=()=>{if(!sr){if(performance.now()-pt>60){pt=performance.now();px=walk$.scrollLeft-(px?walk$.scrollLeft-px:0)}sr=requestAnimationFrame(swing)}}
const ends=()=>{const x=walk$.scrollLeft;$('#prev').disabled=x<4;$('#next').disabled=x>walk$.scrollWidth-walk$.clientWidth-4}
walk$.addEventListener('scroll',go,{passive:true})
walk$.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;grab={x:e.clientX,s:walk$.scrollLeft,l:e.clientX,t:performance.now()};glide=0;walk$.setPointerCapture(e.pointerId);walk$.classList.add('grab')})
walk$.addEventListener('pointermove',e=>{if(!grab)return;const n=performance.now();glide=glide*.6-(e.clientX-grab.l)/Math.max(8,n-grab.t)*1000*.4;grab.l=e.clientX;grab.t=n;walk$.scrollLeft=grab.s-(e.clientX-grab.x);go()})
const drop=()=>{if(!grab)return;if(performance.now()-grab.t>90||still.matches)glide=0;glide=Math.max(-2600,Math.min(2600,glide));grab=null;walk$.classList.remove('grab');go()};walk$.addEventListener('pointerup',drop);walk$.addEventListener('pointercancel',drop)
const step=d=>walk$.scrollBy({left:d*Math.min(walk$.clientWidth*.7,760),behavior:still.matches?'auto':'smooth'});$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);ends();new ResizeObserver(ends).observe(walk$);addEventListener('load',ends)
// address
$('#copy').onclick=async()=>{const s=$('#copy span');let ok=true;try{await navigator.clipboard.writeText($('#adr').textContent)}catch{ok=false;const g=getSelection(),a=document.createRange();a.selectNodeContents($('#adr'));g.removeAllRanges();g.addRange(a)}s.textContent=ok?'Address copied':'Address selected';setTimeout(()=>s.textContent='Copy the address',2600)}
// preview form: nothing is sent
const form=$('#form');form.addEventListener('change',e=>{if(e.target.name==='for'){const b=btn.find(o=>o.dataset.v===e.target.value);if(b)b.click()}})
const err=(id,t)=>{const i=$('#'+id);$('#'+id+'e').textContent=t;i.setAttribute('aria-invalid',!!t);if(t)i.setAttribute('aria-describedby',id+'e');else i.removeAttribute('aria-describedby');return!t}
const vn=()=>err('fn',$('#fn').value.trim()?'':'Please add your name.'),ve=()=>err('fe',/^\S+@\S+\.\S+$/.test($('#fe').value.trim())?'':'Please add an email address like name@example.com.')
$('#fn').oninput=()=>{if($('#fne').textContent)vn()};$('#fe').oninput=()=>{if($('#fee').textContent)ve()}
form.onsubmit=e=>{e.preventDefault();const a=vn(),b=ve();$('#done').innerHTML=a&&b?'This is a design preview. Please contact Four Ladies &amp; Me Farm at <span style="white-space:nowrap">336-972-7625.</span>':'';if(!a)$('#fn').focus();else if(!b)$('#fe').focus()}
const idle=window.requestIdleCallback||(f=>setTimeout(f,300))
load('pet',Z).then(m=>{if(m)addEventListener('load',()=>idle(()=>rest('pet')));if(document.readyState==='complete')idle(()=>rest('pet'))})
})()
