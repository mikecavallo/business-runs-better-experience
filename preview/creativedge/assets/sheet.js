// A real ray tracer for one sheet of clear acrylic: light goes in at the edge, bounces inside, and only shows at the engraving and the cut edges.
const start=()=>{
const $=s=>document.querySelector(s),box=$('.stage'),cv=$('.stage canvas');if(!cv)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fail=()=>{document.documentElement.classList.remove('js','live');document.documentElement.classList.add('plain','dark')};
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return fail();
const info=gl.getExtension('WEBGL_debug_renderer_info'),slow=/swiftshader|llvmpipe|software|basic render/i.test(info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'');
const TW=1536,TH=973; // engraving picture, same shape as the sheet
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`;
const FS=`#version 300 es
precision highp float;precision highp int;
//LITE
#ifdef LITE
#define CN cone(p,d,sp,.16,1.55,.05,.34,m)
#else
#define CN min(cone(p,d,sp,.16,.62,.055,.24,m),cone(p,d,sp,.62,1.55,.27,.27,m))
#define SH 6
#define HW .1667
#endif
uniform vec2 res,jit;uniform vec4 spot;uniform float clock;uniform vec3 eye,at;uniform float fov;uniform vec2 shift;
uniform mat3 R;uniform vec3 P;      // sheet pose: world = R*local+P
uniform sampler2D ink;uniform float row,hx,fire,lit,room,rig;uniform vec3 lamp;uniform float seed;uniform vec2 turn;
out vec4 o;
const float BZ=-2.4;const vec3 A=vec3(3.,1.9,.2);const float CR=.2,IOR=1.49;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
vec2 slab(vec2 p,vec2 d,vec2 b){vec2 m=1./d,k=abs(m)*b,n=-m*p;vec2 t1=n-k,t2=n+k;return vec2(max(t1.x,t1.y),min(t2.x,t2.y));}
void add(inout vec2 r,vec2 t){if(t.x<t.y){r.x=min(r.x,t.x);r.y=max(r.y,t.y);}}
vec2 circ(vec2 p,vec2 d,vec2 c,float r){p-=c;float a=dot(d,d),b=dot(p,d),q=b*b-a*(dot(p,p)-r*r);if(q<0.)return vec2(1,-1);q=sqrt(q);return vec2(-b-q,-b+q)/a;}
// where a line crosses the rounded outline of the sheet
vec2 outline(vec2 p,vec2 d){d+=vec2(equal(d,vec2(0)))*1e-6;vec2 r=vec2(1e9,-1e9),c=A.xy-CR;add(r,slab(p,d,vec2(A.x,c.y)));add(r,slab(p,d,vec2(c.x,A.y)));
 add(r,circ(p,d,c,CR));add(r,circ(p,d,-c,CR));add(r,circ(p,d,vec2(c.x,-c.y),CR));add(r,circ(p,d,vec2(-c.x,c.y),CR));return r;}
vec3 sideN(vec2 p){vec2 c=A.xy-CR,q=abs(p)-c;if(q.x>0.&&q.y>0.)return vec3(normalize(q)*sign(p),0);return q.x-CR>q.y-CR?vec3(sign(p.x),0,0):vec3(0,sign(p.y),0);}
bool sheet(vec3 p,vec3 d,out float t,out vec3 n){vec2 s=outline(p.xy,d.xy);float iz=1./(abs(d.z)<1e-5?1e-5:d.z),a=(-A.z-p.z)*iz,b=(A.z-p.z)*iz,z0=min(a,b),z1=max(a,b);
 float t0=max(s.x,z0);if(t0>min(s.y,z1)||t0<0.)return false;t=t0;n=z0>s.x?vec3(0,0,-sign(d.z)):sideN((p+d*t0).xy);return true;}
float cut(vec2 q,float lod){vec2 u=vec2(q.x/A.x,-q.y/A.y)*.5+.5;float done=smoothstep(.004,-.004,u.y-row);
 float band=step(abs(u.y-row-.006),.006)*step(u.x,hx);return textureLod(ink,u,lod).r*max(done,band);}
float heat(vec2 q){vec2 u=vec2(q.x/A.x,-q.y/A.y)*.5+.5;float g=row-u.y;return g<0.?0.:exp(-g*26.)*fire;}
float bx(vec3 p,vec3 d,vec3 c,vec3 b,out vec3 n);
vec3 yb(vec3 v){return vec3(turn.x*v.x-turn.y*v.z,v.y,turn.y*v.x+turn.x*v.z);} // world -> base
vec3 yw(vec3 v){return vec3(turn.x*v.x+turn.y*v.z,v.y,-turn.y*v.x+turn.x*v.z);}
float foot(vec3 p,vec3 d,out vec3 n){float t=bx(yb(p-vec3(0,0,BZ)),yb(d),vec3(0,.17,0),vec3(3.3,.17,.42),n);n=yw(n);return t;}
float cone(vec3 p,vec3 d,vec3 c,float y0,float y1,float r0,float r1,out vec3 n){p-=c;float k=(r1-r0)/(y1-y0),e=r0-k*y0;float a=d.x*d.x+d.z*d.z-k*k*d.y*d.y,b=p.x*d.x+p.z*d.z-k*d.y*(k*p.y+e),g=p.x*p.x+p.z*p.z-(k*p.y+e)*(k*p.y+e);
 float best=1e9,q=b*b-a*g;if(q>0.){float t=(-b-sqrt(q))/a;float y=p.y+t*d.y;if(t>0.&&y>y0&&y<y1){best=t;vec3 h=p+d*t;n=normalize(vec3(h.x,-k*length(h.xz),h.z));}}
 float tc=(y0-p.y)/d.y;if(d.y>0.&&tc>0.&&tc<best){vec3 h=p+d*tc;if(dot(h.xz,h.xz)<r0*r0){best=tc;n=vec3(0,-1,0);}}return best;}
float bx(vec3 p,vec3 d,vec3 c,vec3 b,out vec3 n){vec3 m=1./d,q=-m*(p-c),k=abs(m)*b,t1=q-k,t2=q+k;float t=max(max(t1.x,t1.y),t1.z),u=min(min(t2.x,t2.y),t2.z);if(t>u||t<0.)return 1e9;n=-sign(d)*step(t1.yzx,t1.xyz)*step(t1.zxy,t1.xyz);return t;}
vec3 sky(vec3 d){ // the room: pale wall, one long softbox, one window
 float v=d.y;vec3 day=mix(vec3(.80,.815,.83),vec3(.93,.94,.945),smoothstep(-.1,.6,v));vec3 dim=mix(vec3(.060,.064,.076),vec3(.032,.035,.043),smoothstep(-.1,.5,v))+lamp*lit*.15*exp(-dot(d.xy-vec2(.03,-.12),d.xy-vec2(.03,-.12))*9.);
 vec3 c=mix(day,dim,room);float s=smoothstep(.10,.0,abs(v-.72)-.07)*smoothstep(.12,.0,abs(d.x+.12)-.55);c+=s*mix(1.5,.34,room);
 float w=smoothstep(.05,.0,abs(d.x-.80)-.06)*smoothstep(.06,.0,abs(v-.22)-.24);c+=w*mix(vec3(.55),vec3(.16,.18,.22),room);
 if(d.z<0.){vec2 g=vec2(d.x/-d.z-.10-.25*v/-d.z,v/-d.z-1.02);vec2 a=abs(g)-vec2(.50,.36),b=abs(abs(g)-vec2(.0))-.022;float pane=smoothstep(.008,-.008,max(a.x,a.y))*smoothstep(-.004,.004,min(b.x,b.y));c+=pane*vec3(1.75,1.9,2.05)*(.75+.5*(v+.0))*(1.-room);}return c;}
vec3 metal(vec3 n,vec3 d,vec3 tint,float br){vec3 r=reflect(d,n);vec3 c=sky(normalize(r+vec3(0,.02,0)));return c*tint*(.55+.45*max(n.y*.5+.5,0.))*br;}
vec3 toL(vec3 w){return transpose(R)*(w-P);}
vec3 world(vec3 p,vec3 d){
 float t=1e9;vec3 n,c=sky(d);vec3 m;
 if(d.y<-1e-4){t=-p.y/d.y;vec3 h=p+d*t;float far=smoothstep(5.,15.,-h.z);
  // table top: brushed graphite laminate
  float g=ns(h.xz*vec2(3.,60.))*.5+ns(h.xz*vec2(9.,170.))*.5;vec3 alb=vec3(.70,.705,.71)*(.985+.03*g);
  vec2 mq=abs(h.xz-vec2(0,.62))-vec2(4.35,2.2);float mat=smoothstep(.012,-.012,length(max(mq+.16,0.))-.16+min(max(mq.x,mq.y)+.16,0.));
  if(mat>0.){vec2 gr=h.xz-vec2(0,.62);vec2 fw=vec2(.012);vec2 a=abs(fract(gr+.5)-.5),b2=abs(fract(gr*5.+.5)-.5)/5.;float ln=max(smoothstep(.016,.007,min(a.x,a.y)),.35*smoothstep(.010,.004,min(b2.x,b2.y)))*step(max(mq.x,mq.y),-.12);
   vec3 ma=mix(vec3(.062,.066,.072)*(.9+.2*h1(floor(h.xz*160.))),vec3(.34,.35,.36),ln*.55);alb=mix(alb,mix(ma,ma*3.2+.05,room),mat);}
  float sh=1.,hit=0.;float jr=h1(gl_FragCoord.xy*.7+seed*3.1)*6.283;
#ifdef LITE
  {vec2 q=abs(h.xz-vec2(P.x+.25,P.z+.1))-vec2(A.x,mix(A.y,.3,clamp(P.y*.5-.1,0.,1.)));hit=.42*smoothstep(.55,-.1,max(q.x,q.y))*(1.-.6*clamp(P.y*.4,0.,1.));}
#else
  for(int i=0;i<SH;i++){float an=jr+float(i)*2.39996,rr=.50*sqrt((float(i)+fract(jr*7.))*HW);vec3 q=normalize(vec3(-.42+rr*cos(an),1.,.34+rr*sin(an)));vec3 lp=toL(h+vec3(0,.002,0)),ld=transpose(R)*q;float tt;vec3 nn;if(sheet(lp,ld,tt,nn)){hit+=HW*mix(.26,.62,smoothstep(.22,.0,A.z-abs((lp+ld*tt).z)<.0?0.:min(A.x-abs((lp+ld*tt).x),A.y-abs((lp+ld*tt).y))));}vec3 bm;if(foot(h+vec3(0,.002,0),q,bm)<1e8)hit+=HW*.62;
#ifndef LITE
if(rig>.001){vec3 hp=R*vec3((hx*2.-1.)*A.x,(1.-2.*row)*A.y,A.z)+P;hp.x+=(1.-rig)*15.;if(bx(h,q,hp+vec3(0,1.95,-.1),vec3(.62,.42,.46),bm)<1e8||bx(h,q,hp+vec3(0,.85,0),vec3(.24,.7,.24),bm)<1e8||bx(h,q,vec3(0,hp.y+2.02,hp.z-.72),vec3(20.,.26,.2),bm)<1e8)hit+=HW*.42;}
#endif
}
  
#endif
  vec3 hb=yb(h-vec3(0,0,BZ));vec2 be=max(abs(hb.xz)-vec2(3.3,.42),0.);hit+=.34*exp(-length(be)*7.);hit=min(hit,.85);
  sh-=hit;
  vec3 dayc=alb*sh*vec3(1.02,1.03,1.04),dimc=alb*sh*vec3(.062,.066,.078);c=mix(dayc,dimc,room);
  vec3 rf=reflect(d,normalize(vec3((g-.5)*.05,1,0)));float F=.03+.5*pow(1.-max(-d.y,0.),5.);c+=min(sky(rf),vec3(1.))*F*.7;
  // light spilling from the lit edges on to the table
  vec2 e=be;float dd=dot(e,e);c+=alb*lamp*lit*(1.05/(1.+dd*2.6)+.20/(1.+dd*.22));
  // hot spot light while engraving
  vec3 sp=R*vec3((hx*2.-1.)*A.x,(1.-2.*row)*A.y,A.z)+P;float sd=dot(h-sp,h-sp);c+=alb*vec3(1.,.55,.25)*fire*.12/(.25+sd);
  c=mix(c,sky(vec3(d.x,.02,d.z)),far);}
 float b;
 {b=foot(p,d,m);if(b<t){t=b;n=m;vec3 h=yb(p+d*t-vec3(0,0,BZ));float br=.86+.2*ns(vec2(h.x*1.5,(h.y+h.z)*70.));c=metal(n,d,vec3(.80,.815,.83),br);c+=vec3(.05)*(1.-room);{vec3 g=abs(h-vec3(0,.17,0))-vec3(3.3,.17,.42);float bv=smoothstep(.03,.0,min(abs(g.y),1.))*step(abs(m.y),.5);c+=bv*mix(vec3(.35),vec3(.06)+lamp*lit*.35,room);}
   if(n.y>.5){float s=smoothstep(.25,.235,abs(h.z))*step(abs(h.x),3.05);c=mix(c,lamp*lit*2.2+.03,s);c+=lamp*lit*.45*exp(-max(abs(h.z)-.22,0.)*9.);}else c+=lamp*lit*.05;}}
 if(rig>.001){vec3 sp=R*vec3((hx*2.-1.)*A.x,(1.-2.*row)*A.y,A.z)+P;sp.x+=(1.-rig)*15.;
#ifdef LITE
  b=cone(p,d,sp,.16,1.55,.05,.34,m);if(b<t){t=b;c=mix(vec3(.62,.64,.66)*(.45+.6*max(m.x*-.5+m.z*.6,0.)),vec3(.05),room)+vec3(1.,.5,.2)*fire*.2;}
  b=bx(p,d,sp+vec3(0,1.95,-.1),vec3(.62,.42,.46),m);if(b<t){t=b;float y=(p.y+d.y*b)-sp.y;c=mix(vec3(.10)*(1.+1.6*max(m.y,0.)),vec3(.8,.07,.09),step(abs(y-1.72),.05)*step(.5,m.z));}
  b=bx(p,d,vec3(13.5+(1.-rig)*15.,sp.y+2.02,sp.z-.72),vec3(17.,.26,.2),m);if(b<t){t=b;float y=(p.y+d.y*b)-sp.y-2.02;c=vec3(.60,.62,.64)*(.8+.35*max(m.y,0.))*(1.-.85*step(abs(y),.07)*step(.5,m.z));}
#else
  b=cone(p,d,sp,.16,.62,.055,.24,m);if(b<t){t=b;c=metal(m,d,vec3(.98,.74,.42),1.05)+vec3(1.,.5,.2)*fire*.35*max(-m.y,.1);}
  b=cone(p,d,sp,.62,1.55,.27,.27,m);if(b<t){t=b;float y=(p+d*b-sp).y;float kn=step(.62,y)*step(y,.80)*(.75+.25*step(.5,fract(atan(m.z,m.x)*9.)));c=metal(m,d,vec3(.80,.82,.84),kn>0.?kn:1.);
   float gl=smoothstep(.02,.0,abs(y-1.05)-.11);c=mix(c,vec3(.05,.015,.02)+pow(max(dot(m,normalize(vec3(-.5,.2,.8))),0.),18.)*vec3(1.3,.75,.8)+max(m.x,0.)*vec3(.35,.03,.05),gl);c*=1.-.5*smoothstep(.012,.0,abs(abs(y-1.05)-.135)-.006);}
#ifndef LITE
  b=cone(p,d,sp+vec3(.40,0,.05),.34,1.6,.045,.045,m);if(b<t){t=b;c=vec3(.10,.26,.62)*(.35+.9*max(dot(m,normalize(vec3(-.4,.4,.8))),0.))*mix(1.,.3,room);}
  b=cone(p,d,sp+vec3(.40,0,.05),.26,.44,.075,.075,m);if(b<t){t=b;c=metal(m,d,vec3(.95,.74,.42),1.);}
#endif
  b=bx(p,d,sp+vec3(0,1.95,-.1),vec3(.62,.42,.46),m);if(b<t){t=b;vec3 h=p+d*b-sp;c=mix(vec3(.088,.092,.10),vec3(.02),room)*(1.+1.6*max(m.y,0.)+.5*max(m.z,0.))+sky(reflect(d,m))*.05;vec3 g=abs(h-vec3(0,1.95,-.1))-vec3(.62,.42,.46);float e2=smoothstep(.035,.0,abs(m.x)>.5?min(-g.y,-g.z):abs(m.y)>.5?min(-g.x,-g.z):min(-g.x,-g.y));c+=e2*mix(vec3(.26),vec3(.03),room);vec2 sc=abs(h.xy-vec2(0,2.12))-vec2(.34,.10);float vent=step(.5,m.z)*step(max(sc.x,sc.y),0.)*step(.5,fract(h.x*12.));c*=1.-.6*vent;
   float rd=smoothstep(.02,.0,abs(h.y-1.72)-.05)*step(.5,m.z);c=mix(c,vec3(.80,.07,.09)*mix(1.,.3,room),rd);
   
#ifndef LITE
   vec2 q=abs(m.y)>.5?vec2(abs(h.x)-.50,abs(h.z+.1)-.34):vec2(abs(h.x)-.52,abs(h.y-1.95)-.32);float sd=length(q);if(abs(m.x)<.5&&rd<.1){c=mix(c,mix(vec3(.62),vec3(.10),room)*(.7+.6*step(0.,q.y)),smoothstep(.055,.045,sd));c*=1.-.8*smoothstep(.022,.014,sd);}
#endif

   float led=smoothstep(.035,.025,length(h.xy-vec2(.52,1.72)));c=mix(c,vec3(.3,1.,.5),led*step(.5,m.z));}
  b=bx(p,d,vec3(13.5+(1.-rig)*15.,sp.y+2.02,sp.z-.72),vec3(17.,.26,.2),m);if(b<t){t=b;vec3 h=p+d*b;float y=h.y-sp.y-2.02;c=metal(m,d,vec3(.80,.82,.84),.92+.12*ns(h.yx*vec2(60.,1.)));
   if(m.z>.5){float belt=smoothstep(.075,.065,abs(y));c=mix(c,mix(vec3(.045),vec3(.012),room)*(1.+1.3*step(.5,fract((h.x-sp.x*.999)*7.))*step(abs(y),.05)),belt);float sx=abs(fract((h.x-(1.-rig)*15.+3.2)/1.7+.5)-.5)*1.7;float sr=length(vec2(sx,abs(y)-.17));c=mix(c,vec3(.10)*mix(1.,.3,room),smoothstep(.05,.042,sr));c+=smoothstep(.022,.014,sr)*.18*(1.-room);}
   if(m.x<-.5)c=mix(vec3(.075,.078,.085),vec3(.02),room)+.12*smoothstep(.06,.05,length(vec2(h.z-sp.z+.72,y)))*(1.-room);}
#ifndef LITE
  b=bx(p,d,vec3(sp.x+9.7,sp.y+2.46,sp.z-.72),vec3(9.6,.12,.13),m);if(b<t){t=b;vec3 h=p+d*b;float sg=fract((h.x-sp.x)*4.);c=mix(vec3(.07,.072,.078),vec3(.015),room)*(1.+1.2*max(m.y,0.))*(.45+.55*smoothstep(.0,.10,min(sg,1.-sg)));}
#endif
#endif
 }
 return c;}
float fres(float c,float n1,float n2){float s=n1/n2*sqrt(max(0.,1.-c*c));if(s>=1.)return 1.;float t=sqrt(1.-s*s),a=(n1*c-n2*t)/(n1*c+n2*t),b=(n1*t-n2*c)/(n1*t+n2*c);return .5*(a*a+b*b);}
vec3 frost(vec2 q){ // colour of engraved acrylic at this spot
 float dn=(q.y+A.y)/(2.*A.y);float run=1.45-.85*dn;vec3 w=mix(vec3(.93,.94,.95),vec3(.13,.135,.15),room)*(.9+.2*h1(floor(q*110.)));return w+(lamp*1.75+.2)*lit*run+vec3(1.,.45,.12)*heat(q)*3.;}
// One place asks for the room colour, once per bounce: first what the eye meets, then every ray that leaves the sheet.
vec3 trace(vec3 p,vec3 d){
 vec3 lp=toL(p),ld=transpose(R)*d,n,m,q=lp,r=ld,col=vec3(0),tint=vec3(1);float t,T=1.,path=0.;bool in_=sheet(lp,ld,t,n);
 if(in_){float b=foot(p,d,m);if(rig>.001){vec3 sp=R*vec3((hx*2.-1.)*A.x,(1.-2.*row)*A.y,A.z)+P;sp.x+=(1.-rig)*15.;b=min(b,min(CN,min(bx(p,d,sp+vec3(0,1.95,-.1),vec3(.62,.42,.46),m),bx(p,d,vec3(13.5+(1.-rig)*15.,sp.y+2.02,sp.z-.72),vec3(17.,.26,.2),m))));
#ifndef LITE
  b=min(b,cone(p,d,sp+vec3(.40,0,.05),.26,1.6,.05,.05,m));
#endif
 }if(b<t)in_=false;}
 for(int i=0;i<9;i++){vec3 ro=p,rd=d;float w=1.;bool stop=!in_;
  if(in_&&i==0){q=lp+ld*t;float F=fres(-dot(ld,n),1.,IOR);
   if(n.z>.5){float c=cut(q.xy,0.)*.92;col+=c*frost(q.xy);T*=1.-c;}
   // fine polished bevel around the rim
   float rim=n.z!=0.?1.-smoothstep(.0,.035,-(length(max(abs(q.xy)-(A.xy-CR),0.))-CR+min(max(abs(q.x)-A.x+CR,abs(q.y)-A.y+CR),0.))):1.-smoothstep(.0,.03,A.z-abs(q.z));
   col+=T*rim*(mix(vec3(.24,.36,.31),vec3(.05),room)+lamp*lit*1.1);
   ro=p+d*t+R*n*.002;rd=R*reflect(ld,n);w=T*F;T*=1.-F;r=refract(ld,n,1./IOR);q+=r*.0006;}
  else if(in_){vec2 s=outline(q.xy,r.xy);float tz=((r.z>0.?A.z:-A.z)-q.z)/(abs(r.z)<1e-5?1e-5:r.z);float te=min(s.y,abs(tz));bool face=abs(tz)<s.y;q+=r*te;path+=te;tint=mix(vec3(1),vec3(.87,.98,.935),min(path*.13,1.));
   vec3 k=face?vec3(0,0,sign(r.z)):sideN(q.xy);
   if(face&&k.z>0.){float c=cut(q.xy,1.)*.9;col+=T*c*frost(q.xy)*.9;T*=1.-c;}
   if(!face){float bot=smoothstep(-.6,-.95,k.y);float up=(q.y+A.y)/(2.*A.y);vec3 e=lamp*lit*(bot>0.?2.2*bot:mix(1.05,1.75,up));e*=.82+.18*ns(vec2(q.x*7.+q.y*7.,q.z*5.));col+=T*e*.62;T*=mix(1.,.55,lit);col+=T*mix(vec3(.075,.145,.118),vec3(.010,.015,.014),room);T*=.93;}
   float g=fres(dot(r,k),IOR,1.);w=T*(1.-g);if(g<1.){ro=P+R*(q+k*.002);rd=R*refract(r,-k,IOR);}T*=g;r=reflect(r,k);q+=r*.0006;}
  if(w>.004)col+=w*tint*world(ro,rd);
  if(stop||T<.015)break;}
 return in_?col+T*.4*mix(vec3(.8),vec3(.05),room):col;}
void main(){vec2 u=(gl_FragCoord.xy+jit-.5*res)/res.y;u-=shift;vec3 f=normalize(at-eye),s=normalize(cross(f,vec3(0,1,0))),v=cross(s,f);vec3 d=normalize(f+fov*(u.x*s+u.y*v));
 vec3 c=trace(eye,d);
 // soft glow around the engraving, taken from a blurred copy of it
 vec3 lp=toL(eye),ld=transpose(R)*d;float tz=(A.z-lp.z)/ld.z;vec2 q=(lp+ld*tz).xy;if(tz>0.){vec2 a=abs(q)-A.xy;float ins=exp(-max(max(a.x,a.y),0.)*2.2);c+=lamp*lit*ins*(cut(clamp(q,-A.xy,A.xy),4.5)*.38+cut(clamp(q,-A.xy,A.xy),6.)*.46);
  vec2 hp=vec2((hx*2.-1.)*A.x,(1.-2.*row)*A.y);float dd=length((q-hp));c+=fire*(vec3(1.,.86,.62)*exp(-dd*dd*900.)*7.+vec3(1.,.5,.16)*exp(-dd*9.)*.8);}
 if(fire>.0){vec2 v=(gl_FragCoord.xy-spot.xy)/spot.z;float up=v.y;if(up>-.05&&up<2.6){float wob=(ns(vec2(up*1.6-clock*1.7,clock*.35))-.5)*.75*up;float wd=.06+.26*up;float body=exp(-pow((v.x-wob-.10*up)/wd,2.))*smoothstep(-.05,.12,up)*smoothstep(2.6,.5,up);body*=.35+.9*ns(vec2(v.x*3.4+wob*2.,up*2.6-clock*2.6));c=mix(c,vec3(.93,.94,.95),clamp(body*fire*.6,0.,.8));}}
 c*=1.-.16*min(dot(u,u),1.1);c=mix(c,1.-exp(-c*1.25),smoothstep(.55,1.2,max(c.r,max(c.g,c.b))));
 c=pow(max(c,0.),vec3(1./1.12));o=vec4(c+(h1(gl_FragCoord.xy+seed)-.5)/255.,1);}`;
const CP=`#version 300 es
precision highp float;uniform sampler2D a;uniform vec2 res;out vec4 o;void main(){o=vec4(texture(a,gl_FragCoord.xy/res).rgb,1);}`;
// nothing here waits for the drawing code to be prepared: the page stays free and the sheet starts when it is ready
const px=gl.getExtension('KHR_parallel_shader_compile');
const mk=f=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)}gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);const u={};return{p,u:n=>u[n]??(u[n]=gl.getUniformLocation(p,n)),done:()=>!px||gl.getProgramParameter(p,px.COMPLETION_STATUS_KHR),ok:()=>gl.getProgramParameter(p,gl.LINK_STATUS)}};
let M,C;const rest=ms=>new Promise(r=>setTimeout(r,ms));
const until=t=>new Promise(r=>{const f=()=>t()?r():setTimeout(f,16);f()});
const flushed=()=>{const y=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();return until(()=>gl.getSyncParameter(y,gl.SYNC_STATUS)==gl.SIGNALED)};
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const ink=gl.createTexture(),pic=document.createElement('canvas');pic.width=TW;pic.height=TH;const g2=pic.getContext('2d');
let W=0,H=0,n=0;const LO={},HI={},LA={},HA={}; // one pass, and the average of the passes
const LAMP={white:[1,.97,.92],red:[1,.13,.13],blue:[.18,.46,1],green:[.16,1,.42]};
const S={x:0,row:1.1,hx:0,fire:0,lit:0,room:0,rig:0,stand:0,yaw:-.38,pitch:0,lamp:LAMP.red.slice()},G={yaw:-.38,pitch:0,lamp:LAMP.red,lit:0,room:0};
const setWords=t=>{g2.fillStyle='#000';g2.fillRect(0,0,TW,TH);g2.fillStyle='#fff';g2.textAlign='center';g2.textBaseline='alphabetic';const F=s=>g2.font=`700 ${s}px Atk, sans-serif`;
 const ws=t.split(/\s+/).filter(Boolean),mw=TW*.84,mh=TH*.74;let best={s:0,l:[t]};const cutUp=(k)=>{const out=[];const go=(i,l)=>{if(l.length==k-1){out.push([...l,ws.slice(i).join(' ')]);return}for(let j=i+1;j<=ws.length-(k-1-l.length);j++)go(j,[...l,ws.slice(i,j).join(' ')])};go(0,[]);return out};
 for(let k=1;k<=Math.min(3,ws.length);k++)for(const l of cutUp(k)){F(100);const w=Math.max(...l.map(x=>g2.measureText(x).width));const s=Math.min(430,mw/w*100,mh/(k*1.02));if(s>best.s)best={s,l}}
 F(best.s);const lh=best.s*1.02,y0=TH/2-lh*(best.l.length-1)/2+best.s*.345;best.l.forEach((x,i)=>g2.fillText(x,TW/2,y0+i*lh));
 gl.bindTexture(gl.TEXTURE_2D,ink);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,pic);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);n=0};
const buf=(o,w,h)=>{if(o.w==w&&o.h==h)return;o.w=w;o.h=h;o.t=o.t||gl.createTexture();o.f=o.f||gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,o.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,o.t,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)};
const ez=x=>x<=0?0:x>=1?1:x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)};
// flat on the mat -> up and standing in the base, turned by the visitor
const pose=()=>{const k=ez(S.stand),ax=-Math.PI/2*(1-k),ay=S.yaw*k,cx=Math.cos(ax),sx=Math.sin(ax),cy=Math.cos(ay),sy=Math.sin(ay);
 return{R:[cy,0,-sy, sy*sx,cx,cy*sx, sy*cx,-sx,cy*cx],P:[S.x,mix(.2,2.12,k)+Math.sin(k*Math.PI)*.9,mix(.6,-2.4,k)],k}};
let clock=0;
const aim=(o,j)=>{ // everything the shader needs, for a picture of o.w by o.h
 const q=pose(),k=q.k,u=M.u;gl.useProgram(M.p);gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);gl.viewport(0,0,o.w,o.h);
 const st=$('.spot').getBoundingClientRect(),cb=cv.getBoundingClientRect(),vh=cb.height,sx=((st.left+st.right)/2-cb.left-cb.width/2)/vh,sy=(cb.top+vh/2-(st.top+st.bottom)/2)/vh,sw=Math.min(st.width,st.height*1.5)/vh; // the empty .spot box says where the sheet goes
 const eye=[mix(-1.2,-1.6,k),mix(7.6,3.5,k)+S.pitch*k,mix(8.6,11.2,k)-2.4*k],at=[0,mix(.1,2,k),mix(.35,-2.4,k)],fov=mix(.70,.655,k)*(innerWidth>900?1:.88)/sw;
 gl.uniform2f(u('res'),o.w,o.h);gl.uniform2f(u('jit'),j?(j*.7548776662)%1-.5:0,j?(j*.5698402909)%1-.5:0);gl.uniform3f(u('eye'),...eye);gl.uniform3f(u('at'),...at);gl.uniform1f(u('fov'),fov);gl.uniform2f(u('shift'),sx,sy);
 gl.uniformMatrix3fv(u('R'),false,q.R);gl.uniform3f(u('P'),...q.P);for(const x of ['row','hx','fire','lit','room','rig'])gl.uniform1f(u(x),S[x]);gl.uniform3f(u('lamp'),...S.lamp);gl.uniform1f(u('seed'),j%97);gl.uniform2f(u('turn'),Math.cos(S.yaw*k),Math.sin(S.yaw*k));gl.uniform1f(u('clock'),clock);
 if(S.fire){const f=unit(sub(at,eye)),s=unit(cross(f,[0,1,0])),v=cross(s,f),d=sub([(S.hx*2-1)*3+S.x,.4,.6-(1-2*S.row)*1.9],eye),z=dot(d,f)*fov;gl.uniform4f(u('spot'),((dot(d,s)/z+sx)+.5*o.w/o.h)*o.h,((dot(d,v)/z+sy)+.5)*o.h,o.h/z,0)}
 gl.uniform1i(u('ink'),0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,ink);
};
const add=(from,to,j)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,to.f);gl.viewport(0,0,to.w,to.h);gl.useProgram(C.p);gl.uniform2f(C.u('res'),to.w,to.h);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,from.t);if(j){gl.enable(gl.BLEND);gl.blendColor(0,0,0,1/(j+1));gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA)}gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.BLEND)};
const show=o=>{gl.disable(gl.BLEND);gl.disable(gl.SCISSOR_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);if(cv.width!=o.w||cv.height!=o.h){cv.width=o.w;cv.height=o.h}gl.viewport(0,0,o.w,o.h);gl.useProgram(C.p);gl.uniform2f(C.u('res'),o.w,o.h);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,o.t);gl.drawArrays(gl.TRIANGLES,0,3)};
const size=()=>{const b=cv.getBoundingClientRect(),d=slow?Math.min(1,620/b.width):Math.min(devicePixelRatio||1,1.5,1900/b.width),w=Math.max(2,Math.round(b.width*d)),h=Math.max(2,Math.round(b.height*d));if(w==LO.w&&h==LO.h)return;buf(LO,w,h);buf(LA,w,h);n=0;hy=0};
const draw=()=>{size();aim(LO,n);gl.drawArrays(gl.TRIANGLES,0,3);if(moving){show(LO);n=0}else{add(LO,LA,n);show(LA);n++}};
// without a graphics card: once everything is still, a sharp picture is drawn in thin strips, a few milliseconds at a time
let moving=false,hy=0,hp=0,hh=6,busy=false;const PASS=4;
const sharpen=()=>{const b=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1500/b.width);const hh0=hh,w=Math.round(b.width*d),h=Math.round(b.height*d);buf(HI,w,h);buf(HA,w,h);aim(HI,hp);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,hy,HI.w,hh);const t=performance.now();gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);busy=true;flushed().then(()=>{busy=false;const ms=performance.now()-t;hh=Math.max(2,Math.min(60,Math.round(hh*Math.min(1.6,Math.max(.4,24/Math.max(ms,1))))));wake()});hy+=hh0;if(hy>=HI.h){hy=0;add(HI,HA,hp);hp++;show(HA)}};
let go=0,last=0,tl=null,away=null,seen=true,idle=true,next='';
const LOW=slow?3:48,root=document.documentElement;
const E=2.9; // seconds of engraving
const step=dt=>{let mv=false;clock+=dt;const to=(o,k,v,r)=>{const d=v-o[k];if(Math.abs(d)<.0008){if(o[k]!==v){o[k]=v;mv=true}return}o[k]+=d*(1-Math.exp(-dt*r));mv=true};
 if(away!==null){away+=dt;mv=true; // the finished sheet slides off, a blank one slides in
  if(away>.4)G.lit=G.room=0; // it leaves still glowing, then the day comes back
  if(away<.8)S.x=ez(away/.8)**1.5*12;else if(S.stand){S.stand=0;S.row=0;S.lit=0;setWords(next);S.x=9}
  if(away>=.8)S.x=9*(1-ez((away-.8)/.6));if(away>=1.4){S.x=0;away=null;tl=0}}
 if(tl!==null){tl+=dt;mv=true;
  if(tl<.7){S.rig=ez(tl/.7);S.row=0;S.hx=.1;S.fire=0}
  else if(tl<.7+E){S.rig=1;S.row=.10+.80*(tl-.7)/E;const x=(tl*2.1)%2;S.hx=.1+.82*(x<1?ez(x):ez(2-x));S.fire=1}
  else if(tl<1.2+E){S.row=1.1;S.fire=0;S.rig=1-ez((tl-.7-E)/.5);G.room=1;G.lit=1}
  else if(tl<2.7+E){S.rig=0;S.stand=(tl-1.2-E)/1.5}
  else{S.stand=1;tl=null;box.classList.add('on');say('Drag to turn it.')}}
 to(S,'room',G.room,G.room?3.4:5);if(S.room>.3||!G.lit)to(S,'lit',G.lit,G.lit?3.4:6);
 to(S,'yaw',G.yaw,7);to(S,'pitch',G.pitch,7);for(let i=0;i<3;i++)to(S.lamp,i,G.lamp[i],6);
 root.classList.toggle('dark',S.room>.5);return mv};
const loop=t=>{go=0;if(!X.ready)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;const mv=moving=step(dt);if(mv){n=0;hy=hp=0}if(!seen)return;if(mv||n<LOW)draw();else if(slow&&hp<PASS){if(!busy)sharpen();return}idle=!mv&&n>=LOW&&(!slow||hp>=PASS);if(!idle)wake()};
const wake=()=>{if(!go)go=requestAnimationFrame(loop)};
const say=t=>{const e=$('.say');if(e&&e.textContent!=t)e.textContent=t};
const finish=()=>{Object.assign(S,{row:1.1,rig:0,fire:0,stand:1,room:1,lit:1,x:0,yaw:-.38,pitch:0});G.yaw=-.38;G.pitch=0;G.lit=G.room=1;tl=away=null;root.classList.add('dark');box.classList.add('on');say('Drag to turn it.');n=hy=hp=0};
const engrave=t=>{t=(t||'').trim();if(!t)return;next=t;if(calm){setWords(t);finish();return wake()}
 say('Engraving.');box.classList.remove('on');S.fire=0;
 if(S.stand>=1){away=0;G.pitch=0}else{G.lit=0;G.room=0;setWords(t);S.stand=0;S.row=0;S.lit=0;S.x=0;away=null;tl=0}
 G.yaw=-.38;n=0;wake()};
let held=null,from=null;
box.addEventListener('pointerdown',e=>{if(e.target.closest('form')||S.stand<1||away!==null||e.button)return;held=e.pointerId;from=[e.clientX,e.clientY,G.yaw,G.pitch];if(e.pointerType=='mouse')e.preventDefault()});
addEventListener('pointermove',e=>{if(held!==e.pointerId)return;const w=cv.clientWidth;G.yaw=Math.max(-1.15,Math.min(1.15,from[2]+(e.clientX-from[0])/w*3));if(e.pointerType=='mouse')G.pitch=Math.max(-1.9,Math.min(3,from[3]+(e.clientY-from[1])/w*9));wake()});
const off=e=>{if(held===e.pointerId)held=null};addEventListener('pointerup',off);addEventListener('pointercancel',off);
const f=$('.name-it'),touch=matchMedia('(pointer:coarse)').matches;
f.elements.words.addEventListener('focus',()=>{if(innerWidth<=900&&touch)setTimeout(()=>scrollTo({top:$('.spot').getBoundingClientRect().top+scrollY-6,behavior:calm?'auto':'smooth'}),80)});
f.addEventListener('submit',e=>{e.preventDefault();const i=f.elements.words;i.blur();engrave((i.value.trim()||'Your name').slice(0,16))});
f.querySelectorAll('.lamps input').forEach(i=>i.addEventListener('change',()=>{G.lamp=LAMP[i.value];root.dataset.lamp=i.value;wake()}));
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake()}).observe(cv);let rs=0;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{n=hy=hp=0;wake()},60)});cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()});
window.X={S,G,engrave,finish,draw,wake,step,slow,get idle(){return idle},get n(){return n},get hp(){return hp},get tl(){return tl}};
const font=new FontFace('Atk','url(assets/atk.woff2)',{weight:'200 800'});
font.load().then(x=>document.fonts.add(x)).catch(()=>{}).then(()=>slow&&rest(250)).then(()=>{M=mk(slow?FS.replace('//LITE','#define LITE'):FS);C=mk(CP);return until(()=>M.done()&&C.done())}).then(async()=>{if(!M.ok()||!C.ok()){for(const h of gl.getAttachedShaders(M.p)||[])console.error(gl.getShaderInfoLog(h));return fail()}setWords('Making edges matter.');if(slow)await rest(200);
 if(calm)finish();else{S.row=0;S.rig=0}
 // one small first picture gets the drawing code ready before anything is shown
 buf(HI,8,8);aim(HI,0);gl.drawArrays(gl.TRIANGLES,0,3);await flushed();last=performance.now();draw();root.classList.add('live');X.ready=true;
 if(!calm)setTimeout(()=>engrave('Making edges matter.'),500);wake()});
};
// the page itself comes first; the sheet starts once everything else has loaded
document.readyState=='complete'?setTimeout(start,60):addEventListener('load',()=>setTimeout(start,60));
