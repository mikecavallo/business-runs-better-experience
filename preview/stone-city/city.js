(()=>{const cv=document.getElementById('city'),N=STONES.length,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=(s=>()=>(s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),((s^s>>>14)>>>0)/4294967296))(20);
/* 67 towers on a 9 x 8 street plan, five squares left open */
const gaps=new Set([20,38,47,65,8]),T=[];let n=0;
for(let c=0;c<72&&n<N;c++){if(gaps.has(c))continue;const col=c/8|0,row=c%8,x=(col-4)*1.12,z=(row-3.5)*1.12,d=Math.hypot(x*.8,z*.9),h=.55+R()*.75+2.9*Math.exp(-d*d/5.2)*(.45+R()*.75);const w=.56+R()*.26,e=.56+R()*.26,B=[];
 const k=R();if(h>1.7&&k<.62){B.push([0,0,w,e,0,h*.52],[0,0,w*.76,e*.76,h*.52,h*.83],[0,0,w*.48,e*.48,h*.83,h])}else if(h>1.2&&k<.8){const q=(R()-.5)*w*.24;B.push([0,0,w,e,0,h*.6],[q,0,w*.66,e*.8,h*.6,h])}else B.push([0,0,w,e,0,h]);
 T.push({x,z,w,e,h,B,r:calm?1:0,go:1,l:0,lt:0,id:n++})}
const S={sel:49,mat:'',onpick:null};let gl,ok=false;
try{gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'})}catch(e){}
if(!gl){document.documentElement.classList.add('nogl');window.sheet=new Promise((y,x)=>{const im=new Image;im.onload=()=>y(im);im.onerror=x;im.src='assets/stones.webp'});window.city={pick(i){S.sel=i},filter(){},busy:()=>false,set onpick(f){S.onpick=f}};return}
const V=[];const quad=(a,b,c,d,nx,ny,nz,u,v,t)=>{const p=[[a,0,0],[b,u,0],[c,u,v],[a,0,0],[c,u,v],[d,0,v]];for(const[q,s,o]of p)V.push(q[0],q[1],q[2],nx,ny,nz,s,o,u,v,t.id,t.h)};
for(const t of T)for(const[ox,oz,w,e,y0,y1]of t.B){const x0=t.x+ox-w/2,x1=x0+w,z0=t.z+oz-e/2,z1=z0+e,h=y1-y0;
 quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],0,0,1,w,h,t);quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],0,0,-1,w,h,t);quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],1,0,0,e,h,t);quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],-1,0,0,e,h,t);quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],0,1,0,w,e,t)}
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp sampler2DArray;precision highp sampler2DShadow;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);const u={};return{p,u:k=>u[k]||(u[k]=gl.getUniformLocation(p,k))}};
const VS=`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec4 q;layout(location=3)in vec2 t;uniform mat4 M,L;uniform vec2 R[${N}];uniform float mir;out vec3 w,nn;out vec4 uv;out vec4 sp;flat out float id;out float hl;
void main(){int i=int(t.x+.5);w=p;w.y+=-(1.-R[i].x)*(t.y-.07)+R[i].y*.3;nn=n;uv=q;id=t.x;hl=R[i].y;sp=L*vec4(w,1.);vec3 g=w;if(mir>.5)g.y=-g.y;gl_Position=M*vec4(g,1.);}`;
const LIT=`uniform sampler2DShadow sm;uniform vec3 sun,eye;const vec3 SKY=vec3(.045,.075,.10),HOR=vec3(.15,.20,.235);
vec3 sky(vec3 d){float h=clamp(d.y,0.,1.);vec3 c=mix(HOR,SKY,pow(h,.42));c+=vec3(1.,.8,.52)*pow(max(dot(d,sun),0.),9.)*.28;return c;}
float shade(vec4 sp){vec3 s=sp.xyz/sp.w*.5+.5;s.z-=.0022;float a=0.;for(int i=0;i<4;i++)a+=texture(sm,vec3(s.xy+(vec2(i&1,i>>1)-.5)/900.,s.z));return a*.25;}`;
const P=prog(VS,LIT+`uniform sampler2DArray tx;uniform float mir,foc;in vec3 w,nn;in vec4 uv;in vec4 sp;flat in float id;in float hl;out vec4 o;
void main(){if(w.y<-.002)discard;vec3 V=normalize(eye-w);vec2 m=abs(nn.y)>.5?w.xz:vec2(dot(w,vec3(nn.z,0,-nn.x)),w.y);vec3 a=texture(tx,vec3(m*.82+id*.37,id)).rgb;a=pow(a,vec3(2.1));
 vec2 e=min(uv.xy,uv.zw-uv.xy);float px=length(fwidth(w))*.8+.002,ed=1.-smoothstep(.008,.008+px*1.6,min(e.x,e.y));
 float seam=0.;if(nn.y<.5){float y=abs(fract(uv.y/.36+.5)-.5)*.36;seam=(1.-smoothstep(.004,.004+px,y))*step(.05,uv.y);}
 float s=shade(sp)*step(0.,dot(nn,sun)),nl=max(dot(nn,sun),0.);
 float ao=mix(.42,1.,smoothstep(0.,1.5,w.y+(nn.y>.5?.9:0.)));
 vec3 c=a*(vec3(2.15,1.86,1.45)*nl*s+mix(vec3(.24,.27,.3),vec3(.5,.6,.68),nn.y*.5+.5)*ao*1.05);
 vec3 r=reflect(-V,nn);float f=.045+.6*pow(1.-max(dot(nn,V),0.),5.);c+=sky(vec3(r.x,abs(r.y),r.z))*f*(.45+.55*ao);c+=vec3(1.,.85,.6)*pow(max(dot(r,sun),0.),90.)*s*1.2;
 c*=1.-seam*.42;c+=ed*(.05+.28*s*nl+.05*ao);
 c*=mix(1.,mix(.42,1.,hl),foc);
 float d=length(eye-w);c=mix(c,HOR,.6*smoothstep(15.,30.,d));if(mir>.5)c=mix(c,HOR*.5,clamp(w.y*.2,0.,.75));
 c=c/(1.+c*.32);o=vec4(pow(c,vec3(1./2.1)),1.);}`);
const G=prog(`layout(location=0)in vec3 p;uniform mat4 M,L;out vec3 w;out vec4 sp;void main(){w=p;sp=L*vec4(p,1.);gl_Position=M*vec4(p,1.);}`,LIT+`uniform vec4 ring;uniform vec2 rs;in vec3 w;in vec4 sp;out vec4 o;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4e4);}
void main(){vec3 V=normalize(eye-w);float s=shade(sp),r=max(abs(w.x),abs(w.z));if(r>7.4)s=1.;vec2 g=w.xz/.56,c=abs(fract(g)-.5);float px=fwidth(w.x)+fwidth(w.z),j=smoothstep(.5-.014-px,.5-.008,max(c.x,c.y));float t=h(floor(g));
 vec3 b=mix(vec3(.05,.062,.072),vec3(.075,.09,.1),t);vec3 l=b*(vec3(2.3,1.95,1.5)*sun.y*s+vec3(.42,.5,.56))*(1.-j*.45*(1.-smoothstep(10.,26.,length(eye-w))));
 float f=.1+.75*pow(1.-V.y,4.);vec3 k=l;float d=length(w.xz);vec2 q=abs(w.xz-ring.xy)-rs;float e=max(q.x,q.y);float gl=(1.-smoothstep(.028,.028+px,abs(e-.09)))*ring.z;k=mix(k,vec3(.95,.68,.24),gl);
 float fog=smoothstep(14.,36.,length(eye-w));k=mix(k,HOR,fog);k=k/(1.+k*.32);float a=mix(1.-f*.95,1.,fog);a=max(a,gl);a=max(a,smoothstep(8.,12.,d));o=vec4(pow(k,vec3(1./2.1)),a);}`);
const D=prog(VS,'in vec3 w,nn;in vec4 uv;in vec4 sp;flat in float id;in float hl;out vec4 o;void main(){o=vec4(1);}');
const K=prog('layout(location=0)in vec3 p;out vec2 v;void main(){v=p.xz/40.;gl_Position=vec4(v,.9999,1);}',LIT+`uniform vec3 fx,fy,fz;in vec2 v;out vec4 o;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 d=normalize(fz+fx*v.x+fy*v.y);vec3 c=sky(d);vec2 q=vec2(atan(d.x,-d.z)*2.6,d.y*9.);float n=ns(q)*.5+ns(q*2.1+3.)*.28+ns(q*4.3)*.14+ns(q*9.)*.08;c=mix(c,c*.62,smoothstep(.42,.78,n)*smoothstep(-.02,.25,d.y));c=mix(c,c*1.22+.015,(1.-smoothstep(.3,.55,n))*smoothstep(0.,.2,d.y)*.6);c=c/(1.+c*.32);o=vec4(pow(max(c,0.),vec3(1./2.1))+(h(gl_FragCoord.xy)-.5)/255.,1);}`);
const vao=(d,st,t)=>{const a=gl.createVertexArray();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);let o=0;for(const[i,k]of st){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,k,gl.FLOAT,false,t*4,o);o+=k*4}return a};
const VA=vao(V,[[0,3],[1,3],[2,4],[3,2]],12),nv=V.length/12,GA=vao([-40,0,-40,40,0,-40,40,0,40,-40,0,-40,40,0,40,-40,0,40],[[0,3]],3);
/* shadow map */
const SZ=1024,smt=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,smt);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SZ,SZ);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,smt,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
const nrm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[i*4+j]+=b[i*4+k]*a[k*4+j];return o};
const look=(e,c)=>{const z=nrm(e.map((v,i)=>v-c[i])),x=nrm(cr([0,1,0],z)),y=cr(z,x);return{m:new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]),x,y,z}};
/* the light turns with the viewer, like walking round a lit model, so the near faces are always lit */
let SUN,LM,sa=9;const light=a=>{if(Math.abs(a-sa)<.0005)return;sa=a;const g=a-1.12;SUN=nrm([Math.sin(g)*.92,.6,Math.cos(g)*.92]);const r=7.6;LM=mul(new Float32Array([1/r,0,0,0,0,1/r,0,0,0,0,-1/14,0,0,0,-1,1]),look(SUN.map(a=>a*14),[0,0,0]).m);shd=true};
/* camera */
const home=()=>innerWidth<760?21.5:17,C={a:.62,e:.36,d:home(),foc:0,t:[0,.75,0]},Q={a:.62,e:.36,d:home(),foc:0,t:[0,.75,0]};let cam,W,H,shd=true,res=1,last=0,slow=0,run=false,down=null,t0=0;
const RR=new Float32Array(N*2);
function draw(q){const dpr=Math.min(devicePixelRatio||1,1.6)*q;W=cv.clientWidth;H=cv.clientHeight;const w=Math.max(2,Math.round(W*dpr)),h=Math.max(2,Math.round(H*dpr));if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
 T.forEach((t,i)=>{RR[i*2]=t.r;RR[i*2+1]=t.l});
 gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);light(C.a);
 if(shd){gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SZ,SZ);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(D.p);gl.uniformMatrix4fv(D.u('M'),false,LM);gl.uniform2fv(D.u('R'),RR);gl.bindVertexArray(VA);gl.drawArrays(gl.TRIANGLES,0,nv);gl.bindFramebuffer(gl.FRAMEBUFFER,null);shd=false}
 gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
 const eye=[C.t[0]+Math.sin(C.a)*Math.cos(C.e)*C.d,C.t[1]+Math.sin(C.e)*C.d,C.t[2]+Math.cos(C.a)*Math.cos(C.e)*C.d],v=look(eye,C.t),as=W/H,wide=W>=900,f=wide?4.1:3.6,fx=f/as,ox=wide?-.24-.13*C.foc:0,oy=wide?.16:.12;
 const M=mul(new Float32Array([fx,0,0,0,0,f,0,0,ox,oy,-1.02,-1,0,0,-1.01,0]),v.m);cam={eye,v,fx,f,ox,oy};
 const com=g=>{gl.useProgram(g.p);gl.uniform1i(g.u('sm'),1);gl.uniform3fv(g.u('sun'),SUN);gl.uniform3fv(g.u('eye'),eye);gl.uniformMatrix4fv(g.u('M'),false,M);gl.uniformMatrix4fv(g.u('L'),false,LM)};
 gl.depthMask(false);com(K);gl.uniform3fv(K.u('fx'),v.x.map(a=>a/fx));gl.uniform3fv(K.u('fy'),v.y.map(a=>a/f));gl.uniform3fv(K.u('fz'),v.z.map((a,i)=>-a+v.x[i]*ox/fx+v.y[i]*oy/f));gl.bindVertexArray(GA);gl.drawArrays(gl.TRIANGLES,0,6);gl.depthMask(true);
 com(P);gl.uniform1i(P.u('tx'),0);gl.uniform1f(P.u('foc'),C.foc);gl.uniform2fv(P.u('R'),RR);gl.bindVertexArray(VA);gl.uniform1f(P.u('mir'),1);gl.drawArrays(gl.TRIANGLES,0,nv);
 gl.clear(gl.DEPTH_BUFFER_BIT);com(G);const s=T[S.sel];gl.uniform4f(G.u('ring'),s.x,s.z,s.l,0);gl.uniform2f(G.u('rs'),s.w/2,s.e/2);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(GA);gl.drawArrays(gl.TRIANGLES,0,6);gl.disable(gl.BLEND);
 com(P);gl.bindVertexArray(VA);gl.uniform1f(P.u('mir'),0);gl.drawArrays(gl.TRIANGLES,0,nv)}
function tick(now){const gap=now-last,dt=Math.min(.05,gap/1000||.016);last=now;let mv=!!(down&&down.m);
 const k=calm?1:1-Math.exp(-dt*5.5);for(const i of['a','e','d','foc']){const g=Q[i]-C[i];if(Math.abs(g)>.0008){C[i]+=g*k;mv=true}else C[i]=Q[i]}for(let i=0;i<3;i++){const g=Q.t[i]-C.t[i];if(Math.abs(g)>.0008){C.t[i]+=g*k;mv=true}else C.t[i]=Q.t[i]}
 for(const t of T){const g=t.go-t.r;if(Math.abs(g)>.0015){if(now>t0+(t.wait||0)||calm){t.r+=calm?g:g*(1-Math.exp(-dt*(g>0?3.6:5)));shd=true}mv=true}else t.r=t.go;const l=t.lt-t.l;if(Math.abs(l)>.002){t.l+=calm?l:l*(1-Math.exp(-dt*7));shd=true;mv=true}else t.l=t.lt}
 if(mv){if(gap>45&&gap<900){if(++slow>1&&res>.3){res=Math.max(.3,res*.72);slow=0}}else slow=Math.max(0,slow-.25);draw(res);requestAnimationFrame(tick)}else{draw(1);run=false}}
const go=()=>{if(!ok||run)return;run=true;last=performance.now();requestAnimationFrame(tick)};
/* picking */
function hit(x,y){if(!cam)return-1;const b=cv.getBoundingClientRect(),nx=((x-b.left)/b.width*2-1+cam.ox)/cam.fx,ny=(1-(y-b.top)/b.height*2+cam.oy)/cam.f,v=cam.v,d=nrm([0,1,2].map(i=>-v.z[i]+v.x[i]*nx+v.y[i]*ny)),o=cam.eye;let best=1e9,id=-1;
 for(const t of T)for(const q of t.B){const y1=q[5]-(1-t.r)*(t.h-.07)+t.l*.3;if(y1<=0)continue;const lo=[t.x+q[0]-q[2]/2,0,t.z+q[1]-q[3]/2],hi=[lo[0]+q[2],y1,lo[2]+q[3]];let a=0,c=1e9;for(let i=0;i<3;i++){const p=(lo[i]-o[i])/d[i],r=(hi[i]-o[i])/d[i];a=Math.max(a,Math.min(p,r));c=Math.min(c,Math.max(p,r))}if(a<=c&&a<best){best=a;id=t.id}}return id}
function pick(i,fly=true){S.sel=i;T.forEach((t,k)=>t.lt=k==i?1:0);const t=T[i];if(fly){const m=innerWidth<760;Q.foc=1;Q.d=home()*(m?.86:.8);Q.t=[t.x*.6,(m?1.5:.7)+t.h*.18,t.z*.6];/* bring it round to the front */if(Math.hypot(t.x,t.z)>1.3){const w=Math.atan2(t.x,t.z)-Q.a;Q.a+=Math.atan2(Math.sin(w),Math.cos(w))}}go()}
function filter(m){S.mat=m;Q.foc=0;t0=performance.now();T.forEach(t=>{t.go=!m||STONES[t.id][2]==m?1:0;t.wait=R()*180});Q.d=home();const L=T.filter(t=>t.go==1),a=k=>L.reduce((s,t)=>s+t[k],0)/L.length;Q.t=m?[a('x')*.55,.7,a('z')*.55]:[0,.75,0];go()}
const tip=document.getElementById('tip');
cv.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,a:Q.a,e:Q.e,m:false,ty:e.pointerType};if(e.pointerType=='mouse')cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(down){const dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.hypot(dx,dy)>6)down.m=true;if(down.m){Q.a=down.a-dx*.0072;if(down.ty=='mouse')Q.e=Math.min(.95,Math.max(.14,down.e+dy*.004));tip.hidden=true;go()}}else if(e.pointerType=='mouse'&&!run){const i=hit(e.clientX,e.clientY);tip.hidden=i<0;cv.style.cursor=i<0?'grab':'pointer';if(i>=0){const b=cv.getBoundingClientRect();tip.textContent=STONES[i][0];tip.style.transform=`translate(${Math.min(b.width-220,e.clientX-b.left+14)}px,${e.clientY-b.top-38}px)`}}});
const up=e=>{if(down&&!down.m&&e.type=='pointerup'){const i=hit(e.clientX,e.clientY);if(i>=0){tip.hidden=true;pick(i);S.onpick&&S.onpick(i)}}down=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>tip.hidden=true);
cv.addEventListener('keydown',e=>{const d={ArrowLeft:.3,ArrowRight:-.3}[e.key];if(d){Q.a+=d;e.preventDefault();go()}});
addEventListener('resize',go);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;document.documentElement.classList.add('nogl')});
window.city={pick,filter,T,hit,cam:()=>cam,busy:()=>run||!ok,set onpick(f){S.onpick=f}};
/* stone textures: one layer per stone, cut from the sheet */
window.sheet=new Promise((y,x)=>{const im=new Image;im.onload=()=>y(im);im.onerror=x;im.src='assets/stones.webp'});
sheet.then(im=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d',{willReadFrequently:true});gl.activeTexture(gl.TEXTURE0);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,8,gl.RGBA8,256,256,N);const z=im.width/8;
 for(let i=0;i<N;i++){g.drawImage(im,i%8*z+1,(i/8|0)*z+1,z-2,z-2,0,0,256,256);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,256,256,1,gl.RGBA,gl.UNSIGNED_BYTE,c)}
 gl.generateMipmap(gl.TEXTURE_2D_ARRAY);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT],[gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT],[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR]])gl.texParameteri(gl.TEXTURE_2D_ARRAY,a,b);
 const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D_ARRAY,an.TEXTURE_MAX_ANISOTROPY_EXT,4);
 ok=true;t0=performance.now()+80;T.forEach(t=>t.wait=Math.hypot(t.x,t.z)*95+R()*160);T[S.sel].lt=1;cv.classList.add('on');go()}).catch(e=>{console.error(e);document.documentElement.classList.add('nogl')})})();
