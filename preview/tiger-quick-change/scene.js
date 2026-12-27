(()=>{"use strict";
const $=i=>document.getElementById(i),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const PAIR=[[18,32],[25,25],[32,18]]; // lower gear on the driveshaft, upper gear on the tire side. Always 50 teeth, so they always mesh.
const K=1.158,CY=-1.45,TAU=Math.PI*2,W0=1.5;
const STUD=[[0,1.42],[1.10,1.04],[1.40,.05],[1.40,-.75],[1.40,-1.5],[1.08,-2.48],[0,-2.86],[-1.08,-2.48],[-1.40,-1.5],[-1.40,-.75],[-1.40,.05],[-1.10,1.04]].map(p=>[p[0]*1.228,p[1]*1.228]);
const cover=$("cover"),lid=$("lid"),say=$("say"),hero=$("home"),radios=[...document.querySelectorAll("[name=pair]")];
const nuts=STUD.map(p=>{const i=new Image;i.src="assets/nut.webp";i.alt="";i.style.left=`calc(${p[0].toFixed(3)}*var(--u))`;i.style.top=`calc(${(-p[1]).toFixed(3)}*var(--u))`;$("nuts").append(i);return i});
const S={open:false,pair:1,speed:1,lower:0,tire:0,g:0,lift:0}; // what is on the axle now
const want={open:false,pair:1};let busy=false,seen=true,dirty=true;
// ---- gears, drawn live
const cv=$("gears"),gl=cv.getContext("webgl",{premultipliedAlpha:true,alpha:true,antialias:false,powerPreference:"low-power"});
const VS="attribute vec2 a;varying vec2 p;void main(){p=vec2(a.x*2.,a.y*2.55-.95);gl_Position=vec4(a,0.,1.);}";
const FS=`precision highp float;varying vec2 p;uniform sampler2D light,txt;uniform vec4 g[2];uniform vec2 fall;uniform float a0,px;
const float T=6.2831853;
float body(vec2 q,float N,float th){float r=length(q),rp=N*.029,a=atan(q.y,q.x)-th;float f=fract(a*N/T+.5)-.5;
 float h=.243-(r-rp)/.058*.105;float s=(abs(f)-h)*T*r/N*.94;return max(r-rp-.052,min(r-rp+.066,s));}
float hub(float N){return N>20.?.42:.34;}
float high(vec2 q,float N,float th){float r=length(q),d=body(q,N,th);float h=smoothstep(0.,.022,-d)*.022;
 h-=.014*(1.-smoothstep(0.,.008,abs(r-hub(N))));
 if(N>30.){float w=smoothstep(.45,.475,r)*(1.-smoothstep(.70,.725,r));h-=.05*w;}
 return h;}
vec3 sky(vec3 n){float u=n.y*.5+.5;vec3 c=mix(vec3(.30,.13,.06),vec3(.62,.58,.56),smoothstep(.2,.55,u));return mix(c,vec3(1.,.985,.96),smoothstep(.52,.86,u+n.x*-.12));}
void main(){vec4 o=vec4(0.);float lum=texture2D(light,vec2((p.x+2.)/4.,(1.6-p.y)/5.9)).r;lum=mix(1.,clamp(lum*1.25,.25,1.15),1.-smoothstep(0.,.6,-fall.y));
 for(int i=0;i<2;i++){vec4 G=g[i];float N=G.z,th=G.w;float k=${K}*fall.x;vec2 c=vec2(G.x,G.y*${K})+vec2(0.,fall.y);vec2 q=(p-c)/k;
  float rp=N*.029;if(length(q)>rp+.45)continue;float e=px/k;
  vec2 qs=q-vec2(.055,-.085)*(1.+6.*(fall.x-1.));float ds=mix(length(qs)-rp-.02,body(qs,N,th),.35);float sh=.62*(1.-smoothstep(-.03,.13,ds));
  vec2 qb=(p-c-vec2(0.,(${(-CY*.03).toFixed(4)})*float(i)))/(k*.974);float db=body(qb,N,th);float side=1.-smoothstep(-e,e,db);
  vec3 col=vec3(.10,.03,.0);float al=sh;
  col=mix(col*0.+vec3(.07,.022,.004),vec3(.27,.22,.19)*(.6+.5*clamp(qb.y+.5,0.,1.)),side);al=max(al,side);
  float d=body(q,N,th),f=1.-smoothstep(-e,e,d);float r=length(q);vec2 u=q/max(r,.001);
  float ca=cos(th),sa=sin(th);vec2 m=vec2(q.x*ca+q.y*sa,-q.x*sa+q.y*ca);float ma=atan(m.y,m.x);
  float s=.006;float h0=high(q,N,th);vec3 n=normalize(vec3(h0-high(q+vec2(s,0.),N,th),h0-high(q+vec2(0.,s),N,th),s*1.15));
  float ring=fract(sin(floor(r*230.)*12.9)*43758.5);float fine=fract(sin(floor(r*620.)*78.2)*9631.7);
  float bow=pow(abs(dot(u,normalize(vec2(-.62,.78)))),5.)*.62+pow(abs(dot(u,normalize(vec2(.80,.60)))),9.)*.26;
  vec3 st=vec3(.44,.43,.425)+vec3(1.,.98,.95)*bow*(.72+.4*ring)+(fine-.5)*.05;st+=.03*sin(ma*3.);
  float flat_=smoothstep(.90,.995,n.z);st=mix(sky(n)*.92,st,flat_);
  if(N>30.){float w=smoothstep(.455,.48,r)*(1.-smoothstep(.695,.72,r));st=mix(st,st*.60+vec3(.02,.008,.0),w);
   float A=T/12.;float z=(floor(ma/A)+.5)*A;float hd=length(m-.585*vec2(cos(z),sin(z)))-.074;st=mix(st,vec3(.085,.045,.03),1.-smoothstep(-e,e,hd));st+=.35*(1.-smoothstep(0.,.012,abs(hd-.006)))*max(0.,-dot(normalize(q-.585*vec2(cos(z+th),sin(z+th))),vec2(-.6,.8)));}
  float tr=N>30.?.775:N>20.?.54:.405;float ta=.5-abs(ma)/3.14159;float up=ma>0.?1.:-1.;float am=up*1.5707963-ma;vec2 tq=vec2(am*tr,(r-tr))/vec2(.24,.13)+.5;
  if(tq.x>0.&&tq.x<1.&&tq.y>0.&&tq.y<1.){float row=N>30.?2.:N>20.?1.:0.;float t=texture2D(txt,vec2(tq.x,(row+1.-tq.y)/3.)).r;st=mix(st,st*.16,t);}
  float tooth=abs(ma)*N/T;st=mix(st,vec3(1.,.36,.03)*(.74+.5*bow),(1.-smoothstep(.49,.5,tooth))*smoothstep(rp-.066-e,rp-.066+e,r));
  // splined shaft
  float sp=.232+.020*smoothstep(-.35,.35,cos(ma*10.));float bore=1.-smoothstep(-e,e,r-.272);st=mix(st,vec3(.045,.022,.014),bore);
  float sf=1.-smoothstep(-e,e,r-sp);vec3 sc=vec3(.50,.49,.48)+bow*.42*vec3(1.,.98,.95);sc*=1.-.55*(1.-smoothstep(0.,.02,abs(r-.195)));sc=mix(sc,vec3(.13,.09,.07),1.-smoothstep(.03,.055,r));st=mix(st,sc,sf);
  col=mix(col,st,f);al=max(al,f);vec4 L=vec4(col*mix(1.,lum,max(f,side)),1.)*al*a0;o=L+o*(1.-L.a);}
 gl_FragColor=o;}`;
let U=null;
function sh(t,s){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x}
function tex(unit,src){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)}
function setup(){if(!gl)return;const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,"a");const a=gl.getAttribLocation(P,"a");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 U={};for(const n of["light","txt","g","fall","a0","px"])U[n]=gl.getUniformLocation(P,n);gl.uniform1i(U.light,0);gl.uniform1i(U.txt,1);
 const c=document.createElement("canvas");c.width=128;c.height=192;const x=c.getContext("2d");x.fillStyle="#000";x.fillRect(0,0,128,192);x.fillStyle="#fff";x.font="700 56px Arial,sans-serif";x.textAlign="center";x.textBaseline="middle";["18","25","32"].forEach((t,i)=>x.fillText(t,64,34+64*i));tex(1,c);
 const w=document.createElement("canvas");w.width=w.height=1;const wx=w.getContext("2d");wx.fillStyle="#ccc";wx.fillRect(0,0,1,1);tex(0,w);const l=new Image;l.onload=()=>{tex(0,l);dirty=true};l.src="assets/light.webp"}
cv.addEventListener("webglcontextlost",e=>e.preventDefault());cv.addEventListener("webglcontextrestored",()=>{setup();size()});
// ---- tire, twelve pictures of one lug's travel
const tc=$("tire").getContext("2d"),ts=new Image;let tf="",was=0;ts.onload=()=>{tf="";dirty=true;window.tireReady&&tireReady()};ts.src="assets/tire.webp";
const LUG=TAU/48,at=(a,dir)=>{const f=Math.floor(((a%LUG)+LUG)%LUG/LUG*12)%12;return dir?f:11-f};
const put=(c,f)=>c.drawImage(ts,(f%6)*396,(f/6|0)*702,396,702,0,0,396,702);
window.tireArt={img:ts,put,at};
function tire(){if(!ts.naturalWidth)return;const go=Math.min(LUG,Math.abs(S.tire-was)),n=Math.min(5,1+Math.round(go/LUG*12));was=S.tire;const fs=[];for(let i=0;i<n;i++)fs.push(at(S.tire-go*i/n));const key=fs.join();if(key===tf)return;tf=key;
 tc.globalAlpha=1;tc.clearRect(0,0,396,702);fs.forEach((f,i)=>{tc.globalAlpha=1/(i+1);put(tc,f)});tc.globalAlpha=1}
// ---- clay thrown off the tread: none when slow, a few crumbs when even, plenty when fast
const dc=$("dirt"),dx=dc.getContext("2d"),bits=[],CLAY=["#8a4a26","#a85a30","#6d3719","#bf6f3f","#532a14"];let owe=0,dirtOn=false;
// ten rough clods, lit from the upper left like the rest of the scene
const CLOD=[...Array(10)].map((_,k)=>{const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d"),n=13,P=[];for(let i=0;i<n;i++){const a=i/n*TAU,r=17+Math.random()*11;P.push([32+Math.cos(a)*r*(k%3?1:1.15),32+Math.sin(a)*r*(.68+k%4*.1)])}
 x.beginPath();P.forEach((p,i)=>{const o=P[(i+1)%n];x.quadraticCurveTo(p[0],p[1],(p[0]+o[0])/2,(p[1]+o[1])/2)});x.closePath();x.save();x.clip();const g=x.createLinearGradient(14,10,48,54);g.addColorStop(0,"#d08752");g.addColorStop(.35,CLAY[k%5]);g.addColorStop(1,"#2e1508");x.fillStyle=g;x.fillRect(0,0,64,64);
 for(let i=0;i<70;i++){x.fillStyle=Math.random()<.5?"rgba(40,16,5,.38)":"rgba(236,168,116,.30)";const s=1+Math.random()*4;x.beginPath();x.ellipse(Math.random()*64,Math.random()*64,s,s*.6,Math.random()*3,0,TAU);x.fill()}x.restore();return c});
function dirt(dt){const w=dc.width,h=dc.height,u=w/8,small=hero.clientWidth<=1040?1.75:1,[a,b]=PAIR[S.pair],v=S.speed*a/b,rate=calm||v<.6?0:v<1.3?7*S.speed:190*S.speed;owe+=rate*dt;
 while(owe>=1){owe--;const f=Math.max(.8,v);bits.push({x:3.5+Math.random()*3.1,y:-3.2+Math.random()*4.6,vx:(Math.random()-(small>1?.72:.42))*3.2*f,vy:-(2.6+Math.random()*4.2)*f,s:(.022+Math.random()**4*.13)*small,g:.5+Math.random()*.7,r:Math.random()*6,q:(Math.random()-.5)*14,c:CLOD[Math.random()*10|0]})}
 if(!bits.length&&!dirtOn)return;dx.clearRect(0,0,w,h);dirtOn=bits.length>0;
 for(let i=bits.length-1;i>=0;i--){const p=bits[i];p.vy+=13*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.s*=1+p.g*.55*dt;p.r+=p.q*dt;if(p.y>4.6||p.x>9.9||p.x<1.4){bits.splice(i,1);continue}
  const s=p.s*u*1.5;dx.setTransform(Math.cos(p.r)*s,Math.sin(p.r)*s,-Math.sin(p.r)*s,Math.cos(p.r)*s,(p.x-1.6)*u,(p.y+4.3)*u);dx.drawImage(p.c,-1,-1,2,2)}
 dx.setTransform(1,0,0,1,0,0)}
function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2,950/r.height);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);if(gl)gl.viewport(0,0,cv.width,cv.height);const q=dc.getBoundingClientRect(),e=Math.min(d,1.5);dc.width=Math.round(q.width*e);dc.height=Math.round(q.height*e);dirty=true}
let fallY=0,scl=1,alpha=1;
function draw(){tire();if(!gl||!U)return;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(!S.open&&!busy)return;
 const[nl,nu]=PAIR[S.pair],up=-Math.PI/2+Math.PI/nu-(S.lower-Math.PI/2)*nl/nu;
 gl.uniform4fv(U.g,[0,0,nu,up,0,CY,nl,S.lower]);gl.uniform2f(U.fall,scl,fallY);gl.uniform1f(U.a0,alpha);gl.uniform1f(U.px,4/cv.width);gl.drawArrays(gl.TRIANGLES,0,3)}
let last=0;
function frame(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(seen){if(S.speed>0&&!calm){const[a,b]=PAIR[S.pair];S.lower=(S.lower+W0*S.speed*dt)%(TAU*nl0(a,b));S.tire+=W0*S.speed*dt*a/b;dirty=true}dirt(dt);if(dirty){dirty=false;draw()}}requestAnimationFrame(frame)}
const nl0=(a,b)=>b; // wrap after whole turns of both gears
// ---- the job, one step at a time, always run to the end
const ease=t=>t<.5?2*t*t:1-2*(1-t)*(1-t);
const run=(ms,f)=>calm?(f(1),dirty=true,Promise.resolve()):new Promise(ok=>{let s=0;const k=t=>{s=s||t;const v=Math.min(1,(t-s)/ms);f(v);dirty=true;v<1?requestAnimationFrame(k):ok()};requestAnimationFrame(k)});
const spin=to=>{const a=S.speed;return run(420,v=>S.speed=a+(to-a)*v)};
const nut=v=>nuts.forEach((n,i)=>{const w=Math.max(0,Math.min(1,v*1.9-i*.075)),e=w*w;n.style.transform=`rotate(${-w*900}deg) scale(${1+w*.5}) translateY(${(e*130).toFixed(1)}%)`;n.style.opacity=w>.7?(1-w)/.3:1;n.style.visibility=w>=1?"hidden":""});
const drop=v=>{const h=hero.clientHeight,e=v*v;cover.style.transform=`translateY(${(e*h*.95).toFixed(1)}px) rotate(${(e*13).toFixed(2)}deg) scale(${(1+Math.min(v*5,1)*.05).toFixed(3)})`;cover.style.visibility=v>=1?"hidden":""};
async function work(){if(busy)return;busy=true;hero.dataset.busy="1";
 while(want.open!==S.open||want.pair!==S.pair){
  if(want.pair!==S.pair&&S.open){await spin(0);await run(430,v=>{fallY=-v*v*5;scl=1+Math.min(1,v*4)*.07;alpha=Math.min(1,(1-v)*2.6)});S.pair=want.pair;S.lower=Math.PI/2;fallY=0;await run(380,v=>{const e=1-(1-v)**3;scl=1.3-.3*e;alpha=Math.min(1,v*2.2)});await spin(1)}
  else if(want.open&&!S.open){await spin(0);S.open=true;S.lower=Math.PI/2;await run(900,nut);await run(620,drop);await spin(1)}
  else if(!want.open&&S.open){await spin(0);await run(560,v=>drop(1-ease(v)));await run(760,v=>nut(1-v));S.open=false;await spin(1)}
  else if(!want.open){S.pair=want.pair}
 }
 busy=false;hero.dataset.busy="";hero.dataset.now=(S.open?"open":"shut")+S.pair;dirty=true;tell()}
const LINE=["18 teeth turning 32. The tire slows down.","25 teeth turning 25. The tire keeps pace.","32 teeth turning 18. The tire speeds up."];
function tell(){lid.textContent=want.open?"Put the cover back":"Take the cover off";say.textContent=(want.open?LINE[want.pair]:"Pick a gear pair and the cover comes off.")+" Our illustration, not a real gear set.";radios.forEach((r,i)=>r.checked=i===want.pair)}
let touched=false;
radios.forEach((r,i)=>r.addEventListener("change",()=>{touched=true;want.pair=i;want.open=true;tell();work()}));
lid.addEventListener("click",()=>{touched=true;want.open=!want.open;tell();work()});
$("hit").addEventListener("click",()=>{touched=true;if(!want.open)want.open=true;else want.pair=(want.pair+1)%3;tell();work()});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;dirty=true}).observe(hero);
addEventListener("resize",size);setup();size();if(!gl)hero.classList.add("nogl");tell();hero.dataset.now="shut1";requestAnimationFrame(frame);
const st=$("stage"),pics=[...st.querySelectorAll("img")].slice(0,2);if(pics.some(i=>!i.complete)){st.classList.add("wait");Promise.all(pics.map(i=>i.decode().catch(()=>{}))).then(()=>st.classList.remove("wait"))}
addEventListener("load",()=>setTimeout(()=>{if(!touched&&!calm){want.open=true;tell();work()}},1100));
})();
