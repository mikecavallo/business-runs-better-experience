(()=>{const $=s=>document.querySelector(s),bed=$('#bed'),cv=$('#gl'),go=$('#go'),cue=$('#cue'),st=$('#st'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const mb=$('#mb'),nav=$('#nav');mb.onclick=()=>{const o=nav.classList.toggle('on');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
const say=(d)=>{bed.classList.toggle('done',d);if(d)bed.classList.add('full');go.textContent=d?'Start again':'Divide the clump';st.textContent=d?'The bed is full of daylilies.':''};
const gl=cv.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
if(!gl){let d=false;go.onclick=()=>{d=!d;cv.style.backgroundImage=`url(assets/${d?'field':'still'}.webp)`;cv.style.backgroundPosition=d?'50% 90%':'';say(d)};cue.hidden=true;cv.hidden=false;const im=new Image();return}
const VS=`#version 300 es
in vec2 a;uniform vec2 R,pos,size,anc;uniform float S,rot,flip,bend,root,gy;out vec2 uv,sp;
void main(){uv=a;vec2 q=vec2((a.x-anc.x)*size.x*flip,(anc.y-a.y)*size.y*gy);float h=q.y/.6;if(h>0.)q.x+=bend*h*h*.6;else q.x+=root*pow(-h*3.,1.5)*.12;
 if(h>0.)q.y-=abs(bend)*h*h*.12;float c=cos(rot),s=sin(rot);q=mat2(c,-s,s,c)*q;sp=pos+vec2(q.x,-q.y)*S;gl_Position=vec4(sp.x/R.x*2.-1.,1.-sp.y/R.y*2.,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 uv,sp;out vec4 o;uniform sampler2D t,ph,br;uniform int mode;uniform float al,clip,lit,T,k,cx,fin,mt;uniform vec2 R;
vec2 pu(vec2 s){return vec2((s.x-R.x*.5)/k+cx,s.y/k+430.)/vec2(1500.,1437.);}
vec2 wind(vec2 p){float y=p.y*1437.,w=smoothstep(560.,760.,y)*(1.-smoothstep(1180.,1300.,y));return p+vec2(sin(T*1.1+p.x*17.+p.y*9.)*.6+sin(T*1.9+p.x*41.-p.y*23.)*.4,0.)*w*.0013;}
void main(){
 if(mode==3){vec2 p=pu(sp);vec3 b=texture(br,p).rgb;if(fin>0.)b=mix(b,texture(ph,wind(p)).rgb,fin);o=vec4(b,1.);return;}
 if(mode==2){vec2 q=uv*2.-1.;float d=dot(q,q);o=vec4(vec3(.05,.03,.02),1.)*al*pow(max(0.,1.-d),1.6);o.rgb*=1.;return;}
 if(mode==1){float m=texture(t,uv).a;vec3 c=texture(ph,pu(sp)).rgb;float g=smoothstep(1.,.72,uv.y);o=vec4(c*mix(.55,1.,g),1.)*m*al;return;}
 if(mode==4){vec2 q=uv*2.-1.;float d=length(q*vec2(1.,1.25)+.25*sin(uv.yx*9.+T));o=vec4(mix(vec3(.10,.065,.04),vec3(.34,.23,.15),uv.y*-.6+.7),1.)*smoothstep(1.,.75,d)*al;return;}
 vec4 c=texture(t,uv,mt*.6);c.rgb*=mix(vec3(1.),vec3(.80,.79,.76),mt);c*=al*smoothstep(clip+5.,clip-5.,sp.y);o=vec4(c.rgb*lit,c.a);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);const U={},u=n=>U[n]||(U[n]=gl.getUniformLocation(pr,n));
const GX=10,GY=22,vb=[],ix=[];for(let j=0;j<=GY;j++)for(let i=0;i<=GX;i++)vb.push(i/GX,j/GY);for(let j=0;j<GY;j++)for(let i=0;i<GX;i++){const q=j*(GX+1)+i;ix.push(q,q+1,q+GX+1,q+1,q+GX+2,q+GX+1)}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vb),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1i(u('t'),0);gl.uniform1i(u('ph'),1);gl.uniform1i(u('br'),2);
const TX={},load=(n,slot)=>new Promise(ok=>{const im=new Image();im.onload=()=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+(slot||0));gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!slot);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(!slot)TX[n]=t;ok()};im.src=`assets/${n}.webp`});
// sizes in metres and where the crown sits in each picture
const META=/*META*/{fan:[.92,1,.5,.69],scape:[.46,1,.5,.94,.52,.14],mass:[1.24,.93,.5,.93]}/*END*/;
let W,H,S,k,cx,bx,by,mob,D;const rnd=i=>{const s=Math.sin(i*127.1+4.7)*43758.5453;return s-Math.floor(s)},ease=t=>1-(1-t)**3,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const px=x=>(x-cx)*k+W/2,py=y=>(y-430)*k;
// nine fans make the clump: x, depth, tilt, size, picture, flip
const FAN=[[-.15,0,-.30,.90,0,1],[.14,0,.30,.92,1,-1],[-.07,1,-.14,1,2,1],[.08,1,.13,.98,3,1],[-.20,2,-.42,.84,4,-1],[.20,2,.40,.86,0,-1],[-.10,3,-.20,.94,1,1],[.11,3,.22,.95,4,1],[.0,4,.02,1,2,-1]].map((f,i)=>({x0:f[0]*.74,y0:[.034,.040,.018,.022,-.016,-.012,.004,-.004,.026][i],z:f[1],r0:f[2],s:f[3],im:f[4],fl:f[5],i,side:f[0]===0?1:Math.sign(f[0]),b:0,rt:0,px:0}));
const SC=[{f:8,im:1,fl:1,s:1,b:.34,d:0},{f:0,im:2,fl:-1,s:.84,tl:-.34},{f:7,im:3,fl:1,s:.76,tl:.24}];
let slots=[],crumbs=[],p=0,pv=0,pt=0,held=false,mode='clump',t0=0,T=0,last=0,fin=0,near=true,on=false,ready=false,auto=0;
function size(){const r=bed.getBoundingClientRect();W=r.width;H=r.height;mob=W<=900;D=Math.min(devicePixelRatio||1,mob?2:1.75);cv.width=Math.round(W*D);cv.height=Math.round(H*D);k=Math.max(W/1500,H/1007);cx=mob?775:750;cx=cl(cx,W/2/k,1500-W/2/k);
 bx=mob?W*.5:W*.70;by=mob?H*.755:H*.80;const q=$('.say').getBoundingClientRect().top-r.top+[...document.querySelectorAll('.say .a,.say .b')].reduce((m,e)=>Math.max(m,e.offsetTop+e.offsetHeight),0);S=mob?Math.min(W*.98,(by-q-26)/.97,H*.5):Math.min(H*.755,W*.53);cue.style.transform=mob?`translate(${bx+S*.40}px,${by+S*.07}px) translateX(-50%)`:`translate(${bx-S*.47}px,${by+S*.06}px) translateX(-50%)`;
 slots=[];let n=0;for(let d=12.4;d>1.72;d*=.885){const y=470+1.4*1300/d,sp=.62*1300/d,c=Math.ceil(1700/sp);for(let i=0;i<=c;i++){const x=-60+(i+.5*(Math.round(d*9)%2)+(rnd(n)-.5)*.35)*sp;slots.push({x,y:y+(rnd(n+50)-.5)*.10*1300/d,d,s:1300/d*(1.18+.3*rnd(n+9)),im:n%3,fl:rnd(n+3)<.5?-1:1,t:1e9,n:n++})}}slots.sort((a,b)=>a.y-b.y)}
const f1=(n,v)=>gl.uniform1f(u(n),v),f2=(n,a,b)=>gl.uniform2f(u(n),a,b);
function spr(m,tx,x,y,s,w,h,ax,ay,o={}){gl.uniform1i(u('mode'),m);if(tx){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,TX[tx])}f2('pos',x,y);f1('S',s);f2('size',w,h);f2('anc',ax,ay);f1('rot',o.rot||0);f1('flip',o.fl||1);f1('bend',o.bend||0);f1('root',o.root||0);f1('gy',o.gy??1);f1('al',o.al??1);f1('clip',o.clip??1e5);f1('lit',o.lit??1);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0)}
// where a fan is while the clump comes apart
function pose(f){const a=sm(0,.55,p),b=sm(.42,1,p),sp=mob?.17:.23;let x=f.x0+f.side*a*sp*.62+(f.x0*1.15)*b*(mob?1.2:1.75),y=f.y0*(1-.5*b)+Math.sin(Math.PI*a)*-.012-(.03*b*(1+f.z%2))-.018*Math.sin(T*1.3)*(held?0:1)*(1-p),r=f.r0*(1-.25*b)+f.side*a*.17*(1-.5*b);return[bx+x*S,by+y*S,r,f.s]}
function plant(){mode='plant';t0=T;held=false;bed.classList.remove('held');bed.classList.add('busy');setTimeout(()=>{if(mode!=='clump')bed.classList.add('full')},1500);const mv=FAN.filter(f=>f.i!==8),used=[];
 mv.forEach((f,i)=>{const q=pose(f),d=[3.1,3.0,4.3,4.2,2.5,2.45,5.8,5.6][i],tx=(f.x0*(mob?2.1:3.1)+(mob?0:-.18))*W+bx;let b=null,bd=1e9;for(const s of slots){if(used.includes(s))continue;const e=Math.hypot(px(s.x)-cl(tx,20,W-20),(s.d-d)*120);if(e<bd){bd=e;b=s}}used.push(b);f.from=q;f.to=b;f.t=t0+i*.075;b.t=f.t+.74});
 for(const s of slots)if(!used.includes(s)){let m=1e9;for(const b of used)m=Math.min(m,b.t+Math.hypot(s.x-b.x,(s.y-b.y)*1.9)*.00175);s.t=m+.24+.16*rnd(s.n+70)}}
function reset(){mode='clump';p=pv=pt=0;fin=0;crumbs=[];slots.forEach(s=>s.t=1e9);bed.classList.remove('busy','full');say(false)}
function crumb(x,y,n,v){for(let i=0;i<n&&crumbs.length<170;i++)crumbs.push({x:x+(Math.random()-.5)*S*.10,y:y+Math.random()*S*.12,vx:(Math.random()-.5)*v,vy:-Math.random()*v*.5,r:(.0025+.0085*Math.random()**2.5)*S,g:by+S*(.19+.10*Math.random()),l:0})}
function step(dt){T+=dt;if(mode==='clump'){const o=p;if(auto&&!held){pt=Math.min(1,pt+dt*1.25);if(p>.93){auto=0;plant()}}else if(!held)pt=0;const ac=(pt-p)*(held?190:85)-pv*(held?24:15);pv+=ac*dt;p=cl(p+pv*dt,-.03,1.04);const dp=Math.abs(p-o);if(p>.05&&dp>.0015)for(const f of FAN)if(Math.random()<dp*14){const q=pose(f);crumb(q[0],q[1],1+(Math.random()*3|0),60)}}
 for(const c of crumbs){if(c.l)continue;c.vy+=1500*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.y>c.g){c.y=c.g;if(c.vy>240){c.vy*=-.2;c.vx*=.4}else c.l=1}}
 if(mode==='plant'){const e=T-t0;let m=0;for(const s of slots)m=Math.max(m,s.t);fin=sm(m+.35,m+1.0,T);if(fin>=1){mode='done';bed.classList.remove('busy');say(true)}}}
function draw(){gl.viewport(0,0,cv.width,cv.height);f2('R',W,H);f1('k',k);f1('cx',cx);f1('T',T);f1('fin',mode==='done'?1:0);f1('mt',0);
 spr(3,0,0,0,1,W,H,0,0);const pl=mode!=='clump';
 if(mode==='plant'){for(const s of slots){if(T<s.t)continue;const X=px(s.x),Y=py(s.y),w=s.s*k*1.24;if(X<-w||X>W+w)continue;const g=ease(cl((T-s.t)/.75));spr(2,0,X,Y,1,w*.95*g,w*.20*g,.5,.5,{al:.55});spr(1,'mass_'+s.im,X,Y+s.s*k*.03,s.s*k,1.24*(.55+.45*g),.93*1.12,.5,META.mass[3],{fl:s.fl,gy:g*(1+.07*Math.sin(Math.PI*cl((T-s.t)/.75))),bend:Math.sin(T*3+s.n)*.05*(1-g)+.02*Math.sin(T+s.n),al:cl((T-s.t)*8)})}
  if(fin>0){gl.enable(gl.BLEND);gl.uniform1i(u('mode'),3);f1('fin',1);gl.blendColor(0,0,0,fin);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);spr(3,0,0,0,1,W,H,0,0);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}}
 // loose soil that has landed
 for(const c of crumbs)if(!pl||fin<1)spr(4,0,c.x,c.y,c.r,2,2,.5,.5,{al:pl?1-fin:1,rot:c.r});
 const ks=pl?sm(.0,.9,T-t0):0,order=FAN.slice().sort((a,b)=>a.z-b.z);
 if(!pl)for(const f of order){const q=pose(f);spr(2,0,q[0]+S*.02,by+S*.215,1,S*.42*f.s,S*.085,.5,.5,{al:.42})}else spr(2,0,bx,by+S*.19,1,S*.9,S*.10,.5,.5,{al:.75*ks});
 for(const f of order){f1('mt',f.i===8?ks:0);const fm=META.fan;let x,y,r,s,a=1,clip=1e5,lit=.84+.065*f.z;
  if(!pl||f.i===8){[x,y,r,s]=pose(f);if(f.i===8&&pl){y+=S*.21*ks;r*=1-ks;clip=by+S*.215+(1-ks)*S*.4;s*=1+.05*ks}}
  else{const e=cl((T-f.t)/.74),t=f.to,X=px(t.x),Y=py(t.y),q=f.from;if(T>t.t+.5)continue;const ez=e*e*(3-2*e);x=q[0]+(X-q[0])*ez;y=q[1]+(Y-q[1])*ez-Math.sin(Math.PI*e)*S*.24;r=q[2]*(1-e);const z=S*Math.pow(1300/t.d*k/S,ez);s=f.s*z/S;clip=e>.8?Y+3:1e5;a=1-cl((T-t.t-.15)/.35);lit=.9}
  const vx=x-f.px;f.px=x;f.b+=((cl(-vx*.030,-.30,.30))-f.b)*.14;f.rt+=((cl(-vx*.05,-.6,.6))-f.rt)*.09;
  const wd=.018*Math.sin(T*1.15+f.i*1.7)+.010*Math.sin(T*2.3+f.i);
  const dr=()=>spr(0,'fan_'+f.im,x,y,S*s,fm[0],fm[1],fm[2],fm[3],{rot:r,fl:f.fl,bend:(f.b+wd)*f.fl,root:f.rt*f.fl,al:a,clip,lit});
  for(const c of SC){const keep=f.i===8&&pl,own=c.f===f.i;let g=own?1:0;if(pl){if(f.i!==8)g=own?1-sm(0,.25,T-t0):0;else g=c.f===8?1:sm(.6+.2*c.im,1.6+.2*c.im,T-t0)}if(g<=0)continue;const m=META['scape'+c.im]||META.scape,tilt=keep&&c.f!==8?c.tl:0,sz=S*c.s*(keep?1.04:1),b=f.b*.9+wd*1.3,ro=r*.55+tilt;if(keep)f1('mt',.15);spr(0,'scape_'+c.im,x,y,sz,m[0],m[1],m[2],m[3],{rot:ro,fl:c.fl,bend:b*c.fl,gy:g,clip,lit:.95+(keep?.25*ks:0)});if(keep)f1('mt',ks);
   c.q=[x,y,sz,m,ro,b,g]}
  dr();
  for(const c of SC){if(!c.q)continue;if(c.im!==1){c.q=null;continue}const[x,y,sz,m,ro,b,g]=c.q;c.q=null;let qx=(m[4]-m[2])*m[0]*c.fl,qy=(m[3]-m[5])*m[1]*g,h=qy/.6;qx+=b*h*h*.6;qy-=Math.abs(b)*h*h*.12;const co=Math.cos(ro),si=Math.sin(ro),X=x+(co*qx+si*qy)*sz,Y=y-(-si*qx+co*qy)*sz,B=S*c.b*(.2+.8*g);spr(2,0,X+B*.05,Y+B*.13,1,B*1.12,B*1.04,.5,.5,{al:.30+.34*ks});spr(0,'bloom',X,Y,B,1,1,.5,.52,{fl:c.fl,rot:ro*.6+c.d+b*.5,al:g,lit:1})}}
}
function frame(n){if(!on)return;const dt=Math.min(.034,(n-last)/1000||.016);last=n;step(dt);draw();requestAnimationFrame(frame)}
const run=()=>{const w=ready&&near&&!document.hidden&&!rm;if(w&&!on){on=true;last=0;requestAnimationFrame(frame)}else if(!w)on=false};
const act=()=>{if(mode==='plant')return;if(mode==='done'){reset();if(rm)draw();return}if(rm){p=1;plant();T+=9;fin=1;mode='done';bed.classList.remove('busy');say(true);draw();return}auto=1;bed.classList.add('held')};go.onclick=()=>{act();bed.classList.toggle('held',!!auto)};
// take hold of it
let sx=0,sg=1,pid=null;const inn=e=>{const r=bed.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return mode==='clump'&&Math.abs(x-bx)<S*(.42+.35*p)&&y>by-S*.84&&y<by+S*.30?x:null};
bed.addEventListener('pointerdown',e=>{if(e.target.closest('a,button,nav')||rm)return;const x=inn(e);if(x===null)return;held=true;auto=0;sx=e.clientX;sg=0;pid=e.pointerId;bed.setPointerCapture(pid);bed.classList.add('held')});
bed.addEventListener('pointermove',e=>{if(!held){bed.classList.toggle('grab',inn(e)!==null&&!e.target.closest('a,button'));return}if(e.pointerId!==pid)return;pt=cl(Math.abs(e.clientX-sx)/(mob?W*.38:S*.42));if(pt>=.86){held=false;auto=1}});
const up=e=>{if(!held||e.pointerId!==pid)return;held=false;if(p>.5)auto=1;else{bed.classList.remove('held');pt=0}};bed.addEventListener('pointerup',up);bed.addEventListener('pointercancel',up);
addEventListener('resize',()=>{const m=mode;size();if(m==='plant'){fin=1;mode='done';bed.classList.remove('busy');say(true)}if(ready)draw()});
new IntersectionObserver(e=>{near=e[0].isIntersecting;run()}).observe(bed);document.addEventListener('visibilitychange',run);
Promise.all([...[0,1,2,3,4].map(i=>load('fan_'+i)),load('scape_1'),load('scape_2'),load('scape_3'),load('mass_0'),load('mass_1'),load('mass_2'),load('bloom'),load('field',1),load('bare',2),document.fonts.load('700 40px Laila')]).then(()=>{size();ready=true;draw();bed.dataset.ready=1;run()});
})();
