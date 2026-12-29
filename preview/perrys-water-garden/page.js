(()=>{'use strict';
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// photo viewer
const v=$('#viewer'),im=v.querySelector('img'),reel=[...document.querySelectorAll('.reel .ph')];let at=0,from=null;
const show=i=>{at=(i+reel.length)%reel.length;const s=reel[at].firstElementChild;im.src=s.src;im.alt=s.alt};
document.addEventListener('click',e=>{const b=e.target.closest('.ph');if(!b)return;from=b;show(reel.findIndex(r=>r.dataset.n===b.dataset.n));v.showModal()});
v.querySelector('.x').onclick=()=>v.close();v.querySelector('.pv').onclick=()=>show(at-1);v.querySelector('.nx').onclick=()=>show(at+1);
v.addEventListener('click',e=>{if(e.target===v)v.close()});v.addEventListener('close',()=>from&&from.focus());
v.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)});
let tx=null;v.addEventListener('pointerdown',e=>tx=e.clientX);v.addEventListener('pointerup',e=>{if(tx!==null&&Math.abs(e.clientX-tx)>45)show(at+(e.clientX<tx?1:-1));tx=null});
// form and links that only exist on the real site
const said='This is a design preview. Please contact Perry’s Water Gardens at 828-524-3264.';
$('#ask').addEventListener('submit',e=>{e.preventDefault();$('#told').textContent=said});
$('#privacy').addEventListener('click',e=>{e.preventDefault();$('#footer').textContent=said});
// the umbrella and the pop-up shower
const box=$('#rain'),c=$('#shower'),x=c.getContext('2d'),b=$('#brolly'),shade=$('.shade'),S=new Image,N=14,FW=514,FH=432,AX=256.8;
let W=0,H=0,D=1,on=false,p=0,wet=0,seen=false,run=0,last=0,drops=[],rings=[],cx=0,ty=0,k=1;
function size(){const r=box.getBoundingClientRect(),s=shade.firstElementChild.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,2);c.width=W*D;c.height=H*D;const phone=W<760;k=(phone?Math.min(W*.80,330):Math.min(W*.36,500))/FW;cx=phone?W/2:s.left-r.left+s.width/2;ty=s.top-r.top-FH*k-(phone?6:14);draw()}
const fall=()=>({x:Math.random()*(W+60)-30,y:-Math.random()*H,v:.75+Math.random()*.45,l:14+Math.random()*16,g:H*(.12+Math.random()*.86)});
const roof=X=>{const d=(X-cx)/(FW*k*.49*ease(p));return Math.abs(d)<1?ty+FH*k*(.08+.36*d*d):1e9};
const ease=t=>t*t*(3-2*t);
function draw(){x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
 x.strokeStyle='#d9f1ee';for(const r of rings){const t=r.t;x.globalAlpha=(1-t)*.42*(r.a||1);x.lineWidth=1.2;x.beginPath();x.ellipse(r.x,r.y,(r.s||17)*t+1,((r.s||17)*t+1)*.36,0,0,7);x.stroke()}
 if(wet>0){x.lineWidth=1.1;x.globalAlpha=.34*wet;x.beginPath();for(const d of drops){x.moveTo(d.x,d.y);x.lineTo(d.x+d.l*.12,d.y-d.l)}x.stroke()}
 x.globalAlpha=1;if(S.complete&&S.naturalWidth){const f=ease(p)*(N-1),i=Math.floor(f+1e-3),q=f-i;x.imageSmoothingQuality='high';const cell=(n,a)=>{x.globalAlpha=a;x.drawImage(S,(n%5)*FW,Math.floor(n/5)*FH,FW,FH,cx-AX*k,ty,FW*k,FH*k)};cell(i,1);if(q>.02&&i+1<N)cell(i+1,q)}x.globalAlpha=1}
function tick(n){const dt=last?Math.min(n-last,60):16;last=n;const goal=on?1:0;p+=Math.sign(goal-p)*Math.min(Math.abs(goal-p),dt/650);const w=on&&p>.5?1:0;wet+=Math.sign(w-wet)*Math.min(Math.abs(w-wet),dt/700);
 for(const d of drops){const o=d.y;d.y+=d.v*dt;d.x-=d.v*dt*.12;const R=roof(d.x);if(o<=R&&d.y>=R){if(rings.length<120&&wet>.2)rings.push({x:d.x,y:R,t:0,s:6,a:1.5});Object.assign(d,fall(),{y:-20})}else if(d.y>=d.g){if(rings.length<120&&wet>.2)rings.push({x:d.x,y:d.g,t:0});Object.assign(d,fall(),{y:-20})}}
 for(const r of rings)r.t+=dt/((r.s?260:900));rings=rings.filter(r=>r.t<1);draw();
 if(seen&&!document.hidden&&(p!==goal||wet>0||rings.length)){requestAnimationFrame(tick)}else run=0}
function kick(){if(calm){p=on?1:0;draw();return}if(!run&&seen){run=1;last=0;requestAnimationFrame(tick)}}
b.addEventListener('click',()=>{on=!on;b.setAttribute('aria-pressed',on);b.textContent=on?'Close the umbrella':'Open the umbrella';if(on&&!drops.length)drops=Array.from({length:Math.round(Math.min(110,W/9))},fall);kick()});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){if(!S.src){S.onload=()=>{size()};S.src='assets/umbrella.webp'}kick()}},{rootMargin:'300px'}).observe(box);
addEventListener('resize',size);size();document.fonts&&document.fonts.ready.then(size);document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
})();
