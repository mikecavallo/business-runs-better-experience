(function(){
'use strict';
var $=function(i){return document.getElementById(i)},st=$('stage'),cv=$('cv'),cx=cv.getContext('2d'),say=$('say'),chips=[].slice.call(document.querySelectorAll('[data-pest]'));
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,W=0,H=0,D=1,K=1,C={x:0,y:0},seen=true,raf=0,last=0,ready=false,clock=0;
// ---- the web: 22 spokes, 13 rings. Each knot has a rest place and a displacement that travels like a wave.
var SP=22,RG=13,N=SP*RG,rx=new Float32Array(N),ry=new Float32Array(N),dx=new Float32Array(N),dy=new Float32Array(N),vx=new Float32Array(N),vy=new Float32Array(N),anc=[],drops=[];
function rnd(i){var s=Math.sin(i*127.1+3.7)*43758.5453;return s-Math.floor(s)}
function id(a,b){return((a+SP)%SP)*RG+b}
function build(){var r=st.getBoundingClientRect(),nr=innerWidth<900;W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;var z=$('zone').getBoundingClientRect();C={x:z.left-r.left+z.width/2,y:z.top-r.top+z.height/2};var R=nr?z.width*.66:Math.max(z.width,z.height)*.62;K=nr?Math.min(.60,z.width/650):Math.max(.78,Math.min(1.12,z.height/790));
  for(var a=0;a<SP;a++){var th=(a+rnd(a)*.42-.2)/SP*Math.PI*2,cs=Math.cos(th),sn=Math.sin(th),far=R*(1+.10*rnd(a+40));if(!nr&&cs<0)far=Math.min(far,(z.width*.53)/Math.max(.001,-cs));anc[a]=[C.x+cs*far*1.16,C.y+sn*far*1.16];for(var b=0;b<RG;b++){var q=(b+.75)/RG;q=Math.pow(q,.93)+(rnd(a*31+b)-.5)*.018;rx[id(a,b)]=C.x+cs*far*q;ry[id(a,b)]=C.y+sn*far*q}}
  drops=[];for(a=0;a<150;a++)drops.push([Math.floor(rnd(a+9)*SP),1+Math.floor(rnd(a+99)*(RG-1)),rnd(a+199),.8+rnd(a+299)*1.7]);dx.fill(0);dy.fill(0);vx.fill(0);vy.fill(0);
  for(var i=0;i<caught.length;i++){var c=caught[i],s=slot(c.k);c.n=s}
  if(!w.on){w.x=C.x;w.y=C.y;w.h=Math.PI/2;w.on=1}else{w.x=C.x;w.y=C.y}w.goal=null;legs.forEach(function(l,i){var p=foot(i,0);l.n=knot(p[0],p[1]);l.t=1})}
function knot(x,y){var m=1e9,n=0;for(var i=0;i<N;i++){var e=rx[i]+dx[i]-x,f=ry[i]+dy[i]-y,d=e*e+f*f;if(d<m){m=d;n=i}}return n}
function kick(n,ax,ay){vx[n]+=ax;vy[n]+=ay}
function waves(dt){var T=9000,B=300,g=Math.exp(-2.1*dt);for(var a=0;a<SP;a++)for(var b=0;b<RG;b++){var i=id(a,b),l=id(a-1,b),r=id(a+1,b),u=b?id(a,b-1):i,o=b<RG-1?id(a,b+1):-1;var ox=o<0?0:dx[o],oy=o<0?0:dy[o];
  vx[i]+=(T*((dx[u]-dx[i])+(ox-dx[i])+.35*(dx[l]+dx[r]-2*dx[i]))-B*dx[i])*dt;vy[i]+=(T*((dy[u]-dy[i])+(oy-dy[i])+.35*(dy[l]+dy[r]-2*dy[i]))-B*dy[i])*dt}
  for(i=0;i<N;i++){vx[i]*=g;vy[i]*=g;dx[i]+=vx[i]*dt;dy[i]+=vy[i]*dt}if(pull){dx[pull.n]=pull.x-rx[pull.n];dy[pull.n]=pull.y-ry[pull.n];vx[pull.n]=vy[pull.n]=0}}
function X(i){return rx[i]+dx[i]}function Y(i){return ry[i]+dy[i]}

// ---- the widow. Feet hold real knots; a foot steps when the body has moved too far from it.
var w={x:0,y:0,h:Math.PI/2,sp:0,on:0,goal:null,state:'home',t:0},A=[[.50,196,0],[1.02,150,0],[1.86,126,0],[2.58,186,0]],legs=[];
for(var i=0;i<8;i++)legs.push({s:i<4?1:-1,j:i%4,n:0,t:1,fx:0,fy:0,g:(i%2)^(i<4?0:1)});
function foot(i,lead){var l=legs[i],a=w.h+l.s*A[l.j][0],r=A[l.j][1]*K;return[w.x+Math.cos(a)*r+Math.cos(w.h)*lead,w.y+Math.sin(a)*r+Math.sin(w.h)*lead]}
function walk(dt){var g=w.goal,busy=false;if(g){var tx=g.x,ty=g.y,ex=tx-w.x,ey=ty-w.y,d=Math.hypot(ex,ey);if(d>g.stop){var want=Math.atan2(ey,ex),da=Math.atan2(Math.sin(want-w.h),Math.cos(want-w.h));w.h+=da*Math.min(1,dt*9);var top=(g.fast?620:330)*K*(Math.abs(da)>1.1?.18:1);w.sp+=(Math.min(top,Math.max(60*K,(d-g.stop)*7))-w.sp)*Math.min(1,dt*9);w.x+=Math.cos(w.h)*w.sp*dt;w.y+=Math.sin(w.h)*w.sp*dt;busy=true}else{w.sp=0;var f=g.done;w.goal=null;if(f)f()}}else if(w.state=='home'){var e=Math.atan2(Math.sin(Math.PI/2-w.h),Math.cos(Math.PI/2-w.h));if(Math.abs(e)>.02){w.h+=e*Math.min(1,dt*4);busy=true}}
  var mov=[0,0];legs.forEach(function(l){if(l.t<1)mov[l.g]++});
  legs.forEach(function(l,i){if(l.t<1){l.t+=dt/(w.sp>200*K?.085:.15);if(l.t>=1){l.t=1;kick(l.n,(rnd(clock+i)-.5)*60,70*K)}busy=true;return}var p=foot(i,Math.min(46*K,w.sp*.10)),q=Math.hypot(X(l.n)-p[0],Y(l.n)-p[1]);if(q>(w.sp>60?34:46)*K&&!mov[1-l.g]){var n=knot(p[0],p[1]);if(n!=l.n){l.fx=X(l.n);l.fy=Y(l.n);l.n=n;l.t=0;mov[l.g]++}}});return busy}

// ---- pests
var SIZE={roach:150,termite:118,ant:112,mosquito:158,flea:104},SLOT={roach:[.87,.52],termite:[.12,.58],flea:[.33,.60],mosquito:[.55,.56],ant:[.99,.80]},caught=[],fly=null,job=0,pull=null,im={};
['abdomen','head','roach','termite','ant','mosquito','flea'].forEach(function(n){var i=new Image();i.src='assets/'+n+'.webp';im[n]=i});
function ok(){for(var n in im)if(!(im[n].complete&&im[n].naturalWidth))return false;return true}
function slot(k){var s=SLOT[k],n=innerWidth<900&&k=='ant'?.52:s[1];return id(Math.round(s[0]*SP),Math.round(n*(RG-1)))}
function find(k){for(var i=0;i<caught.length;i++)if(caught[i].k==k)return caught[i]}
function tell(k){say.innerHTML='';say.appendChild(document.importNode($('t-'+k).content,true))}
function mark(){chips.forEach(function(b){var c=find(b.dataset.pest);b.setAttribute('aria-pressed',b.dataset.pest===cur);b.classList.toggle('got',!!(c&&c.wrap>=1))})}
var cur='';
function send(k){cur=k;tell(k);var c=find(k);if(c){caught.splice(caught.indexOf(c),1)}var n=slot(k),me=++job;c={k:k,n:n,wrap:0,r:rnd(k.length*7+k.charCodeAt(0))*1.6-.8,s:0,st:0};
  if(calm){c.wrap=1;caught.push(c);mark();draw();return}
  if(fly){fly.c.st=1;fly.c.k!=k&&caught.push(fly.c);fly=null}w.job=null;w.goal=null;caught.forEach(function(o){if(o.wrap<1)o.wrap=1});var right=X(n)>C.x;fly={c:c,t:0,x0:right?W+90:Math.max(-90,C.x-W*.5),y0:Math.max(-60,Y(n)-H*.42),n:n,me:me};w.state='wait';mark();wake()}
function landed(f){var c=f.c;caught.push(c);c.st=1;kick(c.n,(C.x-X(c.n))*2.2,1500*K);kick(id(Math.floor(c.n/RG)+1,c.n%RG),0,800*K);kick(id(Math.floor(c.n/RG)-1,c.n%RG),0,800*K);w.t=clock+.42;w.next=function(){if(f.me!=job)return;w.state='hunt';w.goal={x:X(c.n),y:Y(c.n),stop:SIZE[c.k]*K*.40+34*K,fast:true,done:function(){if(f.me!=job)return;w.state='wrap';w.job=c}}}}
function home(){w.state='home';w.goal={x:C.x,y:C.y,stop:3,fast:false,done:null}}
function pluck(x,y){var n=knot(x,y);kick(n,(rnd(x)-.5)*500,1100*K);if(fly||w.state=='hunt'||w.state=='wrap')return;var me=++job;w.state='look';w.t=clock+.18;w.next=function(){if(me!=job)return;w.goal={x:X(n),y:Y(n),stop:52*K,fast:true,done:function(){w.t=clock+1.1;w.next=function(){if(me==job)home()}}}}}

function step(dt){clock+=dt;for(var i=0,m=Math.ceil(dt/.0045);i<m;i++)waves(dt/m);if(w.next&&clock>w.t){var f=w.next;w.next=null;f()}
  if(fly){fly.t+=dt/.62;if(fly.t>=1){var g=fly;fly=null;landed(g)}}
  caught.forEach(function(c){if(c.wrap<1&&c.st){c.s+=dt;if(rnd(Math.floor(clock*60))>.72&&c.wrap<.6)kick(c.n,(rnd(clock)-.5)*620*K,(rnd(clock+5)-.5)*620*K)}});
  if(w.state=='wrap'&&w.job){var c=w.job;c.wrap+=dt/1.7;if(c.wrap>=1){c.wrap=1;w.job=null;mark();home()}}return walk(dt)}

// ---- drawing
function strand(off,col,lw){cx.strokeStyle=col;cx.lineWidth=lw;cx.beginPath();for(var a=0;a<SP;a++){cx.moveTo(C.x+(dx[id(a,0)]*.8)+off,C.y+dy[id(a,0)]*.8+off);for(var b=0;b<RG;b++){var i=id(a,b);cx.lineTo(X(i)+off,Y(i)+off)}cx.lineTo(anc[a][0]+off,anc[a][1]+off);for(b=0;b<RG;b++){i=id(a,b);var j=id(a+1,b),mx=(X(i)+X(j))/2,my=(Y(i)+Y(j))/2,sg=.09;cx.moveTo(X(i)+off,Y(i)+off);cx.quadraticCurveTo(mx+(C.x-mx)*sg+off,my+(C.y-my)*sg+4*K+off,X(j)+off,Y(j)+off)}}cx.stroke()}
function web(){strand(5*K,'rgba(70,0,0,.22)',1.6*K+.4);strand(0,'rgba(255,255,255,.80)',Math.max(.9,1.35*K));cx.fillStyle='rgba(255,255,255,.95)';drops.forEach(function(d){var i=id(d[0],d[1]),j=id(d[0]+1,d[1]),t=d[2],mx=(X(i)+X(j))/2,my=(Y(i)+Y(j))/2;mx+=(C.x-mx)*.09;my+=(C.y-my)*.09+4*K;var x=(1-t)*(1-t)*X(i)+2*t*(1-t)*mx+t*t*X(j),y=(1-t)*(1-t)*Y(i)+2*t*(1-t)*my+t*t*Y(j);cx.beginPath();cx.arc(x,y,d[3]*K+.3,0,7);cx.fill()})}
function sprite(n,x,y,sz,r,al){var i=im[n],k=sz/Math.max(i.width,i.height),a=i.width*k,b=i.height*k;cx.save();cx.translate(x,y);cx.rotate(r);cx.globalAlpha=al==null?1:al;cx.drawImage(i,-a/2,-b/2,a,b);cx.restore()}
function blot(x,y,a,b,r,al){cx.save();cx.translate(x,y);cx.rotate(r);cx.scale(a,b);var g=cx.createRadialGradient(0,0,.1,0,0,1);g.addColorStop(0,'rgba(60,0,0,'+al+')');g.addColorStop(1,'rgba(60,0,0,0)');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,1,0,7);cx.fill();cx.restore()}
function pest(c){var x=X(c.n),y=Y(c.n),z=SIZE[c.k]*K,q=c.wrap,r=c.r+(q<1&&!calm?Math.sin(c.s*31)*.10*(1-q)+q*5.5:0)+(q>=1?5.5:0);blot(x+10*K,y+16*K,z*.42,z*.52,r,.42);if(q<1)sprite(c.k,x,y,z*(1-.30*q),r,1-.55*q);else sprite(c.k,x,y,z*.70,r,.45);if(q>0){cx.save();cx.translate(x,y);cx.rotate(r);var a=z*.21,b=z*.36;cx.beginPath();cx.ellipse(0,0,a*1.04,b*1.02,0,0,7);cx.clip();cx.fillStyle='rgba(255,250,244,'+(.74*q)+')';cx.fillRect(-a*2,-b*2,a*4,b*4);var n=Math.floor(q*46);for(var i=0;i<n;i++){var t=(rnd(i+c.k.length*50)*2-1)*b*1.05,s=(rnd(i+300)-.5)*b*.9;cx.strokeStyle=i%3?'rgba(255,255,255,.95)':'rgba(150,96,84,.50)';cx.lineWidth=Math.max(.7,1.5*K);cx.beginPath();cx.moveTo(-a*1.2,t-s);cx.quadraticCurveTo(0,t+b*.20,a*1.2,t+s);cx.stroke()}var g=cx.createLinearGradient(-a,0,a,0);g.addColorStop(0,'rgba(90,20,10,.42)');g.addColorStop(.35,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(90,20,10,.50)');cx.globalAlpha=q;cx.fillStyle=g;cx.fillRect(-a*2,-b*2,a*4,b*4);cx.restore()}}
function quad(ax,ay,bx,by,ra,rb){var l=Math.hypot(bx-ax,by-ay)||1,nx=-(by-ay)/l,ny=(bx-ax)/l;cx.beginPath();cx.moveTo(ax+nx*ra,ay+ny*ra);cx.lineTo(bx+nx*rb,by+ny*rb);cx.lineTo(bx-nx*rb,by-ny*rb);cx.lineTo(ax-nx*ra,ay-ny*ra);cx.fill();cx.beginPath();cx.arc(ax,ay,ra,0,7);cx.fill();cx.beginPath();cx.arc(bx,by,rb,0,7);cx.fill()}
function leg(l,i,sh){var c=Math.cos(w.h),s=Math.sin(w.h),fw=[22,12,2,-7][l.j]*K,sd=(15+(l.j==1||l.j==2?3:0))*K*l.s,hx=w.x+c*fw-s*sd,hy=w.y+s*fw+c*sd,tx,ty,up=0;if(l.t<1){var e=l.t*l.t*(3-2*l.t);tx=l.fx+(X(l.n)-l.fx)*e;ty=l.fy+(Y(l.n)-l.fy)*e;up=Math.sin(l.t*Math.PI)}else{tx=X(l.n);ty=Y(l.n)}
  if(w.state=='wrap'&&w.job&&l.j==0){var a=clock*17+(l.s>0?0:3.1);tx=X(w.job.n)+Math.cos(a)*26*K;ty=Y(w.job.n)+Math.sin(a)*30*K}
  var L=A[l.j][1]*K*1.0,a1=L*.52,a2=L*.62,ex=tx-hx,ey=ty-hy,d=Math.min(a1+a2-1,Math.max(12*K,Math.hypot(ex,ey))),co=(a1*a1+d*d-a2*a2)/(2*a1*d),an=Math.acos(Math.max(-1,Math.min(1,co))),ba=Math.atan2(ey,ex),dir=l.j<2?l.s:-l.s,kx=hx+Math.cos(ba+dir*an)*a1,ky=hy+Math.sin(ba+dir*an)*a1;var fx=hx+Math.cos(ba)*Math.min(d,Math.hypot(ex,ey)),fy=hy+Math.sin(ba)*Math.min(d,Math.hypot(ex,ey));
  var mx=kx+(fx-kx)*.52+Math.cos(ba+dir*1.57)*5*K,my=ky+(fy-ky)*.52+Math.sin(ba+dir*1.57)*5*K;
  if(sh){var o=(12-up*-10)*K;cx.fillStyle='rgba(60,0,0,.26)';[[hx,hy,kx,ky,5,4.4],[kx,ky,mx,my,4.4,3],[mx,my,fx,fy,3,1.6]].forEach(function(q){quad(q[0]+o,q[1]+o*1.4,q[2]+o,q[3]+o*1.4,q[4]*K,q[5]*K)});return}
  cx.fillStyle='#0b090a';quad(hx,hy,kx,ky,6.6*K,4.9*K);quad(kx,ky,mx,my,5.2*K,3.4*K);quad(mx,my,fx,fy,3.3*K,1.5*K);cx.lineCap='round';cx.strokeStyle='rgba(255,255,255,.42)';cx.lineWidth=1.5*K;cx.beginPath();var t=.16;cx.moveTo(hx+(kx-hx)*t-1.6*K,hy+(ky-hy)*t-1.8*K);cx.lineTo(hx+(kx-hx)*.86-1.4*K,hy+(ky-hy)*.86-1.6*K);cx.moveTo(kx+(mx-kx)*.14-1.2*K,ky+(my-ky)*.14-1.4*K);cx.lineTo(kx+(mx-kx)*.8-K,ky+(my-ky)*.8-1.1*K);cx.stroke()}
function widow(){var c=Math.cos(w.h),s=Math.sin(w.h),br=1+Math.sin(clock*2.2)*.008,ab=112*K*br,ax=w.x-c*62*K,ay=w.y-s*62*K,n=knot(w.x,w.y),ox=dx[n]*.5,oy=dy[n]*.5;legs.forEach(function(l,i){leg(l,i,1)});blot(ax+18*K,ay+28*K,72*K,78*K,w.h,.55);legs.forEach(function(l,i){leg(l,i,0)});cx.save();cx.translate(ox,oy);sprite('head',w.x+c*10*K,w.y+s*10*K,82*K,w.h+Math.PI/2);sprite('abdomen',ax,ay,ab,w.h+Math.PI/2);cx.restore()}
function fade(x0,y0,x1,y1,x,y,a,b){var g=cx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(0,0,0,'+F+')');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(x,y,a,b)}
var F=.86;function draw(){cx.setTransform(D,0,0,D,0,0);cx.clearRect(0,0,W,H);if(!ready)return;web();cx.globalCompositeOperation='destination-out';var z=$('zone'),zt=z.offsetTop,zb=zt+z.offsetHeight;if(innerWidth<900){F=1;fade(0,zt-24,0,zt+34,0,0,W,zt+34);fade(0,zb+18,0,zb-34,0,zb-34,W,H)}else{F=.84;fade(0,64,0,128,0,0,W,128);F=1;fade(C.x-W*.36,0,C.x-W*.24,0,0,0,C.x-W*.24,H)}cx.globalCompositeOperation='source-over';caught.forEach(pest);widow();if(fly){var f=fly,t=f.t,x=f.x0+(X(f.n)-f.x0)*t,y=f.y0+(Y(f.n)-f.y0)*t-Math.sin(t*Math.PI)*70*K;blot(x+30*(1-t)*K+10,y+60*(1-t)*K+14,SIZE[f.c.k]*K*.4,SIZE[f.c.k]*K*.5,0,.3);sprite(f.c.k,x,y,SIZE[f.c.k]*K*(1.35-.35*t),f.c.r+(1-t)*2.4)}}
function moving(){if(fly||w.goal||w.next||w.state=='wrap'||pull)return true;for(var i=0;i<N;i+=3)if(Math.abs(vx[i])+Math.abs(vy[i])>1.2)return true;return false}
var rest=0;function tick(t){raf=0;var dt=Math.min(.034,(t-last)/1000||.016);last=t;var b=step(dt);draw();if(b||moving())rest=0;else rest+=dt;if(seen&&rest<1.2)raf=requestAnimationFrame(tick)}
function wake(){rest=0;if(!raf&&seen&&ready&&!calm){last=performance.now();raf=requestAnimationFrame(tick)}}
chips.forEach(function(b){b.addEventListener('click',function(){send(b.dataset.pest)})});
// pluck or pull the web. Up and down swipes still scroll the page on phones.
function at(e){var r=st.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
var dn=null;st.addEventListener('pointerdown',function(e){if(e.target.closest('a,button,ul,#say'))return;var p=at(e),n=knot(p[0],p[1]);if(Math.hypot(X(n)-p[0],Y(n)-p[1])>60*K+16)return;dn=p;if(e.pointerType=='mouse'){pull={n:n,x:p[0],y:p[1]};st.setPointerCapture(e.pointerId);wake()}});
st.addEventListener('pointermove',function(e){if(!pull)return;var p=at(e),n=pull.n,ex=p[0]-rx[n],ey=p[1]-ry[n],d=Math.hypot(ex,ey),m=120*K,q=d>m?m/d:1;pull.x=rx[n]+ex*q;pull.y=ry[n]+ey*q});
function up(e){pull=null;if(!dn)return;var p=dn;dn=null;if(e.type=='pointerup'&&!calm){pluck(p[0],p[1]);wake()}}st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
var ro=0;function fit(){build();if(ready){draw();wake()}}
new ResizeObserver(function(){cancelAnimationFrame(ro);ro=requestAnimationFrame(function(){var r=st.getBoundingClientRect();if(Math.abs(r.width-W)>1||Math.abs(r.height-H)>1)fit()})}).observe(st);
new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen)wake()}).observe(st);
window.__w=function(){return{state:w.state,x:w.x,y:w.y,cx:C.x,cy:C.y,K:K,caught:caught.map(function(c){return c.k+':'+c.wrap.toFixed(2)}),moving:moving(),raf:raf,rest:rest}};
var iv=setInterval(function(){if(!ok())return;clearInterval(iv);ready=true;build();draw();document.fonts&&document.fonts.ready.then(fit);if(calm)send('roach');else{wake();setTimeout(function(){if(!cur)send('roach')},700)}},50);

var mb=$('mb'),mu=$('menu');function shut(){mu.classList.remove('open');mb.setAttribute('aria-expanded',false)}mb.addEventListener('click',function(){mb.setAttribute('aria-expanded',mu.classList.toggle('open'))});mu.addEventListener('click',function(e){if(e.target.closest('a'))shut()});document.addEventListener('keydown',function(e){if(e.key=='Escape')shut()});
$('form').addEventListener('submit',function(e){e.preventDefault();$('note').textContent='This is a design preview. Please contact Jones Pest Control, Inc. at 910-430-0169.'});
})();
