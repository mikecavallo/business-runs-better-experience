(()=>{const $=(s,r=document)=>r.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const top=$('.top'),menu=$('.menu');menu.onclick=()=>{const o=top.classList.toggle('open');menu.setAttribute('aria-expanded',o)};$('#nav').addEventListener('click',e=>{if(e.target.closest('a')){top.classList.remove('open');menu.setAttribute('aria-expanded',false)}});
let t;const stay=$('.stay');document.addEventListener('click',e=>{const a=e.target.closest('[data-stay]');if(!a)return;e.preventDefault();stay.textContent='This preview is one page, so that link stays here.';clearTimeout(t);t=setTimeout(()=>stay.textContent='',3600)});
$('#form').onsubmit=e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact Carolina Custom Curbing at 919-201-7571.'};
const v=$('.view');$('.wall').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=$('img',b),o=$('img',v);o.src=i.src;o.alt=i.alt;v.showModal()};v.onclick=e=>{if(e.target!==$('img',v))v.close()};
// ---- the patio: rub away the tired slab
const box=$('.slab'),pic=$('.slab img'),cv=$('.slab canvas'),c=cv.getContext('2d'),say=$('.roll p'),btn=$('.roll button'),slab=new Image;
let W=0,H=0,d=1,done=false,seen=new Set,strokes=[],brush,raf=0,ready=false;
function dab(){const s=128,b=document.createElement('canvas');b.width=b.height=s;const g=b.getContext('2d'),q=g.createRadialGradient(64,64,30,64,64,64);q.addColorStop(0,'#000');q.addColorStop(.72,'rgba(0,0,0,.85)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,s,s);g.globalCompositeOperation='destination-out';let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<130;i++){const a=R()*6.3,l=44+R()*20;g.globalAlpha=R()*.8;g.beginPath();g.arc(64+Math.cos(a)*l,64+Math.sin(a)*l,1+R()*4,0,7);g.fill()}return b}
const size=()=>Math.max(80,Math.min(W*.13,170));
function spot(x,y){const z=size()*(.62+.75*y/H);c.globalCompositeOperation='destination-out';c.drawImage(brush,x-z,y-z*.62,z*2,z*1.24)}
function mark(x,y){for(let a=-1;a<=1;a++)seen.add(Math.round(x/W*12+a*.6)+':'+Math.round(y/H*7))}
function line(a,b){const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/(size()*.18)));for(let i=1;i<=n;i++)spot(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);mark(...b)}
function lay(){const r=box.getBoundingClientRect(),p=pic.getBoundingClientRect();W=p.width;H=p.height;if(!W||!slab.naturalWidth||!pic.naturalWidth)return;d=Math.min(devicePixelRatio||1,1.5);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);c.globalCompositeOperation='source-over';if(done)return;
 const s=Math.max(W/1500,H/908),op=getComputedStyle(pic).objectPosition.split(' ').map(q=>parseFloat(q)/100);c.drawImage(slab,(W-1500*s)*op[0],(H-908*s)*op[1],1500*s,908*s);for(const[a,b]of strokes)line([a[0]*W,a[1]*H],[b[0]*W,b[1]*H]);ready=true}
const finish=()=>{done=true;say.textContent='The whole patio is refaced.';btn.textContent='Show the old concrete'};
let id=null,last;const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const go=(a,b)=>{line(a,b);strokes.push([[a[0]/W,a[1]/H],[b[0]/W,b[1]/H]])};
cv.addEventListener('pointerdown',e=>{if(done||e.button||id!==null||raf)return;id=e.pointerId;try{cv.setPointerCapture(id)}catch(_){}last=at(e);if(e.pointerType!='touch')go(last,last)});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const p=at(e);go(last,p);last=p;if(seen.size>58){id=null;wipe(false)}});
const end=e=>{if(e.pointerId===id)id=null};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
function wipe(){if(raf||done)return;if(calm){c.clearRect(0,0,W,H);return finish()}const t0=performance.now(),rows=5;let p=[-60,H*.2];(function f(n){const k=Math.min(1,(n-t0)/2600)*rows,i=Math.min(rows-1,Math.floor(k)),u=k-i,x=(i%2?1-u:u)*(W+120)-60,y=H*(.2+.8*(i+.35)/rows);const q=[x,y];line(q[1]!=p[1]?q:p,q);p=q;if(k<rows)raf=requestAnimationFrame(f);else{raf=0;c.clearRect(0,0,W,H);finish()}})(t0)}
btn.onclick=()=>{if(raf)return;if(done){done=false;strokes=[];seen.clear();lay();say.textContent='Rub the tired concrete to reface it.';btn.textContent='Reface the whole patio'}else wipe()};
new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){o.disconnect();brush=dab();slab.onload=lay;slab.src='assets/slab.webp';pic.complete?lay():pic.addEventListener('load',lay);let w=0;new ResizeObserver(()=>{if(raf)return;const n=pic.clientWidth+'x'+pic.clientHeight;if(n!=w){w=n;lay()}}).observe(pic)}},{rootMargin:'700px'}).observe(box);
window.R={get done(){return done},get ready(){return ready}}})();
