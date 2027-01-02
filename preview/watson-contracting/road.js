// The road: 64 rendered steps. Far ahead still shows "before", behind is "after", and a small cut-out holds the work between them.
(()=>{const $=i=>document.getElementById(i),sc=$('scene'),cv=$('cv'),grab=$('grab'),S=window.STEPS,calm=matchMedia('(prefers-reduced-motion:reduce)');
let x,K,M,img={},ok=[],cache=new Map,p=1,to=1,tw=null,vis=true,dirty=true,W,H,box={s:1,x:0,y:0},base=0,gen=0,frames=0;
try{x=cv.getContext('2d')}catch(e){}if(!x||!S||/[?&]flat/.test(location.search))return;
const url=n=>`assets/r/${K}-${n}.webp`,two=n=>String(n).padStart(2,'0');
const load=n=>new Promise((y,f)=>{const g=new Image;g.onload=()=>(g.decode?g.decode().catch(()=>{}):Promise.resolve()).then(()=>y(img[n]=g));g.onerror=f;g.src=url(n)});
const layer=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function compose(i){ // one whole step, kept for a moment because neighbours are blended
  if(i<=0)return img.before;if(i>=63)return img.after;let c=cache.get(i);if(c){cache.delete(i);cache.set(i,c);return c}
  c=cache.size>=5?cache.values().next().value:null;if(c)cache.delete(cache.keys().next().value);else c=layer(W,H);
  const g=c.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(img['m'+two(i)],0,0,W,H);g.globalCompositeOperation='source-in';g.drawImage(img.before,0,0,W,H);g.globalCompositeOperation='destination-over';g.drawImage(img.after,0,0,W,H);g.globalCompositeOperation='source-over';const b=M.b[i-1],f=W/M.w;g.drawImage(img[two(i)],b[0]*f,b[1]*f,b[2]*f,b[3]*f);cache.set(i,c);return c}
const has=i=>i<=0||i>=63||ok[i];
function pair(t){let a=Math.floor(t),b=Math.ceil(t);while(!has(a))a--;while(!has(b))b++;return[a,b,b>a?(t-a)/(b-a):0]}
function fit(){const r=sc.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),k=innerWidth/innerHeight<=1?'tall':'wide';if(!r.width)return;
  box.s=Math.max(r.width/S[k].w,r.height/S[k].h);box.x=(r.width-S[k].w*box.s)/2;const hd=document.querySelector('h1').getBoundingClientRect().bottom-r.top,rg=(k==='tall'?525:150)*box.s;box.y=Math.min(0,Math.max(r.height-S[k].h*box.s,hd-rg)); // keep the ridge under the headline
  $('still').style.objectPosition=`50% ${S[k].h*box.s-r.height>1?100*box.y/(r.height-S[k].h*box.s):0}%`;
  cv.width=Math.min(r.width*d,S[k].w*r.width/(S[k].w*box.s)*1.0001)|0;cv.height=cv.width*r.height/r.width|0;dirty=true;if(k!==K){K=k;M=S[k];W=M.w;H=M.h;start()}}
async function start(){const me=++gen;img={};ok=[];cache.clear();base=0;cv.classList.remove('on');
  try{await Promise.all([load('after'),load('before')])}catch(e){return}if(me!==gen)return;base=1;dirty=true;grab.hidden=false;$('bar').classList.remove('idle');
  const order=[];for(const s of[16,8,4,2,1])for(let i=s;i<63;i+=s)if(!order.includes(i)&&M.b[i-1])order.push(i);
  let n=0;const next=async()=>{while(n<order.length&&me===gen){const i=order[n++];try{await Promise.all([load(two(i)),load('m'+two(i))]);if(me===gen){ok[i]=1;dirty=true}}catch(e){}}};await Promise.all([next(),next(),next(),next()]);if(me===gen)sc.dataset.ready=1}
const U2P=u=>{const w=M.u;let i=0;while(i<62&&w[i+1]<u)i++;const d=w[i+1]-w[i];return Math.min(1,(i+(d>0?Math.max(0,Math.min(1,(u-w[i])/d)):0))/63)},P2U=v=>{const w=M.u,t=Math.max(0,Math.min(63,v*63)),i=Math.min(62,Math.floor(t));return w[i]+(w[i+1]-w[i])*(t-i)};
function at(t){const q=M.path,i=Math.min(q.length-2,Math.max(0,Math.floor(t*(q.length-1)))),f=t*(q.length-1)-i;return[q[i][0]+(q[i+1][0]-q[i][0])*f,q[i][1]+(q[i+1][1]-q[i][1])*f]}
const names=['First trees','Commercial Site Development','Highway Construction','Storm Drainage','Public Utilities','Asphalt Paving','Finished road'],stops=[...document.querySelectorAll('#stops li')],P=stops.map(l=>+l.firstChild.dataset.p);
function label(){let i=-1;const s=U2P(p);if(s>.02&&p<.99)P.forEach((v,k)=>{if(s>v-.02)i=k});stops.forEach((l,k)=>{l.classList.toggle('on',k===i);l.firstChild.setAttribute('aria-pressed',k===i)});grab.setAttribute('aria-valuenow',Math.round(p*100));grab.setAttribute('aria-valuetext',p<=.02?names[0]:p>=.99?names[6]:names[i+1]||names[0])}
function draw(){frames++;const s=U2P(p),[a,b,f]=pair(s*63),w=cv.width,h=cv.height,k=w/sc.clientWidth,put=c=>x.drawImage(c,box.x*k,box.y*k,M.w*box.s*k,M.h*box.s*k);x.globalAlpha=1;put(compose(a));if(f>.01){x.globalAlpha=f;put(compose(b));x.globalAlpha=1}
  cv.classList.add('on');const q=at(s),r=sc.clientWidth,X=Math.max(8,Math.min(r-90,box.x+q[0]*box.s)),Y=Math.max(30,Math.min(sc.clientHeight-34,box.y+q[1]*box.s)),G=Math.min(r-34,X+(r<620?92:150));grab.style.transform=`translate(${G}px,${Y}px)`;grab.style.setProperty('--l',G-X-22+'px');label()}
function tick(t){if(vis&&base){if(tw){const e=Math.min(1,(t-tw.t)/tw.d),z=tw.lin?e:e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;p=tw.a+(tw.b-tw.a)*z;dirty=true;if(e>=1){tw=null;play.textContent='Build it from the first tree'}}else if(drag&&Math.abs(to-p)>.0004){p+=(to-p)*.35;dirty=true}if(dirty){dirty=false;draw()}}requestAnimationFrame(tick)}
function go(b,d,lin){sc.classList.add('used');if(calm.matches||!d){tw=null;p=to=b;dirty=true;return}tw={a:p,b,t:performance.now(),d,lin};to=b}
const play=$('play');play.onclick=()=>{if(!base)return;if(tw&&tw.lin){tw=null;to=p;play.textContent='Build it from the first tree';return}if(calm.matches){go(p>=.97?0:Math.min(1,(P.map(P2U).find(v=>v>p+.01)||1)));return}p=0;go(1,11000,true);play.textContent='Pause'};
stops.forEach((l,i)=>l.firstChild.onclick=()=>{if(base){const v=P2U(P[i]);go(v,700+1600*Math.abs(v-p))}});
let drag=null;const top=e=>e.clientY-sc.getBoundingClientRect().top;
// the handle follows height only: the road bends, but it always climbs, so each height is one place on it
const ends=()=>{const q=M.path,t=box.y+q[q.length-1][1]*box.s,b=box.y+q[0][1]*box.s;return[t,b,Math.max(t+60,Math.min(b,sc.clientHeight-34),innerHeight*.86-sc.getBoundingClientRect().top-scrollY)]}; // top and bottom of the road, and where a full pull ends: always on screen, and with room for a finger on phones
const toY=u=>{const[t,b,v]=ends();return t+(box.y+at(U2P(u))[1]*box.s-t)*(v-t)/(b-t)};
function fromY(Y){const[t,b,v]=ends(),y=(t+(Y-t)*(b-t)/(v-t)-box.y)/box.s,q=M.path,n=q.length-1;if(y>=q[0][1])return 0;if(y<=q[n][1])return 1;let i=0;while(q[i+1][1]>y)i++;return P2U((i+(q[i][1]-y)/(q[i][1]-q[i+1][1]))/n)}
function down(e){if(e.button||!base)return;tw=null;play.textContent='Build it from the first tree';to=p;drag={id:e.pointerId,x:e.clientX,y:e.clientY,p,g:e.currentTarget===grab};if(drag.g)drag.o=toY(p)-top(e);e.currentTarget.setPointerCapture(e.pointerId);sc.classList.add('drag')}
function move(e){if(!drag||e.pointerId!==drag.id)return;if(drag.g)to=fromY(top(e)+drag.o);else{const dx=e.clientX-drag.x,dy=drag.y-e.clientY;to=Math.max(0,Math.min(1,drag.p+(dx+(e.pointerType==='touch'?0:dy*1.6))/(sc.clientWidth*.75)))}if(Math.abs(to-drag.p)>.02)sc.classList.add('used');if(calm.matches){p=to;dirty=true}}
function up(e){if(drag&&e.pointerId===drag.id){drag=null;p=to;dirty=true;sc.classList.remove('drag')}}
for(const el of[cv,grab]){el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
grab.addEventListener('keydown',e=>{const k={ArrowUp:.03,ArrowRight:.03,ArrowDown:-.03,ArrowLeft:-.03,PageUp:.1,PageDown:-.1}[e.key];if(k){e.preventDefault();go(Math.max(0,Math.min(1,to+k)),220)}else if(e.key==='Home'){e.preventDefault();go(0,1500)}else if(e.key==='End'){e.preventDefault();go(1,1500)}});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;dirty=true}).observe(sc);new ResizeObserver(fit).observe(sc);addEventListener('resize',fit);fit();requestAnimationFrame(tick);
window.__road={get p(){return U2P(p)},get u(){return p},set(v){sc.classList.add('used');tw=null;p=to=P2U(v);dirty=true},ready:()=>sc.dataset.ready==='1',get frames(){return frames}}})();
