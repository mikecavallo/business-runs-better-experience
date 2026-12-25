(() => {
const $=s=>document.querySelector(s), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- the brow ---------- */
const cv=$('#brow'),cx=cv.getContext('2d');
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647, G=()=>(R()+R()+R()-1.5)/1.5;
const lerp=(a,b,t)=>a+(b-a)*t, cl=(v,a=0,b=1)=>v<a?a:v>b?b:v, sm=t=>{t=cl(t);return t*t*(3-2*t)};
const P=[[95,262],[330,150],[655,38],[912,236]];
const spine=u=>{const v=1-u,a=v*v*v,b=3*v*v*u,c=3*v*u*u,d=u*u*u;return[a*P[0][0]+b*P[1][0]+c*P[2][0]+d*P[3][0],a*P[0][1]+b*P[1][1]+c*P[2][1]+d*P[3][1]]};
const tang=u=>{const a=spine(cl(u-.01)),b=spine(cl(u+.01));return Math.atan2(b[1]-a[1],b[0]-a[0])};
const half=u=>u<.22?lerp(33,42,sm(u/.22)):lerp(42,3,Math.pow((u-.22)/.78,1.25));
const at=(u,v)=>{const p=spine(u),t=tang(u),h=half(u)*v;return[p[0]-Math.sin(t)*h,p[1]+Math.cos(t)*h]};
const grow=(u,v)=>lerp(-1.42+v*.12,tang(u)-v*.42-.06,sm(u/.42));
const H=[];
const add=(k,u,v,len,w,extra={})=>{const[x,y]=at(u,v);H.push({k,u,x,y,a:grow(u,v),n:G(),len,long:R()<.34?.35+R()*.75:R()*.12,w,c:(R()*5)|0,b:G()*.12+.2,off:0,vel:0,g:0,m:1,lg:1,al:1,dx:0,dy:0,gone:0,...extra})};
for(let i=0;i<640;i++){const u=Math.pow(R(),.92)*.985,v=(R()*2-1)*.96;if(Math.sin(u*31+v*2)*.5+R()<.12)continue;add('hair',u,v,lerp(50,66,sm(u*2.2))*(u>.72?lerp(1,.62,(u-.72)/.28):1)*(.8+R()*.35),2.5+R()*1.5)}
for(let i=0;i<460;i++)add('fill',R()*.985,(R()*2-1)*.94,44+R()*16,2+R()*1.3);
for(let i=0;i<120;i++){const up=R()<.36,u=.03+R()*.94;add('stray',u,(up?-1:1)*(1.35+R()*(up?.8:1.9))*(u>.8?1.9:1),20+R()*20,1.7+R()*.8)}
for(let i=0;i<16;i++)add('stray',0,0,22+R()*14,1.8,{x:36+R()*50,y:200+R()*84,a:-1.3+G()*.5});
const TW=[[.16,1.75],[.3,1.6],[.42,1.9],[.55,1.75],[.67,2.1],[.8,2.9],[.36,-1.6],[.6,-1.7],[.88,-3.4]];
TW.forEach(([u,v])=>add('pluck',u,v,38+R()*8,3,{long:0}));
/* closed eye */
const lid=t=>{const v=1-t;return[v*v*215+2*v*t*505+t*t*838,v*v*452+2*v*t*648+t*t*436]};
for(let i=0;i<92;i++){const t=cl(.05+i/92*.94+G()*.006),[x,y]=lid(t);H.push({k:'lash',u:t,x,y,a:lerp(2.25,.32,sm(t*1.02))+G()*.1,n:0,len:lerp(38,88,sm(t*1.35))*(t>.94?.8:1)*(.82+R()*.3),long:0,w:3.4+R(),c:(R()*5)|0,b:-.42,off:0,vel:0,g:0,m:0,lg:0,al:1,dx:0,dy:0,gone:0})}

const TONE=['#5d463a','#4e392f','#6a5143','#433027','#574034'],DARK=['#2e211c','#241a17','#382822','#1e1614','#2b1f1b'];
const mix=(a,b,t)=>{const f=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),A=f(a),B=f(b);return`rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],t)))})`};
let eo=0,W,Hh,S,OX,OY,dpr,stage=0,t0=0,tone=0,wax=null,last=0,raf=0,born=0;
const MESS=[1,.62,.42,.2,.1];
function size(){dpr=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;Hh=cv.clientHeight;cv.width=W*dpr;cv.height=Hh*dpr;
 if(innerWidth>900){S=Math.min(W*.71/1000,(Hh-190)/640);OX=W-1000*S-W*.012;OY=78+(Hh-190-78-600*S)*.42;}else{S=W/985;OX=-4*S;OY=W*.56-590*S;}eo=innerWidth>900?0:-104;
 wake()}
function wake(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
function hairPath(p,h){const a=h.a+h.n*.62*h.m+h.off,L=h.len*(1+h.long*h.lg)*h.g;if(L<.6)return;
 const x=h.x+h.dx,y=h.y+h.dy+(h.k==='lash'?eo:0),w=Math.max(h.w,1.05/S)*.5,b=h.b*(h.k==='lash'?1:1-.4*h.m),sx=Math.sin(a),cxs=Math.cos(a);
 const mx=x+cxs*L*.52+sx*L*b*.5,my=y+sx*L*.52-cxs*L*b*.5,tx=x+Math.cos(a+b*.8)*L,ty=y+Math.sin(a+b*.8)*L;
 const q=L*.2,qx=x+cxs*q+sx*q*b*.25,qy=y+sx*q-cxs*q*b*.25,r=h.k==='lash'?w*.75:w*.12;
 p.moveTo(x-sx*r,y+cxs*r);p.lineTo(qx-sx*w,qy+cxs*w);p.quadraticCurveTo(mx-sx*w*.8,my+cxs*w*.8,tx,ty);p.quadraticCurveTo(mx+sx*w*.8,my-cxs*w*.8,qx+sx*w,qy-cxs*w);p.lineTo(x+sx*r,y-cxs*r);p.closePath()}
function band(p,u0,u1,s,near,far){const N=40;for(let i=0;i<=N;i++){const u=lerp(u0,u1,i/N),h=half(u),q=at(u,s*(h+near)/h);i?p.lineTo(...q):p.moveTo(...q)}
 for(let i=N;i>=0;i--){const u=lerp(u0,u1,i/N),h=half(u),q=at(u,s*(h+far*(.72+.28*Math.sin(u*Math.PI)))/h);p.lineTo(...q)}p.closePath()}
function pull(h,now,d=0){if(!h.gone)h.gone=now+d}
function frame(now){raf=0;const dt=Math.min(40,now-last)/16.7;last=now;let busy=false;const el=now-t0;
 for(const h of H){
  const ready=calm||el>h.u*620, want={hair:1,lash:1,stray:1,pluck:1,fill:stage===4?1:0}[h.k];
  const gOK=calm||now-born>h.u*900+(h.k==='lash'?500:0);
  if(gOK&&(h.k!=='fill'||ready)&&Math.abs(want-h.g)>.004){h.g=calm?want:lerp(h.g,want,1-Math.pow(.88,dt));busy=true}
  if(ready){const mt=h.k==='lash'?0:MESS[stage],lt=stage>0?0:1;
   if(Math.abs(mt-h.m)>.003||Math.abs(lt-h.lg)>.003){const k=calm?1:1-Math.pow(.86,dt);h.m=lerp(h.m,mt,k);h.lg=lerp(h.lg,lt,k);busy=true}}else busy=true;
  if(h.off||h.vel){h.vel=(h.vel-h.off*.022*dt)*Math.pow(.86,dt);h.off+=h.vel*dt;if(Math.abs(h.off)<.0015&&Math.abs(h.vel)<.0015)h.off=h.vel=0;else busy=true}
  if(h.gone&&h.al>0){busy=true;if(now>h.gone){const e=calm?1:cl((now-h.gone)/420);h.dy=-70*e*e-10*e;h.dx=h.n*16*e;h.al=1-e}}
 }
 const tt=stage===4?1:0;if(Math.abs(tone-tt)>.004){tone=calm?tt:lerp(tone,tt,1-Math.pow(.95,dt));busy=true}
 cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,Hh);cx.translate(OX,OY);cx.scale(S,S);
 /* lid shading and lines */
 cx.lineCap='round';cx.strokeStyle='#1c2c3533';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(248,402+eo);cx.quadraticCurveTo(515,500+eo,812,378+eo);cx.stroke();
 cx.strokeStyle=mix('#4a3831','#1e1614',tone);cx.lineWidth=5.5;cx.beginPath();const le=t=>{const q=lid(t);return[q[0],q[1]+eo]};cx.moveTo(...le(0));for(let i=1;i<=30;i++)cx.lineTo(...le(i/30));cx.stroke();
 for(let c=0;c<5;c++){const p=new Path2D();for(const h of H)if(h.c===c&&h.al===1)hairPath(p,h);cx.fillStyle=mix(TONE[c],DARK[c],tone);cx.fill(p)}
 for(const h of H)if(h.al<1&&h.al>0){const p=new Path2D();hairPath(p,h);cx.globalAlpha=h.al;cx.fillStyle=TONE[h.c];cx.fill(p);cx.globalAlpha=1}
 if(wax){const e=now-wax,a=sm(e/650),z=sm((e-900)/620);
  if(e<1540){busy=true;const p=new Path2D();const u0=z*.99,u1=Math.max(u0+.001,a*.99);band(p,u0,u1,1,5,92);band(p,u0,u1,-1,5,46);cx.fillStyle='#dcae4be0';cx.fill(p);cx.strokeStyle='#dcae4b';cx.lineJoin='round';cx.lineWidth=9;cx.stroke(p);
   cx.save();cx.clip(p);cx.strokeStyle='#fff3c8aa';cx.lineWidth=5;cx.beginPath();for(let i=0;i<=40;i++){const u=lerp(u0,u1,i/40),h=half(u),q=at(u,(h+26)/h);i?cx.lineTo(...q):cx.moveTo(...q)}cx.stroke();cx.restore();
   for(const h of H)if(h.k==='stray'&&!h.gone&&z>0&&h.u<=u0)pull(h,now)}
  else{wax=null;for(const h of H)if(h.k==='stray')pull(h,now)}}
 if(busy||wax)raf=requestAnimationFrame(frame)}

const NOTE=['Go ahead and be yourself. Run a finger or cursor across the brow to comb it.','Trimmed. The long ones are even now.','Waxed above and below. Nine strays are left, so tap one to tweeze it.','Tweezed. There’s your arch.','And be your best self.'];
const bs=[...$('#steps').children],note=$('#note');
function go(n){const from=stage;stage=n;t0=performance.now();bs.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));note.textContent=NOTE[n];
 if(n<2||n<from)for(const h of H)if((h.k==='stray'&&n<2)||(h.k==='pluck'&&n<3)){if(h.gone){h.gone=0;h.al=1;h.dx=h.dy=0;h.g=calm?1:0}}
 if(n>=2&&H.some(h=>h.k==='stray'&&!h.gone)){if(calm)H.forEach(h=>h.k==='stray'&&pull(h,t0-1));else wax=t0}else if(n<2)wax=null;
 if(n>=3)H.filter(h=>h.k==='pluck'&&!h.gone).forEach((h,i)=>pull(h,t0+(calm?-1:(wax?1500:120)+i*95)));
 wake()}
bs.forEach((b,i)=>b.onclick=()=>go(i));
let lx,ly,dn;
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left-OX)/S,(e.clientY-r.top-OY)/S]};
const comb=e=>{const[x,y]=pos(e);if(lx!=null){const dx=x-lx,dy=y-ly,sp=Math.min(60,Math.hypot(dx,dy));if(sp>.5){const d=Math.atan2(dy,dx);
  for(const h of H){const qx=h.x+Math.cos(h.a)*h.len*.4-x,qy=h.y+(h.k==='lash'?eo:0)+Math.sin(h.a)*h.len*.4-y,r=qx*qx+qy*qy;if(r<8100){const f=1-Math.sqrt(r)/90;h.vel+=Math.sin(d-(h.a+h.off))*f*sp*.0085;h.vel=cl(h.vel,-.3,.3);if(Math.abs(h.off)>1.25)h.vel*=.5}}wake()}}
 lx=x;ly=y};
cv.addEventListener('pointermove',comb);cv.addEventListener('pointerleave',()=>lx=null);
cv.addEventListener('pointerdown',e=>{[lx,ly]=pos(e);dn=[lx,ly]});
cv.addEventListener('pointerup',e=>{const[x,y]=pos(e);if(dn&&Math.hypot(x-dn[0],y-dn[1])<14&&stage===2&&!wax){let b,bd=innerWidth>900?52:75;for(const h of H)if(h.k==='pluck'&&!h.gone){const d=Math.hypot(h.x+Math.cos(h.a)*h.len*.5-x,h.y+Math.sin(h.a)*h.len*.5-y);if(d<bd){bd=d;b=h}}
  if(b){pull(b,performance.now());const n=H.filter(h=>h.k==='pluck'&&!h.gone).length;note.textContent=n?`Got it. ${n} stray${n>1?'s':''} left.`:'';if(!n)go(3);wake()}}
 if(e.pointerType!=='mouse')lx=null});
addEventListener('resize',size);
born=performance.now()+150;size();

/* ---------- menus: their other pages are shown but go nowhere in this preview ---------- */
const nav=$('#nav'),mb=$('#mbtn'),menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
document.addEventListener('click',e=>{if(e.target.closest('[data-x]'))e.preventDefault();
 const sb=e.target.closest('.sub>button');document.querySelectorAll('.sub>button').forEach(b=>b.setAttribute('aria-expanded',b===sb&&b.getAttribute('aria-expanded')!=='true'));
 if(e.target.closest('#nav a:not([data-x])'))menu(false)});
mb.onclick=()=>menu(!nav.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const o=document.querySelector('.sub>button[aria-expanded=true]');if(o){o.setAttribute('aria-expanded','false');o.focus()}else if(nav.classList.contains('open')){menu(false);mb.focus()}});

/* ---------- room photos: click, swipe or arrow keys ---------- */
const vw=$('#view'),ph=[...vw.children],pk=[...$('#pickr').children];let room=0;
function look(n){room=(n+ph.length)%ph.length;ph.forEach((p,i)=>{p.style.clipPath=i>room?'inset(0 0 0 100%)':'inset(0)';p.style.transform=i<room?'translateX(-6%)':'none';p.setAttribute('aria-hidden',i!==room)});pk.forEach((b,i)=>b.setAttribute('aria-pressed',i===room))}
pk.forEach((b,i)=>b.onclick=()=>look(i));let sx0=null;
vw.addEventListener('pointerdown',e=>{sx0=e.clientX;if(e.pointerType==='mouse')e.preventDefault()});
addEventListener('pointerup',e=>{if(sx0!=null){const d=e.clientX-sx0;if(Math.abs(d)>36)look(room+(d<0?1:-1));sx0=null}});
vw.addEventListener('pointercancel',()=>sx0=null);
vw.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();look(room+d)}});look(0);

/* ---------- hard wax, soft wax ---------- */
const pa=$('#patch'),pc=document.createElement('canvas'),px=pc.getContext('2d');pa.replaceChildren(pc);pc.setAttribute('aria-hidden','true');
const HR=[];for(let i=0;i<900;i++)HR.push({t:R(),a:-1.57+.35+G()*.45,l:.45+R()*.5,w:1.6+R()*1.7,c:(R()*5)|0,o:R()});HR.sort((a,b)=>a.o-b.o);
let soft=0,ws=0,wt=0,wr=0,pw,ph2,pd;const SAY=[['Hard wax, on one delicate area.','Soft wax, in one long strip.'],['It’s on. Now pull.','It’s on. Now pull.'],['Smooth.','Smooth.']],BT=['Spread the wax','Pull','Let it grow back'];
const zone=()=>soft?[.04,.96]:[.39,.61];
function psize(){const d=Math.min(devicePixelRatio||1,2);pw=pa.clientWidth;ph2=pa.clientHeight-4;pd=d;pc.width=pw*d;pc.height=pa.clientHeight*d;pdraw(performance.now())}
function pdraw(now){wr=0;const e=calm?1:cl((now-wt)/(ws===2?900:ws===1?750:900)),k=sm(e),[z0,z1]=zone(),x0=z0*pw,x1=z1*pw,ht=ph2*.8,wh=ph2*.42;
 px.setTransform(pd,0,0,pd,0,0);px.clearRect(0,0,pw,ph2+4);
 const lift=ws===2?k:0,fr=x0+(x1-x0)*lift,N=pw<600?420:900;
 for(let c=0;c<5;c++){px.fillStyle=TONE[c];px.beginPath();for(let i=0;i<N;i++){const h=HR[i];if(h.c!==c)continue;const x=h.t*pw,inz=x>x0&&x<x1;let gr=1;if(inz&&ws===2&&x<fr)continue;if(inz&&ws===0&&grown)gr=k;const L=h.l*ht*gr;if(L<1)continue;
   const tx=x+Math.cos(h.a)*L,ty=ph2+Math.sin(h.a)*L,mx=x+Math.cos(h.a-.25)*L*.55,my=ph2+Math.sin(h.a-.25)*L*.55,w=h.w*.6;px.moveTo(x-w,ph2);px.quadraticCurveTo(mx-w*.8,my,tx,ty);px.quadraticCurveTo(mx+w*.8,my,x+w,ph2)}px.fill()}
 if(ws===1||(ws===2&&e<1)){const a=ws===1?x0:fr,b=ws===1?x0+(x1-x0)*k:x1,r=16;px.fillStyle='#dcae4be8';px.beginPath();
  if(b-a>2){px.moveTo(a,ph2);px.lineTo(a,ph2-wh+r);px.quadraticCurveTo(a,ph2-wh,a+Math.min(r,(b-a)/2),ph2-wh);px.lineTo(Math.max(a+(b-a)/2,b-r),ph2-wh);px.quadraticCurveTo(b,ph2-wh,b,ph2-wh+r);px.lineTo(b,ph2);px.fill();
   px.fillStyle='#fff3c899';px.fillRect(a+r,ph2-wh+9,Math.max(0,b-a-2*r),4)}
  if(ws===2){/* the strip peels back over itself */const len=Math.min((x1-x0)*k,pw*.34),q=1-k*k;px.globalAlpha=q;px.fillStyle='#c99a37';px.beginPath();px.moveTo(fr,ph2-wh);px.quadraticCurveTo(fr-6,ph2-wh-44,fr+len*.5,ph2-wh-50-20*k);px.lineTo(fr+len,ph2-wh-44-30*k);px.lineTo(fr+len,ph2-wh-28-30*k);px.quadraticCurveTo(fr+20,ph2-wh-34,fr+18,ph2-wh);px.fill();px.globalAlpha=1}}
 if(e<1)wr=requestAnimationFrame(pdraw)}
let grown=0;
function wstep(n,g=0){ws=n;grown=g;wt=performance.now();$('#pull').textContent=BT[n];$('#pn').textContent=n?SAY[n][soft]:SAY[0][soft];cancelAnimationFrame(wr);pdraw(wt)}
$('#pull').onclick=()=>wstep((ws+1)%3,ws===2?1:0);pa.onclick=()=>$('#pull').click();
[...$('#kinds').children].forEach((b,i,a)=>b.onclick=()=>{soft=i;a.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));wstep(0)});
wstep(0);psize();addEventListener('resize',psize);

$('#form').onsubmit=e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact Carter Kayte at 910.622.8548.'};
})();
