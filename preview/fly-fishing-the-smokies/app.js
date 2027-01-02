(()=>{
const $=s=>document.querySelector(s),pool=$('#pool'),cv=$('#gl'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
$('#mb').onclick=e=>{const o=$('#nav').classList.toggle('on');e.currentTarget.setAttribute('aria-expanded',o);e.currentTarget.textContent=o?'Close':'Menu'};
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const F=`precision highp float;
uniform vec2 R,C,E;uniform float S,T,H,B,A,PI0,G,PH;uniform vec2 CP;
uniform vec4 fl[4];uniform vec2 fr[4];uniform vec4 bu[12];
uniform sampler2D bed,dep,sky,wat,fa,fb,pho,b1,b2,s1,s2;
const float P=3.14159265;
const vec3 DEEP=vec3(.018,.085,.062),LIT=vec3(.10,.27,.17);
vec2 grad(vec2 p){float t=T;
 vec2 a=texture2D(wat,p*.21+vec2(.012,-.055)*t).rg-.5,b=texture2D(wat,p.yx*.43+vec2(.06,-.021)*t).gr-.5,c=texture2D(wat,p*1.05+vec2(-.03,-.13)*t).rg-.5;
 return a*.056+b*.026+c*.009;}
vec3 lin(vec3 c){return c*c;}
vec3 skyc(vec3 r){float q=acos(clamp(r.z,0.,1.))/(P*.5);q+=.085*sin(P*q);vec2 d=normalize(r.xy+1e-5);return lin(texture2D(sky,.5+.497*q*vec2(d.x,-d.y)).rgb)*1.25;}
vec2 eq(vec3 d){return vec2(atan(d.x,d.y)/(2.*P)+.5,1.-clamp((radians(30.)-asin(clamp(d.z,-1.,1.)))/radians(120.),0.,1.));}
float caus(vec2 q){float a=texture2D(wat,q*.33+vec2(.011,-.03)*T).b,b=texture2D(wat,q.yx*.29+vec2(-.022,.013)*T).b;return min(a,b)*2.4+a*b*2.+.12*(a+b);}
vec3 fogc(vec3 d){return mix(DEEP,LIT,smoothstep(-.5,.9,d.z));}
vec3 bedc(vec3 d,float extra,vec3 look){vec2 u=eq(d);vec2 dc=texture2D(dep,u).rg;float z=max(dc.r*9.,.3);vec3 c=lin(texture2D(bed,u).rgb);
 vec3 q=d*z;float L=.5+2.3*caus(q.xy*1.15+q.z*.4);float D=z+extra;
 c*=L*vec3(1.,1.04,.82)*1.5;return mix(fogc(look),c*exp(-D*vec3(.20,.07,.13)),exp(-D*.17)*smoothstep(.25,.8,dc.g)*smoothstep(-.995,-.80,d.y/max(length(d.xy),.001)));}
float fres(float ci,float ct){if(ct<=0.)return 1.;float a=1.333,rs=(a*ci-ct)/(a*ci+ct),rp=(a*ct-ci)/(a*ct+ci);return .5*(rs*rs+rp*rp);}
vec3 water(vec2 fc){
 vec2 q=(fc-C)/S;float k=dot(q,q);vec3 v=vec3(2.*q,1.-k)/(1.+k);      // stereographic: circles stay circles
 float cp=CP.x,sp=CP.y;vec3 d=vec3(v.x,v.z*cp-v.y*sp,v.z*sp+v.y*cp);
 vec3 db=normalize(vec3(d.xy,d.z+(1.-min(H,1.))*.8));vec2 bd=texture2D(dep,eq(db)).rg;   // the bed drops away as we rise
 float sd=d.z>.012?H/d.z:1e3;
 vec3 col;float cv=d.z<.012?1.:(db.z<.48&&bd.r*9.<sd)?smoothstep(.25,.8,bd.g):0.;vec3 bc=cv>0.?bedc(db,0.,d):vec3(0.);
 if(cv>.995)col=bc;
 else{
  vec2 p=d.xy*sd;vec2 w=p+E;float far=exp(-sd*.13);vec2 g=grad(w)*far*(.55+.45*min(H,1.))*A;
  float al=0.;vec3 fc2=vec3(0.);
  for(int i=0;i<4;i++){vec2 r=w-fl[i].xy;float s=fl[i].z;if(dot(r,r)<s*s*.5){
    vec2 o=vec2(r.x*fr[i].x+r.y*fr[i].y,-r.x*fr[i].y+r.y*fr[i].x)/s;
    for(int j=0;j<6;j++){float m=j>2?-1.:1.;int n=j>2?j-3:j;vec2 f=n==0?vec2(.0675,.4675):n==1?vec2(.185,.3025):vec2(.16,.04);f.x*=m;
      vec2 e=o-f;float G2=exp(-dot(e,e)*2600.);vec2 dg=e*G2*44.;g-=vec2(dg.x*fr[i].x-dg.y*fr[i].y,dg.x*fr[i].y+dg.y*fr[i].x);}
    vec2 uv=vec2(.5-o.x,.5+o.y)+g*.03;if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){float bi=1.3*smoothstep(.55,.32,H);vec4 t=fl[i].w<.5?texture2D(fa,uv,bi):texture2D(fb,uv,bi);al=t.a;fc2=lin(t.rgb/max(t.a,.02));}}}
  vec3 n=normalize(vec3(g,-1.));float ci=-dot(d,n);
  vec3 tr=refract(d,n,1.333);float F0=fres(ci,tr==vec3(0.)?0.:-dot(tr,n));
  vec3 rf=reflect(d,n);rf.z=-abs(rf.z)-.02;float hb=(H+.6)/-rf.z;vec3 Q=vec3(p,H)+rf*hb;
  vec3 re=bedc(normalize(vec3(Q.xy,-.6)),sd*.55+hb*.4,rf);
  vec3 ab=exp(-min(sd,9.)*vec3(.16,.045,.10));
  vec3 up=vec3(0.);if(F0<1.){vec3 r1=refract(d,n,1.3365),r2=refract(d,n,1.3295);
    up=vec3(skyc(r1==vec3(0.)?tr:r1).r,skyc(tr).g,skyc(r2==vec3(0.)?tr:r2).b);
    float l=dot(up,vec3(.33));up=mix(up,fc2*mix(1.25,1.9,smoothstep(.9,.4,H))*(.6+.4*l),al);}
  float rim=smoothstep(.0,.10,F0)*(1.-smoothstep(.35,.95,F0));
  col=mix(up*(1.+rim*.5)+vec3(.05,.08,.07)*rim,re,F0);col=mix(fogc(d),col*ab,exp(-min(sd,30.)*.085));col=mix(col,bc,cv);
 }
 // soft shafts falling from the window
 vec2 zc=C+vec2(0.,S*(1.-CP.y)/CP.x);vec2 z=fc-zc;float an=atan(z.x,-z.y),rr=length(z)/S;
 float sh=texture2D(wat,vec2(an*.38+T*.006,.3+T*.011)).b*.6+texture2D(wat,vec2(an*.9-T*.009,.7)).b*.4;
 col+=vec3(.20,.30,.15)*sh*exp(-rr*1.25)*smoothstep(.62,.95,rr)*.55*smoothstep(.3,1.,H);
 for(int i=0;i<12;i++){vec2 e=(fc-bu[i].xy)/bu[i].z;float r2=dot(e,e);if(r2<1.){float ed=sqrt(1.-r2);
   float hi=smoothstep(.55,.98,r2)*.55+.9*smoothstep(.16,.0,length(e-vec2(-.34,.42)))+.35*smoothstep(.5,.9,r2)*step(0.,e.y);
   col=mix(col,col*1.25+vec3(.75,.9,.78)*hi,bu[i].w*smoothstep(1.,.86,r2));}}
 return col;}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
vec3 pic(vec2 u,float bias){vec2 pa=vec2(1600./1064.,1.);float ar=R.x/R.y;vec2 sc=ar>pa.x?vec2(1.,pa.x/ar):vec2(ar/pa.x,1.);return lin(texture2D(pho,.5+(clamp(u,0.,1.)-.5)*sc,bias).rgb)*1.03;}
// drops and threads of thrown water: each bends the river behind it and catches the sun
void drops(inout vec3 c,vec3 t,vec2 u,float k,float bias){if(t.b<.02)return;vec2 g=(t.rg-.5)/.33;vec3 N=normalize(vec3(-g.x,g.y,.62));
 vec3 th=pic(u-N.xy*vec2(R.y/R.x,1.)*.30,bias+1.);float e=1.-N.z;vec3 q=th*(1.12-.55*smoothstep(.35,.8,e)*step(N.y,.15))+vec3(.55,.68,.66)*smoothstep(.25,.75,e)*max(N.y,0.);
 q+=vec3(1.,.97,.86)*(2.6*pow(max(dot(N,normalize(vec3(.38,.62,.72))),0.),70.)+.8*pow(max(dot(N,normalize(vec3(-.45,-.5,.75))),0.),30.));q+=vec3(.30,.34,.32)*smoothstep(1.,4.,bias);c=mix(c,q,smoothstep(.1,.6,t.b)*k);}
vec3 over(vec2 fc,float b){
 vec2 u=fc/R;float bias=4.6*(1.-smoothstep(.45,1.45,b));
 float clr=smoothstep(-.25,.30,(b-.80)*1.15-(1.-u.y)),am=1.-clr;                      // water runs off from the top down
 vec2 q=vec2(u.x*R.x/R.y,u.y);vec2 w1=texture2D(wat,vec2(q.x*1.9,q.y*.30+b*.85)).rg-.5,w2=texture2D(wat,vec2(q.x*4.3+.4,q.y*.55+b*1.5)).rg-.5;vec2 w=w1+.5*w2;
 vec3 c=pic(u+w*vec2(.085,.05)*am,bias);c+=vec3(.95,1.,.96)*pow(max(w.x*1.1+w.y*.5,0.),2.)*2.6*am;
 for(int i=0;i<3;i++){float f=float(i),ag=b-.36-f*.11;if(ag>0.){float sc=mix(.55,2.5+f*1.1,1.-exp(-ag*(1.9-.3*f)));vec2 d=(fc-.5*R)/R.y+vec2((f-1.)*.10,.16+ag*ag*.62);
   float an=f*2.1;d=vec2(d.x*cos(an)-d.y*sin(an),d.x*sin(an)+d.y*cos(an));vec2 t=d/sc+vec2(.5,.38);
   if(t.x>.01&&t.x<.99&&t.y>.01&&t.y<.99)drops(c,(i==1?texture2D(s2,t):texture2D(s1,t)).rgb,u,smoothstep(.0,.16,ag)*(1.-smoothstep(.75,1.35,ag)),bias);}}
 vec2 ld=q*.62+vec2(.1,.05+.05*b*b);drops(c,texture2D(s2,fract(ld)).rgb*vec3(1.,1.,step(.62,length(fract(ld)-vec2(.5,.38)))),u,smoothstep(.45,.6,b)*(1.-smoothstep(1.5,2.15,b)),bias);
 return c;}
vec4 froth(vec2 fc,float b){                                                         // bubbles streaming past, thick enough to go white
 vec2 d=(fc-.5*R)/R.y+vec2(0.,.20);float r=length(d),tk=b*5.2,fl0=floor(tk),fr0=fract(tk);
 float n=texture2D(b2,d*.33+.2,5.).g*.6+texture2D(b1,d*.6+vec2(.1,.5-b*.3),4.).g*.5+texture2D(wat,d*.8+vec2(0.,-b*.9)).r*.35;
 float thick=smoothstep(.02,.34,b+(.5-r)*.16+(n-.6)*.16);
 float sun=.5+.5*clamp((d.y+.25)*1.1,0.,1.);vec3 body=mix(vec3(.50,.74,.66),vec3(1.06,1.07,1.03),clamp(.30+n*.62+sun*.25,0.,1.));
 vec3 c=body;float a=thick*.96;
 for(int i=0;i<4;i++){float ph=(float(i)+fr0)/4.,id=float(i)-fl0;float sc=exp2(mix(-.9,2.1,ph*ph*.5+ph*.5));vec2 t=d/sc+vec2(hs(vec2(id,1.)),hs(vec2(id,7.)));
   vec2 x=mod(id,2.)<.5?texture2D(b1,t).rg:texture2D(b2,t).rg;float w=smoothstep(0.,.25,ph)*(1.-smoothstep(.72,1.,ph))*x.g*smoothstep(0.,.10,b);
   vec3 bc=mix(vec3(.10,.30,.24),vec3(1.12,1.14,1.08),smoothstep(.22,.74,x.r));c=mix(c,bc,w*mix(.92,.62,thick));a=a+(1.-a)*w*.95;}
 float hl=(b-.34)*2.3-r*.9+(n-.62)*.28-texture2D(b1,d*.9+.3).g*.10-texture2D(b2,d*1.3).g*.05,gone=smoothstep(-.02,.07,hl);c+=.22*smoothstep(-.16,0.,hl)*(1.-gone);                        // and torn open from the middle
 return vec4(c,a*(1.-gone));}
void main(){vec2 fc=gl_FragCoord.xy;vec3 c;
 if(B<=0.)c=water(fc);
 else if(B>=2.2)c=pic(fc/R,0.);
 else{vec4 f=froth(fc,B);c=vec3(0.);if(f.a<.995)c=B<.36?water(fc):over(fc,B);c=mix(c,f.rgb,f.a);}
 c*=1.-G*smoothstep(.62,.0,fc.x/R.x)*.42*(B>0.?smoothstep(.7,1.5,B)*1.5:1.);
 c=c*(1.+c*.12)/(1.+c*.28);c=sqrt(max(c,0.));c+=(hs(fc)-.5)/255.;gl_FragColor=vec4(c,1.);}`;
if(!gl){pool.classList.add('still');$('#rise').onclick=e=>{const o=pool.classList.toggle('up');e.currentTarget.textContent=o?'Back under water':'Rise to the fly'};return}
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,V));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
const U={},u=n=>U[n]||(U[n]=gl.getUniformLocation(pr,n));
const aniso=gl.getExtension('EXT_texture_filter_anisotropic');
function tex(i,n,src,rep,mip){return new Promise(ok=>{const im=new Image();im.onload=async()=>{try{await im.decode()}catch(e){}
 gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,1);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n==='fa'||n==='fb');gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,0);
 if(n==='dep'){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height).data,w=c.width,h=c.height,f=new Float32Array(w*h*2);
  for(let y=0;y<h;y++)for(let k=0;k<w;k++){const i=(y*w+k)*4,o=((h-1-y)*w+k)*2,v=(d[i]*16+Math.round(d[i+1]/16))/4095;f[o]=v*v;f[o+1]=d[i+2]/255}
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RG16F,w,h,0,gl.RG,gl.FLOAT,f)}
 else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);
 if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.uniform1i(u(n),i);ok()};im.src='assets/'+src})}
let W,Hh,dpr,cx,cy,Sc,pit,small;
function size(){const r=cv.getBoundingClientRect();small=innerWidth<=820;dpr=Math.min(devicePixelRatio||1,small?1.75:1.5)*q;W=cv.width=Math.round(r.width*dpr);Hh=cv.height=Math.round(r.height*dpr);gl.viewport(0,0,W,Hh);
 const w=r.width,h=r.height;let Rw,zx,zy; // window radius and centre in page pixels
 if(small){const a=$('.say p.a').getBoundingClientRect(),t=pool.getBoundingClientRect().top;if(a.height)band=[a.bottom-t+14,$('#cue').getBoundingClientRect().top-t-8];Rw=Math.min(w*.43,(band[1]-band[0])/2);zx=w*.5;zy=(band[0]+band[1])/2;pit=17}else{Rw=Math.min(h*.335,w*.225);zx=w*.705;zy=h*.475;pit=19}
 const p=pit*Math.PI/180,c=48.6*Math.PI/180,a=Math.PI/2-p,t1=Math.tan((a+c)/2),t0=Math.tan((a-c)/2);
 Sc=Rw/((t1-t0)/2);cx=zx;cy=h-zy-Sc*(t1+t0)/2;geo={w,h,zx,zy,Rw};}
let q=1,geo,band=[260,520];
const proj=(x,y)=>{const l=Math.hypot(x,y,st.H),d=[x/l,y/l,st.H/l],p=pit*Math.PI/180,c=Math.cos(p),s=Math.sin(p),vx=d[0],vz=d[1]*c+d[2]*s,vy=-d[1]*s+d[2]*c;return[cx+Sc*vx/(1+vz),geo.h-(cy+Sc*vy/(1+vz))]};
// four flies ride the current over the window, one behind the other
const flies=[{x:-.34,y:.26,a:.5,s:1.05,k:0},{x:.44,y:.92,a:-.45,s:.95,k:1},{x:-.5,y:2.1,a:.15,s:1,k:1},{x:.40,y:-.52,a:2.2,s:.9,k:0}];
const bub=[...Array(12)].map((_,i)=>({t:Math.random(),i}));
const st={H:1,B:0,ex:0,ey:0,t:6,mode:'under'};let look=[0,0],lk=[0,0],last=0,run=false,vis=true,anim=null;
function draw(){const o=(n,...v)=>gl['uniform'+v.length+'f'](u(n),...v);
 o('R',W,Hh);o('C',cx*dpr,cy*dpr);o('S',Sc*dpr);o('T',st.t);o('H',st.H);o('B',st.B);o('A',1);o('E',st.ex+lk[0],st.ey+lk[1]);const p=pit*Math.PI/180;o('CP',Math.cos(p),Math.sin(p));o('G',small?0:1);o('PH',0);
 const f=[],r=[];flies.forEach(v=>{f.push(v.x,v.y,v.s,v.k);r.push(Math.cos(v.a),Math.sin(v.a))});gl.uniform4fv(u('fl[0]'),f);gl.uniform2fv(u('fr[0]'),r);
 const b=[];bub.forEach((v,i)=>{const g=i%3,x=geo.zx+[-.95,1.02,.55][g]*geo.Rw+Math.sin(v.t*19+i*2)*7+((i*37)%23-11),y=geo.h*(1.03-v.t*.62),rad=(small?2.2:3)+((i*7)%5)*(small?.7:1.25);b.push(x*dpr,(geo.h-y)*dpr,rad*dpr,Math.min(1,v.t*8)*Math.min(1,(1-v.t)*5)*.85)});gl.uniform4fv(u('bu[0]'),b);
 gl.drawArrays(gl.TRIANGLES,0,3)}
let slow=0;
function frame(n){if(!run)return;const dt=Math.min(.05,(n-last)/1000||.016);if(last&&n-last>34&&st.mode!=='up')slow++;else slow=Math.max(0,slow-.5);last=n;
 if(slow>24&&q>.5){q*=.78;slow=0;size()}
 if(st.mode!=='up'||st.B<2.2){st.t+=dt*(st.mode==='under'?1:.7);
 flies.forEach((v,i)=>{if(st.mode!=='under')return;const w=Math.sin(st.t*.5+i*2);v.y-=dt*.155;v.x+=dt*(.035+.03*w);v.a+=dt*.05*Math.cos(st.t*.37+i*1.7);if(v.y<-1.9){v.y=2.6+.4*Math.random();v.x=-.75+1.3*((i*.37+Math.random()*.4)%1)}});
 bub.forEach(v=>{v.t+=dt*(.10+.02*(v.i%4));if(v.t>1)v.t-=1});lk[0]+=(look[0]-lk[0])*.05;lk[1]+=(look[1]-lk[1])*.05;if(anim)anim(n);draw()}
 requestAnimationFrame(frame)}
const go=()=>{const w=vis&&!document.hidden&&!rm&&ready;if(w&&!run){run=true;last=0;requestAnimationFrame(frame)}else if(!w)run=false};let ready=false;
const ez=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,btn=$('#rise');
function near(){let b=null,m=9;flies.forEach(v=>{const d=Math.hypot(v.x-st.ex,v.y-st.ey);if(d<m){m=d;b=v}});return m<1.5?b:flies[0]}
function rise(v){if(st.mode!=='under')return;v=v||near();
 if(rm){st.mode='up';st.B=2.2;draw();up();return}
 st.mode='going';pool.classList.add('going');let t0=0;const ex=st.ex,ey=st.ey;look=[0,0];
 anim=n=>{t0=t0||n;const t=(n-t0)/1000,a=Math.min(1,t/1.15),e=a*a*(.35+.65*a);st.H=1-.64*e;const m=ez(Math.min(1,a*1.25));st.ex=ex+(v.x-ex)*m;st.ey=ey+(v.y-ey)*m;
  if(t>.92){st.B=Math.min(2.2,.001+(t-.92)*.95);if(st.B>.25&&btn.textContent[0]==='R')btn.textContent='Back under water';if(st.B>1.1&&!pool.classList.contains('up'))up();if(st.B>=2.2){st.mode='up';anim=null}}}}
function up(){pool.classList.add('up');pool.classList.remove('going');btn.textContent='Back under water';$('#st').textContent='You broke the surface. Come experience the Smoky Mountains from a completely different perspective.'}
function down(){if(st.mode!=='up')return;st.B=0;st.ex=st.ey=0;st.H=rm?1:.2;pool.classList.remove('up');btn.textContent='Rise to the fly';$('#st').textContent='Back under water.';
 if(rm){st.mode='under';draw();return}st.mode='sink';let t0=0;anim=n=>{t0=t0||n;const a=Math.min(1,(n-t0)/1300);st.H=.2+.8*(1-Math.pow(1-a,3));if(a>=1){st.mode='under';anim=null}}}
btn.onclick=()=>st.mode==='up'?down():rise();
cv.addEventListener('click',e=>{if(st.mode==='up'||st.mode!=='under')return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=null,m=small?75:95;flies.forEach(v=>{const s=proj(v.x-st.ex-lk[0],v.y-st.ey-lk[1]),d=Math.hypot(s[0]-x,s[1]-y);if(d<m){m=d;b=v}});if(b)rise(b);else if(Math.hypot(x-geo.zx,y-geo.zy)<geo.Rw)rise()});
pool.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||st.mode!=='under')return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;look=[(x/r.width-.5)*.16,(.5-y/r.height)*.12];cv.style.cursor=Math.hypot(x-geo.zx,y-geo.zy)<geo.Rw?'pointer':''});
addEventListener('resize',()=>{size();if(!run&&ready)draw()});new IntersectionObserver(e=>{vis=e[0].isIntersecting;go()}).observe(pool);document.addEventListener('visibilitychange',go);
size();Promise.all([tex(0,'bed','bed.webp',0,1),tex(1,'dep','depth.webp',0,0),tex(2,'sky','canopy.webp',0,0),tex(3,'wat','water.webp',1,1),tex(4,'fa','fly_a.webp',0,1),tex(5,'fb','fly_b.webp',0,1),tex(6,'pho','river.webp',0,1),tex(7,'b1','bubbles-1.webp',1,1),tex(8,'b2','bubbles-2.webp',1,1),tex(9,'s1','drops-1.webp',0,1),tex(10,'s2','drops-2.webp',1,1)]).then(()=>{ready=true;size();draw();cv.dataset.ready=1;go();document.fonts.ready.then(()=>{size();draw()})});
})();
