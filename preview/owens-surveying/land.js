/* Owens Surveying concept: illustrated wooded ridge, scanned by a drone. Plain WebGL2, no libraries. */
(()=>{
const cv=document.getElementById('land'),hero=document.getElementById('hero');
const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
let off=false;
// where the crest sits, as a share of the height: never so high that treetops reach the words
const words=()=>Math.max(...[...hero.querySelectorAll('.say h1,.say p')].map(e=>e.getBoundingClientRect().bottom))-hero.getBoundingClientRect().top;
const crest=()=>{const H=hero.clientHeight;return Math.max(parseFloat(getComputedStyle(hero).getPropertyValue('--horizon'))||.45,Math.min(.72,words()/H+(innerWidth<innerHeight?.1:.155)))};
// no WebGL, or far too slow for it: a still picture, moved down so its treetops also clear the words
const place=()=>{const H=hero.clientHeight,w=hero.clientWidth,t=w<=700,k=Math.max(w/(t?860:1680),H/(t?1608:924)),top=t?0.405:0.401;hero.style.backgroundPosition=`50% ${Math.round(Math.max(0,words()+14-top*k*(t?1608:924)))}px`;hero.style.backgroundSize=`${Math.ceil(k*(t?860:1680))}px auto`};
const quit=()=>{off=true;hero.classList.remove('ready');hero.classList.add('still');place();addEventListener('resize',place);document.fonts?.ready.then(place)};if(!gl){quit();return}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();quit()});
const tall=innerWidth<innerHeight,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const small=Math.min(innerWidth,innerHeight)<600;
// ---------- numbers
let sd=7;const rnd=()=>((sd=Math.imul(sd^sd>>>15,2246822519)+0x9E3779B9|0)>>>0)/4294967296;
const hash=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const noise=(x,y)=>{const a=Math.floor(x),b=Math.floor(y);let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);
 return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v};
const fbm=(x,y,o)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*(noise(x,y)-.5);x=x*2.03+17.1;y=y*2.03+9.2;a*=.5}return s};
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
// ---------- the land: x -150..150, z -150 (crest) .. 50 (near)
const X0=-150,Z0=-150,WX=300,WZ=200;
const roadZ=x=>-76+Math.sin(x*.023+.9)*15+Math.sin(x*.055)*4;       // old road bed, winding across the slope
const WALL=[[-70,-132],[-50,-112],[-41,-90],[-44,-62],[-34,-44],[-36,-24],[-26,4]];        // stone wall
const WALL2=[[-50,-112],[-14,-118],[22,-109],[52,-120]];
const RUN=[x=>0,z=>-16+Math.sin(z*.07)*6+Math.sin(z*.19)*1.6,z=>62+Math.sin(z*.06+2)*7+Math.sin(z*.21)*1.4,z=>-96+Math.sin(z*.05+1)*8,z=>104+Math.sin(z*.08)*5];  // little runs, down the slope
const seg=(px,pz,L)=>{let m=1e9;for(let i=1;i<L.length;i++){const[a,b]=L[i-1],[c,d]=L[i],ex=c-a,ez=d-b,t=cl(((px-a)*ex+(pz-b)*ez)/(ex*ex+ez*ez)),q=Math.hypot(px-a-ex*t,pz-b-ez*t);if(q<m)m=q}return m};
const broad=(x,z)=>{
 const t=(50-z)/200;let h=4+t*46+10*Math.sin(t*3.1)*.5;
 h+=fbm(x*.011+3,z*.011+8,3)*34*ss(0,.25,t+.12);
 const dx=x-26-Math.sin(z*.03)*13;h-=11*Math.exp(-dx*dx/230)*ss(1.02,.5,t);           // a draw
 const d2=x+78+Math.sin(z*.04+1)*10;h-=8*Math.exp(-d2*d2/170)*ss(1.05,.45,t);
 h+=9*Math.exp(-Math.pow((x+20)/46,2))*ss(.55,1,t)+7*Math.exp(-Math.pow((x-92)/34,2))*ss(.5,1,t);
 return h};
const ground=(x,z)=>{
 let h=broad(x,z);const rz=roadZ(x),d=z-rz;
 const fl=broad(x,rz),w=1-ss(2.6,7.5,Math.abs(d));h=mix(h,fl-.5,w);                     // bench cut
 h-=.55*Math.exp(-Math.pow((Math.abs(d)-1.25)/.5,2));                                    // wheel ruts
 h+=fbm(x*.045,z*.045,3)*4.2*(1-w*.8)+fbm(x*.42+5,z*.42,3)*.42*(1-w*.5);
 for(let i=1;i<5;i++){const e=x-RUN[i](z);h-=(2.1*Math.exp(-e*e/5)+1.6*Math.exp(-e*e/60))*ss(-142,-112,z)*(1-w*.85)}
 {const e=x-26-Math.sin(z*.03)*13-Math.sin(z*.13)*3;h-=1.9*Math.exp(-e*e/4)*(1-w*.85)}
 const q=Math.min(seg(x,z,WALL),seg(x,z,WALL2)),gap=ss(3.2,5.2,Math.abs(d));
 h+=gap*(1.25+noise(x*1.3,z*1.3)*.6)*Math.exp(-Math.pow(q/.85,4));
 if(tall)return h;const a=Math.abs(x+6)-5,b=Math.abs(z+97)-4,c=Math.max(a,b);h+=1.15*Math.exp(-Math.pow(c/.8,2))-1.5*ss(0,-1,c); // cellar hole
 return h};
// bake
const NX=small?768:1152,NZ=small?512:768,H=new Float32Array(NX*NZ);
for(let j=0,k=0;j<NZ;j++)for(let i=0;i<NX;i++,k++)H[k]=ground(X0+WX*i/(NX-1),Z0+WZ*j/(NZ-1));
const hAt=(x,z)=>{const u=cl((x-X0)/WX,0,.9999)*(NX-1),v=cl((z-Z0)/WZ,0,.9999)*(NZ-1),a=u|0,b=v|0,f=u-a,g=v-b,k=b*NX+a;return(H[k]*(1-f)+H[k+1]*f)*(1-g)+(H[k+NX]*(1-f)+H[k+NX+1]*f)*g};
const blur=(A,r)=>{const B=new Float32Array(A.length),C=new Float32Array(A.length);
 for(let j=0;j<NZ;j++){let s=0;const o=j*NX;for(let i=-r;i<=r;i++)s+=A[o+cl(i,0,NX-1)];for(let i=0;i<NX;i++){B[o+i]=s/(2*r+1);s+=A[o+Math.min(NX-1,i+r+1)]-A[o+Math.max(0,i-r)]}}
 for(let i=0;i<NX;i++){let s=0;for(let j=-r;j<=r;j++)s+=B[cl(j,0,NZ-1)*NX+i];for(let j=0;j<NZ;j++){C[j*NX+i]=s/(2*r+1);s+=B[Math.min(NZ-1,j+r+1)*NX+i]-B[Math.max(0,j-r)*NX+i]}}return C};
const R=small?8:12,BL=blur(blur(H,R),R),NT=new Uint8Array(NX*NZ*4),px=WX/(NX-1),pz=WZ/(NZ-1);
for(let j=0,k=0;j<NZ;j++)for(let i=0;i<NX;i++,k++){
 const gx=(H[k+(i<NX-1?1:0)]-H[k-(i?1:0)])/(2*px),gz=(H[k+(j<NZ-1?NX:0)]-H[k-(j?NX:0)])/(2*pz),l=Math.hypot(gx,gz,1);
 const x=X0+px*i,z=Z0+pz*j;
 NT[k*4]=(-gx/l*.5+.5)*255;NT[k*4+1]=(-gz/l*.5+.5)*255;NT[k*4+2]=cl((H[k]-BL[k])*.16+.5)*255;
 const rd=1-ss(1.9,3.1,Math.abs(z-roadZ(x))),wl=(1-ss(.8,1.7,Math.min(seg(x,z,WALL),seg(x,z,WALL2))))*ss(3.2,5,Math.abs(z-roadZ(x)));
 NT[k*4+3]=Math.max(rd*.45,wl)*255}
// ---------- matrices
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
const nrm=v=>{const l=Math.hypot(...v);return v.map(a=>a/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub=(a,b)=>a.map((v,i)=>v-b[i]);
let cam={};
// ---------- shaders
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const q=gl.getActiveUniform(p,i).name;u[q]=gl.getUniformLocation(p,q)}return{p,u}};
const COMMON=`
const vec3 SUN=normalize(vec3(-.62,.50,-.46));
vec3 ramp(float t){t=clamp(t,0.,1.);
 vec3 a=vec3(.06,.20,.42),b=vec3(.16,.50,.82),c=vec3(.42,.76,.93),d=vec3(1.,.84,.48),e=vec3(1.,.42,.26);
 return t<.25?mix(a,b,t*4.):t<.5?mix(b,c,t*4.-1.):t<.75?mix(c,d,t*4.-2.):mix(d,e,t*4.-3.);}
vec3 haze(vec3 c,float d){return mix(c,vec3(.47,.52,.62),smoothstep(150.,420.,d)*.62);}
`;
const MUV=`vec2 muv(vec2 p){return vec2((p.x+150.)/300.,(p.y+150.)/200.);}`;
const Pg=prog(`layout(location=0)in vec3 p;uniform mat4 vp;out vec3 w;void main(){w=p;gl_Position=vp*vec4(p,1.);}`,
`in vec3 w;out vec4 o;uniform sampler2D nt,mk;uniform vec3 eye;uniform float feat,cont;${COMMON}${MUV}
float h1(vec2 p){uint q=uint(int(p.x)+4096)*2654435769u^uint(int(p.y)+4096)*1597334677u;q^=q>>16;q*=73244475u;q^=q>>15;return float(q&65535u)/65535.;}
void main(){vec2 uv=muv(w.xz);vec4 n4=texture(nt,uv);vec2 g=n4.xy*2.-1.;vec3 n=vec3(g.x,sqrt(max(.05,1.-dot(g,g))),g.y);
 float m=texture(mk,uv).r,d=distance(w,eye);
 vec3 litter=mix(vec3(.075,.068,.040),vec3(.17,.115,.055),h1(floor(w.xz*2.)))*(.6+.7*max(dot(n,SUN),0.));
 litter=mix(litter,vec3(.018,.050,.098)*(.55+.9*n.y),smoothstep(.05,.3,m));
 vec3 nn=normalize(vec3(n.x*1.6,n.y,n.z*1.6));float s=dot(nn,SUN),s2=dot(nn,normalize(vec3(.35,.5,-.75)));
 float sh=clamp(s*.92+.20+s2*.16,0.,1.);float op=(n4.z-.5)*2.;
 vec3 lo=vec3(.060,.135,.250),mi=vec3(.52,.50,.53),hi=vec3(1.,.90,.70);
 vec3 rel=sh<.5?mix(lo,mi,sh*2.):mix(mi,hi,sh*2.-1.);
 rel*=clamp(1.+op*1.35,.45,1.35);rel=mix(rel,rel*ramp((w.y-4.)/62.)*1.7,.16);
 rel=mix(rel,rel*vec3(1.12,.74,.50)+vec3(.20,.07,.01),n4.w*feat);
 float e=w.y/3.;float l=abs(fract(e-.5)-.5)/fwidth(e),maj=step(abs(fract(floor(e+.5)/5.+.001)),.1);
 rel=mix(rel,vec3(.03,.10,.20),(1.-smoothstep(.5,1.4,l))*cont*mix(.34,.72,maj));
 vec3 c=mix(litter,rel,smoothstep(.42,.80,m));
 o=vec4(pow(haze(c,d),vec3(.90)),1.);}`);
const Pt=prog(`layout(location=0)in vec2 q;layout(location=1)in vec3 p;layout(location=2)in vec3 n;layout(location=3)in vec4 c;layout(location=4)in vec3 s;
uniform mat4 vp;uniform vec3 eye,R,U;uniform sampler2D mk;uniform float t,big;out vec2 uv;out vec3 col;out float a,al,d;${COMMON}${MUV}
void main(){float sd=s.y,m=textureLod(mk,muv(p.xz),0.).r;
 a=smoothstep(.02+.06*sd,.14+.10*sd,m);float b=smoothstep(.56+.20*sd,.76+.22*sd,m);al=1.-b;
 vec3 w=p;w.x+=sin(t*1.1+p.x*.09+p.z*.05)*.10*(1.-a)*c.a;w+=n*a*.35;w.y+=b*b*9.;
 d=distance(w,eye);float fl=a*(1.-smoothstep(.16,.27,m));
 float sz=mix(s.x,s.x*.86,a);float an=sd*6.283;mat2 r=mat2(cos(an),sin(an),-sin(an),cos(an));vec2 k=r*q*sz*.5*big;
 vec3 v=normalize(eye-w);
 float lit=clamp(dot(n,SUN)*.62+.38,0.,1.),sky=.5+.5*n.y,rim=pow(clamp(1.-dot(n,v),0.,1.),2.)*clamp(dot(-v,SUN)*.6+.6,0.,1.);
 vec3 leaf=c.rgb*(vec3(1.55,1.28,.86)*lit*lit*1.35+vec3(.26,.36,.50)*sky*.62)*mix(.20,1.,c.a)+c.rgb*vec3(1.5,1.,.45)*rim*.55*c.a;
 vec3 pt=ramp((s.z-.20)*1.62);pt=pt*1.05+vec3(1.,.8,.5)*fl*.45;
 col=mix(haze(leaf,d),pt,a);uv=q*.5+.5;
 gl_Position=vp*vec4(w+R*k.x+U*k.y,1.);if(al<.01)gl_Position=vec4(2.,2.,2.,1.);}`,
`in vec2 uv;in vec3 col;in float a,al,d;out vec4 o;uniform sampler2D lf;
void main(){vec4 x=texture(lf,uv,-.35*a);float k=mix(x.a,x.b*1.25,a)*mix(1.,al,step(.5,a));float e=max(fwidth(k),.001);k=clamp((k-.42+.05*a)/e+.5+.05*a,0.,1.);if(k<.05)discard;
 o=vec4(pow(col*mix(.55+.75*x.r,1.,a),vec3(.90)),k);}`);
const Pk=prog(`layout(location=0)in vec2 q;layout(location=1)in vec4 p;layout(location=2)in vec2 k;uniform mat4 vp;uniform vec3 R,eye;uniform sampler2D mk;out vec3 c;${COMMON}${MUV}
void main(){float m=textureLod(mk,muv(p.xz),0.).r,g=1.-smoothstep(.02,.16,m);vec3 w=vec3(p.x,p.y+(q.y*.5+.5)*p.w,p.z)+R*q.x*k.x*g*mix(1.,.6,q.y*.5+.5);c=haze(mix(vec3(.30,.235,.17),vec3(.10,.085,.07),q.x*.5+.5)*k.y,distance(w,eye));gl_Position=g<.02?vec4(2.,2.,2.,1.):vp*vec4(w,1.);}`,
`in vec3 c;out vec4 o;void main(){o=vec4(pow(c,vec3(.9)),1.);}`);
const Ps=prog(`out vec2 u;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);u=p;gl_Position=vec4(p,.99999,1.);}`,
`in vec2 u;out vec4 o;uniform float hy,asp,px;
float h(float n){uint q=uint(int(n)+4096)*2654435769u;q^=q>>16;q*=73244475u;q^=q>>15;return float(q&65535u)/65535.;}float n1(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
float rg(float x,float s){return n1(x*1.1+s)*.55+n1(x*2.7+s*3.)*.27+n1(x*6.3+s)*.11+n1(x*15.+s)*.045+n1(x*40.+s)*.018;}
void main(){float y=u.y-hy,x=u.x*asp;float k=clamp(y/(1.-hy),0.,1.);
 vec3 c=mix(vec3(1.,.855,.55),vec3(1.,.69,.43),smoothstep(0.,.42,k));c=mix(c,vec3(.985,.505,.375),smoothstep(.34,1.,k));
 c+=vec3(.10,.10,.05)*exp(-pow((x+.55)/.8,2.)-k*k*14.);
 vec3 L[4];L[0]=vec3(.62,.64,.72);L[1]=vec3(.43,.56,.72);L[2]=vec3(.37,.54,.71);L[3]=vec3(.13,.29,.46);
 for(int i=0;i<4;i++){float f=float(i);float r=(.335-.075*f)*1.05*(.45+.95*rg(x*(.62+.20*f)+2.3+f*5.3,f*7.+1.))*(1.-hy)*1.25;
  float e=smoothstep(-px,px,r-y);vec3 q=mix(L[i],vec3(.93,.74,.60),clamp(.52-.10*f-(max(y,0.)/(abs(r)+.001))*.62,0.,1.)*mix(.75,.35,step(y,0.)));c=mix(c,q,e);}
 o=vec4(c,1.);}`);
const Pl=prog(`layout(location=0)in vec3 p;layout(location=1)in vec4 c;uniform mat4 vp,md;out vec4 v;out vec3 w;void main(){v=c;vec4 q=md*vec4(p,1.);w=q.xyz;gl_Position=vp*q;}`,
`in vec4 v;in vec3 w;out vec4 o;uniform float lit,cut;uniform vec3 eye;${COMMON}void main(){vec3 c=v.rgb;if(lit>.5){vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(dot(n,eye-w)<0.)n=-n;c*=.55+.85*max(dot(n,SUN),0.)+.35*n.y;}else if(v.a>1.5){if(v.a-2.>cut)discard;o=vec4(c,1.);return;}o=vec4(c,lit>.5?min(v.a,1.):v.a);}`);
// ---------- textures
const tex=(u,w,h,i,f,d,lin,mip)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,i,w,h,0,f,gl.UNSIGNED_BYTE,d);
 for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);if(mip)gl.generateMipmap(gl.TEXTURE_2D);return t};
tex(0,NX,NZ,gl.RGBA8,gl.RGBA,NT,1,1);
const MX=150,MZ=100,M=new Float32Array(MX*MZ),T=new Float32Array(MX*MZ),MB=new Uint8Array(MX*MZ);tex(1,MX,MZ,gl.R8,gl.RED,MB);
{const S=128,D=new Uint8Array(S*S*4),A=new Float32Array(S*S),L=new Float32Array(S*S),B=new Float32Array(S*S);
 for(let n=0;n<84;n++){const r=Math.sqrt(rnd())*55,a=rnd()*6.283,cx=64+r*Math.cos(a),cy=64+r*Math.sin(a),an=rnd()*6.283,lx=6.5+rnd()*5,ly=3+rnd()*2.4,sh=.25+rnd()*.75,co=Math.cos(an),si=Math.sin(an);
  for(let y=Math.max(0,cy-18|0);y<Math.min(S,cy+18);y++)for(let x=Math.max(0,cx-18|0);x<Math.min(S,cx+18);x++){const dx=x-cx,dy=y-cy,u=(dx*co+dy*si)/lx,v=(-dx*si+dy*co)/ly,q=u*u+v*v;if(q<1){A[y*S+x]=Math.max(A[y*S+x],cl((1-q)*3));L[y*S+x]=sh*(.8+.2*v)}}}
 for(let n=0;n<9;n++){const a=n*2.4,r=12+n*5.2,cx=64+r*Math.cos(a),cy=64+r*Math.sin(a);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const q=Math.hypot(x-cx,y-cy);B[y*S+x]=Math.max(B[y*S+x],cl((8.6-q)/3))}}
 for(let i=0;i<S*S;i++){D[i*4]=L[i]*255;D[i*4+1]=0;D[i*4+2]=B[i]*255;D[i*4+3]=A[i]*255}tex(2,S,S,gl.RGBA8,gl.RGBA,D,1,1)}
// ---------- geometry
const vao=(list,idx)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);for(const[loc,n,data,st,off,div,type,nm]of list){let b=data;if(!(data instanceof WebGLBuffer)){b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)}else gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,type||gl.FLOAT,!!nm,st||0,off||0);if(div)gl.vertexAttribDivisor(loc,div)}
 if(idx){const b=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW)}gl.bindVertexArray(null);return v};
const GX=small?300:480,GZ=small?200:320,gp=new Float32Array((GX+1)*(GZ+1)*3),gi=new Uint32Array(GX*GZ*6);
for(let j=0,k=0;j<=GZ;j++)for(let i=0;i<=GX;i++){const x=X0+WX*i/GX,z=Z0+WZ*j/GZ;gp[k++]=x;gp[k++]=hAt(x,z);gp[k++]=z}
for(let j=0,k=0;j<GZ;j++)for(let i=0;i<GX;i++){const a=j*(GX+1)+i,b=a+GX+1;gi[k++]=a;gi[k++]=b;gi[k++]=a+1;gi[k++]=a+1;gi[k++]=b;gi[k++]=b+1}
const Vg=vao([[0,3,gp]],gi);
// trees: every leaf clump is also a LiDAR return
const trees=[];{const st=small?6.6:6.2;for(let z=Z0+1;z<48;z+=st*.87)for(let x=X0+3,o=0;x<X0+WX-2;x+=st,o++){const X=x+(rnd()-.5)*st*.9+((z*7|0)%2)*st*.5,Z=z+(rnd()-.5)*st*.8;
  if(Math.abs(X)>34+(112-Z)*.56)continue;trees.push([X,Z])}}
const PAL=[[.17,.27,.085],[.21,.31,.10],[.14,.235,.085],[.26,.33,.10],[.19,.26,.07]],WARM=[[.62,.40,.07],[.60,.25,.06],[.50,.37,.08],[.47,.155,.05]];
const TR=[];for(const[x,z]of trees){const con=rnd()<.13+.2*ss(.45,.7,noise(x*.03+9,z*.03)),w=noise(x*.035+70,z*.035+3),warm=!con&&rnd()<.05+.42*ss(.5,.78,w);
  const c=con?[.085,.165,.095]:warm?WARM[rnd()*4|0]:PAL[rnd()*5|0],v=.82+rnd()*.36;TR.push({x,z,g:hAt(x,z),con,h:con?13+rnd()*8:10+rnd()*6.5,r:con?3.1+rnd()*1.1:3.5+rnd()*1.9,c:c.map(q=>q*v)})}
const per=small?52:96,NP=TR.length*per,F=new Float32Array(NP*9),C8=new Uint8Array(NP*4);let n=0;
for(const[ti,t]of TR.entries()){const lobes=[];if(!t.con){lobes.push([0,t.h*.70,0,t.r*.82]);const k=5+(rnd()*3|0),a0=rnd()*6;for(let i=0;i<k;i++){const a=a0+i/k*6.283+rnd()*.5,rr=t.r*(.42+rnd()*.25);lobes.push([Math.cos(a)*rr,t.h*(.50+rnd()*.24),Math.sin(a)*rr,t.r*(.42+rnd()*.2)])}}
 for(let i=0;i<per;i++,n++){let x,y,z,nx,ny,nz,ao,s;
  if(t.con){const f=Math.pow((i+rnd())/per,.72),a=i*2.4+rnd(),tier=.86+.14*Math.cos(f*22),rr=t.r*f*tier*(.72+.28*rnd());x=Math.cos(a)*rr;z=Math.sin(a)*rr;y=t.h*(1-f*.86)+.2;nx=Math.cos(a)*.8;nz=Math.sin(a)*.8;ny=.55;ao=.35+.65*(1-f*.8)*(.5+.5*rr/(t.r*f+.01));s=.95+f*1.55}
  else{const L=lobes[rnd()*rnd()*1.3*lobes.length%lobes.length|0]||lobes[0];let u=rnd()*1.55-.55;const a=rnd()*6.283,q=Math.sqrt(Math.max(0,1-u*u));nx=Math.cos(a)*q;nz=Math.sin(a)*q;ny=u;const rr=L[3]*(.80+.25*rnd());x=L[0]+nx*rr;y=L[1]+ny*rr*.86;z=L[2]+nz*rr;
   const ox=x/t.r,oz=z/t.r,oy=(y-t.h*.5)/(t.h*.5);ao=cl(.10+.95*oy+.10*rnd());nx=nx*.62+ox*.45;nz=nz*.62+oz*.45;ny=ny*.62+.42;const l=Math.hypot(nx,ny,nz);nx/=l;ny/=l;nz/=l;s=1.35+rnd()*1.05}
  const q=i*TR.length+ti,o=q*9;F[o]=t.x+x;F[o+1]=t.g+y;F[o+2]=t.z+z;F[o+3]=nx;F[o+4]=ny;F[o+5]=nz;F[o+6]=s*(small?1.28:1.04);F[o+7]=rnd();F[o+8]=cl(y/17);const v=.86+rnd()*.28;for(let k=0;k<3;k++)C8[q*4+k]=cl(t.c[k]*v)*255;C8[q*4+3]=ao*255}}
const fb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,fb);gl.bufferData(gl.ARRAY_BUFFER,F,gl.STATIC_DRAW);
const Vt=vao([[0,2,new Float32Array([-1,-1,1,-1,-1,1,1,1])],[1,3,fb,36,0,1],[2,3,fb,36,12,1],[4,3,fb,36,24,1],[3,4,C8,0,0,1,gl.UNSIGNED_BYTE,true]]);
const KF=new Float32Array(TR.length*6);TR.forEach((t,i)=>KF.set([t.x,t.g-.4,t.z,t.h*.62,.20+t.h*.012,.75+rnd()*.5],i*6));const kb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,kb);gl.bufferData(gl.ARRAY_BUFFER,KF,gl.STATIC_DRAW);
const Vk=vao([[0,2,new Float32Array([-1,-1,1,-1,-1,1,1,1])],[1,4,kb,24,0,1],[2,2,kb,24,16,1]]);
// drone, drawn after the one in their photo: dark four-arm body, yellow scanner slung below
const dv=[];const box=(x,y,z,a,b,c,col,ry=0)=>{const P=[];for(let i=0;i<8;i++){let X=(i&1?a:-a),Y=(i&2?b:-b),Z=(i&4?c:-c);const r=X*Math.cos(ry)-Z*Math.sin(ry),q=X*Math.sin(ry)+Z*Math.cos(ry);P.push([x+r,y+Y,z+q])}for(const f of[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]])for(const i of[0,1,2,0,2,3])dv.push(...P[f[i]],...col)};
const disk=(x,y,z,r,y2,col,k=14)=>{for(let i=0;i<k;i++){const a=i/k*6.283,b=(i+1)/k*6.283;dv.push(x,y2??y,z,...col,x+Math.cos(a)*r,y,z+Math.sin(a)*r,...col,x+Math.cos(b)*r,y,z+Math.sin(b)*r,...col)}};
{const K=[.24,.25,.29,1],G=[.36,.38,.43,1],Y=[1.25,.95,.34,1];box(0,0,0,1.15,.48,1.7,K);box(0,.52,-.15,.82,.16,1.15,G);box(0,.1,-1.75,.5,.3,.25,G);
 for(const a of[.72,-.72,Math.PI-.72,Math.PI+.72]){const x=Math.sin(a),z=Math.cos(a);box(x*2.5,.16,z*2.5,.17,.15,1.75,K,-a);box(x*4.15,.35,z*4.15,.36,.42,.36,G)}
 for(const s of[-1,1]){box(s*1.35,-1.25,0,.09,1.0,.09,K);box(s*1.35,-2.2,0,.11,.11,1.5,K)}box(0,-.95,.1,.55,.5,.55,G);box(0,-1.5,.1,.62,.28,.62,Y)}
const nBody=dv.length/7;for(const a of[.72,-.72,Math.PI-.72,Math.PI+.72])disk(Math.sin(a)*4.15,.86,Math.cos(a)*4.15,2.35,null,[.96,.97,1,.34],26);const nAll=dv.length/7;
const Vd=vao([[0,3,new Float32Array(dv),28,0],[1,4,new Float32Array(dv),28,12]]);
// property line (an example, drawn for this page): one even width on screen
const Pe=prog(`layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec3 k;uniform mat4 vp;uniform vec3 px;out float t;void main(){t=k.z;vec4 A=vp*vec4(a,1.),B=vp*vec4(b,1.);vec2 d=normalize((B.xy/B.w-A.xy/A.w)*px.xy),n=vec2(-d.y,d.x);vec4 P=k.y<.5?A:B;P.xy+=(n*k.x+d*(k.y*2.-1.)*.5)*px.z/px.xy*P.w;P.z-=.0016*P.w;gl_Position=P;}`,
`in float t;out vec4 o;uniform float cut;void main(){if(t>cut)discard;o=vec4(1.,.43,.27,1.);}`);
const PIN=tall?[[-30,-126],[33,-134],[36,-92],[13,innerHeight<720?-84:-70],[-20,innerHeight<720?-80:-68]]:[[-78,-124],[58,-134],[84,-86],[34,-60],[-52,-62]];
document.querySelectorAll('.tag').forEach(e=>{const d=e.dataset;if(d.pin!=null)d.at=PIN[d.pin];else if(d.road){const x=tall?(innerHeight<720?-43:-38):+d.road;d.at=[x,roadZ(x)]}else if(tall&&d.tall)d.at=d.tall});
const lv=[],pinAt=[];{const Ls=PIN.map((p,i)=>{const q=PIN[(i+1)%5];return Math.hypot(q[0]-p[0],q[1]-p[1])}),S=Ls.reduce((a,b)=>a+b);let tot=0;
 PIN.forEach((p,i)=>{const q=PIN[(i+1)%5],L=Ls[i],k=L/2.5|0,at=t=>{const x=mix(p[0],q[0],t),z=mix(p[1],q[1],t);return[x,hAt(x,z)+.6,z]};pinAt.push([0,0,0,tot/S]);
  for(let j=0;j<k;j++){const A=at(j/k),B=at((j+1)/k),u=(tot+L*j/k)/S*.999,v=(tot+L*(j+1)/k)/S*.999,V=(s,e)=>lv.push(...A,...B,s,e,e?v:u);V(-1,0);V(1,0);V(-1,1);V(-1,1);V(1,0);V(1,1)}tot+=L})}
const nLine=lv.length/9,lf=new Float32Array(lv),Vl=vao([[0,3,lf,36,0],[1,3,lf,36,12],[2,3,lf,36,24]]);
const fanB=gl.createBuffer(),Vf=vao([[0,3,fanB,28,0],[1,4,fanB,28,12]]);
// ---------- view
let W,Hh,sc=1,dens=1,asp,rows,top_=1;
function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,small?2:1.75)*sc;W=cv.width=Math.round(r.width*d);Hh=cv.height=Math.round(r.height*d);asp=r.width/r.height;gl.viewport(0,0,W,Hh);
 const hz=crest();top_=1-2*(words()+10)/hero.clientHeight;
 const fov=asp>1?.60:asp>.52?.80:.86,f=1/Math.tan(fov/2),E=asp>1?[0,98,112]:[0,112,128],tg=asp>1?[0,30,-62]:[0,26,-66];
 const z=nrm(sub(E,tg)),x=nrm(crs([0,1,0],z)),y=crs(z,x),V=new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,E),-dot(y,E),-dot(z,E),1]);
 const nr=8,fr=900;const mk=o=>{const P=new Float32Array([f/asp,0,0,0,0,f,0,0,0,-o,(fr+nr)/(nr-fr),-1,0,0,2*fr*nr/(nr-fr),0]);return mul(P,V)};
 let vp=mk(0);const cy=pr(vp,[0,hAt(0,-149)+10,-149])[1],want=1-2*hz;const o=want-cy;vp=mk(o);
 cam={E,x,y,z,f,o,vp,hy:want-.10*(asp>1?1:.8)};
 let near=36;for(let Z=-120;Z<36;Z+=3)if(pr(cam.vp,[0,hAt(0,Z),Z])[1]<-1){near=Z;break}cam.near=near;const nR=Math.max(4,Math.ceil((near+136)/27)+1);rows=Array.from({length:nR},(_,i)=>{const Z=mix(-137,Math.min(near+4,34),i/(nR-1));return[Z,Math.min(138,.5*span(Z)+6)]})}
const pr=(m,p)=>{const w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w,(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w]};
const span=Z=>{const y=hAt(0,Z),a=pr(cam.vp,[0,y,Z])[0],b=pr(cam.vp,[10,y,Z])[0];return 20/(b-a)};
function pick(nx,ny){const d=nrm([0,1,2].map(i=>cam.x[i]*nx*asp/cam.f+cam.y[i]*(ny-cam.o*0-cam.o)/cam.f-cam.z[i]));let p=null;for(let s=60;s<460;s+=1.5){const q=[cam.E[0]+d[0]*s,cam.E[1]+d[1]*s,cam.E[2]+d[2]*s];if(q[2]<-146||q[1]<hAt(q[0],q[2])+5){p=q;break}}
 return p?[cl(p[0],-140,140),cl(p[2],-142,40)]:null}
// ---------- flight
let wide=true;
const D={x:-70,z:-40,y:60,vx:0,vz:0,tx:-70,tz:-40,hd:1.57,sw:0,bx:0,bz:0},keys={};let pass=null,done=0,lineT=0,contT=0,featT=0,cover=0,clock=0,touched=false;
const RW=21;
function stamp(x,z){const a=Math.max(0,(x-RW*1.95-X0)/WX*MX|0),b=Math.min(MX-1,(x+RW*1.95-X0)/WX*MX|0),c=Math.max(0,(z-RW*1.95-Z0)/WZ*MZ|0),e=Math.min(MZ-1,(z+RW*1.95-Z0)/WZ*MZ|0);
 for(let j=c;j<=e;j++)for(let i=a;i<=b;i++){const X=X0+(i+.5)*WX/MX,Z=Z0+(j+.5)*WZ/MZ,d=Math.hypot(X-x,(Z-z)*.95)+(noise(X*.16,Z*.16)-.5)*6,v=1-ss(RW*.62,RW*1.72,d);if(v>T[j*MX+i])T[j*MX+i]=v}}
let inV=null;function region(){inV=[];for(let j=0;j<MZ;j++)for(let i=0;i<MX;i++){const X=X0+(i+.5)*WX/MX,Z=Z0+(j+.5)*WZ/MZ;if(Z>28||Z<-145)continue;const q=pr(cam.vp,[X,hAt(X,Z),Z]);if(Math.abs(q[0])<.96&&q[1]>-.9)inV.push(j*MX+i)}}
function step(dt){clock+=dt;
 if(pass){pass.s+=dt*pass.v;let s=pass.s,ok=false;for(const g of pass.g){if(s<g.L){const t=s/g.L;D.tx=mix(g.a[0],g.b[0],t);D.tz=mix(g.a[1],g.b[1],t);ok=true;break}s-=g.L}if(!ok){pass.end?.();pass=null;ui()}}
 const kx=(keys.ArrowRight|0)-(keys.ArrowLeft|0),kz=(keys.ArrowDown|0)-(keys.ArrowUp|0);if(kx||kz){D.tx=cl(D.tx+kx*dt*62,-Math.min(138,.5*span(D.tz)),Math.min(138,.5*span(D.tz)));D.tz=cl(D.tz+kz*dt*62,-142,36)}
 const k=pass?60:26,c=pass?14:9.5,ax=(D.tx-D.x)*k-D.vx*c,az=(D.tz-D.z)*k-D.vz*c;D.vx+=ax*dt;D.vz+=az*dt;const sp=Math.hypot(D.vx,D.vz),mx=pass?400:150;if(sp>mx){D.vx*=mx/sp;D.vz*=mx/sp}
 const ox=D.x,oz=D.z;D.x+=D.vx*dt;D.z+=D.vz*dt;const gy=hAt(D.x,D.z)+36;D.y+=(gy-D.y)*Math.min(1,dt*4);
 if(sp>6){let a=Math.atan2(D.vx,D.vz)-D.hd;a=Math.atan2(Math.sin(a),Math.cos(a));D.hd+=a*Math.min(1,dt*5)}
 D.bx+=(D.vx-D.bx)*Math.min(1,dt*5);D.bz+=(D.vz-D.bz)*Math.min(1,dt*5);
 const L=Math.hypot(D.x-ox,D.z-oz),N=Math.max(1,L/5|0);for(let i=1;i<=N;i++)stamp(mix(ox,D.x,i/N),mix(oz,D.z,i/N));
 let mov=false;for(let i=0;i<M.length;i++){if(M[i]<T[i]){M[i]=Math.min(T[i],M[i]+dt*(M[i]<.4?.42:.36));mov=true}else if(M[i]>T[i]){M[i]=Math.max(T[i],M[i]-dt*.8);mov=true}MB[i]=M[i]*255}
 let s=0;for(const i of inV)s+=M[i]>.7&&T[i]>.7;cover=s/inV.length;if(cover>.86&&!done&&!pass){done=1;ui();finish()}
 const g=done?1:0;featT+=((cover>.05?1:0)-featT)*Math.min(1,dt*1.2);contT+=(g-contT)*Math.min(1,dt*.9);lineT=cl(lineT+(done&&!pass?dt*.42:-dt*2));
 return mov}
function finish(){for(const i of inV)T[i]=1;for(let i=0;i<T.length;i++)T[i]=1}
function fly(){if(done){T.fill(0);done=0;pass=null;touched=true;D.tx=-span(-40)*.3;D.tz=-40;ui();wake();return}if(pass){return}
 const pts=[[D.x,D.z]];rows.slice().reverse().forEach(([Z,h],i)=>{const s=i%2?1:-1;pts.push([s*h,Z],[-s*h,Z])});path(pts,small?78:118,()=>{done=1;finish();D.tx=span(-118)*(wide?.09:.28);D.tz=-118});wake()}
function path(pts,v,end){const g=[];for(let i=1;i<pts.length;i++)g.push({a:pts[i-1],b:pts[i],L:Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])+.01});pass={g,s:0,v,end};ui()}
// ---------- draw
const tags=[...document.querySelectorAll('.tag')].map(e=>({e,p:e.dataset.at.split(',').map(Number)}));
const act=(P,u)=>{gl.useProgram(P.p);for(const k in u){const l=P.u[k],v=u[k];if(l==null)continue;if(typeof v=='number')k=='nt'||k=='mk'||k=='lf'?gl.uniform1i(l,v):gl.uniform1f(l,v);else v.length==16?gl.uniformMatrix4fv(l,false,v):gl.uniform3fv(l,v)}};
const I4=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const under=y=>{const m=cam.vp,A=m[5],B=m[1]*D.x+m[9]*D.z+m[13],C=m[7],E=m[3]*D.x+m[11]*D.z+m[15];return(A*y+B)/(C*y+E)>top_?(top_*E-B)/(A-top_*C):y};
function draw(){gl.activeTexture(gl.TEXTURE1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,MX,MZ,gl.RED,gl.UNSIGNED_BYTE,MB);
 gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);act(Ps,{hy:cam.hy,asp:Math.max(asp,.9),px:2/Hh});gl.bindVertexArray(Vg);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.DEPTH_TEST);act(Pg,{vp:cam.vp,eye:cam.E,nt:0,mk:1,feat:featT,cont:contT});gl.drawElements(gl.TRIANGLES,gi.length,gl.UNSIGNED_INT,0);
 act(Pk,{vp:cam.vp,eye:cam.E,R:cam.x,mk:1});gl.bindVertexArray(Vk);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,TR.length);
 gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);act(Pt,{vp:cam.vp,eye:cam.E,R:cam.x,U:cam.y,mk:1,lf:2,t:still?0:clock,big:1+(1-dens)*.55});gl.bindVertexArray(Vt);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,Math.round(per*dens)*TR.length);gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
 if(lineT>0){act(Pe,{vp:cam.vp,px:[W/2,Hh/2,W/cv.clientWidth*1.7],cut:lineT});gl.bindVertexArray(Vl);gl.drawArrays(gl.TRIANGLES,0,nLine)}
 // drone
 const s=asp>1?2.5:2.3,bob=still?0:Math.sin(clock*1.7)*.5,y=under(D.y+bob+4)-4,c=Math.cos(D.hd),q=Math.sin(D.hd),f=cl((D.bx*q+D.bz*c)*.0042,-.42,.42),l=cl((D.bx*c-D.bz*q)*.0042,-.42,.42);
 const Ry=new Float32Array([c,0,-q,0,0,1,0,0,q,0,c,0,0,0,0,1]),Rx=new Float32Array([1,0,0,0,0,Math.cos(f),Math.sin(f),0,0,-Math.sin(f),Math.cos(f),0,0,0,0,1]),Rz=new Float32Array([Math.cos(l),-Math.sin(l),0,0,Math.sin(l),Math.cos(l),0,0,0,0,1,0,0,0,0,1]);
 const md=mul(mul(mul(new Float32Array([s,0,0,0,0,s,0,0,0,0,s,0,D.x,y,D.z,1]),Ry),Rx),Rz);
 // scan line across the flight path
 const px=Math.cos(D.hd),pzz=-Math.sin(D.hd),N=36,V=[],hit=[];for(let i=0;i<=N;i++){const t=(i/N-.5)*2*RW*1.05,x=D.x+px*t,z=D.z+pzz*t,j=cl((z-Z0)/WZ*MZ|0,0,MZ-1)*MX+cl((x-X0)/WX*MX|0,0,MX-1);hit.push([x,hAt(x,z)+mix(13,.8,ss(.25,.8,M[j])),z])}
 const o=[D.x,y-3,D.z],sw=still?.5:(clock*.9)%1;for(let i=0;i<N;i++){const e=Math.exp(-Math.pow(((i/N)-sw)*9,2)),a=.22+.5*e;V.push(...o,1,.82,.5,a*1.5,...hit[i],1,.6,.32,a*.55,...hit[i+1],1,.6,.32,a*.55);
  const w=.55+.55*e,A=hit[i],B=hit[i+1],r=(P,k)=>[P[0],P[1]+k*w,P[2]+k*w*.3],K=[1,.90,.66,.95];V.push(...r(A,-1),...K,...r(A,1),...K,...r(B,-1),...K,...r(B,-1),...K,...r(A,1),...K,...r(B,1),...K)}
 if(!(done&&!pass)){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.depthMask(false);gl.disable(gl.DEPTH_TEST);gl.bindBuffer(gl.ARRAY_BUFFER,fanB);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.DYNAMIC_DRAW);act(Pl,{vp:cam.vp,md:I4,lit:0,cut:0});gl.bindVertexArray(Vf);gl.drawArrays(gl.TRIANGLES,0,V.length/7);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND)}
 act(Pl,{vp:cam.vp,md,lit:1,cut:0,eye:cam.E});gl.bindVertexArray(Vd);gl.drawArrays(gl.TRIANGLES,0,nBody);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,nBody,nAll-nBody);gl.depthMask(true);gl.disable(gl.BLEND);gl.bindVertexArray(null);
 const r=[cv.clientWidth,cv.clientHeight];for(const t of tags){const[x,z]=t.p,k=t.e.dataset.pin;let on;if(k!=null)on=lineT>pinAt[k][3]+.005;else on=M[((z-Z0)/WZ*MZ|0)*MX+((x-X0)/WX*MX|0)]>.9;
  const[a,b]=pr(cam.vp,[x,hAt(x,z)+1,z]),X=(a*.5+.5)*r[0];on=on&&X>6&&X<r[0]-6;t.e.classList.toggle('on',on);t.e.style.transform=`translate(${X.toFixed(1)}px,${((.5-b*.5)*r[1]).toFixed(1)}px)`}}
// ---------- loop and controls
const btn=document.getElementById('fly'),lab=btn.querySelector('span'),live=document.getElementById('live');let state='';
function ui(){const s=done?'done':pass&&!pass.intro?'flying':'idle';if(s==state)return;state=s;hero.dataset.state=s;lab.textContent=s=='done'?'Grow the trees back':s=='flying'?'Scanning the ridge':'Fly the whole ridge';btn.setAttribute('aria-disabled',s=='flying');
 if(touched||s!='idle')live.textContent=s=='done'?'The trees are gone. Bare ground shows an old road, a stone wall and an example property line.':s=='flying'?'The drone is scanning the ridge.':'The trees are back.'}
let raf=0,last=0,vis=true,slow=0,cnt=0,crawl=0,late=0,seen=0;
const wake=()=>{if(!raf&&vis&&!off){last=0;raf=requestAnimationFrame(tick)}};
function tick(t){raf=0;let dt=last?Math.min(.4,(t-last)/1000):.016;if(last&&!window.__still&&++seen>3){const f=t-last;cnt++;slow+=f;late+=f>30;if(cnt>=40||slow>900&&cnt>2){const ms=slow/cnt;if(ms>30&&late>cnt*.6){if(sc>.5)sc=Math.max(.5,sc*(ms>90?.6:.82));else if(dens>.5)dens=Math.max(.5,dens-.25);else if(ms>220&&++crawl>1)return quit();size()}else crawl=0;cnt=slow=late=0}}last=t;if(window.__still)return;
 let m=false;do{m=step(Math.min(dt,.05))||m;dt-=.05}while(dt>.001);draw();if(!still||m||pass||Object.values(keys).some(Boolean)||Math.hypot(D.tx-D.x,D.tz-D.z)>.2||(done&&lineT<1))raf=vis?requestAnimationFrame(tick):0}
const aim=e=>{const r=cv.getBoundingClientRect(),p=pick((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);if(!p||(pass&&!pass.intro))return;touched=true;pass=null;D.tx=p[0];D.tz=p[1];hero.classList.add('flown');wake()};
let tx0=0,ty0=0,side=false;cv.addEventListener('pointerdown',e=>{tx0=e.clientX;ty0=e.clientY;side=false});
cv.addEventListener('pointermove',e=>{if(e.pointerType=='mouse')return aim(e);if(!side&&Math.abs(e.clientX-tx0)>8&&Math.abs(e.clientX-tx0)>Math.abs(e.clientY-ty0))side=true;if(side)aim(e)});
cv.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse')aim(e)});cv.addEventListener('click',aim);
cv.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow')){e.preventDefault();if(pass&&!pass.intro)return;pass=null;touched=true;keys[e.key]=1;hero.classList.add('flown');wake()}});
addEventListener('keyup',e=>{keys[e.key]=0});cv.addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
btn.addEventListener('click',()=>{if(pass&&pass.intro)pass=null;touched=true;fly()});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)wake();else{cancelAnimationFrame(raf);raf=0}}).observe(cv);
let rw=0;addEventListener('resize',()=>{if(innerWidth==rw&&matchMedia('(pointer:coarse)').matches)return;rw=innerWidth;size();region();wake()});rw=innerWidth;
size();region();wide=asp>1;document.fonts?.ready.then(()=>{if(!off){size();region();wake()}});
// opening: one sweep, so the first look already shows trees, points and ground
const a=span(-80)*.5,I=wide?[[-a*1.05,-60],[-a*.5,-88],[a*.17,-84]]:[[-a*1.3,-52],[-a*.4,-84],[a*.3,-88]];D.x=D.tx=I[0][0];D.z=D.tz=I[0][1];D.y=hAt(D.x,D.z)+36;
if(still){for(let i=1;i<I.length;i++)for(let k=0;k<=20;k++)stamp(mix(I[i-1][0],I[i][0],k/20),mix(I[i-1][1],I[i][1],k/20));for(let i=0;i<M.length;i++)M[i]=T[i];D.x=D.tx=I[2][0];D.z=D.tz=I[2][1];D.y=hAt(D.x,D.z)+36;featT=1}
else{path(I,wide?46:30);pass.intro=true;state=''}
ui();step(.001);draw();hero.classList.add('ready');wake();
window.__land={D,step:(n,dt=1/30)=>{for(let i=0;i<n;i++)step(dt);draw()},fly,get s(){return{dens,cover,done,lineT,NP,trees:TR.length,sc,W,Hh,pass:!!pass}}};
})();
