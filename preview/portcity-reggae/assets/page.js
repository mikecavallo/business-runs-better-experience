(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];document.documentElement.classList.add("js");
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.addEventListener("click",e=>{if(e.target.closest("[data-x]"))e.preventDefault()});
// menu
const bg=$(".burger"),nav=$("#menu"),sb=$(".sub>button");
const menu=o=>{nav.classList.toggle("open",o);bg.setAttribute("aria-expanded",o)},sub=o=>sb.setAttribute("aria-expanded",o);
bg.onclick=()=>menu(!nav.classList.contains("open"));sb.onclick=()=>sub(sb.getAttribute("aria-expanded")!="true");
nav.addEventListener("click",e=>{const a=e.target.closest("a");if(a&&!a.matches("[data-x]"))menu(false)});
document.addEventListener("click",e=>{if(!e.target.closest(".top")){menu(false);sub(false)}else if(!e.target.closest(".sub"))sub(false)});
document.addEventListener("keydown",e=>{if(e.key=="Escape"){menu(false);sub(false)}});
// board
const pl=$$(".pl"),tr=$$(".track"),v=[.85,.85,.85,.85],was=[...v],tip=$("#tip"),play=$("#play"),names=["Drums","Bass","Guitar","Keys"];
let seen=true,raf=0,last=0,step=33,slow=0,sm=[0,0,0,0];
const paint=()=>{for(let i=0;i<4;i++){const e=R.on?R.env(i)*(v[i]>.02?1:0):0;sm[i]=Math.max(e,sm[i]*.78);const k=calm?0:sm[i];
  const base=.94-v[i]*.98,d=R.on&&!calm?base+.2*v[i]*(1-k):base;pl[i].style.setProperty("--d",Math.max(0,Math.min(.92,d)).toFixed(3));pl[i].style.setProperty("--k",(k*v[i]).toFixed(3));tr[i].style.setProperty("--m",(R.on?sm[i]*v[i]:0).toFixed(3))}};
const R=window.Riddim,loop=t=>{raf=0;if(t-last>=step-4){const gap=t-last;if(last&&gap<1000){slow=slow*.9+gap*.1;if(slow>step*1.9&&step<120)step*=1.5}last=t;paint()}if(R.on&&seen&&!document.hidden)raf=requestAnimationFrame(loop)};
const kick=()=>{if(!raf&&R.on){last=0;raf=requestAnimationFrame(loop)}};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;kick()}).observe($(".board"));document.addEventListener("visibilitychange",kick);
function set(i,x,say){v[i]=Math.max(0,Math.min(1,x));if(v[i]>.05)was[i]=v[i];const n=Math.round(v[i]*100);tr[i].style.setProperty("--v",v[i]);tr[i].setAttribute("aria-valuenow",n);tr[i].setAttribute("aria-valuetext",n?n+" percent":"Out");pl[i].setAttribute("aria-pressed",n>4);R.level(i,v[i]);if(!R.on)paint();if(say)tip.textContent=say}
tr.forEach((t,i)=>{const at=e=>{const b=t.getBoundingClientRect();set(i,1-(e.clientY-b.top-17)/(b.height-34))};
 t.addEventListener("pointerdown",e=>{if(e.button)return;t.setPointerCapture(e.pointerId);at(e);t.focus({preventScroll:true})});t.addEventListener("pointermove",e=>{if(t.hasPointerCapture(e.pointerId))at(e)});
 t.addEventListener("pointerup",()=>{tip.textContent=R.on?(v[i]<.05?names[i]+" dropped out. Bring it back.":"Now hold Echo and drop a player."):"Press play to hear it."});
 t.addEventListener("keydown",e=>{const d={ArrowUp:.05,ArrowRight:.05,ArrowDown:-.05,ArrowLeft:-.05,PageUp:.2,PageDown:-.2}[e.key];if(d){e.preventDefault();set(i,v[i]+d)}else if(e.key=="Home"||e.key=="End"){e.preventDefault();set(i,e.key=="End"?1:0)}})});
pl.forEach((p,i)=>p.onclick=()=>{const out=v[i]>.05;set(i,out?0:was[i]||.85,out?names[i]+" out. Tap to bring it back.":names[i]+" back in.");if(!R.on)go()});
const lab=$("b",play);let busy=false;
async function go(){if(busy)return;busy=true;lab.textContent="Warming up";try{await R.play(v);play.setAttribute("aria-pressed",true);lab.textContent="Stop the riddim";tip.textContent="Drag a fader, or tap a player to drop them out.";kick()}catch(e){lab.textContent="Play the riddim";tip.textContent="Sound isn’t available in this browser."}busy=false}
function halt(){R.stop();play.setAttribute("aria-pressed",false);lab.textContent="Play the riddim";sm=[0,0,0,0];paint()}
play.onclick=()=>R.on?halt():go();document.addEventListener("visibilitychange",()=>{if(document.hidden&&R.on)halt()});
const ec=$("#echo"),eo=d=>{ec.classList.toggle("on",d);R.echo(d)};
ec.addEventListener("pointerdown",e=>{ec.setPointerCapture(e.pointerId);eo(true);if(!R.on)go().then(()=>{if(ec.classList.contains("on"))R.echo(true)})});["pointerup","pointercancel","lostpointercapture","blur"].forEach(n=>ec.addEventListener(n,()=>eo(false)));
ec.addEventListener("keydown",e=>{if((e.key==" "||e.key=="Enter")&&!e.repeat){e.preventDefault();eo(true);if(!R.on)go()}});ec.addEventListener("keyup",()=>eo(false));ec.addEventListener("contextmenu",e=>e.preventDefault());
v.forEach((x,i)=>set(i,x));
["pointerover","focusin","touchstart"].forEach(n=>$(".board").addEventListener(n,()=>R.render().catch(()=>{}),{once:true,passive:true}));
// countdown to the gate, 4 PM Eastern
const gate=Date.UTC(2027,3,18,20),cl=$$("#clock b");const tick=()=>{const m=Math.max(0,Math.floor((gate-Date.now())/6e4));[Math.floor(m/1440),Math.floor(m/60)%24,m%60].forEach((n,i)=>cl[i].textContent=n)};tick();setInterval(tick,1e4);
// crowd lights
const sc=$("#scene"),cv=$("#glow"),g=cv.getContext("2d"),lit=$("#lit"),all=$("#all"),N=120,P=[];let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
for(let i=0;i<N;i++){let b,bd=-1;for(let k=0;k<14;k++){const c={x:.28+rnd()*.72,y:rnd()**1.25},d=Math.min(9,...P.map(q=>Math.hypot((q.x-c.x)*2.26,(q.f-c.y)*.42)/(.4+c.y)));if(d>bd){bd=d;b=c}}P.push({x:b.x,f:b.y,y:.775+b.y*.215,r:.26+b.y*.62+rnd()*.16,p:rnd()*6.3,a:0,t:0})}
const spr=document.createElement("canvas");spr.width=spr.height=96;{const q=spr.getContext("2d"),h=q.createRadialGradient(48,48,0,48,48,48);h.addColorStop(0,"rgba(255,255,255,1)");h.addColorStop(.07,"rgba(255,250,232,.95)");h.addColorStop(.2,"rgba(255,222,150,.17)");h.addColorStop(1,"rgba(255,200,110,0)");q.fillStyle=h;q.fillRect(0,0,96,96);q.globalCompositeOperation="lighter";q.translate(48,48);for(let i=0;i<8;i++){q.rotate(Math.PI/4);const w=q.createLinearGradient(0,0,i%2?30:46,0);w.addColorStop(0,"rgba(255,255,255,.9)");w.addColorStop(1,"rgba(255,235,190,0)");q.fillStyle=w;q.beginPath();q.moveTo(0,-1.5);q.lineTo(i%2?30:46,0);q.lineTo(0,1.5);q.fill()}}
let W=0,H=0,map,ls=false,lr=0,lt=0,ld=33,sl=0;
function fit(){const b=sc.getBoundingClientRect();W=cv.width=Math.round(b.width);H=cv.height=Math.round(b.height);const k=Math.max(W/2000,H/886),px=W<861?.22:.4;map={k,ox:(W-2000*k)*px,oy:H-886*k};draw(0)}
function draw(t){g.clearRect(0,0,W,H);g.globalCompositeOperation="lighter";let move=false;const beat=R.on?R.pos()/(R.BAR/2)*Math.PI:t/900;for(const p of P){p.a+=(p.t-p.a)*.16;if(p.a<.01)continue;move=true;const sw=calm?0:Math.sin(beat+p.x*3)*7*map.k*p.r*1.4,z=96*map.k*p.r*1.05;g.globalAlpha=p.a*(calm?1:.86+.14*Math.sin(t/260+p.p));g.drawImage(spr,map.ox+p.x*2000*map.k+sw-z/2,map.oy+p.y*886*map.k-z/2,z,z)}g.globalAlpha=1;return move}
const ll=t=>{lr=0;if(t-lt>=ld-4){const gap=t-lt;if(lt&&gap<1000){sl=sl*.9+gap*.1;if(sl>ld*1.9&&ld<130)ld*=1.5}lt=t;const m=draw(t);if(!m&&!P.some(p=>p.t)||calm&&P.every(p=>Math.abs(p.a-p.t)<.01))return}if(ls&&!document.hidden)lr=requestAnimationFrame(ll)};
const wake=()=>{if(!lr&&ls){lt=0;lr=requestAnimationFrame(ll)}};
const tell=()=>{const n=P.filter(p=>p.t).length;lit.textContent=n==N?"Every light is up.":n?n+(n==1?" light up.":" lights up."):"Hold up a light. Move across the crowd.";all.textContent=n==N?"Lights down":"Light up the crowd"};
const near=e=>{const b=sc.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,rad=Math.max(70,W*.055);let c=0;for(const p of P){const dx=map.ox+p.x*2000*map.k-x,dy=(map.oy+p.y*886*map.k-y)*.75;if(!p.t&&dx*dx+dy*dy<rad*rad){p.t=1;c++}}if(c){tell();wake()}};
sc.addEventListener("pointermove",near);sc.addEventListener("pointerdown",near);
all.onclick=()=>{const up=P.some(p=>!p.t);P.forEach(p=>{const d=up?p.x*650:0;setTimeout(()=>{p.t=up?1:0;wake()},calm?0:d)});setTimeout(tell,calm||!up?0:670)};
new IntersectionObserver(e=>{ls=e[0].isIntersecting;wake()}).observe(sc);new ResizeObserver(fit).observe(sc);
// photo viewer
const dg=$("#view"),im=$("img",dg),ph=$$("#strip img");let at=0,x0=null;const show=i=>{at=(i+ph.length)%ph.length;im.src=ph[at].getAttribute("src");im.alt=ph[at].alt;if(!calm)im.animate([{opacity:0,transform:"scale(.985)"},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(.22,.8,.24,1)"})};
$$("#strip button").forEach((b,i)=>b.onclick=()=>{dg.showModal();show(i)});$(".x",dg).onclick=()=>dg.close();$(".pv-b",dg).onclick=()=>show(at-1);$(".nx-b",dg).onclick=()=>show(at+1);
dg.addEventListener("keydown",e=>{if(e.key=="ArrowRight")show(at+1);if(e.key=="ArrowLeft")show(at-1)});dg.addEventListener("close",()=>$$("#strip button")[at].focus());
im.addEventListener("pointerdown",e=>{x0=e.clientX;e.preventDefault()});dg.addEventListener("pointerup",e=>{if(x0!=null&&Math.abs(e.clientX-x0)>45)show(at+(e.clientX<x0?1:-1));x0=null});
// preview-only forms
$$("form.pv").forEach(fm=>fm.addEventListener("submit",e=>{e.preventDefault();$(".done",fm).textContent="This is a design preview. Please contact PortCity Reggae at info@portcityreggae.com."}));
})();
