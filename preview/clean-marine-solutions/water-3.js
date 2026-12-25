// A tank of wash water you can clear. A small grid holds how clear each spot is and which way it is moving;
// the shader paints murk or marina from it, and the dirt that leaves the water falls as chips and settles.
(()=>{
const hero=document.getElementById('hero'),img=document.getElementById('marina'),cv=document.getElementById('water'),fc=document.getElementById('floc');
const btn=document.getElementById('treat'),hint=document.getElementById('hint'),calm=matchMedia('(prefers-reduced-motion:reduce)');
// drawn off screen, then copied to the page: without graphics acceleration Chrome drops parts of a 3D canvas when the page scrolls
const off=document.createElement('canvas'),gl=off.getContext('webgl',{alpha:false,antialias:false}),X=fc.getContext('2d');
const say=on=>{btn.textContent=on?'Fill with wash water':'Treat the water';hint.textContent=on?'Clear. The dirt is on the bottom':'Or stir it yourself';};
let done=false,early=false;
if(!gl){hero.classList.add('flat');cv.remove();fc.remove();document.documentElement.classList.add('flat');btn.addEventListener('click',()=>{done=!done;hero.classList.toggle('treated',done);say(done);});return;}
const out=cv.getContext('2d',{alpha:false});
const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D P,G;uniform vec2 S,off,scl;uniform float T,ph;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
void main(){
 vec2 u=vec2(v.x,1.-v.y);vec4 g=texture2D(G,u);float c=g.r;vec2 d=(g.gb-.5)*2.;
 vec2 p=vec2(u.x*S.x/S.y,u.y)*3.1-d*1.5;float t=T*.035;
 float q=fb(p+vec2(t,-t*.6)),m=fb(p*1.5+q*2.3+vec2(-t*1.3,t)),k=fb(p*7.+m*2.);
 vec3 mk=mix(vec3(.085,.13,.135),vec3(.32,.39,.375),smoothstep(.22,.82,m));
 mk=mix(mk,vec3(.55,.6,.56),smoothstep(.62,.8,m*.75+k*.3)*.35);
 float e=(m-.5)*.75+(k-.5)*.35,th=smoothstep(.12,.72,1.-c+e*(4.*c*(1.-c)));
 float edge=th*(1.-th)*4.;
 vec2 w=u+vec2(sin(u.y*38.+T*1.4),cos(u.x*30.+T*1.1))*.0011*smoothstep(.5,.75,u.y)-d*.012*edge+vec2(m-.5,k-.5)*.02*edge;
 vec3 ph3=texture2D(P,off+clamp(w,0.,1.)*scl).rgb;
 // clots gather at the edge of the clean water
 float cl=smoothstep(.5,.66,fb(p*15.+q*4.))*edge;
 vec3 o=mix(ph3,mk,th*.965);o=mix(o,vec3(.09,.2,.17),cl*.75);
 float sh=ph>.5?smoothstep(.66,.34,u.y)*.7:smoothstep(.98,.3,length((u-vec2(.1,.32))*vec2(.95,1.1)))*.7;
 o=mix(o,vec3(.01,.1,.17),sh*(1.-th*.35));
 gl_FragColor=vec4(o,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o;};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),uS=U('S'),uT=U('T'),uO=U('off'),uC=U('scl'),uP=U('ph');gl.uniform1i(U('P'),0);gl.uniform1i(U('G'),1);
const tex=i=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);};
tex(0);tex(1);
let W=0,H=0,gw=96,gh=54,C,VX,VY,DX,DY,A,B,px,bins=[],BW=7,bits=[],pile=document.createElement('canvas'),PC=pile.getContext('2d'),front=-1,script=null,last=0,raf=0,seen=true,mouse=null,k=1,touched=false,settle=0;
// the murk keeps drifting only on a computer that draws it easily (fast); anywhere else nothing is drawn until the water is stirred or treated
let fast=false,res=1,slow=0,cnt=0,busy=0,draws=0,flatOut=false;
const COL=['#2c5f54','#3a7365','#1d443e','#4b7f70','#254a44','#335f56','#5e5140','#1a3b37'];
function size(){
  if(!img.naturalWidth)return; // nothing to size until the photo is here
  const r=hero.getBoundingClientRect();if(Math.abs(r.width-W)<1&&Math.abs(r.height-H)<1)return;W=r.width;H=r.height;k=Math.min(devicePixelRatio||1,2);
  const q=Math.min(devicePixelRatio||1,1.5)*res;off.width=cv.width=W*q;off.height=cv.height=H*q;gl.viewport(0,0,cv.width,cv.height);
  fc.width=pile.width=W*k;fc.height=pile.height=H*k;
  gh=Math.round(Math.sqrt(5200*H/W));gw=Math.round(5200/gh);const z=gw*gh;const keep=done;
  [C,VX,VY,DX,DY,A,B]=Array.from({length:7},()=>new Float32Array(z));px=new Uint8Array(z*4);if(keep)C.fill(1);
  bins=new Float32Array(Math.ceil(W/BW)+1);bits=[];
  const iw=img.naturalWidth,ih=img.naturalHeight,s=Math.max(W/iw,H/ih),op=parseFloat(getComputedStyle(img).objectPosition)/100;
  const sx=W/(iw*s),sy=H/(ih*s);gl.uniform2f(uC,sx,sy);gl.uniform2f(uO,(1-sx)*op,(1-sy)*.5);gl.uniform2f(uS,W,H);gl.uniform1f(uP,W<821?1:0);
}
function stir(x,y,vx,vy,rad,amt){ // x,y in pixels
  if(!C)return;
  const cx=x/W*gw,cy=y/H*gh,R=rad/W*gw,x0=Math.max(0,cx-R*2|0),x1=Math.min(gw-1,cx+R*2|0),y0=Math.max(0,cy-R*2|0),y1=Math.min(gh-1,cy+R*2|0);let got=0;
  for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const g=Math.exp(-((i-cx)**2+(j-cy)**2)/(R*R)),q=j*gw+i;VX[q]+=vx*g;VY[q]+=vy*g;const a=(1-C[q])*g*amt;C[q]+=a;got+=a;}
  if(!calm.matches)for(let n=Math.min(9,got*1.1+Math.random());n>=1;n--)drop(x+(Math.random()-.5)*rad*1.7,y+(Math.random()-.5)*rad*1.7,vx,vy);
}
function drop(x,y,vx=0,vy=0){if(bits.length>620)return;const n=5+(Math.random()*3|0),pts=[];for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.6,r=.6+Math.random()*.55;pts.push(Math.cos(a)*r,Math.sin(a)*r*.8);}
  bits.push({x,y,vx:vx*6,vy:vy*4,s:1,m:(2.2+Math.random()**2.4*8)*(W<821?.8:1),a:Math.random()*6,w:(Math.random()-.5)*2.4,c:COL[Math.random()*COL.length|0],p:pts,f:Math.random()*6});}
function sam(F,x,y){x=Math.max(0,Math.min(gw-1.001,x));y=Math.max(0,Math.min(gh-1.001,y));const i=x|0,j=y|0,u=x-i,v=y-j,q=j*gw+i;return(F[q]*(1-u)+F[q+1]*u)*(1-v)+(F[q+gw]*(1-u)+F[q+gw+1]*u)*v;}
function flow(dt){
  const s=dt*60;for(const[F,d]of[[C,1],[DX,.985],[DY,.985],[VX,.95],[VY,.95]]){for(let j=0,q=0;j<gh;j++)for(let i=0;i<gw;i++,q++)A[q]=sam(F,i-VX[q]*s,j-VY[q]*s)*d;
    if(F===VX||F===VY)(F===VX?B:F).set(A);else F.set(A);}
  VX.set(B);for(let q=0;q<C.length;q++){DX[q]+=VX[q]*.05*s;DY[q]+=VY[q]*.05*s;}
}
function chip(g,b){g.save();g.translate(b.x,b.y);g.rotate(b.a);g.scale(b.s,b.s);g.beginPath();for(let i=0;i<b.p.length;i+=2)g.lineTo(b.p[i],b.p[i+1]);g.closePath();g.fillStyle=b.c;g.fill();g.restore();}
function frame(t){
  raf=0;if(!C||flatOut)return;const gap=(t-last)/1000||.016,dt=Math.min(.05,gap);last=t;
  if(gap<2){slow+=gap;if(++cnt===30||slow>1&&cnt>3){const a=slow/cnt;slow=cnt=0;if(a>.034){fast=false;if(res>.36){res=Math.max(.35,res*(a>.1?.6:.8));fit();}else if(a>.25){flat();return;}}}}
  if(script){script.t+=dt;const f=Math.min(1,script.t/script.d),e=f*f*(3-2*f),x=W*(script.a[0]+(script.b[0]-script.a[0])*e),y=H*(script.a[1]+(script.b[1]-script.a[1])*e+Math.sin(e*9)*.07);if(script.x!==undefined)stir(x,y,(x-script.x)*.022,(y-script.y)*.022,W<821?64:Math.max(80,W*.075),.2);script.x=x;script.y=y;if(f>=1)script=null;}
  if(front>=0){ // treatment: it clears from the top down, the way a settling tank does
    front+=dt/(calm.matches?.05:3);for(let j=0,q=0;j<gh;j++)for(let i=0;i<gw;i++,q++){const y=j/gh,w=front*1.35-.08+Math.sin(i*.31)*.035+Math.sin(i*.13+2)*.05;if(y<w){const a=(1-C[q])*Math.min(1,dt*4.5);C[q]+=a;if(!calm.matches&&Math.random()<a*.085)drop(i/gw*W,y*H);}}
    if(front>1.25){front=-1;C.fill(1);}
  }
  flow(dt);
  if(!done&&front<0){let s=0;for(let q=0;q<C.length;q+=7)s+=C[q];if(s/(C.length/7)>.62)finish();}
  for(let q=0,o=0;q<C.length;q++,o+=4){px[o]=C[q]*255;px[o+1]=Math.max(0,Math.min(255,(DX[q]*.5+.5)*255));px[o+2]=Math.max(0,Math.min(255,(DY[q]*.5+.5)*255));px[o+3]=255;}
  gl.activeTexture(gl.TEXTURE1);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gw,gh,0,gl.RGBA,gl.UNSIGNED_BYTE,px);gl.uniform1f(uT,calm.matches?4:t/1000);gl.drawArrays(gl.TRIANGLES,0,3);out.drawImage(off,0,0);draws++;
  X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,fc.width,fc.height);X.globalAlpha=1;X.drawImage(pile,0,0);X.setTransform(k,0,0,k,0,0);
  for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.s+=(b.m-b.s)*dt*.9;b.vx*=.95;b.vy+=((26+b.s*17)-b.vy)*dt*1.6;b.f+=dt*2;b.x+=(b.vx+Math.sin(b.f)*9)*dt;b.y+=b.vy*dt;b.a+=b.w*dt;
    const n=Math.max(0,Math.min(bins.length-1,b.x/BW|0)),fl=H-bins[n]-b.s*.35;
    if(b.y>=fl){b.y=fl;PC.setTransform(k,0,0,k,0,0);chip(PC,b);const h=Math.ceil(b.s/BW);for(let j=-h;j<=h;j++)if(n+j>=0&&n+j<bins.length&&bins[n+j]<(W<821?30:46))bins[n+j]+=b.s*.42*(1-Math.abs(j)/(h+1));bits.splice(i,1);}else chip(X,b);}
  busy=script||front>=0||bits.length?1.2:busy-dt; // let the last swirl settle, then stop
  if(seen&&!document.hidden&&!(calm.matches&&front<0&&!mouse)&&(fast||busy>0))raf=requestAnimationFrame(frame);else slow=cnt=0;
}
const wake=()=>{if(C&&!raf&&!flatOut){if(!fast)busy=Math.max(busy,1.2);last=performance.now()-16;raf=requestAnimationFrame(frame);}};
// change only the drawing size; the water, the chips and the pile stay as they are
const fit=()=>{const q=Math.min(devicePixelRatio||1,1.5)*res;off.width=cv.width=W*q;off.height=cv.height=H*q;gl.viewport(0,0,cv.width,cv.height);};
const flat=()=>{flatOut=true;hero.classList.add('flat');document.documentElement.classList.add('flat');cv.style.display=fc.style.display='none';hero.classList.toggle('treated',done);};
function finish(){done=true;front=0;script=null;say(true);wake();}
function refill(){done=false;front=-1;C.fill(0);DX.fill(0);DY.fill(0);bits=[];bins.fill(0);PC.setTransform(1,0,0,1,0,0);PC.clearRect(0,0,pile.width,pile.height);say(false);wake();}
btn.addEventListener('click',()=>{touched=true;if(flatOut){done=!done;hero.classList.toggle('treated',done);say(done);return;}if(!C){early=!early;say(early);return;}done?refill():finish();});
const at=e=>{const r=hero.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
hero.addEventListener('pointermove',e=>{if(!C||e.target.closest('.btn'))return;const p=at(e);if(mouse&&!done){touched=true;script=null;const dx=p[0]-mouse[0],dy=p[1]-mouse[1],n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/26));for(let i=1;i<=n;i++)stir(mouse[0]+dx*i/n,mouse[1]+dy*i/n,dx/n*.03,dy/n*.03,W<821?52:Math.max(66,W*.062),.3);}mouse=p;wake();});
hero.addEventListener('pointerdown',e=>{if(!C||e.target.closest('.btn')||done||e.pointerType==='mouse')return;touched=true;script=null;mouse=at(e);for(let i=0;i<5;i++)stir(mouse[0],mouse[1],0,0,70,.4);wake();});
for(const n of['pointerleave','pointerup','pointercancel'])hero.addEventListener(n,()=>{mouse=null;});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake();}).observe(hero);
document.addEventListener('visibilitychange',wake);addEventListener('resize',()=>{size();wake();});
const go=()=>{gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);size();
  if(calm.matches)for(let i=0;i<9;i++)stir(W*.72,H*.66,0,0,W*.12,.5);else script=W<821?{t:-.3,d:2.2,a:[1.05,.6],b:[.3,.74]}:{t:-.3,d:2.4,a:[1.04,.42],b:[.5,.72]};
  // time a few small frames, then a full one: that decides the drawing size and whether the water may drift by itself
  const p1=new Uint8Array(4),cost=v=>{res=v;fit();let c=1e9;for(let i=0;i<3;i++){const t=performance.now();gl.drawArrays(gl.TRIANGLES,0,3);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p1);if(i)c=Math.min(c,performance.now()-t);}return c;};
  let c=cost(.35);if(c>200){flat();if(early){done=true;hero.classList.add('treated');}return;}
  if(c<8){c=cost(1);fast=c<14;if(c>40){res=Math.max(.35,Math.sqrt(40/c));fit();}}else{res=Math.min(1,Math.max(.35,.35*Math.sqrt(40/c)));fit();}
  early?finish():wake();};
if(img.complete&&img.naturalWidth)go();else img.addEventListener('load',go,{once:true});
window.__w={get s(){return{draws,fast,res,busy,done,front,flatOut,raf:!!raf};}};
})();
