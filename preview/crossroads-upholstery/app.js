(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:760px)').matches;
const bar=()=>document.documentElement.style.setProperty('--bar',$('.concept').offsetHeight+'px');bar();addEventListener('resize',bar);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

/* ---------- the chair: N pictures, position p from 0 (worn out) to 1 (new cover) */
const KEYS=window.CHAIR.stops,N=window.CHAIR.n,names=['Worn out','Bare frame','Webbing','Springs','Foam','New cover'];
const line=k=>['Webbing','Spring repair','foam replacement'].map((w,i)=>i==k?`<em>${w}</em>`:w),svc=k=>{const a=line(k).map(s=>s.replace('Webbing','webbing').replace('Spring','spring'));return `We offer ${a[0]}, ${a[1]} and ${a[2]}.`};
const text=['Do you have a beloved heirloom or a great yard sale find that needs restoring?','We take care of every piece as if it were our own.',svc(0),svc(1),svc(2),'We leave no detail unnoticed.'];
const cv=$('#chair'),cx=cv.getContext('2d'),dir=`assets/${small?'m':'d'}/`,im=Array(N);cv.width=small?480:960;cv.height=small?560:1120;
let p=0,goal=0,shown=-1,stage=-1,playing=false,raf=0,last=0;
const grip=$('.grip'),strap=$('.strap'),stops=$('.stops'),hero=$('.hero'),play=$('.play');
KEYS.forEach((k,i)=>{const b=document.createElement('button');b.type='button';b.style.left=k*100+'%';b.setAttribute('aria-label','Show: '+names[i]);b.title=names[i];b.onclick=()=>{stop();to(k)};stops.append(b)});
const idx=q=>{/* frames are spaced evenly between two stops */const F=window.CHAIR.at;let i=0;while(i<KEYS.length-2&&q>KEYS[i+1])i++;const f=clamp((q-KEYS[i])/(KEYS[i+1]-KEYS[i]),0,1);return Math.round(F[i]+f*(F[i+1]-F[i]))};
function draw(){const w=idx(p);let k=-1;for(let d=0;d<N;d++){if(im[w-d]){k=w-d;break}if(im[w+d]){k=w+d;break}}
  if(k>=0&&k!==shown){cx.drawImage(im[k],0,0,cv.width,cv.height);shown=k}
  grip.style.left=p*100+'%';let s=0;KEYS.forEach((q,i)=>{if(p>=q-.035)s=i;stops.children[i].classList.toggle('in',p>=q-.01)});
  if(p>.035&&s==0)s=-2;
  if(s!==stage){stage=s;$('#sname').textContent=s==-2?'Taking it apart':names[s];$('#stext').innerHTML=s==-2?'We love to help bring life into older furniture.':text[s];grip.setAttribute('aria-valuetext',s==-2?'Taking it apart':names[s])}
  grip.setAttribute('aria-valuenow',Math.round(p*100))}
function tick(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;
  if(playing){goal=clamp(goal+dt/10.5,0,1);p=goal;if(goal>=1)stop()}
  else p+=(goal-p)*(calm?1:1-Math.exp(-dt*13));
  if(Math.abs(goal-p)<.0006)p=goal;draw();raf=(playing||p!==goal)?requestAnimationFrame(tick):0}
const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}},to=v=>{goal=clamp(v,0,1);run()};
function stop(){if(!playing)return;playing=false;play.classList.remove('on');$('span',play).textContent='Play the rebuild'}
play.onclick=()=>{if(playing)return stop();touched=true;if(goal>.985){p=goal=0}playing=true;play.classList.add('on');$('span',play).textContent='Pause';run()};
let touched=false,d=null;
hero.addEventListener('pointerdown',e=>{const onStrap=strap.contains(e.target);if(e.button||!(onStrap||e.target.closest('.set')))return;touched=true;stop();
  const w=strap.clientWidth,r=strap.getBoundingClientRect();d={id:e.pointerId,x:e.clientX,g:goal,w,strap:onStrap,tap:onStrap&&!e.target.closest('.grip')&&!e.target.closest('.stops button')};
  if(d.tap){to((e.clientX-r.left)/w);d.g=goal}if(!e.target.closest('.stops button'))hero.setPointerCapture(e.pointerId);hero.classList.add('drag')});
hero.addEventListener('pointermove',e=>{if(d&&e.pointerId==d.id){const m=e.clientX-d.x;if(Math.abs(m)>3)to(d.g+m/(d.strap?d.w:Math.max(d.w*.8,300)))}});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>hero.addEventListener(n,()=>{d=null;hero.classList.remove('drag')}));
grip.addEventListener('keydown',e=>{const k=e.key,i=KEYS.findIndex(q=>q>goal+.004);let v;if(k=='ArrowRight'||k=='ArrowUp')v=goal+.02;else if(k=='ArrowLeft'||k=='ArrowDown')v=goal-.02;else if(k=='Home')v=0;else if(k=='End')v=1;else if(k=='PageUp')v=i<0?1:KEYS[i];else if(k=='PageDown')v=[...KEYS].reverse().find(q=>q<goal-.004)??0;else return;e.preventDefault();touched=true;stop();to(v)});
/* first picture is in the page already; then every 8th, 4th, 2nd, then the rest */
const order=[];[8,4,2,1].forEach(s=>{for(let i=0;i<N;i+=s)if(!order.includes(i))order.push(i);if(!order.includes(N-1))order.push(N-1)});
function load(){let q=0,busy=0;const next=()=>{while(busy<6&&q<order.length){const k=order[q++],g=new Image;busy++;g.onload=()=>{(g.decode?g.decode():Promise.resolve()).catch(()=>{}).then(()=>{im[k]=g;busy--;shown=-1;if(!raf)draw();next()})};g.onerror=()=>{busy--;next()};g.src=`${dir}f${String(k).padStart(2,'0')}.webp`}
    if(!busy&&q>=order.length&&!calm&&!touched&&scrollY<200)setTimeout(()=>{if(!touched){to(.07);setTimeout(()=>{if(!touched)to(0)},900)}},500)};next()}
draw();document.readyState=='complete'?load():addEventListener('load',load);

/* ---------- steel springs on a strip of webbing: press one, or run a thumb along the row */
{const c=$('#coils'),x=c.getContext('2d'),K=14,pics=[];let W,H,S=[],on=false,vis=false,ptr=null,down=false,ok=0;const web=new Image;web.src='assets/webbing.webp';
 for(let k=0;k<K;k++){const g=new Image;g.onload=()=>{ok++;if(ok==K)render()};g.src=`assets/c/c${String(k).padStart(2,'0')}.webp`;pics.push(g)}
 const size=()=>{const r=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*r;c.height=H*r;x.setTransform(r,0,0,r,0,0);const n=Math.max(4,Math.round(W/(H*.66)));S=Array.from({length:n},(_,i)=>({x:(i+.5)*W/n,y:S[i]?.y||0,v:0}));render()};
 function render(){x.clearRect(0,0,W,H);const gy=H-46;if(web.complete&&web.naturalWidth)for(let q=0;q<W;q+=230)x.drawImage(web,q,gy,230,46);x.fillStyle='#0003';x.fillRect(0,gy,W,46);if(ok<K)return;
  const h=(H-34)*1.16,w=h*.75,by=gy+27;for(const s of S){const f=clamp(1-s.y,.2,1.12),k=clamp(Math.round((1.12-f)/.92*13),0,13);x.fillStyle='#0007';x.beginPath();x.ellipse(s.x+4,by-5,w*.36,11,0,0,7);x.fill();x.drawImage(pics[k],s.x-w/2+s.v*w*.5,by-h*.852,w,h)}}
 function step(){let m=0;for(const s of S){let want=0;if(ptr){const q=Math.exp(-(((ptr.x-s.x)/(W/S.length*.6))**2));want=q*(down?.72:.34)}s.v+=(want-s.y)*(want?.17:.15)-s.v*(want?.34:.06);s.y=clamp(s.y+s.v,-.12,.8);m=Math.max(m,Math.abs(s.v),Math.abs(want-s.y))}render();on=vis&&m>.002;if(on)requestAnimationFrame(step)}
 const go=()=>{if(!on&&vis){on=true;requestAnimationFrame(step)}},pos=e=>{ptr={x:e.clientX-c.getBoundingClientRect().left};go()};
 c.addEventListener('pointerdown',e=>{down=true;pos(e)});c.addEventListener('pointermove',pos);['pointerup','pointerleave','pointercancel'].forEach(n=>c.addEventListener(n,e=>{down=false;if(n!='pointerup'||e.pointerType!='mouse')ptr=null;go()}));
 web.onload=()=>render();new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis&&!calm)S.forEach((s,i)=>setTimeout(()=>{s.v=.13;go()},i*80));vis=v;go()},{threshold:.5}).observe(c);addEventListener('resize',size);size()}

/* ---------- services: the framed picture follows the list */
{const A=$$('.list article'),box=$('.pics'),P={};A.forEach((a,i)=>{const n=a.dataset.p,g=new Image(960,640);g.alt=a.dataset.alt;g.loading='lazy';g.src=`assets/${n}.webp`;const h=g.cloneNode();box.append(g);a.prepend(h);P[n]=g});
 let now;const show=n=>{if(n==now)return;box.querySelector('.was')?.classList.remove('was');if(now){P[now].classList.remove('is');P[now].classList.add('was')}P[n].classList.add('is');now=n;$$('img',box).forEach(g=>g.setAttribute('aria-hidden',g!=P[n]))};show('residential');
 const pick=()=>{let b=A[0],m=1e9;for(const a of A){const r=a.getBoundingClientRect(),q=Math.abs(r.top+Math.min(r.height,160)/2-innerHeight*.42);if(q<m){m=q;b=a}}show(b.dataset.p)};let w=0;addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(()=>{w=0;pick()})},{passive:true});
 A.forEach(a=>a.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')show(a.dataset.p)}))}

/* ---------- what needs work? */
{const L=['Couches','Chairs','Ottomans','Headboards','Cushions','Throw pillows','Antiques','Patio furniture','Boat seats','Boat covers','Booths','Bar stools','Office seating','Exam tables','Something unusual'],box=$('.chips'),m=$('textarea'),on=new Set;let auto='';
 L.forEach(n=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed','false');b.onclick=()=>{on.has(n)?on.delete(n):on.add(n);b.setAttribute('aria-pressed',on.has(n));const t=on.size?`I would like a free quote on: ${[...on].join(', ').toLowerCase()}.`:'';m.value=m.value.startsWith(auto)?t+m.value.slice(auto.length):t+' '+m.value;auto=t};box.append(b)})}

/* ---------- menus, links that stay put, and the preview-only form */
const nav=$('#nav'),bur=$('.burger'),dd=$('.dd>button'),tog=(b,v)=>b.setAttribute('aria-expanded',v);
bur.onclick=()=>{const v=!nav.classList.contains('open');nav.classList.toggle('open',v);tog(bur,v)};dd.onclick=()=>tog(dd,dd.getAttribute('aria-expanded')!='true');
const shut=()=>{tog(dd,false);nav.classList.remove('open');tog(bur,false)};document.addEventListener('click',e=>{if(!e.target.closest('.top')||e.target.closest('nav a'))shut()});addEventListener('keydown',e=>{if(e.key=='Escape')shut()});
$('form').addEventListener('submit',e=>{e.preventDefault();$('.msg').textContent='This is a design preview. Please contact Crossroads Upholstery at (828) 337-9007.'});
})();
