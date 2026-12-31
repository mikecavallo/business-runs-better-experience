(()=>{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const bg=$('.burger'),mn=$('#menu'),mt=o=>{bg.setAttribute('aria-expanded',o);mn.classList.toggle('open',o)};bg.addEventListener('click',()=>mt(bg.getAttribute('aria-expanded')!='true'));mn.addEventListener('click',()=>mt(false));addEventListener('keydown',e=>{if(e.key=='Escape')mt(false)});

/* ---------- English / Español ---------- */
let L='en';const T={en:{prev:'Previous page',pb:'Previous photo',pn:'Next photo',said:'This is a design preview. Please contact Robelo Photography at (919) 696-3289.',open:'Open the album',next:'Turn the page',again:'Start again'},es:{prev:'Página anterior',pb:'Foto anterior',pn:'Foto siguiente',said:'Esta es una muestra de diseño. Comunícate con Robelo Photography al (919) 696-3289.',open:'Abre el álbum',next:'Pasa la página',again:'Volver al inicio'}};
function lang(l){L=l;document.documentElement.lang=l;$$('[data-en]').forEach(e=>e.textContent=e.dataset[l]);$$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==l));$$('.slide button').forEach((b,i)=>b.setAttribute('aria-label',T[l][i?'pn':'pb']));label();if($('.said').textContent)$('.said').textContent=T[l].said}
$$('.lang button').forEach(b=>b.addEventListener('click',()=>lang(b.dataset.l)));

/* ---------- the album ----------
   units: one page is 1 wide and 1.25 high; the drawing of the table is 5.8 x 3.2625, spine in the middle */
const desk=$('.desk'),cv=$('canvas',desk),c=cv.getContext('2d'),shut=$('.shut'),open=$('.open'),nx=$('.next'),pv=$('.prev'),nl=$('span',nx),wh=$('.where'),PH=1.25;
// each entry is a spread: left page, right page. Two names on a page sit one above the other.
const wide=[[['marble'],['bridge']],[['veil2','veil3'],['fountain']],[['embrace'],['steps','redbridge']],[['veil1','veil4'],['gazebo']],[['sunset'],['truck','path']]];
const slim=[[null,['bridge']],[null,['marble']],[null,['veil3','veil2']],[null,['fountain']],[null,['steps','redbridge']],[null,['embrace']],[null,['veil1','veil4']],[null,['sunset']]];
let B=wide,ph=null,W,H,k,ox,oy,dpr,at=-1,leaf=null,run=false,last=0;
const IM={},PG=new Map();
const img=n=>{if(IM[n])return IM[n];const i=IM[n]=new Image;i.onload=()=>{(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>{i.ok=true;PG.clear();draw()})};i.src='assets/'+n+'.webp';return i};
const logo=img('logo');
const near=()=>{for(const j of [at,at+1,at+2,at-1])if(B[j])B[j].forEach(p=>p&&p.forEach(img))};
function sheet(w,h){const a=document.createElement('canvas');a.width=Math.max(1,Math.round(w*k*dpr));a.height=Math.round(h*k*dpr);const x=a.getContext('2d');x.scale(k*dpr,k*dpr);return[a,x]}
function page(j,s){const id=j+':'+s;if(PG.has(id))return PG.get(id);const[a,x]=sheet(1,PH);
 const g=x.createLinearGradient(0,0,1,PH);g.addColorStop(0,'#fbf7f0');g.addColorStop(1,'#e9e2d7');x.fillStyle=g;x.fillRect(0,0,1,PH);
 const p=B[j]&&B[j][s];if(p){const n=p.length,m=.05,gap=.035,hh=(PH-2*m-(n-1)*gap)/n;x.imageSmoothingQuality='high';
  // whole photographs, never cropped
  const sz=p.map(q=>{const i=img(q);if(!i.ok)return null;const f=Math.min((1-2*m)/i.naturalWidth,hh/i.naturalHeight);return[i,i.naturalWidth*f,i.naturalHeight*f]});
  const tot=sz.reduce((t,z)=>t+(z?z[2]:hh),0)+(n-1)*gap;let y=(PH-tot)/2;for(const z of sz){if(z)x.drawImage(z[0],(1-z[1])/2,y,z[1],z[2]);y+=(z?z[2]:hh)+gap}}
 // the paper dips towards the spine
 const sp=s?0:1,d=x.createLinearGradient(sp,0,s?.16:.84,0);d.addColorStop(0,'rgba(30,16,10,.42)');d.addColorStop(.18,'rgba(30,16,10,.16)');d.addColorStop(1,'rgba(30,16,10,0)');x.fillStyle=d;x.fillRect(0,0,1,PH);
 PG.set(id,a);return a}
const CB=.04;
function cover(){if(PG.has('cover'))return PG.get('cover');const[a,x]=sheet(1+CB,PH+2*CB);
 if(shut.naturalWidth){const u=shut.naturalWidth/5.8;x.drawImage(shut,2.9*u,(1.63125-PH/2-CB)*u,(1+CB)*u,(PH+2*CB)*u,0,0,1+CB,PH+2*CB)}else{x.fillStyle='#6b141b';x.fillRect(0,0,2,2)}
 if(logo.ok){const w=.56,h=w*logo.naturalHeight/logo.naturalWidth,l=(1+CB-w)/2,t=(PH+2*CB-h)/2;x.globalAlpha=.55;x.filter='none';x.drawImage(logo,l,t,w,h);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(logo,l,t,w,h)}
 PG.set('cover',a);return a}
function inside(){if(PG.has('in'))return PG.get('in');const[a,x]=sheet(1+CB,PH+2*CB);x.fillStyle='#5c1118';x.fillRect(0,0,2,2);x.drawImage(page(0,0),CB,CB,1,PH);PG.set('in',a);return a}
function put(a,x,y,w,h){c.drawImage(a,ox+x*k,oy+y*k,w*k,h*k)}
/* one leaf in the air: a bent strip from the spine outwards, seen from above */
function fly(front,back,t,w,h,stiff){const th=Math.PI*t,lift=Math.sin(th),N=stiff?140:130,bend=stiff?0:leaf.b*lift;let x=0,z=0,px=0,pz=0;const ds=w/N;
 // shadow on the pages underneath
 const ex=w*Math.cos(th),r=Math.max(.02,Math.abs(ex)+lift*.42);if(lift>.01){const right=ex>0,g=c.createLinearGradient(ox,0,ox+(right?1:-1)*r*k,0);g.addColorStop(0,`rgba(15,6,4,${.55*lift})`);g.addColorStop(.7,`rgba(15,6,4,${.28*lift})`);g.addColorStop(1,'rgba(15,6,4,0)');c.fillStyle=g;c.fillRect(right?ox:ox-r*k,oy-h/2*k,r*k,h*k);
  const g2=c.createLinearGradient(ox,0,ox+(right?-1:1)*.3*k,0);g2.addColorStop(0,`rgba(15,6,4,${.35*lift})`);g2.addColorStop(1,'rgba(15,6,4,0)');c.fillStyle=g2;c.fillRect(right?ox-.3*k:ox,oy-h/2*k,.3*k,h*k)}
 const per=q=>1/(1-q*.24);
 for(let i=0;i<N;i++){const s=(i+.5)/N,a=cl(th+bend*(s*1.7-.55),0,Math.PI);px=x;pz=z;x+=Math.cos(a)*ds;z+=Math.sin(a)*ds;const p0=per(pz),p1=per(z),X0=ox+px*k*p0,X1=ox+x*k*p1,f=X1>=X0,src=f?front:back,sw=src.width/N,sx=f?i*sw:(N-1-i)*sw,hh=h*k*(p0+p1)/2,l=Math.min(X0,X1),ww=Math.abs(X1-X0);if(ww<.05)continue;
  c.drawImage(src,sx,0,sw,src.height,l-.35,oy-hh/2,ww+.5,hh);
  // light comes from the upper left
  const lit=f?Math.cos(a-.25):-Math.cos(a+.35),d=cl(.62*(1-Math.max(0,lit)),0,.6);if(d>.01){c.fillStyle=`rgba(24,10,6,${d})`;c.fillRect(l-.35,oy-hh/2,ww+.7,hh)}
  const hot=Math.exp(-(((a-(f?.55:2.45))/.2)**2))*.16*lift;if(hot>.01){c.fillStyle=`rgba(255,240,220,${hot})`;c.fillRect(l-.35,oy-hh/2,ww+.7,hh)}
  if(i==N-1){const hw=stiff?.014:.006;c.fillStyle=stiff?'#3f0b10':'#cfc6b8';c.fillRect(X1-hw*k*Math.abs(Math.sin(a))/2-.5,oy-hh/2,hw*k*Math.abs(Math.sin(a))+1,hh)}}}
function draw(){if(!W)return;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);c.imageSmoothingQuality='high';
 const opening=leaf&&leaf.j<0,closed=at<0&&!leaf;shut.classList.toggle('on',closed);open.classList.toggle('on',!closed);
 if(closed){put(cover(),0,-PH/2-CB,1+CB,PH+2*CB);return}
 if(leaf){const j=leaf.j;
  if(opening){if(shut.naturalWidth){const u=shut.naturalWidth/5.8;c.drawImage(shut,1.8*u,0,1.1*u,shut.naturalHeight,ox-1.1*k,oy-1.63125*k,1.1*k,3.2625*k)}}
  else if(B[j][0])put(page(j,0),-1,-PH/2,1,PH);else blank();
  put(page(j+1,1),0,-PH/2,1,PH);
  if(opening)fly(cover(),inside(),leaf.t,1+CB,PH+2*CB,true);else fly(page(j,1),page(j+1,0),leaf.t,1,PH)}
 else{if(B[at][0])put(page(at,0),-1,-PH/2,1,PH);else blank();put(page(at,1),0,-PH/2,1,PH)}}
function blank(){put(page(at<0?0:at,0),-1,-PH/2,1,PH)}
function label(){const end=at>=B.length-1;nl.textContent=T[L][at<0?'open':end?'again':'next'];pv.disabled=at<=0;pv.setAttribute('aria-label',T[L].prev);wh.textContent=at<0?'':`${at+1} / ${B.length}`}
function step(n){const dt=cl((n-last)/50)*.05;last=n;let more=false;
 if(leaf&&!leaf.held){const g=leaf.to,d=g-leaf.t;leaf.v+=(d*46-leaf.v*11.5)*dt;leaf.v=cl(leaf.v,-2.6,2.6);leaf.t+=leaf.v*dt;leaf.b+=((-leaf.v*.55)-leaf.b)*(1-Math.exp(-dt/.09));
  if((g==1&&leaf.t>=.996)||(g==0&&leaf.t<=.004)){at=g?leaf.j+1:leaf.j;leaf=null;near();label();if(queue){const q=queue;queue=0;go(q)}}else more=true}
 else if(leaf){leaf.t+=(leaf.aim-leaf.t)*(1-Math.exp(-dt/.045));leaf.b+=((leaf.t-leaf.aim)*3.2-leaf.b)*(1-Math.exp(-dt/.06));more=true}
 draw();if(more||leaf)requestAnimationFrame(step);else run=false}
const kick=()=>{if(!run){run=true;last=performance.now();requestAnimationFrame(step)}};
let queue=0;
function go(d){if(d>0&&at>=B.length-1&&!leaf){at=0;near();label();draw();return}if(leaf){if(!leaf.held)queue=d;return}if(d<0&&at<=0)return;if(still){at+=d;near();label();draw();return}
 leaf=d>0?{j:at,t:0,to:1,v:.5,b:0}:{j:at-1,t:1,to:0,v:-.5,b:0};kick()}
nx.addEventListener('click',()=>go(1));pv.addEventListener('click',()=>go(-1));
let g=null;
cv.addEventListener('pointerdown',e=>{if(e.button)return;g={x:e.clientX,y:e.clientY,t:performance.now(),m:false,lx:e.clientX,lt:e.timeStamp,v:0};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!g)return;const dx=e.clientX-g.x,n=e.timeStamp;if(!g.m){if(Math.abs(dx)<7)return;g.m=true;g.x=e.clientX;
   if(leaf){leaf.held=true;leaf.aim=leaf.t;g.t0=leaf.t}else{const d=dx<0?1:-1;if(still||(d>0&&at>=B.length-1)||(d<0&&at<=0)){g.no=true;return}leaf={j:d>0?at:at-1,t:d>0?0:1,v:0,b:0,held:true};leaf.aim=g.t0=leaf.t}cv.classList.add('drag');kick()}
  if(g.no||!leaf)return;
  // the edge of the page stays under the pointer
  const w=ph?W*.85:k*2;leaf.aim=cl(g.t0+(g.x-e.clientX)/w,0,1);if(n-g.lt>8){g.v=(g.lx-e.clientX)/w/((n-g.lt)/1000);g.lx=e.clientX;g.lt=n}});
function end(e){if(!g)return;const q=g;g=null;cv.classList.remove('drag');if(q.m){if(q.no){if(still)go(e.clientX<q.x?1:-1);return}if(leaf&&leaf.held){const v=e.timeStamp-q.lt>110?0:q.v;leaf.held=false;leaf.v=cl(v,-2.6,2.6);const f=q.t0<.5;leaf.to=Math.abs(v)>(ph?.32:.55)?(v>0?1:0):(f?leaf.aim>.28:leaf.aim>.72)?1:0;kick()}}
  else if(e.type=='pointerup'&&performance.now()-q.t<500){const x=e.clientX-desk.getBoundingClientRect().left,y=e.clientY-desk.getBoundingClientRect().top;if(Math.abs(y-oy)<.7*k&&(ph||Math.abs(x-ox)<1.1*k))go(ph?(x<W*.25?-1:1):x<ox&&at>=0?-1:1)}}
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,end));
desk.addEventListener('keydown',e=>{if(e.key=='ArrowRight'){e.preventDefault();go(1)}if(e.key=='ArrowLeft'){e.preventDefault();go(-1)}});
function size(){const p=matchMedia('(max-width:760px)').matches;if(p!==ph){ph=p;B=p?slim:wide;if(leaf)leaf=null;at=Math.min(at,B.length-1);near()}
 W=desk.clientWidth;H=desk.clientHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 const top=$('h1',desk).offsetTop+$('h1',desk).offsetHeight+(ph?18:26),bot=ph?82:92,room=H-top-bot;
 k=ph?Math.min(W-44,room/1.33):Math.min(room/1.33,W*(W<1100?.45:.36));oy=top+room/2;ox=ph?(W-k)/2-2:W/2;
 PG.clear();[shut,open].forEach(i=>{const s=k*5.8/3200;i.style.width='3200px';i.style.transform=`translate(${ox-2.9*k}px,${oy-1.63125*k}px) scale(${s})`});
 desk.style.setProperty('--k',k+'px');if(!leaf||!run)draw();label()}
[shut,open].forEach(i=>i.complete?0:i.addEventListener('load',()=>{PG.clear();draw()}));
window.__a=()=>({at,t:leaf&&leaf.t,n:B.length});
new ResizeObserver(size).observe(desk);size();document.fonts&&document.fonts.ready.then(size);
if(still){at=0;near();label();draw()}
else{const first=Promise.all((B[0][0]||[]).concat(B[0][1]).map(n=>new Promise(r=>{const i=img(n);i.ok?r():(i.addEventListener('load',()=>setTimeout(r,60)),i.addEventListener('error',r))})));first.then(()=>setTimeout(()=>{if(at<0&&!leaf)go(1)},1100))}

const st=$('.strip'),sb=$$('.slide button');
const sl=()=>{sb[0].disabled=st.scrollLeft<4;sb[1].disabled=st.scrollLeft+st.clientWidth>st.scrollWidth-4};
function slide(i){const m=st.scrollLeft+st.clientWidth/2,c=$$('button',st).map(e=>e.offsetLeft+e.offsetWidth/2);
 let t;if(i){t=c.find(x=>x>m+20);if(t===undefined)t=1e6}else{t=c.filter(x=>x<m-20).pop();if(t===undefined)t=0}
 st.scrollTo({left:t-st.clientWidth/2,behavior:still?'auto':'smooth'})}
sb.forEach((b,i)=>b.addEventListener('click',()=>slide(i)));st.addEventListener('scroll',sl,{passive:true});new ResizeObserver(sl).observe(st);

/* ---------- larger view ---------- */
const vw=$('.view'),vi=$('img',vw);$$('.strip button').forEach(b=>b.addEventListener('click',()=>{const i=$('img',b);vi.src=i.src;vi.alt=i.alt;vw.showModal()}));vw.addEventListener('click',()=>vw.close());

$('.form').addEventListener('submit',e=>{e.preventDefault();$('.said').textContent=T[L].said});
})();
