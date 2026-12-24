const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,B=document.body,wait=ms=>new Promise(r=>setTimeout(r,RM?0:ms));
// the lock: one button walks through it, and the key can be dragged
let L=null,step=0,busy=false;const go=$('go'),cap=$('cap');
const T=[['Push the key in','You can drag it, too.'],['Turn it','All five pins line up.'],['Rekey the lock','The bolt slides back. Now say that key gets stolen.'],['Try the old key','New pins, same lock.'],['Use the new key','The pins do not line up. The old key will not turn.'],['Start again','Only the new key opens it.']];
function show(n){step=n;go.textContent=T[n][0];cap.textContent=T[n][1]}
async function next(){if(busy||!L)return;busy=true;const s=step;
 if(s===0){L.insert(1);await wait(900);show(1)}
 else if(s===1){L.turn(1);await wait(900);show(2)}
 else if(s===2){cap.textContent='The key comes out and the pins get changed.';L.turn(0);await wait(650);L.insert(0);await wait(900);L.swap();await wait(2100);show(3)}
 else if(s===3){L.insert(1);await wait(1100);L.jam();await wait(500);show(4)}
 else if(s===4){L.insert(0);await wait(900);L.use('new');L.insert(1);await wait(1200);L.turn(1);await wait(700);show(5)}
 else{L.turn(0);await wait(500);L.insert(0);await wait(900);L.reset();L.insert(.1);show(0)}
 busy=false}
go.onclick=next;show(0);
const gl=$('gl');let d=null;
gl.addEventListener('pointerdown',e=>{if(!L||busy)return;d={x:e.clientX,v:L.st.tx};gl.setPointerCapture(e.pointerId)});
gl.addEventListener('pointermove',e=>{if(!d||busy)return;const dx=(e.clientX-d.x)/L.px()/7.6;if(step===0||step===3){const v=Math.max(0,Math.min(1,d.v+dx));L.insert(v);if(v>.93){d=null;next()}}});
gl.addEventListener('pointerup',e=>{if(d&&Math.abs(e.clientX-d.x)<5&&(step===1||step===4))next();d=null});gl.addEventListener('pointercancel',()=>d=null);
try{L=makeLock(gl,{reduced:RM});L.insert(.1)}catch(e){B.classList.add('nogl');document.querySelector('.ctl').hidden=true}
// step closer: both photos show the same lock, so they share one zoom
const far=$('far'),cl=$('close'),view=$('view'),stepB=$('step');let z=0,zt=0,zr=0;
const F=[.637,.449],C=[.475,.352],K=4.86;
function zoom(){const w=view.clientWidth,h=view.clientHeight,k=Math.pow(K,z),px=F[0]+(C[0]-F[0])*(k-1)/(K-1),py=F[1]+(C[1]-F[1])*(k-1)/(K-1),k2=k/K;
 far.style.transform=`translate(${(px-F[0]*k)*w}px,${(py-F[1]*k)*h}px) scale(${k})`;cl.style.transform=`translate(${(px-C[0]*k2)*w}px,${(py-C[1]*k2)*h}px) scale(${k2})`;cl.style.opacity=Math.max(0,Math.min(1,(z-.62)/.24));cl.style.setProperty('--f',Math.min(48,(1-z)*150)+'%')}
function zt_(){const g=zt-z;z+=RM?g:g*.075;if(Math.abs(g)<.002)z=zt;zoom();zr=z===zt?0:requestAnimationFrame(zt_)}
function near(){zt=zt?0:1;view.classList.toggle('in',!!zt);view.setAttribute('aria-pressed',!!zt);const t=zt?'Step back':'Step closer';stepB.textContent=t;view.setAttribute('aria-label',t+(zt?' from':' to')+' the keypad lock');if(!zr)zr=requestAnimationFrame(zt_)}
view.onclick=stepB.onclick=near;zoom();addEventListener('resize',zoom);
// what happened
const A=[['My keys were lost or stolen','Rekey it','The pins inside get changed, so the old key no longer opens the door.','My keys were lost or stolen and I need my locks rekeyed.'],['I am locked out','We come to you','House, business or car, 24/7. The goal is to get you in without damaging the lock.','I am locked out of my: '],['My safe will not open','Open the safe','The priority is to preserve the lock. If it has to be drilled, it is done with a special drill bit.','I have a safe that will not open. The make is: '],['The door or lock is worn out','Repair or replace','Deadbolts, knobs, hinges, three point locks and hurricane locks, installed or repaired.','I have a door or lock that needs repair: '],['Too many people have keys','Control who gets in','Keypad, keycard and scanner locks for a business. A lost keycard or code can be replaced without changing the lock.','I would like to control who can get into my building.']];
let cur=0;const ob=A.map(([t],i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.textContent=t;b.onclick=()=>pick(i);$('opts').append(b);return b});
function pick(i){cur=i;ob.forEach((b,k)=>{b.setAttribute('aria-checked',k===i);b.tabIndex=k===i?0:-1});$('at').textContent=A[i][1];$('ad').textContent=A[i][2];if(!RM)$('at').animate([{transform:'translateY(18%)',opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.23,1,.32,1)'})}
$('opts').addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();pick((cur+k+A.length)%A.length);ob[cur].focus()}});pick(0);
$('aw').onclick=()=>{$('ta').value=A[cur][3];$('contact').scrollIntoView({behavior:RM?'auto':'smooth'});setTimeout(()=>$('ta').focus({preventScroll:true}),RM?0:700)};
$('f').addEventListener('submit',e=>{e.preventDefault();$('f').classList.add('sent');$('msg').hidden=false});
