// The hero: a real cast-concrete sink that fills with water where you press.
(()=>{
const hero=document.querySelector('#hero'),cv=document.querySelector('#water'),btn=document.querySelector('#fill'),cue=document.querySelector('#cue');
const still=matchMedia('(prefers-reduced-motion:reduce)');
const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
if(!gl){hero.classList.add('flat');return}
const MW=3734,MH=2200,GW=208,GH=122,FULL=.94,LOW=.13;
const vs=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0,1);}`;
const fs=`#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform sampler2D S,H,N;uniform vec4 cam;uniform float port,L,wet,T,swirl,still;uniform vec3 pour;uniform float px;
const vec2 A=vec2(1.6973,1.);
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float cau(vec2 p,float t){float a=0.;for(int i=0;i<3;i++){float n=ns(p+vec2(t*.6,-t*.4)+float(i)*7.)+.5*ns(p*2.1-vec2(t*.5,t*.7));a+=pow(max(1.-abs(n-.75)*1.65,0.),14.);p=p*1.55+3.;}return a;}
void main(){
 vec2 q=cam.xy+(port>.5?vec2(v.y,1.-v.x):v)*cam.zw;
 vec2 m=q*A;float h=texture(H,q).r;vec4 s=texture(N,q);vec2 n=(s.xy-.501960784)*2.;
 vec2 w=vec2(ns(m*9.+vec2(T*.5,T*.2))-ns(m*9.+vec2(T*.5+1.3,T*.2)),ns(m*9.-vec2(T*.3,T*.45))-ns(m*9.-vec2(T*.3,T*.45+1.3)));
 vec2 w2=vec2(ns(m*31.+vec2(T*.9,0.))-.5,ns(m*31.+vec2(9.,-T*.8))-.5);
 n+=(w*.26+w2*.10)*still;
 vec2 dr=m-vec2(1.495,.419);float dd=length(dr);n+=vec2(-dr.y,dr.x)/max(dd,.02)*swirl*exp(-dd*16.)*sin(dd*170.-T*13.)*.8;
 float d=L-h;
 float edge=d+(n.x+n.y)*.006;float aa=max(fwidth(edge),.0016);float W=smoothstep(-aa*.6,aa*.9,edge);
 vec3 dry=texture(S,q).rgb;
 float wt=smoothstep(-.012,.03,wet-h)*(1.-W)*step(h,.965);
 vec3 c=mix(dry,dry*vec3(.60,.64,.68)*(.72+.42*dry),wt);
 if(W>.001){
  float D=max(d,0.);vec2 qr=q+n*min(D*.05,.012)/A;vec3 b=texture(S,qr).rgb;float h2=texture(H,qr).r;float D2=max(L-h2,0.)*.65+D*.35;
  b*=.82+.2*b;float sun=exp(-D2*2.4);b+=vec3(.75,.95,1.)*cau(m*13.+n*.6,T*.7*still+2.)*.085*sun*smoothstep(0.,.05,D2);
  vec3 tr=exp(-D2*vec3(7.6,2.15,1.28));vec3 deep=mix(vec3(.10,.50,.66),vec3(.035,.27,.47),smoothstep(.05,.8,D2));
  vec3 k=b*tr+deep*(1.-tr);
  vec3 nn=normalize(vec3(n*1.5,1.));float sp=pow(max(dot(nn,normalize(vec3(.34,.46,1.))),0.),420.);float br=pow(max(dot(nn,normalize(vec3(-.16,-.30,1.))),0.),26.);
  k+=vec3(.9,.97,1.)*sp*.85+vec3(.5,.72,.85)*(br-.32)*.10;
  float cl=ns(m*2.6+n*1.1+vec2(T*.03,0.))*.6+ns(m*6.5+n*2.2)*.4;k+=vec3(.55,.78,.90)*smoothstep(.52,.82,cl)*.16;
  float men=smoothstep(.0,.006,d)*(1.-smoothstep(.006,.022,d));k=mix(k,k*1.12+vec3(.10,.13,.14),men*.75);
  vec2 pd=m-pour.xy;float r=length(pd);
  float f=ns(m*85.+n*4.+vec2(T*5.,-T*3.))*.55+ns(m*170.-vec2(T*7.,T*6.))*.45;float foam=smoothstep(.34+r*9.,.62+r*9.,f)*smoothstep(.062,.0,r);
  float ring=sin(r*260.-T*24.)*exp(-r*30.);k+=vec3(.35,.5,.55)*ring*.22*pour.z;
  k=mix(k,vec3(.93,.985,1.),clamp(foam*.9+smoothstep(.013,.004,r)*.75,0.,1.)*pour.z);
  c=mix(c,k,W);
 }else{float r=length(m-pour.xy);c=mix(c,vec3(.9,.96,1.),exp(-r*r*7000.)*pour.z*.75);}
 o=vec4(c,1);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
const pr=gl.createProgram();try{gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr)}catch(e){hero.classList.add('flat');return}
gl.useProgram(pr);const U=n=>gl.getUniformLocation(pr,n),u={};for(const n of ['S','H','N','cam','port','L','wet','T','swirl','still','pour','px'])u[n]=U(n);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const tex=i=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);for(const [a,b] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t};
tex(0);tex(1);tex(2);gl.uniform1i(u.S,0);gl.uniform1i(u.H,1);gl.uniform1i(u.N,2);
const img=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});

let level=0,vel=0,wet=0,holding=false,auto=0,swirl=0,ready=false,T=0,last=0,raf=0,seen=true,cam=[0,0,1,1],port=0,P={x:0,y:0,on:0},told=0,drain=0,intro=0;
const a=new Float32Array(GW*GH),b=new Float32Array(GW*GH),ter=new Float32Array(GW*GH),out=new Uint8Array(GW*GH*4);let cur=a,old=b,calm=0;
const drop=(x,y,r,f)=>{const cx=x*GW,cy=y*GH;for(let j=Math.max(1,cy-r-1|0);j<=Math.min(GH-2,cy+r+1);j++)for(let i=Math.max(1,cx-r-1|0);i<=Math.min(GW-2,cx+r+1);i++){const d=Math.hypot(i-cx,j-cy)/r;if(d<1&&ter[j*GW+i]<level)cur[j*GW+i]+=f*(1-d*d)*(1-d*d)}calm=0};
const ripple=()=>{let e=0;for(let j=1;j<GH-1;j++)for(let i=1;i<GW-1;i++){const k=j*GW+i;if(ter[k]>=level){old[k]=0;continue}const c=cur[k],g=q=>ter[q]<level?cur[q]:c;const n=(g(k-1)+g(k+1)+g(k-GW)+g(k+GW))*.5-old[k];old[k]=n*.984;const z=n<0?-n:n;if(z>e)e=z}[cur,old]=[old,cur];return e};
const sendN=()=>{for(let j=1;j<GH-1;j++)for(let i=1;i<GW-1;i++){const k=j*GW+i,o=k*4;out[o]=Math.max(0,Math.min(255,128+(cur[k-1]-cur[k+1])*150));out[o+1]=Math.max(0,Math.min(255,128+(cur[k-GW]-cur[k+GW])*150))}gl.activeTexture(gl.TEXTURE2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,GW,GH,0,gl.RGBA,gl.UNSIGNED_BYTE,out)};
out.fill(128);

function size(){const r=hero.getBoundingClientRect(),w=r.width,h=r.height;let d=Math.min(devicePixelRatio||1,2);d=Math.min(d,Math.sqrt(2.6e6/(w*h)));cv.width=Math.round(w*d);cv.height=Math.round(h*d);gl.viewport(0,0,cv.width,cv.height);port=w<=820?1:0;const L=document.querySelector('.lead'),g=document.createRange();g.selectNodeContents(L);const lr=g.getBoundingClientRect(),tb=lr.bottom-r.top,tr=lr.right-r.left;
 if(port){const s=Math.max(w/MH,h/MW)*1.24,vw=h/(s*MW),vh=w/(s*MH);cam=[Math.max(0,Math.min(1-vw,.402-(tb+16)/h*vw)),.475-vh/2,vw,vh]}
 else{const s=Math.max(w/(MW*.93),h/(MH*.98)),vw=w/(s*MW),vh=h/(s*MH);cam=[Math.max(0,Math.min(1-vw,.402-(tr+(w<1200?22:-14))/w*vw)),Math.min(1-vh,Math.max(0,.495-vh/2)),vw,vh]}
 kick()}
const map=(X,Y)=>{const r=cv.getBoundingClientRect(),x=(X-r.left)/r.width,y=(Y-r.top)/r.height;return port?[cam[0]+y*cam[2],cam[1]+(1-x)*cam[3]]:[cam[0]+x*cam[2],cam[1]+y*cam[3]]};
const ht=(x,y)=>ter[Math.min(GH-1,Math.max(0,y*GH|0))*GW+Math.min(GW-1,Math.max(0,x*GW|0))];

function say(){const full=level>=FULL-.012,pouring=auto>0;const t=drain?'Draining':full?'Pull the plug':pouring?'Stop':'Fill the sink';if(btn.textContent!==t)btn.textContent=t;
 const c=full?1:0;if(c!==told){told=c;cue.textContent=full?'Full to the rim':cue.dataset.t}}
function draw(){gl.uniform4f(u.cam,...cam);gl.uniform1f(u.port,port);gl.uniform1f(u.L,level);gl.uniform1f(u.wet,wet);gl.uniform1f(u.T,T%600);gl.uniform1f(u.swirl,swirl);gl.uniform1f(u.still,still.matches?0:1);gl.uniform3f(u.pour,P.x*1.6973,P.y,P.on);gl.drawArrays(gl.TRIANGLES,0,3);W.draws++}
let acc=0;
function step(dt){T+=dt;
 const want=holding||auto>0;let tv=want?.21:0;if(intro>0){intro-=dt;tv=.17}
 if(drain){tv=-.30*Math.min(1,.35+level);if(level<=LOW+.004){drain=0}}
 vel+=(tv-vel)*(1-Math.exp(-dt/(want||drain?.28:.22)));level+=vel*dt;
 if(level>=FULL){level=FULL;if(vel>0)vel=0;auto=0}if(drain===0&&level<LOW&&T>2){level=LOW;if(vel<0)vel=0}
 swirl+=((drain?1:0)-swirl)*(1-Math.exp(-dt/.4));
 wet=Math.max(level,wet-dt*.012);
 P.on+=((want?1:0)-P.on)*(1-Math.exp(-dt/.09));
 acc+=dt;let n=0;while(acc>1/90&&n<4){acc-=1/90;n++;if(want&&level<FULL-.004)drop(P.x+(Math.random()-.5)*.012,P.y+(Math.random()-.5)*.02,3.2,(Math.random()-.42)*.62);const e=ripple();if(e<.0015)calm=1}if(n===4)acc=0;
 sendN();say()}
function loop(t){raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;step(dt);draw();if(seen&&!document.hidden&&!still.matches)raf=requestAnimationFrame(loop)}
function kick(){if(!ready)return;if(still.matches){draw();say();return}if(!raf&&seen&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop)}}
const jump=v=>{level=v;wet=Math.max(wet,v);drain=0;auto=0;draw();say()};

// press and hold
let down=null,lx=0,ly=0,wait=0;
cv.addEventListener('pointerdown',e=>{if(e.button)return;const [x,y]=map(e.clientX,e.clientY);if(ht(x,y)>.965)return;if(still.matches){jump(Math.min(FULL,level+.16));return}down=e.pointerId;P.x=x;P.y=y;const go=()=>{holding=true;auto=0;drain=0;cue.classList.add('done')};
 if(e.pointerType==='touch')wait=setTimeout(go,110);else{go();cv.setPointerCapture(e.pointerId)}kick()});
cv.addEventListener('pointermove',e=>{if(!ready)return;const [x,y]=map(e.clientX,e.clientY),k=ht(x,y);if(e.pointerType==='mouse')cv.style.cursor=k<.965?'pointer':'';if(down===e.pointerId&&k<.965){P.x=x;P.y=y}
 const d=Math.hypot(e.clientX-lx,e.clientY-ly);if(d>7&&k<level&&!still.matches){drop(x,y,2.4,-.16);lx=e.clientX;ly=e.clientY}});
const up=e=>{if(down!==e.pointerId)return;if(e.type==='pointerup'&&wait&&!holding&&!still.matches){holding=true;drop(P.x,P.y,3.4,.8);setTimeout(()=>{holding=false},260)}else holding=false;clearTimeout(wait);wait=0;down=null};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{if(down===e.pointerId){clearTimeout(wait);wait=0;holding=false;down=null}});cv.addEventListener('contextmenu',e=>e.preventDefault());
btn.addEventListener('click',()=>{if(!ready||drain)return;cue.classList.add('done');if(level>=FULL-.012){if(still.matches)return jump(LOW);drain=1;kick();return}if(still.matches)return jump(FULL);if(auto){auto=0}else{auto=1;P.x=.66;P.y=.47}kick()});
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen)kick();else{holding=false;cancelAnimationFrame(raf);raf=0}}).observe(hero);
document.addEventListener('visibilitychange',kick);still.addEventListener('change',kick);new ResizeObserver(size).observe(hero);document.fonts.ready.then(size);

const W=window.__water={draws:0,get level(){return level},get P(){return P},map,set(v){level=v;wet=Math.max(wet,v);auto=0;vel=0;intro=0},ht};
Promise.all([img('assets/slab.webp'),img('assets/depth.png')]).then(([s,d])=>{
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 const c=document.createElement('canvas'),w=c.width=d.naturalWidth,h=c.height=d.naturalHeight,x=c.getContext('2d',{willReadFrequently:true});x.drawImage(d,0,0);const q=x.getImageData(0,0,w,h).data;let f=new Float32Array(w*h),g=new Float32Array(w*h);for(let i=0;i<f.length;i++){const z=q[i*4]/255;f[i]=z*z}
 for(let n=0;n<2;n++){for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*w+i;g[k]=(f[i?k-1:k]+f[k]*2+f[i<w-1?k+1:k])/4}for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*w+i;f[k]=(g[j?k-w:k]+g[k]*2+g[j<h-1?k+w:k])/4}}
 gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,w,h,0,gl.RED,gl.FLOAT,f);
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++)ter[j*GW+i]=f[Math.min(h-1,(j+.5)/GH*h|0)*w+Math.min(w-1,(i+.5)/GW*w|0)];
 sendN();ready=true;size();if(still.matches)jump(.5);else{level=.05;wet=.05;intro=2.6;P.x=.66;P.y=.47;kick()}hero.classList.add('on');
}).catch(()=>hero.classList.add('flat'));
})();
