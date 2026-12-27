(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const G={wide:{W:1360,H:500,r:16.5,wx:[700.4,729.3],L:[157.7,27.0],drain:[1293.7,393.2,28.9],out:446.3,lut:[180107.0,180107.0,180107.0,180107.0,179964.0,179711.0,175832.0,170748.0,165283.0,161226.0,157885.0,154717.0,151570.0,148792.0,145599.0,142409.0,139220.0,136024.0,132804.0,129414.0,125909.0,121999.0,117201.0,112481.0,107971.0,104413.0,101214.0,97093.0,92912.0,88675.0,84944.0,81309.0,77699.0,74121.0,70573.0,66975.0,63246.0,58621.0,53893.0,48613.0,43855.0,40515.0,37217.0,33867.0,23301.0,12712.0,2182.0,2017.0,1775.0,1438.0,1072.0,762.0,469.0,316.0,211.0,107.0,9.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],top:38.8,pipe:352,pipe1:352},tall:{W:370,H:410,r:9,wx:[16,31.6],L:[90.6,12.8],drain:[334.2,357.5,15.8],out:386.4,lut:[48717.5,48717.5,48717.5,48359.0,47296.0,46125.2,45335.2,44646.0,43985.0,43324.8,42657.8,41971.5,41016.8,40030.2,39251.8,38437.0,37603.2,36907.8,36240.8,35514.8,34602.8,33215.2,31952.0,31280.0,30231.5,27952.8,26135.8,25861.8,25588.8,25315.8,24560.0,23289.8,22237.2,21499.5,20758.2,20012.2,19265.8,18490.5,17612.0,16442.5,15306.2,14334.0,13294.5,12233.5,11292.5,10369.5,9470.5,8511.2,7429.2,6431.0,5629.5,4146.0,1867.2,622.0,518.0,361.8,205.5,106.2,57.5,9.5,0.0,0.0,0.0,0.0],top:16.8,pipe:335,pipe1:161}};
const scene=$('#scene'),cv=$('#water'),tapEl=$('#tap'),handle=$('#handle'),bTap=$('#btap'),bDrain=$('#bdrain'),wallImg=$('#wall'),FR=12;
const gl=cv.getContext('webgl',{premultipliedAlpha:true,antialias:false,alpha:true,powerPreference:'high-performance'});
const G0=gl;const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform sampler2D uW,uFt,uG;uniform float uCa;uniform vec2 uR,uFd;uniform float uDp,uT,uLev,uAmp,uRr,uWh,uIn,uSw;uniform vec3 uF,uD;uniform vec4 uWs,uS,uO;uniform vec4 uTl;
vec3 wall(vec2 p){return texture2D(uW,p*uWs.zw+uWs.xy).rgb;}
float bell(float x,float c,float w){x=(x-c)/w;return exp(-x*x);}
vec4 fld(vec2 q){vec2 u=q/uFd;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(.5,.5,1.,1.);return texture2D(uFt,u);}
float lev(float x){float k=exp(-abs(x-uS.x)*.0035);return uLev+uAmp*(.35+k)*(sin(x*.052-uT*7.)*.6+sin(x*.117+uT*9.3)*.4)+uWh*uRr*.8*exp(-abs(x-uD.x)/(uRr*1.6));}
/* a falling rope of water: x offset from its middle, half width */
float caus(vec2 u){vec2 p=mod(u*6.2832,6.2832)-250.,i=p;float c=1.,t=uT*.42+23.;for(int n=0;n<4;n++){float k=t*(1.-3.5/float(n+1));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x/(sin(i.x+k)/.005),p.y/(cos(i.y+k)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
vec2 rope(vec2 q,float x,float y0,float w0){float y=max(0.,q.y-y0);float w=w0/pow(1.+y*.011,.42);float tw=y*.085-uT*13.;w*=1.+.13*sin(tw)*smoothstep(0.,50.,y);float c=x+sin(y*.021-uT*5.)*min(1.3,y*.012);return vec2((q.x-c)/w,w);}
vec3 ropeCol(vec2 p,float u,float w,float y){float nz=sqrt(max(0.,1.-u*u));vec3 c=wall(p-vec2(u*w*3.4*uF.z,0.))*1.25+vec3(.03,.06,.08);float tw=sin(y*.085-uT*13.+u*2.2);c+=vec3(.85,.94,1.)*(bell(u,-.52+.16*tw,.13)*.8+bell(u,.62+.1*tw,.09)*.5);c+=vec3(.55,.75,1.)*pow(1.-nz,2.2)*.45;return c;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y)/uDp,q=(p-uF.xy)/uF.z;vec4 f=fld(q);float d=f.b*2.;vec2 n=(f.rg-vec2(.50196))*2.;float aw=1.1/(uRr*uF.z*uDp);
 float cov=1.-smoothstep(1.-aw,1.+aw,d);
 vec4 s=fld(q-vec2(.62,.86)*uRr);float ds=s.b*2.,below=step(uLev,q.y-.86*uRr);
 float sh=smoothstep(1.42,.62,ds)*mix(.40,.50,below),ca=smoothstep(.62,.05,ds)*mix(.05,.30,below);
 vec3 c=vec3(.50,.68,1.)*ca;float a=max(0.,sh-ca*.9);
 if(uCa>0.){float gw=texture2D(uG,q/uFd).r;vec2 e=smoothstep(vec2(0.),vec2(uRr*2.),q)*smoothstep(vec2(0.),vec2(uRr*2.),uFd-q);float m=smoothstep(1.02-uCa*1.02,1.50-uCa*1.02,gw)*e.x*e.y;if(m>.004&&cov<1.){float k=caus(q/(uRr*15.));c+=(vec3(.42,.95,1.)*min(k,1.3)*.74+vec3(.02,.12,.15))*m;}}
 float lx=lev(q.x);
 /* stream in the air */
 if(uS.w>0.&&q.y<uS.y+uRr*1.5&&q.y>uO.x){vec2 r=rope(q,uS.x,uO.x,uS.z);float in_=step(uO.y,q.y)*step(q.y,uO.z);float m=(1.-smoothstep(1.-1.2/(r.y*uF.z*uDp),1.,abs(r.x)))*in_;if(m>0.){vec3 k=ropeCol(p,clamp(r.x,-1.,1.),r.y,q.y);c=mix(c,k,m);a=mix(a,1.,m);}}
 if(uO.w>0.&&q.y>uD.z){vec2 r=rope(q,uD.x,uD.z,uSw);float in_=step(uTl.z,q.y)*step(q.y,uTl.w);float m=(1.-smoothstep(1.-1.2/(r.y*uF.z*uDp),1.,abs(r.x)))*in_;if(m>0.){vec3 k=ropeCol(p,clamp(r.x,-1.,1.),r.y,q.y);c=mix(c,k,m);a=mix(a,1.,m);}}
 if(cov>0.){
  float rr=uRr,R=uIn;vec2 dir=n/max(d,.02);
  float bulb=1.-smoothstep(uRr*1.5,uRr*1.75,length(q-uD.xy));
  float wet=(1.-smoothstep(R-aw,R+aw*.5,d))*smoothstep(-.6,.6,q.y-lx);
  vec3 dry=wall(p+n*vec2(1.,.4)*pow(d,5.)*rr*1.5*uF.z)*.98+vec3(.012,.02,.035);
  dry+=vec3(.55,.72,1.)*.10*pow(d,2.);
  vec3 g=dry;
  if(wet>0.){
   vec2 nn=n;float wob=sin(q.y*.09+uT*2.1+q.x*.05)*sin(q.x*.11-uT*1.7)*.035;
   if(bulb>0.&&uWh>0.){vec2 v=q-uD.xy;float an=atan(v.y,v.x),ra=length(v);nn+=dir*0.+vec2(cos(an),sin(an))*sin(an*2.+ra*.20-uT*15.)*.34*uWh*bulb;}
   vec3 w=wall(p-nn*vec2(1.,.28)*rr*uF.z*(.28+.55*d*d)+vec2(wob)*rr*uF.z)*vec3(1.9,2.15,1.65)+vec3(.05,.15,.175);
   float cz=pow(max(0.,sin(q.x*.13+q.y*.045+uT*1.3+3.*sin(q.y*.035-uT*.7))),6.);w+=vec3(.55,.80,1.)*cz*.10*(1.-d);
   w+=vec3(.55,1.,1.)*bell(dot(n,vec2(.62,.78)),.50,.20)*.34;       /* light gathered on the far side */
   w*=1.-.30*smoothstep(.55,R,d);w+=vec3(.7,.9,1.)*bell(d,R-.05,.035)*.30;
   if(bulb>0.&&uWh>0.){vec2 v=(q-uD.xy);float fw=uRr*(.13+.5*exp(-(v.y+uRr*1.6)/(uRr*.55)));float fx=v.x+sin(v.y*3.4/uRr-uT*15.)*uRr*.15;w+=vec3(.9,.97,1.)*bell(abs(fx),fw,uRr*.09)*.62*uWh;}
   g=mix(dry,w,wet);
  }
  /* water still running down inside the glass above the surface */
  if(uS.w>0.&&q.y<lx){float m=0.;vec2 r=rope(q,uS.x,uO.x,uS.z);float lim=uTl.x>0.?min(uTl.x,lx):lx;if(q.y<lim&&q.y>uO.y&&q.y<uO.z)m=(1.-smoothstep(.85,1.,abs(r.x)));
   vec3 k=ropeCol(p,clamp(r.x,-1.,1.),r.y,q.y);g=mix(g,k,m*(1.-smoothstep(R-aw,R,d)));
   if(uTl.x>0.&&lx>uTl.x&&uO.z>=uTl.x){ /* two rows: along the upper pipe, then down the W */
     float y=q.y-uTl.x,fl=step(uTl.y,q.x)*step(q.x,uS.x+rr)*step(rr*.30+sin(q.x*.2+uT*11.)*.7,y)*step(y,rr);
     float wx=uTl.y+max(0.,q.y-uTl.x-rr*3.9)*.139;vec2 r2=vec2((q.x-wx-sin(q.y*.2-uT*8.)*.5)/(uS.z*.5),0.);float dn=step(uTl.x,q.y)*step(q.y,lx)*(1.-smoothstep(.8,1.,abs(r2.x)));
     float mm=max(fl,dn)*(1.-smoothstep(R-aw,R,d));g=mix(g,wall(p-vec2(0.,6.))*1.4+vec3(.06,.10,.13)+vec3(.8,.92,1.)*max(bell(y,rr*.34,1.1)*fl,bell(r2.x,-.3,.3)*dn)*.8,mm);}
  }
  /* the surface, seen a little from above */
  float nz=sqrt(max(0.,1.-(d/R)*(d/R))),e=rr*.30*nz,dy=q.y-lx;
  if(d<R&&uLev<uFd.y&&abs(dy)<e+2.){float in_=1.-smoothstep(e-.6,e+.4,abs(dy));vec3 sf=mix(vec3(.52,.74,.98),vec3(.93,.98,1.),smoothstep(-e,e,dy))*(.86+.14*sin(q.x*.35+uT*6.));g=mix(g,sf,in_*.62*smoothstep(0.,.25,nz));g+=vec3(1.)*bell(dy,e,.9/uF.z+.35)*.80*smoothstep(0.,.3,nz)+vec3(.7,.88,1.)*bell(dy,-e,.8)*.35;}
  /* glass wall and highlights */
  g=mix(g,g*.86+vec3(.05,.075,.11),smoothstep(R-aw,R+aw,d));
  g+=vec3(.70,.82,.95)*bell(d,R,.030)*.16;g*=1.-.48*smoothstep(.86,1.,d);g+=vec3(.80,.90,1.)*bell(d,.965,.022)*.26;
  float l=dot(n,vec2(-.707,-.707));g+=vec3(1.,.985,.95)*(smoothstep(.36,.47,l)*(1.-smoothstep(.56,.70,l))*.74+bell(l,.27,.03)*.16);
  g+=vec3(.75,.88,1.)*bell(l,-.64,.07)*.30;
  c=mix(c,g,cov);a=mix(a,1.,cov);
 }
 gl_FragColor=vec4(c,a);}`;
const PV='attribute vec4 a;uniform vec2 uR;uniform float uDp;uniform vec3 uF;varying float t;varying vec2 o;void main(){vec2 p=uF.xy+a.xy*uF.z;o=p;t=a.w;gl_Position=vec4(p.x*uDp/uR.x*2.-1.,1.-p.y*uDp/uR.y*2.,0.,1.);gl_PointSize=max(2.,a.z*uF.z*2.*uDp+1.5);}';
const PF=`precision highp float;uniform sampler2D uW;uniform vec4 uWs;uniform float uSz;varying float t;varying vec2 o;void main(){vec2 v=gl_PointCoord*2.-1.;float r=length(v);if(r>1.)discard;float m=1.-smoothstep(.80,1.,r);vec3 c;float a;
if(t<.5){c=texture2D(uW,(o-v*26.)*uWs.zw+uWs.xy).rgb*1.3+vec3(.05,.08,.1);c+=vec3(1.)*exp(-pow(length(v-vec2(-.35,-.42))/.24,2.))+vec3(.7,.88,1.)*exp(-pow(length(v-vec2(.3,.5))/.3,2.))*.55;c*=1.-.35*smoothstep(.6,1.,r);a=m;}
else{float g=exp(-pow((r-.78)/.16,2.))*.55+exp(-pow(length(v-vec2(-.35,-.4))/.22,2.));c=vec3(.88,.96,1.)*g*m;a=g*m*.6;}
gl_FragColor=vec4(c*(t<.5?a:1.),a);}`;
let P1,P2,U1,U2,buf,pbuf,ready=false,texW,texF={},texG={},L,W,H,dp=1,q=1;
const mk=(v,f,gl_)=>{const gl=gl_||G0,p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);gl.attachShader(p,o)}gl.linkProgram(p);const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return[p,u]};
const img=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
const tex=(im,gl_)=>{const gl=gl_||G0,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t};
/* ---- layout: the glass, the tap above the L, the wall behind */
let fx=0,fy=0,fs=1,g,kind,wx=0,wy=0,ww=1,wh=1,outY=0,TS=1,cy0=0;
function size(){W=scene.clientWidth;H=scene.clientHeight;kind=W<=760?'tall':'wide';g=G[kind];const cs=getComputedStyle(scene),hb=Math.max(...$$('#big,.heads button,.heads a').map(e=>e.getBoundingClientRect().bottom))-scene.getBoundingClientRect().top,top=Math.max(parseFloat(cs.getPropertyValue('--gt')),kind==='wide'?hb+22:0),bot=parseFloat(cs.getPropertyValue('--gb'));
 const av=H-top-bot,need=g.H*(kind==='wide'?.93:1);fs=Math.min((W-(kind==='wide'?W*.07:16))/g.W,av/need);fs=Math.max(fs,.3);fx=(W-g.W*fs)/2;fy=H-bot-need*fs;if(kind==='wide'&&fy-top>40)fy=top+(fy-top)*.6;
 TS=clamp(kind==='wide'?Math.min(1.0,(fy+g.L[1]*fs-parseFloat(cs.getPropertyValue('--th')))/262):Math.min(.62,(fy+g.L[1]*fs-parseFloat(cs.getPropertyValue('--th')))/250),.3,1.1);TS=Math.min(TS,(fx+g.L[0]*fs-(kind==='wide'?Math.min(46,W*.032):10))/192);
 const sx=fx+g.L[0]*fs,gap=(kind==='wide'?26:14)*Math.max(.8,fs),oy=fy+g.L[1]*fs-gap;tapEl.style.width=600*TS+'px';tapEl.style.left=sx-600*TS*.8583+'px';tapEl.style.top=oy-300*TS*.921+'px';outY=(oy-2-fy)/fs;scene.style.setProperty('--tapr',sx+40*TS+'px');scene.style.setProperty('--gy',fy+'px');
 /* wall: cover, anchored top left like the img */
 const k=Math.max(W/1920,H/1080,kind==='tall'?.62:0);ww=1920*k;wh=1080*k;wx=(W-ww)*.5;wy=0;wallImg.style.cssText=`width:${ww}px;height:${wh}px;left:${wx}px;top:0`;
 dp=Math.min(kind==='tall'?2:1.5,devicePixelRatio||1)*q;cy0=Math.max(0,oy-6);const ch=H-cy0;cv.style.top=cy0+'px';cv.style.height=ch+'px';cv.width=Math.round(W*dp);cv.height=Math.round(ch*dp);need1=true;dispatchEvent(new CustomEvent('cw-size',{detail:fx+g.drain[0]*fs}))}
let soft=false,need1=true,wasFlow=false;
/* ---- the water */
const s={valve:0,want:0,vol:0,drain:false,head:0,tail:0,on:false,amp:0,wh:0,dh:0,dt:0,don:false,ang:0,ca:0,hush:0};let drops=[],T=0,nextDrip=1.2,hang=0,touched=false,auto=null;
const total=()=>g.lut[6],levOf=v=>{if(v<=0)return g.H+99;const n=g.lut.length;for(let i=n-1;i>0;i--)if(g.lut[i]<=v&&v<g.lut[i-1]){const a=g.lut[i],b=g.lut[i-1];return(i-(v-a)/(b-a))/(n-1)*g.H}return 6/(n-1)*g.H};
const GR=()=>1500/fs;
function step(dt){T+=dt;const cap=total(),flow=cap/7.5;
 s.valve+=(s.want-s.valve)*(1-Math.exp(-dt*7));if(Math.abs(s.want-s.valve)<.004)s.valve=s.want;
 const lv=s.vol>0?levOf(s.vol):g.H+99;
 if(s.valve>.03&&!s.on){s.on=true;s.head=outY;s.hv=60/fs;s.tail=outY;s.tv=0}
 if(s.on){s.hv+=GR()*dt;s.head=Math.min(s.head+s.hv*dt,g.H+50);if(s.valve<=.03){s.tv+=GR()*dt;s.tail+=s.tv*dt;if(s.tail>Math.min(lv,g.pipe)){s.on=false;s.tail=outY}}else{s.tail=outY;s.tv=0}
  const hit=Math.min(lv,kindTall()?g.pipe:g.pipe);if(s.head>=hit||s.head>=g.pipe1){s.vol=Math.min(cap,s.vol+Math.max(s.valve,s.tail>outY?.25:0)*flow*dt);if(s.head>=hit){s.amp=Math.min(g.r*.19,s.amp+dt*g.r*.6*s.valve);if(Math.random()<dt*26*s.valve)bubble(lv);if(Math.random()<dt*16*s.valve&&lv<g.pipe-g.r)spl(lv)}}}
 if(s.vol>=cap&&s.want>0&&!s.drain){setTap(0)}
 if(s.drain&&s.vol>0){s.vol-=flow*1.25*dt*(.45+.55*clamp((g.drain[1]-lv)/g.H*1.6,0,1));s.wh+=(1-s.wh)*(1-Math.exp(-dt*4));s.amp=Math.max(s.amp,g.r*.03);if(!s.don){s.don=true;s.dh=g.out;s.dv=80/fs;s.dl=g.out;s.dtv=0}}
 else s.wh*=Math.exp(-dt*5);
 if(s.don){s.dv+=GR()*dt;s.dh+=s.dv*dt;if(!(s.drain&&s.vol>0)){if(s.dl===g.out)last(5);s.dtv+=GR()*dt;s.dl+=s.dtv*dt;if(s.dl>(H-fy)/fs)s.don=false}}
 {const y=(H-34-fy)/fs,f=s.don&&s.dh>y&&s.dl<y;if(f!==wasFlow){wasFlow=f;dispatchEvent(new CustomEvent('cw-flow',{detail:f}))}}
 if(s.vol<=0&&s.drain&&s.wh<.05&&!s.on){s.vol=0;s.drain=false;ui()}
 if(s.vol<0)s.vol=0;s.amp*=Math.exp(-dt*1.5);
 {const f=ease(.80,.99,s.vol/cap)*(s.drain?0:1);s.ca+=(f-s.ca)*(1-Math.exp(-dt*(f>s.ca?.9:2.6)));if(s.ca<.004&&!f)s.ca=0}
 for(const d of drops){if(d.k){const y0=d.y;d.y-=d.v*dt;if(d.w)d.x+=wAt(d.y)-wAt(y0);d.x+=Math.sin(T*9+d.p)*dt*7;d.r-=0;if(d.y-d.r<levOf(s.vol)||s.vol<=0)d.dead=1}else{if(d.wait>0){d.wait-=dt;continue}d.v+=GR()*dt;d.y+=d.v*dt;d.x+=(d.u||0)*dt;if(d.dr){const l=s.vol>0?levOf(s.vol):g.pipe;if(d.y>l){d.dead=1;s.amp=Math.max(s.amp,g.r*.07);if(s.vol>0){spl(l,.5);bubble(l)}}}else if(d.y>(d.stop||(H-fy)/fs+20))d.dead=1}}
 drops=drops.filter(d=>!d.dead);
 if(!s.on&&s.valve<.02&&!calm){nextDrip-=dt;hang=clamp(1-nextDrip/1.1,0,1);if(nextDrip<=0){drops.push({x:g.L[0],y:outY+3/fs,v:0,r:g.r*.24,dr:1});nextDrip=dripGap;dripGap=Math.min(9,dripGap*1.35);hang=0}}else{hang=0;nextDrip=1.1;dripGap=2.4}}
let dripGap=2.4;const kindTall=()=>kind==='tall';
const low=l=>kindTall()&&l>g.pipe1,wAt=y=>g.wx[0]+(g.wx[1]-g.wx[0])*clamp((y-g.pipe1-g.r*2.8)/(g.pipe-g.pipe1-g.r*5.6),0,1);
const bubble=l=>{const y=Math.min(l+g.r*(1.2+Math.random()*6),g.pipe-2);y>l+3&&drops.push({k:1,w:low(l),x:(low(l)?wAt(y):g.L[0])+(Math.random()-.5)*g.r*.8,y,v:(26+Math.random()*50)/Math.sqrt(fs),r:g.r*(.05+Math.random()*.13),p:Math.random()*9})};
const spl=(l,m=1)=>{const up=kindTall()&&l>g.pipe1?null:l;if(up==null)return;drops.push({x:g.L[0]+(Math.random()-.5)*4,y:l-2,v:-(60+Math.random()*150)*m/Math.sqrt(fs),u:(Math.random()-.5)*44,r:g.r*(.05+Math.random()*.08),stop:l})};
const last=n=>{for(let i=0;i<n;i++)drops.push({x:g.drain[0],y:g.out+2,v:0,r:g.r*(.23-.015*i),wait:.25+i*i*.16+i*.12})};
function draw(){if(!ready)return;const lv=s.vol>0?levOf(s.vol):g.H+99;gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.BLEND);gl.useProgram(P1);const u=U1,oy=fy-cy0;
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texW);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texF[kind]);gl.uniform1i(u.uW,0);gl.uniform1i(u.uFt,1);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,texG[kind]);gl.uniform1i(u.uG,2);gl.uniform1f(u.uCa,s.ca);
 const ws=[-wx/ww,(cy0-wy)/wh,1/ww,1/wh];
 gl.uniform2f(u.uR,cv.width,cv.height);gl.uniform2f(u.uFd,g.W,g.H);gl.uniform1f(u.uDp,dp);gl.uniform1f(u.uT,T);gl.uniform1f(u.uLev,lv);gl.uniform1f(u.uAmp,s.amp);gl.uniform1f(u.uRr,g.r);gl.uniform1f(u.uWh,s.vol>0?s.wh:0);gl.uniform1f(u.uIn,.80);gl.uniform1f(u.uSw,g.r*.40);
 gl.uniform3f(u.uF,fx,oy,fs);gl.uniform3f(u.uD,g.drain[0],g.drain[1],g.out-3);gl.uniform4f(u.uWs,...ws);
 gl.uniform4f(u.uS,g.L[0],g.L[1],g.r*(.30+.26*Math.max(s.valve,.25)),s.on?1:0);gl.uniform4f(u.uO,outY,s.tail,s.head,s.don?1:0);gl.uniform4f(u.uTl,kindTall()?g.pipe1:0,g.wx[0],s.don?s.dl:0,s.don?s.dh:0);
 gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);
 const a=[];for(const d of drops)if(!(d.wait>0))a.push(d.x,d.y,d.r,d.k?1:0);if(hang>0)a.push(g.L[0],outY+1/fs+g.r*.24*hang*.6,g.r*.24*Math.sqrt(hang),0);
 if(a.length){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(P2);gl.uniform1i(U2.uW,0);gl.uniform2f(U2.uR,cv.width,cv.height);gl.uniform1f(U2.uDp,dp);gl.uniform3f(U2.uF,fx,oy,fs);gl.uniform4f(U2.uWs,...ws);gl.bindBuffer(gl.ARRAY_BUFFER,pbuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.drawArrays(gl.POINTS,0,a.length/4)}}
/* ---- handle: one turn and a quarter from shut to full */
let shown=0;function turn(){const f=((Math.round(s.ang*FR*5)%FR)+FR)%FR;if(f!==shown){shown=f;tapEl.style.backgroundPosition=`${f%3*50}% ${(f/3|0)*100/3}%`}}
let id=0,lt=0,slow=0,cnt=0,seen=true;const busy=()=>s.on||s.don||s.drain||s.valve>0||s.want>0||s.amp>.05||s.ca>0&&!s.hush||drops.length||auto||s.wh>.02||nextDrip<1.15&&!calm;
let idleT=0;function loop(n){id=0;if(!ready||!seen||document.hidden)return;const raw=(n-lt)/1000,dt=Math.min(.034,raw);lt=n;if(raw<.5){cnt++;slow+=raw;if(cnt===24){if(slow/24>.045&&q>.45){q*=.72;size()}if(slow/24>.028&&s.ca>.97)s.hush=1;cnt=0;slow=0}}
 s.ang+=(s.valve-s.ang)*(1-Math.exp(-dt*16));let r=dt;while(r>0){step(Math.min(r,.017));r-=.017}auto&&auto(dt);turn();if(bDrain.disabled&&s.vol>0||!bDrain.disabled&&s.vol<=0&&!s.on&&!s.drain)ui();if(busy()||need1){draw();need1=false}else if(s.amp<=.05)nextDrip-=0;id=requestAnimationFrame(loop)}
const go=()=>{if(!id){lt=performance.now();id=requestAnimationFrame(loop)}};
/* ---- controls */
const say=v=>v<.03?'Off':v<.4?'A little open':v<.8?'Half open':'Fully open';
function ui(){const o=s.want>.03;bTap.textContent=o?'Turn it off':'Turn on the tap';bTap.setAttribute('aria-pressed',o);bDrain.textContent=s.drain?'Close the drain':'Open the drain';bDrain.setAttribute('aria-pressed',s.drain);bDrain.disabled=!s.drain&&s.vol<=0&&!s.on;handle.setAttribute('aria-valuenow',Math.round(s.want*100));handle.setAttribute('aria-valuetext',say(s.want))}
function setTap(v){s.want=clamp(v,0,1);if(calm){s.valve=s.want;s.ang=s.want;if(v>.03){s.vol=total();s.ca=1;s.want=s.valve=0;s.ang=0}need1=true}ui();go()}
function setDrain(v){s.drain=v;if(calm&&v){s.vol=0;s.ca=0;s.drain=false;need1=true}ui();go()}
const hand=()=>{touched=true;auto=null};
bTap.onclick=()=>{hand();if(s.want<=.03&&s.vol>=total()*.97)s.vol=total()*.5;setTap(s.want>.03?0:1)};bDrain.onclick=()=>{hand();if(!s.drain)setTap(0);setDrain(!s.drain)};
handle.addEventListener('keydown',e=>{const k={ArrowRight:.1,ArrowUp:.1,ArrowLeft:-.1,ArrowDown:-.1,PageUp:.3,PageDown:-.3}[e.key];if(k){e.preventDefault();hand();setTap(s.want+k)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();hand();setTap(e.key==='End'?1:0)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();hand();setTap(s.want>.03?0:1)}});
let gr=null;handle.addEventListener('pointerdown',e=>{if(e.button)return;hand();gr={x:e.clientX,a:s.want,m:false};try{handle.setPointerCapture(e.pointerId)}catch(_){}});
handle.addEventListener('pointermove',e=>{if(!gr)return;const dx=e.clientX-gr.x;if(Math.abs(dx)>4)gr.m=true;if(gr.m){s.want=clamp(gr.a+dx/(170*TS),0,1);if(!calm){s.valve+=(s.want-s.valve)*.5}ui();go()}});
const up=()=>{if(!gr)return;const m=gr.m;gr=null;if(!m)setTap(s.want>.03?0:1);else if(calm)setTap(s.want)};handle.addEventListener('pointerup',up);handle.addEventListener('pointercancel',()=>gr=null);
/* ---- the pipe from the drain to the valves, and the tank */
const NS='http://www.w3.org/2000/svg',CU=[[1,0,'#643826'],[.9,0,'#8e543b'],[.74,.02,'#ab6f54'],[.52,.07,'#c78a6c'],[.32,.12,'#e3b093'],[.13,.16,'#fff0e4'],[.06,-.34,'#d79c7e']];
const defs=k=>`<defs><linearGradient id="br${k}"><stop offset="0" stop-color="#6d4c1e"/><stop offset=".13" stop-color="#b8894a"/><stop offset=".3" stop-color="#fff1cf"/><stop offset=".42" stop-color="#d9b06a"/><stop offset=".72" stop-color="#94692f"/><stop offset=".9" stop-color="#c79a57"/><stop offset="1" stop-color="#5c3e17"/></linearGradient><filter id="bl${k}" x="-50%" y="-5%" width="200%" height="110%"><feGaussianBlur stdDeviation="5"/></filter></defs>`;
const copper=(d,w,dash='')=>CU.map(([f,o,c])=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${(w*f).toFixed(2)}" transform="translate(${(-o*w).toFixed(2)} ${(-o*w).toFixed(2)})" ${dash}/>`).join('');
/* brass ring, drawn as if the pipe runs down; a = turn in degrees */
const ring=(k,x,y,a,w,l)=>{const b=(z,m,q)=>`<rect x="${-w*m/2}" y="${z-q/2}" width="${w*m}" height="${q}" rx="${w*.09}" fill="url(#br${k})" stroke="#4a3112" stroke-opacity=".45" stroke-width=".7"/>`;return`<g transform="translate(${x} ${y}) rotate(${a})">${b(0,1.22,l)}${b(-l*.36,1.46,l*.24)}${b(l*.36,1.46,l*.24)}</g>`};
const pipeEl=$('#pipe'),mouth=$('#mouth'),ul=$('.svc ul'),svc=$('.svc'),why=$('.why'),root=document.documentElement;let glass=[],runs=[],pid=0,plt=0,dropX=0,sig='',PS=560;
function plumb(){if(!dropX||scene.classList.contains('still'))return;const W=root.clientWidth,wide=W>1120,d=wide?22:15,mt=pipeEl.parentNode.getBoundingClientRect().top,Y=e=>e.getBoundingClientRect(),sb=Y(scene).bottom-mt,ex=wide?dropX:Math.min(W-19,Math.max(dropX,W-40));
 why.style.setProperty('--rx',(wide?W-ex+8:W-ex+d/2-2)+'px');
 const wr=Y(why),sx=Y($('.svc button')).left+52,yh=wr.bottom-mt-(wide?66:44),st=Y(svc).top-mt,jy=wide?st+76:st+30,R=wide?46:28,my=scene.clientHeight-(wide?40:0),hh=Y($('.why h2')),nn=Y($('.niche'));
 ul.style.setProperty('--rt',Y(svc).top-Y(ul).top+(jy-st)+'px');
 const k=[ready?1:0,W,sb,ex,yh,sx,st,dropX,innerHeight].map(Math.round).join();if(k===sig)return;sig=k;
 $('.tim').style.setProperty('--tx',sx-52+'px');
 let D=`M${dropX} ${sb-2}`;if(Math.abs(ex-dropX)>3){const m=(ex-dropX)/2;D+=`V${sb+8}C${dropX} ${sb+34} ${ex} ${sb+26} ${ex} ${sb+54}`}D+=`V${yh-R}Q${ex} ${yh} ${ex-R} ${yh}H${sx+R}Q${sx} ${yh} ${sx} ${yh+R}V${jy}`;
 pipeEl.innerHTML=`<svg width="${W}" height="${jy+40}">${defs(1)}</svg>`;const v=pipeEl.firstChild,p=document.createElementNS(NS,'path');p.setAttribute('d',D);v.appendChild(p);const LEN=p.getTotalLength(),at=t=>p.getPointAtLength(t),find=(f)=>{let a=0,b=LEN;for(let i=0;i<30;i++){const m=(a+b)/2;f(at(m))?b=m:a=m}return b};
 const gl_=wide?[170,150,250]:[120,120,120],spots=[[find(q=>q.y>=Math.max(hh.top-mt+(wide?60:46),sb+(wide?90:78)))+gl_[0]/2,gl_[0],0],[find(q=>q.y>=(nn.top+nn.bottom)/2-mt),gl_[1],0],[find(q=>q.y>=yh-.5&&q.x<=(ex+sx)/2+(wide?0:0)),gl_[2],90]];
 let dash=[],o=0;for(const[m,l]of spots){dash.push(m-l/2-o,l);o=m+l/2}dash.push(LEN-o,0);
 let X=`<g opacity=".34" filter="url(#bl1)"><path d="${D}" fill="none" stroke="#14275c" stroke-width="${d*1.05}" transform="translate(${d*.95} ${d*.8})"/></g>`+copper(D,d,`stroke-dasharray="${dash.map(x=>x.toFixed(1)).join(' ')}"`);
 for(const[m,l,a]of spots)for(const e of[-1,1]){const q=at(m+e*l/2);X+=ring(1,q.x,q.y,a,d,d*.95)}
 for(const[x,y,a]of[[ex,yh-R-4,0],[ex-R-4,yh,90],[sx+R+4,yh,90],[sx,yh+R+4,0]])X+=ring(1,x,y,a,d,d*.62);
 X+=`<g transform="translate(${sx} ${jy})"><path d="M${-d*.72} -14H${d*.72}V0L${d*.42} 13H${-d*.42}L${-d*.72} 0Z" fill="url(#br1)" stroke="#4a3112" stroke-opacity=".5" stroke-width=".7"/></g>`;
 v.innerHTML=defs(1)+X;
 /* the funnel, in the first screen */
 const f=wide?1:.62,top=wide?my:scene.clientHeight-(H-($('.ctl').offsetTop))-6,x=dropX;mouth.setAttribute('width',W);mouth.setAttribute('height',scene.clientHeight);
 mouth.innerHTML=defs(2)+copper(`M${x} ${top+14*f}V${scene.clientHeight+2}`,d)+`<g transform="translate(${x} ${top}) scale(${f})"><path d="M-29 0C-27 13 -14 15 -13 27H13C14 15 27 13 29 0Z" fill="url(#br2)" stroke="#3d280e" stroke-width=".8"/><ellipse rx="29" ry="6.500" fill="#4c3311"/><ellipse rx="29" ry="6.500" fill="none" stroke="#f3d79c" stroke-width="2"/><rect x="-15.500" y="25" width="31" height="7" rx="2" fill="url(#br2)"/></g>`;
 /* glass sections */
 glass=spots.map(([m,l,a])=>{const c=document.createElement('canvas'),r=Math.min(2,devicePixelRatio||1),w=d*1.7,q=at(m);c.width=(a?l:w)*r;c.height=(a?w:l)*r;c.style.cssText=`width:${a?l:w}px;height:${a?w:l}px;left:${q.x-(a?l:w)/2}px;top:${q.y-(a?w:l)/2}px`;pipeEl.insertBefore(c,v);const z=c.getContext('2d');a?z.setTransform(0,r,-r,0,l*r,0):z.setTransform(r,0,0,r,0,0);const o={z,l,w,d,L:m-l/2,c,seen:true,last:-1};new IntersectionObserver(e=>{o.seen=e[0].isIntersecting;o.seen&&pgo()}).observe(c);return o});
 glass.forEach(o=>pane(o,calm?0:1,calm?1:0,3));tank.fit();pgo()}
/* one section: b..f is the part with water in it (0 top, 1 bottom) */
function pane(o,b,f,t){const{z,l,w,d}=o,x=w/2,R=d*.62,r=R*.80;z.clearRect(0,0,w,l);let g=z.createLinearGradient(x-R,0,x+R,0);[[0,'#3d6a9acc'],[.1,'#c4dcf088'],[.3,'#f4fbff55'],[.72,'#cfe2f244'],[.9,'#7fa3c688'],[1,'#2f578ccc']].forEach(e=>g.addColorStop(...e));z.fillStyle=g;z.fillRect(x-R,0,R*2,l);
 if(f>b){const y0=b*l,y1=f*l;z.save();z.beginPath();z.rect(x-r,y0,r*2,y1-y0);z.clip();g=z.createLinearGradient(x-r,0,x+r,0);[[0,'#0a6fae'],[.22,'#1fb4ea'],[.42,'#7fe9ff'],[.6,'#2cbcf0'],[1,'#0b78ba']].forEach(e=>g.addColorStop(...e));z.fillStyle=g;z.fillRect(x-r,y0,r*2,y1-y0);z.lineCap='round';
  for(let i=0;i<4;i++){z.beginPath();for(let y=y0;y<=y1+4;y+=4){const p=(y-t*430)*.052+i*1.7;const X=x+Math.sin(p)*r*.62;y===y0?z.moveTo(X,y):z.lineTo(X,y)}z.strokeStyle=i%2?'#e9fdffaa':'#0a64a666';z.lineWidth=i%2?1.5:2.6;z.stroke()}
  for(let i=0;i<9;i++){const y=((i*97.3+t*(300+i*23))%(l+20))-10;z.beginPath();z.arc(x+Math.sin(i*2.4+t*5)*r*.6,y,1+i%3*.55,0,7);z.fillStyle='#ffffffb8';z.fill()}
  z.restore();z.fillStyle='#effcffdd';if(f<1){z.beginPath();z.ellipse(x,y1,r,r*.45,0,0,7);z.fill()}if(b>0){z.beginPath();z.ellipse(x,y0,r,r*.3,0,0,7);z.fill()}}
 z.fillStyle='#ffffffe6';z.fillRect(x-R*.56,3,R*.20,l-6);z.fillStyle='#ffffff77';z.fillRect(x+R*.52,3,R*.12,l-6);z.fillStyle='#1d3f7a99';z.fillRect(x-R,0,1,l);z.fillRect(x+R-1,0,1,l)}
const flow=(on,skip=0)=>{const n=performance.now()/1000;if(on)runs.push({a:n-skip/PS,e:0,cap:n+14});else{const r=runs[runs.length-1];if(r&&!r.e)r.e=n+1.6}pgo()};
function prun(n){pid=0;n/=1000;let live=false;for(const r of runs)if(!r.e&&n>r.cap)r.e=n;runs=runs.filter(r=>!r.e||(n-r.e)*PS<6500);
 for(const o of glass){let b=1,f=0;for(const r of runs){const F=clamp(((n-r.a)*PS-o.L)/o.l,0,1),B=r.e?clamp(((n-r.e)*PS-o.L)/o.l,0,1):0;if(F>B){b=Math.min(b,B);f=Math.max(f,F)}}const k=f>b?1:0;if(o.seen&&(k||o.last!==0))pane(o,b,f,n%1000);o.last=k}
 if(runs.length&&!document.hidden)pid=requestAnimationFrame(prun)}
const pgo=()=>{if(!pid&&!calm&&runs.length)pid=requestAnimationFrame(prun)};
addEventListener('cw-flow',e=>flow(e.detail));
let pb=0;addEventListener('cw-size',e=>{dropX=e.detail;cancelAnimationFrame(pb);pb=requestAnimationFrame(plumb)});
/* the tank: the same glass and water as the letters, in front of the pale wall */
const tank=(()=>{const cv=$('#tank'),bs=$('#branch'),N=11,r=11;let gl,p1,u1,p2,u2,vb,pb2,fail=false,ok=false,w=0,h=0,q=1,dp=1,T=0,lvl=0,want=0,n=0,amp=0,on=false,src=0,head=0,hv=0,tail=0,tv=0,tx=0,rows=[],y0=0,y1=0,bub=[],id=0,lt=0,seen=false,im=null,box=null,cnt=0,slow=0,queued=false;
 let fin;const done=new Promise(r=>fin=r),Lv=k=>y0+(y1-y0)*k/N;
 function setup(){gl=cv.getContext('webgl',{premultipliedAlpha:true,antialias:false,alpha:true});if(!gl)throw 0;
  const F=FS.replace('*vec3(1.9,2.15,1.65)+vec3(.05,.15,.175)','*mix(vec3(.40,.90,1.04),vec3(.10,.60,.92),clamp((q.y-uLev)/uFd.y*1.5,0.,1.))+vec3(.0,.02,.03)').replace('w+=vec3(.55,.80,1.)*cz*.10*(1.-d);','if(q.x<uS.x-40.)w+=vec3(.60,.95,1.)*min(caus(q/vec2(250.,210.)),1.1)*.30*smoothstep(4.,60.,q.y-lx)*(1.-.6*d);').replace('sin(q.x*.35+uT*6.)','sin(q.x*.045+uT*2.+sin(q.x*.021)*2.)').replace('e=rr*.30*nz','e=rr*(q.x<uS.x-30.?.95:.30)*nz').replace('*.98+vec3(.012,.02,.035)','*vec3(.90,.955,.985)').replace('g*=1.-.48*smoothstep(.86,1.,d)','g*=1.-.62*smoothstep(.80,1.,d)').replace('float sh=smoothstep(1.42,.62,ds)*mix(.40,.50,below)','float sh=smoothstep(2.,.62,ds)*.42');
  [p1]=mk(VS,F,gl);gl.bindAttribLocation(p1,0,'a');gl.linkProgram(p1);[p2]=mk(PV,PF,gl);gl.bindAttribLocation(p2,0,'a');gl.linkProgram(p2);const U=p=>{const u={},m=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<m;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return u};u1=U(p1);u2=U(p2);
  vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);pb2=gl.createBuffer()}
 const rest=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));async function field(){/* distance to the glass, as in the letter textures */const B=box,cx=(B.l+B.r)/2,cy=(B.t+B.b)/2,hx=(B.r-B.l)/2,hy=(B.b-B.t)/2,S=new Float32Array(w*h),K=new Float32Array(w*h),yb=B.b-54,cR=34,seg=(x,y,a,b,c,d)=>{const X=c-a,Y=d-b,t=clamp(((x-a)*X+(y-b)*Y)/(X*X+Y*Y),0,1);return Math.hypot(x-a-X*t,y-b-Y*t)};
  for(let y=0;y<h;y++){if(y%48===47)await rest();for(let x=0;x<w;x++){const R=y<cy?Math.min(hx,150):58,ax=Math.abs(x-cx)-hx+R,ay=Math.abs(y-cy)-hy+R,sd=Math.min(Math.max(ax,ay),0)+Math.hypot(Math.max(ax,0),Math.max(ay,0))-R;let k=-sd/r,dT=k<.35?1-k:.65*Math.exp(-(k-.35)*.30);
   let tb=Math.min(seg(x,y,tx,rows[0],tx,yb-cR),seg(x,y,tx-cR,yb,B.r-14,yb));if(x>tx-cR&&y>yb-cR)tb=Math.min(tb,Math.abs(Math.hypot(x-tx+cR,y-yb+cR)-cR));const dt=tb/r,i=y*w+x;S[i]=Math.min(dT,dt)}}
  const o=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++){if(y%48===47)await rest();for(let x=0;x<w;x++){const i=y*w+x,gx=S[y*w+Math.min(w-1,x+1)]-S[y*w+Math.max(0,x-1)],gy=S[Math.min(h-1,y+1)*w+x]-S[Math.max(0,y-1)*w+x],m=Math.hypot(gx,gy)||1,d=Math.min(1,S[i]);o[i*4]=128+gx/m*d*127;o[i*4+1]=128+gy/m*d*127;o[i*4+2]=clamp(S[i],0,2)*127.5;o[i*4+3]=255}}return new ImageData(o,w,h)}
 function fit(){if(fail||!ready)return;const wide=root.clientWidth>1120;if(!wide){fin();cv.style.display='none';bs.innerHTML='';ok=false;return}const s0=svc.getBoundingClientRect(),bt=$$('.svc button').map(b=>b.getBoundingClientRect()),vx=bt[0].left+52,G=parseFloat(getComputedStyle(svc).paddingLeft),hb=$('.say h2').getBoundingClientRect(),L=G-26,Tp=hb.top-s0.top-60,colW=$('.say').clientWidth;
  tx=Math.round(vx-66-L);w=Math.round(tx+48);rows=bt.map(b=>b.top-s0.top+36-Tp);h=Math.round(rows[N-1]+78);const tT=hb.bottom-s0.top-Tp+28+30*Math.ceil(372/(colW/9.6))+34;box={l:26,r:tx-64,t:tT,b:rows[N-1]+34};y0=box.b-46;y1=box.t+58;
  cv.style.cssText=`display:block;left:${L}px;top:${Tp}px;width:${w}px;height:${h}px`;const m=bs;m.setAttribute('width',s0.width);m.setAttribute('height',s0.height);let X=defs(3);
  rows.forEach(y=>{const Y=y+Tp;X+=`<path d="M${L+tx+r} ${Y+11}H${vx-2}" stroke="#14275c" stroke-opacity=".22" stroke-width="10"/>`+copper(`M${L+tx+r-2} ${Y}H${vx-6}`,11)+ring(3,L+tx+r+3,Y,90,12,9)});for(let k=1;k<=N;k++){const R=Math.min(150,(box.r-box.l)/2),e=Math.max(0,box.t+R-Lv(k)),ix=R-Math.sqrt(R*R-e*e);X+=`<path d="M${L+box.l+22+ix} ${Lv(k)+Tp}h${k%5?20:34}" stroke="#0b2f78" stroke-opacity=".62" stroke-width="2.200" stroke-linecap="round"/>`}m.innerHTML=X;
  queued=true;ok=false;build()}
 let job=0;async function build(){if(!queued)return;queued=false;if(soft)q=Math.min(q,.72);const me_=++job;try{if(!gl)setup();if(!im){im=await img('assets/wall-pale.avif');await im.decode()}await rest();const F_=await field();if(me_!==job)return;await rest();dp=Math.min(1.25,devicePixelRatio||1)*q;cv.width=Math.round(w*dp);cv.height=Math.round(h*dp);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),wr=$('.tiles').getBoundingClientRect(),me=cv.getBoundingClientRect(),bw=Math.max(wr.width,1500),k=bw/im.width;x.drawImage(im,(wr.width-bw)/2-(me.left-wr.left),-(me.top-wr.top),bw,im.height*k);build.w=tex(c,gl);build.f=tex(F_,gl);lvl=lvl||y0;want=Lv(n);if(calm)lvl=want;ok=true;draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));await rest();await rest();await new Promise(r=>setTimeout(r,120));fin();go()}catch(e){fail=true;fin();cv.style.display='none';bs.innerHTML='';console.warn(e)}}
 function draw(){if(!ok)return;gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.BLEND);gl.useProgram(p1);const u=u1;[build.w,build.f,build.f].forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)});gl.uniform1i(u.uW,0);gl.uniform1i(u.uFt,1);gl.uniform1i(u.uG,2);gl.uniform1f(u.uCa,0);gl.uniform2f(u.uR,cv.width,cv.height);gl.uniform2f(u.uFd,w,h);gl.uniform1f(u.uDp,dp);gl.uniform1f(u.uT,T);gl.uniform1f(u.uLev,lvl);gl.uniform1f(u.uAmp,amp);gl.uniform1f(u.uRr,r);gl.uniform1f(u.uWh,0);gl.uniform1f(u.uIn,.80);gl.uniform1f(u.uSw,1);gl.uniform3f(u.uF,0,0,1);gl.uniform3f(u.uD,-999,-999,9999);gl.uniform4f(u.uWs,0,0,1/w,1/h);gl.uniform4f(u.uS,tx,-99,r*.52,on?1:0);gl.uniform4f(u.uO,src,tail,head,0);gl.uniform4f(u.uTl,0,0,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);
  if(bub.length){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(p2);gl.uniform1i(u2.uW,0);gl.uniform2f(u2.uR,cv.width,cv.height);gl.uniform1f(u2.uDp,dp);gl.uniform3f(u2.uF,0,0,1);gl.uniform4f(u2.uWs,0,0,1/w,1/h);gl.bindBuffer(gl.ARRAY_BUFFER,pb2);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(bub.flatMap(b=>[b.x,b.y,b.r,1])),gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.drawArrays(gl.POINTS,0,bub.length)}}
 function step(dt){T+=dt;const up=lvl-want>.5,sp=72;if(on){hv+=1500*dt;head=Math.min(head+hv*dt,h);if(!up){tv+=1500*dt;tail+=tv*dt;if(tail>lvl){on=false}}else{tail=src;tv=0}}
  const wetIn=!on||head>=lvl;if(up&&wetIn){lvl=Math.max(want,lvl-sp*dt);amp=Math.min(2.4,amp+dt*5);if(Math.random()<dt*30)bub.push({x:box.r-20-Math.random()*50,y:box.b-54+(Math.random()-.5)*10,r:1.4+Math.random()*2.8,v:46+Math.random()*60,u:-(30+Math.random()*150),p:Math.random()*9})}else if(lvl<want-.5)lvl=Math.min(want,lvl+sp*1.3*dt);
  amp*=Math.exp(-dt*1.3);for(const b of bub){b.y-=b.v*dt;b.x+=(b.u+Math.sin(T*8+b.p)*14)*dt;b.u*=Math.exp(-dt*1.6);if(b.x<box.l+16)b.x=box.l+16}bub=bub.filter(b=>b.y>lvl+3)}
 function loop(t){id=0;if(!ok||!seen||document.hidden)return;const raw=(t-lt)/1000;lt=t;if(raw<.5){cnt++;slow+=raw;if(cnt===20){if(slow/20>.045&&q>.45){q*=.72;dp=Math.min(1.25,devicePixelRatio||1)*q;cv.width=Math.round(w*dp);cv.height=Math.round(h*dp)}cnt=0;slow=0}}let d=Math.min(.05,raw);while(d>0){step(Math.min(d,.017));d-=.017}draw();if(on||bub.length||Math.abs(lvl-want)>.5||amp>.04)id=requestAnimationFrame(loop);else amp=0}
 const go=()=>{if(!id&&!calm){lt=performance.now();cnt=slow=0;id=requestAnimationFrame(loop)}};
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){build();go()}},{rootMargin:'500px'}).observe(svc);
 addEventListener('cw-valve',e=>{const v=e.detail;n=v.n;if(v.on&&!calm&&glass[2])flow(true,glass[2].L),setTimeout(()=>flow(false),900);if(!ok)return;want=Lv(n);if(calm){lvl=want;draw();return}if(v.on){amp=Math.max(amp,1.2);if(rows[v.i]<lvl){on=true;src=head=tail=rows[v.i];hv=60;tv=0}}go()});
 return{fit,done,get dbg(){return{ok,lvl,want,on,q,n,w,h,fail}}}})();window.__tank=tank;
addEventListener('cw-ready',()=>requestAnimationFrame(plumb));new ResizeObserver(()=>{cancelAnimationFrame(pb);pb=requestAnimationFrame(plumb)}).observe($('.tiles'));document.fonts&&document.fonts.ready.then(()=>{sig='';plumb()});
/* ---- start */
if(gl)(async()=>{try{[P1,U1]=mk(VS,FS);gl.bindAttribLocation(P1,0,'a');gl.linkProgram(P1);[P2,U2]=mk(PV,PF);gl.bindAttribLocation(P2,0,'a');gl.linkProgram(P2);for(const[p,u]of[[P1,U1],[P2,U2]])for(const k in u)u[k]=gl.getUniformLocation(p,k);
 {const x=gl.getExtension('WEBGL_debug_renderer_info'),n=x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):'';if(/swiftshader|llvmpipe|software|basic render/i.test(n)){soft=true;q=scene.clientWidth<=760?.6:.8}}buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);pbuf=gl.createBuffer();
 size();const[f,gm]=await Promise.all([img(`assets/f-${kind}.webp`),img(`assets/g-${kind}.webp`)]);await wallImg.decode().catch(()=>{});if(!wallImg.naturalWidth)await new Promise(r=>wallImg.onload=r);texW=tex(wallImg);texF[kind]=tex(f);texG[kind]=tex(gm);ready=true;size();draw();scene.classList.add('live');dispatchEvent(new Event('cw-ready'));
 let bz=0;new ResizeObserver(()=>{cancelAnimationFrame(bz);bz=requestAnimationFrame(async()=>{const k0=kind,fr=s.vol/total();size();if(kind!==k0){s.vol=fr*total();s.on=s.don=false;drops=[];if(!texF[kind]){ready=false;const k2=kind,[a,b]=await Promise.all([img(`assets/f-${k2}.webp`),img(`assets/g-${k2}.webp`)]);texG[k2]=tex(b);texF[k2]=tex(a);ready=true}}draw();go()})}).observe(scene);
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;seen&&go()}).observe(scene);document.addEventListener('visibilitychange',()=>go());
 ui();if(calm){s.vol=total();s.ca=1;T=4;ui();draw()}else Promise.all([new Promise(r=>setTimeout(r,900)),Promise.race([tank.done,new Promise(r=>setTimeout(r,2600))])]).then(()=>{if(touched)return;setTap(1);auto=()=>{if(s.want<=0)auto=null}});go();window.__s=s;window.__total=total
}catch(e){console.warn(e);scene.classList.add('still')}})();else scene.classList.add('still');
/* ---- the rest of the page */
const nav=$('#nav'),menu=$('.menu'),open=v=>{nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',v)};menu.onclick=e=>{e.stopPropagation();open(!nav.classList.contains('open'))};addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){open(false);menu.focus()}});document.addEventListener('click',e=>{if(!e.target.closest('#nav'))open(false)});
const toast=$('.toast');let tt;document.addEventListener('click',e=>{if(e.target.closest('[data-x]')){e.preventDefault();open(false);toast.textContent='This page isn’t part of the concept.';toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2200)}});
const big=$('#big'),tabs=$$('.heads .row>button'),show=b=>{tabs.forEach(x=>x.setAttribute('aria-pressed',x===b));big.textContent=b.textContent;big.classList.remove('in');void big.offsetWidth;big.classList.add('in')};tabs.forEach(b=>b.onclick=()=>show(b));$('.nx').onclick=()=>show(tabs[(tabs.findIndex(x=>x.getAttribute('aria-pressed')==='true')+1)%tabs.length]);
const pick=new Set,msg=$('#form textarea');$$('.svc button').forEach(b=>b.onclick=()=>{const t=b.textContent.trim(),on=!pick.has(t);on?pick.add(t):pick.delete(t);b.setAttribute('aria-pressed',on);const l=[...pick];$('.picked').hidden=!l.length;$('.picked span').textContent=l.join(', ');dispatchEvent(new CustomEvent('cw-valve',{detail:{i:$$('.svc button').indexOf(b),on,n:pick.size}}));if(!msg.dataset.own)msg.value=l.length?l.join(', '):''});msg.addEventListener('input',()=>msg.dataset.own=msg.value?1:'');
$('#form').addEventListener('submit',e=>{e.preventDefault();$('.sent').textContent='This is a design preview. Please contact Clear Water Plumbing & Heating at (919) 247-8085.'});
})();
