(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const COL=[['Orange','#d9430f'],['Red','#b3161c'],['Maroon','#641626'],['Royal blue','#1f4bb0'],['Navy','#15264f'],['Purple','#4d2489'],['Green','#14592f'],['Black','#1a1b1e']],pick={border:0,key:0};
const cv=$('#floor'),x=cv.getContext('2d'),buf=$('#buffer'),mk=()=>document.createElement('canvas');
// floor corners in each picture, back-left, back-right, front-right, front-left (metres: 31 x 20.4)
const FX=15.5,FZ=10.2,VIEW={d:{s:'',w:2000,h:1042,k:2000/2400,q:[[248.2,638.7],[1905.4,554],[3186.6,1123.9],[-923.2,1670.9]]},m:{s:'-m',w:1000,h:1333,k:1000/1080,q:[[904.97,587.54],[2605.87,1914.03],[-1297.95,2352.85],[57.65,607.57]]}};
let V,M,I,im={},done=mk(),tmp=mk(),st=mk(),b={x:-3,z:1,dir:1,f:1},goal=null,path=[],drag=false,raf=0,last=0,seen=new Set,total=1,ready=false,fade=0,lastStamp=null,speed=20;
const tip=mk();tip.width=tip.height=128;{const c=tip.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#000');g.addColorStop(.86,'#000');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,128,128)}
function homog(q){const[p0,p1,p2,p3]=q,dx1=p1[0]-p2[0],dx2=p3[0]-p2[0],sx=p0[0]-p1[0]+p2[0]-p3[0],dy1=p1[1]-p2[1],dy2=p3[1]-p2[1],sy=p0[1]-p1[1]+p2[1]-p3[1],D=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/D,h=(dx1*sy-sx*dy1)/D;return[p1[0]-p0[0]+g*p1[0],p3[0]-p0[0]+h*p3[0],p0[0],p1[1]-p0[1]+g*p1[1],p3[1]-p0[1]+h*p3[1],p0[1],g,h,1]}
const inv=m=>{const[a,b,c,d,e,f,g,h,i]=m;return[e*i-f*h,c*h-b*i,b*f-c*e,f*g-d*i,a*i-c*g,c*d-a*f,d*h-e*g,b*g-a*h,a*e-b*d]},ap=(m,u,v)=>{const w=m[6]*u+m[7]*v+m[8];return[(m[0]*u+m[1]*v+m[2])/w,(m[3]*u+m[4]*v+m[5])/w]};
const P=(X,Z)=>ap(M,(X+FX)/(2*FX),(Z+FZ)/(2*FZ)),U=(a,c)=>{const[u,v]=ap(I,a,c);return[u*2*FX-FX,v*2*FZ-FZ]};
const load=src=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=src});
function paint(){done.width=V.w;done.height=V.h;const d=done.getContext('2d');d.drawImage(im.fin,0,0);tmp.width=V.w;tmp.height=V.h;const t=tmp.getContext('2d');for(const k of['border','key']){t.globalCompositeOperation='copy';t.drawImage(im[k],0,0);t.globalCompositeOperation='multiply';t.fillStyle=COL[pick[k]][1];t.fillRect(0,0,V.w,V.h);t.globalCompositeOperation='screen';t.drawImage(im.refl,0,0,V.w,V.h);t.globalCompositeOperation='destination-in';t.drawImage(im[k],0,0);d.drawImage(tmp,0,0)}}
const cells=[];function grid(){cells.length=0;for(let i=0;i<31;i++)for(let j=0;j<20;j++){const X=i-15,Z=j-9.5,[a,c]=P(X,Z);if(a>10&&a<V.w-10&&c<Math.min(V.h,vis())-10)cells.push([X,Z,i*20+j])}total=cells.length}
const vis=()=>{const g=cv.parentNode.getBoundingClientRect(),c=cv.getBoundingClientRect();return(g.bottom-c.top)/c.width*V.w};
const R=1.95;
function stamp(X,Z){const[a,c]=P(X,Z),[ax,ay]=P(X+R*.5,Z),[bx,by]=P(X-R*.5,Z),[cx,cy]=P(X,Z+R*.5),[dx,dy]=P(X,Z-R*.5),ux=ax-bx,uy=ay-by,vx=cx-dx,vy=cy-dy,rw=Math.ceil(Math.hypot(ux,vx))+3,rh=Math.ceil(Math.hypot(uy,vy))+3,l=Math.floor(a-rw),t=Math.floor(c-rh);if(!(rw<1200)||l>V.w||t>V.h||l+2*rw<0)return;
 if(st.width<2*rw||st.height<2*rh){st.width=Math.max(st.width,2*rw);st.height=Math.max(st.height,2*rh)}const s=st.getContext('2d');s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-over';s.clearRect(0,0,2*rw,2*rh);s.save();s.beginPath();s.rect(0,0,2*rw,2*rh);s.clip();s.drawImage(done,-l,-t);s.globalCompositeOperation='destination-in';s.setTransform(ux/64,uy/64,vx/64,vy/64,a-l,c-t);s.drawImage(tip,-64,-64);s.restore();x.drawImage(st,0,0,2*rw,2*rh,l,t,2*rw,2*rh);
 for(const q of cells)if((q[0]-X)**2+(q[1]-Z)**2<3.4)seen.add(q[2])}
function place(){const[a,c]=P(b.x,b.z),[ax,ay]=P(b.x+1.6,b.z),[cx,cy]=P(b.x,b.z+1.6),w=Math.hypot(ax-a,cx-a),k=cv.clientWidth/V.w,s=w*k/135;buf.style.transform=`translate(${a*k}px,${c*k+cv.offsetTop}px) scale(${s*b.f},${s})`}
const lim=(v,a,c)=>Math.max(a,Math.min(c,v));
function tick(t){raf=0;const dt=Math.max(.004,Math.min(.04,(t-last)/1000||.016));last=t;let live=false;
 if(!drag&&path.length)goal=path[0];
 if(goal){let dx=goal[0]-b.x,dz=goal[1]-b.z,d=Math.hypot(dx,dz),m=drag?Math.min(d,Math.max(d*dt*14,dt*4)):Math.min(d,speed*dt);if(d>.01){const n=Math.max(1,Math.ceil(m/.45));for(let i=1;i<=n;i++)stamp(b.x+dx*m/d*i/n,b.z+dz*m/d*i/n);b.x+=dx*m/d;b.z+=dz*m/d;const h=P(b.x+dx/d,b.z+dz/d)[0]-P(b.x,b.z)[0];if(Math.abs(h)>4)b.dir=h>0?-1:1;live=true}if(d-m<.02){if(path.length&&!drag)path.shift();goal=path[0]||null;live=live||!!goal}}
 if(Math.abs(b.f-b.dir)>.01){b.f+=(b.dir-b.f)*Math.min(1,dt*12);live=true}else b.f=b.dir;
 if(!fade&&seen.size>=total*.95)fade=1;
 if(fade&&fade<16){x.globalAlpha=fade/15;x.drawImage(done,0,0);x.globalAlpha=1;fade++;live=true}
 place();if(live||drag)wake()}
const wake=()=>{if(!raf){raf=requestAnimationFrame(tick)}},go=()=>{last=performance.now();wake()};
// back-and-forth rows, far side first
function rows(n){const o=[];if(V.s){let k=0;for(let X=-14;X<13;X+=3){const zs=[-9,9].map(z=>{let q=z;while(Math.abs(q)>1&&(P(X,q)[0]<0||P(X,q)[0]>V.w))q*=.93;return q});if(P(X,0)[1]>V.h+80)break;o.push([X,k%2?zs[0]:zs[1]],[X,k%2?zs[1]:zs[0]]);k++}}else{let k=0;for(let Z=-9;Z<10;Z+=3){if(P(0,Z)[1]>vis()+110)break;let l=k?-14.4:-12.6,r=14.2;while(P(l,Z)[0]<0)l+=.4;while(P(r,Z)[0]>V.w)r-=.4;o.push([k%2?r:l,Z],[k%2?l:r,Z]);k++}}return n?o.slice(0,n):o}
function bare(){x.drawImage(im.raw,0,0);seen.clear();fade=0}
function auto(sp,n,end){path=rows(n);path.push(end||(V.s?[-13.6,6.6]:[5.5,-9.3]));speed=sp;if(calm){let p=path;path=[];if(!n){x.drawImage(done,0,0);fade=16;cells.forEach(c=>seen.add(c[2]))}else for(let i=1;i<p.length;i++)for(let k=0;k<=60;k++)stamp(p[i-1][0]+(p[i][0]-p[i-1][0])*k/60,p[i-1][1]+(p[i][1]-p[i-1][1])*k/60);const e=p[p.length-1];b.x=e[0];b.z=e[1];place();return}go()}
async function setup(first){const v=innerWidth<=900?VIEW.m:VIEW.d;if(v===V)return;V=v;const s=V.s,L=await Promise.all(['raw','fin','border','key','refl'].map(n=>load(`assets/${n}${s}.webp`)));if(v!==V)return;['raw','fin','border','key','refl'].forEach((n,i)=>im[n]=L[i]);cv.width=V.w;cv.height=V.h;M=homog(V.q.map(p=>p.map(c=>c*V.k)));I=inv(M);paint();grid();path=[];goal=null;bare();const r=rows()[0];b.x=r[0];b.z=r[1];place();buf.style.opacity=1;ready=true;
 if(first||calm)setTimeout(()=>{if(!drag&&!path.length&&!seen.size)V.s?auto(17,9,[-1.6,-1]):auto(24,7,[-1,.4])},calm?0:500)}
buf.style.opacity=0;setup(true).catch(()=>{});addEventListener('resize',()=>{if(!V)return;setup(false).catch(()=>{});if(ready){grid();place()}});
const at=e=>{const r=cv.getBoundingClientRect(),y=(e.clientY-r.top)/r.width*V.w,h=V.s?563:480,[X,Z]=U((e.clientX-r.left)/r.width*V.w,Math.max(h,y));return[lim(X,-14.8,14.8),lim(Z,-9.5,9.5)]};
let off=[0,0];buf.addEventListener('pointerdown',e=>{if(!ready)return;e.preventDefault();buf.setPointerCapture(e.pointerId);path=[];drag=true;const p=at(e);off=[b.x-p[0],b.z-p[1]];goal=[b.x,b.z];go()});
buf.addEventListener('pointermove',e=>{if(!drag)return;const p=at(e);off[0]*=.97;off[1]*=.97;goal=[lim(p[0]+off[0],-14.8,14.8),lim(p[1]+off[1],-9.5,9.5)];wake()});
for(const n of['pointerup','pointercancel','lostpointercapture'])buf.addEventListener(n,()=>{if(drag){drag=false;if(goal){path=[goal];speed=30}go()}});
let hold=false;cv.addEventListener('pointerdown',e=>{if(!ready)return;path=[at(e)];speed=26;go();if(e.pointerType=='mouse'){hold=drag=true;goal=path[0];cv.setPointerCapture(e.pointerId)}});cv.addEventListener('pointermove',e=>{if(hold){goal=at(e);wake()}});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{if(hold){hold=drag=false;path=goal?[goal]:[];speed=30;go()}});
buf.addEventListener('keydown',e=>{const s=V&&V.s,k={ArrowLeft:s?[0,1]:[-1,0],ArrowRight:s?[0,-1]:[1,0],ArrowUp:s?[-1,0]:[0,-1],ArrowDown:s?[1,0]:[0,1]}[e.key];if(!k||!ready)return;e.preventDefault();const o=path[0]||[b.x,b.z],n=[lim(o[0]+k[0]*2,-14.8,14.8),lim(o[1]+k[1]*2,-9.5,9.5)];if(calm){stamp((b.x+n[0])/2,(b.z+n[1])/2);stamp(...n);b.x=n[0];b.z=n[1];place();if(seen.size>=total*.95)x.drawImage(done,0,0);return}path=[n];speed=22;go()});
$('.finish').onclick=()=>{if(ready){fade=0;auto(48)}};$('.again').onclick=()=>{if(!ready)return;path=[];goal=null;bare();place()};
// colors
function label(){document.documentElement.style.setProperty('--border',COL[pick.border][1]);document.documentElement.style.setProperty('--key',COL[pick.key][1]);$('.picked strong').textContent=`${COL[pick.border][0].toLowerCase()} border, ${COL[pick.key][0].toLowerCase()} key`}
$$('fieldset').forEach(f=>{const p=f.dataset.part;COL.forEach(([n,c],i)=>{const l=document.createElement('span');l.className='sw';l.style.setProperty('--c',c);l.innerHTML=`<input type="radio" name="${p}" aria-label="${n}" title="${n}"${i?'':' checked'}><i></i>`;$('input',l).onchange=()=>{pick[p]=i;label();if(!ready)return;paint();seen.clear();fade=0;auto(48)};f.append(l)})});label();
// courts
const S=[['hpu-slider',1000,598,'High Point University'],['parkland-slider',1000,598,'Parkland'],['southern-durham-slider',1000,598,'Southern Durham'],['pepper-geddings',1000,750,'Pepper Geddings'],['parkland-2',1080,503,'Parkland'],['patton',1000,750,'Patton'],['high-point-university',1000,750,'High Point University']],sh=$('.shelf'),dl=$('dialog');
S.forEach(([f,w,h,n])=>{const l=document.createElement('li');l.innerHTML=`<button aria-label="Open photo: ${n}"><img src="assets/${f}.webp" width="${w}" height="${h}" alt="${n} floor" loading="lazy" draggable="false"><span>${n}</span></button>`;$('button',l).onclick=()=>{if(moved)return;const i=$('img',dl);i.src=`assets/${f}.webp`;i.alt=n+' floor';$('p',dl).textContent=n;dl.showModal()};sh.append(l)});
$('button',dl).onclick=()=>dl.close();dl.onclick=e=>{if(e.target===dl)dl.close()};
let sx=null,sl=0,moved=false;sh.addEventListener('pointerdown',e=>{moved=false;if(e.pointerType=='mouse'&&e.button==0){sx=e.clientX;sl=sh.scrollLeft}});addEventListener('pointermove',e=>{if(sx===null)return;if(Math.abs(e.clientX-sx)>5){moved=true;sh.classList.add('drag')}if(moved)sh.scrollLeft=sl-(e.clientX-sx)});addEventListener('pointerup',()=>{sx=null;sh.classList.remove('drag');setTimeout(()=>moved=false,0)});
$$('.arrows button').forEach(a=>a.onclick=()=>sh.scrollBy({left:a.dataset.d*Math.min(innerWidth*.7,900),behavior:calm?'auto':'smooth'}));
const bg=$('.burger'),nv=$('#nav');const men=o=>{bg.setAttribute('aria-expanded',o);nv.classList.toggle('open',o)};bg.onclick=()=>men(bg.getAttribute('aria-expanded')!='true');nv.onclick=e=>{if(e.target.closest('a:not([data-stay])'))men(false)};addEventListener('keydown',e=>{if(e.key=='Escape'&&nv.classList.contains('open')){men(false);bg.focus()}});
$$('[data-stay]').forEach(a=>a.onclick=e=>e.preventDefault());
$('form').onsubmit=e=>{e.preventDefault();$('.note').innerHTML='This is a design preview. Please contact Floor Action at <span style="white-space:nowrap">252-291-6119</span>.'};
})();
