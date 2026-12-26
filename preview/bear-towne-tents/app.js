(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const burger=$('.burger'),nav=$('#nav'),menu=o=>{burger.setAttribute('aria-expanded',o);nav.classList.toggle('open',o)};
burger.onclick=()=>menu(burger.getAttribute('aria-expanded')!=='true');
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.top'))menu(false)});

/* ---- afternoon to after dark ---- */
const hero=$('#hero'),scene=$('#scene'),dusk=$('#dusk'),lit=$('#lit'),cv=$('#bulbs'),X=cv.getContext('2d'),sun=$('#sun');
let W,H,D,t=0,on=true,touched=false,last=0,small;
const spr=(stops)=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);stops.forEach(([a,b])=>g.addColorStop(a,b));x.fillStyle=g;x.fillRect(0,0,64,64);return c};
const halo=spr([[0,'rgba(255,214,140,.95)'],[.16,'rgba(255,190,96,.5)'],[.45,'rgba(255,160,60,.14)'],[1,'rgba(255,140,40,0)']]),core=spr([[0,'#fffdf2'],[.42,'#fff1c4'],[.7,'rgba(255,205,120,.5)'],[1,'rgba(255,190,90,0)']]);
const order=LIGHTS.b.map((b,i)=>({x:b[0],y:b[1],r:b[2],s:b[3],i})).sort((a,b)=>Math.hypot(a.x-.68,a.y-.24)-Math.hypot(b.x-.68,b.y-.24));order.forEach((b,i)=>b.at=.34+.5*i/order.length);
const px=x=>small?(x*3200-1190)/1600*W:x*W;
function size(){small=innerWidth<=820;W=scene.clientWidth;H=scene.clientHeight;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;draw(performance.now())}
function draw(now){X.setTransform(D,0,0,D,0,0);X.clearRect(0,0,W,H);if(t<.3)return;X.globalCompositeOperation='lighter';const u=small?H/900:W/1440,s=now/1000;
  for(const b of order){const k=ss(b.at,b.at+.05,t);if(!k)continue;const x=px(b.x),y=b.y*H;if(x<-60||x>W+60)continue;const f=1+.05*Math.sin(s*2.1+b.i*1.7);X.globalAlpha=.62*k*f;let q=66*u*b.r;X.drawImage(halo,x-q/2,y-q/2,q,q);X.globalAlpha=k;q=11.5*u*b.r;X.drawImage(core,x-q/2,y-q/2,q,q)}
  const c=ss(.3,.75,t);LIGHTS.c.forEach(([a,b,r],i)=>{const x=px(a);if(x<-40||x>W+40)return;const f=.72+.2*Math.sin(s*7+i*2.3)*Math.sin(s*3.1+i)+.08*Math.sin(s*13+i*5);X.globalAlpha=.42*c*f;const q=46*u*r;X.drawImage(halo,x-q/2,b*H-q/2,q,q)});X.globalAlpha=1;X.globalCompositeOperation='source-over'}
function setT(v,quiet){t=clamp(v,0,1);dusk.style.opacity=ss(.04,.52,t);lit.style.opacity=ss(.36,.92,t);hero.classList.toggle('dark',t>.27);sun.style.setProperty('--p',t*100+'%');if(!quiet)sun.value=t*100;sun.setAttribute('aria-valuetext',t<.25?'Afternoon':t<.6?'Dusk':'After dark')}
sun.addEventListener('input',()=>{touched=true;setT(sun.value/100,true);draw(performance.now())});
let auto=0;function loop(now){if(!on||document.hidden){raf=0;return}raf=requestAnimationFrame(loop);
  if(auto&&!touched){const k=clamp((now-auto)/5200,0,1);setT(ss(0,1,k));draw(now);last=now;if(k===1)auto=0;return}
  if(t>=.3&&now-last>50&&!calm){last=now;draw(now)}}
let raf=0;const go=()=>{if(!raf&&on&&!document.hidden)raf=requestAnimationFrame(loop)};
new IntersectionObserver(e=>{on=e[0].isIntersecting;go()}).observe(hero);document.addEventListener('visibilitychange',go);
size();setT(0);
Promise.all([...$$('img',scene)].map(i=>i.decode().catch(()=>{}))).then(()=>{if(touched)return;if(calm){setT(1);draw(0)}else setTimeout(()=>{if(!touched&&scrollY<innerHeight*.6)auto=performance.now()},1300)});

/* ---- the tent model: their own layouts, in feet ---- */
const round=(...p)=>p.map(([x,y])=>({x,y}));
const L=[
 {m:'dinner',l:20,w:20,seats:32,t:round([5,5],[5,15.3],[15,5],[15,15.3]),say:'Four 5-foot round tables.'},
 {m:'dinner',l:40,w:20,seats:64,t:round([5.2,5.2],[5.2,14.9],[15.2,5.2],[15.2,14.9],[25.3,5.2],[25.3,14.9],[35.3,5.2],[35.3,14.9]),say:'Eight 5-foot round tables.'},
 {m:'dinner',l:45,w:30,seats:80,t:round([5.2,14.7],[5.2,25],[14.3,9.6],[14.8,20.2],[23.4,5.1],[23.5,15.1],[26.1,25.2],[32.3,10.2],[35.1,20.8],[40.1,4.9]),b:[[42.7,21,1.6,14,0,'Buffet'],[3.1,3.1,8,2,-45,'Bar']],say:'Ten 5-foot round tables, a buffet and a beverage table.'},
 {m:'dinner',l:60,w:30,seats:120,t:round([9.8,20.8],[9.8,9.8],[19,4.7],[19,15.1],[19,25.1],[28.4,9.7],[28.4,20.8],[37.5,4.7],[37.5,15.1],[37.5,25.1],[46.4,9.9],[46.4,20.8],[55,4.9],[55,15.1],[55,25.1]),b:[[1.8,20.6,1.6,14,0,'Buffet'],[3,3.1,6.5,2,-45,'Bar']],say:'Fifteen 5-foot round tables, a buffet and a beverage table.'},
 {m:'dance',l:40,w:20,seats:48,t:round([6.1,5.2],[6.1,14.9],[17.3,5.2],[17.3,14.9],[28.2,5.2],[28.2,14.9]),f:[36.6,14,5.2,10.6],say:'Six 5-foot round tables and an 8 by 12 foot dance floor.'},
 {m:'dance',l:60,w:30,seats:80,t:round([11.9,6.1],[11.9,16.5],[22.9,9.7],[22.9,20.8],[33.6,6.1],[33.6,16.7],[44.1,9.7],[44.1,20.9],[54.4,6.1],[54.4,17.3]),f:[3.5,22.6,5,10],b:[[31.6,27,14,1.5,0,'Buffet'],[1.7,3.6,1.6,6,0,'Bar']],say:'Ten 5-foot round tables, a 12 by 15 foot dance floor, a buffet and a bar.'},
 {m:'dance',l:60,w:40,seats:106,t:round([4.7,7.2],[4.7,17.2],[4.7,27.1],[17.7,17.2],[17.7,27.1],[24.9,9.2],[34.7,9.2],[41.9,27.1],[42,17.1],[55.2,7.1],[55.2,17.1],[55.2,27.1]),f:[30,28,12.2,13],b:[[29.9,1.5,12.4,1.6,0,'Head'],[53.2,37.8,12.4,1.5,0,'Buffet'],[2.9,36.5,6,2,45,'Bar']],head:10,say:'Twelve 5-foot round tables, a head table for 10, a 15 by 16 foot dance floor, a buffet and a bar.'},
 {m:'dance',l:60,w:40,seats:112,t:round([5.1,10],[5.1,22.4],[15.1,10],[15.1,22.1],[15.1,34.1],[25,22.2],[25.1,34.1],[35.1,22.3],[35.1,34.2],[44.7,10],[44.7,22.2],[44.8,34.1],[54.3,9.8],[54.3,22.2]),f:[29.8,7.2,12.2,13],b:[[7.2,1.5,12.3,1.4,0,'Buffet'],[57.3,2.7,6,2,45,'Bar'],[58.4,34.6,1.6,7.6,0,'Gifts']],say:'Fourteen 5-foot round tables, a 15 by 16 foot dance floor, a buffet and a bar.'},
 {m:'rows',l:30,w:30,seats:98,t:[],rows:1,say:'Seven rows of 14 chairs with an aisle down the middle.'}];
L.forEach(p=>{const c=[];if(p.rows)for(let r=0;r<7;r++)for(let i=0;i<14;i++)c.push([(i<7?1.6:17.4)+(i%7)*1.86,14+r*2.38,-Math.PI/2]);
  p.t.forEach(q=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;c.push([q.x+Math.cos(a)*3.35,q.y+Math.sin(a)*3.35,a+Math.PI])}});if(p.head)for(let i=0;i<p.head;i++)c.push([24.6+i*1.19,.1,Math.PI/2]);p.c=c});
const tc=$('#tent'),C=tc.getContext('2d'),gs=$('#g'),gn=$('#gn'),ans=$('#ans'),ask=$('#ask'),roofB=$('#roof');
let mode='dinner',plan=L[1],yaw=-.62,pop=1,roof=0,roofTo=0,fill=0,TW,TH,TD,tr=0,tl=0,tv=false,guests=60,zoom=0,over=false;
function pick(){const o=L.filter(p=>p.m===mode).sort((a,b)=>a.seats-b.seats);guests=+gs.value;gn.textContent=guests;gs.style.setProperty('--p',(guests-10)/140*100+'%');const f=o.find(p=>p.seats>=guests);over=!f;const n=f||o[o.length-1];if(n!==plan){plan=n;pop=0;if(calm)pop=1}
  const nm=`${plan.w}’\u00a0x\u00a0${plan.l}’ tent`;ans.innerHTML=over?`<b>Bigger than this ${nm}</b>This layout seats ${plan.seats}. We have tents up to 100’\u00a0x\u00a0300’, so call us and we’ll fit it to your crowd.`:`<b>A ${nm} fits</b>${plan.say} Seats ${plan.seats}.`;
  tc.setAttribute('aria-label',`Model of a ${plan.w} by ${plan.l} foot tent. ${plan.say} ${Math.min(guests,plan.seats)} of ${plan.seats} seats filled.`);ask.textContent=over?'Ask about a bigger tent':'Ask about this tent';$$('#modes button').forEach(b=>{const s=b.dataset.m===mode;b.setAttribute('aria-checked',s);b.tabIndex=s?0:-1});kick()}
gs.addEventListener('input',pick);
$$('#modes button').forEach((b,i,a)=>{b.onclick=()=>{mode=b.dataset.m;pick()};b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const n=a[(i+d+a.length)%a.length];n.click();n.focus()}}});
const setRoof=v=>{roofTo=v;roofB.textContent=v?'Lift the roof off':'Put the roof on';roofB.setAttribute('aria-pressed',!!v);if(calm)roof=v;kick()};roofB.onclick=()=>setRoof(roofTo?0:1);
let drag=null;tc.addEventListener('pointerdown',e=>{drag=[e.clientX,yaw];tc.setPointerCapture(e.pointerId)});tc.addEventListener('pointermove',e=>{if(drag){yaw=drag[1]+(e.clientX-drag[0])/220;kick()}});['pointerup','pointercancel'].forEach(k=>tc.addEventListener(k,()=>drag=null));
tc.addEventListener('keydown',e=>{const d={ArrowLeft:-.15,ArrowRight:.15}[e.key];if(d){e.preventDefault();yaw+=d;kick()}});
function tsize(){TW=tc.clientWidth;TH=tc.clientHeight;TD=Math.min(devicePixelRatio||1,1.5);tc.width=TW*TD;tc.height=TH*TD;kick()}
function kick(){if(!tr&&tv){tl=performance.now();tr=requestAnimationFrame(model)}}
new IntersectionObserver(e=>{tv=e[0].isIntersecting;kick()},{rootMargin:'100px'}).observe(tc);
function model(now){tr=0;const dt=Math.min(50,now-tl);tl=now;pop=Math.min(1,pop+dt/900);const ft=Math.min(guests,plan.seats);fill+=calm?ft-fill:(ft-fill)*Math.min(1,dt/130);roof+=clamp(roofTo-roof,-dt/900,dt/900);const zt=Math.max(plan.l*.92,plan.w*1.1,34);zoom=zoom&&!calm?zoom+(zt-zoom)*Math.min(1,dt/170):zt;
  const pitch=.62,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),dist=zoom*2.7,F=Math.min(TW*(TW<820?1.3:1.02),TH*1.95)*3.05,ox=plan.l/2,oy=plan.w/2;
  const P=(x,y,z)=>{x-=ox;y-=oy;const a=x*cy-y*sy,b=x*sy+y*cy,q=dist+b*cp-z*sp*1,k=F/q/2.55*1;return[TW/2+a*k,TH*.5+(b*sp*-1)*-1*-k-(z*cp)*k+0,q,k]};
  const poly=(pts,c,a=1,st)=>{C.globalAlpha=a;C.beginPath();pts.forEach((p,i)=>i?C.lineTo(p[0],p[1]):C.moveTo(p[0],p[1]));C.closePath();if(c){C.fillStyle=c;C.fill()}if(st){C.strokeStyle=st;C.lineWidth=1.2;C.stroke()}C.globalAlpha=1};
  const box=(x,y,l,w,rot,z0,z1,top,side)=>{const c=Math.cos(rot),s=Math.sin(rot),q=[[-l/2,-w/2],[l/2,-w/2],[l/2,w/2],[-l/2,w/2]].map(([a,b])=>[x+a*c-b*s,y+a*s+b*c]);const lo=q.map(p=>P(p[0],p[1],z0)),hi=q.map(p=>P(p[0],p[1],z1));[0,1,2,3].map(i=>[i,(i+1)%4]).sort((m,n)=>(lo[n[0]][2]+lo[n[1]][2])-(lo[m[0]][2]+lo[m[1]][2])).forEach(([i,j],k)=>poly([lo[i],lo[j],hi[j],hi[i]],k%2?side:shade(side)));poly(hi,top);return hi};
  C.setTransform(TD,0,0,TD,0,0);C.clearRect(0,0,TW,TH);const l=plan.l,w=plan.w,g=5;
  poly([P(-g,-g,-1.2),P(l+g,-g,-1.2),P(l+g,w+g,-1.2),P(-g,w+g,-1.2)],'#4e7a3c');poly([P(-g,-g,0),P(l+g,-g,0),P(l+g,w+g,0),P(-g,w+g,0)],'#7fae5a');
  for(let i=-1;i<(l+5)/5;i+=2){const a=Math.max(-g,i*5),b=Math.min(l+g,i*5+5);if(b>a)poly([P(a,-g,0),P(b,-g,0),P(b,w+g,0),P(a,w+g,0)],'#88b763')}
  poly([P(0,0,0),P(l,0,0),P(l,w,0),P(0,w,0)],'#1d3a22',.16+.2*roof);
  const it=[];const e=(i,n)=>{const v=clamp(pop*1.7-(i/n)*.7,0,1);return 1-Math.pow(1-v,3)};
  if(plan.f){const[a,b,c,d]=plan.f,k=e(0,1);poly([P(a-c/2*k,b-d/2*k,.1),P(a+c/2*k,b-d/2*k,.1),P(a+c/2*k,b+d/2*k,.1),P(a-c/2*k,b+d/2*k,.1)],'#c98f55');C.strokeStyle='#a87240';C.lineWidth=1;for(let i=1;i<4;i++){const u=a-c/2+c*i/4,p=P(u,b-d/2*k,.1),q=P(u,b+d/2*k,.1);C.beginPath();C.moveTo(p[0],p[1]);C.lineTo(q[0],q[1]);C.stroke()}}
  plan.t.forEach((q,i)=>it.push([P(q.x,q.y,0)[2],()=>{const k=e(i,plan.t.length),h=2.5*k,R=2.5,n=20,a=[],b=[];for(let j=0;j<n;j++){const u=j/n*6.2832;a.push(P(q.x+Math.cos(u)*R*1.04,q.y+Math.sin(u)*R*1.04,.15));b.push(P(q.x+Math.cos(u)*R,q.y+Math.sin(u)*R,h+.01))}if(k>.02){poly(a,'#c9d6de');for(let j=0;j<n;j++){const m=(j+1)%n;if((a[j][2]+a[m][2])/2<P(q.x,q.y,0)[2]+.3)poly([a[j],a[m],b[m],b[j]],j%2?'#dfe8ed':'#cfdce4')}poly(b,'#fff',1,'#c4d2da');const c=P(q.x,q.y,h+.5);C.fillStyle='#e0637f';C.beginPath();C.arc(c[0],c[1],c[3]*.42*k,0,7);C.fill()}}]));
  (plan.b||[]).forEach(([x,y,a,b,r])=>it.push([P(x,y,0)[2],()=>box(x,y,a,b,r*Math.PI/180,0,2.6*e(1,2)+.01,'#fff','#cfdce4')]));
  const N=plan.c.length;plan.c.forEach(([x,y,a],i)=>it.push([P(x,y,0)[2],()=>{const k=e(i,N);if(k<.05)return;const f=i<fill-.5,s=f?'#00aeef':'#fff',d=f?'#0084b8':'#bccbd4',z=1.5*k;const c=Math.cos(a),n=Math.sin(a),h=.72,Q=(u,v,q)=>P(x+u*c-v*n,y+u*n+v*c,q);const seat=[Q(-h,-h,z),Q(h,-h,z),Q(h,h,z),Q(-h,h,z)];C.strokeStyle=d;C.lineWidth=1.3;[[-h,-h],[h,-h],[h,h],[-h,h]].forEach(([u,v])=>{const p=Q(u,v,0),r=Q(u,v,z);C.beginPath();C.moveTo(p[0],p[1]);C.lineTo(r[0],r[1]);C.stroke()});const back=[Q(-h,-h,z+.3),Q(-h,h,z+.3),Q(-h,h,z+1.7*k),Q(-h,-h,z+1.7*k)],far=(back[0][2]+back[1][2])>(seat[1][2]+seat[2][2]);if(far)poly(back,s,1,d);poly(seat,s,1,d);if(!far)poly(back,s,1,d)}]));
  const eav=8,pk=eav+w*.3,lift=(1-ss(0,1,roof))*w*.75,ra=ss(.02,.45,roof),nx=Math.max(1,Math.round(l/15)),ny=Math.max(1,Math.round(w/20)),posts=[];for(let i=0;i<=nx;i++)posts.push([l*i/nx,0],[l*i/nx,w]);for(let i=1;i<ny;i++)posts.push([0,w*i/ny],[l,w*i/ny]);
  posts.forEach(([x,y])=>it.push([P(x,y,0)[2],()=>{const a=P(x,y,0),b=P(x,y,eav);C.strokeStyle='#5d7382';C.lineWidth=Math.max(2,a[3]*.24);C.lineCap='round';C.beginPath();C.moveTo(a[0],a[1]);C.lineTo(b[0],b[1]);C.stroke()}]));
  it.sort((a,b)=>b[0]-a[0]).forEach(f=>f[1]());
  if(ra>0){const z=eav+lift,zp=pk+lift,r1=[w/2,w/2],r2=[l-w/2,w/2],c=[[0,0],[l,0],[l,w],[0,w]],faces=[[c[0],c[1],r2,r1,0],[c[1],c[2],r2,null,1],[c[2],c[3],r1,r2,2],[c[3],c[0],r1,null,3]].map(f=>{const p=[P(...f[0],z),P(...f[1],z),P(...f[2],zp)];if(f[3])p.push(P(...f[3],zp));return[p,f]});
    const nrm=k=>[[0,-1],[1,0],[0,1],[-1,0]][k];faces.sort((a,b)=>(b[0][0][2]+b[0][1][2])-(a[0][0][2]+a[0][1][2])).forEach(([p,f])=>{const n=nrm(f[4]),lt=.5+.5*(n[0]*.35-n[1]*.75),v=Math.round(214+41*lt);poly(p,`rgb(${v-6},${v-2},${v})`,ra,'#b9c8d2');
      const m=f[4]%2?ny:nx;for(let i=0;i<m;i++){const A=[f[0][0]+(f[1][0]-f[0][0])*i/m,f[0][1]+(f[1][1]-f[0][1])*i/m],B=[f[0][0]+(f[1][0]-f[0][0])*(i+1)/m,f[0][1]+(f[1][1]-f[0][1])*(i+1)/m],q=[P(...A,z),P(...B,z)];for(let j=8;j>=0;j--){const u=j/8,dz=1.9-1.2*Math.sin(u*Math.PI);q.push(P(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,z-dz))}poly(q,`rgb(${v-16},${v-10},${v-7})`,ra,'#b9c8d2')}})}
  if(pop<1||Math.abs(ft-fill)>.3||roof!==roofTo||Math.abs(zt-zoom)>.05){tr=requestAnimationFrame(model)}}
const memo={};function shade(c){return memo[c]||(memo[c]='#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*.9).toString(16).padStart(2,'0')).join(''))}

/* ---- occasions start the note ---- */
const form=$('#form'),occ=['Wedding Rehearsal Dinner','Wedding Ceremony & Reception','Birthday','Anniversary','Family Reunion','Private Parties','Catered Affairs','Festival','Church Gathering','Concerts','Sporting Events','Corporate Functions','Restaurant Outdoor Dining','New Car Lots','Street Vendor','Construction Work Area','Temporary Workshop','Garage or Yard Sale'];let ev='',tent='';
const note=()=>{form.m.value=[ev&&`Event: ${ev}.`,tent].filter(Boolean).join(' ')};
occ.forEach(o=>{const li=document.createElement('li'),b=document.createElement('button');b.textContent=o;b.setAttribute('aria-pressed','false');b.onclick=()=>{ev=o;$$('#occ button').forEach(x=>x.setAttribute('aria-pressed',x===b));note();toForm()};li.append(b);$('#occ').append(li)});
const toForm=()=>{form.scrollIntoView({behavior:calm?'auto':'smooth',block:innerWidth<=820?'start':'center'});setTimeout(()=>form.n.focus({preventScroll:true}),calm?0:800)};
ask.addEventListener('click',e=>{e.preventDefault();tent=over?`About ${guests} guests. We may need something bigger than a ${plan.w}' x ${plan.l}' tent.`:`About ${guests} guests. Interested in a ${plan.w}' x ${plan.l}' tent${mode==='dance'?' with a dance floor':mode==='rows'?' for a ceremony':''}.`;note();toForm()});
form.addEventListener('submit',e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Bear Towne Tents at 252-671-7703.'});
let lw=0;const rs=()=>{if(innerWidth!==lw||innerWidth>820){lw=innerWidth;size();tsize()}};let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(rs,120)});lw=innerWidth;tsize();setRoof(0);pick();
})();
