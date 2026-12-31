import * as T from './lib/three.js';
import SHAPES from './herd.js';
const $=i=>document.getElementById(i),cv=$('water'),hero=$('top'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const soft=(()=>{try{const g=document.createElement('canvas').getContext('webgl'),x=g.getExtension('WEBGL_debug_renderer_info'),r=x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'';g.getExtension('WEBGL_lose_context')?.loseContext();return/swiftshader|llvmpipe|software|basic render/i.test(r)}catch{return false}})();
let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:!soft,powerPreference:'high-performance'})}catch(e){hero.classList.add('flat');throw e}
const rest=()=>new Promise(r=>setTimeout(r,12));await rest();
ren.outputColorSpace=T.SRGBColorSpace;ren.toneMapping=T.NoToneMapping;
let sd=7;const rnd=(a=0,b=1)=>a+(b-a)*((sd=(sd*16807)%2147483647)/2147483647);
const HZ=0xd3e8ea,sc=new T.Scene();sc.fog=new T.Fog(HZ,38,125);const cam=new T.PerspectiveCamera(34,1,.1,400),time={value:0};
sc.add(new T.HemisphereLight(0xffffff,0x6f8f8c,2.0));const SUN=new T.Vector3(.42,.62,-.55).normalize(),sun=new T.DirectionalLight(0xfff0cf,1.9);sun.position.copy(SUN).multiplyScalar(30);sc.add(sun);const fill=new T.DirectionalLight(0xffffff,1.1);fill.position.set(-6,7,14);sc.add(fill);
const std=o=>new T.MeshStandardMaterial({roughness:.75,...o}),add=(g,m,p=sc)=>{const o=new T.Mesh(g,m);p.add(o);return o};
// sky
const back=add(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{uT:time,uH:{value:.65}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:`varying vec2 v;uniform float uT,uH;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float y=(v.y-uH)/(1.-uH);vec3 top=vec3(.965,.807,.545),mid=vec3(.86,.86,.78),low=vec3(.651,.807,.823);vec3 k=mix(low,mid,smoothstep(0.,.45,y));k=mix(k,top,smoothstep(.3,1.,y));float c=n(vec2(v.x*5.+uT*.006,y*7.))*.6+n(vec2(v.x*13.+uT*.01,y*19.))*.4;k=mix(k,vec3(1.),smoothstep(.52,.85,c)*smoothstep(.0,.12,y)*(1.-smoothstep(.35,.75,y))*.75);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));back.frustumCulled=false;back.renderOrder=-10;
// land: middle x, z, half width, half depth, height
const L=[[-21,-17,17,4.4,1.05],[-9.5,-7.4,2.7,.95,.3],[-25,-5.2,3.4,1.1,.34],[4.2,-11.4,1.0,5.6,0]];
const land=(x,z)=>{let d=99;for(const l of L){const q=Math.hypot((x-l[0])/l[2],(z-l[1])/l[3]);d=Math.min(d,(q-1)*Math.min(l[2],l[3]))}return d};
const sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
const W=[[.9,.42,.55,1.15,.5],[-.35,.94,.92,1.5,.27],[.7,-.71,1.75,2.1,.11],[-.8,-.6,3.1,2.9,.05]];
const amp=x=>.07+.5*sm(1,17,x),wave=(x,z,t)=>{let y=0;for(const w of W)y+=Math.sin((x*w[0]+z*w[1])*w[2]+t*w[3])*w[4];return y*amp(x)};
// water
const NX=soft?80:170,NZ=soft?70:130,wg=new T.BufferGeometry();{const p=[],ix=[];for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++)p.push(i/NX*2-1,0,j/NZ);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+NX+1;ix.push(a,a+1,b,b,a+1,b+1)}wg.setAttribute('position',new T.Float32BufferAttribute(p,3));wg.setIndex(ix)}
const wu={uT:time,uCX:{value:0},uSun:{value:SUN},uCam:{value:new T.Vector3()},uW:{value:1},uB:{value:new T.Vector3()},uL:{value:L.map(l=>new T.Vector4(l[0],l[1],l[2],l[3]))}};
const water=add(wg,new T.ShaderMaterial({uniforms:wu,vertexShader:`uniform float uT,uCX,uW;varying vec3 w;varying vec2 g;varying float am;
void main(){float dz=pow(position.z,2.6);float z=12.-dz*190.;float hw=(9.+(14.-z)*.62)*uW;float x=uCX+position.x*hw;am=.07+.5*smoothstep(1.,17.,x);float far=1.-smoothstep(35.,110.,12.-z);float y=0.;g=vec2(0.);
${W.map(w=>`{float a=(x*${w[0].toFixed(2)}+z*${w[1].toFixed(2)})*${w[2].toFixed(2)}+uT*${w[3].toFixed(2)};y+=sin(a)*${w[4].toFixed(2)};g+=vec2(${w[0].toFixed(2)},${w[1].toFixed(2)})*cos(a)*${(w[2]*w[4]).toFixed(4)};}`).join('\n')}
y*=am*far;g*=am*far;w=vec3(x,y,z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
fragmentShader:`uniform float uT;uniform vec3 uSun,uCam,uB;uniform vec4 uL[4];varying vec3 w;varying vec2 g;varying float am;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float r(vec2 p){return n(p*1.6+vec2(uT*.35,uT*.2))*.6+n(p*3.7-vec2(uT*.5,-uT*.3))*.4;}
void main(){vec3 V=uCam-w;float D=length(V);V/=D;float fd=1./(1.+D*.028+D*D*.0011);vec2 p=w.xz*vec2(1.,1.5);float e=.09,r0=r(p);vec2 dn=vec2(r(p+vec2(e,0.))-r0,r(p+vec2(0.,e))-r0)/e;float S=smoothstep(.0,15.,w.x);
vec3 N=normalize(vec3(-g.x-dn.x*(.2+.16*S)*fd,1.,-g.y-dn.y*(.2+.16*S)*fd));
float d=99.;for(int i=0;i<4;i++){vec4 l=uL[i];d=min(d,(length((w.xz-l.xy)/l.zw)-1.)*min(l.z,l.w));}
vec3 sound=mix(vec3(.052,.235,.215),vec3(.12,.36,.30),r0),ocean=mix(vec3(.004,.085,.20),vec3(.01,.20,.33),r0*.8+w.y*.5);
float bar=smoothstep(.45,.75,n(w.xz*vec2(.14,.3)+3.))*(1.-S);vec3 c=mix(mix(sound,vec3(.30,.50,.38),bar*.55),ocean,S);
c=mix(vec3(.56,.62,.44),c,smoothstep(-.1,2.3,d+(r0-.5)*.6));
vec2 q=w.xz-vec2(20.,-7.6);q=mat2(.94,.34,-.34,.94)*q;float hull=1.-smoothstep(.7,1.15,length(q/vec2(4.2,1.0))+(r0-.5)*.5);c=mix(c,vec3(.0,.02,.05),hull*.75);
float F=.03+.97*pow(1.-max(dot(N,V),0.),5.);F=min(F,.72);vec3 R=reflect(-V,N);vec3 sky=mix(vec3(.63,.79,.81),vec3(.86,.80,.62),smoothstep(.0,.55,R.y));c=mix(c,sky,F);
vec3 H=normalize(uSun+V);float gl=pow(max(dot(N,H),0.),170.);c+=vec3(1.,.93,.76)*gl*1.5;c+=vec3(.05,.17,.15)*max(0.,w.y)*S*1.2;
float sh=1.-smoothstep(.2,1.0,length((w.xz-uB.xy-vec2(-.3,.45))/vec2(2.3,1.3)));c*=1.-.38*sh;
float f=smoothstep(.62,.72,r0+.2*sin(uT*1.1+w.x*.9))*(1.-smoothstep(.0,.55,d));f+=(1.-smoothstep(.0,.13,abs(d-.12)))*.6;f+=smoothstep(.36,.62,w.y+(r0-.5)*.55)*S*.8*step(D,60.);c=mix(c,vec3(.93,.97,.96),clamp(f,0.,1.)*.85);
c=mix(c,vec3(.651,.807,.823),smoothstep(38.,125.,D));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));water.frustumCulled=false;await rest();
// islands
const hgt=(l,x,z)=>{const q=Math.hypot((x-l[0])/l[2],(z-l[1])/l[3]);return q>1?-.3*(q-1)*6:l[4]*(sm(0,.55,1-q)*(.7+.3*Math.sin(x*1.1+z)*Math.sin(x*.43-z*1.7))+.1)-.04};
const landM=std({vertexColors:true,roughness:1});for(const l of L.slice(0,3)){const g=new T.PlaneGeometry(l[2]*2.3,l[3]*2.3,l[2]>9?90:30,22);g.rotateX(-Math.PI/2);g.translate(l[0],0,l[1]);const p=g.attributes.position,c=new Float32Array(p.count*3),t=new T.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=hgt(l,x,z);p.setY(i,y);t.set(0xf0dfb4).lerp(new T.Color(l[2]>9?0xa3a868:0x7f9a55),sm(.3,.75,y/l[4]+.25*Math.sin(x*2.1)*Math.sin(z*2.7)));t.toArray(c,i*3)}g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();add(g,landM)}
const m4=new T.Matrix4(),q4=new T.Quaternion(),eu=new T.Euler(),v3=new T.Vector3(),s3=new T.Vector3(),put=(o,i,x,y,z,s,rx=0,ry=0,rz=0,sy=s,sz=s)=>o.setMatrixAt(i,m4.compose(v3.set(x,y,z),q4.setFromEuler(eu.set(rx,ry,rz)),s3.set(s,sy,sz)));
{const p=[],k=[];for(let i=0;i<7;i++){const a=i*.9,x=Math.cos(a)*.07,z=Math.sin(a)*.07,b=(i%3-1)*.16,h=.5+.2*(i%2);p.push(x-.022,0,z,x+.022,0,z,x+b,h,z+.05);k.push(.35,.5,.2,.35,.5,.2,.78,.8,.42)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(k,3));g.computeVertexNormals();
 const N=soft?700:1700,o=new T.InstancedMesh(g,std({vertexColors:true,side:T.DoubleSide,roughness:1}),N);for(let i=0;i<N;i++){const l=L[i%7<4?0:i%2+1];let x,z,y,n=0;do{const a=rnd(0,6.28),r=Math.sqrt(rnd())*.86;x=l[0]+Math.cos(a)*r*l[2];z=l[1]+Math.sin(a)*r*l[3];y=hgt(l,x,z)}while(y<l[4]*.4&&n++<9);const big=l[2]>9;put(o,i,x,y-.03,z,big?rnd(.8,1.5):rnd(1.1,1.8),0,rnd(0,6),0,big?rnd(.5,1):rnd(1.1,1.7));o.setColorAt(i,new T.Color().setHSL(rnd(.17,.27),rnd(.3,.5),rnd(.5,.75)))}add(g,o.material).visible=false;sc.add(o)}
{const N=46,o=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),std({color:0xffffff,roughness:1,flatShading:true}),N);for(let i=0;i<N;i++){const x=-37+i*.72+rnd(-.3,.3),z=-18.6+rnd(-1,.7),s=rnd(.4,.95);put(o,i,x,hgt(L[0],x,z)+s*.35,z,s*1.3,0,rnd(0,6),0,s*.7);o.setColorAt(i,new T.Color(0x4f6f42).lerp(new T.Color(0x86945a),rnd()))}sc.add(o)}
{const N=78,o=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),std({color:0xffffff,roughness:1,flatShading:true}),N);for(let i=0;i<N;i++){const t=i/N,z=-16.6+t*10.6;put(o,i,4.2+rnd(-.75,.75)*(1-t*.3),rnd(-.05,.42),z,rnd(.35,.68),rnd(0,6),rnd(0,6),rnd(0,6));o.setColorAt(i,new T.Color(0x6f6d68).lerp(new T.Color(0xb3aa98),rnd()))}sc.add(o)}
{const o=add(new T.BoxGeometry(70,1.1,1),new T.MeshBasicMaterial({color:0x8fb0ac}));o.position.set(-62,.3,-95)}await rest();
// horses and dolphins
const shape=(k,paint)=>{const b=Uint8Array.from(atob(SHAPES[k]),c=>c.charCodeAt(0)),d=new DataView(b.buffer),n=d.getUint32(0,true),m=d.getUint32(4,true),p=new Float32Array(n*3),r=new Float32Array(n*3),x=new Uint16Array(m),c=new Float32Array(n*3);let o=8;for(let i=0;i<n*3;i++,o+=2)p[i]=d.getInt16(o,true)/8000;for(let i=0;i<m;i++,o+=2)x[i]=d.getUint16(o,true);for(let i=0;i<n*3;i++,o++)r[i]=d.getInt8(o)/127;const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(r,3));g.setIndex(new T.BufferAttribute(x,1));const t=new T.Color();for(let i=0;i<n;i++){t.set(paint(p[i*3],p[i*3+1],p[i*3+2]));t.toArray(c,i*3)}g.setAttribute('color',new T.BufferAttribute(c,3));return g};
const coat=(a,b)=>gz=>(x,y,z)=>{const mane=Math.abs(z)<.07&&(gz?(x>.5&&y>1.32-(x-.5)*1.25+.12):(x>.45&&x<1.05&&y>1.42+(x-.55)*.95))||x<-.9;return mane||y<.2?b:a};
const fur=std({vertexColors:true,roughness:.8}),HO=[[-15.2,-13.35,0,.25,0x9a5a2c,0x2a1a12],[-17.6,-13.7,1,2.8,0x7a4322,0x1f140e],[-12.6,-14.2,1,-.3,0xb07a45,0xe9d6ac],[-20.4,-13.9,0,2.9,0x5f3520,0x18100c],[-23.2,-14.3,1,.5,0x9a5a2c,0x2a1a12]].map(([x,z,g,r,a,b])=>{const o=add(shape(g?'graze':'stand',coat(a,b)(g)),fur);o.position.set(x,hgt(L[0],x,z)-.02,z);o.rotation.y=r;o.scale.setScalar(1.12);return o});await rest();
const dg=shape('dolphin',(x,y)=>y<-.1-.05*x*x?0xc9d3d6:0x5f7886),DO=[0,1].map(()=>add(dg,std({vertexColors:true,roughness:.3})));
// birds
const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute([0,0,-.12,0,0,.14,-.7,.12,.05,0,0,-.12,.7,.12,.05,0,0,.14],3));bg.computeVertexNormals();const birds=[...Array(9)].map((_,i)=>{const o=add(bg.clone(),new T.MeshBasicMaterial({color:0x3f5663,side:T.DoubleSide}));o.userData=[rnd(1.5,4.5),rnd(3,5.4),rnd(0,6),rnd(.35,.7)];return o});
// buoy over the wreck
const buoy=new T.Group();{const r=std({color:0xe2482d,roughness:.5});const a=add(new T.CylinderGeometry(.42,.52,.5,18),r,buoy);a.position.y=.1;const b=add(new T.CylinderGeometry(.1,.34,1.25,12),r,buoy);b.position.y=.95;const c=add(new T.SphereGeometry(.13,12,10),std({color:0xffe9a8,emissive:0xffc94a,emissiveIntensity:.6}),buoy);c.position.y=1.68}sc.add(buoy);await rest();
// the boat: bow points along +x
const boat=new T.Group(),hullG=(()=>{const NU=34,P=[],I=[],C=[],t=new T.Color();const ring=u=>{const x=-2.45+u*4.95,f=u**2.6,b=.86*(1-f*.98)*(.95+.05*Math.min(1,u*5)),s=.52+.24*u*u,k=-.34+.6*Math.max(0,(u-.62)/.38)**2.2,cb=b*.86*(1-.25*u),cy=k+.2+.22*u*u;return[[x,k,0],[x,cy,cb],[x+.02,(cy+s)/2,b*.95],[x+.05*u,s,b],[x+.05*u,s,b-.09],[x,s-.2,Math.max(0,b-.11)],[x,s-.2,0]]};const M=7;for(let i=0;i<=NU;i++){const r=ring(i/NU);for(const sg of[1,-1])for(let j=0;j<M;j++){const p=r[j];P.push(p[0],p[1],p[2]*sg);t.set(j>=5?0xd9d5c8:j===2?0xffffff:0xfdfdfb);t.toArray(C,C.length)}}
 for(let i=0;i<NU;i++)for(let s=0;s<2;s++)for(let j=0;j<M-1;j++){const a=i*M*2+s*M+j,b=a+M*2;s?I.push(a,b,a+1,b,b+1,a+1):I.push(a,a+1,b,b,a+1,b+1)}
 const r=ring(0),o=P.length/3;for(const p of[...r.slice(0,4),...r.slice(1,4).reverse().map(p=>[p[0],p[1],-p[2]])]){P.push(...p);t.set(0xf4f4f0).toArray(C,C.length)}for(let j=1;j<6;j++)I.push(o,o+j+1,o+j);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);const h=g.toNonIndexed();h.computeVertexNormals();return h})();
const white=std({color:0xffffff,roughness:.35,side:T.DoubleSide}),gelM=std({vertexColors:true,roughness:.3,side:T.DoubleSide}),navy=std({color:0x3f5f7f,roughness:.4}),blk=std({color:0x14191c,roughness:.45}),alu=std({color:0xe9eef0,roughness:.35});add(hullG,gelM,boat);
const box=(x,y,z,w,h,d,m,p=boat)=>{const o=add(new T.BoxGeometry(w,h,d),m,p);o.position.set(x,y,z);return o},tube=(a,b,r,m,p=boat)=>{const A=new T.Vector3(...a),Bv=new T.Vector3(...b),l=A.distanceTo(Bv),o=add(new T.CylinderGeometry(r,r,l,7),m,p);o.position.copy(A).lerp(Bv,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),Bv.sub(A).normalize());return o};
for(const s of[1,-1]){const pt=[];for(let i=0;i<=14;i++){const u=.02+i/14*.86,f=u**2.6;pt.push(new T.Vector3(-2.45+u*4.95,.34+.2*u*u,s*(.86*(1-f*.98)+.012)))}add(new T.TubeGeometry(new T.CatmullRomCurve3(pt),24,.026,5),navy,boat)}
box(-.25,.72,0,.72,.78,.62,white);const ws=box(.08,1.22,0,.04,.34,.58,new T.MeshStandardMaterial({color:0x9fd0dc,transparent:true,opacity:.55,roughness:.1}));ws.rotation.z=.3;box(-.98,.56,0,.36,.44,.7,white);box(-.98,.8,0,.4,.07,.74,std({color:0xc9ced0}));box(1.35,.47,0,.9,.1,.7,std({color:0xe8e4d8}));
for(const s of[1,-1]){tube([-.62,.4,.4*s],[-.42,2.35,.3*s],.032,alu);tube([.22,.4,.4*s],[.02,2.35,.3*s],.032,alu);tube([-.52,1.35,.35*s],[.12,1.35,.35*s],.024,alu)}
box(-.2,2.37,0,.86,.06,.82,white);for(const s of[1,-1]){tube([-.6,2.4,.38*s],[-.6,2.95,.38*s],.022,alu);tube([.18,2.4,.38*s],[.18,2.95,.38*s],.022,alu);tube([-.6,2.95,.38*s],[.18,2.95,.38*s],.022,alu)}tube([.18,2.95,-.38],[.18,2.95,.38],.022,alu);box(.08,2.72,0,.16,.46,.4,white);
{const sk=std({color:0xc98f68}),sh=std({color:0x5fbfb6}),kh=std({color:0xc8b78c});for(const s of[1,-1])tube([-.32,2.4,.09*s],[-.32,2.85,.08*s],.065,kh);const b=add(new T.CapsuleGeometry(.15,.3,5,12),sh,boat);b.position.set(-.32,3.08,0);for(const s of[1,-1])tube([-.3,3.2,.16*s],[.02,3.0,.13*s],.045,sh);const h=add(new T.SphereGeometry(.115,14,12),sk,boat);h.position.set(-.3,3.48,0);const c=add(new T.SphereGeometry(.125,14,8,0,6.3,0,1.6),navy,boat);c.position.set(-.3,3.5,0);box(-.15,3.5,0,.2,.02,.17,navy)}
{const e=add(new T.CapsuleGeometry(.23,.34,6,14),blk,boat);e.position.set(-2.72,.92,0);e.scale.set(1.15,1,.85);box(-2.72,.4,0,.24,.75,.16,blk);box(-2.5,.5,0,.2,.2,.3,blk);const l=add(new T.TorusGeometry(.232,.018,6,24),std({color:0xd8dcde}),boat);l.position.set(-2.72,.86,0);l.rotation.x=Math.PI/2;l.scale.set(1.15,.85,1)}
{tube([2.35,.78,.12],[1.35,.84,.42],.03,blk);box(1.3,.86,.42,.24,.12,.12,blk)}for(let i=0;i<6;i++){const z=-.35+i*.14;tube([-.66,2.35,z],[-1.25-.05*(i%3),3.9+.12*(i%2),z*1.5],.012,blk)}
sc.add(boat);
// wake
const TN=soft?64:120,CR=6,tr=[],kg=new T.BufferGeometry(),kp=new Float32Array((TN+1)*(CR+1)*3),ka=new Float32Array((TN+1)*(CR+1)*3);{const ix=[];for(let i=0;i<TN;i++)for(let j=0;j<CR;j++){const a=i*(CR+1)+j,b=a+CR+1;ix.push(a,a+1,b,b,a+1,b+1)}kg.setIndex(ix)}kg.setAttribute('position',new T.BufferAttribute(kp,3).setUsage(T.DynamicDrawUsage));kg.setAttribute('a',new T.BufferAttribute(ka,3).setUsage(T.DynamicDrawUsage));
const wake=add(kg,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{uT:time},vertexShader:'attribute vec3 a;varying vec3 v;varying vec2 w;void main(){v=a;w=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;varying vec2 w;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float u=abs(v.x),a=v.y;float k=n(w*3.4)*.55+n(w*8.)*.45;float e=smoothstep(.5,.86,u)*(1.-smoothstep(.88,1.,u));float m=exp(-u*u*(7.+a*4.))*(1.-a*.55);float d=max(e*1.05,m*1.15)*v.z*pow(1.-a,.9);float f=smoothstep(.62-d*.6,.92-d*.45,k+d*.3);gl_FragColor=vec4(vec3(.95,.985,.98),clamp(f*d*1.5,0.,.95));
#include <colorspace_fragment>
}`}));wake.frustumCulled=false;wake.renderOrder=2;
const PN=soft?60:150,pp=new Float32Array(PN*3),PV=[...Array(PN)].map(()=>({l:0,x:0,y:-9,z:0,a:0,b:0,c:0})),pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3).setUsage(T.DynamicDrawUsage));const spray=new T.Points(pg,new T.PointsMaterial({color:0xffffff,size:.13,transparent:true,opacity:.85,depthWrite:false}));spray.frustumCulled=false;spray.renderOrder=3;sc.add(spray);await rest();
// sailing
const SP={horses:[-14.2,-7.6],jetty:[8.8,-6.4],wreck:[16.6,-3.6]},TXT={horses:'Eco tours run through secluded barrier islands to see wild horses and dolphins up close.',jetty:'Half day trips fish live bottoms, wrecks and rock jetties for red drum, flounder, trout and sea bass.',wreck:'Weather permitting, a 3/4 day trip can reach ocean wrecks and travel up to 15 miles offshore.'},NM={horses:'Wild horses',jetty:'Rock jetty',wreck:'Ocean wreck'};
const B={x:-8,z:-1.2,h:.1,v:0,roll:0,pit:0,tx:-8,tz:-1,cx:-6},M={auto:!calm,i:0,wait:0,last:-99,at:''};let phone=false,T0=6;
const go=(x,z)=>{B.tx=Math.max(-24,Math.min(22,x));B.tz=Math.max(-8.2,Math.min(4.6,z));for(let i=0;i<14&&land(B.tx,B.tz)<1.7;i++)B.tz+=.6};
const say=k=>{if(M.at===k)return;M.at=k;const f=$('spot');f.innerHTML=k?`<b>${NM[k]}</b> ${TXT[k]}`:'<b>Point anywhere on the water.</b> The boat goes where you do.';document.querySelectorAll('[data-spot]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.spot===k))};
const user=()=>{M.auto=false;M.last=T0;kick()};document.querySelectorAll('[data-spot]').forEach(b=>b.onclick=()=>{user();M.goal=b.dataset.spot;go(...SP[M.goal]);if(calm){B.x=B.tx;B.z=B.tz;B.cx=B.x;tr.length=0;tick(.001);draw()}});
const ray=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),0),hit=new T.Vector3(),aim=e=>{const r=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);if(!ray.ray.intersectPlane(pl,hit)||hit.z<-40)return;user();M.goal='';go(hit.x,hit.z);if(calm){B.x=B.tx;B.z=B.tz;B.cx=B.x;tr.length=0;tick(.001);draw()}};
let dn=null;cv.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'&&!calm)aim(e)});cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')dn=[e.clientX,e.clientY];else aim(e)});cv.addEventListener('pointerup',e=>{if(dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<10)aim(e);dn=null});cv.addEventListener('pointercancel',()=>dn=null);
let tA=0;function tick(dt){T0+=dt;time.value=T0;
 if(!calm&&!M.auto&&T0-M.last>14){M.auto=true;M.goal=''}if(M.auto){const k=['horses','jetty','wreck'][M.i%3];go(...SP[k]);if(Math.hypot(B.tx-B.x,B.tz-B.z)<1.4&&(M.wait+=dt)>4.5){M.i++;M.wait=0}}
 if(!calm){const dx=B.tx-B.x,dz=B.tz-B.z,D=Math.hypot(dx,dz);let want=Math.atan2(dz,dx);
  // steer round the land: slide along the shore, never across it
  const grad=()=>{const e=.05,x=land(B.x+e,B.z)-land(B.x-e,B.z),z=land(B.x,B.z+e)-land(B.x,B.z-e),n=Math.hypot(x,z)||1;return[x/n,z/n]},la=land(B.x,B.z);
  if(la<3.4&&D>1){const[gx,gz]=grad(),ux=Math.cos(want),uz=Math.sin(want),into=ux*gx+uz*gz;if(into<-.05){let tx=-gz,tz=gx;if(tz<0){tx=-tx;tz=-tz}if(Math.abs(tz)<.35&&tx*ux<0){tx=-tx;tz=-tz}const w=la<1.9?1:(3.4-la)/1.5;want=Math.atan2(uz*(1-w)+(tz+gz*.35)*w,ux*(1-w)+(tx+gx*.35)*w)}}
  let a=((want-B.h+Math.PI*3)%(Math.PI*2))-Math.PI;const vt=D<.9?0:Math.min(8.4,D*1.15)*(1-.45*Math.min(1,Math.abs(a)/2));B.v+=(vt-B.v)*Math.min(1,dt*(vt<B.v?1.1:1.5));const tn=Math.max(-1.9,Math.min(1.9,a*2.3))*Math.min(1,B.v/2.4);B.h+=tn*dt;B.roll+=(tn*.17*Math.min(1,B.v/5)-B.roll)*Math.min(1,dt*4);
  B.x+=Math.cos(B.h)*B.v*dt;B.z+=Math.sin(B.h)*B.v*dt;const l=land(B.x,B.z);if(l<1.05){const[gx,gz]=grad();B.x+=gx*(1.05-l);B.z+=gz*(1.05-l)}const bx=B.x+Math.cos(B.h)*2.3,bz=B.z+Math.sin(B.h)*2.3,bl=land(bx,bz);if(bl<.5){const k=Math.min(1,dt*6)*(.5-bl),q=.05,x=land(bx+q,bz)-land(bx-q,bz),z=land(bx,bz+q)-land(bx,bz-q),n=Math.hypot(x,z)||1;B.x+=x/n*k;B.z+=z/n*k;B.v*=1-Math.min(.9,dt*2)}}
 const c=Math.cos(B.h),s=Math.sin(B.h),y0=wave(B.x,B.z,T0),yf=wave(B.x+c*1.9,B.z+s*1.9,T0),yb=wave(B.x-c*1.9,B.z-s*1.9,T0),yl=wave(B.x-s*.8,B.z+c*.8,T0),yr=wave(B.x+s*.8,B.z-c*.8,T0);
 boat.position.set(B.x,(y0*2+yf+yb)/4+.1+B.v*.016,B.z);boat.rotation.set(0,0,0);boat.rotateY(-B.h);boat.rotateZ(Math.atan2(yf-yb,3.8)*.85+B.v*.016);boat.rotateX(Math.atan2(yr-yl,1.6)*.45*-1+B.roll);wu.uB.value.set(B.x,B.z,0);
 tA+=dt;if(tA>.055){tA=0;if(B.v>.5){tr.unshift({x:B.x-c*2.3,z:B.z-s*2.3,nx:-s,nz:c,t:T0,v:Math.min(1,B.v/6)});if(tr.length>TN+1)tr.pop()}}while(tr.length&&T0-tr[tr.length-1].t>6.6)tr.pop();
 for(let i=0;i<=TN;i++){const p=tr[Math.min(i,tr.length-1)],hd=i===0&&p&&B.v>.5,a=p?(T0-p.t)/6.6:1,w=.32+a*6.6*.42*(p?p.v:0);for(let j=0;j<=CR;j++){const u=j/CR*2-1,o=(i*(CR+1)+j)*3;const X=p?(hd?B.x-c*2.3:p.x)+p.nx*u*w:0,Z=p?(hd?B.z-s*2.3:p.z)+p.nz*u*w:0;kp[o]=X;kp[o+1]=p?wave(X,Z,T0)+.045:-9;kp[o+2]=Z;ka[o]=u;ka[o+1]=Math.min(1,a);ka[o+2]=p&&i<tr.length?p.v:0}}kg.attributes.position.needsUpdate=kg.attributes.a.needsUpdate=true;
 let bn=B.v>2.4?Math.ceil(PN*dt*1.3):0;for(let i=0;i<PN;i++){const p=PV[i];if(p.l<=0&&bn>0){bn--;const sd=Math.random()<.5?1:-1,f=.6+Math.random()*.9;p.l=.75;p.x=B.x+c*f-s*sd*.6;p.z=B.z+s*f+c*sd*.6;p.y=y0+.12;const o=1.1+Math.random()*1.7;p.a=-s*sd*o+c*B.v*.35;p.c=c*sd*o+s*B.v*.35;p.b=.9+Math.random()*1.5}if(p.l>0){p.l-=dt;p.b-=6*dt;p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt}else p.y=-9;pp[i*3]=p.x;pp[i*3+1]=p.y;pp[i*3+2]=p.z}pg.attributes.position.needsUpdate=true;
 DO.forEach((o,i)=>{const P=3.4,t=((T0+i*.55)%P)/P,k=Math.min(1,t/.42),X=-10.5+k*4.4+i*.9,Y=-.75+Math.sin(k*Math.PI)*1.75;o.visible=t<.42;o.position.set(X,Y,-9.9-i*.9);o.rotation.set(0,0,Math.atan2(Math.cos(k*Math.PI)*1.75*Math.PI,4.4)*.9)});
 HO.forEach((o,i)=>{o.rotation.z=Math.sin(T0*.7+i*2)*.012});
 birds.forEach((o,i)=>{const[r,h,p,v]=o.userData,a=T0*v+p;o.position.set(20+Math.cos(a)*r*1.5,h+Math.sin(T0*.6+i)*.3,-8+Math.sin(a)*r);o.rotation.set(0,-a+Math.PI,.35);const f=Math.sin(T0*7+i*1.7)*(Math.sin(T0*.5+i)>.1?.28:.04)+.12,g=o.geometry.attributes.position;g.setY(2,f);g.setY(4,f);g.needsUpdate=true});
 const by=wave(20,-7.6,T0);buoy.position.set(18.9,by,-9.2);buoy.rotation.set(Math.sin(T0*.9)*.1,0,Math.sin(T0*1.2)*.13);
 let n='',bd=5.6;for(const k in SP){const d=Math.hypot(SP[k][0]-B.x,SP[k][1]-B.z);if(d<bd){bd=d;n=k}}say(M.goal||n);
 B.cx+=(B.x-B.cx)*Math.min(1,dt*1.7);const lim=phone?21:15,cx=Math.max(-lim-3,Math.min(lim,B.cx));cam.position.set(cx,phone?5.4:4.7,phone?20:16.5);cam.lookAt(cx,cam.position.y-cam.position.z*tilt,0);wu.uCam.value.copy(cam.position);wu.uCX.value=cx}
let ratio=soft?.8:1,slow=0,prev=0,tilt=.1;function size(){const w=cv.clientWidth,h=cv.clientHeight,a=w/h;phone=a<1;ren.setPixelRatio(Math.min(devicePixelRatio||1,phone?1.75:1.5)*ratio);ren.setSize(w,h,false);cam.aspect=a;cam.fov=phone?40:34;const hz=+getComputedStyle(hero).getPropertyValue('--hz')||.36,tf=Math.tan(cam.fov*Math.PI/360);tilt=(1-2*hz)*tf;cam.updateProjectionMatrix();wu.uW.value=Math.max(1,a*.9);back.material.uniforms.uH.value=1-hz}
const draw=()=>ren.render(sc,cam);let raf=0,vis=true,last=0;
function step(n){raf=0;const dt=last?Math.max(0,Math.min(.05,(n-last)/1000)):.016;last=n;if(prev&&n-prev>50&&n-prev<400){if(++slow>10&&ratio>.6){ratio*=.86;slow=0;size()}}else if(slow>0)slow-=.2;prev=n;tick(dt);draw();if(vis&&!calm)raf=requestAnimationFrame(step)}
function kick(){if(calm||raf||!vis)return;last=prev=0;raf=requestAnimationFrame(step)}
size();ren.setPixelRatio(1);ren.setSize(192,108,false);for(const o of[...sc.children]){if(!o.isMesh&&!o.isGroup&&!o.isPoints)continue;}
{const all=sc.children.filter(o=>!o.isLight),vs=all.map(o=>o.visible);all.forEach(o=>o.visible=false);tick(.016);all.forEach(o=>o.visible=false);for(let i=0;i<all.length;i++){all[i].visible=vs[i];if(i%3===2||i<4){ren.render(sc,cam);await rest()}}}
size();if(calm){[B.x,B.z]=SP.horses;B.cx=B.x}else for(let i=0;i<50;i++)tick(.03);await rest();tick(.016);draw();hero.classList.add('on');
new ResizeObserver(()=>{size();draw()}).observe(cv);new IntersectionObserver(e=>{vis=e[0].isIntersecting;kick()}).observe(hero);document.addEventListener('visibilitychange',()=>{vis=!document.hidden;kick()});
kick();
