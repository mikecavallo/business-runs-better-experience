(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// --- the glass -------------------------------------------------------------
const LO=-16,HI=26,ST=2,N=22,UP=8,scene=$('#scene'),cv=$('#glass'),g=cv.getContext('2d'),slider=$('#tr'),hero=$('#top');
const sets=[0,1,2].map(()=>({rest:null,f:[]}));let wine=2,tilt=0,goal=0,vel=0,run=0,last=0,shown='',held=false,intro=null,seen=true;
slider.min=LO;slider.max=HI;
const load=(src,alt)=>{const i=new Image;i.decoding='async';i.src=src;i.ok=false;const go=()=>i.decode().then(()=>{i.ok=true});i.done=go().catch(()=>{if(alt){i.src=alt;return go()}}).catch(()=>{});return i};
function rest(w){const s=sets[w];if(!s.rest){s.rest=load(`assets/rest-${w}.avif`,`assets/rest-${w}.webp`);s.rest.done.then(()=>{shown='';paint()})}return s.rest.done}
function frames(w){const s=sets[w];if(s.all)return s.all;const order=[...Array(N).keys()].sort((a,b)=>Math.abs(a-UP)-Math.abs(b-UP));let k=0;
 const next=()=>{if(k>=N)return;const i=order[k++];s.f[i]=load(`assets/${'wpr'[w]}${i}.avif`);return s.f[i].done.then(()=>{if(w===wine)paint();return next()})};return s.all=Promise.all([next(),next(),next(),next()])}
function size(){const w=cv.offsetWidth,h=cv.offsetHeight,d=Math.min(devicePixelRatio||1,2,1900/w);cv.width=Math.round(w*d);cv.height=Math.round(h*d);shown='';paint()}
function paint(){const s=sets[wine],k=Math.max(0,Math.min(N-1,Math.round((tilt-LO)/ST)));let im=null,id;
 if(k===UP&&s.rest&&s.rest.ok){im=s.rest;id=wine+'r'}else{for(let d=0;d<N&&!im;d++)for(const j of[k-d,k+d])if(s.f[j]&&s.f[j].ok){im=s.f[j];id=wine+'-'+j;break}if(!im&&s.rest&&s.rest.ok){im=s.rest;id=wine+'r'}}
 if(!im||id===shown)return;shown=id;g.clearRect(0,0,cv.width,cv.height);g.drawImage(im,0,0,cv.width,cv.height);cv.classList.add('ready')}
function say(){const v=Math.round(goal);slider.value=v;slider.setAttribute('aria-valuetext',v?`Leaning ${Math.abs(v)} degrees to the ${v<0?'left':'right'}`:'Standing upright')}
function tick(t){const dt=Math.min(.032,(t-last)/1000||.016);last=t;
 if(intro){const p=(t-intro)/3000;if(p>=1){intro=null;goal=0}else goal=p<.55?15*(1-Math.cos(Math.PI*p/.55))/2:15*(1+Math.cos(Math.PI*(p-.55)/.45))/2;say()}
 const K=held?320:70,C=held?34:13;vel+=((goal-tilt)*K-vel*C)*dt;tilt+=vel*dt;
 if(!held&&!intro&&Math.abs(goal-tilt)<.05&&Math.abs(vel)<.2){tilt=goal;vel=0;run=0;paint();return}paint();run=requestAnimationFrame(tick)}
function go(v){goal=Math.max(LO,Math.min(HI,v));say();if(still){tilt=goal;paint();return}if(!run){last=performance.now();run=requestAnimationFrame(tick)}}
const need=()=>{intro=null;frames(wine)};
let sx=0,s0=0;scene.addEventListener('pointerdown',e=>{if(e.button)return;need();held=true;sx=e.clientX;s0=goal=tilt;scene.setPointerCapture(e.pointerId);scene.classList.add('on')});
scene.addEventListener('pointermove',e=>{if(held)go(s0+(e.clientX-sx)*(innerWidth<861?.16:.1))});
const drop=()=>{if(!held)return;held=false;scene.classList.remove('on');go(0)};scene.addEventListener('pointerup',drop);scene.addEventListener('pointercancel',drop);
slider.addEventListener('input',()=>{need();const raw=+slider.value;go(Math.abs(raw)<2?0:raw);slider.value=raw});
slider.addEventListener('keydown',e=>{const d={ArrowRight:2,ArrowUp:2,ArrowLeft:-2,ArrowDown:-2}[e.key];if(d||e.key==='Escape'){e.preventDefault();need();go(d?Math.round(goal/2)*2+d:0)}});
$('#tl').onclick=()=>{need();go(goal-6)};$('#tt').onclick=()=>{need();go(goal+6)};
const pick=$$('.pick button');
function choose(w,f){wine=w;need();document.documentElement.dataset.wine=w;pick.forEach((b,i)=>{b.setAttribute('aria-checked',i===w);b.tabIndex=i===w?0:-1});if(f)pick[w].focus();rest(w);shown='';paint();rings()}
pick.forEach((b,i)=>{b.onclick=()=>choose(i);b.onpointerenter=()=>rest(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();choose((i+d+3)%3,true)}}});
// --- 100 rings on the cloth, 66 of them in wine --------------------------------
const rc=$('#rings');let rp=still?1:0,W=innerWidth;const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
function rings(){const b=rc.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=b.width,h=b.height,x=rc.getContext('2d');if(!w)return;if(rc.width!==Math.round(w*d)||rc.height!==Math.round(h*d)){rc.width=Math.round(w*d);rc.height=Math.round(h*d)}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
 const A=innerWidth<861?w:w*.47,cx=A/10,cy=h/10,R=Math.min(cx,cy)*.5,col=getComputedStyle(document.documentElement).getPropertyValue('--wine');x.lineCap='round';
 for(let i=0;i<100;i++){const p=i<66?Math.max(0,Math.min(1,rp*78-i)):1;if(!p)continue;const px=(i%10+.5)*cx+(rnd(i)-.5)*cx*.3,py=(Math.floor(i/10)+.5)*cy+(rnd(i+200)-.5)*cy*.3,q=R*(.86+rnd(i+300)*.16);
  if(i<66){x.strokeStyle=col;const a0=rnd(i+400)*6.28;x.globalAlpha=.5*p;x.lineWidth=1.1;x.beginPath();x.arc(px,py,q,0,6.284);x.stroke();for(let k=0;k<3;k++){x.globalAlpha=(.34+.3*rnd(i+k*31))*p;x.lineWidth=2.2+rnd(i+k*57)*R*.12;x.beginPath();x.arc(px+rnd(i+k)*.8,py,q-.8,a0+k*2.1,a0+k*2.1+.8+rnd(i+k*91)*1.5);x.stroke()}}
  else{x.strokeStyle='#1b1817';x.globalAlpha=.26;x.lineWidth=1;x.beginPath();x.arc(px,py,q,0,6.284);x.stroke()}}x.globalAlpha=1}
rings();new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(still)return;const t0=performance.now();(function f(t){rp=Math.min(1,Math.max(0,(t-t0)/2200));rings();if(rp<1)requestAnimationFrame(f)})(t0)},{threshold:.35}).observe(rc);
size();rest(2).then(()=>frames(2)).then(()=>{if(!still&&!held&&!goal&&wine===2&&seen&&scrollY<300){intro=performance.now();go(0)}});
new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(hero);
addEventListener('resize',()=>{if(innerWidth!==W){W=innerWidth;size();rings()}});
window.G={get tilt(){return tilt},get goal(){return goal},get wine(){return wine},get intro(){return !!intro},get run(){return run},get n(){return sets.map(s=>s.f.filter(x=>x&&x.ok).length+(s.rest&&s.rest.ok?100:0))},get shown(){return shown}};
// --- menu card ---------------------------------------------------------------
const cs=$$('.course');function open(i,flip){cs.forEach((c,j)=>{const o=i===j&&!(flip&&c.classList.contains('open'));c.classList.toggle('open',o);$('button',c).setAttribute('aria-expanded',o)})}
cs.forEach((c,i)=>$('button',c).onclick=()=>open(i,true));$$('[data-c]').forEach(a=>a.addEventListener('click',()=>open(+a.dataset.c)));
// --- menus, links and the preview form -------------------------------------------
const nav=$('#nav'),bg=$('.burger'),sub=$('.sub'),sb=$('.sub>button'),menu=o=>{nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)},subm=o=>{sub.classList.toggle('open',o);sb.setAttribute('aria-expanded',o)};
bg.onclick=()=>menu(!nav.classList.contains('open'));sb.onclick=e=>{if(e.detail&&matchMedia('(hover:hover)').matches)subm(true);else subm(!sub.classList.contains('open'))};
sub.onpointerenter=e=>{if(e.pointerType==='mouse')subm(true)};sub.onpointerleave=e=>{if(e.pointerType==='mouse')subm(false)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){subm(false);if(nav.classList.contains('open')){menu(false);bg.focus()}}});
document.addEventListener('click',e=>{if(!sub.contains(e.target)||e.target.closest('a'))subm(false);if(e.target.closest('nav a')||!e.target.closest('header'))menu(false)});
const toast=$('#toast');let timer;$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();toast.textContent='This is a design preview of the homepage, so that page isn’t part of it.';toast.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('on'),3200)}));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#note').textContent='This is a design preview, so nothing was sent. Please contact Taste Squared at (919) 386-9153.'});
})();
