const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const out=t=>1-(1-t)**4,io=t=>t<.5?8*t**4:1-(-2*t+2)**4/2;

/* Set the stone. Polygons are traced from the job photo in 3000-unit space. */
(()=>{
const st=$('stage'),cv=$('cv'),x=cv.getContext('2d'),bake=document.createElement('canvas'),bx=bake.getContext('2d');
const IW=3000,IH=2000,img=new Image;
let W=0,H=0,D=1,s=1,ox=0,oy=0,raf=0,done=false,end=0;
const mk=a=>{const p=new Path2D;p.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);p.closePath();return p};
const sil=mk(STONES.sil),vent=mk(STONES.vent);
const P=Object.entries(STONES).filter(([k])=>k!='sil'&&k!='vent').map(([k,a],i)=>{let l=1e9,t=1e9,r=0,b=0;for(let j=0;j<a.length;j+=2){l=Math.min(l,a[j]);r=Math.max(r,a[j]);t=Math.min(t,a[j+1]);b=Math.max(b,a[j+1])}
 return{k,path:mk(a),l,t,r,b,cx:(l+r)/2,cy:(t+b)/2,tilt:((i*37)%11-5)/70,at:0,on:0,kind:k=='glass'?2:k[0]=='c'?1:0}});
/* what must be down first: anything directly under a stone; all stone under the caps; caps before glass */
for(const p of P)p.need=P.filter(q=>q!=p&&(p.kind==2?q.kind==1:p.kind==1?q.kind==0&&q.r>p.l&&q.l<p.r&&(p.k=='c1'||p.k=='c2'||p.k=='c3'):q.kind==0&&p.k[0]==q.k[0]&&q.cy>p.cy+30&&Math.min(p.r,q.r)-Math.max(p.l,q.l)>Math.min(p.r-p.l,q.r-q.l)*.3));
const tf=c=>c.setTransform(D*s,0,0,D*s,ox*D,oy*D);
function lay(){W=st.clientWidth;H=st.clientHeight;D=Math.min(2,devicePixelRatio||1);for(const c of[cv,bake]){c.width=W*D;c.height=H*D}
 const m=innerWidth<=860;s=m?(W-40)/1786:Math.max(W/1990,H/IH);ox=m?20-282*s:W-2230*s;oy=H-IH*s;if(ox>0)ox=0;if(ox+IW*s<W)ox=W-IW*s;rebake();draw(performance.now())}
function put(c,p){c.save();c.clip(p.path);c.drawImage(img,0,0,IW,IH);c.restore()}
function rebake(){bx.setTransform(1,0,0,1,0,0);bx.clearRect(0,0,bake.width,bake.height);tf(bx);if(!img.naturalWidth)return;for(const p of P)if(p.on==2)put(bx,p)}
function draw(now){raf=0;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);let busy=false;
 if(end){const t=calm?1:(now-end)/1500,a=Math.min(1,Math.max(0,t/.35)),k=io(Math.min(1,Math.max(0,(t-.3)/.7)));
  if(t<1){x.drawImage(bake,0,0);busy=true}
  tf(x);x.globalAlpha=a;x.save();x.clip(sil);x.drawImage(img,0,0,IW,IH);x.restore();x.globalAlpha=1;
  if(k>0){const L=-ox/s,T=-oy/s,R=(W-ox)/s,B=(H-oy)/s,l=380+(L-380)*k,r=1980+(R-1980)*k,t0=900+(T-900)*k,b=1840+(B-1840)*k;x.save();x.beginPath();x.rect(l,t0,r-l,b-t0);x.clip();x.drawImage(img,0,0,IW,IH);x.restore()}
 }else{
  tf(x);x.strokeStyle='#50626b';x.lineWidth=1.15/s;x.lineJoin='round';x.globalAlpha=.75;for(const p of P)if(p.on!=2)x.stroke(p.path);x.stroke(vent);x.globalAlpha=1;
  x.setTransform(1,0,0,1,0,0);x.drawImage(bake,0,0);
  let landed=0;for(const p of P){if(p.on!=1)continue;const t=(now-p.at)/(p.kind?560:440);if(t<0){busy=true;continue}if(t>=1||calm){p.on=2;tf(bx);put(bx,p);tf(x);put(x,p);landed++;busy=true;continue}busy=true;
   const e=out(t),g=1-e;tf(x);if(p.kind==2){x.save();x.globalAlpha=e;x.translate(0,-60*g);put(x,p);x.restore();continue}
   x.globalAlpha=.22*e;x.save();x.translate(14*g,26*g);x.fillStyle='#202a30';x.fill(p.path);x.restore();
   x.globalAlpha=Math.min(1,t*5);x.save();x.translate(p.cx,p.cy-g*(p.kind?190:150));x.rotate(p.tilt*g*(p.kind?.5:2.2));x.scale(1+.05*g,1+.05*g);x.translate(-p.cx,-p.cy);put(x,p);x.restore();x.globalAlpha=1}
  if(landed)say();
  if(!done&&P.every(p=>p.on==2)){done=true;end=now+(calm?0:120);st.classList.add('done');$('all').textContent='Take it apart';$('cue').textContent='The finished job';busy=true}}
 if(busy)kick()}
const kick=()=>raf||(raf=requestAnimationFrame(draw));
function say(){if(done||!touched)return;const n=P.filter(p=>p.on==2).length;$('cue').textContent=n+' of '+P.length+' pieces set'}
let touched=false;
function set(p,at,seen=new Set){if(p.on||seen.has(p))return at;seen.add(p);let t=at;for(const q of p.need)if(!q.on)t=Math.max(t,set(q,at,seen)+55);p.on=1;p.at=t;kick();return t}
function touch(e){if(done||!img.naturalWidth)return;const r=st.getBoundingClientRect(),X=(e.clientX-r.left-ox)/s,Y=(e.clientY-r.top-oy)/s,R=(innerWidth<=860?26:34)/s,now=performance.now();
 let hit=0;for(const p of P)if(!p.on&&X>p.l-R*.5&&X<p.r+R*.5&&Y>p.t-R*.5&&Y<p.b+R*.5){touched=true;set(p,now+hit++*40)}}
st.addEventListener('pointermove',e=>{if(e.target.closest('.tools'))return;(e.getCoalescedEvents?.()||[e]).forEach(touch)});
st.addEventListener('pointerdown',e=>{if(!e.target.closest('.tools'))touch(e)});
const order=[...P].sort((a,b)=>a.kind-b.kind||(a.kind?b.cy-a.cy:(b.b-a.b)+(a.cx-b.cx)*.12));
$('all').onclick=()=>{touched=true;const now=performance.now();
 if(done){done=false;end=0;st.classList.remove('done');P.forEach(p=>p.on=0);rebake();$('all').textContent='Set them all';$('cue').textContent='Drag across the drawing to set the stone';start(now);touched=false;return}
 let i=0;for(const p of order)if(!p.on){p.on=1;p.at=now+i++*38+(p.kind==1?120:p.kind==2?260:0)}kick()};
const START=['f12','f13','f11','f14','f18','f20','f10','f17','f19','f7','f16','f8','f4','s26','s25','s22'];
function start(now){START.forEach((k,i)=>{const p=P.find(p=>p.k==k);p.on=1;p.at=now+i*70});kick()}
img.onload=()=>{lay();start(performance.now()+250)};img.src=innerWidth<=860&&devicePixelRatio<2?'assets/job-m.webp':'assets/job.webp';
new ResizeObserver(lay).observe(st);
})();

/* Materials: each new photo is laid over the last the way that trade works. */
const M=[['stone','A stone front, steps and planter wall'],['brick','A brick porch floor'],['concrete','A stamped concrete driveway'],['stucco','Stucco walls, columns and balcony'],['pumping','Our pump truck on a job']];
(()=>{
const cv=$('mc'),x=cv.getContext('2d'),off=document.createElement('canvas'),ox=off.getContext('2d'),B=[...document.querySelectorAll('#ml button')];
let W=0,H=0,D=1,cur=0,prev=-1,p=1,raf=0,parts=[];const im=[];
const load=i=>im[i]||(im[i]=Object.assign(new Image,{src:`assets/${M[i][0]}.webp`}));
const rnd=s=>()=>(s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296);
function cover(c,i){const m=im[i];if(!m||!m.naturalWidth)return;const s=Math.max(W/m.naturalWidth,H/m.naturalHeight),w=m.naturalWidth*s,h=m.naturalHeight*s;c.drawImage(m,(W-w)/2,(H-h)*.6,w,h)}
function lay(){parts=[];const R=rnd(77),u=Math.max(.6,Math.min(1,W/900));let row=0;
 if(cur==1)for(let y=H;y>0;y-=44*u,row++)for(let a=row%2?-70*u:0;a<W;a+=140*u)parts.push([a,y-44*u,140*u,44*u]);
 else for(let y=H;y>0;){const h=(56+R()*60)*u;for(let a=-R()*60*u;a<W;){const w=(90+R()*170)*u;parts.push([a,y-h,w,h]);a+=w}y-=h}
 for(const q of parts)q.push((1-(q[1]+q[3])/H)*.72+q[0]/W*.1+R()*.06)}
function draw(){x.setTransform(D,0,0,D,0,0);x.globalAlpha=1;if(p>=1){cover(x,cur);return}if(prev>=0)cover(x,prev);x.save();x.beginPath();
 if(cur<2){for(const a of parts){const k=(p-a[4])/.12;if(k<=0)continue;const e=out(Math.min(1,k)),g=(1-e)*a[3]*.9;x.rect(a[0],a[1]-g*.2,a[2]+1.5-g*.3,a[3]+1.5)}x.clip('nonzero');cover(x,cur)}
 else if(cur==3){x.restore();x.save();ox.setTransform(D,0,0,D,0,0);ox.globalCompositeOperation='source-over';ox.clearRect(0,0,W,H);const n=4,rh=H/n,t=p*n;ox.lineCap='round';ox.lineJoin='round';ox.lineWidth=rh*1.6;for(let r=0;r<n;r++){const k=Math.min(1,t-r);if(k<=0)break;ox.beginPath();for(let i=0;i<=40*k;i++){const f=i/40,a=r%2?1-f:f,y=rh*(r+.5)+Math.sin(f*Math.PI*2+r)*rh*.18;i?ox.lineTo(a*W,y):ox.moveTo(a*W,y)}ox.stroke()}ox.globalCompositeOperation='source-in';cover(ox,cur);x.drawImage(off,0,0,W,H)}
 else{const e=io(p),amp=Math.sin(p*Math.PI)*18;if(cur==4){x.moveTo(0,H);for(let i=0;i<=40;i++)x.lineTo(i/40*W,H*(1-e)+Math.sin(i*.5+p*9)*amp+Math.sin(i*.21-p*6)*amp);x.lineTo(W,H)}else{x.moveTo(0,0);for(let i=0;i<=40;i++)x.lineTo(W*e+Math.sin(i*.5+p*8)*amp-(1-i/40)*70*Math.sin(p*Math.PI),i/40*H);x.lineTo(0,H)}x.closePath();x.clip();cover(x,cur)}
 x.restore()}
function go(i,quiet){if(i==cur&&!quiet)return;cancelAnimationFrame(raf);prev=p<1&&prev>=0?prev:cur;if(quiet)prev=-1;cur=i;B.forEach((b,n)=>b.setAttribute('aria-pressed',n==i));$('mt').textContent=M[i][1];$('ma').textContent='Ask about '+M[i][0];cv.setAttribute('aria-label',M[i][1]);
 const c=document.querySelectorAll('#chips input')[i];if(c&&!quiet)c.checked=true;
 lay();p=quiet?1:0;load(i).decode().catch(()=>{}).then(()=>{if(cur!=i)return;if(quiet||calm){p=1;draw();return}const t0=performance.now();(function f(t){p=Math.min(1,Math.max(0,(t-t0)/950));draw();if(p<1)raf=requestAnimationFrame(f)})(t0)})}
B.forEach((b,i)=>b.onclick=()=>go(i));
$('ma').onclick=()=>{document.querySelectorAll('#chips input')[cur].checked=true};
new ResizeObserver(()=>{W=cv.clientWidth;H=cv.clientHeight;D=Math.min(2,devicePixelRatio||1);for(const c of[cv,off]){c.width=W*D;c.height=H*D}lay();draw()}).observe(cv);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();go(0,true);M.forEach((_,i)=>load(i))}},{rootMargin:'600px'}).observe(cv);
$('chips').innerHTML=M.map(([n])=>`<label><input type="radio" name="mat" value="${n}"><span>${n[0].toUpperCase()+n.slice(1)}</span></label>`).join('');
})();

/* Project viewer */
(()=>{
const G=[['w1','Flagstone patio with a curved edge'],['w2','Paver path to a round fire pit'],['w3','Grill set in stacked stone'],['w4','Porch steps with flagstone treads'],['w5','Stone columns, porch wall and steps'],['job','Stone fire feature on a wood deck'],['stone','Stone front, steps and planter wall']];
const rail=$('rail'),d=$('d');let at=0,from;
$('grid').innerHTML=G.slice(0,5).map(([f,c])=>`<button aria-label="Open photo: ${c}"><img loading="lazy" src="assets/${f}.webp" alt=""><span>${c}</span></button>`).join('');
rail.innerHTML=G.map(([f,c])=>`<img loading="lazy" src="assets/${f}.webp" alt="${c}">`).join('');
const cap=()=>$('dc').textContent=G[at][1]+', '+(at+1)+' of '+G.length;
const show=(i,b)=>{at=(i+G.length)%G.length;rail.scrollTo({left:at*rail.clientWidth,behavior:b&&!calm?'smooth':'instant'});cap()};
[...$('grid').children].forEach((b,i)=>b.onclick=()=>{from=b;d.showModal();show(i)});
let tm;rail.onscroll=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(!d.open)return;const n=Math.round(rail.scrollLeft/rail.clientWidth);if(n!=at){at=n;cap()}},100)};
$('dp').onclick=()=>show(at-1,1);$('dn').onclick=()=>show(at+1,1);$('dx').onclick=()=>d.close();d.onclose=()=>from?.focus({preventScroll:true});
d.onkeydown=e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();show(at+k)}};
addEventListener('resize',()=>d.open&&show(at));
})();
$('f').onsubmit=e=>{e.preventDefault();$('m').textContent="This is a design preview. Please contact Hidalgo's Masonry at 910-253-5598."};
