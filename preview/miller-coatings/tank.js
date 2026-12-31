// A chopper tank painted live. Colour travel, flake and clear coat depend on the viewing angle, so they only show when it turns.
const Tank=(()=>{
const VS='attribute vec3 p,n;attribute vec2 t;uniform mat3 R;uniform vec4 V;uniform float Z;varying vec3 N,P,O;varying vec2 T;void main(){vec3 q=R*p;N=R*n;P=q;O=p;T=t;float d=1.-q.z*.085;gl_Position=vec4((q.x*V.x)/d+V.z,(q.y*V.y)/d+V.w,-q.z*.2,1.);gl_Position.xy*=1.;}';
const FS=`#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec3 N,P,O;varying vec2 T;uniform vec3 A[6],B[6];uniform vec4 fa,fb;uniform float sw,clr,part,px;
float h1(vec2 p){p=fract(p*vec2(127.31,311.7));p+=dot(p,p+34.23);return fract(p.x*p.y);}
vec3 h3(vec2 p){return vec3(h1(p),h1(p+17.17),h1(p+41.7));}
float box(vec3 r,vec3 c,vec3 u,vec3 v,vec2 s,float e){vec3 n=cross(u,v);float d=dot(r,n);if(d<=.02)return 0.;vec3 q=r/d*dot(c,n)-c;vec2 k=abs(vec2(dot(q,u),dot(q,v)))-s;return smoothstep(e,-e,k.x)*smoothstep(e,-e,k.y);}
vec3 env(vec3 r,float e){float y=r.y;vec3 c=mix(vec3(.30,.32,.35),vec3(.80,.84,.88),smoothstep(-.1,.9,y));c=mix(c,vec3(.075,.08,.095),smoothstep(.04+e,-.10-e,y));c=mix(c,vec3(.34,.35,.37),smoothstep(-.35,-1.,y));
 c+=vec3(2.4)*box(r,vec3(-.9,3.,1.1),normalize(vec3(1.,.0,-.12)),normalize(vec3(.05,.34,-1.)),vec2(3.1,.36),.03+e);
 c+=vec3(1.7)*box(r,vec3(1.8,3.,-.7),normalize(vec3(1.,.0,.1)),normalize(vec3(-.05,.22,-1.)),vec2(2.3,.24),.03+e);
 c+=vec3(3.2)*box(r,vec3(.3,1.25,3.),vec3(1.,0.,0.),normalize(vec3(0.,1.,-.42)),vec2(3.4,.13),.012+e);
 c+=vec3(1.05)*box(r,vec3(-4.,.9,2.),normalize(vec3(.45,0.,1.)),vec3(0.,1.,0.),vec2(.55,1.4),.04+e);return c;}
vec3 ramp(vec3 c[6],float x){x=clamp(x,0.,.9999)*5.;vec3 r=mix(c[0],c[1],smoothstep(0.,1.,x));r=mix(r,c[2],smoothstep(1.,2.,x));r=mix(r,c[3],smoothstep(2.,3.,x));r=mix(r,c[4],smoothstep(3.,4.,x));return mix(r,c[5],smoothstep(4.,5.,x));}
float flk(vec2 uv,vec3 n,vec3 v,float size,float spread,out float id){vec2 g=uv*size,c=floor(g),f=fract(g)-.5;vec3 h=h3(c);f+=(h.xy-.5)*.5;id=h.z;vec3 m=normalize(n+(h3(c+7.)-.5)*spread);vec3 r=reflect(-v,m);float s=pow(max(dot(r,normalize(vec3(-.25,.9,.42))),0.),46.)+.8*pow(max(dot(r,normalize(vec3(.55,.75,.35))),0.),46.)+.5*pow(max(dot(r,normalize(vec3(-.8,.3,.55))),0.),30.);float w=max(fwidth(g.x),fwidth(g.y));return s*smoothstep(.52,.34,length(f))*smoothstep(1.5,.5,w);}
// f: metallic, flake amount, flake size, candy depth
vec3 paint(vec3 c[6],vec4 f,vec3 n,vec3 v,float g){float nv=max(dot(n,v),0.);vec3 r=reflect(-v,n);float hue=1.-nv+.10*sin(O.x*1.3);vec3 b=ramp(c,hue*1.12-.06);
 vec3 E1=env(n,.55);float df=.30+.62*max(dot(n,normalize(vec3(-.25,.9,.45))),0.)+.22*max(dot(n,normalize(vec3(.4,.2,.9))),0.);
 b*=b*.35+.72;vec3 L=b*df*(1.-.60*f.x);float cm=step(1.,f.x);vec3 er=env(normalize(mix(r,n,mix(.22,.06,cm))),mix(.38,.13,cm));L+=b*er*f.x*.92;L*=mix(1.,.34+.9*nv*nv,f.w);
 float i1,i2;float s=flk(T,n,v,f.z,.75,i1)*1.0+flk(T+3.7,n,v,f.z*1.9,.95,i2)*.7;vec3 fc=ramp(c,fract(hue+i1*.45));L+=(fc*1.7+.35)*s*f.y;
 float fr=.062+.74*pow(1.-nv,5.);vec3 gl=env(r,.0)*fr*1.35,sa=env(r,.5)*fr*.34;return mix(L*.93+sa+.012,L+gl,g);}
void main(){vec3 n=normalize(N),v=normalize(vec3(-P.x*.06,-P.y*.06,1.));if(dot(n,v)<0.)n=-n;vec3 c;
 if(part>.5&&part<1.5){vec3 r=reflect(-v,n);c=env(r,.02)*vec3(.80,.83,.87)*(.8+.2*max(n.y,0.));}
 else if(part>1.5){float d=.35+.5*max(n.y,0.);c=vec3(.13,.14,.16)*d+env(reflect(-v,n),.3)*.05;}
 else{float w=(O.x+2.25)/4.5+.035*sin(O.z*5.+O.y*3.)+.02*(h1(floor(gl_FragCoord.xy/px/1.5))-.5);float k=smoothstep(w-.03,w+.05,sw*1.16-.06);float g=clr;
  if(k<.999)c=paint(A,fa,n,v,g);if(k>.001){vec3 d=paint(B,fb,n,v,g);c=k<.999?mix(c,d,k):d;}
  float a=abs(O.z)/.6;float s=(O.x+2.15)/4.3;float yy=O.y;float line=abs(yy-(.10+.50*s-.62*s*s*s))-.0;float edge=smoothstep(.10,.2,s)*smoothstep(.985,.9,s);float aa=fwidth(yy)*1.2;float pin=(smoothstep(.015+aa,.015-aa*.2,abs(line-.0))+.75*smoothstep(.006+aa,.006-aa*.2,abs(line-.045)))*edge*smoothstep(.16,.30,a);c=mix(c,vec3(.93,.91,.84)*(.42+.6*max(dot(n,normalize(vec3(-.25,.9,.45))),0.)+.2),clamp(pin,0.,1.)*.94);}
 c=c*(1.+c*.16)/(1.+c*.52);c=pow(clamp(c*1.24,0.,1.),vec3(.4545));c=clamp(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.14),0.,1.);c=mix(c,c*c*(3.-2.*c),.42);gl_FragColor=vec4(c,1.);}`;
let gl,pr,U={},parts=[],cv,cur,old,sw=1,clr=1,ct=1,yaw=-.62,pitch=.36,vy=0,raf=0,last=0,scale=1,slow=0,vis=true,drag=null,api={},auto=null,big=true;
function loft(nu,nv,f){const p=[],n=[],t=[],ix=[],e=1e-3;let arc=0,pv;for(let i=0;i<=nu;i++){const u=i/nu;const c0=f(u,.25);if(pv)arc+=Math.hypot(c0[0]-pv[0],c0[1]-pv[1]);pv=c0;for(let j=0;j<=nv;j++){const v=j/nv,q=f(u,v),a=f(Math.min(1,u+e),v),b=f(Math.max(0,u-e),v),c=f(u,v+e),d=f(u,v-e),x=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],y=[c[0]-d[0],c[1]-d[1],c[2]-d[2]];let m=[y[1]*x[2]-y[2]*x[1],y[2]*x[0]-y[0]*x[2],y[0]*x[1]-y[1]*x[0]];const l=Math.hypot(...m)||1;p.push(...q);n.push(m[0]/l,m[1]/l,m[2]/l);t.push(q[0],v*5.2);if(i<nu&&j<nv){const k=i*(nv+1)+j;ix.push(k,k+1,k+nv+1,k+1,k+nv+2,k+nv+1)}}}return{p,n,t,ix}}
const sg=(x,e)=>Math.sign(x)*Math.pow(Math.abs(x),e);
function body(u,v){const s=.5-.5*Math.cos(Math.PI*u),a=v*2*Math.PI,q=Math.max(s,1e-13),r=Math.max(1-s,1e-13),w=1.13*Math.pow(q,.60)*Math.pow(r,.27),h=1.42*Math.pow(q,.74)*Math.pow(r,.30),b=.60*Math.pow(q,.30)*Math.pow(r,.22),c=Math.cos(a),d=Math.sin(a);
 const knee=1-.13*Math.exp(-Math.pow((s-.30)/.17,2))*Math.max(0,1-Math.abs(d-.1)*1.2);return[s*4.3-2.15,(d>0?h*Math.pow(d,.90):-b*Math.pow(-d,.50))+.20*s-.20,w*sg(c,.80)*knee]}
function rev(pr,x,y,tilt){return(u,v)=>{const k=u*(pr.length-1),i=Math.min(pr.length-2,k|0),f=k-i,r=pr[i][0]*(1-f)+pr[i+1][0]*f,z=pr[i][1]*(1-f)+pr[i+1][1]*f,a=-v*2*Math.PI,X=r*Math.cos(a),Z=r*Math.sin(a);return[x+X*Math.cos(tilt)-z*Math.sin(tilt),y+X*Math.sin(tilt)+z*Math.cos(tilt),Z]}}
function buf(m,part){const mk=a=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return b},i=gl.createBuffer();const o={p:mk(m.p),n:mk(m.n),t:mk(m.t),i,c:m.ix.length,part};gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(m.ix),gl.STATIC_DRAW);return o}
const hx=s=>[1,3,5].map(i=>Math.pow(parseInt(s.substr(i,2),16)/255,2.2));
const pack=f=>({c:new Float32Array([].concat(...[0,1,2,3,4,5].map(i=>hx(f.c[Math.min(f.c.length-1,i)])))),f:f.f});
function init(c){cv=c;gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!gl||!gl.getExtension('OES_standard_derivatives'))return false;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
 try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw gl.getProgramInfoLog(pr)}catch(e){console.warn(e);return false}
 gl.useProgram(pr);for(const k of['R','V','A','B','fa','fb','sw','clr','part','px'])U[k]=gl.getUniformLocation(pr,k);
 const top=body(Math.acos(1-2*.62)/Math.PI,.25),tl=(()=>{const f=s=>body(Math.acos(1-2*s)/Math.PI,.25),a=f(.60),b=f(.64);return Math.atan2(b[1]-a[1],b[0]-a[0])})();
 parts=[buf(loft(120,140,body),0),buf(loft(26,48,rev([[.33,-.12],[.33,.0],[.325,.02],[.30,.032],[.275,.034],[.268,.045],[.268,.085],[.262,.105],[.245,.12],[.21,.128],[.10,.14],[.0,.143]],top[0],top[1]-.012,tl)),1),buf(loft(8,32,rev([[.13,-3.4],[.13,-.2]],0,-.12,0)),2)];
 gl.enable(gl.DEPTH_TEST);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();api.onlost&&api.onlost()});return true}
function rot(y,x){const a=Math.cos(y),b=Math.sin(y),c=Math.cos(x),d=Math.sin(x);return new Float32Array([a,b*d,-b*c,0,c,d,b,-a*d,a*c])}
function render(W,H,y,p,a,b,k,g,view){gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix3fv(U.R,false,rot(y,p));gl.uniform4f(U.V,...view);gl.uniform3fv(U.A,a.c);gl.uniform3fv(U.B,b.c);gl.uniform4f(U.fa,...a.f);gl.uniform4f(U.fb,...b.f);gl.uniform1f(U.sw,k);gl.uniform1f(U.clr,g);gl.uniform1f(U.px,scale);
 for(const m of parts){gl.uniform1f(U.part,m.part);[['p',3],['n',3],['t',2]].forEach(([q,z])=>{const l=gl.getAttribLocation(pr,q);gl.bindBuffer(gl.ARRAY_BUFFER,m[q]);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,z,gl.FLOAT,false,0,0)});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.i);gl.drawElements(gl.TRIANGLES,m.c,gl.UNSIGNED_SHORT,0)}}
function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2)*scale,w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}const k=Math.min(r.width/4.75,r.height/2.75);return[2*k/r.width,2*k/r.height,0,-.16]}
function draw(){const v=size();render(cv.width,cv.height,yaw,pitch,old||cur,cur,old?sw:1,clr,v)}
const need=()=>{if(!raf&&vis&&gl)raf=requestAnimationFrame(tick)};
function tick(t){raf=0;const gap=t-last,dt=Math.min(.05,gap/1000);last=t;let go=false;
 if(old){sw=Math.min(1,sw+dt/1.05);go=true;if(sw>=1)old=null}
 if(Math.abs(ct-clr)>.004){clr+=(ct-clr)*Math.min(1,dt*7);go=true}else clr=ct;
 if(auto){auto.t+=dt/auto.d;const e=1-Math.pow(1-Math.min(1,auto.t),3);yaw=auto.a+(auto.b-auto.a)*e;if(auto.t>=1)auto=null;go=true}
 else if(!drag&&Math.abs(vy)>.02){yaw+=vy*dt;vy*=Math.exp(-dt*2.6);go=true}
 const s=performance.now();draw();if((go||drag)&&(fc++<10||fc%12==0)){const px=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const c=performance.now()-s;if(c>26&&scale>.3){scale=Math.max(.3,scale*Math.max(.55,Math.sqrt(16/c)))}}
 if(go)need();else if(scale<1&&!drag&&!settle){settle=setTimeout(()=>{settle=0;if(raf||drag||old)return;const k=scale;scale=Math.min(1,k*1.45);draw();scale=k},160)}api.onturn&&api.onturn(yaw)}
let side=false,settle=0,fc=0;
api={init,need,set(f,quick){const n=pack(f);if(quick||!cur){cur=n;old=null;sw=1}else{if(!old||sw>.5)old=cur;cur=n;sw=0}last=performance.now();need()},gloss(v,q){ct=v;if(q)clr=v;last=performance.now();need()},turn(to,d=1.4){auto={a:yaw,b:to,t:0,d};last=performance.now();need()},swing(){const T=6.28319,a=side?.55:-.62;side=!side;const to=a+T*Math.round((yaw-a)/T);vy=0;auto={a:yaw,b:to,t:0,d:1.3};last=performance.now();need()},nudge(d){auto={a:yaw,b:yaw+d,t:0,d:.5};last=performance.now();need()},get yaw(){return yaw},
 shot(f,w,h,y=-.62){const k=scale,W=cv.width,H=cv.height;cv.width=w;cv.height=h;scale=1;const q=pack(f),z=Math.min(w/4.6,h/2.6);render(w,h,y,.36,q,q,1,1,[2*z/w,2*z/h,0,-.14]);const o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').drawImage(cv,0,0);cv.width=W;cv.height=H;scale=k;return o},
 bind(el){el.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,t:performance.now()};vy=0;auto=null;try{el.setPointerCapture(e.pointerId)}catch(_){}});el.addEventListener('pointermove',e=>{if(!drag)return;const n=performance.now(),d=(e.clientX-drag.x)*.0085;yaw+=d;vy=.6*vy+.4*d/Math.max(.008,(n-drag.t)/1000);drag.x=e.clientX;drag.t=n;need()});const u=()=>{if(!drag)return;if(performance.now()-drag.t>90)vy=0;vy=Math.max(-7,Math.min(7,vy));drag=null;last=performance.now();need()};el.addEventListener('pointerup',u);el.addEventListener('pointercancel',u)},
 watch(){new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){last=performance.now();need()}}).observe(cv);new ResizeObserver(()=>need()).observe(cv)}};return api})();
