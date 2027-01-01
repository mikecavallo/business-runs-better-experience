const COURSES=[["Midland Country Club",0.221,0.217],["Pinehurst Course No. 9",-0.184,-0.704],["Longleaf Golf & Family Club",0.836,0.382],["Pinehurst Course No. 6",-0.293,1.088],["Pinehurst Course No. 7",-0.956,-0.725],["Mid South Club",0.659,-1.117],["Talamore Golf Club",1.382,0.249],["Knollwood Fairways",1.547,-0.525],["Pinehurst No. 2",-1.506,-0.718],["Pinehurst No. 4",-1.328,-1.046],["Forest Creek Golf Club - South Course",0.849,1.599],["Pinehurst Course No. 1",-1.521,-1.423],["The Cradle",-1.881,-0.995],["Pinehurst Course No. 8",-1.959,0.975],["Mid Pines",2.127,-0.683],["Forest Creek Golf Club - North Course",0.495,2.267],["Country Club of North Carolina - Cardinal",-0.839,-2.428],["Country Club of North Carolina - Dogwood",-0.162,-2.648],["Pine Needles",2.719,-0.153],["Southern Pines Golf Club",2.099,-3.012],["Pinehurst No. 10",-1.375,-3.574],["Azalea",-3.89,-0.25],["The Woods Golf Club",3.539,2.478],["Magnolia",-4.346,0.134],["Little River Golf Course",0.424,4.609],["Holly",-4.649,-0.373],["The Pines Course",3.349,3.339],["Hyland Golf Club",4.996,0.428],["The River Course",2.892,4.275],["Dormie Club",-3.62,4.344],["Legacy Golf Links",0.911,-7.406],["Grey Fox",-7.53,-2.123],["Red Fox",-8.348,-1.837],["Seven Lakes Golf Club",-7.621,4.414],["Palmer",12.884,2.14],["Maples",13.728,3.04],["Quail Ridge Golf Club",11.22,13.144],["Tobacco Road Golf Club",12.494,13.563],["Bayonet at Puppy Creek",17.493,-13.028],["Carolina Lakes Golf Club",21.48,5.914],["Lake Course",18.35,14.453],["Creek Course",18.484,15.39],["Ryder Golf Course",25.247,-4.099],["Sanford Municipal Golf Course",14.688,21.855],["Anderson Creek Club",26.24,6.089],["Gates Four Golf & Country Club",23.96,-14.354]];
const PLACES=[["Pinehurst Country Club",-1.5,-.75],["Pinewild Country Club",-4.3,-.1],["National Golf Club",-.18,-.7],["Talamore",1.38,.25],["Mid South Country Club",.66,-1.12],["Longleaf Country Club",.84,.38],["Knollwood Village",1.55,-.53],["Midland Country Club",.22,.22],["Pine Needles",2.72,-.15],["McClendon Hills",-9.36,5.25],["Whispering Pines",3.3,3],["Foxfire Golf and Country Club",-7.94,-1.98],["Seven Lakes",-7.62,4.41],["Forest Creek Golf Club",.67,1.93],["Beacon Ridge",-10.14,3.31],["Country Club of North Carolina",-.5,-2.54]];
const FAR=[["Cameron",10.1,8.65],["Seagrove",-19.4,23.5]];
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const mb=$('.mb'),nav=$('#nav');
mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';nav.style.setProperty('--nt',$('.top').getBoundingClientRect().bottom+'px');document.body.style.overflow=o?'hidden':''};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){mb.click();mb.focus()}});

/* ---------- the land ---------- */
const land=$('.land'),cv=$('#cv'),cx=cv.getContext('2d'),sl=$('#r'),tip=$('#tip'),LV=[1,2,4,8,16,32,64];
const EL=40*Math.PI/180,D=6.1,SE=Math.sin(EL),CE=Math.cos(EL),F=880/Math.tan(11*Math.PI/180),RP=F/D;
let W=0,H=0,ph=false,ox,oy,Q,r=1,want=1,sel=null,hot=null,raf=0,last=0,touched=false,IW=1760,IC=880;
const im={},pts=COURSES.map(c=>({n:c[0],x:c[1],y:c[2],d:Math.hypot(c[1],c[2]),g:0,sx:0,sy:0}));
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
function load(){const set=ph?'p':'d';IW=ph?900:1760;IC=ph?450:880;
  const order=ph?[4,8,2,16,1,32,64]:[2,4,1,8,16,32,64];let i=0;
  const next=()=>{if(i>=order.length)return;const R=order[i++],g=new Image();g.decoding='async';
    g.onload=()=>{const c=document.createElement('canvas');c.width=IW;c.height=1200;const k=c.getContext('2d');k.drawImage(g,0,0,IW,1200);k.globalCompositeOperation='destination-in';
      const fade=(x0,y0,x1,y1)=>{const q=k.createLinearGradient(x0,y0,x1,y1);for(let i=0;i<=8;i++)q.addColorStop(i/8,`rgba(0,0,0,${sm(0,1,i/8).toFixed(3)})`);k.fillStyle=q;k.fillRect(0,0,IW,1200)};
      fade(0,0,IW*.14,0);fade(IW,0,IW*.86,0);fade(0,0,0,240);fade(0,1200,0,1030);
      im[R]={g,c};kick();if(i===4)intro();next()};g.onerror=next;g.src=`assets/${set}${R}.avif`};next();next()}
function size(){const b=land.getBoundingClientRect(),p0=ph;W=b.width;H=b.height;ph=W<=800;const k=Math.min(devicePixelRatio||1,ph?2:1.25);cv.width=Math.round(W*k);cv.height=Math.round(H*k);cx.setTransform(cv.width/W,0,0,cv.height/H,0,0);
  if(ph){const a=$('.say').getBoundingClientRect().bottom-b.top+14,z=$('.dial').getBoundingClientRect().top-b.top-4;Q=Math.max(118,Math.min(W*.455,230,(z-a)/1.31));ox=W/2;oy=a+(z-a-Q*1.306)/2+Q*.571}else{Q=Math.min(W*(W<1200?.265:.3),(H-74)*.6);ox=Math.min(W-Q*1.07,W*(W<1200?.72:.69));oy=(H-74)*.6}
  if(!Object.keys(im).length||p0!==ph){for(const q in im)delete im[q];load()}kick()}
function pos(x,y){const X=x/r,Y=y/r,d=Y*CE+D,k=Q*D/d;return[ox+X*k,oy-Y*SE*k]}
function ringPath(){cx.beginPath();for(let a=0;a<=72;a++){const t=a*Math.PI/36,p=pos(Math.cos(t)*r,Math.sin(t)*r);a?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1])}cx.closePath()}
function needle(a,b,w,lift,col){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-lift,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*w,ny=dx/l*w;cx.fillStyle=col;cx.beginPath();cx.moveTo(a[0]+nx*.5,a[1]+ny*.5);cx.quadraticCurveTo(mx+nx,my+ny,b[0],b[1]);cx.quadraticCurveTo(mx-nx,my-ny,a[0]-nx*.5,a[1]-ny*.5);cx.fill()}
function flag(p,s,c){const h=24*s,x=p[0],y=p[1];cx.strokeStyle='rgba(6,24,16,.45)';cx.lineWidth=1.6*s;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+15*s,y+3*s);cx.stroke();
  cx.strokeStyle='#fbfff6';cx.lineWidth=Math.max(1,1.7*s);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y-h);cx.stroke();cx.fillStyle=c;cx.beginPath();cx.moveTo(x,y-h);cx.quadraticCurveTo(x+7*s,y-h+1*s,x+15*s,y-h+5.5*s);cx.lineTo(x,y-h+11*s);cx.fill()}
function draw(){cx.globalAlpha=1;cx.fillStyle='#dfe8e4';cx.fillRect(0,0,W,H);const sc=R=>Q/r*R/RP,have=LV.filter(R=>im[R]);if(!have.length)return;
  const mn=ph?Math.max(W/2/IC,(oy-150)/720,(H-oy-120)/480):Math.max((ox-W*.13)/IC,(W-ox)/IC,(oy-50)/720,(H-74-oy)/480),bi=Math.max(0,have.findIndex(R=>sc(R)>=mn)),base=sc(have[bi])>=mn?have[bi]:have[have.length-1],ba=sm(mn,mn*1.22,sc(base)),up=have[have.indexOf(base)+1];
  const put=(i,s,a)=>{cx.globalAlpha=a;cx.drawImage(i,ox-IC*s,oy-720*s,IW*s,1200*s)};
  if(up&&ba<1)put(im[up].g,sc(up),1);if(up&&ba<1)put(im[base].c,sc(base),1);put(sc(base)<mn?im[base].c:im[base].g,sc(base),up?ba:1);for(const R of have.slice().reverse())if(R<base){const s=sc(R),a=sm(mn*.44,mn*.62,s);if(a>.01)put(im[R].c,s,a)}
  cx.globalAlpha=1;
  cx.save();ringPath();cx.rect(0,0,W,H);cx.fillStyle=ph?'rgba(222,233,229,.42)':'rgba(222,233,229,.5)';cx.fill('evenodd');cx.restore();
  ringPath();cx.strokeStyle='rgba(8,32,22,.35)';cx.lineWidth=5;cx.stroke();cx.strokeStyle='#fbfff2';cx.lineWidth=2;cx.stroke();
  const e=pos(r*Math.cos(-.62),r*Math.sin(-.62)),lab=(r<9.95?r.toFixed(1).replace('.0',''):Math.round(r))+(r<1.05?' mile':' miles');cx.font='700 16px AS,sans-serif';const tw=cx.measureText(lab).width+22;cx.fillStyle='#fbfff2';cx.beginPath();cx.roundRect(e[0]-tw/2,e[1]-14,tw,28,5);cx.fill();cx.fillStyle='#123529';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lab,e[0],e[1]+1);
  const o=[ox,oy],fs=(ph?.78:1)*(1-.42*sm(3,16,r));
  for(const p of pts){const q=pos(p.x,p.y);p.sx=q[0];p.sy=q[1];if(p.g<=.002)continue;const g=Math.min(1,p.g),t=[o[0]+(q[0]-o[0])*g,o[1]+(q[1]-o[1])*g],l=Math.hypot(t[0]-o[0],t[1]-o[1]);needle([o[0]+2,o[1]+3],[t[0]+2,t[1]+3],ph?1.5:2.2,0,'rgba(5,24,15,.28)');needle(o,t,ph?1.7:2.4,l*.10,p===hot?'#ffd1e3':'rgba(236,248,196,.92)')}
  pts.slice().sort((a,b)=>a.sy-b.sy).forEach(p=>{if(p.g>.9){const s=fs*sm(.9,1,p.g)*(p===hot?1.5:1);if(s>.05)flag([p.sx,p.sy],s,p===hot?'#ff4d94':'#e23c80')}});
  if(sel){const q=pos(sel[1],sel[2]);cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.ellipse(q[0],q[1],20,14,0,0,7);cx.stroke();cx.strokeStyle='#c02a68';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(q[0],q[1],23,16.5,0,0,7);cx.stroke()}
  cx.fillStyle='#fbfff2';cx.beginPath();cx.arc(ox,oy,ph?7:9,0,7);cx.fill();cx.fillStyle='#55753a';cx.beginPath();cx.arc(ox,oy,ph?4.5:6,0,7);cx.fill();
  label()}
function label(){let t=null,x,y;if(hot){t=hot.n+'<small>'+miles(hot.d)+'</small>';x=hot.sx;y=hot.sy-34}else if(sel){t=sel[0]+'<small>'+miles(Math.hypot(sel[1],sel[2]))+'</small>';[x,y]=pos(sel[1],sel[2]);y-=ph?24:30}
  if(!t){tip.classList.remove('on');return}if(tip.dataset.t!==t){tip.innerHTML=t;tip.dataset.t=t}const w=tip.offsetWidth,h=tip.offsetHeight;x=Math.max(8,Math.min(W-w-8,x-w/2));{const lim=ph?$('.say').getBoundingClientRect().bottom-land.getBoundingClientRect().top+6:8;if(y-h<lim)y+=hot?44:ph?42:54;else y-=h}tip.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;tip.classList.add('on')}
const miles=d=>d<.75?'Less than a mile from our office':'About '+Math.round(d)+(Math.round(d)===1?' mile':' miles')+' from our office';
let shown='';
function words(){const n=pts.filter(p=>p.d<=r).length,m=r<9.95?+r.toFixed(1):Math.round(r),t=(n===1?'golf course':'golf courses')+' within '+m+(m===1?' mile':' miles')+' of our office';if(n+t!==shown){shown=n+t;$('#n').textContent=n;$('#nl').textContent=t}
  const v=Math.log(r)/Math.log(30)*1000;if(document.activeElement!==sl||!sliding)sl.value=v;sl.style.setProperty('--v',(3.5+v/10*.93)+'%');sl.setAttribute('aria-valuetext',m+' miles, '+n+' golf courses')}
function tick(t){raf=0;const dt=Math.min(.05,(t-(last||t))/1000||.016);last=t;let go=false;
  const k=1-Math.exp(-dt*(tween?3.1:11)),l=Math.log(want/r);if(Math.abs(l)>.0008){r=calm?want:r*Math.exp(l*k);go=true}else{r=want;tween=false}
  for(const p of pts){const w=p.d<=r*1.0005?1:0;if(p.g!==w){p.g=calm?w:w?Math.min(1,p.g+dt*Math.max(.9,(1.05-p.g)*3.2)):Math.max(0,p.g-dt*3.4);go=true}}
  words();draw();if(go)raf=requestAnimationFrame(tick);else last=0}
function kick(){if(!raf)raf=requestAnimationFrame(tick)}
let tween=false,sliding=false;
function to(v,slow){want=Math.max(1,Math.min(30,v));tween=!!slow;kick()}
function intro(){if(touched||intro.d)return;intro.d=1;to(3.5,true)}
function pick(p){sel=p;hot=null;$$('button',names).forEach(b=>b.setAttribute('aria-pressed',!!p&&b.dataset.p===p[0]));if(p){touched=true;to(Math.max(1.15,Math.hypot(p[1],p[2])*1.28),true);$('#live').textContent=p[0]+'. '+miles(Math.hypot(p[1],p[2]))+'.'}kick()}
sl.addEventListener('input',()=>{touched=sliding=true;if(sel)pick(null);to(Math.pow(30,sl.value/1000))});sl.addEventListener('change',()=>sliding=false);
let dg=null;const at=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
const near=(q,m)=>{let b=null,d=m;for(const p of pts)if(p.g>.9){const k=Math.min(Math.hypot(p.sx-q[0],p.sy-q[1]),Math.hypot(p.sx+4-q[0],p.sy-14-q[1]));if(k<d){d=k;b=p}}return b};
const rad=q=>Math.max(40,Math.hypot(q[0]-ox,(q[1]-oy)/SE));
cv.addEventListener('pointerdown',e=>{if(e.button)return;const q=at(e);dg={d:rad(q),r,q,m:0};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{const q=at(e);if(dg){dg.m=Math.max(dg.m,Math.hypot(q[0]-dg.q[0],q[1]-dg.q[1]));if(dg.m>5){touched=true;cv.classList.add('drag');if(sel)pick(null);hot=null;to(dg.r*Math.pow(rad(q)/dg.d,1.9))}}else if(e.pointerType==='mouse'){const n=near(q,22);if(n!==hot){hot=n;cv.classList.toggle('hit',!!n);kick()}}});
const up=e=>{if(!dg)return;if(dg.m<=5&&e.type==='pointerup'){hot=near(dg.q,30);if(hot&&sel)pick(null);kick()}dg=null;cv.classList.remove('drag')};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',e=>{if(hot&&!dg&&e.pointerType==='mouse'){hot=null;cv.classList.remove('hit');kick()}});
const names=$('#names');PLACES.forEach(p=>{const b=document.createElement('button');b.type='button';b.textContent=b.dataset.p=p[0];b.setAttribute('aria-pressed','false');b.onclick=()=>{pick(sel===p?null:p);names.scrollTo({left:b.offsetLeft-names.offsetLeft-names.clientWidth/2+b.offsetWidth/2})};names.append(b)});
$$('.ar').forEach(b=>b.onclick=()=>names.scrollBy({left:b.dataset.d*names.clientWidth*.7}));
$$('.see').forEach(b=>b.onclick=()=>{const p=PLACES.concat(FAR).find(q=>q[0]===b.dataset.p);land.scrollIntoView({block:'end',behavior:calm?'auto':'smooth'});setTimeout(()=>pick(p),calm?0:650)});
new ResizeObserver(size).observe(land);size();if(document.fonts)document.fonts.ready.then(size);

/* ---------- the gallop ---------- */
const tr=$('#track'),hv=$('#hv'),hx=hv.getContext('2d'),go=$('#go'),hs=new Image();let hw,hh,k2,x=0,v=0,hold=false,hr=0,hl=0,vis=false,ran=false,lay=[];
const rnd=s=>()=>((s=Math.imul(s^s>>>15,1|s))^(s+=Math.imul(s^s>>>7,61|s)),((s^s>>>14)>>>0)/4294967296);
function pine(g,px,by,h,w,R,col){g.strokeStyle=g.fillStyle=col;const ln=(R()-.5)*w*3,tx=px+ln;g.beginPath();g.moveTo(px-w/2,by);g.quadraticCurveTo(px-w*.3+ln*.3,by-h*.5,tx-w*.16,by-h);g.lineTo(tx+w*.16,by-h);g.quadraticCurveTo(px+w*.34+ln*.3,by-h*.5,px+w/2,by);g.fill();
  const tuft=(X,Y,s)=>{const n=21,a0=R()*6;g.lineWidth=Math.max(.6,s*.045);g.beginPath();for(let i=0;i<n;i++){const a=a0+i*6.283/n,l=s*(.72+R()*.4);g.moveTo(X,Y);g.quadraticCurveTo(X+Math.cos(a)*l*.6,Y+Math.sin(a)*l*.5,X+Math.cos(a)*l,Y+Math.sin(a)*l*.86+l*.13)}g.stroke();g.globalAlpha*=.8;g.beginPath();g.ellipse(X,Y,s*.6,s*.46,0,0,7);g.fill();g.globalAlpha/=.8};
  const nb=13;for(let i=0;i<nb;i++){const t=.56+.44*i/(nb-1),Y=by-h*t,X=px+ln*t*t,sd=i%2?1:-1,l=w*(7.6-5.6*Math.pow((t-.56)/.44,1.5))*(.7+R()*.5),ex=X+sd*l,ey=Y-l*(.16+R()*.3);g.lineWidth=Math.max(.7,w*.2*(1.25-t*.7));g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+sd*l*.55,Y+l*.02,ex,ey);g.stroke();const s=w*(1.35+R()*.6);tuft(ex,ey,s);tuft(X+sd*l*.66,Y-l*.13,s*.86);tuft(X+sd*l*.34,Y-l*.16,s*.72);tuft(X+sd*l*.85,Y-l*.34,s*.6)}tuft(tx,by-h-w*.3,w*1.5)}
function build(){const b=tr.getBoundingClientRect();hw=b.width;hh=b.height;k2=Math.min(devicePixelRatio||1,hw<800?2:1.25);hv.width=Math.round(hw*k2);hv.height=Math.round(hh*k2);const u=hh/560,L=Math.max(1500*u,hw*1.1);
  lay=[['#b4c9c6',.12,26,.42,.60,.62,13],['#8db0a4',.27,15,.62,.82,.68,15],['#56836f',.55,7,.84,1.02,.74,20]].map(([c,sp,n,h0,h1,by,w],i)=>{const o=document.createElement('canvas');o.width=Math.round(L*k2);o.height=hv.height;const g=o.getContext('2d');g.setTransform(k2,0,0,k2,0,0);const R=rnd(77+i*31);for(let j=0;j<n;j++){const X=(j+.15+R()*.7)*L/n,h=(h0+R()*(h1-h0))*hh*.84,ww=w*u*(.75+R()*.5),s=R()*1e9|0;for(const q of[-L,0,L])if(X+q>-200*u&&X+q<L+200*u)pine(g,X+q,hh*by+4,h,ww,rnd(s),c)}
    g.fillStyle=c;g.fillRect(0,hh*by,L,hh);return{o,sp,L}});kick2()}
function paint(){const u=hh/560;hx.setTransform(k2,0,0,k2,0,0);const sky=hx.createLinearGradient(0,0,0,hh*.7);sky.addColorStop(0,'#d3e0df');sky.addColorStop(1,'#eef3e2');hx.fillStyle=sky;hx.fillRect(0,0,hw,hh);
  for(const l of lay){let s=-((x*l.sp)%l.L);for(;s<hw;s+=l.L)hx.drawImage(l.o,s,0,l.L,hh)}
  const gy=hh*.74;let g=hx.createLinearGradient(0,gy,0,hh);g.addColorStop(0,'#3f6d54');g.addColorStop(.35,'#1d4535');g.addColorStop(1,'#123529');hx.fillStyle=g;hx.fillRect(0,gy,hw,hh-gy);
  const rail=(y,t,sp,ps,pw,ph2,c)=>{hx.fillStyle=c;const o=(x*sp)%ps;for(let p=-o;p<hw+ps;p+=ps)hx.fillRect(p,y-ph2,pw,ph2);for(const q of[.95,.62,.3])hx.fillRect(0,y-ph2*q,hw,t)};
  rail(hh*.785,5*u,.8,150*u,9*u,92*u,'#f3f8ee');
  const S=hw<800?1.5*u*1.06:1.5*u,w=420*S,h=268*S,f=((Math.floor(x/(46*u))%11)+11)%11,hpx=hw*.5-w*.5,base=hh*.855;
  hx.fillStyle='rgba(4,20,13,.35)';hx.beginPath();hx.ellipse(hw*.5,base-2,w*.3,8*u,0,0,7);hx.fill();
  if(hs.complete&&hs.naturalWidth)hx.drawImage(hs,f*420,0,420,268,hpx,base-h*.945,w,h)}
function run(t){hr=0;const dt=Math.min(.05,(t-(hl||t))/1000||.016);hl=t;const u=hh/560,top=880*u;v+=((hold?top:0)-v)*(1-Math.exp(-dt*(hold?2.4:1.7)));if(!hold&&v<46*u){const s=46*u,q=x%s;v=0}x+=v*dt;if(vis)paint();if(vis&&(hold||v>0))hr=requestAnimationFrame(run);else hl=0}
function kick2(){if(!hr)hr=requestAnimationFrame(run)}
hs.onload=()=>{const c=document.createElement('canvas');kick2()};hs.src='assets/horse.webp';
const on=e=>{hold=true;ran=true;go.textContent='Let go to rest';kick2()},off=()=>{if(!hold)return;hold=false;go.textContent='Hold to gallop';kick2()};
go.addEventListener('pointerdown',e=>{if(!e.button){go.setPointerCapture(e.pointerId);on()}});['pointerup','pointercancel','lostpointercapture'].forEach(n=>go.addEventListener(n,off));go.addEventListener('contextmenu',e=>e.preventDefault());
go.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();hold?off():on()}});go.addEventListener('blur',off);
go.addEventListener('click',e=>{if(e.detail===0&&!hold){on();setTimeout(off,1600)}});
new IntersectionObserver(a=>{vis=a[0].isIntersecting;if(vis){kick2();if(!ran&&!calm&&a[0].intersectionRatio>.5){ran=true;hold=true;kick2();setTimeout(()=>{if(go.textContent==='Hold to gallop')hold=false},2600)}}else{hold=false}},{threshold:[0,.55]}).observe(tr);new ResizeObserver(build).observe(tr);

/* ---------- photo rail ---------- */
const rl=$('#rail');let rd=null;rl.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.button){rd={x:e.clientX,s:rl.scrollLeft};rl.setPointerCapture(e.pointerId);rl.classList.add('drag')}});rl.addEventListener('pointermove',e=>{if(rd)rl.scrollLeft=rd.s-(e.clientX-rd.x)});['pointerup','pointercancel'].forEach(n=>rl.addEventListener(n,()=>{rd=null;rl.classList.remove('drag')}));

/* ---------- questions ---------- */
const QS=['Where are the best school districts?','What are my options for golf course communities?','How far a commute is it to Fort Bragg?','What are the options for senior living?','What communities are private and gated?','What communities have lakes and water amenities?','What are the equestrian opportunities?','What communities have active tennis programs?','What is the weather like in each season of the year?'];
const msg=$('#msg'),box=$('#ticks');
QS.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.innerHTML='<i><svg viewBox="0 0 46 44" aria-hidden="true"><path pathLength="1" d="M8 25c3 2 6 6 8 10C21 24 29 13 41 5"/></svg></i><span></span>';b.lastChild.textContent=q;
  b.onclick=()=>{const o=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',o);if(o)msg.value=(msg.value.replace(/\s+$/,'')+'\n'+q).trim();else msg.value=msg.value.split('\n').filter(l=>l.trim()!==q).join('\n').trim()};box.append(b)});
$('#f').addEventListener('submit',e=>{e.preventDefault();$('#done').textContent='This is a design preview. Please contact Pinehurst Area Realty at 910-295-5011.'});
})();
