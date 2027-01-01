(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
const WORDS='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');

/* ---------- their fleet and services ---------- */
const FLEET=[
 ['town-car','Town Car','3 passenger','lincoln'],
 ['lincoln-stretch','Lincoln Town Car Stretch','','lincoln'],
 ['lincoln-super','Super-Stretch Lincoln','8-10 passenger','lincoln'],
 ['escalade','Cadillac Escalade','20 passenger','suv'],
 ['shuttle','Shuttle Bus','','bus'],
 ['van','Ford Van','','bus'],
 ['navigator','Lincoln Navigator SUV Super Stretch','','suv lincoln'],
 ['hummer','Hummer H2 Super Stretch Limousine','','suv'],
 ['chrysler','Chrysler 300 Super Stretch','','other']];
const OCC=[
 ['Corporate travel','A dynamic company that tailors its services to the needs of its clients, whatever the size of your business or the complexity of your travel. We provide complete, custom travel service, and our consultants and chauffeurs use their knowledge and experience to ensure the best fares and the safest travel on every occasion.'],
 ['Airport pick up','Meet and greet at the airport, pick up or drop off, no matter the time of day. Our airport luxury cars are recent models, highly maintained and squeaky clean. Your chauffeur greets you respectfully, offers to carry your luggage and opens the door of your limo for you.'],
 ['Anniversaries','Enjoy a relaxing and luxurious trip to your desired destination in one of our limos. It is one of your most important events, and it deserves to be celebrated in top style.'],
 ['Birthdays','Birthdays are special, and there is no better way to surprise someone than with a professional limousine driver at your service to take you and your guests out on the town. Choose from our extensive selection of vehicles.'],
 ['Shopping tours','A one hour City Lights tour, a half or full day, or even two full days. No parking hassles, no wasted time or tired feet: you have a chauffeur at your beck and call. Too many shopping bags? Call your chauffeur.'],
 ['Nights on the town','Planning a private tour for an extended night in or out of town? Our limousines come in different sizes to suit your needs, so you can spend the night cruising to the venues of your choice in luxury and celebrity style.'],
 ['Bachelor parties','Treat your friends to a limousine for your bachelor or bachelorette party. Our fully equipped party limousine sets the mood from the moment you step in, and your chauffeur will guide you through some of the hot and happening areas.'],
 ['Weekend excursions','Our excursion limos give you larger passenger capacity and a smoother, softer ride. You decide the location, and we will take you and your friends there in the best possible comfort and style.'],
 ['Prom party','Your limousine will arrive at your doorstep spotless, inside and out. We take care of the transportation, so you can just enjoy the ride and leave all the worries to our professional chauffeur.']];

/* ---------- drawn cars ---------- */
const PPM=320,PAD=.12;
const SPEC={tc:{L:5.47,ax:[.99,3.98],r:.345,name:'tc'},es:{L:5.15,ax:[.98,4.02],r:.40,name:'es'}};
const img={};let ready=0;
const names=['tc','tc-lit','tc-glow','tc-post','tc-wheel','es','es-lit','es-glow','es-post','es-wheel'];
const load=Promise.all(names.map(n=>new Promise(res=>{const i=new Image();i.onload=i.onerror=()=>{img[n]=i;res()};i.src='assets/'+n+'.webp'})));
const X1=2.76,COL=2.85,POST=2.58,POSTW=.24,BAY=1.2;
const pa=(D,n)=>clamp((D-.45-n*BAY)/.3,0,1);
/* draws one car at px pixels per metre; the middle is one pixel column pulled as far as needed */
function car(c,k,D,px,o={}){
 const S=SPEC[k],im=img[k];if(!im||!im.width)return;
 const h=im.height/PPM*px,g=m=>(m+PAD)*px,s=m=>(m+PAD)*PPM,end=im.width/PPM-PAD,cut=s(X1);
 const slice=i=>{c.drawImage(i,0,0,cut,i.height,0,0,cut/PPM*px,h);c.drawImage(i,cut,0,i.width-cut,i.height,g(X1+D),0,(i.width-cut)/PPM*px,h)};
 if(D>.004)c.drawImage(im,s(COL),0,3,im.height,g(X1)-1,0,D*px+2,h);
 slice(im);
 const post=(i,sx,at)=>c.drawImage(i,sx,0,POSTW*PPM,i.height,g(POST+at),0,POSTW*px,h);
 if(D>.02){const pi=img[k+'-post'];
  for(let n=1;n*BAY<D-.45;n++){c.globalAlpha=pa(D,n);post(pi,s(POST)-820,n*BAY)}
  c.globalAlpha=1;post(im,s(POST),D)}
 const gl=img[k+'-glow'],ga=o.glow??1;
 if(ga>0){c.globalAlpha=ga;slice(gl);
  if(D>.05){const bays=Math.ceil(D/BAY-.08);
   for(let n=0;n<bays;n++){const a=X1+n*BAY-(n?.05:0),b=Math.min(X1+D-.16,X1+(n+1)*BAY-.05-.1*pa(D,n+1));if(b-a<.03)continue;
    const need=n&&pa(D,n)<.02?1:clamp((D-n*BAY)/.5,0,1);c.globalAlpha=ga*need;
    const w=Math.min(.72,(b-a)*.72);c.drawImage(gl,s(2.73),0,w*PPM,gl.height,g(a),0,(b-a)*px,h)}}
  c.globalAlpha=1}
 if(o.lit>0){c.globalAlpha=Math.min(1,o.lit)*.82;slice(img[k+'-lit']);c.globalAlpha=1}
 const w=img[k+'-wheel'],R=S.r*px*w.width/(S.r*2*PPM);
 for(const[a,d]of[[S.ax[0],0],[S.ax[1],D]]){c.save();c.translate(g(a+d),h-S.r*px);c.rotate(o.rot||0);c.drawImage(w,-R,-R,R*2,R*2);c.restore()}
}

/* soft light: glow with a smooth falloff, and a beam built from nested fans so it has no edge */
function glow(c,x,y,R,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,R);[[0,1],[.08,.7],[.2,.34],[.4,.12],[.65,.035],[1,0]].forEach(([p,v])=>g.addColorStop(p,`rgba(${rgb},${v*a})`));c.fillStyle=g;c.fillRect(x-R,y-R,R*2,R*2)}
function fan(c,x,y,R,up,dn,a){const g=c.createRadialGradient(x,y,0,x,y,R);[[0,1],[.1,.62],[.35,.26],[.7,.07],[1,0]].forEach(([p,v])=>g.addColorStop(p,`rgba(255,228,186,${v*a/12})`));c.fillStyle=g;for(let i=1;i<=12;i++){const k=i/12;c.beginPath();c.moveTo(x,y);c.lineTo(x-R,y-R*up*k);c.lineTo(x-R,y+R*dn*k);c.fill()}}
/* ---------- hero scene ---------- */
const cv=$('#scene'),ctx=cv.getContext('2d'),hero=$('.hero'),grip=$('#grip'),range=$('#riders'),num=$('#num'),room=$('#room'),vname=$('#vname');
const buf=document.createElement('canvas'),bc=buf.getContext('2d'),low=document.createElement('canvas'),lc=low.getContext('2d'),sky=document.createElement('canvas');
let W=0,H=0,dpr=1,ground=0,phone=false,capH=0;
let r=3,rv=0,target=3,rt=3,px=0,cars=[],sweep=9,last=0,raf=0,visible=true,booted=false,dragging=false;
const kind=q=>q>10.5?'es':'tc';
const len=(k,q)=>k==='tc'?clamp(q-3,0,7)*3.6/7:2.4+clamp(q-11,0,9)*.4;
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
const LAMPS=Array.from({length:46},()=>({x:rnd(),y:rnd(),r:rnd(),c:rnd()}));
const RIDGE=Array.from({length:7},()=>[rnd()*6.3,rnd()]);
function size(){
 const b=hero.getBoundingClientRect();W=b.width;H=b.height;phone=W<621;dpr=Math.min(devicePixelRatio||1,2);
 cv.width=W*dpr;cv.height=H*dpr;
 const d=$('.dash').getBoundingClientRect(),t=room.getBoundingClientRect();
 ground=d.top-b.top-(phone?64:clamp(H*.075,44,84));
 capH=ground-(t.top-b.top)-(phone?room.offsetHeight:room.offsetHeight)+ (phone?0:10);
 paintSky();px=0;
}
function paintSky(){
 sky.width=Math.ceil(W*dpr);sky.height=Math.ceil(H*dpr);const c=sky.getContext('2d');c.scale(dpr,dpr);
 const hz=ground-(phone?16:34);
 let g=c.createLinearGradient(0,0,0,hz);[[0,'#131f4a'],[.3,'#27407f'],[.58,'#5b70ad'],[.78,'#b79fb8'],[.91,'#f3b28c'],[1,'#ffd3a1']].forEach(a=>g.addColorStop(...a));
 c.fillStyle=g;c.fillRect(0,0,W,hz+1);
 c.save();c.beginPath();c.rect(0,0,W,hz+1);c.clip();c.translate(W*.2,hz);c.scale(1,phone?.8:.34);g=c.createRadialGradient(0,0,0,0,0,W*.8);[[0,.8],[.2,.5],[.45,.2],[.7,.06],[1,0]].forEach(([p,a])=>g.addColorStop(p,`rgba(255,212,160,${a})`));c.fillStyle=g;c.fillRect(-W,-W*3,W*3,W*3);c.restore();
 /* thin evening cloud */
 for(let i=0;i<9;i++){const y=hz*(.42+.05*i),x=W*((i*.37)%1),w=W*(.25+.2*((i*.61)%1));g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(255,214,196,${.05+.018*i})`);g.addColorStop(1,'rgba(255,214,196,0)');c.save();c.translate(x,y);c.scale(w,5+i*1.2);c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore()}
 /* tree lines */
 const line=(amp,base,col,f)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,hz+2);for(let x=0;x<=W;x+=2){let y=0;RIDGE.forEach(([p,a],i)=>y+=Math.sin(x*f*(i*i*.9+1)+p*(i+f*90))*a/(i*.8+1));const t=Math.abs(Math.sin(x*.19+y*5))*.13+Math.abs(Math.sin(x*.47+f*900))*.09+Math.abs(Math.sin(x*1.13))*.05;c.lineTo(x,hz-base-amp*(.55+.2*y+t))}c.lineTo(W,hz+2);c.fill()};
 const q=phone?.6:1;line(40*q,16*q,'#7d7ba6',.0042);line(30*q,7*q,'#39457e',.0071);line(20*q,1,'#17204b',.0113);
 /* town lights */
 for(const l of LAMPS){const x=l.x*W,y=hz-3-l.y*16*q,R=(1.2+l.r*3.4)*q;g=c.createRadialGradient(x,y,0,x,y,R*3);const k=l.c>.82?'255,120,110':l.c>.3?'255,214,150':'214,228,255';g.addColorStop(0,`rgba(${k},.95)`);g.addColorStop(.25,`rgba(${k},.4)`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(x-R*3,y-R*3,R*6,R*6)}
 /* wet road */
 g=c.createLinearGradient(0,hz,0,H);[[0,'#4a4a74'],[.06,'#2b3260'],[.35,'#151d42'],[1,'#0a1028']].forEach(a=>g.addColorStop(...a));c.fillStyle=g;c.fillRect(0,hz,W,H-hz);
 g=c.createRadialGradient(W*.2,0,0,W*.2,0,W*.42);g.addColorStop(0,'rgba(255,196,146,.34)');g.addColorStop(1,'rgba(255,196,146,0)');c.save();c.translate(0,hz);c.scale(1,.42);c.fillStyle=g;c.fillRect(0,0,W,H);c.restore();
 for(const l of LAMPS){if(l.r<.45)continue;const x=l.x*W,h=(40+l.y*90)*q;g=c.createLinearGradient(0,hz,0,hz+h);g.addColorStop(0,'rgba(255,214,160,.3)');g.addColorStop(1,'rgba(255,214,160,0)');c.fillStyle=g;c.fillRect(x-1.5,hz+2,3,h)}
}
const fitPx=(k,D)=>{const side=phone?16:Math.max(72,W*.05);return Math.min((W-side*2)/(SPEC[k].L+D),(phone?78:W*.118),capH/(k==='es'?2.08:1.62))};
function draw(){
 ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(sky,0,0);ctx.setTransform(dpr,0,0,dpr,0,0);
 for(const q of cars){
  const S=SPEC[q.k],im=img[q.k],total=S.L+q.D,w=(total+PAD*2)*px,h=im.height/PPM*px;
  const x=(W-total*px)/2-PAD*px+q.off,y=ground-h;q.x=x;
  if(x>W+40||x+w<-40)continue;
  const bw=Math.ceil(w*dpr),bh=Math.ceil(h*dpr);if(buf.width<bw||buf.height<bh){buf.width=Math.max(buf.width,bw);buf.height=Math.max(buf.height,bh)}
  bc.setTransform(1,0,0,1,0,0);bc.clearRect(0,0,bw+2,bh+2);bc.setTransform(dpr,0,0,dpr,0,0);
  car(bc,q.k,q.D,px,{glow:q.glow,lit:q.lit,rot:q.rot});
  if(sweep<1.3){const sx=mix(-.2,1.2,sweep/1.3)*w,bwid=w*.07;bc.save();bc.globalCompositeOperation='source-atop';bc.transform(1,0,-.35,1,0,0);const g=bc.createLinearGradient(sx-bwid,0,sx+bwid,0);g.addColorStop(0,'rgba(255,244,230,0)');g.addColorStop(.5,'rgba(255,244,230,.5)');g.addColorStop(1,'rgba(255,244,230,0)');bc.fillStyle=g;bc.fillRect(sx-bwid,0,bwid*2,h*1);bc.restore()}
  /* reflection: squeeze small, stretch back, so it blurs for free */
  const lw=Math.ceil(w/2.4),lh=Math.ceil(h/2.4);if(low.width<lw||low.height<lh){low.width=Math.max(low.width,lw);low.height=Math.max(low.height,lh)}
  lc.setTransform(1,0,0,1,0,0);lc.globalCompositeOperation='source-over';lc.clearRect(0,0,low.width,low.height);lc.drawImage(buf,0,0,bw,bh,0,0,lw,lh);
  lc.globalCompositeOperation='destination-in';let g=lc.createLinearGradient(0,lh,0,0);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(.45,'rgba(0,0,0,.13)');g.addColorStop(1,'rgba(0,0,0,0)');lc.fillStyle=g;lc.fillRect(0,0,lw,lh);
  ctx.save();ctx.translate(0,ground*2-4);ctx.scale(1,-1);ctx.drawImage(low,0,0,lw,lh,x,y+2,w,h);ctx.restore();
  /* contact shadow */
  ctx.save();ctx.translate(x+w/2,ground-1);ctx.scale(w*.5,px*.11);g=ctx.createRadialGradient(0,0,.55,0,0,1);g.addColorStop(0,'rgba(5,8,24,.85)');g.addColorStop(1,'rgba(5,8,24,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,1,0,7);ctx.fill();ctx.restore();
  ctx.drawImage(buf,0,0,bw,bh,x,y,w,h);
  if(q.lit>0){ctx.save();ctx.globalCompositeOperation='lighter';const hy=ground-px*(q.k==='es'?.95:.71),nx=x+(PAD+.12)*px,a=Math.min(1,q.lit);
   fan(ctx,nx,hy,px*4,.16,.26,.62*a);glow(ctx,nx,hy,px*.7,'255,236,204',.72*a);
   ctx.save();ctx.translate(nx-px*1.1,ground+px*.05);ctx.scale(px*1.7,px*.2);g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(255,232,190,${.5*a})`);g.addColorStop(1,'rgba(255,232,190,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,1,0,7);ctx.fill();ctx.restore();
   const tx=x+w-(PAD+.06)*px,br=Math.min(1,q.lit*.45+q.brake);glow(ctx,tx,hy-px*.1,px*.75,'255,44,62',.6*br);
   ctx.save();ctx.translate(tx+px*.3,ground+px*.08);ctx.scale(px*.9,px*.17);g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(255,50,60,${.5*br})`);g.addColorStop(1,'rgba(255,50,60,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,1,0,7);ctx.fill();ctx.restore();
   ctx.restore()}
 }
 const q=cars.find(c=>!c.leaving);
 if(q){const tail=q.x+(SPEC[q.k].L+q.D+PAD)*px,gw=grip.offsetWidth;let gx,gy;
  if(phone){gx=clamp(tail-gw*.7,8,W-gw-8);gy=ground+12}else{gx=clamp(tail+14,8,W-gw-16);gy=ground-px*.55-26;if(gx<tail+2)gy=ground+18}
  grip.style.transform=`translate(${gx.toFixed(1)}px,${gy.toFixed(1)}px)`;grip.style.opacity=clamp(1-Math.abs(q.off)/120,0,1)}
}
let shown=-1;
function text(q){
 const n=clamp(Math.round(q),1,20);
 room.style.fontStretch=mix(62,125,(clamp(q,1,20)-1)/19).toFixed(1)+'%';
 if(n!==shown){shown=n;num.textContent=WORDS[n];
  const v=n<4?0:n<11?2:3;vname.innerHTML=['Town Car, 3 passenger','','8-10 Passenger <span>Super-Stretch Lincoln</span>','Cadillac Escalade, <span>20 passenger</span>'][v];
  $('#vlink').dataset.v=v;range.value=n;range.style.setProperty('--p',(n-1)/19*100+'%');range.setAttribute('aria-valuetext',n+(n>1?' riders, ':' rider, ')+vname.textContent);$('#fr').value=n;$('#fv').value=FLEET[v][1]}
 room.style.transform='';const avail=W-(phone?40:parseFloat(getComputedStyle(room).left)*2),w=phone?Math.max(num.offsetWidth,$('#rf').offsetWidth):room.lastElementChild.offsetWidth;
 const z=phone?clamp(Math.min(avail/w,(ground-room.offsetTop-px*(kind(q)==='es'?2:1.55)-14)/room.offsetHeight),.5,1.5):Math.min(1,avail/w);if(Math.abs(z-1)>.005)room.style.transform=`scale(${z})`;
}
function setKind(k){
 const cur=cars.find(c=>!c.leaving);if(cur&&cur.k===k)return;
 if(cur){cur.leaving=true;if(calm)cars=cars.filter(c=>c!==cur)}
 cars.push({k,D:len(k,r),off:calm?0:W*1.05,v:0,glow:calm?1:0,lit:1,brake:0,rot:0,leaving:false});
}
function step(t){
 raf=0;const dt=Math.min(.034,(t-last)/1000||.016);last=t;let busy=dragging;
 if(!dragging){const a=(target-r)*70-rv*14;rv+=a*dt;r+=rv*dt;if(Math.abs(target-r)<.004&&Math.abs(rv)<.01){r=target;rv=0}else busy=true;if(calm){r=target;rv=0}}
 const k=kind(dragging?r:target);if(booted)setKind(k);
 for(const q of cars){
  if(q.leaving){q.v-=W*2.6*dt;q.off+=q.v*dt;q.rot+=q.v*dt/(SPEC[q.k].r*px);busy=true}
  else{const old=q.off;if(q.off>.3){const s=Math.max(q.off*3.1,26);q.off=Math.max(0,q.off-s*dt);q.rot-=(old-q.off)/(SPEC[q.k].r*px);q.brake=clamp(1.2-q.off/(W*.4),0,1);busy=true}else{q.off=0;if(q.glow<1){q.glow=Math.min(1,q.glow+dt*1.6);busy=true}if(q.brake>0){q.brake=Math.max(0,q.brake-dt*1.2);busy=true}}
   const d=len(q.k,q.k==='tc'?Math.min(r,10):Math.max(r,11));if(Math.abs(d-q.D)>.0005){q.rot+=0;busy=true}q.D=d;
   const f=fitPx(q.k,q.D);if(!px||calm)px=f;if(Math.abs(f-px)>.05){px+=(f-px)*Math.min(1,dt*7);busy=true}else px=f}
 }
 cars=cars.filter(q=>!(q.leaving&&q.off<-W*1.3-400));
 if(sweep<1.3){sweep+=dt;busy=true}
 text(r);draw();if(busy&&visible)kick();
}
function kick(){if(!raf)raf=requestAnimationFrame(step)}
function go(n,glint=true){n=clamp(n,1,20);if(n!==target&&glint&&!calm&&sweep>=.9)sweep=0;target=n;kick()}
let touched=false;const touch=()=>{touched=true;grip.classList.add('used')};
range.addEventListener('input',()=>{touch();go(+range.value)});
$('#less').onclick=()=>{touch();go(Math.round(target)-1)};$('#more').onclick=()=>{touch();go(Math.round(target)+1)};
let sx=0,sr=0;
grip.addEventListener('pointerdown',e=>{dragging=true;touched=true;sx=e.clientX;sr=r;rv=0;try{grip.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();kick()});
grip.addEventListener('pointermove',e=>{if(!dragging)return;r=clamp(sr+(e.clientX-sx)/(Math.max(px,phone?26:90)*(phone?.62:.5)),1,20);target=Math.round(r);kick()});
const up=()=>{if(!dragging)return;dragging=false;target=Math.round(r);if(!calm)sweep=0;touch();kick()};
grip.addEventListener('pointerup',up);grip.addEventListener('pointercancel',up);
/* dragging the car itself works too */
cv.addEventListener('pointerdown',e=>{const q=cars.find(c=>!c.leaving);if(!q||Math.abs(e.offsetY-ground+px*.7)>px)return;dragging=true;touched=true;sx=e.clientX;sr=r;rv=0;cv.setPointerCapture(e.pointerId);kick()});
cv.addEventListener('pointermove',e=>{if(!dragging){cv.style.cursor=Math.abs(e.offsetY-ground+px*.7)<px?'ew-resize':'';return}r=clamp(sr+(e.clientX-sx)/(Math.max(px,phone?26:90)*(phone?.62:.5)),1,20);target=Math.round(r);kick()});
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
addEventListener('resize',()=>{const w=hero.clientWidth;if(Math.abs(w-W)<1&&Math.abs(hero.clientHeight-H)<1)return;size();frontSize();kick()});
new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)kick()}).observe(hero);

/* ---------- fleet ---------- */
$('#cars').innerHTML=FLEET.map(([id,n,cap,f])=>`<li id="v-${id}" data-f="${f}"><button class="car" aria-pressed="false" aria-label="${n}${cap?', '+cap:''}. Look inside"><span class="win"><img src="assets/${id}-in.webp" width="289" height="200" alt="" loading="lazy"><span class="pane"><img src="assets/${id}.webp" width="289" height="200" alt="" loading="lazy"></span></span><span class="cn">${n}</span><span class="cs">${cap?cap+'. ':''}<u>Look inside</u></span></button></li>`).join('');
$('#fv').innerHTML=FLEET.map(f=>`<option>${f[1]}</option>`).join('');
const cards=$$('.car'),allw=$('#allwin');
const win=(b,on)=>{b.setAttribute('aria-pressed',on);b.querySelector('u').textContent=on?'Window up':'Look inside'};
const sync=()=>{const v=cards.filter(b=>!b.parentNode.hidden),on=v.every(b=>b.getAttribute('aria-pressed')==='true');allw.setAttribute('aria-pressed',on);allw.lastElementChild.textContent=on?'Roll every window up':'Roll every window down'};
cards.forEach(b=>b.onclick=()=>{win(b,b.getAttribute('aria-pressed')!=='true');sync()});
allw.onclick=()=>{const on=allw.getAttribute('aria-pressed')!=='true';cards.filter(b=>!b.parentNode.hidden).forEach((b,i)=>setTimeout(()=>{win(b,on);sync()},calm?0:i*90))};
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));cards.forEach(c=>c.parentNode.hidden=b.dataset.f!=='all'&&!c.parentNode.dataset.f.split(' ').includes(b.dataset.f));sync()});
$('#vlink').onclick=e=>{e.preventDefault();$('.filters button').click();const li=$('#v-'+FLEET[+e.target.dataset.v][0]),b=li.firstChild;li.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});b.focus({preventScroll:true});setTimeout(()=>{win(b,true);sync();b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')},calm?0:700)};

/* ---------- services: the carpet rolls out ---------- */
const occ=$('#occ');
occ.innerHTML=OCC.map(([n,t],i)=>`<div><h3><button aria-expanded="false" aria-controls="o${i}"><span>${n}</span><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 4v20M4 14h20"/></svg></button></h3><div class="slot"><div class="clip" id="o${i}"><div class="carpet"><p>${t}</p><button data-o="${n}">Ask about this</button></div><i class="roll"></i></div></div></div>`).join('');
const rows=[...occ.children],open=(d,on)=>{d.classList.toggle('open',on);d.querySelector('h3 button').setAttribute('aria-expanded',on)};
rows.forEach(d=>d.querySelector('h3 button').onclick=()=>{const on=!d.classList.contains('open');rows.forEach(x=>x!==d&&open(x,false));occ.style.setProperty('--w',occ.clientWidth+'px');open(d,on)});
$('#fo').insertAdjacentHTML('beforeend',OCC.map(o=>`<option>${o[0]}</option>`).join(''));
const toForm=()=>$('#contact').scrollIntoView({behavior:calm?'auto':'smooth'});
occ.addEventListener('click',e=>{const o=e.target.dataset.o;if(o){$('#fo').value=o;toForm()}});
new IntersectionObserver((e,ob)=>{if(e.some(x=>x.isIntersecting)){ob.disconnect();if(!rows.some(d=>d.classList.contains('open')))rows[1].querySelector('h3 button').click()}},{rootMargin:'0px 0px -35% 0px'}).observe(occ);

/* ---------- five words ---------- */
const why=$$('#why li');let wi=0,held=false;const pickw=i=>{wi=i;why.forEach((l,k)=>l.classList.toggle('on',k===i))};pickw(0);
why.forEach((l,i)=>{l.onmouseenter=l.onfocus=l.onclick=()=>{held=true;pickw(i)}});

/* ---------- headlights ---------- */
const fc=$('#front'),fx=fc.getContext('2d'),about=$('#about');let beam=0,bt=0,fraf=0,FW=0,FH=0;
function frontSize(){const b=about.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);FW=b.width;FH=b.height;fc.width=FW*d;fc.height=FH*d;fx.setTransform(d,0,0,d,0,0);frontDraw()}
function frontDraw(){
 if(!img.tc||!img.tc.width)return;fx.clearRect(0,0,FW,FH);const ph=FW<621,mid=FW<1100;
 const p=ph?128:mid?190:Math.min(320,FW*.2),gy=FH-(ph?64:mid?60:110),nose=ph?FW*.2:mid?FW*.55:FW*.6,h=img.tc.height/PPM*p;
 let g=fx.createLinearGradient(0,gy-20,0,FH);g.addColorStop(0,'rgba(8,13,36,0)');g.addColorStop(.18,'rgba(8,13,36,.85)');g.addColorStop(1,'#080d24');fx.fillStyle=g;fx.fillRect(0,gy-20,FW,FH-gy+20);
 const hy=gy-.71*p,hx=nose+.1*p;
 glow(fx,FW*(ph?.5:.86),gy+10,FW*(ph?.9:.5),'255,178,132',.5);g=fx.createLinearGradient(0,gy-8,0,gy+30);g.addColorStop(0,'rgba(8,13,36,0)');g.addColorStop(1,'rgba(8,13,36,.8)');fx.fillStyle=g;fx.fillRect(0,gy-8,FW,FH-gy+8);
 if(beam>0){fx.save();fx.globalCompositeOperation='lighter';fan(fx,hx,hy,ph?FW:FW*.72,.36,.2,.5*beam);fx.restore()}
 fx.save();fx.translate(nose-PAD*p,gy-h);car(fx,'tc',3.6,p,{glow:.9,lit:beam});fx.restore();
 fx.save();fx.globalAlpha=.2;fx.translate(nose-PAD*p,gy+h-3);fx.scale(1,-1);car(fx,'tc',3.6,p,{glow:.9,lit:beam});fx.restore();
 g=fx.createLinearGradient(0,gy,0,FH);g.addColorStop(0,'rgba(8,13,36,.1)');g.addColorStop(.7,'rgba(8,13,36,.97)');fx.fillStyle=g;fx.fillRect(0,gy,FW,FH-gy);
 if(beam>0){fx.save();fx.globalCompositeOperation='lighter';glow(fx,hx+.12*p,hy,p*.95,'255,236,204',.72*beam);fx.restore()}
}
function lamp(to){bt=to;if(calm){beam=to;frontDraw();return}if(!fraf)fraf=requestAnimationFrame(function f(){fraf=0;beam+=(bt-beam)*.28;if(Math.abs(bt-beam)<.02)beam=bt;frontDraw();if(beam!==bt)fraf=requestAnimationFrame(f)})}
$('#flash').onclick=e=>{const b=e.currentTarget;b.classList.add('on');[0,1,0,1].forEach((v,i)=>setTimeout(()=>{lamp(v);if(i===3)b.classList.remove('on')},i*190))};
new IntersectionObserver((e,ob)=>{if(e[0].isIntersecting){ob.disconnect();setTimeout(()=>lamp(1),calm?0:350)}},{threshold:.35}).observe(about);

/* ---------- menu, links, form ---------- */
const nav=$('#nav'),menu=$('.menu');const mset=o=>{nav.classList.toggle('show',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>mset(!nav.classList.contains('show'));nav.addEventListener('click',()=>mset(false));addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('show')){mset(false);menu.focus()}});
$$('[data-stay]').forEach(a=>a.onclick=e=>e.preventDefault());
$('#form').onsubmit=e=>{e.preventDefault();$('#note').textContent='This is a design preview. Please contact First Class Limousine Services at (252) 883-7288.'};

/* ---------- start ---------- */
size();text(3);
Promise.all([load,document.fonts?Promise.race([document.fonts.load('600 40px Archivo'),new Promise(f=>setTimeout(f,2500))]):0]).then(()=>{
 booted=true;size();frontSize();
 if(calm){target=r=8;setKind('tc');kick();return}
 setKind('tc');cars[0].off=W*.9;kick();
 setTimeout(()=>{if(!touched){go(8)}},1750);
});
document.fonts&&document.fonts.ready.then(()=>{if(booted){size();frontSize();kick()}});
})();
