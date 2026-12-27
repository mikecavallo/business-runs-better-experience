// The card strip: a bent sheet of plastic drawn live over a rendered wall. Lengths are inches on the wall.
(()=>{"use strict";
const D=22,L0=6.125,CW=3.375,TW=11/12,H=2.125,X0=-3.4,Y0=1.35,Z0=.75,S0=.3,HOOK=[1.9,-.75,.62],R=.42,YAW=.96;
const $=(s,r=document)=>r.querySelector(s),stage=$(".stage"),cv=$("canvas",stage),wall=$(".wall",stage),sheet=$(".words"),say=$(".say"),reduce=matchMedia("(prefers-reduced-motion: reduce)");
const mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
let W=0,Hh=0,S=50,ox=0,oy=0;
// the picture covers xl inches left and xr right of the middle, yu up and yd down
function place(){W=stage.clientWidth;Hh=stage.clientHeight;const big=innerWidth>1180,[xl,xr,yu,yd]=big?[13,8,6,6]:[6,5.6,4.4,4.6],l=big?sheet.getBoundingClientRect().right-stage.getBoundingClientRect().left:0,mid=(l+W)/2;
 S=Math.max(Math.min((W-l)/7.75,Hh/6.9),mid/(xl-.5),(W-mid)/(xr+.5),Hh/2/(yu-.35),Hh/2/(yd+.35));ox=mid+.5*S;oy=Hh/2-.35*S;wall.style.cssText=`width:${(xl+xr)*S}px;left:${ox-xl*S}px;top:${oy-yu*S}px`}
place();
function noGL(){const i=$('.still');i.src=innerWidth>1180?i.dataset.src:i.dataset.src.replace('.webp','-m.webp');document.documentElement.className='js flat';$('.desk').remove()}
const gl=cv.getContext("webgl2",{antialias:true,alpha:true,premultipliedAlpha:true});
if(!gl||/[?&]nogl/.test(location.search)){noGL();return}
const dbg=gl.getExtension("WEBGL_debug_renderer_info"),soft=dbg&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL));

// ---- card art, all drawn here; one color is made from the same art in the shader
const PX=soft?200:256,TWX=Math.round(L0*PX),THY=Math.round(H*PX);
const C={ink:"#0b2c5f",blue:"#0a86d8",sky:"#a9e0fb",sun:"#ffc21a",org:"#ff7a1c",red:"#e8303f",pink:"#ff7fa5",grn:"#17a566",lime:"#a6d534",cream:"#fff6de",wht:"#ffffff",vio:"#6a3fb5"};
function word(g,t,x,y,s,c,al="left",w=800){const m=g.getTransform(),q=m.transformPoint(new DOMPoint(x,y));g.save();g.resetTransform();g.fillStyle=c;g.font=`${w} ${s*m.a}px Besley,serif`;g.textAlign=al;g.textBaseline="alphabetic";g.fillText(t,q.x,q.y);g.restore()}
function bars(g,x,y,w,h){g.fillStyle="#fff";g.beginPath();g.roundRect(x,y,w,h,.03);g.fill();g.fillStyle="#111a2b";let p=x+.07,i=0;const e=x+w-.07,u=.0135;while(p<e){const a=u*(1+(i*7%3)),b=u*(1+(i*5+1)%3);if(p+a>e)break;g.fillRect(p,y+.05,a,h-.1);p+=a+b;i++}}
const page=(g,x,y,w,h,d,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+d*w*.45,y-h*.34,x+d*w,y-h*.12);g.lineTo(x+d*w,y+h*.62);g.quadraticCurveTo(x+d*w*.45,y+h*.4,x,y+h*.75);g.fill()};
const art=[
 g=>{ // sunrise out of an open book
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#1391e0");bg.addColorStop(1,"#bfeafd");g.fillStyle=bg;g.fillRect(0,0,L0,H);
  const cx=2.42,cy=1.5;for(let i=0;i<26;i++){const a=Math.PI+i*Math.PI/25;g.fillStyle=[C.sun,C.org,C.red,C.pink][i%4];g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+5*Math.cos(a-.062),cy+5*Math.sin(a-.062));g.lineTo(cx+5*Math.cos(a+.062),cy+5*Math.sin(a+.062));g.fill()}
  g.fillStyle=C.sun;g.beginPath();g.arc(cx,cy,.55,0,7);g.fill();g.fillStyle=C.cream;g.beginPath();g.arc(cx,cy,.43,0,7);g.fill();
  g.fillStyle=C.grn;g.beginPath();g.moveTo(0,H);g.lineTo(0,1.72);g.bezierCurveTo(1,1.42,2,1.95,3.2,1.72);g.bezierCurveTo(4.3,1.5,5.2,1.9,L0,1.6);g.lineTo(L0,H);g.fill();
  for(const d of[-1,1]){page(g,cx,1.44,.92,.62,d,C.ink);page(g,cx,1.38,.88,.6,d,d<0?"#fff":"#e9f3fb");g.strokeStyle="#9db6cf";g.lineWidth=.018;for(let k=0;k<4;k++){g.beginPath();g.moveTo(cx+d*.12,1.44+k*.085);g.quadraticCurveTo(cx+d*.42,1.31+k*.085,cx+d*.74,1.39+k*.085);g.stroke()}}
 },
 g=>{ // a shelf of spines
  g.fillStyle="#ffe9b8";g.fillRect(0,0,L0,H);const P=[C.red,C.blue,C.sun,C.grn,C.vio,C.org,C.ink,C.pink,C.lime,"#13b5b1"];let x=.02,i=0;
  while(x<L0){const w=.15+((i*37)%17)/80,h=1.2+((i*53)%23)/38,c=P[(i*7+((i/3)|0))%10],y=H-.16-h;g.fillStyle=c;g.fillRect(x,y,w-.012,h);g.fillStyle="rgba(255,255,255,.85)";
   if(i%3==0){g.fillRect(x,y+.16,w-.012,.05);g.fillRect(x,y+.25,w-.012,.025);g.fillRect(x,y+h-.24,w-.012,.05)}else if(i%3==1){g.beginPath();g.arc(x+w/2,y+.27,w*.24,0,7);g.fill();g.fillRect(x+w*.3,y+.5,w*.36,h*.36)}else{g.fillRect(x+w*.24,y+.16,w*.48,h*.42)}
   g.fillStyle="rgba(10,20,50,.16)";g.fillRect(x+w-.045,y,.033,h);x+=w;i++}
  g.fillStyle="#b86a2b";g.fillRect(0,H-.16,L0,.16);g.fillStyle="#8d4a18";g.fillRect(0,H-.16,L0,.03)
 },
 g=>{ // folded paper birds
  g.fillStyle="#0e9aa7";g.fillRect(0,0,L0,H);g.fillStyle="#17b3b8";for(let i=0;i<9;i++){g.beginPath();g.arc(i*.8-.1,H+.12,.62,0,7);g.fill()}g.fillStyle="#43cbc4";for(let i=0;i<9;i++){g.beginPath();g.arc(i*.8+.3,H+.34,.6,0,7);g.fill()}
  const bird=(x,y,s,a,c)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);const T=(p,f)=>{g.fillStyle=f;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fill()};T([[-.1,.05],[.35,-.75],[.42,.1]],c[1]);T([[-.62,-.18],[-.1,.05],[.42,.1],[.05,.3]],c[0]);T([[-.1,.05],[-.28,-.72],[.3,.09]],c[2]);T([[.42,.1],[.86,-.22],[.05,.3]],c[1]);T([[-.62,-.18],[-.86,-.06],[-.4,.02]],c[3]);g.restore()};
  bird(2.35,.95,.98,-.1,[C.sun,C.org,"#ffe07a",C.red]);bird(1.15,1.5,.5,.12,["#fff","#cfe9ee","#fff",C.sun]);bird(3.84,.86,.42,-.2,[C.pink,C.red,"#ffc0d2",C.sun]);bird(4.75,1.2,.42,.1,["#fff","#cfe9ee","#fff",C.org]);bird(5.68,.86,.42,-.1,[C.sun,C.org,"#ffe07a",C.red]);bird(3.05,1.72,.34,-.3,[C.pink,C.red,"#ffc0d2",C.sun])
 }],names=["Sunrise","Bookshelf","Paper birds"];
function paint(k){const c=document.createElement("canvas");c.width=TWX;c.height=THY;const g=c.getContext("2d");g.scale(PX,PX);art[k](g);
 // panel with the made-up library name, on card and tags
 g.fillStyle="#fff";g.beginPath();g.roundRect(.5,.2,1.6,.78,.07);g.fill();word(g,"Your",.62,.52,.3,C.ink);word(g,"Library",.62,.84,.3,C.blue);
 bars(g,.5,1.66,1.25,.33);
 for(let i=0;i<3;i++){const x=CW+i*TW;g.save();g.translate(x+TW/2,H-.1);g.fillStyle="#fff";g.beginPath();g.roundRect(-.37,-.52,.74,.52,.05);g.fill();word(g,"Your",0,-.335,.15,C.ink,"center");word(g,"Library",0,-.19,.15,C.blue,"center");g.restore();g.save();g.beginPath();g.rect(x+TW/2-.3,H-.26,.6,.13);g.clip();bars(g,x+TW/2-.32,H-.31,.64,.22);g.restore()}
 return c}

// ---- shaders
const BEAM=`uniform vec4 B;uniform vec2 J;uniform float cur;uniform mat4 M;uniform int mode;
float th(float s){float t=clamp((s-${S0})/max(.01,B.w-${S0}),0.,1.);return B.x*(2.*t-t*t)+J.x*smoothstep(-.10,.10,s-J.y);}
void pose(float s,float y,float o,out vec3 p,out vec3 n,out vec3 tx){ if(mode==0){vec2 q=vec2(${S0},0.);float h=(s-${S0})/14.;if(s<${S0})q=vec2(s,0.);else for(int i=0;i<14;i++){float a=th(${S0}+h*(float(i)+.5));q+=h*vec2(cos(a),sin(a));}
 float a=s<${S0}?0.:th(s),k=B.y*clamp((s-${S0})/${L0},0.,1.),c=cos(k),d=sin(k);vec3 nn=vec3(-sin(a),0.,cos(a));tx=vec3(cos(a),0.,sin(a));vec3 yy=vec3(0.,c,d);n=normalize(cross(tx,yy));p=vec3(${X0}+q.x,${Y0},${Z0}+q.y)+yy*y+n*o;}
 else{float zz=cur*(y*y);p=(M*vec4(s,y,zz+o,1.)).xyz;n=normalize(mat3(M)*vec3(0.,-2.*cur*y,1.));tx=mat3(M)*vec3(1.,0.,0.);}}`;
const PROJ=`uniform vec4 F;uniform vec2 G;vec4 proj(vec3 p,float b){float w=1.-p.z/${D}.;return vec4((2.*F.x/G.x-1.)*w+2.*F.z/G.x*p.x,(1.-2.*F.y/G.y)*w+2.*F.z/G.y*p.y,(-p.z/20.-b)*w,w);}`;
const ENV=`vec3 env(vec3 r,float k){float u=atan(r.x,r.z)+.30*r.y,v=asin(clamp(r.y,-1.,1.))-.12*r.x;
 vec3 c=mix(vec3(.60,.42,.24),vec3(.80,.86,.94),smoothstep(-.5,.45,v))*.62;c*=mix(.72,1.,smoothstep(-1.6,-.2,u));
 float a=smoothstep(-1.12-k,-1.12+k,u)-smoothstep(-.36-k,-.36+k,u),b=smoothstep(-.52-k,-.52+k,v)-smoothstep(.80-k,.80+k,v),m=1.-.85*(smoothstep(-.035-k*.6,0.,u+.74)-smoothstep(0.,.035+k*.6,u+.74)),t=1.-.85*(smoothstep(-.03-k*.6,0.,v-.2)-smoothstep(0.,.03+k*.6,v-.2));
 float s=u+1.5*r.y+.02;c+=vec3(.95,1.,1.05)*(smoothstep(-.10,-.02,s)-smoothstep(.03,.05,s)+.7*(smoothstep(.075,.09,s)-smoothstep(.10,.15,s)));return c+vec3(10.,10.6,11.4)*a*b*m*t;}`;
const HD="#version 300 es\nprecision highp float;precision highp int;";
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,HD+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);const u={};return{p,u:n=>u[n]??(u[n]=gl.getUniformLocation(p,n))}};
const piece=prog(BEAM+PROJ+`layout(location=0)in vec4 a;layout(location=1)in vec2 e;uniform vec2 c;out vec3 P,N;out vec2 q;out float sd;void main(){vec3 t;q=a.xy;float s=mode==0?a.x+c.x:a.x;pose(s,a.y,a.z,P,N,t);sd=a.w;if(a.w>1.5){vec3 y=cross(N,t);N=normalize(t*e.x+y*e.y);}else if(a.w>.5)N=-N;gl_Position=proj(P,0.);}`,
`in vec3 P,N;in vec2 q;in float sd;uniform vec2 c,hs;uniform float hole,ink,px,jl,jr,torn;uniform sampler2D T;out vec4 o;`+ENV+`
float rb(vec2 p,vec2 b,float r){p=abs(p)-b+r;return length(max(p,0.))+min(max(p.x,p.y),0.)-r;}
float dots(vec2 p,float a,float lv){float c=cos(a),s=sin(a);p=mat2(c,-s,s,c)*p*13.;vec2 f=fract(p)-.5;return smoothstep(-.09,.09,lv*.80-length(f));}
void main(){float d=rb(q,hs,.125);if(hole>.5)d=max(d,.095-length(q-vec2(0.,hs.y-.2)));float al=1.;vec3 V=normalize(vec3(0.,0.,${D}.)-P),n=normalize(N);
 vec3 base;if(sd>1.5)base=vec3(.90,.92,.93);else{al=clamp(.5-d/px,0.,1.);if(al<.01)discard;
  if(sd>.5)base=vec3(.93);else{vec2 st=vec2((q.x+c.x)/${L0},.5-q.y/${H});vec3 f=texture(T,st).rgb;float l=dot(f,vec3(.3,.59,.11));vec3 m=mix(vec3(.02,.17,.47),vec3(1.),pow(smoothstep(.02,1.,l),1.5));
   if(ink>=1.)f=f;else if(ink<=0.)f=m;else{vec2 g=vec2(q.x+c.x,q.y);float r=ink*2.1-(g.x/${L0})*.95-g.y*.06;f=vec3(mix(m.r,f.r,dots(g,.26,r)),mix(m.g,f.g,dots(g+.031,1.31,r-.10)),mix(m.b,f.b,dots(g+.017,.02,r-.20)));}
   base=pow(f,vec3(2.2));float e=min(jl>.5?q.x+hs.x:9.,jr>.5?hs.x-q.x:9.),k=step(.36,fract(q.y*7.5))*step(abs(q.y),hs.y-.10);
   if(torn>.5&&jl>.5&&q.x+hs.x<.022||torn<.5&&e<.020)base=mix(base,torn>.5?vec3(.75):vec3(.012,.010,.014),k*(1.-smoothstep(.013,.013+px,e)));base+=(1.-base)*.55*k*smoothstep(.018,.024,e)*(1.-smoothstep(.034,.044,e));}}
 float back=n.z<0.?1.:0.;vec3 Ls=normalize(vec3(-.55,.8,1.));float df=max(dot(n,Ls),0.);vec3 lit=vec3(1.22,1.15,1.02)*df*1.02+vec3(.36,.40,.46)*(.75+.25*n.y);
 float edge=sd<.5?smoothstep(.05,0.,-d)*.10:0.;vec3 col=base*lit*(1.-edge);
 vec3 r=reflect(-V,n);float fr=.042+.62*pow(1.-max(dot(n,V),0.),5.);if(sd<1.5)col+=env(r,.055)*fr*1.25;
 col=col/(1.+max(max(col.r,max(col.g,col.b))-1.,0.)*.55);col=pow(clamp(col,0.,1.),vec3(1./2.2));o=vec4(col*al,al);}`);
const shadow=prog(BEAM+PROJ+`layout(location=0)in vec4 a;uniform vec2 c,hs;out vec2 q;out float z;void main(){vec3 p,n,t;q=a.xy*(hs+.7);vec2 l=q;if(mode==0)pose(l.x+c.x,l.y,0.,p,n,t);else pose(l.x,l.y,0.,p,n,t);z=max(p.z,0.);p=vec3(p.x+.55*p.z,p.y-.8*p.z,.0);gl_Position=proj(p,-.02);}`,
`in vec2 q;in float z;uniform vec2 hs;uniform float str;out vec4 o;float rb(vec2 p,vec2 b,float r){p=abs(p)-b+r;return length(max(p,0.))+min(max(p.x,p.y),0.)-r;}void main(){float w=.035+.10*z,a=(1.-smoothstep(-w,w,rb(q,hs,.125)))*str/(1.+.10*max(z-1.4,0.));o=vec4(vec3(.20,.085,.02)*a,a);}`);
const metal=prog(PROJ+`layout(location=0)in vec4 a;uniform mat4 M;uniform float sh;out vec3 P,N;void main(){float u=a.x,v=a.y;vec3 d=vec3(cos(u),sin(u),0.),n=d*cos(v)+vec3(0.,0.,1.)*sin(v);vec3 p=d*(${R}+.034*cos(v))+vec3(0.,0.,.034*sin(v)+a.z);P=(M*vec4(p,1.)).xyz;N=mat3(M)*n;if(sh>.5)gl_Position=proj(vec3(P.x+.55*P.z,P.y-.8*P.z,0.),-.01);else gl_Position=proj(P,0.);}`,
`in vec3 P,N;uniform float sh;out vec4 o;`+ENV+`void main(){if(sh>.5){o=vec4(vec3(.20,.085,.02)*.34,.34);return;}vec3 V=normalize(vec3(0.,0.,${D}.)-P),n=normalize(N),r=reflect(-V,n);vec3 c=env(r,.16)*vec3(.92,.94,.97);c*=.55+.45*smoothstep(-1.,.4,r.y);c=c/(1.+.35*c);o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);}`);
const quad=prog(PROJ+`layout(location=0)in vec4 a;uniform float z;uniform vec4 u;out vec2 t;void main(){vec2 k=(a.xy*.5+.5);t=mix(u.xy,u.zw,vec2(k.x,1.-k.y));float w=1.-z/${D}.;vec2 p=vec2(-5.,2.6)+t*vec2(7.3,-3.7);gl_Position=proj(vec3(p*w,z),0.);}`,
`in vec2 t;uniform sampler2D T;out vec4 o;void main(){vec4 c=texture(T,t);if(c.a<.02)discard;o=c;}`);

// ---- meshes
function vao(d,n){const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,n*4,0);if(n>4){gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,n*4,16)}return{v,n:d.length/n}}
function slab(w,h,nx,hole){const d=[],T=.017,tri=(a,b,c,e)=>d.push(...a,...b,...c,...a,...c,...e),hw=w/2,hh=h/2;
 for(const[z,s]of[[-T,1],[T,0]])for(let i=0;i<nx;i++)for(let j=0;j<6;j++){const f=(a,b)=>[-hw+w*a/nx,-hh+h*b/6,z,s,0,0];tri(f(i,j),f(i+1,j),f(i+1,j+1),f(i,j+1))}
 const ln=(p,n)=>{for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],na=n[i],nb=n[(i+1)%p.length];const seg=Math.max(1,Math.round(Math.abs(b[0]-a[0])/(w/nx)));for(let k=0;k<seg;k++){const m=(t,z)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),z,2,mix(na[0],nb[0],t),mix(na[1],nb[1],t)];tri(m(k/seg,-T),m((k+1)/seg,-T),m((k+1)/seg,T),m(k/seg,T))}}};
 const p=[],n=[],r=.125;for(const[cx,cy,a0]of[[hw-r,hh-r,0],[-hw+r,hh-r,1],[-hw+r,-hh+r,2],[hw-r,-hh+r,3]])for(let i=0;i<=6;i++){const a=(a0+i/6)*Math.PI/2;p.push([cx+(r-.004)*Math.cos(a),cy+(r-.004)*Math.sin(a)]);n.push([Math.cos(a),Math.sin(a)])}ln(p,n);
 if(hole){const q=[],m=[];for(let i=0;i<20;i++){const a=i*Math.PI/10;q.push([.098*Math.cos(a),hh-.2+.098*Math.sin(a)]);m.push([-Math.cos(a),-Math.sin(a)])}ln(q,m)}return vao(d,6)}
const mCard=slab(CW,H,26,0),mTag=slab(TW,H,soft?10:16,1);
const mSh=(()=>{const d=[],f=(i,j)=>[-1+i/20,-1+j/3,0,0];for(let i=0;i<40;i++)for(let j=0;j<6;j++)d.push(...f(i,j),...f(i+1,j),...f(i+1,j+1),...f(i,j),...f(i+1,j+1),...f(i,j+1));return vao(d,4)})();
const mRing=(()=>{const d=[],n=56,m=8,f=(i,j,z)=>[i*2*Math.PI/n,j*2*Math.PI/m,z,0];for(const z of[-.03,.03])for(let i=0;i<n;i++)for(let j=0;j<m;j++)d.push(...f(i,j,z),...f(i+1,j,z),...f(i+1,j+1,z),...f(i,j,z),...f(i+1,j+1,z),...f(i,j+1,z));return vao(d,4)})();
const mQ=vao([-1,-1,0,0, 1,-1,0,0, 1,1,0,0, -1,-1,0,0, 1,1,0,0, -1,1,0,0],4);
const tex=(s,n)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,t);put(s,n);const a=gl.getExtension("EXT_texture_filter_anisotropic");if(a&&!soft)gl.texParameteri(gl.TEXTURE_2D,a.TEXTURE_MAX_ANISOTROPY_EXT,8);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
const TX=[];function use(k){gl.activeTexture(gl.TEXTURE0);if(!TX[k]){tex(paint(k),0);TX[k]=gl.getParameter(gl.TEXTURE_BINDING_2D)}gl.bindTexture(gl.TEXTURE_2D,TX[k])}
function put(s,n){gl.activeTexture(gl.TEXTURE0+n);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n==1);gl.texImage2D(gl.TEXTURE_2D,0,n==1?gl.RGBA:gl.RGB,n==1?gl.RGBA:gl.RGB,gl.UNSIGNED_BYTE,s);gl.generateMipmap(gl.TEXTURE_2D)}

// ---- state. tags[i]: 0 on the card, 1 flying, 2 hanging, 3 going back
const tags=[0,1,2].map(i=>({i,m:0,t:0,phi:0,om:0,yaw:0,yo:0,cur:0,M:null}));
const REST=.07;let b=REST,vb=0,aim=REST,tw=0,vt=0,ta=0,ring=0,vr=0,ink=1,inkTo=1,design=0,drag=null,auto=0,ready=false,raf=0,last=0;
const on=()=>tags.filter(t=>t.m==0).length,out=()=>tags.findLast(t=>t.m==0);
const X=window.X={get b(){return b},tags,get idle(){return ready&&!raf},on,gap:0};
const len=()=>CW+on()*TW,bend=()=>{const n=on(),w=b*.98,j=n?sm(.55,1.02,b)*.26:0;return[w,j,CW+(n-1)*TW]};
function beam(s){const[w,j,js]=bend(),l=len(),th=x=>{const t=cl((x-S0)/(l-S0));return w*(2*t-t*t)+j*sm(-.1,.1,x-js)};let x=S0,z=0;const n=30,h=(s-S0)/n;for(let i=0;i<n;i++){const a=th(S0+h*(i+.5));x+=h*Math.cos(a);z+=h*Math.sin(a)}return{x:X0+x,z:Z0+z,a:th(s),k:tw*cl((s-S0)/L0)}}
// column matrices
const rot=(x,y,z,p)=>{const[a,b1,c,d,e,f]=[Math.cos(x),Math.sin(x),Math.cos(y),Math.sin(y),Math.cos(z),Math.sin(z)];const m=[c*e,c*f,-d, b1*d*e-a*f,b1*d*f+a*e,b1*c, a*d*e+b1*f,a*d*f-b1*e,a*c];return[m[0],m[1],m[2],0,m[3],m[4],m[5],0,m[6],m[7],m[8],0,...p,1]};
const ringC=()=>[HOOK[0]+R*Math.sin(ring),HOOK[1]-R*Math.cos(ring),HOOK[2]];
const ringM=()=>rot(0,YAW,ring,ringC());
// where tag t hangs: its hole sits on the lowest part of the ring
function hang(t){const c=ringC(),k=[.0,-.24,.24][2-t.i],u=ring+k,x=c[0]+(R-.02)*Math.sin(u)*Math.cos(YAW),y=c[1]-(R-.02)*Math.cos(u)-.055,z=c[2]-Math.sin(u)*R*Math.sin(YAW)+.0;return{h:[x,y,z],phi:t.phi+[.02,-.19,.2][2-t.i],yaw:t.yaw}}
function rigid(h,rx,ry,rz){const m=rot(rx,ry,rz,[0,0,0]),l=H/2-.2;m[12]=h[0]-m[4]*l;m[13]=h[1]-m[5]*l;m[14]=h[2]-m[6]*l;return m}
function onCard(t){const p=beam(CW+(t.i+.5)*TW),l=H/2-.2;return{h:[p.x,Y0+Math.cos(p.k)*l,p.z+Math.sin(p.k)*l],rx:p.k,ry:-p.a,rz:0}}
const words=["All three tags are on the ring.","One tag left on the card.","Two tags left on the card.","The card and its three tags are in one piece."];
const home=()=>!tags.some(t=>t.m==3);let keep=0; // home: no tag is on its way back
function tell(){const s=$("#snap"),k=$("#back"),f=document.activeElement;say.textContent=home()?words[on()]:"Putting the tags back.";s.disabled=!on()||!home();k.disabled=!tags.some(t=>t.m==1||t.m==2);
 // keep the keyboard on a button that works
 if(f==s&&s.disabled&&!k.disabled)k.focus({preventScroll:true});else if(f==k&&k.disabled){if(s.disabled)keep=1;else s.focus({preventScroll:true})}else if(keep&&!s.disabled){keep=0;if(!f||f==document.body||f==k)s.focus({preventScroll:true})}}
function snap(){const t=out();if(!t||!home())return;$('.hint').classList.add('gone');t.from=onCard(t);t.m=1;t.t=0;t.cur=.16;t.vc=0;vb=-b*26-3;if(!drag)aim=REST;vt+=(t.i%2?1:-1)*2.2;auto=0;if(drag){drag.x0=drag.x;drag.y0=drag.y;drag.hold=.12}
 if(reduce.matches){t.m=2;t.phi=t.om=t.cur=0;b=REST;vb=tw=vt=0}tell();kick()}
function back(){const g=tags.filter(t=>t.m==1||t.m==2);if(!g.length)return;g.forEach((t,k)=>{const a=hang(t);if(reduce.matches){t.m=0;return}t.from=t.m==2?{h:a.h,rx:0,ry:a.yaw,rz:a.phi}:t.now||t.from;t.m=3;t.t=-k*.26;t.cur=0});aim=REST;auto=0;tell();kick()}
const near=(a,b1)=>Math.abs(a)<b1;
function step(dt){let mv=false;
 // the sheet: a stiff, lightly damped spring
 if(auto){auto+=dt;aim=1.12*sm(0,.42,auto);}
 const k=drag||auto?900:2600,d=drag||auto?46:15;vb+=(k*(aim-b)-d*vb)*dt;b+=vb*dt;b=cl(b,-.35,1.25);vt+=(900*(ta-tw)-16*vt)*dt;tw+=vt*dt;
 if(!near(vb,.004)||!near(b-aim,.0006)||!near(vt,.004)||!near(tw-ta,.0006))mv=true;else{b=aim;vb=0;tw=ta;vt=0}
 if(b>1&&on()&&aim>.9&&home())snap();
 vr+=(-34*ring-2.6*vr)*dt;ring+=vr*dt;if(!near(vr,.004)||!near(ring,.0005))mv=true;else ring=vr=0;
 for(const t of tags){if(t.m==1||t.m==3){mv=true;t.t+=dt;const T=t.m==1?.62:.66,u=cl(t.t/T),f=t.from,h=t.m==1?hang(t):onCard(t),e=t.m==1?u*u*(1.9-.9*u):sm(0,1,u),A=f.h,B=h.h,bulge=Math.sin(Math.PI*Math.min(1,u*1.02));
   const g=t.m==1?{rx:0,ry:h.yaw,rz:h.phi}:h,p=[mix(A[0],B[0],t.m==1?sm(0,1,u):e)+bulge*(t.m==1?1.05:.75)*(1+.35*(2-t.i)),mix(A[1],B[1],e)+(t.m==1?.35*Math.sin(Math.PI*Math.min(1,u*1.8)):0),mix(A[2],B[2],e)+bulge*1.1];
   t.now={h:p,rx:mix(f.rx,g.rx,e)+(t.m==1?.5*bulge:0),ry:mix(f.ry,g.ry,sm(0,1,u))+(t.m==1?-.5*bulge:0),rz:mix(f.rz,g.rz,e)-(t.m==1?.55:.25)*bulge};t.M=rigid(p,t.now.rx,t.now.ry,t.now.rz);
   t.vc=(t.vc||0)+(-9000*t.cur-34*(t.vc||0))*dt;t.cur+=t.vc*dt;
   if(u>=1){if(t.m==1){t.m=2;t.phi=0;t.om=-4.6;t.yaw=0;t.yo=5;vr-=1.5;for(const o of tags)if(o!=t&&o.m==2){o.om-=1.6+.4*o.i;o.yo+=1.5}}else{t.m=0;vb+=6.5;vt+=(t.i%2?1:-1)*1.4}t.cur=0;t.vc=0;tell()}}
  else if(t.m==2){t.om+=(-19*Math.sin(t.phi)-1.9*t.om-vr*2.2)*dt;t.phi+=t.om*dt;t.yo+=(-60*t.yaw-3.6*t.yo)*dt;t.yaw+=t.yo*dt;if(!near(t.om,.006)||!near(t.phi,.0008)||!near(t.yo,.006)||!near(t.yaw,.0008))mv=true;else t.om=t.phi=t.yo=t.yaw=0}}
 if(ink!=inkTo){mv=true;const q=dt/1.25;ink=ink<inkTo?Math.min(inkTo,ink+q):Math.max(inkTo,ink-q)}
 return mv||!!drag}
let ptex;
function draw(){if(!ready)return;const dpr=Math.min(devicePixelRatio||1,soft?1:2),w=Math.round(W*dpr),h=Math.round(Hh*dpr);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
 gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const[bw,bj,bs]=bend(),L=len();
 const com=p=>{gl.useProgram(p.p);gl.uniform4f(p.u("F"),ox,oy,S,0);gl.uniform2f(p.u("G"),W,Hh)},bm=p=>{gl.uniform4f(p.u("B"),bw,tw,0,L);gl.uniform2f(p.u("J"),bj,bs)};
 for(const t of tags)if(t.m==2){const a=hang(t);t.M=rigid(a.h,0,a.yaw,a.phi)}
 gl.enable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.blendEquation(gl.MAX);com(shadow);bm(shadow);gl.uniform1f(shadow.u("str"),.62);gl.bindVertexArray(mSh.v);
 gl.uniform1i(shadow.u("mode"),0);gl.uniform2f(shadow.u("c"),L/2,0);gl.uniform2f(shadow.u("hs"),L/2,H/2);gl.drawArrays(gl.TRIANGLES,0,mSh.n);
 gl.uniform1i(shadow.u("mode"),1);gl.uniform2f(shadow.u("hs"),TW/2,H/2);for(const t of tags)if(t.m){gl.uniform1f(shadow.u("cur"),0);gl.uniformMatrix4fv(shadow.u("M"),false,t.M);gl.drawArrays(gl.TRIANGLES,0,mSh.n)}
 com(metal);gl.uniformMatrix4fv(metal.u("M"),false,ringM());gl.uniform1f(metal.u("sh"),1);gl.bindVertexArray(mRing.v);gl.drawArrays(gl.TRIANGLES,0,mRing.n);
 gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.DEPTH_TEST);gl.uniform1f(metal.u("sh"),0);gl.drawArrays(gl.TRIANGLES,0,mRing.n);
 com(quad);gl.uniform1i(quad.u("T"),1);gl.bindVertexArray(mQ.v);gl.uniform1f(quad.u("z"),.93);gl.uniform4f(quad.u("u"),0,0,.30,1);gl.drawArrays(gl.TRIANGLES,0,6);gl.uniform1f(quad.u("z"),.86);gl.uniform4f(quad.u("u"),.85,.7,1,1);gl.drawArrays(gl.TRIANGLES,0,6);
 com(piece);bm(piece);gl.uniform1i(piece.u("T"),0);gl.uniform1f(piece.u("ink"),ink);gl.uniform1f(piece.u("px"),1.15/(S*dpr));
 const P=(m,c,hs,hole,mode,M,cur,jl,jr)=>{gl.uniform1f(piece.u("jl"),jl);gl.uniform1f(piece.u("jr"),jr);gl.uniform1f(piece.u("torn"),mode);gl.uniform2f(piece.u("c"),c,0);gl.uniform2f(piece.u("hs"),hs,H/2);gl.uniform1f(piece.u("hole"),hole);gl.uniform1i(piece.u("mode"),mode);if(M)gl.uniformMatrix4fv(piece.u("M"),false,M);gl.uniform1f(piece.u("cur"),cur||0);gl.bindVertexArray(m.v);gl.drawArrays(gl.TRIANGLES,0,m.n)};
 const order=tags.slice().sort((p,q)=>(p.m?p.M[14]:9)-(q.m?q.M[14]:9));const at_=i=>i<3&&!tags[i].m;P(mCard,CW/2,CW/2,0,0,null,0,0,at_(0)?1:0);for(const t of order)P(mTag,CW+(t.i+.5)*TW,TW/2,1,t.m?1:0,t.M,t.cur,1,!t.m&&at_(t.i+1)?1:0)}
function frame(now){raf=0;const gap=now-last;X.gap=Math.max(X.gap,last?gap:0);let dt=Math.min(.05,last?gap/1000:.016);last=now;const n=Math.max(1,Math.ceil(dt/.0025));let mv=false;for(let i=0;i<n;i++)mv=step(dt/n);draw();if(mv)raf=requestAnimationFrame(frame);else last=0}
function kick(){if(ready&&!raf){last=0;raf=requestAnimationFrame(frame)}}
X.kick=kick;X.set=o=>{if("b"in o){b=aim=o.b;vb=0}if("ink"in o)ink=inkTo=o.ink;draw()};

// ---- hands
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left-ox)/S,(oy-(e.clientY-r.top))/S]};
function hit(e){const[x,y]=at(e),k=1-Z0/D;for(const t of tags)if(t.m==2){const a=hang(t).h;if(Math.abs(x-a[0]-.05)<.62&&y<a[1]+.35&&y>a[1]-H)return t}
 const s=beam(len());return y*k>Y0-H/2-.35&&y*k<Y0+H/2+.45&&x>-3.3&&x<Math.max(s.x/(1-s.z/D),-1)+.5?"card":null}
cv.addEventListener("pointerdown",e=>{const h=hit(e);if(!h||e.button)return;drag={h,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,px:e.clientX,far:0,hold:0};try{cv.setPointerCapture(e.pointerId)}catch{}kick()});
cv.addEventListener("pointermove",e=>{if(!drag){cv.style.cursor=hit(e)?"grab":"";return}cv.style.cursor="grabbing";const d=drag;d.x=e.clientX;d.y=e.clientY;const dx=(d.x-d.x0)/S,dy=(d.y-d.y0)/S;d.far=Math.max(d.far,Math.hypot(d.x-d.x0,d.y-d.y0));
 if(d.h=="card"){aim=cl(REST+d.hold+Math.max(0,-dx)/1.75+Math.max(0,Math.abs(dy)-.1)*.22+Math.max(0,dx)*.12,0,1.14);ta=cl(-dy*.22,-.3,.3)}else{d.h.om+=(e.clientX-d.px)/S*9;d.h.yo+=(e.clientX-d.px)/S*6;vr+=(e.clientX-d.px)/S*2.4;d.px=e.clientX}kick()});
const up=e=>{if(!drag)return;const d=drag;drag=null;cv.style.cursor="";aim=REST;ta=0;if(e.type=="pointerup"&&d.far<7){if(d.h=="card")pull();else{d.h.om-=5;d.h.yo+=5;vr-=1}}kick()};
cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
function pull(){if(!on()||auto||!home())return;if(reduce.matches)return snap();auto=.0001;kick()}
$("#snap").addEventListener("click",pull);$("#back").addEventListener("click",back);
document.querySelectorAll("[name=art]").forEach((r,i)=>r.addEventListener("change",()=>{design=i;use(i);if(inkTo&&!reduce.matches){ink=0}say.textContent=names[i]+" design.";kick();draw()}));
document.querySelectorAll("[name=ink]").forEach(r=>r.addEventListener("change",()=>{inkTo=+r.value;if(reduce.matches)ink=inkTo;say.textContent=inkTo?"Printed in full color.":"Printed in one color.";kick();draw()}));
const re=()=>{place();draw()};new ResizeObserver(re).observe(stage);
cv.addEventListener("webglcontextlost",e=>{e.preventDefault();ready=false;if($(".desk"))noGL()});
const im=new Image();im.src="assets/clip.webp";
Promise.all([im.decode(),document.fonts.load("800 20px Besley")]).then(()=>{use(0);tex(im,1);ready=true;[1,2].forEach(k=>setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>{use(k);use(design)}),900*k));place();tell();draw();document.documentElement.classList.add("live");
 if(!reduce.matches){ink=0;kick();setTimeout(()=>{if(!drag&&!auto&&on()==3){vb=9;kick()}},1500)}}).catch(noGL);
})();
