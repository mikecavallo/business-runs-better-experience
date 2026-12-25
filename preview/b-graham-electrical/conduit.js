// Parallel pipes with true concentric bends: every pipe keeps its spacing through every turn.
function rack(P,n,gap,R){
  P=P.filter((p,i)=>!i||Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1])>.5);
  const D=[];for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);D.push([(P[i][0]-P[i-1][0])/l,(P[i][1]-P[i-1][1])/l,l]);}
  if(!D.length)return[];
  const f=v=>v.toFixed(1),out=[];
  for(let k=0;k<n;k++){
    const o=(k-(n-1)/2)*gap,N=d=>[d[1],-d[0]];
    let a=N(D[0]),s=`M${f(P[0][0]+o*a[0])} ${f(P[0][1]+o*a[1])}`;
    for(let i=1;i<D.length;i++){
      const d=D[i-1],e=D[i],c=d[0]*e[0]+d[1]*e[1],x=d[0]*e[1]-d[1]*e[0],n0=N(d),n1=N(e);
      if(Math.abs(x)<.01)continue;
      const q=o/(1+c),X=P[i][0]+q*(n0[0]+n1[0]),Y=P[i][1]+q*(n0[1]+n1[1]),T=Math.sqrt((1-c)/(1+c));
      const base=Math.min(R,Math.min(d[2],e[2])*.5/T),r=Math.max(2,base+(x>0?o:-o)),t=r*T;
      s+=`L${f(X-d[0]*t)} ${f(Y-d[1]*t)}A${f(r)} ${f(r)} 0 0 ${x>0?1:0} ${f(X+e[0]*t)} ${f(Y+e[1]*t)}`;
    }
    const L=P[P.length-1];a=N(D[D.length-1]);s+=`L${f(L[0]+o*a[0])} ${f(L[1]+o*a[1])}`;out.push(s);
  }
  return out;
}
(()=>{
const hero=document.getElementById('hero'),img=document.getElementById('hall'),dk=document.getElementById('dark'),st=document.getElementById('steel');
const hint=document.getElementById('hint'),btn=document.getElementById('light'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const D=dk.getContext('2d'),S=st.getContext('2d');
// where the lights are in the photo: x, y, size
const SPOTS=[[.2403,.1304,1],[.8742,.2879,.8],[.5058,.4091,.62],[.8432,.4548,.5],[.2826,.4912,.5],[.5992,.5133,.42],[.128,.5431,.46],[.8351,.5453,.4],[.4229,.5534,.4],[.0144,.5808,.42],[.6501,.5791,.34],[.2874,.5858,.36],[.5052,.604,.32],[.1846,.6133,.32],[.8307,.6146,.32],[.3891,.6262,.28],[.0993,.6321,.3],[.6812,.6366,.28],[.2886,.6421,.28],[.9824,.645,.28],[.5576,.6523,.24]];
let W=0,H=0,k=1,L=[],pts=[],head=null,aim=null,full=0,fullTo=0,N=5,GAP=9,R=46,queue=[],raf=0,seen=true,last=0,touched=false,HX=0,HY=0;
function size(){
  const r=hero.getBoundingClientRect(),nw=r.width,nh=r.height;if(!nw||(Math.abs(nw-W)<1&&Math.abs(nh-H)<1&&L.length))return;
  W=nw;H=nh;k=Math.min(devicePixelRatio||1,2);
  dk.width=Math.round(W/3);dk.height=Math.round(H/3);st.width=W*k;st.height=H*k;
  const phone=W<821;N=phone?4:5;GAP=phone?7:9;R=phone?30:46;
  const iw=img.naturalWidth||2048,ih=img.naturalHeight||1536,ir=img.getBoundingClientRect(),z=Math.max(ir.width/iw,ir.height/ih),op=getComputedStyle(img).objectPosition.split(' ').map(parseFloat),ox=(ir.width-iw*z)*op[0]/100,oy=ir.top-r.top+(ir.height-ih*z)*op[1]/100,hd=hero.querySelector('h1').getBoundingClientRect(),hy=hd.top-r.top-(phone?(W>600?70:36):52),hx=hd.right-r.left+60;
  HX=phone?W:hx;HY=hy;const lit=new Set(L.filter(l=>l.on).map(l=>l.i));
  L=SPOTS.map((s,i)=>({i,x:ox+s[0]*iw*z,y:oy+s[1]*ih*z,s:s[2],on:lit.has(i)?1:0,v:lit.has(i)?1:0})).filter(l=>(!phone||W<600||l.s>.38)&&l.x>24&&l.x<W-24&&l.y>20&&(l.y<hy||(!phone&&l.x>hx&&l.y<H*.72)));
  const y0=phone?Math.max(40,L[0]?L[0].y-70:60):Math.min(H*.3,(L[0]?L[0].y:H*.2)+70);
  pts=[[-40,y0],[phone?20:60,y0]];L.forEach(l=>{if(l.on&&!fullTo)add(l.x,l.y);});head=null;wake();
}
// a straight and a 45 degree offset, the way a run is bent on site; with a next stop known, pick the smoother of the two orders
const turn=(p,q)=>Math.acos(Math.max(-1,Math.min(1,p[0]*q[0]+p[1]*q[1])));
const unit=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l];};
function route(a,d,b,next){
  const dx=b[0]-a[0],dy=b[1]-a[1],ax=Math.abs(dx),ay=Math.abs(dy),m=Math.min(ax,ay),M=Math.max(ax,ay),out=[];
  if(ax+ay<1)return out;
  const e=ax>=ay?[Math.sign(dx),0]:[0,Math.sign(dy)],len=M-m,s1=[a[0]+e[0]*len,a[1]+e[1]*len],s2=[b[0]-e[0]*len,b[1]-e[1]*len];
  const cost=c=>{const q=[a,c,b].filter((v,n,z)=>!n||Math.hypot(v[0]-z[n-1][0],v[1]-z[n-1][1])>2),f=unit(q[0],q[1]),l=unit(q[q.length-2],q[q.length-1]);return Math.max(turn(d,f),next?turn(l,unit(b,next))*.9:0);};
  const c=queue.length&&cost(s2)<cost(s1)-.05?s2:s1,first=unit(a,Math.hypot(c[0]-a[0],c[1]-a[1])>2?c:b);
  if(turn(d,first)>1.7){ // no doubling back: step aside first
    const side=Math.abs(d[0])>Math.abs(d[1])?[0,dy>=0?1:-1]:[dx>=0?1:-1,0],q=R*2.1;
    let A=[a[0]+d[0]*R*1.1,a[1]+d[1]*R*1.1];out.push(A);A=[A[0]+side[0]*q,A[1]+side[1]*q];out.push(A);
    const x=b[0]-A[0],y=b[1]-A[1],X=Math.abs(x),Y=Math.abs(y),n=Math.max(X,Y)-Math.min(X,Y);
    if(n>2)out.push(X>=Y?[A[0]+Math.sign(x)*n,A[1]]:[A[0],A[1]+Math.sign(y)*n]);
  }else if(len>2&&m>2)out.push(c);
  out.push(b);return out;
}
const dir=p=>{const a=p[p.length-2],b=p[p.length-1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l];};
function add(x,y,next){pts.push(...route(pts[pts.length-1],dir(pts),[x,y],next));if(pts.length>26)pts.splice(0,pts.length-26);}
const follow=()=>queue[1]&&[queue[1].x,queue[1].y];
function strike(l){
  if(l.on)return;l.on=1;add(l.x,l.y,follow());
  const n=L.filter(q=>q.on).length;
  if(n>=Math.min(7,L.length)&&!fullTo){fullTo=1;queue=[];L.forEach(q=>q.on=1);hero.classList.add('lit');btn.textContent='Switch it off';hint.textContent='Every light on';}
  else if(touched)hint.textContent=n===1?'1 light on. Keep going':n+' lights on. Keep going';
}
function reset(){fullTo=0;hero.classList.remove('lit');L.forEach(l=>l.on=0);const y=L[0]?Math.min(H*.3,L[0].y+70):80;pts=[[-40,y],[W<821?20:60,y]];head=null;aim=null;queue=[];btn.textContent='Light the whole room';hint.textContent='Run the conduit to a light';wake();}
function near(x,y,r){let b=null,m=r;for(const l of L)if(!l.on){const q=Math.hypot(l.x-x,l.y-y);if(q<m){m=q;b=l;}}return b;}
function auto(n){const o=[],left=L.filter(l=>!l.on);let p=pts[pts.length-1],v=dir(pts);while(left.length&&o.length<n){const c=l=>Math.hypot(l.x-p[0],l.y-p[1])/l.s**.4*(turn(v,unit(p,[l.x,l.y]))>1.9?2.6:1);left.sort((a,b)=>c(a)-c(b));const l=left.shift();o.push(l);v=unit(p,[l.x,l.y]);p=[l.x,l.y];}queue=o;}
function pipe(c){
  const g=new Path2D();c.forEach(s=>g.addPath(new Path2D(s)));const w=GAP;
  S.lineJoin='round';S.lineCap='butt';
  S.save();S.translate(5,9);S.strokeStyle='rgba(0,0,0,.34)';S.lineWidth=w*1.1;S.stroke(g);S.restore();
  S.strokeStyle='#15191d';S.lineWidth=w*.92;S.stroke(g);
  S.strokeStyle='#8b959d';S.lineWidth=w*.7;S.stroke(g);
  S.save();S.translate(-w*.09,-w*.12);S.strokeStyle='#c9d0d5';S.lineWidth=w*.36;S.stroke(g);S.strokeStyle='#fff';S.lineWidth=w*.14;S.stroke(g);S.restore();
}
function straps(P){
  for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<R*3.2)continue;
    S.save();S.translate((a[0]+b[0])/2,(a[1]+b[1])/2);S.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));const h=GAP*N+16;
    S.fillStyle='rgba(0,0,0,.35)';S.fillRect(-2,-h/2+6,14,h);const q=S.createLinearGradient(-6,0,6,0);q.addColorStop(0,'#e6eaed');q.addColorStop(1,'#87919a');S.fillStyle=q;S.fillRect(-6,-h/2,12,h);
    S.fillStyle='#4b545c';for(const y of[-h/2+4,h/2-4]){S.beginPath();S.arc(0,y,2,0,7);S.fill();}S.restore();}
}
function frame(t){
  raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;let busy=false;
  if(queue.length){const l=queue[0];aim=[l.x,l.y];}
  const end=pts[pts.length-1];
  if(aim){
    if(!head)head=end.slice();
    const dx=aim[0]-head[0],dy=aim[1]-head[1],q=Math.hypot(dx,dy),sp=calm.matches?1e6:queue.length?Math.max(900,W*1.15):Math.max(500,q*9);
    const s=Math.min(q,sp*dt);if(q>.3){head[0]+=dx/q*s;head[1]+=dy/q*s;busy=true;}
    if(queue.length&&q<=s+.5){const l=queue[0];strike(l);queue.shift();head=null;aim=null;busy=true;}
    else if(!queue.length&&!fullTo){const l=near(head[0],head[1],W<821?38:54);if(l){strike(l);head=[l.x,l.y];busy=true;}}
  }
  for(const l of L){const g=l.on?1:0;if(l.v!==g){l.v+=(g-l.v)*Math.min(1,dt*(calm.matches?60:7));if(Math.abs(g-l.v)<.01)l.v=g;busy=true;}}
  if(full!==fullTo){full+=(fullTo-full)*Math.min(1,dt*(calm.matches?60:2.6));if(Math.abs(fullTo-full)<.004)full=fullTo;busy=true;}
  // darkness, with holes where lights are on
  const w=dk.width,h=dk.height,q=w/W;D.globalCompositeOperation='source-over';D.clearRect(0,0,w,h);
  D.fillStyle='rgba(5,8,11,'+(.9*(1-full)).toFixed(3)+')';D.fillRect(0,0,w,h);D.globalCompositeOperation='destination-out';
  for(const l of L)if(l.v){const r=Math.max(W*.42,300)*(.35+.75*l.s)*q,g=D.createRadialGradient(l.x*q,l.y*q,0,l.x*q,l.y*q,r);g.addColorStop(0,`rgba(0,0,0,${.95*l.v})`);g.addColorStop(.25,`rgba(0,0,0,${.55*l.v})`);g.addColorStop(1,'rgba(0,0,0,0)');D.fillStyle=g;D.fillRect(0,0,w,h);}
  D.globalCompositeOperation='source-over';const phone=W<821,sh=(g,a)=>{a.forEach(([p,o])=>g.addColorStop(p,`rgba(5,8,11,${o})`));D.fillStyle=g;D.fillRect(0,0,w,h);};
  if(phone)sh(D.createLinearGradient(0,h*.46,0,h),[[0,0],[.28,.74],[1,.86]]);
  else{sh(D.createRadialGradient(w*.16,h*1.02,0,w*.16,h*1.02,w*.52),[[0,.9],[.55,.76],[1,0]]);sh(D.createLinearGradient(0,h*.62,0,h),[[0,0],[.45,.62],[1,.8]]);}
  S.setTransform(k,0,0,k,0,0);S.clearRect(0,0,W,H);
  const e2=pts[pts.length-1],P=head&&Math.hypot(head[0]-e2[0],head[1]-e2[1])>6?pts.concat(route(e2,dir(pts),head.slice(),follow())):pts;
  pipe(rack(P,N,GAP,R));straps(P);
  // unlit lamps show as faint rings to aim for; lit lamps glow
  S.globalCompositeOperation='lighter';
  for(const l of L){const r=60*l.s+22;if(l.v){const g=S.createRadialGradient(l.x,l.y,0,l.x,l.y,r*1.9);g.addColorStop(0,`rgba(255,250,236,${l.v})`);g.addColorStop(.16,`rgba(255,244,220,${.85*l.v})`);g.addColorStop(.4,`rgba(255,226,180,${.2*l.v})`);g.addColorStop(1,'rgba(255,220,170,0)');S.fillStyle=g;S.beginPath();S.arc(l.x,l.y,r*1.9,0,7);S.fill();}
    if(l.v<1){S.strokeStyle=`rgba(255,255,255,${.6*(1-l.v)})`;S.lineWidth=1.5;S.beginPath();S.arc(l.x,l.y,6+9*l.s,0,7);S.stroke();}}
  S.globalCompositeOperation='source-over';
  if((busy||queue.length)&&seen)wake();
}
function wake(){if(!raf)raf=requestAnimationFrame(frame);}
const at=e=>{const r=hero.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
const free=e=>!e.target.closest('.hero-act');
hero.addEventListener('pointermove',e=>{if(!free(e)||fullTo)return;const p=at(e);if(p[1]>H*.74)return;if(p[0]<HX)p[1]=Math.min(p[1],HY);queue=[];aim=p;touched=true;wake();});
hero.addEventListener('pointerdown',e=>{if(!free(e)||fullTo||e.pointerType==='mouse')return;touched=true;const p=at(e),l=near(p[0],p[1],W*.5);if(l){queue=[l];wake();}});
hero.addEventListener('pointerleave',()=>{if(!queue.length){aim=null;head=null;wake();}});
btn.addEventListener('click',()=>{touched=true;if(fullTo)reset();else{auto(7);wake();}});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake();}).observe(hero);
addEventListener('resize',size);
const go=()=>{size();setTimeout(()=>{if(!touched&&L[0]){queue=[L[0]];wake();}},700);};
if(img.complete&&img.naturalWidth)go();else img.addEventListener('load',go,{once:true});
})();
