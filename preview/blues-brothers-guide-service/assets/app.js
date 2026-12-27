(()=>{
const $=(s,e=document)=>e.querySelector(s),root=document.documentElement;root.classList.add('js');
document.addEventListener('click',e=>{if(e.target.closest('[data-stay]'))e.preventDefault()});
const bur=$('.burger'),nav=$('#menu');
bur.onclick=()=>bur.setAttribute('aria-expanded',nav.classList.toggle('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bur.setAttribute('aria-expanded',false);bur.focus()}});

const st=$('.stage'),cv=$('canvas',st),c=cv.getContext('2d'),vid=$('video',st),reel=$('.reel'),auto=$('.auto'),num=$('.lb span'),say=$('.sr[role]'),print=$('.slip'),flash=$('.flash'),steps=[...st.querySelectorAll('.cpr b')];
const still=matchMedia('(prefers-reduced-motion:reduce)');
const FW=1400,FH=651,MX=1322,MY=338; // sprite size and the corner of the mouth
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
let W,H,wl,D,small,near,deep,on=false,vis=true,raf=0,last=0,T=0;
let p=0,v=0,hold=false,autoOn=false,mode='idle',mt=0,lbs=0,lv=0,load_=.3,shown=-1;
const off=document.createElement('canvas'),o=off.getContext('2d');
const motes=Array.from({length:46},()=>({x:Math.random(),y:Math.random(),r:.5+Math.random()*1.5,s:Math.random()*6.28,a:.10+Math.random()*.32}));
const mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=t=>(t=cl(t),t*t*(3-2*t));

function size(){
  W=st.clientWidth;H=st.clientHeight;small=W<=760;wl=$('.water').offsetTop;D=Math.min(devicePixelRatio||1,small?2:1.5);
  cv.width=Math.round(W*D);cv.height=Math.round(H*D);
  const len=small?Math.min(W*.80,340):Math.min(W*.47,(H-wl)*1.22,860);
  size.len=len;off.width=Math.round(len*D*1.06);off.height=Math.round(len*D*FH/FW*1.3);
  if(on&&!raf)draw(0);
}
// where the mouth is, how big and at what angle, for a given amount of line gained
function pose(){
  const w=H-wl,q=sm(p),bob=still.matches?0:Math.sin(T*.9)*3;
  const a=small?{x:.80,y:H<650?.27:.40,s:.66,r:-.10}:{x:.86,y:.66,s:.60,r:-.10},b=small?{x:.84,y:.075,s:1,r:-.50}:{x:.845,y:.10,s:1,r:-.60};
  let P={x:mix(a.x,b.x,q)*W,y:wl+mix(a.y,b.y,q)*w+bob,s:mix(a.s,b.s,q),r:mix(a.r,b.r,q),k:.10+.90*sm(p*1.05),al:1,sw:1};
  if(!still.matches){const tug=load_*(1-q*.6);P.x+=Math.sin(T*2.3)*5*tug+Math.sin(T*5.1)*2*tug;P.r+=Math.sin(T*1.7)*.035}
  if(mode==='away'){
    // it turns about its own middle, noses down and drives off into the deep
    const t=mt/2.8,L0=size.len*P.s*.45,cx=P.x-Math.cos(P.r)*L0,cy=P.y-Math.sin(P.r)*L0,e=Math.pow(cl((t-.10)/.90),1.75),r=mix(P.r,.52,sm(t*2.0)),k=mix(1,.52,sm((t-.12)/.88)),L1=L0*k;
    const X=cx+e*W*(small?.62:.44),Y=cy+(sm(t*1.8)*.13+e*.60)*w;P.r=r;P.s*=k;P.x=X+Math.cos(r)*L1;P.y=Y+Math.sin(r)*L1;P.k*=1-sm(t*1.1);P.al=1-sm((t-.70)/.28);P.sw=mix(1,3.0,sm(t*4));
  }
  if(mode==='back'){P.al=sm(mt/1.6)}
  return P;
}
let ph=0;
function fish(P,dt){
  ph+=dt*(1.7+2.1*P.sw+load_*1.4);
  const L=size.len*D,h=L*FH/FW,y0=(off.height-h)/2,n=Math.ceil(L/3),amp=L*.0135*(.7+P.sw*.75+load_*.35);
  const strip=img=>{const k=img.width/L;for(let i=0;i<n;i++){const x0=i*3,tail=1-x0/L,A=amp*(tail*tail*2.6+.10),dy=still.matches?0:A*Math.sin(ph-tail*3.5);o.drawImage(img,x0*k,0,3*k,img.height,x0,y0+dy,3,h)}};
  o.globalCompositeOperation='source-over';o.globalAlpha=1;o.clearRect(0,0,off.width,off.height);
  if(P.k<.995)strip(deep);
  if(P.k>.005){o.globalAlpha=P.k;strip(near);o.globalAlpha=1}
  // light moving over the back, belly falling away into shade
  o.globalCompositeOperation='source-atop';
  const g=o.createLinearGradient(L*.42,y0,L*.58,y0+h);g.addColorStop(0,`rgba(205,235,205,${.12*P.k})`);g.addColorStop(.42,'rgba(120,190,165,0)');g.addColorStop(.62,'rgba(6,40,36,0)');g.addColorStop(1,`rgba(6,38,36,${.62-.12*P.k})`);o.fillStyle=g;o.fillRect(0,0,off.width,off.height);
  
  if(!still.matches)for(let i=0;i<6;i++){const x=((i/6+T*.035)%1)*L*1.2-L*.1,wd=L*(.05+.02*Math.sin(T*.8+i*2)),q=o.createLinearGradient(x-wd,0,x+wd,0),z=.17*P.k*(.55+.45*Math.sin(T*1.1+i*1.9));q.addColorStop(0,'rgba(255,255,230,0)');q.addColorStop(.5,`rgba(255,255,230,${z})`);q.addColorStop(1,'rgba(255,255,230,0)');o.fillStyle=q;o.save();o.transform(1,0,-.35,1,L*.1,0);o.fillRect(x-wd,0,wd*2,h*.75+y0);o.restore()}
  o.globalCompositeOperation='source-over';
  c.save();c.beginPath();c.rect(0,wl+4,W,H);c.clip();c.globalAlpha=P.al;c.translate(P.x,P.y);c.rotate(P.r);c.scale(P.s/D,P.s/D);c.drawImage(off,-MX/FW*L,-(y0+MY/FH*h));c.restore();
}
function rod(bx,by,ang,len,bend,main){
  // butt to tip as a curve that loads up toward the tip
  const N=26,pts=[];let x=bx,y=by,a=ang;for(let i=0;i<=N;i++){pts.push([x,y]);const t=i/N;a-=bend*(t**2.2)*3.1/N;x+=Math.cos(a)*len/N;y-=Math.sin(a)*len/N}
  const wd=i=>(main?1:.8)*(small?.62:1)*mix(9,1.7,(i/N)**.8);c.lineCap='round';
  for(let i=0;i<N;i++){c.beginPath();c.moveTo(...pts[i]);c.lineTo(...pts[i+1]);c.lineWidth=wd(i);c.strokeStyle='#150e1d';c.stroke()}
  c.beginPath();for(let i=0;i<=N;i++){const w=wd(i)*.32;c[i?'lineTo':'moveTo'](pts[i][0]-w*.7,pts[i][1]-w)}c.lineWidth=small?.8:1.2;c.strokeStyle='rgba(255,190,165,.62)';c.stroke();
  for(const f of[.40,.58,.72,.83,.92,.985]){const i=Math.min(N-1,Math.floor(f*N)),[gx,gy]=pts[i],q=Math.atan2(pts[i+1][1]-gy,pts[i+1][0]-gx),r=(small?3.4:5.6)*(1.25-f*.72);c.save();c.translate(gx,gy);c.rotate(q);c.beginPath();c.ellipse(0,-r*1.2,r*.55,r,0,0,6.3);c.lineWidth=small?1:1.5;c.strokeStyle='#1b1324';c.stroke();c.beginPath();c.ellipse(0,-r*1.2,r*.55,r,0,3.4,5.2);c.lineWidth=.8;c.strokeStyle='rgba(255,205,180,.8)';c.stroke();c.restore()}
  return pts[N];
}
function draw(dt){
  c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
  const w=H-wl,P=pose(),slack=mode==='away'||mode==='back',mv=still.matches?0:1;
  for(const m of motes){m.y-=dt*.006*(1+m.r);m.x+=dt*.004*Math.sin(T*.4+m.s);if(m.y<.04)m.y=1;const f=sm((m.y-.04)/.2);c.globalAlpha=m.a*f*(1-m.y*.5);c.fillStyle='#d8f2dd';c.beginPath();c.arc(m.x*W,wl+m.y*w,m.r,0,6.3);c.fill()}
  c.globalAlpha=1;
  // rods over the side of the boat
  const R=small?W*.62:Math.min(W*.36,560),bx=W+R*.10,by=wl+R*.02,sway=mv*Math.sin(T*.7)*.012;
  rod(bx+R*.05,by-R*.10,2.80+sway,R*.98,.20,0);rod(bx+R*.06,by+R*.02,3.0+sway*.7,R*1.16,.22,0);
  const kick=mv*load_*(Math.sin(T*9)*.010+Math.sin(T*23)*.004),tip=rod(bx,by-R*.14,2.60+sway,R*.84,-.16-load_*.92+kick,1);
  // line: rod tip, through the surface, to the mouth
  const ex=mix(tip[0],P.x,.12),ey=wl+1;
  c.lineWidth=small?1:1.25;c.strokeStyle='rgba(255,240,225,.85)';c.beginPath();c.moveTo(tip[0],tip[1]);
  if(slack){c.quadraticCurveTo(tip[0]+14,mix(tip[1],ey,.6),tip[0]+4+mv*Math.sin(T*1.6)*5,ey);c.stroke()}
  else{c.lineTo(ex,ey);c.stroke();const b=mv*load_*2.2*Math.sin(T*41);const g=c.createLinearGradient(0,ey,0,P.y);g.addColorStop(0,'rgba(255,245,230,.80)');g.addColorStop(1,`rgba(190,225,205,${mix(.30,.75,p)})`);c.strokeStyle=g}
  fish(P,dt);
  if(!slack){c.beginPath();c.moveTo(ex,ey);const b=mv*load_*2.2*Math.sin(T*41);c.quadraticCurveTo((ex+P.x)/2+b+(1-load_)*10,(ey+P.y)/2,P.x,P.y);c.stroke()}
  // the skin of the water, lapping the lens
  const wy=x=>wl+mv*(Math.sin(x*.011+T*1.3)*2.6+Math.sin(x*.027-T*1.9)*1.5+Math.sin(x*.0042+T*.6)*2.4);
  c.beginPath();c.moveTo(0,wy(0)-3);for(let x=0;x<=W+8;x+=8)c.lineTo(x,wy(x)-3);for(let x=W+8;x>=0;x-=8)c.lineTo(x,wy(x)+7+2.5*Math.sin(x*.019+T*mv));c.closePath();
  const g=c.createLinearGradient(0,wl-7,0,wl+11);g.addColorStop(0,'rgba(70,48,84,.96)');g.addColorStop(.42,'rgba(28,52,58,.98)');g.addColorStop(1,'rgba(38,104,90,.55)');c.fillStyle=g;c.fill();
  c.beginPath();for(let x=0;x<=W+8;x+=8)c[x?'lineTo':'moveTo'](x,wy(x)-3);const l=c.createLinearGradient(0,0,W,0);l.addColorStop(0,'rgba(240,190,190,.35)');l.addColorStop(.58,'rgba(255,232,196,.98)');l.addColorStop(1,'rgba(220,170,190,.35)');c.strokeStyle=l;c.lineWidth=1.6;c.stroke();
  if(!slack){c.strokeStyle='rgba(255,228,205,.55)';c.lineWidth=1;for(let i=0;i<3;i++){const t=(T*.5*mv+i/3)%1;c.globalAlpha=(1-t)*load_;c.beginPath();c.ellipse(ex,wl-2,8+t*40,1+t*3.4,0,0,6.3);c.stroke()}c.globalAlpha=1}
}
function put(n){if(n!==shown){shown=n;num.textContent=n}}
function step(i){steps.forEach((b,k)=>b.classList.toggle('on',k===i))}
function caught(){
  mode='caught';mt=0;p=1;v=0;hold=autoOn=false;reel.classList.remove('down');step(1);
  if(!still.matches){flash.classList.remove('go');void flash.offsetWidth;flash.classList.add('go')}
  setTimeout(()=>{print.hidden=false;print.classList.remove('in','aside');void print.offsetWidth;print.classList.add('in');step(2);reel.textContent='Let it go';auto.style.visibility='hidden';say.textContent='105 pounds, December 21, 2015. You can let it go now.';ready=true},still.matches?0:620);
}
let ready=false;
function letgo(){ready=false;mode='away';mt=0;print.classList.add('aside');say.textContent='It swims off strong.';reel.disabled=true;reel.textContent='There it goes';if(still.matches){p=0;mode='idle';print.hidden=true;again()}}
function again(){reel.textContent='Hold to reel';reel.disabled=false;auto.style.visibility='';step(0);if(still.matches){put(0);draw(0)}}
function tick(t){
  raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;T+=dt;mt+=dt;
  const pull=hold||autoOn;
  if(mode==='idle'){
    // lift and gain, lift and gain: the rod does the work, then the reel catches up
    const pump=Math.sin(T*3.4)*.5+.5,want=pull?.085+.155*pump:(p>0?-.17:0);
    v+=(want-v)*dt*(pull?2.6:2.0);p=cl(p+v*dt);if(p<=0&&v<0)v=0;
    load_+=((pull?.66+.34*(1-pump):.24+.12*Math.sin(T*1.1))-load_)*dt*4;
    if(p>=1)caught();
  }else if(mode==='caught'){load_+=(.52-load_)*dt*3}
  else{load_+=(0-load_)*dt*7;if(mode==='away'&&mt>2.8){mode='back';mt=0;p=0;v=0;again()}if(mode==='back'&&mt>1.6){mode='idle';print.hidden=true}}
  const to=mode==='idle'?105*p**1.12*(pull?.90+.10*load_:.94):mode==='caught'?105:0;
  lv+=((to-lbs)*26-lv*9)*dt;lbs+=lv*dt;put(mode==='caught'&&mt>.5?105:Math.round(cl(lbs,0,mode==='caught'?105:104)));
  draw(dt);if(vis&&!document.hidden)raf=requestAnimationFrame(tick);
}
function go(){if(on&&vis&&!still.matches&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function press(e){if(e&&e.button)return;if(still.matches||ready||mode!=='idle')return;hold=true;reel.classList.add('down');print.hidden=true}
function lift(){hold=false;reel.classList.remove('down')}
let armed=false; // a click only lets go if the press began after the catch
reel.addEventListener('pointerdown',e=>{armed=ready;press(e)});for(const n of['pointerup','pointercancel','pointerleave'])reel.addEventListener(n,lift);
reel.addEventListener('contextmenu',e=>e.preventDefault());
let skip=false;
reel.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!ready){e.preventDefault();if(!e.repeat){skip=true;still.matches?caught():press()}}});
reel.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){if(skip){e.preventDefault();skip=false}lift()}});reel.addEventListener('blur',lift);
reel.addEventListener('click',e=>{if(ready){if(armed||!e.detail)letgo()}else if(still.matches&&mode==='idle'&&on){caught();put(105);draw(0)}});
auto.addEventListener('click',()=>{if(mode!=='idle'||!on)return;print.hidden=true;if(still.matches){caught();put(105);draw(0)}else autoOn=true});
const lb=$('#lbs'),big=$('.weigh output b'),ver=$('.verdict'),tank=$('.tank img');
const weigh=()=>{const n=+lb.value;big.textContent=n;tank.style.setProperty('--k',Math.cbrt(n/105).toFixed(3));const s=n>15?'Over 15 pounds, so we release it.':'A smaller one. You are welcome to take it home to eat.';if(ver.textContent!==s)ver.textContent=s;lb.setAttribute('aria-valuetext',n+' pounds')};
lb.addEventListener('input',weigh);weigh();
$('.send').onclick=()=>{$('.sent[role]').textContent='This is a design preview. Please contact Blues Brothers Guide Service at (919) 724-2474.'};
Promise.all([load('assets/fish.webp'),load('assets/fish-deep.webp'),load('assets/water.webp').catch(()=>0)]).then(([a,b])=>{near=a;deep=b;on=true;size();draw(0);root.classList.add('ready');go()}).catch(()=>{$('.play').hidden=true});
new ResizeObserver(size).observe(st);
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis){go();if(!still.matches)vid.play().catch(()=>{})}else vid.pause()}).observe(st);
document.addEventListener('visibilitychange',go);
if(!still.matches)vid.play().catch(()=>{});
})();
