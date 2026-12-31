const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const nav=$('#nav'),mb=$('.menu');mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=e=>{if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded',false)}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){mb.click();mb.focus()}});

/* The camper: each step is a strip of frames drawn over the still picture */
const scene=$('#scene'),cv=$('#cv'),cx=cv.getContext('2d'),base=$('#base'),night=$('#night'),spot=$('#spot'),st=$('#st'),li=$$('#steps li');
const calm=matchMedia('(prefers-reduced-motion:reduce)'),tall=matchMedia('(max-aspect-ratio:4/5)');
const SAY=['Wheels chocked. Next, drop the stabilizers.','Stabilizers down. Next, put down the step.','Step down. Next, roll out the awning.','Awning out. Last one, plug in the power.','All set up. Lights on.'];
let V,D,sheets=[],at=0,goal=0,f=0,busy=false,k=1,ox=0,oy=0;
const load=s=>new Promise(r=>{const i=new Image();i.onload=()=>i.decode?i.decode().then(()=>r(i),()=>r(i)):r(i);i.onerror=()=>r(null);i.src=s});
function view(){V=tall.matches?'m':'w';D=SCENE[V];sheets=D.steps.map((s,i)=>load(`assets/${V}-s${i}.webp`));night.removeAttribute('src');night.src=`assets/${V}-night.webp`;cv.width=D.w;cv.height=D.h;paint();fit()}
/* the camper stays below the text; the picture is wide enough to crop its sides */
const say=$('.say'),txt=$('.say p'),head=$('.say h1');
function fit(){const w=scene.clientWidth,h=scene.clientHeight,c=D.span,y=scene.getBoundingClientRect().top;
 const low=Math.max(txt.getBoundingClientRect().bottom,head.getBoundingClientRect().bottom)-y+12;
 k=Math.max(w/D.w,Math.min((h-low)/(D.h-D.top),w/(c[1]-c[0])*(V==='m'?1.04:1)));
 const W=D.w*k,H=D.h*k;ox=Math.min(0,Math.max(w-W,w/2-(c[0]+c[1])/2*k));oy=h-H;
 for(const e of [base,cv,night]){e.style.left=ox+'px';e.style.top=oy+'px';e.style.width=W+'px';e.style.height=H+'px'}place()}
function place(){const s=D.steps[at];if(!s||busy){spot.classList.add('off');return}spot.classList.remove('off');spot.style.left=ox+s.spot[0]*k+'px';spot.style.top=oy+s.spot[1]*k+'px'}
const got=[];
function cell(i,n){const s=D.steps[i],im=got[V+i];if(!im)return;const b=s.box;cx.clearRect(b[0],b[1],b[2],b[3]);for(let j=0;j<i;j++)over(j,b);cx.drawImage(im,(n%s.cols)*b[2],(n/s.cols|0)*b[3],b[2],b[3],b[0],b[1],b[2],b[3])}
function over(j,b){const s=D.steps[j],im=got[V+j],q=s.box,n=s.n-1;if(!im)return;cx.save();cx.beginPath();cx.rect(b[0],b[1],b[2],b[3]);cx.clip();cx.drawImage(im,(n%s.cols)*q[2],(n/s.cols|0)*q[3],q[2],q[3],q[0],q[1],q[2],q[3]);cx.restore()}
async function paint(){cx.clearRect(0,0,cv.width,cv.height);for(let i=0;i<at;i++){got[V+i]=await sheets[i];cell(i,D.steps[i].n-1)}}
function marks(){li.forEach((l,i)=>{l.className=i<at?'done':i===at?'next':'';l.firstChild.setAttribute('aria-pressed',i<at)})}
function tell(){if(at===5){st.innerHTML='All set up. Lights on. <button type="button" id="again">Pack it up</button>';$('#again').onclick=()=>go(0)}else st.textContent=at?SAY[at-1]:'Tap a step or the glowing spot.'}
const wait=ms=>new Promise(r=>setTimeout(r,ms)),tick=()=>new Promise(requestAnimationFrame);
async function go(n){goal=n;if(busy)return;busy=true;place();
 while(at!==goal){const up=goal>at,i=up?at:at-1,s=D.steps[i],v=V;
  if(!up&&i===4&&scene.classList.contains('lit')){scene.classList.remove('lit');if(!calm.matches)await wait(500)}
  got[V+i]=await sheets[i];if(v!==V)continue;
  const quick=calm.matches,dur=(up?1:.45)*s.ms;let t0=performance.now(),last=-1;
  if(!quick)for(;;){const p=Math.min(1,(performance.now()-t0)/dur),m=Math.round((up?p:1-p)*(s.n-1));if(v!==V)break;if(m!==last){cell(i,m);last=m}if(p===1)break;await tick()}
  if(v!==V)continue;
  at+=up?1:-1;if(up)cell(i,s.n-1);else{const b=s.box;cx.clearRect(b[0],b[1],b[2],b[3]);for(let j=0;j<i;j++)over(j,b)}
  marks();if(at===5){scene.classList.add('lit')}tell();if(up&&at!==goal&&!quick)await wait(140)}
 busy=false;place()}
li.forEach((l,i)=>l.firstChild.onclick=()=>go(i<at&&!busy?i:i+1));
spot.onclick=()=>go(at+1);
scene.onclick=e=>{if(e.target===spot||spot.contains(e.target)||busy)return};
addEventListener('resize',()=>{if((tall.matches?'m':'w')!==V)view();else fit()});
marks();view();document.fonts&&document.fonts.ready.then(fit);

/* inventory */
const list=$('#units'),us=$$('.u'),price=u=>+u.querySelector('.p').textContent.replace(/\D/g,'');let kind='',low=false;
function show(){(low?[...us].sort((a,b)=>price(a)-price(b)):us).forEach(u=>{list.append(u);u.hidden=!!kind&&u.dataset.t!==kind});list.classList.toggle('sorted',low||!!kind);const n=us.filter(u=>!u.hidden).length;$('#cnt').textContent=n+(n===1?' unit':' units')+' shown'}
$$('.filt [data-f]').forEach(b=>b.onclick=()=>{kind=b.dataset.f;$$('.filt [data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));show()});
$('#cheap').onclick=e=>{low=!low;e.target.setAttribute('aria-pressed',low);show()};
$$('.ask').forEach(a=>a.onclick=()=>{const m=$('#message');if(!m.value||m.dataset.auto===m.value){m.value=m.dataset.auto=`I'd like to know more about the ${a.dataset.n}.`}});
$('#f').onsubmit=e=>{e.preventDefault();$('#msg').textContent='This is a design preview, so nothing was sent. Please call Horizon RV Center at 252-566-5004.'};
