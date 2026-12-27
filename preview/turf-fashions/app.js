(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* links to pages that are not in this concept stay put */
const toast=$('.toast');let tt;const say=t=>{toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2200)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-stay]');if(a){e.preventDefault();say('This page isn’t part of the concept.')}});
$('.search').onsubmit=e=>{e.preventDefault();say('Search isn’t part of the concept.')};
const menu=$('.menu'),nav=$('#nav'),open=v=>{nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',v)};
menu.onclick=()=>open(!nav.classList.contains('open'));nav.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){open(false);menu.focus()}});
/* the lawn: 496 cm of turf, numbers 62 cm apart. s is the step in the middle of the screen */
const view=$('#view'),bed=$('#bed'),pos=$('#pos'),now=$('#now'),stops=$$('#stops li');let s=1,goal=null,v=0,raf=0,W=0,cm=0,drag=null,last=0,shown=0;
const size=()=>{W=view.clientWidth;cm=bed.offsetWidth/496;draw()};
function draw(){const c=clamp((22+31+62*(s-1))*cm,W/2,496*cm-W/2);bed.style.transform=`translate3d(${W/2-c}px,0,0)`;pos.value=s;const n=Math.round(s);if(n!==shown){shown=n;now.textContent='Step '+n;pos.setAttribute('aria-valuetext','Step '+n+' of 7');stops.forEach((l,i)=>l.classList.toggle('on',i===n-1))}}
function tick(t){const d=Math.min(.05,(t-last)/1000||.016);last=t;let go=false;
 if(glide){const k=clamp((t-glide.t)/glide.d,0,1),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;s=glide.a+(glide.b-glide.a)*e;go=k<1;if(!go)glide=null}
 else if(!drag&&Math.abs(v)>.02){s=clamp(s+v*d,1,7);v*=Math.exp(-3.4*d);go=s>1&&s<7}
 draw();raf=go||drag?requestAnimationFrame(tick):0}
let glide=null;const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const to=(b,d=900)=>{v=0;if(calm){s=b;draw();return}glide={a:s,b,t:performance.now(),d:d};run()};
view.addEventListener('pointerdown',e=>{if(e.button)return;glide=null;v=0;drag={x:e.clientX,s,t:e.timeStamp,h:[]};view.setPointerCapture(e.pointerId);view.classList.add('drag');run()});
view.addEventListener('pointermove',e=>{if(!drag)return;s=clamp(drag.s-(e.clientX-drag.x)/cm/62,1,7);drag.h.push([e.timeStamp,s]);if(drag.h.length>6)drag.h.shift()});
const up=()=>{if(!drag)return;const h=drag.h;if(h.length>2){const a=h[0],b=h[h.length-1];v=calm?0:clamp((b[1]-a[1])/Math.max(.016,(b[0]-a[0])/1000),-6,6)}drag=null;view.classList.remove('drag');run()};
view.addEventListener('pointerup',up);view.addEventListener('pointercancel',up);
view.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();glide=null;v=0;s=clamp(s+e.deltaX/cm/62,1,7);draw()}},{passive:false});
pos.addEventListener('input',()=>{glide=null;v=0;s=+pos.value;draw()});pos.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();glide=null;v=0;s=clamp(Math.round(s)+k,1,7);draw()}});
stops.forEach((l,i)=>l.firstChild.onclick=()=>to(i+1));
addEventListener('resize',size);size();
Promise.all($$('#bed img').slice(0,5).map(i=>i.decode().catch(()=>{}))).then(()=>{if(s===1&&!drag&&!calm&&scrollY<200)setTimeout(()=>{if(s===1&&!drag&&!glide)to(W/cm<70?3:3.5,3600)},500)});
/* run the aerator, then the seed */
const sec=$('#aerate'),cv=$('#plugs'),cx=cv.getContext('2d'),keep=document.createElement('canvas'),kx=keep.getContext('2d'),spr=new Image,tip=$('#tip');spr.src='assets/cores.webp';
let tool='aerate',R=1,aw=0,ah=0,fly=[],holes=[],ar=0,at=null,seen=false,pass=null;const rnd=(a,b)=>a+Math.random()*(b-a);
function fit(){R=Math.min(2,devicePixelRatio||1);const r=sec.getBoundingClientRect(),w=Math.round(r.width),h=Math.round(r.height);if(w===aw&&Math.abs(h-ah)<2)return;aw=w;ah=h;cv.width=keep.width=w*R;cv.height=keep.height=h*R;wipe()}
function wipe(){fly=[];holes=[];kx.clearRect(0,0,keep.width,keep.height);cx.clearRect(0,0,cv.width,cv.height)}
const zoom=()=>clamp(aw/1300,.95,1.45);
function hole(x,y){const z=zoom();for(const h of holes)if((h[0]-x)**2+(h[1]-y)**2<(38*z)**2)return;holes.push([x,y]);kx.save();kx.scale(R,R);const g=kx.createRadialGradient(x,y,1,x,y,9*z);g.addColorStop(0,'rgba(18,11,6,.98)');g.addColorStop(.62,'rgba(24,15,8,.92)');g.addColorStop(1,'rgba(24,20,8,0)');kx.translate(x,y);kx.scale(1,.76);kx.translate(-x,-y);kx.fillStyle=g;kx.fillRect(x-10*z,y-10*z,20*z,20*z);kx.restore();
 fly.push({k:Math.random()*8|0,x,y,X:x+rnd(-34,34)*z,Y:y+rnd(10,34)*z,h:rnd(26,60)*z,t:performance.now(),d:rnd(380,560),z:z*rnd(.72,.95)})}
function seed(x,y){for(let i=0;i<9;i++){const a=rnd(0,6.28),r=Math.sqrt(Math.random())*70*zoom();fly.push({s:1,x:x+Math.cos(a)*r*.4,y:y-60,X:x+Math.cos(a)*r,Y:y+Math.sin(a)*r*.7,h:10,t:performance.now()+rnd(0,120),d:rnd(260,420),a:rnd(0,3.14)})}}
function put(c,o,k){const e=k,x=o.x+(o.X-o.x)*e,y=o.y+(o.Y-o.y)*e-o.h*4*k*(1-k);c.save();c.scale(R,R);c.translate(x,y);if(o.s){c.rotate(o.a);c.fillStyle='#e8cf97';c.beginPath();c.ellipse(0,0,3.6,1.25,0,0,7);c.fill()}else{const q=144*.62*o.z*(1+.35*4*k*(1-k));c.rotate((1-k)*1.6);c.drawImage(spr,o.k*144,0,144,144,-q/2,-q/2,q,q)}c.restore()}
function step(t){if(pass){const k=clamp((t-pass.t)/pass.d,0,1);work(pass.x0+(pass.x1-pass.x0)*k,pass.y+Math.sin(k*5)*14);if(k===1){pass=null;at=null}}
 cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(keep,0,0);fly=fly.filter(o=>{const k=(t-o.t)/o.d;if(k<0)return true;if(k>=1){put(kx,o,1);put(cx,o,1);return false}put(cx,o,k);return true});ar=fly.length||pass||at?requestAnimationFrame(step):0}
const wake=()=>{if(!ar)ar=requestAnimationFrame(step)};
function work(x,y){if(!at){at=[x,y];return}const dx=x-at[0],dy=y-at[1],L=Math.hypot(dx,dy),gap=(tool==='seed'?24:56)*zoom();if(L<gap)return;const n=Math.min(12,L/gap|0),ux=dx/L,uy=dy/L;for(let i=1;i<=n;i++){const px=at[0]+ux*gap*i,py=at[1]+uy*gap*i;if(tool==='seed')seed(px,py);else for(const o of[-1.5,-.5,.5,1.5])hole(px-uy*o*58*zoom()+rnd(-9,9),py+ux*o*58*zoom()+rnd(-9,9))}at=[at[0]+ux*gap*n,at[1]+uy*gap*n]}
function auto(){fit();const card=$('.card').getBoundingClientRect(),r=sec.getBoundingClientRect(),wide=aw>900,x0=wide?card.right-r.left+50:10,top=wide?ah:card.top-r.top;at=null;if(calm){for(let x=x0;x<aw;x+=20)work(x,top*.5);at=null;const t=performance.now()+9e4;fly.forEach(o=>put(kx,o,1));fly=[];cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(keep,0,0);return}pass={x0,x1:aw+30,y:top*rnd(.3,.7),t:performance.now(),d:1500};wake()}
sec.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('.card'))return;fit();pass=null;const r=sec.getBoundingClientRect();at=[e.clientX-r.left,e.clientY-r.top];sec.setPointerCapture(e.pointerId);if(tool==='seed')seed(...at);else hole(...at);wake()});
sec.addEventListener('pointermove',e=>{if(!at||pass||!sec.hasPointerCapture(e.pointerId))return;const r=sec.getBoundingClientRect();work(e.clientX-r.left,e.clientY-r.top)});
['pointerup','pointercancel'].forEach(n=>sec.addEventListener(n,()=>{if(!pass)at=null}));
$$('.tools button').forEach(b=>b.onclick=()=>{const t=b.dataset.tool;if(t==='clear'){pass=null;at=null;fit();wipe();tip.textContent='Fresh lawn. Drag across the grass.';return}tool=t;$$('.tools [aria-pressed]').forEach(x=>x.setAttribute('aria-pressed',x===b));tip.textContent=t==='seed'?'Drag across the grass to spread seed.':'Drag across the grass to pull plugs.';auto()});
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting&&!seen){seen=true;o.disconnect();fit();spr.decode().then(auto,()=>{})}},{threshold:.45}).observe(sec);addEventListener('resize',()=>{if(seen)fit()});
/* the landscaping sentence is the menu */
const pics=$$('#pics img'),say4=$$('.say [role=button]');const pick=i=>{if(pics[i].classList.contains('on'))return;pics.forEach(p=>{p.classList.toggle('was',p.classList.contains('on'));p.classList.remove('on')});pics[i].offsetWidth;pics[i].classList.add('on');say4.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))};
say4.forEach((b,i)=>{b.onclick=()=>pick(i);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i)}};b.onpointerenter=e=>{if(e.pointerType==='mouse')pick(i)}});
/* photo shelf and viewer */
const shelf=$('#shelf'),box=$('#box'),big=$('#box img'),cap=$('#box p'),ph=$$('#shelf img');let at2=0;const show=i=>{at2=(i+ph.length)%ph.length;big.src=ph[at2].src;big.alt=ph[at2].alt;cap.textContent=ph[at2].alt};
const move=d=>shelf.scrollBy({left:d*shelf.clientWidth*.7,behavior:calm?'auto':'smooth'});$('#pv').onclick=()=>move(-1);$('#nx').onclick=()=>move(1);
$$('#shelf button').forEach((b,i)=>b.onclick=()=>{show(i);box.showModal()});$('.x').onclick=()=>box.close();$('.p').onclick=()=>show(at2-1);$('.n').onclick=()=>show(at2+1);
box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(at2+1);if(e.key==='ArrowLeft')show(at2-1)});box.addEventListener('click',e=>{if(e.target===box)box.close()});let sx=null;box.addEventListener('pointerdown',e=>sx=e.clientX);box.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50)show(at2+(e.clientX<sx?1:-1));sx=null});big.draggable=false;
/* form: shows a note, sends nothing */
$('#form').onsubmit=e=>{e.preventDefault();const f=e.target,o=$('.out');let bad=null;[...f.elements].forEach(i=>{if(!i.name)return;const b=!i.checkValidity();i.closest('label').classList.toggle('bad',b);i.setAttribute('aria-invalid',b);if(b&&!bad)bad=i});if(bad){o.textContent=bad.name==='e'&&bad.value?'Please check the email address.':'Please add your name and email.';bad.focus();return}o.textContent='This is a design preview. Please contact Turf Fashions at 336-683-4216.'};
})();
