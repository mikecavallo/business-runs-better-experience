(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
/* Straw. Units are photo pixels at 1700 x 1275. The soil sits over the real photo;
   each needle that lands scratches a needle-shaped hole in it. */
const W=1700,H=1275,OY=783/2016*1700,OH=344/2016*1700,K=2016/1700,sc=$('#scene'),pic=sc.querySelector('img'),soil=$('#soil'),air=$('#air'),sx=soil.getContext('2d'),ax=air.getContext('2d'),hint=$('#hint'),all=$('#all');
let v={},D=1,img,ready=false,fly=[],raf=0,used=false,done=false,last=null,timers=[];
const beds=[[60,1512,680,900]];
function fit(){
  const w=sc.clientWidth,h=sc.clientHeight,ph=innerWidth<=860,s=ph?Math.max(w/760,h/650):Math.max(w/1360,h/800),vw=w/s,vh=h/s;
  v={s,w,h,x:clamp(ph?620:855-vw/2,0,W-vw),y:clamp(ph?330:775-vh*.55,0,H-vh)};
  const at=(e,x,y,a,b)=>e.style.cssText=`left:${(x-v.x)*s}px;top:${(y-v.y)*s}px;width:${a*s}px;height:${b*s}px`;
  at(pic,0,0,W,H);at(soil,0,OY,W,OH);if(done)soil.style.opacity=0;D=Math.min(devicePixelRatio||1,2);air.width=w*D;air.height=h*D;air.style.cssText='left:0;top:0;width:100%;height:100%';
  hint.style.transform=`translate(${((ph?1130:1130)-v.x)*s}px,${((ph?850:772)-v.y)*s}px) translate(-50%,-50%)`;
}
function bare(){sx.globalCompositeOperation='source-over';sx.clearRect(0,0,W,OH);if(img)sx.drawImage(img,0,0,W,OH)}
const size=y=>clamp(.45+(y-640)/520,.45,1.5);
function stroke(c,x,y,a,l,w){const dx=Math.cos(a)*l/2,dy=Math.sin(a)*l/2*.6,k=l*.12;c.lineWidth=w;c.beginPath();c.moveTo(x-dx,y-dy);c.quadraticCurveTo(x+dy*.5,y-k,x+dx,y+dy);c.stroke()}
function land(x,y,n){
  sx.globalCompositeOperation='destination-out';sx.lineCap='round';const z=size(y);
  for(let i=0;i<n;i++){sx.strokeStyle=`rgba(0,0,0,${R(.65,1)})`;stroke(sx,x+R(-42,42)*z,y-OY+R(-19,19)*z,R(-.9,.9)+(Math.random()<.3?1.2:0),R(26,62)*z,R(2.2,4.6)*z)}
}
const TONE=['#d98a4e','#b8672f','#e6a56b','#a4552a','#c97a42'];
function toss(px,py,n=11){
  if(!inBed(px,py))return;const z=size(py);
  for(let i=0;i<n;i++){const tx=px+R(-95,95)*z,ty=py+R(-52,52)*z;
    if(calm){land(tx,ty,16);continue}
    fly.push({x0:px+R(-20,20)*z,y0:py-R(95,170)*z,tx,ty,t:-R(0,.12),d:R(.34,.56),a:R(-1.5,1.5),sp:R(-7,7),l:R(34,68)*z,c:TONE[i%5],z})}
  if(!calm&&!raf){prev=performance.now();raf=requestAnimationFrame(tick)}
}
const inBed=(x,y)=>beds.some(b=>x>b[0]&&x<b[1]&&y>b[2]-25&&y<b[3]+25);
let prev=0;
function tick(now){
  const dt=Math.min(.04,(now-prev)/1000);prev=now;ax.setTransform(D*v.s,0,0,D*v.s,-v.x*v.s*D,-v.y*v.s*D);ax.clearRect(v.x,v.y,v.w/v.s,v.h/v.s);ax.lineCap='round';
  fly=fly.filter(n=>{n.t+=dt/n.d;if(n.t<0)return true;if(n.t>=1){land(n.tx,n.ty,16);return false}
    const e=n.t*n.t,x=n.x0+(n.tx-n.x0)*n.t,y=n.y0+(n.ty-n.y0)*(e*.8+n.t*.2)-Math.sin(n.t*Math.PI)*14*n.z;ax.strokeStyle=n.c;stroke(ax,x,y,n.a+n.sp*n.t*n.d,n.l,2.8*n.z);return true});
  raf=fly.length?requestAnimationFrame(tick):0;
}
const pt=e=>{const r=sc.getBoundingClientRect();return[(e.clientX-r.left)/v.s+v.x,(e.clientY-r.top)/v.s+v.y]};
function use(){if(!used){used=true;hint.classList.add('gone')}timers.forEach(clearTimeout);timers=[]}
let down=false;
sc.addEventListener('pointerdown',e=>{if(!ready||done)return;down=true;const p=pt(e);if(inBed(...p))use();toss(...p,15);last=p});
addEventListener('pointermove',e=>{if(!down||done)return;const p=pt(e);if(Math.hypot(p[0]-last[0],p[1]-last[1])<26)return;if(inBed(...p))use();toss(...p,11);last=p});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>down=false));
all.addEventListener('click',()=>{
  if(!ready)return;use();hint.classList.add('gone');
  if(done){done=false;soil.style.transition='none';soil.style.opacity=1;fly=[];bare();all.textContent='Spread it all';return}
  done=true;all.textContent='Start over';
  const x0=Math.max(110,v.x),x1=Math.min(1500,v.x+v.w/v.s),end=()=>{soil.style.transition='opacity .6s';soil.style.opacity=0};
  if(calm)return end();
  for(let i=0;i<26;i++)timers.push(setTimeout(()=>{const x=x0+(x1-x0)*i/25;for(const y of[700,745,790,845])toss(x+R(-20,20),y+R(-12,12),5)},i*46));
  timers.push(setTimeout(end,1450));
});
{const i=new Image;i.onload=()=>{img=i;soil.width=2016;soil.height=344;sx.scale(K,K);bare();ready=true;
  /* one long throw, left to right; the right side stays bare for the visitor */
  const ph=innerWidth<=860,x0=ph?640:400,x1=ph?960:980,n=ph?9:15;
  for(let k=0;k<n;k++){const x=x0+(x1-x0)*k/(n-1),y=796-Math.sin(k/(n-1)*Math.PI)*34;calm?toss(x,y,16):timers.push(setTimeout(()=>toss(x,y,26),250+k*(ph?85:62)))}};
 i.onerror=()=>{hint.style.display=all.style.display='none'};i.src='assets/soil.webp'}
fit();addEventListener('resize',fit);

/* keyboard for the two pickers */
function radios(box,fn){const b=[...box.querySelectorAll('[role=radio]')],go=(i,f)=>{b.forEach((o,k)=>{o.setAttribute('aria-checked',k==i);o.tabIndex=k==i?0:-1});if(f)b[i].focus();fn(b[i],i)};
  b.forEach((o,i)=>{o.addEventListener('click',()=>go(i));o.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();go((i+d+b.length)%b.length,true)}})});return go}
const yr=$('#year');for(let i=0;i<52;i++){const s=document.createElement('i');s.style.transitionDelay=i*9+'ms';yr.append(s)}
const mow=n=>[...yr.children].forEach((s,i)=>s.classList.toggle('on',n==4?i==0||(i*12/52|0)!=((i-1)*12/52|0):i%n==0));
radios($('#pick'),b=>mow(+b.dataset.n));
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();mow(+$('#pick [aria-checked=true]').dataset.n)}},{threshold:.5}).observe(yr);
const tb=$('#towns');['Leland','Wilmington','Hampstead','Castle Hayne','Carolina Beach','Wrightsville Beach','Figure Eight Island'].forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.textContent=t;b.tabIndex=i?-1:0;b.setAttribute('aria-checked','false');tb.append(b)});
radios(tb,b=>{const t=b.textContent;$('#tcta').textContent=(t=='Figure Eight Island'?'Get a quote on ':'Get a quote in ')+t;$('#town').value=t});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#msg').textContent='This is a design preview. Please contact Wilmington Lawn Care at 910-231-1009.'});
})();
