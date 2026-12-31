/* A marsh at dawn. The flock is drawn live and answers the duck call. */
window.Marsh=(()=>{
const cv=document.querySelector('.marsh canvas'),box=document.querySelector('.marsh'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=cv&&cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
if(!gl){box.classList.add('flat');return null}
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(4217);
const V='#version 300 es\nprecision highp float;',F='#version 300 es\nprecision highp float;out vec4 o;';
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a)}return{p,u}};
const NOISE='float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}';
const QUAD=V+'out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,.9999,1);}';
/* the sky is painted once into a texture */
const pSky0=prog(QUAD,F+NOISE+`in vec2 v;void main(){float e=v.y*v.y*1.7,x=(v.x-.5)/.3;float s=exp(-pow((x-.55)*1.05,2.));
vec3 c=mix(vec3(.98,.68,.52),vec3(.86,.44,.47),smoothstep(0.,.20,e));c=mix(c,vec3(.47,.33,.53),smoothstep(.13,.44,e));c=mix(c,vec3(.15,.20,.42),smoothstep(.36,1.15,e));
c+=vec3(.34,.20,.07)*s*exp(-e*9.);
vec2 q=vec2(x*1.25+e*1.6,pow(e,.72)*9.);float w=fb(q+fb(q*.8+3.)*1.1),k=smoothstep(.40,.60,w)*smoothstep(.03,.13,e);
vec3 lit=mix(vec3(1.,.60,.47),vec3(.95,.50,.55),smoothstep(.1,.5,e)),dk=mix(vec3(.56,.26,.36),vec3(.17,.17,.34),smoothstep(.1,.9,e));float under=smoothstep(.0,.18,fb(q+vec2(.25,-.42))-w+.12);
c=mix(c,mix(dk,lit,under*(.55+.45*s)),k*.86);
float t=.013+.010*fb(vec2(x*14.,1.))+.013*fb(vec2(x*95.,3.));t*=.55+.9*ns(vec2(x*2.6,8.));c=mix(vec3(.25,.15,.23)+vec3(.25,.09,.03)*s,c,smoothstep(t-.003,t+.003,e));
c+=vec3(.42,.22,.17)*exp(-e*46.)*(.5+.5*s);o=vec4(c,1);}`);
const SKYF='uniform sampler2D S;vec3 sky(vec3 d){float e=max(d.y,0.)/max(length(d.xz),.001);return texture(S,vec2(d.x/max(-d.z,.05)*.3+.5,sqrt(min(e/1.7,1.)))).rgb;}';
const pSky=prog(QUAD,F+SKYF+'in vec2 v;uniform vec2 T;uniform float hz,flip;void main(){vec2 n=v*2.-1.;o=vec4(sky(vec3(n.x*T.x,(n.y-hz)*T.y*flip,-1.)),1);}');
const pWat=prog(QUAD,F+NOISE+SKYF+`in vec2 v;uniform sampler2D R;uniform vec2 T;uniform float hz,t,H;uniform vec4 K[16];
void main(){vec2 n=v*2.-1.;float dy=(hz-n.y)*T.y;if(dy<=.0004)discard;float z=H/dy;vec2 p=vec2(n.x*T.x*z,-z);
float a=1./(1.+z*.10);vec2 q=p*vec2(1.1,2.2);vec2 g=vec2(ns(q*1.7+t*.32)-ns(q*1.7+vec2(5.,-t*.27)),ns(q+vec2(t*.21,9.))-ns(q*1.3+vec2(-t*.24,3.)))*.55+vec2(ns(q*5.+t*.7)-.5,ns(q*5.3-t*.6)-.5)*.20;
float cr=0.;for(int i=0;i<16;i++){float A=K[i].w;if(A<=0.)continue;vec2 d=p-K[i].xy;float r=length(d)+.001,age=K[i].z,w=r-age*.62;float e=exp(-w*w*9.)*exp(-age*.55)*A;float s=sin(w*17.);g+=d/r*s*e*.75;cr+=max(s,0.)*e;}
vec2 off=vec2(g.x*.055,g.y*.10-.012)*a*(.5+1.6*min(dy*2.,1.));vec3 r=texture(R,clamp(v+off,.002,.998)).rgb;
float fr=.36+.64*pow(1.-min(dy*1.2,1.),2.2);vec3 deep=vec3(.045,.060,.115);vec3 c=mix(deep,r*vec3(.93,.90,.97),fr);
c+=vec3(1.,.62,.48)*(max(g.x+g.y,0.)*.13*a+cr*.10);c=mix(c,vec3(1.,.63,.50),.42*exp(-dy*38.));o=vec4(c,1);}`);
/* birds */
const CAM='uniform vec2 T;uniform float hz,flip,H;vec4 cam(vec3 w){w.y=(w.y)*flip-H;float d=-w.z;return vec4(w.x/T.x,w.y/T.y+hz*d,(d-.3)/80.*d*2.-d,d);}';
const pBird=prog(V+CAM+`layout(location=0)in vec4 a;layout(location=1)in vec3 b;layout(location=2)in vec3 n1;layout(location=3)in vec3 n2;layout(location=4)in vec3 cD;layout(location=5)in vec3 cH;
layout(location=6)in vec4 iP;layout(location=7)in vec4 iR;layout(location=8)in vec4 iW;out vec3 vn,vw,vc;out float wing;
/* iP: place, size. iR: heading, pitch, roll, swim. iW: beat, strength, cup, drake */
void main(){vec3 p,n;vec3 c=mix(cH,cD,iW.w);float sw=iR.w;wing=a.w;
if(a.w<.5){p=mix(a.xyz,b,sw);n=normalize(mix(n1,n2,sw)+1e-4);}
else{float sd=a.x,s=a.y,k=a.z,L=.50;float A=iW.y,ang=A*sin(iW.x)+.10,be=A*.75*sin(iW.x-1.15)-.10;ang=mix(ang,.42+.10*sin(iW.x),iW.z);be=mix(be,-.85+.14*sin(iW.x+.6),iW.z);
float i=min(s,.42)*L,u=max(s-.42,0.)*L;vec2 q=vec2(cos(ang),sin(ang))*i+vec2(cos(ang+be),sin(ang+be))*u;float le=.085+(s<.42?.05*s/.42:.05-.21*pow((s-.42)/.58,1.45)),ch=mix(.165,.135,min(s/.5,1.))*(1.-.78*pow(max(s-.5,0.)/.5,1.7));
p=vec3(sd*(.045+q.x),.045+q.y+.018*sin(k*3.14)-k*.05*iW.z,le-ch*k);vec3 f=vec3(sd*(.088+.022*sin(s*3.1)-.030*k*k),.115-.10*k*(1.-.6*s),.075-s*.37-.02*k);p=mix(p,f,sw);n=vec3(0);}
float ch=cos(iR.x),sh=sin(iR.x),cp=cos(iR.y),sp=sin(iR.y),cr=cos(iR.z),sr=sin(iR.z);
mat3 M=mat3(ch,0,sh,0,1,0,sh,0,-ch)*mat3(1,0,0,0,cp,sp*-1.,0,sp,cp)*mat3(cr,sr,0,-sr,cr,0,0,0,1);
vec3 w=M*p*iP.w+iP.xyz;vn=M*n;vw=w;vc=c;gl_Position=cam(w);}`,
F+`in vec3 vn,vw,vc;in float wing;uniform float H,dim;void main(){if(vw.y<0.)discard;vec3 d=normalize(vw-vec3(0,H,0)),n=wing>.5||dot(vn,vn)<.01?normalize(cross(dFdx(vw),dFdy(vw))):normalize(vn);if(dot(n,d)>0.)n=-n;
vec3 sun=normalize(vec3(.5,.13,-.85));float r=pow(1.-abs(dot(n,d)),2.6),bk=max(dot(n,sun),0.);vec3 am=mix(vec3(.24,.17,.22),vec3(.52,.44,.62),n.y*.5+.5);
vec3 c=vc*(am+vec3(1.,.52,.34)*bk*.8)+vec3(1.,.50,.32)*r*(.14+.42*bk);if(wing>.5)c+=vc*vec3(.42,.20,.14)*.5;float z=length(vw);c=mix(c,vec3(.80,.43,.42),1.-exp(-z*.0105));o=vec4(c*dim,1);}`);
const key=(P,f)=>{const n=P.length-1,o=[];for(let i=0;i<=f;i++){const t=i/f*n,k=Math.min(n-1,t|0),u=t-k,g=j=>P[Math.max(0,Math.min(n,j))],a=g(k-1),b=g(k),c=g(k+1),d=g(k+2);o.push(b.map((_,q)=>.5*(2*b[q]+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*u*u+(3*b[q]-a[q]-3*c[q]+d[q])*u*u*u)))}return o};
const fly=[[-.35,.012,.005,.045],[-.27,.008,.026,.058],[-.17,0,.066,.074],[-.04,-.012,.09,.09],[.08,-.002,.08,.08],[.165,.014,.046,.044],[.235,.028,.031,.029],[.292,.038,.042,.036],[.336,.038,.034,.03],[.366,.030,.015,.019],[.41,.022,.009,.021],[.43,.019,.002,.012]],swim=[[-.37,.115,.005,.04],[-.28,.08,.034,.064],[-.17,.055,.082,.102],[-.03,.045,.102,.118],[.09,.052,.094,.102],[.146,.115,.056,.056],[.160,.195,.035,.033],[.176,.258,.047,.038],[.216,.263,.037,.032],[.248,.247,.015,.02],[.292,.234,.009,.021],[.312,.23,.002,.012]];
const cD=[[.85,.85,.82],[.10,.10,.11],[.50,.48,.47],[.66,.63,.60],[.40,.20,.14],[.36,.17,.11],[.88,.88,.84],[.03,.27,.17],[.03,.25,.17],[.10,.25,.14],[.80,.62,.12],[.72,.55,.12]],cH=[[.55,.44,.32],[.34,.24,.16],[.44,.32,.21],[.46,.33,.22],[.42,.29,.19],[.44,.32,.21],[.52,.40,.27],[.42,.31,.20],[.40,.29,.19],[.50,.32,.14],[.62,.36,.13],[.55,.32,.12]];
const vb=[],ib=[];{const N=44,G=16,A=key(fly,N),B=key(swim,N),C=key(cD,N),D=key(cH,N);
const ring=(P,i,j)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(N,i+1)],c=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,tf=(b[0]-a[0])/l,ty=(b[1]-a[1])/l,q=j/G*6.28319;return[Math.sin(q)*Math.max(.001,c[3]),c[1]+Math.cos(q)*Math.max(.001,c[2])*tf,c[0]-Math.cos(q)*Math.max(.001,c[2])*ty]};
const nor=(P,i,j)=>{const a=ring(P,Math.max(0,i-1),j),b=ring(P,Math.min(N,i+1),j),c=ring(P,i,j-1),d=ring(P,i,j+1),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[d[0]-c[0],d[1]-c[1],d[2]-c[2]];let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n)||1,s=n[0]*Math.sin(j/G*6.28)>=-1e-6?1:-1;return n.map(x=>x/l*s)};
for(let i=0;i<=N;i++)for(let j=0;j<=G;j++){const m=1+.16*(((i*7+j*13)%5)/5-.4),h=D[i].map(x=>Math.max(0,x*m));vb.push(...ring(A,i,j),0,...ring(B,i,j),...nor(A,i,j),...nor(B,i,j),...C[i].map(x=>Math.max(0,x)),...h);if(i<N&&j<G){const k=i*(G+1)+j;ib.push(k,k+1,k+G+1,k+1,k+G+2,k+G+1)}}
for(const s of[-1,1]){const o=vb.length/19,X=14,Y=5;for(let i=0;i<=X;i++)for(let j=0;j<=Y;j++){const a=i/X,c=j/Y,sp=a>.12&&a<.46&&c>.55;let d=sp?(c>.9?[.85,.85,.85]:[.10,.20,.62]):a>.46?[.30,.27,.27]:[.47,.44,.43],h=sp?d:a>.46?[.30,.23,.17]:[.42,.32,.22];vb.push(s,a,c,1,0,0,0,0,0,0,0,0,0,...d,...h);if(i<X&&j<Y){const k=o+i*(Y+1)+j;ib.push(k,k+1,k+Y+1,k+1,k+Y+2,k+Y+1)}}}}
const buf=(t,d,u=gl.STATIC_DRAW)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,u);return b};
const vB=gl.createVertexArray();gl.bindVertexArray(vB);buf(gl.ARRAY_BUFFER,new Float32Array(vb));[[4,0],[3,4],[3,7],[3,10],[3,13],[3,16]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,76,o*4)});buf(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ib));
const MAX=40,inst=new Float32Array(MAX*12),iBuf=buf(gl.ARRAY_BUFFER,inst,gl.DYNAMIC_DRAW);for(let i=0;i<3;i++){gl.enableVertexAttribArray(6+i);gl.vertexAttribPointer(6+i,4,gl.FLOAT,false,48,i*16);gl.vertexAttribDivisor(6+i,1)}
/* reeds */
const pReed=prog(V+CAM+`layout(location=0)in vec2 a;layout(location=1)in vec4 p;layout(location=2)in vec4 q;uniform float t;out float y,k;out vec3 w;
void main(){float h=a.y,sw=sin(t*.9+p.x*1.7+p.y)*.05+sin(t*2.1+p.x*4.)*.018;y=h;k=q.w;float cat=step(1.5,q.w),wd=cat>.5?(h>.80&&h<.965?.028:.007):.017*(1.-h*h)+.0015;float b=q.x*h*h+sw*h*h;w=vec3(p.x+cos(q.z)*b+a.x*wd,h*p.z*(1.-.22*abs(q.x)*h),p.y+sin(q.z)*b*.5);gl_Position=cam(w);}`,
F+'in float y,k;in vec3 w;uniform float dim;void main(){if(w.y<0.)discard;vec3 c=k>1.5?(y>.80&&y<.965?vec3(.15,.075,.065):vec3(.17,.13,.12)):mix(vec3(.060,.055,.085),mix(vec3(.30,.19,.16),vec3(.44,.25,.17),k),y*y);c=mix(c,vec3(.80,.43,.42),1.-exp(-length(w)*.012));o=vec4(c*dim,1);}');
const vR=gl.createVertexArray();gl.bindVertexArray(vR);const st=[];for(let i=0;i<=20;i++)st.push(-1,i/20,1,i/20);buf(gl.ARRAY_BUFFER,new Float32Array(st));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);const rBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,rBuf);for(let i=0;i<2;i++){gl.enableVertexAttribArray(1+i);gl.vertexAttribPointer(1+i,4,gl.FLOAT,false,32,i*16);gl.vertexAttribDivisor(1+i,1)}let nR=0;
/* drops of water */
const pDrop=prog(V+CAM+'layout(location=0)in vec4 a;uniform float px;void main(){gl_Position=cam(a.xyz);gl_PointSize=max(1.,px*a.w/gl_Position.w);}',F+'void main(){vec2 d=gl_PointCoord-.5;float a=1.-smoothstep(.2,.5,length(d));if(a<.05)discard;o=vec4(vec3(1.,.80,.74),a*.8);}');
const vD=gl.createVertexArray(),dA=new Float32Array(320*4);gl.bindVertexArray(vD);const dBuf=buf(gl.ARRAY_BUFFER,dA,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);
const e0=gl.createVertexArray();
const tex=(w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t},fbo=(t,w,h,z)=>{const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);if(z){const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,r);f.r=r}return f};
const tS=tex(1536,768);{const f=fbo(tS,1536,768);gl.viewport(0,0,1536,768);gl.useProgram(pSky0.p);gl.bindVertexArray(e0);gl.disable(gl.DEPTH_TEST);gl.drawArrays(gl.TRIANGLES,0,3);gl.deleteFramebuffer(f)}
let W=0,HH=0,tall=false,T=[1,1],hz=0,H=1.05,scale=1,tR,fR,rw,rh;
function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2)*scale;W=Math.max(2,Math.round(r.width*d));HH=Math.max(2,Math.round(r.height*d));cv.width=W;cv.height=HH;const a=r.width/r.height;tall=a<.95;const ty=tall?.60:.44;T=[ty*a,ty];hz=tall?-.10:-.16;
if(tR){gl.deleteTexture(tR);gl.deleteRenderbuffer(fR.r);gl.deleteFramebuffer(fR)}rw=Math.max(2,W>>1);rh=Math.max(2,HH>>1);tR=tex(rw,rh);fR=fbo(tR,rw,rh,1);
const q=[];const add=(x,z,h,c)=>q.push(x,z,h,0,(rnd()-.45)*.9,0,rnd()*6.28,c);const E=T[0];
for(let i=0;i<(tall?110:210);i++){const L=rnd()<(tall?.5:.62),z=-(2.5+rnd()*rnd()*7),e=E*-z,w=Math.pow(rnd(),1.7);add((L?-1:1)*e*(1.05-w*(L?(tall?.34:.52):.26)),z,.7+rnd()*(L?.75:1.15),rnd()<.07?2:rnd())}
for(let i=0;i<60;i++){const z=-(13+rnd()*14);add((rnd()<.5?-1:1)*E*-z*(1.05-rnd()*.6),z,.6+rnd()*.8,rnd())}
nR=q.length/8;gl.bindBuffer(gl.ARRAY_BUFFER,rBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(q),gl.STATIC_DRAW)}
/* flocks */
const FL=[],rings=[],drops=[];let t=0,sound=0,landed=0,onsay=()=>{},stage='';const say=(k,n)=>{if(k!=stage){stage=k;onsay(k,n)}};
const spots=()=>{const o=[];for(let i=0;i<12;i++){const z=-(tall?[4.0,7.4,4.9,9.6,3.7,6.6,5.6,11,4.4,8.6,5.2,12]:[4.6,6.2,7.6,5.3,9.2,6.9,8.4,5.8,10.6,7.2,12,9.8])[i],f=(tall?[.42,-.55,.70,-.20,.80,-.72,.52,-.42,.12,-.10,.86,-.66]:[.24,.56,.10,.42,.64,.30,-.06,.50,.02,.36,.60,.20])[i];o.push([f*T[0]*-z,z])}return o};
function flock(ph){const b=[],n=6,off=(FL.reduce((a,f)=>a||f.off===0,false))?6:0;for(let i=0;i<n;i++)b.push({i,p:[0,0,0],v:[6,0,0],hd:0,pt:0,rl:0,ph:rnd()*6.28,am:.75,cup:0,sw:0,dr:i%2?0:1,sz:1.12+rnd()*.1,m:'fly',s:off+i});const f={b,mode:'cruise',in:0,ph,t:0,off};b.forEach(x=>{x.p=goal(f,x);const q=goal({...f,t:.05},x);x.v=q.map((c,k)=>(c-x.p[k])*20)});FL.push(f);return f}
function goal(f,x){const r=Math.ceil(x.i/2),sd=x.i%2?-1:1,lag=r*.13,c=f.mode=='cruise';let A,B,y,z,w,cx;if(c){A=tall?T[0]*20:T[0]*25*.40;B=5;y=tall?4.3:6.4;z=-24;w=tall?.42:.50;cx=tall?0:T[0]*25*.50}else{A=tall?4.2:6.4;B=4.2;y=tall?3.6:2.9;z=-11.5;w=.95;cx=tall?0:T[0]*4}
const a=f.ph+f.t*w-lag*w*2;return[cx+Math.cos(a)*(A+sd*r*.5),y+r*.16*sd+Math.sin(a*1.7)*.5,z-Math.sin(a)*(B+sd*r*.8)]}
const herm=(a,m,b,n,u)=>{const u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*a+(u3-2*u2+u)*m+(3*u2-2*u3)*b+(u3-u2)*n};
function path(x,b,n,T0,wait){x.h={a:[...x.p],m:x.v.map(v=>v*T0),b,n:n.map(v=>v*T0),T:T0,u:-wait/T0}}
function land(f){f.mode='land';const S=spots();f.b.forEach(x=>{const s=S[x.s],d=Math.hypot(x.p[0]-s[0],x.p[1],x.p[2]-s[1]),dir=Math.sign(x.v[0])||1;x.m='in';path(x,[s[0],0,s[1]],[dir*1.1,-2.3,.7],2.1+d*.115+x.i*.42,0)})}
function flush(f){f.mode='out';f.b.forEach(x=>{x.m='out';x.v=[1.2,2.2,-1];path(x,[T[0]*30+x.i*1.5,13+x.i,-34-x.i*2],[9,2,-7],3.6+x.i*.2,x.i*.16)})}
function splash(p,n,a){rings.unshift([p[0],p[2],0,a]);rings.length=Math.min(16,rings.length);for(let i=0;i<n&&drops.length<320;i++){const q=rnd()*6.28,s=.3+rnd()*.9;drops.push([p[0]+Math.cos(q)*.1,.03,p[2]+Math.sin(q)*.1,Math.cos(q)*s,.9+rnd()*1.7,Math.sin(q)*s,.010+rnd()*.016])}}
function step(dt){t+=dt;for(const r of rings)r[2]+=dt;while(rings.length&&rings.at(-1)[2]>8)rings.pop();
for(let i=drops.length;i--;){const d=drops[i];d[4]-=6.5*dt;d[0]+=d[3]*dt;d[1]+=d[4]*dt;d[2]+=d[5]*dt;if(d[1]<0)drops.splice(i,1)}
let up=FL.find(f=>f.mode=='cruise'||f.mode=='circle');if(up){up.t+=dt;up.in=Math.max(0,up.in+(sound>0?dt*.62:-dt*.035));if(up.mode=='cruise'&&up.in>.22){up.mode='circle';const l=up.b[0].p;up.ph=Math.atan2(-(l[2]+11.5)/4.2,l[0]/6)+.9;up.t=0;say('turn')}else if(up.mode=='circle'&&up.in>=1){land(up);say('in')}else if(up.mode=='circle'&&up.in<.12){up.mode='cruise';say('lost')}}
sound=Math.max(0,sound-dt);
for(let k=FL.length;k--;){const f=FL[k];let sw=0,gone=0;for(const x of f.b){let want;const o=[...x.v],ph=x.hd;
if(x.m=='fly'){const g=goal(f,x);for(let i=0;i<3;i++){const w=(g[i]-x.p[i])*1.9;x.v[i]+=(Math.max(-13,Math.min(13,w))-x.v[i])*Math.min(1,dt*2.6);x.p[i]+=x.v[i]*dt}x.am+=(.80-x.am)*dt*2;x.cup+=(0-x.cup)*dt*3}
else if(x.m=='in'||x.m=='out'){const h=x.h;h.u+=dt/h.T;const u=Math.max(0,Math.min(1,h.u));if(h.u>=0){const q=x.p.map((_,i)=>herm(h.a[i],h.m[i],h.b[i],h.n[i],u));q[1]=Math.max(0,q[1]);if(dt>0)x.v=q.map((c,i)=>(c-x.p[i])/dt);x.p=q}
if(x.m=='in'){x.cup=sm(.42,.70,u);x.am=.8;if(u>=1){x.m='swim';x.gl=1.3;x.wd=x.hd+(rnd()-.5)*1.4;splash(x.p,18,1);landed++;if(f.b.every(b=>b.m=='swim'))say('down',FL.reduce((n,g)=>n+(g.mode=='land'?6:0),0))}}
else{x.cup=0;x.am=1.05;if(h.u>=0&&x.sw>.5&&!x.k){x.k=1;splash(x.p,14,.8)}if(u>=1)gone++}}
else{x.gl=Math.max(.05+.05*Math.sin(t*.35+x.s*2.1),x.gl-dt*1.2);x.hd+=((x.wd+.5*Math.sin(t*.16+x.s))-x.hd)*dt*.35;x.v=[Math.sin(x.hd)*x.gl,0,-Math.cos(x.hd)*x.gl*.45];x.p[0]+=x.v[0]*dt;x.p[2]+=x.v[2]*dt;const S=x.home||(x.home=[x.p[0],x.p[2]]);if(Math.hypot(x.p[0]-S[0],x.p[2]-S[1])>.5)x.wd=Math.atan2(S[0]-x.p[0],-(S[1]-x.p[2]));x.p[1]=.006*Math.sin(t*1.7+x.s);if(Math.random()<dt*.10)rings.unshift([x.p[0],x.p[2],0,.30]),rings.length=Math.min(16,rings.length)}
const s=Math.hypot(x.v[0],x.v[2]);if(x.m!='swim'){want=s>.3?Math.atan2(x.v[0],-x.v[2]):x.hd;let d=want-x.hd;d-=Math.round(d/6.28319)*6.28319;x.hd+=d*Math.min(1,dt*6);const tr=dt>0?d*Math.min(1,dt*6)/dt:0;x.rl+=(Math.max(-1,Math.min(1,tr*.55))-x.rl)*Math.min(1,dt*4);x.pt+=(Math.atan2(x.v[1],Math.max(s,1.5))*.6*(1-x.cup)+x.cup*.75-x.pt)*Math.min(1,dt*5)}else{x.rl*=1-Math.min(1,dt*5);x.pt*=1-Math.min(1,dt*4)}
x.sw+=((x.m=='swim'||(x.m=='out'&&x.h.u<0)?1:0)-x.sw)*Math.min(1,dt*(x.m=='swim'?3.4:9));x.ph+=dt*(x.cup>.5?17:21)*(x.sw>.9?.05:1)}
if(gone==6)FL.splice(k,1)}
if(!FL.some(f=>f.mode=='cruise'||f.mode=='circle')){wait-=dt;const L=FL.filter(f=>f.mode=='land');if(L.length>1&&wait<1.5&&L[0].b.every(b=>b.m=='swim'))flush(L[0]);if(wait<0){flock(tall?3.6:3.5);wait=7;}}}
let wait=7;
function draw(){let n=0;for(const f of FL)for(const x of f.b){if(n>=MAX)break;inst.set([x.p[0],x.p[1],x.p[2],x.sz,x.hd,x.pt,x.rl,x.sw,x.ph,x.am,x.cup,x.dr],n++*12)}
gl.bindBuffer(gl.ARRAY_BUFFER,iBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,inst);gl.disable(gl.CULL_FACE);
const pass=(fl)=>{const U=(P)=>{gl.useProgram(P.p);const u=P.u;u.T&&gl.uniform2f(u.T,T[0],T[1]);u.hz&&gl.uniform1f(u.hz,hz);u.flip&&gl.uniform1f(u.flip,fl);u.H&&gl.uniform1f(u.H,H);u.t&&gl.uniform1f(u.t,t);u.dim&&gl.uniform1f(u.dim,fl>0?1:.9);return u};
gl.disable(gl.DEPTH_TEST);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tS);let u=U(pSky);gl.uniform1i(u.S,0);gl.bindVertexArray(e0);gl.drawArrays(gl.TRIANGLES,0,3);
if(fl>0){u=U(pWat);gl.uniform1i(u.S,0);gl.uniform1i(u.R,1);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tR);const k=new Float32Array(64);rings.forEach((r,i)=>i<16&&k.set(r,i*4));gl.uniform4fv(u.K,k);gl.drawArrays(gl.TRIANGLES,0,3);gl.activeTexture(gl.TEXTURE0)}
gl.enable(gl.DEPTH_TEST);U(pBird);gl.bindVertexArray(vB);gl.drawElementsInstanced(gl.TRIANGLES,ib.length,gl.UNSIGNED_SHORT,0,n);U(pReed);gl.bindVertexArray(vR);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,42,nR);
if(fl>0&&drops.length){drops.forEach((d,i)=>dA.set([d[0],d[1],d[2],d[6]],i*4));u=U(pDrop);gl.uniform1f(u.px,HH/T[1]);gl.bindVertexArray(vD);gl.bindBuffer(gl.ARRAY_BUFFER,dBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,dA);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.POINTS,0,drops.length);gl.disable(gl.BLEND)}};
gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fR);gl.viewport(0,0,rw,rh);gl.clear(gl.DEPTH_BUFFER_BIT);
pass(-1);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,HH);gl.clear(gl.DEPTH_BUFFER_BIT);pass(1)}
let seen=true,raf=0,last=0,slow=0,cnt=0;
function loop(now){raf=0;const raw=now-last;last=now;const dt=Math.min(.05,raw/1000);if(raw<400){slow+=raw;if(++cnt==24){const m=slow/cnt;slow=cnt=0;if(m>30&&scale>.36){scale=Math.max(.36,scale*(m>60?.55:.75));size()}}}step(dt);draw();go()}
function go(){if(!raf&&seen&&!document.hidden&&!still)raf=requestAnimationFrame(loop)}
size();flock(tall?3.5:3.55);
if(still){land(FL[0]);for(let i=0;i<260;i++)step(.03)}else for(let i=0;i<20;i++)step(.03);
draw();box.classList.add('live');stage='';
new IntersectionObserver(e=>{seen=e[0].isIntersecting;last=performance.now();go()}).observe(cv);document.addEventListener('visibilitychange',()=>{last=performance.now();go()});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{size();draw()},120)});
cv.addEventListener('webglcontextlost',()=>box.classList.add('flat'));last=performance.now();go();
return{call(s){sound=Math.max(sound,s);if(still){const f=FL.find(f=>f.mode=='cruise');if(f)f.in=1;for(let i=0;i<300;i++)step(.03);draw()}},set onsay(f){onsay=f},get s(){return{fl:FL.map(f=>[f.mode,+f.in.toFixed(2),f.b.map(b=>b.m[0]).join('')]),scale,t,W,HH}},skip(n){for(let i=0;i<n;i++)step(.033);draw()}}
})();
