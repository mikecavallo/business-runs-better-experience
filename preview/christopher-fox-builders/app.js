(function(){'use strict';
var $=function(i){return document.getElementById(i)},W=$('world'),out=$('gl'),o2=out.getContext('2d'),gc=document.createElement('canvas'),fc=$('fox'),fx=fc.getContext('2d'),F=window.FOX,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var poster=document.querySelector('#poster img');poster.addEventListener('load',function(){kick()});
var names=['wall','porch','bar'],AR=[1.5,1.5,900/590],N=3,vw=0,H=0,dpr=1,tex=[],ready=[0,0,0];
// world units: 1 = height of a scene
var GAP=.07,SX=[.05],START=.34,STOP=[],i0;for(i0=0;i0<N;i0++){STOP[i0]=SX[i0]+AR[i0]+.05;SX[i0+1]=SX[i0]+AR[i0]+GAP}
STOP[N-1]-=.36;var END=STOP[N-1],LASTX=SX[N-1]+AR[N-1],f=START,goal=START,v=0,ph=0,amp=0,face=1,drag=null,raf=0,last=0,auto=0;
function smooth(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
/* ---------- the places: ink first, then the real photo, whole and unaltered ---------- */
var FLAT=/[?&]flat/.test(location.search),gl=!FLAT&&gc.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true}),P,L={};
var VS='#version 300 es\nin vec2 a;uniform vec4 r;uniform vec2 s;out vec2 u;void main(){u=a;vec2 p=(r.xy+a*r.zw)/s*2.-1.;gl_Position=vec4(p.x,-p.y,0,1);}';
var FS='#version 300 es\nprecision highp float;in vec2 u;out vec4 o;uniform sampler2D ph,ik;uniform float left,front,lead,px,ar;'+
'void main(){float k=texture(ik,u).r;float wx=left+u.x*ar;vec2 e=min(u,1.-u)*vec2(ar,1.);'+
'float edge=min(smoothstep(0.,.16,e.x),smoothstep(0.,.13,u.y))*mix(.5,1.,smoothstep(0.,.05,1.-u.y))*smoothstep(0.,.02,e.x);'+
'float grow=clamp((lead-wx)/.55,0.,1.);float soft=.035+px;float cut=.5+(1.-grow)*.55+(1.-edge)*.6;float ink=smoothstep(cut-soft,cut+soft,k)*step(.001,grow);'+
'float q=(front-wx)/.34;float m=smoothstep(0.,1.,q+(k-.5)*.9);float full=smoothstep(.85,1.45,q);float pe=max(full,smoothstep(.1,.55,edge+(k-.5)*.5));float pa=max(m*pe,full);'+
'ink*=1.-smoothstep(.5,1.4,q);'+
'vec3 c=texture(ph,u).rgb;vec3 ic=vec3(.086,.227,.329);float al=ink+pa*(1.-ink);o=vec4(ic*ink+c*pa*(1.-ink),al);}';
function sh(t,s){var h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));return h}
function img(src){return new Promise(function(ok,no){var i=new Image();i.onload=function(){(i.decode?i.decode():Promise.resolve()).then(function(){ok(i)},function(){ok(i)})};i.onerror=no;i.src='assets/'+src+'.webp'})}
function up(i){var t=gl.createTexture(),T=gl.TEXTURE_2D;gl.bindTexture(T,t);gl.texImage2D(T,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.generateMipmap(T);gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(T,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(T,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function setup(){P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);var a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);['r','s','ph','ik','left','front','lead','px','ar'].forEach(function(n){L[n]=gl.getUniformLocation(P,n)});gl.uniform1i(L.ph,0);gl.uniform1i(L.ik,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
function load(i){var small=Math.min(innerWidth,innerHeight)<700;return Promise.all([img(names[i]+(small?'-ink-s':'-ink')),img(names[i])]).then(function(a){if(gl){tex[i]=[up(a[1]),up(a[0])];ready[i]=1}else flat(i,a[0],a[1]);if(!i)document.documentElement.classList.add('ready');kick()})}
function flat(i,ik,im){var w=900,h=Math.round(900/AR[i]),c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.drawImage(ik,0,0,w,h);var d=x.getImageData(0,0,w,h),a=d.data,n,e;for(n=0;n<a.length;n+=4){var X=(n/4)%w,Y=(n/4/w)|0;e=Math.min(1,X/90,(w-X)/90,Y/70);var k=(a[n]/255-.5-(1-e)*.55)/.08+.5;a[n]=22;a[n+1]=58;a[n+2]=84;a[n+3]=255*Math.min(1,Math.max(0,k))}x.putImageData(d,0,0);tex[i]=[im,c];ready[i]=1}
function places2(c){o2.setTransform(dpr,0,0,dpr,0,0);o2.clearRect(0,0,vw,W.clientHeight);for(var i=0;i<N;i++){if(!tex[i])continue;var x=(SX[i]-c)*H,w=AR[i]*H;if(x>vw||x+w<0)continue;o2.globalAlpha=1;o2.drawImage(tex[i][1],x,0,w,H);var fr=f+(vw/H<1.5?.3:-.04)-.4*(1-smooth(START,START+.6,f))+(i===N-1?.94:.58)*smooth(STOP[i]-.75,STOP[i],f),n,B=8;for(n=0;n<B;n++){var cut=Math.min(AR[i],fr-SX[i]-.3*n/B);if(cut<=0)break;o2.globalAlpha=n===B-1?1:.3;var s=cut/AR[i];o2.drawImage(tex[i][0],0,0,tex[i][0].naturalWidth*s,tex[i][0].naturalHeight,x,0,w*s,H)}}o2.globalAlpha=1}
function cam(){var t=Math.min(1,Math.max(0,(f-START)/(STOP[0]-START))),s=vw/H,wide=s>1.9,a=wide?.16:.3,b=wide?.76:.62;return Math.max(Math.min(f-s*(a+(b-a)*t),LASTX+(wide?.07:.02)-s),0)}
function places(c){gl.viewport(0,0,gc.width,gc.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 for(var i=0;i<N;i++){if(!tex[i])continue;var x=(SX[i]-c)*H;if(x>vw||x+AR[i]*H<0)continue;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex[i][0]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[i][1]);gl.uniform4f(L.r,Math.round(x*dpr)/dpr,0,AR[i]*H,H);gl.uniform2f(L.s,vw,gc.height/dpr);gl.uniform1f(L.ar,AR[i]);gl.uniform1f(L.left,SX[i]);gl.uniform1f(L.front,f+(vw/H<1.5?.3:-.04)-.4*(1-smooth(START,START+.6,f))+(i===N-1?.94:.58)*smooth(STOP[i]-.75,STOP[i],f));gl.uniform1f(L.lead,f+1.95);gl.uniform1f(L.px,Math.max(0,.03*(1200/(H*dpr)-1)));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 o2.clearRect(0,0,out.width,out.height);o2.drawImage(gc,0,0)}
/* ---------- the fox: traced from the logo. a paw on the ground stays where it was put; the legs bend to reach it ---------- */
// hip, middle joint, ankle as drawn in the logo; r0 = paw when standing, rn = paw when running, d = lower the far hind paw to the line
var LEG={hn:{h:[860,520],m:[752,735],a:[765,850],g:0,s:-1,n:62,y:0},hf:{h:[1045,520],m:[1022,730],a:[1065,806],g:1,s:-1,n:-38,y:12},fa:{h:[1460,560],m:[1425,760],a:[1405,850],g:1,s:1,n:45,y:0},fb:{h:[1460,560],m:[1508,770],a:[1535,850],g:0,s:1,n:-72,y:0}};
var NAMES=['hn','hf','fa','fb'],lift=0,settled=1,kk=0,vv=0;
NAMES.forEach(function(n){var l=LEG[n];l.L1=Math.hypot(l.m[0]-l.h[0],l.m[1]-l.h[1]);l.L2=Math.hypot(l.a[0]-l.m[0],l.a[1]-l.m[1]);l.A1=Math.atan2(l.m[1]-l.h[1],l.m[0]-l.h[0]);l.A2=Math.atan2(l.a[1]-l.m[1],l.a[0]-l.m[0]);l.x=0;l.up=0;l.rx=l.ry=0;l.dy=0;l.sw=0;l.fx=0;l.fy=0;l.d1=l.d2=0});
function rot(p,cx,cy,a){var c=Math.cos(a),s=Math.sin(a),x=p[0]-cx,y=p[1]-cy;p[0]=cx+x*c-y*s;p[1]=cy+x*s+y*c}
// ds = ground covered this frame, in the fox's own units and direction; rate = steps per second
function gait(dt,ds,speed){
 var run=speed>.01,z=Math.min(1,dt*9);kk+=(Math.min(1,speed/.5)-kk)*z;vv+=((dt>0?ds/dt:0)-vv)*Math.min(1,dt*14);var k=kk,rate=2.1+.95*k,duty=.5-.13*k,vel=vv,all=1;ph=(ph+rate*dt)%1;
 NAMES.forEach(function(n){var l=LEG[n],c=(ph+(l.g?.5:0))%1,home=l.n*k,hy=l.y*k;
  if(!l.sw)l.x-=ds;
  var far=Math.abs(l.x-home)>3||Math.abs(l.dy-hy)>2;
  if(c>=duty){if(!l.sw&&(run||far)){l.sw=1;l.fx=l.x;l.fy=l.dy;l.c0=c}
   if(l.sw){var t=Math.min(1,(c-l.c0)/(1-l.c0)),land=home+vel*duty/rate/2,e=(t+t*t*(3-2*t))/2;l.x=l.fx+(land-l.fx)*e;l.dy=l.fy+(hy-l.fy)*e;l.up=Math.pow(Math.sin(Math.PI*t),2)*(30+(l.s<0?60:48)*k)}}
  else if(l.sw){l.sw=0;l.up=0;l.x=home+vel*duty/rate/2;l.dy=hy}
  if(l.sw||far)all=0});
 var want=k*(8-12*Math.cos(4*Math.PI*(ph-duty/2)));lift+=(want-lift)*Math.min(1,dt*22);amp+=((run?k:0)-amp)*Math.min(1,dt*7);
 settled=!run&&all&&k<.03;if(settled){NAMES.forEach(function(n){var l=LEG[n];l.x=l.dy=l.up=0});if(Math.abs(lift)<.3&&amp<.01){lift=amp=0}else settled=0}
 pose()}
// two-joint reach that never locks straight: past 90% of its length the knee eases and the last bit is taken up along the whole leg
function reach(l,tx,ty){var R=Math.hypot(tx,ty),M=l.L1+l.L2,s=M*.9,d=M*.1,Q=R>s?s+d*(1-Math.exp(-(R-s)/d))*.98:R,b=Math.acos(Math.max(-1,Math.min(1,(l.L1*l.L1+Q*Q-l.L2*l.L2)/(2*l.L1*Q)))),T=Math.atan2(ty,tx),a1=T-l.s*b,mx=Math.cos(a1)*l.L1,my=Math.sin(a1)*l.L1;
 return [a1,Math.atan2(Math.sin(T)*Q-my,Math.cos(T)*Q-mx),(R-Q)*Math.cos(T),(R-Q)*Math.sin(T)]}
NAMES.forEach(function(n){var l=LEG[n];l.rest=reach(l,l.a[0]-l.h[0],l.a[1]-l.h[1])});
function pose(){NAMES.forEach(function(n){var l=LEG[n],hy=l.h[1]+lift,o=reach(l,l.a[0]+l.x-l.h[0],l.a[1]+l.dy-l.up-hy);l.d1=wrap(o[0]-l.rest[0]);l.d2=wrap(o[1]-l.rest[1]);
  var q=[l.a[0],l.a[1]];l.rx=l.ry=0;rot(q,l.m[0],l.m[1],l.d2-l.d1);rot(q,l.h[0],l.h[1],l.d1);l.rx=l.a[0]+l.x-q[0];l.ry=l.a[1]+l.dy-l.up-q[1]-lift;l.slip=Math.hypot(l.rx,l.ry)})}
function wrap(a){while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a}
function leg(n){var l=LEG[n],d1=wrap(l.d1),d2=wrap(l.d2)-d1,foot=-d1-d2+(l.s<0?.5:.45)*l.up/90;
 return function(p){var y=p[1],wf=smooth(l.a[1]-28,l.a[1]+10,y),w=smooth(l.m[1]-45,l.m[1]+45,y),u=smooth(l.h[1]+30,l.h[1]+110,y);if(wf)rot(p,l.a[0],l.a[1],foot*wf);if(w)rot(p,l.m[0],l.m[1],d2*w);if(u)rot(p,l.h[0],l.h[1],d1*u);var z=Math.min(1,Math.max(0,(y-l.h[1]-40)/(l.a[1]-l.h[1]-40)));p[0]+=l.rx*z;p[1]+=lift+l.ry*z}}
function bend(p){var x=p[0],y=p[1],k,s=4*Math.PI*ph;if(x<840&&y<480){k=smooth(840,300,x);rot(p,830,370,(Math.sin(s-k*1.3)*.1+.08)*amp*k)}else if(x>1380&&y<520){k=smooth(1380,1620,x);rot(p,1450,400,(Math.sin(s+.6)*.03+.05)*amp*k)}p[1]+=lift}
function trace(list,fn){var q=[0,0];list.forEach(function(p){for(var i=0;i<p.length;i+=2){q[0]=p[i];q[1]=p[i+1];fn(q);i?fx.lineTo(q[0],q[1]):fx.moveTo(q[0],q[1])}fx.closePath()})}
function draw(list,fn){fx.beginPath();trace(list,fn)}
function unit(){return H*(vw<700?.31:.27)/F.h}
function fox(c){var S=unit(),pad=60,ch=(F.h+pad)*S;if(fc._s!==S){fc._s=S;fc.width=Math.ceil((F.w+2*pad)*S*dpr);fc.height=Math.ceil(ch*dpr);fc.style.width=fc.width/dpr+'px';fc.style.height=fc.height/dpr+'px'}
 fx.setTransform(1,0,0,1,0,0);fx.clearRect(0,0,fc.width,fc.height);var K=S*dpr;fx.setTransform(K*face,0,0,K,fc.width/2-1050*K*face,pad*K);
 var P={};NAMES.forEach(function(n){P[n]=leg(n)});
 // a paper edge all round, so the fox reads against busy strokes
 fx.beginPath();trace(F.sil,bend);NAMES.forEach(function(n){trace(F[n].slice(0,1),P[n])});fx.strokeStyle=fx.fillStyle='#f2ede4';fx.lineJoin='round';fx.lineWidth=46;fx.stroke();
 fx.fillStyle='#14688f';['hf','fb'].forEach(function(n){draw(F[n],P[n]);fx.fill('evenodd')});
 fx.fillStyle='#f2ede4';draw(F.sil,bend);fx.fill();fx.fillStyle='#1f7fa8';['hn','fa'].forEach(function(n){draw(F[n],P[n]);fx.fill('evenodd')});draw(F.body,bend);fx.fill('evenodd');
 fc.style.visibility=ready[0]||!poster.naturalWidth?'':'hidden';fc.style.transform='translate3d('+((f-c)*H-fc.width/dpr/2)+'px,'+(H+1-ch+(F.h-893)*S)+'px,0)'}
/* ---------- moving ---------- */
function paint(){var c=cam();if(gl)places(c);else places2(c);fox(c);$('done').style.transform='scaleX('+Math.min(1,(f-c)*H/vw)+')';
 var at=-1;STOP.forEach(function(s,i){if(f>=SX[i]+.1)at=i});[].forEach.call($('stops').children,function(l,i){l.className=i===at?'on':''});$('go').textContent=goal>=END-.01?'Start again':'Follow the fox'}
function step(dt){var d=goal-f,max=drag?1.5:Math.abs(d)>2?1.3:.55,w=Math.sign(d)*Math.min(max,Math.sqrt(1.5*Math.abs(d)));
 if(calm){f=goal;v=0;settled=1;return}
 v+=Math.max(-1.9*dt,Math.min(1.9*dt,w-v));var s=v*dt;if(Math.abs(d)<.004&&Math.abs(v)<.12||d&&Math.abs(s)>=Math.abs(d)&&s*d>0&&Math.abs(v)<.2){s=d;v=0}f+=s;if(Math.abs(v)>.02)face=v>0?1:-1;
 gait(dt,Math.abs(s)*H/(unit()*1),Math.abs(v))}
function tick(t){var dt=Math.min(.05,(t-last)/1000||.016);last=t;step(dt);paint();raf=(f!==goal||v||!settled||drag)?requestAnimationFrame(tick):0}
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function size(){vw=W.clientWidth;H=W.clientHeight-15;dpr=Math.min(2,devicePixelRatio||1);out.style.height=W.clientHeight+'px';gc.width=out.width=Math.round(vw*dpr);gc.height=out.height=Math.round(W.clientHeight*dpr);fc._s=0;kick()}
function to(x){auto=1;goal=Math.min(END,Math.max(START,x));kick()}
function next(){for(var i=0;i<N;i++)if(goal<STOP[i]-.05)return to(STOP[i]);to(START)}
$('go').onclick=next;[].forEach.call($('stops').children,function(l,i){l.firstChild.onclick=function(){to(STOP[i])}});
W.addEventListener('pointerdown',function(e){drag={x:e.clientX,m:0};auto=1;W.setPointerCapture(e.pointerId)});
W.addEventListener('pointermove',function(e){if(!drag)return;if(Math.abs(e.clientX-drag.x)>5)drag.m=1;if(drag.m){goal=Math.min(END,Math.max(START,cam()+e.clientX/H));kick()}});
['pointerup','pointercancel'].forEach(function(n){W.addEventListener(n,function(e){if(drag&&!drag.m&&n==='pointerup')to(cam()+e.clientX/H);drag=null})});
if(gl)setup();size();new ResizeObserver(size).observe(W);
load(0).then(function(){if(!calm)setTimeout(function(){if(!auto&&goal===START)to(STOP[0])},900);return Promise.all([load(1),load(2)])}).catch(function(){});
W.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowRight')next1(1);else if(k==='ArrowLeft')next1(-1);else if(k==='Home')to(START);else if(k==='End')to(END);else return;e.preventDefault()});
function next1(d){var P=[START].concat(STOP),i=0,b=9;P.forEach(function(s,n){if(Math.abs(s-goal)<b){b=Math.abs(s-goal);i=n}});to(P[Math.min(N,Math.max(0,i+d))])}
/* ---------- the rest of the page ---------- */
var nav=$('nav'),bg=document.querySelector('.burger');function menu(o){nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu'}bg.onclick=function(){menu(!nav.classList.contains('open'))};addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));function pick(t,fo){tabs.forEach(function(b){var on=b===t,p=$(b.getAttribute('aria-controls'));b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;p.hidden=!on;if(on)[].forEach.call(p.querySelectorAll('img[data-src]'),function(m){m.src=m.dataset.src;m.removeAttribute('data-src')})});if(fo)t.focus()}
tabs.forEach(function(t,i){t.onclick=function(){pick(t)};t.onkeydown=function(e){var d=/Right|Down/.test(e.key)?1:/Left|Up/.test(e.key)?-1:0;if(d&&/^Arrow/.test(e.key)){e.preventDefault();pick(tabs[(i+d+tabs.length)%tabs.length],1)}}});
[].forEach.call(nav.children,function(a){a.addEventListener('click',function(){var k={Commercial:'restaurants',Residential:'exteriors',Hardscapes:'hardscapes'}[a.textContent];if(k)pick($('t-'+k));menu(false)})});
var lb=$('lb'),li=lb.querySelector('img'),set=[],at=0;function show(i){at=(i+set.length)%set.length;li.src=set[at].src;li.alt=set[at].alt}
[].forEach.call(document.querySelectorAll('.ph'),function(b){b.onclick=function(){set=[].slice.call(b.parentNode.querySelectorAll('img'));show(set.indexOf(b.firstChild));lb.showModal()}});$('x').onclick=function(){lb.close()};$('pv').onclick=function(){show(at-1)};$('nx').onclick=function(){show(at+1)};lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});
var g=$('glass'),gx=64,gy=56;function look(x,y){gx=Math.min(96,Math.max(4,x));gy=Math.min(94,Math.max(6,y));g.style.setProperty('--x',gx+'%');g.style.setProperty('--y',gy+'%');g.setAttribute('aria-valuenow',Math.round(gx))}
function at2(e){var b=g.getBoundingClientRect();look((e.clientX-b.left)/b.width*100,(e.clientY-b.top)/b.height*100)}g.addEventListener('pointermove',at2);g.addEventListener('pointerdown',at2);g.addEventListener('keydown',function(e){var k={ArrowLeft:[-6,0],ArrowRight:[6,0],ArrowUp:[0,-6],ArrowDown:[0,6]}[e.key];if(k){e.preventDefault();look(gx+k[0],gy+k[1])}});
$('form').addEventListener('submit',function(e){e.preventDefault();$('note').textContent='This is a design preview. Please contact Christopher Fox Builders at (828) 278-4548.'});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-page]');if(!a)return;e.preventDefault();var t=$('toast')||document.createElement('div');t.id='toast';t.setAttribute('role','status');t.textContent=a.dataset.page+' stays as it is on their current site. This is a design preview.';document.body.appendChild(t);clearTimeout(t._t);t._t=setTimeout(function(){t.remove()},3500)});
window.__fox={set:function(x){auto=1;f=goal=x;v=0;amp=lift=kk=vv=0;face=1;NAMES.forEach(function(n){var l=LEG[n];l.x=l.dy=l.up=l.sw=0});pose();kick()},goal:function(x){goal=x},step:function(dt){cancelAnimationFrame(raf);raf=0;step(dt);paint();return {f:f,v:v,settled:settled,paws:NAMES.map(function(n){var l=LEG[n];return [n,l.sw,(f*H/unit()+l.x+l.a[0]),l.up,l.slip,l.d1,l.d2]})}},get f(){return f},STOP:STOP,START:START,ok:function(){return ready[0]+ready[1]+ready[2]}};
})();
