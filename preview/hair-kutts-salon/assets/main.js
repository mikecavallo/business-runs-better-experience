(function(){
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)');
/* menu */
const nav=$('#menu'),bg=$('.burger');
bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
nav.addEventListener('click',e=>{if(e.target.hash){nav.classList.remove('open');bg.setAttribute('aria-expanded',false)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){bg.click();bg.focus()}});

/* scene fit: the window fills the space; on narrow screens the lit pane fills it */
const scene=$('#scene'),stage=$('#stage'),grab=$('#grab'),hint=$('#hint');let S=1;const tall=matchMedia('(max-width:1100px) and (orientation:portrait)');
function fit(){
  const w=scene.clientWidth,h=scene.clientHeight;let x,y;
  if(tall.matches){S=Math.max(w/900,Math.min(w/676,h/735));x=Math.min(0,Math.max(w-1466*S,w/2-1130*S));y=Math.min(0,Math.max(h-928*S,h-778*S))}
  else{S=Math.max(w/1466,h/928);x=w-1466*S;y=Math.min(0,Math.max(h-928*S,(h-928*S)*.42))}
  stage.style.transform='translate('+x+'px,'+y+'px) scale('+S+')';
  const g=grab.style;g.left=x+850*S+'px';g.top=y+320*S+'px';g.width=480*S+'px';g.height=440*S+'px';
  hint.style.left=x+1080*S+'px';hint.style.top=Math.min(h-40,y+726*S)+'px';
}
fit();addEventListener('resize',fit);

/* the chair: 81 pictures of one turn, driven by a weighted spring */
const N=81,P=16,cv=$('#chair'),c=cv.getContext('2d'),im=[],ok=[];
const T=['Experience a fresh, tailored cut that suits your style and personality at Hair Kutts Salon.',
'From subtle shades to bold hues, our skilled colorists deliver stunning results that enhance your natural beauty.',
'We offer full services such as Hair Cuts, Color, and Highlights.',
'Whether it’s a new hair color, perm or foil highlights, Hair Kutts’ stylists are up to date on today’s salon techniques to create a new you!',
'Our staff also specializes in hair straightening and waxing, and we will give you all of the attention you deserve.',
'Hair Kutts Salon has experienced hairdressers and stylists who are eager to help you achieve the look that you desire.'];
const B=[...document.querySelectorAll('#stops button')],nm=$('#sname'),tx=$('#stext');
let pos=0,vel=0,goal=0,drag=null,stop=0,shown=-1,raf=0,last=0,touched=false;
function draw(){
  let f=Math.max(0,Math.min(N-1,Math.round(pos)));
  if(!ok[f]){let b=-1;for(let d=1;d<N;d++){if(ok[f-d]){b=f-d;break}if(ok[f+d]){b=f+d;break}}if(b<0)return;f=b}
  if(f!==shown){c.drawImage(im[f],0,0,600,600);shown=f}
}
function step(t){
  const dt=Math.min(.034,(t-last)/1000||.016);last=t;
  if(!drag){vel+=((goal-pos)*46-vel*9.5)*dt;pos+=vel*dt;
    if(Math.abs(goal-pos)<.25&&Math.abs(vel)<1.5){pos=goal;vel=0;draw();raf=0;return}}
  draw();raf=requestAnimationFrame(step);
}
function run(){if(!raf){last=performance.now();raf=requestAnimationFrame(step)}}
function name(i,quiet){
  if(i===stop&&!quiet)return;stop=i;
  B.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  nm.textContent=B[i].textContent;tx.textContent=T[i];
  grab.setAttribute('aria-valuenow',i+1);grab.setAttribute('aria-valuetext',B[i].textContent);
  for(const e of [nm,tx]){e.classList.remove('swap');void e.offsetWidth;e.classList.add('swap')}
  const s=$('#stops');if(s.scrollWidth>s.clientWidth)s.scrollTo({left:B[i].offsetLeft-s.offsetLeft-16,behavior:calm.matches?'auto':'smooth'});
}
function go(i){i=Math.max(0,Math.min(5,i));mine();goal=i*P;name(i);if(calm.matches){pos=goal;vel=0;draw()}else run()}
function mine(){touched=true;hint.classList.add('gone')}
B.forEach((b,i)=>b.onclick=()=>go(i));
grab.addEventListener('keydown',e=>{const k={ArrowRight:stop+1,ArrowUp:stop+1,ArrowLeft:stop-1,ArrowDown:stop-1,Home:0,End:5}[e.key];if(k!==undefined){e.preventDefault();go(k)}});
grab.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,p:pos,t:e.timeStamp,lx:e.clientX,v:0};vel=0;grab.setPointerCapture(e.pointerId);grab.classList.add('on')});
grab.addEventListener('pointermove',e=>{if(!drag)return;const w=grab.clientWidth,dx=e.clientX-drag.x;
  if(Math.abs(dx)>4)mine();
  const dt=Math.max(1,e.timeStamp-drag.t);drag.v=.6*drag.v+.4*(drag.lx-e.clientX)/w*80/dt*1000;drag.t=e.timeStamp;drag.lx=e.clientX;
  let p=drag.p-dx/w*80;if(p<0)p*=.25;if(p>80)p=80+(p-80)*.25;pos=p;name(Math.max(0,Math.min(5,Math.round(pos/P))));run()});
function end(){if(!drag)return;const v=Math.max(-120,Math.min(120,drag.v));drag=null;grab.classList.remove('on');vel=v;
  const i=Math.max(0,Math.min(5,Math.round((pos+v*.16)/P)));goal=i*P;name(i);if(calm.matches){pos=goal;vel=0;draw()}else run()}
grab.addEventListener('pointerup',end);grab.addEventListener('pointercancel',end);

/* load the six stops first, then fill the turn in between */
const order=[];for(const s of [16,8,4,2,1])for(let i=0;i<N;i+=s)if(!order.includes(i))order.push(i);
let q=0;function load(){if(q>=N)return;const i=order[q++],m=new Image();m.onload=()=>{(m.decode?m.decode():Promise.resolve()).catch(()=>{}).then(()=>{ok[i]=1;if(i===0||Math.abs(i-pos)<9){shown=-1;draw()}if(i===order[40])hello();load()})};m.onerror=load;m.src='assets/turn/'+String(i).padStart(2,'0')+'.webp';im[i]=m}
for(let k=0;k<5;k++)load();
/* one small greeting turn, so people see that it moves */
function hello(){if(touched||calm.matches||scrollY>200)return;goal=18;run();setTimeout(()=>{if(!touched){goal=0;run()}},900)}

/* lamps: press one to light its photo; on phones the one in the middle lights itself */
const bays=[...document.querySelectorAll('.bay')],row=$('#bays'),narrow=matchMedia('(max-width:760px)');
function light(i){bays.forEach((b,j)=>{b.classList.toggle('lit',j===i);b.firstElementChild.setAttribute('aria-pressed',j===i)})}
function center(i,how){const b=bays[i];row.scrollTo({left:b.offsetLeft-(row.clientWidth-b.offsetWidth)/2,behavior:how})}
bays.forEach((b,i)=>b.firstElementChild.onclick=()=>{light(i);if(narrow.matches)center(i,calm.matches?'auto':'smooth')});
row.addEventListener('scroll',()=>{if(!narrow.matches)return;const m=row.scrollLeft+row.clientWidth/2;let k=0,d=1e9;bays.forEach((b,i)=>{const q=Math.abs(b.offsetLeft+b.offsetWidth/2-m);if(q<d){d=q;k=i}});if(!bays[k].classList.contains('lit'))light(k)},{passive:true});
if(narrow.matches){center(2,'auto');addEventListener('load',()=>{if(row.scrollLeft<9||!touched)center(2,'auto')},{once:true})}

/* window shades */
document.querySelectorAll('.shade').forEach(s=>s.onclick=()=>{const o=s.getAttribute('aria-expanded')!=='true';s.setAttribute('aria-expanded',o);s.setAttribute('aria-label',s.getAttribute('aria-label').replace(/^\w+/,o?'Lower':'Raise'))});

$('#form').addEventListener('submit',e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Hair Kutts Salon at (336) 869-5888.'});
})();
