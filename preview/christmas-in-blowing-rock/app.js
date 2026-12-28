const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)'),top_=$('#top'),cv=$('#gl'),grab=$('#grab'),hint=$('#hint'),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
document.addEventListener('click',e=>{if(e.target.closest('[data-x]'))e.preventDefault()});
// menu
const mb=$('#mb'),nav=$('#nav'),sb=$('#sb'),sp=$('#sp'),shop=o=>{sp.classList.toggle('open',o);sb.setAttribute('aria-expanded',o)},menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);if(!o)shop(false)};
mb.onclick=()=>menu(!nav.classList.contains('open'));sb.onclick=()=>shop(!sp.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(sp.classList.contains('open')){shop(false);sb.focus()}else if(nav.classList.contains('open')){menu(false);mb.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('nav a'))menu(false)});
// search: this preview has no store behind it
$('#find').addEventListener('submit',e=>{e.preventDefault();$('#qo').textContent=$('#q').value.trim()?'This is a design preview, so the search does not run.':'Type what you are looking for.'});
// preview form: nothing is sent
$('#contact').addEventListener('submit',e=>{e.preventDefault();const F=[['#fn','#fne',v=>v.trim(),'Please enter your name.'],['#fe','#fee',v=>/^\S+@\S+\.\S+$/.test(v.trim()),'Please enter an email address like name@example.com.'],['#fq','#fqe',v=>v.trim(),'Please write your enquiry.']];let first=null;F.forEach(([i,o,ok,t])=>{const el=$(i),bad=!ok(el.value);$(o).textContent=bad?t:'';el.setAttribute('aria-invalid',bad);bad?el.setAttribute('aria-describedby',o.slice(1)):el.removeAttribute('aria-describedby');if(bad&&!first)first=el});$('#done').textContent=first?'':'This is a design preview. Please contact Christmas in Blowing Rock at 800.213.9696.';if(first)first.focus()});
// a name on the ornament: the lettering shrinks to fit the lawn
const letter=(i,t,max,w)=>{const el=$(t),tp=el.firstElementChild;tp.textContent=$(i).value;let s=max;el.style.fontSize=s+'px';const n=tp.getComputedTextLength();if(n>w)el.style.fontSize=s*w/n+'px'},names=()=>{letter('#nm','#t1',46,262);letter('#yr','#t2',30,150)};['#nm','#yr'].forEach(i=>$(i).addEventListener('input',names));names();document.fonts&&document.fonts.ready.then(names);
// ornaments on the wire: each is a pendulum, pushed by the pointer and a little by scrolling
{const os=[...document.querySelectorAll('.o')].map(li=>({li,s:li.querySelector('.sw'),a:0,v:0,k:16+Math.random()*7})),box=$('#orn');let r=0,l=0,seen=false,sy=scrollY;const run=t=>{r=0;const dt=Math.min(.04,(t-l)/1000||.016);l=t;let live=false;os.forEach(o=>{o.v+=(-o.k*Math.sin(o.a)-o.v*.75)*dt;o.a+=o.v*dt;if(Math.abs(o.a)+Math.abs(o.v)>.002)live=true;else o.a=o.v=0;o.s.style.transform=`rotate(${o.a}rad)`});if(live&&seen)r=requestAnimationFrame(run)},go=()=>{if(!r&&seen&&!RM.matches){l=0;r=requestAnimationFrame(run)}};
box.addEventListener('pointermove',e=>{const o=os.find(o=>o.s.contains(e.target));if(!o)return;o.v=cl(o.v-cl(e.movementX,-30,30)*.028,-2.3,2.3);go()});box.addEventListener('pointerdown',e=>{const o=os.find(o=>o.s.contains(e.target));if(!o)return;const b=o.s.getBoundingClientRect();o.v+=e.clientX<b.left+b.width/2?-1.7:1.7;go()});
addEventListener('scroll',()=>{const d=scrollY-sy;sy=scrollY;if(seen){os.forEach((o,i)=>o.v=cl(o.v+cl(d,-60,60)*.0022*(i%2?1:-1),-1,1));go()}},{passive:true});new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(box)}
// ---- the globe. Rendered layers, turned and lit live; the snow is simulated.
const HD=`#version 300 es
precision highp float;`,VS=HD+`in vec2 a;void main(){gl_Position=vec4(a,0,1);}`,
CM=`uniform sampler2D Bg,Sn,Ba,Li,De,Bs,Sh;uniform vec2 R,O;uniform vec4 V;uniform float A,S,T,L,U,E;uniform vec2 Y;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 ro(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
vec3 bg(vec2 q,float l){vec2 f=(q-V.xy)/V.zw;f=1.-abs(1.-mod(f,2.));vec3 c=textureLod(Bg,vec2(f.x,1.-f.y),l).rgb;return c*c;}
vec4 tx(sampler2D s,vec2 q){vec2 u=vec2(q.x/2.04+.5,.5-q.y/2.04);vec4 c=texture(s,u);c.rgb*=c.rgb;return c;}
vec4 base(vec2 q,float l){vec2 u=vec2(q.x/2.4+.5,(-.3-q.y)/1.0);if(u.y<0.||u.y>1.||u.x<0.||u.x>1.)return vec4(0);vec4 c=textureLod(Bs,u,l);c.rgb*=c.rgb;return c;}
vec3 tone(vec3 c){c=max(c,0.);return sqrt(1.-exp(-c*1.55));}`,
F1=HD+CM+`out vec4 o;void main(){vec2 px=gl_FragCoord.xy,p=(px-O)/S;float r=length(p);vec3 c=bg(px,0.);
 float up=E; // 1 when it stands on the table
 vec2 s=(p-vec2(.05,-1.08))/vec2(1.36,.20);c*=1.-.86*exp(-pow(dot(s,s),1.4)*1.1)*up-.25*(1.-up)*exp(-dot((p+vec2(0,1.5))/vec2(1.8,.3),(p+vec2(0,1.5))/vec2(1.8,.3)));
 float fy=-2.03-p.y;if(p.y<-.93&&p.y>-1.75){vec4 b=base(vec2(p.x,fy),2.2+(-.93-p.y)*3.);c=mix(c,c*.5+b.rgb*.42,b.a*up*exp(-(-.97-p.y)*4.));vec2 k=vec2(p.x,(p.y+1.5)*1.);c+=vec3(1.,.5,.2)*.05*L*up*exp(-k.x*k.x*2.-abs(p.y+1.35)*3.);}
 if(r<1.){vec2 q=ro(p,-A);float z=sqrt(1.-r*r);
  // the room seen through the ball: upside down, bent hard at the rim
  vec2 e=-p*(1.05+1.5*pow(r,5.));c=bg(O+e*S*1.15+vec2(0,S*.35),2.2)*.72+vec3(.012,.028,.03);
  float d=texture(De,vec2(q.x/2.04+.5,.5-q.y/2.04)).r;vec2 w=q+ro(Y,-A)*(d-.42)*z;w*=min(1.,.995/max(length(w),.001));
  vec4 a=tx(Ba,w),b=tx(Sn,w);float k=smoothstep(0.,.28,U*1.28-(n(w*9.)*.6+n(w*31.)*.4)*(.55+.45*smoothstep(-.5,.6,w.y)));vec4 m=mix(a,b,k);
  vec3 li=tx(Li,w).rgb;float fl=ss_(w);vec3 g=m.rgb*vec3(.60,.70,.84)*.92+li*mix(.62,1.,k)*fl*1.75;
  c=mix(c,g/max(m.a,.001)*m.a,m.a);c+=vec3(1.,.55,.25)*.035*L*exp(-dot(w+vec2(0,.12),w+vec2(0,.12))*3.);
  c*=1.-.5*smoothstep(.86,1.,r);}
 o=vec4(tone(c),1);}`.replace('ss_(w)','L*(.82+.18*smoothstep(.0,.25,L*1.25-n(vec2(floor(w.x*7.),3.))))'),
F2=HD+CM+`out vec4 o;void main(){vec2 px=gl_FragCoord.xy,p=(px-O)/S;float r=length(p);vec3 c=vec3(0);float al=0.;
 float aa=1.5/S;if(r<1.+aa){float in_=smoothstep(1.+aa,1.-aa,r);vec2 q=p+Y*.10*(1.-r*r);vec3 s=tx(Sh,q).rgb;vec3 s2=tx(Sh,-p*1.18+vec2(0.,.05)).rgb*step(length(p*1.18),1.);
  float f=pow(r,9.);vec3 env=bg(O+normalize(p+1e-5)*S*(1.25+.5*(1.-r)),3.5);
  float ed=mix(.30,1.,smoothstep(.35,.9,r));c=s*ed*.95+s2*.16*ed+env*f*.9+vec3(.55,.8,.85)*.10*smoothstep(.955,.985,r)*smoothstep(1.,.985,r)*(1.+.8*p.y);al=.55*f;c*=in_;al*=in_;}
 vec2 q=ro(p,-A);vec4 b=base(q,0.);
 // light on the wood follows the room, not the globe
 float lt=.80+.35*dot(normalize(p+1e-5),normalize(vec2(-.5,.8)));vec3 bc=b.rgb*lt*1.15+b.rgb*vec3(1.,.5,.2)*1.4*L*smoothstep(-.75,-.45,q.y);
 c=c*(1.-b.a)+bc;al=al*(1.-b.a)+b.a;vec3 t=tone(c);o=vec4(t,max(al,0.));}`,
PV=HD+`in vec4 p;uniform vec2 R,O;uniform float S,A;out vec3 v;out float f;void main(){float rr=length(p.xy),d=p.z,x=rr;
 for(int i=0;i<6;i++){float z=sqrt(max(1.-x*x,.0004)),a=asin(min(x,.9995)),b=asin(min(x/1.22,1.));x=clamp(rr+(z-d)*tan(a-b),0.,.992);}
 vec2 q=rr>.0001?p.xy/rr*x:p.xy;v=vec3(q,d);f=p.w;gl_Position=vec4((O+q*S)/R*2.-1.,0,1);gl_PointSize=max(1.6,S*p.w*(1.+.35*d));}`,
PF=HD+`in vec3 v;in float f;uniform sampler2D De,Li;uniform float A,L,S;out vec4 o;void main(){vec2 g=gl_PointCoord*2.-1.;float r=dot(g,g);if(r>1.)discard;float c=cos(-A),s=sin(-A);vec2 q=vec2(c*v.x-s*v.y,s*v.x+c*v.y);vec2 u=vec2(q.x/2.04+.5,.5-q.y/2.04);
 float d=texture(De,u).r*2.-1.;float vis=d<-.98?1.:smoothstep(-.05,.02,v.z-d);vec3 l=textureLod(Li,u,4.).rgb;float a=(1.-r)*(1.-r*.4)*vis*(.66+.3*v.z);o=vec4((vec3(.80,.89,1.)*.92+l*L*.8)*a,a);}`;
let gl,P1,P2,P3,W=0,H=0,ok=false,R0=200,OX=0,OY=0,scale=1,ang=0,vel=0,fluid=0,drag=null,idle=9,lift=0,cover=.0,light=.25,yx=0,yy=0,tx_=0,ty_=0,vis=true,last=0,slow=0,tall=false,first=true;
const N=innerWidth<700?1300:2600,G=-.40,Q=new Float32Array(N*4),X=new Float32Array(N),Yy=new Float32Array(N),Z=new Float32Array(N),VX=new Float32Array(N),VY=new Float32Array(N),VZ=new Float32Array(N),RR=new Float32Array(N),SZ=new Float32Array(N),ST=new Uint8Array(N);
let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
for(let i=0;i<N;i++){let x,y,z;do{x=rn()*2-1;y=rn()*1.36-.38;z=rn()*2-1}while(x*x+y*y+z*z>.9);X[i]=x;Yy[i]=y;Z[i]=z;RR[i]=.80+.17*Math.sqrt(rn());SZ[i]=.013+.015*rn()*rn()+(rn()>.95?.010:0)}
// how high the street is at a spot, in globe space (x across, z toward us)
const roof=(x,z)=>{const a=Math.abs(x);if(z<-.72)return -.02;if(z<-.24&&a<.17)return -.10+.17*(1-a/.17)*.9;if(z<-.2&&a>.17&&a<.45)return -.08+.10*(1-Math.abs(a-.3)/.15);if(z<-.05&&a>.45&&a<.78)return -.15;return G+.01};
function shake(){if(!ok)return;vel+=(rn()>.5?1:-1)*5.2;for(let i=0;i<N;i++){ST[i]=0;VX[i]+=(rn()-.5)*2.4;VY[i]+=.7+rn()*2.1;VZ[i]+=(rn()-.5)*2.2}idle=0}
function sim(dt){const c=Math.cos(-ang),s=Math.sin(-ang),up=Math.cos(ang),dr=1-Math.exp(-dt*3.4);fluid+=(vel-fluid)*(1-Math.exp(-dt*(Math.abs(vel)>Math.abs(fluid)?2.6:.75)));let rest=0;
 for(let i=0;i<N;i++){let x=X[i],y=Yy[i],z=Z[i];
  if(ST[i]){ // lying on the street: goes with the globe, lets go when it tips
   if(up<.55||Math.abs(vel)>2.4){ST[i]=0;const j=rn()*.5;VX[i]=-vel*y*.7+(rn()-.5)*.5*j;VY[i]=vel*x*.7+(rn()-.5)*.5*j;VZ[i]=(rn()-.5)*.3}else{const a=vel*dt,ca=Math.cos(a),sa=Math.sin(a);X[i]=ca*x-sa*y;Yy[i]=sa*x+ca*y;rest++;continue}}
  const t=now_*.7,k=.10+Math.min(.5,Math.abs(fluid)*.16),fx=-fluid*y+k*Math.sin(y*5+t*1.3+z*3+i),fy=fluid*x+k*.7*Math.sin(x*6-t+z*4)-(.13+SZ[i]*7.2),fz=k*Math.cos(x*4+y*5+t*1.1+i*.7);
  VX[i]+=(fx-VX[i])*dr;VY[i]+=(fy-VY[i])*dr;VZ[i]+=(fz-VZ[i])*dr;x+=VX[i]*dt;y+=VY[i]*dt;z+=VZ[i]*dt;
  const r=Math.hypot(x,y,z),m=RR[i];if(r>m){const q=m/r,nx=x/r,ny=y/r,nz=z/r,vn=VX[i]*nx+VY[i]*ny+VZ[i]*nz;x*=q;y*=q;z*=q;if(vn>0){VX[i]-=vn*nx;VY[i]-=vn*ny;VZ[i]-=vn*nz}if(ny<-.55){const f=Math.exp(-dt*7);VX[i]*=f;VZ[i]*=f}}
  const lx=c*x-s*y,ly=s*x+c*y,hh=roof(lx,z);
  if(ly<hh){if(up>.6&&Math.abs(vel)<1.8){ST[i]=1;rest++}else{const d=hh-ly,ux=-Math.sin(ang),uy=Math.cos(ang),vn=VX[i]*ux+VY[i]*uy;x+=ux*Math.min(d,.05);y+=uy*Math.min(d,.05);if(vn<0){VX[i]-=vn*ux;VY[i]-=vn*uy}}}
  X[i]=x;Yy[i]=y;Z[i]=z}
 return rest/N}
let now_=0;
function motion(dt){if(RM.matches){vel=0;return}if(drag){const want=(drag.to-ang)/Math.max(dt,.008);vel+=(cl(want,-16,16)-vel)*.6;idle=0}else{idle+=dt;if(idle>2.4){const a=Math.atan2(Math.sin(ang),Math.cos(ang));vel+=(-a*9-vel*3.6)*dt}else vel*=Math.exp(-dt*1.5)}
 ang+=vel*dt;if(!drag&&idle>2.4&&Math.abs(Math.atan2(Math.sin(ang),Math.cos(ang)))<.002&&Math.abs(vel)<.01){ang=0;vel=0}}
const wrap=()=>Math.atan2(Math.sin(ang),Math.cos(ang));
function step(dt){now_+=dt;motion(dt);const n=dt>.02?2:1;let f=0;for(let i=0;i<n;i++)f=sim(dt/n);const want=f>.02?ss(.10,.82,f):0;cover+=(want-cover)*(1-Math.exp(-dt*(want<cover?3:1.1)));light+=((.18+.95*ss(.02,.7,cover))-light)*(1-Math.exp(-dt*1.2));const a=Math.abs(wrap());lift+=((drag||a>.03?0:1)-lift)*(1-Math.exp(-dt*7));tx_*=1;yx+=(tx_-yx)*(1-Math.exp(-dt*4));yy+=(ty_-yy)*(1-Math.exp(-dt*4))}
function lay(){W=top_.clientWidth;H=top_.clientHeight;tall=W/H<=1;const b=top_.getBoundingClientRect();if(tall){const s=$('.say'),t=s.offsetTop+s.offsetHeight+20,av=H-t-112;R0=Math.min(W*.385,av/2.2);OX=W/2;OY=t+R0+Math.max(0,(av-R0*2.2)*.4)}else{R0=Math.min(H*.335,W*.205);OX=W*.725;OY=H*.475}
 const g=R0*2.1;grab.style.cssText=`width:${g}px;height:${g}px;transform:translate(${OX-g/2}px,${OY-g/2}px)`;hint.style.transform=`translate(${OX}px,${OY+R0*1.17+(tall?9:0)}px) translate(-50%,0)`;
 const d=Math.min(devicePixelRatio||1,2)*scale;cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
// keep the whole globe in the picture when the wide base swings round
let PX=0,PY=0,PR=1;const BC=[[-1.13,-1.17],[1.13,-1.17],[-1.15,-1.0],[1.15,-1.0]];
function place(){const c=Math.cos(ang),s=Math.sin(ang);let x0=-1,x1=1,y0=-1,y1=1;for(const[a,b]of BC){const x=c*a-s*b,y=-(s*a+c*b);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}const m=tall?8:14,T=tall?OY-R0-4:96,Bt=OY+R0*1.2+6;PR=R0*Math.min(1,(W-m*2)/((x1-x0)*R0),(Bt-T)/((y1-y0)*R0));PX=OX+Math.min(0,W-m-OX-x1*PR);PX+=Math.max(0,m-PX-x0*PR);PY=OY+Math.min(0,Bt-OY-y1*PR);PY+=Math.max(0,T-PY-y0*PR)}
function uni(p){gl.useProgram(p.p);const k=cv.width/W;const u=p.u;gl.uniform2f(u.R,cv.width,cv.height);gl.uniform2f(u.O,PX*k,(H-PY)*k);gl.uniform1f(u.S,PR*k);gl.uniform1f(u.A,ang);gl.uniform1f(u.T,now_);gl.uniform1f(u.L,light);gl.uniform1f(u.U,cover);gl.uniform1f(u.E,lift);gl.uniform2f(u.Y,yx,yy);
 // the table edge in the picture sits behind the base
 const ia=2200/1375,bh=Math.max(H*1.02,W/ia*1.02,R0*3.3),bw=bh*ia,y0=OY+R0*.62-bh*.43;const top=cl(y0,H-bh,0);gl.uniform4f(u.V,(OX-bw*(tall?.5:.6)>0?0:Math.max(W-bw,OX-bw*(tall?.5:.6)))*k,(H-top-bh)*k,bw*k,bh*k)}
function draw(){place();gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.BLEND);uni(P1);gl.bindBuffer(gl.ARRAY_BUFFER,B1);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);uni(P3);for(let i=0;i<N;i++){Q[i*4]=X[i];Q[i*4+1]=Yy[i];Q[i*4+2]=Z[i];Q[i*4+3]=ST[i]?SZ[i]*(1-.8*cover):SZ[i]}gl.bindBuffer(gl.ARRAY_BUFFER,B2);gl.bufferData(gl.ARRAY_BUFFER,Q,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.drawArrays(gl.POINTS,0,N);
 uni(P2);gl.bindBuffer(gl.ARRAY_BUFFER,B1);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3)}
let B1,B2,raf=0;
function tick(t){raf=0;const dt=Math.min(.05,(t-last)/1000||.016);if(last&&!first&&t-last>45&&scale>.5){if(++slow>14){scale*=.72;slow=0;lay()}}else slow=Math.max(0,slow-.5);last=t;first=false;step(dt);draw();say_();if(vis&&!document.hidden)raf=requestAnimationFrame(tick)}
const go=()=>{if(ok&&!raf&&!RM.matches&&!window.__hold){last=0;first=true;raf=requestAnimationFrame(tick)}};
let was='';function say_(){const a=wrap(),d=Math.round(a*180/Math.PI),t=Math.abs(d)>120?'Upside down':Math.abs(d)>25?'Tilted':'Upright';if(t!==was){was=t;grab.setAttribute('aria-valuetext',t);hint.textContent=t==='Upside down'?'Now turn it back':'Turn it upside down'}const v=String(-d||0);if(grab.getAttribute('aria-valuenow')!==v)grab.setAttribute('aria-valuenow',v);hint.style.opacity=drag&&t!=='Upside down'?0:1}
const settle=n=>{for(let i=0;i<n;i++)step(1/60)};
// hands on the globe
const at=e=>{const b=top_.getBoundingClientRect();return[e.clientX-b.left-OX,OY-(e.clientY-b.top)]};
grab.addEventListener('pointerdown',e=>{if(!ok)return;const p=at(e),r=Math.hypot(...p);drag={x:p[0],y:p[1],to:ang,touch:e.pointerType==='touch'};try{grab.setPointerCapture(e.pointerId)}catch(_){ }});
grab.addEventListener('pointermove',e=>{const p=at(e);if(!drag)return;if(drag.touch)drag.to-=(p[0]-drag.x)/R0*1.7;else{const r0=Math.hypot(drag.x,drag.y),r1=Math.hypot(...p),near=Math.min(r0,r1)<R0*.45;if(near)drag.to-=(p[0]-drag.x)/R0*1.25;else{let d=Math.atan2(p[1],p[0])-Math.atan2(drag.y,drag.x);drag.to+=Math.atan2(Math.sin(d),Math.cos(d))}}drag.x=p[0];drag.y=p[1];if(RM.matches||window.__hold){ang=drag.to;still()}});
const drop=()=>{if(drag){drag=null;idle=0;if(RM.matches){ang=Math.cos(ang)<0?Math.PI:0;still()}}};['pointerup','pointercancel','lostpointercapture'].forEach(n=>grab.addEventListener(n,drop));
top_.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const p=at(e);tx_=cl(p[0]/W,-1,1)*.16;ty_=cl(p[1]/H,-1,1)*.07});
function still(){settle(RM.matches?900:0);if(RM.matches){vel=0}draw();say_()}
grab.addEventListener('keydown',e=>{const k={ArrowLeft:.26,ArrowDown:.26,ArrowRight:-.26,ArrowUp:-.26}[e.key];if(!ok||k===undefined&&!['Home','End','Enter',' '].includes(e.key))return;e.preventDefault();if(RM.matches){ang=e.key==='Home'?0:e.key==='End'?Math.PI:ang+(k||0);still();return}if(k!==undefined){vel+=k*4.4;idle=0}else if(e.key==='Home')idle=9;else if(e.key==='End'){vel+=9.6;idle=0}else shake()});
$('#shake').onclick=()=>{if(RM.matches){return}shake()};
async function start(){gl=cv.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:!!window.__keep});if(!gl||gl.isContextLost()){grab.style.display=hint.style.display='none';$('#shake').style.display='none';return}
 const mk=(v,f)=>{const p=gl.createProgram();[[35633,v],[35632,f]].forEach(([t,s])=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,35713))console.error(gl.getShaderInfoLog(x));gl.attachShader(p,x)});gl.bindAttribLocation(p,0,v===PV?'p':'a');gl.linkProgram(p);const u={};['R','O','S','A','T','L','U','E','Y','V','Bg','Sn','Ba','Li','De','Bs','Sh'].forEach(n=>u[n]=gl.getUniformLocation(p,n));return{p,u}};
 P1=mk(VS,F1);P2=mk(VS,F2);P3=mk(PV,PF);B1=gl.createBuffer();gl.bindBuffer(34962,B1);gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);B2=gl.createBuffer();
 const im=await Promise.all(['back','snow','bare','light','depth','base','shine'].map(n=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=`assets/${n}.webp`})));
 im.forEach((i,k)=>{gl.activeTexture(33984+k);gl.bindTexture(3553,gl.createTexture());gl.pixelStorei(37441,k!==0&&k!==4);gl.texImage2D(3553,0,6408,6408,5121,i);gl.generateMipmap(3553);gl.texParameteri(3553,10241,9987);gl.texParameteri(3553,10242,33071);gl.texParameteri(3553,10243,33071)});
 [P1,P2,P3].forEach(q=>{gl.useProgram(q.p);['Bg','Sn','Ba','Li','De','Bs','Sh'].forEach((n,k)=>gl.uniform1i(q.u[n],k))});
 ok=true;lay();settle(RM.matches?1500:150);draw();top_.classList.add('on');say_();go()}
let rs;new ResizeObserver(()=>{lay();if(ok){draw()}}).observe(top_);document.fonts&&document.fonts.ready.then(()=>{lay();if(ok)draw()});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)go()}).observe(top_);document.addEventListener('visibilitychange',go);RM.addEventListener('change',go);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;top_.classList.remove('on')});
window.__g={sim:step,run(s){for(let i=0;i<s*60;i++)step(1/60);draw();say_()},turn(a){drag={x:0,y:0,to:a};for(let i=0;i<50;i++)step(1/60);drag=null;idle=0;draw();say_()},hold(a,s){drag={x:0,y:0,to:a};for(let i=0;i<s*60;i++)step(1/60);draw();say_()},free(){drag=null;idle=0},get:()=>({ang:+wrap().toFixed(2),cover:+cover.toFixed(2),light:+light.toFixed(2),ok,scale,rest:ST.reduce((a,b)=>a+b,0)/N,lift:+lift.toFixed(2)})};
lay();start().catch(()=>{});
