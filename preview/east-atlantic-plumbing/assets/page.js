const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,TOUCH=matchMedia('(pointer:coarse)').matches,hero=$('hero'),go=$('go'),cap=$('cap'),tt=$('tt'),h1=$('h1'),START=cap.textContent;
// the ride: one button walks through it, the pointer looks around
let L=null,step=0,busy=false,run=0;
const until=f=>new Promise(r=>{const id=run,k=()=>id!==run?0:f()?r():setTimeout(k,60);k()});
function title(t){const on=!!t;h1.classList.toggle('off',on);tt.classList.toggle('off',!on);tt.setAttribute('aria-hidden',!on);if(on)tt.textContent=t}
function hold(t){busy=true;go.setAttribute('aria-disabled','true');go.textContent=t}
function ready(t,s){busy=false;step=s;go.removeAttribute('aria-disabled');go.textContent=t}
async function next(){if(busy||!L)return;const s=step;
 if(s===0){hold('Going in');L.reset();L.go(L.STOP);setTimeout(()=>{hero.classList.add('in');title('Looking')},RM?0:900);cap.textContent=TOUCH?'Drag sideways to look around.':'Move your mouse to look around.';
  await until(()=>L.st.d>L.STOP-.6);title('Tree roots.');cap.textContent='They came in through a joint, and now nothing gets past.';ready('Jet it out',1)}
 else if(s===1){hold('Jetting');title('Stand back.');cap.textContent='High-pressure water cuts them loose and washes them down the line.';L.jet();await until(()=>L.st.clear>.98);title('Running clear.');cap.textContent='Camera, jetter and locater all ride on our truck.';L.go(L.STOP+6);ready('Back out',2)}
 else{hold('Backing out');L.look(0,0);L.go(-1);cap.textContent=START;await until(()=>L.st.d<1);hero.classList.remove('in');title('');await until(()=>L.st.d<-.97);ready('Send the camera in',0)}}
go.onclick=next;
let dg=null;hero.addEventListener('pointermove',e=>{if(!L||step===0&&!busy)return;const b=hero.getBoundingClientRect();if(e.pointerType==='mouse')L.look((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);else if(dg)L.look(Math.max(-1,Math.min(1,dg.l-(e.clientX-dg.x)/110)),0)});
hero.addEventListener('pointerdown',e=>{if(L&&e.pointerType!=='mouse')dg={x:e.clientX,l:L.st.tx}});for(const t of['pointerup','pointercancel'])addEventListener(t,()=>{if(dg){dg=null;L&&L.look(0,0)}});
try{L=makePipe($('gl'),{reduced:RM})}catch(e){document.body.classList.add('nogl');go.hidden=true}
// small job to big job
const J=['A faucet','A new toilet','A water heater','Drain and water lines in a wall','Commercial valves','New lines in the ground','The kind that takes an excavator'],A=['Brass waterfall faucet running into a white sink','New toilet','Water heater in a closet','White and copper pipes inside an open wall','Red commercial valves on a yellow wall','Trench with green and white pipe','Small excavator working at the edge of the woods'],fr=$('fr'),sz=$('sz');
const im=J.map((t,i)=>{const m=new Image;m.src=`assets/j${i}.webp`;m.alt=A[i];fr.append(m);return m});let cj=-1,sv=0,sr=0;
function pickJ(){const n=Math.round(sz.value/100*(J.length-1));if(n!==cj){cj=n;im.forEach((m,i)=>{m.classList.toggle('on',i===n);m.setAttribute('aria-hidden',i!==n)});$('job').textContent=J[n];sz.setAttribute('aria-valuetext',J[n])}if(!sr)sr=requestAnimationFrame(grow)}
function grow(){const t=sz.value/100,g=t-sv;sv=RM||Math.abs(g)<.002?t:sv+g*.16;fr.style.transform=`scale(${.48+.52*sv})`;sr=sv===t?0:requestAnimationFrame(grow)}
sz.oninput=pickJ;sz.onchange=()=>{};pickJ();
sz.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();sz.value=Math.round((cj+k)/(J.length-1)*100);pickJ()}});
// open floor, closed floor
const cmp=$('cmp'),ci=cmp.querySelector('input');const setX=()=>cmp.style.setProperty('--x',ci.value+'%');ci.oninput=setX;let cd=false;
const mv=e=>{const b=cmp.getBoundingClientRect();ci.value=(e.clientX-b.left)/b.width*100;setX()};cmp.addEventListener('pointerdown',e=>{cd=true;cmp.setPointerCapture(e.pointerId);mv(e)});cmp.addEventListener('pointermove',e=>cd&&mv(e));for(const t of['pointerup','pointercancel'])cmp.addEventListener(t,()=>cd=false);
$('f').addEventListener('submit',e=>{e.preventDefault();$('f').classList.add('sent');$('msg').hidden=false});
