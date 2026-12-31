const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,N=36;
const cv=$('#cv'),st=$('#stage'),r=$('#r'),xb=$('#x'),load=$('#load'),ctx=cv.getContext('2d'),mq=matchMedia('(max-width:760px)');
let V=mq.matches?'t':'w',F={s:[],g:[]},pos=16,goal=16,mix=0,mg=0,raf=0,last=0,demo=null,touched=false,xray=false;
const pad=i=>String(i).padStart(2,'0');
function want(k,i){const a=F[k];if(a[i])return a[i].p;const m=new Image(),o=a[i]={m,ok:false};m.src=`assets/${V}${k}${pad(i)}.webp`;return o.p=m.decode().then(()=>{o.ok=true;if(F[k]===a)ask()}).catch(()=>{})}
const order=[...new Set([16,0,35,8,24,4,12,20,28,32,...Array(N).keys()])];
async function pull(k,skip){const a=F[k];for(let i=0;i<order.length&&F[k]===a;i+=4)await Promise.all(order.slice(i,i+4).map(j=>want(k,j)))}
const near=(k,p)=>{const a=F[k];for(let d=0;d<N;d++){const lo=a[p-d],hi=a[p+d];if(lo&&lo.ok)return lo.m;if(hi&&hi.ok)return hi.m}};
function put(m,al){const W=cv.width,H=cv.height,s=Math.max(W/m.naturalWidth,H/m.naturalHeight),w=m.naturalWidth*s,h=m.naturalHeight*s;ctx.globalAlpha=al;ctx.drawImage(m,(W-w)/2,(H-h)*.45,w,h)}
function draw(){const p=Math.round(pos),a=near('s',p);if(!a)return;put(a,1);const g=mix>.004&&near('g',p);if(g)put(g,mix);ctx.globalAlpha=1;cv.classList.add('go');cv.dataset.f=p;cv.dataset.x=mix.toFixed(2)}
function tick(t){const dt=Math.min(.05,Math.max(0,(t-last)/1000));last=t;if(demo){demo.t+=dt;const u=Math.min(1,demo.t/demo.d);goal=demo.a+(demo.b-demo.a)*(u*u*(3-2*u));if(u>=1)demo=demo.n||null}
 const k=RM?1:1-Math.exp(-dt*9);pos+=(goal-pos)*k;mix+=(mg-mix)*(RM?1:1-Math.exp(-dt*7));if(Math.abs(goal-pos)<.02)pos=goal;if(Math.abs(mg-mix)<.004)mix=mg;draw();if(!touched||demo)r.value=Math.round(pos/(N-1)*100);
 if(demo||pos!==goal||mix!==mg)raf=requestAnimationFrame(tick);else raf=0}
function ask(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function cap(){const v=goal/(N-1);$('#cap').textContent=v>.96?'Tank set':v<.04?'Tank on the deck':touched?'Setting the tank':'Drag to set the tank';r.setAttribute('aria-valuetext',v>.96?'Tank on the ground behind the truck':v<.04?'Tank on the deck':v<.22?'Lifting off the deck':v<.74?'Swinging around the truck':'Lowering to the ground')}
const T1='<b>The steel frame does the lifting.</b> The aluminum body carries none of the operating or transporting load of the crane.',T0=matchMedia('(max-width:1100px)').matches?'Move the slider or drag the truck. The body is light aluminum, so what holds the crane?':'';
function say(){load.innerHTML=xray?T1:T0;load.classList.toggle('on',xray||!!T0)}
function set(g){touched=true;demo=null;goal=Math.max(0,Math.min(N-1,g));cap();ask()}
function setX(v){xray=v;mg=v?1:0;xb.setAttribute('aria-pressed',v);xb.textContent=v?'Put the body back':'See what carries it';if(v)pull('g');say();ask()}
r.addEventListener('input',()=>set(r.value/100*(N-1)));xb.addEventListener('click',()=>{if(!touched){touched=true;demo=null;goal=pos}setX(!xray)});
let d=null;st.addEventListener('pointerdown',e=>{if(e.button)return;d={x:e.clientX,g:goal};st.setPointerCapture(e.pointerId);st.classList.add('on')});
st.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;if(Math.abs(dx)<4&&!d.m)return;d.m=1;set(d.g-dx/st.clientWidth*(N-1)*1.25);r.value=Math.round(goal/(N-1)*100)});
for(const n of['pointerup','pointercancel'])st.addEventListener(n,()=>{d=null;st.classList.remove('on')});
function size(){const q=Math.min(2,devicePixelRatio||1),w=st.clientWidth,h=st.clientHeight,c=Math.min(q,(mq.matches?1000:1600)/w);cv.width=Math.round(w*Math.max(1,c));cv.height=Math.round(h*Math.max(1,c));draw()}
new ResizeObserver(size).observe(st);
mq.addEventListener('change',()=>{V=mq.matches?'t':'w';F={s:[],g:[]};pull('s');if(xray)pull('g')});
want('s',16).then(async()=>{size();const all=pull('s');if(RM)return;await all;if(!touched&&scrollY<300){r.value=0;demo={t:0,d:1.6,a:16,b:0,n:{t:0,d:6,a:0,b:16}};demo.n.n=null;ask()}});
say();cap();if(xb)setTimeout(()=>{if(!navigator.connection||!navigator.connection.saveData)pull('g')},9000);
$('#again').addEventListener('click',e=>{e.preventDefault();if(!touched)set(16);setX(true);$('.hero').scrollIntoView({behavior:RM?'auto':'smooth'});xb.focus({preventScroll:true})});
const O=['Electronic meter','150 ft. delivery hose','2” bypass valve','Elevated strobe lights','Remote controlled work light','Custom painting','Remote controls (4 styles)','Tool box','Brake and transmission interlock','Aluminum meter cabinet','Aluminum hose reel cover','Reverse sensing system','Pick and shovel holders','Back of cab lights','Customer decal installation','Recessed corner lighting','Glow in the dark float gauge dial','Underbody lights','Back-up camera and monitor','Insta-Chain'],on=new Set();
O.forEach((o,i)=>{const b=document.createElement('button');b.type='button';b.textContent=o;b.setAttribute('aria-pressed',false);b.onclick=()=>{on.has(i)?on.delete(i):on.add(i);b.setAttribute('aria-pressed',on.has(i));const L=[...on].sort((a,b)=>a-b).map(j=>O[j]);
 $('#sum').innerHTML=L.length?`Your list: ${L.join(', ')}. <a href="#contact">Ask for a quote</a>`:'Tap an option to start your list.'};$('#opts').append(b)});
$('#sum').addEventListener('click',e=>{if(e.target.tagName!=='A')return;const m=$('[name=m]');m.value='New bobtail with: '+[...on].sort((a,b)=>a-b).map(j=>O[j]).join(', ')});
const C=[['Liftmoore 4000','electric/hydraulic',4000],['Liftmoore 2550','fully hydraulic',4000],['Venturo ET18KX','electric/hydraulic',4500],['Venturo ET25KX','electric/hydraulic',5000],['Liftmoore 5000','electric/hydraulic',5000],['Venturo HT25KX','fully hydraulic',5000],['Liftmoore 3660','fully hydraulic',5000],['Venturo HT40KX','fully hydraulic',6000],['Venturo HT50KX','fully hydraulic',8000]],wt=$('#wt'),cr=$('#cr');
cr.innerHTML=C.map(c=>`<li style="--p:${c[2]/80}%"><span>${c[0]}, ${c[1]}</span><span>${c[2].toLocaleString('en-US')} lb</span></li>`).join('');
function lift(){const w=+wt.value;$('#wo').textContent=w.toLocaleString('en-US')+' lb';[...cr.children].forEach((l,i)=>{const k=C[i][2]>=w;l.classList.toggle('ok',k);l.setAttribute('aria-label',`${C[i][0]}, ${C[i][2]} pounds maximum, ${k?'enough':'too small'}`)})}wt.addEventListener('input',lift);lift();
const rail=$('#rail');let q=null;rail.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){q={x:e.clientX,s:rail.scrollLeft};rail.setPointerCapture(e.pointerId)}});rail.addEventListener('pointermove',e=>{if(q)rail.scrollLeft=q.s-(e.clientX-q.x)});for(const n of['pointerup','pointercancel'])rail.addEventListener(n,()=>q=null);
const mb=$('#mb'),nav=$('#nav');function menu(v){nav.classList.toggle('on',v);mb.setAttribute('aria-expanded',v);mb.textContent=v?'Close':'Menu'}mb.onclick=()=>menu(!nav.classList.contains('on'));nav.addEventListener('click',()=>menu(false));addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);mb.focus()}});
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),5000)}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-stay]');if(a){e.preventDefault();toast(`“${a.textContent.trim()}” is a page on the current site. This preview covers the homepage.`)}});
$('#f').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact Petroleum Tank Corporation at 919-284-2418.'});
