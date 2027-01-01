(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const top=$('.top'),mb=$('.mb'),nav=$('#nav');mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';nav.style.setProperty('--nt',top.getBoundingClientRect().bottom+'px');document.body.style.overflow=o?'hidden':''};
nav.addEventListener('click',e=>{if(e.target.closest('a')&&nav.classList.contains('open'))mb.click()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){mb.click();mb.focus()}});
matchMedia('(min-width:1101px)').addEventListener('change',()=>{if(nav.classList.contains('open'))mb.click()});
new IntersectionObserver(a=>top.classList.toggle('solid',!a[0].isIntersecting),{rootMargin:'-40px 0px 0px'}).observe((()=>{const d=document.createElement('i');d.style.cssText='position:absolute;top:60px;height:1px;width:1px';document.body.prepend(d);return d})());

/* ---------- the loan: principal and interest only ---------- */
const loan=(pay,rate,years)=>{const r=rate/1200,n=years*12;return r?pay*(1-Math.pow(1+r,-n))/r:pay*n};
const pay=$('#pay'),usd=n=>'$'+Math.round(n).toLocaleString('en-US');let rate=6,years=30,used=false;
const near100=n=>Math.round(n/100)*100;
function sum(){const p=+pay.value,l=near100(loan(p,rate,years));$('#payo').textContent=usd(p);$('#loan').textContent=usd(l);$('#ro').textContent=rate+'%';pay.style.setProperty('--p',(p-500)/45+'%');pay.setAttribute('aria-valuetext',usd(p)+' a month');if(used&&own)fill()}

/* ---------- the house: 30 pictures, cottage to big house ---------- */
const N=30,BOX=/*BOX*/[0.37143, 0.26674, 0.62857, 0.61849]/*END*/,cvs=[$('#cv'),$('#cv2')],im=[],ph=matchMedia('(max-width:760px)').matches;
let t=0,want=0,raf=0,last=0;
const size=()=>{cvs.forEach(c=>{const s=c.parentElement,w=s.clientWidth,h=s.clientHeight,k=Math.min(devicePixelRatio||1,ph?2:1.5);Object.assign(c.style,{left:BOX[0]*w+'px',top:BOX[1]*h+'px',width:BOX[2]*w+'px',height:BOX[3]*h+'px'});c.width=BOX[2]*w*k;c.height=BOX[3]*h*k;c.seen=-1});kick()};
const near=i=>{for(let d=0;d<N;d++){if(im[i-d])return i-d;if(im[i+d])return i+d}return -1};
const draw=()=>{const i=near(Math.round(t*(N-1)));if(i<0)return;cvs.forEach(c=>{if(c.seen===i)return;c.seen=i;const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(im[i],0,0,c.width,c.height)})};
const tick=n=>{raf=0;const dt=Math.min(.05,(n-(last||n))/1000||.016);last=n;t=calm||Math.abs(want-t)<.002?want:t+(want-t)*(1-Math.exp(-dt*7));draw();if(t!==want)raf=requestAnimationFrame(tick);else last=0};
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
/* while the slider moves, every picture; once it rests, the nearest finished house */
const DONE=[0,3,5,10,17,21,25,29],rest=v=>DONE.reduce((a,b)=>Math.abs(b/29-v)<Math.abs(a/29-v)?b:a)/29;let calmT=0;
const aim=()=>{const v=(+pay.value-500)/4500;want=v;kick();clearTimeout(calmT);calmT=setTimeout(()=>{want=rest(v);kick()},calm?0:170)};
{const first=10,q=[first,0,29,20,5,15,25];for(let i=0;i<N;i++)if(!q.includes(i))q.push(i);let k=0;t=want=first/29;
 const next=()=>{if(k>=N)return;const i=q[k++],g=new Image();g.onload=()=>{(g.decode?g.decode().catch(()=>{}):Promise.resolve()).then(()=>{im[i]=g;cvs.forEach(c=>c.seen=-1);kick();next()})};g.onerror=next;g.src=`assets/${ph?'m':'h'}${String(i).padStart(2,'0')}.avif`};next();next();next()}
pay.addEventListener('input',()=>{sum();aim()});
$$('[data-r]').forEach(b=>b.onclick=()=>{rate=Math.max(0,Math.min(15,rate+ +b.dataset.r));sum()});
const yb=$$('[data-y]');yb.forEach(b=>b.onclick=()=>{years=+b.dataset.y;yb.forEach(x=>x.setAttribute('aria-pressed',x===b));sum()});
new ResizeObserver(size).observe($('#scene'));new ResizeObserver(size).observe($('.con .scene'));

/* ---------- what you choose goes into the message ---------- */
const msg=$('#msg'),sub=$('#sub');let own=true;msg.addEventListener('input',()=>{own=false});
const put=(s,m)=>{sub.value=s;if(own||!msg.value){msg.value=m;own=true}};
const fill=()=>put('Buying a home',`I would like to spend about ${$('#payo').textContent} a month on principal and interest. At ${rate}% over ${years} years, that is a loan of about ${$('#loan').textContent}. What should my first step be?`);
$('#use').addEventListener('click',()=>{used=true;fill()});
$('#sell').addEventListener('click',()=>{used=false;put('Selling or renting my property','I have a property to sell or rent. The address is ')});

/* ---------- agents ---------- */
const fb=$$('#faces button'),bio=$('#bio');
const who=(b,q)=>{fb.forEach(x=>x.setAttribute('aria-pressed',x===b));const d=b.dataset,f=d.n.split(' ')[0];$('#bn').textContent=d.n;$('#br').textContent=d.r;$('#bb').textContent=d.b;const a=$('#bp');a.textContent=d.p;a.href='tel:+1'+d.p.replace(/\D/g,'');$('#bw').textContent='Write to '+f;$('#bw').dataset.n=d.n;if(!q){bio.classList.remove('sw');void bio.offsetWidth;bio.classList.add('sw');if(innerWidth<761)bio.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})}};
fb.forEach(b=>b.onclick=()=>who(b));who(fb[0],true);
$('#bw').addEventListener('click',e=>{const n=e.target.dataset.n;if(used)sub.value='For '+n;else put('For '+n,'')});

/* ---------- reviews ---------- */
const qs=$$('#quotes blockquote'),nm=$('#names');qs.forEach((q,i)=>{const b=document.createElement('button');b.textContent=q.dataset.n;b.setAttribute('aria-pressed',!i);b.onclick=()=>{qs.forEach(x=>x.classList.toggle('on',x===q));$$('button',nm).forEach(x=>x.setAttribute('aria-pressed',x===b))};nm.append(b)});
$('#f').addEventListener('submit',e=>{e.preventDefault();$('#done').textContent='This is a design preview. Please contact Blue Skye Realty at (919) 622-2469.'});
sum();size();
})();
