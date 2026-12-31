(()=>{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const bg=$('.burger'),mn=$('#menu'),mt=o=>{bg.setAttribute('aria-expanded',o);mn.classList.toggle('open',o)};bg.addEventListener('click',()=>mt(bg.getAttribute('aria-expanded')!='true'));mn.addEventListener('click',()=>mt(false));addEventListener('keydown',e=>{if(e.key=='Escape')mt(false)});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- the tire change ---------- */
const st=$('.stage'),truck=$('.truck'),cv=$('.parts'),c=cv.getContext('2d'),dawn=$('.dawn'),behind=$('.behind'),run=$('.run'),lab=$('span',run),bar=$('i',run),say=$('.say'),grab=$('.grab');
const N=10,BC=.1425,R=.52,A=k=>2*Math.PI*k/N,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=t=>t*t*(3-2*t),out=t=>1-(1-t)**3;
const IM={};let ready=false;
const names=['wheel','blown','hub','gun','rollw','rollb','nut'];
const load=n=>new Promise(r=>{const i=new Image;i.onload=()=>{(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(r)};i.onerror=r;i.src='assets/'+n+'.webp';IM[n]=i});
let W,H,k,ax,ay,dpr;
function size(){const r=st.getBoundingClientRect(),g=grab.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;k=g.width/1.04;ax=g.left-r.left+.52*k;ay=g.top-r.top+.55*k;draw()}
// X along the road, o out from the truck, z up; parallel view, same angles as the drawing
const P=(X,o,z)=>[ax+k*(X*.8988+o*.4384),ay-k*(X*.0534-o*.1095+z*.9925)];
const S={ph:'off',t:0,n:Array(N).fill(0),tg:Array(N).fill(0),hold:false,auto:false,next:0,cur:2,gx:0,gy:0,X:0,run:0,shake:0};
const seat=i=>[BC*Math.sin(A(i)),-.092,BC*Math.cos(A(i))];
const rest=i=>[-.62+.135*i+.05*Math.sin(i*4),.62+.16*Math.sin(i*2.3),-.505];
function spr(im,x,y,m){c.drawImage(im,x-m*k/2,y-m*k/2,m*k,m*k)}
function cell(im,n,cols,x,y,m){const s=im.width/cols;c.drawImage(im,(n%cols)*s,(n/cols|0)*s,s,s,x-m*k/2,y-m*k/2,m*k,m*k)}
function shade(X,o,a){const p=P(X,o-.12,-.52);c.save();c.translate(p[0],p[1]);c.scale(1,.13);const g=c.createRadialGradient(0,0,0,0,0,.5*k);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,.5*k,0,7);c.fill();c.restore()}
function good(X,o,deg){const p=P(X,o,0);if(p[0]<-k||p[0]>W+k)return;shade(X,o,.75);const m=((deg%36)+36)%36;if(m<.5||m>35.5)spr(IM.wheel,p[0],p[1],1.3);else cell(IM.rollw,Math.floor(m/3)%12,4,p[0],p[1],1.3)}
function bad(X,o,deg){const p=P(X,o,0);if(p[0]<-k||p[0]>W+k)return;shade(X,o,.75);const m=((-deg%360)+360)%360;if(m<1)spr(IM.blown,p[0],p[1],1.7);else cell(IM.rollb,Math.round(m/15)%24,6,p[0],p[1],1.7)}
function nut(i,X=0){const t=S.n[i],a=seat(i),b=rest(i);let q,f=0;
 if(t<=0)q=[a[0]+X,a[1],a[2]];
 else if(t<.4){const u=t/.4;q=[a[0],a[1]+.24*u,a[2]];f=Math.floor(u*24)%6}
 else{const u=(t-.4)/.6;q=[a[0]+(b[0]-a[0])*u,a[1]+.24+(b[1]-a[1]-.24)*u,a[2]+(b[2]-a[2])*u*u+.16*Math.sin(Math.PI*u)*(1-u)];f=u<1?Math.floor(u*18)%6:i%6}
 const p=P(...q);cell(IM.nut,f,6,p[0],p[1],.13)}
function gun(){const v=S.ga;if(v<=.01)return;c.save();c.globalAlpha=v;const j=S.shake?k*.004:0,x=S.gx+(Math.random()-.5)*j,y=S.gy+(Math.random()-.5)*j+(1-v)*k*.25,q=P(...seat(S.cur));
 // air hose runs out of the bottom of the picture
 const hx=x+.128*k,hy=y+.345*k;c.lineCap='round';for(const [w,s] of [[.024,'#5b3408'],[.017,'#c9781a'],[.005,'#f0b563']]){c.strokeStyle=s;c.lineWidth=w*k;c.beginPath();c.moveTo(hx,hy);c.bezierCurveTo(hx+.02*k,hy+.3*k,hx+.35*k,H-.3*k,hx+.42*k,H+.2*k);c.stroke()}
 spr(IM.gun,x+.081*k,y+.108*k,.8);c.restore()}
S.ga=1;
function draw(){if(!ready)return;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);const ph=S.ph,X=S.X;
 good(1.24+X,0,X/R*57.3);
 const hub=()=>{const p=P(X,0,0);spr(IM.hub,p[0],p[1],1.3)};
 if(ph=='off'){bad(0,0,0);hub()}
 else if(ph=='swap'){const t=S.t,o1=ez(cl(t/.5))*.5,x1=-6*cl((t-.4)/1.5)**2,n=cl((t-.8)/1.5),x2=5.2*(1-out(n)),o2=.5*(1-ez(cl((t-2.25)/.4)));
  if(o2>.12&&o1>.12){hub()}if(n>0)good(x2,o2,x2/R*57.3);if(t<2)bad(x1,o1,x1/R*57.3);if(o1<=.12||o2<=.12)hub()}
 else{good(X,0,X/R*57.3);hub()}
 for(let i=0;i<N;i++)if(!(ph=='swap'&&S.n[i]<1))nut(i,X);
 if(ph!='go'&&ph!='done')gun()}
const wait=.15;
const words={off:['Hold to change the tire','Or press and hold the wheel.'],off2:['Keep holding','Loosening the nuts.'],swap:['Changing the tire','Out with the old, on with the new.'],on:['Hold to tighten the nuts','The new tire is on.'],on2:['Keep holding','Tightening the nuts.'],go:['Back on the road',''],done:['Change another tire','']};
let shown='';function tell(w){if(w==shown)return;shown=w;lab.textContent=words[w][0];say.textContent=words[w][1]}
function progress(){const d=S.n.reduce((a,b)=>a+b,0)/N;S.p=S.ph=='off'?d*.35:S.ph=='swap'?.35+.3*cl(S.t/2.7):S.ph=='on'?.65+.35*(1-d):S.ph=='go'?1:0;bar.style.setProperty('--p',S.p)}
const aim=i=>P(BC*Math.sin(A(i)),-.07,BC*Math.cos(A(i)));
let last=0,going=false;
function start(){if(!going){going=true;last=performance.now();requestAnimationFrame(step)}}
function step(now){let dt=Math.min(.05,(now-last)/1000);last=now;if(tick(dt))requestAnimationFrame(step);else going=false;draw()}
function tick(dt){const act=S.hold||S.auto;let busy=false;S.shake=false;
 if(S.ph=='off'||S.ph=='on'){
  const want=S.ph=='off'?1:0;
  if(act){S.next-=dt;if(S.next<=0){let b=-1,bd=9;for(let i=0;i<N;i++)if(S.tg[i]!=want){let d;if(S.px!=null){const q=aim(i);d=Math.hypot(q[0]-S.px,q[1]-S.py)/k+.02*i}else d=((i-S.cur+N)%N)/N;if(d<bd){bd=d;b=i}}if(b>=0){S.tg[b]=want;S.cur=b;S.next=wait}}busy=true}
  S.shake=act&&S.tg.some((v,i)=>v!=S.n[i]);
  for(let i=0;i<N;i++)if(S.n[i]!=S.tg[i]){S.n[i]=want?Math.min(1,S.n[i]+dt/.62):Math.max(0,S.n[i]-dt/.5);busy=true}
  tell(S.ph+(act?'2':''));
  if(S.n.every(v=>v==want)&&S.tg.every(v=>v==want)){S.ph=want?'swap':'go';S.t=0;busy=true}}
 else if(S.ph=='swap'){S.t+=dt;busy=true;tell('swap');if(S.t>=2.72){S.ph='on';S.cur=2;S.next=.25;S.px=null}}
 else if(S.ph=='go'){tell('go');S.t+=dt;const t=Math.max(0,S.t-.45);S.X=.5*1.35*t*t;light(ez(cl((S.t-1.3)/3)));truck.style.transform=`translate3d(${S.X*.8988*k}px,${-S.X*.0534*k}px,0)`;busy=true;if(S.X>9.5&&S.t>4.4){S.ph='done';S.hold=S.auto=false;truck.style.visibility='hidden';tell('done');busy=false}}
 const g=aim(S.cur),f=1-Math.exp(-dt/.035);S.gx+=(g[0]-S.gx)*f;S.gy+=(g[1]-S.gy)*f;if(Math.hypot(g[0]-S.gx,g[1]-S.gy)>.4)busy=true;
 const ga=S.ph=='swap'?0:1;if(Math.abs(ga-S.ga)>.01){S.ga+=(ga-S.ga)*(1-Math.exp(-dt/.12));busy=true}else S.ga=ga;
 progress();return busy}
function light(v){dawn.style.opacity=v;const a=[255,255,255],b=[11,27,48],m=cl((v-.35)/.3);behind.style.color=`rgb(${a.map((x,i)=>Math.round(x+(b[i]-x)*m))})`;st.classList.toggle('lit',v>.5)}
function reset(){Object.assign(S,{ph:'off',t:0,X:0,next:0,cur:2,ga:1,hold:false,auto:false,px:null});S.n.fill(0);S.tg.fill(0);truck.style.transform='';truck.style.visibility='';light(0);const g=aim(2);S.gx=g[0];S.gy=g[1];tell('off');progress();draw()}
function jump(){ // reduced motion: one still picture per press
 if(S.ph=='off'){S.n.fill(1);S.tg.fill(1);S.ph='on';S.ga=1;tell('on')}
 else if(S.ph=='on'&&S.n[0]==1){S.n.fill(0);S.tg.fill(0);S.ph='on';S.ready=true;S.ga=0;lab.textContent='Back on the road';say.textContent='The nuts are tight.';shown='x'}
 else if(S.ph=='on'){S.ph='done';truck.style.visibility='hidden';S.X=50;light(1);tell('done');say.textContent='Back on the road.'}
 else reset();progress();draw()}
let t0=0;
function down(e){if(!ready)return;if(still){return}if(S.ph=='done'){reset();S.fresh=true;return}S.fresh=false;t0=performance.now();S.hold=true;S.next=Math.min(S.next,.02);start()}
function up(){if(!S.hold)return;S.hold=false;if(performance.now()-t0<320)S.auto=true;else if(S.ph=='off'||S.ph=='on')S.auto=false;start()}
const pt=e=>{const r=st.getBoundingClientRect();S.px=e.clientX-r.left;S.py=e.clientY-r.top};
run.addEventListener('pointerdown',e=>{if(e.button)return;S.px=null;down()});
grab.addEventListener('pointerdown',e=>{if(e.button)return;pt(e);if(still)jump();else down()});
grab.addEventListener('pointermove',e=>{if(S.hold)pt(e)});
addEventListener('pointerup',up);addEventListener('pointercancel',()=>{S.hold=false});addEventListener('blur',()=>{S.hold=false});
run.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat&&!still){S.px=null;down()}});
run.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter')up()});
run.addEventListener('click',e=>{if(still)jump();else if(e.detail===0&&!S.hold&&!S.auto&&!S.fresh&&S.ph!='done'){S.auto=true;start()}});
[run,grab].forEach(x=>x.addEventListener('contextmenu',e=>e.preventDefault()));
Promise.all(names.map(load)).then(()=>{if(names.some(n=>!IM[n].naturalWidth))return;ready=true;size();const g=aim(2);S.gx=g[0];S.gy=g[1];document.documentElement.classList.add('js');draw();st.dataset.ready=1});
new ResizeObserver(()=>{size();if(!going){const g=aim(S.cur);S.gx=g[0];S.gy=g[1];draw()}}).observe(st);
window.__s=S;

/* ---------- what are you driving ---------- */
const jobs=$$('.jobs li'),pick=$('.pick'),msg=$('.form textarea');let mine='';
$$('.drive input').forEach(r=>r.addEventListener('change',()=>{const n=r.nextElementSibling.textContent.toLowerCase();jobs.forEach(j=>{const y=j.dataset.for.split(' ').includes(r.value);j.classList.toggle('on',y);j.classList.toggle('off',!y)});
 const line=`I'm driving a ${n}. `;if(!msg.value||msg.value==mine){msg.value=mine=line}pick.textContent='We added that to the comment form below.'}));

/* ---------- day or night ---------- */
const hr=$('.hours'),im=$$('.skies img'),dial=$('.dial input'),sign=$('.sign'),dn=$('#dn'),nm=['Night','Morning','Midday','Evening','Night'];
function sky(){const v=dial.value/100,i=Math.min(3,Math.floor(v)),f=v-i,a=i%4,b=(i+1)%4;im.forEach((m,j)=>{m.style.zIndex=j==a?0:j==b?1:-1;m.style.opacity=j==a?1:j==b?f:0});dial.setAttribute('aria-valuetext',nm[Math.round(v)]);dn.style.color=(v>.55&&v<3.2)?'#0b1b30':'#fff'}
['pointerdown','keydown'].forEach(n=>dial.addEventListener(n,()=>{hr.dataset.used=1}));dial.addEventListener('input',()=>{hr.dataset.used=1;sky()});sky();
// the sign's lettering follows its place in the drawing (2000 x 1000)
function place(){const w=hr.clientWidth,h=hr.clientHeight,s=Math.max(w/2000,h/1000),fx=w<760?SG[4]:.5,ox=(w-2000*s)*fx,oy=(h-1000*s)*.5;im.forEach(i=>i.style.objectPosition=fx*100+'% 50%');sign.style.left=ox+SG[0]*s+'px';sign.style.top=oy+SG[1]*s+'px';sign.style.width=SG[2]*s+'px';sign.style.height=SG[3]*s+'px'}
const SG=[992,323,616,277,.735];
new ResizeObserver(place).observe(hr);
if(!still)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();let t=null;const go=n=>{if(hr.dataset.used)return;t??=n;const u=cl((n-t)/3200);dial.value=100*ez(u);sky();if(u<1)requestAnimationFrame(go)};requestAnimationFrame(go)}},{threshold:.6}).observe(hr);

/* ---------- preview form ---------- */
$('.form').addEventListener('submit',e=>{e.preventDefault();$('.said').textContent="This is a design preview. Please contact Smith's Towing & Repair Service at (910) 476-3907."});
})();
