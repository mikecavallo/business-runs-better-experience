(()=>{
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=Math.PI*2;
const sheet=new Image();sheet.src='assets/cubes.webp';const P=112;
// soft shadow under every cube, drawn once
const sh=document.createElement('canvas');sh.width=sh.height=96;{const c=sh.getContext('2d'),g=c.createRadialGradient(48,48,16,48,48,47);g.addColorStop(0,'rgba(7,24,105,.5)');g.addColorStop(1,'rgba(7,24,105,0)');c.fillStyle=g;c.fillRect(0,0,96,96)}
class Ice{
 constructor(cv,o){this.cv=cv;this.x=cv.getContext('2d');this.o=o;this.b=[];this.box=[];this.open=0;this.run=0;this.push=null;this.vis=true;
  new IntersectionObserver(e=>{this.vis=e[0].isIntersecting;this.vis&&this.wake()}).observe(cv)}
 size(D){const r=this.cv.getBoundingClientRect();this.W=r.width;this.H=r.height;this.D=D;this.r=D*.325;const q=Math.min(devicePixelRatio||1,innerWidth<800?2:1.5);this.q=q;this.cv.width=Math.round(this.W*q);this.cv.height=Math.round(this.H*q)}
 add(x,y,vx=0,vy=0){if(this.b.length>=this.o.max)this.b.splice(0,1);const s=.88+Math.random()*.24;this.b.push({x,y,px:x-vx,py:y-vy,r:this.r*s,s,a:Math.random()*TAU,w:(Math.random()-.5)*.12,k:Math.random()*4|0})}
 step(n=3){const g=this.D*.0062/n,B=this.b,W=this.W,F=this.floor,cs=this.D*.8;
  for(let it=0;it<n;it++){
   for(const p of B){let vx=(p.x-p.px)*.9985,vy=(p.y-p.py)*.9985+g;const m=this.r*.8;vx=Math.max(-m,Math.min(m,vx));vy=Math.max(-m,Math.min(m,vy));p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy;p.a+=p.w/n;
    const u=this.push;if(u){const dx=p.x-u.x,dy=p.y-u.y,d=Math.hypot(dx,dy)||1,R=u.r+p.r;if(d<R){const k=(R-d)*.35;p.x+=dx/d*k;p.y+=dy/d*k}}}
   const G=new Map();B.forEach((p,i)=>{p.cx=Math.floor(p.x/cs);p.cy=Math.floor(p.y/cs);const k=p.cx+p.cy*997;let a=G.get(k);a?a.push(i):G.set(k,[i])});
   for(let i=0;i<B.length;i++){const p=B[i];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const c=G.get(p.cx+a+(p.cy+b)*997);if(c)for(const j of c)if(j>i){const q=B[j],dx=q.x-p.x,dy=q.y-p.y,R=p.r+q.r,d2=dx*dx+dy*dy;if(d2<R*R&&d2>0){const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,k=(R-d)*.42;p.x-=nx*k;p.y-=ny*k;q.x+=nx*k;q.y+=ny*k;
      const tx=-ny,ty=nx,rv=((p.x-p.px)-(q.x-q.px))*tx+((p.y-p.py)-(q.y-q.py))*ty,f=rv*.09;p.px+=tx*f;p.py+=ty*f;q.px-=tx*f;q.py-=ty*f;p.w*=.985;q.w*=.985}}}}
   for(const p of B){
    if(p.x<p.r){p.x=p.r}else if(p.x>W-p.r)p.x=W-p.r;
    if(!this.open&&p.y>F-p.r){p.y=F-p.r;const vx=p.x-p.px;p.px+=vx*.12;p.w+=((p.x-p.px)*n/p.r-p.w)*.3;p.py+=(p.y-p.py)*.3}
    for(const c of this.box){const nx=Math.max(c.l,Math.min(p.x,c.R)),ny=Math.max(c.t,Math.min(p.y,c.b)),dx=p.x-nx,dy=p.y-ny,d2=dx*dx+dy*dy;
     if(d2<p.r*p.r){if(d2>1e-6){const d=Math.sqrt(d2),k=p.r-d;p.x+=dx/d*k;p.y+=dy/d*k;if(dy<0&&Math.abs(dy)>Math.abs(dx)){const vx=p.x-p.px;p.px+=vx*.05;p.x+=c.s||0;p.w+=((p.x-p.px)*n/p.r-p.w)*.3}}
      else{const u=p.y-c.t,e=c.R-p.x;if(u<e){p.y=c.t-p.r}else p.x=c.R+p.r}}}}}
  if(this.open)this.b=B.filter(p=>p.y<this.H+this.D)}
 calm(){let m=0;for(const p of this.b){const d=Math.abs(p.x-p.px)+Math.abs(p.y-p.py);if(d>m)m=d}return m<this.D*.0042}
 draw(){const c=this.x,q=this.q,D=this.D;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.cv.width,this.cv.height);if(!sheet.naturalWidth)return;
  c.globalAlpha=this.o.sh||1;for(const p of this.b){const s=D*p.s*1.25;c.drawImage(sh,(p.x-s/2)*q,(p.y-s/2+D*.06)*q,s*q,s*q)}c.globalAlpha=1;
  for(const p of this.b){const a=((p.a%TAU)+TAU)%TAU,f=Math.round(a/TAU*24)%24;let e=a-f*TAU/24;if(e>3)e-=TAU;const s=D*p.s;c.setTransform(Math.cos(e)*q,Math.sin(e)*q,-Math.sin(e)*q,Math.cos(e)*q,p.x*q,p.y*q);c.drawImage(sheet,f*P,p.k*P,P,P,-s/2,-s/2,s,s)}}
 wake(){this.idle=0;if(!this.run){this.run=1;this.t=performance.now();requestAnimationFrame(t=>this.tick(t))}}
 tick(t){if(!this.vis){this.run=0;return}let k=Math.min(4,Math.max(1,Math.round((t-this.t)/16.7)));this.t=t;while(k--){this.o.live&&this.o.live(this);this.step()}this.draw();
  if(this.calm()&&!this.push&&!(this.o.busy&&this.o.busy())){if(++this.idle>24){this.run=0;return}}else this.idle=0;requestAnimationFrame(t=>this.tick(t))}
 settle(n){for(let i=0;i<n;i++)this.step(2);for(const p of this.b){p.px=p.x;p.py=p.y;p.w=0}}
}
// first screen
const hero=$('.hero'),chute=$('#chute'),pour=$('#pour'),scoop=$('#scoop'),lines=[...document.querySelectorAll('h1 span')],under=$('#under');
let cx=0,tx=0,on=false,intro=0,tick=0,home=0,mouth=0;
const top=new Ice($('#ice'),{max:innerWidth<700?170:250,busy:()=>on||intro>0||Math.abs(tx-cx)>.5,live(I){
 cx+=(tx-cx)*.09;place();
 if((on||intro>0)&&!I.open){tick++;if(intro>0)intro--;if(tick%3==0&&!full(I))I.add(cx+(Math.random()-.5)*I.D*.55,mouth-I.D*.35,(Math.random()-.5)*.7+(tx-cx)*.004,I.D*.045);scoop.classList.toggle('show',I.b.length>30)}}});
const full=I=>{const y=lid+I.D*.55;return I.b.some(p=>p.y<y&&Math.abs(p.y-p.py)<I.D*.006&&Math.abs(p.x-cx)>I.D*.2)||I.b.some(p=>p.y<mouth+I.D*.6&&Math.abs(p.y-p.py)<I.D*.006&&Math.abs(p.x-cx)<I.D)};let lid=0;
const place=()=>chute.style.transform=`translate3d(${cx-chute.offsetWidth/2}px,0,0)`;
function measure(){const h=hero.getBoundingClientRect(),ph=innerWidth<700,x=document.createElement('canvas').getContext('2d'),cs=getComputedStyle(lines[0]);x.font=cs.fontSize+' '+cs.fontFamily;const fs=parseFloat(cs.fontSize);
 const cap=x.measureText('C').actualBoundingBoxAscent||fs*.7,m=x.measureText('C'),asc=m.fontBoundingBoxAscent||fs,desc=m.fontBoundingBoxDescent||fs*.3;
 const R=lines.map(l=>{const r=l.getBoundingClientRect(),base=r.top+(r.height-(asc+desc))/2+asc;return{l:-400,R:r.right-h.left-fs*.02,t:base-cap-h.top}});
 const u=under.getBoundingClientRect();R.forEach((r,i)=>{r.b=i<3?R[i+1].t+6:u.bottom-h.top;r.s=ph?.012:.02});
 // the text block below the headline is solid too, so ice never covers it
 const q=under.querySelector('p').getBoundingClientRect(),a=under.querySelector('.acts').getBoundingClientRect(),last=ph?a:under.querySelector('.pour').getBoundingClientRect();
 R.push({l:-400,R:Math.max(q.right,last.right)-h.left+(ph?10:26),t:R[3].t+cap*.6,b:u.bottom-h.top+(ph?42:10),s:.02});
 top.box=R;top.size(ph?50:Math.min(96,Math.max(76,innerWidth*.064)));lid=$('.nav').offsetHeight;top.floor=h.height+(ph?10:14);mouth=chute.offsetTop+chute.offsetHeight;
 home=ph?innerWidth-104:R[2].R-innerWidth*.075;if(!cx||!on){cx=tx=home}place()}
let ready=false;
function start(){measure();if(!ready){ready=true;const n=innerWidth<700?62:78;for(let i=0;i<n;i++){top.add(home+Math.random()*(top.W-home-40),-i*top.D*.32+top.H*.3);if(i%3==0)top.step(2)}top.settle(260);
  if(RM){top.settle(200)}else intro=innerWidth<700?70:150;scoop.classList.add('show')}top.draw();top.wake()}
const go=x=>{if(x!=null)tx=Math.max(top.D,Math.min(top.W-top.D,x));on=true;intro=0;pour.classList.add('on');if(RM){for(let i=0;i<14;i++){top.add(tx+(Math.random()-.5)*top.D,mouth,0,2);top.step(2);top.step(2);top.step(2)}top.settle(200);on=false}top.wake()};
const stop=()=>{on=false;pour.classList.remove('on')};
pour.addEventListener('pointerdown',e=>{if(e.button)return;pour.setPointerCapture(e.pointerId);go()});['pointerup','pointercancel','lostpointercapture','blur'].forEach(n=>pour.addEventListener(n,stop));
pour.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();go()}if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();tx=Math.max(top.D,Math.min(top.W-top.D,tx+(e.key=='ArrowRight'?60:-60)));top.wake()}});pour.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter')stop()});
pour.addEventListener('contextmenu',e=>e.preventDefault());
hero.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('a,button'))return;const h=hero.getBoundingClientRect();go(e.clientX-h.left)});addEventListener('pointerup',stop);addEventListener('pointercancel',stop);
hero.addEventListener('pointermove',e=>{const h=hero.getBoundingClientRect(),x=e.clientX-h.left,y=e.clientY-h.top;if(on&&!pour.matches(':active'))tx=Math.max(top.D,Math.min(top.W-top.D,x));if(e.pointerType=='mouse'){top.push=on?null:{x,y,r:top.D*.45};clearTimeout(top.pt);top.pt=setTimeout(()=>top.push=null,140);top.wake()}});
hero.addEventListener('pointerleave',()=>top.push=null);
scoop.addEventListener('click',()=>{stop();intro=0;scoop.classList.remove('show');if(RM){top.b=[];top.draw();return}top.open=1;top.wake();setTimeout(()=>{top.open=0;top.b=top.b.filter(p=>p.y<top.floor)},1500)});
// a handful of ice above the contact section
const low=new Ice($('#ice2'),{max:60,sh:.3});function lowset(){low.size(innerWidth<700?52:78);low.floor=low.H;low.b=[];const n=innerWidth<700?16:44;for(let i=0;i<n;i++){low.add(low.W*(.5+.5*Math.pow(Math.random(),.8)*(1)),-i*low.D*.2);if(i%2)low.step(2)}low.settle(260);low.draw()}
$('#contact').parentNode.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const r=low.cv.getBoundingClientRect(),y=e.clientY-r.top;if(y<-20||y>r.height+20)return;low.push={x:e.clientX-r.left,y,r:low.D*.45};clearTimeout(low.pt);low.pt=setTimeout(()=>low.push=null,140);low.wake()});
const boot=()=>{start();lowset()};const img=new Promise(r=>{sheet.complete&&sheet.naturalWidth?r():(sheet.onload=r,sheet.onerror=r)}),fon=document.fonts?document.fonts.load('80px Paytone').catch(()=>{}):0;
Promise.all([img,fon]).then(()=>requestAnimationFrame(boot));if(chute.complete)0;else chute.addEventListener('load',()=>{if(ready){measure();top.wake()}});
let lw=innerWidth,rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(!ready)return;if(innerWidth==lw){measure();top.draw();top.wake();return}lw=innerWidth;measure();for(const p of top.b){p.x=Math.min(p.x,top.W-p.r);p.px=p.x}top.settle(120);top.wake();lowset();cam(cur)},160)});

// trailer guide: photo, centre x, centre y, zoom, drawing, caption
const PH=[[3,1280,960],[4,1000,1185],[2,1280,960]],V=[[1,481,330,1.9,0,'Trailer interior, with the cooling unit on the front wall.'],[1,500,800,1,0,'A look inside one of the trailers.'],[0,455,400,2.3,0,'The controls are on the outside of the trailer.'],[2,985,330,2.1,0,'The cooling unit is built in.'],[0,440,560,2,2,'One cord, one 110v outlet.'],[0,600,560,1.15,0,'It runs from the outlet, so there is nothing to refuel.'],[2,640,480,1,0,'Keep it for a few days or a couple of months.'],[2,520,560,1.45,0,'Delivery, setup and pick up are covered in your price.']];
const stage=$('#stage'),cap=$('#cap'),lay=PH.map(([n,w,h])=>{const d=document.createElement('div');d.className='ph';d.style.width=w+'px';d.style.height=h+'px';d.innerHTML=`<img src="assets/trailer-${n}.webp" width="${w}" height="${h}" alt="" loading="lazy">`+(n==3?`<svg viewBox="0 0 ${w} ${h}" data-d="2"><path pathLength="1" d="M499 400L498 418L491 449L477 498L461 540L437 594L415 637L396 668"/></svg>`:'');stage.append(d);return d});
let cur=0;function cam(i){cur=i;const[l,x,y,z,d,c]=V[i],[,w,h]=PH[l],r=stage.getBoundingClientRect(),k=Math.max(r.width/w,r.height/h)*z,cl=(v,lo)=>Math.min(0,Math.max(lo,v));
 lay.forEach((e,j)=>{e.classList.toggle('on',j==l);if(j==l)e.style.transform=`translate(${cl(r.width/2-x*k,r.width-w*k)}px,${cl(r.height/2-y*k,r.height-h*k)}px) scale(${k})`;const s=e.querySelector('svg');s&&s.classList.toggle('on',j==l&&+s.dataset.d==d)});
 cap.textContent=c;document.querySelectorAll('#specs button').forEach((b,j)=>b.setAttribute('aria-pressed',j==i))}
$('#specs').addEventListener('click',e=>{const b=e.target.closest('button');b&&cam(+b.dataset.v)});
PH.forEach(([n,w,h],j)=>{const r=stage.getBoundingClientRect(),k=Math.max(r.width/w,r.height/h);lay[j].style.transform=`scale(${k})`});cam(1);

const eol=()=>{const L=[...document.querySelectorAll('.uses li')];L.forEach((l,i)=>l.classList.toggle('eol',!!L[i+1]&&L[i+1].offsetTop>l.offsetTop+4))};eol();document.fonts&&document.fonts.ready.then(eol);addEventListener('resize',eol);
// vending
const PL={hd:['h','1735 Dabney Dr','1735 Dabney Dr, Henderson, NC'],hg:['h','1808 N Garnett St','1808 N Garnett St, Henderson, NC'],ed:['e','220 W. Kings Hwy','220 W Kings Hwy, Eden, NC']},dir=$('#dir');
function pick(k){const p=PL[k];dir.textContent='Directions to '+p[1];dir.href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(p[2]);document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p==k));document.querySelectorAll('.pin').forEach(g=>g.classList.toggle('on',g.dataset.k==p[0]))}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');b&&pick(b.dataset.p)});pick('hd');
const mp=$('#map'),mv=()=>mp.setAttribute('viewBox',innerWidth<700?'306 -44 410 272':'0 -36 1000 428');mv();addEventListener('resize',mv);
const mb=$('#mb'),nv=$('.nav'),mt=o=>{nv.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};mb.addEventListener('click',()=>mt(!nv.classList.contains('open')));nv.querySelector('ul').addEventListener('click',()=>mt(false));document.addEventListener('pointerdown',e=>{e.target.closest('.nav')||mt(false)});document.addEventListener('keydown',e=>{if(e.key=='Escape'){mt(false)}});
document.querySelectorAll('.stay').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#note').textContent='This is a design preview. Please contact Raleigh Ice at (919) 402-3831.'});
})();
