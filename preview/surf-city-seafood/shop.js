(function(){
"use strict";
var D=document,$=function(i){return D.getElementById(i)},root=D.documentElement;
var stage=$("stage"),room=$("room"),cv=$("light"),hang=$("hang"),sign=$("sign"),btn=$("lights"),hint=$("hint");
var calm=matchMedia("(prefers-reduced-motion:reduce)");
/* menu */
var bg=D.querySelector(".burger"),menu=$("menu");
bg.onclick=function(){var o=menu.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
menu.addEventListener("click",function(){menu.classList.remove("open");bg.setAttribute("aria-expanded",false)});

/* the room, measured from the photo: camera height is 1 unit */
var W=2000,H=1500,F=722,M=[.85392,0,-.5204,.06112,.99308,.1003,.5168,-.11745,.84801],SZ=3.1;
function ray(u,v){var a=(u-1000)/F,b=(v-750)/F;return[M[0]*a+M[1]*b+M[2],M[3]*a+M[4]*b+M[5],M[6]*a+M[7]*b+M[8]]}
function at(u,v){var r=ray(u,v),k=SZ/r[2];return[r[0]*k,r[1]*k,SZ]}
function ground(u,v){var r=ray(u,v);return[r[0]/r[1],r[2]/r[1]]}

var w=0,h=0,sc=1,ox=0,oy=0,tall=false,R=118;           /* photo px -> stage px: x*sc+ox */
var edge=0,h1=D.querySelector("h1");
function textEdge(){var r=D.createRange();r.selectNodeContents(h1);return r.getBoundingClientRect().right-stage.getBoundingClientRect().left+14}
var pos={x:1120,y:430},aim={x:1120,y:430},vel={x:0,y:0},ang=0,av=0,lift=0;
var on=0,lit=0,litTo=0,drops=[],swell=0,moved=false;
function home(){return tall?{x:Math.min(880,(w-ox)/sc-R*1.95),y:430}:{x:1130,y:w/h>1.9?560:470}}
function bounds(){var p=R*1.05;return{x0:tall?Math.max(0,-ox/sc)+p:(edge-ox)/sc+p,x1:Math.min(W,(w-ox)/sc)-p,y0:Math.max((-oy+(tall?150:70))/sc+p,0),y1:640}}
function keep(p){var b=bounds();p.x=Math.min(b.x1,Math.max(b.x0,p.x));p.y=Math.max(Math.min(b.y0,b.y1),Math.min(b.y1,p.y));return p}
function layout(){
  w=stage.clientWidth;h=stage.clientHeight;tall=w<h;
  if(tall){sc=Math.max(w/1180,Math.min(w/930,(h*.86)/H));ox=-Math.min(40*sc,W*sc-w);oy=h-H*sc;R=Math.min(142,Math.max(50/sc,100));SZ=4.2}
  else{sc=Math.max(w/W,h/H);ox=(w-W*sc)*.5;oy=(h-H*sc)*.8;R=122;SZ=3.1}
  edge=textEdge();
  room.style.width=W*sc+"px";room.style.height=H*sc+"px";room.style.transform="translate("+ox+"px,"+oy+"px)";
  hang.style.setProperty("--d",2*R*sc*1.12+"px");
  if(!moved){aim=home();keep(aim);pos={x:aim.x,y:aim.y}}else keep(aim);
  size();wake();
}

/* floor test for touches */
var fm=null,fw=200,fh=150;
function onFloor(u,v){if(!fm)return v>1120;var x=u/W*fw|0,y=v/H*fh|0;return x>=0&&y>=0&&x<fw&&y<fh&&fm[(y*fw+x)*4]>128}
function drop(u,v,a){if(calm.matches)return;var g=ground(u,v);drops.push({x:g[0],z:g[1],t:now(),a:a});if(drops.length>8)drops.shift();swell=Math.min(1,swell+a*.5);wake()}
function now(){return performance.now()/1000}

/* drawing */
var gl,pr,U={},q=1,slow=0,ready=false;
var VS="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
var FS=["precision highp float;",
"uniform sampler2D photo,label,floorM,neon,wet;uniform vec2 res,off;uniform float k,T,on,lit,swell,rad,tall;uniform vec3 sgn,lamp;uniform vec4 dr[8];",
"const mat3 M=mat3(.85392,.06112,.5168,0.,.99308,-.11745,-.5204,.1003,.84801);",
"vec3 ray(vec2 u){return M*vec3((u-vec2(1000.,750.))/722.,1.);}",
"vec3 lin(vec3 c){return c*c*(.25+.75*c);}",
"vec3 enc(vec3 c){return pow(max(c,0.),vec3(.4546));}",
"vec3 tone(vec3 c){return c/(1.+max(c-.55,0.)*.55);}",
"void main(){",
" vec2 s=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);vec2 u=(s-off)/k;vec2 uv=u/vec2(2000.,1500.);",
" vec2 cu=clamp(uv,0.,1.);vec2 fg=texture2D(floorM,cu).rg;float fl=fg.r;float L=floor(texture2D(label,cu).r*12.75+.5);",
" vec3 d=ray(u);vec3 N;float K;vec3 P;",
" if(fl>.5||L<1.5){N=vec3(0.,-1.,0.);K=-1.;}",
" else if(L<2.5){N=vec3(0.,1.,0.);K=-3.15;}",
" else if(L<3.5){N=vec3(1.,0.,0.);K=-4.25;}",
" else if(L<4.5){N=vec3(-1.,0.,0.);K=-.384;}",
" else if(L<5.5){N=vec3(0.,0.,-1.);K=-7.78;}",
" else if(L<6.5){N=vec3(.1243,0.,-.9922);K=-.9061;}",
" else if(L<7.5){N=vec3(.9825,0.,.1864);K=-2.0706;}",
" else if(L<8.5){N=vec3(.0615,0.,-.9981);K=-1.4323;}",
" else if(L<9.5){N=vec3(.9976,0.,-.0695);K=-1.4693;}",
" else if(L<11.5){N=vec3(-.4392,0.,-.8984);K=-3.3537;}",
" else {N=vec3(0.,-1.,0.);K=-.26;}",
" float dn=dot(d,N);P=d*(K/(abs(dn)<.0001?-.0001:dn));",
" vec2 g=vec2(0.);",
" if(fl>.02){",
"  vec2 f=P.xz;float far=1./(1.+f.y*f.y*.12);",
"  for(int i=0;i<8;i++){vec4 a=dr[i];float age=T-a.z;if(a.w<=0.||age<0.||age>4.5)continue;",
"   vec2 e=f-a.xy;float r=length(e)+.0001,c=age*.62;float b=(r-c)/(.14+.07*age);",
"   g+=e/r*a.w*exp(-b*b)*exp(-age*.95)*cos((r-c)*34.)*smoothstep(0.,.05,r);}",
"  g*=.34;",
"  g+=swell*.02*vec2(cos(f.x*9.+f.y*5.+T*1.7)+.6*cos(f.x*-4.+f.y*13.-T*1.3),cos(f.y*11.-f.x*6.+T*1.5)+.6*sin(f.y*6.+f.x*12.+T*1.1));",
"  g*=far*fl;}",
" vec2 u2=cu+g*vec2(.05,.07);if(texture2D(floorM,u2).r<.9)u2=cu;",
" vec3 raw=texture2D(photo,u2).rgb;vec3 day=raw;",
" vec3 a=lin(raw);float lo=min(raw.r,min(raw.g,raw.b));",
" if(fl>.5){a=mix(a,lin(texture2D(wet,u2).rgb),texture2D(floorM,u2).g);}",
" else if(L>1.5&&L<2.5)a*=1.-.8*smoothstep(.6,.9,lo);",
" else if(L>2.5&&L<3.5&&u.y<480.)a*=1.-.75*smoothstep(.88,.97,lo);",
" vec3 S=lamp-P;float r2=dot(S,S);float nl=dot(N,S)/sqrt(r2);nl=max(0.,nl*.72+.28);",
" float at=nl/(.2+.62*r2+.1*r2*r2);if(fl>.5)at*=.62;else if(L>3.5&&L<4.5)at*=.66;else if(L>5.5&&L<7.5)at*=L<6.5?2.7:1.5;",
" vec3 warm=vec3(1.,.77,.43);",
" vec3 c=a*(vec3(.022,.036,.062)+on*3.3*at*warm);",
/* the sign mirrored in the floor */
" if(fl>.02){vec3 V=normalize(d);vec3 acc=vec3(0.);float gw=0.;",
"  for(int i=0;i<5;i++){float j=(float(i)-2.)*.5;float wt=i==2?.44:.14;vec3 n=normalize(vec3(g.x*1.15,-1.,g.y*1.15+j*.0035));vec3 Rf=reflect(V,n);",
"   float t=(sgn.z-P.z)/Rf.z;if(t>0.){vec2 h=(P+Rf*t).xy-sgn.xy;vec2 q=h/rad;float m=dot(q,q);",
"    vec2 st=q*.5+.5;if(m<1.)acc+=wt*lin(texture2D(neon,st).rgb)*smoothstep(1.,.86,m);gw+=wt*(exp(-m*.33)*.8+.25/(1.+m*.12));}}",
"  float fr=.5+.5*pow(1.-abs(V.y),3.);",
"  c+=fl*on*(1.-lit)*(acc*3.4*fr+gw*.17*vec3(1.,.66,.2));",
"  float sp=g.x*.8-g.y*.9;c+=fl*(1.-lit)*on*max(sp,0.)*at*vec3(.5,.75,.7)*1.1;",
"  day*=1.+sp*.35*fl;}",
/* glow in the air round the sign */
" vec2 q0=(d*(sgn.z/d.z)).xy-sgn.xy;float m0=dot(q0,q0)/(rad*rad);if(d.z>0.)c+=on*(1.-lit)*vec3(1.,.66,.2)*(.2*exp(-m0*.5)+.03/(1.+m0*.25));",
" vec3 o=mix(enc(tone(c)),day,lit);",
" o*=mix(1.,smoothstep(0.,.09,uv.y),tall);",
" gl_FragColor=vec4(o,1.);}"].join("\n");
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x}
function tex(i,im,f,mip){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:f);if(mip)gl.generateMipmap(gl.TEXTURE_2D)}
function load(s){return new Promise(function(y,n){var i=new Image();i.onload=function(){y(i)};i.onerror=n;i.src=s})}
function whole(i){return i.complete&&i.naturalWidth?Promise.resolve(i):new Promise(function(y,n){i.addEventListener("load",function(){y(i)});i.addEventListener("error",n)})}
function size(full){if(!gl)return;var d=Math.min(devicePixelRatio||1,1.6)*(full===true?1:q);cv.width=Math.round(w*d);cv.height=Math.round(h*d);gl.viewport(0,0,cv.width,cv.height)}
var tx;
function setup(im){
  tx=im;gl=cv.getContext("webgl",{alpha:false,antialias:false,powerPreference:"high-performance"});if(!gl)throw new Error("no webgl");
  pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
  var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  var l=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  ["photo","label","floorM","neon","wet","res","off","k","T","on","lit","swell","rad","tall","sgn","lamp","dr"].forEach(function(n){U[n]=gl.getUniformLocation(pr,n)});
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
  tex(0,im[0],gl.LINEAR);tex(1,im[1],gl.NEAREST);tex(2,im[2],gl.LINEAR);tex(3,im[3],gl.LINEAR,true);tex(4,im[4],gl.LINEAR);gl.uniform1i(U.wet,4);
  gl.uniform1i(U.photo,0);gl.uniform1i(U.label,1);gl.uniform1i(U.floorM,2);gl.uniform1i(U.neon,3);size();
}
var dbuf=new Float32Array(32),t0=now();
function spot(){var a=ang+0,x=pos.x-Math.sin(a)*700,y=pos.y-lift;return{x:x,y:y,a:a}}
function paint(t){
  var s=spot(),px=s.x*sc+ox,py=s.y*sc+oy;
  hang.style.transform="translate("+px.toFixed(2)+"px,"+py.toFixed(2)+"px) rotate("+s.a.toFixed(4)+"rad)";
  hang.style.setProperty("--on",(on*(1-lit*.6)).toFixed(3));
  if(!ready)return;
  var z=cv.width/w,p=at(s.x,s.y),e=at(s.x+R,s.y),c0=at(1130,470),c1=at(1130+R,470),rr=Math.min(Math.hypot(e[0]-p[0],e[1]-p[1]),1.3*Math.hypot(c1[0]-c0[0],c1[1]-c0[1]))*1.12;
  gl.uniform2f(U.res,cv.width,cv.height);gl.uniform2f(U.off,ox*z,oy*z);gl.uniform1f(U.k,sc*z);gl.uniform1f(U.T,t-t0);
  gl.uniform1f(U.on,on);gl.uniform1f(U.lit,lit);gl.uniform1f(U.swell,swell);gl.uniform1f(U.rad,rr);gl.uniform1f(U.tall,tall?1:0);
  gl.uniform3f(U.sgn,p[0],p[1],p[2]);
  var f=1.25/SZ;gl.uniform3f(U.lamp,(c0[0]+(p[0]-c0[0])*(tall?1:1.7))*f-.62,p[1]*f,p[2]*f);
  for(var i=0;i<8;i++){var d=drops[i];dbuf[i*4]=d?d.x:0;dbuf[i*4+1]=d?d.z:0;dbuf[i*4+2]=d?d.t-t0:0;dbuf[i*4+3]=d?d.a:0}
  gl.uniform4fv(U.dr,dbuf);gl.drawArrays(gl.TRIANGLES,0,3);
}

/* the sign comes on once, in two soft steps */
var start=0,KEY=[[0,0],[.35,0],[.6,.4],[.95,.12],[1.5,1]];
function strike(t){if(calm.matches)return 1;var a=t-start;for(var i=1;i<KEY.length;i++)if(a<KEY[i][0]){var p=KEY[i-1],n=KEY[i],k=(a-p[0])/(n[0]-p[0]);return p[1]+(n[1]-p[1])*k*k*(3-2*k)}return 1}
var run=false,last=0,firstDrop=false,grab=null;
function wake(){if(!run){run=true;if(q<1)size();last=now();requestAnimationFrame(tick)}}
function tick(){
  var t=now(),raw=t-last,dt=Math.min(.04,raw);last=t;
  on=start?strike(t):0;
  if(start&&on===1&&!firstDrop){firstDrop=true;if(!moved)drop(tall?620:1010,tall?1290:1215,.9)}
  if(calm.matches){pos.x=aim.x;pos.y=aim.y;ang=0;lit=litTo;lift=lit*1400;swell=0;drops=[]}
  else{
    for(var i=0;i<2;i++){var s=dt/2,ax=(aim.x-pos.x)*70-vel.x*13,ay=(aim.y-pos.y)*70-vel.y*13;vel.x+=ax*s;vel.y+=ay*s;pos.x+=vel.x*s;pos.y+=vel.y*s;
      av+=(-ang*26-av*2.1-ax*.00042*(1))*s;ang+=av*s;ang=Math.max(-.16,Math.min(.16,ang))}
    lit+=(litTo-lit)*Math.min(1,dt*5);if(Math.abs(litTo-lit)<.004)lit=litTo;
    var up=litTo*1100;lift+=(up-lift)*Math.min(1,dt*(litTo?3.2:4.2));if(Math.abs(up-lift)<.5)lift=up;
    swell*=Math.exp(-dt*.75);if(swell<.01)swell=0;
    drops=drops.filter(function(d){return t-d.t<4.5});
  }
  paint(t);
  /* slower computers get a smaller canvas, never a stuck page */
  if(ready&&raw>.045&&raw<1){if(++slow>5&&q>.3){q*=.72;slow=0;size()}}else if(slow>0)slow-=.25;
  var still=start&&on===1&&!grab&&lit===litTo&&Math.abs(lift-litTo*1100)<1&&!drops.length&&!swell&&Math.abs(ang)+Math.abs(av)<.002&&Math.hypot(aim.x-pos.x,aim.y-pos.y)+Math.hypot(vel.x,vel.y)<.6;
  if(D.hidden||still||calm.matches&&start){run=false;if(still){ang=0;if(q<1)size(true);paint(t)}return}
  requestAnimationFrame(tick);
}
D.addEventListener("visibilitychange",function(){if(!D.hidden)wake()});

function pt(e){var b=stage.getBoundingClientRect();return{x:(e.clientX-b.left-ox)/sc,y:(e.clientY-b.top-oy)/sc}}
function told(){hint.classList.add("gone")}
sign.addEventListener("pointerdown",function(e){if(e.button)return;var p=pt(e);grab={x:aim.x-p.x,y:aim.y-p.y};moved=true;try{sign.setPointerCapture(e.pointerId)}catch(x){}told();wake()});
sign.addEventListener("pointermove",function(e){if(!grab)return;var p=pt(e);aim.x=p.x+grab.x;aim.y=p.y+grab.y;keep(aim);wake()});
["pointerup","pointercancel","lostpointercapture"].forEach(function(n){sign.addEventListener(n,function(){grab=null;wake()})});
sign.addEventListener("keydown",function(e){var k={ArrowLeft:[-60,0],ArrowRight:[60,0],ArrowUp:[0,-40],ArrowDown:[0,40]}[e.key];if(!k)return;e.preventDefault();moved=true;aim.x+=k[0];aim.y+=k[1];keep(aim);told();wake()});
var lx=0,ly=0;
stage.addEventListener("pointerdown",function(e){if(sign.contains(e.target))return;var p=pt(e);if(onFloor(p.x,p.y)){drop(p.x,p.y,1);told()}});
stage.addEventListener("pointermove",function(e){if(grab||e.pointerType==="touch")return;var p=pt(e);if(Math.hypot(p.x-lx,p.y-ly)<70||!onFloor(p.x,p.y))return;lx=p.x;ly=p.y;drop(p.x,p.y,.38)});
btn.addEventListener("click",function(){litTo=litTo?0:1;btn.setAttribute("aria-pressed",!!litTo);root.classList.toggle("lit",!!litTo);sign.tabIndex=litTo?-1:0;told();wake()});
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){layout()});
if(calm.matches)hint.textContent="Drag the sign.";

addEventListener("resize",layout);layout();root.classList.add("go");
function begin(){if(!start){start=now();wake()}}
setTimeout(begin,1500);
Promise.all([whole(room),load("assets/label.png"),load("assets/floor.png"),load("assets/signtex.webp"),load("assets/wet.webp")]).then(function(im){
  var c=D.createElement("canvas");c.width=fw;c.height=fh;var x=c.getContext("2d");x.drawImage(im[2],0,0,fw,fh);fm=x.getImageData(0,0,fw,fh).data;
  cv.addEventListener("webglcontextlost",function(e){e.preventDefault();ready=false;root.classList.remove("drawn")});
  cv.addEventListener("webglcontextrestored",function(){setup(tx);ready=true;root.classList.add("drawn");wake()});
  setup(im);ready=true;paint(now());root.classList.add("drawn");
}).catch(function(e){gl=null;ready=false;window.__err=String(e);hint.textContent="Drag the sign."}).then(function(){begin();wake()});
window.__shop={s:function(){return{q:q,ready:ready,on:on,lit:lit,run:run,pos:pos,drops:drops.length,err:window.__err}},pt:function(x,y){return[x*sc+ox,y*sc+oy]}};
})();
