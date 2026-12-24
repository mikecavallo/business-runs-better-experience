(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)');
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

/* ---------- the prints: whole photographs, hung near to far ---------- */
/* desktop: centre x, top, height as shares of the set. phone: the same, as shares of the room under the text */
const C=[
 {k:'18',ft:3 ,say:'Two kittens',            w:[.860,.585,.355], m:[.250,.68,.31]},
 {k:'61',ft:6 ,say:'Washboard player',       w:[.702,.135,.80],m:[.655,.19,.79]},
 {k:'31',ft:10,say:'Couple under the pier',  w:[.455,.51,.45], m:[.165,.30,.36]},
 {k:'12',ft:15,say:'Bee on a cosmos flower', w:[.914,.17,.225], m:[.860,.00,.17]},
 {k:'26',ft:30,say:'Pier at dusk',           w:[.489,.17,.17],m:[.612,.012,.15]}
];
const hero=$('.hero'),set=$('#set'),gc=$('#gl'),ring=$('#ring'),lens=$('#lens'),af=$('#af');
const imgs=C.map(c=>set.querySelector(`[data-k="${c.k}"]`)),PAD=.13,EDGE=.03;
let W,H,small,S=[],top0=0;
const TILT=[-.022,.011,.026,-.018,.021];
const sway=C.map((c,i)=>({a:0,av:[.5,-.34,.6,-.7,.8][i]*.12,y:0,yv:[-.5,.5,.8,-.9,.9][i]*.5}));
function place(){W=set.clientWidth;H=set.clientHeight;small=innerWidth<=820;const full=Math.min(W,1560),off=(W-full)/2+Math.min(90,(W-full)/4),t0=small?$('.pitch p').getBoundingClientRect().bottom-set.getBoundingClientRect().top+10:0,R=H-t0;
 top0=small?t0-6:70;const fit=small?Math.min(1,W*.70/(.79*.79*R)):Math.min(1,full/H/2);
 S=C.map((c,i)=>{const p=small?c.m:c.w,im=imgs[i],h=p[2]*R*fit,b=h*EDGE,w=(h-2*b)*im.naturalWidth/im.naturalHeight+2*b;return{x:off+p[0]*full-w/2,y:t0+p[1]*R+(small?0:p[2]*R*(1-fit)*.5),w,h}});
 /* keep the far pier clear of the text beside it, and the couple clear of the headline above */
 const T=$(small?'.pitch .btn':'h1').getBoundingClientRect(),B=set.getBoundingClientRect();S[4].x=Math.max(S[4].x,T.right-B.left+(small?8:18));if(!small&&S[2].x<T.right-B.left)S[2].y=Math.max(S[2].y,Math.min(T.bottom-B.top+12,H-S[2].h-10))}

/* focus position u: 0..4 along the stops */
let u=1,v=0,goal=null,drag=null,raf=0,last=0,px=0,py=0,tx=0,ty=0,open=0,seenHero=true;
const dist=x=>{const i=clamp(Math.floor(x),0,3),t=x-i;return 1/lerp(1/C[i].ft,1/C[i+1].ft,t)};
/* lens blur radius as a share of the print's own height */
const coc=i=>Math.min(small?17:30,Math.abs(1/C[i].ft-1/dist(clamp(u,0,4)))*H*.17)*open/S[i].h;

/* ---------- WebGL. The blur is worked out once per print, at five strengths; drawing only blends two of them ---------- */
let gl,P1,P2,L1,L2,tex=[];const R0=.006,NL=6;
const VS=`#version 300 es
in vec2 p;uniform vec2 V,o,z,l0;uniform vec2 r;out vec2 uv;
void main(){uv=p;vec2 l=l0+p*z;float w=1.-l.x*sin(r.y)/1500.;vec2 q=vec2(l.x*cos(r.y),l.y);
 q=vec2(q.x*cos(r.x)-q.y*sin(r.x),q.x*sin(r.x)+q.y*cos(r.x))/w+o;gl_Position=vec4((q/V*vec2(2,-2)+vec2(-1,1))*w,0,w);}`;
function initGL(){
 gl=gc.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!gl)return false;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},mk=(v,f,n)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);const L={};for(const k of n)L[k]=gl.getUniformLocation(p,k);return[p,L]};
 [P1,L1]=mk(`#version 300 es
in vec2 p;out vec2 uv;void main(){uv=p;gl_Position=vec4(p*2.-1.,0,1);}`,`#version 300 es
precision highp float;in vec2 uv;uniform sampler2D t;uniform vec2 c;uniform float l;out vec4 o;
void main(){vec4 s=vec4(0);for(int i=0;i<40;i++){float f=float(i)+.5,a=f*2.39996;s+=textureLod(t,uv+vec2(cos(a),sin(a))*sqrt(f/40.)*c,l);}o=s/40.;}`,['t','c','l']);
 [P2,L2]=mk(VS,`#version 300 es
precision mediump float;in vec2 uv;uniform sampler2D a,b;uniform float m,s,g;uniform int k;out vec4 o;
void main(){if(k==2){float e=1.-abs(uv.x*2.-1.);o=vec4(.06,.06,.06,1)*e*smoothstep(0.,.7,uv.y)*s;return;}
 if(k==1){o=vec4(.29,.2,0,1)*texture(b,uv).a*s;return;}
 o=mix(texture(a,uv),texture(b,uv),m);float d=(uv.x+uv.y*.35-.68-g*5.);o.rgb+=o.a*min(.13,abs(g)*1.6)*exp(-d*d*26.);}`,['V','o','z','l0','r','a','b','m','s','g','k']);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return true}
const bind=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,q]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,q);return t};
/* paper, photograph (uncut) and clip, drawn once */
function paper(im){const ih=im.naturalHeight,h=ih/(1-2*EDGE),b=h*EDGE,w=im.naturalWidth+2*b,p=h*PAD,c=document.createElement('canvas');c.width=Math.round(w+2*p);c.height=Math.round(h+2*p);const g=c.getContext('2d');
 g.fillStyle='#c4c4c8';g.fillRect(p,p,w,h);g.fillStyle='#fdfdfc';g.fillRect(p,p,w-h*.0022,h-h*.0032);g.drawImage(im,p+b,p+b);
 const s=h*.0105*(im.naturalWidth>ih?1.6:1),x=p+w/2,y=p;g.lineJoin='round';g.strokeStyle='#8d9095';g.lineWidth=s*.42;g.beginPath();g.arc(x,y-s*2.3,s*1.05,0,7);g.stroke();
 g.fillStyle='#17171a';g.beginPath();g.moveTo(x-s*2,y-s*1.5);g.lineTo(x+s*2,y-s*1.5);g.lineTo(x+s*3.3,y+s*2);g.lineTo(x-s*3.3,y+s*2);g.closePath();g.fill();g.fillStyle='#ffffff2e';g.fillRect(x-s*2.1,y-s*1.4,s*4.2,s*.5);return c}
function bake(i){const c=paper(imgs[i]),h=c.height/(1+2*PAD),T=[bind()];gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 const f=gl.createFramebuffer();gl.useProgram(P1);gl.uniform1i(L1.t,0);gl.disable(gl.BLEND);
 for(let n=1;n<NL;n++){const r=R0*2**(n-1),th=Math.min(c.height,[0,680,512,384,320,288][n]),tw=Math.round(th*c.width/c.height),t=bind();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,tw,th,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  gl.viewport(0,0,tw,th);gl.bindTexture(gl.TEXTURE_2D,T[0]);gl.uniform2f(L1.c,r*h/c.width,r*h/c.height);gl.uniform1f(L1.l,Math.max(0,Math.log2(r*h*.5)));gl.drawArrays(gl.TRIANGLE_STRIP,0,4);T.push(t)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);tex[i]=T}

let dpr=1,cap=9,full=1;
const sharp=d=>{if(dpr===d&&gc.width===Math.floor(W*d))return;dpr=d;gc.width=W*d;gc.height=H*d};
function drawSet(){if(!gl||tex.length<5)return;gl.viewport(0,0,gc.width,gc.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.useProgram(P2);
 gl.uniform2f(L2.V,W,H);gl.uniform1i(L2.a,0);gl.uniform1i(L2.b,1);
 const pose=(i,dx,dy)=>{const s=S[i],q=sway[i],n=(1/C[i].ft-.08)*70,len=s.h*.9;gl.uniform2f(L2.o,s.x+s.w/2+px*n-Math.sin(q.a)*len+dx,s.y-s.h*.03+py*n*.3+dy);gl.uniform2f(L2.r,q.a+TILT[i],q.y)};
 const put=(i,k)=>{const s=S[i],e=s.h*PAD;gl.uniform2f(L2.z,s.w+2*e,s.h+2*e);gl.uniform2f(L2.l0,-s.w/2-e,-e+s.h*.03);gl.uniform1i(L2.k,k);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
 for(let i=4;i>=0;i--){const c=coc(i),x=c<R0?c/R0:Math.min(NL-1.001,1+Math.log2(c/R0)),n=Math.floor(x),T=tex[i],d=S[i].h;
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,T[4]);gl.uniform1f(L2.s,.34);pose(i,d*.035,d*.055);put(i,1);
  pose(i,0,0);const cw=1.6+2*c*d,cl=clamp(S[i].y-top0,6,small?40:110);gl.uniform2f(L2.z,cw*2,cl);gl.uniform2f(L2.l0,-cw,-cl);gl.uniform1f(L2.s,Math.min(1,1.6/cw));gl.uniform1i(L2.k,2);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,T[n+1]);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T[n]);gl.uniform1f(L2.m,x-n);gl.uniform1f(L2.g,sway[i].y);put(i,0)}}

/* ---------- the ring, drawn as a turning cylinder ---------- */
const rx=ring.getContext('2d'),STEP=.34;let RW,RH;
function drawRing(){const R=RW/2*1.04,cx=RW/2,g=rx,top=RH*.4;g.setTransform(dpr2,0,0,dpr2,0,0);
 let L=g.createLinearGradient(0,0,RW,0);L.addColorStop(0,'#000');L.addColorStop(.28,'#2b2b2d');L.addColorStop(.5,'#3a3a3d');L.addColorStop(.72,'#232325');L.addColorStop(1,'#000');
 g.fillStyle=L;g.fillRect(0,0,RW,RH);
 const rot=-u*STEP,n=small?.052:.03;
 for(let a=Math.ceil((-1.57-rot)/n)*n+rot;a<1.57;a+=n){const c=Math.cos(a),x=cx+Math.sin(a)*R,w=n*R*c;if(w<.4)continue;
  g.fillStyle=`rgba(0,0,0,${.85*c+.1})`;g.fillRect(x-w*.24,top,w*.48,RH);g.fillStyle=`rgba(255,255,255,${.17*c})`;g.fillRect(x+w*.24,top,Math.max(.5,w*.12),RH)}
 g.fillStyle='#0009';g.fillRect(0,top-1,RW,3);g.fillStyle='#ffffff1c';g.fillRect(0,top+2,RW,1);g.fillStyle='#ffffff30';g.fillRect(0,0,RW,1);
 g.textAlign='center';g.textBaseline='middle';
 const fs=small?21:25;
 for(let i=-8;i<=48;i++){const a=(i/10-0)*STEP+rot;if(i<0||i>40||Math.abs(a)>1.5)continue;const c=Math.cos(a),x=cx+Math.sin(a)*R,big=i%10==0;
  g.fillStyle=`rgba(255,255,255,${(big?1:.45)*c})`;if(!big){g.fillRect(x-.75*c,top-13,1.5*c,7);continue}
  g.fillRect(x-1.25*c,top-15,2.5*c,10);
  g.save();g.translate(x,top*.38);g.scale(c,1);g.font=`600 ${fs}px Familjen,Arial`;const near=Math.abs(u-i/10)<.12;g.fillStyle=near?'#f7c51e':`rgba(255,255,255,${.35+.65*c})`;g.fillText(C[i/10].ft+' ft',0,0);g.restore()}
 g.fillStyle='#f7c51e';g.beginPath();g.moveTo(cx-9,0);g.lineTo(cx+9,0);g.lineTo(cx,10);g.fill()}
let dpr2=1;
function size(){place();full=Math.min(devicePixelRatio||1,small?2:1.5);sharp(full);dpr2=Math.min(devicePixelRatio||1,2);RW=ring.clientWidth;RH=ring.clientHeight;ring.width=RW*dpr2;ring.height=RH*dpr2}

/* prints swing a little and come to rest; then nothing is drawn until something changes */
function swing(dt){let b=false;for(const q of sway){q.av+=(-9*q.a-1.5*q.av)*dt;q.a+=q.av*dt;q.yv+=(-15*q.y-2*q.yv)*dt;q.y+=q.yv*dt;if(Math.abs(q.a)+Math.abs(q.av)+Math.abs(q.y)+Math.abs(q.yv)<.004)q.a=q.av=q.y=q.yv=0;else b=true}return b}
const nudge=(i,f)=>{if(calm.matches)return;const q=sway[i];q.av=clamp(q.av+f*.10,-.32,.32);q.yv=clamp(q.yv+f*.9,-2.2,2.2)};
let said=1;
function tell(){const n=clamp(Math.round(goal??u),0,4);if(n===said)return;said=n;ring.setAttribute('aria-valuenow',n+1);ring.setAttribute('aria-valuetext',C[n].say+', in focus')}
let slow=0;
function tick(t){raf=0;const raw=t-last,dt=Math.min(.032,raw/1000||.016);last=t;
 /* a slow graphics chip gets a softer canvas while moving, and full sharpness once still */
 slow=raw>30&&raw<200?slow+1:Math.max(0,slow-1);if(slow>8&&cap>.8){slow=0;cap=Math.max(.75,Math.min(cap,full)*.75)}
 let busy=false;
 if(!drag){if(goal===null){v*=Math.exp(-4.2*dt);u+=v*dt;if(u<0||u>4||Math.abs(v)<1.1)goal=clamp(Math.round(u+v*.14),0,4)}
  if(goal!==null){for(let k=0;k<2;k++){v+=((goal-u)*90-v*17)*dt/2;u+=v*dt/2}if(Math.abs(goal-u)<.0015&&Math.abs(v)<.01){u=goal;v=0}else busy=true}else busy=true}
 px+=(tx-px)*(1-Math.exp(-7*dt));py+=(ty-py)*(1-Math.exp(-7*dt));if(Math.abs(tx-px)+Math.abs(ty-py)>.002)busy=true;
 if(open<1){open=calm.matches?1:Math.min(1,open+dt/.9);busy=true}if(swing(dt))busy=true;
 sharp(busy?Math.min(full,cap):full);drawSet();drawRing();tell();if(busy)wake()}
const wake=()=>{if(!raf&&seenHero)raf=requestAnimationFrame(tick)};
new IntersectionObserver(e=>{seenHero=e[0].isIntersecting;if(seenHero){last=performance.now();wake()}else{cancelAnimationFrame(raf);raf=0}}).observe(hero);
function focusOn(n,now){goal=n;if(now||calm.matches){u=n;v=0}tell();wake()}
const used=()=>lens.classList.add('used');

ring.addEventListener('pointerdown',e=>{if(e.button)return;ring.setPointerCapture(e.pointerId);drag={x:e.clientX,u,t:e.timeStamp,lx:e.clientX,m:0};goal=null;v=0});
ring.addEventListener('pointermove',e=>{if(!drag)return;const k=1/(RW/2*1.04*STEP);let n=drag.u-(e.clientX-drag.x)*k;n=n<0?n*.3:n>4?4+(n-4)*.3:n;const dt=(e.timeStamp-drag.t)/1000;if(dt>0)v=lerp(v,clamp(-(e.clientX-drag.lx)*k/dt,-14,14),.5);drag.t=e.timeStamp;drag.lx=e.clientX;drag.m=Math.max(drag.m,Math.abs(e.clientX-drag.x));u=n;if(drag.m>6)used();wake()});
const up=e=>{if(!drag)return;const d=drag;drag=null;if(e.timeStamp-d.t>90)v=0;if(d.m<5&&e.type=='pointerup'){const b=ring.getBoundingClientRect(),a=Math.asin(clamp((e.clientX-b.left-RW/2)/(RW/2*1.04),-1,1));goal=clamp(Math.round(u+a/STEP),0,4);used()}if(calm.matches){goal=clamp(Math.round(goal??u),0,4);u=goal;v=0}wake()};
ring.addEventListener('pointerup',up);ring.addEventListener('pointercancel',up);
ring.addEventListener('keydown',e=>{const n=Math.round(goal??u),k={ArrowRight:n+1,ArrowUp:n+1,ArrowLeft:n-1,ArrowDown:n-1,Home:0,End:4}[e.key];if(k===undefined)return;e.preventDefault();used();focusOn(clamp(k,0,4),true)});

/* tap a photo */
const hit=(x,y)=>S.findIndex(s=>x>=s.x&&x<=s.x+s.w&&y>=s.y&&y<=s.y+s.h);
set.addEventListener('click',e=>{if(!gl)return;const b=set.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,i=hit(x,y);if(i<0)return;used();focusOn(i);nudge(i,(x-S[i].x)/S[i].w>.5?1.6:-1.6);
 const at=`translate(${x}px,${y}px)`;af.animate(calm.matches?[{opacity:1,transform:at},{opacity:0,transform:at}]:[{opacity:0,transform:at+' scale(1.5)'},{opacity:1,transform:at,offset:.22,easing:'linear'},{opacity:1,transform:at,offset:.75},{opacity:0,transform:at}],{duration:1100,easing:'cubic-bezier(.2,.9,.25,1)'})});
let over=-1;hero.addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||calm.matches||!gl)return;tx=-(e.clientX/innerWidth-.5);ty=-(e.clientY/innerHeight-.5);const b=set.getBoundingClientRect(),i=hit(e.clientX-b.left,e.clientY-b.top);if(i!==over){over=i;set.style.cursor=i<0?'':'pointer';if(i>=0)nudge(i,clamp((e.movementX||0)/14,-1.3,1.3))}wake()});

/* shutter */
let shots=0;
$('#shutter').addEventListener('click',()=>{used();const n=clamp(Math.round(goal??u),0,4),c=new Image;c.src=imgs[n].currentSrc||imgs[n].src;c.alt='Your print: '+C[n].say;
 const box=$('#prints'),k=shots++%3,step=small?78:112,rot=[-5,3,-2][k];while(box.children.length>2)box.firstChild.remove();
 const hold=`translate(${k*step}px,0) rotate(${rot}deg)`,end=small?`translate(${k*step}px,82px) rotate(${rot}deg)`:hold;c.style.transform=end;box.append(c);
 if(calm.matches)return;
 const b=document.createElement('i');b.className='blink';hero.append(b);b.animate([{opacity:1},{opacity:1,offset:.35},{opacity:0}],{duration:190}).onfinish=()=>b.remove();
 const ez='cubic-bezier(.2,.9,.25,1)',from={transform:`translate(${k*step}px,260px) rotate(0deg)`,easing:ez};
 c.animate(small?[from,{transform:hold,offset:.25},{transform:hold,offset:.78,easing:ez},{transform:end}]:[from,{transform:end}],{duration:small?2900:720,delay:110,fill:'backwards'})});

/* ---------- contact sheet ---------- */
const film=$('#film'),fr=[...film.querySelectorAll('.fr')],mk=$('#marks'),lp=$('#loupe'),lc=lp.querySelector('canvas'),lg=lc.getContext('2d'),mg=mk.getContext('2d');
let G=[],D=0,FW,FH,lx=0,ly=0,gx=0,gy=0,lr=0,lt=0,seen=false;const picks=new Set();
/* a wobbly hand-drawn ring, different for every frame */
function loop(q,n){const p=new Path2D(),cx=q.x+q.w/2,cy=q.y+q.h/2,a=q.w*.5+3,b=q.h*.5+3,s=n*1.7;for(let i=0;i<=70;i++){const t=-2.2+s%.8+i/70*6.75,w=1+.035*Math.sin(t*2+s)+.02*Math.sin(t*3+s*2)-i/70*.05,x=cx+Math.cos(t)*a*w,y=cy+Math.sin(t)*b*w;i?p.lineTo(x,y):p.moveTo(x,y)}return p}
function measure(){const b=film.getBoundingClientRect();FW=b.width;FH=b.height;G=fr.map(f=>{const r=f.getBoundingClientRect();return{x:r.left-b.left,y:r.top-b.top,w:r.width,h:r.height,im:f.firstElementChild}});
 G.strips=[...film.querySelectorAll('.strip')].map(f=>{const r=f.getBoundingClientRect();return{x:r.left-b.left,y:r.top-b.top,w:r.width,h:r.height}});
 D=lp.offsetWidth;mk.width=FW*dpr2;mk.height=FH*dpr2;mk.style.width=FW+'px';mk.style.height=FH+'px';lc.width=lc.height=D*dpr2;marks();if(!seen){gx=lx=G[small?1:9].x+G[small?1:9].w*.5;gy=ly=G[small?1:9].y+G[small?1:9].h*(small?.45:.3)}glass()}
const drawn={};let inky=false;
function marks(){mg.setTransform(dpr2,0,0,dpr2,0,0);mg.clearRect(0,0,FW,FH);ink(mg)}
function ink(g){g.strokeStyle='#e8322c';g.lineCap=g.lineJoin='round';for(const n of picks){const q=G[n-1],len=2.4*(q.w+q.h)*1.2,t=drawn[n]??1;g.lineWidth=5;g.setLineDash([len*t,len*2]);g.stroke(loop(q,n))}g.setLineDash([])}
function glass(){const Z=small?2.5:2.6,g=lg,k=dpr2;g.setTransform(k,0,0,k,0,0);g.fillStyle='#0c0c0d';g.fillRect(0,0,D,D);g.translate(D/2,D/2);g.scale(Z,Z);g.translate(-lx,-ly);
 const v=D/2/Z,on=q=>q.x<lx+v&&q.x+q.w>lx-v&&q.y<ly+v&&q.y+q.h>ly-v;
 const p=small?14:18,hh=small?20:26;
 for(const s of G.strips)if(on(s)){g.fillStyle='#1c1b1a';g.fillRect(s.x,s.y,s.w,s.h);g.fillStyle='#f4f4f4';for(let x=s.x;x<s.x+s.w-p*.7;x+=p)for(const y of[s.y,s.y+s.h-hh]){g.beginPath();g.roundRect(x+p*.22,y+hh*.31,p*.56,hh*.42,p*.14);g.fill()}}
 G.forEach(q=>{if(on(q)&&q.im.complete&&q.im.naturalWidth)g.drawImage(q.im,q.x,q.y,q.w,q.h)});ink(g);
 lp.style.transform=`translate(${lx-D/2}px,${ly-D/2}px)`}
function glide(t){lr=0;const dt=Math.min(.032,(t-lt)/1000||.016);lt=t;const e=1-Math.exp(-18*dt);lx+=(gx-lx)*e;ly+=(gy-ly)*e;let b=Math.abs(gx-lx)+Math.abs(gy-ly)>.2;
 for(const n of picks)if(drawn[n]<1){drawn[n]=Math.min(1,drawn[n]+dt/.42);b=inky=true}if(inky){marks();inky=false}glass();if(b)move()}
const move=()=>{if(!lr)lr=requestAnimationFrame(glide)};
const to=(x,y,now)=>{seen=true;gx=clamp(x,0,FW);gy=clamp(y,0,FH);if(now||calm.matches){lx=gx;ly=gy}move()};
film.addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||small)return;const b=film.getBoundingClientRect();to(e.clientX-b.left,e.clientY-b.top)});
let ld=null;
lp.addEventListener('pointerdown',e=>{if(e.button)return;lp.setPointerCapture(e.pointerId);ld={x:e.clientX,y:e.clientY,gx,gy,m:0}});
lp.addEventListener('pointermove',e=>{if(!ld)return;const dx=e.clientX-ld.x,dy=e.clientY-ld.y;ld.m=Math.max(ld.m,Math.hypot(dx,dy));to(ld.gx+dx,ld.gy+dy,true)});
lp.addEventListener('pointerup',()=>{const d=ld;ld=null;if(d&&d.m<6){const q=G.findIndex(q=>lx>=q.x&&lx<=q.x+q.w&&ly>=q.y&&ly<=q.y+q.h);if(q>=0)pick(q+1)}});
lp.addEventListener('pointercancel',()=>ld=null);
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
function pick(n){const f=fr[n-1];if(picks.delete(n))f.setAttribute('aria-pressed','false');else{picks.add(n);drawn[n]=calm.matches?1:0;f.setAttribute('aria-pressed','true')}inky=true;move();
 const a=[...picks].sort((x,y)=>x-y);$('#tally').textContent=a.length?`You circled ${a.length==1?'frame':'frames'} ${list(a)}.`:'Tap a frame to circle it.';$('#use').hidden=!a.length;
 const box=$('#picked');box.hidden=!a.length;box.lastElementChild.replaceChildren(...a.map(i=>{const b=document.createElement('button'),m=new Image;b.type='button';b.setAttribute('aria-label','Remove frame '+i);m.src=G[i-1].im.src;m.alt='';b.append(m);b.onclick=()=>pick(i);return b}))}
fr.forEach((f,i)=>{f.setAttribute('aria-label',`Frame ${i+1}: ${f.firstElementChild.alt}`);f.addEventListener('click',e=>{const q=G[i];if(e.detail===0||small)to(q.x+q.w/2,q.y+q.h*.4);pick(i+1)});f.addEventListener('focus',()=>{if(f.matches(':focus-visible')){const q=G[i];to(q.x+q.w/2,q.y+q.h*.4,true)}});f.firstElementChild.addEventListener('load',move)});

$('#form').addEventListener('submit',e=>{e.preventDefault();$('#note').textContent='This is a design preview. Please contact Laura D. Brown at (415) 407-7487.'});

/* ---------- start ---------- */
let rs;addEventListener('resize',()=>{cancelAnimationFrame(rs);rs=requestAnimationFrame(()=>{size();if(gl)drawSet();drawRing();measure()})});
size();drawRing();measure();
new ResizeObserver(()=>measure()).observe(film);
document.fonts.ready.then(()=>{size();if(gl)drawSet();drawRing();measure()});
const idle=()=>new Promise(r=>setTimeout(r,16));
(async()=>{await Promise.all(imgs.map(i=>i.decode()));if(!initGL()){gl=null;return}
 for(let i=0;i<5;i++){bake(i);await idle()}
 gc.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;hero.classList.remove('live')});
 if(calm.matches){open=1;for(const q of sway)q.a=q.av=q.y=q.yv=0}
 size();goal=1;drawSet();hero.classList.add('live');wake()})().catch(()=>{gl=null;hero.classList.remove('live')});
})();
