(()=>{'use strict';
const $=s=>document.querySelector(s),scene=$('#scene'),view=$('#view'),lampB=$('#lamp'),sw=$('#switch'),still=$('#still');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(a)e.preventDefault()});
const mb=$('#mb'),menu=$('#menu');mb.onclick=()=>{const o=menu.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){mb.click();mb.focus()}});

/* The statue is lit in WebGL off screen, then each frame is copied to an ordinary canvas. */
const FS=`precision highp float;
uniform sampler2D ph,rl,mk,rmx,sf;uniform vec4 crop;uniform vec3 lp;uniform float on,lamp,t;varying vec2 v;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec3 ramp(float x){vec3 a=mix(vec3(.030,.012,.004),vec3(.36,.17,.025),smoothstep(0.,.34,x));a=mix(a,vec3(.98,.67,.16),smoothstep(.28,.72,x));return mix(a,vec3(1.,.95,.76),smoothstep(.7,1.,x));}
void main(){vec2 p=crop.xy+v*crop.zw;vec3 c=texture2D(ph,p).rgb,r=texture2D(rl,p).rgb,m=texture2D(mk,p).rgb;
float L=lum(c);vec3 N;N.xy=(r.rg-.502)*2.;N.z=sqrt(max(.04,1.-dot(N.xy,N.xy)));N=normalize(N);
vec2 q=vec2(p.x*1.5,p.y),l=vec2(lp.x*1.5,lp.y),d=l-q;float d2=dot(d,d);
float body=smoothstep(.12,.92,m.r);float n=hash(gl_FragCoord.xy);vec3 pl=texture2D(rmx,p).rgb;float halo=texture2D(sf,p).g;
/* metal */
vec3 Ld=normalize(vec3(d,lp.z));vec3 R=vec3(2.*N.z*N.xy,2.*N.z*N.z-1.);float a=max(dot(R,Ld),0.),nl=max(dot(N,Ld),0.);
float at=1./(1.+3.4*d2);
float k=.45+1.05*L;
float wide=pow(a,5.),mid=pow(a,22.),hot=pow(a,110.);
float rim=pow(1.-N.z,2.2)*max(dot(normalize(N.xy+1e-4),normalize(d+1e-4)),0.);
vec3 gold=ramp(clamp(L*(.22+1.25*nl*at)+wide*.42*at*k,0.,1.))*(.22+1.25*nl*at+.5*wide*at);
gold+=vec3(1.,.70,.24)*mid*.85*at*k+vec3(1.,.93,.74)*hot*1.35*at+vec3(1.,.55,.14)*rim*.30*at;
gold+=vec3(.55,.10,.03)*max(N.y,0.)*.10*L;
vec3 cl=mix(c,vec3(L*1.9,L*.16,L*.13),.55)*vec3(1.12,.8,.5);cl*=.10+1.5*nl*at;
vec3 st=mix(gold,cl,smoothstep(.3,.7,r.b));
/* room: wall and floor take the spill, and the statue throws a shadow away from the lamp */
float lift=mix(2.5,1.,smoothstep(.02,.52,p.x));
vec2 off=vec2(d.x/1.5,d.y)*.16;vec2 jt=(vec2(n,hash(gl_FragCoord.yx+7.))-.5)*.012;float sh=texture2D(sf,p+off+jt).g*.5+texture2D(sf,p+off*1.6-jt).b*.5;
float table=smoothstep(.885,.93,p.y)*smoothstep(.55,.6,p.x);
float fall=1./(1.+5.5*d2)*(1.-.80*sh*(1.-table*.6));
vec3 rm=pl*lift*vec3(1.12,.88,.62)*(.045+1.15*fall);
rm=mix(rm,rm*.05,m.b*.97);
float back=smoothstep(.925,.95,p.x)*(1.-table);rm*=1.-.72*back;
rm+=table*vec3(1.,.66,.22)*(.10+.5*L)*exp(-pow((q.x-l.x)*2.6,2.))*(.35+.65*at);
rm+=vec3(1.,.62,.2)*halo*.045*at;
/* bulb in the air */
float g2=d2*(1.);vec3 air=vec3(1.,.74,.38)*(.010/(g2+.012)*.20+.0011/(g2+.0011)*.35);
st*=mix(.55,1.,smoothstep(.5,1.,m.r));vec3 dark=mix(rm,st,body);
/* gym lights: fixtures strike from the back wall forward */
float dl=.10+.42*fract(floor(p.x*7.)*.618)+.12*p.x;
float s=on*1.9-dl;float f=s<=0.?0.:s<.10?.75:s<.16?.10:s<.24?.9:s<.29?.35:1.;
float room=smoothstep(.45,1.15,on*1.9-.25*p.x)*step(.001,on);
float flick=on>=1.?1.:mix(1.,.55+.45*step(.5,fract(on*13.)),step(on,.42));
vec3 full=c*mix(1.55,1.06,smoothstep(.0,.5,p.x));full=mix(full,mix(c,ramp(clamp(L*1.12+.05,0.,1.)),.62*(1.-smoothstep(.3,.7,r.b)))*1.04,body);
float gsh=(mid*.38+hot*.8)*at*lamp;full+=body*(1.-smoothstep(.3,.7,r.b))*vec3(1.,.85,.5)*gsh;
float sweep=on>=1.?0.:exp(-pow((p.x*1.1-p.y*.35-(on*2.6-1.55))*9.,2.));full+=body*(1.-r.b)*sweep*vec3(1.,.86,.5)*(.25+L)*.9;
vec3 o=mix(dark*lamp,full,room*flick);
o=mix(o,vec3(1.,.985,.94)*max(f,room*.95),m.b*step(.001,on)*.96*(1.-room*.9));
o+=air*lamp*mix(1.,.45,room);
o=o/(1.+max(max(o.r,max(o.g,o.b))-.86,0.)*.75);
gl_FragColor=vec4(pow(max(o,0.),vec3(.93))+(n-.5)*.012,1.);}`;
let gl,U,G,ready=false,W=0,H=0,crop=[0,0,1,1],scale=1,dirty=false,on=0,onT=0,lampI=1,seen=true,raf=0,slow=0;
const tall=()=>scene.clientWidth/scene.clientHeight<1;
/* lamp rest position, in photo coordinates */
const rest=()=>tall()?{x:crop[0]+crop[2]*.13,y:crop[1]+crop[3]*.285}:{x:.60,y:.31};
let L={x:.6,y:.31},T={...L},V={x:0,y:0},hold=false,moved=false;
const x2=view.getContext('2d');
function tex(i,im){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)}
function start(ims){G=document.createElement('canvas');gl=G.getContext('webgl',{antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:false});if(!gl)return false;
 const mk=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error('link');gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,gl.FLOAT,false,0,0);
 U=n=>gl.getUniformLocation(P,n);ims.forEach((im,i)=>{tex(i,im);gl.uniform1i(U(['ph','rl','mk','rmx','sf'][i]),i)});const u={};for(const n of['crop','lp','on','lamp','t'])u[n]=U(n);U=u;return true}
function size(){const w=scene.clientWidth,h=scene.clientHeight;W=w;H=h;const ar=w/h,pa=1.5;
 /* the still picture uses the same crop, so nothing jumps when the canvas takes over */
 if(ar>pa){const ch=pa/ar;crop=[0,(1-ch)*.42,1,ch]}else{const z=tall()?Math.min(1,.80+.0):1;const ch=tall()?.90:1,cw=ch*ar/pa;crop=[Math.max(0,Math.min(1-cw,tall()?.806-cw/2:1-cw)),0,cw,ch]}
 const dpr=Math.min(devicePixelRatio||1,2),max=1500*1000;let s=dpr*scale;s=Math.min(s,Math.sqrt(max/(w*h)));
 view.width=Math.round(w*dpr);view.height=Math.round(h*dpr);if(G){G.width=Math.max(2,Math.round(w*s));G.height=Math.max(2,Math.round(h*s));gl.viewport(0,0,G.width,G.height)}place();kick()}
const up=()=>{const q=Math.max(0,Math.min(1,(on-.12)/.42));return q*q*(3-2*q)};const sx=p=>[(p.x-crop[0])/crop[2]*W,(p.y-crop[1])/crop[3]*H-up()*((p.y-crop[1])/crop[3]*H+90)];
const px=(x,y)=>({x:crop[0]+x/W*crop[2],y:crop[1]+y/H*crop[3]});
function place(){const[x,y]=sx(L);lampB.style.transform=`translate(${x}px,${y}px)`}
function fixture(){if(up()>=1)return;/* cord, socket and cage of the work lamp */
 const k=view.width/W,[x,y]=sx(L),c=x2;c.save();c.scale(k,k);const ax=x+(V.x*-260),r=W<640?11:14;
 const hz=W<641?62:76,cg=(a,o)=>{const z=c.createLinearGradient(0,hz*.75,0,hz*1.5);z.addColorStop(0,`rgba(${a},0)`);z.addColorStop(1,`rgba(${a},${o})`);return z};c.strokeStyle=cg('5,3,2',1);c.lineWidth=4;c.beginPath();c.moveTo(ax,-10);c.quadraticCurveTo(x+(ax-x)*.25,y*.55,x,y-r*2.5);c.stroke();c.strokeStyle=cg('255,190,110',.32);c.lineWidth=1;c.beginPath();c.moveTo(ax+1.5,-10);c.quadraticCurveTo(x+(ax-x)*.25+1.5,y*.55,x+1.5,y-r*2.5);c.stroke();
 c.translate(x,y);c.rotate(Math.max(-.5,Math.min(.5,V.x*14)));
 c.fillStyle='#17100a';c.beginPath();c.roundRect(-r*.62,-r*2.6,r*1.24,r*1.55,3);c.fill();c.fillStyle='rgba(255,196,120,.5)';c.fillRect(-r*.62,-r*1.35,r*1.24,1.5);
 const off=on>.2,g=c.createRadialGradient(0,0,0,0,0,r*1.05);g.addColorStop(0,off?'#b9a88c':'#fff');g.addColorStop(.55,off?'#8d7c62':'#fff6dc');g.addColorStop(1,off?'#5b4c38':'#ffcf7a');c.fillStyle=g;c.beginPath();c.moveTo(-r*.5,-r*1.1);c.bezierCurveTo(-r*.55,-r*.7,-r,-r*.5,-r,r*.12);c.arc(0,r*.12,r,Math.PI,0,true);c.bezierCurveTo(r,-r*.5,r*.55,-r*.7,r*.5,-r*1.1);c.closePath();c.fill();
 c.strokeStyle='#2a1a0c';c.lineWidth=1.8;for(const e of[-1,-.36,.36,1]){c.beginPath();c.moveTo(e*r*.55,-r*1.1);c.bezierCurveTo(e*r*1.75,-r*.5,e*r*1.75,r*1.1,0,r*1.62);c.stroke()}
 c.beginPath();c.ellipse(0,r*.12,r*1.36,r*.3,0,0,7);c.stroke();c.restore()}
function draw(now){gl.uniform4f(U.crop,...crop);gl.uniform3f(U.lp,L.x,L.y-up()*(L.y-crop[1]+.12),.34);gl.uniform1f(U.on,on);gl.uniform1f(U.lamp,1-ease(Math.max(0,Math.min(1,(on-.04)/.34))));gl.uniform1f(U.t,now/1000);gl.drawArrays(gl.TRIANGLES,0,3);x2.imageSmoothingQuality='high';x2.drawImage(G,0,0,view.width,view.height);fixture()}
const ease=x=>x*x*(3-2*x);let last=0,swing=0,tests=0;const one=new Uint8Array(4);
function frame(now){raf=0;if(!ready||!seen)return;const dt=Math.min(50,now-(last||now-16))/16.7;last=now;let busy=false;
 if(swing>0&&!hold&&!moved&&!calm){swing-=dt/60;const r=rest(),k=Math.max(0,swing/5),s=Math.sin((5-swing)*2.6);T={x:r.x+s*(tall()?.055:.075)*k*Math.min(1,(5-swing)*2),y:r.y-Math.abs(s)*.012*k};busy=true}
 const e=calm?1:1-Math.pow(hold?.70:.86,dt),ox=L.x,oy=L.y;L.x+=(T.x-L.x)*e;L.y+=(T.y-L.y)*e;V.x+=((L.x-ox)/dt-V.x)*.3;V.y=0;
 if(Math.abs(T.x-L.x)+Math.abs(T.y-L.y)>.0004||Math.abs(V.x)>.0002)busy=true;else V.x=0;
 if(on!==onT){on=calm?onT:onT?Math.min(1,on+dt*.0125):Math.max(0,on-dt*.05);if(on!==onT)busy=true}
 const t0=performance.now();draw(now);if(tests<24){tests++;gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,one)}const cost=performance.now()-t0;
 if(tests<24&&cost>42&&scale>.36){if(++slow>1){scale*=.72;slow=0;tests=0;size()}}else slow=0;
 place();if(!view.classList.contains('on'))view.classList.add('on');if(busy)kick();else last=0}
function kick(){if(!raf&&ready&&seen)raf=requestAnimationFrame(frame)}
const lim=p=>({x:Math.max(crop[0]+.03*crop[2],Math.min(crop[0]+.97*crop[2],p.x)),y:Math.max(crop[1]+.13*crop[3],Math.min(crop[1]+(tall()?.6:.9)*crop[3],p.y))});
const at=e=>{const b=scene.getBoundingClientRect();T=lim(px(e.clientX-b.left,e.clientY-b.top));moved=true;swing=0;kick()};
const hero=$('#top');
hero.addEventListener('pointermove',e=>{if(onT)return;if(e.target.closest('header,.say a,.say button'))return;if(e.pointerType==='mouse'||hold)at(e)});
scene.addEventListener('pointerdown',e=>{if(!onT&&e.pointerType!=='mouse'){hold=true;at(e)}});
lampB.addEventListener('pointerdown',e=>{hold=true;lampB.setPointerCapture(e.pointerId)});
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>hold=false);
lampB.addEventListener('keydown',e=>{const s=.035,m={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];if(!m)return;e.preventDefault();T=lim({x:T.x+m[0],y:T.y+m[1]*1.5});moved=true;swing=0;kick()});
function lights(v){onT=v?1:0;sw.setAttribute('aria-pressed',!!v);lampB.disabled=!!v;hero.classList.toggle('lit',!!v);if(!ready)still.closest('picture').querySelectorAll('source,img').forEach(n=>{const a=n.srcset!==undefined&&n.tagName==='SOURCE'?'srcset':'src';n[a]=n[a].replace(v?'dark-':'lit-',v?'lit-':'dark-')});kick()}
sw.onclick=()=>lights(!onT);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){last=0;kick()}}).observe(scene);
new ResizeObserver(()=>{size();if(!moved){L={...rest()};T={...L};place();kick()}}).observe(scene);
size();
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>i.decode().then(()=>y(i),()=>y(i));i.onerror=n;i.src=s});
Promise.all(['gorilla','relief','masks','room','soft'].map(n=>load(`assets/${n}.webp`))).then(i=>{if(!start(i))return;if(onT)on=1;ready=true;if(!moved){L={...rest()};T={...L}}swing=calm||onT?0:5;size()}).catch(()=>{});

/* trophies turn as the page scrolls, and by drag, tap, or arrow keys */
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target._in=e.isIntersecting;if(e.isIntersecting){const s=e.target.querySelector('.spin');if(!s.style.backgroundImage)s.style.backgroundImage=`url(assets/t-${e.target.dataset.t}.webp)`;turn()}}),{rootMargin:'500px 0px'});
const cups=[...document.querySelectorAll('.cup')].map(el=>{const s=el.querySelector('.spin'),o={el,s,a:0,v:0,f:-1,scroll:0,g:false};el._o=o;io.observe(el);
 let lx=0,mv=0,lt=0;
 s.addEventListener('pointerdown',e=>{o.g=true;lx=e.clientX;mv=0;o.v=0;s.setPointerCapture(e.pointerId)});
 s.addEventListener('pointermove',e=>{if(!o.g)return;const d=e.clientX-lx;lx=e.clientX;mv+=Math.abs(d);o.a+=d*.055;o.v=d*.055;lt=performance.now();turn()});
 const end=()=>{if(!o.g)return;o.g=false;if(calm||performance.now()-lt>90)o.v=0;turn()};
 s.addEventListener('pointerup',()=>{const tap=mv<6;end();if(tap){if(calm)o.a+=6;else o.v=.9}turn()});s.addEventListener('pointercancel',end);
 s.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();o.a+=k;turn()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();if(calm)o.a+=6;else o.v=.9;turn()}});
 return o});
let tr=0;function turn(){if(!tr)tr=requestAnimationFrame(spin)}
function spin(){tr=0;let b=false;for(const o of cups){if(!o.el._in)continue;if(!calm){const r=o.el.getBoundingClientRect();o.scroll=(innerHeight*.55-r.top-r.height/2)/innerHeight*9}
 if(!o.g&&Math.abs(o.v)>.01){o.a+=o.v;o.v*=.965;b=true}
 const f=((Math.round(o.a+o.scroll)%24)+24)%24;if(f!==o.f){o.f=f;o.s.style.backgroundPosition=`${f%6*20}% ${(f/6|0)*100/3}%`}}if(b)turn()}
if(!calm)addEventListener('scroll',turn,{passive:true});turn();
/* 212 painted marks, one for each additional hour, in fives */
const tl=document.querySelector('#tally');let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,j=n=>(rn()-.5)*n;
let h='';for(let g=0;g<43;g++){const n=g<42?5:2;let q='';for(let i=0;i<n;i++){const d=i<4?`M${9+i*12+j(2.4)} ${7+j(4)}q${j(3)} 22 ${j(3)} ${46+j(4)}`:`M${2+j(2)} ${45+j(5)}q28 ${-12+j(5)} ${52+j(3)} ${-31+j(5)}`;q+=`<path pathLength="1" d="${d}" style="--i:${g*5+i}"/>`}h+=`<svg viewBox="0 0 58 60">${q}</svg>`}tl.innerHTML=h;
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){tl.classList.add('go');o.disconnect()}},{threshold:.25}).observe(tl);
const fm=document.querySelector('#form');fm.addEventListener('submit',e=>{e.preventDefault();document.querySelector('#note').textContent='This is a design preview. Please contact Outer Banks Sports Club at (252) 441-8361.'});
window.__obx={set(l,o){moved=true;swing=0;T={...l};L={...l};V.x=0;on=onT=o;size()},get state(){return{ready,scale,L,on}}};
})();
