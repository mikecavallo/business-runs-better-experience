(function(){
'use strict';
var $=function(i){return document.getElementById(i)},view=$('scene'),out=view.getContext('2d'),range=$('lamp'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var W=1385,H=836,X0=40,X1=1345,lamp={x:-60,y:470},aim={x:145,y:470},cam=0,size={w:0,h:0,s:1,ox:0,oy:0},gl,prog,loc={},glc,photo,ready=0,raf=0,touched=false,intro=null;
function load(u){return new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=no;i.src=u})}
var FS=`#version 300 es
precision highp float;
uniform sampler2D photo,map,rays;uniform vec2 res,off,lamp;uniform float scale,foot;out vec4 o;
const vec2 S=vec2(1385.,836.);
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
float ray(float x){float e=smoothstep(-40.,70.,x)*(1.-smoothstep(1320.,1430.,x));return mix(.8,texture(rays,vec2(clamp(x/S.x,0.,1.),.5)).r,e);}
void main(){
 vec2 f=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y),p=(f-off)/scale,uv=p/S,d=p-lamp;
 float in_=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
 vec3 ph=pow(texture(photo,clamp(uv,0.,1.)).rgb,vec3(2.2)),m=texture(map,clamp(uv,0.,1.)).rgb;
 float g=m.r*in_,r=length(d),L=lum(ph);
 vec3 warm=vec3(1.,.9,.74),cool=vec3(.5,.66,.86),col=vec3(0.);
 // wall: the lamp's own glow, hidden by the glass in front of it
 float haze=exp(-r/95.)*.3+exp(-r/260.)*.045+exp(-r*r/3800.)*.55,bulb=smoothstep(17.,11.,r);
 vec3 wall=warm*(haze+bulb*6.)+cool*.0035;
 // table: light fans out through whatever stands between it and the lamp
 float y=p.y-690.,t=max(y,0.);
 float k=92./(92.+t*1.15),xc=lamp.x+(p.x-lamp.x)*k,w=150.+t*2.1;
 vec3 T=vec3(ray(xc-2.5),ray(xc),ray(xc+2.5));T=T*T*1.9;
 float fall=exp(-pow(abs(d.x)/w,1.7))*exp(-t/150.);
 float dim=1.-.95*smoothstep(res.y-foot*1.25,res.y-foot*.72,f.y);
 vec3 table=dim*warm*T*fall*.95+cool*.012*exp(-t/260.);
 float fe=smoothstep(0.,110.,p.x)*(1.-smoothstep(1275.,1385.,p.x))*step(p.y,836.);
 float contact=mix(1.,clamp(lum(pow(texture(photo,clamp(uv,0.,1.)).rgb,vec3(2.2)))/.48,.25,1.15),fe);
 col=mix(wall,table*contact,smoothstep(678.,712.,p.y));
 // glass: his photo, only its brightness changes
 if(g>.002){
  float cx=m.b*S.x,u=m.g*2.-1.,side=clamp((lamp.x-cx)/60.,-1.,1.);
  float dx=mix(cx,p.x,.45)-lamp.x,a=exp(-dx*dx/23000.),v=exp(-pow(abs(d.y)/430.,2.));
  float soft=lum(pow(textureLod(photo,uv,4.).rgb,vec3(2.2)));
  float px=1.5/S.x,py=1.5/S.y;
  vec2 gr=vec2(lum(texture(photo,uv+vec2(px,0.)).rgb)-lum(texture(photo,uv-vec2(px,0.)).rgb),lum(texture(photo,uv+vec2(0.,py)).rgb)-lum(texture(photo,uv-vec2(0.,py)).rgb));
  float facet=dot(gr,normalize(-d+vec2(.001))),seam=max(L-soft,0.);
  float near_=smoothstep(.55,1.,u*side)*abs(side),far_=smoothstep(.72,1.,-u*side)*abs(side);
  float mid=1.-abs(side)*.45;
  float ui=-clamp((lamp.x-cx)/70.,-2.2,2.2)*.48,ghost=exp(-pow((u-ui)/.3,2.))*exp(-pow(d.y/190.,2.))*exp(-dx*dx/9000.);
  float core=smoothstep(.8,1.,m.r);
  float tex=clamp(L/max(soft,.03),.12,2.6),through=exp(-r*r/3600.);
  float A=a*v*(.95*mid+near_*1.7+far_*.9)+ghost*.42+through*.3;A=A/(1.+A*.5);
  vec3 lit=warm*(A*(.17*pow(tex,1.7)+L*.7)+core*a*v*(seam*3.2+max(facet,0.)*L*3.)*(1.-A*.45));
  float rim=smoothstep(.74,1.,abs(u))*core,room=.75+.5*smoothstep(720.,160.,p.y);
  vec3 air=vec3(.74,.84,.95);
  vec3 dark=air*room*.64*(pow(L,1.9)*.2+seam*.62+rim*(.012+L*.11)+max(gr.y*-1.,0.)*L*.35);
  col=mix(col,dark+lit,g);
 }
 col=1.-exp(-col*1.55);col=pow(col,vec3(1./2.2));
 col+=(fract(sin(dot(f,vec2(12.9898,78.233)))*43758.5453)-.5)/180.;
 o=vec4(col,1.);
}`;
function start(a){
 photo=a[0];glc=document.createElement('canvas');gl=glc.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
 if(!gl)return;
 function sh(t,s){var q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(q));return q}
 prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID%2*4-1,gl_VertexID/2*4-1),0,1);}'));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
 ['photo','map','rays','res','off','lamp','scale','foot'].forEach(function(n){loc[n]=gl.getUniformLocation(prog,n)});
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
 a.forEach(function(im,i){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  if(i===0){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)});
 gl.uniform1i(loc.photo,0);gl.uniform1i(loc.map,1);gl.uniform1i(loc.rays,2);
}
function fit(){
 var b=view.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,b.width<701?2:1.25);size.w=b.width;size.h=b.height;size.q=q;
 view.width=Math.round(b.width*q);view.height=Math.round(b.height*q);if(glc){glc.width=view.width;glc.height=view.height}
 var phone=b.width<701;
 size.foot=66;if(phone){size.foot=124;var wp=document.querySelector('.words').getBoundingClientRect();size.floor=b.height-146;size.s=Math.min((size.floor-(wp.bottom-b.top)-14)/724,.82)}
 else{size.floor=b.height-96;size.s=Math.min((size.floor-58)/735,b.width*.9/W);if(b.width<1181||b.height<760){var wd=document.querySelector('.words').getBoundingClientRect();size.s=Math.min(size.s,Math.max((size.floor-(wd.bottom-b.top)-18)/587,(b.width-wd.right-18)/(W-62)))}}
 size.oy=size.floor-762*size.s;cam=camera();
 var k=lamp.x;lamp.x=X0;var l=X0*size.s+camera();lamp.x=X1;var e=X1*size.s+camera();lamp.x=k;cam=camera();
 l=Math.round(l);e=Math.round(e);range.style.left=(l-13)+'px';range.style.width=(e-l+26)+'px';go();
}
function camera(){
 var wide=W*size.s;if(wide<=size.w)return size.w-wide-Math.min(8,size.w-wide);
 var f=(lamp.x-X0)/(X1-X0);f=Math.max(0,Math.min(1,f));return -f*(wide-size.w);
}
function draw(){
 if(!ready)return;cam=camera();var q=size.q,s=size.s*q;
 if(gl&&!gl.isContextLost()){gl.viewport(0,0,glc.width,glc.height);gl.uniform2f(loc.res,glc.width,glc.height);gl.uniform2f(loc.off,cam*q,size.oy*q);gl.uniform2f(loc.lamp,lamp.x,lamp.y);gl.uniform1f(loc.scale,s);gl.uniform1f(loc.foot,size.foot*q);gl.drawArrays(gl.TRIANGLES,0,3);out.drawImage(glc,0,0)}
 else{out.globalCompositeOperation='source-over';out.fillStyle='#08090b';out.fillRect(0,0,view.width,view.height);out.drawImage(photo,cam*q,size.oy*q,W*s,H*s);out.globalCompositeOperation='multiply';var x=cam*q+lamp.x*s,y=size.oy*q+lamp.y*s,g=out.createRadialGradient(x,y,0,x,y,560*s);g.addColorStop(0,'#fff6e6');g.addColorStop(.45,'#8f8c85');g.addColorStop(1,'#4b5056');out.fillStyle=g;out.fillRect(0,0,view.width,view.height);
  out.globalCompositeOperation='source-over';var l=cam*q,e=l+W*s,f=55*s;[[l,l+f],[e,e-f]].forEach(function(z){var h=out.createLinearGradient(z[0],0,z[1],0);h.addColorStop(0,'#08090b');h.addColorStop(1,'#08090b00');out.fillStyle=h;out.fillRect(Math.min(z[0],z[1])-1,0,f+2,view.height)});
  var v=out.createLinearGradient(0,view.height-size.foot*2*q,0,view.height-size.foot*.8*q);v.addColorStop(0,'#08090b00');v.addColorStop(1,'#08090b');out.fillStyle=v;out.fillRect(0,view.height-size.foot*2*q,view.width,size.foot*2*q)}
}
function tick(now){
 raf=0;if(intro!==null){var t=Math.min(1,(now-intro)/2600),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;aim.x=-60+e*(X0+.34*(X1-X0)+60);if(t===1)intro=null}
 var k=calm?1:.2,dx=aim.x-lamp.x,dy=aim.y-lamp.y;lamp.x+=dx*k;lamp.y+=dy*k;
 if(!held)range.value=Math.round(Math.max(0,Math.min(1,(aim.x-X0)/(X1-X0)))*100);
 draw();if(intro!==null||Math.abs(dx)+Math.abs(dy)>.4)go();
}
function go(){if(!raf)raf=requestAnimationFrame(tick)}
function set(x,y){touched=true;intro=null;aim.x=Math.max(X0,Math.min(X1,x));if(y!=null)aim.y=Math.max(150,Math.min(640,y));go()}
var held=false;
range.addEventListener('input',function(){held=true;set(X0+range.value/100*(X1-X0));held=false;range.setAttribute('aria-valuetext',range.value<34?'left side of the city':range.value<67?'middle of the city':'right side of the city')});
var drag=null;
view.addEventListener('pointerdown',function(e){if(e.button)return;drag={x:e.clientX,y:e.clientY,ax:aim.x,ay:aim.y,moved:false};view.setPointerCapture(e.pointerId);view.classList.add('held');if(e.pointerType==='mouse')put(e)});
function put(e){var b=view.getBoundingClientRect();set((e.clientX-b.left-cam)/size.s,(e.clientY-b.top-size.oy)/size.s)}
view.addEventListener('pointermove',function(e){if(!drag)return;if(e.pointerType==='mouse'){put(e);return}
 var dx=e.clientX-drag.x;if(Math.abs(dx)>5)drag.moved=true;if(drag.moved)set(drag.ax+dx*(X1-X0)/(size.w*.85))});
view.addEventListener('pointerup',function(e){if(drag&&e.pointerType!=='mouse'&&!drag.moved){var r=range.getBoundingClientRect();set(X0+(e.clientX-r.left-13)/(r.width-26)*(X1-X0))};drag=null;view.classList.remove('held')});
view.addEventListener('pointercancel',function(){drag=null;view.classList.remove('held')});
// a small copy, then the photo, is enough to begin; the full light takes over when its two maps arrive
function begin(im){
 if(ready){photo=im;go();return}
 photo=im;ready=1;if(calm){if(!touched){aim.x=X0+.34*(X1-X0)}lamp.x=aim.x}else if(!touched)intro=performance.now();
 fit();new ResizeObserver(fit).observe(view);
}
load('assets/fragile-small.webp').then(function(im){if(!ready)begin(im)}).catch(function(){});
load('assets/fragile-city.webp').then(function(im){
 begin(im);
 return Promise.all(['assets/city-map.png','assets/city-rays.png'].map(load)).then(function(m){try{start([im].concat(m))}catch(e){gl=null}fit()});
}).catch(function(){});
var nav=$('nav'),menu=document.querySelector('.menu'),subs=[].slice.call(document.querySelectorAll('.drop button'));
function shut(x){subs.forEach(function(q){if(q!==x)q.setAttribute('aria-expanded','false')})}
function close(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');shut()}
menu.addEventListener('click',function(){var o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);if(!o)shut()});
subs.forEach(function(q){q.addEventListener('click',function(){shut(q);q.setAttribute('aria-expanded',q.getAttribute('aria-expanded')!=='true')})});
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var o=subs.filter(function(q){return q.getAttribute('aria-expanded')==='true'})[0];if(o){shut();o.focus()}else if(nav.classList.contains('open')){close();menu.focus()}});
document.addEventListener('click',function(e){if(!e.target.closest('.drop'))shut();var a=e.target.closest('a');if(a&&a.hasAttribute('data-page'))e.preventDefault();else if(a&&a.closest('#nav')||!e.target.closest('.top'))close()});
})();
