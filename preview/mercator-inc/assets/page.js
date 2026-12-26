(()=>{const $=q=>document.querySelector(q),PI=Math.PI,D=PI/180,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// menu, preview form
const nav=$('#nav'),bg=$('.burger'),menu=o=>{nav.classList.toggle('on',o);bg.setAttribute('aria-expanded',o)};bg.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);addEventListener('keydown',e=>e.key=='Escape'&&menu(false));
$('form').onsubmit=e=>{e.preventDefault();$('.ok').textContent='This is a design preview, so nothing was sent. Please call Mercator at 919 488 0200.'};
// compass dial
const svg=$('#d svg'),pt=(a,r)=>(r*Math.sin(a*D)).toFixed(1)+' '+(-r*Math.cos(a*D)).toFixed(1);let h='<circle r="98" fill="#0a0c2b" stroke="#d2ac68" stroke-width="2"/><circle r="80" fill="#2f6fa5"/>';
for(let a=0;a<360;a+=5)h+=`<path d="M${pt(a,a%45?a%15?88:85:82)}L${pt(a,94)}" stroke="#d2ac68" stroke-width="${a%45?1:2.4}"/>`;
for(const [o,r,w] of [[45,60,13],[0,77,16]])for(let k=0;k<4;k++){const a=o+k*90;h+=`<path d="M0 0L${pt(a-45,w)}L${pt(a,r)}Z" fill="#e6c78a"/><path d="M0 0L${pt(a+45,w)}L${pt(a,r)}Z" fill="#a67c36"/>`}
svg.innerHTML=h+'<g id="nd"><path d="M-7 0L0 -82L7 0Z" fill="#c9202e"/><path d="M-7 0L0 62L7 0Z" fill="#fff"/><circle r="5" fill="#0a0c2b" stroke="#d2ac68" stroke-width="2"/></g>';
const NM=['north','north-northeast','northeast','east-northeast','east','east-southeast','southeast','south-southeast','south','south-southwest','southwest','west-southwest','west','west-northwest','northwest','north-northwest'];
let spun=false,head=78;const dial=$('#d'),turn=v=>{head=((Math.round(v)%360)+360)%360;$('#nd').setAttribute('transform',`rotate(${head})`);$('#deg').textContent=head+'°';$('#pt').textContent=NM[Math.round(head/22.5)%16];dial.setAttribute('aria-valuenow',head);dial.setAttribute('aria-valuetext',head+' degrees, '+$('#pt').textContent);go()};
const aim=e=>{const b=dial.getBoundingClientRect();turn(Math.atan2(e.clientX-b.left-b.width/2,-(e.clientY-b.top-b.height/2))/D)};
dial.onpointerdown=e=>{dial.setPointerCapture(e.pointerId);aim(e)};dial.onpointermove=e=>{if(dial.hasPointerCapture(e.pointerId))aim(e)};
dial.onkeydown=e=>{const k={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5,PageUp:45,PageDown:-45}[e.key];if(k){e.preventDefault();turn(head+k)}};
// the sheet: a surface of revolution that is a sphere at t=0, a cylinder touching the equator midway, and a flat Mercator chart at t=1
const cv=$('#c'),x=cv.getContext('2d'),sl=$('#u'),R0={la:35.78*D,lo:-78.64*D},psi=p=>Math.log(Math.tan(PI/4+p/2)),PR=psi(R0.la),TOP=72*D,BOT=-56*D,sm=v=>(v=Math.min(1,Math.max(0,v)),v*v*(3-2*v)),mix=(a,b,k)=>a+(b-a)*k,wrap=a=>a-2*PI*Math.round(a/(2*PI));
let W,H,dpr,small,L={},t=still?1:0,want=t,off=0,vel=0,play=null,raf=0,idle=true,last=0,q=1,skin=null,chart=null,slow=0;
const sk={w:2048,h:1024};
// the first part of the slider only stands the tilted globe upright; the unrolling is the rest
const TILT=34*D,F=()=>{const tau=TILT*(1-sm(t/.17)),t2=Math.max(0,(t-.15)/.85),s=sm(t2/.58),k=Math.max(.0015,1-sm((t2-.38)/.62)),e=(1-s)**4;const pT=TOP+17.9*D*e,pB=BOT-33.9*D*e,Y=p=>(1-s)*Math.sin(p)+s*psi(p);
 const yT=Y(pT),yB=Y(pB),m=sm(t2),R=Math.min(mix(L.Rg,L.Rc,m),L.h/(yT-yB)),cx=mix(L.gx,L.fx,m),cy=L.fy+R*(yT+yB)/2;return{tau:s?0:tau,s,k,pT,pB,yT,yB,Y,R,cx,cy,l0:mix(L.g0,L.c0,sm(t2*1.05))+off,b:sm((t-.86)/.14)}};
// where a point lands: lp is Mercator height, so sin(lat)=tanh(lp), cos(lat)=1/cosh(lp)
const put=(f,lo,lp)=>{const d=wrap(lo-f.l0);if(f.tau){const c=1/Math.cosh(lp),y=Math.tanh(lp),z=c*Math.cos(d),S=Math.sin(f.tau),C=Math.cos(f.tau),Z=y*S+z*C;return{x:f.cx+f.R*c*Math.sin(d),y:f.cy-f.R*(y*C-z*S),v:Z>0,z:Z,d:0}}const r=(1-f.s)/Math.cosh(lp)+f.s;return{x:f.cx+f.R*r*Math.sin(f.k*d)/f.k,y:f.cy-f.R*((1-f.s)*Math.tanh(lp)+f.s*lp),v:Math.cos(f.k*d)>0,z:Math.cos(f.k*d),d}};
function size(){dpr=Math.min(devicePixelRatio||1,2);const b=cv.getBoundingClientRect();W=b.width;H=b.height;small=innerWidth<=1100;cv.width=W*dpr;cv.height=H*dpr;const ht=psi(TOP)-psi(BOT);
 if(small){const Rc=(H-34)/ht;L={h:H-24,Rg:Math.min(H/2-10,W*.46),gx:W/2,Rc,fx:W/2,fy:H/2,g0:-62*D,c0:-70*D}}
 else{const h1=$('h1'),tp=h1.offsetTop+h1.offsetHeight+34,pd=h1.offsetLeft,h=H-tp-38,Rc=Math.min(h/ht,(W-2*pd-30)/(2*PI));L={h,Rg:Math.min(h/2+10,W*.3),gx:W*.57,Rc,fx:W-pd-15-Rc*PI,fy:tp+h/2,g0:-58*D,c0:-27*D}}go()}
const buf=document.createElement('canvas'),bx=buf.getContext('2d');let img,px;
// tilted sphere: keep each pixel's longitude, latitude and light, so a spin only shifts longitudes
const sp={};function ball(f,qual){const n=Math.max(2,Math.ceil(2*f.R*qual)),N=n*n,C=Math.cos(f.tau),Sn=Math.sin(f.tau);if(sp.n!=n){sp.n=n;sp.lo=new Float32Array(N);sp.la=new Int32Array(N);sp.fy=new Uint8Array(N);sp.li=new Uint16Array(N);sp.tau=-1;buf.width=buf.height=n;img=bx.createImageData(n,n);px=new Uint32Array(img.data.buffer)}
 if(buf.width!=n||buf.height!=n){buf.width=buf.height=n;img=bx.createImageData(n,n);px=new Uint32Array(img.data.buffer)}
 if(sp.tau!=f.tau){sp.tau=f.tau;let o=0;for(let j=0;j<n;j++){const y=1-(j+.5)/n*2;for(let i=0;i<n;i++,o++){const X=(i+.5)/n*2-1,q2=1-X*X-y*y;if(q2<=0){sp.li[o]=0;continue}const z=Math.sqrt(q2),Y=y*C+z*Sn,Z=z*C-y*Sn;sp.lo[o]=Math.atan2(X,Z)/(2*PI)*sk.w;const v=Math.max(0,Math.min(sk.h-1.01,(PI/2-Math.asin(Math.max(-1,Math.min(1,Y))))/PI*sk.h-.5));sp.la[o]=(v|0)*sk.w;sp.fy[o]=(v-(v|0))*256;let li=(.42+.76*(-.42*X+.5*y+.763*z))*256;li=(li+92+Math.sqrt((li-92)*(li-92)+3600))/2;sp.li[o]=Math.min(272,li)}}}
 const S=sk.d,sw=sk.w,sh=(((f.l0+PI)/(2*PI))%1+1)%1*sw+sw;for(let o=0;o<N;o++){const li=sp.li[o];if(!li){px[o]=0;continue}let v=sp.lo[o]+sh;while(v>=sw)v-=sw;const m=v|0,m1=m+1==sw?0:m+1,fx=(v-m)*256|0,fy=sp.fy[o],a0=sp.la[o],a1=a0+sw,P=S[a0+m],Q=S[a0+m1],U=S[a1+m],V=S[a1+m1],w3=fx*fy>>8,w1=fx-w3,w2=fy-w3,w0=256-fx-fy+w3;
  const rb=((P&0xff00ff)*w0+(Q&0xff00ff)*w1+(U&0xff00ff)*w2+(V&0xff00ff)*w3>>>8)&0xff00ff,gg=((P>>8&255)*w0+(Q>>8&255)*w1+(U>>8&255)*w2+(V>>8&255)*w3)>>8;let r1=(rb&255)*li>>8,g1=gg*li>>8,b1=(rb>>16)*li>>8;if(r1>255)r1=255;if(g1>255)g1=255;if(b1>255)b1=255;px[o]=0xff000000|b1<<16|g1<<8|r1}
 bx.putImageData(img,0,0);x.imageSmoothingQuality='high';x.drawImage(buf,f.cx-f.R,f.cy-f.R,2*f.R,2*f.R);x.beginPath();x.arc(f.cx,f.cy,f.R,0,7);x.strokeStyle='#8d7443';x.lineWidth=2;x.stroke()}
function skinDraw(f,qual){if(f.tau)return ball(f,qual);const {R,k,s}=f,half=R*(k>=.5?1/k:Math.sin(k*PI)/k),x0=Math.max(0,f.cx-half),x1=Math.min(W,f.cx+half),y0=f.cy-R*f.yT,y1=f.cy-R*f.yB,w=Math.max(2,Math.ceil((x1-x0)*qual)),h=Math.max(2,Math.ceil((y1-y0)*qual));
 if(buf.width!=w||buf.height!=h||!img){buf.width=w;buf.height=h;img=bx.createImageData(w,h);px=new Uint32Array(img.data.buffer)}
 // rows: latitude by inverting Y, radius and slope of the profile
 const N=512,T=new Float32Array(N+1);for(let i=0;i<=N;i++)T[i]=f.Y(mix(f.pB,f.pT,i/N));let i=N;const S=sk.d,sw=sk.w,co=new Int32Array(w),ca=new Float32Array(w),sa=new Float32Array(w),fl=new Uint8Array(w);let pr=-1;
 for(let j=0;j<h;j++){const Yj=mix(f.yT,f.yB,(j+.5)/h);while(i>1&&T[i-1]>Yj)i--;const g=(Yj-T[i-1])/((T[i]-T[i-1])||1),p=mix(f.pB,f.pT,(i-1+Math.min(1,Math.max(0,g)))/N),r=(1-s)*Math.cos(p)+s,Rr=R*r;
  if(Math.abs(r-pr)>1e-6){pr=r;for(let c=0;c<w;c++){const u=(x0+(c+.5)/w*(x1-x0)-f.cx)*k/Rr;if(u<=-1||u>=1){co[c]=-1;continue}const a=Math.asin(u);if(Math.abs(a)>k*PI){co[c]=-1;continue}let q=((a/k+f.l0+PI)/(2*PI))%1;if(q<0)q+=1;const v=q*sw;co[c]=v|0;fl[c]=(v-(v|0))*256;sa[c]=u;ca[c]=Math.sqrt(1-u*u)}}
  let v=(PI/2-p)/PI*sk.h-.5,v0=Math.max(0,Math.min(sk.h-2,v|0)),fy=Math.max(0,Math.min(255,(v-v0)*256))|0,a0=v0*sw,a1=a0+sw;const dr=-(1-s)*Math.sin(p),dy=(1-s)*Math.cos(p)+s/Math.cos(p),n=Math.hypot(dr,dy),nr=dy/n,ny=-dr/n,A=.42+.76*ny*.5,B=-.76*.42*nr,C=.76*.763*nr;let o=j*w;
  for(let c=0;c<w;c++,o++){const m=co[c];if(m<0){px[o]=0;continue}let li=(A+B*sa[c]+C*ca[c])*256;li=(li+92+Math.sqrt((li-92)*(li-92)+3600))/2|0;if(li>272)li=272;const m1=m+1==sw?0:m+1,fx=fl[c],P=S[a0+m],Q=S[a0+m1],U=S[a1+m],V=S[a1+m1];
   const w3=fx*fy>>8,w1=fx-w3,w2=fy-w3,w0=256-fx-fy+w3;const rb=((P&0xff00ff)*w0+(Q&0xff00ff)*w1+(U&0xff00ff)*w2+(V&0xff00ff)*w3>>>8)&0xff00ff,gg=((P>>8&255)*w0+(Q>>8&255)*w1+(U>>8&255)*w2+(V>>8&255)*w3)>>8;
   let r1=(rb&255)*li>>8,g1=gg*li>>8,b1=(rb>>16)*li>>8;if(r1>255)r1=255;if(g1>255)g1=255;if(b1>255)b1=255;px[o]=0xff000000|b1<<16|g1<<8|r1}}
 bx.putImageData(img,0,0);x.imageSmoothingQuality='high';x.drawImage(buf,x0,y0,x1-x0,y1-y0);
 if(s<1||k>.5){ // soft limb: cover the stepped pixel edge with a thin outline
  x.beginPath();for(const sg of [-1,1])for(let i=0;i<=60;i++){const p=mix(f.pT,f.pB,sg<0?i/60:1-i/60),r=(1-s)*Math.cos(p)+s,X=f.cx+sg*R*r*(k>=.5?1/k:Math.sin(k*PI)/k),Y=f.cy-R*f.Y(p);i||sg>0?x.lineTo(X,Y):x.moveTo(X,Y)}x.closePath();x.strokeStyle='#8d7443';x.lineWidth=2;x.stroke()}}
function flat(f,al){const w=f.R*2*PI,y=f.cy-f.R*f.yT,h=f.R*(f.yT-f.yB),l=f.cx-w/2;let u=((f.l0/(2*PI))%1+1)%1;const iw=chart.naturalWidth,ih=chart.naturalHeight,a=u*w;x.save();x.globalAlpha=al;x.beginPath();x.rect(l,y,w,h);x.clip();x.imageSmoothingQuality='high';x.drawImage(chart,0,0,iw,ih,l-a,y,w,h);x.drawImage(chart,0,0,iw,ih,l-a+w,y,w,h);x.restore()}
function line(f,pts){let on=false,pd=0;for(const [lo,lp] of pts){const p=put(f,lo,lp);if(!p.v||on&&Math.abs(p.d-pd)>PI){on=false;if(p.v){x.moveTo(p.x,p.y);on=true}}else if(on)x.lineTo(p.x,p.y);else{x.moveTo(p.x,p.y);on=true}pd=p.d}}
const rhumb=(f,deg,turns)=>{const a=deg*D,c=Math.cos(a),n=Math.sin(a),lim=c>0?psi(f.pT):psi(f.pB),P=[];const st=.035;for(let u=0;;u+=st){const lp=PR+u*c;if(Math.abs(u*n)>turns*2*PI)break;if(c>0?lp>lim:lp<lim){if(Math.abs(c)>1e-9){const e=(lim-PR)/c;P.push([R0.lo+e*n,lim])}break}P.push([R0.lo+u*n,lp])}return P};
function draw(){const f=F();M.f=f;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);const top=f.cy-f.R*f.yT,bot=f.cy-f.R*f.yB,wd=f.R*PI;
 if(f.b>0){x.globalAlpha=f.b;x.shadowColor='#05061c90';x.shadowBlur=26;x.shadowOffsetY=10;x.fillStyle='#f3ecd6';x.fillRect(f.cx-wd-15,top-15,2*wd+30,bot-top+30);x.shadowColor='transparent';x.shadowBlur=x.shadowOffsetY=0;x.globalAlpha=1}
 if(!sk.d||!chart){const g=x.createRadialGradient(f.cx-f.R*.4,f.cy-f.R*.45,0,f.cx,f.cy,f.R*1.1);g.addColorStop(0,'#eef5f1');g.addColorStop(1,'#8d9ca6');x.fillStyle=g;x.beginPath();if(t<1)x.arc(f.cx,f.cy,f.R,0,7);else x.rect(f.cx-wd,top,2*wd,bot-top);x.fill()}else{
 if(t<1)skinDraw(f,idle?Math.min(dpr,1.5):q);if(t>.97)flat(f,sm((t-.97)/.03))}
 // graticule every 15 degrees
 x.lineWidth=.7;x.strokeStyle='#24526b48';x.beginPath();const lt=psi(f.pT),lb=psi(f.pB);for(let g=-180;g<180;g+=15){const P=[];for(let i=0;i<=54;i++)P.push([g*D,psi(mix(f.pB,f.pT,i/54))]);line(f,P)}
 for(let g=-75;g<=75;g+=15){const p=g*D;if(p<f.pB||p>f.pT)continue;if(f.tau){const P=[];for(let i=0;i<=72;i++)P.push([i*5*D,psi(p)]);line(f,P);continue}const r=(1-f.s)*Math.cos(p)+f.s,e=f.R*r*(f.k>=.5?1/f.k:Math.sin(f.k*PI)/f.k),Y=f.cy-f.R*f.Y(p);x.moveTo(f.cx-e,Y);x.lineTo(f.cx+e,Y)}x.stroke();
 // headings from Raleigh: sixteen faint ones and the chosen one
 x.save();x.beginPath();x.rect(f.cx-Math.max(wd,f.R/f.k)-1,top,2*Math.max(wd,f.R/f.k)+2,bot-top);x.clip();x.strokeStyle='#8a5a2a5c';x.lineWidth=.9;x.beginPath();for(let i=0;i<16;i++)line(f,rhumb(f,i*22.5,.75));x.stroke();
 const P=rhumb(f,head,3);x.lineJoin=x.lineCap='round';x.strokeStyle='#fff6e0';x.lineWidth=small?4.6:5.6;x.beginPath();line(f,P);x.stroke();x.strokeStyle='#c01f2c';x.lineWidth=small?2.4:3;x.beginPath();line(f,P);x.stroke();x.restore();
 // names their own page gives, and nothing else
 const nm=(lo,la,A,B,al,dx,dy,lim=.6)=>{const p=put(f,lo*D,psi(la*D)),c=p.z;if(c<lim)return;x.globalAlpha=Math.min(1,(c-lim)*9);x.textAlign=al;x.lineJoin='round';x.strokeStyle='#f6efdcd9';x.lineWidth=4;x.fillStyle='#191b3a';const z=small?13:15;x.font=`italic 500 ${z}px Bask,Georgia,serif`;for(const [s,k] of [[A,0],[B,1]]){x.strokeText(s,p.x+dx,p.y+dy+k*z*1.15);x.fillText(s,p.x+dx,p.y+dy+k*z*1.15)}x.globalAlpha=1};
 nm(-106,57,'Mercator Orbi','Canada','center',0,0);nm(-107,20,'Mercator Mundi','Mexico','right',-2,4,.86);
 const o=put(f,R0.lo,PR);if(o.v){x.beginPath();x.arc(o.x,o.y,small?5:6,0,7);x.fillStyle='#c01f2c';x.fill();x.lineWidth=2;x.strokeStyle='#fff';x.stroke();const up=head>=100&&head<150;nm(-78.64,35.78,'Mercator, Inc.','Raleigh',small?'right':'left',small?-10:12,up?-16:small?-8:head<100&&head>40?20:4)}
 // printed border with a degree scale: equal steps across, growing steps up the side
 if(f.b>0){x.globalAlpha=f.b;x.strokeStyle='#191b3a';x.lineWidth=1;const l=f.cx-wd,r=f.cx+wd;x.strokeRect(l-.5,top-.5,2*wd+1,bot-top+1);x.strokeRect(l-6.5,top-6.5,2*wd+13,bot-top+13);x.fillStyle='#191b3a';x.save();x.beginPath();x.rect(l,top-7,2*wd,bot-top+14);x.clip();for(let g=-180;g<180;g+=10){const X=f.cx+f.R*wrap(g*D-f.l0),w=f.R*5*D;for(const e of [0,2*wd,-2*wd]){x.fillRect(X+e,top-6,w,5);x.fillRect(X+e,bot+1,w,5)}}x.restore();
  for(let g=-60;g<75;g+=10){const a=Math.max(g*D,BOT),b=Math.min((g+5)*D,TOP);if(b<=a)continue;const y1=f.cy-f.R*psi(b),y2=f.cy-f.R*psi(a);x.fillRect(l-6,y1,5,y2-y1);x.fillRect(r+1,y1,5,y2-y1)}x.globalAlpha=1}}
function go(){if(!raf&&W){last=0;raf=requestAnimationFrame(step)}}
function step(n){raf=0;const dt=last?Math.min(.05,(n-last)/1000):.016;if(last&&!idle){const g=n-last;slow=slow*.85+g*.15;if(slow>26&&q>.5){q=Math.max(.5,q-.12);slow=16}}last=n;let mv=false;
 if(play!=null&&sk.d&&chart){play+=dt;if(!spun){const a=Math.max(0,1-play/1.7);off=-1.5*a*a*a}if(play>1.7){want=t=Math.min(1,(play-1.7)/3.8);t=t<.5?2*t*t:1-2*(1-t)*(1-t);want=t;sl.value=t*1000;lab()}if(play>5.5){play=null;t=want=1;off=0}mv=true}
 else{const e=want-t;if(Math.abs(e)>.0008){t+=roll?-Math.min(-e,dt*(.25+1.1*Math.sin(Math.PI*Math.min(1,Math.max(.02,t))))):e*(1-Math.exp(-dt*9));mv=true}else{t=want;if(roll&&t==0){roll=false;spun=true;play=1.35;off=0;mv=true}}if(!hold&&Math.abs(vel)>.01){off+=vel*dt;vel*=Math.exp(-dt*3);mv=true}}
 if(roll){sl.value=t*1000;lab()}const was=idle;idle=!mv&&!hold;draw();M.t=t;M.idle=idle;if(!idle||!was)raf=requestAnimationFrame(step);else last=0}
const lab=()=>sl.setAttribute('aria-valuetext',sl.value<30?'Globe':sl.value>970?'Mercator chart':'Unrolling, '+Math.round(sl.value/10)+' percent');
let roll=false,touched=false;const take=()=>{touched=true;roll=false;if(play!=null){play=null;want=t}};
sl.oninput=()=>{take();want=sl.value/1000;lab();go()};
let hold=null;cv.onpointerdown=e=>{take();off=wrap(off);hold={x:e.clientX,n:performance.now()};vel=0;cv.setPointerCapture(e.pointerId);go()};cv.onpointermove=e=>{if(!hold)return;const d=-(e.clientX-hold.x)/M.f.R,n=performance.now();off+=d;vel=mix(vel,d/Math.max(.008,(n-hold.n)/1000),.4);hold={x:e.clientX,n};go()};cv.onpointerup=cv.onpointercancel=e=>{if(hold&&performance.now()-hold.n>90)vel=0;hold=null;vel=Math.max(-3,Math.min(3,vel));go()};
const M=window.M={get off(){return off},get q(){return q},put,psi,rhumb,F};
const load=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src='assets/'+s});
turn(head);size();sl.value=t*1000;lab();
Promise.all([load('skin.webp'),load('chart.webp')]).then(([a,b])=>{const c=document.createElement('canvas');c.width=sk.w;c.height=sk.h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(a,0,0);sk.d=new Uint32Array(g.getImageData(0,0,sk.w,sk.h).data.buffer);chart=b;M.ready=true;const pic=$('.still'),late=+getComputedStyle(pic).opacity>.03;cv.classList.add('on');if(still){setTimeout(()=>pic.classList.add('off'),700);return go()}
// normal start: the globe spins in. If the still chart is already showing, begin from that same chart, roll it up, then open it again
if(!late){pic.classList.add('off');play=0;return go()}t=want=1;sl.value=1000;lab();go();setTimeout(()=>{pic.classList.add('off');if(want==1&&!touched){want=0;roll=true;go()}},700)});
let rw=0;addEventListener('resize',()=>{if(innerWidth!=rw||!small){rw=innerWidth;size()}});rw=innerWidth;document.fonts&&document.fonts.ready.then(size)})();
