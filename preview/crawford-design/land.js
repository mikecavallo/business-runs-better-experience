(function(){
var A={"oak1":[0,479,532,384,6.135,9.199,342,0,375,210,5.085,6.8],"oak2":[526,0,470,406,6.092,9.9,0,0,338,216,5.292,7.45],"gold":[536,479,341,328,4.355,8.0,272,220,234,146,2.105,6.15],"pine1":[0,0,280,475,3.574,11.714,0,220,268,157,0.249,7.7],"pine2":[284,0,238,408,2.477,10.044,510,220,238,138,0.227,6.7],"pink":[881,479,235,240,3.086,5.786,752,220,141,97,0.486,4.35],"white":[1120,479,345,218,3.659,5.286,0,381,190,92,0.409,3.95],"shrub":[161,867,107,81,1.333,1.518,194,381,72,44,1.383,1.25],"azalea":[377,867,101,75,1.298,1.601,368,381,64,39,1.098,1.25],"grass":[272,867,101,80,1.222,1.762,436,381,53,33,0.472,1.25],"reed":[86,867,71,83,0.879,1.704,493,381,54,32,0.629,1.15],"rock":[482,867,87,49,0.822,0.668,551,381,45,21,0.797,0.597],"bench":[573,867,73,43,0.925,0.899,600,381,53,16,0.9,0.625],"lamp":[0,867,82,129,1.025,3.106,270,381,94,42,0.15,1.95]};
var $=function(i){return document.getElementById(i)},bd=$('board'),cv=$('land'),X=cv.getContext('2d'),F=.669,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var img={},left=3,W=0,H=0,D=1,M=22,free={x:0,y:0,w:0,h:0},paper,mask,mx,live,lx,brush=[],S=[],T=[],now=0,skew=0,raf=0,draw=null,demo=null,ready=false,touched=false,auto=0;
var R={oak1:3.6,oak2:3.3,gold:2.6,pine1:1.7,pine2:1.6,pink:1.9,white:2.3,shrub:.8,azalea:.8,grass:.7,reed:.4,rock:.6,bench:.9,lamp:.4};
['trees','shade','meadow'].forEach(function(n){var i=new Image();i.onload=function(){if(!--left)start()};i.onerror=function(){bd.classList.add('flat')};i.src='assets/'+n+'.webp';img[n]=i});
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function C(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function size(){
 var r=cv.getBoundingClientRect();W=Math.round(r.width);H=Math.round(r.height);D=Math.min(2,window.devicePixelRatio||1);if(W>1000)D=Math.min(D,1.5);
 cv.width=W*D;cv.height=H*D;M=W<700?14.5:Math.max(17,Math.min(24,W/66));
 var c=document.querySelector('.copy').getBoundingClientRect(),wide=W>900;free=wide?{x:c.right-r.left+20,y:14,w:W-(c.right-r.left)-44,h:H-40}:{x:10,y:26,w:W-20,h:H-(W<=640?92:112)};
 mask=C(Math.ceil(W/3),Math.ceil(H/3));mx=mask.getContext('2d');live=C(W*D,H*D);lx=live.getContext('2d');
 // the drawing sheet: contour lines in pencil
 paper=C(W*D,H*D);var p=paper.getContext('2d');p.scale(D,D);p.fillStyle='#f5f1e4';p.fillRect(0,0,W,H);
 function z(x,y){return Math.sin(x*.0052+1.2)*1.5+Math.cos(y*.0094-x*.0021)*1.3+Math.sin((x+y*1.7)*.0071)*.7}
 var g=9;for(var L=-12;L<=12;L++){var v=L*.27;p.beginPath();for(var y=0;y<H;y+=g)for(var x=0;x<W;x+=g){var a=z(x,y)-v,b=z(x+g,y)-v,c2=z(x+g,y+g)-v,d=z(x,y+g)-v,q=[];if(a*b<0)q.push([x+g*a/(a-b),y]);if(b*c2<0)q.push([x+g,y+g*b/(b-c2)]);if(d*c2<0)q.push([x+g*d/(d-c2),y+g]);if(a*d<0)q.push([x,y+g*a/(a-d)]);if(q.length>1){p.moveTo(q[0][0],q[0][1]);p.lineTo(q[1][0],q[1][1])}}p.strokeStyle=L%4?'rgba(18,72,92,.20)':'rgba(18,72,92,.44)';p.lineWidth=L%4?.8:1.3;p.stroke()}
}
function mkBrush(){for(var b=0;b<4;b++){var c=C(200,200),g=c.getContext('2d'),q=rng(b+5);for(var i=0;i<46;i++){var a=q()*6.283,r=Math.pow(q(),.6)*62,x=100+Math.cos(a)*r,y=100+Math.sin(a)*r*.8,s=18+q()*20,k=g.createRadialGradient(x,y,s*.35,x,y,s);k.addColorStop(0,'rgba(0,0,0,.75)');k.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=k;g.fillRect(x-s,y-s,s*2,s*2)}brush.push(c)}}
function clock(){return performance.now()+skew}
function len(P){var L=[0];for(var i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],(P[i][1]-P[i-1][1])/F));return L}
function at(P,L,s){var i=1;while(i<L.length-1&&L[i]<s)i++;var t=Math.max(0,Math.min(1,(s-L[i-1])/((L[i]-L[i-1])||1))),a=P[i-1],b=P[i],dx=b[0]-a[0],dy=(b[1]-a[1])/F,n=Math.hypot(dx,dy)||1;return{x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,nx:-dy/n,ny:dx/n*F}}
function smooth(P,closed){var o=P;for(var k=0;k<3;k++){var q=[];for(var i=0;i<o.length;i++){var a=o[closed?(i-1+o.length)%o.length:Math.max(0,i-1)],b=o[i],c=o[closed?(i+1)%o.length:Math.min(o.length-1,i+1)];q.push(!closed&&(i===0||i===o.length-1)?b:[(a[0]+2*b[0]+c[0])/4,(a[1]+2*b[1]+c[1])/4])}o=q}return o}
function even(P,st){var L=len(P),n=Math.max(2,Math.round(L[L.length-1]/st)),o=[];for(var i=0;i<=n;i++){var q=at(P,L,L[L.length-1]*i/n);o.push([q.x,q.y])}return o}
function inside(P,x,y){for(var c=false,i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c}
var cur=[],sown=0;
function h1(x,y){var v=Math.sin(x*12.9+y*78.2)*43758.5;return v-Math.floor(v)}
function item(n,x,y,r,b,k){var u=h1(x,y),big=R[n]>1.2,o={n:n,x:x,y:y,r:r,b:b,k:k,s:0,m:0,f:1};if(big){o.f=.27;o.m=22+u*24}else if(n==='shrub'||n==='azalea'||n==='grass'||n==='reed'){o.f=.55;o.m=6+u*8}if(sown){o.s=5+u*20;o.m=20+u*4}return o}
function clear(x,y,r,self){
 if(x<free.x+r*.5||x>W-6||y<r*F+2||y>H-8)return false;
 for(var i=0;i<T.length;i++){var t=T[i],d=Math.hypot(t.x-x,(t.y-y)/F);if(d<(t.r+r)*.72)return false}
 for(var k=0;k<S.length;k++){var s=S[k];if(s.pond&&inside(s.P,x,y))return false;var g=s.pond?r*.25+6:M*1.25+Math.min(r,M*1.1)*.75;for(var j=0;j<s.P.length;j++)if(Math.hypot(s.P[j][0]-x,(s.P[j][1]-y)/F)<g)return false}
 return true}
// how much of the drawn walks and ponds a tree would hide
function hides(n,x,y,k,list){var a=A[n],z=M*k/40,l=x-a[4]*M*k,t=y-a[5]*M*k,w=a[2]*z,h=a[3]*z,c=0;for(var i=0;i<list.length;i++){var P=list[i].P;if(list[i].dot)continue;for(var j=0;j<P.length;j++)if(P[j][0]>l+w*.1&&P[j][0]<l+w*.9&&P[j][1]>t+h*.06&&P[j][1]<t+h*.84)c++;if(list[i].pond&&list[i].cx>l&&list[i].cx<l+w&&list[i].cy>t&&list[i].cy<t+h)c+=9}return c}
function put(n,x,y,b,k,force){if(R[n]>1.2&&!force&&hides(n,x,y,k,S)>3)return false;var r=R[n]*M*k;if(!force&&!clear(x,y,r))return false;if(T.length>210)return false;var o=item(n,x,y,r,b,k);T.push(o);if(R[n]>1.2)cur.push([x,y,b-200,T.length%4,1,r*1.7+M*2,o]);return true}
var big=['oak1','pink','oak2','pine1','gold','white','oak2','pine2','oak1','pink','pine1','white'],low=['shrub','azalea','grass','shrub','grass','azalea'];
function plant(s,t0,dur){
 var q=rng(s.seed),L=len(s.P),n=L[L.length-1],i=Math.floor(q()*big.length),d,p,sd=1,cx=0,cy=0;
 s.L=L;s.n=n;s.t0=t0;s.dur=dur;cur=[];T=T.filter(function(t){return t.own||R[t.n]<1.2||hides(t.n,t.x,t.y,t.k,[s])<=3});
 if(s.pond){s.P.forEach(function(a){cx+=a[0]/s.P.length;cy+=a[1]/s.P.length});s.cx=cx;s.cy=cy;var end=t0+dur;T=T.filter(function(t){return!inside(s.P,t.x,t.y)});
  for(d=0;d<n;d+=M*.85){p=at(s.P,L,d);var ox=p.x-cx,oy=(p.y-cy)/F,m=Math.hypot(ox,oy)||1;ox/=m;oy=oy/m*F;var u=q();if(u<.62)put('reed',p.x+ox*M*.25,p.y+oy*M*.25,end+300+q()*900,.75+q()*.5,p.x>free.x&&T.length<200);else if(u<.8)put('rock',p.x+ox*M*.5,p.y+oy*M*.5,end+q()*400,.8+q()*.6);else put(low[Math.floor(q()*6)],p.x+ox*M*1.4,p.y+oy*M*1.4,end+500+q()*900,.9+q()*.3)}
  for(d=0;d<n;d+=M*3.1){p=at(s.P,L,d);ox=p.x-cx;oy=(p.y-cy)/F;m=Math.hypot(ox,oy)||1;var o=M*(3+q()*2.2);put(big[i++%12],p.x+ox/m*o,p.y+oy/m*F*o,end+200+q()*1100,.78+q()*.3)}
 }else{
  for(d=M*3;d<n-M;d+=M*9.5){p=at(s.P,L,d);put('lamp',p.x+p.nx*M*1.55,p.y+p.ny*M*1.55,t0+dur*d/n+350,1,p.x+p.nx*M*1.55>free.x+M)}
  for(d=n*.42;d<n*.9;d+=M*13){p=at(s.P,L,d);var by=p.ny<0?1:-1;put('bench',p.x+p.nx*M*1.7*by,p.y+p.ny*M*1.7*by,t0+dur*d/n+500,1.05,p.x>free.x+M)}
  for(d=M*1.2;d<n;d+=M*2.5){p=at(s.P,L,d);sd=-sd;var w=t0+dur*d/n+250+q()*350;for(var e=0;e<2;e++){var nm=big[i%12],of=M*(1.9+R[nm]*.62+q()*1.1),g=e?-sd:sd;if(put(nm,p.x+p.nx*of*g,p.y+p.ny*of*g,w+e*200,.8+q()*.28))i++}}
  for(d=M*.6;d<n;d+=M*1.25){p=at(s.P,L,d);sd=-sd;o=M*(1.75+q()*.7);put(low[Math.floor(q()*6)],p.x+p.nx*o*sd,p.y+p.ny*o*sd,t0+dur*d/n+450+q()*600,.85+q()*.4)}
 }
 // nature fills in the rest later
 sown=1;for(var a=0;a<(W<700?16:22);a++){p=at(s.P,L,q()*n);var an=q()*6.283,z=M*(6+q()*7),nn=q()<.55?(q()<.5?'pine1':'pine2'):big[Math.floor(q()*12)];put(nn,p.x+Math.cos(an)*z,p.y+Math.sin(an)*z*F,t0+dur+300+q()*600,.75+q()*.35)}sown=0;
 s.blob=cur;for(d=0;d<=n;d+=M*2)p=at(s.P,L,d),s.blob.push([p.x,p.y,t0+dur*d/n,Math.floor(q()*4),.85+q()*.35,M*8.5]);if(s.pond)s.blob.push([cx,cy,t0+dur,1,1,M*11]);
 s.end=t0+dur+5200;T.sort(function(a,b){return a.y-b.y})}
function ease(t){t=Math.max(0,Math.min(1,t));return 1-Math.pow(1-t,3)}
function grow(a){return a<=0?0:.34*ease(a/420)+.66*(function(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)})((a-250)/3600)}
function trace(c,P,n,L,closed){c.beginPath();c.moveTo(P[0][0],P[0][1]/F);for(var i=1;i<P.length&&(n==null||L[i]<=n);i++)c.lineTo(P[i][0],P[i][1]/F);if(n!=null&&i<P.length){var q=at(P,L,n);c.lineTo(q.x,q.y/F)}if(closed)c.closePath()}
function frame(){
 now=clock();var busy=false,k,i,s,g;
 mx.setTransform(1/3,0,0,1/3,0,0);
 mx.clearRect(0,0,W,H);
 for(k=0;k<S.length;k++)for(s=S[k],i=0;i<s.blob.length;i++){var b=s.blob[i],a=(now-b[2])/2600;if(a<1)busy=true;if(a<=0)continue;var z=b[5]*b[4]*(.25+.75*ease(a))*(b[6]?aged(b[6]):.5+.5*ease(Y/34));if(z<2)continue;mx.globalAlpha=Math.min(1,a*2.5);mx.drawImage(brush[b[3]],b[0]-z,b[1]-z*.72,z*2,z*1.44)}
 mx.globalAlpha=1;
 X.setTransform(1,0,0,1,0,0);X.drawImage(paper,0,0);
 if(S.length){lx.globalCompositeOperation='source-over';lx.clearRect(0,0,live.width,live.height);g=Math.max(W/1600,H/1000)*D;lx.drawImage(img.meadow,(live.width-1600*g)/2,(live.height-1000*g)/2,1600*g,1000*g);lx.globalCompositeOperation='destination-in';lx.drawImage(mask,0,0,mask.width*3*D,mask.height*3*D);X.drawImage(live,0,0)}
 X.setTransform(D,0,0,D*F,0,0);X.lineJoin=X.lineCap='round';
 S.forEach(function(s){if(!s.pond){var n=s.n*Math.max(0,Math.min(1,(now-s.t0)/s.dur));if(n<s.n)busy=true;if(n<=0)return;trace(X,s.P,n,s.L);X.strokeStyle='rgba(40,48,20,.55)';X.lineWidth=M*2.05;X.stroke();X.strokeStyle='#b9ae97';X.lineWidth=M*1.86;X.stroke();X.strokeStyle='#ddd5c3';X.lineWidth=M*1.62;X.stroke();
   X.strokeStyle='rgba(110,98,76,.42)';X.lineWidth=1;X.beginPath();for(var d=M*1.5;d<n;d+=M*1.5){var p=at(s.P,s.L,d),h=M*.8;X.moveTo(p.x-p.nx*h,p.y/F-p.ny/F*h);X.lineTo(p.x+p.nx*h,p.y/F+p.ny/F*h)}X.stroke()}});
 S.forEach(function(s){if(s.pond){var a=ease((now-s.t0-s.dur)/1800);if(now<s.t0+s.dur+1800)busy=true;if(a<=0)return;
   trace(X,s.P,null,s.L,1);X.strokeStyle='rgba(70,72,36,.8)';X.lineWidth=M*.95;X.stroke();X.strokeStyle='#a8946b';X.lineWidth=M*.6;X.stroke();X.fillStyle='#6b5b3c';X.fill();
   X.save();trace(X,s.P,null,s.L,1);X.clip();X.translate(s.cx,s.cy/F);X.scale(.25+.75*a,.25+.75*a);X.translate(-s.cx,-s.cy/F);trace(X,s.P,null,s.L,1);var y0=1e9,y1=-1e9;s.P.forEach(function(p){y0=Math.min(y0,p[1]/F);y1=Math.max(y1,p[1]/F)});g=X.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#2b5a5c');g.addColorStop(.45,'#4a8a90');g.addColorStop(1,'#a9cfd2');X.fillStyle=g;X.fill();X.clip();
   X.strokeStyle='rgba(10,34,30,.38)';X.lineWidth=M*.9;X.translate(0,-M*.12);trace(X,s.P,null,s.L,1);X.stroke();X.translate(0,M*.12);
   var q=rng(s.seed+9);X.strokeStyle='rgba(255,255,255,.34)';X.lineWidth=1.3;for(var i=0;i<22;i++){var x=s.cx+(q()-.5)*M*13,y=y0+(y1-y0)*(.25+q()*.7),l=M*(.3+q()*.8);X.beginPath();X.moveTo(x-l,y);X.quadraticCurveTo(x,y-2.5,x+l,y);X.stroke()}X.restore()}});
 X.setTransform(D,0,0,D,0,0);
 for(i=0;i<T.length;i++){var t=T[i];t.z=Math.min(grow((now-t.b)*(t.r<M?1.7:1)),aged(t))*t.k;if(now-t.b<3900)busy=true;if(t.z<=0)continue;a=A[t.n];z=t.z*M/20;X.globalAlpha=.62;X.drawImage(img.shade,a[6],a[7],a[8],a[9],t.x-a[10]*M*t.z,t.y-a[11]*M*t.z,a[8]*z,a[9]*z)}
 X.globalAlpha=1;
 for(i=0;i<T.length;i++){t=T[i];if(t.z<=0)continue;a=A[t.n];z=t.z*M/40;X.drawImage(img.trees,a[0],a[1],a[2],a[3],t.x-a[4]*M*t.z,t.y-a[5]*M*t.z,a[2]*z,a[3]*z)}
 if(draw&&draw.length>1){X.beginPath();X.moveTo(draw[0][0],draw[0][1]);for(i=1;i<draw.length;i++)X.lineTo(draw[i][0],draw[i][1]);X.strokeStyle='#12303b';X.lineWidth=2.6;X.stroke();busy=true}
 S.forEach(function(s){var n=s.pond?1-ease((now-s.t0-s.dur)/500):0;if(s.pond&&n>0){X.save();X.scale(1,F);trace(X,s.P,null,s.L,1);X.strokeStyle='rgba(18,48,59,'+n+')';X.lineWidth=2.6;X.stroke();X.restore()}});
 S.forEach(function(s){if(now<s.end)busy=true});if(run){if(now<run)busy=true;else{Y=1+49*Math.min(1,(now-run)/6500);if(Y<50)busy=true;else run=0}}yr();
 return busy}
var Y=50,run=0,rng0=$('yrs');
// how grown a plant is in year Y: planted ones start small, self-sown ones arrive later
function aged(t){if(t.m===0)return 1;var v=Math.max(0,Math.min(1,(Y-t.s)/t.m));v=v*v*(3-2*v);return t.s?v:t.f+(1-t.f)*v}
function yr(){var e=S.length>0,v=Math.max(1,Math.round(Y));$('year').textContent=e?'Year '+v:'A blank sheet';rng0.disabled=!e;if(+rng0.value!==v)rng0.value=v;rng0.style.setProperty('--p',(v-1)/49*100+'%');rng0.setAttribute('aria-valuetext','Year '+v)}
rng0.addEventListener('input',function(){touched=true;run=0;halt();Y=+rng0.value;kick()});
function loop(){raf=0;var m=false;if(demo)m=step();if(frame()||m||demo)kick();}
function kick(){if(!raf)raf=requestAnimationFrame(loop)}
function age(t){if(calm){skew+=60000;run=0}else if(S.length===1){Y=1;run=t}}
function add(P,fast){
 var L=len(P),n=L[L.length-1];if(S.length>=9)return'full';
 if(n<M*1.6){var q=rng(S.length*31+T.length+7),k=big[Math.floor(q()*12)],t=clock();S.push({pond:0,dot:1,P:[[P[0][0],P[0][1]],[P[0][0]+.1,P[0][1]]],L:[0,.1],n:0,t0:t,dur:1,end:t+4200,seed:1,blob:[[P[0][0],P[0][1],t,1,1,M*5]]});var o=item(k,P[0][0],P[0][1],R[k]*M*.8,t,.95);o.own=1;T.push(o);S[S.length-1].blob[0][6]=o;age(t+300);T.sort(function(a,b){return a.y-b.y});kick();return'tree'}
 var gap=Math.hypot(P[0][0]-P[P.length-1][0],(P[0][1]-P[P.length-1][1])/F),pond=gap<Math.max(M*2.2,n*.17)&&n>M*7;
 var E=even(P,M*.5);if(pond)E.pop();E=smooth(E,pond);var s={P:E,pond:pond?1:0,seed:S.length*17+Math.round(n)};
 if(!pond)T=T.filter(function(t){for(var j=0;j<E.length;j++)if(Math.hypot(E[j][0]-t.x,(E[j][1]-t.y)/F)<M*1.5)return false;return true});
 else E.push(E[0].slice());
 S.push(s);plant(s,clock()+(fast?0:60),pond?1:Math.min(1500,n*2.2));age(s.t0+s.dur+500);kick();return pond?'pond':'walk'}
// ready-made strokes, in fractions of the open part of the sheet
var WALK=[[[.0,.93],[.14,.82],[.27,.70],[.42,.70],[.57,.77],[.72,.72],[.80,.58],[.76,.44],[.80,.30],[.95,.21]],[[.10,.10],[.22,.24],[.20,.42],[.08,.54]],[[.5,.99],[.60,.90],[.76,.92],[.99,.86]]],POND=[[[.36,.26],[.48,.19],[.61,.24],[.65,.38],[.56,.49],[.42,.48],[.33,.39],[.355,.265]],[[.84,.66],[.93,.62],[.97,.70],[.92,.79],[.83,.76],[.837,.665]],[[.08,.64],[.15,.60],[.20,.66],[.15,.73],[.08,.71],[.078,.645]]];
function spline(P){var o=[];P=P.map(function(p){return[free.x+p[0]*free.w,free.y+p[1]*free.h]});for(var i=0;i<P.length-1;i++){var a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(var k=0;k<14;k++){var t=k/14,u=t*t,v=u*t;o.push([0,1].map(function(j){return.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*u+(3*b[j]-a[j]-3*c[j]+d[j])*v)}))}}o.push(P[P.length-1]);return o}
var wi=0,pi=0;
function step(){var t=performance.now()-demo.t,n=demo.P.length,k=Math.min(n,Math.ceil(n*t/demo.d)),p=demo.P[Math.max(0,k-1)];draw=demo.P.slice(0,Math.max(1,k));pencil(p);if(k>=n){var d=demo;demo=null;draw=null;pencil(null);add(d.P);if(d.next)auto=setTimeout(d.next,d.wait||500)}return true}
function pencil(p){var e=$('pencil');e.style.opacity=p?1:0;if(p)e.style.transform='translate('+p[0]+'px,'+p[1]+'px)'}
function sketch(P,d,next,wait){if(calm||!ready){add(P);if(next)next();return}demo={P:P,d:d,t:performance.now(),next:next,wait:wait};kick()}
function halt(){clearTimeout(auto);if(demo){var d=demo;demo=null;draw=null;pencil(null)}}
function wipe(){halt();S=[];T=[];run=0;Y=calm?50:1;wi=pi=0;draw=null;mx.setTransform(1,0,0,1,0,0);mx.clearRect(0,0,mask.width,mask.height);frame();say('')}
function say(t){$('said').textContent=t}
var SAY={walk:'A walk, with shade trees on both sides.',pond:'A pond that holds the rain.',tree:'One more tree.',full:'The sheet is full. Start a new one.'};
$('bw').onclick=function(){touched=true;var o=demo;halt();if(S.length>=9||wi>2){say(wi>2?'Now draw one of your own.':SAY.full);return}sketch(spline(WALK[wi++]),900,function(){say(SAY.walk)},0)};
$('bp').onclick=function(){touched=true;halt();if(S.length>=9||pi>2){say(pi>2?'Now draw one of your own.':SAY.full);return}sketch(spline(POND[pi++]),900,function(){say(SAY.pond)},0)};
$('bc').onclick=function(){touched=true;wipe()};
var id=null;
function pt(e){var r=cv.getBoundingClientRect();return[Math.max(free.x-10,Math.min(W-4,e.clientX-r.left)),Math.max(6,Math.min(H-6,e.clientY-r.top))]}
cv.addEventListener('pointerdown',function(e){if(e.button||!ready)return;var p=pt(e);if(e.clientX-cv.getBoundingClientRect().left<free.x-10)return;touched=true;halt();if(S.length>=9){say(SAY.full);return}id=e.pointerId;draw=[p];try{cv.setPointerCapture(id)}catch(_){}kick()});
cv.addEventListener('pointermove',function(e){if(e.pointerId!==id||!draw)return;var p=pt(e),l=draw[draw.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>3)draw.push(p)});
cv.addEventListener('pointerup',function(e){if(e.pointerId!==id)return;id=null;var d=draw;draw=null;if(d)say(SAY[add(d)])});
cv.addEventListener('pointercancel',function(e){if(e.pointerId===id){id=null;draw=null;kick()}});
function start(){mkBrush();size();ready=true;bd.classList.add('on');frame();
 if(calm){both();return}auto=setTimeout(function(){if(touched)return;sketch(spline(WALK[wi++]),1700,function(){if(!touched)sketch(spline(POND[pi++]),1100)},350)},600)}
function both(){add(spline(WALK[0]));add(spline(POND[0]));wi=pi=1;frame()}
var ow=innerWidth,rt=0;addEventListener('resize',function(){if(!ready||innerWidth===ow)return;ow=innerWidth;clearTimeout(rt);rt=setTimeout(function(){halt();S=[];T=[];size();add(spline(WALK[0]));add(spline(POND[0]));run=0;Y=50;skew+=20000;wi=pi=1;kick()},150)});
$('mb').addEventListener('click',function(){menu(!$('menu').classList.contains('open'))});
function menu(o){$('menu').classList.toggle('open',o);$('mb').setAttribute('aria-expanded',o);$('mb').textContent=o?'Close':'Menu'}
$('menu').addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
$('form').addEventListener('submit',function(e){e.preventDefault();$('note').textContent='This is a design preview. Please contact Crawford Design Company at 910\u2011221\u20110033.'});
window.__s=function(){return{Y:Y,run:run,strokes:S.map(function(s){return s.dot?'tree':s.pond?'pond':'walk'}),items:T.length,raf:raf,demo:!!demo,ready:ready,free:free,W:W,H:H}};
})();
