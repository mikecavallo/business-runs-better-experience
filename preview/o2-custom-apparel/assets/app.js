(function(){
var hero=document.getElementById('shirt'),cv=document.getElementById('gl'),vn=document.getElementById('vinyl'),inp=document.getElementById('word'),go=document.getElementById('go'),say=document.getElementById('say'),mail=document.getElementById('mail');
var red=matchMedia('(prefers-reduced-motion:reduce)').matches,gl,x2=vn.getContext('2d');
var N=function(s){return document.querySelector(s)};
// menu and form
var mb=N('.mb'),nav=N('nav');mb.onclick=function(){var o=nav.classList.toggle('on');mb.setAttribute('aria-expanded',o)};
nav.addEventListener('click',function(e){if(e.target.tagName=='A'){nav.classList.remove('on');mb.setAttribute('aria-expanded',false)}});
N('form').addEventListener('submit',function(e){e.preventDefault();N('#fm').textContent='This is a design preview. Please contact O2 Custom Apparel & More at o2customs4u@gmail.com.'});
function flat(){hero.classList.add('flat');gl=null}
try{gl=cv.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true})}catch(e){}
if(!gl||!gl.getExtension('EXT_color_buffer_float')){flat();return}
gl.getExtension('OES_texture_float_linear');
var V='#version 300 es\nin vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0,1);}',H='#version 300 es\nprecision highp float;in vec2 u;out vec4 o;';
var NO='float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}';
function pr(v,f){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(a){var s=gl.createShader(a[0]);gl.shaderSource(s,a[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);var U={},c=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<c;i++){var n=gl.getActiveUniform(p,i).name;U[n]=gl.getUniformLocation(p,n)}return{p:p,u:U}}
// the shirt itself: light on the folds, knit, collar. Drawn once per size.
var bake=pr(V,H+NO+`uniform vec2 R;uniform vec3 C;uniform float D;
float fold(vec2 q){vec2 w=vec2(fb(q*1.1+3.),fb(q*1.1+9.));float a=fb(q*vec2(1.5,.8)+w*1.5);float r=abs(fract(q.x*.55+q.y*.28+w.x*1.7)-.5)*2.;return a*.7+pow(r,3.)*.22*smoothstep(.35,.75,w.y);}
void main(){vec2 q=vec2(u.x,1.-u.y)*R/D;vec2 s=q/C.z;float e=.012;float a=fold(s),dx=fold(s+vec2(e,0))-a,dy=fold(s+vec2(0,e))-a;
vec3 nn=normalize(vec3(-dx*26.,-dy*26.,1.));float l=.62+.55*dot(nn,normalize(vec3(-.45,-.65,.8)))-.12;
vec2 k=q/vec2(3.2,3.6);float v=sin((k.x+abs(fract(k.y)-.5)*.9)*6.283)*.5+.5;float kn=mix(.86,1.08,v)*(.93+.14*h(floor(q*1.3)));
// collar
vec2 c=(q-C.xy)/C.z;float el=length(c*vec2(1.,1.35));float band=0.,ins=0.;float rr=.36,ww=.065;
ins=smoothstep(rr+.004,rr-.004,el);band=smoothstep(rr-.003,rr+.003,el)*smoothstep(rr+ww+.003,rr+ww-.003,el);
float ang=atan(c.y*1.35,c.x);float rib=.8+.28*sin(ang*230.);l*=mix(1.,rib*(1.-.35*abs((el-rr-ww*.5)/(ww*.5))),band);
l*=1.-.55*smoothstep(rr+ww+.05,rr+ww,el)*step(rr+ww,el);float st=smoothstep(.0035,.0,abs(el-rr-ww-.018))*step(.5,fract(ang*46.));l+=st*.16;
l*=mix(1.,.42,ins);o=vec4(l*kn*.62,max(band,ins),fb(s*9.)*.65+h(floor(q*.8))*.35,v);}`);
var dep=pr('#version 300 es\nin vec4 p;out float a;uniform vec2 S;void main(){gl_Position=vec4(p.xy/S*2.-1.,0,1);gl_PointSize=p.z;a=p.w;}','#version 300 es\nprecision highp float;in float a;out vec4 o;uniform sampler2D M;uniform vec2 S;uniform float K;void main(){vec2 d=gl_PointCoord*2.-1.;float r=dot(d,d);if(r>1.)discard;vec2 q=gl_FragCoord.xy/S;if(K>.5&&texture(M,vec2(q.x,1.-q.y)).r>.45)discard;o=vec4(a*(1.-r)*(1.-r),0,0,0);}');
var sim=pr(V,H+`uniform sampler2D T,M,B;uniform vec2 S;uniform float dt,K;void main(){vec2 e=1./S;vec4 c=texture(T,u);float m=K>.5?step(.45,texture(M,vec2(u.x,1.-u.y)).r):0.;
float a=(texture(T,u+vec2(e.x,0)).r+texture(T,u-vec2(e.x,0)).r+texture(T,u+vec2(0,e.y)).r+texture(T,u-vec2(0,e.y)).r)*.25;float g=texture(B,u).b;
float w=mix(c.r,a,clamp(dt*(1.5+7.*g),0.,.5));w*=mix(1.,.25,m*.5);float d=c.g+w*dt*1.55*max(0.,1.05-c.g)*(.55+.9*g);w*=exp(-dt*.62);o=vec4(min(w,2.2),min(d,1.),0,1);}`);
var shade=pr(V,H+`uniform sampler2D T,B;uniform float G;vec3 ramp(float x){vec3 a=vec3(.150,.170,.205),b=vec3(.36,.135,.08),c=vec3(.80,.40,.17),d=vec3(.965,.70,.40),e=vec3(1.,.90,.74);return x<.22?mix(a,b,x/.22):x<.5?mix(b,c,(x-.22)/.28):x<.8?mix(c,d,(x-.5)/.3):mix(d,e,(x-.8)/.2);}
void main(){vec4 b=texture(B,u),t=texture(T,u);float x=clamp(t.g*(1.12-.42*b.b)-.02,0.,1.);x=mix(x,x*x*(3.-2.*x),.45);vec3 c=ramp(x)*b.r*1.62;float w=clamp(t.r*.5,0.,1.);c*=1.-.28*w*(1.-x);c+=vec3(.10,.12,.14)*w*smoothstep(.62,.9,b.r*1.4)*(1.-x);o=vec4(pow(c,vec3(.94)),1);}`);
var quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var drops=gl.createBuffer();
function tex(w,h,f,i,t,l){var x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,i,w,h,0,f,t,null);[[10241,l],[10240,l],[10242,33071],[10243,33071]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])});var b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,36064,gl.TEXTURE_2D,x,0);return{t:x,b:b,w:w,h:h}}
var W,Hh,S,scale=Math.min(devicePixelRatio||1,1.6),A,B2,base,mask=gl.createTexture(),mc=document.createElement('canvas'),mx=mc.getContext('2d'),box,letters=[],dirty=true,raf=0,active=0,last=0,q=[],auto=null,peel=null,on=true,hold=false,ptr={x:0,y:0},prev=null,state='clean',seed=7;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function gs(){return(rnd()+rnd()+rnd()+rnd()-2)*.87}
function use(g,to){gl.useProgram(g.p);gl.bindFramebuffer(gl.FRAMEBUFFER,to?to.b:null);gl.viewport(0,0,to?to.w:cv.width,to?to.h:cv.height)}
function bind(g,n,t,i){gl.activeTexture(33984+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(g.u[n],i)}
function full(){gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(4,0,3)}
function area(){ // free cloth beside or above the card
 var c=document.querySelector('.card').getBoundingClientRect(),r=hero.getBoundingClientRect(),wide=getComputedStyle(hero).getPropertyValue('--wide').trim()=='1';
 return wide?{x:c.right-r.left+W*.02,y:0,w:W-(c.right-r.left)-W*.045,h:Hh}:{x:W*.05,y:0,w:W*.9,h:Hh}}
function layout(){
 var a=area(),w=(inp.value.trim()||'O2').toUpperCase(),two=w.indexOf(' ')>0&&w.length>6,L=two?[w.slice(0,w.indexOf(' ')),w.slice(w.indexOf(' ')+1)]:[w],fs=400;
 mc.width=Math.round(W*S);mc.height=Math.round(Hh*S);mx.setTransform(1,0,0,1,0,0);mx.font=fs+'px "Dela Gothic One"';
 var mw=Math.max.apply(0,L.map(function(l){return mx.measureText(l).width}));fs=Math.min(fs*a.w*.9/mw,a.h*(two?.27:.4),320);
 letters=[];var lh=fs*.98,cy=a.y+a.h*.6-(L.length-1)*lh/2;mx.setTransform(S,0,0,S,0,0);mx.fillStyle='#000';mx.fillRect(0,0,W,Hh);mx.fillStyle='#fff';mx.font=fs+'px "Dela Gothic One"';mx.textBaseline='middle';
 L.forEach(function(l,j){var tw=mx.measureText(l).width,x=a.x+(a.w-tw)/2;for(var i=0;i<l.length;i++){var cw=mx.measureText(l[i]).width;if(l[i]!=' '){mx.fillText(l[i],x,cy+j*lh);letters.push({c:l[i],x:x,y:cy+j*lh,w:cw,k:0,r:(rnd()-.5)*.5})}x+=cw}});
 box={x:a.x+a.w/2,y:cy+(L.length-1)*lh/2,w:Math.min(mw*fs/400,a.w),h:lh*L.length,fs:fs};
 gl.activeTexture(33984);gl.bindTexture(gl.TEXTURE_2D,mask);gl.pixelStorei(37440,0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mc);[[10241,9729],[10240,9729],[10242,33071],[10243,33071]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])});
}
function clear(){[A,B2].forEach(function(t){gl.bindFramebuffer(gl.FRAMEBUFFER,t.b);gl.clearColor(0,0,0,1);gl.clear(16384)})}
function size(){
 W=hero.querySelector('.cl').clientWidth;Hh=hero.querySelector('.cl').clientHeight;S=Math.min(1,1100/Math.max(W,Hh))*(scale<.8?.7:1);
 cv.width=Math.round(W*scale);cv.height=Math.round(Hh*scale);var d=Math.min(devicePixelRatio||1,2);vn.width=W*d;vn.height=Hh*d;x2.setTransform(d,0,0,d,0,0);
 [A,B2,base].forEach(function(t){if(t){gl.deleteTexture(t.t);gl.deleteFramebuffer(t.b)}});var w=Math.round(W*S),h=Math.round(Hh*S);
 A=tex(w,h,gl.RGBA,gl.RGBA16F,gl.HALF_FLOAT,9729);B2=tex(w,h,gl.RGBA,gl.RGBA16F,gl.HALF_FLOAT,9729);base=tex(cv.width,cv.height,gl.RGBA,gl.RGBA8,gl.UNSIGNED_BYTE,9729);
 layout();clear();use(bake,base);var a=area(),wide=a.w<W*.85;gl.uniform2f(bake.u.R,cv.width,cv.height);gl.uniform1f(bake.u.D,scale);gl.uniform3f(bake.u.C,a.x+a.w/2,-Hh*(wide?.10:.12),wide?Math.max(a.w*.62,Hh*.75):Math.max(W*.9,Hh*.8));full();
}
function spray(x,y,r,n,s){ // a puff: mist plus droplets
 q.push(x*S,(Hh-y)*S,r*2.1*S,.10*s);for(var i=0;i<n;i++){var d=rnd();q.push((x+gs()*r)*S,(Hh-y+gs()*r)*S,Math.max(1.6,(d>.96?r*.15:d>.7?r*.05:r*.024)*S*(1+rnd())),(.35+rnd()*.7)*s)}}
function flush(){if(!q.length)return;use(dep,A);gl.uniform2f(dep.u.S,A.w,A.h);gl.uniform1f(dep.u.K,on?1:0);bind(dep,'M',mask,0);gl.enable(3042);gl.blendFunc(1,1);gl.bindBuffer(gl.ARRAY_BUFFER,drops);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(q),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.drawArrays(0,0,q.length/4);gl.disable(3042);q=[]}
function step(dt){flush();use(sim,B2);gl.uniform2f(sim.u.S,A.w,A.h);gl.uniform1f(sim.u.dt,dt);gl.uniform1f(sim.u.K,on?1:0);bind(sim,'T',A.t,0);bind(sim,'M',mask,1);bind(sim,'B',base.t,2);full();var t=A;A=B2;B2=t}
function paint(){use(shade,null);bind(shade,'T',A.t,0);bind(shade,'B',base.t,1);full()}
// vinyl letters, peeled back along a fold line
function vinyl(){x2.clearRect(0,0,W,Hh);x2.font=box.fs+'px "Dela Gothic One"';x2.textBaseline='middle';var f=box.fs;
 letters.forEach(function(l){if(l.k>=1)return;var k=l.k,cx=l.x+l.w/2,cy=l.y,R=Math.hypot(l.w,f)*.62,a=-.7+l.r,ux=Math.cos(a),uy=Math.sin(a),d=-R+2*R*k;
  x2.save();if(k>0){x2.beginPath();half(cx+ux*d,cy+uy*d,ux,uy,1);x2.clip()}
  x2.shadowColor='rgba(0,0,0,.55)';x2.shadowBlur=f*.03;x2.shadowOffsetY=f*.012;var g=x2.createLinearGradient(0,cy-f*.5,0,cy+f*.5);g.addColorStop(0,'#2fd03a');g.addColorStop(1,'#0c9a1b');x2.fillStyle=g;x2.fillText(l.c,l.x,cy);x2.restore();
  if(k>0){x2.save();x2.beginPath();half(cx+ux*d,cy+uy*d,ux,uy,1);x2.clip();var m=2*((cx+ux*d)*ux+(cy+uy*d)*uy);x2.transform(1-2*ux*ux,-2*ux*uy,-2*ux*uy,1-2*uy*uy,m*ux,m*uy);x2.shadowColor='rgba(0,0,0,.5)';x2.shadowBlur=f*.06;x2.fillStyle='#d9f5d2';x2.beginPath();half(cx+ux*d,cy+uy*d,ux,uy,-1);x2.clip();x2.fillText(l.c,l.x,cy);x2.restore()}
 })}
function half(x,y,ux,uy,s){var b=4000,px=-uy,py=ux;x2.moveTo(x+px*b,y+py*b);x2.lineTo(x-px*b,y-py*b);x2.lineTo(x-px*b+ux*b*s,y-py*b+uy*b*s);x2.lineTo(x+px*b+ux*b*s,y+py*b+uy*b*s);x2.closePath()}
function rad(){return Math.max(34,box.fs*.30,box.w*.06)}
function plan(){var r=rad(),w=box.w*.5+box.fs*.12,h=box.h*.5+r*.33;return{r:r,w:w,h:h,rows:Math.max(2,Math.round(h*2/(r*1.05))),n:Math.round(Math.max(70,Math.min(430,Math.PI*w*h/(r*r)*6.4)))}}
function autoAt(t,P){ // two loose passes, row by row, inside an oval
 var z=(t*2%1)*P.rows,j=Math.floor(z),f=z-j;if((j+(t>=.5?1:0))%2)f=1-f;var y=((j+.5)/P.rows*2-1),x=Math.sqrt(Math.max(.12,1-y*y*.72));return[box.x+(f*2-1)*P.w*x+gs()*P.r*.45,box.y+y*P.h+gs()*P.r*.45]}
function fast(){var P=plan();for(var i=0;i<P.n;i++){var p=autoAt(i/P.n,P);spray(p[0],p[1],P.r,26,.8);if(i%5==4)step(.05)}for(i=0;i<70;i++)step(.05)}
function setState(s){state=s;go.textContent=s=='clean'?'Spray the bleach':s=='sprayed'?'Peel off the letters':s=='busy'?go.textContent:'Start a new shirt';hero.dataset.s=s;
 say.textContent=s=='clean'?'Press the shirt and move to spray, or use the button.':s=='sprayed'?'Now peel the letters off.':s=='done'?'That one’s yours. Try another name.':say.textContent}
function fresh(){on=true;auto=peel=null;q=[];layout();clear();active=0;setState('clean');wake()}
function doPeel(){if(!on)return;on=false;if(red){letters.forEach(function(l){l.k=1});peel=null;setState('done');wake();return}peel={t:0};setState('busy');wake()}
function doSpray(){if(red){fast();setState('sprayed');wake();return}var P=plan();auto={t:0,P:P,d:2.4*Math.max(.8,Math.min(1.6,P.n/150))};setState('busy');active=6;wake()}
function wake(){dirty=true;if(!raf){last=0;raf=requestAnimationFrame(tick)}}
var slow=0,fc=0;
function tick(now){raf=0;var dt=last?Math.min(.12,(now-last)/1000):.016;
 if(last&&fc<400){fc++;slow+=(now-last>48)?1:-.5;if(slow<0)slow=0;if(slow>7&&scale>.55&&!hold){scale=Math.max(.5,scale*.7);slow=0;var c0=cv.style;cv.width=Math.round(W*scale);cv.height=Math.round(Hh*scale);gl.deleteTexture(base.t);gl.deleteFramebuffer(base.b);base=tex(cv.width,cv.height,gl.RGBA,gl.RGBA8,gl.UNSIGNED_BYTE,9729);use(bake,base);var a=area(),wide=a.w<W*.85;gl.uniform2f(bake.u.R,cv.width,cv.height);gl.uniform1f(bake.u.D,scale);gl.uniform3f(bake.u.C,a.x+a.w/2,-Hh*(wide?.10:.12),wide?Math.max(a.w*.62,Hh*.75):Math.max(W*.9,Hh*.8));full()}}
 last=now;
 if(auto){var P=auto.P,g=dt/auto.d*P.n,n=Math.max(1,Math.round(g));for(var i=0;i<n;i++){auto.t+=dt/n/auto.d;if(auto.t<1){var p=autoAt(auto.t,P);spray(p[0],p[1],P.r,26,.8*g/n)}}if(auto.t>=1){var c=auto.then;auto=null;setState('sprayed');if(c)setTimeout(c,900)}active=6}
 if(hold){var r=rad(),dx=ptr.x-prev.x,dy=ptr.y-prev.y,m=Math.max(1,Math.min(12,Math.ceil(Math.hypot(dx,dy)/(r*.35))));for(i=1;i<=m;i++)spray(prev.x+dx*i/m,prev.y+dy*i/m,r,Math.round(30/Math.sqrt(m)),Math.min(1.3,dt/.016)*1.0/Math.sqrt(m));prev={x:ptr.x,y:ptr.y};active=6}
 if(active>0){step(dt);active-=dt}else flush();
 if(peel){peel.t+=dt;letters.forEach(function(l,i){var k=(peel.t-i*.11)/.62;l.k=k<=0?0:k>=1?1:k*k*(3-2*k)});if(letters.every(function(l){return l.k>=1})){peel=null;setState('done')}}
 paint();vinyl();dirty=false;if(active>0||auto||peel||hold)raf=requestAnimationFrame(tick)}
var cl=hero.querySelector('.cl');
function at(e){var r=cl.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
cl.addEventListener('pointerdown',function(e){if(e.button)return;touched=true;if(auto){auto=null;setState('sprayed')}hold=true;ptr=at(e);prev=at(e);try{cl.setPointerCapture(e.pointerId)}catch(x){}wake()});
cl.addEventListener('pointermove',function(e){if(hold)ptr=at(e)});
var t0=0,ts=null,mode=0;cl.addEventListener('touchstart',function(e){t0=e.timeStamp;ts=e.touches[0];mode=0},{passive:true});
cl.addEventListener('touchmove',function(e){if(!gl||e.touches.length>1)return;var t=e.touches[0],dx=Math.abs(t.clientX-ts.clientX),dy=Math.abs(t.clientY-ts.clientY);if(!mode)mode=(e.timeStamp-t0>170||dx>=dy*.7)?1:2;if(mode==1&&e.cancelable)e.preventDefault()},{passive:false});
function up(){if(!hold)return;hold=false;if(state=='clean'||(state=='busy'&&!peel&&on))setState('sprayed')}
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){cl.addEventListener(n,up)});
var touched=false;
go.onclick=function(){touched=true;if(state=='clean')doSpray();else if(state=='sprayed')doPeel();else if(state=='done')fresh()};
function link(){var w=(inp.value.trim()||'O2').toUpperCase();mail.href='mailto:o2customs4u@gmail.com?subject='+encodeURIComponent('Custom bleach shirt: '+w)}
inp.addEventListener('input',function(){touched=true;var v=inp.value.replace(/[^\w &'!.\-]/g,'').replace(/^\s+/,'').replace(/\s+/g,' ');if(v!=inp.value)inp.value=v;link();fresh()});
inp.addEventListener('keydown',function(e){if(e.key=='Enter'){e.preventDefault();go.click()}});
var rw=0,rh=0,rt;function rs(){var w=cl.clientWidth,h=cl.clientHeight;if(w==rw&&Math.abs(h-rh)<2)return;rw=w;rh=h;var was=state;size();if(was=='clean'&&touched){setState('clean')}else if(touched||red||rs.n){on=true;auto=peel=null;fast();on=false;letters.forEach(function(l){l.k=1});setState('done')}rs.n=1;active=0;wake()}
document.fonts.load('40px "Dela Gothic One"','ABC').catch(function(){}).then(function(){
 try{rs()}catch(e){flat();return}
 hero.classList.add('live');link();new ResizeObserver(function(){clearTimeout(rt);rt=setTimeout(rs,120)}).observe(cl);
 if(red){fast();on=false;letters.forEach(function(l){l.k=1});setState('done');wake()}
 else if(!touched)setTimeout(function(){if(touched)return;doSpray();auto.then=function(){if(!touched&&state=='sprayed')doPeel()}},500);
});
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();flat()});
window.O2={get:function(){return{state:state,on:on,letters:letters.map(function(l){return l.c+l.k.toFixed(1)}).join(' '),scale:scale,active:active>0,raf:!!raf,box:box}},px:function(x,y){var d=new Uint8Array(4);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(Math.round(x*scale),Math.round((Hh-y)*scale),1,1,gl.RGBA,gl.UNSIGNED_BYTE,d);return[].slice.call(d,0,3)}};
})();
