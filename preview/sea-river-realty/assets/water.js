/* Where the river meets the sea: a small fluid simulation, with a boat that stirs it. */
(()=>{
const hero=document.querySelector('.sea'),cv=document.querySelector('#water'),boat=document.querySelector('#boat');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power'});
if(!g||!g.getExtension('EXT_color_buffer_float')){hero.classList.add('flat');return}
g.getExtension('OES_texture_float_linear');
const V=`#version 300 es
in vec2 q;out vec2 u;void main(){u=q*.5+.5;gl_Position=vec4(q,0,1);}`;
const N=`float h2(vec2 p){ivec2 i=ivec2(floor(p+.5));uint n=uint(i.x)*1597334677u^uint(i.y)*3812015801u;n=(n^(n>>15))*2246822519u;n^=n>>13;n*=3266489917u;return float((n^(n>>16))&0xffffffu)/16777215.;}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
`;
/* the place itself. s runs along the river, c across it; tall screens turn it on its side */
const G=N+`uniform float asp;
vec2 sc(vec2 u){float k=1.6-asp;return vec2((u.x*asp+(k>0.?k:k*.45))/1.6,u.y);}
float mid(float s){return .40+.075*sin(s*7.+2.2)-.03*s;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float land(vec2 u){vec2 p=sc(u);float n=fbm(p*7.),m=fbm(p*23.+9.);
 float w=.062+.10*smoothstep(.38,.72,p.x);
 float r=abs(p.y-mid(p.x)+(n-.5)*.06)-w;
 float coast=.735+.10*sin(p.y*3.4+.4)+(n-.5)*.09;float o=coast-p.x;
 float d=smin(r,o,.07);
 float ck=abs(p.y-mid(p.x)-.21*sign(p.y-mid(p.x))-.05*sin(p.x*19.)+(m-.5)*.03)-.016*smoothstep(.36,.60,p.x)+.05*smoothstep(.40,.34,p.x);
 if(p.x>.33)d=smin(d,ck,.02);
 vec2 il=p-vec2(.70,mid(.70)+.012);float isl=.036-length(il*vec2(.55,1.35))+(m-.5)*.045;
 d=max(d,isl);
 return d+(m-.5)*.012;}
`;
const S={
geo:G+`in vec2 u;out vec4 o;uniform vec2 px;
void main(){float d=land(u);vec2 p=sc(u);
 float oc=smoothstep(.56,.72,p.x);
 float sand=mix(.007,.021,oc),marsh=sand+mix(.030,.018,oc);
 vec2 q=p*150.;vec2 c=floor(q);float b=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 k=c+vec2(i,j);vec2 e=k+vec2(h2(k),h2(k+71.))-q;b=min(b,dot(e,e)*(.8+.7*h2(k+31.)));}
 float tr=1.-smoothstep(0.,.75,b);float sh=ns(q*.9+vec2(.35,-.35));float big=fbm(p*9.+4.);
 vec3 f=mix(vec3(.030,.095,.085),vec3(.085,.205,.150),tr*.75+big*.35-.12);f*=.80+.35*sh;
 vec3 ms=mix(vec3(.36,.40,.20),vec3(.56,.53,.27),fbm(p*40.));ms*=.86+.25*ns(p*260.);
 vec3 sd=mix(vec3(.87,.78,.60),vec3(.96,.90,.76),fbm(p*60.));
 vec3 k=mix(sd,ms,smoothstep(sand*.8,sand*1.25,d));k=mix(k,f,smoothstep(marsh*.85,marsh*1.2,d+(big-.5)*.012));
 k*=mix(.72,1.,smoothstep(0.,.006,d));
 o=vec4(k,clamp(.5+d*4.,0.,1.));}`,
/* velocity: carry, steer toward the river current, add eddies and the boat */
vel:G+`in vec2 u;out vec4 o;uniform sampler2D v,geo;uniform float dt,t;uniform vec4 bt;uniform vec2 bv;
void main(){float d=(texture(geo,u).a-.5)*.25;vec2 a=vec2(asp,1.);vec2 w=texture(v,u-texture(v,u).xy*dt/a).xy;
 vec2 p=sc(u);float e=.01;float sl=(mid(p.x+e)-mid(p.x-e))/(2.*e);vec2 dir=normalize(vec2(1.,sl));
 float rv=1.-smoothstep(.55,.95,p.x);vec2 tg=dir*.085*rv;
 vec2 z=u*a*5.;float E=.15;float n0=fbm(z+t*.05),nx=fbm(z+vec2(E,0)+t*.05),ny=fbm(z+vec2(0,E)+t*.05);
 tg+=vec2(ny-n0,n0-nx)/E*.085*smoothstep(.40,.7,p.x);
 w+=(tg-w)*min(1.,dt*.9);
 vec2 r=(u-bt.xy)*a;w+=(bv*1.5-w)*exp(-dot(r,r)/bt.z)*bt.w;
 w*=smoothstep(.004,-.006,d);o=vec4(w,0,1);}`,
div:`uniform sampler2D v;uniform vec2 px;in vec2 u;out vec4 o;
void main(){float l=texture(v,u-vec2(px.x,0)).x,r=texture(v,u+vec2(px.x,0)).x,b=texture(v,u-vec2(0,px.y)).y,t=texture(v,u+vec2(0,px.y)).y;o=vec4(.5*(r-l+t-b),0,0,1);}`,
prs:`uniform sampler2D v,dv;uniform vec2 px;in vec2 u;out vec4 o;
void main(){float s=texture(v,u-vec2(px.x,0)).x+texture(v,u+vec2(px.x,0)).x+texture(v,u-vec2(0,px.y)).x+texture(v,u+vec2(0,px.y)).x;o=vec4((s-texture(dv,u).x)*.25,0,0,1);}`,
sub:`uniform sampler2D v,dv;uniform vec2 px;in vec2 u;out vec4 o;
void main(){vec2 g=.5*vec2(texture(dv,u+vec2(px.x,0)).x-texture(dv,u-vec2(px.x,0)).x,texture(dv,u+vec2(0,px.y)).x-texture(dv,u-vec2(0,px.y)).x);o=vec4(texture(v,u).xy-g,0,1);}`,
/* dye.x: 0 river, 1 sea. dye.y: foam from the boat */
dye:G+`uniform sampler2D v,dv;uniform float dt,t,init;uniform vec4 bt;in vec2 u;out vec4 o;
void main(){vec2 a=vec2(asp,1.);vec2 p=sc(u);
 float n=fbm(p*6.+vec2(-t*.04,t*.02));float tg=smoothstep(.60,.86,p.x+(n-.5)*.42);
 if(init>.5){o=vec4(tg,0,0,1);return;}
 vec2 c=texture(v,u-texture(dv,u).xy*dt/a).xy;
 float k=.06+1.5*smoothstep(.42,.30,p.x)+.9*smoothstep(.95,1.05,p.x);
 c.x+=(tg-c.x)*min(1.,k*dt);c.y*=exp(-dt*.75);
 vec2 r=(u-bt.xy)*a;c.y=min(1.,c.y+exp(-dot(r,r)/(bt.z*.16))*bt.w*.8);o=vec4(c,0,1);}`,
show:N+`uniform sampler2D v,dv,geo;uniform float asp,t;uniform vec2 px;in vec2 u;out vec4 o;
void main(){vec4 G=texture(geo,u);float d=(G.a-.5)*.25;vec3 col=G.rgb;
 if(d<.004){vec2 a=vec2(asp,1.);vec2 c=texture(v,u).xy;vec2 w=texture(dv,u).xy;
 float cx=texture(v,u+vec2(px.x,0)).x-texture(v,u-vec2(px.x,0)).x,cy=texture(v,u+vec2(0,px.y)).x-texture(v,u-vec2(0,px.y)).x;
 float s=smoothstep(.08,.92,c.x);
 float sh=smoothstep(-.050,0.,d);
 vec3 rv=mix(vec3(.235,.150,.050),vec3(.76,.52,.17),sh*.8);
 vec3 se=mix(vec3(.018,.235,.285),vec3(.36,.74,.68),sh*.85);
 vec3 mdl=vec3(.40,.50,.27);
 col=s<.5?mix(rv,mdl,s*2.):mix(mdl,se,s*2.-1.);
 vec2 q=u*a*vec2(34.,46.)-w*2.;float e=.35;
 vec2 T=vec2(t*.32,t*.21);
 float n0=fbm(q+T)+.5*fbm(q*2.3-T*1.6),n1=fbm(q+T+vec2(e,0))+.5*fbm((q+vec2(e,0))*2.3-T*1.6),n2=fbm(q+T+vec2(0,e))+.5*fbm((q+vec2(0,e))*2.3-T*1.6);
 vec3 N3=normalize(vec3((n0-n1)*1.1-cx*2.2,(n0-n2)*1.1-cy*2.2,.9));
 float L=dot(N3,normalize(vec3(-.45,.6,.75)));col*=.55+.62*L;
 float sp=pow(max(dot(N3,normalize(vec3(-.30,.42,.95))),0.),60.);col+=vec3(1.,.93,.78)*sp*.20;
 float fr=smoothstep(.05,.42,length(vec2(cx,cy)));col+=vec3(.95,.86,.62)*fr*.17*smoothstep(.45,.8,n0);
 float su=s*smoothstep(-.034,-.004,d);float wv=sin(d*430.+t*1.1+fbm(u*a*9.)*7.);
 col=mix(col,vec3(.96,.98,.95),su*smoothstep(.45,.95,wv+n0*.5-.25)*.85);
 col=mix(col,vec3(.97,.98,.95),smoothstep(.12,.7,c.y*(.45+n0*.7))*.9);
 col=mix(col,G.rgb,smoothstep(-.0015,.0015,d));}
 o=vec4(col,1);}`};
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x};
const pr={};try{for(const k in S){const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,V));g.attachShader(p,sh(g.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n'+S[k]));g.bindAttribLocation(p,0,'q');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(k);const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n]=g.getUniformLocation(p,n)}pr[k]={p,u}}}catch(e){hero.classList.add('flat');return}
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
const tex=(w,h,f)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,f?g.RGBA16F:g.RGBA8,w,h,0,g.RGBA,f?g.HALF_FLOAT:g.UNSIGNED_BYTE,null);for(const [a,b] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);const o=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,o);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,o,w,h}};
const kill=o=>{g.deleteTexture(o.t);g.deleteFramebuffer(o.o)};
let W,H,asp,geo,v=[],d=[],p=[],dv,mask,mw,mh,q=1,time=0;
const run=(k,out,b,U)=>{const x=pr[k];g.useProgram(x.p);g.bindFramebuffer(g.FRAMEBUFFER,out?out.o:null);g.viewport(0,0,out?out.w:cv.width,out?out.h:cv.height);let i=0;for(const n in b){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,b[n].t);g.uniform1i(x.u[n],i++)}const s={asp,px:[1/W,1/H],t:time,...U};for(const n in s)if(x.u[n]){const a=s[n];a.length===2?g.uniform2fv(x.u[n],a):a.length===4?g.uniform4fv(x.u[n],a):g.uniform1f(x.u[n],a)}g.drawArrays(g.TRIANGLES,0,3)};
const B={x:.8,y:.4,vx:0,vy:0,a:0,tx:0,ty:0,w:0};let own=0,wp=0;
const at=(x,y)=>{const i=Math.max(0,Math.min(mw-1,x*mw|0)),j=Math.max(0,Math.min(mh-1,y*mh|0));return(mask[(j*mw+i)*4+3]/255-.5)*.25};
const route=()=>{const k=1.6-asp;return[[.80,.33],[.60,.30],[.52,.31],[.68,.52],[.85,.62],[.93,.80],[.95,.45],[.90,.20]].map(([x,y])=>[(x*1.6-(k>0?k:k*.45))/asp,y])};
const size=()=>{const r=hero.getBoundingClientRect(),dp=Math.min(devicePixelRatio||1,1.5)*q;cv.width=Math.max(2,r.width*dp|0);cv.height=Math.max(2,r.height*dp|0);asp=r.width/r.height;
[geo,dv,...v,...d,...p].forEach(o=>o&&kill(o));H=176;W=Math.round(H*asp);if(W>420){W=420;H=Math.round(W/asp)}
geo=tex(cv.width,cv.height,0);v=[tex(W,H,1),tex(W,H,1)];d=[tex(W,H,1),tex(W,H,1)];p=[tex(W,H,1),tex(W,H,1)];dv=tex(W,H,1);
run('geo',geo,{},{});mw=240;mh=Math.max(60,Math.round(240/asp));const m=tex(mw,mh,0);run('geo',m,{},{});mask=new Uint8Array(mw*mh*4);g.readPixels(0,0,mw,mh,g.RGBA,g.UNSIGNED_BYTE,mask);kill(m);
run('dye',d[0],{v:d[1],dv:v[0]},{dt:0,init:1,bt:[0,0,1,0]});const w=route()[0];B.x=w[0];B.y=w[1];B.vx=B.vy=0;for(let i=0;i<50;i++)step(.05,0)};
const step=(dt,k)=>{time+=dt;const bt=[B.x,B.y,.00035,k];
run('vel',v[1],{v:v[0],geo},{dt,bt,bv:[B.vx,B.vy]});v.reverse();run('div',dv,{v:v[0]},{});
for(let i=0;i<14;i++){run('prs',p[1],{v:p[0],dv},{});p.reverse()}run('sub',v[1],{v:v[0],dv:p[0]},{});v.reverse();
run('dye',d[1],{v:d[0],dv:v[0]},{dt,init:0,bt});d.reverse()};
const drive=dt=>{let tx,ty,mx=.34;if(own>0){tx=B.tx;ty=B.ty;if(!keys.size&&!down)own-=dt}else{const R=route(),r=R[wp%R.length];tx=r[0];ty=r[1];mx=.13;if(Math.hypot((tx-B.x)*asp,ty-B.y)<.06)wp++}
let ex=(tx-B.x)*asp,ey=ty-B.y,l=Math.hypot(ex,ey);const sp=Math.min(mx,l*2.2);let wx=l>.004?ex/l*sp:0,wy=l>.004?ey/l*sp:0;
B.vx+=(wx-B.vx)*Math.min(1,dt*3);B.vy+=(wy-B.vy)*Math.min(1,dt*3);
const e=.012,here=at(B.x,B.y);if(here>-.022){let gx=at(B.x+e/asp,B.y)-at(B.x-e/asp,B.y),gy=at(B.x,B.y+e)-at(B.x,B.y-e),m=Math.hypot(gx,gy)||1;gx/=m;gy/=m;const n=B.vx*gx+B.vy*gy;if(n>0){B.vx-=gx*n;B.vy-=gy*n;if(own<=0&&Math.hypot(B.vx,B.vy)<.03)wp++}const f=(here+.022)*4;B.vx-=gx*f;B.vy-=gy*f}
B.x=Math.max(.015,Math.min(.985,B.x+B.vx*dt/asp));B.y=Math.max(.03,Math.min(.97,B.y+B.vy*dt));
const s=Math.hypot(B.vx,B.vy);if(s>.012){let t=Math.atan2(B.vx,B.vy),k=t-B.a;k=Math.atan2(Math.sin(k),Math.cos(k));B.a+=k*Math.min(1,dt*6)}return Math.min(1,s*7)};
const place=()=>{boat.style.transform=`translate(${B.x*hero.clientWidth}px,${(1-B.y)*hero.clientHeight}px) rotate(${B.a}rad)`};
const show=()=>run('show',null,{v:d[0],dv:v[0],geo},{});
let last=0,on=true,slow=0,cnt=0,raf=0;const keys=new Set();let down=false;
const loop=n=>{raf=0;if(!on||document.hidden)return;const raw=last?(n-last)/1000:.016;last=n;const dt=Math.min(.033,raw);
if(keys.size){own=3;const s=.16;B.tx=B.x+((keys.has('ArrowRight')?s:0)-(keys.has('ArrowLeft')?s:0))/asp;B.ty=B.y+(keys.has('ArrowUp')?s:0)-(keys.has('ArrowDown')?s:0)}
const k=drive(dt);step(dt,k);show();place();
if(raw<.5){cnt++;if(raw>.034)slow++;if(cnt>70){if(slow>40&&q>.45){q*=.7;size()}cnt=slow=0}}
raf=requestAnimationFrame(loop)};
const go=()=>{if(!raf&&!still&&on&&!document.hidden){last=0;raf=requestAnimationFrame(loop)}};
const aim=e=>{const r=hero.getBoundingClientRect();B.tx=(e.clientX-r.left)/r.width;B.ty=1-(e.clientY-r.top)/r.height;own=2.5};
hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||down)aim(e)});
hero.addEventListener('pointerdown',e=>{down=true;aim(e)});for(const x of ['pointerup','pointercancel'])addEventListener(x,()=>down=false);
boat.addEventListener('keydown',e=>{if(/^Arrow/.test(e.key)){e.preventDefault();keys.add(e.key)}});boat.addEventListener('keyup',e=>keys.delete(e.key));boat.addEventListener('blur',()=>keys.clear());
new IntersectionObserver(e=>{on=e[0].isIntersecting;go()}).observe(hero);document.addEventListener('visibilitychange',go);
let rt,lw=0,lh=0;const fit=()=>{const w=hero.clientWidth,h=hero.clientHeight;if(w===lw&&Math.abs(h-lh)<90)return;lw=w;lh=h;size();show();place()};
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(fit,120)});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=false;hero.classList.add('flat')});
fit();if(still)for(let i=0;i<60;i++)step(.05,0),i===59&&show();hero.classList.add('live');go();
})();
