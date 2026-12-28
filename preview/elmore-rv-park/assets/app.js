(()=>{const $=s=>document.querySelector(s),B=window.LOT,mq=matchMedia('(max-width:700px)'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const scene=$('.scene'),cv=$('.lines'),fx=$('.fx'),c=cv.getContext('2d'),f=fx.getContext('2d'),sd=$('.shade'),h=sd.getContext('2d'),h0=c,read=$('#read');let D,cam,W,H,k,ropes,raf=0,last=0,drag=null,idle=0,seen=true,visible=true;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(...a),mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],nrm=a=>mul(a,1/(len(a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
// the same camera the picture was made with
function setCam(o){const fw=nrm(sub(o.t,o.p)),r=nrm(cross(fw,[0,1,0])),u=cross(r,fw);cam={p:o.p,fw,r,u,s:o.h/2/Math.tan(o.fov*Math.PI/360),w:o.w,h:o.h}}
const proj=v=>{const d=sub(v,cam.p),z=dot(d,cam.fw),q=cam.s/z;return[cam.w/2+dot(d,cam.r)*q,cam.h/2-dot(d,cam.u)*q,q]};
const unproj=(x,y,z0)=>{const d=add(add(mul(cam.fw,cam.s),cam.r,x-cam.w/2),cam.u,cam.h/2-y),t=(z0-cam.p[2])/d[2];return add(cam.p,d,t)};
// ---- lines
const KD=nrm([-.42,.80,.62]);
const SPEC={
 water:{n:46,r:1.05,slack:48,from:'waterFrom',dir:[0,-1,0],to:'waterTo',tail:[0,-3,0],spr:'hose',nat:Math.PI/2,lie:.95,z:74,col:['#0f2f66','#1f5fc4','#5b95ea','rgba(225,238,255,.75)'],lay:88,rest:d=>d?[-62,0,108]:[-62,0,104],stiff:.10},
 power:{n:36,r:1.15,slack:46,from:'powerFrom',dir:[0,-1,0],to:'powerTo',tail:[0,-5.6,2.6],spr:'plugback',nat:Math.PI/2,lie:3,z:62,col:['#050506','#202225','#4a4e53','rgba(230,236,240,.42)'],lay:70,rest:d=>d?[52,0,98]:[34,0,98],stiff:.16},
 sewage:{n:26,r:3.7,slack:16,from:'sewerFrom',dir:[.9,-.4,.12],to:'sewerTo',tail:[-14.4,12.3,0],spr:'elbow',nat:0,lie:3.4,z:48,col:['#2b2620','#6b6156','#988d7f','rgba(255,250,240,.35)'],lay:46,rest:d=>d?[8,0,56]:[2,0,58],stiff:.42}};
class Rope{constructor(id,s,pts){this.id=id;Object.assign(this,s);this.a=pts[s.from];this.b=pts[s.to];this.on=false;this.w=1;this.flow=-1;
  const R=this.R=this.rest(!mq.matches),gy=Math.abs(this.a[1])+Math.abs(this.b[1]+this.tail[1]),dx=Math.hypot(this.a[0]-this.b[0],this.a[2]-this.b[2]);this.L=(id=='sewage'?Math.hypot(dx,20)+s.slack-14:dx+gy*.93+s.slack-20);this.sg=this.L/(s.n-1);
  this.end=[R[0],this.lie,R[2]];this.rot=0;this.p=[];const t=add(this.end,this.tail),n=s.n;for(let i=0;i<n;i++){const q=i/(n-1);const x=mix(this.a[0],t[0],q)+Math.sin(q*9)*9,z=mix(this.a[2],R[2],Math.min(1,q*3))+Math.sin(q*14)*12*(q*(1-q)*4),y=Math.max(this.r,this.a[1]*(1-q*4));this.p.push([x,y,z])}this.o=this.p.map(a=>[...a]);this.free=true;this.vy=0}
 tailAt(){const s=Math.sin(this.rot),q=Math.cos(this.rot),t=this.tail;return[this.end[0]+t[0]*q-t[1]*s,Math.max(this.r*.9,this.end[1]+t[0]*s+t[1]*q),this.end[2]+t[2]]}
 step(dt){const p=this.p,o=this.o,n=p.length,g=-980*dt*dt,r=this.r;
  for(let i=0;i<n;i++){const a=p[i],b=o[i],fr=a[1]<=r+.15?.62:.965;const vx=(a[0]-b[0])*fr,vy=(a[1]-b[1])*.97,vz=(a[2]-b[2])*fr;o[i]=[...a];a[0]+=vx;a[1]+=vy+g;a[2]+=vz;if(this.on&&a[1]<=r+.2&&i>3&&i<n-4)a[2]+=(this.lay-a[2])*.012}
  if(this.free&&!this.on){// the connector itself falls and is dragged back by its line
   this.vy+=-980*dt;this.end[1]+=this.vy*dt;if(this.end[1]<this.lie){this.end[1]=this.lie;this.vy=Math.abs(this.vy)>60?-this.vy*.22:0}
   const d=sub(p[n-2],this.tailAt()),l=len(d);if(l>this.sg*1.02)this.end=add(this.end,d,(l-this.sg)/l*(this.end[1]>this.lie+.5?.5:.12));this.end[1]=Math.max(this.lie,this.end[1])}
  const dir=nrm(this.dir),lead=this.id=='sewage'?1:2;
  for(let it=0;it<22;it++){for(let i=0;i<=lead;i++)p[i]=add(this.a,dir,this.sg*i);const e=this.tailAt();p[n-1]=[...e];if(this.on){const q=this.id=='sewage'?[-1,0,0]:[0,-1,0];p[n-2]=add(e,q,this.sg)}else if(this.id=='sewage')p[n-2]=add(e,[-Math.cos(this.rot),-Math.sin(this.rot),0],this.sg)
   for(let i=0;i<n-1;i++){const a=p[i],b=p[i+1],d=sub(b,a),l=len(d)||1,m=(l-this.sg)/l*.5;for(let j=0;j<3;j++){a[j]+=d[j]*m;b[j]-=d[j]*m}}
   for(let i=0;i<n-2;i++){const a=p[i],b=p[i+2],d=sub(b,a),l=len(d)||1,w=this.sg*1.94;if(l<w){const m=(l-w)/l*.5*this.stiff;for(let j=0;j<3;j++){a[j]+=d[j]*m;b[j]-=d[j]*m}}}
   for(const a of p){if(a[1]<r)a[1]=r;if(a[2]<r+1&&a[1]>62)a[2]=r+1;if(a[2]>124)a[2]=124}}
  // how the connector turns: with its line when loose, square when it is near home
  const e=p[n-1],q=p[n-4],A=proj(e),Q=proj(q),ang=Math.atan2(-(A[1]-Q[1]),A[0]-Q[0]);let want=ang-this.nat;while(want>Math.PI)want-=6.283;while(want<-Math.PI)want+=6.283;const near=cl(1-(Math.hypot(this.end[0]-this.b[0],this.end[1]-this.b[1])-6)/34,0,1);
  if(this.id=='sewage')want=this.end[1]<=this.lie+.2?.62:cl(want,-.5,.6);else if(this.free&&this.end[1]<=this.lie+.2)want=this.id=='power'?cl(want,-1.75,1.75):cl(want,-1.62,1.62);else want=cl(want,-1.2,1.2)*.7;want*=1-near;if(this.on)want=0;this.rot+=(want-this.rot)*Math.min(1,dt*11)}
 // pull the held end toward a point, never past the length of the line
 hold(t){const d=sub(t,this.a),l=len(d),m=this.L*.985-len(this.tail)*.3;this.end=l>m?add(this.a,d,m/l):t;this.end[1]=Math.max(this.lie,this.end[1]);this.free=false;this.vy=0}
}
// ---- drawing
const IMG={};const img=(n,cb)=>{if(IMG[n])return IMG[n];const i=new Image;i.onload=()=>{i.ok=1;wake()};i.src='assets/'+n;return IMG[n]=i};
const smooth=(P,c=h0)=>{c.beginPath();c.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length-1;i++){const a=P[i],b=P[i+1];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}const e=P[P.length-1];c.lineTo(e[0],e[1])};
function shadow(R){let run=[];{const c=h;const t=[...R.p];if(R.id!='sewage')t.push(R.end);const G=[],Wl=[];for(const a of t){const tw=(a[2]-0)/KD[2],w=add(a,KD,-tw);if(w[1]>66&&w[0]<D.corner){Wl.push(proj(w));if(G.length)G.push(null)}else{const g=add(a,KD,-a[1]/KD[1]);g[1]=0;const v=proj(g);if(Wl.length&&Wl[Wl.length-1])Wl.push(null);G.push([v[0],v[1],v[2],a[1]])}}
 c.lineCap='round';c.lineJoin='round';for(const[S,al]of[[G,.30],[Wl,.26]]){let run=[];const go=()=>{if(run.length>1){const h=run.reduce((s,a)=>s+(a[3]||20),0)/run.length;c.strokeStyle=`rgba(26,30,38,${al})`;c.lineWidth=R.r*2*D.u*1.25;smooth(run,c);c.stroke()}run=[]};for(const a of S)a?run.push(a):go();go()}}
 // contact
 h.lineCap='butt';const q=R.p.map(a=>{const v=proj([a[0],0,a[2]]);return[v[0]+1,v[1]+R.r*.5*D.u,cl(1-(a[1]-R.r)/(R.r*1.6),0,1)]});for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],t=(a[2]+b[2])/2;if(t>.02){h.strokeStyle=`rgba(15,16,20,${.55*t*t})`;h.lineWidth=R.r*1.7*D.u;h.beginPath();h.moveTo(a[0],a[1]);h.lineTo(b[0],b[1]);h.stroke()}}}
function line(R){const P=R.p.map(proj),n=P.length,w=R.r*2*D.u*R.w,[dk,md,lt,sp]=R.col;c.lineCap='butt';c.lineJoin='round';
 if(R.flow>=0&&R.flow<=1.15){for(let i=0;i<n;i++){const q=Math.exp(-(((i/(n-1))-R.flow)**2)*260);if(q>.03){c.fillStyle=dk;c.beginPath();c.arc(P[i][0],P[i][1],w*(.5+q*.30),0,7);c.fill();c.fillStyle=md;c.beginPath();c.arc(P[i][0],P[i][1]-w*.04,w*(.42+q*.29),0,7);c.fill()}}}
 smooth(P);c.strokeStyle=dk;c.lineWidth=w;c.stroke();c.strokeStyle=md;c.lineWidth=w*.80;c.save();c.translate(-w*.03,-w*.05);c.stroke();c.restore();
 c.save();c.translate(-w*.08,-w*.17);c.strokeStyle=lt;c.globalAlpha=.75;c.lineWidth=w*.34;c.stroke();c.globalAlpha=1;c.translate(-w*.03,-w*.07);c.strokeStyle=sp;c.lineWidth=w*.11;c.stroke();c.restore();
 if(R.id=='sewage'){// wire ribs
  const Q=[];for(let i=0;i<n-1;i++)for(let j=0;j<8;j++){const t=j/8,a=P[Math.max(0,i-1)],b=P[i],d=P[i+1],e=P[Math.min(n-1,i+2)],h=m=>.5*(2*b[m]+(d[m]-a[m])*t+(2*a[m]-5*b[m]+4*d[m]-e[m])*t*t+(3*b[m]-a[m]-3*d[m]+e[m])*t*t*t);Q.push([h(0),h(1)])}
  let acc=0;const gap=D.u*1.25;for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);acc+=l;if(acc>=gap){acc%=gap;const x=(b[0]-a[0])/l,y=(b[1]-a[1])/l,nx=-y,ny=x,h=w*.47;c.beginPath();c.moveTo(b[0]+nx*h,b[1]+ny*h);c.quadraticCurveTo(b[0]+x*h*.55,b[1]+y*h*.55,b[0]-nx*h,b[1]-ny*h);c.strokeStyle='rgba(24,20,15,.62)';c.lineWidth=D.u*.42;c.stroke();c.save();c.translate(x*D.u*.4,y*D.u*.4);c.strokeStyle='rgba(222,212,196,.30)';c.lineWidth=D.u*.26;c.stroke();c.restore()}}}}
const S=1.5*12;// sprite pixels per cm
function connector(R){const q=B.spr[R.spr],i=IMG[R.spr+'.webp'];if(!i||!i.ok)return;const v=proj(R.end),s=v[2]/S*(D.m?1.22:1)*(R.pop||1);c.save();c.translate(v[0],v[1]);c.rotate(-R.rot);c.scale(s,s);if(R.free&&!R.on&&R.end[1]<R.lie+1){}c.drawImage(i,-q[2]*1.5,-q[3]*1.5);if(R.id=='sewage'&&R.run>0){c.globalCompositeOperation='source-atop';c.restore();return elbowRun(R,v,s)}c.restore()}
function elbowRun(R,v,s){const t=performance.now()/90;c.save();c.translate(v[0],v[1]);c.scale(s,s);c.globalAlpha=.5*R.run;c.lineCap='round';for(let j=0;j<4;j++){c.strokeStyle=j%2?'rgba(120,160,175,.55)':'rgba(255,255,255,.7)';c.lineWidth=5+j*3;c.setLineDash([26+j*9,34]);c.lineDashOffset=-t*(9+j*2);c.beginPath();const y=-12.2*S+j*9,x=-10*S;c.moveTo(x,y);c.quadraticCurveTo(-1.2*S-j*8,y+4,-j*7+6,-3.4*S);c.stroke()}c.restore()}
function gauge(){const g=proj(D.pts.gauge),e=proj(D.pts.gaugeR),r=Math.hypot(e[0]-g[0],e[1]-g[1]);const a=2.36+(.02+D.psi*.51)*4.71;c.save();c.translate(g[0],g[1]);c.strokeStyle='#b3202a';c.lineWidth=Math.max(1.6,r*.14);c.lineCap='round';c.beginPath();c.moveTo(-Math.cos(a)*r*.2,-Math.sin(a)*r*.2);c.lineTo(Math.cos(a)*r*.78,Math.sin(a)*r*.78);c.stroke();c.fillStyle='#222';c.beginPath();c.arc(0,0,r*.14,0,7);c.fill();c.restore()}
function target(){if(!drag)return;const R=drag.R,v=proj(R.b),t=performance.now()/600,r=D.u*(R.id=='sewage'?9:7)*(1+.10*Math.sin(t*6.28));c.strokeStyle='#fff';c.lineWidth=D.u*1.1;c.beginPath();c.ellipse(v[0],v[1],r,r*(R.id=='sewage'?.42:1),0,0,7);c.stroke();c.strokeStyle={water:'#1f5fc4',power:'#c79200',sewage:'#d9541e'}[R.id];c.lineWidth=D.u*.6;c.stroke()}
// the picture's own changes: lights, breaker, valve, the room rolling out
const st={lit:0,valve:0,open:0,litT:0,valveT:0,openT:0};let fxKey='';
function patch(n,a){const b=B[D.id].patch[n],i=IMG[b&&b[0]];if(!b||!i||!i.ok||a<=0)return;f.globalAlpha=a;f.drawImage(i,b[1],b[2]);f.globalAlpha=1}
function drawFx(){const o=st.open*12,key=[st.lit,st.valve,st.open].map(v=>v.toFixed(3)).join()+D.id+Object.values(IMG).filter(i=>i.ok).length;if(key==fxKey)return;fxKey=key;f.setTransform(1,0,0,1,0,0);f.clearRect(0,0,fx.width,fx.height);f.setTransform(fx.width/D.w,0,0,fx.width/D.w,0,0);patch('valve',st.valve);if(o<=0)for(const q of['lit','lit2'])patch(q,st.lit);else{patch('lit2',1);if(o<1)patch('lit',1);const i=Math.floor(o),t=o-i;if(i>0)patch('o'+i,1);if(t>0)patch('o'+(i+1),t)}}
function draw(){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(cv.width/D.w,0,0,cv.width/D.w,0,0);h.setTransform(1,0,0,1,0,0);h.clearRect(0,0,sd.width,sd.height);h.setTransform(sd.width/D.w,0,0,sd.width/D.w,0,0);h.lineCap=h.lineJoin='round';const o=[ropes.sewage,ropes.power,ropes.water];o.forEach(shadow);gauge();for(const R of o){line(R);connector(R)}target();drawFx()}
// ---- time
function tick(now){raf=0;const dt=Math.min(.034,(now-last)/1000||.016);last=now;let busy=!!drag;
 for(const id in ropes){const R=ropes[id];if(R.fly){R.fly.t+=dt/R.fly.d;const t=ease(cl(R.fly.t,0,1)),a=R.fly.a,b=R.b;R.hold([mix(a[0],b[0],t),mix(a[1],b[1],t)+Math.sin(t*3.1416)*(id=='sewage'?16:22),mix(a[2],b[2],t)+Math.sin(t*3.1416)*14]);if(R.fly.t>=1){R.fly=null;home(R)}busy=true}
  for(let i=0;i<2;i++)R.step(dt/2);if(R.pop>1)R.pop=Math.max(1,R.pop-dt*1.6);if(R.flow>=0&&R.flow<1.2){R.flow+=dt*.95;busy=true}
  if(R.run>0||R.runT){R.run=cl((R.run||0)+(R.runT>0?dt*3:-dt*1.2),0,1);if(R.runT>0)R.runT-=dt;busy=true}
  let m=0;for(let i=0;i<R.p.length;i++)m=Math.max(m,Math.abs(R.p[i][0]-R.o[i][0])+Math.abs(R.p[i][1]-R.o[i][1])+Math.abs(R.p[i][2]-R.o[i][2]));if(m>.035)busy=true}
 const go=(a,b,s)=>{if(st[a]!=st[b]){st[a]+=cl(st[b]-st[a],-dt/s,dt/s);if(Math.abs(st[a]-st[b])<.004)st[a]=st[b];busy=true}};go('lit','litT',.18);go('valve','valveT',.3);
 if(st.op!=st.openT){st.op=cl((st.op||0)+(st.openT?1:-1)*dt/(st.openT?2.6:1.1),0,1);st.open=ease(st.op);busy=true}
 const wt=ropes.water.on&&ropes.water.flow>.9?1:0,v=D.vp=(D.vp||0)*.90+(wt-D.psi)*.045;D.psi+=v;if(Math.abs(v)>.0008)busy=true;ropes.water.w+=((wt?1.10:1)-ropes.water.w)*.06;
 draw();idle=busy?0:idle+1;if(idle<40&&visible)raf=requestAnimationFrame(tick)}
function wake(){idle=0;if(!raf&&ropes&&visible){last=performance.now();raf=requestAnimationFrame(tick)}}
// ---- hooking up
const SAY={water:'Water is on.',power:'Power is on.',sewage:'Sewage is hooked up.'};
function tell(){const on=Object.values(ropes).filter(r=>r.on);read.textContent=on.length==3?'All hooked up.':on.length?on.map(r=>SAY[r.id]).join(' '):'All lots provide for water, power and sewage hook ups.';document.querySelectorAll('.btns button').forEach(b=>b.setAttribute('aria-pressed',ropes[b.dataset.l].on))}
function home(R,quiet){R.on=true;R.free=false;R.fly=null;R.end=[...R.b];R.rot*=.3;R.pop=quiet?1:1.10;if(!quiet)for(const a of R.o.slice(-10)){a[1]+=.5}
 if(R.id=='water')R.flow=quiet?1.2:-.05,R.flow=quiet?1.2:0;if(R.id=='power')st.litT=1;if(R.id=='sewage'){st.valveT=1;if(!quiet)R.runT=2.4}
 if(Object.values(ropes).every(r=>r.on))setTimeout(()=>{if(Object.values(ropes).every(r=>r.on)){st.openT=1;if(quiet){st.op=st.open=1}wake()}},quiet?0:750);tell();wake()}
function off(R){R.on=false;R.free=true;R.fly=null;R.vy=0;R.flow=-1;R.runT=0;if(R.id=='power')st.litT=0;if(R.id=='sewage')st.valveT=0;if(st.openT){st.openT=0;if(calm.matches)st.op=st.open=0}tell();wake()}
document.querySelectorAll('.btns button').forEach(b=>b.addEventListener('click',()=>{const R=ropes[b.dataset.l];if(R.fly)return;if(R.on){off(R);return}if(calm.matches){home(R,true);for(let i=0;i<150;i++)R.step(.016);st.lit=st.litT;st.valve=st.valveT;return}R.fly={t:0,d:R.id=='water'?1.35:1.1,a:[...R.end]};R.free=false;wake()}));
const at=e=>{const r=scene.getBoundingClientRect();return[(e.clientX-r.left)/r.width*D.w,(e.clientY-r.top)/r.width*D.w,D.w/r.width]};
const near=e=>{const[x,y,s]=at(e);let best=null,bd=(e.pointerType=='mouse'?34:44)*s;for(const id of['water','power','sewage']){const R=ropes[id],pts=[proj(R.end),proj(R.tailAt()),proj(add(R.end,mul(R.tail,.5)))];for(const v of pts){const d=Math.hypot(v[0]-x,v[1]-y);if(d<bd){bd=d;best=R}}}return best};
scene.addEventListener('touchstart',e=>{const t=e.touches[0];if(e.touches.length==1&&near({clientX:t.clientX,clientY:t.clientY,pointerType:'touch'}))e.preventDefault()},{passive:false});
scene.addEventListener('pointerdown',e=>{if(e.button||drag)return;const R=near(e);if(!R||R.fly)return;const[x,y]=at(e),v=proj(R.end);drag={R,id:e.pointerId,x,y,dx:v[0]-x,dy:v[1]-y,was:R.on,x0:e.clientX,y0:e.clientY,moved:false};scene.setPointerCapture(e.pointerId);scene.classList.add('held');wake()});
scene.addEventListener('pointermove',e=>{if(!drag){if(e.pointerType=='mouse')scene.classList.toggle('grab',!!near(e));return}if(e.pointerId!=drag.id)return;const R=drag.R;if(!drag.moved){if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<5)return;drag.moved=true;if(R.on){off(R);R.free=false}}
 const[x,y,s]=at(e);let z=R.end[2];const X=x+drag.dx,Y=y+drag.dy;for(let i=0;i<3;i++){const w=unproj(X,Y,z),d=Math.hypot(w[0]-R.b[0],(w[1]-R.b[1]));z=mix(R.b[2],R.z,cl((d-4)/40,0,1))}const w=unproj(X,Y,z);if(w[1]<R.lie){/* below the pad: slide toward the viewer */w[1]=R.lie;const g=proj([w[0],R.lie,z]);z=cl(z+(Y-g[1])/D.u*6,z,118);w[2]=z}R.hold(w);wake();
 const v=proj(R.end),b=proj(R.b);if(Math.hypot(v[0]-b[0],v[1]-b[1])<Math.max(16*s,D.u*3.2)&&!(drag.was&&!drag.left)){const q=R;let_go();home(q)}else if(Math.hypot(v[0]-b[0],v[1]-b[1])>D.u*12)drag.left=true});
function let_go(){if(!drag)return;const R=drag.R;drag=null;scene.classList.remove('held');if(!R.on){R.free=true;R.vy=0}wake()}
const up=e=>{if(!drag||e.pointerId!=drag.id)return;const{R,moved}=drag;const v=proj(R.end),b=proj(R.b),s=D.w/scene.getBoundingClientRect().width,d=Math.hypot(v[0]-b[0],v[1]-b[1]);let_go();if(!moved){if(e.type=='pointerup'&&!R.on)$(`[data-l=${R.id}]`).click()}else if(!R.on&&e.type=='pointerup'&&d<44*s)home(R)};
scene.addEventListener('pointerup',up);scene.addEventListener('pointercancel',up);
// ---- set up, and again when the layout changes
function build(){const m=mq.matches,q=B[m?'m':'d'],was=ropes&&Object.fromEntries(Object.values(ropes).map(r=>[r.id,r.on||!!r.fly]));if(!D||D.m!=m){D={m,id:m?'m':'d',w:q.cam.w,h:q.cam.h,pts:q.world,corner:q.corner,psi:D?D.psi:0,u:q.u};setCam(q.cam);drag=null;ropes={};for(const id in SPEC){const R=ropes[id]=new Rope(id,SPEC[id],D.pts);for(let i=0;i<260;i++)R.step(.016);if(was&&was[id])home(R,true)}fxKey='';if(window.LOTready)patches()}
 const r=scene.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,m?2.5:1.75);for(const x of[cv,fx]){x.width=Math.round(Math.min(r.width*dpr,D.w*1.2));x.height=Math.round(x.width*D.h/D.w)}sd.width=Math.round(cv.width*.5/(dpr>1?1.5:1));sd.height=Math.round(sd.width*D.h/D.w);fxKey='';draw();wake()}
function patches(){window.LOTready=1;for(const n in B[D.id].patch)img(B[D.id].patch[n][0])}
for(const s of['hose','plugback','elbow'])img(s+'.webp');build();new ResizeObserver(build).observe(scene);
if(document.readyState=='complete')patches();else addEventListener('load',patches);
new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)wake()}).observe(scene);
window.LOTstate=()=>({on:Object.values(ropes).filter(r=>r.on).map(r=>r.id),st,ends:Object.fromEntries(Object.values(ropes).map(r=>[r.id,proj(r.end)])),to:Object.fromEntries(Object.values(ropes).map(r=>[r.id,proj(r.b)])),w:D.w});
// ---- the rest of the page
document.querySelectorAll('.stay article button').forEach(b=>b.addEventListener('click',()=>{const a=b.closest('article');$('.stay').dataset.on=a.dataset.s;document.querySelectorAll('.stay article button').forEach(x=>x.setAttribute('aria-pressed',x==b))}));
const nav=$('.nav'),men=$('.menu'),shut=()=>{nav.classList.remove('open');men.setAttribute('aria-expanded',false);men.textContent='Menu'};men.addEventListener('click',()=>{const o=nav.classList.toggle('open');men.setAttribute('aria-expanded',o);men.textContent=o?'Close':'Menu'});nav.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))shut()});addEventListener('keydown',e=>{if(e.key=='Escape'&&nav.classList.contains('open')){shut();men.focus()}});
document.addEventListener('click',e=>{const l=e.target.closest('a[href*="elmorervpark.com/"],a[href*="facebook.com"]');if(l&&!l.closest('.concept'))e.preventDefault()});
$('form').addEventListener('submit',e=>{e.preventDefault();$('.done').textContent='This is a design preview. Please contact Elmore RV Park at 704-597-1323.'});
})();
