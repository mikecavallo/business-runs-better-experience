(()=>{
const hero=document.getElementById('hero'),cv=document.getElementById('cal'),x=cv.getContext('2d'),h1=hero.querySelector('h1'),sp=[...h1.children],jaw=document.getElementById('jaw'),unit=document.getElementById('unit'),blade=document.getElementById('blade'),under=hero.querySelector('.under');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,steel=new Image;
let W,H,D,ph,L,lo,hi,gap,target,by,bh,ty,th,jh,jw,hw,hh,back,head,mm=false,raf=0,drag=null,v=0,tab=[];
const F=100,AX=[50,70,90,110,130,150];
function measure(){const lines=ph?['Precision','is our','passion']:['Precision is','our passion'];tab=[];
  sp.forEach((s,i)=>{s.textContent=lines[i]||'';s.hidden=!lines[i];if(!lines[i])return;s.style.transform='none';tab.push(AX.map(a=>{s.style.fontVariationSettings=`"wdth" ${a}`;return s.offsetWidth}))})}
function tex(g,X,Y,w,h){g.save();g.clip();if(steel.naturalWidth){g.fillStyle=g.createPattern(steel,'repeat')}else g.fillStyle='#cdd2d6';g.fillRect(X,Y,w,h);
  const l=g.createLinearGradient(0,Y,0,Y+h);l.addColorStop(0,'rgba(255,255,255,.75)');l.addColorStop(.12,'rgba(255,255,255,.1)');l.addColorStop(.7,'rgba(40,50,60,.12)');l.addColorStop(1,'rgba(20,28,36,.5)');g.fillStyle=l;g.fillRect(X,Y,w,h);g.restore()}
function jawPath(g,X,Y,dir){const w=jw*dir,t=Y+jh;g.beginPath();g.moveTo(X,Y);g.lineTo(X,t);g.lineTo(X-w*.22,t);g.quadraticCurveTo(X-w*.42,Y+jh*.62,X-w*.72,Y+jh*.34);g.quadraticCurveTo(X-w,Y+jh*.2,X-w,Y);g.closePath()}
const bevel=g=>{g.lineWidth=1.5;g.strokeStyle='rgba(255,255,255,.85)';g.stroke()};
function make(){
  const c=(w,h)=>{const k=document.createElement('canvas');k.width=w*D;k.height=h*D;const g=k.getContext('2d');g.scale(D,D);return[k,g]};
  let g,k;const jy=by+bh*.4;[back,g]=c(W,jy+jh+50);
  g.shadowColor='rgba(60,0,0,.55)';g.shadowBlur=22;g.shadowOffsetY=14;g.fillStyle='#aab';jawPath(g,L,jy,1);g.fill();g.fillRect(-20,by,W+40,bh);g.shadowColor='transparent';
  jawPath(g,L,jy,1);tex(g,0,jy,L+2,jh);jawPath(g,L,jy,1);bevel(g);
  g.beginPath();g.rect(0,by,W,bh);tex(g,0,by,W,bh);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(0,by,W,1.5);g.fillStyle='rgba(10,16,22,.55)';g.fillRect(0,by+bh-1.5,W,1.5);
  g.fillStyle='rgba(20,28,36,.16)';g.fillRect(0,by+bh*.34,W,bh*.14);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(0,by+bh*.48,W,1);
  g.fillStyle='#22282d';g.font=`700 ${ph?12:16}px Hanken,Arial`;g.textAlign='center';
  for(let i=0,p;(p=L+i*6)<W;i++){const m=i%16===0,q=i%8===0,z=bh*(m?.36:q?.27:.17);g.fillRect(Math.round(p)-.5,by+bh-z,1.3,z);if(m)g.fillText(i/16,p,by+bh*.26)}
  [head,k]=c(hw+60,jy+jh+50);const y0=by-(hh-bh)/2,X=30,J=X+hw*.74;head.y0=y0;
  k.shadowColor='rgba(60,0,0,.6)';k.shadowBlur=22;k.shadowOffsetY=14;k.fillStyle='#aab';jawPath(k,J,jy,-1);k.fill();k.beginPath();k.roundRect(X,y0,hw,hh,8);k.fill();k.shadowColor='transparent';
  jawPath(k,J,jy,-1);tex(k,J-2,jy,jw+4,jh);jawPath(k,J,jy,-1);bevel(k);
  k.beginPath();k.roundRect(X,y0,hw,hh,8);tex(k,X,y0,hw,hh);k.beginPath();k.roundRect(X+.75,y0+.75,hw-1.5,hh-1.5,7);bevel(k);
  k.fillStyle='#17191c';k.beginPath();k.roundRect(X+hw*.05,y0+hh*.13,hw*.68,hh*.74,6);k.fill();k.fillStyle='#c9d6c4';k.beginPath();k.roundRect(X+hw*.08,y0+hh*.22,hw*.62,hh*.56,3);k.fill();
  k.fillStyle='#17191c';k.beginPath();k.arc(X+hw*.865,y0+hh*.5,hh*.21,0,7);k.fill();k.fillStyle='#e01319';k.beginPath();k.arc(X+hw*.865,y0+hh*.5,hh*.21-3,0,7);k.fill();
  jaw.style.width=hw+'px';jaw.style.height=y0+hh+'px';blade.style.width=jw+'px';blade.style.height=jy+jh+'px'}
function draw(){
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);x.drawImage(back,0,0,back.width/D,back.height/D);const J=L+gap,X=J-hw*.74;x.drawImage(head,X-30,0,head.width/D,head.height/D);
  const y0=head.y0,n=mm?(gap/96*25.4).toFixed(2):(Math.round(gap/96*2000)/2000).toFixed(4);
  x.fillStyle='#17201a';x.textAlign='right';x.textBaseline='middle';x.font=`700 ${hh*.28}px Hanken,Arial`;x.fillText(n,X+hw*.545,y0+hh*.515);x.font=`700 ${hh*.15}px Hanken,Arial`;x.fillText(mm?'mm':'in',X+hw*.685,y0+hh*.585);
  const pad=ph?5:12,w=gap-pad*2,lh=th/tab.length,k=lh/F*1.12;
  tab.forEach((t,i)=>{let a=0;while(a<4&&t[a+1]*k<w)a++;const p=t[a]*k,q=t[a+1]*k,ax=Math.max(50,Math.min(150,AX[a]+(w-p)/(q-p)*20)),nat=p+(q-p)*(ax-AX[a])/20;
    sp[i].style.fontVariationSettings=`"wdth" ${ax.toFixed(1)}`;sp[i].style.transform=`translate(${L+pad}px,${ty+i*lh-lh*.06}px) scale(${(k*w/nat).toFixed(4)},${k.toFixed(4)})`});
  jaw.style.transform=`translate(${X}px,0)`;blade.style.transform=`translate(${J}px,0)`;unit.style.transform=`translate(${X+hw*.865-22}px,${y0+hh*.5-22}px)`;
  jaw.setAttribute('aria-valuenow',Math.round((gap-lo)/(hi-lo)*100));jaw.setAttribute('aria-valuetext',n+(mm?' millimeters':' inches'))}
function step(){v=(v+(target-gap)*.09)*.72;gap+=v;if(Math.abs(target-gap)<.05&&Math.abs(v)<.05){gap=target;raf=0;draw();return}draw();raf=requestAnimationFrame(step)}
const go=t=>{target=Math.max(lo,Math.min(hi,t));if(calm){gap=target;draw()}else if(!raf)raf=requestAnimationFrame(step)};
function size(first){
  const f=first||!hi?0:(gap-lo)/(hi-lo),f2=first||!hi?0:(target-lo)/(hi-lo);
  W=hero.clientWidth;H=hero.clientHeight;ph=innerWidth<=900;D=Math.min(devicePixelRatio||1,ph?2:1.5);
  bh=ph?46:78;by=ph?26:44;hh=ph?70:118;hw=ph?150:270;jw=ph?20:64;const pad=parseFloat(getComputedStyle(under).left);L=ph?pad+12:pad+jw;
  ty=by+hh+(ph?2:6);th=under.offsetTop-ty-(ph?30:50);jh=ty+th-(by+bh*.4)+(ph?6:12);
  hi=ph?W-L-44:W-L-pad;lo=hi*(ph?.5:.42);cv.width=W*D;cv.height=H*D;measure();make();gap=lo+f*(hi-lo);target=lo+f2*(hi-lo);draw()}
function start(){size(true);if(calm)return go(hi*.8);setTimeout(()=>{if(drag===null&&gap===lo)go(hi*(ph?1:.9))},350)}
for(const el of[jaw,blade]){el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);drag=e.clientX-gap});el.addEventListener('pointermove',e=>{if(drag!==null)go(e.clientX-drag)});for(const t of['pointerup','pointercancel'])el.addEventListener(t,()=>drag=null)}
jaw.addEventListener('keydown',e=>{const d={ArrowLeft:-24,ArrowDown:-24,ArrowRight:24,ArrowUp:24,Home:-9999,End:9999}[e.key];if(d){e.preventDefault();go(target+d)}});
unit.addEventListener('click',()=>{mm=!mm;draw()});
const ok=p=>p.catch(()=>{});steel.src='assets/steel.webp';
Promise.race([Promise.all([ok(document.fonts.load('900 100px Anybody')),ok(document.fonts.load('700 16px Hanken')),ok(steel.decode())]),new Promise(r=>setTimeout(r,1200))]).then(()=>{start();document.fonts.ready.then(()=>size());steel.addEventListener('load',()=>size())});
let lw=innerWidth,rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth!==lw||Math.abs(hero.clientHeight-H)>90){lw=innerWidth;size()}},150)});
})();
