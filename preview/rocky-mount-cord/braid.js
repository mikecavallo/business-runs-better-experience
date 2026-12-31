/* A maypole braiding machine drawn from the real geometry: every yarn is laid at the angle its carrier had
   when that bit of cord was made, so colors loaded now travel up the cord as it is pulled. */
export const RANGE=112,COLS=1024;
export const KINDS={
 diamond:{yarns:8,m:4,k:4,ph:0,w:.6,t:.25,wf:.15,r0:.80,amp:.20,om:Math.PI*2/7,twist:0},
 smooth:{yarns:16,m:8,k:4,ph:Math.PI/4,w:.325,t:.15,wf:.10,r0:.88,amp:.125,om:Math.PI*2/7,twist:0},
 twisted:{yarns:3,m:3,k:0,ph:0,w:.52,t:.52,wf:.26,r0:.53,amp:0,om:Math.PI*2/7,twist:1}};
const VS=`#version 300 es
precision highp float;precision highp sampler2D;
layout(location=0) in vec2 a;/* a.x along 0..1, a.y around 0..1 */
uniform mat4 P;uniform vec3 eye;uniform vec4 K;/* m,k,phase,twist */uniform vec4 S;/* w,t,wf,om */uniform vec4 Q;/* r0,amp,Rc,H */uniform float L,N,len,l0,br;uniform vec2 bd;uniform sampler2D H;uniform int core;
out vec3 vn,vp;out vec4 vc;out vec3 vt;out float al;out vec2 uvw;
const float PI=3.14159265;
void frame(float l,out vec3 c,out vec3 up,out vec3 d,out vec3 p){
 p=vec3(-bd.y,0.,bd.x);vec3 D=vec3(bd.x,0.,bd.y),U=vec3(0.,1.,0.);
 float g=clamp((l-l0)/br,0.,1.95),x=max(l-l0-1.95*br,0.);
 up=U*cos(g)+D*sin(g);d=D*cos(g)-U*sin(g);
 c=U*min(l,l0)+(D*(1.-cos(g))+U*sin(g))*br+up*x;}
void main(){
 float id=float(gl_InstanceID),phi=a.y*2.*PI;
 if(core==1){float l=a.x*len;vec3 c,u,d,p;frame(l,c,u,d,p);vec3 n=d*cos(phi)+p*sin(phi);vec3 w=c+n*.62*smoothstep(-.02,.10,a.x);vn=n;vp=w;vt=u;vc=vec4(.02);al=.12;uvw=vec2(0.);gl_Position=P*vec4(w,1.);return;}
 bool two=K.w>.5;float dir=two?1.:(id<K.x?1.:-1.);float i=two?id:mod(id,K.x);
 float base=2.*PI*i/K.x;
 const float F=.13;/* share of the strip that is the fan */
 float f=a.x<F?1.-a.x/F:0.;/* 1 at the carrier */
 float l=a.x<F?0.:(a.x-F)/(1.-F)*len;
 float s=L-l,th=base+dir*S.w*s;
 float o=two?0.:dir*cos(K.y*th-K.z);
 float dO=two?0.:-sin(K.y*th-K.z)*K.y*S.w;/* slope of the over and under */
 float bl=smoothstep(0.,1.1,l)*(1.-step(.0001,f));
 float r=mix(Q.x+Q.y*o,Q.z+.42*o*(1.-K.w),f);
 vec3 c,u,d,p;frame(l,c,u,d,p);
 c.y-=f*Q.w;
 vec3 rad=d*cos(th)+p*sin(th),tan_=-d*sin(th)+p*cos(th);
 float al_=atan(r*S.w)*bl*dir;
 vec3 T=normalize(-(u*cos(al_)-tan_*sin(al_)));/* the way the yarn runs, toward the carrier */
 vec3 N_=rad;
 if(f>0.||l<.0001){vec3 q=normalize(rad*(Q.z-Q.x)-u*Q.w);T=q;N_=normalize(rad*Q.w+u*(Q.z-Q.x));}
 else N_=normalize(rad+T*dO*Q.y*bl*.8);
 vec3 B=normalize(cross(T,N_));
 float w=mix(S.z,S.x,bl),t=mix(S.z,S.y,bl);
 if(f>0.){w*=mix(1.,.55,f);t=w;}
 vec3 pos=c+rad*r;
 float cb=cos(phi)*w,cn=sin(phi)*t;
 if(two||f>0.)pos+=B*cb+N_*cn;
 else{/* wrap the flat yarn around the cord */
  float dth=dot(B,tan_)*cb/r,dy=dot(B,u)*cb;vec3 r2=d*cos(th+dth)+p*sin(th+dth);pos=c+u*dy+r2*(r+cn);vec3 t2=-d*sin(th+dth)+p*cos(th+dth);B=normalize(t2*dot(B,tan_)+u*dot(B,u));N_=normalize(r2+T*dO*Q.y*bl*.8);}
 vn=normalize(B*cos(phi)/w+N_*sin(phi)/t);vt=T;vp=pos;
 al=mix(1.,mix(.42,1.,smoothstep(-.35,.75,sin(phi)))*mix(.5,1.,smoothstep(-1.,.5,o)),bl);
 if(two)al=mix(1.,smoothstep(-.5,.6,sin(phi)),bl);
 float col=fract(s/${RANGE.toFixed(1)});
 vc=texture(H,vec2(col,(id+.5)/16.));
 uvw=vec2((s+f*Q.w)*1.,a.y);
 gl_Position=P*vec4(pos,1.);}`;
const LIT=`
vec3 shade(vec3 n,vec3 v,vec3 b,float ao,float gl){
 vec3 k=normalize(vec3(-.55,.75,.62)),h=normalize(k+v);float d=max(dot(n,k),0.),w=dot(n,k)*.5+.5;
 float r=pow(1.-max(dot(n,v),0.),3.);
 vec3 c=b*(d*1.05*vec3(1.,.98,.94)+w*.34*vec3(.86,.92,1.)+max(dot(n,normalize(vec3(.8,.1,.3))),0.)*.22)*ao;
 return c+(pow(max(dot(n,h),0.),gl)*.28+r*.10)*ao*(b*.5+.5);}
vec3 out_(vec3 c){return pow(clamp(c,0.,1.),vec3(1./2.2));}`;
const FS=`#version 300 es
precision highp float;in vec3 vn,vp;in vec4 vc;in vec3 vt;in float al;in vec2 uvw;uniform vec3 eye;uniform vec4 K;out vec4 o;${LIT}
void main(){vec3 n=normalize(vn),v=normalize(eye-vp),b=cross(normalize(vt),n);
 float q=uvw.y*6.2832*(K.w>.5?9.:8.)+uvw.x*(K.w>.5?5.5:1.2),q2=uvw.y*6.2832*(K.w>.5?47.:41.)+uvw.x*(K.w>.5?17.:4.)+sin(uvw.x*3.1)*1.5;
 float a=1.-smoothstep(1.,2.8,fwidth(q)),a2=1.-smoothstep(1.,2.8,fwidth(q2));
 n=normalize(n+b*(cos(q)*.24*a+cos(q2)*.30*a2));float gr=1.-.15*a*(.5-.5*sin(q))-.20*a2*(.5-.5*sin(q2));
 o=vec4(out_(shade(n,v,vc.rgb*gr,al,26.)),1.);}`;
/* plate and bobbins */
const VS2=`#version 300 es
precision highp float;layout(location=0) in vec4 a;/* xyz, part */layout(location=1) in vec3 n;layout(location=2) in vec4 I;/* x,z,-,id */
uniform mat4 P;uniform float hy,sc;uniform sampler2D C;out vec3 vn,vp;out float part;out vec3 col;
void main(){vec3 p=a.xyz*sc+vec3(I.x,-hy,I.y);vn=n;vp=p;part=a.w;col=texture(C,vec2(I.z,(I.w+.5)/16.)).rgb;gl_Position=P*vec4(p,1.);}`;
const FS2=`#version 300 es
precision highp float;in vec3 vn,vp;in float part;in vec3 col;uniform vec3 eye;uniform vec4 K;uniform vec4 Q;uniform float Rp;out vec4 o;${LIT}
void main(){vec3 n=normalize(vn),v=normalize(eye-vp);vec3 b=vec3(.62,.65,.70);float ao=1.,g=40.;
 if(part<.5){float r=length(vp.xz),t=atan(vp.z,vp.x);b=vec3(.012,.045,.125);
  if(n.y>.5){float am=K.w>.5?0.:.42,c=cos(K.y*t-K.z)*am;float e=min(abs(r-Q.z-c),abs(r-Q.z+c));float w=fwidth(r);
   float gr=1.-smoothstep(.10-w,.10+w,e);b=mix(b,vec3(.004,.010,.03),gr);
   float rim=smoothstep(.10-w,.10+w,e)*(1.-smoothstep(.15-w,.15+w,e));b+=rim*.09;
   ao=mix(.45,1.,smoothstep(.2,3.2,r));b+=vec3(.05,.07,.1)*smoothstep(Rp-.22-w,Rp-.22+w,r);}
 }else if(part>1.5&&part<2.5){b=col;float y=vp.y*34.;float f=1.-smoothstep(1.2,3.,fwidth(y));b*=1.-.22*f*(.5+.5*sin(y));g=24.;}
 if(part>2.5)b=vec3(.42,.022,.02);
 o=vec4(out_(shade(n,v,b,ao,g)),1.);}`;
export function machine(cv,opt={}){
 const g=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance'});if(!g)return null;
 const mk=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw g.getShaderInfoLog(h);g.attachShader(p,h)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw g.getProgramInfoLog(p);const u={};for(let i=0,n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i<n;i++){const x=g.getActiveUniform(p,i).name;u[x]=g.getUniformLocation(p,x)}return{p,u}};
 const A=mk(VS,FS),B=mk(VS2,FS2);
 const strip=(n,m)=>{const v=[],x=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)v.push(i/n,j/m);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const q=i*(m+1)+j;x.push(q,q+1,q+m+1,q+1,q+m+2,q+m+1)}const a=g.createVertexArray();g.bindVertexArray(a);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);const e=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,e);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(x),g.STATIC_DRAW);return{a,n:x.length}};
 const Y8=strip(190,8),Y16=strip(150,6),CS=strip(40,12);
 const lathe=(pr,seg,flat)=>{const v=[];/* pr: [r0,y0,r1,y1,part] */for(const[r0,y0,r1,y1,pt]of pr){const dx=r1-r0,dy=y1-y0,q=Math.hypot(dx,dy),nx=dy/q,ny=-dx/q;for(let i=0;i<seg;i++){const a=i/seg*6.28319,b=(i+1)/seg*6.28319,P=(r,y,t)=>v.push(r*Math.cos(t),y,r*Math.sin(t),pt,nx*Math.cos(t),ny,nx*Math.sin(t));P(r0,y0,a);P(r1,y1,a);P(r1,y1,b);P(r0,y0,a);P(r1,y1,b);P(r0,y0,b)}}return new Float32Array(v)};
 const obj=(d,inst)=>{const a=g.createVertexArray();g.bindVertexArray(a);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,28,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,3,g.FLOAT,false,28,16);if(inst){g.bindBuffer(g.ARRAY_BUFFER,inst);g.enableVertexAttribArray(2);g.vertexAttribPointer(2,4,g.FLOAT,false,0,0);g.vertexAttribDivisor(2,1)}return{a,n:d.length/7}};
 const ib=g.createBuffer(),inst=new Float32Array(64);g.bindBuffer(g.ARRAY_BUFFER,ib);g.bufferData(g.ARRAY_BUFFER,inst,g.DYNAMIC_DRAW);
 const BOB=obj(lathe([[.52,0,.52,.14,3],[.52,.14,.36,.14,3],[.36,.14,.40,.55,2],[.40,.55,.34,1.12,2],[.34,1.12,.42,1.12,1],[.42,1.12,.42,1.2,1],[.42,1.2,.08,1.2,1],[.08,1.2,.08,1.75,1],[.08,1.75,.001,1.8,1]],18),ib);
 let PL=null,plR=0;const plate=R=>{if(plR===R)return;plR=R;const d=lathe([[R,-.5,R,-.06,0],[R,-.06,R-.06,0,0],[R-.06,0,.001,0,0]],96);const fixed=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,fixed);g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,0,0]),g.STATIC_DRAW);PL=obj(d,fixed)};
 const hist=new Uint8Array(COLS*16*4),tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,COLS,16,0,g.RGBA,g.UNSIGNED_BYTE,hist);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.NEAREST],[g.TEXTURE_MAG_FILTER,g.NEAREST],[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
 let kind=KINDS.diamond,L=30,cols=[],last=0;const lin=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255].map(v=>Math.round(255*Math.pow(v/255,2.2)))};
 const idx=l=>Math.floor(((l%RANGE)+RANGE)%RANGE/RANGE*COLS);
 const write=(from,to)=>{/* lay the present colors into columns from..to */let n=to-from;if(n<0)n+=COLS;for(let q=0;q<=n;q++){const c=(from+q)%COLS;for(let y=0;y<16;y++){const k=(y*COLS+c)*4,v=cols[y]||[0,0,0];hist[k]=v[0];hist[k+1]=v[1];hist[k+2]=v[2];hist[k+3]=255}}g.bindTexture(g.TEXTURE_2D,tex);g.texSubImage2D(g.TEXTURE_2D,0,0,0,COLS,16,g.RGBA,g.UNSIGNED_BYTE,hist)};
 const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o};
 const view=(e,t)=>{let z=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],q=Math.hypot(...z);z=z.map(v=>v/q);let x=[z[2],0,-z[0]];q=Math.hypot(...x);x=x.map(v=>v/q);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];const d=v=>-(v[0]*e[0]+v[1]*e[1]+v[2]*e[2]);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,d(x),d(y),d(z),1]};
 const api={g,kind:'diamond',get L(){return L},cam:{eye:[0,7.2,19],at:[0,-.4,0],fov:.60,sx:0,sy:0,bend:[.78,.62],l0:4,br:6,len:17,Rc:3.9,H:4.6,Rp:5.3},
  setKind(k){kind=KINDS[k];api.kind=k},setColors(a,all){cols=a.map(lin);all?write(0,COLS-1):write(idx(L),idx(L))},
  pull(d){if(d<=0)return;const a=idx(L);L+=d;write((a+1)%COLS,idx(L));if(L>RANGE*4)L-=RANGE*3},
  size(w,h,r){cv.width=Math.round(w*r);cv.height=Math.round(h*r)},
  draw(){const c=api.cam,w=cv.width,h=cv.height,f=1/Math.tan(c.fov/2),n=1,fr=90,as=w/h;const pr=[f/as,0,0,0,0,f,0,0,c.sx,c.sy,(fr+n)/(n-fr),-1,0,0,2*fr*n/(n-fr),0];const M=mul(pr,view(c.eye,c.at));
   g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tex);
   const K=[kind.m,kind.k,kind.ph,kind.twist],Q=[kind.r0,kind.amp,c.Rc,c.H];
   g.useProgram(A.p);let u=A.u;g.uniformMatrix4fv(u.P,false,M);g.uniform3fv(u.eye,c.eye);g.uniform4fv(u.K,K);g.uniform4f(u.S,kind.w,kind.t,kind.wf,kind.om);g.uniform4fv(u.Q,Q);g.uniform1f(u.L,L);g.uniform1f(u.len,c.len);g.uniform1f(u.l0,c.l0);g.uniform1f(u.br,c.br);g.uniform2fv(u.bd,c.bend);g.uniform1i(u.H,0);
   g.uniform1i(u.core,0);const YS=kind.yarns>8?Y16:Y8;g.bindVertexArray(YS.a);g.drawElementsInstanced(g.TRIANGLES,YS.n,g.UNSIGNED_SHORT,0,kind.yarns);
   if(!kind.twist){g.uniform1i(u.core,1);g.bindVertexArray(CS.a);g.drawElementsInstanced(g.TRIANGLES,CS.n,g.UNSIGNED_SHORT,0,1)}
   for(let i=0;i<kind.yarns;i++){const dir=kind.twist||i<kind.m?1:-1,t=6.2831853*(i%kind.m)/kind.m+dir*kind.om*L,o=kind.twist?0:dir*Math.cos(kind.k*t-kind.ph),r=c.Rc+.42*o;/* same turn as the shader: d*cos+p*sin */inst.set([(c.bend[0]*Math.cos(t)-c.bend[1]*Math.sin(t))*r,(c.bend[1]*Math.cos(t)+c.bend[0]*Math.sin(t))*r,(((L%RANGE)+RANGE)%RANGE)/RANGE,i],i*4)}
   g.useProgram(B.p);u=B.u;g.uniformMatrix4fv(u.P,false,M);g.uniform3fv(u.eye,c.eye);g.uniform4f(u.K,kind.m,kind.k,kind.ph+kind.k*Math.atan2(c.bend[1],c.bend[0]),kind.twist);g.uniform4fv(u.Q,Q);g.uniform1f(u.Rp,c.Rp);g.uniform1i(u.C,0);
   const bs=kind.yarns>8?.78:1.05;plate(c.Rp);g.uniform1f(u.hy,c.H+1.75*bs);g.uniform1f(u.sc,1);g.bindVertexArray(PL.a);g.drawArraysInstanced(g.TRIANGLES,0,PL.n,1);
   g.uniform1f(u.sc,bs);g.bindBuffer(g.ARRAY_BUFFER,ib);g.bufferSubData(g.ARRAY_BUFFER,0,inst);g.bindVertexArray(BOB.a);g.drawArraysInstanced(g.TRIANGLES,0,BOB.n,kind.yarns)}};
 return api}
