const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const menu=$('#menu'),nav=$('#nav'),setM=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setM(menu.getAttribute('aria-expanded')!=='true');nav.onclick=e=>{if(e.target.closest('a'))setM(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setM(false);menu.focus()}});
const load=n=>{const i=new Image;i.src='assets/'+n+'.webp';return i},RK=load('rack'),AN=load('anchor'),CO=load('concrete');
const ok=i=>i.complete&&i.naturalWidth;
/* ---------- the floor you can shake ---------- */
const box=$('#quake'),cv=$('#cv'),c=cv.getContext('2d'),feet=$('#feet');
let W,H,D,FY,rh,rw,R=[],g={x:0,v:0,a:0,to:0},held=false,quake=0,trace=Array(260).fill(0),on=false,last=0,acc=0,vis=true;
function lay(){W=box.clientWidth;H=box.clientHeight;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;const ph=W<=820,sy=$('.say');FY=H*.7;const top=sy.offsetTop+sy.offsetHeight+(ph?14:22);rh=Math.max(130,Math.min(FY-top,H*.56));rw=rh*.2973;
 const n=W<=500?3:Math.max(3,Math.min(9,Math.floor((W*(ph?1:.94))/(rw*(ph?1.45:2.15)))|1)),old=R;
 R=[];feet.innerHTML='';const gap=(W-n*rw)/(n+(ph?.2:1.5)),x0=(W-n*rw-(n-1)*gap)/2,fy=FY+Math.min(H*.15,rh*.25)+(ph?5:12);
 for(let i=0;i<n;i++){const o=old.length===n?old[i]:null,r={x:x0+i*(rw+gap),t:o?o.t:0,w:0,b:o?o.b:i%2===1,k:o?o.k:i%2,up:false};R.push(r);const b=document.createElement('button');b.style.left=r.x+rw/2+'px';b.style.top=Math.min(fy,H-(ph?134:92))+'px';b.onclick=()=>flip(i);r.el=b;feet.append(b);lab(r,i)}
 R.gap=gap;draw()}
function lab(r,i){r.el.textContent=r.b?'Bolted':'Loose';r.el.setAttribute('aria-pressed',r.b);r.el.setAttribute('aria-label',`Rack ${i+1}, ${r.b?'Bolted. Loosen it':'Loose. Bolt it down'}`)}
function flip(i){const r=R[i];r.b=!r.b;if(r.b)r.up=true;lab(r,i);if(still){r.k=r.b?1:0;r.t=0;r.up=false;draw()}else run()}
const AL=Math.atan(.2973),G=9.81;
function limit(i,s){const n=R[i+s];if(!n)return Math.PI/2;const f=Math.max(0,n.t*s),q=R.gap/rh;return f>1?Math.min(Math.PI/2,Math.atan((R.gap+rw)/rw)):Math.min(Math.PI/2,f+Math.asin(Math.min(1,q)))}
function step(dt){
 if(quake>0){quake-=dt;g.to=(Math.sin(quake*4.6)*.27+Math.sin(quake*9.7+1)*.05)*Math.min(1,quake/.9)}else if(!held)g.to=0;
 const k=held||quake>0?420:150,d=held||quake>0?30:5.2,a=(g.to-g.x)*k-g.v*d;g.v+=a*dt;g.x+=g.v*dt;g.a=Math.max(-11,Math.min(11,a));
 const p=3*G/(4*Math.hypot(1.05,.31));
 R.forEach((r,i)=>{
  r.k+=((r.b?1:0)-r.k)*Math.min(1,dt*8);if(Math.abs((r.b?1:0)-r.k)<.004)r.k=r.b?1:0;
  if(r.up){r.t-=r.t*Math.min(1,dt*7);r.w=0;if(Math.abs(r.t)<.004){r.t=0;r.up=false}return}
  if(r.b){r.w+=(-r.t*900-r.w*14-g.a*.55)*dt;r.t=Math.max(-.035,Math.min(.035,r.t+r.w*dt));return}
  if(r.t===0){if(Math.abs(g.a)/G>Math.tan(AL)){r.t=-Math.sign(g.a)*1e-4;r.w=0}else return}
  const s=Math.sign(r.t);r.w-=p*(Math.sin(AL*s-r.t)+g.a/G*Math.cos(AL*s-r.t))*dt;r.t+=r.w*dt;
  if(Math.sign(r.t)!==s){if(Math.abs(r.w)<.12){r.t=0;r.w=0}else r.w*=.82;return}
  const L=limit(i,s);if(Math.abs(r.t)>L){const n=R[i+s];if(n&&L<1.5){if(n.b)n.w+=r.w*.35;else if(!n.up&&Math.abs(n.t)<1){if(n.t===0)n.t=s*1e-3;n.w+=r.w*.6}}r.t=s*L;r.w*=-.22;if(Math.abs(r.w)<.35)r.w=0}})}
const calm=()=>!held&&quake<=0&&Math.abs(g.x)<.0008&&Math.abs(g.v)<.004&&R.every(r=>!r.up&&(r.b?1:0)===r.k&&Math.abs(r.w)<.02&&(r.t===0||r.b&&Math.abs(r.t)<.0006||Math.abs(r.t)>AL));
function run(){if(!on&&vis){on=true;last=performance.now();requestAnimationFrame(tick)}}
function tick(q){acc+=Math.max(0,Math.min(.05,(q-last)/1000));last=q;while(acc>1/240){step(1/240);acc-=1/240}
 trace.push((trace[trace.length-1]+g.x)/2,g.x);while(trace.length>260)trace.shift();
 if(!vis||calm()&&trace.every(v=>Math.abs(v)<.004)){on=false;if(!vis)quake=0;R.forEach(r=>{if(r.b&&!r.up)r.t=0});draw()}else{draw();requestAnimationFrame(tick)}}
function draw(){c.setTransform(D,0,0,D,0,0);const l=c.createRadialGradient(W*.5,H*.25,10,W*.5,H*.3,W*.75);l.addColorStop(0,'#cf1a33');l.addColorStop(1,'#9d0c20');c.fillStyle=l;c.fillRect(0,0,W,H);
 const gx=g.x*rh/2.1;
 /* the trace on the wall */
 const ty=FY-rh*.5,sc=rh*.95;c.strokeStyle='rgba(255,255,255,.62)';c.lineWidth=2;c.beginPath();trace.forEach((v,i)=>{const x=W*i/(trace.length-1);c[i?'lineTo':'moveTo'](x,ty+v*sc)});c.stroke();
 /* racks */
 for(const r of R){const s=Math.sign(r.t),px=r.x+gx+(s>0?rw:0);
  c.save();c.fillStyle='rgba(40,0,6,.34)';const sw=Math.sin(r.t)*rh,mid=r.x+gx+rw/2;c.beginPath();c.ellipse(mid+sw*.5,FY+1,rw*.62+Math.abs(sw)*.5,5,0,0,7);c.fill();
  c.translate(px,FY);c.rotate(r.t);const x=s>0?-rw:0;
  if(ok(RK))c.drawImage(RK,x,-rh,rw,rh);else{c.fillStyle='#232428';c.fillRect(x,-rh,rw,rh)}
  if(Math.abs(r.t)<.5)for(let i=0;i<11;i++){c.fillStyle=(i*7+(r.x|0))%5?'#5dff9b':'#ffd23e';const u=Math.max(1.5,rw*.014);c.fillRect(x+rw*(.86+(i%2)*.035),-rh*(.94-i*.077),u,u)}
  c.restore()}
 /* the slab */
 const sh=H-FY,cw=W+160,ch=Math.max(sh,cw*.375);if(ok(CO))c.drawImage(CO,-80+gx,FY,cw,ch);else{c.fillStyle='#a19e99';c.fillRect(0,FY,W,sh)}
 c.fillStyle='rgba(255,255,255,.35)';c.fillRect(0,FY,W,2);const q=c.createLinearGradient(0,FY,0,H);q.addColorStop(0,'rgba(20,18,16,0)');q.addColorStop(1,'rgba(20,18,16,.42)');c.fillStyle=q;c.fillRect(0,FY,W,sh);
 const dep=Math.min(H*.15,rh*.25),aw=dep/506.5*300,ah=aw*2.4,hw=aw*.52;
 for(const r of R)for(const f of[.2,.8]){const x=r.x+gx+rw*f;c.fillStyle='#2c2926';c.fillRect(x-hw/2,FY,hw,dep*1.02);
  if(r.k>.02&&ok(AN)){c.globalAlpha=Math.min(1,r.k*1.6);c.drawImage(AN,x-aw/2,FY-ah*213.5/720-(1-r.k)*rh*.5,aw,ah);c.globalAlpha=1}}}
function shake(s=5){if(still){R.forEach((r,i)=>{if(!r.b){const d=i<R.length/2?-1:1;r.t=d*limit(i,d)}});draw();return}quake=s;run()}
$('#go').onclick=()=>shake();$('#up').onclick=()=>{quake=0;if(still){R.forEach(r=>r.t=0);draw();return}R.forEach(r=>{if(!r.b)r.up=true});run()};
let px0=0;cv.addEventListener('pointerdown',e=>{if(still)return;held=true;px0=e.clientX-g.x*rh/2.1;cv.setPointerCapture(e.pointerId);quake=0;$('#hint').textContent='Tap Bolted or Loose to change a rack.'});
cv.addEventListener('pointermove',e=>{if(held){g.to=Math.max(-.3,Math.min(.3,(e.clientX-px0)*2.1/rh));run()}});for(const e of['pointerup','pointercancel'])cv.addEventListener(e,()=>{held=false;run()});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)run()}).observe(box);
new ResizeObserver(lay).observe(box);[RK,AN,CO].forEach(i=>i.addEventListener('load',()=>draw()));document.fonts&&document.fonts.ready.then(lay);lay();
if(!still)Promise.all([RK,AN,CO].map(i=>i.decode().catch(()=>0))).then(()=>setTimeout(()=>{if(!held&&R.every(r=>r.t===0))shake(4)},1300));
/* ---------- pull test ---------- */
const T=[{n:'M10',q:'35',v:[9198,8436,9700,8609,8955],a:8979},{n:'M12',q:'55 to 65',v:[11969,10705,10081,10358,10097,11675],a:10814},{n:'M16',q:'90',v:[19383,16870,14750,16438,15538,15520],a:16418}],HI=20000,fmt=v=>v.toLocaleString('en-US');
const pc=$('#pc'),p=pc.getContext('2d'),pr=$('#pr'),num=$('#num'),plot=$('#plot');let z=1,pu=0,br=0,bv=0,PW,PH,PD,pon=false,last2=0;
function size(i){z=i;$$('.sizes button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));plot.innerHTML=T.map((t,j)=>t.v.map(v=>`<i class="${j===i?'on':''}" style="left:${v/HI*100}%"></i>`).join('')).join('')+'<b></b>'+[0,5000,10000,15000,20000].map(v=>`<s style="left:${v/HI*100}%">${fmt(v)}</s>`).join('');$('#fine').textContent=`${T[i].n}: ${T[i].v.length} tests, average ${fmt(T[i].a)}, torque ${T[i].q}. Each dark dot is one test. Every test ended the same way: the concrete failed.`;reset()}
function reset(){pu=0;br=0;bv=0;pr.value=0;show()}
function show(){const v=Math.round(T[z].a*Math.min(1,pu));num.textContent=fmt(v);$('b',plot).style.left=v/HI*100+'%';$('#ntx').textContent=pu>=1?'average tensile, and the concrete gives':'tensile';pd()}
function pull(v){v=Math.max(0,Math.min(1,v));if(v<1)br=0;const hit=v>=1&&pu<1;pu=v;pr.value=v*100;if(hit){if(still)br=1;else{bv=2.6;if(!pon){pon=true;last2=performance.now();requestAnimationFrame(pop)}}}show()}
function pop(q){const dt=Math.max(0,Math.min(.03,(q-last2)/1000));last2=q;if(pu<1){pon=false;return}bv+=((1-br)*60-bv*7)*dt;br+=bv*dt;pd();if(Math.abs(1-br)>.003||Math.abs(bv)>.02)requestAnimationFrame(pop);else pon=false}
function play(){PW=pc.clientWidth;PH=pc.clientHeight;PD=Math.min(devicePixelRatio||1,1.5);pc.width=PW*PD;pc.height=PH*PD;pd()}
function pd(){if(!PW)return;p.setTransform(PD,0,0,PD,0,0);p.fillStyle='#c4c2be';p.fillRect(0,0,PW,PH);const S=[.84,1,1.24][z],fy=PH*.46,dep=PH*.3*S,aw=dep/506.5*300,ah=aw*2.4,x=PW/2,lift=(pu<1?pu*pu*5:5)+br*PH*.13,sp=Math.min(dep*1.45,PW*.44),hw=aw*.52;
 const con=()=>{if(ok(CO)){const w=Math.max(PW,(PH-fy)*2.67);p.drawImage(CO,x-w/2,fy,w,w*.375)}else{p.fillStyle='#a19e99';p.fillRect(0,fy,PW,PH-fy)}};
 const cone=()=>{p.beginPath();[[-1,0],[-.8,.13],[-.66,.33],[-.42,.52],[-.3,.78],[-.13,.99],[.13,.99],[.27,.8],[.45,.55],[.63,.36],[.83,.12],[1,0]].forEach(([a,b],i)=>p[i?'lineTo':'moveTo'](x+a*sp,fy+b*dep));p.closePath()};
 con();p.fillStyle='rgba(255,255,255,.5)';p.fillRect(0,fy,PW,2);
 if(pu>=1){cone();p.fillStyle='#35312d';p.fill();p.save();p.translate(0,-lift);p.save();cone();p.clip();con();p.fillStyle='#2c2926';p.fillRect(x-hw/2,fy,hw,dep);p.restore();cone();p.strokeStyle='rgba(30,26,22,.55)';p.lineWidth=2;p.stroke();p.restore()}
 else{p.fillStyle='#2c2926';p.fillRect(x-hw/2,fy,hw,dep*1.03);if(pu>.45){const k=(pu-.45)/.55,n=k*5;p.strokeStyle='#1f1b18';p.lineWidth=1+k*1.8;p.lineJoin='bevel';for(const s of[-1,1]){const P=[[.13,.99],[.28,.79],[.44,.54],[.64,.35],[.82,.12],[1,0]];p.beginPath();p.moveTo(x+s*P[0][0]*sp,fy+P[0][1]*dep);for(let i=1;i<=5;i++){const t=Math.min(1,Math.max(0,n-i+1));if(!t)break;p.lineTo(x+s*(P[i-1][0]+(P[i][0]-P[i-1][0])*t)*sp,fy+(P[i-1][1]+(P[i][1]-P[i-1][1])*t)*dep)}p.stroke()}}}
 const ay=fy-ah*213.5/720-lift;if(ok(AN))p.drawImage(AN,x-aw/2,ay,aw,ah);
 /* the pulling rod */
 p.fillStyle='#1d1e21';p.fillRect(x-aw*.2,0,aw*.4,Math.max(0,ay+4));p.fillStyle='#c4122b';p.fillRect(x-aw*.42,ay-aw*.34,aw*.84,aw*.42)}
$$('.sizes button').forEach((b,i)=>b.onclick=()=>size(i));pr.oninput=()=>pull(pr.value/100);
let y0=null,u0=0;pc.addEventListener('pointerdown',e=>{if(pu>=1)reset();y0=e.clientY;u0=pu;pc.setPointerCapture(e.pointerId)});pc.addEventListener('pointermove',e=>{if(y0!==null&&pu<1)pull(u0+(y0-e.clientY)/(PH*.42))});for(const e of['pointerup','pointercancel'])pc.addEventListener(e,()=>{y0=null;if(pu<1)ease()});
function ease(){if(still){pull(0);return}const f=()=>{if(y0!==null||pu>=1||pu<=0)return;pu=Math.max(0,pu-.05);pr.value=pu*100;show();requestAnimationFrame(f)};f()}
new ResizeObserver(play).observe(pc);[AN,CO].forEach(i=>i.addEventListener('load',pd));size(1);
/* ---------- quote list ---------- */
const m=$('#m'),head='Please quote:';$$('.cols li').forEach(l=>{const t=l.textContent;l.innerHTML=`<button aria-pressed="false">${t}</button>`;const b=l.firstChild;b.onclick=()=>{const L=m.value?m.value.split('\n'):[],k='- '+t,i=L.indexOf(k);if(i>=0){L.splice(i,1);const h=L.indexOf(head);if(h>=0&&!L.slice(h+1).some(v=>v.startsWith('- ')))L.splice(h,1)}else{if(!L.includes(head))L.push(head);let j=L.indexOf(head)+1;while(j<L.length&&L[j].startsWith('- '))j++;L.splice(j,0,k)}m.value=L.join('\n');b.classList.toggle('in',i<0);b.setAttribute('aria-pressed',i<0);const n=$$('.cols .in').length;$('.tip').innerHTML=n?`${n} on your list. <a href="#contact">Go to the quote request</a>`:'Tap an item to add it to a quote request.'}});
$('#form').onsubmit=e=>{e.preventDefault();$('#st').textContent=$('#n').value.trim()&&$('#e').value.trim()?'Looks good. This is a preview, so nothing was sent.':'Please fill in your name and an email or phone number.'};
window.__s=()=>R.map(r=>(r.b?'B':'L')+r.t.toFixed(2));
