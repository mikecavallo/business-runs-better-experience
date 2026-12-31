const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const menu=$('#menu'),nav=$('#nav'),setM=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setM(menu.getAttribute('aria-expanded')!=='true');nav.onclick=e=>{if(e.target.closest('a'))setM(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setM(false);menu.focus()}});
/* the windows: only places anyone can recognize are named */
const P=[['canal','Venice','130,235,215'],['lights','Northern lights','120,235,160'],['giraffe','Giraffe','255,205,130'],['snorkel','Snorkeling','90,185,255'],['church','Hallgrímskirkja, Reykjavik','150,185,255'],['warriors','Terracotta warriors','255,226,180'],['bow','Venice by gondola','255,236,205']];
const row=$('#row'),N=7,ORD=[4,5,0,1,2,3,6],B=[];let vis=new Set;
for(let i=0;i<N;i++){const d=document.createElement('div');d.className='bay';d.innerHTML='<div class="win"><img alt="" decoding="async" draggable="false"></div><div class="sh"><i></i></div><div class="wall"></div><div class="glow"></div><div class="glow b"></div><p class="cap"></p><button class="grab"></button><div class="pull"></div>';row.append(d);
 const b={d,img:$('img',d),cap:$('.cap',d),btn:$('.grab',d),s:still?0:1,v:0,to:still?0:1,k:ORD[i],i};B.push(b);show(b);put(b);
 let y0=null,s0=0,mv=0,h=1;
 const pl=$('.pull',d);for(const T of[b.btn,pl]){T.addEventListener('pointerdown',e=>{if(T===b.btn&&e.pointerType!=='mouse')return;y0=e.clientY;s0=b.s;mv=0;h=b.btn.offsetHeight;T.setPointerCapture(e.pointerId);b.hold=true});
 T.addEventListener('pointermove',e=>{if(y0===null)return;mv=Math.max(mv,Math.abs(e.clientY-y0));if(mv>5){b.s=Math.max(0,Math.min(1,s0+(e.clientY-y0)/h/.86));b.v=0;put(b)}});
 }const up=()=>{if(y0===null)return;y0=null;b.hold=false;if(mv>5){b.drag=performance.now();if(b.s>.55)cycle(b);else{b.to=0;kick()}}};
 for(const T of[b.btn,pl]){T.addEventListener('pointerup',up);T.addEventListener('pointercancel',up)}pl.onclick=()=>b.btn.click();
 b.btn.onclick=()=>{if(b.drag&&performance.now()-b.drag<400)return;cycle(b)}}
function show(b){const p=P[b.k];b.img.src=`assets/${p[0]}.webp`;b.cap.textContent=p[1];b.d.style.setProperty('--c',p[2]);b.btn.setAttribute('aria-label',`Window: ${p[1]}. Pull the shade to change the view`)}
function put(b){b.d.style.setProperty('--s',b.s.toFixed(3));b.cap.style.opacity=b.s>.5?0:1}
function next(b){const used=B.filter(x=>x!==b&&seen(x)).map(x=>x.k);let k=b.k;for(let i=0;i<P.length;i++){k=(k+1)%P.length;if(!used.includes(k))break}b.k=k;show(b);const n=new Image;n.src=`assets/${P[(k+1)%P.length][0]}.webp`}
function seen(b){const r=b.d.getBoundingClientRect();return r.right-r.width*.2>0&&r.left+r.width*.2<innerWidth}
function cycle(b,w=0){if(b.busy)return;b.busy=true;if(still){next(b);b.s=b.to=0;put(b);b.busy=false;return}setTimeout(()=>{b.to=1;b.then=()=>{next(b);const go=()=>setTimeout(()=>{b.to=0;b.busy=false;kick()},170);b.img.decode?b.img.decode().then(go,go):go()};kick()},w)}
let on=false,last=0;
function kick(){if(!on){on=true;last=performance.now();requestAnimationFrame(tick)}}
function tick(q){const dt=Math.min(.033,(q-last)/1000);last=q;let mvg=false;for(const b of B){if(b.hold)continue;const f=(b.to-b.s)*(b.to?95:62)-b.v*(b.to?15:11);b.v+=f*dt;b.s+=b.v*dt;if(b.s>1){b.s=1;b.v*=-.18}if(b.s<0){b.s=0;b.v*=-.12}
  if(b.to===1&&b.s>.985&&b.then){const t=b.then;b.then=null;t()}if(Math.abs(b.to-b.s)>.002||Math.abs(b.v)>.01)mvg=true;else{b.s=b.to;b.v=0}put(b)}
 if(mvg)requestAnimationFrame(tick);else on=false}
$('#else').onclick=()=>{B.filter(seen).forEach((b,i)=>cycle(b,i*130))};
/* shades rise when the photos are ready */
if(!still){const vs=B.filter(seen);let done=false;const rise=()=>{if(done)return;done=true;vs.concat(B.filter(b=>!vs.includes(b))).forEach((b,i)=>setTimeout(()=>{b.to=0;kick()},250+i*230))};Promise.all(vs.map(b=>b.img.decode().catch(()=>0))).then(rise);setTimeout(rise,3500)}
/* lean and the view shifts */
let mx=0,my=0;const lean=()=>B.forEach(b=>{const r=b.d.getBoundingClientRect(),c=(r.left+r.width/2)/innerWidth*2-1;b.img.style.setProperty('--px',(-(mx-c*.5)*5).toFixed(2)+'%');b.img.style.setProperty('--py',(-my*3.5).toFixed(2)+'%')});
if(!still){$('#cabin').addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;lean()});addEventListener('scroll',()=>{if(scrollY<innerHeight&&matchMedia('(hover:none)').matches){my=scrollY/innerHeight*2;lean()}},{passive:true})}lean();addEventListener('resize',lean);
/* services fill the preview form */
let mine='';$$('.services button').forEach(b=>b.onclick=()=>{const t=`I’d like to talk about ${b.dataset.k}.`,m=$('#m'),L=m.value?m.value.split('\n'):[],i=mine?L.indexOf(mine):-1;if(i>=0)L[i]=t;else if(!L.includes(t))L.push(t);m.value=L.join('\n');mine=t;$('#contact').scrollIntoView({behavior:still?'auto':'smooth'});$('#n').focus({preventScroll:true})});
$('#form').onsubmit=e=>{e.preventDefault();$('#st').textContent=$('#n').value.trim()&&$('#e').value.trim()?'Looks good. This is a preview, so nothing was sent.':'Please fill in your name and an email or phone number.'};
/* the river */
const svg=$('#svg'),riv=$('#river'),rng=$('#ship'),S=['Amsterdam','Düsseldorf','Cologne','Rüdesheim','Ludwigshafen','Speyer','Strasbourg','Breisach','Basel'];let path,len,stars=[],boat,W;
function river(){const r=riv.getBoundingClientRect(),H=r.height-40;W=r.width;const x=W<700?26:W*.05,k=(W-2*x)/8;const ys=[.3,.42,.62,.46,.66,.74,.5,.38,.6];let d='';const pt=ys.map((y,i)=>[x+k*i,y*H+16]);d=`M-20 ${pt[0][1]-14}L${pt[0]}`;for(let i=0;i<8;i++){const a=pt[Math.max(0,i-1)],b=pt[i],c=pt[i+1],e=pt[Math.min(8,i+2)];d+=`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c}`}
 const w=W<700?15:26;svg.setAttribute('viewBox',`0 0 ${W} ${r.height}`);svg.innerHTML=`<path d="${d}L${W+20} ${pt[8][1]+20}" fill="none" stroke="#2f64b0" stroke-width="${w*2.1}" stroke-opacity=".35"/><path d="${d}L${W+20} ${pt[8][1]+20}" fill="none" stroke="#3f7bd0" stroke-width="${w}"/><path id="pp" d="${d.replace(/^M[^L]*L/,'M')}" fill="none"/><g id="gs"></g>`+pt.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${W<700?5:8}" fill="#fff"/>`).join('')+`<g id="bt"><path d="M-46 2h88l10-9v0l-8 19h-82z" fill="#fff"/><rect x="-38" y="-9" width="70" height="11" rx="2" fill="#f1f4fa"/><rect x="-26" y="-18" width="44" height="9" rx="2" fill="#dfe6f2"/><g fill="#ffb52e"><rect x="-34" y="-6" width="7" height="5"/><rect x="-23" y="-6" width="7" height="5"/><rect x="-12" y="-6" width="7" height="5"/><rect x="-1" y="-6" width="7" height="5"/><rect x="10" y="-6" width="7" height="5"/><rect x="21" y="-6" width="7" height="5"/></g></g>`;
 path=$('#pp');len=path.getTotalLength();boat=$('#bt');const g=$('#gs'),n=Math.round(W/(W<700?24:30));let h='';stars=[];const sp=(x,y,r)=>{let q='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,R=i%2?r*.42:r;q+=`${(x+Math.cos(a)*R).toFixed(1)},${(y+Math.sin(a)*R).toFixed(1)} `}return q};
 for(let i=0;i<=n;i++){const t=i/n,p=path.getPointAtLength(t*len),o=(i%2?1:-1)*(w*1.35+10+(i%3)*(W<700?5:11));stars.push(t);h+=`<polygon points="${sp(p.x,p.y+o,(W<700?5:8)+(i%4)*1.6)}"/>`}g.innerHTML=h;stars.el=[...g.children];
 stops=pt.map(p=>{let a=0,b=len;for(let i=0;i<18;i++){const m=(a+b)/2;path.getPointAtLength(m).x<p[0]?a=m:b=m}return a/len});ship()}
let stops=[];function ship(){const t=rng.value/1000,p=path.getPointAtLength(t*len),q=path.getPointAtLength(Math.min(len,t*len+4)),z=path.getPointAtLength(Math.max(0,t*len-4)),a=Math.atan2(q.y-z.y,q.x-z.x)*57.3*.6;boat.setAttribute('transform',`translate(${p.x} ${p.y-4}) rotate(${a}) scale(${W<700?.72:1.25})`);stars.el.forEach((e,i)=>{const l=stars[i]<=t+.004;e.setAttribute('fill',l?'#ffc84a':'#3a4a78')});let k=0;stops.forEach((s,i)=>{if(t>=s-.02)k=i});if($('#stop').textContent!==S[k])$('#stop').textContent=S[k];rng.setAttribute('aria-valuetext',S[k])}
rng.oninput=ship;let rd=false;const mvR=e=>{const r=riv.getBoundingClientRect(),x=W<700?26:W*.05;rng.value=Math.max(0,Math.min(1,(e.clientX-r.left-x)/(W-2*x)))*1000;ship()};
riv.addEventListener('pointerdown',e=>{if(e.target===rng)return;rd=true;riv.setPointerCapture(e.pointerId);mvR(e)});riv.addEventListener('pointermove',e=>{if(rd)mvR(e)});for(const e of['pointerup','pointercancel'])riv.addEventListener(e,()=>rd=false);
new ResizeObserver(river).observe(riv);river();
window.__s=()=>B.filter(seen).map(b=>[P[b.k][0],+b.s.toFixed(2)]);
