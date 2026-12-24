(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* ---------- the note ---------- */
const msg=$('#msg'),items=[];let auto='';
function note(add,on=true){const i=items.indexOf(add);if(on&&i<0)items.push(add);if(!on&&i>=0)items.splice(i,1);
 const t=items.length?"I’d like to ask about "+(items.length>1?items.slice(0,-1).join(', ')+' and '+items.at(-1):items[0])+'.':'';
 if(auto&&msg.value.startsWith(auto))msg.value=(t+msg.value.slice(auto.length)).trimStart();else if(t)msg.value=t+(msg.value?' '+msg.value:'');auto=t}
$('#form').addEventListener('submit',e=>{e.preventDefault();let bad;for(const i of e.target.querySelectorAll('[required]')){const m=!i.value.trim();i.parentNode.classList.toggle('bad',m);i.setAttribute('aria-invalid',m);if(m&&!bad)bad=i}
 const d=$('#done');if(bad){d.textContent='Add your name and a phone or email.';bad.focus();return}d.innerHTML='This is a design preview. Please contact Gene’s Tire and Autocare Specialist at <span>910-994-3922</span>.'});

/* ---------- the shop: photo px are those of the 4656 x 3196 original ---------- */
const PW=4656,PH=3196,DX=1120,DY=1700,DW=1300,DH=1060;
const Q=[[[101,137],[506,205],[473,908],[53,957]],[[652,229],[913,268],[894,857],[623,886]],[[1022,286],[1203,317],[1194,821],[1009,842]]].map(q=>q.map(([x,y])=>[x+DX,y+DY]));
const BAY=[{t:'Brakes',p:"Grinding, squeaking, a pull to one side or a brake warning light? The team inspects every component of the braking system and makes the repairs.",m:'36-month, 36,000-mile warranty',ask:'brakes',alt:"Two of the Gene’s team under a red truck on the lift, looking at a brake disc"},
{t:'Oil change',p:'Most modern cars need one every 5,000 to 7,500 miles. Not sure? They will look under the hood and tell you if the oil is dirty.',m:'First-time customers: full synthetic for $69.99. See the offers for terms.',ask:'an oil change',alt:"One of the Gene’s team checking the oil under an open hood"},
{t:'A/C and heating',p:"Tell the front desk what it’s doing, and a technician will take it from there.",m:'Walk-ins are always welcome',ask:'my A/C',alt:"Two of the Gene’s team at the front desk"}];
/* homography that sends the unit square to four points, and helpers (row-major) */
const inv=m=>{const[a,b,c,d,e,f,g,h,i]=m,A=e*i-f*h,B=c*h-b*i,C=b*f-c*e,D=1/(a*A+d*B+g*C);return[A*D,B*D,C*D,(f*g-d*i)*D,(a*i-c*g)*D,(c*d-a*f)*D,(d*h-e*g)*D,(b*g-a*h)*D,(a*e-b*d)*D]};
const mul=(a,b)=>[0,1,2].flatMap(r=>[0,1,2].map(c=>a[r*3]*b[c]+a[r*3+1]*b[3+c]+a[r*3+2]*b[6+c]));
const sq=([[x0,y0],[x1,y1],[x2,y2],[x3,y3]])=>{const a=x1-x2,b=x3-x2,c=x0-x1+x2-x3,d=y1-y2,e=y3-y2,f=y0-y1+y2-y3,D=a*e-b*d,g=(c*e-b*f)/D,h=(a*f-c*d)/D;return[x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h,1]};
const ap=(m,x,y)=>{const w=m[6]*x+m[7]*y+m[8];return[(m[0]*x+m[1]*y+m[2])/w,(m[3]*x+m[4]*y+m[5])/w]};
const A=Q.map(q=>inv(sq(q)));

const shop=$('#shop'),cv=$('#gl'),pull=$('#pull'),grip=$('#grip'),board=$('#board'),cue=$('#cue'),words=$('#words'),bays=$$('.bay'),inside=$('#inside');
let W=0,H=0,D=1,s=.3,px=0,py=0,T={x:0,y:0,w:1,h:1},phone=false,G=null,U={},ready=false,vis=true;
const ov=([x,y])=>[px+x*s,py+y*s];
const set=(k,v)=>shop.style.setProperty('--'+k,typeof v==='number'?v+'px':v);
function size(){W=shop.clientWidth;H=shop.clientHeight;phone=W<861;
 const seen=Math.min(H,innerHeight-shop.getBoundingClientRect().top-scrollY),low=phone&&seen<590;let band=false;
 if(phone){s=Math.min(Math.max(W/1500,(H-150)/3700),W/1390);px=-1085*s;py=seen-(low?2:112)-2670*s}
 else{s=Math.min(W/PW,(H-60)/2335);px=W-PW*s;if(px<180){px=0;s=W/PW}else{band=true;px=Math.max(px,390,W*.24);s=(W-px)/PW}
  py=-Math.max(Math.min(325*s,PH*s-H),0);if(2660*s+py>H-46)py=H-46-2660*s;if(PH*s+py<H)py=H-PH*s}
 shop.classList.toggle('band',band);set('px',phone?px:px);set('py',py);set('pw',PW*s);
 /* headline: on the sky, or on the wall panel when the window is wide and short */
 const free=phone?W-40:band?px-72:3120*s-48;set('h1',phone?Math.min(W*(low?.104:.116),60):band?Math.min(free/7.5,H*.105,76):clamp(free/11.4,34,92));words.style.width=phone?'':free+'px';
 const cta=$('#ctas');set('cx',Math.min(2510*s,3230*s-cta.offsetWidth));cta.style.bottom=phone&&!low?H-seen+18+'px':band?Math.max(H-seen,0)+34+'px':'';
 if(phone){const w=Math.min(W-40,H*.44,420);T={x:(W-w)/2,y:30,w,h:w};set('bx',12);set('by',T.y+T.h+16);set('bw',W-24)}
 else{const h=Math.min(H-170,W*.42);T={x:Math.max(W*.5-h-30,56),y:(H-h)*.52,w:h,h};const bw=Math.min(W-T.x-T.w-88,540);set('bx',T.x+T.w+56);set('bw',bw)}
 set('tx',T.x);set('ty',T.y);set('tw',T.w);
 D=Math.min(devicePixelRatio||1,2)*Q1;const cw=Math.round(W*D),ch=Math.round(H*D);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
 bays.forEach((b,i)=>{const q=Q[i].map(ov);b.style.clipPath=`polygon(${q.map(([x,y])=>x.toFixed(1)+'px '+y.toFixed(1)+'px')})`});
 const a=ov(Q[phone?1:0][0]),c=ov(Q[phone?1:0][1]);set('qx',(a[0]+c[0])/2);set('qy',(a[1]+c[1])/2-(phone?26:34)*Math.max(.6,s/.31));place();kick()}
function place(){if(!phone&&!board.hidden)set('by',Math.max(20,T.y+(T.h-board.offsetHeight)/2))}

/* state: e = how far we have walked up to bay b; o = how far each door is up */
let b=0,next=-1,e=0,es=0,goal=0,o=[0,0,0],ov2=[0,0,0],want=[0,0,0],hov=-1,used=false,drag=null,clock=0,last=0,raf=0;
const kick=()=>{if(!raf&&vis)raf=requestAnimationFrame(tick)};
function fill(i){const d=BAY[i];$('#bt').textContent=d.t;$('#bp').textContent=d.p;$('#bm').textContent=d.m;inside.src=`assets/in-${i+1}.webp`;inside.alt=d.alt;const has=items.includes(d.ask);$('#ask').textContent=has?'In your note':'Add to my note';$$('#tabs button').forEach((t,k)=>t.setAttribute('aria-pressed',k===i))}
function go(i,focus){used=true;cue.classList.remove('on');hov=-1;
 if(!board.hidden&&i===b&&goal){want[i]=want[i]>.5?0:TOP;kick();return}
 want=[0,0,0];fill(i);shop.classList.add('in');board.hidden=false;pull.hidden=!ready;inside.hidden=ready;place();requestAnimationFrame(()=>board.classList.add('on'));
 if(RM||!ready){b=i;e=es=goal=1;o=[0,0,0];o[i]=want[i]=TOP}
 else if(e===0){b=i;goal=1}else{next=i;goal=0}
 aria();if(focus)setTimeout(()=>(ready?pull:$('#ask')).focus({preventScroll:true}),60);kick()}
function out(){bays[b].dataset.back='1';want=[0,0,0];next=-1;goal=0;board.classList.remove('on');pull.hidden=true;if(RM||!ready){e=es=0;o=[0,0,0];home()}kick()}
function home(){shop.classList.remove('in');setTimeout(()=>{if(!goal)board.hidden=true},350);const f=bays[b];if(f.dataset.back){delete f.dataset.back;setTimeout(()=>f.focus({preventScroll:true}),50)}}
const TOP=.9;
const aria=()=>{pull.setAttribute('aria-valuenow',Math.round(o[b]/TOP*100));pull.setAttribute('aria-valuetext',o[b]>.6?BAY[b].t+' bay open':o[b]<.1?'Closed':'Part way up')};
bays.forEach((x,i)=>{x.onclick=ev=>{if(!x.skip)go(i,ev.detail===0)};x.onpointerenter=ev=>{if(ev.pointerType==='mouse'){hov=i;kick()}};x.onpointerleave=()=>{if(hov===i)hov=-1;kick()};
 x.onpointerdown=ev=>{if(ev.button||ev.pointerType!=='mouse')return;x.skip=false;drag={id:ev.pointerId,y:ev.clientY,h:(Q[i][3][1]-Q[i][0][1])*s,i,o:o[i],m:0,far:1};x.setPointerCapture(ev.pointerId)};
 x.onpointermove=ev=>mv(ev);x.onpointerup=x.onpointercancel=x.onlostpointercapture=ev=>{if(!drag||drag.id!==ev.pointerId)return;const d=drag;drag=null;if(d.m){x.skip=true;setTimeout(()=>x.skip=false,60);if(o[i]>.22)go(i);else want[i]=0}kick()}});
function mv(ev){if(!drag||ev.pointerId!==drag.id)return;const dy=drag.y-ev.clientY;if(!drag.m&&Math.abs(dy)<5)return;if(!drag.m){drag.m=1;used=true;cue.classList.remove('on');pull.classList.add('held')}drag.to=clamp(drag.o+dy/drag.h,0,.97);if(RM)o[drag.i]=want[drag.i]=drag.to;kick()}
pull.onpointerdown=ev=>{if(ev.button||drag)return;pull.skip=false;drag={id:ev.pointerId,y:ev.clientY,h:T.h,i:b,o:o[b],m:0,to:o[b]};pull.setPointerCapture(ev.pointerId)};
pull.onpointermove=mv;for(const k of['touchstart','touchmove'])pull.addEventListener(k,ev=>ev.cancelable&&ev.preventDefault(),{passive:false});
pull.onpointerup=pull.onpointercancel=pull.onlostpointercapture=ev=>{if(!drag||drag.id!==ev.pointerId)return;const d=drag;drag=null;pull.classList.remove('held');
 if(d.m){want[b]=o[b]+ov2[b]*.12>.42?TOP:0;if(RM)o[b]=want[b]}else if(ev.type==='pointerup'){want[b]=want[b]>.5?0:TOP;if(RM)o[b]=want[b]}aria();kick()};
pull.onkeydown=ev=>{const k={ArrowUp:.18,ArrowRight:.18,ArrowDown:-.18,ArrowLeft:-.18}[ev.key];if(k)want[b]=clamp(want[b]+k,0,TOP);else if(ev.key==='Home')want[b]=0;else if(ev.key==='End')want[b]=TOP;else if(ev.key===' '||ev.key==='Enter')want[b]=want[b]>.45?0:TOP;else return;ev.preventDefault();if(RM)o[b]=want[b];aria();kick()};
shop.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&(goal||next>=0))out()});shop.addEventListener('dragstart',ev=>ev.preventDefault());
$('#back').onclick=out;$('#ask').onclick=()=>{const a=BAY[b].ask,had=items.includes(a);note(a,!had);$('#ask').textContent=had?'Add to my note':'In your note'};
$$('#tabs button').forEach((t,i)=>t.onclick=()=>{if(!(i===(next>=0?next:b)&&goal))go(i)});

const FS=`#version 300 es
precision highp float;uniform sampler2D P,B,R,I,L,S;uniform vec2 r;uniform mat3 M,A0,A1,A2;uniform vec3 o;uniform float e,k,b;out vec4 F;
vec3 l(vec3 c){return pow(c,vec3(2.2));}
vec3 photo(vec2 p){vec2 u=p/vec2(4656.,3196.);u=vec2(1.)-abs(vec2(1.)-abs(u));vec3 c=texture(P,vec2(clamp(u.x,.001,.999),max(u.y,.012))).rgb;if(u.y<.03)c=mix(textureLod(P,vec2(.35,.012),7.).rgb,c,smoothstep(.0,.03,u.y));
 vec2 d=(p-vec2(1120.,1700.))/vec2(1300.,1060.),g=smoothstep(vec2(0.),vec2(.03),d)*smoothstep(vec2(0.),vec2(.03),1.-d);float a=g.x*g.y;if(a>0.)c=mix(c,texture(B,d).rgb,a);return l(c);}
void main(){vec2 q=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);vec3 h=M*vec3(q,1.);vec2 p=h.xy/h.z;vec3 c=h.z>0.?photo(p):l(vec3(.35,.55,.82));vec3 cs=c;vec2 jx=dFdx(p),jy=dFdy(p);float fo=smoothstep(.45,1.,e);
 vec2 dl=(p-vec2(1120.,1700.))/vec2(1300.,1060.);float lamp=(dl.x>0.&&dl.x<1.&&dl.y>0.&&dl.y<1.)?texture(L,dl).r:0.;
 if(fo>0.&&h.z>0.){vec3 t=(b<.5?A0:b<1.5?A1:A2)*vec3(p,1.);vec2 u=t.xy/t.z,w=fwidth(u)*.75+1e-5,n=smoothstep(-w,w,u+.004)*smoothstep(-w,w,1.004-u);float in1=n.x*n.y;
  if(in1<1.){vec3 a=vec3(0.);for(int i=0;i<14;i++){float f=float(i)+.5,g=f*2.39996,d=sqrt(f/14.)*k*fo;vec2 z=(p+(jx*cos(g)+jy*sin(g))*d)/vec2(4656.,3196.);z=vec2(1.)-abs(vec2(1.)-abs(z));a+=l(textureLod(P,clamp(z,.001,.999),2.5*fo).rgb);}
   c=mix(mix(c,a/14.*mix(1.,.5,fo),min(fo*4.,1.)),cs,in1);}}
 if(h.z>0.)for(int i=0;i<3;i++){float op=o[i];if(op<.0004&&(lamp*fo<.001||abs(float(i)-b)>.5))continue;vec3 t=(i==0?A0:i==1?A1:A2)*vec3(p,1.);vec2 u=t.xy/t.z;vec2 w=fwidth(u)*.75+1e-5;if(u.x<-.03||u.x>1.03||u.y<-.02||u.y>1.02)continue;vec2 g=vec2(.011,.006)*min(op*12.,1.);
  vec2 ins=smoothstep(-w,w,u+g)*smoothstep(-w,w,1.-u+g);float v=u.y+op;
  vec3 d=l(texture(R,vec2((float(i)+clamp(u.x,.004,.996))/3.,clamp(v,.002,.998))).rgb);
  if(i==0)d*=mix(vec3(1.),vec3(.25,.36,.50),texture(S,u).r);
  d=mix(d,c,smoothstep(.05,.0,op)*(1.-lamp*fo));
  d*=mix(1.,.30,smoothstep(.10,.0,u.y)*min(op*6.,1.));d*=mix(.12,1.,smoothstep(1.,.984,v));d+=vec3(.05)*smoothstep(.978,.983,v)*smoothstep(.988,.984,v);
  vec2 iu=(vec2(u.x,u.y)-.5)*mix(.86,1.,e)+.5;vec3 n=l(texture(I,vec2((float(i)+clamp(iu.x,.003,.997))/3.,clamp(iu.y,.003,.997))).rgb);
  n*=mix(.62,1.03,e);n*=1.-.72*exp(-max(v-1.,0.)*mix(9.,16.,e));n*=mix(.45,1.,smoothstep(0.,.035,u.x))*mix(.6,1.,smoothstep(0.,.025,1.-u.x))*mix(.35,1.,smoothstep(0.,.09,u.y));
  float bw=fwidth(v)+1e-5;vec3 x=mix(d,n,smoothstep(-bw,bw,v-1.));float lm=lamp*step(.5,float(i))*step(float(i),1.5)*(1.-fo);c=mix(c,mix(x,cs,lm),ins.x*ins.y);}
 F=vec4(pow(c,vec3(1./2.2)),1.);}`;
const TOPO=8;
function draw(){const c=(i)=>{const q=Q[i].map(ov),t=[[T.x,T.y],[T.x+T.w,T.y],[T.x+T.w,T.y+T.h],[T.x,T.y+T.h]];return q.map((p,k)=>[mix(p[0],t[k][0],es),mix(p[1],t[k][1],es)])};
 const m=e===0?[1/s,0,-px/s,0,1/s,-py/s,0,0,1]:mul(sq(Q[b]),inv(sq(c(b))));/* screen -> photo */
 let M=mul(m,[1/D,0,0,0,1/D,0,0,0,1]);const[cx,cy]=[c(b)[0],c(b)[2]].reduce((a,v)=>[a[0]+v[0]/2,a[1]+v[1]/2],[0,0]);const w=M[6]*cx*D+M[7]*cy*D+M[8];M=M.map(v=>v/w);
 G.viewport(0,0,cv.width,cv.height);G.uniform2f(U.r,cv.width,cv.height);G.uniformMatrix3fv(U.M,true,M);G.uniform3fv(U.o,o);G.uniform1f(U.e,es);G.uniform1f(U.b,b);G.uniform1f(U.k,Math.min(T.w*.028,17)*D);G.drawArrays(G.TRIANGLES,0,3)}
let late=0,Q1=1;/* slow device: draw fewer pixels */
function tick(n){raf=0;late=n-last>42?late+1:0;if(late>5&&Q1>.4){Q1*=.72;late=0;size()}const dt=clamp((n-last)/1000,.001,.05);last=n;clock+=dt;let busy=false;
 if(e!==goal){const v=(next>=0||(!goal&&next<0))&&!goal?1/.75:1/1.15;/* door must be nearly shut before stepping back */
  if(goal||o[b]<.35)e=clamp(e+Math.sign(goal-e)*dt*v,0,1);es=ease(e);busy=true;
  if(goal&&e>.62&&!want[b]&&!drag&&!went){went=true;want[b]=TOP}
  if(e===0&&next>=0){b=next;next=-1;goal=1;went=false}else if(e===0)home()}
 if(e===0)went=false;
 for(let i=0;i<3;i++){let t=want[i];if(!goal&&e===0&&hov===i&&!drag)t=.13;if(!used&&i===demo&&e===0)t=Math.max(t,peek);
  if(drag&&drag.m&&drag.i===i){const p=o[i];o[i]+=(drag.to-o[i])*Math.min(1,dt*18);ov2[i]=mix(ov2[i],(o[i]-p)/dt,.4);busy=true;continue}
  const up=t>o[i],k=up?26:34,c=up?9.4:8.2;ov2[i]+=((t-o[i])*k-ov2[i]*c)*dt;o[i]+=ov2[i]*dt;if(o[i]<0){o[i]=0;ov2[i]*=-.22;if(Math.abs(ov2[i])<.12)ov2[i]=0}o[i]=Math.min(o[i],.97);
  if(Math.abs(t-o[i])<.0006&&Math.abs(ov2[i])<.004){o[i]=t;ov2[i]=0}else busy=true}
 if(drag)busy=true;
 if(goal){const h=T.h*(1-o[b])+(o[b]>.5?30:0);pull.style.height=Math.max(56,h)+'px';grip.textContent=o[b]>.5?'Pull down':'Pull up';pull.style.opacity=e<.97?0:1;grip.style.opacity=drag&&drag.m||e<.9?0:1;grip.style.marginBottom=o[b]>.5?Math.max(6,(T.h*(1-o[b])-grip.offsetHeight)/2+30)+'px':'14px'}
 if(ready)draw();shop.dataset.o=o[b].toFixed(3);shop.dataset.e=e.toFixed(3);if(busy)kick();else aria()}
let went=false,peek=0,demo=0;
new IntersectionObserver(x=>{vis=x[0].isIntersecting;last=performance.now();kick()}).observe(shop);
new ResizeObserver(size).observe(shop);document.fonts?.ready.then(size);
const load=u=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src='assets/'+u+'.webp'});
G=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});let prog;
if(G){const sh=(t,x)=>{const z=G.createShader(t);G.shaderSource(z,x);G.compileShader(z);return z};prog=G.createProgram();G.attachShader(prog,sh(G.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}'));G.attachShader(prog,sh(G.FRAGMENT_SHADER,FS));G.linkProgram(prog);
 const compiled=()=>new Promise((y,n)=>{const x=G.getExtension('KHR_parallel_shader_compile'),w=()=>{if(x&&!G.getProgramParameter(prog,x.COMPLETION_STATUS_KHR))return setTimeout(w,30);G.getProgramParameter(prog,G.LINK_STATUS)?y():n(G.getProgramInfoLog(prog))};w()});
 const tex=(u,i,mip)=>{const t=G.createTexture();G.activeTexture(G.TEXTURE0+u);G.bindTexture(G.TEXTURE_2D,t);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,i);for(const k of[G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,k,G.CLAMP_TO_EDGE);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,mip?G.LINEAR_MIPMAP_LINEAR:G.LINEAR);if(mip){G.generateMipmap(G.TEXTURE_2D);const a=G.getExtension('EXT_texture_filter_anisotropic');if(a)G.texParameterf(G.TEXTURE_2D,a.TEXTURE_MAX_ANISOTROPY_EXT,8)}};
 Promise.all(['shop','bays','doors','lamp','shadow','in-1','in-2','in-3'].map(load)).then(i=>compiled().then(()=>i)).then(i=>{G.useProgram(prog);G.bindVertexArray(G.createVertexArray());
  const c=document.createElement('canvas');c.width=2400;c.height=800;const x=c.getContext('2d');for(let k=0;k<3;k++)x.drawImage(i[5+k],k*800,0,800,800);
  tex(0,i[0],1);tex(1,i[1],1);tex(2,i[2],1);tex(3,c,1);tex(4,i[3]);tex(5,i[4]);
  for(const k of'P B R I L S r M A0 A1 A2 o e k b'.split(' '))U[k]=G.getUniformLocation(prog,k);['P','B','R','I','L','S'].forEach((k,j)=>G.uniform1i(U[k],j));A.forEach((m,j)=>G.uniformMatrix3fv(U['A'+j],true,m));
  ready=true;last=performance.now();size();draw();shop.classList.add('live');if(goal){pull.hidden=false;inside.hidden=true}
  if(!RM){demo=phone?1:0;setTimeout(()=>{if(!used){peek=.34;kick()}},450)}}).catch(x=>console.warn('still picture only',x))}
cv.addEventListener('webglcontextlost',ev=>{ev.preventDefault();ready=false;shop.classList.remove('live');if(goal){pull.hidden=true;inside.hidden=false}});
size();setTimeout(()=>{if(!used)cue.classList.add('on')},1500);

/* ---------- the tire ---------- */
{const PARTS=[['255',124.3,17.92,'255 mm','wide','How wide the tire is, in millimeters, from one side to the other.'],['/45',106.8,14.88,'45%','as tall as it is wide','How tall the side of the tire is, as a share of its width. A lower number is a thinner sidewall.'],['R',94.75,6.7,'Radial','construction','How the layers inside are built. Nearly every car tire today is a radial.'],['18',84.45,11.17,'18"','wheel','The size of the wheel it fits, in inches. This one has to match your wheel.'],['103',63.4,17.25,'1,929 lb','per tire','The load index. 103 is code for the most weight one tire can carry when properly inflated.'],['H',50.2,6.6,'130 mph','speed rating','A letter for the top speed the tire is rated for. It is a limit, not a suggestion.']];
 const t=$('#tire'),sp=$('#spin'),hot=$('#hot'),row=$('#size');let r=0,v=0,sel=-1,to=null,d=null,f=0,l=0;
 const pick=(i,turn)=>{if(i!==sel){sel=i;const p=PARTS[i];hot.style.setProperty('--c',90-p[1]+'deg');hot.style.setProperty('--w',p[2]/2+.35+'deg');$('#hn').textContent=p[3];$('#ht').textContent=p[4];$('#say').textContent=p[5];[...row.children].forEach((c,k)=>c.setAttribute('aria-pressed',k===i));t.setAttribute('aria-valuenow',i+1);t.setAttribute('aria-valuetext',`${p[0].replace('/','')}: ${p[3]} ${p[4]}`)}
  if(turn){const g=PARTS[i][1]-90;to=g+360*Math.round((r-g)/360);if(RM){r=to;to=null;sp.style.setProperty('--r',r+'deg')}else run()}};
 PARTS.forEach((p,i)=>{const c=document.createElement('button');c.type='button';c.textContent=p[0];c.setAttribute('aria-label',`${p[0].replace('/','')}, ${p[3]} ${p[4]}`);c.onclick=()=>pick(i,1);row.append(c)});
 const near=()=>{const a=((r%360)+540)%360-180;let k=-1,m=99;PARTS.forEach((p,i)=>{const q=Math.abs(p[1]-90-a);if(q<m){m=q;k=i}});return m<26?k:-1};
 const run=()=>{if(!f){l=performance.now();f=requestAnimationFrame(step)}};
 function step(n){f=0;const dt=clamp((n-l)/1000,.001,.034);l=n;let go=false;if(d)go=true;else if(to!==null){v+=((to-r)*60-v*13)*dt;r+=v*dt;if(Math.abs(to-r)<.05&&Math.abs(v)<.5){r=to;to=null;v=0}else go=true}else if(Math.abs(v)>6){r+=v*dt;v*=Math.exp(-dt*2.2);go=true;const k=near();if(k>=0)pick(k)}else{v=0;const k=near();if(k>=0)pick(k,1);else pick(sel,1)}
  sp.style.setProperty('--r',r.toFixed(3)+'deg');if(go||to!==null)run()}
 const ang=e=>{const b=t.getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)*180/Math.PI};
 t.onpointerdown=e=>{if(e.button)return;d={id:e.pointerId,a:ang(e),m:0,n:performance.now()};v=0;to=null;t.setPointerCapture(e.pointerId);t.classList.add('held')};
 t.onpointermove=e=>{if(!d||d.id!==e.pointerId)return;const a=ang(e);let x=a-d.a;x-=360*Math.round(x/360);if(!d.m&&Math.abs(x)<1.2)return;d.m=1;d.a=a;const n=performance.now();v=mix(v,x/Math.max(.004,(n-d.n)/1000),.35);d.n=n;r+=x;sp.style.setProperty('--r',r.toFixed(3)+'deg');const k=near();if(k>=0)pick(k)};
 t.onpointerup=t.onpointercancel=t.onlostpointercapture=e=>{if(!d||d.id!==e.pointerId)return;const q=d;d=null;t.classList.remove('held');v=clamp(v,-900,900);if(performance.now()-q.n>90)v=0;
  if(!q.m){const a=-ang(e),b=((a+r)%360+360)%360;let k=-1;PARTS.forEach((p,i)=>{if(Math.abs(p[1]-b)<p[2]/2+1)k=i});k>=0?pick(k,1):pick((sel+1)%6,1);return}
  if(RM){const k=near();pick(k<0?sel:k,1)}else run()};
 let g=null;t.addEventListener('touchstart',e=>{const f=e.touches[0];g={x:f.clientX,y:f.clientY,s:null}},{passive:true});t.addEventListener('touchmove',e=>{const f=e.touches[0];if(g.s===null)g.s=Math.abs(f.clientX-g.x)>Math.abs(f.clientY-g.y);if(g.s&&e.cancelable)e.preventDefault()},{passive:false});
 t.onkeydown=e=>{const k={ArrowRight:1,ArrowUp:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(k)pick(clamp(sel+k,0,5),1);else if(e.key==='Home')pick(0,1);else if(e.key==='End')pick(5,1);else return;e.preventDefault()};
 r=RM?0:-70;sp.style.setProperty('--r',r+'deg');pick(0);if(RM)pick(0,1);else new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){o.disconnect();if(!d&&to===null)pick(0,1)}},{threshold:.4}).observe(t);
 $('#mine').onclick=()=>note('new tires')}

/* ---------- tear-off tickets ---------- */
$$('.tk').forEach(t=>{let d=null,skip=false,x=0,y=0,vx=0,vy=0,f=0,l=0,fall=false;const em=t.querySelector('em'),hint=matchMedia('(hover:none)').matches?'Tap or pull sideways':'Pull to tear';em.textContent=hint;
 const put=()=>{t.style.setProperty('--dx',x.toFixed(1)+'px');t.style.setProperty('--dy',y.toFixed(1)+'px');t.style.setProperty('--ro',(x*.035+(t.classList.contains('off')?-2.2:0)).toFixed(2)+'deg')};
 const tear=()=>{const off=!t.classList.contains('off');t.classList.toggle('off',off);em.textContent=off?'In your note. Press to put it back':hint;note(t.dataset.say,off);$('#note').textContent=off?'Added to your note: '+t.dataset.say+'.':'Put back: '+t.dataset.say+'.';t.setAttribute('aria-pressed',off);if(RM){y=off?44:0;x=0;put();return}if(off)vy=Math.max(vy,420);run()};
 const run=()=>{if(!f){l=performance.now();f=requestAnimationFrame(step)}};
 function step(n){f=0;const dt=clamp((n-l)/1000,.001,.034);l=n;const ty=t.classList.contains('off')?44:0;vx+=(-x*150-vx*15)*dt;vy+=((ty-y)*150-vy*15)*dt;x+=vx*dt;y+=vy*dt;if(Math.abs(x)+Math.abs(y-ty)<.2&&Math.abs(vx)+Math.abs(vy)<3){x=0;y=ty;vx=vy=0}else run();put()}
 t.setAttribute('aria-pressed','false');
 t.onpointerdown=e=>{if(e.button)return;skip=false;d={id:e.pointerId,x:e.clientX-x,y:e.clientY-y,x0:e.clientX,y0:e.clientY,m:0,touch:e.pointerType!=='mouse'};if(!d.touch)t.setPointerCapture(e.pointerId)};
 t.onpointermove=e=>{if(!d||d.id!==e.pointerId)return;const ax=Math.abs(e.clientX-d.x0),ay=Math.abs(e.clientY-d.y0);if(!d.m&&(d.touch?ax<6||ax<ay:Math.hypot(ax,ay)<6))return;d.m=d.m||1;const off=t.classList.contains('off'),k=off?.5:d.touch?.45:.32;x=(e.clientX-d.x)*k;y=(e.clientY-d.y)*(d.touch?k*.4:k);if(!off&&Math.hypot(x,y)>26){skip=true;const q=d;tear();d=q;d.m=2}put()};
 const end=e=>{if(!d||d.id!==e.pointerId)return;if(d.m)skip=true;d=null;setTimeout(()=>skip=false,60);run()};t.onpointerup=t.onpointercancel=t.onlostpointercapture=end;
 let g=null;t.addEventListener('touchstart',e=>{const f=e.touches[0];g={x:f.clientX,y:f.clientY,s:null}},{passive:true});t.addEventListener('touchmove',e=>{const f=e.touches[0];if(g.s===null)g.s=Math.abs(f.clientX-g.x)>Math.abs(f.clientY-g.y);if(g.s&&e.cancelable)e.preventDefault()},{passive:false});
 t.onclick=()=>{if(!skip)tear()}});
})();
