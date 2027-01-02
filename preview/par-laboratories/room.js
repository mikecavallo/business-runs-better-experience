/* One dark room, drawn live: light on a wall, seen through glass vials and mirrored on a bench. */
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,TW=2048,ROWS=4;
/* wavelength to linear sRGB (Wyman, Sloan and Shirley's fit to CIE 1931) */
const g=(x,m,a,b)=>Math.exp(-.5*((x-m)*(x<m?a:b))**2);
function rgb(w){const X=.362*g(w,442,.0624,.0374)+1.056*g(w,599.8,.0264,.0323)-.065*g(w,501.1,.049,.0382),Y=.821*g(w,568.8,.0213,.0247)+.286*g(w,530.9,.0613,.0322),Z=1.217*g(w,437,.0845,.0278)+.681*g(w,459,.0385,.0725);
 let c=[3.2406*X-1.5372*Y-.4986*Z,-.9689*X+1.8758*Y+.0415*Z,.0557*X-.204*Y+1.057*Z];c=c.map(v=>Math.max(v,0));if(w>600)c[2]*=.2;if(w>570&&w<604)c[1]*=1.28;if(w>645)c=[Math.exp(-(((w-645)/48)**2))*.75+.12,.012,.006];const m=Math.max(...c);
 return c.map(v=>v/m*(.5+.5*Math.min(1,m)))}

const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`;
const FS=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 R;uniform float D,yA,yB,yV,yT,r,pitch,shift,lip,hc,gx0,nl,lh;uniform int n;uniform float cxs[5];uniform float li[5];uniform vec3 tint;uniform sampler2D L,A;uniform float mixv[5];
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
vec3 S(float x,float row){return texture(L,vec2(x/R.x,(row+.5)/4.)).rgb;}
float box(float y,float a,float b,float s){return smoothstep(a-s,a+s,y)*(1.-smoothstep(b-s,b+s,y));}
// light on the wall; k softens it (0 sharp, 1 soft)
vec3 wallL(vec2 p,float k){float e=yB+40.;
 vec3 c=S(p.x,0.)*box(p.y,yA,e,1.+k*6.)*(1.-k);
 c+=S(p.x,1.)*box(p.y,yA,e,6.)*(1.+k*2.2);c+=S(p.x,2.)*box(p.y,yA-4.,e,26.);c+=S(p.x,3.)*box(p.y,yA-30.,e+60.,110.);return c;}
vec3 wall(vec2 p){float n=ns(p*.55)*.5+ns(p*1.7)*.3+ns(p*vec2(.02,.012))*.5;vec3 a=vec3(.0011,.0019,.0026)*(1.2-abs(p.x/R.x-.5));vec3 w=wallL(p,0.);float hot=smoothstep(1.1,4.2,max(w.r,max(w.g,w.b)));return a+w*(.70+.42*n)+hot*vec3(.9,.95,1.)*.75;}
vec3 bench(vec2 p){float d=p.y-yB,f=.42*exp(-d/150.)+.07;float k=clamp(d/70.,.0,1.);float w=(ns(vec2(p.x*.03,p.y*2.4))-.5)*3.*k;
 vec2 q=vec2(p.x+w,yB-d*1.5);vec3 c=wallL(q,.35+.65*k)*f;c+=S(p.x,3.)*1.5*exp(-d/90.);return c*(.85+.25*ns(vec2(p.x*.05,p.y*3.)))+vec3(.0016,.0026,.0034);}
vec3 back(vec2 p){return p.y<yB?wall(p):bench(p);}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;
 vec3 c=back(p);
 float yb=yV+lip*.22; // foot of the vials, hidden by the rail
 // glow thrown by the sample in the light
 vec2 gd=(p-vec2(gx0,mix(yT,yV,.62)))/vec2(r*3.6,(yV-yT)*.9);c+=tint*.16*exp(-dot(gd,gd)*1.3)*(p.y<yB?.6:1.);
 for(int i=0;i<n;i++){
  float cx=cxs[i],u=(p.x-cx)/r,m=mixv[i];
  if(abs(u)>1.03||p.y<yT-1.||p.y>yb)continue;
  float aa=1./(r*D),cov=1.-smoothstep(1.-aa,1.+aa,abs(u));float au=min(abs(u),.9995),nz=sqrt(1.-au*au);
  vec3 v;float capB=yT+hc,neck=capB+r*.42;
  float amb=.016+.05*pow(max(0.,1.-abs(u+.45)*1.6),2.);
  vec3 wide=S(p.x,3.)*3.;
  if(p.y<capB){ // ribbed cap
   float ang=asin(clamp(u,-1.,1.)),rib=.5+.5*cos(ang*34.);float top=smoothstep(yT,yT+3.,p.y);
   vec3 rim=S(cx+u*r*6.,2.)*pow(au,5.)*2.6;
   v=vec3(.55,.66,.72)*amb*(.55+.6*rib*step(yT+5.,p.y))*(.55+.45*nz)+rim*(.5+.6*rib)+wide*.10*(.4+rib*.4);v+=vec3(.05,.06,.065)*(1.-top);v*=p.y>capB-2.?.35:1.;
   float cs=1.-smoothstep(1.,1.03,abs(u));cov=cs*smoothstep(yT-1.,yT+.5,p.y);
  }else{
   float fl=neck+r*.34; // liquid surface
   float gls=smoothstep(.84,.97,au);
   float dl=2.*(asin(u)-asin(u/1.333));float men=r*.13*nz;
   vec3 refr;
   if(p.y>fl+men){float off=u*r-3.1*r*tan(clamp(dl,-1.25,1.25));float k=clamp(.02+au*au*.7,0.,1.);refr=p.y<yB?wallL(vec2(cx+off,p.y),k)*.95+.002:bench(vec2(cx+off,p.y))*.9+wallL(vec2(cx+off,yB-1.),.8)*.16;
     refr*=1.-.35*smoothstep(.6,1.,au);
     refr+=tint*m*(.26+.62*nz)*(.8+.35*smoothstep(fl,yb,p.y)); // the sample glows
   }else{refr=back(vec2(cx+u*r*(1.-.05*au),p.y))*.8;float md=abs(p.y-fl-men*(.0+1.));refr+=(wide*.5+tint*m*.7+.02)*exp(-md*md*.5);}
   // thick glass at the edge, and what it mirrors
   float fr=pow(1.-nz,3.);vec3 mir=S(cx+sign(u)*r*(2.+30.*nz),2.)*1.6+S(cx+sign(u)*r*9.,3.)*2.;
   v=refr*(1.-.62*gls)+mir*(fr*.9+.10*gls)+vec3(.55,.75,.85)*(.028*smoothstep(.9,1.,au));
   float hl=exp(-pow((u+.56)/.055,2.))*box(p.y,neck+4.,yb,8.);v+=vec3(.6,.75,.82)*.045*hl;
   if(p.y<neck){float q=(p.y-capB)/(neck-capB);float sh=mix(.80,1.,smoothstep(0.,1.,q));cov*=1.-smoothstep(sh-aa*1.5,sh+aa*1.5,abs(u));v*=.85;v+=wide*.25*(1.-q)*.3;}
   // paper label, lit through from behind
   float lt=neck+r*.95,lb=min(lt+r*lh,yb-3.);
   if(p.y>lt&&p.y<lb&&au<.985){float ang=asin(clamp(u,-1.,1.))/1.5708;vec2 uv=vec2((li[i]+clamp(.5+ang*.62,0.,1.))/nl,(p.y-lt)/(lb-lt));float ink=texture(A,uv).r;
    vec3 thru=(S(cx-u*r*2.,2.)*.9+S(cx,3.)*1.6)*.5+tint*m*.72*(.35+.65*nz);
    vec3 pap=vec3(.80,.86,.88)*(.10+.10*nz)+thru*.9;pap*=.94+.08*ns(p*1.3);v=pap*mix(1.,.07,ink)*(.62+.38*nz);}
  }
  c=mix(c,v,cov);
 }
 // the rail the vials stand in
 if(p.y>yV){float d=(p.y-yV),e=(p.x-shift)/pitch;float ex=0.,in_=1.;if(d<lip&&in_>0.){float br=ns(vec2((p.x-shift)*.02,p.y*3.5));vec3 m=vec3(.009,.013,.016)*(.8+.5*br);
   float edge=exp(-d*d*.35);m+=(S(p.x,2.)*.9+S(p.x,3.)*2.2+.02)*edge*.8;m+=S(p.x,3.)*.22*exp(-d/16.);
   vec2 sq=vec2((fract(e)-.5)*pitch,d-lip*.5);float sr=length(sq)/(lip*.105);if(sr<1.3&&abs(p.x-R.x*.5)>165.){float rg=smoothstep(1.25,1.,sr);m=mix(m,vec3(.004,.006,.007)+S(p.x,2.)*.35*smoothstep(.2,1.,sq.y/(lip*.105))+.012*smoothstep(.2,1.,sq.y/(lip*.105)),rg);}
   float gx=exp(-pow((p.x-gx0)/(r*2.6),2.));m+=tint*gx*(.10*exp(-d/22.)+.5*edge);
   m*=1.-.5*smoothstep(lip-3.,lip,d);c=mix(c,m,in_);}
  else{float dd=max(p.y-yV-lip,0.);c*=mix(1.,smoothstep(-6.,46.,dd+ex*.6),step(ex,60.)*.75);}}
 c*=1.0-.55*smoothstep(yV+lip,R.y,p.y);
 c=1.-exp(-c*1.55);c=pow(c,vec3(1./2.2));c+=(h1(gl_FragCoord.xy)-.5)/190.;o=vec4(c,1);
}`;

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
class Room{ // host: element the canvas fills; o.step(dt) returns true while something moves; o.state() gives this frame's numbers
 constructor(host,cv,o){Object.assign(this,{host,cv,o,q:1,slow:0,seen:false,run:false,last:0,times:[]});this.buf=new Float32Array(TW*ROWS*4);
  if(!this.setup())return;
  this.tick=this.tick.bind(this);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.gl=null;this.run=false;host.classList.add('nogl')});
  cv.addEventListener('webglcontextrestored',()=>{if(this.setup()){host.classList.remove('nogl');this.dirty=true;this.kick()}});
  this.fit=()=>{const b=host.getBoundingClientRect();this.W=b.width;this.H=b.height;this.G=o.size(this.W,this.H,b);this.res();this.dirty=true;this.kick()};
  new ResizeObserver(this.fit).observe(host);
  new IntersectionObserver(e=>{this.seen=e[0].isIntersecting;if(this.seen){this.dirty=true;this.kick()}}).observe(host);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){this.dirty=true;this.kick()}})}
 setup(){const{cv,o}=this,gl=this.gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl||gl.isContextLost()){this.gl=null;return false}
  const mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},P=gl.createProgram();
  gl.attachShader(P,mk(gl.VERTEX_SHADER,VS));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);
  if(!gl.getProgramParameter(P,gl.LINK_STATUS)){this.gl=null;return false}gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  this.U=new Proxy({},{get:(t,n)=>n in t?t[n]:t[n]=gl.getUniformLocation(P,n)});
  const T=u=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[['MIN_FILTER','LINEAR'],['MAG_FILTER','LINEAR'],['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl[v])};
  T(0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,TW,ROWS,0,gl.RGBA,gl.FLOAT,null);T(1);gl.uniform1i(this.U.L,0);gl.uniform1i(this.U.A,1);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,o.labels());
  return true}
 res(){const cap=this.W<861?2:1.5;this.dpr=Math.min(devicePixelRatio||1,cap)*this.q;this.cv.width=Math.round(this.W*this.dpr);this.cv.height=Math.round(this.H*this.dpr)}
 kick(){if(!this.run&&this.gl&&this.seen&&!document.hidden&&this.G){this.run=true;this.last=0;requestAnimationFrame(this.tick)}}
 tick(t){if(!this.gl||!this.seen||document.hidden){this.run=false;return}
  const gap=this.last?t-this.last:16;this.last=t;
  if(gap>24)this.slow++;else this.slow=Math.max(0,this.slow-1); // drop the resolution when frames keep running late
  if(this.slow>12&&this.q>.45){this.q=Math.max(.45,this.q*.75);this.slow=0;this.res()}
  const moving=this.o.step(Math.min(.1,gap/1000));if(moving||this.dirty){this.dirty=false;this.draw();this.drawn=(this.drawn||0)+1}
  if(moving)requestAnimationFrame(this.tick);else this.run=false}
 draw(){const{gl,U,G,buf}=this,s=this.o.state();buf.fill(0);
  for(const[b,m,sweep]of s.light){if(m<.002)continue;for(let j=0,k=0;j<TW*ROWS;j++,k+=3){const a=sweep==null?m:m*clamp((sweep-.15-(j%TW)/TW*.9)/.25,0,1),o=j*4;buf[o]+=b[k]*a;buf[o+1]+=b[k+1]*a;buf[o+2]+=b[k+2]*a}}
  gl.activeTexture(gl.TEXTURE0);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,TW,ROWS,gl.RGBA,gl.FLOAT,buf);gl.viewport(0,0,this.cv.width,this.cv.height);
  gl.uniform2f(U.R,this.W,this.H);gl.uniform1f(U.D,this.dpr);for(const k in G)gl.uniform1f(U[k],G[k]);
  const five=a=>Float32Array.from({length:5},(_,i)=>a[i]??0);
  gl.uniform1f(U.shift,s.shift);gl.uniform1f(U.gx0,s.glowX);gl.uniform1f(U.nl,s.cells);gl.uniform1i(U.n,s.xs.length);
  gl.uniform1fv(U.cxs,five(s.xs));gl.uniform1fv(U.li,five(s.label));gl.uniform1fv(U.mixv,five(s.mix));gl.uniform3fv(U.tint,s.tint);gl.drawArrays(gl.TRIANGLES,0,3)}
}
/* paint lines [x in px, colour, strength, width] into a light strip at four blurs */
function strip(W,list,amp=[3.4,.34,.062,.0165]){const px=TW/W,k=clamp(W/1200,.5,1),sig=[.62+.25*k,3.4*k,17*k,105*k],b=new Float32Array(TW*ROWS*3);
 for(const[x0,c,s,w=1]of list){const x=x0*px;for(let r=0;r<ROWS;r++){const sg=sig[r]*(r<2?w:1)*px,R=Math.min(TW,Math.ceil(sg*3.6));
  for(let i=Math.max(0,Math.floor(x-R));i<=Math.min(TW-1,x+R);i++){const d=(i+.5-x)/sg,v=Math.exp(-.5*d*d)*s*amp[r],o=(r*TW+i)*3;b[o]+=c[0]*v;b[o+1]+=c[1]*v;b[o+2]+=c[2]*v}}}return b}
function tone(L){let t=[0,0,0];for(const[w,s]of L)rgb(w).forEach((v,k)=>t[k]+=v*s);const lo=Math.min(...t)*.55;t=t.map(v=>v-lo);const m=Math.max(...t);return t.map(v=>v/m)}
/* sideways drag with a spring; a flick stops at the nearest stop */
class Slide{constructor(el,o){Object.assign(this,{el,o,pos:o.at,to:o.at,v:0,d:null});
  el.addEventListener('pointerdown',e=>{if(e.button)return;this.d={x:e.clientX,p:this.pos,m:0}});
  addEventListener('pointermove',e=>{const d=this.d;if(!d)return;const dx=e.clientX-d.x;if(!d.m&&Math.abs(dx)>5){d.m=1;try{el.setPointerCapture(e.pointerId)}catch{}el.classList.add('on')}
   if(d.m){let q=d.p+dx/o.unit();const n=o.n-1;if(q<0)q*=.3;if(q>n)q=n+(q-n)*.3;this.pos=q;this.v=0;const k=clamp(Math.round(q),0,n);if(k!==this.to){this.to=k;o.pick(k)}o.room().dirty=true;o.room().kick()}});
  const up=e=>{const d=this.d;if(!d)return;this.d=null;el.classList.remove('on');if(d.m)this.go(Math.round(this.pos));else if(e.type==='pointerup'&&o.tap)o.tap(e)};
  addEventListener('pointerup',up);addEventListener('pointercancel',up)}
 go(i){this.to=clamp(i,0,this.o.n-1);this.o.pick(this.to);this.o.room().dirty=true;this.o.room().kick()}
 step(dt){if(this.d?.m)return false;if(still){const m=this.pos!==this.to;this.pos=this.to;return m}
  const n=Math.ceil(dt/.012);for(let i=0;i<n;i++){this.v+=((this.to-this.pos)*190-this.v*26)*dt/n;this.pos+=this.v*dt/n}
  if(Math.abs(this.to-this.pos)+Math.abs(this.v)>.0008)return true;this.pos=this.to;this.v=0;return false}}
