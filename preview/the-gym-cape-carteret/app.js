(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)');
/* ---------- pool ---------- */
const box=$('#pool'),cv=$('#water'),g=cv.getContext('2d'),say=$('#say'),pb=$('#pause');
const buf=document.createElement('canvas'),bg=buf.getContext('2d',{willReadFrequently:true});
let Q=2.5;const SN=new Float32Array(1024);for(let i=0;i<1024;i++)SN[i]=Math.sin(i/1024*Math.PI*2);
let W,H,L,M,lanes,LH,bw,bh,base,h1,h2,img,cam=0,dpr=1,T=0,raf=0,vis=true,paused=false,foam=[],me,all=[],lens=0,lastArm=0,kids;
const skin=['#c98f6b','#f0c3a2','#8a5a3c','#dba57f'];
function build(){
  const r=box.getBoundingClientRect();W=Math.round(r.width);H=Math.round(r.height);lanes=W>760?4:3;M=W>760?64:30;L=Math.max(W-2*M,680);LH=H/lanes;Q=W>1500?3.2:2.5;dpr=Math.min(2,devicePixelRatio||1);
  cv.width=W*dpr;cv.height=H*dpr;bw=Math.ceil(L/Q);bh=Math.ceil(H/Q);buf.width=bw;buf.height=bh;img=bg.createImageData(bw,bh);img.data.fill(255);
  h1=new Float32Array(bw*bh);h2=new Float32Array(bw*bh);base=new Float32Array(bw*bh*3);
  const tile=20/Q,lh=bh/lanes;
  for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){const i=(y*bw+x)*3,u=x/bw,v=(y%lh)/lh;let c=[16+26*(1-u),150+34*(1-u),188+22*(1-u)];
    const gr=(x%tile<.8||y%tile<.8)?.93:1,ln=Math.abs(v-.5)<.065&&u>.045&&u<.955,te=Math.abs(v-.5)<.2&&((u>.045&&u<.057)||(u>.943&&u<.955));
    if(ln||te)c=[8,62,108];base[i]=c[0]*gr;base[i+1]=c[1]*gr;base[i+2]=c[2]*gr}
  const old=me&&me.x/me.L,o=n=>(n+.5)*LH,k=Math.min(1.22,LH/92);
  const mine=lanes==4?2:1;
  if(!all.length)all=[{f:.16,s:.72,v:.0011,c:'#e8482f',sk:1,su:'#ffd23f'},{f:.62,s:1,v:.0019,c:'#ffffff',sk:2,su:'#0b2c4a'},{f:.36,s:.98,v:.0014,c:'#17375e',sk:3,su:'#c5283d'}].map(a=>({...a,d:1,ph:Math.random()}));
  const ln=[...Array(lanes).keys()].filter(i=>i!=mine);all.forEach((a,i)=>{a.on=i<ln.length;if(a.on)a.y=o(ln[i]);a.k=k*a.s});
  me=me||{x:0,v:0,d:1,l:1,r:1,arm:[1,1]};me.y=o(mine);me.k=k;me.L=L;me.x=old==null?46*k:old*L;follow(1)}
function follow(q){const t=Math.max(-M,Math.min(L+M-W,me.x-W*(me.d>0?.38:.62)));cam=q?t:cam+(t-cam)*.07}
function push(px,py,a,r=2){const X=Math.round(px/Q),Y=Math.round(py/Q);for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const i=X+x,j=Y+y;if(i>1&&j>1&&i<bw-2&&j<bh-2)h1[j*bw+i]+=a*(1-Math.hypot(x,y)/(r+1.2))}}
function wave(){for(let y=1;y<bh-1;y++){let i=y*bw+1;for(let x=1;x<bw-1;x++,i++){h2[i]=((h1[i-1]+h1[i+1]+h1[i-bw]+h1[i+bw])*.5-h2[i])*.972}}const t=h1;h1=h2;h2=t}
function paint(){
  const d=img.data,t1=T*2.1|0,t2=T*1.5|0,t3=T*2.7|0;let p=0;
  for(let y=0;y<bh;y++){const sy=SN[(y*13+t2)&1023],y7=y*21,yn=y*9;for(let x=0;x<bw;x++,p+=4){
    const i=y*bw+x,dx=x&&x<bw-1?h1[i-1]-h1[i+1]:0,dy=y&&y<bh-1?h1[i-bw]-h1[i+bw]:0;
    const a=SN[(x*17+y7+t1+(sy*90|0))&1023],b=SN[(x*-11+yn*3+t2+1024*9)&1023],e=SN[(x*24-y*12+t3+1024*9+(a*70|0))&1023];
    let c=1-Math.abs(a+b+e)*.62;c=c>0?c*c*46:0;
    let sx=x+dx*1.3+a*.9,ty=y+dy*1.3+b*.8;sx=sx<0?0:sx>bw-1.01?bw-1.01:sx;ty=ty<0?0:ty>bh-1.01?bh-1.01:ty;const X=sx|0,Y=ty|0,u=sx-X,v=ty-Y,w0=(1-u)*(1-v),w1=u*(1-v),w2=(1-u)*v,w3=u*v;
    const j=(Y*bw+X)*3,k=j+bw*3,l=(dx+dy)*9+c;d[p]=base[j]*w0+base[j+3]*w1+base[k]*w2+base[k+3]*w3+l;d[p+1]=base[j+1]*w0+base[j+4]*w1+base[k+1]*w2+base[k+4]*w3+l;d[p+2]=base[j+2]*w0+base[j+5]*w1+base[k+2]*w2+base[k+5]*w3+l*.8}}
  bg.putImageData(img,0,0)}
const circ=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill()};
function body(o){
  g.save();g.translate(o.x,o.y);g.scale(o.d*o.k,o.k);const sk=skin[o.sk||0];
  g.fillStyle='rgba(4,50,86,.28)';g.beginPath();g.ellipse(2,13,50,13,0,0,7);g.fill();
  const kick=Math.sin(o.kp||0)*4;g.lineCap='round';g.lineJoin='round';
  g.globalAlpha=.8;g.strokeStyle=sk;g.lineWidth=8;for(const s of[-1,1]){g.beginPath();g.moveTo(-20,s*5);g.lineTo(-38,s*6);g.lineTo(-56,s*(5+kick*s*.5));g.stroke()}g.globalAlpha=1;
  const arm=(s,u)=>{let hx,hy,ex,ey,al=1;if(u<.5){const a=u*2*Math.PI;hx=14+Math.cos(a)*33;hy=s*(13+Math.sin(a)*9);ex=14+Math.cos(a)*15;ey=s*(16+Math.sin(a)*10);al=.72}else{const a=(1-u)*2*Math.PI;hx=14+Math.cos(a)*36;hy=s*(12+Math.sin(a)*24);ex=14+Math.cos(a)*14;ey=s*(16+Math.sin(a)*17)}
    g.globalAlpha=al;g.strokeStyle=sk;g.lineWidth=7.5;g.beginPath();g.moveTo(12,s*11);g.lineTo(ex,ey);g.lineTo(hx,hy);g.stroke();g.globalAlpha=1};
  arm(-1,o.d>0?o.l:o.r);arm(1,o.d>0?o.r:o.l);
  g.beginPath();g.moveTo(20,-7);g.quadraticCurveTo(16,-16,8,-15);g.quadraticCurveTo(-8,-10,-24,-9);g.lineTo(-24,9);g.quadraticCurveTo(-8,10,8,15);g.quadraticCurveTo(16,16,20,7);g.closePath();g.fillStyle=sk;g.fill();
  g.beginPath();g.moveTo(-3,-11);g.quadraticCurveTo(-14,-10,-25,-9);g.quadraticCurveTo(-30,0,-25,9);g.quadraticCurveTo(-14,10,-3,11);g.closePath();g.fillStyle=o.su||'#0b2c4a';g.fill();
  circ(28,0,10.5,o.c||'#ffc928');g.beginPath();g.arc(28,0,10.5,-.9,.9);g.lineWidth=2.5;g.strokeStyle='rgba(6,30,54,.5)';g.stroke();g.beginPath();g.ellipse(25,-4,4,2,-.5,0,7);g.fillStyle='rgba(255,255,255,.55)';g.fill();
  g.restore()}
function draw(){
  g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#dfe9ec';g.fillRect(0,0,W,H);g.save();g.translate(-cam,0);
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(buf,0,0,L,H);
  for(let n=1;n<lanes;n++){const y=n*LH;for(let x=8;x<L;x+=13){const i=Math.min(bh-2,y/Q|0)*bw+Math.min(bw-1,x/Q|0),b=Math.max(-5,Math.min(5,h1[i]*.9)),e=x<L*.18||x>L*.82;g.fillStyle=e?'#e0402c':((x/13|0)%4<2?'#fff':'#1673c4');g.beginPath();g.roundRect(x-5.5,y-4.5+b,11,9,3);g.fill();g.fillStyle='rgba(0,30,60,.18)';g.fillRect(x-5,y+2+b,10,2.500)}}
  for(const f of foam){g.globalAlpha=f.a;circ(f.x,f.y,f.r,'#fff')}g.globalAlpha=1;
  all.forEach(a=>{if(a.on){a.x=a.p;body(a)}});body(me);
  /* deck ends and blocks */
  for(const e of[0,1]){const x=e?L:-M-40;g.fillStyle='#e9f0f2';g.fillRect(x,0,M+40,H);g.fillStyle='#0e6fb8';g.fillRect(e?L:-7,0,7,H);for(let n=0;n<lanes;n++){const y=(n+.5)*LH,w=Math.min(38,M*.6),X=e?L+12:-12-w;g.fillStyle='#fff';g.beginPath();g.roundRect(X,y-21,w,42,4);g.fill();g.lineWidth=2;g.strokeStyle='#a9bcc6';g.stroke();g.fillStyle='#06253f';g.font='800 24px Condensed,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n+1,X+w/2,y+1)}}
  g.restore()}
const spray=(x,y,n)=>{for(let i=0;i<n;i++)foam.push({x:x+(Math.random()-.5)*16,y:y+(Math.random()-.5)*12,r:1.5+Math.random()*4.500,a:.85})};
function tick(){
  T++;const kk=me.k;
  for(const a of all){if(!a.on)continue;a.p=a.p==null?a.f*L:a.p+a.d*a.v*L;if(a.p>L-46*a.k){a.d=-1;a.p=L-46*a.k}if(a.p<46*a.k){a.d=1;a.p=46*a.k}a.ph=(a.ph+.011+a.v*3)%1;a.l=a.ph;a.r=(a.ph+.5)%1;a.kp=(a.kp||0)+.34;a.x=a.p;
    if(T%5==0)push(a.p-a.d*52*a.k,a.y+(T%10?6:-6),1.6,1);for(const[u,s]of[[a.l,-1],[a.r,1]])if(u<.02)push(a.p+a.d*46*a.k,a.y+s*a.d*13*a.k,-4,2)}
  me.v*=.968;me.x+=me.d*me.v;me.l=Math.min(1,me.l+.036);me.r=Math.min(1,me.r+.036);me.kp=(me.kp||0)+.06+Math.min(.5,me.v*.14);
  if(me.v>.4&&T%3==0){push(me.x-me.d*52*kk,me.y+(T%2?6:-6),Math.min(4,me.v*1.1),1);if(me.v>1)spray(me.x-me.d*56*kk,me.y,1)}
  if((me.d>0&&me.x>L-44*kk)||(me.d<0&&me.x<44*kk)){me.x=me.d>0?L-44*kk:44*kk;me.d*=-1;lens++;me.v=Math.min(3,1.6+me.v*.3);for(let i=-3;i<4;i++)push(me.x-me.d*30,me.y+i*8,7,3);spray(me.x-me.d*30*kk,me.y,16);tell(1)}
  foam=foam.filter(f=>(f.a-=.02)>0);wave();paint();follow();draw();
  if(T%14==0)tell()}
let hold=0;
function tell(turn){const y=Math.floor(25*Math.max(0,Math.min(1,((me.d>0?me.x:L-me.x)-46*me.k)/(L-92*me.k))));let t;
  if(turn){hold=T+110;t=lens==1?'That’s one length: 25 yards. Keep going.':'That’s '+lens+' lengths: '+lens*25+' yards.'}else if(T<hold)return;else t=!lens&&y<1&&me.v<.1?'You’re the yellow cap. Left arm, right arm.':'Length '+(lens+1)+', '+y+(y==1?' yard.':' yards.');
  if(say.textContent!==t)say.textContent=t}
function loop(){raf=0;tick();if(vis&&!paused)raf=requestAnimationFrame(loop)}
const go=()=>{if(!raf&&vis&&!paused&&!RM.matches)raf=requestAnimationFrame(loop)};
function stroke(a){const good=a!==lastArm;lastArm=a;me[a<0?'l':'r']=0;const side=a*me.d;
  if(RM.matches){me.x+=me.d*L*(good?.09:.04);if(me.x>L-46*me.k||me.x<46*me.k){me.x=me.d>0?L-46*me.k:46*me.k;me.d*=-1;lens++;push(me.x,me.y,8,3);follow(1);still();tell(1);hold=0;return}push(me.x+me.d*40*me.k,me.y+side*14,8,3);follow(1);still();tell();return}
  if(paused)toggle();me.v=Math.min(9,me.v+(good?3.1:1.2)*L/1000*1.15);push(me.x+me.d*46*me.k,me.y+side*13*me.k,-9,3);spray(me.x+me.d*46*me.k,me.y+side*13*me.k,5);go()}
function still(){for(let i=0;i<14;i++)wave();paint();draw()}
function toggle(){paused=!paused;pb.textContent=paused?'Play water':'Pause water';if(!paused)go()}
$('#la').onclick=()=>stroke(-1);$('#ra').onclick=()=>stroke(1);pb.onclick=toggle;
$('#strokes').addEventListener('keydown',e=>{if(e.key=='ArrowLeft'||e.key=='ArrowRight'){e.preventDefault();const k=e.key=='ArrowLeft'?-1:1;(k<0?$('#la'):$('#ra')).focus();if(!e.repeat)stroke(k)}});
let lp=null;cv.addEventListener('pointermove',e=>{if(RM.matches||paused)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left+cam,y=e.clientY-r.top;if(lp&&Math.hypot(x-lp[0],y-lp[1])>7)push(x,y,3,2);lp=[x,y]});
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left+cam,y=e.clientY-r.top;push(x,y,14,4);if(RM.matches)still();else spray(x,y,7)});
const start=()=>{build();all.forEach(a=>{a.p=a.f*L*1;a.l=a.ph;a.r=(a.ph+.5)%1});if(RM.matches){pb.hidden=true;still()}else{for(let i=0;i<3;i++)tick()}box.classList.add('on');tell();go()};
start();let rw=W,rh=H;new ResizeObserver(()=>{const r=box.getBoundingClientRect();if(Math.abs(r.width-rw)<1&&Math.abs(r.height-rh)<1)return;rw=r.width;rh=r.height;const f=all.map(a=>a.p/L);build();all.forEach((a,i)=>a.p=f[i]*L);paint();draw()}).observe(box);
new IntersectionObserver(v=>{vis=v[0].isIntersecting;go()}).observe(box);
/* ---------- the court ---------- */
const court=$('#court'),ball=$('#ball'),sh=$('#bsh'),csay=$('#csay');let mode='basketball',ba=0;
const TX={basketball:'Tap anywhere on the floor to take a shot.',pickleball:'Tap a side to send the ball over.',classes:'Tap a mat to save someone a spot.'};
let bp=[470,250];const place=(x,y,z=0)=>{ball.setAttribute('transform',`translate(${x} ${y-z}) scale(${1+z/260})`);sh.setAttribute('cx',x+z*.15);sh.setAttribute('cy',y+7+z*.1);sh.setAttribute('opacity',.32-Math.min(.2,z/700))};
function fly(to,top,done,ms=720){cancelAnimationFrame(ba);const a=bp,t0=performance.now();bp=to;if(RM.matches){place(...to);done&&done();return}(function f(t){const u=Math.max(0,Math.min(1,(t-t0)/ms));place(a[0]+(to[0]-a[0])*u,a[1]+(to[1]-a[1])*u,Math.sin(u*Math.PI)*top);u<1?ba=requestAnimationFrame(f):done&&done()})(t0)}
function setMode(m){mode=m;court.dataset.m=m;$$('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==m));csay.textContent=TX[m];cancelAnimationFrame(ba);bp=m=='pickleball'?[300,300]:[470,250];place(...bp);ball.style.display=sh.style.display=m=='classes'?'none':'';ball.firstElementChild.setAttribute('fill',m=='pickleball'?'#e6f23c':'#e07a2c')}
$$('#modes button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
let made=0;const act=(x,y)=>{if(mode=='basketball'){bp=[x,y];place(x,y);const hoop=x<470?[52.500,250]:[887.500,250];fly(hoop,150,()=>{made++;csay.textContent=made==1?'It’s in. Take another.':made+' in a row.';$('#net'+(x<470?1:2)).animate&&!RM.matches&&$('#net'+(x<470?1:2)).animate([{strokeWidth:12},{strokeWidth:4}],{duration:420})})}
  else if(mode=='pickleball'){const left=bp[0]<470;fly([left?Math.max(520,Math.min(860,940-Math.min(x,940-x))):Math.max(80,Math.min(420,Math.min(x,940-x))),Math.max(70,Math.min(430,y))],80,()=>csay.textContent=left?'Over the net. Send it back.':'Nice return.',620)}};
court.addEventListener('click',e=>{const m=e.target.closest('.mat');if(m){m.classList.toggle('on');const n=$$('.mat.on').length;csay.textContent=n?n+(n==1?' mat':' mats')+' saved.':TX.classes;return}if(mode=='classes')return;const r=court.getBoundingClientRect();act((e.clientX-r.left)/r.width*940,(e.clientY-r.top)/r.height*500)});
$('#again').onclick=()=>{if(mode=='classes'){const m=$$('.mat').find(k=>!k.classList.contains('on'));if(m)m.classList.add('on');else $$('.mat').forEach(k=>k.classList.remove('on'));const n=$$('.mat.on').length;csay.textContent=n?n+(n==1?' mat':' mats')+' saved.':TX.classes}else act(140+Math.random()*660,90+Math.random()*320)};
setMode('basketball');
/* ---------- memberships ---------- */
const PL={Single:[100,57],Couple:[150,70],Family:[200,80],Student:[0,45]};
function plan(k){const[a,b]=PL[k];$('#crew').dataset.k=k;$$('#who button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k==k));$('#mo').textContent='$'+b;$('#en').textContent=a?'$'+a+' to enroll':'No enrollment fee';$('#fy').textContent=(a?'$'+a+' plus ':'')+'12 months at $'+b+' is $'+(a+b*12).toLocaleString('en-US')}
$$('#who button').forEach(b=>b.onclick=()=>plan(b.dataset.k));plan('Family');
const vs=$('#visits');const vset=()=>{const n=+vs.value,d=n*20,p=150;$('#vn').textContent=n+(n==1?' visit':' visits');$('#dp').textContent='$'+d;$('#pp').textContent='$'+p;$('#bd').style.transform=`scaleX(${d/300})`;$('#bp').style.transform=`scaleX(.5)`;$('#vsay').textContent=d<p?'Day passes cost less.':d==p?'It comes out even.':'The punch pass saves you $'+(d-p)+'.'};vs.oninput=vset;vset();
/* menus, preview links, form */
document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(a)e.preventDefault();$$('nav details[open]').forEach(d=>{if(!d.contains(e.target))d.open=false})});
$$('#nav details').forEach(d=>d.addEventListener('keydown',e=>{if(e.key=='Escape'){d.open=false;d.firstElementChild.focus()}}));
$('#q').addEventListener('submit',e=>{e.preventDefault();$('#fsay').textContent='This is a design preview. Please contact The GYM Cape Carteret at 252-393-1000.'});
})();
