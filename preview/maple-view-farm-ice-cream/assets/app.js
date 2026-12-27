(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const F=[['Vanilla','vanilla'],['Chocolate','chocolate'],['Strawberry','strawberry'],['Butter Pecan','butter-pecan'],['Honey Toasted Almond','honey-almond'],['Double Chocolate','double-chocolate'],['Coffee','coffee'],['Cookies & Cream','cookies-cream'],['Cookie Dough','cookie-dough'],['Banana','banana'],['Carolina Crunch','carolina-crunch'],['Mint Chocolate Chip','mint-chip'],['Pumpkin','pumpkin'],['Maple','maple'],['Rum Raisin','rum-raisin'],['S’mores','s-mores'],['Rocky Road','rocky-road'],['Sweet potato','sweet-potato']];
document.addEventListener('click',e=>{const a=e.target.closest('[data-still]');if(a)e.preventDefault()});
/* menu */
const bg=$('.burger'),nav=$('#nav'),menu=o=>{nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu'};
bg.onclick=()=>menu(!nav.classList.contains('open'));nav.addEventListener('click',e=>e.target.closest('a')&&menu(false));addEventListener('keydown',e=>{if(e.key=='Escape'&&nav.classList.contains('open')){menu(false);bg.focus()}});

/* ---------- the cone ---------- */
const hero=$('.hero'),cv=$('canvas',hero),X=cv.getContext('2d'),say=t=>$('.live').textContent=t,again=$('.again');
const PITCH=1.16,U=620/3,MAX=5;                  // the fifth scoop is one too many
const art={},shade={},load=n=>art[n]||(art[n]=new Promise(r=>{const i=new Image;i.onload=()=>{art[n]=i;r(i);draw()};i.onerror=()=>{delete art[n]};i.src='assets/'+n+'.webp'}));
const got=n=>art[n]instanceof Image?art[n]:null;
// a copy with the shadow of whatever sits on top, made once per picture
const under=(n,cy,ry)=>{if(shade[n])return shade[n];const im=got(n),c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.translate(im.width/2,cy);x.scale(1,ry);const g=x.createRadialGradient(0,0,0,0,0,im.width*.47);g.addColorStop(0,'rgba(30,8,14,.72)');g.addColorStop(.62,'rgba(30,8,14,.5)');g.addColorStop(1,'rgba(30,8,14,0)');x.fillStyle=g;x.fillRect(-im.width,-im.height*3,im.width*2,im.height*6);return shade[n]=c};
let W=0,H=0,D=1,R0=1,R=1,zoom=1,bx,by,S=[],off=[],lean=0,vl=0,tip=false,raf=0,last=0,T=0;
function size(){D=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;const wide=innerWidth>900;
  const cornTop=wide?H-$('.corn').offsetHeight:H-118;bx=W*.5;by=wide?cornTop-H*.045:H-49-112*1.12;R0=Math.min(by/(wide?3.85:3.66),W*(wide?.205:.27));draw()}
const goal=()=>S.length>3?.75:1,rest=i=>{let y=.30;for(let k=0;k<i;k++)y+=PITCH*(1-S[k].q*.8);return y};
function scoop(s,topped){const k=R/U,a=got('s-'+s.f);
  if(a)X.drawImage(topped?under('s-'+s.f,70,.3):a,-310*k,-268*k,620*k,496*k);
  else{const m=got('minis');if(m)X.drawImage(m,s.i*128,0,128,102,-310*k,-268*k,620*k,496*k)}}
function draw(){
  if(!W)return;X.setTransform(D,0,0,D,0,0);X.clearRect(0,0,W,H);const cone=got('cone');if(!cone)return;R=R0*zoom;
  const kc=R/(960/4.6);X.save();X.translate(bx,by);X.rotate(Math.max(-.12,Math.min(.12,lean*.25)));X.drawImage(S.length&&S[0].h<.6?under('cone',96,.22):cone,-240*kc,-122*kc,480*kc,960*kc);
  S.forEach((s,i)=>{const top=S[i+1],r=rest(i)+s.h,q=s.q,t=lean*(i+1)*.42;
    X.save();X.translate(Math.sin(t)*r*R+s.x*R,-Math.cos(t)*r*R);X.rotate(t+s.r);X.translate(0,.42*R);X.scale(1+q*.55,1-q);X.translate(0,-.42*R);scoop(s,top&&top.h<.7);X.restore()});
  X.restore();
  off.forEach(s=>{X.save();X.translate(s.px,s.py);X.rotate(s.a);scoop(s);X.restore()});
}
function spill(){ // hand every scoop its own path, away from the headline
  S.forEach((s,i)=>{const t=lean*(i+1)*.42,r=rest(i)+s.h,b=Math.max(-.12,Math.min(.12,lean*.25)),x=Math.sin(t)*r*R+s.x*R,y=-Math.cos(t)*r*R;off.push({f:s.f,i:s.i,px:bx+x*Math.cos(b)-y*Math.sin(b),py:by+x*Math.sin(b)+y*Math.cos(b),a:t+s.r+b,vx:R*(1.0+i*.75),vy:-R*(1.2+i*.35),va:.9+i*.45})});
  S=[];tip=false;vl=-1.6;count();say('Too tall! The cone tipped over. Pick a flavor to start again.')}
function step(t){
  let dt=Math.min((t-last)/1000,.034);last=t;T+=dt;let live=false;const z=goal();
  if(Math.abs(zoom-z)>.001){zoom+=(z-zoom)*Math.min(1,dt*7);live=true}else zoom=z;
  for(let n=0;n<3;n++){const d=dt/3;
    S.forEach((s,i)=>{
      if(s.air){s.v-=26*d;s.h+=s.v*d;if(s.h<=0){const hit=-s.v;s.h=0;s.air=false;s.v=0;s.w=hit*.62;for(let j=i-1,f=.45;j>=0;j--,f*=.6)S[j].w+=hit*f;vl+=(i%2?-.32:.32)*(1+i*.45);if(i==MAX-1){tip=true;vl=.5}}}
      s.w+=(-250*s.q-13*s.w)*d;s.q=Math.max(-.16,Math.min(.34,s.q+s.w*d));if(s.air||Math.abs(s.q)>.0015||Math.abs(s.w)>.01)live=true});
    if(tip)vl+=(5.5*lean+.55)*d;else vl+=(-(S.length>3?26:70)*lean-(S.length>3?1.5:3.6)*vl)*d;
    lean+=vl*d;if(tip&&lean>.36){spill();break}
    off.forEach(s=>{s.vy+=R0*17*d;s.px+=s.vx*d;s.py+=s.vy*d;s.a+=s.va*d})}
  off=off.filter(s=>s.py<H+R*2);if(off.length||tip||Math.abs(lean)>.0008||Math.abs(vl)>.004)live=true;
  draw();if(live)raf=requestAnimationFrame(step);else{raf=0;lean=vl=0;S.forEach(s=>s.q=s.w=0);draw()}
}
const go=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
function count(){hero.dataset.n=Math.min(S.length,4);again.disabled=!S.length;$$('.fl li').forEach((l,i)=>l.classList.toggle('on',S.some(s=>s.i==i)))}
let touched=false;
function add(i){
  touched=true;if(tip||S.length>=MAX)return;load('s-'+F[i][1]);const n=S.length;
  if(still&&n==MAX-1){S=[];count();draw();say('Too tall! The cone tipped over. Pick a flavor to start again.');return}
  S.push({f:F[i][1],i,x:[.02,-.06,.05,-.05,.10][n],r:[-.03,.05,-.06,.04,.08][n],h:still?0:by/(R0*zoom)+.5-rest(n),v:0,q:0,w:0,air:!still});
  count();say(F[i][0]+'. '+(n?n+1+' scoops on the cone.':'1 scoop on the cone.'));if(still){zoom=goal();draw()}else go()}
const uls=$$('.fl');F.forEach(([n,f],i)=>{const l=document.createElement('li'),b=document.createElement('button'),k=document.createElement('i');b.type='button';k.style.setProperty('--i',i);b.append(k,n);b.onclick=()=>add(i);b.onpointerenter=b.onfocus=b.onpointerdown=()=>load('s-'+f);l.append(b);uls[i<12?0:1].append(l)});
again.onclick=()=>{touched=true;S=[];off=[];tip=false;lean=vl=0;count();zoom=1;draw();say('New cone.');$('.fl button').focus({preventScroll:true})};
const row=$('.row'),more=$('.more'),end=()=>{const e=row.scrollLeft+row.clientWidth>row.scrollWidth-8;more.firstChild.style.transform=e?'rotate(180deg)':'';more.setAttribute('aria-label',e?'Back to the first flavors':'Show more flavors');return e};
more.onclick=()=>row.scrollTo({left:end()?0:row.scrollLeft+row.clientWidth*.75,behavior:still?'auto':'smooth'});row.addEventListener('scroll',end,{passive:true});
Promise.all([load('cone'),load('minis')]).then(()=>{size();document.documentElement.dataset.ready=1;
  // one strawberry scoop drops in by itself, so the cone explains the list
  load('s-strawberry').then(()=>setTimeout(()=>{if(!touched){add(2);say('')}},500))});count();
addEventListener('resize',size);
// fetch the rest quietly, one after another, once the page itself is in
addEventListener('load',()=>setTimeout(async()=>{for(const[,f]of F)await Promise.race([load('s-'+f),new Promise(r=>setTimeout(r,4000))])},600));

/* catering list and its little cones */
$$('.acc h4 button').forEach(b=>{const f=$('#'+b.getAttribute('aria-controls'));if(b.getAttribute('aria-expanded')=='true')f.classList.add('open');
  b.onclick=()=>{const o=b.getAttribute('aria-expanded')!='true';$$('.acc h4 button').forEach(c=>{const y=c==b&&o;c.setAttribute('aria-expanded',y);$('#'+c.getAttribute('aria-controls')).classList.toggle('open',y)})}});
$$('.cones span').forEach(s=>{const mk=(src,w,x,y)=>{const i=new Image;i.loading='lazy';i.alt='';i.src='assets/'+src+'.webp';i.style.cssText=`width:${w}px;left:${x}px;bottom:${y}px`;s.append(i)};mk('cone',84,4,-14);s.dataset.c.split(',').forEach((c,n)=>mk('s-'+F[c][1],108,-8,99+n*39))});

/* ear tags */
const tags=[['Allison Nichols-Clapper','Maple View Farm Ice Cream','Manager & Partner'],['Ross B. Poore','Maple View Farm Ice Cream','Partner'],['Peggy Hopkins','Maple View Farm Ice Cream Office Manager'],['Susan S. Nichols','Maple View Agricultural Educational Center','Coordinator'],['Hank D. Clapper','Maple View Agricultural Educational Center']];
const swing=(el,amp,o=1)=>{if(still)return;el.getAnimations().forEach(a=>a.cancel());const k=[];for(let i=0;i<=24;i++){const t=i/24;k.push({transform:`rotate(${(amp*Math.exp(-3.6*t)*Math.sin(t*o*6.283*2.5)).toFixed(2)}deg)`})}k[24]={transform:'rotate(0deg)'};el.animate(k,{duration:1500})};
tags.forEach(([n,...r])=>{const l=document.createElement('li'),b=document.createElement('button');b.type='button';b.innerHTML='<svg viewBox="0 0 220 330" preserveAspectRatio="none" aria-hidden="true"><path fill="#ffcf24" d="M86 24Q88 2 110 2T134 24L141 58Q143 66 152 70L203 93Q217 99 217 116V304Q217 328 193 328H27Q3 328 3 304V116Q3 99 17 93L68 70Q77 66 79 58Z"/><ellipse cx="110" cy="33" rx="15" ry="16" fill="#d99a00"/><ellipse cx="110" cy="33" rx="8" ry="8.5" fill="#14233b"/></svg>';
  const h=document.createElement('b');h.textContent=n;b.append(h);r.forEach(x=>{const s=document.createElement('span');s.textContent=x;b.append(s)});b.onpointerenter=e=>e.pointerType=='mouse'&&swing(b,7);b.onclick=()=>swing(b,13);l.append(b);$('.tags').append(l)});

/* milk shelf: nudge one and the neighbours rock too */
[['Whole Milk','whole',285,1],['Skim Milk','skim',290,1],['Low Fat Milk','lowfat',285,1],['Heavy Cream','cream',192,.9],['Chocolate Milk','choc',191,.9],['Half and Half','half',192,.9],['Buttermilk','butter',190,.9],['Eggnog (seasonal)','eggnog',163,.78]].forEach(([n,f,w,z])=>{const l=document.createElement('li'),b=document.createElement('button'),i=new Image,e=document.createElement('em');b.type='button';i.loading='lazy';i.width=w;i.height=480;i.alt='';i.style.setProperty('--s',z);i.src='assets/m-'+f+'.webp';b.append(i,e,n);l.append(b);$('.shelf').append(l);
  const rock=a=>{const A=$$('.shelf img'),k=A.indexOf(i);[[0,a],[1,a*.45],[-1,-a*.45],[2,a*.18],[-2,-a*.18]].forEach(([d,v])=>{const m=A[k+d];if(m)setTimeout(()=>swing(m,v),Math.abs(d)*70)})};b.onclick=()=>rock(9);b.onpointerenter=e=>e.pointerType=='mouse'&&swing(i,4)});

/* the form is only a picture of a form */
$('form').addEventListener('submit',e=>{e.preventDefault();$('.said').textContent='This is a design preview. Please contact Maple View Farm Ice Cream at (919) 960-5535.'});
})();
