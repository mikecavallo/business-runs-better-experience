/* A gallery wall you walk along. The masks are the gallery's own photos, shown whole; the room, frames and lamps are drawn here. */
(()=>{const hero=document.querySelector('.hero'),cv=hero&&hero.querySelector('canvas'),W=window.Wall={live:false,frames:0};if(!cv)return;
const works=[...hero.querySelectorAll('.wall li')],N=works.length,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,S=1.62,CY=1.52;
let gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return;
const di=gl.getExtension('WEBGL_debug_renderer_info'),rn=di?gl.getParameter(di.UNMASKED_RENDERER_WEBGL):'';if(/swiftshader|llvmpipe|software|basic render/i.test(rn))return;
const VS='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}',FS=`#version 300 es
precision highp float;precision highp sampler2DArray;out vec4 o;
uniform vec2 R;uniform vec3 C;uniform float K,E;/* K metres per pixel on the wall, E wall height at the bottom edge */
uniform float A[${N}];uniform float L[${N}];uniform sampler2DArray T,G;
const float S=${S.toFixed(2)},CY=${CY.toFixed(2)},N=${N}.;const vec3 WALL=vec3(.050,.066,.150);
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float sb(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
vec2 dim(int i){float a=A[i];return vec2(min(.80,1.02*a),0)+vec2(0,min(.80/a,1.02));}/* picture size */
bool pic=false;const float M=.085,F=.034,DP=.055;
vec3 lamp(vec3 p,vec3 n,bool sh){vec3 s=vec3(0);int c=int(round(p.x/S));for(int k=-1;k<=1;k++){int i=c+k;if(i<0||i>=int(N))continue;vec3 l=vec3(float(i)*S,3.35,1.75),d=l-p;float r=length(d);d/=r;vec3 ax=normalize(l-vec3(float(i)*S,1.40,0));float sp=smoothstep(.885,.985,dot(d,ax));sp*=.35+.65*sp;float f=1.;
if(sh){vec2 hb=dim(i)*.5+M+F;vec3 q=p+(l-p)*(DP/l.z);float e=sb(q.xy-vec2(float(i)*S,CY),hb);f=smoothstep(-.012,.026,e);f*=.72+.28*smoothstep(0.,.12,sb(p.xy-vec2(float(i)*S,CY),hb));}
s+=L[i]*sp*f*max(dot(n,d),0.)*5.9/(r*r)*vec3(1.,.93,.82);}return s;}
vec3 wall(vec3 ro,vec3 rd,float lod,out float dz){/* returns light leaving the wall */
float t=-ro.z/rd.z;vec3 p=ro+rd*t;int i=int(clamp(round(p.x/S),0.,N-1.));dz=t;vec2 pc=vec2(float(i)*S,CY),pd=dim(i)*.5,hb=pd+M+F;
vec3 a=(vec3(pc-hb,0)-ro)/rd,b=(vec3(pc+hb,DP)-ro)/rd,mn=min(a,b),mx=max(a,b);float tn=max(mn.x,max(mn.y,mn.z)),tf=min(mx.x,min(mx.y,mx.z));
if(tn<tf&&tn>0.){vec3 q=ro+rd*tn;vec3 n=tn==mn.z?vec3(0,0,1):tn==mn.x?vec3(-sign(rd.x),0,0):vec3(0,-sign(rd.y),0);dz=tn;
float g=vn(q.xy*vec2(9,160)+float(i)*7.)*.5+vn(q.xy*vec2(160,9)+3.)*.5;vec3 wood=mix(vec3(.030,.016,.009),vec3(.082,.045,.024),g);
if(n.z<.5)return wood*(lamp(q,n,false)*1.1+.05);
vec2 u=q.xy-pc;float inr=sb(u,pd+M);vec3 li=lamp(q,n,false);
if(inr>0.){vec3 nn=normalize(vec3(0,0,1)+.55*vec3(abs(u.x)-pd.x>abs(u.y)-pd.y?sign(u.x):0.,abs(u.x)-pd.x>abs(u.y)-pd.y?0.:sign(u.y),0)*smoothstep(F*.55,F,inr)-.5*vec3(0,1,0)*step(inr,.005));vec3 hv=normalize(normalize(vec3(pc.x,3.35,1.75)-q)-rd);return wood*(lamp(q,nn,false)+.06)+li*.10*pow(max(dot(nn,hv),0.),40.);}
pic=true;li=mix(vec3(1),li/max(li.r,.001),.4)*min(li.r*1.42,1.0);float lip=smoothstep(0.,.022,-inr)*.3+.7;float up=1.-.42*smoothstep(.055,.0,pd.y+M-u.y);
if(sb(u,pd)>0.){float bev=smoothstep(.004,.0,sb(u,pd));return mix(vec3(.80,.785,.74),vec3(.95),bev)*(li*lip*up+.035);}
vec2 uv=u/(2.*pd)+.5;uv.y=1.-uv.y;vec3 c=lod<.5?texture(T,vec3(uv,i)).rgb:textureLod(T,vec3(uv,i),lod).rgb;return pow(c,vec3(2.2))*(li+.02);}
/* label card */
vec2 lc=pc+vec2(0,-hb.y-.150);vec2 lb=vec2(.21,.0788);vec2 u=p.xy-lc;vec3 li=lamp(p,vec3(0,0,1),true);
if(sb(u,lb)<0.){vec2 uv=u/(2.*lb)+.5;uv.y=1.-uv.y;vec3 c=lod<.5?texture(G,vec3(uv,i)).rgb:textureLod(G,vec3(uv,i),lod).rgb;return c*c*(lamp(p,vec3(0,0,1),false)*1.5+.10);}
float cs=mix(.55,1.,smoothstep(.0,.014,sb(u+vec2(0,.008),lb)));
float sk=smoothstep(.150,.146,p.y);vec3 n=vec3(0,0,1);float pl=vn(p.xy*34.)*.5+vn(p.xy*90.)*.5;n.xy+=(vec2(vn(p.xy*60.),vn(p.xy*60.+9.))-.5)*.07;n=normalize(n);
vec3 al=mix(WALL*(.90+.2*pl),WALL*.42,sk);vec3 c=al*(lamp(p,n,true)*cs*1.55+vec3(.17,.19,.26)*(.45+.55*smoothstep(3.6,.4,p.y)));c*=1.-.6*smoothstep(.012,.0,abs(p.y-.148));return c*(.55+.45*smoothstep(0.,.10,p.y));}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 q=gl_FragCoord.xy;vec3 w=vec3(C.x+(q.x-R.x*.5)*K,E+q.y*K,0),rd=normalize(w-C);vec3 c;float dz;
if(w.y>0.)c=wall(C,rd,0.,dz);else{float t=-C.y/rd.y;vec3 p=C+rd*t;/* floor boards run along the wall */
float bw=.17,row=floor(p.z/bw),ox=h21(vec2(row,3.))*2.4,col=floor((p.x+ox)/2.4),id=h21(vec2(row,col));vec2 e=vec2(abs(fract((p.x+ox)/2.4)-.5)*2.4,abs(fract(p.z/bw)-.5)*bw);float px=K*2.2,gap=max(smoothstep(bw*.5-.0035-px,bw*.5,e.y),smoothstep(1.2-.003-px*.5,1.2,e.x));
float gr=vn(vec2(p.x*3.+id*40.,p.z*95.))*.6+vn(vec2(p.x*9.+id*9.,p.z*230.))*.4;vec3 al=mix(vec3(.060,.034,.020),vec3(.150,.090,.052),.25+.45*gr+.45*(id-.5));al*=1.-.75*gap;
vec3 li=lamp(p,vec3(0,1,0),false)*.9+vec3(.05,.055,.075);float bl=0.;int k=int(clamp(round(p.x/S),0.,N-1.));bl=L[k]*exp(-pow((p.x-float(k)*S)/.75,2.))*exp(-p.z*1.3);li+=bl*vec3(.17,.16,.17);
vec3 rf=vec3(0);float fr=.055+.55*pow(1.-abs(rd.y),4.);for(int j=0;j<5;j++){float a=(float(j)-2.)/2.;vec3 r2=reflect(rd,normalize(vec3((gr-.5)*.012+(id-.5)*.006,1.,(gr-.5)*.010+(id-.5)*.010+a*.011*(.35+p.z))));float d2;rf+=wall(p+vec3(0,.0005,0),r2,2.+2.2*p.z,d2);}
c=al*li+rf*.2*fr*(1.-.8*gap);c*=.45+.55*smoothstep(0.,.16,p.z);}
if(!(pic&&w.y>0.))c=aces(c*1.32);else c=mix(c,min(c,vec3(1)),1.);c=pow(c,vec3(1./2.2));c+=(h21(q)-.5)/255.;o=vec4(c,1);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};let P;
try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P))}catch(e){console.warn(e.message);return}
gl.useProgram(P);const B=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,B);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const la=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
const u=n=>gl.getUniformLocation(P,n),uR=u('R'),uC=u('C'),uK=u('K'),uE=u('E'),uA=u('A'),uL=u('L');gl.uniform1i(u('T'),0);gl.uniform1i(u('G'),1);
const af=gl.getExtension('EXT_texture_filter_anisotropic'),TX=768,GX=640,GY=240;
const arr=(unit,w,h)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,Math.floor(Math.log2(Math.max(w,h)))+1,gl.RGBA8,w,h,N);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,v);if(af)gl.texParameterf(gl.TEXTURE_2D_ARRAY,af.TEXTURE_MAX_ANISOTROPY_EXT,4);return t};
/* camera */
let w=1,h=1,dpr=1,nar=false,D0=3.1,D=3.1,Dt=3.1,x=0,tx=0,v=0,drag=null,near=false,cur=0,raf=0,last=0,born=0,vis=true,X0=0,X1=0,kpx=.004;
arr(0,TX,1024);arr(1,GX,GY);
const asp=new Float32Array(N),lum=new Float32Array(N),ready=new Array(N).fill(false),tc=document.createElement('canvas'),x2=tc.getContext('2d',{willReadFrequently:false});
const put=(unit,i,w,h)=>{gl.activeTexture(gl.TEXTURE0+unit);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,w,h,1,gl.RGBA,gl.UNSIGNED_BYTE,tc);gl.generateMipmap(gl.TEXTURE_2D_ARRAY)};
const label=i=>{tc.width=GX;tc.height=GY;x2.fillStyle='#f6f3ea';x2.fillRect(0,0,GX,GY);x2.fillStyle='#15182a';const li=works[i],nm=li.querySelector('b').textContent,sz=li.querySelector('.sz').textContent,pr=li.querySelector('.pr').textContent;x2.textBaseline='alphabetic';const fit=(t,m)=>{let f=m;do{x2.font='700 '+f+'px Ep,sans-serif';f-=2}while(x2.measureText(t).width>GX-72&&f>20);return f+2},one=fit(nm,56);if(one<40&&nm.includes(', ')){const[p,q]=nm.split(', ');fit(p+',',44);x2.fillText(p+',',36,72);fit(q,44);x2.fillText(q,36,122)}else x2.fillText(nm,36,92);x2.font='500 42px Ep,sans-serif';x2.fillText(sz,36,190);const w=x2.measureText(pr).width;x2.fillText(pr,GX-36-w,190);put(1,i,GX,GY)};
works.forEach((li,i)=>{const im=li.querySelector('img');asp[i]=im.width/im.height;const g=()=>{if(!im.naturalWidth)return;tc.width=TX;tc.height=1024;x2.imageSmoothingQuality='high';x2.drawImage(im,0,0,TX,1024);put(0,i,TX,1024);ready[i]=true;kick()};im.loading='eager';if(im.complete&&im.naturalWidth)g();else im.addEventListener('load',g)});
const labels=()=>{for(let i=0;i<N;i++)label(i);kick()};labels();if(document.fonts)document.fonts.load('700 40px Ep').then(()=>document.fonts.load('500 40px Ep')).then(labels);
const view=()=>{/* metres tall at the wall, for the current distance */const s=D/D0;const H=(nar?2.36:2.66)*s;return{H,E:nar?mix(2.07,-.13,s):mix(2.17,-.36,s),K:H/h}};const mix=(a,b,t)=>a+(b-a)*t;
const size=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;w=r.width;h=r.height;nar=getComputedStyle(cv).getPropertyValue('--nar').trim()=='1';dpr=Math.min(devicePixelRatio||1,2);const m=Math.sqrt(Math.min(1,3.4e6/(w*h*dpr*dpr)));dpr*=m;const a=Math.round(w*dpr),b=Math.round(h*dpr);if(cv.width!=a||cv.height!=b){cv.width=a;cv.height=b}
const s=D;D=D0;kpx=view().K;D=s;const o=X0;X0=nar?0:-(w*.535+.58/kpx-w*.5)*kpx;X1=(N-1)*S;if(first){x=tx=X0;first=false}else if(Math.abs(tx-o)<.01)x=tx=X0;draw()};let first=true;
const words=hero.querySelector('.words');
const draw=()=>{const V=view();gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(uR,cv.width,cv.height);gl.uniform3f(uC,x,1.55,D);gl.uniform1f(uK,V.K/dpr);gl.uniform1f(uE,V.E);gl.uniform1fv(uA,asp);gl.uniform1fv(uL,lum);gl.drawArrays(gl.TRIANGLES,0,3);W.frames++;
if(!nar){const z=kpx/V.K;/* the headline is lettering on the wall: it moves with it */const cy=h-(CY-V.E)/V.K,oy=h-(CY+.36)/kpx;words.style.transform=`translate(${(X0-x)/V.K+w*.5*(1-z)}px,${cy-oy*z}px) scale(${z})`;const off=(X0-x)/V.K<-w*.62;words.style.visibility=off?'hidden':'';hero.classList.toggle('near',near)}else{words.style.transform='';words.style.visibility=''}};
const nearest=()=>Math.max(0,Math.min(N-1,Math.round((nar||tx>X0*.5?tx:0)/S)));
const say=()=>{const i=nearest();if(i!=cur){cur=i;hero.dispatchEvent(new CustomEvent('work',{detail:i}))}};
const tick=t=>{raf=0;const dt=Math.min(.04,(t-last)/1000||.016);last=t;if(!born)born=t;const age=(t-born)/1000;let busy=false;
if(!drag){if(Math.abs(v)>.02){tx+=v*dt;v*=Math.exp(-dt*3.2);busy=true;if(tx<X0||tx>X1){tx=Math.max(X0,Math.min(X1,tx));v=0}}else if(v){v=0;settle()}}
const k=RM?1:1-Math.exp(-dt*(drag?26:5.2));x+=(tx-x)*k;D+=(Dt-D)*(RM?1:1-Math.exp(-dt*4.2));if(Math.abs(tx-x)>.0004||Math.abs(Dt-D)>.0006)busy=true;else{x=tx;D=Dt}
for(let i=0;i<N;i++){const d=Math.abs(i*S-x)/S,on=RM||age>.25+Math.min(i,4)*.38?1:0,to=ready[i]?on*(near?(i==cur?1.06:.34):mix(1.04,.62,Math.max(0,Math.min(1,(d-.6)/1.8)))):0;const g=to-lum[i];if(Math.abs(g)>.002){lum[i]+=g*(RM?1:1-Math.exp(-dt*5.5));busy=true}else lum[i]=to}
if(!RM&&age<2.2)busy=true;say();draw();if((busy||drag)&&vis)raf=requestAnimationFrame(tick);else W.rest=true};
function kick(){W.rest=false;if(!raf&&vis&&W.live){last=performance.now();raf=requestAnimationFrame(tick)}}
const settle=()=>{if(tx<X0*.45&&!nar)tx=X0;else tx=Math.max(0,Math.min(N-1,Math.round(tx/S)))*S};
const go=(i,close)=>{v=0;i=Math.max(0,Math.min(N-1,i));tx=i*S;if(close!==undefined)near=close;Dt=near?(nar?2.05:1.92):D0;cur=i;hero.dispatchEvent(new CustomEvent('work',{detail:i}));kick()};
const back=()=>{near=false;Dt=D0;kick()};
const at=(cx,cy)=>{const r=cv.getBoundingClientRect(),V=view(),wx=x+(cx-r.left-w/2)*V.K,wy=V.E+(r.bottom-cy)*V.K,i=Math.round(wx/S);return i>=0&&i<N&&Math.abs(wx-i*S)<.56&&Math.abs(wy-CY)<.68?i:-1};
let st=null;cv.addEventListener('pointerdown',e=>{if(e.button)return;st={x:e.clientX,y:e.clientY,tx,t:performance.now(),lx:e.clientX,lt:performance.now(),id:e.pointerId};v=0;if(e.pointerType!='touch')cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!st){hero.classList.toggle('over',e.pointerType=='mouse'&&at(e.clientX,e.clientY)>=0);return}const dx=e.clientX-st.x;if(!drag&&Math.abs(dx)>6){drag=true;tx=x;st.tx=x;st.x=e.clientX;try{cv.setPointerCapture(e.pointerId)}catch(_){}hero.classList.add('grab');hero.dispatchEvent(new Event('used'));kick();return}if(drag){const K=view().K,n=performance.now(),g=-(e.clientX-st.lx)*K/Math.max(.008,(n-st.lt)/1000);v=v*.6+g*.4;st.lx=e.clientX;st.lt=n;tx=Math.max(X0-.12,Math.min(X1+.12,st.tx-(e.clientX-st.x)*K));if(!nar&&near&&Math.abs(tx-cur*S)>S*.7){near=false;Dt=D0}kick()}});
const up=e=>{if(!st)return;const s=st;st=null;if(drag){drag=null;hero.classList.remove('grab');if(performance.now()-s.lt>90)v=0;v=Math.max(-5,Math.min(5,v));if(Math.abs(v)<.35){v=0;settle()}if(tx<X0)tx=X0;if(tx>X1)tx=X1;kick()}else if(e.type=='pointerup'){const i=at(e.clientX,e.clientY);hero.dispatchEvent(new Event('used'));if(i<0){if(near)back()}else if(near&&i==cur)back();else go(i,true)}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
new ResizeObserver(()=>{size();kick()}).observe(cv);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()}).observe(cv);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();W.live=false;document.documentElement.classList.remove('live');words.removeAttribute('style')});
Object.assign(W,{live:true,go,back,next:d=>go(nearest()+d),start:()=>{near=false;Dt=D0;tx=X0;v=0;kick()},state:()=>({cur,near,x:+x.toFixed(3),tx:+tx.toFixed(3),D:+D.toFixed(3),lum:[...lum].map(a=>+a.toFixed(2)),rest:W.rest,home:Math.abs(tx-X0)<.01}),spot:i=>{const V=view(),r=cv.getBoundingClientRect();return[r.left+w/2+(i*S-x)/V.K,r.bottom-(CY-V.E)/V.K]}});document.documentElement.classList.add('live');size();kick()})();
