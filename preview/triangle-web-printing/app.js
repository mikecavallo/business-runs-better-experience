import{draw,separate,rename,flat}from'./page.js';
const $=s=>document.querySelector(s),el=(t,p={},...k)=>{const e=document.createElement(t);for(const[a,v]of Object.entries(p))a in e&&a!=='role'?e[a]=v:e.setAttribute(a,v);e.append(...k);return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)'),mob=matchMedia('(max-width:820px)'),stage=$('#stage'),cv=$('#cv'),hint=$('#hint');
let m=null,W=0,H=0,res=1,seen=true,pg=null,mono=false,top=2,vel=0,hold=false,drag=null,rush=0,copies=0;
const radios=(b,f)=>{const s=k=>{b.forEach((x,j)=>{x.setAttribute('aria-checked',j===k);x.tabIndex=j===k?0:-1});f(k)};b.forEach((x,k)=>{x.onclick=()=>s(k);x.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const j=(k+d+b.length)%b.length;b[j].focus();s(j)}}});return s};
/* ---------- menu ---------- */
{const b=$('#menu'),n=$('#nav'),set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu'};b.onclick=()=>set(!n.classList.contains('open'));n.onclick=e=>{if(e.target.closest('a'))set(false)};addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});addEventListener('pointerdown',e=>{if(!e.target.closest('.head'))set(false)})}
/* ---------- form ---------- */
const F=$('#form'),msg=$('#m'),so=$('#st');let mine='';
F.addEventListener('submit',e=>{e.preventDefault();let bad=null;for(const i of F.querySelectorAll('[required]')){const ok=i.value.trim()&&i.checkValidity();i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=i}if(bad){so.textContent=bad.id==='e'&&bad.value?'Please check the email address.':'Please fill in your name and email.';bad.focus()}else so.textContent='Looks good. This is a preview, so nothing was sent.'});F.addEventListener('input',e=>e.target.removeAttribute('aria-invalid'));
/* ---------- what they print ---------- */
const K=[['Broadsheets','broadsheet',1,1.5,'fold'],['Tabloids','tabloid',.86,1.24,''],['Magazines','magazine',.76,1.02,'st'],['Catalogs','catalog',.72,.9,'st'],['Booklets','booklet',.56,.8,'st']];let kind=0;const piece=$('#piece'),book=$('#book');
const size=()=>{const u=mob.matches?Math.min(270,innerWidth*.62):440,k=K[kind];book.style.setProperty('--bw',u*k[2]+'px');book.style.setProperty('--bh',u*k[3]+'px')};
const pickK=radios(K.map(k=>{const b=el('button',{type:'button',role:'radio'},k[0]);$('#kinds').append(b);return b}),k=>{kind=k;piece.className='piece '+K[k][4]+(piece.classList.contains('open')?' open':'');size()});pickK(0);addEventListener('resize',size);
piece.onclick=()=>{const o=piece.classList.toggle('open');piece.setAttribute('aria-label',o?'Close the sample':'Open the sample')};
$('#ask').onclick=()=>{const t=`I’d like a price quote for a ${K[kind][1]}, ${mono?'all black':'four color'}.`;const L=msg.value?msg.value.split('\n'):[],i=mine?L.indexOf(mine):-1;if(i>=0)L[i]=t;else if(!L.includes(t))L.push(t);msg.value=L.join('\n');mine=t;(mob.matches?F:$('#contact')).scrollIntoView({behavior:calm.matches?'auto':'smooth'});$('#n').focus({preventScroll:true})};
const skin=(q,i)=>new Promise(r=>flat(pg[i]).toBlob(b=>{const u=URL.createObjectURL(b);q.forEach(s=>{const e=$(s);if(e.dataset.u)URL.revokeObjectURL(e.dataset.u);e.dataset.u=u;e.style.backgroundImage=`url(${u})`});r()},'image/jpeg',.88));
/* ---------- the press ---------- */
const P0=()=>m.trav-m.at[0]+.15,job=n=>((n%8)+8)%8;
/* a change goes on the next copy to reach the first roller; copies already printed keep their old ink */
function order(layer){const n=Math.floor(P0()/m.L)+1;for(let i=0;i<8;i++)if(i<5)m.jobs[job(n+i)]=layer|(mono?16:0);if(calm.matches){m.trav=(n+1.75)*m.L;for(let i=0;i<8;i++)m.jobs[i]=layer|(mono?16:0);m.draw()}else rush=(n+1)*m.L+m.at[3]+1.25}
/* two spare plates for the front page, so a new name never touches a copy in the press */
let front=null,tm=0;
const paper=()=>$('#paper').value.trim()||'Your Paper';
function newName(){if(!pg)return;rename(pg[2],paper(),mono);separate(pg[2],0,262,front);if(m){top=top===4?2:top+1;m.plate(top,front);order(top)}skin(['.front'],2)}
$('#paper').oninput=()=>{clearTimeout(tm);tm=setTimeout(newName,260)};
radios([...document.querySelectorAll('.ink button')],k=>{mono=!!k;clearTimeout(tm);newName();book.style.filter=mono?'grayscale(1)':''});
{const r=$('#run'),on=e=>{if(e.pointerId!==undefined)r.setPointerCapture(e.pointerId);if(calm.matches){if(m){m.trav+=.5;m.draw();count()}return}hold=true;r.classList.add('on')},off=()=>{hold=false;r.classList.remove('on')};r.onpointerdown=on;r.onpointerup=r.onpointercancel=r.onblur=off;r.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();on(e)}};r.onkeyup=off;r.oncontextmenu=e=>e.preventDefault()}
let c0=null;function count(){const n=Math.floor((m.trav-m.at[3])/m.L);if(c0===null)c0=n;if(n-c0>copies){copies=n-c0;hint.textContent=copies+(copies===1?' copy':' copies')+' off the press'}}
function fit(){W=stage.clientWidth;H=stage.clientHeight;if(!m||!W)return;const a=W/H,c=m.cam;if(mob.matches)Object.assign(c,{e:[.45,-.9,6.2],t:[0,-1.75,1.75],f:33,sx:0,sy:0});else Object.assign(c,{e:[1.35,-1.0,6.1],t:[-.1,-1.9,1.9],f:a<1.5?38*1.5/a:38,sx:a<1.5?.33:.27,sy:0});m.size(W,H,px()*res);m.draw()}
const px=()=>Math.min(devicePixelRatio||1,1.75),floor=()=>Math.min(1,(m.lite?Math.sqrt(260000/(W*H)):.7)/px());let sharp=false;
let last=0,slow=0,fr=0;
function tick(t){requestAnimationFrame(tick);const raw=t-last,dt=Math.min(.04,raw/1000||0);last=t;if(!m||!seen||calm.matches)return;let want=hold?7:drag?0:rush>m.trav?Math.min(2.6,.35+(rush-m.trav)*1.6):res<1||m.lite?0:.16;
 /* a slow computer lets the press come to rest, then draws that one still picture at full sharpness */
 if((res<1||m.lite)&&!want&&!drag&&Math.abs(vel)<.02){if(!sharp){sharp=true;vel=0;m.blur=0;m.size(W,H,px());m.draw()}return}if(sharp){sharp=false;m.size(W,H,px()*res);fr=0}if(!drag){vel+=(want-vel)*(1-Math.exp(-dt*(hold?1.6:3)));m.trav+=vel*dt}m.blur=Math.min(.6,Math.max(0,Math.abs(vel)-2.2)*.03);m.draw();count();
 if(raw<1500&&++fr>8){slow=Math.max(0,slow+(raw>60?4:raw>21?1:-1));if(slow>12&&res>floor()){res=Math.max(floor(),res*.8);slow=0;fit()}}}
(async()=>{try{const im=new Image();im.src='assets/balloons.webp';await Promise.all([im.decode(),...['800 50px BOD','400 20px PT','600 20px IS'].map(f=>document.fonts.load(f))]);pg=['left','right','front'].map(k=>draw(k,im,paper()));skin(['.front'],2);skin(['.back'],0);skin(['.inside'],1);const L=pg.map(p=>separate(p));front=L[2];const{press}=await import('./press.js');m=press(cv,L);window.__m=m}catch(e){console.warn(e)}
 if(!m){hint.textContent='';$('#run').hidden=true;$('.ink').style.flex='1';return}
 m.trav=m.L*4+.55;W=stage.clientWidth;H=stage.clientHeight;if(m.lite)res=floor();new ResizeObserver(fit).observe(stage);fit();stage.classList.add('on');requestAnimationFrame(tick);new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(stage);if(calm.matches)hint.textContent='Press to move the paper along.';
 let y=0,tt=0;cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);drag=true;y=e.clientY;tt=performance.now();vel=0;cv.classList.add('pull')});
 cv.addEventListener('pointermove',e=>{if(!drag)return;const d=(e.clientY-y)*2.1/H,n=performance.now(),v=d/Math.max(.008,(n-tt)/1000);y=e.clientY;tt=n;m.trav=Math.max(3,m.trav+d);vel+=(Math.max(-6,Math.min(6,v))-vel)*.4;if(calm.matches){m.draw();count()}});
 for(const k of['pointerup','pointercancel'])cv.addEventListener(k,()=>{drag=null;cv.classList.remove('pull')});cv.addEventListener('webglcontextlost',()=>{stage.classList.remove('on');m=null})})();
window.__s=()=>({res,trav:m?.trav,vel,copies,top,jobs:m&&[...m.jobs]});
