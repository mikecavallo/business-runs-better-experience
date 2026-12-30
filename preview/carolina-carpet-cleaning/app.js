(()=>{
const $=(s,r=document)=>r.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:700px),(max-width:1000px) and (orientation:portrait)'),thin=matchMedia('(max-width:700px)');
/* ---------- the rug: a floor, an open rug, and the roll for every step between */
const stage=$('#stage'),cv=$('#rug'),grip=$('#grip'),ill=$('#ill'),floor=$('.floor img'),cx=cv.getContext('2d');
let V,K,imgs,open,W=0,H=0,k=1,Z=1,ox=0,sw=0,sh=0,f=0,last=-1,want=-1,tok=0,raf=0,anim=0,touched=false,ok=false;
const dpr=()=>Math.min(devicePixelRatio||1,2);
const load=(s,p)=>new Promise((y,n)=>{const i=new Image;if(p)i.fetchPriority=p;i.decoding='async';i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>y(i));i.onerror=n;i.src=s});
function setup(){
  V=small.matches?'m':'d';K=RUG[V];last=K.f.length;imgs=new Array(last);open=null;ok=false;const t=++tok;
  size();
  const S0=Math.min(START(),last);
  // nearest frames first, so the entrance can start before everything is in
  const go=i=>load(`assets/r${V}${String(i).padStart(2,'0')}.avif`).then(im=>{if(t===tok){imgs[i]=im;if(Math.abs(i-f)<=2)draw()}}).catch(()=>{});
  load(`assets/open-${V}.avif`,'high').catch(()=>load(`assets/open-${V}.webp`)).then(im=>{if(t!==tok)return;open=im;draw();
    const all=[...Array(last).keys()],coarse=[S0,...all.filter(i=>i%4===0&&i!==S0)],fine=all.filter(i=>!coarse.includes(i)),A=fine.filter(i=>i<S0),B=fine.filter(i=>i>S0);
    f=last;draw();const t0=performance.now(),slow=()=>performance.now()-t0>700,live=()=>{ok=true;stage.classList.toggle('on',imgs.some(Boolean));draw()};
    (async()=>{
      await pool(coarse,8,go);if(t!==tok)return;
      if(!slow())await pool(A,8,go);if(t!==tok)return;
      const was=slow();live();
      if(imgs[S0]&&!touched){if(calm){f=S0;draw()}else if(was)to(S0,1500);else{f=0;to(S0,1700)}} // slow line: the open rug has been on show, so it rolls back from there
      await pool([...A.filter(i=>!imgs[i]),...B],6,go)})()});
}
const START=()=>Math.round(K.f.length*(V==='d'?.36:.46));
async function pool(list,n,fn){const q=list.slice();await Promise.all(Array.from({length:n},async()=>{while(q.length)await fn(q.shift())}))}
function size(){const r=stage.getBoundingClientRect(),d=dpr();sw=r.width;sh=r.height;W=Math.round(sw*d);H=Math.round(sh*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  // wide screens: the plate fills the width. Phones: the whole rug fits, fringe to fringe.
  Z=V==='d'?sw/K.W:Math.max(sw/K.W,Math.min(sh/(K.H-K.y0),sw/1070));ox=(sw-K.W*Z)/2;k=Z*d;
  floor.style.cssText=`width:${K.W*Z}px;height:${K.H*Z}px;left:${ox}px`;
  const hero=$('.hero');hero.style.setProperty('--fade',(V==='d'?44:58)*Z+'px');hero.style.setProperty('--calm',$('.say').offsetTop+$('.say').offsetHeight+(V==='d'?36:12)+'px');
  const a=pt(K.q[0],K.q[1]);ill.style.transform=`translate(${a[0]}px,${a[1]-(V==='d'?8:K.H*.035*Z+4)}px) translate(${V==='d'?0:-100}%,-100%)`}
const pt=(x,y)=>[ox+x*Z,sh-(K.H-y)*Z];
const near=i=>{for(let d=0;d<last;d++){if(imgs[i-d])return i-d;if(imgs[i+d])return i+d}return -1};
// x of the roll's left edge, as a line from the near end to the far end
const at=(F,y)=>{const t=(y-F[4])/(F[5]-F[4]);return F[2]+(F[3]-F[2])*t};
function clip(F,d,side){cx.beginPath();
  if(V==='m'){const y=F[2]+d;side<0?cx.rect(-9,-9,K.W+18,y+9):cx.rect(-9,y,K.W+18,K.H-y+9)}
  else{const a=at(F,K.y0)+d,b=at(F,K.H)+d,e=side<0?-9:K.W+9;cx.moveTo(e,K.y0);cx.lineTo(a,K.y0);cx.lineTo(b,K.H);cx.lineTo(e,K.H);cx.closePath()}cx.clip()}
function draw(){if(!raf)raf=requestAnimationFrame(paint)}
function paint(){
  raf=0;if(!open)return;
  cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,W,H);
  // plate pixels map to the stage from its bottom edge up
  cx.setTransform(k,0,0,k,ox*dpr(),H-K.H*k);
  const full=()=>cx.drawImage(open,0,K.y0,K.W,K.H-K.y0);
  if(f>=last-.02){full();place(null);return}
  let i=near(Math.min(last-1,Math.round(f)));if(i<0){full();place(null);return}
  const F=K.f[i],nx=K.f[Math.min(last-1,i+1)];let dx=nx[6]===F[6]||calm?0:(f-i)*(nx[2]-F[2]);if(Math.abs(dx)>40)dx=0;
  cx.save();clip(F,0,-1);full();cx.drawImage(imgs[i],F[0],F[1]);cx.restore();           // laid part, never moves
  if(dx>0){cx.save();clip(F,dx,-1);clip(F,0,1);full();cx.restore()}                      // freshly laid sliver
  cx.save();clip(F,dx,1);cx.drawImage(imgs[i],F[0]+(V==='d'?dx:0),F[1]+(V==='d'?0:dx));cx.restore();                // the roll and its shadow
  const a=(1-f/last)*.42,q=K.q;                                                          // colour deepens as it opens
  if(a>.01){cx.save();clip(F,dx,-1);cx.beginPath();cx.moveTo(q[0],q[1]);cx.lineTo(q[2],q[3]);cx.lineTo(q[4],q[5]);cx.lineTo(q[6],q[7]);cx.closePath();cx.clip();cx.globalAlpha=a;cx.globalCompositeOperation='saturation';cx.fillStyle='#777';cx.fillRect(0,K.y0,K.W,K.H);cx.restore()}
  place(F,dx);
}
function place(F,d=0){
  const b=grip.offsetWidth||150;let x,y;
  if(V==='d'){if(F){const m=(F[4]+F[5])/2;[x,y]=pt(at(F,m)+d+58,m)}else{x=sw;y=sh*.5}x=Math.max(10,Math.min(sw-b-10,x-b/2))}
  else{x=(sw-b)/2;const under=pt(0,K.q[3])[1]+K.H*.03*Z+30,G=F||K.f[last-1],e=Math.max(0,Math.min(1,(f-last+6)/6));y=pt(0,G[4]+d)[1]+(1-e)*K.H*.052*Z+(1-e)*23;y=Math.min(sh-27,y+(under-y)*e*e*(3-2*e))}
  grip.style.transform=`translate(${x.toFixed(1)}px,${(y-23).toFixed(1)}px)`;
  const p=Math.round(f/last*100);grip.setAttribute('aria-valuenow',p);grip.setAttribute('aria-valuetext',p<4?'Rolled up':p>96?'Rolled out':p+' percent rolled out');
  const t=f>last*.6?'Roll it up':'Roll it out',s=grip.lastElementChild;if(s.textContent!==t)s.textContent=t;
}
function to(v,ms=900){cancelAnimationFrame(anim);if(calm){f=v;draw();return}const a=f,t0=performance.now();const s=t=>{const u=Math.min(1,(t-t0)/ms),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;f=a+(v-a)*e;draw();if(u<1)anim=requestAnimationFrame(s)};anim=requestAnimationFrame(s)}
const toggle=()=>to(f>last*.6?0:last,Math.abs((f>last*.6?0:last)-f)*24+300);
let D=null;
// where the roll sits (css px) at every step, so it stays under the finger
const track=()=>{const r=[];K.f.forEach((F,i)=>{const x=(F[2]+F[3])/2*Z;r.push(i&&F[6]===K.f[i-1][6]?r[i-1]+7:x)});r.push(r[last-1]+7);return r};
const xOf=(T,v)=>{const i=Math.min(last-1,Math.floor(v));return T[i]+(T[i+1]-T[i])*(v-i)};
const fOf=(T,x)=>{if(x<=T[0])return 0;for(let i=0;i<last;i++)if(x<T[i+1])return i+(x-T[i])/(T[i+1]-T[i]||1);return last};
stage.addEventListener('pointerdown',e=>{if(e.button)return;touched=true;const hold=V==='d'||e.target.closest('#grip');cancelAnimationFrame(anim);const T=track();D={T,hold,ax:V==='d'?'clientX':'clientY',x0:xOf(T,f),x:e.clientX,y:e.clientY,f,m:0,id:e.pointerId,v:0,l:V==='d'?e.clientX:e.clientY,t:e.timeStamp}});
addEventListener('pointermove',e=>{if(!D||e.pointerId!==D.id)return;const dx=e[D.ax]-(D.ax==='clientX'?D.x:D.y);if(!D.m&&Math.abs(dx)<5)return;if(!D.hold){D.far=1;return}if(!D.m){D.m=1;stage.classList.add('drag');try{stage.setPointerCapture(D.id)}catch(_){}}
  const dt=Math.max(1,e.timeStamp-D.t);D.v=.6*D.v+.4*(e[D.ax]-D.l)/dt;D.l=e[D.ax];D.t=e.timeStamp;f=fOf(D.T,D.x0+dx);draw()});
const end=e=>{if(!D||e.pointerId!==D.id)return;const d=D;D=null;stage.classList.remove('drag');if(e.type==='pointercancel')return;if(d.far)return;if(!d.m){toggle();return}
  // a heavy roll keeps rolling a little
  let g=fOf(d.T,xOf(d.T,f)+d.v*170);if(g>last-7)g=last;if(g<3)g=0;g=Math.max(0,Math.min(last,g));if(Math.abs(g-f)>.5){cancelAnimationFrame(anim);const a=f,t0=performance.now(),ms=420+Math.abs(g-f)*16;if(calm){f=g;draw();return}const s=t=>{const u=Math.min(1,(t-t0)/ms);f=a+(g-a)*(1-Math.pow(1-u,3));draw();if(u<1)anim=requestAnimationFrame(s)};anim=requestAnimationFrame(s)}};
addEventListener('pointerup',end);addEventListener('pointercancel',end);
grip.addEventListener('keydown',e=>{const n={ArrowRight:3,ArrowUp:3,ArrowLeft:-3,ArrowDown:-3,PageUp:12,PageDown:-12}[e.key];if(n){e.preventDefault();touched=true;to(Math.max(0,Math.min(last,Math.round(f+n))),180)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();to(e.key==='End'?last:0)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}});
grip.addEventListener('click',e=>e.preventDefault());
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if((small.matches?'m':'d')!==V)setup();else{size();draw()}},80)});
setup();window.__rug={get f(){return f},get last(){return last},set(v){cancelAnimationFrame(anim);touched=true;f=v;draw()},get ready(){return ok},get got(){return imgs.filter(Boolean).length}};
/* menus */
const nav=$('#nav'),menu=$('.menu'),shut=x=>{document.querySelectorAll('.has.open').forEach(l=>{if(l!==x){l.classList.remove('open');l.firstElementChild.setAttribute('aria-expanded',false)}})};
nav.querySelectorAll('.has').forEach(l=>{const b=l.firstElementChild,set=o=>{shut(l);l.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};b.addEventListener('click',()=>set(!l.classList.contains('open')||(wide()&&l.dataset.h==='1'&&(l.dataset.h='0',true))));
  const wide=()=>matchMedia('(min-width:1181px) and (hover:hover)').matches;l.addEventListener('pointerenter',()=>{if(wide()){l.dataset.h='1';set(true)}});l.addEventListener('pointerleave',()=>{if(wide())set(false)})});
const mset=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);if(!o)shut()};
menu.addEventListener('click',()=>mset(!nav.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=$('.has.open');if(o)o.firstElementChild.focus();else if(nav.classList.contains('open'))menu.focus();shut();mset(false)}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.head')){shut();mset(false)}});
/* the last shadow of a spot: it moves, it is faint, and there is only one */
const cp=$('#carpet'),shade=$('#shade'),ring=$('#ring'),say=$('#say'),show=$('#show'),jas=$('#jas');let sx=0,sy=0,found=false,miss=0,at0=-1;
const hide=()=>{const spots=thin.matches?[[.17,.36],[.42,.28],[.68,.38],[.86,.30]]:[[.13,.30],[.33,.27],[.57,.31],[.80,.28]];let n;do n=Math.floor(Math.random()*4);while(n===at0);at0=n;[sx,sy]=spots[n];shade.style.left=ring.style.left=sx*100+'%';shade.style.top=ring.style.top=sy*100+'%';found=false;miss=0;cp.classList.remove('found','near');jas.classList.remove('on');say.textContent='Tap the carpet where you see the shadow.';show.textContent='Show me'};
const got=()=>{found=true;cp.classList.add('found');jas.classList.add('on');say.textContent='Just a shadow.';show.textContent='Hide it again'};
cp.addEventListener('click',e=>{if(e.target.closest('.play')||found)return;const r=cp.getBoundingClientRect(),dx=e.clientX-r.left-sx*r.width,dy=(e.clientY-r.top-sy*r.height)*1.3;if(Math.hypot(dx,dy)<Math.max(48,r.width*.045))got();else{miss++;const m=document.createElement('i');m.className='miss';m.style.left=e.clientX-r.left+'px';m.style.top=e.clientY-r.top+'px';cp.append(m);setTimeout(()=>m.remove(),900);say.textContent=miss>2?'Look close to the wall.':'Clean there. Try again.'}});
show.addEventListener('click',()=>found?hide():got());hide();
/* services ticked above are ticked in the form, and the other way round */
const picks=[...document.querySelectorAll('[data-pick]')],boxes=[...document.querySelectorAll('#form [name=s]')];
picks.forEach(a=>{const b=boxes.find(x=>x.value===a.dataset.pick);a.addEventListener('change',()=>b.checked=a.checked);b.addEventListener('change',()=>a.checked=b.checked);a.checked=b.checked});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#done').textContent='This is a design preview. Please contact Carolina Carpet Cleaning at (704) 663-5859.'});
/* links to their inner pages are shown but stay put */
document.addEventListener('click',e=>{const a=e.target.closest('a[data-stay]');if(a)e.preventDefault()});
})();
