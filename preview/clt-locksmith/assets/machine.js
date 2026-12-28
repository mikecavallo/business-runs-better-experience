// The key machine. Every layer is one of our own renders at 11 px per mm, centred on world (0, 14).
(()=>{
const L=/*LAYERS*/{"home":{"c":[227,485,2552,1276],"b":[1693,669,2028,725]},"biz":{"c":[227,497,2552,1276],"b":[1709,667,2061,705]},"cab":{"c":[227,515,2552,1276],"b":[1695,677,1950,717]},"guide":[681,322,969,742],"wheel":[1632,113,1733,775],"size":[2552,1276]}/*END*/,P=11,KP=20,COS=Math.cos(34*Math.PI/180),GX=-41,WX=37,CY=6.7;
const CUTS={home:[2.6,1.1,3.1,1.8,.7],biz:[1,3,1.6,2.4,.6,2.8],cab:[1.5,.7,2,1.2]},LEN={home:31,biz:34,cab:24},HALF={home:4.3,biz:4.6,cab:3.5},BOW={home:-27.7,biz:-26.5,cab:-21.6};
const $=s=>document.querySelector(s),cv=$('#cut'),c=cv.getContext('2d'),stage=$('#stage'),t=$('#t'),say=$('#say'),tags=[$('.tag.a'),$('.tag.b')],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ASK='Slide the carriage to cut your new key.',GO='Keep sliding. The wheel cuts what the guide feels.',DONE='Done. Both keys have the same teeth.';
const pitch=k=>{const p=k==='cab'?3.4:4.2;return[p,(LEN[k]-p-3.4)/(CUTS[k].length-1)]};
const depth=(x,k)=>{const[p,st]=pitch(k);let d=Math.min(3,Math.max(0,(x-LEN[k]+2.6)*1.15));CUTS[k].forEach((v,i)=>{d=Math.max(d,v-Math.max(0,Math.abs(x-p-i*st)-.55)*1.05)});return d};
const img={},load=n=>img[n]||(img[n]=new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src='assets/'+n+'.webp'}));
let kind='home',S={},w=0,h=0,dpr=1,views=[],match={},u=0,low=0,goal=0,back=0,lift=0,shine=0,spin=0,ph=0,chips=[],laid=[],stuck=[],run=false,last=0,idle=0,ready=false,touched=false;
const top=()=>LEN[kind]+4,cut=()=>low<=.02,finished=()=>cut()&&goal<=.02,ease=x=>x*x*(3-2*x);
function size(){
 dpr=Math.min(devicePixelRatio||1,2);w=stage.clientWidth;h=stage.clientHeight;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
 const phone=innerWidth<=760;
 if(phone){const k=Math.max(w/64,h/2/50),H=h/2;views=[[0,0,w,H,w/2-(GX-5)*k,H*.5,k],[0,H,w,H,w/2-(WX-5)*k,H*.5,k]]}
 else{const k=Math.max(w/188,h/100);views=[[0,0,w,h,w/2,h*.675,k]]}
 // [x, y, width, height, screen x of world 0, screen y of the contact line, px per mm]
 for(const v of views){const k=v[6];v[5]=Math.min(v[1]+(72-CY)*k,Math.max(v[1]+v[3]-(CY+44)*k,v[1]+v[5]))}
 // where the two finished keys are held up for comparison
 const y0=phone?0:$('.over').offsetHeight-6,room=h-y0;match={k:Math.min((w-(phone?34:120))/64,room/2/(phone?21.5:20.5),12.5),y0,room}
}
const shift=()=>-(HALF[kind]-Math.min(3,depth(u,kind)))-Math.max(0,u-LEN[kind])/4*5-back*8;
function layer(v,i,b,dx,dy,sx,sw){const k=v[6],s=k/P,W=b[2]-b[0],H=b[3]-b[1];
 c.drawImage(i,sx||0,0,sw||W,H,v[4]+dx*k+(b[0]-L.size[0]/2)*s,v[5]-(14-CY)*k-dy*COS*k+(b[1]-L.size[1]/2)*s,W*s,H*s)}
function chip(v,p,ox=0,oy=0){const k=v[6],f=Math.abs(Math.cos(p.r)),l=p.l*(.45+.55*Math.abs(Math.sin(p.q)))*k;c.save();c.translate(v[4]+(p.x+ox)*k,v[5]-(p.y+oy-CY)*k);c.rotate(p.r);c.fillStyle=f>.82?'#ffe9b0':f>.5?'#e2a83f':'#8a5a18';c.beginPath();c.ellipse(0,0,l/2,p.w*k/2,0,0,7);c.fill();c.restore()}
function tools(v,only){
 if(only!==WX)layer(v,S.guide,L.guide,0,0);if(only===GX)return;
 const W=L.wheel[2]-L.wheel[0];layer(v,S.wheel,L.wheel,0,0,W*(Math.floor(ph)%4),W);
 if(spin>.3){c.globalAlpha=.5;layer(v,S.wheel,L.wheel,0,0,W*((Math.floor(ph)+2)%4),W);c.globalAlpha=1}}
const px=n=>Math.round(n*dpr)/dpr;
function draw(){
 c.setTransform(dpr,0,0,dpr,0,0);c.imageSmoothingQuality='high';const dy=shift(),dx=-u,up=lift>.001&&S.empty&&S.old;
 for(const v of views){c.save();c.beginPath();c.rect(v[0],v[1],v[2],v[3]);c.clip();
  layer(v,S.bench,[0,0,L.size[0],L.size[1]],0,0);for(const p of laid)chip(v,p);tools(v);
  const k=v[6],b=L[kind];
  if(up)layer(v,S.empty,b.c,dx,dy);
  else{
   // left of the line the blank is still uncut, right of it the wheel has already been
   const Y=v[5]-(14-CY)*k-dy*COS*k-L.size[1]/2*k/P,X=v[4]+dx*k-L.size[0]/2*k/P,y0=px(Y+b.b[1]*k/P)+1,hh=px(Y+b.b[3]*k/P)-1-y0,x0=px(X+b.b[0]*k/P)+1,x1=px(X+b.b[2]*k/P)-1,m=px(Math.min(x1,Math.max(x0,v[4]+(WX+low-u)*k)));
   c.save();c.beginPath();c.rect(v[0]-1,v[1]-1,v[2]+2,v[3]+2);if(m>x0)c.rect(x0,y0,m-x0,hh);c.clip('evenodd');layer(v,S.car,b.c,dx,dy);c.restore();
   if(m>x0){c.save();c.beginPath();c.rect(x0,y0,m-x0,hh);c.clip();layer(v,S.blank,b.b,dx,dy);c.restore()}}
  for(const p of stuck)chip(v,p,dx,dy*COS);
  // the rest of the guide and wheel is below the keys; only the part above the contact point is in front
  for(const x of[GX,WX]){const a=v[4]+x*k,y=v[5];c.save();c.beginPath();c.moveTo(a-.55*k,y);c.lineTo(a+.55*k,y);c.lineTo(a+3*k,y-2.4*COS*k);c.lineTo(a+18*k,y-4*k);c.lineTo(a+18*k,v[1]);c.lineTo(a-18*k,v[1]);c.lineTo(a-18*k,y-4*k);c.lineTo(a-3*k,y-2.4*COS*k);c.closePath();c.clip();tools(v,x);c.restore()}
  for(const p of chips)chip(v,p);c.restore()}
 if(up)hold(dx,dy);label(dx,dy)
}
// the finished pair: old key above, new key below, teeth in line
function spot(i,dx,dy){const v=views[Math.min(i,views.length-1)],e=ease(lift),k=v[6],m=match,mid=(BOW[kind]+LEN[kind])/2;
 const X0=v[4]+((i?WX:GX)+dx)*k,Y0=v[5]-dy*COS*k,X1=w/2-mid*m.k,Y1=m.y0+m.room*(i?.76:.29)+(innerWidth<=760?2:0),arc=Math.sin(Math.PI*e)*-10;
 return{x:X0+(X1-X0)*e,y:Y0+(Y1-Y0)*e+arc,k:k+(m.k-k)*e}}
const gl=document.createElement('canvas'),g=gl.getContext('2d');
function hold(dx,dy){const e=ease(lift);c.fillStyle=`rgba(2,20,15,${.74*e})`;c.fillRect(0,0,w,h);const a=[spot(0,dx,dy),spot(1,dx,dy)],W=S.old.width,H=S.old.height;gl.width=W/2;gl.height=H/2;
 if(shine>0){const[p,st]=pitch(kind),al=Math.min(1,shine*2.2);c.strokeStyle=`rgba(246,215,140,${.55*al})`;c.lineWidth=1.25;c.setLineDash([3,4]);CUTS[kind].forEach((d,i)=>{const x=p+i*st,X=a[0].x+x*a[0].k,f=s=>s.y-(HALF[kind]-d)*COS*s.k;if(shine*1.3<i/CUTS[kind].length)return;c.beginPath();c.moveTo(X,f(a[0])+1);c.lineTo(X,f(a[1])-2);c.stroke()});c.setLineDash([])}
 for(const i of[0,1]){const s=a[i],q=s.k/KP,X=s.x+3*s.k-W/2*q,Y=s.y-H/2*q;c.save();c.shadowColor=`rgba(0,0,0,${.6*e})`;c.shadowBlur=26*dpr*e;c.shadowOffsetY=12*dpr*e;c.drawImage(i?S.fresh:S.old,X,Y,W*q,H*q);c.restore();
  if(shine>0&&shine<1){g.globalCompositeOperation='source-over';g.clearRect(0,0,W/2,H/2);g.drawImage(i?S.fresh:S.old,0,0,W/2,H/2);g.globalCompositeOperation='source-in';const x=(shine*1.5-.25)*W/2,r=g.createLinearGradient(x-70,0,x+70,40);r.addColorStop(0,'#fff0');r.addColorStop(.5,'#fff8dcee');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,W/2,H/2);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=i?.85:.6;c.drawImage(gl,X,Y,W*q,H*q);c.restore()}}}
function label(dx,dy){const e=ease(lift),v=views[0],phone=views.length>1;tags.forEach((el,i)=>{
 const tw=el.offsetWidth,th=el.offsetHeight,raw=v[4]+((i?WX:GX)-39)*v[6],x0=phone?12:Math.max(16,raw),y0=phone?i*h/2+10:v[5]-(raw<-4*v[6]?31:19.5)*v[6],m=spot(i,dx,dy),x1=w/2+(LEN[kind]-BOW[kind])/2*match.k-tw,y1=m.y-(HALF[kind]+1.2)*COS*match.k-th-(phone?3:8);
 el.style.transform=`translate(${x0+(x1-x0)*e}px,${y0+(y1-y0)*e}px)`})}
function spray(n,d){for(let i=0;i<n;i++){const a=(Math.random()-.5)*1.9,s=45+Math.random()*120,on=Math.random()<.55;chips.push({x:WX+(Math.random()-.5)*1.4,y:CY-.3,vx:Math.sin(a)*s,vy:-Math.cos(a)*s*.55+Math.random()*50,r:Math.random()*6,vr:(Math.random()-.5)*26,q:Math.random()*6,vq:14*Math.random(),l:.5+Math.random()*(.5+d*.35),w:.16+Math.random()*.22,on,g:on?-15-Math.random()*17:-12-Math.random()*32})}}
function tick(now){
 const dt=Math.min(.04,(now-last)/1000||.016);last=now;const was=u,end=finished(),gap=goal-u,v=Math.min(Math.abs(gap)*9,u>LEN[kind]?70:34)*dt;
 back+=((end?1:0)-back)*Math.min(1,dt*7);if(Math.abs((end?1:0)-back)<.004)back=end?1:0;
 lift=end&&S.old?(back>.6?Math.min(1,lift+dt/.95):lift):Math.max(0,lift-dt/.4);shine=end&&lift===1?Math.min(1,shine+dt/1.25):lift<1?0:shine;
 if(lift===0&&(back<.12||end))u+=Math.abs(gap)<=v?gap:Math.sign(gap)*v;
 const work=Math.max(0,low-u);if(u<low){const d=depth(u,kind);spray(Math.min(9,Math.floor(work*d*5+Math.random())),d);low=u;if(cut())say.textContent=DONE}
 const busy=Math.abs(goal-u)>.02||was!==u;idle=busy?0:idle+dt;spin+=((idle<.5?1:0)-spin)*Math.min(1,dt*(idle<.5?9:2.6));ph+=spin*dt*47;
 for(const p of chips){p.vy-=430*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;p.q+=p.vq*dt;if(p.y<p.g){p.dead=1;p.y=p.g;p.on?stuck.push({...p,x:p.x+u,y:p.y-shift()*COS}):laid.push(p)}}
 chips=chips.filter(p=>!p.dead);if(laid.length>170)laid.splice(0,laid.length-170);if(stuck.length>150)stuck.splice(0,stuck.length-150);
 draw();
 if(busy||spin>.02||chips.length||back>0&&back<1||lift>0&&lift<1||(end&&S.old&&shine<1)||(!end&&lift>0))requestAnimationFrame(tick);else run=false}
const go=()=>{if(!run&&ready){run=true;last=performance.now();requestAnimationFrame(tick)}};
function set(v,mine){
 t.value=v;goal=top()*(1-t.value/1000);if(mine)touched=true;
 if(cut()&&t.value<40){low=top();u=Math.max(u,goal);laid=[];stuck=[];lift=back=0}                       // all the way back: a fresh blank
 if(mine&&!cut())say.textContent=t.value>39?GO:ASK;else if(mine&&t.value<1000)say.textContent='Slide back to the start for a new blank.';else if(mine&&cut())say.textContent=DONE;
 if(!calm)return go();
 u=goal;low=Math.min(low,u);const f=finished();back=lift=shine=f?1:0;if(f)say.textContent=DONE;if(ready)draw()}
function extra(k){Promise.all(['empty-','old-','new-'].map(n=>load(n+k))).then(([a,b,d])=>{if(k===kind){Object.assign(S,{empty:a,old:b,fresh:d});ready&&(calm?draw():go())}}).catch(()=>{})}
async function pick(k,start=430){const[a,b]=await Promise.all([load('carriage-'+k),load('blank-'+k)]);if(!$(`[name=k][value=${k}]`).checked)return;
 kind=k;S.car=a;S.blank=b;S.old=S.empty=null;u=low=goal=top();back=lift=shine=0;chips=[];laid=[];stuck=[];t.value=0;say.textContent=ASK;if(ready){draw();set(start)}extra(k)}
t.addEventListener('input',()=>set(t.value,true));
document.querySelectorAll('[name=k]').forEach(r=>r.addEventListener('change',()=>{touched=true;pick(r.value)}));
let held=null;cv.addEventListener('pointerdown',e=>{if(e.button)return;held={x:e.clientX,v:+t.value};cv.setPointerCapture(e.pointerId);cv.classList.add('held')});
cv.addEventListener('pointermove',e=>{if(held&&Math.abs(e.clientX-held.x)>2)set(held.v+(e.clientX-held.x)/views[0][6]/top()*1000,true)});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{held=null;cv.classList.remove('held')});
let rw=0;const fit=()=>{cancelAnimationFrame(rw);rw=requestAnimationFrame(()=>{if(ready&&(stage.clientWidth!==w||stage.clientHeight!==h)){size();draw()}})};addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(()=>{if(ready){size();draw()}});
(async()=>{const[bench,guide,wheel]=await Promise.all(['bench','guide','wheel'].map(load));Object.assign(S,{bench,guide,wheel});await pick('home');ready=true;stage.classList.add('live');size();draw();if(calm)set(430);else setTimeout(()=>{if(!touched)set(430)},600)})().catch(()=>{cv.style.display='none'});
window.__key=()=>({u,low,goal,back,lift,shine,kind,run,k:views[0]&&views[0][6]});
})();
