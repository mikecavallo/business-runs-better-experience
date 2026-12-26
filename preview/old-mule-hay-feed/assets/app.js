(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,hero=$('.hero'),cv=$('#yard'),c=cv.getContext('2d'),grab=$('#grab'),btn=$('#kick'),say=$('#say');
const load=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src='assets/'+s});let B,T;
/* one unit = the radius of a bale. x runs right, z up, the trailer deck is z=0, the grass is z=GZ */
const GZ=-1.19,CX=Math.cos(15*Math.PI/180),G=17;let W,H,U,D,ox,gy,mx,mm,kx;
let bales=[],straw=[],tx=0,tv=0,mode='load',tm=0,raf=0,last=0,vis=true,queued=false;
const m={k:.86,kv:0,pitch:0,ear:0,nod:0,jaw:0,t:0,phase:'rest',pull:0,lx:0,ly:0};
const X=x=>ox+x*CX*U,Y=z=>gy-(z-GZ)*U;
function size(){W=hero.clientWidth;H=hero.clientHeight;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;const big=W>800;
  U=big?Math.min(W*.0515,H*.094):Math.min(W*.081,H*.062);gy=H-(big?(W<1170?68:H*.05):Math.max(70,H*.115));ox=big?W*.235:W*.25;
  mm=U*(big?4.5:4.6)/122;mx=big?W*.80:W*.775;kx=(mx-(196-134)*mm-ox)/U/CX-.62;
  const l=X(kx-1.1),r=mx+30*mm;grab.style.cssText=`left:${l}px;width:${r-l}px;top:${gy-U*2.6}px;height:${U*2.75}px`}
const sh=document.createElement('canvas');sh.width=sh.height=64;{const s=sh.getContext('2d'),g=s.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(8,20,6,.62)');g.addColorStop(.55,'rgba(8,20,6,.34)');g.addColorStop(1,'rgba(8,20,6,0)');s.fillStyle=g;s.fillRect(0,0,64,64)}
const shade=(x,w,h,a)=>{c.globalAlpha=a;c.drawImage(sh,x-w/2,gy-h/2+U*.02,w,h);c.globalAlpha=1};
const add=(x,z,vx)=>{const b={x,z,vx:vx||0,vz:0,a:Math.random()*6,w:0,on:false,still:0,hit:0,sq:0};bales.push(b);return b};
const puff=(x,z,n,vx,vz)=>{if(calm)return;for(let i=0;i<n&&straw.length<150;i++)straw.push({x:x+(Math.random()-.5)*.8,z:z+(Math.random()-.5)*.8,vx:vx+(Math.random()-.5)*7,vz:vz+Math.random()*5,a:Math.random()*6,w:(Math.random()-.5)*16,l:.10+Math.random()*.16,t:0,c:['#e2c06a','#c99b3f','#f3dc97'][i%3]})};
const loaded=()=>bales.filter(b=>b.on||b.fly).length,wait=()=>bales.find(b=>!b.on&&!b.fly);
const slot=[[-2.45,1.02],[-.3,1.02],[1.75,1.02],[-1.35,2.75],[.75,2.75]];
function spawn(){if(wait()||mode!=='load'||loaded()>4)return;add((W-ox)/U/CX+2,GZ+1,-9).roll=true}
function launch(b,pw){const [sx,sz]=slot[Math.min(4,loaded())],top=Math.max(sz+1.1,(W>800?3.1:3.4)+pw*1.5),v=Math.sqrt(2*G*(top-b.z)),t=v/G+Math.sqrt(2*(top-sz)/G);b.vz=v;b.vx=(sx+tx-b.x)/t;b.w=-7;b.fly=b.up=true;b.roll=false;b.still=0;b.air=0;puff(b.x+.8,b.z,16,-5,3)}
function kick(pw){const b=wait();if(!b||b.roll||m.phase!=='rest'||mode!=='load')return false;m.phase='wind';m.t=0;m.pw=pw==null?.35:pw;wake();return true}
function touch(b,v){if(v>3&&performance.now()-b.hit>160){b.hit=performance.now();puff(b.x,b.z-.8,Math.min(14,v*1.3|0),0,1);b.sq=Math.min(.09,v*.009)}}
function physics(dt){for(const b of bales)if(b.up&&b.vz<0)b.up=false;const on=bales.filter(b=>(b.fly&&!b.up)||b.on);
  for(const b of bales){
    if(b.roll){const d=kx-b.x;b.vx+=(d*4.2-b.vx)*Math.min(1,dt*5);b.x+=b.vx*dt;b.a-=b.vx*dt;if(Math.abs(d)<.02&&Math.abs(b.vx)<.08){b.roll=false;b.vx=0;b.x=kx}continue}
    if(mode!=='load'||!(b.fly||b.on))continue;b.vz-=G*dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.a-=b.w*dt;if(b.fly&&(b.air+=dt)>4.5){b.fly=false;b.roll=true;b.x=tx+4.6;b.z=GZ+1;b.vx=2}}
  if(mode!=='load')return;
  for(let it=0;it<4;it++){
    for(const b of on){const r=b.x-tx,deck=r>-3.75&&r<3.05&&b.z>-.4,fl=deck?1:GZ+1;
      if(b.z<fl){const hard=-b.vz;b.z=fl;if(b.vz<0)b.vz=hard>2.4?hard*.24:0;b.vx*=.965;b.w+=(b.vx-b.w)*.35;touch(b,hard);if(!deck&&!b.on){b.fly=false;b.roll=true;continue}}
      if(b.z<2.6&&b.z>-.4&&r<-2.5&&r>-5){b.x=tx-2.5;if(b.vx<0){touch(b,-b.vx);b.vx*=-.18}}
      if(b.z<1.45&&b.z>-.4&&r>2.45&&r<3.05){b.x=tx+2.45;if(b.vx>0)b.vx*=-.2}}
    for(let i=0;i<on.length;i++)for(let j=i+1;j<on.length;j++){const p=on[i],q=on[j],dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||.01;if(d<1.96){const nx=dx/d,nz=dz/d,o=(1.96-d)/2;p.x-=nx*o;p.z-=nz*o;q.x+=nx*o;q.z+=nz*o;const rv=(q.vx-p.vx)*nx+(q.vz-p.vz)*nz;if(rv<0){const k=-rv*(rv<-2?.58:.5);p.vx-=nx*k;p.vz-=nz*k;q.vx+=nx*k;q.vz+=nz*k;touch(q,-rv)}p.vx*=.985;q.vx*=.985}}}
  for(const b of on){if(!b.fly&&!b.on)continue;if(b.on)b.w*=.94;if(Math.abs(b.vx)+Math.abs(b.vz)<.9)b.still+=dt;else b.still=0;
    if(b.still>.28){b.vx*=.6;b.w=0;if(!b.on&&b.z>.5){b.on=true;b.fly=false;const n=bales.filter(q=>q.on).length;say.textContent=n+(n>1?' bales':' bale')+' on the trailer';if(n>4){mode='full';tm=0}else spawn()}}}}
function mule(dt){m.t+=dt;let to=.86,K=160,C=20;
  if(m.phase==='pull'){to=.86+m.pull*.34;K=300;C=30}
  if(m.phase==='wind'){to=1.16;K=420;C=30;if(m.t>.15){m.phase='kick';m.t=0;m.done=false}}
  if(m.phase==='kick'){to=0;K=1500;C=34;const b=wait();if(!m.done&&m.k<.42){m.done=true;if(b)launch(b,m.pw)}if(m.t>.42){m.phase='rest';m.t=0}}
  for(let i=0;i<4;i++){const h=dt/4;m.kv+=((to-m.k)*K-m.kv*C)*h;m.k+=m.kv*h}
  const e=1-Math.min(1,Math.max(0,m.k/.86)),n=performance.now()/1000,tw=Math.pow(Math.max(0,Math.sin(n*1.1)),40);
  m.pitch+=(e*.15-Math.max(0,m.k-.86)*.18-m.pitch)*Math.min(1,dt*22);m.nod+=(e*.16-(m.phase==='pull'?m.pull*.14:0)-m.nod)*Math.min(1,dt*12);
  m.ear+=(-e*.34+tw*.16-m.ear)*Math.min(1,dt*14);m.jaw+=(e*.16+Math.pow(Math.max(0,Math.sin(n*.8+2)),30)*Math.sin(n*14)*.07-m.jaw)*Math.min(1,dt*18)}
function trailer(dt){tm+=dt;if(mode==='full'&&tm>.9){mode='go';tm=0;say.textContent='The trailer is full and pulls away'}
  if(mode==='go'){tv-=dt*7.5;const d=tv*dt;tx+=d;bales.forEach(b=>{if(b.on)b.x+=d});if(Math.random()<.3)puff(tx+3,.6,1,1,0);if(X(tx+4.4)<-20){mode='back';tv=0;tm=0;bales=bales.filter(b=>!b.on)}}
  else if(mode==='back'&&tm>.5){tx-=tx*Math.min(1,dt*2.6);if(tx>-.015){tx=0;mode='load';spawn()}}}
function bale(b){const s=2.34*U,f=((b.a/(2*Math.PI)*24)%24+24)%24,i=f|0,t=f-i;b.sq*=.86;c.save();c.translate(X(b.x),Y(b.z)+U*.98);c.scale(1+b.sq,1-b.sq);c.translate(-s/2,-U*.98-s/2);const d=(n,a)=>{c.globalAlpha=a;c.drawImage(B,(n%6)*256,((n/6)|0)*256,256,256,0,0,s,s)};d(i,1);if(t>.04)d((i+1)%24,t);c.globalAlpha=1;c.restore()}
function draw(){c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);if(!B||!T)return;
  shade(X(tx+.1),U*8.2,U*.85,.95);shade(X(tx+1.6),U*2.6,U*.42,1);shade(X(tx-5),U*4,U*.4,.5);
  const k=U/150;c.drawImage(T,X(tx)-(795+150*CX*1.5)*k,Y(0)-305.5*k,1590*k,570*k);
  for(const b of bales)if(!b.on&&!b.fly)shade(X(b.x)+U*.12,U*2.3,U*.46,1);else if(b.fly&&b.x-tx>3.7)shade(X(b.x)+U*.2,U*2.2,U*.4,Math.max(.12,.8-Math.max(0,b.z-GZ)*.13));
  shade(mx+4*mm,52*mm,U*.5,1);
  const gb=wait();if(gb)bale(gb);const t=bales.find(b=>b.fly)||gb;let lx=-.4,ly=.5;if(t){lx=X(t.x)-mx-40*mm;ly=Y(t.z)-gy+74*mm;const d=Math.hypot(lx,ly)||1;lx/=d;ly/=d}m.lx+=(lx-m.lx)*.16;m.ly+=(ly-m.ly)*.16;
  c.save();c.translate(mx-196*mm,gy-179.5*mm);c.scale(mm,mm);window.Mule.draw(c,{k:m.k,pitch:m.pitch,nod:m.nod,ear:m.ear,jaw:m.jaw,look:[m.lx,m.ly]});c.restore();
  bales.filter(b=>b.on||b.fly).sort((p,q)=>p.z-q.z).forEach(bale);c.lineCap='round';c.lineWidth=Math.max(1.2,U*.026);
  for(const s of straw){c.strokeStyle=s.c;c.globalAlpha=Math.min(1,2.2-s.t);const dx=Math.cos(s.a)*s.l*U/2,dy=Math.sin(s.a)*s.l*U/2;c.beginPath();c.moveTo(X(s.x)-dx,Y(s.z)-dy);c.lineTo(X(s.x)+dx,Y(s.z)+dy);c.stroke()}c.globalAlpha=1}
function tick(t){raf=0;const dt=Math.max(.001,Math.min(.05,(t-last)/1000));last=t;for(let i=0;i<4;i++)physics(dt/4);mule(dt);trailer(dt);if(queued&&kick())queued=false;
  for(const s of straw){s.t+=dt;s.vz-=G*.45*dt;s.vx*=.975;s.x+=s.vx*dt;s.z+=s.vz*dt;s.a+=s.w*dt;if(s.z<GZ+.03){s.z=GZ+.03;s.vx=s.vz=s.w=0}}straw=straw.filter(s=>s.t<2.2);draw();if(vis&&!raf)raf=requestAnimationFrame(tick)}
const wake=()=>{if(!raf&&vis&&!calm){last=performance.now();raf=requestAnimationFrame(tick)}};
/* reduced motion: a bale simply appears on the trailer */
function calmKick(){if(loaded()>4)bales=bales.filter(b=>!b.on);const k=loaded(),x=[-2.45,-.45,1.55,-1.45,.55][k];add(x,k<3?1:2.72).on=true;say.textContent=(k+1)+' on the trailer';draw()}
btn.addEventListener('click',()=>{if(!B)return;if(calm)calmKick();else if(!kick())queued=true});
let g=null;grab.addEventListener('pointerdown',e=>{if(e.button||calm||!B)return;g={x:e.clientX};if(m.phase==='rest'){m.phase='pull';m.pull=0;grab.classList.add('on')}grab.setPointerCapture(e.pointerId)});
grab.addEventListener('pointermove',e=>{if(g)m.pull=Math.max(0,Math.min(1,(e.clientX-g.x)/(U*1.9)))});
const up=e=>{if(!g)return;g=null;grab.classList.remove('on');if(m.phase==='pull')m.phase='rest';if(e.type==='pointerup'&&!kick(m.pull))queued=true;m.pull=0};grab.addEventListener('pointerup',up);grab.addEventListener('pointercancel',up);if(calm)grab.addEventListener('click',calmKick);
addEventListener('resize',()=>{if(!B||(hero.clientWidth===W&&Math.abs(hero.clientHeight-H)<2))return;size();const b=wait();if(b&&!b.roll)b.x=kx;draw()});
Promise.all([load('bales.webp'),load('trailer.webp')]).then(([b,t])=>{if(!b||!t){btn.style.display=grab.style.display='none';return}B=b;T=t;size();
  add(-2.45,1).on=true;add(kx,GZ+1);window.__m={m,bales:()=>bales,mode:()=>mode};if(calm){draw();return}new IntersectionObserver(x=>{vis=x[0].isIntersecting;if(vis)wake()}).observe(hero);wake();setTimeout(()=>kick(.4),1100)});
/* the mule beside the form watches the box you are typing in */
{const w=$('#watch'),x=w.getContext('2d'),e=[.6,.2],to=[.6,.2];let r=0;const paint=()=>{const n=w.clientWidth;if(!n)return;const d=Math.min(devicePixelRatio||1,2);if(w.width!==Math.round(n*d))w.width=w.height=Math.round(n*d);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w.width,w.height);const k=w.width/126;x.scale(k,k);x.translate(-131.5,-55);window.Mule.draw(x,{k:0,pitch:0,nod:to[1]*.05,ear:0,jaw:0,look:e})},go=()=>{r=0;let b=false;for(const i of [0,1]){e[i]+=(to[i]-e[i])*.2;if(Math.abs(to[i]-e[i])>.01)b=true}paint();if(b)r=requestAnimationFrame(go)};
$('form').addEventListener('focusin',ev=>{const a=ev.target.getBoundingClientRect(),b=w.getBoundingClientRect(),X=a.left+a.width/3-b.left-b.width*.83,Y=a.top+a.height/2-b.top-b.height*.4,d=Math.hypot(X,Y)||1;to[0]=X/d;to[1]=Y/d;if(!r)r=requestAnimationFrame(go)});paint();addEventListener('resize',paint)}
$('form').addEventListener('submit',e=>{e.preventDefault();$('form [role=status]').textContent='This is a preview, so nothing was sent. Please call 919.630.4724.'});
})();
