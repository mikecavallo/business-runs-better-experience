const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)'),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
/* every box is a percentage of the yard photo: left, top, width, height */
const BOX={"keel": [44.363, 62.074, 15.0, 17.834], "rudder": [84.975, 60.138, 4.191, 20.046], "house": [58.407, 24.931, 20.931, 17.051], "f1": [48.529, 60.369, 8.824, 23.963], "f2": [84.069, 67.742, 6.618, 16.59], "f3": [60.049, 29.493, 0.98, 11.521], "f4": [73.039, 31.797, 1.225, 11.521]};
const NAME={keel:'keel',rudder:'rudder',house:'pilothouse'};
const place=(e,b)=>{e.style.left=b[0]+'%';e.style.top=b[1]+'%';e.style.width=b[2]+'%';e.style.height=b[3]+'%'};
$$('.front').forEach(e=>place(e,BOX[e.dataset.f]));$$('.ghost').forEach(e=>place(e,BOX[e.dataset.g]));
const scene=$('#scene'),yard=$('#yard'),P={};let fitted=0;const LEAD=$('.say p').textContent;
/* where each part waits, as a centre point in photo percent, with its size and tilt */
const HOME=()=>{const m=100+5200/scene.clientHeight;return matchMedia('(max-width:720px)').matches?{keel:[21,m,1.75,0],rudder:[46,m,1.5,0],house:[75,m,1.75,0]}:{keel:[31,89.46,.95,0],rudder:[51,88.4,.95,0],house:[72,89.83,.95,0]}};
$$('.part').forEach(e=>{const k=e.dataset.p,b=BOX[k];place(e,b);P[k]={k,e,b,tag:$(`[data-t=${k}]`),ghost:$(`[data-g=${k}]`),cx:b[0]+b[2]/2,cy:b[1]+b[3]/2,x:0,y:0,s:1,r:0,fit:false,held:false,raf:0}});
/* a quick grab can leave a thin part; stop the browser dragging the photo behind it */
yard.addEventListener('dragstart',e=>e.preventDefault());
const wh=()=>[scene.clientWidth/100,scene.clientHeight/100];
function draw(p){const[w,h]=wh();p.e.style.transform=`translate(${p.x*w}px,${p.y*h}px) rotate(${p.r}deg) scale(${p.s})`}
function rest(p){const h=HOME()[p.k];p.x=h[0]-p.cx;p.y=h[1]-p.cy;p.s=h[2];p.r=h[3];draw(p);const half=p.b[3]*p.s/2;p.tag.style.left=h[0]+'%';p.tag.style.top=matchMedia('(max-width:720px)').matches?`calc(${h[1]+half}% + 8px)`:`calc(${h[1]-half}% - 36px)`;p.tag.classList.remove('off')}
function anim(p,to,ms,ease,done){cancelAnimationFrame(p.raf);const a={x:p.x,y:p.y,s:p.s,r:p.r},lift=to.lift||0;if(RM.matches)ms=1;const t0=performance.now();(function f(t){const u=clamp((t-t0)/ms,0,1),q=ease(u);for(const k of['x','y','s','r'])p[k]=a[k]+(to[k]-a[k])*q;p.y-=lift*Math.sin(Math.PI*u);draw(p);if(u<1)p.raf=requestAnimationFrame(f);else done&&done()})(t0)}
const out=u=>1-Math.pow(1-u,3),inOut=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
const say=t=>$('#msg').textContent=t;
function seat(p,far){if(p.fit)return;p.fit=true;p.e.disabled=true;p.tag.classList.add('off');p.e.classList.add('up');anim(p,{x:0,y:0,s:1,r:0,lift:far?9:0},far?850:260,far?inOut:out,()=>{p.e.classList.remove('up');p.e.classList.add('fit');p.ghost.classList.remove('on');fitted++;$$('#dots b').forEach((d,i)=>d.classList.toggle('on',i<fitted));
  if(!RM.matches)scene.animate([{translate:'0 0'},{translate:'0 3px'},{translate:'0 -1px'},{translate:'0 0'}],{duration:320,easing:'ease-out'});
  if(fitted<3){const left=Object.values(P).filter(q=>!q.fit).map(q=>NAME[q.k]);say(`The ${NAME[p.k]} is on. Now the ${left.join(' and the ')}.`)}else{say('The shop installed all three. TM rigging and racing installed the mast.');yard.classList.add('done');$('#launch').hidden=false;$('#again').hidden=false;$('#cta').hidden=true;$('#afloat').src=$('#afloat').dataset.src;$('#launch').focus({preventScroll:true})}})}
const near=p=>{const[w,h]=wh();return Math.hypot(p.x*w,p.y*h)<Math.max(34,scene.clientWidth*.045)};
Object.values(P).forEach(p=>{let sx,sy,x0,y0,s0,r0,d0,moved=false;const e=p.e;
  e.addEventListener('pointerdown',v=>{if(p.fit||v.button)return;cancelAnimationFrame(p.raf);e.setPointerCapture(v.pointerId);p.held=true;moved=false;sx=v.clientX;sy=v.clientY;x0=p.x;y0=p.y;s0=p.s;r0=p.r;const[w,h]=wh();d0=Math.max(1,Math.hypot(x0*w,y0*h));e.classList.add('up');p.tag.classList.add('off');p.ghost.classList.add('on')});
  e.addEventListener('pointermove',v=>{if(!p.held)return;const dx=v.clientX-sx,dy=v.clientY-sy;if(Math.hypot(dx,dy)>5)moved=true;const[w,h]=wh();p.x=x0+dx/w;p.y=y0+dy/h;const u=clamp(1-Math.hypot(p.x*w,p.y*h)/d0,0,1),q=clamp(u*1.5,0,1);p.s=s0+(1-s0)*q;p.r=r0*(1-q);draw(p)});
  const up=v=>{if(!p.held)return;p.held=false;if(v.type==='pointercancel'||(moved&&!near(p))){e.classList.remove('up');p.ghost.classList.remove('on');const h=HOME()[p.k];anim(p,{x:h[0]-p.cx,y:h[1]-p.cy,s:h[2],r:h[3]},420,out,()=>rest(p));if(moved)say(`Nearly. Line the ${NAME[p.k]} up with the white outline.`)}else if(moved)seat(p,false)};
  e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);
  e.addEventListener('click',v=>{if(p.fit||(moved&&v.detail))return;p.ghost.classList.add('on');seat(p,true)});rest(p)});
addEventListener('resize',()=>Object.values(P).forEach(p=>p.fit?draw(p):p.held||rest(p)));
$('#launch').addEventListener('click',async()=>{const a=$('#afloat');try{await a.decode()}catch(e){}a.classList.add('on');$('#launch').hidden=true;$('#cta').hidden=false;yard.classList.add('wet');$('#h1').textContent='And there she floats.';$('.say p').textContent='The real Cape Fear 40, mast up and tied to the dock.';say('The Cape Fear 40, afloat.');$('#again').focus({preventScroll:true})});
$('#again').addEventListener('click',()=>{fitted=0;yard.classList.remove('done','wet');$('#h1').textContent='Put her together.';$('.say p').textContent=LEAD;$('#afloat').classList.remove('on');$('#launch').hidden=true;$('#again').hidden=true;$('#cta').hidden=false;$$('#dots b').forEach(d=>d.classList.remove('on'));say('Drag a part to the boat, or tap it.');Object.values(P).forEach(p=>{p.fit=false;p.e.disabled=false;p.e.classList.remove('fit');const h=HOME()[p.k];anim(p,{x:h[0]-p.cx,y:h[1]-p.cy,s:h[2],r:h[3]},600,inOut,()=>rest(p))});P.keel.e.focus({preventScroll:true})});

/* photo reel: swipe, drag with a mouse, arrows or buttons */
{const r=$('#reel'),f=[...r.children],pr=$('#prev'),nx=$('#next'),bar=$('#prog');const max=()=>r.scrollWidth-r.clientWidth,pad=()=>parseFloat(getComputedStyle(r).paddingLeft);
 const upd=()=>{const m=max(),u=m>0?r.scrollLeft/m:1;bar.style.transform=`scaleX(${.17+.83*u})`;pr.disabled=r.scrollLeft<4;nx.disabled=r.scrollLeft>m-4};
 const go=d=>{const c=r.scrollLeft+pad(),xs=f.map(e=>e.offsetLeft-r.offsetLeft);let t=d>0?xs.find(x=>x>c+8):[...xs].reverse().find(x=>x<c-8);if(t===undefined)t=d>0?1e6:0;r.scrollTo({left:t-pad(),behavior:RM.matches?'auto':'smooth'})};
 r.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);addEventListener('load',upd);f.forEach(e=>e.firstElementChild.addEventListener('load',upd));pr.onclick=()=>go(-1);nx.onclick=()=>go(1);
 r.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}});
 let x=null,l,v=0,raf;r.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;cancelAnimationFrame(raf);x=e.clientX;l=r.scrollLeft;v=0;r.setPointerCapture(e.pointerId);r.classList.add('drag');r.style.scrollBehavior='auto'});
 r.addEventListener('pointermove',e=>{if(x===null)return;const n=l-(e.clientX-x);v=.7*v+.3*(n-r.scrollLeft);r.scrollLeft=n});
 const up=()=>{if(x===null)return;x=null;(function g(){v*=.94;r.scrollLeft+=v;if(Math.abs(v)>.6&&!RM.matches)raf=requestAnimationFrame(g);else r.classList.remove('drag')})()};r.addEventListener('pointerup',up);r.addEventListener('pointercancel',up);r.addEventListener('dragstart',e=>e.preventDefault());upd()}

/* work list */
{const T=$$('#list button'),ALT={w1:'Custom fiberglass sailboat deck in the shop',w2:'Powerboat in the shop with its transom stripped for fiberglass work',w3:'Varnished wood cabin and table',w4:'Electrical panel open to show the wiring',w5:'Boat interior stripped to its frames for restoration'};let a=$('#pa'),b=$('#pb'),want='w1';b.classList.add('off');
 const pick=async(t,focus)=>{const n=t.dataset.i;T.forEach(q=>{const on=q===t;q.setAttribute('aria-selected',on);q.tabIndex=on?0:-1});$('#pane').setAttribute('aria-labelledby',t.id);if(focus)t.focus();if(n===want)return;want=n;b.src=`assets/${n}.webp`;try{await b.decode()}catch(e){return}if(want!==n)return;b.alt=ALT[n];b.classList.remove('off');a.classList.add('off');a.alt='';[a,b]=[b,a]};
 T.forEach((t,i)=>{t.addEventListener('click',()=>pick(t));t.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();pick(T[(i+d+T.length)%T.length],true)})})}
$('#form').addEventListener('submit',e=>{e.preventDefault();let bad=null;for(const i of e.target.querySelectorAll('[required]')){const x=!i.checkValidity();i.classList.toggle('bad',x);i.setAttribute('aria-invalid',x);if(x&&!bad)bad=i}if(bad){$('#done').textContent='Please add your name and a working email.';bad.focus();return}$('#done').innerHTML='This is a design preview. Please contact Cape Fear Yacht and Boat at <span>910-540-1685</span>.'});
