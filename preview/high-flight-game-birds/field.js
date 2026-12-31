import * as T from './lib/three.js';
import SHAPES from './dog.js';
const $=i=>document.getElementById(i),cv=$('field'),hero=$('top'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const soft=(()=>{try{const g=document.createElement('canvas').getContext('webgl'),x=g.getExtension('WEBGL_debug_renderer_info'),r=x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):'';g.getExtension('WEBGL_lose_context')?.loseContext();return/swiftshader|llvmpipe|software|basic render/i.test(r)}catch{return false}})();
let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:!soft,powerPreference:'high-performance'})}catch(e){hero.classList.add('flat');throw e}
const rest=()=>new Promise(r=>setTimeout(r,12));await rest();
ren.outputColorSpace=T.SRGBColorSpace;ren.toneMapping=T.NoToneMapping;
let sd=11;const rnd=(a=0,b=1)=>a+(b-a)*((sd=(sd*16807)%2147483647)/2147483647),sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,200),time={value:0};
sc.add(new T.HemisphereLight(0xfff0d8,0x8a6a34,1.750));const sun=new T.DirectionalLight(0xfff0c8,2.3);sun.position.set(-8,7,-5);sc.add(sun);const fl=new T.DirectionalLight(0xffffff,1.15);fl.position.set(4,5,12);sc.add(fl);
const std=o=>new T.MeshStandardMaterial({roughness:.85,...o}),add=(g,m,p=sc)=>{const o=new T.Mesh(g,m);p.add(o);return o};
const N=`float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}`;
// first light: sky, haze and two ranks of pines
const bu={uT:time,uH:{value:.6},uA:{value:1.6},uX:{value:0}};
const back=add(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:bu,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:`varying vec2 v;uniform float uT,uH,uA,uX;${N}
float pines(vec2 p,float s,float d){float m=0.;for(int k=-1;k<2;k++){float c=floor(p.x*s)+float(k),r=h(vec2(c,d)),x=(p.x*s-c-.5-(r-.5)*.7)/s,H=.11+.13*h(vec2(c,d+3.));float t=p.y/H;if(t>1.||t<0.)continue;float w=(.020+.022*h(vec2(c,d+5.)))*smoothstep(1.02,.6,t)*smoothstep(.30,.52,t)*(.55+.75*n(vec2(p.x*90.,p.y*120.+r*40.)));m=max(m,step(abs(x),max(w,.0022*(1.3-t))));}return m;}
void main(){float y=(v.y-uH);vec2 p=vec2((v.x-.5)*uA+uX,y);float t=clamp(y/(1.-uH),0.,1.);
vec3 k=mix(vec3(.98,.66,.33),vec3(.90,.76,.56),smoothstep(.0,.28,t));k=mix(k,vec3(.30,.53,.64),smoothstep(.22,1.,t));
float cl=n(vec2(p.x*2.2+uT*.012,p.y*9.))*.6+n(vec2(p.x*5.,p.y*22.))*.4;k=mix(k,vec3(1.,.86,.68),smoothstep(.52,.82,cl)*.55*smoothstep(.1,.5,t));
vec2 sn=p-vec2(mix(-.13,.27,step(1.,uA))*min(uA,1.8),.085);k+=vec3(1.,.62,.24)*exp(-dot(sn,sn)*22.)*.38+vec3(1.,.9,.7)*smoothstep(.030,.026,length(sn));
float lo=.030+.018*n(vec2(p.x*9.,1.));
float a=max(pines(p*vec2(1.,1.35),17.,2.),smoothstep(lo*1.2,lo*1.1,p.y));k=mix(k,mix(vec3(.62,.42,.25),vec3(.36,.36,.30),.45),a*.72);
float b=max(pines(p,9.,8.),step(p.y,.020+.022*n(vec2(p.x*24.,5.))));k=mix(k,vec3(.285,.255,.170)+vec3(.30,.17,.06)*exp(-dot(sn,sn)*9.),b*.94);
k=mix(k,vec3(.86,.55,.27),(1.-smoothstep(-.01,.05,y))*.45);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));back.frustumCulled=false;back.renderOrder=-10;
const HZ='vec3(.66,.41,.17)';
{const g=new T.PlaneGeometry(90,60,1,1);g.rotateX(-Math.PI/2);g.translate(0,0,-18);const o=add(g,new T.ShaderMaterial({uniforms:{},vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 w;${N}
void main(){vec3 k=mix(vec3(.10,.05,.016),vec3(.24,.135,.045),n(w.xz*vec2(3.,2.)))*${soft?'1.7':'1.'};k=mix(k,${HZ},smoothstep(-5.,-32.,w.z));gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));o.renderOrder=-5}await rest();
// broomsedge, pushed aside by the dog and by your pointer
const TR=soft?5:12,trail=[...Array(TR)].map(()=>new T.Vector3(0,-99,0)),uni={uT:time,uP:{value:trail},uD:{value:new T.Vector3(0,0,-99)}};
const bend=`uniform float uT;uniform vec3 uP[${TR}];uniform vec3 uD;attribute vec4 a;attribute vec3 c;varying vec3 k;varying float y,far;${N}
vec3 place(vec3 p){float s=sin(a.w),q=cos(a.w);vec3 r=vec3(p.x*q-p.z*s,p.y,p.x*s+p.z*q)*a.z;float hh=max(0.,r.y);vec2 o=a.xy;vec2 mv=vec2(0.);float down=0.;
for(int i=0;i<${TR};i++){vec2 e=o-uP[i].xy;float d=length(e);float f=uP[i].z*(1.-smoothstep(.15,1.05,d));mv+=e/(d+.08)*f;down=max(down,f);}
float l=length(mv);if(l>1.)mv/=l;float w=n(o*.35+vec2(uT*.55,uT*.2))-.45;vec2 wind=vec2(w*.55+.05*sin(uT*2.6+o.x*3.+o.y),w*.2);
float b=hh*hh;r.xz+=mv*hh*.85+wind*b*.6;r.y*=1.-.62*down;return vec3(r.x+o.x,r.y,r.z+o.y);}`;
const X0=(z)=>3+(9.5-z)*.66,mk=(geo,cnt,place,mat)=>{const g=new T.InstancedBufferGeometry();g.index=geo.index;for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);const a=new Float32Array(cnt*4),c=new Float32Array(cnt*3);for(let i=0;i<cnt;i++){const r=place(i);a.set(r[0],i*4);c.set(r[1],i*3)}g.setAttribute('a',new T.InstancedBufferAttribute(a,4));g.setAttribute('c',new T.InstancedBufferAttribute(c,3));g.instanceCount=cnt;const o=add(g,mat);o.frustumCulled=false;return o};
const spot=(far=1.7)=>{const u=rnd(),z=6.1-Math.pow(u,far)*31,x=rnd(-1,1)*X0(z);return[x,z]};

{const p=[],ix=[];const B=soft?5:8;for(let b=0;b<B;b++){const t=b/B*6.28+rnd(-.3,.3),x=Math.cos(t)*rnd(.02,.13),z=Math.sin(t)*rnd(.02,.13),H=rnd(.55,1),l=rnd(.08,.34),w=soft?rnd(.010,.017):rnd(.0055,.0115),cx=Math.cos(t),cz=Math.sin(t),o=p.length/3;for(const[h,q]of[[0,1],[.45,.85],[.8,.5],[1,0]]){const s=l*h*h;if(q){p.push(x+cx*s-cz*w*q,H*h,z+cz*s+cx*w*q,x+cx*s+cz*w*q,H*h,z+cz*s-cx*w*q)}else p.push(x+cx*s,H*h,z+cz*s)}ix.push(o,o+1,o+2,o+2,o+1,o+3,o+2,o+3,o+4,o+4,o+3,o+5,o+4,o+5,o+6)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);
 mk(g,soft?2600:15500,()=>{let[x,z]=spot(1.55);const near=1+Math.max(0,-z)*.045;let s=rnd(.5,.98);if(z>4.6)s*=.62;const u=rnd(),m=[.36+.24*u,.17+.14*u,.035+.05*rnd()];if(rnd()<.30){m[0]=.30;m[1]=.10;m[2]=.024}else if(rnd()<.14){m[0]=.20;m[1]=.20;m[2]=.06}return[[x,z,s*near,rnd(0,6.28)],m]},
 new T.ShaderMaterial({side:T.DoubleSide,uniforms:uni,vertexShader:bend+`void main(){vec3 p=place(position);y=position.y;k=c;far=smoothstep(-5.,-27.,a.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 k;varying float y,far;void main(){vec3 q=mix(k*.10,k*1.05,smoothstep(0.,.8,y))+vec3(.20,.115,.03)*smoothstep(.62,1.,y);q=mix(q,${HZ},far*.85);gl_FragColor=vec4(q,1.);
#include <colorspace_fragment>
}`}))}await rest();
{// broomsedge plumes: a stalk with a pale tuft
 const p=[],pc=[],ix=[];for(const[fx,fz,H]of[[0,0,1],[.09,.05,.82],[-.07,.08,.9]]){let o=p.length/3;p.push(fx-.006,0,fz,fx+.006,0,fz,fx,H,fz);for(let i=0;i<3;i++)pc.push(.30,.15,.04);ix.push(o,o+1,o+2);for(let q=0;q<2;q++){const e=p.length/3,cx=q?0:1,cz=q?1:0;for(const[w,h]of[[0,.62],[.022,.76],[-.022,.80],[.018,.94],[-.014,.98],[0,1.1]]){p.push(fx+cx*w,H*h,fz+cz*w);const l=.7+.4*h;pc.push(.72*l,.50*l,.25*l)}ix.push(e,e+1,e+2,e+1,e+2,e+3,e+2,e+3,e+4,e+3,e+4,e+5)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('pc',new T.Float32BufferAttribute(pc,3));g.setIndex(ix);
 mk(g,soft?700:2800,()=>{let[x,z]=spot(1.4);return[[x,z,rnd(.8,1.18)*(z>4.6?.6:1)*(1+Math.max(0,-z)*.04),rnd(0,6.28)],[rnd(.8,1.1),0,0]]},
 new T.ShaderMaterial({side:T.DoubleSide,uniforms:uni,vertexShader:'attribute vec3 pc;varying vec3 col;'+bend+`void main(){vec3 q=position;q.xz*=1.+smoothstep(-2.,-22.,a.y);vec3 p=place(q);col=pc*c.x;far=smoothstep(-5.,-27.,a.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 col;varying float far;void main(){vec3 q=mix(col,${HZ}*1.1,far*.7);gl_FragColor=vec4(q,1.);
#include <colorspace_fragment>
}`}))}await rest();
// the dog
const shape=(k,paint)=>{const b=Uint8Array.from(atob(SHAPES[k]),c=>c.charCodeAt(0)),d=new DataView(b.buffer),n=d.getUint32(0,true),m=d.getUint32(4,true),p=new Float32Array(n*3),r=new Float32Array(n*3),x=new Uint16Array(m),c=new Float32Array(n*3);let o=8;for(let i=0;i<n*3;i++,o+=2)p[i]=d.getInt16(o,true)/8000;for(let i=0;i<m;i++,o+=2)x[i]=d.getUint16(o,true);for(let i=0;i<n*3;i++,o++)r[i]=d.getInt8(o)/127;const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(r,3));g.setIndex(new T.BufferAttribute(x,1));const t=new T.Color(),u=new T.Color();for(let i=0;i<n;i++){const q=paint(p[i*3],p[i*3+1],Math.abs(p[i*3+2]));t.set(q[0]);if(q[1]){u.set(q[1]);t.lerp(u,q[2])}t.toArray(c,i*3)}g.setAttribute('color',new T.BufferAttribute(c,3));return g};
const fur=std({vertexColors:true,roughness:.9}),TAN=0xfff6e8,RED=0x5a2a16,LIV=0x6b3219,WH=0xfff8ec,NOSE=0x1d1512,wob=(x,y,z)=>.03*Math.sin(x*21+y*13)+.02*Math.sin(z*37+x*9);
const dog=new T.Group(),body=new T.Group();dog.add(body);sc.add(dog);dog.scale.setScalar(1.12);
const part=(k,paint,x,y,z,p=body)=>{const g=new T.Group();g.position.set(x,y,z);add(shape(k,paint),fur,g);p.add(g);return g};
part('torso',(x,y,z)=>[WH,LIV,Math.max(sm(.24,.20,Math.hypot(x+.18+wob(x,y,z),(y-.17)*1.3)),sm(.13,.09,Math.hypot(x+.52+wob(y,x,z),(y-.12)*1.2)))],0,0,0);
const collar=add(new T.TorusGeometry(.162,.026,8,24),std({color:0xff5a14,roughness:.5}),body);collar.position.set(.59,.3,0);collar.rotation.set(0,Math.PI/2,0);collar.rotation.order='ZYX';collar.rotation.z=.86;const tag=add(new T.CylinderGeometry(.045,.045,.012,14),std({color:0xffcf3a,metalness:.5,roughness:.35}),body);tag.position.set(.72,.15,0);tag.rotation.set(0,0,1.2);
const head=new T.Group();head.position.set(.68,.42,0);body.add(head);
part('head',(x,y,z)=>x>.462&&y>.022&&z<.036?[NOSE]:[LIV,WH,Math.max(sm(.034,.012,z+wob(x,y,z)*.5)*sm(.0,.12,x),sm(.27,.33,x+wob(x,y,z)-Math.max(0,y-.08)))],0,0,0,head);
const jaw=part('jaw',()=>[WH],.09,-.035,0,head);const tg=add(new T.SphereGeometry(.06,14,10),std({color:0xe8788a,roughness:.45}),jaw);tg.scale.set(1.9,.3,.72);tg.position.set(.27,-.012,0);const mouth=add(new T.SphereGeometry(.07,12,8),new T.MeshBasicMaterial({color:0x3a1518}),head);mouth.scale.set(1.9,.35,.7);mouth.position.set(.22,-.045,0);
for(const s of[1,-1]){const e=add(new T.SphereGeometry(.031,14,12),std({color:0x1c0f08,roughness:.12}),head);e.position.set(.222,.118,.108*s);const l=add(new T.SphereGeometry(.008,8,6),new T.MeshBasicMaterial({color:0xffffff}),head);l.position.set(.248,.132,.112*s)}
const ears=[1,-1].map(s=>{const g=part('ear',(x,y)=>[RED,LIV,.4],.0,.2,.135*s,head);g.userData.s=s;return g});
const leg=(u,l,x,y,z,ky,kx)=>{const a=part(u,(X,Y,Z)=>[TAN,WH,sm(-.08,-.2,Y+wob(X,Y,Z))],x,y,z),b=part(l,()=>[WH],kx,ky,0,a);return[a,b]};
const FL=[1,-1].map(s=>leg('fu','fl',.36,-.12,.13*s,-.29,-.03)),HL=[1,-1].map(s=>leg('hu','hl',-.44,-.04,.125*s,-.31,.08));const tail=part('tail',(x,y)=>[WH,LIV,sm(.1,.02,y)*.8],-.6,.12,0);await rest();
// the birds: one tube for the body, feathers for wings and tail
const col=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]},mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const KIND={
quail:{n:soft?11:16,size:1.08,spine:[[-.25,.03,.012],[-.12,.0,.088],[.03,-.012,.122],[.14,.035,.094],[.205,.092,.056],[.262,.118,.060],[.312,.108,.036],[.35,.092,.006]],tail:[.15,.9,5],wing:.34,beat:58,up:5.6,out:7.4,alt:[1.7,3.7],
 paint(k,f,x){const d=Math.sin(x*150+f*7),W=col(0xfff4df),D=col(0x2a160d),R=col(0x9c4a22);if(k>6.2)return col(0x20160f);if(k>4.25)return f<.5?mixc(R,D,.6):f<.98?W:f<1.5?D:W;if(k>3.75)return f<.9?mixc(R,D,.5):D;const top=mixc(col(0x7e4a28),D,d>.45?.65:.05),side=mixc(R,W,d>.5?.75:0),bel=mixc(W,D,Math.sin(x*210)*Math.cos(f*13)>.35?.75:.04);return f<1.1?top:f<1.95?side:bel},wc:[0x6f5038,0x9b7b58,0xd9bd92],tc:[0x6d655c,0x8c8379]},
pheasant:{n:3,size:1.25,spine:[[-.36,.03,.014],[-.18,.0,.095],[.02,-.015,.142],[.17,.04,.115],[.27,.14,.060],[.335,.225,.060],[.392,.222,.038],[.44,.205,.006]],tail:[.92,.2,5],wing:.46,beat:44,up:4.9,out:6.4,alt:[2.1,3.3],
 paint(k,f,x){const d=Math.sin(x*110+Math.sin(f*9)*2);if(k>6.2)return col(0xd9cda6);if(k>4.45)return k>4.8&&k<6&&f>.7&&f<1.75?col(0xd4180f):col(0x0f3d3f);if(k>3.95)return col(0xfffaf0);if(k<1.3)return mixc(col(0x8f8a3c),col(0x5c6a3a),d>0?1:0);return f<1.05?mixc(col(0xc06a1e),col(0xffe3a8),d>.55?.8:0):f<2.4?mixc(col(0xb8431a),col(0x260f08),d>.72?.85:0):col(0x3a1a10)},wc:[0x7d6a52,0xb09670,0xe6d3ae],tc:[0xb08848,0x3c2513]},
chukar:{n:soft?7:9,size:1.16,spine:[[-.27,.03,.012],[-.13,.0,.092],[.03,-.012,.126],[.145,.04,.096],[.215,.105,.056],[.272,.134,.058],[.322,.124,.034],[.368,.108,.007]],tail:[.15,.8,5],wing:.37,beat:54,up:4.6,out:8.6,alt:[1.4,2.9],
 paint(k,f,x){const K=col(0x17120f),G=col(0x9a9da0);if(k>6.1)return col(0xd62b1c);if(k>4.3)return f<.8?G:f<1.25?K:col(0xfff0d6);if(k>3.75)return f<.8?G:f<1.3?K:f<2.6?col(0xfff0d6):K;if(k>3.45&&f>1.2)return K;if(f<1.25)return mixc(col(0xa3978a),G,.5);if(f<2.25&&k<3.1)return Math.sin(x*92)>.15?col(0xf6e6cb):Math.sin(x*92)>-.55?K:col(0x8d4a2a);return k>2.7?G:col(0xe2b274)},wc:[0x8b8075,0xb3a797,0xe3d3b4],tc:[0xa5502a,0xb9643a]}};
function hatch(K){const p=[],c=[],w=[],ix=[],S=K.spine,R=34,G=22,cr=(a,b,d,e,t)=>.5*((2*b)+(-a+d)*t+(2*a-5*b+4*d-e)*t*t+(-a+3*b-3*d+e)*t*t*t),at=k=>{const i=Math.min(S.length-2,Math.floor(k)),t=k-i,q=j=>S[Math.max(0,Math.min(S.length-1,j))];return[0,1,2].map(m=>cr(q(i-1)[m],q(i)[m],q(i+1)[m],q(i+2)[m],t))};
for(let i=0;i<=R;i++){const k=i/R*(S.length-1),[x,y,r0]=at(k),r=Math.max(.004,r0),a=at(Math.max(0,k-.05)),b=at(Math.min(S.length-1,k+.05)),l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;for(let j=0;j<=G;j++){const f=j/G*Math.PI*2,q=Math.cos(f)*r,ff=Math.PI-Math.abs(f-Math.PI);p.push(x+nx*q,y+ny*q,Math.sin(f)*r*.95);c.push(...K.paint(k,ff,x));w.push(0,0);if(i<R&&j<G){const o=i*(G+1)+j;ix.push(o,o+G+1,o+1,o+1,o+G+1,o+G+2)}}}
const quill=(bx,by,bz,dx,dz,L,wd,A,Bc,s,sp)=>{const o=p.length/3,nx=-dz,nz=dx;for(const[t,q]of[[0,.55],[.35,1],[.75,.95],[.94,.6],[1.02,0]]){for(const m of q?[-1,1]:[0]){const x=bx+dx*L*t+nx*wd*q*m,z=bz+dz*L*t+nz*wd*q*m;p.push(x,by-.05*Math.pow(Math.abs(z)/K.wing,2),z);c.push(...mixc(A,Bc,m>0?.85:t>.9?.7:Math.sin(t*22)>.5?.4:0));w.push(s,sp?Math.min(1,Math.abs(z)/K.wing):0)}}for(let i=0;i<3;i++){const a=o+i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}ix.push(o+6,o+7,o+8)};
const[A,Bq,C]=K.wc.map(col),W=K.wing;for(const s of[1,-1]){const F=15;for(let i=0;i<F;i++){const f=i/(F-1),az=.05+W*.46*Math.min(1,f*1.7),ax=.105+.03*Math.sin(Math.min(1,f*1.7)*3.1),th=-1.62+Math.pow(f,1.35)*1.78,L=W*(.50+.12*Math.sin(f*2.8));quill(ax,.052+i*.0006,s*az,Math.sin(th),s*Math.cos(th),L,.030*W/.34,A,Bq,s,1)}
for(let i=0;i<9;i++){const f=i/8,az=.04+W*.46*f;quill(.128+.02*Math.sin(f*3.1),.062,s*az,-.93,s*.36,W*.27,.030*W/.34,Bq,C,s,1)}}
const[L,sp,n]=K.tail,[ta,tb]=K.tc.map(col);for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*sp;quill(S[0][0]+.08,S[0][1]+.02-Math.abs(a)*.01,(i-(n-1)/2)*.012,-Math.cos(a),Math.sin(a),(L+.08)*(1-Math.abs(i-(n-1)/2)*(L>.5?.17:.03)),L>.5?.022:.028,ta,tb,0,0)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('wg',new T.Float32BufferAttribute(w,2));g.setIndex(ix);g.computeVertexNormals();return g}
const bmat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{},vertexShader:`attribute vec3 color;attribute vec2 wg;attribute vec2 fl;varying vec3 k,nn;varying float wi;void main(){vec3 p=position,q=normal;float s=wg.x;wi=abs(s);if(wi>.5){float a=fl.x*(.62+.5*wg.y);vec2 d=vec2((p.z-s*.045)*s,p.y-.05);d.x*=1.-fl.y*.35;float c=cos(a),e=sin(a);p.z=s*(.045+d.x*c-d.y*e);p.y=.05+d.y*c+d.x*e;float o=q.z*s;q=vec3(q.x,q.y*c+o*e,s*(o*c-q.y*e));}k=color;nn=normalize(mat3(instanceMatrix)*q);gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 k,nn;varying float wi;void main(){vec3 m=normalize(nn);if(!gl_FrontFacing&&wi<.5)m=-m;float s=dot(m,normalize(vec3(-.62,.60,-.42)));s=wi>.5?abs(s)*.75+.25:max(s,0.);float hm=.5+.5*m.y;vec3 L=mix(vec3(.46,.33,.22),vec3(.72,.76,.80),hm)+vec3(1.25,.92,.56)*s+vec3(.28,.24,.2)*max(m.z,0.);gl_FragColor=vec4(k*L,1.);
#include <colorspace_fragment>
}`});
for(const k in KIND){const K=KIND[k],g=hatch(K);K.fl=new T.InstancedBufferAttribute(new Float32Array(K.n*2),2);K.fl.setUsage(T.DynamicDrawUsage);g.setAttribute('fl',K.fl);K.mesh=new T.InstancedMesh(g,bmat,K.n);K.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);K.mesh.frustumCulled=false;sc.add(K.mesh);K.b=[...Array(K.n)].map((_,i)=>({i,on:0}));await rest()}
// seed heads and down knocked loose by the rise
const PN=soft?30:80,PT=[...Array(PN)].map(()=>({l:0})),pet=new T.InstancedMesh(new T.CircleGeometry(.03,5),new T.MeshBasicMaterial({color:0xffe6bd,side:T.DoubleSide}),PN);pet.frustumCulled=false;pet.instanceMatrix.setUsage(T.DynamicDrawUsage);sc.add(pet);
const m4=new T.Matrix4(),q4=new T.Quaternion(),eu=new T.Euler(),v3=new T.Vector3(),s3=new T.Vector3(1,1,1),lp=(a,b,t)=>a+(b-a)*t;
// the hunt: dog on point, covey up, whistle, back in the grass
const D={x:-2,z:-1.5,h:0,v:0,ph:0,pt:1},C={x:0,z:-1.5},G={s:'set',k:'quail',t:0,i:0};let T0=4,phone=false,tk=0,tilt=.1,mouse=null;
const SPOTS=[[2.3,-.7,-1],[1.5,-2.6,1],[3.1,-3.2,-1],[1.8,-1.2,1],[2.6,-4,-1]],say=t=>{$('say').innerHTML=t},TAP=()=>`The dog is on point. <b>${matchMedia('(hover:none)').matches||phone?'Tap':'Click'} the grass by its nose.</b>`;
const btn=$('go'),label=()=>{btn.textContent=G.s==='air'?'Whistle them back':'Flush them'};
const spotAt=i=>{const s=SPOTS[i%SPOTS.length];C.x=phone?-s[2]*(.75+.12*(i%3)):s[0];C.z=s[1];C.d=s[2]},post=()=>[C.x+C.d*(phone?1.45:1.95),C.z+.25];
function flush(){G.s='air';G.t=0;const K=KIND[G.k];for(const k in KIND)if(k!==G.k)KIND[k].b.forEach(o=>o.on=0);const n=K.n,base=Math.random()*6.28;K.b.forEach((o,i)=>{let a=base+i/n*6.283+(Math.random()-.5)*.5;if(n<4)a=[-1.05,-2.3,.35][i]+(Math.random()-.5)*.3;if(Math.sin(a)>.55&&i%3)a+=Math.PI;if(!phone&&C.x>0&&Math.cos(a)<-.12)a=Math.PI-a;Object.assign(o,{on:1,back:0,w:-(n<4?i*.42:Math.random()*.34),x:C.x+Math.cos(a)*.5*Math.random(),y:.25,z:C.z+Math.sin(a)*.3,h:a,vy:0,v:1.2,tr:(Math.random()-.5)*.7,alt:(K.alt[0]+Math.random()*(K.alt[1]-K.alt[0]))*(phone?.7:1),p:Math.random()*6.28,g:0})});
 let c=soft?22:60;for(const o of PT)if(c-->0){const a=Math.random()*6.28,r=Math.random();Object.assign(o,{l:1.2+Math.random()*1.3,x:C.x+Math.cos(a)*r*.7,y:.6+Math.random()*.4,z:C.z+Math.sin(a)*r*.6,a:Math.cos(a)*r*2.2,b:1.5+Math.random()*3,c:Math.sin(a)*r*2.2,s:Math.random()*9})}
 say($(G.k).dataset.t);label();kick()}
function recall(){G.s='in';G.t=0;G.i++;spotAt(G.i);KIND[G.k].b.forEach((o,i)=>{const s=i%2?1:-1,w=phone?5:9.5;Object.assign(o,{on:1,back:1,w:-Math.random()*.8,d:1.9+Math.random()*.5,s:[s*(w+Math.random()*3),2.6+Math.random()*1.6,-7-Math.random()*9],e:[C.x+(Math.random()-.5)*.8,.16,C.z+(Math.random()-.5)*.6],p:Math.random()*6.28,g:0});[o.x,o.y,o.z]=o.s});say('Here they come, back to the covey.');label();kick()}
// a bobwhite's two notes
function whistle(){try{const a=whistle.a||(whistle.a=new(window.AudioContext||window.webkitAudioContext)());a.resume();const t=a.currentTime+.02;for(const[s,d,f0,f1,v]of[[0,.16,1650,1750,.05],[.42,.34,1750,2850,.09]]){const o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(f0,t+s);o.frequency.exponentialRampToValueAtTime(f1,t+s+d*.8);g.gain.setValueAtTime(0,t+s);g.gain.linearRampToValueAtTime(v,t+s+.04);g.gain.setValueAtTime(v,t+s+d*.7);g.gain.linearRampToValueAtTime(0,t+s+d);o.connect(g).connect(a.destination);o.start(t+s);o.stop(t+s+d+.05)}}catch{}}
const still=up=>{if(up){flush();for(let i=0;i<52;i++)tick(.0167)}else{for(const k in KIND)KIND[k].b.forEach(o=>o.on=0);PT.forEach(o=>o.l=0);G.s='set';[D.x,D.z]=post();say(TAP())}label();tick(.001);draw()};
btn.onclick=()=>{if(G.s==='air'){if(G.k==='quail')whistle();calm?still(0):recall()}else if(G.s==='set')calm?still(1):flush()};
document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{G.k=b.dataset.k;document.querySelectorAll('[data-k]').forEach(o=>o.setAttribute('aria-pressed',o===b));calm?still(1):flush()});
const ray=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),-.4),hit=new T.Vector3(),at=e=>{const r=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);return ray.ray.intersectPlane(pl,hit)&&hit.z>-26};
const tap=e=>{if(G.s==='air'){say(`They’re gone. <b>Whistle them back</b> and the dog will find them again.`);return}if(G.s!=='set'||!at(e))return;const d=Math.hypot(hit.x-C.x,(hit.z-C.z)*.7);if(d<(phone?1.15:1.35))calm?still(1):flush();else say('Not there. Look where the dog is pointing.')};
let dn=null;cv.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'&&!calm){mouse=at(e)?[hit.x,hit.z]:null;kick()}});cv.addEventListener('pointerleave',()=>mouse=null);cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')dn=[e.clientX,e.clientY];else tap(e)});cv.addEventListener('pointerup',e=>{if(dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<10)tap(e);dn=null});cv.addEventListener('pointercancel',()=>dn=null);
function fly(K,dt){let left=0;const hide=i=>K.mesh.setMatrixAt(i,m4.makeScale(0,0,0));K.b.forEach((o,i)=>{if(!o.on)return hide(i);left++;o.w+=dt;const t=o.w;if(t<=0)return hide(i);let pit,A;
 if(o.back){const u=Math.min(1,t/o.d),e=1-Math.pow(1-u,1.7),q=[0,1,2].map(j=>{const m=j===1?2.2:(o.s[j]+o.e[j]*2)/3;return o.s[j]*(1-e)*(1-e)+2*m*e*(1-e)+o.e[j]*e*e}),dx=q[0]-o.x,dy=q[1]-o.y,dz=q[2]-o.z;if(Math.hypot(dx,dz)>1e-4)o.h=Math.atan2(dz,dx);[o.x,o.y,o.z]=q;pit=Math.max(-.6,Math.min(.4,Math.atan2(dy,Math.hypot(dx,dz)+.001)));if(u>.86)pit+=(u-.86)*5;o.p+=dt*K.beat*.8;const gl=sm(.35,.5,u)*(1-sm(.82,.9,u));A=lp(Math.sin(o.p)*.95+.15,-.22,gl);if(u>=1){o.on=0;return hide(i)}}
 else{o.v+=((t<.25?2.5:K.out)-o.v)*Math.min(1,dt*2.6);const want=t<.5?K.up*(phone?.8:1):(o.alt-Math.max(0,t-1.7)*.7-o.y)*2;o.vy+=(want-o.vy)*Math.min(1,dt*(t<.3?9:3));o.h+=o.tr*dt*sm(.5,1.4,t);const b=sm(.05,.6,t);o.x+=Math.cos(o.h)*o.v*b*dt;o.z+=Math.sin(o.h)*o.v*b*dt;o.y=Math.max(.2,o.y+o.vy*dt);pit=Math.atan2(o.vy,o.v+1.2)*.8;o.p+=dt*K.beat*(1-.35*sm(1,2.5,t));o.g=lp(o.g,t>1.5&&Math.sin(t*3+i*2)>.1?1:0,Math.min(1,dt*7));A=lp(Math.sin(o.p)*1.08+.12,-.2,o.g);if(o.z<-25||o.z>11||Math.abs(o.x)>19||t>6){o.on=0;return hide(i)}}
 const s=K.size;K.mesh.setMatrixAt(i,m4.compose(v3.set(o.x,o.y,o.z),q4.setFromEuler(eu.set(o.back?0:o.tr*1.2*sm(.4,1,t),-o.h,pit,'YZX')),s3.set(s,s,s)));K.fl.setXY(i,A,A<-.4?.4:0)});K.mesh.instanceMatrix.needsUpdate=true;K.fl.needsUpdate=true;return left}
function tick(dt){T0+=dt;time.value=T0;G.t+=dt;const ez=k=>Math.min(1,dt*k);let left=0;for(const k in KIND)left+=fly(KIND[k],dt);
 if(G.s==='in'&&!left){G.s='set';say(TAP());label()}
 // dog
 const[px,pz]=G.s==='in'&&G.t<1.1?[D.x,D.z]:post(),dx=px-D.x,dz=pz-D.z,dist=Math.hypot(dx,dz),there=dist<.16||G.s==='air';
 if(!calm){const look=G.s==='air'?D.h:Math.atan2(C.z-D.z,C.x-D.x),w=there?look:Math.atan2(dz,dx),a=((w-D.h+Math.PI*5)%(Math.PI*2))-Math.PI,vt=there?0:Math.min(3.4,.5+dist*1.9)*(1-.6*Math.min(1,Math.abs(a)/2));D.v+=(vt-D.v)*ez(vt<D.v?9:3);D.h+=Math.max(-5,Math.min(5,a*5))*dt;D.x+=Math.cos(D.h)*D.v*dt;D.z+=Math.sin(D.h)*D.v*dt;D.pt+=((there&&G.s!=='air'&&D.v<.3?1:0)-D.pt)*ez(5)}else{D.pt=G.s==='air'?0:1;D.v=0;D.h=Math.atan2(C.z-D.z,C.x-D.x)}
 const run=sm(.2,1.8,D.v),S=D.pt,idle=(1-run)*(1-S);D.ph+=dt*run*lp(7,11.5,sm(1,3.4,D.v));const p=D.ph;
 dog.position.set(D.x,.83+run*Math.abs(Math.sin(p))*.09-S*.03,D.z);dog.rotation.set(0,-D.h,0);body.rotation.z=run*Math.sin(p*2)*.05-S*.05;
 const up=G.s==='air'?sm(0,.4,G.t)*(1-sm(2.4,3.6,G.t)):0;head.rotation.set(0,idle*Math.sin(T0*1.3)*.3,.02-S*.16+up*.5+run*Math.sin(p*2)*.05);jaw.rotation.z=-.03-(idle+run)*(.10+.06*Math.sin(T0*9));tg.visible=S<.5;
 for(const e of ears){const s=e.userData.s;e.rotation.set(-s*(.08+run*.2*Math.abs(Math.sin(p))+up*.12),0,-.05+S*.1)}
 FL.forEach(([a,b],i)=>{const q=p+i*Math.PI;a.rotation.z=run*Math.sin(q)*.62+(i?0:S*.95);b.rotation.z=-run*Math.max(0,Math.cos(q))*.95-(i?0:S*1.75)});
 HL.forEach(([a,b],i)=>{const q=p+Math.PI*(1-i);a.rotation.z=run*Math.sin(q)*.55-S*(i?.12:.28);b.rotation.z=run*Math.max(0,Math.cos(q))*.7+S*.05});
 tail.rotation.set(idle*Math.sin(T0*9)*.45+run*Math.sin(T0*12)*.25,0,-S*.42+run*.15);
 // grass
 tk+=dt;if(tk>.1||calm){tk=0;for(let i=TR-1;i>3;i--)trail[i].copy(trail[i-1]);trail[3].set(D.x,D.z,.8)}for(let i=3;i<TR;i++)trail[i].z=Math.max(0,trail[i].z-dt*.5);trail[0].set(D.x+Math.cos(D.h)*.25,D.z+Math.sin(D.h)*.25,.86);trail[1].set(C.x,C.z,G.s==='air'?Math.max(0,1-G.t*.75):0);if(mouse)trail[2].set(lp(trail[2].x,mouse[0],ez(12)),lp(trail[2].y,mouse[1],ez(12)),.7);else trail[2].z*=1-ez(3);
 PT.forEach((o,i)=>{if(o.l>0){o.l-=dt;o.b-=3*dt;o.a*=1-1.4*dt;o.c*=1-1.4*dt;o.x+=o.a*dt;o.y=Math.max(.3,o.y+Math.max(-.7,o.b)*dt);o.z+=o.c*dt;const s=Math.min(1,o.l*2);pet.setMatrixAt(i,m4.compose(v3.set(o.x,o.y,o.z),q4.setFromEuler(eu.set(T0*4+o.s,o.s,T0*2,'XYZ')),s3.set(s,s*.6,s)))}else pet.setMatrixAt(i,m4.makeScale(0,0,0))});pet.instanceMatrix.needsUpdate=true;
 const cx=(C.x+D.x)/2*(phone?.8:.12);cam.userData.x=lp(cam.userData.x??cx,cx,calm?1:ez(1.6));cam.position.set(cam.userData.x,phone?1.9:1.75,phone?9.6:8.2);cam.lookAt(cam.userData.x,cam.position.y-10*tilt,cam.position.z-10);bu.uX.value=cam.userData.x*.03}
let ratio=soft?.8:1,slow=0,prev=0;function size(){const w=cv.clientWidth,h=cv.clientHeight,a=w/h,was=phone;phone=a<1;if(was!==phone){spotAt(G.i);if(G.s==='set')say(TAP())}ren.setPixelRatio(Math.min(devicePixelRatio||1,phone?1.75:1.5)*ratio);ren.setSize(w,h,false);cam.aspect=a;cam.fov=phone?40:32;const hz=+getComputedStyle(hero).getPropertyValue('--hz')||.55;tilt=(1-2*hz)*Math.tan(cam.fov*Math.PI/360);cam.updateProjectionMatrix();bu.uH.value=1-hz;bu.uA.value=a}
const draw=()=>ren.render(sc,cam);let raf=0,vis=true,last=0;
function step(n){raf=0;const dt=last?Math.max(0,Math.min(.05,(n-last)/1000)):.016;last=n;if(prev&&n-prev>50&&n-prev<400){if(++slow>10&&ratio>.6){ratio*=.86;slow=0;size()}}else if(slow>0)slow-=.2;prev=n;tick(dt);draw();if(vis&&!calm)raf=requestAnimationFrame(step)}
function kick(){if(calm||raf||!vis)return;last=prev=0;raf=requestAnimationFrame(step)}
spotAt(0);size();[D.x,D.z]=post();D.h=Math.atan2(C.z-D.z,C.x-D.x);ren.setPixelRatio(1);ren.setSize(192,108,false);
flush();cancelAnimationFrame(raf);raf=1;for(let i=0;i<52;i++)tick(.0167);
{const all=sc.children.filter(o=>!o.isLight);all.forEach(o=>o.visible=false);for(let i=0;i<all.length;i++){all[i].visible=true;ren.render(sc,cam);await rest()}}
size();draw();hero.classList.add('on');raf=0;
new ResizeObserver(()=>{size();draw()}).observe(cv);new IntersectionObserver(e=>{vis=e[0].isIntersecting;kick()}).observe(hero);document.addEventListener('visibilitychange',()=>{vis=!document.hidden;kick()});
if(!calm)setTimeout(()=>{if(G.s==='air'&&!G.i)recall()},4300);
kick();
