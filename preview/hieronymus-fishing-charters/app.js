(()=>{"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// key,name,trip(n=4 hour list, o=farther out),how,world x,depth 0..1,size,speed
const F=[
['trout','Speckled trout','n','On the half day list.',.07,.42,.2,9],['drum','Red drum','n','On the half day list.',.17,.66,.25,8],['striper','Striped bass','n','In season.',.225,.24,.23,9],['flounder','Flounder','n','Bottom fish for them, when in season.',.285,.9,.17,5],
['spanish','Spanish mackerel','n','Troll for them.',.335,.2,.24,16],['blue','Bluefish','n','Troll for them.',.405,.44,.23,14],['seabass','Sea bass','n','Bottom fish for them.',.437,.87,.17,5],['bonito','Atlantic bonito','n','Troll for them.',.475,.21,.23,16],['shark','Shark','n','Drift fish for them.',.515,.72,.32,9],
['albacore','False albacore','n','Troll for them.',.57,.36,.25,17],['cobia','Cobia','n','Troll for them.',.625,.68,.29,10],['king','King mackerel','n','Troll for them. A better chance on the 6 and 8 hour trips.',.655,.24,.35,15],
['snapper','Snapper','o','Bottom fish for them.',.70,.88,.18,5],['jack','Jack','o','Different kinds, farther out.',.758,.5,.2,12],['mahi','Mahi mahi','o','Farther out, in the 5-20 mile range.',.79,.2,.27,15],['grouper','Grouper','o','Bottom fish for them.',.822,.86,.23,5],
['barracuda','Barracuda','o','Farther out, in the 5-20 mile range.',.888,.47,.3,13],['grunt','Grunt','o','Bottom fish for them.',.93,.88,.15,6],['sailfish','Sailfish','o','A possible, in the 5-20 mile range.',.945,.17,.34,18]
].map((a,i)=>({k:a[0],n:a[1],t:a[2],h:a[3],hx:a[4],d:a[5],s:a[6],v:a[7],i,ph:i*1.7,dir:i%3?-1:1,face:i%3?-1:1,off:0,im:null,x:0,y:0,w:0,hgt:0}));
const by=k=>F.find(f=>f.k===k),trip=f=>f.t==='n'?'On the 4 hour trip.':'On the 6 and 8 hour trips.';
const picks=new Set;
/* ---------- sea ---------- */
const sea=$('#sea'),cv=$('#cv'),c=cv.getContext('2d'),fl=$('#fl'),cue=$('#cue');
let W=0,H=0,sy=0,by0=0,ww=0,small=false,p=.03,tp=.36,sel=null,line=0,floor=null,water=null,t=0,last=0,on=true,hot=null,run=false,slow=0,step=0,ready=0,inkw=0;
const L=(a,b,x)=>a+(b-a)*x,cl=(x,a,b)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const depth=u=>{ // sea floor, 0 = surface, 1 = deepest
  let d=L(.62,.76,sm(0,.12,u));d-=.14*Math.exp(-(((u-.14)/.035)**2));d+=.07*Math.exp(-(((u-.24)/.03)**2));d=L(d,.92,sm(.26,.50,u));d=L(d,1,sm(.55,.9,u));
  return d+.012*Math.sin(u*46)+.008*Math.sin(u*97+1)-.05*Math.exp(-(((u-.70)/.018)**2))-.065*Math.exp(-(((u-.84)/.022)**2))-.035*Math.exp(-(((u-.93)/.014)**2))};
const fy=u=>sy+(by0-sy)*depth(u);
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function build(){
  const r=sea.getBoundingClientRect();W=Math.round(r.width);H=Math.round(r.height);small=W<700;const dpr=Math.min(devicePixelRatio||1,small?2:1.5)*(slow?.7:1);
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);c.setTransform(cv.width/W,0,0,cv.height/H,0,0);
  const say=$('.say');sy=Math.round(say.offsetTop+say.offsetHeight+(small?58:62));by0=H-$('.deck').offsetHeight-(small?22:36);ww=Math.max(W*3.5,small?2350:3000);
  water=document.createElement('canvas');water.width=960;water.height=Math.max(10,H-sy+20);let g=water.getContext('2d');
  for(let y=6,s=5,n=0;y<water.height;y+=s,s*=1.028,n++){g.beginPath();const a=2.6+n*.09;for(let x=0;x<=960;x+=6){const Y=y+a*Math.sin(x/960*Math.PI*2*3+n*.9)+a*.5*Math.sin(x/960*Math.PI*2*7+n*1.7);x?g.lineTo(x,Y):g.moveTo(x,Y)}g.lineWidth=n%2?1:1.5;g.strokeStyle=n%3?'rgba(3,18,78,.30)':'rgba(255,255,255,.12)';g.stroke()}
  floor=document.createElement('canvas');const fh=H-Math.round(fy(.14))+14;floor.width=Math.ceil(ww);floor.height=fh;g=floor.getContext('2d');const oy=H-fh;
  g.beginPath();g.moveTo(0,fh);for(let x=0;x<=ww;x+=5)g.lineTo(x,fy(x/ww)-oy);g.lineTo(ww,fh);g.closePath();g.fillStyle='#fff';g.fill();g.save();g.clip();
  const R=rng(77);g.fillStyle='#0a41b8';for(let i=0;i<ww*2.6;i++){const x=R()*ww,b=fy(x/ww)-oy,q=R()*R()*R(),y=b+3+q*90;g.globalAlpha=.75*(1-q);g.beginPath();g.arc(x,y,.6+R()*.8,0,7);g.fill()}g.restore();g.globalAlpha=1;
  g.strokeStyle='#06206b';g.lineWidth=2;g.beginPath();for(let x=0;x<=ww;x+=5){const y=fy(x/ww)-oy;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  // ledges and reef, hatched
  for(const[u,w,h]of[[.70,150,34],[.84,190,46],[.93,110,26],[.437,90,18]]){const x0=u*ww;for(let i=0;i<w/5;i++){const x=x0-w/2+i*5,e=Math.sin(Math.PI*i/(w/5)),y=fy(x/ww)-oy;g.beginPath();g.moveTo(x,y-h*e*(.55+.45*R()));g.lineTo(x+3,y+4);g.lineWidth=1+R()*1.6;g.stroke()}}
  // eel grass in the backbays
  for(let i=0;i<46;i++){const u=.015+R()*.095,x=u*ww,y=fy(u)-oy;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+4,y-14,x+(R()-.3)*16,y-20-R()*20);g.lineWidth=1.6;g.stroke()}
  draw()}
function wave(x){return Math.sin(x*.012+t*.9)*4.5+Math.sin(x*.027-t*1.3)*2.2}
const camX=()=>p*(ww-W),fX=()=>W*L(small?.2:.16,small?.8:.84,p);
function label(s,x,y,sz,a,al){c.font='italic '+sz+'px Bevan, Georgia, serif';c.textAlign=al||'center';c.globalAlpha=a;c.fillStyle='#fff';c.fillText(s,x,y);c.globalAlpha=1}
function fishAt(f){const cam=camX(),k=small?.64*Math.min(1.15,(by0-sy)/300):Math.min(1.12,(by0-sy)/400);f.w=1000*f.s*k*1.12;f.hgt=f.im?f.w*f.im.height/f.im.width:40;
  f.x=f.hx*ww+f.off-cam;const u=cl((f.x+cam)/ww,0,1),b=fy(u),top=sy+(small?52:58)+f.hgt/2,lo=b-f.hgt/2-8;f.y=(f.d>.84?lo-(small?8:14):cl(L(sy,b,f.d),top,Math.max(top,lo-14)))+Math.sin(t*.7+f.ph)*4}
function fish(f){const n=Math.max(18,Math.ceil(f.w/(small?6:7))),im=f.im,sw=im.width/n,flat=f.k==='flounder',am=flat?.012:.032,q=f===sel?1.7:1,sx=Math.abs(f.face)<.1?.1:f.face;
  c.save();c.translate(f.x,f.y);c.rotate(Math.sin(t*.6+f.ph)*.025);c.scale(-sx,1);const dw=f.w/n;
  for(let i=0;i<n;i++){const u=i/n,o=Math.sin(u*4.6-t*(2+f.v*.17)*q+f.ph)*f.w*am*(.12+u*u*1.35);c.drawImage(im,i*sw,0,sw,im.height,-f.w/2+i*dw,-f.hgt/2+o,dw+.7,f.hgt)}c.restore()}
function draw(){if(!W)return;const cam=camX(),fx=fX();c.clearRect(0,0,W,H);
  // water
  c.save();c.beginPath();c.moveTo(0,H);c.lineTo(0,sy+wave(cam));for(let x=0;x<=W+12;x+=12)c.lineTo(x,sy+wave(x+cam));c.lineTo(W,H);c.closePath();const g=c.createLinearGradient(0,sy,0,by0);g.addColorStop(0,'#2a6be6');g.addColorStop(.3,'#0a41b8');g.addColorStop(1,'#07298a');c.fillStyle=g;c.fill();c.clip();
  let o=-((cam*.8)%960);for(;o<W;o+=960)c.drawImage(water,o,sy-6);
  // names of the water
  const z=small?17:23,yy=sy+(small?38:44);for(const[s,u]of[['Backbays',.06],['Inlets',.215],['Inshore',.40],['5 miles',.665],['20 miles',.95]]){const x=u*ww-cam;if(x>-150&&x<W+150)label(s,x,yy,z,Math.abs(x-fx)<(small?46:64)?.0:.95)}
  c.globalAlpha=.13;c.fillStyle='#fff';c.font='italic '+(small?64:130)+'px Bevan, Georgia, serif';c.textAlign='center';c.fillText('Atlantic Ocean',.72*ww-cam*1,sy+(by0-sy)*.62);c.globalAlpha=1;c.restore();
  c.strokeStyle='#06206b';c.lineWidth=2.5;c.beginPath();for(let x=0;x<=W+8;x+=8){const y=sy+wave(x+cam);x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  c.drawImage(floor,Math.round(cam),0,W,floor.height,0,H-floor.height,W,floor.height);
  // marina pilings
  if(cam<260){c.strokeStyle='#06206b';for(const x of small?[8,44,80]:[26,86,146]){const X=x-cam,b=fy(x/ww);c.fillStyle='#fff';c.fillRect(X-6,sy-38,12,b-sy+38);c.lineWidth=2;c.strokeRect(X-6,sy-38,12,b-sy+38);c.lineWidth=1;for(let y=sy-32;y<b;y+=7){c.beginPath();c.moveTo(X+1,y);c.lineTo(X+6,y+2);c.stroke()}}c.fillStyle='#fff';const dw=small?106:176;c.fillRect(-10-cam,sy-46,dw,11);c.lineWidth=2;c.strokeRect(-10-cam,sy-46,dw,11)}
  // line
  const fw=sy+wave(fx+cam),hy=sel?L(fw+90,sel.y,line):L(fw+30,fw+(by0-sy)*.34,1);let hx=fx;if(sel){hx=L(fx,sel.x+(sel.face)*sel.w*.49,line)}
  for(const f of F){if(!f.im)continue;fishAt(f);if(f.x<-f.w||f.x>W+f.w)continue;fish(f)}
  c.strokeStyle='#fff';c.lineWidth=1.6;c.beginPath();c.moveTo(fx,fw+22);c.quadraticCurveTo(L(fx,hx,.25),L(fw,hy,.7),hx,hy);c.stroke();
  c.save();c.translate(hx,hy);c.strokeStyle='#f4691d';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,-2);c.lineTo(0,12);c.arc(-6,12,6,0,Math.PI*.95);c.stroke();c.restore();
  // fish names
  for(const f of F){if(!f.im||f.x<-60||f.x>W+60)continue;const s=f===sel,h=f===hot,y=f.y+f.hgt/2+(small?15:20);if(f.d>.84){name(f,f.x,f.y-f.hgt/2-(small?5:8),s||h)}else name(f,f.x,y,s||h)}
  fl.style.transform=`translate(${fx.toFixed(1)}px,${(fw+12).toFixed(1)}px) rotate(${(Math.sin(t*1.1)*5).toFixed(2)}deg)`;
  const cw=cue.offsetWidth||240,rt=fx+48+cw<W-12;cue.style.transform=`translate(${(rt?fx+44:fx-44-cw).toFixed(1)}px,${(sy-(small?50:36)).toFixed(1)}px)`}
function name(f,x,y,b){const z=small?13:16;c.font='italic '+z+'px Bevan, Georgia, serif';c.textAlign='center';const w=c.measureText(f.n).width;if(b||picks.has(f.k)){c.fillStyle='#f4691d';const h=z+10;c.beginPath();c.roundRect(x-w/2-10,y-z-3,w+20,h,h/2);c.fill();c.fillStyle='#06206b'}else c.fillStyle='#fff';c.fillText(f.n,x,y)}
function tick(now){if(!run)return;requestAnimationFrame(tick);if(now-last<(slow?40:15))return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;t+=dt;
  if(!drag)p+=(tp-p)*(1-Math.exp(-dt*(intro?1.5:4.2)));if(intro&&Math.abs(tp-p)<.01)intro=false;line+=((sel?1:0)-line)*(1-Math.exp(-dt*5));
  for(const f of F){const sp=f.v*(small?.6:1)*(f===sel?.25:1);f.off+=f.dir*sp*dt;const m=ww*.022;if(f.off>m)f.dir=-1;if(f.off<-m)f.dir=1;f.face+=(f.dir-f.face)*(1-Math.exp(-dt*3.2))}
  const a=performance.now();draw();const d=performance.now()-a;step=step*.9+d*.1;if(!slow&&step>26&&ready>8&&t>1.2){slow=1;build()}}
let drag=false,intro=true;
const zone=u=>u<.13?'Backbays':u<.24?'Inlets':u<.6?'Inshore':'5-20 mile range';
let lastState='';
function state(){const cx=(camX()+fX())/ww,z=zone(cx),off=cx>=.6;fl.setAttribute('aria-valuenow',Math.round(tp*100));fl.setAttribute('aria-valuetext',z);
  const s=z+(sel?sel.k:'')+(sel?picks.has(sel.k):'');$('#t4').setAttribute('aria-pressed',!off);const w=off?(want8?'t8':'t6'):'';$('#t6').setAttribute('aria-pressed',w==='t6');$('#t8').setAttribute('aria-pressed',w==='t8');
  if(s===lastState)return;lastState=s;const add=$('#add');
  if(sel){$('#i1').textContent=sel.n;$('#i2').textContent=sel.h+(sel.k==='king'?'':' '+trip(sel));add.hidden=false;add.textContent=picks.has(sel.k)?'On your list':'Add to my trip';$('#cl').hidden=true}
  else{$('#i1').textContent=z;$('#i2').textContent=off?'6 or 8 hours, up to 4 people.':'Nearshore trip, up to 4 people.';add.hidden=true;$('#cl').hidden=false}}
let want8=false;
function go(v,u8){tp=cl(v,0,1);intro=false;if(u8!==undefined)want8=u8;wake()}
function choose(f,center){sel=f;line=0;if(center){const u=f.hx*ww+f.off,x=(f.k==='trout'?.45:.5)*W;tp=cl((u-x)/(ww-W),0,1);if(f.t==='o'&&tp<.55)tp=.56;intro=false}cue.classList.add('off');lastState='';wake();if(still){line=1;p=tp;draw()}state()}
function pt(e){const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function hit(x,y){let b=null,bd=1e9;for(const f of F){if(!f.im)continue;const dx=Math.abs(x-f.x)/(f.w/2+10),dy=Math.abs(y-f.y)/(f.hgt/2+(small?22:18));if(dx<1&&dy<1&&dx+dy<bd){bd=dx+dy;b=f}}return b}
let sx0=0,sp0=0,mv=0,own=null;
function down(e,isF){if(e.button)return;own=isF;drag=true;mv=0;sx0=e.clientX;sp0=p;intro=false;(isF?fl:cv).setPointerCapture(e.pointerId);sea.classList.add('drag');wake()}
function move(e){if(!drag){if(e.pointerType==='mouse'&&e.target===cv){const[x,y]=pt(e);hot=y>sy?hit(x,y):null;sea.classList.toggle('hot',!!hot)}return}
  const dx=e.clientX-sx0;mv=Math.max(mv,Math.abs(dx));if(mv<5)return;cue.classList.add('off');const range=own?W*(small?.6:.68):-(ww-W);p=tp=cl(sp0+dx/range,0,1);if(sel&&(sel.x<-sel.w*.2||sel.x>W+sel.w*.2)){sel=null}state();if(still)draw()}
function up(e){if(!drag)return;drag=false;sea.classList.remove('drag');if(mv<5&&!own){const[x,y]=pt(e),f=y>sy?hit(x,y):null;if(f)choose(f);else if(y>sy){sel=null;lastState='';state()}if(still)draw()}}
cv.addEventListener('pointerdown',e=>down(e,false));fl.addEventListener('pointerdown',e=>down(e,true));for(const n of[cv,fl]){n.addEventListener('pointermove',move);n.addEventListener('pointerup',up);n.addEventListener('pointercancel',()=>{drag=false;sea.classList.remove('drag')})}
fl.addEventListener('keydown',e=>{const k={ArrowRight:.05,ArrowUp:.05,ArrowLeft:-.05,ArrowDown:-.05,PageUp:.2,PageDown:-.2}[e.key];if(k||e.key==='Home'||e.key==='End'){e.preventDefault();sel=null;go(k?tp+k:e.key==='Home'?0:1);cue.classList.add('off');if(still){p=tp;draw()}state()}});
$$('.trips button').forEach(b=>b.addEventListener('click',()=>{sel=null;cue.classList.add('off');go(+b.dataset.p,b.id==='t8');if(still){p=tp;draw()}state()}));
$('#add').addEventListener('click',()=>{if(sel)toggle(sel.k)});
function wake(){if(!run&&on&&!still&&W){run=true;last=performance.now();requestAnimationFrame(tick)}}
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)wake();else run=false},{threshold:.02}).observe(sea);
document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else wake()});
setInterval(()=>{if(run)state()},180);
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(sea.clientWidth!==W||Math.abs(sea.clientHeight-H)>90)build()},120)});
F.forEach(f=>{const i=new Image;i.onload=()=>{f.im=i;ready++;if(still)draw()};i.src='assets/'+f.k+'.webp'});
if(still){p=tp;intro=false}
build();state();wake();document.fonts.ready.then(()=>{build();state()});
/* ---------- fish sheet ---------- */
const grid=$('#grid');grid.innerHTML=F.map(f=>`<li data-t="${f.t}"><button type="button" aria-pressed="false" data-k="${f.k}"><img src="assets/${f.k}.webp" alt="" loading="lazy"><span>${f.n}<em>${f.k==='king'?'Troll for them':f.h.replace(/\.$/,'')}</em></span></button></li>`).join('')+'<li data-t="any"><button type="button" class="any" aria-pressed="false" data-k="any"><span>What’s biggest and biting best</span></button></li>';
grid.addEventListener('click',e=>{const b=e.target.closest('button');if(b)toggle(b.dataset.k)});
$$('.flt button').forEach(b=>b.addEventListener('click',()=>{$$('.flt button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('#grid li').forEach(l=>l.classList.toggle('no',b.dataset.f!=='all'&&l.dataset.t!=='any'&&l.dataset.t!==b.dataset.f))}));
let auto='';
function names(){const a=[...picks].map(k=>k==='any'?'what’s biggest and biting best':by(k).n.toLowerCase().replace('spanish','Spanish').replace('atlantic','Atlantic'));return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function toggle(k){picks.has(k)?picks.delete(k):picks.add(k);$(`#grid [data-k=${k}]`).setAttribute('aria-pressed',picks.has(k));$('#tr').textContent=picks.size?(s=>s[0].toUpperCase()+s.slice(1))(names()):'Nothing picked yet. Biggest and biting best is a fine answer.';lastState='';state();if(still)draw();note()}
let trp='';
function note(){const m=$('#fm'),s=(trp?'Trip: '+trp+'. ':'')+(picks.size?'We would like to catch: '+names()+'.':'');if(m.value===auto||!m.value)m.value=s;else if(auto&&m.value.includes(auto))m.value=m.value.replace(auto,s);auto=s}
$$('[data-pick]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();trp=a.dataset.pick;$(`input[name=t][value=${trp[0]==='N'?'i':'o'}]`).checked=true;note();$('#contact').scrollIntoView({behavior:still?'auto':'smooth'});setTimeout(()=>$('#fn').focus({preventScroll:true}),still?0:700)}));
/* ---------- color scope ---------- */
{const s=$('#sc'),g=s.getContext('2d'),w=640,h=560,off=document.createElement('canvas');off.width=w;off.height=h;const o=off.getContext('2d'),R=rng(41);let x=0,vis=false,lt=0,go2=false,bait=-1,arcs=[],nx=40;
const col=v=>v>.85?'#f4691d':v>.6?'#ffd23f':v>.35?'#63d6c5':'#2a6be6',bed=X=>h*.8+18*Math.sin(X*.011)+9*Math.sin(X*.031)-46*Math.exp(-((((X%900)-560)/60)**2));
function colm(X){o.drawImage(off,-2,0);o.fillStyle='#041650';o.fillRect(w-2,0,2,h);for(let i=0;i<5;i++){o.fillStyle='rgba(99,150,240,'+(.1+R()*.25)+')';o.fillRect(w-2,R()*h*.8,2,2)}o.fillStyle='#63d6c5';o.fillRect(w-2,8+R()*5,2,9+R()*8);const b=bed(X);for(let y=0;y<h-b;y+=4){const v=1-y/90+R()*.22-.1;o.fillStyle=y<16?'#f4691d':col(v);if(v>.05)o.fillRect(w-2,b+y,2,4)}
 if(X>nx){arcs.push({x:X+44,y:120+R()*(b-220),r:30+R()*24,k:.6+R()*.4});nx=X+60+R()*120}arcs=arcs.filter(a=>X<a.x+60);for(const a of arcs){const d=(X-a.x)/a.r;if(Math.abs(d)<1){const y=a.y+d*d*30,th=(1-d*d)*15*a.k+2;for(let k=-th;k<th;k+=2){o.fillStyle=col(1-Math.abs(k)/th*.75);o.fillRect(w-2,y+k,2,2)}}}
 if(bait>=0){bait+=2.6;if(bait<b-14){o.fillStyle='#fff';o.fillRect(w-2,bait,2,4)}else{bait=-1;arcs.push({x:X+34,y:b-66,r:52,k:1.3},{x:X+92,y:b-104,r:44,k:1.1})}}}
function show(){g.drawImage(off,0,0);g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=1;for(let y=1;y<5;y++){g.beginPath();g.moveTo(0,y*h/5);g.lineTo(w,y*h/5);g.stroke()}}
for(;x<760;x+=2)colm(x);show();
function f(n){if(!vis)return go2=false;requestAnimationFrame(f);if(n-lt<33)return;lt=n;x+=2;colm(x);show()}
new IntersectionObserver(e=>{vis=e[0].isIntersecting&&!still;if(vis&&!go2){go2=true;requestAnimationFrame(f)}},{threshold:.1}).observe(s);
$('#ping').addEventListener('click',()=>{if(bait<0)bait=20;if(still){for(let i=0;i<330;i++){x+=2;colm(x)}show()}})}
/* ---------- the rest ---------- */
document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(a)e.preventDefault()});
const mb=$('#mb'),nav=$('#nav'),co=$('#co');const mn=v=>{nav.classList.toggle('open',v);mb.setAttribute('aria-expanded',v);mb.textContent=v?'Close':'Menu'};mb.addEventListener('click',()=>mn(!nav.classList.contains('open')));co.addEventListener('click',()=>co.setAttribute('aria-expanded',co.getAttribute('aria-expanded')!=='true'));
document.addEventListener('click',e=>{if(!e.target.closest('.top')){mn(false);co.setAttribute('aria-expanded',false)}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){mn(false);co.setAttribute('aria-expanded',false)}});
const ph=$$('.ph img'),dlg=$('#dlg'),dg=$('#dg');let vi=0,opener;const sh=i=>{vi=(i+ph.length)%ph.length;dg.src=ph[vi].src;dg.alt=ph[vi].alt};$$('.ph').forEach((b,i)=>b.addEventListener('click',()=>{opener=b;sh(i);dlg.showModal()}));$('#dp').onclick=()=>sh(vi-1);$('#dn').onclick=()=>sh(vi+1);$('#dx').onclick=()=>dlg.close();dlg.addEventListener('close',()=>opener&&opener.focus());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')sh(vi-1);if(e.key==='ArrowRight')sh(vi+1)});let tx=0;dg.addEventListener('pointerdown',e=>{tx=e.clientX;e.preventDefault()});dg.addEventListener('pointerup',e=>{const d=e.clientX-tx;if(Math.abs(d)>40)sh(vi+(d<0?1:-1))});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#fr').textContent='This is a design preview. Please contact Hieronymus Fishing Charters at 910-231-6133.'});
window.__sea={get p(){return p},F,choose,by,get sel(){return sel&&sel.k},get step(){return step},get slow(){return slow}};
})();
