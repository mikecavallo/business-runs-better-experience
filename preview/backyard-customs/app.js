(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const burger=$('.burger'),nav=$('#nav');
const menu=o=>{burger.setAttribute('aria-expanded',o);nav.classList.toggle('open',o)};
burger.onclick=()=>menu(burger.getAttribute('aria-expanded')!=='true');
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.top'))menu(false)});

/* ---- the car: three coats that come off ---- */
const W=1600,H=807,stage=$('#stage'),ring=$('#ring'),fx=$('#fx'),F=fx.getContext('2d'),tip=$('#tip'),auto=$('#auto');
const small=innerWidth<=1020,K=small?.625:1;           // canvas pixels per picture pixel
const names=['rust','steel','dull'],cv=names.map(n=>$('#'+n)),cx=cv.map(c=>{c.width=W*K;c.height=H*K;return c.getContext('2d')});
const GX=100,GY=50,weight=[],left=[],total=[0,0,0];
let tool=0,ready=false,sweeping=false,vis=1,sw=1,sh=1;
const say=['Drag across the car to blast off the rust.','Down to bare steel. Drag to spray the paint.','Now drag over the wheels, grille and bumper.'];
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
/* ragged brush for blasting, soft one for paint and chrome */
const brush=(r,rough)=>{const c=document.createElement('canvas'),d=r*2;c.width=c.height=d;const x=c.getContext('2d');
  const g=x.createRadialGradient(r,r,0,r,r,r);g.addColorStop(0,'#000');g.addColorStop(rough?.5:.35,rough?'#000':'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');
  if(!rough){x.fillStyle=g;x.fillRect(0,0,d,d);return c}
  x.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283,q=r*(.62+rnd()*.16);x.lineTo(r+Math.cos(a)*q,r+Math.sin(a)*q)}x.fill();
  for(let i=0;i<260;i++){const a=rnd()*6.283,q=r*(.55+Math.pow(rnd(),1.5)*.44);x.beginPath();x.arc(r+Math.cos(a)*q,r+Math.sin(a)*q,(.8+rnd()*4.2)*r/90,0,7);x.fill()}
  return c};
const R=[92,98,84],B=[[0,1,2].map(()=>brush(Math.round(R[0]*K),true)),[brush(Math.round(R[1]*K),false)],[brush(Math.round(R[2]*K),false)]];
const load=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s});
function stamp(l,x,y,n){const b=B[l][(rnd()*B[l].length)|0],r=R[l],c=cx[l];
  c.globalCompositeOperation='destination-out';c.save();c.translate(x*K,y*K);if(l===0)c.rotate(rnd()*6.283);c.drawImage(b,-b.width/2,-b.height/2);c.restore();
  const s=l===0?.74:.66,gx=W/GX,gy=H/GY;
  for(let j=Math.max(0,((y-r)/gy)|0);j<=Math.min(GY-1,((y+r)/gy)|0);j++)for(let i=Math.max(0,((x-r)/gx)|0);i<=Math.min(GX-1,((x+r)/gx)|0);i++){
    const k=j*GX+i;if(!left[l][k])continue;const dx=(i+.5)*gx-x,dy=(j+.5)*gy-y;if(dx*dx+dy*dy<r*r*s*s){total[l]-=left[l][k];left[l][k]=0}}}
function stroke(l,x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/(R[l]*.36)));for(let i=1;i<=n;i++)stamp(l,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n)}
const full=[1,1,1];
function bars(){$$('.tools button').forEach((b,i)=>{const p=1-total[i]/full[i];b.style.setProperty('--p',p<.02?0:Math.min(1,p/.98));b.setAttribute('aria-pressed',i===tool);})}
function setTool(t){tool=t;bars();if(t<3){tip.textContent=say[t];auto.textContent='Finish this step'}else{tip.textContent='Rust to red. That’s one finished car.';auto.textContent='Start over'}}
function measure(){const r=stage.getBoundingClientRect();sw=r.width;sh=r.height;vis=Math.min(1,innerWidth/sw);
  const d=small?1:1;fx.width=Math.round(sw*d*vis);fx.height=Math.round(sh*d);fx.style.width=vis*100+'%'}
const L=[];
async function init(){
  const im=await Promise.all(names.map(n=>load('assets/'+n+'.webp')));
  names.forEach((n,l)=>{const t=document.createElement('canvas');t.width=GX;t.height=GY;const q=t.getContext('2d',{willReadFrequently:true});q.drawImage(im[l],0,0,GX,GY);
    const d=q.getImageData(0,0,GX,GY).data,w=new Float32Array(GX*GY);for(let i=0;i<w.length;i++)w[i]=d[i*4+3]>60&&(i%GX+.5)/GX<vis?d[i*4+3]/255:0;weight[l]=w;L[l]=im[l]});
  reset();ready=true;stage.classList.add('in')}
function reset(){names.forEach((n,l)=>{cx[l].globalCompositeOperation='source-over';cx[l].clearRect(0,0,W*K,H*K);cx[l].drawImage(L[l],0,0,W*K,H*K);left[l]=weight[l].slice();full[l]=total[l]=weight[l].reduce((a,b)=>a+b,0)||1});
  /* open part-finished: red, then steel, then rust */
  seed=7;for(let y=150;y<800;y+=34)for(let x=-40;x<=640-(y-240)*.16;x+=42)stamp(0,x+rnd()*26,y+rnd()*20);
  for(let y=150;y<800;y+=36)for(let x=-60;x<=338-(y-240)*.16;x+=44)stamp(1,x,y+rnd()*14);
  setTool(0)}

/* spray, grit and glints */
const puff=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,.8)');g.addColorStop(.5,'rgba(255,255,255,.34)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return c})();
const P=[];let raf=0,last=0;
const kinds={0:['#d9c6b0','#8a4a28','#6d3820','#efe9e0'],1:['#e01530','#c40d23','#f04055'],2:['#fff','#fff','#e8eef5']};
function spit(l,x,y,n){for(let i=0;i<n&&P.length<150;i++){const a=l===0?-2.6+Math.random()*2.2:Math.random()*6.283,v=l===0?1.5+Math.random()*5.5:.3+Math.random()*1.4;
  P.push({l,x:x+(Math.random()-.5)*34,y:y+(Math.random()-.5)*34,vx:Math.cos(a)*v,vy:Math.sin(a)*v,a:1,d:l===0?.022+Math.random()*.03:.03+Math.random()*.03,r:l===0?1+Math.random()*2.2:l===1?5+Math.random()*13:3+Math.random()*7,c:kinds[l][(Math.random()*kinds[l].length)|0]})}
  if(l===0&&P.length<150)P.push({l:3,x,y,vx:(Math.random()-.5)*1.4,vy:-.5,a:.34,d:.012,r:22+Math.random()*20,c:'#fff'});
  if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(t){const k=Math.min(3,(t-last)/16.7);last=t;F.clearRect(0,0,fx.width,fx.height);
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx*k;p.y+=p.vy*k;p.a-=p.d*k;if(p.l===0)p.vy+=.24*k;if(p.l===3)p.r+=.9*k;if(p.a<=0){P.splice(i,1);continue}
    F.fillStyle=p.c;if(p.l===2){const s=p.r*Math.sin(Math.min(1,p.a)*3.14);F.globalAlpha=1;F.beginPath();F.moveTo(p.x,p.y-s);F.lineTo(p.x+s*.16,p.y-s*.16);F.lineTo(p.x+s,p.y);F.lineTo(p.x+s*.16,p.y+s*.16);F.lineTo(p.x,p.y+s);F.lineTo(p.x-s*.16,p.y+s*.16);F.lineTo(p.x-s,p.y);F.lineTo(p.x-s*.16,p.y-s*.16);F.fill()}
    else if(p.l===3){F.globalAlpha=Math.max(0,p.a);const s=p.r*1.5;F.drawImage(puff,p.x-s,p.y-s,s*2,s*2)}
    else{F.globalAlpha=p.l===1?p.a*.2:p.a;F.beginPath();F.arc(p.x,p.y,p.r,0,7);F.fill()}}
  F.globalAlpha=1;raf=P.length?requestAnimationFrame(tick):0}

let down=false,px=0,py=0,hx=0,hy=0,hold=0;
const at=e=>{const r=stage.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H,e.clientX-r.left,e.clientY-r.top]};
const place=(x,y)=>{ring.style.transform=`translate(${x}px,${y}px)`};
function work(x,y,sx,sy){if(!ready||sweeping||tool>2)return;stroke(tool,px,py,x,y);px=x;py=y;if(!calm)spit(tool,sx,sy,tool===0?7:3);bars();if(1-total[tool]/full[tool]>.8)finish()}
function lift(){down=false;clearInterval(hold);ring.classList.remove('go')}
stage.addEventListener('pointerdown',e=>{if(e.button||!ready||sweeping||tool>2)return;const[x,y,a,b]=at(e);down=true;px=x;py=y;hx=a;hy=b;stage.setPointerCapture(e.pointerId);place(a,b);ring.classList.add('on','go');work(x,y,a,b);
  clearInterval(hold);if(!calm)hold=setInterval(()=>{if(down&&tool<3)spit(tool,hx,hy,2)},60)});
stage.addEventListener('pointermove',e=>{const[x,y,a,b]=at(e);hx=a;hy=b;place(a,b);if(e.pointerType==='mouse')ring.classList.add('on');if(down)work(x,y,a,b)});
stage.addEventListener('pointerup',e=>{lift();if(e.pointerType!=='mouse')ring.classList.remove('on')});
stage.addEventListener('pointercancel',()=>{lift();ring.classList.remove('on')});
stage.addEventListener('pointerleave',()=>ring.classList.remove('on'));

/* take the rest of this coat off in one pass */
function finish(){if(!ready||sweeping||tool>2)return;sweeping=true;lift();const l=tool,end=W*vis+120,t0=performance.now(),D=calm?1:950;let x=-60;tip.textContent=['Blasting the rest.','Laying on the last of the paint.','Bringing up the shine.'][l];
  const go=t=>{const q=Math.min(1,(t-t0)/D),to=-60+(end+60)*q;while(x<to){for(let y=40;y<H;y+=l===2?70:62)stamp(l,x+(y%124?14:0),y);x+=R[l]*.62}
    if(!calm){const s=sw/W;for(let i=0;i<3;i++)spit(l,Math.min(to,W*vis)*s,(230+Math.random()*420)*s,2)}bars();
    if(q<1)requestAnimationFrame(go);else{cx[l].globalCompositeOperation='source-over';cx[l].clearRect(0,0,W*K,H*K);total[l]=0;left[l].fill(0);sweeping=false;setTool(l+1);
      if(l===2&&!calm)for(const[a,b]of[[430,560],[820,560],[1480,370],[870,95],[240,470],[1100,215]])if(a/W<vis)spit(2,a*sw/W,b*sw/W,2)}};
  requestAnimationFrame(go)}
auto.onclick=()=>{if(!ready||sweeping)return;tool>2?reset():finish()};
$$('.tools button').forEach((b,i)=>b.onclick=()=>{if(!ready||sweeping)return;if(tool>2){reset();return}
  if(i===tool)return finish();if(i<tool){tip.textContent='That step is done. '+say[tool];return}
  tip.textContent=tool===0?'Blast the rust off first.':'Paint comes before chrome.'});
measure();let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const v=vis;measure();if(ready&&Math.abs(v-vis)>.02){names.forEach((n,l)=>{const t=document.createElement('canvas');t.width=GX;t.height=GY;const q=t.getContext('2d');q.drawImage(L[l],0,0,GX,GY);const d=q.getImageData(0,0,GX,GY).data;for(let i=0;i<GX*GY;i++)weight[l][i]=d[i*4+3]>60&&(i%GX+.5)/GX<vis?d[i*4+3]/255:0});reset()}},180)});
init().catch(()=>{$('#bench').hidden=true});

/* ---- service list ---- */
const tabs=$$('.joblist button'),pics=$$('.jobpic img');
const pick=i=>{if(tabs[i].getAttribute('aria-selected')==='true')return;pics.forEach(p=>p.classList.remove('was'));const o=pics.findIndex(p=>p.classList.contains('on'));pics[o].classList.remove('on');pics[o].classList.add('was');void pics[i].offsetWidth;pics[i].classList.remove('was');pics[i].classList.add('on');tabs.forEach((t,j)=>{t.setAttribute('aria-selected',j===i);t.tabIndex=j===i?0:-1});$('#jobpic').setAttribute('aria-labelledby','j'+i)};
const arrows=(els,fn)=>els.forEach((b,i)=>b.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const j=(i+d+els.length)%els.length;fn(j);els[j].focus()}));
tabs.forEach((t,i)=>{t.onclick=()=>pick(i);t.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pick(i)})});arrows(tabs,pick);

/* ---- photo shelf and viewer ---- */
const photos=[['driveway','1024/767',.86,'The red convertible in the driveway'],['interior','640/502',1,'Fitting out an interior'],['nose','4/3',.78,'Black primer, front end'],['shell','4/3',.92,'Convertible body shell'],['underside','3/4',1.08,'The underside, with the car on its side'],['floorpan','3/4',.96,'A floor pan, stripped'],['trailer','4/3',.8,'On the trailer'],['pump-before','3/4',1,'An old gas pump in the shop'],['pump','3/4',1,'A red and white gas pump'],['dash','3/4',.9,'Masked off for paint'],['owner','640/499',.94,'With a red convertible at Mecum Auctions'],['quarter','4/3',.82,'Black primer, rear quarter'],['tractor','4/3',.9,'A Farmall tractor'],['panel','4/3',.78,'Rear quarter panel in primer']];
const shelf=$('#shelf');photos.forEach(([f,r,h,c],i)=>{const b=document.createElement('button');b.style.setProperty('--r',r);b.style.setProperty('--h',h);b.setAttribute('aria-label','Open photo: '+c);b.innerHTML=`<img src="assets/${f}.webp" alt="" loading="lazy" draggable="false">`;b.onclick=()=>{if(!moved)show(i,true)};shelf.append(b)});
let sd=false,sx=0,sl=0,moved=false;
shelf.addEventListener('pointerdown',e=>{moved=false;if(e.pointerType!=='mouse')return;sd=true;sx=e.clientX;sl=shelf.scrollLeft});
addEventListener('pointermove',e=>{if(!sd)return;const d=e.clientX-sx;if(Math.abs(d)>5){moved=true;shelf.classList.add('drag')}shelf.scrollLeft=sl-d});
addEventListener('pointerup',()=>{sd=false;shelf.classList.remove('drag');setTimeout(()=>moved=false,0)});
shelf.addEventListener('keydown',e=>{if(e.target!==shelf)return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();shelf.scrollBy({left:d*360,behavior:calm?'auto':'smooth'})}});
const dlg=$('#view'),big=$('img',dlg);let cur=0;
function show(i,open){cur=(i+photos.length)%photos.length;const[f,,,c]=photos[cur];big.src='assets/'+f+'.webp';big.alt=c;$('p',dlg).textContent=c+' ('+(cur+1)+' of '+photos.length+')';if(open)dlg.showModal()}
$('.x').onclick=()=>dlg.close();$('.nx').onclick=()=>show(cur+1);$('.pv').onclick=()=>show(cur-1);
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
let tx=null;big.addEventListener('pointerdown',e=>{tx=e.clientX;e.preventDefault()});dlg.addEventListener('pointerup',e=>{if(tx===null)return;const d=e.clientX-tx;tx=null;if(Math.abs(d)>40)show(cur+(d<0?1:-1))});
dlg.addEventListener('close',()=>shelf.children[cur].focus());

/* ---- barn find ---- */
const pk=$('.pick'),rs=$$('.pick button'),an=$$('.ans p');let want=0;
const choose=i=>{want=i;pk.classList.toggle('b',i===1);rs.forEach((r,j)=>{r.setAttribute('aria-checked',j===i);r.tabIndex=j===i?0:-1});an.forEach((p,j)=>p.classList.toggle('on',j===i))};
rs.forEach((r,i)=>r.onclick=()=>choose(i));arrows(rs,choose);
const form=$('#form');
$('#barnwrite').onclick=()=>{form.s.value=want?'A vehicle I want out of my way':'A vehicle I want restored';form.m.value=want?'I have an old vehicle I’m not interested in restoring. It’s a ':'I have an old vehicle I may want restored. It’s a ';setTimeout(()=>form.n.focus({preventScroll:true}),calm?0:700)};

/* ---- chrome wheel ---- */
const wc=$('#wheel'),w=wc.getContext('2d'),spin=$('#spin');let wi=null,ang=0,vel=0,wr=0,lt=0;
const cols=[['Chrome',null,'#c9ced3'],['Gold','#e0a21c','#e0a21c'],['Copper','#d8683a','#d8683a'],['Red','#e0162c','#e0162c'],['Blue','#1f6fe0','#1f6fe0'],['Green','#1ea35a','#1ea35a'],['Purple','#7b3fd0','#7b3fd0']];
function tint(c){if(!wi)return;w.globalCompositeOperation='source-over';w.clearRect(0,0,1000,1000);w.drawImage(wi,0,0);if(c){w.globalCompositeOperation='color';w.fillStyle=c;w.fillRect(0,0,1000,1000);w.globalCompositeOperation='soft-light';w.globalAlpha=.5;w.fillRect(0,0,1000,1000);w.globalAlpha=1;w.globalCompositeOperation='destination-in';w.drawImage(wi,0,0)}}
const turn=()=>{wc.style.transform=`rotate(${ang}deg)`};
function coast(t){const k=Math.min(3,(t-lt)/16.7);lt=t;ang+=vel*k;vel*=Math.pow(.972,k);turn();if(Math.abs(vel)>.03)wr=requestAnimationFrame(coast);else{wr=0;spin.setAttribute('aria-valuenow',Math.round(((ang%360)+360)%360))}}
const push=v=>{vel=v;if(calm){ang+=v*6;turn();return}if(!wr){lt=performance.now();wr=requestAnimationFrame(coast)}};
let gr=false,ga=0,gt=0;const angle=e=>{const r=spin.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*57.2958};
spin.addEventListener('pointerdown',e=>{gr=true;ga=angle(e);gt=performance.now();vel=0;cancelAnimationFrame(wr);wr=0;spin.setPointerCapture(e.pointerId)});
spin.addEventListener('pointermove',e=>{if(!gr)return;const a=angle(e);let d=a-ga;if(d>180)d-=360;if(d<-180)d+=360;ga=a;const n=performance.now();ang+=d;vel=vel*.5+d/Math.max(8,n-gt)*16.7*.5;gt=n;turn()});
const letgo=()=>{if(!gr)return;gr=false;if(performance.now()-gt>90)vel=0;push(Math.max(-26,Math.min(26,vel)))};spin.addEventListener('pointerup',letgo);spin.addEventListener('pointercancel',letgo);
spin.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();push(d*7)}});
const swb=cols.map(([n,c,s],i)=>{const b=document.createElement('button');b.setAttribute('role','radio');b.setAttribute('aria-label',n);b.title=n;b.style.setProperty('--c',s);b.setAttribute('aria-checked',i===0);b.tabIndex=i?-1:0;$('#sw').append(b);return b});
const paint=i=>{swb.forEach((b,j)=>{b.setAttribute('aria-checked',j===i);b.tabIndex=j===i?0:-1});tint(cols[i][1]);push(9)};
swb.forEach((b,i)=>b.onclick=()=>paint(i));arrows(swb,paint);
new IntersectionObserver((en,o)=>{if(en[0].isIntersecting){o.disconnect();load('assets/wheel.webp').then(i=>{wi=i;tint(null)})}},{rootMargin:'900px'}).observe(spin);
new IntersectionObserver((en,o)=>{if(en[0].isIntersecting&&!calm){o.disconnect();push(11)}},{threshold:.45}).observe(spin);

/* ---- form: preview only ---- */
form.addEventListener('submit',e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Backyard Customs at 252-717-4018.'});
const bar=$('.bar');new IntersectionObserver(en=>bar.classList.toggle('show',!en[0].isIntersecting)).observe($('.booth'));
})();
