const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const menu=$('#menu'),nav=$('#nav'),setM=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setM(menu.getAttribute('aria-expanded')!=='true');nav.onclick=e=>{if(e.target.closest('a'))setM(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setM(false);menu.focus()}});
/* name, width and height of each picture in meters, words for the form */
const K={car:['Car',4.55,1.55,'a car'],bike:['Motorcycle',2.3,1.3,'a motorcycle'],boat:['Boat',6,2.65,'a boat'],camper:['Camper',6.1,2.85,'a camper'],tractor:['Tractor',3.25,2.8,'a tractor'],lift:['Boom lift',6.75,2.95,'a boom lift'],wrecker:['Tow truck',6.2,2.35,'a tow truck']};
const I={};for(const k of['cab','wheel',...Object.keys(K)]){I[k]=new Image;I[k].src=`assets/${k}.webp`}
const ok=i=>i.complete&&i.naturalWidth,box=$('#rig'),cv=$('#cv'),picks=$('#picks'),DECK=1.14,GAP=.3,CAB=3.7;
let c=cv.getContext('2d'),W,H,D,RY,TOP,load=[],gone=[],L=5.5,s=60,cam=0,dip=0,dv=0,v=0,goV=0,dist=0,on=false,last=0,vis=true,pan=0,flash=0,follow=null;
for(const k in K){const b=document.createElement('button');b.innerHTML=`<img src="assets/${k}.webp" alt="" width="90" height="44">${K[k][0]}`;b.setAttribute('aria-pressed',false);b.onclick=()=>toggle(k);K[k].b=b;picks.append(b)}
const len=()=>Math.max(5.5,load.reduce((a,o)=>a+K[o.k][1]+GAP,GAP)+.35);
function slots(){let x=3.45;for(const o of load){o.tx=x;if(o.x===null)o.x=x;x+=K[o.k][1]+GAP}}
function toggle(k){const i=load.findIndex(o=>o.k===k);follow=null;if(i>=0){const o=load.splice(i,1)[0];o.v=0;if(!still)gone.push(o)}else{const o={k,z:still?0:3.4,v:0,x:null,hit:false};load.push(o);follow=o}slots();pan=0;K[k].b.setAttribute('aria-pressed',i<0);if(still)settle();else run()}
function want(){const total=CAB+len(),ph=W<=820,base=Math.min(ph?96:128,(RY-TOP)/4.25),fit=W*(ph?.94:.92)/total;return Math.max(Math.min(base,ph?46:52),Math.min(base,fit))}
function view(z){const total=(CAB+L)*z;if(total<=W*.97)return(W-total)/2;let x=W*.03;if(follow)x=Math.min(x,W*.96-(follow.tx+K[follow.k][1])*z);return Math.max(W*.95-total,Math.min(W*.03,x+pan))}
function lay(){W=box.clientWidth;H=box.clientHeight;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;const t=$('.tray'),y=$('.say');RY=t.offsetTop-Math.max(20,Math.min(54,H*.055));TOP=y.offsetTop+y.offsetHeight;settle()}
function settle(){L=len();slots();for(const o of load){o.x=o.tx;if(still)o.z=0}s=want();cam=view(s);draw();if(!still)run()}
function step(dt){L+=(len()-L)*Math.min(1,dt*6);s+=(want()-s)*Math.min(1,dt*5);cam+=(view(s)-cam)*Math.min(1,dt*7);
 for(const o of load){o.x+=(o.tx-o.x)*Math.min(1,dt*7);if(o.z>0||o.v){o.v-=17*dt;o.z+=o.v*dt;if(o.z<=0){o.z=0;const u=Math.abs(o.v);if(u>.9){dv-=Math.min(1.7,u*.19);o.v=u*.24}else o.v=0}}}
 gone=gone.filter(o=>{o.v+=14*dt;o.z+=o.v*dt;return o.z<9});
 dv+=(-dip*170-dv*8)*dt;dip+=dv*dt;v+=(goV-v)*Math.min(1,dt*1.3);dist+=v*dt;flash+=dt}
const calm=()=>!goV&&v<.02&&Math.abs(dip)<.002&&Math.abs(dv)<.02&&!gone.length&&Math.abs(L-len())<.01&&Math.abs(s-want())<.05&&Math.abs(cam-view(s))<.5&&load.every(o=>!o.z&&!o.v&&Math.abs(o.x-o.tx)<.01);
function run(){if(!on&&vis){on=true;last=performance.now();requestAnimationFrame(tick)}}
function tick(q){const dt=Math.max(0,Math.min(.04,(q-last)/1000));last=q;step(dt/2);step(dt/2);if(!vis||calm()){on=false;v=goV}draw();if(on)requestAnimationFrame(tick)}
const rnd=i=>{const x=Math.sin(i*127.1+3.3)*43758.5;return x-Math.floor(x)};
function trees(par,h0,col,gap){c.fillStyle=col;const off=-dist*s*par,n0=Math.floor(off/gap)-1,n=Math.ceil(W/gap)+3;for(let i=n0;i<n0+n;i++){const x=i*gap-off+rnd(i)*gap*.6,h=h0*(.62+rnd(i+9)*.5),w=h*.3;c.fillRect(x-h*.014,RY-h*.8,h*.028,h*.8);c.beginPath();for(let k=0;k<5;k++){const y=RY-h+h*k*.105,a=w*(.3+k*.17);c.moveTo(x,y-h*.05);c.lineTo(x+a,y+h*.13);c.lineTo(x-a,y+h*.13)}c.fill()}}
function wheelAt(x,y){const r=.52*s;c.save();c.translate(x,y);c.rotate(-dist/.5);if(ok(I.wheel))c.drawImage(I.wheel,-r,-r,r*2,r*2);else{c.fillStyle='#15170f';c.beginPath();c.arc(0,0,r,0,7);c.fill()}c.restore()}
function draw(){if(!W)return;c.setTransform(D,0,0,D,0,0);c.fillStyle='#f8da2c';c.fillRect(0,0,W,H);const room=RY-TOP;trees(.16,room*.74,'#efcb17',Math.max(70,room*.24));trees(.36,room*.46,'#dfb70c',Math.max(80,room*.3));
 c.fillStyle='#5fa03f';c.fillRect(0,RY-Math.max(6,room*.035),W,room);c.fillStyle='#22241c';c.fillRect(0,RY-3,W,H);c.fillStyle='#f4f4ec';c.fillRect(0,RY,W,2);
 truck(RY+Math.max(8,H*.013));
 /* road marks */
 c.fillStyle='#f8da2c';const p=4.2*s,o=(dist*s)%p,ry=RY+(($('.tray').offsetTop-RY)*.62|0);for(let x=o-p;x<W;x+=p)c.fillRect(x,ry,1.9*s,4)}
function truck(by){const d=dip*s*.5,X=m=>cam+m*s,Z=m=>by-m*s-d;
 c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(X((CAB+L)/2-.1),by+1,(CAB+L)*s/2,.09*s,0,0,7);c.fill();
 const sprite=o=>{const w=K[o.k][1]*s,h=K[o.k][2]*s;if(ok(I[o.k]))c.drawImage(I[o.k],X(o.x),Z(DECK+o.z)-h+1,w,h)};gone.forEach(sprite);load.forEach(sprite);
 /* bed */
 const a=X(3.3),e=X(3.3+L),t=Z(DECK),h=.23*s;c.fillStyle='#0f110c';c.fillRect(X(.7),Z(1.02),X(3.1)-X(.7),.5*s);c.fillRect(X(2.9),t+h-1,e-X(2.9)-.5*s,.17*s);const g=c.createLinearGradient(0,t,0,t+h);g.addColorStop(0,'#4a4d44');g.addColorStop(.18,'#23251e');g.addColorStop(1,'#12140e');c.fillStyle=g;c.fillRect(a,t,e-a,h);c.fillStyle='#c3c6bd';c.fillRect(a,t,e-a,Math.max(1,.03*s));
 c.fillStyle='#e02a22';c.fillRect(e-.13*s,t+.07*s,.1*s,.11*s);c.fillStyle='#8be26c';c.font=`800 ${.17*s}px O,sans-serif`;c.textBaseline='middle';c.textAlign='left';const tx='ON THE HOOK TOWING & RECOVERY   910-333-2623',tw=c.measureText(tx).width;const ink=()=>{c.font=`800 ${.17*s}px O,sans-serif`;c.textBaseline='middle';c.textAlign='center';c.fillStyle='#8be26c';let p=3.4;for(const[q,r]of runs){if((q-p)*s>tw+.1*s)c.fillText(tx,X((p+q)/2),t+h*.6);p=r}};
 /* axles: more of them as the truck grows */
 const ax=[],end=3.3+L;ax.push(end-1.15);if(L>8)ax.push(end-2.25);for(let m=end-9.5;m>8.5;m-=8.5)ax.push(m,m-1.1);const runs=ax.map(m=>[m-.6,m+.6]).sort((p,q)=>p[0]-q[0]);runs.push([end-.2,end]);ink();for(const m of ax){c.fillStyle='#0b0c09';c.beginPath();c.arc(X(m),by-.52*s,.6*s,Math.PI,0);c.fill();wheelAt(X(m),by-.52*s)}
 if(load.length>3){const w=2.4*s,hh=.46*s,x=X(4.1),y=t+h+.07*s;c.fillStyle='#f8da2c';c.fillRect(x,y,w,hh);c.fillStyle='#15170f';c.font=`900 ${.38*s}px O,sans-serif`;c.textAlign='center';c.fillText('LONG LOAD',x+w/2,y+hh*.57)}
 /* cab */
 if(ok(I.cab))c.drawImage(I.cab,X(-.15),Z(3),3.95*s,3*s);wheelAt(X(1.25),by-.52*s);
 if((goV||v>.4)&&Math.floor(flash*5)%2)for(const m of[2.37,2.65]){const q=c.createRadialGradient(X(m),Z(2.76),0,X(m),Z(2.76),.7*s);q.addColorStop(0,'rgba(255,255,240,1)');q.addColorStop(.3,'rgba(255,170,40,.75)');q.addColorStop(1,'rgba(255,170,40,0)');c.fillStyle=q;c.fillRect(X(m)-s,Z(2.76)-s,2*s,2*s)}}
const drive=$('#drive'),setD=o=>{goV=o?9:0;drive.textContent=o?'Pull over':'Hit the road';drive.setAttribute('aria-pressed',o)};
drive.onclick=()=>{if(still){dist+=3;draw();return}setD(!goV);run()};
let px=null,p0=0;cv.addEventListener('pointerdown',e=>{px=e.clientX;p0=cam;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(px===null||(CAB+L)*s<=W*.97)return;follow=null;pan=Math.max(W*.92-(CAB+L)*s,Math.min(0,p0+e.clientX-px-W*.03));if(still){cam=view(s);draw()}else run()});for(const e of['pointerup','pointercancel'])cv.addEventListener(e,()=>px=null);
/* the load goes into the quote form */
const m=$('#m');let mine='';const put=(t,haul)=>{const l=m.value?m.value.split('\n'):[],i=haul&&mine?l.indexOf(mine):-1;if(i>=0)l[i]=t;else if(!l.includes(t))l.push(t);m.value=l.join('\n');if(haul)mine=t},jump=()=>{$('#contact').scrollIntoView({behavior:still?'auto':'smooth'});$('#n').focus({preventScroll:true})};
$('#ask').onclick=e=>{e.preventDefault();const a=load.map(o=>K[o.k][3]);if(a.length)put('I need a quote to haul '+(a.length>1?a.slice(0,-1).join(', ')+' and ':'')+a[a.length-1]+'.',true);jump()};
$$('.lists li').forEach(l=>{const n=l.firstChild.textContent.trim();l.innerHTML=`<button>${l.innerHTML}</button>`;l.firstChild.onclick=()=>{put('I need help with: '+n+'.');jump()}});
$('#form').onsubmit=e=>{e.preventDefault();$('#st').textContent=$('#n').value.trim()&&$('#e').value.trim()?'Looks good. This is a preview, so nothing was sent.':'Please fill in your name and a phone number or email.'};
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)run()}).observe(box);
load.push({k:'car',z:still||innerWidth>820?0:3,v:0,x:null});K.car.b.setAttribute('aria-pressed',true);slots();
Object.values(I).forEach(i=>i.addEventListener('load',()=>draw()));new ResizeObserver(lay).observe(box);document.fonts.ready.then(lay);lay();
/* the same truck, with the same load, crosses the coverage section as you scroll */
const ps=$('#pass'),pc=ps.getContext('2d');let near=false,q2=0;
function pass(){q2=0;if(!near)return;const r=ps.getBoundingClientRect(),w=r.width,h=r.height,dp=Math.min(devicePixelRatio||1,1.5);if(ps.width!==Math.round(w*dp)||ps.height!==Math.round(h*dp)){ps.width=Math.round(w*dp);ps.height=Math.round(h*dp)}
 const keep=[c,s,cam,dist,goV,v,gone],k=still?.5:Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+h))),z=h/4.5,tot=(CAB+L)*z;c=pc;s=z;cam=w*1.02-(w*1.04+tot)*k;if(still)cam=w*.06;dist=(w-cam)/z;goV=v=0;gone=[];
 c.setTransform(dp,0,0,dp,0,0);c.clearRect(0,0,w,h);c.fillStyle='#22241c';c.fillRect(0,h*.88,w,h);c.fillStyle='#f4f4ec';c.fillRect(0,h*.89,w,2);truck(h*.93);[c,s,cam,dist,goV,v,gone]=keep}
const ask=()=>{if(!q2)q2=requestAnimationFrame(pass)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);new IntersectionObserver(e=>{near=e[0].isIntersecting;ask()},{rootMargin:'100px'}).observe(ps);
if(!still)Promise.all([I.cab,I.wheel,I.car,I.wrecker].map(i=>i.decode().catch(()=>0))).then(()=>setTimeout(()=>{if(W>820&&load.length===1&&load[0].k==='car')toggle('wrecker')},900));
window.__s=()=>[load.map(o=>o.k).join(),+L.toFixed(1),Math.round(s),Math.round(cam),+v.toFixed(1),on];
