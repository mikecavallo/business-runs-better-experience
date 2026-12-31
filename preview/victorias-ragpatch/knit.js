/* A knitted poncho. Every stitch is a real loop of yarn; the cloth underneath is an elastic sheet you can pull. */
(()=>{
const box=document.querySelector('.rail'),cv=box&&box.querySelector('canvas');if(!cv)return;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
if(!gl||!gl.getExtension('EXT_color_buffer_float')&&false){box.classList.add('flat');return}
const NC=43,NR=37,SEG=24,G=37;                       // stitches across, rows, points per loop, sheet size
const POS=`
uniform sampler2D D;uniform vec4 V;                 // V: scale x, scale y, centre x, top y (clip space)
vec3 disp(vec2 p){vec2 q=clamp(vec2(p.x*.5+.5,p.y),0.,1.)*float(${G-1});ivec2 i=ivec2(min(floor(q),float(${G-2})));vec2 f=q-vec2(i);
 return mix(mix(texelFetch(D,i,0).xyz,texelFetch(D,i+ivec2(1,0),0).xyz,f.x),mix(texelFetch(D,i+ivec2(0,1),0).xyz,texelFetch(D,i+ivec2(1,1),0).xyz,f.x),f.y);}
vec3 rest(vec2 p,float back){float u=p.x,v=p.y,a=abs(u);
 float neck=back>.5?.035:.20;float top=.02+.24*pow(a,1.25)+neck*pow(max(0.,1.-a/.30),.8);
 float hem=1.02+.20*(1.-abs(u-.25)/1.25)-.05*a+.012*sin(u*19.);
 float w=mix(.60,.80,pow(v,.55));float y=mix(top,hem,v);
 float ph=u*9.5+.8*sin(u*3.+v*1.3)+(back>.5?1.7:0.);float A=.052*smoothstep(.0,.75,v)*(1.-.25*a);
 float x=u*w+.016*v*sin(ph*2.);return vec3(x,y,A*cos(ph)-(back>.5?.10:0.)-.05*a*a);}
vec3 place(vec2 p,float back){return rest(p,back)+disp(p)*(back>.5?.72:1.);}
`;
const VS=`#version 300 es
precision highp float;precision highp int;
${POS}
layout(location=0) in vec2 a;                       // a.x along the loop 0..1, a.y side -1 or 1
uniform float back,fat;uniform vec2 off;
out vec3 n;out vec3 sd;out float c,al,occ,nubv;
float h(float x){return fract(sin(x*127.1)*43758.5453);}
float ns(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
const float PI=3.14159265;
vec3 loop(float t,float ci,float ri,float wob){                       // one knit loop, in stitch units
 float x=ci+t+.27*sin(4.*PI*t),y=ri+.5-.86*cos(2.*PI*t)*.92+wob,z=.30*cos(4.*PI*t)+.0*t;return vec3(x,y,z);}
vec3 at(float t,float ci,float ri){float wob=.22*(ns(ci*1.7+ri*13.)-.5);vec3 l=loop(t,ci,ri,wob);
 vec2 p=vec2((l.x/float(${NC}))*2.-1.,l.y/float(${NR}));p.x=clamp(p.x,-1.,1.);p.y=clamp(p.y,0.,1.);
 vec3 r=place(p,back);r.z+=l.z*.021;return r;}
void main(){float id=float(gl_InstanceID),ci=mod(id,float(${NC})),ri=floor(id/float(${NC}));
 float t=a.x;vec3 P=at(t,ci,ri),T=normalize(at(t+.02,ci,ri)-at(t-.02,ci,ri)+1e-6);
 float s=(ci+t)*2.3+ri*31.7,nub=pow(ns(s),4.5);nubv=nub;                                   // popcorn nubs in the yarn
 vec2 q=vec2(((ci+t)/float(${NC}))*2.-1.,(ri+.5)/float(${NR}));float e=.012;
 vec3 du=place(q+vec2(e,0.),back)-place(q-vec2(e,0.),back),dv=place(vec2(q.x,min(1.,q.y+e)),back)-place(vec2(q.x,max(0.,q.y-e)),back);
 vec3 N=normalize(cross(du,dv));if(N.z<0.)N=-N;
 float st=clamp(length(du.xy)/(2.*e*.72),.6,4.);                                           // how far the cloth is pulled
 vec3 S=normalize(vec3(-T.y,T.x,0.));float w=(.0050+.0105*nub)*fat*mix(1.,.80,smoothstep(1.,3.,st));
 P+=S*a.y*w;n=N;sd=S;c=a.y;al=(ci+t)*7.+ri*3.;occ=.5+.5*cos(4.*PI*t);
 gl_Position=vec4(V.z+(P.x+off.x)*V.x,V.w-(P.y+off.y)*V.y,-P.z*.9,1.);}`;
const FS=`#version 300 es
precision highp float;
in vec3 n;in vec3 sd;in float c,al,occ,nubv;uniform vec3 col;uniform float back,mode;out vec4 o;
void main(){if(mode>.5){o=vec4(1.);return;}
 float k=sqrt(max(0.,1.-c*c));vec3 N=normalize(n*k+sd*c*.95);
 vec3 L=normalize(vec3(-.50,-.62,.72));float d=dot(N,L)*.5+.5;d=d*d;                       // y points down
 float ply=.5+.5*sin(al*6.2832+c*2.4);float fold=clamp(dot(normalize(n),L)*1.25,0.,1.);
 vec3 base=col*(.90+.18*ply);vec3 lit=base*(.20+1.05*d)*(.42+.72*fold)*(.62+.38*occ+.25*nubv);
 float sh=pow(max(0.,dot(N,normalize(L+vec3(0.,0.,1.)))),22.);lit+=mix(vec3(1.),col,.35)*sh*.22;
 lit+=col*pow(1.-k,2.)*.16;                                                               // fuzzy edge light
 if(back>.5)lit*=vec3(.34,.33,.42);
 o=vec4(pow(clamp(lit,0.,1.),vec3(.88)),1.);}`;
const VB=`#version 300 es
const vec2 P[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));out vec2 q;void main(){q=P[gl_VertexID];gl_Position=vec4(q,.999,1.);}`;
const FB=`#version 300 es
precision highp float;in vec2 q;uniform sampler2D S;uniform vec4 V;uniform vec2 px;out vec4 o;
float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
float hang(vec2 p){float a=abs(p.x);                                                        // wooden hanger
 float y=.005+.225*pow(a/.60,1.35);float d=abs(p.y-y)/sqrt(1.+.3*a)-mix(.030,.021,a/.6);if(a>.565)d=length(vec2(a-.565,p.y-.213))-.0225;
 return d;}
float hook(vec2 p){float d=seg(p,vec2(0.,.0),vec2(0.,-.075));vec2 c=p-vec2(0.,-.125);float r=abs(length(c)-.05);if(c.x<0.&&c.y>.0)r=min(length(c-vec2(-.05,0.)),length(c-vec2(0.,.05)));return min(d,r)-.0065;}
void main(){vec2 p=vec2((q.x-V.z)/V.x,(V.w-q.y)/V.y);                                       // poncho units, y down
 vec3 w=mix(vec3(.150,.195,.735),vec3(.095,.125,.56),smoothstep(-.4,2.2,length(p-vec2(-.7,-.1))));
 vec2 t=q*.5+.5;float s=0.,n=0.;for(int i=0;i<28;i++){float f=float(i),r=sqrt((f+.5)/28.),a=f*2.39996;s+=texture(S,t+vec2(cos(a),sin(a))*r*px*17.).r;n+=1.;}s/=n;
 w*=1.-.62*s;
 float hs=min(hang(p-vec2(.035,.045)),hook(p-vec2(.03,.04)));w*=1.-.35*(1.-smoothstep(-.02,.035,hs));
 float e=1.5*fwidth(p.y);
 float pg=length(p-vec2(0.,-.182));w=mix(w,mix(vec3(.62,.93,.36),vec3(.38,.68,.16),smoothstep(-.02,.03,p.y+.182)),1.-smoothstep(.026-e,.026,pg)); // the peg
 float hk=hook(p);w=mix(w,vec3(.86,.88,.95)*(.65+.5*smoothstep(.006,-.006,hk+p.x*.1)),1.-smoothstep(-e,0.,hk));
 float hd=hang(p);vec3 wood=mix(vec3(.96,.79,.55),vec3(.70,.47,.26),smoothstep(-.03,.03,p.y-(.005+.225*pow(abs(p.x)/.60,1.35))));wood*=.94+.06*sin(p.x*60.+sin(p.y*90.)*2.);
 w=mix(w,wood,1.-smoothstep(-e,0.,hd));
 o=vec4(w,1.);}`;
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u}}
let yarn,wall;try{yarn=prog(VS,FS);wall=prog(VB,FB)}catch(e){console.warn(e.message);box.classList.add('flat');return}
const strip=new Float32Array((SEG+1)*4);for(let i=0;i<=SEG;i++)strip.set([i/SEG,-1,i/SEG,1],i*4);
const vao=gl.createVertexArray(),none=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,strip,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const tx=(f)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,f],[gl.TEXTURE_MAG_FILTER,f],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
const dt=tx(gl.NEAREST),st=tx(gl.LINEAR),fb=gl.createFramebuffer();
const X=new Float32Array(G*G*4),U=new Float32Array(G*G*3);

/* where each point of the sheet hangs, the same sum as in the shader */
const mix=(a,b,t)=>a+(b-a)*t;
function rest(u,v){const a=Math.abs(u),top=.02+.24*a**1.25+.20*Math.max(0,1-a/.3)**.8,hem=1.02+.20*(1-Math.abs(u-.25)/1.25)-.05*a;return[u*mix(.60,.80,v**.55),mix(top,hem,v)]}
let W,H,dpr,V=[1,1,0,0],S=1,ox=0,oy=0,col=[.95,.16,.42],goal=col.slice(),slow=1;
function size(){W=box.clientWidth;H=box.clientHeight;dpr=Math.min(devicePixelRatio||1,2)*slow;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 const cs=getComputedStyle(box),fx=parseFloat(cs.getPropertyValue('--x')),t=parseFloat(cs.getPropertyValue('--t')),b=parseFloat(cs.getPropertyValue('--b')),mw=parseFloat(cs.getPropertyValue('--w'));
 S=Math.min((H-t-b)/1.44,W*mw/1.62);ox=W*fx;oy=t+(H-t-b-1.44*S)/2+.22*S;V=[2*S/W,2*S/H,2*ox/W-1,1-2*oy/H];
 gl.bindTexture(gl.TEXTURE_2D,st);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,Math.max(2,W>>2),Math.max(2,H>>2),0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,st,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);draw();kick()}
function draw(){const u=yarn.u;gl.bindTexture(gl.TEXTURE_2D,dt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,G,G,0,gl.RGBA,gl.FLOAT,X);
 gl.useProgram(yarn.p);gl.bindVertexArray(vao);gl.uniform1i(u.D,0);gl.uniform4fv(u.V,V);gl.uniform3fv(u.col,col);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,Math.max(2,W>>2),Math.max(2,H>>2));gl.disable(gl.DEPTH_TEST);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.uniform1f(u.mode,1);gl.uniform1f(u.back,0);gl.uniform1f(u.fat,1.5);gl.uniform2f(u.off,.06,.075);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,(SEG+1)*2,NC*NR);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.DEPTH_BUFFER_BIT);
 gl.useProgram(wall.p);gl.bindVertexArray(none);gl.bindTexture(gl.TEXTURE_2D,st);gl.uniform1i(wall.u.S,0);gl.uniform4fv(wall.u.V,V);gl.uniform2f(wall.u.px,1/W,1/H);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.DEPTH_TEST);gl.useProgram(yarn.p);gl.bindVertexArray(vao);gl.bindTexture(gl.TEXTURE_2D,dt);gl.uniform1f(u.mode,0);gl.uniform1f(u.fat,1);gl.uniform2f(u.off,0,0);
 gl.uniform1f(u.back,1);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,(SEG+1)*2,NC*NR);gl.uniform1f(u.back,0);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,(SEG+1)*2,NC*NR)}

/* the elastic sheet: neighbours pull on each other, the shoulders stay on the hanger */
let hold=null;
function step(h){const T=still?900:1500,K=still?30:16,C=still?30:3.4;
 for(let j=1;j<G;j++)for(let i=0;i<G;i++){const k=j*G+i,l=i?k-1:k+1,r=i<G-1?k+1:k-1,d=j<G-1?k+G:k-G;
  for(let c=0;c<3;c++){const x=X[k*4+c],a=T*(X[l*4+c]+X[r*4+c]+X[(k-G)*4+c]+X[d*4+c]-4*x)-K*x-C*U[k*3+c];U[k*3+c]+=a*h}}
 for(let j=1;j<G;j++)for(let i=0;i<G;i++){const k=j*G+i;for(let c=0;c<3;c++)X[k*4+c]+=U[k*3+c]*h}
 if(hold){hold.x+=(hold.tx-hold.x)*(1-Math.exp(-h/.028));hold.y+=(hold.ty-hold.y)*(1-Math.exp(-h/.028));
  const R=2.6;for(let j=Math.max(1,hold.j-3);j<=Math.min(G-1,hold.j+3);j++)for(let i=Math.max(0,hold.i-3);i<=Math.min(G-1,hold.i+3);i++){const q=Math.exp(-((i-hold.i)**2+(j-hold.j)**2)/R),k=j*G+i;
   const t=[hold.x,hold.y,.05];for(let c=0;c<3;c++){X[k*4+c]+=(t[c]-X[k*4+c])*q*.75;U[k*3+c]*=1-q*.75}}}}
let run=false,last=0,seen=true,auto=null,ft=[],calm=0;
function frame(n){const d=Math.min(.034,Math.max(0,(n-last)/1000));ft.push(n-last);last=n;
 if(auto){auto.t+=d;const e=auto.t/auto.d;if(e<1){const s=Math.sin(Math.min(1,e*1.15)*Math.PI/2);hold.tx=auto.x*s;hold.ty=auto.y*s}else{hold=null;auto=null}}
 const m=Math.max(1,Math.round(d/.004));for(let i=0;i<m;i++)step(d/m);
 let mv=0;for(let i=0;i<3;i++){const g=(goal[i]-col[i])*(1-Math.exp(-d/.12));col[i]+=g;mv+=Math.abs(goal[i]-col[i])}
 let en=0;for(let k=0;k<U.length;k+=3)en=Math.max(en,Math.abs(U[k])+Math.abs(U[k+1]));for(let k=0;k<X.length;k+=8)en=Math.max(en,hold?1:Math.abs(X[k])*3);
 draw();
 if(ft.length>24){const a=ft.splice(0).sort((x,y)=>x-y)[12];if(a>30&&slow>.5){slow=Math.max(.5,slow*.75);size()}}
 calm=en<.004&&mv<.004?calm+1:0;if(seen&&calm<3)requestAnimationFrame(frame);else run=false}
function kick(){calm=0;if(!run&&seen){run=true;last=performance.now();ft=[];requestAnimationFrame(frame)}}
function find(x,y){const px=(x-ox)/S,py=(y-oy)/S;let b=1e9,r=null;for(let j=1;j<G;j++)for(let i=0;i<G;i++){const p=rest(i/(G-1)*2-1,j/(G-1)),k=(j*G+i)*4,d=Math.hypot(p[0]+X[k]-px,p[1]+X[k+1]-py);if(d<b){b=d;r={i,j,k}}}return b<.07?r:null}
const soft=(x,y)=>{const r=Math.hypot(x,y),L=1.15,f=r>1e-4?L*Math.tanh(r/L)/r:1;return[x*f,y*f]};
let id=null;const loc=e=>{const b=box.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
cv.addEventListener('pointerdown',e=>{if(e.button||id!==null)return;const[x,y]=loc(e),f=find(x,y);if(!f)return;auto=null;id=e.pointerId;cv.setPointerCapture(id);hold={i:f.i,j:f.j,x:X[f.k],y:X[f.k+1],tx:X[f.k],ty:X[f.k+1],gx:x,gy:y,bx:X[f.k],by:X[f.k+1]};cv.classList.add('on');box.classList.add('used');kick()});
cv.addEventListener('pointermove',e=>{const[x,y]=loc(e);if(id===e.pointerId&&hold){[hold.tx,hold.ty]=soft(hold.bx+(x-hold.gx)/S,hold.by+(y-hold.gy)/S);kick()}else if(id===null&&e.pointerType=='mouse')cv.style.cursor=find(x,y)?'grab':''});
const off=e=>{if(id!==e.pointerId)return;id=null;hold=null;cv.classList.remove('on');kick()};['pointerup','pointercancel','lostpointercapture'].forEach(n=>cv.addEventListener(n,off));
let side=1;function tug(x=.42*side,y=.20,d=.85,i,j){if(id!==null)return;side=-side;hold={i:i??(x>0?G-5:4),j:j??G-7,x:0,y:0,tx:0,ty:0};const k=(hold.j*G+hold.i)*4;hold.x=X[k];hold.y=X[k+1];auto={t:0,d,x,y};kick()}
box.querySelector('.tug').addEventListener('click',()=>tug(.55*side,.24));
const hex=h=>[1,3,5].map(i=>(parseInt(h.substr(i,2),16)/255));
box.querySelectorAll('[name=yarn]').forEach(r=>{const f=()=>{if(r.checked){goal=hex(r.value);kick()}};r.addEventListener('change',f);f()});col=goal.slice();
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen){draw();kick()}}).observe(box);new ResizeObserver(size).observe(box);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();box.classList.add('flat')});
size();if(!still)setTimeout(()=>{if(!box.classList.contains('used'))tug(.40,.16,.8)},900);
window.__k=()=>{let m=0;for(let k=0;k<X.length;k+=4)m=Math.max(m,Math.hypot(X[k],X[k+1]));return{max:+m.toFixed(3),hold:!!hold,run,slow,S,ox,oy}};
})();
