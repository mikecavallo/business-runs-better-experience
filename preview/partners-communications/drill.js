// Steer the drill. Units are metres in the picture; the visitor's own path becomes the bore and the conduit.
(()=>{
const $=i=>document.getElementById(i),stage=$('stage'),bg=$('bg'),lit=$('lit'),cv=$('bore'),c=cv.getContext('2d'),head=$('head'),tip=$('tip'),tags=$('tags'),auto=$('auto'),again=$('again');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,C=Math,clamp=(v,a,b)=>C.min(b,C.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
const LAY={
 wide:{v:[-24,24,-14,20],fit:[37,47,22.5],sy:.56,in:[-11,-.05],a0:-.42,out:15.6,ck:[0,3.6,-2.7],lit:[966,200,1434,900,50],speed:3.9,turn:3.1,low:-8.6,strips:[7.6,13.8,20.4],
  ob:[{n:'Water main',x:-6.4,y:-3.3,r:.5,t:'the water main'},{n:'Sewer',x:7.4,y:-4.7,r:.85,t:'the sewer'},{n:'Gas line',x:11.2,y:-1.6,r:.3,t:'the gas line'},{n:'Rock',x:.6,y:-6.7,r:1.5,ex:1.15,t:'solid rock'}],
  way:[[-8.6,-1.35],[-6.3,-2.05],[-3.6,-3.5],[0,-4.1],[4,-3.6],[7.4,-3.1],[10.4,-2.9],[13,-2.2],[15.6,.15]]},
 tall:{v:[-10.5,10.5,-20,20],fit:[19,20.6,30],sy:.5,in:[-4.15,-.05],a0:-.72,out:6.1,ck:[.1,1.75,-2.3],lit:[466,224,710,1008,56],speed:2.5,turn:1.7,low:-10,strips:[3.2,6.4,9.6],
  ob:[{n:'Water main',x:-2.7,y:-4.9,r:.4,t:'the water main'},{n:'Sewer',x:3.9,y:-4.7,r:.65,t:'the sewer'},{n:'Rock',x:.3,y:-7.4,r:1.35,ex:1.15,t:'solid rock'}],
  way:[[-3.1,-1.3],[-1.9,-2.8],[0,-3.6],[1.9,-3.5],[3.9,-3.1],[5.1,-2],[6.1,.15]]}};
let K,L,W,H,s,ox,oy,dpr,path,ang,mode='wait',hold=false,aim=null,keys={},t0=0,pull=0,pulse=0,back=0,last=0,raf=0,msgT=0,wp=0,spin=0,dead=0,turn=0;
const X=x=>ox+x*s,Y=y=>oy-y*s;
const say=(t)=>{if(tip.textContent!==t)tip.textContent=t};
const bed=x=>{const d=C.abs(x-L.ck[0])/L.ck[1],u=clamp((d-.45)/.73,0,1);return L.ck[2]*(1-u*u*(3-2*u))};
function size(){
  const nk=matchMedia('(max-aspect-ratio: 9/10)').matches?'tall':'wide',ch=nk!==K;K=nk;L=LAY[K];W=stage.clientWidth;H=stage.clientHeight;
  s=clamp(H/L.fit[2],W/L.fit[1],W/L.fit[0]);const v=L.v,q=document.querySelector('.say');let sy=L.sy;if(K==='tall')sy=clamp((q.offsetTop+q.offsetHeight+7.3*s)/H,.46,.61);s=C.max(s,H*sy/v[3],H*(1-sy)/-v[2]);ox=W/2;oy=H*sy;if(K==='wide'&&W/s<40)ox=W/2-.2*s;
  Object.assign(bg.style,{left:X(v[0])+'px',top:Y(v[3])+'px',width:(v[1]-v[0])*s+'px',height:(v[3]-v[2])*s+'px'});
  const [l,t,w,h,p]=L.lit,k=s/p;Object.assign(lit.style,{left:X(v[0])+l*k+'px',top:Y(v[3])+t*k+'px',width:w*k+'px',height:h*k+'px'});
  const on=mode==='done',x0=v[0]+l/p,n=[x0,...L.strips.map((q,i)=>i?(L.strips[i-1]+q)/2:(q-3.2<x0?x0+2:q-3.2)),v[1]];
  lit.innerHTML='';for(let i=0;i<n.length-1;i++){const e=document.createElement('i'),a=(n[i]-x0)*s,b=(n[i+1]-x0)*s,f=.5*s;const A=i?a-f:a,B=i<n.length-2?b+f:b;
    e.style.cssText=`left:${A}px;width:${B-A}px;background-image:url(assets/${K}-lit.webp);background-size:${w*k}px ${h*k}px;background-position:${-A}px 0;`;const m=`linear-gradient(90deg,${i?'transparent':'#000'} 0,#000 ${i?2*f:0}px,#000 calc(100% - ${i<n.length-2?2*f:0}px),${i<n.length-2?'transparent':'#000'} 100%)`;e.style.webkitMaskImage=e.style.maskImage=m;e.dataset.x=(n[i]+n[i+1])/2;if(on)e.className='on';lit.append(e)}
  const e=document.createElement('i');e.className='all'+(on?' on':'');e.style.cssText=`left:0;width:100%;background-image:url(assets/${K}-lit.webp);background-size:100% 100%`;lit.append(e);
  dpr=C.min(devicePixelRatio||1,1.5);const top=C.max(0,Y(3.2));cv.style.cssText=`left:0;top:${top}px;width:${W}px;height:${H-top}px`;cv.width=W*dpr;cv.height=(H-top)*dpr;cv._t=top;
  tags.innerHTML='';for(const o of L.ob){const q=document.createElement('span');q.textContent=o.n;q.style.left=X(o.x)+'px';q.style.top=(o.n==='Gas line'?Y(o.y+o.r)-29:Y(o.y-o.r*(o.ex?.86:1))+5)+'px';o.el=q;tags.append(q);const hitBar=()=>{const r=q.getBoundingClientRect();return [tip,auto,again].some(e=>{const b=e.getBoundingClientRect();return b.width&&r.left<b.right+6&&r.right>b.left-6&&r.bottom>b.top-6})||r.bottom>stage.getBoundingClientRect().bottom-4};
    if(hitBar())q.style.top=Y(o.y+o.r*.55)+'px';if(hitBar())q.style.top=Y(o.y+o.r)-28+'px';if(hitBar())q.style.visibility='hidden'}
  if(ch)reset();else draw();
}
function reset(){path=[[L.in[0],L.in[1]]];ang=L.a0;turn=0;mode='wait';hold=false;aim=null;pull=pulse=back=0;wp=0;lit.querySelectorAll('i').forEach(e=>e.classList.remove('on','fl'));head.classList.remove('gone','hold');head.classList.add('wait');auto.hidden=false;again.hidden=true;say('Hold the drill head and drag to steer. Keep clear of the creek bed and the pipes.');draw()}
const tipPos=()=>path[path.length-1];
function hit(x,y){
  for(const o of L.ob){const d=C.hypot((x-o.x)/(o.ex||1),(y-o.y)/(o.ex?.86:1));if(d<o.r+.36)return o}
  if(C.abs(x-L.ck[0])<L.ck[1]*1.2&&y>bed(x)-.5)return {t:'the creek bed'};
  return null}
function bump(o){back=K==='wide'?2.4:1.6;mode='back';turn=0;dead=performance.now();navigator.vibrate&&navigator.vibrate(40);say(o.w||`Too close to ${o.t}. Pulled back a little: steer around it.`);if(o.el){o.el.classList.add('hit');setTimeout(()=>o.el.classList.remove('hit'),1500)}}
function step(dt){
  const p=tipPos();let want=ang,go=false;
  if(mode==='auto'){while(wp<L.way.length-1&&L.way[wp][0]<p[0]+.9)wp++;const w=L.way[wp];want=C.atan2(w[1]-p[1],w[0]-p[0]);go=true}
  else if(keys.ArrowRight||keys.ArrowUp||keys.ArrowDown){want=ang+(keys.ArrowUp?1:0)-(keys.ArrowDown?1:0);go=true}
  else if(hold&&aim){const dx=(aim[0]-ox)/s-p[0],dy=(oy-aim[1])/s-p[1];if(C.hypot(dx,dy)>.55&&dx>-.4){want=C.atan2(dy,C.max(dx,.05));go=true}}
  if(!go)return;
  const near=L.out-p[0];if(mode!=='auto'&&near<(K==='wide'?4:2.4)&&near>.2&&p[1]>-3.9&&want>-.1)want=mix(want,C.atan2(.2-p[1],near),.75);
  want=clamp(want,-1.05,1.05);const d=L.speed*dt*(mode==='auto'?1.35:1);turn+=clamp((want-ang)*2.6,-1.25,1.25)*C.min(1,dt*9)-turn*C.min(1,dt*9);ang+=turn*d/L.turn*1.35;ang=clamp(ang,-1.05,1.05);spin+=d*5;
  const x=p[0]+C.cos(ang)*d,y=p[1]+C.sin(ang)*d;path.push([x,y]);
  if(y>=-.06&&x>L.in[0]+1){if(C.abs(x-L.out)<(K==='wide'?1.7:1.1))return finish();return bump({w:x<L.out?'You came up too soon. Pulled back: stay down until the far side.':'Past the far side. Pulled back: come up by the orange reel.'})}
  const o=hit(x,y);if(o)return bump(o);
  if(y<L.low){path[path.length-1][1]=L.low;ang=C.max(ang,0)}
  if(x>L.out+(K==='wide'?1.8:1.2))return bump({w:'Past the far side. Pulled back: come up by the orange reel.'});
  if(mode==='run')say(x<L.ck[0]-L.ck[1]?'Down you go. The creek bed is next.':x<L.ck[0]+L.ck[1]?'Under the creek.':near>4?'Clear of the creek. Mind the pipes.':'Bring it up by the orange reel.');
}
function finish(){const p=tipPos();path.push([p[0]+.12,.05]);mode='pull';pull=0;hold=false;head.classList.add('gone');head.classList.remove('hold');auto.hidden=true;say('You made it. Now the orange conduit is pulled back through your path.');
  let l=0;for(let i=1;i<path.length;i++)l+=C.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);path.len=l;if(calm){pull=1;pulse=1;light()}}
function light(){mode='done';say('The far side is connected.');again.hidden=false;const a=[...lit.querySelectorAll('i:not(.all)')].sort((p,q)=>C.abs(p.dataset.x-L.out)-C.abs(q.dataset.x-L.out));
  a.forEach((e,i)=>setTimeout(()=>{if(mode==='done')e.classList.add(calm?'on':'fl')},calm?0:i*260));setTimeout(()=>{if(mode==='done')lit.querySelector('.all').classList.add('on')},calm?0:a.length*260+500)}
const trace=(a,b)=>{c.beginPath();for(let i=a;i<b;i++)c[i>a?'lineTo':'moveTo'](X(path[i][0]),Y(path[i][1]))};
const at=(u)=>{let g=u*path.len;for(let i=1;i<path.length;i++){const d=C.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);if(g<=d)return [i,mix(path[i-1][0],path[i][0],d?g/d:0),mix(path[i-1][1],path[i][1],d?g/d:0)];g-=d}return [path.length-1,...tipPos()]};
function draw(){
  if(!path)return;c.setTransform(dpr,0,0,dpr,0,-cv._t*dpr);c.clearRect(0,cv._t,W,H);c.lineCap='round';c.lineJoin='round';const n=path.length,p=tipPos(),m=s;
  if(n>1){ // the bore, cut into the clay
    trace(0,n);c.save();c.translate(0,-.05*m);c.strokeStyle='rgba(20,6,3,.55)';c.lineWidth=.80*m;c.stroke();c.restore();c.save();c.translate(0,.06*m);c.strokeStyle='rgba(225,140,105,.55)';c.lineWidth=.70*m;c.stroke();c.restore();
    c.strokeStyle='#2b100a';c.lineWidth=.66*m;c.stroke();c.save();c.translate(0,.09*m);c.strokeStyle='#4a2015';c.lineWidth=.40*m;c.stroke();c.restore();
    if(mode!=='done'){c.strokeStyle='#4b5058';c.lineWidth=.25*m;c.stroke();c.save();c.translate(0,-.045*m);c.strokeStyle='#c9ced4';c.lineWidth=.085*m;c.stroke();c.restore();
      let g=0;c.strokeStyle='#23262b';c.lineWidth=.34*m;c.lineCap='butt';for(let i=1;i<n;i++){const dx=path[i][0]-path[i-1][0],dy=path[i][1]-path[i-1][1],d=C.hypot(dx,dy);g+=d;if(g>1.9){g=0;const q=.09/(d||1);c.beginPath();c.moveTo(X(path[i][0]-dx*q),Y(path[i][1]-dy*q));c.lineTo(X(path[i][0]+dx*q),Y(path[i][1]+dy*q));c.stroke()}}c.lineCap='round'}}
  if(mode==='pull'||mode==='done'){const [i,x,y]=at(1-pull),sv=path.slice();const seg=[[x,y],...path.slice(i)];
    const run=()=>{c.beginPath();seg.forEach((q,j)=>c[j?'lineTo':'moveTo'](X(q[0]),Y(q[1])));const e=seg[seg.length-1],rx=X(L.out+2.15-.95),ry=Y(1.25);c.quadraticCurveTo(X(e[0]+.35),Y(.95),rx,ry)};
    run();c.strokeStyle='#7d2b00';c.lineWidth=.46*m;c.stroke();c.strokeStyle='#ff6a13';c.lineWidth=.37*m;c.stroke();c.save();c.translate(0,-.08*m);c.strokeStyle='#ffc08f';c.lineWidth=.07*m;c.stroke();c.restore();
    if(pull<1){const a=i<path.length?C.atan2(path[i][1]-path[i-1][1],path[i][0]-path[i-1][0]):0;c.save();c.translate(X(x),Y(y));c.rotate(-a);c.fillStyle='#3a3e45';c.beginPath();c.moveTo(-.75*m,0);c.lineTo(-.1*m,-.42*m);c.lineTo(.28*m,-.34*m);c.lineTo(.28*m,.34*m);c.lineTo(-.1*m,.42*m);c.fill();c.fillStyle='#aab0b7';for(const k of[-.24,0,.24])c.fillRect(-.3*m,k*m-.04*m,.42*m,.08*m);c.restore()}
    if(pulse>0&&pulse<1){const [,gx,gy]=at(pulse);for(const[r,a]of[[2.6,.22],[1.2,.5],[.42,1]]){const g=c.createRadialGradient(X(gx),Y(gy),0,X(gx),Y(gy),r*m);g.addColorStop(0,`rgba(255,244,205,${a})`);g.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=g;c.fillRect(X(gx)-r*m,Y(gy)-r*m,2*r*m,2*r*m)}}}
  else{ // drill head with its slanted blade
    c.save();c.translate(X(p[0]),Y(p[1]));c.rotate(-ang);c.fillStyle='#2a2d33';c.fillRect(-1.15*m,-.19*m,1.1*m,.38*m);c.fillStyle='#8d939b';c.fillRect(-1.15*m,-.15*m,1.1*m,.1*m);c.fillStyle=C.sin(spin)>0?'#d6dadf':'#a7adb5';const q=.27+.1*C.cos(spin);c.beginPath();c.moveTo(-.1*m,-q*m);c.lineTo(.42*m,-q*.45*m);c.lineTo(.5*m,q*.5*m);c.lineTo(-.1*m,q*m);c.fill();c.fillStyle='#ff6a13';c.fillRect(-.78*m,-.19*m,.13*m,.38*m);c.restore();
    head.style.transform=`translate(${X(p[0])}px,${Y(p[1])}px)`}
}
function loop(t){raf=0;const dt=C.min(.04,(t-last)/1000||.016);last=t;
  if(mode==='run'||mode==='auto')for(let i=0;i<2&&(mode==='run'||mode==='auto');i++)step(dt/2);
  else if(mode==='back'){if(t-dead>260){let d=dt*6;while(d>0&&back>0&&path.length>2){const a=path.pop(),b=tipPos(),l=C.hypot(a[0]-b[0],a[1]-b[1]);d-=l;back-=l;ang=C.atan2(a[1]-b[1],a[0]-b[0])}if(back<=0||path.length<=2){mode='run';if(path.length<=2)ang=L.a0;hold=false;head.classList.remove('hold');head.classList.add('wait')}}}
  else if(mode==='pull'){if(pull<1)pull=C.min(1,pull+dt/1.9);else{pulse+=dt/1.0;if(pulse>=1){pulse=1;light()}}}
  draw();if(mode==='auto'||mode==='back'||mode==='pull'||(mode==='run'&&(hold||keys.ArrowRight||keys.ArrowUp||keys.ArrowDown)))run()}
const run=()=>{if(!raf){if(performance.now()-last>120)last=performance.now();raf=requestAnimationFrame(loop)}};
const loc=e=>{const r=stage.getBoundingClientRect();aim=[e.clientX-r.left,e.clientY-r.top]};
const grab=e=>{if(mode!=='wait'&&mode!=='run')return;if(e.button)return;e.preventDefault();head.focus({preventScroll:true});mode='run';hold=true;loc(e);head.classList.add('hold');head.classList.remove('wait');try{stage.setPointerCapture(e.pointerId)}catch(_){}run()};
head.addEventListener('pointerdown',e=>{e.stopPropagation();grab(e)});
stage.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.target.closest('button,a')&&e.clientY-stage.getBoundingClientRect().top>oy)grab(e)});
stage.addEventListener('pointermove',e=>{if(hold)loc(e)});
const drop=()=>{if(hold){hold=false;head.classList.remove('hold');if(mode==='run')head.classList.add('wait')}};stage.addEventListener('pointerup',drop);stage.addEventListener('pointercancel',drop);
head.addEventListener('keydown',e=>{if(/^Arrow(Right|Up|Down)$/.test(e.key)){e.preventDefault();if(mode==='wait')mode='run';if(mode!=='run')return;keys[e.key]=1;head.classList.remove('wait');run()}});
addEventListener('keyup',e=>{delete keys[e.key]});addEventListener('blur',()=>{keys={};drop()});
auto.onclick=()=>{reset();mode='auto';head.classList.remove('wait');auto.hidden=true;say('Over the water main, under the creek bed, over the sewer.');if(calm){for(let i=0;i<4000&&mode==='auto';i++)step(.016);draw()}else run()};
again.onclick=()=>{reset();head.focus({preventScroll:true})};
const mb=document.querySelector('.menu'),nav=$('nav');mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)};nav.onclick=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded',false)};
new ResizeObserver(size).observe(stage);size();document.fonts&&document.fonts.ready.then(size);
window.DRILL={get st(){return{mode,path,ang,s,ox,oy,pull,pulse}},L:()=>L};
})();
