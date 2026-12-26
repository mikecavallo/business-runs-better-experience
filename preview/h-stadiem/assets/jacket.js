/* A suit jacket made of two bending cloth fronts, drawn over the page's lining. */
window.Jacket=(cv,opt)=>{
const gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)return null;gl.getExtension('OES_standard_derivatives');
const HX=1.32,ROLL=-.95,NR=46,NC=44,LC=22,TOP=.70,BOT=-2.75;
const V=`attribute vec3 p;attribute vec3 n;attribute vec3 c;uniform vec4 A;varying vec3 N;varying vec3 C;varying vec2 S;void main(){N=n;C=c;float w=1.-p.z/4.2;S=p.xy;gl_Position=vec4(p.x*A.x,(p.y-A.z)*A.y,-p.z*.3*w,w);}`;
const F=`#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec3 N;varying vec3 C;varying vec2 S;uniform float side,part,px,cloth,cloth2,wipe,open;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.28+vn(p*4.3+3.)*.17;}
float seg(vec2 p,vec2 a,vec2 b,inout float s){vec2 e=b-a,w=p-a;vec2 d=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);bvec3 k=bvec3(p.y>=a.y,p.y<b.y,e.x*w.y>e.y*w.x);if(all(k)||all(not(k)))s=-s;return dot(d,d);}
/* lapel and collar outline, in flat jacket coordinates */
float lap(vec2 p){float s=1.,d=9.;p.x+=.035*sin(clamp((p.y+.95)/.68,0.,1.)*3.1416)*step(p.y,-.26)*smoothstep(.12,.3,p.x)*-1.;vec2 a=vec2(-.03,-.99),b=vec2(.245,-.62);
 d=min(d,seg(p,a,b,s));d=min(d,seg(p,b,vec2(.485,-.285),s));d=min(d,seg(p,vec2(.485,-.285),vec2(.325,-.215),s));d=min(d,seg(p,vec2(.325,-.215),vec2(.425,-.115),s));d=min(d,seg(p,vec2(.425,-.115),vec2(.66,.72),s));d=min(d,seg(p,vec2(.66,.72),vec2(-.1,.72),s));d=min(d,seg(p,vec2(-.1,.72),a,s));return s*sqrt(d);}
vec3 cl(float k,vec2 p,float T,out vec3 nn){vec2 q=p*T,i=floor(q),f=fract(q)-.5;float dir=1.;float hb=step(2.5,k)*step(k,3.5);if(hb>.5){float b=floor(i.x/14.);dir=mod(b,2.)<.5?1.:-1.;}
 float o=step(mod(i.x*dir+i.y+400.,4.),1.5);float r1=h1(i.x+3.),r2=h1(i.y+91.);vec3 a,b;
 if(k<.5){a=vec3(.024,.035,.078);b=vec3(.015,.022,.054);}else if(k<1.5){a=vec3(.062,.064,.071);b=vec3(.032,.033,.038);}else if(k<2.5){a=vec3(.27,.28,.30);b=vec3(.12,.125,.14);}else if(k<3.5){a=vec3(.31,.215,.135);b=vec3(.115,.068,.038);}else{a=vec3(.058,.10,.235);b=vec3(.032,.058,.15);}
 vec3 c=o>.5?a:b;c*=.80+.42*(o>.5?r1:r2);c*=.86+.28*h2(floor(vec2(i.x*(o>.5?1.:.22),i.y*(o>.5?.22:1.))));
 if(k>.5&&k<1.5){float m=mod(i.x,26.);if(m<1.&&o>.1)c=mix(c,vec3(.62,.63,.66),.62+.25*r2);}
 if(k>3.5){float m=min(mod(i.x,58.),mod(i.y,72.));if(m<1.)c=mix(c,vec3(.55,.66,.86),.55);}
 vec2 g=o>.5?vec2(f.x*1.5,f.y*.35):vec2(f.x*.35,f.y*1.5);nn=vec3(g,1.);c*=1.-.42*(o>.5?f.x*f.x:f.y*f.y)*4.*.7;return c;}
vec3 dye(vec2 p,vec2 q,float T,out vec3 nn){vec3 a=cl(cloth2,q,T,nn);if(wipe>=1.)return a;vec3 n1;vec3 b=cl(cloth,q,T,n1);float w=smoothstep(-.02,.02,p.y+.07*fbm(p*5.)-mix(.45,-2.9,wipe));if(w<.5)nn=n1;return mix(b,a,w);}
void main(){vec2 p=C.xy;float e=C.z;
 if(part>3.5){float a=C.x*C.x*(3.-2.*C.x);gl_FragColor=vec4(0.,0.,0.,a*.60*C.y);return;}
 if(part>2.5){float r=length(p);float a=1.-smoothstep(1.-2.5*C.z,1.,r);if(a<=0.)discard;vec3 n=vec3(p*smoothstep(.62,1.,r)*1.1-p/max(r,.01)*smoothstep(.80,.62,r)*smoothstep(.45,.62,r)*.8,1.);vec2 k=abs(p)-.2;float ho=smoothstep(.12,.085,length(k));n=normalize(n);vec3 L=normalize(vec3(-.45,.6,.72));
  float sw=fbm(p*vec2(2.,5.)+vec2(4.+side));vec3 c=mix(vec3(.035,.022,.016),vec3(.20,.125,.075),smoothstep(.35,.8,sw));float d=max(dot(n,L),0.);c=c*(.25+.95*d)+pow(max(dot(n,normalize(L+vec3(0,0,1))),0.),60.)*.6;
  float x=min(abs(p.x-p.y),abs(p.x+p.y));float th=smoothstep(.085,.05,x)*smoothstep(.36,.30,length(p));c=mix(c,vec3(.01),ho);c=mix(c,vec3(.16,.17,.22)*(1.-x*6.),th);gl_FragColor=vec4(pow(c,vec3(.4545))*a,a);return;}
 bool inside=part<.5&&!gl_FrontFacing;vec3 n=normalize(N);if(inside)n=-n;vec3 L=normalize(vec3(-.45,.58,.70));float T=min(235.,px/2.9);vec3 c,nn=vec3(0,0,1);float al=1.,ao=1.,gloss=0.;vec3 add=vec3(0);
 float cr=(fbm(p*vec2(5.,1.7)+vec2(side*9.,0.))-.5)*.62;vec2 dg=vec2(dFdx(cr),dFdy(cr))*px*.055;
 if(part>.5&&part<1.5){float d=lap(p);float aa=max(fwidth(d),.0008);al=smoothstep(aa*.6,-aa*.6,d);if(al<=.002)discard;float ed=-d;float an=p.y>-.225-.0*p.x&&p.y>-.215+(p.x-.325)*.0-(.325-p.x)*.62?1.:0.;
  float ca=an>.5?-.30:.30;vec2 q=mat2(cos(ca),-sin(ca),sin(ca),cos(ca))*p;c=dye(p,q+vec2(.03,.0),T,nn);
  float g=(p.y+.215)+(.325-p.x)*.62;ao*=1.-.55*smoothstep(.006,.0,abs(g))*step(p.x,.33);
  vec2 gd=vec2(dFdx(d),dFdy(d))*px;dg+=gd*smoothstep(.020,.0,ed)*.75;ao*=mix(.62,1.,smoothstep(.0,.007,ed));
  float st=smoothstep(.0022,.0008,abs(ed-.015))*smoothstep(.22,.32,fract((p.y+p.x*.45)*34.))*smoothstep(.98,.88,fract((p.y+p.x*.45)*34.));ao*=1.-.25*smoothstep(.006,.001,abs(ed-.015));add+=st*.05+c*st*1.1;
  if(side>0.){vec2 b=p-vec2(.355,-.335);b=mat2(.86,.51,-.51,.86)*b;float bh=max(abs(b.x)-.034,abs(b.y)-.0045);ao*=1.-.6*smoothstep(.003,-.001,bh);add+=c*smoothstep(.002,.0,abs(bh-.002))*.8*step(.35,fract(b.x*230.));}
  dg*=.9;
 }else if(inside){float fc=.40+.05*sin(p.y*2.4);
  if(p.x<fc){c=dye(p,p,T,nn);ao*=1.-.4*smoothstep(.02,.0,fc-p.x);}
  else{vec2 q=p*vec2(1.,.55);float w=fbm(q*vec2(9.,3.))+.5*fbm(q*vec2(24.,5.)+4.);vec2 wg=vec2(dFdx(w),dFdy(w))*px;n=normalize(n+vec3(-wg*.045,0.));c=vec3(.235,.018,.032);float tw=sin((p.x+p.y)*px*1.05);c*=.96+.06*tw;gloss=1.;ao*=.75+.25*smoothstep(.0,.03,p.x-fc);
   vec2 b=p-vec2(.72,-.86);float k=max(abs(b.x)-.17,abs(b.y+b.x*.06)-.011);ao*=1.-.72*smoothstep(.0035,-.001,k);float w2=max(abs(b.x)-.182,abs(b.y+b.x*.06)-.024);ao*=1.-.35*smoothstep(.004,.0,abs(w2));}
 }else{c=dye(p,p,T,nn);
  float ls=lap(p+vec2(-.016,.024));ao*=mix(.30,1.,smoothstep(-.012,.075,ls)*.72+.28*smoothstep(-.02,.012,ls));
  float dd=abs(p.x-(.50+.035*sin((p.y+1.6)*2.)));float dm=smoothstep(-.72,-.80,p.y)*smoothstep(-1.62,-1.5,p.y);ao*=1.-.42*smoothstep(.0045,.0,dd)*dm;dg.x+=(p.x-.5>0.?1.:-1.)*smoothstep(.022,.0,dd)*dm*.22;
  if(p.y<-.95){float ed=e;ao*=mix(.62,1.,smoothstep(.0,.008,ed));dg.x+=-smoothstep(.02,.0,ed)*.8;float fr=fract(p.y*34.);float st=smoothstep(.0022,.0008,abs(ed-.015))*smoothstep(.22,.32,fr)*smoothstep(.98,.88,fr);add+=st*.05+c*st*1.1;ao*=1.-.25*smoothstep(.006,.001,abs(ed-.015));}
  float pull=exp(-abs(p.x)*5.)*exp(-pow((p.y+1.03)*3.2,2.));dg.y+=sin((p.y+1.03)*46./(1.+abs(p.x)*7.))*pull*.30*(1.-open);
  if(side>0.){vec2 b=p-vec2(.76,-.68);b.y-=b.x*.10;float w=max(abs(b.x)-.155,abs(b.y)-.030);
   if(b.y>.0&&abs(b.x)<.15){float top=.062+b.x*.03,s1=max(b.y-top,abs(b.x)-.139),s2=max(b.y-top+.013,abs(b.x+.004)-.139),aw=max(fwidth(b.y),.0006);float a=smoothstep(aw,-aw,s1)*smoothstep(.030-aw,.030+aw,b.y);vec3 li=vec3(.78,.77,.74)*(.93+.07*sin(b.x*px*1.1)*sin(b.y*px*1.1));li*=mix(1.,.80,smoothstep(.006,.0,abs(s2))*step(0.,s2)+.0)*(.78+.22*smoothstep(.028,.05,b.y))*(1.-.10*step(0.,s2));c=mix(c,li,a);nn=mix(nn,vec3(0,0,1),a);ao=mix(ao*mix(.55,1.,smoothstep(.0,.03,s1)),1.,a);add*=1.-a;}
   if(w<.0)ao*=mix(.75,1.,smoothstep(.0,.008,-w));else ao*=mix(.5,1.,smoothstep(.0,.022,w+max(0.,b.y)*.5));if(w<0.)dg.y-=smoothstep(.012,.0,-w)*sign(b.y)*.35;
   vec2 k=p-vec2(0.,-1.03);k.y=min(abs(k.y),abs(k.y+.40));float bh=max(abs(k.x+.012)-.045,k.y-.005);ao*=1.-.7*smoothstep(.003,-.001,bh);add+=c*smoothstep(.003,.0,abs(bh-.003))*1.2*step(.4,fract(p.x*200.));}
  vec2 b=p-vec2(.72,-1.62);b.y-=b.x*.08;float w=max(abs(b.x)-.23,abs(b.y)-.075)-.012;ao*=w<0.?mix(.72,1.,smoothstep(.0,.008,-w)):mix(.52,1.,smoothstep(.0,.03,w+max(0.,b.y)*.3));}
 n=normalize(n+vec3(-dg,0.)+vec3(nn.xy*.30,0.)*(gloss>.5?0.:1.));
 float d=dot(n,L),df=max(d*.86+.14,0.);vec3 H=normalize(L+vec3(0,0,1));vec3 o;
 if(gloss>.5){float t=dot(n,H);float an=pow(max(1.-pow(abs(n.x*.9+n.y*.25+.10),1.2),0.),14.);o=c*(.28+1.05*df)+vec3(1.,.42,.36)*(pow(max(t,0.),26.)*.42+an*.05);}
 else{float rim=pow(1.-max(n.z,0.),3.);o=c*(.20+1.30*df)+c*rim*.9+vec3(.9,.93,1.)*pow(max(dot(n,H),0.),10.)*.012;o+=add*df;}
 o*=ao;o*=.80+.20*smoothstep(-1.5,.2,S.y);gl_FragColor=vec4(pow(o,vec3(.4545))*al,al);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,V));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,F));['p','n','c'].forEach((x,i)=>gl.bindAttribLocation(P,i,x));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P));gl.useProgram(P);
const U={};for(const n of ['A','side','part','px','cloth','cloth2','wipe','open'])U[n]=gl.getUniformLocation(P,n);
const vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);[0,1,2].forEach(i=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12)});
const ix=(c)=>{const o=[];for(let r=0;r<NR;r++)for(let k=0;k<c;k++){const a=r*(c+1)+k,b=a+c+1;o.push(a,b,a+1,a+1,b,b+1)}return new Uint16Array(o)},I1=ix(NC),I2=ix(LC),I3=ix(1);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthFunc(gl.LEQUAL);
const edge=y=>{if(y>ROLL){const t=(y-ROLL)/(-ROLL);return -.03+.245*Math.pow(t,1.12)}const h=Math.max(0,-2.0-y);return -.045+h*h*.9};
const st={o:[0,0],h:[0,0],cloth:0,cloth2:0,wipe:1,W:1,H:1,unit:600,yc:-.5};
/* bend: each row of cloth leaves the side seam flat and rolls up toward the front edge */
function rows(s){const R=[];for(let r=0;r<=NR;r++){const y=TOP+(BOT-TOP)*r/NR,e=edge(y),L=HX-e,t=r/NR,b=Math.max(0,Math.min(1,(t-.38)/.42)),m=b*b*(3-2*b),o=st.o[s]*(1-m)+st.h[s]*m,op=Math.max(0,Math.min(1.15,o))*(1+.04*Math.sin(y*3.1+s)),n=60,D=.46*Math.min(op,.85),bend=op*1.32+Math.max(0,op-.74)*4.6,X=[HX+D],Z=[0],A=[0];let x=HX+D,z=0;for(let i=1;i<=n;i++){const q=i/n,ph=bend*Math.pow(q,1.7)+.10*Math.sin(q*3.1)*(1-op);x-=Math.cos(ph)*L/n;z+=Math.sin(ph)*L/n;X.push(x);Z.push(z);A.push(ph)}R.push({y,e,L,n,X,Z,A})}return R}
const at=(R,X)=>{const q=Math.max(0,Math.min(1,(HX-X)/R.L))*R.n,i=Math.min(R.n-1,Math.floor(q)),f=q-i;return [R.X[i]+(R.X[i+1]-R.X[i])*f,R.Z[i]+(R.Z[i+1]-R.Z[i])*f,R.A[i]+(R.A[i+1]-R.A[i])*f]};
function grid(R,s,lapel){const sg=s?1:-1,c=lapel?LC:NC,a=new Float32Array((NR+1)*(c+1)*9);let k=0;for(let r=0;r<=NR;r++){const w=R[r];for(let i=0;i<=c;i++){let X,off=0,tilt=0;if(lapel){const d=.56*i/c;X=w.e+d;off=.012+.034*Math.exp(-d/.05)-.034*Math.exp(-d/.012);tilt=d<.09?-(1-d/.09)*.95:0}else X=HX+(w.e-HX)*i/c;const q=at(w,X),ph=q[2]+tilt,nx=Math.sin(ph),nz=Math.cos(ph),bx=Math.sin(q[2]),bz=Math.cos(q[2]);a.set([sg*(q[0]+bx*off),w.y,q[1]+bz*off+(s?.012:0),sg*nx,.0,nz,X,w.y,X-w.e],k);k+=9}}return a}
function strip(R,s){const sg=s?1:-1,a=new Float32Array((NR+1)*18);let k=0;for(let r=0;r<=NR;r++){const w=R[r];let m=9,z=0;for(let i=0;i<=w.n;i++)if(w.X[i]<m){m=w.X[i];z=w.Z[i]}const g=.07+z*.26;a.set([sg*(m+.10),w.y,-.02,0,0,1,1,1,0, sg*(m-g),w.y,-.02,0,0,1,0,1,0],k);k+=18}return a}
function mesh(a,i){gl.bufferData(gl.ARRAY_BUFFER,a,gl.DYNAMIC_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,i,gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,i.length,gl.UNSIGNED_SHORT,0)}
const BI=new Uint16Array([0,1,2,2,1,3]);
function button(R,y){const r=Math.round((y-TOP)/(BOT-TOP)*NR),w=R[r],q=at(w,0),up=st.o[0]<.06?.045:.02,nx=Math.sin(q[2]),nz=Math.cos(q[2]),x=-(q[0]+nx*up),z=q[1]+nz*up,b=.040,a=[];if(nz<.05)return;for(const [i,j] of [[-1,1],[-1,-1],[1,1],[1,-1]])a.push(x+i*b*nz,y+j*b,z+i*b*nx,0,0,1,i*1.03,j*1.03,1/(b*st.unit));gl.uniform1f(U.part,3);mesh(new Float32Array(a),BI)}
function draw(){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform4f(U.A,2*st.unit/st.W,2*st.unit/st.H,st.yc,0);gl.uniform1f(U.px,st.unit*cv.width/st.W);for(const n of ['cloth','cloth2','wipe'])gl.uniform1f(U[n],st[n]);
  const R=[rows(0),rows(1)];gl.disable(gl.DEPTH_TEST);gl.uniform1f(U.part,4);for(const s of [0,1])mesh(strip(R[s],s),I3);gl.enable(gl.DEPTH_TEST);
  for(const s of [0,1]){gl.uniform1f(U.open,Math.min(1,st.o[s]*6));gl.uniform1f(U.side,s?1:-1);gl.frontFace(s?gl.CW:gl.CCW);gl.uniform1f(U.part,0);mesh(grid(R[s],s,0),I1);gl.uniform1f(U.part,1);gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);mesh(grid(R[s],s,1),I2);gl.disable(gl.CULL_FACE);if(!s&&st.o[0]>=.06){button(R[0],-1.03);button(R[0],-1.43)}}
  if(st.o[0]<.06){gl.disable(gl.DEPTH_TEST);button(R[0],-1.03)}
  st.edge=R.map(q=>{const w=q[Math.round((-.55-TOP)/(BOT-TOP)*NR)];return Math.min(...w.X)})}
return {st,draw,gl};};
