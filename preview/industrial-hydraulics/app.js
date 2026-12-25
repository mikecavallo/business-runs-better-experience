(()=>{
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)');
const cv=$('#rig'),stage=$('#stage'),g=cv.getContext('2d'),say=$('#say'),bP=$('#pump'),bL=$('#lower'),bA=$('#apart'),tags=$('#tags');
const HX=780,HY=470,A={x:170,y:498},BR=290,PUMPS=7,MAXT=55*Math.PI/180,BED=550;
const pinB=t=>{const c=Math.cos(t),s=Math.sin(t),x=-BR,y=-8;return{x:HX+x*c-y*s,y:HY+x*s+y*c}};
const len=t=>{const b=pinB(t);return Math.hypot(b.x-A.x,b.y-A.y)};
const D0=len(0),ST=len(MAXT)-D0;
const angle=p=>{let a=0,b=MAXT;for(let i=0;i<22;i++){const m=(a+b)/2;len(m)<D0+p*ST?a=m:b=m}return(a+b)/2};
let W,H,S,OX,OY,dpr,wide,p=0,vp=0,tp=0,th=0,e=0,te=0,kick=0,lev=0,drag=null,rocks=[],emptied=false,sel=-1,raf=0,last=0,acc=0,quiet=0,seed=7;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function load(){rocks=[];for(let i=0;i<64;i++){const r=11+rnd()*7,x=HX-BED+30+(i%16)*32+rnd()*6,y=HY-40-Math.floor(i/16)*30-rnd()*6;rocks.push({x,y,px:x,py:y,r,a:rnd()*6,s:[...Array(7)].map(()=>.8+rnd()*.28),c:['#d9dfe2','#c3cbd0','#eef1f2','#aeb8be'][i%4]})}emptied=false}
function step(){
  const c=Math.cos(th),s=Math.sin(th),open=th>.42;let mv=0;
  for(const k of rocks){const vx=(k.x-k.px)*.992,vy=(k.y-k.py)*.992;k.px=k.x;k.py=k.y;k.x+=vx;k.y+=vy+.32}
  for(let it=0;it<5;it++){
    for(let i=0;i<rocks.length;i++){const a=rocks[i];for(let j=i+1;j<rocks.length;j++){const b=rocks[j],dx=b.x-a.x;if(dx>36||dx<-36)continue;const dy=b.y-a.y,m=a.r+b.r,q=dx*dx+dy*dy;if(q<m*m&&q>.01){const d=Math.sqrt(q),o=(m-d)/d*.48;a.x-=dx*o;a.y-=dy*o;b.x+=dx*o;b.y+=dy*o}}}
    for(const k of rocks){
      let X=(k.x-HX)*c+(k.y-HY)*s,Y=-(k.x-HX)*s+(k.y-HY)*c,h=0;
      if(X>-BED-20&&X<14&&Y<40){
        if(Y>-22-k.r){Y=-22-k.r;h=1}
        if(X<-BED+10+k.r){X=-BED+10+k.r;h=h||2}
        if(!open&&X>-6-k.r&&Y>-130){X=-6-k.r;h=h||2}
        if(h){k.x=HX+X*c-Y*s;k.y=HY+X*s+Y*c;if(h==1){const f=open?.012:.12;k.px+=(k.x-k.px)*f;k.py+=(k.y-k.py)*f}}
      }
      if(k.y>600-k.r){k.y=600-k.r;k.px+=(k.x-k.px)*.5}
      if(k.y>HY+6&&k.x<HX+26+k.r)k.x=HX+26+k.r;
    }
  }
  for(const k of rocks)mv=Math.max(mv,Math.abs(k.x-k.px)+Math.abs(k.y-k.py));
  if(open&&!emptied&&rocks.every(k=>k.x>HX))emptied=true;
  return mv
}
const Y1='#f4b81c',NV='#0d2a3d';
const lin=(x0,y0,x1,y1,...c)=>{const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q};
const box=(x,y,w,h,r,f)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill()};
const line=(a,w,c)=>{g.beginPath();a.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.lineWidth=w;g.strokeStyle=c;g.stroke()};
const chrome=h=>lin(0,-h,0,h,'#8c9ba5','#f7fafb','#dfe6ea','#8a99a3','#5c6c77');
const steel=h=>lin(0,-h,0,h,'#3d5768','#7f98a7','#4a6576','#243c4c');
const ring=(R,k,c)=>{g.lineWidth=4+k*5;g.strokeStyle=c;g.beginPath();g.ellipse(0,0,2+k*13,R,0,0,7);g.stroke();if(k>.4){g.lineWidth=1.5;g.strokeStyle='rgba(255,255,255,'+(.5*k)+')';g.beginPath();g.ellipse(-1,0,2+k*15,R+1,0,2,4.2);g.stroke()}};
const eye=(R,f)=>{g.beginPath();g.arc(0,0,R,0,7);g.fillStyle=f;g.fill();g.beginPath();g.arc(0,0,R*.56,0,7);g.fillStyle='#10283a';g.fill()};
/* n name, t text, x place along the axis when built, o wide place, q phone place (row, x), h half height */
const P=[
 {n:'Pin',t:'Holds the end of the cylinder to the machine and lets it swing.',h:14,x:()=>0,d(k){eyePin()}},
 {n:'Cap',t:'Closes the bottom of the barrel. Oil comes in here.',h:46,x:()=>0,d(k){eye(24,Y1);box(15,-46,20,92,3,Y1);box(15,-46,20,14,3,'#ffd564');box(19,-60,13,18,2,steel(50))}},
 {n:'Barrel',t:'The tube the piston runs in. The front is cut away here.',h:46,x:()=>26,d(k){box(0,-36,260,72,0,lin(0,-36,0,36,'#90a4b0','#dfe8ec','#b9c8d0','#8399a6'));const w=d.L*(1-k);if(w>0&&k<.98){g.globalAlpha=1-k;box(4,-36,Math.max(0,w-4),72,0,lin(0,-36,0,36,'#a81f1c','#e2473c','#c22b25','#8e1614'));g.globalAlpha=1}box(0,-46,260,11,2,Y1);box(0,35,260,11,2,'#d79a0a');box(0,-46,260,3,1,'#ffe08a')}},
 {n:'Piston seals',t:'Keep the oil on one side of the piston.',h:35,x:d=>d.q-13,late:1,d(k){g.save();g.translate(-6-k*8,0);ring(33,k,'#12191e');g.restore();g.save();g.translate(6+k*8,0);ring(33,k,'#12191e');g.restore()}},
 {n:'Piston',t:'Oil pushes on this face, and the rod moves.',h:34,x:d=>d.q-26,d(k){box(0,-34,26,68,3,steel(34));box(5,-34,4,68,0,'rgba(8,22,32,.55)');box(17,-34,4,68,0,'rgba(8,22,32,.55)');if(k>.3)box(-7*k,-10,8,20,2,'#7f98a7')}},
 {n:'O-ring',t:'Seals the outside of the gland against the barrel.',h:37,x:()=>268,late:1,d(k){ring(35,k,'#12191e')}},
 {n:'Rod seal',t:'Keeps oil in as the rod slides past.',h:24,x:()=>274,late:1,d(k){ring(20,k,'#1d5fa8')}},
 {n:'Gland',t:'Closes the top of the barrel and guides the rod.',h:46,x:()=>258,d(k){box(0,-35,30,70,2,steel(35));box(26,-46,14,92,3,lin(0,-46,0,46,'#b3c3cc','#5d7787','#2a4353'));if(k>.3){g.globalAlpha=k;g.beginPath();g.ellipse(40,0,5,19,0,0,7);g.fillStyle='#10283a';g.fill();g.globalAlpha=1}}},
 {n:'Wiper',t:'Cleans dirt off the rod on its way back in.',h:24,x:()=>300,late:1,d(k){ring(19,k,'#b3262b')}},
 {n:'Rod',t:'Carries the push out to the load.',h:18,x:d=>d.q,under:1,d(k,D){const L=D.d-D.q-14;box(0,-16,L,32,k>.3?4:0,chrome(16));g.save();g.translate(L+14,0);eye(24,steel(24));g.restore()}},
 {n:'Bushing',t:'The bearing surface inside the eye, where the pin turns.',h:15,x:d=>d.d,late:1,d(k){g.lineWidth=5;g.strokeStyle='#c98a35';g.beginPath();g.ellipse(0,0,14-3*k,14,0,0,7);g.stroke()}}
];
function eyePin(){g.beginPath();g.arc(0,0,11,0,7);g.fillStyle='#eef3f5';g.fill();g.lineWidth=3;g.strokeStyle='#6d8290';g.stroke();g.beginPath();g.arc(0,0,3,0,7);g.fillStyle='#6d8290';g.fill()}
const OW=[-20,48,120,440,486,560,606,640,722,762,1080],
 OP=[[0,26],[0,76],[0,138],[1,44],[1,134],[2,42],[2,130],[2,206],[2,316],[1,176],[0,342]],
 OL=[0,0,130,0,13,0,0,20,0,130,0];
function place(){ /* exploded positions on screen */
  if(wide){const s=Math.min(1.12,(W-110)/1130),x0=(W-1120*s)/2+10,y=H*.72;return P.map((_,i)=>({x:x0+(OW[i]+20)*s,y,s}))}
  const s=Math.min(.56*W/390,H*.0019),k=W/390,r=(H-6)/3;return P.map((_,i)=>({x:OP[i][1]*k,y:r*OP[i][0]+35,s}))}
let ex=[];
function draw(){
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
  g.fillStyle='#24475c';g.fillRect(0,OY+600*S,W,H);
  const f=1-Math.min(1,e*1.6);
  if(f>0){g.globalAlpha=f;g.save();g.translate(OX,OY);g.scale(S,S);scene();g.restore();g.globalAlpha=1}
  const b=pinB(th),dist=Math.hypot(b.x-A.x,b.y-A.y),a=Math.atan2(b.y-A.y,b.x-A.x),D={d:dist,q:60+(dist-D0)};D.L=D.q-26-26;
  const k=e*e*(3-2*e),one=(i)=>{const q=P[i],ax=q.x(D),X=OX+(A.x+Math.cos(a)*ax)*S,Y=OY+(A.y+Math.sin(a)*ax)*S,t=ex[i],R=a*(1-k),s=S+(t.s-S)*k;
    g.save();g.translate(X+(t.x-X)*k,Y+(t.y-Y)*k-Math.sin(k*Math.PI)*(i%3)*12);g.rotate(R);g.scale(s,s);
    if(k>.98&&sel>=0&&sel!==i)g.globalAlpha=.42;d.L=D.L;q.d(k,D);g.restore()};
  [2,9,4,3,7,5,6,8,1,0,10].forEach(one);
  if(k<1){g.save();g.globalAlpha=1-k;g.translate(OX+b.x*S,OY+b.y*S);g.scale(S,S);eyePin();g.restore()}
}
const d={L:0};
function scene(){
  /* gravel */
  for(const k of rocks){g.save();g.translate(k.x,k.y);g.rotate(k.a+(k.x+k.y*.3)*.05);g.beginPath();k.s.forEach((v,i)=>{const t=i/7*6.283,r=k.r*v*1.08;i?g.lineTo(Math.cos(t)*r,Math.sin(t)*r):g.moveTo(r,0)});g.closePath();g.fillStyle=k.c;g.fill();g.lineWidth=1.6;g.strokeStyle='#6d7f8a';g.stroke();g.restore()}
  /* wheels, frame */
  for(const x of[610,712]){g.beginPath();g.arc(x,558,42,0,7);g.fillStyle='#14202a';g.fill();g.beginPath();g.arc(x,558,24,0,7);g.fillStyle='#dfe6ea';g.fill();g.beginPath();g.arc(x,558,8,0,7);g.fillStyle='#4a6576';g.fill();for(let i=0;i<6;i++){g.beginPath();g.arc(x+Math.cos(i*1.047)*16,558+Math.sin(i*1.047)*16,2.6,0,7);g.fill()}}
  line([[200,534],[200,588]],14,NV);box(178,586,44,14,2,NV);
  box(118,524,680,22,3,NV);box(118,524,680,5,2,'#33586f');
  box(96,528,40,14,5,NV);
  g.beginPath();g.moveTo(140,526);g.lineTo(A.x-16,A.y);g.lineTo(A.x+16,A.y);g.lineTo(206,526);g.fillStyle=NV;g.fill();
  g.beginPath();g.moveTo(HX-34,526);g.lineTo(HX-14,HY);g.lineTo(HX+14,HY);g.lineTo(HX+18,526);g.fill();
  /* pump and hose */
  g.beginPath();g.moveTo(62,560);g.bezierCurveTo(100,560,96,452,140,434);g.quadraticCurveTo(182,416,A.x+26,A.y-58);g.lineWidth=11;g.strokeStyle='#14202a';g.stroke();g.lineWidth=3;g.strokeStyle='#4d6674';g.stroke();
  box(-6,540,76,60,6,'#b3262b');box(-6,540,76,8,4,'#d9534f');box(12,512,28,30,3,steel(520));
  g.save();g.translate(26,514);g.rotate(-1.02+lev*.8);box(-9,-9,18,18,4,NV);box(0,-5,150,10,5,chrome(5));box(104,-9,54,18,8,NV);g.restore();
  /* bed */
  g.save();g.translate(HX,HY);g.rotate(th);
  box(-BED,-22,BED+4,20,3,Y1);box(-BED,-6,BED+4,5,2,'#c98d06');
  g.globalAlpha*=.96;box(-BED-6,-128,18,126,3,Y1);g.beginPath();g.moveTo(-BED-6,-128);g.lineTo(-BED+70,-128);g.lineTo(-BED+70,-118);g.lineTo(-BED+12,-90);g.fillStyle='#d79a0a';g.fill();
  line([[-BED+6,-124],[-2,-124]],9,Y1);for(let i=1;i<6;i++)line([[-BED+i*92,-124],[-BED+i*92,-20]],6,'rgba(215,154,10,.95)');
  g.save();g.translate(-2,-124);g.rotate(-Math.max(0,Math.min(1,(th-.36)/.25))*1.0-th*.55*(th>.36?1:0));box(-5,0,10,104,2,'#ffd564');g.restore();
  box(-BR-20,-8,40,14,3,'#c98d06');
  g.beginPath();g.arc(0,0,12,0,7);g.fillStyle='#eef3f5';g.fill();g.lineWidth=3;g.strokeStyle='#6d8290';g.stroke();g.restore();
}
const text=()=>{let t;if(te)t=sel<0?'Tap a part to see what it does.':P[sel].n+'. '+P[sel].t;
 else if(tp>=1)t=emptied?'Load’s off. Lower the bed for another one.':'All the way out. Here comes the load.';
 else if(tp>0)t='Oil pushes the piston, the piston pushes the rod, and the load goes up.';
 else t='Work the pump and watch the red oil push the piston.';if(say.textContent!==t)say.textContent=t;
 bP.disabled=!!te;bL.disabled=!!te||tp===0;bA.setAttribute('aria-pressed',!!te);bA.textContent=te?'Put it back':'Pull it apart'};
function settle(){const a=p;e=te;kick=0;lev=0;for(let i=0;i<560;i++){p=a+(tp-a)*Math.min(1,i/220);th=angle(p);step()}if(p<.02&&emptied){load();for(let i=0;i<200;i++)step()}draw()}
function tick(t){
  raf=0;let n=Math.min(4,Math.round((t-last)/16.7)||1);last=t;let mv=0;
  for(;n--;){vp+=((tp-p)*.022-vp*.24);p+=vp;p=Math.max(0,Math.min(1,p));th=angle(p);if(kick>0){kick=Math.max(0,kick-.055);lev=Math.sin(kick*Math.PI)}else if(!drag)lev*=.8;
    if(e<te)e=Math.min(te,e+.026);else if(e>te)e=Math.max(te,e-.032);if(e<.5)mv=step();
    if(p<.012&&tp===0&&emptied)load()}
  draw();text();
  const still=Math.abs(tp-p)<.0008&&Math.abs(vp)<.0008&&e===te&&kick===0&&lev<.01&&!drag&&(mv<.12||e>.5);
  quiet=still?quiet+1:0;if(quiet<20)go()}
function go(){if(!raf&&vis){last=last||performance.now();raf=requestAnimationFrame(tick)}}
let vis=true;
const wake=()=>{text();if(RM.matches){settle();text()}else{quiet=0;if(!raf)last=performance.now();go()}};
bP.onclick=()=>{tp=Math.min(1,tp+1/PUMPS);if(tp>.999)tp=1;kick=1;wake()};
bL.onclick=()=>{tp=0;wake()};
bA.onclick=()=>{te=te?0:1;sel=-1;tags.hidden=!te;if(te)size();marks();wake()};
const marks=()=>[...tags.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===sel));
P.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.textContent=q.n;b.onclick=()=>{sel=sel===i?-1:i;marks();text();draw()};tags.append(b)});
/* drag the pump handle */
const at=v=>{const r=cv.getBoundingClientRect();return{x:(v.clientX-r.left-OX)/S,y:(v.clientY-r.top-OY)/S}};
const near=q=>!te&&q.x>-30&&q.x<190&&q.y>350&&q.y<610;
cv.addEventListener('pointerdown',v=>{const q=at(v);if(!near(q))return;drag={y:q.y,l:lev,m:0};cv.setPointerCapture(v.pointerId);wake()});
cv.addEventListener('pointermove',v=>{const q=at(v);cv.style.cursor=near(q)?'grab':'';if(!drag)return;const dl=(q.y-drag.y)/110,n=Math.max(0,Math.min(1,drag.l+dl));if(n>lev){tp=Math.min(1,tp+(n-lev)/PUMPS);if(tp>.995)tp=1}drag.m+=Math.abs(n-lev);lev=n;drag.y=q.y;drag.l=n;wake()});
const up=()=>{if(!drag)return;const tap=drag.m<.06;drag=null;if(tap)bP.click();else wake()};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{drag=null;wake()});
cv.addEventListener('touchstart',v=>{if(near(at(v.touches[0])))v.preventDefault()},{passive:false});
function size(){const r=stage.getBoundingClientRect();W=r.width;H=r.height;wide=W>=900;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;
  S=Math.min((wide?W*.735:W-6)/1062,(H-(wide?60:22))/650);OX=W-1046*S-(wide?Math.max(0,(W-1440)/4):3);OY=H-(wide?34:14)-600*S;
  ex=place();[...tags.children].forEach((b,i)=>{const t=ex[i],c=P[i],y=wide?(i%2?t.y-(c.h+8)*t.s-36:t.y+(c.h+16)*t.s):t.y+29;b.style.left=t.x+OL[i]*t.s+'px';b.style.top=y+'px';const w=b.offsetWidth/2+4;if(w>4)b.style.left=Math.max(w,Math.min(W-w,t.x+OL[i]*t.s))+'px'});draw()}
load();for(let i=0;i<260;i++)step();size();text();stage.classList.add('on');
new ResizeObserver(size).observe(stage);
new IntersectionObserver(v=>{vis=v[0].isIntersecting;if(vis&&!RM.matches){last=performance.now();quiet=0;go()}}).observe(stage);
/* trace the worn part */
const tr=$('#trace'),wrap=$('#tracer'),clip=$('#cut rect'),sty=$('#stylus'),tsay=$('#tsay');
const prof=x=>{x=+x;const y=x<90?70:x<130?54:x<470?40:x<510?54:70;let w=y;const dent=(c,s,h)=>{w-=h*Math.exp(-((x-c)**2)/(2*s*s))};if(x>=130&&x<470){dent(196,16,15);dent(292,30,20);dent(392,11,13)}return[y,w]};
const path=n=>{let a='',b='';for(let x=20;x<=580;x+=2){const y=prof(x)[n];a+=(a?'L':'M')+x+' '+(100-y).toFixed(1);b=`L${x} ${(100+y).toFixed(1)}`+b}return a+b+'Z'};
$('#worn').setAttribute('d',path(1));$('#fresh').setAttribute('d',path(0));$('#ghost').setAttribute('d',path(0));
const tset=()=>{const x=20+tr.value*5.6;clip.setAttribute('width',x);sty.setAttribute('transform',`translate(${x} ${100-prof(Math.min(579,x))[1]})`);tsay.textContent=tr.value>=99?'The worn grooves are gone. That’s the new part.':'Slide the gauge along the worn part. The new one takes shape below.'};
tr.oninput=tset;tset();
let td=false;const tx=v=>{const r=wrap.getBoundingClientRect();tr.value=((v.clientX-r.left)/r.width*600-20)/5.6;tset()};
wrap.addEventListener('pointerdown',v=>{td=true;wrap.setPointerCapture(v.pointerId);tx(v)});wrap.addEventListener('pointermove',v=>td&&tx(v));['pointerup','pointercancel'].forEach(k=>wrap.addEventListener(k,()=>td=false));
/* one or more */
const rack=$('#rack'),cnt=$('#count'),mon=$('#monthly'),out=$('#qty');let n=1,m=false;
const cyl=()=>{const s=document.createElement('i');s.innerHTML='<svg viewBox="0 0 34 92" aria-hidden="true"><use href="#mini"/></svg>';return s};
function lay(){
  const old=new Map([...rack.querySelectorAll('i')].map(k=>[k,k.getBoundingClientRect()])),all=[...old.keys()];
  while(all.length<n)all.push(cyl());all.splice(n).forEach(k=>k.remove());
  const cols=m?4:1;while(rack.children.length>cols)rack.lastChild.remove();while(rack.children.length<cols){const c=document.createElement('div');rack.append(c)}
  rack.className=m?'split':'';[...rack.children].forEach((c,i)=>c.dataset.m=m?'Month '+(i+1):'');
  all.forEach((k,i)=>rack.children[i%cols].append(k));
  if(!RM.matches)all.forEach(k=>{const a=old.get(k),b=k.getBoundingClientRect();k.getAnimations().forEach(q=>q.cancel());k.animate(a?[{transform:`translate(${a.left-b.left}px,${a.top-b.top}px)`},{transform:'none'}]:[{transform:'translateY(-26px)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.16,1,.3,1)'})});
  cnt.value=n;out.textContent=(n===1?'One cylinder':n+' cylinders')+(m?(n===1?', shipped the first month.':', shipped month by month.'):', shipped together.');mon.setAttribute('aria-pressed',m)}
cnt.oninput=()=>{n=+cnt.value;lay()};$('#less').onclick=()=>{n=Math.max(1,n-1);lay()};$('#more').onclick=()=>{n=Math.min(16,n+1);lay()};mon.onclick=()=>{m=!m;lay()};lay();
/* preview form */
$('#q').addEventListener('submit',v=>{v.preventDefault();$('#fsay').textContent='This is a design preview. Please contact Industrial Hydraulics at 1-800-767-5178.'});
})();
