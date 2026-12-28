// The window. The soapy view is a second picture of the same shelves, seen through foam; the blade cuts a mask out of it. Plain 2D canvas, no graphics card needed.
(()=>{
document.addEventListener('click',e=>{if(e.target.closest('[data-still]'))e.preventDefault()});
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();document.getElementById('said').textContent='This is a preview, so nothing was sent.'});
const menu=document.getElementById('menu'),nav=document.getElementById('nav');menu.onclick=()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)};nav.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.click();menu.focus()}});
const $=s=>document.getElementById(s),hero=$('hero'),view=$('foam'),tool=$('tool'),bead=$('bead'),btn=$('wipe'),say=$('say');
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;           // clean glass from the start
const load=u=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=u});
const small=matchMedia('(max-width:700px)').matches;
const body=tool.querySelector('.body'),shade=tool.querySelector('.shade');
Promise.all([load(small?'assets/suds-m.avif':'assets/suds-d.avif'),load('assets/clumps.webp'),body.decode(),$('stock').decode()]).then(([suds,clumps])=>{
const mk=()=>document.createElement('canvas'),cx=view.getContext('2d'),mask=mk(),mx=mask.getContext('2d'),more=mk(),ex=more.getContext('2d'),bx=bead.getContext('2d');
let W,H,D,Y0,L,ST,grid,gw,gh,C=10;
const rnd=(a,b)=>a+Math.random()*(b-a);
let dirty=null,drips=[],amt=0,shown=-1,beads=[],pos=null,ang=0,aim=null,down=false,auto=null,run=0,clean=false,last=null,trav=0;
const mark=(x0,y0,x1,y1)=>{x0-=3;y0-=3;x1+=3;y1+=3;dirty=dirty?[Math.min(dirty[0],x0),Math.min(dirty[1],y0),Math.max(dirty[2],x1),Math.max(dirty[3],y1)]:[x0,y0,x1,y1]};
function clump(c,x,y,s,a=1,keep){ // one of eight loose bits of foam; never on the words
  if(keep!==true&&y-s*.30<Y0+4)return;const k=Math.random()*8|0,q=clumps.width/4;c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(Math.random()*6.28);c.drawImage(clumps,(k%4)*q,(k>>2)*q,q,q,-s/2,-s/2,s,s);c.restore();if(c===ex)mark(x-s/2,y-s/2,x+s/2,y+s/2)}
function paint(){if(!dirty)return;let [a,b,c,d]=dirty;dirty=null;a=Math.max(0,Math.floor(a));b=Math.max(0,Math.floor(b));c=Math.min(W,Math.ceil(c));d=Math.min(H,Math.ceil(d));const w=c-a,h=d-b;if(w<=0||h<=0)return;
  cx.save();cx.beginPath();cx.rect(a,b,w,h);cx.clip();cx.clearRect(a,b,w,h);
  const t=Math.max(b,ST),k=suds.width/W;if(d>t){cx.drawImage(suds,a*k,(t-ST)*k,w*k,(d-t)*k,a,t,w,d-t);
  cx.globalCompositeOperation='destination-out';cx.drawImage(mask,a*D,b*D,w*D,h*D,a,b,w,h)}
  cx.globalCompositeOperation='source-over';cx.drawImage(more,a*D,b*D,w*D,h*D,a,b,w,h);
  for(const p of beads)if(p.x+9>a&&p.x-9<c&&p.y+12>b&&p.y-12<d)drop(p);cx.restore()}
const stock=$('stock');
function drop(p){ // a clear bead: the room upside down inside it, dark rim, one glint
  const r=p.r,q=r*1.22,k=stock.naturalWidth/W,o=H-W*stock.naturalHeight/stock.naturalWidth;cx.save();cx.beginPath();cx.ellipse(p.x,p.y,r,q,0,0,6.3);cx.clip();cx.translate(p.x,p.y);cx.scale(1,-1);cx.drawImage(stock,Math.max(0,(p.x-r*3.2)*k),Math.max(0,(p.y-o-q*3.2)*k),r*6.4*k,q*6.4*k,-r,-q,2*r,2*q);
  const g=cx.createLinearGradient(0,q,0,-q);g.addColorStop(0,'rgba(3,22,28,.55)');g.addColorStop(.5,'rgba(3,22,28,.05)');g.addColorStop(1,'rgba(235,250,252,.55)');cx.fillStyle=g;cx.fillRect(-r,-q,2*r,2*q);cx.restore();
  cx.strokeStyle='rgba(4,26,33,.5)';cx.lineWidth=.8;cx.beginPath();cx.ellipse(p.x,p.y,r,q,0,0,6.3);cx.stroke();cx.fillStyle='rgba(255,255,255,.95)';cx.beginPath();cx.ellipse(p.x-r*.34,p.y-q*.42,r*.2,q*.17,-.5,0,6.3);cx.fill()}
const cell=(x,y)=>{const i=x/C|0,j=y/C|0;return i<0||j<0||i>=gw||j>=gh?0:grid[j*gw+i]};
function edge(){ // the foam picture thins out by itself; only its first few pixels are faded so no line can show
  mx.clearRect(0,0,W,H);ex.clearRect(0,0,W,H);grid.fill(1);beads=[];const g=mx.createLinearGradient(0,ST,0,ST+14);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');mx.fillStyle=g;mx.fillRect(0,0,W,ST+14);
  for(let j=0;j<gh;j++)if(j*C<Y0)grid.fill(0,j*gw,(j+1)*gw);mark(0,0,W,H)}
function size(){const r=hero.getBoundingClientRect();W=Math.round(r.width);H=Math.round(r.height);D=Math.min(devicePixelRatio||1,small?2:1.5);
  for(const c of[view,mask,more]){c.width=W*D;c.height=H*D;c.getContext('2d').setTransform(D,0,0,D,0,0)}
  Y0=Math.round(say.getBoundingClientRect().bottom-r.top)+2;ST=H-W*suds.height/suds.width;
  L=small?W*.38:Math.min(W*.172,300);const u=L/4.6; // the render: 4.6 units of blade in a 4.8 unit square, blade 1.08 units from its left edge
  const f=4.8*u;for(const i of[body,shade]){i.style.width=i.style.height=f+'px';i.style.left=-1.08*u+'px';i.style.top=-f/2+'px'}shade.style.width=shade.style.height=f*1.1+'px';shade.style.left=-(1.08*u+f*.05)+'px';shade.style.top=-f*.55+'px';
  bead.width=90*D;bead.height=(L+50)*D;bead.style.width='90px';bead.style.height=L+50+'px';bead.style.left='-22px';bead.style.top=-(L+50)/2+'px';
  gw=Math.ceil(W/C);gh=Math.ceil(H/C);grid=new Uint8Array(gw*gh);drips=[];amt=0;shown=-1;last=null;edge();paint()}
function drawBead(){if(Math.abs(amt-shown)<.05&&!(amt<.03&&shown>0))return;shown=amt;bx.setTransform(D,0,0,D,0,0);bx.clearRect(0,0,90,L+50);if(amt<.03)return;const n=14+amt*24|0;for(let i=0;i<n;i++){const v=(i+Math.random())/n,s=rnd(40,54)+amt*44*Math.sin(v*3.14)*rnd(.5,1);clump(bx,25+s*.18+rnd(0,amt*16),25+v*L,s,1,true)}}
function drip(x,y,r,len){if(drips.length<16&&beads.length<40&&y>Y0+6){const p={x,y,r,end:y+len,v:rnd(.3,1),w:rnd(0,40)};drips.push(p);beads.push(p)}}
function lift(){ // blade leaves the glass: what it carried stays behind as a ridge and starts to run
  if(!last||!pos)return;const c=Math.cos(ang),s=Math.sin(ang),n=5+amt*12|0;for(let i=0;i<n;i++){const v=rnd(-.5,.5)*L,o=rnd(4,8+amt*16);clump(ex,pos[0]+c*o-s*v,pos[1]+s*o+c*v,rnd(44,66)+amt*rnd(8,40),1)}
  for(let i=0;i<2+amt*4;i++){const v=rnd(-.45,.45)*L;drip(pos[0]+c*9-s*v,pos[1]+s*9+c*v,rnd(2,4.2),rnd(30,150))}amt=0;last=null}
function pull(){const c=Math.cos(ang),s=Math.sin(ang),h=L/2,a=[pos[0]+s*h,pos[1]-c*h],b=[pos[0]-s*h,pos[1]+c*h];if(last){const [p,q]=last,X=[a[0],b[0],p[0],q[0]],Y=[a[1],b[1],p[1],q[1]];
  for(const g of[mx,ex]){if(g===ex)g.globalCompositeOperation='destination-out';g.fillStyle=g.strokeStyle='#000';g.lineWidth=3;g.lineCap='butt';for(const t of[[p,q,b],[p,b,a],[p,q,a],[q,b,a]]){g.beginPath();g.moveTo(...t[0]);g.lineTo(...t[1]);g.lineTo(...t[2]);g.closePath();g.fill()}g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.globalCompositeOperation='source-over'}
  mark(Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y));
  let got=0;for(let v=0;v<=1;v+=C/L){const x=a[0]+(b[0]-a[0])*v,y=a[1]+(b[1]-a[1])*v,i=x/C|0,j=y/C|0;for(let f=0;f<=1;f+=.34){const xx=p[0]+(q[0]-p[0])*v,yy=p[1]+(q[1]-p[1])*v,i2=(xx+(x-xx)*f)/C|0,j2=(yy+(y-yy)*f)/C|0;if(i2>=0&&j2>=0&&i2<gw&&j2<gh&&grid[j2*gw+i2]){grid[j2*gw+i2]=0;got++}}}
  amt=Math.min(1,amt+got*C*C/(L*620));const d=Math.hypot((a[0]+b[0]-p[0]-q[0])/2,(a[1]+b[1]-p[1]-q[1])/2);amt=Math.max(0,amt-d/(got?5200:900));trav+=d;
  // wet lip and ridge at each end of the blade
  for(const [e,o,g] of[[a,p,-1],[b,q,1]]){const ux=-s*g,uy=c*g;if(cell(e[0]+ux*14,e[1]+uy*14)){const n=Math.max(1,d/9|0);for(let i=0;i<n;i++){const f=Math.random(),x=o[0]+(e[0]-o[0])*f,y=o[1]+(e[1]-o[1])*f;if(y>Y0+8){const q=rnd(1.5,7);mx.beginPath();mx.arc(x+ux*q*.3,y+uy*q*.3,q,0,6.3);mx.fill();mark(x-9,y-9,x+9,y+9)}}
    if(trav>8)for(let i=0;i<Math.max(1,d/11|0);i++){const f=Math.random(),z=rnd(38,62)+amt*rnd(4,40);clump(ex,o[0]+(e[0]-o[0])*f+ux*z*.10,o[1]+(e[1]-o[1])*f+uy*z*.10,z,1)}
    if(uy>.4&&Math.random()<d/150)drip(e[0]-c*30,e[1]+18,rnd(2.6,4.6),rnd(40,200))}}if(trav>8)trav=0}
  if(beads.length){const seg=(p,x0,y0,x1,y1)=>{const dx=x1-x0,dy=y1-y0,t=Math.max(0,Math.min(1,((p.x-x0)*dx+(p.y-y0)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p.x-x0-t*dx,p.y-y0-t*dy)};for(const p of beads)if(seg(p,a[0],a[1],b[0],b[1])<p.r+5+(last?14:0)){p.dead=1;mark(p.x-10,p.y-12,p.x+10,p.y+12)}beads=beads.filter(p=>!p.dead);drips=drips.filter(p=>!p.dead)}
  last=[a,b]}
function flow(){for(let i=drips.length;i--;){const p=drips[i];if(p.w-->0)continue;const y=p.y,x=p.x;p.y+=p.v*(1.2-.95*Math.abs(Math.sin(p.y*.045)));p.x+=Math.sin(p.y*.06+p.end)*.06;const w=p.r*(.62+.30*Math.sin(p.y*.11+p.end)+.16*Math.sin(p.y*.31));mx.lineCap='round';mx.strokeStyle='rgba(0,0,0,.16)';mx.lineWidth=w+2.6;mx.beginPath();mx.moveTo(x,y);mx.lineTo(p.x,p.y);mx.stroke();mx.strokeStyle='rgba(0,0,0,.42)';mx.lineWidth=w;mx.stroke();if(p.y>Y0+8){ex.fillStyle='rgba(238,249,252,.5)';ex.fillRect(p.x-w*.5-.7,y,.9,p.y-y+.3);if(Math.random()<.035){ex.strokeStyle='rgba(235,248,250,.75)';ex.lineWidth=.8;ex.beginPath();ex.arc(p.x+rnd(-1,1)*w,p.y-6,rnd(.9,2.2),0,6.3);ex.stroke()}}mark(p.x-10,y-12,p.x+10,p.y+12);if(p.y>p.end||p.y>H+8)drips.splice(i,1)}}
const turn=(to,k)=>{let d=(to-ang)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;ang+=d*k};
const keep=()=>{const c=Math.abs(Math.cos(ang)),n=-Math.sin(ang);pos[1]=Math.max(pos[1],Y0+4+Math.max(c*L*.5,n*L*.64))};
const place=()=>{tool.style.transform=`translate(${pos[0].toFixed(1)}px,${pos[1].toFixed(1)}px) rotate(${ang.toFixed(3)}rad)`;const c=Math.cos(ang),n=Math.sin(ang),x=L*.045,y=L*.075;shade.style.transform=`translate(${(x*c+y*n).toFixed(1)}px,${(y*c-x*n).toFixed(1)}px)`};
function frame(now){run=0;let busy=false;
  if(auto){const t=Math.min(1,(now-auto.t0)/auto.ms),e=auto.ease(t),p=auto.path(e),q=auto.path(Math.min(1,e+.012)),r=auto.path(Math.max(0,e-.012));busy=true;
    if(auto.suds)auto.suds(e);else{if(p.up){last=null;amt=0;tool.style.opacity=0}else{tool.style.opacity=1}
      const steps=pos&&!p.up?Math.max(1,Math.ceil(Math.hypot(p[0]-pos[0],p[1]-pos[1])/26)):1,p0=pos||p,a1=Math.atan2(q[1]-r[1],q[0]-r[0]);if(p.up){pos=[p[0],p[1]];ang=a1}else for(let i=1;i<=steps;i++){pos=[p0[0]+(p[0]-p0[0])*i/steps,p0[1]+(p[1]-p0[1])*i/steps];turn(a1,.5);keep();pull()}place();drawBead()}
    if(t>=1){const f=auto.end;auto=null;f&&f()}}
  else if(aim&&pos){const dx=aim[0]-pos[0],dy=aim[1]-pos[1],d=Math.hypot(dx,dy);if(d>.7){busy=true;const m=Math.min(d,Math.max(d*.34,1)),n=Math.max(1,Math.ceil(m/22)),to=Math.atan2(dy,dx);for(let i=0;i<n;i++){pos[0]+=dx/d*m/n;pos[1]+=dy/d*m/n;if(d>3)turn(to,Math.min(.3,.05+m*.02));keep();if(down)pull()}place();drawBead()}}
  if(drips.length){flow();busy=true}paint();if(busy)go()}
const go=()=>{if(!run)run=requestAnimationFrame(frame)};
const io=v=>v<.5?4*v*v*v:1-(-2*v+2)**3/2,soft=v=>v<.5?2*v*v:1-(-2*v+2)**2/2;
function lanes(top){const n=Math.max(1,Math.ceil((H-top)/(L*.84))),step=(H-top-L*.8)/Math.max(1,n-1),lane=e=>{let k=Math.min(n-1,Math.floor(e*n)),f=e*n-k;const o=L*.62;f=Math.min(1,f/.90);const g=soft(f),x=k%2?W+o-g*(W+2*o):-o+g*(W+2*o),p=[x,top+L*.42+k*step+Math.sin(g*3.14+k)*L*.05];p.up=x<-o*.72||x>W+o*.72;return p};return{n,lane}}
function wipeAll(){aim=null;last=null;pos=null;tool.hidden=false;const {n,lane}=lanes(Y0);auto={t0:performance.now(),ms:n*820,ease:v=>v,path:lane,end(){last=null;tool.style.opacity=0;pos=null;clean=true;btn.textContent='Suds it up again';auto={t0:performance.now(),ms:700,ease:v=>v,path:()=>[0,0],suds(){ex.globalCompositeOperation='destination-out';ex.fillStyle='rgba(0,0,0,.12)';ex.fillRect(0,0,W,H);ex.globalCompositeOperation='source-over';mark(0,0,W,H)},end(){ex.clearRect(0,0,W,H);drips=[];beads=[];mark(0,0,W,H);go()}};go()}};go()}
function sudsUp(){aim=null;pos=null;last=null;tool.style.opacity=0;drips=[];beads=[];const {n,lane}=lanes(Y0+10);let was=0;auto={t0:performance.now(),ms:n*420,ease:v=>v,path:lane,suds(e){for(let v=was;v<e;v+=.006/n*3){const p=lane(v);for(let i=0;i<7;i++){const s=rnd(.35,.8)*L,x=p[0]+rnd(-.3,.3)*L,y=Math.max(Y0+s*.45,p[1]+rnd(-.55,.55)*L);mx.globalCompositeOperation='destination-out';clump(mx,x,y,s,1,true);mx.globalCompositeOperation='source-over';mark(x-s/2,y-s/2,x+s/2,y+s/2)}}was=e;ex.globalCompositeOperation='destination-out';ex.fillStyle='rgba(0,0,0,.08)';ex.fillRect(0,Y0+44,W,H);ex.globalCompositeOperation='source-over';mark(0,Y0,W,H)},end(){edge();clean=false;btn.textContent='Wipe the glass';go()}};go()}
btn.hidden=false;btn.onclick=()=>{if(!auto)clean?sudsUp():wipeAll()};
function first(){tool.hidden=false;pos=null;const y=Y0+L*.5,x1=small?W*.60:W*.585;auto={t0:performance.now()+350,ms:small?1700:2100,ease:v=>io(Math.max(0,v)),path:e=>[-L*.6+(x1+L*.6)*Math.min(1,e*1.0),y+Math.sin(e*4.2)*L*.05+Math.max(0,e-.72)**2*L*3.2],end(){last=null;hero.classList.add('live')}};go()}
const at=e=>{const r=hero.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const inside=p=>p[1]>Y0-6;
hero.addEventListener('pointermove',e=>{if(auto||e.target.closest('a,button'))return;if(e.pointerType!=='mouse'&&!down)return;const p=at(e);if(!inside(p)){if(down&&e.pointerType==='mouse'){down=false;lift();tool.style.opacity=0;aim=null}return}
  if(!down){down=true;last=null;tool.hidden=false;if(!pos||tool.style.opacity==='0')pos=[...p];tool.style.opacity=1}aim=[p[0],Math.max(p[1],Y0+L*.5)];if(clean){clean=false}go()});
hero.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||auto||e.target.closest('a,button'))return;const p=at(e);if(!inside(p))return;down=true;last=null;pos=[...p];keep();aim=[...pos];tool.hidden=false;tool.style.opacity=1;place();go()});
const off=()=>{if(!down)return;down=false;lift();aim=null;go()};
hero.addEventListener('pointerleave',()=>{off();tool.style.opacity=0});addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')off()});addEventListener('pointercancel',off);
let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth===w0)return;w0=innerWidth;auto=null;pos=null;tool.style.opacity=0;size();hero.classList.add('live')});
document.fonts.ready.then(()=>{size();first()});
window.__glass={get s(){return{Y0,L,W,H,amt,drips:drips.length,auto:!!auto,clean,left:grid.reduce((a,b)=>a+b,0)/grid.length,pos}}};
}).catch(()=>{});
})();
