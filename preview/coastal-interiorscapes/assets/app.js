(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* menus look and feel like the real ones, but preview links go nowhere */
$$('[data-dead]').forEach(a=>{a.setAttribute('role','link');a.tabIndex=0});
const burger=$('.burger'),menu=$('#menu');
const setMenu=o=>{burger.setAttribute('aria-expanded',o);menu.classList.toggle('open',o)};
burger.onclick=()=>setMenu(burger.getAttribute('aria-expanded')!=='true');
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);burger.focus()}});
$$('#menu a[href]').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

/* ---------- plant the wall ----------
   The wall is a grid of clumps. Each clump has a birth time and grows a piece
   of the photo in place, so a finished wall is simply the photo. */
const wall=$('#wall'),cv=$('#gl'),hint=$('#hint'),clear=$('#clear');
const FS=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform vec2 R;uniform float C,T,hasA,aA,aB;uniform sampler2D A,B,GA,GB;uniform vec4 H,P;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec2 cover(vec2 p,float a){float w=R.x/R.y;vec2 u=p/R-.5;if(w>a)u.y*=a/w;else u.x*=w/a;return u+.5;}
vec4 layer(vec4 under,sampler2D X,sampler2D G,float asp,vec2 px){
 vec2 g=px/C,fl=floor(g),side=step(.5,fract(g))*2.-1.;ivec2 sz=textureSize(G,0);
 float best=-1.,shade=0.,fill=1.;vec3 col=vec3(0);
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
  vec2 id=fl+vec2(i,j);float t0=texelFetch(G,clamp(ivec2(id),ivec2(0),sz-1),0).r;
  bool near=(i==0||i==int(side.x))&&(j==0||j==int(side.y));
  if(t0<0.||T<t0){if(near)fill=0.;continue;}
  float a=T-t0,k=min(a/.85,1.),s=1.-pow(1.-k,3.)+.09*sin(k*3.14159)*k;
  if(near)fill=min(fill,smoothstep(.5,1.5,a));
  float r1=h(id+3.7),r2=h(id+11.3),z=h(id+27.1);
  vec2 ce=id+.5+(vec2(r1,r2)-.5)*.36,d=g-ce;
  float rot=(1.-k)*(1.-k)*(r1-.5)*2.6;d=mat2(cos(rot),-sin(rot),sin(rot),cos(rot))*d;
  vec2 q=d/max(s,.05);float len=length(q);
  float leaf=.5+.5*sin(atan(q.y,q.x)*(5.+floor(r2*4.))+r1*20.),rad=.92+.26*leaf;
  if(len<1.28){
   vec3 tx=textureLod(X,cover((ce+q)*C,asp),0.).rgb;
   float m=len/rad+(.34-dot(tx,vec3(.3,.59,.11)))*.62*smoothstep(.45,1.,len);
   if(m<1.&&z>best){best=z;col=tx*(1.+.35*(1.-k)*(1.-k));}
  }
  float sd=length((g-vec2(.1,.2)-ce)/max(s,.05))/rad;
  shade=max(shade,(1.-smoothstep(.72,1.18,sd))*min(1.,k*2.));
 }
 if(best>=0.)return vec4(col,1.);
 vec3 bare=under.rgb*(1.-.62*shade);
 return mix(vec4(bare,under.a),vec4(textureLod(X,cover(px,asp),0.).rgb,1.),fill);
}
void main(){
 vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),u=px/R;
 vec2 dp=px-P.xy;float d=length(dp);px+=dp/(d+.01)*P.z*sin(T*11.-d*.05)*exp(-d*d/(26000.*P.w));
 vec3 w=vec3(.043,.227,.251);
 float lamp=0.;for(int i=0;i<5;i++){vec2 q=u-vec2(.1+.2*float(i),-.1);q.x*=R.x/R.y;lamp+=exp(-q.x*q.x*9./(.35+u.y))*exp(-u.y*1.7);}
 w*=(.82+lamp*.62)*(.96+.05*n(px*.9)+.03*n(px*vec2(.25,.06)));
 vec4 c=vec4(w,0.);
 if(hasA>.5)c=layer(c,A,GA,aA,px);
 c=layer(c,B,GB,aB,px);
 vec2 e=(px-H.xy)/H.zw;                       /* dim the leaves behind the letters */
 c.rgb*=1.-.62*exp(-pow(dot(e,e),1.5))*c.a;
 c.rgb*=.8+.2*smoothstep(0.,.16,u.y);
 o=vec4(c.rgb,1.);
}`;
const G=(()=>{
 const gl=cv.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});if(!gl)return null;
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(x));return null}return x};
 const pr=gl.createProgram(),v=sh(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'),f=sh(gl.FRAGMENT_SHADER,FS);
 if(!v||!f)return null;gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
 const u={};['R','C','T','A','B','GA','GB','hasA','aA','aB','H','P'].forEach(k=>u[k]=gl.getUniformLocation(pr,k));
 ['A','B','GA','GB'].forEach((k,i)=>gl.uniform1i(u[k],i));
 let W=0,H=0,dpr=1,cell=64,gw=1,gh=1,born=null,bornA=null,A=null,B=null,raf=0,last=0,dirty=true,job=0;
 const cache={},grid=[gl.createTexture(),gl.createTexture()],start=performance.now(),now=()=>(performance.now()-start)/1e3,ptr={x:0,y:0,s:0},h1=$('#h1');
 const par=(k,v)=>gl.texParameteri(gl.TEXTURE_2D,k,v),clampTex=()=>{par(gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);par(gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)};
 const upload=(i,d)=>{gl.activeTexture(gl.TEXTURE2+i);gl.bindTexture(gl.TEXTURE_2D,grid[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.R32F,gw,gh,0,gl.RED,gl.FLOAT,d);par(gl.TEXTURE_MIN_FILTER,gl.NEAREST);par(gl.TEXTURE_MAG_FILTER,gl.NEAREST);clampTex()};
 const load=n=>cache[n]||(cache[n]=(async()=>{const i=new Image;i.src='assets/wall-'+n+'.webp';await i.decode();
  /* match the photo to the canvas once, so it stays crisp without shimmer */
  const s=Math.min(1,Math.max(cv.width/i.naturalWidth,cv.height/i.naturalHeight)*1.02),c=document.createElement('canvas');c.width=i.naturalWidth*s;c.height=i.naturalHeight*s;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);
  const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);par(gl.TEXTURE_MIN_FILTER,gl.LINEAR);par(gl.TEXTURE_MAG_FILTER,gl.LINEAR);clampTex();return{t,a:i.naturalWidth/i.naturalHeight}})());
 const full=()=>{let n=0;for(const b of born)if(b>=0)n++;return n/born.length};
 const bind=(i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)};
 const draw=()=>{raf=0;const T=now();if(dirty){upload(1,born);upload(0,bornA||born);dirty=false}
  bind(0,(A||B||{t:null}).t);bind(1,(B||{t:null}).t);bind(2,grid[0]);bind(3,grid[1]);
  gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(u.R,cv.width,cv.height);gl.uniform1f(u.C,cell*dpr);gl.uniform1f(u.T,T);
  gl.uniform1f(u.hasA,bornA?1:0);gl.uniform1f(u.aA,A?A.a:1);gl.uniform1f(u.aB,B?B.a:1);
  gl.uniform4f(u.H,(h1.offsetLeft+h1.offsetWidth*.46)*dpr,(h1.offsetTop+h1.offsetHeight*.5)*dpr,h1.offsetWidth*.72*dpr,h1.offsetHeight*.74*dpr);
  gl.uniform4f(u.P,ptr.x*dpr,ptr.y*dpr,calm?0:ptr.s*3.2*dpr,dpr*dpr);ptr.s*=.93;if(ptr.s<.02)ptr.s=0;
  gl.drawArrays(gl.TRIANGLES,0,3);
  if(bornA&&T>last+2&&full()===1){bornA=A=null;dirty=true}
  if(T<last+2.1||ptr.s||dirty)kick()};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(draw)};
 const set=(i,t)=>{if(born[i]<0||born[i]>t){born[i]=t;last=Math.max(last,t);dirty=true}};
 const each=fn=>{for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)fn(x,y,y*gw+x)};
 const api={full,kick,
  size(){const w=wall.clientWidth,h=wall.clientHeight;if(w===W&&h===H)return;const was=born?full():-1,sameW=w===W;W=w;H=h;
   dpr=Math.min(devicePixelRatio||1,W<760?2:1.5);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cell=W<760?40:64;
   const old=born,ow=gw,oh=gh;gw=Math.ceil(W/cell);gh=Math.ceil(H/cell);born=new Float32Array(gw*gh).fill(-1);bornA=A=null;
   if(was>=0){if(was>.95)born.fill(0);else each((x,y,i)=>{born[i]=old[Math.min(oh-1,Math.floor(y*oh/gh))*ow+Math.min(ow-1,Math.floor(x*ow/gw))]})}
   dirty=true;kick()},
  /* first planting climbs in from the right and leaves bare wall to finish */
  intro(){const T=now();each((x,y,i)=>{const nx=(x+.5)/gw,ny=(y+.5)/gh,edge=.52+.09*Math.sin(ny*9)+.05*Math.sin(ny*23+1);if(calm||nx>edge||ny>.86+.07*Math.sin(nx*14))set(i,calm?0:T+.25+(1-ny)*1.4+Math.abs(nx-.82)*1.1+Math.random()*.25)});kick()},
  brush(x,y){const r=1.6,T=now(),cx=x/cell,cy=y/cell;let got=0;for(let j=Math.max(0,Math.floor(cy-r));j<=Math.min(gh-1,cy+r);j++)for(let i=Math.max(0,Math.floor(cx-r));i<=Math.min(gw-1,cx+r);i++){const d=Math.hypot(i+.5-cx,j+.5-cy);if(d>r)continue;if(born[j*gw+i]<0)got++;set(j*gw+i,calm?0:T+d*.07)}
   ptr.x=x;ptr.y=y;ptr.s=Math.min(1,ptr.s+.25);kick();return got},
  all(x=W*.5,y=H){const T=now();each((i,j,k)=>set(k,calm?0:T+Math.hypot((i+.5)*cell-x,(j+.5)*cell-y)/900+Math.random()*.12));kick()},
  wipe(){born.fill(-1);bornA=A=null;last=now();dirty=true;kick()},
  async use(n,x,y){const j=++job,o=await load(n);if(j!==job)return false;if(o===B){api.all(x,y);return true}
   if(B){if(!calm&&(!bornA||full()>.5)){bornA=born;A=B}born=new Float32Array(gw*gh).fill(-1);dirty=true}B=o;if(x!=null)api.all(x,y);return true},
  preload(){load('foliage').then(()=>load('moss')).catch(()=>{})}};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();wall.classList.add('nogl')});
 return api})();

const sw=$$('.sw button'),press=b=>sw.forEach(x=>x.setAttribute('aria-pressed',x===b));
if(!G){wall.classList.add('nogl');clear.hidden=true;sw.forEach(b=>b.onclick=()=>{press(b);$('.fb').src='assets/wall-'+b.dataset.w+'.webp'})}
else{
 let lastP=null,count=0;const label=()=>{clear.textContent=G.full()===1?'Clear the wall':'Plant it all'},hush=()=>hint.classList.add('off');
 if(calm)hush();
 G.size();G.use('flowering').then(()=>{G.intro();label()}).catch(()=>wall.classList.add('nogl'));
 new ResizeObserver(()=>G.size()).observe(wall);document.fonts.ready.then(G.kick);
 addEventListener('load',()=>setTimeout(G.preload,1800),{once:true});
 const paint=e=>{const r=wall.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(lastP){const[a,b]=lastP,n=Math.min(14,Math.floor(Math.hypot(x-a,y-b)/30));for(let i=1;i<n;i++)count+=G.brush(a+(x-a)*i/n,b+(y-b)*i/n)}
  count+=G.brush(x,y);lastP=[x,y];if(count>12)hush();const f=G.full();if(f>.94&&f<1)G.all(x,y);label()};
 wall.addEventListener('pointermove',paint);wall.addEventListener('pointerdown',e=>{lastP=null;paint(e)});
 for(const k of['pointerleave','pointerup','pointercancel'])wall.addEventListener(k,()=>lastP=null);
 clear.onclick=()=>{if(G.full()===1){G.wipe();count=0;if(!calm)hint.classList.remove('off')}else{G.all();hush()}label()};
 sw.forEach(b=>b.onclick=async()=>{const a=b.getBoundingClientRect(),w=wall.getBoundingClientRect();press(b);hush();try{await G.use(b.dataset.w,a.left+a.width/2-w.left,w.height)}catch(e){}label()});
}

/* photo settles into its frame */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.25});
$$('.care-p').forEach(x=>io.observe(x));

/* four photos that open */
const ps=$$('#panels button'),open=b=>ps.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
ps.forEach(b=>{b.onclick=()=>open(b);b.onfocus=()=>b.matches(':focus-visible')&&open(b);b.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&open(b))});

/* planter wheel */
(()=>{const w=$('#wheel'),im=$$('#rim img'),N=im.length,name=$('#cname');
 let a=0,to=0,raf=0,drag=null,idx=-1,rad=0,deg=31;const unit=()=>rad*deg*Math.PI/180;
 const draw=()=>{im.forEach((m,i)=>{let k=i-a;k=((k+N/2)%N+N)%N-N/2;const t=k*deg*Math.PI/180,far=Math.abs(k);
   m.style.transform=`translate(${Math.sin(t)*rad}px,${-Math.cos(t)*rad}px) rotate(${k*deg*.6}deg) scale(${1-Math.min(1,far)*.3})`;m.style.zIndex=10-Math.round(far*2);m.style.visibility=far>2.45?'hidden':'visible'});
  const n=((Math.round(a)%N)+N)%N;if(n!==idx){idx=n;name.textContent=im[n].dataset.n;w.setAttribute('aria-valuenow',n+1);w.setAttribute('aria-valuetext',im[n].dataset.n)}};
 const tick=()=>{raf=0;const d=to-a;if(Math.abs(d)<.001){a=to;draw();return}a+=d*.13;draw();raf=requestAnimationFrame(tick)};
 const go=t=>{to=t;if(calm){a=to;draw()}else if(!raf)raf=requestAnimationFrame(tick)};
 $('#prev').onclick=()=>go(Math.round(to)-1);$('#next').onclick=()=>go(Math.round(to)+1);
 w.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();go(Math.round(to)+k)}});
 w.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,a,v:0,lx:e.clientX,lt:e.timeStamp};try{w.setPointerCapture(e.pointerId)}catch(_){}cancelAnimationFrame(raf);raf=0});
 w.addEventListener('pointermove',e=>{if(!drag)return;const dt=Math.max(1,e.timeStamp-drag.lt);drag.v=.7*drag.v+.3*(e.clientX-drag.lx)/dt;drag.lx=e.clientX;drag.lt=e.timeStamp;a=to=drag.a-(e.clientX-drag.x)/unit();draw()});
 const end=e=>{if(!drag)return;const g=drag;drag=null;if(Math.abs(e.clientX-g.x)<6&&e.type==='pointerup'){const r=w.getBoundingClientRect();go(Math.round(g.a)+Math.round((e.clientX-r.left-r.width/2)/unit()))}else go(Math.round(a-g.v*190/unit()))};
 w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end);
 new ResizeObserver(()=>{rad=$('#rim').offsetTop-im[0].offsetWidth/2;deg=innerWidth<=760?28.5:31;draw()}).observe(w)})();

$('#f').addEventListener('submit',e=>{e.preventDefault();const d=$('#done');d.hidden=false;d.focus()});
})();
