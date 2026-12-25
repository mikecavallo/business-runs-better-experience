(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
root.classList.add('js');
// menu, form
const menu=$('#menu'),burger=$('.burger');
const shut=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded','false')};
burger.onclick=()=>burger.setAttribute('aria-expanded',String(menu.classList.toggle('open')));
menu.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){shut();burger.focus()}});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact McDhima Accounting & Tax Services at (910) 391-6098.'});
// services
const tabs=$$('.slot'),panels=$$('.sheet article'),msg=$('[name=message]');let sel=0,wake=()=>{};
function pick(i,focus){sel=i;tabs.forEach((t,n)=>{t.setAttribute('aria-selected',String(n===i));t.tabIndex=n===i?0:-1});panels.forEach((p,n)=>p.classList.toggle('on',n===i));if(focus)tabs[i].focus({preventScroll:true});wake()}
panels.forEach(p=>{
  const b=document.createElement('button');b.type='button';b.className='btn';b.textContent='Ask about this service';
  b.onclick=()=>{const t="I'd like to ask about "+p.dataset.ask+'.';if(!msg.value||msg.dataset.auto===msg.value){msg.value=t;msg.dataset.auto=t}$('#contact').scrollIntoView();$('[name=name]').focus({preventScroll:true})};
  p.lastElementChild.append(b);
});
tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>pick(i));
  t.addEventListener('keydown',e=>{const n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:6}[e.key];if(n===undefined)return;e.preventDefault();pick((n+7)%7,true)});
});
// the year
const day=$('#day'),tape=$('#tape'),date=$('#date'),calm=matchMedia('(prefers-reduced-motion:reduce)');let held=false;
const setDay=v=>{day.value=v;tape.style.setProperty('--d',(v-.5)/365);date.textContent=new Date(Date.UTC(2025,0,Math.round(v))).toLocaleDateString('en-US',{month:'long',day:'numeric',timeZone:'UTC'})};
day.addEventListener('input',()=>{held=true;setDay(+day.value)});setDay(105);
new IntersectionObserver((es,o)=>es.forEach(e=>{
  if(!e.isIntersecting)return;o.disconnect();if(calm.matches||held)return;const t0=performance.now()+700;
  const run=t=>{if(held)return;const k=Math.min(1,Math.max(0,(t-t0)/2200)),q=1-(1-k)**3;setDay(Math.round(105+(216-105)*q));if(k<1)requestAnimationFrame(run)};requestAnimationFrame(run);
}),{threshold:.9}).observe(tape);

// the papers: pictures rendered ahead of time, moved on a canvas
const desk=$('#desk'),tray=$('#tray'),cv=$('#cv'),cx=cv.getContext('2d'),off=document.createElement('canvas'),ox=off.getContext('2d'),mixB=$('#mix');
if(!cx||!ox)return;
const phone=matchMedia('(max-width:860px)');
const KIND=[['rec1',7,18.5],['rec2',7,14.5],['pay1',12.5,9.5],['pay2',12.5,9.5],['let1',12,16],['let2',12,16],['tax1',12,16],['tax2',12,16],['leg1',11.5,16],['leg2',11.5,16],['cer1',13,10],['cer2',13,10],['not1',10.5,10.5],['not2',10.5,10.5]];
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,g=()=>(rnd()+rnd()+rnd()-1.5)/1.5;
const P=[];
for(let n=0;n<6;n++)for(let t=0;t<7;t++){
  const k=t*2+(n%2);
  P.push({k,t,n,w:KIND[k][1],h:KIND[k][2],hx:g()*15,hy:g()*9.5,hr:g()*1.5,jx:g()*.35,jy:g()*.35,jr:g()*.035,u:rnd()*2-1,v:rnd()*2-1,mr:g()*2.4,arc:g(),ox:0,oy:0,or:0,z:0});
}
// heap order: receipts end up on top, a few papers have slid out onto the desk
const heap=P.slice().sort((a,b)=>(a.n+(a.t===0?2.6:0)+rnd()*1.6)-(b.n+(b.t===0?2.6:0)+rnd()*1.6));
heap.forEach((p,i)=>{p.z=i;p.d=(P.length-1-i)*.034});
const spill=heap.slice(2,5);[[-14.5,14.2,.5],[17.5,13.4,-.42],[19,-3.5,.9]].forEach((s,i)=>{spill[i].hx=s[0];spill[i].hy=s[1];spill[i].hr=s[2]});
const DUR=.85,END=P[0]&&P.length*.034+DUR,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;
let W=0,H=0,vh=innerHeight,dpr=1,box=null,slot=[],img={},pre={},shd={},ready=false,raf=0,last=0;
let T=0,goT=0,M=0,goM=0,fan=[0,0,0,0,0,0,0],drag=null;
function pose(p){
  const a=ease(cl((T-p.d)/DUR)),m=ease(cl(M*1.5-(p.z/P.length)*.5)),s=slot[p.t],f=fan[p.t],c=p.n-2.5,sc=slot.s;
  let x=box.x+p.hx*box.s,y=box.y+p.hy*box.s,r=p.hr,k=box.s;
  const fly=Math.sin(Math.PI*cl(a));
  const sx=s.x+(p.jx+f*c*.62)*sc,sy=s.y+(p.jy-c*.16+f*Math.abs(c)*.12)*sc,sr=p.jr+f*c*.085;
  x+=(sx-x)*a+fly*p.arc*box.s*5;y+=(sy-y)*a;r+=(sr-r)*a;k+=(sc-k)*a;
  if(m>0){const B=slot.b,mx=B.x+B.w*(.5+p.u*.47),my=B.y+B.h*(.5+p.v*.42);x+=(mx-x)*m;y+=(my-y)*m;r+=(p.mr-r)*m}
  const hi=Math.max(fly,Math.sin(Math.PI*m)*.7)+(p.lift||0);
  return{x:x+p.ox,y:y+p.oy,r:r+p.or,k:k*(1+.2*hi),hi,flat:cl((a-.72)/.24)*(1-cl(m*3))};
}
const order=()=>{const mix=M>.5;return P.slice().sort((a,b)=>rank(a,mix)-rank(b,mix))};
function rank(p,mix){if(drag&&drag.p===p)return 1e4;const a=cl((T-p.d)/DUR);if(a>0&&a<1)return 1000+p.z;return a>=1&&!mix?p.n*10+p.t:p.z}
function sprite(n,x,y,r,k,a){const s=pre[n];ox.globalAlpha=a;ox.setTransform(1,0,0,1,0,0);ox.scale(dpr,dpr);ox.translate(x,y);ox.rotate(r);const w=s.cw*k,h=s.ch*k;ox.drawImage(s.im,-w/2,-h/2,w,h)}
function draw(full){
  const y0=full?0:cl(-desk.getBoundingClientRect().top-60,0,H),y1=full?H:cl(y0+vh+120,0,H);if(y1<=y0)return;
  const py=Math.floor(y0*dpr),ph=Math.ceil(y1*dpr)-py;
  ox.setTransform(1,0,0,1,0,0);ox.globalAlpha=1;ox.clearRect(0,py,off.width,ph);ox.save();ox.beginPath();ox.rect(0,py,off.width,ph);ox.clip();ox.imageSmoothingQuality='low';
  for(const p of order()){
    const q=pose(p),R=(p.w+p.h)*q.k*.62;if(q.y+R<y0||q.y-R>y1)continue;
    const n=KIND[p.k][0],lift=.1+.012*p.n+q.hi*1.7,s=shd[n];
    ox.globalAlpha=.42-.17*cl(q.hi);ox.setTransform(dpr,0,0,dpr,0,0);ox.translate(q.x+lift*q.k*.75,q.y+lift*q.k*.9);ox.rotate(q.r);const e=1+q.hi*.05,w=s.cw*q.k*e,h=s.ch*q.k*e;ox.drawImage(s.im,-w/2,-h/2,w,h);
    if(q.flat<1)sprite(n+'-c',q.x,q.y,q.r,q.k,1);if(q.flat>0)sprite(n+'-f',q.x,q.y,q.r,q.k,q.flat);
  }
  if(img.clip)for(let t=0;t<7;t++){ // a clip closes each stack; it comes off the one you are reading
    const last=P[35+t],a=cl((T-last.d-DUR)/.25)*(1-cl(M*6))*(1-fan[t]);if(a<=.01)continue;
    const s=slot[t],K=slot.s,w=4*K*(1+.5*(1-a)),h=w*338/360;ox.globalAlpha=a;ox.setTransform(dpr,0,0,dpr,0,0);ox.drawImage(img.clip,s.x-w/2,s.y-last.h*K/2-h*.42-K*.4,w,h);
  }
  ox.restore();ox.globalAlpha=1;
  cx.clearRect(0,py,cv.width,ph);cx.drawImage(off,0,py,off.width,ph,0,py,off.width,ph);
}
wake=()=>{if(!raf&&ready)raf=requestAnimationFrame(tick)};
const step=(v,to,d)=>Math.abs(to-v)<=d?to:v+Math.sign(to-v)*d;
function tick(t){
  raf=0;const dt=last?Math.min(.05,(t-last)/1000):.016;last=t;let move=!!drag,c=calm.matches;
  const nT=c?goT:step(T,goT,dt*(goT<T?1.6:1)),nM=c?goM:step(M,goM,dt*1.15);if(nT!==T||nM!==M)move=true;T=nT;M=nM;
  for(let i=0;i<7;i++){const to=i===sel&&T>=END&&!goM?1:0,n=c?to:Math.abs(to-fan[i])<.004?to:fan[i]+(to-fan[i])*(1-Math.exp(-dt*9));if(n!==fan[i]){fan[i]=n;move=true}}
  for(const p of P){
    const up=drag&&drag.p===p?1:0;p.lift=p.lift||0;if(p.lift!==up){p.lift=c?up:Math.abs(up-p.lift)<.01?up:p.lift+(up-p.lift)*(1-Math.exp(-dt*14));move=true}
    if(up){const d=drag,q=1-Math.exp(-dt*26),mx=d.x-p.ox,my=d.y-p.oy;p.ox+=mx*q;p.oy+=my*q;d.tilt+=(cl(mx*.006,-.4,.4)-d.tilt)*(1-Math.exp(-dt*10));p.or=d.r0+d.tilt}
    else if((p.ox||p.oy||p.or)&&!(p.stay&&T===0)){const q=c?1:1-Math.exp(-dt*7);p.ox-=p.ox*q;p.oy-=p.oy*q;p.or-=p.or*q;if(Math.abs(p.ox)+Math.abs(p.oy)<.3&&Math.abs(p.or)<.003)p.ox=p.oy=p.or=0;move=true}
    if(T>0)p.stay=false;
  }
  if(move){draw(false);wake();return}
  last=0;draw(true); // settled: one full frame, then nothing until something changes
}
function scrolled(){
  const r=slot.el.getBoundingClientRect(),y=r.top+r.height*.45,on=goT>0;
  const w=y<vh*(on?1.05:.8);if(w!==on){goT=w?END+.3:0;if(!w&&goM){goM=0;label()}wake()}
}
const label=()=>{mixB.textContent=goM?'Sort them again':'Mix them up'};
mixB.onclick=()=>{goM=goM?0:1;label();wake()};
$('#go').onclick=()=>{const r=slot.el.getBoundingClientRect();scrollTo({top:scrollY+r.top-Math.max(130,(vh-r.height)*.42),behavior:calm.matches?'auto':'smooth'})};
function size(){
  const w=desk.clientWidth,h=desk.clientHeight;vh=innerHeight;if(!w||!h)return;
  const d=Math.min(2,devicePixelRatio||1,Math.sqrt(6.2e6/(w*h)));
  const D=desk.getBoundingClientRect(),b=$('.box',tray).getBoundingClientRect(),z=b.width/1487;
  box={x:b.left-D.left+743*z,y:b.top-D.top+620*z,s:26.4*z};
  slot=tabs.map(t=>{const r=t.getBoundingClientRect(),l=t.lastElementChild.getBoundingClientRect();return{x:r.left-D.left+r.width/2,y:(r.top+l.top)/2-D.top+4}});
  const r0=tabs[0].getBoundingClientRect(),l0=tabs[0].lastElementChild.getBoundingClientRect(),r6=$('.slots').getBoundingClientRect();
  slot.s=Math.min(r0.width*.9/14,(l0.top-r0.top)*.9/18.5);slot.el=$('.slots');slot.b={x:r6.left-D.left,y:r6.top-D.top,w:r6.width,h:r6.height-(phone.matches?20:70)};
  if(w!==W||h!==H||d!==dpr||!cv.width){W=w;H=h;dpr=d;cv.width=off.width=Math.round(w*d);cv.height=off.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px'}
  if(ready){scale();draw(true);scrolled()}
}
function scale(){ // shrink each picture once to the largest size it is shown at
  const need=box.s*dpr*1.12;
  for(const n in img){
    if(n==='clip')continue;const im=img[n],k=KIND.find(q=>q[0]===n.slice(0,4)),cw=k[1]+1.6,ch=k[2]+1.6,w=Math.round(cw*need);
    let c=im;if(w<im.width*.9){c=document.createElement('canvas');c.width=w;c.height=Math.round(ch*need);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height)}
    pre[n]={im:c,cw,ch};
    if(n.endsWith('-f')){const s=document.createElement('canvas'),q=4;s.width=Math.round((cw+2)*q);s.height=Math.round((ch+2)*q);const x=s.getContext('2d');x.drawImage(im,q,q,cw*q,ch*q);x.globalCompositeOperation='source-in';x.fillStyle='#0a2a1c';x.fillRect(0,0,s.width,s.height);shd[n.slice(0,4)]={im:s,cw:cw+2,ch:ch+2}}
  }
}
// pick papers up with a mouse
function hit(e){
  if(!ready)return null;const D=desk.getBoundingClientRect(),x=e.clientX-D.left,y=e.clientY-D.top,L=order();
  for(let i=L.length-1;i>=0;i--){const p=L[i],q=pose(p),c=Math.cos(-q.r),s=Math.sin(-q.r),dx=x-q.x,dy=y-q.y;if(Math.abs(dx*c-dy*s)<p.w*q.k/2&&Math.abs(dx*s+dy*c)<p.h*q.k/2)return p}
  return null;
}
const free=e=>!e.target.closest('a,.btn');
desk.addEventListener('pointerdown',e=>{
  if(e.button||e.pointerType==='touch'||!free(e))return;const p=hit(e);if(!p)return;
  drag={p,id:e.pointerId,cx:e.clientX,cy:e.clientY,x0:p.ox,y0:p.oy,x:p.ox,y:p.oy,r0:p.or,tilt:0,moved:false};if(!e.target.closest('.slot'))e.preventDefault();desk.classList.add('drag');wake();
});
addEventListener('pointermove',e=>{
  if(!drag){if(e.pointerType==='mouse'&&ready&&!raf)desk.classList.toggle('over',!!(e.target.closest&&e.target.closest('#desk')&&free(e)&&hit(e)));return}
  const dx=e.clientX-drag.cx,dy=e.clientY-drag.cy;if(Math.abs(dx)+Math.abs(dy)>5)drag.moved=true;drag.x=drag.x0+dx;drag.y=drag.y0+dy;
});
const drop=()=>{if(!drag)return;const d=drag;d.p.stay=T===0&&d.moved;d.p.or=T===0?d.r0:d.p.or;drag=null;desk.classList.remove('drag');if(d.moved){desk.addEventListener('click',e=>{e.stopPropagation();e.preventDefault()},{capture:true,once:true});setTimeout(()=>desk.dispatchEvent(new Event('click')),0)}wake()};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
addEventListener('scroll',()=>{if(ready)scrolled()},{passive:true});
tray.addEventListener('click',()=>{if(matchMedia('(pointer:coarse)').matches)$('#go').click()});
(async()=>{
  const suf=phone.matches&&innerWidth*devicePixelRatio<1300?'-s':'',N=['clip'];KIND.forEach(k=>N.push(k[0]+'-c',k[0]+'-f'));
  await Promise.all(N.map(async n=>{const i=new Image();i.src='assets/'+n+(n==='clip'?'':suf)+'.webp';await i.decode();img[n]=i}));
  if(document.fonts)await document.fonts.ready;
  size();ready=true;scale();scrolled();if(goT){T=goT}draw(true);root.classList.add('live');mixB.hidden=false;new ResizeObserver(size).observe(desk);
})().catch(()=>{});
})();
