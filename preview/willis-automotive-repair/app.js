(()=>{
const $=s=>document.querySelector(s),hero=$('.hero'),scene=$('#scene'),go=$('#go'),cue=$('#cue'),run=$('#run'),end=$('#end'),board=$('#board'),num=$('#num');
const mob=matchMedia('(max-width:760px)'),calm=matchMedia('(prefers-reduced-motion:reduce)');
/* where the dark screen sits in the last frame: top left, top right, bottom right, bottom left */
const QUAD={d:[[.52039,.25781],[.93744,.30252],[.97079,.68591],[.52212,.68029]],m:[[.19287,.31347],[.80713,.31347],[.82369,.52114],[.17631,.52114]]},KEYS=['p','s','a1','a2','a3','g','r'],L={};
let sfx='',st='idle',T=[],green=0,down=false;
function media(){const s=mob.matches?'-m':'';if(L.p&&s===sfx)return;sfx=s;$('#bulbs').replaceChildren(...KEYS.map(k=>{const i=new Image;i.alt='';i.src=`assets/${k}${s}.webp`;i.className=L[k]?.className||'';return L[k]=i}));end.src=`assets/end${s}.webp`;run.src=`assets/run${s}.mp4`;run.preload='auto';run.load();place()}
const on=(...k)=>KEYS.forEach(x=>L[x]?.classList.toggle('on',k.includes(x)));
const say=t=>{if(cue.textContent!==t)cue.textContent=t};
const later=(f,ms)=>T.push(setTimeout(f,ms)),stop=()=>{T.forEach(clearTimeout);T=[]};
function reset(){stop();hero.classList.remove('ran','done');board.classList.remove('foul');run.pause();try{run.currentTime=0}catch{}}
function press(){
  if(down||st==='run')return;down=true;go.classList.add('on');reset();st='stage';on('p');say('Rolling up to the line...');go.textContent='Keep holding';
  later(()=>on('p','s'),420);
  later(()=>{st='set';say('Staged. Let go on green.')},800);
  const w=1500+Math.random()*900;
  later(()=>on('p','s','a1'),w);later(()=>on('p','s','a2'),w+500);later(()=>on('p','s','a3'),w+1000);
  later(()=>{on('p','s','g');requestAnimationFrame(()=>{green=performance.now()});st='green';say('Go!');go.textContent='Let go!'},w+1500)}
function release(cancel){
  if(!down)return;down=false;go.classList.remove('on');
  if(cancel){idle();say('Hold the button. Let go when the light turns green.');return}
  if(st==='green'&&green){const t=Math.max(0,(performance.now()-green)/1000);green=0;stop();num.textContent=t.toFixed(3);$('#srt').textContent=t.toFixed(3)+' sec';launch()}
  else if(st==='set'||st==='green'){stop();on('p','s','r');st='foul';say('Red light! You left too soon. Hold to try again.');go.textContent='Hold to stage';later(()=>{if(st==='foul')on('p','s')},2600)}
  else{idle();say('Keep holding until the light turns green.')}}
function idle(){stop();st='idle';on('p','s');go.textContent='Hold to stage'}
function launch(){
  st='run';say('');go.textContent='Hang on';const fin=()=>{if(st!=='run')return;st='end';run.pause();hero.classList.add('done');place();on();go.textContent='Run it again';say('Your reaction: '+num.textContent+' seconds.')};
  if(calm.matches||run.readyState<3){fin();return}
  run.currentTime=0;run.onended=fin;const p=run.play();hero.classList.add('ran');p?.catch(fin);later(fin,4600)}
go.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();try{go.setPointerCapture(e.pointerId)}catch{}press()});
go.addEventListener('pointerup',()=>release());go.addEventListener('pointercancel',()=>release(true));go.addEventListener('contextmenu',e=>e.preventDefault());
go.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)press()}});go.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();release()}});
go.addEventListener('blur',()=>release(true));addEventListener('blur',()=>release(true));document.addEventListener('visibilitychange',()=>{if(document.hidden)release(true)});

/* lay the numbers on the scoreboard */
function place(){
  const W=scene.clientWidth,H=scene.clientHeight,q=QUAD[mob.matches?'m':'d'].map(([x,y])=>[x*W,y*H]),w=board.offsetWidth,h=board.offsetHeight;
  const [a,b,c,d]=q,dx1=b[0]-c[0],dx2=d[0]-c[0],dx3=a[0]-b[0]+c[0]-d[0],dy1=b[1]-c[1],dy2=d[1]-c[1],dy3=a[1]-b[1]+c[1]-d[1],D=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/D,k=(dx1*dy3-dx3*dy1)/D;
  const A=b[0]-a[0]+g*b[0],B=d[0]-a[0]+k*d[0],E=b[1]-a[1]+g*b[1],F=d[1]-a[1]+k*d[1];
  board.style.transform=`matrix3d(${[A/w,E/w,0,g/w,B/h,F/h,0,k/h,0,0,1,0,a[0],a[1],0,1].join()})`}
new ResizeObserver(place).observe(scene);mob.addEventListener('change',()=>{media();if(st!=='end')idle()});
media();place();
/* one pass of the lights on arrival, then staged and waiting */
if(calm.matches)on('p','s');else{const s=['p','s','a1','a2','a3','g'];s.forEach((k,i)=>later(()=>{if(st==='idle')i<2?on(...s.slice(0,i+1)):on('p','s',k)},700+i*330));later(()=>{if(st==='idle')on('p','s')},700+6*330+500)}
window.__s=()=>({st,ready:run.readyState,t:run.currentTime});

/* time slip */
const N=['Oil change','Tune-up','Brake work','Tire rotation','AC repair','Transmission rebuild','Engine work','Body repair','Paint','Restoration','Performance work'],box=$('#needs'),msg=$('#m'),F=$('#form'),so=$('#st');let mine='';
N.forEach(n=>{const l=document.createElement('label'),i=document.createElement('input');i.type='checkbox';i.value=n;l.append(i,n);box.append(l)});
box.addEventListener('change',()=>{const p=[...box.querySelectorAll(':checked')].map(i=>i.value==='AC repair'?i.value:i.value.toLowerCase()),t=p.length?'I’d like to make an appointment for: '+p.join(', ')+'.':'';if(!msg.value||msg.value===mine){msg.value=t;mine=t}});
F.addEventListener('submit',e=>{e.preventDefault();let bad=null;for(const i of F.querySelectorAll('[required]')){const ok=i.value.trim()&&i.checkValidity();i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=i}
  if(bad){so.textContent=bad.id==='e'&&bad.value?'Please check the email address.':'Please fill in your name, email, and message.';bad.focus()}else so.textContent='Looks good. This is a preview, so nothing was sent.'});
F.addEventListener('input',e=>e.target.removeAttribute('aria-invalid'));
})();
