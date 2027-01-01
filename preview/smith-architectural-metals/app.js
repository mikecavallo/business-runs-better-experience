(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const mb=$('.mb'),nav=$('#nav');mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';nav.style.setProperty('--nt',$('.top').getBoundingClientRect().bottom+'px');document.body.style.overflow=o?'hidden':''};
nav.addEventListener('click',e=>{if(e.target.closest('a')&&nav.classList.contains('open'))mb.click()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){mb.click();mb.focus()}});

/* ---------- the stair: 34 pictures of one flight, bent from straight to spiral ---------- */
const N=34,hero=$('#hero'),cv=$('#cv'),cx=cv.getContext('2d'),sl=$('#r'),po=$('#poster'),im=[];
let W,H,ph,S,X,Y,t=1,want=1,raf=0,last=0,shown=-1,touched=false,got=0,play=null;
function size(){const b=hero.getBoundingClientRect(),was=ph;W=b.width;H=b.height;ph=W<=800;const k=Math.min(devicePixelRatio||1,ph?2:1.25);cv.width=W*k;cv.height=H*k;cx.setTransform(k,0,0,k,0,0);
  if(ph){const top=$('.say').getBoundingClientRect().bottom-b.top+4,bot=$('.dial').getBoundingClientRect().top-b.top+12;S=Math.min((bot-top)/.97/1000,W*1.9/1400);X=W/2-.487*1400*S;Y=bot-.985*1000*S}
  else{S=Math.min((H-78)/965,W*.86/1400);X=Math.min(W*.685,W-430*S)-.487*1400*S;Y=(H-72)-.972*1000*S}
  po.style.width=1400*S+'px';po.style.height=1000*S+'px';po.style.transform=`translate(${X}px,${Y}px)`;
  shown=-1;if(was!==ph){im.length=0;got=0;load()}kick()}
/* the floor shadow melts into the paint before the picture ends */
function fade(X){const w=1400*S,h=1000*S;cx.globalCompositeOperation='destination-out';const e=(x0,y0,x1,y1)=>{const q=cx.createLinearGradient(x0,y0,x1,y1);for(let i=0;i<=6;i++){const v=i/6;q.addColorStop(v,`rgba(0,0,0,${(1-v*v*(3-2*v)).toFixed(3)})`)}cx.fillStyle=q};
  e(X,0,X+w*.16,0);cx.fillRect(X-2,Y+h*.55,w*.16+2,h*.45+2);e(0,Y+h,0,Y+h*.95);cx.fillRect(X-2,Y+h*.95,w+4,h*.05+3);if(X+w<W-1){e(X+w,0,X+w*.9,0);cx.fillRect(X+w*.9,Y+h*.3,w*.1+2,h*.7+2)}cx.globalCompositeOperation='source-over'}
function near(i){for(let d=0;d<N;d++){if(im[i-d])return i-d;if(im[i+d])return i+d}return -1}
function draw(){const i=near(Math.round(t*(N-1)));if(i<0||i===shown)return;shown=i;cx.clearRect(0,0,W,H);const x=X+(ph?(1-i/(N-1))*Math.min(44,W*.1):0);cx.drawImage(im[i],x,Y,1400*S,1000*S);fade(x);if(po.style.visibility!=='hidden')po.style.visibility='hidden'}
function load(){const set=ph?'m':'s',me=ph,q=[33];for(const s of[8,4,2,1])for(let i=33;i>=0;i-=s)if(!q.includes(i))q.push(i);if(!q.includes(0))q.push(0);let k=0;
  const next=()=>{if(k>=N||me!==ph)return;const i=q[k++],g=new Image();g.onload=()=>{(g.decode?g.decode().catch(()=>{}):Promise.resolve()).then(()=>{if(me!==ph)return;im[i]=g;got++;shown=-1;kick();if(got===N)intro();next()})};g.onerror=next;g.src=`assets/${set}${String(i).padStart(2,'0')}.avif`};next();next();next()}
function word(){const s=t<.04?'Straight':t>.96?'Spiral':Math.round(t*100)+' percent bent';sl.setAttribute('aria-valuetext',s)}
function tick(n){raf=0;const dt=Math.min(.05,(n-(last||n))/1000||.016);last=n;
  if(play){play.p+=dt/play.d;const e=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,p=Math.min(1,play.p);want=t=p<.42?1-e(p/.42):p<.5?0:e((p-.5)/.5);if(p>=1)play=null}
  else if(Math.abs(want-t)>.0008)t=calm?want:t+(want-t)*(1-Math.exp(-dt*9));else t=want;
  if(!sliding)sl.value=t*1000;word();draw();if(play||t!==want)raf=requestAnimationFrame(tick);else last=0}
function kick(){if(!raf)raf=requestAnimationFrame(tick)}
function intro(){if(touched||calm||intro.d||scrollY>200)return;intro.d=1;play={p:0,d:4.2};kick()}
let sliding=false;const stop=()=>{touched=true;play=null};
sl.addEventListener('input',()=>{stop();sliding=true;want=sl.value/1000;kick()});sl.addEventListener('change',()=>sliding=false);
const hold=()=>{if(!play&&touched)return;stop();want=sl.value/1000;kick()};sl.addEventListener('pointerdown',hold);sl.addEventListener('keydown',e=>{if(e.key!=='Tab'&&e.key!=='Shift')hold()});
let dg=null;cv.addEventListener('pointerdown',e=>{if(e.button)return;stop();want=t;dg={x:e.clientX,t};cv.setPointerCapture(e.pointerId);cv.classList.add('drag')});
cv.addEventListener('pointermove',e=>{if(dg){want=Math.max(0,Math.min(1,dg.t+(dg.x-e.clientX)/(ph?260:520)));kick()}});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{dg=null;cv.classList.remove('drag')}));
new ResizeObserver(size).observe(hero);size();if(document.fonts)document.fonts.ready.then(size);

/* ---------- where we work ---------- */
const bb=$$('#bl button'),bf=$$('#bp figure');let z=1;
const show=b=>{if(b.getAttribute('aria-pressed')==='true')return;bb.forEach(x=>x.setAttribute('aria-pressed',x===b));bf.forEach(f=>f.classList.toggle('on',f.dataset.k===b.dataset.k))};
bb.forEach(b=>{b.onclick=()=>show(b);b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(b)})});

/* ---------- one stair, three places ---------- */
const tr=$$('#tri button');const open=b=>tr.forEach(x=>x.setAttribute('aria-pressed',x===b));tr.forEach(b=>{b.onclick=()=>open(b);b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')open(b)})});

/* ---------- finishes ---------- */
const fin=$('#finishes'),st=$('#stage'),fb=$$('#chips button'),fi={};
const pic=f=>fi[f]||(fi[f]=(()=>{const g=new Image();g.alt='';g.src=`assets/f-${f}.avif`;g.dataset.f=f;return g})());
let cur=null;async function paint(f,quick){if(cur===f)return;cur=f;const b=fb.find(x=>x.dataset.f===f);fb.forEach(x=>x.setAttribute('aria-pressed',x===b));$('#fd').textContent=b.dataset.t;const g=pic(f);try{await g.decode()}catch(e){}if(cur!==f)return;
  $$('img',st).forEach(i=>{if(i.classList.contains('on')){i.className='old'}else if(i!==g)i.remove()});g.className=quick?'old':'';st.append(g);void g.offsetWidth;fin.dataset.f=f;g.className=quick?'old on':'on'}
fb.forEach(b=>b.onclick=()=>paint(b.dataset.f));
new IntersectionObserver((a,o)=>{if(a[0].isIntersecting){o.disconnect();paint('primer',true);setTimeout(()=>fb.forEach(b=>pic(b.dataset.f)),600)}},{rootMargin:'700px'}).observe(fin);

/* ---------- photo rail, form ---------- */
const rl=$('#rail');let rd=null;rl.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.button){rd={x:e.clientX,s:rl.scrollLeft};rl.setPointerCapture(e.pointerId);rl.classList.add('drag')}});rl.addEventListener('pointermove',e=>{if(rd)rl.scrollLeft=rd.s-(e.clientX-rd.x)});['pointerup','pointercancel'].forEach(n=>rl.addEventListener(n,()=>{rd=null;rl.classList.remove('drag')}));
$('#f').addEventListener('submit',e=>{e.preventDefault();$('#done').textContent='This is a design preview. Please contact Smith Architectural Metals at 336.273.1970.'});
})();
