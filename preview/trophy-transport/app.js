(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Camera recovered from the trailer photo: metres on the door plane (x right, y down, z toward the viewer) to photo pixels.
const P=[[214.79796,-6.94287,-50.13143,740],[29.65583,188.16614,-71.92103,27.5],[.07274,-.00818,-.18779,1]];
const W=2.5,H=2.75,SEAM=1.2667,PPM=360;
const stage=$('#stage'),truck=$('#truck'),hold=$('#hold'),inside=$('#inside'),dark=$('#dark'),dl=$('#dl'),dr=$('#dr'),loads=$('#loads'),grab=$('#grab'),go=$('#go'),prev=$('#prev'),next=$('#next'),say=$('#say');
const AJAR=.1,MAX=118*Math.PI/180;
let open=0,push=0,sw,sh,b,ox,oy,run=0,A,at=0,isIn=false;
const mul=(a,c)=>a.map(r=>c[0].map((_,j)=>r.reduce((s,v,k)=>s+v*c[k][j],0)));
const m3=h=>`matrix3d(${[h[0][0],h[1][0],0,h[2][0],h[0][1],h[1][1],0,h[2][1],0,0,1,0,h[0][2],h[1][2],0,h[2][2]].map(v=>+v.toFixed(9)).join()})`;
const pt=(M,x,y,z)=>{const q=M.map(r=>r[0]*x+r[1]*y+r[2]*z+r[3]);return[q[0]/q[2],q[1]/q[2]]};
const mix=(a,c,t)=>a+(c-a)*t,sm=(a,c,t)=>{t=Math.min(1,Math.max(0,(t-a)/(c-a)));return t*t*(3-2*t)};
// unit-square to quad homography, for an element w by h
function quad(w,h,[a,c,d,e]){ // TL TR BR BL
  const x1=c[0]-d[0],y1=c[1]-d[1],x2=e[0]-d[0],y2=e[1]-d[1],x3=a[0]-c[0]+d[0]-e[0],y3=a[1]-c[1]+d[1]-e[1],D=x1*y2-x2*y1,g=(x3*y2-x2*y3)/D,k=(x1*y3-x3*y1)/D;
  return[[(c[0]-a[0]+g*c[0])/w,(e[0]-a[0]+k*e[0])/h,a[0]],[(c[1]-a[1]+g*c[1])/w,(e[1]-a[1]+k*e[1])/h,a[1]],[g/w,k/h,1]];
}
function size(){
  sw=stage.clientWidth;sh=stage.clientHeight;
  const phone=sw<700;b=Math.max(sw/1268,sh/(phone?610:700));
  const cx=911*b,cy=300*b;
  ox=Math.min(0,Math.max(sw-1268*b,sw*(phone?.6:.66)-cx));
  oy=Math.min(0,Math.max(sh-700*b,sh*.5-cy));
  const c=[[0,0],[W,0],[W,H],[0,H]].map(([x,y])=>{const q=pt(P,x,y,0);return[q[0]*b+ox,q[1]*b+oy]});
  A={cx:(c[0][0]+c[1][0]+c[2][0]+c[3][0])/4,cy:(c[0][1]+c[1][1]+c[2][1]+c[3][1])/4};
  A.s=1.12*Math.max(sw/(Math.min(c[1][0],c[2][0])-Math.max(c[0][0],c[3][0])),sh/(Math.min(c[2][1],c[3][1])-Math.max(c[0][1],c[1][1])))*1.1;
  Object.assign(grab.style,{left:c[0][0]+'px',top:Math.max(0,c[0][1])+'px',width:c[1][0]-c[0][0]+'px',height:Math.min(sh,c[3][1])-Math.max(0,c[0][1])+'px'});
  if(isIn)Object.assign(grab.style,{left:0,top:0,width:'100%',height:'100%'});
  draw();
}
function draw(){
  const s=Math.exp(Math.log(A.s)*push),e=sm(0,1,push),tx=mix(A.cx,sw/2,e)-A.cx*s,ty=mix(A.cy,sh/2,e)-A.cy*s;
  const S=[[b*s,0,ox*s+tx],[0,b*s,oy*s+ty],[0,0,1]],M=mul(S,P);
  truck.style.transform=`matrix(${b*s},0,0,${b*s},${ox*s+tx},${oy*s+ty})`;
  const q=[pt(M,0,0,0),pt(M,W,0,0),pt(M,W,H,0),pt(M,0,H,0)];
  hold.style.clipPath=push>=1?'none':`polygon(${q.map(v=>v[0].toFixed(1)+'px '+v[1].toFixed(1)+'px').join()})`;
  // the load sits half a metre in from the doors, then opens out to fill the frame
  const h=H*1.14,w=h*1000/667,l=W/2-w/2+.06,t=-H*.07,z=-.5;
  const a=[pt(M,l,t,z),pt(M,l+w,t,z),pt(M,l+w,t+h,z),pt(M,l,t+h,z)];
  const k=Math.max(sw/1000,sh/667),x0=(sw-1000*k)/2,y0=(sh-667*k)/2,f=[[x0,y0],[x0+1000*k,y0],[x0+1000*k,y0+667*k],[x0,y0+667*k]],g=sm(.15,1,push);
  inside.style.transform=m3(quad(1000,667,a.map((v,i)=>[mix(v[0],f[i][0],g),mix(v[1],f[i][1],g)])));
  dark.style.opacity=(1-sm(.02,.75,open))*.8;
  hold.style.visibility=open>.002?'visible':'hidden';
  const r=open*MAX,co=Math.cos(r)/PPM,si=Math.sin(r)/PPM,wr=444/PPM;
  const put=(el,U)=>{const h=mul(M,U),n=h.map(r=>r.slice());el.style.transform=m3(n);
    const d=n[0][0]*(n[1][1]*n[2][2]-n[1][2]*n[2][1])-n[0][1]*(n[1][0]*n[2][2]-n[1][2]*n[2][0])+n[0][2]*(n[1][0]*n[2][1]-n[1][1]*n[2][0]);
    el.classList.toggle('rev',d<0);el.lastChild.style.opacity=d<0?.25*(1-sm(.6,1,open)):.55*sm(0,.8,open);el.style.visibility=push<.98?'visible':'hidden'};
  put(dl,[[co,0,0],[0,1/PPM,0],[si,0,0],[0,0,1]]);
  put(dr,[[co,0,W-wr*Math.cos(r)],[0,1/PPM,0],[-si,0,wr*Math.sin(r)],[0,0,1]]);
}
function to(o,p,ms,done){
  const id=++run,o0=open,p0=push,t0=performance.now();
  if(still)ms=0;
  const step=n=>{if(id!==run)return;const t=ms?Math.min(1,(n-t0)/ms):1,e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;open=mix(o0,o,e);push=mix(p0,p,e);draw();t<1?requestAnimationFrame(step):done&&done()};
  requestAnimationFrame(step);
}
// The loads
const L=[['load-1','Two decks of mounts, padded with blankets and held by load bars.'],['load-2','A leopard, a bear, and a tiger riding without a crate.'],['load-3','A tiger and a leopard at the trailer doors.'],['load-4','A bear and a lion, tagged for the trip.'],['load-5','Moose, tagged and waiting in the warehouse.']];
function show(i){at=(i+L.length)%L.length;[...loads.children].forEach((m,j)=>m.classList.toggle('on',j===at));say.textContent=L[at][1]}
function enter(){
  isIn=true;go.disabled=false;
  if(!loads.children.length)L.forEach(([f,a])=>{const m=new Image(1000,667);m.src=`assets/${f}.webp`;m.alt=a;m.draggable=false;loads.append(m)});
  show(0);loads.hidden=prev.hidden=next.hidden=false;go.textContent='Close the doors';
  Object.assign(grab.style,{left:0,top:0,width:'100%',height:'100%'});
}
function openUp(){say.textContent='Here is how we load.';to(1,0,1100*(1-open)+250,()=>to(1,1,1250,enter))}
function shut(){
  isIn=false;loads.hidden=prev.hidden=next.hidden=true;go.textContent='Open the trailer';say.textContent='Or pull the doors open yourself.';
  to(1,0,1000,()=>to(AJAR,0,1000,size));
}
go.onclick=()=>isIn?shut():openUp();
prev.onclick=()=>show(at-1);next.onclick=()=>show(at+1);
let d=null;
grab.onpointerdown=e=>{if(push>0&&!isIn)return;run++;d={x:e.clientX,o:open,w:grab.clientWidth/2,l:e.clientX-grab.getBoundingClientRect().left<grab.clientWidth/2};grab.setPointerCapture(e.pointerId)};
grab.onpointermove=e=>{if(!d||isIn)return;const v=(e.clientX-d.x)*(d.l?-1:1)/d.w;open=Math.min(1,Math.max(0,d.o+v*.75));draw()};
const up=e=>{if(!d)return;const dx=e.clientX-d.x,o=d.o;d=null;
  if(isIn){if(Math.abs(dx)>40)show(at+(dx<0?1:-1));return}
  if(Math.abs(dx)<6||open>.6||open>o+.12)openUp();else{say.textContent='Or pull the doors open yourself.';to(AJAR,0,500)}};
grab.onpointerup=up;grab.onpointercancel=()=>{if(d){d=null;if(!isIn)to(AJAR,0,400)}};
addEventListener('resize',size);
size();
const ready=[...document.querySelectorAll('#inside,.door img')].map(i=>i.decode().catch(()=>{}));
Promise.all(ready).then(()=>{if(!run)to(AJAR,0,1300)});
// Menu
const menu=$('.menu'),mn=$('#mnav');
menu.onclick=()=>{mn.hidden=!mn.hidden;menu.setAttribute('aria-expanded',!mn.hidden);size()};
mn.onclick=()=>{mn.hidden=true;menu.setAttribute('aria-expanded',false);size()};
// Lift gate
const gate=$('#gate'),low=$('#lower');
low.onclick=()=>{const n=gate.classList.toggle('down');low.textContent=n?'Raise the lift gate':'Lower the lift gate';low.setAttribute('aria-pressed',n)};
// Delivery speed
const T=[[0,1,'Picked up and delivered the same day, for top priority shipments. Limited to items of 70 pounds or less, with a total dimension (length x height x width) of no more than 90 inches.'],[1,1,'Picked up and delivered overnight, on the next business day.'],[2,1,'Picked up and delivered in two business days, anywhere in the United States.'],[3,3,'Picked up and delivered within 3 to 5 business days. The distance between pickup and delivery sets the actual transport time.']];
const road=$('#road'),rig=$('.rig'),pk=[...document.querySelectorAll('.pick button')];let sel=3;
function pick(i){sel=i;pk.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));const[f,n,t]=T[i],c=road.clientWidth/6;road.style.setProperty('--f',f);road.style.setProperty('--n',n);
  const x=Math.min(road.clientWidth-rig.clientWidth,Math.max(0,c*(f+n/2)-rig.clientWidth/2));rig.style.setProperty('--x',x+'px');$('#ans').textContent=t}
pk.forEach((x,i)=>x.onclick=()=>pick(i));addEventListener('resize',()=>pick(sel));pick(3);
$('#form').onsubmit=e=>{e.preventDefault();$('#fnote').textContent='This is a design preview. Please contact Trophy Transport at 877-644-9757.'};
})();
