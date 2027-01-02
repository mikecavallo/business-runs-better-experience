(()=>{
const $=(s,r=document)=>r.querySelector(s),hero=$('.hero'),scene=$('.scene'),cv=$('.dough'),cx=cv.getContext('2d'),fire=$('.fire'),fq=fire.getContext('2d'),say=$('.say'),land0=$('.land'),pieT=$('.pie'),fx=$('.fx'),fc=fx.getContext('2d'),hand=$('.hand'),glow=$('.glow'),note=$('.note'),btn=[...document.querySelectorAll('.sizes button')];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:900px)');
let V,M,box={k:1,x:0,y:0},im={};const RES=1.5;
// where things are in the plate, as fractions: fire, counter point under the dough
const SPOT={d:{fire:[.70,.27,.30],hit:[.705,.80],focus:.72},m:{fire:[.5,.51,.95],hit:[.5,.83],focus:.5}};
const SEQ={a:18,h10_:16,g:10,h14_:16,l10_:12,l14_:12};
function load(n){return im[n]||(im[n]=new Promise(r=>{const i=new Image;i.onload=()=>{i.decode?i.decode().then(()=>{im[n].img=i;r(i)},()=>{im[n].img=i;r(i)}):(im[n].img=i,r(i))};i.onerror=()=>r(null);i.src='assets/'+V+'/'+n+'.webp'}))}
function setup(){
  const v=small.matches?'m':'d';if(v!==V){V=v;M=HERO[v];im={};cv.width=M.pw*RES;cv.height=M.ph*RES;fire.width=M.f[2];fire.height=M.f[3];start()}
  const W=hero.clientWidth,H=hero.clientHeight,s=SPOT[V];let k,x,y;
  if(V==='d'){k=Math.max(W/M.w,H/M.h);x=Math.min(0,Math.max(W-M.w*k,W*s.focus-M.w*s.focus*k));y=(H-M.h*k)*.75}
  else{const phone=W<=520||H>W;k=phone?W/M.w:Math.min(W*.56/M.w,H/800);x=phone?0:W-M.w*k;y=H-M.h*k-84;
    hero.classList.remove('short');if(phone&&y+M.h*k*.437<say.offsetTop+say.offsetHeight)hero.classList.add('short')}
  box={k,x,y,W,H};scene.classList.toggle('thin',V==='m'&&M.w*k<W-2);scene.style.cssText=`width:${M.w}px;height:${M.h}px;transform:translate(${x}px,${y}px) scale(${k})`;
  cv.style.cssText=`left:${M.x}px;top:${M.y}px;width:${M.pw}px;height:${M.ph}px`;
  fire.style.cssText=`left:${M.f[0]}px;top:${M.f[1]}px;width:${M.f[2]}px;height:${M.f[3]}px`;
  const f=s.fire;glow.style.cssText=`left:${(f[0]-f[2]/2)*M.w}px;top:${f[1]*M.h-f[2]*M.w/2}px;width:${f[2]*M.w}px;height:${f[2]*M.w}px`;
  const r=Math.min(2,devicePixelRatio||1);fx.width=W*r;fx.height=H*r;fc.setTransform(r,0,0,r,0,0)}
const put=(i,a=1)=>{cx.globalAlpha=a;cx.drawImage(i,0,0,cv.width,cv.height);cx.globalAlpha=1};
function paint(i){cx.clearRect(0,0,cv.width,cv.height);put(i)}
// three layers of flame that lean, stretch and drift on their own, drawn in rows two pixels high
function flames(t){const w=M.f[2],h=M.f[3],q=t/1000;fq.clearRect(0,0,w,h);for(let n=0;n<3;n++){const p=im['f'+n]&&im['f'+n].img;if(!p)continue;if(calm){fq.drawImage(p,0,0);continue}
    const st=1+.075*Math.sin(q*(3.1+n*.9)+n*2)+.045*Math.sin(q*(7.3-n)+n);fq.globalAlpha=.88+.12*Math.sin(q*(5.2+n*1.7)+n*3);
    for(let y=0;y<h;y+=2){const sy=h-(h-y)/st;if(sy<0||sy>h-2)continue;const up=1-y/h,dx=w*(.030*Math.sin(q*(2.6+n*.7)+up*4.2+n*2.1)+.014*Math.sin(q*6.1+up*9-n))*Math.pow(up,1.25);fq.drawImage(p,0,Math.round(sy),w,2,Math.round(dx),y,w,2)}}fq.globalAlpha=1}
let cook=0,size0=0;
let at=['a',0],goal='a0',acc=0,vel=0,drag=false,turn=0,ready=false,seen=true,last=0,kick=0;
const name=()=>at[0]+at[1];
// sauce, then toppings, then the bake: each state grows or fades over the last
const pie=k=>{const p=im['p'+size0+'_'+k];return p&&p.img},E=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};let tmp;
function bake(t){const a=pie('s'),b=pie('t'),c=pie('b'),raw=im['l'+size0+'_11'].img;if(!a||!b||!c)return false;const w=cv.width,h=cv.height;
  if(t>=3.1){paint(c);return true}
  if(t<1){paint(raw);tmp=tmp||document.createElement('canvas');tmp.width=w;tmp.height=h;const g=tmp.getContext('2d'),s=SPOT[V].hit,x=(s[0]*M.w-M.x)*RES,y=(s[1]*M.h-M.y)*RES,R=Math.max(1,E(t)*w*.62);g.drawImage(a,0,0,w,h);g.globalCompositeOperation='destination-in';g.setTransform(1,0,0,.46,x,y);const q=g.createRadialGradient(0,0,R*.82,0,0,R);q.addColorStop(0,'#000');q.addColorStop(1,'transparent');g.fillStyle=q;g.fillRect(-2*w,-4*h,4*w,8*h);cx.drawImage(tmp,0,0)}
  else if(t<1.9){paint(a);put(b,E((t-1)/.75))}else{paint(b);put(c,E((t-2)/.8))}
  return true}
function show(){const p=im[name()];if(p&&p.img)paint(p.img)}
// one step through the filmstrip toward the goal
function step(dir){let [s,i]=at;const g=goal;
  if(s==='a'){if(g==='a0')return false;i<17?at=['a',i+1]:at=['h10_',0]}
  else if(s==='h10_'){if(i===0&&g==='l10')at=['l10_',0];else if(i===0&&(g==='h14'||g==='l14'))at=['g',0];else at=[s,(i+(g==='h10'?dir:1)+16)%16]}
  else if(s==='g'){if(g==='h14'||g==='l14')at=i<9?['g',i+1]:['h14_',0];else at=i>0?['g',i-1]:['h10_',0]}
  else if(s==='h14_'){if(i===0&&g==='l14')at=['l14_',0];else if(i===0&&(g==='h10'||g==='l10'))at=['g',9];else at=[s,(i+(g==='h14'?dir:1)+16)%16]}
  else{const me=s.slice(0,3);if(g===me){if(i>=11){if(!cook){cook=.001;size0=+me.slice(1)}return false}at=[s,i+1];if(i+1===5)thud(s==='l14_')}else if(cook){cook=0;done(0);puff(...pt(SPOT[V].hit),60,150,60,90);return true}else at=i>0?[s,i-1]:[me==='l10'?'h10_':'h14_',0]}
  return true}
function size(n,say){btn.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.s===String(n))));if(say&&n)note.textContent='Landing a '+n+' inch pizza'}
function land(n){goal='l'+n;size(n,true);vel=0;if(calm){size0=n;load('p'+n+'_b').then(i=>{paint(i);done(n)})}}
function toss(n){goal='h'+n;size(0)}
// flour
let P=[],flip=false;const R=Math.random;
function rain(){const[x,y]=pt(SPOT[V].hit),w=(size0===14?.17:.115)*(V==='d'?M.w:M.w*2.3)*box.k;for(let i=0;i<90;i++){const a=R()*6.283,q=Math.sqrt(R());P.push({x:x+Math.cos(a)*w*q,y:y+Math.sin(a)*w*.4*q-60-R()*130,u:0,v:170+R()*120,l:1,d:1.5+R()*.5,r:1+R()*1.3})}}
function steam(){const[x,y]=pt(SPOT[V].hit),w=(size0===14?.15:.10)*(V==='d'?M.w:M.w*2.3)*box.k;P.push({x:x+(R()*2-1)*w,y:y-10-R()*24,u:R()*16-8,v:-38-R()*22,l:1,d:.42,r:20+R()*16,s:1})}
// the finished pizza gets its name, price and what to do next
function done(n){land0.classList.toggle('done',!!n);if(!n)return;const p=n===14?'$17':'$12';$('.pie b').textContent='Rustica, '+n+'″, '+p;$('.seemenu i').textContent=n+'″';note.textContent=`Rustica, ${n} inch, ${p}. Pepperoni, mozzarella, tomato sauce, fresh basil.`;document.dispatchEvent(new CustomEvent('size',{detail:n}))}
function puff(x,y,n,sp,up,w){for(let i=0;i<n&&P.length<420;i++){const a=R()*6.283,v=sp*(.35+R()),q=.99+R()*.14,c=R()<.42;P.push({x:x+Math.cos(a)*w*q,y:y+Math.sin(a)*w*.36*q,u:Math.cos(a)*v,v:Math.sin(a)*v*.35-up*R(),l:1,d:c?.7+R()*.6:.6+R()*.9,r:c?14+R()*30:.5+R()*1.1})}}
function pt(f){return[box.x+f[0]*M.w*box.k,box.y+f[1]*M.h*box.k]}
function thud(big){kick=1;if(calm)return;const[x,y]=pt(SPOT[V].hit),w=(big?.19:.135)*(V==='d'?M.w:M.w*2.3)*box.k;puff(x,y,big?190:130,big?250:190,big?120:80,w)}
function flour(dt,t){fc.clearRect(0,0,box.W,box.H);if(at[0][0]==='h'||at[0]==='g'){const[x,y]=pt(SPOT[V].hit),q=(1.2+Math.abs(vel)*.12);if(R()<dt*26*q){const a=R()*6.283,w=.14*(V==='d'?M.w:M.w*2.3)*box.k;P.push({x:x+Math.cos(a)*w,y:y-box.H*.20+Math.sin(a)*w*.5,u:-Math.sin(a)*90*q,v:Math.cos(a)*40*q-15,l:1,d:.6+R()*.5,r:.7+R()*1.7})}}
  P=P.filter(p=>p.l>0);for(const p of P){p.l-=dt*p.d;p.x+=p.u*dt;p.y+=p.v*dt;p.u*=1-1.9*dt;p.v=p.v*(1-1.4*dt)+(p.s?-10:p.r>4?6:95)*dt;const o=Math.max(0,p.l);if(p.r>4){const r=p.r*(2.1-o),g=fc.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,`rgba(255,240,215,${(p.s?.075*Math.min(1,(1-o)*5):.20)*o})`);g.addColorStop(1,'rgba(255,240,215,0)');fc.fillStyle=g;fc.fillRect(p.x-r,p.y-r,2*r,2*r)}else{fc.fillStyle=`rgba(255,244,224,${.85*o})`;fc.beginPath();fc.arc(p.x,p.y,p.r,0,7);fc.fill()}}}
function tick(t){requestAnimationFrame(tick);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!seen||!ready||document.hidden)return;
  const loop=at[0][0]==='h'&&goal===at[0].slice(0,3);let f=loop?Math.max(19,Math.min(46,19+Math.abs(vel))):at[0][0]==='l'?(goal===at[0].slice(0,3)?25:44):at[0]==='a'?20:30;
  if(loop&&drag)f=Math.min(46,Math.abs(vel)*1.2);if(!drag)vel*=1-1.3*dt;
  acc+=f*dt;let moved=false;while(acc>=1){acc--;if(step(vel<0?-1:1))moved=true}
  if(moved)show();if(cook&&cook<3.2){const was=cook;cook+=dt;if(!bake(cook))cook=was;else if(was<1.05&&cook>=1.05)rain();if(cook>=2.9&&was<2.9)done(size0)}
  if((flip=!flip))flames(t);if(cook>2.2&&R()<dt*5)steam();
  const heat=cook>1.7&&cook<3.3?Math.sin((cook-1.7)/1.6*3.14):0;glow.style.opacity=heat*.55+.30+.10*Math.sin(t/170)+.07*Math.sin(t/67+1)+.05*Math.sin(t/331);
  if(kick>.01){kick*=1-9*dt;scene.style.transform=`translate(${box.x}px,${box.y+Math.sin(kick*9)*4*kick}px) scale(${box.k})`}
  flour(dt,t)}
// dragging spins it; enough spin stretches it from 10 to 14 inches
let px=0,pt0=0;
hand.addEventListener('pointerdown',e=>{if(calm||!ready)return;drag=true;px=e.clientX;pt0=e.timeStamp;turn=0;hand.classList.add('on');hand.setPointerCapture(e.pointerId);if(at[0][0]==='l')toss(goal==='l14'?14:10);else if(goal==='a0')toss(10);else if(goal[0]==='l')goal='h'+goal.slice(1)});
hand.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-px,d=Math.max(8,e.timeStamp-pt0);px=e.clientX;pt0=e.timeStamp;vel=vel*.7+.3*(dx/d*26);turn+=Math.abs(dx);if(turn>Math.min(420,box.W*.75)&&goal==='h10')toss(14)});
const up=()=>{drag=false;hand.classList.remove('on')};hand.addEventListener('pointerup',up);hand.addEventListener('pointercancel',up);
btn.forEach(b=>b.addEventListener('click',()=>{const n=+b.dataset.s;if(goal==='l'+n&&!calm)return;land(n)}));
$('.again').addEventListener('click',()=>{if(calm){done(0);size(0);at=['h14_',0];show();return}toss(size0||14)});
// menu prices follow the size you landed
const menu=$('#menu'),sw=[...document.querySelectorAll('.sw button')];const pick=n=>{menu.dataset.size=n;sw.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.z===+n)))};sw.forEach(b=>b.addEventListener('click',()=>pick(b.dataset.z)));document.addEventListener('size',e=>pick(e.detail));
const row=$('.row');let rx=null,rs=0;row.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){rx=e.clientX;rs=row.scrollLeft;row.classList.add('on');row.setPointerCapture(e.pointerId)}});row.addEventListener('pointermove',e=>{if(rx!==null)row.scrollLeft=rs-(e.clientX-rx)});for(const k of['pointerup','pointercancel'])row.addEventListener(k,()=>{rx=null;row.classList.remove('on')});
document.querySelectorAll('.ar button').forEach(b=>b.addEventListener('click',()=>row.scrollBy({left:b.dataset.go*innerWidth*.6,behavior:calm?'auto':'smooth'})));
const cf=$('#cf');cf.addEventListener('submit',e=>{e.preventDefault();const bad=[...cf.elements].find(x=>x.willValidate&&!x.checkValidity()),m=$('.msg',cf);if(bad){m.textContent=bad.name==='e'?'Please enter your email address.':'Please enter your name.';bad.focus()}else m.textContent='This is a preview, so nothing was sent. Please call 828-298-7224.'});
const bg=$('.burger'),nav=$('#nav');bg.addEventListener('click',()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});nav.addEventListener('click',()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded',false)});
document.addEventListener('click',e=>{const a=e.target.closest('[data-stay]');if(a)e.preventDefault()});
async function start(){const v=V;ready=false;at=calm?['h14_',0]:['a',0];goal=calm?'h14':'a0';await load(name());if(v!==V)return;show();await Promise.all(['f0','f1','f2'].map(load));flames(0);if(calm)return;
  const all=[];for(const s of['a','h10_','g','h14_','l10_','l14_'])for(let i=0;i<SEQ[s];i++)all.push(s+i);
  await Promise.all(all.slice(0,34).map(load));if(v!==V)return;const rest=Promise.all(all.slice(34).map(load));await rest;if(v!==V)return;ready=true;['p14_s','p14_t','p14_b','p10_s','p10_t','p10_b'].reduce((a,n)=>a.then(()=>v===V&&load(n)),Promise.resolve());setTimeout(()=>{if(goal==='a0')toss(10)},500)}
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(hero);addEventListener('resize',setup);small.addEventListener('change',setup);setup();requestAnimationFrame(tick);
window.__p={go:(s,i)=>{at=[s,i];goal=s[0]==='a'?'a0':s.slice(0,3);ready=false;return load(name()).then(show)},state:()=>[at,goal,ready,P.length,cook],pizza:async n=>{ready=false;await load('p'+n+'_b');size0=n;paint(im['p'+n+'_b'].img);size(n);done(n)}};
})();
