(()=>{
const hero=document.querySelector('.hero'),cv=document.getElementById('trail'),x=cv.getContext('2d'),grab=document.getElementById('grab'),fix=document.getElementById('fix'),hint=document.getElementById('hint'),txt=document.querySelector('.herotext');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,D,ww,wh,skins=[],good,path=[],pos=[0,0],hue=0,mode='',raf=0,phone;
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const cols=[[4,82,124],[25,177,240],[233,244,250],[255,255,255],[255,170,90],[255,122,26],[120,50,10],[7,9,12],[4,82,124]];
const ramp=t=>{t*=cols.length-1;const i=Math.min(cols.length-2,t|0);return mix(cols[i],cols[i+1],t-i)};
function skin(c,ok,thin){
  const s=document.createElement('canvas');s.width=ww*D;s.height=wh*D;const g=s.getContext('2d');g.scale(D,D);
  const b=ww/340,lum=c[0]*.3+c[1]*.59+c[2]*.11;
  g.fillStyle='#07090c';g.beginPath();g.roundRect(0,0,ww,wh,7*b);g.fill();
  g.fillStyle='#fff';const o=(thin?1.3:2.5)*b;g.beginPath();g.roundRect(o,o,ww-2*o,wh-2*o,6*b);g.fill();
  g.fillStyle=`rgb(${c})`;g.beginPath();if(thin){g.roundRect(o,o,ww-2*o,wh-2*o,6*b)}else g.roundRect(o,o,ww-2*o,38*b,[5*b,5*b,0,0]);g.fill();if(thin)return s;
  g.fillStyle='#07090c';g.fillRect(2.5*b,40*b,ww-5*b,2.5*b);
  g.fillStyle=lum>120?'#07090c':'#fff';g.font=`600 ${16*b}px Archivo,Arial,sans-serif`;g.textBaseline='middle';g.fillText(ok?'NetPros Computers':'Not responding',14*b,22*b);
  g.lineWidth=2.4*b;g.strokeStyle=g.fillStyle;g.beginPath();g.moveTo(ww-28*b,15*b);g.lineTo(ww-15*b,28*b);g.moveTo(ww-15*b,15*b);g.lineTo(ww-28*b,28*b);g.stroke();
  g.fillStyle=ok?'#19b1f0':'#ff7a1a';g.beginPath();g.arc(46*b,86*b,23*b,0,7);g.fill();g.strokeStyle='#07090c';g.lineWidth=4.5*b;g.lineCap='round';g.lineJoin='round';g.beginPath();
  if(ok){g.moveTo(35*b,87*b);g.lineTo(43*b,95*b);g.lineTo(57*b,78*b)}else{g.moveTo(46*b,74*b);g.lineTo(46*b,88*b);g.moveTo(46*b,97*b);g.lineTo(46*b,97.5*b)}g.stroke();
  g.fillStyle='#07090c';g.font=`600 ${19*b}px Archivo,Arial,sans-serif`;g.fillText(ok?'All fixed.':'Your computer is stuck.',84*b,76*b);g.font=`400 ${16*b}px Archivo,Arial,sans-serif`;g.fillText(ok?'Next time, call us.':'Don\u2019t wait.',84*b,99*b);
  g.fillStyle=ok?'#fff':'#ff7a1a';g.strokeStyle='#07090c';g.lineWidth=2*b;g.beginPath();g.roundRect(ww-(ok?166:126)*b,wh-54*b,(ok?150:110)*b,38*b,4*b);g.fill();g.stroke();
  g.fillStyle='#07090c';g.font=`700 ${16*b}px Archivo,Arial,sans-serif`;g.textAlign='center';g.fillText(ok?'919.335.5611':'Get help',ww-(ok?91:71)*b,wh-34*b);
  return s}
let sheets=[];function make(){skins=[];sheets=[];for(let i=0;i<72;i++){skins.push(skin(ramp(i/72),false));sheets.push(skin(ramp(i/72),false,true))}}
function clamp(p){
  const t=txt.getBoundingClientRect(),h=hero.getBoundingClientRect();
  const x0=phone?-ww*.4:t.right-h.left+16,y0=phone?t.bottom-h.top+14:-wh*.35;
  return[Math.max(x0,Math.min(W-ww*(phone?.6:.7),p[0])),Math.max(y0,Math.min(H-wh*.6,p[1]))]}
function stamp(p,s){x.drawImage(s||sheets[hue++%sheets.length],Math.round(p[0]*D),Math.round(p[1]*D))}
function to(p){ // smear every few pixels between two spots
  p=clamp(p);const dx=p[0]-pos[0],dy=p[1]-pos[1];if(Math.hypot(dx,dy)<(phone?5:7))return;const n=Math.min(60,Math.ceil(Math.hypot(dx,dy)/(phone?6:8)));
  for(let i=1;i<=n;i++){const q=[pos[0]+dx*i/n,pos[1]+dy*i/n];path.push(q);stamp(q)}
  if(n){x.drawImage(skins[(hue+71)%72],Math.round(p[0]*D),Math.round(p[1]*D));pos=p;if(path.length>4000)path.splice(0,path.length-4000)}place()}
function place(){grab.style.transform=`translate(${pos[0]}px,${pos[1]}px)`}
function route(u){ // a long looping ribbon
  const t=txt.getBoundingClientRect(),h=hero.getBoundingClientRect(),l=phone?-ww*.3:t.right-h.left+16,r=W-ww*(phone?.62:.72),a=phone?t.bottom-h.top+14:-wh*.3,b=H-wh*(phone?.9:.75);
  const k=u*Math.PI*2;return[l+(r-l)*(.5-.5*Math.cos(k*1.5)),a+(b-a)*(.5-.5*Math.cos(k*2.5+.4))*(1-.12*u)]}
function finish(){mode='';const p=clamp(phone?[W*.5-ww*.5,H-wh-74]:[W-ww-Math.max(40,W*.07),H*.5-wh*.5]);to(p);hint.hidden=false}
function demo(){
  cancelAnimationFrame(raf);mode='demo';x.clearRect(0,0,cv.width,cv.height);path=[];hue=0;pos=clamp(route(0));stamp(pos);place();
  if(calm){for(let i=1;i<=240;i++)to(route(i/240));finish();return}
  let u=0,last=0;const f=t=>{if(mode!=='demo')return;const dt=last?Math.min(40,t-last):16;last=t;const e=Math.min(1,u+dt/4200);for(let i=1;i<=4;i++)to(route(u+(e-u)*i/4));u=e;if(u<1)raf=requestAnimationFrame(f);else finish()};raf=requestAnimationFrame(f)}
function done(){mode='ok';x.clearRect(0,0,cv.width,cv.height);stamp(pos,good);fix.textContent='Freeze it again';hint.hidden=true}
function repair(){
  if(mode==='ok'){fix.textContent='Fix the window';hint.textContent='Drag the frozen window';demo();return}
  if(mode==='fix')return;cancelAnimationFrame(raf);mode='fix';hint.hidden=true;
  const home=pos.slice();if(calm){done();return}
  const total=path.length;let last=0;const f=t=>{const dt=last?Math.min(40,t-last):16;last=t;let n=Math.max(2,Math.ceil(total*dt/1500));
    while(n--&&path.length){const q=path.pop();x.clearRect((q[0]-1)*D,(q[1]-1)*D,(ww+2)*D,(wh+2)*D);pos=q}
    if(path.length){stamp(pos,good);place();raf=requestAnimationFrame(f)}else{pos=home;place();done()}};raf=requestAnimationFrame(f)}
let d=null;
grab.addEventListener('pointerdown',e=>{if(mode==='fix')return;if(mode==='demo'){cancelAnimationFrame(raf);mode='';hint.hidden=false}grab.setPointerCapture(e.pointerId);if(mode!=='ok')hint.hidden=true;d=[e.clientX-pos[0],e.clientY-pos[1],0,e.offsetX,e.offsetY]});
grab.addEventListener('pointermove',e=>{if(!d)return;d[2]+=Math.abs(e.movementX)+Math.abs(e.movementY);const p=[e.clientX-d[0],e.clientY-d[1]];
  if(mode==='ok'){x.clearRect(0,0,cv.width,cv.height);pos=clamp(p);stamp(pos,good);place()}else to(p)});
const up=e=>{if(!d)return;const k=d;d=null;if(e.type==='pointerup'&&k[2]<6&&k[3]>ww*.5&&k[4]>wh*.65){if(mode==='ok')location.href='tel:9193355611';else repair()}};
grab.addEventListener('pointerup',up);grab.addEventListener('pointercancel',up);
grab.addEventListener('keydown',e=>{const m={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(m){e.preventDefault();if(mode==='fix')return;if(mode==='demo'){cancelAnimationFrame(raf);mode=''}
  if(mode==='ok'){x.clearRect(0,0,cv.width,cv.height);pos=clamp([pos[0]+m[0],pos[1]+m[1]]);stamp(pos,good);place()}else to([pos[0]+m[0],pos[1]+m[1]])}else if(e.key==='Enter'){e.preventDefault();repair()}});
fix.addEventListener('click',repair);
function size(){W=hero.clientWidth;H=hero.clientHeight;phone=innerWidth<=900;D=Math.min(devicePixelRatio||1,phone?2:1.5);cv.width=W*D;cv.height=H*D;ww=phone?216:Math.min(360,W*.25);wh=ww*.55;grab.style.width=ww+'px';grab.style.height=wh+'px';
  make();good=skin([25,177,240],true)}
let lw=0,lh=0;function start(){size();lw=W;lh=H;demo()}
hint.hidden=true;Promise.race([Promise.all([document.fonts.load('600 16px Archivo'),document.fonts.load('40px Krona')]),new Promise(r=>setTimeout(r,900))]).catch(()=>{}).then(start);
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(hero.clientWidth!==lw||Math.abs(hero.clientHeight-lh)>120){fix.textContent='Fix the window';hint.textContent='Drag the frozen window';start()}},200)});
})();
