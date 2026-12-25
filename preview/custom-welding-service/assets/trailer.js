(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)');
// menu, links without a page, form
const menu=$('#menu'),burger=$('.burger'),shut=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded','false')};
burger.onclick=()=>burger.setAttribute('aria-expanded',String(menu.classList.toggle('open')));
menu.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){shut();burger.focus()}});
$$('[data-none]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact Custom Welding Service at 252-245-1138.'});
// bare frame and finished trailer: drag the edge
const wipe=$('#wipe'),edge=$('#edge');let wd=false;
const cut=v=>{v=Math.min(100,Math.max(0,v));wipe.style.setProperty('--x',v+'%');edge.value=v};
edge.addEventListener('input',()=>cut(+edge.value));
const wx=e=>{const r=wipe.getBoundingClientRect();cut((e.clientX-r.left)/r.width*100)};
wipe.addEventListener('pointerdown',e=>{if(e.button)return;wd=true;wipe.setPointerCapture(e.pointerId);if(e.pointerType==='mouse')wx(e)});
wipe.addEventListener('pointermove',e=>{if(wd)wx(e)});for(const n of['pointerup','pointercancel'])wipe.addEventListener(n,()=>{wd=false});
// gallery: open a photo large
const dlg=$('#big'),bi=$('#bigimg'),shots=$$('.wall button');let at=0;
const show=i=>{at=(i+shots.length)%shots.length;const m=$('img',shots[at]);bi.src='assets/'+shots[at].dataset.p+'.webp';bi.alt=m.alt};
shots.forEach((b,i)=>b.onclick=()=>{show(i);dlg.showModal()});
$('#prev').onclick=()=>show(at-1);$('#next').onclick=()=>show(at+1);$('#shut').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('close',()=>shots[at].focus());
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});

// the trailer: parts rendered ahead of time, moved into place on a canvas
const run=$('#run'),pin=$('#pin'),scene=$('#scene'),cv=$('#cv'),cx=cv.getContext('2d'),mk=()=>document.createElement('canvas'),off=mk(),ox=off.getContext('2d'),sh=mk(),sx_=sh.getContext('2d'),play=$('#play'),gate=$('#gate'),feed=$('#feed');
if(!cx||!ox||!sx_)return;
const BOX={"wf":[876,735,1394,1027],"fra":[232,713,1629,1205],"fr":[232,713,1629,1205],"b0":[747,857,1607,1084],"b1":[712,841,1572,1068],"b2":[677,825,1537,1053],"b3":[642,809,1502,1037],"b4":[608,793,1467,1021],"b5":[573,777,1433,1005],"b6":[538,761,1398,989],"b7":[503,745,1363,973],"b8":[468,729,1328,956],"deck":[468,729,1607,1084],"ff":[844,698,1096,877],"rf":[818,606,1305,852],"rfr":[447,810,787,1090],"rn":[1140,754,1627,1000],"wn":[1261,912,1446,1114],"fn":[1228,875,1476,1052],"gate":[[1304,340,1638,868,0,0],[1304,333,1686,867,338,0],[1305,334,1733,867,724,0],[1305,344,1778,868,1156,0],[1305,361,1820,869,0,538],[1306,387,1857,870,519,538],[1306,421,1890,870,1074,538],[1307,461,1916,871,0,1050],[1307,507,1936,872,613,1050],[1308,558,1949,872,1246,1050],[1309,612,1954,872,0,1464],[1308,669,1953,872,649,1464],[1308,710,1946,889,0,1728],[1307,710,1931,946,642,1728]],"ramp":[[819,562,1135,1075,0,0],[820,589,1181,1076,320,0],[820,628,1226,1077,685,0],[820,678,1268,1078,1095,0],[821,738,1306,1079,0,517],[821,805,1339,1079,489,517],[822,878,1365,1080,1011,517],[823,955,1385,1081,0,862],[823,991,1397,1122,566,862],[824,992,1401,1198,1144,862],[823,993,1398,1271,0,1072],[823,993,1388,1337,579,1072]],"sgate":[[0,2,1828,984,0,0],[0,2,1874,984,1836,0],[0,2,1916,984,0,990],[0,2,1956,984,0,1980],[0,2,1986,984,0,2970],[0,2,2008,986,0,3960],[0,2,2026,986,0,4952],[0,2,2036,986,0,5944],[0,2,2036,986,0,6936],[0,2,2030,986,0,7928],[0,2,2018,986,0,8920],[0,2,1998,986,0,9912],[0,2,1970,986,0,10904],[0,2,1934,986,0,11896]],"sramp":[[0,2,1346,1188,0,0],[0,2,1390,1190,1354,0],[0,2,1426,1190,0,1196],[0,2,1456,1202,1434,1196],[0,2,1478,1194,0,2404],[0,2,1492,1222,1486,2404],[0,2,1498,1246,0,3632],[0,2,1494,1270,1506,3632],[0,2,1482,1294,0,4908],[0,2,1458,1312,1490,4908],[0,2,1428,1326,0,6226],[0,2,1392,1340,1436,6226]],"s_wf":[0,2,1436,1090],"s_fr":[0,2,1684,1222],"s_deck":[0,2,1658,1190],"s_rfr":[0,2,880,1196],"s_rf":[0,2,1398,960],"s_rn":[0,2,1720,1106],"s_wn":[0,2,1486,1122],"s_fn":[0,2,1522,1122],"s_ff":[0,2,1142,948],"amb":[186,786,1706,1308]};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pt=(x,y,z)=>[776.2+233*x-169.3*y,1227.7-56.5*x-77.8*y-271.5*z],d2=(x,y,z)=>[233*x-169.3*y,-56.5*x-77.8*y-271.5*z];
// part: name, window of progress in which it lands, where it hangs before that (metres)
const ORDER=['wf','fr','b8','b7','b6','b5','b4','b3','b2','b1','b0','deck','ff','rf','rfr','rn','wn','fn'];
const M={fr:[.05,.19,0,0,.5],rfr:[.42,.54,.12,0,1.42],rf:[.46,.58,.12,.25,1.48],rn:[.5,.62,.05,-.25,1.38],ff:[.56,.68,.42,.3,1.56],fn:[.58,.7,0,-.75,.42]};
for(let i=0;i<9;i++)M['b'+i]=[.17+.022*(8-i),.29+.022*(8-i),0,(i-4)*.045,0.92+.035*(i%3)];
const GA=[.64,.76,.25,0,1.0],RA=[.7,.8,0,-.55,.5],DOWN=[.84,.935],RDN=[.88,.975],BUILT=.82;
const land=(m,p)=>{const t=cl((p-m[0])/(m[1]-m[0]));return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const away=(m,p)=>{const u=1-land(m,p);return[m[2]*u,m[3]*u,m[4]*u*hf]};
// welds: when, and the joints (metres)
const W=[[.54,[[.02,.02,.57],[.02,.96,.57],[.02,1.92,.57]]],[.58,[[1.62,1.92,.57],[2.6,1.92,.57]]],[.62,[[1.62,.02,.57],[3.62,.02,.57],[2.02,.02,.57]]],[.19,[[.03,.03,.5],[.95,.2,.42]]],[.7,[[1.96,0,.5]]]];
const img={};let hf=1,w=0,h=0,dpr=1,k=1,sx=0,sy=0,ready=false,raf=0,last=0,p=.02,goal=.02,mode='scroll',seen=true,fx=[];
function sprite(c,n,dx,dy,a=1){if(a<=0)return;const b=BOX[n];c.globalAlpha=a;c.drawImage(img[n],b[0]+dx,b[1]+dy,b[2]-b[0],b[3]-b[1])}
function frame(c,n,i,dx,dy,a=1){if(a<=0)return;const b=BOX[n][i],s=img.ks*(n[0]==='s'?.5:1);c.globalAlpha=a;c.drawImage(img[n],b[4]*s,b[5]*s,(b[2]-b[0])*s,(b[3]-b[1])*s,b[0]+dx,b[1]+dy,b[2]-b[0],b[3]-b[1])}
const fall=(r,p)=>{const u=(p-r[0])/(r[1]-r[0]);if(u<=0)return 0;if(u<.8)return Math.pow(u/.8,2.1);const v=(u-.8)/.2;return v<1?1-.07*Math.sin(v*Math.PI):1};
function draw(now){
  const g=away(GA,p),r=away(RA,p),ga=cl((p-GA[0]+.03)/.05),ra=cl((p-RA[0]+.02)/.04),gi=Math.round(fall(DOWN,p)*(BOX.gate.length-1)),ri=Math.round(fall(RDN,p)*(BOX.ramp.length-1)),done=cl((p-.58)/.08);
  // shadows are joined first, so two shadows never look darker than one
  const q=.5;sx_.setTransform(1,0,0,1,0,0);sx_.clearRect(0,0,sh.width,sh.height);sx_.setTransform(dpr*k*q,0,0,dpr*k*q,dpr*sx*q,dpr*sy*q);
  const cast=(o)=>{const t=[o[0]+.652*o[2],o[1]+.33*o[2],0];return d2(...t)};
  for(const n of['wf','fr','rfr','rf','rn','wn','fn','ff']){const o=M[n]?away(M[n],p):[0,0,0];sprite(sx_,'s_'+n,...cast(o))}
  {const o=away([.17,.46,0,0,1.06],p);sprite(sx_,'s_deck',...cast(o))}
  frame(sx_,'sgate',gi,...cast(g),ga);frame(sx_,'sramp',ri,...cast(r),ra);
  ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,off.width,off.height);ox.globalAlpha=.66;ox.drawImage(sh,0,0,off.width,off.height);
  ox.globalCompositeOperation='source-in';ox.globalAlpha=1;ox.fillStyle='#1d1a22';ox.fillRect(0,0,off.width,off.height);ox.globalCompositeOperation='source-over';
  ox.setTransform(dpr*k,0,0,dpr*k,dpr*sx,dpr*sy);sprite(ox,'amb',0,0,.25+.5*land([.05,.5],p));
  frame(ox,'gate',gi,...d2(...g),ga);
  for(const n of ORDER){
    if(n==='deck'){sprite(ox,n,0,0,done);continue}
    if(n[0]==='b'&&done>=1)continue;
    const o=M[n]?d2(...away(M[n],p)):[0,0];
    if(n==='fr'){const t=cl((p-.3)/.14);if(t<1)sprite(ox,'fra',...o);sprite(ox,'fr',...o,t);continue}
    sprite(ox,n,...o);
  }
  frame(ox,'ramp',ri,...d2(...r),ra);
  for(const f of fx){const a=now-f.t;if(a<0)continue;
    if(f.dust){const u=a/f.d;ox.globalAlpha=.34*(1-u)*Math.min(1,u*8);const R=f.r*(.4+u*1.1),X=f.x+f.vx*u,Y=f.y-26*u,G=ox.createRadialGradient(X,Y,0,X,Y,R);G.addColorStop(0,'#e4d9c4');G.addColorStop(1,'rgba(228,217,196,0)');ox.fillStyle=G;ox.fillRect(X-R,Y-R,2*R,2*R);continue}
    const hot=cl(1-a/1100);ox.globalAlpha=hot;let G=ox.createRadialGradient(f.x,f.y,0,f.x,f.y,13);G.addColorStop(0,'#ffd9a0');G.addColorStop(.35,'#ff7a1c');G.addColorStop(1,'rgba(255,80,0,0)');ox.fillStyle=G;ox.fillRect(f.x-13,f.y-13,26,26);
    if(a<300){const s=(1-a/300)*(.7+.3*Math.sin(a*.21+f.x));ox.globalAlpha=s;const R=62;G=ox.createRadialGradient(f.x,f.y,0,f.x,f.y,R);G.addColorStop(0,'#fff');G.addColorStop(.12,'#f4fbff');G.addColorStop(.3,'rgba(150,205,255,.6)');G.addColorStop(1,'rgba(110,170,255,0)');ox.fillStyle=G;ox.fillRect(f.x-R,f.y-R,2*R,2*R)}
    if(a<480){ox.globalAlpha=1-a/480;ox.strokeStyle='#ffe2a6';ox.lineWidth=2.2;ox.beginPath();const u=a/1000;for(let i=0;i<6;i++){const v=f.s[i],X=f.x+v[0]*u,Y=f.y+v[1]*u+620*u*u;ox.moveTo(X,Y);ox.lineTo(X-v[0]*.016,Y-(v[1]+1240*u)*.016)}ox.stroke()}
  }
  ox.globalAlpha=1;cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(off,0,0);
}
const wake=()=>{if(!raf&&ready&&seen)raf=requestAnimationFrame(tick)};
const hit=(t,l)=>l.forEach((v,i)=>{const[x,y]=pt(...v);fx.push({t:t+i*110,x,y,d:1100,s:Array.from({length:6},(_,j)=>[(Math.sin(j*2.4+i)*150),-90-70*Math.cos(j*1.7+i)])})});
const puff=(t,a,b)=>{for(let i=0;i<7;i++){const u=i/6,q=pt(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,.02);fx.push({t:t+i%3*30,dust:1,x:q[0],y:q[1],r:46+i%3*14,vx:(i%2?1:-1)*24,d:850})}};
function label(){feed.value=Math.round(p*1000);feed.setAttribute('aria-valuetext',p<.05?'taken apart':p>.99?'built, gate and ramps down':p>=BUILT?'built':Math.round(p/BUILT*100)+' percent built');const dn=goal>.9;gate.textContent=dn?'Raise the gate':'Lower the gate';play.textContent=mode==='play'?'Stop':p>.8?'Build it again':'Build the trailer'}
function tick(now){
  raf=0;const dt=last?Math.min(.05,(now-last)/1000):.016;last=now;const c=calm.matches,was=p;let move=false;
  if(mode==='play'){goal=Math.min(1,goal+dt/8.5);if(goal>=1&&p>=1)mode='hold'}
  const d=goal-p,st=c?Math.abs(d):Math.max(Math.abs(d)*(1-Math.exp(-dt*7)),.0004);p=Math.abs(d)<=st?goal:p+Math.sign(d)*Math.min(st,dt*(p>.8?.13:.4));
  if(p!==was){move=true;if(p>was&&!c){for(const[a,l]of W)if(was<a&&p>=a)hit(now,l);const G=DOWN[0]+.8*(DOWN[1]-DOWN[0]),R=RDN[0]+.8*(RDN[1]-RDN[0]);if(was<G&&p>=G)puff(now,[4.95,.05],[4.95,1.9]);if(was<R&&p>=R){puff(now,[.2,-1.54],[.56,-1.54]);puff(now,[1.12,-1.54],[1.48,-1.54])}}label()}
  fx=fx.filter(f=>now-f.t<f.d);if(fx.length)move=true;
  draw(now);if(move||mode==='play')wake();else{last=0;label()}
}
function fromScroll(){const r=run.getBoundingClientRect(),n=r.height-pin.offsetHeight,y=cl((parseFloat(getComputedStyle(pin).top)-r.top)/n);return .04+.96*cl(y/.9)}
let lastY=scrollY;
addEventListener('scroll',()=>{if(!ready||Math.abs(scrollY-lastY)<3)return;lastY=scrollY;if(!seen)return;mode='scroll';goal=fromScroll();wake()},{passive:true});
play.onclick=()=>{if(mode==='play'){mode='hold';goal=p;label();return}if(goal>.8){goal=p=0;fx=[]}mode='play';if(calm.matches)goal=1;label();wake()};
gate.onclick=()=>{mode='hold';goal=goal>.9?BUILT:1;if(p<.7&&calm.matches)p=goal;label();wake()};
feed.addEventListener('input',()=>{mode='hold';goal=feed.value/1000;wake()});
// drag sideways across the trailer to build it or take it apart; up and down still scrolls the page
let dr=null;cv.addEventListener('pointerdown',e=>{if(!ready||e.button)return;dr={x:e.clientX,g:goal};cv.setPointerCapture(e.pointerId);cv.classList.add('held')});
cv.addEventListener('pointermove',e=>{if(!dr)return;const v=e.clientX-dr.x;if(Math.abs(v)<4)return;mode='hold';goal=cl(dr.g+v/Math.min(w*.75,900));wake()});
const lift=()=>{dr=null;cv.classList.remove('held')};cv.addEventListener('pointerup',lift);cv.addEventListener('pointercancel',lift);
const full={};
function shrink(){for(const n in full){const im=full[n];if(Array.isArray(BOX[n]?.[0])){img[n]=im;continue}const b=BOX[n],W=Math.round((b[2]-b[0])*k*dpr);if(W<im.width*.8){const c=mk();c.width=W;c.height=Math.max(1,Math.round((b[3]-b[1])*k*dpr));const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);img[n]=c}else img[n]=im}}
function size(){
  const W=pin.clientWidth,H=pin.clientHeight,a=pin.getBoundingClientRect(),b=scene.getBoundingClientRect();if(!W||!H)return;
  k=b.width/2100;sx=b.left-a.left;sy=b.top-a.top;const d=Math.min(2,devicePixelRatio||1,Math.sqrt(3.2e6/(W*H)));
  if(W!==w||H!==h||d!==dpr||!cv.width){w=W;h=H;dpr=d;cv.width=off.width=Math.round(w*d);cv.height=off.height=Math.round(h*d);sh.width=Math.ceil(cv.width/2);sh.height=Math.ceil(cv.height/2)}
  hf=1;if(W<=860){const s=$('.say').getBoundingClientRect().bottom-a.top;hf=cl((sy+640*k-s-10)/(271.5*k*1.5),.2,1.3)}
  if(ready){shrink();draw(performance.now());wake()}
}
(async()=>{
  const small=matchMedia('(max-width:860px)').matches,suf=small?'-s':'';img.ks=small?.5:.72;
  await Promise.all(Object.keys(BOX).map(async n=>{const i=new Image();i.src='assets/'+n+suf+'.webp';await i.decode();full[n]=i}));
  size();ready=true;goal=fromScroll();p=goal<.1&&!calm.matches?0:goal;lastY=scrollY;shrink();label();draw(performance.now());root.classList.add('live');$('#tools').hidden=false;
  new ResizeObserver(size).observe(pin);new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){if(mode==='scroll')goal=fromScroll();wake()}else if(mode==='play'){mode='hold';goal=p;label()}}).observe(pin);wake();
})().catch(()=>{});
})();
