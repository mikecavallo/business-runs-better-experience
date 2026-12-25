// Their own house, from line drawing to finished photo, one part at a time.
(()=>{
const c=document.getElementById('house'),x=c.getContext('2d'),K=1.5,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wide=matchMedia('(min-width:901px)');wide.addEventListener('change',()=>wake());
const btn=document.getElementById('build'),say=document.getElementById('say');
const P=[
 {n:'Left wing',s:[[[178,492],[178,289],[291,175],[330,212],[404,288],[366,304],[372,316],[392,320],[392,492]]]},
 {n:'Front door',s:[[[366,312],[366,304],[482,258],[592,303],[592,307],[566,318],[566,546],[376,546],[376,470],[392,468],[392,320],[372,318]]]},
 {n:'Porch',s:[[[566,318],[592,303],[768,301],[828,318],[946,332],[946,486],[566,486]]]},
 {n:'Upper floor',s:[[[338,212],[484,68],[676,258],[640,262],[636,302],[592,303],[482,258],[404,288]],[[636,302],[638,264],[788,262],[788,274],[770,276],[768,301]]]},
 {n:'Roof',s:[[[262,204],[280,142],[412,142],[338,212],[330,212],[291,175]],[[556,142],[696,142],[696,200],[742,206],[744,184],[790,258],[788,264],[676,258]]]},
 {n:'Chimney',s:[[[694,66],[744,64],[744,206],[696,200]]]}];
P.forEach(p=>{p.path=new Path2D();let a=1e9,b=0;p.s.forEach(q=>{q.forEach(([u,v],i)=>{i?p.path.lineTo(u*K,v*K):p.path.moveTo(u*K,v*K);a=Math.min(a,v);b=Math.max(b,v);});p.path.closePath();});p.a=a*K;p.b=b*K;p.on=0;p.k=0;p.h=0;});
const ease=t=>1-(1-t)**3,photo=new Image(),lines=new Image(),off=document.createElement('canvas');off.width=1536;off.height=1024;const o=off.getContext('2d');
let draw=calm?1:0,land=0,landOn=0,hot=null,raf=0,last=0,queue=0,ready=false;
function soft(img,fn){o.globalCompositeOperation='source-over';o.clearRect(0,0,1536,1024);o.drawImage(img,0,0,1536,1024);o.globalCompositeOperation='destination-in';o.fillStyle=fn();o.fillRect(0,0,1536,1024);x.drawImage(off,0,0);}
function paint(){
  x.clearRect(0,0,1536,1024);
  if(land<1){
    if(draw<1)soft(lines,()=>{const y=860-draw*900,g=o.createLinearGradient(0,y-110,0,y+40);g.addColorStop(0,'#0000');g.addColorStop(1,'#000');return g;});
    else x.drawImage(lines,0,0,1536,1024);
  }
  if(land>0){
    if(land<1){const r=ease(land)*1350;soft(photo,()=>{const g=o.createRadialGradient(840,820,Math.max(0,r-260),840,820,r+1);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');return g;});}
    else x.drawImage(photo,0,0,1536,1024);
    if(wide.matches){x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(120,0,350,0);g.addColorStop(0,'#0000');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,1536,1024);x.globalCompositeOperation='source-over';}
  }
  P.forEach(p=>{
    if(p.h>.01&&p.k<1){x.globalAlpha=p.h*.5;x.fillStyle='#86c4b5';x.fill(p.path);x.globalAlpha=1;}
    if(p.k>0){const y=p.b-(p.b-p.a)*ease(p.k);x.save();x.clip(p.path);x.beginPath();x.rect(0,y,1536,1024);x.clip();x.drawImage(photo,0,0,1536,1024);x.restore();
      if(p.k<1){x.save();x.clip(p.path);x.fillStyle='#a8792c';x.fillRect(0,y-3,1536,4);x.restore();}}
  });
}
function tick(t){
  const d=Math.min(.05,(t-last)/1000||.016);last=t;let live=false;
  const go=(v,to,s)=>{const n=calm?to:v<to?Math.min(to,v+d*s):Math.max(to,v-d*s);if(n!==v||n!==to)live=true;return n;};
  draw=go(draw,1,.75);
  P.forEach(p=>{p.k=go(p.k,p.on,p.on?1.15:2.6);p.h=go(p.h,hot===p&&!p.on?1:0,6);});
  if(P.every(p=>p.k===1)&&!landOn){landOn=1;}
  land=go(land,landOn,landOn?.62:2.4);
  paint();raf=live?requestAnimationFrame(tick):0;
}
const wake=()=>{if(!raf&&ready){last=performance.now();raf=requestAnimationFrame(tick);}};
function tell(){const n=P.filter(p=>p.on).length;btn.textContent=n===6?'Back to the drawing':n>1?'Finish the house':'Build the house';
  say.textContent=n===6?'Every detail in place':n>1?n+' of 6 parts built':'Or tap one part at a time';}
function put(p,v){p.on=v;tell();wake();}
btn.addEventListener('click',()=>{clearInterval(queue);
  if(P.every(p=>p.on)){landOn=0;P.forEach(p=>p.on=0);tell();wake();return;}
  if(calm){P.forEach(p=>p.on=1);tell();wake();return;}
  const next=()=>{const p=P.find(p=>!p.on);if(p)put(p,1);if(P.every(p=>p.on))clearInterval(queue);};next();queue=setInterval(next,430);});
const at=e=>{const r=c.getBoundingClientRect(),u=(e.clientX-r.left)/r.width*1536,v=(e.clientY-r.top)/r.height*1024;x.setTransform(1,0,0,1,0,0);return [...P].reverse().find(p=>x.isPointInPath(p.path,u,v))||null;};
c.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const p=landOn?null:at(e);c.style.cursor=p&&!p.on?'pointer':'';if(p!==hot){hot=p;wake();}});
c.addEventListener('pointerleave',()=>{hot=null;wake();});
c.addEventListener('click',e=>{const p=at(e);if(p&&!landOn&&!p.on)put(p,1);});
Promise.all([photo,lines].map((i,n)=>{i.src=n?'assets/lines.webp':'assets/house.webp';return i.decode();})).then(()=>{ready=true;wake();setTimeout(()=>{if(P.every(p=>!p.on))put(P[1],1);},calm?0:1150);}).catch(()=>{});
window.crane={P,state:()=>({draw,land,built:P.map(p=>p.k)})};
})();
