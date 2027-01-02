import * as T from './three.js';
// One instrument, three true sizes. All lengths in millimetres; s = 0 violin, 1 viola, 2 cello.
const K={L:[356,410,755],U:[168,189,345],C:[112,131,232],W:[208,241,440],rib:[30,38,120],arch:[15.5,18,26],neck:[130,150,280],stop:[195,222,400],head:[107,120,204],
 nutW:[24,25.5,32],fbW:[42,46,63],fbL:[270,308,585],zN:[-9,-11,-27],zB:[42,49,107],fbR:[42,46,62],brH:[33,38,90],brW:[41.5,46,92],brT:[4.6,5.2,11],sp0:[16.5,17.5,22.5],sp1:[33.5,37,47],
 tpL:[108,124,235],after:[55,64,116],th:[4.5,5,7],ov:[3,3.3,4.6],peg:[25,28,47],pin:[0,0,140],bow:[745,745,745],str:[.55,.62,1.05]};
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const at=s=>{const o={},i=s<1?0:1,t=s-i;for(const k in K)o[k]=lerp(K[k][i],K[k][i+1],t);return o};
export function make(canvas,OUT,topURL,opt={}){
 const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:!!opt.keep});
 R.outputColorSpace=T.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
 const S=new T.Scene(),cam=new T.PerspectiveCamera(20,1,100,20000),G=new T.Group(),I=new T.Group();S.add(G);G.add(I);
 // light: a tall window on the left, a softer one on the right, a ceiling
 {const E=new T.Scene();E.background=new T.Color(0x39464a);const q=(w,h,x,y,z,c,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)};
  q(2.2,7,-7,2,4,0xfff4e2,9);q(1.2,6,7,1,3,0xdcecff,3.2);q(8,3,0,8,1,0xffffff,2.2);q(5,1.4,2,-6,3,0xbfd0d0,.8);
  const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(E,.02).texture;S.environmentIntensity=.42}
 const sun=new T.DirectionalLight(0xfff3e0,2.1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=4.5;sun.shadow.bias=-.0006;sun.shadow.normalBias=1.5;S.add(sun,sun.target);
 S.add(new T.HemisphereLight(0xffffff,0x8a6a55,.62));
 const wallM=new T.ShadowMaterial({color:0x17303a,opacity:.34}),wall=new T.Mesh(new T.PlaneGeometry(9000,6000),wallM),floor=new T.Mesh(new T.PlaneGeometry(9000,2400),new T.ShadowMaterial({color:0x17303a,opacity:.42}));
 wall.position.set(0,3000,-330);floor.rotation.x=-Math.PI/2;floor.position.z=870;wall.receiveShadow=floor.receiveShadow=true;S.add(wall,floor);
 const SUN=new T.Vector3(-900,1250,1500).normalize(),roomM=f=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{d:{value:SUN},k:{value:f},n:{value:opt.keep?0:1}},
  vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:`varying vec3 w;uniform vec3 d;uniform float k;uniform float n;float b(float x,float a,float c,float s){return smoothstep(a-s,a+s,x)*(1.-smoothstep(c-s,c+s,x));}
  void main(){vec3 p=w+d*((1500.-w.z)/d.z);vec2 q=p.xy-vec2(-1130.,0.);float s=16.,X=b(q.x,0.,235.,s)+b(q.x,262.,497.,s),Y=b(q.y,1180.,1560.,s)+b(q.y,1590.,1970.,s)+b(q.y,2000.,2380.,s);float L=X*Y;
  float g=0.;if(k>.5){float z=(w.z+330.)/118.,f=fract(z);g=(1.-smoothstep(0.,.035,f))*.16+.045*step(.5,fract(floor(z)*.5));g*=n;}
  vec3 c=mix(vec3(.10,.20,.23),vec3(1.,.985,.92),L/(L+g+.0001));gl_FragColor=vec4(c,max(L*(k>.5?.34:.40),g*(1.-L*.5)));}`});
 {const a=new T.Mesh(wall.geometry,roomM(0)),b=new T.Mesh(floor.geometry,roomM(1));a.position.copy(wall.position);a.position.z-=1;b.position.copy(floor.position);b.position.y=-1;b.rotation.copy(floor.rotation);a.renderOrder=b.renderOrder=-2;S.add(a,b)}
 // wood
 const wood=(base,stripe,n,vert)=>{const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,1024,256);let r=7;const rn=()=>(r=(r*16807)%2147483647)/2147483647;
  for(let i=0;i<n;i++){const X=rn()*1024,w=6+rn()*26;const g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'transparent');g.addColorStop(.5,stripe);g.addColorStop(1,'transparent');x.fillStyle=g;x.globalAlpha=.25+rn()*.5;x.save();x.transform(1,0,(rn()-.5)*.3,1,0,0);x.fillRect(X-40,0,w+80,256);x.restore()}
  x.globalAlpha=.16;for(let i=0;i<260;i++){x.fillStyle=rn()>.5?'#3a0d04':'#ffb066';x.fillRect(rn()*1024,rn()*256,40+rn()*160,1)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const top=new T.TextureLoader().load(topURL,()=>{M.top.needsUpdate=true;api.dirty=true;opt.ready&&opt.ready()});top.colorSpace=T.SRGBColorSpace;top.anisotropy=8;
 const V={roughness:.5,clearcoat:.8,clearcoatRoughness:.14,metalness:0};
 const M={top:new T.MeshPhysicalMaterial({...V,map:top,roughness:.68,specularIntensity:.35,clearcoat:.5,clearcoatRoughness:.2}),rib:new T.MeshPhysicalMaterial({...V,map:wood('#96300f','#4d1206',95)}),red:new T.MeshPhysicalMaterial({...V,map:wood('#8f2b10','#5a1607',50)}),
  edge:new T.MeshPhysicalMaterial({...V,color:0x8a3311}),neck:new T.MeshStandardMaterial({color:0xb9753f,roughness:.6}),ebony:new T.MeshPhysicalMaterial({color:0x0f0b0a,roughness:.5,specularIntensity:.55,clearcoat:.12,clearcoatRoughness:.4}),peg:new T.MeshPhysicalMaterial({...V,map:wood('#842609','#4a1105',50),roughness:.6,specularIntensity:.25,clearcoat:.3}),
  dark:new T.MeshStandardMaterial({color:0x140805,roughness:1}),maple:new T.MeshStandardMaterial({color:0xd9ad72,roughness:.62}),steel:new T.MeshStandardMaterial({color:0xd6d8da,metalness:.9,roughness:.25}),
  silver:new T.MeshStandardMaterial({color:0xc4bfb4,metalness:.75,roughness:.35}),bone:new T.MeshStandardMaterial({color:0xe9dfc9,roughness:.5}),hair:new T.MeshStandardMaterial({color:0xf0e6cf,roughness:.8}),stick:new T.MeshPhysicalMaterial({color:0x5a2312,roughness:.4,clearcoat:.6}),
  blur:new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false,side:2})};
 for(const k in M)M[k].side=T.DoubleSide;M.rib.map.repeat.set(5,1);M.chin=M.ebony.clone();M.chin.transparent=true;
 // ---- mesh helpers
 const mesh=(m,p=I,cast=true)=>{const o=new T.Mesh(new T.BufferGeometry(),m);o.castShadow=cast;o.receiveShadow=true;o.frustumCulled=false;p.add(o);return o};
 const norm=g=>{const P=g.attributes.position.array,X=g.index.array;let A=g.attributes.normal;if(!A)g.setAttribute('normal',A=new T.BufferAttribute(new Float32Array(P.length),3));const N=A.array;N.fill(0);
  for(let i=0;i<X.length;i+=3){const a=X[i]*3,b=X[i+1]*3,c=X[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],wx=P[c]-P[a],wy=P[c+1]-P[a+1],wz=P[c+2]-P[a+2],x=uy*wz-uz*wy,y=uz*wx-ux*wz,z=ux*wy-uy*wx;N[a]+=x;N[a+1]+=y;N[a+2]+=z;N[b]+=x;N[b+1]+=y;N[b+2]+=z;N[c]+=x;N[c+1]+=y;N[c+2]+=z}
  for(let i=0;i<N.length;i+=3){const l=1/(Math.hypot(N[i],N[i+1],N[i+2])||1);N[i]*=l;N[i+1]*=l;N[i+2]*=l}A.needsUpdate=true};
 const grid=(o,nu,nv,fn)=>{ // smooth surface; fn(i,j,out)->[x,y,z,u,v]
  const g=o.geometry,N=(nu+1)*(nv+1);if(!g.index){const ix=[];for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;ix.push(a,c,b,b,c,d)}g.setIndex(ix);g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(N*2),2))}
  const P=g.attributes.position.array,U=g.attributes.uv.array;let k=0,q=0;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const r=fn(i,j);P[k++]=r[0];P[k++]=r[1];P[k++]=r[2];U[q++]=r[3]??i/nu;U[q++]=r[4]??j/nv}
  g.attributes.position.needsUpdate=g.attributes.uv.needsUpdate=true;if(o!==front||!g.attributes.normal)norm(g)};
 const hard=(o,rings,cap=true)=>{ // crisp-edged sweep of equal rings
  const P=[],n=rings[0].length,tri=(a,b,c)=>P.push(...a,...b,...c);for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){const a=rings[j][i],b=rings[j][(i+1)%n],c=rings[j+1][i],d=rings[j+1][(i+1)%n];tri(a,b,c);tri(b,d,c)}
  if(cap)for(const[e,f]of[[rings[0],1],[rings.at(-1),0]])for(let i=1;i<n-1;i++)f?tri(e[0],e[i+1],e[i]):tri(e[0],e[i],e[i+1]);
  o.geometry.dispose();const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(P.length/3*2,2));const U=g.attributes.uv.array;for(let i=0;i<P.length/3;i++){U[i*2]=P[i*3+1]/120;U[i*2+1]=P[i*3+2]/60}g.computeVertexNormals();o.geometry=g};
 const box=(x,y,z,w,h,d)=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>[x+a*w/2,y,z+b*d/2]);
 // ---- outline
 const n=OUT.length,hw=OUT.map(p=>p[0]),vv=OUT.map(p=>p[1]),nx=[],nv=[];
 for(let i=0;i<n;i++){const a=Math.max(0,i-1),b=Math.min(n-1,i+1);const dx=hw[b]-hw[a],dy=(vv[b]-vv[a])*356,l=Math.hypot(dx,dy)||1;nx.push(dy/l);nv.push(-dx/l)}
 const HU=Math.max(...hw.filter((h,i)=>vv[i]<.3)),HC=Math.min(...hw.filter((h,i)=>vv[i]>.4&&vv[i]<.55)),HW=Math.max(...hw);
 // inner columns follow a smoothed width, so the corners do not shear the middle of the top
 const hs=hw.map((h,i)=>{let a=0,b=0;for(let j=0;j<n;j++){const q=Math.exp(-(((vv[j]-vv[i])/.022)**2)/2),d=(vv[Math.min(n-1,j+1)]-vv[Math.max(0,j-1)]);a+=q*d*hw[j];b+=q*d}return Math.min(a/b,i<20||i>n-20?h:1e9)}),hi=hw.map((h,i)=>{let m=h;for(let j=0;j<n;j++)if(Math.abs(vv[j]-vv[i])<.05)m=Math.min(m,Math.max(hs[j],0));return m*.86});
 {const c=hi.slice();for(let i=0;i<n;i++){let a=0,b=0;for(let j=0;j<n;j++){const q=Math.exp(-(((vv[j]-vv[i])/.02)**2)/2);a+=q*c[j];b+=q}hi[i]=Math.min(a/b,hw[i]*.9)}}
 const front=mesh(M.top),back=mesh(M.red),ribs=mesh(M.rib),e1=mesh(M.edge),e2=mesh(M.edge),fb=mesh(M.ebony),neck=mesh(M.neck),heel=mesh(M.red),pegbox=mesh(M.peg),pbin=mesh(M.dark),scroll=mesh(M.red),nut=mesh(M.ebony),tail=mesh(M.ebony),chin=mesh(M.chin),bridge=mesh(M.maple),collar=mesh(M.ebony),pin=mesh(M.steel),saddle=mesh(M.ebony);
 const strs=[0,1,2,3].map(()=>mesh(M.steel,I,false)),hums=[0,1,2,3].map(()=>{const m=mesh(M.blur.clone(),I,false);m.receiveShadow=false;return m}),tun=[0,1,2,3].map(()=>mesh(M.silver)),pegs=[0,1,2,3].map(()=>mesh(M.ebony)),eyes=[mesh(M.red),mesh(M.red)];
 const bowG=new T.Group();G.add(bowG);const stick=mesh(M.stick,bowG),hair=mesh(M.hair,bowG),frog=mesh(M.ebony,bowG),tip=mesh(M.bone,bowG),wrap=mesh(M.silver,bowG),pearl=mesh(M.bone,bowG),screw=mesh(M.silver,bowG);
 let Z={},geo={};
 function build(s){
  const p=at(s),L=p.L;geo=p;
  // width of each part of the body follows real bout widths
  const kw=v=>{const a=p.U/2/HU,b=p.C/2/HC,c=p.W/2/HW;return v<.2?a:v<.45?lerp(a,b,ss(.2,.45,v)):v<.52?b:lerp(b,c,ss(.52,.78,v))};
  const X=i=>hw[i]*kw(vv[i]),Y=i=>L*(1-vv[i]);
  const amp=v=>{const l=ss(0,.34,v)*ss(0,.3,1-v);return p.arch*(.12+.88*l)*ss(0,.05,v)*ss(0,.05,1-v)},dome=u=>{u=u<0?-u:u;if(u>=1)return 0;const c=.5+.5*Math.cos(Math.PI*u);return c*(1.3-.3*c)},bell=(u,v)=>dome(u)*amp(v),am=vv.map(amp);
  const hsAt=v=>{let a=0,b=n-1;while(b-a>1){const m=(a+b)>>1;vv[m]<=v?a=m:b=m}return lerp(hs[a],hs[b],cl((v-vv[a])/(vv[b]-vv[a]||1),0,1))};
  const belly=(x,y)=>{const v=1-y/L;return bell(x/(hsAt(v)*kw(v)+.01),v)};
  const e=p.th/2;
  grid(front,36,n-1,(i,j)=>{const u=i/18-1,a=Math.abs(u),g=Math.sign(u),k=kw(vv[j]),E=Math.max(0,X(j)-e*nx[j]),N=Math.min(hi[j]*k,E),x=a<.78?a/.78*N:lerp(N,E,(a-.78)/.22),px=a<.78?a/.78*hi[j]*3.3:lerp(hi[j]*3.3,Math.max(0,hw[j]*3.3-5),(a-.78)/.22);return[g*x,Y(j)+e*nv[j]*ss(.78,1,a),dome(x/(hs[j]*k+.01))*am[j]+e*.3,.5+g*px/720,1-(9+vv[j]*1178)/1200]});
  {const P=front.geometry.attributes.position.array,N=front.geometry.attributes.normal.array,h=L*.004,dv=.004;let q=0;
   for(let j=0;j<n;j++){const v=cl(vv[j],.009,.991),w0=hsAt(v)*kw(v)+.01,w1=hsAt(v-dv)*kw(v-dv)+.01,w2=hsAt(v+dv)*kw(v+dv)+.01,a0=amp(v)/(2*h),a1=amp(v-dv)/(2*h),a2=amp(v+dv)/(2*h);
    for(let i=0;i<37;i++,q+=3){const x=P[q],a=(dome((x+h)/w0)-dome((x-h)/w0))*a0,b=dome(x/w1)*a1-dome(x/w2)*a2,l=1/Math.hypot(a,b,1);N[q]=-a*l;N[q+1]=-b*l;N[q+2]=l}}
   front.geometry.attributes.normal.needsUpdate=true}
  grid(back,12,n-1,(i,j)=>{const u=1-i/6,x=Math.max(0,X(j)-e*nx[j]);return[u*x,Y(j)+e*nv[j]*ss(.8,1,Math.abs(u)),-p.rib-p.th-dome(u)*am[j]*.95,vv[j]*2,.5+u*.5]});
  // closed loop right side down, left side up
  const loop=2*n-1,Lp=i=>i<n?[1,i]:[-1,2*n-1-i];
  const ring=(o,z0,h)=>grid(o,loop,8,(i,j)=>{const[m,k]=i===loop?[1,0]:Lp(i),a=j/8*Math.PI,b=-h/2*(1-Math.sin(a));return[m*Math.max(0,X(k)+b*nx[k]),Y(k)-b*nv[k],z0+Math.cos(a)*h/2]});
  ring(e1,-p.th/2+e*.3,p.th);ring(e2,-p.rib-p.th/2,p.th);
  grid(ribs,loop,1,(i,j)=>{const[m,k]=i===loop?[1,0]:Lp(i);return[m*Math.max(0,X(k)-p.ov*nx[k]),Y(k)+p.ov*nv[k],j?-p.rib-p.th*.5:-p.th*.5,i/loop,j]});
  // playing line: nut to bridge
  const yN=L+p.neck,yB=L-p.stop,sf=y=>lerp(p.zB,p.zN,(y-yB)/(yN-yB)),yE=yN-p.fbL,fw=y=>lerp(p.nutW,p.fbW,(yN-y)/p.fbL);
  const arc=(x,r)=>Math.sqrt(Math.max(0,r*r-x*x))-r;
  {const rs=[];for(let j=0;j<=10;j++){const y=lerp(yE,yN,j/10),w=fw(y)/2,t=p.nutW*.2,r=[];for(let i=0;i<=30;i++){const x=lerp(-w,w,i/30);r.push([x,y,sf(y)+arc(x,p.fbR)])}r.push([w-.6,y,sf(y)+arc(w,p.fbR)-t],[-w+.6,y,sf(y)+arc(w,p.fbR)-t]);rs.push(r)}hard(fb,rs)}
  const under=y=>sf(y)+arc(fw(y)/2,p.fbR)-p.nutW*.2;
  grid(neck,14,14,(i,j)=>{const y=lerp(L+2,yN,j/14),a=i/14*Math.PI,w=fw(y)/2-.4,d=lerp(p.nutW*.72,p.nutW*.58,j/14)+(1-ss(0,.16,j/14))*p.nutW*.5;return[Math.cos(a)*-w,y,under(y)-Math.sin(a)*d]});
  {const rs=[];for(let j=0;j<=6;j++){const t=j/6,y=lerp(L-3,L+p.nutW*(.75),t),d=lerp(p.rib+p.th,p.nutW*1.05,Math.pow(t,.55)),z=under(y),w=lerp(p.nutW*.62,fw(y)/2-.5,t);rs.push([[-w,y,z],[w,y,z],[w*.9,y,z-d*.6],[w*.5,y,lerp(-p.rib-p.th*.9,z-d,t)],[-w*.5,y,lerp(-p.rib-p.th*.9,z-d,t)],[-w*.9,y,z-d*.6]])}hard(heel,rs)}
  hard(nut,[box(0,yN,p.zN-.5,p.nutW,0,p.nutW*.22),box(0,yN+p.nutW*.2,p.zN-1.5,p.nutW,0,p.nutW*.2)]);
  // pegbox and scroll
  const H=p.head,R0=H*.205,Cy=yN+H*.79,Cz=p.zN-H*.155,yP=Cy-R0*.15,zb=Cz-R0;
  {const rs=[],ri=[];for(let j=0;j<=12;j++){const t=j/12,y=lerp(yN+p.nutW*.15,yP,t),wo=lerp(p.peg/2,H*.085,t*t*.9+.1*t),wi=wo*.62,zf=lerp(p.zN-1,Cz-R0*.1,t)-Math.sin(t*Math.PI)*H*.02,zk=lerp(under(yN)-p.nutW*.58,zb,ss(0,1,t));rs.push([[-wo,y,zf],[-wi,y,zf],[-wi,y,zk+3],[wi,y,zk+3],[wi,y,zf],[wo,y,zf],[wo*.86,y,zk],[-wo*.86,y,zk]]);if(t>.03&&t<.9)ri.push([[-wi-.3,y,zk+4],[-wi-.3,y,zf-H*.035],[wi+.3,y,zf-H*.035],[wi+.3,y,zk+4]])}hard(pegbox,rs,false);hard(pbin,ri)}
  const eyeW=H*.2,turn=Math.PI*3.7;
  grid(scroll,24,90,(i,j)=>{const t=j/90,a=t*turn,r=R0*Math.exp(-a*.112),th=r*.52,w=lerp(H*.075,eyeW,Math.pow(cl((t-.1)/.9,0,1),.75)),b=i/24*2*Math.PI;
   // rounded box section with two flutes on the outside
   const cx=Math.sign(Math.cos(b))*Math.pow(Math.abs(Math.cos(b)),.45)*w,c=Math.sin(b),fl=c>0?-.13*r*Math.pow(Math.sin(cx/w*Math.PI),2):0,rr=r-th/2+Math.sign(c)*Math.pow(Math.abs(c),.5)*th/2+fl;
   return[cx,Cy+Math.sin(a)*rr,Cz-Math.cos(a)*rr,t*3,i/24]});
  eyes.forEach((o,k)=>{const m=k?1:-1,re=R0*.27;grid(o,20,5,(i,j)=>{const a=i/20*2*Math.PI*m,q=Math.cos(j/5*Math.PI/2);return[m*(eyeW+Math.sin(j/5*Math.PI/2)*re*.35),Cy+Math.cos(a)*re*q,Cz+Math.sin(a)*re*q]})});
  const PG=[[-1,.2],[1,.37],[-1,.6],[1,.78]],pr=p.nutW*.135;
  pegs.forEach((o,k)=>{const[m,f]=PG[k],y=lerp(yN,yP,f),z=lerp(p.zN,Cz,f)-H*.075,w=lerp(p.peg/2,H*.085,f),prof=[[-w*1.9,0],[-w*1.9,pr*.8],[w*.6,pr],[w+H*.07,pr*1.15],[w+H*.085,pr*1.7],[w+H*.1,pr*1.25],[w+H*.13,pr*1.5],[w+H*.17,pr*2.9],[w+H*.215,pr*3.2],[w+H*.255,pr*2.4],[w+H*.268,0]],tw=[.5,1.1,.2,.9][k];
   grid(o,16,prof.length-1,(i,j)=>{const a=i/16*2*Math.PI*m,[x,r]=prof[j],fl=x>w+H*.12?.42:1,c=Math.cos(a)*r,d=Math.sin(a)*r*fl;return[m*x,y+c*Math.cos(tw)-d*Math.sin(tw),z+c*Math.sin(tw)+d*Math.cos(tw)]})});
  // bridge: short-legged for violin and viola, long-legged for cello
  {const q=cl(s-1,0,1),w=p.brW/2,h=p.brH,zb0=x=>belly(x,yB),P=[];const pt=(x,y)=>[x*w,y*h];const wf=lerp(.82,.66,q),hip=lerp(.36,.56,q),wst=lerp(.66,.5,q);
   const rt=[[0,lerp(.27,.47,q)],[.3,lerp(.26,.46,q)],[lerp(.42,.5,q),lerp(.12,.2,q)],[.44,.0],[1,0],[1,.07],[lerp(.78,.8,q),.13],[lerp(.74,.62,q),hip*.8],[lerp(.95,.8,q),hip],[lerp(.95,.8,q),hip+.08],[wst,hip+.16],[wst*.98,hip+.24],[wf,.86],[wf,.93]];
   for(const[x,y]of rt)P.push(pt(x,y));for(let i=0;i<=8;i++){const x=lerp(wf,-wf,i/8);P.push([x*w,h*(.945+.055*(1-(x/wf)**2))])}for(const[x,y]of rt.slice(1).reverse())P.push(pt(-x,y));
   const sh=new T.Shape(P.map(a=>new T.Vector2(a[0],a[1])));
   const hole=(cx,cy,r,k=1)=>{const c=new T.Path();c.absellipse(cx*w,cy*h,r*w*k,r*w,0,Math.PI*2,true);sh.holes.push(c)};
   hole(0,lerp(.6,.72,q),lerp(.17,.13,q));hole(lerp(.6,.47,q),hip+.13,lerp(.1,.09,q),1.3);hole(-lerp(.6,.47,q),hip+.13,lerp(.1,.09,q),1.3);
   bridge.geometry.dispose();const g=new T.ExtrudeGeometry(sh,{depth:p.brT,bevelEnabled:false,curveSegments:14});const a=g.attributes.position;
   for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),t=y/h,base=zb0(x*.9);a.setXYZ(i,x,yB+(z-p.brT/2)*lerp(1,.42,t),base*(1-t)+y+p.arch*t)}
   g.computeVertexNormals();bridge.geometry=g}
  const brTop=p.arch+p.brH;
  // tailpiece
  const yT=yB-p.after,yQ=Math.max(yT-p.tpL,3),zT=brTop*lerp(.74,.78,cl(s-1,0,1)),zQ=p.arch*.35+p.nutW*.2,tz=y=>lerp(zQ,zT,(y-yQ)/(yT-yQ));
  {const rs=[];for(let j=0;j<=14;j++){const t=j/14,y=lerp(yQ,yT,t),w=lerp(p.nutW*.36,p.brW*lerp(.47,.3,cl(s-1,0,1)),Math.pow(t,1.25)),r=[];for(let i=0;i<=26;i++){const x=lerp(-w,w,i/26);r.push([x,y,tz(y)+arc(x,w*1.25)+w*.3])}r.push([w,y,tz(y)-w*.32],[-w,y,tz(y)-w*.32]);rs.push(r)}hard(tail,rs)}
  hard(saddle,[box(0,-1,1,p.nutW*1.4,0,p.nutW*.28),box(0,p.nutW*.2,1,p.nutW*1.4,0,p.nutW*.3)]);
  // strings
  Z.st=[];for(let k=0;k<4;k++){const f=k/3-.5,x0=f*p.sp0,x1=f*p.sp1,a=new T.Vector3(x0,yN+1,p.zN+1.2+arc(x0,p.fbR)),b=new T.Vector3(x1,yB,brTop+p.str+arc(x1,p.sp1*.95)),c=new T.Vector3(x1*.66,yT-p.tpL*.06,zT+p.nutW*.12),d=new T.Vector3(f*p.peg*.35,yN+H*.2,p.zN-H*.06),r=p.str*[1.45,1.2,1,.8][k],ps=[d,a,b,c];
   grid(strs[k],6,ps.length-1,(i,j)=>{const g=i/6*2*Math.PI;return[ps[j].x+Math.cos(g)*r,ps[j].y,ps[j].z+Math.sin(g)*r]});
   grid(hums[k],1,24,(i,j)=>{const t=j/24,w=Math.sin(t*Math.PI)*p.sp1*.085;return[lerp(a.x,b.x,t)+(i?w:-w),lerp(a.y,b.y,t),lerp(a.z,b.z,t)+.3]});Z.st.push([a,b]);
   const tr=p.nutW*.085,ty=yT-p.tpL*.1;grid(tun[k],12,4,(i,j)=>{const g=-i/12*2*Math.PI,q=[0,1,1,.8,0][j],h=[0,0,.9,1.25,1.25][j];return[x1*.66+Math.cos(g)*tr*q*1.25,ty+Math.sin(g)*tr*q*1.25,zT+p.nutW*.12+h*tr*1.6]})}
  // chin rest (violin and viola only)
  {const g=ss(1.08,1.5,s),k=p.L/356,o=[[-8,4],[-13,20],[-17,38],[-27,50],[-44,54],[-63,51],[-79,42],[-88,31],[-86,20],[-74,9],[-58,1],[-42,-5],[-24,-9],[0,-9],[20,-8],[30,-3],[31,4],[24,8],[8,8]].map(([x,y])=>new T.Vector2(x*k,y*k)),c=new T.CatmullRomCurve3(o.map(v=>new T.Vector3(v.x,v.y,0)),true,'centripetal').getPoints(90),cx=-44*k,cy=22*k;
   chin.visible=g<.995;M.chin.opacity=1-g;chin.castShadow=g<.5;chin.position.set(-g*190,-g*60,g*90);chin.rotation.z=g*.5;
   if(chin.visible)grid(chin,90,11,(i,j)=>{const v=c[90-i],q=[.0,.3,.55,.75,.88,.95,.985,1,1,.985,.96,.9][j],hh=[20,20.6,22.3,25,27,27.6,26.6,24,19,15,13,12][j],dx=v.x-cx,dy=v.y-cy;const bar=ss(-40*k,14*k,cx+dx*q);return[cx+dx*q,cy+dy*q,lerp(hh,Math.min(hh,24)+4,bar)*k]})}
  // endpin
  const out=p.pin*0+K.pin[2]*ss(1.3,1.85,s),er=p.nutW*.34;grid(collar,20,4,(i,j)=>{const a=-i/20*2*Math.PI,q=[0,1,1,.72,0][j],h=[0,0,6,11,12][j]*p.nutW/24;return[Math.cos(a)*er*q,-h+.5,-p.rib/2-p.th/2+Math.sin(a)*er*q]});
  pin.visible=out>4;const pr2=5;if(pin.visible)grid(pin,14,3,(i,j)=>{const a=-i/14*2*Math.PI,q=[1,1,.25,0][j],y=[0,-out+14,-out,-out][j];return[Math.cos(a)*pr2*q,y,-p.rib/2-p.th/2+Math.sin(a)*pr2*q]});
  Z.base=out>4?out:11*p.nutW/24+.5;Z.height=yN+H+Z.base;
  // the bow
  const B=p.bow;grid(stick,10,40,(i,j)=>{const t=j/40,a=i/10*2*Math.PI,r=lerp(4.3,2.7,t),c=-Math.sin(t*Math.PI)*17-(t>.965?(t-.965)*-240:0);return[Math.cos(a)*r+c+14,t*B,Math.sin(a)*r]});
  hard(hair,[box(27,62,0,1.4,0,10),box(27,B-8,0,1.4,0,8)]);hard(frog,[box(20,18,0,18,0,12),box(20,60,0,18,0,12)]);hard(tip,[box(22,B-10,0,12,0,8),box(20,B+2,0,16,0,6)]);hard(wrap,[box(13.6,66,0,9.4,0,9.4),box(11,128,0,9,0,9)]);hard(pearl,[box(20,34,6.2,7,0,.8),box(20,41,6.2,7,0,.8)]);hard(screw,[box(14,-10,0,8,0,8),box(14,2,0,9,0,9)]);
  Z.wide=p.W;
 }
 let W=1,Hh=1,ox=0,foot=.07,viewC=1600,gap=95,PULL=1.15;
 const api={dirty:true,geo:()=>geo,Z,R,
  size(w,h,o={}){W=w;Hh=h;ox=o.x??0;foot=o.foot??.07;viewC=o.view??1600;gap=o.gap??95;R.setPixelRatio(o.dpr??1);R.setSize(w,h,false);cam.aspect=w/h;api.dirty=true},
  build,
  draw(s,yaw,sway,ring,lift=0){const big=cl(s/2,0,1);
   I.rotation.set(-.035,yaw,sway);I.position.set(0,Z.base*Math.cos(.035)+lift,-40);G.position.set(0,0,0);
   const vh=viewC*lerp(1/PULL,1,big),d=vh/2/Math.tan(cam.fov*Math.PI/360),cy=vh*(.5-foot);cam.position.set(0,cy+vh*.34,d);cam.lookAt(0,cy,0);cam.setViewOffset(W,Hh,-ox*W,0,W,Hh);cam.updateProjectionMatrix();
   const bx=Z.wide/2+gap;wallM.opacity=lerp(.26,.42,big);floor.material.opacity=lerp(.36,.6,big)*(1-Math.min(.3,lift/110));bowG.position.set(bx,10,-150);bowG.rotation.set(-.2,-.5,-.055);
   sun.target.position.set(60,Z.height*.45,-150);sun.position.copy(SUN).multiplyScalar(2100).add(sun.target.position);const c=sun.shadow.camera,q=Math.max(Z.height,760)*.68+140;c.left=c.bottom=-q;c.right=c.top=q;c.near=200;c.far=4200;c.updateProjectionMatrix();
   hums.forEach((h,k)=>{h.material.opacity=(ring?.[k]||0)*.55;h.visible=h.material.opacity>.01;strs[k].material=M.steel});
   R.render(S,cam);api.dirty=false},
  pick(px,py){ // nearest string to a point on the canvas, or -1
   I.updateMatrixWorld();let best=-1,bd=1e9;Z.st.forEach(([a,b],k)=>{const A=a.clone().applyMatrix4(I.matrixWorld).project(cam),B=b.clone().applyMatrix4(I.matrixWorld).project(cam),f=v=>[(v.x+1)/2*W,(1-v.y)/2*Hh],[x0,y0]=f(A),[x1,y1]=f(B),t=cl((py-y0)/(y1-y0),-.1,1.1),dd=Math.abs(lerp(x0,x1,t)-px)+(t<=-.1||t>=1.1?99:0);if(dd<bd){bd=dd;best=k}});return bd<26?best:-1},
  line(){const v=new T.Vector3(0,0,-330).project(cam);return(1-v.y)/2*Hh}, // where the wall meets the floor
  span(){const t=new T.Vector3(0,Z.height,-40).project(cam),b=new T.Vector3(0,0,-40).project(cam);return[(1-t.y)/2*Hh,(1-b.y)/2*Hh]},
  box(){I.updateMatrixWorld();const v=new T.Vector3(0,(geo.L+geo.neck+geo.head)/2,0).applyMatrix4(I.matrixWorld).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*Hh]}
 };
 build(0);return api;
}
