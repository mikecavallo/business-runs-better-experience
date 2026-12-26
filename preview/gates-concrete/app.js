(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// each picture: ground point x, y and pixels per foot
const SP={"house":[474,435,17],"pump":[385,441,9],"pickup":[128,120,14],"lumber":[86,72,16],"pine1":[81,287,9],"pine2":[65,287,9],"pine3":[84,288,9],"oak":[96,290,10],"excav":[65,113,11],"mixer-fx":[211,215,14],"mixer-fz":[183,215,14]};
const cv=$('#site'),x=cv.getContext('2d',{alpha:false}),stake=$('#stake'),range=$('#size'),num=$('#n'),MIN=10,MAX=Math.sqrt(1e5),im={};
let W=0,H=0,D=1,s=MIN,goal=MIN,p=0,cam=null,drag=null,raf=0,last=0,intro=null,ready=false,gp=null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
const st=new Map;let step=.016,busy=false;const pop=(k,on)=>{let v=st.get(k);if(v===undefined||calm)v=on?1:0;else{const n=clamp(v+(on?1:-1)*step/.38,0,1);if(n!==v)busy=true;v=n}st.set(k,v);return 1-(1-v)**3};
let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
// trees: woods behind the house and to the right, some on ground that gets cleared
const trees=[];const tk=['pine1','pine2','pine3','oak'];
for(let i=0;i<230;i++){const a=R(),X=-60+R()*760,Z=-62-R()*(60+a*260);trees.push([X,Z,tk[R()*3.5|0],.8+R()*.4])}
for(let i=0;i<46;i++)trees.push([62+R()*560,-30+R()*70+i*4,tk[R()*4|0],.75+R()*.4]);
for(let i=0;i<34;i++){const t=60+R()*600;trees.push([t,t+R()*320-60,tk[R()*4|0],.75+R()*.4])}
for(let i=0;i<46;i++){const X=-30-R()*150;trees.push([X,70+R()*430,tk[R()*4|0],.75+R()*.4])}
trees.push([-24,-34,'oak',.95],[44,-44,'pine2',1],[56,-22,'oak',.8]);
const wide=()=>innerWidth>900;
function want(k){const f=wide()?.52:.84,w=W/(k*1.4142/f+(wide()?52:30)),h=H/(k*.8112/(wide()?.70:.62)+(wide()?40:26));return Math.min(w,h)}
function look(){const h=s*.4056;return{x:W*(wide()?.655:.5),y:H*(wide()?.545:.56)-h*p}}
const at=(X,Z)=>[cam.x+(X-Z)*.7071*p,cam.y+(X+Z)*.4056*p];
function poly(pts,c){x.beginPath();pts.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fillStyle=c;x.fill()}
const quad=(a,b,c,d)=>[at(a,b),at(c,b),at(c,d),at(a,d)];
function iso(){x.setTransform(.7071*p*D,.4056*p*D,-.7071*p*D,.4056*p*D,cam.x*D,cam.y*D)}
const flat=()=>x.setTransform(D,0,0,D,0,0);
function speck(path,al){if(!gp)return;const l=Math.log2(26/p)/1,o=Math.floor(l),f=l-o;x.save();x.beginPath();path.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.clip();for(const[k,a]of[[o,1-f],[o+1,f]]){if(a<.03)continue;const z=2**k*.06;x.save();x.globalAlpha=al*a;iso();x.scale(z,z);x.fillStyle=gp;const r=(W+H)*1.5/p/z,c=inv(W/2,H/2);x.fillRect(c[0]/z-r,c[1]/z-r,2*r,2*r);x.restore()}x.restore()}
const inv=(a,b)=>{const u=(a-cam.x)/(.7071*p),v=(b-cam.y)/(.4056*p);return[(u+v)/2,(v-u)/2]};
function put(n,X,Z,k=1){const i=im[n];if(!i||k<=.02)return;const m=SP[n],q=p/m[2]*k,[a,b]=at(X,Z),w=i.width*q,h=i.height*q;if(a+w<-w||a-w>W||b+h<0||b-h*1.4>H)return;x.drawImage(i,a-m[0]*q,b-m[1]*q,w,h)}
function draw(){flat();const all=[[0,0],[W,0],[W,H],[0,H]];x.fillStyle='#4d5b2f';x.fillRect(0,0,W,H);speck(all,.55);
 const mk=clamp((s-22)/70,0,1),m=7+38*mk+s*.05,bk=5+s*.02;
 poly(quad(-bk-1.2-s*.012,-bk-1.2-s*.012,s+m+1.2+s*.012,s+m+1.2+s*.012),'#8a5a35');const pad=quad(-bk,-bk,s+m,s+m);poly(pad,'#b9693c');speck(pad,1);
 // forms
 const th=Math.max(2.2,.75*.819*p),up=q=>[q[0],q[1]-th],fw=Math.max(.35,1.6/p),O=quad(-fw,-fw,s+fw,s+fw);x.fillStyle='rgba(40,18,6,.35)';poly([O[1],[O[1][0]+th*1.6,O[1][1]+th*.5],[O[2][0]+th*1.6,O[2][1]+th*.7],O[2]],'rgba(40,18,6,.32)');
 poly([O[3],O[2],up(O[2]),up(O[3])],'#c08b4e');poly([O[1],O[2],up(O[2]),up(O[1])],'#8f6233');poly(O.map(up),'#dcb073');
 // concrete, wettest at the edges just poured
 const steps=9;for(let i=0;i<=steps;i++){const k=s*(1-.034*i*(1+i*.12)),c=Math.round(128+i*7.4);poly(quad(0,0,k,k).map(up),`rgb(${c-2},${c+1},${c+1})`)}
 const T=quad(0,0,s,s).map(up);x.save();x.beginPath();T.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.clip();const g=x.createLinearGradient(T[3][0],T[0][1],T[1][0],T[2][1]);g.addColorStop(.12,'rgba(255,255,255,0)');g.addColorStop(.42,'rgba(246,251,255,.34)');g.addColorStop(.55,'rgba(246,251,255,.05)');g.addColorStop(.72,'rgba(246,251,255,.22)');g.addColorStop(.86,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(T[3][0],T[0][1],T[1][0]-T[3][0],T[2][1]-T[0][1]);x.restore();speck(T,.32);
 // saw joints on the cured part
 const jn=s*.72;x.save();x.translate(0,-th);for(const sp of[5,10,20,40]){const a=clamp((sp*p-26)/40,0,1)*(sp*2*p>220&&sp<40?clamp(2-sp*p/110,0,1):1);if(a<.02)continue;x.globalAlpha=a*.42;x.strokeStyle='#5b6160';x.lineWidth=Math.max(1,.07*p);x.beginPath();for(let q=sp;q<jn;q+=sp){x.moveTo(...at(q,0));x.lineTo(...at(q,jn));x.moveTo(...at(0,q));x.lineTo(...at(jn,q))}x.stroke()}x.restore();
 const wideNow=wide();
 // everything that stands up, back to front
 const L=[[ -27,['house',5,-16.6]],[-8,['lumber',-9,3]],[20,['pickup',36,-12]]];
 trees.forEach(([X,Z,k,z],i)=>{const q=at(X,Z),on=!(wideNow&&q[0]-12*p<W*.40&&q[1]-42*p<H*.80&&q[1]+8*p>0)&&(!(X>-bk-8&&Z>-bk-8)||Math.max(X-(s+m),Z-(s+m))>9),e=z*pop(i,on);if(e>.02)L.push([X+Z,[k,X,Z,e]])});
 const nT=clamp(1+Math.floor((s-25)/58),1,5);for(let i=0;i<5;i++){const a=pop('t'+i,s>25+i*58),q=s*(i+.62)/(nT+.25);if(a){L.push([s+20+q,['mixer-fz',q,s+21,a]]);if(i<nT-1||s<80)L.push([s+20+q*.8,['mixer-fx',s+21,q*.8+4,a]])}}
 const pa=pop('p',s>110);if(pa)L.push([s*1.72+20,['pump',s+24,s*.80,pa]]);const ea=pop('e',s>66);if(ea)L.push([s*1.0+38,['excav',s+m*.78,-2,ea]]);
 L.sort((a,b)=>a[0]-b[0]);for(const q of L)put(...q[1]);
 const c=at(s,s);stake.style.transform=`translate(${c[0]+(cv.offsetLeft||0)}px,${c[1]-th*.5+cv.offsetTop}px)`}
const nice=v=>{if(v>99000)return 1e5;const q=10**Math.max(0,Math.floor(Math.log10(v))-1)/(v>1000?2:1);return Math.max(100,Math.round(v/q)*q)};
let shown='';function tell(){const t=nice(s*s).toLocaleString('en-US');if(t!==shown){shown=t;num.textContent=t;range.setAttribute('aria-valuetext',t+' square feet');$('.yours strong').textContent=t+' square feet'}if(document.activeElement!==range||drag||intro)range.value=Math.round(1000*Math.log(s/MIN)/Math.log(MAX/MIN))}
function tick(t){raf=0;const dt=clamp((t-last)/1000,.004,.05);last=t;let live=false;
 if(intro){intro.t+=dt;const k=clamp(intro.t/intro.d,0,1);s=goal=intro.a*(intro.b/intro.a)**ease(k);p=want(s);live=true;if(k>=1)intro=null}
 else{if(drag){const q=inv(drag[0],drag[1]);goal=clamp((q[0]+q[1])/2,MIN,MAX);if(!isFinite(goal))goal=MIN}
  const ds=goal-s;if(Math.abs(ds)>s*.0008){s+=ds*Math.min(1,dt*(drag?16:7));live=true}else s=goal;const w=want(s),dp=w-p;if(Math.abs(dp)>w*.0008){p+=dp*Math.min(1,dt*(drag?2.2:7));live=true}else p=w}
 cam=look();step=dt;busy=false;draw();tell();if(live||drag||busy)wake()}
const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)},go=()=>{if(!raf){last=performance.now();wake()}};
function fit(){W=cv.clientWidth;H=cv.clientHeight;D=Math.min(devicePixelRatio||1,1.5,2000/W);cv.width=W*D;cv.height=H*D;if(!intro)p=want(s);cam=look();draw();tell()}
const load=n=>new Promise(r=>{const i=new Image;i.onload=()=>r(im[n]=i);i.onerror=()=>r();i.src=`assets/${n}.webp`});
fit();Promise.all([...Object.keys(SP),'ground'].map(load)).then(()=>{gp=im.ground?x.createPattern(im.ground,'repeat'):null;ready=true;stake.classList.add('on');if(calm){s=goal=141.4;p=want(s)}else if(!drag){intro={a:MIN,b:141.4,t:-.5,d:4.6}}fit();go()});
addEventListener('resize',()=>{fit()});
const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};let off=[0,0];
stake.addEventListener('pointerdown',e=>{if(!ready)return;e.preventDefault();stake.setPointerCapture(e.pointerId);intro=null;const a=pt(e),c=at(s,s);off=[c[0]-a[0],c[1]-a[1]];drag=[c[0],c[1]];go()});
stake.addEventListener('pointermove',e=>{if(!drag)return;const a=pt(e);drag=[a[0]+off[0],a[1]+off[1]];wake()});
for(const n of['pointerup','pointercancel','lostpointercapture'])stake.addEventListener(n,()=>{if(drag){drag=null;goal=s;go()}});
range.addEventListener('input',()=>{if(!ready)return;intro=null;goal=MIN*(MAX/MIN)**(range.value/1000);if(calm){s=goal;p=want(s)}go()});
const cm=$('.cmp');$('input',cm).oninput=e=>cm.style.setProperty('--c',e.target.value+'%');
const bg=$('.burger'),nv=$('#nav'),men=o=>{bg.setAttribute('aria-expanded',o);nv.classList.toggle('open',o)};bg.onclick=()=>men(bg.getAttribute('aria-expanded')!='true');nv.onclick=e=>{if(e.target.closest('a:not([data-stay])'))men(false)};addEventListener('keydown',e=>{if(e.key=='Escape'&&nv.classList.contains('open')){men(false);bg.focus()}});
$$('[data-stay]').forEach(a=>a.onclick=e=>e.preventDefault());
$('form').onsubmit=e=>{e.preventDefault();$('.note').innerHTML='This is a design preview. Please contact Gates Concrete at <span style="white-space:nowrap">(919) 934-0033</span>.'};
})();
