(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const top=$('.top'),bur=$('.burger'),nav=o=>{top.classList.toggle('open',o);bur.setAttribute('aria-expanded',o);bur.textContent=o?'Close':'Menu'};
bur.addEventListener('click',()=>nav(!top.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&top.classList.contains('open')){nav(false);bur.focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hasAttribute('data-stay'))e.preventDefault();if(top.classList.contains('open')&&(a||!e.target.closest('.top')))nav(false)});
// ---- the pallet: film unwinds as it turns (frames 0..u-1), then the blanket is pulled away (u..n-1)
const hero=$('.hero'),cv=$('.stage'),cx=cv.getContext('2d'),turn=$('.turn'),grip=$('.grip'),cue=$('.cue');
let set,D,bg,fr=[],pos=0,drawn=-1,raf=0,vel=0,d=null,open=false;
const load=src=>new Promise(r=>{const i=new Image;i.decoding='async';i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>r(i));i.onerror=()=>r(null);i.src=src});
function near(f){for(let k=0;k<D.n;k++){if(fr[f-k])return f-k;if(fr[f+k])return f+k}return -1}
function paint(){if(!bg)return;const f=near(Math.round(pos));if(f<0||f===drawn)return;drawn=f;cx.drawImage(bg,0,0);cx.drawImage(fr[f],D.f[f][0],D.f[f][1]);cv.classList.add('on')}
function go(v){pos=Math.max(0,Math.min(D.n-1,v));const q=Math.min(1,pos/(D.u-1)),pc=Math.round(q*100);open=pos>=D.n-1.01;
  grip.style.setProperty('--r',Math.round(q*720));grip.setAttribute('aria-valuenow',pc);grip.setAttribute('aria-valuetext',open?'Unwrapped: a leg press on its pallet':pc<2?'Wrapped':pc+' percent of the plastic is off');
  const t=open?'Wrap it up again':'Turn it to unwrap';if(cue.textContent!==t)cue.textContent=t;paint()}
function run(to,ms,then){cancelAnimationFrame(raf);if(calm){go(to);then&&then();return}const a=pos,t0=performance.now();(function k(t){const q=Math.min(1,Math.max(0,(t-t0)/ms)),e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;go(a+(to-a)*e);if(q<1)raf=requestAnimationFrame(k);else then&&then()})(t0)}
// the pull: the blanket gathers, then whips away; dust, then light runs along the red seat
const fx=$('.fx'),fc=fx.getContext('2d');let seat=null,fr2=0;
const clearFx=()=>{cancelAnimationFrame(fr2);fc.clearRect(0,0,fx.width,fx.height)};
const puff=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,232,205,1)');g.addColorStop(.35,'rgba(255,226,196,.45)');g.addColorStop(1,'rgba(255,222,190,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return c})();
function findSeat(){const i=fr[D.n-1];if(!i||seat)return;const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);const m=x.getImageData(0,0,c.width,c.height),a=m.data;let l=1e9,r=0;
  for(let k=0;k<a.length;k+=4){const R=a[k],G=a[k+1],B=a[k+2],o=Math.max(0,Math.min(1,(R-2.6*Math.max(G,B)-20)/40))*(R>95?1:0);a[k]=255;a[k+1]=a[k+1]=214;a[k+2]=190;a[k+3]=255*o;if(o>.6){const X=k/4%c.width;if(X<l)l=X;if(X>r)r=X}}
  x.putImageData(m,0,0);seat={c,l,r,x:D.f[D.n-1][0],y:D.f[D.n-1][1],t:document.createElement('canvas')};seat.t.width=c.width;seat.t.height=c.height}
function dust(){const L=D.f[D.n-1],i=fr[D.n-1];if(!i||calm)return;findSeat();cancelAnimationFrame(fr2);const X=L[0],Y=L[1],W=i.width,H=i.height,u=W/700,P=[],R=Math.random;
  for(let k=0;k<26;k++)P.push({x:X+W*(.02+.96*R()),y:Y+H*(.72+.2*R()),vx:(R()-.5)*70*u,vy:-(14+30*R())*u,s:(70+110*R())*u,a:.10+.10*R(),d:R()*.25,l:1.5+R()});
  for(let k=0;k<110;k++)P.push({x:X+W*(.05+.9*R()),y:Y+H*(.05+.8*R()),vx:(R()-.5)*60*u,vy:(-50+70*R())*u,s:(3+5*R())*u,a:.5+.5*R(),d:R()*.3,l:1.4+1.5*R()});
  const t0=performance.now();(function f(t){const s=Math.max(0,(t-t0)/1000);fc.clearRect(0,0,fx.width,fx.height);fc.globalCompositeOperation='lighter';
    for(const p of P){const q=(s-p.d)/p.l;if(q<=0||q>=1)continue;const e=1-Math.exp(-2.2*(s-p.d)),z=p.s*(p.s>20*u?1+1.1*e:1);fc.globalAlpha=p.a*Math.min(1,q*7)*(1-q)*(1-q)*(p.s>20*u?1:1.3);fc.drawImage(puff,p.x+p.vx*e-z/2,p.y+p.vy*e-z/2,z,z)}
    const g=(s-.35)/1.15;if(g>0&&g<1&&seat.r>seat.l){const c=seat.t.getContext('2d'),w=(seat.r-seat.l)*.34,m=seat.l-w+(seat.r-seat.l+2*w)*(g*g*(3-2*g)),b=c.createLinearGradient(m-w,0,m+w,w*.7);b.addColorStop(0,'rgba(0,0,0,0)');b.addColorStop(.5,'rgba(0,0,0,.72)');b.addColorStop(1,'rgba(0,0,0,0)');
      c.globalCompositeOperation='copy';c.drawImage(seat.c,0,0);c.globalCompositeOperation='destination-in';c.fillStyle=b;c.fillRect(0,0,seat.t.width,seat.t.height);fc.globalAlpha=1;fc.drawImage(seat.t,seat.x,seat.y)}
    fc.globalAlpha=1;if(s<3.2)fr2=requestAnimationFrame(f);else fc.clearRect(0,0,fx.width,fx.height)})(t0)}
function reveal(){if(calm){go(D.n-1);return}cancelAnimationFrame(raf);const a=D.u-1,N=D.n-1-a,t0=performance.now();let off=false; // gather .62 s, whip .42 s
  (function k(t){const s=Math.max(0,(t-t0)/1000),q=s<.62?.44*Math.pow(s/.62,1.5):Math.min(1,.44+.56*Math.pow((s-.62)/.42,.9));go(a+N*q);if(!off&&s>.66){off=true;dust()}if(q<1)raf=requestAnimationFrame(k)})(t0)}
const unwrap=()=>run(D.u-1,Math.max(300,2600*(1-pos/(D.u-1))),reveal),wrap=()=>{clearFx();run(0,2200)};
const toggle=()=>{if(!D)return;hero.classList.add('seen');pos>=D.u-1?wrap():unwrap()};
function spin(){cancelAnimationFrame(raf);let l=performance.now();(function k(t){const dt=Math.max(0,Math.min(40,t-l));l=t;vel*=Math.pow(.94,dt/16);go(Math.max(0,Math.min(D.u-1,pos+vel*dt)));if(pos>=D.u-1){reveal();return}if(Math.abs(vel)>.002&&pos>0)raf=requestAnimationFrame(k)})(l)}
const per=()=>(D.u-1)/(Math.min(innerWidth,1100)*(innerWidth<901?1.5:.95)); // frames per pixel
for(const el of[turn,grip]){
  el.addEventListener('pointerdown',e=>{if(e.button||!D)return;cancelAnimationFrame(raf);el.setPointerCapture(e.pointerId);d={x:e.clientX,p:Math.min(pos,D.u-1),open,m:0,lx:e.clientX,lt:e.timeStamp};vel=0});
  el.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;d.m=Math.max(d.m,Math.abs(dx));if(d.m<5)return;hero.classList.add('seen');if(d.open){if(dx<-40){d=null;wrap()}return}
    const dt=e.timeStamp-d.lt;if(dt>0){vel=.6*vel+.4*(e.clientX-d.lx)*per()/dt;d.lx=e.clientX;d.lt=e.timeStamp}go(Math.min(D.u-1,d.p+dx*per()));if(pos>=D.u-1){d=null;reveal()}});
  const up=e=>{if(!d)return;const s=d;d=null;if(s.m<5){if(e.type==='pointerup'&&el===grip)toggle();else if(pos>=D.u-1&&!open)reveal()}else if(!s.open&&!calm&&Math.abs(vel)>.004)spin()};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
grip.addEventListener('click',e=>{if(e.detail===0)toggle()});
grip.addEventListener('keydown',e=>{if(!D)return;const s={ArrowRight:3,ArrowUp:3,ArrowLeft:-3,ArrowDown:-3,PageUp:10,PageDown:-10}[e.key];if(!s&&e.key!=='Home'&&e.key!=='End')return;e.preventDefault();hero.classList.add('seen');
  if(e.key==='Home'){wrap();return}if(e.key==='End'){unwrap();return}cancelAnimationFrame(raf);if(pos>=D.u-1){s<0?go(D.u-1+s):reveal();return}const v=pos+s;if(v>=D.u-1){go(D.u-1);reveal()}else go(v)});
async function init(){const k=matchMedia('(max-width:900px)').matches?'m':'d';if(k===set)return;cancelAnimationFrame(raf);d=null;set=k;D=WRAP[k];bg=null;fr=[];drawn=-1;cv.classList.remove('on');cv.width=fx.width=D.w;cv.height=fx.height=D.h;clearFx();seat=null;go(0);
  const base='assets/'+k+'/',N=D.n,order=[0,N-1];for(const st of[8,4,2,1])for(let i=0;i<N;i+=st)if(!order.includes(i))order.push(i);
  const B=await load(base+'bg.webp');if(set!==k||!B)return;bg=B;let i=0;
  const work=async()=>{while(i<order.length&&set===k){const f=order[i++],m=await load(base+String(f).padStart(2,'0')+'.webp');if(set===k&&m){fr[f]=m;if(fr[0])paint()}}};
  await Promise.all([work(),work(),work(),work()])}
addEventListener('resize',init);init();
// ---- aisle
const A=$('.aisle');$$('[data-go]').forEach(b=>b.addEventListener('click',()=>A.scrollBy({left:b.dataset.go*A.clientWidth*.7,behavior:calm?'auto':'smooth'})));
let moved=0,g=null;
$$('.pic button').forEach(b=>b.addEventListener('click',e=>{if(moved>6&&e.detail)return;const it=b.closest('.item'),i=$('[data-src]',it);if(i){i.src=i.dataset.src;i.removeAttribute('data-src')}const o=it.classList.toggle('flip');b.setAttribute('aria-pressed',o);$('span',b).textContent=o?'2/2':'1/2'}));
A.addEventListener('pointerdown',e=>{moved=0;if(e.pointerType==='mouse'&&!e.button)g={x:e.clientX,s:A.scrollLeft}});
addEventListener('pointermove',e=>{if(!g)return;const x=e.clientX-g.x;moved=Math.max(moved,Math.abs(x));if(moved>6){A.classList.add('drag');A.scrollLeft=g.s-x}});for(const t of['pointerup','pointercancel'])addEventListener(t,()=>{g=null;A.classList.remove('drag')});
// ---- muscle groups: the piece their own site lists under each one
const nb=$$('.names button'),sh=$$('.shots img'),cap=$('.cap');
const fetchShots=()=>sh.forEach(m=>{if(m.dataset.src){m.src=m.dataset.src;m.removeAttribute('data-src')}});for(const t of['pointerenter','focusin'])$('.names').addEventListener(t,fetchShots,{once:true});
let pick=0;nb.forEach((b,i)=>b.addEventListener('click',async()=>{if(pick===i)return;pick=i;fetchShots();nb.forEach(x=>x.setAttribute('aria-pressed',x===b));try{await sh[i].decode()}catch(e){}if(pick!==i)return;
  sh.forEach((m,k)=>{m.classList.toggle('was',m.classList.contains('on'));m.classList.toggle('on',k===i)});$('b',cap).textContent=b.dataset.n;$('span',cap).textContent=b.dataset.p}));
// ---- preview-only forms: nothing is sent
$('#cf').addEventListener('submit',e=>{e.preventDefault();const f=e.target,m=$('.msg',f),x=[...f.elements].find(i=>i.willValidate&&!i.checkValidity());if(x){m.textContent=x.type==='email'&&x.value?'Please check the email address.':'Please fill in your name, email, subject and message.';x.focus();return}m.textContent='This is a design preview, so nothing was sent. Please contact Used Gym Store at (828) 851-0607.'});
$('#ml').addEventListener('submit',e=>{e.preventDefault();$('.msg',e.target).textContent='This is a design preview, so nothing was sent.'});
})();
