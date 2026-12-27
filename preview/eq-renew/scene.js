// The lift. Seen in parallel projection, so the runways and truck only slide as they rise, and the legs swing in their own plane.
(()=>{"use strict";
const D={"deck_new":[-4.2129,-0.8242,9.995,1.49],"box_new":[-0.45,-1.2873,0.9,1.36],"deck_worn":[-4.2129,-0.8242,9.995,1.49],"box_worn":[-0.45,-1.2873,0.9,1.36],"body":[-3.4929,-3.3788,8.315,3.095],"wheels":[-2.9879,-1.3488,6.545,1.49],"legs_new":[[0,0,465,76,-1.8898,-0.1632],[469,0,462,103,-1.8748,-0.2982],[935,0,457,130,-1.8498,-0.4332],[1396,0,451,157,-1.8198,-0.5682],[0,161,444,184,-1.7848,-0.7032],[448,161,434,210,-1.7348,-0.8332],[886,161,424,236,-1.6848,-0.9632],[1314,161,411,261,-1.6198,-1.0882],[0,426,398,285,-1.5548,-1.2082],[402,426,383,308,-1.4798,-1.3232],[789,426,367,329,-1.3998,-1.4282],[1160,426,350,350,-1.3148,-1.5332],[1514,426,332,369,-1.2248,-1.6282],[0,799,313,387,-1.1298,-1.7182],[317,799,293,403,-1.0298,-1.7982]],"legs_worn":[[0,0,465,76,-1.8898,-0.1632],[469,0,462,103,-1.8748,-0.2982],[935,0,457,130,-1.8498,-0.4332],[1396,0,451,157,-1.8198,-0.5682],[0,161,444,184,-1.7848,-0.7032],[448,161,434,210,-1.7348,-0.8332],[886,161,424,236,-1.6848,-0.9632],[1314,161,411,261,-1.6198,-1.0882],[0,426,398,285,-1.5548,-1.2082],[402,426,383,308,-1.4798,-1.3232],[789,426,367,329,-1.3998,-1.4282],[1160,426,350,350,-1.3148,-1.5332],[1514,426,332,369,-1.2248,-1.6282],[0,799,313,387,-1.1298,-1.7182],[317,799,293,403,-1.0298,-1.7982]],"shop":[-14.0,-10.467,28,15],"floor":[-7.1333,-3.4537,13.0267,7.9867],"AN":[5,9,13,17,21,25,29,33,37,41,45,49,53,57,61],"SH":[5,8,11,14,17,20,23,26,29,32,36,40,44,48,52,56,61]};
const $=i=>document.getElementById(i),cv=$("c"),g=cv.getContext("2d"),hero=$("hero"),wear=$("wear"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const R=Math.PI/180,az=33*R,el=8.5*R,ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el),L=2,PZ=.15,BM=-.35,SP=3.15,A0=5,A1=60,S0=Math.sin(A0*R),S1=Math.sin(A1*R);
const P=(x,y,z)=>[ca*x-sa*y,-(sa*se*x+ca*se*y+ce*z)]; // metres on screen, y down
const img={},load=n=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=`assets/${n}.webp`;img[n]=i});
let u=0,v=0,goal=null,hold=0,w=0,wGoal=null,bob=0,bv=0,last=0,raf=0,k=100,ox=0,oy=0,dpr=1,W=0,H=0,ready=false,touched=false,col=0,shine=-1,wLast=0;const gl=document.createElement("canvas"),gx=gl.getContext("2d");
const angle=()=>Math.asin(S0+(S1-S0)*u); // u is height, so the lift climbs evenly while the legs swing
function size(){dpr=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 const narrow=innerWidth<=900; // the lift and its control box span -6.18 m to 4.96 m on screen
 if(narrow){col=0;k=Math.min(W/11.5,H/6.35);ox=W/2+.61*k;oy=H-1*k}
 else{const pad=Math.min(72,Math.max(20,innerWidth*.044)),tw=hero.querySelector("h1").offsetWidth;col=pad+tw;k=Math.min(H/7.55,(W-2*pad-tw)/10.7);ox=Math.min(W-pad-5*k,13.9*k);oy=H-1.5*k}
 draw()}
const put=(n,b,x,y)=>g.drawImage(img[n],x+b[0]*k,y+b[1]*k,b[2]*k,b[3]*k);
function legs(s,t){const a=t/R;let i=0;D.AN.forEach((q,j)=>{if(Math.abs(q-a)<Math.abs(D.AN[i]-a))i=j});const c=D["legs_"+s][i],r=t-D.AN[i]*R; // nearest picture, turned the last degree or two in the leg's own plane
 // plane axes on screen: x of the shop, z of the shop
 const X=[ca,-sa*se],Z=[0,-ce],det=X[0]*Z[1]-Z[0]*X[1],co=Math.cos(r),si=Math.sin(r);
 // rotate (x,z): the leg points to -x, so a larger angle turns it from -x toward +z
 const m=[co,si,-si,co],a1=X[0]*m[0]+Z[0]*m[2],a2=X[0]*m[1]+Z[0]*m[3],b1=X[1]*m[0]+Z[1]*m[2],b2=X[1]*m[1]+Z[1]*m[3],
 iX=Z[1]/det,iY=-Z[0]/det,jX=-X[1]/det,jY=X[0]/det,T=[a1*iX+a2*jX,b1*iX+b2*jX,a1*iY+a2*jY,b1*iY+b2*jY];
 for(const y of[1,-1])for(const n of[1,0,-1]){const p=P(BM+n*SP,y,PZ),x0=ox+p[0]*k,y0=oy+p[1]*k;g.save();
  g.translate(x0,y0);
  // the floor plate must not turn: draw it straight, then the leg above it
  const hP=.10*k,pl=P(0,0,-.02)[1]*k;
  g.save();g.beginPath();g.rect(-9*k,pl,18*k,9*k);g.clip();g.drawImage(img["legs-"+s],c[0],c[1],c[2],c[3],c[4]*k,c[5]*k,c[2]/200*k,c[3]/200*k);g.restore();
  g.beginPath();g.rect(-9*k,-9*k,18*k,9*k+pl);g.clip();g.transform(T[0],T[1],T[2],T[3],0,0);g.drawImage(img["legs-"+s],c[0],c[1],c[2],c[3],c[4]*k,c[5]*k,c[2]/200*k,c[3]/200*k);g.restore()}}
function draw(){if(!ready)return;g.setTransform(dpr,0,0,dpr,0,0);g.imageSmoothingQuality="high";g.fillStyle="#eef2f4";g.fillRect(0,0,W,H);
 const t=angle(),a=t/R,sh=D.shop;
 // the wall repeats every 6 m of bay, so very wide screens can be covered by a stretched copy at the sides
 put("shop",sh,ox,oy);
 let i=0;while(i<D.SH.length-2&&a>D.SH[i+1])i++;const f=Math.max(0,Math.min(1,(a-D.SH[i])/(D.SH[i+1]-D.SH[i])));
 put("floor-"+i,D.floor,ox,oy);if(f>0){g.globalAlpha=f;put("floor-"+(i+1),D.floor,ox,oy);g.globalAlpha=1}
 if(col){const q=g.createLinearGradient(0,0,col*1.55,0);q.addColorStop(0,"rgba(238,242,244,.93)");q.addColorStop(.6,"rgba(238,242,244,.84)");q.addColorStop(1,"rgba(238,242,244,0)");g.fillStyle=q;g.fillRect(0,0,col*1.55,H)} // low-sun haze keeps the wall quiet behind the words
 const p=P(BM-L*Math.cos(t),0,PZ+L*Math.sin(t)),x=ox+p[0]*k,y=oy+p[1]*k,lo=ox-6.3*k,hi=ox+6*k,cut=lo+(hi-lo)*w;
 const half=(s,x0,x1)=>{if(x1<=x0)return;g.save();g.beginPath();g.rect(x0,0,x1-x0,H);g.clip();legs(s,t);put("deck-"+s,D["deck_"+s],x,y);put("box-"+s,D["box_"+s],ox+P(3.2,-3.35,0)[0]*k,oy+P(3.2,-3.35,0)[1]*k);g.restore()};
 half("new",0,w<=0?0:w>=1?W:cut);half("worn",w<=0?0:w>=1?W:cut,W);
 if(shine>=0){const b=D.deck_new,bw=Math.ceil(b[2]*k),bh=Math.ceil(b[3]*k),c=-.25+shine*1.5;if(gl.width!==bw||gl.height!==bh){gl.width=bw;gl.height=bh}gx.globalCompositeOperation="source-over";gx.clearRect(0,0,bw,bh);gx.drawImage(img["deck-new"],0,0,bw,bh);gx.globalCompositeOperation="source-in";
  const q=gx.createLinearGradient(bw*(c-.17),0,bw*(c+.07),bh*.35);q.addColorStop(0,"rgba(255,225,190,0)");q.addColorStop(.75,"rgba(255,238,215,.85)");q.addColorStop(.86,"rgba(255,255,255,.95)");q.addColorStop(1,"rgba(255,225,190,0)");gx.fillStyle=q;gx.fillRect(0,0,bw,bh);g.globalCompositeOperation="lighter";g.drawImage(gl,x+b[0]*k,y+b[1]*k,bw,bh);g.globalCompositeOperation="source-over"}
 put("body",D.body,x,y+bob*k);put("wheels",D.wheels,x,y);
 if(w>0&&w<1){const top=y-1.1*k,h=oy+.9*k-top,gr=g.createLinearGradient(0,top,0,top+h);gr.addColorStop(0,"rgba(255,255,255,0)");gr.addColorStop(.3,"rgba(255,255,255,.8)");gr.addColorStop(.7,"rgba(255,255,255,.8)");gr.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=gr;g.fillRect(cut-1.5,top,3,h)}}
const MAX=.21,ACC=.16;
function step(n){raf=0;const dt=Math.min(.034,(n-last)/1000||.016);last=n;let want=0;
 if(hold)want=hold*MAX;else if(goal!==null){const d=goal-u;want=Math.sign(d)*Math.min(MAX,Math.sqrt(2*ACC*Math.max(0,Math.abs(d)-.0008)))}
 if(want>0&&u>=1||want<0&&u<=0)want=0;if(hold>0)want=Math.min(want,Math.sqrt(2*ACC*Math.max(0,1-u)));if(hold<0)want=-Math.min(-want,Math.sqrt(2*ACC*Math.max(0,u)));
 const v0=v,dv=(hold||goal!==null?ACC*1.6:ACC*3)*dt;v+=Math.max(-dv,Math.min(dv,want-v));u+=v*dt;if(u<0){u=0;v=0}if(u>1){u=1;v=0}
 if(goal!==null&&Math.abs(goal-u)<.0012){u=goal;v=0;goal=null}
 // the truck's weight on its springs: it sinks when the lift starts and rocks when it stops
 const acc=(v-v0)/dt*1.65;bv+=(acc*1.5-bob*95-bv*4.2)*dt;bob=Math.max(-.045,Math.min(.045,bob+bv*dt));
 if(wGoal!==null){const d=wGoal-w,s=dt/2.4;if(Math.abs(d)<=s){w=wGoal;wGoal=null}else w+=Math.sign(d)*s;wear.value=Math.round(w*100)}
 if(shine>=0){shine+=dt/1.05;if(shine>1)shine=-1}
 draw();mark();
 if(shine>=0||hold||goal!==null||wGoal!==null||Math.abs(v)>1e-4||Math.abs(bob)>4e-4||Math.abs(bv)>.004)run();else{v=0;bob=0;bv=0;draw();mark()}}
function run(){if(!raf){raf=requestAnimationFrame(n=>{if(!last||n-last>200)last=n-16;step(n)})}}
function mark(){if(w>=1&&wLast<1&&!calm&&ready){shine=0;run()}wLast=w;hero.dataset.u=u.toFixed(3);hero.dataset.w=w.toFixed(3);if(hold||goal!==null||wGoal!==null||shine>=0||raf)hero.dataset.busy=1;else delete hero.dataset.busy;$("up").classList.toggle("on",hold>0||goal!==null&&goal>u&&touched);$("down").classList.toggle("on",hold<0||goal!==null&&goal<u&&touched)}
const go=x=>{touched=true;if(calm){u=x;v=0;goal=null;draw();mark()}else{goal=x;run();mark()}};
for(const[id,d]of[["up",1],["down",-1]]){const b=$(id);let t0=0,on=false;
 b.addEventListener("pointerdown",e=>{if(e.button)return;touched=true;on=true;t0=performance.now();try{b.setPointerCapture(e.pointerId)}catch(_){}if(calm)return;goal=null;hold=d;run();mark()});
 const off=e=>{if(!on)return;on=false;hold=0;if(e.type==="pointerup"&&performance.now()-t0<350)go(d>0?1:0);else{run();mark()}};b.addEventListener("pointerup",off);b.addEventListener("pointercancel",off);
 b.addEventListener("click",e=>{if(e.detail===0)go(d>0?1:0)});b.addEventListener("contextmenu",e=>e.preventDefault())}
$("rail").addEventListener("keydown",e=>{if(e.target===wear)return;const d=e.key==="ArrowUp"?1:e.key==="ArrowDown"?-1:0;if(!d)return;e.preventDefault();go(Math.max(0,Math.min(1,(goal===null?u:goal)+d*.2)))});
wear.addEventListener("input",()=>{touched=true;wGoal=null;w=wear.value/100;draw();mark()});
// drag on the picture: up and down moves the lift (mouse), sideways runs the rebuild
let dr=null;cv.addEventListener("pointerdown",e=>{if(e.button)return;dr={x:e.clientX,y:e.clientY,u,w,a:e.pointerType==="mouse"?null:"x",t:e.pointerType}});
addEventListener("pointermove",e=>{if(!dr)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;if(!dr.a&&Math.hypot(dx,dy)>6)dr.a=Math.abs(dx)>Math.abs(dy)?"x":"y";if(!dr.a)return;touched=true;
 if(dr.a==="x"){if(dr.t!=="mouse"&&Math.abs(dx)<8)return;wGoal=null;w=Math.max(0,Math.min(1,dr.w+dx/(W*.62)));wear.value=Math.round(w*100);draw();mark()}
 else{const x=Math.max(0,Math.min(1,dr.u-dy/(1.62*k)));if(calm){u=x;draw();mark()}else{goal=x;run()}}});
for(const n of["pointerup","pointercancel"])addEventListener(n,()=>dr=null);
addEventListener("resize",size);new ResizeObserver(size).observe(hero.querySelector("h1")); // a late font changes the headline, and the scene is placed beside it
addEventListener("blur",()=>{if(hold){hold=0;run()}});
const need=["shop","body","wheels","deck-worn","deck-new","legs-worn","legs-new","box-worn","box-new",...D.SH.map((_,i)=>"floor-"+i)];
Promise.all(need.map(load)).then(()=>Promise.all(need.map(n=>img[n].decode().catch(()=>{})))).then(()=>{ready=true;hero.dataset.ready=1;size();mark();if(!calm)setTimeout(()=>{if(!touched){goal=.34;run()}},700)});
window.eq={set(a,b){u=a;w=b;wLast=b;shine=-1;wear.value=b*100;goal=wGoal=null;v=0;touched=true;draw();mark()}};
})();
