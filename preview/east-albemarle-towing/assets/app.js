(()=>{
const $=s=>document.querySelector(s),hero=$('.hero'),cv=$('#scene'),X=cv.getContext('2d'),drum=$('#drum'),dc=$('#dc'),D=dc.getContext('2d'),hint=$('#hint'),btn=$('#pull')
let auto=false;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t)
// world = background picture pixels, 3180 x 1500. PATH = height of the ground under the near wheels
const PATH=/*path*/[1077,1077,1077,1077,1076,1076,1076,1077,1077,1077,1078,1079,1080,1081,1082,1082,1083,1084,1084,1084,1084,1084,1084,1084,1084,1084,1083,1083,1082,1082,1081,1080,1080,1079,1079,1079,1078,1078,1078,1078,1077,1077,1077,1077,1076,1076,1076,1076,1076,1076,1076,1076,1076,1076,1076,1077,1077,1078,1078,1078,1079,1079,1080,1080,1080,1080,1081,1081,1080,1080,1080,1079,1079,1079,1079,1079,1079,1079,1079,1079,1079,1079,1079,1079,1079,1079,1079,1080,1080,1080,1080,1080,1079,1079,1079,1079,1079,1080,1080,1080,1081,1082,1082,1083,1084,1084,1084,1084,1084,1084,1084,1084,1084,1083,1083,1081,1080,1077,1074,1070,1066,1061,1056,1051,1046,1041,1036,1031,1026,1021,1015,1010,1004,998,992,986,979,972,966,959,953,946,940,933,927,920,914,907,901,895,889,883,877,872,866,860,855,849,844,838,833,828,824,819,815,812,808,805,803,800,798,796,793,792,790,788,787,786,784,783,782,781,780,779,779,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,779,779,779,779,779,779,779,779,779,779,779,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,777,777,777,777,777,777,777,777,777,777,777,777,777,777,777,777,777,777,778,778,778,778,778,778,778,779,779,779,779,779,779,779,779,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,778,779,779,779,779,779,779,779,779,778,778,778,778,778,778,779,779,779,779,780,780,780,780,779,779,779,778,778,778,778,778,778,778,779,779,779,779,779,779,779,779,779,779,779,779,779,779,779,779,779,779,779,779,779,779,779,779,779,778,778,778,778,778,778,778,778,778,779,779,779,779]/**/,PX0=-244.3,PDX=9.488,gy=x=>{const u=clamp((x-PX0)/PDX,0,PATH.length-1.001),i=u|0;return mix(PATH[i],PATH[i+1],u-i)+10+20*clamp((x-830)/110,0,1)*clamp((1560-x)/200,0,1)}
const K=.808,WB=524*K,WR=61*K,WATER=1002,TX=2092,TY=302,TS=.55,TIP=[TX+103*TS,TY+417*TS],BAR=[TX+745*TS,TY+82*TS]
const R0=322,R1=1380,TURNS=3.2,SLACK=.45,FULL=TURNS*TAU,PER=(R1-R0)/(TURNS-SLACK)/TAU
const I={},names=['plate','plate-a','plate-b','truck','truck-a','car','car-a','wheel','wheel-a','hook','drum']
const load=n=>new Promise(r=>{const i=new Image;i.onload=()=>{I[n]=i;r(1)};i.onerror=()=>r(0);i.src='assets/'+n+'.webp'})
let KS=1;let W=0,H=0,dpr=1,s=1,phone=false,vis=true,run=false
let turn=0,want=0,pos=R0,vel=0,tilt=0,tv=0,tens=0,roll=0,wet=0,last=-1e9,t0=0,done=false,moved=false,shown=-1
const drops=[],rings=[]
const cc=document.createElement('canvas'),C=cc.getContext('2d')
function size(){W=hero.clientWidth;phone=W<=760;H=phone?530:hero.clientHeight;dpr=Math.min(devicePixelRatio||1,phone?2:1.5);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 s=Math.max(H/1500,W/2660);KS=(phone?W/1180:s)*dpr;cc.width=Math.ceil(900*KS);cc.height=Math.ceil(620*KS)}
// the car, drawn on its own so it can also be mirrored in the water
function car(k,a,p){C.setTransform(1,0,0,1,0,0);C.clearRect(0,0,cc.width,cc.height);C.setTransform(k,0,0,k,450*k,310*k);C.rotate(p.r);const body=f=>{C.save();C.translate(0,-60*K);C.rotate(p.t);C.translate(0,60*K);f();C.restore()};
 const u=K,bx=-(166+262)*u,by=0,im=I.car;const put=(img,x,y,w,h)=>C.drawImage(img,x,y,w,h)
 C.globalCompositeOperation='source-over';C.globalAlpha=1;body(()=>put(im,bx-90*u,-(465-150)*u+p.b,1100*u,465*u))
 C.fillStyle='#05070a';for(const x of [166,690]){C.beginPath();C.arc(bx+x*u,-60*u,64*u,0,TAU);C.fill()}
 for(const [w,al] of [['wheel',1],['wheel-a',a]]){C.globalCompositeOperation=al===1&&w==='wheel'?'source-over':'lighter';C.globalAlpha=al;for(const x of [166,690]){C.save();C.translate(bx+x*u,-60*u+(x<300?p.s0:p.s1));C.rotate(roll);put(I[w],-74*u,-74*u,148*u,148*u);C.restore()}}
 C.globalAlpha=1;C.globalCompositeOperation='source-atop';let g=C.createLinearGradient(0,-150*u,0,-30*u);g.addColorStop(0,'rgba(52,36,22,0)');g.addColorStop(.55,'rgba(52,36,22,.18)');g.addColorStop(1,'rgba(44,30,18,.80)');C.fillStyle=g;C.fillRect(-440,-300,880,460)
 {const yl=WATER-gy(R0)-2,w=C.createLinearGradient(0,yl,0,yl+90);w.addColorStop(0,'rgba(12,16,18,.50)');w.addColorStop(1,'rgba(14,14,13,.30)');C.fillStyle=w;C.beginPath();C.moveTo(-440,yl+3);for(let x=-440;x<=440;x+=22)C.lineTo(x,yl+Math.sin(x*.05)*1.6);C.lineTo(440,200);C.lineTo(-440,200);C.fill();C.strokeStyle='rgba(222,226,220,.07)';C.lineWidth=1.6;C.beginPath();for(let x=-440;x<=440;x+=22)C.lineTo(x,yl-1+Math.sin(x*.05)*1.6);C.stroke()}
 g=C.createLinearGradient(-350,0,350,0);const f=p.lit;g.addColorStop(0,`rgba(5,9,18,${.30-.16*f})`);g.addColorStop(.62,`rgba(5,9,18,${.12-.09*f})`);g.addColorStop(1,'rgba(5,9,18,0)');C.fillStyle=g;C.fillRect(-440,-300,880,460)
 C.globalCompositeOperation='lighter';C.globalAlpha=a;body(()=>put(I['car-a'],bx-90*u,-(465-150)*u+p.b,1100*u,465*u));C.globalAlpha=1;C.globalCompositeOperation='source-over'}
function draw(now){const prog=clamp((pos-R0)/(R1-R0),0,1),cmx=pos+WB/2,cmy=(gy(pos)+gy(pos+WB))/2
 let cx,cy;if(phone){const a=ease(clamp(prog/.3,0,1)),b=ease(clamp((prog-.68)/.32,0,1)),win=mix(mix(2200,1180,a),1430,b);s=W/win;cx=mix(mix(178,cmx-.44*win,a),1236,b);cy=mix(mix(905,cmy-70,a),700,b)-(mix(236,262,a)-8*b)/s}else{const vw=W/s;cx=mix(Math.min(172,3180-vw),3180-vw,ease(clamp(prog*1.1,0,1))*.86);cy=Math.max(0,(1500-H/s)*.62)}
 const k=s*dpr
 // camera follows the car up the bank
 const act=calm?0:clamp(1-(now-last-4500)/1500,0,1),ph=now/2600*TAU,pa=Math.pow(Math.max(0,Math.cos(ph)),3),pb=Math.pow(Math.max(0,Math.cos(ph-2.1)),3),A=mix(.55,.14+.86*pa,act),B=mix(.85,.30+.70*pb,act),T=mix(.55,.22+.42*Math.max(pa,pb),act)
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#0a111d';X.fillRect(0,0,cv.width,cv.height);X.setTransform(k,0,0,k,-cx*k,-cy*k);X.globalCompositeOperation='source-over';X.globalAlpha=1;X.drawImage(I.plate,0,0,3180,1500)
 X.globalCompositeOperation='lighter';X.globalAlpha=A;X.drawImage(I['plate-a'],0,0,3180,1500);X.globalAlpha=B;X.drawImage(I['plate-b'],0,0,3180,1500);X.globalAlpha=1;X.globalCompositeOperation='source-over'
 if(phone){let g=X.createLinearGradient(0,-3,0,330);g.addColorStop(0,'#0a111d');g.addColorStop(1,'rgba(10,17,29,0)');X.fillStyle=g;X.fillRect(0,-4,3180,340);g=X.createLinearGradient(0,1200,0,1503);g.addColorStop(0,'rgba(10,17,29,0)');g.addColorStop(1,'#0a111d');X.fillStyle=g;X.fillRect(0,1200,3180,304)}
 // wet tracks where the tires have been
 {let xs=886;while(xs<1100&&gy(xs)>WATER-4)xs+=4;const xe=pos+WB;if(xe>xs+8){X.lineCap='round';X.lineJoin='round';for(const [o,w,al] of [[-17,9,.42],[1,14,.62]]){const tr=()=>{X.beginPath();for(let x=xs;x<=xe;x+=12)x===xs?X.moveTo(x,gy(x)+o):X.lineTo(x,gy(x)+o)};X.strokeStyle=`rgba(17,11,7,${al})`;X.lineWidth=w;tr();X.stroke();X.strokeStyle='rgba(205,205,200,.07)';X.lineWidth=w*.28;X.setLineDash([26,15,9,20]);tr();X.stroke();X.setLineDash([])}}}
 // truck on its own shadow
 const sh=(x,y,rx,ry,o,a=0)=>{X.save();X.translate(x,y);X.rotate(a);X.scale(1,ry/rx);const g=X.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(2,4,9,${o})`);g.addColorStop(.55,`rgba(2,4,9,${o*.72})`);g.addColorStop(1,'rgba(2,4,9,0)');X.fillStyle=g;X.beginPath();X.arc(0,0,rx,0,TAU);X.fill();X.restore()}
 sh(TX+470,TY+490,500,44,.92);sh(TX+92,TY+478,100,17,.95);sh(TX+682,TY+536,135,20,.95);sh(TX+440,TY+515,330,30,.8)
 X.drawImage(I.truck,TX,TY,979,567);X.globalCompositeOperation='lighter';X.globalAlpha=T;X.drawImage(I['truck-a'],TX,TY,979,567)
 X.globalAlpha=1;const gl=(x,y,r,o)=>{const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,176,70,${o})`);g.addColorStop(.18,`rgba(255,140,30,${o*.42})`);g.addColorStop(1,'rgba(255,110,10,0)');X.fillStyle=g;X.fillRect(x-r,y-r,2*r,2*r)}
 gl(BAR[0],BAR[1],330,.30+.45*T);gl(BAR[0]-6,BAR[1],62,.5+.5*T);gl(TX+609*TS,TY+635*TS,46,.35);X.globalCompositeOperation='source-over'
 // car
 const x0=pos,x1=pos+WB,b=x=>{const m=clamp((x-860)/120,0,1)*clamp((1480-x)/120,0,1);return m*(3.2*Math.sin(x*.061)+2.4*Math.sin(x*.137+1))},y0=gy(x0)+b(x0),y1=gy(x1)+b(x1),mx=(x0+x1)/2,my=(y0+y1)/2
 const p={r:Math.atan2(y1-y0,WB),t:tilt,b:Math.abs(tilt)*30,s0:0,s1:0,lit:clamp((pos-500)/700,0,1)};car(KS,.10+.75*A*(.55+.45*p.lit),p)
 const bob=Math.sin(now/900)*.8*(calm?0:1),wl=WATER+bob,ox=mx-450,oy=my-310
 const low=Math.max(y0,y1)>WATER-4,below=clamp((Math.max(y0,y1)-WATER)/60,0,1)
 for(const [x,y] of [[x0,y0],[x1,y1]])if(y<WATER+8){const a=Math.atan2(gy(x+45)-gy(x-45),90);sh(x,y+3,84,11,.95,a);sh(x,y-1,60,8,.8,a)};if(!low)sh(mx,my+3,330,20,.85)
 if(below>0||my<WATER){ // reflection, broken up by the ripples
  const top=wl,ht=Math.max(0,250-Math.max(0,WATER-my)*1.0);if(ht>12)for(let i=0;i<ht;i+=5){const sy=(top-i-oy)*KS,al=.40*(1-i/ht)*(low?1:.55);if(sy<0||sy>cc.height)continue;X.globalAlpha=al;const w=Math.sin(i*.21+now/420*(calm?0:1))*(1.5+i*.05)+Math.sin(i*.09-now/700*(calm?0:1))*2;X.drawImage(cc,0,sy,cc.width,Math.max(1,5*KS),ox+w,top+i,900,5.6)}X.globalAlpha=1}
 if(low){X.save();X.beginPath();X.rect(ox,wl,900,300);X.clip();X.globalAlpha=.09;X.drawImage(cc,ox,oy,900,620);X.restore();X.globalAlpha=1;
  X.save();X.beginPath();X.rect(ox,oy-50,900,wl-oy+50);X.clip();X.drawImage(cc,ox,oy,900,620);X.restore()
  // the body sits in the water: a dark contact, a bright broken lip and ripples spreading from it
  const cw=868,l0=mx-360*Math.cos(p.r)+6,r0=Math.min(mx+352*Math.cos(p.r),cw),m=(l0+r0)/2,hw=(r0-l0)/2;if(hw>12){X.lineCap='round';X.strokeStyle='rgba(8,11,12,.55)';X.lineWidth=5;X.beginPath();X.moveTo(l0+8,wl+2);X.lineTo(r0-6,wl+2);X.stroke()
  for(let i=0;i<5;i++){X.strokeStyle=`rgba(205,216,222,${[.42,.24,.17,.11,.07][i]})`;X.lineWidth=[1.8,1.5,1.4,1.2,1][i];X.setLineDash(i?[46+i*14,16+i*9,22,12+i*5]:[]);X.lineDashOffset=i*31+(calm?0:now*.006*(i%2?1:-1));X.beginPath();X.ellipse(m,wl+1,hw+i*15+2,5+i*8.5,0,.06,Math.PI-.06);X.stroke()}X.setLineDash([])}}
 else X.drawImage(cc,ox,oy,900,620)
 for(const r of rings){X.globalAlpha=r.o*r.l;X.strokeStyle='#c8d4da';X.lineWidth=1.5;X.beginPath();X.ellipse(r.x,r.y,r.r,r.r*.17,0,0,TAU);X.stroke()}X.globalAlpha=1
 X.lineCap='round';for(const d of drops){X.globalAlpha=d.o;X.strokeStyle=d.c;X.lineWidth=d.w;X.beginPath();X.moveTo(d.x,d.y);X.lineTo(d.x-d.vx*.02,d.y-Math.min(34,d.vy*.055)-3);X.stroke()}X.globalAlpha=1
 // the line: boom head to the tow eye
 const pr=p.r+p.t,ca=Math.cos(pr),sa=Math.sin(pr),nx=(846-428)*K,ny=-60*K,ex=mx+nx*ca-ny*sa,ey=my+nx*sa+ny*ca,an=Math.atan2(TIP[1]-ey,TIP[0]-ex)*(tens*.92+.08)+(1-tens)*.10,HL=136,h=[ex+Math.cos(an)*HL,ey+Math.sin(an)*HL]
 const sag=(1-tens)*165+Math.sin(now/38)*2*tens*Math.min(1,Math.abs(vel)/60)*(calm?0:1),q=[(h[0]+TIP[0])/2,(h[1]+TIP[1])/2+sag*2]
 const line=(c,w)=>{X.strokeStyle=c;X.lineWidth=w;X.beginPath();X.moveTo(h[0],h[1]);X.quadraticCurveTo(q[0],q[1],TIP[0],TIP[1]);X.stroke()};X.lineCap='butt'
 const rig=()=>{line('#1a140e',5.4);line('#7d6e58',3.7);X.setLineDash([4,3.4]);X.lineDashOffset=-(turn*PER)%7.4;line('#c3b08e',1.7);X.setLineDash([])
 X.save();X.translate(ex,ey);X.rotate(an);X.drawImage(I.hook,-2,-50*.395,360*.395,100*.395);X.restore()}
 const inw=()=>{X.beginPath();X.rect(0,wl+1,905,500)}
 X.save();X.beginPath();X.rect(0,-400,3180,wl+401);X.rect(905,wl+1,2300,500);X.clip();rig();X.restore();X.save();inw();X.clip();X.globalAlpha=.24;rig();X.restore()
}
function spin(){const im=I.drum;if(!im)return;const f=(turn/(TAU/75))%15,i=Math.floor(f),e=im.width/5;if(i===shown)return;shown=i;D.clearRect(0,0,564,564);D.drawImage(im,(i%5)*e,(i/5|0)*e,e,e,0,0,564,564)}
let pt=0
function tick(now){if(!run)return;const dt=Math.min(.04,(now-pt)/1000||.016);pt=now
 if(auto){want=Math.min(FULL,want+2.62*dt);last=now;if(want>=FULL)auto=false}const step=clamp(want-turn,0,9*dt);turn+=calm?want-turn:step
 const goal=clamp(R0+(turn-SLACK*TAU)*PER,R0,R1);{const up=pos>R1-14&&turn>=FULL-.2,tg=ease(clamp(turn/(SLACK*TAU),0,1))*(up?.86:1);tens+=(tg-tens)*(calm?1:up?.04:.5)}
 if(calm)pos=goal;else{const n=4;for(let i=0;i<n;i++){const h=dt/n,st=goal-pos,hold=pos<1500&&pos>R0-1?16:6;let f=0;if(Math.abs(vel)>3||st>hold)f=st*46-vel*11;else vel*=.8;vel=Math.max(-14,vel+f*h);pos=clamp(pos+vel*h,R0,R1+2);tv+=(-tilt*150-tv*7-(f*.000085))*h*3;tilt=clamp(tilt+tv*h,-.03,.03)}}
 roll=(pos-R0)/WR
 if(!calm){const mv=vel>12;if(mv)wet=Math.min(1,wet+dt*1.2);else wet=Math.max(0,wet-dt*.16)
  const x0=pos,x1=pos+WB,r=Math.atan2(gy(x1)-gy(x0),WB),mx=(x0+x1)/2,my=(gy(x0)+gy(x1))/2;const up=clamp((WATER-my+30)/90,0,1)*(1-clamp((pos-1080)/260,0,1)*.75)
  if(wet>.02&&up>0){let n=wet*up*620*dt;while(n>0){if(Math.random()<n){const a=mix(-352,352,Math.random()),l=(a-0)*Math.cos(r),near=Math.random()<.72?Math.round(a/118)*118+Math.random()*9:a,x=mx+near*Math.cos(r)+42*K*Math.sin(r),y=my+near*Math.sin(r)-42*K;if(y<WATER-3&&Math.abs(near+212)>56&&Math.abs(near-212)>56)drops.push({x,y,vx:vel*.3-8+Math.random()*12,vy:20+Math.random()*50,o:.45+Math.random()*.45,w:1.3+Math.random()*2,c:Math.random()<.5?'#dfe9ee':'#bfa98a',f:y+42*K+8})}n--}}
  if(mv&&gy(x0)>WATER-10&&Math.random()<dt*9)rings.push({x:x0-120+Math.random()*560,y:WATER+6+Math.random()*26,r:14,o:.34,l:1})
  for(let i=drops.length;i--;){const d=drops[i];d.vy+=900*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;const gr=Math.min(WATER+6,Math.max(d.f,gy(d.x)+6));if(d.y>gr){if(gr>=WATER&&Math.random()<.10&&rings.length<26)rings.push({x:d.x,y:WATER+8+Math.random()*10,r:3,o:.42,l:1});drops.splice(i,1)}}
  for(let i=rings.length;i--;){const r=rings[i];r.r+=46*dt;r.l-=dt*.85;if(r.l<=0)rings.splice(i,1)}}
 say();spin();draw(now)
 const busy=auto||Math.abs(want-turn)>.001||Math.abs(vel)>1||drops.length||rings.length||now-last<6200
 if(!busy||calm&&!auto){run=false;return}
 if(vis&&!document.hidden)requestAnimationFrame(tick);else run=false}
let word='';function say(){const v=Math.round(clamp((pos-R0)/(R1-R0),0,1)*100),w=v>=99?'up':turn<.05?'start':v<1?'slack':v<45?'pull':'bank';if(w===word&&+drum.getAttribute('aria-valuenow')===v)return label();drum.setAttribute('aria-valuenow',v)
 if(w!==word){word=w;const m={start:['Turn the drum to pull the car up the bank.','Car is in the creek'],slack:['The line is coming tight.','The line is coming tight'],pull:['Keep turning. Let go any time and it holds.','Car is coming out of the water'],bank:['Up the bank. Keep turning.','Car is on the bank'],up:['Up the bank.','Car is up the bank']}[w];hint.textContent=m[0];drum.setAttribute('aria-valuetext',m[1]);}label()}
function label(){btn.textContent=word==='up'?'Start again':auto?'Hold it there':'Winch it in'}
function wake(){last=performance.now();go()}
function go(){if(!run&&hero.classList.contains('on')){run=true;pt=performance.now();requestAnimationFrame(tick)}}
function wind(a){if(word==='up')return;auto=false;want=clamp(want+a,0,FULL);wake()}
function reset(){auto=false;turn=want=0;pos=R0;vel=tilt=tv=wet=0;drops.length=rings.length=0;shown=-1;wake()}
let grab=null;const ang=e=>{const b=drum.getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height*.576,(e.clientX-b.left-b.width*.585)*1.08)}
drum.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();try{drum.setPointerCapture(e.pointerId)}catch(_){}grab={a:ang(e),d:0,t:performance.now()};wake()})
drum.addEventListener('pointermove',e=>{if(!grab)return;const a=ang(e);let d=a-grab.a;d-=Math.round(d/TAU)*TAU;grab.a=a;grab.d+=Math.abs(d);if(d>0)wind(Math.min(d,1.2))})
const drop=e=>{if(grab&&e.type==='pointerup'&&grab.d<.06&&performance.now()-grab.t<400)wind(TAU*.25);grab=null};drum.addEventListener('pointerup',drop);drum.addEventListener('pointercancel',drop)
drum.addEventListener('keydown',e=>{const a={ArrowRight:.35,ArrowUp:.35,PageUp:1.6,Enter:1.6,' ':1.6}[e.key];if(e.key==='Home'){e.preventDefault();reset()}else if(e.key==='End'){e.preventDefault();wind(FULL)}else if(a){e.preventDefault();wind(a)}})
btn.addEventListener('click',()=>{if(word==='up')reset();else if(calm){want=FULL;wake()}else{auto=!auto;if(!auto)want=turn;wake()}label()})
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)go()}).observe(hero)
let rw=0;new ResizeObserver(()=>{if(hero.clientWidth===rw&&!(!phone&&hero.clientHeight!==H))return;rw=hero.clientWidth;size();if(hero.classList.contains('on')&&!run)draw(performance.now())}).observe(hero)
Promise.all(names.slice(0,10).map(load)).then(r=>{if(r.every(Boolean)){size();rw=hero.clientWidth;say();draw(performance.now());hero.classList.add('on');wake()}})
load('drum').then(ok=>{if(ok){spin();document.querySelector('.winch').classList.add('on')}})
window.__scene={set(v){want=turn=v*FULL;pos=clamp(R0+(turn-SLACK*TAU)*PER,R0,R1);vel=0;wake()},get:()=>({turn,want,pos,vel,run,n:drops.length})}
})()

;(()=>{const s=document.querySelector('#strip'),b=document.querySelectorAll('.gnav button');b.forEach(x=>x.onclick=()=>s.scrollBy({left:+x.dataset.go*s.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));const f=()=>{b[0].disabled=s.scrollLeft<8;b[1].disabled=s.scrollLeft>s.scrollWidth-s.clientWidth-8};s.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);addEventListener('load',f);f()
const m=document.querySelector('.menu'),v=document.querySelector('#nav'),o=x=>{v.classList.toggle('open',x);m.setAttribute('aria-expanded',x)};m.onclick=()=>o(!v.classList.contains('open'));v.onclick=e=>{if(e.target.closest('a'))o(false)};addEventListener('keydown',e=>{if(e.key==='Escape'&&v.classList.contains('open')){o(false);m.focus()}})
const n=document.querySelector('#note'),g=e=>{e.preventDefault();n.textContent='This is a design preview. Please contact East Albemarle Towing at 704-985-8844.'};document.querySelector('#send').onclick=g;document.querySelector('#inquire').onsubmit=g})()
