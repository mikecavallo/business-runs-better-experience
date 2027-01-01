(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches,small=innerWidth<=700,sfx=small?'-s':'';
/* ---- the house ---- */
const stage=$('#stage'),cv=$('#c'),rooms=$$('.room'),names=['living room','kitchen','bedroom','bathroom'],on=[0,0,0,0];let cool=0,sea=0,touched=false;
const z=new Float32Array(9);/* 0 outside, 1-4 rooms, 5 trunk, 6 riser, 7 and 8 branches */
const st=$('#st'),all=$('#all');
function say(){const a=names.filter((_,i)=>on[i]),w=cool?'Cool':'Warm';st.textContent=!a.length?'Pick a room to send the air there.':a.length==4?`${w} air in every room.`:`${w} air is going to the ${a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:a[0]}.`;all.textContent=a.length==4?'Shut it off':'Whole house';rooms.forEach((b,i)=>b.setAttribute('aria-pressed',!!on[i]))}
function change(){say();if(flat)flat();else wake()}
rooms.forEach((b,i)=>b.onclick=()=>{touched=true;on[i]=on[i]?0:1;change()});
all.onclick=()=>{touched=true;const f=on.every(x=>x)?0:1;on.fill(f);change()};
$$('.seg button').forEach(b=>b.onclick=()=>{touched=true;cool=+b.dataset.s;$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x==b));$('#q').textContent=cool?'Hot house?':'Cold house?';if(!on.some(x=>x))on[0]=1;change()});
let flat=null,wake=()=>{};
function useFlat(){document.body.classList.add('flat');const R=rooms.map(b=>['left','top','width','height'].map(k=>parseFloat(b.style[k])));const L=[];
 for(const s of['winter','summer'])for(let i=0;i<5;i++){const d=document.createElement('div');d.className='rl';if(i<4){const[l,t,w,h]=R[i];d.style.clipPath=`inset(${t}% ${100-l-w}% ${100-t-h}% ${l}%)`}d.style.backgroundImage=`url(img/house-${s}${sfx}.webp)`;L.push(d);stage.insertBefore(d,rooms[0])}
 flat=()=>{const a=on.every(x=>x);L.forEach((d,k)=>{const s=k>4?1:0,i=k%5;d.classList.toggle('on',s==cool&&(i<4?!!on[i]:a))})};if(!touched)on[0]=1;say();flat()}
const gl=cv.getContext('webgl',{alpha:true,antialias:false,powerPreference:'high-performance'});
const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D W,S,I,Z,A;uniform float z[9],t,s,fl;uniform vec2 zs;
const vec3 G=vec3(.2627,.7451,.2824),K=vec3(.0392,.1176,.0627);
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float lev(float id){float r=z[0];for(int k=1;k<9;k++)r=mix(r,z[k],step(abs(id-float(k)),.5));return r;}
void main(){
 float id=floor(texture2D(Z,(floor(v*zs)+.5)/zs).r*255./28.+.5),arr=texture2D(A,v).r,L=lev(id);
 float w=n(v*vec2(26.,20.))*.6+n(v*vec2(70.,54.))*.4;
 float q=L*1.36-arr-w*.16;float a=smoothstep(0.,.1,q),b=smoothstep(.07,.3,q);
 vec4 c=mix(texture2D(W,v),texture2D(S,v),s);vec3 real=mix(G,c.rgb,c.a);
 vec3 o=mix(G,real,a);float ink=texture2D(I,v).r*.95;
 vec3 hot=mix(vec3(1.,.46,.1),vec3(.74,.93,1.),s);
 float band=a*(1.-b);o=mix(o,hot,band*.55*step(.5,id));o=mix(o,K,ink*(1.-b));
 if(id>4.5){float fr=id<5.5?9.:id<6.5?8.:4.;float x=arr*fr-t*(id<6.5?1.5:1.3)+w*.25;float ac=id>5.5&&id<6.5?v.x*150.:v.y*120.;float g=n(vec2(x*2.6,ac))*.65+n(vec2(x*5.2+9.,ac*2.1))*.35;g=smoothstep(.38,.72,g);o=mix(o,hot,(a*.3+g*.58*a)*mix(.95,.85,s));}
 if(id<.5&&z[0]>.01&&s<.99){float sn=0.;for(int k=0;k<3;k++){float f=float(k),sc=16.+f*9.;vec2 u=vec2(v.x*1.316*sc+sin(t*.5+f*2.+v.y*5.)*.5,v.y*sc-t*(1.5+f*.3));vec2 c2=floor(u);float r=h(c2+f*17.);vec2 d=fract(u)-.5-vec2(r-.5,h(c2+3.)-.5)*.6;sn+=smoothstep(.13,.05,length(d))*step(.62,r);}
  vec2 e=smoothstep(vec2(0.),vec2(.12),v)*smoothstep(vec2(0.),vec2(.12),1.-v);o=mix(o,vec3(.95,.97,1.),min(sn,1.)*.9*e.x*e.y*(1.-s)*a);}
 gl_FragColor=vec4(o,1.);}`;
function start(){const sh=(k,c)=>{const x=gl.createShader(k);gl.shaderSource(x,c);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');const pl=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
 const U=k=>gl.getUniformLocation(P,k),ut=U('t'),us=U('s'),uz=U('z[0]');
 const F=[['W','house-winter'+sfx+'.webp'],['S','house-summer'+sfx+'.webp'],['I','ink'+sfx+'.webp'],['Z','zone'+sfx+'.png'],['A','air.png']];
 Promise.all(F.map(([k,f])=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src='img/'+f}))).then(im=>{
  im.forEach((i,k)=>{gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);const m=k==3?gl.NEAREST:gl.LINEAR;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(U(F[k][0]),k)});
  gl.uniform2f(U('zs'),im[3].width,im[3].height);
  let Q=1,raf=0,last=0,T=0,vis=true,slow=0,cnt=0,still=false;
  const size=()=>{const r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2)*Q,w=Math.min(1800,Math.round(r.width*d)),h=Math.round(w*.76);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}};
  const go=(i,tg,sp,dt)=>{z[i]+=Math.max(-sp*1.6*dt,Math.min(sp*dt,tg-z[i]))};
  const step=dt=>{const up=on[2]||on[3],any=on.some(x=>x);go(5,any?1:0,.95,dt);if(!up||z[5]>.62)go(6,up?1:0,.95,dt);if(!on[2]||z[6]>.85)go(7,on[2],1.5,dt);if(!on[3]||z[6]>.85)go(8,on[3],1.5,dt);
   const feed=[z[5]>.8,z[5]>.5,z[7]>.85,z[8]>.85];for(let i=0;i<4;i++)if(!on[i]||feed[i])go(i+1,on[i],.52,dt);const full=z[1]+z[2]+z[3]+z[4]>3.6&&on.every(x=>x);go(0,full?1:0,.42,dt);sea+=Math.max(-dt*1.4,Math.min(dt*1.4,cool-sea));
   const tg=[full?1:0,...on,any?1:0,up?1:0,on[2],on[3]];return tg.some((x,i)=>Math.abs(x-z[i])>.002)||Math.abs(sea-cool)>.002};
  const draw=()=>{gl.uniform1fv(uz,z);gl.uniform1f(ut,T);gl.uniform1f(us,sea);gl.drawArrays(gl.TRIANGLES,0,3)};
  const fr=n=>{raf=0;const ms=n-last;last=n;const dt=Math.min(.05,ms/1000);
   if(ms<400&&ms>0){slow=slow*.85+ms*.15;if(++cnt>8&&slow>42&&Q>.36){Q*=.66;cnt=0;slow=20;size()}else if(cnt>8&&slow>60)still=true}
   const mv=step(still?Math.min(.12,ms/1000):dt);T+=dt;draw();if(vis&&(mv||(on.some(x=>x)&&!still)))raf=requestAnimationFrame(fr)};
  wake=()=>{if(RM){for(let i=0;i<400;i++)step(.05);size();draw();return}if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(fr)}};
  size();draw();document.body.classList.add('gl');
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)wake()}).observe(stage);addEventListener('resize',()=>{size();draw()});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);document.body.classList.remove('gl');useFlat()});
  if(RM){if(!touched)on[0]=1;say();wake()}else if(touched)wake();else setTimeout(()=>{if(!touched){on[0]=1;say();wake()}},900)
 }).catch(useFlat)}
try{if(!gl)throw 0;start()}catch(e){useFlat()}
/* ---- leaves on the grille ---- */
(()=>{const c=$('#f'),x=c.getContext('2d'),N=900,U=640,o=(N-U)/2,im={};let leaves=[],sp=[],ang=0,vel=0,raf=0,last=0,vis=false,ready=false,ptr=null,done=false;const fs=$('#fs'),btn=$('#clr');
 const ld=(k,s)=>new Promise(r=>{const i=new Image;i.onload=()=>{im[k]=i;r()};i.onerror=r;i.src='img/'+s});
 let seed=9;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const fill=()=>{leaves=[];for(let i=0;i<46;i++){const a=rnd()*6.283,r=Math.sqrt(rnd())*(i<36?235:330);leaves.push({x:N/2+Math.cos(a)*r,y:N/2+Math.sin(a)*r,r:rnd()*6.28,s:.62+rnd()*.42,k:i%8,vx:0,vy:0,w:0,a:1})}done=false;btn.textContent='Clear the leaves';fs.textContent='Brush the leaves off and the fan gets going.';$('ol li').classList.remove('ok')};
 const block=()=>leaves.filter(l=>l.a>.5&&Math.hypot(l.x-N/2,l.y-N/2)<262).length;
 const draw=()=>{x.clearRect(0,0,N,N);x.drawImage(im.base,o,o,U,U);x.save();x.translate(N/2,N/2);const bl=Math.min(5,1+Math.floor(vel*.55));for(let i=0;i<bl;i++){x.save();x.globalAlpha=1/(i+1);x.rotate(ang-i*vel*.011);x.drawImage(im.blade,-U/2,-U/2,U,U);x.restore()}x.restore();x.drawImage(im.guard,o,o,U,U);for(const l of leaves){if(l.a<=0)continue;x.save();x.globalAlpha=l.a;x.translate(l.x,l.y);x.rotate(l.r);x.scale(l.s,l.s);x.drawImage(sp[l.k],-100,-100);x.restore()}};
 const fr=n=>{raf=0;const dt=Math.min(.05,(n-last)/1000);last=n;const b=block(),tg=b>22?0:b>0?(22-b)/22*5:13;vel+=(tg-vel)*Math.min(1,dt*1.1);ang+=vel*dt;let mv=vel>.02||tg>0;
  for(const l of leaves){if(l.a<=0)continue;const dx=l.x-N/2,dy=l.y-N/2,d=Math.hypot(dx,dy)||1;if(vel>3.2&&d<300){const f=(vel-3)*46*dt;l.vx+=dx/d*f-dy/d*f*.6;l.vy+=dy/d*f+dx/d*f*.6;l.w+=f*.006}l.x+=l.vx*dt;l.y+=l.vy*dt;l.r+=l.w*dt;const k=Math.exp(-dt*1.9);l.vx*=k;l.vy*=k;l.w*=k;if(Math.abs(l.vx)+Math.abs(l.vy)>2)mv=true;if(d>345){l.a-=dt*1.8;mv=true}}
  if(!done&&b==0){done=true;btn.textContent='Drop more leaves';fs.textContent='Clear. Air can move again.';$('ol li').classList.add('ok')}
  draw();if(vis&&mv)raf=requestAnimationFrame(fr)};
 const wk=()=>{if(ready&&vis&&!raf){last=performance.now();raf=requestAnimationFrame(fr)}};
 const push=(px,py,vx,vy)=>{for(const l of leaves){const d=Math.hypot(l.x-px,l.y-py);if(d<92&&l.a>0){const f=1-d/120,sx=(l.x-px)*3+vx,sy=(l.y-py)*3+vy,m=Math.min(1,900/(Math.hypot(sx,sy)||1));l.vx+=sx*m*f;l.vy+=sy*m*f;l.w+=(vx*(l.y-py)-vy*(l.x-px))*-.00009+f*(l.k%2?2:-2)}}wk()};
 const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*N/r.width,(e.clientY-r.top)*N/r.height,e.timeStamp]};
 const clear=()=>{for(const l of leaves){const dx=l.x-N/2,dy=l.y-N/2,d=Math.hypot(dx,dy)||1;l.vx+=dx/d*560+260;l.vy+=dy/d*420-120;l.w+=(l.k%2?3:-3)}};
 c.onpointerdown=e=>{ptr=at(e);push(ptr[0],ptr[1],0,0)};c.onpointermove=e=>{const p=at(e);if(ptr&&(e.pointerType=='mouse'||e.buttons)){const dt=Math.max(8,p[2]-ptr[2])/1000;push(p[0],p[1],(p[0]-ptr[0])/dt*.5,(p[1]-ptr[1])/dt*.5)}ptr=p};c.onpointerleave=c.onpointercancel=()=>ptr=null;
 btn.onclick=()=>{if(!ready)return;if(done){fill();vel=RM?0:vel;if(RM)draw();else wk();return}if(RM){leaves.forEach(l=>l.a=0);done=true;btn.textContent='Drop more leaves';fs.textContent='Clear. Air can move again.';$('ol li').classList.add('ok');draw();return}clear();wk()};
 new IntersectionObserver((e,ob)=>{vis=e[0].isIntersecting;if(vis&&!ready){Promise.all([ld('base','fan-base.webp'),ld('blade','fan-blade.webp'),ld('guard','fan-guard.webp'),ld('leaf','leaves.webp')]).then(()=>{if(!im.base||!im.blade||!im.guard||!im.leaf)return;for(let i=0;i<8;i++){const k=document.createElement('canvas');k.width=k.height=200;const g=k.getContext('2d');g.shadowColor='rgba(8,20,12,.5)';g.shadowBlur=9;g.shadowOffsetX=5;g.shadowOffsetY=8;g.drawImage(im.leaf,(i%4)*200,(i>>2)*200,200,200,10,10,180,180);sp.push(k)}ready=true;fill();draw();wk()})}else if(vis)wk()},{rootMargin:'300px'}).observe(c)})();
/* ---- the map ---- */
(()=>{const bs=$$('.tw button'),gs=$$('.tn'),van=$('#van'),fl=van.firstElementChild,rt=$('#route'),ms=$('#ms'),T0=bs.find(b=>b.dataset.d=='0').dataset,home=[+T0.x,+T0.y];let raf=0;
 const put=(x,y,f)=>{van.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);fl.setAttribute('transform',`scale(${f<0?-1.25:1.25} 1.25)`)};put(home[0],home[1]+38,1);
 const pick=b=>{const i=b.dataset.i,x=+b.dataset.x,y=+b.dataset.y,d=+b.dataset.d;bs.forEach(k=>k.setAttribute('aria-pressed',k==b));gs.forEach(g=>g.classList.toggle('on',false));cancelAnimationFrame(raf);const g=gs.find(k=>k.dataset.i==i),f=x<home[0]?-1:1;
  const nm=b.textContent;ms.textContent=d?`${nm} is about ${d} miles from Troy.`:'Troy is home. The shop is at 888 N Main St.';if(!d){rt.setAttribute('d','');g.classList.add('on');put(home[0],home[1]+38,1);return}
  const mx=(home[0]+x)/2+(y-home[1])*.16,my=(home[1]+y)/2-(x-home[0])*.16,P=t=>[(1-t)*(1-t)*home[0]+2*t*(1-t)*mx+t*t*x,(1-t)*(1-t)*home[1]+2*t*(1-t)*my+t*t*y],end=()=>{g.classList.add('on')};
  const upto=t=>{let s='';for(let k=0;k<=24;k++){const p=P(t*k/24);s+=(k?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}rt.setAttribute('d',s);const q=P(t);put(q[0],q[1]+38,f)};
  if(RM){const r=$('.mm svg').getBoundingClientRect();if(r.top<60||r.bottom>innerHeight)$('.mm svg').scrollIntoView({block:'center'});upto(1);end();return}const M=$('.mm svg'),r=M.getBoundingClientRect(),hid=r.top<60||r.bottom>innerHeight&&r.top>innerHeight*.35;if(hid)M.scrollIntoView({block:r.height<innerHeight-120?'center':'start',behavior:'smooth'});const T=700+d*55,t0=performance.now()+(hid?450:0);const fr=n=>{let t=Math.max(0,Math.min(1,(n-t0)/T));t=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;upto(t);if(n-t0<T)raf=requestAnimationFrame(fr);else end()};raf=requestAnimationFrame(fr)};
 bs.forEach(b=>b.onclick=()=>pick(b));gs.forEach(g=>g.onclick=()=>pick(bs.find(b=>b.dataset.i==g.dataset.i)))})();
/* ---- small things ---- */
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){$('.rv').classList.add('hit');o.disconnect()}},{threshold:.35}).observe($('.rv'));
const bu=$('.burger'),nav=$('#nav'),shut=()=>{nav.classList.remove('open');bu.setAttribute('aria-expanded',false)};bu.onclick=()=>bu.setAttribute('aria-expanded',nav.classList.toggle('open'));
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hasAttribute('data-stay'))e.preventDefault();if(!e.target.closest('header')||a)shut()});document.addEventListener('keydown',e=>{if(e.key=='Escape')shut()});
$('#form').onsubmit=e=>{e.preventDefault();$('#msg').textContent='This is a design preview. Please contact Greenwell Heating and Cooling at 910-572-8181.'};
})();
