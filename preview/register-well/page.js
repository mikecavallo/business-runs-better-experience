const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
(()=>{const hero=$('.hero'),scene=$('.scene'),pic=$('.pic'),cv=$('.scene canvas'),c=cv.getContext('2d'),mast=$('.mast'),lift=$('.lift'),sl=$('.ctl input'),Y0=842,YH=598;
let DOWN=innerWidth<=700?58:76,a=DOWN,goal=null,v=0,held=0,seen=1,raf=0,lt=0,t=0,W=0,H=0,ox=0,ow=1920,rings=[],ref=null,buf=document.createElement('canvas'),b=buf.getContext('2d'),up=0,touched=0,shake=0;
const im=new Image;im.onload=()=>{ref=im;paint()};im.src='assets/mastref.webp';
function size(){const r=scene.getBoundingClientRect(),small=(pic.currentSrc||'').includes('pond-s');ox=small?420:0;ow=small?1080:1920;cv.style.left=ox/19.2+'%';cv.style.width=ow/19.2+'%';const w=Math.min(1500,Math.round(r.width*ow/1920*Math.min(1.5,devicePixelRatio||1)));W=cv.width=buf.width=w;H=cv.height=buf.height=Math.round(w*YH/ow);paint()}
function paint(){if(!W||!pic.complete||!pic.naturalWidth)return;const k=W/ow,f=pic.naturalWidth/ow;c.clearRect(0,0,W,H);
if(ref){b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,W,H);b.setTransform(k,0,0,k,(830-ox)*k,(835-Y0)*k);b.rotate(a*Math.PI/180);b.drawImage(ref,-40,-7,92,384)}
const st=2.6/k>4?4:Math.max(2,2.6/k);for(let y=0;y<YH;y+=st){const d=y/YH,q=Math.min(1,Math.max(0,(y-14)/90)),A=calm?0:q*(1.1+5.5*d),p=1/(.35+d),dx=A*(Math.sin(y*.11*p+t*1.5)+.6*Math.sin(y*.047*p-t*.9)),yy=y*k,h=st*k+.7,ov=A*1.7;
c.drawImage(pic,(ov+dx)*f,(y+Y0)*f,(ow-ov*2)*f,Math.min(st,YH-y)*f,0,yy,W,h);
if(ref&&y<470){const e=Math.min(1,Math.max(0,(y-8)/34));if(e){c.globalAlpha=e*(1-.45*d);const m=calm?0:(2+9*d)*Math.sin(y*.16*p+t*2.1)*k;c.drawImage(buf,0,yy,W,h,m,yy,W,h);c.globalAlpha=1}}}
for(const r of rings){const g=1-r.t/r.l;for(let i=0;i<3;i++){const R=(r.t*r.s-i*26)*k*(.5+r.y/YH);if(R<=2)continue;c.lineWidth=Math.max(1,(3.4-i*.8)*k*(.5+r.y/YH));c.strokeStyle=`rgba(214,232,248,${g*(.55-.14*i)})`;c.beginPath();c.ellipse((r.x-ox)*k,r.y*k,R,R*.27,0,0,7);c.stroke();c.strokeStyle=`rgba(6,10,26,${g*.4})`;c.beginPath();c.ellipse((r.x-ox)*k,(r.y+4)*k,R*.97,R*.26,0,0,7);c.stroke()}}}
const ring=(x,y,s=190,l=2.6)=>{if(calm)return;rings.push({x,y,s,l,t:0});if(rings.length>14)rings.shift()};
function set(n){a=Math.min(DOWN,Math.max(0,n));mast.style.transform=`rotate(${-a+(shake?Math.sin(t*46)*shake:0)}deg)`;sl.value=Math.round((1-a/DOWN)*100);sl.setAttribute('aria-valuetext',a<1?'Standing':a>DOWN-1?'Lying down':Math.round((1-a/DOWN)*100)+'% raised');const u=a<1.2;if(u!==!!up){up=u;hero.classList.toggle('up',u);lift.textContent=u?'Lower the mast':'Raise the mast';if(u){if(!calm)shake=.55;ring(830,150,260,3);setTimeout(()=>ring(820,250,240,3),160);setTimeout(()=>ring(838,340,240,3.2),320)}}}
function loop(ts){raf=0;const dt=Math.min(.05,lt?(ts-lt)/1000:.016);lt=ts;t+=dt;
if(goal!==null){const s=held?26:goal.k;v+=((goal.a-a)*s-v*2*Math.sqrt(s))*dt;let n=a+v*dt;if(Math.abs(goal.a-n)<.35&&Math.abs(v)<1.5){n=goal.a;v=0;if(!held)goal=null}set(n)}
if(shake){shake*=Math.exp(-dt*7);if(shake<.02)shake=0;mast.style.transform=`rotate(${-a+Math.sin(t*46)*shake}deg)`}
for(const r of rings)r.t+=dt;rings=rings.filter(r=>r.t<r.l);paint();if(seen&&!calm)raf=requestAnimationFrame(loop);else lt=0}
const go=()=>{if(!raf&&!calm){lt=0;raf=requestAnimationFrame(loop)}},to=(n,k=5)=>{if(calm){set(n);paint();return}goal={a:n,k};go()};
lift.onclick=()=>{touched=1;to(up||(goal&&goal.a===0)?DOWN:0,10)};sl.oninput=()=>{touched=1;const n=(1-sl.value/100)*DOWN;goal=null;v=0;set(n);if(calm)paint()};
const where=e=>{const r=scene.getBoundingClientRect();return[(e.clientX-r.left)/r.width*1920,(e.clientY-r.top)/r.height*1440]},ang=([x,y])=>Math.atan2(830-x,655-y)*180/Math.PI;let off=0,last=[0,0];
const near=([x,y])=>{const q=a*Math.PI/180,dx=x-830,dy=y-655,along=-dx*Math.sin(q)-dy*Math.cos(q),side=Math.abs(dx*Math.cos(q)-dy*Math.sin(q));return along>60&&along<470&&side<42};
hero.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('header,button,input,a'))return;const p=where(e);if(e.target.closest('.grip')||(e.pointerType==='mouse'&&near(p))){held=1;touched=1;hero.classList.add('held');off=a-ang(p);v=0;hero.setPointerCapture(e.pointerId);goal={a,k:26};go();e.preventDefault()}else if(p[1]>Y0+20){ring(p[0],p[1]-Y0);last=p}});
hero.addEventListener('pointermove',e=>{const p=where(e);if(held){const n=Math.min(DOWN,Math.max(0,ang(p)+off));if(calm){set(n);paint()}else goal={a:n,k:26}}else if(e.pointerType==='mouse'){hero.style.cursor=near(p)?'grab':'';if(p[1]>Y0+20&&Math.hypot(p[0]-last[0],p[1]-last[1])>110){last=p;ring(p[0],p[1]-Y0,120,1.6)}}});
for(const n of['pointerup','pointercancel'])hero.addEventListener(n,()=>{if(!held)return;held=0;hero.classList.remove('held');to(a<14?0:a>DOWN-8?DOWN:a,20)});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)go()}).observe(hero);
const ready=()=>{size();go();if(!calm)setTimeout(()=>{if(!touched)to(34,2.2)},700)};if(pic.complete&&pic.naturalWidth)ready();else pic.addEventListener('load',ready,{once:true});pic.addEventListener('load',size);addEventListener('resize',size);set(DOWN);if(calm)set(0)})();
(()=>{const bg=$('.burger'),nv=$('#nav'),sh=v=>{nv.classList.toggle('show',v);bg.setAttribute('aria-expanded',v)};bg.onclick=()=>sh(!nv.classList.contains('show'));nv.onclick=e=>{if(e.target.closest('a'))sh(false)};addEventListener('keydown',e=>{if(e.key==='Escape'&&nv.classList.contains('show')){sh(false);bg.focus()}});
$$('.where button').forEach(x=>x.onclick=()=>{$$('.where button').forEach(y=>y.setAttribute('aria-pressed',y===x));$$('.shots img').forEach(i=>i.classList.toggle('on',i.dataset.k===x.dataset.k))});
$('form').onsubmit=e=>{e.preventDefault();$('.note').textContent='This is a design preview. Please contact Register Well Company at 910-289-3175.'}})();
