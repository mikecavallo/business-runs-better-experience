(()=>{const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const glass=$('.glass'),cv=$('canvas'),pull=$('.pull'),tabs=$$('.tabs button'),asks=$$('.ask');const SRC=['truck','coat','boat'],FX=[[.5,.5],[.62,.62],[.5,.35]];
let f=calm?.5:0,target=f,vel=0,cur=0,from=0,mix=1,lift=null,touched=false,wet=1,time=0;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const put=()=>{glass.style.setProperty('--f',(f*100).toFixed(2)+'%')};
const say=()=>{const v=Math.round(target*100);pull.setAttribute('aria-valuenow',v);pull.setAttribute('aria-valuetext',v+'% of the window tinted')};
const LO=()=>32/glass.clientHeight,HI=()=>1-40/glass.clientHeight;
const rest=()=>{const a=glass.getBoundingClientRect(),b=$('h1').getBoundingClientRect();return(b.top-a.top+b.height*(innerWidth<601?.625:.5))/a.height};
let gl,U={},tex=[],size=[],draw=()=>{};
const to=v=>{target=clamp(v,LO(),HI());say();if(calm){f=target;put();draw(0)}};
// film: drag the tab, or press anywhere on the glass with a mouse
let d=null;const start=(e,own)=>{if(e.button)return;d={y:e.clientY,f:target,go:own};touched=true;lift=null;(own?pull:glass).setPointerCapture(e.pointerId)};
pull.addEventListener('pointerdown',e=>{e.stopPropagation();start(e,true)});glass.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')start(e,false)});
const move=e=>{if(!d)return;const dy=e.clientY-d.y;if(Math.abs(dy)>5)d.go=true;if(d.go)to(d.f+dy/glass.clientHeight)},end=()=>{d=null};
for(const o of[pull,glass]){o.addEventListener('pointermove',move);for(const n of['pointerup','pointercancel','lostpointercapture'])o.addEventListener(n,end)}
pull.addEventListener('keydown',e=>{const k={ArrowDown:.08,ArrowRight:.08,ArrowUp:-.08,ArrowLeft:-.08,PageDown:.25,PageUp:-.25}[e.key];if(k||e.key==='Home'||e.key==='End'){e.preventDefault();touched=true;to(k?target+k:e.key==='Home'?0:1)}});
// services: the film lifts, the view changes, the film comes back
const swapTo=i=>{from=cur;cur=i;mix=calm?1:0;asks.forEach(a=>a.textContent=tabs[i].dataset.q);if(!glass.classList.contains('gl'))$$('.still').forEach(s=>s.src=`assets/${SRC[i]}.webp`)};
const show=i=>{if(i===cur&&!lift)return;touched=true;tabs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));if(calm){swapTo(i);draw(0);return}const back=lift?lift.back:Math.max(target,rest());lift={i,back};target=LO()};
tabs.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
const VS='attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D A,B;uniform vec2 R,sa,sb,ca,cb;uniform float f,m,t,w,dpr;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h(p);return vec2(n,h(p+n+7.1));}
float ns(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
vec2 cov(vec2 v,vec2 s,vec2 c){float a=R.x/R.y,b=s.x/s.y;vec2 k=a>b?vec2(1.,b/a):vec2(a/b,1.);return v*k+(1.-k)*c;}
vec3 ph(vec2 v){return mix(texture2D(A,cov(v,sa,ca)).rgb,texture2D(B,cov(v,sb,cb)).rgb,smoothstep(0.,1.,m));}
vec3 bubbles(vec2 px,float sc){vec2 g=px/sc,i=floor(g),n=vec2(0.);float best=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 c=i+vec2(x,y),r=h2(c);vec2 q=g-c-.2-.6*r;float rad=.1+.34*h(c+3.3);float l=length(q)/rad;if(l<1.&&h(c+9.)>.35){float k=sqrt(1.-l*l);if(k>best){best=k;n=q/rad;}}}return vec3(n,best);}
void main(){vec2 v=vec2(u.x,1.-u.y);float asp=R.x/R.y;vec2 q=vec2(v.x*asp,v.y);float below=smoothstep(-1.2*dpr/R.y,1.2*dpr/R.y,v.y-f);
 vec2 sun=asp<1.?vec2(asp*.80,.085):vec2(asp*.80,.13);vec2 ds=q-sun;float r=length(ds),an=atan(ds.y,ds.x);
 vec2 sh=vec2(ns(v*vec2(9.,34.)+vec2(0.,-t*1.1))-.5,ns(v*vec2(11.,30.)+vec2(4.,-t*.9))-.5)*.0042;
 vec3 a=ph(v+sh);float la=dot(a,vec3(.3,.59,.11));a=mix(vec3(la),a,.62);a=.60+a*.56;a*=vec3(1.,.965,.88);
 float rays=pow(.5+.5*sin(an*14.+sin(an*5.+t*.12)*1.2+t*.10),3.);
 a+=vec3(1.,.93,.74)*(exp(-r*1.9)*.8+exp(-r*8.)*1.8+rays*exp(-r*1.3)*.34);
 a+=vec3(1.,.72,.5)*.10*exp(-pow((length(q-vec2(asp*.45,.55))-.16)*26.,2.))+vec3(.6,.85,1.)*.08*smoothstep(.07,.05,length(q-vec2(asp*.32,.70)));
 vec3 c=ph(v);float lc=dot(c,vec3(.3,.59,.11));c=mix(vec3(lc),c,1.12);c=pow(max(c,0.),vec3(1.15))*.60*vec3(.93,.97,1.);c+=vec3(1.,.9,.72)*(exp(-r*26.)*1.1+exp(-r*7.)*.10+rays*exp(-r*5.)*.07);
 float near=smoothstep(.34,.0,f-v.y)*w;if(near>.01){vec2 px=v*R/dpr;vec3 b1=bubbles(px+vec2(0.,t*3.),46.),b2=bubbles(px+90.,21.),b=b1.z>b2.z?b1:b2;float on=smoothstep(0.,.25,near*1.3-ns(px/60.))*step(.001,b.z);if(on>0.){vec3 z=ph(v-b.xy*.016)*.66;z+=pow(max(dot(normalize(b),normalize(vec3(.55,-.6,.6))),0.),26.);z-=.13*smoothstep(.55,.0,b.z);c=mix(c,z,on*.9);}}
 vec3 o=mix(c,a,below);float d=(v.y-f)*R.y/dpr;o*=1.-.34*exp(-max(d,0.)/11.)*below;o+=.20*exp(-pow((d+6.)/3.5,2.))*(1.-below);
 vec2 px2=v*R/dpr,sz=R/dpr,en=min(px2,sz-px2);float vg=min(en.x,en.y),al=en.x<en.y?px2.y:px2.x,G=asp<1.?7.:9.,B0=asp<1.?5.:12.,rw=(vg-B0)/G,k=floor(rw);
 if(rw<0.)o=vec3(0.);else if(k<3.){float rad=(.46-.13*k)*G;float dd=length(vec2(mod(al+k*G*.5,G)-G*.5,(fract(rw)-.5)*G));o*=smoothstep(rad-.6,rad+.6,dd);}
 gl_FragColor=vec4(clamp(o,0.,1.),1.);}`;
try{if(/[?&]flat/.test(location.search))throw 0;gl=cv.getContext('webgl',{antialias:false,alpha:false});if(!gl)throw 0;
 const mk=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},pg=gl.createProgram();
 gl.attachShader(pg,mk(gl.VERTEX_SHADER,VS));gl.attachShader(pg,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pg);gl.useProgram(pg);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const pl=gl.getAttribLocation(pg,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
 for(const n of['A','B','R','sa','sb','ca','cb','f','m','t','w','dpr'])U[n]=gl.getUniformLocation(pg,n);
 let D=1;draw=t=>{const a=tex[from]?from:0,b=tex[cur]?cur:0;if(!tex[a]||!tex[b])return;gl.viewport(0,0,cv.width,cv.height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex[a]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[b]);
  gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2fv(U.sa,size[a]);gl.uniform2fv(U.sb,size[b]);gl.uniform2fv(U.ca,FX[a]);gl.uniform2fv(U.cb,FX[b]);gl.uniform1f(U.f,f);gl.uniform1f(U.m,mix);gl.uniform1f(U.t,t);gl.uniform1f(U.w,wet);gl.uniform1f(U.dpr,D);gl.drawArrays(gl.TRIANGLES,0,3)};
 const load=i=>{const im=new Image;im.onload=()=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);tex[i]=x;size[i]=[im.naturalWidth,im.naturalHeight];if(i===0){draw(time);glass.classList.add('gl');load(1);load(2)}else if(calm)draw(0)};im.src=`assets/${SRC[i]}.webp`};
 const fit=()=>{D=Math.min(devicePixelRatio||1,1.75);cv.width=Math.round(glass.clientWidth*D);cv.height=Math.round(glass.clientHeight*D);draw(time)};fit();addEventListener('resize',fit);load(0);
 cv.addEventListener('webglcontextlost',()=>{glass.classList.remove('gl');cv.style.display='none';draw=()=>{};$$('.still').forEach(s=>s.src=`assets/${SRC[cur]}.webp`)})}catch(e){if(e)console.warn('window effect off',e);cv.style.display='none'}
put();say();let vis=true,last=0;new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(glass);
if(calm){wet=0;to(rest())}else{setTimeout(()=>{if(!touched)to(rest())},500);
 requestAnimationFrame(function loop(n){const dt=Math.min(.05,(n-last)/1000||.016);last=n;if(vis&&!document.hidden){time+=dt;if(d){f+=(target-f)*(1-Math.exp(-dt*22));vel=0}else{vel+=((target-f)*70-vel*13)*dt;f+=vel*dt}f=clamp(f,0,1);
  if(lift&&Math.abs(f-target)<.03){const l=lift;lift=null;swapTo(l.i);target=clamp(l.back,LO(),HI());say()}
  if(mix<1)mix=Math.min(1,mix+dt*2.2);const mv=Math.abs(target-f)>.004||d;wet+=((mv?1:0)-wet)*(1-Math.exp(-dt*(mv?9:.55)));put();draw(time)}requestAnimationFrame(loop)})}
window.__g={get f(){return f},get cur(){return cur},get target(){return target}};
// page
const mb=$('.menu-btn'),close=()=>{mb.setAttribute('aria-expanded','false');root.classList.remove('menu')};mb.addEventListener('click',()=>{const o=mb.getAttribute('aria-expanded')!=='true';mb.setAttribute('aria-expanded',o);root.classList.toggle('menu',o)});addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('menu')){close();mb.focus()}});$$('header nav a').forEach(a=>a.addEventListener('click',close));
$$('a[href="#"]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const ta=$('textarea');ta.addEventListener('input',()=>$('.count').textContent=ta.value.length+' / 400');$('form').addEventListener('submit',e=>{e.preventDefault();$('.note').textContent='This is a design preview. Please contact Shield and Shade at (910) 861-0946.'});
})();
