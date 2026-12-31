import B from './bones.js';
/* ---- small math: 3x3 as 9 numbers, columns first ---- */
const mm=(a,b)=>{const o=new Array(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++)o[i*3+j]=a[j]*b[i*3]+a[3+j]*b[i*3+1]+a[6+j]*b[i*3+2];return o},mv=(m,v)=>[m[0]*v[0]+m[3]*v[1]+m[6]*v[2],m[1]*v[0]+m[4]*v[1]+m[7]*v[2],m[2]*v[0]+m[5]*v[1]+m[8]*v[2]],tv=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]];
const X=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,c,s,0,-s,c]},Y=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,1,0,s,0,c]},Z=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,0,-s,c,0,0,0,1]},I=[1,0,0,0,1,0,0,0,1],add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{const l=Math.hypot(...a);return[a[0]/l,a[1]/l,a[2]/l]};
/* ---- the column, from the sacrum up: name, shape, size, half height, disc below, resting angle, stiffness ---- */
const D=Math.PI/180,V=[];
[5,4,3,2,1].forEach((n,i)=>V.push({n:'L'+n,k:'l',s:[1.04,1.03,1,.96,.92][i],h:1.34,d:[1.15,1.15,1.05,.95,.85][i],a:[17,12,9,7,5][i],w:2.4,z:1.7}));
for(let n=12;n>0;n--)V.push({n:'T'+n,k:'t',s:n>9?1.12+.055*(n-9):n>3?.96+.026*(n-3):.93,h:1.1,d:n>9?.6:.42,a:n>10?0:-3.9,w:1.62,z:1.5});
[7,6,5,4,3].forEach((n,i)=>V.push({n:'C'+n,k:'c',s:[1.16,1.08,1.04,1,.98][i],h:.62,d:.5,a:[3,5,6,6,5][i],w:1,z:.82}));
V.push({n:'C2',k:'x',s:1,h:.62,d:.45,a:4,w:1,z:.82},{n:'C1',k:'a',s:1,h:.35,d:.12,a:0,w:0,z:0});
const N=V.length;export const LEVELS=V.map(v=>v.n);
const LIT=`
uniform highp sampler2DShadow Sh;uniform mat4 LM;uniform vec3 sun;
float lit(vec3 p,float b){vec4 q=LM*vec4(p,1.);vec3 s=q.xyz*.5+.5;s.z-=b;vec2 t=vec2(.9)/vec2(textureSize(Sh,0));return(texture(Sh,s+vec3(-t.x,-t.y,0.))+texture(Sh,s+vec3(t.x,-t.y,0.))+texture(Sh,s+vec3(-t.x,t.y,0.))+texture(Sh,s+vec3(t.x,t.y,0.)))*.25;}`;
const vs=`#version 300 es
precision highp float;layout(location=0) in vec3 a;layout(location=1) in vec4 n;uniform mat4 P;uniform mat3 R;uniform vec3 T,S;out vec3 vn,vp,vo;out float ao;
void main(){vec3 p=R*(a*S)+T;vo=a;vp=p;vn=R*normalize(n.xyz/S);ao=n.w;gl_Position=P*vec4(p,1.);}`;
const fs=`#version 300 es
precision highp float;in vec3 vn,vp,vo;in float ao;uniform vec3 eye;uniform vec4 hot;uniform float dk;out vec4 o;${LIT}
void main(){vec3 n=normalize(vn),v=normalize(eye-vp);float d=dot(n,sun),l=max(d,0.)*lit(vp,.004),A=clamp(ao*1.12,0.,1.);
 vec3 b=mix(vec3(.93,.865,.745),vec3(.30,.62,.90),dk);
 float g=sin(vo.y*31.+sin(vo.x*9.)*2.)*sin(vo.x*27.+vo.z*13.);b*=1.-.022*g*(1.-dk);
 b=mix(b,vec3(1.,.36,.05),hot.a*.92);
 vec3 warm=mix(vec3(.62,.27,.15),vec3(1.),smoothstep(.0,.75,A));warm=mix(warm,vec3(.35,.55,.85),dk*.4);
 vec3 c=b*warm*(l*1.02*vec3(1.,.955,.87)+(.24+.17*n.y+.10*n.z)*A*vec3(.66,.86,1.12)+smoothstep(-.35,.4,d)*(1.-smoothstep(.4,.9,d))*.05*vec3(1.,.5,.3));
 float f=pow(1.-max(dot(n,v),0.),4.);c+=f*vec3(.10,.24,.36)*A;c+=pow(max(dot(n,normalize(sun+v)),0.),38.)*l*mix(.13,.5,dk);c+=b*hot.a*.16;
 o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);}`;
const ws=`#version 300 es
precision highp float;layout(location=0) in vec3 a;uniform mat4 P;uniform float wz;out vec3 vp;void main(){vp=vec3(a.xy*160.,wz);gl_Position=P*vec4(vp,1.);}`;
const wf=`#version 300 es
precision highp float;in vec3 vp;uniform vec2 fade;out vec4 o;${LIT}
void main(){vec4 q=LM*vec4(vp,1.);vec3 s=q.xyz*.5+.5;s.z-=.002;vec2 t=2.6/vec2(textureSize(Sh,0));float m=0.;
 m+=texture(Sh,s)*2.;m+=texture(Sh,s+vec3(t.x,0.,0.));m+=texture(Sh,s-vec3(t.x,0.,0.));m+=texture(Sh,s+vec3(0.,t.y,0.));m+=texture(Sh,s-vec3(0.,t.y,0.));m+=texture(Sh,s+vec3(t*.7,0.));m+=texture(Sh,s-vec3(t*.7,0.));m+=texture(Sh,s+vec3(t.x*.7,-t.y*.7,0.));m+=texture(Sh,s+vec3(-t.x*.7,t.y*.7,0.));
 float a=(1.-m*.1)*.50*smoothstep(fade.x,fade.y,gl_FragCoord.y);o=vec4(vec3(.0,.10,.36)*a,a);}`;
const bs=`#version 300 es
precision highp float;layout(location=0) in vec3 a;uniform mat4 P;uniform vec3 c;uniform float r;out vec2 u;void main(){u=a.xy;gl_Position=P*vec4(c+vec3(a.xy*r,0.),1.);}`;
const bf=`#version 300 es
precision highp float;in vec2 u;uniform float k,ph;out vec4 o;void main(){float r=length(u),t=atan(u.y,u.x)+ph,n=13.;float c=abs(fract(t/6.28318*n)-.5)*2.;float id=floor(t/6.28318*n);float L=mix(.62,.98,fract(sin(mod(id,n)*12.98)*43.7))*k;
 float e=.27*k+max(L-.27*k,0.)*pow(1.-c,2.3);float w=fwidth(r)+.002;float a=1.-smoothstep(e-w,e+w,r*(1.+.0*c));o=vec4(vec3(1.,.478,.102)*a,a);}`;
export function spine(cv){
 const g=cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});if(!g)return null;
 const mk=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw g.getShaderInfoLog(h);g.attachShader(p,h)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw g.getProgramInfoLog(p);const u={};for(let i=0,n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i<n;i++){const x=g.getActiveUniform(p,i).name;u[x]=g.getUniformLocation(p,x)}return{p,u}};
 const pb=mk(vs,fs),pd=mk(vs,`#version 300 es
precision mediump float;void main(){}`),pw=mk(ws,wf),ps=mk(bs,bf);
 const M={};for(const k in B){const q=B[k],s=atob(q.b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const pos=new Int16Array(u.buffer,0,q.n*3),nr=new Int8Array(u.buffer,q.n*6,q.n*3),ao=new Uint8Array(u.buffer,q.n*9,q.n),fa=new Uint16Array(u.buffer.slice(q.n*10));const d=new Float32Array(q.n*7);for(let i=0;i<q.n;i++){for(let j=0;j<3;j++){d[i*7+j]=pos[i*3+j]/32767*q.s;d[i*7+3+j]=nr[i*3+j]/127}d[i*7+6]=ao[i]/255}
  const a=g.createVertexArray();g.bindVertexArray(a);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,28,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,4,g.FLOAT,false,28,12);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,fa,g.STATIC_DRAW);const smp=[];for(let i=0;i<q.n;i+=k==='s'?9:23)smp.push([d[i*7],d[i*7+1],d[i*7+2]]);M[k]={a,n:fa.length,smp}}
 const quad=g.createVertexArray();g.bindVertexArray(quad);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,0,0);g.bindVertexArray(null);
 let SW=1536,SH=768;const st=g.createTexture();g.bindTexture(g.TEXTURE_2D,st);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,SW,SH);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,st,0);g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);g.bindFramebuffer(g.FRAMEBUFFER,null);
 const th=V.map(()=>[0,0]),om=V.map(()=>[0,0]),F=V.map(()=>({p:[0,0,0],r:I,j:[0,0,0],dp:[0,0,0],dr:I}));const base=X(-36*D);
 const fk=()=>{let r=base,p=[0,0,0],top=1.2;for(let i=0;i<N;i++){const v=V[i],H=v.h*v.s,a=v.a*D+th[i][0],b=th[i][1];const j=add(p,mv(r,[0,top+v.d/2,0])),h=mm(r,mm(Z(b/2),X(a/2)));F[i].j=j;F[i].dp=j;F[i].dr=h;r=mm(r,mm(Z(b),X(a)));p=add(j,mv(r,[0,v.d/2+H,0]));F[i].p=p;F[i].r=r;top=H}};fk();const rest=F.map(f=>({p:f.p,r:f.r}));
 const c0=(()=>{let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(const f of F)for(let k=0;k<3;k++){a[k]=Math.min(a[k],f.p[k]);b[k]=Math.max(b[k],f.p[k])}return[(a[0]+b[0])/2,(a[1]+b[1])/2-3.4,(a[2]+b[2])/2+1]})();
 const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o};
 const look=(e,z,up)=>{const x=norm(cross(up,z)),y=cross(z,x),d=v=>-dot(v,e);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,d(x),d(y),d(z),1]};
 const sun=norm([-.50,.66,.72]);let PV,LM,eye,Q=I;
 let ok=null;const reach=(i,p)=>{const v=V[i],r=v.s*(i<5?2.4:i<17?2:1.4),w=api.world(p);return[w[0]-r,w[0]+r,w[1]-r]};
 const out=()=>{const L=api.edge;for(let i=0;i<N;i++){const e=reach(i,F[i].p);if(e[0]<L[0]||e[1]>L[1]||e[2]<L[2])return true}return false};
 const api={n:N,cam:{roll:-90*D,yaw:-90*D,turn:26*D,x:0,y:0,h:44,f:.30,wall:-9},grab:-1,target:null,hot:-1,glow:0,ph:0,F,V,
  kick(i,x,z){om[i][0]+=x;om[i][1]+=z},
  world(p){return mv(Q,add(p,c0,-1))},
  bound(l){/* left, right, bottom; never tighter than the resting spine */const L=l.slice();rest.forEach((f,i)=>{const e=reach(i,f.p);L[0]=Math.min(L[0],e[0]-.3);L[1]=Math.max(L[1],e[1]+.3);L[2]=Math.min(L[2],e[2]-.3)});api.lim=l;api.edge=L;ok=null},
  /* joints are springs; a pull on one vertebra turns every joint below it */
  step(dt){let e=0;const n=Math.max(1,Math.ceil(dt/.004));dt/=n;for(let s=0;s<n;s++){fk();let f=null,P;if(api.grab>=0&&api.target){P=F[api.grab].p;const w=api.world(P);f=tv(Q,[(api.target[0]-w[0]),(api.target[1]-w[1]),(api.target[2]-w[2])*.2]);const l=Math.hypot(...f);if(l>16)f=f.map(x=>x*16/l)}
    e=0;for(let i=0;i<N;i++){const r=i?F[i-1].r:base,ks=i<5?1500:i<17?2100:620,m=i<5?9:i<17?5.5:1.6;let tx=0,tz=0;if(f&&i<=api.grab){const t=cross(add(P,F[i].j,-1),f);tx=dot(t,[r[0],r[1],r[2]])*3.2;tz=dot(t,[r[6],r[7],r[8]])*3.2}
     const lim=i<5?.16:i<17?.085:.17;for(let k=0;k<2;k++){const a=th[i][k],q=a/lim;let ac=((k?tz:tx)-ks*a*(1+q*q*2.2))/m-om[i][k]*(f?9:4.2);om[i][k]+=ac*dt;om[i][k]=Math.max(-9,Math.min(9,om[i][k]));th[i][k]+=om[i][k]*dt;e+=om[i][k]*om[i][k]+a*a*.2}}}
   fk();
   /* the spine never leaves the free space: a step that would cross its edge is taken only as far as the edge */
   if(api.lim){if(!ok)ok=V.map(()=>[0,0]);const T=th.map(a=>a.slice()),set=k=>{for(let i=0;i<N;i++)for(let j=0;j<2;j++)th[i][j]=ok[i][j]+(T[i][j]-ok[i][j])*k;fk()};
    if(out()){let a=0,b=1;for(let q=0;q<6;q++){const k=(a+b)/2;set(k);if(out())b=k;else a=k}set(a);for(const o of om){o[0]*=.35;o[1]*=.35}}for(let i=0;i<N;i++)ok[i]=th[i].slice()}
   return e},
  /* the size and place that fit the resting spine into a free box (0..1 of the canvas) at a given roll */
  frame(roll,turn,b,a){const c=api.cam,q=mm(Z(roll),Y(c.yaw+turn)),e=[1e9,-1e9,1e9,-1e9],see=(k,r,p,s)=>{for(const v of M[k].smp){const w=mv(q,add(add(p,mv(r,v),s),c0,-1));e[0]=Math.min(e[0],w[0]);e[1]=Math.max(e[1],w[0]);e[2]=Math.min(e[2],w[1]);e[3]=Math.max(e[3],w[1])}};see('s',base,[0,0,0],1);V.forEach((v,i)=>see(v.k,rest[i].r,rest[i].p,v.s));const h=1.05*Math.max((e[3]-e[2])/(b[3]-b[1]),(e[1]-e[0])/((b[2]-b[0])*a));return{roll,turn,h,x:(e[0]+e[1])/2-((b[0]+b[2])/2-.5)*h*a,y:(e[2]+e[3])/2+((b[1]+b[3])/2-.5)*h}},
  size(w,h,r){cv.width=Math.round(w*r);cv.height=Math.round(h*r)},
  tip(i,z){return api.proj(add(F[i].p,mv(F[i].r,[0,0,z])))},
  proj(p){const w=api.world(p),x=PV[0]*w[0]+PV[4]*w[1]+PV[8]*w[2]+PV[12],y=PV[1]*w[0]+PV[5]*w[1]+PV[9]*w[2]+PV[13],q=PV[3]*w[0]+PV[7]*w[1]+PV[11]*w[2]+PV[15];return[(x/q+1)/2,(1-y/q)/2]},
  un(x,y,z){/* screen point to the plane at depth z */const c=api.cam,t=Math.tan(c.f/2),d=eye[2]-z;return[eye[0]+(x*2-1)*t*d*cv.width/cv.height,eye[1]+(1-y*2)*t*d,z]},
  draw(){const c=api.cam,w=cv.width,h=cv.height,t=Math.tan(c.f/2),dz=c.h/2/t;Q=mm(Z(c.roll),Y(c.yaw+c.turn));eye=[c.x,c.y,dz];const n=dz-30,f=dz+40,q=1/t;
   PV=mul([q*h/w,0,0,0,0,q,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0],look(eye,[0,0,1],[0,1,0]));
   const lw=c.lw||62,lh=c.lh||31;LM=mul([1/lw,0,0,0,0,1/lh,0,0,0,0,-1/60,0,0,0,0,1],look([0,0,0],sun,c.lup||[0,1,0]));
   const parts=(u,col)=>{const put=(k,r,p,s,hot,dk)=>{g.uniformMatrix3fv(u.R,false,mm(Q,r));g.uniform3fv(u.T,api.world(p));g.uniform3fv(u.S,s);if(col){g.uniform4f(u.hot,0,0,0,hot);g.uniform1f(u.dk,dk)}g.bindVertexArray(M[k].a);g.drawElements(g.TRIANGLES,M[k].n,g.UNSIGNED_SHORT,0)};
    put('s',base,[0,0,0],[1,1,1],0,0);for(let i=0;i<N;i++){const v=V[i],o=F[i],hh=api.hot<0?0:api.glow*Math.max(0,1-Math.abs(i-api.hot)*.62);put(v.k,o.r,o.p,[v.s,v.s,v.s],hh,0);if(i<N-1){const a=Math.min(v.w*v.s,2.42);put('d',o.dr,o.dp,[a*.985,v.d*1.16,v.z*v.s*.97],hh*.5,1)}}};
   g.enable(g.DEPTH_TEST);g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,SW,SH);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(pd.p);g.uniformMatrix4fv(pd.u.P,false,LM);parts(pd.u,false);
   g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,st);
   const sh=p=>{g.uniform1i(p.u.Sh,0);g.uniformMatrix4fv(p.u.LM,false,LM);if(p.u.sun)g.uniform3fv(p.u.sun,sun)};
   g.useProgram(pw.p);g.uniformMatrix4fv(pw.u.P,false,PV);g.uniform1f(pw.u.wz,c.wall);g.uniform2f(pw.u.fade,(c.low||0)*h,((c.low||0)+.07)*h);sh(pw);g.bindVertexArray(quad);g.depthMask(false);g.drawArrays(g.TRIANGLE_STRIP,0,4);
   if(api.hot>=0&&api.glow>.01){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(ps.p);g.uniformMatrix4fv(ps.u.P,false,PV);const p=api.world(add(F[api.hot].p,mv(F[api.hot].r,[0,0,1.2])));g.uniform3f(ps.u.c,p[0],p[1],-5);g.uniform1f(ps.u.r,c.star||9);g.uniform1f(ps.u.k,api.glow*(.93+.07*Math.sin(api.ph*3)));g.uniform1f(ps.u.ph,.2);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.disable(g.BLEND)}
   g.depthMask(true);g.useProgram(pb.p);g.uniformMatrix4fv(pb.u.P,false,PV);g.uniform3fv(pb.u.eye,eye);sh(pb);parts(pb.u,true)}};
 return api}
