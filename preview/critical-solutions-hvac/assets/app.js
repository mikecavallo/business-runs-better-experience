(()=>{const $=s=>document.querySelector(s),st=$('#stage'),cv=$('#c'),fb=$('.fb'),nb=$('#nb'),nr=$('#nr'),kb=$('#kb'),kr=$('#kr'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,FW=25,FH=23,ZC=.3;
let u=50,L=[0,0],T=[0,0],R=[0,0],raf=0,last=0,vis=true,gl,U={},ready=false,t0=0;
// scene units: x right, z up, picture 25 by 23 centred on (0,.3)
const px=x=>st.clientWidth/2+x*u;let oy=0;const py=z=>oy-(z-ZC)*u;
function size(){const W=st.clientWidth,H=st.clientHeight,v=$('.valves').offsetHeight,sm=W<1180,top=sm?14:18,low=sm?v+22:20;u=Math.max(Math.min(W/(W<761?13.9:16),(H-top-low)/10.7),W/FW);oy=top+(H-top-low-10.2*u)/2+(5.2-ZC)*u;
 oy=Math.min(oy,FH/2*u);oy=Math.max(oy,H-FH/2*u);
 for(const e of[cv,fb]){e.style.width=FW*u+'px';e.style.height=FH*u+'px';e.style.left=px(-FW/2)+'px';e.style.top=py(ZC+FH/2)+'px'}
 [[nb,-3.4],[nr,3.42]].forEach(([e,x])=>{e.style.width=5.2*u+'px';e.style.height=1.2*u+'px';e.style.left=px(x-2.6)+'px';e.style.top=py(1.88+.6)+'px'});
 [[kb,-6.75],[kr,4.75]].forEach(([e,x])=>{e.style.left=px(x)+'px';e.style.top=py(-.7)+'px';e.style.width=2*u+'px';e.style.height=4.4*u+'px'});
 if(gl){const d=Math.min(devicePixelRatio||1,2),k=Math.min(1,2600/(FW*u*d));cv.width=FW*u*d*k;cv.height=FH*u*d*k;gl.viewport(0,0,cv.width,cv.height)}draw()}
const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D B,F,H,M,K;uniform vec2 L,R;uniform float t;
vec4 knob(vec2 q,float s,float r){float f=mod(floor(r*12.+.5),12.);vec2 c=vec2(mod(f,6.),floor(f/6.)+s*2.);return texture2D(K,(c+clamp(q,.004,.996))/vec2(6.,4.));}
void main(){vec2 mv=vec2(v.x,clamp(v.y,.001,.999)/3.);vec3 m=vec3(texture2D(M,mv).r,texture2D(M,mv+vec2(0.,1./3.)).r,texture2D(M,mv+vec2(0.,2./3.)).r);vec3 fr=texture2D(F,v).rgb;float n=fract(sin(dot(floor(v*vec2(1500.,1380.)),vec2(12.9898,78.233)))*43758.5453);m.r=m.r-.055*m.b+.03*(n-.5)+.10*(.62-dot(fr,vec3(.333)));float h=smoothstep(m.g-.10,m.g+.16,L.y*1.12-.10);
vec2 w=vec2(sin(v.y*150.-t*5.)+sin(v.y*83.+v.x*60.-t*3.4),sin(v.x*120.+t*4.))*.00020*h;vec2 p=v+w;
vec3 b=texture2D(B,p).rgb;vec2 x=v*vec2(25.,23.)-vec2(12.5,11.8);// x right, y down from z=0.. 
vec2 kq=vec2((x.x+6.6)/1.7,(x.y-.75+.0)/4.25);float inL=0.,inR=0.;if(kq.x>0.&&kq.x<1.&&kq.y>0.&&kq.y<1.){b=knob(kq,0.,R.x).rgb;vec2 e=(kq-vec2(.51,.5))/vec2(.33,.45);inL=1.-smoothstep(.80,1.02,length(e));}
kq.x=(x.x-4.9)/1.7;if(kq.x>0.&&kq.x<1.&&kq.y>0.&&kq.y<1.){b=knob(kq,1.,R.y).rgb;vec2 e=(kq-vec2(.49,.5))/vec2(.33,.45);inR=1.-smoothstep(.80,1.02,length(e));}
vec3 ho=texture2D(H,p).rgb;ho=mix(ho,ho*vec3(1.,.70,.50),smoothstep(.12,.42,ho.r-ho.b));vec3 c=mix(b,ho,h*(1.-inR*.25));
float e=L.x*1.10-.05;float f=smoothstep(m.r-.010,m.r+.040,e)*step(.001,L.x);float edge=smoothstep(m.r-.012,m.r+.012,e)*(1.-smoothstep(m.r+.012,m.r+.09,e));
f*=1.-h*.96;float bg=smoothstep(.2,.75,m.b);fr=mix(fr,fr+vec3(.20,.24,.28)*(m.b-.35),.55);
c=mix(c,fr,f*(1.-inL*.2));c+=vec3(.25,.33,.42)*edge*(1.-h)*step(.001,L.x)*.22;gl_FragColor=vec4(c,1.);}`;
function boot(im){gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});if(!gl)return;const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
 const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 'BFHMK'.split('').forEach((n,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im[i]);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.uniform1i(gl.getUniformLocation(P,n),i)});
 for(const n of['L','R','t'])U[n]=gl.getUniformLocation(P,n);ready=true;st.classList.add('gl')}
function draw(){const a=l=>-(242+(28-242)*l);const j=still?0:Math.sin(last/90)*.5;nb.style.transform=`rotate(${a(L[0])+(L[0]>.02?j:0)}deg)`;nr.style.transform=`rotate(${a(L[1])+(L[1]>.02?-j:0)}deg)`;
 if(!ready)return;gl.uniform2f(U.L,L[0],L[1]);gl.uniform2f(U.R,((L[0]*9)%1+1)%1,((L[1]*9)%1+1)%1);gl.uniform1f(U.t,still?0:last/1000);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function tick(t){const d=Math.min(.05,(t-last)/1000||.016);last=t;let go=false;for(const i of[0,1]){const q=T[i]-L[i];if(Math.abs(q)>.0005){L[i]+=drag?q*Math.min(1,d*14):Math.sign(q)*Math.min(Math.abs(q),d*(q<0?.55:i?.36:.035+.13*Math.min(1,Math.abs(q)*5)));go=true}else L[i]=T[i]}
 draw();raf=(go||(L[1]>.02&&!still))&&vis?requestAnimationFrame(tick):0}
const run=()=>{if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(tick)}},ui=()=>{const s=(e,o,n)=>{e.setAttribute('aria-pressed',o);e.lastElementChild.textContent=`${o?'Close':'Open'} the ${n} valve`};s($('#cool'),T[0]>.5,'blue');s($('#heat'),T[1]>.5,'red')};
let touched=false,drag=null;const set=(i,v)=>{touched=true;T[i]=Math.max(0,Math.min(1,v));if(still)L[i]=T[i];ui();run()};
$('#cool').onclick=()=>set(0,T[0]>.5?0:1);$('#heat').onclick=()=>set(1,T[1]>.5?0:1);
[kb,kr].forEach((k,i)=>{k.onpointerdown=e=>{drag={i,y:e.clientY,v:T[i],m:0};k.setPointerCapture(e.pointerId)};k.onpointermove=e=>{if(!drag)return;const d=drag.y-e.clientY;drag.m=Math.max(drag.m,Math.abs(d));if(drag.m>4)set(i,drag.v+d/(3.2*u))};k.onpointerup=k.onpointercancel=()=>{if(drag&&drag.m<=4)set(i,T[i]>.5?0:1);drag=null}});
size();new ResizeObserver(size).observe(st);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)run()}).observe(st);
const z=innerWidth*(devicePixelRatio||1)<900?'-s':'',load=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=`assets/${s}.webp`});
Promise.all([load('base'+z),load('frost'+z),load('hot'+z),load('map'),load('knobs')]).then(im=>{boot(im);size();if(ready&&!touched)setTimeout(()=>{if(!touched){T[0]=.24;ui();if(still)L[0]=T[0];run()}},500)}).catch(()=>{});
cv.addEventListener('webglcontextlost',()=>{ready=false;st.classList.remove('gl')});
const m=$('.menu'),n=$('#nav'),op=o=>{n.classList.toggle('open',o);m.setAttribute('aria-expanded',o)};m.onclick=e=>{e.stopPropagation();op(!n.classList.contains('open'))};document.addEventListener('click',()=>op(false));document.addEventListener('keydown',e=>{if(e.key=='Escape'&&n.classList.contains('open')){op(false);m.focus()}});
$('#f').onsubmit=e=>{e.preventDefault();$('#fm').textContent='This is a design preview. Please contact Critical Solutions at 973-234-7938.'}})();
