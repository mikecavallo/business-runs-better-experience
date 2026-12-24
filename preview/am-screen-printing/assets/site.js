const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),wait=t=>new Promise(r=>setTimeout(r,RM?Math.min(t,60):t));
const img=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src='assets/'+s+'.webp'});

/* everything is placed in the pixels of the shirt photo (1750 x 1640) */
const SH={w:1750,h:1640},PR={x:613,y:370,w:560,h:427},FR={x:506.5,y:183,w:773,h:768},BAR=46,SQ={w:644,h:156.4,blade:142},BE={w:560,h:80};
const INK=[['lightblue','light blue','#6eafde'],['grey','grey','#b4b9bc'],['tan','tan','#dfa96e'],['blue','deep blue','#1f81c3'],['yellow','yellow','#fcc110'],['black','black','#231f20']];
const TEES=[['White','#ffffff'],['Black','#29282b'],['Navy','#24355a'],['Red','#c23a3a'],['Yellow','#f6c945'],['Grey','#b9bcc0']];
const TOP=PR.y-10,END=PR.y+PR.h+14;/* where the blade starts and stops */
const stage=$('#stage'),sc=$('#shirt'),mc=$('#mesh'),bc=$('#bead'),screen=$('#screen'),press=$('.press'),sq=$('#squeegee'),cue=$('#cue'),now=$('#now');
let A={},S=.66,dpr=1,step=0,blade=TOP,far=TOP,busy=true,tee=0,done=false,auto=false;

function shirtTo(ctx,W,H,color,upto,dark){/* color, inks, then the folds of the real shirt multiplied over both */
  const k=W/SH.w;ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,W,H);ctx.fillStyle=color;ctx.fillRect(0,0,W,H);
  if(dark)ctx.drawImage(A.white,PR.x*k,PR.y*k,PR.w*k,PR.h*k);
  for(let i=0;i<upto;i++)ctx.drawImage(A[INK[i][0]],PR.x*k,PR.y*k,PR.w*k,PR.h*k);
  ctx.globalCompositeOperation='multiply';ctx.drawImage(A.shirt,0,0,W,H);if(dark&&color!=='#ffffff'){ctx.globalAlpha=.5;ctx.drawImage(A.shirt,0,0,W,H);ctx.globalAlpha=1}
  ctx.globalCompositeOperation='destination-in';ctx.drawImage(A.shirt,0,0,W,H);ctx.globalCompositeOperation='source-over'}
function drawShirt(){shirtTo(sc.getContext('2d'),sc.width,sc.height,TEES[tee][1],step,tee>0)}

let grid;/* woven mesh */
function weave(){const c=document.createElement('canvas'),n=Math.max(3,Math.round(2.4*dpr));c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='#ffffff40';x.fillRect(0,0,n,n);x.fillStyle='#00000026';x.fillRect(0,0,n,1);x.fillRect(0,0,1,n);grid=mc.getContext('2d').createPattern(c,'repeat')}
const layer=document.createElement('canvas');
function drawMesh(){if(step>5)return;const c=mc.getContext('2d'),k=mc.width/FR.w,a=A[INK[step][0]],col=INK[step][2],px=(PR.x-FR.x)*k,py=(PR.y-FR.y)*k,pw=PR.w*k,ph=PR.h*k,W=mc.width,H=mc.height,b=(far-FR.y)*k;
  layer.width=W;layer.height=H;const l=layer.getContext('2d');l.fillStyle='#2f8f78';l.fillRect(0,0,W,H);
  const g=l.createLinearGradient(0,0,W,H);g.addColorStop(0,'#ffffff30');g.addColorStop(.5,'#ffffff00');g.addColorStop(1,'#00201840');l.fillStyle=g;l.fillRect(0,0,W,H);
  if(far>TOP){l.globalAlpha=.34;l.fillStyle=col;l.fillRect((FR.w/2-SQ.w/2+16)*k,(TOP-30-FR.y)*k,(SQ.w-32)*k,b-(TOP-30-FR.y)*k);l.globalAlpha=1}
  l.globalCompositeOperation='destination-out';l.drawImage(a,px,py,pw,ph);l.globalCompositeOperation='source-over';
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.globalAlpha=.95;c.drawImage(layer,0,0);c.globalAlpha=1;
  c.save();c.beginPath();c.rect(0,0,W,b);c.clip();c.globalAlpha=.94;c.drawImage(a,px,py,pw,ph);c.restore();
  if(!grid)weave();c.fillStyle=grid;c.fillRect(0,0,W,H)}
function drawBead(){if(step>5)return;const c=bc.getContext('2d'),W=bc.width,H=bc.height;c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);c.fillStyle=INK[step][2];c.fillRect(0,0,W,H);c.globalCompositeOperation='multiply';c.drawImage(A.bead,0,0,W,H);if(step===5){c.globalCompositeOperation='screen';c.globalAlpha=.22;c.drawImage(A.bead,0,0,W,H);c.globalAlpha=1}c.globalCompositeOperation='destination-in';c.drawImage(A.bead,0,0,W,H)}
function place(){const y=(blade-FR.y)*S;sq.style.transform=`translate(-50%,${y-SQ.blade*S}px)`;const left=1-clamp((far-TOP)/(END-TOP),0,1);bc.style.transform=`translate(-50%,${y-14*S}px) scaleY(${.5+.5*left})`}

function layout(){const wide=innerWidth>1180,w=stage.clientWidth,hero=$('.hero');dpr=Math.min(devicePixelRatio||1,2);let ox,oy;
  if(wide){const h=hero.clientHeight;S=clamp((h-92)/1090,.52,.86);const col=parseFloat(getComputedStyle($('#say')).left)+430;let cx=Math.max(col+(893-88)*S,w*.5+(w*.5)*.42);cx=Math.min(cx,w-430*S);ox=cx-893*S;oy=78-60*S}
  else{S=Math.min((w-(w<720?20:80))/FR.w,.72);ox=w/2-893*S;const top=48;oy=-top*S;stage.style.height=(FR.y+FR.h-top+40)*S+'px'}
  if(wide)stage.style.height='';
  Object.assign(sc.style,{left:ox+'px',top:oy+'px',width:SH.w*S+'px',height:SH.h*S+'px'});const q=Math.min(S*dpr,1.05);sc.width=SH.w*q;sc.height=SH.h*q;
  Object.assign(press.style,{left:ox+FR.x*S+'px',top:oy+FR.y*S+'px',width:FR.w*S+'px',height:FR.h*S+'px'});mc.width=FR.w*S*dpr;mc.height=FR.h*S*dpr;grid=null;
  sq.style.width=SQ.w*S+'px';sq.style.height=SQ.h*S+'px';bc.style.width=BE.w*S+'px';bc.style.height=BE.h*S+'px';bc.width=BE.w*S*dpr;bc.height=BE.h*S*dpr;cue.style.top=(PR.y+PR.h*.52-FR.y)*S+'px';
  drawShirt();drawMesh();drawBead();place();wall()}

const inks=$('#inks');INK.forEach(i=>{const e=document.createElement('i');e.style.setProperty('--c',i[2]);inks.append(e)});
function status(){[...inks.children].forEach((e,i)=>{e.className=i<step?'ok':i===step?'on':''});inks.setAttribute('aria-label',step<6?`Ink ${step+1} of 6`:'All six inks printed');now.textContent=step<6?`Ink ${step+1} of 6: ${INK[step][1]}`:'Try it on another shirt color.'}

let raf=0;function setBlade(y){blade=clamp(y,TOP,END);if(blade>far)far=blade;if(!raf)raf=requestAnimationFrame(()=>{raf=0;drawMesh();place()});if(far>=END-6&&!busy)lift()}
async function lift(){busy=true;grab=null;screen.classList.remove('held');await wait(140);step++;drawShirt();screen.classList.add('up');status();sc.setAttribute('aria-label',step<6?`White t-shirt with ${step} of 6 inks printed`:'White t-shirt with the finished A&M logo print');$('#rest').textContent=step<6?'Print the rest':'Start over';await wait(step<6?(auto?620:900):500);
  if(step>5)return finish();blade=far=TOP;drawMesh();drawBead();place();screen.classList.remove('up');await wait(480);busy=false;if(auto)pull()}
function finish(){done=true;auto=false;busy=false;sq.tabIndex=-1;$('#h1').textContent='That’s a shirt.';$('#lead').textContent='Now picture your own logo on it.';$('#colors').hidden=false;inks.hidden=true;if(document.activeElement===sq)$('#colors button').focus();wall()}
let anim=0;function pull(){if(busy||done)return;cue.classList.add('off');const f=blade,t0=performance.now(),T=RM?1:auto?620:760;cancelAnimationFrame(anim);(function go(t){if(busy)return;const p=clamp((t-t0)/T,0,1),e=p<.5?2*p*p:1-(2-2*p)**2/2;setBlade(f+(END-f)*e);if(p<1)anim=requestAnimationFrame(go)})(t0)}

let grab=null;screen.addEventListener('pointerdown',v=>{if(v.button||busy||auto||done)return;cancelAnimationFrame(anim);grab={id:v.pointerId,y:v.clientY,b:blade,m:0};screen.classList.add('held');cue.classList.add('off')});
addEventListener('pointermove',v=>{if(!grab||v.pointerId!==grab.id)return;const d=v.clientY-grab.y;grab.m=Math.max(grab.m,Math.abs(d));setBlade(grab.b+d/S)});
const end=v=>{if(!grab||v.pointerId!==grab.id)return;const tap=grab.m<6&&v.type==='pointerup';grab=null;screen.classList.remove('held');if(tap)pull()};addEventListener('pointerup',end);addEventListener('pointercancel',end);
$('.hero').addEventListener('dragstart',e=>e.preventDefault());
sq.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)pull()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!busy&&!auto&&!done){cue.classList.add('off');setBlade(blade+(e.key==='ArrowDown'?44:-44))}}});
sq.addEventListener('click',e=>{if(!e.detail&&!e.pointerType)pull()});
$('#rest').addEventListener('click',()=>{if(done){done=false;step=0;tee=0;blade=far=TOP;sq.tabIndex=0;$('#h1').textContent='Grab the squeegee.';$('#lead').textContent='Six inks, six pulls, one custom shirt.';$('#colors').hidden=true;inks.hidden=false;pick(0);status();drawMesh();drawBead();place();screen.classList.remove('up');cue.classList.remove('off');$('#rest').textContent='Print it for me';return}
  if(auto){auto=false;$('#rest').textContent='Print the rest';return}auto=true;$('#rest').textContent='Pause';if(!busy)pull()});

const cols=$('#colors');TEES.forEach(([n,c],i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-label',n);b.title=n;b.style.setProperty('--c',c);b.onclick=()=>pick(i);b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();pick((i+d+TEES.length)%TEES.length);cols.children[tee].focus()}});cols.append(b)});
function pick(i){tee=i;[...cols.children].forEach((b,j)=>{b.setAttribute('aria-checked',i===j);b.tabIndex=i===j?0:-1});if(done)now.textContent=TEES[i][0]+' shirt';if(A.shirt){drawShirt();wall()}ask()}

/* the wall of shirts */
const q=$('#q'),wc=$('#wall');let tile=null,shown=0,wraf=0;
function wall(){if(!A.shirt)return;tile=document.createElement('canvas');tile.width=700;tile.height=656;shirtTo(tile.getContext('2d'),700,656,TEES[tee][1],6,tee>0);wc.width=wc.clientWidth*dpr;wc.height=wc.clientHeight*dpr;paintWall(+q.value)}
function paintWall(n){shown=n;const c=wc.getContext('2d'),W=wc.width,H=wc.height,m=36*dpr;let best=[1,0];for(let k=1;k<=n;k++){const r=Math.ceil(n/k),w=Math.min((W-m*2)/(k*.8+.2),(H-m)/(r*.8+.2)/.937);if(w>best[1])best=[k,w]}const[k,w]=best,h=w*.937,r=Math.ceil(n/k),sx=w*.8,sy=h*.8,x0=(W-(k*sx+w*.2))/2,y0=(H-m-(r*sy+h*.2))/2;c.clearRect(0,0,W,H);c.imageSmoothingQuality='high';c.shadowColor='#5a3d0066';c.shadowBlur=w*.035;c.shadowOffsetX=w*.012;c.shadowOffsetY=w*.02;for(let i=0;i<n;i++)c.drawImage(tile,x0+(i%k)*sx,y0+Math.floor(i/k)*sy,w,h);c.shadowColor='transparent'}
function ask(){const n=+q.value;q.style.setProperty('--f',(n-12)/132*100+'%');$('#num').textContent=n;q.setAttribute('aria-valuetext',n+' shirts');$('#ask').textContent=`Ask about ${n} shirts`;wc.setAttribute('aria-label',`${n} printed shirts`)}
q.addEventListener('input',()=>{ask();if(!wraf)wraf=requestAnimationFrame(()=>{wraf=0;if(tile&&shown!==+q.value)paintWall(+q.value)})});
$('#ask').addEventListener('click',()=>{const t=$('#msg');if(!t.value||t.dataset.auto===t.value)t.value=t.dataset.auto=`I need ${q.value} ${TEES[tee][0].toLowerCase()} shirts with my design on them.`});

$('#form').addEventListener('submit',e=>{e.preventDefault();let bad=null;for(const i of e.target.querySelectorAll('[required]')){const x=!i.checkValidity();i.classList.toggle('bad',x);i.setAttribute('aria-invalid',x);if(x&&!bad)bad=i}if(bad){$('#done').textContent='Please add your name and a working email.';bad.focus();return}$('#done').innerHTML='This is a design preview. Please contact A&amp;M Screen Printing at <span>910-792-1111</span>.'});

status();pick(0);
Promise.all(['shirt','bead','ink-white',...INK.map(i=>'ink-'+i[0])].map(img)).then(r=>{A.shirt=r[0];A.bead=r[1];A.white=r[2];INK.forEach((n,i)=>A[n[0]]=r[3+i]);busy=false;layout();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w||innerWidth>1180){w=innerWidth;layout()}})});
