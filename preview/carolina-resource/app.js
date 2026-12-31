(()=>{"use strict";const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const box=$('#field'),cv=$('#gl'),lens=$('#lens'),q=$('#q'),out=$('#n'),an=$('#an');
const LO=10,HI=80000,count=v=>LO*Math.pow(HI/LO,v/1000),slot=n=>1000*Math.log(n/LO)/Math.log(HI/LO);
const nice=n=>{if(n>=HI*.995)return HI;const k=Math.pow(10,Math.max(0,Math.floor(Math.log10(n))-1));return Math.round(n/k)*k};
let W=1,H=1,D=1,gl,U={},tex={},cur='cap',old='cap',mix=1,v=0,goal=0,t=0,last=0,run=false,seen=true,touched=false,px=-1,py=-1,lz=0,sweep=-1,auto2=false;
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;uniform sampler2D A,B;uniform vec2 r,m;uniform float z,t,x,l,R,h;
float rnd(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*43.7);}
vec3 part(vec2 u,vec2 s,float zz){vec2 f=fract(u)-.5;vec2 id=abs(f.x)+abs(f.y)<.5?floor(u)+.5:floor(u+.5);float n=rnd(id*2.+91.);
float w=sin(s.x*.0061+s.y*.0083+t*.55+n*1.4),near=smoothstep(26.,60.,zz);
vec3 a=texture2D(A,u,-.5).rgb,b=texture2D(B,u,-.5).rgb;vec3 k=mix(a,b,step(n*.8+.1,x));k=pow(k,vec3(1.-near*.26*smoothstep(.1,1.,w)+near*.3*smoothstep(0.,-1.,w)+(n-.5)*.5));return min(k,1.);}
float cov(vec2 d,vec2 q,float px){vec2 e=clamp((q-abs(d))/px+.5,0.,1.);return e.x*e.y;}
vec3 speck(vec2 u,float zz){float px=1./(zz*h);vec3 o=vec3(.0);float sum=0.;vec2 q=vec2(.285,.285);
for(int i=0;i<2;i++){vec2 of=i==0?vec2(.5):vec2(0.);vec2 c=floor(u-of+.5)+of;vec2 d=u-c;float n=rnd(c*2.+91.);float sp=pow(rnd(c*2.+floor(t*1.4+n*7.)*3.7+13.),26.);float g=mix(.30,.56,n)+sp*.42;float m=cov(d,q,max(px,.02));float lit=cov(d-vec2(-.06,-.13),vec2(.17,.10),max(px,.02));vec3 c0=mix(vec3(g*.98,g,g*1.03),vec3(1.),0.);o+=m*mix(c0,min(c0+.30,1.),lit);sum+=m;}return mix(vec3(1.),o/max(sum,.001),min(sum,1.));}
vec3 look(vec2 u,vec2 s,float zz){float f=smoothstep(8.,14.,zz*min(h,2.)*.5+zz*.5);if(f<=0.)return speck(u,zz);vec3 k=part(u,s,zz);return f>=1.?k:mix(speck(u,zz),k,f);}
void main(){vec2 p=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/h;vec2 c=r/h*.5;vec2 u=(p-c)/z+.5;vec3 k=look(u,p,z);
if(l>0.){vec2 w=(m-c)/z+.5;vec3 e=part(w+(p-m)/l,p,l);k=mix(k,e,1.-smoothstep(R-1.,R,length(p-m)));}gl_FragColor=vec4(k,1.);}`;
function init(){try{gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'})}catch(e){}if(!gl)return false;const mk=(y,s)=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return false;gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);for(const n of['A','B','r','m','z','t','x','l','R','h'])U[n]=gl.getUniformLocation(p,n);return true}
function load(k,cb){if(tex[k])return cb();const i=new Image;i.onload=()=>{const T=tex[k]=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);cb()};i.src='assets/tile-'+k+'.webp'}
function size(){const b=box.getBoundingClientRect();W=b.width;H=b.height;D=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*D);cv.height=Math.round(H*D);if(gl)gl.viewport(0,0,cv.width,cv.height)}
const zoom=()=>Math.sqrt(2*W*H/count(v));
function draw(){if(!gl||!tex[cur])return;const z=zoom(),R=lens.offsetWidth/2-3;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex[old]||tex[cur]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[cur]);gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);gl.uniform2f(U.r,cv.width,cv.height);gl.uniform1f(U.h,D);gl.uniform2f(U.m,px,py);gl.uniform1f(U.z,z);gl.uniform1f(U.t,t);gl.uniform1f(U.x,mix);gl.uniform1f(U.R,R);const on=lz>0&&z<150;gl.uniform1f(U.l,on?Math.max(z*1.6,R*1.35):0);lens.classList.toggle('on',on);box.style.cursor=on&&!auto2?'none':'default';gl.drawArrays(gl.TRIANGLES,0,3)}
function show(n){const s=nice(n).toLocaleString('en-US');out.textContent=s;an.textContent=s;q.setAttribute('aria-valuetext',s+' parts');q.style.setProperty('--v',(q.value/10)+'%')}
function tick(n){if(!run)return;requestAnimationFrame(tick);const dt=Math.max(0,Math.min(.05,(n-last)/1000));last=n;t+=dt;if(!touched&&sweep>=0){sweep+=dt;const e=Math.min(1,Math.max(0,sweep-.7)/2.8),s=e*e*(3-2*e);v=goal*s;q.value=v;show(count(v));if(e>=1)sweep=-1}else v+=(goal-v)*(1-Math.exp(-dt*11));mix=Math.min(1,mix+dt*1.5);draw()}
function wake(){if(still){v=goal;mix=1;draw();return}if(!run&&seen&&tex[cur]&&!document.hidden){run=true;last=performance.now();requestAnimationFrame(tick)}}
q.addEventListener('input',()=>{touched=true;sweep=-1;goal=+q.value;show(count(goal));peek();wake()});
function peek(){if(goal>=999&&!lz){auto2=true;lz=1;px=W*(W<820?.5:.72);py=H*.5;lens.style.transform=`translate(${px}px,${py}px)`}else if(auto2&&goal<999){auto2=false;lz=0}}
const at=e=>{const b=box.getBoundingClientRect();px=e.clientX-b.left;py=e.clientY-b.top;lens.style.transform=`translate(${px}px,${py}px)`;lz=1;auto2=false;if(still)draw()};
box.addEventListener('pointermove',at);box.addEventListener('pointerdown',at);for(const n of['pointerleave','pointercancel'])box.addEventListener(n,()=>{lz=0;auto2=false;peek();if(still)draw()});
$$('[data-p]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.p;if(k===cur)return;$$('[data-p]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(!gl){box.style.backgroundImage=`url(assets/tile-${k}.webp)`;cur=k;return}load(k,()=>{old=cur;cur=k;mix=0;wake()})}));
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake();else run=false}).observe(box);document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else wake()});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{size();draw()},100)});
const start=innerWidth<820?150:600;goal=slot(start);q.value=goal;show(start);size();
if(init())load('cap',()=>{if(still||touched)v=goal;else{v=0;sweep=0}draw();box.classList.add('on');wake()});else{gl=null;const f=()=>{box.style.backgroundSize=Math.sqrt(2*W*H/count(+q.value))+'px'};f();q.addEventListener('input',f)}
/* ---------- the rest ---------- */
const fm=$('#fm');let auto='';$('#ask').addEventListener('click',e=>{e.preventDefault();const s='We need about '+an.textContent+' parts.';if(!fm.value||fm.value===auto)fm.value=s;else if(auto&&fm.value.includes(auto))fm.value=fm.value.replace(auto,s);auto=s;$('#contact').scrollIntoView({behavior:still?'auto':'smooth'})});
if(innerWidth<820)$$('.ml details').forEach((d,i)=>{if(i)d.open=false});
document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(a)e.preventDefault()});const mb=$('#mb'),nav=$('#nav'),mn=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};mb.onclick=()=>mn(!nav.classList.contains('open'));document.addEventListener('click',e=>{if(!e.target.closest('.top'))mn(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')mn(false)});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#fr').textContent='This is a design preview. Please contact Carolina Resource Corp. at 919.562.0200.'});
})();
