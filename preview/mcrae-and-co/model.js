// The firm's own watercolour, thrown onto a white card model from the one place it was drawn from.
// Every piece is cut in the drawing's own coordinates and pushed back along the line of sight, so from that place the drawing is whole.
import * as T from './assets/three.js';
const F=2400, EYE=707, CX=1000, GROUND=.83;
const at=(x,y,k)=>new T.Vector3((x-CX)/100*k,(EYE-y)/100*k,-F/100*k);
// plane: a number = stands square to the viewer at that depth; [xa,ka,xb,kb] = upright wall running between two depths
const depth=(p,x)=>typeof p==='number'?p:1/((1/p[1])+((x-p[0])/(p[2]-p[0]))*((1/p[3])-(1/p[1])));
const P=(s)=>s.trim().split(/\s+/).map(q=>q.split(',').map(Number));
const W1=[345,1,264,1.47],W2=[1497,1,1240,1.326],WB=[1163,1,1063,1.36];
const pieces=[
 [1,'328,328 648,337 634,350 630,366 622,369 624,790 345,790 348,368'],                                   // left tower, front
 [W1,'328,328 348,368 345,790 279,766 281,455 264,450 264,444'],                                          // left tower, side
 [1.05,'220,787 220,768 225,766 225,715 220,705 250,705 250,722 290,712 320,697 346,690 346,787'],        // garden wall, near
 [[70,.95,280,1.7],'45,675 280,688 280,752 226,746 222,762 70,800 68,770 60,730 50,700'],                 // garden wall, far
 [1.7,'150,756 150,640 170,600 178,520 200,480 255,480 281,500 281,756',0,1],                                    // dark trees, left
 [.79,'36,485 45,465 65,455 70,440 88,415 105,405 120,394 156,393 175,415 197,425 207,446 223,460 223,476 203,500 196,516 182,530 200,545 230,550 252,570 267,592 250,610 222,625 206,650 175,665 160,690 154,710 156,804 188,812 150,822 100,815 133,804 135,700 120,665 100,640 60,642 50,625 33,615 14,597 30,565 62,560 69,540 88,532 60,520 57,505',0,2],
 [.7,'317,622 337,622 338,640 357,650 355,665 335,667 333,760 336,822 318,825 319,760 322,667 301,664 301,648 317,642'],
 [1.1,'620,397 650,400 640,410 689,456 691,468 682,480 679,500 680,790 622,790',.012],                         // link with the stair, left
 [1,'667,712 690,735 709,745 709,790 622,790 622,755 667,755',.02],
 [1.04,'682,462 935,468 930,480 920,490 917,500 915,789 679,789 678,505 685,490 692,470'],                // Jewelry wing
 [1.046,'690,412 902,414 902,470 690,470',0,1],                                                               // its roof railing
 [1.14,'915,472 940,452 966,440 1000,432 1020,431 1060,438 1095,452 1120,472 1136,488 1136,583 1060,583 915,586',.03], // bridge
 [1.15,'1003,303 1007,303 1011,345 1034,360 1031,400 1038,405 1031,436 975,439 977,418 968,408 980,402 980,368 974,362 990,350 1001,343',.012],
 [1.9,'914,600 1066,600 1066,750 914,750',0,1],
 [1.82,'914,690 1066,690 1066,722 1016,733 1012,752 914,754',.02],
 [WB,'1128,474 1163,500 1163,789 1125,787 1063,770 1063,590 1058,583 1100,540 1115,480'],                 // right wing, side
 [1.14,'1079,656 1097,656 1097,675 1091,677 1094,781 1083,781 1086,677 1079,675'],
 [1,'1128,472 1410,469 1400,490 1393,505 1394,789 1163,789 1163,505 1150,495 1125,478'],                  // Boutique wing
 [1.012,'1171,420 1378,422 1378,472 1171,472',0,1],
 [W2,'1480,351 1500,384 1497,790 1450,790 1450,470 1420,420 1380,425 1240,446 1240,436 1310,410'],        // right tower, side
 [1.08,'1356,470 1380,418 1420,408 1464,470 1461,500 1456,790 1393,790 1393,500',.012],                        // link with the stair, right
 [1,'1408,752 1456,752 1488,785 1488,790 1404,790',.02],
 [1,'1480,351 1738,357 1729,366 1722,380 1718,384 1722,790 1497,790 1500,384'],                           // right tower, front
 [1.05,'1720,690 1750,708 1790,718 1788,709 1822,709 1820,726 1819,787 1720,787'],
 [[1740,1.7,1960,.95],'1738,703 1960,678 1960,720 1968,760 1967,800 1950,810 1820,768 1800,720'],
 [1.7,'1720,505 1975,505 1953,756 1720,756',0,1],
 [.84,'1829,634 1843,634 1844,650 1861,661 1859,675 1840,676 1839,800 1844,808 1827,808 1831,800 1831,676 1814,674 1812,660 1829,650'],
 // small things standing proud of the walls
 
 [.995,'750,672 764,655 790,645 815,642 835,650 844,671',.05],[.99,'427,643 432,633 541,633 546,643 541,652 432,652',.012],
 
 [1.0,'708,588 779,588 779,626 776,646 712,646 708,626',.045],[1.0,'805,588 876,588 876,626 873,646 809,646 805,626',.045],
 [.955,'1194,586 1384,586 1384,622 1376,638 1204,645 1194,622',.05],[.99,'1236,655 1240,647 1343,647 1348,655 1343,664 1240,664',.012],
 
 [.985,'1508,640 1698,640 1698,661 1508,661',.018],
];
// plain card blocks behind the painted faces. [x front left, x front right, back shift, depth front, depth back, height]
const blocks=[[-6.5,-3.8,-3.9,1.01,1.45,3.72],[-3.33,-.9,-2.2,1.05,1.3,2.44],[1.66,3.9,-.4,1.01,1.3,2.35],[5,7.15,-1.8,1.01,1.32,3.46]];
export function start(canvas,o){
 const R=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true});
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping;
 const gl=canvas.getContext('2d'),S=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.5,300),eye=new T.PerspectiveCamera(45,1,.5,300);
 const PAPER=new T.Color('#f2f4f8');S.background=PAPER.clone();
 const tex=new T.Texture(o.image);tex.colorSpace=T.NoColorSpace;tex.anisotropy=8;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.needsUpdate=true;
 const cut=new T.Texture(o.cut);cut.colorSpace=T.NoColorSpace;cut.minFilter=T.LinearMipmapLinearFilter;cut.needsUpdate=true;
 const u={cut:{value:cut},paint:{value:tex},seen:{value:null},whole:{value:0},fill:{value:0},glow:{value:1},low:{value:0},grid:{value:new T.Vector2(o.small?2000:4000,o.small?971:1942)},air:{value:new T.Vector3(.9,.92,.915)},px:{value:new T.Vector2(1/2000,1/971)}};
 // ---- material: matte card, lit, with paint only where the painter could see it
 const QV='float k=-wP.z/24.;vec2 q=vec2(wP.x/k*100.+1000.,707.-wP.y/k*100.)/vec2(2000.,971.);',HOLE=c=>c?`if(texture2D(cut,vec2(q.x,1.-q.y)).${c===1?'r':'g'}<.5)discard;`:'';
 const card=(hex,plain,hole,sheet)=>{const m=new T.MeshLambertMaterial({color:hex,side:T.DoubleSide});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;varying vec3 wN;').replace('#include <project_vertex>','#include <project_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;wN=normalize(mat3(modelMatrix)*normal);');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 wP;varying vec3 wN;uniform sampler2D paint,seen,cut;uniform float whole;uniform vec2 px;uniform vec3 air;uniform float fill,glow,low;uniform vec2 grid;
    float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}`)
   .replace('#include <dithering_fragment>',`#include <dithering_fragment>
    vec3 lit=gl_FragColor.rgb;
    vec2 g=abs(wN.y)>.7?wP.xz:(abs(wN.x)>.7?wP.zy:wP.xy);
    float fib=n2(g*vec2(9.,38.))*.5+n2(g*64.)*.5;lit*=.972+.05*fib*(1.-whole);${hex==='#ffffff'?'':'lit*=mix(1.04,.87,smoothstep(8.,70.,distance(wP,vec3(4.,6.,-30.))));'}
    ${QV}${HOLE(hole)}
    float in_=step(.0015,q.x)*step(q.x,.9985)*step(.0015,q.y)*step(q.y,.9985);
    vec3 c=texture2D(paint,vec2(q.x,1.-q.y)).rgb;
    vec2 tx=vec2(q.x,1.-q.y)*grid,bs=floor(tx-.5)+.5;float vis=0.,ws=0.;const float RR=${sheet?'2.6':'2.2'};
    for(int a=-2;a<=3;a++)for(int b=-2;b<=3;b++){vec2 t=bs+vec2(float(a),float(b)),w2=max(vec2(0.),1.-abs(t-tx)/RR);float w=w2.x*w2.y,d=texture2D(seen,t/grid).r;vis+=w*step(k,d*1.006+.004);ws+=w;}vis/=ws;
    float face=1.;
    ${plain?'vis=0.;':''}${sheet?'if(wP.y>-.6)vis=smoothstep(.6,1.,vis);if(wP.y>.3)vis*=1.-texture2D(cut,vec2(q.x,1.-q.y)).b;':''}
    float on=in_*mix(vis*face,1.,fill);
    vec3 wall=vec3(.949,.957,.973);
    float top_=max(lit.r,max(lit.g,lit.b));lit*=min(1.,.925/max(top_,.001));lit=mix(lit*vec3(.975,.968,.95),lit,glow);vec3 painted=lit*c/wall;painted=mix(vec3(dot(painted,vec3(.3,.59,.11))),painted,mix(.84,1.,glow));
    gl_FragColor.rgb=mix(lit,painted,on);
    vec2 o_=max(abs(q-.5)-.5,0.)*vec2(2000.,971.);float out_=q.y>.5?low*smoothstep(0.,8.,o_.y):0.;
    gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(mix(wall,lit,out_),mix(wall,c,on),in_),whole);
    `);};
  m.customProgramCacheKey=()=>'c'+hex+(plain?1:0)+(hole||0)+(sheet?1:0);return m;};
 const white=card('#ffffff'),plain=card('#ffffff',true),holes=[0,card('#ffffff',false,1),card('#ffffff',false,2)];
 const km=c=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:u,vertexShader:'varying vec3 wP;void main(){vec4 w=modelMatrix*vec4(position,1.);wP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:`varying vec3 wP;uniform sampler2D cut;void main(){${QV}${HOLE(c)}gl_FragColor=vec4(k,0.,0.,1.);}`}),kms=[km(0),km(1),km(2)];
 const sh=c=>{const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;').replace('#include <project_vertex>','#include <project_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wP;uniform sampler2D cut;').replace('#include <map_fragment>',QV+HOLE(c)+'\n#include <map_fragment>');};d.customProgramCacheKey=()=>'d'+c;return d;},shs=[0,sh(1),sh(2)];
 const G=new T.Group();S.add(G);
 const mesh=(pos,mat,cast=true)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();const m=new T.Mesh(g,mat);m.castShadow=cast;m.receiveShadow=true;G.add(m);return m;};
 const push=(a,...v)=>v.forEach(p=>a.push(p.x,p.y,p.z));
 pieces.forEach(([pl,str,th,hole],i)=>{const p=P(str),c=p.map(q=>new T.Vector2(q[0],q[1])),tri=T.ShapeUtils.triangulateShape(c,[]),a=[],e=[];const f=(q,back)=>{const k=depth(pl,q[0]);return at(q[0],q[1],k+(back?(th||.0032):0));};
  tri.forEach(t=>{push(a,f(p[t[0]]),f(p[t[1]]),f(p[t[2]]));push(a,f(p[t[2]],1),f(p[t[1]],1),f(p[t[0]],1));});if(hole){const fr=[];tri.forEach(t=>push(fr,f(p[t[0]]),f(p[t[1]]),f(p[t[2]])));const q=mesh(fr,holes[hole]);q.userData.h=hole;q.customDepthMaterial=shs[hole];return;}mesh(a,white);
  p.forEach((q,j)=>{const n=p[(j+1)%p.length],A=f(q),B=f(n),C=f(n,1),D=f(q,1);push(e,A,B,C,A,C,D);});mesh(e,plain);});
 blocks.forEach(([x0,x1,dx,k0,k1,h])=>{const z0=-24*k0,z1=-24*k1,b=-GROUND,t=h,v=(x,y,z)=>new T.Vector3(x,y,z),A=[v(x0,b,z0),v(x1,b,z0),v(x1+dx,b,z1),v(x0+dx,b,z1)],B=A.map(q=>v(q.x,t,q.z)),a=[];
  for(let i=0;i<4;i++){const j=(i+1)%4;push(a,A[i],A[j],B[j],A[i],B[j],B[i]);}push(a,B[0],B[1],B[2],B[0],B[2],B[3]);mesh(a,plain);});
 // one sheet of paper: lies flat under the model, bends, and goes up behind it
 {const w=20.5,zf=-9.4,zb=-49.4,r=4,n=18,prof=[[zf,-GROUND]];prof.push([zb+r,-GROUND]);for(let i=1;i<=n;i++){const t=i/n*Math.PI/2;prof.push([zb+r-Math.sin(t)*r,-GROUND+r-Math.cos(t)*r]);}prof.push([zb,34]);const a=[];
  for(let i=0;i<prof.length-1;i++){const [z0,y0]=prof[i],[z1,y1]=prof[i+1],v=(x,y,z)=>new T.Vector3(x,y,z);push(a,v(-w,y0,z0),v(w,y0,z0),v(w,y1,z1),v(-w,y0,z0),v(w,y1,z1),v(-w,y1,z1));}
  mesh(a,card('#ffffff',false,0,true),true);
  const edge=[],v=(x,y,z)=>new T.Vector3(x,y,z),th=.07;for(const x of[-w,w])for(let i=0;i<prof.length-1;i++){const [z0,y0]=prof[i],[z1,y1]=prof[i+1],s=Math.sign(x)*th;push(edge,v(x,y0,z0),v(x+s,y0,z0),v(x+s,y1,z1),v(x,y0,z0),v(x+s,y1,z1),v(x,y1,z1));}push(edge,v(-w,-GROUND-.06,zf+.02),v(w,-GROUND-.06,zf+.02),v(w,-GROUND,zf),v(-w,-GROUND-.06,zf+.02),v(w,-GROUND,zf),v(-w,-GROUND,zf));mesh(edge,card('#d9d4c8',true));}
 const table=new T.Mesh(new T.PlaneGeometry(170,90),card('#b4d3bf',true));table.rotation.x=-Math.PI/2;table.position.set(0,-GROUND-.06,-19);table.receiveShadow=true;S.add(table);
 const room=new T.Mesh(new T.PlaneGeometry(700,160),card('#fdf9f0',true));room.position.set(0,40,-63.9);room.receiveShadow=true;S.add(room);
 {const tb=-GROUND-.06,add=(g,c,x,z,ry,y)=>{const q=new T.Mesh(g,new T.MeshLambertMaterial({color:c}));q.position.set(x,y,z);q.rotation.y=ry;q.castShadow=q.receiveShadow=true;G.add(q);return q;};
  const pen=(x,z,ry,len,c,K=1)=>{const g=new T.Group(),r=.055,mk=(geo,col,at)=>{const q=new T.Mesh(geo,new T.MeshLambertMaterial({color:col,flatShading:true}));q.rotation.z=-Math.PI/2;q.position.x=at;q.castShadow=q.receiveShadow=true;g.add(q);};
   mk(new T.CylinderGeometry(r,r,len,6),c,0);mk(new T.CylinderGeometry(.016,r,.2,18),'#e6c79c',len/2+.1);mk(new T.CylinderGeometry(.001,.016,.055,12),'#2b2c30',len/2+.227);g.scale.setScalar(K);g.position.set(x,tb+r*.9*K,z);g.rotation.y=ry;G.add(g);};
  const rule=(x,z,ry,len,w)=>{const c=document.createElement('canvas');c.width=1024;c.height=64;const d=c.getContext('2d');d.fillStyle='#fbfaf4';d.fillRect(0,0,1024,64);d.fillStyle='#8f3022';d.fillRect(0,50,1024,5);d.fillStyle='#232a33';for(let i=0;i<=96;i++)d.fillRect(14+i*10.4,0,1.6,i%8?i%4?12:19:28);
   const tx=new T.CanvasTexture(c);tx.anisotropy=8;const q=new T.Mesh(new T.BoxGeometry(len,.05,w),[0,0,1,0,0,0].map(i=>new T.MeshLambertMaterial(i?{map:tx}:{color:'#eeebe0'})));q.position.set(x,tb+.03,z);q.rotation.y=ry;q.castShadow=q.receiveShadow=true;G.add(q);};
  if(o.small){rule(-.25,-4.35,-.2,2.1,.2);pen(.12,-5.1,.16,1.05,'#a4382b');}else{rule(-31.5,-35.5,.8,11,1.3);pen(-29.5,-31.5,.72,1.9,'#a4382b',3.6);pen(-25.6,-45,-.1,1.3,'#2f4f79',3.6);}}
 // ---- what the painter could see: depth from the eye, once
 const seen=new T.WebGLRenderTarget(o.small?2000:4000,o.small?971:1942,{type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const lens=(c,W,H,s,cx,cy)=>{const n=.5,f=300;c.projectionMatrix.set(2*s*F/W,0,1-2*cx/W,0, 0,2*s*F/H,2*cy/H-1,0, 0,0,-(f+n)/(f-n),-2*f*n/(f-n), 0,0,-1,0);c.projectionMatrixInverse.copy(c.projectionMatrix).invert();};
 lens(eye,2000,971,1,CX,EYE);eye.updateMatrixWorld();table.visible=room.visible=false;const keep=[];G.traverse(q=>{if(q.isMesh){keep.push([q,q.material]);q.material=kms[q.userData.h||0];}});S.background=new T.Color(9,0,0);R.setRenderTarget(seen);R.render(S,eye);R.setRenderTarget(null);keep.forEach(([q,x])=>q.material=x);S.background=PAPER.clone();table.visible=room.visible=true;u.seen.value=seen.texture;
 // ---- light
 const sun=new T.DirectionalLight('#fff4e4',1.9),sky=new T.HemisphereLight('#f4f7ff','#e4dfd6',1.75);sun.castShadow=true;sun.shadow.mapSize.set(o.small?1536:2560,o.small?1536:2560);const sc=sun.shadow.camera;sc.left=-36;sc.right=36;sc.top=20;sc.bottom=-20;sc.near=1;sc.far=130;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=3;sun.target.position.set(0,0,-28);S.add(sun,sun.target,sky);
 const piv=new T.Vector3(0,0,-26.5),Rr=26.5;let W=0,H=0,L={s:1,cx:0,cy:0},still=0,last=null;
 // accumulation: when nothing moves, the sun is jittered and the frames averaged, which gives true soft shadows
 let acc,tmp;const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{a:{value:null},b:{value:null},w:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D a,b;uniform float w;void main(){gl_FragColor=mix(texture2D(b,v),texture2D(a,v),w);}',depthTest:false})),qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);qs.add(quad);
 function size(w,h,dpr,l){W=w;H=h;L=l;R.setPixelRatio(dpr);R.setSize(w,h,false);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);last=null;}
 // a: -1 far left .. 0 the spot .. 1 far right
 function draw(a,jit){
  const near=Math.max(0,1-Math.abs(a)/.11),whole=near*near*(3-2*near),t=Math.min(1,Math.abs(a)),e=t*t*(3-2*t),th=a*o.swing,ph=e*o.lift;
  cam.position.set(piv.x+Rr*Math.sin(th)*Math.cos(ph),piv.y+Rr*Math.sin(ph),piv.z+Rr*Math.cos(th)*Math.cos(ph));cam.up.set(0,1,0);cam.lookAt(piv);cam.updateMatrixWorld();
  const z=1+e*(o.zoom||0)+(o.bump||0)*Math.sin(Math.PI*Math.min(1,t));lens(cam,W,H,L.s*z,L.cx+(W/2-L.cx)*e*.6,L.cy+(L.mid-L.cy)*e+(L.drop||0)*Math.sin(Math.PI*t));cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  const j=jit||[0,0];sun.position.set(15+j[0],19+j[1],-2+j[0]*.4);u.whole.value=whole;u.fill.value=Math.max(0,1-Math.abs(a)/.0025);u.glow.value=whole;u.low.value=L.ph?1:0;R.render(S,cam);}
 return{size,frame(a){if(a!==last){draw(a);still=0;last=a;gl.drawImage(R.domElement,0,0,canvas.width,canvas.height);return true;}
   if(still<40&&Math.abs(a)>.11){still++;const g=i=>{const r=Math.sqrt((i*.618)%1)*3.2,t=i*2.39996;return[r*Math.cos(t),r*Math.sin(t)];};draw(a,g(still));gl.globalAlpha=1/(still+1);gl.drawImage(R.domElement,0,0,canvas.width,canvas.height);gl.globalAlpha=1;return true;}
   return false;},R};
}
