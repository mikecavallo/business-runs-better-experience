const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],N=P.length,hero=$('.hero'),row=$('.row'),card=$('.card'),flip=$('.flip'),pines=$('.pines'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const up=i=>P[i][3]===OPEN?1:0,file=i=>TOWN[P[i][1]][0]+up(i),clean=i=>P[i][0].split(',')[0];
P.forEach((p,i)=>{const t=document.createElement('div');t.className='tile';t.innerHTML=`<i class="beam"></i>${i%3==0?'<i class="post"></i>':''}<button aria-expanded="false" aria-label="${clean(i)}, ${p[1]}. ${p[2]}. ${p[3]}"><i class="box" style="background-image:url(assets/${file(i)}.webp)"></i><span class="lab">${clean(i)}<small>${p[1]}</small></span></button>`;row.append(t)});
const T=$$('.tile'),B=T.map(t=>$('button',t)),X=T.map(t=>$('.box',t));
let w=1,W=1,off=0,to=0,vel=0,cur=-1,run=0,last=0,drag=null,moved=0,shown=[];
const mod=(a,b)=>((a%b)+b)%b,mid=()=>innerWidth<=700?innerWidth*.5:card.offsetLeft+card.offsetWidth*.5;
function draw(){const vw=hero.clientWidth;for(let i=0;i<N;i++){const x=mod(i*w-off+w*2,W)-w*2,v=x<vw+w*.2;if(v||shown[i]!==0)T[i].style.transform=`translate3d(${x.toFixed(1)}px,0,0)`;if((shown[i]?1:0)!=(v?1:0)||shown[i]===undefined){T[i].style.visibility=v?'':'hidden';shown[i]=v?1:0}}pines.style.transform=`translate3d(${-mod(off*.12,innerWidth<=700?1200:1846)*.6}px,0,0)`}
function size(){const f=off/w;w=T[0].offsetWidth;W=w*N;off=to=f*w;const s=$('.say');card.style.setProperty('--ct',s.offsetTop+s.offsetHeight+66+'px');if(cur>=0)off=to=near(cur);shown=[];draw()}
const near=i=>{const g=i*w+w*.42-mid();return g+Math.round((to-g)/W)*W};
function tick(t){const d=Math.min(40,t-last)/16.67;last=t;if(!drag){if(Math.abs(vel)>.2){off+=vel*d;to=off;vel*=Math.pow(.94,d)}else{vel=0;off+=(to-off)*(1-Math.pow(.86,d))}}draw();if(drag||vel||Math.abs(to-off)>.3)requestAnimationFrame(tick);else{off=to;draw();run=0}}
const go=()=>{if(calm.matches&&!drag){off=to;vel=0;draw();return}if(!run){run=1;last=performance.now();requestAnimationFrame(tick)}};
// door frames
const strips={},want=i=>{const f=file(i);if(!strips[f]){strips[f]=new Image();strips[f].src=`assets/${f}s.webp`}return strips[f]};
const door=Array(N).fill(0),aim=Array(N).fill(0);let dr=0;
function frame(i){const b=X[i],f=Math.round(door[i]);if(f&&want(i).complete){b.style.backgroundImage=`url(assets/${file(i)}s.webp)`;b.style.backgroundSize='800% 100%';b.style.backgroundPosition=f/7*100+'% 0'}else if(!f){b.style.backgroundImage=`url(assets/${file(i)}.webp)`;b.style.backgroundSize='';b.style.backgroundPosition=''}}
function doors(){let go=0;for(let i=0;i<N;i++)if(door[i]!==aim[i]){const s=calm.matches?7:.62;door[i]=aim[i]>door[i]?Math.min(aim[i],door[i]+s):Math.max(aim[i],door[i]-s);frame(i);go=1}if(go)requestAnimationFrame(doors);else dr=0}
const swing=(i,v)=>{const s=want(i);const r=()=>{aim[i]=v;if(!dr){dr=1;requestAnimationFrame(doors)}};s.complete?r():(s.onload=()=>{if(cur===i||!v)r()})};
function fill(i){const p=P[i],o=up(i);flip.classList.remove('turn');
$('.front').innerHTML=`<div class="pic${SMALL.includes(i)?' sm':''}"><img src="assets/h${i}.webp" alt="${p[5]}"></div><div class="cap"><b>${clean(i)}, ${p[1]}</b><span>${p[2]}<br><span class="${o?'up':''}">${p[3]}</span></span><button>Turn over</button></div>`;
$('.back').innerHTML=`<b>${clean(i)}, ${p[1]}</b><p class="f">${p[4]}</p><div class="end"><span>${o?'Call or text 252-375-8809':p[3]}</span><button>Turn back</button></div>`;
$('.front button').onclick=()=>{flip.classList.add('turn');setTimeout(()=>$('.back button').focus({preventScroll:true}),320)};$('.back button').onclick=()=>{flip.classList.remove('turn');setTimeout(()=>$('.front button').focus({preventScroll:true}),320)}}
let an;
function pick(i,first){if(cur===i&&!first){to=near(i);go();return}
if(cur>=0){swing(cur,0);T[cur].classList.remove('on');B[cur].setAttribute('aria-expanded','false')}
cur=i;T[i].classList.add('on');B[i].setAttribute('aria-expanded','true');vel=0;to=near(i);if(first){off=to;draw()}else go();swing(i,7);fill(i);
if(an)an.cancel();if(!calm.matches){const h=card.offsetHeight;an=card.animate([{transform:`translate(${-w*.03}px,${h*.62}px) scale(.16) rotate(-8deg)`,opacity:0},{opacity:1,offset:.25},{transform:'none',opacity:1}],{duration:first?900:620,delay:first?350:140,easing:'cubic-bezier(.2,1.1,.35,1)',fill:'backwards'})}}
B.forEach((b,i)=>{b.onclick=()=>{if(moved<7)pick(i)};b.onfocus=()=>{if(b.matches(':focus-visible')){to=near(i);go()}hero.scrollLeft=row.scrollLeft=0}});
row.onpointerdown=e=>{if(e.button)return;moved=0;drag={x:e.clientX,o:off,t:performance.now(),lx:e.clientX,id:e.pointerId};vel=0};
row.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;moved=Math.max(moved,Math.abs(dx));if(moved<7)return;if(!row.hasPointerCapture(e.pointerId)){row.setPointerCapture(e.pointerId);row.classList.add('drag')}const n=performance.now(),dt=Math.max(1,n-drag.t);vel=.6*vel+.4*(-(e.clientX-drag.lx)/dt*16.67);drag.lx=e.clientX;drag.t=n;to=off=drag.o-dx;go()};
const end=()=>{if(!drag)return;if(performance.now()-drag.t>90||moved<7)vel=0;vel=Math.max(-60,Math.min(60,vel));drag=null;row.classList.remove('drag');if(moved>=7)go()};row.onpointerup=end;row.onpointercancel=end;row.addEventListener('dragstart',e=>e.preventDefault());
$$('.step button').forEach(b=>b.onclick=()=>pick(mod(cur+ +b.dataset.d,N)));
$('.next').onclick=()=>{let i=cur;do i=mod(i+1,N);while(!up(i));pick(i)};
// all properties
const big={Kinston:0,'La Grange':1,Dover:2};
$('.towns').innerHTML=Object.keys(TOWN).map(t=>`<div class="town" style="--c:${TOWN[t][1]}"><h3><i></i>${t}</h3>${P.map((p,i)=>p[1]!==t?'':`<button data-i="${i}"><img src="assets/h${i}.webp" alt="" loading="lazy" width="76" height="54"><b>${clean(i)}</b><span>${p[2]}<br><span class="${up(i)?'up':''}">${p[3]}</span></span></button>`).join('')}</div>`).join('');
$$('.town button').forEach(b=>b.onclick=()=>{scrollTo({top:0,behavior:calm.matches?'auto':'smooth'});pick(+b.dataset.i);B[+b.dataset.i].focus({preventScroll:true})});
// photos of the first home
const K=[['front','Brick ranch home with a wide front lawn at 3651 Hwy 55 West, Kinston'],['k0','Kitchen with gray cabinets, stone-look counters and an electric range'],['k1','Living room with dark plank floors and a wide window'],['k2','Living room opening onto the kitchen'],['k3','Bathroom with a marble-look vanity'],['k4','Laundry area with cabinets and hook-ups']];
$('.thumbs').innerHTML=K.map((k,i)=>`<button aria-pressed="${!i}" aria-label="${k[1]}"><img src="assets/${k[0]}.webp" alt="" loading="lazy" width="200" height="150"></button>`).join('');
$$('.thumbs button').forEach((b,i)=>b.onclick=()=>{$$('.thumbs button').forEach(x=>x.setAttribute('aria-pressed',x===b));const v=$('.view img');v.src=`assets/${K[i][0]}.webp`;v.alt=K[i][1];if(!calm.matches)v.animate([{opacity:.2},{opacity:1}],{duration:260})});
const bg=$('.burger'),nv=$('#nav'),sh=v=>{nv.classList.toggle('show',v);bg.setAttribute('aria-expanded',v)};bg.onclick=()=>sh(!nv.classList.contains('show'));nv.onclick=e=>{if(e.target.closest('a'))sh(false)};addEventListener('keydown',e=>{if(e.key==='Escape'&&nv.classList.contains('show')){sh(false);bg.focus()}});
$('form').onsubmit=e=>{e.preventDefault();$('.note').textContent='This is a design preview. Please contact M.T. Moore Properties at 252-375-8809.'};
size();pick(0,true);addEventListener('resize',size);document.fonts.ready.then(size);addEventListener('load',()=>{let i=0;const q=()=>{if(i<N){want(i++);setTimeout(q,60)}};setTimeout(q,700)});
