(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],TAU=Math.PI*2,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- arena: 20 x 60 m. u runs A (0) to C (60); v is + on the K-V-E-S-H side, - on the F-P-B-R-M side ---------- */
const T=9,LET={A:[0,0],K:[6,10],V:[18,10],E:[30,10],S:[42,10],H:[54,10],C:[60,0],M:[54,-10],R:[42,-10],B:[30,-10],P:[18,-10],F:[6,-10],D:[6,0],L:[18,0],X:[30,0],I:[42,0],G:[54,0]};
// where the horse's track passes each letter, and the two ways it can be heading
const goal=l=>{const[u,v]=LET[l];if(l==='A'||l==='C')return[[u?59:1,0,Math.PI/2],[u?59:1,0,-Math.PI/2]];const y=Math.sign(v)*T;return[[u,y,0],[u,y,Math.PI]]};
const m=a=>((a%TAU)+TAU)%TAU;
// shortest turn-straight-turn lines for a given turning radius
function dubins(a,b,r){const dx=(b[0]-a[0])/r,dy=(b[1]-a[1])/r,d=Math.hypot(dx,dy),th=Math.atan2(dy,dx),A=m(a[2]-th),B=m(b[2]-th),sa=Math.sin(A),sb=Math.sin(B),ca=Math.cos(A),cb=Math.cos(B),cab=Math.cos(A-B),o=[];let p,t,x;
  p=2+d*d-2*cab+2*d*(sa-sb);if(p>=0){t=Math.atan2(cb-ca,d+sa-sb);o.push(['LSL',m(t-A),Math.sqrt(p),m(B-t)])}
  p=2+d*d-2*cab+2*d*(sb-sa);if(p>=0){t=Math.atan2(ca-cb,d-sa+sb);o.push(['RSR',m(A-t),Math.sqrt(p),m(t-B)])}
  p=-2+d*d+2*cab+2*d*(sa+sb);if(p>=0){p=Math.sqrt(p);t=Math.atan2(-ca-cb,d+sa+sb)-Math.atan2(-2,p);o.push(['LSR',m(t-A),p,m(t-m(B))])}
  p=-2+d*d+2*cab-2*d*(sa+sb);if(p>=0){p=Math.sqrt(p);t=Math.atan2(ca+cb,d-sa-sb)-Math.atan2(2,p);o.push(['RSL',m(A-t),p,m(B-t)])}
  x=(6-d*d+2*cab+2*d*(sa-sb))/8;if(Math.abs(x)<=1){p=m(TAU-Math.acos(x));t=m(A-Math.atan2(ca-cb,d-sa+sb)+p/2);o.push(['RLR',t,p,m(A-B-t+p)])}
  x=(6-d*d+2*cab+2*d*(sb-sa))/8;if(Math.abs(x)<=1){p=m(TAU-Math.acos(x));t=m(-A-Math.atan2(ca-cb,d+sa-sb)+p/2);o.push(['LRL',t,p,m(m(B)-A-t+m(p))])}
  return o}
const DS=.1;
// walk a list of [curvature, length] from a pose into points every 10 cm
function trace(a,segs){const P=[];let[u,v,h]=a;for(const[c,L]of segs){const n=Math.max(1,Math.round(L/DS)),q=L/n;if(L<1e-6)continue;for(let i=0;i<n;i++){const k=h+c*q/2;u+=Math.cos(k)*q;v+=Math.sin(k)*q;h+=c*q;P.push([u,v,h])}}return P}
const over=P=>P.reduce((w,p)=>Math.max(w,.85-p[0],p[0]-59.15,Math.abs(p[1])-9.15),0);
function line(a,goals){let best=null;for(const r of[5,4,3,2.5])for(const b of goals)for(const[w,t,p,q]of dubins(a,b,r)){const sg=[t*r,p*r,q*r].map((L,i)=>[w[i]==='S'?0:(w[i]==='L'?1:-1)/r,L]),P=trace(a,sg),e=P[P.length-1]||a;if(Math.hypot(e[0]-b[0],e[1]-b[1])>.3)continue;
    const c=P.length*DS+(5-r)*9+over(P)*400;if(!best||c<best.c)best={c,P,over:over(P)}}return best}
const H=Math.PI/2,circ=(r,s)=>[[s/r,TAU*r]];
function serp(s){const o=[],gap=58/3-18;for(let i=0;i<3;i++){const c=i%2?1:-1;o.push([c*s/9,9*H],[0,gap],[c*s/9,9*H])}return o}
const FIG={
 circle:{say:'20-meter circle at B',go:[[30,-9,0],[30,-9,Math.PI]],run:e=>circ(9,Math.cos(e[2])>0?1:-1)},
 serp:{say:'Three-loop serpentine, A to C',go:[[1,0,H],[1,0,-H]],run:e=>serp(Math.sin(e[2])>0?1:-1)},
 eight:{say:'Figure eight of two circles, joined at X',go:[[30,0,H],[30,0,-H]],run:()=>[...circ(9,-1),...circ(9,1)]},
 diag:{say:'Change rein across the diagonal, K to X to M',go:[[6,9,0]],to:[[54,-9,0]]},
 center:{say:'Down the centerline, halt at X',go:[[6,0,0]],to:[[30,0,0]]}};

/* ---------- drawing ---------- */
const cv=$('#sand'),ride=$('.ride'),g=cv.getContext('2d'),sand=document.createElement('canvas'),sg=sand.getContext('2d'),box=$('#letters'),tip=$('#tip'),live=$('#live');
let W,Ht,dpr,S,port,ox,oy,K,prints=[],path=[],s=0,spd=0,go=0,base=0,run=0,last=0,seen=true,rel=0,hp=[0,0,0,0],wipe=-1;
const COL={L:'#4a2c20',W:'#f1e9dd',H:'#20181a',B:'#6a3d28',N:'#6a3d28',D:'#5f3624',E:'#3a221a',M:'#1f1517',T:'#1f1517',P:'#fff',S:'#2a1a18',R:'#fbf7ef',O:'#17131a',C:'#1d2a44',G:'#fff',F:'#e2b594',K:'#141a2b'};
const XY=(u,v)=>port?[ox-v*S,oy-u*S]:[ox+u*S,oy-v*S],place=(e,l,t,w)=>{e.style.left=l+'px';e.style.top=t+'px';e.style.width=w?w+'px':''};
for(const l in LET){const b=document.createElement('button');b.type='button';b.innerHTML='<span>'+l+'</span>';b.setAttribute('aria-label','Ride to '+l);b.setAttribute('aria-pressed','false');if('DLXIG'.includes(l))b.className='in';b.dataset.l=l;box.append(b)}
let tile;function grain(){tile=document.createElement('canvas');tile.width=tile.height=256;const c=tile.getContext('2d'),d=c.createImageData(256,256);let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<d.data.length;i+=4){const n=r(),k=r()<.06?-34:0,a=(n-.5)*26+k;d.data[i]=211+a;d.data[i+1]=173+a*.95;d.data[i+2]=124+a*.85;d.data[i+3]=255}c.putImageData(d,0,0)}
function ground(){sand.width=cv.width;sand.height=cv.height;sg.setTransform(1,0,0,1,0,0);sg.fillStyle=sg.createPattern(tile,'repeat');sg.fillRect(0,0,sand.width,sand.height);sg.setTransform(dpr,0,0,dpr,0,0);
  // groomed lines left by the drag, running the long way
  const[a,b]=XY(0,10),[c,d]=XY(60,-10),x0=Math.min(a,c),x1=Math.max(a,c),y0=Math.min(b,d),y1=Math.max(b,d);sg.save();sg.beginPath();sg.rect(x0,y0,x1-x0,y1-y0);sg.clip();sg.fillStyle='rgba(255,236,200,.16)';sg.fillRect(x0,y0,x1-x0,y1-y0);sg.lineWidth=1;
  const step=Math.max(3,S*.3),n=(port?x1-x0:y1-y0)/step;for(let i=0;i<n;i++){for(const[o,col]of[[0,'rgba(96,56,40,.13)'],[1,'rgba(255,240,212,.20)']]){sg.strokeStyle=col;sg.beginPath();for(let t=0;t<=60;t+=2){const w=Math.sin(t*.5+Math.floor(i/6)*1.7)*S*.09+i*step+o;port?sg.lineTo(x0+w,y0+t/60*(y1-y0)):sg.lineTo(x0+t/60*(x1-x0),y0+w)}sg.stroke()}}sg.restore();
  // low white rail, open at A
  const rail=(u1,v1,u2,v2)=>{const[p,q]=XY(u1,v1),[r,t]=XY(u2,v2);sg.lineCap='butt';sg.strokeStyle='rgba(62,30,40,.38)';sg.lineWidth=5;sg.beginPath();sg.moveTo(p+(port?5:2),q-5);sg.lineTo(r+(port?5:2),t-5);sg.stroke();sg.strokeStyle='#fff';sg.lineWidth=4.5;sg.beginPath();sg.moveTo(p,q);sg.lineTo(r,t);sg.stroke()};
  rail(0,10,60,10);rail(0,-10,60,-10);rail(60,10.1,60,-10.1);rail(0,10.1,0,1.7);rail(0,-10.1,0,-1.7)}
function hoof(p){const[x,y]=XY(p[0],p[1]),[x2,y2]=XY(p[0]+Math.cos(p[2]),p[1]+Math.sin(p[2])),a=Math.atan2(y2-y,x2-x),r=Math.max(1.5,.1*K*S);sg.save();sg.translate(x,y);sg.rotate(a);sg.fillStyle='rgba(255,241,214,.5)';sg.beginPath();sg.arc(-r*.25,r*.25,r*1.12,0,TAU);sg.fill();sg.fillStyle='rgba(74,36,34,.5)';sg.beginPath();sg.arc(0,0,r,-2.5,2.500);sg.closePath();sg.fill();sg.restore()}
function size(){const R=ride.getBoundingClientRect();W=R.width;Ht=R.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(Ht*dpr);port=W/Ht<1.12;
  const say=$('.say'),h=say.firstElementChild,f=$('.figs'),gut=Math.max(20,Math.min(72,W*.044));ride.classList.toggle('port',port);
  if(port){const top=92,bot=34,room=Ht-top-bot;S=Math.min(room/60,(W*.5-50)/20);K=Math.max(1.5,Math.min(2.200,17/S));ox=W-gut-22-10*S;oy=top+(room+60*S)/2;const tw=ox-10*S-32-gut;h.style.fontSize=Math.min(64,tw*.245)+'px';place(say,gut,top-6,tw);place(f,gut,0,tw);f.style.top='';f.style.bottom='22px'}
  else{f.style.bottom='';h.style.fontSize=Math.min(86,W*.0475,Ht*.088)+'px';place(say,gut,76,W-gut*2);const top=76+say.offsetHeight+38,bot=f.offsetHeight+62;S=Math.min((W-gut*2-64)/60,(Ht-top-bot)/20);K=Math.max(1.5,Math.min(2,26/S));ox=(W-60*S)/2;oy=top+10*S+Math.max(0,(Ht-top-bot-20*S)/2);place(f,ox,oy+10*S+46,60*S)}
  for(const b of box.children){const[u,v]=LET[b.dataset.l],[x,y]=XY(u,v),in_=b.className,ou=in_?0:u===0?-1:u===60?1:0,ov=in_?0:Math.sign(v),q=XY(u+ou,v+ov);place(b,x+Math.sign(q[0]-x)*24,y+Math.sign(q[1]-y)*24)}
  ground();prints.forEach(hoof);draw()}
// pose of the track at distance q
function at(q){const i=Math.max(0,Math.min(path.length-1.001,(q-base)/DS)),n=Math.floor(i),f=i-n,a=path[n],b=path[n+1]||a;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]}
// the body follows the line it is riding, so the horse bends on a circle; distances ahead of the nose run straight on
const body=(x,y)=>{const p=at(s+x*K);return[p[0]-Math.sin(p[2])*y*K,p[1]+Math.cos(p[2])*y*K]};
const ST=2.9;
function draw(){if(!path.length)return;g.setTransform(1,0,0,1,0,0);g.drawImage(sand,0,0);g.setTransform(dpr,0,0,dpr,0,0);
  const q=HORSE.pose(s/(ST*K),ST,go,s),R=K*S,sx=port?.95:.34,sy=port?-.42:-.98,sh=new Path2D();
  const L=q.map(k=>[XY(...body(k[1],k[2])),XY(...body(k[5],k[6])),k]);
  for(const[a,b,k]of L)HORSE.blob(sh,a[0]+k[3]*sx*R,a[1]+k[3]*sy*R,k[4]*R,b[0]+k[7]*sx*R,b[1]+k[7]*sy*R,k[8]*R);
  g.fillStyle='rgba(62,28,40,.56)';g.fill(sh);
  L.sort((a,b)=>Math.max(a[2][3],a[2][7])-Math.max(b[2][3],b[2][7]));for(const[a,b,k]of L){const p=new Path2D();HORSE.blob(p,a[0],a[1],k[4]*R,b[0],b[1],k[8]*R);g.fillStyle=COL[k[0]];g.fill(p)}
  if(wipe>=0){const[x,y]=XY(wipe,10),[x2,y2]=XY(wipe+1.200,-10);g.fillStyle='#fff';g.globalAlpha=.9;g.fillRect(Math.min(x,x2),Math.min(y,y2),Math.abs(x2-x),Math.abs(y2-y));g.globalAlpha=1}}
// each foot leaves its print the moment it lands: [phase offset, distance behind the nose, side]
const FT=[[0,-.99,.15],[.5,-.99,-.15],[.5,-2.33,.16],[0,-2.33,-.16]];
function step(d){const o=s;s+=d;const q=ST*K;for(const[i,f]of FT.entries()){const n=Math.floor(s/q+f[0]);if(n!==hp[i]){hp[i]=n;if(go>.25){const r=HORSE.D*ST/2,c=s+(f[1]+r)*K,p=at(c),h=[p[0]-Math.sin(p[2])*f[2]*K,p[1]+Math.cos(p[2])*f[2]*K,p[2]];if(Math.abs(h[1])<9.9&&h[0]<59.9){prints.push(h);hoof(h);if(prints.length>9000)prints.splice(0,1000)}}}}return s-o}
const end=()=>base+(path.length-1)*DS;
function tick(t){run=0;if(!seen)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;const left=end()-s,top=3.9*K*(document.documentElement.dataset.fast||1),want=left>.02?Math.min(top,Math.sqrt(2*left*5.500)+.15):0;spd+=Math.max(-16*dt,Math.min(7*dt,want-spd));if(left<=.02)spd=0;
  let d=Math.min(left,spd*dt);while(d>0){const e=Math.min(d,.25);step(e);d-=e}
  const tg=spd>0?Math.min(1,spd/(top*.55)):0;go+=(tg-go)*Math.min(1,dt*9);if(go<.004)go=0;
  if(wipe>=0){const a=wipe;wipe+=dt*46;const keep=[];if(wipe>=60){wipe=-1;prints=[];ground()}else{const[x,y]=XY(a-.5,10.1),[x2,y2]=XY(wipe+1,-10.1);/* clean strip, copied from fresh sand */sg.save();sg.beginPath();sg.rect(Math.min(x,x2),Math.min(y,y2),Math.abs(x2-x),Math.abs(y2-y));sg.clip();sg.fillStyle='rgba(216,180,133,.7)';sg.fill;sg.fillRect(0,0,W,Ht);sg.restore()}}
  draw();if(left>.02||go||wipe>=0)wake();else if(cur)arrived()}
function wake(){if(!run&&seen)run=requestAnimationFrame(tick)}
let cur=null;function arrived(){live.textContent=cur.done;cur=null}
function press(b){$$('#letters button,[data-f]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}
// cut the current line just ahead of the horse and ride the new one from there
function plan(parts,say,done){const keep=Math.min(path.length,Math.ceil((s-base)/DS)+(spd>.5?5:1));path.length=Math.max(1,keep);for(const f of parts){const e=path[path.length-1],P=f(e);for(const p of P)path.push(p)}
  const cut=Math.floor((s-base)/DS)-90;if(cut>200){path.splice(0,cut);base+=cut*DS}
  tip.innerHTML='<b>'+say+'</b>';live.textContent='Riding: '+say;cur={done};
  if(still){go=1;while(end()-s>.02)step(Math.min(.25,end()-s));go=0;spd=0;draw();arrived()}else{last=performance.now();wake()}}
const toGoal=gs=>e=>{const b=line(e,gs);return b?b.P:[]};
function rideTo(l){const p=path[path.length-1],gs=goal(l),here=at(s),near=gs.some(b=>Math.hypot(b[0]-here[0],b[1]-here[1])<.6)&&spd<.5;
  if(near){const[u,v]=LET[l],side=b=>{const e=trace(b,[[1/5,5*H]]).pop();return e[0]>.8&&e[0]<59.2&&Math.abs(e[1])<9.1&&over(trace(b,[[1/5,TAU*5]]))<.05?1:-1};plan([e=>trace(e,[[side(e)/5,TAU*5]])],'10-meter volte at '+l,'Back at '+l+'.')}
  else plan([toGoal(gs)],(last_||'X')+' to '+l,'Halted at '+l+'.');last_=l}
let last_='';
function figure(k){const f=FIG[k];last_=k==='circle'?'B':k==='serp'?'C':k==='diag'?'M':'X';plan([toGoal(f.go),f.run?e=>trace(e,f.run(e)):toGoal(f.to)],f.say,'Finished: '+f.say+'.')}
box.addEventListener('click',e=>{const b=e.target.closest('button');if(b){press(b);rideTo(b.dataset.l)}});
$$('[data-f]').forEach(b=>b.addEventListener('click',()=>{press(b);figure(b.dataset.f)}));
$('#smooth').addEventListener('click',()=>{live.textContent='The sand is smooth again.';if(still){prints=[];ground();draw()}else if(wipe<0){wipe=0;last=performance.now();wake()}});
grain();
// enter at A, halt at X
{const P=[];for(let u=-16;u<=30.001;u+=DS)P.push([u,0,0]);path=P;s=still?46:12;last_='X';if(still){let q=46;s=14;go=1;while(q-s>.02)step(Math.min(.25,q-s));go=0}hp=FT.map(f=>Math.floor(s/(ST*1.5)+f[0]))}
size();hp=FT.map(f=>Math.floor(s/(ST*K)+f[0]));
if(still){prints=[];for(s=14,go=1;s<45.98;)step(.05);go=0;s=46;draw()}else{cur={done:'Halted at X.'};wake()}
let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(()=>{const R=ride.getBoundingClientRect();if(Math.abs(R.width-W)>1||Math.abs(R.height-Ht)>1)size()},80)}).observe(ride);document.fonts&&document.fonts.ready.then(size);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){last=performance.now();wake()}}).observe(ride);
window.__arena={line,goal,LET,FIG,trace,over,at:()=>at(s),state:()=>({s,left:end()-s,prints:prints.length,S,K,port,spd}),path:()=>path};
/* ---------- the rest of the page ---------- */
const mb=$('#mb'),nav=$('#mnav'),shut=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.textContent='Menu'};
mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};nav.addEventListener('click',e=>{if(e.target.closest('a'))shut()});addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){shut();mb.focus()}});
const row=$('#row'),pv=$('#pv'),nx=$('#nx'),nb=()=>{pv.disabled=row.scrollLeft<8;nx.disabled=row.scrollLeft>row.scrollWidth-row.clientWidth-8};const by=d=>row.scrollBy({left:d*Math.max(356,Math.floor(row.clientWidth/356)*356-356),behavior:still?'auto':'smooth'});pv.onclick=()=>by(-1);nx.onclick=()=>by(1);row.addEventListener('scroll',nb,{passive:true});addEventListener('resize',nb);nb();
const f=$('#f'),out=$('#out');$$('.lt').forEach(b=>b.onclick=()=>{f.message.value=b.dataset.m;$('#contact').scrollIntoView({behavior:still?'auto':'smooth'});f.name.focus({preventScroll:true})});
f.addEventListener('submit',e=>{e.preventDefault();const bad=[...f.querySelectorAll('input,textarea')].filter(x=>{const no=!x.checkValidity();x.setAttribute('aria-invalid',no);return no});if(bad.length){out.textContent='Please fill in your name, a valid email address and a message.';bad[0].focus();return}out.textContent='This is a design preview. Please contact Fellowship Farm at (336) 707-5009.'});
})();
