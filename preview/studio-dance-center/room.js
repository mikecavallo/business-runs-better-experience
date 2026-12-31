/* The six letters of STUDIO in a mirrored dance room. Drag one and the others copy it, one beat behind. */
(()=>{const box=document.querySelector('.room'),cv=box&&box.querySelector('canvas');if(!cv)return;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl){box.classList.add('flat');return}
const META=[["S",1902,3800,0.7272],["T",1902,3800,0.7098],["U",1902,3800,0.8014],["D",1900,3800,0.7917],["I",1902,3800,0.2485],["O",1900,3800,0.9979]];
let ZM=-1.7;const TOP=1.92;
const COMMON=`#version 300 es
precision highp float;precision highp int;`;
/* one function describes the room; the floor, the mirror and the shine on the letters all use it */
const ROOM=`
uniform float uChase,uGlow,ZM;
const float TOP=${TOP},ZF=9.,SX=8.,CE=3.5;
const vec3 RED=vec3(.72,.018,.012);
float led(vec2 p,float s){float x=mod(p.x,.1)-.05;float pulse=1.+uGlow*2.2*pow(.5+.5*cos(p.x*2.2-uChase),6.);return (exp(-(x*x+p.y*p.y)/(.00016*s))*2.4+exp(-abs(p.y)*22./s)*.5+exp(-abs(p.y)*5.)*.09)*pulse;}
vec3 hills(vec2 p,vec3 wall){float a=.62+.46*sin(p.x*.95+.7)+.12*sin(p.x*2.3),b=.22+.34*sin(p.x*1.15+2.9)+.08*sin(p.x*2.7);
 vec3 c=mix(wall,RED,smoothstep(.02,-.02,p.y-a));return mix(c,RED*.55,smoothstep(.02,-.02,p.y-b));}
vec3 blue(vec3 p){vec3 a=p-vec3(-2.9,.1,ZM+.1),b=p-vec3(3.1,.1,ZM+.1);return vec3(.05,.32,1.)*(exp(-dot(a,a)*1.1)+exp(-dot(b,b)*1.1))*1.3;}
vec3 surf(vec3 o,vec3 d,out float t,out int id){t=1e4;id=0;float k;
 if(d.y<0.){k=-o.y/d.y;if(k<t){t=k;id=1;}}else{k=(CE-o.y)/d.y;if(k<t){t=k;id=2;}}
 if(d.z<0.){k=(ZM-o.z)/d.z;if(k>0.&&k<t){t=k;id=3;}}else{k=(ZF-o.z)/d.z;if(k>0.&&k<t){t=k;id=4;}}
 k=((d.x>0.?SX:-SX)-o.x)/d.x;if(k>0.&&k<t){t=k;id=5;}
 vec3 p=o+d*t,c;
 if(id==1){c=vec3(.50,.50,.53)*(1.-.07*smoothstep(.012,.0,abs(mod(p.x+.8,1.6)-.8)));c*=.72+.42*exp(-dot(p.xz-vec2(0.,.5),p.xz-vec2(0.,.5))*.05);c+=vec3(1.,.86,.62)*.12*exp(-(p.z-ZM)*3.2)+blue(p)*.5;}
 else if(id==2){vec2 q=abs(mod(p.xz+vec2(1.2,.9),vec2(2.4,1.8))-vec2(1.2,.9));c=mix(vec3(.62),vec3(3.2),smoothstep(.03,0.,max(q.x-.62,q.y-.2)));}
 else if(id==3){c=vec3(.86,.86,.88)*(.80+.16*smoothstep(TOP,3.2,p.y));c+=vec3(1.,.84,.58)*(led(vec2(p.x,p.y-TOP),1.)+led(vec2(p.x,p.y-.15),1.))*.8+blue(p);}
 else if(id==4)c=hills(vec2(p.x*.42,p.y*.62-.1),vec3(.74,.75,.78))*.86;
 else c=hills(vec2(p.z*.5,p.y*.7),vec3(.74,.75,.78))*.8;
 return c;}
vec3 tone(vec3 c){c=c*(1.+c*.12)/(1.+c*.32);return pow(clamp(c,0.,1.),vec3(1./2.2));}`;
const SHADOW=`
uniform highp sampler2DShadow uSh;uniform mat4 uSM;uniform int uTaps;
float shade(vec3 p,float r,float a){vec4 q=uSM*vec4(p,1.);vec3 s=q.xyz*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)return 1.;s.z-=.004;float f=0.;for(int i=0;i<uTaps;i++){float j=(float(i)+.5)/float(uTaps),b=float(i)*2.39996+a;f+=texture(uSh,vec3(s.xy+vec2(cos(b),sin(b))*sqrt(j)*r,s.z));}return f/float(uTaps);}
float dith(vec2 p){return fract(52.9829*fract(dot(p,vec2(.06711,.00584))))*6.283;}`;
const DEFORM=`
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;
uniform vec4 uA,uB,uC;/* foot x,lift,foot z,yaw | lean,stretch,twist,arms | hip,size,-,- */
vec3 dance(vec3 p){float h=clamp(p.y,-.05,1.1),w=1./sqrt(uB.y),x=p.x*w,z=p.z*w,k=uB.x*1.15+1e-4,a=k*h;
 float y=uB.w*x*x*2.6*smoothstep(.1,1.,h);vec2 c=vec2((1.-cos(a))/k,sin(a)/k)*uB.y;c+=vec2(cos(a),-sin(a))*x+vec2(sin(a),cos(a))*y;c.x+=uC.x*sin(h*3.14159)*.5;
 float r=uB.z*h,cr=cos(r),sr=sin(r);vec3 q=vec3(c.x*cr+z*sr,c.y,-c.x*sr+z*cr);cr=cos(uA.w);sr=sin(uA.w);q=vec3(q.x*cr+q.z*sr,q.y,-q.x*sr+q.z*cr);return q*uC.y+uA.xyz;}
void both(out vec3 P,out vec3 N){vec3 p=aP*1.63835;P=dance(p);vec3 n=normalize(aN),t=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),b=cross(n,t);float e=.01;N=normalize(cross(dance(p+t*e)-P,dance(p+b*e)-P));}`;
const VS_ROOM=COMMON+`out vec2 q;void main(){q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(q,0.,1.);}`;
const FS_ROOM=COMMON+ROOM+SHADOW+`
in vec2 q;out vec4 o;uniform vec3 uCam,uR,uU,uF;uniform vec2 uK;uniform vec4 uBlob[6];
float lit(vec3 p){float s=shade(p,.022,dith(gl_FragCoord.xy));float a=1.;for(int i=0;i<6;i++){vec2 d=(p.xz-uBlob[i].xy)/vec2(uBlob[i].z,.3);a*=1.-.62*exp(-dot(d,d)*1.5)/(1.+uBlob[i].w*5.);}return mix(.56,1.,s)*a;}
void main(){vec3 d=normalize(uF+uR*(q.x+0.)*uK.x+uU*q.y*uK.y);float t;int id;vec3 c=surf(uCam,d,t,id),p=uCam+d*t;
 if(id==3&&p.y>.15&&p.y<TOP){float seam=smoothstep(.012,.004,abs(mod(p.x+1.5,3.)-1.5));vec3 r=vec3(d.xy,-d.z);float t2;int i2;vec3 m=surf(p+vec3(0,0,.001),r,t2,i2);if(i2==1)m*=lit(vec3((p+r*t2).xy,(p+r*t2).z));
  vec3 g=vec3(1.,.84,.58)*(led(vec2(p.x,p.y-TOP),1.)+led(vec2(p.x,p.y-.15),1.))*.8;c=m*vec3(.80,.84,.86)*(1.-.35*seam)+g;}
 else if(id==1){c*=lit(p);vec3 r=vec3(d.x,-d.y,d.z);float t2;int i2;vec3 m=surf(p,r,t2,i2);float f=.05+.5*pow(1.-abs(d.y),4.);c=mix(c,m,f*.55);}
 o=vec4(tone(c),1.);}`;
const VS_LET=COMMON+DEFORM+`uniform mat4 uVP;uniform vec3 uMir;uniform float ZM;out vec3 vP,vN;out float vH;void main(){both(vP,vN);vH=aP.y;vec3 p=vP;if(uMir.x>0.)p.z=2.*ZM-p.z;if(uMir.y>0.)p.y=-p.y;gl_Position=uVP*vec4(p,1.);}`;
const FS_LET=COMMON+ROOM+SHADOW+`
in vec3 vP,vN;in float vH;out vec4 o;uniform vec3 uCam,uMir,uL;
void main(){vec3 cam=uCam,wp=vP;float a=1.;
 if(uMir.x>0.){vec3 m=vec3(vP.xy,2.*ZM-vP.z);vec3 k=cam+(m-cam)*((ZM-cam.z)/(m.z-cam.z));if(k.y<.15||k.y>TOP)discard;cam.z=2.*ZM-cam.z;}
 if(uMir.y>0.){if(vP.y<0.)discard;vec3 m=vec3(vP.x,-vP.y,vP.z);vec3 k=cam+(m-cam)*(cam.y/(cam.y-m.y));if(k.z<ZM)discard;cam.y=-cam.y;a=.30*exp(-vP.y*2.6);}
 vec3 n=normalize(vN),v=normalize(cam-wp);if(dot(n,v)<0.)n=-n;
 float s=shade(wp+n*.02,.012,dith(gl_FragCoord.xy)),nl=max(dot(n,uL),0.);
 float ao=.55+.45*smoothstep(-.02,.42,wp.y);float up=.5+.5*n.y;
 vec3 amb=mix(vec3(.30,.27,.29),vec3(.82,.84,.88),up)*ao;vec3 c=RED*(amb*.72+vec3(1.25,1.2,1.12)*nl*s);
 c+=RED*vec3(1.,.4,.3)*.10*pow(1.-max(dot(n,v),0.),2.);
 vec3 r=reflect(-v,n);float t;int id;vec3 e=surf(wp+n*.03,r,t,id);if(id==1)e*=.55;float f=.035+.75*pow(1.-max(dot(n,v),0.),5.);
 c+=min(e,vec3(3.))*f*mix(.55,1.,s)*ao;vec3 h=normalize(v+uL);c+=vec3(1.)*pow(max(dot(n,h),0.),90.)*.55*s;
 if(uMir.x>0.){c*=vec3(.80,.84,.86);a=uMir.z;}o=vec4(tone(c),a);}`;
const VS_SH=COMMON+DEFORM+`uniform mat4 uSM;void main(){gl_Position=uSM*vec4(dance(aP*1.63835),1.);}`;
const FS_SH=COMMON+`void main(){}`;
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name.replace('[0]','');u[a]=gl.getUniformLocation(p,a)}return{p,u}};
let pr,pl,ps,vao=[],dep,fbo,SS=1024,ready=false;
const init=buf=>{pr=prog(VS_ROOM,FS_ROOM);pl=prog(VS_LET,FS_LET);ps=prog(VS_SH,FS_SH);let o=0;vao=META.map(m=>{const a=gl.createVertexArray();gl.bindVertexArray(a);const mk=(t,d)=>{gl.bindBuffer(t,gl.createBuffer());gl.bufferData(t,d,gl.STATIC_DRAW)};
  mk(gl.ARRAY_BUFFER,new Uint8Array(buf,o,m[1]*12));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.SHORT,true,8,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.BYTE,true,4,m[1]*8);o+=m[1]*12;mk(gl.ELEMENT_ARRAY_BUFFER,new Uint8Array(buf,o,m[2]*6));o+=m[2]*6+(m[2]%2?2:0);return a});gl.bindVertexArray(null);
  dep=gl.createTexture();fbo=gl.createFramebuffer();shadowSize(1024)};
const shadowSize=n=>{SS=n;gl.bindTexture(gl.TEXTURE_2D,dep);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,n,n,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,dep,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null)};

/* ---- the class ---- */
const mk=(m,i)=>({i,w:m[3],hx:0,hz:0,size:1,x:0,vx:0,y:0,vy:0,z:0,vz:0,yaw:0,wy:0,lean:0,vl:0,st:1,vs:0,tw:0,vt:0,arm:0,va:0,hip:0,vh:0});
const L=META.map(mk);
let W=1,H=1,cam,R,U,F,K=[1,1],VP,scale=1,ppu=200,wide=true,show=null,last=null,grab=null,glow=0,chase=0,run=false,vis=true,tPrev=0,slow=0,fast=0,nMove=0;
const TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v;
/* a show is a recorded move: samples of [time, across, up, turn] */
const at=(s,t)=>{const a=s.data;if(t<=0||!a.length)return[0,0,0];if(t>=a[a.length-1][0]){if(s.open){const e=a[a.length-1];return[e[1],e[2],e[3]]}return[0,0,s.turn||0]}let lo=0,hi=a.length-1;while(hi-lo>1){const m=(lo+hi)>>1;a[m][0]<=t?lo=m:hi=m}const p=a[lo],q=a[hi],f=(t-p[0])/(q[0]-p[0]||1);return[p[1]+(q[1]-p[1])*f,p[2]+(q[2]-p[2])*f,p[3]+(q[3]-p[3])*f]};
const BEAT=.24;
const far=l=>Math.max(l,5-l);
const begin=(data,lead,open)=>{L.forEach(l=>{l.yaw-=TAU*Math.round(l.yaw/TAU)});show={data,lead,open,t:0,turn:data.length&&!open?data[data.length-1][3]:0,together:false};wake()};
const PRE=[t=>t<.45?[0,-.42*Math.sin(t/.45*Math.PI/2),0]:t<1.0?[0,.95,0]:null,
 t=>t<1.7?[.62*Math.sin(t*3.7),.12+.1*Math.sin(t*7.4),0]:null,
 t=>t<.4?[-.3*t/.4,-.35*t/.4,0]:t<1.35?[.1,.5,TAU*Math.min(1,(t-.4)/.8)]:null,
 t=>t<1.8?[(Math.floor(t/.3)%2?1:-1)*.42,Math.floor(t/.3)%2?-.28:.16,0]:null];
const preset=(n,lead)=>{const d=[];for(let t=0;;t+=1/60){const v=PRE[n](t);if(!v)break;d.push([t,...v])}begin(d,lead,false)};
const step=dt=>{let busy=false;
 if(show){show.t+=dt;const end=show.data.length?show.data[show.data.length-1][0]:0;
  if(!show.open&&!show.together&&show.t>end+far(show.lead)*BEAT+.55){if(end>.35){L.forEach(l=>{l.yaw-=TAU*Math.round(l.yaw/TAU)});show.together=true;show.t=0;chase=0}else show=null}
  else if(show.together&&show.t>end+.5)show=null;busy=!!show}
 const tg=show&&show.together?1:0;glow+=(tg-glow)*Math.min(1,dt*6);chase+=dt*9;
 for(const l of L){let c=[0,0,Math.round(l.yaw/TAU)*TAU],on=0;if(show){const lag=show.together?0:Math.abs(l.i-show.lead)*BEAT;c=at(show,show.t-lag);on=show.open&&l.i===show.lead?1:0}
  const[x,y,s]=c,sg=wide?1:.7,fx=Math.sign(x)*Math.max(0,Math.abs(x)-.3)*.8*sg,up=cl(y-.16,0,1.05),stT=1+cl(y,-.5,.2)*.85;
  const ax=(fx-l.x)*120-l.vx*15;l.vx+=ax*dt;l.x+=l.vx*dt;
  if(up>.01){l.vy+=((up-l.y)*150-l.vy*17)*dt}else if(l.y>0)l.vy-=11*dt;l.y+=l.vy*dt;if(l.y<=0){if(l.vy<-.5)l.vs+=l.vy*1.6;l.y=0;if(l.vy<0)l.vy=up>.01?0:l.vy<-1.2?-l.vy*.16:0}
  l.vz+=((on*.42-l.z)*90-l.vz*15)*dt;l.z+=l.vz*dt;
  l.vs+=((stT-l.st)*190-l.vs*13)*dt;l.st=cl(l.st+l.vs*dt,.5,1.5);
  const lt=(x-fx)*1.15-l.vx*.09;l.vl+=((lt-l.lean)*120-l.vl*10)*dt;l.lean=cl(l.lean+l.vl*dt,-1.3,1.3);
  l.wy+=((s-l.yaw)*70-l.wy*12)*dt;l.yaw+=l.wy*dt;
  l.vt+=((-l.wy*.075-l.tw)*110-l.vt*11)*dt;l.tw+=l.vt*dt;
  l.va+=((cl(-l.vy*.13-l.vs*.05,-.5,.5)-l.arm)*150-l.va*11)*dt;l.arm=cl(l.arm+l.va*dt,-.55,.55);
  l.vh+=((-l.vl*.05-l.hip)*130-l.vh*10)*dt;l.hip+=l.vh*dt;
  if(Math.abs(l.vx)+Math.abs(l.vy)+Math.abs(l.vs)+Math.abs(l.vl)+Math.abs(l.wy)+Math.abs(l.vt)+Math.abs(l.va)+Math.abs(l.vh)>.012||l.y>.001)busy=true}
 return busy||glow>.01};

/* ---- camera ---- */
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
const basis=(e,t)=>{let f=t.map((v,i)=>v-e[i]);let n=Math.hypot(...f);f=f.map(v=>v/n);let r=[-f[2],0,f[0]];n=Math.hypot(...r);r=r.map(v=>v/n);const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];return{f,r,u}};
const look=(e,{f,r,u})=>new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-r[0]*e[0]-r[1]*e[1]-r[2]*e[2],-u[0]*e[0]-u[1]*e[1]-u[2]*e[2],f[0]*e[0]+f[1]*e[1]+f[2]*e[2],1]);
const LD=(()=>{const v=[-.42,1,.62],n=Math.hypot(...v);return v.map(a=>a/n)})();
const SM=(()=>{const e=LD.map(a=>a*8),b=basis(e,[0,.3,0]),hw=4.2,hh=3,n=2,f=14;return mul(new Float32Array([1/hw,0,0,0,0,1/hh,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]),look(e,b))})();
const place=()=>{const as=W/H;wide=as>1.02;const tan=Math.tan(15*Math.PI/180);let D,pitch,ty;
 ZM=wide?-1.7:-2.7;if(wide){const gap=.15,tot=L.reduce((s,l)=>s+l.w,0)+gap*5;let x=-tot/2;L.forEach(l=>{l.hx=x+l.w/2;l.hz=0;l.size=1;x+=l.w+gap});const fill=as>1.45?.84:.9;D=Math.max(tot/2/(as*tan*fill),5.2);pitch=.21;ty=.92}
 else{const rows=[[0,1,2],[3,4,5]];rows.forEach((r,j)=>{const gap=.17,tot=r.reduce((s,i)=>s+L[i].w,0)+gap*2;let x=-tot/2;r.forEach(i=>{const l=L[i];l.hx=x+l.w/2;l.hz=j?1.05:-.95;l.size=1;x+=l.w+gap})});D=Math.max(2.58/2/(as*tan*.9),5.4)+.6;pitch=.44;ty=.74}
 /* frame the class between the headline and the buttons */
 const top=box.getBoundingClientRect().top,hb=box.querySelector('h1').getBoundingClientRect().bottom-top,ld=box.querySelector('.lead').getBoundingClientRect(),lb=ld.height?ld.top-top:H-20,foot=wide?0:1.05;
 for(let n=0;n<14;n++){cam=[0,ty+Math.sin(pitch)*D,Math.cos(pitch)*D];const b=basis(cam,[0,ty,0]);F=b.f;R=b.r;U=b.u;K=[tan*as,tan,0];const a=.5,f=40,V=look(cam,b),pm=()=>{VP=mul(new Float32Array([1/K[0],0,0,0,0,1/K[1],0,0,0,-K[2],-(f+a)/(f-a),-1,0,0,-2*f*a/(f-a),0]),V)};pm();
  const want=lb-(wide?Math.max(10,H*.045):8);K[2]=cl((proj([0,0,foot+.17])[1]-want)/H*2,-.5,.5);pm();
  if(proj([0,TOP,ZM])[1]>=hb+(wide?8:0))break;if(!wide&&pitch>.33)pitch-=.03;else D*=1.035}
 ppu=H/2/(tan*D)};
const proj=p=>{const m=VP,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[((m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5)*W,(.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5)*H]};
const size=()=>{const r=box.getBoundingClientRect();W=r.width;H=r.height;const d=Math.min(devicePixelRatio||1,2)*scale;cv.width=Math.round(W*d);cv.height=Math.round(H*d);place();if(ready)draw()};
const setL=(u,l)=>{gl.uniform4f(u.uA,l.hx+l.x,l.y,l.hz+l.z,l.yaw);gl.uniform4f(u.uB,l.lean,l.st,l.tw,l.arm);gl.uniform4f(u.uC,l.hip,l.size,0,0)};
const draw=()=>{const all=(p)=>L.forEach((l,i)=>{setL(p.u,l);gl.bindVertexArray(vao[i]);gl.drawElements(gl.TRIANGLES,META[i][2]*3,gl.UNSIGNED_SHORT,0)});
 /* see-through letters: nearest surface first, then color, so their back sides never show */
 const veil=()=>{gl.colorMask(false,false,false,false);all(pl);gl.colorMask(true,true,true,true);gl.depthFunc(gl.EQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);all(pl);gl.disable(gl.BLEND);gl.depthFunc(gl.LESS)};
 gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,SS,SS);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(ps.p);gl.uniformMatrix4fv(ps.u.uSM,false,SM);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4);all(ps);gl.disable(gl.POLYGON_OFFSET_FILL);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,dep);
 const com=p=>{gl.useProgram(p.p);gl.uniform1i(p.u.uSh,0);gl.uniform1f(p.u.ZM,ZM);gl.uniformMatrix4fv(p.u.uSM,false,SM);gl.uniform1i(p.u.uTaps,scale<.8?5:14);gl.uniform1f(p.u.uChase,chase);gl.uniform1f(p.u.uGlow,glow);gl.uniform3fv(p.u.uCam,cam)};
 com(pr);gl.disable(gl.DEPTH_TEST);gl.uniform3fv(pr.u.uR,R);gl.uniform3fv(pr.u.uU,U);gl.uniform3f(pr.u.uF,F[0]-U[0]*K[2]*K[1],F[1]-U[1]*K[2]*K[1],F[2]-U[2]*K[2]*K[1]);gl.uniform2f(pr.u.uK,K[0],K[1]);
 const bl=[];L.forEach(l=>bl.push(l.hx+l.x,l.hz+l.z,Math.max(.2,l.w*.62*(.45+.55*Math.abs(Math.cos(l.yaw)))),l.y));gl.uniform4fv(pr.u.uBlob,bl);gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);
 com(pl);gl.enable(gl.DEPTH_TEST);gl.uniformMatrix4fv(pl.u.uVP,false,VP);gl.uniform3fv(pl.u.uL,LD);
 gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform3f(pl.u.uMir,1,0,wide?1:.34);if(wide)all(pl);else veil();
 gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform3f(pl.u.uMir,0,1,0);veil();
 gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform3f(pl.u.uMir,0,0,0);all(pl)};
const frame=n=>{if(!vis){run=false;return}const raw=(n-tPrev)/1000,dt=cl(raw,.001,.05);tPrev=n;let b=false;const k=Math.ceil(dt/.006);for(let i=0;i<k;i++)b=step(dt/k)||b;draw();
 if(raw<.3){if(raw>.03)slow++;else slow=Math.max(0,slow-1);if(slow>14&&scale>.45){scale*=.75;slow=0;if(SS>512)shadowSize(512);size()}}
 if(b||grab)requestAnimationFrame(frame);else run=false};
const wake=()=>{if(!run&&ready){run=true;tPrev=performance.now();requestAnimationFrame(frame)}};

/* ---- leading the class ---- */
const pick=(px,py)=>{let best=null,bd=1e9;L.forEach(l=>{const c=proj([l.hx+l.x,l.y+.5*l.st,l.hz+l.z]),rw=Math.max(l.w*.5*ppu+8,26),rh=.58*ppu;if(Math.abs(px-c[0])<rw&&Math.abs(py-c[1])<rh){const d=Math.abs(px-c[0])/rw+(wide?0:-l.hz*.35);if(d<bd){bd=d;best=l}}});return best};
const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const said=box.querySelector('.count');
cv.addEventListener('pointerdown',e=>{if(e.button)return;const p=pos(e),l=pick(...p);if(!l)return;grab={id:e.pointerId,l,x0:p[0],y0:p[1],x:0,y:0,s:0,px:0,t0:e.timeStamp,moved:false,own:e.pointerType==='mouse',vx:0,lt:e.timeStamp};if(e.pointerType==='mouse'){cv.setPointerCapture(e.pointerId);e.preventDefault()}begin([[0,0,0,0]],l.i,true);box.classList.add('held')});
cv.addEventListener('pointermove',e=>{if(!grab){if(e.pointerType==='mouse')cv.style.cursor=pick(...pos(e))?'grab':'';return}if(e.pointerId!==grab.id)return;const g=grab,p=pos(e),t=(e.timeStamp-g.t0)/1000;/* touch: a mostly upright swipe belongs to the page */if(!g.own){const a=Math.abs(p[0]-g.x0),b=Math.abs(p[1]-g.y0);if(a+b<7)return;if(b>a*1.2){finish(true);return}g.own=true}if(t>6){finish(false);return}
 const x=cl((p[0]-g.x0)/ppu,-1.1,1.1),y=cl((g.y0-p[1])/ppu,-.55,1.2),dx=x-g.x,k=Math.max(1,e.timeStamp-g.lt);g.vx=g.vx*.6+dx/k*1000*.4;if(y>.26)g.s+=dx*4.2;g.x=x;g.y=y;g.lt=e.timeStamp;if(Math.abs(x)+Math.abs(y)>.06)g.moved=true;if(show&&show.open)show.data.push([Math.max(t,show.data[show.data.length-1][0]+.001),x,y,g.s])});
const finish=cancel=>{const g=grab;if(!g)return;grab=null;box.classList.remove('held');if(!show||!show.open)return;
 if(cancel){show=null;wake();return}
 if(!g.moved){preset(0,g.l.i);return}
 const d=show.data,e=d[d.length-1],end=Math.max(e[0],show.t);let s=g.s;const turns=Math.abs(g.vx)>2.6?Math.sign(g.vx)*Math.max(1,Math.round(Math.abs(s)/TAU)):Math.round(s/TAU);const goal=turns*TAU;
 d.push([end,e[1],e[2],s]);if(goal!==s)for(let i=1;i<=24;i++){const f=i/24;d.push([end+f*.55,e[1]*(1-f),Math.max(e[2]*(1-f*f),turns?.3*(1-f):0),s+(goal-s)*f])}else d.push([end+.02,0,0,goal]);
 show.open=false;show.turn=goal;last=d.map(a=>a.slice());nMove++;said&&(said.textContent='The class is copying your move.');wake()};
cv.addEventListener('pointerup',e=>{if(grab&&e.pointerId===grab.id)finish(false)});cv.addEventListener('pointercancel',e=>{if(grab&&e.pointerId===grab.id)finish(true)});
cv.addEventListener('touchmove',e=>{if(grab&&grab.own&&e.cancelable)e.preventDefault()},{passive:false});
let turn=0;box.querySelector('.show').addEventListener('click',()=>{preset(turn%4,[0,5,2,3][turn%4]);turn++;said&&(said.textContent='The class is dancing.')});
box.querySelector('.again').addEventListener('click',()=>{if(last)begin(last.map(a=>a.slice()),nMove%6,false);else preset(turn++%4,0);said&&(said.textContent='Same move, again.')});
new ResizeObserver(size).observe(box);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&ready){draw();if(show)wake()}}).observe(box);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;box.classList.remove('live');box.classList.add('flat')});
import('./assets/letters.js').then(m=>Uint8Array.from(atob(m.default),c=>c.charCodeAt(0)).buffer).then(b=>{init(b);ready=true;size();box.classList.add('live');if(!still)setTimeout(()=>{if(!show&&!nMove&&vis&&!grab)preset(0,0)},700)}).catch(e=>{box.classList.add('flat');console.warn(e)});
window.__r=()=>({run,scale,show:!!show,together:!!(show&&show.together),ppu,L:L.map(l=>({x:+l.x.toFixed(3),y:+l.y.toFixed(3),lean:+l.lean.toFixed(3),st:+l.st.toFixed(3),yaw:+l.yaw.toFixed(2),c:proj([l.hx+l.x,l.y+.5,l.hz+l.z]).map(Math.round)}))});
})();
