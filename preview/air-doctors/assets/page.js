(()=>{const $=q=>document.querySelector(q),rm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=()=>innerWidth<=900;
const hero=$('#hero'),cv=$('#film'),c=cv.getContext('2d'),unit=$('#unit'),stage=$('#stage');
// x,y = where the plate aims; ex,ey,rx,ry = the pencil circle (fractions of the picture)
const P=[
['Fan','Pulls air through the coil and blows the heat out the top.',.476,.30,.476,.305,.2,.085],
['Fan motor','Turns the fan. If it quits, the unit can’t get rid of heat.',.476,.40,.476,.365,.062,.062],
['Capacitor','Gives the motors the jolt they need to start.',.545,.50,.533,.49,.05,.085],
['Compressor','The heart of the unit. It pumps refrigerant around the whole system.',.44,.60,.47,.572,.105,.145],
['Coil','Gives off the heat that came from inside. It works best when it’s clean.',.27,.53,.275,.53,.075,.145],
['Refrigerant lines','Carry refrigerant between the unit and the house. We confirm the charge is right.',.70,.70,.70,.735,.12,.075]];
// every circle that can be found: [part, cx, cy, rx, ry]; the coil wraps round, so it has spots down both sides
const SP=P.map((q,i)=>[i,q[4],q[5],q[6],q[7]]);for(const y of[.38,.52,.65])SP.push([4,.255,y,.05,.085]);for(const y of[.36,.48,.6])SP.push([4,.672,y,.05,.085]);
const load=s=>{const i=new Image;i.src=s;return i},m=small();
const xr=load(`assets/xray${m?'-m':''}.webp`),fan=load('assets/fan.webp'),FB=[.296,.23526,.36133,.13653];
let W,H,D,U={x:0,y:0,w:1,h:1},pos={x:.9,y:.45},tgt={x:.9,y:.45},vel={x:0,y:0},act=-2,sp=-2,ring=0,full=0,fullT=0,vis=true,last=0,user=false,run=0,since=0,pick=-1;
function size(){if(small()){const s=stage.offsetTop,h=stage.offsetHeight,w=Math.min(innerWidth*1.14,(h-14)/.79*1500/1560);unit.style.setProperty('--uw',w+'px');unit.style.setProperty('--ut',s+(h-w*1.04*.79)/2-w*1.04*.165+'px');unit.style.marginLeft=Math.max(-w*.5,innerWidth/2-w)+'px'}else unit.style.marginLeft='';
 const r=hero.getBoundingClientRect(),u=unit.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,2);if(cv.width!=Math.round(W*D)||cv.height!=Math.round(H*D)){cv.width=Math.round(W*D);cv.height=Math.round(H*D)}U={x:u.left-r.left,y:u.top-r.top,w:u.width,h:u.height};const g=document.createRange();LX=0;for(const q of['h1','.sub','.cta']){g.selectNodeContents($(q));LX=Math.max(LX,g.getBoundingClientRect().right-r.left+10)}draw()}
const fs=()=>{const w=U.w*(small()?.38:.34);return[w,w*1.16]};
const cp2=()=>{const[w,h]=fs(),sm=small(),l=sm?4:Math.min(LX,U.x+U.w*.47-w*.5),t=sm?stage.offsetTop-2:94;let x=U.x+pos.x*U.w-w/2,y=U.y+pos.y*U.h-h/2;return[Math.min(W-w-4,Math.max(l,x)),Math.min((sm?$('#find').offsetTop-8:H-86)-h,Math.max(t,y))]};let LX=0;
function path(x,y,w,h,r,n){c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-n,y);c.lineTo(x+w,y+n);c.arcTo(x+w,y+h,x+w-r,y+h,r);c.arcTo(x,y+h,x,y+h-r,r);c.arcTo(x,y,x+r,y,r);c.closePath()}
const ez=t=>t*t*(3-2*t);
function draw(){if(!W)return;c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);if(!xr.complete||!xr.naturalWidth)return;
 const[fw,fh]=fs(),k=ez(full);let[x,y]=cp2(),w=fw,h=fh;x+=(-2-x)*k;y+=(-2-y)*k;w+=(W+4-w)*k;h+=(H+4-h)*k;const r=12*(1-k),n=Math.max(.01,fw*.1*(1-k));
 c.save();c.shadowColor='rgba(6,24,38,.5)';c.shadowBlur=44;c.shadowOffsetY=20;path(x,y,w,h,r,n);c.fillStyle='#04121c';c.fill();c.restore();
 c.save();path(x,y,w,h,r,n);c.clip();const g=c.createRadialGradient(U.x+U.w*.47,U.y+U.h*.5,0,U.x+U.w*.47,U.y+U.h*.5,U.w*.72);g.addColorStop(0,'#092234');g.addColorStop(1,'#04121c');c.fillStyle=g;c.fillRect(x,y,w,h);
 c.globalCompositeOperation='lighter';c.globalAlpha=.74+.12*k;c.drawImage(xr,U.x,U.y,U.w,U.h);
 if(fan.naturalWidth){const f=rm?3:Math.floor(run*20)%12,a=fan.naturalWidth/3,b=fan.naturalHeight/4;c.drawImage(fan,f%3*a,(f/3|0)*b,a,b,U.x+FB[0]*U.w,U.y+FB[1]*U.h,FB[2]*U.w,FB[3]*U.h)}
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
 if(act>=0&&ring>0){const q=SP[sp],cx=U.x+q[1]*U.w,cy=U.y+q[2]*U.h,rx=q[3]*U.w,ry=q[4]*U.h,N=70,e=Math.floor(N*Math.min(1,ring));c.beginPath();for(let i=0;i<=e;i++){const t=i/N,a=-2.2+t*6.75,s=1+.05*Math.sin(a*2+act)+.07*t;c[i?'lineTo':'moveTo'](cx+Math.cos(a)*rx*s,cy+Math.sin(a)*ry*s)}c.strokeStyle='#ff4164';c.lineWidth=Math.max(2.5,U.w*.0042);c.lineCap=c.lineJoin='round';c.stroke()}
 if(k<1){c.globalAlpha=1-k;const t=small()?13:16;c.font=`680 ${t}px Mona,sans-serif`;const tx=act<0?'':P[act][0],tw=c.measureText(tx).width;if(tx){c.fillStyle='rgba(4,18,28,.86)';c.beginPath();c.roundRect(x+8,y+8,tw+20,t+15,6);c.fill()}c.fillStyle='#fff';c.fillText(tx,x+18,y+t+13.5);
  const gx=x+w/2,gy=y+h-15;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2.5;for(const o of[-7,0,7]){c.beginPath();c.moveTo(gx+o,gy-5);c.lineTo(gx+o,gy+5);c.stroke()}c.globalAlpha=1}
 c.restore();if(k<1){path(x+.75,y+.75,w-1.5,h-1.5,r,n);c.strokeStyle=`rgba(190,225,245,${.75*(1-k)})`;c.lineWidth=1.5;c.stroke()}}
const bs=[];const box=$('#parts');P.forEach((q,i)=>{const b=document.createElement('button');b.type='button';b.textContent=q[0];b.setAttribute('aria-pressed','false');b.onclick=()=>go(i);box.append(b);bs.push(b)});
const all=document.createElement('button');all.type='button';all.className='all';all.textContent='X-ray the whole unit';all.setAttribute('aria-pressed','false');all.onclick=()=>{user=true;setFull(!fullT)};box.append(all);
function setFull(v){fullT=v?1:0;document.documentElement.classList.toggle('full',!!v);all.setAttribute('aria-pressed',!!v);all.textContent=v?'Lights back on':'X-ray the whole unit';if(rm){full=fullT;draw()}}
function setAct(k){if(k==sp)return;sp=k;ring=rm?1:0;since=0;const i=k<0?-1:SP[k][0];if(i==act)return;act=i;bs.forEach((b,j)=>b.setAttribute('aria-pressed',j==i));$('#fn').textContent=i<0?'Inside the unit':P[i][0];$('#ft').textContent=i<0?'Slide the plate over the unit.':P[i][1];const f=$('#find');f.classList.remove('sw');void f.offsetWidth;f.classList.add('sw')}
function go(i){user=true;pick=i;tgt={x:P[i][2],y:P[i][3]};setAct(i);if(rm){pos={...tgt};draw()}}
// a part counts only when its middle and most of its circle are inside the plate
function near(){const[w,h]=fs(),[l,t]=cp2(),x0=(l-U.x)/U.w,y0=(t-U.y)/U.h,x1=x0+w/U.w,y1=y0+h/U.h,mx=(x1-x0)*.06,my=(y1-y0)*.06;let b=-1,d=9;SP.forEach((q,i)=>{const[,cx,cy,rx,ry]=q;if(cx<x0+mx||cx>x1-mx||cy<y0+my||cy>y1-my)return;
 const vis=(Math.min(x1,cx+rx)-Math.max(x0,cx-rx))/(2*rx)*(Math.min(y1,cy+ry)-Math.max(y0,cy-ry))/(2*ry);if(vis<.65)return;const e=Math.hypot(cx-pos.x,(cy-pos.y)*1.04);if(e<d){d=e;b=i}});return b}
function to(e){const r=hero.getBoundingClientRect();pick=-1;tgt.x=Math.min(.92,Math.max(.1,(e.clientX-r.left-U.x)/U.w-off.x));tgt.y=Math.min(.86,Math.max(.2,(e.clientY-r.top-U.y)/U.h-off.y));if(rm){pos={...tgt};setAct(near());draw()}}
let off={x:0,y:0},drag=false;const inU=e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left-U.x)/U.w,y=(e.clientY-r.top-U.y)/U.h;return x>.08&&x<1&&y>.12&&y<.97?{x,y}:null},inF=q=>{const[w,h]=fs(),[x,y]=cp2(),a=U.x+q.x*U.w,b=U.y+q.y*U.h;return a>x-10&&a<x+w+10&&b>y-10&&b<y+h+10};
cv.addEventListener('pointerdown',e=>{const q=inU(e);if(!q||fullT)return;user=true;const f=inF(q);if(e.pointerType!='mouse'&&!f){off={x:0,y:0};to(e);return}off=f?{x:q.x-pos.x,y:q.y-pos.y}:{x:0,y:0};drag=true;try{cv.setPointerCapture(e.pointerId)}catch{}cv.style.cursor='grabbing';to(e)});
cv.addEventListener('pointermove',e=>{if(fullT)return;if(drag)return to(e);if(e.pointerType=='mouse'){const q=inU(e);cv.style.cursor=q?'grab':'';if(q&&(user||run>3)){user=true;off.x*=.9;off.y*=.9;to(e)}}});
const up=()=>{drag=false;cv.style.cursor=''};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('touchstart',e=>{const q=inU(e.touches[0]);if(q&&inF(q)&&!fullT)e.preventDefault()},{passive:false});
function tick(t){requestAnimationFrame(tick);const dt=Math.min(.04,(t-last)/1000||0);last=t;if(!vis||document.hidden)return;run+=dt;
 if(!user){const s=run;if(s<.5)tgt={x:.80,y:.46};else if(s<1.25)tgt={x:.476,y:.30};else tgt={x:P[3][2],y:P[3][3]}}
 for(const a of['x','y']){vel[a]+=((tgt[a]-pos[a])*(drag?420:150)-vel[a]*(drag?36:22))*dt;pos[a]+=vel[a]*dt}
 full+=Math.sign(fullT-full)*Math.min(Math.abs(fullT-full),dt/.8);
 if(pick<0&&!fullT)setAct(near());since+=dt;if(since>.22)ring=Math.min(1,ring+dt/.5);draw()}
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(hero);addEventListener('resize',size);
Promise.all([xr.decode().catch(()=>{}),unit.decode().catch(()=>{}),document.fonts.ready]).then(()=>{size();if(rm){pos={x:P[3][2],y:P[3][3]};setAct(3);xr.onload=fan.onload=draw;draw();setTimeout(draw,300)}else{run=0;requestAnimationFrame(tick)}});

// chart
const O={sys:['Air conditioner','Heat pump','Furnace','Boiler','Not sure'],sym:['Blowing warm air','No heat','Won’t turn on','Strange noise','Ice on the lines','Leaking water','High bills','Just a checkup'],when:['Today','A few days','A few weeks','Longer'],where:['Home','Business']},S={sys:'',sym:[],when:'',where:''};
const FX=(k,html)=>{$('#c-'+k).innerHTML=html};let tuneOn=false,cup=false,auto='';
const paint=(k,nw)=>{const v=S[k];if(k=='sym')FX(k,v.length?v.map(s=>`<span class="${s==nw?'':'no'}">${s}</span>`).join(''):'<span class="no q">?</span>');else FX(k,v?`<span>${v}</span>`:'<span class="no q">?</span>')};
for(const k in O){const h=$(`[data-k=${k}]`);O[k].forEach(v=>{const b=document.createElement('button');b.type='button';b.textContent=v;b.setAttribute('aria-pressed','false');b.onclick=()=>{if(k=='sym'){const i=S.sym.indexOf(v);i<0?S.sym.push(v):S.sym.splice(i,1);b.setAttribute('aria-pressed',i<0)}else{S[k]=S[k]==v?'':v;[...h.children].forEach(x=>x.setAttribute('aria-pressed',x.textContent==S[k]))}paint(k,v)};h.append(b)});paint(k)}
function msg(){const L=[];if(S.sys)L.push('Patient: '+S.sys);if(S.sym.length)L.push('Symptoms: '+S.sym.join(', '));if(S.when)L.push('Since: '+S.when);if(S.where)L.push('Location: '+S.where);if(tuneOn)L.push('I’d like the $79 full service tune-up.');if(cup)L.push('I’d like $20 off my service call.');const n=L.join('\n'),m=$('#m');m.value=auto&&m.value.includes(auto)?m.value.replace(auto,n):n+(m.value?(n?'\n':'')+m.value:'');auto=n}
$('#pick').onsubmit=e=>e.preventDefault();$('#send').onclick=msg;
const tn=$('#tune');tn.onclick=()=>{tuneOn=!tuneOn;tn.setAttribute('aria-pressed',tuneOn);tn.textContent=tuneOn?'Added to your message':'Add the tune-up';msg()};
// coupon
const cp=$('#cb'),tr=$('.tear');let s=null;const set=(x,y,r)=>{cp.style.setProperty('--x',x+'px');cp.style.setProperty('--y',y+'px');cp.style.setProperty('--r',r+'deg')};
function rip(v){cup=v;cp.classList.toggle('off',v);tr.classList.toggle('done',v);set(0,0,0);msg();(v?$('#undo'):$('#rip')).focus({preventScroll:true})}
cp.onpointerdown=e=>{s=[e.clientX,e.clientY];cp.setPointerCapture(e.pointerId);cp.classList.add('dr')};cp.onpointermove=e=>{if(!s)return;const x=e.clientX-s[0],y=e.clientY-s[1];set(x*.8,y*.8,(x+y)*.05)};
cp.onpointerup=cp.onpointercancel=e=>{if(!s)return;const d=Math.hypot(e.clientX-s[0],e.clientY-s[1]);s=null;cp.classList.remove('dr');d>90&&e.type=='pointerup'?rip(true):set(0,0,0)};
$('#rip').onclick=()=>rip(true);$('#undo').onclick=()=>rip(false);
$('#f').onsubmit=e=>{e.preventDefault();$('#msg').textContent='This is a design preview. Please call Air Doctors at 910‑769‑6665.'};
window.__D={go,setFull,info(){const[w,h]=fs(),[l,t]=cp2(),q=SP[sp];return{act,sp,rect:[l,t,w,h],el:q&&[U.x+q[1]*U.w,U.y+q[2]*U.h,q[3]*U.w,q[4]*U.h],raw:[pos.x,pos.y]}},get pos(){return pos},get act(){return act}}})();
