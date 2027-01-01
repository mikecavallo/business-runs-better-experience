'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};

/* ---------- the word, grown from brow hair ---------- */
const cv=$('#word'),cx=cv.getContext('2d'),say=$('#say'),autoB=$('#auto');
const INK=['#16100f','#1f1614','#2a1d1a','#0f0a0a','#35241f'];
let W,H,R,clean,strayC,strays=[],bits=[],dirty=true,total=1,left=0,done=false,grow=1,fs,box;
const th={x:-200,y:0,tx:-200,ty:0,a:0,roll:0,len:200,held:false,open:1};let auto=null,raf=0,vis=true,intro=!calm;

function hair(c,x,y,a,l,w,b){const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l,mx=x+Math.cos(a-b)*l*.55,my=y+Math.sin(a-b)*l*.55;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(mx,my,ex,ey);c.stroke()}
function build(){
 const r=cv.getBoundingClientRect(),z=$('#room').getBoundingClientRect();W=Math.round(r.width);H=Math.round(r.height);if(W<50||H<50)return;const T0=z.top-r.top,TH=z.height;
 R=Math.min(2,devicePixelRatio||1);cv.width=W*R;cv.height=H*R;seed=7;
 const m=document.createElement('canvas'),q=3,mw=m.width=Math.ceil(W/q),mh=m.height=Math.ceil(H/q),mc=m.getContext('2d',{willReadFrequently:true});
 const pad=W<761?14:Math.max(40,W*.05);cx.setTransform(1,0,0,1,0,0);cx.font='400 100px Shrikhand';const LN=W<761?['Yes!','Brows']:['Yes!'];const ms=LN.map(k=>cx.measureText(k));let t=ms[0];
 const ln=ms.map((m,i)=>({s:LN[i],l:m.actualBoundingBoxLeft/100,w:(m.actualBoundingBoxLeft+m.actualBoundingBoxRight)/100,u:m.actualBoundingBoxAscent/100,d:m.actualBoundingBoxDescent/100}));
 const mh0=TH-(W<761?50:64),gap=.1,first=(W-pad*2);let sz=ln.map(a=>first/a.w),tot=z=>ln.reduce((v,a,i)=>v+(a.u+a.d)*z[i],0)+gap*(z.length-1)*Math.min(...z);
 const sc=Math.min(1,mh0/tot(sz));sz=sz.map(z=>z*sc);let yy=T0+(TH-tot(sz))/2;const bw=Math.max(...ln.map((a,i)=>a.w*sz[i]));
 const bx=(W<761||1)?(W-bw)/2:pad;const pos=ln.map((a,i)=>{const o={s:a.s,z:sz[i],x:bx+a.l*sz[i],y:yy+a.u*sz[i]};yy+=(a.u+a.d)*sz[i]+gap*Math.min(...sz);return o});
 fs=W<761?sz[0]*1.15:sz[0];box={x:bx,y:T0+(TH-tot(sz))/2,w:bw,h:tot(sz)};
 const draw=c=>{for(const o of pos){c.font=`400 ${o.z}px Shrikhand`;c.fillText(o.s,o.x,o.y)}};
 mc.scale(1/q,1/q);draw(mc);
 /* distance to the letter edge, inside and out (two pass) */
 const px=mc.getImageData(0,0,mw,mh).data,n=mw*mh,D=new Float32Array(n),O=new Float32Array(n);
 for(let i=0;i<n;i++){const s=px[i*4+3]>127;D[i]=s?1e4:0;O[i]=s?0:1e4}
 const pass=A=>{for(let y=1;y<mh;y++)for(let x=1;x<mw-1;x++){const i=y*mw+x;A[i]=Math.min(A[i],A[i-1]+1,A[i-mw]+1,A[i-mw-1]+1.41,A[i-mw+1]+1.41)}
  for(let y=mh-2;y>=0;y--)for(let x=mw-2;x>0;x--){const i=y*mw+x;A[i]=Math.min(A[i],A[i+1]+1,A[i+mw]+1,A[i+mw+1]+1.41,A[i+mw-1]+1.41)}};pass(D);pass(O);
 const S=(x,y)=>{const i=clamp(y/q|0,0,mh-1)*mw+clamp(x/q|0,0,mw-1);return(D[i]-O[i])*q};
 const grad=(x,y)=>{const e=q*3;return Math.atan2(S(x,y+e)-S(x,y-e),S(x+e,y)-S(x-e,y))};
 const u=fs/560;
 /* hairs run along each stroke, leaning up and out like a brow */
 const flow=(x,y)=>{let a=grad(x,y)+Math.PI/2;if(Math.cos(a-(-1.05))<0)a+=Math.PI;return a};
 clean=document.createElement('canvas');clean.width=cv.width;clean.height=cv.height;let c=clean.getContext('2d');c.scale(R,R);c.fillStyle='#1a1211';draw(c);
 c.globalCompositeOperation='source-atop';c.lineCap='round';
 const N=W<761?6500:13000;
 for(let i=0,g=0;i<N&&g<N*6;g++){const x=box.x+rnd()*box.w,y=box.y+rnd()*box.h;if(S(x,y)<1)continue;i++;
  const k=rnd();c.strokeStyle=k<.58?INK[i%4]:k<.86?'#3f2c27':k<.97?'#5b423a':'#87675a';c.globalAlpha=k<.58?.95:.6;
  hair(c,x,y,flow(x,y)+(rnd()-.5)*.2,(40+rnd()*64)*u+6,(.7+rnd()*1.25)*Math.max(.6,u),(rnd()-.5)*.32)}
 c.globalAlpha=1;
 strays=[];const B=Math.min(54*u+6,46),M=W<761?1150:1900;
 for(let i=0,g=0;i<M&&g<M*40;g++){const x=box.x-B+rnd()*(box.w+B*2),y=box.y-B+rnd()*(box.h+B*2),s=S(x,y);if(s>5||s<-B)continue;if(rnd()>Math.pow(1+Math.min(0,s)/B,1.7))continue;i++;
  let f=flow(x,y),out=grad(x,y)+Math.PI;let dx=Math.cos(f)*1+Math.cos(out)*.75,dy=Math.sin(f)+Math.sin(out)*.75;
  strays.push({x,y,a:Math.atan2(dy,dx)+(rnd()-.5)*.9,l:(13+rnd()*30)*u+6,w:(.8+rnd()*.9)*Math.max(.75,u),b:(rnd()-.5)*.9,c:INK[i%5],on:true})}
 total=left=strays.length;strayC=document.createElement('canvas');strayC.width=cv.width;strayC.height=cv.height;dirty=true;done=false;bits=[];
 th.len=W<761?box.h*1.2:box.h*1.16;if(!th.placed){th.placed=1;th.x=th.tx=calm?box.x+box.w*.36:-120;th.y=th.ty=box.y+box.h*.5}
}
function paintStrays(){const c=strayC.getContext('2d');c.setTransform(R,0,0,R,0,0);c.clearRect(0,0,W,H);c.lineCap='round';
 for(const k of INK){c.strokeStyle=k;for(const s of strays)if(s.on&&s.c===k)hair(c,s.x,s.y,s.a,s.l*grow,s.w,s.b)}dirty=false}
/* where the thread is twisted tight: the middle part, along its length */
function pluck(){const ca=Math.cos(th.a),sa=Math.sin(th.a),hl=th.len*.5,rw=W<761?15:20;let hit=0;
 const vx=th.x-th.px,vy=th.y-th.py,sp=Math.hypot(vx,vy),steps=Math.max(1,Math.ceil(sp/rw));
 for(const s of strays){if(!s.on)continue;const mx=s.x+Math.cos(s.a)*s.l*.4,my=s.y+Math.sin(s.a)*s.l*.4;
  for(let k=1;k<=steps;k++){const dx=mx-(th.px+vx*k/steps),dy=my-(th.py+vy*k/steps),al=dx*-sa+dy*ca,ac=dx*ca+dy*sa;
   if(Math.abs(al)<hl+30&&Math.abs(ac)<rw){s.on=false;hit++;left--;
    if(bits.length<420)bits.push({x:mx,y:my,a:s.a,l:s.l,w:s.w,c:s.c,vx:vx*.28+(Math.random()-.5)*3.4,vy:vy*.15-2-Math.random()*4.5,va:(Math.random()-.5)*.34,t:0});break}}}
 if(hit)dirty=true;
 if(!done&&left<total*.045)finish()}
function finish(){done=true;for(const s of strays)if(s.on){s.on=false;bits.push({x:s.x,y:s.y,a:s.a,l:s.l,w:s.w,c:s.c,vx:(Math.random()-.5)*3,vy:-2-Math.random()*3,va:.1,t:0})}left=0;dirty=true;say.textContent='Clean lines.';autoB.textContent='Let it grow back'}
function thread(c){const L=th.len,ca=th.a;c.save();c.translate(th.x,th.y);c.rotate(ca);c.lineCap='round';c.lineJoin='round';
 const tw=L*.27,am=W<761?5:7;const pts=sg=>{const p=[];for(let i=-60;i<=60;i++){const v=i/60*L*.56,d=Math.max(0,Math.abs(v)-tw),open=Math.pow(d/(L*.56-tw),1.25)*(W<761?24:46);
  const ph=v/(W<761?9:13)+th.roll,tws=Math.sin(ph)*am*(1-clamp(d/30,0,1)*.9);p.push([sg*(tws+(v>0?1:-1)*open),v,Math.cos(ph)])}return p};
 for(const sg of[1,-1]){const p=pts(sg);const go=(o)=>{c.beginPath();p.forEach((a,i)=>i?c.lineTo(a[0]+o,a[1]+o):c.moveTo(a[0]+o,a[1]+o));c.stroke()};
  c.strokeStyle='rgba(50,45,120,.28)';c.lineWidth=5;go(5);
  c.strokeStyle=sg>0?'#e6e4f4':'#fff';c.lineWidth=W<761?3.6:4.6;go(0)}
 /* cotton plies */
 c.strokeStyle='rgba(95,90,140,.45)';c.lineWidth=1;for(const sg of[1,-1]){const p=pts(sg);c.beginPath();for(let i=0;i<p.length-1;i++){const[x,y]=p[i];c.moveTo(x-1.6,y-1.4);c.lineTo(x+1.6,y+1.4)}c.stroke()}
 c.strokeStyle='#fff';c.lineWidth=W<761?3.6:4.6;for(const e of[-1,1]){const w=W<761?24:46;c.beginPath();c.ellipse(0,e*L*.56,w,w*.5,0,e<0?Math.PI:0,e<0?Math.PI*2:Math.PI);c.stroke()}
 c.restore()}
function frame(now){raf=0;if(!vis||!clean)return;
 const pr={x:th.x,y:th.y};
 if(intro&&!th.held){if(!th.t0)th.t0=now;const t=clamp((now-th.t0-700)/1900,0,1),e=t*t*(3-2*t);th.tx=mix(-120,box.x+box.w*(W<761?.4:.34),e);th.ty=box.y+box.h*.5;if(t>=1)intro=false}
 if(auto){const t=clamp((now-auto.t)/auto.d,0,1);th.tx=mix(auto.x,box.x+box.w+90,t);th.ty=box.y+box.h*(.5+.06*Math.sin(t*16));if(t>=1){auto=null;if(!done)finish()}}
 th.x+=(th.tx-th.x)*.34;th.y+=(th.ty-th.y)*.34;th.px=pr.x;th.py=pr.y;const vx=th.x-pr.x,vy=th.y-pr.y,sp=Math.hypot(vx,vy);
 /* the thread turns to face the way it is pulled */
 let want=0;if(sp>1.5){want=Math.atan2(vy,vx);if(want>Math.PI/2)want-=Math.PI;if(want<-Math.PI/2)want+=Math.PI;if(W<761)want*=.5}else want=th.a*.9;th.a+=clamp(want-th.a,-.11,.11);
 th.roll+=vx*.09+vy*.05;if(sp>.25)pluck();
 if(grow<1){grow=Math.min(1,grow+.022);dirty=true}
 if(dirty)paintStrays();
 cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(clean,0,0);cx.drawImage(strayC,0,0);cx.setTransform(R,0,0,R,0,0);cx.lineCap='round';
 for(const b of bits){b.t++;b.vy+=.32;b.vx*=.985;b.x+=b.vx;b.y+=b.vy;b.a+=b.va;cx.strokeStyle=b.c;cx.globalAlpha=1;hair(cx,b.x,b.y,b.a,b.l,b.w,.3)}
 bits=bits.filter(b=>b.y<H+40);thread(cx);
 if(intro||auto||th.held||sp>.05||bits.length||grow<1||dirty)raf=requestAnimationFrame(frame)}
const go=()=>{if(!raf)raf=requestAnimationFrame(frame)};
const at=e=>{const r=cv.getBoundingClientRect();th.tx=e.clientX-r.left;th.ty=clamp(e.clientY-r.top,0,H);go()};
cv.addEventListener('pointerdown',e=>{th.held=true;intro=false;auto=null;try{cv.setPointerCapture(e.pointerId)}catch(_){}at(e)});
cv.addEventListener('pointermove',e=>{if(th.held)at(e)});
const drop=()=>{th.held=false;go()};cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop);
function regrow(){seed=Math.floor(Math.random()*1e6)+5;for(const s of strays)s.on=true;left=total;done=false;grow=calm?1:0;dirty=true;say.textContent='Drag the thread across the letters.';autoB.textContent='Thread it for me';go()}
autoB.addEventListener('click',()=>{if(done){regrow();return}intro=false;
 if(calm){for(const s of strays)s.on=false;left=0;done=true;dirty=true;say.textContent='Clean lines.';autoB.textContent='Let it grow back';go();return}
 auto={t:performance.now(),d:W<761?2300:3000,x:-90};th.tx=th.x=-90;th.px=-90;go()});
let rt;const rebuild=()=>{const k=done;build();if(k){strays.forEach(s=>s.on=false);left=0;done=true}go()};
let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{if(innerWidth===lw&&Math.abs(innerHeight-lh)<120)return;lw=innerWidth;lh=innerHeight;clearTimeout(rt);rt=setTimeout(rebuild,150)});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)go()}).observe(cv);
document.fonts.load('100px Shrikhand','Yes!').catch(()=>{}).then(()=>{build();go()});

/* ---------- six taut threads that ring when you cross them ---------- */
(()=>{const ul=$('.strings'),li=$$('.strings li'),c=document.createElement('canvas'),g=c.getContext('2d');c.setAttribute('aria-hidden','true');ul.append(c);
 let w,h,ys=[],st=li.map(()=>({a:0,t:0,x:.5,s:1})),run=0,ly=null,lx=0;
 const size=()=>{const r=Math.min(2,devicePixelRatio||1);w=ul.clientWidth;h=ul.clientHeight;c.width=w*r;c.height=(h+40)*r;c.style.height=h+40+'px';g.setTransform(r,0,0,r,0,0);ys=li.map(l=>l.offsetTop+l.offsetHeight);draw(0)};
 const draw=now=>{g.clearRect(0,0,w,h+40);let live=false;ys.forEach((y,i)=>{const s=st[i],t=(now-s.t)/1000,am=s.a*Math.exp(-t*2.6);g.beginPath();
   if(am>.25&&t>=0){live=true;const n=90;for(let k=0;k<=n;k++){const u=k/n;let v=0;for(let m=1;m<5;m++)v+=Math.sin(m*Math.PI*s.x)*Math.sin(m*Math.PI*u)*Math.cos(t*m*34)/(m*m)*1.2;g.lineTo(u*w,y+v*am*s.s)}}else{g.moveTo(0,y);g.lineTo(w,y)}
   g.strokeStyle='#1fb932';g.lineWidth=4;g.stroke();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=4;g.setLineDash([2,6]);g.stroke();g.setLineDash([])});
  if(live)run=requestAnimationFrame(draw);else run=0};
 const ring=(i,x,a,s)=>{if(calm)return;st[i]={a,t:performance.now(),x:clamp(x,.06,.94),s};if(!run)run=requestAnimationFrame(draw)};
 ul.addEventListener('pointermove',e=>{const r=ul.getBoundingClientRect(),y=e.clientY-r.top,x=(e.clientX-r.left)/w;if(ly!==null)ys.forEach((s,i)=>{if((ly-s)*(y-s)<0)ring(i,x,clamp(Math.abs(y-ly)*1.1,7,20),y>ly?1:-1)});ly=y});
 ul.addEventListener('pointerleave',()=>ly=null);
 li.forEach((l,i)=>l.addEventListener('click',e=>ring(i,e.clientX/w,17,1)));
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();li.forEach((_,i)=>setTimeout(()=>ring(i,i%2?.75:.25,11,1),i*110))}},{threshold:.35}).observe(ul);
 new ResizeObserver(size).observe(ul);document.fonts.ready.then(size)})();

/* ---------- tags on a thread ---------- */
(()=>{const line=$('.line'),path=$('.cord path'),T=$$('.tag').map((el,i)=>({el,a:0,v:0,h:false,i}));let run=0;
 const hang=()=>{const w=line.clientWidth;if(innerWidth<761){path.setAttribute('d',`M0 16Q${w/2} 30 ${w} 16`);return}
  const L=line.getBoundingClientRect(),P=T.map(t=>[t.el.offsetLeft+t.el.offsetWidth/2,44]);path.setAttribute('d',`M0 8L${P.map(p=>p.join(' ')).join('L')}L${w} 8`)};
 const tick=()=>{run=0;let live=false;for(const t of T){if(!t.h){t.v+=-t.a*.011;t.v*=.985;t.a+=t.v}t.el.style.transform=`rotate(${t.a.toFixed(3)}rad)`;if(t.h||Math.abs(t.v)>.0002||Math.abs(t.a)>.002)live=true}if(live)run=requestAnimationFrame(tick)};
 const go=()=>{if(!run)run=requestAnimationFrame(tick)};
 for(const t of T){let sx,la,lt;t.el.addEventListener('pointerdown',e=>{t.h=true;sx=e.clientX;la=t.a;t.b=t.a;try{t.el.setPointerCapture(e.pointerId)}catch(_){}go()});
  t.el.addEventListener('pointermove',e=>{if(t.h){const n=clamp(t.b-(e.clientX-sx)/250,-.7,.7);t.v=mix(t.v,n-t.a,.5);t.a=n}else if(e.pointerType==='mouse'&&!calm){t.v=clamp(t.v-e.movementX*.00035,-.05,.05);go()}});
  const up=()=>{if(!t.h)return;t.h=false;t.v=clamp(t.v,-.07,.07);if(calm){t.a=t.v=0}go()};t.el.addEventListener('pointerup',up);t.el.addEventListener('pointercancel',up);
  t.el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t.v=calm?0:.05;go()}})}
 if(!calm)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();T.forEach((t,i)=>{t.v=(i%2?-1:1)*(.022+i*.004)});go()}},{threshold:.3}).observe(line);
 hang();new ResizeObserver(hang).observe(line)})();

/* ---------- the week ---------- */
(()=>{const D=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',hour:'numeric',minute:'numeric',month:'numeric',day:'numeric',year:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 const now=+p.hour+p.minute/60,y=+p.year,key=`${p.month}-${p.day}`;
 const a=y%19,b=y/100|0,c=y%100,d=b/4|0,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c/4|0,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,z=h+l-7*m+114,easter=`${z/31|0}-${z%31+1}`;
 const n1=new Date(Date.UTC(y,10,1)).getUTCDay(),tg=1+(11-n1)%7+21;
 const noon=['1-1',`11-${tg+1}`,'12-26'].includes(key),shut=[easter,`11-${tg}`,'12-25'].includes(key);
 const lab=(v,s)=>s?(v===12?'Noon':(v>12?v-12:v)+(v>11?'pm':'am')):(v===12?'Noon':(v>12?v-12:v)+':00'+(v>11?'pm':'am'));
 const short=innerWidth<761;let today;
 $('#week').innerHTML=D.map((n,i)=>{const t=n===p.weekday,s=i===6?[12,19]:[10,20];if(t){if(noon)s[0]=12;today=s}const q=v=>(v-10)/10*100;
  return `<li class="${t?'td':''}"><span class="d">${short?n.slice(0,3):n}</span><span class="tr"><span class="hr" style="--a:${q(s[0])}%;--w:${q(s[1])-q(s[0])}%">${t&&shut?'<span>Closed today</span>':`<span>${lab(s[0])}</span><span>${lab(s[1])}</span>`}</span>${t&&!shut&&now>s[0]&&now<s[1]?`<span class="now" style="left:${q(now)}%"></span>`:''}</span></li>`}).join('');
 const o=$('#open');if(shut)o.textContent='Closed for the holiday today';else if(now>=today[0]&&now<today[1])o.textContent=`Open today until ${lab(today[1],1)}`;else if(now<today[0])o.textContent=`Opening today at ${lab(today[0],1).replace('Noon','noon')}`})();

/* ---------- small things ---------- */
const mb=$('.menu'),mn=$('#mnav');const tog=v=>{mn.hidden=!v;mb.setAttribute('aria-expanded',v)};mb.addEventListener('click',()=>tog(mn.hidden));mn.addEventListener('click',e=>{if(e.target.closest('a'))tog(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&!mn.hidden){tog(false);mb.focus()}});
$$('[data-s]').forEach(a=>a.addEventListener('click',()=>{$('#subj').value=a.dataset.s}));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#fnote').textContent='This is a design preview. Please contact Yes! Brows at (336) 584-1217.'});
