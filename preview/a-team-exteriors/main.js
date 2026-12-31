(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)');
/* menu */
const nav=$('#nav'),bg=$('.burger'),menu=o=>{nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>menu(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);bg.focus()}});
/* the house: 49 drawings, 8 for each service */
const N=48,cv=$('#house'),small=matchMedia('(max-width:760px)').matches,pre=small?'m':'f';
if(small){cv.width=760;cv.height=622}
const cx=cv.getContext('2d'),fr=Array(N+1),btn=$$('.steps button'),go=$('#go');let cur=0,want=0,shown=-1,raf=0,last=0,touched=false;
const draw=()=>{let i=Math.round(cur),d=0;while(d<=N&&!(fr[i-d]||fr[i+d]))d++;const k=fr[i-d]?i-d:i+d,im=fr[k];if(im&&k!==shown){cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0,cv.width,cv.height);shown=k}};
const mark=()=>{btn.forEach((b,k)=>{const on=want>=8*(k+1);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});go.textContent=want>=N?'Take it apart':'Put it all together'};
const tick=t=>{const dt=Math.min(60,t-last);last=t;const s=dt*.0155,d=want-cur;cur=Math.abs(d)<=s?want:cur+Math.sign(d)*s;draw();raf=cur===want?0:requestAnimationFrame(tick)};
const to=w=>{want=w;mark();if(calm.matches){cur=w;draw();return}if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const load=i=>new Promise(r=>{const im=new Image();im.onload=()=>{(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(()=>{fr[i]=im;draw();r()})};im.onerror=r;im.src=`assets/${pre}${i}.webp`});
(async()=>{
  if(calm.matches){cur=want=N;mark();await load(N)}
  await load(0);await Promise.all([1,2,3,4,5,6,7,8].map(load));
  if(!touched&&!calm.matches)to(8);
  const rest=[];for(let i=9;i<=N;i++)if(!fr[i])rest.push(i);
  await Promise.all([0,1,2,3,4,5].map(async()=>{while(rest.length)await load(rest.shift())}));
})();
btn.forEach((b,k)=>b.onclick=()=>{touched=true;to(want===8*(k+1)?8*k:8*(k+1))});
go.onclick=()=>{touched=true;to(want>=N?0:N)};
let dx=null,c0=0;
cv.onpointerdown=e=>{dx=e.clientX;c0=cur;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(dx===null)return;const m=e.clientX-dx;if(Math.abs(m)<4&&!cv.drag)return;cv.drag=touched=true;cancelAnimationFrame(raf);raf=0;want=cur=Math.max(0,Math.min(N,c0+m/cv.clientWidth*N*1.3));draw();mark()};
const end=()=>{if(dx===null)return;dx=null;if(cv.drag){cv.drag=false;to(Math.round(cur/8)*8)}};cv.onpointerup=end;cv.onpointercancel=end;
mark();
/* before and after, turned like boards from the bottom up, the way siding goes on */
const J={navy:['New siding and shutters','gray siding, brown roof, iron porch posts','dark blue-gray siding, blue shutters, white porch columns and a red door'],yellow:['New roof, siding, windows, gutters','dark yellow house with green trim','pale yellow siding, dark roof and white trim'],gray:['New roof, siding, windows, gutters, chimney removal','pink-tan house with a red roof and a chimney','blue-gray siding, dark roof, no chimney'],porch:['New roof and rustic porch columns','white house with thin white porch posts','dark new roof and wood porch columns with braces'],ranch:['New roof, siding, shutters, and windows','low white house with red shutters behind two trees','cream siding, new windows and red shutters'],metal:['New metal roof','brick house with a brown shingle roof','the same brick house with a white metal roof']};
const box=$('.slats'),still=$('#still'),tag=$('#tag'),cap=$('#cap'),turn=$('#turn'),jb=$$('.jobs button'),M=12;let job='navy',after=false,busy=0;
for(let i=0;i<M;i++){const s=document.createElement('i');s.innerHTML='<span></span><span></span>';$$('span',s).forEach(x=>x.style.backgroundPosition=`0 ${i/(M-1)*100}%`);box.append(s)}
const src=(j,a)=>`assets/${j}-${a?'a':'b'}.webp`,get=u=>{const i=new Image();i.src=u;return i.decode().catch(()=>{})};
const lab=()=>tag.textContent=after?'After':'Before',say=()=>{cap.textContent=J[job][0];turn.textContent=after?'Turn them back':'Turn the boards';still.alt=(after?'After: ':'Before: ')+J[job][after?2:1];jb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.j===job))};
const flip=async(j,a)=>{const id=++busy,from=still.getAttribute('src'),u=src(j,a);job=j;after=a;await get(u);if(id!==busy)return;
  if(calm.matches||!box.animate){still.src=u;say();lab();return}
  $$('i',box).forEach(s=>{s.children[0].style.backgroundImage=`url(${from})`;s.children[1].style.backgroundImage=`url(${u})`});box.classList.add('run');say();
  await Promise.all($$('i',box).map((s,i)=>{s.getAnimations().forEach(x=>x.cancel());return s.animate([{transform:'perspective(900px) rotateX(0)'},{transform:'perspective(900px) rotateX(-180deg)'}],{duration:620,delay:(M-1-i)*75,easing:'cubic-bezier(.3,.1,.2,1)',fill:'both'}).finished.catch(()=>{})}));
  if(id!==busy)return;still.src=u;lab();await still.decode().catch(()=>{});if(id===busy)box.classList.remove('run')};
let seen=false;const eye=new IntersectionObserver(e=>{if(e[0].isIntersecting){eye.disconnect();if(!seen&&!calm.matches)setTimeout(()=>{if(!seen){seen=true;flip('navy',true)}},900)}},{threshold:.75});eye.observe($('.pic'));
turn.onclick=()=>{seen=true;flip(job,!after)};
jb.forEach(b=>b.onclick=async()=>{seen=true;const j=b.dataset.j;if(j===job){flip(j,!after);return}busy++;box.classList.remove('run');job=j;after=false;const u=src(j,false),id=busy;await get(u);if(id!==busy)return;still.src=u;say();lab();const r=$('#flip').getBoundingClientRect();if(r.top<60||r.top>innerHeight*.5)$('#flip').scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'});setTimeout(()=>{if(id===busy)flip(j,true)},calm.matches?900:750)});
/* form is for show only */
$('#form').onsubmit=e=>{e.preventDefault();$('.note').hidden=false};
})();
