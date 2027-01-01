'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,{M,S}=window.CB;
const KEY=['plain','poppy','sesame','onion','garlic','everything','salt','tomatobasil','spinach','cinnamonraisin','oat','pumpernickel','marble','jalapeno','wholewheat','egg','chocolatechip','strawberry','banananut','blueberry','cheddar','asiago','power'];
/* ---------- the sandwich */
const stage=$('#stage'),cv=$('#cv'),x=cv.getContext('2d'),off=document.createElement('canvas'),o=off.getContext('2d'),parts=$('#parts'),hint=$('#hint'),openB=$('#open'),sel=$('#bread'),desc=$('#desc');
const TH={bread:.0,slab:.17,roastbeef:.22,cornedbeef:.25,pastrami:.23,turkey:.16,ham:.16,smokedturkey:.16,blackforest:.16,salami:.13,bacon:.12,lettuce:.10,tomato:.11,onion:.10,kraut:.12,slaw:.14,sprouts:.12,spinach:.13,cucumber:.10,greenpepper:.12,bananapepper:.10,olives:.09,redpepper:.09,feta:.10,swissmelt:.07,threemelt:.13};
const cos=Math.cos(14*Math.PI/180),cache={};
const load=n=>cache[n]||(cache[n]=new Promise(ok=>{const i=new Image();i.onload=()=>{const d=()=>ok(i);(i.decode?i.decode():Promise.resolve()).then(d,d)};i.onerror=()=>ok(null);i.src='assets/img/'+n+'.webp'}));
let cur=2,bread=2,L=[],goal=0,sway=0,swayT=0,sv=0,sq=0,sqv=0,W=0,H=0,dpr=1,raf=0,last=0,token=0,held=null,seen=false,lift=0;
const ids=()=>{const s=S[cur],b=s.b;return b?[b+'_b',...s.l.map(a=>a[0]),b+'_t']:[M['bot_'+KEY[bread]]?'bot_'+KEY[bread]:'bot_plain',...s.l.map(a=>a[0]),'top_'+KEY[bread]]};
const SAUCE=/^(island|mayo|ranch|parmpepper|honeymustard|mustard|horseradish)$/;
const thick=n=>/_[bt]$/.test(n)?TH.slab:/^(bot|top)_/.test(n)?0:TH[n]??.045;
function layout(){ // closed and open heights, in bagel units
  let z=0;L.forEach((l,i)=>{l.zc=z;z+=thick(l.n)});const n=L.length-1,ch=z*cos+.95,narrow=W<620;
  const uc=Math.min(W/2.55,(H-(narrow?64:40))/(ch+.25),narrow?190:330),avail=H-(narrow?30:64);
  let uo=Math.min(uc,narrow?W*.53/2.1:W*.56/2.15),gap=(avail/uo-ch)/(n*cos);if(gap>.36)gap=.36;if(gap<.15){uo=avail/(ch+n*cos*.15);gap=.15}
  geo={uc,uo,gap,ch,oh:ch+n*gap*cos,narrow};L.forEach((l,i)=>l.zo=l.zc+gap*i)}
let geo={};
function size(){const r=stage.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);off.width=cv.width;off.height=Math.min(cv.height,Math.round(700*dpr));layout();wake()}
const wake=()=>{if(!raf){last=0;raf=requestAnimationFrame(tick)}};
const mixv=(a,b,t)=>a+(b-a)*t;
function spring(l,k,t,K,C,dt){const v=k+'v';l[v]=(l[v]||0)+((t-l[k])*K-(l[v]||0)*C)*dt;l[k]+=l[v]*dt}
function tick(t){raf=0;let dt=last?Math.min(.033,(t-last)/1000):.016;last=t;let busy=false;
  for(let s=0;s<2;s++){const d=dt/2;
    sv+=((swayT-sway)*60-sv*9)*d;sway+=sv*d;sqv+=((0-sq)*420-sqv*17)*d;sq+=sqv*d;
    L.forEach((l,i)=>{
      if(l.hold)return;
      if(l.wait>0){l.wait-=d;busy=true;return}
      if(l.fall){l.fv-=30*d;l.f+=l.fv*d;busy=true;if(l.f<=0){const hit=-l.fv;l.f=0;l.fall=false;sqv+=hit*.55;}}
      if(l.leave){l.fv+=26*d;l.f+=l.fv*d;busy=true}
      const K=260-110*i/L.length,C=2*Math.sqrt(K)*.62;const g=l.open;spring(l,'open',goal,K,C,d);if(Math.abs(g-l.open)>1e-5)busy=true})}
  if(Math.abs(sway-swayT)>.0005||Math.abs(sv)>.002||Math.abs(sq)>.0005||Math.abs(sqv)>.004)busy=true;
  draw();if(busy||held)raf=requestAnimationFrame(tick)}
function place(){const a=L.length?L.reduce((s,l)=>s+l.open,0)/L.length:0,q=Math.max(0,Math.min(1,a)),u=mixv(geo.uc,geo.uo,q),h=mixv(geo.ch,geo.oh,q),cx=W*(geo.narrow?mixv(.5,.315,q):mixv(.5,.36,q)),base=H/2+h*u/2-.44*u+(geo.narrow?16:6)*(1-q);return{q,u,cx,base}}
const zof=l=>mixv(l.zc*(1-Math.max(-.3,Math.min(.45,sq))),l.zo,l.open);
function draw(){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);if(!L.length||W<50||H<50)return;const {q,u,cx,base}=place(),U=u*dpr;
  // shadow on the counter
  x.save();x.translate(cx*dpr,(base+.30*u)*dpr);x.scale(1,.2);const g=x.createRadialGradient(0,0,0,0,0,1.25*U);g.addColorStop(0,'rgba(3,26,22,.62)');g.addColorStop(.6,'rgba(3,26,22,.34)');g.addColorStop(1,'rgba(3,26,22,0)');x.fillStyle=g;x.globalAlpha=L[0].hold||L[0].wait>0||L[0].f>2?0:1;x.fillRect(-1.3*U,-1.3*U,2.6*U,2.6*U);x.restore();
  const P=L.map(l=>{const z=zof(l)+l.f;return{z,y:(base-z*cos*u)*dpr,x:(cx+sway*u*Math.pow(Math.max(0,z),1.25)*.5)*dpr}});
  L.forEach((l,i)=>{if(!l.img||l.hold||l.wait>0)return;const m=M[l.n],p=P[i],k=SAUCE.test(l.n)?.87:1,X=p.x+m[0]*U*k,Y=p.y+m[1]*U*k,w=m[2]*U*k,h=m[3]*U*k;x.globalAlpha=Math.max(0,Math.min(1,l.leave?1-l.f/3:1-(l.f-.5)/1.3));if(!x.globalAlpha)return;if(Y+h<0)return;const nx=L[i+1],np=P[i+1];
    if(!nx||!nx.img||nx.hold||nx.wait>0||nx.f>1.6){x.drawImage(l.img,X,Y,w,h);return}
    const ox=Math.floor(X),oy=Math.floor(Y),ow=Math.ceil(w)+2,oh=Math.ceil(h)+2;o.setTransform(1,0,0,1,0,0);o.globalCompositeOperation='source-over';o.clearRect(0,0,ow,oh);o.drawImage(l.img,X-ox,Y-oy,w,h);o.globalCompositeOperation='source-atop';
    const gp=Math.max(0,np.z-p.z-thick(l.n)),al=.74*Math.exp(-gp*2.6);o.translate(np.x-ox,p.y-oy-thick(l.n)*cos*U*.6+.03*U);o.scale(1,.30);const r=(1.02+gp*.25)*U,s=o.createRadialGradient(0,0,r*.45,0,0,r);s.addColorStop(0,`rgba(38,12,3,${al})`);s.addColorStop(.72,`rgba(38,12,3,${al*.72})`);s.addColorStop(1,'rgba(38,12,3,0)');o.fillStyle=s;o.fillRect(-r,-r,2*r,2*r);o.setTransform(1,0,0,1,0,0);
    x.drawImage(off,0,0,ow,oh,ox,oy,ow,oh)});x.globalAlpha=1;
  // labels and their lines
  const lis=parts.children,show=Math.max(0,Math.min(1,(q-.55)/.35)),lx=cx+(geo.narrow?1.16:1.34)*u;let ys=[];
  for(let i=1;i<L.length-1;i++)ys.push(P[i].y/dpr-thick(L[i].n)*.3*u);const need=geo.narrow?19:25;for(let k=1;k<ys.length;k++)if(ys[k-1]-ys[k]<need)ys[k]=ys[k-1]-need;
  const sh=ys.length?Math.max(0,8-ys[ys.length-1]):0;
  for(let i=1;i<L.length-1;i++){const li=lis[i-1];if(!li)continue;const y=ys[i-1]+sh;li.style.opacity=show;li.style.maxWidth=(W-lx-(geo.narrow?10:24))+'px';li.style.transform=`translate(${lx}px,${y}px) translateY(-50%)`;
    if(show>0){x.strokeStyle=`rgba(255,255,255,${.75*show})`;x.lineWidth=1.5*dpr;x.beginPath();x.moveTo((lx-6)*dpr,y*dpr);x.lineTo((lx-.10*u)*dpr,y*dpr);x.lineTo(P[i].x+(geo.narrow?.93:.98)*U,P[i].y-thick(L[i].n)*.3*U);x.stroke()}}
  const tp=P[L.length-1];lid={x:tp.x/dpr,y:tp.y/dpr,u,base};hint.style.transform=`translate(${tp.x/dpr}px,${Math.max(4,tp.y/dpr-.58*u-54)}px) translateX(-50%)`}
let lid={};
function setOpen(v,say=true){goal=v;openB.textContent=v>.5?'Put it back':'Take it apart';if(v>.5){hint.classList.remove('on');seen=true}wake()}
function tell(){const s=S[cur],b=sel.options[bread].text;desc.textContent=`The ${s.n}: ${s.l.map((a,i)=>i?a[1].replace(/^(?!Swiss|Dijon|Parmesan|Havarti|Provolone|American|Cheddar|Gouda|Black Forest)./,m=>m.toLowerCase()):a[1]).join(', ')}. ${s.d?s.d+'.':`Shown on a${/^[AEIO]/.test(b)?'n':''} ${b.toLowerCase()} bagel; also on bread, a Kaiser roll or croissant.`}${s.h?' Not available in ½ sandwiches.':''}`;$('#onwrap').style.visibility=s.b?'hidden':''}
async function build(drop=true){const tk=++token;const I=ids(),ps=I.map(load);tell();const seq=drop&&!calm,im=seq?[]:await Promise.all(ps);if(tk!==token)return;
  if(L.length&&drop&&!calm){L.forEach((l,i)=>{l.leave=true;l.fall=false;l.fv=0;l.wait=(L.length-1-i)*.022});wake();await new Promise(r=>setTimeout(r,430+L.length*22));if(tk!==token)return}
  const was=L.length===I.length&&!drop?L:null;
  L=I.map((n,i)=>({n,img:im[i],f:drop&&!calm?5.2:0,fv:-3,fall:drop&&!calm,wait:0,hold:seq,open:was?was[i].open:(calm?goal:0),openv:0}));
  const want=goal;if(seq)goal=0;
  parts.replaceChildren(...S[cur].l.map(a=>{const li=document.createElement('li');li.textContent=a[1];return li}));layout();wake();
  if(seq){for(let i=0;i<L.length;i++){const im1=await ps[i];if(tk!==token)return;L[i].img=im1;L[i].hold=false;wake();await new Promise(r=>setTimeout(r,i<L.length-1?85:560));if(tk!==token)return}if(want>.5&&goal<.5)setOpen(1)}}
$$('.names button').forEach(b=>b.addEventListener('click',()=>{cur=+b.dataset.s;$$('.names button').forEach(c=>c.setAttribute('aria-pressed',c===b));const keep=goal;build().then(()=>{openB.textContent=keep>.5?'Put it back':'Take it apart'});
  if(innerWidth<941){const r=stage.getBoundingClientRect();if(r.top<60)scrollTo({top:scrollY+r.top-80,behavior:calm?'auto':'smooth'})}}));
sel.addEventListener('change',()=>{bread=+sel.value;build(false)});
openB.addEventListener('click',()=>{setOpen(goal>.5?0:1);if(calm){L.forEach(l=>{l.open=goal});draw()}});
/* lift the top with a finger or the mouse; a sideways move rocks the stack */
const over=e=>{const r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;return{px,py,on:Math.abs(px-lid.x)<1.12*lid.u&&py>lid.y-.75*lid.u&&py<lid.base+.45*lid.u,cap:Math.abs(px-lid.x)<1.1*lid.u&&py>lid.y-.8*lid.u&&py<lid.y+.25*lid.u}};
cv.addEventListener('touchstart',e=>{const h=over(e.touches[0]);if(h.cap&&e.cancelable)e.preventDefault()},{passive:false});
cv.addEventListener('pointerdown',e=>{const h=over(e);if(!h.on||(e.pointerType==='touch'&&!h.cap))return;cv.setPointerCapture(e.pointerId);held={y:e.clientY,x:e.clientX,g:goal,t:performance.now(),m:0,range:Math.max(60,(geo.oh-geo.ch)*geo.uo*.8)};cv.classList.add('held');wake()});
cv.addEventListener('pointermove',e=>{if(held){const dy=held.y-e.clientY,dx=e.clientX-held.x;held.m=Math.max(held.m,Math.hypot(dx,dy));goal=Math.max(-.02,Math.min(1.08,held.g+dy/held.range));swayT=Math.max(-.3,Math.min(.3,dx/320));if(goal>.3)hint.classList.remove('on');wake()}
  else if(e.pointerType==='mouse'){const r=cv.getBoundingClientRect();swayT=calm?0:((e.clientX-r.left)/r.width-.5)*.11;wake()}});
const drop=()=>{if(!held)return;const h=held;held=null;cv.classList.remove('held');swayT=0;setOpen(h.m<6?(h.g>.5?0:1):Math.abs(goal-h.g)>.22?(goal>h.g?1:0):h.g);wake()};
cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop);cv.addEventListener('pointerleave',()=>{if(!held){swayT=0;wake()}});
new ResizeObserver(size).observe(stage);
build().then(()=>{setTimeout(()=>{if(!seen)hint.classList.add('on')},calm?0:300);const im=['tops','bottoms'].map(n=>'shelf-'+n).concat('spreads').map(load);Promise.all(im).then(()=>shelf.classList.add('lit'));(window.requestIdleCallback||setTimeout)(()=>{[9,4,0].forEach(i=>S[i].l.forEach(a=>load(a[0])))})});
/* ---------- bagel shelf */
const shelf=$('#shelf'),cc=i=>shelf.style.setProperty('--sp',`${i%4/3*100}% ${(i>>2)*100}%`);cc(1);
$$('.spread button').forEach(b=>b.addEventListener('click',()=>{cc(+b.dataset.c);$$('.spread button').forEach(c=>c.setAttribute('aria-pressed',c===b));if(!$('.bg[aria-pressed=true]'))[2,5,17].forEach(i=>$$('.bg')[i].setAttribute('aria-pressed','true'))}));
$$('.bg').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));
/* ---------- menus */
const tabs=$$('[role=tab]');function tab(t,f){tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$('#'+b.getAttribute('aria-controls')).classList.toggle('on',on)});const p=t.parentNode;p.scrollTo({left:t.offsetLeft-p.offsetLeft-20,behavior:calm?'auto':'smooth'});if(f)t.focus({preventScroll:true})}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>tab(t));t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();tab(tabs[(i+d+tabs.length)%tabs.length],1)}})});
/* ---------- catering */
const pp=$('#people');function feed(){const n=+pp.value;$('#ppl').textContent=n+' people';pp.setAttribute('aria-valuetext',n+' people');pp.style.setProperty('--p',(n-8)/17*100+'%');const t=$$('#trays li');const fit=t.filter(l=>n<=+l.dataset.b&&n>=+l.dataset.a);let best=fit;if(!fit.some(l=>l.dataset.a===l.dataset.b)&&n<=20){const one=t.filter(l=>l.dataset.a===l.dataset.b),up=Math.min(...one.map(l=>+l.dataset.b).filter(b=>b>=n));best=fit.concat(one.filter(l=>+l.dataset.b===up))}t.forEach(l=>l.classList.toggle('hit',best.includes(l)))}
pp.addEventListener('input',feed);feed();
/* ---------- menu, links, form */
const nav=$('#nav'),bur=$('.burger'),mb=$('.has>button');const shut=()=>{nav.classList.remove('on');bur.setAttribute('aria-expanded','false');mb.setAttribute('aria-expanded','false')};
bur.addEventListener('click',()=>{const v=nav.classList.toggle('on');bur.setAttribute('aria-expanded',v)});mb.addEventListener('click',()=>mb.setAttribute('aria-expanded',mb.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const f=nav.contains(document.activeElement);const o_=nav.classList.contains('on');shut();if(f)(o_?bur:mb).focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hasAttribute('data-stay')){e.preventDefault();return}if(a&&a.dataset.tab)tab($('#t-'+a.dataset.tab));if(a&&nav.contains(a)||!e.target.closest('header'))shut()});
const f=$('#contact'),out=$('.out');f.addEventListener('submit',e=>{e.preventDefault();let bad=null;[['name','Please enter your name.'],['email','Please enter a valid email address.']].forEach(([n,m])=>{const i=f.elements[n],ok=i.value.trim()&&i.checkValidity();i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=[i,m]});if(bad){out.textContent=bad[1];bad[0].focus();return}out.textContent='This is a design preview. Please contact Carolina Bagel Company and Deli at 252-636-0133.'});
