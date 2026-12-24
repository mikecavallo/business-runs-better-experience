(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
/* each stop: photo ratio, start and end centre, start and end zoom */
const S=[
{b:'Air',t:'Start over the water',p:'We design modern and eco-friendly coastal homes. Keep scrolling to come in.',r:1900/1067,a:[.5,.5],z:[.435,.665],s:[1,2.3],m:[.47,.5]},
{b:'Front',t:'Down to the front',p:'The challenge is to fit a house naturally to its place.',r:2400/1013,a:[.5,.5],z:[.5,.62],s:[1,1.4]},
{b:'Table',t:'In to the table',p:'We involve you in all of it, so you have an active role in the project.',r:1900/1269,a:[.55,.55],z:[.22,.47],s:[1,1.5],m:[.5,.55]},
{b:'Kitchen',t:'Through to the kitchen',p:'We strive for rigorous attention to what you need, and to the details.',r:1900/1270,a:[.5,.5],z:[.55,.5],s:[1,1.25]},
{b:'Porch',t:'And out to the porch',p:'Look back. That is the dock you came in over.',r:1900/1269,a:[.74,.42],z:[.55,.5],s:[1.6,1],m:[.78,.42]}];
const sec=$('#arrive'),stage=$('#stage'),view=$('#view'),sc=[...document.querySelectorAll('.scene')],cap=$('#cap'),h1=$('#h1');let cur=-1,shown=0,goal=0,pan=[0,0],raf=0,vw,vh,phone;
const top=()=>sec.offsetTop-parseFloat(getComputedStyle(stage).top),span=()=>sec.offsetHeight-stage.offsetHeight;
const btn=S.map((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s.b;b.onclick=()=>scrollTo({top:top()+span()*(i?(i+.3)/5:0),behavior:still?'auto':'smooth'});$('#stops').append(b);return b});
function size(){vw=view.clientWidth;vh=view.clientHeight;phone=vw<701;sc.forEach((e,i)=>{const w=Math.max(vw,vh*S[i].r);e.w=w;e.h=w/S[i].r;e.style.width=w+'px';e.style.height=e.h+'px'});read();shown=goal;draw()}
function read(){goal=clamp((scrollY-top())/span(),0,1)*5}
function draw(){const i=Math.min(4,Math.floor(shown)),s=S[i],e=sc[i];let k=clamp(shown-i,0,1);if(still)k=i===4?1:0;
  if(i!==cur){const first=cur<0;cur=i;pan=[0,0];sc.forEach((x,j)=>x.classList.toggle('on',j===i));btn.forEach((b,j)=>b.setAttribute('aria-current',j===i));$('#ct').textContent=s.t;$('#cp').textContent=s.p;if(!first){cap.classList.remove('sw');void cap.offsetWidth;cap.classList.add('sw')}}
  const a=phone&&s.m||s.a,q=k*k*(3-2*k),z=s.s[0]+(s.s[1]-s.s[0])*q,W=e.w*z,H=e.h*z;
  const x=clamp(vw/2-(a[0]+(s.z[0]-a[0])*q)*W+pan[0],vw-W,0),y=clamp(vh/2-(a[1]+(s.z[1]-a[1])*q)*H+pan[1],vh-H,0);
  e.px=vw/2-(a[0]+(s.z[0]-a[0])*q)*W;e.py=vh/2-(a[1]+(s.z[1]-a[1])*q)*H;e.lim=[vw-W,vh-H];
  e.style.transform=`translate3d(${x}px,${y}px,0) scale(${z})`;
  const f=i?0:clamp(1-k*2.600,0,1);h1.style.opacity=f;h1.style.transform=`translateY(${(1-f)*-30}px)`;view.style.setProperty('--t',f);$('#stops').style.setProperty('--p',shown/5)}
function tick(){raf=0;const d=goal-shown;shown=still||Math.abs(d)<.0015?goal:shown+d*.16;draw();if(shown!==goal)go()}
function go(){if(!raf)raf=requestAnimationFrame(tick)}
addEventListener('scroll',()=>{read();go()},{passive:true});addEventListener('resize',size);
/* look around: drag, or arrow keys on the stops */
let g=null;view.addEventListener('pointerdown',e=>{if(e.button)return;g=[e.clientX,e.clientY,...pan];view.classList.add('drag');view.setPointerCapture(e.pointerId)});
const look=(x,y)=>{const e=sc[cur];pan=[clamp(x,e.lim[0]-e.px,-e.px),clamp(y,e.lim[1]-e.py,-e.py)];draw()};
view.addEventListener('pointermove',e=>{if(g)look(g[2]+e.clientX-g[0],e.pointerType==='mouse'?g[3]+e.clientY-g[1]:0)});
['pointerup','pointercancel'].forEach(n=>view.addEventListener(n,()=>{g=null;view.classList.remove('drag')}));
$('#stops').addEventListener('keydown',e=>{const d={ArrowLeft:1,ArrowRight:-1}[e.key];if(d){e.preventDefault();look(pan[0]+d*70,pan[1])}});
size();
/* details */
const D=[['Shingle','front','shingle',2400/1013,[.385,.53,.625,.909],'The blue shingles and compass on the front wall'],['Rail','porch','rail',1900/1269,[.62,.43,.88,.69],'The porch rail, with the dock beyond'],['Tile','range','tile',1500/1003,[.3,.32,.54,.56],'The tiled wall behind the range'],['Light','table','light',1900/1269,[.04,.17,.25,.38],'A triangular pendant light over the counter']];
const fr=$('#frame'),fi=$('#fi'),fb=$('#fb'),fc=$('#fc'),bk=$('#back');let d=0,near=true;
const pk=D.map((x,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<span><img src="assets/d-${x[2]}.webp" alt=""></span><em>${x[0]}</em>`;b.onclick=()=>{d=i;near=true;load();place(true)};$('#pick').append(b);return b});
function load(){const x=D[d],b=x[4];fb.src=`assets/${x[1]}.webp`;fc.src=`assets/d-${x[2]}.webp`;fb.alt=x[5];fc.style.cssText=`left:${b[0]*100}%;top:${b[1]*100}%;width:${(b[2]-b[0])*100}%;height:${(b[3]-b[1])*100}%`;pk.forEach((p,i)=>p.setAttribute('aria-pressed',i===d))}
function place(now){const x=D[d],b=x[4],w=fr.clientWidth,h=fr.clientHeight,W=Math.max(w,h*x[3]),H=W/x[3];const z=near?Math.max(w/((b[2]-b[0])*W),h/((b[3]-b[1])*H)):1,cx=near?(b[0]+b[2])/2:clamp((b[0]+b[2])/2,.3,.7),cy=(b[1]+b[3])/2;
  if(now)fi.classList.add('now');fi.style.width=W+'px';fi.style.height=H+'px';fi.style.transform=`translate(${clamp(w/2-cx*W*z,w-W*z,0)}px,${clamp(h/2-cy*H*z,h-H*z,0)}px) scale(${z})`;bk.textContent=near?'Step back':'Look closer';if(now){void fi.offsetWidth;fi.classList.remove('now')}}
bk.onclick=()=>{near=!near;place()};load();place(true);addEventListener('resize',()=>place(true));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#done').innerHTML='This is a design preview. Please contact Urban Design Architect at <span class="nb">(910) 256-5076</span>.'});
})();
