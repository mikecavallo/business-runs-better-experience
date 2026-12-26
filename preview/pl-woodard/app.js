(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- small page things
$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const bg=$('.burger'),nav=$('#menu'),shut=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded','false')};
bg.onclick=()=>bg.setAttribute('aria-expanded',String(nav.classList.toggle('open')));nav.addEventListener('click',shut);addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){shut();bg.focus()}});
$('#form').onsubmit=e=>{e.preventDefault();$('#fn').innerHTML='This is a design preview. Please contact Womble Hardware &amp; P.L. Woodard &amp; Co. at <span>(252) 243-2045</span>.'};
const day=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})).getDay();$$('[data-d]').forEach(d=>d.classList.toggle('today',d.dataset.d.includes(day)));
$('#play').onclick=()=>{const v=document.createElement('video');v.src='assets/service.mp4';v.controls=true;v.playsInline=true;v.setAttribute('aria-label','Store video');$('.film').replaceChildren(v);v.play().catch(()=>{});v.focus()};
const shown=$('#shown'),rows=$$('#goods button');rows.forEach(b=>{const i=new Image;i.loading='lazy';i.alt='';i.src=`assets/${b.dataset.p}.webp`;b.append(i);
 const on=()=>{rows.forEach(r=>r.classList.toggle('on',r===b));shown.src=i.src;if(!RM)shown.animate([{opacity:.25},{opacity:1}],260)};b.addEventListener('pointerenter',on);b.addEventListener('focus',on);b.addEventListener('click',on)});rows[1].classList.add('on');
// ---------- pegboard: each photo hangs from one hook and swings like it
const P=[['p-sprays',520,363,'Shelves of bug sprays'],['p-dogfood',420,560,'A bag of dog food'],['p-exmark',460,613,'An eXmark mower'],['p-taiga',560,373,'A cooler printed with the P.L. Woodard & Company logo'],['p-hats',560,359,'Stacks of straw hats'],['p-keys',360,841,'A rack of key blanks and a key cutter'],['p-chain',620,465,'Spools of chain'],['p-marigold',480,360,'Orange marigolds'],['p-collars',520,390,'Pet collars and leashes'],['p-echo',560,420,'A wall of Echo trimmers'],['p-birdhouse',360,843,'White birdhouses with copper roofs'],['p-tools',560,420,'Long-handled tools on a pegboard wall'],['p-jars',520,363,'Jars of local honey and jelly'],['p-saws',560,338,'Echo chainsaws on display'],['p-horse',460,613,'Bags of Purina horse feed'],['p-door',760,570,'Racks of young plants beside the P.L. Woodard & Co. door'],['p-walker',360,827,'A Walker mower sign'],['p-bins',760,760,'The painted wooden seed bins'],['p-next',224,224,'Next Level super premium pet food']];
const box=$('#box');box.querySelector('button').onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close()};
P.forEach(([n,w,h,a],k)=>{const b=document.createElement('button');b.className='hung';b.innerHTML=`<span><img src="assets/${n}.webp" width="${w}" height="${h}" loading="lazy" alt="${a.replace(/&/g,'&amp;')}"></span>`;const s=b.firstChild;let th=((k*37)%7-3)*.35,v=0,run=0,t0;const rest=th;s.style.transform=`rotate(${th}deg)`;
 const go=t=>{const d=Math.min(.03,(t-t0)/1e3);t0=t;v+=(-(th-rest)*60-v*1.5)*d;th+=v*d;s.style.transform=`rotate(${th.toFixed(3)}deg)`;if(Math.abs(v)>.12||Math.abs(th-rest)>.03)requestAnimationFrame(go);else run=0};
 const kick=x=>{if(RM)return;v+=x;v=Math.max(-46,Math.min(46,v));if(!run){run=1;requestAnimationFrame(t=>{t0=t;go(t)})}};
 b.addEventListener('pointerenter',e=>{const r=b.getBoundingClientRect();kick(e.clientX<r.left+r.width/2?-30:30)});b.addEventListener('focus',()=>kick(24));
 b.onclick=()=>{const i=box.querySelector('img');i.src=`assets/${n}.webp`;i.alt=a;box.showModal()};$('#wall').append(b)});
// ---------- the scale. World units: x right, y away, z up. The renders use the same 25 degree camera, so projection is exact.
const cv=$('#stage'),g=cv.getContext('2d'),hero=$('.hero'),bins=$('.bins'),C=Math.cos(25*Math.PI/180),S=Math.sin(25*Math.PI/180),PZ=3.7,A=.215,RIM=1.5,SX=2.0,SY=0;
const K={corn:{n:92,cap:205,r:.098,len:.32,m:1.15,v:3},pumpkin:{n:66,cap:150,r:.1,len:.38,m:1.5,v:1},pepper:{n:180,cap:460,r:.052,len:.15,m:.3,v:1},lettuce:{n:260,cap:560,r:.04,len:.155,m:.13,v:1}},FULL=330;
if(innerWidth<=900){Object.assign(K.lettuce,{n:180,cap:400,m:.188});Object.assign(K.pepper,{n:130,cap:330,m:.415})} // fewer, same total weight, on phones

const img={},load=n=>new Promise(r=>{const i=new Image;i.onload=()=>i.decode?i.decode().then(r,r):r();i.onerror=r;i.src=`assets/${n}.webp`;img[n]=i});
let lite=false,slow=0,PA=.5,LH=1.34,U=100,ox=0,oy=0,W=0,H=0,D=1,kind='corn',seeds=[],scoop={x:-.55,a:-.12,fill:1,out:1,k:'corn',next:'corn',go:false},want=0,emit=0,hold=false,tilt=0,tiltT=0,tipAt=-1,then=null,need=0,nv=0,run=0,last=0,acc=0,clock=0,ready=false,still=0;
const X=x=>ox+x*U,Y=(y,z)=>oy-(z*C+y*S)*U;
function size(){document.documentElement.style.setProperty('--head',hero.offsetTop+'px');const w=hero.clientWidth,h=hero.clientHeight,m=innerWidth<=900,bh=m?bins.offsetHeight:0,top=m?$('.copy').offsetHeight-6:0;
 if(m){const room=h-bh-top;U=Math.min((room-60)/5.7,w/4.85);PA=.42;LH=1.15;oy=h-bh-Math.max(.62*U,60);ox=w*.43;W=w}else{PA=.5;LH=1.34;U=Math.min(h/7.05,w*(w<1200?.505:.56)/5.75);oy=h-Math.max(1.02*U,96);W=Math.round(Math.min(w,3.0*U+w-0));ox=w-3.25*U-Math.max(0,(w-1500)*.12);W=w}
 H=h;const x0=0;D=Math.min(devicePixelRatio||1,lite?1.25:2);cv.width=Math.round((w-x0)*D);cv.height=Math.round(h*D);cv.style.width=w-x0+'px';cv.style.height=h+'px';const hs=$('.hit').style;hs.left=ox-(m?w:2.4*U)+'px';hs.width=(m?w*2:5.3*U)+'px';hs.top=(m?top:0)+'px';hs.height=oy-(m?top:0)+.1*U+'px';
 hero.style.setProperty('--U',U+'px');hero.style.setProperty('--base',(h-oy)+'px');hero.style.setProperty('--bins',bh+'px');draw()}
function add(){const k=K[kind],j=Math.random;seeds.push({k:kind,c:j()*k.v|0,x:scoop.x+(j()-.3)*.16,y:(j()-.5)*.56,z:scoopZ()-.04-j()*.1,u:1.1+j()*.9,v:(j()-.5)*.7,w:-1.2-j(),yaw:j()*8|0,t:j()*8,sp:(j()-.5)*50+(j()<.5?-12:12),rest:j()<.72?0:j()<.5?1:7,r:k.r,hit:0,zz:0,st:0,ix:0,iy:0,iz:0})}
const scoopZ=()=>PZ+LH;
function step(dt){clock+=dt;const k=K[kind];
 // scoop
 const own=scoop.k===scoop.next,pouring=want>0&&scoop.go;scoop.a+=((pouring?PA:-.12)-scoop.a)*Math.min(1,dt*(pouring?9:5));scoop.out+=((pouring||hold||clock<1?0:1)-scoop.out)*Math.min(1,dt*3);
 if(pouring&&scoop.a>.24){emit+=dt*k.n/1.25;while(emit>1&&want>0){emit--;want--;add();if(!want&&hold&&inPan()<k.cap)want=k.n*.25|0}}
 // the heap drains as it pours, refills once the scoop is level again, and drains out before the next seed goes in
 {const to=!own?0:!full[scoop.k]?0:pouring?want/k.n:1,d=to-scoop.fill;scoop.fill+=Math.sign(d)*Math.min(Math.abs(d),dt*(pouring?2.4:own?1.7:3.2));if(!own&&scoop.fill<=0)scoop.k=scoop.next;if(want>0&&!scoop.go&&own&&scoop.k===kind&&(scoop.fill>.985||RM))scoop.go=true;if(want<=0)scoop.go=false}
 // tipping into the sack
 if(tipAt>=0){const t=clock-tipAt;tiltT=t<1.75?1.3:0;if(t>2.5&&Math.abs(tilt)<.04){tipAt=-1;seeds.forEach(s=>s.st=0);if(then){const f=then;then=null;f()}}}
 tilt+=(tiltT-tilt)*Math.min(1,dt*(tiltT?4.2:6));const ct=Math.cos(tilt),st=Math.sin(tilt),mv=Math.abs(tiltT-tilt)>.01||tilt>.02;
 // integrate
 const G=34,n=seeds.length;let rmax=.04;for(const s of seeds){if(s.st>24&&!mv){s.px=s.x;s.py=s.y;s.pz=s.z;continue}s.w-=G*dt;if(tilt>.35&&s.z<PZ+.4&&s.hit!==2&&s.x>.2){s.u+=(SX-.05-s.x)*22*dt-s.u*2.2*dt;s.v+=(SY-s.y)*16*dt-s.v*3*dt}s.px=s.x;s.py=s.y;s.pz=s.z;s.x+=s.u*dt;s.y+=s.v*dt;s.z+=s.w*dt;s.c1=0;if(s.r>rmax)rmax=s.r}
 // pair contacts through a hash grid
 const q=2*rmax,map=new Map;for(let i=0;i<n;i++){const s=seeds[i],h=(Math.floor(s.x/q)+500)*1e6+(Math.floor(s.y/q)+500)*1e3+Math.floor(s.z/q)+500;s.h=h;const b=map.get(h);b?b.push(i):map.set(h,[i])}
 for(let it=0;it<(lite?2:3);it++){for(let i=0;i<n;i++){const s=seeds[i];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const l=map.get(s.h+a*1e6+b*1e3+c);if(!l)continue;for(const j of l){if(j<=i)continue;const o=seeds[j];if(s.st>24&&o.st>24&&!mv)continue;const dx=s.x-o.x,dy=s.y-o.y,dz=s.z-o.z,R=s.r+o.r,d2=dx*dx+dy*dy+dz*dz;if(d2<R*R&&d2>1e-9){const d=Math.sqrt(d2),e=(R-d)*.42/d;if(!(s.st>24&&!mv)){s.x+=dx*e;s.y+=dy*e;s.z+=dz*e}if(!(o.st>24&&!mv)){o.x-=dx*e;o.y-=dy*e;o.z-=dz*e}s.c1=o.c1=1;if(d<R*.8){s.st=Math.min(s.st,10);o.st=Math.min(o.st,10)}}}}
   // pan
   const zz=s.z-PZ,lx=s.x*ct-zz*st,lz=s.x*st+zz*ct,r=Math.hypot(lx,s.y);if(r<RIM&&s.hit!==2){const hh=A*r*r,nx=-2*A*lx,ny=-2*A*s.y,nl=1/Math.sqrt(nx*nx+ny*ny+1),e=(lz-hh)*nl-s.r;if(e<0&&lz>hh-.32){const a=nx*nl,b=ny*nl,c=nl;s.x-=e*(a*ct+c*st);s.z-=e*(-a*st+c*ct);s.y-=e*b;s.c1=1;s.hit=1;s.nx=a*ct+c*st;s.nz=-a*st+c*ct;s.ny=b}}
   // counter, foot of the scale, wall behind
   if(s.z<s.r&&s.y>-1.28){s.z=s.r;s.c1=1;s.hit=2;s.nx=s.ny=0;s.nz=1}if(s.z<.5){const rr=Math.hypot(s.x,s.y);if(rr<1.2&&rr>.01){s.x*=1.2/rr;s.y*=1.2/rr}if(s.y>.55)s.y=.55}
 }}
 // velocities, bounce, friction, sleep
 for(const s of seeds){if(s.st>24&&!mv)continue;let u=(s.x-s.px)/dt,v=(s.y-s.py)/dt,w=(s.z-s.pz)/dt;if(s.c1){s.tch=1;const hit=s.nz!==undefined?-(s.u*s.nx+s.v*s.ny+s.w*s.nz):0;const f=tilt>.25?.997:s.hit===2?.95:.90;u*=f;v*=f;w*=f;if(hit>2.2&&s.nz!==undefined){const b=hit*.30;u+=s.nx*b+(Math.random()-.5)*b*.7;v+=s.ny*b+(Math.random()-.5)*b*.7;w+=s.nz*b}s.nz=undefined;s.t+=(near(s.t,s.rest)-s.t)*Math.min(1,dt*11)}else s.t+=s.sp*dt*.6;
  if(s.c1){const m=Math.hypot(u,v,w),M=tilt>.2?9:4.2;if(m>M){const z=M/m;u*=z;v*=z;w*=z}if(w>2.4&&tilt<.2)w=2.4}const m=Math.hypot(u,v,w);s.u=u;s.v=v;s.w=w;s.st=s.c1&&m<.34&&!mv?s.st+1:0;if(s.st>24)s.u=s.v=s.w=0;
  if(Math.abs(s.x-SX)<.8&&Math.abs(s.y-SY)<.62&&s.z<1.62&&s.z>.3&&s.hit!==2)s.sack=1;if(s.sack){s.x=Math.max(SX-.62,Math.min(SX+.62,s.x));s.y=Math.max(SY-.4,Math.min(SY+.4,s.y))}}
 seeds=seeds.filter(s=>!(s.sack&&s.z<.95)&&s.z>-2.4);
 const stray=seeds.filter(s=>s.hit===2&&!s.sack);if(stray.length>70){const d=new Set(stray.slice(0,stray.length-70));seeds=seeds.filter(s=>!d.has(s))}
 // spring dial: follows the weight actually lying in the pan
 let load_=0;if(tilt<.3)for(const s of seeds)if(s.tch&&s.hit!==2&&!s.sack&&s.z>PZ-.1&&Math.hypot(s.x,s.y)<RIM)load_+=K[s.k].m;const tgt=Math.min(.94,load_/FULL);nv+=((tgt-need)*95-nv*8.2)*dt;need+=nv*dt;if(need<-.012){need=-.012;nv=Math.abs(nv)*.3}}
const near=(t,r)=>Math.round((t-r)/8)*8+r,inPan=()=>seeds.reduce((a,s)=>a+(s.hit!==2&&!s.sack),0);
function seed(s,dz){const im=img[`seed-${s.k}-${s.c}`];if(!im||!im.width)return;const M=im.width/8,k=K[s.k],w=k.len*U/.88*1.2,ti=((Math.round(s.t)%8)+8)%8;g.drawImage(im,s.yaw*M,ti*M,M,M,X(s.x)-w/2,Y(s.y,s.z+(dz||0))-w/2,w,w)}
const pic=(n,x0,sy1,wu,hu,x=0,z=0)=>{const i=img[n];if(i&&i.width)g.drawImage(i,X(x+x0),Y(0,z)-sy1*U,wu*U,hu*U)};
function draw(){if(!ready)return;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,cv.width,cv.height);const dz=-.14*Math.max(0,need);
 const st=[],pan=[],fr=[],sk=[];for(const s of seeds)(s.sack?sk:s.hit===2||(s.z<PZ-.3&&!(tilt>.2))?(s.y>0&&s.z<PZ?st:fr):pan).push(s);const f=(a,b)=>b.y-a.y||a.z-b.z,f2=(a,b)=>(b.y*C-b.z*S)-(a.y*C-a.z*S);st.sort(f2);pan.sort(f2);fr.sort(f2);
 st.forEach(s=>seed(s));pic('scale',-1.9,3.6,3.8,4.8);needle();
 pic('sack',-1.5,2.2,3.2,3.2,SX);sk.forEach(s=>seed(s));pic('sackfront',-1.5,2.2,3.2,3.2,SX);
 g.save();const cx=X(0),cy=Y(0,PZ+dz);g.translate(cx,cy);g.rotate(tilt);g.translate(-cx,-cy);pic('pan',-1.8,4.8,3.6,2.6,0,dz);g.restore();
 pan.forEach(s=>seed(s,dz));
 g.save();g.translate(cx,cy);g.rotate(tilt);g.translate(-cx,-cy);if(tilt<.5)pic('panfront',-1.8,4.8,3.6,2.6,0,dz);g.restore();
 fr.forEach(s=>seed(s));tin()}
function needle(){const x=X(0),y=oy-(1.78*C-.6*S)*U,a=need*Math.PI*2,r=.80*U;g.save();g.translate(x,y);g.rotate(a);
 g.save();g.shadowColor='#0008';g.shadowBlur=.05*U*D;g.shadowOffsetX=.03*U*D;g.shadowOffsetY=.05*U*D;g.fillStyle='#17130f';g.beginPath();g.moveTo(-.028*U,.0);g.lineTo(-.012*U,-r);g.lineTo(.012*U,-r);g.lineTo(.028*U,0);g.lineTo(.045*U,.26*U);g.lineTo(-.045*U,.26*U);g.fill();g.restore();
 const q=g.createRadialGradient(-.03*U,-.03*U,0,0,0,.1*U);q.addColorStop(0,'#fff0c0');q.addColorStop(.5,'#c98d2c');q.addColorStop(1,'#6b4510');g.fillStyle=q;g.beginPath();g.arc(0,0,.085*U,0,7);g.fill();g.restore()}
// four renders of one settled heap, each a subset of the one before, so fading between them only ever removes or adds seed
const full={},LV=[1,.75,.5,.25,0],need_=k=>{if(full[k]===undefined){full[k]=false;Promise.all([0,1,2,3].map(l=>load(`load-${k}-${l}`)).concat([...Array(K[k].v)].map((_,c)=>load(`seed-${k}-${c}`)))).then(()=>{full[k]=true;wake()})}};
function tin(){const i=img.scoop;if(!i||!i.width)return;const x=X(scoop.x-.12*scoop.out),y=Y(0,scoopZ()+.02)-scoop.out*.05*U;g.save();g.translate(x,y);g.rotate(scoop.a);g.scale(.82,.82);g.drawImage(i,-3*U,-.9*U,3.4*U,1.8*U);
 const f=Math.max(0,Math.min(1,scoop.fill));if(f>0&&full[scoop.k]){let l=0;while(l<3&&f<=LV[l+1])l++;const p=(f-LV[l+1])/(LV[l]-LV[l+1]),q=n=>{const h=img[`load-${scoop.k}-${n}`];if(h&&h.width)g.drawImage(h,-1.9*U,-.8*U,2*U,1.35*U)};if(l<3)q(l+1);g.globalAlpha=p;q(l);g.globalAlpha=1}g.restore()}
function loop(t){if(!run)return;if(!lite&&t-last>26&&t-last<400&&clock>.3){if(++slow>14){lite=true;size()}}else if(slow>0)slow-=.25;acc+=Math.min(.05,(t-last)/1e3);last=t;let c=0;const h=1/120;while(acc>=h&&c<7){step(h);acc-=h;c++}if(c===7)acc=0;draw();const busy=want>0||hold||tipAt>=0||tilt>.02||Math.abs(nv)>.002||scoop.fill<1||scoop.out<.98||seeds.some(s=>s.st<=24);still=busy?0:still+1;if(still>20||(clock>quiet&&want<=0&&!hold&&tipAt<0)){run=0;return}requestAnimationFrame(loop)}
let quiet=0;function wake(){quiet=clock+9;still=0;if(RM){let n=0;while(n++<1500){step(1/120);if(want<=0&&tipAt<0&&scoop.k===scoop.next&&n>500&&!seeds.some(s=>s.st<=24))break}if(full[scoop.k])scoop.fill=1;draw();return}if(!run&&ready&&seen){run=1;acc=0;last=performance.now();requestAnimationFrame(loop)}}
let seen=true;const NM={corn:'Corn',pumpkin:'Pumpkin',pepper:'Pepper',lettuce:'Lettuce'};
function pour(){if(!ready)return;const k=K[kind];if(tipAt>=0){if(!then)then=pour;return}if(want>0)return;if(inPan()+k.n>k.cap){tip(pour);return}want=k.n;scoop.next=kind;emit=0;$('#say').textContent=NM[kind]+' seed poured into the pan.';wake()}
function tip(f){if(!ready)return;if(tipAt>=0){if(f)then=f;return}want=0;hold=false;if(!inPan()){if(f)f();return}then=f||null;tipAt=clock;seeds.forEach(s=>s.st=0);$('#say').textContent='Pan emptied. The needle returns to zero.';wake()}
function pick(k){$$('.bins button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===k)));if(k===kind&&tipAt<0){pour();return}want=0;scoop.next=k;need_(k);tip(()=>{kind=k;pour()})}
$$('.bins button').forEach(b=>b.onclick=()=>pick(b.dataset.k));$('#pour').onclick=pour;$('#tip').onclick=()=>tip();
// hold and drag the scoop to pour where you like; pour off the edge and it spills
const ht=$('.hit'),lip=e=>{const r=cv.getBoundingClientRect();scoop.x=Math.max(-1.5,Math.min(1.35,(e.clientX-r.left-ox)/U))};
ht.addEventListener('pointerdown',e=>{if(e.button)return;lip(e);pour();hold=want>0;try{ht.setPointerCapture(e.pointerId)}catch(_){}});
ht.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch'&&hold){lip(e);wake()}});['pointerup','pointercancel'].forEach(n=>ht.addEventListener(n,()=>{hold=false}));
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){if(want>0||tipAt>=0||seeds.some(s=>s.st<=24))wake()}else run=0}).observe(hero);
addEventListener('resize',size);
scoop.fill=0;Promise.all(['scale','pan','panfront','sack','sackfront','scoop'].map(load)).then(()=>{ready=true;size();need_('corn');const go=()=>{if(!full.corn){setTimeout(go,60);return}if(!seeds.length&&want<=0)setTimeout(pour,RM?0:450);['pumpkin','pepper','lettuce'].forEach(need_)};go()});
if(document.fonts)document.fonts.ready.then(size);size();
window.__s=()=>({n:seeds.length,pan:inPan(),need:+need.toFixed(3),run,lite,tilt:+tilt.toFixed(2),fill:+scoop.fill.toFixed(2),sk:scoop.k,stray:seeds.filter(s=>s.hit===2).length,U,kind});
})();
