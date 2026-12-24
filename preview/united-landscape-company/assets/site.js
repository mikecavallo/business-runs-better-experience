const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* Mow the lawn. A small map records where it is cut (red) and which way (green). A shader turns that map into turf. */
(()=>{
const box=$('lawn'),cv=$('turf'),fx=$('clip'),fg=fx.getContext('2d'),leaf=$('leaf');
const map=document.createElement('canvas'),mg=map.getContext('2d');
let W=0,H=0,D=1,deck=150,pos=[0,0],goal=null,raf=0,dirty=true,job=null,grow=0,bits=[],held=false,ready=false,last=0;
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});
let U={},tex=[];
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;uniform vec2 r;uniform float d;uniform sampler2D L,C,M;
void main(){vec2 p=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/d;vec2 R=r/d;
vec3 l=texture2D(L,p/720.).rgb;vec3 c=texture2D(C,p/560.).rgb;
vec3 n=texture2D(L,p/430.+.37).rgb;vec2 q=p+(n.gr-.3)*vec2(34.,30.)-vec2(3.,8.);
vec4 m=texture2D(M,q/R);float k=smoothstep(.38,.62,m.r+(l.g-.35)*.3);
float s=texture2D(M,(p+vec2(-9.,-17.))/R).r;float a=texture2D(L,p/2600.+.2).g;
float g=mix(.58,1.04,texture2D(M,(p+(n.gr-.3)*9.)/R).g);
vec3 cut=c*g*mix(vec3(.86,1.,.9),vec3(1.05,1.,.86),texture2D(M,p/R).g)*mix(.5,1.,s);
l*=.84+a*.5;gl_FragColor=vec4(mix(l,cut,k),1.);}`;
function setup(){if(!gl)return false;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return false;gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,gl.FLOAT,false,0,0);
 ['r','d','L','C','M'].forEach(n=>U[n]=gl.getUniformLocation(P,n));[U.L,U.C,U.M].forEach((u,i)=>gl.uniform1i(u,i));return true}
function put(i,src,rep){gl.activeTexture(gl.TEXTURE0+i);if(!tex[i])tex[i]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);if(rep)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,rep?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)}
const MS=.5;
function size(){const w=box.clientWidth,h=box.clientHeight;if(w==W&&h==H)return;const old=W?map.cloneNode():null;if(old)old.getContext('2d').drawImage(map,0,0);const ow=W,oh=H;W=w;H=h;D=Math.min(1.75,devicePixelRatio||1);deck=W<700?92:138;for(const c of[cv,fx]){c.width=W*D;c.height=H*D}map.width=W*MS;map.height=H*MS;mg.fillStyle='rgb(0,128,0)';mg.fillRect(0,0,map.width,map.height);if(old)mg.drawImage(old,0,0);
 if(ow)pos=[pos[0]*W/ow,pos[1]*H/oh];dirty=true;place()}
const place=()=>leaf.style.transform=`translate3d(${pos[0]}px,${pos[1]}px,0)`;
function cutTo(x,y){const dx=x-pos[0],dy=y-pos[1],n=Math.hypot(dx,dy);if(n<.5)return;const g=clamp(.5-(dy*.95-dx*.3)/n*.5,0,1);mg.strokeStyle=`rgb(255,${g*255|0},0)`;mg.lineWidth=deck*MS;mg.lineCap='round';mg.beginPath();mg.moveTo(pos[0]*MS,pos[1]*MS);mg.lineTo(x*MS,y*MS);mg.stroke();
 if(!calm)for(let i=Math.min(7,n/9);i>0;i--){const a=Math.atan2(dy,dx)+Math.PI/2+(Math.random()-.5)*.9,v=90+Math.random()*190;bits.push({x:x+Math.cos(a)*deck*.42,y:y+Math.sin(a)*deck*.42,vx:Math.cos(a)*v+dx*3,vy:Math.sin(a)*v+dy*3-50,r:Math.random()*6,t:0,l:.35+Math.random()*.4,c:['#4f8a2c','#7fae4a','#2f6a2a'][Math.random()*3|0]})}
 pos=[x,y];dirty=true;place()}
function frame(t){raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;
 if(job){let go=job.v*dt;while(go>0&&job.i<job.p.length){const q=job.p[job.i],d=Math.hypot(q[0]-pos[0],q[1]-pos[1]);if(d<=go){job.lift?pos=[q[0],q[1]]:cutTo(q[0],q[1]);job.lift=false;go-=d;job.i++}else{cutTo(pos[0]+(q[0]-pos[0])*go/d,pos[1]+(q[1]-pos[1])*go/d);go=0}}if(job.i>=job.p.length){const f=job.f;job=null;f&&f()}}
 else if(goal){const k=calm?1:1-Math.exp(-dt*17),nx=pos[0]+(goal[0]-pos[0])*k,ny=pos[1]+(goal[1]-pos[1])*k;cutTo(nx,ny);if(!held&&Math.hypot(goal[0]-nx,goal[1]-ny)<1)goal=null}
 if(grow>0){grow-=dt;mg.fillStyle=`rgba(0,128,0,${grow<=0?1:Math.min(1,dt*5)})`;mg.fillRect(0,0,map.width,map.height);dirty=true}
 if(dirty&&ready){dirty=false;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.r,cv.width,cv.height);gl.uniform1f(U.d,D);put(2,map,false);gl.drawArrays(gl.TRIANGLES,0,3)}
 fg.setTransform(D,0,0,D,0,0);fg.clearRect(0,0,W,H);bits=bits.filter(b=>(b.t+=dt)<b.l);for(const b of bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=260*dt;b.vx*=.96;fg.save();fg.translate(b.x,b.y);fg.rotate(b.r+b.t*9);fg.globalAlpha=Math.min(1,(b.l-b.t)*5);fg.fillStyle=b.c;fg.fillRect(-5,-1,10,2);fg.restore()}
 if(job||goal||grow>0||bits.length||dirty)kick()}
const kick=()=>raf||(raf=requestAnimationFrame(frame));
const used=()=>leaf.classList.add('used');
const xy=e=>{const r=box.getBoundingClientRect();return[clamp(e.clientX-r.left,0,W),clamp(e.clientY-r.top,0,H)]};
box.addEventListener('pointerdown',e=>{if(e.target.closest('.pats')||e.button)return;job=null;held=true;used();if(e.pointerType!='touch'||e.target.closest('.leaf')){goal=xy(e);kick()}try{box.setPointerCapture(e.pointerId)}catch{}});
box.addEventListener('pointermove',e=>{if(held){goal=xy(e);kick()}});
['pointerup','pointercancel'].forEach(t=>box.addEventListener(t,()=>held=false));
leaf.addEventListener('keydown',e=>{const k={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!k)return;e.preventDefault();job=null;goal=null;used();cutTo(clamp(pos[0]+k[0]*46,0,W),clamp(pos[1]+k[1]*46,0,H));kick()});
/* passes run right to left, up then down, like real mowing */
function passes(kind,from,to){const P=[],s=deck*.93,amp=kind=='wave'?W<700?26:62:0;let up=true;for(let x=from;x>to;x-=s,up=!up)for(let i=0;i<=28;i++){const u=up?1-i/28:i/28,y=-deck*.7+u*(H+deck*1.4);P.push([x+Math.sin(u*Math.PI*2)*amp,y])}return P}
function run(p,v,f){goal=null;if(calm){pos=p[0];p.forEach(q=>cutTo(q[0],q[1]));kick();f&&f();return}job={p,i:0,v,f,lift:true};kick()}
/* lifted: moves back without cutting */
function glide(){const a=pos,b=home(),t0=performance.now(),st=t=>{if(held||job||goal)return;const k=calm?1:clamp((t-t0)/650,0,1),e=1-(1-k)**4;pos=[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e];place();k<1&&requestAnimationFrame(st)};requestAnimationFrame(st)}
const home=()=>W<700?[W*.76,H*.66]:[W*.76,H*.5];
document.querySelector('.pats').onclick=e=>{const p=e.target.dataset.p;if(!p)return;used();if(p=='grow'){job=goal=null;grow=calm?.001:.9;kick()}else run(passes(p,W+(p=='wave'?20:-deck*.45),-deck),W<700?3600:6200,glide)};
const load=n=>{const i=new Image;i.src=`assets/${n}.webp`;return i.decode().then(()=>i)};
size();pos=home();place();new ResizeObserver(()=>{size();kick()}).observe(box);
Promise.all([load('long'),load('cut')]).then(([a,b])=>{if(!setup())return;put(0,a,true);put(1,b,true);ready=true;dirty=true;kick();
 const small=W<700;setTimeout(()=>{if(held||job)return;run(small?passes('wave',W+20,W*.5).map(p=>[p[0],Math.max(p[1],H*.62)]):passes('wave',W+20,W*.62),small?900:2300,glide)},calm?0:350)});
})();

/* Muhly grass: the photo bends where you brush it, more at the tips than at the roots. */
(()=>{
const box=$('plume'),cv=$('wind'),gl=!calm&&cv.getContext('webgl',{alpha:false,antialias:false});if(!gl){cv.remove();$('hint').remove();return}
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},P=gl.createProgram();
gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D I;uniform float t;uniform vec2 p,w;
float el(vec2 q,vec2 c,vec2 r){vec2 d=(q-c)/r;return smoothstep(1.,.15,dot(d,d));}
void main(){float tip=smoothstep(.66,.3,v.y);float m=el(v,vec2(.56,.38),vec2(.42,.27))*tip+el(v,vec2(.45,.2),vec2(.17,.1))*.35+el(v,vec2(.84,.28),vec2(.14,.1))*.3;
vec2 d=(v-p)*vec2(1.,1.3);float near=exp(-dot(d,d)*9.);
float s=sin(t*1.5+v.x*9.+v.y*5.)*.0045+sin(t*4.3+v.x*31.)*.0016*(1.+abs(w.x)*18.);
vec2 o=vec2(s+w.x*near,abs(w.x)*near*-.28+w.y*near*.4)*m;gl_FragColor=texture2D(I,v-o);}`));
gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)){cv.remove();$('hint').remove();return}gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(P,n),ut=U('t'),up=U('p'),uw=U('w');let on=false,ok=false,raf=0,last=0,w=[0,0],v=[0,0],f=[0,0],p=[.5,.4],pr=null;
const im=new Image;im.src='assets/muhly.webp';im.decode().then(()=>{gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);ok=true;kick()});
function fr(n){raf=0;if(!on||!ok)return;const dt=Math.min(.033,(n-last)/1000||.016);last=n;const W=Math.round(box.clientWidth*Math.min(1.75,devicePixelRatio||1)),H=Math.round(W*box.clientHeight/box.clientWidth);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}
 for(const i of[0,1]){v[i]+=((f[i]-w[i])*120-v[i]*7)*dt;w[i]+=v[i]*dt;f[i]*=Math.exp(-dt*5)}
 gl.viewport(0,0,W,H);gl.uniform1f(ut,n/1000);gl.uniform2f(up,p[0],p[1]);gl.uniform2f(uw,w[0],w[1]);gl.drawArrays(gl.TRIANGLES,0,3);kick()}
const kick=()=>raf||(raf=requestAnimationFrame(fr));
new IntersectionObserver(e=>{on=e[0].isIntersecting;on&&kick()}).observe(box);
box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect(),q=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];if(pr){f[0]=clamp(f[0]+(q[0]-pr[0])*1.2,-.1,.1);f[1]=clamp(f[1]+(q[1]-pr[1])*.7,-.06,.06);if(Math.abs(f[0])>.05)box.classList.add('used')}pr=q;p=q});
box.addEventListener('pointerleave',()=>pr=null);
})();

/* Services: pick what the property needs. The photo follows and the list carries into the form. */
(()=>{
const S=[['Mowing and edging','s-mow','A freshly mown lawn striped in waves beside a townhome'],['Mulch','s-mulch','A bed of fresh dark mulch curving past a community entrance sign'],['Pine straw','s-straw','A crew member in a United vest edging a pine straw bed'],['Seasonal color','s-color','Yellow and orange pansies outside a community pool'],['Palm trees','s-palm','Two palms over a bed of pansies and snapdragons, edged in pine straw'],['Planters','s-pots','Four tall planters of pink mandevilla']];
const MORE=['Pruning','Sod','Patios, walkways and fire pits'],on=new Set,box=$('svc'),chips=$('chips'),A=$('sa'),B=$('sb');let cur='s-palm',want=cur;
S.forEach(([n])=>{const b=document.createElement('button');b.type='button';b.dataset.n=n;b.setAttribute('aria-pressed','false');b.innerHTML=`<span>${n}</span><svg viewBox="0 0 18 18" aria-hidden="true"><path class="add" d="M9 2v14M2 9h14"/><path class="ok" d="M2.5 9.5l4.5 4.5 8.5-10"/></svg>`;box.append(b)});
[...S.map(s=>s[0]),...MORE].forEach(n=>{const b=document.createElement('button');b.type='button';b.dataset.n=n;b.textContent=n;b.setAttribute('aria-pressed','false');chips.append(b)});
async function show(n){const s=S.find(s=>s[0]==n);if(!s||s[1]==want)return;want=s[1];const i=new Image;i.src=`assets/${s[1]}.webp`;try{await i.decode()}catch{return}if(want!=s[1])return;A.src=`assets/${cur}.webp`;B.src=i.src;B.alt=s[2];cur=s[1];if(!calm)B.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:480,easing:'cubic-bezier(.23,1,.32,1)'})}
function flip(n){on.has(n)?on.delete(n):on.add(n);document.querySelectorAll('[data-n]').forEach(b=>b.setAttribute('aria-pressed',on.has(b.dataset.n)));$('go').textContent=on.size?`Request a quote for ${on.size} ${on.size>1?'services':'service'}`:'Request a quote';if(on.has(n))show(n)}
box.onclick=e=>{const b=e.target.closest('button');b&&flip(b.dataset.n)};chips.onclick=e=>{const b=e.target.closest('button');b&&flip(b.dataset.n)};
if(matchMedia('(hover:hover)').matches)box.addEventListener('pointerover',e=>{const b=e.target.closest('button');b&&show(b.dataset.n)});
$('f').addEventListener('submit',e=>{e.preventDefault();$('m').innerHTML='This is a design preview. Please contact United Landscape Company at <span>910-995-4260.</span>'});
})();
