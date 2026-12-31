(()=>{
const T=window.LAND,cv=document.getElementById('land'),x=cv.getContext('2d'),pick=document.getElementById('pick'),what=document.getElementById('what'),flat=document.getElementById('flat'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FT=900,EX=.0024,Z0=272,R='#d0252b';let W,H,D,S,S0,cx,cy,ph,C,SN,CT,ST,raf=0,last=0,drag=null,isFlat=false,pw=0;
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),rgb=(c,k=1)=>`rgb(${c.map(v=>Math.round(v*k)).join()})`;
const ramp=t=>{const s=[[22,92,102],[74,146,140],[150,196,166],[243,240,216]],q=Math.min(2.999,t*3),i=q|0;return mix(s[i],s[i+1],q-i)};
const LV=T.l.map(([z,ls,lab],i)=>{const p=new Path2D;for(const a of ls){p.moveTo(a[0],a[1]);for(let j=2;j<a.length;j+=2)p.lineTo(a[j],a[j+1]);p.closePath()}const c=ramp(i/(T.l.length-1));return{z,p,lab,top:rgb(c),wall:rgb(c,.62)}});
const h=(X,Y)=>{const n=T.n-1,a=Math.max(0,Math.min(n-.001,X*n)),b=Math.max(0,Math.min(n-.001,Y*n)),i=a|0,j=b|0,u=a-i,v=b-j,g=(p,q)=>T.h[q*T.n+p];return(g(i,j)*(1-u)+g(i+1,j)*u)*(1-v)+(g(i,j+1)*(1-u)+g(i+1,j+1)*u)*v};
const cam={yaw:0,tilt:90,water:225,zoom:1,fx:.5,fy:.5},goal={yaw:-28,tilt:52,water:225,zoom:1,fx:.5,fy:.5};
const pr=(X,Y,z)=>{X-=cam.fx;Y-=cam.fy;return[cx+S*(X*C-Y*SN),cy+S*((X*SN+Y*C)*ST-(z-Z0)*EX*CT)]};
const g=(X,Y,up=0)=>pr(X,Y,h(X,Y)+up);
const lay=z=>x.setTransform(D*S*C/1000,D*S*SN*ST/1000,-D*S*SN/1000,D*S*C*ST/1000,D*(cx+S*(-cam.fx*C+cam.fy*SN)),D*(cy+S*(ST*(-cam.fx*SN-cam.fy*C)-(z-Z0)*EX*CT)));
// one parcel, cut into eight lots by a road; u runs east, v runs south
const Q=[[.17,.19],[.79,.13],[.87,.72],[.28,.85]],bi=(u,v)=>[0,1].map(k=>(Q[0][k]*(1-u)+Q[1][k]*u)*(1-v)+(Q[3][k]*(1-u)+Q[2][k]*u)*v);
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*FT;
const bear=(a,b)=>{let dx=b[0]-a[0],dy=a[1]-b[1],q=Math.atan2(Math.abs(dx),Math.abs(dy))*180/Math.PI,d=q|0,m=Math.round((q-d)*60);if(m===60){d++;m=0}return`${dy>=0?'N':'S'} ${d}°${String(m).padStart(2,'0')}' ${dx>=0?'E':'W'}`};
const acres=(Math.abs(Q.reduce((s,p,i)=>{const n=Q[(i+1)%4];return s+p[0]*n[1]-n[0]*p[1]},0)/2)*FT*FT/43560).toFixed(2);
const HU=[.3,.45],HV=[.69,.79],foot=[bi(HU[0],HV[0]),bi(HU[1],HV[0]),bi(HU[1],HV[1]),bi(HU[0],HV[1])],hz=Math.max(...foot.map(p=>h(...p)));
const NAMES=['bound','lots','lot','stake','plan','house','ease','topo','elev'],f=Object.fromEntries(NAMES.map(n=>[n,0])),want={...f};
const SV=[
['Boundary Surveys','Finds the corners of your property and the lines between them.',['bound'],-28,52],
['Topographic Surveys','Measures how the ground rises and falls, and draws it as contour lines.',['topo'],24,58],
['Subdivision Design','Lays out one tract as separate lots, with the road that reaches them.',['bound','lots'],-14,62],
['Lot Surveys','The same work as a boundary survey, for a single lot.',['lots','lot'],-20,58,1.75],
['Construction Staking','Puts stakes in the ground so the builder knows where the corners go.',['lot','stake'],-38,46,2.5],
['Plot Plan & Final House Location','Shows where the house sits on the lot, and how far it is from each line.',['lot','plan'],-8,74,2.3],
['As-Built Surveys','Records what was really built, and where.',['lot','house'],-36,44,2.3],
['Elevation Certificates','Records how high a building stands compared with the flood level.',['house','elev'],-46,33,1.35],
['ALTA Land Title Surveys','A detailed survey to a national standard: lines, buildings and easements together.',['bound','house','ease'],-24,56]];
let cur=0;
function line(pts,t=1,up=0){const n=pts.length-1,o=[];for(let i=0;i<n;i++)for(let k=0;k<12;k++)o.push([pts[i][0]+(pts[i+1][0]-pts[i][0])*k/12,pts[i][1]+(pts[i+1][1]-pts[i][1])*k/12]);o.push(pts[n]);const m=Math.max(1,Math.round((o.length-1)*Math.max(0,Math.min(1,t))));x.beginPath();for(let i=0;i<=m;i++){const p=g(o[i][0],o[i][1],up);i?x.lineTo(...p):x.moveTo(...p)}}
const ink=(c,w,case_=0)=>{x.lineJoin=x.lineCap='round';if(case_){x.strokeStyle='#fff';x.lineWidth=w+case_;x.stroke()}x.strokeStyle=c;x.lineWidth=w;x.stroke()};
function tag(t,p,bg='#fff',c='#0a3742',dy=0){const z=ph?12:15;x.font=`700 ${z}px Overpass,Arial`;const w=x.measureText(t).width+(ph?10:14),b=z+(ph?6:9);const X=Math.max(w/2+4,Math.min(W-w/2-4,p[0])),Y=p[1]+dy;x.fillStyle=bg;x.beginPath();x.roundRect(X-w/2,Y-b/2,w,b,3);x.fill();x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.fillText(t,X,Y+1)}
const mid=(a,b,t=.5)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const poly=(ps,c)=>{x.beginPath();ps.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fillStyle=c;x.fill()};
function pin(p,t){const a=g(...p),b=g(p[0],p[1],15*t+.1);x.beginPath();x.moveTo(...a);x.lineTo(...b);ink('#fff',3);x.beginPath();x.arc(a[0],a[1],ph?5:7,0,7);x.fillStyle='#fff';x.fill();x.beginPath();x.arc(a[0],a[1],ph?3:4.5,0,7);x.fillStyle=R;x.fill()}
function stake(p,t){const a=g(...p),b=g(p[0],p[1],17*t+.1),s=(ph?9:15)*Math.min(1.5,cam.zoom);x.beginPath();x.moveTo(...a);x.lineTo(...b);ink('#ffe9b0',ph?3:5);poly([b,[b[0]+s,b[1]+s*.3],[b[0],b[1]+s*.7]],'#ff5a1f')}
function house(t){const wz=hz+9*t,rz=hz+17*t,c=foot,lo=c.map(p=>pr(...p,hz-7)),up=c.map(p=>pr(...p,wz)),r1=mid(c[0],c[3]),r2=mid(c[1],c[2]),a=pr(...r1,rz),b=pr(...r2,rz);
  const F=[0,1,2,3].map(i=>{const j=(i+1)%4;return{y:(lo[i][1]+lo[j][1])/2,d:()=>poly([lo[i],lo[j],up[j],...(i===1?[b]:i===3?[a]:[]),up[i]],['#d9d2bd','#fffaf0','#efe7d3','#cfc7b0'][i])}}).sort((p,q)=>p.y-q.y);
  F.forEach(q=>q.d());const sl=[[up[0],up[1],b,a,'#8f1a1f'],[up[3],up[2],b,a,'#b5262b']];(C>0?sl:sl.reverse()).forEach(q=>poly(q.slice(0,4),q[4]))}
function draw(){
  S=S0*cam.zoom;
  C=Math.cos(cam.yaw*Math.PI/180);SN=Math.sin(cam.yaw*Math.PI/180);ST=Math.sin(cam.tilt*Math.PI/180);CT=Math.cos(cam.tilt*Math.PI/180);
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);
  const zb=LV[0].z-4,zf=zb-22;lay(zf-10);x.fillStyle='rgba(3,20,26,.45)';x.fillRect(14,14,1000,1000);
  x.setTransform(D,0,0,D,0,0);const K=[[0,0],[1,0],[1,1],[0,1]];K.map((p,i)=>[p,K[(i+1)%4]]).forEach(([a,b],i)=>poly([pr(...a,zf),pr(...b,zf),pr(...b,zb),pr(...a,zb)],i%2?'#0f4650':'#134f59'));
  lay(zb);x.fillStyle='#17606a';x.fillRect(0,0,1000,1000);
  let wet=cam.water<zb;const step=4,sea=()=>{wet=true;lay(cam.water);x.fillStyle='rgba(64,150,214,.86)';x.fillRect(0,0,1000,1000)};
  for(const l of LV){if(!wet&&l.z>cam.water)sea();
    if(CT>.03){lay(l.z-step);x.fillStyle=l.wall;x.fill(l.p)}lay(l.z);x.fillStyle=l.top;x.fill(l.p);
    const big=l.z%20===0,a=.16+.7*f.topo;x.strokeStyle=`rgba(8,46,56,${big?Math.min(1,a+.16):a})`;x.lineWidth=(big?1.4+1.3*f.topo:1)*1000/S;x.stroke(l.p)}
  x.setTransform(D,0,0,D,0,0);
  if(f.ease>.01){x.globalAlpha=f.ease;const a=[];for(let i=0;i<=14;i++)a.push(g(...bi(.55,i/14)));for(let i=14;i>=0;i--)a.push(g(...bi(.61,i/14)));poly(a,'rgba(255,196,60,.62)');x.globalAlpha=1}
  if(f.lots>.01){x.globalAlpha=f.lots;const a=[];for(let i=0;i<=16;i++)a.push(g(...bi(i/16,.46)));for(let i=16;i>=0;i--)a.push(g(...bi(i/16,.54)));poly(a,'#5a6468');x.globalAlpha=1;
    for(let i=1;i<4;i++){line([bi(i/4,.46),bi(i/4,0)],f.lots);ink(R,ph?1.6:2.4,2);line([bi(i/4,.54),bi(i/4,1)],f.lots);ink(R,ph?1.6:2.4,2)}line([bi(0,0),bi(1,0),bi(1,1),bi(0,1),bi(0,0)],f.lots);ink(R,ph?1.6:2.4,2)}
  const L=[bi(.25,.54),bi(.5,.54),bi(.5,1),bi(.25,1)];
  if(f.lot>.01){const a=[];for(let i=0;i<4;i++)for(let k=0;k<8;k++)a.push(g(...mid(L[i],L[(i+1)%4],k/8)));x.globalAlpha=f.lot*.5;poly(a,'#fff');x.globalAlpha=1;line([...L,L[0]],f.lot);ink(R,ph?2.5:4,3);L.forEach(p=>pin(p,f.lot))}
  if(f.bound>.01){line([...Q,Q[0]],f.bound);ink(R,ph?3:5,4);Q.forEach((p,i)=>{if(f.bound>i*.25)pin(p,Math.min(1,(f.bound-i*.25)*4))})}
  if(f.plan>.01){x.globalAlpha=f.plan;poly(foot.map(p=>g(...p)),'#fff');line([...foot,foot[0]]);ink('#0a3742',ph?2:3);x.globalAlpha=1;
    const m=.375,e=[[bi(m,HV[0]),bi(m,.54)],[bi(m,HV[1]),bi(m,1)],[bi(HU[0],.74),bi(.25,.74)],[bi(HU[1],.74),bi(.5,.74)]];e.forEach(q=>{line(q,f.plan);ink('#0a3742',ph?1.6:2.4)});if(f.plan>.8)e.forEach(q=>tag(Math.round(dist(...q))+' ft',g(...mid(...q)),'#0a3742','#fff'))}
  if(f.house>.01){x.globalAlpha=f.house;poly([[.355,.54],[.395,.54],[.395,.7],[.355,.7]].map(p=>g(...bi(...p))),'#cfd3cf');x.globalAlpha=1;house(f.house)}
  if(f.stake>.01){line([...foot,foot[0]],f.stake,9);ink('#ff5a1f',ph?1.5:2);foot.slice().sort((a,b)=>g(...a)[1]-g(...b)[1]).forEach(p=>stake(p,f.stake))}
  if(f.topo>.7)LV.forEach(l=>l.lab&&tag(l.z+'',pr(...l.lab,l.z),'#0a3742','#fff'));
  if(f.lots>.8&&f.lot<.5)for(let i=0;i<8;i++)tag('Lot '+(i+1),g(...bi((i%4+.5)/4,i<4?.23:.77)));
  if(f.lot>.8&&f.lots>.5)L.forEach((p,i)=>tag(Math.round(dist(p,L[(i+1)%4]))+' ft',g(...mid(p,L[(i+1)%4]))));
  if(f.bound>.95&&f.lots<.5){Q.forEach((p,i)=>{const q=Q[(i+1)%4];tag(ph?Math.round(dist(p,q))+' ft':bear(p,q)+'  '+dist(p,q).toFixed(1)+' ft',g(...mid(p,q)))});if(f.house<.5)tag(acres+' acres',g(...bi(.5,.5)),R,'#fff')}
  if(f.ease>.9)tag('Utility easement',g(...bi(.58,.2)),'#ffc43c');
  if(f.elev>.9){const p=pr(...foot[1],hz);tag('Floor '+(hz+2).toFixed(1)+' ft',p,'#fff','#0a3742',-S*.11);tag('Flood level '+cam.water.toFixed(1)+' ft',pr(.66,.86,cam.water),'#0a3742','#fff')}
  if(!ph&&cam.zoom>1.001){const a=Math.min(W*.31,500)+90,q=x.createLinearGradient(a-56,0,a+70,0);x.globalAlpha=Math.min(1,(cam.zoom-1)*4);q.addColorStop(0,'#0a3742');q.addColorStop(1,'rgba(10,55,66,0)');x.fillStyle=q;x.fillRect(0,0,a+70,H);x.globalAlpha=1}
}
function tick(n){const dt=Math.max(0,Math.min(50,n-last));last=n;let go=false;const k=1-Math.exp(-dt/230);
  for(const a in cam){const d=goal[a]-cam[a];if(Math.abs(d)>(a in {zoom:1,fx:1,fy:1}?.0008:.05)){cam[a]+=d*k;go=true}else cam[a]=goal[a]}
  for(const a in f){const d=want[a]-f[a];if(d){const s=dt/(d>0?1100:320);f[a]=Math.abs(d)<=s?want[a]:f[a]+Math.sign(d)*s;go=true}}
  draw();raf=go?requestAnimationFrame(tick):0}
const wake=()=>{if(calm){Object.assign(cam,goal);Object.assign(f,want);draw()}else if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const btns=SV.map((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s[0];b.addEventListener('click',()=>{choose(i);if(ph)b.scrollIntoView({block:'nearest',inline:'center',behavior:calm?'auto':'smooth'})});pick.append(b);return b});
function choose(i){cur=i;const s=SV[i];btns.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));what.textContent=s[1];for(const n in want)want[n]=s[2].includes(n)?1:0;goal.yaw=isFlat?0:s[3];goal.tilt=isFlat?90:s[4];goal.water=want.elev?hz-9:225;goal.zoom=isFlat&&i<3?1:s[5]||1;[goal.fx,goal.fy]=goal.zoom>1?(want.elev?[.6,.66]:bi(.375,.77)):[.5,.5];wake()}
flat.addEventListener('click',()=>{isFlat=!isFlat;flat.textContent=isFlat?'Tilt the land':'Look straight down';choose(cur)});
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,goal.yaw,goal.tilt]});
cv.addEventListener('pointermove',e=>{if(!drag)return;goal.yaw=Math.max(-75,Math.min(75,drag[2]-(e.clientX-drag[0])*.25));if(e.pointerType==='mouse')goal.tilt=Math.max(26,Math.min(90,drag[3]+(e.clientY-drag[1])*.2));if(isFlat&&goal.tilt<88){isFlat=false;flat.textContent='Look straight down'}wake()});
for(const t of['pointerup','pointercancel'])cv.addEventListener(t,()=>drag=null);
function size(){W=cv.clientWidth;H=cv.clientHeight;ph=innerWidth<=900;D=Math.min(devicePixelRatio||1,ph?2:1.25);cv.width=W*D;cv.height=H*D;if(ph){S0=Math.min(W*.7,H*.86);cx=W/2;cy=H*.52}else{const l=Math.min(W*.31,500);S0=Math.min((W-l)*.72,H*.86);cx=l+(W-l)*.5;cy=H*.5}pw=innerWidth}
size();choose(0);draw();if(document.fonts)document.fonts.load('700 15px Overpass').then(()=>{if(!raf)draw()}).catch(()=>{});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth!==pw||Math.abs(cv.clientHeight-H)>90){size();draw()}},150)});
})();
