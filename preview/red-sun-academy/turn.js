(()=>{
const c=document.getElementById('c'),x=c.getContext('2d'),st=document.getElementById('stage'),r=document.getElementById('t'),say=document.getElementById('say');
// frame names: aNN = the bo arriving (-NN/40), NN = the jo turning (NN/40)
const T=['a40','a34','a28','a23','a18','a14','a10','a06','a03',...Array.from({length:41},(_,i)=>String(i).padStart(2,'0'))].map(n=>[n,n[0]=='a'?-n.slice(1)/40:n/40]),im={};
const Q=new URLSearchParams(location.search).get('t'),still=Q!==null||matchMedia('(prefers-reduced-motion:reduce)').matches;
let cam,cur=0,want=0,raf=0,top=0,busy=false;
const tall=matchMedia('(max-width:760px),(max-width:1100px) and (orientation:portrait)'),pick=()=>tall.matches?'t':'w';
// on phones the bo waits lower, clear of the name and the headline
const from=()=>cam=='t'?-.575:-1;
function load(k,n){const id=k+n;if(im[id])return im[id];const i=new Image();i.decoding='async';i.onload=()=>{i.ok=1;if(!busy)draw()};i.src=`assets/f/${id}.webp`;return im[id]=i}
function near(k){let b,d=9;for(const [n,t] of T){const o=im[k+n];if(o&&o.ok){const q=Math.abs(t-cur);if(q<d){d=q;b=o}}}return b}
// phones: everything that moves sits in the top 79% of the picture, so that line is pinned to the top of the panel
function draw(){const i=near(cam);if(!i)return;const w=c.width,h=c.height;let s=Math.max(w/i.width,h/i.height);x.imageSmoothingQuality='high';
 if(cam=='t'){s=Math.max(w/i.width,top/(.79*i.height));const W=i.width*s,H=i.height*s,y=Math.min(0,top-.79*H);x.drawImage(i,(w-W)*.5,y,W,H);if(y+H<h)x.drawImage(i,0,i.height-3,i.width,2,(w-W)*.5,y+H-1,W,h-y-H+2)}
 else{const W=i.width*s,H=i.height*s;x.drawImage(i,(w-W)*.5,(h-H)*.62,W,H)}}
function size(){const d=Math.min(devicePixelRatio||1,2);c.width=st.clientWidth*d;c.height=st.clientHeight*d;cam=pick();top=(document.querySelector('.turn').getBoundingClientRect().top-st.getBoundingClientRect().top)*d;
 load(cam,T.find(f=>f[1]>=Math.max(cur,from()))[0]);T.forEach(f=>{if(f[1]>=from()&&(!still||f[1]>=0||cur<0))load(cam,f[0])});draw()}
function words(){say.textContent=want<.12?'Force against force':want<.85?'We also divert':'Soft is strong'}
function tick(){cur+=(want-cur)*.22;if(Math.abs(want-cur)<.002)cur=want;draw();raf=cur==want?0:requestAnimationFrame(tick)}
function go(v,jump){busy=false;want=Math.max(0,Math.min(1,v));r.value=Math.round(want*100);r.setAttribute('aria-valuetext',want<.12?'Square. Force against force':want<.85?'Turning. The bo slides along the jo':'Turned. The bo has gone past');words();
 if(jump||still){cur=want;draw()}else if(!raf)raf=requestAnimationFrame(tick)}
r.addEventListener('input',()=>go(r.value/100));
let s=null;st.addEventListener('pointerdown',e=>{s={x:e.clientX,v:want};st.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',e=>{if(s)go(s.v+(e.clientX-s.x)/Math.min(520,innerWidth*.75))});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>st.addEventListener(n,()=>s=null));
if(Q!==null)cur=+Q||0;
addEventListener('resize',size);size();if(document.fonts)document.fonts.ready.then(size);
// the strike arrives once, as soon as its pictures are in, and stops dead on the jo
const A=T.filter(f=>f[1]<0);
if(!still&&A.length>2){cur=from();size();const t0=performance.now();
 (function wait(){if(want>0)return;const all=[...A.filter(f=>f[1]>=from()),T.find(f=>f[1]==0)].every(f=>(im[cam+f[0]]||{}).ok);
  if(all){busy=true;const S=from(),b=performance.now();(function fall(n){if(!busy)return;const k=Math.min(1,Math.max(0,(n-b-350)/430));cur=S*(1-k*k);draw();if(k<1)requestAnimationFrame(fall);else busy=false})(b)}
  else if(performance.now()-t0>4000){cur=0;draw()}else setTimeout(wait,60)})()}
if(Q!==null&&+Q>=0)go(+Q,1);else if(Q!==null)draw();
})();
