(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// phone menu
const nav=$('#nav'),bu=$('.burger'),menu=o=>{nav.classList.toggle('open',o);bu.setAttribute('aria-expanded',o)};
bu.addEventListener('click',()=>menu(!nav.classList.contains('open')));nav.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]:not([data-stay])'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);bu.focus()}});document.addEventListener('pointerdown',e=>{if(nav.classList.contains('open')&&!e.target.closest('.bar'))menu(false)});
// shop
const shot=$('#shot'),nm=$('#shotname');
function show(a){$$('.lists a.on').forEach(x=>x.classList.remove('on'));a.classList.add('on');nm.textContent=$('span',a).textContent;const d=a.dataset;if(d.img){shot.className='';shot.src='assets/shop/'+d.img;shot.width=d.w;shot.height=d.h;shot.alt=nm.textContent;shot.style.width='auto';shot.style.height='auto'}else{shot.className='blank';shot.src='assets/logo.png';shot.alt='No photo of this item in the shop yet';shot.style.width='';shot.style.height='auto'}}
function tab(n){$$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===n));$$('.lists ul').forEach(u=>u.hidden=u.dataset.list!==n);show($(`.lists ul[data-list=${n}] a[data-img]`)||$(`.lists ul[data-list=${n}] a`))}
$$('.tabs button').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));
$$('.lists a').forEach(a=>['mouseenter','focus','click'].forEach(k=>a.addEventListener(k,()=>show(a))));
$$('[data-go]').forEach(a=>a.addEventListener('click',()=>tab(a.dataset.go)));tab('best');
// videos: the big still follows the list
const still=$('.still'),big=$('img',still);$$('.reel li a').forEach(a=>{const f=()=>{if(a.classList.contains('on'))return;$$('.reel li a').forEach(x=>x.classList.toggle('on',x===a));big.src=`assets/v${a.dataset.v}.webp`;still.href=a.href};a.addEventListener('mouseenter',f);a.addEventListener('focus',f)});
// smoker
const sm=$('#smoke'),sc=sm.getContext('2d'),sk=$('.smoker'),pf=[];let sr=0,sl=0;const puff=document.createElement('canvas');puff.width=puff.height=128;{const c=puff.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,250,.2)');g.addColorStop(.45,'rgba(250,252,240,.09)');g.addColorStop(1,'rgba(250,252,240,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}
function pump(){sk.classList.add('press');setTimeout(()=>sk.classList.remove('press'),190);const a=sm.getBoundingClientRect(),b=sk.getBoundingClientRect(),x=b.left-a.left+b.width*.935,y=b.top-a.top+b.height*.03;sm.width=a.width;sm.height=a.height;
 if(calm){for(let i=0;i<9;i++)sc.drawImage(puff,x-60-i*16,y-60-i*22,90+i*16,90+i*16);return}
 for(let i=0;i<64;i++)pf.push({x,y,vx:60+Math.random()*70,vy:-120-Math.random()*130,r:8+Math.random()*12,a:Math.random()*6.3,w:(Math.random()-.5)*.8,t:-i*.024,l:3.4+Math.random()*3});if(!sr){sl=performance.now();sr=requestAnimationFrame(smoke)}}
function smoke(t){const dt=Math.min(.034,(t-sl)/1000);sl=t;sc.clearRect(0,0,sm.width,sm.height);for(let i=pf.length;i--;){const o=pf[i];o.t+=dt;if(o.t<0)continue;if(o.t>o.l){pf.splice(i,1);continue}const k=o.t/o.l;o.vx+=(-95-o.vx)*dt*1.5;o.vy+=(-34-o.vy)*dt*1.7;o.x+=(o.vx+Math.sin(o.t*1.7+o.a)*26)*dt;o.y+=o.vy*dt;const r=o.r+o.t*30;sc.save();sc.globalAlpha=Math.min(1,o.t*7)*(1-k)**1.3;sc.translate(o.x,o.y);sc.rotate(o.a+o.w*o.t);sc.drawImage(puff,-r,-r*.86,r*2,r*1.72);sc.restore()}sr=pf.length?requestAnimationFrame(smoke):0}
$('#pump').addEventListener('click',pump);sk.addEventListener('click',pump);
let first=true;new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&first){first=false;o.disconnect();setTimeout(pump,500)}},{threshold:.6}).observe(sk);
// the story: one box at a time
const st=$('#story'),stage=$('.stage'),pcs=$$('.tower img'),li=$$('.steps li'),N=li.length,less=$('#less'),more=$('#more');let cur=-1;
const span=()=>st.offsetHeight-stage.offsetHeight,at=()=>Math.max(0,Math.min(N-1,Math.floor((scrollY-st.offsetTop)/span()*N+.0001)));
function set(k){if(k===cur)return;cur=k;pcs.forEach((p,i)=>p.classList.toggle('in',i<=k));li.forEach((l,i)=>l.classList.toggle('on',i===k));less.disabled=k===0;more.textContent=k===N-2?'Put the roof on':k===N-1?'Shop cypress hives':'Add the next box';if(k===N-1)fly()}
addEventListener('scroll',()=>set(at()),{passive:true});addEventListener('resize',()=>set(at()));
const go=k=>{k=Math.max(0,Math.min(N-1,k));scrollTo({top:st.offsetTop+span()*(k+.5)/N,behavior:calm?'instant':'smooth'})};less.addEventListener('click',()=>go(cur-1));more.addEventListener('click',()=>{if(cur<N-1)go(cur+1);else{tab('woodware');$('#shop').scrollIntoView({behavior:calm?'instant':'smooth'})}});
// grass in front of the stand, so the hive sits in the meadow
function grass(){const k=$('#grass'),T=$('.tower'),d=Math.min(2,devicePixelRatio||1),w=T.clientWidth,h=T.clientHeight;if(!w)return;k.width=w*d;k.height=h*d;const c=k.getContext('2d');c.scale(d,d);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647,E=[[.12,.72],[.148,.75],[.413,.92],[.839,.866],[.9,.84]];c.lineCap='round';
 const B=Array.from({length:620},()=>{const u=.12+r()*.78;let i=0;while(i<3&&u>E[i+1][0])i++;const a=E[i],b=E[i+1],y=a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0]);return{x:u*w,y:(y+.012+r()*.035)*h,l:(.03+r()*.045)*h,t:(r()-.45)*.032*h,g:r()}}).sort((a,b)=>a.y-b.y);
 for(const b of B){const g=c.createLinearGradient(0,b.y,0,b.y-b.l),v=b.g;g.addColorStop(0,'rgba(13,23,17,0)');g.addColorStop(.35,`rgb(${15+v*12},${26+v*16},${18+v*8})`);g.addColorStop(1,`rgb(${34+v*44},${46+v*42},${28+v*18})`);c.strokeStyle=g;c.lineWidth=Math.max(.8,h*(.0012+v*.0014));c.beginPath();c.moveTo(b.x,b.y);c.quadraticCurveTo(b.x+b.t*.2,b.y-b.l*.6,b.x+b.t,b.y-b.l);c.stroke()}}
grass();addEventListener('resize',grass);
// bees come home at the end
const hm=$('#home'),hc=hm.getContext('2d'),bp=new Image;bp.src='assets/bees.webp';let fr=0,fl=0,alpha=0,vis=false;const Z=Array.from({length:60},(_,i)=>({k:i%6,t:Math.random()*9,d:6+Math.random()*6,a:Math.random()*6.3,r:.5+Math.random()*.8,s:.6+Math.random()*.7}));
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)fly()}).observe(stage);
function fly(){if(!fr&&vis&&cur===N-1){const w=stage.clientWidth,h=stage.clientHeight,d=Math.min(2,devicePixelRatio||1);hm.width=w*d;hm.height=h*d;fl=performance.now();fr=requestAnimationFrame(wing)}}
function wing(t){const dt=Math.min(.034,(t-fl)/1000);fl=t;const d=Math.min(2,devicePixelRatio||1),w=stage.clientWidth,h=stage.clientHeight,T=$('.tower').getBoundingClientRect(),S=stage.getBoundingClientRect(),ex=T.left-S.left+T.width*.56,ey=T.top-S.top+T.height*.792,R=T.width;alpha+=((cur===N-1?1:0)-alpha)*Math.min(1,dt*1.6);hc.setTransform(d,0,0,d,0,0);hc.clearRect(0,0,w,h);
 const at=(b,u)=>{const q=(1-u)**1.5,A=b.a+u*5*b.r;return[ex+Math.cos(A)*R*.75*q*b.r+Math.sin(u*23+b.a)*R*.012*(q+.1)+R*.2*q,ey-R*.95*q*b.r*(.55+.45*Math.sin(b.a))+Math.sin(A*1.7)*R*.16*q]};
 for(const b of Z){if(!calm)b.t+=dt;const u=(b.t/b.d)%1,[x,y]=at(b,u),[x2,y2]=at(b,Math.min(1,u+.01));if(!bp.naturalWidth)continue;const z=R*.034*b.s;hc.save();hc.globalAlpha=alpha*Math.min(1,u*8,(1-u)*14);hc.translate(x,y);hc.rotate(Math.atan2(y2-y,x2-x)+1.57);hc.drawImage(bp,b.k*150,0,150,170,-z*.5,-z*.56,z,z*1.13);hc.globalAlpha*=.28;hc.fillStyle='#fff3cf';hc.beginPath();hc.ellipse(0,-z*.02,z*.62,z*.2,0,0,7);hc.fill();hc.restore()}
 if(vis&&(cur===N-1||alpha>.02)&&!(calm&&alpha>.98))fr=requestAnimationFrame(wing);else{fr=0;if(!calm||cur!==N-1)hc.clearRect(0,0,w,h)}}
set(at());
window.__page={tab,pump,go,get step(){return cur}};
})();
