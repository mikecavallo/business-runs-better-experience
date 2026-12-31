// The dry cleaner's conveyor: eight garments, sewn and hung in a cloth simulation, on one moving rail.
(()=>{
const cv=document.querySelector('.rack canvas'),stage=document.querySelector('.rack');if(!cv)return;
const N=8,LEN=[7.4,10.6,14.9,6.8,13.9,10.8,6.5,8.4],NAMES=['shirt','coat','gown','trousers','dress','drapes','suede','bag'];
const still=matchMedia('(prefers-reduced-motion:reduce)');
const C=window.Conveyor={live:false,pos:4,at:4,to:4,moving:false,onmove(){},onstop(){},go(i){let d=((i-Math.round(target))%N+N)%N;if(d>N/2)d-=N;target=Math.round(target)+d;wake()},step(d){target=Math.round(target)+d;wake()}};
let target=4,vel=0,pos=4;
const gl=cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});
const settle=()=>{pos=target;C.pos=pos;C.at=((Math.round(pos)%N)+N)%N;C.onmove();C.onstop()};
let wake=()=>settle();
if(!gl)return;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'#version 300 es\nprecision highp float;'+v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;'+f));gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}};
const COMMON=`uniform mat4 V;uniform vec3 O;uniform vec4 R;uniform vec2 W;uniform float L;uniform vec3 SH;
vec3 place(vec3 p){float d=max(0.,1.45-p.z);float k=pow(d/L,1.5);
 float tw=W.y*k*.5,c0=cos(tw),s0=sin(tw);p.xy=vec2(c0*p.x-s0*p.y,s0*p.x+c0*p.y);
 vec3 q=vec3(R.x*p.x-R.y*p.y,p.z,-(R.y*p.x+R.x*p.y));
 float a=W.x*(.35+.65*k);float cs=cos(a),sn=sin(a);vec2 r=vec2(q.x,q.y-1.45);q.xy=vec2(cs*r.x-sn*r.y,sn*r.x+cs*r.y+1.45);return q+O+SH;}`;
const G=prog(`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 t;out vec2 uv;out vec3 nn;${COMMON}
void main(){uv=vec2(t.x/30000.,1.-t.y/30000.);nn=vec3(R.x*n.x-R.y*n.y,n.z,-(R.y*n.x+R.x*n.y));gl_Position=V*vec4(place(p*16.3835),1.);}`,
`in vec2 uv;in vec3 nn;uniform sampler2D T;uniform vec3 tint;uniform float dim;out vec4 o;void main(){vec3 c=texture(T,uv).rgb;vec3 n=normalize(nn)*(gl_FrontFacing?1.:-1.);float l=.90+.16*clamp(dot(n,normalize(vec3(-.55,.35,.75))),-.6,1.);o=vec4(c*tint*l*dim,1.);}`);
const S=prog(`layout(location=0)in vec3 p;${COMMON}void main(){gl_Position=V*vec4(place(p*16.3835),1.);}`,`uniform float dim;out vec4 o;void main(){o=vec4(dim);}`);
const B=prog(`out vec2 uv;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`,`in vec2 uv;uniform sampler2D T;uniform vec2 D;uniform vec4 K;out vec4 o;void main(){float s=0.,w=0.;for(int i=-9;i<=9;i++){float g=exp(-float(i*i)/30.);s+=texture(T,uv+D*float(i)).a*g;w+=g;}s/=w;o=K.a<0.?vec4(s):vec4(K.rgb,1.)*(s*K.a);}`);
const M=prog(`layout(location=0)in vec3 p;layout(location=1)in vec3 n;uniform mat4 V;out vec3 nn;void main(){nn=n;gl_Position=V*vec4(p,1.);}`,`in vec3 nn;uniform vec3 c;out vec4 o;void main(){vec3 n=normalize(nn);float l=.42+.5*max(0.,dot(n,normalize(vec3(-.4,.75,.6))))+.5*pow(max(0.,dot(n,normalize(vec3(-.25,.45,.95)))),22.);o=vec4(c*l,1.);}`);
// the rail's path: a wide bow toward the viewer; the garment in front gets room to turn and face you
let Rr=44;const ss=x=>x*x*(3-2*x),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const arc=u=>{const a=Math.abs(u),s=Math.sign(u);return s*(a*GAP+OPEN*ss(clamp(a,0,1)))/Rr};let GAP=2.7,OPEN=3.3;
const P=a=>[Rr*Math.sin(a),0,Rr*Math.cos(a)-Rr];
const yaw=u=>{const a=Math.abs(u);return-Math.sign(u)*1.12*ss(clamp(a*1.02,0,1))+arc(u)*.55};
let rail,web,foot,fbo,view=[],W=0,H=0,dpr=1,fx=0;
const persp=()=>{const tall=W/H<1.05,h=tall?18.4:16.4,D=46,ty=tall?-8.1:-7.05;fx=tall?0:-.09;GAP=tall?2.5:2.7;OPEN=tall?2.6:3.3;const f=2*D/h,n=8,F=140,ex=0,ey=ty+3.6;
 // the camera sits level with the hangers and its lens is shifted, so the turned garment stands right of centre
 const a=f*H/W,sy=f*(ey-ty)/D;return[a,0,0,0, 0,f,0,0, -fx,-sy,-(F+n)/(F-n),-1, fx*D,-f*ey+sy*D,(F+n)/(F-n)*D-2*F*n/(F-n),D]};
const size=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(3.2e6/(r.width*r.height)));W=cv.width=Math.round(r.width*dpr);H=cv.height=Math.round(r.height*dpr);view=persp();Rr=Math.max(44,18.5*W/H);for(const m of[rail,web,foot])if(m){gl.deleteVertexArray(m.a);m.b.forEach(x=>gl.deleteBuffer(x))}rail=sweep(rect(-.55,.55,.62,.80),-1.3,1.3,120);web=sweep(rect(-.09,.09,.1,.7),-1.3,1.3,120);foot=sweep(rect(-.42,.42,.02,.16),-1.3,1.3,120);
 if(fbo)fbo.forEach(x=>{gl.deleteFramebuffer(x.f);gl.deleteTexture(x.t)});const w=Math.max(160,W>>2),h=Math.max(120,H>>2);fbo=[0,1].map(()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}});gl.bindFramebuffer(gl.FRAMEBUFFER,null)};
// rail and clips, built once around the path
const mk=(v,ix)=>{const a=gl.createVertexArray();gl.bindVertexArray(a);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);gl.bindVertexArray(null);return{a,n:ix.length,b:[b,e]}};
const sweep=(prof,a0,a1,n)=>{const v=[],ix=[],m=prof.length;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,s=Math.sin(a),c=Math.cos(a);for(let j=0;j<m;j++){const p=prof[j],q=prof[(j+1)%m],nx=q[1]-p[1],ny=p[0]-q[0],l=Math.hypot(nx,ny)||1;for(const e of[p,q]){v.push((Rr+e[0])*s,e[1],(Rr+e[0])*c-Rr,nx/l*s,ny/l,nx/l*c)}}}const w=m*2;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*w+j*2,b=a+w;ix.push(a,b,a+1,a+1,b,b+1)}return mk(v,ix)};
const rect=(x0,x1,y0,y1)=>[[x0,y1],[x1,y1],[x1,y0],[x0,y0]];
const box=(l,h,d)=>{const v=[],ix=[];for(const[ax,s]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){const n=[0,0,0];n[ax]=s;const b=v.length/6;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,0,0];p[ax]=s;p[(ax+1)%3]=i;p[(ax+2)%3]=j;v.push(p[0]*l/2,p[1]*h/2,p[2]*d/2,...n)}ix.push(b,b+1,b+2,b,b+2,b+3)}return{v,ix}};
let clip,vao=[],tex=[],ready=false,raf=0,last=0,seen=true;
const SW=Array.from({length:40},()=>({x:0,v:0,t:0,w:0,yaw:null}));
const TINT={0:[[1,1,1],[.72,.85,1.04],[1.04,.80,.82]]};
const mv=(m,t)=>{const o=m.slice();for(let i=0;i<4;i++)o[12+i]=m[i]*t[0]+m[4+i]*t[1]+m[8+i]*t[2]+m[12+i];return o};
const range=()=>Math.min(19,Math.ceil(((W/H)*8.4*1.45+2-OPEN)/GAP)+1);
const slots=()=>{const o=[],r=range(),b=Math.round(pos);for(let i=b-r;i<=b+r;i++){const u=i-pos,a=arc(u);o.push({i,u,a,k:((i%N)+N)%N,p:P(a),y:yaw(u),s:SW[((i%40)+40)%40]})}return o};
const draw=()=>{const list=slots();
 const pass=(pr,shadow)=>{gl.useProgram(pr.p);gl.uniformMatrix4fv(pr.u.V,false,view);for(const g of list){if(!vao[g.k])continue;const s=g.s;gl.uniform3f(pr.u.O,g.p[0],-2.05,g.p[2]);gl.uniform4f(pr.u.R,Math.cos(-g.y),Math.sin(-g.y),0,0);gl.uniform2f(pr.u.W,s.x,s.t);gl.uniform1f(pr.u.L,LEN[g.k]+1.45);gl.uniform3f(pr.u.SH,shadow?1.4:0,shadow?-1.0:0,shadow?-3:0);const far=clamp(-g.p[2]/16,0,1);gl.uniform1f(pr.u.dim,shadow?1:1-.16*far);if(!shadow){const T=TINT[g.k];const q=T?T[((Math.floor(g.i/N)%3)+3)%3]:[1,1,1];gl.uniform3f(pr.u.tint,q[0],q[1],q[2]);gl.bindTexture(gl.TEXTURE_2D,tex[g.k])}gl.bindVertexArray(vao[g.k]);gl.drawElements(gl.TRIANGLES,C.meta[g.k][1],gl.UNSIGNED_SHORT,0)}};
 gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo[0].f);gl.viewport(0,0,fbo[0].w,fbo[0].h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);pass(S,true);
 gl.useProgram(B.p);gl.bindVertexArray(null);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo[1].f);gl.bindTexture(gl.TEXTURE_2D,fbo[0].t);gl.uniform2f(B.u.D,1.6/fbo[0].h*fbo[0].h/fbo[0].w,0);gl.uniform4f(B.u.K,0,0,0,-1);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.bindTexture(gl.TEXTURE_2D,fbo[1].t);gl.uniform2f(B.u.D,0,1.6/fbo[0].h);gl.uniform4f(B.u.K,.44,.27,0,.44);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.DEPTH_TEST);
 gl.useProgram(M.p);gl.uniformMatrix4fv(M.u.V,false,view);gl.uniform3f(M.u.c,.12,.12,.13);gl.bindVertexArray(rail.a);gl.drawElements(gl.TRIANGLES,rail.n,gl.UNSIGNED_SHORT,0);for(const w of[web,foot]){gl.bindVertexArray(w.a);gl.drawElements(gl.TRIANGLES,w.n,gl.UNSIGNED_SHORT,0)}
 gl.uniform3f(M.u.c,.93,.16,.10);gl.bindVertexArray(clip.a);for(const g of list){gl.uniformMatrix4fv(M.u.V,false,mv(view,[g.p[0],0,g.p[2]]));gl.drawElements(gl.TRIANGLES,clip.n,gl.UNSIGNED_SHORT,0)}
 pass(G,false);gl.bindVertexArray(null)};
let drag=null,held=false;
const tick=t=>{raf=0;let dt=Math.min(.04,(t-last)/1000||.016);last=t;const v0=vel,p0=pos;
 if(drag){vel=(drag.want-pos)/Math.max(dt,.012)*.35;pos+=vel*dt}else{const e=target-pos,k=26,c=9.2;let a=e*k-vel*c;const lim=26;a=clamp(a,-lim,lim);vel=clamp(vel+a*dt,-7,7);pos+=vel*dt;if(Math.abs(e)<.0008&&Math.abs(vel)<.004){pos=target;vel=0}}
 const acc=clamp((vel-v0)/dt,-60,60);let e=0;
 for(const g of slots()){const s=g.s,w=6.2/Math.sqrt((LEN[g.k]+5)/12),y=g.y;let dy=s.yaw==null?0:y-s.yaw;s.yaw=y;const push=s.push||0;s.push=0;for(let q=0;q<2;q++){const h=dt/2;s.v+=(-w*w*s.x-1.6*s.v-acc*.052*(1+.2*Math.sin(g.i*2.3))+push)*h;s.x=clamp(s.x+s.v*h,-.5,.5);s.w+=(-22*s.t-2.1*s.w-clamp(dy/dt,-6,6)*3.4)*h;s.t=clamp(s.t+s.w*h,-1.1,1.1)}e=Math.max(e,Math.abs(s.x)+Math.abs(s.v)*.2+Math.abs(s.t)*.4+Math.abs(s.w)*.08)}
 C.pos=pos;const near=((Math.round(pos)%N)+N)%N,mvng=Math.abs(target-pos)>.02||!!drag;if(near!=C.near){C.near=near}C.moving=mvng;C.at=near;C.to=((Math.round(target)%N)+N)%N;C.onmove();if(!mvng&&!C.rest){C.rest=true;C.onstop()}if(mvng)C.rest=false;
 draw();if(seen&&(drag||pos!==target||e>.003))raf=requestAnimationFrame(tick)};
wake=()=>{if(!ready)return settle();if(still.matches){pos=target;vel=0;SW.forEach(s=>{s.x=s.v=s.t=s.w=0;s.yaw=null});settle();draw();return}if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
C.wake=()=>wake();
const upp=()=>{const r=cv.getBoundingClientRect();return r.width/(W/H<1.05?4.6:7.4)};
stage.addEventListener('pointerdown',e=>{if(!ready||e.button)return;drag={x:e.clientX,x0:e.clientX,p:pos,want:pos,id:e.pointerId,moved:false,t:e.timeStamp};stage.setPointerCapture(e.pointerId);stage.classList.add('grab')});
stage.addEventListener('pointermove',e=>{if(drag&&e.pointerId==drag.id){drag.want=drag.p-(e.clientX-drag.x0)/upp();if(Math.abs(e.clientX-drag.x0)>6&&!drag.moved){drag.moved=true;C.used&&C.used()}if(drag.moved)wake();return}
 if(e.pointerType!='mouse'||!ready||still.matches||Math.abs(e.movementX)<2)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1;for(const g of slots()){const q=view,X=q[0]*g.p[0]+q[8]*g.p[2]+q[12],w=q[11]*g.p[2]+q[15];const d=Math.abs(X/w-x);if(d<.09)g.s.push=(g.s.push||0)+clamp(e.movementX,-30,30)*.32*(1-d/.09)}wake()});
const up=e=>{if(!drag||e.pointerId!=drag.id)return;const d=drag;drag=null;stage.classList.remove('grab');if(!d.moved){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1;if(e.type=='pointerup'){let b=null,bd=9;for(const g of slots()){const q=view,X=(q[0]*g.p[0]+q[8]*g.p[2]+q[12])/(q[11]*g.p[2]+q[15]);if(Math.abs(X-x)<bd){bd=Math.abs(X-x);b=g.i}}if(b!=null&&b!=Math.round(pos)){target=b;C.used&&C.used()}}}else{const thr=clamp(vel*.32,-3,3);target=Math.round(pos+thr);if(target==Math.round(d.p)&&Math.abs(d.want-d.p)>.16)target+=Math.sign(d.want-d.p)}wake()};
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
new ResizeObserver(()=>{if(!ready)return;size();draw()}).observe(cv);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake();else if(raf){cancelAnimationFrame(raf);raf=0}}).observe(cv);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;C.live=false;document.documentElement.classList.remove('live')});
const load=async()=>{const m=await import('./garments.js');C.meta=m.meta;const b=Uint8Array.from(atob(m.default),c=>c.charCodeAt(0)).buffer;let o=0;
 const imgs=await Promise.all(NAMES.map(async n=>{const r=await fetch('assets/'+n+'.webp');if(!r.ok)throw n;return createImageBitmap(await r.blob())}));const an=gl.getExtension('EXT_texture_filter_anisotropic');
 for(let k=0;k<N;k++){const[nv,ni]=m.meta[k],a=gl.createVertexArray();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(b,o,nv*16),gl.STATIC_DRAW);o+=nv*16;gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.SHORT,true,16,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.SHORT,true,16,6);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,2,gl.SHORT,false,16,12);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint8Array(b,o,ni*2),gl.STATIC_DRAW);o+=ni*2;vao[k]=a;
  const t=tex[k]=gl.createTexture();gl.bindVertexArray(null);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,imgs[k]);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LOD,3);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4)}
 {const A=box(.40,.74,.62);clip=mk(A.v.map((q,i)=>i%6==1?q-.16:q),A.ix)}
 size();ready=true;C.live=true;if(!still.matches&&!C.noIntro){pos=target-5;vel=5}draw();document.documentElement.classList.add('live');wake()};
load().catch(e=>{console.warn('conveyor: still picture kept',e)});
})();
