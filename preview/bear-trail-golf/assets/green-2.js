/* A drawn putting green: sky, pines, pond, turf, flag and ball. */
(()=>{
const hero=document.querySelector('.hero'),cv=document.querySelector('#green'),still=matchMedia('(prefers-reduced-motion:reduce)');
/* drawn off screen, then copied to the page: without graphics acceleration Chrome drops parts of a 3D canvas when the page scrolls */
const off=document.createElement('canvas'),gl=off.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl){hero.classList.add('flat');return}
const out=cv.getContext('2d',{alpha:false});
const COMMON=`#version 300 es
precision highp float;
uniform vec3 sun,ro;uniform float T,el;
vec3 sunC(){float k=smoothstep(.02,.55,el);return mix(vec3(1.62,.98,.50),vec3(1.75,1.62,1.36),k);}
vec3 amb(){float k=smoothstep(.02,.5,el);return mix(vec3(.20,.27,.42),vec3(.42,.55,.72),k);}
vec3 tone(vec3 c){c*=.60;c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.10);return pow(clamp((c*(2.4*c+.04))/(c*(2.2*c+.62)+.13),0.,1.),vec3(.4545));}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float edge(vec2 p){vec2 q=(p-vec2(.15,-2.75))/vec2(2.7,3.35);float a=atan(q.y,q.x);return length(q)-1.-.07*sin(a*3.+.6)-.04*sin(a*5.+2.);}
`;
const VS0=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p;gl_Position=vec4(p,.9999,1);}`;
const BG=COMMON+`in vec2 v;out vec4 o;uniform mat3 cam;uniform vec2 fv,cup;uniform vec3 ball;uniform float br,cr,pull,sinkt;uniform vec2 aim;uniform sampler2D trees;
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 sky(vec3 d){float k=smoothstep(.02,.55,el),y=max(d.y,0.);
 vec3 zen=mix(vec3(.045,.17,.46),vec3(.10,.34,.86),k),hor=mix(vec3(1.45,.66,.26),vec3(.80,1.02,1.20),k);
 float sd=max(dot(d,sun),0.);vec3 c=mix(hor,zen,1.-exp(-y*4.6));
 c=mix(c,mix(vec3(.62,.40,.44),vec3(.66,.90,1.15),k),exp(-y*7.)*(1.-pow(sd,3.))*.7);
 c+=sunC()*(pow(sd,1600.)*9.+pow(sd,110.)*.55+pow(sd,12.)*.16);
 vec2 q=d.xz/(y+.11);float n=fbm(q*vec2(.62,1.25)+vec2(T*.006,3.));float m=smoothstep(.50,.76,n)*smoothstep(.015,.14,y);
 float l=smoothstep(.50,.72,fbm(q*vec2(.62,1.25)+vec2(T*.006,3.)+sun.xz*.14));
 vec3 cl=mix(sunC()*.92+amb()*.35,amb()*.95+sunC()*.10,l);
 return mix(c,cl,m*.88);}
vec4 tr(vec3 d){float az=atan(d.x,-d.z),e=d.y/length(d.xz);return texture(trees,vec2(az/2.4+.5,clamp(e/.17,0.,1.)));}
vec3 far(vec3 d){vec3 c=sky(d);if(d.y>-.002){vec4 t=tr(vec3(d.x,max(d.y,.0005),d.z));float sd=pow(max(dot(normalize(vec3(d.x,0,d.z)),normalize(vec3(sun.x,0,sun.z))),0.),14.);
 vec3 tc=t.rgb*(amb()*.75+sunC()*.34)+sunC()*sd*.05*(1.-smoothstep(.02,.6,el));c=mix(c,tc,t.a);}return c;}
void main(){vec3 d=normalize(cam*vec3(v*fv,-1.));vec3 c;
 float tg=-ro.y/d.y;vec2 g=ro.xz+d.xz*tg;bool on=d.y<0.&&edge(g)<.34&&tg<30.;
 if(!on){if(d.y>=0.)c=far(d);else{float t=(-1.5-ro.y)/d.y;vec2 p=ro.xz+d.xz*t;
  float bank=p.y+17.+2.5*sin(p.x*.16+1.)+1.2*sin(p.x*.43),shore=-p.y-58.-7.*sin(p.x*.05+2.);
  float w=smoothstep(0.,.8,-bank)*smoothstep(0.,1.5,-shore);
  float s=.5+.5*sin(p.x*.5+p.y*.2);vec3 gr=mix(vec3(.10,.21,.045),vec3(.17,.30,.06),ns(p*.35)*.6+s*.3);
  float bk=pow(max(dot(normalize(vec3(d.x,0,d.z)),normalize(vec3(sun.x,.0,sun.z))),0.),4.);
  gr*=amb()*.8+sunC()*(.62+.8*bk*(1.-smoothstep(.1,.6,el)));gr=mix(gr,sky(vec3(d.x,.03,d.z)),clamp(t/900.,0.,.22));
  vec3 n=normalize(vec3((ns(p*vec2(.35,1.1)+vec2(0,T*.5))-.5)*.014,1.,(ns(p*vec2(.4,1.3)-vec2(0,T*.45))-.5)*.03));vec3 r=reflect(d,n);r.y=abs(r.y);
  vec3 wa=far(normalize(r))*mix(vec3(.62,.70,.74),vec3(1),pow(1.-abs(d.y),6.))+sunC()*pow(max(dot(normalize(r),sun),0.),240.)*1.6;
  c=mix(gr,wa,w);c=mix(c,vec3(.05,.07,.03),smoothstep(.0,.35,-bank)*smoothstep(-.9,-.35,bank)*.55);}
 }else{float e=edge(g);float fw=clamp(tg*.55,0.,1.);
  float st=smoothstep(-.12,.12,sin((g.x*.94+g.y*.34)*5.2));vec3 a=mix(vec3(.135,.315,.05),vec3(.215,.42,.075),st);
  float f1=ns(g*vec2(210.,70.)),f2=ns(g*vec2(60.,24.)+4.),f3=ns(g*2.2);
  a*=.70+.62*mix(f1,.5,smoothstep(2.,5.5,tg))+.18*(f2-.5)+.22*(f3-.5);
  a=mix(a,vec3(.09,.19,.035)*(.6+.7*f1),smoothstep(-.03,.03,e));
  vec2 sx=normalize(sun.xz);float sh=1.;
  vec3 bc=ball-vec3(g.x,0,g.y);float al=dot(bc,sun);float bd=length(bc-sun*al);sh*=1.-.86*(al>0.?smoothstep(br*1.12,br*.72,bd):0.)*(1.-sinkt);
  float ao=length(g-ball.xz)/br;sh*=1.-.5*smoothstep(1.35,.1,ao)*(1.-sinkt);
  float L=1.15*length(sun.xz)/sun.y;vec2 rel=g-cup;float u=clamp(dot(rel,-sx),0.,L);float pd=length(rel+sx*u);sh*=1.-.6*smoothstep(.016+.012*u,.004,pd)*step(cr*.9,u);
  float fu=dot(rel,-sx)/L;float side=dot(rel,vec2(-sx.y,sx.x));sh*=1.-.5*smoothstep(.70,.74,fu)*smoothstep(1.,.96,fu)*smoothstep(-.03,.03,side*sign(sx.y))*smoothstep(.40,.34,abs(side))*smoothstep(.5,1.2,L);
  float cs=smoothstep(.44,.62,ns(g*.5+vec2(T*.03,1.7)));
  float bk=pow(max(dot(normalize(vec3(d.x,0,d.z)),vec3(sx.x,0,sx.y)),0.),3.);float low=1.-smoothstep(.08,.6,el);
  c=a*(amb()*1.05+sunC()*sh*(.70+.45*cs)*(.95+1.15*bk*low));c+=sunC()*bk*low*.03*sh*(.4+f1);
  float cd=length(g-cup);if(cd<cr*1.16){float z=(g.y-cup.y)/cr;vec3 hole=mix(vec3(.012),vec3(.55,.53,.48)*(amb()+sunC()*.3),smoothstep(-.15,-.8,z)*.75);c=mix(hole,c,smoothstep(cr*.94,cr*1.02,cd));c=mix(c,vec3(.02,.05,.01),smoothstep(cr*1.14,cr*1.02,cd)*smoothstep(cr*.98,cr*1.02,cd)*.6);}
  if(pull>.02){vec2 r=g-ball.xz;float along=dot(r,aim),off=abs(dot(r,vec2(-aim.y,aim.x)));float len=pull*4.6;
   float dash=smoothstep(.42,.5,abs(fract(along*5.-T*1.6)-.5)+.17);float m=dash*smoothstep(.017,.010,off/(.7+.18*tg))*step(br*1.6,along)*smoothstep(len,len-.3,along);c=mix(c,vec3(1.35),m*.92);}
 }
 o=vec4(tone(c),1);}`;
const BV=COMMON+`in vec2 q;in vec4 a;in vec3 b;uniform mat4 vp;uniform float gust;out vec3 col;
void main(){float k=q.y,h=a.z,w=b.x;vec2 dir=vec2(cos(a.w),sin(a.w));float sway=(sin(T*1.5+a.x*1.7+a.y*1.1)*.5+sin(T*2.7+a.x*4.1)*.22)*(.16+gust*.4)+b.y;
 vec3 p=vec3(a.x,-.01,a.y);p.y+=h*k*(1.-.22*k);p.xz+=vec2(1.,.35)*sway*h*k*k+dir*h*.34*k*k;vec3 dc=normalize(vec3(ro.x-a.x,0,ro.z-a.y));p+=vec3(-dc.z,0,dc.x)*q.x*w*(1.-k*.92);
 vec3 vd=normalize(p-ro);float bk=pow(max(dot(vd,sun),0.),5.);float low=1.-smoothstep(.08,.7,el);
 vec3 c=mix(vec3(.035,.09,.016),mix(vec3(.19,.36,.055),vec3(.40,.42,.11),b.z),smoothstep(0.,.9,k));
 col=c*(amb()*1.05+sunC()*(.62+.4*k)*(1.+bk*low*2.6*k));gl_Position=vp*vec4(p,1);}`;
const BF=COMMON+`in vec3 col;out vec4 o;void main(){o=vec4(tone(col),1);}`;
const FV=COMMON+`in vec3 p;in vec2 t;uniform mat4 vp;uniform vec2 cup;uniform float gust;out vec2 uv;out float sd;
void main(){uv=t;sd=1.;vec3 q=p;if(t.x>=0.){float x=t.x,A=(.045+.05*gust)*x;float ph=x*7.-T*(4.2+gust*4.);q.z+=sin(ph)*A;q.y+=-.07*x*x*(1.-gust)+cos(ph*.8)*A*.35;sd=.80+.34*cos(ph)*x;}gl_Position=vp*vec4(q+vec3(cup.x,0,cup.y),1);}`;
const FF=COMMON+`in vec2 uv;in float sd;out vec4 o;uniform sampler2D logo;void main(){vec3 L=amb()*.9+sunC()*.62;vec3 c;if(uv.x<0.)c=vec3(.93,.92,.86)*(uv.y>.0?1.:.9)*mix(.6,1.1,-uv.x-1.);else c=pow(texture(logo,uv).rgb,vec3(2.2))*sd;o=vec4(tone(c*L),1);}`;
const LV=COMMON+`in vec2 p;uniform mat4 vp;uniform vec3 ball;uniform float br;uniform mat3 cam;out vec3 w;void main(){w=ball+(cam*vec3(p*br*1.3,0.));vec3 f=normalize(ro-ball)*br;gl_Position=vp*vec4(w+f*0.,1);}`;
const LF=COMMON+`in vec3 w;out vec4 o;uniform mat4 vp;uniform vec3 ball;uniform float br,sinkt;uniform mat3 rot;
float dim(vec3 q){float s=.215,la=asin(clamp(q.y,-1.,1.)),r=floor(la/s+.5),lc=r*s,n=max(1.,floor(6.2832*cos(lc)/s)),lo=atan(q.z,q.x)+r*1.7;float c=(floor(lo/6.2832*n+.5))*6.2832/n;vec2 e=vec2((lo-c)*cos(lc),la-lc);return length(e)/s;}
void main(){vec3 d=normalize(w-ro),oc=ro-ball;float b=dot(oc,d),c=dot(oc,oc)-br*br,h=b*b-c;if(h<0.)discard;float t=-b-sqrt(h);vec3 p=ro+d*t,n=(p-ball)/br;if(p.y<.0&&sinkt<.01)discard;
 vec3 q=rot*n;float m=dim(q);vec3 nn=n;float dep=smoothstep(.46,.30,m);vec3 up=abs(q.y)<.9?vec3(0,1,0):vec3(1,0,0);
 float e=.02;vec3 tx=normalize(cross(up,q)),ty=cross(q,tx);float gx=smoothstep(.46,.26,dim(normalize(q+tx*e)))-smoothstep(.46,.26,m),gy=smoothstep(.46,.26,dim(normalize(q+ty*e)))-smoothstep(.46,.26,m);
 nn=normalize(n+transpose(rot)*(tx*gx+ty*gy)*.55);
 float nl=dot(nn,sun),wr=clamp(nl*.8+.22,0.,1.);vec3 a=vec3(1.0,.99,.95)*(1.-.13*dep);
 float band=smoothstep(.075,.055,abs(q.x))*step(.25,q.y);a=mix(a,vec3(.09,.17,.40),band);
 vec3 L=amb()*(1.15+.45*n.y)+mix(vec3(.62,.50,.36),vec3(.18,.20,.10),smoothstep(.05,.5,el))+vec3(.14,.24,.04)*max(-n.y+.1,0.)+sunC()*wr*.95;float rim=pow(1.-max(dot(-d,n),0.),3.);
 vec3 co=a*L*1.22+sunC()*rim*max(dot(d,sun),0.)*.8+sunC()*pow(max(dot(reflect(d,nn),sun),0.),40.)*.35;co*=mix(1.,smoothstep(-.09,.0,p.y),step(.01,sinkt));
 vec4 cl=vp*vec4(p,1);gl_FragDepth=cl.z/cl.w*.5+.5;float aa=smoothstep(0.,fwidth(h)*1.5,h);o=vec4(tone(co),aa);}`;
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const U={};return{p,u:n=>n in U?U[n]:U[n]=gl.getUniformLocation(p,n),a:n=>gl.getAttribLocation(p,n)}};
let bg,bl,fl,lb;try{bg=prog(VS0,BG);bl=prog(BV,BF);fl=prog(FV,FF);lb=prog(LV,LF)}catch(e){console.warn(e.message);hero.classList.add('flat');return}
const buf=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);return b};
const vao=(pr,list)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);for(const[b,st,at]of list){gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const[n,sz,of,dv]of at){const l=pr.a(n);if(l<0)continue;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,sz,gl.FLOAT,false,st*4,of*4);gl.vertexAttribDivisor(l,dv||0)}}return v};
const quad=buf([-1,-1,1,-1,-1,1,1,1]),vb=vao(bg,[[quad,2,[['p',2,0]]]]),vl=vao(lb,[[quad,2,[['p',2,0]]]]);
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const edge=(x,z)=>{const a=(x-.15)/2.7,b=(z+2.75)/3.35,t=Math.atan2(b,a);return Math.hypot(a,b)-1-.07*Math.sin(t*3+.6)-.04*Math.sin(t*5+2)};
const small=innerWidth<760,N=small?15000:34000,G=[];for(let i=0;G.length<N*7&&i<N*30;i++){const x=(R()-.5)*8.4+.15,z=1.1-R()*8.6,e=edge(x,z);if(e<0||e>.42)continue;const near=z>-.6?1:0;const h=(.02+.075*Math.min(1,e/.16))*(.65+.7*R())*(1+.25*near);if(e<.05&&R()>e*16+.35)continue;G.push(x,z,h,R()*6.283,(.0042+.0035*R())*(near?1:1.9),(R()-.5)*.5,R()*R())}
/* shuffled, so a slower computer can draw only the first part and still cover the whole green */
const seed=sd;for(let i=G.length/7-1;i>0;i--){const j=Math.floor(R()*(i+1));for(let k=0;k<7;k++){const q=G[i*7+k];G[i*7+k]=G[j*7+k];G[j*7+k]=q}}sd=seed;
let lv=0;const LEV=[[.45,.05],[.6,.1],[.7,.22],[.85,.5],[1,1]];const nB=G.length/7,vg=vao(bl,[[buf([-1,0,1,0,-1,.35,1,.35,-1,.7,1,.7,0,1]),2,[['q',2,0]]],[buf(G),7,[['a',4,0,1],['b',3,4,1]]]]);
const F=[];{const H=1.15,w=.0085;const q=(a,b,c,d)=>F.push(...a,...b,...c,...c,...b,...d);q([-w,-.004,0,-1,0],[w,-.004,0,-2,0],[-w,H,0,-1,1],[w,H,0,-2,1]);const X=18,Y=8,fw=.46,fh=.31;for(let i=0;i<X;i++)for(let j=0;j<Y;j++){const P=(i,j)=>[w+fw*i/X,H-.015-fh*(1-j/Y),0,i/X,1-j/Y];q(P(i,j),P(i+1,j),P(i,j+1),P(i+1,j+1))}}
const vf=vao(fl,[[buf(F),5,[['p',3,0],['t',2,3]]]]),nF=F.length/5;
const tex=(u,c,flip)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,!!flip);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)};
/* pines */
{const c=document.createElement('canvas');c.width=4096;c.height=340;const x=c.getContext('2d');const pine=(X,h,far)=>{const b=340,P=far?['#26331f','#303f27','#3d4d30']:['#161f10','#222e17','#33431f','#4a5a2a'];x.strokeStyle=far?'#2b241a':'#34261a';x.lineWidth=Math.max(1.2,h*.014);const lean=(R()-.5)*h*.05;x.beginPath();x.moveTo(X,b);x.lineTo(X+lean,b-h*.96);x.stroke();const lo=.36+.16*R(),n=Math.round(16+h*.12);for(let i=0;i<n;i++){const t=lo+(1-lo)*i/n,u=(t-lo)/(1-lo),w=h*(.15*Math.pow(Math.sin(Math.PI*Math.min(1,.18+u*.80)),.8)+.012),cx=X+lean*t+(R()-.5)*w*.9,cy=b-h*t,m=far?7:15;for(let k=0;k<m;k++){const dx=(R()+R()-1)*w,dy=(R()-.5)*h*.045+Math.abs(dx)*.12;x.fillStyle=P[Math.min(P.length-1,Math.floor(R()*P.length*(.45+.6*u)))];x.globalAlpha=.95;const r=h*(.010+.014*R())+.9;x.beginPath();x.ellipse(cx+dx,cy+dy,r*1.9,r*.8,(dx/w)*.5,0,7);x.fill()}}x.globalAlpha=1};
for(let X=0;X<4096;X+=7+R()*9)pine(X,46+38*R()+26*Math.sin(X*.004)+18*Math.sin(X*.013),1);x.fillStyle='#1b2516';x.beginPath();x.moveTo(0,340);for(let X=0;X<=4096;X+=14)x.lineTo(X,340-22-16*R()-10*Math.sin(X*.01));x.lineTo(4096,340);x.fill();
for(const[a,b,n,h]of[[380,900,15,175],[1230,1420,6,220],[2360,2790,17,250],[3150,3270,4,170],[3480,3990,14,215]])for(let i=0;i<n;i++)pine(a+(b-a)*(i+R()*.7)/n,h*(.72+.4*R()),0);tex(0,c,1)}
{const c=document.createElement('canvas');c.width=512;c.height=344;const x=c.getContext('2d');const base=()=>{x.fillStyle='#f4f2ea';x.fillRect(0,0,512,344);x.strokeStyle='#1f5a34';x.lineWidth=30;x.strokeRect(0,0,512,344)};base();tex(1,c);const im=new Image;im.onload=()=>{base();x.imageSmoothingQuality='high';const w=390,h=w*im.height/im.width;x.drawImage(im,(512-w)/2+8,(344-h)/2,w,h);tex(1,c)};im.src='assets/logo.png'}
/* camera */
let W=1,H=1,dpr=1,cam,vp,ro,fv,scale=1;const cups=[[.42,-2.75],[-.30,-3.35],[.62,-2.15]];let pin=0,cup=[...cups[0]],cupTo=cups[0];
const br=.042,cr=.084,ball=[0,br,0],vel=[0,0];let rot=[1,0,0,0,1,0,0,0,1],state='rest',sinkt=0,putts=0,pull=0,aim=[0,-1],aimA=0,pow=.5,dolly=0,gust=0,time=.94,shown=.94,T=0;
const mul=(a,b)=>{const o=[];for(let c=0;c<3;c++)for(let r=0;r<3;r++)o[c*3+r]=a[r]*b[c*3]+a[3+r]*b[c*3+1]+a[6+r]*b[c*3+2];return o};
const view=()=>{const tall=H/W>1.15;const f=tall?.52:.40;fv=[f*W/H,f];const pitch=tall?(H<620?-.004:-.032):-.105;const z=(tall?1.95:1.62)-dolly*1.6,y=(tall?.52:.44)-.09*dolly;ro=[(tall?.06:-.16)*(1-dolly),y,z];const s=Math.sin(pitch),c=Math.cos(pitch);cam=[1,0,0,0,c,s,0,-s,c];
const n=.05,fr=60,A=1/fv[0],B=1/fv[1],C=(fr+n)/(n-fr),D=2*fr*n/(n-fr);const V=[1,0,0,0, 0,c,-s,0, 0,s,c,0, 0,0,0,1];const t=[-(ro[0]),-(c*ro[1]+s*ro[2]),-(-s*ro[1]+c*ro[2])];V[12]=t[0];V[13]=t[1];V[14]=t[2];
const P=[A,0,0,0,0,B,0,0,0,0,C,-1,0,0,D,0];vp=[];for(let c2=0;c2<4;c2++)for(let r=0;r<4;r++){let q=0;for(let k=0;k<4;k++)q+=P[k*4+r]*V[c2*4+k];vp[c2*4+r]=q}};
const proj=(x,y,z)=>{const w=vp[3]*x+vp[7]*y+vp[11]*z+vp[15];return[(vp[0]*x+vp[4]*y+vp[8]*z+vp[12])/w*.5*W+W/2,H/2-(vp[1]*x+vp[5]*y+vp[9]*z+vp[13])/w*.5*H]};
const size=()=>{W=cv.clientWidth;H=cv.clientHeight;dpr=Math.min(devicePixelRatio||1,small?1.75:1.5)*scale;off.width=cv.width=Math.round(W*dpr);off.height=cv.height=Math.round(H*dpr);view();place()};
const hit=document.querySelector('#ball'),say=document.querySelector('#putt-say'),tip=document.querySelector('.tip');
const place=()=>{const d=dolly;dolly=0;view();const[x,y]=proj(0,br,0);dolly=d;view();hit.style.transform=`translate(${x}px,${y}px)`;hero.style.setProperty('--bx',x+'px');hero.style.setProperty('--by',y+'px')};
/* light: 0 = 7 AM, 1 = 7 PM */
const light=()=>{const az=(2*shown-1)*Math.atan(fv[0]*.86),e=.085+.95*Math.sin(Math.PI*Math.min(1,Math.max(0,shown)))**1.5;return{el:Math.sin(e),sun:[Math.sin(az)*Math.cos(e),Math.sin(e),-Math.cos(az)*Math.cos(e)]}};
const set=(pr,L)=>{gl.useProgram(pr.p);gl.uniform3fv(pr.u('sun'),L.sun);gl.uniform3fv(pr.u('ro'),ro);gl.uniform1f(pr.u('T'),T);gl.uniform1f(pr.u('el'),L.el);gl.uniformMatrix4fv(pr.u('vp'),false,vp);gl.uniform1f(pr.u('gust'),gust);gl.uniform2fv(pr.u('cup'),cup);gl.uniform3fv(pr.u('ball'),ball);gl.uniform1f(pr.u('br'),br);gl.uniform1f(pr.u('sinkt'),sinkt);gl.uniformMatrix3fv(pr.u('cam'),false,cam)};
let draws=0;const draw=()=>{draws++;const L=light();gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);
set(bg,L);gl.uniform2fv(bg.u('fv'),fv);gl.uniform1f(bg.u('cr'),cr);gl.uniform1f(bg.u('pull'),pull);gl.uniform2fv(bg.u('aim'),aim);gl.uniform1i(bg.u('trees'),0);gl.bindVertexArray(vb);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
gl.enable(gl.DEPTH_TEST);set(bl,L);gl.bindVertexArray(vg);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,7,Math.round(nB*LEV[lv][1]));
set(fl,L);gl.uniform1i(fl.u('logo'),1);gl.bindVertexArray(vf);gl.drawArrays(gl.TRIANGLES,0,nF);
if(ball[1]>-.12){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);set(lb,L);gl.uniformMatrix3fv(lb.u('rot'),false,rot);gl.bindVertexArray(vl);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
out.drawImage(off,0,0)};
/* play */
const FR=.62,line=()=>{aim=[Math.sin(aimA),-Math.cos(aimA)]},best=()=>{const c=cups[pin];aimA=Math.atan2(c[0],-c[1]);pow=Math.sqrt(2*FR*(Math.hypot(...c)+.16))/2.75;line()};
const reset=()=>{ball[0]=0;ball[1]=br;ball[2]=0;vel[0]=vel[1]=0;sinkt=0;state='rest';pull=0;hit.style.pointerEvents='';best()};
const tell=t=>{say.textContent=t};
const strike=()=>{if(state!=='rest')return;hit.style.pointerEvents='none';putts++;pull=0;const v=pow*2.75;vel[0]=aim[0]*v;vel[1]=aim[1]*v;state='roll';hero.classList.add('played');tell('');if(still.matches){for(let i=0;i<900&&state=='roll';i++)step(.016);while(state=='drop')step(.05);wake()}};
const done=(t,next)=>{state='wait';tell(t);setTimeout(()=>{if(next){pin=(pin+1)%cups.length;cupTo=cups[pin];if(still.matches)cup=[...cupTo];putts=0}back=1;if(still.matches){dolly=0;view();reset();back=0}wake()},still.matches?1400:1500)};let back=0;
const step=dt=>{const g=1;if(state=='roll'){const s=Math.hypot(...vel),ns=Math.max(0,s-FR*dt);if(s>0){vel[0]*=ns/s;vel[1]*=ns/s}const dx=vel[0]*dt,dz=vel[1]*dt;ball[0]+=dx;ball[2]+=dz;const d=Math.hypot(dx,dz);if(d>0){const a=d/br,ux=dz/d,uz=-dx/d,c=Math.cos(-a),q=Math.sin(-a),k=1-c;/* inverse spin */const m=[c+ux*ux*k,uz*q,ux*uz*k,-uz*q,c,ux*q,ux*uz*k,-ux*q,c+uz*uz*k];rot=mul(rot,m)}
const cx=ball[0]-cup[0],cz=ball[2]-cup[1],cd=Math.hypot(cx,cz);if(cd<cr*.92){if(ns<1.55){state='drop';sinkt=.02;vel[0]*=.3;vel[1]*=.3;return}if(!step.lip){step.lip=1;vel[0]+=(cx/cd)*.35;vel[1]*=.82}}else step.lip=0;
if(ns===0||edge(ball[0],ball[2])>.03){const dist=Math.hypot(ball[0],ball[2]),need=Math.hypot(...cup);const wide=Math.abs(aim[0]*cup[1]-aim[1]*cup[0])>cr;done(cd<.45?'So close. Try again.':dist<need-.12?'Short. Pull back a little more.':wide&&dist<need+.5?'Just wide. Try again.':'Too long. Ease off a little.')}}
else if(state=='drop'){sinkt=Math.min(1,sinkt+dt*3.4);ball[1]=br-.2*sinkt*sinkt;ball[0]+=(cup[0]-ball[0])*.2;ball[2]+=(cup[1]-ball[2])*.2;if(sinkt>=1){gust=1;done(putts==1?'In the hole. One putt!':`In the hole. ${['','','Two','Three','Four','Five'][putts]||'A few'} putts.`,1)}}};
/* the sky, pond and flag keep moving only on a computer that draws them easily (fast); anywhere else nothing is drawn until something is used */
let last=0,run=0,vis=true,slow=0,cnt=0,fast=false,ok=false;const flat=()=>{ok=false;hero.classList.add('flat')};const wake=()=>{if(ok&&!run&&vis&&!document.hidden){run=1;last=0;requestAnimationFrame(frame)}};
const frame=t=>{if(!ok||!vis||document.hidden){run=0;return}const idle=state=='rest'&&!drag&&Math.abs(time-shown)<.001&&!back;if(!last)last=t-16;let dt=(t-last)/1000;if(idle&&dt<.03&&!still.matches){requestAnimationFrame(frame);return}last=t;if(!idle&&dt<2){slow+=dt;if(++cnt==30||slow>1&&cnt>3){const a=slow/cnt;if(a>.034){fast=false;if(lv&&(a>.09||lv>3)){lv--;scale=LEV[lv][0];size()}else if(!lv&&a>.25){run=0;return flat()}}slow=cnt=0}}dt=Math.min(dt,.1);
if(!still.matches)T+=dt;gust=Math.max(0,gust-dt*.45);shown+=(time-shown)*(still.matches?1:Math.min(1,dt*7));const n=Math.max(3,Math.ceil(dt/.017));for(let i=0;i<n;i++)step(dt/n);
const goal=state=='roll'||state=='drop'||(state=='wait'&&!back)?Math.min(1,Math.max(0,-ball[2]/3)):0;if(!still.matches)dolly+=(goal-dolly)*Math.min(1,dt*2.2);
if(back){for(const i of[0,1])cup[i]+=(cupTo[i]-cup[i])*Math.min(1,dt*4);if(ball[2]!==9){ball[0]=0;ball[1]=-1;}if(dolly<.03){dolly=0;cup=[...cupTo];back=0;reset();tell('')}}
view();draw();if((still.matches||!fast&&state=='rest'&&!back&&gust<=0)&&Math.abs(time-shown)<.001&&!drag){run=0;slow=cnt=0;return}requestAnimationFrame(frame)};
/* a drag that starts on the scene never selects page text; touch scrolling is untouched */
let held=0;hero.addEventListener('mousedown',e=>{if(e.target.closest('a,input,#putt'))return;held=1;e.preventDefault()});addEventListener('mouseup',()=>held=0);document.addEventListener('selectstart',e=>{if(held)e.preventDefault()});
/* pull back */
let drag=null;hit.addEventListener('pointerdown',e=>{if(state!=='rest')return;drag={x:e.clientX,y:e.clientY,m:0};hit.setPointerCapture(e.pointerId);wake()});
hit.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y,l=Math.hypot(dx,dy);if(l<8&&!drag.m)return;drag.m=1;hero.classList.add('aiming');const R0=Math.min(190,H*.24);aimA=Math.max(-.7,Math.min(.7,Math.atan2(-dx*.55,Math.max(12,dy))));pow=Math.min(1,l/R0);{const c=cups[pin],A=Math.atan2(c[0],-c[1]),P=Math.sqrt(2*FR*(Math.hypot(...c)+.16))/2.75;if(Math.abs(aimA-A)<.09)aimA+=(A-aimA)*.7;if(Math.abs(pow-P)<.12)pow+=(P-pow)*.6}pull=dy>2?pow**2*1.32:0;line();wake()});
const up=e=>{if(!drag)return;const d=drag;drag=null;hero.classList.remove('aiming');if(d.m&&e.type=='pointerup'&&pull>.02){hit._skip=1;setTimeout(()=>hit._skip=0,80);strike()}else if(d.m){hit._skip=1;setTimeout(()=>hit._skip=0,80);best();pull=0}wake()};hit.addEventListener('pointerup',up);hit.addEventListener('pointercancel',up);
const go=()=>{if(hit._skip||state!=='rest')return;strike();wake()};hit.addEventListener('click',go);document.querySelector('#putt').addEventListener('click',()=>{if(state=='rest'){if(!keyed)best();strike();wake()}});
let keyed=0;for(const b of[hit,document.querySelector('#putt')])b.addEventListener('keydown',e=>{const k={ArrowLeft:[-.03,0],ArrowRight:[.03,0],ArrowUp:[0,.03],ArrowDown:[0,-.03]}[e.key];if(!k||state!=='rest')return;e.preventDefault();keyed=1;hero.classList.add('played');aimA=Math.max(-.7,Math.min(.7,aimA+k[0]));pow=Math.max(.2,Math.min(1,pow+k[1]));pull=pow**2*1.32;line();wake()});
const tm=document.querySelector('#time'),to=document.querySelector('#time-say');const clock=()=>{time=+tm.value/1000;const m=Math.round((7*60+time*720)/10)*10,h=Math.floor(m/60);const s=`${h%12||12}:${String(m%60).padStart(2,'0')} ${h<12?'AM':'PM'}`;to.textContent=s;tm.setAttribute('aria-valuetext',s);tm.style.setProperty('--v',time);hero.classList.toggle('noon',time>.2&&time<.78);wake()};tm.addEventListener('input',clock);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;wake()}).observe(cv);document.addEventListener('visibilitychange',wake);new ResizeObserver(()=>{if(ok){size();draw()}}).observe(cv);off.addEventListener('webglcontextlost',e=>{e.preventDefault();flat()});
reset();clock();shown=time;
/* time a few small frames first and climb to the best level this computer draws comfortably, or keep the still picture */
(async()=>{const px=new Uint8Array(4),cost=async n=>{lv=n;scale=LEV[n][0];size();let c=1e9;for(let i=0;i<3;i++){const t=performance.now();draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(i)c=Math.min(c,performance.now()-t);await new Promise(f=>setTimeout(f,20))}return c};
let c=await cost(0);if(c>200)return flat();let n=0;while(n<4&&c<32){const d=await cost(n+1);if(d>65)break;n++;c=d}
fast=n===4&&c<14;lv=n;scale=LEV[n][0];size();draw();ok=true;hero.classList.add('ready');wake()})();
window.__g={get s(){return{state,putts,ball:[...ball],pin,time:shown,dolly,scale,lv,fast,ok,draws}},best,set(a,p){aimA=a;pow=p;line()},strike};
})();
