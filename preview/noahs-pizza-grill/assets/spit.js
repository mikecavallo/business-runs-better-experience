/* The spit: the skin of the meat, unwrapped, lit from four sides, with its real relief. Turned, cut and browned again in a shader. */
window.Spit=function(cv){
const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!gl)return null;
const vs=`#version 300 es
in vec2 p;out vec2 q;void main(){q=p*vec2(1.1,1.62);gl_Position=vec4(p,0.,1.);}`,fs=`#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform float rot,px;uniform sampler2D A,B,C,D,X,R,M;uniform vec3 g[4];
const float PI=3.14159265;
vec2 uv(float a,float z){return vec2((a-PI*.5-rot)/(2.*PI),(1.5-z)/3.);}
float rad(float a,float z){return textureLod(R,uv(a,z),0.).r*.72+.30;}
void main(){float a=asin(clamp(q.x/.85,-1.,1.)),z=q.y,r=.85,m=1.;
for(int i=0;i<5;i++){r=rad(a,z);m=(9.5-r*cos(a))/9.5;z=1.+(q.y-1.)*m;a=.5*a+.5*asin(clamp(q.x*m/r,-1.,1.));}
vec2 t=uv(a,z);float hw=smoothstep(0.,.05,1.49-abs(z));
float mk=texture(M,t).r;
r=rad(a,z)-.035*mk;float e=clamp((r-abs(q.x*m))/px*.7+.5,0.,1.)*clamp((1.49-abs(z))/px+.5,0.,1.);if(e<.004){o=vec4(0.);return;}
vec2 dx=vec2(dFdx(q.x)/max(.25,cos(a))/(2.*PI*r),0.),dy=vec2(0.,dFdy(q.y)/3.);
float w=degrees(a);vec3 c,G;
if(w<-22.){float k=clamp((w+62.)/40.,0.,1.);c=mix(textureGrad(A,t,dx,dy).rgb,textureGrad(B,t,dx,dy).rgb,k);G=mix(g[0],g[1],k);}
else if(w<22.){float k=(w+22.)/44.;c=mix(textureGrad(B,t,dx,dy).rgb,textureGrad(C,t,dx,dy).rgb,k);G=mix(g[1],g[2],k);}
else{float k=clamp((w-22.)/40.,0.,1.);c=mix(textureGrad(C,t,dx,dy).rgb,textureGrad(D,t,dx,dy).rgb,k);G=mix(g[2],g[3],k);}
if(mk>.02){vec3 x=textureGrad(X,t,dx,dy).rgb*G;x*=vec3(1.06,.86,.76);x*=.80+.5*dot(x,vec3(.36));x=min(x,vec3(.93));float n=dot(c,vec3(.33))-.42;float v=mk+n*.42;float k=smoothstep(.40,.52,v);
 float up=texture(M,t+vec2(0.,-.012)).r-mk,sd=texture(M,t+vec2(.006,0.)).r-texture(M,t-vec2(.006,0.)).r;
 vec3 y=x*(1.-clamp(-up*1.7,0.,.42))*(1.+.35*clamp(up,-.3,.6))*(1.-.45*clamp(sd,0.,1.));
 float rim=smoothstep(.26,.42,v)*(1.-k);c=mix(c*(1.-.42*rim),y,k);}
c=mix(c,c*c*(3.-2.*c),.45);c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,.90);c*=1.-.42*smoothstep(58.,90.,abs(w));c+=vec3(.20,.045,.01)*pow(abs(sin(a)),14.);
o=vec4(c*e,e);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n);'ABCDXRM'.split('').forEach((n,i)=>gl.uniform1i(U(n),i));const uR=U('rot'),uP=U('px'),uG=U('g');
const tex=(src,mip)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);return t};
/* the cuts live on the skin, so they turn with it */
const MW=1024,MH=512,mc=document.createElement('canvas');mc.width=MW;mc.height=MH;const mx=mc.getContext('2d');mx.fillRect(0,0,MW,MH);const mt=tex(mc,false);let dirty=true,dabs=[];
const dab=document.createElement('canvas');dab.width=dab.height=64;{const x=dab.getContext('2d'),g=x.createRadialGradient(32,32,8,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.6,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
const paint=(d,a)=>{mx.globalAlpha=a;for(const o of [0,-MW,MW]){const x=d.u*MW+o;if(x>-90&&x<MW+90)mx.drawImage(dab,x-d.w/2,d.v*MH-d.h/2,d.w,d.h)}};
const load=async k=>{const get=async(f)=>{const im=new Image();im.src='assets/'+f;await im.decode();return im};const im=await Promise.all([...'abcdx'].map(l=>get(`${k}-${l}.avif`)).concat(get(`${k}-r.webp`)));const T=[];for(let i=0;i<6;i++){T.push(tex(im[i],i<5));await new Promise(r=>setTimeout(r,12))}return T};
const set={},wait={};let cur=null;const S={rot:0,ready:k=>!!set[k],
load:k=>wait[k]||(wait[k]=load(k).then(t=>{set[k]=t})),use(k){cur=k;dabs=[];dirty=true},
size(s,d){const w=Math.round(2.2*s*d),h=Math.round(3.24*s*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);S.px=1/(s*d)},
/* phi: angle on screen, 0 facing us */
stamp(x,z,w,now){const r=.62+.2*(z+1.5)/3,phi=Math.asin(Math.max(-.95,Math.min(.95,x/r)));const u=((phi-Math.PI/2-S.rot)/(2*Math.PI)%1+1)%1,d={u,v:(1.5-z)/3,w:w/(2*Math.PI*r)*MW*1.22,h:17,t:now};dabs.push(d);paint(d,1);dirty=true},
/* it browns again */
heal(now,span){const n=dabs.length;if(!n)return;dabs=dabs.filter(d=>now-d.t<span);mx.globalAlpha=1;mx.fillStyle='#000';mx.fillRect(0,0,MW,MH);for(const d of dabs)paint(d,Math.min(1,2.2*(1-(now-d.t)/span)));dirty=true},
draw(){const T=set[cur];if(!T)return false;if(dirty){gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,mt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mc);dirty=false}
T.forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)});gl.uniform1f(uR,S.rot);gl.uniform1f(uP,S.px);gl.uniform3fv(uG,GAIN[cur].flat());gl.drawArrays(gl.TRIANGLES,0,3);return true}};
const GAIN={lamb:[[.99,.883,.6],[.98,1.0,1.05],[1.02,.969,.85],[1.25,1.2,1.15]],chicken:[[1.02,.99,.7],[.994,1.0,1.04],[1.006,.969,.918],[1.2,1.2,1.3]]};return S};
