(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.addEventListener('click',e=>{if(e.target.closest('[data-stay]'))e.preventDefault()});
const hive=$('#hive'),cv=$('#lift'),c=cv.getContext('2d'),lid=$('.lid'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const grip=document.createElement('div');grip.className='grip';hive.append(grip);
// box picture is 1795 x 952; one frame bar per part of the shop
const BW=1795,BH=952,F={
 clothing:{y:121,b:150,l:190,r:1523,items:[{n:'i-veil',x:.3,h:.93},{n:'i-gloves',x:.6,h:.72,px:.28,hk:.12}]},tools:{y:152,b:183,l:176,r:1548,items:[{n:'i-smoker',x:.235,h:.88,px:.535,hk:.155},{n:'i-hivetool',x:.43,h:.88,px:.72},{n:'i-brush',x:.59,h:.88},{n:'i-grip',x:.735,h:.62,px:.36,hk:.075}]},
 honey:{y:185,b:220,l:160,r:1572,comb:'honey',items:[{n:'i-honey',x:.79,h:.93,stand:1}]},bees:{y:222,b:258,l:146,r:1598,comb:'brood',bees:1},
 woodware:{y:260,b:300,l:130,r:1630,comb:'wax',items:[{n:'i-hive',x:.3,h:.95,stand:1},{n:'i-bronze',x:.7,h:.72,stand:1}]}},order=['bees','woodware','honey','tools','clothing'];
const pic={};for(const n of['frame','brood','honey','wax','bees','i-veil','i-gloves','i-smoker','i-hivetool','i-brush','i-grip','i-honey','i-hive','i-bronze']){const i=new Image;i.onload=wake;i.src=`assets/${n}.webp`;pic[n]=i}
const ok=n=>pic[n].complete&&pic[n].naturalWidth;
let W=0,H=0,dpr=1,sel='bees',next=null,p=0,v=0,aim=0,q=0,qa=0,free=false,drag=null,run=false,last=0,seen=true,tilt=0,tv=0,bursts=[];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
function size(){W=hive.clientWidth;H=hive.clientHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;wake()}
// bees walk a little, rest a little
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const B=Array.from({length:84},(_,i)=>{const a=R()*6.283,d=Math.sqrt(R());return{x:clamp(.47+Math.cos(a)*d*.43,.03,.97),y:clamp(.5+Math.sin(a)*d*.46,.07,.93),h:R()*6.283,turn:0,s:.9+R()*.25,k:i%6,go:R()<.35,t:R()*5,step:R()*9}});
function walk(dt){for(const b of B){b.t-=dt;if(b.t<0){b.go=!b.go&&R()<.72;b.t=b.go?1+R()*2.6:1.4+R()*4.5;b.turn=(R()-.5)*1.5}
 if(!b.go)continue;const sp=.017*dt;b.h+=b.turn*dt;const nx=b.x+Math.sin(b.h)*sp,ny=b.y-Math.cos(b.h)*sp*3;
 if(nx<.03||nx>.97||ny<.08||ny>.92)b.h+=2.4*dt+.05;else{b.x=nx;b.y=ny}b.step+=dt*9;
 for(const o of B)if(o!==b){const dx=b.x-o.x,dy=(b.y-o.y)/3,d=dx*dx+dy*dy;if(d<.0011&&d>0){const f=.0009*dt/(d+.0002);b.x=clamp(b.x+dx*f,.03,.97);b.y=clamp(b.y+dy*3*f,.08,.92)}}}}
// honey strings: each lets go at its own length
const S=Array.from({length:11},(_,i)=>({x:.05+.9*(i+.2+R()*.6)/11,w:2.4+R()*4.2,br:.17+R()*.5,lean:(R()-.5)*.02,snap:0}));
function setCard(){const n=(p>.3||aim>.5)?sel:'closed';$$('.card').forEach(k=>{const on=k.dataset.card===n;if(on!==k.classList.contains('on')){k.classList.toggle('on',on);k.inert=!on}});
 $$('.pick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===n));
 hive.classList.toggle('up',p>.94);const t=Math.round(clamp(p)*100),tx=t<2?'All frames in the hive':`${$(`[data-f=${sel}]`).textContent} frame, ${t} percent out`;if(hive.getAttribute('aria-valuetext')!==tx){hive.setAttribute('aria-valuenow',t);hive.setAttribute('aria-valuetext',tx)}}
function lift(n){if(drag)return;qa=1;if(n!==sel&&p>.02){next=n;aim=0}else{next=null;if(p<.02&&n!==sel||p<.02)reset();sel=n;aim=1}if(calm){if(next){sel=next;next=null}q=1;p=aim=1;v=0;free=true}wake();setCard()}
function lower(){next=null;aim=0;if(calm)p=0;wake();setCard()}
function reset(){free=false;S.forEach(s=>s.snap=0)}
let hold=0;
function tick(t){const dt=Math.min(.034,(t-last)/1000||.016);last=t;
 q+=(qa-q)*(1-Math.exp(-dt*5.2));if(Math.abs(qa-q)<.002)q=qa;
 const open=q>.72;
 if(next&&p<.02){sel=next;next=null;reset();aim=1;hold=0}
 let goal=aim;
 if(!open)goal=0;
 else if(!free&&goal>0){ // stuck with honey: gives a little, then lets go
  if(drag){const pull=aim;goal=Math.min(pull*.3,.07);if(pull>.19)free=true}
  else{hold+=dt;goal=Math.min(.065,hold*.14);if(hold>.5){free=true;hold=0}}
  if(free){v+=.5;tv+=(drag?drag.gx:.3)*.5}}
 const k=drag?95:(aim<.5?46:30),d=drag?17:(aim<.5?11.5:8.6);
 v+=((goal-p)*k-v*d)*dt;p+=v*dt;if(p<0){p=0;if(v<-.5)tv+=.12;v=0}if(p>1.03){p=1.03;v*=-.2}
 if(p<.004&&aim===0&&!drag)reset();
 const want=(drag?drag.gx*.011*clamp(1-p*.3):0)+v*.004;tv+=((want-tilt)*70-tv*9)*dt;tilt+=tv*dt*.5;tilt=clamp(tilt,-.03,.03);
 let sway=0;if(F[sel].items)F[sel].items.forEach((m,i)=>{if(m.stand)return;m.a=m.a||0;m.v=m.v||0;m.v+=((-v*.05*(i%2?1:-1)+tilt*1.4)*34-m.a*(38+i*9)-m.v*1.9)*dt;m.a=clamp(m.a+m.v*dt,-.22,.22);sway=Math.max(sway,Math.abs(m.a),Math.abs(m.v)*.2)});
 for(const s of S)if(!s.snap&&p>s.br)s.snap=t;
 if(F[sel].bees&&p>.05&&!calm)walk(dt);
 draw(t);setCard();
 const still=!drag&&Math.abs(goal-p)<.001&&Math.abs(v)<.002&&q===qa&&Math.abs(tilt)<.0002&&!next&&goal===aim&&(calm||sway<.0016);
 if(seen&&!(still&&(calm||!F[sel].bees||p<.05)))requestAnimationFrame(tick);else run=false}
function wake(){if(!run){run=true;last=performance.now();requestAnimationFrame(tick)}}
function quad(a){c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()}
function draw(t){
 const e=sm(q);lid.style.transform=q<.002?'none':`translate3d(${e*122}%,${-Math.sin(Math.min(1,q*1.15)*Math.PI)*26+e*30}%,0) rotate(${e*13}deg)`;lid.style.visibility=q>.995?'hidden':'visible';
 if(!W)return;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);if(p<.003||!ok('frame'))return;
 const u=W/BW,top=H-BH*u,f=F[sel],L=f.l*u,Rt=f.r*u,bw=Rt-L,fh=bw*515/1472*1.0055,sy=top+f.y*u,sb=top+f.b*u,lit=clamp(p),
 y=mix(sy,sb-fh+bw*.012,p),lip=(x)=>sb-(x-L)/bw*7*u;
 // empty slot where the frame hung
 let g=c.createLinearGradient(0,sy,0,sb);g.addColorStop(0,'#120a03');g.addColorStop(1,'#3a210b');c.globalAlpha=clamp(p*30);c.fillStyle=g;quad([[L+4*u,sy+5*u],[Rt-4*u,sy-3*u],[Rt+6*u,lip(Rt)],[L-4*u,lip(L)]]);c.fill();c.globalAlpha=1;
 c.save();quad([[-50,-H],[W+50,-H],[W+50,lip(Rt)-2*u],[Rt,lip(Rt)-2*u],[L,lip(L)-2*u],[-50,lip(L)]]);c.clip();
 const cx=(L+Rt)/2;c.translate(cx,y+fh);c.rotate(tilt-.0045);c.translate(-cx,-y-fh);
 const ix=L+bw*.0655,iw=bw*.869,iy=y+fh*.103,ih=fh*.823;
 if(f.comb&&ok(f.comb)){c.drawImage(pic[f.comb],ix,iy,iw,ih);
  // low sun from behind: stronger the further the comb leaves the box
  const sx=ix+iw*mix(.52,.66,lit),yy=sy-fh*.62;c.globalCompositeOperation='multiply';g=c.createLinearGradient(0,sb-fh*.95,0,sb);g.addColorStop(0,`rgba(150,92,38,${.42*(1-lit)})`);g.addColorStop(1,`rgba(70,36,12,${.82-.34*lit})`);c.fillStyle=g;c.fillRect(ix,iy,iw,ih);
  c.globalCompositeOperation='soft-light';g=c.createRadialGradient(sx,yy,0,sx,yy,iw*.55);g.addColorStop(0,`rgba(255,226,140,${.95*lit})`);g.addColorStop(.5,`rgba(255,180,60,${.45*lit})`);g.addColorStop(1,'rgba(255,170,40,0)');c.fillStyle=g;c.fillRect(ix,iy,iw,ih);
  c.globalCompositeOperation='screen';g=c.createRadialGradient(sx,yy,0,sx,yy,iw*.3);g.addColorStop(0,`rgba(255,205,105,${.42*lit})`);g.addColorStop(1,'rgba(255,170,60,0)');c.fillStyle=g;c.fillRect(ix,iy,iw,ih);c.globalCompositeOperation='source-over'}
 if(f.items)for(const m of f.items){if(!ok(m.n))continue;const im=pic[m.n],h=ih*m.h,w=h*im.naturalWidth/im.naturalHeight,X=ix+m.x*iw,px=m.px||.5;c.save();
  if(m.stand){c.fillStyle='rgba(50,26,6,.34)';c.beginPath();c.ellipse(X,iy+ih-1,w*.46,ih*.035,0,0,7);c.fill();c.drawImage(im,X-w/2,iy+ih-h+ih*.012,w,h)}
  else{c.translate(X,iy);c.rotate(calm?0:m.a||0);c.strokeStyle='#d9b46a';c.lineWidth=Math.max(1,ih*.011);c.beginPath();c.moveTo(0,-2);const hk=m.hk||.06;c.shadowColor='rgba(20,12,2,.45)';c.shadowBlur=ih*.05*dpr;c.shadowOffsetY=ih*.02*dpr;c.drawImage(im,-w*px,ih*.055,w,h);c.shadowColor='transparent';c.beginPath();c.moveTo(0,-2);c.lineTo(0,ih*hk);c.stroke();c.beginPath();c.arc(0,ih*(hk+.018),ih*.018,0,7);c.stroke()}c.restore()}
 if(f.bees&&ok('bees')){const bs=iw*Math.max(.041,17/iw);for(const b of B){const X=ix+b.x*iw,Y=iy+b.y*ih;if(Y>sb+bs)continue;c.save();c.translate(X,Y);c.rotate(b.h);c.scale((b.step|0)%2?-b.s:b.s,b.s);
   c.fillStyle='rgba(40,18,2,.3)';c.beginPath();c.ellipse(bs*.05,bs*.1,bs*.19,bs*.4,0,0,7);c.fill();c.drawImage(pic.bees,b.k*150,0,150,170,-bs*.5,-bs*.56,bs,bs*1.13);c.restore()}}
 c.shadowColor='rgba(40,20,4,.5)';c.shadowBlur=9*u*2;c.shadowOffsetY=3*u*dpr;c.drawImage(pic.frame,L,y,bw,fh);c.shadowColor='transparent';
 g=c.createLinearGradient(0,y,0,y+fh*.05);g.addColorStop(0,`rgba(255,240,190,${.75*lit})`);g.addColorStop(1,'rgba(255,230,160,0)');c.fillStyle=g;c.fillRect(L+3,y+1,bw-6,fh*.05);
 c.restore();
 // honey
 const len=sb-(y+fh*.1);
 if(!(calm&&!f.comb))for(const s of S){const x0=L+s.x*bw,x1=x0+s.lean*bw,ya=y+fh*.095,yb=lip(x1)+1,w=s.w*Math.max(u*1.9,.62);let a=1,cut=0;if(s.snap){cut=clamp((t-s.snap)/420);if(cut>=1&&p>.5)continue;cut=1-(1-cut)**3}
  if(len<2)continue;const thin=Math.max(.5,w*(1-clamp(p/s.br)*.78)),sag=Math.sin(t/130)*(.4+2*clamp(v));
  c.fillStyle=g=c.createLinearGradient(x0-w,0,x0+w,0);g.addColorStop(0,'#b35a05');g.addColorStop(.4,'#ffbf3d');g.addColorStop(.62,'#fff0b4');g.addColorStop(1,'#c96f0b');
  const str=(y0,y1,w0,w1)=>{const m=(y0+y1)/2;c.beginPath();c.moveTo(x0-w0,y0);c.quadraticCurveTo(x0-w1+sag,m,x1-w1,y1);c.lineTo(x1+w1,y1);c.quadraticCurveTo(x0+w1+sag,m,x0+w0,y0);c.fill()};
  if(!cut){const N=18,wd=k=>thin*.5+(w*1.55-thin*.5)*((1-k)**7+k**6),xx=k=>mix(x0,x1,k)+sag*Math.sin(k*3.14);c.beginPath();for(let i=0;i<=N;i++){const k=i/N;c.lineTo(xx(k)-wd(k),mix(ya,yb,k))}for(let i=N;i>=0;i--){const k=i/N;c.lineTo(xx(k)+wd(k),mix(ya,yb,k))}c.closePath();c.fill()}
  else{const l=mix(len*.5,w*3.4,cut);str(ya,ya+l,w*1.3,thin*.5);c.beginPath();c.arc(x0,ya+l,mix(thin*.6,w*.95,cut),0,7);c.fill();c.globalAlpha=1-cut*.5;str(yb-mix(len*.4,w*.5,cut),yb,thin*.4,w*1.6);c.globalAlpha=1}}
 // amber light falling on the frames in front
 c.save();quad([[L-20*u,lip(L)],[Rt+10*u,lip(Rt)],[BW*.967*u,top+398*u],[BW*.045*u,top+412*u]]);c.clip();g=c.createRadialGradient(W*.56,sb,0,W*.56,sb,W*.42);g.addColorStop(0,`rgba(255,158,30,${.46*lit})`);g.addColorStop(1,'rgba(160,80,10,.0)');c.fillStyle=g;c.fillRect(0,sb-10,W,H);g=c.createLinearGradient(0,sb,0,sb+70*u);g.addColorStop(0,`rgba(50,24,4,${.45*lit})`);g.addColorStop(1,'rgba(50,24,4,0)');c.fillStyle=g;c.fillRect(0,sb-10,W,80*u);c.restore()}
// hand
const at=(x,y)=>{const u=W/BW,Y=(y-(H-BH*u))/u;if(p>.5)return null;let b=null;for(const n of order)if(Y>=F[n].y-4&&Y<F[n].b+4)b=n;return b};
let armT=0,armed=false;const disarm=()=>{clearTimeout(armT);armed=false;hive.classList.remove('armed')};
grip.addEventListener('pointerdown',e=>{if(e.button||drag)return;const r=hive.getBoundingClientRect(),finger=e.pointerType!=='mouse';drag={y:e.clientY,from:p,gx:clamp((e.clientX-r.left)/r.width*2-1,-1,1),moved:0,hit:q>.7?at(e.clientX-r.left,e.clientY-r.top):null,id:e.pointerId,finger};
 if(finger){disarm();armT=setTimeout(()=>{if(!drag)return;armed=true;drag.from=p;hive.classList.add('armed');navigator.vibrate&&navigator.vibrate(12);tv+=.25;wake()},230)}else try{grip.setPointerCapture(e.pointerId)}catch(_){}});
grip.addEventListener('touchmove',e=>{if(armed&&e.cancelable)e.preventDefault()},{passive:false});
grip.addEventListener('contextmenu',e=>{if(armed)e.preventDefault()});
grip.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dy=drag.y-e.clientY;if(drag.finger&&!armed){if(Math.abs(dy)>9){clearTimeout(armT);drag.swipe=1}return}if(!drag.moved&&Math.abs(dy)<5)return;if(!drag.moved){drag.moved=1;hive.classList.add('held');if(p<.02){if(drag.hit)sel=drag.hit;reset()}next=null;qa=1}
 const full=W*.26;aim=clamp(drag.from+dy/full);if(calm){q=1;p=aim;free=true}wake()});
const end=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;disarm();hive.classList.remove('held');if(d.swipe||e.type==='pointercancel'&&!d.moved){wake();return}
 if(!d.moved){if(p>.5)lower();else lift(d.hit||sel);return}
 aim=(d.from>.5?p>.72:p>.28)?1:0;if(calm)p=aim;wake();setCard()};
addEventListener('pointerup',end);addEventListener('pointercancel',end);
hive.addEventListener('keydown',e=>{const i=order.indexOf(next||sel),K={ArrowRight:1,ArrowLeft:-1};if(K[e.key]){e.preventDefault();lift(order[(i+K[e.key]+order.length)%order.length])}
 else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();qa=1;next=null;if(e.key==='ArrowUp'&&aim===0)reset();aim=clamp(Math.round((aim+(e.key==='ArrowUp'?.25:-.25))*4)/4);if(calm){q=1;p=aim;free=true}wake()}
 else if(e.key==='Enter'||e.key===' '){e.preventDefault();p>.5?lower():lift(sel)}else if(e.key==='Home'||e.key==='Escape'){e.preventDefault();lower()}else if(e.key==='End'){e.preventDefault();lift(sel)}});
$('#open').addEventListener('click',()=>{lift('bees');hive.focus({preventScroll:true})});
$$('.pick button').forEach(b=>b.addEventListener('click',()=>{b.getAttribute('aria-pressed')==='true'&&!next?lower():lift(b.dataset.f)}));
new IntersectionObserver(a=>{seen=a[0].isIntersecting;if(seen)wake()}).observe(hive);
new ResizeObserver(size).observe(hive);size();setCard();
addEventListener('hive:lift',e=>lift(e.detail));
window.__hive={lift,lower,set(x){qa=q=1;free=true;aim=p=x;v=0;wake()},get s(){return{p,q,sel,aim,free}}};
})();
