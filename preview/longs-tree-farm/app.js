(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)');
// stay-put links
const toast=$('.toast');let tt;
document.addEventListener('click',e=>{const a=e.target.closest('[data-stay]');if(!a)return;e.preventDefault();toast.textContent='This preview is the homepage only.';toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),2200)});
// menu
const bg=$('.burger'),menu=$('.menu'),open=o=>{bg.setAttribute('aria-expanded',o);menu.classList.toggle('open',o)};
bg.onclick=()=>open(bg.getAttribute('aria-expanded')!=='true');
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){open(false);bg.focus()}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.menu,.burger'))open(false)});
// the snowman: FILL pictures of him filling with air, then WAVE pictures that loop
let p=0;
// 64 pictures of filling, then 10 of waving, played there and back (20 steps)
const FILL=64,WAVE=20,N=FILL+10,dir='assets/m/',swing=k=>FILL+(k<8?7-k:k<18?k-8:27-k);
const cv=$('.man'),cx=cv.getContext('2d'),im=Array(N),air=$('.air'),dial=$('.dial'),label=$('.air .t'),says=$('.says');
const world=$('.world'),tallv=matchMedia('(max-aspect-ratio:1/1)');let zMax=1;
// on phones the view starts closer and pulls back as he stands up
const fit=()=>{const u=world.offsetWidth/2400;zMax=tallv.matches?Math.max(1,Math.min(1.42,innerWidth/(1000*u))):1;zoom()};
const zoom=()=>{const e=Math.min(1,p/.55),q=e*e*(3-2*e);world.style.setProperty('--z',(zMax+(1-zMax)*q).toFixed(4))};
let drawn=-1;const back=new Image;
const near=i=>{const lo=i<FILL?0:FILL,hi=i<FILL?FILL-1:N-1;for(let d=0;d<FILL;d++){if(i-d>=lo&&im[i-d])return i-d;if(i+d<=hi&&im[i+d])return i+d}return -1};
function draw(i){const k=near(i);if(k<0||k===drawn)return;if(!back.naturalWidth)return;cx.drawImage(back,0,0,cv.width,cv.height);cx.drawImage(im[k],0,0,cv.width,cv.height);drawn=k}
// coarse pictures first, so he can be filled before everything has arrived
const order=[];for(const s of[16,8,4,2,1])for(let i=0;i<N;i++)if(i%s===0&&!order.includes(i))order.push(i);order.splice(4,0,FILL-1);
let started=false;
function load(){if(started)return;started=true;back.onload=()=>wake();back.src=dir+'bg.webp';let q=0;const next=async()=>{while(q<order.length){const i=order[q++];if(im[i])continue;const p=new Image;p.src=dir+String(i).padStart(2,'0')+'.webp';try{await p.decode();im[i]=p;wake()}catch(e){}}};for(let k=0;k<5;k++)next()}
addEventListener('load',()=>setTimeout(load,150));
// air: 0 slumped, 1 standing. He breathes at the bottom and waves at the top.
let v=0,hold=false,auto=0,wave=0,waves=0,t0=0,raf=0,seen=true,spin=0,clock=0,up=false;
const SEC=3.9;
const say=(t,l)=>{if(label.textContent!==l)label.textContent=l;if(t!==says.dataset.t){says.dataset.t=t;if(t)says.innerHTML='<span>Directions to the farm: </span>'+t;says.classList.toggle('show',!!t)}};
function step(t){
  raf=0;const dt=Math.min(.05,(t-t0)/1000||.016);t0=t;clock+=dt;
  const want=hold||auto===1?1:auto===-1?-.8:up?0:-.42;
  v+=(want-v)*Math.min(1,dt*(want>0?4:3));
  if(calm.matches&&auto){p=auto>0?1:0;v=0}else p+=v*dt/SEC;
  if(p>=1){p=1;if(!up){up=true;wave=0;waves=calm.matches?0:3;auto=0;hold=false;air.classList.remove('on')}}
  if(p<=0){p=0;if(auto===-1||v<0){auto=0;v=0}up=false}
  if(p<1&&auto===-1)up=false;
  spin+=(Math.max(0,v)*900+(up?140:60))*dt;
  let i;
  if(up){if(waves>0){wave+=dt*15;if(wave>=WAVE){wave-=WAVE;waves--}}i=waves>0?swing(Math.floor(wave)%WAVE):FILL-1}
  else if(p<.045&&!hold&&!auto&&!calm.matches)i=Math.round(1.9+1.9*Math.sin(clock*1.9-1.5));
  else i=Math.round(p*(FILL-1));
  draw(i);zoom();dial.style.setProperty('--p',p.toFixed(3));if(!calm.matches)dial.style.setProperty('--r',spin.toFixed(0)+'deg');
  say(up?'“Look for the large Frosty on the right.”':'',up?'Let the air out':p>.05&&(hold||auto===1)?'Keep holding':'Hold to fill him up');
  if(auto===1&&!up)label.textContent='Filling him up';
  const busy=hold||auto||waves>0||Math.abs(v)>.01&&p>0||(p===0&&!calm.matches&&clock<60)||(!up&&p>0);
  if(seen&&busy)wake()
}
function wake(){if(!raf&&seen)raf=requestAnimationFrame(step)}
let down=0,was=false;
const press=e=>{if(e.button)return;load();was=up;if(up)return;clock=0;hold=true;auto=0;down=performance.now();air.classList.add('on');wake()};
const lift=()=>{if(!hold&&!down)return;const quick=performance.now()-down<280;hold=false;down=0;air.classList.remove('on');if(quick&&!up)auto=1;wake()};
air.addEventListener('pointerdown',e=>{press(e);try{air.setPointerCapture(e.pointerId)}catch(_){}});
for(const k of['pointerup','pointercancel','lostpointercapture','blur'])air.addEventListener(k,lift);
air.addEventListener('click',e=>{if(was&&up){auto=-1;waves=0;up=false;v=-.1;wake()}else if(e.detail===0&&!up&&!down&&!hold&&!auto&&!kb){auto=1;wake()}was=false;kb=false});
let kb=false;
air.addEventListener('keydown',e=>{if(e.key!==' '&&e.key!=='Enter')return;if(e.repeat){e.preventDefault();return}kb=true;press({button:0})});
air.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')lift()});
air.addEventListener('contextmenu',e=>e.preventDefault());
// touching him works too: fills him, or makes him wave again
$('.touch').addEventListener('click',()=>{load();if(up){if(waves<1){wave=0;waves=calm.matches?0:3}}else if(auto!==1)auto=1;clock=0;wake()});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){t0=performance.now();wake()}}).observe($('.stage'));
fit();addEventListener('resize',fit);
wake();
window.__man=()=>({p,up,drawn,have:im.filter(Boolean).length,waves});
// the road: scrolling down drives past it
document.documentElement.classList.add('js');
const haul=$('.haul'),pan=$('.pan'),words=[...document.querySelectorAll('.words p')];
const road=()=>{const r=haul.getBoundingClientRect(),t=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));pan.style.setProperty('--t',t.toFixed(5));const k=t<.24?0:t<.72?1:2;words.forEach((w,i)=>{w.classList.toggle('on',i===k);w.classList.toggle('past',i<k)})};
if(!calm.matches){addEventListener('scroll',road,{passive:true});addEventListener('resize',road);road()}
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -35% 0px'});io.observe($('.bulk table'));
// wreaths: greens stand out past the ring, so the picture is wider than the ring size
const hang=$('.hang img'),SPAN={10:20.2,20:32.9,36:51.8};
const ring=n=>{const k=n<15?10:n<27?20:36;hang.parentNode.style.setProperty('--w',(SPAN[k]*n/k).toFixed(2));const s='assets/w'+k+'.webp';if(!hang.src.endsWith(s))hang.src=s};
document.querySelectorAll('.rings input').forEach(r=>{r.addEventListener('change',()=>ring(+r.value));if(r.checked)ring(+r.value)});
// photos
const lb=$('.lb'),bs=[...document.querySelectorAll('.gal button')],li=lb.querySelector('img'),lt=lb.querySelector('p');let at=0;
const show=n=>{at=(n+bs.length)%bs.length;const i=bs[at].firstChild;li.src=i.dataset.big||i.src;li.alt=i.alt;lt.textContent=i.alt};
bs.forEach((b,n)=>b.onclick=()=>{show(n);lb.showModal()});
$('.x').onclick=()=>lb.close();$('.pv').onclick=()=>show(at-1);$('.nx').onclick=()=>show(at+1);
lb.addEventListener('close',()=>bs[at].focus());lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)});
let sx=null;lb.addEventListener('pointerdown',e=>sx=e.clientX);lb.addEventListener('pointerup',e=>{const d=e.clientX-sx;if(sx!==null&&Math.abs(d)>50)show(at+(d<0?1:-1));sx=null});
document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>open(false)));
})();
