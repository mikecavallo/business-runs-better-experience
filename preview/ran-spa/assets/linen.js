/* The linen. Folds come from a cloth simulation saved as light and pull maps (palm, thumb, glide).
   Each press re-draws the weave and the printed words under it, moved and lit by those maps. */
(function(){
var calm=matchMedia('(prefers-reduced-motion:reduce)'),G=320,F=10,T={palm1:[600,14,12],palm2:[600,-20,-16],palm3:[600,10,24],thumb:[440,-2,-20],glide:[600,-11,-6]};
var sheets=[],spots=[],live=[],weave,cloth,CW=1440,CH=1680,wn=0,wsrc,ready=false,raf=0,last=0,res=1,slow=0,main=document.querySelector('main');
function img(n){return new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=no;i.src='assets/'+n+'.webp'})}
function px(i,w,h){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(i,0,0,w,h);var d=g.getImageData(0,0,w,h).data,o=new Uint8Array(w*h);for(var k=0;k<o.length;k++)o[k]=d[k*4];return o}
function unpack(i){var W=i.width,d=px(i,W,i.height),h=G/2,L=[],U=[],V=[];for(var f=0;f<F;f++){var a=new Float32Array(G*G),u=new Float32Array(G*G),v=new Float32Array(G*G);
  var k;for(var y=0;y<G;y++)for(var x=0;x<G;x++){k=y*G+x;var yy=G+Math.min(h-1,y>>1),xx=Math.min(h-1,x>>1),x2=Math.min(h-1,xx+(x&1)),y2=G+Math.min(h-1,(y>>1)+(y&1));
    a[k]=f?d[y*W+f*G+x]/255*1.6:1;
    var A=f*h,B=(f+F)*h;u[k]=f?((d[yy*W+A+xx]+d[yy*W+A+x2]+d[y2*W+A+xx]+d[y2*W+A+x2])/4-127.5)/127.5*36:0;v[k]=f?((d[yy*W+B+xx]+d[yy*W+B+x2]+d[y2*W+B+xx]+d[y2*W+B+x2])/4-127.5)/127.5*36:0}
  for(k=0;k<a.length;k++){var ex=(k%G)/(G-1)*2-1,ey=(k/G|0)/(G-1)*2-1;if(ex*ex+ey*ey>.75){a[k]=1;u[k]=v[k]=0}} /* flat cloth outside the round edge */
  L.push(a);U.push(u);V.push(v)}return{L:L,U:U,V:V}}
var EDGE=new Float32Array(G*G);(function(){for(var y=0;y<G;y++)for(var x=0;x<G;x++){var q=Math.sqrt(Math.pow(x/(G-1)*2-1,2)+Math.pow(y/(G-1)*2-1,2)),a=Math.max(0,Math.min(1,(1-q)/.16));EDGE[y*G+x]=a*a*(3-2*a)*255}})();
/* shadows cool, highlights warm */
var TR=new Float32Array(512),TG=new Float32Array(512),TB=new Float32Array(512);for(var q=0;q<512;q++){var s=q/256;TR[q]=Math.pow(s,s<1?1.16:1.05);TG[q]=Math.pow(s,1.02);TB[q]=Math.pow(s,.8)}
var WR=new Float32Array(512),WG=new Float32Array(512),WB=new Float32Array(512);for(q=0;q<512;q++){s=q/256;if(s<1)s=1-(1-s)*.74;WR[q]=Math.pow(s,.94);WG[q]=s;WB[q]=Math.pow(s,1.07)}
var S=new Float32Array(G*G),Ux=new Float32Array(G*G),Uy=new Float32Array(G*G),rs=new Float32Array(G),ru=new Float32Array(G),rv=new Float32Array(G),ra=new Float32Array(G),inkC=document.createElement('canvas'),inkG=inkC.getContext('2d',{willReadFrequently:true});
function clothAt(x,y){x=(x%CW+CW)%CW;y=(y%CH+CH)%CH;var i=x|0,j=y|0,fx=x-i,fy=y-j,i2=i+1<CW?i+1:0,j2=j+1<CH?j+1:0;return((cloth[j*CW+i]*(1-fx)+cloth[j*CW+i2]*fx)*(1-fy)+(cloth[j2*CW+i]*(1-fx)+cloth[j2*CW+i2]*fx)*fy)/255}
function weaveFor(r){var n=Math.round(512*r);if(n!==wn){wn=n;weave=px(wsrc,n,n)}}
/* presses lower in the pile are carried through, so overlaps stay one piece of cloth */
function under(p,X,Y,step,r){var all=spots.concat(live),i=all.indexOf(p);for(var n=0;n<i;n++){var o=all[n];if(o.sheet!==p.sheet||!o.on||o.d<.004||!T[o.t].map)continue;var t=T[o.t],m=t.map,sz=Math.round(t[0]*o.k),ox=Math.round(o.x-t[1]*o.k-sz/2),oy=Math.round(o.y-t[2]*o.k-sz/2),mine=step*(G-1);if(ox>X+mine||oy>Y+mine||ox+sz<X||oy+sz<Y)continue;
  var f=Math.min(F-1.001,o.d*(F-1)),a0=f|0,b=f-a0,a=1-b,gn=gain(o),L0=m.L[a0],L1=m.L[a0+1],U0=m.U[a0],U1=m.U[a0+1],V0=m.V[a0],V1=m.V[a0+1],c=(G-1)/sz;
  for(var y=0;y<G;y++){var gy=(Y+y*step-oy)*c;if(gy<0||gy>=G-1)continue;var jy=gy|0,fy=gy-jy;for(var x=0;x<G;x++){var gx=(X+x*step-ox)*c;if(gx<0||gx>=G-1)continue;var jx=gx|0,fx=gx-jx,q=jy*G+jx,k=y*G+x,w0=(1-fx)*(1-fy),w1=fx*(1-fy),w2=(1-fx)*fy,w3=fx*fy,g=function(A){return A[q]*w0+A[q+1]*w1+A[q+G]*w2+A[q+G+1]*w3};
    S[k]*=1+(g(L0)*a+g(L1)*b-1)*gn;Ux[k]+=(g(U0)*a+g(U1)*b)*o.k*r;Uy[k]+=(g(V0)*a+g(V1)*b)*o.k*r}}}}
/* p: one press. x,y in sheet pixels, d 0..1 */
/* a held press is a little deeper than a resting one; dark cloth shows less shadow */
function gain(p){return(p.t0===undefined?.9:1.12)*(p.sheet.col[0]<90?.72:1)}
function C0(s){return s.col[0]>240}
function stir(p){var i=spots.indexOf(p);if(i<0)return;for(var n=i+1;n<spots.length;n++){var o=spots[n];if(o.sheet===p.sheet&&o.on&&Math.hypot(o.x-p.x,o.y-p.y)<600*p.k)o.drawn=-1}}
function paint(p){var t=T[p.t],m=t.map;if(!m)return;var size=Math.round(t[0]*p.k),r=Math.min(devicePixelRatio||1,2)*res,n=Math.round(size*r),sh=p.sheet;r=n/size;
  var rr=Math.min(devicePixelRatio||1,2)*res;weaveFor(rr);
  if(p.d<.004){if(p.on){p.c.style.display='none';p.on=false}p.drawn=0;return}
  if(!p.c){p.c=document.createElement('canvas');p.c.className='press';p.c.setAttribute('aria-hidden','true');p.g=p.c.getContext('2d');sh.el.appendChild(p.c)}
  if(!p.on){p.c.style.display='';p.on=true}
  if(!p.im||p.im.width!==n){p.c.width=p.c.height=n;p.c.style.width=p.c.style.height=size+'px';p.im=p.g.createImageData(n,n)}
  var X=Math.round(p.x-t[1]*p.k-size/2),Y=Math.round(p.y-t[2]*p.k-size/2);
  var f=Math.min(F-1.001,p.d*(F-1)),i=f|0,b=f-i,a=1-b,L=m.L,U=m.U,V=m.V,gn=gain(p),L0=L[i],L1=L[i+1],U0=U[i],U1=U[i+1],V0=V[i],V1=V[i+1],step=size/(G-1),k,x,y,ox=sh.w/2;
  for(y=0,k=0;y<G;y++)for(x=0;x<G;x++,k++){var u=(U0[k]*a+U1[k]*b)*p.k,v=(V0[k]*a+V1[k]*b)*p.k;Ux[k]=u*r;Uy[k]=v*r;S[k]=1+(L0[k]*a+L1[k]*b-1)*gn;}
  under(p,X,Y,step,r);for(y=0,k=0;y<G;y++)for(x=0;x<G;x++,k++){if(S[k]>1)S[k]=1+(S[k]-1)*sh.hi;Q[k]=clothAt(X+x*step-Ux[k]/r-ox+720,Y+y*step-Uy[k]/r)}
  /* printed words under the press */
  var ink=null,wd=sh.words;for(k=0;k<wd.length;k++){var w=wd[k];if(w.x<X+size&&w.x+w.w>X&&w.y<Y+size&&w.y+w.h>Y){if(!ink){if(inkC.width!==n){inkC.width=inkC.height=n}else inkG.clearRect(0,0,n,n);ink=1}inkG.setTransform(r,0,0,r,-X*r,-Y*r);inkG.font=w.font;if('letterSpacing' in inkG)inkG.letterSpacing=w.ls;inkG.fillStyle='#000';inkG.fillText(w.t,w.x,w.b)}}
  if(ink){inkG.setTransform(1,0,0,1,0,0);ink=new Uint32Array(inkG.getImageData(0,0,n,n).data.buffer)}
  var pale=C0(sh),lift=pale?.3:0,tr=pale?WR:TR,tg=pale?WG:TG,tb=pale?WB:TB,D=p.im.data,D32=new Uint32Array(D.buffer),C=sh.col,I=sh.ink,sc=(G-1)/(n-1),wx0=Math.round((X-ox+256)*rr),wy0=Math.round(Y*rr),o=0,W=weave,N=wn,cr=C[0]/255,cg=C[1]/255,cb=C[2]/255,ir=I?I[0]/255:1,ig=I?I[1]/255:1,ib=I?I[2]/255:1;
  wx0=(wx0%N+N)%N+N*4;wy0=(wy0%N+N)%N+N*4;
  for(y=0;y<n;y++){var gy=y*sc,j=Math.min(G-2,gy|0),fy=gy-j,A=j*G,B=A+G,ny=y/(n-1)*2-1,half=Math.sqrt(Math.max(0,1-ny*ny))*n/2,x0=Math.max(0,Math.ceil(n/2-half)),x1=Math.min(n,Math.floor(n/2+half));
    for(o=y*n,x=0;x<x0;x++)D32[o+x]=0;for(x=x1;x<n;x++)D32[o+x]=0;
    var g0=Math.max(0,(x0*sc|0)-1),g1=Math.min(G,(x1*sc|0)+3);for(x=g0;x<g1;x++){rs[x]=S[A+x]*(1-fy)+S[B+x]*fy;ru[x]=Ux[A+x]*(1-fy)+Ux[B+x]*fy;rv[x]=Uy[A+x]*(1-fy)+Uy[B+x]*fy;ra[x]=EDGE[A+x]*(1-fy)+EDGE[B+x]*fy;rq[x]=Q[A+x]*(1-fy)+Q[B+x]*fy}
    for(x=x0;x<x1;x++){var gx=x*sc,h=gx|0;if(h>G-2)h=G-2;var e=gx-h,su=ru[h]+(ru[h+1]-ru[h])*e,sv=rv[h]+(rv[h+1]-rv[h])*e,sx=x-su,sy=y-sv,ax=sx+wx0,ay=sy+wy0,bx=ax|0,by=ay|0,ex=ax-bx,ey=ay-by,c0=bx%N,c1=c0+1===N?0:c0+1,r0=by%N,r1=r0+1===N?0:r0+1;r0*=N;r1*=N;
      var wv=(W[r0+c0]*(1-ex)+W[r0+c1]*ex)*(1-ey)+(W[r1+c0]*(1-ex)+W[r1+c1]*ex)*ey,li=rs[h]+(rs[h+1]-rs[h])*e,q=(li*256)|0,z=wv*(rq[h]+(rq[h+1]-rq[h])*e);if(q>511)q=511;
      var R=z*cr*tr[q],Gn=z*cg*tg[q],Bl=z*cb*tb[q];
      if(lift){R=R*(1-lift)+C[0]*lift;Gn=Gn*(1-lift)+C[1]*lift;Bl=Bl*(1-lift)+C[2]*lift}
      if(ink){var tx=sx|0,ty=sy|0;if(tx>=0&&ty>=0&&tx<n-1&&ty<n-1){var kx=sx-tx,ky=sy-ty,m0=ty*n+tx,al=((ink[m0]>>>24)*(1-kx)+(ink[m0+1]>>>24)*kx)*(1-ky)+((ink[m0+n]>>>24)*(1-kx)+(ink[m0+n+1]>>>24)*kx)*ky;if(al>0){al/=255;R*=1-al+al*ir;Gn*=1-al+al*ig;Bl*=1-al+al*ib}}}
      if(R>255)R=255;if(Gn>255)Gn=255;if(Bl>255)Bl=255;
      D32[o+x]=((ra[h]+(ra[h+1]-ra[h])*e)|0)<<24|(Bl|0)<<16|(Gn|0)<<8|(R|0)}}
  p.g.putImageData(p.im,0,0);p.c.style.transform='translate('+X+'px,'+(Y+sh.fy)+'px)';p.drawn=p.d;stir(p);p.dx=p.x;p.dy=p.y;p.res=res}
var Q=new Float32Array(G*G),rq=new Float32Array(G);
function measure(){var dp=devicePixelRatio||1;
  /* whole pixels, so the letters on the page and the letters in the folds line up exactly */
  document.querySelectorAll('.ink').forEach(function(h){h.style.lineHeight=h.style.top='';h.style.lineHeight=Math.round(parseFloat(getComputedStyle(h).lineHeight))+'px'});
  document.querySelectorAll('.ink').forEach(function(h){var t=h.firstElementChild.getBoundingClientRect().top+scrollY;h.style.top=Math.round(t)-t+'px'});
  var phone=innerWidth<900;sheets.forEach(function(s){var b=s.el.getBoundingClientRect();s.w=b.width;s.top=b.top+scrollY;s.fy=Math.round(s.top*dp)/dp-s.top;s.h=b.height;s.words=[];
    s.el.querySelectorAll('.ink span').forEach(function(e){var q=e.getBoundingClientRect(),c=getComputedStyle(e);inkG.font=c.fontWeight+' '+c.fontSize+' '+c.fontFamily;var m=inkG.measureText(e.textContent);s.words.push({t:e.textContent,x:q.left-b.left,y:q.top-b.top,w:q.width,h:q.height,b:Math.round((q.top+scrollY+m.fontBoundingBoxAscent+(q.height-m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2)*dp)/dp-s.top-s.fy,font:inkG.font,ls:c.letterSpacing==='normal'?'0px':c.letterSpacing})})});
  spots.forEach(function(p){var b=p.el.getBoundingClientRect(),a=p.sheet.el.getBoundingClientRect();p.hx=b.left-a.left;p.hy=b.top-a.top;if(!p.act){p.x=p.hx;p.y=p.hy}p.k=phone?Math.max(.56,Math.min(.9,innerWidth/640)):Math.max(.8,Math.min(1.12,innerWidth/1440));p.drawn=-1})}
function ease(t){return t<0?0:t>1?1:t*t*(3-2*t)}
/* the three touches, played on the linen: time, x, y, depth */
var ACT={table:[[0,0,0,0],[.7,-.16,.05,1],[1.5,-.16,.05,.15],[2.2,.16,-.04,1],[3.1,.16,-.04,.2],[3.9,0,0,.95]],hydra:[[0,-.42,.1,.1],[.4,-.42,.1,.8],[2,.36,-.06,.85],[2.5,.36,-.06,.2],[3,0,0,.75]],foot:[[0,-.2,.26,0],[.4,-.2,.26,1],[.8,-.2,.26,.3],[1.2,-.06,.1,1],[1.6,-.06,.1,.3],[2,.1,-.05,1],[2.4,.1,-.05,.3],[2.8,0,0,.95]]};
function play(p){if(!ready||calm.matches)return;p.act=ACT[p.go];p.at=0;p.done=true;kick()}
function frame(now){raf=0;if(!ready)return;var real=now-last,dt=Math.min(.05,real/1000||.016),busy=false,vh=innerHeight,y0=scrollY;last=now;
  spots.forEach(function(p){var cy=p.sheet.top+p.hy-y0,see=cy>-420&&cy<vh+420,to;
    if(p.act){p.at+=dt;var A=p.act,i=0;while(i<A.length-1&&A[i+1][0]<p.at)i++;if(i===A.length-1){p.act=null;p.hold=1}else{var a=A[i],b=A[i+1],e=ease((p.at-a[0])/(b[0]-a[0])),w=300*p.k*1.2;p.x=p.hx+(a[1]+(b[1]-a[1])*e)*w;p.y=p.hy+(a[2]+(b[2]-a[2])*e)*w;p.d=a[3]+(b[3]-a[3])*e;busy=true;paint(p);return}}
    if(!see){if(p.on&&p.c){p.c.style.display='none';p.on=false;p.drawn=-1}return}
    if(p.go&&!p.done&&!calm.matches){if(cy>vh*.12&&cy<vh*.8){play(p);busy=true}return}
    to=.97*ease(1.32-Math.abs(cy-vh*.46)/(vh*.62));if(p.go)to=Math.max(.35,to);
    if(calm.matches)p.d=to;else{p.d+=(to-p.d)*(1-Math.exp(-dt*(to>p.d?3.4:4.6)))}
    if(Math.abs(to-p.d)<.006)p.d=to;else busy=true;
    if(!p.on||Math.abs(p.d-p.drawn)>.004||p.d===to&&p.drawn!==to)paint(p)});
  live=live.filter(function(p){if(p.down){p.t0+=dt;var to=1-Math.exp(-p.t0*1.5);p.d+=(to-p.d)*(1-Math.exp(-dt*14));var ex=p.tx-p.x,ey=p.ty-p.y;p.x+=ex*(1-Math.exp(-dt*9));p.y+=ey*(1-Math.exp(-dt*9));if(p.d<.985||Math.abs(ex)+Math.abs(ey)>.5)busy=true}
    else{p.d-=dt*(.25+p.d*1.5);busy=true;if(p.d<.004){if(p.c)p.c.remove();return false}}
    if(Math.abs(p.d-p.drawn)>.003||p.x!==p.dx||p.y!==p.dy)paint(p);return true});
  /* a slow device draws at lower detail while things move, then once more in full */
  if(busy&&real>38&&real<900)slow=Math.min(8,slow+1);else slow=Math.max(0,slow-(real<24?.5:0));
  if(slow>2&&busy){var want=real>90&&devicePixelRatio>1.4?.5:Math.min(res,.75);if(want<res)res=want}
  if(!busy&&res<1){res=1;sharp=spots.concat(live).filter(function(p){return p.on})}
  if(busy){sharp=[];kick()}else if(sharp.length){paint(sharp.pop());kick()}}
var sharp=[];
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
function press(e){if(!ready||e.button||e.target.closest('a,button,input,textarea,label,.nav'))return;var el=e.target.closest('.sheet');if(!el)return;var s=sheets.filter(function(s){return s.el===el})[0],b=el.getBoundingClientRect(),art=e.target.closest('article'),t=art?art.querySelector('.spot').dataset.t:['palm1','palm2','palm3'][press.n=((press.n||0)+1)%3];
  if(!T[t].map)return;live.filter(function(p){return !p.down}).slice(0,-1).forEach(function(p){if(p.c)p.c.remove();p.d=0});
  if(!calm.matches){var near=spots.filter(function(p){return p.sheet===s&&Math.hypot(p.x-e.clientX+b.left,p.y-e.clientY+b.top)<150})[0]}
  var p={sheet:s,t:t,x:e.clientX-b.left,y:e.clientY-b.top,d:.02,t0:0,down:true,k:spots[0].k*.92,id:e.pointerId,drawn:-1};p.tx=p.x;p.ty=p.y;live.push(p);kick()}
function move(e){live.forEach(function(p){if(p.down&&p.id===e.pointerId){var b=p.sheet.el.getBoundingClientRect();p.tx=e.clientX-b.left;p.ty=e.clientY-b.top;kick()}})}
function lift(e){live.forEach(function(p){if(p.id===e.pointerId&&p.down){p.down=false;kick()}})}
document.querySelectorAll('.sheet').forEach(function(el){sheets.push({el:el,col:el.dataset.sheet.split(',').map(Number),ink:el.dataset.ink?el.dataset.ink.split(',').map(Number):null,hi:+el.dataset.hi||.8,words:[]})});
document.querySelectorAll('.ink').forEach(function(h){var out=document.createDocumentFragment();h.textContent.split(/( )/).forEach(function(w){if(w===' ')out.append(' ');else{var s=document.createElement('span');s.textContent=w;out.append(s)}});h.textContent='';h.append(out)});
document.querySelectorAll('.spot').forEach(function(el){var s=sheets.filter(function(s){return s.el.contains(el)})[0];spots.push({el:el,sheet:s,t:el.dataset.t,go:el.dataset.go,x:0,y:0,d:0,k:1,drawn:-1})});
document.querySelectorAll('.feel').forEach(function(b){b.addEventListener('click',function(){var a=b.parentNode,e=a.querySelector('.spot');if(a.getBoundingClientRect().top<0)a.scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'});spots.forEach(function(p){if(p.el===e)play(p)})})});
var fonts=document.fonts?Promise.race([document.fonts.load('80px Federo'),new Promise(function(r){setTimeout(r,6000)})]):Promise.resolve();
Promise.all([img('weave'),img('cloth'),img('palm1'),img('palm2'),fonts]).then(function(a){wsrc=a[0];cloth=px(a[1],CW,CH);T.palm1.map=unpack(a[2]);T.palm2.map=unpack(a[3]);measure();ready=true;kick();
  var rest=['palm3','glide','thumb'];(function next(){var n=rest.shift();if(n)img(n).then(function(i){setTimeout(function(){T[n].map=unpack(i);spots.forEach(function(p){if(p.t===n)p.drawn=-1});kick();next()},30)},next)})();
  addEventListener('scroll',kick,{passive:true});var t,ro=function(){clearTimeout(t);t=setTimeout(function(){measure();kick()},120)};addEventListener('resize',ro);if(window.ResizeObserver)new ResizeObserver(ro).observe(main);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ro);
  main.addEventListener('pointerdown',press);addEventListener('pointermove',move,{passive:true});addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
  calm.addEventListener&&calm.addEventListener('change',kick)}).catch(function(){});
window.Linen={state:function(){return{ready:ready,busy:!!raf,res:res,spots:spots.map(function(p){return[p.t,+p.d.toFixed(2),!!p.on]}),live:live.length}},still:kick};
})();
