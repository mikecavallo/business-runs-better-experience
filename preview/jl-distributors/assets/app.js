(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tall=matchMedia('(max-aspect-ratio:3/4)');
/* name, tableware, backdrop, text color, swatch */
const T=[['Red','#ff4034','#dd2222','#fff'],['Orange','#ff7a1f','#f25a05','#1d0b00'],['Yellow','#ffc61a','#ffab00','#2a1800'],['Green','#35c45a','#0b8035','#fff'],['Blue','#2ea3ff','#0a5fd0','#fff'],['Purple','#a566f0','#6f2fc0','#fff'],['Pink','#ff72b0','#d92670','#fff']];
/* balloon places: x, y, width in % of the hero (wide, then tall) */
const W=[[52,17,9.4],[60.5,9,10.4],[69.5,19,9.2],[77,7.5,10.6],[86,17,9.6],[56.5,36,7.6],[74.5,38,7.8]],V=[[3,45,20],[24,39,22],[48,43,20],[71,40,22],[79,56,17],[13,58,16],[60,57,17]];
const hero=$('.hero'),scene=$('#scene'),sx=scene.getContext('2d'),close=$('#closeup'),cx=close.getContext('2d'),fet=$('#fetti'),fx=fet.getContext('2d'),group=$('.balloons');
let cur=4,I=null,comps={},busy=0,piece=null,masks={},wantV='';
const load=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src='assets/'+s}),mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function tint(img,color){const c=mk(img.width,img.height),x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=color;x.fillRect(0,0,c.width,c.height);return c}
function comp(k){if(comps[k])return comps[k];const {base,set,candy}=I,w=base.width,h=base.height,l=mk(w,h),x=l.getContext('2d');
  x.fillStyle=T[k][2];x.fillRect(0,0,w,h);x.drawImage(tint(set,T[k][1]),0,0);x.drawImage(tint(candy,'#fff'),0,0);
  const c=mk(w,h),y=c.getContext('2d');y.drawImage(base,0,0);y.globalCompositeOperation='multiply';y.drawImage(l,0,0);comps[k]=c;const ks=Object.keys(comps);if(ks.length>3)delete comps[ks.find(q=>+q!==k&&+q!==cur)];return c}
async function view(){const v=tall.matches?'phone':'desk';if(v===wantV)return;wantV=v;const [base,set,candy]=await Promise.all([load(`table-${v}.webp`),load(`set-${v}.webp`),load(`candy-${v}.webp`)]);if(v!==wantV)return;
  I={v,base,set,candy};comps={};masks={};scene.width=base.width;scene.height=base.height;sx.drawImage(comp(cur),0,0);closeup();place()}
/* the close-up */
function closeup(){if(!I)return;const w=I.base.width,H=I.base.height,ph=I.v==='phone',y0=Math.round(H*(ph?.525:.505)),h=Math.round(H*(ph?.25:.42));if(close.width!==w||close.height!==h){close.width=w;close.height=h}
  cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
  if(!piece){cx.drawImage(comp(cur),0,-y0);return}
  cx.drawImage(I.base,0,-y0);cx.globalAlpha=.62;cx.fillStyle='#fff';cx.fillRect(0,0,w,h);cx.globalAlpha=1;
  const m=masks[piece];if(!m){const p=piece,v=I.v;load(`p-${p}-${v}.webp`).then(i=>{if(I.v===v){masks[p]=i;closeup()}});return}
  const l=mk(w,h),x=l.getContext('2d');x.drawImage(m,0,-y0,w,H);x.globalCompositeOperation='source-in';x.drawImage(comp(cur),0,-y0);cx.drawImage(l,0,0)}
/* change color, sweeping out from a point on the hero */
function theme(k,px,py){if(!I)return;const from=scene;cur=k;const n=comp(k),r=document.documentElement.style;r.setProperty('--b',T[k][2]);r.setProperty('--ink',T[k][3]);
  $$('.sw button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));closeup();$('#said').textContent=T[k][0]+' table';
  const id=++busy;if(calm||px==null){sx.drawImage(n,0,0);return}
  const w=scene.width,h=scene.height,W=hero.clientWidth,H=scene.clientHeight,s=Math.max(W/w,H/h),x=(px-(W-w*s)*.5)/s,y=(py-(H-h*s))/s,R=Math.hypot(Math.max(x,w-x),Math.max(y,h-y)),t0=performance.now();
  (function f(t){if(id!==busy)return;const u=Math.min(1,Math.max(0,(t-t0)/780)),q=1-Math.pow(1-u,2.6);if(u>=1){sx.drawImage(n,0,0);return}sx.save();sx.beginPath();sx.arc(x,y,Math.max(1,R*q),0,7);sx.clip();sx.drawImage(n,0,0);sx.restore();requestAnimationFrame(f)})(t0)}
/* balloons */
T.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='bl';b.setAttribute('aria-label',`Pop the ${t[0].toLowerCase()} balloon`);b.innerHTML=`<img src="assets/b${i+1}.webp" width="336" height="420" alt="" draggable="false">`;const im=b.firstChild,ok=()=>b.classList.add('in');im.complete?ok():im.addEventListener('load',ok);b.style.setProperty('--d',(3.1+i*.47%1.9)+'s');b.style.animationDelay=-i*.9+'s';b.addEventListener('click',()=>pop(i,b));group.append(b)});
function place(){const t=tall.matches,L=t?V:W,hw=hero.clientWidth,hh=hero.clientHeight,q=hero.getBoundingClientRect().top;
  /* phones: keep every balloon between the buttons and the hint, bobbing included */
  const y0=$('.hi .cta').getBoundingClientRect().bottom-q+20,band=$('.hint').getBoundingClientRect().top-q-22-y0;
  /* and keep the cups on the table below the buttons */
  const d=t?Math.max(0,y0-4-(hh-.86*hw)):0;scene.style.height=d?hh+d+'px':'';
  $$('.bl').forEach((b,i)=>{const [x,y,w]=L[i],pw=t?Math.min(hw*w/100,hh*.13*w/21,band*.4*w/21):Math.min(hw*w/100,hh*.19*(w/9.4)),str=pw*(t?.4:.75);
    b.style.setProperty('--w',pw+'px');b.style.setProperty('--x',x+'%');b.style.setProperty('--y',t?y0+(y-39)/19*Math.max(0,band-pw/.8-str)+'px':y+'%');b.style.setProperty('--s',str+'px')});fet.width=hw;fet.height=hh}
let bits=[],fr=0,last=0;
function pop(i,b){const r=b.getBoundingClientRect(),q=hero.getBoundingClientRect(),x=r.left-q.left+r.width/2,y=r.top-q.top+r.height*.45;$('.hint').textContent='Pop another';
  theme(i,x,y);if(calm)return;b.classList.add('gone');setTimeout(()=>b.classList.remove('gone'),1500);
  const c=T[i][1],n=innerWidth<700?56:90;
  for(let k=0;k<16;k++){const a=k/16*6.283+Math.random()*.4,v=420+Math.random()*420;bits.push({x:x+Math.cos(a)*r.width*.32,y:y+Math.sin(a)*r.height*.32,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:r.width*(.08+Math.random()*.12),r:a,vr:(Math.random()-.5)*16,c,l:.7,t:0})}
  for(let k=0;k<n;k++){const a=Math.random()*6.283,v=160+Math.random()*620;bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-260,s:6+Math.random()*8,r:Math.random()*6,vr:(Math.random()-.5)*14,c:k%3?T[(Math.random()*7)|0][1]:'#fff',l:2.4+Math.random()*.6,t:1,f:Math.random()*6})}
  if(!fr){last=performance.now();fr=requestAnimationFrame(rain)}}
function rain(t){const dt=Math.min(.04,(t-last)/1000);last=t;fx.clearRect(0,0,fet.width,fet.height);
  bits=bits.filter(p=>(p.l-=dt)>0&&p.y<fet.height+30);
  for(const p of bits){const g=p.t?Math.exp(-dt*2.3):Math.exp(-dt*3.2);p.vx*=g;p.vy=p.vy*g+(p.t?520:900)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;fx.save();fx.globalAlpha=Math.min(1,p.l*3);fx.translate(p.x,p.y);fx.rotate(p.r);fx.fillStyle=p.c;
    if(p.t){fx.scale(1,Math.abs(Math.cos(p.f+t*.008))*.9+.1);fx.fillRect(-p.s/2,-p.s*.3,p.s,p.s*.6)}else{fx.beginPath();fx.moveTo(-p.s,0);fx.quadraticCurveTo(0,-p.s*.75,p.s,-p.s*.1);fx.quadraticCurveTo(p.s*.1,p.s*.1,-p.s*.2,p.s*.6);fx.closePath();fx.fill()}fx.restore()}
  if(bits.length)fr=requestAnimationFrame(rain);else{fr=0;fx.clearRect(0,0,fet.width,fet.height)}}
/* swatches and pieces */
T.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',t[0]);b.setAttribute('aria-pressed',i===cur);b.style.setProperty('--c',t[2]);b.innerHTML='<i></i>';b.addEventListener('click',()=>theme(i));$('.sw').append(b)});
let pin=null;const pcs=$$('.pieces button'),show=p=>{piece=p;pcs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p));closeup()};
pcs.forEach(b=>{b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{pin=pin===b.dataset.p?null:b.dataset.p;show(pin)});b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(b.dataset.p)});b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')show(pin)})});
/* menu */
const bg=$('.burger'),nav=$('#menu'),sub=$('.sub'),sb=$('.sub>button'),so=v=>{sub.classList.toggle('open',v);sb.setAttribute('aria-expanded',v)};
bg.addEventListener('click',()=>{const v=nav.classList.toggle('open');bg.setAttribute('aria-expanded',v)});sb.addEventListener('click',()=>so(!sub.classList.contains('open')));
document.addEventListener('click',e=>{if(!sub.contains(e.target))so(false);if(!nav.contains(e.target)&&e.target!==bg){nav.classList.remove('open');bg.setAttribute('aria-expanded',false)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){so(false);nav.classList.remove('open');bg.setAttribute('aria-expanded',false)}});
$('form').addEventListener('submit',e=>{e.preventDefault();$('.done').textContent='This is a design preview. Please contact J & L Distributors at 910-997-2120.'});
place();view();document.fonts&&document.fonts.ready.then(place);addEventListener('resize',()=>{place();view()});
})();
