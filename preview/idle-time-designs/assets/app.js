(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// menus
const nav=$('#menu'),bg=$('.burger'),subs=$$('.sub');const shut=x=>subs.forEach(s=>{if(s!==x){s.classList.remove('open');$('button',s).setAttribute('aria-expanded',false)}});
const menu=o=>{nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu';if(!o)shut()};
bg.onclick=()=>menu(!nav.classList.contains('open'));subs.forEach(s=>$('button',s).onclick=()=>{shut(s);$('button',s).setAttribute('aria-expanded',s.classList.toggle('open'))});
nav.addEventListener('click',e=>e.target.closest('a')&&menu(false));document.addEventListener('click',e=>e.target.closest('.sub')||shut());
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const o=$('.sub.open');if(o){shut();$('button',o).focus()}else if(nav.classList.contains('open')){menu(false);bg.focus()}});
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-stay]');if(a){e.preventDefault();toast('That page would be part of the finished site.')}});

// laser
const plate=$('#plate'),art=$('#art'),cv=$('#burn'),cx=cv.getContext('2d',{willReadFrequently:true}),gan=$('#gantry'),head=$('#head'),beam=$('.beam'),stock=$('#stock'),nameIn=$('#name');
const INK={marble:[226,230,234,0],glass:[240,249,255,0],alu:[232,238,247,0],wood:[56,24,5,1],leather:[24,8,2,1]},NAME={marble:'black marble',glass:'glass',alu:'blue aluminum',wood:'wood',leather:'leather'};
const ROWS=30,DUR=8200;let mat='marble',src=null,own=false,p=0,run=0,t0=0,p0=0,box={};
const phone=matchMedia('(max-width:760px)');
function measure(){const P=plate.getBoundingClientRect(),A=art.getBoundingClientRect(),G=gan.getBoundingClientRect();box={ax:A.left-G.left,ay:A.top-P.top,aw:A.width,gw:G.width,ah:A.height}}
function bake(){if(!src)return;const d=Math.min(2,devicePixelRatio||1),W=Math.round(art.clientWidth*d),H=Math.round(art.clientHeight*d);if(!W)return;cv.width=W;cv.height=H;
 const nh=Math.round(H*.2),ih=H-nh,k=own?Math.max(W*.86/src.width,ih/src.height):Math.min(W/src.width,ih/src.height),w=src.width*k,h=src.height*k;
 cx.save();if(own){cx.beginPath();cx.ellipse(W/2,ih/2,W*.4,ih*.49,0,0,7);cx.clip()}cx.drawImage(src,(W-w)/2,own?(ih-h)/2:ih-h,w,h);cx.restore();
 const I=cx.getImageData(0,0,W,H),q=I.data,c=INK[mat];
 for(let i=0,y=0;y<H;y++){const ln=(y/d|0)%2?1:.8;for(let x=0;x<W;x++,i+=4){if(!q[i+3])continue;const L=(q[i]*.3+q[i+1]*.59+q[i+2]*.11)/255,v=c[3]?Math.pow(1-L,.85)*1.08:Math.pow(L,1.15);q[i]=c[0];q[i+1]=c[1];q[i+2]=c[2];q[i+3]*=Math.min(1,v)*ln}}
 cx.putImageData(I,0,0);const n=nameIn.value.trim();if(n){let s=nh*.82;cx.font=`700 ${s}px Averia,Georgia,serif`;const m=cx.measureText(n).width;if(m>W*.94){s*=W*.94/m;cx.font=`700 ${s}px Averia,Georgia,serif`}cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle=`rgb(${c.slice(0,3)})`;cx.fillText(n,W/2,ih+nh*.5)}
 cv.setAttribute('aria-label',`${own?'Your photo':'A Labrador’s portrait'}${n?' and the name '+n:''}, engraved on ${NAME[mat]}`)}
function place(v){p=Math.max(0,Math.min(1,v));const f=p*ROWS,r=Math.min(ROWS-1,f|0),u=p>=1?1:f-r,lr=r%2===0,x=lr?u:1-u,ya=r/ROWS*100,yb=(r+1)/ROWS*100,X=x*100;
 art.style.clipPath=p>=1?'none':p<=0?'inset(0 0 100% 0)':lr?`polygon(0 0,100% 0,100% ${ya}%,${X}% ${ya}%,${X}% ${yb}%,0 ${yb}%)`:`polygon(0 0,100% 0,100% ${yb}%,${X}% ${yb}%,${X}% ${ya}%,0 ${ya}%)`;
 const gy=box.ay+(r+.5)/ROWS*box.ah,gx=box.ax+x*box.aw;if(p>=1&&!g){park();return}gan.classList.remove('parked');nz=gy;gan.style.transform=`translate3d(0,${gy}px,0)`;head.style.transform=beam.style.transform=`translate3d(${gx}px,0,0)`;head.setAttribute('aria-valuenow',Math.round(p*100))}
let nz=0;function park(){gan.classList.add('parked');nz=phone.matches?14:20;const x=box.gw-(phone.matches?52:84);gan.style.transform=`translate3d(0,${nz}px,0)`;head.style.transform=beam.style.transform=`translate3d(${x}px,0,0)`;head.setAttribute('aria-valuenow',100)}
function tick(t){if(!run)return;if(!t0)t0=t;const v=p0+(t-t0)/DUR;place(v);if(v>=1)return stop();run=requestAnimationFrame(tick)}
function stop(){cancelAnimationFrame(run);run=0;plate.classList.remove('on')}
function go(from=0){stop();if(calm||document.hidden){place(1);return}p0=from;t0=0;plate.classList.add('on');run=requestAnimationFrame(tick)}
let bz,g=null;function rebake(){bake();measure()}
function setMat(m){mat=m;plate.dataset.m=m;const u=`assets/${m}-`;$('source',plate).srcset=u+'p.webp';stock.src=u+'w.webp';rebake();go()}
$$('[name=mat]').forEach(r=>r.onchange=()=>setMat(r.value));$('#again').onclick=()=>go();
nameIn.oninput=()=>{rebake();go(Math.min(p,.76))};
$('#photo').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image,u=URL.createObjectURL(f);im.onload=()=>{const k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);src=c;own=true;URL.revokeObjectURL(u);rebake();go();$('#note').textContent='That’s your photo on the plate. It stayed on your device. Email it to us when you’re ready.'};im.onerror=()=>{URL.revokeObjectURL(u);$('#note').textContent='That file didn’t open as a picture. Try a JPEG or PNG.'};im.src=u;e.target.value=''};
head.addEventListener('pointerdown',e=>{stop();g={y:e.clientY,n:nz};head.setPointerCapture(e.pointerId);plate.classList.add('on')});
head.addEventListener('pointermove',e=>{if(g&&Math.abs(e.clientY-g.y)>2)place((g.n+e.clientY-g.y-box.ay)/box.ah)});const up=()=>{if(g){g=null;if(p>=1)park();plate.classList.remove('on')}};head.addEventListener('pointerup',up);head.addEventListener('pointercancel',up);
head.addEventListener('keydown',e=>{const d={ArrowDown:.04,ArrowRight:.04,ArrowUp:-.04,ArrowLeft:-.04,PageDown:.2,PageUp:-.2}[e.key];if(d||e.key==='Home'||e.key==='End'){e.preventDefault();stop();place(e.key==='Home'?0:e.key==='End'?1:p+d)}});
measure();place(0);let rw=innerWidth;new ResizeObserver(()=>{clearTimeout(bz);bz=setTimeout(()=>{rebake();place(p)},120)}).observe(plate);
const dog=new Image;dog.onload=()=>{src=dog;(document.fonts?document.fonts.load('700 40px Averia'):Promise.resolve()).finally(()=>{rebake();go()})};dog.src='assets/dog.webp';
document.addEventListener('visibilitychange',()=>{if(document.hidden&&run){stop();place(1)}});

// bible
const cov=$('#cover'),bn=$('#bn'),bd=$('#bd');$('#bin').oninput=e=>bn.textContent=e.target.value;$('#bid').oninput=e=>bd.textContent=e.target.value;
$$('[name=f]').forEach(r=>r.onchange=()=>cov.dataset.f=r.value);$$('[name=o]').forEach(r=>r.onchange=()=>{for(const[i,s]of[['#ot','t'],['#ob','b']]){const m=$(i);m.hidden=r.value==='0';if(r.value!=='0')m.src=`assets/orn${r.value}${s}.webp`}});

// puzzle: a square and four right triangles make a larger square
const svg=$('#puz'),NS='http://www.w3.org/2000/svg',S=250,a=S/Math.sqrt(5),th=Math.atan2(1,2),C=[558,250];
const rot=(x,y,d)=>{const r=d*Math.PI/180;return[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)]};
const h=S/2,V=[[-h,-h],[h,-h],[h,h],[-h,h]];
// triangle on the top edge: hypotenuse V0-V1, right angle inside
const R=[-h+2*a*Math.cos(th),-h+2*a*Math.sin(th)],cen=[(V[0][0]+V[1][0]+R[0])/3,(V[0][1]+V[1][1]+R[1])/3],tri=[V[0],V[1],R].map(v=>[v[0]-cen[0],v[1]-cen[1]]);
const sqv=[0,90,180,270].map(d=>{const q=rot(R[0],R[1],d);return q});
const slots=[0,90,180,270].map(d=>{const q=rot(cen[0],cen[1],d);return{x:C[0]+q[0],y:C[1]+q[1],r:d}});
const start=[[150,70,0],[70,252,90],[335,250,270],[150,432,180]],col=['#1f6b43','#a8202a','#4668b8','#7b4a2b'];
const P=[...col.map((c,i)=>({k:'t',pts:tri,c,n:`Triangle ${i+1}`})),{k:'s',pts:sqv,c:'#f4e27c',n:'Square'}];
const frame=document.createElementNS(NS,'rect');for(const[k,v]of Object.entries({x:C[0]-h-3,y:C[1]-h-3,width:S+6,height:S+6,fill:'#2a150577',stroke:'#2a1505aa','stroke-width':2,rx:3}))frame.setAttribute(k,v);svg.append(frame);
const stat=$('#pst');let drag=null;
P.forEach((o,i)=>{const e=document.createElementNS(NS,'g'),g=document.createElementNS(NS,'g'),f=document.createElementNS(NS,'polygon');f.setAttribute('points',o.pts.map(v=>v.map(n=>n.toFixed(2))).join(' '));f.setAttribute('fill',o.c);e.setAttribute('class','pc');e.setAttribute('tabindex',0);e.setAttribute('role','button');g.append(f);e.append(g);svg.append(e);o.e=e;o.g=g;
 e.addEventListener('touchstart',v=>v.preventDefault(),{passive:false});
 e.addEventListener('pointerdown',v=>{v.preventDefault();e.focus({preventScroll:true});const m=pt(v);drag={o,dx:o.x-m.x,dy:o.y-m.y,sx:v.clientX,sy:v.clientY,mv:false};e.setPointerCapture(v.pointerId);e.classList.remove('fly');P.forEach(q=>{if(e.compareDocumentPosition(q.e)&4)svg.insertBefore(q.e,e)})});
 e.addEventListener('pointermove',v=>{if(!drag||drag.o!==o)return;if(!drag.mv&&Math.hypot(v.clientX-drag.sx,v.clientY-drag.sy)<6)return;drag.mv=true;o.slot=null;const m=pt(v);o.x=Math.max(30,Math.min(690,m.x+drag.dx));o.y=Math.max(30,Math.min(470,m.y+drag.dy));draw(o)});
 const end=()=>{if(!drag||drag.o!==o)return;const m=drag.mv;drag=null;if(!m)turn(o);else drop(o)};e.addEventListener('pointerup',end);e.addEventListener('pointercancel',()=>{drag=null;drop(o)});
 e.addEventListener('keydown',v=>{const d={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[v.key];if(d){v.preventDefault();o.slot=null;o.x=Math.max(30,Math.min(690,o.x+d[0]));o.y=Math.max(30,Math.min(470,o.y+d[1]));draw(o);drop(o,7.5)}else if(v.key==='Enter'||v.key===' '){v.preventDefault();turn(o)}})});
function pt(v){const q=svg.getScreenCTM().inverse();return new DOMPoint(v.clientX,v.clientY).matrixTransform(q)}
function draw(o){o.e.style.transform=`translate(${o.x}px,${o.y}px)`;o.g.style.transform=`rotate(${o.r}deg)`;o.e.classList.toggle('in',o.slot!=null);o.e.setAttribute('aria-label',`${o.n}${o.slot!=null?', in place':''}. Arrow keys move, Enter turns.`)}
function turn(o){o.slot=null;o.r+=90;drop(o)}
function drop(o,near=26){if(o.k==='s'){if(Math.hypot(o.x-C[0],o.y-C[1])<near){o.x=C[0];o.y=C[1];o.slot=9}}else slots.forEach((s,i)=>{if(P.some(q=>q!==o&&q.slot===i))return;if(((o.r%360)+360)%360===s.r&&Math.hypot(o.x-s.x,o.y-s.y)<near){o.x=s.x;o.y=s.y;o.slot=i}});draw(o);count()}
function count(){const n=P.filter(o=>o.slot!=null).length;stat.textContent=n===5?'That’s it! A perfect square, all 5 pieces.':`${n} of 5 pieces in place`}
function mix(){P.forEach((o,i)=>{o.slot=null;if(i<4){const s=start[i],q=tri.map(v=>rot(v[0],v[1],s[2])),m=k=>(Math.min(...q.map(v=>v[k]))+Math.max(...q.map(v=>v[k])))/2;o.x=s[0]-m(0);o.y=s[1]-m(1);o.r=s[2]}else[o.x,o.y,o.r]=[203,251,0];o.e.classList.add('fly');draw(o)});count()}
$('#mix').onclick=mix;$('#solve').onclick=()=>{P.forEach((o,i)=>{const s=i<4?slots[i]:{x:C[0],y:C[1],r:0};o.x=s.x;o.y=s.y;o.r=s.r;o.slot=i<4?i:9;o.e.classList.add('fly');draw(o)});count()};mix();

// form
const F=$('#form'),st=$('#fst');F.onsubmit=e=>{e.preventDefault();let bad=null;$$('[required]',F).forEach(i=>{const b=!i.value.trim()||!i.checkValidity();i.setAttribute('aria-invalid',b);if(b&&!bad)bad=i});if(bad){bad.focus();st.textContent='Please add your name, a working email address and a message.';return}st.textContent='This is a design preview. Please contact Idle Time Designs at 704-456-7655.'};
})();
