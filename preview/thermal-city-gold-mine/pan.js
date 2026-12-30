/* A gold pan you can work. Light gravel washes over the lip first, then black sand. The gold stays. */
(()=>{
const cv=document.querySelector('.pan'),work=cv.parentNode,X=cv.getContext('2d'),btn=work.querySelector('.swirl'),lab=btn.querySelector('span'),end=work.querySelector('#end');
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const IM={},load=n=>new Promise(r=>{const i=new Image;i.onload=()=>{IM[n]=i;r()};i.onerror=r;i.src='assets/'+n+'.webp'});
const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),ga=()=>{let s=0;for(let i=0;i<6;i++)s+=Math.random();return(s-3)/1.42},cl=(v,a,b)=>v<a?a:v>b?b:v;
const LX=.78,LY=.626;                         // the lip the water leaves by: lower right, opposite the riffles
let R=300,C=420,D=1,A=[],W=0,Om=0,Ot=0,spin=0,px=0,py=0,pvx=0,pvy=0,tx=0,ty=0,last=0,raf=0,quiet=0,auto=0,done=false,small={},peb,sandS,seen=true,drag=null,ready=false,lap=0,heapx=0,heapy=0,settle=false,shine=0,sweep=0;
// screen angle: 0 right, + is down. Riffles sit up and to the left (225deg).
const RIF=[.582,.664,.742];
function fill(){
 A=[];W=0;done=false;shine=sweep=0;
 const hc=rnd(.35,1.2),hr=rnd(.13,.19),hx=Math.cos(hc)*hr,hy=Math.sin(hc)*hr,ph=rnd(3.3,4.4),_=(heapx=hx,heapy=hy),dir=Math.random()<.5?1:-1,span=rnd(2,2.7),rb=rnd(.31,.37);
 const heap=s=>{let x,y;do{x=hx+ga()*s;y=hy+ga()*s}while(x*x+y*y>.62);return[x,y]};
 const crescent=o=>{const u=Math.pow(Math.random(),.8)*span,a=ph+dir*(u-span*.35),th=.12*Math.pow(1-u/span,.7)+.012;return[a,rb+o+ga()*th*.6]};
 const groove=()=>[3.927+rnd(-1,1)*rnd(.4,.98),RIF[Math.random()*3|0]+rnd(-.012,.01)];
 const add=(k,s,p,h,thr)=>A.push({k,s,x:p[0],y:p[1],vx:0,vy:0,ha:h?h[0]:0,hr:h?h[1]:0,h:!!h,t:thr,i:Math.random()*48|0,a:rnd(-.5,.5),o:1,f:Math.random()*TAU,m:k==0?rnd(.75,1):k==1?rnd(.8,1.05):k==2?rnd(.45,.7):rnd(.06,.14)});
 const pol=(h,j)=>[Math.cos(h[0])*h[1]+ga()*j,Math.sin(h[0])*h[1]+ga()*j];
 for(let i=0;i<4300;i++){const h=Math.random()<.2?groove():crescent(0);add(2,rnd(.0036,.0082),Math.random()<.5?pol(h,.02):heap(.3),h,Math.random()<.035?9:rnd(.5,.9))}
 const ng=rnd(200,250)|0,gz=cl(230/R,1,1.75);for(let i=0;i<ng;i++){const h=Math.random()<.42?groove():crescent(rnd(.05,.11));add(3,(Math.random()<.09?rnd(.028,.045):rnd(.009,.021))*gz,pol(h,.012),h,9)}
 for(let i=0;i<190;i++)add(0,rnd(.05,.085),heap(.25),null,rnd(.08,.6));
 for(let i=0;i<980;i++)add(1,rnd(.016,.037),heap(.29),null,rnd(.03,.66));
 for(let i=0;i<130;i++)add(0,rnd(.045,.1),heap(.22),null,rnd(.03,.5));
 for(const g of A)if(g.k<2)for(let n=0;n<4&&Math.hypot(g.x,g.y)>.53;n++){g.x*=.9;g.y*=.9}
}
const GN=40,den=new Float32Array(GN*GN);
function step(dt){
 const k=Math.abs(Ot)>Math.abs(Om)?3.2:1.15;Om+=(Ot-Om)*(1-Math.exp(-k*dt));const sp=cl(Math.abs(Om)/3,0,1);
 spin+=Om*dt;
 // the pan follows the hand, with weight
 const ox=pvx,oy=pvy;pvx+=((tx-px)*90-pvx*13)*dt;pvy+=((ty-py)*90-pvy*13)*dt;px+=pvx*dt;py+=pvy*dt;const ix=-(pvx-ox)*.9,iy=-(pvy-oy)*.9;
 den.fill(0);for(const g of A)if(g.k<2&&!g.out){const i=(g.x*.5+.5)*GN|0,j=(g.y*.5+.5)*GN|0;if(i>0&&j>0&&i<GN-1&&j<GN-1)den[j*GN+i]+=g.s*g.s}
 let live=0;
 for(let n=A.length;n--;){const g=A[n];
  if(g.out){g.o-=dt/g.life;g.vx+=(.32-g.vx)*dt*1.6;g.vy+=(.16-g.vy)*dt*1.6;g.x+=g.vx*dt;g.y+=g.vy*dt;g.s*=1-dt*.22;if(g.o<=0){A[n]=A[A.length-1];A.pop()}live=1;continue}
  if(g.k<3&&W>g.t+.07&&(sp>.1||W>=1)){g.o-=dt*(g.k==2?1.1:1.8);if(g.o<=0){A[n]=A[A.length-1];A.pop();continue}}
  const r=Math.hypot(g.x,g.y)+1e-6,cx=g.x/r,cy=g.y/r,free=W>g.t,wv=Om*r*g.m*(r>.52?.92:1),lift=cl(sp*1.5,0,1);
  let ax=(-cy*wv-g.vx)*(2+4*lift),ay=(cx*wv-g.vy)*(2+4*lift);
  ax+=ix*g.m/dt*.5;ay+=iy*g.m/dt*.5;
  if(r>.5&&g.k!=3){const s=(r-.5)*6.5+.5;ax-=cx*s;ay-=cy*s}
  if(g.k<2){const i=(g.x*.5+.5)*GN|0,j=(g.y*.5+.5)*GN|0;if(i>0&&j>0&&i<GN-1&&j<GN-1){const q=j*GN+i,p=260*(.25+lift);ax-=(den[q+1]-den[q-1])*p;ay-=(den[q+GN]-den[q-GN])*p}}
  if(free&&sp>.18){const l=(g.k==2?4.6:4.2)*sp;ax+=LX*l;ay+=LY*l;const al=cx*LX+cy*LY;if(al>.1){ax+=cx*3.6*sp*al;ay+=cy*3.6*sp*al}}
  if(g.h&&!(free&&sp>.18)){const hx=Math.cos(g.ha)*g.hr,hy=Math.sin(g.ha)*g.hr,s=g.k==3?(done?5:16):7*(1-sp*.75)*(.25+W);ax+=(hx-g.x)*s;ay+=(hy-g.y)*s}
  g.vx+=ax*dt;g.vy+=ay*dt;
  const fr=Math.exp(-(1-lift)*7*dt);g.vx*=fr;g.vy*=fr;
  if(sp>.12&&g.k!=3){g.vx+=ga()*dt*1.1*sp;g.vy+=ga()*dt*1.1*sp}
  g.x+=g.vx*dt;g.y+=g.vy*dt;g.a+=cl(g.vx-g.vy,-.6,.6)*dt*.7;if(g.a>.6||g.a<-.6)g.a*=.96;
  const r2=Math.hypot(g.x,g.y),ed=.945-g.s;
  if(r2>ed){if(free&&(g.x*LX+g.y*LY)/r2>.62){g.out=1;g.life=rnd(.8,1.9);g.vx=g.vx*.6+LX*.35;g.vy=g.vy*.6+LY*.35}
   else{const q=ed/r2;g.x*=q;g.y*=q;const vn=(g.vx*g.x+g.vy*g.y)/(ed*ed);if(vn>0){g.vx-=g.x*vn*1.2;g.vy-=g.y*vn*1.2}}}
  if(Math.abs(g.vx)+Math.abs(g.vy)>.01)live=1}
 return live}
function spr(g,alpha){const s=g.s*R*2.3,x=C+(g.x+(g.out?0:px))*R,y=C+(g.y+(g.out?0:py))*R;
 if(alpha!=1)X.globalAlpha=alpha;
 if(g.k==2){const q=g.s*R*3;X.drawImage(sandS,(g.i%16)*12,0,12,12,x-q/2,y-q/2,q,q)}
 else{const im=g.k==3?IM.gold:g.k?peb:IM.stones,c=g.k==3?56:g.k?peb.c:104,i=g.k==3?(g.i%16)+16*(Math.abs((g.f+spin*1.4+g.x*3)/2.1)%3|0):g.i;
  const co=Math.cos(g.a)*D,si=Math.sin(g.a)*D;X.setTransform(co,si,-si,co,x*D,y*D);X.drawImage(im,(i%8)*c,(i>>3)*c,c,c,-s/2,-s/2,s,s);X.setTransform(D,0,0,D,0,0)}
 if(alpha!=1)X.globalAlpha=1}
function draw(){
 X.setTransform(D,0,0,D,0,0);X.clearRect(0,0,2*C,2*C);
 for(const g of A)if(g.out)spr(g,cl(g.o,0,1)*.75);
 const ox=C+px*R,oy=C+py*R;X.drawImage(small.shadow,ox-R*1.18+R*.075,oy-R*1.18+R*.1,R*2.36,R*2.36);
 const pd=R*2.06;X.drawImage(small.pan,ox-pd/2,oy-pd/2,pd,pd);
 if(!done&&W<.7){const k=1-W/.7,sx=ox+R*(heapx+.05),sy=oy+R*(heapy+.06),sg=X.createRadialGradient(sx,sy,R*.2,sx,sy,R*.62);sg.addColorStop(0,`rgba(10,24,6,${.5*k*(1-cl(Math.abs(Om)/2,0,1))})`);sg.addColorStop(1,'rgba(10,24,6,0)');X.fillStyle=sg;X.beginPath();X.arc(ox,oy,R*.93,0,TAU);X.fill()}
 let gravel=0;for(const g of A){if(g.out)continue;if(g.k<2)gravel++;spr(g,g.o)}
 // water in the pan: cloudy while there is dirt to wash, then clear
 const sp=cl(Math.abs(Om)/3,0,1),mud=cl(gravel/1300,0,1);
 X.save();X.beginPath();X.arc(ox,oy,R*.87,0,TAU);X.clip();
 let g=X.createRadialGradient(ox,oy,R*.1,ox,oy,R*.87);const m=.05+mud*(.09+.3*sp);g.addColorStop(0,`rgba(139,109,66,${m})`);g.addColorStop(.75,`rgba(120,98,60,${m*.8})`);g.addColorStop(1,`rgba(120,98,60,${m*.25})`);X.fillStyle=g;X.fillRect(ox-R,oy-R,2*R,2*R);
 X.lineCap='round';
 if(sp>.03)for(let i=0;i<16;i++){const r=R*(.2+.64*((i*.618)%1)),a=spin*(1.15-.4*r/R)+i*2.4,l=.35+.5*((i*.37)%1);X.strokeStyle=i%3?`rgba(255,250,226,${.17*sp})`:`rgba(60,44,20,${.14*sp})`;X.lineWidth=R*(.006+.012*((i*.77)%1));X.beginPath();X.arc(ox,oy,r,a,a+l*Math.sign(Om||1),Om<0);X.stroke()}
 // sun on the water: rendered glints, shifting with the swirl
 const gt=spin*.9+lap*.35,g0=Math.floor(gt),gf=gt-g0,gs=IM.glint,gd=R*2.06;for(let i=0;i<2;i++){const n=((g0+i)%4+4)%4;X.globalAlpha=(i?gf:1-gf)*.8;X.drawImage(gs,(n%2)*520,(n>>1)*520,520,520,ox-gd/2,oy-gd/2,gd,gd)}X.globalAlpha=1;
 X.restore();
 if(shine>0){ // the light comes round: a slow glint runs along the riffles
  const gx=ox+Math.cos(3.927)*R*.6,gy=oy+Math.sin(3.927)*R*.6,wg=X.createRadialGradient(gx,gy,0,gx,gy,R*1.05);wg.addColorStop(0,`rgba(255,214,110,${.34*shine})`);wg.addColorStop(.45,`rgba(255,205,90,${.12*shine})`);wg.addColorStop(1,'rgba(255,205,90,0)');
  X.save();X.beginPath();X.arc(ox,oy,R*.98,0,TAU);X.clip();X.globalCompositeOperation='soft-light';X.fillStyle=wg;X.fillRect(ox-R,oy-R,2*R,2*R);X.fillRect(ox-R,oy-R,2*R,2*R);X.globalCompositeOperation='lighter';
  let stars=0;const front=2.75+(sweep%3.4)/3.4*2.9;for(const q of A){if(q.k!=3||q.out)continue;let a=Math.atan2(q.y,q.x);if(a<0)a+=TAU;const d=a-front,b=Math.exp(-d*d*26)*shine+.10*shine*Math.max(0,Math.sin(q.f+sweep*2.2));if(b<.04)continue;spr(q,Math.min(1,b*.95));
   if(q.s*R>2.6&&b>.3&&stars++<5){const z=q.s*R*(2.2+4.2*b),x=ox+q.x*R,y=oy+q.y*R;X.globalAlpha=Math.min(1,b*.95);X.drawImage(small.star,x-z,y-z,2*z,2*z);X.globalAlpha=1}}
  X.restore()}
 if(sp>.1){X.strokeStyle='rgb(255,255,240)';X.lineWidth=R*.02;for(let i=0;i<3;i++){const f=(spin*.35+i/3)%1,q=f<0?f+1:f;X.globalAlpha=(1-q)*sp*.22;X.beginPath();X.arc(ox,oy,R*(1.03+q*.2),-.35+q*.1,1.7-q*.1);X.stroke()}X.globalAlpha=1}
}
function finish(){done=true;let n=0;const G=A.filter(g=>g.k==3).sort((a,b)=>b.s-a.s);for(const g of G){const j=n++%3,u=((n*.618)%1)*2-1;g.ha=3.927+u*(.9-.06*j);g.hr=RIF[j]+rnd(-.016,.012);g.x+=0}
 for(const g of A)if(g.k<2)g.t=-1;work.classList.add('done');work.classList.remove('busy');Ot=0;auto=0;tx=ty=0;lab.textContent='Fresh pan';setTimeout(()=>{if(done)end.textContent="See Y'all At The Creek Bank!!"},calm.matches?0:900)}
let avg=16,slow=0;
function frame(t){raf=0;const real=Math.min(.35,(t-last)/1000||.016),dt=real;last=t;avg=avg*.9+real*100;
 if(avg>42&&++slow==12&&D>1){D=Math.max(1,D*.6);size()}
 if(!done&&!settle){W=Math.min(1,W+real*cl(Math.abs(Om)/3,0,1)/10);work.style.setProperty('--w',W.toFixed(3));if(W>.045)work.classList.add('used')}
 if(auto>0){auto-=dt;Ot=3.3*cl(auto*3,0,1);const a=t/1000*6;tx=Math.cos(a)*.035;ty=Math.sin(a)*.035;if(auto<=0){Ot=0;tx=ty=0}}
 lap+=dt;const N=Math.min(4,Math.ceil(real/.034));let live=0;for(let i=0;i<N;i++)live=step(Math.min(.034,real/N))||live;
 if(done){shine=Math.min(1,shine+real/1.6);sweep+=real}draw();if(W>=1&&!done)finish();
 if(live||(done&&sweep<9)||Math.abs(Om)>.02||Math.abs(pvx)+Math.abs(pvy)>.002||auto>0||drag)quiet=0;else quiet+=dt;
 if(quiet<.5&&seen)wake()}
function wake(){if(!raf&&ready)raf=requestAnimationFrame(t=>{if(t-last>200)last=t-16;frame(t)})}
function size(){const b=work.getBoundingClientRect().width;if(!b)return;R=b/2;C=R*1.4;D=Math.min(devicePixelRatio||1,2);if(R*D>620)D=Math.max(1,620/R);cv.width=cv.height=Math.round(2*C*D);
 const mk=(w,f)=>{const c=document.createElement('canvas');c.width=c.height=w;f(c.getContext('2d'),w);return c};
 const pw=Math.round(R*2.06*D);small.pan=mk(pw,(x,w)=>{x.imageSmoothingQuality='high';x.drawImage(IM.pan,0,0,w,w)});
 small.shadow=mk(300,(x,w)=>{const g=x.createRadialGradient(w/2,w/2,w*.36,w/2,w/2,w*.5);g.addColorStop(0,'rgba(8,16,10,.72)');g.addColorStop(.35,'rgba(8,16,10,.5)');g.addColorStop(1,'rgba(8,16,10,0)');x.fillStyle=g;x.fillRect(0,0,w,w)});
 small.star=mk(64,(x,w)=>{const c=w/2,g=x.createRadialGradient(c,c,0,c,c,c*.5);g.addColorStop(0,'rgba(255,244,200,.95)');g.addColorStop(.25,'rgba(255,220,130,.4)');g.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=g;x.fillRect(0,0,w,w);x.fillStyle='rgba(255,247,214,.9)';for(const[a,l]of[[0,1],[Math.PI/2,.8]]){x.save();x.translate(c,c);x.rotate(a);x.beginPath();x.moveTo(-c*l,0);x.quadraticCurveTo(0,-1.1,c*l,0);x.quadraticCurveTo(0,1.1,-c*l,0);x.fill();x.restore()}});
 peb=document.createElement('canvas');peb.c=cl(Math.round(R*.037*2.3*D),14,64);peb.width=peb.c*8;peb.height=peb.c*6;const q=peb.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(IM.stones,0,0,peb.width,peb.height);
 sandS=document.createElement('canvas');sandS.width=192;sandS.height=12;const s=sandS.getContext('2d');for(let i=0;i<16;i++){const x=i*12+6,c=['#16161b','#1d1c20','#0f1013','#2a1512','#23242b'][i%5];s.fillStyle='rgba(5,10,3,.4)';s.beginPath();s.ellipse(x+.8,6.9,4.6,3.9,i,0,TAU);s.fill();s.fillStyle=c;s.beginPath();s.ellipse(x,6,4.3,3.4,i,0,TAU);s.fill();s.fillStyle=i%4?'rgba(170,176,194,.28)':'rgba(235,238,250,.6)';s.beginPath();s.arc(x-1.2,4.7,1,0,TAU);s.fill()}
 draw()}
// --- hands
const at=e=>{const b=work.getBoundingClientRect();return[(e.clientX-b.left-b.width/2)/R,(e.clientY-b.top-b.height/2)/R]};
let sign=1,mv=0;
cv.addEventListener('pointerdown',e=>{const[x,y]=at(e);if(Math.hypot(x,y)>1.12||calm.matches||done)return;drag={x,y,gx:x,gy:y,t:e.timeStamp};auto=0;cv.setPointerCapture(e.pointerId);work.classList.add('busy');wake()});
cv.addEventListener('pointermove',e=>{if(!drag)return;const[x,y]=at(e),dt=Math.max(4,e.timeStamp-drag.t)/1000,dx=x-drag.x,dy=y-drag.y,v=Math.hypot(dx,dy)/dt;
 const cr=(drag.lx||0)*dy-(drag.ly||0)*dx;if(Math.abs(cr)>1e-5)mv=mv*.9+Math.sign(cr)*.1;if(Math.abs(mv)>.25)sign=Math.sign(mv);
 drag.v=(drag.v||0)*.7+v*.3;Ot=sign*cl(drag.v*1.25,0,4.3);drag.lx=dx;drag.ly=dy;drag.x=x;drag.y=y;drag.t=e.timeStamp;tx=cl((x-drag.gx)*.22,-.09,.09);ty=cl((y-drag.gy)*.22,-.09,.09);clearTimeout(drag.z);drag.z=setTimeout(()=>{Ot=0;if(drag)drag.v=0},130);wake()});
const up=()=>{if(!drag)return;clearTimeout(drag.z);drag=null;Ot=0;tx=ty=0;if(!done)work.classList.remove('busy');wake()};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
function fresh(){fill();Om=Ot=0;end.textContent='';lab.textContent='Swirl the pan';work.classList.remove('done','busy','used');work.style.setProperty('--w',0);draw();wake()}
function still(){ // no movement asked for: wash in three steps, no animation
 const s=done?0:W<.3?.36:W<.7?.72:1;if(!s){fresh();return}
 while(W<s){Ot=3.2;step(.033);W=Math.min(1,W+.0033)}work.style.setProperty('--w',W.toFixed(3));Ot=0;for(let i=0;i<160;i++)step(.033);for(let i=A.length;i--;)if(A[i].out)A.splice(i,1);Om=0;if(W>=1){finish();for(let i=0;i<300;i++)step(.033);shine=1;sweep=1.5}draw()}
function go(s){if(calm.matches){still();return}if(done){fresh();return}work.classList.add('busy');auto=Math.max(auto,s);wake()}
let hold=0;
btn.addEventListener('pointerdown',()=>{if(done||calm.matches)return;hold=setInterval(()=>{if(!done)go(1.2)},300)});
const rel=()=>{clearInterval(hold);hold=0};addEventListener('pointerup',rel);addEventListener('pointercancel',rel);
btn.addEventListener('click',()=>go(4));
cv.addEventListener('keydown',e=>{if(e.key=='ArrowLeft'||e.key=='ArrowRight'){e.preventDefault();if(!done)go(1.6)}else if(e.key=='Enter'||e.key==' '){e.preventDefault();go(4)}});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake()}).observe(cv);
settle=true;Promise.all(['pan','stones','gold','glint'].map(load)).then(()=>{if(!IM.pan||!IM.stones||!IM.gold||!IM.glint)return;ready=true;R=work.getBoundingClientRect().width/2||300;fill();size();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!=w||innerWidth>760){w=innerWidth;size()}});
 for(let i=0;i<30;i++)step(.033);W=0;settle=false;draw();work.classList.add('ready');if(!calm.matches)setTimeout(()=>{if(!drag&&!done&&W==0&&seen){auto=.5;wake()}},1300)});
window.__pan={get W(){return W},get n(){return A.length},go};
})();
