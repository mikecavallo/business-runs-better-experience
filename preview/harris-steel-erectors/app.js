(()=>{'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mix=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);

/* ---------- five structures, drawn from their photos. Units are feet, by eye. ---------- */
const RUST=[142,78,46],GREY=[128,140,152],SLATE=[66,80,98],DARK=[58,66,80],STEEL=[150,166,182],CONC=[196,190,176],RED=[206,28,40];
const lift=()=>({s:[],q:[]});
function globe(){
  const c=[0,37,0],R=33,L=[],rings=[-60,-32,-6,20,47,74],pt=(la,lo,r=R)=>{la*=Math.PI/180;lo*=Math.PI/180;return[c[0]+r*Math.cos(la)*Math.cos(lo),c[1]+r*Math.sin(la),c[2]+r*Math.cos(la)*Math.sin(lo)]};
  const ring=(l,la,a,b,w)=>{for(let o=a;o<b;o+=10)l.s.push([pt(la,o),pt(la,o+10),w,RUST])},rib=(l,lo,a,b)=>{const n=Math.round((b-a)/9);for(let i=0;i<n;i++){const x=mix(a,b,i/n),y=mix(a,b,(i+1)/n);l.s.push([pt(x,lo),pt(y,lo),1.7,RUST]);l.s.push([pt(x,lo,R-3),pt(y,lo,R-3),.8,RUST]);l.s.push([pt(x,lo),pt(x,lo,R-3),.6,RUST])}};
  let l=lift();for(let o=0;o<360;o+=45){const p=pt(-60,o);l.s.push([[p[0],0,p[2]],p,2,RUST])}ring(l,-60,0,360,2);L.push(l);
  for(let k=0;k<6;k++){l=lift();for(const d of[0,30])rib(l,k*60+d,-60,-6);for(const la of[-32,-6])ring(l,la,k*60,k*60+60,la==-6?2.2:1.2);L.push(l)}
  for(let k=0;k<6;k++){l=lift();for(const d of[0,30])rib(l,k*60+d,-6,74);for(const la of[20,47])ring(l,la,k*60,k*60+60,1.2);L.push(l)}
  l=lift();ring(l,74,0,360,1.8);for(let o=0;o<180;o+=45)l.s.push([pt(74,o),pt(74,o+180),1,RUST]);L.push(l);
  return{L,cr:[66,0,-44],st:[70,0,30],boom:122,cam:{d:262,w:300,yaw:.5,p:.03}}}
function arena(){
  const L=[],H=52,zs=[-48,-32,-16,0,16,32,48],top=x=>30+27*(1-(x/H)**2)+5,bot=x=>30+20*(1-(x/H)**2);
  for(const sd of[-1,1]){const l=lift();for(const z of zs)l.s.push([[sd*H,0,z],[sd*H,35,z],1.6,GREY]);for(let i=0;i<6;i++){l.s.push([[sd*H,30,zs[i]],[sd*H,30,zs[i+1]],1.3,GREY]);l.s.push([[sd*H,15,zs[i]],[sd*H,15,zs[i+1]],.9,GREY])}L.push(l)}
  zs.forEach((z,k)=>{const l=lift(),n=14;for(let i=0;i<n;i++){const a=mix(-H,H,i/n),b=mix(-H,H,(i+1)/n);l.s.push([[a,top(a),z],[b,top(b),z],1.5,GREY],[[a,bot(a),z],[b,bot(b),z],1.3,GREY],[[a,bot(a),z],[a,top(a),z],.8,GREY],i<n/2?[[a,top(a),z],[b,bot(b),z],.7,GREY]:[[a,bot(a),z],[b,top(b),z],.7,GREY]);if(k)l.s.push([[a,top(a),zs[k-1]],[a,top(a),z],.8,STEEL])}L.push(l)});
  return{L,cr:[104,0,-14],st:[92,0,48],boom:158,cam:{d:300,w:330,yaw:.6,p:.06}}}
function bridge(){
  const L=[],W=7,seg=[-66,-33,0,33,66],lo=22,mid=30,hi=46;
  for(const x of[-50,50]){const l=lift();for(const z of[-W,W])for(const d of[-4,4])l.s.push([[x+d,0,z],[x+d,lo,z],2,SLATE]);for(const z of[-W,W])l.s.push([[x-4,2,z],[x+4,lo-2,z],.8,SLATE]);l.s.push([[x-4,lo,-W],[x-4,lo,W],1.8,SLATE],[[x+4,lo,-W],[x+4,lo,W],1.8,SLATE]);L.push(l)}
  for(const k of[0,3,1,2]){const a=seg[k],b=seg[k+1],l=lift();for(const z of[-W,W]){l.s.push([[a,lo,z],[b,lo,z],2.2,SLATE],[[a,mid,z],[b,mid,z],2.2,SLATE]);for(let i=0;i<4;i++){const x=a+i*8.25,y=x+8.25;l.s.push([[x,lo,z],[x,mid,z],1,SLATE],i%2?[[x,lo,z],[y,mid,z],.9,SLATE]:[[x,mid,z],[y,lo,z],.9,SLATE])}}for(let i=0;i<=4;i++)l.s.push([[a+i*8.25,mid,-W],[a+i*8.25,mid,W],1,SLATE]);l.q.push([[[a,mid,-W],[b,mid,-W],[b,mid,W],[a,mid,W]],[172,180,188]]);L.push(l)}
  for(const k of[0,3,1,2]){const a=seg[k],b=seg[k+1],l=lift();for(const z of[-W,W]){l.s.push([[a,hi,z],[b,hi,z],1.6,SLATE]);for(let i=0;i<=4;i++)l.s.push([[a+i*8.25,mid,z],[a+i*8.25,hi+4,z],1.3,SLATE])}for(let i=0;i<=4;i++)l.s.push([[a+i*8.25,hi,-W],[a+i*8.25,hi,W],1,SLATE]);L.push(l)}
  return{L,road:1,cr:[6,0,-60],st:[46,0,-50],boom:102,cam:{d:255,w:290,yaw:.42,p:.03}}}
function press(){
  const L=[],n=7,B=15,x0=-n*B/2,zs=[-13,13],lv=[27,41,55],X=i=>x0+i*B;
  const bay=(l,i,y0,y1,col,right)=>{for(const z of zs){for(const j of right?[i,i+1]:[i])l.s.push([[X(j),y0,z],[X(j),y1,z],col,DARK]);l.s.push([[X(i),y1,z],[X(i+1),y1,z],1.5,DARK])}for(const j of right?[i,i+1]:[i])l.s.push([[X(j),y1,-13],[X(j),y1,13],1.3,DARK]);for(const z of[-6,1,7])l.s.push([[X(i),y1,z],[X(i+1),y1,z],.6,DARK])};
  const run=(y0,y1,w,sets,deck)=>sets.forEach(s=>{const l=lift();s.forEach(i=>{bay(l,i,y0,y1,w,i==n-1);if(deck)l.q.push([[[X(i),y1,-13],[X(i+1),y1,-13],[X(i+1),y1,13],[X(i),y1,13]],[120,130,142]])});L.push(l)});
  run(0,27,2,[[0,1],[2,3,4],[5,6]],1);L[0].s.push([[X(0),2,13],[X(1),25,13],.8,DARK],[[X(0),2,-13],[X(1),25,-13],.8,DARK]);L[2].s.push([[X(7),2,13],[X(6),25,13],.8,DARK],[[X(7),2,-13],[X(6),25,-13],.8,DARK]);
  run(27,41,1.6,[[0,1],[2,3,4],[5,6]],1);run(41,55,1.5,[[0,1],[2,3,4],[5,6]],0);
  const t=lift();bay(t,3,55,66,1.5,true);bay(t,3,66,77,1.4,true);for(const z of zs)t.s.push([[X(3),55,z],[X(4),77,z],.7,DARK]);L.push(t);
  return{L,cr:[34,0,-84],st:[78,0,-44],boom:142,cam:{d:290,w:330,yaw:.5,p:.03}}}
function score(){
  const L=[],xs=[-54,-18,18,54],bend=x=>-10*(1-(x/60)**2);
  for(const x of xs){const l=lift(),z=bend(x);l.s.push([[x,0,z],[x,44,z],7,CONC]);l.s.push([[x,43,z],[x,44,z],9,CONC]);L.push(l)}
  const n=12;for(let k=0;k<6;k++){const l=lift();for(let i=k*2;i<k*2+2;i++){const a=-60+i*10,b=a+10;for(const d of[0,8]){for(let r=0;r<6;r++)l.s.push([[a,48+r*9,bend(a)+d],[b,48+r*9,bend(b)+d],r%5?1:1.8,STEEL]);l.s.push([[a,48,bend(a)+d],[a,93,bend(a)+d],1.3,STEEL]);if(i==n-1)l.s.push([[b,48,bend(b)+d],[b,93,bend(b)+d],1.3,STEEL])}for(let r=0;r<6;r++)l.s.push([[a,48+r*9,bend(a)],[a,48+r*9,bend(a)+8],.8,STEEL]);if(i%2)l.s.push([[a,48,bend(a)+8],[b,93,bend(b)+8],.7,STEEL])}L.push(l)}
  return{L,cr:[52,0,-84],st:[96,0,-36],boom:158,cam:{d:305,w:340,yaw:.4,p:.03}}}
const JOB={planet:globe(),arena:arena(),bridge:bridge(),press:press(),score:score()};
for(const j of Object.values(JOB))for(const l of j.L){let lo=1e9,hi=-1e9,x=0,z=0,n=0;for(const s of l.s)for(const p of[s[0],s[1]]){lo=Math.min(lo,p[1]);hi=Math.max(hi,p[1]);x+=p[0];z+=p[2];n++}l.lo=lo;l.hi=hi;l.c=[x/n,z/n]}

/* ---------- camera and drawing ---------- */
const cv=$('#site'),g=cv.getContext('2d'),box=cv.parentElement,rng=$('#raised'),out=$('#count'),play=$('#again');
let W=0,H=0,room={l:0,t:0},job='planet',t=.58,yaw=0,pitch=.1,run=0,dirty=1,cam={};
const wide=()=>innerWidth>860;
function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);if(wide()){const x=e=>$(e).getBoundingClientRect(),k=document.createRange();k.selectNodeContents($('h1'));room={l:Math.max(k.getBoundingClientRect().right,x('.jobs').right)-r.left+42,t:x('.tel').bottom-r.top+12}}dirty=1}
function look(){const c=JOB[job].cam;cam.cy=Math.cos(yaw);cam.sy=Math.sin(yaw);cam.cp=Math.cos(pitch);cam.sp=Math.sin(pitch);cam.d=c.d;cam.y=11;cam.f=wide()?Math.min(H*1.5,W*.94):Math.min(W*1.3,H*1.4);cam.ox=wide()?W*.62:W*.42;cam.oy=wide()?H*.735:H*.84;if(wide()&&W){fit()}}
function P(p){const x=p[0]*cam.cy-p[2]*cam.sy,z0=p[0]*cam.sy+p[2]*cam.cy,y=p[1]-cam.y,z=z0*cam.cp-y*cam.sp+cam.d,k=cam.f/Math.max(z,8);return[cam.ox+x*k,cam.oy-(y*cam.cp+z0*cam.sp)*k,z,k]}
const css=(c,m,f)=>`rgb(${c.map((v,i)=>Math.round(mix(cl(v*m,0,255),[190,216,238][i],f)))})`;
function bar(a,b,w,c,lit){return{z:(a[2]+b[2])/2,f(){const k=w*(a[3]+b[3])/2,f=cl((this.z-cam.d+20)/420,0,.4);g.lineCap='butt';g.strokeStyle=css(c,.62,f);g.lineWidth=Math.max(k,.7);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();if(k>1.7){const h=Math.abs(b[0]-a[0])>Math.abs(b[1]-a[1]),o=k*.24;g.strokeStyle=css(c,lit?1.5:1.22,f);g.lineWidth=k*.42;g.beginPath();g.moveTo(a[0]-(h?0:o),a[1]-(h?o:0));g.lineTo(b[0]-(h?0:o),b[1]-(h?o:0));g.stroke()}}}}
function poly(ps,c,al=1){return{z:ps.reduce((s,p)=>s+p[2],0)/ps.length+1,f(){g.globalAlpha=al;g.fillStyle=css(c,1,cl((this.z-cam.d+20)/420,0,.4));g.beginPath();ps.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill();g.globalAlpha=1}}}
function cube(o,x0,x1,y0,y1,z0,z1,c,label){ // o maps local to world
  const v=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]].map(p=>P(o(p)));
  return{z:v.reduce((s,p)=>s+p[2],0)/8,f(){for(const[i,m,tx]of[[[0,1,2,3],.92,1],[[5,4,7,6],.92,2],[[1,5,6,2],.74,0],[[4,0,3,7],.8,0],[[3,2,6,7],1.18,0]]){const q=i.map(j=>v[j]);if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])>=0)continue;g.fillStyle=css(c,m,0);g.beginPath();q.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill();
    if(label&&tx){g.save();const w=x1-x0,h=y1-y0;g.transform((q[1][0]-q[0][0])/100,(q[1][1]-q[0][1])/100,(q[0][0]-q[3][0])/100*(1),(q[0][1]-q[3][1])/100,q[3][0],q[3][1]);g.scale(1,w/h);g.fillStyle='#fff';g.font=(tx==2?'800 15px':'800 19px')+' Encode,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(label,tx==2?65:50,50*h/w);g.restore()}}}}}
/* where the hook and its load are, lift k, part p of the way */
function pose(J,k,p){
  const L=J.L[k],hT=L.hi-L.lo,[sx,,sz]=J.st,tgt=L.c,top=L.hi+16;let hook,off=null;
  const prev=k?J.L[k-1]:null,pc=prev?prev.c:[sx,sz],pt=prev?prev.hi+16:hT+18;
  if(p>=1&&k==J.L.length-1)hook=[tgt[0],top+6,tgt[1]];
  else if(p<.26){const e=ease(p/.26);hook=[mix(pc[0],sx,e),mix(pt,hT+18,e)+18*Math.sin(e*Math.PI),mix(pc[1],sz,e)];off=[sx-tgt[0],2-L.lo,sz-tgt[1]]}
  else{const u=(p-.26)/.74,a=ease(cl(u/.34)),b=ease(cl((u-.24)/.46)),c=ease(cl((u-.68)/.32)),up=Math.max(L.lo+12,14);off=[mix(sx-tgt[0],0,b),mix(mix(2,up,a),L.lo,c)-L.lo,mix(sz-tgt[1],0,b)];hook=[tgt[0]+off[0],L.hi+off[1]+16,tgt[1]+off[2]]}
  return{L,tgt,hook,off}}
const reach=(J,h)=>{const r=Math.hypot(h[0]-J.cr[0],h[2]-J.cr[2])||1;return[r,Math.sqrt(Math.max(J.boom**2-Math.max(r-6,8)**2,400))+8]};
/* every point the job and its crane reach in the whole lift: the desktop camera keeps all of it clear of the words and buttons */
function cloud(J){const c=[];for(const l of J.L)for(const s of l.s)c.push(s[0],s[1]);J.L.forEach((l,k)=>{const xs=l.s.flatMap(s=>[s[0],s[1]]);for(let i=0;i<=24;i++){const q=pose(J,k,i/24),[r,bh]=reach(J,q.hook),ux=(q.hook[0]-J.cr[0])/r,uz=(q.hook[2]-J.cr[2])/r;c.push([q.hook[0],bh+3,q.hook[2]],[J.cr[0]-18*ux,46,J.cr[2]-18*uz],[J.cr[0]-19*ux,0,J.cr[2]-19*uz],[J.cr[0]+15*ux,0,J.cr[2]+15*uz]);if(q.off&&i%4==0)for(const v of xs)c.push([v[0]+q.off[0],v[1]+q.off[1],v[2]+q.off[2]])}});return c}
function fit(){const J=JOB[job],C=J.cloud||(J.cloud=cloud(J));let a=1e9,b=-1e9,v=.01;for(const p of C){const x=p[0]*cam.cy-p[2]*cam.sy,z0=p[0]*cam.sy+p[2]*cam.cy,y=p[1]-cam.y,z=Math.max(z0*cam.cp-y*cam.sp+cam.d,8),u=x/z,w=(y*cam.cp+z0*cam.sp)/z;if(u<a)a=u;if(u>b)b=u;if(w>v)v=w}const R=W-18;cam.f=Math.min(cam.f,(R-room.l)/(b-a),(cam.oy-room.t)/v);cam.ox=cl(cam.ox,room.l-a*cam.f,R-b*cam.f)}
function frame(){
  const J=JOB[job],n=J.L.length,q=cl(t)*n,k=Math.min(n-1,Math.floor(q)),p=t>=1?1:q-k,I=[];look();
  const{L,tgt,hook,off}=pose(J,k,p);
  const add=(l,o,lit)=>{const m=v=>o?P([v[0]+o[0],v[1]+o[1],v[2]+o[2]]):P(v);for(const s of l.s)I.push(bar(m(s[0]),m(s[1]),s[2],s[3],lit));for(const f of l.q)I.push(poly(f[0].map(m),f[1],.8))};
  for(let i=0;i<k;i++)add(J.L[i]);add(L,off,!!off);
  /* sky is CSS; ground, trees, shadow */
  g.clearRect(0,0,W,H);const hz=P([-cam.sy*0,0,0]);const far=cam.oy+Math.tan(-pitch)*-1*0; // horizon
  const hy=cam.oy-Math.tan(pitch)*cam.f+0;const gy=cl(hy,-50,H);
  g.fillStyle='#6d8464';g.beginPath();g.moveTo(0,gy+4);for(let x=0;x<=W+3;x+=3){const a=yaw*cam.f+(x-cam.ox)*-1,q1=a/cam.f*26;g.lineTo(x,gy-cam.f*(.016+.004*Math.sin(q1*.9)+.003*Math.sin(q1*4.1+1)+.0035*Math.abs(Math.sin(q1*13))+.002*Math.sin(q1*29)))}g.lineTo(W,gy+4);g.fill();
  const gr=g.createLinearGradient(0,gy,0,H);gr.addColorStop(0,'#d9a47c');gr.addColorStop(.4,'#c98458');gr.addColorStop(1,'#b36a3f');g.fillStyle=gr;g.fillRect(0,gy,W,H-gy);
  if(J.road){const near=[];for(const[x,z]of[[-34,-150],[-34,420],[34,420],[34,-150]]){near.push(P([x,0,z]))}poly(near,[116,122,130]).f();g.strokeStyle='#f1e3a4';g.lineWidth=1.5;g.setLineDash([10,9]);const a=P([0,0,-150]),b=P([0,0,420]);if(a[2]>9&&b[2]>9){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}g.setLineDash([])}
  g.strokeStyle='rgba(70,30,14,.2)';const sh=(l,o)=>{g.beginPath();for(const s of l.s){if(s[2]<1.2)continue;const m=v=>P([v[0]+(o?o[0]:0)+(v[1]+(o?o[1]:0))*.32,0,v[2]+(o?o[2]:0)+(v[1]+(o?o[1]:0))*.22]);const a=m(s[0]),b=m(s[1]);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}g.lineWidth=2.4;g.stroke()};for(let i=0;i<k;i++)sh(J.L[i]);sh(L,off);
  /* the crane */
  const[cx,,cz]=J.cr,dx=hook[0]-cx,dz=hook[2]-cz,r=Math.hypot(dx,dz)||1,ux=dx/r,uz=dz/r,o=([a,b,c])=>[cx+a*ux-c*uz,b,cz+a*uz+c*ux],bh=reach(J,hook)[1];
  const A=[6,9,0],T=[r,bh,0],at=(e,hw,s)=>{const nx=-(bh-9)/J.boom,ny=(r-6)/J.boom;return o([mix(A[0],T[0],e)+nx*hw*s[0],mix(A[1],T[1],e)+ny*hw*s[0],hw*s[1]])},hw=e=>e<.12?mix(.8,3.1,e/.12):e>.85?mix(3.1,.9,(e-.85)/.15):3.1,co=[[-1,-1],[-1,1],[1,1],[1,-1]],N=15,V=[];
  for(let i=0;i<=N;i++)V.push(co.map(s=>P(at(i/N,hw(i/N),s))));
  for(let i=0;i<N;i++)for(let j=0;j<4;j++){I.push(bar(V[i][j],V[i+1][j],1,RED));const j2=(j+1)%4;I.push(bar(V[i][i%2?j:j2],V[i+1][i%2?j2:j],.55,RED))}
  for(const s of[-9,9])I.push(cube(o,-13,13,0,5,s-2.5,s+2.5,[62,60,64]));
  I.push(cube(o,-18,7,5.5,15,-6,6,RED,'HARRIS'));I.push(cube(o,1,9,6,14.5,6.2,10.5,[226,232,238]));
  const mt=P(o([-16,44,0])),tp=P(o([r,bh,0]));for(const s of[-3,3]){I.push(bar(P(o([2,14,s])),mt,1.1,RED));I.push(bar(P(o([-15,14,s])),mt,.5,[60,60,66]))}I.push(bar(mt,tp,.45,[60,60,66]));
  const h=P(hook);I.push(bar(tp,h,.45,[40,44,54]));I.push({z:h[2]-2,f(){g.fillStyle='#ce1c28';g.beginPath();g.arc(h[0],h[1],Math.max(1.7*h[3],2),0,7);g.fill()}});
  if(off&&p>=.26){const m=v=>P([v[0]+off[0],v[1]+off[1],v[2]+off[2]]),w=Math.min(14,(Math.max(...L.s.map(s=>s[0][0]))-Math.min(...L.s.map(s=>s[0][0])))*.3);for(const s of[-1,1])I.push(bar(h,m([tgt[0]+s*w,L.hi,tgt[1]]),.4,[40,44,54]))}
  /* a few people, for size */
  for(const[x,z]of[[J.st[0]+14,J.st[2]-8],[J.cr[0]*.55,J.cr[2]*.62-4],[-24,-30]]){const a=P([x,0,z]),b=P([x,6,z]);I.push({z:a[2],f(){const s=a[3];g.fillStyle='#27364f';g.fillRect(a[0]-.8*s,a[1]-3*s,1.6*s,3*s);g.fillStyle='#d8ee2e';g.fillRect(a[0]-1.1*s,a[1]-5.1*s,2.2*s,2.4*s);g.fillStyle='#fff';g.beginPath();g.arc(a[0],b[1]+.4*s,.9*s,0,7);g.fill()}})}
  I.sort((a,b)=>b.z-a.z);for(const i of I)i.f();
}
/* ---------- controls ---------- */
const say=()=>{const n=JOB[job].L.length,d=t>=1?n:Math.floor(t*n);out.textContent=t>=1?`All ${n} lifts are up`:`${d} of ${n} lifts up`;rng.value=Math.round(t*1000);rng.style.setProperty('--v',t*100+'%');rng.setAttribute('aria-valuetext',out.textContent);play.textContent=run?'Stop':t>=1?'Raise it again':'Raise it'};
let last=0,vis=true,vy=0;
function tick(now){const dt=Math.min(now-last,60)/1000;last=now;if(run&&vis){t=Math.min(1,t+dt/(JOB[job].L.length*1.25));if(t>=1)run=0;dirty=1}if(!drag&&Math.abs(vy)>.0004){yaw+=vy;vy*=.93;dirty=1}if(dirty&&vis){dirty=0;frame();say()}requestAnimationFrame(tick)}
function pick(k,start){job=k;const c=JOB[k].cam;yaw=c.yaw;pitch=c.p;vy=0;t=calm?1:start;run=calm?0:1;dirty=1;$$('.jobs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.job==k));$$('.fact').forEach(f=>f.hidden=f.dataset.job!=k)}
$$('.jobs button').forEach(b=>b.addEventListener('click',()=>pick(b.dataset.job,.22)));
rng.addEventListener('input',()=>{run=0;t=rng.value/1000;dirty=1});
play.addEventListener('click',()=>{if(run)run=0;else{if(t>=1)t=0;run=1}dirty=1});
let drag=null;cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,id:e.pointerId};vy=0;cv.setPointerCapture(e.pointerId);cv.classList.add('drag')});
cv.addEventListener('pointermove',e=>{if(!drag)return;const d=(e.clientX-drag.x)*.0062;yaw+=d;vy=d*.6;if(e.pointerType!='touch')pitch=cl(pitch+(e.clientY-drag.y)*.0022,.01,.19);drag.x=e.clientX;drag.y=e.clientY;dirty=1});
const drop=()=>{drag=null;cv.classList.remove('drag');if(calm)vy=0};cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop);
cv.addEventListener('keydown',e=>{const k={ArrowLeft:-.12,ArrowRight:.12}[e.key];if(k){yaw+=k;dirty=1;e.preventDefault()}});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;dirty=1}).observe(cv);new ResizeObserver(size).observe(cv);size();pick('planet',.5);requestAnimationFrame(tick);if(document.fonts)document.fonts.ready.then(size);

/* ---------- bolt holes ---------- */
{const sv=$('#splice'),b=$('#beam'),msg=$('#fit'),re=$('#undo');let x=0,y=0,done=false,d=null;
 const put=()=>b.setAttribute('transform',`translate(${x} ${y})`),start=()=>{done=false;x=74;y=-46;sv.classList.remove('in');b.style.transition='none';put();msg.textContent='Slide the beam until the holes line up.';re.hidden=true};
 const near=()=>{const f=Math.hypot(x,y);if(f<9){x=y=0;done=true;d=null;put();sv.classList.add('in');msg.textContent='Lined up. Six bolts in.';re.hidden=false}else msg.textContent=f<30?'Almost. Look through the holes.':'Slide the beam until the holes line up.'};
 const sc=()=>800/sv.getBoundingClientRect().width;
 b.addEventListener('pointerdown',e=>{if(done)return;d={x:e.clientX,y:e.clientY,ox:x,oy:y};b.setPointerCapture(e.pointerId);e.preventDefault()});
 b.addEventListener('pointermove',e=>{if(!d)return;x=cl(d.ox+(e.clientX-d.x)*sc(),-50,130);y=cl(d.oy+(e.clientY-d.y)*sc(),-80,80);put();near()});
 for(const n of['pointerup','pointercancel'])b.addEventListener(n,()=>d=null);
 b.addEventListener('keydown',e=>{const m={ArrowLeft:[-6,0],ArrowRight:[6,0],ArrowUp:[0,-6],ArrowDown:[0,6]}[e.key];if(!m||done)return;x+=m[0];y+=m[1];put();near();e.preventDefault()});
 re.addEventListener('click',()=>{start();b.focus({preventScroll:true})});start()}

/* ---------- hard hat ---------- */
{const st=$$('#hat .st'),bt=$$('.awards button'),all=$('#all'),m=$('#stuck');const say=()=>{const n=bt.filter(b=>b.getAttribute('aria-pressed')=='true').length;m.textContent=n==9?'All nine are on the hat.':n?`${n} of 9 on the hat.`:'Tap an award to put it on the hat.';all.textContent=n==9?'Take them off':'Put them all on'};
 const set=(i,on)=>{bt[i].setAttribute('aria-pressed',on);st[i].classList.toggle('on',on);say()};
 bt.forEach((b,i)=>b.addEventListener('click',()=>set(i,b.getAttribute('aria-pressed')!='true')));
 all.addEventListener('click',()=>{const on=all.textContent!='Take them off';bt.forEach((b,i)=>setTimeout(()=>set(i,on),calm?0:i*70))});[0,3,5].forEach(i=>set(i,true))}

/* ---------- menu, form ---------- */
const nav=$('#nav'),bu=$('.burger');bu.addEventListener('click',()=>bu.setAttribute('aria-expanded',nav.classList.toggle('open')));nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');bu.setAttribute('aria-expanded',false)}});
$$('a[data-inert]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
$('form').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact Harris Steel Erectors at 919-734-3620.'});
})();
