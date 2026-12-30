(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const burger=$('.burger'),menu=$('#menu'),sub=$('.has button');
const setM=o=>{burger.setAttribute('aria-expanded',o);menu.classList.toggle('open',o)},setS=o=>sub.setAttribute('aria-expanded',o);
burger.addEventListener('click',()=>setM(burger.getAttribute('aria-expanded')!='true'));
sub.addEventListener('click',()=>setS(sub.getAttribute('aria-expanded')!='true'));
menu.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&!a.hasAttribute('data-stay'))setM(false)});
addEventListener('keydown',e=>{if(e.key=='Escape'){if(sub.getAttribute('aria-expanded')=='true'){setS(false);sub.focus()}else if(menu.classList.contains('open')){setM(false);burger.focus()}}});
addEventListener('pointerdown',e=>{if(!e.target.closest('.has')&&innerWidth>1300)setS(false);if(!e.target.closest('.top'))setM(false)});
// sunlight moving on the creek bed: small canvas, scaled up, about 14 frames a second, only while visible
const L=$('.light'),x=L.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)');let on=true,lt=0;
const w=L.width=230,h=L.height=146,im=x.createImageData(w,h),d=im.data;
function lit(t){for(let j=0,p=0;j<h;j++)for(let i=0;i<w;i++,p+=4){const u=i*.092+j*.028,v=j*.13-i*.02,a=Math.sin(u+t*.7+1.3*Math.sin(v*.9-t*.45)),b=Math.sin(v*1.25-t*.55+1.5*Math.sin(u*.8+t*.35)),c=Math.sin((u+v)*.8+t*.3+Math.sin(u*1.1-t*.4));
 let q=1-Math.abs(a+b+c)/.8;q=q>0?q*q:0;d[p]=255;d[p+1]=246;d[p+2]=200;d[p+3]=q*235}x.putImageData(im,0,0)}
function run(t){if(on&&!document.hidden){if(t-lt>80){lt=t;lit(t/1000)}requestAnimationFrame(run)}else run.off=true}
lit(3);if(!calm.matches)requestAnimationFrame(run);
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&run.off&&!calm.matches){run.off=false;requestAnimationFrame(run)}}).observe(L);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&run.off&&on&&!calm.matches){run.off=false;requestAnimationFrame(run)}});
// lantern
const camp=$('.camp'),lamp=$('.lamp'),li=$('.light-it');const lightUp=()=>{const o=camp.classList.toggle('on');lamp.setAttribute('aria-pressed',o);li.textContent=o?'Put out the lantern':'Light the lantern'};lamp.addEventListener('click',lightUp);li.addEventListener('click',lightUp);
// the machine day: five true times, two shifts
const T=[['8:30 a.m.','The office hours are 8:30 a.m. until 4:30 p.m.','255,206,140,.62',0,0],['9 a.m.','9 a.m. for the morning shift','255,222,165,.42',.0625,.25],['1 p.m.','1 p.m. for the afternoon shift','255,255,255,0',.5625,.5],['2:30','No machines will be started after 2:30 p.m.','255,226,176,.4',.75,.75],['4:30','The office hours are 8:30 a.m. until 4:30 p.m.','238,150,84,.62',1,1]];
const tr=$('.track'),now=$('.now'),sky=$('.sky'),cv=$('.run'),g=cv.getContext('2d'),R=$$('input',tr);let at=1,spd=0,ph=0,see=false,ra=0,lt2=0,St=[],F=null,SI=null;
function set(i){at=i;R[i].checked=true;now.textContent=T[i][1];sky.style.background='rgba('+T[i][2]+')';tr.style.setProperty('--at',T[i][3]);tr.style.setProperty('--aq',T[i][4]);kick()}
R.forEach((r,i)=>r.addEventListener('change',()=>set(i)));
let dr=false;const near=e=>{const b=$('.rail').getBoundingClientRect(),f=(e.clientX-b.left)/b.width,k=innerWidth>900?3:4;let m=0;T.forEach((t,i)=>{if(Math.abs(t[k]-f)<Math.abs(T[m][k]-f))m=i});if(m!=at)set(m)};
tr.addEventListener('pointerdown',e=>{dr=true;near(e)});addEventListener('pointermove',e=>dr&&near(e));addEventListener('pointerup',()=>dr=false);addEventListener('pointercancel',()=>dr=false);
const FX=.25,FY=.2927,FW=.5283,FH=.3353;            // where the drum sits in the picture
function paint(){g.clearRect(0,0,cv.width,cv.height);const W=cv.width,H=cv.height,s=W/1800;
 if(F){const n=Math.floor(ph)%10;g.drawImage(F,(n%2)*760,(n>>1)*231,760,231,FX*W,FY*H,FW*W,FH*H)}
 for(const o of St){g.globalAlpha=Math.min(1,o.o);const z=o.s*s;g.setTransform(Math.cos(o.a),Math.sin(o.a),-Math.sin(o.a),Math.cos(o.a),o.x*s,o.y*s);g.drawImage(SI,(o.i%8)*104,(o.i>>3)*104,104,104,-z/2,-z/2,z,z);g.setTransform(1,0,0,1,0,0)}
 if(spd>.05){g.save();g.beginPath();g.moveTo(626*s,574*s);g.lineTo(1398*s,652*s);g.lineTo(1394*s,776*s);g.lineTo(622*s,697*s);g.clip();for(let i=0;i<26;i++){const f=((i*.618+ph*.012*(1+(i%3)*.35))%1),x=(600+f*830)*s,y=(585+((i*.37)%1)*104+f*78)*s;g.globalAlpha=.34*spd;g.strokeStyle='#fffbe9';g.lineWidth=(2+i%3)*s;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+46*s,y+4.6*s);g.stroke()}g.restore()}g.globalAlpha=1}
function tick(t){ra=0;const dt=Math.min(.05,(t-lt2)/1000||.016);lt2=t;const go=at==1||at==2;spd+=((go?1:0)-spd)*Math.min(1,dt*2.2);ph+=dt*26*spd;
 if(go&&SI&&spd>.5&&St.length<44&&Math.random()<dt*15)St.push({x:1408,y:430+Math.random()*96-48,vx:150+Math.random()*120,vy:(Math.random()-.5)*110,s:22+Math.random()*30,i:Math.random()*48|0,a:Math.random()*2-1,o:1,t:0});
 for(let i=St.length;i--;){const o=St[i];o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;const f=Math.exp(-dt*(o.t>.3?2.6:.4));o.vx*=f;o.vy*=f;o.a+=o.vx*dt*.012;if(o.t>1.8)o.o-=dt*1.2;if(o.o<=0)St.splice(i,1)}
 paint();if(see&&(go||spd>.02||St.length))ra=requestAnimationFrame(tick)}
function kick(){if(!F)return;if(calm.matches){paint();return}if(see&&!ra){lt2=performance.now();ra=requestAnimationFrame(tick)}}
new IntersectionObserver(e=>{see=e[0].isIntersecting;if(see&&!F&&!cv.l){cv.l=1;const f=new Image;f.onload=()=>{F=f;kick()};f.src='assets/drum.webp';const s=new Image;s.onload=()=>SI=s;s.src='assets/stones.webp'}else if(see)kick()},{rootMargin:'120px'}).observe($('.mach'));
if(innerWidth<901){cv.width=900;cv.height=430}
// the photo, larger, on small screens
const bp=$('.big-photo'),op=$('.zoom'),sm=matchMedia('(max-width:900px)'),fit=()=>op.disabled=!sm.matches;fit();sm.addEventListener('change',fit);op.addEventListener('click',()=>bp.showModal());$('.close').addEventListener('click',()=>bp.close());bp.addEventListener('click',e=>{if(e.target==bp)bp.close()});
// preview form: nothing is sent or kept
$('.form').addEventListener('submit',e=>{e.preventDefault();$('.said').textContent='This is a design preview. Please contact Thermal City Gold Mine at 828-286-3016.'});
})();
