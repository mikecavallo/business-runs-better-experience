const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nav=$('#nav'),mb=$('.menu');mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=e=>{if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded',false)}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){mb.click();mb.focus()}});

/* pool */
const hero=$('.hero'),pool=$('#pool'),cv=$('#top-c'),cx=cv.getContext('2d'),frog=$('#frog'),left=$('#left'),auto=$('#auto');
let W,H,PH,dpr,hand,small,R,LS;const leaves=[],rings=[];let caught=0,done=false,ball=null,run=false,target=null,last=0,vis=true,intro=[],ready=false;
const net={x:0,y:0,tx:0,ty:0,vx:0,vy:0},rim=[[692,160],[745,75],[850,18],[960,18],[1085,75],[1147,165],[1085,290],[985,350],[812,350],[690,250]];
const atlas=new Image();atlas.onload=()=>{ready=true;draw()};atlas.src='assets/leaves.webp';
function size(){const w=hero.clientWidth,h=hero.clientHeight,ph=pool.clientHeight,sx=W?w/W:1,sy=PH?ph/PH:1;W=w;H=h;PH=ph;small=W<=860;
 dpr=Math.min(devicePixelRatio||1,small?2:1.5);cv.width=W*dpr;cv.height=H*dpr;
 if(small)frog.style.top=(PH-frog.clientWidth*600/830+3)+'px';else frog.style.top='';
 const a=frog.getBoundingClientRect(),b=hero.getBoundingClientRect();hand={x:a.left-b.left+a.width*.142,y:a.top-b.top+a.width*.482};
 R=small?46:Math.max(62,Math.min(84,W*.054));LS=small?58:Math.max(76,Math.min(104,W*.066));
 for(const l of leaves){l.x*=sx;l.y*=sy}net.x*=sx;net.y*=sy;net.tx*=sx;net.ty*=sy;if(ball){ball.x=Math.min(W-60,ball.x*sx);ball.y=Math.min(PH-60,ball.y*sy)}video();draw()}
let vsrc='';function video(){if(still)return;const s='assets/pool-'+(matchMedia('(max-aspect-ratio:1/1) and (max-height:740px), (max-aspect-ratio:1/1) and (min-width:600px)').matches?'square':matchMedia('(max-aspect-ratio:1/1)').matches?'tall':'wide')+'.mp4';if(s===vsrc)return;vsrc=s;const o=pool.querySelector('video');if(o)o.remove();
 const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('aria-hidden','true');v.src=s;v.style.opacity=0;v.oncanplay=()=>{v.style.opacity=1};pool.append(v);v.play().catch(()=>{})}
function rnd(a,b){return a+Math.random()*(b-a)}
function scatter(){leaves.length=0;caught=0;done=false;ball=null;const n=small?20:34;for(let i=0;i<n;i++){let x,y,t=0;do{x=rnd(.04,.96)*W;y=rnd(.07,.93)*PH;t++}while(t<60&&(leaves.some(l=>Math.hypot(l.x-x,l.y-y)<LS*.8)||(x<frog.clientWidth*.95&&y>PH-frog.clientWidth*.55)));
 leaves.push({x,y,k:i%8,a:rnd(0,6.28),s:rnd(.78,1.12),vx:0,vy:0,va:0,p:rnd(0,6.28),in:false,h:still?0:1})}count()}
function count(){const n=leaves.length-caught;if(!n&&leaves.length){left.textContent='All clear. Have a swimming day!';auto.textContent='Drop the leaves back in'}else{left.textContent=caught?n+(n===1?' leaf left':' leaves left'):'Skim the leaves with the net.';auto.textContent='Let the frog do it'}}
/* beach ball: a small real sphere, so it rolls */
const bs=96,bc=document.createElement('canvas');bc.width=bc.height=bs;const bx=bc.getContext('2d'),bi=bx.createImageData(bs,bs),cols=[[250,250,248],[222,54,48],[250,250,248],[246,190,40],[250,250,248],[40,128,200],[250,250,248],[70,170,80]];
let M=[1,0,0,0,.6,-.8,0,.8,.6];
function roll(ax,ay,an){const c=Math.cos(an),s=Math.sin(an),t=1-c,Q=[t*ax*ax+c,t*ax*ay,s*ay,t*ax*ay,t*ay*ay+c,-s*ax,-s*ay,s*ax,c],N=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)N.push(Q[i*3]*M[j]+Q[i*3+1]*M[3+j]+Q[i*3+2]*M[6+j]);M=N}
function paintBall(){const d=bi.data,r=bs/2;let p=0;for(let j=0;j<bs;j++)for(let i=0;i<bs;i++,p+=4){const x=(i+.5-r)/(r-1),y=(j+.5-r)/(r-1),q=x*x+y*y;if(q>1.04){d[p+3]=0;continue}const z=Math.sqrt(Math.max(0,1-q)),u=M[0]*x+M[3]*y+M[6]*z,v=M[1]*x+M[4]*y+M[7]*z,w=M[2]*x+M[5]*y+M[8]*z;
 let c=Math.abs(w)>.955?cols[0]:cols[Math.floor((Math.atan2(v,u)/6.2832+.5)*8)%8];const l=.62+.5*Math.max(0,-.45*x-.55*y+.7*z),g=Math.pow(Math.max(0,-.38*x-.5*y+.78*z),40)*110;d[p]=c[0]*l+g;d[p+1]=c[1]*l+g;d[p+2]=c[2]*l+g;d[p+3]=255*Math.min(1,(1.04-q)*r*.5)}bx.putImageData(bi,0,0)}
function ring(x,y,r,a){if(!still)rings.push({x,y,r,a})}
function angle(){return Math.atan2(net.y-hand.y,net.x-hand.x)}
function step(t,dt){
 if(run){if(ball){run=false}else{let b=null,bd=1e9;for(const l of leaves)if(!l.in){const d=Math.hypot(l.x-net.x,l.y-net.y);if(d<bd){bd=d;b=l}}if(b){net.tx=b.x;net.ty=b.y}}}
 else if(intro.length){const p=intro[0];net.tx=p[0]*W;net.ty=p[1]*PH;if(Math.hypot(net.tx-net.x,net.ty-net.y)<14)intro.shift()}
 net.tx=Math.max(R*.8,Math.min(W-R*.8,net.tx));net.ty=Math.max(R*.8,Math.min(PH-R*.55,net.ty));
 const ox=net.x,oy=net.y,k=1-Math.exp(-dt*(run||intro.length?4.2:13)),mx=(run||intro.length?1500:5000)*dt;let dx=(net.tx-net.x)*k,dy=(net.ty-net.y)*k,m=Math.hypot(dx,dy);if(m>mx){dx*=mx/m;dy*=mx/m}net.x+=dx;net.y+=dy;net.vx=(net.x-ox)/dt;net.vy=(net.y-oy)/dt;
 const sp=Math.hypot(net.vx,net.vy);net.acc=(net.acc||0)+sp*dt;if(net.acc>58){net.acc=0;ring(net.x,net.y,R*.8,Math.min(.5,sp/1400))}
 const th=angle();
 for(const l of leaves){if(l.in)continue;l.h=Math.max(0,l.h-dt*1.1);const d=Math.hypot(l.x-net.x,l.y-net.y);
  if(d<R*.92&&l.h<.3){l.in=true;const c=Math.cos(-th),s=Math.sin(-th),q=Math.sqrt((caught%17)/17)*R*.62,g=caught*2.4;l.nx=(l.x-net.x)*c-(l.y-net.y)*s;l.ny=(l.x-net.x)*s+(l.y-net.y)*c;l.gx=Math.cos(g)*q;l.gy=Math.sin(g)*q;l.a-=th;caught++;count();
   if(caught===leaves.length){done=true;run=false;ball={x:W*.55,y:PH*.4,vx:-40,vy:30,z:still?0:1};for(let i=1;i<4;i++)setTimeout(()=>ring(ball?ball.x:0,ball?ball.y:0,20*i,.8),620+i*70)}continue}
  if(d<R*2.4){const f=(1-d/(R*2.4))*dt*1.5;l.vx+=net.vx*f;l.vy+=net.vy*f;l.va+=(net.vx-net.vy)*f*.004}
  l.vx+=Math.sin(t*.5+l.p)*4*dt;l.vy+=Math.cos(t*.43+l.p*1.7)*4*dt;l.vx*=Math.exp(-dt*1.3);l.vy*=Math.exp(-dt*1.3);l.va*=Math.exp(-dt*1.2);l.x+=l.vx*dt;l.y+=l.vy*dt;l.a+=(l.va+Math.sin(t*.3+l.p)*.05)*dt;
  const e=LS*.32;if(l.x<e){l.x=e;l.vx=Math.abs(l.vx)*.4}if(l.x>W-e){l.x=W-e;l.vx=-Math.abs(l.vx)*.4}if(l.y<e){l.y=e;l.vy=Math.abs(l.vy)*.4}if(l.y>PH-e){l.y=PH-e;l.vy=-Math.abs(l.vy)*.4}}
 for(const l of leaves)if(l.in){const q=1-Math.exp(-dt*5);l.nx+=(l.gx-l.nx)*q;l.ny+=(l.gy-l.ny)*q}
 if(ball){const b=ball,r=small?40:62;b.r=r;b.z=Math.max(0,b.z-dt*1.5);if(!b.z){const dx=b.x-net.x,dy=b.y-net.y,d=Math.hypot(dx,dy)||1,mn=r+R*.8;if(d<mn){b.x+=dx/d*(mn-d);b.y+=dy/d*(mn-d);const v=Math.max(0,(net.vx-b.vx)*dx/d+(net.vy-b.vy)*dy/d);b.vx+=dx/d*v*1.15;b.vy+=dy/d*v*1.15;if(v>60)ring(b.x,b.y,r,.6)}
  const s=Math.hypot(b.vx,b.vy);if(s>1100){b.vx*=1100/s;b.vy*=1100/s}b.vx+=Math.sin(t*.6)*5*dt;b.vy+=Math.cos(t*.5)*5*dt;b.vx*=Math.exp(-dt*.8);b.vy*=Math.exp(-dt*.8);b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<r){b.x=r;b.vx=Math.abs(b.vx)*.75}if(b.x>W-r){b.x=W-r;b.vx=-Math.abs(b.vx)*.75}if(b.y<r){b.y=r;b.vy=Math.abs(b.vy)*.75}if(b.y>PH-r){b.y=PH-r;b.vy=-Math.abs(b.vy)*.75}if(s>4)roll(-b.vy/s,b.vx/s,s*dt/r)}}
 for(let i=rings.length;i--;){const q=rings[i];q.r+=dt*95;q.a-=dt*.62;if(q.a<=0)rings.splice(i,1)}
}
function leaf(l,x,y,a,s,sh){const z=LS*l.s*s;if(sh){cx.save();cx.globalAlpha=.42*(1-l.h);cx.translate(x+LS*.2,y+LS*.34);cx.rotate(a);cx.drawImage(atlas,l.k*160,160,160,160,-z/2,-z/2,z,z);cx.restore()}else{cx.save();cx.globalAlpha=1-l.h*.9;cx.translate(x,y-l.h*60);cx.rotate(a+l.h*2);const q=z*(1+l.h*.5);cx.drawImage(atlas,l.k*160,0,160,160,-q/2,-q/2,q,q);cx.restore()}}
function path(){const n=rim.length;cx.beginPath();for(let i=0;i<=n;i++){const a=rim[i%n],b=rim[(i+1)%n],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;i?cx.quadraticCurveTo(a[0],a[1],mx,my):cx.moveTo(mx,my)}cx.closePath()}
function draw(){if(!W)return;cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
 for(const q of rings){cx.lineWidth=5;cx.strokeStyle='rgba(6,80,120,'+q.a*.22+')';cx.beginPath();cx.arc(q.x+2,q.y+5,q.r,0,7);cx.stroke();cx.lineWidth=2.5;cx.strokeStyle='rgba(255,255,255,'+q.a*.8+')';cx.beginPath();cx.arc(q.x,q.y,q.r,0,7);cx.stroke()}
 const th=angle(),s=R/205,c=Math.cos(th),n=Math.sin(th);
 if(ready){for(const l of leaves)if(!l.in)leaf(l,l.x,l.y,l.a,1,true);for(const l of leaves)if(!l.in)leaf(l,l.x,l.y,l.a,1,false)}
 if(ball){const b=ball,r=b.r||60;cx.fillStyle='rgba(4,52,84,.3)';cx.beginPath();cx.ellipse(b.x+r*.45,b.y+r*.7,r*.95,r*.9,0,0,7);cx.fill();if(b.z<1||still){paintBall();const q=r*(1+b.z*.9);cx.globalAlpha=1-b.z*.6;cx.drawImage(bc,b.x-q,b.y-q-b.z*b.z*260,q*2,q*2);cx.globalAlpha=1}}
 /* pole: from behind the hand to the neck of the net */
 const nx=net.x-c*R*.98,ny=net.y-n*R*.98,pw=small?7:11,bx0=hand.x-c*(small?60:120),by0=hand.y-n*(small?60:120);
 cx.lineCap='round';cx.strokeStyle='rgba(4,52,84,.22)';cx.lineWidth=pw;cx.beginPath();cx.moveTo(hand.x+c*60+12,hand.y+n*60+26);cx.lineTo(nx+14,ny+30);cx.stroke();
 cx.lineCap='butt';const seg=(x0,y0,x1,y1,w)=>{cx.strokeStyle='#1c2a1a';cx.lineWidth=w+4;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=w;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke()};
 seg(bx0,by0,nx,ny,pw);seg(nx-c*34,ny-n*34,nx+c*3,ny+n*3,pw+3);
 cx.save();cx.translate(net.x,net.y);cx.rotate(th+.803);cx.scale(s,s);cx.translate(-918,-184);path();const g=cx.createLinearGradient(700,300,1130,120);g.addColorStop(0,'rgba(150,212,234,.62)');g.addColorStop(1,'rgba(240,250,255,.42)');cx.fillStyle=g;cx.fill();cx.restore();
 if(ready)for(const l of leaves)if(l.in)leaf(l,net.x+l.nx*c-l.ny*n,net.y+l.nx*n+l.ny*c,l.a+th,.8,false);
 cx.save();cx.translate(net.x,net.y);cx.rotate(th+.803);cx.scale(s,s);cx.translate(-918,-184);path();cx.save();cx.clip();cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=3;cx.beginPath();for(let i=680;i<1160;i+=30){cx.moveTo(i,0);cx.lineTo(i,360)}for(let j=10;j<360;j+=30){cx.moveTo(680,j);cx.lineTo(1160,j)}cx.stroke();cx.restore();path();cx.strokeStyle='#1c2a1a';cx.lineWidth=17;cx.lineJoin='round';cx.stroke();cx.restore();
 const L=ball&&!ball.z?ball:net,e=[Math.atan2(L.y-(hand.y-frog.clientWidth*.3),L.x-(hand.x+frog.clientWidth*.3))];$('#fr-pup').setAttribute('transform','translate('+(Math.cos(e[0])*17).toFixed(1)+' '+(Math.sin(e[0])*15).toFixed(1)+')')}
function tick(t){requestAnimationFrame(tick);if(!vis||document.hidden){last=t;return}const dt=Math.min(.05,(t-last)/1000||.016);last=t;step(t/1000,dt);draw()}
new IntersectionObserver(e=>{vis=e[0].isIntersecting;const v=pool.querySelector('video');if(v)vis?v.play().catch(()=>{}):v.pause()}).observe(hero);
function to(e){const b=hero.getBoundingClientRect(),y=e.clientY-b.top;if(y>PH+6||e.target.closest('.deck'))return;intro=[];run=false;net.tx=e.clientX-b.left;net.ty=y}
hero.addEventListener('pointermove',to);hero.addEventListener('pointerdown',to);
auto.onclick=()=>{intro=[];if(leaves.length&&caught===leaves.length){scatter();return}if(still){for(const l of leaves)if(!l.in){l.in=true;const q=Math.sqrt((caught%17)/17)*R*.62,g=caught*2.4;l.nx=l.gx=Math.cos(g)*q;l.ny=l.gy=Math.sin(g)*q;caught++}count();draw();return}run=true};
hero.addEventListener('dragstart',e=>e.preventDefault());
size();net.x=net.tx=small?W*.62:W*.34;net.y=net.ty=small?PH*.62:PH*.42;scatter();if(!still)intro=small?[[.8,.45],[.5,.22],[.62,.5]]:[[.52,.24],[.7,.5],[.5,.66],[.4,.5]];
addEventListener('resize',size);document.fonts&&document.fonts.ready.then(size);addEventListener('load',size);
if(still){hero.addEventListener('pointermove',()=>{step(0,.05);draw()});draw()}else setTimeout(()=>requestAnimationFrame(tick),350);

/* water balance */
const ph=$('#ph'),tiles=$('#tiles'),say=$('#say'),T=[];
const words=['If your water is corrosive or acidic, it can eat away at your pool shell and equipment, causing premature wear.','Properly balanced water is neither acidic nor alkaline, but rather balanced, extending the life of all the components of your swimming pool and making for a pleasant swimming experience.','If your water tends to be scaling or alkaline, scale can build up on your pool shell, filter, and plumbing lines.'];
function bal(){const v=+ph.value;for(let i=0;i<7;i++)if(T[i])T[i].style.opacity=i<=v?1:i<v+1?v+1-i:0;const w=words[v<2.35?0:v>3.65?2:1];if(say.textContent!==w)say.textContent=w;ph.setAttribute('aria-valuetext',v<2.35?'Corrosive or acidic':v>3.65?'Scaling or alkaline':'Balanced')}
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();const f=document.createDocumentFragment();for(let i=0;i<7;i++){const im=new Image(1100,697);im.alt='';im.src='assets/tile-'+i+'.webp';im.style.opacity=0;f.append(im);const w=()=>{T[i]=im;bal()};im.decode?im.decode().then(w,()=>{}):im.onload=w}tiles.append(f)},{rootMargin:'900px'}).observe(tiles);
ph.oninput=bal;bal();

/* services into the message */
const J=['Commercial and Residential pools','Pool and Spa Maintenance Programs','Pool Chemicals and Product sales','Motor and Filter Replacement','Pool water testing and analysis','Tile cleaning service','Salt system installation & service','Recharging/Cleaning DE filters','Pool Inspection service','Pool Equipment Repair/Replacement','Blowing/Washing pool deck','Pool plumbing pipe repair','Cleaning/Replacing Cartridge filters','Sand Change service','Emergency pool contamination cleanup','Hurricane/Storm preparation and cleanup','Troubleshooting and diagnosis','Water Garden/Fountain Maintenance','Energy Consumption Analysis','Log sheets for quality assurance'],picked=new Set(),msg=$('#message');let wrote='';
J.forEach(j=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=j;b.setAttribute('aria-pressed',false);b.onclick=()=>{picked.has(j)?picked.delete(j):picked.add(j);b.setAttribute('aria-pressed',picked.has(j));const n=picked.size;$('#n').textContent=n?n+' picked. They’re in your message.':'Nothing picked yet.';const w=n?'I’d like help with: '+[...picked].join(', ')+'.':'';if(wrote&&msg.value.includes(wrote))msg.value=msg.value.replace(wrote,w);else msg.value=w+(msg.value?'\n'+msg.value:'');wrote=w};li.append(b);$('#jobs').append(li)});
$('#f').onsubmit=e=>{e.preventDefault();$('#msg').textContent='This is a design preview, so nothing was sent. Please call Bullfrog Pool Service at 910-622-1329.'};
