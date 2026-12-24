/* A glossy fender and door reflecting light tubes. Dents bend the reflections; pressing pops them out. */
(function(){
const cv=document.getElementById('panel'),root=document.documentElement,gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const Panel=window.Panel={ok:false,left:0};if(!gl){root.classList.add('nogl');return}
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS=`#version 300 es
precision highp float;out vec4 o;uniform vec2 res,off;uniform float zoom;uniform vec4 D[6];uniform vec3 E[6];uniform vec3 bump;
const float R=.36;const vec2 W=vec2(.56,-.47);
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float crease(float x){return .045+.05*x-.05*x*x;}
float gapx(float y){return .10-.10*(y+.1)*(y+.1)-.05*y;}
vec2 dent(vec2 p){vec2 g=vec2(0);for(int i=0;i<6;i++){float c=cos(E[i].x),s=sin(E[i].x);vec2 d=p-D[i].xy;vec2 q=vec2(c*d.x+s*d.y,-s*d.x+c*d.y);vec2 k=vec2(E[i].y,E[i].z);
 vec2 u=q/k;float e=exp(-dot(u,u))*D[i].z;vec2 gq=-2.*q/(k*k)*e;g-=vec2(c*gq.x-s*gq.y,s*gq.x+c*gq.y);}
 vec2 d=p-bump.xy;g+=-2.*d/.0121*exp(-dot(d,d)/.0121)*bump.z;return g;}
vec3 env(vec3 r,float px){
 float a=atan(r.y,max(r.z,.02));float b=r.x/max(r.z,.12);
 vec3 c=mix(vec3(.004,.007,.009),vec3(.05,.075,.085),smoothstep(-1.0,-.30,a));
 c+=vec3(1.0,1.3,1.4)*(exp(-pow((a+.20)/.035,2.))+.35*exp(-pow((a+.24)/.10,2.)))*smoothstep(-2.2,.2,b)*.8;
 c=mix(c,vec3(.02,.03,.036),smoothstep(-.13,.0,a));
 c+=vec3(.75,.95,1.)*smoothstep(1.15,2.1,a)*1.1;
 float w=fwidth(a);
 float ends=smoothstep(-1.75,-1.45,b)*smoothstep(2.1,1.8,b);
 float t=(a-.27)/.155;float n=floor(t);float f=abs(fract(t)-.5)*.155;
 if(n>=0.&&n<7.){float core=mix(smoothstep(.020+w,.020-w,f),.26,smoothstep(.05,.13,w));float glow=exp(-f/.017);c+=ends*(core*vec3(8.8,9.5,9.8)*(.72+.28*smoothstep(1.2,.3,a))+glow*vec3(.8,1.4,1.55));}
 return c;}
void main(){
 vec2 p=(gl_FragCoord.xy-.5*res)/res.y*zoom+off;float px=zoom/res.y;
 float yc=crease(p.x),dy=p.y-yc;
 /* profile: shoulder faces up, sharp line, tucked lower door */
 float up=.145+1.55*max(dy,0.)-.75*max(dy,0.)*max(dy,0.);
 float lo=-.20+.55*exp(dy*9.)*.35+.22*dy;
 float k=smoothstep(-.006,.006,dy);
 vec2 n2=vec2(.10*p.x,mix(lo,up,k));
 /* flared arch lip */
 vec2 q=p-W;float rd=length(q);float lip=exp(-pow((rd-R-.022)/.026,2.));float fl=smoothstep(R+.13,R+.03,rd);
 n2+=normalize(q+1e-5)*(fl*fl*.20+smoothstep(R+.034,R+.006,rd)*.55);
 n2-=dent(p)*step(R,rd);
 n2+=vec2(sin(p.x*31.+3.*sin(p.y*17.)),cos(p.y*43.+2.*sin(p.x*23.)))*.0005;
 /* door gap */
 float gx=p.x-gapx(p.y);float gd=abs(gx);n2.x+=sign(gx)*-.55*smoothstep(.0085,.0035,gd);
 vec3 n=normalize(vec3(n2,1.));
 vec3 v=normalize(vec3(p.x*.62,p.y*.35,-1.));vec3 r=reflect(v,n);
 float cosv=max(dot(-v,n),0.);float fr=.085+.915*pow(1.-cosv,5.);
 vec3 L=normalize(vec3(-.15,.9,.55));float df=max(dot(n,L),0.);
 vec3 deep=vec3(.0004,.009,.0135),mid=vec3(.006,.118,.160);
 vec3 paint=mix(deep,mid,df*1.15);
 float fk=h21(floor(gl_FragCoord.xy*.7));paint*=1.+.14*(fk-.5)*(.4+df);
 vec3 refl=env(r,px);
 vec3 c=paint*(.30+.85*pow(cosv,3.))*mix(.55,1.12,smoothstep(-.55,.10,p.y))+refl*fr*1.5;
 c*=mix(1.,.16,smoothstep(.0042+px,.0042-px,gd)*smoothstep(R-.002,R+.004,rd));
 c+=vec3(.20,.30,.33)*smoothstep(.0035,0.,abs(gx-.0068))*.5*smoothstep(-.5,.3,p.y);
 /* wheel well, tyre and rim */
 float ins=smoothstep(R+px,R-px,rd);
 if(ins>0.){vec2 wq=q-vec2(.0,-.035);float wr=length(wq);vec3 wc=vec3(.004,.007,.009);
  float ty=smoothstep(.305+px,.305-px,wr);float side=smoothstep(.305,.27,wr)*smoothstep(.222,.245,wr);
  float topl=.5+.5*wq.y/max(wr,.01);vec3 tc=vec3(.006,.008,.009)+vec3(.008,.012,.014)*side*topl*topl;tc+=vec3(.018,.024,.026)*smoothstep(.0022,0.,abs(wr-.262))*topl;
  wc=mix(wc,tc,ty);
  float rim=smoothstep(.222+px,.222-px,wr);float an=atan(wq.y,wq.x);float sp=abs(fract(an/6.28318*10.)-.5)*2.;float ww=.40+.30*smoothstep(.17,.05,wr)+.12*smoothstep(.16,.21,wr);
  float aa=px*9./max(wr,.02);float spoke=smoothstep(ww+aa,ww-aa,sp);spoke=max(spoke,smoothstep(.052+px,.052-px,wr));spoke=max(spoke,smoothstep(.204-px,.204+px,wr));
  float ed=smoothstep(ww-.16,ww,sp);vec3 metal=mix(vec3(.006,.010,.012),vec3(.045,.068,.078),topl*topl*topl)*(1.-.75*ed);metal+=vec3(.09,.13,.145)*smoothstep(.10,.0,abs(ww-sp-.10))*topl*topl*step(.052,wr)*step(wr,.204);
  metal+=vec3(.55,.68,.72)*smoothstep(.0028,0.,abs(wr-.215))*topl*topl;
  vec3 back=vec3(.003)+vec3(.016,.02,.022)*smoothstep(.165,.160,wr)*topl;
  rim*=1.;wc=mix(wc,mix(back,metal,spoke),rim);wc=mix(wc,vec3(.02,.09,.115),smoothstep(.026+px,.026-px,wr));
  wc*=mix(.35,1.,smoothstep(0.,.05,R-rd))*(.35+.65*smoothstep(.0,.21,q.y+.05));c=mix(c,wc,ins);}
 c=c*(1.+c*.12)/(1.+c*.62);c=pow(max(c,0.),vec3(.4545));
 c+=(h21(gl_FragCoord.xy)-.5)/200.;o=vec4(c,1.);}`;
const mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
let pr;try{pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,VS));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error('link')}catch(e){console.error(e);root.classList.add('nogl');return}
gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),uR=U('res'),uO=U('off'),uZ=U('zoom'),uD=U('D'),uE=U('E'),uB=U('bump');
/* x, y, depth, angle, length, width */
const SETS=[[[.33,.235,.0175,.35,.125,.080],[-.05,.165,.0115,-.5,.075,.052],[.585,.125,.0072,.1,.060,.045],[.165,.335,.0088,1.1,.070,.045]],
            [[.20,.20,.0175,-.25,.14,.066],[.47,.27,.0125,.8,.085,.055],[-.13,.27,.0105,.2,.070,.050],[.42,.115,.0066,0.,.055,.042]]];
let set=0,dents=[],W=0,H=0,zoom=1,off=[0,0],raf=0,last=0,hold=null,bump={x:0,y:0,z:0,tz:0},seen=true;
const load=()=>{dents=SETS[set%2].map(d=>({x:d[0]*(Panel.narrow?.78:1)+(Panel.narrow?.05:0),y:d[1],d:d[2],a:d[2],v:0,t:d[2],r:d[3],l:d[4],w:d[5],open:true}))};
const size=()=>{const r=cv.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,r.width<700?2:1.5);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);gl.viewport(0,0,cv.width,cv.height);
 const asp=W/H,was=Panel.narrow;Panel.narrow=innerWidth<=860;
 if(Panel.narrow){zoom=Math.max(.80,.80/asp*.98);off=[.27,.025]}else{zoom=Math.max(1,1.6/asp*.94);off=[.06*(asp-1.6),.035]}
 if(was!==Panel.narrow||!dents.length){const st=dents.map(d=>d.open);load();st.forEach((o,i)=>{if(!o){dents[i].open=false;dents[i].a=dents[i].t=0}})}
 wake();Panel.onsize&&Panel.onsize()};
const toWorld=(x,y)=>[(x-W/2)/H*zoom+off[0],(H/2-y)/H*zoom+off[1]];
Panel.toScreen=(x,y)=>[(x-off[0])/zoom*H+W/2,H/2-(y-off[1])/zoom*H];
const draw=()=>{gl.uniform2f(uR,cv.width,cv.height);gl.uniform2f(uO,off[0],off[1]);gl.uniform1f(uZ,zoom);const A=new Float32Array(24),B=new Float32Array(18).fill(1);dents.forEach((d,i)=>{A.set([d.x,d.y,d.a,0],i*4);B.set([d.r,d.l,d.w],i*3)});gl.uniform4fv(uD,A);gl.uniform3fv(uE,B);gl.uniform3f(uB,bump.x,bump.y,bump.z);gl.drawArrays(gl.TRIANGLES,0,3)};
const say=()=>{Panel.left=dents.filter(d=>d.open).length;Panel.onchange&&Panel.onchange(Panel.left,dents.filter(d=>d.open)[0])};
const near=(x,y)=>{let b=null,m=1e9;for(const d of dents){if(!d.open)continue;const k=Math.hypot(d.x-x,d.y-y)/(d.l*1.35+.03);if(k<m){m=k;b=d}}return m<1?b:null};
const pop=d=>{if(!d||!d.open)return;d.open=false;d.t=0;if(calm)d.a=0;say();wake()};
const push=d=>{if(!d||!d.open)return;d.t-=d.d*.5;if(d.t<=d.d*.12)pop(d);wake()};
function tick(t){raf=0;const dt=Math.min(.033,(t-last)/1000||.016);last=t;let live=false;
 if(hold){hold.t+=dt;if(hold.d&&hold.d.open&&hold.t>.22){hold.d.t-=hold.d.d*dt*2.2;if(hold.d.t<hold.d.d*.12){pop(hold.d);hold.d=near(hold.x,hold.y);hold.t=0}}live=true}
 for(const d of dents){if(calm){d.a=d.t;continue}const n=3,h=dt/n;for(let i=0;i<n;i++){d.v+=(-420*(d.a-d.t)-17*d.v)*h;d.a+=d.v*h}if(Math.abs(d.a-d.t)>1e-5||Math.abs(d.v)>1e-4)live=true;else{d.a=d.t;d.v=0}}
 const bz=bump.z;bump.z+=(bump.tz-bump.z)*(calm?1:Math.min(1,dt*9));if(Math.abs(bz-bump.z)>1e-6)live=true;
 if(seen)draw();if(live)wake()}
function wake(){if(!raf)raf=requestAnimationFrame(tick)}
const at=e=>{const r=cv.getBoundingClientRect();return toWorld(e.clientX-r.left,e.clientY-r.top)};
cv.addEventListener('pointermove',e=>{const[x,y]=at(e);if(e.pointerType==='mouse'){bump.x=x;bump.y=y;bump.tz=hold?.0030:.0012}if(hold){hold.x=x;hold.y=y;const d=near(x,y);if(d&&d!==hold.d){hold.d=d;hold.t=.1}}cv.style.cursor=near(x,y)?'grab':'';if(!calm||hold)wake()});
cv.addEventListener('pointerdown',e=>{if(e.button)return;const[x,y]=at(e),d=near(x,y);hold={x,y,d,t:0};bump.x=x;bump.y=y;bump.tz=.0030;push(d);wake()});
const up=()=>{hold=null;bump.tz=0;wake()};addEventListener('pointerup',up);addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>{if(!hold){bump.tz=0;wake()}});
cv.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pop(dents.find(d=>d.open))}});
Panel.all=()=>{const o=dents.filter(d=>d.open);o.forEach((d,i)=>calm?pop(d):setTimeout(()=>pop(d),i*170))};
Panel.again=()=>{set++;const s=SETS[set%2];load();dents.forEach(d=>{if(!calm){d.a=0}});say();wake()};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake()}).observe(cv);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();root.classList.add('nogl')});
Panel.dents=()=>dents;Panel.start=()=>{size();say();new ResizeObserver(size).observe(cv)};Panel.ok=true;
})();
