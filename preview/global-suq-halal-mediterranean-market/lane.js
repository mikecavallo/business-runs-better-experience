// The shutters. p: 0 shut, 1 up. Heavy to pull; past halfway the spring takes it; let go early and it drops.
(()=>{
const lane=document.querySelector('.lane'),first=document.querySelector('.first'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const S=[...lane.querySelectorAll('.stall')].map((el,i)=>({el,i,sh:el.querySelector('.sh'),grip:el.querySelector('.grip'),btn:el.querySelector('.cap button'),far:el.querySelector('.far'),p:+el.dataset.p||0,v:0,goal:null,hold:null,lit:0,seen:false}));
const lamps=[...document.querySelectorAll('.lamps i')],count=document.getElementById('n'),[prev,next]=document.querySelectorAll('.ar');
const phone=matchMedia('(max-width:760px)');if(phone.matches)S[1].p=.3;            // on a phone the middle shutter starts low, colour showing under it
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));let raf=0,last=0;
function paint(s){
  const g=clamp(s.p*1.15,0,1)*s.lit;s.el.style.setProperty('--p',s.p.toFixed(4));s.el.style.setProperty('--g',(g*(2-g)).toFixed(3));s.el.style.setProperty('--l',(.12+.88*s.lit).toFixed(3));
  const open=s.p>.6;if(open!==s.open){s.open=open;s.el.classList.toggle('open',open);s.sh.setAttribute('aria-expanded',open);tally()}
}
function tally(){const k=S.filter(s=>s.open).length;lamps.forEach((l,i)=>l.classList.toggle('on',!!S[i].open));count.textContent=k===7?'All seven stalls are open.':k+' of 7 stalls open';first.classList.toggle('full',k===7)}
function wake(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(t){
  let dt=Math.min(.034,(t-last)/1000)||.016;last=t;let busy=false;
  for(const s of S){
    const want=s.p>.015||s.goal===1?1:0;                                   // the lamp comes on as the shutter leaves the ground
    if(s.lit!==want){s.lt=(s.lt||0)+dt;s.lit=want?(s.lt<.07?.55:s.lt<.13?.15:clamp((s.lt-.13)/.28,.15,1)):clamp(1-s.lt/.25,0,1);if(s.lit===want)s.lt=0;busy=true}
    let a=0;
    if(s.hold!==null){const e=s.hold-s.p;a=e*(e>0?150:210)-s.v*(e>0?21:24);busy=true}
    else if(s.goal!==null){
      if(s.goal===1)a=2.1+7.5*s.p-s.v*1.9;else a=-(3.2+3*s.p)-s.v*.9;
      busy=true;
    }else continue;
    for(let k=0;k<2;k++){s.v+=a*dt/2;s.p+=s.v*dt/2}
    if(s.p>1){s.p=1;s.v*=-.16;if(Math.abs(s.v)<.16&&s.hold===null){s.v=0;s.goal=null}}
    if(s.p<0){s.p=0;s.v*=-.2;if(Math.abs(s.v)<.3&&s.hold===null){s.v=0;s.goal=null}}
    paint(s);
  }
  raf=busy?requestAnimationFrame(tick):0;
}
function go(s,g){s.goal=g;s.hold=null;load(s);if(calm){s.p=g;s.lit=g;s.goal=null;s.v=0;paint(s)}else wake()}
function load(s){if(s.seen)return;s.seen=true;s.el.querySelectorAll('img[data-src]').forEach(i=>{i.src=i.dataset.src})}
// ---- pulling by mouse or finger
S.forEach(s=>{
  let y0,x0,p0,drag=null,vy=0,ly,lt,h,sl,moved=false;
  const down=e=>{if(e.button)return;y0=ly=e.clientY;x0=e.clientX;p0=s.p;lt=e.timeStamp;h=s.sh.offsetHeight;sl=lane.scrollLeft;drag=null;moved=false;vy=0;
    addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up)};
  const move=e=>{const dx=e.clientX-x0,dy=e.clientY-y0;
    if(drag===null){if(Math.hypot(dx,dy)<6)return;moved=true;drag=Math.abs(dy)>=Math.abs(dx)?(e.pointerType==='mouse'||s.touchGrip?'y':'no'):(e.pointerType==='mouse'?'x':s.touchGrip?'sx':'no');if(drag==='y'){load(s);s.goal=null}if(drag==='x')lane.classList.add('pan')}
    if(drag==='y'){const d=-dy/h;s.hold=clamp(p0+d,0,1);vy=.7*vy+.3*(-(e.clientY-ly)/h/Math.max(.001,(e.timeStamp-lt)/1000));ly=e.clientY;lt=e.timeStamp;if(calm){s.p=s.hold;s.lit=s.p>.01?1:0;paint(s)}else wake()}
    if(drag==='x'||drag==='sx')lane.scrollLeft=sl-dx};
  const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);s.touchGrip=false;lane.classList.remove('pan');
    if(drag==='y'){s.hold=null;go(s,s.p+vy*.12>.5?1:0)}if(moved)setTimeout(()=>moved=false,0)};
  s.grip.addEventListener('pointerdown',()=>{s.touchGrip=true});
  s.sh.addEventListener('pointerdown',down);
  s.sh.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();return}go(s,s.open||s.goal===1?0:1)});
  s.sh.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();go(s,e.key==='ArrowUp'?1:0)}if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=S[s.i+(e.key==='ArrowRight'?1:-1)];if(n){n.sh.focus({preventScroll:true});show(n)}}});
  s.sh.addEventListener('focus',()=>{if(s.sh.matches(':focus-visible'))show(s)});
  s.btn.addEventListener('click',()=>{go(s,1);s.sh.focus({preventScroll:true})});
});
// ---- walking the lane
const mid=s=>s.el.offsetLeft+s.el.offsetWidth/2-lane.clientWidth/2;
function show(s,jump){lane.scrollTo({left:mid(s),behavior:jump||calm?'auto':'smooth'})}
const near=()=>S.reduce((a,b)=>Math.abs(mid(b)-lane.scrollLeft)<Math.abs(mid(a)-lane.scrollLeft)?b:a);
function look(){const W=lane.clientWidth,c=lane.scrollLeft+W/2;for(const s of S){const d=(s.el.offsetLeft+s.el.offsetWidth/2-c)/W;if(Math.abs(d)<1.1)load(s);s.far.style.setProperty('--px',calm?'0px':(clamp(d,-1,1)*s.el.offsetWidth*-.022).toFixed(1)+'px')}
  const m=near();for(const s of S)s.el.classList.toggle('mid',s===m);
  prev.disabled=lane.scrollLeft<8;next.disabled=lane.scrollLeft>lane.scrollWidth-W-8}
lane.addEventListener('scroll',()=>requestAnimationFrame(look),{passive:true});
prev.onclick=()=>show(S[Math.max(0,near().i-1)]);next.onclick=()=>show(S[Math.min(6,near().i+1)]);
let px;lane.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||e.target.closest('button'))return;px=[e.clientX,lane.scrollLeft];lane.classList.add('pan');const m=e=>lane.scrollLeft=px[1]-(e.clientX-px[0]),u=()=>{lane.classList.remove('pan');removeEventListener('pointermove',m);removeEventListener('pointerup',u)};addEventListener('pointermove',m);addEventListener('pointerup',u)});
document.querySelector('.all').onclick=()=>{const c=near().i;if(phone.matches)show(S[c]);S.forEach((s,i)=>{const d=Math.abs(i-c);if(!s.open)setTimeout(()=>go(s,1),calm?0:phone.matches?d&&240+190*d:130*d)})};
function size(){const keep=near(),W=lane.clientWidth;let H,w;
  if(phone.matches){const rest=first.offsetHeight-lane.offsetHeight+document.querySelector('.note').offsetHeight;H=clamp(document.documentElement.clientHeight-rest,300,W*1.13);w=Math.round(H*.6675)}else{lane.style.removeProperty('--h');H=lane.clientHeight;w=Math.round(H*.75)}
  lane.style.setProperty('--h',H+'px');lane.style.setProperty('--w',w+'px');lane.style.setProperty('--lead',W<w*1.9?(W-w)/2+'px':'0px');document.documentElement.style.setProperty('--bar',document.querySelector('.note').offsetHeight+'px');return keep}
size();S.forEach(s=>{s.lit=s.p>0?1:0;paint(s)});show(S[1],true);look();tally();
let was='';addEventListener('resize',()=>{const d=document.documentElement,is=d.clientWidth+'x'+d.clientHeight;if(is===was)return;was=is;const k=size();show(k,true);look()});
if(document.fonts)document.fonts.ready.then(()=>{if(phone.matches){const k=size();show(k,true);look()}});
addEventListener('load',()=>setTimeout(()=>S.forEach(load),900));
})();
