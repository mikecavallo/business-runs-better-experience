/* The view from the caboose: one line of track, six stops, 68 million years. */
(()=>{
const stage=document.querySelector('.stage'),cv=stage.querySelector('canvas'),STOPS=[0,7,14,21,28,35],LAND=17.6;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=window.Ride={cam:35,to:5,at:5,live:false,moving:false,t:0,onmove:null,onstop:null,STOPS};
const gl=cv.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;

/* travel works with or without the drawing */
let a=0,b=0,t0=0,dur=0,drag=null;
R.go=(i,now)=>{i=clamp(i,0,5);R.to=i;a=R.cam;b=STOPS[i];const d=Math.abs(b-a)/7;if(still||!R.live){R.cam=b;R.at=i;R.moving=false;R.onmove&&R.onmove();R.onstop&&R.onstop();R.paint&&R.paint();return}
 dur=clamp(1700+1150*d,900,6200);t0=now||performance.now();R.moving=true;R.wake&&R.wake()};
const nearest=()=>STOPS.reduce((m,s,i)=>Math.abs(s-R.cam)<Math.abs(STOPS[m]-R.cam)?i:m,0);R.nearest=nearest;
if(!gl){return}

const HEAD='#version 300 es\nprecision highp float;';
const NOISE=`float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}`;
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,HEAD+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const q=gl.getActiveUniform(p,i).name;u[q]=gl.getUniformLocation(p,q)}return{p,u}};
/* s = screen, x from the window's middle, y 0 at its foot and 1 at its top */
const FULL='in vec2 q;uniform float A;out vec2 s;void main(){s=vec2((q.x-.5)*A,q.y);gl_Position=vec4(q*2.-1.,0,1);}';
let SKY,GND,SEA,SPR;
try{
SKY=prog(FULL,`in vec2 s;out vec4 o;uniform float hz,cam,t,cloud,Z;uniform vec3 top,low,sun;uniform vec2 sp;${NOISE}
void main(){float y=abs(s.y-hz);vec2 r=s;if(s.y<hz){float d=(hz-s.y);r.x+=.05*d*sin(d*160./(.4+d*6.)-t*1.6)+.018*(n(vec2(s.x*6.,d*60.-t))-.5);y=d*1.08;}
vec3 c=mix(low,top,pow(clamp(y/(1.02-hz)*1.02,0.,1.),.62));vec2 w=vec2(r.x*.9+cam*.022+t*.006,y*2.7+.3);float f=fbm(w*vec2(1.5,2.6))*.72+.28*fbm(w*7.);float k=smoothstep(.62-cloud*.34,.86-cloud*.18,f)*smoothstep(.0,.16,y);
vec3 cl=mix(low*.92+.10,vec3(1.),smoothstep(.4,.85,fbm(w*vec2(1.5,2.6)+vec2(.10,.16))+.18));c=mix(c,mix(cl,low*.86,cloud*.62),k*(.55+.4*cloud));
float g=length(vec2(r.x-sp.x,y-sp.y));c+=sun*(.55*exp(-g*3.6)+1.3*smoothstep(.044,.034,g)*step(cloud,.6));o=vec4(c,1);}`);
GND=prog(FULL,`in vec2 s;out vec4 o;uniform float hz,cam,t,Z,land,E;uniform vec3 tint,low,sun,grass;uniform vec2 sp;${NOISE}
void main(){float d=(hz-s.y);if(d<=0.){o=vec4(0);return;}float p=d/(E*Z);float X=cam+s.x/(p*Z);float dep=1./p;vec2 g=vec2(X,dep);
float e=land+1.3*(n(vec2(dep*1.3,3.))-.5)+.25*n(vec2(dep*7.,X*3.));float isl=smoothstep(e-.05,e+.05,X);float bank=smoothstep(1.36,1.44,p+.16*(n(vec2(X*2.3,1.))-.5)+.05*n(vec2(X*17.,2.)));isl=max(isl,bank);
float px=fwidth(X)+1e-4;float fine=clamp(.02/px,0.,1.);
/* water */
float w=n(vec2(X*5.+t*.35,dep*13.-t*.9))*.6+n(vec2(X*13.-t*.5,dep*31.+t*1.3))*.4;float wf=clamp(p*2.4,0.,1.);vec3 wc=mix(low*.92,tint,.38+.42*p*.7);wc+=(w-.5)*.20*wf*(low+.25);
float gl=exp(-abs(s.x-sp.x)*(5.+6.*p))*smoothstep(.60,.80,w+.10);wc+=sun*gl*.9*wf;float wa=mix(.18,.80,smoothstep(.0,.95,p))+(w-.5)*.32*wf;
/* grass and leaf litter, in true perspective */
float a=fbm(g*vec2(2.2,3.)),b2=mix(.5,n(g*vec2(30.,20.)),fine);float bl=mix(.5,n(vec2(X*64.,s.y*150.+a*6.)),clamp(.007/px,0.,1.));vec3 gc=grass*(.55+.62*a+.35*(b2-.5)+.62*(bl-.5));gc=mix(gc,vec3(.40,.31,.20)*(.55+.6*b2)*(low*.5+.5),smoothstep(.60,.76,a)*.55);
float hzf=exp(-p*7.);gc=mix(gc,low*.72,hzf*.6);gc*=mix(1.,.62,smoothstep(1.2,1.7,p));
float rim=smoothstep(.16,.0,abs(X-e))*(1.-bank);wc=mix(wc,wc*.62,rim*.6);
o=mix(vec4(wc,clamp(wa,0.,1.)),vec4(gc,1),isl);}`);
SEA=prog(FULL,`in vec2 s;out vec4 o;uniform float t,line,cam,A;${NOISE}
void main(){float k=line+.012*sin(s.x*5.+t*1.7+cam*3.)+.007*sin(s.x*13.-t*2.6)+.02*(n(vec2(s.x*3.+cam*2.,t*.8))-.5);if(s.y>k+.006){o=vec4(0);return;}
float d=clamp((max(line,1.)-s.y)*.8,0.,1.6);vec3 c=mix(vec3(.13,.60,.62),vec3(.008,.115,.17),pow(clamp(d,0.,1.),.62));
vec2 q=vec2(s.x+cam*.35,s.y);float an=(q.x*.62+(1.35-q.y)*.34);float r=n(vec2(an*7.+t*.10,t*.13))*n(vec2(an*17.-t*.16,4.+t*.1));r=smoothstep(.20,.75,r)*smoothstep(-.1,1.05,s.y);c+=vec3(.34,.72,.62)*r*.62;
vec2 v=vec2(q.x*7.,q.y*15.)+t*.22;float ca=abs(sin(v.x+2.4*n(v*.7+t*.3))+sin(v.y+2.6*n(v*.9-t*.2)));ca=pow(clamp(1.-ca*.62,0.,1.),5.);c+=vec3(.5,.9,.8)*ca*.30*smoothstep(.62,1.05,s.y);
for(int i=0;i<3;i++){float f=float(i);vec2 m=vec2(s.x*(9.+f*6.)+cam*(5.+4.*f)+f*3.,s.y*(9.+f*6.)+t*(.12+.05*f));vec2 id=floor(m);vec2 u=fract(m)-.5-(vec2(h(id),h(id+9.))-.5)*.7;c+=vec3(.55,.8,.75)*smoothstep(.055,.0,length(u))*.32*h(id+3.);}
float e=smoothstep(.022,.0,abs(s.y-k));c=mix(c,vec3(.80,.97,.94),e*.75);float al=smoothstep(k+.006,k-.002,s.y)*mix(.90,.992,smoothstep(0.,.30,k-s.y));o=vec4(c,al);}`);
/* pictures: c = middle of the foot on screen, z = size; swim bends them, side to side, like the living animal */
SPR=prog(`in vec2 q;uniform float A,t,flip,swim,rock;uniform vec2 c,z;out vec2 v;out float lit;void main(){vec2 p=vec2((q.x-.5)*z.x,(q.y-(swim>0.?.5:0.))*z.y);lit=1.;if(swim>0.){float u=q.x,am=(.02+.17*u*u)*z.x*swim,ph=u*6.6-t*2.3,d=am*sin(ph),sl=cos(ph);p.x=p.x*.955+d*.42;p.y*=1.+d/z.x*.9;lit=1.+.30*sl*u;}
float cs=cos(rock),sn=sin(rock);p=mat2(cs,sn,-sn,cs)*p;p.y*=flip;v=vec2(q.x,1.-q.y);vec2 s=c+p;gl_Position=vec4(s.x/A*2.,s.y*2.-1.,0,1);}`,
`in vec2 v;in float lit;out vec4 o;uniform sampler2D T;uniform float al,t,rip,blur,gray,rep,soft;uniform vec3 mul,fog;uniform float fg;void main(){vec2 u=v;u.x*=rep;if(rip>0.)u.x+=rip*sin(v.y*70.+t*2.6)*(.3+v.y*-.2+.5);vec4 c=vec4(0);
if(blur>.001){for(int i=0;i<7;i++)c+=texture(T,u+vec2((float(i)-3.)/3.*blur,0));c/=7.;}else c=texture(T,u);vec3 r=c.rgb;float g=dot(r,vec3(.3,.59,.11));r=mix(r,vec3(g*.92,g*.90,g*.84)*.86,gray*c.a/max(c.a,1e-4));r=r*mul*lit;r=mix(r,fog*c.a,fg);o=vec4(r,c.a)*al*(soft>0.?smoothstep(0.,soft,1.-v.y):1.);}`);
}catch(e){console.warn('ride',e.message);return}
const strip=gl.createVertexArray();gl.bindVertexArray(strip);const N=48,V=[];for(let i=0;i<=N;i++)V.push(i/N,0,i/N,1);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);
for(const p of[SKY,GND,SEA,SPR]){const l=gl.getAttribLocation(p.p,'q');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0)}
const quad=()=>gl.drawArrays(gl.TRIANGLE_STRIP,0,2*N+2);

const T={},names=['tree0','tree1','tree2','tree3','far','mosa','canoe','boat','depot'];
const tex=(src,rep)=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,src instanceof HTMLCanvasElement);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return{x,w:src.width,h:src.height}};
const load=n=>fetch('assets/'+n+'.webp').then(r=>{if(!r.ok)throw Error(n);return r.blob()}).then(b=>createImageBitmap(b,{premultiplyAlpha:'premultiply'})).then(i=>T[n]=tex(i,n=='far'));
const puff=()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');for(let i=0;i<26;i++){const a=i*2.4,r=26*Math.sqrt(i/26),g=x.createRadialGradient(64+r*Math.cos(a),64+r*Math.sin(a),0,64+r*Math.cos(a),64+r*Math.sin(a),30);g.addColorStop(0,'rgba(255,255,255,.15)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}return tex(c)};

/* weather along the line: sea, dawn mist, summer noon, gold evening, dull day, clear morning */
const ERA=[{top:[.16,.40,.56],low:[.62,.80,.82],sun:[.5,.5,.4],sp:[.7,.30],cloud:.35,tint:[.05,.28,.32],grass:[.20,.28,.10],mul:[1,1,1]},
{top:[.36,.50,.68],low:[1,.76,.55],sun:[1,.62,.30],sp:[.55,.13],cloud:.30,tint:[.20,.22,.27],grass:[.25,.25,.10],mul:[1.02,.88,.76]},
{top:[.10,.38,.74],low:[.68,.86,.95],sun:[.9,.85,.65],sp:[-.5,.60],cloud:.42,tint:[.06,.24,.36],grass:[.24,.35,.10],mul:[1.05,1.04,1]},
{top:[.22,.40,.66],low:[1,.80,.50],sun:[1,.66,.30],sp:[1.15,.19],cloud:.28,tint:[.16,.24,.30],grass:[.36,.35,.11],mul:[1.12,.98,.80]},
{top:[.42,.46,.50],low:[.70,.71,.69],sun:[0,0,0],sp:[0,.5],cloud:.98,tint:[.2,.24,.26],grass:[.27,.27,.15],mul:[.80,.82,.84]},
{top:[.12,.42,.80],low:[.76,.90,.97],sun:[.8,.8,.7],sp:[1.3,.5],cloud:.36,tint:[.1,.3,.42],grass:[.24,.40,.10],mul:[1.04,1.04,1.02]}];
const era=c=>{const k=clamp(c/7,0,5),i=Math.min(4,Math.floor(k)),f=ss(.22,.78,k-i),A=ERA[i],B=ERA[i+1],o={};for(const q in A)o[q]=Array.isArray(A[q])?A[q].map((v,j)=>mix(v,B[q][j],f)):mix(A[q],B[q],f);return o};
const rnd=(s=>()=>(s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),((s^s>>>14)>>>0)/4294967296))(77);
/* trees: [world x, nearness, kind, mirror, scale] kept clear of the view at each stop */
const TR=[];for(let i=0;i<96;i++){const p=.16+.62*rnd()**1.5,x=5.4+rnd()*34;if(x>16.9&&x<18.4)continue;const k=x<LAND;if(p>.42&&STOPS.some(s=>Math.abs((x-s)*p)<(s>20?1.35:.55)))continue;TR.push([x,p,i%4,rnd()<.5?-1:1,.85+.4*rnd()])}
for(const x of[4.9,8.7,9.6,11.2,12.4,15.6,16.5,18.2,19.3,22.9,23.9,25.1,26.2,29.7,30.6,32.0,33.1,36.9])TR.push([x,1.75+.5*rnd(),Math.floor(rnd()*4),1,1.2]);TR.sort((a,b)=>a[1]-b[1]);

let W=0,H=0,A=2.9,Z=1,tall=false,scale=1,HZ=.5,E=.30;
const size=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;tall=r.width/r.height<1.6;A=r.width/r.height;Z=tall?.60:1;HZ=tall?.42:.47;const d=Math.min(devicePixelRatio||1,2);let k=d*scale;const m=Math.sqrt(1.9e6/(r.width*r.height*k*k));if(m<1)k*=m;W=Math.max(2,Math.round(r.width*k));H=Math.max(2,Math.round(r.height*k));if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}};
let cur=null;const use=P=>{gl.useProgram(P.p);cur=P.u;cur.A&&gl.uniform1f(cur.A,A);cur.t&&gl.uniform1f(cur.t,R.t)},f1=(n,v)=>cur[n]&&gl.uniform1f(cur[n],v),f2=(n,v)=>cur[n]&&gl.uniform2f(cur[n],v[0],v[1]),f3=(n,v)=>cur[n]&&gl.uniform3f(cur[n],v[0],v[1],v[2]);
let vel=0,env=null;
const spr=(n,x,y,w,h,o={})=>{if(!(x+w/2>-A/2-.1&&x-w/2<A/2+.1)||!T[n])return;gl.bindTexture(gl.TEXTURE_2D,T[n].x);f2('c',[x,y]);f2('z',[w*(o.mir||1),h]);f1('al',o.al==null?1:o.al);f1('flip',o.flip||1);f1('rip',o.rip||0);f1('blur',o.blur||0);f1('gray',o.gray||0);f1('rep',o.rep||1);f1('soft',o.soft||0);f1('swim',o.swim||0);f1('rock',o.rock||0);f1('fg',o.fg||0);f3('mul',o.mul||env.mul);f3('fog',o.fog||env.low);quad()};
const place=(X,p)=>[(X-R.cam)*p*Z,HZ-p*E*Z];
const thing=(n,X,p,w,o={})=>{const[x,y]=place(X,p),k=w*p*Z,h=k*T[n].h/T[n].w,up=(o.up||0)*k;if(o.mirror)spr(n,x,y+(o.wl||0)*h-up,k,h,{...o,flip:-1,rip:.006,al:.42*(o.al==null?1:o.al)*(o.mal==null?1:o.mal),rock:-(o.rock||0)});spr(n,x,y-(o.wl||0)*h+up,k,h,o)};
const draw=()=>{
 env=era(R.cam);const c=R.cam,off=tall?0:1,trees=ss(2.6,5,c);gl.viewport(0,0,W,H);gl.disable(gl.BLEND);
 use(SKY);f1('hz',HZ);f1('cam',c);f1('Z',Z);f1('cloud',env.cloud);f3('top',env.top);f3('low',env.low);f3('sun',env.sun);f2('sp',tall?[env.sp[0]*.3,env.sp[1]]:env.sp);quad();
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 use(SPR);
 const wood=(p,h,fg,al)=>{const w=h*T.far.w/T.far.h*Z,reps=Math.ceil(A/w)+2,x0=-((c*p*Z)%w);for(let i=-1;i<reps;i++){const x=-A/2+x0+w*(i+.5);for(const fl of[-1,1])spr('far',x,HZ-p*E*Z+(fl<0?.004:-.004),w*1.002,h*Z,{flip:fl,rip:fl<0?.0008:0,al:(fl<0?.62:1)*al,fg})}};
 if(trees>0){wood(.035,.085,.62,trees);wood(.075,.13,.36,trees)}
 gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);use(GND);f1('hz',HZ);f1('E',E);f1('cam',c);f1('Z',Z);f1('land',LAND);f3('tint',env.tint);f3('low',env.low);f3('sun',env.sun);f3('grass',env.grass);f2('sp',tall?[env.sp[0]*.3,env.sp[1]]:env.sp);quad();
 gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);use(SPR);
 const bl=clamp(Math.abs(vel)*.012,0,.10);let k=0;const upto=p=>{for(;k<TR.length&&TR[k][1]<p;k++){const[X,q,n,m,s]=TR[k],fore=q>1.5;thing('tree'+n,X,q,1.187*s,{mir:m,al:trees,fg:clamp(.42-.75*q,0,.42),mirror:X<LAND-.4&&!fore&&R.cam<19,mal:ss(19,16.5,R.cam),wl:.015,blur:fore?bl*1.8:bl*q*.5,mul:fore?env.mul.map(v=>v*.5):env.mul})}};
 upto(.62);
 const bob=still?0:Math.sin(R.t*1.1)*.012;
 { const p=.86,X=14+(tall?.0:.72/p)-ss(0,60,R.t%120)*0;const[x,y]=place(X,p),w=1.42*p*Z;if(Math.abs(x)<A/2+1.2){for(let i=0;i<16;i++){const u=((R.t*.11+i/16)%1),sx=x-.045*w-w*.0+u*u*.62*Z+u*.05*Math.sin(i*2.1+R.t*.5),sy=y+w*.405+u*.34*Z;const z=(.06+.30*u)*Z;spr('puff',sx,sy-z*.4,z,z,{al:.85*(1-u)**1.4*Math.min(1,u*9),mul:[.62,.62,.64].map((v,j)=>v*env.mul[j]*1.1)})}}
  thing('boat',X,p,1.42,{mirror:true,wl:.17,rock:bob*.8,up:bob*.35})}
 const D=[21,28,35],dp=.72;D.forEach((X,i)=>{const gx=X-(tall?.04:.70)/dp,[sx,sy]=place(gx,dp);spr('puff',sx-.02*Z,sy-.05*Z,1.72*Z,.10*Z,{al:.9,mul:[0,0,0]});thing('depot',gx,dp,2.05,{gray:i==1?.82:0,mul:i==1?env.mul.map(v=>v*1.06):env.mul,blur:bl*.25,wl:.121});const G=[[1.5,1.25,.62],[1.35,1.15,.8],[1.05,1.35,.55]][i];for(let j=0;j<9;j++)spr('far',sx+(j-4)*.20*Z,sy-.03*Z,.24*Z,(i==1?.115:.06)*Z*(1+.3*Math.sin(j*2.3+i)),{rep:.09+.01*(j%3),mul:G.map((v,k)=>v*env.mul[k]),blur:bl*.05,soft:.6,mir:j%2?1:-1})});
 upto(1.2);
 thing('canoe',7-(tall?0:.70/1.22),1.22,1.02,{mirror:true,wl:.25,rock:bob*.9,up:bob*.5});
 upto(9);
 const flood=ss(4.6,1.1,c);if(flood>0){gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);use(SEA);f1('line',mix(-.06,1.18,flood));f1('cam',c);quad();gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);use(SPR);const m=ss(2.6,.9,c);
  if(m>0){const far=(1.7+c*.5-((R.t*.05)%1)*0),sea=[.10,.42,.46];spr('mosa',(tall?.24:1.02)*1+c*.55+.05*Math.sin(R.t*.17),.80+.012*Math.sin(R.t*.6),.62*Z,.157*Z,{swim:.9,al:m*.8,fg:.66,fog:sea});
   const w=(tall?2.0:2.35)*Z,x=(tall?.20:-.06)+c*1.9+.05*Math.sin(R.t*.23);spr('mosa',x,(tall?.50:.44)+.02*Math.sin(R.t*.5),w,w*380/1500,{swim:1,al:m,fg:.10,fog:sea,rock:.02*Math.sin(R.t*.31)-.02,mul:[.98,1.12,1.10]})}}
 };
/* clock */
let last=0,on=true,raf=0,slow=0,cnt=0,easy=false,skip=0;
const step=now=>{raf=0;if(!on||!R.live)return;let dt=Math.min(.06,(now-last)/1000||.016);const raw=now-last;last=now;R.t+=dt;const c0=R.cam;
 if(R.moving){const u=clamp((now-t0)/dur,0,1),e=u<.5?8*u**4:1-8*(1-u)**4;R.cam=mix(a,b,mix(u*u*(3-2*u),e,.35));if(u>=1){R.cam=b;R.moving=false;R.at=R.to;R.onstop&&R.onstop()}}
 vel=mix(vel,(R.cam-c0)/dt,.35);if(R.moving||drag)R.onmove&&R.onmove();
 stage.style.setProperty('--sway',(Math.sin(R.cam*9)*Math.min(1,Math.abs(vel)/3)*1.6).toFixed(2)+'px');
 draw();if(raw<400){slow+=raw;if(++cnt==24){const m=slow/24;if(m>34&&scale>.3){scale*=m>70?.55:.75;size()}slow=cnt=0}}
 raf=requestAnimationFrame(step)};
R.wake=()=>{if(R.live&&on&&!raf&&!still){last=performance.now();raf=requestAnimationFrame(step)}};R.paint=()=>{if(R.live){vel=0;draw()}};
R.set=(c,t)=>{R.cam=c;if(t!=null)R.t=t;size();draw()};

/* drag the view; a sideways push sends the train to the next stop */
const start=e=>{if(e.button)return;drag={x:e.clientX,y:e.clientY,c:R.cam,id:e.pointerId,m:0,lx:e.clientX,lt:performance.now(),v:0,from:nearest()}};
const move=e=>{if(!drag||e.pointerId!=drag.id)return;const dx=e.clientX-drag.x;if(!drag.m&&Math.abs(dx)<6)return;if(!drag.m){drag.m=1;R.moving=false;drag.x=e.clientX;drag.c=R.cam;try{stage.setPointerCapture(e.pointerId)}catch(_){}stage.classList.add('grab');return}
 const h=cv.clientHeight*Z,n=performance.now();drag.v=mix(drag.v,(e.clientX-drag.lx)/Math.max(1,n-drag.lt),.4);drag.lx=e.clientX;drag.lt=n;if(!still){R.cam=clamp(drag.c-dx/h*2.4,-.3,35.3);R.wake()}};
const end=e=>{if(!drag||e.pointerId!=drag.id)return;const d=drag;drag=null;stage.classList.remove('grab');if(!d.m)return;const dx=e.clientX-d.x;let i=nearest();if(i==d.from&&(Math.abs(dx)>24)&&e.type!='pointercancel')i=d.from-Math.sign(dx);R.go(i)};
stage.addEventListener('pointerdown',start);stage.addEventListener('pointermove',move);stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);stage.addEventListener('dragstart',e=>e.preventDefault());

cv.addEventListener('webglcontextlost',e=>{e.preventDefault();R.live=false;stage.classList.remove('live');R.onmove&&R.onmove()});
new IntersectionObserver(e=>{on=e[0].isIntersecting&&!document.hidden;if(on)R.wake()}).observe(stage);document.addEventListener('visibilitychange',()=>{on=!document.hidden;if(on)R.wake()});
new ResizeObserver(()=>{size();if(R.live&&(still||!raf))draw()}).observe(cv);
Promise.all(names.map(load)).then(()=>{T.puff=puff();R.live=true;R.t=4;size();if(still||new URLSearchParams(location.search).has('hold')){draw()}else if(!R.moving&&R.cam==35){R.cam=36.6;R.go(5)}draw();stage.classList.add('live');R.onmove&&R.onmove()}).catch(e=>console.warn('ride',e.message));
})();
