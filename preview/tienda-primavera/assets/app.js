(()=>{
const $=(s,r=document)=>r.querySelector(s),root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)'),small=matchMedia('(max-width:900px)');
/* language lead */
const flip=$('.flip');flip.addEventListener('click',()=>{const en=root.dataset.lead==='es';root.dataset.lead=en?'en':'es';root.lang=en?'en':'es';flip.setAttribute('aria-label',en?'Put Spanish first. Poner el español primero':'Cambiar a inglés primero. Put English first')});
document.addEventListener('click',e=>{const a=e.target.closest('[data-still]');if(a)e.preventDefault()});

const top=$('.top'),bur=$('.burger');bur.addEventListener('click',()=>bur.setAttribute('aria-expanded',top.classList.toggle('open')));$('nav',top).addEventListener('click',e=>{if(e.target.closest('a')&&!e.target.closest('[data-still]')){top.classList.remove('open');bur.setAttribute('aria-expanded',false)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&top.classList.contains('open')){top.classList.remove('open');bur.setAttribute('aria-expanded',false);bur.focus()}});
$('form').addEventListener('submit',e=>{e.preventDefault();$('.said').textContent='This is a design preview. Please contact Tienda Primavera at (919) 777-9794.'});

/* the tray. Numbers come from the 3D scene the pictures were rendered in. */
const bake=$('.bake'),tray=$('.tray'),cellsBox=$('.cells'),cv=$('canvas',bake),cx=cv.getContext('2d'),tools=$('.tools'),next=$('.next'),live=$('.live');
const CW=2.16,CH=1.9953,SP=2.75,DX=.10,DY=.0425,ST=3,SY=.444,F=16,SRC=['c1','c2','y1','y2','w1','w2'];
let G,cells=[],img={},stampImg,U=1,ox=0,oy=0,dpr=1,raf=0,last=0,stamp={x:0,y:0,z:1.6,a:0,tx:0,ty:0,on:false},queue=[],press=null,bits=[],steam=[],slide=0,sliding=0,visible=true,used=false,ready=false;
const layouts={wide:{c:5,r:3,w:12.74,h:12.74*1252/2000,src:0,done:[1,1,1,1,1, 1,1,0,1,0, 1,0,0,0,0]},tall:{c:3,r:4,w:8.42,h:8.42*1421/1200,done:[1,1,1, 1,0,1, 0,0,1, 0,0,0]}};
const kind=(i)=>{const r=Math.floor(i/G.c);const row=small.matches?[0,2,4,0][r]:r*2;return SRC[row+((i*7+r*3)%5<2?1:0)]};
function make(full){cells=[];const n=G.c*G.r;for(let i=0;i<n;i++)cells.push({i,k:kind(i),f:full?0:(G.done[i]?F-1:0),t:0,phase:full?0:(G.done[i]?2:0),sq:0})}
function layout(){
  const g=small.matches?layouts.tall:layouts.wide,W=bake.clientWidth;
  if(G!==g){G=g;make(false);buttons()}
  let w,h,l,t;
  if(small.matches){w=Math.min(W,600);h=w*G.h/G.w;l=(W-w)/2;t=0;bake.style.height=h+112+'px';tools.style.top=h-4+'px';tools.style.left=''}
  else{const H=bake.clientHeight;w=Math.min(W*1.13,(H-72)/(G.h/G.w)*1.0);h=w*G.h/G.w;l=W*1.085-w;if(l<0)l=0;t=(H-64-h)/2;tools.style.top=t+h-2+'px';tools.style.left=l+w*.035+'px'}
  U=w/G.w;ox=l+w/2;oy=t+h/2;Object.assign(tray.style,{left:l+'px',top:t+'px',width:w+'px',height:h+'px'});
  dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*dpr);cv.height=Math.round((small.matches?h+112:bake.clientHeight)*dpr);cv.style.width=W+'px';cv.style.height=cv.height/dpr+'px';
  [...cellsBox.children].forEach((b,i)=>{const p=pos(i);b.style.left=p.x-l+'px';b.style.top=p.y-t+'px';b.style.width=b.style.height=U*2.05+'px'});kick()}
const pos=i=>({x:ox+((i%G.c)-(G.c-1)/2)*CW*U,y:oy-(((G.r-1)/2-Math.floor(i/G.c))*CH+.022)*U});
function buttons(){cellsBox.textContent='';cells.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.addEventListener('click',()=>{used=true;hit(i)});b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&e.buttons){used=true;hit(i)}});cellsBox.append(b)});label()}
function label(){[...cellsBox.children].forEach((b,i)=>{const p=cells[i].phase;b.setAttribute('aria-label',`Concha ${i+1}: ${p===0?'masa, márcala. Dough, stamp it':'marcada. Stamped'}`)});
  const left=cells.filter(c=>c.phase===0).length,[a,b]=next.children;a.textContent=left?'Marca la próxima concha':'Otra charola';b.textContent=left?'Stamp the next concha':'Another tray'}
function hit(i){const c=cells[i];if(c.phase||queue.includes(i)||slide)return;queue.push(i);c.q=1;kick()}
next.addEventListener('click',()=>{used=true;const c=cells.find(c=>!c.phase&&!queue.includes(c.i));if(c)hit(c.i);else if(cells.every(c=>c.phase))fresh()});
function fresh(){if(still.matches){make(true);label();kick();return}sliding=1;slide=.0001;kick()}
/* pointer carries the stamp */
bake.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=bake.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,k=tray.getBoundingClientRect();const inside=e.clientX>k.left+U*.8&&e.clientX<k.right-U*.8&&e.clientY>k.top+U*.7&&e.clientY<k.bottom-U*.7;stamp.on=inside;if(inside){if(stamp.a<.05&&!press){stamp.x=x;stamp.y=y}stamp.tx=x;stamp.ty=y;kick()}else kick()});
bake.addEventListener('pointerleave',()=>{stamp.on=false;kick()});

function step(dt){
  let busy=false;
  if(!press&&queue.length){const i=queue.shift(),p=pos(i);press={i,t:0,from:{x:stamp.a>.3?stamp.x:p.x+U*.5,y:stamp.a>.3?stamp.y:p.y+U*.25}}}
  if(press){busy=true;press.t+=dt;const p=pos(press.i),t=press.t,c=cells[press.i],e=Math.min(t/.17,1),q=1-Math.pow(1-e,3);stamp.a=Math.min(1,stamp.a+dt*9);
    stamp.x=press.from.x+(p.x-press.from.x)*q;stamp.y=press.from.y+(p.y-press.from.y)*q;
    stamp.z=t<.17?1.0:t<.27?1.0-(t-.17)/.10*.66:t<.40?.34:t<.62?.34+(1-Math.pow(1-(t-.40)/.22,3))*.9:1.24;
    c.sq=t>.22&&t<.42?Math.min(1,(t-.22)/.05):Math.max(0,c.sq-dt*6);
    if(t>.27&&c.phase===0){c.phase=1;c.f=1;c.t=0;crumbs(p,c.k);label();live.textContent=`Concha ${press.i+1}`}
    if(t>(queue.length?.46:.62)){stamp.tx=stamp.x;stamp.ty=stamp.y;press=null}}
  else{const go=stamp.on;stamp.a+=((go?1:0)-stamp.a)*Math.min(1,dt*(go?14:9));if(stamp.a<.01)stamp.a=0;const k=1-Math.exp(-dt*20);const mx=stamp.tx-stamp.x,my=stamp.ty-stamp.y;if(go){stamp.x+=mx*k;stamp.y+=my*k}stamp.z+=(1.05-stamp.z)*Math.min(1,dt*10);if(Math.abs(mx)+Math.abs(my)>.2&&go||stamp.a>0&&(!go||stamp.a<.985))busy=true}
  for(const c of cells){if(c.phase===1){busy=true;c.t+=dt;if(still.matches){c.f=F-1;c.phase=2}else if(c.t>.30){const u=Math.min(1,(c.t-.30)/2.1);c.f=1+(F-2)*(u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2);if(u>.55&&!c.s){c.s=1;puff(c.i)}if(u===1)c.phase=2}}if(c.sq>0&&!press){c.sq=Math.max(0,c.sq-dt*6);busy=true}}
  for(const b of bits){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=560*dt*(U/70);if(b.y>b.g){b.y=b.g;b.vx*=.5;b.vy*=-.25}}bits=bits.filter(b=>b.t<1.1);
  for(const s of steam)s.t+=dt;steam=steam.filter(s=>s.t<s.l);
  if(slide){slide+=dt*(sliding===1?1.5:1.35);if(slide>=1){if(sliding===1){make(true);label();sliding=2;slide=.0001}else{slide=0;sliding=0}}busy=true}
  return busy||bits.length||steam.length||queue.length}
const HUE={c:['#6b3520','#8a4a2e'],y:['#eeb23f','#f7cd70'],w:['#efe2c6','#fff7e6']};
function crumbs(p,k){if(still.matches)return;for(let i=0;i<16;i++){const a=Math.random()*6.283,s=(40+Math.random()*90)*U/70;bits.push({x:p.x+Math.cos(a)*U*.8,y:p.y+Math.sin(a)*U*.6,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.6-60*U/70,g:p.y+Math.sin(a)*U*.6+U*(.15+Math.random()*.25),t:0,s:(1+Math.random()*1.7)*U/70,c:HUE[k[0]][i%2]})}}
function puff(i){if(still.matches)return;const p=pos(i);for(let k=0;k<5;k++)steam.push({x:p.x+(Math.random()-.5)*U*1.1,y:p.y-U*.2,t:-k*.22,l:2.1+Math.random()*.7,p:Math.random()*6,s:U*(.34+Math.random()*.2)})}
const wisp=document.createElement('canvas');wisp.width=wisp.height=64;{const w=wisp.getContext('2d'),g=w.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(.5,'rgba(255,255,255,.17)');g.addColorStop(1,'rgba(255,255,255,0)');w.fillStyle=g;w.fillRect(0,0,64,64)}
function frame(im,f,x,y,s,a){const q=im.width/4;cx.globalAlpha=a;cx.drawImage(im,(f%4)*q,(f>>2)*q,q,q,x,y,s,s)}
function draw(){
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,cv.width,cv.height);
  const off=sliding===1?Math.pow(slide,3)*(G.w*U*1.3):sliding===2?(1-(1-Math.pow(1-slide,3)))*-(cv.height/dpr+40):0;
  tray.style.transform=slide?(sliding===1?`translateX(${off}px)`:`translateY(${off}px)`):'';cx.save();cx.translate(sliding===1?off:0,sliding===2?off:0);
  for(const c of cells){const im=img[c.k];if(!im)continue;const p=pos(c.i),s=SP*U,sx=1+.035*c.sq,sy=1-.07*c.sq,w=s*sx,h=s*sy,x=p.x+DX*U-w/2,y=p.y-DY*U-h/2+U*.05*c.sq;const f0=Math.floor(c.f),m=c.f-f0;const q=im.width/4;
    cx.globalAlpha=1;cx.drawImage(im,(f0%4)*q,(f0>>2)*q,q,q,x,y,w,h);if(m>.01&&f0<F-1){cx.globalAlpha=m;cx.drawImage(im,((f0+1)%4)*q,((f0+1)>>2)*q,q,q,x,y,w,h)}}
  cx.globalAlpha=1;
  for(const b of bits){cx.globalAlpha=Math.min(1,(1.1-b.t)*4);cx.fillStyle=b.c;cx.beginPath();cx.arc(b.x,b.y,b.s,0,7);cx.fill()}
  for(const s of steam){if(s.t<0)continue;const u=s.t/s.l,r=s.s*(1+u*1.7);cx.globalAlpha=Math.sin(Math.PI*u)*.5;cx.drawImage(wisp,s.x+Math.sin(s.p+u*4)*U*.16-r,s.y-u*U*1.25-r*1.5,r*2,r*3)}
  cx.restore();
  if(stamp.a>0&&stampImg){const s=ST*U*(1+.05*(stamp.z-.34)),z=stamp.z*.438*U,sh=U*(1.0+.25*stamp.z);
    cx.globalAlpha=stamp.a*(.34-.12*Math.min(1,stamp.z));cx.fillStyle='#1b1420';cx.save();cx.filter='none';for(let k=0;k<4;k++){cx.globalAlpha=stamp.a*.075;cx.beginPath();cx.ellipse(stamp.x+U*(.10+.42*stamp.z),stamp.y+U*(.10+.36*stamp.z),sh*(1.02-.07*k),sh*(.92-.07*k),0,0,7);cx.fill()}cx.restore();
    cx.globalAlpha=stamp.a;cx.drawImage(stampImg,stamp.x-s/2,stamp.y-SY*U-z-s/2,s,s)}
  cx.globalAlpha=1}
function loop(t){raf=0;const dt=Math.min(.04,(t-last)/1000||.016);last=t;const b=step(dt);draw();if(b&&visible)raf=requestAnimationFrame(loop)}
function kick(){if(!raf&&ready){last=performance.now();raf=requestAnimationFrame(loop)}}
const load=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.decoding='async';i.src='assets/'+s});
layout();
Promise.all([...SRC.map(s=>load(s+'.avif').then(i=>{img[s]=i;ready=true;kick()})),load('stamp.webp').then(i=>stampImg=i)]).then(()=>{bake.classList.add('ready');kick();
  if(!still.matches)setTimeout(()=>{if(!used){const c=cells.find(c=>!c.phase);if(c)hit(c.i)}},900)});
new ResizeObserver(layout).observe(bake);small.addEventListener('change',layout);
new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)kick()}).observe(bake);

/* four signs */
const signs=[...document.querySelectorAll('.sign')];
let gt;const openSign=n=>{const box=$('.signs');box.classList.add('go');clearTimeout(gt);gt=setTimeout(()=>box.classList.remove('go'),650);signs.forEach((s,i)=>{s.classList.toggle('on',i===n);$('h3 button',s).setAttribute('aria-expanded',i===n)});if(n===1)flagsGo();if(n===2)push(.16)};
signs.forEach((s,i)=>$('h3 button',s).addEventListener('click',()=>{if(!s.classList.contains('on'))openSign(i)}));

/* a piñata you can swing: a damped pendulum */
const pin=$('.pin');let an=0,av=0,pr=0,pl=0,hold=null;
function push(v){if(still.matches)return;av+=v*9;swing()}
function swing(){if(!pr){pl=performance.now();pr=requestAnimationFrame(pend)}}
function pend(t){const dt=Math.min(.03,(t-pl)/1000);pl=t;if(!hold){av+=(-15*Math.sin(an)-.75*av)*dt;an+=av*dt}pin.style.transform=`rotate(${an}rad)`;pr=(hold||Math.abs(an)+Math.abs(av)>.004)?requestAnimationFrame(pend):0}
pin.addEventListener('pointerdown',e=>{if(still.matches)return;hold={x:e.clientX,a:an,m:0,lx:e.clientX,lt:e.timeStamp};pin.setPointerCapture(e.pointerId);swing()});
pin.addEventListener('pointermove',e=>{if(!hold)return;const L=pin.offsetHeight*.75;const a=Math.max(-.9,Math.min(.9,hold.a-(e.clientX-hold.x)/L));hold.m+=Math.abs(e.clientX-hold.lx);av=(a-an)/Math.max(.008,(e.timeStamp-hold.lt)/1000);av=Math.max(-6,Math.min(6,av));an=a;hold.lx=e.clientX;hold.lt=e.timeStamp});
const drop=()=>{if(!hold)return;const tap=hold.m<5;hold=null;if(tap)push(.32)};pin.addEventListener('pointerup',drop);pin.addEventListener('pointercancel',drop);pin.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();push(.32)}});

/* flags on a line, after the four on the store's own money transfer picture */
const fc=$('.env canvas'),fx=fc.getContext('2d');let fr=0,ft=0,flags;
function makeFlags(){const D=(f)=>{const c=document.createElement('canvas');c.width=300;c.height=190;const x=c.getContext('2d');f(x);return c},st=(x,cs,v)=>cs.forEach(([k,a,b])=>{x.fillStyle=k;v?x.fillRect(a*300,0,(b-a)*300+1,190):x.fillRect(0,a*190,300,(b-a)*190+1)});
 const wreath=(x,r)=>{for(let s=-1;s<2;s+=2)for(let i=0;i<9;i++){const a=.35+i*.27,px=150+s*Math.sin(a)*r,py=95+Math.cos(a)*r;x.save();x.translate(px,py);x.rotate(s*(-a)+.6*s);x.fillStyle=i%2?'#2f7d3a':'#46954a';x.beginPath();x.ellipse(0,0,7.5,3.4,0,0,7);x.fill();x.restore()}};
 flags=[D(x=>{st(x,[['#0b6a47',0,1/3],['#fff',1/3,2/3],['#c8202f',2/3,1]],1);wreath(x,23);x.fillStyle='#7a4a21';x.beginPath();x.ellipse(150,90,11,14,.3,0,7);x.fill()}),
 D(x=>{st(x,[['#4b9cd8',0,1/3],['#fff',1/3,2/3],['#4b9cd8',2/3,1]],1);wreath(x,26);x.fillStyle='#f3e3b5';x.fillRect(139,84,22,20);x.fillStyle='#2f7d3a';x.beginPath();x.ellipse(150,78,6,11,.4,0,7);x.fill()}),
 D(x=>{st(x,[['#1f63b5',0,1/3],['#fff',1/3,2/3],['#1f63b5',2/3,1]]);x.fillStyle='#1f63b5';for(const [a,b] of [[150,95],[112,80],[188,80],[112,110],[188,110]]){x.beginPath();for(let i=0;i<10;i++){const r=i%2?3.4:8.5,t=-Math.PI/2+i*Math.PI/5;x.lineTo(a+r*Math.cos(t),b+r*Math.sin(t))}x.fill()}}),
 D(x=>st(x,[['#f9cf2c',0,.5],['#1c3f94',.5,.75],['#c8202f',.75,1]]))]}
function flagDraw(t){const w=fc.clientWidth,h=fc.clientHeight,d=Math.min(devicePixelRatio||1,2);if(!w)return;if(fc.width!==Math.round(w*d)){fc.width=Math.round(w*d);fc.height=Math.round(h*d)}fx.setTransform(d,0,0,d,0,0);fx.clearRect(0,0,w,h);
 const phone=w<1000,rows=2,per=2,m=w<500?20:44,gap=w<500?18:56,fw=2*Math.floor(Math.min((w-2*m-gap)/2,(h/2-34)/.633)/2),fh=fw*.633,x00=Math.round((w-2*fw-gap)/2);
 for(let r=0;r<rows;r++){const y0=(w<500?14:26)+r*(h/2-4),sag=w<500?7:14,line=x=>y0+sag*4*(x/w)*(1-x/w);fx.strokeStyle='#f3e3c0';fx.lineWidth=phone?2:3;fx.beginPath();for(let x=0;x<=w;x+=8)fx.lineTo(x,line(x));fx.stroke();
  for(let i=0;i<per;i++){const f=flags[r*per+i],x0=x00+i*(fw+gap),n=fw/2;for(let k=0;k<n;k++){const u=k/n,x=x0+u*fw,a=u*7.2-t*2.1+i*1.3+r,loose=.35+.65*Math.sin(Math.PI*u),dy=Math.sin(a)*fh*.035*loose,sl=Math.cos(a);fx.drawImage(f,u*300,0,300/n,190,x,line(x),2,fh+dy+Math.sin(a*.5+1)*fh*.03);fx.fillStyle=sl>0?`rgba(10,20,45,${sl*.24})`:`rgba(255,255,255,${-sl*.2})`;fx.fillRect(x,line(x),2,fh+dy+Math.sin(a*.5+1)*fh*.03)}
   fx.fillStyle='#c98f4a';for(const e of[.04,.96]){const x=x0+e*fw;fx.beginPath();fx.roundRect(x-4,line(x)-9,8,24,3);fx.fill()}}}}
let fv=false;function flagLoop(t){fr=0;if(t-ft>30){ft=t;flagDraw(t/1000)}if(fv&&signs[1].classList.contains('on')&&!still.matches)fr=requestAnimationFrame(flagLoop)}
function flagsGo(){if(!flags)makeFlags();flagDraw(1);if(!fr)fr=requestAnimationFrame(flagLoop)}
new IntersectionObserver(e=>{fv=e[0].isIntersecting;if(fv&&signs[1].classList.contains('on'))flagsGo()}).observe(fc);

/* Guatemala, woven: every stitch is drawn once, then the cloth ripples under the pointer */
const wv=$('.weave'),wc=$('canvas',wv),wx=wc.getContext('2d');let cloth,wr=0,wl=0,waves=[],wW=0,wH=0,wd=1;
function weaveCloth(){wW=wv.clientWidth;wH=wv.clientHeight;if(!wW)return;wd=Math.min(devicePixelRatio||1,2);wc.width=Math.round(wW*wd);wc.height=Math.round(wH*wd);
 const s=wW<901?2.5:5,nx=Math.ceil(wW/s),ny=Math.ceil(wH/s)+4,t=document.createElement('canvas');t.width=nx;t.height=ny;const x=t.getContext('2d',{willReadFrequently:true});let fs=ny*.62;x.font=`${fs}px Carter`;const mw=x.measureText('Guatemala').width;if(mw>nx*.86)fs*=nx*.86/mw;x.font=`${fs}px Carter`;x.textAlign='center';x.textBaseline='alphabetic';const mm=x.measureText('Guatemala');x.fillText('Guatemala',nx/2,ny/2+(mm.actualBoundingBoxAscent-mm.actualBoundingBoxDescent)/2);const A=x.getImageData(0,0,nx,ny).data;
 cloth=document.createElement('canvas');cloth.width=Math.round(nx*s*wd);cloth.height=Math.round(ny*s*wd);const c=cloth.getContext('2d');c.scale(wd,wd);c.fillStyle='#5a0f1c';c.fillRect(0,0,nx*s,ny*s);
 const R=['#a3142c','#a3142c','#a3142c','#7b0f2a','#f2a91f','#a3142c','#a3142c','#1b6f8a','#e9e2cf','#1b6f8a','#a3142c','#a3142c','#d8367a','#a3142c','#a3142c','#a3142c','#3a7d34','#f2a91f','#3a7d34'];
 for(let j=0;j<ny;j++){const e=Math.min(j,ny-1-j),band=e<ny*.17;for(let i=0;i<nx;i++){const on=A[(j*nx+i)*4+3]>120;let k;if(on)k=s>3&&(i+j)%6<1?'#f7b733':'#fff3d6';else if(band){const z=Math.abs((i%16)-8),q=Math.floor(ny*.085);k=Math.abs(e-q)<=q-1&&Math.abs(Math.abs(e-q)*8/q-z)<1.6?'#f7b733':Math.abs(e-q)*8/q<z-2.4?'#1b6f8a':(Math.abs(e-q)<1&&z<1.2?'#fff3d6':'#d8367a');if(e<2)k='#3a7d34'}else k=R[(j+4)%R.length];
  const up=(i+j)&1,hs=((i*73856093^j*19349663)>>>0)%100/100;c.fillStyle=k;c.fillRect(i*s+.3,j*s+(up?.2:.7),s-.6,s-(up?.4:1.4));c.fillStyle=`rgba(0,0,0,${.05+.16*hs+(up?0:.10)})`;c.fillRect(i*s+.3,j*s+s*.62,s-.6,s*.3);c.fillStyle=`rgba(255,255,255,${up?.17:.06})`;c.fillRect(i*s+.6,j*s+s*.18,s-1.2,s*.2)}}
 weaveDraw(0)}
function weaveDraw(){if(!cloth)return;const n=wW<901?3:4;wx.setTransform(wd,0,0,wd,0,0);const now=performance.now()/1000;for(let x=0;x<wW;x+=n){let y=0,g=0;for(const w of waves){const a=now-w.t,d=Math.abs(x-w.x),r=a*620,env=Math.exp(-a*1.9)*Math.exp(-Math.pow((d-r)/130,2))*w.p;y+=Math.sin((d-r)/42)*9*env;g+=Math.cos((d-r)/42)*env}
  wx.drawImage(cloth,x*wd,Math.max(0,8*wd),n*wd,wH*wd,x,y*(wH/320)-4+4,n+.5,wH);if(Math.abs(y)>.05){wx.drawImage(cloth,x*wd,0,n*wd,12*wd,x,Math.min(0,y-12),n+.5,12)}if(Math.abs(g)>.01){wx.fillStyle=g>0?`rgba(0,0,0,${g*.3})`:`rgba(255,255,255,${-g*.2})`;wx.fillRect(x,0,n+.02,wH)}}}
function weaveLoop(){wr=0;const now=performance.now()/1000;waves=waves.filter(w=>now-w.t<2.6);weaveDraw();if(waves.length)wr=requestAnimationFrame(weaveLoop)}
function ripple(x,p){if(still.matches||!cloth)return;const now=performance.now()/1000;if(now-wl<.16)return;wl=now;waves.push({x,t:now,p});if(waves.length>5)waves.shift();if(!wr)wr=requestAnimationFrame(weaveLoop)}
wv.addEventListener('pointermove',e=>ripple(e.clientX,.55));wv.addEventListener('pointerdown',e=>ripple(e.clientX,1.2));
let seen=false;const doWeave=()=>document.fonts.load('40px Carter','Guatemala').then(weaveCloth,weaveCloth);
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;if(!cloth)doWeave().then(()=>{if(!seen){seen=true;setTimeout(()=>ripple(wW*.1,1.1),300)}})},{rootMargin:'300px'}).observe(wv);
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(cloth&&(wv.clientWidth!==wW||wv.clientHeight!==wH))weaveCloth();if(flags)flagDraw(1)},180)});
})();
