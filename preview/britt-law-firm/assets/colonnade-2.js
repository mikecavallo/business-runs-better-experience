// Seven fluted stone columns, one for each area of law on the firm's homepage. The camera walks past them as the page scrolls; dragging moves the sun.
(function(){
// Drawn off screen and copied to the page. Computers without a graphics card draw small while things move, then sharpen the picture in narrow strips.
const cv=document.getElementById('stage'),root=document.documentElement;let off=document.createElement('canvas'),gl=off.getContext('webgl2',{antialias:true,alpha:false}),soft=false;if(!gl){root.classList.add('nogl');return}
{const x=gl.getExtension('WEBGL_debug_renderer_info');soft=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):'');if(soft){const l=gl.getExtension('WEBGL_lose_context');if(l)l.loseContext();off=document.createElement('canvas');gl=off.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:true});if(!gl){root.classList.add('nogl');return}}}
const out=cv.getContext('2d',{alpha:false}),px=new Uint8Array(4);
const NAMES=['CRIMINAL LAW','FAMILY LAW','PERSONAL INJURY','COLLECTIONS','BUSINESS','REAL ESTATE','MILITARY LAW'],calm=matchMedia('(prefers-reduced-motion: reduce)').matches,GAP=3.5,TOP=7.1;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,nm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const mm=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
const VS=`#version 300 es
precision highp float;precision highp int;
layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in float m;uniform mat4 VP;uniform float ox;out vec3 w,N;flat out float M;void main(){w=a+vec3(ox,0,0);N=n;M=m;gl_Position=VP*vec4(w,1);}`;
const FS=`#version 300 es
precision highp float;precision highp int;
uniform vec3 S,eye,sunC,skyC;uniform float id;uniform sampler2D tx;in vec3 w,N;flat in float M;out vec4 o;
float hh(vec2 p){uvec2 q=uvec2(ivec2(floor(p)))*uvec2(1597334673u,3812015801u);uint n=(q.x^q.y)*1597334673u;return float(n>>8)/16777215.;}
float vn(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(p),hh(p+vec2(1,0)),f.x),mix(hh(p+vec2(0,1)),hh(p+1.),f.x),f.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.1+3.)*.27+vn(p*4.3+9.)*.15+vn(p*9.1)*.08;}
float shade(vec3 p){vec2 h=S.xz;float L=length(h);h/=L;float ta=S.y/L,s=1.;
 if(p.z<.69){float y=p.y+(.72-p.z)/max(S.z,.03)*S.y;s*=1.-smoothstep(${(TOP-.12).toFixed(2)},${(TOP+.12).toFixed(2)},y);}
 for(int i=0;i<7;i++){if(float(i)==id)continue;vec2 d=vec2(float(i)*${GAP.toFixed(1)},0.)-p.xz;float t=dot(d,h);if(t<=0.)continue;float q=abs(d.x*h.y-d.y*h.x),y=p.y+t*ta,k=.012+t*.022;
  if(y<${(TOP+1).toFixed(1)}){float r=mix(.56,.47,clamp((y-1.4)/5.4,0.,1.));r=mix(r,.74,smoothstep(6.45,6.75,y));s*=mix(1.,smoothstep(r-k,r+k,q),smoothstep(1.,1.2,y));float b=.8*(abs(h.x)+abs(h.y));if(t<1.25&&y<1.05){vec2 iv=1./(h+vec2(1e-5)),A=(d-.8)*iv,B=(d+.8)*iv;float t0=max(min(A.x,B.x),min(A.y,B.y)),t1=min(max(A.x,B.x),max(A.y,B.y));if(t1>max(t0,.0))s=0.;}else s*=mix(smoothstep(b-k,b+k,q),1.,smoothstep(1.05-k,1.05+k,y));}}
 return s;}
void main(){vec3 n=normalize(N),V=normalize(eye-w),c;float ao=1.,sp=.05;vec2 u=n.y>.6?w.xz:abs(n.x)>.7?w.zy:w.xy;
 float g=fb(u*1.3)*.6+fb(u*7.)*.4;c=vec3(.592,.612,.60)*(.74+.44*g);
 vec2 fw=fwidth(u);float far=clamp(1.-max(fw.x,fw.y)*14.,0.,1.);
 if(M<.5){ // wall, laid in courses
  float r=floor(w.y/.72);vec2 b=vec2(w.x/1.65+mod(r,2.)*.5,w.y/.72),f=fract(b);vec2 e=min(f,1.-f)*vec2(1.65,.72);float j=smoothstep(.0,.022,min(e.x,e.y));c*=mix(1.,mix(.55,1.,j)*(.93+.14*hh(floor(b))),far);n=normalize(n+vec3((f.x<.5?-1.:1.)*(1.-smoothstep(0.,.03,e.x)),(f.y<.5?-1.:1.)*(1.-smoothstep(0.,.03,e.y)),0)*.5*far);ao*=mix(.6,1.,smoothstep(0.,1.6,w.y))*mix(.5,1.,smoothstep(7.1,5.2,w.y));
 }else if(M<1.5){ // portico floor and steps
  if(n.y>.6){vec2 b=w.xz/vec2(1.75,1.4),f=fract(b),e=min(f,1.-f)*vec2(1.75,1.4);c*=mix(1.,mix(.6,1.,smoothstep(0.,.016,min(e.x,e.y)))*(.88+.2*hh(floor(b)+4.)),far);sp=.16;if(w.y>-.05){ao*=mix(.55,1.,smoothstep(-3.6,-2.2,w.z));for(int i=0;i<7;i++){vec2 d=abs(w.xz-vec2(float(i)*${GAP.toFixed(1)},0.))-.8;ao*=mix(.5,1.,smoothstep(0.,.55,length(max(d,0.))));}}else ao*=mix(.62,1.,fract((w.z-1.75)/.42+.02));}else ao*=.82;
 }else if(M<2.5){ // brick walk
  vec2 q=w.xz*vec2(4.6,9.2);q.x+=mod(floor(q.y),2.)*.5;vec2 f=fract(q),e=min(f,1.-f)/vec2(4.6,9.2);float k=hh(floor(q));vec3 br=mix(vec3(.40,.205,.15),vec3(.56,.31,.225),k)*(.8+.4*fb(w.xz*9.));vec3 mo=vec3(.55,.51,.45);c=mix(mix(br,vec3(.46,.27,.20),.6),mix(mo,br,smoothstep(.004,.013,min(e.x,e.y))),far);ao*=mix(.6,1.,smoothstep(3.,3.7,w.z));sp=.03;
 }else if(M<3.5){ // columns
  ao*=mix(.62,1.,smoothstep(1.0,1.6,w.y))*mix(.62,1.,smoothstep(7.1,6.3,w.y));if(w.y<1.05)ao=mix(.75,1.,smoothstep(0.,.35,w.y));float rr=length(w.xz-vec2(id*${GAP.toFixed(1)},0.));if(w.y>1.55&&w.y<6.4)ao*=mix(.62,1.,smoothstep(.0,.055,rr-(mix(.56,.47,(w.y-1.4)/5.4)-.062)));
  if(n.z>.97&&w.y<.98&&w.y>.12){vec2 t=vec2((w.x-id*${GAP.toFixed(1)})/1.5+.5,(id+ (.92-w.y)/.76)/8.);vec2 e=vec2(1./1024.,1./1024.);float ld=max(0.,log2(max(fwidth(t.x)*1024.,.001)));float h=textureLod(tx,t,max(.8,ld)).r,hx=textureLod(tx,t+vec2(e.x*1.5,0),max(1.1,ld)).r-textureLod(tx,t-vec2(e.x*1.5,0),max(1.1,ld)).r,hy=textureLod(tx,t+vec2(0,e.y*1.5),max(1.1,ld)).r-textureLod(tx,t-vec2(0,e.y*1.5),max(1.1,ld)).r;n=normalize(n+vec3(hx,-hy,0)*1.5);c*=mix(1.,.33,smoothstep(.25,.8,h));}
 }else if(M<4.5){ // beam with the firm's name
  ao*=.95;if(n.z>.97&&w.y>7.62&&w.y<8.5){vec2 t=vec2((w.x+.6)/11.4,(7.+(8.46-w.y)/.80)/8.);if(t.x>0.&&t.x<1.){float ld=max(0.,log2(max(fwidth(t.x)*1024.,.001)));float h=textureLod(tx,t,ld).r;float a1=1./1024.;float hx=textureLod(tx,t+vec2(a1,0),ld+.5).r-textureLod(tx,t-vec2(a1,0),ld+.5).r,hy=textureLod(tx,t+vec2(0,a1),ld+.5).r-textureLod(tx,t-vec2(0,a1),ld+.5).r;n=normalize(n+vec3(hx,-hy,0)*1.3);c*=mix(1.,.3,smoothstep(.25,.8,h));}}
 }else{c*=.62;ao*=.55;}
 float nl=max(dot(n,S),0.),s=nl>0.?shade(w+n*.012):0.;
 vec3 amb=skyC*(.42+.34*max(n.z,0.)+.24*max(n.y,0.))+sunC*vec3(.95,.86,.74)*.12*(.5-.5*n.y+.35*max(n.z,0.));if(w.z<.3)amb*=mix(.56,1.,smoothstep(-3.4,1.,w.z));
 vec3 L=c*(amb*ao+sunC*nl*s*mix(ao,1.,.6));vec3 H=normalize(S+V);L+=sunC*pow(max(dot(n,H),0.),24.)*sp*s;
 float d=length(eye-w);L=mix(L,skyC*.95+sunC*.10,(1.-exp(-max(d-14.,0.)*.022))*.8);
 L=L*(1.+L*.10)/(1.+L*.62);L=pow(max(L,0.),vec3(1./2.05));L+=(hh(gl_FragCoord.xy)-.5)/255.;o=vec4(L,1);}`;
const SKV=`#version 300 es
precision highp float;layout(location=0)in vec3 a;out vec2 p;void main(){p=a.xy;gl_Position=vec4(a.xy,.9999,1);}`,SKF=`#version 300 es
precision highp float;uniform vec3 sunC,skyC;uniform float hz;in vec2 p;out vec4 o;void main(){float y=clamp((p.y-hz)*.8,0.,1.);vec3 L=mix(skyC*1.05+sunC*.14,skyC*vec3(.62,.78,1.)*.85,y);float x=p.x*3.;float tr=hz+.035+.05*(sin(x*2.1)*.5+sin(x*5.3+1.)*.28+sin(x*13.)*.13+sin(x*31.)*.07);if(p.y<tr)L=mix(vec3(.10,.14,.085),vec3(.17,.22,.13),clamp((p.y-hz)*9.,0.,1.))*(skyC+sunC*.35);L=L*(1.+L*.10)/(1.+L*.62);o=vec4(pow(L,vec3(1./2.05)),1);}`;
const prog=(v,f)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)&&!gl.isContextLost())console.warn(gl.getShaderInfoLog(h))}gl.linkProgram(p);const u={};if(gl.getProgramParameter(p,gl.LINK_STATUS))for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}else return null;return{p,u}};
const P=prog(VS,FS),K=prog(SKV,SKF);if(!P||!K){root.classList.add('nogl');return}
// ---- geometry
const mesh=()=>({v:[],i:[]}),quad=(g,a,b,c,d,n,m)=>{const k=g.v.length/7;for(const p of [a,b,c,d])g.v.push(...p,...n,m);g.i.push(k,k+1,k+2,k,k+2,k+3)};
const box=(g,x0,x1,y0,y1,z0,z1,m)=>{quad(g,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],m);quad(g,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],m);quad(g,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],m);quad(g,[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],m);quad(g,[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],m);quad(g,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],m)};
const up=g=>{const o={n:g.i.length,a:gl.createVertexArray()};gl.bindVertexArray(o.a);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(g.i),gl.STATIC_DRAW);[[0,3,0],[1,3,12],[2,1,24]].forEach(([l,s,f])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,28,f)});return o};
const hall=mesh(),X0=-16,X1=46;
box(hall,X0,X1,0,TOP,-4,-3.6,0);box(hall,X0,X1,-.2,0,-3.6,1.33,1);for(let i=0;i<3;i++)box(hall,X0,X1,-.8,-.2*(i+1),1.33,1.75+i*.42,1);
quad(hall,[X0-30,-.8,40],[X1+30,-.8,40],[X1+30,-.8,2],[X0-30,-.8,2],[0,1,0],2);
box(hall,X0,X1,TOP,TOP+.42,-.68,.68,4);box(hall,X0,X1,TOP+.42,TOP+.5,-.74,.74,4);box(hall,X0,X1,TOP+.5,TOP+1.42,-.68,.68,4);
for(const [y0,y1,z] of [[1.42,1.52,.78],[1.52,1.64,.92],[1.64,1.9,1.18],[1.9,2.02,1.28]])box(hall,X0,X1,TOP+y0,TOP+y1,-z,z,4);for(let x=X0;x<X1;x+=.36)box(hall,x,x+.2,TOP+1.5,TOP+1.63,.7,1.06,4);
box(hall,X0,X1,TOP,TOP+.2,-3.6,-.68,5);
const col=mesh();box(col,-.8,.8,0,.1,-.8,.8,3);box(col,-.75,.75,.1,.95,-.75,.75,3);box(col,-.8,.8,.95,1.05,-.8,.8,3);box(col,-.74,.74,6.92,TOP,-.74,.74,3);
{const pr=[];const arc=(cy,r0,ry,rx,a0,a1,n)=>{for(let i=0;i<=n;i++){const a=mix(a0,a1,i/n);pr.push([cy+Math.sin(a)*ry,r0+Math.cos(a)*rx,0])}},H=Math.PI/2;
arc(1.15,.67,.1,.1,-H,H,9);pr.push([1.27,.655,0]);for(let i=1;i<6;i++)pr.push([1.27+.09*i/6,.655-.065*Math.sin(i/6*Math.PI)-.03*i/6,0]);pr.push([1.36,.62,0]);arc(1.42,.6,.06,.06,-H,H,8);pr.push([1.485,.6,0],[1.51,.59,0]);
for(let i=0;i<=22;i++){const t=i/22,y=1.54+t*4.9;pr.push([y,.56-.09*Math.pow(t,1.6),Math.min(1,Math.min(i,22-i)/1.5)])}
pr.push([6.47,.50,0],[6.52,.505,0],[6.525,.48,0],[6.62,.48,0]);for(let i=0;i<=8;i++){const a=i/8*H;pr.push([6.64+.27*Math.sin(a*.98),.5+.2*(1-Math.cos(a)),0])}pr.push([6.92,.71,0]);
const SG=240,F=20,rad=(p,t)=>{if(!p[2])return p[1];const s=Math.abs(Math.sin(t*F/2));return p[1]-.062*p[2]*Math.sqrt(Math.max(0,1-Math.pow(1-cl((s-.13)/.87),2)))};
const b=col.v.length/7,W=SG+1;for(let j=0;j<pr.length;j++)for(let i=0;i<=SG;i++){const t=i/SG*Math.PI*2,p=pr[j],r=rad(p,t),dt=.008,rt=(rad(p,t+dt)-rad(p,t-dt))/(2*dt),a=pr[Math.max(0,j-1)],c=pr[Math.min(pr.length-1,j+1)],dy=(c[0]-a[0])||1e-4,dr=rad(c,t)-rad(a,t),ct=Math.cos(t),st=Math.sin(t);const T=[rt*ct-r*st,0,rt*st+r*ct],U=[dr*ct,dy,dr*st];let n=nm(cr(U,T));if(n[0]*ct+n[2]*st<0&&Math.abs(n[1])<.9)n=n.map(v=>-v);col.v.push(r*ct,p[0],r*st,...n,3)}
for(let j=0;j<pr.length-1;j++)for(let i=0;i<SG;i++){const q=b+j*W+i;col.i.push(q,q+W,q+1,q+1,q+W,q+W+1)}}
const HALL=up(hall),COL=up(col),SKY=up({v:[-1,-1,0,0,0,0,0,3,-1,0,0,0,0,0,-1,3,0,0,0,0,0],i:[0,1,2]});
// ---- carved lettering
const tex=gl.createTexture();const letters=()=>{const c=document.createElement('canvas');c.width=1024;c.height=1024;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,1024);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';const put=(s,y,sz,mw)=>{x.font=`600 ${sz}px Cinzel,Georgia,serif`;const k=Math.min(1,mw/x.measureText(s).width);x.font=`600 ${sz*k}px Cinzel,Georgia,serif`;x.fillText(s,512,y)};
NAMES.forEach((s,i)=>{const a=s.split(' ');if(a.length>1&&s.length>9){x.save();x.translate(0,i*128+64);x.scale(1,.76*1024/(1.5*128*8)*1.0*1.0);x.restore();}
x.save();const r=(1.5/1024)/(.76/128);x.translate(512,i*128+64);x.scale(1,r);x.translate(-512,0);if(a.length>1){put(a[0],-112,190,900);put(a.slice(1).join(' '),112,190,900)}else put(s,8,170,900);x.restore()});
x.save();const r=(11.4/1024)/(.80/128);x.translate(512,7*128+64);x.scale(1,r);x.translate(-512,0);put('THE BRITT LAW FIRM, P.C.',2,62,980);x.restore();
gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);tv++;kick()};
// ---- camera stops, one for each text panel
const wide=()=>innerWidth>860,at=i=>i*GAP;
const STOP={hero:()=>wide()?{e:[-4.7,.55,8.2],t:[3.9,3.75,-.6],f:50,sx:0,sy:0}:{e:[-2.7,.5,9.6],t:[1.75,3.3,-.6],f:58,sx:0,sy:-.12},
first:()=>wide()?{e:[-2.6,1.5,6.6],t:[3.3,2.2,-1.6],f:44,sx:-.24,sy:0}:{e:[-1.9,1.2,7.6],t:[1.9,2.6,-1],f:52,sx:0,sy:.2}};
const near=i=>wide()?{e:[at(i)-1.75,1.25,4.5],t:[at(i),1.42,0],f:42,sx:-.42,sy:-.06}:{e:[at(i)-1.35,1.3,6],t:[at(i),1.35,0],f:44,sx:0,sy:.47};
STOP.four=()=>wide()?{e:[at(1.6),1.55,8.6],t:[at(3.55),1.75,0],f:44,sx:-.34,sy:-.05}:{e:[at(2.35),1.35,9.6],t:[at(3.5),1.6,0],f:56,sx:0,sy:.42};
STOP.end=()=>wide()?{e:[at(6)+3.4,.6,8.8],t:[at(4.3),3.7,-.5],f:48,sx:-.2,sy:0}:{e:[at(6)+2.4,.5,9.4],t:[at(4.6),3.8,-.5],f:56,sx:0,sy:.1};
const get=k=>/^\d$/.test(k)?near(+k):STOP[k]();
const lerp=(a,b,t)=>({e:a.e.map((v,i)=>mix(v,b.e[i],t)),t:a.t.map((v,i)=>mix(v,b.t[i],t)),f:mix(a.f,b.f,t),sx:mix(a.sx,b.sx,t),sy:mix(a.sy,b.sy,t)});
let W=0,H=0,D=1,cam=null,sun=calm?-.88:-1.3,goal=sun,peek=null,pk=0,dirty=true,raf=0,slow=0,stops=[],vp;if(soft)sun=-.88;
const A={sun:-.88,on:null};
const measure=()=>{const y=scrollY,ih=innerHeight;stops=[...document.querySelectorAll('[data-cam]')].map(e=>{const r=e.getBoundingClientRect();return{k:e.dataset.cam,a:r.top+y-ih*(wide()?.42:.50),b:r.bottom+y-ih*(wide()?.62:.85)}});stops.forEach(s=>{if(s.b<s.a)s.b=s.a=(s.a+s.b)/2});if(stops[0])stops[0].a=-1e6,stops[0].b=Math.max(0,stops[0].b*.12);kick()};
const want=()=>{const y=scrollY;if(!stops.length)return get('hero');for(let i=0;i<stops.length;i++){const s=stops[i];if(y<=s.b||i===stops.length-1)return get(s.k);const n=stops[i+1];if(y<n.a){const t=(y-s.b)/Math.max(1,n.a-s.b);if(calm)return get(t<.5?s.k:n.k);return lerp(get(s.k),get(n.k),t*t*(3-2*t))}}};
const size=()=>{const r=cv.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,W<760?1.75:1.6,slow?.75:9);cv.width=off.width=Math.round(W*D);cv.height=off.height=Math.round(H*D);acc=null;key='';kick()};
const kick=()=>{dirty=true;if(!raf)raf=requestAnimationFrame(frame)};
function matrix(c){const f=nm(c.t.map((v,i)=>v-c.e[i])),s=nm(cr(f,[0,1,0])),u=cr(s,f),V=[s[0],u[0],-f[0],0,s[1],u[1],-f[1],0,s[2],u[2],-f[2],0,-dot(s,c.e),-dot(u,c.e),dot(f,c.e),1],a=W/H,g=1/Math.tan(c.f*Math.PI/360),n=.2,z=120;return mm([g/a,0,0,0,0,g,0,0,-c.sx,-c.sy,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0],V)}
let last=0,seen=true,q=.6,key='',tv=0,acc=null,fine=-1,strips=6,bad=0,light=null,warm=false;const J=[[0,0],[.25,.5],[-.25,-.5],[.5,-.25]];
// one full drawing; x0 to x1 limits it to a strip of the picture, and columns outside the strip are left out
function scene(c,w,h,x0,x1){const [S,sc,sk]=light,m=matrix(c);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
gl.useProgram(P.p);gl.uniformMatrix4fv(P.u.VP,false,m);gl.uniform3fv(P.u.S,S);gl.uniform3fv(P.u.eye,c.e);gl.uniform3fv(P.u.sunC,sc);gl.uniform3fv(P.u.skyC,sk);gl.uniform1i(P.u.tx,0);gl.bindTexture(gl.TEXTURE_2D,tex);
gl.bindVertexArray(COL.a);for(let i=0;i<7;i++){if(soft){let a=9,b=-9,near=false;for(const dx of[-.85,.85])for(const y of[0,TOP])for(const z of[-.85,.85]){const X=i*GAP+dx,k=m[3]*X+m[7]*y+m[11]*z+m[15],v=(m[0]*X+m[4]*y+m[8]*z+m[12])/k;if(k<.3)near=true;a=Math.min(a,v);b=Math.max(b,v)}if(!near&&(b<x0||a>x1))continue}gl.uniform1f(P.u.id,i);gl.uniform1f(P.u.ox,i*GAP);gl.drawElements(gl.TRIANGLES,COL.n,gl.UNSIGNED_INT,0)}
gl.bindVertexArray(HALL.a);gl.uniform1f(P.u.id,-1);gl.uniform1f(P.u.ox,0);gl.drawElements(gl.TRIANGLES,HALL.n,gl.UNSIGNED_INT,0);
const f=nm(c.t.map((v,i)=>v-c.e[i]));gl.useProgram(K.p);gl.uniform3fv(K.u.sunC,sc);gl.uniform3fv(K.u.skyC,sk);gl.uniform1f(K.u.hz,-f[1]/Math.tan(c.f*Math.PI/360)+c.sy);gl.bindVertexArray(SKY.a);gl.drawElements(gl.TRIANGLES,3,gl.UNSIGNED_INT,0)}
// at rest: the same picture at full size, one strip a frame, then three more passes to smooth the edges
function sharpen(now){raf=0;if(!W||!seen)return;if(dirty){frame(now);return}const w=cv.width,h=cv.height,p=Math.floor(fine/strips),n=fine%strips,x=Math.round(w*n/strips),x2=Math.round(w*(n+1)/strips);
gl.enable(gl.SCISSOR_TEST);gl.scissor(x,0,x2-x,h);scene({...cam,sx:cam.sx+2*J[p][0]/w,sy:cam.sy+2*J[p][1]/h},w,h,x/w*2-1,x2/w*2-1);gl.disable(gl.SCISSOR_TEST);gl.readPixels(x,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);A.draws++;
if(n===strips-1){if(!acc){acc=document.createElement('canvas');acc.width=w;acc.height=h}const g=acc.getContext('2d');g.globalCompositeOperation=p?'lighter':'copy';g.globalAlpha=.25;g.drawImage(off,0,0);if(!p)out.drawImage(off,0,0);if(p===3)out.drawImage(acc,0,0)}
fine=++fine<strips*4?fine:-1;if(fine>=0)raf=requestAnimationFrame(sharpen);last=performance.now()}
function frame(now){raf=0;if(!W||!seen)return;const dt=Math.min(soft?.15:.05,(now-last)/1000||.016);last=now;let run=false;
const T=want();if(peek!==null){const q=near(peek);pk=calm?1:cl(pk+dt*2.2);Object.assign(T,lerp(T,q,pk*pk*(3-2*pk)));if(pk<1)run=true}else pk=0;
if(!cam||calm)cam=T;else{const k=1-Math.exp(-dt*7),c=lerp(cam,T,k),df=Math.hypot(...c.e.map((v,i)=>v-T.e[i]),...c.t.map((v,i)=>v-T.t[i]))+Math.abs(c.sx-T.sx)+Math.abs(c.sy-T.sy);cam=df<.002?T:c;if(df>=.002)run=true}
const ds=goal-sun;if(Math.abs(ds)>.0015&&!calm){sun+=ds*(1-Math.exp(-dt*(A.held?14:1.7)));run=true}else sun=goal;A.sun=sun;
const al=.36+.34*Math.cos(sun*1.15),S=nm([Math.sin(sun)*Math.cos(al),Math.sin(al),Math.cos(sun)*Math.cos(al)]),lo=cl((Math.abs(sun)-.2)/1.0),sc=[mix(2.3,2.62,lo),mix(2.2,2.06,lo),mix(2.04,1.5,lo)],sk=[mix(.52,.46,lo),mix(.64,.54,lo),mix(.78,.68,lo)];
light=[S,sc,sk];vp=matrix(cam);
if(!soft){scene(cam,cv.width,cv.height,-1,1);out.drawImage(off,0,0);A.draws++}
else if(!warm){warm=true;scene(cam,16,16,-1,1);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);kick();return}
else{const k=[...cam.e,...cam.t,cam.f,cam.sx,cam.sy,sun,cv.width,cv.height,tv].map(v=>v.toFixed(4)).join();if(k!==key){key=k;const w=Math.max(2,Math.round(cv.width*q)),h=Math.max(2,Math.round(cv.height*q)),t0=performance.now();scene(cam,w,h,-1,1);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const t=performance.now()-t0;out.drawImage(off,0,off.height-h,w,h,0,0,cv.width,cv.height);A.draws++;fine=0;strips=cl(Math.ceil(t/(q*q)/80),3,12);if(t>130)q=Math.max(.3,q*.8);else if(t<45)q=Math.min(.8,q*1.12);bad=t>450&&q<=.3?bad+1:0;if(bad>4){root.classList.add('nogl');document.querySelectorAll('.four button').forEach(b=>b.disabled=true);seen=false;W=0;return}}}
if(!A.ready){A.ready=true;root.classList.add('lit')}if(A.on)A.on(sun);dirty=false;
if(soft){if(run)kick();else if(fine>=0&&!raf)raf=requestAnimationFrame(sharpen);return}
if(run){if(dt>=.05&&!slow&&++A.late>8){slow=1;size()}else if(dt<.05)A.late=0;kick()}}
A.late=0;A.draws=0;A.soft=soft;A.set=(v,h)=>{goal=cl(v,-1.3,1.3);A.held=!!h;kick()};A.peek=i=>{peek=i;pk=0;kick()};
A.hit=(x,y)=>{const r=cv.getBoundingClientRect(),px=(x-r.left)/r.width*2-1,py=1-(y-r.top)/r.height*2;let b=-1,bd=1e9;const pj=(X,Y,Z)=>{const o=[0,1,3].map(k=>vp[k]*X+vp[4+k]*Y+vp[8+k]*Z+vp[12+k]);return[o[0]/o[2],o[1]/o[2],o[2]]};for(let i=0;i<7;i++){const a=pj(at(i)-.78,.4,.3),c=pj(at(i)+.78,.4,.3),t=pj(at(i),TOP,0),g=pj(at(i),0,.8);if(a[2]<.3)continue;if(px>=Math.min(a[0],c[0])&&px<=Math.max(a[0],c[0])&&py<=t[1]&&py>=g[1]&&a[2]<bd){bd=a[2];b=i}}return b};
A.shot=()=>{A.set(A.sun,true);sun=goal;frame(performance.now());return cv.toDataURL('image/webp',.86)};
window.stage=A;letters();if(document.fonts&&document.fonts.load)document.fonts.load('600 100px Cinzel','LAW').then(letters).catch(()=>{});
addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{size();measure()});new ResizeObserver(()=>{measure()}).observe(document.body);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)kick()}).observe(cv);
off.addEventListener('webglcontextlost',e=>{e.preventDefault();root.classList.add('nogl')});
size();measure();goal=-.88;kick();
})();
