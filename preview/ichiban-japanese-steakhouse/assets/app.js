(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));

/* ---------- the fire ---------- */
const hero=$('.grill'),cold=$('#cold'),lit=$('#lit'),cv=$('#flame'),cx=cv.getContext('2d'),onion=$('#onion'),douse=$('#douse'),hint=$('#hint'),h1=$('h1');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CW=208,CH=468,COLS=10,ERUPT=24,LOOP=58,FPS=15;
const atlas=new Image();atlas.src='assets/flame.webp';
let G={},on=false,born=0,rise=0,heat=0,hold=false,last=0,raf=0,seen=true,sparks=[],shown=-1;
function place(){
  const W=hero.clientWidth,H=hero.clientHeight,ph=matchMedia('(max-aspect-ratio:3/4)').matches;
  const [iw,ih,ox,oy,mx,my,by]=ph?[960,1788,.5,1,.5,.664,.80]:[2200,1238,.62,.74,.685,.616,.80];
  const s=Math.max(W/iw,H/ih),w=iw*s,h=ih*s,x0=(W-w)*ox,y0=(H-h)*oy,x=x0+w*mx,y=y0+h*my,oh=h*(by-my),fh=ph?h*.43:h*.66,fw=fh*CW/CH;
  const d=Math.min(devicePixelRatio||1,1.5),cw=Math.min(fw*2.2,W),ch=y+oh*.1;
  G={x,y,fh,fw,d,cw,ch,left:x-cw/2};
  cv.width=Math.round(cw*d);cv.height=Math.round(ch*d);cv.style.cssText=`left:${G.left}px;top:0;width:${cw}px;height:${ch}px`;
  const ow=oh*(ph?1.35:1.25);onion.style.cssText=`left:${x-ow/2}px;top:${y-oh*.14}px;width:${ow}px;height:${oh*1.12}px`;
  const r=h1.getBoundingClientRect(),q=hero.getBoundingClientRect();
  h1.style.setProperty('--fx',(x-(r.left-q.left))+'px');h1.style.setProperty('--fy',(y-fh*.35-(r.top-q.top))+'px');
  if(!raf)draw(performance.now());
}
const cell=(i,a,x,y,w,h)=>{if(a<=.01)return;cx.globalAlpha=a;cx.drawImage(atlas,i%COLS*CW,Math.floor(i/COLS)*CH,CW,CH,x,y,w,h)};
function draw(t){
  const {d,cw,ch,x,y,left,fh,fw}=G;cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,cw,ch);
  const k=(t-born)/1000*FPS;let light=0;
  if(rise>.01&&atlas.complete&&atlas.naturalWidth){
    const pos=calm?ERUPT+20:k<ERUPT?k:ERUPT+(k-ERUPT)%LOOP,i=Math.floor(pos),f=pos-i,j=i+1>=ERUPT+LOOP?ERUPT:i+1;
    const sy=(.72+.62*heat)*(.35+.65*rise),sx=(.86+.42*heat)*(.6+.4*rise),w=fw*sx,h=fh*sy,X=x-left-w/2,Y=y-h+fh*.012;
    cx.globalCompositeOperation='source-over';
    if(heat>.08&&!calm){const m=ERUPT+(i+27)%LOOP,h2=h*Math.min(1,heat*1.5)*.86,w2=w*Math.min(1,.5+heat*.6);cell(m,rise,x-left+w2*.53,y-h2+fh*.012,-w2,h2)}
    cell(i,rise,X,Y,w,h);cell(j,f*rise,X,Y,w,h);
    const fl=calm?.5:.5+.5*Math.sin(t*.0131+Math.sin(t*.0047)*2.1)*Math.sin(t*.0293+1.3);
    light=Math.min(1,rise*Math.min(1,.18+k/ERUPT)*(.60+.14*fl+.34*heat));
  }
  cx.globalCompositeOperation='lighter';
  for(const p of sparks){cx.globalAlpha=Math.min(1,p.l*1.6);cx.strokeStyle=p.l>.4?'#ffd27a':'#ff7a22';cx.lineWidth=p.s;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*.022,p.y-p.vy*.022);cx.stroke()}
  cx.globalAlpha=1;
  const q=Math.round(light*50)/50;if(q!==shown){shown=q;lit.style.opacity=q;h1.style.setProperty('--fire',q?Math.min(1,.25+q*.85):0)}
}
function step(t){
  const dt=Math.min(.05,(t-last)/1000);last=t;
  rise+=((on?1:0)-rise)*(1-Math.exp(-dt*(on?9:5)));heat+=((hold&&on?1:0)-heat)*(1-Math.exp(-dt*(hold?2.6:1.7)));
  if(on&&rise>.5&&sparks.length<46&&Math.random()<dt*(5+70*heat)){const e=1+heat;sparks.push({x:G.x-G.left+(Math.random()-.5)*G.fw*.3,y:G.y-G.fh*(.1+Math.random()*.35),vx:(Math.random()-.5)*90*e,vy:-(130+Math.random()*190)*e*G.fh/560,l:.5+Math.random()*.6,s:1+Math.random()*1.3})}
  sparks=sparks.filter(p=>(p.l-=dt)>0);for(const p of sparks){p.vx+=(Math.random()-.5)*420*dt;p.vy+=60*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
  draw(t);
  raf=seen&&!document.hidden&&(on||rise>.01||sparks.length)?requestAnimationFrame(step):0;
}
const run=()=>{if(calm){rise=on?1:0;heat=hold&&on?1:0;draw(performance.now());return}if(!raf&&seen&&!document.hidden){last=performance.now();raf=requestAnimationFrame(step)}};
function light(v){if(v&&!on){born=performance.now();if(rise>.1)rise=.1}on=v;douse.textContent=v?'Put out the fire':'Light the fire';hint.textContent=v?'Press and hold the onion':'Press the onion to light it';run()}
const down=()=>{hold=true;light(true);hint.textContent='Keep holding'},up=()=>{if(!hold)return;hold=false;hint.textContent='Press and hold the onion';run()};
onion.addEventListener('pointerdown',e=>{if(e.button)return;try{onion.setPointerCapture(e.pointerId)}catch(_){}down()});
['pointerup','pointercancel','lostpointercapture','blur'].forEach(n=>onion.addEventListener(n,up));
onion.addEventListener('contextmenu',e=>e.preventDefault());
onion.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)down()}});onion.addEventListener('keyup',up);
douse.addEventListener('click',()=>{hold=false;light(!on)});
addEventListener('resize',place);document.addEventListener('visibilitychange',run);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;run()}).observe(hero);
place();if(document.fonts)document.fonts.ready.then(place);
const ready=i=>i.complete?Promise.resolve():new Promise(r=>{i.onload=i.onerror=r});
Promise.all([ready(cold),ready(lit),ready(atlas)]).then(()=>{place();setTimeout(()=>{if(!born)light(true)},calm?0:650)});

/* ---------- food doors ---------- */
const doors=$$('.doors button');doors.forEach(b=>b.addEventListener('click',()=>doors.forEach(x=>x.setAttribute('aria-pressed',x===b))));

/* ---------- the week ---------- */
const N=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],A=11,B=23,pc=h=>(h-A)/(B-A)*100;
const L=d=>d<6?[11.5,14]:null,D=d=>d<5?[17,21.5]:[17,22.5],S=d=>d>0?[17,21.5]:null;
const say=h=>{const m=Math.round(h%1*60),x=Math.floor(h);return (x>12?x-12:x)+(m?':'+String(m).padStart(2,'0'):'')+(x>=12?'pm':'am')},span=r=>say(r[0])+' to '+say(r[1]);
const et=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:N.indexOf(p.weekday),h:+p.hour+p.minute/60}};
const small=matchMedia('(max-width:700px)');
function axis(){$('.axis').innerHTML=(small.matches?[12,15,18,21]:[11,12,13,14,15,16,17,18,19,20,21,22]).map(h=>`<span style="left:${pc(h)}%">${say(h)}</span>`).join('')}
axis();small.addEventListener('change',()=>{axis();build(cur)});
let cur=et().d;
const bar=(r,c)=>r?`<i class="${c}" style="left:${pc(r[0])}%;width:${pc(r[1])-pc(r[0])}%"></i>`:'';
function build(sel){const t=et();
  $('.days').innerHTML=N.map((n,d)=>`<button type="button" aria-pressed="${d===sel}" aria-label="${n}"><b>${small.matches?n.slice(0,3):n}</b><span class="bar">${bar(L(d),'l')}${bar(D(d),'d')}${bar(S(d),'s')}${d===t.d&&t.h>A&&t.h<B?`<i class="n" style="left:${pc(t.h)}%"></i>`:''}</span></button>`).join('');
  $$('.days button').forEach((b,d)=>b.addEventListener('click',()=>pick(d)))}
function pick(d){cur=d;$$('.days button').forEach((b,i)=>b.setAttribute('aria-pressed',i===d));$('#dname').textContent=N[d];
  $('#dlist').innerHTML=[['Lunch',L(d)],['Dinner',D(d)],['Sushi bar',S(d)]].filter(x=>x[1]).map(x=>`<dt>${x[0]}</dt><dd>${span(x[1])}</dd>`).join('')}
function now(){const t=et(),inn=r=>r&&t.h>=r[0]&&t.h<r[1];let m;
  if(inn(L(t.d)))m=`Lunch hours now, until ${say(L(t.d)[1])}`;else if(inn(D(t.d)))m=`Dinner hours now, until ${say(D(t.d)[1])}`;
  else{let d=t.d,r=[L(d),D(d)].find(x=>x&&x[0]>t.h),w='today';if(!r){d=(d+1)%7;w='tomorrow';r=L(d)||D(d)}m=`Next: ${r[0]<17?'lunch':'dinner'} ${w} at ${say(r[0])}`}
  $('#now').textContent=m}
build(cur);pick(cur);now();setInterval(()=>{now()},60000);

$('form').addEventListener('submit',e=>{e.preventDefault();$('.done').textContent='This is a design preview. Please contact Ichiban at (252) 984-0888.'});
})();
