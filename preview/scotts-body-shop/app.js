(()=>{
const $=s=>document.querySelector(s),hero=$('.hero'),P=$('#paint'),M=$('#mist'),C=$('#wheel'),p=P.getContext('2d'),m=M.getContext('2d'),c=C.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)'),D=Math.PI/180;
const COL=[['Red','#b81010'],['Orange','#ae4300'],['Green','#0f5c37'],['Teal','#0a5f6c'],['Blue','#1549ac'],['Plum','#6d1d5c'],['Black','#1a1d21']];
const small=Math.max(innerWidth,innerHeight)*Math.min(devicePixelRatio||1,1.5)<1500,s=small?'-m':'';
const load=n=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src='assets/'+n+'.webp'});
let I={},W,H,dpr,R,cx,cy,Q,a=-90,v=0,cur=0,auto=null,drag=null,ready=false,layers={},bins=new Int8Array(120).fill(-1),drops=[],puff=0,lag=0,last=0,raf=0,touched=false,full=0;

/* chips */
const chips=$('#chips');
COL.forEach(([n,h],i)=>{const b=document.createElement('button');b.type='button';b.style.setProperty('--c',h);b.setAttribute('aria-label','Paint it '+n.toLowerCase());b.onclick=()=>{touched=true;pick(i);coat()};chips.append(b)});
function pick(i){cur=i;document.documentElement.style.setProperty('--paint',COL[i][1]);[...chips.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i))}
pick(0);
function coat(){ // one full turn
  if(calm.matches||!ready){bins.fill(cur);repaint();wheel();return}
  drag=null;v=0;auto={from:a,to:a+372,t:0,d:2.5};go()}

/* layers: the same door, worn or in any color */
function cover(g,i){const n=W<861,k=Math.max(W/i.width,H/i.height)*(n?1.4:1),w=i.width*k,h=i.height*k;g.drawImage(i,n?-w*.42:(W-w)*.5,n?Math.max(H-h,Math.min(0,$(".copy").offsetTop+$(".copy").offsetHeight+10-.33*h)):(H-h)*.3,w,h)}
function layer(i){
  if(layers[i])return layers[i];
  const o=document.createElement('canvas');o.width=P.width;o.height=P.height;const g=o.getContext('2d');g.scale(dpr,dpr);
  if(i<0){g.fillStyle='#46545d';g.fillRect(0,0,W,H);I.worn&&cover(g,I.worn)}
  else{g.fillStyle=COL[i][1];g.fillRect(0,0,W,H);if(I.shade){g.globalCompositeOperation='multiply';cover(g,I.shade)}if(I.spec){g.globalCompositeOperation='screen';cover(g,I.spec)}}
  const k=Object.keys(layers);if(k.length>3)for(const q of k)if(q!=-1&&q!=cur){delete layers[q];break}
  return layers[i]=o}
function wedge(i,ang,half,al){ // ang: clockwise from "left"
  const t=(180+ang)*D,L=Math.hypot(W,H),x0=cx,y0=cy,A=t-half*D,B=t+half*D;
  let xs=[x0],ys=[y0];for(let k=0;k<=4;k++){const q=A+(B-A)*k/4;xs.push(x0+L*Math.cos(q));ys.push(y0+L*Math.sin(q))}
  const l=Math.max(0,Math.min(...xs)),r=Math.min(W,Math.max(...xs)),u=Math.max(0,Math.min(...ys)),d=Math.min(H,Math.max(...ys));if(r<=l||d<=u)return;
  p.save();p.globalAlpha=al;p.beginPath();p.moveTo(xs[0],ys[0]);for(let k=1;k<xs.length;k++)p.lineTo(xs[k],ys[k]);p.closePath();p.clip();
  const o=layer(i),X=Math.floor(l*dpr),Y=Math.floor(u*dpr),w=Math.min(P.width-X,Math.ceil((r-l)*dpr)+1),h=Math.min(P.height-Y,Math.ceil((d-u)*dpr)+1);
  p.setTransform(1,0,0,1,0,0);p.drawImage(o,X,Y,w,h,X,Y,w,h);p.restore()}
function repaint(){
  p.setTransform(1,0,0,1,0,0);p.globalAlpha=1;p.drawImage(layer(-1),0,0);p.setTransform(dpr,0,0,dpr,0,0);
  const f=bins[0];if(f>=0&&bins.every(b=>b===f)){p.drawImage(layer(f),0,0,W,H);return}
  for(const [h,al] of [[7,.25],[4.5,.4],[2.2,1]])bins.forEach((b,k)=>{if(b>=0)wedge(b,k*3+1.5,h,al)})}
function spray(from,to){
  let n=Math.min(lag>.024?2:5,Math.max(1,Math.ceil(Math.abs(to-from)/1.6)));const st=(to-from)/n,w=Math.abs(st);if(!w)return;
  for(let k=1;k<=n;k++){const g=from+st*k;
    for(const [h,al] of [[14,.045],[9.5,.10],[5,.24]])wedge(cur,g,h,1-Math.pow(1-al,w));
    }
  for(let g=0;g<=Math.abs(to-from);g+=1.5){const q=from+Math.sign(to-from)*g;bins[Math.floor((((q%360)+360)%360)/3)%120]=cur}
  puff=Math.min(1,puff+.25+w*.08);
  if(bins.every(b=>b===cur)){full+=w*n;if(full>26){full=0;wedgeFinish()}}else full=0}
function wedgeFinish(){p.globalAlpha=1;p.drawImage(layer(cur),0,0,W,H);if(!auto&&drag)pick((cur+1)%COL.length);else done=true}
let done=false;

/* wheel */
function word(t,mid,rad,up,fs){
  c.font=fs+'px Fon,Georgia,serif';c.textAlign='center';c.textBaseline='alphabetic';const ch=[...t],wd=ch.map(x=>c.measureText(x).width+fs*.05),tot=wd.reduce((x,y)=>x+y,0);let g=-tot/2;
  ch.forEach((x,k)=>{const q=(g+wd[k]/2)/rad;g+=wd[k];c.save();c.rotate(up?mid+q:mid-q);c.translate(0,up?-rad:rad);c.fillStyle='rgba(255,255,255,.9)';c.fillText(x,.6,1.1);c.fillStyle=COL[cur][1];c.fillText(x,0,0);c.restore()})}
function frame(img,cols,n,step,size,ang){
  if(!img)return;const w=img.width/cols,T=n*step,q=((ang%T)+T)%T,i=Math.floor(q/step),f=q/step-i;
  const one=(k,res,al)=>{k%=n;c.save();c.globalAlpha=al;c.rotate(res*D);c.drawImage(img,(k%cols)*w,Math.floor(k/cols)*w,w,w,-size/2,-size/2,size,size);c.restore()};
  one(i,f*step,1);if(f>.02)one(i+1,(f-1)*step,f)}
function wheel(){
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,Q,Q);c.translate(Q/2,Q/2);const S=2.72*R,G=1.5*R;
  c.save();c.translate(R*.05,R*.10);c.rotate(a*D);c.globalAlpha=.55;I.rs&&c.drawImage(I.rs,-S/2,-S/2,S,S);I.gs&&c.drawImage(I.gs,-G/2,-G/2,G,G);c.restore();
  frame(I.ring,3,5,9,S,a);c.save();c.rotate(a*D);word("Scott’s",0,R*.775,true,R*.205);word('Body Shop',0,R*.895,false,R*.205);c.restore();frame(I.gun,6,24,15,G,a)}
function mist(dt){
  m.setTransform(M.width/W,0,0,M.height/H,0,0);m.clearRect(0,0,W,H);if(puff<.01&&!drops.length)return;
  const t=(180+a)*D,x=cx+Math.cos(t)*R*.43,y=cy+Math.sin(t)*R*.43,L=R*2.5,h=COL[cur][1],rgb=[1,3,5].map(k=>Math.round(parseInt(h.slice(k,k+2),16)*.72+255*.28)).join();
  if(puff>.01){const g=m.createRadialGradient(x,y,0,x,y,L);g.addColorStop(0,`rgba(${rgb},.55)`);g.addColorStop(.25,`rgba(${rgb},.26)`);g.addColorStop(1,`rgba(${rgb},0)`);m.fillStyle=g;
    for(const q of [15,12,9,6,3]){m.globalAlpha=puff*.38;m.beginPath();m.moveTo(x,y);m.arc(x,y,L,t-q*D,t+q*D);m.fill()}
    for(let k=0;k<puff*5;k++){const q=t+(Math.random()+Math.random()-1)*17*D,s=R*(2.4+Math.random()*2.6);drops.push([x,y,Math.cos(q)*s,Math.sin(q)*s,.35+Math.random()*.35,.7+Math.random()*1.5])}}
  m.fillStyle=`rgb(${rgb})`;drops=drops.filter(d=>(d[4]-=dt)>0);for(const d of drops){d[0]+=d[2]*dt;d[1]+=d[3]*dt;m.globalAlpha=Math.min(.7,d[4]*2);m.beginPath();m.arc(d[0],d[1],d[5],0,7);m.fill()}m.globalAlpha=1}

function size(){
  const r=hero.getBoundingClientRect();if(W===r.width&&H===r.height&&dpr)return;W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,1.5);
  P.width=Math.round(W*dpr);P.height=Math.round(H*dpr);M.width=Math.round(W*.6);M.height=Math.round(H*.6);layers={};
  if(W<861){const top=$('.copy').offsetTop+$('.copy').offsetHeight,bot=$('.ctl').offsetTop,h=bot-top;R=Math.min((W-8)/2.72,(h+26)/2.72);cx=W/2;cy=top+h/2+1}
  else{R=Math.min(H*.325,W*.185);cx=W*.735;cy=H*.5}
  Q=Math.ceil(R*2.95);C.width=C.height=Math.round(Q*dpr);Object.assign(C.style,{width:Q+'px',height:Q+'px',left:cx-Q/2+'px',top:cy-Q/2+'px'});
  repaint();wheel()}

function tick(now){
  raf=0;const dt=Math.min(.04,(now-last)/1000||.016);last=now;lag=lag*.8+dt*.2;const b=a;
  if(auto){auto.t+=dt;const k=Math.min(1,auto.t/auto.d),e=k<.5?2*k*k:1-2*(1-k)*(1-k);a=auto.from+(auto.to-auto.from)*e;if(k===1)auto=null}
  else if(drag){a+=drag.want;v=v*.6+(drag.want/dt)*.4;drag.want=0}
  else if(Math.abs(v)>2){a+=v*dt;v*=Math.exp(-dt*2.6)}else v=0;
  const mv=Math.abs(a-b)>.01;if(mv)spray(b,a);if(!auto&&!drag&&mv&&bins.every(x=>x===cur))wedgeFinish();puff*=Math.exp(-dt*(mv?1.2:7));if(puff<.01)puff=0;
  mist(dt);if(mv||done)wheel();done=false;
  if(auto||drag||v||puff||drops.length)go()}
function go(){if(!raf&&!document.hidden){raf=requestAnimationFrame(tick)}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=performance.now();go()}});

const angle=e=>{const r=hero.getBoundingClientRect();return Math.atan2(e.clientY-r.top-cy,e.clientX-r.left-cx)/D};
C.addEventListener('pointerdown',e=>{if(e.button)return;touched=true;auto=null;v=0;drag={id:e.pointerId,q:angle(e),want:0};C.setPointerCapture(e.pointerId);C.classList.add('on');last=performance.now();go()});
C.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const q=angle(e);let d=q-drag.q;d-=360*Math.round(d/360);drag.q=q;drag.want+=Math.max(-60,Math.min(60,d));go()});
const up=e=>{if(!drag||e.pointerId!==drag.id)return;if(drag.want){const b=a;a+=drag.want;spray(b,a)}drag=null;C.classList.remove('on');if(calm.matches)v=0;v=Math.max(-420,Math.min(420,v));wheel();go()};
C.addEventListener('pointerup',up);C.addEventListener('pointercancel',up);
C.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!k)return;e.preventDefault();touched=true;drag=null;if(calm.matches){const b=a;a+=k*15;spray(b,a);puff=0;wheel()}else{const to=(auto?auto.to:a)+k*24;auto={from:a,to,t:0,d:.45};last=performance.now();go()}});

(async()=>{
  size();
  const n=['worn','shade','spec','ring','gun','rs','gs'],f=n.map((x,i)=>i<5?x+s:x);
  await Promise.all([...n.map(async(x,i)=>{I[x]=await load(f[i])}),document.fonts.load('40px Fon').catch(()=>{})]);
  for(const x of n)try{await I[x]?.decode()}catch{}
  ready=true;layers={};
  if(calm.matches){a=100;for(let k=0;k<120;k++){const q=k*3;if(q<=100||q>=262)bins[k]=0}}
  if(touched){bins.fill(cur)}
  repaint();wheel();hero.classList.add('ok');
  if(!calm.matches&&!touched)setTimeout(()=>{if(!touched){last=performance.now();auto={from:a,to:104,t:0,d:3};go()}},350)
})();
let rz;new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(size,60)}).observe(hero);
document.fonts.ready.then(()=>{W=0;size()});
window.__s=()=>({a,cur,bins:[...bins],R,cx,cy});

/* deadline */
const days=$('#days'),msg=$('#m'),F=$('#form'),st=$('#st');let day=null,mine='';
const now=new Date;for(let i=1;i<=14;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i),b=document.createElement('button'),sun=d.getDay()===0;b.type='button';
  b.innerHTML=`${d.toLocaleDateString('en-US',{weekday:'short'})}<b>${d.getDate()}</b>${sun?'Closed':d.toLocaleDateString('en-US',{month:'short'})}`;b.disabled=sun;b.setAttribute('aria-pressed','false');
  b.onclick=()=>{const on=day===b;[...days.children].forEach(x=>x.setAttribute('aria-pressed','false'));day=on?null:b;if(!on)b.setAttribute('aria-pressed','true');b.t=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});note()};days.append(b)}
function note(){const t=[day&&`I need my vehicle back by ${day.t}.`,$('#come').checked&&'I’d like you to come to me.'].filter(Boolean).join(' ');$('#sum').textContent=t||'Pick a day and it goes into your message.';if(!msg.value||msg.value===mine){msg.value=t;mine=t}}
$('#come').onchange=note;
F.addEventListener('submit',e=>{e.preventDefault();let bad=null;for(const i of F.querySelectorAll('[required]')){const ok=i.value.trim()&&i.checkValidity();i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=i}
  if(bad){st.textContent=bad.id==='e'&&bad.value?'Please check the email address.':'Please fill in your name, email, and message.';bad.focus()}else st.textContent='Looks good. This is a preview, so nothing was sent.'});
F.addEventListener('input',e=>e.target.removeAttribute('aria-invalid'));
})();
