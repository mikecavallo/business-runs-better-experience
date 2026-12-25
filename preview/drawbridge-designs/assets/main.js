(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const stage=$('#stage'),cv=$('#gl'),shots=$('#shots'),lift=$('#lift'),fl=$('#fl'),fr=$('#fr'),H1=[...document.querySelectorAll('h1 button')];
/* bridge state: 0 closed, 1 raised */
let o=0,v=0,goal=0,hold=false,next=null,cur='arch',mx=0,my=0,tx=0,ty=0,raf=0,last=0,seen=true;
const RAISE=86*Math.PI/180;
const env={};
function label(){lift.textContent=goal>.5?'Lower the bridge':'Raise the bridge'}
function show(s){cur=s;for(const i of shots.children)i.classList.toggle('on',i.dataset.s===s)}
function pick(s){H1.forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===s));if(still){show(s);goal=o=1;label();draw();return}
 if(s===cur&&!next){goal=1;label();wake();return}next=s;goal=0;wake()}
H1.forEach(b=>b.addEventListener('click',()=>pick(b.dataset.s)));
function toggle(){goal=goal>.5?0:1;if(still)o=goal;label();still?draw():wake()}
lift.addEventListener('click',e=>{e.stopPropagation();toggle()});
/* drag a leaf */
let sx,sy,so,moved,lx,lt,vel;
stage.addEventListener('pointerdown',e=>{if(e.button||e.target===lift||hold)return;hold=true;moved=0;sx=e.clientX;sy=e.clientY;so=o;vel=0;lt=e.timeStamp;lx=o;stage.setPointerCapture(e.pointerId);stage.classList.add('drag');next&&show(next);next=null;wake()});
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;wake();if(!hold)return;const side=sx<r.left+r.width/2?-1:1,d=(e.clientX-sx)*side+(sy-e.clientY);moved=Math.max(moved,Math.abs(d));o=cl(so+d/(r.height*.8),-.02,1.04);const dt=e.timeStamp-lt;if(dt>0){vel=.6*vel+.4*(o-lx)/dt;lx=o;lt=e.timeStamp}});
const drop=e=>{if(!hold)return;hold=false;stage.classList.remove('drag');if(e.type==='pointerup'&&moved<6)toggle();else{goal=Math.abs(vel)>.0008?(vel>0?1:0):(o>.5?1:0);v=vel*600;label();if(still){o=goal;draw()}else wake()}};
stage.addEventListener('pointerup',drop);stage.addEventListener('pointercancel',drop);stage.addEventListener('pointerleave',()=>{tx=ty=0;wake()});
function tick(t){raf=0;const dt=Math.min(.033,(t-last)/1000||.016);last=t;
 if(!hold&&!still){const k=goal>.5?13:26,c=goal>.5?6.4:7.4;v+=((goal-o)*k-v*c)*dt;o+=v*dt;if(o<0){o=0;v=v<-.25?-v*.22:0}
  if(next&&o<.012&&Math.abs(v)<.35){show(next);next=null;setTimeout(()=>{goal=1;label();wake()},260)}}
 if(!still){mx+=(tx-mx)*Math.min(1,dt*5);my+=(ty-my)*Math.min(1,dt*5)}
 draw();if(seen&&(hold||next||Math.abs(goal-o)>.0006||Math.abs(v)>.0006||Math.abs(tx-mx)+Math.abs(ty-my)>.002||mixing()))wake()}
function wake(){if(!raf){if(!last||performance.now()-last>100)last=performance.now();raf=requestAnimationFrame(tick)}}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;seen&&wake()}).observe(stage);
/* 3D leaves */
let G=null;let envFrom='arch',envTo='arch',envT=1;const mixing=()=>G&&envT<1;
try{G=make()}catch(e){G=null}
function make(){
 const gl=cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)return null;
 /* outline of the D: matching points on the outer and inner loop */
 const N=72,loop=(x0,y0,cx,a,b,sg)=>{const P=[],c=(x,y,mxx,myy,nx,ny)=>P.push([x,y,mxx,myy,nx*sg,ny*sg]);
  c(x0,.5-b,-1*sg,-1*sg,0,-1);c(cx,.5-b,0,-1*sg,0,-1);for(let i=1;i<N;i++){const t=-Math.PI/2+Math.PI*i/N,ex=Math.cos(t)/a,ey=Math.sin(t)/b,l=Math.hypot(ex,ey);c(cx+a*Math.cos(t),.5+b*Math.sin(t),ex/l*sg,ey/l*sg,ex/l,ey/l)}
  c(cx,.5+b,0,1*sg,0,1);c(x0,.5+b,-1*sg,1*sg,0,1);c(x0,.5+b,-1*sg,1*sg,-1,0);c(x0,.5-b,-1*sg,-1*sg,-1,0);return P};
 const A=loop(0,0,.3,.53,.5,1),B=loop(.2,0,.3,.31,.33,-1),T=.15,R=.016,V=[];
 const put=(p,ins,z,nz)=>{const c=Math.sqrt(1-nz*nz);return[p[0]-p[2]*ins,p[1]-p[3]*ins,z,p[4]*c,p[5]*c,nz]};
 const quad=(a,b,c,d)=>V.push(...a,...b,...c,...a,...c,...d);
 for(const L of [A,B]){const prof=[[0,-T,0]];for(let k=0;k<=5;k++){const h=k/5*Math.PI/2;prof.push([R*(1-Math.cos(h)),-R+R*Math.sin(h),Math.sin(h)*.999])}
  for(let i=0;i<L.length;i++){const p=L[i],q=L[(i+1)%L.length];if(p[0]===q[0]&&p[1]===q[1])continue;for(let k=0;k<prof.length-1;k++){const [a,b]=[prof[k],prof[k+1]];quad(put(p,...a),put(q,...a),put(q,...b),put(p,...b))}}}
 for(let i=0;i<A.length;i++){const j=(i+1)%A.length,f=(p)=>put(p,R,0,1);quad(f(A[i]),f(A[j]),f(B[j]),f(B[i]))}
 const n=V.length/6,buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 n;uniform float side,ang,yaw,flatz;uniform vec2 hinge,view,cam,off;uniform float sc,dist;out vec3 N,W;out float D;out vec2 S;
void main(){vec3 q=vec3(p.x,1.-p.y,p.z),m=vec3(n.x,-n.y,n.z);
float cy=cos(yaw),sy=sin(yaw);q=vec3(q.x*cy+q.z*sy,q.y,-q.x*sy+q.z*cy);m=vec3(m.x*cy+m.z*sy,m.y,-m.x*sy+m.z*cy);
float c=cos(ang),s=sin(ang);q=vec3(q.x*c-q.y*s,q.x*s+q.y*c,q.z);m=vec3(m.x*c-m.y*s,m.x*s+m.y*c,m.z);
q.x*=side;m.x*=side;D=p.z;vec3 w=vec3(hinge.x*side+q.x*sc,hinge.y+q.y*sc,q.z*sc);
if(flatz<0.){w.xy+=off*sc;w.z=flatz*sc;}
N=m;W=w;float k=dist/(dist-w.z);vec2 a=(w.xy-cam)*k+cam;S=a/view;gl_Position=vec4(S,-w.z/(sc*1.5),1.);}`));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec3 N,W;in float D;in vec2 S;uniform vec3 col;uniform float shade,mixt,dist,lod;uniform vec2 cam;uniform sampler2D e0,e1;out vec4 o;
vec3 env(vec2 u,float l){u=vec2(u.x,1.-u.y);return pow(mix(textureLod(e0,u,l).rgb,textureLod(e1,u,l).rgb,mixt),vec3(2.2));}
void main(){if(shade>0.){o=vec4(0,0,0,shade);return;}
vec3 n=normalize(N),v=normalize(vec3(cam,dist)-W),r=reflect(-v,n);float f=.045+.955*pow(1.-max(dot(n,v),0.),5.);
vec2 u=clamp(vec2(.5)+vec2(r.x,r.y)*.5+S*.22,.02,.98);vec3 a=env(u,2.2),b=env(u,5.);vec3 amb=env(vec2(.5,.75),7.);
float ao=smoothstep(-.17,.0,D)*.75+.25;vec3 l=normalize(vec3(-.35,.8,.55));float d=max(dot(n,l),0.);
float ed=1.-smoothstep(.9,.999,n.z);vec3 c=col*(amb*.8+.22+d*.8)*ao+mix(b,a,.75)*(f*1.3+.03+ed*.3)*ao;
float s=pow(max(dot(r,normalize(vec3(-.25,.42,.87))),0.),60.);c+=vec3(1.,.95,.9)*s*.3*ao;
float str=smoothstep(.05,.0,abs(r.y-.16+r.x*.22))*.10;c+=str*ao;
c=c/(c*.35+1.)*1.12;o=vec4(pow(c,vec3(1./2.2)),1.);}`));
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 1;gl.useProgram(pr);
 const u={};for(const k of ['side','ang','yaw','flatz','hinge','view','cam','off','sc','dist','col','shade','mixt','e0','e1'])u[k]=gl.getUniformLocation(pr,k);
 gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
 gl.uniform1i(u.e0,0);gl.uniform1i(u.e1,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 for(const i of shots.children){const t=env[i.dataset.s]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([90,95,130,255]));
  const up=()=>{const c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(i,0,0,256,256);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);still?setTimeout(draw):wake()};
  if(i.complete&&i.naturalWidth)up();else i.addEventListener('load',up)}
 cv.addEventListener('webglcontextlost',()=>{G=null;stage.classList.remove('gl');draw()});
 return{gl,u,n}}
let W=0,Ht=0;const BASE=84;
function size(){const r=stage.getBoundingClientRect();W=r.width;Ht=r.height;const d=Math.min(devicePixelRatio||1,2);cv.width=W*d|0;cv.height=Ht*d|0}
new ResizeObserver(()=>{size();draw()}).observe(stage);
function draw(){if(!W)size();const a=o*RAISE;
 shots.style.transform=`translate(${-mx*8}px,${-my*5}px) scale(${1.09-.06*cl(o,0,1)})`;
 if(!G){fl.setAttribute('transform',`rotate(${-a*180/Math.PI} 0 100)`);fr.setAttribute('transform',`rotate(${a*180/Math.PI} 172 100)`);return}
 if(envTo!==cur){envFrom=envTo;envTo=cur;envT=0}if(envT<1)envT=still?1:Math.min(1,envT+.05);
 const {gl,u,n}=G,sc=Math.min(Ht-BASE-26,W*.92/1.72),vy=Ht/2;gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,env[envFrom]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,env[envTo]);gl.uniform1f(u.mixt,envT);
 gl.uniform2f(u.view,W/2,vy);gl.uniform2f(u.hinge,-.86*sc,-vy+BASE);gl.uniform1f(u.sc,sc);gl.uniform1f(u.dist,sc*2.6);gl.uniform2f(u.cam,mx*sc*.34,-my*sc*.2+sc*.1);
 const swing=Math.sin(cl(o,0,1)*Math.PI);
 gl.disable(gl.DEPTH_TEST);gl.uniform1f(u.flatz,-.3);const K=14;
 const leaf=()=>{for(const s of [1,-1]){gl.uniform1f(u.side,s);gl.uniform1f(u.ang,a);gl.uniform1f(u.yaw,-.05-swing*.2);if(s>0)gl.uniform3f(u.col,.012,.003,.003);else gl.uniform3f(u.col,.36,.0,.0);gl.drawArrays(gl.TRIANGLES,0,n)}};
 for(let i=0;i<K;i++){const q=i*2.4,r=.052*Math.sqrt(i/K);gl.uniform1f(u.shade,.034);gl.uniform2f(u.off,.03+Math.cos(q)*r,-.045+Math.sin(q)*r);leaf()}
 gl.uniform1f(u.shade,0);gl.uniform1f(u.flatz,1);gl.enable(gl.DEPTH_TEST);leaf();stage.classList.add('gl')}
if(still){o=goal=1}else setTimeout(()=>{if(!hold&&!next&&goal===0&&o===0){goal=1;label();wake()}},1100);
label();size();draw();
/* sunset to night */
const relit=$('#relit'),sun=$('#sun'),dark=$('#dark'),lit=$('#lit');let sv=0,sg=0,sr=0,touched=false;
function sky(){dark.style.opacity=cl(sv/62,0,1);lit.style.opacity=sv>50?1:0;lit.style.setProperty('--l',cl((sv-55)/45*112-12,-12,100)+'%')}
function run(){sr=0;sv+=(sg-sv)*(still?1:.09);if(Math.abs(sg-sv)<.15)sv=sg;sky();if(sv!==sg)sr=requestAnimationFrame(run)}
const setSun=x=>{sg=cl(x,0,100);if(!sr)sr=requestAnimationFrame(run)};
sun.addEventListener('input',()=>{touched=true;setSun(+sun.value)});
relit.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&!e.buttons)return;touched=true;const r=relit.getBoundingClientRect(),x=((e.clientX-r.left)/r.width-.1)*125;sun.value=cl(x,0,100);setSun(x)});
new IntersectionObserver((e,ob)=>{if(e[0].isIntersecting){ob.disconnect();if(!touched&&!still)setTimeout(()=>{if(touched)return;const t0=performance.now();(function go(t){if(touched)return;const k=cl((t-t0)/4200,0,1);sun.value=k*100;setSun(k*100);k<1&&requestAnimationFrame(go)})(t0)},500)}},{threshold:.6}).observe(relit);sky();
/* line view to render */
const wipe=$('#wipe'),cut=$('#cut');cut.addEventListener('input',()=>wipe.style.setProperty('--x',cut.value+'%'));
/* airport strip */
const st=$('#strip'),pv=$('#prev'),nx=$('#next'),step=d=>st.scrollBy({left:d*(st.children[1].offsetLeft-st.children[0].offsetLeft),behavior:still?'auto':'smooth'});
pv.onclick=()=>step(-1);nx.onclick=()=>step(1);const ends=()=>{pv.disabled=st.scrollLeft<8;nx.disabled=st.scrollLeft>st.scrollWidth-st.clientWidth-8};st.addEventListener('scroll',ends,{passive:true});addEventListener('resize',ends);ends();
let gx=null,gs;st.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button)return;gx=e.clientX;gs=st.scrollLeft;st.classList.add('drag');st.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',e=>{if(gx!==null)st.scrollLeft=gs+gx-e.clientX});const up=e=>{if(gx===null)return;const d=gx-e.clientX;gx=null;const w=st.children[1].offsetLeft-st.children[0].offsetLeft,i=Math.round(gs/w)+(Math.abs(d)>50?Math.sign(d)*Math.max(1,Math.round(Math.abs(d)/w)):0);st.scrollTo({left:i*w,behavior:still?'auto':'smooth'});setTimeout(()=>st.classList.remove('drag'),450)};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
/* menu and form */
const bg=$('.burger'),mn=$('#menu');bg.onclick=()=>bg.setAttribute('aria-expanded',mn.classList.toggle('open'));mn.onclick=()=>{mn.classList.remove('open');bg.setAttribute('aria-expanded',false)};
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact Drawbridge Designs at 910-386-8114.'});
})();
