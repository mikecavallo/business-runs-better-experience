// You are on the board. Their own photo of Bogue Sound is the sky, the shore and the group ahead;
// the near water, the board, the paddle and the balance are worked out for every frame.
(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,box=$('#ride'),cv=$('#c'),cap=$('#cap'),up=$('#up');
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
const FS=`precision highp float;uniform vec2 R;uniform float T,H,A,B,Y,D,Z,U,S,G,F;uniform vec4 K[4];uniform sampler2D I;
float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.35);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float wv(vec2 p){float v=.55*ns(p*vec2(1.1,2.3)+vec2(T*.32,T*.2))+.3*ns(p*vec2(2.6,5.2)-vec2(T*.4,-T*.3))+.15*ns(p*vec2(6.,11.)+vec2(T*.7,T*.5));
 for(int i=0;i<4;i++){float a=T-K[i].z,d=length(p-K[i].xy);if(a>0.&&a<4.)v+=K[i].w*sin(d*15.-a*9.)*exp(-a*1.1)*exp(-pow(abs(d-a*.62)*2.6,2.))*1.1;}return v;}
vec3 pic(vec2 a){return texture2D(I,vec2(.575+(a.x+Y)*.46/Z,1.-(.527-a.y*.6133/Z))).rgb;}
float brd(vec2 p){float z=(p.y+.9)/3.9;float w=.37*pow(max(0.,1.-pow(abs(z*2.-.86)/1.14,2.7)),.52);return abs(p.x)-w;}
float seg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y;vec2 q0=q;float ca=cos(A),sa=sin(A);q=mat2(ca,-sa,sa,ca)*q;
 vec3 d=normalize(vec3(q,.86));d.yz=mat2(cos(G),sin(G),-sin(G),cos(G))*d.yz;
 vec2 ang=d.xy/max(d.z,.05);vec3 c;
 if(d.y>-.004){c=pic(ang);}
 else{float vy=.527-ang.y*.6133/Z;float m=smoothstep(.63,.80,vy);vec3 ph=pic(ang);if(m<=0.)c=ph;else{float t=H/-d.y;vec2 p=d.xz*t;vec2 w=p+vec2(0.,D);float e=.012+t*.006;float n=wv(w);vec2 g=vec2(wv(w+vec2(e,0.))-n,wv(w+vec2(0.,e))-n)/e;
  float near=exp(-t*.13);vec2 dis=g*vec2(.02,.03)*(.12+near);
  ph=pic(ang+dis*smoothstep(.62,.74,vy));
  vec3 N=normalize(vec3(-g.x*.17,1.,-g.y*.17));vec3 r=reflect(d,N);r.y=abs(r.y);vec3 sk=pic(vec2(r.x/max(r.z,.25)*.6,.06+min(r.y/max(r.z,.25),1.15)*.68));
  float fr=.05+.95*pow(1.-max(dot(-d,N),0.),4.);vec3 bed=mix(vec3(.115,.27,.31),vec3(.19,.345,.335),ns(w*.8+3.)*exp(-t*.1));bed*=.8+.36*n;
  vec3 wa=mix(bed,sk*1.02,clamp(fr*1.25+.1,0.,.86));wa+=vec3(1.,.95,.82)*pow(max(0.,dot(r,normalize(vec3(.42,.62,.66)))),260.)*.55;
  c=mix(ph,wa,m);
  float bw=brd(vec2(p.x+B*.05,p.y));c*=1.-.42*(1.-smoothstep(0.,.17,bw));float foam=smoothstep(.055,.0,abs(bw-.012-.025*n))*.6*smoothstep(.35,.75,ns(w*13.+T));c=mix(c,vec3(.95,.98,1.),clamp(foam,0.,.85));}
 }
 vec3 nb=vec3(sin(B),cos(B),0.);float dn=dot(d,nb);if(dn<-.001){vec3 C=vec3(0.,.10-H,0.);float t=dot(C,nb)/dn;vec3 P=d*t;vec2 b=vec2(dot(P-C,vec3(cos(B),-sin(B),0.)),P.z);float e=brd(b);float hgt=H+P.y;
  float lap=.018*sin(b.y*6.+T*1.7)+.012*sin(b.y*11.-T*2.3);
  if(e<0.&&P.z>0.){vec3 k=vec3(.955,.96,.945);float aa=.0035*t;
   k=mix(k,vec3(.80,.83,.83),smoothstep(-.05,.0,e));k=mix(k,vec3(.08,.33,.52),smoothstep(aa,-aa,abs(e+.045)-.006));
   float pd=max(abs(b.x)-.255,b.y-1.02);k=mix(k,vec3(.20,.30,.35)*(.92+.16*step(.5,fract(b.x*26.)))*(.95+.1*step(.5,fract(b.y*26.))),smoothstep(aa,-aa,pd));
   float st=max(abs(b.y-1.10)-.014,abs(b.x)-.27);k=mix(k,vec3(.78,.21,.10),smoothstep(aa,-aa,st));
   float bg=min(seg(b,vec2(-.2,1.55),vec2(.17,2.1)),seg(b,vec2(.2,1.55),vec2(-.17,2.1)));bg=min(bg,min(seg(b,vec2(-.2,1.55),vec2(-.17,2.1)),seg(b,vec2(.2,1.55),vec2(.17,2.1))));k*=1.-.3*smoothstep(.022,.0,bg-.006);k=mix(k,vec3(.07,.09,.11),smoothstep(aa,-aa,bg-.007));
   k*=.80+.22*dot(nb,normalize(vec3(.42,.62,.3)))+.08*b.x;float wt=smoothstep(.02,-.05,hgt-.05-lap);k=mix(k,c*.75+vec3(.08,.12,.12),wt*.8);k+=smoothstep(.016,.0,abs(hgt-.05-lap))*.35;c=mix(c,k,smoothstep(0.,-aa*1.2,e));}
 }
 if(abs(F)>.5&&S>0.&&S<1.){float s=S;float sd=sign(F);vec2 a=vec2(sd*(.30-.05*s),.62);float dip=sin(s*3.1416);vec2 b=vec2(sd*(.27+.02*s)*mix(1.,1.32,s),mix(-.07,-.40,s)-.05*dip+(1.-smoothstep(0.,.18,s))*.16+smoothstep(.82,1.,s)*.16);
  float en=smoothstep(0.,.14,s)*smoothstep(1.,.86,s);float sh=seg(q0,a,b);float aa=1.5/R.y;vec2 ax=normalize(b-a),lp=q0-b;float al=dot(lp,ax),ac=dot(lp,vec2(-ax.y,ax.x));float bl=(length(vec2(ac/.036,(al-.05)/.092))-1.)*.036;
  c=mix(c,vec3(.05,.07,.09)+.22*smoothstep(.004,.0,abs(sh-.001)),smoothstep(aa,-aa,sh-.0062)*en);vec3 bc=mix(vec3(.09,.11,.13),c*.8+vec3(.02,.05,.06),smoothstep(-.02,.09,al)*dip*.85);c=mix(c,bc,smoothstep(aa,-aa,bl)*en);}
 if(U>0.){vec2 s=gl_FragCoord.xy/R;float ln=ns(vec2(s.x*7.+s.y*2.-T*.3,T*.35))*ns(vec2(s.x*17.+s.y*4.+T*.2,T*.5));vec3 uw=mix(vec3(.02,.17,.22),vec3(.30,.62,.62),pow(s.y,1.4))+ln*.55*s.y;
  for(int i=0;i<12;i++){float f=float(i);vec2 o=vec2(h1(vec2(f,3.))+.02*sin(T*3.+f),fract(h1(vec2(f,9.))+T*(.16+.2*h1(vec2(f,5.)))));vec2 z=(s-o)*vec2(R.x/R.y,1.);float r=.006+.02*h1(vec2(f,7.));float l=length(z);uw+=smoothstep(.003,.0,abs(l-r))*.5+smoothstep(r*.4,0.,length(z-vec2(-r*.35,r*.35)))*.5;}
  float line=1.15-U*1.35+.03*sin(s.x*9.+T*4.)+.02*sin(s.x*21.-T*5.);float k=smoothstep(line-.004,line+.004,1.-s.y);k=max(k,step(.999,U));c=mix(c,uw,k);c+=smoothstep(.012,0.,abs(1.-s.y-line))*.5*step(U,.998);}
 gl_FragColor=vec4(c,1.);}`;
const CAPS=[['Take a guided tour through the marshes and estuaries of Bogue Sound.',0],['No experience is necessary. Just show up and paddle!',.07],['The wind and the tide slowly propel you.',.3],['All equipment is provided as well as instruction.',.56],['Tours are normally about 2 hours, on flatwater.',.8]];
let pr,u={},stand=0,want=0,lean=0,lv=0,aim=0,drag=null,trip=0,spd=0,dist=0,yaw=0,yv=0,side=0,st=0,over=0,uw=0,wet=false,end=false,ci=0,q=1,W=0,Hh=0,seen=true,last=0,t=0,raf=0,slow=0,ks=[[0,0,-9,0],[0,0,-9,0],[0,0,-9,0],[0,0,-9,0]],kn=0,ok=false;
let hold=0;const say=(s,h)=>{cap.textContent=s;hold=h?t+3.6:0},label=()=>{up.textContent=wet?'Climb back on':end?'Go again':want?'Kneel':'Stand up'};
function ring(x,z,p){ks[kn++%4]=[x,z+dist,t,p]}
function check(){let i=0;CAPS.forEach((c,k)=>{if(trip>=c[1])i=k});if(i>ci&&t>=hold){ci=i;say(CAPS[i][0])}if(trip>=1&&!end){end=true;say('You caught up with the group. Tours are $50 per person.');label()}}
function stroke(s){if(wet||end)return;if(still){trip=Math.min(1,trip+.12);dist+=1;yaw=Math.max(-.12,Math.min(.12,yaw-s*.02));check();draw();return}if(st>0&&st<.72)return;side=s;st=.001;spd=Math.min(1.5,spd+.62);yv+=-s*.075;lv+=s*.22*(.4+stand);ring(s*.5,1.25,.5);setTimeout(()=>ring(s*.52,.8,.4),380)}
function press(){if(wet){wet=false;over=0;lean=lv=aim=0;want=0;say('No experience is necessary. Up you get.',1)}else if(end){end=false;trip=0;ci=0;yaw=0;say(CAPS[1][0])}else{want=want?0:1;if(want&&trip<.3)say('You are up! Keep it level, and paddle left and right.',1)}label();if(still){stand=want;uw=0;draw()}else go()}
function step(dt){t+=dt;stand+=(want-stand)*(1-Math.exp(-dt*2.6));
  const wob=(.12+.5*stand)*(Math.sin(t*1.3)*.5+Math.sin(t*2.17+1)*.35+Math.sin(t*.61)*.4)*.16;lv+=((aim*.62+wob-lean)*(15-6*stand)-lv*(3.4-1.2*stand))*dt;lean+=lv*dt;lean=Math.max(-.62,Math.min(.62,lean));
  over=Math.abs(lean)>.43&&stand>.6?over+dt:Math.max(0,over-dt*2);if(over>.45&&!wet){wet=true;want=0;drag=null;aim=0;say('Splash! Climb back on.');label()}
  uw+=((wet?1:0)-uw)*(1-Math.exp(-dt*(wet?5:3.2)));if(wet&&uw>.995)uw=1;if(!wet&&uw<.004)uw=0;if(wet)lean*=.96;
  if(st>0){st+=dt/.95;if(st>=1)st=0}spd+=((wet?0:.16)-spd)*(1-Math.exp(-dt*.75));dist+=spd*dt*1.1;if(!wet&&!end){trip=Math.min(1,trip+spd*dt*.052);check()}
  yv+=(-yaw*.5-yv*1.3)*dt;yaw+=yv*dt;yaw=Math.max(-.2,Math.min(.2,yaw))}
function draw(){if(!ok)return;const p=W<Hh*.8,e=trip*trip*(3-2*trip);gl.uniform2f(u.R,cv.width,cv.height);const s={T:t,H:.80+.44*stand+Math.sin(t*1.1)*.012,A:-lean*.34,B:lean*.92,Y:p?yaw*.15+.045:yaw,D:dist,Z:1+e*(p?.3:.95),U:uw,S:st,G:(p?.03:.085)+.02*stand,F:side};for(const k in s)gl.uniform1f(u[k],s[k]);gl.uniform4fv(u.K,new Float32Array(ks.flat()));gl.drawArrays(gl.TRIANGLES,0,3)}
function size(){W=box.clientWidth;Hh=box.clientHeight;const d=Math.min(devicePixelRatio||1,1.5)*q;cv.width=Math.max(2,W*d|0);cv.height=Math.max(2,Hh*d|0);if(ok){gl.viewport(0,0,cv.width,cv.height);draw()}}
function frame(n){raf=0;if(!seen||document.hidden||!ok)return;const raw=n-last,dt=Math.max(0,Math.min(.05,raw/1000));last=n;if(raw>0&&raw<400){slow=slow*.85+raw*.15;if(slow>34&&q>.34){q=Math.max(.34,q*.72);slow=20;size()}}step(dt);draw();raf=requestAnimationFrame(frame)}
function go(){if(!raf&&ok&&!still){last=performance.now();raf=requestAnimationFrame(frame)}}
$('#pl').addEventListener('click',()=>stroke(-1));$('#pr').addEventListener('click',()=>stroke(1));up.addEventListener('click',press);
cv.addEventListener('pointerdown',e=>{drag=[e.clientX,performance.now(),0];cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(drag){const x=e.clientX-drag[0];drag[2]=Math.max(drag[2],Math.abs(x));aim=Math.max(-1,Math.min(1,x/Math.min(300,W*.4)))}});
const off=e=>{if(!drag)return;if(e.type==='pointerup'&&drag[2]<8&&performance.now()-drag[1]<450){const r=cv.getBoundingClientRect();stroke(e.clientX<r.left+r.width/2?-1:1)}drag=null;aim=0};cv.addEventListener('pointerup',off);cv.addEventListener('pointercancel',off);
addEventListener('keydown',e=>{if(!seen||/INPUT|TEXTAREA/.test(document.activeElement.tagName)||scrollY>Hh*.6)return;if(e.key==='ArrowLeft')stroke(-1);else if(e.key==='ArrowRight')stroke(1)});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)go()}).observe(box);document.addEventListener('visibilitychange',go);
let z;addEventListener('resize',()=>{clearTimeout(z);z=setTimeout(()=>{if(box.clientWidth!==W||Math.abs(box.clientHeight-Hh)>90)size()},120)});
label();
function nope(){box.classList.remove('on');cv.hidden=true;$('.keys').hidden=true}
if(!gl){nope();return}
const mk=(y,s)=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const im=new Image();im.onload=()=>{pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){nope();return}gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  for(const k of'RTHABYDZUSGFK')u[k]=gl.getUniformLocation(pr,k);ok=true;size();box.classList.add('on');go()};im.onerror=nope;im.src='assets/sound.webp';
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;nope()});
window.__ride=()=>({trip,lean,stand,wet,end,q,uw});
})();
