(function(){
'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
/* menus: they open and close; links to other pages stay put */
document.addEventListener('click',e=>{const a=e.target.closest('[data-stay]');if(a)e.preventDefault()});
const top=$('.top'),menu=$('.menu');
menu.onclick=()=>{const o=top.classList.toggle('open');menu.setAttribute('aria-expanded',o)};
const subs=$$('.sub>button'),shut=x=>subs.forEach(b=>b!==x&&b.setAttribute('aria-expanded','false'));
subs.forEach(b=>{b.onclick=e=>{shut(b);const hov=e.pointerType==='mouse'&&innerWidth>1180;b.setAttribute('aria-expanded',hov||b.getAttribute('aria-expanded')!=='true')};
  const li=b.parentNode;li.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&innerWidth>1180){shut(b);b.setAttribute('aria-expanded','true')}});li.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&innerWidth>1180)b.setAttribute('aria-expanded','false')})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){shut();if(top.classList.contains('open')){menu.click();menu.focus()}}});
document.addEventListener('click',e=>{if(!e.target.closest('.sub'))shut()});

/* room framing, shared by the photo, the still and the live rug */
const room=$('#room'),cv=$('#rug'),still=matchMedia('(prefers-reduced-motion:reduce)');
let V;
function frame(){const w=room.clientWidth,h=room.clientHeight,phone=w<700;
  // photo units: what must stay in view
  const box=phone?{x:330,y:30,w:950,h:810}:{x:52,y:0,w:1228,h:846};
  let s=Math.min(w/box.w,h/box.h);s=Math.max(s,w/1280,h/1000);
  if(phone)s=Math.max(s,h/(1000-box.y));
  let x=box.x+box.w/2-w/s/2;x=Math.max(0,Math.min(1280-w/s,x));let y=phone?Math.max(0,Math.min(1000-h/s,840-h/s)):0;
  room.style.setProperty('--rw',1280*s+'px');room.style.setProperty('--rx',-x*s+'px');$$('.plate,.still',room).forEach(i=>i.style.top=-y*s+'px');
  V={w,h,x,y,s};return V}
frame();

let rug,ready=false,hide='dairy',pat='squares',job=0,busy=false,raf=0,slow=0,touched=false,on=true;
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,out=k=>1-Math.pow(1-k,3);
function fit(){frame();if(!rug)return;const m=Math.min(devicePixelRatio||1,2);rug.size(V.w,V.h,m);const ph=V.w<700;const hs=V.h/V.s;rug.view(V.x,V.y,V.s,V.x+V.w/V.s*(ph?.5:.5),V.y+hs*.5,hs*(ph?.86:.80)/4.85)}
function draw(){const t=performance.now();rug.draw();return performance.now()-t}
const tick=()=>new Promise(r=>{raf=requestAnimationFrame(r)});
async function run(ms,fn,id){const a=performance.now();for(;;){await tick();if(id!==job)return false;const k=Math.min(1,(performance.now()-a)/ms);fn(k);const c=draw();if(c>42&&++slow>2){slow=0;if(rug.q1>.4){rug.q1=Math.max(.4,rug.q1*.7);fit()}}if(k===1)return true}}
const S=o=>Object.assign(rug.s,o);
function rest(){S({t:1,cut:1,hide:0,alpha:1,shadow:1,bord:1,scale:1});rug.q1=1;fit();draw()}
/* tiles rise off the floor and close up into the hide they came from */
async function lift(id){const s={...rug.s},from=s.t;if(from<=0)return true;
  if(!await run(260,k=>S({bord:s.bord*(1-k),cut:1}),id))return false;
  return run(950*from+150,k=>S({t:from*(1-k),bord:0,shadow:s.shadow*(1-.7*k),hide:0,cut:1}),id)&&run(1,()=>S({t:0}),id)}
async function lay(id){
  if(!await run(420,k=>S({t:0,cut:out(k),hide:1,bord:0,shadow:.3}),id))return false;
  if(!await run(120,()=>{},id))return false;
  if(!await run(1900,k=>S({t:k,cut:1,hide:Math.max(0,1-k*5),shadow:Math.max(.3*(1-k),(k-.45)/.55)}),id))return false;
  return run(520,k=>S({t:1,hide:0,shadow:1,bord:out(k)}),id)}
async function change(nh,np){const id=++job;busy=true;
  try{await rug.load(nh,'assets/hide-'+nh+'.webp')}catch(e){return}
  if(id!==job)return;const newHide=nh!==hide;const calm=still.matches||rug.crawl;
  if(calm){hide=nh;pat=np;rug.layout(hide,pat);rest();busy=false;return}
  if(newHide){const a=rug.s.alpha;if(rug.s.t>0||rug.s.hide>0){const h0=rug.s.hide,t0=rug.s.t;if(t0>0&&t0<1){if(!await lift(id))return;if(!await run(200,k=>S({hide:1-k,cut:0}),id))return}else if(!await run(240,k=>S({alpha:a*(1-k),hide:h0*(1-k)}),id))return}
    hide=nh;pat=np;rug.layout(hide,pat);S({t:0,cut:0,bord:0,shadow:0,alpha:1,hide:0});
    if(!await run(480,k=>S({hide:out(k),shadow:.3*out(k),scale:.94+.06*out(k)}),id))return;if(!await run(260,()=>{},id))return}
  else{S({alpha:1,scale:1});if(!await lift(id))return;S({hide:1,cut:0});if(!await run(180,()=>{},id))return;pat=np;rug.layout(hide,pat)}
  if(!await lay(id))return;rest();busy=false}
const said=$('#said');
$$('.pick input').forEach(i=>i.addEventListener('change',()=>{touched=true;const h=$('[name=hide]:checked').value,p=$('[name=pat]:checked').value;const n=x=>x.getAttribute('aria-label');said.textContent=n($('[name=hide]:checked'))+', '+n($('[name=pat]:checked')).toLowerCase();if(rug)change(h,p);
  if(innerWidth<861){const b=room.getBoundingClientRect();if(b.top<0||b.bottom>innerHeight)scrollTo({top:scrollY+b.top-8,behavior:still.matches?'auto':'smooth'})}}));

/* the light follows the pointer, so the hair catches it tile by tile */
let want=null,moving=false;const home=[.75,-.66];
async function light(){if(moving)return;moving=true;while(want&&!busy&&on){await tick();const s=rug.sun,d=[want[0]-s[0],want[1]-s[1]];if(Math.hypot(...d)<.004){want=null;break}s[0]+=d[0]*.14;s[1]+=d[1]*.14;const c=draw();if(c>60){rug.noLight=true;break}}moving=false}
room.addEventListener('pointermove',e=>{if(!ready||busy||rug.noLight||rug.crawl||still.matches||e.pointerType!=='mouse')return;const b=room.getBoundingClientRect(),a=((e.clientX-b.left)/b.width-.5)*2.6-.8;want=[Math.cos(a),Math.sin(a)];light()});
room.addEventListener('pointerleave',()=>{if(ready&&!busy&&!rug.noLight&&!rug.crawl){want=home.slice();light()}});

async function start(){try{rug=new BDRug.Rug(cv);await rug.load('dairy','assets/hide-dairy.webp')}catch(e){rug=null;return}
  const h=$('[name=hide]:checked').value,p=$('[name=pat]:checked').value;if(h!==hide){try{await rug.load(h,'assets/hide-'+h+'.webp')}catch(e){return}hide=h}pat=p;
  rug.layout(hide,pat);S({cut:1});fit();let c=draw();c=Math.min(c,draw());if(c>170){rug.q1=.5;fit();draw();if(draw()>170)rug.crawl=true;rest()}
  room.classList.add('live');ready=true;
  new IntersectionObserver(e=>{on=e[0].isIntersecting}).observe(room);
  new ResizeObserver(()=>{fit();if(!busy)draw()}).observe(room);
  if(!still.matches&&!rug.crawl)setTimeout(()=>{if(!touched&&on&&!document.hidden)change(hide,pat)},1100);
  ['brindle','caramel','black'].forEach((n,i)=>setTimeout(()=>rug.load(n,'assets/hide-'+n+'.webp').catch(()=>{}),2500+i*900))}
addEventListener('resize',()=>{if(!rug)frame()});
if(document.readyState==='complete')start();else addEventListener('load',start);
/* rug rack: panels hung on hinges, leafed through by drag, arrows or tap */
const D=JSON.parse($('#data').textContent),rack=$('#rack'),rail=$('.rail',rack),count=$('#count'),NM={};$$('[data-cat]').forEach(b=>NM[b.dataset.cat]=b.textContent);
let near=false,cat='natural-tiles',items=[],pos=0,goal=0,vel=0,spin=0,down=null,moved=0;
function build(from){rail.textContent='';items=D[cat].map((d,i)=>{const e=document.createElement('div');e.className='rug';const im=new Image();im.alt=d[3];im.decoding='async';im.draggable=false;e.append(im);rail.append(e);return{e,im,d,i}});goal=0;pos=from;vel=0;place();go(0)}
function place(){const W=rack.clientWidth,Hh=rack.clientHeight,ph=W<700,mw=Math.min(W*(ph?.80:.56),780),mh=Hh*.90;
  for(const it of items){const N=items.length,o=((it.i-pos+N/2)%N+N)%N-N/2,a=Math.abs(o),[,w,h]=it.d,k=Math.min(mw/w,mh/h,1);const cw=w*k,ch=h*k;if(it.k!==k){it.k=k;it.e.style.cssText+=`;width:${cw}px;height:${ch}px;margin:${-ch/2}px 0 0 ${-cw/2}px`}
    if(a>3.7||a>=N/2-.02&&N<6&&a>1.2){it.e.style.visibility='hidden';continue}it.e.style.visibility='';if(near&&!it.im.src)it.im.src='assets/rugs/'+it.d[0];
    const s=Math.sign(o),n=Math.min(a,1),f=Math.max(0,a-1),x=s*(n*(cw*.5*.42+mw*.5+(ph?-34:20))+f*(ph?44:W*.082)),sc=1-n*.06-f*.05;
    it.e.style.transform=`translate3d(${x.toFixed(1)}px,0,0) perspective(1500px) rotateY(${(s*n*62).toFixed(2)}deg) scale(${sc.toFixed(3)})`;it.e.style.zIndex=100-Math.round(a*10);it.e.style.opacity=Math.max(0,Math.min(1,(3.7-a)*2.5)).toFixed(2)}}
function label(){const N=items.length,n=((Math.round(goal)%N)+N)%N+1;count.textContent=NM[cat]+', '+n+' of '+items.length;rack.setAttribute('aria-label','Rug photos. '+items[n-1].d[3]+'. Use the left and right arrow keys.')}
const idx=()=>{const N=items.length;return((Math.round(goal)%N)+N)%N};
function go(i){goal=i;label();if(still.matches){pos=goal;place();return}if(!spin)spin=requestAnimationFrame(step)}
let last=0;function step(t){const dt=Math.min(.034,(t-(last||t-16))/1000);last=t;vel+=((goal-pos)*150-vel*23)*dt;pos+=vel*dt;if(Math.abs(goal-pos)<.002&&Math.abs(vel)<.02){pos=goal;vel=0;spin=0;last=0;place();return}place();spin=requestAnimationFrame(step)}
$$('[data-step]').forEach(b=>b.onclick=()=>go(Math.round(goal)+ +b.dataset.step));
rack.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();go(Math.round(goal)+k)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();open(idx())}});
rack.addEventListener('pointerdown',e=>{if(e.button)return;down={x:e.clientX,p:pos,t:performance.now()};moved=0;if(spin){cancelAnimationFrame(spin);spin=0;last=0;vel=0}rack.setPointerCapture(e.pointerId)});
rack.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-down.x;moved=Math.max(moved,Math.abs(dx));pos=down.p-dx/(rack.clientWidth*(rack.clientWidth<700?.52:.26));place()});
const drop=e=>{if(!down)return;const dx=e.clientX-down.x,q=performance.now()-down.t;const s=down;down=null;if(moved<7&&e.type==='pointerup'){const b=rack.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5;const cur=items[idx()],half=cur.d[1]*cur.k/b.width/2;pos=s.p;if(Math.abs(x)<half)open(idx());else go(Math.round(goal)+Math.sign(x)*(Math.abs(x)>.40?2:1));return}
  go(q<260&&Math.abs(dx)>24?Math.round(s.p)-Math.sign(dx):Math.round(pos))};
rack.addEventListener('pointerup',drop);rack.addEventListener('pointercancel',drop);
$$('[data-cat]').forEach(b=>b.onclick=()=>{if(b.dataset.cat===cat)return;$$('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',x===b));cat=b.dataset.cat;build(still.matches?0:-2.6)});
new ResizeObserver(()=>{items.forEach(i=>i.k=0);place()}).observe(rack);
build(0);
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){near=true;place();o.disconnect()}},{rootMargin:'600px'}).observe(rack);
/* large view */
const big=$('#big'),bi=$('img',big),bc=$('figcaption',big);let at=0;
function show(i){at=(i+items.length)%items.length;const d=items[at].d;bi.src='assets/rugs/'+d[0];bi.width=d[1];bi.height=d[2];bi.alt=d[3];bc.textContent=NM[cat]+', '+(at+1)+' of '+items.length}
function open(i){show(i);big.showModal()}
$('.x',big).onclick=()=>big.close();$$('[data-big]').forEach(b=>b.onclick=()=>show(at+ +b.dataset.big));
big.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k)show(at+k)});big.addEventListener('close',()=>{const N=items.length;let d=((at-idx())%N+N)%N;if(d>N/2)d-=N;go(Math.round(goal)+d);rack.focus({preventScroll:true})});
let sx=null;$('figure',big).addEventListener('pointerdown',e=>sx=e.clientX);$('figure',big).addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40)show(at-Math.sign(e.clientX-sx));sx=null});

/* the six patches are sewn together as they scroll into view */
const patch=$('.patch'),sew=$('.sew');let st=[];
function thread(){const b=patch.getBoundingClientRect(),L=[];const cell=$$('.patch article>*').map(e=>{const r=e.getBoundingClientRect();return{x:r.left-b.left,y:r.top-b.top,r:r.right-b.left,b:r.bottom-b.top}});
  const seen=new Set();for(const c of cell){if(c.b<b.height-4)L.push([c.x,c.b,c.r,c.b]);if(c.r<b.width-4)L.push([c.r,c.y,c.r,c.b])}
  let out='';st=[];for(const[x0,y0,x1,y1]of L){const key=[x0,y0,x1,y1].map(Math.round).join();if(seen.has(key))continue;seen.add(key);const len=Math.hypot(x1-x0,y1-y0),n=Math.floor(len/26),ux=(x1-x0)/len,uy=(y1-y0)/len,off=(len-(n-1)*26)/2;
    for(let i=0;i<n;i++){const x=x0+ux*(off+i*26),y=y0+uy*(off+i*26),d=5.5;out+=`<path pathLength="1" d="M${(x-d).toFixed(1)} ${(y-d).toFixed(1)}L${(x+d).toFixed(1)} ${(y+d).toFixed(1)}M${(x+d).toFixed(1)} ${(y-d).toFixed(1)}L${(x-d).toFixed(1)} ${(y+d).toFixed(1)}"/>`;st.push(y+x*.12)}}
  sew.innerHTML=out;sew.setAttribute('viewBox',`0 0 ${b.width} ${b.height}`);$$('path',sew).forEach((p,i)=>{p.t=st[i]});stitch()}
let sq=0;function stitch(){sq=0;const b=patch.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;const edge=still.matches?1e9:innerHeight*.80-b.top;for(const p of sew.children){const on=p.t<edge;if(p.on!==on){p.on=on;p.style.opacity=on?1:0}}}
addEventListener('scroll',()=>{if(!sq)sq=requestAnimationFrame(stitch)},{passive:true});new ResizeObserver(thread).observe(patch);

/* preview form: stores and sends nothing */
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#formsaid').textContent='This is a design preview. Please contact Bellaire Dynamik at (704) 779-3755.'});
window.__rug=()=>({rug,busy,ready,job});
})();
