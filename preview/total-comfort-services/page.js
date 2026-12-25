(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)');
// menus
const nav=$('#nav'),menu=$('.menu'),subs=$$('.nav button');
const shut=x=>subs.forEach(b=>{if(b!==x){b.parentNode.classList.remove('open');b.setAttribute('aria-expanded','false');}});
subs.forEach(b=>{const li=b.parentNode,set=o=>{shut(b);li.classList.toggle('open',o);b.setAttribute('aria-expanded',o);};let hov=false;
  b.addEventListener('click',()=>set(hov||!li.classList.contains('open')));
  li.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&innerWidth>1080){hov=true;set(true);}});li.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&innerWidth>1080){hov=false;set(false);}});});
const nshow=o=>{nav.classList.toggle('show',o);menu.setAttribute('aria-expanded',o);};
menu.addEventListener('click',()=>nshow(!nav.classList.contains('show')));
addEventListener('keydown',e=>{if(e.key==='Escape'){const o=subs.find(b=>b.getAttribute('aria-expanded')==='true');shut();if(o)o.focus();else if(nav.classList.contains('show')){nshow(false);menu.focus();}}});
document.addEventListener('click',e=>{if(!e.target.closest('.head'))shut();const a=e.target.closest('.nav a[href]');if(a){shut();nshow(false);}});
// services: the photo turns over slat by slat, like the blades of an air register
const vent=$('#vent'),N=9,src=n=>`url(assets/${n}.webp)`,TALL={hello:.751,emergency:.751,bag:.751,install:.751,air:.750,tablet:.75};let turn=0,cur='hello';
const slats=Array.from({length:N},(_,i)=>{const s=document.createElement('div');s.className='slat';s.style.cssText=`top:${i*100/N}%;height:${100/N}%;transition-delay:${i*38}ms`;s.innerHTML='<i></i><i></i>';for(const f of s.children){f.style.backgroundPosition=`0 ${i*100/(N-1)}%`;}s.children[0].style.backgroundImage=src(cur);vent.append(s);return s;});
vent.setAttribute('role','img');const ALT={hello:'A smiling Total Comfort Services technician beside the company sign',emergency:'A technician kneeling beside an outdoor unit',bag:'A technician’s tool bag in front of an outdoor unit',install:'A technician unloading a new unit from the van',air:'An air handler with an air cleaner attached',tablet:'Hands using a home control app on a tablet outside a brick house'};vent.setAttribute('aria-label',ALT[cur]);
const btns=$$('#svc button'),pre={};
const show=n=>{if(n===cur)return;cur=n;turn++;slats.forEach(s=>{s.children[turn%2].style.backgroundImage=src(n);s.style.transform=`rotateX(${turn*180}deg)`;});vent.setAttribute('aria-label',ALT[n]);btns.forEach(b=>{const o=b.dataset.i===n;b.setAttribute('aria-pressed',o);b.parentNode.classList.toggle('on',o);});};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();for(const b of btns)(pre[b.dataset.i]=new Image()).src=`assets/${b.dataset.i}.webp`;}},{rootMargin:'800px'}).observe(vent);
btns.forEach(b=>b.addEventListener('click',()=>show(b.dataset.i)));
const step=d=>{const i=btns.findIndex(b=>b.dataset.i===cur);show(btns[(i+d+btns.length)%btns.length].dataset.i);};let sx=null;
vent.addEventListener('click',()=>{if(!sx||!sx.done)step(1);sx=null;});vent.style.cursor='pointer';vent.style.touchAction='pan-y';
vent.addEventListener('pointerdown',e=>{sx={x:e.clientX};});vent.addEventListener('pointermove',e=>{if(sx&&!sx.done&&Math.abs(e.clientX-sx.x)>46){step(e.clientX<sx.x?1:-1);sx.done=true;}});vent.addEventListener('pointercancel',()=>{sx=null;});
// the copper lines, traced from the photo; cooling runs one way, heating the other
const svg=$('#pipes'),P=['M48 78C60 50 100 50 140 70C190 88 202 100 200 150L197 205L200 400L213 560L217 740C220 820 240 855 290 855C330 852 345 835 380 785L440 700','M500 610C512 590 512 580 511 540L508 440','M498 375L494 260C492 200 510 190 560 188L620 185C655 185 664 200 665 258','M545 432L548 540L556 640L563 790','M585 425L586 500C590 560 605 590 640 625C665 655 690 665 714 661','M639 640L640 690L637 785','M196 566C150 566 130 580 132 620L142 730C150 800 160 835 200 828L322 797','M56 152L190 125','M72 286L186 290','M84 376L186 328','M92 464L192 462','M104 550L196 505','M730 90L728 240L748 300','M738 332L738 420'];
const NS='http://www.w3.org/2000/svg',mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e;};
const G=mk('g',{transform:'translate(60 340)',fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},svg),runs=[];
P.forEach((d,i)=>{const w=i<7?1:.6,glow=mk('path',{d,'stroke-width':34*w,opacity:.2},G),mid=mk('path',{d,'stroke-width':19*w,opacity:.42},G),core=mk('path',{d,'stroke-width':8*w,opacity:.9},G);const L=core.getTotalLength();runs.push({glow,mid,core});});
svg.style.mixBlendMode='screen';let mode='cool',dir=1,vel=1,ph=0,on=false,lt=0,rq=0;
const paint=()=>{const c=mode==='cool'?['#0a7dff','#7fd4ff']:['#ff2a10','#ffb070'];for(const r of runs){r.glow.style.stroke=r.mid.style.stroke=c[0];r.core.style.stroke=c[1];r.glow.style.transition=r.mid.style.transition=r.core.style.transition='stroke .5s';}};
const flow=t=>{rq=0;const dt=Math.min(.05,(t-lt)/1000||.016);lt=t;vel+=(dir-vel)*Math.min(1,dt*3.2);ph+=vel*dt*165;for(const r of runs){[[r.glow,86],[r.mid,62],[r.core,34]].forEach(([e,n])=>{e.setAttribute('stroke-dasharray',n+' '+(150-n));e.setAttribute('stroke-dashoffset',n/2-ph);});}if(on&&!document.hidden&&!calm.matches)rq=requestAnimationFrame(flow);};
paint();flow(0);
$$('#hc button').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.m;dir=mode==='cool'?1:-1;$$('#hc button').forEach(x=>x.setAttribute('aria-pressed',x===b));paint();if(!rq&&!calm.matches)rq=requestAnimationFrame(flow);}));
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&!rq&&!calm.matches)rq=requestAnimationFrame(flow);}).observe(svg);
// air: long ribbons blow out of the ductless unit; the pointer pushes them around
const gear=$('#gear'),cv=$('#air'),x=cv.getContext('2d'),units=$('.units');let W=0,H=0,k=1,R=[],go=false,af=0,al=0,m={x:-999,y:-999,vx:0,vy:0},ox=0,oy=0,or=0;
function fit(){W=gear.clientWidth;H=gear.clientHeight;k=Math.min(devicePixelRatio||1,1.5);cv.width=W*k;cv.height=H*k;const g=gear.getBoundingClientRect(),u=units.getBoundingClientRect();ox=u.left-g.left+u.width*.655;oy=u.top-g.top+u.height*.5;or=u.width*.14;const n=W<821?26:60;R=Array.from({length:n},(_,i)=>({s:(i+.5)/n*2-1,l:Math.random()*W,p:Math.random()*9,b:[]}));}
function field(px,py,t,s){return py*0+Math.sin(px*.0042+t*.55+s*1.7)*20+Math.sin(px*.0105-t*.8+s*4.1)*8;}
function wind(t){af=0;const dt=Math.min(.05,(t-al)/1000||.016);al=t;const T=calm.matches?3:t/1000;x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,W,H);m.vx*=.93;m.vy*=.93;
  const down=W<821,len=down?oy:W-ox,ST=15;x.lineCap='round';
  for(const r of R){r.l+=dt*(170+Math.abs(r.s)*-50);const seg=W<821?150:270,tot=len+seg;if(r.l>tot){r.l=0;r.p=Math.random()*9;r.b.length=0;}
    let X0=null,Y0=null;for(let d=Math.max(0,r.l-seg);d<Math.min(len+20,r.l);d+=ST){const f=d/len,px=ox+d,sp=or+f*Math.min(H*.42,300);let py=oy+r.s*sp-f*H*.12+field(px,0,T,r.p)*Math.min(1,f*4);
      const i=d/ST|0;let b=r.b[i]||0;const qx=down?ox*.72+r.s*(or*.8+f*W*.5)+field(d,0,T,r.p)*.8:px,qy=down?oy-d:py,dx=qx-m.x,dy=qy-m.y,g=Math.exp(-(dx*dx+dy*dy)/9800);b=b*.965+g*(m.vy*1.5+Math.sign(dy||1)*Math.min(9,Math.abs(m.vx)*.35))*.55;r.b[i]=b;const Qx=down?qx+b:qx,Qy=down?qy:qy+b;
      if(X0!==null){const a=Math.sin(Math.PI*Math.min(1,Math.max(0,(d-(r.l-seg))/seg)))*Math.min(1,f*9+.15)*(1-f*.55);x.strokeStyle=`rgba(${26+f*60|0},${132+f*30|0},${222},${a*(down?.3:.55)})`;x.lineWidth=1.2+a*3.2;x.beginPath();x.moveTo(X0,Y0);x.lineTo(Qx,Qy);x.stroke();}X0=Qx;Y0=Qy;}}
  if(go&&!document.hidden&&!calm.matches)af=requestAnimationFrame(wind);}
const blow=()=>{if(!af&&W)af=requestAnimationFrame(wind);};
gear.addEventListener('pointermove',e=>{const g=gear.getBoundingClientRect(),X=e.clientX-g.left,Y=e.clientY-g.top;if(m.x>-900){m.vx=m.vx*.6+(X-m.x)*.4;m.vy=m.vy*.6+(Y-m.y)*.4;}m.x=X;m.y=Y;});gear.addEventListener('pointerleave',()=>{m.x=m.y=-999;});
new ResizeObserver(()=>{fit();blow();}).observe(gear);if(!units.complete)units.addEventListener('load',()=>{fit();blow();});
new IntersectionObserver(e=>{go=e[0].isIntersecting;if(go)blow();}).observe(gear);
// the van drives to the place you pick
const road=$('#road'),trip=$('#trip'),stops=$$('#stops button'),wh=$$('.trip .w');let vx=0,tx=0,sel=0,sp=0,df=0,dl=0,near=false;
const spot=i=>{const r=road.getBoundingClientRect(),w=trip.offsetWidth,pad=14;if(innerWidth<=1080)return pad+(r.width-w-pad*2)*(i/(stops.length-1));const b=stops[i].getBoundingClientRect();return Math.max(pad,Math.min(r.width-w-pad,b.left-r.left+b.width/2-w/2));};
const put=()=>{const w=trip.offsetWidth,a=vx/(w*.0672)*57.3;trip.style.transform=`translateX(${vx}px)`;wh.forEach(e=>e.style.transform=`rotate(${a}deg)`);};
function drive(t){df=0;const dt=Math.min(.04,(t-dl)/1000||.016);dl=t;const gap=tx-vx,want=Math.sign(gap)*Math.min(760,Math.sqrt(Math.abs(gap)*2*560)),d=want-sp;sp+=Math.sign(d)*Math.min(Math.abs(d),950*dt);vx+=sp*dt;if(Math.abs(gap)<1.5&&Math.abs(sp)<40){vx=tx;sp=0;put();return;}put();df=requestAnimationFrame(drive);}
const to=i=>{sel=i;stops.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));tx=spot(i);if(calm.matches){vx=tx;put();}else if(!df){dl=performance.now();df=requestAnimationFrame(drive);}};
stops.forEach((b,i)=>{b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>to(i));});
new ResizeObserver(()=>{if(df)return;tx=spot(sel);if(near||calm.matches){vx=tx;put();}}).observe(road);vx=calm.matches?spot(0):-420;put();
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();near=true;to(0);}},{threshold:.35}).observe(road);
// links that only show their menus, and the preview form
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('a[role=link]'))e.preventDefault();});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#done').textContent='This is a design preview. Please contact Total Comfort Services at 910-397-2911.';});
})();
