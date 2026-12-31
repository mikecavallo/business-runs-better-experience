// The joint: a bolt runs down, torque climbs pulse by pulse (or smoothly, for a clutch), and the tool shuts off at the target.
const $=(s,r=document)=>r.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const J=(()=>{const hero=$('.hero'),cv=$('canvas',hero),X=cv.getContext('2d'),st=$('.stage'),rb=$('.read b'),em=$('.read em'),I={};
let W,H,D,k,cx,cy,base,topY,RUN=.1,END=.6,u0=0,mode='idle',on=false,p=0,q=0,x=0,tr=[],lift=1,mark=0,last=0,raf=0,tm=0,pul=0,spike=0,cur,T=30,max=35,touched=false,vis=true;
const N=12,UP=212,TURN=28.2; // px of travel in the render, px per turn
for(const n in G){const i=new Image;i.onload=()=>{I[n]=i;need()};i.src='assets/'+n+'.webp'}
function lay(){D=Math.min(devicePixelRatio||1,2);const h=hero.getBoundingClientRect(),s=st.getBoundingClientRect();W=h.width;H=h.height;cv.width=W*D;cv.height=H*D;const small=W<=860;
 const d=$('.desk').getBoundingClientRect();base=d.top-h.top;RUN=small?.08:.1;END=small?.86:.62;
 k=small?Math.min(s.width/930,s.height/790):Math.min(s.width/900,(base-100)/780);cx=s.left-h.left+s.width/2;cy=base-491*k;topY=small?s.top-h.top+30:Math.max(330,H*.36);$('.read').style.top=small?s.top-h.top+16+'px':'';place();need()}
const Y=v=>base-(base-topY)*Math.min(1.02,v/max);
function place(){const g=$('.grab');g.style.top=Y(T)+'px';$('span',g).textContent=fmt(T)+' Nm'}
function spr(n,f,dy){const i=I[n],g=G[n];if(!i)return;X.drawImage(i,f%g.c*g.pw,(f/g.c|0)*g.ph,g.pw,g.ph,cx+g.x*k,cy+(g.y-383+dy)*k,g.w*k,g.h*k)}
function draw(){X.setTransform(D,0,0,D,0,0);X.clearRect(0,0,W,H);
 if(tr.length){X.beginPath();X.moveTo(0,base+1);for(const[a,b]of tr)X.lineTo(a*W,Y(b));X.lineTo(x*W,base+1);X.closePath();X.fillStyle='#a5d610';X.fill()}
 X.setLineDash([3,7]);X.beginPath();X.moveTo(W<=860?132:0,Y(T));X.lineTo(W,Y(T));X.strokeStyle='#17242e';X.lineWidth=2;X.stroke();X.setLineDash([]);
 const turn=p*UP/TURN+q/max*.35,dy=-UP*(1-p),jig=spike*1.6;
 spr('plates',0,0);
 // clamp load: the pressure cone under the bolt head, growing with torque
 if(p>=1&&q>0){const c=Math.pow(q/max,.8),B=[87,493],w=y=>y<236?146+(y-87)*.72*c:Math.max(72,146+149*.72*c-(y-236)*.82);X.save();X.globalAlpha=.28+.72*c;for(const s of[-1,1]){const g=X.createLinearGradient(cx+s*70*k,0,cx+s*330*k,0);g.addColorStop(0,'#c3f01c');g.addColorStop(.45,'rgba(165,214,16,.62)');g.addColorStop(1,'rgba(165,214,16,0)');X.fillStyle=g;X.beginPath();X.moveTo(cx+s*82*k,cy+B[0]*k);for(let y=B[0];y<=493;y+=8)X.lineTo(cx+s*w(y)*k,cy+y*k);X.lineTo(cx+s*71*k,cy+493*k);X.lineTo(cx+s*71*k,cy+236*k);X.lineTo(cx+s*82*k,cy+236*k);X.closePath();X.fill()}X.restore()}
 X.save();X.beginPath();X.rect(cx-83*k,cy+80*k,166*k,410*k);X.clip();const s=X.createLinearGradient(cx-83*k,0,cx+83*k,0);s.addColorStop(0,'rgba(0,0,0,.42)');s.addColorStop(.5,'rgba(0,0,0,.05)');s.addColorStop(1,'rgba(0,0,0,.42)');X.fillStyle=s;X.fillRect(cx-71*k,cy+84*k,142*k,405*k);X.restore();
 const lo=lift*lift*(3-2*lift)*-190;spr('socket',0,dy+lo-jig);
 spr('shank',Math.floor(((turn%1)+1)%1*20)%20,dy);
 spr('head',Math.floor((((turn*6)%1)+1)%1*10)%10,dy);
 if(mark>0){X.strokeStyle='#f4e21c';X.lineCap='round';X.lineWidth=11*k;X.beginPath();const A=[[24,-8],[22,46],[34,92],[36,128],[40,176]];let L=mark*(A.length-1);X.moveTo(cx+A[0][0]*k,cy+A[0][1]*k);for(let i=1;i<A.length&&L>0;i++,L--){const f=Math.min(1,L),a=A[i-1],b=A[i];X.lineTo(cx+(a[0]+(b[0]-a[0])*f)*k,cy+(a[1]+(b[1]-a[1])*f)*k)}X.stroke()}}
const need=()=>{if(!raf)raf=requestAnimationFrame(tick)};
function show(){rb.textContent=fmt(mode=='idle'&&!q?0:q);em.textContent=mode=='done'?(cur.shut?'Shut off':'Trigger released'):''}
const pk=n=>T*Math.pow(n/N,1.25);function trace(u){if(cur.y!='pulse')return T*(u<.15?u*.4:.06+(u-.15)/.85*.94);const n=Math.min(N-1,Math.floor(u*N)),f=u*N-n,lo=pk(n)*.62;return f<.22?lo+(pk(n+1)-lo)*f/.22:n==N-1?pk(N):pk(n+1)*(1-.38*Math.sqrt((f-.22)/.78))}
function push(v){tr.push([x,v])}
function tick(t){raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;let go=false;spike*=Math.exp(-dt*22);if(spike>.01)go=true;
 if(on&&mode!='done'){go=true;lift=Math.max(0,lift-dt*5);
  if(p<1){p=Math.min(1,p+dt/1.5);x=p*RUN;push(max*.012*(1+Math.sin(x*400)*.4))}
  else{const dur=cur.y=='pulse'?1.9:1.1,a=u0;tm+=dt;u0=Math.min(1,tm/dur);const m=Math.max(1,Math.ceil((u0-a)*W*.35));
   for(let i=1;i<=m;i++){const u=a+(u0-a)*i/m;x=RUN+(END-RUN)*u;q=trace(u);push(q)}
   if(cur.y=='pulse'){const n=Math.floor(u0*N);if(n!=pul){pul=n;spike=1}q=T*Math.pow(Math.min(N,n+1)/N,1.25)}
   if(tm>=dur){q=T;push(T);mode='done';on=false;end()}}}
 else if(mode=='done'){if(x<1){x=Math.min(1,x+dt*1.1);push(T);go=true}if(lift<1){lift=Math.min(1,lift+dt*2.6);go=true}else if(mark<1){mark=Math.min(1,mark+dt*3);go=true}}
 else if(mode=='back'){go=true;p-=dt*2.4;q=0;if(p<=0){p=0;mode='idle';lift=0;if(then){const f=then;then=null;f()}}}
 show();if(vis)draw();if(go&&vis)need()}
let then=null,auto=false;const btn=$('.run');
function lab(){btn.textContent=mode=='done'?'Run it again':on?'Tightening':p>0&&mode!='back'?'Hold to finish':'Hold to tighten';btn.classList.toggle('on',on)}
function end(){lab();J.onend&&J.onend()}
function start(a){touched=true;auto=a;if(mode=='done'){reset(()=>start(auto));return}if(mode=='back'){then=()=>start(auto);return}
 if(RM){p=1;q=T;x=1;lift=1;mark=1;tr=[[0,0],[RUN,max*.012],[END,T],[1,T]];mode='done';lab();show();need();return}
 mode='run';on=true;last=performance.now();lab();need()}
function stop(){then=null;if(!on)return;on=false;lab()}
function reset(f){tr=[];x=0;q=0;tm=0;u0=0;pul=0;mark=0;on=false;if(RM){p=0;lift=0;mode='idle';need();f&&f();return}lift=0;mode=p>0?'back':'idle';then=f||null;if(mode=='idle'&&f){then=null;f()}lab();last=performance.now();need()}
let dn=0;btn.addEventListener('pointerdown',e=>{if(e.button)return;dn=performance.now();try{btn.setPointerCapture(e.pointerId)}catch(_){}start(false)});
const upf=()=>{if(!dn)return;const s=performance.now()-dn;dn=0;if(s<320)auto=true;else if(!auto)stop()};btn.addEventListener('pointerup',upf);btn.addEventListener('pointercancel',upf);btn.addEventListener('contextmenu',e=>e.preventDefault());
btn.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();dn=performance.now();start(false)}});btn.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();upf()}});btn.addEventListener('click',e=>{if(e.detail==0&&!on&&mode!='done')start(true)});
addEventListener('resize',lay);if(window.ResizeObserver){const o=new ResizeObserver(lay);o.observe(st);o.observe(hero);o.observe($('.desk'))}
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){last=performance.now();need()}}).observe(hero);
const g=$('.grab');let gd=null;g.addEventListener('pointerdown',e=>{gd=e.clientY-Y(T)-hero.getBoundingClientRect().top;g.setPointerCapture(e.pointerId);e.preventDefault()});g.addEventListener('pointermove',e=>{if(gd==null)return;const y=e.clientY-gd-hero.getBoundingClientRect().top;J.ondrag((base-y)/(base-topY)*max)});['pointerup','pointercancel'].forEach(n=>g.addEventListener(n,()=>gd=null));
setTimeout(()=>{if(!touched&&!RM&&scrollY<200)start(true)},1500);
return{start,reset,lay,get touched(){return touched},tool(f,m,t){cur=f;max=m;T=t;if(W){place();if(mode!='idle'||p)reset();show();need()}},target(t){T=t;place();if(mode=='done'||q)reset();need()}}})();
function fmt(v){return v>=100?Math.round(v)+'':v>=10?(Math.round(v*2)/2).toFixed(1).replace('.0',''):(Math.round(v*10)/10).toFixed(1).replace('.0','')}
