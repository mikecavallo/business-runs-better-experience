// The pot: sauce, oil and rice are particles carried by the paddle, lit together as one surface.
window.Stew=function(out,o){
const small=o.small,NP=small?3600:7000,NO=small?170:260,NG=small?4600:8200,NB=small?120:210,N=NP+NO+NG+NB;
const G=document.createElement('canvas'),gl=G.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance'});
if(!gl||!gl.getExtension('EXT_color_buffer_float')||!gl.getExtension('EXT_float_blend')&&0)return null;
const ctx=out.getContext('2d');
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,TAU=6.28318;
// x,y,angle,z | size,aspect,kind,tone | age(0 hidden..1), landing
const X=new Float32Array(N),Y=new Float32Array(N),A=new Float32Array(N),Z=new Float32Array(N),Z0=new Float32Array(N),S=new Float32Array(N),K=new Float32Array(N),T=new Float32Array(N),F=new Float32Array(N),B0=new Float32Array(N);
function reset(){for(let i=0;i<N;i++){let a=R()*TAU,r=Math.sqrt(R())*.99;A[i]=R()*TAU;T[i]=R();F[i]=1;
 if(i<NP){K[i]=0;S[i]=i%6?.012+R()*.013:.05+R()*.05}
 else if(i<NP+NO){K[i]=1;if(R()<.55)r=.86+R()*.13;S[i]=R()<.6?.018+R()*.025:.045+R()*.05}
 else if(i<NP+NO+NG){K[i]=2;S[i]=.026+R()*.0085;Z0[i]=Math.pow(R(),.8)*.095;Z[i]=.135;F[i]=0;B0[i]=R()}
 else{const q=R();K[i]=q<.62?3:5;if(i>=N-2)K[i]=6;S[i]=K[i]==3?.012+Math.pow(R(),2.2)*.03:K[i]==5?.008+R()*.012:.125;Z0[i]=.045+R()*.055;Z[i]=.088+R()*.015;if(K[i]==6){Z0[i]=.1;r=.55+R()*.2}}
 X[i]=r*Math.cos(a);Y[i]=r*Math.sin(a)}}
reset();
const vs=`#version 300 es
precision highp float;layout(location=0)in vec2 q;layout(location=1)in vec4 a;layout(location=2)in vec4 b;uniform float pass,scl;out vec2 v;flat out vec4 vb;flat out vec2 cs;flat out float vz;
void main(){float s=b.x*mix(1.45,1.,b.w);float asp=b.y==2.?.36:b.y==3.?.75:b.y==4.?.3:b.y==5.?.6:.46;if(pass<.5)asp=1.;vec2 p=q*vec2(1.,asp);cs=vec2(cos(a.z),sin(a.z));if(pass<.5)cs=vec2(1,0);
v=q;vb=b;vz=a.w;vec2 w=a.xy+vec2(p.x*cs.x-p.y*cs.y,p.x*cs.y+p.y*cs.x)*s;bool on=pass<.5?b.y<1.5:b.y>1.5;gl_Position=on&&b.w>.01?vec4(w*scl,0,1):vec4(9);}`;
const fsA=`#version 300 es
precision highp float;in vec2 v;flat in vec4 vb;flat in vec2 cs;flat in float vz;out vec4 c;void main(){float d=dot(v,v);if(d>1.)discard;float k=(1.-d);k*=k;c=vb.y<.5?vec4(k*(vb.x<.04?.62:.42)*(vb.z*.9+.35),0,k*vb.z*(vb.x<.04?1.:0.),k):vec4(0,k,0,0);}`;
const fsB=`#version 300 es
precision highp float;in vec2 v;flat in vec4 vb;flat in vec2 cs;flat in float vz;uniform float cook;layout(location=0)out vec4 col;layout(location=1)out vec4 nh;
void main(){float kd=vb.y,t=vb.z;vec2 p=v;float h,asp,edge;vec3 c;vec3 n;
if(kd==2.){asp=.36;p.y+=(t-.5)*.42*(p.x*p.x-.35);float w=sqrt(max(0.,1.-pow(abs(p.x),2.6)))*(.86-.12*p.x*(t>.5?1.:-1.));float y=p.y/max(w,.001);if(abs(y)>1.||abs(p.x)>1.)discard;h=sqrt(1.-y*y)*w;
 n=normalize(vec3(p.x*pow(abs(p.x),1.4)*.75,y*w*.95,h+.16));vec3 raw=vec3(.87,.80,.66),done=mix(vec3(.80,.185,.018),vec3(.62,.085,.007),t);done=mix(done,vec3(.88,.36,.075),pow(fract(t*7.3),4.)*.7);
 float k=smoothstep(t*.4,t*.4+.6,cook);c=mix(raw,done,k);c*=mix(1.,.72,smoothstep(.72,1.,abs(p.x)));c+=.05*(1.-abs(y))*(1.-k);h*=vb.x*asp;}
else if(kd==3.){asp=.75;float w=.8+.16*sin(atan(p.y,p.x)*3.+t*9.);float d=length(p)/w;if(d>1.)discard;h=min(vb.x*.16,.004)*sqrt(1.-d*d*d);n=normalize(vec3(p*pow(d,4.)*.7+.22*sin(p.yx*4.+t*20.),1.));c=mix(vec3(.40,.018,.006),vec3(.66,.07,.012),t);}
else if(kd==4.){asp=.3;p.y+=.55*(p.x*p.x-.3);float w=sqrt(max(0.,1.-p.x*p.x));float y=p.y/max(w,.001)*1.35;if(abs(y)>1.)discard;h=vb.x*.13;n=normalize(vec3(p.x*.2,y*.6,1.));c=mix(vec3(.80,.42,.17),vec3(.86,.30,.07),cook)*(1.-.18*abs(sin(p.x*14.)));}
else if(kd==5.){asp=.6;float d=length(p*vec2(1.,1.+.5*sin(t*30.)));if(d>.95)discard;h=vb.x*.16;n=normalize(vec3(p*.4,1.));c=mix(vec3(.10,.13,.022),vec3(.2,.17,.04),t);}
else{asp=.46;float w=(1.-p.x*p.x)*(1.-.22*p.x);float y=p.y/max(w,.001);if(abs(y)>1.)discard;float ve=abs(fract((p.x+abs(y)*.22)*5.5)-.5);h=.012+.02*(1.-abs(p.x))+.012*abs(y);float mid=smoothstep(.09,.0,abs(p.y));n=normalize(vec3(.1*p.x,(p.y>0.?-1.:1.)*(.32-.3*mid)+(ve-.25)*.2,1.));c=mix(vec3(.115,.10,.022),vec3(.20,.165,.045),mid*.8+smoothstep(.1,.0,ve)*.25);}
vec3 m=vec3(n.x*cs.x-n.y*cs.y,n.x*cs.y+n.y*cs.x,n.z);h+=vz;col=vec4(sqrt(c),kd/8.);nh=vec4(m.xy,h,1.);gl_FragDepth=clamp(.8-h*3.,0.,1.);}`;
const vsC=`#version 300 es
layout(location=0)in vec2 q;out vec2 p;void main(){p=q;gl_Position=vec4(q,0,1);}`;
const fsC=`#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform sampler2D H,C,M;uniform float scl,cook,level,time,px;uniform vec3 sp;uniform vec4 bub[10];
float win(vec2 r,vec2 c,vec2 s,float b){vec2 d=abs(r-c)-s;return smoothstep(b,-b,max(d.x,d.y));}
vec3 env(vec3 r,float g){float b=.05+g*.55;vec2 e=r.xy/(1.+max(r.z,0.));
 float w=win(e,vec2(-.30,.33),vec2(.115,.10),b);w*=1.-.55*(1.-smoothstep(.0,.03+g*.2,abs(e.x+.30)))*(1.-g);
 return vec3(1.,.95,.86)*w*7.5+vec3(.82,.92,1.)*win(e,vec2(.40,.02),vec2(.03,.26),b)*1.5+vec3(1.,.72,.5)*(.10+.16*smoothstep(-.4,.7,e.y))*(1.-.6*g);}
float hs(vec2 u){vec4 a=texture(H,u);float r=a.x;return r;}
void main(){vec2 w=p/scl;float rr=length(w);if(rr>1.004)discard;vec2 u=p*.5+.5;
 float e=1.5*px;vec4 h0=texture(H,u);float hx=hs(u+vec2(e,0))-hs(u-vec2(e,0)),hy=hs(u+vec2(0,e))-hs(u-vec2(0,e));
 float lo=textureLod(H,u,4.).x;float lx=textureLod(H,u+vec2(5.*px,0),2.5).x-textureLod(H,u-vec2(5.*px,0),2.5).x,ly=textureLod(H,u+vec2(0,5.*px),2.5).x-textureLod(H,u-vec2(0,5.*px),2.5).x;
 float oe=h0.y+.5*smoothstep(.90,1.,rr)-.16*clamp(h0.x-1.4,-1.,1.);float oil=smoothstep(.40,.52,oe);float orim=oil*(1.-smoothstep(.52,.80,oe));
 float pulp=clamp(h0.x*.33,0.,1.6);
 float amp=.013;float sH=level+(h0.x-1.5)*amp*(1.-.75*oil);
 vec2 gr=vec2(hx,hy)*mix(.24,.012,oil)+vec2(lx,ly)*mix(.20,.09,oil);gr+=.055*vec2(sin(w.y*7.+w.x*3.+time*1.1)+sin(w.x*11.-time*.8),cos(w.x*8.-w.y*2.+time*.9)+sin(w.y*12.+time));
 float ring=0.;for(int i=0;i<10;i++){vec2 d=w-bub[i].xy;float l=length(d),R=bub[i].z,a=bub[i].w;if(a>0.&&l<R*1.6){float q=l/R;float dome=sqrt(max(0.,1.-q*q));gr-= (q<1.?-1.:0.)*d/R*a*(.9*(1.-dome*.5));gr+=-d/max(l,.001)*exp(-pow((q-1.1)*5.,2.))*a*.7;sH+=dome*R*a*.5;ring=max(ring,a*(q<1.?1.:0.));}}
 vec2 sd=w-sp.xy;float sl=length(sd);sH+=.03*sp.z*exp(-pow((sl-.17)/.06,2.));gr+=-sd/max(sl,.01)*(sl-.17)*-3.2*sp.z*exp(-pow((sl-.17)/.055,2.));
 sH+=.02*smoothstep(.95,1.,rr);
 vec3 nS=normalize(vec3(-gr*1.55,1.));
 vec4 c=texture(C,u);vec4 m=texture(M,u);bool sol=m.w>.5;float gH=sol?m.z:-1.;
 vec3 L=normalize(vec3(-.52,.60,.78));
 // sauce
 float th=clamp((sH-level)*18.+.5,0.,1.);
 vec3 deep=vec3(.30,.018,.002),mid=vec3(.56,.058,.004),thin=vec3(.80,.165,.014);
 vec3 sc=mix(deep,mid,smoothstep(.0,.55,th));sc=mix(sc,thin,smoothstep(.55,1.05,th)*.6);sc=mix(sc,vec3(.85,.20,.02),clamp(h0.z*.16,0.,.35));sc=mix(sc,vec3(.43,.036,.0015)+vec3(.20,.055,.002)*smoothstep(.45,.0,oe-.45),oil*.85);sc+=vec3(.13,.030,.001)*orim*.5;
 sc=mix(sc,thin*1.02,ring*.35);
 float dS=max(dot(nS,L),0.);vec3 sau=sc*(.34+1.02*dS)+sc*sc*.35;
 // submerged solids glimpsed through the sauce
 float dep=sH-gH;vec3 al=c.rgb*c.rgb;if(sol&&dep>0.)sau=mix(sau,al*vec3(1.,.42,.16)*(.5+.6*dS),exp(-dep*95.)*.75);
 vec3 rS=reflect(vec3(0,0,-1),nS);float fr=.045+.5*pow(1.-nS.z,4.);vec3 colr=sau+env(rS,mix(.16,.02,oil))*fr*mix(2.1,3.,oil);
 if(sol){float bl=textureLod(M,u,3.2).z,bw=textureLod(M,u,3.2).w;float bh=bl;float bb=textureLod(M,u,5.).z;
  float ref=max(gH,sH);float ao=exp(-max(0.,max(bh,sH)-gH)*34.)*exp(-max(0.,bb-gH)*12.);
  vec2 lo2=vec2(-.52,.60)*.5*scl;float sh=1.;for(int i=1;i<4;i++){float t=float(i)*.0085;float g2=texture(M,u+lo2*t).z;sh*=1.-.38*smoothstep(.0,.012,g2-gH-t*.95);}
  vec3 nG=vec3(m.xy,sqrt(max(.0,1.-dot(m.xy,m.xy))));float wet=smoothstep(.0,.5,cook);nG=normalize(nG+vec3(nS.xy*.25,0.));
  float d=max(dot(nG,L),0.),wr=max((dot(nG,L)+.45)/1.45,0.);vec3 a2=al;
  vec3 gc=a2*(.24*ao+(1.05*mix(d,wr,.55))*sh*mix(.45,1.,ao));gc+=a2*a2*vec3(1.,.5,.3)*.42*wr*ao*sh;
  vec3 rG=reflect(vec3(0,0,-1),nG);gc+=env(rG,.07)*(.045+.4*pow(1.-nG.z,4.))*mix(.7,2.1,wet)*sh*ao;gc+=wet*vec3(.10,.014,.0)*wr*ao;
  float mn=smoothstep(-.001,.0075,gH-sH);vec3 coat=mix(gc,gc*vec3(1.05,.52,.22)+vec3(.05,.004,0.),(1.-smoothstep(.0,.022,gH-sH))*.8*(sH>.0?1.:.35));
  colr=mix(colr,coat,mn);}
 // pot: shade under the far wall, glow by the near one
 float wall=smoothstep(.62,1.,dot(w,normalize(vec2(-.6,.62))));colr*=1.-.62*wall*wall-.35*smoothstep(.95,1.,rr);
 float ss=length((sd-vec2(.05,-.06))*vec2(1.,1.));colr*=1.-.34*sp.z*exp(-pow(ss/.16,2.));
 colr*=1.04;colr=colr*(1.+colr*.10)/(1.+colr*.40);colr=mix(colr,colr*colr*1.9,.16);colr=pow(max(colr,0.),vec3(1./2.2));colr=mix(vec3(dot(colr,vec3(.3,.59,.11))),colr,1.06);
 float al2=smoothstep(1.002,.992,rr);o=vec4(colr*al2,al2);}`;
function prog(v,f){const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(P,h)}gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P));const u={},n=gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(P,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(P,a)}return{P,u}}
const pA=prog(vs,fsA),pB=prog(vs,fsB),pC=prog(vsC,fsC);
const va=gl.createVertexArray();gl.bindVertexArray(va);const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const data=new Float32Array(N*8),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);for(const l of[1,2]){gl.enableVertexAttribArray(l);gl.vertexAttribDivisor(l,1)}
const at=i=>{gl.vertexAttribPointer(1,4,gl.FLOAT,false,32,i*32);gl.vertexAttribPointer(2,4,gl.FLOAT,false,32,i*32+16)};
const tex=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t};
const tH=tex(),tC=tex(),tM=tex(),fA=gl.createFramebuffer(),fB=gl.createFramebuffer(),dep=gl.createRenderbuffer();let W=0,WH=0;const scl=.985;
gl.bindTexture(gl.TEXTURE_2D,tC);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
function size(n){n=Math.round(n/2)*2;if(n===W)return;W=n;WH=W;G.width=G.height=W;out.width=out.height=W;
 gl.bindTexture(gl.TEXTURE_2D,tH);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,WH,WH,0,gl.RGBA,gl.HALF_FLOAT,null);gl.bindTexture(gl.TEXTURE_2D,tC);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,W,W,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindTexture(gl.TEXTURE_2D,tM);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,W,W,0,gl.RGBA,gl.HALF_FLOAT,null);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fA);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tH,0);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tC,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,gl.TEXTURE_2D,tM,0);gl.bindRenderbuffer(gl.RENDERBUFFER,dep);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,W,W);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,dep);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1])}
let om=0,px=.45,py=0,t=0;const bub=new Float32Array(40),bl=Array.from({length:10},()=>({a:9,l:1}));
const st={p:0,sp:1};
// p: 0..1 progress. rice falls .13-.43, sauce soaks in .4-1
function step(dt,sx,sy){dt=Math.min(dt,.04);t+=dt;let vx=(sx-px)/dt,vy=(sy-py)/dt;const vl=Math.hypot(vx,vy),mx=3.2;if(vl>mx){vx*=mx/vl;vy*=mx/vl}px=sx;py=sy;
 const p=st.p,soak=Math.max(0,Math.min(1,(p-.42)/.5)),thick=1-.5*soak;
 om+=((sx*vy-sy*vx)*1.15*thick-om*1.5)*dt*1.6;const s2=.045,rain=Math.max(0,Math.min(1,(p-.13)/.30));
 for(let i=0;i<N;i++){const k=K[i];
  if(k===2){if(!F[i]){if(B0[i]<rain){F[i]=.02}else continue}if(F[i]<1){F[i]=Math.min(1,F[i]+dt*4.5);continue}Z[i]+=(Z0[i]-Z[i])*dt*(.25+soak*1.3)}
  else if(k>2){const zt=soak>0?Z0[i]:Z[i];Z[i]+=(zt-Z[i])*dt*soak}
  let x=X[i],y=Y[i];const r2=x*x+y*y,pr=om*(1-.55*r2),dx=x-sx,dy=y-sy,d2=dx*dx+dy*dy;let ux=-y*pr,uy=x*pr;
  if(d2<.5){const g=Math.exp(-d2/(2*s2)),c=vx*dy-vy*dx;ux+=g*(vx-c*dy/s2)*.85;uy+=g*(vy+c*dx/s2)*.85;
   if(d2<.028&&k>0&&(k!==2||soak<.35||Z[i]>.05)){const d=Math.sqrt(d2)+.001,f=(.167-d)*7*st.sp;ux+=dx/d*f;uy+=dy/d*f}
   A[i]+=g*(vx*dy-vy*dx)*-3*dt}
  A[i]+=pr*dt;const j=.012+vl*.006;ux+=(Math.random()-.5)*j;uy+=(Math.random()-.5)*j;
  x+=ux*dt;y+=uy*dt;const rr=Math.hypot(x,y),lim=k===6?.84:k===2?1:.985;if(rr>lim-(k===2?T[i]*.012:0)){x*=lim/rr;y*=lim/rr;if(k===0||k===2){x*=1-Math.random()*.03;y*=1-Math.random()*.03}}X[i]=x;Y[i]=y}
 bl.forEach((b,i)=>{b.a+=dt/b.l;if(b.a>1.15&&Math.random()<dt*(1.5-1.45*soak)){const a=Math.random()*TAU,r=Math.sqrt(Math.random())*.9;b.a=0;b.l=.5+Math.random()*.7;b.x=r*Math.cos(a);b.y=r*Math.sin(a);b.r=.014+Math.random()*.03}
  if(b.a<1.1){const q=om*dt,nx=b.x-b.y*q;b.y+=b.x*q;b.x=nx}bub.set([b.x||0,b.y||0,(b.r||.02)*Math.min(1,.35+b.a),b.a<1?Math.min(1,b.a*4)*(1-soak):0],i*4)})}
function draw(){const p=st.p,soak=Math.max(0,Math.min(1,(p-.42)/.5)),cook=Math.max(0,Math.min(1,(p-.3)/.62)),level=.102-.135*soak*soak*(3-2*soak)+.018*Math.max(0,Math.min(1,(p-.13)/.30));
 for(let i=0,j=0;i<N;i++,j+=8){data[j]=X[i];data[j+1]=Y[i];data[j+2]=A[i];data[j+3]=Z[i];data[j+4]=S[i];data[j+5]=K[i];data[j+6]=T[i];data[j+7]=F[i]}
 gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,data);
 gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.bindFramebuffer(gl.FRAMEBUFFER,fA);gl.viewport(0,0,WH,WH);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(pA.P);gl.uniform1f(pA.u.pass,0);gl.uniform1f(pA.u.scl,scl);at(0);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,NP+NO);
 gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,fB);gl.viewport(0,0,W,W);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(pB.P);gl.uniform1f(pB.u.pass,1);gl.uniform1f(pB.u.scl,scl);gl.uniform1f(pB.u.cook,cook);at(NP+NO);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,NG+NB);
 gl.disable(gl.DEPTH_TEST);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tH);gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tC);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tM);gl.generateMipmap(gl.TEXTURE_2D);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(pC.P);const u=pC.u;gl.uniform1i(u.H,0);gl.uniform1i(u.C,1);gl.uniform1i(u.M,2);gl.uniform1f(u.scl,scl);gl.uniform1f(u.level,level);gl.uniform1f(u.cook,cook);gl.uniform1f(u.time,t);gl.uniform1f(u.px,1/WH);gl.uniform3f(u.sp,px,py,st.sp);gl.uniform4fv(u.bub,bub);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.activeTexture(gl.TEXTURE0);
 ctx.clearRect(0,0,W,W);ctx.drawImage(G,0,0)}
const di=gl.getExtension('WEBGL_debug_renderer_info'),soft=/swiftshader|llvmpipe|software|basic render/i.test(di?gl.getParameter(di.UNMASKED_RENDERER_WEBGL):'');
return{soft,step,draw,size,reset,st,get w(){return W}}};
