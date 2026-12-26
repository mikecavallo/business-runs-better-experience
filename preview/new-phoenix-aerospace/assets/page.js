(()=>{const $=(s,e=document)=>e.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hd=$('header'),bg=$('.burger'),menu=o=>{hd.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};bg.onclick=()=>menu(!hd.classList.contains('open'));
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.matches('[data-x]'))e.preventDefault();else if(a&&a.closest('#nav'))menu(false)});document.addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});
/* photos, with the captions from their Motors page */
const G=[['p022','Motor wiring and assembly',329,327],['p034','System control motor',487,329],['p044','Flight deck indicator stepper motor',269,327],['p020','Plasma centrifuge application motor',487,224],['p011','Solar array deployment and tracking motor',274,327],['gearbox','Motors with gearboxes',366,239],['p013','Cargo door motor and gearbox',268,327],['actuator','3 position actuator',442,330],['p017','AC 200V 400Hz motor',204,327]],wall=$('.wall'),view=$('#view'),vi=$('#view img');let at=0;
G.forEach(([f,n,w,h],i)=>{const b=document.createElement('button');b.style.setProperty('--r',(w/h).toFixed(3));if(i==1||i==3||i==5)b.className='w';b.innerHTML=`<img src="assets/${f}.webp" alt="" width="${w}" height="${h}" loading="lazy">${n}`;b.onclick=()=>{show(i);view.showModal()};wall.append(b)});
const show=i=>{at=(i+G.length)%G.length;vi.src=`assets/${G[at][0]}.webp`;vi.alt=G[at][1];vi.style.width=`min(${Math.round(G[at][2]*1.35)}px,100vw)`;$('#view p').textContent=G[at][1]};$('.x').onclick=()=>view.close();$('.pv').onclick=()=>show(at-1);$('.nx').onclick=()=>show(at+1);view.addEventListener('keydown',e=>{if(e.key=='ArrowRight')show(at+1);if(e.key=='ArrowLeft')show(at-1)});
$('form').onsubmit=e=>{e.preventDefault();$('.ok').textContent='This is a design preview, so nothing was sent. Please call New Phoenix Aerospace at (919) 380-8500.'};
/* The motor. 12 coils, 10 magnets (5 pole pairs), coils in order A a b B C c a A B b c C.
   th = rotor angle. x = angle of the magnetic field, in electrical radians.
   Phase axes sit at -15, 105 and 225 electrical degrees, so each phase carries cos(x - axis).
   Running: the field leads the magnets by a quarter turn (electrical), forward or reverse.
   Stepping: the field moves 60 electrical degrees, 12 on the shaft, and the magnets line up with it.
   Turned by hand: the coils carry what the moving magnets generate. */
const cv=$('#m'),c=cv.getContext('2d'),tr=$('#tr'),k=tr.getContext('2d'),sl=$('#t'),D=Math.PI/180,AX=[-15*D,105*D,225*D],COL=['#a8141b','#1b2026','#4a7486'],SH=.43778,MAX=2*Math.PI*1.7;
let S=0,T=0,Tk=0,I=null,mode='run',s=0,th=.12,om=0,n=0,x=0,amp=0,drag=null,brake=0,raf=0,last=0,vis=true;
const load=f=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>(i.decode?i.decode():Promise.resolve()).then(()=>ok(i),()=>ok(i));i.onerror=no;i.src=`assets/${f}.webp`});
const sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};let L=null;
function size(){const d=Math.min(2,devicePixelRatio||1),r=cv.getBoundingClientRect(),q=tr.getBoundingClientRect();S=Math.min(1240,Math.round(r.width*d));if(!S||!I)return;cv.width=cv.height=S;T=d;Tk=q.width;tr.width=Math.round(q.width*d);tr.height=Math.round(q.height*d);
const mk=(i,w)=>{const o=document.createElement('canvas');o.width=o.height=w;const g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,w,w);return o},rw=Math.round(S*SH);L={base:mk(I[0],S),glow:[1,2,3].map(j=>mk(I[j],S)),rot:[4,5,6,7].map(j=>mk(I[j],rw)),rw}}
function draw(){if(!L)return;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,S,S);c.drawImage(L.base,0,0);
/* blur of the turning parts grows with speed */
const f=Math.abs(om)/60/D,put=(j,a)=>{if(a<=.01)return;c.globalAlpha=a;c.setTransform(1,0,0,1,S/2,S/2);if(j<3)c.rotate(th);c.drawImage(L.rot[j],-L.rw/2,-L.rw/2)};const b1=sm(1.2,3.2,f),b2=sm(4,7,f);put(0,1-b1);put(1,b1*(1-b2));put(2,b2);
/* coil light: true phase current when slow, its steady average when fast */
c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='lighter';const hz=5*Math.abs(om)/2/Math.PI,avg=mode=='step'?0:sm(.45,1.25,hz);for(let p=0;p<3;p++){const a=amp*(Math.cos(x-AX[p])**2*(1-avg)+.5*avg);if(a>.01){c.globalAlpha=Math.min(.95,a);c.drawImage(L.glow[p],0,0)}}c.globalAlpha=1;c.globalCompositeOperation='source-over';trace(avg)}
function trace(avg){const w=Tk,h=tr.height/T,m=h/2,A=(m-9)*Math.max(.10,amp),X0=22;k.setTransform(T,0,0,T,0,0);k.clearRect(0,0,w,h);k.lineWidth=1;k.strokeStyle='#7d888f';k.beginPath();k.moveTo(X0,m);k.lineTo(w,m);k.stroke();const W=w-X0;k.font='600 15px Archivo,sans-serif';k.textBaseline='middle';
const u=((x/(2*Math.PI))%1+1)%1,cx=X0+u*W;if(avg<1){k.globalAlpha=1-avg;k.strokeStyle='#1b2026';k.beginPath();k.moveTo(cx,2);k.lineTo(cx,h-2);k.stroke();k.globalAlpha=1}
for(let p=0;p<3;p++){k.strokeStyle=COL[p];k.lineWidth=2.2;k.beginPath();for(let i=0;i<=72;i++){const y=m-A*Math.cos(i/72*2*Math.PI-AX[p]);k[i?'lineTo':'moveTo'](X0+i/72*W,y)}k.stroke();k.fillStyle=COL[p];k.fillText('ABC'[p],2,m+(p-1)*24);if(avg<1){k.globalAlpha=1-avg;k.beginPath();k.arc(cx,m-A*Math.cos(x-AX[p]),4.5,0,7);k.fill();k.globalAlpha=1}}}
function step(dt){let a=0;
if(drag){x=5*th-Math.PI/2*Math.sign(om||1);a=Math.min(.85,Math.abs(om)/3);om*=Math.exp(-dt*5)}
else if(mode=='step'){const e=n*60*D-5*th;om+=(170*Math.sin(Math.max(-1.57,Math.min(1.57,e)))/5-om*11)*dt;th+=om*dt;x+=(n*60*D-x)*Math.min(1,dt*30);a=.9}
else if(s){om+=(s*MAX-om)*Math.min(1,dt*2.4);th+=om*dt;x=5*th+Math.PI/2*Math.sign(s);a=.75+.25*Math.abs(s)}
else{om*=Math.exp(-dt*(brake?3.4:.9));if(Math.abs(om)<.02)om=0;th+=om*dt;if(om)x=5*th-Math.PI/2*Math.sign(om);a=Math.min(.85,Math.abs(om)/3)}
amp+=(a-amp)*Math.min(1,dt*9)}
const quiet=()=>!drag&&(mode=='step'?Math.abs(om)<.002&&Math.abs(n*60*D-5*th)<.004&&Math.abs(amp-.9)<.004:!s&&!om&&amp<.004);
function tick(t){raf=0;let dt=Math.min(.05,(t-last)/1000);last=t;for(let i=0;i<4;i++)step(dt/4);draw();if(vis&&!quiet())go()}
const go=()=>{if(!raf&&L&&vis){last=Math.max(last,performance.now()-17);raf=requestAnimationFrame(tick)}};
const word=()=>sl.setAttribute('aria-valuetext',s?`${s>0?'Forward':'Reverse'}, ${Math.round(Math.abs(s)*100)} percent`:mode=='step'?'Holding one position':'Stopped');
const set=q=>{mode='run';s=Math.abs(q)<3?0:q/100;sl.value=s?q:0;brake=1;word();go()};sl.oninput=()=>{const q=+sl.value;mode='run';s=Math.abs(q)<3?0:q/100;brake=1;word();go()};sl.onchange=()=>{if(!s)sl.value=0};
const by=q=>{if(mode!='step'){n=Math.round(5*th/(60*D));om=Math.max(-3,Math.min(3,om));x=n*60*D}mode='step';s=0;sl.value=0;n+=q;word();go()};
$('#stop').onclick=()=>set(0);$('#fwd').onclick=()=>by(1);$('#back').onclick=()=>by(-1);cv.addEventListener('keydown',e=>{const q={ArrowRight:1,ArrowLeft:-1}[e.key];if(q){e.preventDefault();by(q)}});
/* by hand */
const ang=e=>{const r=cv.getBoundingClientRect();return[Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2),Math.hypot(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)/r.width]};
cv.addEventListener('pointerdown',e=>{const[a,r]=ang(e);if(e.button||!L||r>.46||r<.03)return;mode='run';s=0;sl.value=0;word();om=0;brake=0;drag={a,t:performance.now()};cv.setPointerCapture(e.pointerId);cv.classList.add('on');go()});
cv.addEventListener('pointermove',e=>{if(!drag)return;const[a,r]=ang(e);if(r<.03)return;const q=performance.now(),dt=Math.max(.004,(q-drag.t)/1000);let d=a-drag.a;d-=Math.round(d/(2*Math.PI))*2*Math.PI;th+=d;om=om*.55+Math.max(-14,Math.min(14,d/dt))*.45;drag.a=a;drag.t=q;go()});
/* a finger that starts on the rotor turns it; the rest of the motor still scrolls the page */
cv.addEventListener('touchstart',e=>{const t=e.touches[0];if(ang(t)[1]<.23&&e.cancelable)e.preventDefault()},{passive:false});
const up=()=>{if(!drag)return;if(performance.now()-drag.t>110)om=0;drag=null;cv.classList.remove('on');go()};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;go()}).observe($('.bench'));let lw=0;addEventListener('resize',()=>{if(innerWidth!=lw){lw=innerWidth;size();draw()}});
Promise.all(['motor','glow-a','glow-b','glow-c','rotor-0','rotor-1','rotor-2'].map(load)).then(i=>{I=i;I.push(i[6]);lw=innerWidth;size();x=5*th;draw();cv.style.background='none';if(!still)set(6)}).catch(()=>{});
window.M={get th(){return th},get om(){return om},get x(){return x},get mode(){return mode},get amp(){return amp},get s(){return s},get ready(){return !!L},get idle(){return !raf},AX}})();
