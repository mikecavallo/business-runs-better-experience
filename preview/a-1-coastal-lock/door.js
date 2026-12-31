/* Which key is it? A bunch of keys on a reel, a deadbolt, and a door. Oblique projection, so a key can lie flat, point into the lock and turn. */
(()=>{const $=s=>document.querySelector(s),R=matchMedia('(prefers-reduced-motion:reduce)').matches,T=Math.PI*2,dc=$('#door'),kc=$('#keys'),fc=$('#frame'),fx=fc.getContext('2d'),st=$('.hero'),d=dc.getContext('2d'),k=kc.getContext('2d');
let W,H,q,S,L,rest,ring,raf=0,last=0,vis=true,open=false,tries=0,act=null,st0=null,plug=0,busy=false,drag=null,mx=0,my=0,opened=0;
const lerp=(a,b,t)=>a+(b-a)*t,sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},cl=(x,a,b)=>Math.max(a,Math.min(b,x));
/* ---- keys: outline runs from the bow (hole at 0,0) to the tip ---- */
const NI=['#f6f7f5','#c3c8c9','#7e878b','#3f474b'],BR=['#fff0b8','#dfb65a','#a87822','#573a0c'],BL=['#a9c6ff','#2f6cf4','#0b3fc4','#06226e'],CU=['#f6cda6','#bd7744','#7d4522','#3e200e'];
const K=[{b:'round',c:BR,cut:[3,9,5,11,6]},{b:'car',c:NI,cut:[6,3,8,4,9]},{b:'hex',c:NI,cut:[8,4,10,3,7]},{b:'sq',c:BL,cut:[4,10,6,8,3],tag:'A-1'},{b:'clover',c:BR,cut:[9,5,3,10,6]},{b:'small',c:NI,cut:[5,8,4,7,5],s:.74},{b:'round',c:CU,cut:[7,3,9,6,4],s:.92}];
K.forEach((o,i)=>{o.a=T/4;o.v=0;o.i=i;o.tried=false;o.roll=.4*Math.sin(i*2.3);o.path=shape(o)});
function shape(o){const p=new Path2D(),s=o.s||1,B=c=>c*s;/* bow */
 if(o.b=='hex'){for(let i=0;i<6;i++){const a=i*T/6+T/12,x=B(12+36*Math.cos(a)),y=B(36*Math.sin(a));i?p.lineTo(x,y):p.moveTo(x,y)}p.closePath()}
 else if(o.b=='sq')p.roundRect(B(-22),B(-32),B(66),B(64),B(15));
 else if(o.b=='car')p.roundRect(B(-24),B(-31),B(84),B(62),[B(26),B(12),B(12),B(26)]);
 else if(o.b=='clover'){for(const[x,y]of[[-2,0],[24,-19],[24,19]]){p.moveTo(B(x+21),B(y));p.arc(B(x),B(y),B(21),0,T)}p.rect(B(8),B(-16),B(34),B(32))}
 else{p.ellipse(B(14),0,B(35),B(32),0,0,T)}
 o.hole=new Path2D();o.hole.arc(0,0,B(7.5),0,T);o.sh=B(o.b=='car'?60:46);o.len=B(158);
 const x0=o.sh-B(6),b=new Path2D();b.moveTo(x0,B(-12));b.lineTo(o.sh+B(8),B(-12));b.lineTo(o.sh+B(8),B(-10));b.lineTo(o.len-B(9),B(-10));b.lineTo(o.len,B(-2));b.lineTo(o.len-B(5),B(5));let x=o.len-B(9);const st=(o.len-o.sh-B(24))/5;for(let i=4;i>=0;i--){const dp=B(11-o.cut[i]);x-=st*.28;b.lineTo(x,dp);x-=st*.44;b.lineTo(x,dp);x-=st*.28;b.lineTo(x,B(11))}b.lineTo(o.sh+B(8),B(11));b.lineTo(o.sh+B(8),B(14));b.lineTo(x0,B(14));b.closePath();o.blade=b;
 o.gr=new Path2D();o.gr.roundRect(o.sh+B(6),B(-5.4),o.len-o.sh-B(16),B(3.4),1);return p}
/* u: bow to tip, w: across the key, t: thickness, all as screen vectors */
function key(o,x,y,u,w,t,hide,dim){k.save();const g=(ox,oy)=>k.setTransform(q*u[0]*S,q*u[1]*S,q*w[0]*S,q*w[1]*S,q*(x+ox),q*(y+oy));
 const lay=(ox,oy,f)=>{g(ox,oy);k.save();if(hide<1){const c=new Path2D();c.rect(-90,-90,90+o.sh+4+(o.len-o.sh)*hide,180);k.clip(c)}f();k.restore()},car=o.b=='car';
 const tn=5.5*S,n=5;for(let i=n;i>0;i--)lay(-t[0]*tn*i/n,-t[1]*tn*i/n,()=>{k.fillStyle=i==n?o.c[3]:o.c[2];k.fill(o.blade);k.fillStyle=car?(i==n?'#050607':'#191c1f'):(i==n?o.c[3]:o.c[2]);k.fill(o.path)});
 lay(0,0,()=>{const m=Math.sin(Math.atan2(u[1],u[0])*2+o.roll*2)*.5+.5,G=k.createLinearGradient(-40,-34,70,40);G.addColorStop(0,o.c[1]);G.addColorStop(cl(.12+m*.5,0,1),o.c[0]);G.addColorStop(cl(.34+m*.5,0,1),o.c[1]);G.addColorStop(1,o.c[2]);
  const G2=k.createLinearGradient(0,-12,0,14);G2.addColorStop(0,o.c[0]);G2.addColorStop(.3,o.c[1]);G2.addColorStop(1,o.c[2]);k.fillStyle=G2;k.fill(o.blade);k.fillStyle=o.c[3];k.globalAlpha=.55;k.fill(o.gr);k.globalAlpha=1;
  if(car){const C=k.createLinearGradient(-20,-30,40,34);C.addColorStop(0,'#5a6167');C.addColorStop(.3+m*.2,'#2b3034');C.addColorStop(1,'#101214');k.fillStyle=C;k.fill(o.path);k.fillStyle='#0a0b0c';k.beginPath();k.roundRect(14,-20,34,17,5);k.roundRect(14,3,34,17,5);k.fill();k.fillStyle='#cfd6da';k.beginPath();k.arc(31,-10,3.4,Math.PI,0);k.rect(26,-10,10,7);k.fill();k.fillStyle='#e23a2e';k.beginPath();k.arc(31,11.5,4,0,T);k.fill()}
  else{k.fillStyle=G;k.fill(o.path);k.strokeStyle='rgba(255,255,255,.55)';k.lineWidth=1.1;k.stroke(o.path);if(o.tag){k.fillStyle='#ffe500';k.font='italic 900 25px Sansita,sans-serif';k.textAlign='center';k.save();k.translate(27,0);k.rotate(-T/4);k.fillText(o.tag,0,9);k.restore()}else{k.strokeStyle=o.c[2];k.globalAlpha=.5;k.beginPath();const z=o.s||1;k.ellipse(18*z,0,22*z,20*z,0,-1.2,1.2);k.stroke();k.globalAlpha=1}}
  k.fillStyle='rgba(6,14,34,.92)';k.fill(o.hole);if(dim){k.globalAlpha=.42;k.fillStyle='#081433';k.fill(o.path);k.fill(o.blade)}});k.restore()}
/* ---- the door ---- */
const nickel=(c,x,y,a)=>{const g=c.createConicGradient(a,x,y),v=['#8d9598','#f7f8f6','#a6adaf','#6d767a','#dfe3e2','#ffffff','#939b9e','#666f73','#c9cecd','#8d9598'];v.forEach((z,i)=>g.addColorStop(i/(v.length-1),z));return g};
function disc(c,x,y,r,a){c.fillStyle=nickel(c,x,y,a);c.beginPath();c.arc(x,y,r,0,T);c.fill()}
function paint(){d.setTransform(q,0,0,q,0,0);let g=d.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0a2f9c');g.addColorStop(.55,'#0d3fc6');g.addColorStop(1,'#07236f');d.fillStyle=g;d.fillRect(0,0,W,H);
 /* brush marks */let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<W/1.6;i++){d.fillStyle=r()<.5?`rgba(255,255,255,${r()*.028})`:`rgba(0,0,20,${r()*.05})`;d.fillRect(r()*W,r()*H*.6-40,1+r()*1.5,H*(.3+r()*.7))}
 const wide=W>760,stile=wide?250*S:118*S,panel=(x,y,w,h)=>{for(const[i,c1,c2]of[[0,'rgba(0,6,40,.55)','rgba(140,175,255,.5)'],[9*S,'rgba(120,160,255,.28)','rgba(0,8,50,.45)'],[24*S,'rgba(0,6,40,.4)','rgba(150,185,255,.34)']]){const a=x+i,b=y+i,e=w-2*i,f=h-2*i,t=7*S;d.fillStyle=c1;d.beginPath();d.moveTo(a,b+f);d.lineTo(a,b);d.lineTo(a+e,b);d.lineTo(a+e-t,b+t);d.lineTo(a+t,b+t);d.lineTo(a+t,b+f-t);d.fill();d.fillStyle=c2;d.beginPath();d.moveTo(a+e,b);d.lineTo(a+e,b+f);d.lineTo(a,b+f);d.lineTo(a+t,b+f-t);d.lineTo(a+e-t,b+f-t);d.lineTo(a+e-t,b+t);d.fill()}};
 const pr=L.x-stile*.62;if(wide){panel(-60,-60,pr*.5+20,H*.56);panel(pr*.5,-60,pr*.5,H*.56);panel(-60,H*.6,pr*.5+20,H);panel(pr*.5,H*.6,pr*.5,H)}else{panel(-60,-60,pr+60,H*.5);panel(-60,H*.58,pr+60,H)}
 const e=Math.min(W-10,L.x+stile*.62);
 const light=c=>{const g=c.createRadialGradient(L.x-60*S,L.y-210*S,10,L.x-60*S,L.y-60*S,Math.max(W,H)*.78);g.addColorStop(0,'rgba(255,238,170,.5)');g.addColorStop(.3,'rgba(255,225,140,.16)');g.addColorStop(.62,'rgba(2,8,40,.22)');g.addColorStop(1,'rgba(1,4,24,.76)');c.fillStyle=g;c.fillRect(0,0,W,H)};light(d);d.clearRect(e,0,W,H);
 fx.setTransform(q,0,0,q,0,0);fx.clearRect(0,0,W,H);g=fx.createLinearGradient(e,0,W,0);g.addColorStop(0,'#04103c');g.addColorStop(.06,'#d9d5ca');g.addColorStop(.14,'#fffdf6');g.addColorStop(.3,'#cfcabd');g.addColorStop(1,'#a19c90');fx.fillStyle=g;fx.fillRect(e,0,W,H);fx.globalCompositeOperation='source-atop';light(fx);fx.globalCompositeOperation='source-over';
 /* deadbolt */const{x,y}=L,R1=74*S;d.save();d.shadowColor='rgba(0,2,24,.75)';d.shadowBlur=30*S;d.shadowOffsetX=-12*S;d.shadowOffsetY=20*S;disc(d,x,y,R1,.4);d.restore();for(let i=7;i>0;i--)disc(d,x-i*.62*S,y+i*.5*S,R1,1+i*.05);disc(d,x,y,R1,.4);d.strokeStyle='rgba(255,255,255,.7)';d.lineWidth=1.4;d.beginPath();d.arc(x,y,R1-1,0,T);d.stroke();disc(d,x,y,R1*.8,2.2);d.strokeStyle='rgba(20,28,34,.5)';d.lineWidth=2*S;d.beginPath();d.arc(x,y,R1*.8,0,T);d.stroke();for(let i=0;i<34;i++){d.strokeStyle=`rgba(${i%2?255:30},${i%2?255:36},${i%2?255:42},.07)`;d.lineWidth=.8;d.beginPath();d.arc(x,y,R1*(.36+i*.0128),0,T);d.stroke()}
 /* knob */const ky=y+232*S;if(W>760){d.save();d.shadowColor='rgba(0,2,24,.8)';d.shadowBlur=40*S;d.shadowOffsetX=-20*S;d.shadowOffsetY=30*S;disc(d,x,ky,64*S,.6);d.restore();disc(d,x,ky,64*S,.6);g=d.createRadialGradient(x+16*S-30*S,ky-34*S,4,x-4*S,ky+4*S,62*S);g.addColorStop(0,'#fff');g.addColorStop(.18,'#eef0ee');g.addColorStop(.5,'#a9b0b2');g.addColorStop(.8,'#596266');g.addColorStop(.93,'#9aa2a5');g.addColorStop(1,'#3d454a');d.fillStyle=g;d.beginPath();d.arc(x-9*S,ky+7*S,55*S,0,T);d.fill()}}
function face(){const{x,y}=L,r=31*S;k.setTransform(q,0,0,q,0,0);k.save();k.translate(x,y);k.rotate(plug);disc(k,0,0,r,1.2-plug*.6);k.strokeStyle='rgba(20,26,30,.8)';k.lineWidth=2*S;k.beginPath();k.arc(0,0,r,0,T);k.stroke();k.fillStyle='#07090c';k.beginPath();k.moveTo(-3.4*S,-15*S);k.lineTo(3.2*S,-15*S);k.lineTo(3.2*S,-6*S);k.lineTo(5.6*S,-3*S);k.lineTo(3.2*S,0);k.lineTo(3.2*S,15*S);k.lineTo(-3.4*S,15*S);k.lineTo(-3.4*S,6*S);k.lineTo(-1*S,3*S);k.lineTo(-3.4*S,0);k.closePath();k.fill();k.strokeStyle='rgba(255,255,255,.5)';k.lineWidth=1;k.stroke();k.restore()}
/* pose of the working key; p: 0 in the hand, 1 lined up with the lock */
const IN=[-.64,.46];
function pose(o,p,depth,turn){const a=o.a,fl=[Math.cos(a),Math.sin(a)],fw=[-Math.sin(a),Math.cos(a)],e=sm(p),cs=Math.cos(turn),sn=Math.sin(turn);const u=[lerp(fl[0],-IN[0],e),lerp(fl[1],-IN[1],e)],w=[lerp(fw[0],-sn,e),lerp(fw[1],cs,e)],t=[lerp(.35,cs,e),lerp(.6,sn,e)];return{u,w,t}}
function draw(){k.setTransform(q,0,0,q,0,0);k.clearRect(0,0,W,H);if(opened)return;face();
 const lift=0;
 /* reel cord */const wd=W>760,x0=rest.x+(wd?40:-6)*S,y0=wd?0:206,sag=Math.max(0,60*S-Math.hypot(ring.x-rest.x,ring.y-rest.y)*.2);k.strokeStyle='rgba(2,8,34,.6)';k.lineWidth=4*S;k.beginPath();k.moveTo(x0,y0);k.quadraticCurveTo((x0+ring.x)/2+sag*.2,(y0+ring.y)/2+sag*.3,ring.x,ring.y-30*S);k.stroke();k.strokeStyle='#ffe500';k.lineWidth=2.4*S;k.stroke();
 k.fillStyle='#0b3fc4';k.strokeStyle='#ffe500';k.lineWidth=4*S;k.beginPath();k.arc(x0,y0,(wd?46:27)*S,0,T);k.fill();k.stroke();k.fillStyle='#ffe500';k.font=`italic 900 ${(wd?24:19)*S}px Sansita,sans-serif`;k.textAlign='center';k.fillText('A-1',x0,y0+(wd?26:7)*S);
 const rr=30*S,hold=act&&st0;/* ring, far half */k.strokeStyle='#4d565b';k.lineWidth=7*S;k.beginPath();k.arc(ring.x,ring.y,rr,Math.PI,T);k.stroke();
 const at=o=>({x:ring.x+rr*Math.cos(lerp(o.a,T/4,.3)),y:ring.y+rr*Math.sin(lerp(o.a,T/4,.3))});
 const sorted=[...K].sort((a,b)=>(a==act)-(b==act)||(b.tried-a.tried)||a.i-b.i);
 for(const o of sorted){if(o==act&&hold)continue;const c=at(o),z=Math.cos(o.roll+Math.sin(o.a*3+o.i)*.35),fl=[Math.cos(o.a),Math.sin(o.a)];k.save();k.setTransform(q,0,0,q,0,0);key(o,c.x,c.y,fl,[-fl[1]*z,fl[0]*z],[.35,.7],1,o.tried);k.restore();k.globalAlpha=1-lift}
 k.setTransform(q,0,0,q,0,0);const g=k.createLinearGradient(ring.x-rr,ring.y-rr,ring.x+rr,ring.y+rr);g.addColorStop(0,'#fff');g.addColorStop(.4,'#aeb6b9');g.addColorStop(1,'#5b6569');k.strokeStyle=g;k.lineWidth=6*S;k.beginPath();k.arc(ring.x,ring.y,rr,0,T);k.stroke();k.strokeStyle='rgba(20,26,30,.5)';k.lineWidth=1.2;k.beginPath();k.arc(ring.x,ring.y,rr,0,T);k.stroke();
 if(hold){const s=st0,P=pose(act,s.p,s.d,s.t),vis=1-s.d;key(act,s.x,s.y,P.u,P.w,P.t,vis,false)}k.globalAlpha=1}
/* where the bow sits for a given pose, so that the blade meets the keyhole */
function bow(o,p,dp){const P=pose(o,p,dp,0),l=(o.sh+4+(o.len-o.sh)*(1-dp))*S;return{x:L.x-P.u[0]*l,y:L.y-P.u[1]*l}}
/* ---- moving ---- */
let seq=null,rx=0,ry=0,rv={x:0,y:0};
const say=t=>$('#say').textContent=t;
function begin(o,from){act=o;busy=true;tries++;const good=tries>=3;seq={o,t:0,good,x0:from.x,y0:from.y,a0:o.a};st0={x:from.x,y:from.y,p:0,d:0,t:0};say('Trying it');kick()}
function run(dt){const s=seq;s.t+=dt;const t=s.t,o=s.o;const A=.55,B=.35,full=s.good?1:.46;const goalA=Math.atan2(-IN[1],-IN[0]);
 if(t<A){const e=sm(t/A);o.a=lerp(s.a0,goalA,e);st0.p=e;const b=bow(o,e,0);st0.x=lerp(s.x0,b.x,e);st0.y=lerp(s.y0,b.y,e)}
 else if(t<A+B){st0.p=1;st0.d=full*sm((t-A)/B)}
 else if(!s.good){const z=t-A-B;st0.d=full;if(z<.75){st0.t=Math.sin(z*T*3.4)*.16*(1-z/.75);plug=st0.t*.3}else{const e=sm((z-.75)/.3);plug=0;st0.t=0;st0.d=full*(1-e);if(!s.said){s.said=1;say(tries==1?'Wrong key. Drag another one over.':'Not that one either.')}if(z>1.1){o.tried=true;o.a=goalA;ring.x=st0.x;ring.y=st0.y;act=null;st0=null;seq=null;busy=false}}}
 else{const z=t-A-B;st0.d=1;const e=sm(z/.5);st0.t=plug=e*T/4;if(z>.55&&!open){open=true;draw();stamp();opened=1;say('That’s the one. Come on in.');st.classList.add('open');$('#next').textContent='Lock it again'}if(open&&z>.9){seq=null;busy=false}}
 if(st0){const b=st0.p>=1?bow(o,1,st0.d):st0;st0.x=b.x;st0.y=b.y;ring.x=lerp(ring.x,st0.x,Math.min(1,dt*18));ring.y=lerp(ring.y,st0.y,Math.min(1,dt*18))}}
function step(dt){const ox=ring.x,oy=ring.y;if(seq)run(dt);else if(drag){const n=near();ring.x+=(mx-ring.x)*Math.min(1,dt*20);ring.y+=(my-ring.y)*Math.min(1,dt*20)}else{rv.x+=((rest.x-ring.x)*70-rv.x*9)*dt;rv.y+=((rest.y-ring.y)*70-rv.y*9)*dt;ring.x+=rv.x*dt;ring.y+=rv.y*dt}
 const vx=(ring.x-ox)/dt,vy=(ring.y-oy)/dt,ax=cl((vx-rx)/dt,-9000,9000),ay=cl((vy-ry)/dt,-9000,9000);rx=vx;ry=vy;let e=0;const N=K.length;
 K.forEach((o,i)=>{if(act==o&&st0)return;let tgt=T/4+(i-(N-1)/2)*-.235;if(drag&&act==o){const f=near();const g=Math.atan2(L.y-ring.y,L.x-ring.x);let df=((g-T/4+Math.PI)%T+T)%T-Math.PI;tgt=T/4+df*(.35+.65*f);o.v+=((tgt-o.a)*160-o.v*18)*dt}
  else{const l=95*S;o.v+=(-34*Math.sin(o.a-tgt)+(ax*Math.sin(o.a)-ay*Math.cos(o.a))/l*.32-o.v*(1.9+.12*i))*dt}o.v=cl(o.v,-16,16);o.a+=o.v*dt;e+=Math.abs(o.v)+Math.abs(o.a-tgt)*.3});
 for(let i=1;i<N;i++){const a=K[i-1],b=K[i],g=a.a-b.a;if(g<.09&&a!=act&&b!=act){const f=(.09-g)*.5;a.a+=f;b.a-=f;const m=(a.v+b.v)/2;a.v=m+.4*Math.abs(a.v-m);b.v=m-.4*Math.abs(b.v-m)}}
 return e+Math.hypot(rv.x,rv.y)*.01+Math.hypot(rest.x-ring.x,rest.y-ring.y)*.02}
const near=()=>cl(1-(Math.hypot(ring.x-L.x,ring.y-L.y)-170*S)/(260*S),0,1);
function loop(t){raf=0;if(!vis){last=0;return}let dt=last?Math.max(.004,Math.min(.05,(t-last)/1e3)):.016;last=t;let e=0;const n=dt>.02?2:1;for(let i=0;i<n;i++)e=step(dt/n);draw();if(drag&&act&&!seq&&tipDist()<62*S){const o=act;drag=null;begin(o,{x:ring.x,y:ring.y})}if(raf){last=t;return}if(seq||drag||(!open&&e>.035))raf=requestAnimationFrame(loop);else last=0}
const kick=()=>{if(!raf&&vis){last=0;raf=requestAnimationFrame(loop)}};
const tipDist=()=>{const o=act,l=o.len*S;return Math.hypot(ring.x+Math.cos(o.a)*l-L.x,ring.y+Math.sin(o.a)*l-L.y)};
function next(){if(open)return again();if(busy||drag)return;const o=[3,1,4,0,2,5,6].map(i=>K[i]).find(o=>!o.tried&&(tries>1?true:o.i!=3))||K[3];const w=tries>=2&&!K[3].tried?K[3]:o;if(R){tries++;if(tries>=3){open=true;opened=1;st.classList.add('open');say('That’s the one. Come on in.');$('#next').textContent='Lock it again'}else{w.tried=true;say(tries==1?'Wrong key. Try another one.':'Not that one either.')}draw();return}begin(w,{x:ring.x,y:ring.y})}
/* the keys stay in the lock and swing with the door */const stamp=()=>{d.setTransform(1,0,0,1,0,0);d.drawImage(kc,0,0)};
function again(){paint();open=false;opened=0;plug=0;tries=0;seq=null;st0=null;act=null;busy=false;K.forEach(o=>{o.tried=false});st.classList.remove('open');$('#next').textContent='Try the next key';say('Drag a key to the lock.');ring.x=rest.x;ring.y=-150*S;rv.x=120;rv.y=0;R?(ring.y=rest.y,draw()):kick()}
/* ---- pointer ---- */
const pt=e=>{const r=kc.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
function pick(p){let b=null,m=1e9;const rr=30*S;for(const o of K){if(o.tried)continue;const c=Math.cos(o.a),s=Math.sin(o.a),x=p.x-ring.x-c*rr,y=p.y-ring.y-s*rr,l=cl(x*c+y*s,0,o.len*S),dd=Math.hypot(x-c*l,y-s*l);if(dd<m){m=dd;b=o}}return m<34*S+10||Math.hypot(p.x-ring.x,p.y-ring.y)<60*S?b:null}
kc.addEventListener('pointerdown',e=>{if(busy||open||R)return;const o=pick(pt(e));if(!o)return;const p=pt(e);act=o;drag={id:e.pointerId};mx=p.x;my=p.y-(e.pointerType=='mouse'?0:30);try{kc.setPointerCapture(e.pointerId)}catch(_){}kc.classList.add('grab');say('Take it to the lock');kick()});
kc.addEventListener('pointermove',e=>{const p=pt(e);if(drag){mx=p.x;my=p.y-(e.pointerType=='mouse'?0:30)}else if(e.pointerType=='mouse'&&!open)kc.style.cursor=pick(p)&&!busy?'grab':'default'});
const drop=()=>{kc.classList.remove('grab');if(drag){drag=null;act=null;rv.x=rx*.4;rv.y=ry*.4;kick()}};kc.addEventListener('pointerup',drop);kc.addEventListener('pointercancel',drop);
kc.addEventListener('touchstart',e=>{if(busy||open||R)return;const r=kc.getBoundingClientRect(),t=e.touches[0];if(pick({x:t.clientX-r.left,y:t.clientY-r.top}))e.preventDefault()},{passive:false});
$('#next').onclick=next;
function size(){const r=st.getBoundingClientRect();W=r.width;H=r.height;q=Math.min(1.5,devicePixelRatio||1);const wide=W>760;S=wide?cl(Math.min(H/690,W/1180),.7,1.5):cl(Math.min(W/390,H/540),.66,1.1);for(const c of[dc,kc,fc]){c.width=Math.round(W*q);c.height=Math.round(H*q)}
 L=wide?{x:W*.83,y:H*.42}:{x:W*.775,y:H*.6};rest=wide?{x:W*.56,y:H*.26}:{x:W*.3,y:Math.max(H*.46,302)};if(!ring||!raf)ring={x:rest.x,y:rest.y};paint();draw()}
size();addEventListener('resize',size);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()}).observe(st);
(document.fonts&&document.fonts.load?document.fonts.load('italic 900 25px Sansita'):Promise.resolve()).then(()=>{paint();draw()},()=>{});
if(!R){ring.y=-150*S;rv.x=160;kick();setTimeout(()=>{if(!tries&&!drag&&!open&&scrollY<H*.6)next()},1900)}
window.doorState=()=>({tries,open,busy,ring:{x:Math.round(ring.x),y:Math.round(ring.y)},lock:L,S,keys:K.map(o=>+o.a.toFixed(2))})})();
