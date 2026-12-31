/* A sunlit room and its floor. Every board is one of the store's own swatch photos, cut along its seams. Raw WebGL, drawn only while something moves. */
(()=>{const $=s=>document.querySelector(s),R=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=$('#room'),box=cv.parentElement;
const F=window.FLOORS,gl=cv.getContext('webgl',{antialias:true,alpha:false,powerPreference:'low-power'});let sel=0;
const ui=i=>{sel=i;document.dispatchEvent(new CustomEvent('floor',{detail:i}))};
if(!gl){box.classList.add('nogl');const s=i=>{box.style.setProperty('--sw',`url(assets/floor-${F[i].id}.webp)`)};s(0);window.room={pick:i=>{s(i);ui(i)},all(){},lift(){},state:()=>({gl:false})};$('#say').textContent='Pick a floor below.';return}
gl.getExtension('OES_standard_derivatives');const an=gl.getExtension('EXT_texture_filter_anisotropic');
const LX=9.2,BW=.63,LIGHT=`precision highp float;uniform vec3 eye;
float win(vec2 p,float s){float a=smoothstep(2.1-s,2.1+s,p.y)*smoothstep(7.7+s,7.7-s,p.y);float w=0.;for(int i=0;i<2;i++){float c=i==0?-10.6:-5.4;float d=abs(p.x-c);float o=smoothstep(1.75+s,1.75-s,d);o*=1.-.9*smoothstep(.09+s,max(.09-s,0.),d);w+=o;}a*=1.-.9*smoothstep(.09+s,max(.09-s,0.),abs(p.y-4.9));return a*w;}
float sun(vec3 p){float t=p.x+${LX.toFixed(2)};return win(vec2(p.z+t*.2,p.y+t*.5),.02+t*.016);}
float sky(vec3 p,vec3 r,float b){if(r.x>-.02)return 0.;float t=(p.x+${LX.toFixed(2)})/-r.x;return win(vec2(p.z+r.z*t,p.y+r.y*t),b*t);}
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 tone(vec3 c){c=max(c,0.);return pow(c/(c*.22+.8),vec3(.4545));}
`;
const VS=`attribute vec3 c;attribute vec4 a;attribute vec4 b;attribute vec4 e;uniform float T;uniform vec3 eye,cam;uniform vec4 pj;varying vec2 q;varying vec3 P,N;varying vec4 v;varying float w;varying vec2 dm;
void main(){/* a: x,z,length,rand  b: strip,flipU,flipV,offset  e: laid at, turned at, max height of strip photo, texture side */
 float L=a.z,W=${BW};vec3 l=vec3(c.x*W,c.y*.05,c.z*L);float t=T-e.x;float s=clamp(t/.42,0.,1.);float up=e.x<0.?1.:(1.-s)*(1.-s);float bounce=t>.42&&t<.62?sin((t-.42)/.2*3.14159)*.035:0.;
 float g=clamp((T-e.y)/.62,0.,1.);g=g*g*(3.-2.*g);float A=g*3.14159;float tl=up*.5*(a.w-.5);
 l.y-=.025;float ca=cos(A),sa=sin(A);l=vec3(l.x*ca-l.y*sa,l.x*sa+l.y*ca,l.z);vec3 nn=c.x*c.x<.2?vec3(0,1,0):vec3(0);l.y+=.025+sa*W*.56+up*2.6+bounce;l.y+=l.z*tl;
 float top=step(.5,c.y);/* the board has two faces: after the turn the underside is up */
 P=vec3(a.x+l.x,l.y,a.y+l.z);N=vec3(-sa,ca,tl);q=vec2(c.x+.5,(c.z+.5)*L);v=vec4(b.x,b.y,b.z,b.w);dm=vec2(L,e.z);w=g;
 vec3 d=P-eye;float x=d.x,y=d.y*cam.y-d.z*cam.x,z=-d.y*cam.x-d.z*cam.y;
 gl_Position=vec4(x*pj.x,y*pj.y,z*pj.z+pj.w,z);if(e.x<0.||t<0.)gl_Position=vec4(2,2,2,1);}`;
const FS='#extension GL_OES_standard_derivatives:enable\n'+LIGHT+`varying vec2 q;varying vec3 P,N;varying vec4 v;varying float w;varying vec2 dm;uniform sampler2D A,B;uniform vec4 ha,hb;
float pick(vec4 h,float i){return i<.5?h.x:i<1.5?h.y:i<2.5?h.z:h.w;}
vec3 tx(sampler2D s,vec4 h){float ht=pick(h,v.x);float u=mix(q.x,1.-q.x,v.y);float y=(q.y+v.w)/(ht*${BW});y=abs(mod(y+1.,2.)-1.);y=mix(y,1.-y,v.z);return pow(texture2D(s,vec2((v.x+.03+u*.94)/4.,y*.98+.01)).rgb,vec3(2.2));}
void main(){vec3 al=w>.5?tx(B,hb):tx(A,ha);vec3 n=normalize(N);if(w>.5)n=-n;vec3 V=normalize(eye-P);if(dot(n,V)<0.)n=-n;
 float ex=min(q.x,1.-q.x)*${BW},ey=min(q.y,dm.x-q.y);float pw=length(eye-P)*.0011;float bv=1.-.62*smoothstep(.009+pw,.002,ex)*min(1.,.012/pw)-.5*smoothstep(.009+pw,.002,ey)*min(1.,.012/pw);
 float s=sun(P);float lift=clamp(P.y*.6,0.,1.);float amb=.40+.16*exp(-max(P.x+${LX.toFixed(2)},0.)*.16)+.05*n.y;
 vec3 c=al*(vec3(.93,.98,1.08)*amb+vec3(.82,.70,.53)*s*max(0.,.35+.65*n.y))*bv;
 vec3 r=reflect(-V,n);r.x+=(al.g-.4)*.05;float f=.03+.5*pow(1.-max(dot(n,V),0.),4.);c+=vec3(1.,1.02,1.06)*sky(P,r,.05)*f*1.5+vec3(.5)*f*.18;
 gl_FragColor=vec4(tone(c*1.55),1);}`;
const V2=`attribute vec3 c;uniform vec3 eye,cam;uniform vec4 pj;varying vec3 P;void main(){P=c;vec3 d=c-eye;float y=d.y*cam.y+(-d.z)*cam.x;float z=-d.y*cam.x+(-d.z)*cam.y;gl_Position=vec4(d.x*pj.x,y*pj.y,z*pj.z+pj.w,z);}`;
const F2=LIGHT+`varying vec3 P;uniform float zb;void main(){vec3 c;if(P.y<.001&&P.z>zb+.01){/* red rosin paper, in rolls three feet wide */float x=P.x/3.+.31;float k=floor(x),f=fract(x);float g=n(P.xz*vec2(3.,40.))*.05+n(P.xz*60.)*.07;c=vec3(.31,.115,.08)*(.9+.14*h(vec2(k,3.))+g);float e=min(f,1.-f)*3.;c*=1.-.35*smoothstep(.05,.0,abs(f)*3.);c*=1.+.12*smoothstep(.09,.05,abs(f*3.-.12));vec2 st=vec2(f*3.-.1,fract(P.z/1.4+k*.37)*1.4-.7);c=mix(c,vec3(.75),step(abs(st.x),.006)*step(abs(st.y),.035));
  float cr=n(P.xz*vec2(1.3,.7)+k*9.);c*=.93+.12*cr;float amb=.42+.16*exp(-max(P.x+9.2,0.)*.16);amb*=.72+.28*smoothstep(0.,1.1,P.z-zb);c=c*(vec3(.93,.98,1.08)*amb+vec3(1.,.86,.66)*sun(P));}
 else{float bb=step(P.y,.5);float gr=n(P.xy*38.)*.012;c=vec3(.86,.79,.67)+gr;if(bb>.5){c=vec3(.9,.89,.86);c*=1.-.35*smoothstep(.03,.0,abs(P.y-.46))-.6*smoothstep(.035,0.,P.y);}else c*=1.-.25*smoothstep(.62,.5,P.y);
  float amb=.44+.2*exp(-max(P.x+9.2,0.)*.13);amb*=1.-.13*smoothstep(3.,10.,P.y);c=c*(vec3(1.02,1.,.97)*amb*1.12+vec3(1.1,.95,.72)*sun(P)*.7);}
 gl_FragColor=vec4(tone(c*1.55),1);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u,a:n=>gl.getAttribLocation(p,n)}};
const M=prog(VS,FS),S=prog(V2,F2),ZB=-15;
/* ---- cut the boards ---- */
let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,BD=[],XL=-19.5,XR=19.5;
for(let x=XL,c=0;x<XR;x+=BW,c++){let z=ZB+.02-rnd()*3;while(z<1){const L=1.4+rnd()*4.4;const z1=Math.min(z+L,2),z0=Math.max(z,ZB+.02);if(z1-z0>.35)BD.push({x:x+BW/2,z:(z0+z1)/2,L:z1-z0-.004,r:rnd(),k:0,fu:rnd()<.5?1:0,fv:rnd()<.5?1:0,o:rnd()*3,col:c,t:-1,g:1e6});z+=L}}
const strip=(b,h)=>{/* long photos for long boards */const w=h.map((v,i)=>v*(i==3?.55:1)),s=w.reduce((a,c)=>a+c);let r=b.r2??=rnd();r*=s;for(let i=0;i<4;i++){r-=w[i];if(r<0)return i}return 0};
const BOX=[[-.5,1,-.5],[.5,1,-.5],[.5,1,.5],[-.5,1,-.5],[.5,1,.5],[-.5,1,.5],[-.5,0,.5],[.5,0,.5],[.5,1,.5],[-.5,0,.5],[.5,1,.5],[-.5,1,.5]],NV=BOX.length,ST=15,D=new Float32Array(BD.length*NV*ST);
function fill(){let i=0;for(const b of BD)for(const p of BOX){D[i++]=p[0];D[i++]=p[1];D[i++]=p[2];D[i++]=b.x;D[i++]=b.z;D[i++]=b.L;D[i++]=b.r;D[i++]=b.k;D[i++]=b.fu;D[i++]=b.fv;D[i++]=b.o;D[i++]=b.t;D[i++]=b.g;D[i++]=0;D[i++]=0}gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,D,gl.DYNAMIC_DRAW)}
const vb=gl.createBuffer(),wb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,wb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-40,0,ZB,40,0,ZB,40,0,2,-40,0,ZB,40,0,2,-40,0,2,-40,0,ZB,40,0,ZB,40,16,ZB,-40,0,ZB,40,16,ZB,-40,16,ZB]),gl.STATIC_DRAW);
const TX={},load=i=>TX[i]??=new Promise(ok=>{const im=new Image;im.onload=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);ok(t)};im.onerror=()=>ok(null);im.src=`assets/floor-${F[i].id}.webp`});
let still=false,ta=null,tb=null,ia=0,ib=0,T=1,last=0,raf=0,till=0,vis=true,Wd,Ht,q=1,cam,fy,asp,eye=[0,5.1,0],dirty=true,slow=0,done=false,lost=false;
function size(k){const r=box.getBoundingClientRect();Wd=r.width;Ht=r.height;const d=Math.min(1.5,devicePixelRatio||1)*(still?1:q);cv.width=Math.round(Wd*d);cv.height=Math.round(Ht*d);asp=Wd/Ht;const ph=Wd<760;fy=Math.tan((ph?31:27)*Math.PI/180);const p=(ph?21:23)*Math.PI/180;cam=[Math.sin(p),Math.cos(p),0];eye=[ph?-.6:0,5.1,0];
 /* the camera looks down: y axis (0,cos,-sin) */gl.viewport(0,0,cv.width,cv.height);if(k!==1){dirty=true;kick()}}
function bind(p){gl.useProgram(p.p);gl.uniform3f(p.u.eye,...eye);gl.uniform3f(p.u.cam,cam[0],cam[1],0);const n=.4,f=40;gl.uniform4f(p.u.pj,1/(fy*asp),1/fy,(f+n)/(f-n),-2*f*n/(f-n))}
function draw(){if(lost)return;if(dirty){fill();dirty=false}gl.enable(gl.DEPTH_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(ta){bind(M);gl.uniform1f(M.u.T,T);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,ta);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tb||ta);gl.uniform1i(M.u.A,0);gl.uniform1i(M.u.B,1);gl.uniform4f(M.u.ha,...F[ia].h);gl.uniform4f(M.u.hb,...F[ib].h);gl.bindBuffer(gl.ARRAY_BUFFER,vb);let o=0;for(const[n,c]of[['c',3],['a',4],['b',4],['e',4]]){const l=M.a(n);if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,ST*4,o*4)}o+=c}gl.drawArrays(gl.TRIANGLES,0,BD.length*NV)}
 bind(S);gl.uniform1f(S.u.zb,ZB);gl.bindBuffer(gl.ARRAY_BUFFER,wb);const l=S.a('c');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,12,0);gl.drawArrays(gl.TRIANGLES,0,12)}
function loop(t){raf=0;const dt=last?(t-last)/1e3:.016;last=t;if(dt>.06&&dt<.5){if(++slow>5&&q>.5){q*=.8;slow=0;size(1)}}else slow=Math.max(0,slow-.3);T+=Math.min(dt,.06);draw();if(vis&&T<till)raf=requestAnimationFrame(loop);else{last=0;/* at rest: one full-size picture */if(q<1&&!still){still=true;size(1);draw()}}}
const kick=()=>{if(still){still=false;size(1)}if(!raf&&vis)raf=requestAnimationFrame(loop)},run=s=>{till=Math.max(till,T+s);kick()};
const say=t=>{const e=$('#say');if(e.textContent!=t)e.textContent=t};
const seen=b=>{/* boards the camera can see */const d=-b.z;const y=-eye[1]*cam[1]+d*cam[0],z=eye[1]*cam[0]+d*cam[1];return Math.abs(b.x-eye[0])-.4<z*fy*asp&&y>-z*fy*1.12};
function count(){const v=BD.filter(seen),n=v.filter(b=>b.t>=0).length/v.length;if(n>.9&&!done)finish();else if(!done)say(n?`${Math.round(n*100)}% down. Keep going.`:'Drag across the room to lay it.');return n}
function lay(x,z,r){let n=0;for(const b of BD){if(b.t>=0||Math.abs(b.x-x)>r||b.z-b.L/2>z+r||b.z+b.L/2<z-r)continue;b.t=T+Math.abs(b.x-x)*.12+b.r*.08;b.k=strip(b,F[ia].h);n++}if(n){dirty=true;run(1.2);count()}}
function finish(){done=true;const L=BD.filter(b=>b.t<0);for(const b of L){b.t=T+(b.x-XL)*.05+b.r*.15;b.k=strip(b,F[ia].h)}dirty=true;run(2.8);$('#lay').textContent='Take it up';say('Pick another floor to turn every board over.')}
function lift(){done=false;for(const b of BD)b.t=-1;dirty=true;run(.1);$('#lay').textContent='Lay the whole floor';say('Drag across the room to lay it.')}
let want=0;async function pick(i,from){if(i==want&&ta)return;want=i;ui(i);const t=await load(i);if(!t||want!=i)return;/* settle any turn that is still under way */if(BD.some(b=>b.g<1e5)){for(const b of BD)b.g=1e6;ta=tb;ia=ib}
 const any=BD.some(b=>b.t>=0);if(!any||R){ta=t;ia=i;tb=t;ib=i;if(R&&!done)finish();else if(!any)finish();draw();return}
 tb=t;ib=i;const x=eye[0]+(from??0)*4;let m=0;for(const b of BD){if(b.t<0)continue;if(b.t>T)b.t=T;b.g=T+Math.hypot(b.x-x,(b.z+5)*.7)*.09+b.r*.12;m=Math.max(m,b.g)}dirty=true;run(m-T+1);clearTimeout(pick.h);const chk=()=>{if(want!=i)return;if(T<m+.65){pick.h=setTimeout(chk,120);return}for(const b of BD)b.g=1e6;ta=tb;ia=ib;dirty=true;run(.05)};pick.h=setTimeout(chk,900)}
/* ---- pointer to floor ---- */
const hit=e=>{const r=cv.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width*2-1,ny=1-(e.clientY-r.top)/r.height*2,X=nx*fy*asp,Y=ny*fy;const dy=-cam[0]+Y*cam[1],dz=-(cam[1]+Y*cam[0]);if(dy>-.02)return null;const t=-eye[1]/dy;return{x:eye[0]+X*t,z:dz*t}};
let dn=false,pv=null;const mv=(e,h)=>{const n=pv?Math.min(24,Math.ceil(Math.hypot(h.x-pv.x,h.z-pv.z)/.6)):1;for(let i=1;i<=n;i++)lay(pv?pv.x+(h.x-pv.x)*i/n:h.x,pv?pv.z+(h.z-pv.z)*i/n:h.z,.85);pv=h};
cv.addEventListener('pointerdown',e=>{const h=hit(e);if(!h||h.z<ZB)return;dn=true;touched=true;pv=null;try{cv.setPointerCapture(e.pointerId)}catch(_){}mv(e,h)});cv.addEventListener('pointermove',e=>{if(!dn)return;const h=hit(e);if(h)mv(e,{x:h.x,z:Math.max(h.z,ZB+.3)})});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{dn=false;pv=null});
let touched=false;$('#lay').onclick=()=>{touched=true;done?lift():finish()};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;box.classList.add('nogl');box.style.setProperty('--sw',`url(assets/floor-${F[sel].id}.webp)`)});
size();addEventListener('resize',size);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()}).observe(box);
load(0).then(t=>{ta=tb=t;if(!t)return;if(R){finish();T+=9;draw();return}
 /* the first boards lay themselves, from the window side */const w=fy*asp*9;setTimeout(()=>{if(touched)return;let m=0;for(const b of BD){const e=eye[0]-w+w*(1.0)+Math.sin(b.z*1.7)*1.1;if(b.x<e-.2){b.t=T+.1+(b.x-(eye[0]-w))*.085+b.r*.25+(b.z-ZB)*.02;if(b.t<T)b.t=T;b.k=strip(b,F[ia].h);m=Math.max(m,b.t)}}dirty=true;run(m-T+1);count()},350)});
window.room={pick,all:finish,lift,state:()=>({gl:true,q,sel,ia,ib,done,laid:+(BD.filter(b=>b.t>=0).length/BD.length).toFixed(2),n:BD.length,W:cv.width,H:cv.height})}})();
