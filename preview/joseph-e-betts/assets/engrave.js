/* Draws a photo as ruled lines, the way a banknote is engraved. engrave(canvas,{tone,color,dark,place}) */
window.engrave=function(cv,o){
const gl=cv.getContext('webgl2',{alpha:false,antialias:false});if(!gl)return null;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const vs=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
const fs=`#version 300 es
precision highp float;uniform vec2 S,M;uniform vec4 R;uniform float dpr,pitch,prog,time,on,rad,dark;uniform vec3 ink,paper;uniform sampler2D T,C;out vec4 o;
float tone(vec2 p,float l){vec2 u=(p-R.xy)/R.zw;return textureLod(T,clamp(u,.002,.998),l).r;}
float hash(float n){return fract(sin(n*91.7)*4375.5);}
void main(){vec2 p=vec2(gl_FragCoord.x,S.y*dpr-gl_FragCoord.y)/dpr;vec2 u=(p-R.xy)/R.zw;
float id=floor(p.y/pitch),k=smoothstep(0.,1.,prog*1.9-p.x/S.x*.8-hash(id)*.12);
vec2 d=p-M;float q=length(d),g=exp(-q*q/(rad*rad))*on;
float y=p.y;
y+=(tone(p,4.)-.5)*pitch*1.5*k;
y+=sin(q*.085-time*4.)*g*pitch*.42;
float water=dark*smoothstep(.60,.70,u.y);y+=water*sin(p.x*.021+time*1.1+id*1.9)*pitch*.34+water*sin(p.x*.006-time*.5+id)*pitch*.3;
float t=tone(vec2(p.x+water*sin(time*.9+id*1.3)*3.,p.y),0.);
float w=mix(1.-t,t,dark);w=clamp(w,.075,.93);
if(u.y<0.)w=mix(w,.075,smoothstep(0.,-.35,u.y));
w=mix(.075,w,k);
float e=abs(fract(y/pitch)-.5)*2.,aa=1.5/(pitch*dpr);float a=1.-smoothstep(w-aa,w+aa,e);
vec3 c=texture(C,clamp(u,.002,.998)).rgb;vec3 lit=mix(mix(c*.86,c*c*1.05,.45),c*1.25+.04,dark);
vec3 l=mix(ink,lit,clamp(max(g*1.25,dark*k),0.,1.));
o=vec4(mix(paper,l,a),1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
const U={};for(const k of ['S','M','R','dpr','pitch','prog','time','on','rad','dark','ink','paper','T','C'])U[k]=gl.getUniformLocation(pr,k);
let ready=0,W=0,H=0,D=1,vis=false,raf=0,t0=0,prog=still?1:0,mx=0,my=0,tx=0,ty=0,on=0,ton=0,auto=true,at=0,last=0;
const load=(i,src)=>{const m=new Image();m.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m);gl.generateMipmap(gl.TEXTURE_2D);for(const w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(i===0)o.ratio=m.width/m.height;if(++ready===2)wake()};m.src=src};
load(0,o.tone);load(1,o.color);gl.uniform1i(U.T,0);gl.uniform1i(U.C,1);
let place=null;const size=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,2);cv.width=W*D|0;cv.height=H*D|0;place=null;wake()};
new ResizeObserver(size).observe(cv);
function frame(t){raf=0;if(ready<2||!W)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;place=place||o.place(W,H,o.ratio);
 if(!still&&vis&&prog<1)prog=Math.min(1,prog+dt/3.2);
 if(auto&&prog>=.8){at+=dt;const s=o.spot(W,H,place,still?1:Math.min(1,at/3.4));tx=s[0];ty=s[1];ton=1;if(still){on=1;mx=tx;my=ty}else if(at<.05){mx=tx;my=ty}}
 const f=still?1:1-Math.exp(-dt*7);mx+=(tx-mx)*f;my+=(ty-my)*f;on+=(ton-on)*(still?1:1-Math.exp(-dt*3.2));
 gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.S,W,H);gl.uniform2f(U.M,mx,my);gl.uniform4f(U.R,...place);gl.uniform1f(U.dpr,D);gl.uniform1f(U.pitch,o.pitch(W));gl.uniform1f(U.prog,prog);gl.uniform1f(U.time,still?0:t/1000%600);gl.uniform1f(U.on,on);gl.uniform1f(U.rad,Math.min(230,W*.3));gl.uniform1f(U.dark,o.dark?1:0);gl.uniform3f(U.ink,...o.ink);gl.uniform3f(U.paper,...o.paper);gl.drawArrays(gl.TRIANGLES,0,3);
 if(!cv.classList.contains('on'))cv.classList.add('on');if(vis&&!still)wake()}
function wake(){if(!raf)raf=requestAnimationFrame(frame)}
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){last=performance.now();wake()}},{threshold:.05}).observe(cv);
const area=o.area||cv;area.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();if(auto){auto=false}tx=e.clientX-r.left;ty=e.clientY-r.top;ton=1;wake()});
area.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();auto=false;tx=e.clientX-r.left;ty=e.clientY-r.top;ton=1;wake()});
cv.addEventListener('webglcontextlost',()=>cv.classList.remove('on'));
return{done:()=>{prog=1;wake()}}};
