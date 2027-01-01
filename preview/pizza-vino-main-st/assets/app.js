(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* page furniture */
const nav=$('#nav'),burger=$('.burger'),sub=$('.sub'),subB=$('.sub>button');
const shut=()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false');sub.classList.remove('open');subB.setAttribute('aria-expanded','false')};
burger.onclick=()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open'));
subB.onclick=()=>subB.setAttribute('aria-expanded',sub.classList.toggle('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=sub.classList.contains('open'),n=nav.classList.contains('open');shut();if(n)burger.focus();else if(o)subB.focus()}});
document.addEventListener('click',e=>{const s=e.target.closest('[data-stay]');if(s){e.preventDefault();shut();return}
  const a=e.target.closest('a[href^="#"]');if(a&&a.dataset.tab){e.preventDefault();pick(a.dataset.tab);shut();$('#menu').scrollIntoView();return}
  if(a&&nav.contains(a))shut();else if(!e.target.closest('.top'))shut()});
/* menu tabs */
const tabs=$$('[role=tab]');
function pick(id,f){for(const t of tabs){const on=t.getAttribute('aria-controls')===id;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;$('#'+t.getAttribute('aria-controls')).classList.toggle('on',on);
  if(on){if(f)t.focus({preventScroll:true});const b=t.parentNode;if(b.scrollWidth>b.clientWidth)b.scrollTo({left:t.offsetLeft-b.offsetLeft-18,behavior:calm?'auto':'smooth'})}}}
tabs.forEach((t,i)=>{t.onclick=e=>{e.preventDefault();e.stopPropagation();pick(t.getAttribute('aria-controls'))};t.onkeydown=e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];let n=k?(i+k+tabs.length)%tabs.length:e.key==='Home'?0:e.key==='End'?tabs.length-1:-1;if(n>=0){e.preventDefault();pick(tabs[n].getAttribute('aria-controls'),1)}else if(e.key===' '){e.preventDefault();t.click()}}});
pick('great-beginnings');
/* points */
const pts=$('#pts'),won=$('.won');const showPts=()=>{const v=+pts.value;$('#ptsn').textContent=v+' points';won.style.setProperty('--a',v/75*360+'deg');$$('.wins li').forEach(l=>l.classList.toggle('on',v>=+l.dataset.p))};pts.oninput=showPts;showPts();
/* contact: nothing is sent */
$('#note').onsubmit=e=>{e.preventDefault();const f=e.target,o=$('.out',f);let bad;for(const i of f.querySelectorAll('input,textarea')){const no=!i.checkValidity();i.setAttribute('aria-invalid',no);if(no&&!bad)bad=i}
  if(bad){o.textContent=bad.name==='email'?'Please enter an email address we can reply to.':bad.name==='name'?'Please enter your name.':'Please write a message.';bad.focus();return}
  o.textContent='This is a design preview. Please contact Pizza Vino at (336) 431-5878.'};

/* ---------- the make line ---------- */
const NAMES='pepperoni|ground beef|Italian sausage|ham|bacon|anchovy|green pepper|red onion|mushroom|black olive|tomato|baby spinach|garlic|broccoli|jalapeño|eggplant|banana pepper|pineapple|extra mozzarella|Philly steak|grilled chicken|meat balls|feta cheese|Alfredo sauce'.split('|');
const MANY=[22,22,16,16,17,8,10,9,15,15,9,13,18,11,14,7,12,14,13,16,15,10,18,9];
const OURS=[['Pizza Vino Special',[18,0,2,4,6,7,8]],['Meat Lovers',[18,0,2,3,1,4]],['The Garden',[18,15,11,6,7,10,9,8]],['The Mediterranean',[15,11,10,9,8,22]]];
const line=$('#line'),pie=$('#pie'),pan=$('#pan'),cv=$('#cv'),cx=cv.getContext('2d'),sum=$('#sum'),bakeB=$('#bake'),bins=$$('#rail button');
const N=1300,U=N/2.24,C=N/2,CELL=.32*U*1.08;
const mk=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c};
const rawC=mk(),rawX=rawC.getContext('2d'),bakC=mk(),bakX=bakC.getContext('2d'),overC=mk();
const img={};const load=n=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const d=()=>ok(img[n]=i);(i.decode?i.decode():Promise.resolve()).then(d,d)};i.onerror=no;i.src='assets/img/'+n+'.webp'});
let pieces=[],falling=[],size=16,sc=1,scTo=1,state='raw',active=-1,held=null,raf=0,auto=[],un=0,seed=1;
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const factor=()=>size/16;
const on=()=>[...new Set(pieces.concat(falling).map(p=>p.t))].sort((a,b)=>a-b);
function base(x,im,s){const w=N*s;x.drawImage(im,C-w/2,C-w/2,w,w)}
function sprite(x,atlas,p,s,k=1,lift=0){const c=atlas.width/12,w=CELL*k;x.drawImage(atlas,((p.t&1)*6+p.v)*c,(p.t>>1)*c,c,c,C+p.x*U*s-w/2,C+p.y*U*s-w/2-lift,w,w)}
function composeRaw(s=sc){rawX.clearRect(0,0,N,N);base(rawX,img.raw,s);for(const p of pieces)sprite(rawX,img['toppings-raw'],p,s)}
function composeBaked(){bakX.clearRect(0,0,N,N);base(bakX,img.baked,sc);for(const p of pieces)sprite(bakX,img['toppings-baked'],p,sc);base(bakX,overC,sc)}
/* each piece takes the emptiest of a few spots, the way a cook fills the gaps */
function spread(t,lot=pieces.concat(falling)){const f=factor(),n=Math.max(4,Math.round(MANY[t]*(.35+.65*f*f))),o=[],R=.79;
  for(let i=0;i<n;i++){let best,bd=-1;for(let j=0;j<16;j++){const a=rnd()*6.2832,q=R*Math.sqrt(rnd()),x=q*Math.cos(a),y=q*Math.sin(a);let d=9;for(const p of o)d=Math.min(d,Math.hypot(p.x-x,p.y-y)*.62);for(const p of lot)if(p.t!==18)d=Math.min(d,Math.hypot(p.x-x,p.y-y));if(d>bd){bd=d;best={t,v:rnd()*6|0,x,y}}}o.push(best)}
  return o}
function toss(ts,now=performance.now()){let d=0;for(const t of ts){const o=spread(t);o.forEach((p,i)=>{p.at=now+d+i*(ts.length>1?16:24)});falling.push(...o);d+=ts.length>1?190:0}
  if(calm){pieces.push(...falling);falling=[];composeRaw()}wake()}
function view(now){cx.clearRect(0,0,N,N);
  if(state==='done'){cx.drawImage(bakC,0,0);return}
  cx.drawImage(rawC,0,0);
  if(un>0){cx.globalAlpha=un;cx.drawImage(bakC,0,0);cx.globalAlpha=1}
  for(const p of falling){const k=(now-p.at)/430;if(k<0)continue;const h=(1-k)*(1-k)*(1-k*.3);cx.globalAlpha=Math.min(1,k*5);sprite(cx,img['toppings-raw'],p,sc,1+h*1.5,h*170)}
  cx.globalAlpha=1;
  if(held&&active>=0&&state==='raw'){cx.globalAlpha=.95;sprite(cx,img['toppings-raw'],{t:active,v:held.v,x:held.x,y:held.y},1,1.22,16);cx.globalAlpha=1}}
function tick(now){raf=0;let busy=false;
  if(state==='bake'){bakeFrame(now);return}
  if(Math.abs(scTo-sc)>.001){sc+=(scTo-sc)*.22;if(Math.abs(scTo-sc)<=.001)sc=scTo;composeRaw();busy=true}
  if(un>0){un=Math.max(0,un-.07);busy=true}
  if(falling.length){const keep=[];for(const p of falling){if(now-p.at>=430){pieces.push(p);sprite(rawX,img['toppings-raw'],p,sc)}else keep.push(p)}falling=keep;busy=true;if(!keep.length)say()}
  view(now);if(busy)wake()}
const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};
/* the oven: a small shader melts the shreds, blows bubbles through the cheese, then browns it */
let gl,loc,tex=[],glc;
function initGL(){glc=document.createElement('canvas');glc.width=glc.height=Math.min(N,Math.max(480,Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1))));gl=glc.getContext('webgl2',{premultipliedAlpha:true,alpha:true,antialias:false});if(!gl)return false;
  const vs='#version 300 es\nin vec2 p;out vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}';
  const fs=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D A,B,M;uniform float k,t,s;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 bub(vec2 q,float g,float sp){vec2 id=floor(q*g),f=fract(q*g)-.5;float h=h1(id+g),h2=h1(id*1.7+3.1+g);float c=t*sp+h*7.;float ph=fract(c);float gate=step(.52,h1(id+floor(c)*1.37+g));vec2 ce=(vec2(h,h2)-.5)*.42;float R=.06+.27*smoothstep(0.,.75,ph);float life=1.-smoothstep(.78,.86,ph);vec2 d=f-ce;float r=length(d)/R;float w=(1.-smoothstep(.9,1.,r))*life*gate;
 return vec3(d/g*w,w*(smoothstep(.55,1.,r)*-.10+.34*(1.-smoothstep(0.,.34,length(d/R-vec2(-.34,-.38))))));}
void main(){vec2 c=(u-.5)*2.24/s;float r=length(c);float n=texture(M,c/2.24+.5).r;
 float w=clamp(k*1.9-.55*n-.28*(1.-min(r,1.)),0.,1.4);
 float m1=smoothstep(.10,.34,w),m2=smoothstep(.52,1.02,w+.12*(n-.5));
 float act=smoothstep(.12,.35,k)*(1.-smoothstep(.86,1.,k));float cheese=1.-smoothstep(.78,.86,r);
 vec3 b1=bub(c+3.,9.,.62),b2=bub(c*1.03+7.,17.,.95);float am=act*cheese*m1*smoothstep(.42,.66,textureLod(B,u,1.5).g);
 vec2 wob=vec2(sin(c.y*17.+t*3.1+n*9.),cos(c.x*15.-t*2.7+n*8.))*.0026*am;
 vec2 uv=u+wob-(b1.xy*.34+b2.xy*.3)*am*.45*s;
 vec4 a=textureLod(A,uv,1.7*smoothstep(0.,.3,w)),soft=textureLod(B,uv,2.3),full=texture(B,uv);
 vec3 pale=mix(soft.rgb,soft.a*vec3(1.,.86,.56),.20);vec4 mel=vec4(mix(pale,full.rgb,.45),full.a);mel.rgb*=step(.001,full.a);
 vec4 q=mix(a,mel,m1);q=mix(q,full,m2);
 float lum=(b1.z+b2.z*.7)*am;q.rgb+=q.a*lum*vec3(1.,.9,.66);
 float oil=pow(max(0.,sin((c.x*.8+c.y)*3.2+n*7.-t*1.9)),14.)*am*.20;q.rgb+=q.a*oil*vec3(1.,.85,.55);
 float glow=smoothstep(0.,.16,k)*(1.-smoothstep(.88,1.,k));float edge=smoothstep(.55,1.02,r);
 q.rgb*=mix(vec3(1.),vec3(1.10,.93,.74),glow);q.rgb+=q.a*glow*edge*(.20+.05*sin(t*7.+c.x*5.))*vec3(1.,.36,.06);
 o=vec4(clamp(q.rgb,vec3(0.),vec3(q.a)),q.a);}`;
  const sh=(ty,src)=>{const x=gl.createShader(ty);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
  const prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,vs));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const p=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
  loc=Object.fromEntries(['k','t','s','A','B','M'].map(n=>[n,gl.getUniformLocation(prog,n)]));gl.uniform1i(loc.A,0);gl.uniform1i(loc.B,1);gl.uniform1i(loc.M,2);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);for(let i=0;i<3;i++)tex[i]=gl.createTexture();return true}
function up(i,src){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE)}
let b0=0,useGL=null;const BT=5600;
function bake(){if(state!=='raw')return;if(falling.length){pieces.push(...falling);falling=[]}sc=scTo;un=0;held=null;composeRaw();composeBaked();
  if(calm){finish();return}
  state=line.dataset.state='bake';line.classList.remove('hot');bakeB.textContent='Baking';bakeB.setAttribute('aria-disabled','true');say();
  try{if(useGL===null)useGL=initGL();if(useGL){up(0,rawC);up(1,bakC);up(2,img.melt);gl.viewport(0,0,glc.width,glc.height)}}catch(_){useGL=false}
  b0=0;wake()}
function bakeFrame(now){if(!b0)b0=now;const k=Math.min(1,(now-b0)/BT);cx.clearRect(0,0,N,N);
  if(useGL){gl.uniform1f(loc.k,k);gl.uniform1f(loc.t,(now-b0)/1000);gl.uniform1f(loc.s,sc);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);cx.drawImage(glc,0,0,N,N)}
  else{cx.drawImage(rawC,0,0);cx.globalAlpha=k*k*(3-2*k);cx.drawImage(bakC,0,0);cx.globalAlpha=1}
  if(k<1)wake();else finish()}
function finish(){state=line.dataset.state='done';bakeB.removeAttribute('aria-disabled');bakeB.textContent='Make another';void line.offsetWidth;line.classList.add('hot');view(0);say()}
function thaw(){if(state==='done'){state=line.dataset.state='raw';line.classList.remove('hot');composeRaw();un=calm?0:1;bakeB.textContent='Bake it';wake()}}
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
function say(){const t=on(),key=t.join();bins.forEach((b,i)=>b.setAttribute('aria-pressed',t.includes(i)));
  const k=OURS.findIndex(o=>[...o[1]].sort((a,b)=>a-b).join()===key);$$('.ours button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
  if(state==='bake'){sum.textContent='In the oven. Watch the cheese.';return}
  const nm=k>=0?`<b>${size}-inch ${OURS[k][0]}</b>: ${list(OURS[k][1].map(i=>NAMES[i]))}.`:t.length>9?`<b>${size}-inch pizza</b> with ${t.length} toppings.`:t.length?`<b>${size}-inch pizza</b> with ${list(t.map(i=>NAMES[i]))}.`:`<b>${size}-inch cheese pizza</b>. Pick a pan to add a topping.`;
  const add=t.reduce((s,i)=>s+(i>18?(size===16?5:3):(size===16?3:2)),0);
  sum.innerHTML=(state==='done'?'Out of the oven! ':'')+nm+(k<0&&t.length?` Toppings add $${add}.`:'')+(state==='done'?' Call it in: <a href="tel:+13364315878">(336) 431-5878</a>':'');
  cv.setAttribute('aria-label',(state==='done'?'Baked ':'Unbaked ')+size+'-inch pizza'+(t.length?' with '+list(t.map(i=>NAMES[i])):' with cheese'))}
const stopAuto=()=>{auto.forEach(clearTimeout);auto=[]};
function whenOut(){if(state!=='bake')return;if(raf)cancelAnimationFrame(raf);raf=0;finish()}
function drop(t){falling=falling.filter(p=>p.t!==t);pieces=pieces.filter(p=>p.t!==t);composeRaw()}
bins.forEach((b,i)=>b.onclick=()=>{if(!ready)return;stopAuto();whenOut();thaw();if(on().includes(i)){drop(i);if(active===i)active=-1}else{active=i;toss([i])}say();wake()});
$$('.ours button').forEach((b,i)=>b.onclick=()=>{if(!ready)return;stopAuto();whenOut();thaw();pieces=[];falling=[];composeRaw();active=OURS[i][1][1];toss(OURS[i][1]);say()});
$('#clear').onclick=()=>{if(!ready)return;stopAuto();whenOut();thaw();pieces=[];falling=[];active=-1;composeRaw();say();wake()};
$$('[name=size]').forEach(r=>r.onchange=()=>{size=+r.value;scTo=factor();pan.style.transform=`scale(${scTo})`;if(!ready)return;stopAuto();whenOut();
  if(state==='done'){sc=scTo;composeRaw();composeBaked();view(0)}else{if(calm){sc=scTo;composeRaw()}wake()}say()});
bakeB.onclick=()=>{if(!ready||state==='bake')return;stopAuto();if(state==='done'){thaw();pieces=[];active=-1;composeRaw();say();wake();return}bake()};
/* by hand */
let ready=false,down=false,last=null;
const at=e=>{const r=cv.getBoundingClientRect();return{x:((e.clientX-r.left)/r.width-.5)*2.24,y:((e.clientY-r.top)/r.height-.5)*2.24}};
const sprinkle=q=>{const s=scTo,x=q.x/s,y=q.y/s;if(Math.hypot(x,y)>.82)return;falling.push({t:active,v:rnd()*6|0,x:x+(rnd()-.5)*.03,y:y+(rnd()-.5)*.03,at:performance.now()-90});last=q;if(calm){pieces.push(falling.pop());composeRaw()}wake()};
const lay=q=>{if(!last||Math.hypot(q.x-last.x,q.y-last.y)>.17)sprinkle(q)};
cv.addEventListener('pointerdown',e=>{if(e.button||!ready||state==='bake')return;stopAuto();if(active<0){const o=on();active=o.length?o[o.length-1]:0}thaw();down=true;last=null;try{cv.setPointerCapture(e.pointerId)}catch(_){}lay(at(e))});
cv.addEventListener('pointermove',e=>{if(!ready)return;const q=at(e);if(e.pointerType==='mouse'&&active>=0&&state==='raw'&&Math.hypot(q.x,q.y)<1){held={...q,v:held?held.v:rnd()*6|0};cv.style.cursor='none';wake()}else{if(held){held=null;wake()}cv.style.cursor=''}if(down)lay(q)});
const upH=()=>{if(down){down=false;say()}};cv.addEventListener('pointerup',upH);cv.addEventListener('pointercancel',upH);cv.addEventListener('pointerleave',()=>{if(held){held=null;wake()}});
/* open on a real pizza being made */
load('pans').catch(()=>0).then(()=>document.querySelector('#rail').classList.add('in'));
Promise.all(['raw','toppings-raw','baked','toppings-baked','over','melt'].map(load)).then(()=>{const x=overC.getContext('2d');x.drawImage(img.over,0,0,N,N);x.globalCompositeOperation='source-in';x.drawImage(img.baked,0,0,N,N);
  sc=scTo;composeRaw();view(0);pie.classList.add('ready');ready=true;
  if(calm){for(const t of OURS[0][1])pieces.push(...spread(t));bake();return}
  auto.push(setTimeout(()=>{toss(OURS[0][1]);say()},500),setTimeout(bake,3300))}).catch(()=>{});
})();