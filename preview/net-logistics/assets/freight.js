(()=>{"use strict";
const $=s=>document.querySelector(s),still=matchMedia("(prefers-reduced-motion:reduce)").matches,phone=matchMedia("(max-width:820px)");
/* ---- small matrix kit (column major) ---- */
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
const look=(e,t)=>{const z=norm(sub(e,t)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])};
const persp=(f,a,sx,sy)=>{const n=.5,r=260,k=1/Math.tan(f/2);return new Float32Array([k/a,0,0,0,0,k,0,0,-sx,-sy,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])};
const ortho=(s,n,f)=>new Float32Array([1/s,0,0,0,0,1/s,0,0,0,0,2/(n-f),0,0,0,(f+n)/(n-f),1]);
const at=(x,y,z,p=0,r=0,s=1,yaw=0)=>{const a=Math.cos(p),b=Math.sin(p),c=Math.cos(r),d=Math.sin(r),e=Math.cos(yaw),f=Math.sin(yaw);
 const Z=new Float32Array([a*s,b*s,0,0,-b*s,a*s,0,0,0,0,s,0,0,0,0,1]),X=new Float32Array([1,0,0,0,0,c,d,0,0,-d,c,0,0,0,0,1]),Y=new Float32Array([e,0,-f,0,0,1,0,0,f,0,e,0,0,0,0,1]),m=mul(Y,mul(Z,X));m[12]=x;m[13]=y;m[14]=z;return m};
const hex=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);
const C=Object.fromEntries(Object.entries({or:"#f2641c",red:"#d2361f",navy:"#14244c",ink:"#141b2b",blue:"#1f6fc4",sky:"#58b4ec",white:"#f7f8fa",grey:"#aab4c3",mid:"#6c7890",steel:"#d5dce6",tan:"#c99257",kraft:"#dcae76",yel:"#ffb52e",glass:"#24385f",tar:"#39435a",conc:"#cdd6e2",green:"#2f8f7c"}).map(([k,v])=>[k,hex(v)]));
/* ---- shape builder ---- */
class Geo{constructor(){this.a=[]}
 tri(p,q,r,c,n){n=n||norm(cross(sub(q,p),sub(r,p)));for(const v of[p,q,r])this.a.push(...v,...n,...c)}
 quad(p,q,r,s,c){this.tri(p,q,r,c);this.tri(p,r,s,c)}
 box(x,y,z,w,h,d,c,tw=1,td=1,dx=0){w/=2;d/=2;const b=[[x-w,y,z-d],[x+w,y,z-d],[x+w,y,z+d],[x-w,y,z+d]],t=[[x+dx-w*tw,y+h,z-d*td],[x+dx+w*tw,y+h,z-d*td],[x+dx+w*tw,y+h,z+d*td],[x+dx-w*tw,y+h,z+d*td]];
  this.quad(t[3],t[2],t[1],t[0],c);this.quad(b[0],b[1],b[2],b[3],c);for(let i=0;i<4;i++){const j=(i+1)%4;this.quad(b[j],b[i],t[i],t[j],c)}return this}
 cyl(x,y,z,r,l,c,ax="z",n=14){const P=(k,e)=>{const a=k/n*6.2832,u=Math.cos(a)*r,v=Math.sin(a)*r,h=e*l/2;return ax==="z"?[x+u,y+v,z+h]:ax==="y"?[x+v,y+h,z+u]:[x+h,y+u,z+v]};for(let k=0;k<n;k++){this.quad(P(k,1),P(k,-1),P(k+1,-1),P(k+1,1),c);const e=P(0,1).map((v,i)=>[x,y,z][i]);const f=e.slice(),g=e.slice(),i=ax==="z"?2:ax==="y"?1:0;f[i]+=l/2;g[i]-=l/2;this.tri(f,P(k,1),P(k+1,1),c);this.tri(g,P(k+1,-1),P(k,-1),c)}return this}
 bar(p,q,w,c){const d=norm(sub(q,p)),u=norm(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(u,d),k=(o,a,b)=>o.map((m,i)=>m+(u[i]*a+v[i]*b)*w/2),A=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let i=0;i<4;i++){const j=(i+1)%4;this.quad(k(p,...A[i]),k(p,...A[j]),k(q,...A[j]),k(q,...A[i]),c)}return this}
 loft(S,c,n=16,cb){const R=S.map(([x,y,ry,rz])=>Array.from({length:n+1},(_,k)=>{const a=k/n*6.2832;return[x,y+Math.cos(a)*ry,Math.sin(a)*rz]}));for(let i=0;i<S.length-1;i++)for(let k=0;k<n;k++)this.quad(R[i][k],R[i][k+1],R[i+1][k+1],R[i+1][k],cb?cb(i,k/n):c);return this}
 hull(P,y0,y1,fl,c,c2){const n=P.length,lo=y0+(y1-y0)*.34,at=(i,s,y,f)=>[P[i][0]*(1+(f-1)*.12),y,P[i][1]*f*s];for(let i=0;i<n-1;i++)for(const s of[1,-1]){const q=(a,b,fa,fb,k)=>{const v=[at(i,s,a,fa),at(i+1,s,a,fa),at(i+1,s,b,fb),at(i,s,b,fb)];s>0?this.quad(...v,k):this.quad(v[3],v[2],v[1],v[0],k)};q(y0,lo,fl,(fl+1)/2,c2);q(lo,y1,(fl+1)/2,1,c)}
  for(let i=0;i<n-1;i++)this.quad(at(i,1,y1,1),at(i+1,1,y1,1),at(i+1,-1,y1,1),at(i,-1,y1,1),C.steel);const e=[at(0,-1,y0,fl),at(0,1,y0,fl),at(0,1,y1,1),at(0,-1,y1,1)];this.quad(...e,c);return this}
 crate(x,y,z,w,h,d,c){this.box(x,y,z,w,h,d,c);const n=Math.round(w/.42);for(let i=1;i<n;i++)for(const s of[1,-1])this.box(x-w/2+i*w/n,y+.12,z+s*d/2,.1,h-.24,.09,c.map(v=>v*.74));return this}
 pallet(x,y,z,c,s=1.5,h=1.25){this.box(x,y,z,s,.14,s,C.tan);this.box(x,y+.14,z,s*.94,h,s*.94,c);this.box(x,y+.14+h*.42,z,s*.96,.1,s*.96,c.map(v=>v*.7));return this}}
/* ---- shaders ---- */
const WAVE=`uniform float t,amp;uniform vec4 rp[6];
float hgt(vec2 p){float h=sin(p.x*.285+p.y*.07-t*1.15)*.62+sin(p.x*.52-p.y*.33-t*1.5)*.2+sin(p.x*.16+p.y*.45+t*.8)*.2;for(int i=0;i<6;i++){float a=t-rp[i].z;if(a>0.&&a<5.){float d=distance(p,rp[i].xy)-a*5.;h+=rp[i].w*exp(-a*.9)*exp(-d*d*.32)*cos(d*1.5);}}return h*amp;}`;
const LIT=`uniform highp sampler2DShadow sh;uniform vec3 eye,key,fogc;uniform vec2 fogd;uniform float warm;
float shade(vec4 l,float nl){vec3 q=l.xyz/l.w*.5+.5;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.)return 1.;float b=max(.0022*(1.-nl),.0009),s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(sh,vec3(q.xy+vec2(i,j)/SMAP,q.z-b));return s/9.;}`;
const V1=`#version 300 es
precision highp float;in vec3 p,n,c;uniform mat4 M,VP,LP;uniform float wave,scr;out vec3 N,K,W;out vec4 S;out vec3 Q;${WAVE}
void main(){vec3 q=p;q.x+=scr;vec4 w=M*vec4(q,1.);if(wave>.5)w.y+=hgt(vec2(w.x,0.));W=w.xyz;N=mat3(M)*n;K=c;Q=p;S=LP*vec4(w.xyz,1.);gl_Position=VP*w;}`;
const F1=`#version 300 es
precision highp float;precision highp int;in vec3 N,K,W,Q;in vec4 S;out vec4 o;uniform sampler2D tx;uniform float dec;
#define SMAP 1536.
${LIT}
void main(){vec3 n=normalize(N),v=normalize(eye-W),k=K;if(dec>.5&&abs(Q.z)>1.17&&abs(normalize(N).z)>.3){vec2 u=vec2((Q.x*sign(Q.z)+3.)/6.,1.-(Q.y-.0)/2.5);k=pow(texture(tx,u).rgb,vec3(2.2));}
float nl=max(dot(n,key),0.),s=shade(S,nl);vec3 sky=mix(vec3(.42,.56,.78),vec3(.95,.62,.42),warm*.55),gr=mix(vec3(.34,.38,.46),vec3(.24,.26,.42),warm);vec3 amb=mix(gr,sky,n.y*.5+.5);
vec3 l=amb*.72+nl*s*mix(vec3(1.25,1.2,1.1),vec3(1.5,1.12,.82),warm);float r=pow(1.-max(dot(n,v),0.),3.);vec3 c=k*l+r*warm*vec3(1.,.42,.12)*.5+pow(max(dot(n,normalize(key+v)),0.),40.)*s*.16;
c=mix(c,fogc,smoothstep(fogd.x,fogd.y,distance(eye,W)));o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);}`;
const V2=`#version 300 es
precision highp float;in vec3 p;uniform mat4 VP,LP;out vec3 W;out vec4 S;${WAVE}
void main(){vec3 q=vec3(p.x,0.,p.z);q.y=hgt(q.xz)*smoothstep(75.,30.,length(q.xz))+p.y;W=q;S=LP*vec4(q,1.);gl_Position=VP*vec4(q,1.);}`;
const F2=`#version 300 es
precision highp float;in vec3 W;in vec4 S;out vec4 o;uniform vec3 sun;
#define SMAP 1536.
${WAVE}${LIT}
vec2 hs(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5)*2.-1.;}float ns(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(dot(hs(i),f),dot(hs(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(hs(i+vec2(0,1)),f-vec2(0,1)),dot(hs(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);}
void main(){float D=distance(eye,W),e=.12+D*.004;vec2 p=W.xz;float h=hgt(p);vec3 n=normalize(vec3(h-hgt(p+vec2(e,0.)),e,h-hgt(p+vec2(0.,e))));vec2 q=p*.85+vec2(-t*.9,t*.2);float f=1./(1.+D*.045),a=ns(q),g=ns(q*2.3+3.);vec2 dn=vec2(ns(q+vec2(.12,0.))-a,ns(q+vec2(0.,.12))-a)*2.4+vec2(ns(q*2.3+vec2(3.1,3.))-g,ns(q*2.3+vec2(3.,3.1))-g)*1.3;n=normalize(n+vec3(-dn.x,0.,-dn.y)*f);
vec3 v=normalize(eye-W),r=reflect(-v,n);r.y=abs(r.y);float fr=pow(1.-max(dot(n,v),0.),4.)*.72+.05;vec3 top=vec3(.93,.24,.045),hor=vec3(1.,.55,.17);vec3 sk=mix(hor,top,smoothstep(0.,.5,r.y));
float s=shade(S,1.);vec3 deep=mix(vec3(.006,.026,.105),vec3(.018,.13,.36),clamp(h*.55+.42,0.,1.));deep+=vec3(.0,.07,.13)*smoothstep(.35,1.1,h);vec3 c=deep*(.45+.75*max(dot(n,key),0.)*s)*1.5;c=mix(c,sk,fr*mix(.5,1.,s));
float gl=max(dot(r,sun),0.);c+=vec3(1.,.55,.18)*(pow(gl,220.)*2.6+pow(gl,24.)*.28);float cr=smoothstep(.66,1.05,h+g*.5)*smoothstep(-.12,.22,a+g*.6);c=mix(c,vec3(1.,.86,.74),cr*.5*f);
c=mix(c,vec3(1.,.42,.13),smoothstep(38.,120.,D)*.72);o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);}`;
const V3=`#version 300 es
in vec3 p;out vec2 u;void main(){u=p.xy;gl_Position=vec4(p.xy,.99999,1.);}`;
const F3=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform mat4 IV;uniform vec3 sun;uniform vec4 pj;uniform float t;
void main(){vec3 d=normalize(mat3(IV)*vec3((u.x+pj.z)/pj.x,(u.y+pj.w)/pj.y,-1.));float y=max(d.y,0.);vec3 c=mix(vec3(1.,.60,.27),vec3(.985,.40,.115),smoothstep(0.,.55,y));
float a=acos(clamp(dot(d,sun),-1.,1.)),w=fwidth(a);float R=.235;vec3 S=mix(vec3(1.,.80,.34),vec3(.93,.19,.07),smoothstep(-.15,.24,d.y-sun.y+.03));c=mix(c,vec3(1.,.72,.36),exp(-max(a-R,0.)*6.)*.45);c=mix(c,S,1.-smoothstep(R-w,R+w,a));o=vec4(c,1.);}`;
const VS=`#version 300 es
precision highp float;in vec3 p;uniform mat4 M,LP;uniform float wave,scr;${WAVE}
void main(){vec3 q=p;q.x+=scr;vec4 w=M*vec4(q,1.);if(wave>.5)w.y+=hgt(vec2(w.x,0.));gl_Position=LP*w;}`,FS=`#version 300 es
precision mediump float;void main(){}`;
/* ---- one stage per canvas ---- */
function stage(cv,sea){const g=cv.getContext("webgl2",{antialias:true,alpha:!sea,premultipliedAlpha:false,powerPreference:"high-performance"});if(!g)throw Error("no webgl2");
 const prog=(v,f)=>{const P=g.createProgram();for(const[T,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const x=g.createShader(T);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(P,x)}["p","n","c"].forEach((a,i)=>g.bindAttribLocation(P,i,a));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw Error(g.getProgramInfoLog(P));const U={};return{P,u:n=>U[n]===undefined?U[n]=g.getUniformLocation(P,n):U[n]}};
 const A=prog(V1,F1),Sd=prog(VS,FS),Wt=sea&&prog(V2,F2),Sk=sea&&prog(V3,F3);
 const mesh=(d,k=9)=>{const v=g.createVertexArray();g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(d),g.STATIC_DRAW);for(let i=0;i<k/3;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,k*4,i*12)}return{v,n:d.length/k}};
 const tex=g.createTexture(),fb=g.createFramebuffer(),Z=1536;g.bindTexture(g.TEXTURE_2D,tex);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,Z,Z);for(const[k,x]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE]])g.texParameteri(g.TEXTURE_2D,k,x);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,tex,0);g.drawBuffers([g.NONE]);
 const lab=g.createTexture(),l=document.createElement("canvas");l.width=1024;l.height=427;const x=l.getContext("2d");x.fillStyle="#f2641c";x.fillRect(0,0,1024,427);for(let i=0;i<44;i++){x.fillStyle=i%2?"#0000001c":"#ffffff12";x.fillRect(i*23.3,16,11,395)}x.fillStyle="#c94c10";x.fillRect(0,0,1024,14);x.fillRect(0,413,1024,14);x.fillRect(0,0,14,427);x.fillRect(1010,0,14,427);x.fillStyle="#fff";x.textBaseline="middle";x.textAlign="center";x.font="760 112px Wide,sans-serif";x.fillText("NET LOGISTICS",512,206,900);
 g.bindTexture(g.TEXTURE_2D,lab);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,l);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
 let W=1,H=1,q=1;const size=()=>{const d=Math.min(phone.matches?2:1.75,devicePixelRatio||1)*q;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d};
 const full=mesh([-1,-1,0,3,-1,0,-1,3,0],3);let wat;if(sea){const d=[],n=phone.matches?90:150,E=150;const f=i=>{const s=i/n*2-1;return Math.sign(s)*Math.abs(s)**1.9*E};for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=f(i),b=f(i+1),c=f(j),e=f(j+1);d.push(a,0,c,a,0,e,b,0,e,a,0,c,b,0,e,b,0,c)}wat=mesh(d,3)}
 /* draw: list of [mesh, matrix, options] */
 const draw=(L,cam,o)=>{const V=look(cam.e,cam.t),a=W/H,pr=persp(cam.f,a,cam.sx||0,cam.sy||0),VP=mul(pr,V),key=norm(o.key),c=cam.c||cam.t,LV=look([c[0]+key[0]*60,c[1]+key[1]*60,c[2]+key[2]*60],c),LP=mul(ortho(o.span,1,130),LV);
  const wv=P=>{g.uniform1f(P.u("t"),o.time);g.uniform1f(P.u("amp"),o.amp||0);g.uniform4fv(P.u("rp"),o.rp||new Float32Array(24))};
  g.enable(g.DEPTH_TEST);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,Z,Z);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(Sd.P);wv(Sd);g.uniformMatrix4fv(Sd.u("LP"),false,LP);g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(1.5,3);
  const go=(P,s)=>{for(const[m,M,q]of L){if(s&&q&&q.ns)continue;g.uniformMatrix4fv(P.u("M"),false,M);g.uniform1f(P.u("wave"),q&&q.wave?1:0);g.uniform1f(P.u("scr"),q&&q.scr||0);if(!s)g.uniform1f(P.u("dec"),q&&q.dec?1:0);g.bindVertexArray(m.v);g.drawArrays(g.TRIANGLES,0,m.n)}};go(Sd,1);
  g.disable(g.POLYGON_OFFSET_FILL);g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tex);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,lab);
  const lit=P=>{g.useProgram(P.P);wv(P);g.uniformMatrix4fv(P.u("VP"),false,VP);g.uniformMatrix4fv(P.u("LP"),false,LP);g.uniform1i(P.u("sh"),0);g.uniform3fv(P.u("eye"),cam.e);g.uniform3fv(P.u("key"),key)};
  if(sea){const IV=new Float32Array(16);for(let r=0;r<3;r++)for(let k=0;k<3;k++)IV[r*4+k]=V[k*4+r];IV[15]=1;g.disable(g.DEPTH_TEST);g.useProgram(Sk.P);g.uniformMatrix4fv(Sk.u("IV"),false,IV);g.uniform3fv(Sk.u("sun"),o.sun);g.uniform4f(Sk.u("pj"),pr[0],pr[5],-(cam.sx||0),-(cam.sy||0));g.bindVertexArray(full.v);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.DEPTH_TEST);lit(Wt);g.uniform3fv(Wt.u("sun"),o.sun);g.bindVertexArray(wat.v);g.drawArrays(g.TRIANGLES,0,wat.n)}
  lit(A);g.uniform1i(A.u("tx"),1);g.uniform1f(A.u("warm"),sea?1:.18);g.uniform3fv(A.u("fogc"),o.fog);g.uniform2f(A.u("fogd"),o.near,o.far);go(A,0);return{V,pr}};
 return{mesh,draw,size,ease(){if(q>.6){q*=.78;size()}},get a(){return W/H},get w(){return W}}}
/* ---- freight models: every one carries the same container ---- */
const box=()=>{const b=new Geo;b.box(0,0,0,6,2.5,2.36,C.or);for(const x of[-2.94,2.94])for(const z of[-1.13,1.13])b.box(x,-.02,z,.16,2.54,.16,C.or.map(v=>v*.7));for(let i=0;i<4;i++)b.box(3.02,.15,-.84+i*.56,.06,2.2,.07,C.steel);return b};
const wheels=(b,L,z,r)=>{for(const x of L)for(const s of[1,-1]){b.cyl(x,r,s*z,r,.42,C.ink);b.cyl(x,r,s*(z+.2),r*.52,.06,C.steel)}};
const truck=()=>{const b=new Geo;b.box(-.1,.95,0,6.8,.22,1.5,C.ink);b.box(4.6,.75,0,4.4,.26,1.3,C.ink);b.box(4.55,1,0,2,2.35,2.3,C.white,.94,.94,-.03);b.box(4.4,3.3,0,1.6,.62,2,C.white,.55,.8,-.3);b.box(6.35,1,0,1.75,1.18,1.7,C.white,.94,.88);b.box(5.6,2.22,0,.1,.86,1.95,C.glass,1,.94,-.06);for(const s of[1,-1]){b.box(4.95,2.2,s*1.13,.95,.8,.06,C.glass);b.cyl(3.45,2.9,s*1.05,.13,3.1,C.steel,"y",10);b.box(6.3,.95,s*.98,1.5,.32,.42,C.blue,.7,1);b.box(7.22,1.05,s*.66,.12,.3,.36,C.yel);b.box(4.3,1.12,s*1.17,1.3,.16,.05,C.blue)}b.box(7.24,1.02,0,.1,1.06,.86,C.steel);b.box(7.3,.55,0,.2,.36,2.2,C.steel);wheels(b,[-2.6,-1.55,3,4,6.3],.96,.52);return b};
const flat=()=>{const b=new Geo;b.box(0,.85,0,7.4,.3,2.2,C.ink);b.box(0,.6,0,3.6,.3,1,C.mid);for(const x of[-2.7,2.7]){b.box(x,.42,0,1.9,.36,1.5,C.tar);wheels(b,[x-.6,x+.6],.76,.42)}for(const x of[-4,4])b.box(x,.85,0,.7,.16,.3,C.mid);return b};
const loco=()=>{const b=new Geo;b.box(0,.8,0,8,.4,2.3,C.ink);b.box(-1.1,1.2,0,5.4,1.9,1.9,C.navy);b.box(-1.1,1.5,0,5.44,.34,1.94,C.or);b.box(2.1,1.2,0,1.5,2.7,2.3,C.navy,.92,.94);b.box(3.4,1.2,0,1.2,1.5,2.1,C.or,.8,.94);b.box(2.86,2.75,0,.1,.75,1.9,C.glass);for(const s of[1,-1])b.box(2.1,2.75,s*1.12,.9,.7,.08,C.glass);b.box(4.02,1.75,0,.1,.3,.8,C.yel);for(let i=0;i<3;i++)b.cyl(-2.8+i*1.5,3.1,0,.46,.2,C.mid,"y");for(const x of[-2.5,2.4]){b.box(x,.4,0,2.3,.4,1.5,C.tar);wheels(b,[x-.75,x+.75],.76,.44)}return b};
const ship=()=>{const b=new Geo,P=[[-8.4,2.5],[-7.6,3],[7,3],[10,2.55],[12.6,1.6],[14.6,.25],[15,.02]];b.hull(P,-2.2,1.7,.7,C.navy,C.red);b.box(1.6,1.7,0,17,.3,5.2,C.mid);for(const s of[1,-1]){for(let i=0;i<9;i++)b.box(-7+i*1.9,1.7,s*2.86,.1,.62,.1,C.white);b.box(.6,2.28,s*2.86,15.3,.08,.08,C.white)}
 b.box(-5.6,1.7,0,2.8,4.4,4.6,C.white);b.box(-5.6,6.1,0,2.4,1.1,5.6,C.white);b.box(-4.42,6.35,0,.1,.55,5.2,C.glass);b.box(-6.2,7.2,0,1.1,1.6,1.3,C.or,.8,.9);b.cyl(-5.1,8.3,0,.08,2.3,C.steel,"y",8);for(const s of[1,-1])for(let k=0;k<3;k++)b.box(-5.6,2.7+k*1.1,s*2.31,1.9,.42,.05,C.glass);b.box(12.2,1.7,0,.5,1,.5,C.white);b.cyl(12.8,3,0,.1,2.6,C.steel,"y",8);
 for(let k=0;k<2;k++)b.crate(0,2+k*2.52,-1.25,6,2.48,2.36,[C.blue,C.white][k]);for(const[x,z,k,w,c]of[[5.3,1.25,0,3.8,C.sky],[5.3,-1.25,0,3.8,C.red],[5.3,-1.25,1,3.8,C.yel],[5.3,1.25,1,3.8,C.white],[9.2,1.1,0,3.2,C.yel],[9.2,-1.1,0,3.2,C.blue],[9.2,-1.1,1,3.2,C.green]])b.crate(x,2+k*2.52,z,w,2.48,x>9?2.1:2.36,c);return b};
const plane=()=>{const b=new Geo,w=(i,u)=>u>.18&&u<.32||u>.68&&u<.82?i<2?C.navy:C.or:C.white;b.loft([[8.4,3.7,.02,.02],[8.1,3.75,.55,.6],[7.3,3.9,1,1.08],[6,4,1.32,1.36],[-3,4,1.32,1.36],[-6,4.35,.95,.9],[-8.6,4.8,.3,.25],[-8.8,4.82,.02,.02]],0,20,(i,u)=>i===2&&u>.9||i===2&&u<.1?C.glass:C.white);for(const s of[1,-1]){b.box(4,3.86,s*1.345,6.6,.3,.05,C.or);
  const W=(x0,x1,y,z0,z1,x2,x3,yy,c)=>{const h=.16,a=[[x0,y,z0],[x1,y,z0],[x3,yy,z1],[x2,yy,z1]],t=a.map(p=>[p[0],p[1]+h*2,p[2]]);const F=(...v)=>s>0?b.quad(...v,c):b.quad(v[3],v[2],v[1],v[0],c);F(t[0],t[3],t[2],t[1]);F(a[0],a[1],a[2],a[3]);F(a[1],t[1],t[2],a[2]);F(a[3],t[3],t[0],a[0]);F(a[2],t[2],t[3],a[3])};
  W(-1.4,2.4,5,s*.8,s*8.6,-1.3,.2,5.5,C.steel);W(-8.6,-6.7,4.9,s*.2,s*3.6,-8.9,-7.9,5.1,C.steel);for(const z of[3.7,7])b.cyl(1.6,4.7,s*z,.56,2.1,C.navy,"x",16),b.cyl(2.7,4.7,s*z,.4,.1,C.steel,"x",16)}
 const f=[[-8.9,5,0],[-6.2,5,0],[-8,8.3,0],[-9.3,8.3,0]];for(const s of[.12,-.12]){const v=f.map(p=>[p[0],p[1],s]);s>0?b.quad(...v,C.or):b.quad(v[3],v[2],v[1],v[0],C.or)}b.quad([-6.2,5,.12],[-6.2,5,-.12],[-8,8.3,-.12],[-8,8.3,.12],C.or);for(const x of[-2.2,2.2])b.box(x,2.5,0,.3,.6,1.8,C.mid);return b};
const road=()=>{const b=new Geo;for(let i=-90;i<90;i++){b.box(i+.5,-.12,0,1.001,.3,5.4,C.tar);for(const s of[1,-1])b.box(i+.5,.18,s*2.45,1.001,.03,.14,C.white);if(i%3)b.box(i+.5,.18,-1.75,1.001,.03,.14,C.yel)}return b};
const rail=()=>{const b=new Geo;for(let i=-75;i<75;i++){b.box(i*1.2,-.1,0,.5,.18,3.1,C.tan);for(const s of[1,-1])b.box(i*1.2,.08,s*.76,1.201,.2,.14,C.steel)}return b};
const pic=i=>i.complete?Promise.resolve():new Promise(r=>i.onload=i.onerror=r),ease=x=>x<.5?4*x*x*x:1-(2-2*x)**3/2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const hq=/hq/.test(location.search),loop=(cv,fn,S)=>{let vis=false,on=0,last=0,n=0,sum=0;const f=t=>{on=0;const dt=cl((t-last)/1000,0,.05);last=t;fn(dt);if(++n>8){sum+=dt;if(n===48){if(sum/40>.027&&!hq&&!still)S.ease();n=0;sum=0}}if(vis&&!still)go()};const go=()=>{if(!on){on=1;requestAnimationFrame(f)}};new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis){last=performance.now();go()}},{rootMargin:"60px"}).observe(cv);return go};
/* ---- 1. the new wave ---- */
function wave(){const cv=$("#sea"),hero=$("#top"),S=stage(cv,true);S.size();const m={box:S.mesh(box().a),truck:S.mesh(truck().a),flat:S.mesh(flat().a),loco:S.mesh(loco().a),ship:S.mesh(ship().a),plane:S.mesh(plane().a),road:S.mesh(road().a),rail:S.mesh(rail().a),b2:S.mesh(new Geo().crate(0,0,0,6,2.5,2.36,C.sky).a)};
 const deck=[2,1.18,2.62,1.18],on=[0,0,0,1],rp=new Float32Array(24).fill(-99);let mode=3,t=8,by=deck[3]+.18,vy=0,hop=0,ri=0,mx=0,my=0,cx=0,cy=0,run=0,zoom=phone.matches?1.24:1.14,panx=phone.matches?-.27:0,lp=null,cam,mat;
 const H=(x,z)=>{let h=Math.sin(x*.285+z*.07-t*1.15)*.62+Math.sin(x*.52-z*.33-t*1.5)*.2+Math.sin(x*.16+z*.45+t*.8)*.2;for(let i=0;i<6;i++){const a=t-rp[i*4+2];if(a>0&&a<5){const d=Math.hypot(x-rp[i*4],z-rp[i*4+1])-a*5;h+=rp[i*4+3]*Math.exp(-a*.9)*Math.exp(-d*d*.32)*Math.cos(d*1.5)}}return h};
 const pose=(x,y,z,l=2.6,r=0)=>{const a=H(x-l,z),b=H(x+l,z);return at(x,(a+b)/2+y,z,Math.atan2(b-a,2*l),r?-Math.atan2(H(x,z+1.6)-H(x,z-1.6),3.2)*r:0)};
 const frame=dt=>{const k=still?1:1-Math.exp(-dt*3.2);t+=still?0:dt;run+=dt*7;cx+=(mx-cx)*Math.min(1,dt*3);cy+=(my-cy)*Math.min(1,dt*3);for(let i=0;i<4;i++)on[i]+=((i===mode?1:0)-on[i])*(i===mode?k*.85:k);
  const ph=phone.matches,want=mode===2?3.9:deck[mode]+(mode===0?0:.18);if(still)by=want;else{vy+=((want-by)*34-vy*7.5)*dt;by+=vy*dt;if(mode!==2&&by<want-.35){by=want-.35;vy=Math.abs(vy)*.2}}
  const L=[],s=x=>-(1-ease(cl(x)))*9;
  if(on[0]>.01){const M=pose(0,s(on[0]),-0,6,.5);L.push([m.ship,mul(M,at(0,0,-1.25))])}
  if(on[1]>.01){const y=s(on[1])+.24;L.push([m.rail,at(0,s(on[1])+.05,0),{wave:1,scr:-(run%1.2)}],[m.flat,pose(0,y,0)],[m.loco,pose(8.7,y,0)],[m.flat,pose(-8.6,y,0)],[m.b2,mul(pose(-8.6,y,0),at(0,1.16,0))])}
  if(on[3]>.01){const y=s(on[3])+.2;L.push([m.road,at(0,s(on[3])+.05,0),{wave:1,scr:-(run%3)}],[m.truck,pose(0,y,0,3.2)])}
  const f=Math.sin(t*1.1)*.18;if(on[2]>.01)L.push([m.plane,at((1-ease(cl(on[2])))*-26,3.9-2.62+2.5+f+(1-ease(cl(on[2])))*9,0,.05+Math.sin(t*.8)*.02,Math.sin(t*.9)*.05)]);
  const a=mode===2?1:0;hop+=(a-hop)*k;const B=pose(0,0,0,lerp(3.2,6,cl(on[0]*1.4-.3)),.5*cl(on[0]*1.4-.3));B[13]=lerp(B[13],0,hop)+by+f*hop;if(hop>.5)B.set(at(0,by+f,0,.05,Math.sin(t*.9)*.05));L.push([m.box,B,{dec:1}]);
  const as=S.a,zw=(ph?[1.35,1.12,1.5,1.24]:[1.5,1.2,1.6,1.14])[mode];zoom+=(zw-zoom)*k;panx+=((ph?[-.12,-.04,-.06,-.27]:[.04,0,.1,0])[mode]-panx)*k;const q=zoom,c=ph?{e:[(13+cx*1.5)*q,(4.6-cy*.6)*(.5+q/2),27*q],t:[0,2.6,0],f:.66,sx:panx,sy:.36}:{e:[(11.5+cx*2.2)*q,(4.1-cy*.9)*(.5+q/2),20.5*q],t:[0,2.5,0],f:as>1.5?.62:.68,sx:(as>1.2?.43:.2)+panx,sy:-.2};c.t=[0,2.5+(ph?2.6:1.5)*hop,0];cam=c;
  const d=norm(sub(ph?[1.5,-.4,-24]:[-5.6,3.1,-24],[c.e[0]*.55,2.2,c.e[2]*.4]));mat=S.draw(L,c,{key:[.45,.72,.62],span:19,time:t,amp:1,rp,sun:d,fog:[1,.42,.13],near:45,far:120});hero.dataset.ready=1};
 const go=loop(cv,frame,S);
 const set=n=>{if(n===mode)return;mode=n;vy=8.5;splash(0,0,.9);btn.forEach((b,i)=>b.setAttribute("aria-pressed",i===n));go()};
 const splash=(x,z,w)=>{rp.set([x,z,t,w],ri*4);ri=(ri+1)%6};
 const btn=[...document.querySelectorAll("#modes button")];btn.forEach((b,i)=>b.onclick=()=>set(i));
 const hit=e=>{if(!mat)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=1-(e.clientY-r.top)/r.height*2,V=mat.V,p=mat.pr,v=[(x-(cam.sx||0))/p[0],(y-(cam.sy||0))/p[5],-1],d=[0,1,2].map(i=>V[i*4]*v[0]+V[i*4+1]*v[1]+V[i*4+2]*v[2]);if(d[1]>-.01)return;const k=-cam.e[1]/d[1];return k<70?[cam.e[0]+d[0]*k,cam.e[2]+d[2]*k]:null};
 hero.addEventListener("pointermove",e=>{if(still)return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;const q=hit(e);if(q&&(!lp||Math.hypot(q[0]-lp[0],q[1]-lp[1])>3.2)){lp=q;splash(q[0],q[1],.62)}});hero.addEventListener("pointerdown",e=>{const q=hit(e);if(q&&!still)splash(q[0],q[1],1.1)});
 new ResizeObserver(()=>{S.size();go()}).observe(cv)}
/* ---- 2. the working port ---- */
function port(){const cv=$("#yard"),S=stage(cv,false);S.size();const D=17,g=new Geo,G=(...a)=>new Geo().box(...a),st=[];
 g.box(D*2.5,-1.2,1.5,D*7.4,1.2,17,C.conc);g.box(D*2.5,-1.4,-7.2,D*7.4,1.32,.5,C.yel);g.box(D*2.5,-2.2,1.5,D*7.4,1,16.6,C.mid);g.box(D*2.5,0,7.4,D*7.4,.03,3.6,C.tar);for(let i=-7;i<34;i++)g.box(D*2.5-45+i*3.6,.03,7.4,1.7,.02,.12,C.white);for(let i=0;i<6;i++){g.box(i*D-8.5,0,1.2,.14,.02,8,C.white)}
 /* 0 pallets into a shared trailer */
 g.box(-11.4,0,-1.6,12.2,1.1,5,C.mid);g.box(-11.4,1.1,-1.6,12.3,.1,5.1,C.steel);g.box(1.4,1.05,-1.6,11,.18,3,C.ink);g.box(1.4,1.23,-3.05,11,3,.1,C.white);g.box(1.4,4.2,-1.6,11,.12,3,C.white);g.box(6.86,1.23,-1.6,.1,3,3,C.white);g.box(1.4,1.23,-.14,11,.28,.08,C.or);for(let i=0;i<6;i++)g.box(-3.9+i*2.12,1.5,-3,.08,2.6,.06,C.grey);wheels(g,[-2.6,-1.4],.96,.52);for(const b of[g]){for(const x of[-2.6,-1.4]){b.cyl(x,.52,-.5,.52,.42,C.ink);b.cyl(x,.52,-.26,.27,.06,C.steel)}b.box(5.4,0,-.6,.2,1.05,.2,C.mid)}
 const pal=[C.kraft,C.sky,C.or,C.white,C.yel].map(c=>S.mesh(new Geo().pallet(0,0,0,c,1.6,1.5).a));
 /* 1 pier crane */
 const x1=D;for(const s of[-1,1])for(const z of[-6.2,.8]){g.box(x1+s*4.2,0,z,.6,11,.6,C.blue);g.box(x1+s*4.2,0,z,1.4,.6,1,C.ink)}for(const z of[-6.2,.8])g.box(x1,8.4,z,9,.5,.5,C.blue);for(const s of[-1,1]){g.box(x1+s*4.2,8.4,-2.7,.45,.5,7,C.blue);g.bar([x1+s*4.2,.6,-6.2],[x1+s*4.2,8.4,.8],.24,C.blue);g.box(x1+s*1.5,11,-6,.5,.8,23,C.blue);g.bar([x1+s*1.5,15,-2.7],[x1+s*1.5,11.6,-16],.16,C.steel);g.bar([x1+s*1.5,15,-2.7],[x1+s*1.5,11.6,4.6],.16,C.steel);g.box(x1+s*1.5,11.6,-2.7,.36,3.4,.36,C.blue)}g.box(x1,11.1,-2.7,8.8,.6,.6,C.blue);g.box(x1,11.8,3,3.6,1.8,2,C.white);
 g.box(x1,.95,-1.6,6.8,.22,1.5,C.ink);for(const x of[-2.4,-1.2,2.4])for(const z of[-2.5,-.7]){g.cyl(x1+x,.52,z,.52,.42,C.ink)}
 const sh=S.mesh(ship().a),trol=S.mesh(G(0,0,0,3.6,.5,1.6,C.or).a),spr=S.mesh(new Geo().box(0,0,0,5.6,.28,1.9,C.yel).a),cab=S.mesh(G(0,0,0,.07,1,.07,C.ink).a),bx=S.mesh(box().a);
 /* 2 pick and pack */
 const x2=D*2;g.box(x2,1.25,-1.4,14,.22,2.2,C.tar);for(const s of[-1,1])g.box(x2,1.3,-1.4+s*1.12,14,.3,.12,C.or);for(let i=0;i<6;i++)for(const s of[-1,1])g.box(x2-6.2+i*2.48,0,-1.4+s*.9,.18,1.3,.18,C.mid);for(const s of[-1,1])g.box(x2,1.4,-1.4+s*1.5,.5,4,.4,C.navy);g.box(x2,5.2,-1.4,1.5,.9,3.6,C.navy);g.box(x2,5.5,.43,1,.3,.05,C.yel);for(let r=0;r<3;r++){g.box(x2,.5+r*1.7,-5,11,.12,1.5,C.steel);for(let i=0;i<8;i++)if((i*7+r*3)%5)g.box(x2-4.7+i*1.34,.62+r*1.7,-5,1,.7+((i+r)%3)*.2,1.1,[C.kraft,C.tan,C.white,C.sky][(i+r*2)%4])}for(const s of[-1,1])for(const z of[-5.7,-4.3])g.box(x2+s*5.4,0,z,.14,5,.14,C.navy);
 const pk=S.mesh(new Geo().box(0,0,0,1.35,1.05,1.35,C.kraft).box(0,1.05,0,.22,.012,1.36,C.tan).a),lb=S.mesh(new Geo().box(.2,1.05,.1,.72,.03,.6,C.white).box(.2,1.081,.0,.5,.01,.08,C.ink).box(.2,1.081,.18,.5,.01,.12,C.ink).box(0,.3,.68,.7,.45,.02,C.white).a),prs=S.mesh(new Geo().box(0,0,0,.95,.3,.95,C.yel).box(0,.3,0,.24,2.4,.24,C.steel).a);
 /* 3 consolidation */
 const x3=D*3,o3=C.or.map(v=>v*.8);g.box(x3,0,-1.6,11,.35,4.6,C.ink);g.box(x3,.35,-3.85,11,4.2,.12,C.or);for(let i=0;i<20;i++)g.box(x3-5.2+i*.55,.45,-3.76,.16,4,.08,o3);for(const s of[-1,1])g.box(x3+s*5.45,.35,-1.6,.12,4.2,4.6,C.or);g.box(x3,.35,.7,11,.5,.1,C.or);for(const s of[-1,1])for(const z of[-3.85,.7])g.box(x3+s*5.45,.2,z,.26,4.5,.26,o3);g.box(x3,4.5,-3.85,11.1,.2,.26,o3);
 const cr=[C.kraft,C.sky,C.white,C.yel,C.tan,C.green].map(c=>S.mesh(new Geo().box(0,0,0,1.96,1.5,1.9,c).box(0,.66,0,1.98,.14,1.92,c.map(v=>v*.72)).a)),lid=S.mesh(new Geo().box(0,0,0,11.2,.2,4.8,C.or).a);
 /* 4 forwarding */
 const x4=D*4;g.box(x4,0,-4.6,16.9,.12,3,C.mid);for(let i=0;i<21;i++)g.box(x4-8+i*.8,.1,-4.6,.3,.1,2.6,C.tan);for(const s of[-1,1])g.box(x4,.2,-4.6+s*.76,16.9,.16,.12,C.steel);g.box(x4,0,-.6,16.9,.03,3.4,C.tar);for(let i=0;i<6;i++)g.box(x4-7+i*2.9,.03,-.6,1.5,.02,.12,C.yel);
 const tk=S.mesh(truck().a),fl=S.mesh(flat().a),lc=S.mesh(loco().a),pl=S.mesh(plane().a),b2=S.mesh(new Geo().crate(0,0,0,6,2.5,2.36,C.white).a);
 /* 5 racks */
 const x5=D*5;for(const z of[-5.4,-2.4])for(let r=0;r<4;r++){if(r<3||1)for(const s of[-1,1])g.box(x5,r*2.05+.1,z+s*.7,14,.16,.12,C.or);for(let i=0;i<7;i++)if((i*5+r*3+(z<-3?2:0))%6&&!(z>-3&&r===2&&i===3))g.pallet(x5-6+i*2,r*2.05+.26,z,[C.kraft,C.tan,C.white,C.kraft,C.sky,C.kraft][(i*3+r+(z<-3?1:0))%6],1.45,1.15)}for(const z of[-5.4,-2.4])for(let i=0;i<8;i++)for(const s of[-1,1])g.box(x5-7+i*2,0,z+s*.72,.14,8.1,.14,C.blue);
 const fk=S.mesh((()=>{const b=new Geo;b.box(0,.35,.9,1.5,1,1.9,C.yel);b.box(0,1.35,1.5,1.3,.5,.7,C.ink);for(const x of[-.6,.6]){for(const z of[.2,1.6])b.box(x,1.3,z,.1,1.7,.1,C.ink);b.box(x*.7,.1,-.35,.14,6.4,.16,C.mid)}b.box(0,2.95,.9,1.5,.1,1.7,C.ink);for(const z of[.3,1.6])for(const s of[-1,1])b.cyl(s*.72,.36,z,.36,.26,C.ink,"x");return b})().a),frk=S.mesh(new Geo().box(-.42,0,-1.1,.16,.1,1.4,C.ink).box(.42,0,-1.1,.16,.1,1.4,C.ink).box(0,0,-.45,1.3,.7,.1,C.ink).a),kp=S.mesh(new Geo().pallet(0,0,0,C.or,1.45,1.15).a);
 const base=S.mesh(g.a);let t=3,n=0,x=0,ox=0,oy=0,tx=0,ty=0,drag=null,free=null;
  const frame=dt=>{if(still)x=free??n;else{t+=dt;x+=((free??n)-x)*(1-Math.exp(-dt*2.6))}ox+=(tx-ox)*Math.min(1,dt*4);oy+=(ty-oy)*Math.min(1,dt*4);const L=[[base,at(0,0,0)]],near=i=>Math.abs(x-i)<1.7;
  if(near(0))for(let i=0;i<5;i++){const T=t/12%1,u=ease(cl((T-.06*i)/.2))-ease(cl((T-.64-.04*(4-i))/.18)),e=5.6-i*2;L.push([pal[i],at(lerp(-6.6-i*2.1,e,u),lerp(1.2,1.24,u),-1.6)])}
  if(near(1)){L.push([sh,at(x1,-1.2+Math.sin(t*.9)*.12,-12.2,0,0,1)]);const u=(t/10)%1,a=u<.5?u*2:2-u*2,z=lerp(-13.4,-1.6,ease(cl((a-.28)/.44))),dn=a<.28?1-ease(cl(a/.28)):a>.72?ease(cl((a-.72)/.28)):0,y=lerp(8,a<.5?6.6:1.18,dn);L.push([trol,at(x1,10.6,z)],[spr,at(x1,y+2.5,z)],[bx,at(x1,y,z),{dec:1}]);for(const s of[-1,1]){const M=at(x1+s*1.4,y+2.7,z);M[5]=10.6-y-2.7;L.push([cab,M])}}
  if(near(2)){const sp=2.7,o=t*.55%1;for(let i=-3;i<3;i++){const q=(i+(o<.55?0:ease((o-.55)/.45)))*sp+(0);L.push([pk,at(x2+q,1.47,-1.4)]);if(q>.02||q>-.02&&o>.3)L.push([lb,at(x2+q,1.47,-1.4)])}const d=o<.2?ease(o/.2):o<.34?1:o<.54?1-ease((o-.34)/.2):0;L.push([prs,at(x2,lerp(3.7,2.56,d),-1.4)])}
  if(near(3)){const u=(t/13)%1*13;for(let i=0;i<20;i++){const c=i%5,r=i/10|0,z=(i/5|0)%2,s=u-.35*i,yy=.36+r*1.52,k=cl(s/.55),e=u>11.6?cl((u-11.6)/1):0;if(s>0)L.push([cr[(i*5+r)%6],at(x3-4.18+c*2.09,yy+(1-k*k)*7+ease(e)*9,z?-.42:-2.7),])}const q=u>8?ease(cl((u-8)/1.2)):0,z=u>11?ease(cl((u-11)/1)):0;L.push([lid,at(x3,4.62+(1-q)*4.2+z*7+(1-q)*(u<8?3:0),-1.6)])}
  if(near(4)){const a=(t*3.4)%30-15,k=.62,F=v=>x4+v;const A=((t*3)%34)-17;if(Math.abs(A)<17){const e=cl((17-Math.abs(A))/3);L.push([tk,at(F(A*.62),.03,-.6,0,0,k*e+.001)],[bx,at(F(A*.62),.03+1.18*k*e,-.6,0,0,k*e+.001),{dec:1}])}for(let i=0;i<3;i++){const v=((t*2.3+i*5.4)%27)-13.5,e=cl((13.5-Math.abs(v))/3),s=k*e+.001;L.push([i===2?lc:fl,at(F(v*.62),.3,-4.6,0,0,s)]);if(i<2)L.push([i?b2:bx,at(F(v*.62),.3+1.16*s,-4.6,0,0,s),{dec:!i}])}const h=t*.38;L.push([pl,at(F(Math.cos(h)*6.4),6.1+Math.sin(t)*.2,-3.4-Math.sin(h)*3.4,.04,-.24,.46,h+1.5708)])}
  if(near(5)){const u=(t/11)%1,go=u<.2?ease(u/.2):u>.8?1-ease((u-.8)/.2):1,up=u<.2?0:u<.4?ease((u-.2)/.2):u<.62?1:u<.8?1-ease((u-.62)/.18):0,in_=u<.4?0:u<.5?ease((u-.4)/.1):u<.62?1-ease((u-.52>0?u-.52:0)/.1):0,put=u>.5,X=x5+lerp(-6.5,0,go),Y=.12+up*4.28,Z=1.1-in_*1.75;L.push([fk,at(X,0,Z)],[frk,at(X,Y,Z)],[kp,at(put?x5:X,put?4.36:Y+.1,put?-2.4:Z-1.75)])}
  {const r=D*7;for(let i=0;i<4;i++){const v=((t*4.6+i*r/4)%r)-D*.7;if(Math.abs(v/D-x)<1.9)L.push([tk,at(v,.03,7.4,0,0,.62)],[i%2?b2:bx,at(v,.03+1.18*.62,7.4,0,0,.62),{dec:!(i%2)}])}}
  const ph=innerWidth<=980,X=x*D,as=S.a,cr1=Math.max(0,1-Math.abs(x-1)),wide=as>1.5;const d=ph?(as<1.1?38:32):wide?29:34,dd=d*(1+cr1*.22),an=.42+ox*.35,c={t:[X,3.1+cr1*2.4,-1.4],c:[X,2,-2],f:ph?.5:.52,sx:ph?0:wide?.36:.3,sy:ph?.02:.02};c.e=[X+Math.sin(an)*dd,12+oy*4+cr1*2,-1.4+Math.cos(an)*dd*.93];S.draw(L,c,{key:[-.42,.86,.52],span:20,time:t,fog:hex("#cfe3f5"),near:44,far:78});cv.dataset.ready=1};
 const go=loop(cv,frame,S),li=[...document.querySelectorAll("#ops li")];
 const pick=i=>{n=i;free=null;li.forEach((l,k)=>{l.classList.toggle("on",k===i);l.firstElementChild.setAttribute("aria-expanded",k===i)});if(still)go()};
 li.forEach((l,i)=>l.firstElementChild.onclick=()=>pick(i));
 cv.addEventListener("pointerdown",e=>{drag=[e.clientX,x];cv.setPointerCapture(e.pointerId);cv.classList.add("drag")});cv.addEventListener("pointermove",e=>{if(drag){free=cl(drag[1]-(e.clientX-drag[0])/cv.clientWidth*2,-.15,5.15);if(still)go()}else if(e.pointerType==="mouse"){const r=cv.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1}});for(const k of["pointerup","pointercancel"])cv.addEventListener(k,()=>{if(drag){drag=null;cv.classList.remove("drag");if(free!==null)pick(Math.round(cl(free,0,5)))}});
 new ResizeObserver(()=>{S.size();go()}).observe(cv)}
const run=(f,c)=>{try{f()}catch(e){console.warn(e);c.remove()}};
document.fonts.load('760 40px Wide','NET').finally(()=>{run(wave,$("#sea"));new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();run(port,$("#yard"))}},{rootMargin:"500px"}).observe($("#yard"))});
/* ---- menu, service list without 3D, form ---- */
const bg=$(".burger"),nav=$("#menu"),sh=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v)};bg.onclick=()=>sh(!nav.classList.contains("open"));nav.addEventListener("click",e=>e.target.closest("a")&&sh(false));addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){sh(false);bg.focus()}});
document.querySelectorAll("[data-x]").forEach(a=>a.addEventListener("click",e=>e.preventDefault()));
$("#form").addEventListener("submit",e=>{e.preventDefault();$("#ok").textContent="This is a design preview. Please contact Net Logistics at 910-338-5042."});
})();
