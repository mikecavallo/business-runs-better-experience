(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- menus
const has=$$('.has'),shut=x=>has.forEach(h=>{if(h!==x){h.classList.remove('open');$('button',h).setAttribute('aria-expanded','false')}}),wide=()=>innerWidth>1120;
has.forEach(h=>{const b=$('button',h);let t,at=0;const set=o=>{if(o)shut(h);h.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
  b.addEventListener('click',()=>{if(performance.now()-at<350)return;set(!h.classList.contains('open'))});
  h.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&wide()){clearTimeout(t);if(!h.classList.contains('open')){at=performance.now();set(true)}}});
  h.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&wide())t=setTimeout(()=>set(false),180)})});
const top=$('.top'),bur=$('.burger'),nav=o=>{top.classList.toggle('navopen',o);bur.setAttribute('aria-expanded',o);$('span',bur).textContent=o?'Close':'Menu';if(!o)shut()};
bur.addEventListener('click',()=>nav(!top.classList.contains('navopen')));
addEventListener('keydown',e=>{if(e.key==='Escape'){const o=$('.has.open button');shut();if(top.classList.contains('navopen')&&!o){nav(false);bur.focus()}else if(o)o.focus()}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.top')){shut();nav(false)}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.hasAttribute('data-stay'))e.preventDefault();else if(a.closest('.top')&&a.hash){shut();nav(false)}});
// ---- the ramp: pre-rendered frames, drawn over one plate
const hero=$('.hero'),cv=$('.stage'),cx=cv.getContext('2d'),grip=$('.grip'),img=$('.plate img');
let set,D,bg,fr=[],wi={},pos=0,drawn=-1,anim=0,width='30',mix=null,box={};
const load=src=>new Promise(r=>{const i=new Image;i.decoding='async';i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>r(i));i.onerror=()=>setTimeout(()=>r(null),0);i.src=src});
function layout(){ // same crop as object-fit: cover
  const W=hero.clientWidth,H=hero.clientHeight,s=Math.max(W/D.w,H/D.h),p=getComputedStyle(cv).objectPosition.split(' ').map(parseFloat);
  box={s,x:(W-D.w*s)*p[0]/100,y:(H-D.h*s)*p[1]/100};place()}
function near(f){for(let d=0;d<D.n;d++){if(fr[f-d])return f-d;if(fr[f+d])return f+d}return -1}
function paint(force){if(!bg)return;const f=near(Math.round(pos*(D.n-1)));if(f<0)return;
  const key=f+width+(mix?mix.a:'');if(key===drawn&&!force)return;drawn=key;
  cx.globalAlpha=1;cx.drawImage(bg,0,0);
  const put=(w)=>{const last=f===D.n-1&&w!=='30'&&wi[w],r=last?D.w_[w]:D.f[f],i=last||fr[f];cx.drawImage(i,r[0],r[1])};
  if(mix&&mix.a<1){put(mix.from);const o=cx.globalAlpha;cx.save();cx.globalAlpha=mix.a;cx.drawImage(bg,0,0);cx.restore();cx.globalAlpha=mix.a;put(width);cx.globalAlpha=o}else put(width);
  cv.classList.add('on')}
function place(){const g=pos*(D.n-1),a=Math.floor(g),b=Math.min(D.n-1,a+1),t=g-a,P=D.p,x=P[a][0]+(P[b][0]-P[a][0])*t,y=P[a][1]+(P[b][1]-P[a][1])*t;
  grip.style.transform=`translate(${(box.x+x*D.w*box.s).toFixed(1)}px,${(box.y+y*D.h*box.s).toFixed(1)}px)`}
function go(v){pos=Math.max(0,Math.min(1,v));const pc=Math.round(pos*100);grip.setAttribute('aria-valuenow',pc);grip.setAttribute('aria-valuetext',pc<3?'Rolled up':pc>97?'Unrolled to the ground':pc+' percent unrolled');
  const end=pos>.985;hero.classList.toggle('out',end);grip.classList.toggle('end',end);if(pos<.97&&width!=='30'){setW('30',true)}paint();place()}
function run(to,ms){cancelAnimationFrame(anim);if(calm){go(to);return}const a=pos,t0=performance.now();(function k(t){const q=Math.min(1,Math.max(0,(t-t0)/ms)),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;go(a+(to-a)*e);if(q<1)anim=requestAnimationFrame(k)})(t0)}
function setW(w,quiet){if(w===width)return;const from=width;width=w;$$('[data-w]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===w));
  if(quiet||calm){mix=null;paint(true);return}const t0=performance.now();mix={from,a:0};(function k(t){if(!mix)return;mix.a=Math.min(1,Math.max(0,(t-t0)/320));paint(true);if(mix.a<1)requestAnimationFrame(k);else mix=null})(t0)}
function path(x,y){ // closest point on the ramp's path to the pointer
  const r=hero.getBoundingClientRect(),u=(x-r.left-box.x)/box.s/D.w,v=(y-r.top-box.y)/box.s/D.h,P=D.p,A=P[0],B=P[D.n-1],k=D.h/D.w,dx=B[0]-A[0],dy=(B[1]-A[1])*k;return((u-A[0])*dx+(v-A[1])*k*dy)/(dx*dx+dy*dy)}
let d=null;
grip.addEventListener('pointerdown',e=>{cancelAnimationFrame(anim);grip.setPointerCapture(e.pointerId);d={o:path(e.clientX,e.clientY)-pos,x:e.clientX,y:e.clientY,m:0}});
grip.addEventListener('pointermove',e=>{if(!d)return;d.m=Math.max(d.m,Math.hypot(e.clientX-d.x,e.clientY-d.y));if(d.m>4){grip.classList.add('used');go(path(e.clientX,e.clientY)-d.o)}});
const up=e=>{if(!d)return;const m=d.m;d=null;grip.classList.add('used');if(m<=4){if(e.type==='pointerup'){const o=pos<=.5,b=hero.getBoundingClientRect().bottom-innerHeight;run(o?1:0,1900);if(o&&b>8&&b<innerHeight*.5)scrollBy({top:b,behavior:calm?'auto':'smooth'})}}else if(pos>.9)run(1,260);else if(pos<.05)run(0,200)};
grip.addEventListener('pointerup',up);grip.addEventListener('pointercancel',up);
grip.addEventListener('click',e=>{if(e.detail===0){grip.classList.add('used');run(pos>.5?0:1,1900)}});
grip.addEventListener('keydown',e=>{const s={ArrowRight:.05,ArrowDown:.05,ArrowLeft:-.05,ArrowUp:-.05,PageDown:.2,PageUp:-.2}[e.key],t=e.key==='Home'?0:e.key==='End'?1:s!=null?pos+s:null;if(t===null)return;e.preventDefault();cancelAnimationFrame(anim);grip.classList.add('used');go(t)});
$$('[data-w]').forEach(b=>b.addEventListener('click',()=>setW(b.dataset.w)));
async function init(){const k=matchMedia('(max-width:760px)').matches?'m':'d';if(k===set)return;set=k;D=RAMP[k];bg=null;fr=[];wi={};drawn=-1;cv.width=D.w;cv.height=D.h;layout();
  const base='assets/'+k+'/',N=D.n,order=[0,N-1];for(const st of[8,4,2,1])for(let i=0;i<N;i+=st)if(!order.includes(i))order.push(i);
  const B=await load(base+'bg.webp');if(set!==k||!B)return;let i=0;bg=B;
  const work=async()=>{while(i<order.length&&set===k){const f=order[i++],m=await load(base+String(f).padStart(2,'0')+'.webp');if(set===k&&m){fr[f]=m;if(f===0||!d)paint()}}};
  await Promise.all([work(),work(),work(),work()]);for(const w of['12','26','36']){const m=await load(base+'w'+w+'.webp');if(set===k&&m)wi[w]=m}}
addEventListener('resize',()=>{init();layout()});init();
// ---- equipment finder
const L=$$('.list li'),cap=$('.cap'),cnt=$('.count'),show=k=>{if(!k)return;$$('.frame img').forEach(m=>m.classList.toggle('on',m.dataset.k===k));L.forEach(l=>l.classList.toggle('on',l.dataset.p===k));cap.textContent=$('b',L.find(l=>l.dataset.p===k)).textContent};
L.forEach(l=>{if(l.dataset.p){const b=$('button',l);b.addEventListener('click',()=>show(l.dataset.p));l.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&show(l.dataset.p));b.addEventListener('focus',()=>show(l.dataset.p))}});
const names={rent:'you can rent',buy:'you can buy',repair:'we repair',install:'we install'};
$$('[data-f]').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.f;$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));let n=0;L.forEach(l=>{const y=!f||l.dataset.v.split(' ').includes(f);l.classList.toggle('off',!y);n+=y});cnt.textContent=n+' kinds of equipment'+(f?' '+names[f]:'');const c=L.find(l=>l.classList.contains('on'));if(!c||c.classList.contains('off'))show((L.find(l=>l.dataset.p&&!l.classList.contains('off'))||{dataset:{}}).dataset.p)}));
show('kia');
// ---- where the ramp goes
const T=$$('[role=tab]'),pick=(t,f)=>{T.forEach(x=>{const o=x===t;x.setAttribute('aria-selected',o);x.tabIndex=o?0:-1;$('#'+x.getAttribute('aria-controls')).classList.toggle('on',o)});if(f)t.focus()};
T.forEach((t,i)=>{t.addEventListener('click',()=>pick(t));t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick(T[(i+d+T.length)%T.length],true)}})});
// ---- preview-only form: sends and stores nothing
$('form').addEventListener('submit',e=>{e.preventDefault();$('.note').textContent='This is a design preview. Please contact Access, Mobility, Repair & Rental at 336.314.8522.'});
})();
