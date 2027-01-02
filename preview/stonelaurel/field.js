/* 17,000 cash machines. Each one has its own place, is drawn by itself and is switched on by itself.
   Test = one up close, Pilot = a cluster, Integrate = the whole field, seen low so the rows run into the distance. */
(()=>{
const N=17000,stage=document.getElementById('stage'),glass=document.getElementById('glass'),still=matchMedia('(prefers-reduced-motion:reduce)');let cv=document.getElementById('field');
const SP={w:1.56,h:2.34,foot:.19},CU=1.06,TALL=1.78,TOE=.24,AX=.95,AY=1.25,ST=.25,A=1.5;   // machine units: sprite, foot line, spacing, height, plinth below the foot line, aisles, stagger, depth
const st={t:0,tt:0,u:0,tu:0,v:null,glow:0,lens:0,mx:0,my:0,hx:null,hy:0},TOP=90,C=Math.cos;
let cols=170,rows=100,W=0,H=0,D=1,cap=3,hc=0,hr=0,org=[0,0],dirty=true,rank=new Float32Array(N),seq=new Uint32Array(N),dist=new Float32Array(N),slow=false,lag=0,imgs=[],draw=null,ready=false,raf=0,last=0,seen=true;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sm=x=>{x=clamp(x);return x*x*(3-2*x)};
const GX=c=>c+AX*Math.floor(c/10),GY=r=>r+AY*Math.floor(r/5),off=r=>r&1?ST:-ST;
const hash=i=>{let x=Math.imul(i^0x9e3779b9,0x85ebca6b);x^=x>>>13;x=Math.imul(x,0xc2b2ae35);return((x^x>>>16)>>>0)/4294967296};
function order(c,r){ org=[c,r];const d=new Float32Array(N),ix=new Uint32Array(N);
  for(let i=0;i<N;i++){const R=Math.floor(i/cols),x=GX(i%cols)+off(R)-GX(c)-off(r),y=(GY(R)-GY(r))*1.15;d[i]=Math.hypot(x,y)*(1+.1*(hash(i)-.5))+(hash(i+N)-.5)*.5;ix[i]=i} d[r*cols+c]=-1;
  ix.sort((a,b)=>d[a]-d[b]);for(let i=0;i<N;i++){rank[ix[i]]=i;dist[i]=Math.max(0,d[ix[i]])}seq=ix;draw&&draw.rank&&draw.rank();dirty=true }
function full(){const cw=W/(GX(cols-1)+1.6),px=cw/CU,end=TOP+H-px*(TOE+.05),top=TOP+TALL*px/(1+A)+2;return{cw,px,end,top,ch:(end-top)/GY(rows-1),left:cw*.8}}
function size(){ W=stage.clientWidth;H=stage.clientHeight;D=Math.min(devicePixelRatio||1,W<700?cap:2);cv.style.height=H+TOP+'px';cv.width=Math.round(W*D);cv.height=Math.round((H+TOP)*D);
  [cols,rows]=W/H>1.5?[170,100]:[100,170];hc=Math.round(cols*.05)*10+4;hr=Math.round(rows*.1)*5+2;order(hc,hr);draw&&draw.size&&draw.size();dirty=true;wake() }
function view(){ const g=full(),s0=H*.93/(TALL+TOE),t=st.t,s=s0*Math.pow(g.px/s0,t),e=sm(t*1.15),w=sm((t-.55)/.45),q=(s0-s)/(s0-g.px),cw=s*CU*mix(2.15,1,e),ch=s*mix(2.3,1.1,e)*Math.pow(g.ch/g.px/1.1,w);
  const x0=W/2,y0=TOP+H*.975-TOE*s0,x1=g.left+(GX(hc)+off(hr))*g.cw,y1=g.top+GY(hr)*g.ch,R=Math.min(W*.3,H*.36,250);
  return{s,cw,ch,x:mix(x0,x1,q)-(GX(hc)+off(hr))*cw,y:mix(y0,y1,q)-GY(hr)*ch,soft:t>.995?.5:14+50*Math.sin(Math.PI*clamp(t)),far:w,a:A*w,end:g.end,span:g.end-g.top,R:R*st.lens,big:W<700?40:clamp(H*.1,46,70)} }
// lean the floor back: rows further away come closer together and the machines on them get smaller
function lean(v,x,y){const n=(v.end-y)/v.span,d=1+v.a*n;return d<.4?null:[W/2+(x-W/2)/d,v.end-v.span*n*(1+v.a)/d,1/d]}
const spot=(v,c,r)=>lean(v,v.x+(GX(c)+off(r))*v.cw,v.y+GY(r)*v.ch);
const count=()=>Math.max(1,Math.min(N,Math.round(Math.pow(N,st.u)))),soft=n=>Math.max(1,n*.1);
const litOf=(i,n)=>clamp((n*(1+.1*clamp((n-1)/50))-rank[i])/soft(n))*(i===org[1]*cols+org[0]?st.glow:1);
const zoomIn=v=>{const d=1+v.a*clamp((v.end-v.span*.5-st.my)/v.span+.5,0,1);let n=(v.end-st.my)/v.span;n=n/((1+v.a)-v.a*n);return Math.max(1.5,v.big/(v.s/(1+v.a*clamp(n))))};
function gl2(){ const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return null;
  const e=gl.getExtension('WEBGL_debug_renderer_info');if(e&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(gl.getParameter(e.UNMASKED_RENDERER_WEBGL))))return null;
  const VS=`#version 300 es
  precision highp float; layout(location=0) in float rank; uniform vec4 V,P,Q; uniform vec3 C; uniform vec2 R; uniform ivec2 G,O; uniform float glow; uniform vec4 L; out vec2 uv; out float lit,hop;
  void main(){ int c=gl_InstanceID%G.x,r=gl_InstanceID/G.x; vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1)); float n=C.x;
    lit=clamp((n*(1.+.1*clamp((n-1.)/50.,0.,1.))-rank)/C.y,0.,1.); if(c==O.x&&r==O.y)lit*=glow; hop=sin(lit*3.14159)*C.z;
    vec2 p=V.xy+vec2(float(c)+${AX}*float(c/10)+((r&1)==1?${ST}:-${ST}),float(r)+${AY}*float(r/5))*V.zw; float k=(Q.y-p.y)/Q.z,d=1.+Q.x*k,s=P.x/d;
    gl_Position=vec4(2.,2.,0.,1.); if(d<.4)return; p=vec2(Q.w+(p.x-Q.w)/d,Q.y-Q.z*k*(1.+Q.x)/d);
    if(L.w>0.){ p=L.xy+(p-L.xy)*L.w; s*=L.w; if(abs(p.x-L.x)>L.z+s||p.y-L.y>L.z+2.*s||L.y-p.y>L.z+s)return; }
    float lift=mix(.16,1.5,P.z); float big=s*(1.+hop*.55*P.z); p.y-=L.w>0.?hop*s*lift:min(hop*s*lift,max(0.,p.y-big*1.8-P.w+7.)); s=big;
    vec2 a=p+vec2((q.x*.93+.07-.5)*${SP.w},-(q.y*.88+.08)*${SP.h}+${(SP.h*SP.foot).toFixed(4)})*s; uv=vec2(q.x*.93+.07,1.-(q.y*.88+.08)); gl_Position=vec4(a.x/R.x*2.-1.,1.-a.y/R.y*2.,0.,1.); }`;
  const FS=`#version 300 es
  precision highp float; precision mediump sampler2DArray; uniform sampler2DArray T; uniform vec4 P; uniform vec2 R; uniform vec4 L; uniform float dpr; in vec2 uv; in float lit,hop; out vec4 o;
  void main(){ vec2 f=vec2(gl_FragCoord.x/dpr,R.y-gl_FragCoord.y/dpr); if(L.w>0.&&distance(f,L.xy)>L.z)discard; vec2 w=fwidth(uv)*vec2(768.,1152.); float z=log2(max(w.x,w.y))-3.;
    if(lit<=0.)o=texture(T,vec3(uv,0.),-.6); else { vec4 b=texture(T,vec3(uv,1.),-.6); b.rgb=mix(b.rgb,b.a*vec3(.945,.318,.145),P.z*.42*smoothstep(1.,3.,z)); o=lit>=1.?b:mix(texture(T,vec3(uv,0.),-.6),b,lit); }
    o.rgb+=o.a*hop*P.z*vec3(.42,.34,.16); if(L.w<=0.)o*=smoothstep(P.w-3.,P.w+P.y,f.y+min(hop*200.,9.)*P.z); }`;
  const mk=(v,f)=>{const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)}gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));return pr};
  const pr=mk(VS,FS);gl.useProgram(pr);const u={};for(const n of['V','P','Q','C','R','G','O','glow','L','dpr'])u[n]=gl.getUniformLocation(pr,n);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,1,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(0,1);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,10,gl.RGBA8,768,1152,2);
  imgs.forEach((m,i)=>{const k=document.createElement('canvas');k.width=768;k.height=1152;k.getContext('2d').drawImage(m,0,0);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,768,1152,1,gl.RGBA,gl.UNSIGNED_BYTE,k)});gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,v);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=null;stage.classList.remove('on');glass.style.opacity=0});
  const run=()=>gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,N);
  return{rank(){gl.bufferData(gl.ARRAY_BUFFER,rank,gl.DYNAMIC_DRAW)},size(){gl.viewport(0,0,cv.width,cv.height)},
   frame(v,n){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform4f(u.V,v.x,v.y,v.cw,v.ch);gl.uniform4f(u.P,v.s,v.soft,v.far,TOP);gl.uniform4f(u.Q,v.a,v.end,v.span,W/2);gl.uniform3f(u.C,n,soft(n),still.matches?0:1);gl.uniform2f(u.R,W,H+TOP);gl.uniform2i(u.G,cols,rows);gl.uniform2i(u.O,org[0],org[1]);gl.uniform1f(u.glow,st.glow);gl.uniform1f(u.dpr,D);gl.uniform4f(u.L,0,0,0,0);run();
    if(v.R>4){gl.enable(gl.SCISSOR_TEST);const r=v.R,x=(st.mx-r)*D,y=(H+TOP-st.my-r)*D;gl.scissor(x,y,2*r*D,2*r*D);gl.uniform4f(u.L,st.mx,st.my,r,zoomIn(v));run();gl.disable(gl.SCISSOR_TEST)}}} }
// No graphics chip: draw the far field once, switched off and switched on, then animate only the wave front and the glass.
function flat(){ const x=cv.getContext('2d');if(!x)return null;slow=true;
  const chain=m=>{const a=[m];let w=768;while(w>8){w/=2;const k=document.createElement('canvas');k.width=w;k.height=w*1.5;const c=k.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(a[a.length-1],0,0,k.width,k.height);a.push(k)}return a};
  const hot=document.createElement('canvas');hot.width=192;hot.height=288;{const c=hot.getContext('2d');c.drawImage(imgs[1],0,0,192,288);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(255,226,140,.5)';c.fillRect(0,0,192,288)}
  const mip=imgs.map(chain),hm=[hot];for(let w=96;w>=12;w/=2){const k=document.createElement('canvas');k.width=w;k.height=w*1.5;k.getContext('2d').drawImage(hm[hm.length-1],0,0,w,w*1.5);hm.push(k)}
  const lv=(w,top)=>{let l=0;while(l<6&&top/2**(l+1)>w*D*.9)l++;return l};
  const rowsOf=(c2,v,n,L,a,b,force)=>{for(let r=a;r<b;r++){const p=lean(v,0,v.y+GY(r)*v.ch);if(!p)continue;let Y=p[1],k=p[2];const sx=v.cw*k*(L||1);let X0=W/2+(v.x+off(r)*v.cw-W/2)*k;if(L){X0=st.mx+(X0-st.mx)*L;Y=st.my+(Y-st.my)*L;k*=L}const w=v.s*SP.w*k,h=v.s*SP.h*k,lo=L?st.mx-v.R-w:-w,hi=L?st.mx+v.R+w:W+w;
    if(L?(Y-h>st.my+v.R||Y+h*.2<st.my-v.R):(Y-h>H+TOP||Y+h*.2<TOP))continue;const l=lv(w,768),y=Y-h*(1-SP.foot),A0=mip[0][l],A1=mip[1][l];
    for(let c=0;c<cols;c++){const X=X0+GX(c)*sx;if(X<lo)continue;if(X>hi)break;c2.drawImage((force==null?litOf(r*cols+c,n)>.5:force)?A1:A0,X-w/2,y,w,h)}}};
  let lay=null,job=0;const build=()=>{const id=++job;lay=null;const t=st.t;st.t=1;const v=view();st.t=t;const cs=[0,1].map(()=>{const k=document.createElement('canvas');k.width=cv.width;k.height=cv.height;const c=k.getContext('2d');c.setTransform(D,0,0,D,0,0);return c});let r=0;
    const go=()=>{if(id!==job)return;const b=Math.min(rows,r+8);cs.forEach((c,f)=>rowsOf(c,v,0,0,r,b,f));r=b;if(r<rows)setTimeout(go,8);else{lay=cs.map(c=>c.canvas);dirty=true;wake()}};setTimeout(go,30)};
  const ring=(v,n)=>{const q=dist[Math.max(0,Math.min(N-1,Math.floor(n-soft(n)*.5)))],X=GX(org[0])+off(org[1]),Y=GY(org[1]);x.beginPath();for(let i=0;i<=72;i++){const a=i/72*Math.PI*2;let y=v.y+(Y+q*Math.sin(a)/1.15)*v.ch;y=Math.min(y,v.end+v.span*.3);const p=lean(v,v.x+(X+q*C(a))*v.cw,y);if(p)x.lineTo(p[0],p[1]-v.s*p[2]*.5)}x.closePath()};
  return{size(){build()},frame(v,n){x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H+TOP);x.imageSmoothingQuality='low';
   if(lay&&st.t>.9995){const put=k=>x.drawImage(k,0,0,W,H+TOP);if(n>=N)put(lay[1]);else{put(lay[0]);x.save();ring(v,n);x.clip();put(lay[1]);x.restore();
      const b=soft(n),a=Math.max(0,Math.floor(n-b)),z=Math.min(N,Math.ceil(n)),sp=Math.max(1,Math.ceil((z-a)/320)),q=[];for(let i=a;i<z;i+=sp)q.push(seq[i]);q.sort((e,f)=>e-f);
      for(const i of q){const g=spot(v,i%cols,Math.floor(i/cols));if(!g)continue;const o=Math.sin(Math.PI*clamp((n-rank[i])/b)),k=v.s*g[2]*(1+o*.55),w=SP.w*k,h=SP.h*k;x.drawImage(hm[Math.min(4,Math.max(0,lv(w,192)))],g[0]-w/2,g[1]-Math.min(o*v.s*g[2]*1.5,Math.max(0,g[1]-k*1.8-TOP+7))-h*(1-SP.foot),w,h)}}}
   else{rowsOf(x,v,n,0,0,rows);{x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,TOP-3,0,TOP+v.soft);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,W,H+TOP);x.globalCompositeOperation='source-over'}}
   if(v.R>4){x.save();x.beginPath();x.arc(st.mx,st.my,v.R,0,7);x.clip();x.clearRect(st.mx-v.R,st.my-v.R,2*v.R,2*v.R);rowsOf(x,v,n,zoomIn(v),0,rows);x.restore()}}} }
const ease=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
function step(now){ raf=0;const gap=now-last,dt=Math.min(.05,gap/1000||.016);last=now;if(!slow&&draw){lag=gap>34&&gap<400?lag+1:Math.max(0,lag-.5);if(lag>10){plain();draw&&size()}}let move=false;
  if(st.v){const a=st.v;a.p=Math.min(1,a.p+dt/a.d);st.t=mix(a.t0,a.t1,ease(a.p/a.zd));const c=clamp((a.p-a.cs)/(1-a.cs));st.u=mix(a.u0,a.u1,c*(2-c));if(a.p>=1)st.v=null;move=true}
  else for(const[k,g]of[['t','tt'],['u','tu']]){const d=st[g]-st[k];if(Math.abs(d)>.0004){st[k]+=d*(1-Math.exp(-dt*11));move=true}else if(d){st[k]=st[g];move=true}}
  if(st.gt&&st.glow<1){st.glow=Math.min(1,st.glow+dt/.55);move=true}
  {const v=view(),h=spot(v,hc,hr)||[W/2,H/2,1],on=st.t>.985&&!(st.v&&st.v.p<.97)?1:0,r=Math.min(W*.3,H*.36,250),hold=st.hx==null,tx=hold?h[0]:clamp(st.hx,r*.4,W-r*.4),ty=hold?TOP+H*.52:clamp(st.hy,TOP+r*.55,TOP+H-r*.55),k=still.matches?1:1-Math.exp(-dt*(hold?4:16));
   if(st.lens<.02){st.mx=tx;st.my=ty}if(Math.abs(tx-st.mx)+Math.abs(ty-st.my)>.3){st.mx+=(tx-st.mx)*k;st.my+=(ty-st.my)*k;move=true}if(Math.abs(on-st.lens)>.004){st.lens=still.matches?on:st.lens+(on-st.lens)*(1-Math.exp(-dt*(on?7:16)));move=true}else if(st.lens!==on){st.lens=on;move=true}}
  if(draw&&(move||dirty)){dirty=false;const v=view();draw.frame(v,count());glass.style.cssText=`width:${2*v.R}px;height:${2*v.R}px;transform:translate(${st.mx-v.R}px,${st.my-TOP-v.R}px);opacity:${v.R>4?1:0}`;F.onframe&&F.onframe(st.u,count())}
  if(move&&seen)wake() }
function wake(){if(!raf&&ready){if(performance.now()-last>100)last=performance.now();raf=requestAnimationFrame(step)}}
const F=window.FIELD={N,st,onframe:null,zoomFor:u=>Math.pow(u,.82),
  set(u,jump){st.v=null;st.tu=u;st.tt=F.zoomFor(u);st.gt=1;if(u>0)st.glow=1;if(jump||still.matches){st.u=u;st.t=st.tt;st.glow=1;dirty=true}wake()},
  go(u){if(still.matches)return F.set(u,1);const up=u>st.u,big=Math.abs(u-st.u);st.gt=1;st.v={p:0,d:up?mix(2.2,5.4,big):1.8,t0:st.t,t1:F.zoomFor(u),u0:st.u,u1:u,zd:up?(slow&&u>.9?.42:.55):1,cs:up?(slow&&u>.9?.42:.36):0};st.tu=u;st.tt=F.zoomFor(u);if(st.u>0)st.glow=1;wake()},
  look(x,y){if(x==null)st.hx=null;else{st.hx=x;st.hy=y+TOP}wake()},
  from(px,py){const v=view();let b=1e9,c=0,r=0;for(let i=0;i<N;i++){const q=spot(v,i%cols,Math.floor(i/cols)),d=Math.hypot(q[0]-px,q[1]-v.s*q[2]-py-TOP);if(d<b){b=d;c=i%cols;r=Math.floor(i/cols)}}order(c,r);st.glow=1;st.v={p:0,d:still.matches?.01:3.4,t0:st.t,t1:1,u0:.2,u1:1,zd:1,cs:0};st.tu=1;st.tt=1;wake()}};
function plain(){const k=cv.cloneNode();cv.replaceWith(k);cv=k;cap=1.5;draw=flat()}
function begin(){ try{draw=new URLSearchParams(location.search).has('flat')?null:gl2()}catch(e){console.warn(e);draw=null}
  if(!draw)plain();if(!draw)return;ready=true;stage.classList.add('on');document.getElementById('drive').hidden=false;size();
  new ResizeObserver(()=>{if(stage.clientWidth!==W||stage.clientHeight!==H){size();step(performance.now())}}).observe(stage);
  new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake()}).observe(stage);if(still.matches)F.set(0,1);else setTimeout(()=>{st.gt=1;wake()},700) }
Promise.all(['off','on'].map(n=>{const m=new Image();m.src='assets/atm-'+n+'.webp';return m.decode().then(()=>m)})).then(a=>{imgs=a;begin()},()=>{});
})();
