(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cl=(v,a,b)=>Math.min(b,Math.max(a,v)),mixf=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
// menus
const nav=$('#menu'),bur=$('.burger'),subs=$$('.sub');
const shut=()=>{nav.classList.remove('open');bur.setAttribute('aria-expanded','false');subs.forEach(s=>{s.classList.remove('open');s.firstElementChild.setAttribute('aria-expanded','false')})};
bur.onclick=()=>{const o=nav.classList.toggle('open');bur.setAttribute('aria-expanded',o)};
subs.forEach(s=>s.firstElementChild.onclick=()=>{const o=!s.classList.contains('open');subs.forEach(x=>{x.classList.toggle('open',x===s&&o);x.firstElementChild.setAttribute('aria-expanded',x===s&&o)})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=nav.classList.contains('open');shut();if(o)bur.focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hasAttribute('data-ph'))e.preventDefault();else if(a&&nav.contains(a))shut();if(!e.target.closest('.bar'))shut()});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact Chaconia Realty at (910) 849-2988.'});

// Each room: camera yaw/pitch/roll and the distance to ceiling, back, left and right walls, solved from the
// corners in the photo and the lens (10mm on a 22.3mm sensor). Eye height is 1.5 units. to=[u,v] is what we walk toward.
const small=innerWidth<=860,LONG=10/22.3*1.5;
const R={
door:{n:'Front door',alt:'A yellow front door on a blue house',c:[.3433,-.0567,.0752],b:[1.8598,3.0807,2,1.3583],at:.36,atm:.275,to:[.29,.42],go:.34},
dining:{n:'Dining room',alt:'A dining room looking toward the kitchen',c:[.0012,-.1799,-.0067],b:[1.2871,6.3604,1.9724,1.7685],p:4.0726,pe:[.59,.402],at:.46,atm:.45,to:[.47,.42],go:.3},
kitchen:{n:'Kitchen',alt:'A kitchen with a doorway through to the living room',c:[-.0974,-.4831,-.0393],b:[1,2.0311,1.0223,2.2],s:[.3622],se:[.612,.5],at:.46,atm:.5,to:[.63,.36],go:.22},
living:{n:'Living room',alt:'A living room with a brick fireplace and sliding glass door',c:[-.346,-.0572,-.0038],b:[1.102,3.8801,4.4307,.795],at:.5,atm:.5,to:[.36,.48],go:.3},
bedroom:{n:'Bedroom',alt:'A bedroom with one dark blue wall',c:[-.8611,-.3512,-.015],b:[.4967,3.8613,2.9259,2.5],at:.5,atm:.6,to:[.72,.36],go:.2},
deck:{n:'Back deck',alt:'A red deck and fenced back yard',c:[.29,-.1812,-.1241],b:[1.4809,15.1995,.8486,2.751],at:.52,atm:.5,to:[.45,.45],go:.028},
yard:{n:'Back yard',alt:'The back of the blue house and its yard',c:[0,.0761,0],b:[8,8,14,14],at:.42,atm:.38,to:[.42,.5],go:.16}};
const keys=Object.keys(R),src=k=>`assets/${k}${small?'-m':''}.webp`;
const rot=([y,p,r])=>{const a=Math.cos(y),b=Math.sin(y),c=Math.cos(p),d=Math.sin(p),e=Math.cos(r),f=Math.sin(r);
 // rows of Ry*Rx*Rz
 const A=[[a,-b*d,b*c],[0,c,d],[-b,-a*d,a*c]];return A.map(q=>[q[0]*e+q[1]*f,-q[0]*f+q[1]*e,q[2]])};
const mv=(m,v)=>m.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]),tmv=(m,v)=>[0,1,2].map(i=>m[0][i]*v[0]+m[1][i]*v[1]+m[2][i]*v[2]);
function hit(r,o,d){let t=1e9;const w=[[1,d[1]<0?-1.5:r.b[0]],[2,d[2]>0?r.b[1]:-1e9],[0,d[0]<0?-r.b[2]:r.b[3]]];
 for(const[i,x]of w)if(Math.abs(d[i])>1e-6){const k=(x-o[i])/d[i];if(k>0&&k<t)t=k}
 if(r.p&&d[2]>0){const k=(r.p-o[2])/d[2],x=o[0]+d[0]*k,y=o[1]+d[1]*k;if(k>0&&k<t&&x<r.pe3[0]&&y<r.pe3[1])t=k}
 if(r.s){let k=(r.s[0]-o[0])/d[0];if(d[0]>0&&k>0&&k<t&&o[1]+d[1]*k<r.s[1])t=k;k=(r.s[1]-o[1])/d[1];if(d[1]<0&&k>0&&k<t&&o[0]+d[0]*k>r.s[0])t=k}
 return[o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t]}
const ray=(r,u,v)=>mv(r.m,[(u-.5)*1.5,.5-v,LONG]);
for(const k of keys){const r=R[k];r.m=rot(r.c);if(r.p){const d=ray(r,...r.pe),t=r.p/d[2];r.pe3=[d[0]*t,d[1]*t];}if(r.s){const d=ray(r,...r.se);r.s[1]=r.s[0]/d[0]*d[1]}r.t3=hit(r,[0,0,0],ray(r,...r.to))}
const uvOf=(r,q)=>{const c=tmv(r.m,q);return[c[0]/c[2]*LONG/1.5+.5,.5-c[1]/c[2]*LONG]};
// where the viewpoint is, and which part of the picture plane the window shows
function pose(r,t,asp,look){const e=ease(cl(t,0,1))*r.go,p=[r.t3[0]*e,r.t3[1]*e*.3,r.t3[2]*e];
 const h=asp>1.5?.5/asp*1.5:.5,w=h*asp,s=[((small?r.atm:r.at)-.5)*1.5,0];
 const c=tmv(r.m,[r.t3[0]-p[0],r.t3[1]-p[1],r.t3[2]-p[2]]),g=ease(cl(t,0,1))*.8;
 s[0]=mixf(s[0],c[0]/c[2]*LONG,g)+look;s[1]=mixf(0,c[1]/c[2]*LONG,g*.5);
 for(let i=0;i<9;i++){let dx=0,dy=0;for(const a of[-1,0,1])for(const b of[-1,0,1]){if(!a&&!b)continue;const q=uvOf(r,hit(r,p,mv(r.m,[s[0]+a*w,s[1]+b*h,LONG])));
  if(q[0]<0)dx=Math.max(dx,-q[0]);if(q[0]>1)dx=Math.min(dx,1-q[0]);if(q[1]<0)dy=Math.min(dy,q[1]);if(q[1]>1)dy=Math.max(dy,q[1]-1)}
  if(!dx&&!dy)break;s[0]+=dx*1.5;s[1]+=dy}
 return{p,s,w,h}}

const stage=$('#room'),view=$('#view'),first=$('#first'),stops=$$('.stop'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rail=$('.rooms');stops.forEach(s=>{const k=s.dataset.room,b=document.createElement('button');b.type='button';b.textContent=R[k].n;b.onclick=()=>s.scrollIntoView({behavior:still?'auto':'smooth',block:'start'});rail.append(b)});const btns=[...rail.children];
$('.strip').innerHTML=keys.map(k=>`<figure><img src="assets/${k}-m.webp" width="1080" height="720" loading="lazy" alt="${R[k].alt}"><figcaption>${R[k].n}</figcaption></figure>`).join('');

let gl,off,ctx,U,soft=false,tex={},imgs=null,W=0,H=0,geo=[];
const V='attribute vec2 a;varying vec2 q;void main(){q=a;gl_Position=vec4(a,0.,1.);}';
const F=`precision highp float;varying vec2 q;uniform sampler2D A,B;uniform mat3 ma,mb;uniform vec4 ba,bb,wa,wb;uniform vec3 oa,ob,pa,pb;uniform vec2 sa,sb;uniform float mx;const float L=${LONG.toFixed(6)};
vec3 room(sampler2D T,mat3 m,vec4 b,vec4 w,vec3 o,vec3 pn,vec2 s2){vec3 d=m*vec3(w.xy+q*w.zw,L);d+=vec3(equal(d,vec3(0.)))*1e-6;
vec3 far=vec3(d.x<0.?-b.z:b.w,d.y<0.?-1.5:b.x,b.y),k=(far-o)/d;if(d.z<=0.)k.z=1e6;float t=min(k.x,min(k.y,k.z));
if(pn.z>0.&&d.z>0.){float s=(pn.z-o.z)/d.z;vec3 h=o+d*s;if(s<t&&h.x<pn.x&&h.y<pn.y)t=s;}
if(s2.x>0.){float s=(s2.x-o.x)/d.x;if(d.x>0.&&s>0.&&s<t&&o.y+d.y*s<s2.y)t=s;s=(s2.y-o.y)/d.y;if(d.y<0.&&s>0.&&s<t&&o.x+d.x*s>s2.x)t=s;}
vec3 c=(o+d*t)*m;return texture2D(T,vec2(c.x/c.z*L/1.5+.5,.5-c.y/c.z*L)).rgb;}
void main(){vec3 c=room(A,ma,ba,wa,oa,pa,sa);if(mx>0.)c=mix(c,room(B,mb,bb,wb,ob,pb,sb),mx);gl_FragColor=vec4(c,1.);}`;
function start(){try{off=document.createElement('canvas');gl=off.getContext('webgl',{alpha:false,antialias:false});if(!gl)throw 0;
 const x=gl.getExtension('WEBGL_debug_renderer_info');soft=/swiftshader|llvmpipe|software/i.test(x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):'');
 const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);gl.attachShader(P,o)}
 gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw 1;gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 U=n=>gl.getUniformLocation(P,n);const c={};const u0=U;U=n=>c[n]||(c[n]=u0(n));gl.uniform1i(U('A'),0);gl.uniform1i(U('B'),1);ctx=view.getContext('2d',{alpha:false});
 off.addEventListener('webglcontextlost',plain);return true}catch(e){return false}}
function plain(){if(imgs)return;gl=null;view.remove();imgs=keys.map((k,i)=>{const m=new Image();m.src=src(k);m.alt='';m.className='r'+(i?'':' on');m.style.objectPosition=cl((( small?R[k].atm:R[k].at)-.5)*130+50,0,100)+'% 50%';stage.insertBefore(m,$('.rail'));return m});wake()}
function load(k,im){if(tex[k]||!gl)return;const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);tex[k]=t;wake()}
function fetchAll(i=1){if(i>=keys.length||!gl)return;const m=new Image();m.onload=()=>{(m.decode?m.decode():Promise.resolve()).catch(()=>{}).then(()=>{load(keys[i],m);fetchAll(i+1)})};m.onerror=()=>fetchAll(i+1);m.src=src(keys[i])}

function measure(){const r=stage.getBoundingClientRect();W=r.width;H=r.height-(small||innerWidth<=860?0:$('.rail').offsetHeight);view.style.height=first.style.height=H+'px';const y=scrollY;geo=stops.map(s=>{const b=s.getBoundingClientRect(),g=s.firstElementChild.getBoundingClientRect();return{t:b.top+y,h:b.height,g:g.height}});wake()}
const smooth=t=>cl(t,0,1);
function where(y){const v=innerHeight,ph=innerWidth<=860;let i=0,m=1;const ts=geo.map((g,j)=>{const top=g.t-y;let mm,t;
 if(ph){mm=j?smooth((v*.8-top)/(v*.3)):1;t=j?(v*.55-top)/(v*.55+g.g-64):(geo[0].t-64-top)/(g.g*1.1)+.02*0}
 else{mm=j?smooth((v*.72-top)/(v*.24)):1;t=j?(v*.6-top)/g.h:(geo[0].t-114-top)/(g.h*.8)}
 if(mm>0){i=j;m=mm}return t});return{i,m,ts}}
let sy=scrollY,look=0,lookT=0,hover=0,hoverT=0,run=false,last=0,idle=0,scale=1,cur=-1;
function wake(){idle=0;if(!run){run=true;last=performance.now();requestAnimationFrame(tick)}}
function put(n,k,t,asp,lk){const r=R[k],s=pose(r,t,asp,lk),m=r.m;gl.uniformMatrix3fv(U('m'+n),false,[m[0][0],m[1][0],m[2][0],m[0][1],m[1][1],m[2][1],m[0][2],m[1][2],m[2][2]]);gl.uniform4f(U('b'+n),...r.b);gl.uniform4f(U('w'+n),s.s[0],s.s[1],s.w,s.h);gl.uniform3f(U('o'+n),...s.p);gl.uniform3f(U('p'+n),r.p?r.pe3[0]:0,r.p?r.pe3[1]:0,r.p||0);gl.uniform2f(U('s'+n),r.s?r.s[0]:0,r.s?r.s[1]:0);gl.activeTexture(n==='a'?gl.TEXTURE0:gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[k])}
function draw(q,sharp){const base=Math.min(devicePixelRatio||1,1.6),k=sharp?base:base*scale,w=Math.max(2,Math.round(W*k)),h=Math.max(2,Math.round(H*k)),asp=W/H;
 if(off.width!==w||off.height!==h){off.width=w;off.height=h}const cw=Math.round(W*base),ch=Math.round(H*base);if(view.width!==cw||view.height!==ch){view.width=cw;view.height=ch}
 gl.viewport(0,0,w,h);const L=look+hover;let b=q.i,a=Math.max(0,b-1),m=ease(q.m);while(b&&!tex[keys[b]]){b--;m=1}a=Math.max(0,b-1);if(!tex[keys[a]])a=b;
 if(m>=1||a===b){put('a',keys[b],still?0:q.ts[b],asp,L);gl.uniform1f(U('mx'),0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[keys[b]])}
 else{put('a',keys[a],still?0:q.ts[a],asp,L);put('b',keys[b],still?0:q.ts[b],asp,L);gl.uniform1f(U('mx'),still?(m>.5?1:0):m)}
 gl.drawArrays(gl.TRIANGLES,0,3);ctx.drawImage(off,0,0,w,h,0,0,cw,ch);if(!view.style.opacity)view.style.opacity=1}
let slow=0;
function tick(n){const dt=Math.min(.1,(n-last)/1000);last=n;const y=scrollY,f=still?1:1-Math.exp(-dt*8);sy+=(y-sy)*f;look+=(lookT-look)*(still?1:1-Math.exp(-dt*12));hover+=(hoverT-hover)*(1-Math.exp(-dt*5));
 const mov=Math.abs(y-sy)>.4||Math.abs(lookT-look)>.0008||Math.abs(hoverT-hover)>.0008;if(!mov){sy=y;look=lookT;hover=hoverT;idle++}else idle=0;
 const q=where(sy),i=q.m>.5?q.i:Math.max(0,q.i-1);if(i!==cur){cur=i;btns.forEach((b,j)=>j===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));if(imgs)imgs.forEach((m,j)=>m.classList.toggle('on',j===i))}
 const seen=stage.getBoundingClientRect().bottom>0;
 if(gl&&tex.door&&seen){if(mov&&dt>.03){if(++slow>3&&scale>.36){scale*=.8;slow=0}}else slow=Math.max(0,slow-.5);draw(q,!mov&&idle>4)}
 if(mov||idle<6)requestAnimationFrame(tick);else run=false}
addEventListener('scroll',()=>{if(Math.abs(scrollY-sy)>innerHeight*.5)lookT=0;wake()},{passive:true});addEventListener('resize',measure);if(window.ResizeObserver)new ResizeObserver(measure).observe(stage);addEventListener('load',measure);if(document.fonts)document.fonts.ready.then(measure);
// look around: drag sideways, or move the mouse, or use the buttons
let d=null;const surf=$('#walk'),free=e=>!e.target.closest('.panel,.rail,a,button')&&(innerWidth<=860||e.clientX>stage.getBoundingClientRect().left);
surf.addEventListener('pointerdown',e=>{if(e.button||!free(e))return;d={x:e.clientX,l:lookT};stage.classList.add('drag');if(e.pointerType==='mouse')e.preventDefault()});
addEventListener('pointermove',e=>{if(d){lookT=cl(d.l-(e.clientX-d.x)/Math.max(300,H)*1.1,-.7,.7);wake()}else if(e.pointerType==='mouse'&&!still&&free(e)&&surf.contains(e.target)){const r=stage.getBoundingClientRect();hoverT=((e.clientX-r.left)/r.width-.5)*.12;wake()}});
for(const v of['pointerup','pointercancel'])addEventListener(v,()=>{d=null;stage.classList.remove('drag')});
$$('[data-look]').forEach(b=>b.onclick=()=>{lookT=cl(lookT+b.dataset.look*.2,-.6,.6);wake()});
measure();
const go=()=>{if(start()){if(soft)scale=.5;first.decode().catch(()=>{}).then(()=>{load('door',first);fetchAll()})}else plain()};
if(first.complete&&first.naturalWidth)go();else{first.addEventListener('load',go,{once:true});first.addEventListener('error',go,{once:true})}
window.walk={get state(){return{soft,scale,cur,sy,look,tex:Object.keys(tex).length,gl:!!gl}},pose,R};
})();
