import * as T from './lib/three.js';
import SHAPES from './dog.js';
const $=i=>document.getElementById(i),cv=$('field'),hero=$('top'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const soft=(()=>{try{const g=document.createElement('canvas').getContext('webgl'),x=g.getExtension('WEBGL_debug_renderer_info'),r=x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'';g.getExtension('WEBGL_lose_context')?.loseContext();return/swiftshader|llvmpipe|software|basic render/i.test(r)}catch{return false}})();
let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:!soft,powerPreference:'high-performance'})}catch(e){hero.classList.add('flat');throw e}
const rest=()=>new Promise(r=>setTimeout(r,12));await rest();
ren.outputColorSpace=T.SRGBColorSpace;ren.toneMapping=T.NoToneMapping;
let sd=11;const rnd=(a=0,b=1)=>a+(b-a)*((sd=(sd*16807)%2147483647)/2147483647),sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,200),time={value:0};
sc.add(new T.HemisphereLight(0xfff6df,0x6c7a2c,1.9));const sun=new T.DirectionalLight(0xfff0c8,2.3);sun.position.set(-7,10,-3);sc.add(sun);const fl=new T.DirectionalLight(0xffffff,1.15);fl.position.set(4,5,12);sc.add(fl);
const std=o=>new T.MeshStandardMaterial({roughness:.85,...o}),add=(g,m,p=sc)=>{const o=new T.Mesh(g,m);p.add(o);return o};
const N=`float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}`;
// the trees behind the field, out of focus
const bu={uT:time,uH:{value:.6},uA:{value:1.6},uX:{value:0}};
const back=add(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:bu,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:`varying vec2 v;uniform float uT,uH,uA,uX;${N}
void main(){float y=(v.y-uH)/(1.-uH);vec2 p=vec2((v.x-.5)*uA*3.+uX,y*2.4);vec3 k=mix(vec3(.030,.058,.020),vec3(.012,.026,.012),smoothstep(.1,.8,y));
float f=n(p*1.3+4.)*.6+n(p*3.1)*.4;k=mix(k,vec3(.085,.13,.030),smoothstep(.52,.86,f)*(1.-smoothstep(.3,1.,y))*.85);
float t=smoothstep(.62,.9,n(vec2(p.x*2.6,p.y*.18+3.)));k=mix(k,vec3(.10,.085,.055),t*.38*(1.-smoothstep(.45,1.,y)));
vec2 q=p*3.4;vec2 c=floor(q);float r=h(c+7.);vec2 o=vec2(h(c+1.),h(c+2.))*.4+.3;float d=length(fract(q)-o);k+=vec3(.40,.42,.12)*step(.86,r)*(1.-smoothstep(.13,.21,d))*.22*(1.-smoothstep(.25,.75,y))*(.7+.3*sin(uT*.6+r*50.));
k=mix(k,vec3(.30,.36,.085),(1.-smoothstep(-.02,.13,y+f*.05))*.8);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));back.frustumCulled=false;back.renderOrder=-10;
// ground; the mown path runs from the front to the lodge
const pathX=z=>1.2*Math.sin((z-3)*.21)+(z<-6?(-6-z)*.23:0),HZ='vec3(.33,.385,.095)';
const gu={uT:time};{const g=new T.PlaneGeometry(90,60,1,1);g.rotateX(-Math.PI/2);g.translate(0,0,-18);const o=add(g,new T.ShaderMaterial({uniforms:gu,vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 w;${N}
void main(){float px=1.2*sin((w.z-3.)*.21)+max(0.,-6.-w.z)*.23;float p=1.-smoothstep(.85,1.35,abs(w.x-px)+n(w.xz*3.)*.3);vec3 k=mix(vec3(.045,.075,.012),vec3(.17,.25,.05),p*(.75+.25*n(w.xz*vec2(9.,5.))));k=mix(k,${HZ},smoothstep(-6.,-34.,w.z));gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));o.renderOrder=-5}await rest();
// grass and buttercups, pushed aside by the dog
const TR=soft?5:12,trail=[...Array(TR)].map(()=>new T.Vector3(0,-99,0)),uni={uT:time,uP:{value:trail},uD:{value:new T.Vector3(0,0,-99)}};
const bend=`uniform float uT;uniform vec3 uP[${TR}];uniform vec3 uD;attribute vec4 a;attribute vec3 c;varying vec3 k;varying float y,far;${N}
vec3 place(vec3 p){float s=sin(a.w),q=cos(a.w);vec3 r=vec3(p.x*q-p.z*s,p.y,p.x*s+p.z*q)*a.z;float hh=max(0.,r.y);vec2 o=a.xy;vec2 mv=vec2(0.);float down=0.;
for(int i=0;i<${TR};i++){vec2 e=o-uP[i].xy;float d=length(e);float f=uP[i].z*(1.-smoothstep(.15,1.05,d));mv+=e/(d+.08)*f;down=max(down,f);}
float l=length(mv);if(l>1.)mv/=l;float w=n(o*.35+vec2(uT*.55,uT*.2))-.45;vec2 wind=vec2(w*.55+.05*sin(uT*2.6+o.x*3.+o.y),w*.2);
float b=hh*hh;r.xz+=mv*hh*.85+wind*b*.6;r.y*=1.-.62*down;return vec3(r.x+o.x,r.y,r.z+o.y);}`;
const X0=(z)=>3+(9.5-z)*.66,mk=(geo,cnt,place,mat)=>{const g=new T.InstancedBufferGeometry();g.index=geo.index;for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);const a=new Float32Array(cnt*4),c=new Float32Array(cnt*3);for(let i=0;i<cnt;i++){const r=place(i);a.set(r[0],i*4);c.set(r[1],i*3)}g.setAttribute('a',new T.InstancedBufferAttribute(a,4));g.setAttribute('c',new T.InstancedBufferAttribute(c,3));g.instanceCount=cnt;const o=add(g,mat);o.frustumCulled=false;return o};
const spot=(far=1.7)=>{const u=rnd(),z=6.1-Math.pow(u,far)*31,x=rnd(-1,1)*X0(z);return[x,z]};
const LG=[9.6,-24.5];
{const p=[],ix=[];const B=soft?5:8;for(let b=0;b<B;b++){const t=b/B*6.28+rnd(-.3,.3),x=Math.cos(t)*rnd(.02,.13),z=Math.sin(t)*rnd(.02,.13),H=rnd(.55,1),l=rnd(.08,.34),w=rnd(.010,.017),cx=Math.cos(t),cz=Math.sin(t),o=p.length/3;for(const[h,q]of[[0,1],[.45,.85],[.8,.5],[1,0]]){const s=l*h*h;if(q){p.push(x+cx*s-cz*w*q,H*h,z+cz*s+cx*w*q,x+cx*s+cz*w*q,H*h,z+cz*s-cx*w*q)}else p.push(x+cx*s,H*h,z+cz*s)}ix.push(o,o+1,o+2,o+2,o+1,o+3,o+2,o+3,o+4,o+4,o+3,o+5,o+4,o+5,o+6)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);
 mk(g,soft?2300:11500,()=>{let[x,z]=spot(1.55);const d=Math.abs(x-pathX(z)),pa=d<1.05;const near=1+Math.max(0,-z)*.045;let s=(pa?rnd(.10,.2):rnd(.62,1.02)*(1-.35*(1-sm(1.05,1.9,d))));if(z>4.6)s*=.62;const u=rnd(),m=[.10+.13*u,.20+.13*u,.02+.03*rnd()];if(rnd()<.16){m[0]=.33;m[1]=.32;m[2]=.10}return[[x,z,s*near,rnd(0,6.28)],m]},
 new T.ShaderMaterial({side:T.DoubleSide,uniforms:uni,vertexShader:bend+`void main(){vec3 p=place(position);y=position.y;k=c;far=smoothstep(-5.,-27.,a.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 k;varying float y,far;void main(){vec3 q=mix(k*.22,k*1.25,smoothstep(0.,.75,y))+vec3(.20,.20,.03)*smoothstep(.55,1.,y);q=mix(q,${HZ}*1.05,far*.8);gl_FragColor=vec4(q,1.);
#include <colorspace_fragment>
}`}))}await rest();
{// a buttercup: a stem and five cupped petals, twice
 const p=[],pc=[],ix=[];for(const[fx,fz,H,S]of[[0,0,1,1],[.13,.07,.8,.85]]){let o=p.length/3;p.push(fx-.006,0,fz,fx+.006,0,fz,fx,H,fz);for(let i=0;i<3;i++)pc.push(.13,.24,.03);ix.push(o,o+1,o+2);const C=p.length/3;p.push(fx,H,fz);pc.push(.62,.36,.0);for(let i=0;i<5;i++){const a=i/5*6.28+fx*9,q=.62,r=.062*S,e=p.length/3;for(const[t,rr,yy]of[[-q,.7,.018],[-.3,1.12,.036],[.3,1.12,.036],[q,.7,.018]]){p.push(fx+Math.cos(a+t)*r*rr,H+yy*S,fz+Math.sin(a+t)*r*rr);const l=i%2?1:.9;pc.push(l,.66*l,.004)}ix.push(C,e,e+1,C,e+1,e+2,C,e+2,e+3)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('pc',new T.Float32BufferAttribute(pc,3));g.setIndex(ix);
 mk(g,soft?1100:4200,()=>{let x,z,t=0;do{[x,z]=spot(1.4);t++}while(t<12&&(Math.abs(x-pathX(z))<.95||(Math.sin(x*.8+z*.33)+Math.sin(x*.31-z*.6+2)+rnd(-1.1,1.1)<-.15)));const d=Math.abs(x-pathX(z)),s=rnd(.68,1.03)*(1-.2*(1-sm(1,1.9,d)))*(z>4.6?.66:1)*(1+Math.max(0,-z)*.04);return[[x,z,s,rnd(0,6.28)],[rnd(.86,1.08),0,0]]},
 new T.ShaderMaterial({side:T.DoubleSide,uniforms:uni,vertexShader:'attribute vec3 pc;varying vec3 col;'+bend+`void main(){vec3 q=position;float up=1.+smoothstep(-2.,-22.,a.y)*1.0;q.xz*=mix(1.,up*1.18,step(.7,q.y));vec3 p=place(q);col=pc*c.x;far=smoothstep(-5.,-27.,a.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 col;varying float far;void main(){vec3 q=mix(col,vec3(.72,.56,.03),far*.55);gl_FragColor=vec4(q,1.);
#include <colorspace_fragment>
}`}))}await rest();
// the red lodge at the end of the path
{const l=new T.Group(),red=std({color:0xa8281f}),wh=std({color:0xf6f2e8}),bx=(x,y,z,w,h,d,m)=>{const o=add(new T.BoxGeometry(w,h,d),m,l);o.position.set(x,y,z);return o};bx(0,1.25,0,8.6,2.1,2.8,red);const rf=std({color:0x4d5a66,metalness:.3,roughness:.5});for(const s of[1,-1]){const o=bx(0,2.6,s*.8,9,.09,1.95,rf);o.rotation.x=s*.42}bx(0,2.3,1.42,8.7,.14,.06,wh);bx(0,.28,1.42,8.7,.2,.05,wh);for(const x of[-4.3,4.3])bx(x,1.25,1.42,.14,2.1,.06,wh);for(const x of[-2.7,2.7]){bx(x,1.4,1.42,1,1.2,.05,wh);bx(x,1.4,1.45,.76,.96,.05,std({color:0x26303a}))}bx(0,1.15,1.43,2.1,1.85,.06,wh);for(const x of[-.52,.52])bx(x,1.5,1.47,.72,.85,.04,std({color:0x26303a}));for(const x of[-1.5,1.5]){const o=add(new T.IcosahedronGeometry(.3,1),std({color:x<0?0xb8432c:0xf0b81c}),l);o.position.set(x,.5,1.9)}l.position.set(LG[0],0,LG[1]);l.rotation.y=-.28;sc.add(l)}await rest();
// the dog
const shape=(k,paint)=>{const b=Uint8Array.from(atob(SHAPES[k]),c=>c.charCodeAt(0)),d=new DataView(b.buffer),n=d.getUint32(0,true),m=d.getUint32(4,true),p=new Float32Array(n*3),r=new Float32Array(n*3),x=new Uint16Array(m),c=new Float32Array(n*3);let o=8;for(let i=0;i<n*3;i++,o+=2)p[i]=d.getInt16(o,true)/8000;for(let i=0;i<m;i++,o+=2)x[i]=d.getUint16(o,true);for(let i=0;i<n*3;i++,o++)r[i]=d.getInt8(o)/127;const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(r,3));g.setIndex(new T.BufferAttribute(x,1));const t=new T.Color(),u=new T.Color();for(let i=0;i<n;i++){const q=paint(p[i*3],p[i*3+1],Math.abs(p[i*3+2]));t.set(q[0]);if(q[1]){u.set(q[1]);t.lerp(u,q[2])}t.toArray(c,i*3)}g.setAttribute('color',new T.BufferAttribute(c,3));return g};
const fur=std({vertexColors:true,roughness:.9}),TAN=0xcf8a45,RED=0xa9622c,WH=0xfff8ec,NOSE=0x1d1512,wob=(x,y,z)=>.03*Math.sin(x*21+y*13)+.02*Math.sin(z*37+x*9);
const dog=new T.Group(),body=new T.Group();dog.add(body);sc.add(dog);dog.scale.setScalar(1.12);
const part=(k,paint,x,y,z,p=body)=>{const g=new T.Group();g.position.set(x,y,z);add(shape(k,paint),fur,g);p.add(g);return g};
part('torso',(x,y,z)=>[y>.13&&x<.35?RED:TAN,WH,Math.max(sm(.05,-.07,y+wob(x,y,z)-(x>.35?(x-.35)*.9:0)),sm(.44,.54,x+wob(y,x,z)*1.4-(y>.35?.3:0)))],0,0,0);
const collar=add(new T.TorusGeometry(.162,.026,8,24),std({color:0x9e2420,roughness:.5}),body);collar.position.set(.59,.3,0);collar.rotation.set(0,Math.PI/2,0);collar.rotation.order='ZYX';collar.rotation.z=.86;const tag=add(new T.CylinderGeometry(.045,.045,.012,14),std({color:0xffcf3a,metalness:.5,roughness:.35}),body);tag.position.set(.72,.15,0);tag.rotation.set(0,0,1.2);
const head=new T.Group();head.position.set(.68,.42,0);body.add(head);
part('head',(x,y,z)=>x>.462&&y>.022&&z<.036?[NOSE]:[TAN,WH,Math.max(sm(.055,.02,z+wob(x,y,z)*.6)*sm(.0,.12,x),sm(.24,.31,x+wob(x,y,z)-Math.max(0,y-.08)))],0,0,0,head);
const jaw=part('jaw',()=>[WH],.09,-.035,0,head);const tg=add(new T.SphereGeometry(.06,14,10),std({color:0xe8788a,roughness:.45}),jaw);tg.scale.set(1.9,.3,.72);tg.position.set(.27,-.012,0);const mouth=add(new T.SphereGeometry(.07,12,8),new T.MeshBasicMaterial({color:0x3a1518}),head);mouth.scale.set(1.9,.35,.7);mouth.position.set(.22,-.045,0);
for(const s of[1,-1]){const e=add(new T.SphereGeometry(.031,14,12),std({color:0x1c0f08,roughness:.12}),head);e.position.set(.222,.118,.108*s);const l=add(new T.SphereGeometry(.008,8,6),new T.MeshBasicMaterial({color:0xffffff}),head);l.position.set(.248,.132,.112*s)}
const ears=[1,-1].map(s=>{const g=part('ear',(x,y)=>[RED,TAN,sm(-.1,-.3,y)*.5],.0,.2,.135*s,head);g.userData.s=s;return g});
const leg=(u,l,x,y,z,ky,kx)=>{const a=part(u,(X,Y,Z)=>[TAN,WH,sm(-.08,-.2,Y+wob(X,Y,Z))],x,y,z),b=part(l,()=>[WH],kx,ky,0,a);return[a,b]};
const FL=[1,-1].map(s=>leg('fu','fl',.36,-.12,.13*s,-.29,-.03)),HL=[1,-1].map(s=>leg('hu','hl',-.44,-.04,.125*s,-.31,.08));const tail=part('tail',(x,y)=>[TAN,WH,sm(.26,.36,y)],-.6,.12,0);await rest();
// petals knocked loose
const PN=soft?40:90,PT=[...Array(PN)].map(()=>({l:0})),pet=new T.InstancedMesh(new T.CircleGeometry(.055,6),new T.MeshBasicMaterial({color:0xffcf1c,side:T.DoubleSide}),PN);pet.frustumCulled=false;pet.instanceMatrix.setUsage(T.DynamicDrawUsage);sc.add(pet);
// running
const D={x:-3.6,z:-4,h:0,v:0,ph:0,tx:3,tz:-2,sit:0,want:0,y:0,vy:0,hold:0},M={auto:!calm,last:-99,i:0};let T0=4,phone=false,tk=0,tilt=.1;
const LAPS=[[4.6,-3.6],[2.2,1.2],[-3.4,.6],[-5.4,-5],[-1,-9],[4.4,-8]],lim=()=>phone?2.6:6.4;
const HINT=$('say').innerHTML,kick0=()=>{M.auto=false;M.last=T0;kick()};
const call=()=>{D.want=D.want?0:1;$('call').textContent=D.want?'Go run!':'Whistle';$('say').innerHTML=D.want?'Good dog! Tap Go run and it’s back to the buttercups.':HINT;kick0();if(!D.want)M.auto=true;if(calm){D.sit=D.want;place0();tick(.001);draw()}};$('call').onclick=call;
const place0=()=>{if(D.want){D.x=sx();D.z=SZ();D.h=Math.PI/2-.25}else{D.x=phone?.4:2.2;D.z=-1;D.h=.7}},sx=()=>phone?.1:1.6,SZ=()=>phone?3.4:2.9;
const ray=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),-.3),hit=new T.Vector3(),aim=e=>{if(D.want)return;const r=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);if(!ray.ray.intersectPlane(pl,hit)||hit.z<-30){hit.set(ray.ray.direction.x*22,0,-11)}kick0();D.tx=Math.max(-lim()*1.25,Math.min(lim()*1.25,hit.x));D.tz=Math.max(-13,Math.min(2.4,hit.z));if(calm){D.x=D.tx;D.z=D.tz;tick(.001);draw()}};
let dn=null;cv.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'&&!calm)aim(e)});cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')dn=[e.clientX,e.clientY];else aim(e)});cv.addEventListener('pointerup',e=>{if(dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<10)aim(e);dn=null});cv.addEventListener('pointercancel',()=>dn=null);
const m4=new T.Matrix4(),q4=new T.Quaternion(),eu=new T.Euler(),v3=new T.Vector3(),s3=new T.Vector3(1,1,1),lp=(a,b,t)=>a+(b-a)*t;
function tick(dt){T0+=dt;time.value=T0;const ez=k=>Math.min(1,dt*k);
 if(!calm&&!D.want&&!M.auto&&T0-M.last>7)M.auto=true;if(D.want){D.tx=sx();D.tz=SZ()}else if(M.auto){const t=LAPS[M.i%LAPS.length];D.tx=t[0]*(phone?.42:1);D.tz=t[1];if(Math.hypot(D.tx-D.x,D.tz-D.z)<1.7)M.i++}
 let dx=D.tx-D.x,dz=D.tz-D.z,dist=Math.hypot(dx,dz);const there=dist<(D.want?.35:.5);
 if(!calm){let w=there?Math.PI/2-(D.want?.25:.9):Math.atan2(dz,dx);let a=((w-D.h+Math.PI*3)%(Math.PI*2))-Math.PI;const vt=there?0:Math.min(5.4,1.2+dist*1.5)*(1-.5*Math.min(1,Math.abs(a)/2));D.v+=(vt-D.v)*ez(vt<D.v?6:2.6);D.h+=Math.max(-4.2,Math.min(4.2,a*4.5))*dt;D.x+=Math.cos(D.h)*D.v*dt;D.z+=Math.sin(D.h)*D.v*dt;D.sit+=((there&&D.want&&D.v<.6?1:0)-D.sit)*ez(5)}
 const run=sm(.3,2.6,D.v)*(1-D.sit),old=D.ph;D.ph+=dt*(run>.02?lp(1.25,2.05,sm(1,5,D.v)):0)*Math.PI*2*.92;const p=D.ph,air=Math.sin(p),up=Math.max(0,air),big=.5+.5*Math.sin(p*.25+1);
 const py=run*(Math.pow(up,1.1)*lp(.26,.62,big*sm(2.4,5,D.v)));D.vy=(py-D.y)/Math.max(dt,.004);D.y=py;const S=D.sit,br=Math.sin(T0*9)*.5+.5;
 dog.position.set(D.x,.74*1.12+D.y-S*.17,D.z);dog.rotation.set(0,-D.h,0);const pit=run*Math.cos(p)*.26;body.rotation.z=pit+S*.62;body.position.set(-S*.02,S*.02,0);
 const kd=Math.max(-1,Math.min(1,D.vy*.35));head.rotation.set(S*Math.sin(T0*.8)*.24,S*Math.sin(T0*.5)*.18,-pit*.75-S*.52+.06*Math.sin(T0*2)*(1-run)+run*.06);jaw.rotation.z=-.12-.07*br*(S+.35);
 for(const e of ears){const s=e.userData.s;e.rotation.set(-s*(.2+run*(.55-kd*1.15)+S*.04*Math.sin(T0*3)),0,-.12-run*.55)}
 const st=Math.cos(p);FL.forEach(([a,b],i)=>{const o=i*.32,c=Math.cos(p-o),k=Math.sin(p-o);a.rotation.z=lp(run*(c*1.0+.15)-(1-run)*0,-S*.62+.04,S);b.rotation.z=lp(run*(-Math.max(0,-c*.4+k*.9)*1.25),0,S)});
 HL.forEach(([a,b],i)=>{const o=i*.26+Math.PI*.92,c=Math.cos(p-o),k=Math.sin(p-o);a.rotation.z=lp(run*(c*1.0-.1),.72,S);b.rotation.z=lp(run*(.25+Math.max(0,k)*.9),-1.32,S);a.position.y=-.04-S*.03;a.position.z=(i?-1:1)*(.125+S*.05)});
 tail.rotation.set(Math.sin(T0*(S?13:8))*.5*(1-run*.6),0,run*(.35-kd*.4)-S*.35);
 tk+=dt;if(tk>.1||calm){tk=0;for(let i=TR-1;i>1;i--)trail[i].copy(trail[i-1]);if(TR>1)trail[1].set(D.x,D.z,.95)}for(let i=1;i<TR;i++)trail[i].z=Math.max(0,trail[i].z-dt*(.45));trail[0].set(D.x+Math.cos(D.h)*.2,D.z+Math.sin(D.h)*.2,1-.55*Math.min(1,D.y*1.5));
 if(run>.3&&Math.floor((p-.35)/6.283)!==Math.floor((old-.35)/6.283)){let c=soft?6:12;for(const o of PT)if(o.l<=0&&c-->0){const a=Math.random()*6.28,r=Math.random();Object.assign(o,{l:1.5,x:D.x+Math.cos(a)*.3,y:.75,z:D.z+Math.sin(a)*.3,a:Math.cos(a)*r*1.4+Math.cos(D.h)*D.v*.3,b:1.3+Math.random()*1.7,c:Math.sin(a)*r*1.4+Math.sin(D.h)*D.v*.3,s:Math.random()*9})}}
 PT.forEach((o,i)=>{if(o.l>0){o.l-=dt;o.b-=3.6*dt;o.a*=1-dt;o.c*=1-dt;o.x+=o.a*dt;o.y=Math.max(.3,o.y+Math.max(-1,o.b)*dt);o.z+=o.c*dt;const s=Math.min(1,o.l*2.5);pet.setMatrixAt(i,m4.compose(v3.set(o.x,o.y,o.z),q4.setFromEuler(eu.set(T0*5+o.s,o.s,T0*3)),s3.set(s,s*.7,s)))}else pet.setMatrixAt(i,m4.makeScale(0,0,0))});pet.instanceMatrix.needsUpdate=true;
 const cx=(phone?D.x*.72:D.x*.12);cam.userData.x=lp(cam.userData.x??cx,cx,calm?1:ez(1.8));cam.position.set(cam.userData.x,phone?2.5:2.15,phone?11.2:9.6);cam.lookAt(cam.userData.x,cam.position.y-10*tilt,cam.position.z-10);bu.uX.value=cam.userData.x*.09}
let ratio=soft?.8:1,slow=0,prev=0;function size(){const w=cv.clientWidth,h=cv.clientHeight,a=w/h;phone=a<1;ren.setPixelRatio(Math.min(devicePixelRatio||1,phone?1.75:1.5)*ratio);ren.setSize(w,h,false);cam.aspect=a;cam.fov=phone?38:30;const hz=+getComputedStyle(hero).getPropertyValue('--hz')||.42;tilt=(1-2*hz)*Math.tan(cam.fov*Math.PI/360);cam.updateProjectionMatrix();bu.uH.value=1-hz;bu.uA.value=a}
const draw=()=>ren.render(sc,cam);let raf=0,vis=true,last=0;
function step(n){raf=0;const dt=last?Math.max(0,Math.min(.05,(n-last)/1000)):.016;last=n;if(prev&&n-prev>50&&n-prev<400){if(++slow>10&&ratio>.6){ratio*=.86;slow=0;size()}}else if(slow>0)slow-=.2;prev=n;tick(dt);draw();if(vis&&!calm)raf=requestAnimationFrame(step)}
function kick(){if(calm||raf||!vis)return;last=prev=0;raf=requestAnimationFrame(step)}
size();ren.setPixelRatio(1);ren.setSize(192,108,false);
{const all=sc.children.filter(o=>!o.isLight);tick(.016);all.forEach(o=>o.visible=false);for(let i=0;i<all.length;i++){all[i].visible=true;ren.render(sc,cam);await rest()}}
size();if(calm)place0();else for(let i=0;i<60;i++)tick(.03);await rest();tick(.016);draw();hero.classList.add('on');
new ResizeObserver(()=>{size();draw()}).observe(cv);new IntersectionObserver(e=>{vis=e[0].isIntersecting;kick()}).observe(hero);document.addEventListener('visibilitychange',()=>{vis=!document.hidden;kick()});
kick();
