(function(){
'use strict';
// Layout in scene units: decks, sand chute, ground, stone sizes. bx = where each picture sits.
var GEO={w:{W:1440,H:720,G:640,d1:[[520,196],[1110,300]],d2:[[520,300],[905,368]],pan:[[888,402],[640,462]],drop:[600,760],hx:[608,982,1218],bay:[[488,728],[884,1080],[1102,1334]],bh:96,pad:0,sh:52,r:[2.7,7,17],n:[470,72,13],wheel:[468,262],wr:39.6,t:12,bx:{base:[465,316,1357,645],box:[463,118,1114,392],front:[517,204,1109,382]}},
n:{W:390,H:520,G:486,d1:[[52,138],[296,181]],d2:[[52,206],[214,234]],pan:[[204,258],[104,284]],drop:[80,160],hx:[80,228,326],bay:[[16,142],[188,268],[278,374]],bh:66,pad:72,sh:0,r:[1.75,4,9],n:[360,52,10],wheel:[30,176],wr:23.1,t:7,bx:{base:[5,190,385,491],box:[27,93,299,248],front:[50,143,296,242]}}};
var $=function(i){return document.getElementById(i)},st=$('stage'),cv=$('cv'),cx=cv.getContext('2d'),bShake=$('shake'),bDrop=$('drop'),hint=$('hint'),live=$('live');
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mq=matchMedia('(max-width:899px)');
var g,k,U,S=1,D=1,OX=0,im={},stones,ready=false,seen=true,raf=0,last=0,acc=0;
var MAX=3200,x=new Float32Array(MAX),y=new Float32Array(MAX),px=new Float32Array(MAX),py=new Float32Array(MAX),rr=new Float32Array(MAX),an=new Float32Array(MAX),ty=new Uint8Array(MAX),sp=new Uint8Array(MAX),ps=new Uint8Array(MAX),fz=new Uint8Array(MAX),q=new Uint8Array(MAX),born=new Float32Array(MAX),N=0;
var motor=false,amp=0,ph=0,ox=0,oy=0,pox=0,poy=0,drag=null,gx=0,loads=0,spin=0,clock=0,energy=0,away=0,autoOff=0;
var heap=document.createElement('canvas'),hc=heap.getContext('2d'),spr=[],cell,cols,rows,head,next;
function img(n){var i=new Image();i.src='assets/'+n+'.webp';return i}
function ok(i){return i&&i.complete&&i.naturalWidth}

function setup(){k=mq.matches?'n':'w';g=GEO[k];U=g.t/12;im={base:img(k+'-base'),box:img(k+'-box'),front:img(k+'-front'),wheel:img(k+'-wheel')};stones=stones||img('stones');
  cell=g.r[1]*2.05;cols=Math.ceil((g.W+200)/cell)+2;rows=Math.ceil((g.H+400)/cell)+2;head=new Int32Array(cols*rows);next=new Int32Array(MAX);N=0;loads=0;ready=false;labels();
  var w=setInterval(function(){if(ok(im.base)&&ok(im.box)&&ok(im.front)&&ok(im.wheel)&&ok(stones)){clearInterval(w);fit();ready=true;first()}},60)}
function fit(){var w=st.clientWidth,h=st.clientHeight;D=Math.min(devicePixelRatio||1,2);cv.width=w*D;cv.height=h*D;S=k=='n'?w/g.W:Math.min(w/g.W,h/g.H);if(k=='w'&&w>1440*S)OX=(w-g.W*S)*.62;else OX=(w-g.W*S)/2;OX+=g.sh*S;
  var lw=Math.max(w,(k=='n'?1250:1900)*S),lk=lw/2600,lt=TY()+(g.G-(k=='n'?34:62))*S-187*lk;land.style.width=lw+'px';land.style.left=(w-lw)/2+'px';land.style.top=lt+'px';st.style.setProperty('--fill',Math.max(0,h-lt-400*lk+2)+'px');for(var i=0;i<3;i++)labs[i].style.left=(OX+g.hx[i]*S)+'px';
  heap.width=cv.width;heap.height=cv.height;sprites();for(i=0;i<N;i++)if(fz[i])bake(i);draw()}
function TY(){return st.clientHeight-g.pad-g.H*S}
function sprites(){if(!ok(stones))return;spr=[[],[],[]];for(var t=0;t<3;t++)for(var i=0;i<(t?16:8);i++){var c=document.createElement('canvas'),d=Math.max(3,Math.ceil(g.r[t]*2.25*S*D));c.width=c.height=d;var a=c.getContext('2d');
  if(t){var j=t==2?i:16+i;a.imageSmoothingQuality='high';a.drawImage(stones,(j%8)*112,(j>>3)*112,112,112,0,0,d,d)}
  else{var tone=['#e2b45f','#d6a04a','#ecc67c','#c98f3c','#dcae5e','#f0d295','#cf9a48','#e6bb6b'][i];var gr=a.createRadialGradient(d*.4,d*.34,0,d*.5,d*.5,d*.52);gr.addColorStop(0,'#fae3b0');gr.addColorStop(.45,tone);gr.addColorStop(1,'#8d6229');a.fillStyle=gr;a.beginPath();a.arc(d/2,d/2,d*.48,0,7);a.fill()}
  spr[t].push(c)}}

function load(){if(!ready||loads>=3)return;loads++;var n=g.n,tot=n[0]+n[1]+n[2],lst=[];for(var t=0;t<3;t++)for(var i=0;i<n[t];i++)lst.push(t);
  for(i=lst.length-1;i>0;i--){var j=Math.random()*(i+1)|0,z=lst[i];lst[i]=lst[j];lst[j]=z}
  for(i=0;i<tot&&N<MAX;i++){t=lst[i];var a=N++;ty[a]=t;rr[a]=g.r[t]*(t?.82+Math.random()*.34:.86+Math.random()*.28);x[a]=px[a]=g.drop[0]+Math.random()*(g.drop[1]-g.drop[0]);y[a]=py[a]=g.d1[0][1]-130*U-i/tot*1000*U-Math.random()*20*U;py[a]=y[a]-1.2*U;sp[a]=Math.random()*(t?16:8)|0;an[a]=Math.random()*6.3;ps[a]=fz[a]=q[a]=0;born[a]=clock}
  ui()}
function haul(){away=.001;live.textContent='Hauled away.'}

function deck(i,d,bit,open){ // one screen deck: small stones can fall through while it shakes
  var ax=d[0][0]+ox,ay=d[0][1]+oy,bx=d[1][0]+ox,by=d[1][1]+oy;if(x[i]<ax-2||x[i]>bx)return;var L=Math.hypot(bx-ax,by-ay),tx=(bx-ax)/L,tn=(by-ay)/L,nx=tn,ny=-tx;
  var h=(x[i]-ax)*nx+(y[i]-ay)*ny;if(h>rr[i]||h<-g.t-rr[i])return;if(ps[i]&bit)return;
  if(ty[i]<=open&&energy>.12&&Math.random()<(ty[i]==0?.6:.2)*Math.min(1,energy)){ps[i]|=bit;return}
  hit(i,nx,ny,rr[i]-h,tx,tn,energy>.05?.992:.45,true)}
function hit(i,nx,ny,dep,tx,tn,keep,mach){x[i]+=nx*dep;y[i]+=ny*dep;var vx=x[i]-px[i]-(mach?ox-pox:0),vy=y[i]-py[i]-(mach?oy-poy:0),vn=vx*nx+vy*ny,vt=vx*tx+vy*tn;vt*=keep;vn=vn>0?vn*.12:0;
  if(mach&&energy>.05){vn+=Math.random()*.34*U*energy;vt+=.012*U*energy}
  px[i]=x[i]-(nx*vn+tx*vt)-(mach?ox-pox:0);py[i]=y[i]-(ny*vn+tn*vt)-(mach?oy-poy:0);an[i]+=vt/rr[i]*.9}
function line(i,a,b,keep){var L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tn=(b[1]-a[1])/L,nx=tn,ny=-tx;if(ny>0){nx=-nx;ny=-ny}var lo=Math.min(a[0],b[0]),hi=Math.max(a[0],b[0]);if(x[i]<lo||x[i]>hi)return;var h=(x[i]-a[0])*nx+(y[i]-a[1])*ny;if(h<rr[i]&&h>-g.t*1.6)hit(i,nx,ny,rr[i]-h,tx,tn,keep,false)}

function step(){var dt=1/120;clock+=dt;pox=ox;poy=oy;amp+=((motor?1:0)-amp)*.03;ph+=dt*2*Math.PI*13*Math.min(1,amp*1.4);spin+=dt*22*amp;gx+=((drag?drag.v:0)-gx)*.4;
  ox=Math.cos(ph)*3.2*U*amp+gx;oy=Math.sin(ph)*3.0*U*amp;var mv=Math.hypot(ox-pox,oy-poy)/U;energy+=(Math.min(1.1,mv/2.2)-energy)*(mv>energy*2?.3:.04);
  var G=1500*U*dt*dt,i,j,a,b;head.fill(-1);
  for(i=0;i<N;i++){if(!fz[i]){var vx=(x[i]-px[i])*.9985,vy=(y[i]-py[i])*.9985,m=7*U;if(vx>m)vx=m;if(vx<-m)vx=-m;if(vy>m)vy=m;if(vy<-1.6*U)vy=-1.6*U;px[i]=x[i];py[i]=y[i];x[i]+=vx;y[i]+=vy+G}
    a=(x[i]+100)/cell|0;b=(y[i]+400)/cell|0;if(a<0)a=0;if(a>=cols)a=cols-1;if(b<0)b=0;if(b>=rows)b=rows-1;j=b*cols+a;next[i]=head[j];head[j]=i}
  for(i=0;i<N;i++){if(fz[i])continue;var r=rr[i],span=ty[i]==2?2:1;a=(x[i]+100)/cell|0;b=(y[i]+400)/cell|0;
    for(var bb=Math.max(0,b-span);bb<=Math.min(rows-1,b+span);bb++)for(var aa=Math.max(0,a-span);aa<=Math.min(cols-1,a+span);aa++)for(j=head[bb*cols+aa];j>=0;j=next[j]){
      if(j==i||(!fz[j]&&(ty[j]>ty[i]||(ty[j]==ty[i]&&j>i))))continue;if(fz[j]&&0)continue;var dx=x[i]-x[j],dy=y[i]-y[j],R=(r+rr[j])*.96,d2=dx*dx+dy*dy;if(d2>=R*R||d2<1e-6)continue;var d=Math.sqrt(d2),o=(R-d)/d,mi=1/(r*r),mj=fz[j]?0:1/(rr[j]*rr[j]),s=mi+mj;dx*=o;dy*=o;var wi=mi/s,wj=mj/s;
      x[i]+=dx*wi;y[i]+=dy*wi;px[i]+=dx*wi*.72;py[i]+=dy*wi*.72;if(mj){x[j]-=dx*wj;y[j]-=dy*wj;px[j]-=dx*wj*.72;py[j]-=dy*wj*.72}
      var f=fz[j]?.10:.02;px[i]+=(x[i]-px[i])*f;py[i]+=(y[i]-py[i])*f}}
  // big frozen stones reach further than one cell, so test them directly for the small ones near them
  for(i=0;i<N;i++){if(fz[i])continue;var Y=y[i];
    if(Y<g.G-60*U){if(x[i]<g.d1[0][0]+ox+rr[i]&&Y<g.pan[0][1]-20*U)x[i]=g.d1[0][0]+ox+rr[i];deck(i,g.d1,1,1);deck(i,g.d2,2,0);line(i,g.pan[0],g.pan[1],.999)}
    bays(i);
    if(Y>g.G-rr[i]){hit(i,0,-1,Y-g.G+rr[i],1,0,.55,false)}
    if(Y>g.pan[1][1]+20*U){var sv=Math.abs(x[i]-px[i])+Math.abs(y[i]-py[i]);if(sv<.13*U+.02){if(++q[i]>26&&held(i)){fz[i]=1;bake(i)}}else if(q[i])q[i]--;if(clock-born[i]>26&&sv<.5*U&&held(i)){fz[i]=1;bake(i)}}}
}
function bays(i){var b=g.bay,R=rr[i],top=g.G-g.bh,T=ty[i];if(T&&y[i]>g.pan[1][1]+30*U&&x[i]<b[T][0]+R){x[i]=b[T][0]+R;px[i]=x[i]-.5*U}if(x[i]>b[2][1]-R){x[i]=b[2][1]-R;px[i]=x[i]+(y[i]<top?.7:.05)*U}if(y[i]<top-R)return;for(var j=0;j<4;j++){var a=j?b[j-1][1]:b[0][0]-22*U,c=j<3?b[j][0]:a;if(j==3)break;if(x[i]>a-R&&x[i]<c+R){if(y[i]<top+R*.2&&c-a<60*U){y[i]=top-R;px[i]=x[i]+((x[i]<(a+c)/2)?.5:-.5)*U}else if(c-a>60*U){/* open ground between sand and gravel */if(x[i]<a+30*U)x[i]=Math.min(x[i],a-R);else if(x[i]>c-30*U)x[i]=Math.max(x[i],c+R)}else x[i]=x[i]<(a+c)/2?a-R:c+R}}}
function held(i){if(y[i]>g.G-rr[i]*1.3)return true;var a=(x[i]+100)/cell|0,b=(y[i]+400)/cell|0;for(var bb=b;bb<=Math.min(rows-1,b+2);bb++)for(var aa=Math.max(0,a-2);aa<=Math.min(cols-1,a+2);aa++)for(var j=head[bb*cols+aa];j>=0;j=next[j])if(fz[j]&&y[j]>y[i]&&Math.hypot(x[i]-x[j],y[i]-y[j])<(rr[i]+rr[j])*1.12)return true;return false}
function put(c,i,X){var s=spr[ty[i]][sp[i]],d=rr[i]*2.2*S*D,X0=(OX+x[i]*S)*D+(X||0),Y0=(TY()+y[i]*S)*D;if(!ty[i]){c.drawImage(s,X0-d/2,Y0-d/2,d,d);return}c.save();c.translate(X0,Y0);c.rotate(an[i]);c.drawImage(s,-d/2,-d/2,d,d);c.restore()}
function bake(i){if(spr.length)put(hc,i)}
function pic(n,a,b){var q=g.bx[n];if(ok(im[n]))cx.drawImage(im[n],(OX+(q[0]+a)*S)*D,(TY()+(q[1]+b)*S)*D,(q[2]-q[0])*S*D,(q[3]-q[1])*S*D)}
function draw(){cx.clearRect(0,0,cv.width,cv.height);if(!spr.length||!ok(im.box))return;var sh=(TY()+(g.G+2)*S)*D,a=g.bx.base,cxx=(OX+(a[0]+a[2])/2*S)*D,rw=(a[2]-a[0])*.62*S*D;cx.save();cx.translate(cxx,sh);cx.scale(1,.045);var gr=cx.createRadialGradient(0,0,0,0,0,rw);gr.addColorStop(0,'rgba(60,36,14,.42)');gr.addColorStop(1,'rgba(60,36,14,0)');cx.fillStyle=gr;cx.beginPath();cx.arc(0,0,rw,0,7);cx.fill();cx.restore();
  pic('base',0,0);pic('box',ox,oy);
  if(ok(im.wheel)){cx.save();cx.translate((OX+(g.wheel[0]+ox)*S)*D,(TY()+(g.wheel[1]+oy)*S)*D);cx.rotate(spin);var w=g.wr*2*S*D;cx.drawImage(im.wheel,-w/2,-w/2,w,w);cx.restore()}
  if(away){cx.globalAlpha=Math.max(0,1-away)}cx.drawImage(heap,away*away*cv.width*.25,0);for(var i=0;i<N;i++)if(!fz[i])put(cx,i,away*away*cv.width*.25);cx.globalAlpha=1;pic('front',ox,oy)}
function busy(){if(motor||drag||amp>.01||away)return true;for(var i=0;i<N;i++)if(!fz[i]&&(Math.abs(x[i]-px[i])+Math.abs(y[i]-py[i])>.03||y[i]>g.pan[1][1]&&clock-born[i]<40))return true;return false}
function tick(t){raf=0;var d=Math.min(.034,(t-last)/1000||.016);last=t;acc+=d;var n=0;while(acc>1/120&&n<4){step();acc-=1/120;n++}if(n==4)acc=0;
  if(autoOff&&clock>autoOff){autoOff=0;set(false)}
  if(away){away+=d*1.3;if(away>=1){away=0;N=0;loads=0;hc.clearRect(0,0,heap.width,heap.height);ui()}}
  draw();if(seen&&busy())raf=requestAnimationFrame(tick)}
function wake(){if(!raf&&seen){last=performance.now();raf=requestAnimationFrame(tick)}}
function set(v){motor=v;bShake.setAttribute('aria-pressed',v);bShake.textContent=v?'Stop the screen':'Shake the screen';wake()}
function ui(){bDrop.textContent=loads>=3?'Haul it away':'Drop a load';hint.textContent=loads>=3?'That’s a full yard. Haul it away and start again.':'Drop a load, then shake it. Sand falls through, rock stays on top.'}
function first(){if(calm){load();motor=true;amp=1;for(var i=0;i<120*16;i++)step();motor=false;amp=0;for(i=0;i<240;i++)step();draw();return}setTimeout(function(){if(!loads){load();set(true);autoOff=clock+13}},500)}
var land=$('land'),labs=[$('l0'),$('l1'),$('l2')];function labels(){}
bDrop.addEventListener('click',function(){if(away)return;if(loads>=3)haul();else{autoOff=autoOff?clock+13:0;load();live.textContent='A load drops onto the screen.'}wake()});
bShake.addEventListener('click',function(){autoOff=0;set(!motor)});
// grab the plant and shake it by hand (mouse); fingers use the button so the page still scrolls
st.addEventListener('pointerdown',function(e){if(e.pointerType!='mouse'||e.target.closest('a,button'))return;var r=st.getBoundingClientRect(),X=(e.clientX-r.left-OX)/S,Y=(e.clientY-r.top-TY())/S,b=g.bx.box;if(X<b[0]-20||X>b[2]+20||Y<b[1]-20||Y>b[3]+20)return;drag={x:e.clientX,v:0};st.setPointerCapture(e.pointerId);st.classList.add('grab');wake()});
st.addEventListener('pointermove',function(e){if(drag)drag.v=Math.max(-22*U,Math.min(22*U,(e.clientX-drag.x)/S))});
function let_(){drag=null;st.classList.remove('grab')}st.addEventListener('pointerup',let_);st.addEventListener('pointercancel',let_);
new ResizeObserver(function(){if(ready)fit()}).observe(st);mq.addEventListener('change',setup);new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen&&ready)wake()}).observe(st);
window.__p=function(){var c=[0,0,0],f=0;for(var i=0;i<N;i++){c[ty[i]]++;f+=fz[i]}return{n:N,c:c,f:f,loads:loads,motor:motor,busy:busy()}};
ui();setup();

// how much do you need
var L=$('len'),Wd=$('wid'),Dp=$('dep'),out=$('yd');function vol(){var v=(+L.value||0)*(+Wd.value||0)*(+Dp.value||0)/12/27;out.textContent=v>0?'About '+(v<10?v.toFixed(1):Math.round(v).toLocaleString('en-US'))+' cubic yards.':'Fill in the size to see the cubic yards.'}[L,Wd,Dp].forEach(function(e){e.addEventListener('input',vol)});vol();
[].forEach.call(document.querySelectorAll('[data-ask]'),function(b){b.addEventListener('click',function(){$('prod').value=b.dataset.ask;$('contact').scrollIntoView({behavior:calm?'auto':'smooth'});setTimeout(function(){L.focus({preventScroll:true})},calm?0:700)})});
var mb=$('mb'),mu=$('menu');function shut(){mu.classList.remove('open');mb.setAttribute('aria-expanded',false)}mb.addEventListener('click',function(){mb.setAttribute('aria-expanded',mu.classList.toggle('open'))});mu.addEventListener('click',function(e){if(e.target.closest('a'))shut()});document.addEventListener('keydown',function(e){if(e.key=='Escape')shut()});
$('form').addEventListener('submit',function(e){e.preventDefault();$('note').textContent='This is a design preview. Please contact Best Sand & Gravel, Inc. at 919-778-3252.'});
})();
