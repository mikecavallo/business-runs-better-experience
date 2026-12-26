/* A true three-strand braid that weaves down the page with the scroll.
   Strand k: x = sin(t + 2πk/3), depth = sin(2t + 4πk/3), which gives left-over-middle, right-over-middle all the way down.
   Finished lengths are drawn once into page-anchored canvases; only the stretch being woven is redrawn. */
(function(){
'use strict';
var TAU=Math.PI*2,HT=170,PER=420,TW=1260,CH=480;
var host=document.querySelector('.braid'),main=document.querySelector('main');if(!host||!host.getContext&&!document.createElement('canvas').getContext)return;
var still=matchMedia('(prefers-reduced-motion:reduce)');
var tex={},cuffs=[],chunks=[],knots=[],N=0,STEP=4,cx,sz,op,ph,px,top0=0,endY=0,tailY=0,tieY=0,ref=100,nx,ny,front=0,want=0,raf=0,cuffImg,ready=false,sway=0,swayV=0,pull=[0,0,0],pullV=[0,0,0],hue=['black','violet','honey'],prev=null,wave=1e9,laneX=null,last=0,lastReal=0;
function load(n){return new Promise(function(r){var i=new Image();i.onload=function(){r(i)};i.onerror=function(){r(null)};i.src='assets/'+n+'.webp'})}
/* textures are kept at three sizes so a slim braid on a phone stays crisp */
function mips(i){var o=[],w=TW,h=HT;for(var k=0;k<3;k++){var c=document.createElement('canvas');c.width=w+8;c.height=h;var g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(o.length?o[k-1].c:i,0,0,o.length?o[k-1].w:TW,o.length?o[k-1].h:HT,0,0,w,h);g.drawImage(c,0,0,8,h,w,0,8,h);o.push({c:c,w:w,h:h});w=w>>1;h=h>>1}return o}
function get(n){return tex[n]?Promise.resolve():Promise.all([load('woven-'+n),load('loose-'+n)]).then(function(a){if(a[0]&&a[1])tex[n]={w:mips(a[0]),l:mips(a[1])}})}
function smooth(t){t=t<0?0:t>1?1:t;return t*t*(3-2*t)}
function rect(e){var r=e.getBoundingClientRect(),m=main.getBoundingClientRect();return{x:r.left-m.left,y:r.top-m.top,w:r.width,h:r.height}}
function measure(){
  var L=[].slice.call(main.querySelectorAll('.lane')).filter(function(e){return e.offsetWidth});knots=[];cuffs.forEach(function(c){c.keep=c.on});var old=cuffs;cuffs=[];laneX=null;var opens=[];
  L.forEach(function(e,i){var r=rect(e),c=r.x+r.w/2;
    if(e.dataset.open!==undefined){var s=[].slice.call(e.children).map(function(k){var q=rect(k);return q.x+q.w/2});opens.push({a:r.y,b:r.y+r.h,x:s});laneX=s;var W=knots.length?knots[knots.length-1][2]:236;knots.push([r.y,c,W]);knots.push([r.y+r.h,c,W])}
    else{knots.push([r.y,c,r.w]);knots.push([r.y+r.h,c,r.w])}
    ((innerWidth<900&&e.dataset.cuffm)||e.dataset.cuff||'').split(' ').filter(Boolean).forEach(function(f){cuffs.push({y:r.y+r.h*parseFloat(f),on:0,v:0})})});
  cuffs.forEach(function(c,i){if(old[i])c.on=old[i].on});
  top0=knots[0][0];ref=knots[0][2]*.45;tailY=knots[knots.length-1][0];N=Math.ceil(tailY/STEP)+2;
  cx=new Float32Array(N);sz=new Float32Array(N);op=new Float32Array(N);ph=new Float32Array(N);px=opens;
  function rate(y){var q=1;opens.forEach(function(o){q=Math.min(q,Math.max(1-smooth((y-o.a+26)/30),smooth((y-o.b)/30)))});return q}
  var lc=0;cuffs.forEach(function(q){lc=Math.max(lc,q.y)});tieY=lc||tailY;tailY=Math.min(tailY,tieY+knots[knots.length-1][2]*1.35);N=Math.ceil(tailY/STEP)+2;nx=new Float32Array(N);ny=new Float32Array(N);
  var k=0,g=0;for(var i=0;i<N;i++){var y=i*STEP;while(k<knots.length-2&&y>knots[k+1][0])k++;var a=knots[k],b=knots[k+1],t=smooth((y-a[0])/Math.max(1,b[0]-a[0]));cx[i]=a[1]+(b[1]-a[1])*t;sz[i]=a[2]+(b[2]-a[2])*t;
    var m=0;opens.forEach(function(o){var e=Math.min(410,(o.b-o.a)*.46);m=Math.max(m,Math.min(smooth((y-o.a)/e),smooth((o.b-y)/e)))});op[i]=m;
    var sl=i?(cx[i]-cx[i-1])/STEP:0,h=Math.sqrt(1+sl*sl);nx[i]=1/h;ny[i]=-sl/h;
    g+=STEP*h/(sz[i]*1.42)*TAU*rate(y)*(1-.92*smooth((y-tieY)/(sz[i]*.3)));ph[i]=g}
  opens.forEach(function(o){var c=idx((o.a+o.b)/2),b=ph[c],t=Math.round((b+TAU/3)/TAU)*TAU-TAU/3,f=t/b;for(var i=0;i<N;i++)ph[i]=i<=c?ph[i]*f:ph[i]+t-b});
  /* land the open stretch on evenly spread strands so each one drops into its own column */
  endY=tailY;host.style.height=main.offsetHeight+'px';
  chunks.forEach(function(c){c.el.remove()});chunks=[];
  for(var y0=Math.floor(top0/CH)*CH;y0<tailY;y0+=CH)chunks.push(mk(y0));
}
function mk(y0){var a=1e9,b=-1e9;for(var y=y0-40;y<=y0+CH+40;y+=STEP){var i=idx(y),w=sz[i]*.66;a=Math.min(a,cx[i]-w);b=Math.max(b,cx[i]+w);if(op[i]>0&&laneX){a=Math.min(a,laneX[0]-w);b=Math.max(b,laneX[2]+w)}}
  a=Math.max(0,Math.floor(a));b=Math.min(main.offsetWidth,Math.ceil(b));var e=document.createElement('canvas');e.style.cssText='left:'+a+'px;top:'+y0+'px;width:'+(b-a)+'px;height:'+CH+'px';host.appendChild(e);return{el:e,x:a,w:b-a,y:y0,live:false,dirty:true,from:-1e9,ctx:null}}
function idx(y){var i=y/STEP|0;return i<0?0:i>=N?N-1:i}
function at(A,y){var f=y/STEP,i=f|0;if(i<0)return A[0];if(i>=N-1)return A[N-1];f-=i;return A[i]+(A[i+1]-A[i])*f}
function pinch(y){var p=0;for(var i=0;i<cuffs.length;i++){var d=(y-cuffs[i].y)/(at(sz,y)*.36);if(d>-3&&d<3)p=Math.max(p,Math.exp(-d*d)*cuffs[i].on)}return p}
/* where strand k is at height y, given how far the weave has got */
var P=[0,0,0,0,0,0],EPS=.5;
function pos(k,y,j){
  var s=at(sz,y),m=at(op,y),d=y-front,l=0,q=y;
  if(d>-s*.25){var L=s*.62,e=d+s*.25;q=front-s*.25+L*(1-Math.exp(-e/L));l=smooth(e/(s*1.5))}
  var t=at(ph,q)+(q<0?q/(s*1.42)*TAU:0)+k*TAU/3,x=Math.sin(t),z=Math.sin(2*t-EPS),pn=pinch(y),A=s*.292*(1+.16*l)*(1-.36*pn),w=s*.366*(1-.24*l)*(1-.22*pn);
  var c0=at(cx,y),X=c0+x*A*at(nx,y),Y=y+x*A*at(ny,y)*(1-m);
  if(m>0&&laneX){X=X+(laneX[k]-X)*m;l=Math.max(l,smooth(m*2.2))}
  var far=d>0?Math.min(1,d/520):0;X+=(sway*far*far+pull[k]*Math.min(1,Math.max(m,far)))*s*.03;
  /* below the last cuff the hair hangs free: each strand parts into finer locks of uneven length */
  if(y>tieY){var T=tailY-tieY,u=(y-tieY)/T,jj=j||0,end=1-.065*((k*2+jj*3+11)%6),v=Math.min(1,u/end);l=Math.max(l,smooth(u*5));
    X=c0+x*A*(1+.05*u)+jj*s*.052*smooth(u*2.2)*(1+.7*u)+Math.sin(u*5+k*2.1+jj)*s*.03*u;w*=(1-.60*smooth(u*2.6))*(1-.95*Math.pow(v,2.2));if(u>end)w=0;z+=jj*.06}
  P[0]=X;P[1]=w;P[2]=z;P[3]=t;P[4]=l;P[5]=Y;return P}
/* on a slow device: larger steps while moving, then one full-quality redraw once it settles */
var calm=false,coarse=1,slowN=0;
var TINT={black:['34,24,36','92,74,92'],violet:['66,22,108','136,70,196'],honey:['142,86,24','226,164,72'],burgundy:['84,12,32','176,52,82'],copper:['128,46,16','214,112,58']};
function rnd(a,b){var v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)}
/* one strand sampled down the page: centre, half width, direction */
/* heights to sample, closer together where the braid runs across the page */
function steps(a,b,st){var o=[],y=a;while(y<b&&o.length<1500){o.push(y);y+=Math.max(st*.28,st*Math.pow(at(nx,y),2.6))}o.push(y);return o}
function run(k,j,yy,f){
  var n=yy.length,R={k:k,yy:yy,n:n,f:f||1,o:f?j*170+400:0,c:new Float32Array(n),x:new Float32Array(n),y:new Float32Array(n),h:new Float32Array(n),t:new Float32Array(n),l:new Float32Array(n),a:new Float32Array(n),z:0},i,p;
  for(i=0;i<n;i++){p=pos(k,yy[i],j);R.x[i]=p[0];R.y[i]=p[5];R.h[i]=p[1]/2;R.t[i]=p[3];R.l[i]=p[4];R.z=p[2]}
  for(i=0;i<n;i++){var a=Math.max(0,i-1),b=Math.min(n-1,i+1);var A=Math.atan2(R.y[b]-R.y[a],R.x[b]-R.x[a]);if(i){while(A-R.a[i-1]>Math.PI)A-=TAU;while(A-R.a[i-1]<-Math.PI)A+=TAU}R.a[i]=A}
  for(i=0;i<n;i++){a=Math.max(0,i-2);b=Math.min(n-1,i+2);var d=Math.sqrt(Math.pow(R.x[b]-R.x[a],2)+Math.pow(R.y[b]-R.y[a],2))||1,t=R.a[b]-R.a[a];if(t>Math.PI)t-=TAU;if(t<-Math.PI)t+=TAU;R.c[i]=t/d}
  return R}
/* the two edges of a lock, slightly uneven like real hair */
function edge(R,i,s,o){var y=R.yy[i],q=y/(R.h[i]*2+4),u=1+.015*Math.sin(q*5.1+R.k*2+s)+.009*Math.sin(q*11.7+R.k+s*3),h=R.h[i]*.97*u*(o||1),a=R.a[i];/* the inside of a tight bend cannot reach past its own centre */if(R.c[i]*s<0)h=Math.min(h,.9/Math.abs(R.c[i]));return[R.x[i]+s*h*Math.sin(a),R.y[i]-s*h*Math.cos(a)]}
/* curves through the midpoints, so the outline stays round even with few samples */
function shape(R,a,b){var o=new Path2D(),e=new Path2D(),A=[],Z=[],i;for(i=a;i<=b;i++){A.push(edge(R,i,1));Z.push(edge(R,i,-1))}Z.reverse();
  function side(p,v,first){if(first)p.moveTo(v[0][0],v[0][1]);else p.lineTo(v[0][0],v[0][1]);for(var i=1;i<v.length-1;i++)p.quadraticCurveTo(v[i][0],v[i][1],(v[i][0]+v[i+1][0])/2,(v[i][1]+v[i+1][1])/2);i=v.length-1;p.lineTo(v[i][0],v[i][1])}
  side(o,A,1);side(o,Z,0);o.closePath();side(e,A,1);side(e,Z,1);return{o:o,e:e}}
function shade(g,e,s,f){g.lineJoin='round';for(var i=coarse>1?2:0;i<(coarse>1?3:4);i++){g.lineWidth=s*[.20,.13,.07,.025][i];g.strokeStyle='rgba(10,3,20,'+[.12,.17,.22,.26][i]*f+')';g.stroke(e)}}
/* one lock: tucked under the lock before it, over everything drawn earlier */
function lock(g,D,c,R,a,b,under,s0,hairy){
  var S=shape(R,a,b),B=new Path2D();
  g.save();g.setTransform(D,0,0,D,-c.x*D,-c.y*D);
  if(under){B.rect(c.x-50,c.y-400,c.w+100,CH+800);B.addPath(under.o);g.clip(B,'evenodd')}
  if(coarse===1){g.globalCompositeOperation='source-atop';shade(g,S.e,s0,1);g.globalCompositeOperation='source-over'}
  g.save();g.clip(S.o);for(var i=a;i<b;i++)slice(g,D,c,R,i);
  g.setTransform(D,0,0,D,-c.x*D,-c.y*D);if(under)shade(g,under.e,s0,1.25);g.restore();
  if(hairy){var tuck=under?Math.min(14,Math.round((b-a)*.13)):0;hairs(g,R,a+tuck,b-tuck,s0,D)}g.restore();return S}
function slice(g,D,c,R,i){
  var ds=R.yy[i+1]-R.yy[i],dx=R.x[i+1]-R.x[i],dy=R.y[i+1]-R.y[i],len=Math.sqrt(dx*dx+dy*dy);if(len<.01)return;var mx=(R.x[i]+R.x[i+1])/2-c.x,my=(R.y[i]+R.y[i+1])/2-c.y,w=(R.h[i]+R.h[i+1])/.9,tx=dx/len,ty=dy/len,l=(R.l[i]+R.l[i+1])/2,y=R.yy[i],k=R.k,T=tex[(prev&&y>wave?prev:hue)[k]];
  if(!T||my<c.top-w||my>CH+w)return;
  var turn=Math.abs(R.a[i+1]-R.a[i]),lv=w*D>120?0:w*D>58?1:2,ov=1.2/D+Math.min(w*.5,turn*w*.6),M,u,sc,du,k1=1+ov/len,q=(R.c[i]+R.c[i+1])/2,lim=q?.93/Math.abs(q):1e9,v0=q>0?-Math.min(w/2,lim):-w/2,v1=q<0?Math.min(w/2,lim):w/2,s0=(v0/w+.5),s1=(v1/w+.5),gr=.55*(R.f||1);
  /* texture x runs along the strand, texture y runs left to right across it */
  g.setTransform(D*tx,D*ty,D*ty,-D*tx,D*mx,D*my);
  if(l<.995){M=T.w[lv];sc=M.w/TW;du=Math.max(.5,(R.t[i+1]-R.t[i])/TAU*PER*sc*k1);u=(((R.t[i]+R.t[i+1])/2/TAU*PER*sc-du/2)%M.w+M.w)%M.w;g.globalAlpha=1;g.drawImage(M.c,Math.min(u,M.c.width-du),s0*M.h,du,(s1-s0)*M.h,-len/2-ov/2,v0,len+ov,v1-v0)}
  if(l>.005){M=T.l[lv];sc=M.w/TW;du=Math.max(.5,ds*HT/ref*gr*sc*k1);u=((((y+ds/2)*HT/ref*gr+k*300+(R.o||0))*sc-du/2)%M.w+M.w)%M.w;g.globalAlpha=l;g.drawImage(M.c,Math.min(u,M.c.width-du),s0*M.h,du,(s1-s0)*M.h,-len/2-ov/2,v0,len+ov,v1-v0);g.globalAlpha=1}}
/* fine hairs lying along both edges, with now and then one that lifts off and settles back */
function hairs(g,R,a,b,s0,D){
  var f=Math.max(.3,s0/236),gap=Math.max(6,10*f);g.lineCap='round';
  for(var i=a+1;i<b;i++){var n=Math.floor(R.yy[i]/gap);if(n===Math.floor(R.yy[i-1]/gap))continue;for(var s=-1;s<2;s+=2){
    var r=rnd(n,R.k*2+s),q=rnd(n+.37,R.k+s*4),fly=q>.935,L=(fly?46+r*80:22+r*46)*f,e=i;while(e<b&&(R.yy[e]-R.yy[i]<L*.5||Math.abs(R.x[e]-R.x[i])+R.yy[e]-R.yy[i]<L))e++;if(e>=b||e-i<2)continue;
    var m=(i+e)>>1,p=edge(R,i,s,.95),z=edge(R,e,s,.95),h=R.h[m]||1,c=edge(R,m,s,fly?1+(2.5+r*8)*f/h:.98+q*.04+.7*f/h),t=TINT[(prev&&n*gap>wave?prev:hue)[R.k]];
    g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(2*c[0]-(p[0]+z[0])/2,2*c[1]-(p[1]+z[1])/2,z[0],z[1]);g.lineWidth=Math.max(.35,(fly?.65:.75+r*.5)*f);g.strokeStyle='rgba('+t[!fly&&r>.86?1:0]+','+(fly?.55:.45+.35*q)+')';g.stroke()}}}
function paint(c){
  var D=Math.min(2,window.devicePixelRatio||1);if(!c.live){c.el.width=Math.round(c.w*D);c.el.height=Math.round(CH*D);c.ctx=c.el.getContext('2d');c.live=true;c.from=-1e9}
  var g=c.ctx;var cut=Math.max(0,Math.floor(c.from-c.y));c.top=cut;g.setTransform(1,0,0,1,0,0);g.save();if(cut){g.beginPath();g.rect(0,Math.round(cut*D),c.el.width,c.el.height);g.clip()}g.clearRect(0,Math.round(cut*D),c.el.width,c.el.height);g.imageSmoothingQuality='low';
  var s0=at(sz,c.y+CH/2),st=Math.max(2.6,Math.min(5,s0/44))*coarse,pad=s0*.75,ya=Math.floor(Math.max(top0-s0*1.2,c.y+cut-pad)/st)*st,yb=Math.min(tieY+3,c.y+CH+pad);
  if(yb-ya>st*3){
    /* every half turn of a strand is one lock. In order down the page, lock q lies under lock q-1 at its start and under lock q+2 at its end */
    var Y=steps(ya,yb,st),n=Y.length,S=[run(0,0,Y),run(1,0,Y),run(2,0,Y)],T=S[0].t,U=Math.PI/3,EX=.55,under=null;
    for(var q=Math.floor((T[0]-EX)/U+.5)-3;(q-.5)*U-EX<T[n-1];q++){
      var a=0,b=n-1,A=(q-.5)*U-EX,Z=(q+2.5)*U+EX;while(a<n-1&&T[a+1]<=A)a++;while(b>0&&T[b-1]>=Z)b--;if(b-a<2){under=null;continue}
      under=lock(g,D,c,S[((q%3)+3)%3],a,b,under,s0,coarse===1)}}
  if(c.y+CH>tieY&&tieY<tailY&&c.y<tailY+40){var V=[];st=Math.max(1.5,s0/90);var F=steps(tieY-3,tailY,st);for(var k=0;k<3;k++)for(var j=-2;j<3;j++){var V1=run(k,j,F,.3);V1.l.fill(1);V.push(V1)};
    V.sort(function(a,b){return a.z-b.z});V.forEach(function(R){var e=R.n-1;while(e>2&&R.h[e]<.12)e--;lock(g,D,c,R,0,e,null,s0*.5,coarse===1)})}
  cuffs.forEach(function(q){if(q.on>0.01)cuff(g,D,q,c)})
  g.restore();c.dirty=false;c.from=1e9}
function cuff(g,D,q,c){var s=at(sz,q.y),w=s*.80,h=w*.4;if(q.y+h<c.y||q.y-h>c.y+CH)return;var a=Math.atan2(at(cx,q.y+20)-at(cx,q.y-20),40),e=q.on;
  g.setTransform(D,0,0,D,D*(at(cx,q.y)-c.x),D*(q.y-c.y));g.rotate(-a);g.globalAlpha=Math.min(1,e*1.6);
  var v=1+.5*(1-e);g.translate(0,-(1-e)*s*.35);g.shadowColor='rgba(20,6,34,.55)';g.shadowBlur=s*.05*D;g.shadowOffsetY=s*.03*D;g.drawImage(cuffImg,-w*v/2,-h/2,w*v,h);g.shadowColor='transparent';g.globalAlpha=1}
function goal(){var vh=innerHeight,m=main.getBoundingClientRect(),y=-m.top,max=Math.max(1,document.documentElement.scrollHeight-vh),p=Math.min(1,Math.max(0,scrollY/max));if(still.matches)return tailY+900;return Math.min(tailY+900,y+vh*(.64+.5*Math.pow(p,5))+ (p>.985?900:0))}
function frame(now){raf=0;if(!ready)return;var dt=Math.min(50,now-last||16);last=now;var f0=front,busy=false,real=now-lastReal;lastReal=now;want=goal();
  if(still.matches)front=want;else{var k=1-Math.pow(.84,dt/16);front+=(want-front)*k;if(Math.abs(want-front)<.4)front=want}
  if(front!==f0)busy=true;
  swayV+=(-sway*.02-swayV*.09+(front-f0)*-.0016)*dt/16;sway=Math.max(-2.2,Math.min(2.2,sway+swayV*dt/16));if(Math.abs(sway)>.07||Math.abs(swayV)>.02){busy=true}else sway=swayV=0;
  var pl=false;for(var i=0;i<3;i++){if(pull[i]||pullV[i]){pullV[i]+=(-pull[i]*.045-pullV[i]*.10)*dt/16;pull[i]=Math.max(-2.6,Math.min(2.6,pull[i]+pullV[i]*dt/16));if(Math.abs(pull[i])<.02&&Math.abs(pullV[i])<.01)pull[i]=pullV[i]=0;pl=true}}
  if(pl)busy=true;var w0=wave;if(prev){wave+=dt*1.5;busy=true;if(wave>scrollY+innerHeight*1.6-top0){prev=null;w0-=0;whole()}}
  cuffs.forEach(function(q){var to=front>q.y+at(sz,q.y)*.3?1:0;if(still.matches)q.on=to;if(q.on!==to||q.v){q.v+=((to-q.on)*.055-q.v*.24)*dt/16;q.on+=q.v*dt/16;if(Math.abs(to-q.on)<.004&&Math.abs(q.v)<.004){q.on=to;q.v=0}if(q.on<0){q.on=0;q.v=0}busy=true;mark(q.y-at(sz,q.y)*1.2,q.y+at(sz,q.y)*1.2)}});
  if(front!==f0||sway)mark(Math.min(f0,front)-at(sz,front)*1.15,scrollY+innerHeight+400);if(pl)px.forEach(function(o){mark(o.a,o.b)});if(prev||w0!==wave)mark(w0-60,wave+60);
  slowN=busy&&real>30&&real<900?Math.min(6,slowN+2):Math.max(0,slowN-1);
  if(slowN>2)coarse=real>70?1.9:Math.max(coarse,1.6);else if(coarse>1&&!busy){coarse=1;whole();calm=true}if(busy)calm=false;
  draw();if(busy||coarse>1)kick()}
/* remember the highest changed line so a repaint can skip everything already finished above it */
function mark(a,b){chunks.forEach(function(c){if(c.y<b&&c.y+CH>a){c.from=c.dirty?Math.min(c.from,a):a;c.dirty=true}})}
function whole(){chunks.forEach(function(c){c.dirty=true;c.from=-1e9})}
/* calm: the last full-detail pass is spread out, one section a frame */
function draw(){var done=0,y=-main.getBoundingClientRect().top,a=y-60,b=y+innerHeight+60;chunks.forEach(function(c){var v=c.y+CH>a&&c.y<b;if(v){if(c.dirty||!c.live){if(calm&&c.live&&done){kick();return}paint(c);done++}}else if(c.live&&(c.y+CH<a-2400||c.y>b+2400)){c.el.width=c.el.height=0;c.live=false;c.ctx=null}})}
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
window.Braid={pluck:function(k,f){if(still.matches)return;pullV[k]+=f||1.6;kick()},
  color:function(a){return Promise.all(a.map(get)).then(function(){if(a.some(function(n){return!tex[n]})||a.join()===hue.join())return;prev=still.matches?null:hue.slice();hue=a.slice();wave=Math.max(0,-main.getBoundingClientRect().top)-40;if(still.matches)whole();kick()})},
  relay:function(){measure();kick()},state:function(){return{front:front,want:want,tail:tailY,busy:!!raf}}};
Promise.all([get('black'),get('violet'),get('honey'),load('cuff')]).then(function(a){if(!tex.black||!tex.violet||!tex.honey||!a[3])return;cuffImg=a[3];measure();ready=true;front=still.matches?tailY+900:top0;host.classList.add('on');kick();
  addEventListener('scroll',kick,{passive:true});var t;var ro=function(){clearTimeout(t);t=setTimeout(function(){measure();kick()},120)};addEventListener('resize',ro);if(window.ResizeObserver){var h=0,w=0;new ResizeObserver(function(){if(Math.abs(main.offsetHeight-h)>1||main.offsetWidth!==w){h=main.offsetHeight;w=main.offsetWidth;ro()}}).observe(main)}
  still.addEventListener&&still.addEventListener('change',function(){whole();kick()})});
})();
