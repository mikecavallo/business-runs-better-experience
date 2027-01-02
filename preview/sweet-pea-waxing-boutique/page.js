(()=>{"use strict";
const $=i=>document.getElementById(i),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* design preview: nothing is sent */
$("form").addEventListener("submit",e=>{e.preventDefault();$("said").textContent="This is a design preview. Please contact Sweet Pea Waxing Boutique at 919-356-0540."});
/* photo strip */
const st=$("strip");document.querySelectorAll(".arrows button").forEach(b=>b.onclick=()=>st.scrollBy({left:b.dataset.d*st.clientWidth*.7,behavior:calm?"auto":"smooth"}));
/* reversible sequins: pink one way, gold the other */
const cv=$("sequins"),cx=cv.getContext("2d");let q=[],w,h,d,S,raf=0,prev=null,all=0;
const rnd=i=>{const x=Math.sin(i*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const heart=(x,y)=>{x*=1.15;y=-y*1.1+.12;const a=x*x+y*y-.3;return a*a*a-x*x*y*y*y<0};
function build(){const r=cv.getBoundingClientRect();w=r.width;h=r.height;d=Math.min(devicePixelRatio||1,1.5);cv.width=w*d;cv.height=h*d;S=w<600?15:19;q=[];let n=0;const u=Math.min(w*.42,h*.62);
 for(let j=-1;j*S*.62<h+S;j++)for(let i=-1;i*S<w+S;i++){const x=i*S+(j&1?S/2:0),y=j*S*.62,g=heart((x-w*.42)/u,(y-h*.47)/u)?1:0;n++;q.push({x,y,a:g,t:g,k:rnd(n),l:rnd(n+.5),b:0})}draw()}
function draw(){cx.setTransform(d,0,0,d,0,0);cx.fillStyle="#8d1148";cx.fillRect(0,0,w,h);const R=S*.56;
 for(const s of q){const th=s.a*Math.PI,c=Math.cos(th),f=Math.max(.14,Math.abs(c)),gold=s.a>.5,tl=(s.k-.5)*.9+Math.sin(s.x*.011+s.y*.017)*.55+(1-Math.abs(c))*1.2,L=Math.max(0,Math.min(1,.5+tl*.5));
  cx.fillStyle=gold?`hsl(${40+L*6} ${74+L*10}% ${42+L*38}%)`:`hsl(${332-L*6} ${82}% ${36+L*34}%)`;
  cx.beginPath();cx.ellipse(s.x,s.y+(1-f)*R*.5,R,R*f,0,0,7);cx.fill();
  if(s.l>.86&&L>.45){cx.fillStyle=gold?"#fffbe8":"#ffe6f3";cx.beginPath();cx.ellipse(s.x-R*.25,s.y-R*.25*f,R*.34,R*.2*f,-.6,0,7);cx.fill()}
  cx.fillStyle="#5a0a2e70";cx.beginPath();cx.arc(s.x,s.y-R*.62*f,1.1,0,7);cx.fill()}}
function tick(){raf=0;let go=false;for(const s of q){if(s.b>0){s.b--;go=true;continue}const e=s.t-s.a;if(Math.abs(e)>.01){s.a+=e*.2;go=true}else s.a=s.t}draw();if(go)raf=requestAnimationFrame(tick)}
const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};
function brush(x,y,to){const r=w<600?26:36;for(const s of q){const dx=s.x-x,dy=s.y-y;if(dx*dx+dy*dy<r*r*(.7+s.k*.5))s.t=to}wake()}
const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener("pointerdown",e=>{const[x,y]=at(e);prev=[x,y];if(e.pointerType!=="mouse")brush(x,y,1)});
cv.addEventListener("pointermove",e=>{const[x,y]=at(e);if(prev){const dx=x-prev[0],dy=y-prev[1],n=Math.ceil(Math.hypot(dx,dy)/14);if(Math.abs(dx)+Math.abs(dy)<2)return;const to=Math.abs(dx)>Math.abs(dy)?+(dx>0):+(dy<0);for(let i=1;i<=n;i++)brush(prev[0]+dx*i/n,prev[1]+dy*i/n,to)}prev=[x,y]});
for(const n of["pointerleave","pointerup","pointercancel"])cv.addEventListener(n,()=>prev=null);
$("flip").onclick=()=>{all^=1;for(const s of q){s.t=all;s.b=calm?0:Math.round(s.x/w*32+s.k*6);if(calm)s.a=s.t}wake()};
let lw=0;new ResizeObserver(()=>{if(cv.clientWidth!==lw){lw=cv.clientWidth;build()}}).observe(cv);
})();
