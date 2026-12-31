// The tub: two renders of the same room (worn, new) joined by a live layer of enamel.
(function(){
'use strict';
var hero=document.querySelector('.hero'),stage=hero.querySelector('.stage'),cv=stage.querySelector('canvas'),tap=hero.querySelector('.tap'),go=hero.querySelector('.go'),say=hero.querySelector('.say'),chips=[].slice.call(hero.querySelectorAll('.chips button')),worn=hero.querySelector('.worn');
var still=matchMedia('(prefers-reduced-motion:reduce)'),mq=matchMedia('(max-aspect-ratio:1/1)');
var V={wide:{m:[2.055555,0,0,0,.217853,1.886208,.807024,.806863,-.159499,3.148074,-.590857,-.590739,.963027,-2.305212,3.367459,3.566766],eye:[0,-2.7,2.35],h:[.6808,.5829],hr:.027*.072/.062,a:16/9},
tall:{m:[3.055555,0,0,0,0,.854854,.795043,.794884,0,1.653878,-.606883,-.606762,0,-1.738313,3.653155,3.852405],eye:[0,-2.9,2.55],h:[.5633,.4633],hr:.0373*.072/.062,a:.6}};
var PAINT={white:[.93,.94,.93],bone:[.86,.79,.66],blue:[.40,.62,.78],black:[.085,.095,.11]};
var S={open:0,want:0,turn:0,h:0,hm:0,coat:0,drain:0,wait:0,from:'worn',to:'white',state:'idle',t:0},view,gl,P={},tex={},raf=0,last=0,visible=true,dead=false,scale=1,slow=0;
function text(a){if(say.textContent!==a)say.textContent=a}
function label(){var r=S.state==='fill'&&S.want>0;go.textContent=r?'Turn it off':S.state==='done'?'Start over':S.state==='drain'?'Draining':'Turn the tap';go.setAttribute('aria-disabled',S.state==='drain');hero.classList.toggle('used',S.state!=='idle')}
function mark(){chips.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c===S.to)})}
function finish(){S.state='done';S.hm=1;S.coat=1;S.h=0;S.want=S.open=0;text('Try another color.');label()}
function start(){
 if(S.state==='drain')return;
 if(S.state==='done'){S.from='worn';S.state='idle';S.h=S.hm=S.coat=0;text('Turn the tap to begin.');label();plain();kick();return}
 if(dead||still.matches){S.state='fill';need(S.to,function(){finish();plain();kick()});return}
 if(S.state==='fill'&&S.want>0){S.want=0;text('Stopped.');label();return}
 need(S.to,function(){S.state='fill';S.want=1;text('Filling.');label();kick()})}
function pick(c){
 if(S.state==='drain'||c===S.to&&S.state!=='idle')return;
 if(S.state==='done'){S.from=S.to;S.to=c;S.h=S.hm=S.coat=0;S.state='idle';mark();start();return}
 if(S.state==='fill'){need(c,function(){S.to=c;mark();kick()});return}
 S.to=c;mark();start()}
go.addEventListener('click',start);tap.addEventListener('click',function(){if(!drag.moved)start();drag.moved=false});
chips.forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.c)})});
// turning the handle by hand with a mouse: clockwise opens, back closes
var drag={on:false,moved:false,a:0,v:0};
function ang(e){var r=tap.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)}
tap.addEventListener('pointerdown',function(e){if(e.pointerType==='touch'||dead||still.matches||S.state==='drain'||S.state==='done')return;drag.on=true;drag.moved=false;drag.a=ang(e);drag.v=S.want;drag.s=0;tap.setPointerCapture(e.pointerId)});
tap.addEventListener('pointermove',function(e){if(!drag.on)return;var a=ang(e),d=a-drag.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;drag.a=a;drag.s+=Math.abs(d);if(drag.s<.12)return;
 if(!drag.moved){drag.moved=true;need(S.to,function(){})}drag.v=Math.max(0,Math.min(1,drag.v+d/4));S.want=drag.v;if(S.want>.02&&S.state==='idle')S.state='fill';if(S.state==='fill')text(S.want>.02?'Filling.':'Stopped.');label();kick()});
['pointerup','pointercancel'].forEach(function(n){tap.addEventListener(n,function(){drag.on=false})});
// images
function img(src,cb){var i=new Image();i.decoding='async';i.onload=function(){cb(i)};i.onerror=function(){cb(null)};i.src=src}
function plain(){ // the no-WebGL version swaps the whole picture
 if(gl&&!dead)return;var n=S.state==='done'?S.to:S.from;stage.querySelector('source').srcset='assets/tall-'+n+'.webp';worn.src='assets/wide-'+n+'.webp'}
function texture(i,mip){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,i);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function need(c,cb){if(dead||!gl){cb();return}var k=view+'-'+c;if(tex[k]){cb();return}
 go.classList.add('busy');img('assets/'+k+'.webp',function(i){go.classList.remove('busy');if(!i){dead=true;stage.classList.remove('live');cb();return}tex[k]=texture(i,true);cb()})}
// shaders
var NOISE='float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}\n';
var HEAD='#version 300 es\nprecision highp float;\n';
function prog(v,f){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(a){var s=gl.createShader(a[0]);gl.shaderSource(s,HEAD+a[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var q=gl.getActiveUniform(p,i).name;u[q]=gl.getUniformLocation(p,q)}return{p:p,u:u}}
var SRC={
bg:['out vec2 uv;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;uv=p;gl_Position=vec4(p*2.-1.,.9999,1);}',
 'in vec2 uv;out vec4 o;uniform sampler2D A,B;uniform float g;void main(){o=vec4(mix(texture(A,uv).rgb,texture(B,uv).rgb,g),1);}'],
tub:['layout(location=0)in vec4 a;uniform mat4 m;out vec3 P;out float ring;void main(){P=a.xyz/30000.;ring=a.w;gl_Position=m*vec4(P,1);}',
 NOISE+`in vec3 P;in float ring;out vec4 o;uniform sampler2D A,B;uniform vec2 res;uniform float hm,h,coat,t;uniform vec3 paint;
 void main(){vec2 uv=gl_FragCoord.xy/res;vec3 a=texture(A,uv).rgb,b=texture(B,uv).rgb;float cov,lip=0.,sh=0.;
 float th=atan(P.y*2.1,P.x);
 if(ring<28.&&P.z<.452){float L=hm+(vn(vec2(th*9.,1.))-.5)*.006;float d=L-P.z,w=max(fwidth(P.z)*1.2,.0008);cov=smoothstep(-w,w,d);if(hm>.4555)cov=1.;
  float wet=smoothstep(.0,.05,P.z-h)*smoothstep(.16,.02,P.z-h)*step(h,hm-.004);b*=1.+.05*wet;}
 else{float s=(ring-28.)/22.;vec2 q=vec2(cos(th),sin(th))*5.;float n=vn(q*1.3+3.)*.55+vn(q*3.4+9.)*.45;n=smoothstep(.12,.80,n)*.88;float F=coat*1.9-.9*n-.0;if(coat<=0.)F=-1.;
  float d=F-s,w=max(fwidth(s)*1.2,.002);cov=smoothstep(-w,w,d);lip=smoothstep(.0,.018,d)*smoothstep(.10,.025,d);sh=smoothstep(.05,.0,-d)*(1.-cov);if(coat>=1.){cov=1.;lip=0.;}
  }
 a*=1.-.38*sh;b=mix(b,mix(b,vec3(1),.55)*1.03,lip*.55);o=vec4(mix(a,b,cov),1);}`],
liq:['layout(location=0)in vec3 a;uniform mat4 m;out vec3 P;out float r;void main(){P=a;r=float(gl_VertexID/96)/12.;gl_Position=m*vec4(a,1);}',
 NOISE+`in vec3 P;in float r;out vec4 o;uniform sampler2D E;uniform vec3 paint,eye;uniform float t,flow,h,calm;
 float H(vec2 p){float d=length((p-vec2(0,.219))*vec2(1,1.));float w=sin(d*95.-t*13.)*exp(-d*5.5)*.0022*flow;w+=sin(d*48.-t*8.)*exp(-d*3.)*.0016*flow;
  vec2 q=p*7.+vec2(t*.35,-t*.22);w+=(vn(q)+.5*vn(q*2.1+t*.3)-.75)*.0035*calm;return w;}
 vec3 win(vec3 p,vec3 R){float s=0.;for(int i=0;i<2;i++)for(int k=0;k<2;k++){vec3 c=vec3(-2.5,-1.55+float(i)*.62,1.05+float(k)*.82);vec3 to=vec3(.1,-.2+float(i)*.1,.15);vec3 n=normalize(to-c);float dn=dot(R,n);float q=dot(c-p,n)/dn;if(q>0.){vec3 x=p+R*q-c;vec3 rt=normalize(cross(vec3(0,0,1),n)),up=cross(n,rt);vec2 e=abs(vec2(dot(x,rt),dot(x,up)))-vec2(.27,.37);s+=smoothstep(.03,-.03,max(e.x,e.y));}}return vec3(1.,.98,.94)*s;}
 void main(){float e=.004;float c=H(P.xy);vec3 N=normalize(vec3((c-H(P.xy+vec2(e,0)))/e,(c-H(P.xy+vec2(0,e)))/e,1.));vec3 I=normalize(P-eye),R=reflect(I,N);
 float fr=.045+.955*pow(1.-max(dot(-I,N),0.),5.);
 vec2 u=vec2(.5+atan(R.x,R.y)/6.2831853,.5+asin(clamp(R.z,-1.,1.))/3.1415927);vec3 env=texture(E,u).rgb;env*=env;
 float deep=mix(.70,1.,smoothstep(0.,.40,h));float light=(1.0+.5*dot(N.xy,vec2(-.75,-.45)))*deep*mix(1.,.86,smoothstep(.2,-.45,P.y)*(1.-h/.46));
 vec3 col=paint*paint*light*light;col+=env*fr*2.2+win(P,R)*fr*7.;
 float rim=smoothstep(.93,1.,r);col*=1.-.30*smoothstep(.86,.985,r);col+=rim*.10*(.3+paint);
 float d=length((P.xy-vec2(0,.219))*vec2(1,1.5));col+=flow*smoothstep(.045,.0,abs(d-.022))*.05;
 o=vec4(sqrt(col),1);}`],
stream:['uniform mat4 m;uniform vec2 z;uniform float t,flow;out vec2 q;void main(){float x=float(gl_VertexID&1)*2.-1.,k=float(gl_VertexID>>1)/20.;float zz=mix(z.x,z.y,k);float w=mix(.0125,.0085,smoothstep(0.,.35,k))*sqrt(clamp(flow,.05,1.))*(1.+.10*sin(zz*46.+t*17.)*k);q=vec2(x,k);gl_Position=m*vec4(x*w+.0016*sin(zz*30.+t*9.)*k,.219-.02*k*0.,zz,1);}',
 'in vec2 q;out vec4 o;uniform vec3 paint;void main(){float n=sqrt(max(0.,1.-q.x*q.x));float l=.62+.42*clamp(n*.62-q.x*.55,0.,1.);vec3 c=paint*paint*l*l;c+=smoothstep(.16,.0,abs(q.x+.42))*.55;c+=smoothstep(.10,.0,abs(q.x-.66))*vec3(.05,.16,.18);o=vec4(sqrt(c),1);}'],
tap:['uniform vec4 r;out vec2 q;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1);q=p;gl_Position=vec4(r.xy+(p*2.-1.)*r.zw,.0,1);}',
 'in vec2 q;out vec4 o;uniform sampler2D T;uniform float f;void main(){float a=mod(f,12.),i=floor(a),j=mod(i+1.,12.);vec2 p=clamp(q,.01,.99);vec3 c=mix(texture(T,vec2((i+p.x)/12.,p.y)).rgb,texture(T,vec2((j+p.x)/12.,p.y)).rgb,a-i);o=vec4(c,smoothstep(.5,.44,length(q-.5)));}']};
var ringZ=[],ringP,liqBuf,liqArr=new Float32Array(13*96*3);
function build(){
 gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});if(!gl)throw 0;
 for(var k in SRC)P[k]=prog(SRC[k][0],SRC[k][1]);
 return import('./assets/tubdata.js').then(function(m){return Uint8Array.from(atob(m.default),function(c){return c.charCodeAt(0)}).buffer}).then(function(b){
  var n=61*96,p=new Int16Array(b,0,n*4),i,j;ringP=p;for(i=0;i<=28;i++)ringZ.push(p[i*96*4+2]/30000);ringZ[0]=Math.min(ringZ[0],0);
  P.tubV=gl.createVertexArray();gl.bindVertexArray(P.tubV);var q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,p,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.SHORT,false,8,0);
  var x=new Uint16Array(60*96*6),c=0;for(i=0;i<60;i++)for(j=0;j<96;j++){var d=(j+1)%96;x.set([i*96+j,i*96+d,(i+1)*96+d,i*96+j,(i+1)*96+d,(i+1)*96+j],c);c+=6}
  P.tubN=c;gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,x,gl.STATIC_DRAW);
  P.liqV=gl.createVertexArray();gl.bindVertexArray(P.liqV);liqBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,liqBuf);gl.bufferData(gl.ARRAY_BUFFER,liqArr.byteLength,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
  x=new Uint16Array(12*96*6);c=0;for(i=0;i<12;i++)for(j=0;j<96;j++){d=(j+1)%96;x.set([i*96+j,i*96+d,(i+1)*96+d,i*96+j,(i+1)*96+d,(i+1)*96+j],c);c+=6}
  P.liqN=c;gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,x,gl.STATIC_DRAW);P.none=gl.createVertexArray();gl.bindVertexArray(null)})}
function surface(h){var i=1;while(i<28&&ringZ[i]<h)i++;var u=Math.max(0,Math.min(1,(h-ringZ[i-1])/Math.max(1e-5,ringZ[i]-ringZ[i-1]))),c=0;
 for(var r=0;r<13;r++){var k=1-Math.pow(1-r/12,1.6);for(var j=0;j<96;j++){var a=((i-1)*96+j)*4,b=(i*96+j)*4;var x=(ringP[a]+(ringP[b]-ringP[a])*u)/30000,y=(ringP[a+1]+(ringP[b+1]-ringP[a+1])*u)/30000;liqArr[c++]=x*k*1.004+(h<.03?.42*(1-k)*0:0);liqArr[c++]=y*k*1.004;liqArr[c++]=h}}
 gl.bindBuffer(gl.ARRAY_BUFFER,liqBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,liqArr)}
function bind(u,t,n){gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u,n)}
function smooth(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function draw(){
 var v=V[view],A=tex[view+'-'+S.from],B=tex[view+'-'+S.to]||A;if(!A)return;
 var r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2)*scale,w=Math.min(2000,Math.round(r.width*d)),hh=Math.round(w/v.a);if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh}
 var pc=PAINT[S.to],g=S.state==='done'?1:smooth(.45,1,S.coat);
 gl.viewport(0,0,w,hh);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);gl.bindVertexArray(P.none);
 var p=P.bg;gl.useProgram(p.p);bind(p.u.A,A,0);bind(p.u.B,B,1);gl.uniform1f(p.u.g,g);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);p=P.tap;gl.useProgram(p.p);bind(p.u.T,tex[view+'-tap'],2);gl.uniform1f(p.u.f,S.open*270/7.5);gl.uniform4f(p.u.r,v.h[0]*2-1,v.h[1]*2-1,v.hr*2,v.hr*2*v.a);if(S.open>.001)gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disable(gl.BLEND);
 if(S.state==='idle'||S.state==='done')return;
 gl.enable(gl.DEPTH_TEST);p=P.tub;gl.useProgram(p.p);bind(p.u.A,A,0);bind(p.u.B,B,1);gl.uniformMatrix4fv(p.u.m,false,v.m);gl.uniform2f(p.u.res,w,hh);gl.uniform1f(p.u.hm,S.hm);gl.uniform1f(p.u.h,S.h);gl.uniform1f(p.u.coat,S.coat);if(p.u.t)gl.uniform1f(p.u.t,S.t);gl.bindVertexArray(P.tubV);gl.drawElements(gl.TRIANGLES,P.tubN,gl.UNSIGNED_SHORT,0);
 if(S.h>.0015){surface(S.h);p=P.liq;gl.useProgram(p.p);bind(p.u.E,tex.env,3);gl.uniformMatrix4fv(p.u.m,false,v.m);gl.uniform3fv(p.u.paint,pc);gl.uniform3fv(p.u.eye,v.eye);gl.uniform1f(p.u.t,S.t);gl.uniform1f(p.u.flow,S.land?S.open:0);gl.uniform1f(p.u.h,S.h);gl.uniform1f(p.u.calm,S.stir);gl.bindVertexArray(P.liqV);gl.drawElements(gl.TRIANGLES,P.liqN,gl.UNSIGNED_SHORT,0)}
 if(S.zt>S.zb+.004){p=P.stream;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.m,false,v.m);gl.uniform2f(p.u.z,S.zt,S.zb);gl.uniform1f(p.u.t,S.t);gl.uniform1f(p.u.flow,Math.max(S.open,.12));gl.uniform3fv(p.u.paint,pc);gl.bindVertexArray(P.none);gl.drawArrays(gl.TRIANGLE_STRIP,0,42)}
 gl.bindVertexArray(null)}
S.zt=S.zb=.592;S.vt=S.vb=0;S.land=false;S.stir=0;
function step(dt){S.t+=dt;S.open+=Math.max(-dt*1.9,Math.min(dt*1.5,S.want-S.open));
 var floor=Math.max(S.h,.03);
 if(S.open>.03){S.zt=.592;S.vt=0;if(!S.land){S.vb+=9.8*.35*dt;S.zb-=S.vb*dt;if(S.zb<=floor){S.zb=floor;S.land=true}}else S.zb=floor}
 else if(S.zt>S.zb){S.vt+=9.8*.35*dt;S.zt-=S.vt*dt;S.zb=floor;if(S.zt<=S.zb){S.zt=S.zb=.592;S.vb=S.vt=0;S.land=false}}
 else{S.zt=S.zb=.592;S.vb=0;S.land=false}
 S.stir+=((S.open>.03||S.state==='drain'?1:.35)-S.stir)*Math.min(1,dt*1.2);
 if(S.state==='fill'&&S.land&&S.open>.03){
  if(S.h<.4587)S.h=Math.min(.4587,S.h+dt*S.open*(.075+.03*(1-S.h/.46)));else S.coat=Math.min(1,S.coat+dt*S.open/3);S.hm=Math.max(S.hm,S.h);
  if(S.h>=.4587&&S.coat<1)text('Over the rim.');if(S.coat>=1){S.state='drain';S.want=0;S.wait=.7;drag.on=false;text('Letting it out.');label()}}
 if(S.state==='drain'){S.wait-=dt;if(S.wait<0){S.drain=Math.min(1,S.drain+dt*1.1);S.h=Math.max(0,S.h-dt*S.drain*.21*(.35+.65*Math.min(1,S.h/.1)));if(S.h<=.0015){S.drain=0;S.zt=S.zb=.592;finish()}}}
}
function tick(n){raf=0;if(!visible)return;var ms=last?n-last:16;last=n;if(ms<400){slow=slow*.9+ms*.1;if(slow>30&&scale>.5&&S.state==='fill'){scale=Math.max(.5,scale*.8);slow=16}}
 var dt=Math.min(.05,ms/1000);step(dt);draw();if(S.state==='fill'&&(S.open>0||S.want>0||S.stir>.36)||S.state==='drain'||S.open>.001||S.state==='fill')raf=requestAnimationFrame(tick);else last=0}
function kick(){if(gl&&!dead&&!raf){last=0;raf=requestAnimationFrame(tick)}}
function place(){var v=V[view];tap.style.left=v.h[0]*100+'%';tap.style.top=(1-v.h[1])*100+'%';tap.style.width=v.hr*200+'%'}
function load(){view=mq.matches?'tall':'wide';place();if(dead)return;var v=view,left=2,ok=function(){if(--left)return;if(v!==view||dead)return;stage.classList.add('live');draw();kick()};
 var f=function(k,s,m){if(tex[k]){ok();return}img('assets/'+s+'.webp',function(i){if(!i){dead=true;return}tex[k]=texture(i,m);ok()})};
 if(!tex.env)left++;f(v+'-'+S.from,v+'-'+S.from,true);f(v+'-tap','tap-'+v,false);if(!tex.env)f('env','env',true);
 if(S.state!=='idle')need(S.to,function(){kick()});else setTimeout(function(){need(S.to,function(){})},900)}
mark();label();view=mq.matches?'tall':'wide';place();
try{build().then(load).catch(function(){dead=true});
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();dead=true;stage.classList.remove('live');if(S.state!=='idle')finish();plain()})}catch(e){gl=null;dead=true;if(window.console&&e)console.info('Tub drawn as still pictures')}
if(mq.addEventListener)mq.addEventListener('change',function(){load();plain()});
addEventListener('resize',function(){if(gl&&!dead&&!raf)draw()});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){visible=e[0].isIntersecting;if(visible)kick();else last=0}).observe(stage);
window.Tub={S:S,draw:draw,dead:function(){return dead}};
})();
