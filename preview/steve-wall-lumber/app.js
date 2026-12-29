(()=>{'use strict';document.documentElement.classList.add('js');
/* The bench: every layer was rendered from one fixed camera, so a straight line across the board
   is a straight line on screen. The planed face is revealed exactly as far as the blade has travelled. */
let cx;
const $=s=>document.querySelector(s),cv=$('#bench'),cx0=cv.getContext('2d'),hero=$('#top'),stage=$('#stage'),grip=$('#grip'),cue=$('#cue'),live=$('#live');cx=cx0;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SIN=Math.sin(56*Math.PI/180),COS=Math.cos(56*Math.PI/180),LEN=2.1,TH=.22;
const WH=LEN*SIN+TH*COS+.2,CS=-(TH*COS)/2-.03,WW=1.6,KH=1.26,KS=.02,N=20,NP=12;
const WOOD={hardwood:{n:'Premier hardwoods',t:[.86,.64,.44]},pine:{n:'Pine',t:[1,.86,.62]},cedar:{n:'Cedar',t:[.93,.64,.54]},cypress:{n:'Cypress',t:[.94,.80,.52]},ply:{n:'Furniture plywood',t:null,ply:1}};
const IMG={};
const load=n=>IMG[n]||(IMG[n]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>{IMG[n].v=i;ok(i)});i.onerror=()=>{delete IMG[n];if(n==='pine-a')oldBrowser();no(n)};i.src='assets/'+n+'.avif'}));
const got=n=>IMG[n]&&IMG[n].v;
const tintC=new Map();
function tinted(name,w){            // one pale shaving sequence, stained to match each wood
  const im=got(name),t=WOOD[w].t;if(!im||!t)return im;const k=name+w;if(tintC.has(k))return tintC.get(k);
  const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='multiply';g.fillStyle=`rgb(${t.map(v=>Math.round(v*255))})`;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(im,0,0);
  if(tintC.size>50)tintC.delete(tintC.keys().next().value);tintC.set(k,c);return c}
let G={},wood='pine',pos=.3,cut=.3,swap=null,done=false,floor=[],fly=[],glint=-1,lift=0,raf=0,intro=false;
function size(){
  const h=hero.getBoundingClientRect(),s=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.round(h.width),ht=Math.round(h.height),wide=innerWidth>=1100;
  if(cv.width!==Math.round(w*d)||cv.height!==Math.round(ht*d)){cv.width=Math.round(w*d);cv.height=Math.round(ht*d)}
  const u=wide?Math.min(s.width*.695,ht*.66,640):Math.min(s.width/1.59,330);   // pixels per board width
  const x=wide?s.left-h.left+s.width*.446:s.width/2,near=wide?ht-Math.max(120,ht*.165):s.top-h.top+s.height-.35*u,far=near-(TH*COS+LEN*SIN)*u,top=wide?0:Math.max(far,s.top-h.top+12);
  const yOf=b=>near-TH*COS*u-(b+LEN/2)*SIN*u;                                   // b: distance along the board
  const y0=Math.max(yOf(LEN/2)+.05*u,top+(wide?.30:.23)*u),y1=yOf(-LEN/2)-.015*u;
  G={d,w,ht,u,x,near,top,far,y0,y1,wide,iy:near+ .5*WH*u-(TH*COS+LEN*SIN/2+CS)*u-0};
  G.iy=yOf(0)+CS*-1*u-WH*u/2;   // image top
  place();if(!wide)sawnEnd();ask()}
const ky=p=>G.y0+(G.y1-G.y0)*p;
function place(){
  const y=ky(pos),u=G.u,s=stage.getBoundingClientRect(),h=hero.getBoundingClientRect(),ox=G.x-(s.left-h.left),oy=y-(s.top-h.top),w=Math.min(1.56*u,s.width);
  grip.style.width=w+'px';grip.style.height=(WOOD[wood].ply?.34:.70)*u+'px';grip.style.transform=`translate(${Math.max(0,ox-w/2)}px,${oy-(WOOD[wood].ply?.24:.20)*u}px)`;
  cue.style.transform=`translate(${ox-cue.offsetWidth/2}px,${Math.min(oy+(WOOD[wood].ply?.2:.36)*u,G.near-(G.wide?100:52)-(s.top-h.top))}px)`;
  const v=Math.round(pos*100);grip.setAttribute('aria-valuenow',v);grip.setAttribute('aria-valuetext',done?WOOD[wood].n+', finished':v+'% of the board')}
function board(w,dx,dy,c,al){
  const a=got(w+'-a'),b=got(w+'-b'),u=G.u;if(!a||!b||!got('knife')&&!WOOD[w].ply)return;const W=WW*u,H=WH*u,X=G.x-W/2+dx,Y=G.iy+dy;
  const main=cx;if(!G.wide){if(sc.width!==cv.width||sc.height!==cv.height){sc.width=cv.width;sc.height=cv.height}cx=sc.getContext('2d');cx.setTransform(G.d,0,0,G.d,0,0);cx.clearRect(0,0,G.w,G.ht);cx.imageSmoothingQuality='high'}
  cx.save();cx.globalAlpha=al;
  const line=c==null?-1e4:ky(c)+dy;
  if(line<Y+H&&!(c>=1&&b)){cx.save();cx.beginPath();cx.rect(0,Math.max(line,-10),G.w,G.ht*2);cx.clip();cx.drawImage(a,X,Y,W,H);cx.restore()}
  if(b&&line>Y){cx.save();cx.beginPath();
    if(c>=1)cx.rect(0,-10,G.w,G.ht*2);else{cx.rect(0,-10,G.w,line+10)}cx.clip();cx.drawImage(b,X,Y,W,H);
    if(c<1){const g=cx.createLinearGradient(0,line-.05*u,0,line);g.addColorStop(0,'rgba(255,240,214,0)');g.addColorStop(1,'rgba(255,240,214,.22)');cx.fillStyle=g;cx.fillRect(G.x-.5*u+dx,line-.05*u,u,.05*u)}
    if(glint>=0&&glint<=1){const gy=Y+H*(glint*1.3-.15),g=cx.createLinearGradient(0,gy-.28*u,0,gy+.28*u);g.addColorStop(0,'rgba(255,246,226,0)');g.addColorStop(.5,'rgba(255,246,226,.34)');g.addColorStop(1,'rgba(255,246,226,0)');cx.globalCompositeOperation='soft-light';cx.fillStyle=g;const t=G.near-TH*COS*u;cx.fillRect(G.x-.5*u+dx,Math.max(G.top,G.far),u,t-Math.max(G.top,G.far));cx.fillRect(G.x-.5*u+dx,Math.max(G.top,G.far),u,t-Math.max(G.top,G.far))}
    cx.restore()}
  if(c>0&&c<1){const g=cx.createLinearGradient(0,line,0,line+.022*u);g.addColorStop(0,'rgba(30,14,4,.0)');g.addColorStop(.4,'rgba(30,14,4,.42)');g.addColorStop(1,'rgba(30,14,4,0)');cx.fillStyle=g;cx.fillRect(G.x-.498*u+dx,line,.996*u,.022*u)}
  cx.restore();
  if(!G.wide){cx.globalCompositeOperation='destination-in';cx.drawImage(mk,0,dy,G.w,G.ht);cx.globalCompositeOperation='source-over';cx=main;cx.drawImage(sc,0,0,G.w,G.ht);
    cx.save();cx.translate(0,dy);cx.strokeStyle='rgba(58,28,8,.55)';cx.lineWidth=1.4;cx.stroke(G.end);cx.restore()}}
const sc=document.createElement('canvas'),mk=document.createElement('canvas');
function sawnEnd(){              // the far end of the short board: a slightly ragged cut, with the floor shadow fading in beside it
  const {d,w,ht,u,x,top}=G,l=x-.5*u,r=x+.5*u;mk.width=Math.round(w*d);mk.height=Math.round(ht*d);const g=mk.getContext('2d');g.setTransform(d,0,0,d,0,0);
  const e=new Path2D();let y=0;for(let i=0;i<=90;i++){const n=Math.sin(i*12.9898)*43758.5453,q=(n-Math.floor(n))-.5;y=top+.5*Math.sin(i*.21+1)+q*(i%9===0?2:.8);i?e.lineTo(l+(r-l)*i/90,y):e.moveTo(l,y)}G.end=e;
  const f=g.createLinearGradient(0,top-2,0,top+.5*u);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'#000');g.fillStyle=f;g.fillRect(0,top-2,w,ht);
  const p=new Path2D(e);p.lineTo(r,ht);p.lineTo(l,ht);p.closePath();g.fillStyle='#000';g.fill(p)}
function curl(o){const im=tinted('loose'+o.k,o.w);if(!im)return;const w=o.s*G.u,h=w*im.height/im.width;cx.save();cx.translate(o.x,o.y);
  const z=o.z||0;cx.save();cx.globalAlpha=1-Math.min(z/(1.2*G.u),.75);cx.translate(.05*G.u+z*.35,h*.22+z*.12);cx.rotate(o.r);cx.scale(1,.42);const sg=cx.createRadialGradient(0,0,w*.05,0,0,w*.52);sg.addColorStop(0,'rgba(42,3,5,.62)');sg.addColorStop(.55,'rgba(42,3,5,.26)');sg.addColorStop(1,'rgba(42,3,5,0)');cx.fillStyle=sg;cx.fillRect(-w,-w,w*2,w*2);cx.restore();
  cx.translate(0,-z);cx.rotate(o.r);cx.scale(o.f||1,1);cx.drawImage(im,-w/2,-h/2,w,h);cx.restore()}
function draw(){
  const u=G.u;cx.setTransform(G.d,0,0,G.d,0,0);cx.clearRect(0,0,G.w,G.ht);cx.imageSmoothingQuality='high';
  if(old){const w=1.7*u,h=w*old.height/old.width;cx.drawImage(old,G.x-w/2,G.near+.3*u-h,w,h);return}
  const by=swap?-(G.ht*1.05)*(1-swap.e):0,y=ky(pos)+by,W=WW*u,H=KH*u,X=G.x-W/2,Y=y-H/2-KS*u,ply=WOOD[wood].ply,ready=got(wood+'-a')&&got(wood+'-b'),k=!ply&&ready&&got('knife');
  if(k&&got('kshf'))cx.drawImage(got('kshf'),G.x-1.2*u,y+.10*u-u,2.4*u,2*u);     // shadow on the floor, under everything
  for(const o of floor)curl(pt(o));
  if(swap){const e=swap.e;board(swap.from,0,G.ht*e*1.05,swap.cut,1);board(wood,0,by,cut,1)}else board(wood,0,0,cut,1);
  const fc=Math.max(1,Math.min(N,Math.round(1+(N-1)*cut))),fp=Math.max(1,Math.min(NP,Math.round(1+(NP-1)*Math.min(1,cut*1.02)))),cutting=cut>.02&&!done;
  // shadows on the board stop at its edges
  cx.save();cx.beginPath();const t0=(G.wide?-20:G.top+3)+by;cx.rect(G.x-.5*u,t0,u,G.near-TH*COS*u+by-t0);cx.clip();
  if(k&&got('kshb'))cx.drawImage(got('kshb'),X,Y,W,H);
  if(cutting){const q=got((ply?'peelS'+fp:'curlS'+fc));if(q)cx.drawImage(q,X,Y,W,H)}
  cx.restore();
  if(ply){const im=got('peel'+fp);if(im&&!done)cx.drawImage(im,X,Y,W,H);else if(im&&lift<1){cx.save();cx.globalAlpha=1-lift;cx.drawImage(im,X,Y+lift*.5*u,W,H);cx.restore()}}
  else if(k){cx.drawImage(k,X,Y,W,H);if(cutting){const im=tinted('curl'+fc,wood);if(im)cx.drawImage(im,X,Y,W,H)}}
  for(const o of fly)curl(o)}
const pt=o=>({...o,x:G.x+o.px*G.u,y:G.near+o.py*G.u});
const ask=()=>{if(!raf)raf=requestAnimationFrame(tick)};
let tw=[];const ease=t=>1-Math.pow(1-t,4),io=t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2;
function go(ms,fn,end,e=ease){if(still){fn(1);end&&end();ask();return}tw.push({t0:performance.now(),ms,fn,end,e});ask()}
function tick(now){raf=0;for(const t of tw.slice()){const k=Math.min(1,Math.max(0,(now-t.t0)/t.ms));t.fn(t.e(k));if(k>=1){tw.splice(tw.indexOf(t),1);t.end&&t.end()}}
  draw();if(tw.length)ask()}
function set(p){if(done||swap)return;pos=Math.max(0,Math.min(1,p));if(pos>cut)cut=pos;place();ask();if(cut>=.985)finish()}
/* the pass ends: shavings drop off the blade and stay on the floor, in the colour of the wood they came from */
const REST=[[-.52,.06,-.22],[.10,.115,.12],[.56,.045,.38],[-.20,.14,.3],[.36,.13,-.18],[-.70,-.07,.9],[.72,-.10,-.7],[-.02,.05,-.05]];let ri=2;
function finish(){
  done=true;cut=1;pos=1;cue.classList.add('off');const w=wood;live.textContent=WOOD[w].ply?'The face veneer is off.':WOOD[w].n+' board planed.';
  if(!WOOD[w].ply)[0,1,2,1].forEach((k,i)=>{const[rx,ry,rr]=REST[ri++%REST.length],o={k,w,s:[.62,.5,.42,.44][i],f:i%2?-1:1,px:rx,py:ry,r:rr},sx=G.x+(-.33+i*.22)*G.u,sy=G.y1+.08*G.u,f={...o,x:sx,y:sy,z:0};fly.push(f);
    const spin=(i%2?1:-1)*(1.2+i*.4);go(620+i*70,t=>{const q=pt(o);f.x=sx+(q.x-sx)*t;f.y=sy+(q.y-sy)*t;f.z=Math.sin(Math.PI*Math.min(1,t))*(.20+.05*i)*G.u;f.r=o.r+spin*(1-t)},()=>{fly.splice(fly.indexOf(f),1);floor.push(o);if(floor.length>8)floor.shift()},t=>t*(1.35-.35*t))});
  else go(520,t=>{lift=t});
  go(1500,t=>{glint=t},()=>{glint=-1},t=>t);
  setTimeout(()=>{if(done&&wood===w)go(900,t=>{pos=1-t;place()},null,io)},still?0:520)}
let old=null;
function oldBrowser(){           // no AVIF support: show one still picture of the bench instead of the moving parts
  if(old)return;const i=new Image();i.onload=()=>{old=i;cue.hidden=grip.hidden=true;document.querySelector('.rack').hidden=true;document.documentElement.classList.add('still');size()};i.src='assets/bench-still.webp'}
let next=null;
async function choose(w){
  if(swap){next=w;document.querySelectorAll('.rack button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===w));return}
  if((w===wood&&cut<.05&&!done))return;const need=[w+'-a',w+'-b'].concat(WOOD[w].ply?Array.from({length:NP},(_,i)=>'peel'+(i+1)).concat(Array.from({length:NP},(_,i)=>'peelS'+(i+1))):['knife']);pick=w;
  document.querySelectorAll('.rack button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===w));
  try{await Promise.all(need.map(load))}catch(e){return}
  if(pick!==w)return;if(swap){next=w;return}const from=wood,c=cut;intro=false;tw=[];fly=[];glint=-1;swap={from,cut:c,e:0};wood=w;done=false;lift=0;cut=0;pos=0;place();live.textContent=WOOD[w].n;
  go(760,t=>{swap.e=t},()=>{swap=null;place();const q=next;next=null;if(q&&q!==wood){choose(q);return}show();go(700,t=>{if(!hold){pos=.16*t;cut=Math.max(cut,pos);place()}},null,io)},io)}
let pick='pine',hold=false;
const show=()=>cue.classList.remove('off');
grip.addEventListener('pointerdown',e=>{if(swap||e.button)return;if(done){choose(wood);return}hold=true;intro=false;tw=tw.filter(t=>t.keep);grip.setPointerCapture(e.pointerId);grip._o=e.clientY-ky(pos);cue.classList.add('off');e.preventDefault()});
grip.addEventListener('pointermove',e=>{if(hold)set((e.clientY-grip._o-G.y0)/(G.y1-G.y0))});
const up=()=>{hold=false};grip.addEventListener('pointerup',up);grip.addEventListener('pointercancel',up);
grip.addEventListener('keydown',e=>{const s={ArrowDown:.05,ArrowRight:.05,ArrowUp:-.05,ArrowLeft:-.05,PageDown:.2,PageUp:-.2}[e.key];if(s){e.preventDefault();cue.classList.add('off');tw=tw.filter(t=>t.keep);if(done&&s>0){if(!e.repeat)choose(wood)}else set(pos+s)}else if(e.key==='End'){e.preventDefault();set(1)}else if(e.key==='Home'){e.preventDefault();set(0)}});
document.querySelectorAll('.rack button').forEach(b=>{b.querySelector('i').style.backgroundImage=`url(assets/chip-${b.dataset.w}.webp)`;b.addEventListener('click',()=>choose(b.dataset.w));b.addEventListener('pointerenter',()=>{load(b.dataset.w+'-a').catch(()=>{});load(b.dataset.w+'-b').catch(()=>{})})});
document.addEventListener('click',e=>{const a=e.target.closest('[data-stay]');if(a)e.preventDefault();const q=e.target.closest('[data-wood]');if(q&&!old)choose(q.dataset.wood)});
const mb=$('.menu'),nv=$('#nav'),mn=o=>{nv.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};mb.addEventListener('click',()=>mn(!nv.classList.contains('open')));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nv.classList.contains('open')){mn(false);mb.focus()}});document.addEventListener('click',e=>{if(!e.target.closest('.menu'))mn(false)});
floor=[{k:0,w:'pine',s:.60,f:1,px:-.50,py:.075,r:-.2},{k:1,w:'pine',s:.46,f:-1,px:.30,py:.12,r:.16}];
addEventListener('resize',size);if(window.ResizeObserver)new ResizeObserver(size).observe(hero);
size();
const START=.30,REACH=.47;pos=cut=still?REACH:START;place();
['pine-a','pine-b','knife','kshb','kshf','loose0','loose1','loose2','curl8','curl10','curlS8','curlS10'].forEach(n=>load(n).then(ask,()=>{}));
Promise.all(['pine-a','pine-b','knife'].map(load)).then(()=>{show();ask();return Promise.all(Array.from({length:N},(_,i)=>load('curl'+(i+1))).concat(Array.from({length:N},(_,i)=>load('curlS'+(i+1)))))}).then(()=>{place();if(!hold&&wood==='pine'&&!swap&&pos<=START)go(1500,t=>{if(!hold){pos=START+(REACH-START)*t;cut=Math.max(cut,pos);place()}},null,io)}).catch(()=>ask());

/* the tree grows a ring at a time as the story is read: the wood stays still and the bark moves outward */
{const el=$('#log'),g=el.getContext('2d'),sec=$('#years'),R={"cx":0.46499999999999997,"cy":0.522,"r":[0.4132,0.4142,0.4138,0.4119,0.409,0.406,0.4036,0.4022,0.4018,0.4018,0.4014,0.4002,0.398,0.3951,0.3922,0.3899,0.3885,0.3879,0.3878,0.3878,0.3879,0.3882,0.3892,0.391,0.3938,0.3971,0.4002,0.4023,0.4029,0.4021,0.4005,0.3989,0.3981,0.3984,0.3997,0.4015,0.403,0.4039,0.4041,0.404,0.4039,0.4044,0.4055,0.4069,0.4083,0.4094,0.4101,0.411,0.4124,0.4148,0.4181,0.4219,0.4252,0.4273,0.4279,0.4271,0.4255,0.4241,0.4235,0.4241,0.4257,0.4278,0.4298,0.4314,0.4326,0.4338,0.4353,0.4372,0.4394,0.4413,0.4426,0.4429,0.4425,0.4419,0.4416,0.4421,0.4433,0.4445,0.445,0.444,0.4412,0.4369,0.4318,0.4268,0.4225,0.4192,0.4167,0.4147,0.4127,0.4106,0.4087,0.4072,0.4064,0.4064,0.4067,0.4068,0.4061,0.4047,0.4027,0.401,0.4001,0.4005,0.402,0.4041,0.4058,0.4066,0.4061,0.4046,0.4028,0.4014,0.4007,0.401,0.4018,0.4029,0.4038,0.4046,0.4055,0.4069,0.4089,0.4112]};let wood,bark,v=still?1:.1,goal=v,r2=0,st;
const im=(n,f)=>{const i=new Image();i.onload=()=>{f(i);want()};i.onerror=()=>{const j=new Image();j.onload=()=>{st=j;want()};j.src='assets/log-still.webp'};i.src='assets/'+n+'.avif'};
const want=()=>{if(!r2)r2=requestAnimationFrame(step)};
function aim(){const b=sec.getBoundingClientRect(),c=el.getBoundingClientRect(),h=innerHeight,wide=innerWidth>819;goal=still?1:Math.max(.1,Math.min(1,.1+.9*(wide?(h*.55-b.top)/Math.max(1,b.height-h*.95):(h*.92-c.top)/(h*.72))));if(b.top<h&&b.bottom>0)want()}
function step(){r2=0;const D=Math.min(devicePixelRatio||1,2),w=el.clientWidth,h=el.clientHeight;if(el.width!==Math.round(w*D)||el.height!==Math.round(h*D)){el.width=Math.round(w*D);el.height=Math.round(h*D)}
  v+=(goal-v)*.14;if(Math.abs(goal-v)<.0015)v=goal;const wide=innerWidth>819,s=wide?Math.min(w*1.36,h*1.1):Math.min(w*1.04,h*1.04),cx=wide?w*.96-s*.45:w*.5,cy=h*.5;
  g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,w,h);g.imageSmoothingQuality='high';
  if(st){g.drawImage(st,cx-s/2,cy-s/2,s,s);return}
  if(!wood||!bark)return;const ox=cx+(R.cx-.5)*s,oy=cy+(R.cy-.5)*s;
  g.save();g.translate(ox,oy);g.scale(v,v);g.translate(-R.cx*s,-R.cy*s);g.filter='none';g.restore();
  g.save();const sh=g.createRadialGradient(ox+.022*s*v,oy+.034*s*v,.38*s*v,ox+.022*s*v,oy+.034*s*v,.475*s*v);sh.addColorStop(0,'rgba(40,20,8,.55)');sh.addColorStop(1,'rgba(40,20,8,0)');g.fillStyle=sh;g.fillRect(0,0,w,h);g.restore();
  g.save();g.beginPath();R.r.forEach((q,i)=>{const t=i/R.r.length*6.283185,a=q*1.004*s*v;g.lineTo(ox+Math.cos(t)*a,oy+Math.sin(t)*a)});g.closePath();g.clip();g.drawImage(wood,cx-s/2,cy-s/2,s,s);g.restore();
  g.save();g.translate(ox,oy);g.scale(v,v);g.drawImage(bark,-R.cx*s,-R.cy*s,s,s);g.restore();
  if(v!==goal)want()}
addEventListener('scroll',aim,{passive:true});addEventListener('resize',()=>{aim();want()});
const io2=new IntersectionObserver(e=>{if(e[0].isIntersecting){io2.disconnect();im('log',i=>wood=i);im('bark',i=>bark=i);aim()}},{rootMargin:'900px'});io2.observe(el);
const sg=$('.sign');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){sg.classList.add('on');o.disconnect()}},{threshold:.8}).observe(sg)}
})();
