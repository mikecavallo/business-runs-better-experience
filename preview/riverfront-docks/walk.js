/* Walk their docks: seven project photos, each one treated as a flat deck running to its vanishing point */
(()=>{const $=s=>document.querySelector(s),cv=$('#walk'),R=matchMedia('(prefers-reduced-motion:reduce)').matches;
const D=[[.507,.215,'Neuse River, New Bern','Ultimate Watersports Dock','300′ Hog Slat Dock along the Neuse River in Historic Downtown New Bern.'],
[.525,.2,'Neuse River','Crabbing & Cruising Dock + Lift','Neuse River dock with beautiful view is ready for fishing, crabbing and boating.'],
[.495,.17,'Trent River','Platform Dock for Sun & Fun','Trent River hog slat dock with large platform and mooring pilings.'],
[.475,.22,'Trent River','Private Marina + Boat Lifts','Beautiful private 10 slip Marina with several Boat Lifts already installed.'],
[.525,.415,'Fairfield Harbour','Birdland Marina Renovation','40 year old Marina with 28 boat slips has new life after a major renovation.'],
[.53,.245,'Morehead City','Morehead City Sunset Dock','200′ Dock with composite Railings and Platform with Gazebo Roof, plus a Boat Lift on the beautiful Morehead City waterfront.'],
[.505,.245,'Neuse River','Neuse River Gazebo Dock','100′ hog slat dock with extra large lowered swim/kayak platform and a roof over the platform.']];
const N=D.length,END=N-.32,OV=.34;let W=1,H=1,q=1,pos=0,v=0,hold=false,goal=null,auto=false,raf=0,last=0,back=false,vis=true,step=0,shown=-1,slow=0;
const gl=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true});
const im=[],tx=[];
const want=i=>{if(i<0||i>=N||im[i])return;const a=im[i]=new Image();a.onload=()=>{a.ok=1;if(gl){const t=tx[i]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,a);const m=gl.MIRRORED_REPEAT;/* size is not a power of two */gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)}draw()};a.src=`assets/walk${i+1}.webp`};
let U={},pr=null;
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D a,b;uniform vec2 c,va,vb,sa,sb;uniform float asp,ta,tb,r,tilt;
vec2 w(vec2 p,vec2 v,vec2 s,float t){float g=max(p.y,0.);vec2 q=p/((1.+.5*t)*(1.+.62*t*g));vec2 z=v+q/s;return abs(z)*(1.-step(1.,z))+(2.-z)*step(1.,z);}
void main(){vec2 p=(u-c)*vec2(asp,1.);p=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*p;vec3 A=texture2D(a,w(p,va,sa,ta)).rgb;
if(r>.001){float d=length(p*vec2(p.y>0.?1.15:.8,1.));float m=1.-smoothstep(r*.62,r,d);if(m>0.){vec3 B=texture2D(b,w(p,vb,sb,tb)).rgb;A=mix(A,B,m);}}
gl_FragColor=vec4(A,1.);}`));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))pr=null;else{gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);for(const n of['a','b','c','va','vb','sa','sb','asp','ta','tb','r','tilt'])U[n]=gl.getUniformLocation(pr,n)}}
const c2=pr?null:(gl?null:cv.getContext('2d'));
const ss=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
/* photo size in units of canvas height, and where its vanishing point sits */
function fit(i){const[vx,vy]=D[i],wide=W/H>1.15,cx=wide?.61:.5,asp=W/H;let sh=Math.max(1,cx*asp/vx/(4/3),(1-cx)*asp/(1-vx)/(4/3));let cy=Math.max(.2,Math.min(.42,vy*sh));sh=Math.max(sh,(1-cy)/(1-vy));return{cx,cy,s:[sh*4/3,sh]}}
function draw(){let i=Math.min(N-1,Math.floor(pos)),f=pos-i;if(!tx[i]&&!(im[i]&&im[i].ok))return;const j=i+1,A=fit(i),two=j<N&&f>1-OV&&(tx[j]||c2&&im[j]&&im[j].ok),k=two?(f-(1-OV))/OV:0,B=two?fit(j):A,e=ss(k);
 const bob=R?0:Math.min(1,Math.abs(v)*3),cy=A.cy+(B.cy-A.cy)*e+Math.abs(Math.sin(step))*.007*bob,cx=A.cx+Math.sin(step)*.002*bob,ta=f+(i?OV:0),tb=k*OV;
 if(pr){gl.viewport(0,0,cv.width,cv.height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx[i]);gl.uniform1i(U.a,0);if(two){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tx[j]);gl.uniform1i(U.b,1)}else gl.uniform1i(U.b,0);
 gl.uniform2f(U.c,cx,cy);gl.uniform2f(U.va,D[i][0],D[i][1]);gl.uniform2f(U.vb,D[two?j:i][0],D[two?j:i][1]);gl.uniform2f(U.sa,...A.s);gl.uniform2f(U.sb,...B.s);gl.uniform1f(U.asp,W/H);gl.uniform1f(U.ta,ta*1.25);gl.uniform1f(U.tb,tb*1.25);gl.uniform1f(U.r,two?Math.pow(k,1.7)*Math.hypot(W/H,1)*1.75+.02:0);gl.uniform1f(U.tilt,Math.sin(step)*.0022*bob);gl.drawArrays(gl.TRIANGLES,0,3)}
 else if(c2){const g=(n,F,t,al)=>{const z=(1+t*.7),w=F.s[0]*cv.height*z,h=F.s[1]*cv.height*z;c2.globalAlpha=al;c2.drawImage(im[n],cx*cv.width-D[n][0]*w,cy*cv.height-D[n][1]*h,w,h)};g(i,A,ta,1);if(two)g(j,B,tb,e);c2.globalAlpha=1}
 const s=f>.8&&j<N?j:i;if(s!==shown){shown=s;$('#wt').textContent=D[s][3];$('#wp').textContent=D[s][2];$('#wd').textContent=D[s][4];document.querySelectorAll('[data-dock]').forEach((b,n)=>{b.toggleAttribute('aria-current',n==s)});want(s+1);}
 $('#line').style.transform=`scaleX(${pos/END})`;$('#hold').classList.toggle('end',pos>=END-.001);$('#hl').textContent=pos>=END-.001?'Walk back to the start':'Hold to walk'}
function loop(t){raf=0;if(!vis){last=0;return}let dt=last?(t-last)/1e3:.016;last=t;if(dt>.045){if(++slow>10&&q>.5){q=Math.max(.5,q*.8);slow=0;size()}}else slow=Math.max(0,slow-.25);dt=Math.min(.06,dt);
 let w=0;if(hold)w=back?-.34:.34;else if(goal!=null){const d=goal-pos;w=Math.sign(d)*Math.min(1.5,Math.max(.12,Math.abs(d)*1.5));if(Math.abs(d)<.012){pos=goal;goal=null;w=0;v=0}}else if(auto){w=.2;if(pos>.56){auto=false;w=0}}
 v+=(w-v)*Math.min(1,dt*(w?6:3.2));pos=Math.max(0,Math.min(END,pos+v*dt));if(pos>=END||pos<=0&&v<0)v=0;step+=Math.abs(v)*dt*24;want(Math.floor(pos)+1);if(hold)want(Math.floor(pos)+2);
 /* wait at the join until the next photo is in */const j=Math.floor(pos)+1;if(j<N&&!(im[j]&&im[j].ok)&&pos>j-OV)pos=j-OV;
 draw();if(hold||goal!=null||auto||Math.abs(v)>.002)raf=requestAnimationFrame(loop);else{v=0;last=0;draw()}}
function kick(){if(!raf&&vis){last=0;raf=requestAnimationFrame(loop)}}

function size(){const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;const d=Math.min(1.5,devicePixelRatio||1)*q;cv.width=Math.round(W*d);cv.height=Math.round(H*d);draw()}
const press=b=>{auto=false;goal=null;if(R){pos=Math.max(0,Math.min(N-1,Math.round(pos)+(b?-1:1)));want(pos);want(pos+1);draw();return}back=b;hold=true;document.body.classList.add('walking');kick()},up=()=>{if(hold&&!R){const f=pos%1;if(f>.58&&pos<END-.02)goal=Math.min(END,Math.floor(pos)+(back?.55:1.03))}hold=false;kick();document.body.classList.remove('walking')};
const h=$('#hold');let pid=null;
const down=e=>{if(e.button)return;if(e.currentTarget==h&&h.classList.contains('end')){goal=0;auto=false;if(R){pos=0;goal=null;draw()}else kick();return}pid=e.pointerId;press(false)};
h.addEventListener('pointerdown',down);cv.addEventListener('pointerdown',down);for(const n of['pointerup','pointercancel','blur'])addEventListener(n,up);h.addEventListener('contextmenu',e=>e.preventDefault());cv.addEventListener('contextmenu',e=>e.preventDefault());
const key=(e,d)=>{const k=e.key;if(!['ArrowUp','ArrowDown',' ','Enter'].includes(k))return;e.preventDefault();if(e.repeat)return;if(!d)return up();if(h.classList.contains('end')&&k!='ArrowDown'){goal=0;kick();return}press(k=='ArrowDown')};h.addEventListener('keydown',e=>key(e,1));h.addEventListener('keyup',e=>key(e,0));
document.querySelectorAll('[data-dock]').forEach((b,i)=>b.onclick=()=>{auto=false;hold=false;for(let k=Math.min(i,Math.floor(pos));k<=Math.max(i,Math.floor(pos));k++)want(k);if(R){pos=i;want(i);draw()}else{const a=Math.abs(i-pos)>1.4;if(a){want(i);want(i-1);pos=i>pos?Math.max(pos,i-.9):Math.min(pos,i+.9)}goal=Math.min(END,i+(i?.04:0));kick()}});
want(0);want(1);size();addEventListener('resize',size);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&(goal!=null||auto||hold))kick();if(!vis)hold=false}).observe(cv);
if(!R){im[0].addEventListener('load',()=>{auto=true;kick()})}
window.walkState=()=>({pos:+pos.toFixed(2),v:+v.toFixed(2),q,gl:!!pr,W:cv.width,H:cv.height})})();
