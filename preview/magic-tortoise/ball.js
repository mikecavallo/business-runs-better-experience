(()=>{
const $=s=>document.querySelector(s),first=$('.first'),cv=$('#c'),ballEl=$('#ball'),hint=$('#hint'),field=$('#field'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),wrap=a=>a-TAU*Math.round(a/TAU);
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`;
// The cloth remembers. rg: which way it was brushed, b: how deep the circle is worn, a: what springs back behind the ball.
const TR=`#version 300 es
precision highp float;uniform sampler2D M;uniform vec2 S;uniform vec4 b0;uniform vec4 b1;uniform float E,ease;out vec4 o;
void main(){vec4 m=texelFetch(M,ivec2(gl_FragCoord.xy),0);m.a*=ease;vec2 p=(gl_FragCoord.xy/S*2.-1.)*E,a=b0.xy,d=b0.zw-a;float t=clamp(dot(p-a,d)/max(dot(d,d),1e-9),0.,1.);float q=length(p-a-d*t);
float w=exp(-q*q*5.2)*step(1e-6,b1.z);m.rg=mix(m.rg,b1.xy,w*min(1.,b1.z*9.));m.b+=w*b1.z*b1.w*(1.-.55*m.b);m.b=min(m.b,1.);m.a=max(m.a,smoothstep(.80,.25,q)*step(1e-6,b1.z));o=m;}`;
const FS=lite=>`#version 300 es
precision highp float;precision highp samplerCube;out vec4 o;
uniform vec2 R,C;uniform float D,f,Dc,sp,cp,A,E,By,vel,th,shade,top;uniform vec2 B;uniform mat3 Q;uniform sampler2D M,felt,nap;uniform samplerCube W;
const vec3 L=vec3(-.797,.438,-.416);const vec3 SUN=vec3(3.5,2.62,1.72);const vec3 SKY=vec3(.34,.42,.62);
float h1(vec2 p){p=fract(p*vec2(.1031,.11369));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
float n2(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h1(i),h1(i+vec2(1,0)),u.x),mix(h1(i+vec2(0,1)),h1(i+1.),u.x),u.y);}
float edge(float x){return -5.1-.05*x+.07*sin(x*.9+1.);}
vec4 mem(vec2 g){return texture(M,g/E*.5+.5);}
float H(vec2 g){ // height of the cloth
 vec4 m=mem(g);float h=.045*sin(g.x*.62+1.3*sin(g.y*.45))+.035*sin(g.y*.95-g.x*.3+2.);
 h+=-.34*m.b+.40*m.b*(1.-m.b)*smoothstep(0.,.25,m.b)-.13*m.a*(1.-.5*m.b);
 vec2 v=g-B;float d=length(v);vec2 u=vec2(-sin(th),cos(th))*sign(vel+1e-5);float s=abs(vel),fr=dot(v,u)/max(d,.001),an=atan(v.y,v.x);
 h-=.16*exp(-d*d*1.7);h+=.12*exp(-pow((d-.98)/.27,2.));
 float front=smoothstep(.05,.85,fr)*s;
 h+=front*(.21*exp(-pow((d-1.06)/.21,2.))+.085*sin((d+.10*sin(an*6.+1.)+.05*sin(an*13.))*15.-1.)*exp(-max(d-1.05,0.)*1.9)*smoothstep(.9,1.25,d));
 h-=.07*s*smoothstep(.1,.9,-fr)*exp(-pow((d-1.1)/.4,2.));
 if(d<.97)h=min(h,By-sqrt(1.-d*d));
 float e=edge(g.x)-g.y;h-=smoothstep(-.25,.7,e)*.30;return h;}
float ballShadow(vec3 P){vec3 O=vec3(B.x,By,B.y)-P;float al=dot(O,L);if(al<0.)return 1.;float d=length(O-L*al);float w=.045+.10*al;return smoothstep(1.-w*1.1,1.+w*1.6,d);}
float pool(vec2 g){ // where the window lets the morning in
 float l=smoothstep(-4.6,-1.7,g.x+.22*g.y+shade)*(1.-.72*smoothstep(1.9,5.4,g.y-.25*g.x));l*=1.-.45*smoothstep(3.2,6.5,g.x);return .10+.90*l;}
vec3 room(vec3 ro,vec3 rd){ // out of focus behind: boards, then the wall
 vec3 c=vec3(0);float zw=-13.5;float t=(-1.5-ro.y)/rd.y;vec3 P=ro+rd*t;if(rd.y>=0.||P.z<zw){t=(zw-ro.z)/rd.z;P=ro+rd*t;}
 float y=P.y+1.5;vec2 g=P.xz;
 float bd=g.y*.9+.3;float pl=mix(h1(vec2(floor(bd),3.)),h1(vec2(floor(bd)+1.,3.)),smoothstep(.72,1.,fract(bd)));
 vec3 fl=vec3(.100,.050,.024)*(.72+.5*pl)*(.9+.2*n2(g*vec2(.5,2.)));
 float sx=g.x+.9*(g.y+9.);float win=smoothstep(.1,1.,sx+1.2)*smoothstep(5.4,4.1,sx)*smoothstep(-12.3,-11.,g.y)*smoothstep(-5.6,-7.,g.y);win*=1.-.62*(smoothstep(.45,.1,abs(sx-1.9))+.0)*.9;
 fl=fl*(SKY*.34+SUN*win*.95)+vec3(.02,.014,.01)*win;
 vec3 wl=vec3(.060,.070,.108)*(SKY*.55+vec3(.60,.36,.19)*exp(-y*.55-pow((g.x-2.6)/4.6,2.))*1.05);wl*=.86+.14*smoothstep(-9.,6.,g.x);
 float k=smoothstep(-.16,.30,y-.02);float onw=smoothstep(zw+.55,zw-.02,P.z);c=mix(fl,wl,max(k,onw*.9));c*=1.-.45*exp(-pow((P.z-zw)*1.1,2.)-y*3.)*(1.-k);return c;}
float ggx(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(3.1416*d*d);}
vec3 cloth(vec3 P,float dep){
 vec2 g=P.xz;float e=.028;float h0=P.y;vec3 N=normalize(vec3(H(g-vec2(e,0))-H(g+vec2(e,0)),2.*e,H(g-vec2(0,e))-H(g+vec2(0,e))));
 vec4 m=mem(g);float b=m.b,nb=smoothstep(.02,.42,b);float rr=length(g);vec2 rad=g/max(rr,.01),tg=vec2(-rad.y,rad.x);
 float foc=Dc-.4;float bl=abs(dep-foc);float bias=clamp((bl-1.3)*.62,0.,3.6);
 vec2 dx=dFdx(g),dy=dFdy(g);float sc=exp2(bias)*.62;const float T=.66;
 mat2 r1=mat2(.829,.559,-.559,.829);vec2 wp=vec2(n2(g*1.1),n2(g*1.1+9.))*.16;
 vec3 a1=textureGrad(felt,(g+wp)*T,dx*T*sc,dy*T*sc).rgb,${lite?'tx=a1;':'a2=textureGrad(felt,r1*g*T*.63+.37,r1*dx*T*.63*sc,r1*dy*T*.63*sc).rgb;float mx=smoothstep(.35,.65,n2(g*.8+4.));vec3 tx=mix(a1,a2,mx*.75);'}vec2 s1=(tx.rg-.5)*2.;
 float an=atan(g.y,g.x),per=floor(6.2832*A*T+.5)/6.2832;vec2 pu=vec2(an*per,rr*T*1.15);vec2 pdx=vec2(dot(dx,tg)/max(rr,.3)*per,dot(dx,rad)*T*1.15),pdy=vec2(dot(dy,tg)/max(rr,.3)*per,dot(dy,rad)*T*1.15);
 vec3 c1=textureGrad(nap,pu,pdx*sc,pdy*sc).rgb;vec2 s2=(c1.r-.5)*2.*tg+(c1.g-.5)*2.*rad;
 float tuft=sin(rr*34.+1.6*sin(an*3.)+1.1*sin(an*7.+2.))*.5+.5;
 float mn=nb*.88;vec2 s=mix(s1,s2,mn);float fh=mix(tx.b,c1.b,mn);s+=rad*cos(rr*34.+1.6*sin(an*3.)+1.1*sin(an*7.+2.))*.20*b*exp(-bias*.5);
 vec3 n=normalize(N+vec3(s.x,0.,s.y)*.72);vec3 V=normalize(vec3(0.,Dc*sp,Dc*cp)-P);
 float sh=ballShadow(P+vec3(0,.02,0));float sf=1.;for(int i=1;i<${lite?4:6};i++){float t=float(i)*float(i)*${lite?'.060':'.030'}+.03;vec3 q=P+L*t;sf=min(sf,1.-smoothstep(-.015,.075,H(q.xz)-q.y)*.85);}
 float pl=pool(g);float lit=sh*sf*pl;
 vec3 col=vec3(.017,.036,.128)*(.34+1.30*fh)*(.86+.28*n2(g*2.3))*(.92+.16*n2(g*.5));
 vec2 dir=m.rg/max(length(m.rg),.45);float lean=dot(dir,normalize(L.xz));
 float dif=max((dot(n,L)+.12)/1.12,0.);float v=length(g-B);float ao=mix(1.,smoothstep(.42,1.75,v),.80);ao*=1.-.30*b*smoothstep(1.,.2,abs(rr-A)*2.);
 vec3 c=col*(SUN*dif*lit*(1.-.62*lean*nb)+SKY*(.42+.25*n.y)*ao);
 // wool lit from behind glows at its tips
 float nv=max(dot(n,V),0.);c+=col*SUN*pow(1.-nv,2.4)*lit*.85*fh+vec3(.10,.12,.17)*pow(1.-nv,4.)*ao*.22*(.3+pl);
 // combed nap shines like satin where it lies across the light
 vec3 Tn=normalize(vec3(dir.x,.10,dir.y)+vec3(s.x,0.,s.y)*.42-N*dot(N,vec3(dir.x,0.,dir.y)));vec3 Hh=normalize(L+V);float th_=dot(Tn,Hh);float an_=pow(max(1.-th_*th_,0.),15.)*smoothstep(.15,.75,length(m.rg));
 c+=vec3(.50,.58,.86)*SUN*an_*nb*(.30+1.15*b)*lit*(.06+.50*fh*fh)*(.45+.55*tuft)*.80*max(dot(N,L)*2.0+.1,0.);
 // warm light from the lit side of the wood, falling on the wool beside it
 vec2 bv=g-B;c+=col*vec3(3.6,1.5,.45)*exp(-dot(bv+vec2(.95,.5),bv+vec2(.95,.5))*1.6)*.42*pl;
 c*=mix(.22,1.,smoothstep(-.02,.24,length(P-vec3(B.x,By,B.y))-1.));float ed=edge(g.x);float hem=exp(-pow((g.y-ed-.62)/.045,2.))*(.6+.4*step(.35,fract(g.x*3.4)));c*=1.-.42*hem*exp(-bias*.3);
 return c;}
vec3 wood(vec3 n,vec3 V,vec3 P){
 vec3 q=Q*n;vec3 w=texture(W,q).rgb;float lu=dot(w,vec3(.3,.6,.1));w=mix(vec3(lu),w,.80)*vec3(1.10,1.06,1.0);
 float pl=pool(B);float nl=dot(n,L);float wr=smoothstep(-.34,1.,nl);float dl=wr*wr*(.55+.45*wr)*1.06; // a tall window is a wide light: long, soft falloff
 float low=smoothstep(-.85,.25,n.y+.10);float occ=mix(.10,1.,low);
 vec3 lB=vec3(-.52,-.62,-.30);float bn=max(dot(n,normalize(vec3(-.45,-.72,.42)))*.6+.4,0.);
 vec3 amb=SKY*(.34+.40*max(n.y,0.))+vec3(.16,.20,.34)*.55*max(.35-n.y,0.);
 vec3 bounce=vec3(.95,.62,.42)*bn*bn*.50+vec3(.90,.44,.20)*pow(max(dot(n,normalize(vec3(.72,-.25,.35))),0.),2.)*.30;
 vec3 c=w*(SUN*dl*pl*1.02+(amb+bounce*pl)*occ);
 vec3 Hh=normalize(L+V);float nh=max(dot(n,Hh),0.),nv=max(dot(n,V),0.);float fr=.040+.96*pow(1.-nv,5.);float ro=.36+.10*(1.-lu*2.);
 vec3 rf=reflect(-V,n);float gl=smoothstep(.02,.30,lu);
 float sp1=ggx(nh,ro*ro*1.9)*.050+ggx(nh,.50)*.045;c+=SUN*sp1*max(nl+.15,0.)*pl*mix(.45,1.,gl);
 // the window itself, rubbed soft in the finish
 vec3 wd=normalize(vec3(-.74,.60,-.02));vec3 wx=normalize(cross(vec3(0,1,0),wd)),wy=cross(wd,wx);float fz=dot(rf,wd);vec2 wq=vec2(dot(rf,wx),dot(rf,wy))/max(fz,.05);float wi=step(0.,fz)*smoothstep(.44,.10,abs(wq.x))*smoothstep(.60,.18,abs(wq.y));wi*=1.-.35*smoothstep(.10,.0,abs(wq.x));
 c+=vec3(1.,.90,.74)*wi*.135*pl*mix(.5,1.,gl)*(.6+fr*3.);
 vec3 env=mix(vec3(.05,.07,.15),vec3(.26,.30,.40),smoothstep(-.3,.8,rf.y));env+=SUN*.10*smoothstep(.1,-.5,rf.y)*pl;c+=env*fr*.62*occ;
 return c;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D-C;vec3 ro=vec3(0.,Dc*sp,Dc*cp),rd=normalize(vec3(p.x,-p.y*cp-f*sp,p.y*sp-f*cp));
 vec3 bc=vec3(B.x,By,B.y),oc=ro-bc;float bb=dot(oc,rd),disc=bb*bb-dot(oc,oc)+1.;float miss=length(oc-rd*bb),px=Dc/(f*D);float tb=-bb-sqrt(max(disc,0.));float cov=1.-smoothstep(1.-px*1.3,1.+px*.7,miss);
 vec3 c=vec3(0);float tc=1e5;bool hit=false;
 if(rd.y<-.02){float t0=(.34-ro.y)/rd.y,t1=(-.62-ro.y)/rd.y;float dt=(t1-t0)/${lite?'10.':'16.'},t=t0,pd=.3,d=.3;
  for(int i=0;i<${lite?11:17};i++){vec3 P=ro+rd*t;d=P.y-H(P.xz);if(d<0.){hit=true;break;}pd=d;t+=dt;}
  if(hit){float a=t-dt,b=t;for(int i=0;i<${lite?3:4};i++){float m=mix(a,b,pd/(pd-d));vec3 P=ro+rd*m;float e=P.y-H(P.xz);if(e<0.){b=m;d=e;}else{a=m;pd=e;}}tc=mix(a,b,pd/(pd-d));vec3 P=ro+rd*tc;if(P.z<edge(P.x)-.20)hit=false;}}
 if(hit){vec3 P=ro+rd*tc;if(cov<.999||tb>tc-.25)c=cloth(P,tc);float fd=smoothstep(.17,-.06,edge(P.x)-P.z);if(fd<.999)c=mix(room(ro,rd),c*mix(.35,1.,fd),fd);}else {c=room(ro,rd);}
 if(!hit)c*=mix(min(1.,.042/max(dot(c,vec3(.3,.6,.1)),.001)),1.,smoothstep(top-6.,top+30.,R.y-gl_FragCoord.y/D)); // keeps the phone number readable over the sunlit boards
 if(cov>0.){vec3 P=ro+rd*(disc>0.?tb:-bb);vec3 n=normalize(P-bc);float fz=0.;if(hit)fz=(texture(felt,(ro+rd*tc).xz*.8).b-.5)*.30;float in_=smoothstep(-.03,.03,tc-tb+fz-.02);float cr=mix(1.,smoothstep(-.02,.50,tc-tb),.80);c=mix(c,wood(n,normalize(ro-P),P)*cr,cov*in_);}
 vec2 vg=(gl_FragCoord.xy/D)/R-.5;c*=1.-.55*dot(vg,vg);
 c*=1.12;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(h1(gl_FragCoord.xy+.5)-.5)/170.;o=vec4(c,1);}`;
let lite=matchMedia('(max-width:860px),(pointer:coarse)').matches||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4;
let gl=null,P,Tp,U={},T2={},tex=[],fbo=[],cur=0,MS=lite?384:768,W,H,q=1,G={},th=2.72,w=0,lag=0,hold=null,auto=!still,dirty=true,seen=true,run=false,live=false,last=0,acc=0,cnt=0,cutAt=0,wasSlow=false,turned=0,rounds=0,Q=[1,0,0,0,1,0,0,0,1],msgT=0,lap=0,settle=0,vs=0,key=0,art=null,ready=false,paintedA=0;
const NB=240,bins=new Float32Array(NB),K=.245;
const load=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src='assets/'+u});
const T0=performance.now(),info={level:'still',t0:T0,log:[]},note=(m,x)=>info.log.push([Math.round(performance.now()-T0),m,...(x===undefined?[]:[x])]);
const frame=()=>new Promise(r=>requestAnimationFrame(r)),idle=()=>new Promise(r=>window.requestIdleCallback?requestIdleCallback(r,{timeout:600}):setTimeout(r,60));
async function setup(){gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true});if(!gl||gl.isContextLost())return'no WebGL 2';
 const dbg=gl.getExtension('WEBGL_debug_renderer_info'),name=String(gl.getParameter(dbg?dbg.UNMASKED_RENDERER_WEBGL:gl.RENDERER));if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name))return'software drawing';
 const par=gl.getExtension('KHR_parallel_shader_compile'),mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},pr=f=>{const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);return p};
 P=pr(FS(lite));Tp=pr(TR);const t=performance.now();while(par&&!(gl.getProgramParameter(P,par.COMPLETION_STATUS_KHR)&&gl.getProgramParameter(Tp,par.COMPLETION_STATUS_KHR))){if(performance.now()-t>6000)return'slow to prepare';await new Promise(r=>setTimeout(r,30));if(!gl)return'context lost'}
 for(const p of[P,Tp])if(!gl.getProgramParameter(p,gl.LINK_STATUS)){if(!gl.isContextLost())console.warn(gl.getProgramInfoLog(p));return'shader'}
 U={};T2={};for(const n of['R','C','D','f','Dc','sp','cp','A','E','By','vel','th','shade','top','B','Q','M','felt','nap','W'])U[n]=gl.getUniformLocation(P,n);for(const n of['M','S','b0','b1','E','ease'])T2[n]=gl.getUniformLocation(Tp,n);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 if(!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')))return'no float buffers';tex=[];fbo=[];cur=0;gl.activeTexture(gl.TEXTURE0);
 for(let i=0;i<2;i++){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,MS,MS,0,gl.RGBA,gl.HALF_FLOAT,null);for(const k of['MIN_FILTER','MAG_FILTER'])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl.LINEAR);for(const k of['WRAP_S','WRAP_T'])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl.CLAMP_TO_EDGE);
  const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);tex.push(t);fbo.push(f)}
 paintedA=0;upload();return''}
function upload(){const an=gl.getExtension('EXT_texture_filter_anisotropic'),[fe,na,wo]=art;[fe,na].forEach((im,i)=>{gl.activeTexture(gl.TEXTURE1+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,lite?2:4)});
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_CUBE_MAP,gl.createTexture());const n=wo.width,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');for(let i=0;i<6;i++){x.drawImage(wo,0,i*n,n,n,0,0,n,n);gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,c)}gl.generateMipmap(gl.TEXTURE_CUBE_MAP);gl.texParameteri(gl.TEXTURE_CUBE_MAP,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(an)gl.texParameterf(gl.TEXTURE_CUBE_MAP,an.TEXTURE_MAX_ANISOTROPY_EXT,4);gl.activeTexture(gl.TEXTURE0)}
function size(){const b=first.getBoundingClientRect();W=b.width;H=b.height;const small=W<861;let S,A,phi,cx,cy,shade=0;
 if(small){const f=field.getBoundingClientRect(),h=f.height-26,top=f.top-b.top;phi=.56;A=clamp(1.62*Math.min(1.35,W/390),1.62,2.1);S=Math.min((W/2-9)/(A+1),h/3.62);A=clamp((W/2-9)/S-1,1.62,2.3);cx=W/2;cy=top+h*.60;shade=6}
 else{phi=.45;A=2.12;S=Math.min(W*.107,H*.196);cx=W*.70;const sp=Math.sin(phi),cp=Math.cos(phi);let lo=0;for(let t=2;t<4.4;t+=.05){const k=S*11/(11-(.7*sp+A*Math.sin(t)*cp));lo=Math.min(lo,(A*Math.cos(t)-1)*k)}let tr=0;const rg=document.createRange();for(const e of first.querySelectorAll(".say h1,.say>p")){rg.selectNodeContents(e);tr=Math.max(tr,rg.getBoundingClientRect().right-b.left)}cx=Math.max(cx,tr+18-lo);cy=H*.612}
 const top=small?first.querySelector('.act').getBoundingClientRect().bottom-b.top+6:-99;G={S,A,top,sp:Math.sin(phi),cp:Math.cos(phi),Dc:11,f:S*11,cx,cy,small,shade,E:A+1.9};res();if(gl&&ready&&paintedA!==A)repaint();dirty=true;kick()}
const res=()=>{const d=G.D=clamp(devicePixelRatio||1,lite?1.25:1.5,lite?1.6:2)*(G.small?1:Math.min(1,Math.sqrt(1.6e6/(W*H))))*q;cv.width=Math.round(W*d);cv.height=Math.round(H*d)};
const at=t=>[G.A*Math.cos(t),G.A*Math.sin(t)],bin=t=>((Math.floor(t/TAU*NB)%NB)+NB)%NB;
const depth=()=>{let s=0;for(let i=-4;i<5;i++)s+=bins[bin(th+i*TAU/NB)];return s/9};
const proj=(x,y,z)=>{const d=G.Dc-(y*G.sp+z*G.cp),k=G.f/d;return[G.cx+x*k,G.cy-(y*G.cp-z*G.sp)*k,k]};
let by=.66;const ballY=()=>.70-.22*depth();
function stroke(t0,t1,dir,add,ease){const a=at(t0),b=at(t1),m=(t0+t1)/2;gl.bindFramebuffer(gl.FRAMEBUFFER,fbo[1-cur]);gl.viewport(0,0,MS,MS);gl.useProgram(Tp);gl.bindTexture(gl.TEXTURE_2D,tex[cur]);gl.uniform1i(T2.M,0);gl.uniform2f(T2.S,MS,MS);gl.uniform1f(T2.E,G.E);gl.uniform1f(T2.ease,ease);gl.uniform4f(T2.b0,a[0],a[1],b[0],b[1]);gl.uniform4f(T2.b1,-Math.sin(m)*dir,Math.cos(m)*dir,Math.abs(t1-t0)*G.A*1.29,add);gl.drawArrays(gl.TRIANGLES,0,3);cur=1-cur;gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
function wear(t0,t1,add){const n=Math.max(1,Math.ceil(Math.abs(t1-t0)/TAU*NB)),d=Math.abs(t1-t0)/n*G.A*1.29;for(let i=0;i<n;i++){const k=bin(t0+(t1-t0)*(i+.5)/n);/* one bin gathers what passes over it */bins[k]=Math.min(1,bins[k]+add*(1-.55*bins[k])*Math.abs(t1-t0)/n/(TAU/NB))}}
// after a resize or a lost context the circle is laid again as deep as it was
function repaint(){let avg=0;for(const b of bins)avg+=b/NB;gl.bindFramebuffer(gl.FRAMEBUFFER,fbo[cur]);gl.clear(gl.COLOR_BUFFER_BIT);bins.fill(0);paintedA=G.A;const add=avg?Math.min(.9,avg*1.15):.32;const n=lite?72:120;for(let i=0;i<n;i++){stroke(th-TAU+i*TAU/n,th-TAU+(i+1)*TAU/n,1,add,0);wear(i*TAU/n,(i+1)*TAU/n,add)}by=ballY()}
function roll(d){const s=d*G.A,x=Math.cos(th),z=Math.sin(th),c=Math.cos(s),sn=Math.sin(s),k=1-c; // turn about the level axis square to its travel
 const M=[x*x*k+c,-z*sn,x*z*k,z*sn,c,-x*sn,x*z*k,x*sn,z*z*k+c],o=Q,n=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)n.push(o[i*3]*M[j*3]+o[i*3+1]*M[j*3+1]+o[i*3+2]*M[j*3+2]);Q=n}
const say=(t,s=0)=>{if(hint.textContent!==t)hint.textContent=t;msgT=s};
const num=['','One slow circle.','Two slow circles.','Three slow circles.','Four slow circles.','Five slow circles.'];
function step(dt){let acc=0,c=.95;
 if(hold){lag=wrap(hold.t-th-hold.o);if(Math.abs(lag)>.56)slip();else{acc=lag/.56*2.9;c=2.5}}
 else if(key){acc=key*1.7;c=2.5}
 else if(auto){acc=(.34-w)*1.2;c=0;lap+=w*dt;if(lap>TAU)auto=false}
 w+=(acc-w*c)*dt;w=clamp(w,-1.6,1.6);if(!hold&&!key&&!auto&&Math.abs(w)<.006)w=0;
 vs+=(clamp(w/.34,-1,1)-vs)*(1-Math.exp(-dt*4));const d=w*dt;if(d){const o=th;roll(d);th+=d;wear(o,th,K);stroke(o,th,Math.sign(d),K,Math.exp(-dt/1.3));settle=6;
  if(hold||key){turned+=d;if(Math.abs(turned)>=TAU){turned=0;rounds++;say(rounds<6?num[rounds]:rounds+' slow circles.',3.5)}}}
 else if(settle>0){settle-=dt;stroke(th,th,1,0,Math.exp(-dt/1.3))}
 by+=(ballY()-by)*(1-Math.exp(-dt*6));
 if(msgT>0&&(msgT-=dt)<=0)say(hold?'That’s it. Keep it slow.':'Take the ball. Lead it round, slowly.');
 return!!(w||hold||key||auto||msgT>0||settle>0)}
function slip(){hold=null;ballEl.classList.remove('on');turned=0;say('Too quick. It slipped your hand.',4)}
function draw(){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.useProgram(P);gl.bindTexture(gl.TEXTURE_2D,tex[cur]);['M','felt','nap','W'].forEach((n,i)=>gl.uniform1i(U[n],i));const[x,z]=at(th);
 gl.uniform2f(U.R,W,H);gl.uniform2f(U.C,G.cx,G.cy);for(const k of['D','f','Dc','sp','cp','A','E','shade','top'])gl.uniform1f(U[k],G[k]);gl.uniform1f(U.By,by);gl.uniform1f(U.vel,vs);gl.uniform1f(U.th,th%TAU);gl.uniform2f(U.B,x,z);gl.uniformMatrix3fv(U.Q,true,Q);gl.drawArrays(gl.TRIANGLES,0,3);
 const[sx,sy,k]=proj(x,by,z);ballEl.style.width=ballEl.style.height=2*k+'px';ballEl.style.transform=`translate(${sx-k}px,${sy-k}px)`}
// keeps watch while it runs: below about 24 frames a second it first draws smaller, and if that does not help the still comes back
function slowed(gap,t){acc+=gap;cnt++;if(acc<400&&gap<300)return false;const bad=acc/cnt>42;acc=cnt=0;if(!bad){wasSlow=false;return false}
 if(!cutAt){cutAt=t;q*=.6;res();wasSlow=true;note('slow: drew smaller');return false}
 if(t-cutAt<3000||wasSlow){stop('slow');return true}wasSlow=true;return false}
// if no frame comes at all, a timer notices
let dog=0,raf=0;const guard=()=>{clearTimeout(dog);dog=setTimeout(()=>{const was=last;setTimeout(()=>{if(run&&live&&last===was&&!document.hidden)stop('stuck')},250)},700)};
function tick(t){if(!gl||!live||!seen||document.hidden){run=false;clearTimeout(dog);return}guard();const gap=last?t-last:16;last=t;if(slowed(gap,t))return;
 let dt=Math.min(.1,gap/1000),m=false;const n=Math.ceil(dt/.02);for(let i=0;i<n;i++)m=step(dt/n)||m;if(m||dirty){dirty=false;draw();stat.n++}if(m)raf=requestAnimationFrame(tick);else{run=false;clearTimeout(dog)}}
const stat={n:0};function kick(){if(!run&&gl&&live&&seen&&!document.hidden&&W){run=true;last=acc=cnt=0;guard();raf=requestAnimationFrame(tick)}}
let lostWhy='';function stop(why){const g=gl;lostWhy=why;gl=null;live=ready=run=false;hold=null;key=w=0;ballEl.classList.remove('on');first.classList.remove('live');info.level='still';note('still',why);if(g&&!g.isContextLost()&&why!=='context lost'){const x=g.getExtension('WEBGL_lose_context');if(x)setTimeout(()=>x.loseContext(),900)}}
// Hidden trial: a small picture first, so a slow machine is never asked for a big one, then full-size frames against the clock.
const px=new Uint8Array(4),timed=()=>{const a=performance.now();draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);return performance.now()-a};
async function trial(scale,limit){q=.2*scale;res();if(timed()>400)return 1e3;await frame();if(!gl)return 1e3;const s=timed();if(s>limit*1.6)return s*9;
 q=scale;res();timed();const a=[];for(let i=0;i<6;i++){await frame();if(!gl)return 1e3;a.push(timed())}a.sort((x,y)=>x-y);return a[3]}
async function begin(){try{
 if(navigator.connection&&navigator.connection.saveData)return note('still','data saver');
 art=art||await Promise.all(['felt.webp','nap.webp','wood.webp'].map(load));await idle();
 const why=await setup();if(!gl&&why!=='no WebGL 2')return;if(why)return stop(why);note('prepared',lite?'light':'full');
 ready=true;size();let ms=await trial(1,lite?13:9);if(!gl)return;note('trial ms',+ms.toFixed(1));
 if(ms>9&&!lite){lite=true;gl.deleteProgram(P);const w2=await setup();if(w2)return stop(w2);repaint();ms=await trial(1,13);if(!gl)return;note('light trial ms',+ms.toFixed(1))}
 if(ms>13&&ms<40){ms=await trial(.7,13);if(!gl)return;note('smaller trial ms',+ms.toFixed(1))}
 if(!gl)return;if(ms>13)return stop('too slow');
 info.level=lite?'light':'full';size();draw();await frame();if(!gl)return;live=true;first.classList.add('live');note('live',info.level);dirty=true;kick()}catch(e){if(gl)stop('error')}}
const angle=e=>{const b=first.getBoundingClientRect(),x=e.clientX-b.left-G.cx,y=e.clientY-b.top-G.cy,dy=-y*G.cp-G.f*G.sp,dz=y*G.sp-G.f*G.cp,k=(by-G.Dc*G.sp)/Math.min(dy,-1);return Math.atan2(G.Dc*G.cp+dz*k,x*k)};
ballEl.addEventListener('pointerdown',e=>{if(e.button||!live)return;e.preventDefault();ballEl.setPointerCapture(e.pointerId);const t=angle(e);hold={t,o:wrap(t-th)};auto=false;turned=0;ballEl.classList.add('on');say('That’s it. Keep it slow.');kick()});
ballEl.addEventListener('pointermove',e=>{if(hold)hold.t=angle(e)});
const drop=()=>{if(!hold)return;hold=null;ballEl.classList.remove('on');if(msgT<=0)say('Take the ball. Lead it round, slowly.')};ballEl.addEventListener('pointerup',drop);ballEl.addEventListener('pointercancel',drop);
ballEl.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();if(!key){turned=0;say('That’s it. Keep it slow.')}key=k;auto=false;kick()}});ballEl.addEventListener('keyup',()=>key=0);ballEl.addEventListener('blur',()=>key=0);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(gl)stop('context lost')});let again=0;cv.addEventListener('webglcontextrestored',()=>{if(!gl&&again++<2&&lostWhy==='context lost')begin()});
window.__mt={info,time(n){const a=performance.now(),x=new Uint8Array(4);for(let i=0;i<n;i++)draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,x);return(performance.now()-a)/n},run(s,k=1){key=k;auto=false;for(let i=0;i<s*50;i++)step(.02);key=0;dirty=true;kick()},stat,at:t=>{const[x,z]=at(t);return proj(x,by,z)},get th(){return th},get w(){return w},get hold(){return!!hold},get ready(){return live},get depth(){return depth()},get G(){return G},get q(){return q}};
begin();
new ResizeObserver(size).observe(first);document.fonts.ready.then(size);new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){dirty=true;kick()}}).observe(first);document.addEventListener('visibilitychange',()=>{clearTimeout(dog);cancelAnimationFrame(raf);run=false;dirty=true;kick()});
})();
