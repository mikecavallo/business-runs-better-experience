(()=>{const $=s=>document.querySelector(s),st=$('#stage'),bx=$('#box'),hint=$('.hint'),bk=bx.querySelector('.bk'),bs=bx.querySelector('.bs'),bf=$('.bf'),line=$('#line'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// frame sizes in metres; the floor point is .35 m above the bottom of each picture
const SZ={door:[2.9,3],fence:[2.7,2.65],cabinet:[2.6,1.65],roof:[2.9,1.75],siding:[2.7,2.95],flooring:[2.2,2.15],lighting:[1.7,3.7],outdoor:[2.6,2.05],paint:[2.2,1.45],concrete:[2.5,1.25]};
// where things land: metres right of centre, metres up from the front line
const WIDE={siding:[-3.0,.78],door:[-.9,.82],fence:[1.3,.78],roof:[3.12,.72],flooring:[-1.75,.30],outdoor:[-3.05,.12],cabinet:[2.95,.16],concrete:[1.38,.2],paint:[.72,-.12],lighting:[3.1,1.42],box:[-.42,.02]};
const TALL={siding:[-1.1,1.95],door:[1.0,2.0],fence:[-1.05,1.3],roof:[1.05,1.3],lighting:[.02,2.35],flooring:[-1.45,.62],cabinet:[1.05,.72],outdoor:[-1.05,.12],concrete:[1.25,.28],paint:[1.35,-.1],box:[.08,0]};
const keys=Object.keys(THC),E={},out=new Set;let u=100,X=0,Y=0,L=WIDE,busy=0,frame=6,first=line.textContent;
for(const k of keys){const s=k=='lighting'?document.createElement('span'):new Image,i=new Image;s.className='sh';i.className='it';s.alt=i.alt='';s.decoding=i.decoding='async';if(k!='lighting')s.src=`assets/${k}-s.webp`;i.src=`assets/${k}.webp`;st.append(s,i);E[k]={s,i}}
const pos=k=>({x:X+L[k][0]*u,y:Y-L[k][1]*u});
function put(el,k,w,h,b,x,y){el.style.width=w*u+'px';el.style.height=h*u+'px';el.style.left=x-w*u/2+'px';el.style.top=y-(h-b)*u+'px'}
function size(){const W=st.clientWidth,H=st.clientHeight,bar=$('.bar').offsetHeight,say=$('.say'),t=say.offsetTop+say.offsetHeight;const tall=W/H<.95;L=tall?TALL:WIDE;
 u=tall?Math.min(W/4.55,(H-bar-t)/4.35):Math.min(W/8.5,(H-bar-t)/3.56);X=W/2;Y=H-bar-(tall?.24:.34)*u;
 for(const k of keys){const p=pos(k),[w,h]=SZ[k],{s,i}=E[k];put(i,k,w,h,.35,p.x,p.y);i.style.transformOrigin=`50% ${(h-.35)/h*100}%`;put(s,k,w+2.4,2.6,1.1,p.x,p.y);const z=20-Math.round(L[k][1]*8);s.style.zIndex=1;i.style.zIndex=k=='lighting'?(L==TALL?12:2):z;E[k].z=i.style.zIndex}
 const b=pos('box');bx.style.left=b.x-.42*u+'px';bx.style.top=b.y-.72*u+'px';bx.style.width=.84*u+'px';bx.style.height=.86*u+'px';
 const at=(el,w,h,bt)=>{el.style.width=w*u+'px';el.style.height=h*u+'px';el.style.left=(.42-w/2)*u+'px';el.style.top=(.72-(h-bt))*u+'px'};at(bk,1.5,1.15,.35);at(bs,3.9,2.6,1.1);put(bf,'',1.5,1.15,.35,b.x,b.y);hint.style.left=b.x+.52*u+'px';hint.style.top=b.y-.34*u+'px'}
const show=f=>{frame=f;bk.style.backgroundPosition=`0 ${f/6*100}%`;bf.style.visibility=f==6?'visible':'hidden'};
const flaps=to=>new Promise(r=>{const a=frame;if(still||a==to){show(to);return r()}const t0=performance.now(),n=Math.abs(to-a)*52;(function go(t){const q=Math.min(1,(t-t0)/n);show(Math.round(a+(to-a)*q));q<1?requestAnimationFrame(go):r()})(t0)});
// path from inside the box to the landing spot
function path(k){const a=pos('box'),b=pos(k),dx=a.x-b.x,dy=a.y-b.y,h=SZ[k][1],K=[],s0=.13,N=26;for(let n=0;n<=N;n++){const t=n/N;let x,y,s;
 if(t<.26){const q=t/.26,e=q*q*(3-2*q);x=dx;s=s0+.07*e;y=dy-u*(.02+.40*e)}
 else{const q=(t-.26)/.74,e=1-Math.pow(1-q,2.6);x=dx*(1-e);s=.2+.8*(1-Math.pow(1-q,2.1));const y0=dy-u*.42;y=y0*(1-e)-u*.62*Math.sin(Math.PI*Math.pow(q,.8))*(k=='lighting'?.2:1)}
 K.push({transform:`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`,offset:t})}return K}
function jolt(d=1){if(!still)for(const e of[bk,bf])e.animate([{transform:'none'},{transform:`translateY(${-5*d}px) rotate(${-1.6*d}deg)`},{transform:'none'},{transform:`rotate(${.8*d}deg)`},{transform:'none'}],{duration:340,easing:'ease-out'})}
const ui=()=>{document.querySelectorAll('.chips button').forEach(b=>b.setAttribute('aria-pressed',out.has(b.dataset.i)));$('#back').disabled=!out.size;$('#all').disabled=out.size==keys.length;bx.setAttribute('aria-label',out.size==keys.length?'Put everything back in the box':'Take the next thing out of the box')};
const say=k=>{line.textContent=k?THC[k]:first};
async function take(k,quiet){if(out.has(k))return;if(out.size)hint.classList.add('off');out.add(k);ui();if(!quiet)say(k);const{i,s}=E[k];const v=E[k].v=(E[k].v||0)+1;await Promise.all([flaps(6),i.decode().catch(()=>{})]);if(E[k].v!=v)return;
 i.style.visibility='visible';if(still){s.style.opacity=.85;return}
 jolt();i.style.zIndex=44;const D=k=='lighting'?1150:980,a=i.animate(path(k),{duration:D,easing:'linear'});setTimeout(()=>{if(E[k].v==v)i.style.zIndex=48},D*.27);s.animate([{opacity:0},{opacity:0,offset:.62},{opacity:.85}],{duration:D,fill:'none'});await a.finished.catch(()=>{});if(E[k].v!=v)return;i.style.zIndex=E[k].z;s.style.opacity=.85;
 if(k=='lighting')i.animate([{transform:'rotate(0)'},{transform:'rotate(1.4deg)'},{transform:'rotate(-.8deg)'},{transform:'rotate(0)'}],{duration:1300,easing:'ease-in-out'});else i.animate([{transform:'scale(1)'},{transform:'scale(1.025,.955)'},{transform:'scale(.992,1.014)'},{transform:'scale(1)'}],{duration:300,easing:'ease-out'})}
async function drop(k){if(!out.has(k))return;out.delete(k);ui();const{i,s}=E[k],v=E[k].v=(E[k].v||0)+1;s.style.opacity=0;if(still){i.style.visibility='hidden';return}
 await flaps(6);if(E[k].v!=v)return;i.style.zIndex=48;const D=620,a=i.animate(path(k),{duration:D,direction:'reverse',easing:'linear'});setTimeout(()=>{if(E[k].v==v)i.style.zIndex=44},D*.73);await a.finished.catch(()=>{});if(E[k].v!=v)return;i.style.visibility='hidden';jolt(.6)}
const wait=t=>new Promise(r=>setTimeout(r,still?0:t));let run=0;
async function all(){const me=++run;say();line.textContent='All ten, out of one box.';for(const k of['siding','door','fence','roof','lighting','flooring','outdoor','concrete','cabinet','paint'])if(!out.has(k)){if(run!=me)return;take(k,1);await wait(190)}}
async function back(){const me=++run;say();for(const k of[...out].reverse()){if(run!=me)return;drop(k);await wait(110)}await wait(750);if(run==me&&!out.size)flaps(0)}
document.querySelector('.chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;run++;const k=b.dataset.i;if(out.has(k)){drop(k);say()}else take(k)});
$('#all').onclick=all;$('#back').onclick=back;bx.onclick=()=>{run++;const k=keys.find(k=>!out.has(k));k?take(k):back()};
let W0=0,H0=0;const rs=()=>{if(st.clientWidth!=W0||st.clientHeight!=H0){W0=st.clientWidth;H0=st.clientHeight;size()}};size();show(0);new ResizeObserver(rs).observe(st);document.fonts&&document.fonts.ready.then(size);ui();
const im=new Image;im.src='assets/box.webp';im.decode().catch(()=>{}).then(()=>wait(500)).then(()=>{if(!run&&!out.size)take('door',1)});
const m=$('.menu'),n=$('#nav'),set=o=>{n.classList.toggle('open',o);m.setAttribute('aria-expanded',o)};m.onclick=e=>{e.stopPropagation();set(!n.classList.contains('open'))};document.addEventListener('click',()=>set(false));document.addEventListener('keydown',e=>{if(e.key=='Escape'&&n.classList.contains('open')){set(false);m.focus()}});
$('#f').onsubmit=e=>{e.preventDefault();$('#fm').textContent='This is a design preview. Please contact Total Home Center at 919-977-0113.'}})();
