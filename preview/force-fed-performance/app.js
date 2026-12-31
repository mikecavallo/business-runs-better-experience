(()=>{
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)');
const hero=$('.hero'),stage=$('#stage'),hot=$('#hot'),cv=$('#air'),cx=cv.getContext('2d'),hold=$('#hold'),h1=$('#h1');
/* ---- headline: every letter is fed on its own, right to left, as the air reaches it */
const lines=[...h1.querySelectorAll('.ln')].map(l=>{const t=l.textContent;l.textContent='';return {l,c:[...t].map(ch=>{const i=document.createElement('i');i.textContent=ch;l.append(i);return {i,v:0,s:0,q:-1}})}});
const LO=innerWidth<=760?[78,420]:[64,330],HI=[118,900];
const setv=(o,v)=>{const q=Math.round(v*90);if(q===o.q)return;o.q=q;v=Math.max(0,q/90);o.i.style.fontVariationSettings=`"wdth" ${(LO[0]+(HI[0]-LO[0])*Math.min(1.25,v)).toFixed(1)},"wght" ${Math.min(900,LO[1]+(HI[1]-LO[1])*v)|0}`;const k=Math.min(1,v);o.i.style.color=`rgb(${255-28*k|0},${255-76*k|0},${255-209*k|0})`};
function fit(){
  const W=innerWidth<=760?innerWidth-40:Math.min(innerWidth*.505,1000),H=innerWidth<=760?1e4:hero.clientHeight;
  for(const o of lines){o.l.style.fontSize='100px';for(const c of o.c)c.i.style.fontVariationSettings=`"wdth" ${HI[0]},"wght" 900`;
    let w=0;for(const c of o.c)w+=c.i.getBoundingClientRect().width;o.fs=Math.min(100*W/w,H*.17);o.l.style.fontSize=o.fs+'px';for(const c of o.c){c.q=-1;setv(c,c.v)}}
}
/* ---- geometry: the picture is 1440 units wide */
let U=1,ox=0,oy=0,CW=0,CH=0,DPR=1;
function size(){fit();const a=hero.getBoundingClientRect(),s=stage.getBoundingClientRect();CW=a.width;CH=a.height;DPR=Math.min(innerWidth<=760?2:1.25,devicePixelRatio||1);cv.width=CW*DPR;cv.height=CH*DPR;U=s.width/1440;ox=s.left-a.left;oy=s.top-a.top;draw(0)}
const wheel=new Image();wheel.src='assets/wheel.webp';wheel.onload=()=>draw(0);
/* ---- boost */
let on=false,b=0,rpm=0,ang=0,heat=0,last=0,run=false,hist=[],puff=[],air=[],flow=0,peak=0;
const N=innerWidth<=760?46:90,IN=[862,406];
const fog=document.createElement('canvas');fog.width=fog.height=64;{const c=fog.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(236,247,248,1)');g.addColorStop(.45,'rgba(236,247,248,.45)');g.addColorStop(1,'rgba(236,247,248,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}
const spawn=p=>{const a=Math.PI*(.62+Math.random()*.86),r=(300+Math.random()*560);p.x=IN[0]+Math.cos(a)*r*1.25;p.y=IN[1]-Math.sin(a)*r*.62;p.x=Math.max(-60,p.x);p.v=.6+Math.random()*.7;p.a=.25+Math.random()*.6;p.h=[];return p};
for(let i=0;i<N;i++)air.push(spawn({}));
function draw(dt){
  cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.setTransform(DPR*U,0,0,DPR*U,ox*DPR,oy*DPR);
  const X=763.2,Y=285.5,w=216,h=252;                       // where the wheel frames sit
  if(wheel.complete&&wheel.naturalWidth){
    cx.save();cx.beginPath();cx.ellipse(864,404,91,121,-.16,0,7);cx.clip();
    const f=((ang/(Math.PI/3)*12)%12+12)%12|0,bl=Math.min(1,Math.max(0,(rpm-5)/16));
    if(bl<1)cx.drawImage(wheel,f*324,0,324,378,X,Y,w,h);
    if(bl>0){cx.globalAlpha=bl;cx.drawImage(wheel,12*324,0,324,378,X,Y,w,h)}
    cx.restore();
  }
  if(b>.02){                                               // light racing down the charge pipe
    cx.save();cx.beginPath();cx.moveTo(716,85);cx.lineTo(0,43);cx.lineTo(0,140);cx.lineTo(716,216);cx.quadraticCurveTo(684,150,716,85);cx.closePath();cx.clip();cx.globalCompositeOperation='lighter';
    for(let k=0;k<4;k++){const u=(flow+k/4)%1,x=720-760*u,g=cx.createLinearGradient(x-90,0,x+90,0),a=.42*b*Math.min(1,(1-u)*2)*Math.min(1,u*5);g.addColorStop(0,'rgba(255,190,60,0)');g.addColorStop(.35,`rgba(255,200,80,${a})`);g.addColorStop(1,'rgba(255,150,30,0)');cx.fillStyle=g;cx.fillRect(x-90,20,180,220)}
    cx.restore();
  }
  if(b>.03&&!RM.matches){cx.lineCap='round';for(const p of air){if(p.h.length<4)continue;const e=p.h[0];cx.globalAlpha=(p.x<690&&p.y>415&&p.y<530?.3:1)*p.a*Math.min(1,b*1.3)*Math.min(1,p.d/60);cx.strokeStyle='#d5f1f5';cx.lineWidth=p.d<160?1.3:2;cx.beginPath();cx.moveTo(e[0],e[1]);for(const q of p.h)cx.lineTo(q[0],q[1]);cx.stroke()}cx.globalAlpha=1}
  for(const p of puff){cx.globalAlpha=Math.max(0,p.l)*.34;cx.drawImage(fog,p.x-p.r,p.y-p.r,p.r*2,p.r*2)}cx.globalAlpha=1;
}
const needle=$('#needle'),arc=$('#arc'),pt=(r,a)=>[100+r*Math.sin(a),100-r*Math.cos(a)],A0=-2.2,A1=2.2;
{let s='';for(let i=0;i<=12;i++){const a=A0+(A1-A0)*i/12,[x,y]=pt(82,a),[X,Y]=pt(i%3?74:67,a);s+=`<path d="M${x} ${y}L${X} ${Y}" stroke="#cfd8da" stroke-width="${i%3?2:4}"/>`}$('#ticks').innerHTML=s}
function gauge(){const v=Math.min(1.04,b+(b>.9?Math.random()*.012:0)),a=A0+(A1-A0)*v;needle.setAttribute('transform',`rotate(${a*57.2958} 100 100)`);const p=pt(56,A0),q=pt(56,a);arc.setAttribute('d',v>.01?`M${p}A56 56 0 ${a-A0>Math.PI?1:0} 1 ${q}`:'')}
function step(t){
  if(!run)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;
  if(on){rpm+=(46-rpm)*dt*(.7+1.9*b);b+=(1-b)*dt*(.5+3.1*rpm/46)}else{rpm*=Math.exp(-dt*(rpm>6?1.5:.9));if(rpm<.25)rpm=0;b*=Math.exp(-dt*7);if(b<.004)b=0}
  peak=Math.max(peak,b);ang+=rpm*dt;flow=(flow+dt*(.3+1.5*b))%1;heat+=((on?b:0)-heat)*dt*(on?1.7:.85);if(heat<.004&&!on)heat=0;hot.style.opacity=heat.toFixed(3);
  hist.unshift([t,b]);while(hist.length>90)hist.pop();
  const at=d=>{for(const q of hist)if(t-q[0]>=d)return q[1];return hist[hist.length-1][1]};
  let busy=on||rpm>0||b>0||heat>0;
  lines.forEach((o,r)=>o.c.forEach((c,k)=>{const g=at((o.c.length-1-k)*26+r*60),f=(g-c.v)*210-c.s*17;c.s+=f*dt;c.v+=c.s*dt;if(Math.abs(c.s)>.01||Math.abs(g-c.v)>.004)busy=true;setv(c,c.v)}));
  for(const p of air){const dx=IN[0]-p.x,dy=IN[1]-p.y,d=p.d=Math.hypot(dx,dy);if(d<42){spawn(p);p.d=999;continue}
    const s=(160+90000/(d+60))*p.v*(b*1.15)*dt,sw=.55*Math.min(1,190/d);p.x+=(dx/d-dy/d*sw)*s;p.y+=(dy/d*.96+dx/d*sw*.8)*s;p.h.push([p.x,p.y]);if(p.h.length>9)p.h.shift()}
  puff=puff.filter(p=>(p.l-=dt*1.7)>0);for(const p of puff){p.x+=p.vx*dt;p.y+=p.vy*dt;const k=Math.exp(-dt*3.4);p.vx*=k;p.vy*=k;p.r+=dt*95}
  if(puff.length)busy=true;gauge();draw(dt);tone();
  if(busy)requestAnimationFrame(step);else run=false;
}
const go=()=>{if(!run){run=true;last=performance.now();requestAnimationFrame(step)}};
function still(v){b=v;hist=[];lines.forEach(o=>o.c.forEach(c=>{c.v=v;c.s=0;setv(c,v)}));hot.style.opacity=v;gauge();draw(0)}
let user=false;
function down(demo){if(demo!==1)user=true;if(on)return;on=true;peak=b;hero.classList.add('on');RM.matches?still(1):go()}
function up(){if(!on)return;on=false;hero.classList.remove('on');if(RM.matches)return still(0);
  if(peak>.45){for(let i=0;i<70;i++){const a=-1.35+(Math.random()+Math.random()-1)*.42,s=(200+Math.random()*1150)*peak;puff.push({x:772+Math.random()*26,y:86,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:14+Math.random()*16,l:.5+Math.random()*.6})}blow()}}
hold.addEventListener('pointerdown',e=>{if(e.button)return;try{hold.setPointerCapture(e.pointerId)}catch(_){}down()});
for(const n of['pointerup','pointercancel','lostpointercapture'])hold.addEventListener(n,up);
hold.addEventListener('contextmenu',e=>e.preventDefault());
hold.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();down()}});hold.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();up()}});hold.addEventListener('blur',up);
stage.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.button){e.preventDefault();down()}});addEventListener('pointerup',up);
document.addEventListener('visibilitychange',()=>{if(document.hidden)up()});
/* ---- sound, only if asked for */
let ac,wh,wg,ng,nf,sndOn=false;const snd=$('#snd');
function noise(){const n=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource();s.buffer=n;s.loop=true;return s}
snd.onclick=()=>{sndOn=!sndOn;snd.setAttribute('aria-pressed',sndOn);snd.textContent=sndOn?'Turn sound off':'Turn sound on';if(sndOn&&!ac){ac=new(window.AudioContext||webkitAudioContext)();wh=ac.createOscillator();wg=ac.createGain();wg.gain.value=0;wh.connect(wg).connect(ac.destination);wh.start();const s=noise();nf=ac.createBiquadFilter();nf.type='bandpass';nf.Q.value=.8;ng=ac.createGain();ng.gain.value=0;s.connect(nf).connect(ng).connect(ac.destination);s.start()}if(ac)sndOn?ac.resume():ac.suspend()};
function tone(){if(!sndOn||!ac)return;const t=ac.currentTime,r=rpm/46;wh.frequency.setTargetAtTime(500+3600*r,t,.03);wg.gain.setTargetAtTime(on?.018*r*r:0,t,.05);nf.frequency.setTargetAtTime(300+1500*r,t,.03);ng.gain.setTargetAtTime(.12*b,t,.04)}
function blow(){if(!sndOn||!ac)return;const s=noise(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;f.type='highpass';f.frequency.setValueAtTime(1800,t);f.frequency.exponentialRampToValueAtTime(5200,t+.4);g.gain.setValueAtTime(.22*peak,t);g.gain.exponentialRampToValueAtTime(.001,t+.45);s.connect(f).connect(g).connect(ac.destination);s.start();s.stop(t+.5)}
/* ---- start */
gauge();size();let rs;new ResizeObserver(()=>size()).observe(stage);addEventListener('resize',()=>{cancelAnimationFrame(rs);rs=requestAnimationFrame(size)});
(document.fonts?document.fonts.load('900 40px Any').catch(()=>{}):Promise.resolve()).then(()=>{size();if(!RM.matches)setTimeout(()=>{if(!user&&!on&&!run&&scrollY<200){down(1);setTimeout(()=>{if(!user)up()},1150)}},900)});
/* ---- what do you drive */
const PIC={Mitsubishi:['mitsubishi','A white Mitsubishi Lancer Evolution with its hood up on the dyno, a Force Fed Performance banner behind it'],Toyota:['toyota','A red Toyota Supra parked on the grass by the Force-Fed Performance sign'],Subaru:['subaru','A white Subaru WRX with its hood up on the dyno, a Force Fed Performance banner behind it'],Nissan:['nissan','Three Nissan GT-Rs, blue, red and white, parked in front of the open shop bays'],'Another make':['v8','A V8 engine with a black intake manifold, ready to go in']};
const pic=$('#pic'),msg=$('#form').message,sum=$('#sum');let make='',picks=[],auto='';
$('#makes').addEventListener('click',e=>{if(e.target.checked&&!make){make=e.target.value;write()}});
$('#makes').addEventListener('change',e=>{make=e.target.value;const [s,a]=PIC[make],i=new Image();i.alt=a;i.onload=()=>{pic.append(i);i.className='in';setTimeout(()=>{while(pic.children.length>1&&pic.firstChild!==pic.lastElementChild)pic.firstChild.remove()},650)};i.src=`assets/${s}.webp`;write()});
const S=['Vehicle Diagnostics','Scheduled Maintenance','Suspension Upgrades','Exhaust Replacement','Brake Upgrades','Transmission and Clutch Replacement','Engine Rebuilds and Swaps','Fuel System Upgrades','Fuel Injector Flow Test and Cleaning','Turbocharger and Supercharger Installation','Fine Tuning'];
for(const s of S){const k=document.createElement('button');k.type='button';k.textContent=s;k.setAttribute('aria-pressed','false');k.onclick=()=>{const o=k.getAttribute('aria-pressed')!=='true';k.setAttribute('aria-pressed',o);picks=o?[...picks,s]:picks.filter(x=>x!==s);write()};$('#list').append(k)}
function write(){const m=make?(make==='Another make'?'I drive another make.':`I drive a ${make}.`):'',p=picks.length?`I’m interested in: ${picks.join(', ')}.`:'',t=[m,p].filter(Boolean).join('\n');sum.textContent=t||'Nothing picked yet.';if(!msg.value||msg.value===auto){msg.value=t;auto=t}}
/* ---- form (preview only) and menu */
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,n=$('#note');if(!f.elements.name.value.trim()||!f.email.checkValidity()||!f.email.value){n.textContent='Please add your name and a valid email address.';(f.elements.name.value.trim()?f.email:f.elements.name).focus();return}n.textContent='Looks good. This is a preview, so nothing was sent.'});
const head=$('.head'),mb=$('.menu');mb.onclick=()=>{const o=head.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';size()};
$('#nav').addEventListener('click',()=>{if(head.classList.contains('open'))mb.click()});
window.__ff={get b(){return b},down,up};
})();
