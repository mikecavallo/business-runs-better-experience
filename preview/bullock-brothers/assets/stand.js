(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- the stand ---------- all lengths are in machine units (the photo at 0.6) */
const HZ=560,GY=960,P=2*Math.PI/17,GRAB=205,SAW=930;            // horizon, tree line on the ground, tread pitch, where trees meet the head, saw height
const F={x:300,y:540,w:498,h:492,r:212,hub:[563,783,42,49],rim:[512,793]},R={x:960,y:498,w:648,h:600,r:283,hub:[1263,804,59,59],rim:[1241,818]};
const img={},names=['body','ground.jpg','roll-f','roll-r','hub-f','hub-r','valve-f','valve-r','pine-1','pine-2','pine-3','tuft'];
const sec=$('#stand'),cb=$('#back'),cf=$('#front'),b=cb.getContext('2d'),f=cf.getContext('2d');
let W,H,D,k,mx,my,far=[],trees,pos,vel=0,want=0,raf=0,last=0,chips=[],ready=false,saw=0,auto=false,lay=0,lv=0,puff=0,cap=1.5,ema=16,fr=0;
const small=()=>W<861;
function plant(){const gap=small()?250:300,n=small()?3:4;trees=[];for(let i=0;i<n;i++)trees.push({x:(small()?120:215)+i*gap+[0,26,-22,14][i],v:i%3,cut:0,slot:i,sh:0});pos=0;lay=0;lv=0;puff=0}
const end=()=>trees[trees.length-1].x+90;
function size(){W=sec.clientWidth;H=sec.clientHeight;D=Math.min(devicePixelRatio||1,cap);for(const c of [cb,cf]){c.width=W*D;c.height=H*D}
 k=small()?Math.min(.37,H*.00047):Math.min((H*.66)/1000,W*.62/1500);
 my=H-(small()?92:46)-1075*k; mx=small()?W*.30-GRAB*k:Math.max(W-1800*k+W*.0,W*.36);
 if(small()){const o=$('.offer'),r=document.createRange();r.selectNodeContents(o);const q=r.getBoundingClientRect(),y=q.bottom-sec.getBoundingClientRect().top;if(my+95*k<y+6)mx=Math.max(mx,q.right+10-650*k)}
 if(mx+1814*k<W)mx=W-1812*k;
 fog();const w=$('.words'),d=$('.drive');d.style.top=small()?'':w.offsetTop+w.offsetHeight+30+'px';d.style.bottom=small()?'':'auto'}
/* misty rows of pines, drawn once per size */
function fog(){far=[[.30,.16,13,.20],[.46,.34,9,.42]].map(([s,a,n,sp],q)=>{const c=document.createElement('canvas'),w=Math.ceil(1700*k*D*.8),h=Math.ceil(H*D);c.width=w;c.height=h;const x=c.getContext('2d');
  const base=my*D+(HZ+(GY-HZ)*s)*k*D;for(let i=0;i<n;i++){const t=img['pine-'+(i*7%3+1)],tw=t.width*k*D*s*1.15*(.7+((i*37)%10)/16),X=((i+((i*53)%10)/16)/n)*w,hh=base+4;
   for(const o of [0,-w,w]){x.drawImage(t,0,200,t.width,t.height-200,X+o,hh-H*D*1.05,tw,H*D*1.05)}}
  x.globalCompositeOperation='source-atop';x.fillStyle='#d3dad5';x.globalAlpha=1-a;x.fillRect(0,0,w,h);const m=x.createLinearGradient(0,base-430*k*D,0,base);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(.6,'rgba(0,0,0,.62)');m.addColorStop(1,'#000');x.globalCompositeOperation='destination-out';x.globalAlpha=1;x.fillStyle=m;x.fillRect(0,base-430*k*D,w,h);return{c,sp,w}})}
function wrap(c,w,off){let x=-(((off%w)+w)%w);x=x>0?x-w:x;for(x=x+0;x<W*D;x+=w)b.drawImage(c,x,0)}
function ground(){const g=img['ground.jpg'],hz=my+HZ*k,step=3;for(let y=hz+80*k;y<H;y+=step){const d=(y-hz)/k,sy=Math.min(d-80,g.height-2),dx=pos*(d/(GY-HZ)),w=1500*k;let x=(mx+dx*k)%w;if(x>0)x-=w;for(;x<W;x+=w)b.drawImage(g,0,sy,1500,step/k,x*D,y*D,w*D+1,step*D+1)}
 const m=b.createLinearGradient(0,(hz+70*k)*D,0,(hz+430*k)*D);m.addColorStop(0,'#d3dad5');m.addColorStop(.16,'#d3dad5');m.addColorStop(.5,'rgba(211,218,213,.5)');m.addColorStop(1,'rgba(211,218,213,0)');b.fillStyle=m;b.fillRect(0,(hz+60*k)*D,W*D,H*D)}
function sky(){const g=b.createLinearGradient(0,0,0,(my+HZ*k)*D);g.addColorStop(0,'#e4e9e5');g.addColorStop(1,'#d3dad5');b.globalAlpha=1;b.fillStyle=g;b.fillRect(0,0,W*D,H*D)}
const sx=u=>(mx+u*k)*D,syy=u=>(my+u*k)*D;
function shade(c,x,y,rx,ry,a){c.save();c.translate(sx(x),syy(y));c.scale(1,ry/rx);const r=rx*k*D,g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(16,24,14,${a})`);g.addColorStop(.55,`rgba(16,24,14,${a*.6})`);g.addColorStop(1,'rgba(16,24,14,0)');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}
function shadeC(c,x,y,rx,ry,a){c.save();c.translate(sx(x),syy(y));c.scale(1,ry/rx);const r=rx*k*D,g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(214,214,196,${a})`);g.addColorStop(1,'rgba(214,214,196,0)');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}
function pine(t,x,y0,y1,lift){const i=img['pine-'+(t.v+1)],s=1.12,w=i.width*s,h=(y1-y0);const m=i.height/Math.max(i.height,(GY-y0)/s),src=h/s*m,o=i.height-(GY-y0)/s*m; /* y0..y1 are heights on the trunk; very tall screens stretch it a little */
 f.drawImage(i,0,Math.max(0,o),i.width,src,sx(x-w/2),syy(y0+lift),w*k*D,h*k*D)}
function wheel(w,n){const a=pos/w.r,fr=(((a/P)%1)+1)%1*10|0,im=img['roll-'+n];f.drawImage(im,(fr%5)*w.w,(fr/5|0)*w.h,w.w,w.h,sx(w.x),syy(w.y),w.w*k*D,w.h*k*D);
 const [hx,hy,hw,hh]=w.hub,h=img['hub-'+n];f.save();f.translate(sx(hx),syy(hy));f.scale(1,hh/hw);f.rotate(-a);f.drawImage(h,-hw*1.03*k*D,-hw*1.03*k*D,hw*2.06*k*D,hw*2.06*k*D);f.restore();
 const v=img['valve-'+n],va=(n=='f'?-1.15:.72)-a,q=n=='f'?[88,103,.62]:[122,122,.62],X=(w.rim[0]*(q[2])+hx*(1-q[2]))+q[0]*.74*Math.cos(va),Y=(w.rim[1]*q[2]+hy*(1-q[2]))+q[1]*.74*Math.sin(va),s=v.width;f.drawImage(v,sx(X-s/2),syy(Y-s/2),s*k*D,s*k*D)}
function draw(){sky();ground();for(const l of far)wrap(l.c,l.w,-pos*k*D*l.sp);
 f.clearRect(0,0,cf.width,cf.height);
 const top=-(my/k)-20;
 for(const t of trees){const x=GRAB+pos-t.x;if(!t.cut||x<2600)shade(b,x+20,GY+4,95,22,.5)}
 shade(b,330,962,330,26,.55);shade(b,560,1010,330,44,.75);shade(b,1290,1078,430,50,.8);shade(b,930,900,640,60,.6);
 /* stumps, then trees: standing ones where they grow, cut ones upright in the head */
 for(const t of trees)if(t.cut){const x=GRAB+pos-t.x;if(sx(x-80)<W*D){pine(t,x,SAW,GY,0);const w=62;f.fillStyle='#d9b98a';f.beginPath();f.ellipse(sx(x),syy(SAW),w*.98*k*D,11*k*D,0,0,7);f.fill();f.strokeStyle='#8f6a3f';f.lineWidth=1.5*k*D;for(const q of [.35,.65]){f.beginPath();f.ellipse(sx(x),syy(SAW),w*q*k*D,11*q*k*D,0,0,7);f.stroke()}tuft(f,x,GY+4,260)}}
 for(const t of trees)if(!t.cut){const x=GRAB+pos-t.x;if(sx(x+90)>0)pine(t,x+(t.sh?Math.sin(last/16)*2.2*t.sh:0),top,GY,0);if(sx(x+130)>0)tuft(f,x,GY+5,270)}
 if(lay>.5)for(let i=0;i<9;i++)shade(b,GRAB-60-i*170,GY+112,190,34,.62*(lay-.5)*2);
 f.save();const px0=GRAB+38,py=SAW+44;if(lay){f.translate(sx(px0),syy(py));f.rotate(-lay*1.556);f.translate(-sx(px0),-syy(py))}
 for(let i=trees.length;i--;){const t=trees[i];if(t.cut){const go=Math.min(1,t.cut),e=1-(1-go)**3,x=GRAB+(slotX(t)-GRAB)*e,o=[0,10,-8,4][t.slot]*lay;pine(t,x,top,SAW,-14*e*(1-lay)+o);
  if(lay){const y=SAW+o,w=[55,49,61][t.v];f.globalAlpha=Math.min(1,lay*3);f.fillStyle='#d2b285';f.beginPath();f.ellipse(sx(x),syy(y),w*k*D,17*k*D,0,0,7);f.fill();f.strokeStyle='#94704a';f.lineWidth=1.4*k*D;for(const q of [.98,.68,.36]){f.beginPath();f.ellipse(sx(x),syy(y),w*q*k*D,17*q*k*D,0,0,7);f.stroke()}f.globalAlpha=1}}}f.restore();
 if(lay>.97)for(let i=0;i<10;i++)tuft(f,GRAB-60-i*170,GY+128,290);
 const bob=saw?Math.sin(last/19)*1.1:0;f.drawImage(img.body,sx(0),syy(bob),1814*k*D,1140*k*D);wheel(R,'r');wheel(F,'f');tuft(f,560,1034,330,1.1);tuft(f,1290,1100,470,1);
 if(puff>0&&puff<2){const a=(2-puff)*.30;for(let i=0;i<7;i++)shadeC(f,GRAB-120-i*150,GY-10-puff*30,150*puff+60,46*puff+20,a)}
 for(const c of chips){f.globalAlpha=Math.min(1,c.l*2);f.fillStyle=c.c;f.save();f.translate(sx(c.x),syy(c.y));f.rotate(c.a);f.fillRect(-c.s*k*D,-c.s*.35*k*D,2*c.s*k*D,.7*c.s*k*D);f.restore()}f.globalAlpha=1}
const slotX=t=>GRAB+18+[78,44,8,-26][t.slot];
const tuft=(c,x,y,w,q=1)=>{const i=img.tuft;c.drawImage(i,sx(x-w/2),syy(y-w*.152*.72*q),w*k*D,w*.152*q*k*D)};
const say=t=>{$('#say').textContent=t};
function step(n){const raw=n-last,dt=Math.min(.04,raw/1000||.016);last=n;ema+=(Math.min(raw,120)-ema)*.12;if(++fr>14&&ema>30&&D>1){cap=1;fr=0;ema=16;size()} /* slow computer: draw fewer pixels */let lim=1;saw=0;
 for(const t of trees){const d=t.x-pos;if(!t.cut&&d<46&&vel>=0){lim=.26;saw=1;t.sh=1;for(let i=0;i<3;i++)if(chips.length<130)chips.push({x:GRAB-30+Math.random()*70,y:SAW+Math.random()*10,vx:-260-Math.random()*420,vy:-120-Math.random()*330,a:Math.random()*6,va:Math.random()*20-10,s:4+Math.random()*7,l:.9,c:['#e3c795','#c89f63','#f0dcb4'][Math.random()*3|0]});
   if(d<=0){t.cut=.001;t.sh=0;const c=trees.filter(t=>t.cut).length;say(`${c} of ${trees.length} trees cut`);ui()}}}
 vel+=(want*330*lim-vel)*Math.min(1,dt*(lim<1?9:3.4));if(!want&&Math.abs(vel)<3)vel=0;
 pos+=vel*dt;if(pos<0){pos=0;vel=0}if(pos>end()){pos=end();vel=0;if(want>0){want=0;auto=false}ui()}
 let live=0;for(const t of trees)if(t.cut&&t.cut<1){t.cut=Math.min(1,t.cut+dt*2.2);live=1}
 for(const c of chips){c.l-=dt;c.vy+=1300*dt;c.x+=(c.vx+vel)*dt;c.y+=c.vy*dt;c.a+=c.va*dt;if(c.y>GY+30){c.y=GY+30;c.vx=0;c.vy=0;c.va=0}}chips=chips.filter(c=>c.l>0);
 if(done()&&pos>=end()-2&&lay<1){lv+=dt*(1.2+5.5*lay);lay+=lv*dt;live=1;if(lay>=1){lay=1;if(lv>.35){lv*=-.13;lay=.9999}else lv=0;puff=puff||1;ui()}}
 if(puff>0&&puff<2){puff+=dt*1.6;live=1}
 
 draw();raf=(want||vel||live||chips.length)?requestAnimationFrame(step):0}
const kick=()=>{if(!raf&&ready){last=performance.now();raf=requestAnimationFrame(step)}};
const done=()=>trees.every(t=>t.cut);
function ui(){const e=done()&&lay>.98;$('#goText').textContent=e?'Plant them again':'Hold to drive';$('#back1').disabled=pos<30||done()}
function hold(el,dir){const on=e=>{if(!ready)return;if(e.type=='keydown'&&!['Enter',' '].includes(e.key))return;if(e.repeat)return e.preventDefault();e.preventDefault();el.focus({preventScroll:true});auto=false;
   if(dir>0&&done()&&lay>.98){plant();chips=[];vel=0;ui();draw();return}
   if(done()&&lay)return;want=dir;kick();ui();if(e.pointerId!=null)try{el.setPointerCapture(e.pointerId)}catch(_){}},off=()=>{if(!auto)want=0;ui()};
 el.addEventListener('pointerdown',on);el.addEventListener('keydown',on);for(const t of ['pointerup','pointercancel','keyup','blur','contextmenu'])el.addEventListener(t,e=>{t=='contextmenu'&&e.preventDefault();off()})}
hold($('#go'),1);hold($('#back1'),-1);
Promise.all(names.map(n=>new Promise((ok,no)=>{const i=new Image,key=n.replace('.webp','');i.onload=()=>{img[key]=i;(i.decode?i.decode():Promise.resolve()).then(ok,ok)};i.onerror=no;i.src='assets/'+(n.includes('.')?n:n+'.webp')}))).then(()=>{
 const rest=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));return (async()=>{const t=document.createElement('canvas').getContext('2d');t.canvas.width=t.canvas.height=8;for(const q in img){t.drawImage(img[q],0,0,8,8);await rest()}W=sec.clientWidth;plant();size();await rest();ready=true;$('.drive').hidden=false;sec.classList.add('ready');
 if(still){pos=end();trees.forEach(t=>t.cut=1);lay=1}draw();ui();document.fonts&&document.fonts.status!='loaded'&&document.fonts.ready.then(()=>{size();draw()});
 if(!still)setTimeout(()=>{if(!want&&pos==0&&scrollY<200){auto=true;want=1;kick()}},700);
 new ResizeObserver(()=>{if(sec.clientWidth==W&&sec.clientHeight==H)return;const s=small();W=sec.clientWidth;if(small()!=s){plant();if(still){pos=end();trees.forEach(t=>t.cut=1);lay=1}}size();draw();ui()}).observe(sec);
 window.S={get pos(){return pos},get cut(){return trees.filter(t=>t.cut).length},get run(){return!!raf},get n(){return trees.length},get lay(){return lay}}})()
}).catch(()=>sec.classList.add('plain'));

/* ---------- walk around ---------- */
const st=$('#stage'),im=[...st.children],you=$('#you'),ring=$('#ring'),lab=['Left side','Front','Right side','Rear'];let at=0,ang=0,busy=null;
const load=()=>im.forEach(i=>{if(i.dataset.src){i.src=i.dataset.src;delete i.dataset.src}});
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){load();o.disconnect()}},{rootMargin:'900px'}).observe(st);
function turn(to,dir){const n=((to%4)+4)%4;load();if(n==at)return;const o=im[at],i=im[n];ang+=dir*90;you.style.transition=still?'none':'transform .55s cubic-bezier(.2,.8,.2,1)';you.style.transform=`rotate(${ang}deg)`;at=n;
 ring.setAttribute('aria-valuenow',n+1);ring.setAttribute('aria-valuetext',lab[n]);im.forEach(x=>{x.getAnimations().forEach(a=>a.cancel());x.classList.toggle('on',x==i);x.style.zIndex=x==i?2:x==o?1:0});
 if(still)return;o.animate([{transform:'none',opacity:1,visibility:'visible'},{transform:`translateX(${-dir*22}%) scale(1.06)`,opacity:1,visibility:'visible'}],{duration:560,easing:'cubic-bezier(.2,.8,.2,1)'});
 i.animate([{clipPath:dir>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)',transform:`translateX(${dir*14}%) scale(1.06)`},{clipPath:'inset(0 0 0 0)',transform:'none'}],{duration:560,easing:'cubic-bezier(.2,.8,.2,1)'})}
$('#wr').onclick=()=>turn(at+1,1);$('#wl').onclick=()=>turn(at-1,-1);
let px=null;st.addEventListener('pointerdown',e=>{px=e.clientX;load();st.setPointerCapture(e.pointerId)});st.addEventListener('pointermove',e=>{if(px===null)return;const d=e.clientX-px;if(Math.abs(d)>st.clientWidth*.16){turn(at+(d<0?1:-1),d<0?1:-1);px=e.clientX}});for(const t of ['pointerup','pointercancel'])st.addEventListener(t,()=>px=null);
const aim=e=>{const r=ring.getBoundingClientRect(),a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI,q=((Math.round((a-90)/90)%4)+4)%4,d=((q-at)%4+4)%4;if(d)turn(at+(d==3?-1:1),d==3?-1:1)};let rg=0;
ring.addEventListener('pointerdown',e=>{rg=1;ring.setPointerCapture(e.pointerId);aim(e)});ring.addEventListener('pointermove',e=>rg&&aim(e));for(const t of ['pointerup','pointercancel'])ring.addEventListener(t,()=>rg=0);
ring.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();turn(at+d,d)}});

/* ---------- cab window and form ---------- */
const pane=$('#pane'),wipe=()=>{if(still)return;pane.classList.remove('dry','go');void pane.offsetWidth;pane.classList.add('go')};pane.addEventListener('animationend',()=>{pane.classList.remove('go');pane.classList.add('dry')});
if(still)pane.classList.add('dry');else new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(wipe,250)}},{threshold:.55}).observe(pane);
$('#wipe').onclick=wipe;
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#note').textContent='This is a design preview. Please contact Bullock Brothers at 919-934-1174.'});
})();
