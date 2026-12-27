(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(a)e.preventDefault()});
const menu=$('.menu'),nav=$('.nav');const shut=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){shut();menu.focus()}});nav.addEventListener('click',shut);
const calm=matchMedia('(prefers-reduced-motion:reduce)'),phone=matchMedia('(max-width:820px)');
const stage=$('.stage'),con=$('.concho'),ask=$('.ask'),near=$('.near'),svg=$('.thread'),msg=$('[name=msg]');
// miles east and north of the barn <-> place on the rendered leather (camera homography)
const HM={"d":[0.00962917,0.00195356,0.634808,0.0,-0.0107736,0.449377,-0.0,0.00390712],"m":[0.0148215,0.00167445,0.5,0.0,-0.0112727,0.450192,-0.0,0.00334891]},h=()=>HM[phone.matches?'m':'d'];
const fwd=(x,y)=>{const a=h(),w=a[6]*x+a[7]*y+1;return[(a[0]*x+a[1]*y+a[2])/w,(a[3]*x+a[4]*y+a[5])/w]};
const inv=(u,v)=>{const a=h(),A=a[0]-u*a[6],B=a[1]-u*a[7],C=u-a[2],D=a[3]-v*a[6],E=a[4]-v*a[7],F=v-a[5],d=A*E-B*D;return[(C*E-B*F)/d,(A*F-C*D)/d]};
const bits=Uint8Array.from(atob('AAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAIDAAAAAAAAAAAAAAAAAAAAAAAAIHAAAAAAAAAAAAAAAAAAAAAAAAYPAAAAAAAAAAAAAAAAAAAAAAAAPPAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAAAAAACAAAAA//AAAAAAAAAAAAAAAAAECAAAAA//AAAAAAAAAAAAAIAAAP+AAAAD//AAAAAAAAAAAAAEAAA/8AAAAH//AAAAAAAAAAAAAOAAAOAAAAAH//AAAAAAAAAAAAADgAAGAAAAAP//AAAAAAAAAAAAAB4AAHAAAAAP//AAAAAAAAAAAAAA/oAGAAAAAf//AAAAAAAAAAAAAAn8AHAAAAA///AAAAAAAAAAAAAAAfYDgIAAC///AAAAAAAAAAAAAAAP/DgYAAH///AAAAAAAAAAAAAAAH/7y4AAH///AAAAAAAAAAAAAAAA//59gAH///AAAAAAAAAAAAAAAAH//gwAP///AAAAAAAAAAAAAAAAf//0xB////AAAAAAAAAAAAAAAA8P///9////AAAAAAAAAAAAAAABgI//7/////AAAAAAAAAAAAAAAAAAf///////AAAAAAAAAAAAAAAAAIf///////AAAAAAAAAAAAAAAAAAD///////AAAAAAAAAAAAAAAAAAD///////AAAAAAAAAAAAAAAAAAH///////AAAAAAAAAAAAAAAAABP///////AAAAAAAAAAAAAAAAAA////////AAAAAAAAAAAAAAAAAAf///////AAAAAAAAAAAAAAAAAHv///////AAAAAAAAAAAAAAAABv////////AAAAAAAAAAAAAAAABd////////AAAAAAAAAAAAAgAAGH//////3/AAAAAAAAAAAAAYAAAB//////f/AAAAAAAAAAAAAIAAAA/////1//AAAAAAAAAAAAAMAAAD/////z//AAAAAAAAAAAAAEAAAH/////3//AAAAAAAAAAAAACAAAH////////AAAAAAAAAAAAADQAAP8///7///AAAAAAAAAAAAABwAA/+f//////AAAAAAAAAAAAAB4AB/4f//////AAAAAAAAAAAAAA8AH/8///////AAAAAAAAAAAAAA/AP/o/P/////AAAAAAAAAAAAAAfg/+MfP/////AAAAAAAAAAAAAAPx+AEfn7////AAAAAAAAAAAAAAD/+CB8H3////AAAAAAAAAAAAAAA/5BBAH/////AAAAAAAAAAAACAADwgAAv/////AAAAAAAAAAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAACAAAAAAf/////AAAAAAAAAAAAAYAAAAAJ//////AAAAAAAAAAAAAIAAAAAP//////AAAAAAAAAAAAACAAAAAP//////AAAAAAAAAAAAAAAAAAAf//////AAAAAAAAAAAAAAAAAAA///////AAAAAAAAAAAAAAAAAIB///////AAAAAAAAAAAAAAAAAIF///////AAAAAAAAAAAAAAAAeOD///////AAAAAAAAAAAAEAAAnMP///////AAAAAAAAAAAAEAAAHMPf//////AAAAAAAAAAAAEAAQGMP///////AAAAAAAAADAACAP//N+///////AAAAAAAAADgACB/x78f///////AAAAAAAAABwAGf////////////AAAAAAAAAAwAfz////7///////AAAAAAAAAAYAef////////////AAAAAAAAAAYA//////f///////AAAAAAAAAAYD//////////////AAAAAAAAAHwD//////f///////AAAAAAAAADAH//////////////AAAAAAAAADgP//////////////AAAAAAAAAA4f//////////////AAAAAAAAAAI///////////////AAAAAAAAAAZ///////////////AAAAAAAAAAP///////////////AAAAAAAAAAf///////////////AAAAAAAAAB////////////////AAAAAAAAAX////////////////AAAAAAAAA/////////////////AAAAAAAAA/////////////////AAAAAAAAB/////////////////AAAAAAAAH/////////////////AAAAAAAAP/////////////////AAAAAAAA//////////////////AAAAAAAB//////////////////AAAAAAAB//////////////////AAAAAAAH//////////////////AAAAAAAP//////////////////AAAAAAAf//////////////////AAAAQAAf//////////////////AAAAQAA///////////////////AAAAAAB///////////////////AAAAAAD///////////////////AAAAAAH///////////////////AAAAAAP///////////////////AAAAAAP///////////////////AAAAAAf///////////////////AAAAAA////////////////////AAAAAA////////////////////AAAACB////////////////////AAAACB////////////////////AAAADD////////////////////AAAABH////////////////////AAAABH////////////////////AAAABH////////////////////AAAABH////////////////////AAAABP////////////////////AAAABP////////////////////AAAABP////////////////////AAAADf////////////////////AAAADf////////////////////AAAADf////////////////////AAAAD/////////////////////AAAAC/////////////////////AAAAH/////////////////////AAQAP/////////////////////AA4A7/////////////////////H//87/////////////////////f///z/////////////////////'),c=>c.charCodeAt(0)),wet=(x,y)=>{const c=Math.floor(x+78),r=Math.floor(60-y);if(c<0||r<0||c>155||r>121)return false;const i=r*156+c;return bits[i>>3]>>(7-(i&7))&1};
const LA=34.778668,LO=-77.078392,T={Swansboro:[34.6877,-77.1191],Newport:[34.7865,-76.8591],Havelock:[34.8791,-76.9013],Maysville:[34.9043,-77.2316],Jacksonville:[34.7541,-77.4302],'New Bern':[35.1085,-77.0441],'Morehead City':[34.7229,-76.7260],Bayboro:[35.1429,-76.7702]};
for(const k in T)T[k]=[(T[k][1]-LO)*56.817,(T[k][0]-LA)*68.92];
let at=null,town='',auto='';
const START={d:[-12,-17.5],m:[-9,-17]};
function draw(){
  const p=at||START[phone.matches?'m':'d'],[u,v]=fwd(...p),s=(fwd(p[0]+1,p[1])[0]-fwd(p[0]-1,p[1])[0])/(fwd(1,0)[0]-fwd(-1,0)[0]);
  con.style.left=u*100+'%';con.style.top=v*100+'%';con.style.setProperty('--s',s.toFixed(3));
  const W=stage.clientWidth,H=stage.clientHeight;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);let d='';
  if(at){const L=Math.hypot(...at),a=5.2,b=L-2.6;if(b>a+1){for(let t=a;t<b;t+=1.75){const e=Math.min(t+1.05,b),q=fwd(at[0]*t/L,at[1]*t/L),r=fwd(at[0]*e/L,at[1]*e/L);d+=`M${(q[0]*W).toFixed(1)} ${(q[1]*H).toFixed(1)}L${(r[0]*W).toFixed(1)} ${(r[1]*H).toFixed(1)}`}}}
  $$('path',svg).forEach(x=>{x.setAttribute('d',d);x.setAttribute('stroke-width',phone.matches?3.4:W/400)});
}
function say(){
  if(!at)return;const L=Math.hypot(...at);let k='';
  if(L<3.2){k='home';near.textContent="Right at Jenn's Barn."}
  else if(wet(...at)&&!town){k='sea';near.textContent="That's the water. Try dry land."}
  else{const n=town||'Your barn';if(L<18){k='in';near.textContent=n+' is inside the 25-mile rope.'}else if(L<=28){k='edge';near.textContent=n+' is near the 25-mile line. Please ask Jenn.'}else{k='out';near.textContent=n+' is outside the 25-mile rope.'}}
  if(ask.dataset.at!==k)ask.dataset.at=k;
  $$('.towns button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===town||(k==='home'&&b.dataset.home==='1')));
  if(k==='home')pick('here');else if(k!=='sea')pick('there');
}
function nearest(){town='';let m=2.6;for(const k in T){const d=Math.hypot(T[k][0]-at[0],T[k][1]-at[1]);if(d<m){m=d;town=k}}}
function put(x,y,name){at=[Math.max(-74,Math.min(74,x)),Math.max(-46,Math.min(56,y))];if(name===undefined)nearest();else town=name;draw();say()}
const row=$('.towns');for(const k of["Jenn's Barn",...Object.keys(T)]){const b=document.createElement('button');b.type='button';b.textContent=k;b.setAttribute('aria-pressed','false');const home=k[0]==='J'&&k[4]==="'";if(home)b.dataset.home=1;
  b.addEventListener('click',()=>{con.classList.add('glide');home?put(0,0,''):put(...T[k],k)});row.append(b)}
let off=null;
con.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();con.focus({preventScroll:true});const r=con.getBoundingClientRect();off=[e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2];con.setPointerCapture(e.pointerId);con.classList.remove('glide','hint');con.classList.add('up')});
con.addEventListener('pointermove',e=>{if(!off)return;const r=stage.getBoundingClientRect(),m=8,x=Math.max(m,Math.min(innerWidth-m,e.clientX-off[0])),y=Math.max(r.top+m,Math.min(r.bottom-m,e.clientY-off[1]));put(...inv((x-r.left)/r.width,(y-r.top)/r.height))});
const drop=()=>{off=null;con.classList.remove('up')};['pointerup','pointercancel','lostpointercapture'].forEach(n=>con.addEventListener(n,drop));
con.addEventListener('keydown',e=>{const k={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,2],ArrowDown:[0,-2]}[e.key];if(!k)return;e.preventDefault();con.classList.remove('glide');const p=at||START[phone.matches?'m':'d'];put(p[0]+k[0],p[1]+k[1])});
addEventListener('resize',draw);phone.addEventListener('change',draw);
// the rope opens once, then a still picture takes over
const land=()=>stage.classList.add('landed');
if(calm.matches)land();else{
  const f=document.createElement('video');f.muted=true;f.playsInline=true;f.setAttribute('playsinline','');f.preload='auto';f.setAttribute('aria-hidden','true');f.tabIndex=-1;const s=phone.matches?'m':'d';
  for(const t of['webm','mp4']){const o=document.createElement('source');o.src=`assets/rope-${s}.${t}`;o.type='video/'+t;f.append(o)}
  let ok=false;f.addEventListener('playing',()=>{ok=true;f.classList.add('on')},{once:true});f.addEventListener('ended',land);phone.addEventListener('change',land);
  svg.before(f);const p=f.play();if(p)p.catch(land);setTimeout(()=>{if(!ok)land()},3500);setTimeout(land,9000);
}
// message starter follows the map
const V={here:()=>"I'd like to trailer my horse to Jenn's Barn for a free saddle fitting. ",there:()=>"I'd like Jenn to come to my barn for a saddle fitting. "+(town?`My barn is near ${town}. `:''),shop:()=>"I'd like an appointment to visit The Tack Shack. "};
function start(){const v=V[$('[name=need]:checked').value]();if(msg.value===auto)msg.value=auto=v}
function pick(v){$(`[name=need][value=${v}]`).checked=true;start()}
$$('[name=need]').forEach(r=>r.addEventListener('change',start));start();
$('.form').addEventListener('submit',e=>{e.preventDefault();$('.done').textContent="This is a design preview. Please contact Jenn's Barn at 910-376-0922."});
draw();
})();
