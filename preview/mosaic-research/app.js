(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion: reduce)');
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
/* menu */
const bg=$('.burger'),nav=$('#nav'),sb=$('.sub button');
const setNav=o=>{bg.setAttribute('aria-expanded',o);nav.classList.toggle('open',o)},setSub=o=>{sb.setAttribute('aria-expanded',o);sb.parentNode.classList.toggle('open',o)};
bg.onclick=()=>setNav(bg.getAttribute('aria-expanded')!=='true');sb.onclick=()=>setSub(sb.getAttribute('aria-expanded')!=='true');
addEventListener('keydown',e=>{if(e.key==='Escape'){if(sb.getAttribute('aria-expanded')==='true'){setSub(false);sb.focus()}else if(nav.classList.contains('open')){setNav(false);bg.focus()}}});
document.addEventListener('click',e=>{if(!e.target.closest('.sub'))setSub(false)});
/* covers */
const rb=$$('.rack button'),pick=n=>{rb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===n));$$('.al li').forEach(l=>l.classList.toggle('on',l.dataset.c===n))};
rb.forEach(b=>b.onclick=()=>pick(b.dataset.c));if(rb[0])pick(rb[0].dataset.c);
/* album */
const dl=$('#dlg');dl.prepend(new Image);const pb=$$('.album button');let pi=0;
const show=i=>{pi=(i+pb.length)%pb.length;const s=pb[pi].querySelector('img'),d=dl.querySelector('img');d.src=s.currentSrc||s.src;d.width=s.getAttribute('width');d.height=s.getAttribute('height');d.alt=s.alt;dl.querySelector('p').textContent=pb[pi].nextElementSibling.textContent};
pb.forEach((b,i)=>b.onclick=()=>{show(i);dl.showModal()});
dl.addEventListener('click',e=>{const b=e.target.closest('button');if(b){+b.dataset.d?show(pi+ +b.dataset.d):dl.close()}else if(e.target===dl)dl.close()});
dl.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(pi+1);if(e.key==='ArrowLeft')show(pi-1)});dl.addEventListener('close',()=>pb[pi].focus());
/* the mosaic */
const cv=$('#cv'),wheel=$('#wheel'),g=cv.getContext('2d'),add=$('#add'),less=$('#less'),lamp=$('#lamp'),cnt=$('#count');
const NAME=['You','parents','grandparents','great-grandparents','2nd great-grandparents','3rd great-grandparents','4th great-grandparents'];
const PAD=1.13;let k=2,geo,lv={},mort,W=0,dpr=1,L=[-.8,-.95],an=null,view=0,ready=false,raf=0,moved=-1e4,rest=0,sh=1,tint;
const mk=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const label=()=>{cnt.innerHTML=k?`<b>${2**k}</b> <span>${NAME[k]}</span>`:'<b>1</b> <span>you</span>';add.textContent=k<6?`Add ${NAME[k+1]}`:'Start again with you';less.disabled=k===0};
const V=n=>n?geo.R[n]+.06:geo.R[0]+.27;
const load=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src='assets/'+s});
const SP=new Uint8ClampedArray(1025);for(let i=0;i<=1024;i++)SP[i]=190*Math.pow(i/1024,24);
async function level(n,R){const [a,m]=await Promise.all([load(n+'.webp'),load(n+'-n.webp')]);const N=m.height,c=mk(N*3,N),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(m,0,0);const d=x.getImageData(0,0,N*3,N).data,M=N*N,nx=new Float32Array(M),ny=new Float32Array(M),nz=new Float32Array(M),gl=new Float32Array(M);
 for(let y=0,i=0;y<N;y++)for(let q=0;q<N;q++,i++){const o=(y*N*3+q)*4;let u=(d[o]-128)/127,v=(d[o+N*4]-128)/127;nx[i]=u;ny[i]=v;nz[i]=Math.sqrt(Math.max(0,1-u*u-v*v));gl[i]=d[o+N*8]/255}
 const ac=mk(N),ax=ac.getContext('2d',{willReadFrequently:true});ax.drawImage(a,0,0,N,N);const al=new Uint32Array(ax.getImageData(0,0,N,N).data.buffer),qk=mk(N),qx=qk.getContext('2d');
 const dc=mk(N),sc=mk(N),S=innerWidth<700?800:a.width;return lv[n]={a,N,R,nx,ny,nz,gl,al,qk,qx,qi:qx.createImageData(N,N),dc,sc,dx:dc.getContext('2d'),sx:sc.getContext('2d'),di:null,si:null,out:mk(S),S,lit:''}}
function light(l,rad){const key=L[0].toFixed(3)+L[1].toFixed(3);if(l.lit===key&&l.rad>=rad)return;const N=l.N;l.di=l.di||l.dx.createImageData(N,N);l.si=l.si||l.sx.createImageData(N,N);
 const D=new Uint32Array(l.di.data.buffer),S=new Uint32Array(l.si.data.buffer),rr=Math.min(1,rad/l.R+.02),sc=rad/l.R,lx0=L[0]*sc,ly0=L[1]*sc,lz=.8*sc,lz2=lz*lz,is=.22/(sc*sc);
 for(let y=0;y<N;y++){const Y=(y+.5)/N*2-1,h=rr*rr-Y*Y;if(h<=0)continue;const e=Math.sqrt(h),x0=Math.max(0,((1-e)*N/2)|0),x1=Math.min(N,((1+e)*N/2+1)|0),ly=ly0-Y,yy=ly*ly+lz2;for(let q=x0,i=y*N+x0;q<x1;q++,i++){const lx=lx0-((q+.5)/N*2-1),l2=lx*lx+yy,n=1/Math.sqrt(l2),a=l.nx[i],b=l.ny[i],c=l.nz[i];let df=(a*lx+b*ly+c*lz)*n;if(df<0)df=0;const fo=1/(1+is*l2);let v=(.42+1.4*df*fo)*204;if(v>255)v=255;D[i]=0xff000000|(v*.9|0)<<16|(v*.965|0)<<8|(v|0);
  const hz=lz*n+1;let s2=(df+c);s2=s2*s2/(2*hz);if(s2>1)s2=1;const s=SP[(s2*1024)|0]*l.gl[i]*fo|0;S[i]=0xff000000|s*0x010101}}
 l.dx.putImageData(l.di,0,0);l.sx.putImageData(l.si,0,0);const x=l.out.getContext('2d'),T=l.S;x.globalCompositeOperation='source-over';x.imageSmoothingQuality='high';x.drawImage(l.a,0,0,T,T);x.globalCompositeOperation='multiply';x.drawImage(l.dc,0,0,T,T);x.globalCompositeOperation='lighter';x.drawImage(l.sc,0,0,T,T);l.lit=key;l.rad=rad}
function quick(l,rad){const N=l.N,O=new Uint32Array(l.qi.data.buffer),al=l.al,sc=rad/l.R,rr=Math.min(1,sc+.01),lx0=L[0]*sc,ly0=L[1]*sc,lz=.8*sc,lz2=lz*lz,is=.22/(sc*sc),NX=l.nx,NY=l.ny,NZ=l.nz,G=l.gl,k2=2/N;
 for(let y=0;y<N;y++){const Y=(y+.5)*k2-1,h=rr*rr-Y*Y;if(h<=0)continue;const e=Math.sqrt(h),x0=Math.max(0,((1-e)*N/2)|0),x1=Math.min(N,((1+e)*N/2+1)|0),ly=ly0-Y,yy=ly*ly+lz2;for(let q=x0,i=y*N+x0;q<x1;q++,i++){const lx=lx0-((q+.5)*k2-1),l2=lx*lx+yy,n=1/Math.sqrt(l2),c=NZ[i];let df=(NX[i]*lx+NY[i]*ly+c*lz)*n;if(df<0)df=0;const fo=1/(1+is*l2);let v=(.42+1.4*df*fo)*.8;if(v>1)v=1;let s2=df+c;s2=s2*s2/(2*(lz*n+1));if(s2>1)s2=1;const s=SP[(s2*1024)|0]*G[i]*fo,p=al[i];let R=(p&255)*v+s,g1=(p>>8&255)*v*.965+s,B=(p>>16&255)*v*.9+s;if(R>255)R=255;if(g1>255)g1=255;if(B>255)B=255;O[i]=0xff000000|(B|0)<<16|(g1|0)<<8|(R|0)}}
 l.qx.putImageData(l.qi,0,0)}
const shade=mk(300);{const x=shade.getContext('2d'),q=x.createRadialGradient(150,150,126,150,150,149);[[0,.7],[.25,.52],[.5,.26],[.75,.08],[1,0]].forEach(a=>q.addColorStop(a[0],`rgba(38,30,48,${a[1]})`));x.fillStyle=q;x.fillRect(0,0,300,300)}
function lip(c,n,s){const A=geo.LIP[n],m=A.length;c.beginPath();for(let i=0;i<=m;i++){const a=i/m*2*Math.PI,r=A[i%m]*s;i?c.lineTo(Math.sin(a)*r,-Math.cos(a)*r):c.moveTo(0,-r)}c.closePath()}
const poly=(c,s)=>{c.moveTo(s[2],s[3]);c.lineTo(s[4],s[5]);c.lineTo(s[6],s[7]);c.lineTo(s[8],s[9]);c.closePath()};
const ez=t=>1-Math.pow(1-t,3),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function frame(now){raf=0;if(!ready)return;let n=k,p=1;
 if(an){p=Math.min(1,(now-an.t0)/an.T);view=an.v0+(an.v1-an.v0)*io(Math.min(1,p*1.5));if(p>=1){an.done=1}}
 const l=lv[(an?an.hi:n)<=3||!lv.b?'a':'b'];const rad=Math.min(l.R,Math.max(view,an?an.v1:0)),mv=!an&&now-moved<140;if(mv){quick(l,rad);clearTimeout(rest);rest=setTimeout(req,160)}else light(l,rad);
 const s=W*dpr/(2*view*PAD);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(s,0,0,s,cv.width/2,cv.height/2);
 const from=an&&an.up?n-1:n,gr=an?ez(Math.min(1,p*2.4)):1,rs=an&&an.up?(geo.R[n-1]+(geo.R[n]-geo.R[n-1])*gr)/geo.R[n]:1;
 {const q=geo.R[n]*rs*1.105,u=view*.026;g.drawImage(shade,-q-L[0]*u,-q-L[1]*u*.8+u*.3,2*q,2*q)}
 g.save();lip(g,n,rs);g.fillStyle=mort;mort.setTransform(new DOMMatrix([1/s*dpr*.7,0,0,1/s*dpr*.7,0,0]));g.fill();g.restore();
 g.imageSmoothingQuality=an||mv?'low':'high';if(!(an&&an.up)){g.save();g.beginPath();g.arc(0,0,geo.R[n]+.004,0,7);g.clip();g.drawImage(mv?l.qk:l.out,-l.R,-l.R,2*l.R,2*l.R);g.restore()}else if(!an.base){an.base=1;const x=an.x,T=l.S/(2*l.R);x.save();x.setTransform(T,0,0,T,l.S/2,l.S/2);x.beginPath();x.arc(0,0,geo.R[from]+.004,0,7);x.clip();x.drawImage(l.out,-l.R,-l.R,2*l.R,2*l.R);x.restore()}
 if(an&&an.up){const x=an.x,T=l.S/(2*l.R),fly=[];for(const o of an.st){if(o.d)continue;const t=(p*an.T-o.t)/an.F;if(t>=1){x.save();x.setTransform(T,0,0,T,l.S/2,l.S/2);x.beginPath();poly(x,o.big);x.clip();const q=o.s,ax=Math.min(q[2],q[4],q[6],q[8])-.02,ay=Math.min(q[3],q[5],q[7],q[9])-.02,w=Math.max(q[2],q[4],q[6],q[8])+.02-ax,h=Math.max(q[3],q[5],q[7],q[9])+.02-ay,X=(ax+l.R)*T,Y=(ay+l.R)*T;x.drawImage(l.out,X,Y,w*T,h*T,ax,ay,w,h);x.restore();o.d=1}else if(t>0){o.p=t;fly.push(o)}}
  g.drawImage(an.lay,-l.R,-l.R,2*l.R,2*l.R);
  for(const o of fly){const h=1-o.p*o.p;g.save();g.translate(o.cx-L[0]*.13*h,o.cy-L[1]*.11*h+.02*h);g.scale(1+.25*h,1+.25*h);g.translate(-o.cx,-o.cy);g.fillStyle=`rgba(28,20,34,${.42*(1-h*.7)})`;g.beginPath();poly(g,o.s);g.fill();g.restore()}
  for(const o of fly){const h=1-o.p*o.p;g.save();g.translate(o.cx+o.cx*.05*h,o.cy+o.cy*.05*h-.16*h);g.rotate(o.w*h);g.scale(1+.55*h,1+.55*h);g.translate(-o.cx,-o.cy);g.globalAlpha=Math.min(1,o.p*5);g.fillStyle=o.c;g.beginPath();poly(g,o.s);g.fill();g.translate(o.cx-.004,o.cy-.007);g.scale(.74,.74);g.translate(-o.cx,-o.cy);g.fillStyle=o.hi;g.beginPath();poly(g,o.s);g.fill();g.restore()}}
 if(an){if(an.done)an=null;req()}}
const req=()=>{if(!raf)raf=requestAnimationFrame(frame)};
function start(n){if(!ready||n<0)return;const v0=view,up=n===k+1;k=n;label();const v1=V(n);if(calm.matches){an=null;view=v1;req();return}
 an={hi:up?n:n+1,t0:performance.now(),T:up?1150+n*110:620,F:330,v0,v1,up};
 if(up){const l=lv[n<=3?'a':'b']||lv.a,m=2**n,sp=an.T-an.F-40;an.lay=mk(l.S);an.x=an.lay.getContext('2d');an.st=geo.S.filter(s=>s[0]===n).map(s=>{const cx=(s[2]+s[4]+s[6]+s[8])/4,cy=(s[3]+s[5]+s[7]+s[9])/4,j=(Math.sin(cx*91.7+cy*47.3)*4375.5)%1,u=Math.abs(j);const b=s.slice();for(let i=2;i<10;i+=2){b[i]=cx+(s[i]-cx)*1.12;b[i+1]=cy+(s[i+1]-cy)*1.12}
  const a=(Math.atan2(cx,-cy)/(2*Math.PI)+1)%1,t=s[1]<0?sp*(.42+.58*a):sp*(.12+.6*((s[1]+u*.9)/m)+.08*u);return{s,big:b,cx,cy,t,w:j*1.1,c:tint(l,cx,cy,.55),hi:tint(l,cx,cy,.86)}})}
 req()}
const tc={};tint=(l,x,y,f)=>{const t=tc[l.R]||(tc[l.R]=(()=>{const c=mk(300),q=c.getContext('2d',{willReadFrequently:true});q.drawImage(l.a,0,0,300,300);return q.getImageData(0,0,300,300).data})());const i=(((y/l.R+1)*150|0)*300+((x/l.R+1)*150|0))*4;return`rgb(${t[i]*f|0},${t[i+1]*f*.97|0},${t[i+2]*f*.92|0})`};
const go=n=>{if(n>3&&!lv.b){wantB=n;return}start(n)};let wantB=-1;
add.onclick=()=>go(k<6?k+1:0);less.onclick=()=>go(k-1);
const arc=v=>{const a=Math.PI*(v/100);return[-Math.cos(a)*1.25,-.45-Math.sin(a)*.72]};
const say=v=>lamp.setAttribute('aria-valuetext','Lamp at the '+(v<20?'left':v<42?'upper left':v<59?'top':v<81?'upper right':'right'));
const glow=()=>{wheel.style.setProperty('--gx',50+L[0]*42+'%');wheel.style.setProperty('--gy',50+L[1]*42+'%')};
lamp.oninput=()=>{moved=performance.now();L=arc(+lamp.value);say(+lamp.value);glow();req()};
let dn=null;cv.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY,0]});
cv.addEventListener('pointermove',e=>{if(dn)dn[2]=Math.max(dn[2],Math.hypot(e.clientX-dn[0],e.clientY-dn[1]));if(an||(e.pointerType!=='mouse'&&!dn))return;const r=cv.getBoundingClientRect();L=[((e.clientX-r.left)/r.width*2-1)*1.25,((e.clientY-r.top)/r.height*2-1)*1.25];moved=performance.now();const v=Math.round((L[0]/1.25+1)*50);lamp.value=v;say(v);glow();req()});
cv.addEventListener('pointerup',()=>{if(dn&&dn[2]<8)go(k<6?k+1:0);dn=null});cv.addEventListener('pointercancel',()=>dn=null);
function size(){const w=cv.clientWidth;dpr=Math.min(devicePixelRatio||1,2,1500/w);sh=w/700;if(w===W&&cv.width===Math.round(w*dpr))return;W=w;cv.width=cv.height=Math.round(w*dpr);req()}
label();L=arc(+lamp.value);glow();
(async()=>{try{const [G,m]=await Promise.all([fetch('assets/geo.js').then(r=>r.json()),load('mortar.webp')]);geo=G;for(const s of geo.S)for(let i=2;i<10;i++)s[i]/=1000;mort=g.createPattern(m,'repeat');await level('a',geo.RA);view=V(k);ready=true;size();new ResizeObserver(size).observe(wheel);requestAnimationFrame(()=>requestAnimationFrame(()=>wheel.classList.add('live')));
 const b=()=>level('b',geo.RB).then(()=>{if(wantB>0){const n=wantB;wantB=-1;start(n)}}).catch(()=>{});document.readyState==='complete'?b():addEventListener('load',b)}catch(e){add.closest('.ctl').classList.add('off')}})();
window.__m={get k(){return k},get busy(){return!!an},light:v=>{lamp.value=v;lamp.oninput()}};
})();
