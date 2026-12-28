(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('click',e=>{if(e.target.closest('[data-still]'))e.preventDefault()});
const f=$('#f');if(f)f.addEventListener('submit',e=>{e.preventDefault();$('#said').textContent='This is a preview, so nothing was sent.'});
const shop=$('#shop'),cv=$('#cv'),cx=cv.getContext('2d'),hero=$('#hero'),dia=$('#dia'),val=$('#val'),word=$('#run span'),scale=$('#scale');
// every size on the slider is its own picture; the other two heads have fewer
const Z=[3,4,5,6,7,8,10,12,14,16,18,20,22,24,26,30,34,40,46,52,60,68,76,84,92,102],Y=[3,5,8,12,18,26,40,60,84,102];
const HOME=26,sizes=k=>k?Y:Z,feeds=k=>k?14:40,lay=()=>matchMedia('(max-width:760px),(max-width:1000px) and (orientation:portrait)').matches?'m':'d',pad=n=>String(n).padStart(2,'0');
let L=lay(),kind=0,feed=0,at=14,to=14,anim=null,raf=0,last=0,seen=true,ready=false,sets={};
// load: first, last, then the gaps, so there is always a near frame
const order=n=>{const o=[],s=new Set(),add=i=>{if(i>=0&&i<n&&!s.has(i)){s.add(i);o.push(i)}};add(0);add(n-1);for(let g=n>>1;g>=1;g>>=1)for(let i=0;i<n;i+=g)add(i);return o};
function load(k){const id=L+k;if(sets[id])return sets[id];const S=sets[id]={f:[],s:[],n:0,all:feeds(k)+sizes(k).length};const jobs=[...order(feeds(k)).map(i=>['f',i]),...order(sizes(k).length).map(i=>['s',i])];let live=0;
 const next=()=>{while(live<8&&jobs.length){const [t,i]=jobs.shift(),im=new Image();live++;im.decoding='async';const end=ok=>{live--;if(ok){S[t][i]=im;S.n++;if(id===L+kind)kick()}else if(!S.n&&live===0&&!S.bad){S.bad=true;if(k===0)plain()}next()};im.onload=()=>(im.decode?im.decode():Promise.resolve()).then(()=>end(true),()=>end(true));im.onerror=()=>end(false);im.src=`assets/${id}/${t}${pad(i)}.avif`}};next();return S}
const plain=()=>{hero.classList.add('plain')};
const near=(a,i)=>{if(a[i])return i;for(let d=1;d<99;d++){if(a[i-d])return i-d;if(a[i+d])return i+d}return -1};
let W=0,H=0;function fit(){const d=Math.min(devicePixelRatio||1,L==='m'?2:1.5);W=cv.width=Math.round(shop.clientWidth*d);H=cv.height=Math.round(shop.clientHeight*d);if(lay()!==L){L=lay();load(kind)}kick()}
const put=(im,a)=>{const w=im.naturalWidth,h=im.naturalHeight,m=L==='m',css=shop.clientHeight,q=H/css;let k=Math.max(W/w,H/h),x=(W-w*k)*(m?.5:1),y=(H-h*k)*(m?.42:.6);
 const tight=css/shop.clientWidth/1.74;if(m&&tight<1){k=W/w*Math.max(.6,tight);x=W-w*k;y=Math.min(0,106*q-.205*h*k)}
 cx.globalAlpha=a;if(x>0)cx.drawImage(im,0,0,2,h,0,y,x+2,h*k);cx.drawImage(im,x,y,w*k,h*k)};
function draw(){const S=sets[L+kind];if(!S)return;const home=sizes(kind).indexOf(HOME);let a,x;if(Math.abs(at-home)<.01){a=S.f;x=feed*(feeds(kind)-1)}else{a=S.s;x=at}
 const lo=Math.floor(x),m=x-lo,i=near(a,lo),j=near(a,Math.min(a.length-1,lo+1));if(i<0)return;put(a[i],1);if(m>.02&&j>=0&&j!==i)put(a[j],m);cx.globalAlpha=1;if(!ready){ready=true;shop.classList.add('live')}}
const ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2,kick=()=>{if(!raf&&seen)raf=requestAnimationFrame(tick)};
function tick(t){raf=0;const dt=Math.min(60,t-(last||t));last=t;let more=false;
 if(at!==to){const d=to-at,s=dt/1000*(6+Math.abs(d)*5);at=calm||Math.abs(d)<=s?to:at+Math.sign(d)*s;more=true;if(at===to&&to===sizes(kind).indexOf(HOME))feed=feed}
 else if(anim){anim.t+=dt;const q=Math.min(1,anim.t/anim.ms);feed=anim.a+(anim.b-anim.a)*ease(q);if(q<1)more=true;else{const g=anim.then;anim=null;if(g){g();more=true}}}
 draw();if(more)kick();else last=0}
const go=(b,ms,then)=>{if(calm){feed=b;anim=null;then&&then()}else anim={a:feed,b,ms:Math.max(160,ms*Math.abs(b-feed)),t:0,then};last=0;kick()};
function say(){const D=sizes(kind)[to];val.textContent=D+"''";dia.setAttribute('aria-valuetext',D+' inches');dia.style.setProperty('--f',to/(sizes(kind).length-1)*100+'%');scale.hidden=D<(L==='m'?76:60)}
dia.addEventListener('input',()=>{to=+dia.value;const h=sizes(kind).indexOf(HOME);if(to!==h||at!==h){feed=1;anim=null}say();kick()});
document.querySelectorAll('[name=k]').forEach(i=>i.addEventListener('change',()=>{const k=+i.value,D=sizes(kind)[to];load(k);
 const swap=()=>{kind=k;const z=sizes(k);let b=0;z.forEach((v,n)=>{if(Math.abs(Math.log(v/D))<Math.abs(Math.log(z[b]/D)))b=n});dia.max=z.length-1;at=to=b;dia.value=b;say();kick()};
 if(D===HOME)go(0,600,()=>{swap();setTimeout(()=>{if(kind===k&&!anim&&!hold&&feed===0)go(1,3200)},900)});else swap()}));
const run=()=>{const h=sizes(kind).indexOf(HOME);if(to!==h){to=h;dia.value=h;feed=1;say()}anim=null;const w=()=>{if(at!==to){setTimeout(w,40);kick();return}if(feed>.5)go(0,500,()=>go(1,3200));else go(1,3200)};w()};
$('#run').addEventListener('click',run);
let hold=null;cv.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button||to!==sizes(kind).indexOf(HOME)||at!==to)return;hold={x:e.clientX,f:feed};anim=null;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!hold||!e.isPrimary)return;feed=Math.max(0,Math.min(1,hold.f+(e.clientX-hold.x)/(shop.clientWidth*.6)));kick()});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{hold=null});
say();const S=load(0);new ResizeObserver(fit).observe(shop);new IntersectionObserver(e=>{seen=e[0].isIntersecting;last=0;if(seen)kick()}).observe(shop);
// start once the strip frames are in; never fight someone already using it
let t0=performance.now();(function wait(){const n=S.f.filter(Boolean).length;if(S.bad)return;if(n>=40||(n>=11&&performance.now()-t0>4000)){if(calm){feed=1;kick()}else setTimeout(()=>{if(!anim&&!hold&&feed===0&&to===14&&kind===0)go(1,3400)},700)}else setTimeout(wait,120)})();
window.__shop={get s(){return{feed,at,to,kind,anim:!!anim,n:sets[L+kind].n,all:sets[L+kind].all}}};
})();
