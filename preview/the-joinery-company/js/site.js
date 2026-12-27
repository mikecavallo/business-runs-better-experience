(function(){
'use strict';
var d=document,$=function(i){return d.getElementById(i)},nav=$('menu'),bg=d.querySelector('.burger');
d.addEventListener('click',function(e){var a=e.target.closest('[data-stay]');if(a)e.preventDefault()});
bg.onclick=function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded',false);bg.focus()}});

var G=window.GEO,cv=$('cut'),wood=$('wood'),saw=$('saw'),go=$('go'),c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');
var W=0,H=0,D=1,S=0,ox=0,oy=0,R=1634/2600,im={},p=0,xL,xR,xO,K=1,M,boards=[],dust=[],day=0,last=0,raf=0,anim=null,touched=false;
var sx=function(u){return ox+u*S},sy=function(v){return oy+v*S*R},cl=function(v){return v<0?0:v>1?1:v};
// where a point of the beam, x metres along, lands on the screen. k: 1 front top, 3 front bottom, 5 cut top, 7 cut bottom
function at(x,k){var b=G.b,i=1;while(i<b.length-1&&b[i][0]<x)i++;var a=b[i-1],z=b[i],t=(x-a[0])/(z[0]-a[0]);return[sx(a[k]+(z[k]-a[k])*t),sy(a[k+1]+(z[k+1]-a[k+1])*t)]}
function xAt(px){var lo=-1.75,hi=2.6;for(var i=0;i<26;i++){var m=(lo+hi)/2;if(at(m,3)[0]<px)lo=m;else hi=m}return(lo+hi)/2}
// floor plane: metres along, rows out from the beam -> screen
function plane(){var a=G.r0[0],b=G.r0[1],q=G.r1[1],e=G.r1[0],P=[a,b,q,e].map(function(v){return[sx(v[0]),sy(v[1])]});
 var x0=P[0][0],y0=P[0][1],x1=P[1][0],y1=P[1][1],x2=P[2][0],y2=P[2][1],x3=P[3][0],y3=P[3][1],X=x0-x1+x2-x3,Y=y0-y1+y2-y3,u1=x1-x2,u2=x3-x2,v1=y1-y2,v2=y3-y2,n=u1*v2-u2*v1,g=(X*v2-u2*Y)/n,h=(u1*Y-X*v1)/n;
 M=[x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h]}
function fl(x,r){var u=(x+1.75)/4.35,v=r/G.rows,w=M[6]*u+M[7]*v+1;return[(M[0]*u+M[1]*v+M[2])/w,(M[3]*u+M[4]*v+M[5])/w]}
function lay(){boards=[];var n=W<=640?.4:.7;for(var r=0;r<G.rows;r++){var x=-1.75-((r*.37)%n);while(x<2.6){boards.push({r:r,a:Math.max(x,-1.75),b:Math.min(x+n,2.6)});x+=n}}}
function size(){W=wood.clientWidth;H=wood.clientHeight;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;
 var say=d.querySelector('.say'),end=say.offsetTop+say.offsetHeight,ph=W<=640;
 if(ph){S=Math.max(860,W*2.2,(H-end-70)/(R*.94));ox=-S*.215;oy=end-S*R*.045+14}
 else{S=Math.max(W,(H-end)*1.5);ox=0;oy=end-S*R*.052+14}
 plane();lay();xL=xAt(46);xR=xAt(W-46);xO=Math.min(2.6,xAt(W+90));K=(xR-xL)/3;draw()}
function poly(a){c.moveTo(a[0][0],a[0][1]);for(var i=1;i<a.length;i++)c.lineTo(a[i][0],a[i][1]);c.closePath()}
function pic(n){var i=im[n];c.drawImage(i,ox,oy,S,S*i.naturalHeight/i.naturalWidth)}
function X(){var k=cl((p-.93)/.07);return xL+(xR-xL)*p+(xO-xR)*k*k}
function ease(t){return 1-Math.pow(1-t,3)}
function draw(){
 if(!im.floor)return;var x=X(),f=x+Math.pow(p,4)*3.7*K,A=at(x,1),B=at(x,3),C=at(x,5),E=at(x,7),i,q;
 c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
 // ground under the beam
 var g=c.createLinearGradient(0,at(0,3)[1]-30,0,H);g.addColorStop(0,'rgba(7,13,21,.85)');g.addColorStop(.5,'rgba(10,19,30,.45)');g.addColorStop(1,'rgba(10,19,30,.2)');c.fillStyle=g;c.beginPath();poly([fl(-1.75,0),fl(2.6,0),[W+900,H+900],[-900,H+900]]);c.fill();
 // the opened face, left of the saw
 c.save();c.beginPath();poly([[-99,-99],[C[0],-99],C,E,fl(x,0),fl(-1.75,0),[-99,H]]);c.clip();pic('floor');c.restore();
 // boards already laid, then boards on their way down
 c.save();c.beginPath();var fly=[],x0=xAt(0);
 for(i=0;i<boards.length;i++){q=boards[i];var t=cl((f-Math.max(q.a,x0)-(.30+q.r*(W<=640?.21:.15))*K)/(.42*K));if(t<=0)continue;if(t<1){fly.push([q,t]);continue}
  var z=[fl(q.a,q.r),fl(q.b,q.r),fl(q.b,q.r+1),fl(q.a,q.r+1)];poly([[z[0][0]-1,z[0][1]-.7],[z[1][0]+1,z[1][1]-.7],[z[2][0]+1,z[2][1]+.7],[z[3][0]-1,z[3][1]+.7]])}
 c.clip();pic('floor');c.restore();
 fly.forEach(function(o){var q=o[0],e=ease(o[1]),k=(1-e),z=[fl(q.a,q.r),fl(q.b,q.r),fl(q.b,q.r+1),fl(q.a,q.r+1)];
  c.save();c.globalAlpha=.5*e;c.fillStyle='#060b12';c.beginPath();poly(z);c.fill();
  c.globalAlpha=cl(o[1]*4);c.translate(k*S*.02,-k*S*.075);c.beginPath();poly(z);c.save();c.clip();pic('floor');c.restore();
  c.beginPath();var th=S*.007;poly([z[3],z[2],[z[2][0],z[2][1]+th],[z[3][0],z[3][1]+th]]);c.fillStyle='#6b260f';c.fill();c.restore()});
 // the uncut beam, right of the saw
 if(p<1){c.save();c.beginPath();poly([[C[0],-99],C,A,B,[B[0],H],[W+99,H],[W+99,-99]]);c.clip();pic('beam');c.restore();
  g=c.createLinearGradient(0,A[1],0,B[1]);g.addColorStop(0,'#e08a45');g.addColorStop(.5,'#c2571f');g.addColorStop(1,'#7d2c10');c.fillStyle=g;c.beginPath();poly([C,A,B,E]);c.fill()}
 // the gray face, coming away in lengths
 var L=.58*K;for(var a=-1.75;a<x;a+=L){var b=Math.min(a+L,x),w=(f-a-L-.03)/(.55*K),t2=w<0?0:w;if(t2>1.7)continue;
  var a1=at(a,1),b1=at(b,1),b2=at(b,3),a2=at(a,3),cx=(a1[0]+b2[0])/2,cy=(a1[1]+b2[1])/2,op=Math.min(1,(x-a)/L);
  c.save();c.translate(cx-op*S*.004-t2*S*.03,cy+op*S*.006+t2*t2*Math.max(S*.42,H*.45));c.rotate(-t2*.34);c.translate(-cx,-cy);
  c.beginPath();poly([[a1[0],a1[1]-S*.012],[b1[0],b1[1]-S*.012],b2,a2]);c.clip();pic('slab');c.restore()}
 // the finish: late sun through a window
 if(day>0&&im.end){c.globalAlpha=day*.9;pic('end');c.globalAlpha=1}
 // light in the kerf
 if(p>0&&p<1){c.save();c.globalCompositeOperation='lighter';g=c.createLinearGradient(A[0]-60,0,A[0]+26,0);g.addColorStop(0,'rgba(255,150,60,0)');g.addColorStop(.7,'rgba(255,160,70,.30)');g.addColorStop(1,'rgba(255,150,60,0)');c.fillStyle=g;c.fillRect(A[0]-60,A[1],86,B[1]-A[1]);c.restore();
  c.strokeStyle='#fff0d6';c.lineWidth=2.5;c.beginPath();c.moveTo(C[0],C[1]);c.lineTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke()}
 for(i=0;i<dust.length;i++){q=dust[i];c.globalAlpha=q.l*.9;c.fillStyle=q.c;c.beginPath();c.arc(q.x,q.y,q.s,0,7);c.fill()}c.globalAlpha=1;
 saw.style.transform='translate('+Math.min(W-46,Math.max(46,B[0]))+'px,'+(B[1]+6)+'px)';
}
function spray(n){if(still.matches)return;var x=X(),A=at(x,1),B=at(x,3);for(var i=0;i<n&&dust.length<420;i++){var t=Math.random();dust.push({x:A[0],y:A[1]+(B[1]-A[1])*t,vx:-20-Math.random()*150,vy:-90+Math.random()*120,s:.4+Math.pow(Math.random(),2)*1.5,l:1,k:.35+Math.random()*.5,c:['#ffd9a0','#f0a458','#d9773a'][i%3]})}}
function set(v,quiet){v=cl(v);var m=Math.abs(v-p);p=v;if(m&&!quiet)spray(Math.min(26,2+m*700));var n=Math.round(p*100);saw.setAttribute('aria-valuenow',n);saw.setAttribute('aria-valuetext',n+'% of the beam opened');var g=p>=1?'Put the beam back':'Saw it through',h=p>=1?'Drag it back to close the beam.':'Drag the saw line to open the beam.';if(go.textContent!==g){go.textContent=g;$('how').textContent=h}wake()}
function wake(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(t){var s=Math.min(.05,(t-last)/1000);last=t;raf=0;
 if(anim){anim.t+=s;var k=cl(anim.t/anim.d),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;var to=anim.a+(anim.b-anim.a)*e;if(k>=1)anim=null;set(to)}
 var open=p>=.995&&im.end?1:0;if(day!==open)day=still.matches?open:open?Math.min(1,day+s/1.3):Math.max(0,day-s/.35);
 dust=dust.filter(function(q){q.l-=q.k*s;q.vy+=170*s;q.vx*=1-1.1*s;q.x+=q.vx*s;q.y+=q.vy*s;return q.l>0});
 draw();if(anim||dust.length||day!==open)wake()}
function run(to,sec){if(still.matches){anim=null;set(to,true);return}anim={a:p,b:to,t:0,d:sec};wake()}
// drag anywhere on the beam; the grip starts where it is, so it never jumps
var drag=null;
function px(){return at(xL+(xR-xL)*p,3)[0]}
function down(e){if(e.button||!im.floor)return;touched=true;anim=null;drag={id:e.pointerId,o:px()-e.clientX};e.currentTarget.setPointerCapture(e.pointerId)}
function move(e){if(!drag||e.pointerId!==drag.id)return;set((xAt(e.clientX+drag.o)-xL)/(xR-xL))}
function up(e){if(drag&&e.pointerId===drag.id)drag=null}
[cv,saw].forEach(function(n){n.addEventListener('pointerdown',down);n.addEventListener('pointermove',move);n.addEventListener('pointerup',up);n.addEventListener('pointercancel',up)});
saw.addEventListener('keydown',function(e){var s={ArrowRight:.04,ArrowUp:.04,ArrowLeft:-.04,ArrowDown:-.04,PageUp:.2,PageDown:-.2}[e.key],v=e.key==='Home'?0:e.key==='End'?1:s?p+s:null;if(v===null)return;e.preventDefault();touched=true;anim=null;set(v)});
go.onclick=function(){touched=true;run(p>=1?0:1,p>=1?1.6:1+2.6*(1-p))};
var need=['floor','beam','slab'],got=0;
need.forEach(function(n){var i=new Image();i.onload=function(){im['_'+n]=i;if(++got===3){need.forEach(function(k){im[k]=im['_'+k]});size();d.documentElement.classList.add('ready');if(!touched)run(W<=640?.62:.5,2.6);var e=new Image();e.onload=function(){im.end=e;wake()};e.src='images/end.webp'}};i.src='images/'+n+'.webp'});
var li=[].slice.call(d.querySelectorAll('.woods li'));
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('laid');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});li.forEach(function(l){io.observe(l)})}else li.forEach(function(l){l.classList.add('laid')});
$('form').addEventListener('submit',function(e){e.preventDefault();$('note').textContent='This is a design preview. Please contact The Joinery Company at (252) 823-3306.'});
addEventListener('resize',size);if(d.fonts)d.fonts.ready.then(size);size();
})();
