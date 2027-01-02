/* The room is our own drawing, worked out live in a shader. The looks are Charlotte Seen's own photos, shown whole. */
(function(){
var FS=`#version 300 es
precision highp float;precision highp sampler2DArray;
uniform vec2 R;uniform float F,CY,SH,RUN,EDGE,DOOR,CX,SIGN;uniform int N;uniform vec4 A[6];uniform vec4 B[6];
uniform sampler2DArray T;uniform sampler2D C,G;out vec4 o;
const float ZF=4.35,ZT=8.8,ZW=24.,HW=1.65,TW=5.9;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float box(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
float plan(vec2 p){return min(box(p-vec2(0,(ZF+ZT)*.5),vec2(TW,(ZT-ZF)*.5)),box(p-vec2(0,(ZT+ZW+2.)*.5-.5),vec2(HW,(ZW+2.-ZT)*.5+.5)));}
// one lit photo: returns linear colour and coverage
vec4 card(int i,vec3 ro,vec3 rd,float blur,float px,out vec3 raw){
 raw=vec3(0);vec4 a=A[i],b=B[i];float s=sin(a.w),c=cos(a.w);vec3 n=vec3(s,0,-c),u=vec3(c,0,s),ce=a.xyz;
 float q=dot(rd,n);if(abs(q)<1e-4)return vec4(0);float t=dot(ce-ro,n)/q;if(t<.01)return vec4(0);vec3 p=ro+rd*t-ce;
 vec2 l=vec2(dot(p,u),p.y);float w=max(px*t,blur*.5);vec2 hb=vec2(b.x,b.y);
 float al=1.-smoothstep(-w,w,box(l,hb+.04));if(al<=0.)return vec4(0);
 float ph=1.-smoothstep(-w,w,box(l,hb));vec2 uv=clamp(l/hb*.5+.5,0.,1.);uv.y=1.-uv.y;
 bool back=q>0.;float lod=max(0.,log2(max(px*t,blur)/(hb.y*2.)*1280.));
 vec3 tx=textureLod(T,vec3(uv,b.w),lod).rgb;vec3 white=vec3(.95);
 if(back){vec2 fq=l/vec2(hb.x*.72,hb.x*.348);fq.x=-fq.x;vec3 bk=vec3(.07,.065,.075);if(abs(fq.x)<1.&&abs(fq.y)<1.){vec4 fl=textureLod(G,vec2(fq.x*.5+.5,.5-fq.y*.5),max(0.,lod-1.5));bk=mix(bk,fl.rgb,fl.a);}raw=mix(white,bk,ph);}else raw=mix(white,tx,ph);raw*=b.z;return vec4(lin(raw),al*step(.001,b.z));}
vec3 wall(vec3 p){
 float f=.5+.5*sin(p.x*5.2+ns(vec2(p.x*1.3,p.y*.1))*3.);f=mix(f,ns(vec2(p.x*9.,p.y*.15)),.35);
 float wash=exp(-abs(p.x)*.20)*exp(-max(p.y-1.,0.)*.16);
 vec3 c=vec3(.075,.07,.085)*(.25+.75*f*f)*(.02+RUN*wash*1.15);
 c+=vec3(.30,.02,.03)*(.25+.75*f)*EDGE*.10*exp(-max(p.y,0.)*.8)*exp(-abs(p.x)*.25);
 float d=box(p.xy-vec2(0,1.3),vec2(1.45,1.85));
 vec2 gq=(p.xy-vec2(0,.5))/vec2(1.05,1.9);float gl=exp(-dot(gq,gq)*1.25);
 c=mix(c,vec3(1.,.90,.82)*(.004+gl*(.62*DOOR+.35*RUN)),1.-smoothstep(-.03,.03,d));
 c+=vec3(1.,.90,.83)*(.05*DOOR+.07*RUN)*exp(-max(d,0.)*1.7);
 vec2 q=(p.xy-vec2(0,5.25))/vec2(2.3,1.11);if(abs(q.x)<1.&&abs(q.y)<1.){vec4 g=texture(G,vec2(q.x*.5+.5,.5-q.y*.5));c=mix(c,lin(g.rgb)*SIGN*.8,g.a*smoothstep(0.,.05,SIGN));}
 return c;}
vec3 lamps(vec3 ro,vec3 rd,float tmax){vec3 c=vec3(0);
 for(int k=0;k<7;k++)for(int s=0;s<2;s++){if(k>4)break;float z=15.2+float(k)*1.9;vec3 L=vec3(s==0?-2.6:2.6,4.25,z),D=normalize(vec3(s==0?.44:-.44,-1.,-.10));
  vec3 w=ro-L;float b=dot(rd,D),d=dot(rd,w),e=dot(D,w),den=max(1.-b*b,1e-3);float t=(b*e-d)/den,v=(e-b*d)/den;
  if(t<tmax&&t>0.&&v>0.&&v<5.3){float q=length(w+rd*t-D*v),r=.10+v*.20;c+=vec3(1.,.96,.98)*.020*exp(-q*q/(r*r)*1.7)/(r*1.6+.15)*smoothstep(0.,.2,v)*(1.-smoothstep(3.2,5.3,v));}
  float tl=dot(L-ro,rd);if(tl>0.&&tl<tmax){float q=length(ro+rd*tl-L);c+=vec3(1.,.95,.92)*(1.6*(1.-smoothstep(.07,.10,q))+.05/(1.+q*q*60.));}}
 return c*RUN;}
vec3 env(vec3 ro,vec3 rd,float blur){vec3 c=vec3(0);if(rd.z>0.){float t=(ZW-ro.z)/rd.z;c=wall(ro+rd*t);}
 c+=lamps(ro,rd,60.)*.8;vec3 r;for(int i=0;i<N;i++){vec3 n=vec3(sin(A[i].w),0,-cos(A[i].w));float q=dot(rd,n);float t=abs(q)>1e-4?dot(A[i].xyz-ro,n)/q:0.;if(t>.0){vec4 k=card(i,ro,rd,blur*t+.004,.0005,r);c=mix(c,k.rgb,k.a);}}return c;}
void main(){vec2 u=(gl_FragCoord.xy*2.-R)/R.y;float px=2./(R.y*F)*.75;vec3 ro=vec3(CX,CY,0),rd=normalize(vec3(u.x,u.y+SH,F));vec3 c;float tm=(ZW-ro.z)/rd.z;
 c=wall(ro+rd*tm);
 float tf=rd.y<0.?-ro.y/rd.y:1e9;vec3 P=ro+rd*tf;float d=tf<1e8?plan(P.xz):1.;
 float ap=px*tf/max(-rd.y,.03);
 if(tf<1e8){ // hall floor below the stage, then the stage itself
  float t2=(-.75-ro.y)/rd.y;vec3 P2=ro+rd*t2;float d2=plan(P2.xz);
  if(t2<tm){c=vec3(.006,.005,.007)*(1.+RUN*2.);c+=vec3(.9,.05,.06)*EDGE*.05*exp(-max(d2,0.)*1.3)+vec3(.9)*RUN*.010*exp(-max(d2,0.)*.6);tm=t2;}
  float tp=(ZF-ro.z)/rd.z;vec3 Pf=ro+rd*tp;if(Pf.y<0.&&Pf.y>-.75&&abs(Pf.x)<TW&&tp<t2){c=vec3(.012,.011,.014)+vec3(.9,.05,.06)*EDGE*.20*exp(Pf.y*7.);tm=tp;}
  float on=1.-smoothstep(-ap*.5,ap*.5,d);
  if(on>0.){float gr=ns(P.xz*vec2(3.,.6))*.5+ns(P.xz*vec2(40.,6.))*.5;vec3 n=normalize(vec3((ns(P.xz*vec2(7.,1.1))-.5)*.006,1.,(ns(P.xz*vec2(5.,.9)+9.)-.5)*.010));
   vec3 rr=reflect(rd,n);float fr=.10+.90*pow(1.-max(dot(-rd,n),0.),4.);
   vec3 b=env(P+vec3(0,.002,0),rr,.055+.03*gr)*fr*(.62+.16*gr);
   float pool=0.;for(int k=0;k<7;k++){vec2 q=(P.xz-vec2(0.,9.2+float(k)*2.1))/vec2(1.7,1.0);pool+=exp(-dot(q,q));}
   vec2 q0=(P.xz-vec2(0,6.4))/vec2(3.6,1.7);pool+=1.15*exp(-dot(q0,q0));
   b+=vec3(.085,.082,.092)*pool*RUN*(.8+.3*gr)*.55+vec3(.004);
   for(int i=0;i<N;i++){vec3 m=lin(textureLod(T,vec3(.5,.5,B[i].w),10.).rgb)*B[i].z;vec3 v=P-vec3(A[i].x,.6,A[i].z);float fc=max(0.,dot(normalize(v),vec3(sin(A[i].w),0,-cos(A[i].w))));b+=m*fc*.10/(1.+dot(v,v)*.9);}
   float e=abs(d+.07);b+=vec3(1.,.09,.10)*EDGE*(1.6*(1.-smoothstep(.022,.022+ap,e))*min(1.,.05/ap*1.2)+.16*exp(-e*6.)+.03*exp(-e*1.6));
   b+=vec3(1.,.95,.93)*DOOR*.06*exp(-abs(P.x)*.9)*exp(-(ZW-P.z)*.22);
   c=mix(c,b,on);if(on>.5)tm=tf;}}
 // seated guests either side of the runway
 for(int k=0;k<7;k++){float z=21.5-float(k)*2.;float t=(z-ro.z)/rd.z;vec3 p=ro+rd*t;float x=abs(p.x)-(z<ZT?6.4:2.25);if(x<0.||p.y>1.15||p.y<-.75||(tf<t&&d<0.))continue;
  float j=floor(x/.72);if(j>9.)continue;float id=floor(h(vec2(j+float(k)*13.,p.x>0.?3.:7.))*6.);vec2 q=vec2(p.x>0.?1.-fract(x/.72):1.-fract(x/.72),(p.y+.60+h(vec2(j,float(k)))*.10)/1.45);if(q.y>1.||q.y<0.)continue;
  float lod=log2(px*t/1.45*480.*1.4+1.);vec2 w=vec2((.06+q.x*.88+id)/7.,1.-q.y);vec4 s=textureLod(C,w,min(lod,4.));float dk=exp(-x*.30);
  vec3 pc=lin(s.rgb)*(vec3(1.)*RUN*.95*dk+vec3(.9,.06,.07)*EDGE*.55*dk)+vec3(.0015);c=mix(c,pc,s.a);}
 c+=lamps(ro,rd,tm);c+=vec3(.10,.09,.11)*RUN*.10*exp(-abs(u.y+SH)*2.2);
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
 for(int i=0;i<N;i++){vec3 raw;vec4 k=card(i,ro,rd,0.,px,raw);if(k.a>0.)c=mix(c,raw,k.a);}
 c+=(h(gl_FragCoord.xy)-.5)/255.;o=vec4(c,1);}`;
window.Stage=function(cv,src,ready){
 var g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!/stage=soft/.test(location.search)});if(!g)return null;
 function mk(t,s){var x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x}
 var p=g.createProgram();g.attachShader(p,mk(g.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}'));g.attachShader(p,mk(g.FRAGMENT_SHADER,FS));g.linkProgram(p);
 if(!g.getProgramParameter(p,g.LINK_STATUS)){window.stageError=g.getProgramInfoLog(p);return null}
 g.useProgram(p);var L={};function u(n){return n in L?L[n]:(L[n]=g.getUniformLocation(p,n))}
 var TW=640,TH=1280,asp=[];
 function load(s){return new Promise(function(y,n){var i=new Image();i.onload=function(){y(i)};i.onerror=n;i.src=s})}
 Promise.all(src.concat(['assets/people.webp','assets/seen.webp']).map(load)).then(function(im){
  var n=src.length,t=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D_ARRAY,t);g.texStorage3D(g.TEXTURE_2D_ARRAY,11,g.RGBA8,TW,TH,n);
  for(var i=0;i<n;i++){var c=document.createElement('canvas');c.width=TW;c.height=TH;var x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im[i],0,0,TW,TH);asp[i]=im[i].naturalWidth/im[i].naturalHeight;g.texSubImage3D(g.TEXTURE_2D_ARRAY,0,0,0,i,TW,TH,1,g.RGBA,g.UNSIGNED_BYTE,c)}
  g.generateMipmap(g.TEXTURE_2D_ARRAY);g.texParameteri(g.TEXTURE_2D_ARRAY,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D_ARRAY,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D_ARRAY,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
  [im[n],im[n+1]].forEach(function(m,k){var q=g.createTexture();g.activeTexture(g.TEXTURE1+k);g.bindTexture(g.TEXTURE_2D,q);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,m);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE)});
  g.uniform1i(u('T'),0);g.uniform1i(u('C'),1);g.uniform1i(u('G'),2);ready()},function(){});
 return {aspect:asp,draw:function(s){var w=cv.width,hh=cv.height;g.viewport(0,0,w,hh);g.uniform2f(u('R'),w,hh);['F','CY','CX','SH','RUN','EDGE','DOOR','SIGN'].forEach(function(k){g.uniform1f(u(k),s[k]||0)});
  var v=s.cards.filter(function(c){return c.on>.002}).sort(function(a,b){return b.z-a.z}),A=[],B=[];v.forEach(function(c){A.push(c.x,c.y,c.z,c.r);B.push(c.h*asp[c.i],c.h,c.on,c.i)});g.uniform1i(u('N'),v.length);if(v.length){g.uniform4fv(u('A'),A);g.uniform4fv(u('B'),B)}g.drawArrays(g.TRIANGLES,0,3)}}}
})();
