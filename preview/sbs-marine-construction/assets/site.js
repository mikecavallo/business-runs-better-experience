(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
/* Tide. Everything is in photo units (1700 x 1062.5). Raising the water moves each waterline
   toward the horizon in proportion to how far below it the line sits. */
const HZ=412,W=1700,H=1062.5,DROP=.36,scene=$('#scene'),cv=$('#tide'),fl=$('#float'),img=scene.querySelector('img');
let tide=0,goal=0,vel=0,held=false,touched=false,view={},gl,U,ok=false,seen=true,last=0;
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}';
const FS=`precision highp float;
uniform vec2 res,org;uniform float scl,k,t,amp;uniform sampler2D river,patch_,mask;
const float HZ=412.;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=i.x+i.y*57.;return mix(mix(h1(n),h1(n+1.),f.x),mix(h1(n+57.),h1(n+58.),f.x),f.y);}
vec3 ph(vec2 p){return texture2D(river,clamp(p/vec2(1700.,1062.5),0.,1.)).rgb;}
vec3 mk(vec2 p){vec2 q=(p-vec2(100.,290.))/vec2(840.,328.);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec3(0.);return texture2D(mask,vec2(q.x,q.y*.5)).rgb;}
float far(vec2 p){vec2 q=(p-vec2(100.,290.))/vec2(840.,328.);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 0.;return texture2D(mask,vec2(q.x,.5+q.y*.5)).r;}
vec3 plate(vec2 p){vec2 q=(p-vec2(615.,290.))/vec2(325.,255.);if(q.x<=.004||q.y<=.004||q.x>=.996||q.y>=.996)return ph(p);return texture2D(patch_,q).rgb;}
float wl(float x){if(x<100.)return 536.;if(x<870.)return mix(536.,549.,(x-100.)/770.);if(x<1610.)return mix(549.,458.,pow((x-870.)/740.,.86));return 458.;}
void main(){
 vec2 p=org+vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/scl;
 float up=1.-k;
 float line=HZ+(wl(p.x)-HZ)*k;
 float jag=(ns(vec2(p.x*.55,1.))-.5)*(p.x<610.?7.:1.6)*smoothstep(0.,.06,up);
 vec3 c=plate(p);
 float wet=smoothstep(line+jag-.7,line+jag+.9,p.y);
 float band=smoothstep(line-9.,line-1.,p.y)*(1.-wet)*smoothstep(0.,.08,up);
 c*=1.-.28*band;
 if(wet>0.){
  float d=(p.y-HZ)/k;float yb=HZ+208.*k;if(p.y>yb)d=208.+(p.y-yb)*442.5/(1062.5-yb);vec2 s=vec2(p.x,HZ+d);
  float a=amp*smoothstep(40.,420.,d);
  float r1=ns(vec2(p.x*.028+t*.35,d*.16-t*.9)),r2=ns(vec2(p.x*.07-t*.5,d*.34+t*.7));
  vec2 off=vec2((r1-.5)*7.+(r2-.5)*2.5,(r2-.5)*4.5+(r1-.5)*3.)*a;
  float near=mk(s).r+mk(s+off).r+mk(s+vec2(0.,-6.)).r;
  s+=off*(1.-clamp(near,0.,1.));
  s.y=max(s.y,wl(p.x)+1.);
  if(p.x<152.&&mk(s+vec2(3.,0.)).r>.02)s.x-=58.;
  if(p.x>846.&&mk(s-vec2(3.,0.)).r>.02)s.x+=36.;
  vec3 w=ph(s);
  c=mix(c,w,wet);
 }
 float S=.55*up/.36;
 // far rail
 float hx=clamp((817.-p.x)/148.,0.,1.);vec2 q=p+vec2(0.,63.*up/.36*hx);
 float m=far(q);c=mix(c,ph(q),m);
 // floating dock
 float ey=p.x<700.?536.+(p.x-113.)/587.*9.:545.-(p.x-700.)/168.*22.;
 float ry=(p.y-HZ*S)/(1.-S);
 q=vec2(p.x,ry<=ey?ry:p.y+S*(ey-HZ));
 m=mk(q).r;c=mix(c,ph(q),m);
 // gangway deck
 float g=63.*up/.36/97.;float gy=(p.y-g*415.)/(1.-g);
 q=vec2(p.x,gy<415.?p.y:gy>512.?p.y+63.*up/.36:gy);
 m=mk(q).g;c=mix(c,ph(q),m);
 // near rail
 hx=clamp((900.-p.x)/133.,0.,1.);q=p+vec2(0.,63.*up/.36*hx);
 m=mk(q).b;c=mix(c,ph(q),m);
 gl_FragColor=vec4(c,1.);
}`;
function fit(){
  const w=scene.clientWidth,h=scene.clientHeight,phone=innerWidth<=860;
  // desktop keeps the dock left of centre; phones frame the gangway
  const s=phone?Math.max(w/470,h/H):Math.max(w/1560,h/800),vw=w/s,vh=h/s;
  view={s,w,h,x:clamp(phone?545:60,0,W-vw),y:clamp(phone?300-(vh-360)*.45:205,0,H-vh)};
  if(gl&&U){const d=Math.min(devicePixelRatio||1,phone?2:1.5);cv.width=w*d;cv.height=h*d;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.res,cv.width,cv.height);gl.uniform2f(U.org,view.x,view.y);gl.uniform1f(U.scl,s*d)}
  else{img.style.cssText=`inset:auto;left:${-view.x*s}px;top:${-view.y*s}px;width:${W*s}px;height:${H*s}px;max-width:none;object-fit:fill`}
  place();
}
const K=()=>1-DROP*tide;
function place(){
  const phone=innerWidth<=860,fx=phone?view.w-fl.offsetWidth-20:view.w*.71,wy=phone?590:596;
  const y=(HZ+(wy-HZ)*K()-view.y)*view.s;fl.style.transform=`translate(${fx}px,${y-26}px)`;
}
function draw(now){if(!ok)return;gl.uniform1f(U.k,K());gl.uniform1f(U.t,now/1000%600);gl.uniform1f(U.amp,calm?0:1);gl.drawArrays(gl.TRIANGLES,0,3)}
function frame(now){
  const dt=Math.min(.033,(now-last)/1000||.016);last=now;
  if(seen&&!document.hidden){
    if(calm)tide=goal;else{vel+=((goal-tide)*(held?95:42)-vel*(held?17:7.6))*dt;tide=clamp(tide+vel*dt,-.03,1.05)}
    draw(now);place();
  }
  if(!calm)requestAnimationFrame(frame);
}
function set(v,user){goal=clamp(v,0,1);if(user&&!touched){touched=true;fl.querySelector('span').textContent='Tide'}
  fl.setAttribute('aria-valuenow',Math.round(goal*100));fl.setAttribute('aria-valuetext',goal<.2?'Low water':goal>.8?'High water':'Tide coming up');if(calm)requestAnimationFrame(frame)}
const load=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});
async function start(){
  try{
    gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)throw 0;
    const T=await Promise.all([load(img.src),load('assets/patch.webp'),load('assets/mask.webp')]);
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
    const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
    U={};['res','org','scl','k','t','amp','river','patch_','mask'].forEach(n=>U[n]=gl.getUniformLocation(p,n));
    T.forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)});
    gl.uniform1i(U.river,0);gl.uniform1i(U.patch_,1);gl.uniform1i(U.mask,2);
    ok=true;fit();draw(0);cv.classList.add('on');
    cv.addEventListener('webglcontextlost',()=>{ok=false;gl=null;cv.classList.remove('on');fl.hidden=true;fit()});
    if(calm)draw(0);else{requestAnimationFrame(frame);setTimeout(()=>{if(!touched)set(.55)},900)}
  }catch(e){gl=null;cv.style.display='none';fl.style.display='none';document.querySelector('.say small').style.display='none';fit()}
}
let g0=0,v0=0;
fl.addEventListener('pointerdown',e=>{held=true;g0=e.clientY;v0=goal;fl.setPointerCapture(e.pointerId);e.preventDefault();fl.focus({preventScroll:true})});
fl.addEventListener('pointermove',e=>{if(!held)return;const span=(590-HZ)*DROP*view.s;set(v0-(e.clientY-g0)/span,true)});
['pointerup','pointercancel'].forEach(n=>fl.addEventListener(n,e=>{if(held&&n=='pointerup'&&Math.abs(e.clientY-g0)<4)set(goal>.5?0:1,true);held=false}));
fl.addEventListener('keydown',e=>{const d={ArrowUp:.1,ArrowRight:.1,ArrowDown:-.1,ArrowLeft:-.1,PageUp:.3,PageDown:-.3}[e.key];if(d)set(goal+d,true);else if(e.key=='Home')set(0,true);else if(e.key=='End')set(1,true);else return;e.preventDefault()});
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(scene);
addEventListener('resize',()=>{fit();draw(last)});fit();start();

/* One pier, board by board */
const bd=$('#boards'),shots=[...document.querySelectorAll('#stage img')],names=['Old boards come off','Down to the pilings','New frame, first boards','Boards run toward the water','Finished decking'],N=33;
for(let i=0;i<N;i++)bd.append(document.createElement('i'));
const bars=[...bd.children];let pos=0,want=0,run=0;
function lay(){shots.forEach((m,i)=>{if(!i)return;const f=clamp(pos-(i-1),0,1),n=16;m.style.clipPath=`inset(${100-Math.round(f*n)/n*100}% 0 0 0)`});
  const at=Math.round(pos/4*(N-1));bars.forEach((b,i)=>{b.classList.toggle('on',i<at);b.classList.toggle('at',i==at)})}
function step(){run=0;pos+=(want-pos)*(calm?1:.16);if(Math.abs(want-pos)<.004)pos=want;lay();if(pos!=want)run=requestAnimationFrame(step)}
function to(v){want=clamp(v,0,4);const i=Math.round(want);bd.setAttribute('aria-valuenow',i+1);bd.setAttribute('aria-valuetext',names[i]);if($('#now').textContent!=names[i])$('#now').textContent=names[i];if(!run)run=requestAnimationFrame(step)}
const hit=e=>{const r=bd.getBoundingClientRect();to((e.clientX-r.left)/r.width*4)};let on=false,used=false;
bd.addEventListener('pointerdown',e=>{on=used=true;bd.setPointerCapture(e.pointerId);hit(e)});bd.addEventListener('pointermove',e=>on&&hit(e));
['pointerup','pointercancel'].forEach(n=>bd.addEventListener(n,()=>{if(on)to(Math.round(want));on=false}));
bd.addEventListener('keydown',e=>{used=true;const c=Math.round(want),d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d)to(c+d);else if(e.key=='Home')to(0);else if(e.key=='End')to(4);else return;e.preventDefault()});
lay();
if(!calm)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();setTimeout(()=>{if(!used)to(2)},700)},{threshold:.9}).observe(bd);

const pn=[...document.querySelectorAll('#panels button')];pn.forEach(b=>b.addEventListener('click',()=>pn.forEach(o=>o.setAttribute('aria-pressed',o==b))));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#msg').textContent='This is a design preview. Please contact SBS Marine Construction at 910-262-7148.'});
})();
