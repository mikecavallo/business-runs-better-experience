const G={"wide":{"top":[[0.38299,0.80989],[0.7754,0.58127],[0.62783,0.49789],[0.27742,0.63912]],"leg":[[0.38299,1.3563],[0.38299,0.80989],[0.27742,0.63912],[0.27742,1.05071]],"front":[[0.38299,0.83418],[0.7754,0.59754],[0.7754,0.58127],[0.38299,0.80989]],"w":2240,"h":1260,"box":[616,622,1127,638],"ml":3.4325,"ms":0.1709,"exp":0.8},"tall":{"top":[[0.38742,0.60357],[0.90391,0.45989],[0.71282,0.39837],[0.26629,0.48403]],"leg":[[0.38742,0.96361],[0.38742,0.60357],[0.26629,0.48403],[0.26629,0.75052]],"front":[[0.38742,0.61957],[0.90391,0.47089],[0.90391,0.45989],[0.38742,0.60357]],"w":1000,"h":1080,"box":[260,424,650,622],"ml":3.3402,"ms":0.1906,"exp":0.8}};
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)'),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),A='assets/';
const NAMES={storm:'Grey with white and gold veins',river:'White with a dark band',amber:'White with amber veins',night:'Black with white bands',snow:'Soft white with grey veins'};
const SW=3.2,SH=1.972,TW=2.8,TD=.9;
let stone='storm';
const imgs={};const load=u=>imgs[u]||(imgs[u]=new Promise((ok,no)=>{const i=new Image;i.onload=()=>(i.decode?i.decode().catch(()=>0):Promise.resolve()).then(()=>ok(i));i.onerror=no;i.src=u}));

/* template on the slab: position (cx,cy) in metres, angle in radians, each eased toward its target */
const T={x:1.76,y:1.43,a:0},K={x:1.76,y:1.43,a:0};let held=false,touched=false;
const tpl=document.querySelectorAll('.tpl'),slab=$('#slab');
function drawTpl(){const t=`translate(${T.x*1000} ${(SH-T.y)*1000}) rotate(${-T.a*180/Math.PI})`;tpl.forEach(g=>g.setAttribute('transform',t))}
const lim=()=>{K.x=clamp(K.x,TW/2+.02,SW-TW/2-.02);K.y=clamp(K.y,TD/2+.02,SH-TD/2-.02)};

/* island: real slab photo mapped through three planes, lit by the rendered light and reflections */
const cv=$('#gl'),scene=$('#scene');let gl,prog,U={},V=null,view='',tex={},mixP=1,cur='storm',next=null,ready=false;
function hom(src,dst){ // 3x3 from four point pairs
  const M=[],b=[];for(let i=0;i<4;i++){const[x,y]=src[i],[u,v]=dst[i];M.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);M.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v)}
  for(let i=0;i<8;i++){let p=i;for(let r=i;r<8;r++)if(Math.abs(M[r][i])>Math.abs(M[p][i]))p=r;[M[i],M[p]]=[M[p],M[i]];[b[i],b[p]]=[b[p],b[i]];for(let r=0;r<8;r++)if(r!=i){const f=M[r][i]/M[i][i];for(let c=i;c<8;c++)M[r][c]-=f*M[i][c];b[r]-=f*b[i]}}
  const h=b.map((v,i)=>v/M[i][i]);return[h[0],h[3],h[6],h[1],h[4],h[7],h[2],h[5],1]}
const LAY={top:[[.9,0],[2.8,0],[2.8,.9],[.9,.9]],leg:[[0,0],[.9,0],[.9,.9],[0,.9]],front:[[.9,-.04],[2.8,-.04],[2.8,0],[.9,0]]};
const VS=`#version 300 es
in vec2 p;out vec2 q;void main(){q=p*.5+.5;q.y=1.-q.y;gl_Position=vec4(p,0,1);}`;
const FS=`#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform vec4 box;uniform mat3 H0,H1,H2;uniform vec3 pos;uniform float ml,ms,ex,mx;uniform sampler2D sA,sB,tL,tG,tM,tU;
vec3 st(mat3 H,vec2 n){vec3 h=H*vec3(n,1.);vec2 s=h.xy/h.z,d=s-vec2(1.4,.45);float c=cos(pos.z),k=sin(pos.z);vec2 w=pos.xy+vec2(c*d.x-k*d.y,k*d.x+c*d.y);vec2 uv=vec2(w.x/3.2,1.-w.y/1.972);
vec3 a=texture(sA,uv).rgb,b=texture(sB,uv).rgb;float e=smoothstep(0.,.35,mx*1.4-(s.x/2.8*.85+s.y*.15));return mix(a,b,e);}
void main(){vec2 n=box.xy+q*box.zw;vec3 m=texture(tM,q).rgb;float a=clamp(m.r+m.g+m.b,0.,1.);vec3 al=(st(H0,n)*m.r+st(H1,n)*m.g+st(H2,n)*m.b)/max(m.r+m.g+m.b,.001);
vec3 L=texture(tL,q).rgb,S=texture(tG,q).rgb;vec3 x=(al*L*L*ml+S*S*ms)*ex;x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);x=mix(12.92*x,1.055*pow(max(x,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,x));o=vec4(mix(texture(tU,q).rgb,x,a),1.);}`;
function mk(img,srgb,rep){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,srgb?gl.SRGB8_ALPHA8:gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,img);const r=rep?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,r);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,r);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,rep?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(rep){gl.generateMipmap(gl.TEXTURE_2D);const e=gl.getExtension('EXT_texture_filter_anisotropic');e&&gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}return t}
const stoneTex=async n=>tex[n]||(tex[n]=mk(await load(A+`slab-${n}.webp`),true,true));
async function setView(){const v=matchMedia('(max-width:820px)').matches?'tall':'wide';if(v===view)return;view=v;const g=G[v],im=await Promise.all(['light','gloss','mask','under'].map(k=>load(A+v+'-'+k+'.webp')));if(v!==view)return;
  V={g,t:im.map(i=>mk(i,false,false)),H:['top','leg','front'].map(k=>hom(g[k],LAY[k]))};const b=g.box;cv.style.cssText=`left:${b[0]/g.w*100}%;top:${b[1]/g.h*100}%;width:${b[2]/g.w*100}%;height:${b[3]/g.h*100}%`;size()}
function size(){if(!V)return;const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);const w=Math.max(2,Math.round(Math.min(r.width*d,V.g.box[2]*1.3))),h=Math.max(2,Math.round(w*V.g.box[3]/V.g.box[2]));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}kick()}
function paint(){if(!V||!tex[cur])return;const g=V.g,b=g.box;gl.viewport(0,0,cv.width,cv.height);gl.useProgram(prog);gl.uniform4f(U.box,b[0]/g.w,b[1]/g.h,b[2]/g.w,b[3]/g.h);V.H.forEach((h,i)=>gl.uniformMatrix3fv(U['H'+i],false,h));gl.uniform3f(U.pos,T.x,T.y,T.a);gl.uniform1f(U.ml,g.ml);gl.uniform1f(U.ms,g.ms);gl.uniform1f(U.ex,g.exp);gl.uniform1f(U.mx,next?mixP:0);
  [tex[cur],next?tex[next]:tex[cur],...V.t].forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)});gl.drawArrays(gl.TRIANGLES,0,3);if(!ready){ready=true;cv.classList.add('on');if(!touched)intro()}}
let raf=0,last=0;function kick(){if(!raf){last=0;raf=requestAnimationFrame(tick)}}
function tick(t){const dt=last?Math.min(50,t-last):16;last=t;raf=0;const f=RM.matches?1:1-Math.exp(-dt/(held?32:gliding?420:110));let go=false;for(const k of['x','y','a']){const d=K[k]-T[k];if(Math.abs(d)>.0004){T[k]+=d*f;go=true}else T[k]=K[k]}
  if(!go)gliding=false;if(next){mixP=RM.matches?1:Math.min(1,mixP+dt/800);if(mixP>=1){cur=next;next=null}go=true}drawTpl();if(gl)paint();if(go)raf=requestAnimationFrame(tick)}
let gliding=false;function intro(){gliding=true;setTimeout(()=>{if(touched)return;K.x=1.62;K.y=.99;kick()},RM.matches?0:350)}
const touch=()=>{touched=true;gliding=false;$('#tpl').classList.add('used')};
{let sx,sy,kx,ky;const t=$('#tpl');t.addEventListener('pointerdown',e=>{if(!gl||e.button)return;touch();held=true;slab.classList.add('held');t.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;K.x=T.x;K.y=T.y;kx=K.x;ky=K.y;e.preventDefault();t.focus({preventScroll:true})});
 t.addEventListener('pointermove',e=>{if(!held)return;const m=SW/slab.clientWidth;K.x=kx+(e.clientX-sx)*m;K.y=ky-(e.clientY-sy)*m;lim();kick()});
 const up=()=>{held=false;slab.classList.remove('held')};t.addEventListener('pointerup',up);t.addEventListener('pointercancel',up);
 t.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!d||!gl)return;e.preventDefault();touch();const s=e.shiftKey?.24:.08;K.x+=d[0]*s;K.y+=d[1]*s;lim();kick()})}
$('#turn').addEventListener('click',()=>{touch();K.a+=Math.PI;kick()});
/* dragging the stone on the island itself, mouse only so touch still scrolls */
{let g0=null,k0;const at=e=>{if(!V)return null;const r=scene.getBoundingClientRect(),n=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height],h=V.H[0],w=h[2]*n[0]+h[5]*n[1]+1,s=(h[0]*n[0]+h[3]*n[1]+h[6])/w,t=(h[1]*n[0]+h[4]*n[1]+h[7])/w;return s>.9&&s<2.8&&t>0&&t<.9?[s,t]:null};
 scene.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(!g0){scene.classList.toggle('grab',!!at(e));return}const r=scene.getBoundingClientRect(),n=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height],h=V.H[0],w=h[2]*n[0]+h[5]*n[1]+1,s=(h[0]*n[0]+h[3]*n[1]+h[6])/w,t=(h[1]*n[0]+h[4]*n[1]+h[7])/w,c=Math.cos(K.a),q=Math.sin(K.a),dx=s-g0[0],dy=t-g0[1];if(Math.abs(dx)>4||Math.abs(dy)>4)return;K.x=k0[0]-(c*dx-q*dy);K.y=k0[1]-(q*dx+c*dy);lim();kick()});
 scene.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||!(g0=at(e)))return;touch();held=true;K.x=T.x;K.y=T.y;k0=[K.x,K.y];scene.setPointerCapture(e.pointerId);e.preventDefault()});
 const up=()=>{g0=null;held=false};scene.addEventListener('pointerup',up);scene.addEventListener('pointercancel',up)}
let want='storm';
$('#chips').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const n=b.dataset.s;if(n===want)return;want=n;document.querySelectorAll('#chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#name').textContent=NAMES[n];
  try{await load(A+`slab-${n}.webp`);if(want!==n)return;stone=n;$('#slabimg').src=A+`slab-${n}.webp`;$('#pi').setAttribute('href',A+`slab-${n}.webp`);if(gl){await stoneTex(n);if(want!==n)return;if(next){cur=mixP>.5?next:cur}if(n===cur){next=null}else{next=n;mixP=0}kick()}pullStone()}catch(x){$('#name').textContent='That photo did not load. Try another stone.'}});
(async()=>{drawTpl();try{gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'})}catch(e){}
  if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))gl=null}
  if(!gl){document.body.classList.add('nogl');$('#how').textContent='One template on an example slab';$('#tpl').removeAttribute('tabindex');return}
  gl.useProgram(prog);['box','H0','H1','H2','pos','ml','ms','ex','mx'].forEach(k=>U[k]=gl.getUniformLocation(prog,k));['sA','sB','tL','tG','tM','tU'].forEach((k,i)=>gl.uniform1i(gl.getUniformLocation(prog,k),i));
  const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  cv.addEventListener('webglcontextlost',()=>{cv.classList.remove('on');gl=null;document.body.classList.add('nogl')});
  await Promise.all([stoneTex('storm'),setView()]);kick();addEventListener('resize',()=>{setView();size()})})();

/* pull back: a 12 inch sample, a partial slab, then the whole 126 inch slab */
const pc=$('#pull'),px=pc.getContext('2d'),zr=$('#zoom');let zp=0,zt=0,zraf=0,pim=null,chip=null;
async function pullStone(){const n=stone;const[a,b]=await Promise.all([load(A+`slab-${n}.webp`),load(A+`chip-${n}.webp`)]);if(n===stone){pim=a;chip=b;pullDraw()}}
const seg=(p,a,b,c)=>p<.5?a*Math.pow(b/a,p*2):b*Math.pow(c/b,p*2-1);
function pullDraw(){if(!pim)return;const d=Math.min(devicePixelRatio||1,2),w=pc.clientWidth,h=pc.clientHeight;if(!w)return;if(pc.width!==Math.round(w*d)){pc.width=Math.round(w*d);pc.height=Math.round(h*d)}px.setTransform(d,0,0,d,0,0);px.clearRect(0,0,w,h);
  const W=seg(zp,12,44,126),Hh=seg(zp,12,33,77.65),q=h/w*.78,D=Math.min(seg(zp,Math.min(.56,q),Math.min(.74,q*1.33),.925),1)*w,k=D/W,dh=Hh*k,e=clamp(zp*2-1,0,1),cx=50.4+(63-50.4)*e,cy=38.8,x=(w-D)/2,y=(h-dh)/2-4;
  px.save();px.shadowColor='rgba(12,26,28,.38)';px.shadowBlur=26;px.shadowOffsetY=14;px.fillStyle='#999';px.fillRect(x,y,D,dh);px.shadowColor='rgba(12,26,28,.35)';px.shadowBlur=4;px.shadowOffsetY=2;px.fillRect(x,y,D,dh);px.restore();
  px.save();px.beginPath();px.rect(x,y,D,dh);px.clip();px.imageSmoothingQuality='high';const X=i=>w/2+(i-cx)*k,Y=i=>y+dh/2+(i-cy)*k;px.drawImage(pim,X(0),Y(0),126*k,77.65*k);px.drawImage(chip,X(44.4),Y(32.8),12*k,12*k);px.restore();
  const o=clamp((zp-.12)*6,0,1);if(o){px.globalAlpha=o;px.lineWidth=5;px.strokeStyle='rgba(12,26,28,.45)';px.strokeRect(X(44.4),Y(32.8),12*k,12*k);px.lineWidth=2.5;px.strokeStyle='#fff';px.strokeRect(X(44.4),Y(32.8),12*k,12*k);px.font='600 15px Host,sans-serif';const m=px.measureText('Your sample').width+20,tx=X(50.4)-m/2,ty=Y(44.8)+8;px.fillStyle='#fff';px.beginPath();px.roundRect(tx,ty,m,30,3);px.fill();px.fillStyle='#141a1b';px.textAlign='center';px.textBaseline='middle';px.fillText('Your sample',X(50.4),ty+16);px.globalAlpha=1}}
function ztick(){zraf=0;const d=zt-zp;zp=RM.matches||Math.abs(d)<.0008?zt:zp+d*.16;pullDraw();if(zp!==zt)zraf=requestAnimationFrame(ztick)}
function zset(v,fromInput){zt=v/1000;if(!fromInput)zr.value=v;zr.style.setProperty('--p',v/10+'%');const i=v<250?0:v<750?1:2;document.querySelectorAll('#tale p').forEach((p,j)=>p.classList.toggle('on',i===j));document.querySelectorAll('#ticks button').forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)});zr.setAttribute('aria-valuetext',['Sample','Partial slab','Full slab'][i]);if(!zraf)zraf=requestAnimationFrame(ztick)}
zr.addEventListener('input',()=>zset(+zr.value,true));$('#ticks').addEventListener('click',e=>{const b=e.target.closest('button');b&&zset(+b.dataset.z)});zset(0);
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();pullStone()}},{rootMargin:'600px'}).observe(pc);new ResizeObserver(pullDraw).observe(pc);document.fonts?.ready.then(pullDraw);

/* rough size, in inches */
const M={a:126,b:92,c:80},R={a:[48,168],b:[36,126],c:[48,112]},DEP=25.5,ft=n=>{n=Math.round(n);const f=Math.floor(n/12),i=n%12;return f+' ft'+(i?' '+i+' in':'')},IX=52,IY=66,ID=36;
let area=0;function plan(){const{a,b,c}=M,d=`M0 0H${a}V${DEP}H${DEP}V${b}H0Z`,isl=$('#isl').checked;$('#lp').setAttribute('d',d);$('#lo').setAttribute('d',d);for(const i of['#ip','#io']){const r=$(i);r.setAttribute('x',IX);r.setAttribute('y',IY);r.setAttribute('width',isl||i=='#io'?c:0);r.setAttribute('height',ID)}
  const pos=(h,x,y)=>$(h).setAttribute('transform',`translate(${x} ${y})`);pos('#ha',a,DEP/2);pos('#hb',DEP/2,b);pos('#hc',IX+c,IY+ID/2);const tx=(i,x,y,t)=>{const e=$(i);e.setAttribute('x',x);e.setAttribute('y',y);e.textContent=t};tx('#ta',a/2,-8,ft(a));tx('#tb',0,0,ft(b));$('#tb').setAttribute('transform',`translate(-8 ${b/2}) rotate(-90)`);tx('#tc',IX+c/2,IY+ID+10,ft(c));
  for(const k of'abc'){const h=$('#h'+k);h.setAttribute('aria-valuenow',Math.round(M[k]));h.setAttribute('aria-valuetext',ft(M[k]))}$('#plan').classList.toggle('noisl',!isl);$('#hc').setAttribute('tabindex',isl?0:-1);area=Math.round((a*DEP+(b-DEP)*DEP+(isl?c*ID:0))/144);$('#sqft').textContent=area}
for(const k of'abc'){const h=$('#h'+k),v=k==='b';let s=null,m0;h.addEventListener('pointerdown',e=>{if(e.button)return;s=v?e.clientY:e.clientX;m0=M[k];h.setPointerCapture(e.pointerId);h.classList.add('on');e.preventDefault();h.focus({preventScroll:true})});h.addEventListener('pointermove',e=>{if(s===null)return;M[k]=clamp(Math.round(m0+((v?e.clientY:e.clientX)-s)*208/$('#plan').clientWidth),...R[k]);plan()});const up=()=>{s=null;h.classList.remove('on')};h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
 h.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:v?-1:1,ArrowLeft:-1,ArrowDown:v?1:-1,PageUp:12,PageDown:-12}[e.key];if(e.key==='Home')M[k]=R[k][0];else if(e.key==='End')M[k]=R[k][1];else if(d)M[k]=clamp(M[k]+d,...R[k]);else return;e.preventDefault();plan()})}
$('#isl').addEventListener('change',plan);plan();
$('#use').addEventListener('click',()=>{const m=$('#msg');m.value=`About ${area} square feet of counter: ${ft(M.a)} on the back wall and ${ft(M.b)} on the side${$('#isl').checked?`, plus an island of ${ft(M.c)}`:''}. I like a stone that is ${NAMES[stone][0].toLowerCase()+NAMES[stone].slice(1)}.`;$('#contact').scrollIntoView({behavior:RM.matches?'auto':'smooth'});setTimeout(()=>document.querySelector('[name=name]').focus({preventScroll:true}),RM.matches?0:700)});
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target;let bad=null;for(const i of f.querySelectorAll('[required]')){const x=!i.checkValidity();i.classList.toggle('bad',x);i.setAttribute('aria-invalid',x);if(x&&!bad)bad=i}if(bad){$('#done').textContent='Please add your name, phone and a working email.';bad.focus();return}$('#done').innerHTML='This is a design preview. Please contact KR Stone Inc. at <span>910-538-0525</span>.'});
