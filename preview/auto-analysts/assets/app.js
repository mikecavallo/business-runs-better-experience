(()=>{
const BOX={"fixed": [-124.7, -147.3, 1544.7, 532.7], "slide": [-44.0, -148.0, 420.0, 535.3], "plug": [-54.0, 41.0, 174.0, 336.7], "filter": [-58.0, 33.0, 306.7, 382.7], "spring": [-60.0, -13.7, 404.7, 473.3], "battery": [-64.0, -4.3, 468.7, 439.3], "disc": [-48.0, 8.7, 382.0, 361.3], "muffler": [-57.3, 29.0, 704.0, 347.3], "car": [-77.0, 30.0, 991.5, 415.0]};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const menu=$('.menu'),nav=$('.nav'),shut=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){shut();menu.focus()}});nav.addEventListener('click',shut);
// parts, smallest to largest. w is the jaw opening each one needs, in drawing units; 860 units = 150 mm on the scale
const site='Auto Repairs are done on\u2011site, at your home or office.';
const PARTS=[
{k:'plug',w:74,n:'Spark plug',t:'Engine Tune-Ups',m:'Engine Repair Service, Drivability Problems, Engine Work',p:site},
{k:'filter',w:146,n:'Oil filter',t:'Oil Change Service',m:'Factory Scheduled Service',p:'We complete standard and scheduled maintenance services.'},
{k:'spring',w:206,n:'Spring',t:'Steering and Suspensions',p:site},
{k:'battery',w:262,n:'Battery',t:'Electrical Repair',m:'Electrical Systems, Complete Computer Diagnostics',p:site},
{k:'disc',w:290,n:'Brake disc',t:'Brake Repair Specialists',p:'We can complete many different auto repairs, service brakes and transmissions.'},
{k:'muffler',w:540,n:'Muffler',t:'Mufflers and Exhaust Systems',p:site},
{k:'car',w:860,n:'Whole car',t:'Pre-Purchase Inspection',p:'A Pre-Purchase inspection by a certified, trusted technician with a thorough checklist can ensure the quality of your next purchase.'}];
const hero=$('.hero'),bench=$('.bench'),rig=$('.rig'),slide=$('.slide'),part=$('.part'),grip=$('.grip'),svc=$('.svc'),tray=$('.tray'),lcd=$('.lcd'),phone=matchMedia('(max-width:820px)'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const place=(el,k)=>{const b=BOX[k];el.style.left=b[0]+'px';el.style.top=b[1]+'px';el.style.width=b[2]+'px';el.style.height=b[3]+'px'};
place($('.fixed'),'fixed');place($('img',slide),'slide');{const b=BOX.fixed,s=$('.beam').style;s.left=b[0]+b[2]-.4+'px';s.top=b[1]+'px';s.height=b[3]+'px'}
PARTS.forEach(p=>{new Image().src='assets/'+p.k+'.webp'});
// seven-segment display
const SEG=['M4 1h14l-3 4H7z','M20 3v16l-2 2-2-2V7z','M20 23v16l-4-4V25l2-2z','M4 41h14l-3-4H7z','M2 23v16l4-4V25l-2-2z','M2 3v16l2 2 2-2V7z','M5 21l2-2h8l2 2-2 2H7z'],D=['012345','12','01643','01623','5612','05623','054326','012','0123456','012356'];
let h='';for(let i=0;i<5;i++)h+=`<g transform="translate(${6+i*25+(i>2?7:0)} 6) skewX(-4)">${SEG.map(d=>`<path d="${d}"/>`).join('')}</g>`;
lcd.innerHTML=h+'<path d="M80 43h5v5h-5z"/><text x="144" y="47">mm</text>';const digs=$$('g',lcd).map(g=>$$('path',g));let shown='';
function show(v){const s=v.toFixed(2).padStart(6,' ').replace('.','');if(s===shown)return;shown=s;digs.forEach((g,i)=>{const on=D[s[i]]||'';g.forEach((p,j)=>p.classList.toggle('off',!on.includes(j)))})}
let w=860,cur=null,S=1,X0=0,Y0=0,drag=null,anim=0;
function set(i,quiet){if(cur===i)return;cur=i;const p=PARTS[i];part.src='assets/'+p.k+'.webp';place(part,p.k);if(!quiet&&!calm.matches){part.classList.add('in');part.offsetWidth;part.classList.remove('in')}
  svc.innerHTML=`<b>${p.t}</b>${p.m?`<p class="more">${p.m}</p>`:''}<p>${p.p}</p>`;$$('.picks button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));const f=$('.sheet');if(f&&!f.dataset.own)f.elements.service.value=p.t;grip.setAttribute('aria-valuenow',i);grip.setAttribute('aria-valuetext',p.n+': '+p.t)}
let VW=0,YB=0,SB=0;const say=$('.say');
function measure(){VW=document.documentElement.clientWidth;SB=say.offsetTop+say.offsetHeight;YB=phone.matches?0:tray.offsetTop;draw()}
function draw(){
  if(phone.matches){S=Math.min(VW>560?.8:.57,(VW-12)/(98+w+322));X0=6+98*S;Y0=150*S+12+Math.max(0,.5-S)*190}
  else{const mg=Math.max(VW*.039,20);S=Math.min(VW/1440,(YB-SB-22)/500,(VW-2*mg-28-Math.max(250,Math.min(440,VW*.245)))/1062,1.5);X0=Math.max(VW*.039,20)+98*S;Y0=YB-10-352*S}
  rig.style.transform=`translate(${X0}px,${Y0}px) scale(${S})`;slide.style.transform=`translateX(${w}px)`;show(w*150/860);
  const gx=X0+(w-26)*S,g=grip.style,gw=Math.max(352*S,118),gh=Math.max(420*S,150);g.width=gw+'px';g.height=gh+'px';g.transform=`translate(${gx}px,${Y0-64*S}px)`;g.setProperty('--al',(phone.matches?100*S+4:26*S-6)+'px');g.setProperty('--ay',(phone.matches?200*S:158*S)+'px');
  const s=svc.style;if(phone.matches){s.left='16px';s.width=VW-32+'px';s.top=Y0+352*S+8+'px'}else{const l=X0+(w+104)*S+28,r=VW-Math.max(VW*.039,20);s.left=l+'px';s.width=Math.min(640,r-l)+'px';s.top=Y0+92*S+'px'}
}
const lim=v=>Math.max(PARTS[0].w,Math.min(900,v)),fit=v=>{let i=0;PARTS.forEach((p,j)=>{if(p.w<=v+1)i=j});return i};
const stop=()=>{cancelAnimationFrame(anim);anim=0};
function run(from,to,ms,ease,next){stop();if(calm.matches){w=to;draw();next&&next();return}const t0=performance.now();const f=t=>{const u=Math.min(1,Math.max(0,(t-t0)/ms));w=from+(to-from)*ease(u);draw();if(u<1)anim=requestAnimationFrame(f);else{anim=0;next&&next()}};anim=requestAnimationFrame(f)}
const heavy=u=>u*u*(2.2-1.2*u),glide=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
// the jaw gathers speed, stops dead on the part, gives a hair and settles
function close(){const p=PARTS[cur].w,d=w-p;if(d<.5){w=p;draw();return}run(w,p,Math.min(560,150+d*1.5),heavy,()=>run(p,p+Math.min(5,1+d*.05),60,u=>u,()=>run(w,p,120,glide)))}
function go(i){if(i===cur){close();return}const n=PARTS[i].w,o=Math.max(w,n)+46,far=Math.abs(o-w);run(w,o,Math.min(640,170+far*.9),glide,()=>{set(i);close()})}
PARTS.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.textContent=p.n;b.addEventListener('click',()=>{hero.classList.add('used');go(i)});$('.picks').append(b)});
// dragging: the jaw follows with a little weight, and catches on a part until it is pushed past
function toW(x){if(!phone.matches)return(x-X0)/S;let a=74,b=900;const cap=VW>560?.8:.57;for(let i=0;i<24;i++){const m=(a+b)/2,s=Math.min(cap,(VW-12)/(98+m+322));if(6+98*s+m*s<x)a=m;else b=m}return(a+b)/2}
function follow(){if(!drag){anim=0;return}let t=lim(toW(drag.x+drag.off));const p=PARTS[cur].w;
  if(t<p){if(t>p-Math.min(22,p*.09)||cur===0)t=p;else set(fit(t))}
  w+=(t-w)*.3;if(Math.abs(t-w)<.2)w=t;if(w<PARTS[cur].w&&t>=PARTS[cur].w)w=PARTS[cur].w;const f=fit(w);if(f>cur)set(f);draw();anim=requestAnimationFrame(follow)}
grip.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();grip.focus({preventScroll:true});grip.setPointerCapture(e.pointerId);stop();hero.classList.add('used');drag={x:e.clientX,off:X0+w*S-e.clientX};follow()});
grip.addEventListener('pointermove',e=>{if(drag)drag.x=e.clientX});
const drop=()=>{if(!drag)return;drag=null;stop();close()};['pointerup','pointercancel','lostpointercapture'].forEach(n=>grip.addEventListener(n,drop));
addEventListener('keydown',()=>hero.classList.add('kb'),true);addEventListener('pointerdown',()=>hero.classList.remove('kb'),true);
grip.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key],n=e.key==='Home'?0:e.key==='End'?6:d?Math.max(0,Math.min(6,cur+d)):-1;if(n<0)return;e.preventDefault();hero.classList.add('used');go(n)});
addEventListener('resize',measure);document.fonts&&document.fonts.ready.then(measure);
hero.classList.add('ready');set(6,true);measure();
if(!calm.matches){w=900;draw();const s=$('.slide img');const st=()=>setTimeout(()=>{if(!drag&&!anim&&w===900)close()},500);s.complete?st():(s.onload=st)}
// a part picked anywhere on the page goes up to the caliper
$$('[data-part]').forEach(b=>b.addEventListener('click',()=>{hero.classList.add('used');const i=PARTS.findIndex(p=>p.k===b.dataset.part);scrollTo({top:0,behavior:calm.matches?'auto':'smooth'});grip.focus({preventScroll:true});setTimeout(()=>go(i),calm.matches?0:650)}));
const lamp=$('.lamp'),light=e=>{const r=lamp.getBoundingClientRect();lamp.style.setProperty('--x',(e.clientX-r.left)/r.width*100+'%');lamp.style.setProperty('--y',(e.clientY-r.top)/r.height*100+'%')};
lamp.addEventListener('pointermove',light);lamp.addEventListener('pointerdown',light);
const form=$('.sheet');form.elements.service.addEventListener('change',()=>form.dataset.own=1);
form.addEventListener('submit',e=>{e.preventDefault();$('.sent').textContent='This is a design preview. Please contact Auto Analysts at 919\u2011524\u20112087.'});
window.__cal=()=>({w,part:PARTS[cur].k,S,X0,Y0});
})();
