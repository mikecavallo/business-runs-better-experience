(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// links to their other pages stay put
document.addEventListener('click',e=>{if(e.target.closest('[data-stay]'))e.preventDefault()});
const nav=$('#nav'),bur=$('.burger');bur.onclick=()=>{const o=nav.classList.toggle('open');bur.setAttribute('aria-expanded',o)};
$$('.sub').forEach(s=>{const b=$('button',s);b.onclick=()=>{const o=!s.classList.contains('open');$$('.sub').forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded',false)});if(o){s.classList.add('open');b.setAttribute('aria-expanded',true)}}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){$$('.sub').forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded',false)});nav.classList.remove('open');bur.setAttribute('aria-expanded',false);document.activeElement.closest('.sub')&&document.activeElement.blur()}});
document.addEventListener('click',e=>{if(!e.target.closest('.sub'))$$('.sub').forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded',false)})});

/* The roof. Every piece is a small outline cut from a finished picture of that roof, laid in working order. */
const W=2200,H=1240,D=window.PIECES,cv=$('#roof'),cx=cv.getContext('2d'),mk=()=>document.createElement('canvas'),set=mk(),sx=set.getContext('2d'),lay=$('#lay'),stage=$('#stage'),lab=$('#laylab');
const NAME={asphalt:'Asphalt',metal:'Metal',cedar:'Cedar shake',tile:'Clay tile',epdm:'EPDM flat',tpo:'TPO flat'},LAB={asphalt:'Lay the asphalt',metal:'Lay the metal',cedar:'Lay the cedar',tile:'Lay the tile',epdm:'Roll out the EPDM',tpo:'Roll out the TPO'};
const imgs={},load=n=>imgs[n]||(imgs[n]=new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=`assets/${n}.webp`}));
const G={};function geo(m){return G[m]||(G[m]=D[m].map(a=>{const p=a.slice(1);let mx=0,my=0;for(let i=0;i<p.length;i+=2){mx+=p[i];my+=p[i+1]}mx/=p.length/2;my/=p.length/2;let x0=1e9,y0=1e9,x1=0,y1=0;const q=new Path2D;for(let i=0;i<p.length;i+=2){const dx=p[i]-mx,dy=p[i+1]-my,l=Math.hypot(dx,dy)||1,x=p[i]+dx/l*2,y=p[i+1]+dy/l*2;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);i?q.lineTo(x,y):q.moveTo(x,y)}q.closePath();return{o:a[0],q,x:x0,y:y0,w:x1-x0,h:y1-y0}}))}
let base,k=1,act='p',raf=0,auto=null;const S={p:null,f:null}; // S: {m,img,g,n(settled+flying),prev,fly[]}
const count=(s,t)=>{let a=0,b=s.g.length;while(a<b){const m=a+b>>1;s.g[m].o<=t?a=m+1:b=m}return t<=0?0:a};
function size(){const w=Math.min(W,Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1)));if(!w||w==cv.width&&set.width==w)return;cv.width=set.width=w;cv.height=set.height=Math.round(w*H/W);k=w/W;rebuild()}
// S[n].prev is that surface's older roof on its own clear layer; the house itself is drawn from base
function clipped(c,s,a,b){if(b<=a)return;const d=D[s.s];c.save();c.setTransform(k,0,0,k,0,0);if(a>0||b<s.g.length){const u=new Path2D;for(let i=a;i<b;i++)u.addPath(s.g[i].q);c.clip(u)}c.drawImage(s.img,d[0],d[1]);c.restore()}
const done=s=>s.n==s.g.length&&!s.fly.length,landed=s=>s.fly.length?s.fly[0].i:s.n;
function stack(c,s){if(!done(s)&&s.prev){c.setTransform(1,0,0,1,0,0);c.drawImage(s.prev,0,0,set.width,set.height)}clipped(c,s,0,landed(s))}
function layer(s){const c=mk();c.width=set.width;c.height=set.height;stack(c.getContext('2d'),s);return c}
function rebuild(){if(!base)return;sx.setTransform(k,0,0,k,0,0);sx.clearRect(0,0,W,H);sx.drawImage(base,0,0,W,H);for(const n of['p','f'])if(S[n])stack(sx,S[n]);draw()}
function draw(){cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(set,0,0);const now=performance.now();let live=false;for(const n of['p','f']){const s=S[n];if(!s||!s.fly.length)continue;live=true;const c=D[n];for(const f of s.fly){const t=Math.max(0,(now-f.t)/f.d),e=1-Math.pow(1-Math.min(1,t),3),dy=-(1-e)*f.r,g=s.g[f.i];cx.globalAlpha=Math.min(1,t*3);cx.setTransform(k,0,0,k,0,dy*k);cx.save();cx.clip(g.q);cx.drawImage(s.img,g.x-c[0],g.y-c[1],g.w,g.h,g.x,g.y,g.w,g.h);cx.restore()}cx.globalAlpha=1}return live}
function tick(now){raf=0;if(auto){const t=Math.min(1,(now-auto.t)/auto.d);go(auto.s,auto.a+(1-auto.a)*(t<.5?2*t*t*.9+.1*t:t-.0*(1-t)),true);if(t>=1)auto=null}
 for(const n of['p','f']){const s=S[n];if(!s||!s.fly.length)continue;let a=0;while(a<s.fly.length&&now-s.fly[a].t>=s.fly[a].d)a++;if(a){const L=s.fly.splice(0,a);done(s)?rebuild():clipped(sx,s,L[0].i,L[L.length-1].i+1)}}
 if(draw()||auto)kick()}
const kick=()=>{raf||(raf=requestAnimationFrame(tick))};
function go(n,t,byAuto){const s=S[n];if(!s)return;t=Math.max(0,Math.min(1,t));s.t=t;const c=count(s,t);if(c>s.n){if(calm){s.n=c;rebuild()}else{const now=performance.now(),m=c-s.n,r=n=='p'?(s.m=='metal'?70:54):26;for(let i=s.n;i<c;i++)s.fly.push({i,t:now+(i-s.n)/m*(byAuto?14:90),d:n=='p'?360:300,r})}s.n=c}else if(c<s.n){s.fly=s.fly.filter(f=>f.i<c);s.n=c;rebuild()}
 if(n==act){lay.value=Math.round(t*100);lay.style.setProperty('--p',t*100+'%')}kick()}
async function choose(m,n,first){act=n;stage.classList.toggle('flat',n=='f');$$('.mats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==m));lab.textContent=LAB[m];$('#mimg').src=`assets/w-${m}.webp`;$('#mname').textContent=NAME[m];if(n=='p')load('eave-'+m).then(()=>$('#eave').style.backgroundImage=`url(assets/eave-${m}.webp)`);const want=choose.w=m,img=await load(m).catch(()=>null);if(!img||choose.w!=want||!base)return;
 const o=S[n];if(o){o.fly=[]}const prev=o?(o.m==m?o.prev:layer(o)):null;S[n]={s:n,m,img,g:geo(m),n:0,t:0,fly:[],prev};rebuild();
 if(calm){auto=null;go(n,1)}else{auto={s:n,a:0,t:performance.now(),d:n=='p'?(m=='metal'?2200:2900):1900};kick()}}
$$('.mats button').forEach(b=>b.onclick=()=>choose(b.dataset.m,b.dataset.s));
lay.oninput=()=>{auto=null;go(act,lay.value/100)};
// drag across the roof itself
let down=false;function at(e){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;for(const n of[act,act=='p'?'f':'p']){const s=S[n];if(!s)continue;for(let i=s.g.length-1;i>=0;i--){const g=s.g[i];if(x>=g.x&&x<=g.x+g.w&&y>=g.y&&y<=g.y+g.h&&(cx.setTransform(1,0,0,1,0,0),cx.isPointInPath(g.q,x,y)))return{n,o:g.o}}}return null}
cv.onpointerdown=e=>{const h=at(e);if(!h)return;if(h.n!=act){act=h.n;const m=S[act].m;stage.classList.toggle('flat',act=='f'&&innerWidth<700);$$('.mats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==m));lab.textContent=LAB[m]}down=true;auto=null;cv.setPointerCapture(e.pointerId);go(act,h.o)};
cv.onpointermove=e=>{if(!down)return;const h=at(e);if(h&&h.n==act)go(act,h.o)};cv.onpointerup=cv.onpointercancel=()=>down=false;
load('base').then(b=>{base=b;size();addEventListener('resize',size);choose('asphalt','p',true);setTimeout(()=>['metal','cedar','tile','epdm','tpo'].forEach(load),2500)});

/* Pull the roll across to uncover the next photo */
const J=['Red primed boards fastened down on a flat roof','The same boards across the full roof, tools laid out','A roofer brushing white membrane down beside the red boards','A roofer brushing out the white membrane','The flat roof covered in white membrane','The finished white roof seen from the edge'],roll=$('#roll'),A=$('#ja'),B=$('#jb'),tube=$('#tube'),jc=$('#jc');let ji=0,pos=0,dir=1,an=0,rw=1;
const place=p=>{pos=p;B.style.clipPath=`inset(0 ${100-p*100}% 0 0)`;tube.style.transform=`translateX(${Math.min(rw-20,Math.max(20,p*rw))}px)`};
const prep=i=>{B.src=`assets/job${i+1}.webp`;B.alt=''};
function show(i){ji=(i+6)%6;A.src=`assets/job${ji+1}.webp`;A.alt=J[ji];jc.textContent=`Photo ${ji+1} of 6`}
function run(to,done){cancelAnimationFrame(an);const a=pos,t0=performance.now(),d=calm?1:Math.max(180,850*Math.abs(to-a));(function f(n){const t=Math.min(1,Math.max(0,(n-t0)/d)),e=t<.5?2*t*t:1-2*(1-t)*(1-t);place(a+(to-a)*e);t<1?an=requestAnimationFrame(f):done&&done()})(t0)}
const fin=()=>{const n=(ji+1)%6;show(n);const h=()=>{place(0);prep((ji+1)%6)};A.decode?A.decode().then(h,h):h()};
let busy=false;const next=()=>{if(busy)return;busy=true;run(1,()=>{fin();busy=false})};
const prevP=()=>{if(busy)return;busy=true;const n=(ji+5)%6;const cur=ji;B.src=`assets/job${cur+1}.webp`;const h=()=>{place(1);show(n);run(0,()=>{prep((ji+1)%6);busy=false})};B.decode?B.decode().then(h,h):h()};
$('#jn').onclick=next;$('#jp').onclick=prevP;const rs=()=>{rw=roll.clientWidth;place(pos)};rs();addEventListener('resize',rs);
let g=0;roll.onpointerdown=e=>{if(busy)return;g=1;roll.setPointerCapture(e.pointerId);cancelAnimationFrame(an);roll.dataset.x=e.clientX;roll.dataset.p=pos};roll.onpointermove=e=>{if(g)place(Math.max(0,Math.min(1,+roll.dataset.p+(e.clientX-roll.dataset.x)/rw)))};roll.onpointerup=roll.onpointercancel=()=>{if(!g)return;g=0;if(pos>.35)next();else run(0)};
new IntersectionObserver((en,o)=>{if(en[0].isIntersecting){o.disconnect();prep(1);if(!calm)setTimeout(()=>{if(!busy&&!g&&pos==0)run(.22,()=>!g&&!busy&&run(.1))},500);else place(.1)}},{threshold:.4}).observe(roll);

$('#form').onsubmit=e=>{e.preventDefault();$('#note').innerHTML='This is a design preview. Please contact Norato Roofing at <span class="nb">910-228-5748.</span>'};
})();
