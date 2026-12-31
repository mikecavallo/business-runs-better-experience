import {PW,PH} from './page.js';
const L=1.5,HALF=1.5;/* page length and half the web's width, in page widths */
/* ---- the path of the paper: straight runs and wraps around rollers, walked like a turtle ---- */
const D=Math.PI/180;
function path(){const P=[],R=[];let y=0,z=0,a=30*D,s=0;const n=()=>[Math.cos(a),Math.sin(a)];const put=()=>P.push([y,z,...n(),s]);
 const go=l=>{const k=Math.max(1,Math.ceil(l/.035));for(let i=0;i<k;i++){y-=Math.sin(a)*l/k;z+=Math.cos(a)*l/k;s+=l/k;put()}};
 const turn=(b,r,kind)=>{const A=b*D,sg=Math.sign(A-a),N=n(),c=[y-sg*N[0]*r,z-sg*N[1]*r],k=9,a0=a;const e={c,r,kind,s0:s};for(let i=1;i<=k;i++){a=a0+(A-a0)*i/k;const m=n();y=c[0]+sg*m[0]*r;z=c[1]+sg*m[1]*r;s+=Math.abs(A-a0)*r/k;put()}e.s1=s;e.a=(a0+A)/2;R.push(e)};
 put();go(.5);for(let i=0;i<4;i++){turn(82,.10,'back');go(.17);turn(20,.135,'ink'+i);go(.27)}turn(64,.12,'back');go(2.6);return{P,R,len:s}}
const G=path();
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)};
const look=(e,z,up)=>{const x=norm(cross(up,z)),y=cross(z,x),d=v=>-dot(v,e);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,d(x),d(y),d(z),1]};
const VS=`#version 300 es
precision highp float;layout(location=0) in vec3 a;layout(location=1) in vec3 n;layout(location=2) in vec3 u;layout(location=3) in float q;uniform mat4 P;out vec3 vp,vn,vu;out float ao;void main(){ao=q;vp=a;vn=n;vu=u;gl_Position=P*vec4(a,1.);}`;
const FS=lite=>`#version 300 es
precision highp float;precision highp sampler2DArray;precision highp int;
in vec3 vp,vn,vu;in float ao;out vec4 o;uniform sampler2DArray Pg;uniform highp sampler2DShadow Sh;uniform mat4 LM;uniform vec3 eye,sun;uniform float trav,blur;uniform float at[4];uniform vec2 rc;uniform ivec4 lay[4];
float lit(vec3 p){vec4 q=LM*vec4(p,1.);vec3 s=q.xyz*.5+.5;s.z-=.0035;${lite?'return texture(Sh,s);':''}vec2 t=1.3/vec2(textureSize(Sh,0));return(texture(Sh,s+vec3(-t.x,-t.y,0.))+texture(Sh,s+vec3(t.x,-t.y,0.))+texture(Sh,s+vec3(-t.x,t.y,0.))+texture(Sh,s+vec3(t.x,t.y,0.)))*.25;}
/* which plates are on for this copy: x layer, y mono */
ivec2 job(float t){int n=int(floor(t/1.5));n=((n%8)+8)%8;int v=lay[n/4+0][n%4];return ivec2(v&15,v>>4);}
vec4 ink(float x,float t,vec2 dx,vec2 dy){float X=x+1.5;float c=floor(X);vec2 uv=vec2(X-c,1.-fract(t/1.5));ivec2 j=job(t);float l=c<.5?0.:c>1.5?1.:float(j.x);vec4 q=textureGrad(Pg,vec3(uv,l),dx,dy);if(j.y==1){float g=clamp(q.a+dot(q.rgb,vec3(.30,.52,.12)),0.,1.);q=vec4(0.,0.,0.,g);}return q;}
float dotp(float h,vec2 p,float a,float f){p=mat2(cos(a),sin(a),-sin(a),cos(a))*p*f;float w=max(fwidth(p.x),fwidth(p.y));vec2 c=cos(p*6.28318);float g=.5+.25*(c.x+c.y);float e=w*1.1+.04;float d=smoothstep(1.-h-e,1.-h+e,g);d=mix(d,h,smoothstep(.22,.42,w));return h<.03?h:mix(d,1.,smoothstep(.88,.97,h));}
void main(){vec3 n=normalize(vn),v=normalize(eye-vp);float kind=floor(vu.z+.5);if(kind<.5&&dot(n,v)<0.)n=-n;float S=lit(vp+n*.004),nl=max(dot(n,sun),0.);
 vec3 c;float spec=0.;
 if(kind<.5){float t=trav-vu.y;vec2 q=vec2(vu.x,t/1.5);vec2 dx=dFdx(q),dy=dFdy(q);vec4 k=vec4(0.);if(blur>.004){dy.y+=sign(dy.y)*blur*${lite?'.33':'.13'};for(int i=0;i<${lite?3:7};i++)k+=ink(vu.x,t+(float(i)-${lite?'1.)*blur*.5':'3.)*blur*.167'},dx,dy);k/=${lite?'3.':'7.'};}else k=ink(vu.x,t,dx,dy);
  k*=vec4(step(at[1],vu.y),step(at[2],vu.y),step(at[0],vu.y),step(at[3],vu.y));${lite?'':`vec2 h=vec2(vu.x,t);k=vec4(dotp(k.r,h,.262,120.),dotp(k.g,h,1.309,120.),dotp(k.b,h,0.,120.),dotp(k.a,h,.785,120.));`}
  c=vec3(.955,.94,.895);c*=mix(vec3(1.),vec3(.03,.60,.86),k.r);c*=mix(vec3(1.),vec3(.90,.05,.45),k.g);c*=mix(vec3(1.),vec3(1.,.88,.04),k.b);c*=mix(vec3(1.),vec3(.10,.10,.11),k.a);
  c=pow(c,vec3(1.9));float back=step(dot(normalize(vn),v),0.);c*=1.-.35*back;c*=nl*S*1.02*vec3(1.,.97,.92)+(.30+.16*n.y)*ao*vec3(.80,.95,1.05)+.07;}
 else if(kind<4.5){int i=int(kind)-1;float t=trav-at[i]+vu.y;vec2 q=vec2(vu.x,t/1.5);vec4 k=ink(vu.x,t,dFdx(q),dFdy(q));float e=i==0?k.b:i==1?k.r:i==2?k.g:k.a;float in_=step(abs(vu.x),1.5);vec3 I=i==0?vec3(1.,.80,.0):i==1?vec3(.0,.42,.80):i==2?vec3(.84,.0,.30):vec3(.012,.013,.016);vec3 pl=mix(vec3(.55,.60,.62),I,i==3?.30:.82);c=mix(pl,I,in_*smoothstep(.1,.75,e));c*=nl*S*1.0+(.32+.2*n.y)*ao*vec3(.85,.97,1.05)+.05;vec3 hv=normalize(sun+v);spec=pow(max(dot(n,hv),0.),90.)*.8*S+pow(1.-max(dot(n,v),0.),4.)*.25;}
 else if(kind<5.5){c=vec3(.42,.46,.48);c*=nl*S+(.34+.25*n.y)*ao+.05;vec3 hv=normalize(sun+v);spec=pow(max(dot(n,hv),0.),50.)*.6*S;}
 else if(kind<6.5){c=vec3(.010,.075,.092);c*=nl*S*1.3+(.6+.4*n.y)+.2;}
 else {float r=length(vp.yz-rc);c=vec3(.86,.83,.76)*(.9+.1*sin(r*420.));c*=nl*S*1.02+(.32+.18*n.y)*ao*vec3(.85,.97,1.05)+.05;}
 c+=spec;o=vec4(pow(clamp(c,0.,1.),vec3(1./2.05)),1.);}`;
/* does this computer draw 3D with its graphics chip, or only with the main processor? */
const soft=()=>{try{const c=document.createElement('canvas').getContext('webgl2'),e=c.getExtension('WEBGL_debug_renderer_info'),r=c.getParameter(e?e.UNMASKED_RENDERER_WEBGL:c.RENDERER);c.getExtension('WEBGL_lose_context')?.loseContext();return/swiftshader|llvmpipe|software|basic render/i.test(r)}catch(e){return false}};
export function press(cv,layers){const lite=soft(),g=cv.getContext('webgl2',{alpha:true,antialias:!lite});if(!g)return null;
 const mk=(a,b)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,a],[g.FRAGMENT_SHADER,b]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw g.getShaderInfoLog(h);g.attachShader(p,h)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw g.getProgramInfoLog(p);const u={};for(let i=0,n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i<n;i++){const x=g.getActiveUniform(p,i).name.replace('[0]','');u[x]=g.getUniformLocation(p,x)}return{p,u}};
 const A=mk(VS,FS(lite)),Dp=mk(VS,`#version 300 es
precision mediump float;void main(){}`);
 const V=[],F=[];const near=[...G.R.map(r=>[r.c,r.r-.004]),[[G.P[0][0]-G.P[0][2]*.46,G.P[0][1]-G.P[0][3]*.46],.456]];
 /* the darkening where paper and rollers meet, worked out once per corner point */
 const dim=(y,z)=>near.reduce((a,[c,r])=>{const d=Math.hypot(y-c[0],z-c[1])-r,t=Math.max(0,Math.min(1,d/.17));return d>.0008?a*(.42+.58*t*t*(3-2*t)):a},1);
 const add=(p,n,u)=>V.push(...p,...n,...u,dim(p[1],p[2]))/10-1;
 const strip=(rows)=>{for(let i=0;i<rows.length-1;i++)for(let j=0;j<rows[i].length-1;j++){const a=rows[i][j],b=rows[i][j+1],c=rows[i+1][j],d=rows[i+1][j+1];F.push(a,b,c,b,d,c)}};
 strip(G.P.map(([y,z,ny,nz,s])=>[-HALF,-.5,.5,HALF].map(x=>add([x,y,z],[0,ny,nz],[x,s,0]))));
 const cyl=(c,r,x0,x1,kind,a0,cap)=>{const N=40,rows=[];for(let i=0;i<=N;i++){const f=i/N*2*Math.PI,ny=-Math.cos(a0),nz=-Math.sin(a0),dy=-Math.sin(a0),dz=Math.cos(a0),Y=Math.cos(f)*ny+Math.sin(f)*dy,Z=Math.cos(f)*nz+Math.sin(f)*dz;rows.push([x0,x1].map(x=>add([x,c[0]+Y*r,c[1]+Z*r],[0,Y,Z],[x,(2*Math.PI-f)*r,kind])))}strip(rows);
  if(cap)for(const x of[x0,x1]){const sx=Math.sign(x),o=add([x,...c],[sx,0,0],[x,0,cap]);let q=null;for(let i=0;i<=N;i++){const f=i/N*2*Math.PI,k=add([x,c[0]+Math.cos(f)*r,c[1]+Math.sin(f)*r],[sx,0,0],[x,0,cap]);if(q!==null)F.push(o,q,k);q=k}}};
 const at=[0,0,0,0];
 for(const r of G.R){if(r.kind==='back')cyl(r.c,r.r-.004,-1.62,1.62,5,r.a,5);else{const i=+r.kind[3];at[i]=(r.s0+r.s1)/2;cyl(r.c,r.r-.004,-1.6,1.6,i+1,r.a,5)}cyl(r.c,r.r*.42,-1.86,1.86,5,0,5)}
 /* the parent roll */const p0=G.P[0],rl=.46,rcen=[p0[0]-p0[2]*rl,p0[1]-p0[3]*rl];cyl(rcen,rl-.004,-1.5,1.5,7,30*D,7);cyl(rcen,.09,-1.86,1.86,5,0,5);
 /* side frames */for(const sx of[-1,1]){const x=sx*1.8,q=[];G.P.forEach(([y,z,ny,nz,s],i)=>{if(s>4.1)return;q.push([y,z,ny,nz])});const face=(X,nx)=>strip(q.map(([y,z,ny,nz])=>[add([X,y+.30,z+.08],[nx,0,0],[X,0,6]),add([X,y-.42,z-.16],[nx,0,0],[X,0,6])]));face(x-.05,-1);face(x+.05,1);strip(q.map(([y,z])=>[add([x-.05,y+.30,z+.08],[0,.7,.7],[x,0,6]),add([x+.05,y+.30,z+.08],[0,.7,.7],[x,0,6])]))}
 const vao=g.createVertexArray();g.bindVertexArray(vao);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);for(let i=0;i<4;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,i<3?3:1,g.FLOAT,false,40,i*12)}g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(F),g.STATIC_DRAW);
 const tx=g.createTexture();g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D_ARRAY,tx);g.texStorage3D(g.TEXTURE_2D_ARRAY,8,g.RGBA8,PW,PH,5);g.texParameteri(g.TEXTURE_2D_ARRAY,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D_ARRAY,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D_ARRAY,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);const an=g.getExtension('EXT_texture_filter_anisotropic');if(an&&!lite)g.texParameterf(g.TEXTURE_2D_ARRAY,an.TEXTURE_MAX_ANISOTROPY_EXT,4);
 const plate=(i,d)=>{g.activeTexture(g.TEXTURE1);g.texSubImage3D(g.TEXTURE_2D_ARRAY,0,0,0,i,PW,PH,1,g.RGBA,g.UNSIGNED_BYTE,d);g.generateMipmap(g.TEXTURE_2D_ARRAY)};layers.forEach((d,i)=>plate(i,d));
 /* nothing in the light's way ever changes shape, so its shadows are drawn once */
 const SS=2048,st=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,st);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,SS,SS);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
 const sun=norm([-.62,.80,.62]),mid=[0,-1.7,1.4],LM=mul([1/2.9,0,0,0,0,1/2.9,0,0,0,0,-1/6,0,0,0,0,1],look(mid,sun,[0,1,0]));
 const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,st,0);g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);g.viewport(0,0,SS,SS);g.enable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(Dp.p);g.uniformMatrix4fv(Dp.u.P,false,LM);g.drawElements(g.TRIANGLES,F.length,g.UNSIGNED_INT,0);g.bindFramebuffer(g.FRAMEBUFFER,null);
 let PM=null;const api={lite,cam:{e:[1.35,-1.0,6.1],t:[-.1,-1.9,1.9],f:38,sx:0,sy:0},trav:.35,blur:0,jobs:new Int32Array(16).fill(2),plate,at,len:G.len,L,
  size(w,h,r){cv.width=Math.round(w*r);cv.height=Math.round(h*r)},
  proj(p){const q=[0,1,3].map(k=>PM[k]*p[0]+PM[4+k]*p[1]+PM[8+k]*p[2]+PM[12+k]);return[(q[0]/q[2]+1)/2,(1-q[1]/q[2])/2]},
  on(s){let i=G.P.findIndex(p=>p[4]>=s);if(i<1)i=1;const a=G.P[i-1],b=G.P[i],k=(s-a[4])/(b[4]-a[4]);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]},
  draw(){const c=api.cam,w=cv.width,h=cv.height,q=1/Math.tan(c.f*D/2),z=norm(c.e.map((x,i)=>x-c.t[i])),n=.5,f=16;PM=mul([q*h/w,0,0,0,0,q,0,0,-c.sx,-c.sy,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0],look(c.e,z,[0,1,0]));
   g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.useProgram(A.p);const u=A.u;g.uniformMatrix4fv(u.P,false,PM);g.uniformMatrix4fv(u.LM,false,LM);g.uniform1i(u.Sh,0);g.uniform1i(u.Pg,1);g.uniform3fv(u.eye,c.e);g.uniform3fv(u.sun,sun);g.uniform1f(u.trav,api.trav);g.uniform1f(u.blur,api.blur);g.uniform1fv(u.at,at);g.uniform2fv(u.rc,rcen);g.uniform4iv(u.lay,api.jobs);g.bindVertexArray(vao);g.drawElements(g.TRIANGLES,F.length,g.UNSIGNED_INT,0)}};
 return api}
