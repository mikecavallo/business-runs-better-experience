(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=(s=>()=>{s=s*16807%2147483647;return s/2147483647})(4127);
const TONE={k:['#1a0f0b','#59382a','#8a5c43'],b:['#43100f','#8a2a25','#c4564a'],c:['#3a2010','#8b5426','#c98a45']};
// One loc along a smoothed run of points: dark body, then slanted twist marks.
function smooth(P){const o=[],n=P.length;for(let i=0;i<n-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n-1,i+2)],L=Math.hypot(c.x-b.x,c.y-b.y),m=Math.max(2,Math.ceil(L/14));
  for(let j=0;j<m;j++){const t=j/m,u=t*t,v=u*t;o.push([.5*(2*b.x+(c.x-a.x)*t+(2*a.x-5*b.x+4*c.x-d.x)*u+(3*b.x-a.x-3*c.x+d.x)*v),.5*(2*b.y+(c.y-a.y)*t+(2*a.y-5*b.y+4*c.y-d.y)*u+(3*b.y-a.y-3*c.y+d.y)*v)])}}
  const e=P[n-1];o.push([e.x,e.y]);return o}
function loc(x,P,w,tone,ph=0,shade){
  const S=smooth(P),[a,b,c]=TONE[tone];
  x.lineCap='round';x.lineJoin='round';
  x.beginPath();S.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));
  if(shade){x.strokeStyle='rgba(60,8,0,.35)';x.lineWidth=w+5;x.stroke()}
  x.strokeStyle=a;x.lineWidth=w;x.stroke();
  const st=w*.62,A=new Path2D(),B=new Path2D();let d=ph*st,k=0;
  for(let i=1;i<S.length;i++){const p=S[i-1],q=S[i],L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(!L)continue;const tx=(q[0]-p[0])/L,ty=(q[1]-p[1])/L;
    while(d<L){const X=p[0]+tx*d,Y=p[1]+ty*d,h=w*.4,s=w*.3,nx=-ty,ny=tx;
      const g=k%3?A:B;g.moveTo(X+nx*h-tx*s,Y+ny*h-ty*s);g.quadraticCurveTo(X+nx*h*.1+tx*s*.5,Y+ny*h*.1+ty*s*.5,X-nx*h+tx*s,Y-ny*h+ty*s);d+=st;k++}
    d-=L}
  x.lineWidth=w*.15;x.strokeStyle=b;x.stroke(A);x.strokeStyle=c;x.stroke(B);
}
function cuff(x,p,q,w,col){const a=Math.atan2(q.y-p.y,q.x-p.x);x.save();x.translate((p.x+q.x)/2,(p.y+q.y)/2);x.rotate(a);x.fillStyle=col;x.beginPath();x.roundRect(-w*.6,-w*.64,w*1.2,w*1.28,3);x.fill();x.fillStyle='rgba(255,255,255,.55)';x.fillRect(-w*.6,-w*.3,w*1.2,w*.2);x.fillStyle='rgba(60,20,0,.35)';x.fillRect(-w*.6,w*.3,w*1.2,w*.3);x.restore()}

// Hero: a curtain of locs on springs
const hero=$('#hero'),cv=$('#locs'),x=cv.getContext('2d'),tb=$('#tie'),N=17;
let W,H,w,R=[],T=[],tie=[0,0],goal=[0,0],raf=0,calm=0,ptr=null;
function build(){
  const W0=W;W=hero.clientWidth;H=hero.clientHeight;if(!W||!H)return;
  const d=Math.min(devicePixelRatio||1,W>900?1.5:2);cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
  w=W<600?17:W<1100?21:25;const gap=w*.94,n=Math.ceil(W/gap/2)*2;
  T=[{x:W*(W<600?.02:.085),y:H*.27},{x:W*(W<600?.98:.915),y:H*.27}];
  R=[];for(let i=0;i<n;i++){const s=i<n/2?0:1,rx=(i+.5)*W/n,t=T[s],u=s?(n-1-i)/(n/2-1):i/(n/2-1); // u: 0 at the edge, 1 at the centre
    const sp=W<600?21:62,ox=(u-.5)*2*sp*(s?-1:1),dist=Math.hypot(t.x+ox-rx,t.y+8),hang=H*(.5+.18*rnd()),len=Math.max(dist*1.015+hang,H*.98+rnd()*40),seg=len/(N-1);
    const r=rnd(),P=[];for(let k=0;k<N;k++)P.push({x:rx,y:-8+k*seg,px:rx,py:-8+k*seg});
    R.push({s,rx,ox,seg,P,k:Math.min(N-3,dist*1.015/seg),tone:r<.1?'b':r<.2?'c':'k',ph:rnd(),z:rnd(),cf:rnd()<.26?N-4-Math.floor(rnd()*3):0,cc:rnd()<.6?'#ffc61a':'#f0e0c0'})}
  R.sort((a,b)=>a.z-b.z);
}
function sim(){
  let mv=0;
  for(const s of[0,1])tie[s]+=Math.sign(goal[s]-tie[s])*Math.min(Math.abs(goal[s]-tie[s]),.022);
  for(const r of R){const P=r.P,t=tie[r.s],tx=T[r.s].x+r.ox,ty=T[r.s].y+Math.abs(r.ox)*.12,e=t*t*(3-2*t);
    for(let k=1;k<N;k++){const p=P[k],vx=(p.x-p.px)*.972,vy=(p.y-p.py)*.972;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+.62;
      if(ptr){const dx=p.x-ptr.x,dy=p.y-ptr.y,D=Math.hypot(dx,dy),q=ptr.r;if(D<q){const f=(q-D)/q;p.x+=(D?dx/D:1)*f*9+ptr.vx*f*.45;p.y+=ptr.vy*f*.16}}}
    for(let it=0;it<7;it++){
      P[0].x=r.rx;P[0].y=-8;
      if(e>0){const k=Math.floor(r.k),f=r.k-k,a=P[k],b=P[k+1],cx=a.x+(b.x-a.x)*f,cy=a.y+(b.y-a.y)*f,g=e<1?e*.16:.85;const dx=(tx-cx)*g,dy=(ty-cy)*g;a.x+=dx;a.y+=dy;b.x+=dx;b.y+=dy}
      for(let k=1;k<N;k++){const a=P[k-1],b=P[k],dx=b.x-a.x,dy=b.y-a.y,D=Math.hypot(dx,dy)||1,m=(D-r.seg)/D,i=k===1?0:.5;a.x+=dx*m*i;a.y+=dy*m*i;b.x-=dx*m*(1-i);b.y-=dy*m*(1-i)}
    }
    for(let k=2;k<N;k+=2)mv=Math.max(mv,Math.abs(P[k].x-P[k].px)+Math.abs(P[k].y-P[k].py));
  }
  return mv;
}
function wrap(s){
  const t=tie[s];if(t<.55)return;const o=Math.min(1,(t-.55)/.45),big=W>=600,hw=(big?84:42)*(1.5-.5*o),hh=big?34:25;
  x.save();x.globalAlpha=o;x.translate(T[s].x,T[s].y);x.rotate(s?-.16:.16);x.beginPath();x.moveTo(-hw,-hh*.8);x.quadraticCurveTo(0,-hh*1.35,hw,-hh*.8);x.quadraticCurveTo(hw+9,0,hw,hh*.8);x.quadraticCurveTo(0,hh*1.35,-hw,hh*.8);x.quadraticCurveTo(-hw-9,0,-hw,-hh*.8);x.closePath();
  x.fillStyle='#120a08';x.fill();x.clip();
  [['#d02f16',-.62],['#ffc61a',-.16],['#16894a',.3]].forEach(([c,y])=>{x.beginPath();x.moveTo(-hw-12,hh*y);x.quadraticCurveTo(0,hh*(y-.34),hw+12,hh*y);x.lineTo(hw+12,hh*(y+.34));x.quadraticCurveTo(0,hh*y,-hw-12,hh*(y+.34));x.fillStyle=c;x.fill()});
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2;for(const f of[-.66,-.3,.12,.5,.8]){x.beginPath();x.moveTo(hw*f,-hh*1.3);x.quadraticCurveTo(hw*(f+.1),0,hw*(f-.05),hh*1.3);x.stroke()}
  x.restore();
}
function draw(){
  x.clearRect(0,0,W,H);
  for(const r of R){loc(x,r.P,w,r.tone,r.ph,true);if(r.cf)cuff(x,r.P[r.cf],r.P[r.cf+1],w,r.cc)}
  wrap(0);wrap(1);
}
let last=0,acc=0;
function tick(n){
  raf=0;const dt=Math.min(50,n-(last||n-16));last=n;acc+=dt;let mv=1,c=0;
  while(acc>=16.6&&c<3){mv=sim();acc-=16.6;c++}
  if(c)draw();if(c===3)acc=0;
  if(ptr){ptr.vx*=.7;ptr.vy*=.7}
  calm=mv<.12&&!ptr&&tie[0]===goal[0]&&tie[1]===goal[1]?calm+1:0;
  if(calm<20&&seen)raf=requestAnimationFrame(tick);else last=0;
}
let seen=true;const wake=()=>{calm=0;if(!raf&&seen){last=0;raf=requestAnimationFrame(tick)}};
function settle(){for(let i=0;i<420;i++)sim();draw()}
function set(a,b){goal=[a,b];tb.textContent=a||b?'Let them down':'Tie them back';if(still){tie=[a,b];settle()}else wake()}
tb.onclick=()=>goal[0]||goal[1]?set(0,0):set(1,1);
const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
hero.addEventListener('pointermove',e=>{if(still||e.target.closest('.btn')){ptr=null;return}const[a,b]=at(e);ptr={x:a,y:b,r:W<600?58:84,vx:ptr?Math.max(-40,Math.min(40,a-ptr.x)):0,vy:ptr?Math.max(-40,Math.min(40,b-ptr.y)):0};wake()});
for(const t of['pointerleave','pointercancel'])hero.addEventListener(t,()=>{ptr=null});
hero.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')ptr=null});
hero.addEventListener('click',e=>{if(e.target.closest('.btn'))return;const[a,b]=at(e);for(const s of[0,1])if(goal[s]&&Math.abs(a-T[s].x)<100&&Math.abs(b-T[s].y)<50){const g=goal.slice();g[s]=0;set(...g);return}});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake()}).observe(hero);
build();draw();
if(still){set(1,1)}else setTimeout(()=>set(1,1),450);
let rw=innerWidth,rt;
new ResizeObserver(()=>{if(hero.clientWidth===W&&Math.abs(hero.clientHeight-H)<2)return;clearTimeout(rt);rt=setTimeout(()=>{build();tie=goal.slice();settle()},80)}).observe(hero);

// Pull a loc to your length
const LEN=[[2,6],[8,12],[14,18],[20,24],[26,30],[32,36],[38,42],[44,48]],rg=$('#range'),tape=$('#tape'),c1=$('#one'),y=c1.getContext('2d'),res=$('#res');
LEN.forEach(l=>{const li=document.createElement('li');li.textContent=l[1];tape.append(li)});
let cur=0,v=0,r1=0,cw,sway=0;
function size1(){cw=c1.clientWidth;const d=Math.min(devicePixelRatio||1,2);c1.width=cw*d;c1.height=120*d;y.setTransform(d,0,0,d,0,0);paint()}
function paint(){
  y.clearRect(0,0,cw,120);const L=Math.max(30,cur*cw),n=12,P=[],q=cw<600?26:38;
  for(let i=0;i<=n;i++){const t=i/n;P.push({x:q/2+t*(L-q),y:62+Math.sin(t*9+1)*7*t+Math.sin(t*3.1)*sway*34})}
  loc(y,P,q,'k',0);cuff(y,P[n-1],P[n],q,'#d02f16');
}
function anim(){const g=(+rg.value+1)/LEN.length;v+=(g-cur)*.16;v*=.68;cur+=v;sway+=(Math.max(-1,Math.min(1,v*14))-sway)*.18;
  if(Math.abs(g-cur)<.0006&&Math.abs(v)<.0006&&Math.abs(sway)<.01){cur=g;sway=0;r1=0;paint();return}paint();r1=requestAnimationFrame(anim)}
function pick(){const i=+rg.value,l=LEN[i];[...tape.children].forEach((e,j)=>e.classList.toggle('in',j===i));res.textContent=`${l[0]} to ${l[1]} inch retwist and shampoo`;rg.setAttribute('aria-valuetext',`${l[0]} to ${l[1]} inches`);
  if(still){cur=(i+1)/LEN.length;paint()}else if(!r1)r1=requestAnimationFrame(anim)}
rg.oninput=pick;size1();pick();new ResizeObserver(()=>{if(c1.clientWidth!==cw)size1()}).observe(c1);

const menu=$('.menu'),mn=$('#mnav');
menu.onclick=()=>{mn.hidden=!mn.hidden;menu.setAttribute('aria-expanded',!mn.hidden)};
mn.onclick=()=>{mn.hidden=true;menu.setAttribute('aria-expanded',false)};
$('#form').onsubmit=e=>{e.preventDefault();$('#fnote').textContent='This is a design preview. Please contact Tip White Locs at (919) 757-9232.'};
})();
