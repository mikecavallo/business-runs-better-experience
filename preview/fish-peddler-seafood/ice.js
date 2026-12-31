/* A bin of crushed ice you can dig through. World units: the bed picture is 2.45 x 1.4, centred on (-.075, 0). */
(()=>{
const box=document.querySelector('.bin'),cv=box&&box.querySelector('canvas');if(!cv)return;
const still=matchMedia('(prefers-reduced-motion:reduce)');
// head x, y, angle, length, and which part of the body lies on top (from, to)
const F=[{x:-.455,y:.075,a:-.17,l:.66,u:[.04,.92],w:.17},{x:-.43,y:.355,a:-.13,l:.74,u:[.04,.9],w:.15},{x:-.45,y:-.235,a:-.10,l:.70,u:[.04,.92],w:.15},{x:.455,y:.150,a:Math.PI+.10,l:.70,u:[.04,.6],w:.18,f:1},{x:.44,y:-.195,a:Math.PI+.13,l:.56,u:[.04,.5],w:.18,f:1},{x:.06,y:-.41,a:0,l:.40,u:[0,1],w:.30,s:1}];
const P=F.map(f=>{const c=Math.cos(f.a),s=Math.sin(f.a),o=[];for(let i=0;i<14;i++)for(const v of[-.05,.05]){const u=f.u[0]+(f.u[1]-f.u[0])*i/13;o.push([f.x+(u*c-v*s)*f.l,f.y+(u*s+v*c)*f.l])}return o});
const ice={live:false,at:0,found:F.map(()=>false),onfind(){},onplace(){},F};window.Ice=ice;
let gl,ok=false;try{gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'})}catch(e){}
if(gl&&/swiftshader|llvmpipe|software/i.test((e=>e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):'')(gl.getExtension('WEBGL_debug_renderer_info')))&&!/[?&]soft/.test(location.search))gl=null;
if(!gl)return;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}};
const V=`layout(location=0)in vec4 a;layout(location=1)in vec4 b;uniform vec4 view;uniform float pass;out vec2 q;out vec2 w;flat out vec2 cs;flat out float id;flat out float tn;flat out float hi;
void main(){vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;q=c;float r=a.z*(1.+b.z*.55),k=pass>.5?1.45:1.36;cs=vec2(cos(a.w),sin(a.w));id=b.x;tn=b.y;hi=b.z;vec2 o=mat2(cs.x,cs.y,-cs.y,cs.x)*c*r*k;vec2 p=a.xy+o;p.y+=b.z*.5;if(pass>.5)p+=vec2(.011,-.013)*(1.+b.z*7.)-vec2(0.,b.z*.5);w=p;gl_Position=vec4((p-view.xy)*view.zw,0.,1.);}`;
const BG=prog(`uniform vec4 view;out vec2 w;void main(){vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;w=c/view.zw+view.xy;gl_Position=vec4(c,0.,1.);}`,`in vec2 w;uniform sampler2D bed;out vec4 o;void main(){vec3 c=texture(bed,(w-vec2(-1.3,-.7))/vec2(2.45,1.4)).rgb;o=vec4(c,1.);}`);
const SH=prog(V,`in vec2 q;in vec2 w;flat in vec2 cs;flat in float id;flat in float tn;flat in float hi;out vec4 o;void main(){float d=smoothstep(1.,.25,length(q));o=vec4(.10,.24,.36,d*.25*(1.-hi*.6));}`);
const CH=prog(V,`in vec2 q;in vec2 w;flat in vec2 cs;flat in float id;flat in float tn;flat in float hi;uniform sampler2D bed,atl;out vec4 o;
void main(){if(max(abs(q.x),abs(q.y))>.93)discard;vec2 g=vec2(mod(id,6.),floor(id/6.)),t=(q*.5+.5);vec2 uv=(g+vec2(t.x,1.-t.y))/vec2(6.,4.);uv.y*=.25;
float m=texture(atl,uv+vec2(0.,.75)).r;if(m<.04)discard;vec2 n0=vec2(texture(atl,uv).r,texture(atl,uv+vec2(0.,.25)).r)*2.-1.;float dt=texture(atl,uv+vec2(0.,.5)).r;
vec2 nn=vec2(cs.x*n0.x-cs.y*n0.y,cs.y*n0.x+cs.x*n0.y);float nz=sqrt(max(.02,1.-dot(nn,nn)));vec3 n=vec3(nn,nz);
vec3 L=normalize(vec3(-.45,.50,.74));float df=max(dot(n,L),0.),hs=max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),sp=pow(hs,60.)*.9+pow(hs,12.)*.16,rim=pow(1.-nz,2.);
vec2 bw=(w-vec2(-1.3,-.7))/vec2(2.45,1.4);vec3 re=textureLod(bed,bw+nn*.022,1.2).rgb,de=textureLod(bed,bw-nn*.03,4.2).rgb;
float cl=smoothstep(.70,.98,dt);vec3 body=mix(vec3(.66,.79,.88),vec3(1.,1.,1.),clamp(.12+df*.95,0.,1.))*mix(.90,1.04,dt)*tn;
vec3 g2=re*(.72+.5*df)+.10;g2=mix(g2,g2*vec3(.93,1.,1.04)+.05,.7);
vec3 c=mix(g2,body,.40+.38*cl+.12*rim);c=mix(c,c*(.55+.75*de/max(.25,dot(de,vec3(.34)))*.6),.28);c+=sp+pow(1.-nz,5.)*.14;o=vec4(min(c,1.),smoothstep(.04,.6,m)*.97*(1.-hi*.25));}`);
const tex=(u,src,mip)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,mip);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)};
// ---- the chips
let N=0,X,Y,U,W,R,A,Q,H,D,T,K,wake,B=[-1.4,-.7,1.2,.7],S=600,cx=0,cy=0,vw=1,vh=1,dpr=1,buf=gl.createBuffer(),data;
let sd=11;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const G=.085;let gw,gh,head,next;const hash=()=>{head.fill(-1);for(let i=0;i<N;i++){const c=cell(X[i],Y[i]);next[i]=head[c];head[c]=i}};const cell=(x,y)=>Math.max(0,Math.min(gw-1,((x-B[0])/G)|0))+gw*Math.max(0,Math.min(gh-1,((y-B[1])/G)|0));
function fill(drop){sd=11+((drop?performance.now():0)|0)%997;const st=.034,nx=Math.ceil((B[2]-B[0])/st),ny=Math.ceil((B[3]-B[1])/st);N=nx*ny*2;[X,Y,U,W,R,A,Q,H,D,T,K]=Array.from({length:11},()=>new Float32Array(N));wake=new Uint8Array(N);next=new Int32Array(N);gw=Math.ceil((B[2]-B[0])/G)+1;gh=Math.ceil((B[3]-B[1])/G)+1;head=new Int32Array(gw*gh);data=new Float32Array(N*8);let i=0;
for(let l=0;l<2;l++)for(let r=0;r<ny;r++)for(let c=0;c<nx;c++,i++){X[i]=B[0]+(c+.5+(rnd()-.5)*.75+l*.5)*st;Y[i]=B[1]+(r+.5+(rnd()-.5)*.75+l*.5)*st;R[i]=.0165+.021*rnd()*rnd()+.004;A[i]=rnd()*6.283;K[i]=(rnd()*24)|0;T[i]=.90+.12*rnd();H[i]=drop?1:0;D[i]=drop?(l*.22+rnd()*.35+(1-r/ny)*.25):0}hash()}
const near=(x,y,r,f)=>{const a=Math.max(0,((x-r-B[0])/G)|0),b=Math.min(gw-1,((x+r-B[0])/G)|0),c=Math.max(0,((y-r-B[1])/G)|0),d=Math.min(gh-1,((y+r-B[1])/G)|0);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++)for(let k=head[i+gw*j];k>=0;k=next[k])f(k)};
// a finger or mouse, moving from p to q, shoves the ice in front of it and to both sides
function shove(px,py,qx,qy,rad){const dx=qx-px,dy=qy-py,L=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(L/(rad*.35)));for(let s=1;s<=n;s++){const x=px+dx*s/n,y=py+dy*s/n;near(x,y,rad+.04,i=>{let ex=X[i]-x,ey=Y[i]-y,d=Math.hypot(ex,ey)||1e-4,m=rad+R[i]*.4;if(d<m){const k=(m-d)*.62;ex/=d;ey/=d;X[i]+=ex*k;Y[i]+=ey*k;U[i]+=ex*k*5+dx/n*1.6;W[i]+=ey*k*5+dy/n*1.6;Q[i]+=(ex*dy-ey*dx)*30*(L?1:0)+(rnd()-.5)*k*60;wake[i]=60}});hash()}run()}
const digs=[];
function part(k,dt){const f=F[k.i],c=Math.cos(f.a),s=Math.sin(f.a);k.t+=dt/(f.s?.75:1.0);const fr=k.t*1.45;for(let i=0;i<N;i++){const ex=(X[i]-f.x)/f.l,ey=(Y[i]-f.y)/f.l;let u=ex*c+ey*s,v=-ex*s+ey*c;if(u<-.07||u>(f.s?1.06:Math.min(1.1,f.u[1]+.13))||u>fr)continue;const hw=f.s?.27:f.w*(u<.1?.62+u*3.8:u>.8?.75:1)+.035;if(Math.abs(v)<hw){const g=(v>=0?1:-1),z=(hw-Math.abs(v))*.17+.004;v+=g*z;X[i]+=-s*g*z*f.l;Y[i]+=c*g*z*f.l;U[i]+=-s*g*z*f.l*4;W[i]+=c*g*z*f.l*4;Q[i]+=(rnd()-.5)*.8;wake[i]=60}}return k.t<1.5}
// loose ice that slides back over a fish you already found melts away
function melt(dt){F.forEach((f,j)=>{if(!ice.found[j])return;const c=Math.cos(f.a),s=Math.sin(f.a),h=f.s?.2:f.w*.8;for(let i=0;i<N;i++){if(!wake[i]||!R[i])continue;const ex=(X[i]-f.x)/f.l,ey=(Y[i]-f.y)/f.l,u=ex*c+ey*s,v=-ex*s+ey*c;if(u>0&&u<f.u[1]&&Math.abs(v)<h){R[i]-=dt*.05;if(R[i]<.004)R[i]=0;else wake[i]=Math.max(wake[i],20)}}})}
function step(dt){let act=0;for(let i=digs.length;i--;)if(!part(digs[i],dt)){const k=digs[i].i;digs.splice(i,1);if(!ice.found[k])hit(k)}if(pouring){let h=false;for(let i=0;i<N&&!h;i++)h=H[i]>0;pouring=h}
melt(dt);const dm=Math.exp(-dt*9);for(let i=0;i<N;i++){if(H[i]>0){D[i]-=dt;if(D[i]<0){H[i]=Math.max(0,H[i]-dt*3.2);A[i]+=dt*2}act++}if(!wake[i])continue;act++;U[i]*=dm;W[i]*=dm;Q[i]*=dm;const v=Math.hypot(U[i],W[i]);if(v>1.6){U[i]*=1.6/v;W[i]*=1.6/v}X[i]+=U[i]*dt;Y[i]+=W[i]*dt;A[i]+=Q[i]*dt;wake[i]--}
if(!act)return false;hash();
for(let i=0;i<N;i++){if(!wake[i])continue;const l=i<N/2;near(X[i],Y[i],.045,j=>{if(j==i||(j<N/2)!=l)return;let ex=X[j]-X[i],ey=Y[j]-Y[i],d=Math.hypot(ex,ey)||1e-4,m=(R[i]+R[j])*.52;if(d<m){const k=(m-d)*.24/d;ex*=k;ey*=k;X[i]-=ex;Y[i]-=ey;X[j]+=ex;Y[j]+=ey;if(!wake[j]&&m-d>.004)wake[j]=14}})}
return true}
const open=k=>{let n=0;for(const p of P[k]){let c=false;near(p[0],p[1],.05,i=>{if(Math.hypot(X[i]-p[0],Y[i]-p[1])<R[i]*.72&&H[i]<.5)c=true});if(!c)n++}return n/P[k].length};
let want=-1,pouring=false;const hit=k=>{ice.found[k]=true;ice.at=k;ice.onfind(k,want>=0&&want!=k)};
function look(){if(pouring)return;F.forEach((f,k)=>{if(!ice.found[k]&&open(k)>(f.s?.5:.56))hit(k)})}
function draw(){for(let i=0,o=0;i<N;i++){const h=H[i]*H[i];data[o++]=X[i];data[o++]=Y[i];data[o++]=H[i]>=1?0:R[i];data[o++]=A[i];data[o++]=K[i];data[o++]=T[i];data[o++]=h;data[o++]=0}
gl.viewport(0,0,cv.width,cv.height);const v=[cx,cy,2*S*dpr/cv.width,2*S*dpr/cv.height];gl.disable(gl.BLEND);gl.useProgram(BG.p);gl.uniform4fv(BG.u.view,v);gl.uniform1i(BG.u.bed,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);for(const l of[0,1]){gl.enableVertexAttribArray(l);gl.vertexAttribDivisor(l,1)}gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
for(let l=0;l<2;l++){const off=l*(N/2)*32;gl.vertexAttribPointer(0,4,gl.FLOAT,false,32,off);gl.vertexAttribPointer(1,4,gl.FLOAT,false,32,off+16);for(const[p,z]of[[SH,1],[CH,0]]){gl.useProgram(p.p);gl.uniform4fv(p.u.view,v);if(p.u.pass)gl.uniform1f(p.u.pass,z);if(p.u.bed)gl.uniform1i(p.u.bed,0);if(p.u.atl)gl.uniform1i(p.u.atl,1);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,N/2)}}
ice.frames=(ice.frames||0)+1}
let raf=0,last=0,cnt=0,seen=true,dirty=false;const run=()=>{dirty=true;if(!raf&&ok&&seen&&!document.hidden){last=0;raf=requestAnimationFrame(tick)}};
function tick(t){raf=0;const dt=Math.min(.033,last?(t-last)/1e3:.016);last=t;const m=step(dt);if(++cnt%8==0||!m)look();draw();dirty=false;ice.moving=m;if(m&&seen&&!document.hidden)raf=requestAnimationFrame(tick)}
const settle=()=>{for(let i=0;i<150&&step(.02);i++);look();draw()};
ice.dig=k=>{want=k;if(ice.found[k]&&open(k)>.8)return;digs.push({i:k,t:0});if(still.matches){settle()}else run()};
ice.pour=()=>{ice.found.fill(false);digs.length=0;want=-1;pouring=!still.matches;fill(!still.matches);if(still.matches)draw();else run()};
const place=()=>{const r=box.getBoundingClientRect();if(!r.width)return;vw=r.width;vh=r.height;const wide=vw/vh>1.15&&vw>900;dpr=Math.min(devicePixelRatio||1,vw<700?2.5:1.75,Math.sqrt(4.6e6/(vw*vh)));cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);
const l=wide?Math.min(vw*.415,820):0;S=wide?Math.min((vw-l)/1.08,vh/1.12):Math.min(vw/1.03,vh/1.16);cx=wide?-(l/2)/S:0;cy=-.07;const b=[cx-vw/2/S-.05,cy-vh/2/S-.05,cx+vw/2/S+.05,cy+vh/2/S+.05];if(!N||b[0]<B[0]-.01||b[1]<B[1]-.01||b[2]>B[2]+.01||b[3]>B[3]+.01){const f=N>0;B=b;ice.found.fill(false);fill(false);if(ok){digs.push({i:0,t:0});settle()}}ice.onplace();if(ok)draw()};
ice.pos=(x,y)=>[vw/2+(x-cx)*S,vh/2-(y-cy)*S];ice.S=()=>S;
// ---- hands
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left-vw/2)/S+cx,-(e.clientY-r.top-vh/2)/S+cy]};let p=null,down=false;
box.addEventListener('pointerdown',e=>{if(e.button||!ok||e.target.closest('button'))return;down=true;want=-1;p=at(e);if(e.pointerType=='mouse'){e.preventDefault();shove(p[0],p[1],p[0],p[1],.085)}else ice.tap=[p,performance.now()];try{box.setPointerCapture(e.pointerId)}catch(_){}ice.used=true});
box.addEventListener('pointermove',e=>{if(!ok||(e.pointerType!='mouse'&&!down))return;const q=at(e);if(p&&Math.hypot(q[0]-p[0],q[1]-p[1])<.5){shove(p[0],p[1],q[0],q[1],down?(e.pointerType=='mouse'?.088:.095):.040);if(down)ice.tap=null}p=q});
const up=e=>{if(down&&ice.tap&&e.type=='pointerup'&&performance.now()-ice.tap[1]<500){const q=ice.tap[0];for(let i=0;i<3;i++)shove(q[0],q[1],q[0],q[1],.11)}ice.tap=null;down=false;if(e.pointerType!='mouse')p=null};box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);box.addEventListener('pointerleave',()=>{if(!down)p=null});
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>i.decode().then(()=>y(i),n);i.onerror=n;i.src=s});
Promise.all([load('assets/bed.webp'),load('assets/chips.webp')]).then(([b,c])=>{const mx=gl.getParameter(gl.MAX_TEXTURE_SIZE);if(mx<4096)return;tex(0,b,1);tex(1,c,0);place();ok=ice.live=true;const go=()=>{document.documentElement.classList.add('live');draw();if(still.matches){digs.push({i:0,t:0});settle()}else{setTimeout(()=>{digs.push({i:0,t:0});run()},500)}};go();
new ResizeObserver(place).observe(box);new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&(dirty||digs.length||ice.moving))run()}).observe(box);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ice.moving)run()});cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;ice.live=false;document.documentElement.classList.remove('live')})}).catch(e=>{ice.err=String(e)});
})();
