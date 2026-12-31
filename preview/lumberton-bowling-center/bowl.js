import * as T from './lib/three.js';
import {makeWorld,score,HEAD,HALF,R,COM,SPOTS} from './phys.js';
const $=i=>document.getElementById(i),cv=$('lane'),hero=$('top'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const say=t=>$('say').textContent=t;
const soft=(()=>{try{const g=document.createElement('canvas').getContext('webgl'),x=g.getExtension('WEBGL_debug_renderer_info'),r=x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'';g.getExtension('WEBGL_lose_context')?.loseContext();return/swiftshader|llvmpipe|software|basic render/i.test(r)}catch{return false}})();
let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:!soft,powerPreference:'high-performance'})}catch(e){hero.classList.add('flat');throw e}
const rest=()=>new Promise(r=>setTimeout(r,12));await rest();// build in small steps so the page stays quick
ren.outputColorSpace=T.SRGBColorSpace;ren.toneMapping=T.NoToneMapping;
const NAVY=0x0f1c52,sc=new T.Scene();sc.background=new T.Color(NAVY);sc.fog=new T.Fog(NAVY,34,70);
const cam=new T.PerspectiveCamera(28,1,.1,120);
sc.add(new T.HemisphereLight(0xffffff,0x8a5a2a,1.7));
const key=new T.DirectionalLight(0xfff1d6,2.1);key.position.set(-6,14,-8);sc.add(key);
const front=new T.DirectionalLight(0xffffff,.9);front.position.set(4,6,14);sc.add(front);
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
// lanes
const L0=7,L1=HEAD-5.2,LEN=L0-L1,PITCH=8.1;
const wood=tex(512,2048,(x,w,h)=>{for(let i=0;i<39;i++){const l=62+rnd()*9,o=i*w/39;let y=-rnd()*400;while(y<h){const d=380+rnd()*500;x.fillStyle=`hsl(${33+rnd()*5} ${62+rnd()*10}% ${l+rnd()*5-2}%)`;x.fillRect(o,y,w/39+.6,d);y+=d}x.fillStyle='rgba(110,60,15,.22)';x.fillRect(o,0,1,h)}
 for(let i=0;i<1400;i++){x.fillStyle=`rgba(120,65,20,${rnd()*.09})`;x.fillRect(rnd()*w,rnd()*h,1,60+rnd()*160)}
 const Z=z=>(L0-z)/LEN*h,X=v=>(v+HALF)/(2*HALF)*w;// canvas top is the near end after flip
 x.fillStyle='#3a1d0c';for(const v of[-1.95,-1.3,-.65,0,.65,1.3,1.95]){const z=-9.2+Math.abs(v)*1.05;x.beginPath();x.moveTo(X(v),Z(z-1.1));x.lineTo(X(v)-13,Z(z));x.lineTo(X(v)+13,Z(z));x.fill()}
 for(const v of[-2.1,-1.7,-1.3,-.9,.9,1.3,1.7,2.1]){x.beginPath();x.ellipse(X(v),Z(-3.4),6,12,0,0,7);x.fill()}
 x.fillStyle='#17100c';x.fillRect(0,Z(1.35),w,9)});
wood.flipY=false;await rest();
const laneM=new T.MeshStandardMaterial({map:wood,roughness:.32,metalness:0,transparent:true,opacity:.84});
const laneG=new T.PlaneGeometry(2*HALF,LEN);laneG.rotateX(-Math.PI/2);{const u=laneG.attributes.uv;for(let i=0;i<u.count;i++)u.setY(i,u.getY(i)>.5?1:0)}// far edge = canvas bottom
const lanes=new T.InstancedMesh(laneG,laneM,5),gut=new T.InstancedMesh(new T.CylinderGeometry(.58,.58,LEN,14,1,true,-Math.PI/2,Math.PI),new T.MeshStandardMaterial({color:0x4b4f63,roughness:.45,side:T.DoubleSide}),10),cap=new T.InstancedMesh(new T.BoxGeometry(PITCH-2*HALF-2.32,.5,LEN),new T.MeshStandardMaterial({color:0x9b1410,roughness:.5}),6);
const m4=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),v3=new T.Vector3(),one=new T.Vector3(1,1,1);
for(let i=0;i<5;i++)lanes.setMatrixAt(i,m4.makeTranslation((i-2)*PITCH,0,(L0+L1)/2));
q.setFromEuler(e.set(Math.PI/2,0,0));for(let i=0;i<5;i++)for(const s of[0,1])gut.setMatrixAt(i*2+s,m4.compose(v3.set((i-2)*PITCH+(s?1:-1)*(HALF+.58),.02,(L0+L1)/2),q,one));
for(let i=0;i<6;i++)cap.setMatrixAt(i,m4.makeTranslation((i-2.5)*PITCH,-.14,(L0+L1)/2));
lanes.renderOrder=2;sc.add(gut,cap,lanes);
const under=new T.Mesh(new T.PlaneGeometry(60,LEN),new T.MeshBasicMaterial({color:0x5c3310}));under.rotation.x=-Math.PI/2;under.position.set(0,-2.6,(L0+L1)/2);sc.add(under);
await rest();
// pin deck: dark pit, side walls, the big panel above
const pit=new T.Mesh(new T.PlaneGeometry(60,5),new T.MeshBasicMaterial({color:0x070b22}));pit.position.set(0,2,HEAD-8);sc.add(pit);
const side=new T.InstancedMesh(new T.BoxGeometry(.5,4,6),new T.MeshStandardMaterial({color:0x182768,roughness:.7}),6);for(let i=0;i<6;i++)side.setMatrixAt(i,m4.makeTranslation((i-2.5)*PITCH,1.7,HEAD-2.6));sc.add(side);
const lamp=new T.Mesh(new T.PlaneGeometry(60,.16),new T.MeshBasicMaterial({color:0xffe27a}));lamp.position.set(0,3.42,HEAD+.96);sc.add(lamp);
const panel=new T.Mesh(new T.PlaneGeometry(64,26),new T.MeshBasicMaterial({fog:false,map:tex(1600,650,(x,w,h)=>{x.fillStyle='#0f1c52';x.fillRect(0,0,w,h);x.translate(w/2,h);for(let i=0;i<44;i++){x.fillStyle=i%2?'#14266b':'#0f1c52';x.beginPath();x.moveTo(0,0);x.arc(0,0,1500,Math.PI+i*Math.PI/44,Math.PI+(i+1)*Math.PI/44);x.fill()}
 const g=x.createLinearGradient(0,-14,0,0);x.fillStyle='#b3140f';x.fillRect(-w,-13,2*w,13);x.fillStyle='#ffd52e';x.fillRect(-w,-17,2*w,4)})}));panel.position.set(0,16.5,HEAD+.94);sc.add(panel);
await rest();
// pins
const prof=[[0,0],[.2,0],[.215,.04],[.245,.2],[.29,.42],[.303,.57],[.293,.72],[.255,.92],[.19,1.12],[.135,1.28],[.118,1.38],[.125,1.48],[.15,1.6],[.163,1.7],[.155,1.79],[.12,1.86],[.06,1.9],[0,1.905]];
const curve=new T.SplineCurve(prof.map(p=>new T.Vector2(...p))).getPoints(46).map(p=>new T.Vector2(Math.max(0,p.x),p.y));
const pinG=new T.LatheGeometry(curve,28);pinG.translate(0,-COM,0);{const p=pinG.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const y=p.getY(i)+COM,red=(y>1.2&&y<1.29)||(y>1.36&&y<1.46);c.set(red?[.75,.03,.02]:[1,.985,.95],i*3)}pinG.setAttribute('color',new T.BufferAttribute(c,3))}
const pinM=new T.MeshStandardMaterial({vertexColors:true,roughness:.22}),N=50,pinI=new T.InstancedMesh(pinG,pinM,N),pinR=new T.InstancedMesh(pinG,new T.MeshStandardMaterial({vertexColors:true,roughness:.6,side:T.BackSide}),N);pinI.frustumCulled=pinR.frustumCulled=false;pinI.renderOrder=3;pinR.renderOrder=1;sc.add(pinR,pinI);
const flip=new T.Matrix4().makeScale(1,-1,1),far=new T.Matrix4().makeTranslation(0,-90,0);
const blobT=tex(64,64,(x)=>{const g=x.createRadialGradient(32,32,4,32,32,32);g.addColorStop(0,'rgba(45,20,5,.75)');g.addColorStop(1,'rgba(45,20,5,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
const blobG=new T.PlaneGeometry(1,1);blobG.rotateX(-Math.PI/2);const blob=new T.InstancedMesh(blobG,new T.MeshBasicMaterial({map:blobT,transparent:true,depthWrite:false}),N+1);blob.renderOrder=2.5;blob.frustumCulled=false;sc.add(blob);
const S3=new T.Vector3(),shade=(i,x,z,s,on)=>{blob.setMatrixAt(i,on?m4.compose(v3.set(x,.012,z),q.identity(),S3.set(s,1,s)):far)};
let k=10;for(const l of[-2,-1,1,2])for(const[x,z]of SPOTS){m4.makeTranslation(x+l*PITCH,COM,z);pinI.setMatrixAt(k,m4);pinR.setMatrixAt(k,m4.premultiply(flip));shade(k,x+l*PITCH,z,1.05,true);k++}
await rest();
// ball, teal like the one on their sign
const ballT=tex(512,256,(x,w,h)=>{x.fillStyle='#1f7f95';x.fillRect(0,0,w,h);for(let i=0;i<90;i++){x.strokeStyle=['rgba(120,214,226,.35)','rgba(8,52,78,.45)','rgba(255,255,255,.16)'][i%3];x.lineWidth=2+rnd()*12;x.beginPath();let a=rnd()*w,b=rnd()*h;x.moveTo(a,b);for(let j=0;j<4;j++){x.bezierCurveTo(a+=rnd()*90-45,b+=rnd()*70-35,a+=rnd()*90-45,b+=rnd()*70-35,a+=rnd()*90-45,b+=rnd()*70-35)}x.stroke()}
 x.fillStyle='#041820';for(const[a,b,r]of[[120,92,9],[142,92,9],[131,122,11]]){x.beginPath();x.ellipse(a,b,r,r*.95,0,0,7);x.fill()}});
const ballG=new T.SphereGeometry(R,48,32),ball=new T.Mesh(ballG,new T.MeshStandardMaterial({map:ballT,roughness:.12,metalness:.05}));ball.renderOrder=3;
const ballR=new T.Mesh(ballG,new T.MeshStandardMaterial({map:ballT,roughness:.5,side:T.BackSide}));ballR.renderOrder=1;ballR.matrixAutoUpdate=false;sc.add(ball,ballR);
const glint=new T.PointLight(0xffffff,26,9,1.6);sc.add(glint);
// sweep bar
const sign=(x,w,h)=>{x.fillStyle='#b3140f';x.fillRect(0,0,w,h);x.fillStyle='#ffd52e';x.fillRect(0,0,w,8);x.fillRect(0,h-8,w,8);x.font='800 84px Rubik,Arial';x.textAlign='center';x.fillText('LUMBERTON BOWL',w/2,112)};
const barT=tex(1024,164,sign),bar=new T.Mesh(new T.BoxGeometry(2*HALF+2,1.15,.3),new T.MeshBasicMaterial({map:barT}));document.fonts.load('800 84px Rubik').then(()=>{sign(barT.image.getContext('2d'),1024,164);barT.needsUpdate=true});bar.position.set(0,-50,0);bar.renderOrder=3;sc.add(bar);
await rest();
// state
const W=makeWorld();W.rack();W.hold(.9,0);
const REST=12.8;let rolls=[],first=true,phase='aim',ph=0,cz=REST,ct=REST,lift=0,aim=[.9,0],drag=null,vis=true,raf=0,last=0,acc=0,dirty=2,demo=false,before=10,ratio=1,slow=0,prev=0,keep=null;
const board=$('board');
function cells(){const f=score(rolls);board.innerHTML=f.map((a,i)=>{const r=a.r;let m;if(i<9)m=r[0]===10?['','X']:[r[0],r[1]===undefined?'':r[0]+r[1]===10?'/':r[1]];else m=[0,1,2].map(j=>r[j]===undefined?'':r[j]===10&&(j===0||r[j-1]===10||r[j-2]+r[j-1]===10)?'X':j&&r[j-1]!==10&&r[j-1]+r[j]===10&&!(j===2&&r[0]+r[1]===10)?'/':r[j]);
 const cur=!a.end&&i===curFrame(f);return`<li${cur?' class="cur"':''}><b>${i+1}</b><span>${m.map(x=>`<i>${x===0?'–':x===undefined?'':x}</i>`).join('')}</span><strong>${a.tot??''}</strong></li>`}).join('')}
function curFrame(f){for(let i=0;i<9;i++){const r=f[i].r;if(!r.length||(r[0]!==10&&r.length<2))return i}return 9}
const over=()=>{const f=score(rolls);return !!f[9].end};
function needFull(){const f=score(rolls),i=curFrame(f),r=f[i].r;if(i<9)return !r.length;if(!r.length)return true;if(r.length===1)return r[0]===10;return r[1]===10&&r[0]===10||r[0]+r[1]===10}
const words=n=>['Gutter ball. It happens.','One down.','Two down.','Three down.','Four down.','Five down.','Six down.','Seven down.','Eight down.','Nine down.'][n];
function roll(vx,vz,hook=0){if(phase!=='aim')return;phase='roll';say(demo?'Watch this one.':'Here it goes.');before=W.up.filter(Boolean).length;W.roll(vx,vz,hook);$('go').disabled=true;ct=calm?REST:-7.5;kick()}
function finish(){const st=W.standing(),n=before-st.filter(Boolean).length;keep=st;phase='sweep';ph=0;
 if(demo){demo=false;say(n===10?'Strike! Now you try: flick the ball up the lane.':'Now you try: flick the ball up the lane.');rolls=[];keep=null}
 else{const was=needFull();rolls.push(n);const f=score(rolls);if(n===10&&was)say('Strike!');else if(n===before)say('Spare!');else say((n||W.gutter?words(n):'Missed it.')+(was?' '+(10-n)+' left.':''));
  if(over())say(`Game over: ${f[9].tot}. That game costs $3.19 before 6 on weekdays.`);if(needFull()||over())keep=null}
 cells()}
function reset(){if(keep)for(let i=0;i<10;i++){W.up[i]=keep[i]}else W.rack();if(keep)for(let i=0;i<10;i++)keep[i]?W.spot(i):W.park(i);aim=[W.up.every(Boolean)?.9:0,0];W.hold(...aim)}
function sweep(dt){ph+=dt;const D=[.55,1.0,1.75,2.5];const s=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 bar.position.set(0,.62+4.2*(1-s(ph/.4)),HEAD+.5);
 if(ph>D[0]&&!sweep.r&&ph<=D[2]){const a=s((ph-D[0])/.45);if(!sweep.l){sweep.l=1;W.live=false;if(keep)for(let i=0;i<10;i++)if(keep[i])W.pins[i].quaternion.set(0,0,0,1)}lift=keep?a*4.6:0;bar.position.z=HEAD+.5-s((ph-D[1])/.6)*8;
  for(let i=0;i<10;i++){const b=W.pins[i];if(!(keep&&keep[i])&&W.up[i]&&b.position.z>bar.position.z-.4)b.position.z=bar.position.z-.4}}
 if(ph>D[2]){if(!sweep.r){sweep.r=1;reset();lift=5}lift=5*(1-s((ph-D[2])/.7));bar.position.set(0,.62+(ph-D[2])*9,HEAD+.5);ct=REST}
 if(ph>D[3]){lift=0;sweep.l=sweep.r=0;bar.position.y=-50;phase='aim';$('go').disabled=false;$('go').textContent=over()?'New game':'Roll for me';dirty=2}}
function pose(){const b=W.ball.position;ball.position.set(b.x,b.y,b.z);ball.quaternion.copy(W.ball.quaternion);const hid=b.z<HEAD-6.9&&phase!=='aim';ball.visible=ballR.visible=!hid;ball.updateMatrix();ballR.matrix.copy(ball.matrix).premultiply(flip);glint.position.set(b.x-1,3.2,b.z+2.2);
 for(let i=0;i<10;i++){const p=W.pins[i],on=W.up[i]&&p.position.z>HEAD-7.6;const ly=(phase==='sweep'&&(!keep||keep[i]))?lift:0;
  if(on){m4.compose(v3.set(p.position.x,p.position.y+ly,p.position.z),q.copy(p.quaternion),one);pinI.setMatrixAt(i,m4);pinR.setMatrixAt(i,m4.premultiply(flip))}else{pinI.setMatrixAt(i,far);pinR.setMatrixAt(i,far)}shade(i,p.position.x,p.position.z,1.05+ly*.2,on&&ly<2&&Math.abs(p.position.x)<HALF+.3)}
 shade(N,b.x,b.z+.05,1.5,!W.gutter&&!hid);pinI.instanceMatrix.needsUpdate=pinR.instanceMatrix.needsUpdate=blob.instanceMatrix.needsUpdate=true}
let asp=1;
function look(){const p=cam.aspect<.95;const d=p?1:0;cam.position.set(0,p?3.9:3.15,cz+(p?3.4:0));cam.lookAt(0,p?3.0:2.55,-26)}
function draw(){pose();look();ren.render(sc,cam)}
function step(n){raf=0;const dt=last?Math.max(0,Math.min(.05,(n-last)/1000)):.016;last=n;
 if(prev&&n-prev>45&&n-prev<400){if(++slow>5&&ratio>.5){ratio*=.7;slow=0;size()}}prev=n;
 if(phase==='roll'){acc+=dt;let c=0;while(acc>1/120&&c++<8){W.step(1/120);acc-=1/120}if(acc>1/120)acc=0;if(W.done())finish()}
 else if(phase==='sweep')sweep(dt);
 const g=ct-cz;cz+=g*Math.min(1,dt*(ct<0?1.7:2.6));if(calm)cz=ct;
 draw();if(dirty>0)dirty--;if(vis&&(phase!=='aim'||Math.abs(g)>.01||dirty>0||drag))raf=requestAnimationFrame(step);else{prev=0;clearTimeout(still);if(ratio<1&&phase==='aim')still=setTimeout(()=>{if(raf||phase!=='aim'||drag)return;fine=true;const r=cv.getBoundingClientRect();ren.setPixelRatio(1.5);ren.setSize(r.width,r.height,false);draw()},250)}}
let still,fine=false;// one sharp frame once everything has stopped
function kick(){if(!raf&&vis){clearTimeout(still);if(fine){fine=false;size()}last=0;prev=0;raf=requestAnimationFrame(step)}}
function size(){const r=cv.getBoundingClientRect();if(!r.width)return;ren.setPixelRatio(Math.min(devicePixelRatio||1,1.75)*ratio);ren.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;
 // same lane width on tall screens, same height on wide ones
 cam.fov=cam.aspect<.95?Math.min(44,2*Math.atan(Math.tan(9*Math.PI/180)/cam.aspect)*180/Math.PI):28;cam.updateProjectionMatrix();dirty=2;draw()}
// hands
const ray=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),-R),hitp=new T.Vector3(),ndc=new T.Vector2();
const at=e=>{const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(ndc,cam);const h=ray.ray.intersectPlane(pl,hitp);return h&&h.z>-22?[h.x,h.z]:null};
const near=e=>{if(phase!=='aim')return false;const v=ball.position.clone().project(cam),r=cv.getBoundingClientRect(),x=(v.x+1)/2*r.width+r.left,y=(1-v.y)/2*r.height+r.top;return Math.hypot(e.clientX-x,e.clientY-y)<Math.max(90,r.height*.17)};
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
cv.addEventListener('touchstart',e=>{if(e.touches.length===1&&near(e.touches[0]))e.preventDefault()},{passive:false});
cv.addEventListener('pointerdown',e=>{if(!near(e)){if(phase==='aim')say('Grab the ball, then flick it up the lane.');return}demo=false;clearTimeout(auto);drag={id:e.pointerId,tr:[[performance.now(),e.clientX,e.clientY]],x:aim[0]-(at(e)||[aim[0]])[0]};cv.setPointerCapture(e.pointerId);cv.classList.add('grab');kick()});
cv.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;drag.tr.push([performance.now(),e.clientX,e.clientY]);const p=at(e);if(p){aim=[cl(p[0]+drag.x,-2.05,2.05),cl(p[1],-1.4,1.2)];W.ball.position.x=aim[0];W.ball.position.z=aim[1]}});
const rel=e=>{if(!drag||drag.id!==e.pointerId)return;const tr=drag.tr,n=performance.now();drag=null;cv.classList.remove('grab');if(e.type==='pointercancel'){dirty=2;kick();return}
 const a=tr.find(t=>n-t[0]<170)||tr[Math.max(0,tr.length-4)],b=[n,e.clientX,e.clientY],dy=a[2]-b[2],dx=b[1]-a[1],t=Math.max(16,b[0]-a[0]),sp=dy/t;
 if((dy>14&&sp>.12)||tr[0][2]-b[2]>55){const ang=cl(Math.atan2(dx,Math.max(dy,20)),-1.2,1.2)*.2,v=cl(21+sp*7,22,33);roll(Math.sin(ang)*v,-Math.cos(ang)*v)}else{say('Give it a flick up the lane.');dirty=2;kick()}};
cv.addEventListener('pointerup',rel);cv.addEventListener('pointercancel',rel);
$('go').addEventListener('click',()=>{clearTimeout(auto);if(over()){rolls=[];cells();$('go').textContent='Roll for me';W.rack();say('New game. Flick the ball up the lane.');dirty=2;kick();return}
 let x=(Math.random()<.5?-1:1)*(.18+Math.random()*.42);if(!W.up.every(Boolean)){const u=SPOTS.filter((_,i)=>W.up[i]).sort((a,b)=>b[1]-a[1])[0];x=u[0]+(Math.random()-.5)*.5}aim=[cl(x,-2,2),0];W.hold(...aim);roll(0,-29)});
cv.addEventListener('keydown',e=>{if(phase!=='aim')return;const d={ArrowLeft:-.15,ArrowRight:.15}[e.key];if(d){e.preventDefault();aim[0]=cl(aim[0]+d,-2.05,2.05);W.hold(aim[0],0);dirty=2;kick()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();roll(0,-29)}});
// light the panel when a finger lifts: nothing else moves on its own
if(soft)ratio=.8;cells();for(const t of[wood,panel.material.map,ballT,barT]){ren.initTexture(t);await rest()}
pose();look();{const all=[...sc.children].filter(o=>o.isMesh);await ren.compileAsync(sc,cam);all.forEach(o=>o.visible=false);for(const o of all){o.visible=true;ren.render(sc,cam);await rest()}}
size();new ResizeObserver(size).observe(cv);
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;if(vis){dirty=2;kick()}}).observe(cv);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();hero.classList.add('flat')});
let auto;hero.classList.add('on');
if(!calm)auto=setTimeout(()=>{if(phase!=='aim'||!vis||drag)return;demo=true;W.hold(DEMO,0);roll(0,-29)},1400);
const DEMO=.4;
