/* A bowl of dip you can drag a tortilla chip through. Drawn live, no libraries. */
(()=>{const hero=document.querySelector('.hero'),cv=document.querySelector('.hero canvas'),spot=document.querySelector('.spot'),W=window.Dip={live:false,frames:0};let gl;
try{gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'})}catch(e){}
if(gl&&/swiftshader|llvmpipe|software/i.test((e=>e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):'')(gl.getExtension('WEBGL_debug_renderer_info'))))gl=null;
if(!gl||!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,T=512,A=.84;
const V=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`,H=`#version 300 es
precision highp float;precision highp sampler2D;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
const float CL=.62;
float tri(vec2 q){q.y-=CL*.62;q.y=-q.y;const float k=1.7320508;float r=CL*.52-.05;q.x=abs(q.x)-r;q.y=q.y+r/k;if(q.x+k*q.y>0.)q=vec2(q.x-k*q.y,-k*q.x-q.y)/2.;q.x-=clamp(q.x,-2.*r,0.);return -length(q)*sign(q.y)-.05;}
`,SIM=H+`uniform sampler2D s;uniform vec4 c,m;uniform float init,kind;out vec4 o;const float A=${A};
float fl(float a,float b){float g=b-a,y=.0016;return sign(g)*max(0.,abs(g)-y)*.20+g*.018;}
void main(){vec2 uv=gl_FragCoord.xy/${T}.,p=(uv*2.-1.)*A;float e=1./${T}.;
if(init>.5){float r=length(p),t=atan(p.y,p.x),q=r*15.-t+.7*vn(p*2.6);float w=sin(q);float h=(w*.5+.5)*(w*.5+.5)*.034*smoothstep(.80,.5,r)*smoothstep(.0,.12,r)+.010*vn(p*3.)+.016*exp(-r*r*50.);if(kind>1.5)h=h*.9+.030*fb(p*5.);o=vec4(h,0,0,0);return;}
vec4 z=texture(s,uv);vec2 v=m.xy;float d=length(p-c.xy),w=exp(-d*d/.012)*m.w;vec4 b=texture(s,(p-v*w*.85)/A*.5+.5);z.ba=b.ba+v*w*.85;z.r=mix(z.r,b.r,.5*w);
float h=z.r;h+=fl(h,texture(s,uv+vec2(e,0)).r)+fl(h,texture(s,uv-vec2(e,0)).r)+fl(h,texture(s,uv+vec2(0,e)).r)+fl(h,texture(s,uv-vec2(0,e)).r);
if(m.w>0.){float ca=cos(c.w),sa=sin(c.w);vec2 q=p-c.xy;q=vec2(ca*q.x+sa*q.y,-sa*q.x+ca*q.y);float k=tri(q),deep=smoothstep(.36,.0,q.y);float in_=smoothstep(.025,-.03,k)*deep*m.w;h=mix(h,-.105*deep-.01,in_*.5);
float sp=length(v),fr=sp>1e-5?dot(normalize(p-c.xy+1e-5),v/sp):0.;float ring=smoothstep(-.0,.03,k)*exp(-max(k,0.)*max(k,0.)/.0035)*deep;h+=ring*(.35+.9*max(fr,0.))*min(sp,.03)*1.35*m.w;}
h=clamp(h,-.13,.085);z.r=h;o=z;}`,FS=H+`uniform sampler2D s;uniform vec2 C;uniform float R,HH,K,O,T;uniform vec4 c,e;uniform vec4 pile[5];out vec4 o;const float A=${A},a=.79;const vec3 L=normalize(vec3(-.52,-.60,.62));
float dipH(vec2 p){vec2 u=p/A*.5+.5;float x=1.2/${T}.;float h=(texture(s,u).r*2.+texture(s,u+vec2(x,0)).r+texture(s,u-vec2(x,0)).r+texture(s,u+vec2(0,x)).r+texture(s,u-vec2(0,x)).r)/6.;return h+.05*smoothstep(a-.07,a+.01,length(p));}
float win(vec3 r){vec2 q=(r.xy-vec2(-.42,-.50))/max(r.z+.25,.05)*1.25;vec2 b=smoothstep(vec2(.34,.40),vec2(.26,.32),abs(q));return b.x*b.y*(1.-.75*smoothstep(.035,.015,abs(q.x))-.0)*step(0.,r.z);}
vec3 lit(vec3 col,vec3 deep,vec3 n,float sh,float occ,float gz){float d=dot(n,L),w=clamp(d*.72+.28,0.,1.);vec3 x=mix(deep,col,clamp(w*1.15,0.,1.))*(w*mix(.42,1.12,sh)+.24)*occ;vec3 r=vec3(2.*n.z*n.xy,2.*n.z*n.z-1.);x+=gz*win(r)*vec3(1.,.97,.9)*mix(.25,1.,sh)*(.35+.65*pow(1.-n.z,.7)+.15);x+=gz*.5*pow(max(dot(normalize(L+vec3(0,0,1)),n),0.),90.)*sh;return x;}
void bits(vec2 q,out vec3 col,out float cov,out float bu){col=vec3(0);cov=0.;bu=0.;for(int k=0;k<2;k++){float g=k==0?9.:15.;vec2 Q=q*g+float(k)*17.3,i=floor(Q);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 j=i+vec2(x,y),r=h2(j+3.7*float(k));if(h1(j+9.1)>(k==0?.36:.42))continue;vec2 d=Q-j-.2-.6*r;float t=r.x*6.28,ca=cos(t),sa=sin(t);d=vec2(ca*d.x+sa*d.y,-sa*d.x+ca*d.y);vec2 b=k==0?vec2(.30,.22):vec2(.30,.10+.1*r.y);float f=length(max(abs(d)-b+.13,0.))-.13+.13*(vn(Q*3.1+j)-.5);float m=smoothstep(.07,-.05,f)*(.72+.28*vn(Q*2.+4.));if(m>cov){cov=m;bu=m*(k==0?.011:.004);col=k==0?(r.y>.42?mix(vec3(.80,.13,.07),vec3(.93,.34,.16),r.x):vec3(.95,.93,.78)):mix(vec3(.10,.30,.06),vec3(.24,.45,.10),r.x);}}}}
void mat(vec2 p,vec2 q,out vec3 col,out vec3 deep,out float gs,out float bu){bu=0.;float f=fb(q*5.);if(K<.5){col=mix(vec3(1.,.93,.74),vec3(1.,.89,.64),f);deep=vec3(.93,.68,.34);gs=.7;}
else if(K<1.5){col=mix(vec3(.96,.55,.20),vec3(.90,.42,.13),f);deep=vec3(.72,.24,.06);gs=.66;vec2 i=floor(q*60.),r=h2(i);float d=length(fract(q*60.)-.25-.5*r);col=mix(col,vec3(.45,.10,.04),smoothstep(.22,.08,d)*step(.72,h1(i+4.)));}
else if(K<2.5){float g=fb(q*13.+4.);col=mix(vec3(.56,.66,.18),vec3(.84,.87,.46),smoothstep(.25,.75,g));deep=vec3(.34,.44,.08);gs=.34;bu=.040*fb(q*8.+4.)+.007*vn(q*26.);vec3 bc;float cv,bb;bits(q,bc,cv,bb);col=mix(col,bc,cv*.95);deep=mix(deep,bc*.35,cv);bu+=bb;gs+=.2*cv;}
else{float g=fb(q*6.);col=mix(vec3(.66,.40,.24),vec3(.80,.55,.36),g);deep=vec3(.38,.19,.10);gs=.42;bu=.026*g+.0035*vn(q*24.);float sk=smoothstep(.66,.74,vn(q*17.+3.));col=mix(col,vec3(.50,.26,.16),sk*.45);bu+=.003*sk;}}
/* chip: q local, y runs from the dipped corner (0) to the far edge */
vec2 loc(vec2 p,vec4 h,float sc){vec2 q=(p-h.xy)/sc;float ca=cos(h.w),sa=sin(h.w);return vec2(ca*q.x+sa*q.y,-sa*q.x+ca*q.y);}
float edge(vec2 q,float id){float t=tri(q)+.012*(vn(q*13.+id*7.)-.5)+.006*(vn(q*40.+id)-.5);return t;}
float zs(vec2 q,float id){return q.y*.40+.50*q.x*q.x*(1.-.4*sin(id*3.))+.05*sin(q.x*7.+q.y*5.+id*2.);}
float cb(vec2 q,float id){vec2 Q=q*8.+id*5.,i=floor(Q);float b=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 j=i+vec2(x,y),r=h2(j);float R0=.28+.46*r.y*r.y;vec2 dq=Q-j-r;dq+=.22*vec2(vn(Q*2.3+j),vn(Q*2.3+j+7.))-.11;float d=length(dq*vec2(1.,.78+.4*r.x))/R0;b=max(b,pow(max(1.-d*d,0.),1.6)*R0*step(.42,h1(j+2.)));}return b;}
vec4 chip(vec2 p,vec2 q,float ang,float id,float sh,float coat,float bite,float px){float d=edge(q,id);if(bite>0.){float r=bite*.80,b=length(q-vec2(0,-.06))-r;float an=atan(q.x,q.y+.06);b+=-.03*abs(sin(an*7.+id));d=max(d,-b);}
float cv=smoothstep(px,-px,d);if(cv<=0.)return vec4(0);float ep=.006;
float cw=coat-.03+.05*sin(q.x*17.+id)*.6+.05*vn(q*11.+id)-q.y;float th=smoothstep(-.004,.035,cw)*step(.001,coat);
#define F(z) (zs(z,id)+.024*cb(z,id)+.010*fb(z*34.+id))
float f0=F(q);vec2 g=vec2(F((q+vec2(ep,0)))-f0,F((q+vec2(0,ep)))-f0)/ep;
vec3 c1,dp;float gs=.10,bu,bb=cb(q,id);float n=fb(q*7.+id*3.);c1=mix(vec3(.97,.76,.36),vec3(.90,.60,.22),n);c1=mix(c1,vec3(.64,.33,.09),smoothstep(.10,.42,bb)*.62);c1=mix(c1,vec3(.55,.26,.07),smoothstep(-.035,.0,d)*.55);c1*=.93+.14*vn(q*75.);dp=c1*vec3(.62,.45,.30);
vec2 i=floor(q*46.),r=h2(i+id);float st=length(fract(q*46.)-.3-.4*r);c1=mix(c1,vec3(1.,.98,.93),smoothstep(.24,.14,st)*step(.86,h1(i+1.3+id)));
if(th>0.){vec3 mc,md;float mg,mb,q2;mat(q,q*1.+2.,mc,md,mg,mb);c1=mix(c1,mc,th);dp=mix(dp,md,th);gs=mix(gs,mg,th);float cw2=coat-.03+.05*sin((q.x+ep)*17.+id)*.6+.05*vn((q+vec2(ep,0))*11.+id)-q.y,cw3=coat-.03+.05*sin(q.x*17.+id)*.6+.05*vn((q+vec2(0,ep))*11.+id)-q.y-ep;
#define G(z,k) (.05*sqrt(clamp(z,0.,.11)/.11)*smoothstep(.0,-.05,k)+.02*fb(q*9.))
vec2 gg=vec2(G(cw2,edge(q+vec2(ep,0),id))-G(cw,d),G(cw3,edge(q+vec2(0,ep),id))-G(cw,d))/ep;g=mix(g,vec2(zs(q+vec2(ep,0),id)-zs(q,id),zs(q+vec2(0,ep),id)-zs(q,id))/ep*.7+gg,th);}
float ca=cos(ang),sa=sin(ang);g=vec2(ca*g.x-sa*g.y,sa*g.x+ca*g.y);vec3 nn=normalize(vec3(-g,1.));float oc=mix(1.,.8,smoothstep(-.02,0.,d));return vec4(lit(c1,dp,nn,sh,oc,gs),cv);}
void main(){vec2 fc=vec2(gl_FragCoord.x,HH-gl_FragCoord.y),p=(fc-C)/R;float px=.8/R;vec2 S=-L.xy/L.z;vec2 b=p-vec2(O,0);float r=length(b);vec3 col=vec3(0);float al=0.;
/* bowl shadow on the table */
{vec2 q=b-S*.20;float d=length(q);al=.55*smoothstep(1.10,.90,d);al=max(al,.5*smoothstep(1.10,.98,r));}
/* chips on the table */
for(int i=0;i<5;i++){vec4 h=pile[i];if(length(p-h.xy)>1.0)continue;float id=float(i)+1.;vec2 q=loc(p-S*(.02+.05),h,1.);float k=smoothstep(.05,-.05,edge(q,id))*.5;al=al+(1.-al)*k;col*=1.-k;q=loc(p,h,1.);vec4 k2=vec4(0);if(edge(q,id)<px*2.){float bs=1.-smoothstep(1.02,.93,length(b-S*(.20-zs(q,id)*.6)));k2=chip(p,q,h.w,id,bs,0.,0.,px);}col=mix(col,k2.rgb,k2.a);al=mix(al,1.,k2.a);}
vec2 hq=loc(p,c,e.x);float lift=c.z,cz=1e3;
/* shadow of the held chip */
float cs=0.;if(e.w>.0){float zt=max(lift,0.)+.02;vec2 q=loc(p-S*zt,c,e.x);zt=max(lift+min(zs(q,0.),.34)*.9,0.)+.01;if(r<a)zt+=.03;q=loc(p-S*zt,c,e.x);float bl=.012+.10*max(lift,0.)+.05*max(q.y,0.);float d=edge(q,0.);if(e.z>0.)d=max(d,-(length(q-vec2(0,-.06))-e.z*.8));cs=smoothstep(bl,-bl,d)*.85*e.w;if(lift<0.&&r<a)cs*=smoothstep(-.02,.10,q.y);}
if(r<1.+px*2.){vec3 bc;float sh;
if(r<a+.004){vec2 u=b;float x=.006;float h=dipH(u);vec2 dp=texture(s,u/A*.5+.5).ba;vec2 q=u-dp*(K>1.5?.16:1.);vec3 mc,md;float gs,bu,b1,b2,t1;vec3 d1,d2;mat(u,q,mc,md,gs,bu);float hx=dipH(u+vec2(x,0)),hy=dipH(u+vec2(0,x));if(K>1.5){vec3 _a,_b;float _g;mat(u,q+vec2(x,0),_a,_b,_g,b1);mat(u,q+vec2(0,x),_a,_b,_g,b2);}else{b1=b2=bu=0.;}
vec2 g=vec2(hx+b1-h-bu,hy+b2-h-bu)/x;vec3 n=normalize(vec3(-g*1.15,1.));
sh=smoothstep(a+.02,a-.06,length(u-S*(-.125+h)));float sh2=1.;for(int k=1;k<5;k++){float t=float(k)*.022;sh2=min(sh2,1.-smoothstep(.0,.03,dipH(u-S*t)-h-t*.95));}sh=min(sh,.42+.58*sh2);sh*=1.-cs;float oc=clamp(1.+h*2.2,.74,1.05)*mix(1.,.72,smoothstep(a-.10,a,r));bc=lit(mc,md,n,sh,oc,gs);bc=mix(bc,md*.75,smoothstep(a-.012,a+.004,r)*.6);}
else bc=vec3(0);
if(r>a-.004){float t=(r-a)/(1.-a);vec2 dr=b/r;float gv=sin(t*3.1416*5.)*.16*smoothstep(.12,.3,t)*smoothstep(1.,.85,t);float sl=mix(-1.3,.30,smoothstep(0.,.35,t))+1.1*smoothstep(.84,1.,t)+gv;vec3 n=normalize(vec3(dr*sl,1.));vec3 g0=K<.5?vec3(.80,.15,.12):K<1.5?vec3(.10,.24,.62):K<2.5?vec3(.98,.72,.12):vec3(.95,.90,.80);g0*=.94+.10*fb(b*22.);sh=smoothstep(1.06,.98,t+0.)*1.;float inn=smoothstep(.0,.30,t);sh=min(sh,mix(smoothstep(a+.10,a-.02,length(b-S*(-.10*(1.-t)))),1.,inn));sh*=1.-cs;vec3 rc=lit(g0,g0*g0*.55,n,sh,mix(.55,1.,smoothstep(0.,.22,t)),.5);bc=mix(bc,rc,smoothstep(a-.004,a+.004,r));}
float k=smoothstep(1.+px,1.-px,r);col=mix(col,bc,k);al=mix(al,1.,k);}
{if(lift<.02)cs*=.35;float k=r<1.?0.:cs*.6*(1.-al);if(r>=1.&&al>.99)col*=1.-cs*.55;al+=k;}
/* the held chip */
if(e.w>0.){float d=edge(hq,0.);if(d<px*3.){float z=lift+zs(hq,0.);float vis=1.;if(r<a&&lift<.0)vis=smoothstep(-.006,.010,z-dipH(b)*.8);vec4 k=chip(p,hq,c.w,0.,1.,e.y,e.z,px/e.x);k.a*=vis*e.w;col=mix(col,k.rgb,k.a);al=mix(al,1.,k.a);}}
col=pow(clamp(col,0.,1.),vec3(.94));o=vec4(col*step(.001,al)*1.,al);}`;
const P=(f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h))}gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);const u={};return gl.getProgramParameter(p,gl.LINK_STATUS)?{p,u:n=>u[n]??(u[n]=gl.getUniformLocation(p,n))}:null};
const ps=P(SIM),pd=P(FS);if(!ps||!pd)return;
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const tx=[0,1].map(()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,T,T,0,gl.RGBA,gl.HALF_FLOAT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f}});
if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!=gl.FRAMEBUFFER_COMPLETE)return;
let w=0,h=0,dpr=1,cx=0,cy=0,R=1,K=0,want=0,ox=0,sw=0,raf=0,last=0,seen=true,hot=0,eaten=0;
const REST=[.62,-.70,.20,.70],c={x:.62,y:-.70,z:.20,a:.70,px:.62,py:-.70},s={mode:'rest',t:0,coat:0,bite:0,sc:1,vis:1,tx:0,ty:0,from:null};
const sim=(init,vx=0,vy=0,on=0)=>{gl.useProgram(ps.p);gl.bindFramebuffer(gl.FRAMEBUFFER,tx[1].f);gl.viewport(0,0,T,T);gl.bindTexture(gl.TEXTURE_2D,tx[0].t);gl.uniform1i(ps.u('s'),0);gl.uniform1f(ps.u('init'),init);gl.uniform1f(ps.u('kind'),K);gl.uniform4f(ps.u('c'),c.x-ox,c.y,0,c.a);gl.uniform4f(ps.u('m'),vx,vy,0,on);gl.drawArrays(gl.TRIANGLES,0,3);tx.reverse()};
let pile=[];
const draw=()=>{W.frames++;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.useProgram(pd.p);gl.bindTexture(gl.TEXTURE_2D,tx[0].t);gl.uniform1i(pd.u('s'),0);gl.uniform2f(pd.u('C'),cx*dpr,cy*dpr);gl.uniform1f(pd.u('R'),R*dpr);gl.uniform1f(pd.u('HH'),cv.height);gl.uniform1f(pd.u('K'),K);gl.uniform1f(pd.u('O'),ox);gl.uniform4f(pd.u('c'),c.x,c.y,c.z,c.a);gl.uniform4f(pd.u('e'),s.sc,s.coat,s.bite,s.vis);gl.uniform4fv(pd.u('pile'),pile.flat());gl.drawArrays(gl.TRIANGLES,0,3)};
const E=t=>t<0?0:t>1?1:t*t*(3-2*t),lerp=(a,b,t)=>a+(b-a)*t,emit=(n,d)=>hero.dispatchEvent(new CustomEvent(n,{detail:d}));
const fresh=()=>{s.coat=0;s.bite=0;s.sc=1;s.vis=1};
const eat=()=>{s.mode='eat';s.t=0;s.from=[c.x,c.y,c.z,c.a]};
W.spot=(x,y)=>[cx+x*R,cy+y*R];W.R=()=>R;
W.state=()=>({mode:s.mode,dip:K,want,eaten,coat:+s.coat.toFixed(2),moving:!!raf});
W.go=i=>{if(i===want&&!sw)return;want=i;if(RM){K=i;sim(1);if(s.mode!='rest'){s.mode='rest';fresh();[c.x,c.y,c.z,c.a]=REST}emit('dip',K);draw();return}if(s.mode=='auto'||s.mode=='drag'){s.mode='rest0';s.t=0;s.from=[c.x,c.y,c.z,c.a]}if(!sw){sw=1e-6}run()};
W.dunk=(x=-.1,y=.1)=>{if(RM){fresh();const g=i=>[lerp(.34,-.44,i),lerp(-.16,.30,i)+.14*Math.sin(i*5.2)];c.z=-.09;c.a=.55;for(let i=0;i<=40;i++){const q=g(i/40);const vx=q[0]-c.x,vy=q[1]-c.y;c.x=q[0];c.y=q[1];if(i)sim(0,vx,vy,1);else sim(0,0,0,1)}for(let i=0;i<30;i++)sim(0);[c.x,c.y,c.z,c.a]=REST;s.coat=.30;s.mode='rest';eaten++;draw();return}
if(s.mode=='eat')fresh();s.mode='auto';s.t=0;s.from=[c.x,c.y,c.z,c.a];s.tx=x;s.ty=y;run()};
const step=dt=>{let busy=false;
if(sw>0){sw+=dt;const D=.42;if(sw<D){const q=sw/D;ox=q*q*(cv.width/dpr-cx+R*1.4)/R}else{if(K!=want){K=want;sim(1);emit('dip',K)}const q=Math.min(1,(sw-D)/.75),b=1-Math.pow(1-q,4);ox=(1-b)*(cv.width/dpr-cx+R*1.4)/R;if(q>=1){ox=0;sw=want==K?0:1e-6}}busy=true}
const x0=c.x,y0=c.y;let on=0;s.t+=dt;const inb=Math.hypot(c.x-ox,c.y)<.80;
if(s.mode=='drag'){const k=1-Math.exp(-dt*26);c.x+=(s.tx-c.x)*k;c.y+=(s.ty-c.y)*k;const r=Math.hypot(c.x,c.y);if(r<1.05&&r>.70&&Math.hypot(s.tx,s.ty)<1.0){const q=.70/r;c.x*=q;c.y*=q}const dz=r<.92&&sw==0?-.09:.16;c.z+=(dz-c.z)*(1-Math.exp(-dt*13));busy=true}
else if(s.mode=='auto'){const t=s.t,f=s.from;if(t<.42){const k=E(t/.42);c.x=lerp(f[0],s.tx+.30,k);c.y=lerp(f[1],s.ty-.16,k);c.z=lerp(f[2],-.09,k*k)}else if(t<1.45){const k=(t-.42)/1.03,j=E(k);c.x=lerp(s.tx+.30,s.tx-.34,j);c.y=s.ty-.16+.42*Math.sin(j*2.3);c.z=-.09;const r=Math.hypot(c.x,c.y);if(r>.70){c.x*=.70/r;c.y*=.70/r}}else eat();busy=true}
else if(s.mode=='eat'){const t=s.t,f=s.from,k=E(t/.75);c.x=lerp(f[0],-.05,k);c.y=lerp(f[1],-.30,k);c.z=lerp(f[2],.62,k);c.a=lerp(f[3],.35,k);s.sc=1+.30*k;const g=.30;s.bite=t<1.15?0:t<1.55?g:t<1.95?g*2:t<2.3?g*2.9:9;if(s.bite>2){eaten++;emit('eaten',eaten);fresh();s.mode='rest0';s.t=0;const q=pile[1];s.from=[q[0],q[1],.02,q[3]]}busy=true}
else if(s.mode=='rest0'){const k=E(s.t/.7),f=s.from;c.x=lerp(f[0],REST[0],k);c.y=lerp(f[1],REST[1],k);c.z=lerp(f[2],REST[2],k)+.25*Math.sin(k*3.14);c.a=lerp(f[3],REST[3],k);if(k>=1){s.mode='rest';if(s.coat)s.coat=0}busy=true}
const vx=c.x-x0,vy=c.y-y0,sp=Math.hypot(vx,vy);
if(s.mode=='drag'&&sp>.0006){const want_=.70+Math.max(-.7,Math.min(.7,-vx*26));c.a+=(want_-c.a)*(1-Math.exp(-dt*7))}if(s.mode=='auto'&&s.t>.3)c.a+=(1.0-c.a)*(1-Math.exp(-dt*5));
if(c.z<.0&&inb&&sw==0){on=Math.min(1,-c.z/.07);s.coat+=(.30-s.coat)*(1-Math.exp(-dt*7));hot=1.6}
if(hot>0||on){hot-=dt;const n=on?Math.min(8,Math.max(2,Math.ceil(sp/.012))):2;if(on){const X=c.x,Y=c.y;for(let i=1;i<=n;i++){c.x=lerp(x0,X,i/n);c.y=lerp(y0,Y,i/n);sim(0,vx/n,vy/n,on)}c.x=X;c.y=Y}else for(let i=0;i<n;i++)sim(0);busy=true}
return busy};
const loop=n=>{raf=0;if(!W.live||!seen||document.hidden){last=0;return}const dt=Math.min(.034,last?(n-last)/1000:.016);last=n;const b=step(dt);draw();if(b)raf=requestAnimationFrame(loop);else last=0};
const run=()=>{if(!raf&&W.live)raf=requestAnimationFrame(loop)};
const place=()=>{const H=hero.getBoundingClientRect(),q=spot.getBoundingClientRect();w=H.width;h=H.height;dpr=Math.min(devicePixelRatio||1,1.75,Math.sqrt(3.4e6/(w*h)));const X=Math.round(w*dpr),Y=Math.round(h*dpr);if(cv.width!=X||cv.height!=Y){cv.width=X;cv.height=Y}cx=q.left-H.left+q.width/2;cy=q.top-H.top+q.height/2;R=Math.min(q.width,q.height)/2;const n=q.width<520;pile=n?[[-1.02,1.02,0,-2.3],[1.10,.62,0,.9],[9,9,0,0],[9,9,0,0],[9,9,0,0]]:[[1.02,.98,0,2.6],[.78,1.16,0,-.5],[1.30,.55,0,.9],[-1.02,1.02,0,-2.2],[9,9,0,0]]};
new ResizeObserver(()=>{place();if(W.live){draw();run()}}).observe(hero);
/* pointer */
let id=null,st=null;const loc=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left-cx)/R,(e.clientY-b.top-cy)/R]};
hero.addEventListener('pointerdown',e=>{if(!W.live||e.button||e.target.closest('a,button'))return;const q=loc(e);if(Math.hypot(...q)>1.45)return;st={q,x:e.clientX,y:e.clientY,t:performance.now(),touch:e.pointerType!='mouse',on:false};id=e.pointerId;if(!st.touch){e.preventDefault();grab(q)}});
const grab=q=>{st.on=true;if(RM)return;try{hero.setPointerCapture(id)}catch(e){}if(s.mode=='eat'||s.mode=='rest0')fresh();s.mode='drag';s.tx=q[0];s.ty=q[1];hero.classList.add('grab');emit('used');run()};
hero.addEventListener('pointermove',e=>{if(!st||e.pointerId!=id)return;const q=loc(e);if(!st.on){if(Math.abs(e.clientX-st.x)>7||t0&&t0[2]==1)grab(q);else return}s.tx=q[0];s.ty=q[1];run()});
const up=e=>{if(!st||e.pointerId!=id)return;const k=st;st=null;id=null;hero.classList.remove('grab');const tap=Math.hypot(e.clientX-k.x,e.clientY-k.y)<8&&performance.now()-k.t<350;if(e.type=='pointerup'&&tap){emit('used');const r=Math.hypot(...k.q),m=r>.45?.45/r:1;W.dunk(k.q[0]*m,k.q[1]*m);return}if(RM||!k.on)return;if(s.coat>.08&&e.type=='pointerup')eat();else{s.mode='rest0';s.t=0;s.from=[c.x,c.y,c.z,c.a]}run()};
/* a sideways or slanted start belongs to the chip, a swipe up or down scrolls the page */
let t0=null;hero.addEventListener('touchstart',e=>{t0=e.touches.length==1?[e.touches[0].clientX,e.touches[0].clientY,0]:null},{passive:true});hero.addEventListener('touchmove',e=>{if(!t0||!st||RM)return;const a=Math.abs(e.touches[0].clientX-t0[0]),b=Math.abs(e.touches[0].clientY-t0[1]);if(!t0[2]&&a+b>3)t0[2]=a>b*.6?1:-1;if(t0[2]==1&&e.cancelable)e.preventDefault()},{passive:false});
hero.addEventListener('pointerup',up);hero.addEventListener('pointercancel',up);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;run()}).observe(hero);document.addEventListener('visibilitychange',run);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();W.live=false;document.documentElement.classList.remove('live')});
place();sim(1);W.live=true;document.documentElement.classList.add('live');draw();run()})();
