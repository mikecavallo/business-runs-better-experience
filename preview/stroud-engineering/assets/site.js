/* One piece of land, built in stages. site(canvas) -> {stage(n), frame(view)} */
window.site=function(cv){
const gl=cv.getContext('webgl2',{antialias:true,alpha:false});if(!gl)return null;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
/* ---------- land ---------- */
const X=60,Z=42;
const road=[[-36,42],[-34,28],[-27,16],[-14,8],[0,3],[12,-3],[20,-12]],spur=[[-14,8],[-24,-4],[-28,-16]];
const curve=(p,n=10)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}o.push(p[p.length-1]);return o};
const R1=curve(road),R2=curve(spur),seg=(p,x,z)=>{let m=1e9;for(let i=0;i<p.length-1;i++){const[ax,az]=p[i],[bx,bz]=p[i+1],dx=bx-ax,dz=bz-az,t=cl(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz));m=Math.min(m,Math.hypot(x-ax-dx*t,z-az-dz*t))}return m};
const roadD=(x,z)=>Math.min(seg(R1,x,z),seg(R2,x,z),Math.max(0,Math.hypot(x-20,z+12)-3.5),Math.max(0,Math.hypot(x+28,z+16)-3.5));
const sx=z=>45+5*Math.sin(z*.075+.6)+1.6*Math.sin(z*.21),sy=z=>-4.6-z*.03;
const pond=(x,z)=>Math.hypot((x-21)/11.5,(z-22)/8);
const base=(x,z)=>5-x*.115-z*.05+2.6*Math.sin(x*.045+1)*Math.cos(z*.05);
const rough=(x,z)=>1.5*Math.sin(x*.13+z*.07)*Math.cos(z*.15-x*.03)+.7*Math.sin(x*.31+1)*Math.sin(z*.27);
const stream=(h,x,z)=>{const d=Math.abs(x-sx(z));return mix(sy(z)-1.6*(1-ss(0,3.2,d)),h,ss(2.6,17,d))};
const h0=(x,z)=>stream(base(x,z)+rough(x,z)+4*Math.exp(-((x+42)**2+(z+28)**2)/260),x,z);
const pads=[];/* x,z,w,d,rot */
const h1=(x,z)=>{let h=mix(base(x,z),h0(x,z),ss(9,20,roadD(x,z)));h=stream(h,x,z);const q=pond(x,z);h=mix(-2.4,h,ss(.62,1.3,q));for(const p of pads){const c=Math.cos(p.r),s=Math.sin(p.r),u=Math.abs((x-p.x)*c-(z-p.z)*s)-p.w/2,v=Math.abs((x-p.x)*s+(z-p.z)*c)-p.d/2;const e=Math.max(u,v);if(e<4)h=mix(p.y,h,ss(.8,4,e))}return h};
const along=(P,n,off,first,last)=>{const o=[];let L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=L[L.length-1];for(let k=0;k<n;k++){const d=mix(first,last,n<2?0:k/(n-1))*T;let i=1;while(L[i]<d&&i<P.length-1)i++;const t=(d-L[i-1])/(L[i]-L[i-1]),a=P[i-1],b=P[i],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);o.push({x:mix(a[0],b[0],t)-dz/l*off,z:mix(a[1],b[1],t)+dx/l*off,r:Math.atan2(-dz,dx),side:Math.sign(off),tx:dx/l,tz:dz/l})}return o};
const homes=[...along(R1,2,-9.5,.62,.86),...along(R1,2,9.5,.5,.74),...along(R2,2,9.2,.42,.88),...along(R2,1,-9.2,.8,.8),{x:27.5,z:-18.5,r:.8,side:1}].map((p,i)=>({...p,w:7.4,d:6,kind:'home',i}));
const shop={x:-13,z:26,w:19,d:10,r:.12,kind:'shop'};
for(const p of [...homes,shop]){p.y=base(p.x,p.z)+.35;pads.push(p)}
/* ---------- mesh ---------- */
const V=[];/* pos3 nor3 col3 base3 meta3(layer,seed,kind) */
const push=(a,b,c,n,col,o,m)=>{for(const p of [a,b,c])V.push(p[0],p[1],p[2],n[0],n[1],n[2],col[0],col[1],col[2],o[0],o[1],o[2],m[0],m[1],m[2])};
const tri=(a,b,c,col,o,m)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;push(a,b,c,n.map(q=>q/l),col,o,m)};
const quad=(a,b,c,d,col,o,m)=>{tri(a,b,c,col,o,m);tri(a,c,d,col,o,m)};
const hex=h=>[1,3,5].map(i=>Math.pow(parseInt(h.substr(i,2),16)/255,2.2));
const C={wall:hex('#e6e4dc'),wall2:hex('#c9d3cf'),wall3:hex('#d8c9b0'),brick:hex('#a9604a'),roof:hex('#4b555a'),roof2:hex('#5d4f48'),trunk:hex('#5b4634'),pine:hex('#2f5a3c'),pine2:hex('#3f6f45'),oak:hex('#5d8b46'),oak2:hex('#7a9c4a'),steel:hex('#9aa7ab'),conc:hex('#b9bbb4'),glass:hex('#5c7f8c'),orange:hex('#ee6b1f'),yellow:hex('#f2b01e'),blue:hex('#1f86d8'),green:hex('#3f9b4f'),white:hex('#ffffff'),dark:hex('#2c3336'),water:hex('#3e7f95'),reed:hex('#8f9a45'),lamp:hex('#ffe2a0'),pink:hex('#ff3d7f')};
const xf=(x,y,z,r)=>{const c=Math.cos(r),s=Math.sin(r);return(u,v,w)=>[x+u*c+w*s,y+v,z-u*s+w*c]};
const box=(T,x0,y0,z0,w,h,d,col,o,m)=>{const x=x0-w/2,X2=x0+w/2,z=z0-d/2,Z2=z0+d/2,y=y0,Y=y0+h,p=(a,b,c)=>T(a,b,c);
quad(p(x,y,Z2),p(X2,y,Z2),p(X2,Y,Z2),p(x,Y,Z2),col,o,m);quad(p(X2,y,z),p(x,y,z),p(x,Y,z),p(X2,Y,z),col,o,m);quad(p(X2,y,Z2),p(X2,y,z),p(X2,Y,z),p(X2,Y,Z2),col,o,m);quad(p(x,y,z),p(x,y,Z2),p(x,Y,Z2),p(x,Y,z),col,o,m);quad(p(x,Y,Z2),p(X2,Y,Z2),p(X2,Y,z),p(x,Y,z),col,o,m)};
const cone=(T,x,y,z,r0,r1,h,col,o,m,n=7)=>{for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,A=[Math.cos(a),Math.sin(a)],B=[Math.cos(b),Math.sin(b)];const p=T(x+A[0]*r0,y,z+A[1]*r0),q=T(x+B[0]*r0,y,z+B[1]*r0),s=T(x+B[0]*r1,y+h,z+B[1]*r1),t=T(x+A[0]*r1,y+h,z+A[1]*r1);quad(q,p,t,s,col,o,m);if(r1>.01)tri(T(x,y+h,z),s,t,col,o,m)}};
const ball=(T,x,y,z,r,sy2,col,o,m,n=8,k=5)=>{const p=(i,j)=>{const a=i/n*6.2832,b=j/k*3.1416;return T(x+Math.cos(a)*Math.sin(b)*r,y+Math.cos(b)*r*sy2,z+Math.sin(a)*Math.sin(b)*r)};for(let i=0;i<n;i++)for(let j=0;j<k;j++)quad(p(i+1,j),p(i,j),p(i,j+1),p(i+1,j+1),col,o,m)};
const roof=(T,y,w,d,h,col,o,m)=>{const a=w/2+.5,b=d/2+.5;quad(T(-a,y,b),T(a,y,b),T(a,y+h,0),T(-a,y+h,0),col,o,m);quad(T(a,y,-b),T(-a,y,-b),T(-a,y+h,0),T(a,y+h,0),col,o,m);tri(T(a,y,b),T(a,y,-b),T(a,y+h,0),C.wall,o,m);tri(T(-a,y,-b),T(-a,y,b),T(-a,y+h,0),C.wall,o,m);quad(T(-a,y,-b),T(a,y,-b),T(a,y,b),T(-a,y,b),col,o,m)};
const tube=(P,r,col,L,kind,seed=0)=>{const n=7;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d);d.forEach((_,j)=>d[j]/=l);let u=Math.abs(d[1])>.9?[1,0,0]:[0,1,0];let s=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]];const sl=Math.hypot(...s);s=s.map(q=>q/sl);const t=[d[1]*s[2]-d[2]*s[1],d[2]*s[0]-d[0]*s[2],d[0]*s[1]-d[1]*s[0]];const m=[L,cl(i/(P.length-1)*.8+seed),kind],o=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];
for(let k=0;k<n;k++){const e=k/n*6.2832,f=(k+1)/n*6.2832,q=(c,g)=>[c[0]+(s[0]*Math.cos(g)+t[0]*Math.sin(g))*r,c[1]+(s[1]*Math.cos(g)+t[1]*Math.sin(g))*r,c[2]+(s[2]*Math.cos(g)+t[2]*Math.sin(g))*r];quad(q(a,e),q(a,f),q(b,f),q(b,e),col,o,m)}}};
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const tree=(x,z,y,L,sc,kind)=>{const T=xf(x,y,z,rnd()*6),o=[x,y-.2,z],m=[L,rnd(),0];cone(T,0,-.4,0,.16*sc,.1*sc,1.6*sc,C.trunk,o,m,5);if(kind){const c=rnd()<.5?C.pine:C.pine2;cone(T,0,1*sc,0,1.25*sc,.5*sc,1.7*sc,c,o,m);cone(T,0,2.2*sc,0,.98*sc,.25*sc,1.6*sc,c,o,m);cone(T,0,3.4*sc,0,.65*sc,0,1.6*sc,c,o,m)}else ball(T,0,2.5*sc,0,1.4*sc,.95,rnd()<.5?C.oak:C.oak2,o,m,7,4)};
/* survey pins, tripod */
const corners=[[-55,-38],[-55,38],[36,38],[36,-38],[-10,-38],[-10,-14],[-46,4],[8,12],[34,2]];
corners.forEach(([x,z],i)=>{const y=h0(x,z),T=xf(x,y,z,i),o=[x,y,z],m=[0,i/11,0];cone(T,0,-.5,0,.14,.14,5.2,C.white,o,m,6);tri(T(0,4.7,0),T(2.5,4,0),T(0,3.3,0),C.pink,o,m);tri(T(0,3.3,0),T(2.5,4,0),T(0,4.7,0),C.pink,o,m)});
{const x=3,z=20,y=h0(x,z),T=xf(x,y,z,.4),o=[x,y,z],m=[0,.5,0];for(let i=0;i<3;i++){const a=i*2.094;const p=T(Math.cos(a)*1.5,0,Math.sin(a)*1.5),q=T(0,3.4,0);tube([p,q],.13,C.yellow,0,0,.4)}box(T,0,3.4,0,.9,.9,.7,C.orange,o,m);box(T,.1,4.3,0,.5,.45,.5,C.dark,o,m)}
/* trees: kept (9) and cleared for the work (10) */
for(let i=0;i<620;i++){const x=(rnd()*2-1)*(X-2),z=(rnd()*2-1)*(Z-2),d=roadD(x,z),s=Math.abs(x-sx(z));if(s<3.6)continue;let near=false;for(const p of pads)if(Math.hypot(x-p.x,z-p.z)<p.w*.62+3)near=true;const wet=s<10;const dens=x<-38||z<-28?1:wet?.35:.42;if(rnd()>dens)continue;const kind=rnd()<.6&&!wet;const y=h0(x,z);const clr=d<6.5||near||pond(x,z)<1.4||(x>-24&&x<-2&&z>16&&z<37);if(!clr&&Math.abs(h1(x,z)-y)>.5){tree(x,z,Math.min(y,h1(x,z)),9,.75+rnd()*.5,kind);continue}tree(x,z,y,clr?10:9,.7+rnd()*.55,kind)}
/* wetland: reeds, flags */
for(let i=0;i<520;i++){const z=(rnd()*2-1)*(Z-1),s=(rnd()<.5?-1:1)*(2.6+rnd()*5.5),x=sx(z)+s;if(Math.abs(x)>X-1)continue;const y=h0(x,z),T=xf(x,y,z,rnd()*6),o=[x,y,z],m=[2,rnd(),0],h=.9+rnd()*1.1;tri(T(-.16,0,0),T(.16,0,0),T(.1,h,.15),C.reed,o,m);tri(T(.16,0,0),T(-.16,0,0),T(.1,h,.15),C.reed,o,m);tri(T(0,0,-.16),T(0,0,.16),T(-.2,h*.9,0),C.oak2,o,m)}
for(let z=-38;z<=38;z+=7.6){const x=sx(z)-10.5,y=h0(x,z),T=xf(x,y,z,.3),o=[x,y,z],m=[2,(z+38)/80,0];cone(T,0,-.3,0,.08,.08,2.6,C.white,o,m,5);tri(T(0,2.3,0),T(1.4,1.9,0),T(0,1.5,0),C.blue,o,m);tri(T(0,1.5,0),T(1.4,1.9,0),T(0,2.3,0),C.blue,o,m)}
/* homes (7) */
homes.forEach((p,i)=>{const f=p.side>0?p.r+Math.PI:p.r,T=xf(p.x,p.y,p.z,f),o=[p.x,p.y,p.z],m=[7,i/homes.length,0],w=[C.wall,C.wall2,C.wall3][i%3],rf=i%2?C.roof:C.roof2;box(T,-.8,-.4,0,5.4,3.5,5,w,o,m);{const S=(u,v,q)=>T(u-.8,v,q);roof(S,3.1,5.4,5,2.1,rf,o,m)}box(T,2.7,-.4,.7,2.2,2.7,3.6,w,o,m);{const S=(u,v,q)=>T(u+2.7,v,q+.7);roof(S,2.3,2.2,3.6,1.1,rf,o,m)}
for(const [u,v] of [[-2.4,1.3],[.6,1.3]])box(T,u,v,2.52,.95,1.1,.08,C.glass,o,[7,i/homes.length,2]);box(T,-.9,.1,2.52,.8,2,.08,C.brick,o,m);box(T,2.7,.1,2.52,1.6,1.7,.08,C.conc,o,m);box(T,-3.52,1.3,0,.08,1.1,1.2,C.glass,o,[7,i/homes.length,2]);for(const u of [-2.3,-.7,.9])box(T,u,1.3,-2.52,.95,1.1,.08,C.glass,o,[7,i/homes.length,2])});
/* shop with rooftop units (6) */
{const p=shop,T=xf(p.x,p.y,p.z,p.r+Math.PI),o=[p.x,p.y,p.z],m=[6,.05,0];box(T,0,-.4,0,18,5.2,9,C.brick,o,m);box(T,0,4.8,0,18.5,.5,9.5,C.conc,o,m);box(T,0,-.2,4.7,6,6.4,1.4,C.wall,o,m);for(let i=0;i<4;i++){const u=[-7,-4.5,4.5,7][i];box(T,u,.7,4.53,1.9,2.9,.1,C.glass,o,[6,.1,2])}box(T,0,.1,5.43,3.6,3.2,.1,C.glass,o,[6,.1,2]);for(let i=0;i<5;i++){box(T,-7.2+i*3.6,.8,-4.53,2.5,2.8,.1,C.glass,o,[6,.1,2])}box(T,0,3.75,-5.1,18,.18,1.3,C.wall,o,m);for(const u of [-5.5,-1.5,4])for(const v of [0]){box(T,u,5.3,v,2.6,1.5,2,C.steel,o,[6,.35,0]);cone(T,u,6.8,v,.75,.75,.2,C.dark,o,[6,.35,0],10)}
box(T,-9.9,-.2,-3,1.5,1.8,1.6,C.green,o,[6,.3,0])}
/* lamps (6) */
const lamps=[...along(R1,6,-3.7,.04,.94),...along(R2,2,3.7,.4,.9)].map(q=>({...q}));lamps.push({x:-24.5,z:35,r:0},{x:-8,z:35.6,r:0});
lamps.forEach((p,i)=>{const y=h1(p.x,p.z),T=xf(p.x,y,p.z,p.r),o=[p.x,y,p.z],m=[6,.2+i/20,0],k=i<6?1:-1;cone(T,0,-.3,0,.11,.08,5.4,C.dark,o,m,6);box(T,0,5,k*.7,.16,.14,1.5,C.dark,o,m);box(T,0,4.86,k*1.35,.4,.16,.7,C.lamp,o,[6,.2+i/20,3])});
/* storm inlets, outfall (4) */
const inlets=along(R1,5,2.7,.2,.95);inlets.forEach((p,i)=>{const y=h1(p.x,p.z),T=xf(p.x,y,p.z,p.r),o=[p.x,y,p.z];box(T,0,-.06,0,1.3,.13,.5,C.dark,o,[4,i/6,0])});
{const T=xf(12.2,-1.4,17.4,-.7),o=[12.2,-1.4,17.4];cone((a,b,c)=>T(b,a,c),0,-.6,0,.95,.95,1.8,C.conc,o,[4,.6,0],12);box(T,-.4,-1.6,0,.6,3,4,C.conc,o,[4,.5,0])}
/* pipes (5): sewer green, water blue, storm grey; tower; plant */
const dn=(P,k)=>P.map(([x,z])=>[x,h1(x,z)-k,z>40?Z+.7:z]),half=P=>P.filter((_,i)=>i%2==0||i==P.length-1);
const off=(P,d)=>P.map(([x,z],i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);return[x-dz/l*d,z+dx/l*d]});
tube(dn(half(off(R1,.9)),3.6),.62,C.green,5,4);tube(dn(half(off(R2,.9)),3.4),.55,C.green,5,4);tube(dn(half(off(R1,-1.5)),2),.46,C.blue,5,4,.1);tube(dn(half(off(R2,-1.5)),1.9),.42,C.blue,5,4,.1);
homes.forEach((p,i)=>{const n=[...R1,...R2].reduce((a,b)=>Math.hypot(b[0]-p.x,b[1]-p.z)<Math.hypot(a[0]-p.x,a[1]-p.z)?b:a);const y=h1(n[0],n[1]);tube([[p.x,p.y-1.6,p.z],[n[0],y-3.4,n[1]]],.28,C.green,5,4,.2);tube([[p.x+.9,p.y-1,p.z+.6],[n[0],y-2,n[1]]],.22,C.blue,5,4,.2)});
for(const i of [6,20,34,48]){const [x,z]=off(R1,.9)[Math.min(i,R1.length-1)],y=h1(x,z),T=xf(x,y-3.8,z,0);cone(T,0,0,0,.95,.8,3.85,C.conc,[x,y-3.8,z],[5,.3,0],10)}
const plant=[[20,-12],[26,-22],[30,-31]];tube(dn(curve(plant,6),3.6),.62,C.green,5,4,.3);tube(dn(curve([[-28,-16],[-37,-24],[-44,-29]],6),2),.46,C.blue,5,4,.3);
{const x=-44,z=-30,y=h0(x,z),T=xf(x,y,z,.3),o=[x,y,z],m=[5,.15,0];cone(T,0,-.5,0,1.15,.8,13,C.wall,o,m,12);ball(T,0,15,0,4.1,.74,C.wall2,o,m,16,9);cone(T,0,-.4,0,2.2,2.2,.6,C.conc,o,m,12)}
{const x=30,z=-33,y=h0(x,z),o=[x,y,z];for(const [u,v,r] of [[-4.6,0,3.5],[4,.5,3.5]]){const T=xf(x+u,y,z+v,0);cone(T,0,-3,0,r,r,4.6,C.conc,o,[5,.25,0],22);cone(T,0,1.45,0,r*.9,r*.9,.18,C.water,o,[5,.3,5],22);box(T,0,1.9,0,r*2,.16,.5,C.yellow,o,[5,.35,0])}const T=xf(x,y,z+6,0);box(T,0,-2,0,5,4.6,3,C.brick,o,[5,.3,0]);box(T,0,2.6,0,5.5,.4,3.5,C.roof,o,[5,.3,0])}
/* crane, digger (8) */
{const x=16,z=-22.5,y=h1(x,z),T=xf(x,y,z,.5),o=[x,y,z],m=[8,0,0],Y=C.yellow;box(T,0,-.4,0,3,.8,3,C.conc,o,m);for(let k=0;k<9;k++){for(const [u,v] of [[-.6,-.6],[.6,-.6],[.6,.6],[-.6,.6]])box(T,u,.4+k*2,v,.2,2,.2,Y,o,m);box(T,0,.4+k*2,.6,1.2,.16,.12,Y,o,m);box(T,0,.4+k*2,-.6,1.2,.16,.12,Y,o,m);box(T,.6,1.4+k*2,0,.12,.16,1.2,Y,o,m);box(T,-.6,1.4+k*2,0,.12,.16,1.2,Y,o,m)}
box(T,.9,17.6,0,1.5,1.7,1.5,C.white,o,m);box(T,7.5,19,0,18,.3,.3,Y,o,m);box(T,7,20.2,0,15,.22,.22,Y,o,m);for(let k=0;k<9;k++)box(T,-.5+k*1.8,19,0,.16,1.3,.16,Y,o,m);box(T,-5.4,19,0,8,.4,.6,Y,o,m);box(T,-8.2,17.6,0,2,1.8,1.2,C.conc,o,m);box(T,0,18.8,0,.4,3.2,.4,Y,o,m);box(T,12,9.6,0,.07,9.4,.07,C.dark,o,m);box(T,12,8.6,0,4,.3,.5,C.orange,o,m)}
{const x=30,z=5,y=h1(x,z),T=xf(x,y,z,2.5),o=[x,y,z],m=[8,.3,0],Y=C.yellow;box(T,0,0,1,3.4,.9,.7,C.dark,o,m);box(T,0,0,-1,3.4,.9,.7,C.dark,o,m);box(T,-.2,.9,0,2.8,1.1,2.2,Y,o,m);box(T,.4,2,.5,1.2,1.3,1,C.glass,o,m);tube([T(1.2,1.6,-.4),T(3.6,4.2,-.4),T(5.8,2.2,-.4),T(5.6,.6,-.4)],.24,Y,8,0,.3);box(T,5.4,-.1,-.4,1.1,1,1.1,C.dark,o,m)}
for(let i=0;i<14;i++){const p=along(R1,14,-2.9,.05,.97)[i],y=h1(p.x,p.z),T=xf(p.x,y,p.z,0);cone(T,0,0,0,.34,.08,.95,C.orange,[p.x,y,p.z],[8,i/16,0],7)}
/* cars, street trees (3) */
[[.1,1],[.34,-1],[.63,1],[.86,-1]].forEach(([t,s],i)=>{const p=along(R1,1,s*1.2,t,t)[0],y=h1(p.x,p.z)+.1,T=xf(p.x,y,p.z,p.r),o=[p.x,y,p.z],m=[7,.5,0],c=[C.white,C.blue,C.brick,C.steel][i];box(T,0,.25,0,2.7,.65,1.25,c,o,m);box(T,-.1,.9,0,1.5,.5,1.1,C.glass,o,m)});
for(let i=0;i<5;i++){const T0=xf(shop.x,0,shop.z,shop.r+Math.PI);const q=T0(-7+i*3.3,0,9),y=h1(q[0],q[2])+.05,T=xf(q[0],y,q[2],shop.r+1.57),o=[q[0],y,q[2]];box(T,0,.25,0,2.7,.65,1.25,[C.steel,C.white,C.brick,C.blue,C.dark][i],o,[7,.6,0]);box(T,-.1,.9,0,1.5,.5,1.1,C.glass,o,[7,.6,0])}
[...along(R1,9,4.9,.08,.96),...along(R1,8,-5,.12,.92)].forEach(p=>{for(const q of pads)if(Math.hypot(p.x-q.x,p.z-q.z)<4.5)return;tree(p.x,p.z,h1(p.x,p.z),3,.72,0)});
/* water: stream always, pond (4) */
{const N=60;for(let i=0;i<N;i++){const a=mix(-Z,Z,i/N),b=mix(-Z,Z,(i+1)/N),y=z=>sy(z)-.55,w=3;quad([sx(a)-w,y(a),a],[sx(b)-w,y(b),b],[sx(b)+w,y(b),b],[sx(a)+w,y(a),a],C.water,[0,0,0],[11,0,5])}
const n=34,o=[21,-2.4,22];for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,k=1.02;tri([21,-.9,22],[21+Math.cos(b)*11.5*k,-.9,22+Math.sin(b)*8*k],[21+Math.cos(a)*11.5*k,-.9,22+Math.sin(a)*8*k],C.water,o,[4,.4,6])}}
/* ---------- land mesh + painted plan ---------- */
const NX=170,NZ=120,Gv=[],Gi=[];for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const x=mix(-X,X,i/NX),z=mix(-Z,Z,j/NZ);Gv.push(x,z,h0(x,z),h1(x,z),0)}
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+NX+1;Gi.push(a,b,a+1,a+1,b,b+1)}
const topN=Gi.length;const wallv=(x,z)=>{const n=Gv.length/5;Gv.push(x,z,h0(x,z),h1(x,z),0,x,z,-15,-15,1);return n};const wall=(P)=>{let p=null;for(const q of P){const n=wallv(...q);if(p!==null)Gi.push(p,p+1,n,n,p+1,n+1);p=n}};
const line=(a,b,n)=>[...Array(n+1)].map((_,i)=>[mix(a[0],b[0],i/n),mix(a[1],b[1],i/n)]);wall(line([-X,Z],[X,Z],NX));wall(line([X,Z],[X,-Z],NZ));wall(line([X,-Z],[-X,-Z],NX));wall(line([-X,-Z],[-X,Z],NZ));
const TW=2048,TH=1434,mk=f=>{const c=document.createElement('canvas');c.width=TW;c.height=TH;const g=c.getContext('2d');g.setTransform(TW/(2*X),0,0,TH/(2*Z),TW/2,TH/2);g.lineCap=g.lineJoin='round';f(g);return c};
const path=(g,P)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))},rot=(g,p,f)=>{g.save();g.translate(p.x,p.z);g.rotate(-p.r);f();g.restore()};
const dev=mk(g=>{const S=(P,w,c)=>{path(g,P);g.lineWidth=w;g.strokeStyle=c;g.stroke()},D=(x,z,r,c)=>{g.beginPath();g.arc(x,z,r,0,7);g.fillStyle=c;g.fill()};
g.fillStyle='#8fae62';rot(g,shop,()=>g.fillRect(-13,-15,26,27));
homes.forEach(p=>{g.fillStyle='#93b465';rot(g,p,()=>g.fillRect(-7,-6.5,14,13))});
homes.forEach(p=>{const n=[...R1,...R2].reduce((a,b)=>Math.hypot(b[0]-p.x,b[1]-p.z)<Math.hypot(a[0]-p.x,a[1]-p.z)?b:a);const f=xf(p.x,0,p.z,p.side>0?p.r+Math.PI:p.r),q=f(2.7,0,2);S([[q[0],q[2]],[q[0]+(n[0]-p.x)*.62,q[2]+(n[1]-p.z)*.62]],2.3,'#cfcdc4')});
for(const P of [R1,R2])S(P,7.6,'#d3d1c8');D(20,-12,6.3,'#d3d1c8');D(-28,-16,6.3,'#d3d1c8');for(const P of [R1,R2])S(P,5.6,'#565c5f');D(20,-12,5.2,'#565c5f');D(-28,-16,5.2,'#565c5f');D(20,-12,1.7,'#93b465');D(-28,-16,1.7,'#93b465');
rot(g,shop,()=>{g.fillStyle='#565c5f';g.fillRect(-10.5,-13,21,8);g.fillRect(-15.500,-11.5,6,4);g.strokeStyle='#f3f1e8';g.lineWidth=.16;for(let i=0;i<=9;i++){g.beginPath();g.moveTo(-9.5+i*2.1,-12.6);g.lineTo(-9.5+i*2.1,-8.7);g.stroke()}g.fillStyle='#d3d1c8';g.fillRect(-10.5,-5.6,21,1)});
g.setLineDash([1.3,1.5]);S(R1,.18,'#f4d06a');S(R2,.18,'#f4d06a');g.setLineDash([])});
const marks=mk(g=>{g.fillStyle='#000';g.fillRect(-X,-Z,2*X,2*Z);g.globalCompositeOperation='lighter';
/* R plan lines */g.strokeStyle='#f00';g.lineWidth=.3;g.setLineDash([2.2,.9]);g.strokeRect(-55,-38,91,76);g.setLineDash([]);homes.forEach(p=>rot(g,p,()=>{g.strokeRect(-5.8,-5.6,11.6,11.2);g.lineWidth=.16;g.strokeRect(-3.7,-3,7.4,6);g.lineWidth=.3}));rot(g,shop,()=>g.strokeRect(-13,-15,26,27));for(const o of [3.8,-3.8])for(const P of [R1,R2]){path(g,off(P,o));g.stroke()}g.setLineDash([1,.7]);path(g,R1);g.stroke();path(g,R2);g.stroke();g.setLineDash([]);g.beginPath();g.ellipse(21,22,11.5,8,0,0,7);g.stroke();for(const c of [[20,-12],[-28,-16]]){g.beginPath();g.arc(c[0],c[1],6.3,0,7);g.stroke()}
/* G lamp light */for(const p of lamps){const k=g.createRadialGradient(p.x,p.z,0,p.x,p.z,8.5);k.addColorStop(0,'rgba(0,255,0,.95)');k.addColorStop(.35,'rgba(0,255,0,.4)');k.addColorStop(1,'rgba(0,255,0,0)');g.fillStyle=k;g.fillRect(p.x-9,p.z-9,18,18)}for(const p of [...homes,shop]){const r=p.w*1.15,k=g.createRadialGradient(p.x,p.z,p.w*.3,p.x,p.z,r);k.addColorStop(0,'rgba(0,255,0,.5)');k.addColorStop(1,'rgba(0,255,0,0)');g.fillStyle=k;g.fillRect(p.x-r,p.z-r,2*r,2*r)}
/* B bare dirt */g.strokeStyle='#00f';g.lineWidth=11;g.filter='blur(6px)';path(g,R1);g.stroke();path(g,R2);g.stroke();g.fillStyle='#00f';for(const p of pads)rot(g,p,()=>g.fillRect(-p.w*.7,-p.d*.85,p.w*1.4,p.d*1.7));g.beginPath();g.ellipse(21,22,13,9.4,0,0,7);g.fill()});
/* ---------- GL ---------- */
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,'#version 300 es\nprecision highp float;precision highp sampler2DShadow;\n'+s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');u[k]=gl.getUniformLocation(p,k)}return{p,u}};
const LIT=`uniform mat4 SM;uniform sampler2DShadow sm;uniform vec3 sun;uniform float dusk,fogA;uniform vec3 fogC,eye;
float shade(vec3 w,vec3 n){vec4 s=SM*vec4(w+n*.22,1.);vec3 q=s.xyz*.5+.5;q.z-=.0012;float a=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)a+=texture(sm,q+vec3(float(i),float(j),0.)*.00062);return a/9.;}
vec3 light(vec3 c,vec3 n,vec3 w){float d=max(dot(n,sun),0.)*shade(w,n);vec3 day=c*(vec3(1.02,.96,.86)*d*1.55+mix(vec3(.30,.32,.27),vec3(.50,.58,.66),n.y*.5+.5)*.82);vec3 ngt=c*(vec3(.30,.28,.42)*d*.55+mix(vec3(.05,.07,.12),vec3(.13,.19,.33),n.y*.5+.5));return mix(day,ngt,dusk);}
vec3 fin(vec3 c){c=c/(1.+c*.16);return pow(clamp(c,0.,1.),vec3(1./2.2));}
`;
const OV=`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in vec3 b;layout(location=4)in vec3 m;uniform mat4 VP;uniform float L[12];uniform float time;uniform bool only;out vec3 W,N,Co;out float K,Se;
void main(){int l=int(m.x+.5);float s=clamp(L[l]*1.7-m.y*.7,0.,1.);float e=s<=0.?0.:1.-pow(1.-s,3.);if(s>0.&&s<1.)e+=sin(s*3.1416)*.07;vec3 q=b+(p-b)*(m.z>5.5?vec3(1.,1.,1.):vec3(e));if(m.z>5.5)q=mix(vec3(b.x+(p.x-b.x)*.55,b.y+.15,b.z+(p.z-b.z)*.55),p,e);if(l==9&&p.y-b.y>1.){q.x+=sin(time*.9+b.x)*.035*(p.y-b.y);}W=q;N=n;Co=c;K=m.z;Se=m.y;gl_Position=e<=.001||(only&&abs(m.z-4.)>.4)?vec4(2.,2.,2.,1.):VP*vec4(q,1.);}`;
const obj=prog(OV,LIT+`in vec3 W,N,Co;in float K,Se;uniform float time;uniform float xray;out vec4 o;void main(){vec3 n=normalize(N);vec3 c=Co;vec3 r=light(c,n,W);if(K>1.5&&K<2.5){vec3 v=normalize(W-eye);r=mix(r+pow(max(dot(reflect(v,n),sun),0.),8.)*.5,vec3(1.35,.86,.38),dusk*.95);}
if(K>2.5&&K<3.5)r=mix(r,vec3(2.2,1.75,1.),dusk);
if(K>3.5&&K<4.5){float f=fract((W.x*.09+W.z*.07)-time*.35);r=c*(1.05+.6*max(n.y,0.))+c*smoothstep(.75,.95,f)*smoothstep(1.,.96,f)*1.6;r*=mix(.5-.38*dusk,1.,xray);}
if(K>4.5){vec3 v=normalize(eye-W);vec2 q=W.xz;vec3 nn=normalize(vec3(sin(q.x*1.3+time*1.1)*.06+sin(q.y*2.1-time*1.4)*.05,1.,cos(q.y*1.7+time)*.06));float fr=pow(1.-max(dot(nn,v),0.),3.);vec3 sky=mix(vec3(.62,.78,.86),vec3(.16,.2,.38),dusk);r=mix(mix(vec3(.05,.17,.2),vec3(.015,.04,.08),dusk),sky,.25+.6*fr)+pow(max(dot(reflect(-v,nn),sun),0.),60.)*(1.-dusk);}
o=vec4(fin(r),1.);}`);
const osh=prog(OV,'void main(){}'),
GV=`layout(location=0)in vec2 g;layout(location=1)in vec3 h;uniform mat4 VP;uniform float grade;out vec3 W;out vec2 T;out float side,top;void main(){float k=clamp(grade*1.8-length(g-vec2(-36.,42.))/140.,0.,1.);k=k*k*(3.-2.*k);float y=mix(h.x,h.y,k);W=vec3(g.x,y,g.y);T=vec2(g.x/${2*X}.+.5,g.y/${2*Z}.+.5);side=h.z;gl_Position=VP*vec4(W,1.);}`,
gnd=prog(GV,LIT+`in vec3 W;in vec2 T;in float side;uniform sampler2D dv,mk;uniform float xray,contour,plan,wet,grade,done,time,rain;uniform bool wall;out vec4 o;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
void main(){vec3 n=normalize(cross(dFdx(W),dFdy(W)));if(!wall&&n.y<0.)n=-n;float a=1.;vec3 c;
if(wall){vec3 v=normalize(eye-W);if(dot(n,v)<0.)n=-n;float d=W.y+ns(W.xz*.13+W.y*.05)*1.3;float t=ns(vec2(W.x+W.z,W.y*3.)*1.3);c=d>-3.2?vec3(.26,.155,.085):d>-7.?vec3(.47,.33,.18):d>-10.5?vec3(.36,.29,.22):vec3(.27,.27,.27);c*=.8+.4*t;c=mix(c,vec3(.03,.075,.09),xray*.8);a=mix(1.,.42,xray);vec3 r=light(c,n,W)*1.12;o=vec4(fin(r),a);return;}
float t=ns(W.xz*.35)*.6+ns(W.xz*1.7)*.4;c=mix(vec3(.135,.235,.075),vec3(.25,.34,.105),t);float sx=45.+5.*sin(W.z*.075+.6)+1.6*sin(W.z*.21),sd=abs(W.x-sx);
c=mix(c,mix(vec3(.13,.21,.10),vec3(.10,.27,.24),wet),smoothstep(11.,8.5,sd+t*2.));c=mix(c,vec3(.22,.16,.09),smoothstep(3.6,2.8,sd));c=mix(c,vec3(.035,.085,.10),xray*.82);
float reach=smoothstep(0.,1.,grade*1.9-length(W.xz-vec2(-36.,42.))/120.*1.);vec4 D=texture(dv,T);vec3 M=texture(mk,T).rgb;
c=mix(c,vec3(.45,.30,.16)*(.8+.4*t),M.b*reach*(1.-done)*.92);c=mix(c,vec3(.17,.14,.09),smoothstep(-2.9,-3.6,W.y)*reach*step(W.x,36.));vec3 dc=pow(D.rgb,vec3(2.2));c=mix(c,dc*(.92+.16*t),D.a*smoothstep(.35,.9,reach));
vec3 r=light(c,n,W);r*=1.-rain*.3;
float h=W.y/1.0,fw=fwidth(h);float ln=1.-smoothstep(fw*.7,fw*1.7,abs(fract(h+.5)-.5));float h5=W.y/5.,f5=fwidth(h5);float l5=1.-smoothstep(f5*1.1,f5*2.3,abs(fract(h5+.5)-.5));
r=mix(r,vec3(1.),max(ln*.42,l5*.95)*contour*(1.-D.a*reach));r=mix(r,vec3(1.,.98,.9),smoothstep(.2,.6,M.r)*plan);
if(wet>0.){float wl=smoothstep(.9,.0,abs(sd-10.5)*2.4)*step(.45,fract(W.z*.34));r=mix(r,vec3(.15,.62,1.),wl*wet*.9*(1.-done*.0));}
r+=mix(c,vec3(dot(c,vec3(.33))),.55)*vec3(2.5,1.55,.7)*M.g*dusk*L_LAMP;a=mix(1.,.5,xray);o=vec4(fin(r),a);}`.replace('L_LAMP','smoothstep(.35,1.,done)')),
gsh=prog(GV,'void main(){}'),
pt=prog(`layout(location=0)in vec4 p;uniform mat4 VP;uniform float sz;out float A;void main(){A=p.w;gl_Position=VP*vec4(p.xyz,1.);gl_PointSize=sz;}`,`in float A;uniform vec3 col;uniform bool ln;out vec4 o;void main(){float d=ln?1.:smoothstep(.5,.15,length(gl_PointCoord-.5));if(A*d<.01)discard;o=vec4(col,A*d);}`);
const vao=(arr,st,at,idx)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);at.forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,st*4,o*4)});if(idx){const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW)}gl.bindVertexArray(null);return{v,b}};
const mo=vao(new Float32Array(V),15,[[0,3,0],[1,3,3],[2,3,6],[3,3,9],[4,3,12]]),mg=vao(new Float32Array(Gv),5,[[0,2,0],[1,3,2]],new Uint32Array(Gi)),nO=V.length/15;
const ND=900,NR=420,rp=new Float32Array(ND*4),rl=new Float32Array(NR*8),mp=vao(rp,4,[[0,4,0]]),ml=vao(rl,4,[[0,4,0]]);
const tex=(u,s)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');e&&gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);for(const w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE)};tex(0,dev);tex(1,marks);
const SZ=2048,st=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,st);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SZ,SZ);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);for(const w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,st,0);gl.drawBuffers([gl.NONE]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[j*4+i]+=a[k*4+i]*b[j*4+k];return o},nrm=v=>{const l=Math.hypot(...v);return v.map(q=>q/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const look=(e,t)=>{const f=nrm(e.map((q,i)=>q-t[i])),r=nrm(crs([0,1,0],f)),u=crs(f,r);return new Float32Array([r[0],u[0],f[0],0,r[1],u[1],f[1],0,r[2],u[2],f[2],0,-dot(r,e),-dot(u,e),-dot(f,e),1])};
const sun=nrm([-.62,.66,.42]),so=(l,b,n)=>new Float32Array([1/l,0,0,0,0,1/b,0,0,0,0,-2/n,0,0,0,-1,1]),SMm=mul(so(76,64,200),look(sun.map(q=>q*100),[0,0,0]));
/* ---------- stages ---------- */
/* L: 0 pins 1 plan 2 wetland 3 roads 4 storm 5 water 6 power 7 homes 8 crane 9 trees 10 cleared trees 11 always */
const S=[
{L:[0,0,1,1,1,1,1,1,0],c:0,p:0,w:.35,d:0,x:0,r:0,yaw:.5,pit:.44,dist:222,t:[0,-1,0]},
{L:[1,0,0,0,0,0,0,0,0],c:1,p:0,w:0,d:0,x:0,r:0,yaw:.25,pit:.62,dist:205,t:[0,-3,0]},
{L:[1,1,0,0,0,0,0,0,0],c:.55,p:1,w:0,d:0,x:0,r:0,yaw:.05,pit:.98,dist:190,t:[-2,-3,0]},
{L:[0,1,1,0,0,0,0,0,0],c:.3,p:.35,w:1,d:0,x:0,r:0,yaw:.75,pit:.4,dist:128,t:[26,-3,2]},
{L:[0,1,1,1,0,0,0,0,0],c:0,p:.3,w:.4,d:0,x:0,r:0,yaw:-.25,pit:.56,dist:175,t:[-4,-3,2]},
{L:[0,0,1,1,1,0,0,0,0],c:0,p:0,w:.4,d:0,x:0,r:1,yaw:.42,pit:.46,dist:140,t:[6,-3,8]},
{L:[0,0,1,1,1,1,0,0,0],c:0,p:0,w:.3,d:0,x:1,r:0,yaw:.2,pit:.34,dist:175,t:[0,-3,0]},
{L:[0,0,1,1,1,1,1,0,0],c:0,p:0,w:0,d:1,x:0,r:0,yaw:-.35,pit:.36,dist:122,t:[-12,-1,12]},
{L:[0,0,1,1,1,1,1,1,1],c:0,p:0,w:.3,d:0,x:0,r:0,yaw:.62,pit:.4,dist:165,t:[4,1,-2]}];
let cur=0,s=JSON.parse(JSON.stringify(S[0])),first=true,time=0,last=0,raf=0,vis=true,yawO=0,yawV=0,drag=null,shx=0,shy=0,W=0,H=0,dpr=1,doneA=1;
const D=[...Array(ND)].map(()=>({x:0,z:0,a:0,t:-1}));const spawn=d=>{d.x=(rnd()*2-1)*(X-3);d.z=(rnd()*2-1)*(Z-3);d.a=rnd()*4;d.t=0};
const uni=(o,VP,shadow)=>{gl.useProgram(o.p);const u=o.u,f=(k,v)=>u[k]&&gl.uniform1f(u[k],v);gl.uniformMatrix4fv(u.VP,false,VP);if(u.L)gl.uniform1fv(u.L,[...s.L,1,1-s.L[3],1]);f('time',time);f('grade',s.L[3]);if(shadow)return;gl.uniformMatrix4fv(u.SM,false,SMm);gl.uniform1i(u.sm,2);u.dv&&gl.uniform1i(u.dv,0);u.mk&&gl.uniform1i(u.mk,1);gl.uniform3f(u.sun,...sun);u.eye&&gl.uniform3f(u.eye,...eye);f('dusk',s.d);f('xray',s.x);f('contour',s.c);f('plan',s.p);f('wet',s.w);f('done',s.L[4]);f('rain',s.r)};
let eye=[0,0,0];
function frame(t){raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;if(!W)return;if(!still)time+=dt;
 const T=S[cur],k=still||first?1:1-Math.exp(-dt*1.9),kc=still||first?1:1-Math.exp(-dt*2.3);let mv=0;const go=(o,n,q)=>{const v=T[n];mv=Math.max(mv,Math.abs(v-o[n]));o[n]=mix(o[n],v,q);if(Math.abs(v-o[n])<.002)o[n]=v};
 for(let i=0;i<9;i++){const v=T.L[i],q=v<s.L[i]?(still||first?1:1-Math.exp(-dt*5)):k;s.L[i]=still||first?v:v>s.L[i]?Math.min(v,s.L[i]+dt*.62):mix(s.L[i],v,q)<.004?0:mix(s.L[i],v,q);mv=Math.max(mv,Math.abs(v-s.L[i]))}
 for(const n of ['c','p','w','d','x','r'])go(s,n,k);for(const n of ['yaw','pit','dist'])go(s,n,kc);for(let i=0;i<3;i++)s.t[i]=mix(s.t[i],T.t[i],kc);first=false;
 if(!drag){yawO+=yawV*dt;yawV*=Math.exp(-dt*3);if(Math.abs(yawV)<.02)yawO*=cur===0?1:Math.exp(-dt*1.2)}
 const yaw=s.yaw+yawO+(still?0:Math.sin(time*.16)*.09),pit=s.pit,asp=W/H,fov=.42,fit=Math.max(1,1.28/Math.max(.35,(W*(1-Math.abs(shx)))/(H*(1-Math.abs(shy))))),dist=s.dist*fit;
 eye=[s.t[0]+Math.sin(yaw)*Math.cos(pit)*dist,s.t[1]+Math.sin(pit)*dist,s.t[2]+Math.cos(yaw)*Math.cos(pit)*dist];
 const f=1/Math.tan(fov/2),n=10,fr=700,Pm=new Float32Array([f/asp,0,0,0,0,f,0,0,-shx,-shy,-(fr+n)/(fr-n),-1,0,0,-2*fr*n/(fr-n),0]),VP=mul(Pm,look(eye,s.t));
 gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SZ,SZ);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4);uni(osh,SMm,1);gl.bindVertexArray(mo.v);gl.drawArrays(gl.TRIANGLES,0,nO);uni(gsh,SMm,1);gl.bindVertexArray(mg.v);if(s.x<.5)gl.drawElements(gl.TRIANGLES,topN,gl.UNSIGNED_INT,0);gl.disable(gl.POLYGON_OFFSET_FILL);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);const bg=[0,1,2].map(i=>mix(mix([.875,.918,.906][i],[.70,.77,.79][i],s.r),[.082,.118,.188][i],s.d)*(1-s.x)+[.10,.19,.20][i]*s.x);gl.clearColor(...bg,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,st);
 uni(obj,VP);gl.uniform1i(obj.u.only,0);gl.bindVertexArray(mo.v);gl.drawArrays(gl.TRIANGLES,0,nO);
 uni(gnd,VP);gl.bindVertexArray(mg.v);if(s.x>.01){gl.enable(gl.BLEND);gl.depthMask(false);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)}gl.uniform1i(gnd.u.wall,1);gl.drawElements(gl.TRIANGLES,Gi.length-topN,gl.UNSIGNED_INT,topN*4);gl.uniform1i(gnd.u.wall,0);gl.drawElements(gl.TRIANGLES,topN,gl.UNSIGNED_INT,0);
 gl.depthMask(true);if(s.x>.01){gl.enable(gl.BLEND);gl.blendColor(0,0,0,s.x);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);uni(obj,VP);gl.uniform1i(obj.u.only,1);gl.bindVertexArray(mo.v);gl.drawArrays(gl.TRIANGLES,0,nO)}
 if(s.r>.02){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);const e=.6,sd2=still?0:dt;
  D.forEach((d,i)=>{if(d.t<0)spawn(d),d.t=rnd()*8;for(let q=0;q<(still?0:1);q++){d.t+=sd2;const gx=h1(d.x+e,d.z)-h1(d.x-e,d.z),gz=h1(d.x,d.z+e)-h1(d.x,d.z-e),g=Math.hypot(gx,gz)||1,v=Math.min(9,2.5+g*13)*sd2;d.x-=gx/g*v;d.z-=gz/g*v}const y=h1(d.x,d.z);if(d.t>9||pond(d.x,d.z)<.8||Math.abs(d.x-sx(d.z))<2.6||Math.abs(d.x)>X-1||Math.abs(d.z)>Z-1)spawn(d);rp.set([d.x,y+.25,d.z,s.r*Math.min(1,d.t)*.95],i*4)});
  gl.useProgram(pt.p);gl.uniformMatrix4fv(pt.u.VP,false,VP);gl.uniform1f(pt.u.sz,(W>700?6.5:5)*dpr);gl.uniform3f(pt.u.col,.80,.96,1);gl.uniform1i(pt.u.ln,0);gl.bindVertexArray(mp.v);gl.bindBuffer(gl.ARRAY_BUFFER,mp.b);gl.bufferData(gl.ARRAY_BUFFER,rp,gl.DYNAMIC_DRAW);gl.drawArrays(gl.POINTS,0,ND);
  for(let i=0;i<NR;i++){const a=(i*73.13)%1,x=((i*37.7)%(2*X))-X,z=((i*91.3)%(2*Z))-Z,h=34-((time*46+i*13.7)%38);const v=Math.max(h,h1(x,z));rl.set([x,v+2.4,z,0,x-.25,v,z,.55*s.r],i*8)}
  gl.uniform1i(pt.u.ln,1);gl.uniform3f(pt.u.col,.93,.98,1);gl.bindVertexArray(ml.v);gl.bindBuffer(gl.ARRAY_BUFFER,ml.b);gl.bufferData(gl.ARRAY_BUFFER,rl,gl.DYNAMIC_DRAW);gl.drawArrays(gl.LINES,0,NR*2);gl.depthMask(true)}
 if(!cv.classList.contains('on'))cv.classList.add('on');if(vis&&!still)wake()}
const wake=()=>{if(!raf)raf=requestAnimationFrame(frame)};
new ResizeObserver(()=>{const r=cv.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,W>1700?1:W>700?1.5:2);cv.width=W*dpr;cv.height=H*dpr;wake()}).observe(cv);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){last=performance.now();wake()}}).observe(cv);
cv.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,o:yawO,l:e.clientX,t:e.timeStamp};yawV=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}cv.classList.add('grab')});
cv.addEventListener('pointermove',e=>{if(!drag)return;const d=e.timeStamp-drag.t;if(d>0)yawV=yawV*.5-(e.clientX-drag.l)*.0055/d*1000*.5;yawV=cl(yawV,-1.1,1.1);drag.l=e.clientX;drag.t=e.timeStamp;yawO=drag.o-(e.clientX-drag.x)*.0055;wake()});
const up=()=>{drag=null;cv.classList.remove('grab')};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('webglcontextlost',()=>cv.classList.remove('on'));
return{stage(n){if(n!==cur){cur=n;wake()}},shift(x,y){shx=x;shy=y;wake()},turn(a){yawV=a;if(still)yawO+=a*.3;wake()},jump(n){cur=n;first=true;wake()},get n(){return nO}}};
