(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$('[data-inert]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
$$('.drop button').forEach(b=>{const set=v=>b.setAttribute('aria-expanded',v);b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));
 document.addEventListener('click',e=>{if(!b.parentNode.contains(e.target))set(false)});b.parentNode.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);b.focus()}});b.parentNode.addEventListener('focusout',e=>{if(!b.parentNode.contains(e.relatedTarget))set(false)})});

const mb=$('.burger'),mp=$('#panel');mb.addEventListener('click',()=>{const o=mb.getAttribute('aria-expanded')!=='true';mb.setAttribute('aria-expanded',o);mp.classList.toggle('on',o)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mp.classList.contains('on')){mb.click();mb.focus()}});document.addEventListener('click',e=>{if(mp.classList.contains('on')&&!e.target.closest('.top'))mb.click()});
/* Everything the register can print. Homepage facts only. */
const COPY={
 registers:['Cash registers','Carolina Cash Registers brings you the best cash registers and point of sale software and hardware that will make your business more efficient and more profitable at an affordable price.'],
 pos:['Point of sale','Carolina Cash Registers brings you the best cash registers and point of sale software and hardware that will make your business more efficient and more profitable at an affordable price.'],
 cards:['Credit card processing','Redefine credit card processing. We provide solutions in several types of different industries.'],
 training:['Training & programming','We offer training & programming for the following products: NCC, Sam4s, Insight, Samsung.'],
 who:['Who we are','Carolina Cash Registers brings you the best cash registers and point of sale software and hardware that will make your business more efficient and more profitable at an affordable price.'],
 why:['Why us?','Discover unbeatable value with us. We\u2019re your go-to destination for high-quality products at prices that won\u2019t strain your budget. Our commitment to affordability doesn\u2019t mean sacrificing quality.'],
 story:['Success story','Restaurant saw savings of $150 per day for the first week after we installed cash register and cut their food expenses over $20,000 in a year with their new point of sale system.'],
 members:['Memberships','We are members of the following organizations: NCRLA, North Carolina Restaurant and Lodging Association. NCPCM, North Carolina Petroleum & Convenience Marketers.']};
for(const c in COPY)COPY[c]=COPY[c].map(t=>t.replace(/\u2019/g,"'"));
const NAMES={clear:'Clear the display',tear:'Tear off the receipt',drawer:'Open the drawer'};
/* tab order: topics, tear off, digits as laid out, clear, drawer (its cards follow) */
const ORDER=[...Object.keys(COPY),'tear',...'7894561230','clear','drawer'];
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const stage=$('#stage'),wrap=$('.stagewrap'),first=$('.first'),mach=$('#mach'),paper=$('#paper'),mc=mach.getContext('2d'),pc=paper.getContext('2d'),lcd=$('#lcd'),cardsEl=$('#cards'),live=$('#live'),slips=$('#slips'),poster=$('#poster');
let view,D,k=1,dpr=1,img={},ready=false,shift=0,zo=1,STUB=.6;
const ks={};            /* key id -> depth now, goal */
let dt=0,dg=0,dv=0;      /* drawer travel 0..1, goal, speed */
let hover=null,mouse=[0,0],focus=null,kick=0,kickV=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pj=(x,y,z)=>{const P=D.P,w=P[2][0]*x+P[2][1]*y+P[2][2]*z+P[2][3];return[(P[0][0]*x+P[0][1]*y+P[0][2]*z+P[0][3])/w,(P[1][0]*x+P[1][1]*y+P[1][2]*z+P[1][3])/w,w]};
const hull=p=>{p=p.map(q=>[q[0],q[1]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const h=s=>{const o=[];for(const q of s){while(o.length>1&&(o.at(-1)[0]-o.at(-2)[0])*(q[1]-o.at(-2)[1])-(o.at(-1)[1]-o.at(-2)[1])*(q[0]-o.at(-2)[0])<=0)o.pop();o.push(q)}o.pop();return o};return h(p).concat(h(p.reverse()))};
const load=s=>new Promise(r=>{const i=new Image;i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>r(i));i.onerror=()=>r(null);i.src=s});
/* flat w x h box -> four screen points, as a CSS matrix */
function quad(el,w,h,q){const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,a1=x1-x2,a2=x3-x2,b1=y1-y2,b2=y3-y2,d=a1*b2-a2*b1,g=(sx*b2-a2*sy)/d,hh=(a1*sy-sx*b1)/d;
 el.style.transform=`matrix3d(${[(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,(x3-x0+hh*x3)/h,(y3-y0+hh*y3)/h,0,hh/h,0,0,1,0,x0,y0,0,1].join()})`}

function layout(){
 const small=innerWidth<820,v=small?'phone':'desktop';
 if(v!==view){view=v;D=REGISTER[v];ready=false;boot()}
 const top=first.getBoundingClientRect().top+scrollY,vh=innerHeight;
 if(small){k=Math.min(innerWidth/D.w*1.045,1.35);const mt=Math.max(-24,Math.min(26,vh-top-562*k-(vh>740?178:0)));first.style.setProperty('--sh',Math.max(0,mt+576*k-$('h1').offsetHeight-10)+'px');first.style.removeProperty('--fh');wrap.style.cssText=`left:${innerWidth>D.w*k?(innerWidth-D.w*k)/2:innerWidth-1-384*k}px;top:${mt}px`;{const V=Math.max(vh,600),lift=top+mt+702*k-V;zo=lift>0?Math.min(1,(V-top-8)/(552*k)):1;stage.dataset.shift=lift>0?Math.max(0,top+mt+704*k*zo-V):0}first.style.setProperty('--sm',mt+Math.min(...D.keys['7'][0].map(p=>pj(...p)[1]))*k-10+'px')}
 else{zo=1;const fh=clamp(vh-top,620,980);k=clamp(Math.min((fh-22)/772,innerWidth*.62/D.w),.62,1.2);first.style.setProperty('--fh',fh+'px');wrap.style.cssText=`right:${D.w*k+Math.max(0,(innerWidth-1560)/2)}px;top:${fh-22-770*k}px`;stage.dataset.shift=Math.min(Math.max(0,928*k-fh+(fh-22-770*k)+10),fh-22-770*k+96*k-8)}
 wrap.classList.toggle('soft',small&&(innerWidth>D.w*k+2||zo<1));first.classList.toggle('lift',small&&+stage.dataset.shift>30);stage.style.width=D.w+'px';stage.style.height=D.h+'px';dpr=Math.min(devicePixelRatio||1,2.5);
 mach.width=paper.width=Math.round(D.w*k*dpr);mach.height=Math.round(D.h*k*dpr);paper.height=Math.round((D.h*.5+UP)*k*dpr);paper.style.cssText=`top:${-UP}px;height:${D.h*.5+UP}px`;
 quad(lcd,320,100,D.display.map(p=>pj(...p)));place();mkTex();dirty=true;wake()}
const place=()=>{const S=+stage.dataset.shift,z=1-(1-zo)*(S?clamp(shift/S,0,1):0);stage.style.transform=`translate(${(kick*.6+Math.min(12,D.w*k*(1-z)/2)).toFixed(2)}px,${(kick-shift).toFixed(2)}px) scale(${(k*z).toFixed(5)})`};

function boot(){const v=view,box=$('#keys');box.textContent='';
 for(const id of ORDER){const pts=D.keys[id].flat().map(p=>pj(...p)),h0=hull(pts),mx=h0.reduce((a,p)=>[a[0]+p[0]/h0.length,a[1]+p[1]/h0.length],[0,0]),gx=2.9*D.w/(view==='phone'?390:900)*(view==='phone'?1:.9),h=h0.map(p=>[p[0]+Math.sign(p[0]-mx[0])*gx,p[1]+Math.sign(p[1]-mx[1])*gx*.7]),xs=h.map(p=>p[0]),ys=h.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys),b=document.createElement('button');
  ks[id]={d:0,g:0,h:h0,top:D.keys[id][0].map(p=>pj(...p))};b.type='button';b.dataset.k=id;b.setAttribute('aria-label',NAMES[id]||(COPY[id]?'Print: '+COPY[id][0]:id));
  b.style.cssText=`left:${x}px;top:${y}px;width:${Math.max(...xs)-x}px;height:${Math.max(...ys)-y}px;clip-path:polygon(${h.map(p=>`${(p[0]-x).toFixed(1)}px ${(p[1]-y).toFixed(1)}px`)})`;box.append(b)}
 Promise.all([load(`assets/${v}-base.webp`),load(`assets/${v}-keys.webp`)]).then(([b,a])=>{if(v!==view||!b||!a)return;img={base:b,keys:a,d:[]};ready=true;dirty=true;wake();
  const go=()=>{for(let i=1;i<=D.frames;i++)load(`assets/${v}-d${String(i).padStart(2,'0')}.webp`).then(m=>{if(v===view){img.d[i]=m;dirty=true;wake()}})};
  document.readyState==='complete'?go():addEventListener('load',go,{once:true})})}

let dirty=true;
const poly=(c,p)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()};
function drawMach(){if(!ready)return;const c=mc,s=k*dpr;c.setTransform(s,0,0,s,0,0);c.clearRect(0,0,D.w,D.h);c.drawImage(img.base,0,0,D.w,D.h);
 if(dt>.004){const N=D.frames,f=(1-Math.pow(1-clamp(dt,0,1),1/1.8))*N,i=Math.floor(f),t=f-i,[x,y,w,h]=D.dbox,over=dt>1?(dt-1)*60:0;
  const put=(n,a)=>{const m=img.d[n];if(n>0&&!m)return;c.globalAlpha=a;n?c.drawImage(m,x,y+over,w,h):c.drawImage(img.base,x*D.s,y*D.s,w*D.s,h*D.s,x,y,w,h);c.globalAlpha=1};
  c.clearRect(x,y,w,h);put(i,1);if(t>.02&&i<N)put(i+1,t)}
 for(const id in ks){const q=ks[id],a=D.atlas[id];if(q.d>.02){c.save();poly(c,q.h);c.clip();const f=clamp(q.d,0,1)*2,draw=(n,al)=>{c.globalAlpha=al;c.drawImage(img.keys,a.sx+(n?a.w+2:0),a.sy,a.w,a.h,a.dx,a.dy,a.w/D.s,a.h/D.s)};
   if(f<=1)draw(0,f);else{draw(0,1);draw(1,f-1)}c.restore()}
  if(hover===id&&q.d<.5){c.save();poly(c,q.top);c.clip();const g=c.createRadialGradient(mouse[0],mouse[1],0,mouse[0],mouse[1],70);g.addColorStop(0,'rgba(255,255,255,.38)');g.addColorStop(1,'rgba(255,255,255,.08)');c.fillStyle=g;c.globalCompositeOperation='soft-light';c.fillRect(0,0,D.w,D.h);c.fillRect(0,0,D.w,D.h);c.restore()}
  if(focus===id){poly(c,q.top);c.lineWidth=5;c.strokeStyle='#0a2147';c.stroke();c.lineWidth=2.5;c.strokeStyle='#fff';c.stroke()}}}

/* ---- paper: a strip bent along a curve in the machine's own space, then projected */
const UP=170,PW=1.44,PD=()=>view==='phone'?178:150;let tex,tc,lines=[],LH,texH=0,L=0,Lg=0,sway=0,swayV=0,torn=null;
const INK='#222a35';
function fontPx(){return view==='phone'?20.5:14.2}
function mkTex(){tex=document.createElement('canvas');const s=k*dpr*1.15;tex.s=s;tex.width=Math.round(PW*PD()*s);tex.height=Math.round(2400*s);tc=tex.getContext('2d');typeset()}
let items=[];
function typeset(){const u=PD(),w=PW*u,f=fontPx(),pad=10;LH=f*1.36;const s=tex.s;tc.setTransform(s,0,0,s,0,0);const g=tc.createLinearGradient(0,0,w,0);g.addColorStop(0,'#f1efe7');g.addColorStop(.08,'#fdfcf8');g.addColorStop(.92,'#fdfcf8');g.addColorStop(1,'#efede4');tc.fillStyle=g;tc.fillRect(0,0,w,2400);tc.fillStyle=INK;tc.textBaseline='alphabetic';let y=16;
 for(const it of items){if(it.rule){tc.setLineDash([5,4]);tc.strokeStyle='#6d7683';tc.lineWidth=1.3;tc.beginPath();tc.moveTo(pad,y+LH*.45);tc.lineTo(w-pad,y+LH*.45);tc.stroke();y+=LH*.9;it.end=y;continue}
  const z=it.b?f*1.06:f;tc.font=`${it.b?700:400} ${z}px "B612 Mono",monospace`;tc.textAlign=it.c?'center':'left';let ln='';const out=[];for(const wd of it.t.split(' ')){const t=ln?ln+' '+wd:wd;if(tc.measureText(t).width>w-pad*2&&ln){out.push(ln);ln=wd}else ln=t}out.push(ln);
  for(const o of out){y+=LH;const yb=y-LH*.26;if(it.c||!/\d,\d/.test(o)){tc.fillText(o,it.c?w/2:pad,yb);continue}let x=pad;for(const pt of o.split(/(?<=\d)(,)(?=\d)/)){if(pt===','){const cw=tc.measureText(',').width;tc.fillText(',',x-cw*.13,yb);x+=cw*.62}else{tc.fillText(pt,x,yb);x+=tc.measureText(pt).width}}}it.end=y}
 texH=y+LH*.5;return texH/u}
const HEAD=()=>[{t:'Carolina Cash Registers',b:1,c:1},{t:'336-771-8997',c:1}];
function feed(){Lg=typeset()+.05;if(!items.some(i=>i.id))STUB=Lg}
const MAXS=4.6,DS=.035;
function curve(){const pts=[],el=view==='phone'?1.28:.727;let y=D.slot.y,z=3.085-.06*el,a=.10+sway,n=Math.min(L,MAXS);
 for(let s=0;s<=n+DS;s+=DS){const w_=clamp((s-.35)/1.5,0,1),roll=clamp((a-1.5)/1.5,0,1),tw=(view==='phone'?-.5:-.2)*w_*w_*(3-2*w_)*(1-.85*roll*roll*(3-2*roll)),h=(D.slot.x1-D.slot.x0)/2,cx=(D.slot.x0+D.slot.x1)/2,X=Math.cos(tw)*h,N_=Math.sin(tw)*h,ny=-Math.cos(a)*N_,nz=Math.sin(a)*N_,l=pj(cx-X,y-ny,z-nz),r=pj(cx+X,y+ny,z+nz);pts.push({l,r,a,s});const t=clamp((s-(view==='phone'?.62:.86))/.7,0,1),K=.10+t*t*(3-2*t)*(2.5+Math.max(0,s-2)*.55);a+=K*DS;y+=Math.sin(a)*DS;z+=Math.cos(a)*DS}return pts}
function drawPaper(){const c=pc,s=k*dpr,o=UP*s;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,paper.width,paper.height);if(L<.03)return;const p=curve(),u=PD(),az=view==='phone'?.907:.628,q=[];
 const N=5,mix=(P,t)=>[0,1,2].map(j=>P.l[j]+(P.r[j]-P.l[j])*t),cw=tex.width/N;for(let i=0;i<p.length-1;i++)for(let n=0;n<N;n++){const Al=mix(p[i],n/N),Ar=mix(p[i],(n+1)/N),Bl=mix(p[i+1],n/N),Br=mix(p[i+1],(n+1)/N);q.push({i,n,Al,Ar,Bl,Br,w:Al[2]+Ar[2]+Bl[2]+Br[2]+(p[i].a>2.3?500+i:0)})}q.sort((a,b)=>b.w-a.w);
 const sh=DS*u*tex.s;
 if(torn){const t=torn.t;paper.style.opacity=1-clamp((t-.62)/.3,0,1);const b=pj((D.slot.x0+D.slot.x1)/2,D.slot.y,3.04),e=1-Math.pow(1-clamp(t/.8,0,1),3);c.setTransform(1,0,0,1,b[0]*s,b[1]*s+o);c.rotate(-.16*e);c.translate(-34*e*s,-26*e*s);c.transform(s,0,0,s,-b[0]*s,-b[1]*s)}else{c.globalAlpha=1;c.setTransform(s,0,0,s,0,o)}
 const base=c.getTransform();
 for(const{i,n,Al,Ar,Bl,Br}of q){const A=p[i],yy=(L-A.s)*u*tex.s-sh;if(yy<-sh)continue;
  const nY=-Math.cos(A.a),nZ=Math.sin(A.a),front=nY*-Math.cos(Math.PI/2-(Math.PI/2-az))*1+nZ*Math.sin(az)>0;           /* printed side faces the viewer? */
  const lam=front?nY*.17+nZ*.86:-(nY*.17+nZ*.86),turn=Math.abs(-nY*Math.cos(Math.asin(clamp(az===.907?.809:.588,0,1)))+nZ*(view==='phone'?.809:.588)),b=clamp(.90+.16*lam,.62,1.04)*(front?1:.93)*(.72+.28*clamp(turn*1.6,0,1));
  c.setTransform(base);c.transform((Br[0]-Bl[0]+Ar[0]-Al[0])/2/cw,(Br[1]-Bl[1]+Ar[1]-Al[1])/2/cw,(Al[0]-Bl[0]+Ar[0]-Br[0])/2/sh,(Al[1]-Bl[1]+Ar[1]-Br[1])/2/sh,Bl[0],Bl[1]);const ox=n<N-1?.8:0;
  if(front&&yy>=0)c.drawImage(tex,n*cw,yy,cw+ox,sh+1.2,0,0,cw+ox,sh+1.2);else{c.fillStyle='#f4f2ea';c.fillRect(0,0,cw+ox,sh+1.2)}
  if(b<1){c.fillStyle=`rgba(16,42,84,${((1-b)*.95).toFixed(3)})`;c.fillRect(0,0,cw+ox,sh+1.2)}}
 if(!torn){const a=p[0],m=p[Math.min(3,p.length-1)];c.setTransform(base);const g=c.createLinearGradient(a.l[0],a.l[1],m.l[0],m.l[1]);g.addColorStop(0,'rgba(10,33,71,.30)');g.addColorStop(1,'rgba(10,33,71,0)');c.fillStyle=g;poly(c,[a.l,a.r,m.r,m.l]);c.fill()}
 c.globalAlpha=1}

function say(t,num){lcd.className=num?'num':'';const s=lcd.firstElementChild;s.textContent=t;if(!num)lcd.style.fontSize=t.length>16?'27px':'33px';else lcd.style.fontSize=''}
let digits='';
function act(id){
 if(/^\d$/.test(id)){digits=(digits+id).slice(-10);say(digits,1);return}
 if(id==='clear'){digits='';say('Press a blue key');return}
 digits='';
 if(id==='drawer'){toggle(dg<.5);return}
 if(id==='tear'){tear();return}
 if(dg>.5)toggle(false);if(view==='phone')clearSlips();
 if(!items.length||items.length>16){items=HEAD();L=0}
 items.push({rule:1},{t:COPY[id][0],b:1,id},{t:COPY[id][1]});feed();say(COPY[id][0]);live.textContent=COPY[id].join('. ');hint();wake()}
function hint(){}
const clearSlips=()=>$$('.slip',slips).forEach(e=>away(e,1));
function toggle(o){if(o&&view==='phone')clearSlips();dg=o?1:0;first.classList.toggle('open',o);cardsEl.hidden=false;if(!o)cardsEl.classList.remove('on');say(o?'Drawer open':'Press a blue key');live.textContent=o?'Drawer open. Call, email or request a quote.':'Drawer closed.';$$('#keys [data-k=drawer]')[0].setAttribute('aria-label',o?'Close the drawer':NAMES.drawer);wake()}
const zig=()=>{const o=[];for(let i=0;i<=30;i++)o.push(`${(i/30*100).toFixed(1)}% ${i%2?0:5}px`);for(let i=30;i>=0;i--)o.push(`${(i/30*100).toFixed(1)}% calc(100% - ${i%2?0:5}px)`);return o.join()};
function slip(list,contact){const e=document.createElement('div');e.className='slip';const i=document.createElement('div');i.className='in';i.style.setProperty('--z',zig());i.tabIndex=0;i.setAttribute('role','region');i.setAttribute('aria-label','Receipt');
 const add=(t,x)=>{const n=document.createElement(t);x.split(/(?<=\d)(,)(?=\d)/).forEach(q=>{if(q===','){const m=document.createElement('span');m.className='cm';m.textContent=q;n.append(m)}else n.append(q)});i.append(n)};add('h2','Carolina Cash Registers');add('p','336-771-8997');if(contact)add('p','Winston-Salem, NC 27284');for(const id of list){add('h3',COPY[id][0]);add('p',COPY[id][1])}
 const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Put the receipt away');b.innerHTML='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="m1.5 1.5 11 11m0-11-11 11"/></svg>';b.onclick=()=>away(e);const more=()=>e.classList.toggle('more',i.scrollHeight-i.clientHeight-i.scrollTop>6);i.addEventListener('scroll',more,{passive:true});e.append(i,b);slips.append(e);more();return e}
function away(e,q){if(e.gone)return;e.gone=1;const a=e.animate([{},{transform:'translateY(40px) rotate(4deg)',opacity:0}],{duration:calm.matches?1:200,easing:'cubic-bezier(.23,1,.32,1)',fill:'forwards'});a.onfinish=()=>e.remove();if(!q)$('#keys [data-k=tear]').focus({preventScroll:true})}
function tear(){const ids=items.filter(i=>i.id).map(i=>i.id);if(torn)return;if(dg&&view==='phone')toggle(false);if(!ids.length){say('Press a blue key');return}
 $$('.slip',slips).forEach(e=>{if(e.gone)return;e.gone=1;e.animate([{},{transform:'translate(-30px,60px) rotate(-9deg)',opacity:0}],{duration:calm.matches?1:260,fill:'forwards',easing:'ease-out'}).onfinish=()=>e.remove()});
 L=Lg;torn={t:0};say('Thank you');live.textContent='Receipt torn off.';
 setTimeout(()=>{const e=slip(ids),r=e.getBoundingClientRect(),b=pj((D.slot.x0+D.slot.x1)/2,D.slot.y,3.9),s=stage.getBoundingClientRect(),dx=s.left+(b[0]-20)*k-(r.left+r.width/2),dy=s.top+(b[1]-20)*k-(r.top+r.height/2);
  e.style.transform='rotate(-2.2deg)';e.animate(calm.matches?[{opacity:0},{opacity:1}]:[{transform:`translate(${dx}px,${dy}px) rotate(-9deg) scale(.62)`,opacity:0},{opacity:1,offset:.22},{transform:'rotate(-2.2deg)',opacity:1}],{duration:calm.matches?120:640,easing:'cubic-bezier(.32,.72,0,1)'})},calm.matches?0:215);wake()}

/* ---- loop: runs only while something moves */
let raf=0,last=0;const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
function tick(now){let h=Math.min(.034,(now-last)/1000);last=now;let live_=false;const c=calm.matches;
 for(const id in ks){const q=ks[id];if(q.d!==q.g){const v=q.g>q.d?1/.055:1/.13;q.d=c?q.g:q.g>q.d?Math.min(q.g,q.d+v*h):Math.max(q.g,q.d-v*h);live_=dirty=true}}
 if(img.d&&img.d.length>D.frames-1||!dg){if(Math.abs(dt-dg)>.0008||Math.abs(dv)>.01){if(c){dt=dg;dv=0}else for(let i=0;i<4;i++){const e=h/4;if(dg)dv+=((1-dt)*150-dv*17)*e;else dv+=((-dt)*190-dv*27)*e;dt+=dv*e;if(dt<0){dt=0;kickV-=Math.abs(dv)*22;dv=0}}live_=dirty=true}else if(dt!==dg){dt=dg;dirty=true}}
 const sg=dg*+stage.dataset.shift;if(Math.abs(shift-sg)>.3){shift=c?sg:shift+(sg-shift)*(1-Math.exp(-h*9));live_=true}else shift=sg;
 kickV+=(-kick*900-kickV*34)*h;kick+=kickV*h;if(Math.abs(kick)+Math.abs(kickV)*.02>.03)live_=true;else kick=kickV=0;
 let pd=false;if(torn){torn.t+=h/(c?.01:.34);pd=live_=true;if(torn.t>=1){torn=null;paper.style.opacity='';items=HEAD();L=0;feed();say('Press a blue key')}}
 else if(dg&&view==='phone'&&+stage.dataset.shift&&Lg>STUB){if(L>STUB){L=c?STUB:Math.max(STUB,L-h*7);pd=live_=true}}
 else if(L<Lg){const ln=LH/PD();if(c)L=Lg;else{const nl=Math.min(Lg,L+h*ln*24);if(Math.floor(nl/ln)!==Math.floor(L/ln))swayV+=.55;L=nl}pd=live_=true}
 swayV+=(-sway*210-swayV*9)*h;sway+=swayV*h;if(Math.abs(sway)+Math.abs(swayV)*.05>.0012){pd=live_=true}else if(sway){sway=swayV=0;pd=true}
 if(dt>.86&&dg){cardsEl.classList.add('on')}if(dt>.001)$$('a',cardsEl).forEach((a,i)=>{const o=dt>1?(dt-1)*60:0;quad(a,120,160,D.cards[i].map(p=>{const q=pj(p[0],p[1]-1.95*Math.min(dt,1),p[2]);return[q[0],q[1]+o]}))});else if(!dg)cardsEl.hidden=true;
 if(dirty){drawMach();dirty=false}if(pd||live_)drawPaper();place();
 raf=0;if(live_){raf=requestAnimationFrame(tick)}else{drawMach();drawPaper()}}

/* ---- input */
const keys=$('#keys');let held=null;
const down=id=>{ks[id].g=1;held=id;kickV+=id==='drawer'?60:16;swayV+=.12;act(id);wake()},up=()=>{if(held){const q=ks[held];held=null;const rel=()=>{q.g=0;wake()};q.d<1&&!calm.matches?setTimeout(rel,70):rel()}};
keys.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||e.button)return;b.dataset.p=1;down(b.dataset.k)});
addEventListener('pointerup',up);addEventListener('pointercancel',up);
keys.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p){delete b.dataset.p;return}down(b.dataset.k);setTimeout(up,60)});
keys.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const b=e.target.closest('button'),r=stage.getBoundingClientRect();mouse=[(e.clientX-r.left)/k,(e.clientY-r.top)/k];hover=b?b.dataset.k:null;dirty=true;wake()});
keys.addEventListener('pointerleave',()=>{hover=null;dirty=true;wake()});
keys.addEventListener('focusin',e=>{focus=e.target.matches(':focus-visible')?e.target.dataset.k:null;dirty=true;wake()});keys.addEventListener('focusout',()=>{focus=null;dirty=true;wake()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dg)toggle(false)});
addEventListener('resize',layout);
layout();items=HEAD();feed();say('Press a blue key');if(view==='desktop')slip([],1).style.transform='rotate(-2.2deg)';
document.fonts.load('700 14px "B612 Mono"').then(()=>document.fonts.load('400 14px "B612 Mono"')).then(()=>{feed();wake();layout()});
/* ---- card and reader */
(()=>{const z=$('#tap'),card=$('#card'),rd=$('.reader'),sec=$('.cards'),M=READER;let x=0,y=0,vx=0,vy=0,tx=0,ty=0,rot=-8,drag=null,run=0,lt=0,busy=0,timer=0,moved=0;
 const fit=()=>{const q=rd.clientWidth/M.w,sc=p=>p.map(t=>t*q);quad($('#rl'),200,100,M.lcd.map(sc));$$('.led',rd).forEach((e,i)=>quad(e,20,8,M.leds[i].map(sc)))};
 const spot=()=>{const a=z.getBoundingClientRect(),b=rd.getBoundingClientRect(),q=rd.clientWidth/M.w,m=M.lcd.reduce((s,p)=>[s[0]+p[0]/4,s[1]+p[1]/4],[0,0]);return[b.left-a.left+m[0]*q,b.top-a.top+m[1]*q]};
 const home=()=>[card.offsetLeft+card.offsetWidth/2,card.offsetTop+card.offsetHeight/2];
 const draw=()=>{const tilt=clamp(vx/90,-9,9);card.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(rot+tilt*.5).toFixed(2)}deg)`;card.style.setProperty('--sh',clamp(x*.35+y*.2,-160,160).toFixed(0)+'px')};
 const near=()=>{const s=spot(),h=home();return Math.hypot(h[0]+x-s[0],h[1]+y-s[1])<card.offsetWidth*.52};
 const pay=()=>{if(busy)return;busy=1;const a=sec.getBoundingClientRect(),b=z.getBoundingClientRect(),s=spot();sec.style.setProperty('--x',b.left-a.left+s[0]+'px');sec.style.setProperty('--y',b.top-a.top+s[1]+'px');sec.classList.add('paid');live.textContent='Card read.';clearTimeout(timer);timer=setTimeout(()=>{sec.classList.remove('paid');busy=0},3600)};
 const go=()=>{if(!run){lt=performance.now();run=requestAnimationFrame(step)}};
 function step(t){const h=Math.min(.03,(t-lt)/1000);lt=t;if(calm.matches&&!drag){x=tx;y=ty;vx=vy=0}else{const K=drag?620:170,C=drag?44:22;vx+=((tx-x)*K-vx*C)*h;vy+=((ty-y)*K-vy*C)*h;x+=vx*h;y+=vy*h}
  if((drag||auto)&&near()){pay();if(auto){auto=0;setTimeout(()=>{tx=ty=0;go()},calm.matches?900:380)}}draw();run=0;if(drag||Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(vx)*.02+Math.abs(vy)*.02>.2)run=requestAnimationFrame(step);else{x=tx;y=ty;vx=vy=0;draw()}}
 let auto=0;const self=()=>{const s=spot(),h=home();auto=1;tx=s[0]-h[0]-card.offsetWidth*.12;ty=s[1]-h[1]+card.offsetHeight*.2;go()};
 card.addEventListener('pointerdown',e=>{if(e.button)return;drag=[e.clientX-tx,e.clientY-ty];moved=0;auto=0;card.setPointerCapture(e.pointerId);card.classList.add('drag');go()});
 card.addEventListener('pointermove',e=>{if(!drag)return;const nx=e.clientX-drag[0],ny=e.clientY-drag[1],h=home();moved+=Math.abs(nx-tx)+Math.abs(ny-ty);tx=clamp(nx,-h[0]*.6,z.clientWidth-h[0]*.9);ty=clamp(ny,-h[1],z.clientHeight-h[1]*1.05);go()});
 const end=()=>{if(!drag)return;drag=null;card.classList.remove('drag');tx=ty=0;go()};card.addEventListener('pointerup',end);card.addEventListener('pointercancel',end);
 card.addEventListener('click',()=>{if(moved<8)self();moved=0});
 new ResizeObserver(fit).observe(rd);draw()})();
$('#form').addEventListener('submit',e=>{e.preventDefault();$('.res').textContent='This is a design preview. Please contact Carolina Cash Registers at 336-771-8997.'});
window.__reg={copy:COPY,get s(){return{dt,L,Lg,items:items.length}}};
})();
