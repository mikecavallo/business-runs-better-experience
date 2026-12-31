(function(){
const $=(q,r)=>(r||document).querySelector(q),$$=(q,r)=>[...(r||document).querySelectorAll(q)],R=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ez=t=>1-Math.pow(1-t,3);
/* ---------- the yard ---------- */
const cv=$('#yard'),cx=cv.getContext('2d'),say=$('#say'),PH={rail:{small:'duck',big:'duck'},flat:{small:'squeeze'}};
const SAY={rail:{small:'Straight under the bottom rail.',big:'Head down, between the rails and gone.',horse:'The horse stays home.'},tyler:{small:'No gap big enough. The small dog stays.',big:'The big dog stays.',horse:'The horse stays, and gets a view.'},albemarle:{small:'Nothing to squeeze through. The small dog stays.',big:'The big dog stays, and can’t see the neighbors.',horse:'The horse stays, and looks over the top.'},flat:{small:'Between two pickets with a squeeze.',big:'Too big for the gap. The big dog stays.',horse:'The horse stays.'},puppy:{small:'Extra pickets down low. The small dog stays.',big:'The big dog stays.',horse:'The horse stays.'},chain:{small:'The small dog stays.',big:'The big dog stays.',horse:'The horse stays.'}};
const NAME={small:'small dog',big:'big dog',horse:'horse'};
let W,H,D,s,fy,off,bg,bay,old,fence='rail',who='small',swap=1,vis=true,last=0,busy=0,tail=0;
const A={x:0,z:0,dir:-1,dist:0,run:0,duck:0,up:0,state:'in',tx:0,gx:0,pass:0,mode:0,wait:0};
const mob=()=>innerWidth<=860;
function rnd(n){const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)}
function paint(){bg=document.createElement('canvas');bg.width=W*D;bg.height=H*D;const c=bg.getContext('2d');c.scale(D,D);const hz=fy-Math.min(118,30*s),g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#7fb2d6');g.addColorStop(.45,'#bcd6de');g.addColorStop(.8,'#f6e3b0');g.addColorStop(1,'#ffd98a');c.fillStyle=g;c.fillRect(0,0,W,hz+4);
 const sx=W*.8,rg=c.createRadialGradient(sx,hz-26,4,sx,hz-26,W*.42);rg.addColorStop(0,'rgba(255,250,225,.95)');rg.addColorStop(.12,'rgba(255,236,170,.7)');rg.addColorStop(1,'rgba(255,220,140,0)');c.fillStyle=rg;c.fillRect(0,0,W,hz+4);
 [[.16,.30,.5,.05],[.62,.22,.36,.035],[.9,.42,.42,.04],[.4,.52,.6,.03]].forEach(([x,y,w,h],i)=>{const X=x*W,Y=y*hz,q=c.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba(255,248,232,.62)');q.addColorStop(.6,'rgba(255,240,215,.3)');q.addColorStop(1,'rgba(255,240,215,0)');for(let j=0;j<5;j++){c.save();c.translate(X+(rnd(i*9+j)-.5)*w*W*.6,Y+(rnd(i*5+j)-.5)*h*hz*1.6);c.scale(w*W*(.2+rnd(j+i)*.22),h*hz*(.5+rnd(j*3+i)*.5));c.fillStyle=q;c.fillRect(-1,-1,2,2);c.restore()}});
 [['#a9b48e',.62,1.25,3],['#6f8a5c',.9,1,8],['#476a41',1,.72,21]].forEach(([col,k,h,sd],L)=>{c.fillStyle=col;const step=mob()?9:15;for(let i=-2;i<W/step+3;i++){const x=i*step+rnd(i+sd)*step,hh=(26+rnd(i*3+sd)*34)*h*s/4*(L==1&&rnd(i*7)>.62?1.5+rnd(i*11)*.9:1),w=step*(1+rnd(i*5+sd)*.7);
   if(L==1&&rnd(i*7)>.62){c.fillRect(x-1.1,hz-hh,2.2,hh);for(let j=0;j<7;j++){const q=w*(.32+j*.11);c.beginPath();c.ellipse(x+(rnd(i*2+j)-.5)*w*.7,hz-hh*(1.02-j*.085),q,hh*.062,(rnd(i+j)-.5)*.3,0,7);c.fill()}}
   else{c.beginPath();c.ellipse(x,hz-hh*.42,w,hh*.62,0,0,7);c.fill()}}c.fillRect(0,hz-12*s/4,W,16*s/4)});
 /* house */
 const hs=s*.9,hx=mob()?W*.1:W*.13,b=hz+5;c.fillStyle='#f4ead6';c.fillRect(hx,b-26*hs,56*hs,26*hs);c.fillStyle='#d8cbb2';c.fillRect(hx,b-26*hs,56*hs,3*hs);c.fillStyle='#665a55';c.beginPath();c.moveTo(hx-4*hs,b-26*hs);c.lineTo(hx+9*hs,b-40*hs);c.lineTo(hx+48*hs,b-40*hs);c.lineTo(hx+60*hs,b-26*hs);c.fill();c.fillStyle='#8c3a2c';c.fillRect(hx+12*hs,b-47*hs,5*hs,9*hs);[6,18,36,46].forEach(q=>{c.fillStyle='#fff';c.fillRect(hx+(q-.6)*hs,b-20.6*hs,6.2*hs,10.2*hs);c.fillStyle='#ffd67a';c.fillRect(hx+q*hs,b-20*hs,5*hs,9*hs)});c.fillStyle='#a3271d';c.fillRect(hx+27*hs,b-18*hs,6*hs,18*hs);
 const l=c.createLinearGradient(0,hz,0,H);l.addColorStop(0,'#b9bd63');l.addColorStop(.16,'#8dab4c');l.addColorStop(.5,'#5f8f3b');l.addColorStop(1,'#3a6a2c');c.fillStyle=l;c.fillRect(0,hz+3,W,H);
 c.save();c.beginPath();c.rect(0,hz+3,W,H);c.clip();for(let i=-9;i<16;i++){c.fillStyle=i%2?'rgba(255,245,170,.075)':'rgba(10,50,10,.05)';const a=W*.8+(i-3)*W*.045,q=W*.8+(i-3)*W*.21;c.beginPath();c.moveTo(a,hz);c.lineTo(a+W*.045,hz);c.lineTo(q+W*.21,H);c.lineTo(q,H);c.fill()}
 for(let i=0;i<W*2.2;i++){const y=hz+6+Math.pow(rnd(i),1.7)*(H-hz),x=rnd(i+999)*W,k=(y-hz)/(H-hz);c.strokeStyle=rnd(i+5)>.5?'rgba(226,232,130,.3)':'rgba(24,62,20,.28)';c.lineWidth=.7+k;c.beginPath();c.moveTo(x,y);c.lineTo(x+(rnd(i+2)-.5)*5*(k+.3),y-(3+9*k));c.stroke()}c.restore()}
function size(){const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,mob()?2:1.6);cv.width=W*D;cv.height=H*D;const m=mob();let top=8,bot=H;if(!m){const h=$('.hero h1+p').getBoundingClientRect(),b=$('.panel').getBoundingClientRect();top=h.bottom-r.top+16;bot=b.top-r.top}
 off=m?34:44;fy=m?H-62:bot-74;s=Math.min(4.6,(fy-top)/91);off=Math.min(off,11*s);paint();bay=bayCanvas(fence,s*D);shot=document.createElement('canvas');shot.width=Math.ceil(190*s*D);shot.height=Math.ceil(100*s*D);A.tx=A.tx?cl(A.tx,60,W-60):W*.62;if(A.state=='stay'){A.x=A.tx}draw(0)}
let shot;
function bays(f,b,fn){const w=FENCES[f].bay*s,x0=(W*.62-FENCES[f].bay*s/2)%w-w*1;for(let i=0,x=x0;x<W+w;x+=w,i++)fn(x,i)}
function fenceAt(f,b,rise){/* rise(i): 0..1 */const h=82*s,p=b.pad*s;
 cx.save();/* shadow toward the viewer */cx.globalAlpha=.24;bays(f,b,(x,i)=>{const k=rise(i);if(k<=0)return;cx.save();cx.transform(1,0,-.55,-.62*k,x,fy);cx.drawImage(b.sh||(b.sh=sil(b)),-p,-80*s,b.width/D,b.height/D);cx.restore()});cx.restore();return()=>bays(f,b,(x,i)=>{const k=rise(i);if(k<=0)return;cx.save();cx.beginPath();cx.rect(x-p,fy-90*s,b.width/D+2,90*s+1);cx.clip();cx.drawImage(b,x-p,fy-80*s+(1-k)*h,b.width/D,b.height/D);cx.restore()})}
function sil(b){const v=document.createElement('canvas');v.width=b.width;v.height=b.height;const c=v.getContext('2d');c.drawImage(b,0,0);c.globalCompositeOperation='source-in';c.fillStyle='#17360f';c.fillRect(0,0,v.width,v.height);v.pad=b.pad;return v}
function animal(t){const c=shot.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,shot.width,shot.height);c.setTransform(s*D*A.dir,0,0,-s*D,shot.width/2,shot.height-6*s*D);drawAnimal(c,who,{dist:A.dist,run:A.run,t:t,duck:A.duck,up:A.up,pant:A.state=='out'})}
function putAnimal(z){const k=1+.07*z,y=fy-off*.42+(off*1.35)*z,w=shot.width/D*k,h=shot.height/D*k;cx.save();cx.globalAlpha=.26;const len=ANIMALS[who].H*s;cx.fillStyle='#17360f';cx.beginPath();cx.ellipse(A.x-len*.12,y+2,len*(who=='horse'?.62:.98),len*(who=='horse'?.07:.13),0,0,7);cx.fill();cx.restore();cx.drawImage(shot,A.x-w/2,y+6*s*k-h,w,h)}
function draw(t){cx.setTransform(D,0,0,D,0,0);cx.drawImage(bg,0,0,W,H);animal(t);
 const cur=fenceAt(fence,bay,i=>swap>=1?1:ez(cl(swap*2.1-.55-i*.09,0,1))),prev=old&&swap<.45?fenceAt(old.k,old.b,()=>1-ez(swap/.45)):null;
 const z=A.z;if(A.state=='through'||A.state=='back'){/* leading part is already past the fence */const g=A.gx,lead=A.dir<0?[0,g]:[g,W],rest=A.dir<0?[g,W]:[0,g],out=A.state=='through';
   const part=(q)=>{cx.save();cx.beginPath();cx.rect(q[0],0,q[1]-q[0],H);cx.clip();putAnimal(z);cx.restore()};
   part(out?rest:lead);prev&&prev();cur();part(out?lead:rest)}
 else if(z<.5){putAnimal(z);prev&&prev();cur()}else{prev&&prev();cur();putAnimal(z)}}
function gapNear(){const f=FENCES[fence],w=f.bay*s,m=PH[fence]&&PH[fence][who];if(!m)return null;let best=null;bays(fence,bay,x=>{if(fence=='rail'){const g=x+w/2;if(best===null||Math.abs(g-A.tx)<Math.abs(best-A.tx))best=g}else for(let i=0;i<16;i++){const g=x+(i+.5)*4.5*s;if(best===null||Math.abs(g-A.tx)<Math.abs(best-A.tx))best=g}});return[best,m]}
function speak(){const out=PH[fence]&&PH[fence][who];say.innerHTML=`<b>${out?'Out':'In'}.</b> `;say.append(SAY[fence][who]);say.className=out?'out':'in'}
function call(x){const hl=ANIMALS[who].H*s;A.tx=cl(x,hl*.9,W-hl*.9);A.up=0;if(swap<1){A.state='wait';return}
 if(A.z>.5){A.state='go-back';const g=gapNear();if(!g){A.state='fetch';return}A.gx=g[0];A.mode=g[1];return}
 const g=gapNear();if(g){A.gx=g[0];A.mode=g[1];A.state='go'}else A.state='stayrun';kick()}
function reset(){A.state='wait';A.z=0;A.pass=0;A.duck=0;A.up=0;A.x=W+ANIMALS[who].H*s*1.1;A.dir=-1;A.run=0;say.className='';say.textContent=`Here comes the ${NAME[who]}.`}
const SP={small:62,big:92,horse:120};
function run(to,dt,k){const d=to-A.x,v=SP[who]*s*(k||1)*dt;if(Math.abs(d)<=v){A.x=to;return true}A.dir=d<0?-1:1;A.x+=A.dir*v;A.dist+=v/s;A.run=Math.min(1,A.run+dt*6);return false}
function step(dt){const L=ANIMALS[who].H*s*(who=='horse'?.85:1.25);
 if(swap<1){swap=Math.min(1,swap+dt/1.05);if(swap>=1){old=null}}
 if(A.state=='wait'){if(swap>=.8){swap=Math.max(swap,.8);if(swap>=1)call(A.tx)}}
 else if(A.state=='go'){const st=A.gx+(A.x>A.gx?L*1.02:-L*1.02);if(Math.abs(A.x-A.gx)<L){if(run(A.gx+(A.x>=A.gx?L*1.03:-L*1.03),dt,.9)){A.dir=A.x>A.gx?-1:1;A.state='through'}}else if(run(st,dt)){A.dir=A.x>A.gx?-1:1;A.state='through'}}
 else if(A.state=='through'||A.state=='back'){const e=A.gx+A.dir*L*1.03,k=Math.abs(A.x-A.gx)<L?1:0;A.duck=cl(A.duck+(k&&A.mode=='duck'?1:-1)*dt*5,0,who=='big'?1.5:1);const done=run(e,dt,A.mode=='squeeze'?.42:.62),p=cl(.5+(A.x-A.gx)*A.dir/(2*L),0,1);A.z=A.state=='through'?p:1-p;if(done){A.duck=0;if(A.state=='through'){A.z=1;A.state='outrun';speak()}else{A.z=0;A.state='stayrun';say.className='';say.textContent='Back in the yard. Tap the grass to call again.';A.home=1}}}
 else if(A.state=='outrun'){A.duck=Math.max(0,A.duck-dt*6);if(run(cl(A.tx+(A.dir<0?-1:1)*0,L,W-L),dt,.8))A.state='out'}
 else if(A.state=='go-back'){const side=A.x>A.gx?1:-1;if(run(A.gx+side*L*1.03,dt)){A.dir=-side;A.state='back'}}
 else if(A.state=='fetch'){if(run(A.tx,dt))A.state='out'}
 else if(A.state=='stayrun'){if(run(A.tx,dt)){A.state='stay';if(A.home)A.home=0;else speak()}}
 else{A.run=Math.max(0,A.run-dt*7);A.up=Math.min(1,A.up+dt*3)}}
function settled(){return swap>=1&&(A.state=='stay'||A.state=='out')&&A.run<=0&&A.up>=1}
let raf=0;function loop(n){raf=0;if(!vis)return;const dt=Math.min(.04,(n-last)/1e3||0);last=n;step(dt);draw(n/1e3);if(!raf&&!(settled()&&(tail-=dt)<0))raf=requestAnimationFrame(loop)}
function kick(){tail=6;if(!raf&&vis&&!R){last=performance.now();raf=requestAnimationFrame(loop)}if(R)jump()}
function jump(){swap=1;old=null;const g=gapNear();A.run=0;A.duck=0;A.up=1;A.x=A.tx;A.z=g?1:0;A.state=g?'out':'stay';speak();draw(0)}
function pick(k,v){if(k=='fence'){if(v==fence)return call(A.tx),kick();old={k:fence,b:bay};fence=v;bay=bayCanvas(fence,s*D);swap=0}else{who=v}$$(`[data-${k}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[k]==v));if(!(A.tx>0))A.tx=W*.62;const o=$(`[data-${k}="${v}"]`),pr=o.parentNode;if(pr.scrollWidth>pr.clientWidth)pr.scrollTo({left:o.offsetLeft-pr.clientWidth/2+o.offsetWidth/2,behavior:R?'auto':'smooth'});reset();kick()}
$$('.pickwho button').forEach(b=>b.onclick=()=>pick('who',b.dataset.who));$$('.pickfence button').forEach(b=>b.onclick=()=>pick('fence',b.dataset.fence));
let dn=null;cv.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);cv.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>12)return;const x=e.clientX-cv.getBoundingClientRect().left;ring(x);call(x);kick()});
$('#call').onclick=()=>{call(A.z>.5?A.tx:(A.tx>W/2?W*.36:W*.66));kick()};
function ring(x){const i=$('#ring');i.style.left=x+'px';i.style.top=(fy+off)+'px';i.classList.remove('go');void i.offsetWidth;i.classList.add('go')}
/* little pictures in the pickers */
$$('.pickwho canvas').forEach(v=>{const k=v.parentNode.dataset.who,c=v.getContext('2d'),q=k=='horse'?.98:k=='big'?1.75:2.5;c.scale(2,2);c.translate(k=='horse'?46:44,k=='horse'?93:70);c.scale(q,-q);drawAnimal(c,k,{dist:0,run:0,t:0,up:1})});
$$('.pickfence canvas').forEach(v=>{const k=v.parentNode.dataset.fence,c=v.getContext('2d'),b=bayCanvas(k,2.2);for(let i=-1;i<3;i++)c.drawImage(b,i*FENCES[k].bay*2.2+18-b.pad*2.2,v.height-80*2.2-4)});
size();reset();let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth==lw&&mob())return;lw=innerWidth;size();sizeC();kick()});document.fonts&&document.fonts.ready.then(()=>{size();kick()});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!R)kick()}).observe(cv);
/* ---------- colors ---------- */
const cc=$('#panel'),mat={vinyl:['tyler',{Adobe:'#b5a78e','Mocha Walnut':'#8a4f2c',White:'#fbfbfa',Tan:'#d3c7b1'}],ornamental:['flat',{Bronze:'#8f8468',Black:'#1d2023',White:'#f6f6f8'}],chain:['chain',{Galvanized:'#98a2a8',Black:'#1f2226',Brown:'#5c4636',Green:'#1f5a4c'}],wood:['wood',{Bare:'#d8ab6c'}]};
let m='vinyl',col='White',from=null,ct=1;
function sizeC(){const r=cc.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cc.width=r.width*d;cc.height=r.height*d;cc.d=d;panel()}
function strip(c,f,color,w,h,sc){const b=bayCanvas(f,sc,color),B=FENCES[f].bay*sc,n=Math.ceil(w/B)+1;c.save();for(let i=-1;i<n;i++){const x=i*B+w*.06;c.save();c.globalAlpha=.2;c.transform(1,0,-.5,-.42,x,h*.84);c.drawImage(sil(b),-b.pad*sc,-80*sc);c.restore();c.drawImage(b,x-b.pad*sc,h*.84-80*sc)}c.restore()}
function panel(){const c=cc.getContext('2d'),w=cc.width,h=cc.height,[f,cs]=mat[m];const sc=h*.7/(f=='wood'?70:58);const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#a9cbdc');g.addColorStop(.62,'#f3e6c0');g.addColorStop(.62,'#7c9d5c');g.addColorStop(.66,'#74a048');g.addColorStop(1,'#447533');c.fillStyle=g;c.fillRect(0,0,w,h);
 if(from&&ct<1){strip(c,f,from,w,h,sc);c.save();c.beginPath();c.rect(0,0,w*ez(ct),h);c.clip();c.fillStyle=g;c.fillRect(0,0,w,h);strip(c,f,cs[col],w,h,sc);c.restore()}else strip(c,f,cs[col],w,h,sc)}
let c1=null,c2=null;
function color(n,mm){const[,cs]=mat[m];if(mm){m=mm;from=null}else from=cs[col];col=n;$$('.mat').forEach(e=>e.classList.toggle('on',e.dataset.mat==m));$$('.sw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c==col&&b.closest('.mat').dataset.mat==m));$('#pname').textContent=`${n} ${{vinyl:'vinyl',ornamental:'aluminum ornamental',chain:'chain link',wood:'wood'}[m]}`;
 if(!from||R){ct=1;panel();return}ct=0;/* two still pictures, one wipe */const w=cc.width,h=cc.height,snap=k=>{const a=ct,b=from;ct=1;const o=col;panel();const v=document.createElement('canvas');v.width=w;v.height=h;v.getContext('2d').drawImage(cc,0,0);ct=a;from=b;return v};c1=c2||snap();const pv=document.createElement('canvas');pv.width=w;pv.height=h;const nw=snap();const keep=mat[m][1],oldc=from;const c=cc.getContext('2d');c.save();const tmp=col;for(const q in keep)if(keep[q]==oldc)col=q;const od=snap();col=tmp;c.restore();const t0=performance.now();(function f(){const t=Math.min(1,(performance.now()-t0)/520);c.drawImage(od,0,0);c.save();c.beginPath();c.rect(0,0,w*ez(t),h);c.clip();c.drawImage(nw,0,0);c.restore();if(t<1)requestAnimationFrame(f)})()}
$$('.sw button').forEach(b=>b.onclick=()=>{const k=b.closest('.mat').dataset.mat;color(b.dataset.c,k!=m?k:null)});sizeC();
/* ---------- gallery ---------- */
const gal=$('.jobs');$$('.filter button').forEach(b=>b.onclick=()=>{const k=b.dataset.f;$$('.filter button').forEach(x=>x.setAttribute('aria-pressed',x==b));$$('figure',gal).forEach(f=>f.hidden=k!='all'&&f.dataset.k!=k);gal.scrollTo({left:0});upd()});
const nx=$('#next'),pv=$('#prev');function upd(){pv.disabled=gal.scrollLeft<8;nx.disabled=gal.scrollLeft>gal.scrollWidth-gal.clientWidth-8}gal.addEventListener('scroll',upd,{passive:true});[[nx,1],[pv,-1]].forEach(([b,d])=>b.onclick=()=>gal.scrollBy({left:d*gal.clientWidth*.75,behavior:R?'auto':'smooth'}));addEventListener('load',upd);upd();
/* ---------- the rest ---------- */
const bu=$('.burger'),nav=$('header nav');bu.onclick=()=>{const o=nav.classList.toggle('open');bu.setAttribute('aria-expanded',o)};nav.addEventListener('click',()=>{nav.classList.remove('open');bu.setAttribute('aria-expanded',false)});
$$('[data-inert]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
$('form').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact B & B Fence Co at 910-892-9326.'});
})();
