(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const stage=$('.stage'),cv=$('.scene'),cx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');
const MAX=8,STEP=1,VIEWS={"wide":{"w":1760,"h":1000,"cx":521,"cy":206,"cw":1084,"ch":768,"states":[-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8],"p":{"fl0":[0.33811596035957336,0.6437898874282837],"fld":[0.3437785506248474,0.6390592455863953],"fr0":[0.49923497438430786,0.7585363239049911],"frd":[0.5045232176780701,0.7520369738340378],"rl0":[0.7909202575683594,0.2624218463897705],"rld":[0.7919503450393677,0.2615705132484436],"rr0":[0.8949670195579529,0.28364473581314087],"rrd":[0.8957372307777405,0.28266096115112305]},"ax":0.5,"ay":0.5,"out":46,"lw":5,"ext":0.22,"rx":0.5,"ry":0.5},"tall":{"w":860,"h":1000,"cx":179,"cy":82,"cw":456,"ch":676,"states":[-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8],"p":{"fl0":[0.2484733760356903,0.644606351852417],"fld":[0.25226983428001404,0.6384338438510895],"fr0":[0.5016140341758728,0.6868104338645935],"frd":[0.5039476156234741,0.6801097393035889],"rl0":[0.5745941996574402,0.103549063205719],"rld":[0.5754183530807495,0.10223972797393799],"rr0":[0.7096235156059265,0.11339479684829712],"rrd":[0.7100750803947449,0.1120293140411377]},"ax":0.5,"ay":0.3,"out":60,"lw":7,"ext":0.62,"rx":0.5,"ry":0.5}};
/*VIEWS*/
let view='',V=null,d=0,vel=0,want=0,held=null,pull=null,raf=0,last=0,flash=0,photo=0,photoTo=0,box={x:0,y:0,s:1};
const img=(src)=>new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=no;i.src=src});
/* ---- which camera, and its pictures */
async function load(name){
  if(view===name)return;view=name;V=VIEWS[name];const mine=V;if(!V.f)V.f={};
  if(!V.base)V.base=await img('assets/'+name+'.webp').catch(()=>null);
  if(V!==mine)return;size();draw();stage.classList.toggle('ready',!!V.base);
  if(document.readyState!=='complete')await new Promise(r=>addEventListener('load',r,{once:true}));
  const order=mine.states.slice().sort((a,b)=>Math.abs(a)-Math.abs(b));
  await Promise.all([0,1,2,3].map(async()=>{while(order.length){const s=order.shift();if(V.f[s])continue;const i=await img(`assets/${name}${s>0?'p':'m'}${Math.abs(s*100)}.webp`).catch(()=>null);if(i){mine.f[s]=i;wake()}}}));
  await new Promise(r=>(window.requestIdleCallback||setTimeout)(r));if(!mine.real)mine.real=await img('assets/real-'+name+'.webp').catch(()=>null);
}
function size(){
  const r=cv.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2);if(!r.width||!V)return;
  cv.width=Math.round(r.width*q);cv.height=Math.round(r.height*q);
  const s=Math.max(r.width/V.w,r.height/V.h),ox=(r.width-V.w*s)*V.ax,oy=(r.height-V.h*s)*(r.height<310?.5:V.ay);box={s,x:ox,y:oy,q,w:r.width,h:r.height,l:cv.offsetLeft,t:cv.offsetTop};place();
}
const near=s=>{if(!s)return 0;if(V.f[s])return s;for(let k=STEP;k<=MAX;k+=STEP){const a=Math.abs(s)-k;if(a<=0)return 0;const t=Math.sign(s)*a;if(V.f[t])return t}return 0};
function frame(s,a){cx.globalAlpha=a;const i=s&&V.f[s];if(i)cx.drawImage(i,V.cx,V.cy,V.cw,V.ch);else cx.drawImage(V.base,0,0,V.w,V.h);cx.globalAlpha=1}
function hot(){if(V.hot||!V.base)return V.hot;const c=document.createElement('canvas');c.width=V.w>>1;c.height=V.h>>1;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(V.base,0,0,c.width,c.height);try{const m=g.getImageData(0,0,c.width,c.height),p=m.data;for(let i=0;i<p.length;i+=4){const k=Math.max(0,p[i]-225)/30*(p[i]-p[i+2]>40?1:0);p[i]=255;p[i+1]=70;p[i+2]=50;p[i+3]=255*Math.min(1,k)}g.putImageData(m,0,0);V.hot=c}catch(e){V.hot=null}return V.hot}
function draw(){
  if(!V||!V.base||!box.q)return;const{s,x,y,q}=box;cx.setTransform(1,0,0,1,0,0);cx.imageSmoothingQuality='high';cx.setTransform(s*q,0,0,s*q,x*q,y*q);
  const lo=Math.floor(d/STEP)*STEP,f=(d-lo)/STEP;frame(0,1);if(near(lo))frame(near(lo),1);if(f>.02)frame(near(lo+STEP),f);
  if(Math.abs(d)>.05){const P=(c,k)=>{const a=V.p[c+'0'],b=V.p[c+'d'];return[(a[0]+(b[0]-a[0])*k)*V.w,(a[1]+(b[1]-a[1])*k)*V.h]},L0=P('fl',0),R0=P('fr',0),L1=P('fl',d/2),R1=P('fr',-d/2),E=V.ext,ex=(p,q)=>[p[0]+(p[0]-q[0])*E,p[1]+(p[1]-q[1])*E],a0=ex(L0,R0),b0=ex(R0,L0),a1=ex(L1,R1),b1=ex(R1,L1),mid=[(L0[0]+R0[0])/2,(L0[1]+R0[1])/2];
    cx.globalAlpha=Math.min(1,Math.abs(d)*1.5);cx.fillStyle='rgba(240,16,30,.62)';for(const[p,r]of[[a0,a1],[b0,b1]]){cx.beginPath();cx.moveTo(mid[0],mid[1]);cx.lineTo(p[0],p[1]);cx.lineTo(r[0],r[1]);cx.closePath();cx.fill()}
    cx.lineCap='round';cx.lineWidth=V.lw*1.5;cx.strokeStyle='#ff1f2e';cx.beginPath();cx.moveTo(a1[0],a1[1]);cx.lineTo(b1[0],b1[1]);cx.stroke();cx.lineWidth=V.lw;cx.strokeStyle='#fff4ef';cx.beginPath();cx.moveTo(a0[0],a0[1]);cx.lineTo(b0[0],b0[1]);cx.stroke();cx.globalAlpha=1}
  if(flash>.01&&hot()){cx.globalCompositeOperation='lighter';cx.globalAlpha=flash;cx.filter='blur('+(3*s*q).toFixed(1)+'px)';cx.drawImage(V.hot,0,0,V.w,V.h);cx.filter='none';cx.drawImage(V.hot,0,0,V.w,V.h);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
  if(photo>.001&&V.real){cx.setTransform(q,0,0,q,0,0);const W=box.w,H=box.h,i=V.real,k=Math.max(W/i.width,H/i.height),sk=H*.34,e=-sk+(W+sk*2)*photo;cx.save();cx.beginPath();cx.moveTo(-sk*2,0);cx.lineTo(e+sk/2,0);cx.lineTo(e-sk/2,H);cx.lineTo(-sk*2,H);cx.clip();cx.drawImage(i,(W-i.width*k)*V.rx,(H-i.height*k)*V.ry,i.width*k,i.height*k);cx.restore();
    if(photo<.999){for(const[w,c]of[[22,'rgba(255,40,30,.16)'],[9,'rgba(255,50,40,.4)'],[2.500,'#ffd9d2']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(e+sk/2,0);cx.lineTo(e-sk/2,H);cx.stroke()}}}
}
/* ---- grips sit on the two front corners */
function place(){for(const g of $$('.grip')){const c=g.dataset.c,sg=c==='fr'?-1:1,a=V.p[c+'0'],b=V.p[c+'d'],k=sg*d/2,X=a[0]+(b[0]-a[0])*k,Y=a[1]+(b[1]-a[1])*k,ang=Math.atan2((b[1]-a[1])*V.h,(b[0]-a[0])*V.w);
  const nx=-Math.cos(ang)*V.out,ny=-Math.sin(ang)*V.out;const sm=box.w<700,gy=box.t+box.y+(Y*V.h)*box.s+ny*(sm?.62:1);g.style.transform=`translate(${(box.l+box.x+(X*V.w)*box.s+nx*(sm?.62:1)).toFixed(1)}px,${Math.min(gy,box.t+box.h-(sm?27:36)).toFixed(1)}px)`;g.style.setProperty('--a',(ang*180/Math.PI+90)+'deg');g._u=[Math.cos(ang),Math.sin(ang)]}}
/* ---- a heavy thing on a plate: sticks, slides, lags, stops dead */
function step(t){
  raf=0;const dt=Math.min(.032,(t-last)/1000||.016);last=t;let go=false;
  if(pull){const k=Math.min(1,(t-pull.t)/pull.ms),e=k<.18?0:1-Math.pow(1-(k-.18)/.82,3);d=pull.a+(pull.b-pull.a)*e;vel=0;go=true;if(k>=1){if(pull.q.length){pull={a:d,b:pull.q.shift(),t:t+70,ms:pull.ms,q:pull.q}}else{d=pull.b;pull=null;if(d===0)trued()}}}
  else{let n=Math.max(1,Math.round(dt/.004));const h=dt/n;while(n--){const F=held?(want-d)*95:0,still_=Math.abs(vel)<.05;if(still_&&Math.abs(F)<34){vel=0;continue}vel+=(F-Math.sign(vel||F)*20-vel*17)*h;const o=d;d=Math.max(-MAX,Math.min(MAX,d+vel*h));if(d===o&&Math.abs(d)===MAX)vel=0;if(!held&&Math.sign(vel)!==Math.sign(vel-Math.sign(vel)*20*h))vel=0}
    if(held&&Math.abs(d)<.07&&Math.abs(want)<.3){if(d!==0){d=0;vel=0;trued()}}
    if(held||Math.abs(vel)>.01)go=true;else{const r=Math.round(d);if(Math.abs(d-r)>.004){d+=(r-d)*Math.min(1,dt*9);go=true}else if(d!==r){d=r;if(!r)trued()}}}
  if(flash>0){flash=Math.max(0,flash-dt*1.5);go=true}
  if(photo!==photoTo){photo=still.matches?photoTo:photo+(photoTo>photo?1:-1)*dt*1.15;photo=Math.max(0,Math.min(1,photo));go=true}
  draw();place();tell();if(go)wake();
}
function wake(){if(!raf)raf=requestAnimationFrame(t=>{if(!last||t-last>100)last=t-16;step(t)})}
let armed=false;function trued(){if(armed){flash=1;armed=false}}
/* ---- the number is only the visitor's own push */
const FR=['','1/8','1/4','3/8','1/2','5/8','3/4','7/8'];let said='';
function tell(){
  const e=Math.round(Math.abs(d)*4)*2,k=e+'|'+(held?1:0)+(pull?1:0);if(k===said)return;said=k;if(e>1)armed=true;
  $('.num b').textContent=(e>>3)||!(e&7)?e>>3:'';$('.num small').textContent=FR[e&7];stage.classList.toggle('off',e>0);
  const s=e?(pull?'Coming back…':held?'The whole frame goes with it.':'Out of square.'):(armed||flash?'Square again.':'Square. Push a corner.'),el=$('.state');if(el.textContent!==s)el.textContent=s;
  $('.true').disabled=!e;const g=$('button.grip');g.setAttribute('aria-valuenow',(d).toFixed(3));g.setAttribute('aria-valuetext',e?`${e>>3?(e>>3)+' ':''}${FR[e&7]}`.trim()+' inches out of square':'square');
}
function truer(){held=null;if(still.matches){d=0;flash=0;draw();place();said='';tell();return}const a=d,n=Math.abs(a)>3?4:Math.abs(a)>1?3:2,q=[];for(let i=1;i<=n;i++)q.push(i===n?0:a*Math.pow(1-i/n,1.1));pull={a,b:q.shift(),t:performance.now(),ms:430,q};wake()}
for(const g of $$('.grip')){
  const sg=g.dataset.c==='fr'?-1:1;let x0,y0,w0;
  g.addEventListener('pointerdown',e=>{e.preventDefault();pull=null;held=g;g.classList.add('on');stage.classList.add('held');stage.classList.remove('hint');g.setPointerCapture(e.pointerId);x0=e.clientX;y0=e.clientY;w0=want=d;if(g.focus)g.focus({preventScroll:true});wake()});
  g.addEventListener('pointermove',e=>{if(held!==g)return;const X=e.clientX-x0,Y=e.clientY-y0,pj=X*g._u[0]+Y*g._u[1],ln=Math.hypot(X,Y),m=(Math.abs(pj)>ln*.3?Math.sign(pj)*ln:pj)/(box.w<700?10.5:22);want=Math.max(-MAX,Math.min(MAX,w0+sg*m*2));if(Math.abs(want)<.28)want=0;wake()});
  const up=()=>{if(held===g)held=null;g.classList.remove('on');stage.classList.remove('held');said='';wake()};g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);g.addEventListener('lostpointercapture',up);
}
$('button.grip').addEventListener('keydown',e=>{const k={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:4,PageDown:-4}[e.key];let b=null;if(k)b=Math.max(-MAX,Math.min(MAX,Math.round(d+k)));else if(e.key==='Home')b=0;if(b===null)return;e.preventDefault();stage.classList.remove('hint');if(still.matches){d=b;said='';draw();place();tell()}else{pull={a:d,b,t:performance.now(),ms:300,q:[]};wake()}});
$('.true').addEventListener('click',truer);
$('.see').addEventListener('click',()=>{photoTo=1;stage.classList.add('photo');$('.real').hidden=false;$('.back').focus({preventScroll:true});wake()});
$('.back').addEventListener('click',()=>{photoTo=0;stage.classList.remove('photo');$('.real').hidden=true;$('.see').focus({preventScroll:true});wake()});
/* ---- menus */
const burger=$('.burger'),menu=$('.menu'),shut=x=>$$('.has button').forEach(b=>b!==x&&b.setAttribute('aria-expanded','false'));
burger.addEventListener('click',()=>{const o=menu.classList.toggle('on');burger.setAttribute('aria-expanded',o)});
$$('.has').forEach(l=>{const b=$('button',l);b.addEventListener('click',()=>{shut(b);b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')})});
addEventListener('click',e=>{if(!e.target.closest('.has'))shut();const a=e.target.closest('[data-stay]');if(a){e.preventDefault();const t=$('.toast');t.hidden=false;clearTimeout(t._t);t._t=setTimeout(()=>t.hidden=true,2600)}else if(e.target.closest('.menu a')){menu.classList.remove('on');burger.setAttribute('aria-expanded','false')}});
addEventListener('keydown',e=>{if(e.key==='Escape'){shut();menu.classList.remove('on');burger.setAttribute('aria-expanded','false')}});
const tall=matchMedia('(max-width:760px),(max-aspect-ratio:9/10)'),fit=()=>{load(tall.matches?'tall':'wide');size();draw()};
new ResizeObserver(()=>{size();draw()}).observe(stage);tall.addEventListener('change',fit);if(document.fonts)document.fonts.ready.then(()=>{size();draw()});
stage.classList.add('hint');fit();tell();
/* ---- below the first screen */
const swap=(box,k)=>{$$('.big',box).forEach((b,i)=>{b.classList.toggle('on',i===k);if(i===k)b.loading='eager'});$$('.th',box).forEach((b,i)=>{b.classList.toggle('on',i===k);b.setAttribute('aria-pressed',i===k)})};
$$('.ph,[data-walk]').forEach(x=>$$('.th',x).forEach((b,i)=>b.addEventListener('click',()=>swap(x,i))));
const lns=$$('.ln'),pick=l=>{if(l.classList.contains('on'))return;lns.forEach(o=>{o.classList.toggle('on',o===l);$('.pick',o).setAttribute('aria-expanded',o===l)})};
lns.forEach(l=>{$('.pick',l).addEventListener('click',()=>pick(l));l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(pick.t);pick.t=setTimeout(()=>pick(l),90)}});$('.ph',l).addEventListener('pointerenter',()=>clearTimeout(pick.t))});
const strip=$('.strip'),go=x=>strip.scrollBy({left:x,behavior:still.matches?'auto':'smooth'});
$$('.ar').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.d*strip.clientWidth*.7)));
strip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;const x=e.clientX,s=strip.scrollLeft;strip.classList.add('drag');const mv=v=>strip.scrollLeft=s-(v.clientX-x),up=()=>{strip.classList.remove('drag');removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)});
$('.con form').addEventListener('submit',e=>{e.preventDefault();$('.fm').textContent='This is a design preview. Please contact Spraker Racing at 704-799-1300.'});
})();
