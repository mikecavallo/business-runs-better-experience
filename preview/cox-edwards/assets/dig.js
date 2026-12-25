(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// menus, placeholders, form
const menu=$('#menu'),burger=$('.burger'),subs=$$('.sub');
const shut=x=>subs.forEach(s=>{if(s!==x){s.classList.remove('open');$('button',s).setAttribute('aria-expanded','false')}});
const closeMenu=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded','false');shut()};
burger.onclick=()=>burger.setAttribute('aria-expanded',String(menu.classList.toggle('open')));
subs.forEach(s=>{$('button',s).onclick=()=>{shut(s);$('button',s).setAttribute('aria-expanded',String(s.classList.toggle('open')))}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hasAttribute('data-ph')){e.preventDefault();return}if(a&&a.closest('#menu'))closeMenu();if(!e.target.closest('.sub'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=$('.sub.open>button');closeMenu();if(o&&o.offsetParent)o.focus()}});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact Cox-Edwards Company at (919) 751-5100.'});
// project photos
$$('.job').forEach(j=>{
  const pic=$('.pic',j),bs=$$('.picks button',j);let want='';
  bs.forEach(b=>b.onclick=()=>{
    if(b.getAttribute('aria-pressed')==='true')return;
    bs.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));want=b.dataset.src;
    const n=new Image();n.width=1280;n.height=960;n.alt=$('h3',j).textContent+', '+$('img',b).alt;n.src='assets/'+want+'.webp';
    n.decode().then(()=>{if(want!==b.dataset.src)return;n.className='in';pic.append(n);setTimeout(()=>{if(n.parentNode===pic&&pic.lastElementChild===n)pic.replaceChildren(n)},600)},()=>{});
  });
});

// the block of ground: pre-rendered layers moved on a canvas
const M={"W":1674,"H":1612,"k":53.144,"l":{"l-soil":[80,508,1516,976],"l-front":[80,932,1120,552],"l-pipe":[172,808,1104,496],"l-top":[76,164,1544,1136],"l-walls":[480,352,808,568],"l-roof":[456,320,860,452],"l-bush":[484,632,620,292],"s-soil":[204,816,1076,504],"s-lid":[88,508,1504,916],"s-pipe":[180,820,1076,480],"s-top":[364,180,1200,856],"s-walls":[484,352,800,520]}};
const view=$('.view'),cv=$('#cv'),cx=cv.getContext('2d'),off=document.createElement('canvas'),ox=off.getContext('2d');
if(!cx||!ox)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),phone=matchMedia('(max-width:860px)');
const N=['l-soil','s-soil','l-pipe','s-pipe','l-front','s-lid','l-top','s-top','l-walls','s-walls','l-bush','l-roof'];
const K={hero:[2.6,7,2.8,2.8],house:[0,0,3.2,3.6],civil:[0,3.4,4.6,0],pipe:[3.4,8.4,0,0],end:[0,0,0,0]},KP={hero:[1.3,5.8,1.8,1.8],house:[0,0,2.4,2.6],civil:[0,2.8,3,0],pipe:[1.6,6.6,0,0],end:[0,0,0,0]}; // heights of pipe, ground, house, roof
let raw={},pre={},hit={},cur=K.hero.slice(),tgt=cur.slice(),own=null,ownAt='',W=0,H=0,dpr=1,q=1,raf=0,last=0,slow=0,ready=false,drag=null,F=null;
const secs=$$('.side section');
const mul=()=>phone.matches?.7:1;
// the ground always clears a raised pipe
function fix(v){v=v.slice();if(v[0]>0)v[1]=Math.max(v[1],Math.min(1,v[0]/.8)*(v[0]+2.8));return v}
function scrolled(){
  const ph=phone.matches,Q=ph?KP:K,mid=innerHeight*(ph?.72:.5),P=[];
  for(const s of secs){
    const r=s.getBoundingClientRect(),k=s.dataset.k;
    if(k==='pipe'){P.push([r.top+Math.min(r.height*.36,innerHeight*(ph?.22:.45)),Q.pipe,k]);P.push([r.bottom-innerHeight*(ph?.34:.32),Q.end,'end'])}
    else P.push([r.top+(ph?Math.min(r.height/2,innerHeight*(k==='hero'?.12:.22)):r.height/2),Q[k],k]);
  }
  let i=0;while(i<P.length-1&&P[i+1][0]<mid)i++;
  const a=P[i],b=P[Math.min(i+1,P.length-1)];
  let t=b===a?0:Math.min(1,Math.max(0,(mid-a[0])/(b[0]-a[0])));
  t=Math.min(1,Math.max(0,(t-.22)/.56));t=t*t*(3-2*t);
  return{v:a[1].map((x,n)=>x+(b[1][n]-x)*t),at:t<.5?a[2]:b[2]};
}
function aim(){const s=scrolled();if(own&&s.at!==ownAt)own=null;tgt=fix(own||s.v);labels();wake()}
const T={house:[2,'Lift the building','Set the building'],lid:[1,'Open the ground','Close the ground'],pipe:[0,'Raise the pipe','Set the pipe']},btns=$$('.tools button');
function labels(){btns.forEach(b=>{const t=T[b.dataset.t],s=t[tgt[t[0]]>.7*mul()?2:1];if(b.textContent!==s)b.textContent=s})}
function toggle(k){
  const v=tgt.slice(),m=mul(),up=v[T[k][0]]>.7*m;ownAt=scrolled().at;
  if(k==='house'){v[2]=up?0:3.4*m;v[3]=up?0:3.4*m}
  else if(k==='lid'){v[1]=up?0:6.6*m;if(up)v[0]=0}
  else{v[0]=up?0:phone.matches?1.8:3.4;if(!up)v[1]=Math.max(v[1],7)}
  own=v;tgt=fix(v);labels();wake();
}
btns.forEach(b=>b.onclick=()=>toggle(b.dataset.t));
const lifts=v=>({'l-soil':0,'l-front':0,'l-pipe':v[0],'l-top':v[1],'l-bush':v[1],'l-walls':v[1]+v[2],'l-roof':v[1]+v[2]+v[3]});
function frame(v){
  const L=lifts(v);let top=1e9;for(const n in L)top=Math.min(top,M.l[n][1]-L[n]*M.k);
  const s=M.l['l-soil'],bot=s[1]+s[3],x0=s[0]-30,x1=s[0]+s[2]+30,pad=phone.matches?8:22;
  const z=Math.min((W-pad*2)/(x1-x0),(H-pad*1.6)/(bot-top));
  return{L,z,x:W/2-(x0+x1)/2*z,y:H-pad*.6-bot*z-Math.max(0,(H-pad*1.6-(bot-top)*z)/2)};
}
function draw(){
  F=frame(cur);const r=dpr*q,cw=Math.round(W*r),ch=Math.round(H*r),L=F.L,u=mul();
  if(off.width!==cw||off.height!==ch){off.width=cw;off.height=ch}
  ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,cw,ch);ox.setTransform(r,0,0,r,0,0);ox.imageSmoothingQuality='low';
  const put=(n,l,a=1)=>{if(a<=.01)return;const m=M.l[n];ox.globalAlpha=a;ox.drawImage(pre[n],F.x+m[0]*F.z,F.y+(m[1]-l*M.k)*F.z,m[2]*F.z,m[3]*F.z)};
  const near=(d,k)=>Math.max(0,1-d/(k*u))**1.4;
  put('l-soil',0);put('s-soil',0,near(cur[0],3.2));put('s-lid',0,near(cur[1],3.4)*.55);put('l-pipe',L['l-pipe']);put('s-pipe',L['l-pipe'],near(cur[0],2.4));put('l-front',0);
  put('l-top',L['l-top']);put('s-top',L['l-top'],near(cur[2],3.4));put('l-walls',L['l-walls']);put('s-walls',L['l-walls'],near(cur[3],3));put('l-bush',L['l-bush']);put('l-roof',L['l-roof']);ox.globalAlpha=1;
  if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}else cx.clearRect(0,0,cw,ch);
  cx.drawImage(off,0,0);
}
function wake(){if(!raf&&ready)raf=requestAnimationFrame(tick)}
function tick(t){
  raf=0;const gap=last?t-last:16,dt=Math.min(50,gap);last=t;
  if(gap>45&&gap<400){if(++slow>3&&q>.5){q=Math.max(.5,q*.75);slow=0}}else slow=Math.max(0,slow-.25);
  let move=false;const e=calm.matches?1:1-Math.exp(-dt/(drag?35:130));
  for(let i=0;i<4;i++){const d=tgt[i]-cur[i];if(Math.abs(d)>.004){cur[i]+=d*e;move=true}else cur[i]=tgt[i]}
  if(move){draw();wake();return}
  const k=q;q=1;draw();q=k;last=0; // settled: one sharp frame, then nothing until the next change
}
function build(){ // shrink each layer once to the largest size it is shown at
  const z=frame([0,0,0,0]).z*dpr;pre={};
  for(const n of N){
    const m=M.l[n],im=raw[n],w=Math.max(1,Math.round(m[2]*z)),h=Math.max(1,Math.round(m[3]*z));
    if(w>=im.width){pre[n]=im;continue}
    const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,w,h);pre[n]=c;
  }
}
function size(){
  const w=view.clientWidth,h=view.clientHeight,d=Math.min(2,devicePixelRatio||1);
  if(!w||!h||(w===W&&h===H&&d===dpr))return;W=w;H=h;dpr=d;if(ready){build();aim();draw()}
}
async function load(){
  size();const suf=W*dpr<=860?'-s':'';
  const got=await Promise.all(N.map(async n=>{const i=new Image();i.src='assets/'+n+suf+'.webp';await i.decode();return[n,i]}));raw=Object.fromEntries(got);
  try{for(const n of N)if(n[0]==='l'){const m=M.l[n],c=document.createElement('canvas');c.width=Math.ceil(m[2]/8);c.height=Math.ceil(m[3]/8);const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(raw[n],0,0,c.width,c.height);hit[n]=x.getImageData(0,0,c.width,c.height)}}catch(e){hit={}}
  build();ready=true;aim();cur=tgt.slice();draw();document.documentElement.classList.add('live');
}
// pick up a layer: drag with a mouse, tap or click to toggle
const G={'l-roof':3,'l-walls':2,'l-top':1,'l-pipe':0},NM=['pipe','lid','house','house'];
function at(e){
  if(!F||!ready)return-1;
  const r=view.getBoundingClientRect(),px=(e.clientX-r.left-F.x)/F.z,py=(e.clientY-r.top-F.y)/F.z;
  for(const n of['l-roof','l-walls','l-top','l-front','l-pipe']){
    const m=M.l[n],x=Math.floor((px-m[0])/8),y=Math.floor((py+F.L[n]*M.k-m[1])/8),d=hit[n];
    if(!d||x<0||x>=d.width||y<0||y>=d.height)continue;
    if(d.data[(y*d.width+x)*4+3]>120)return n==='l-front'?-1:G[n];
  }
  return-1;
}
view.addEventListener('pointermove',e=>{
  if(!drag){if(e.pointerType==='mouse')view.classList.toggle('grab',at(e)>=0);return}
  if(Math.abs(drag.y-e.clientY)>5)drag.moved=true;
  if(!drag.moved||!drag.mouse)return;
  const v=drag.v.slice(),i=drag.i;v[i]=Math.min(10*mul(),Math.max(0,v[i]+(drag.y-e.clientY)/(M.k*drag.z)));
  if(i===1&&v[1]<v[0]+2.8)v[0]=Math.max(0,v[1]-2.8);
  own=v;ownAt=drag.at;tgt=fix(v);labels();wake();
});
view.addEventListener('pointerdown',e=>{
  if(e.button)return;const i=at(e);if(i<0)return;
  drag={i,y:e.clientY,v:cur.slice(),z:F.z,at:scrolled().at,mouse:e.pointerType!=='touch',moved:false};
  if(drag.mouse){view.setPointerCapture(e.pointerId);view.classList.add('held');e.preventDefault()}
});
const drop=e=>{
  if(!drag)return;const d=drag;drag=null;view.classList.remove('held');if(e.type==='pointercancel')return;
  if(!d.moved)toggle(NM[d.i]);
  else if(d.mouse&&own){const v=own.slice();if(v[d.i]<.9*mul())v[d.i]=0;own=v;tgt=fix(v);labels();wake()}
};
view.addEventListener('pointerup',drop);view.addEventListener('pointercancel',drop);
addEventListener('scroll',()=>{if(ready)aim()},{passive:true});
new ResizeObserver(size).observe(view);phone.addEventListener('change',()=>{if(ready)aim()});
load().catch(()=>{$('.tools div').hidden=true;$('.tools span').hidden=true});
})();
