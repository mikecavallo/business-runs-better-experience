(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// links that would leave the homepage stay put
document.addEventListener('click',e=>{const a=e.target.closest('a[data-x]');if(a)e.preventDefault()});

/* menus */
const subs=$$('.sub'),nav=$('#menu'),bur=$('.burger'),wide=matchMedia('(min-width:901px) and (hover:hover)');
const open=(s,v)=>{s.classList.toggle('open',v);$('button',s).setAttribute('aria-expanded',v)};
subs.forEach(s=>{const b=$('button',s);b.onclick=()=>{const v=wide.matches&&s.matches(':hover')?true:!s.classList.contains('open');subs.forEach(o=>open(o,o===s&&v))};
 s.onmouseenter=()=>wide.matches&&subs.forEach(o=>open(o,o===s));s.onmouseleave=()=>wide.matches&&open(s,false);
 s.addEventListener('focusout',e=>{if(!s.contains(e.relatedTarget)&&innerWidth>900)open(s,false)})});
bur.onclick=()=>{const v=nav.classList.toggle('open');bur.setAttribute('aria-expanded',v)};
addEventListener('keydown',e=>{if(e.key==='Escape'){const o=subs.find(s=>s.classList.contains('open'));subs.forEach(s=>open(s,false));if(o)$('button',o).focus();else if(nav.classList.contains('open')){bur.click();bur.focus()}}});

/* the street: a watercolour wash spreads over a pencil drawing */
const W=704,H=388,MW=264,MH=146,street=$('#street'),list=$('#homes'),live=$('#live');
// one sheet of paper grain, reused for every wash
const grain=(()=>{const r=n=>{const g=new Float32Array((n+2)*(n+2));for(let i=0;i<g.length;i++)g[i]=Math.random();return g},out=new Float32Array(MW*MH);let amp=.5;
 for(const n of [5,11,24,52]){const g=r(n);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){let fx=x/MW*n,fy=y/MW*n,ix=fx|0,iy=fy|0;fx-=ix;fy-=iy;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);const a=iy*(n+2)+ix;out[y*MW+x]+=amp*((g[a]*(1-fx)+g[a+1]*fx)*(1-fy)+(g[a+n+2]*(1-fx)+g[a+n+3]*fx)*fy)}amp*=.55}
 return out})();
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// soft, uneven edge so each painting sinks into the paper
const edge=(()=>{const c=mk(MW,MH),x=c.getContext('2d'),d=x.createImageData(MW,MH),e=new Float32Array(MW*MH);
 for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){const k=j*MW+i,m=Math.min(i,MW-1-i,j*1.1,(MH-1-j)*1.1),v=Math.max(0,Math.min(1,(m-1-(1-grain[k])*9)/8));e[k]=v;d.data[k*4+3]=v*255}x.putImageData(d,0,0);return{c,e}})();
const maskC=mk(MW,MH),maskX=maskC.getContext('2d'),maskD=maskX.createImageData(MW,MH),rimC=mk(MW,MH),rimX=rimC.getContext('2d'),rimD=rimX.createImageData(MW,MH),off=mk(W,H),offX=off.getContext('2d');
for(let k=0;k<MW*MH;k++){rimD.data[k*4]=38;rimD.data[k*4+1]=78;rimD.data[k*4+2]=98}
const homes=[],painted=[];let running=[],raf=0;
const load=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
class House{
 constructor(id,col){this.id=id;this.col=col;const li=document.createElement('li'),b=document.createElement('button'),c=mk(W,H);b.className='house';b.append(c);li.append(b);list.append(li);Object.assign(this,{li,b,x:c.getContext('2d'),on:false});b.setAttribute('aria-pressed','false');
  b.onclick=e=>{if(moved)return;const r=b.getBoundingClientRect(),k=e.detail===0;this.toggle(k?.5:(e.clientX-r.left)/r.width,k?.55:(e.clientY-r.top)/r.height,true)}}
 name(n,t){this.b.setAttribute('aria-label',`House ${n} of ${t}, ${this.col[0].toUpperCase()+this.col.slice(1)} Collection. Paint it.`)}
 async pencil(){if(this.p)return this.p;return this.p=load(`assets/h/${this.id}s.webp`).then(i=>{this.s=i;if(!this.busy)this.on?this.done():this.draw()}).catch(()=>{this.p=null})}
 paper(a=1){const x=this.x;x.clearRect(0,0,W,H);if(this.s){x.fillStyle='#fff';x.fillRect(0,0,W,H);x.globalAlpha=a;x.drawImage(this.s,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='screen';x.fillStyle='#2b5063';x.fillRect(0,0,W,H);x.globalCompositeOperation='destination-in';x.drawImage(edge.c,0,0,W,H);x.globalCompositeOperation='source-over'}}
 draw(){this.paper()}
 done(){this.paper(.5);offX.globalCompositeOperation='copy';offX.drawImage(this.i,0,0,W,H);offX.globalCompositeOperation='destination-in';offX.drawImage(edge.c,0,0,W,H);offX.globalCompositeOperation='source-over';this.x.drawImage(off,0,0)}
 async toggle(px,py,user){
  if(this.busy)return;if(this.on){this.on=false;this.b.setAttribute('aria-pressed','false');painted.splice(painted.indexOf(this),1);this.draw();mine();return}
  this.busy=true;this.on=true;this.b.setAttribute('aria-pressed','true');
  try{await this.pencil();this.i=this.i||await load(`assets/h/${this.id}.webp`)}catch{this.busy=this.on=false;this.b.setAttribute('aria-pressed','false');return}
  if(!this.quiet){painted.push(this);mine()}if(user)live.textContent='Painted.';
  if(calm){this.busy=false;this.done();return}
  const D=this.drops=[[px*MW,py*MH,0]];for(let n=0;n<5;n++)D.push([Math.random()*MW,Math.random()*MH,.16+Math.random()*.3]);
  const f=this.f=new Float32Array(MW*MH);for(let y=0,k=0;y<MH;y++)for(let x=0;x<MW;x++,k++){let m=9;for(const d of D){const q=Math.hypot(x-d[0],(y-d[1])*1.1)/MW*1.05+d[2];if(q<m)m=q}f[k]=m+(grain[k]-.5)*.36}
  let hi=0;for(const v of f)if(v>hi)hi=v;this.hi=hi+.1;this.t0=0;running.push(this);if(!raf)raf=requestAnimationFrame(tick)}
 step(now){if(!this.t0)this.t0=now;const p=Math.min(1,(now-this.t0)/2300),t=-.12+(1-Math.pow(1-p,1.7))*(this.hi+.14),f=this.f,m=maskD.data,r=rimD.data,e=edge.e;
  for(let k=0,a=3;k<f.length;k++,a+=4){const u=(t-f[k])*16,v=u<=0?0:u>=1?1:u;m[a]=v*e[k]*(u<4?150+26*u:254);const g=u<=0||u>=3.2?0:u<1?u:(3.2-u)/2.2;r[a]=g*g*e[k]*105}
  maskX.putImageData(maskD,0,0);rimX.putImageData(rimD,0,0);
  offX.globalCompositeOperation='copy';offX.drawImage(this.i,0,0,W,H);offX.globalCompositeOperation='destination-in';offX.drawImage(maskC,0,0,W,H);
  this.paper(1-.5*p);this.x.drawImage(off,0,0);this.x.drawImage(rimC,0,0,W,H);
  if(p===1){this.busy=false;this.f=null;this.done();return false}return true}
}
function tick(now){running=running.filter(h=>h.step(now));raf=running.length?requestAnimationFrame(tick):0}
const HM=window.HOMES;for(const c in HM)for(const id of HM[c])homes.push(new House(id,c));
/* the page ends on one more painting that fills in as you reach the form */
{const h=new House(HM.carolina[1],'carolina'),b=$('#last');b.append(h.b.firstChild);h.li.remove();h.quiet=true;h.pencil();new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();h.toggle(.35,.6)}},{threshold:.55}).observe(b)}
homes.forEach((h,i)=>h.name(i+1,homes.length));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){homes.find(h=>h.li===e.target).pencil();io.unobserve(e.target)}}),{root:street,rootMargin:'0px 60%'});homes.forEach(h=>io.observe(h.li));

/* walk along the street */
const tabs=$$('.tabs button'),prev=$('#prev'),next=$('#next'),beh=calm?'auto':'smooth';
const seen=()=>{const r=street.getBoundingClientRect();return homes.filter(h=>{const b=h.li.getBoundingClientRect(),v=Math.min(b.right,r.right)-Math.max(b.left,r.left);return v>b.width*.3})};
const pad=()=>parseFloat(getComputedStyle(list).paddingLeft);
const to=h=>street.scrollTo({left:h.li.offsetLeft-list.offsetLeft-pad(),behavior:beh});
let q=0;const sync=()=>{q=0;const s=seen()[0]||homes[0];tabs.forEach(t=>t.setAttribute('aria-pressed',t.dataset.c===s.col));prev.disabled=street.scrollLeft<4;next.disabled=street.scrollLeft>street.scrollWidth-street.clientWidth-4};
street.addEventListener('scroll',()=>q||(q=requestAnimationFrame(sync)),{passive:true});
tabs.forEach(t=>t.onclick=()=>to(homes.find(h=>h.col===t.dataset.c)));
const w=()=>homes[0].li.offsetWidth;prev.onclick=()=>street.scrollBy({left:-w(),behavior:beh});next.onclick=()=>street.scrollBy({left:w(),behavior:beh});
$('#all').onclick=()=>{const s=seen().filter(h=>!h.on&&!h.busy);if(s.length)s.forEach((h,i)=>setTimeout(()=>h.on||h.toggle(.2+Math.random()*.6,.4+Math.random()*.3),i*260));else{const n=homes.find(h=>!h.on);if(n){to(n);setTimeout(()=>seen().forEach((h,i)=>setTimeout(()=>h.on||h.toggle(.5,.5),i*260)),calm?0:650)}}};
let moved=false,sx=0,sl=0,dn=false;
street.addEventListener('pointerdown',e=>{moved=false;if(e.pointerType!=='mouse'||e.button)return;dn=true;sx=e.clientX;sl=street.scrollLeft});
addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-sx;if(Math.abs(d)>6){moved=true;street.classList.add('drag')}if(moved)street.scrollLeft=sl-d});
addEventListener('pointerup',()=>{dn=false;street.classList.remove('drag');setTimeout(()=>moved=false,0)});
list.addEventListener('dragstart',e=>e.preventDefault());
list.addEventListener('focusin',e=>{const h=homes.find(h=>h.b===e.target);if(h&&h.b.matches(':focus-visible'))to(h)});
addEventListener('resize',sync);sync();
homes[0].pencil().then(()=>setTimeout(()=>homes[0].on||homes[0].busy||homes[0].toggle(.62,.62),calm?0:700));

/* homes you painted follow you to the form (the first one paints itself, so it only counts once you add another) */
function mine(){const b=$('#mine');b.hidden=painted.length<2;if(b.hidden)return;$('#minet').textContent=`${painted.length} homes painted. Ask us about them.`;$('#minel').replaceChildren(...painted.map(h=>{const l=document.createElement('li'),i=new Image;i.src=`assets/h/${h.id}.webp`;i.alt=`Painting from the ${h.col[0].toUpperCase()+h.col.slice(1)} Collection`;l.append(i);return l}))}

/* promises */
const fr=$$('#frame img'),pb=$$('.proms button');let cur=0;
const show=i=>{if(i===cur)return;fr.forEach(f=>f.classList.remove('was'));fr[cur].classList.remove('on');fr[cur].classList.add('was');fr[i].loading='eager';fr[i].offsetWidth;fr[i].classList.add('on');pb.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));cur=i};
pb.forEach((b,i)=>b.onclick=()=>show(i));

/* towns */
const T=['Holly Ridge','Leland','Sneads Ferry','Wilmington'],tb=$$('.tlist button'),pins=$$('.pin');
const town=i=>{tb.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));pins.forEach((p,n)=>p.classList.toggle('sel',n===i));$('#see').textContent=`See homes in ${T[i]}, NC`};
tb.forEach((b,i)=>b.onclick=()=>town(i));pins.forEach((p,i)=>p.onclick=()=>town(i));town(1);

/* preview-only form: nothing is sent or stored */
$('#form').onsubmit=e=>{e.preventDefault();$('#note').innerHTML='This is a design preview. Please contact Pyramid Homes at <span class="nb">(910) 392-7201.</span>'};
})();
