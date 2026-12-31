// A patch of jersey: every stitch is a V hung on a grid of springs. Pull it and the loops open up.
(()=>{const cv=$('.pull canvas'),c=cv.getContext('2d');let W,H,D,S,nx,ny,X,Y,VX,VY,X0,Y0,hold=null,raf=0,vis=0;
function size(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;S=W<600?34:46;nx=Math.ceil(W/S)+3;ny=Math.ceil(H/(S*.74))+4;const n=nx*ny;X=new Float32Array(n);Y=new Float32Array(n);VX=new Float32Array(n);VY=new Float32Array(n);X0=new Float32Array(n);Y0=new Float32Array(n);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*nx+i;X[k]=X0[k]=(i-1)*S;Y[k]=Y0[k]=(j-1.5)*S*.74}draw()}
function step(){let e=0;for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const k=j*nx+i;const dx=k=>X[k]-X0[k],dy=k=>Y[k]-Y0[k];let ax=((dx(k-1)+dx(k+1)+dx(k-nx)+dx(k+nx))/4-dx(k))*.62-dx(k)*.012,ay=((dy(k-1)+dy(k+1)+dy(k-nx)+dy(k+nx))/4-dy(k))*.62-dy(k)*.012;VX[k]=(VX[k]+ax)*.90;VY[k]=(VY[k]+ay)*.90}
for(let k=0;k<X.length;k++){X[k]+=VX[k];Y[k]+=VY[k]}
if(hold){const R=S*1.5;for(let k=0;k<X.length;k++){const d=Math.hypot(X0[k]-hold.x0,Y0[k]-hold.y0);if(d<R*2){const w=Math.exp(-d*d/(R*R));X[k]+=(X0[k]+hold.dx-X[k])*w*.6;Y[k]+=(Y0[k]+hold.dy-Y[k])*w*.6;VX[k]*=1-w;VY[k]*=1-w}}e=1}
for(let k=0;k<X.length;k++)e=Math.max(e,Math.abs(VX[k])+Math.abs(VY[k])>.03||Math.abs(X[k]-X0[k])>.2?1:0);return e}
function draw(){c.setTransform(D,0,0,D,0,0);c.fillStyle='#0a3a6c';c.fillRect(0,0,W,H);c.lineCap='round';
// row by row, so each course of stitches sits on the one above it
for(let j=0;j<ny-2;j++)for(const[col,wd,ox,oy]of[['#0d3f73',.46,.01,.04],['#5f92c9',.37,0,0],['#a9c9ee',.27,-.015,-.02],['#e3effc',.08,-.05,-.05]]){c.strokeStyle=col;for(let b=0;b<3;b++){c.lineWidth=S*wd*[1,.84,.68][b];c.beginPath();for(let i=0;i<nx-1;i++){const k=j*nx+i,w=X[k+1]-X[k],st=Math.abs(w)/S,q=st>1.45?2:st>1.15?1:0;if(q!==b)continue;const o=S*ox,x=X[k]+o,x2=X[k+1]+o,m=(X[k+nx]+X[k+nx+1])/2+o,t=(Y[k]+Y[k+1])/2+S*oy,h=(Y[k+nx]+Y[k+nx+1])/2+S*(oy+.34);
c.moveTo(x+w*.10,t);c.bezierCurveTo(x+w*.08,t+(h-t)*.42,m-w*.24,t+(h-t)*.62,m-w*.10,h);c.moveTo(x2-w*.10,t);c.bezierCurveTo(x2-w*.08,t+(h-t)*.42,m+w*.24,t+(h-t)*.62,m+w*.10,h)}c.stroke()}}}
const loop=()=>{raf=0;const e=step();draw();if(e&&vis)raf=requestAnimationFrame(loop)},go=()=>{if(!raf)raf=requestAnimationFrame(loop)};
const xy=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{if(e.button)return;const[x,y]=xy(e);if(e.pointerType==='mouse')e.preventDefault();cv.setPointerCapture(e.pointerId);hold={x0:x,y0:y,dx:0,dy:0};go()});
cv.addEventListener('pointermove',e=>{if(!hold)return;const[x,y]=xy(e),m=S*4.2;let a=x-hold.x0,b=y-hold.y0;const l=Math.hypot(a,b)||1,k=m*(1-Math.exp(-l/m))/l;hold.dx=a*k;hold.dy=b*k;go()});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{hold=null;go()});
let done=0;new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!done&&!calm){done=1;// one tug to show it stretches
const x=W*.5,y=H*.45;let n=0;hold={x0:x,y0:y,dx:0,dy:0,auto:1};go();const f=()=>{if(!hold||!hold.auto)return;n++;hold.dx=S*3*Math.sin(Math.min(1,n/40)*Math.PI/2);hold.dy=-hold.dx*.45;if(n<56)requestAnimationFrame(f);else{hold=null;go()}};f()}if(vis)go()},{threshold:.35}).observe(cv);
let rt;size();addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(size,150)})})();
