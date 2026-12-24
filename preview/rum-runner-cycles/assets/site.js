(()=>{
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- road ---------- */
const VS='#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 R;uniform float P,T,L,X,HZ,F,PT;uniform vec3 S[2];uniform sampler2D A;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.27+ns(p*4.3+3.)*.15+ns(p*8.7)*.08;}
float C(float z){return 13.*sin(z/74.)+7.*sin(z/41.+1.3);}
float dC(float z){return 13./74.*cos(z/74.)+7./41.*cos(z/41.+1.3);}
float bend(float Z){return C(P+Z)-C(P)-dC(P)*Z;}
const float H=1.3;
vec3 sky(vec2 u){float y=max(u.y,0.);
 vec3 c=mix(vec3(1.,.42,.13),vec3(.62,.13,.15),smoothstep(0.,.13,y));
 c=mix(c,vec3(.17,.09,.2),smoothstep(.08,.3,y));c=mix(c,vec3(.035,.045,.1),smoothstep(.2,.62,y));
 float cl=fb(vec2(u.x*1.6+dC(P)*1.6+3.,y*9.));c+=vec3(.55,.12,.05)*smoothstep(.5,.85,cl)*smoothstep(.42,.06,y)*.55;
 vec2 g=(u+vec2(dC(P),0))*70.;vec2 id=floor(g);float s=h2(id);c+=smoothstep(.985,1.,s)*smoothstep(.45,.0,length(fract(g)-.5))*smoothstep(.22,.55,y)*.8;return c;}
float lamp(vec2 g){/* headlight on the ground: x,z */
 float a=g.x/(g.y+1.5);float w=exp(-a*a*9.);return w*(9.5/(g.y+5.5))*smoothstep(62.,8.,g.y)*smoothstep(1.,5.5,g.y)*2.;}
void main(){
 vec2 u=(gl_FragCoord.xy-.5*R)/R.y;u.y-=HZ;float s=sin(L),c=cos(L);u=mat2(c,-s,s,c)*u;
 vec3 col=sky(u);
 /* far tree line */
 float tx=(u.x/F+dC(P))*26.;float tl=.018+.03*fb(vec2(tx*.35,2.))+.022*ns(vec2(tx*2.6,5.))+.012*ns(vec2(tx*9.,1.));
 col=mix(col,vec3(.03,.022,.035),smoothstep(tl+.003,tl-.003,u.y));
 float gz=1e4;
 if(u.y<0.){
  float Z=H*F/-u.y;gz=Z;float gx=u.x*Z/F;float x=gx+X-bend(Z);/* road coords, 0 = centre line */
  float w=P+Z,ft=1./(1.+Z*.05),px=Z/(F*R.y);
  float gr=ns(vec2(x*46.,w*46.))*ft+ns(vec2(x*9.,w*4.))*.5;
  vec3 as=vec3(.075,.075,.085)*(.62+.6*gr);
  as*=1.-.22*smoothstep(.5,.0,abs(abs(x-1.75)-.85))*.9;
  float cr=smoothstep(.03,.0,abs(x-2.7+.5*(fb(vec2(w*.35,1.))-.5)))*step(.55,ns(vec2(w*.12,9.)));as*=1.-.5*cr*ft;
  vec3 gd=mix(vec3(.10,.085,.05),vec3(.045,.06,.028),fb(vec2(x*.9,w*.5)))*(.45+1.1*ns(vec2(x*13.,w*8.))*ft+.3);
  float e=abs(x)-3.75+.12*ns(vec2(w*2.,3.));vec3 gc=mix(as,gd,smoothstep(-px,px+.06,e));
  float pw=max(px,.008);
  float ye=smoothstep(pw,-pw,abs(abs(x)-.13)-.05),we=smoothstep(pw,-pw,abs(abs(x)-3.42)-.055);
  float wear=.72+.28*ns(vec2(x*30.,w*7.));
  gc=mix(gc,vec3(.95,.62,.03)*wear,ye);gc=mix(gc,vec3(.82)*wear,we);
  float l=lamp(vec2(gx,Z));vec3 lt=vec3(1.,.93,.8)*l*2.3+vec3(.30,.16,.17)*.75;
  col=gc*lt;col+=(ye*vec3(1.,.6,.02)+we*vec3(.9))*l*.55;
  /* reflectors */
  float cz=mod(w,12.)-6.;float rz=max(.09,px*Z*.5/H);float rf=smoothstep(rz,rz*.4,abs(cz))*smoothstep(max(.07,px*1.6),.0,abs(x));
  col+=rf*vec3(1.,.72,.12)*min(3.,30./Z)*smoothstep(110.,50.,Z);
  /* wet sheen toward the sunset */
  col+=vec3(.55,.2,.09)*exp(-abs(u.y)*17.)*.42*(1.-smoothstep(0.,.05,e));
  float fg=1.-exp(-Z*.0085);col=mix(col,vec3(.26,.085,.075),fg*.85);
 }
 /* pines, far to near */
 float sp=6.5,i0=floor(P/sp);
 for(int i=17;i>=1;i--){float k=i0+float(i),z=k*sp-P;if(z<.7)continue;
  for(int q=0;q<2;q++){float sd=q==0?-1.:1.,id=k*2.+float(q);float r=h1(id),r2=h1(id+.37);
   float tx=sd*(6.3+r*7.)+(q==1?1.4:0.)+bend(z)-X+0.;float sc=F/z;vec2 d=vec2(u.x/sc-tx,u.y/sc+H);
   float ap=1./(sc*R.y);if(abs(d.x)>4.||d.y<-.2)continue;
   float ht=11.+r2*6.,bow=.35*(r-.5)*d.y*.12;d.x-=bow;
   float wd=mix(.2+.1*r,.09,clamp(d.y/ht,0.,1.))+.02*ns(vec2(d.y*7.,id));
   float a=smoothstep(ap,-ap,abs(d.x)-wd)*step(d.y,ht)*step(0.,d.y+.05);
   float cy=(d.y-ht*.78)/(ht*.26);float cw=1.9*(1.-cy*cy)*(.55+.45*r);float nn=fb(vec2(d.x*2.1+id*3.,d.y*2.4));
   float cap=0.;if(abs(cy)<1.&&cw>0.)cap=smoothstep(.5,.56,nn+.34*(1.-abs(d.x)/cw)-.10);
   if(max(a,cap)<.01)continue;
   float sh=.35+.65*sqrt(max(0.,1.-pow(d.x/max(wd,.01),2.)));float bark=.55+.7*ns(vec2(d.x*26.+id,d.y*4.5));
   float lb=exp(-pow(u.x/F*1.55,2.)*3.)*min(1.,13./(z+4.))*exp(-max(d.y-1.2,0.)*.17)*smoothstep(80.,14.,z)*2.3;
   vec3 tc=vec3(.36,.24,.16)*bark*sh*lb+vec3(.05,.026,.032);
   vec3 cc=vec3(.05,.075,.035)*lb*.8+vec3(.028,.022,.03);
   float fg=1.-exp(-z*.0085);vec3 fo=vec3(.26,.085,.075)*.55;
   col=mix(col,mix(cc,fo,fg*.6),cap*smoothstep(1.2,5.,z));col=mix(col,mix(tc,fo,fg*.7),a);
  }}
 /* signs */
 for(int i=1;i>=0;i--){float z=S[i].x;if(z<1.2||z>130.)continue;float hw=S[i].z,sc=F/z;
  vec2 d=vec2(u.x/sc-(mix(6.1,4.75,PT)+bend(z)-X),u.y/sc+H);float ap=1./(sc*R.y);
  float rl=min(1.75,30./(z+3.))*smoothstep(125.,60.,z)+.05;
  if(d.y>0.&&d.y<1.9){float a=max(smoothstep(ap,-ap,abs(abs(d.x)-hw*.55)-.05),0.);col=mix(col,vec3(.42)*rl*(.6+.4*sin(d.x*90.)),a);}
  vec2 t=vec2(d.x/hw,(d.y-1.55-hw)/hw);
  if(abs(t.x)<1.&&abs(t.y)<1.){vec2 cell=vec2(mod(S[i].y,4.),floor(S[i].y/4.));vec2 q=(vec2(t.x*.5+.5,.5-t.y*.5)*.984+.008+cell)*vec2(.25,.5);
   vec4 k=textureLod(A,q,max(0.,log2(512./(2.*hw*sc*R.y))));col=mix(col,k.rgb/max(k.a,.001)*rl*(1.+.0*z),k.a);}
 }
 vec2 v=gl_FragCoord.xy/R-.5;col*=1.-.55*dot(v,v);
 col=1.-exp(-col*1.25);col=pow(col,vec3(.86));
 col+=(h2(gl_FragCoord.xy+fract(T))-.5)/200.;o=vec4(col,1.);}`;
const GS=`#version 300 es
precision highp float;out vec4 o;uniform vec2 R;uniform float A;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 env(float a){/* a: -1 below, 1 above */
 vec3 c=mix(vec3(.02,.02,.03),vec3(.5,.14,.08),smoothstep(-.75,-.1,a));c=mix(c,vec3(1.,.55,.3),smoothstep(-.1,.02,a));c=mix(c,vec3(.10,.09,.16),smoothstep(.02,.1,a));
 c=mix(c,vec3(.35,.38,.5),smoothstep(.35,.62,a));c=mix(c,vec3(1.),smoothstep(.66,.74,a)*smoothstep(.95,.84,a));return c;}
void main(){vec2 f=gl_FragCoord.xy;float U=f.x/R.y,W=R.x/R.y,y=(f.y/R.y-.5)*2.;float px=2./R.y;
 float x=U/W;float cap=smoothstep(.93,.985,x);
 float r=.66;int m=0;/* rubber */
 if(x<.055){r=.52;m=1;}else if(x<.085){r=.95;m=1;}else if(x<.115){r=.86;m=2;}else if(x>.90){m=1;r=.72-.0*x;if(x>.955)r=.72*sqrt(max(0.,1.-pow((x-.955)/.045,2.)));}
 if(m==0){r+=.022*sin((x-.115)*3.14159/.785)*1.;float e=smoothstep(.115,.128,x)*smoothstep(.90,.887,x);r-=(1.-e)*.03;}
 float al=smoothstep(r+px,r-px,abs(y));if(al<.003){o=vec4(0);return;}
 float n=clamp(y/r,-1.,1.),nz=sqrt(max(0.,1.-n*n)),a=asin(n)-A;vec3 c;
 if(m==0){
  float X=(x-.115)*W;
  float band=step(.17,x)*step(x,.845);
  /* longitudinal ribs with a waffle break */
  float k=a*17./6.28318;float rb=abs(fract(k)-.5)*2.;float g=smoothstep(.62,.80,rb);
  float cut=smoothstep(.030,.018,abs(fract(X*4.2)-.5)/4.2);g=max(g,cut);
  float sl=clamp((fract(k)-.5)*3.,-1.,1.)*smoothstep(.35,.62,rb)*(1.-g);
  float nn=n+sl*.42;float df=.10+.55*max(0.,nn*.62+nz*.5);float sp=pow(max(0.,1.-abs(nn-.60)*1.8),9.)*.5;
  float gr=.86+.28*h2(floor(vec2(X*300.,a*170.)));
  c=vec3(.11,.112,.125)*df*2.4*gr+sp*vec3(.62,.66,.78)*gr*.62;c+=vec3(.8,.26,.1)*pow(max(0.,1.-abs(nn+.12)*2.6),5.)*.13;
  c*=mix(1.,.20,g*band+g*(1.-band)*.0);
  c*=smoothstep(0.,.02,abs(x-.115)+.004)*1.;
 }else if(m==1){c=env(n+(x>.955?(x-.955)*7.:0.));c*=.35+.65*nz+.2;if(x>.90&&x<.908)c*=.3;}
 else{c=vec3(.09)+vec3(.5)*pow(max(0.,1.-abs(n-.6)*2.),6.);}
 c*=.5+.5*smoothstep(0.,.35,nz);c=pow(c,vec3(.9));o=vec4(c*al,al);}`;
function mk(cv,fs,alpha){const g=cv.getContext('webgl2',{alpha,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance',preserveDrawingBuffer:false});if(!g)return null;
 const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,35713))throw Error(g.getShaderInfoLog(x));return x};
 const p=g.createProgram();g.attachShader(p,sh(35633,VS));g.attachShader(p,sh(35632,fs));g.bindAttribLocation(p,0,'p');g.linkProgram(p);if(!g.getProgramParameter(p,35714))throw Error(g.getProgramInfoLog(p));g.useProgram(p);
 g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);
 return{g,u:n=>g.getUniformLocation(p,n)}}
/* sign faces: 4 x 2 atlas */
const FACE=[['g','Leland','Winnabow','Shallotte'],['d','Lean','into it'],['w','HD M8','Oil change','$199.99'],['g','Wilmington','Jacksonville','Whiteville'],['d','Pick','your line'],['w','Sportster','Full service','$399.99'],['logo'],['w','Chain','Clean, lube, adjust','$69.99']];
/* spacing: distance along the road, metres */
const GAP=54,face=i=>((i%8)+8)%8;
function atlas(logo){const c=document.createElement('canvas');c.width=2048;c.height=1024;const x=c.getContext('2d');x.textAlign='center';
 const T=(s,px,X,Y,w,mx)=>{x.font=`${w||700} ${px}px BC`;const m=x.measureText(s).width;if(m>mx){px*=mx/m;x.font=`${w||700} ${px}px BC`}x.fillText(s,X,Y)};
 const rr=(X,Y,W,H,r)=>{x.beginPath();x.roundRect(X,Y,W,H,r)};
 FACE.forEach((f,i)=>{const X=(i%4)*512,Y=(i>>2)*512;x.save();x.beginPath();x.rect(X+4,Y+4,504,504);x.clip();x.translate(X,Y);
  if(f[0]=='g'){x.fillStyle='#00664a';rr(8,40,496,432,36);x.fill();x.strokeStyle='#fff';x.lineWidth=10;rr(22,54,468,404,26);x.stroke();x.fillStyle='#fff';x.textAlign='left';f.slice(1).forEach((s,j)=>{T(s,118,56,174+j*122,600,400)});}
  if(f[0]=='d'){x.translate(256,256);x.rotate(Math.PI/4);x.fillStyle='#ffc20a';rr(-176,-176,352,352,30);x.fill();x.strokeStyle='#111';x.lineWidth=10;rr(-162,-162,324,324,20);x.stroke();x.rotate(-Math.PI/4);x.fillStyle='#111';T(f[1],122,0,-6,700,250);T(f[2],122,0,98,700,290);}
  if(f[0]=='w'){x.fillStyle='#f4f3ee';rr(36,8,440,496,36);x.fill();x.strokeStyle='#111';x.lineWidth=12;rr(52,24,408,464,24);x.stroke();x.fillStyle='#111';T(f[1],128,256,152,700,360);T(f[2],70,256,240,600,360);T(f[3],180,256,430,700,372);}
  if(f[0]=='logo'){x.fillStyle='#a90f16';rr(36,8,440,496,36);x.fill();x.strokeStyle='#fff';x.lineWidth=8;rr(50,22,412,468,24);x.stroke();const h=440,w=h*664/916;x.drawImage(logo,256-w/2,36,w,h);}
  x.restore()});return c}

const rc=$('#road'),gc=$('#gc'),grip=$('#grip'),thr=$('#thr'),mph=$('#mph'),hero=$('#hero');
const st={pos:6,v:9,thr:0,want:0,lean:0,steer:0,sx:0,x:1.75,roll:0,held:false,gl:false,scale:1,on:true};window.Ride=st;
const near=()=>{const b=Math.floor(st.pos/GAP)+1;return[b,b+1]};
let road,gp,UR={},UG={};
const curv=z=>-(13/74/74)*Math.sin(z/74)-(7/41/41)*Math.sin(z/41+1.3);
function size(){for(const [c,m,q] of[[rc,Math.min(devicePixelRatio,1.5)*st.scale,road],[gc,Math.min(devicePixelRatio,2),gp]]){if(!q)continue;const w=Math.round(c.clientWidth*m),h=Math.round(c.clientHeight*m);if(c.width!=w||c.height!=h){c.width=w;c.height=h}q.g.viewport(0,0,w,h)}}
function draw(t){if(!road)return;size();const g=road.g,W=rc.width,H=rc.height,pt=W/H<.8?1:0;
 g.uniform2f(UR.R,W,H);g.uniform1f(UR.P,st.pos);g.uniform1f(UR.T,t%10);g.uniform1f(UR.L,st.roll);g.uniform1f(UR.X,st.x);g.uniform1f(UR.HZ,pt?-.14:.045);g.uniform1f(UR.F,pt?.62:.92);g.uniform1f(UR.PT,pt);
 const[a,b]=near();g.uniform3fv(UR.S,[a*GAP-st.pos,face(a),pt?1.55:1.6,b*GAP-st.pos,face(b),pt?1.55:1.6]);g.drawArrays(4,0,3);
 const q=gp.g;q.uniform2f(UG.R,gc.width,gc.height);q.uniform1f(UG.A,st.thr*1.25);q.clearColor(0,0,0,0);q.clear(16384);q.drawArrays(4,0,3)}
let last=0,slow=0,n=0,raf=0;
function tick(ms){raf=0;const dt=Math.min(.05,(ms-last)/1000||.016),gap=ms-last;last=ms;
 st.thr+=(st.want-st.thr)*(1-Math.exp(-dt*(st.held?16:9)));
 const vt=9+st.thr*23;st.v+=(vt-st.v)*(1-Math.exp(-dt*(vt>st.v?1.5:.8)));st.pos+=st.v*dt;
 st.sx+=(st.steer-st.sx)*(1-Math.exp(-dt*4));st.x+=((1.75+st.sx*1.05)-st.x)*(1-Math.exp(-dt*2.4));
 const lt=-curv(st.pos+st.v*.5)*-st.v*4.2+st.sx*.24;st.roll+=(Math.max(-.34,Math.min(.34,lt))-st.roll)*(1-Math.exp(-dt*3.4));
 mph.textContent=Math.round(st.v*2.2);draw(ms/1000);
 if(gap<200&&n++>20){slow=slow*.95+gap*.05;if(slow>30&&st.scale>.36){st.scale*=.82;slow=16;n=0}}
 go()}
function go(){if(!raf&&st.on&&road&&!RM&&!document.hidden)raf=requestAnimationFrame(tick)}
function still(){draw(1)}
async function start(){try{const lg=new Image();lg.src='assets/logo.webp';await Promise.all([lg.decode(),document.fonts.load('700 40px BC','Leland'),document.fonts.load('600 40px BC','Oil')]);
 road=mk(rc,FS,false);if(!road)throw 0;gp=mk(gc,GS,true);const g=road.g;
 g.bindTexture(3553,g.createTexture());g.pixelStorei(37441,1);g.texImage2D(3553,0,6408,6408,5121,atlas(lg));g.generateMipmap(3553);g.texParameteri(3553,10241,9987);g.texParameteri(3553,10242,33071);g.texParameteri(3553,10243,33071);
 for(const k of['R','P','T','L','X','HZ','F','PT','S'])UR[k]=road.u(k);UG={R:gp.u('R'),A:gp.u('A')};st.gl=true;
 if(RM){st.pos=GAP-15;$('#cue').textContent='Tap the grip to ride to the next sign.';$('.mph').hidden=true;$('#ctl').classList.add('solo');still()}else draw(0);
 rc.classList.add('on');rc.addEventListener('webglcontextlost',e=>{e.preventDefault();road=null;rc.classList.remove('on');$('#ctl').hidden=true});go()}
 catch(e){road=null;$('#ctl').hidden=true;if(e)console.warn(e)}}
start();st.draw=()=>draw(1);
addEventListener('resize',()=>{if(RM||!raf)draw(1)});document.addEventListener('visibilitychange',()=>{last=performance.now();go()});
new IntersectionObserver(([e])=>{st.on=e.isIntersecting;last=performance.now();go()}).observe(hero);
const next=()=>{st.pos=(Math.floor((st.pos+16)/GAP)+1)*GAP-15;still()};
let y0=0,x0=0,s0=0;
grip.addEventListener('pointerdown',e=>{e.preventDefault();grip.classList.add('ptr');thr.focus({preventScroll:true});if(RM)return next();grip.setPointerCapture(e.pointerId);st.held=true;y0=e.clientY;x0=e.clientX;s0=0;st.want=.12});
grip.addEventListener('pointermove',e=>{if(!st.held)return;st.want=Math.max(0,Math.min(1,.12+(e.clientY-y0)/90));st.steer=Math.max(-1,Math.min(1,(e.clientX-x0)/90));thr.value=st.want*100});
const rel=()=>{if(!st.held)return;st.held=false;st.want=0;st.steer=0;thr.value=0};
grip.addEventListener('pointerup',rel);grip.addEventListener('pointercancel',rel);grip.addEventListener('lostpointercapture',rel);
hero.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'&&!st.held){st.steer=Math.max(-1,Math.min(1,(e.clientX/innerWidth-.5)*2))}});
hero.addEventListener('pointerleave',()=>{if(!st.held)st.steer=0});
/* keys: up/down twist, left/right lean; the throttle springs back */
let kt;thr.addEventListener('keydown',e=>{grip.classList.remove('ptr');const k=e.key;if(!/^Arrow|^Home$|^End$|^ $|^Enter$/.test(k))return;e.preventDefault();if(RM)return next();
 if(k=='ArrowUp')st.want=Math.min(1,st.want+.2);if(k=='ArrowDown')st.want=Math.max(0,st.want-.2);if(k=='End')st.want=1;if(k=='Home')st.want=0;if(k=='ArrowLeft')st.steer=-1;if(k=='ArrowRight')st.steer=1;thr.value=st.want*100;
 clearTimeout(kt);kt=setTimeout(()=>{st.want=0;st.steer=0;thr.value=0},1600)});
thr.addEventListener('blur',()=>{if(!st.held){st.want=0;st.steer=0;thr.value=0}});

/* ---------- prices ---------- */
const HD='Most Harley-Davidson tires',o='Oil change',f='Full service with oil change',TR=['Rear tire service','$135.99','t'],TF=['Front tire service','$69.99','t'],BF=['Brake system flush','$109.99','t'],CH=['Chain clean, lube and adjust','$69.99','t'];
const N1='Oil changes and full services use a black filter and conventional oil. Chrome filters and synthetic oil are extra.',N0='Oil changes use a black filter and conventional oil. Chrome filters and synthetic oil are extra.',N2='Tire prices don&rsquo;t include parts, and cover most models.',N3='All prices are before tax. Corrosion, broken bolts or heavy wear can add to the bill, and bikes over 10 years old are billed on actual time.';
const B=[['HD Big Twin',[[o,'$189.99'],[f,'$429.99'],TR,TF],[N1,N2]],['HD M8',[[o,'$199.99'],[f,'$449.99'],TR,TF],[N1,N2]],['HD Sportster',[[o,'$169.99'],[f,'$399.99'],TR,TF],[N1,N2]],['HD Softail',[[o,'$169.99'],TR,TF],[N0,N2]],
['Indian Big Twin',[[o,'$189.99'],BF],[N0,'The flush price is labor only.']],['Indian Scout or FTR',[[o,'$169.99'],BF],[N0,'The flush price is labor only.']],['Sportbike',[['Rear tire service','$99.99'],['Front tire service','$69.99'],['Air filter service','$109.99','t'],CH],[N2,'Air filter and chain prices are labor only.']],['Off-road',[['Priced by the bike','Call us','t'],CH],['The chain price is labor only.']]];
const bk=$('#bikes'),pl=$('#pl'),plate=$('#plate');
B.forEach((b,i)=>{const e=document.createElement('button');e.type='button';e.role='radio';e.setAttribute('role','radio');e.textContent=b[0];e.onclick=()=>pick(i,1);bk.append(e)});
function pick(i,u){[...bk.children].forEach((e,j)=>{e.setAttribute('aria-checked',i==j);e.tabIndex=i==j?0:-1});const b=B[i];pl.innerHTML=`<h3>${b[0]}</h3>`+b[1].map(r=>`<div class="row ${r[2]||''}"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('');$('#fine').innerHTML=[...b[2],N3].join(' ');
 if(u){plate.classList.remove('sw');void plate.offsetWidth;plate.classList.add('sw');$('#fb').value=b[0]}}
const arrows=(el,fn)=>el.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const c=[...el.children],i=(c.indexOf(document.activeElement)+d+c.length)%c.length;fn(i,1);c[i].focus()});
arrows(bk,pick);pick(1);

/* ---------- jobs ---------- */
const jb=[...$('#jobs').children],open=e=>jb.forEach(x=>x.setAttribute('aria-expanded',x===e));
jb.forEach(e=>{e.addEventListener('click',()=>open(e));e.addEventListener('focus',()=>{if(e.matches(':focus-visible'))open(e)});e.addEventListener('pointerenter',v=>{if(v.pointerType=='mouse')open(e)})});
$('#f').addEventListener('submit',e=>{e.preventDefault();$('#fn').textContent='This is a design preview. Please contact Rum Runner Cycles at 910-465-3636.'});
})();
