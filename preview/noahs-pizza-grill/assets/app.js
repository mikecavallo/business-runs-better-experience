(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
/* ---- the spit ---- */
const hero=$('.hero'),box=$('.spit'),cv=$('canvas',box),still=$('img',box),knife=$('.knife'),pita=$('.pita'),fall=$('.fall'),say=$('.sr'),words=$$('[data-meat]');
/* knife picture: size in units, and the point on the blade that meets the meat */
const KW=2.13,KX=.35,KY=.66;
let s=190,Y=340,meat='lamb',state=0,done=false,swap=false,touched=false,vis=true,spin=!calm,W3=null,raf=0,last=0,slow=0,q=1,healed=0,count=0;
const stage=$('.stage'),layout=()=>{/* sizes live in the stylesheet */s=parseFloat(getComputedStyle(pita).width)/2.6;Y=stage.offsetTop;if(W3)W3.size(s,Math.min(devicePixelRatio||1,1.75)*q)};layout();
const pics={};const want=k=>{if(pics[k])return;pics[k]=[0,1,2,3,4,5,6].map(i=>{const m=new Image();m.alt='';m.src=`assets/${k}-p${i}.webp`;return m});for(const v of [0,1]){const m=new Image();m.src=`assets/${k}-s${v}.webp`;pics[k].push(m)}};
const fill=()=>{pita.replaceChildren(...pics[meat].slice(0,7));show()},show=()=>pics[meat].slice(0,7).forEach((m,i)=>m.classList.toggle('on',i===state));
want('lamb');fill();
const pool=[0,1,2,3].map(()=>{const i=document.createElement('i');fall.append(i);return i});let live=[],mode=null;
const cell=(el,v,f)=>{el.style.backgroundImage=`url(assets/${meat}-s${v}.webp)`;el.style.backgroundPosition=`${f%7/6*100}% ${(f/7|0)/3*100}%`};
const at=(el,x,z,r=0)=>{el.style.transform=`translate(${x*s}px,${-z*s}px) rotate(${r}deg)`},blade=(x,z,on)=>{knife.style.opacity=on?1:0;knife.style.transform=`translate(${(x-KW*KX)*s}px,${-z*s}px) translateY(-${KY*100}%)`};
const LEN=.98,half=z=>.60+.22*(z+1.5)/3;
/* one cut: the knife runs down, the slice curls off above it, lets go and drops into the pita */
function cut(x,z,hold){if(swap||live.length>3)return null;const el=pool.find(e=>!live.some(l=>l.el===e));z=clamp(z,-.35,1.28);x=clamp(x,-half(z)*.62,half(z)*.62);const c={el,x,z0:z,z,p:0,v:count++%2,hold:!!hold,want:0,phase:0,t:0,to:[-.34,.22,-.08,.36,.04][count%5]};live.push(c);wake();return c}
function land(c){live=live.filter(l=>l!==c);c.el.style.display='none';if(done||swap)return;state++;show();pita.classList.remove('bump');void pita.offsetWidth;pita.classList.add('bump');if(state>=5)finish()}
function finish(){done=true;say.textContent='The pita is full.';setTimeout(()=>{if(swap)return;state=6;show();setTimeout(()=>{if(!swap)fresh()},calm?2500:3600)},calm?0:520)}
function fresh(cb){pita.classList.add('out');setTimeout(()=>{state=0;done=false;fill();pita.classList.remove('out');pita.classList.add('in');void pita.offsetWidth;requestAnimationFrame(()=>pita.classList.remove('in'));cb&&cb()},calm?0:520)}
function step(c,dt,now){if(c.phase===0){const v=1/.72;let to=c.p+dt*v*(.55+.9*Math.sin(Math.PI*clamp(c.p,.05,.95)));if(c.hold)to=Math.max(c.p,Math.min(c.want,c.p+dt*3.2));to=Math.min(1,to);
    const a=c.z0-LEN*c.p,b=c.z0-LEN*to;for(let z=a;z>b;z-=.014){const p=(c.z0-z)/LEN;if(W3)W3.stamp(c.x+(Math.random()-.5)*.03,z,.40*Math.pow(Math.sin(Math.PI*clamp(p*.88+.08,0,1)),.4)*(.88+Math.random()*.24),now)}
    c.p=to;c.z=b;cell(c.el,c.v,Math.min(9,Math.round(9*c.p)));c.el.style.display='block';at(c.el,c.x,c.z+.71);blade(c.x,c.z,true);if(c.p>=1){c.phase=1;c.t=0;c.sx=c.x;c.sz=c.z+.60;c.T=Math.sqrt(2*Math.max(.25,c.sz+1.72)/9.5);if(live.every(l=>l===c||l.phase))setTimeout(()=>{if(!live.some(l=>!l.phase)&&!mode)knife.style.opacity=0},160)}}
  else{c.t+=dt;const k=clamp(c.t/c.T,0,1),z=c.sz-(c.sz+1.72)*k*k;cell(c.el,c.v,10+Math.min(15,Math.round(15*k)));at(c.el,c.sx+(c.to-c.sx)*k,z,(c.v?-1:1)*18*k);if(k>=1)land(c)}}
function quick(){/* reduced motion: the cut and the filling, without the fall */if(swap||done)return;const z0=1.2-.5*(count%3),x=[-.2,.2,0][count++%3];if(W3){for(let z=z0;z>z0-LEN;z-=.014)W3.stamp(x,z,.36,performance.now());W3.draw()}state++;show();if(state>=5)finish()}
function tick(t){raf=0;const ms=last?t-last:16,dt=Math.min(.05,ms/1000);if(last&&ms>46&&++slow>10&&q>.5){q=q>.8?.7:.5;slow=0;layout()}last=t;
  if(W3&&W3.ready(meat)){if(spin)W3.rot=(W3.rot+dt*Math.PI*2/17)%(Math.PI*2);if(t-healed>700){healed=t;W3.heal(t,26000)}}
  for(const c of [...live])step(c,dt,t);if(W3&&W3.draw())box.classList.add('on');
  if(vis&&!document.hidden&&(spin||live.length||swap))raf=requestAnimationFrame(tick);else last=0}
const wake=()=>{if(!raf&&vis&&!document.hidden){last=0;raf=requestAnimationFrame(tick)}};
/* lamb or chicken */
function change(k){if(k===meat||swap)return;touched=true;swap=true;words.forEach(b=>b.setAttribute('aria-pressed',b.dataset.meat===k));want(k);say.textContent=k==='lamb'?'Lamb is on the spit.':'Chicken is on the spit.';live.forEach(c=>c.el.style.display='none');live=[];knife.style.opacity=0;wake();
  const im=new Image();im.src=`assets/${k}.webp`;const ok=Promise.race([im.decode().catch(()=>{}),new Promise(r=>setTimeout(r,2500))]),gl=W3?W3.load(k).catch(()=>{}):0;box.classList.remove('dn');box.classList.add('up');pita.classList.add('out');
  Promise.all([ok,new Promise(r=>setTimeout(r,calm?0:440)),Promise.race([gl,new Promise(r=>setTimeout(r,1500))])]).then(()=>{meat=k;still.src=im.src;box.classList.remove('on');if(W3){W3.rot=0;W3.use(k)}state=0;done=false;fill();pita.classList.remove('out');pita.classList.add('in');void pita.offsetWidth;box.classList.add('dn');requestAnimationFrame(()=>{box.classList.remove('up');pita.classList.remove('in')});setTimeout(()=>{swap=false;box.classList.remove('dn');if(calm&&W3&&W3.draw())box.classList.add('on')},calm?0:620);wake()})}
words.forEach(b=>b.addEventListener('click',()=>change(b.dataset.meat)));
const SPOTS=[[-.16,1.15],[.24,.75],[-.30,.45],[.10,.2],[.02,1.0]];const auto=()=>{if(calm)return quick();const [x,z]=SPOTS[count%5];cut(x,z)};
$('#carve').addEventListener('click',()=>{touched=true;auto()});
const stop=$('#stop'),turn=v=>{spin=v;stop.textContent=v?'Stop the spit':'Start the spit';stop.setAttribute('aria-pressed',!v);wake()};stop.addEventListener('click',()=>{touched=true;turn(!spin)});if(calm)turn(false);
/* carve by hand: press on the meat and draw the knife down. A tap makes a whole cut. */
const pt=e=>{const b=hero.getBoundingClientRect();return [(e.clientX-b.left-b.width/2)/s,(Y-(e.clientY-b.top))/s]},on=(x,z)=>Math.abs(z)<1.45&&Math.abs(x)<half(z)+.14;
hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||calm)return;const [x,z]=pt(e),h=!e.target.closest('a,button')&&on(x,z)&&!swap;if(mode&&mode.c){mode.c.want=clamp((mode.z-z)/LEN,0,1);return}hero.classList.toggle('grab',h);mode=h?{}:null;if(!live.some(c=>!c.phase))blade(x,z,h)});
hero.addEventListener('pointerleave',()=>{hero.classList.remove('grab');if(mode&&!mode.c){mode=null;if(!live.some(c=>!c.phase))knife.style.opacity=0}});
hero.addEventListener('pointerdown',e=>{if(e.button||e.pointerType==='touch'||calm||e.target.closest('a,button'))return;const [x,z]=pt(e);if(!on(x,z))return;touched=true;e.preventDefault();const c=cut(x,z,true);if(c){mode={c,z:c.z0};hero.setPointerCapture(e.pointerId)}});
const up=()=>{if(mode&&mode.c){mode.c.hold=false;mode=null}};hero.addEventListener('pointerup',up);hero.addEventListener('pointercancel',up);
hero.addEventListener('click',e=>{if(e.pointerType!=='touch'&&!calm||e.target.closest('a,button'))return;const [x,z]=pt(e);if(!on(x,z))return;touched=true;calm?quick():cut(x,Math.max(z+.3,.1))});
/* start */
try{W3=window.Spit(cv)}catch(e){console.warn(e)}
if(W3){layout();W3.use('lamb');W3.load('lamb').then(()=>{W3.draw()&&box.classList.add('on');wake()}).catch(()=>{W3=null});cv.addEventListener('webglcontextlost',()=>{W3=null;box.classList.remove('on')})}
let w0=innerWidth,h0=innerHeight;addEventListener('resize',()=>{if(innerWidth===w0&&Math.abs(innerHeight-h0)<120)return;w0=innerWidth;h0=innerHeight;layout();if(W3&&W3.draw())wake()});
new IntersectionObserver(x=>{vis=x[0].isIntersecting;wake()}).observe(hero);document.addEventListener('visibilitychange',wake);
if(!calm){const go=n=>{if(touched||n>2)return;const ready=pics.lamb.every(m=>m.complete)&&(!W3||W3.ready('lamb'));if(!ready||!vis||document.hidden)return setTimeout(go,400,n);auto();setTimeout(go,6500,n+1)};setTimeout(go,1100,0)}
/* ---- 100 points make $10 ---- */
const dots=$$('.ten circle'),ten=$('.ten');let lit=0,goal=0,dr=0;const lamp=()=>{dr=0;if(lit===goal)return;const n=goal>lit?1:-1;for(let i=0;i<2&&lit!==goal;i++){const d=dots[n>0?lit:lit-1];lit+=n;d.classList.toggle('on',n>0);if(n>0){d.classList.add('new');setTimeout(()=>d.classList.remove('new'),220)}}dr=requestAnimationFrame(lamp)};
const scr=()=>{const b=ten.getBoundingClientRect();goal=Math.max(goal,Math.round(100*clamp((innerHeight*.98-b.top)/(Math.min(innerHeight*.62,b.height+innerHeight*.2)),0,1)));if(!dr)dr=requestAnimationFrame(lamp)};
if(calm)dots.forEach(d=>d.classList.add('on'));else{addEventListener('scroll',scr,{passive:true});scr()}
/* ---- the wall: words take a sear as they pass the middle of a touch screen ---- */
if(matchMedia('(hover:none)').matches){const io=new IntersectionObserver(x=>x.forEach(o=>o.target.classList.toggle('on',o.isIntersecting)),{rootMargin:'-46% 0px -46% 0px'});$$('.board a').forEach(a=>io.observe(a))}
/* ---- today, in Coats ---- */
const day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Date().toLocaleDateString('en-US',{weekday:'short',timeZone:'America/New_York'}));const li=$(`[data-hours] [data-d="${day}"]`);if(li)li.classList.add('now');
/* ---- menu ---- */
const bg=$('.burger'),nav=$('#nav'),so=v=>{nav.classList.toggle('open',v);bg.setAttribute('aria-expanded',v)},dp=$('.drop'),db=$('button',dp),sd=v=>{dp.classList.toggle('open',v);db.setAttribute('aria-expanded',v)};
bg.addEventListener('click',e=>{e.stopPropagation();so(!nav.classList.contains('open'))});db.addEventListener('click',e=>{e.stopPropagation();sd(!dp.classList.contains('open'))});
document.addEventListener('click',e=>{if(!nav.contains(e.target)){so(false);sd(false)}else if(e.target.closest('a')){so(false);sd(false)}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(dp.classList.contains('open')){sd(false);db.focus()}else if(nav.classList.contains('open')){so(false);bg.focus()}}});
})();
