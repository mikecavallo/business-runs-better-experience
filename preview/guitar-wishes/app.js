(()=>{'use strict';
const $=q=>document.querySelector(q),st=$('#stage'),cv=$('#cv'),cx=cv.getContext('2d'),pick=$('#pick'),tag=$('#tag'),hint=$('#hint');
const RM=matchMedia('(prefers-reduced-motion:reduce)'),IT=[['Fender Stratocaster','$1,100.00','$999.00'],['Squier SA105 CE','$160.00','$140.00'],['Fender Deluxe Reverb','$3,000.00','$2,499.00']];
const N=900,M=26;let tf=-1e9,W,H,vert,cur=0,T=[],pp=.87,phase='held',t0=0,next=0,pl=null,pull=null,raf=0,dt0=0;
// phase: held (drawn), open (string becoming the outline), shut (outline falling back to a string), ring, pull
const y0=()=>vert?W*.775:H*.5,len=()=>vert?H:W;
function shape(i){const s=SHAPES[i],amp=i===2;let k,f;
 if(vert){const h=amp?Math.min(W*.63,H*.42*s.w/s.h)*s.h/s.w:Math.min(H*.835,W*.565*s.h/s.w);k=h/s.h;const x=amp?W-s.w*k-12:y0()-s.cx*k,y=amp?Math.max(H*.345,150):H*.022;f=([a,b])=>[x+a*k,y+b*k];place(i,x,y,0,s.w*k,k*s.h)}
 else if(amp){const h=Math.min(H*.94,W*.34);k=h/s.h;const x=W*.43-s.w*k/2,y=H*.51-h*.5;f=([a,b])=>[x+a*k,y+b*k];place(i,x,y,0,s.w*k,k*s.h)}
 else{const L=Math.min(W*.82,H*1.12*s.h/s.w,1500);k=L/s.h;const x=Math.max(W*.019,W*.429-L/2),y=y0()+s.cx*k;f=([a,b])=>[x+b*k,y-a*k];place(i,x,y,-90,s.w*k,k*s.h)}
 let P=s.p.map(f),a=vert?1:0,c=1-a,mid=y0(),e=0,x=0;
 // where the string meets the instrument (start) and leaves it (end)
 const near=(sgn)=>{let b=0,v=1e9;P.forEach((q,n)=>{const d=sgn*q[a]+Math.abs(q[c]-mid)*3;if(d<v){v=d;b=n}});return b};
 e=near(1);P=P.slice(e).concat(P.slice(0,e));P.push(P[0]);const q=P[near(-1)],m=v=>vert?[mid,v]:[v,mid];
 const path=[m(0),m(P[0][a]),...P,m(P[0][a]),m(q[a]),m(len())];
 // even steps along the path, so the line keeps one thickness
 const D=[0];for(let n=1;n<path.length;n++)D[n]=D[n-1]+Math.hypot(path[n][0]-path[n-1][0],path[n][1]-path[n-1][1]);
 const O=new Float32Array(N*2);let j=1;for(let n=0;n<N;n++){const d=D[D.length-1]*n/(N-1);while(j<D.length-1&&D[j]<d)j++;const u=D[j]-D[j-1]?(d-D[j-1])/(D[j]-D[j-1]):0;O[n*2]=path[j-1][0]+(path[j][0]-path[j-1][0])*u;O[n*2+1]=path[j-1][1]+(path[j][1]-path[j-1][1])*u}
 return O}
function place(i,x,y,r,w,h){const e=$('#i'+i),z=$('#s'+i),d=vert?16:30;e.style.width=z.style.width=w+'px';z.style.height=h+'px';e.style.transform=z.style.transform=`translate(${x}px,${y}px) rotate(${r}deg)`;z.style.setProperty('--a',r?'165deg':'105deg');
 e.style.filter=`drop-shadow(${r?-d:0}px ${r?0:d}px ${d*.8}px rgba(3,8,40,.62))`}
function size(){const r=st.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;vert=innerWidth<=700;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);T=[0,1,2].map(shape);
 const c=y0();if(vert){pp=REST();tagAt()}else{pp=REST();{const tw=tag.offsetWidth;tag.style.left=Math.min(W*.905-tw/2,W-tw-Math.max(14,W*.02))+'px'};tag.style.top=c+34+'px';tag.classList.remove('wide');const i=tag.querySelector('i');i.style.right=i.style.width=''}
 pickAt();draw()}
const REST=()=>vert?.95:.872;
function tagAt(){const c=y0();tag.classList.toggle('wide',vert&&cur===2);if(vert){tag.style.left='16px';tag.style.top=(cur===2?Math.max(H*.345,150)+Math.min(W*.63*SHAPES[2].h/SHAPES[2].w,H*.42)+16:H*.5)+'px';const i=tag.querySelector('i'),g=c-16-tag.offsetWidth;i.style.right=-g+'px';i.style.width=g+15+'px'}}
function home(){pp=REST();pick.classList.add('home');pickAt()}
function pickAt(){const c=y0(),u=pp*len();pick.style.transform=vert?`translate(${c}px,${u}px) rotate(90deg)`:`translate(${u}px,${c}px)`;hint.style.transform=vert?`translate(${c-168}px,${u-13}px)`:`translate(${u+32}px,${c-44}px)`}
// a plucked string: the sum of its overtones. Near an end the high ones are stronger, so the ripples run faster.
function vib(u,t){if(!pl||t<0)return 0;let y=0;const p=pl.p;for(let n=1;n<=M;n++)y+=pl.a[n]*Math.sin(n*Math.PI*u)*Math.cos(n*31*t)*Math.exp(-t*(1.25+n*.3));return y}
function setPluck(p,h){p=Math.min(.97,Math.max(.03,p));const a=[0];for(let n=1;n<=M;n++)a[n]=2*h*Math.sin(n*Math.PI*p)/(n*n*Math.PI*Math.PI*p*(1-p));pl={p,a,t:performance.now()}}
function line(now,off,al,w){const O=T[cur],c=y0(),L=len(),t=pl?(now-pl.t)/1000-off:9,ph=(now-t0)/1000;cx.beginPath();
 for(let n=0;n<N;n++){const X=O[n*2],Y=O[n*2+1],u=(vert?Y:X)/L,v=vert?X:Y;let e=0;
  if(phase==='held')e=1;else if(phase==='open'){const q=ph-Math.abs(u-(pl?pl.p:.5))*.28;e=q<=0?0:1-Math.exp(-7.5*q)*Math.cos(12*q)}else if(phase==='shut'){const q=Math.min(1,ph/.2);e=(1-q)*(1-q)}
  let b=c;if(phase==='pull'||(pull&&phase==='shut'))b+=pull.d*(u<pull.p?u/pull.p:(1-u)/(1-pull.p));else b+=vib(u,t)*(1-Math.min(1,Math.max(0,e))*.85*(ph>.5?1:.6));
  if(phase==='held')b=v;const z=phase==='held'?v:b+(v-c)*e;vert?cx.lineTo(z,Y):cx.lineTo(X,z)}
 cx.strokeStyle=`rgba(255,255,255,${al})`;cx.lineWidth=w;cx.lineJoin='round';cx.stroke()}
function draw(now=performance.now()){cx.clearRect(0,0,W,H);const t=pl?(now-pl.t)/1000:9;
 if((phase==='ring'||phase==='shut')&&!pull&&t<1.2)for(let g=1;g<7;g++)line(now,g*.009,.15*(1-t/1.2)+.02,3);
 const f=phase==='held'?Math.min(1,(now-tf)/600):0;
 if(phase==='held'&&f>0){line(now,0,.62-.2*f,vert?3-1.2*f:3.6-1.4*f)}else line(now,0,1,vert?3:3.6);
 if(phase==='open'||(phase==='held'&&f<.45))spark(now)}
// a light runs down the string and round the outline as it closes
function spark(now){const O=T[cur],q=(now-t0)/1000-.06,head=Math.floor(Math.min(1.12,q/.86)*N*.9),L=len(),c=y0();if(head<2)return;const e=phase==='held'?1:null;
 for(const[w,al,n]of[[22,.1,150],[12,.2,110],[5,1,70]]){for(let k=0;k<5;k++){const a=Math.max(0,head-n+Math.floor(k*n/5)),b=Math.min(N-1,head-n+Math.floor((k+1)*n/5)+1);if(b<=a)continue;cx.beginPath();for(let i=a;i<=b;i++){const X=O[i*2],Y=O[i*2+1],u=(vert?Y:X)/L,v=vert?X:Y,z=Math.max(0,(now-t0)/1000-Math.abs(u-(pl?pl.p:.5))*.28),m=e??(1-Math.exp(-7.5*z)*Math.cos(12*z)),y=c+(v-c)*m;vert?cx.lineTo(y,Y):cx.lineTo(X,y)}
 cx.strokeStyle=`rgba(255,226,150,${al*(k+1)/5})`;cx.lineWidth=w;cx.lineCap='round';cx.stroke()}}cx.lineCap='butt'}
function shine(i){if(RM.matches)return;const v=!vert&&i<2,k=v?['0 120%','0 -120%']:['-130% 0','130% 0'];$('#s'+i).animate([{opacity:1,backgroundPosition:k[0]},{opacity:1,backgroundPosition:k[1]}],{duration:620,easing:'cubic-bezier(.35,.1,.4,1)'})}
function swell(){if(!RM.matches)$('#pool').animate([{transform:'scale(1)'},{transform:'scale(1.34)',offset:.22,easing:'ease-out'},{transform:'scale(1.1)',offset:.62},{transform:'scale(1)'}],{duration:2300,easing:'ease-out'})}
function on(i){document.querySelectorAll('.it').forEach((e,n)=>e.classList.toggle('on',n===i))}
function label(i){cur=i;tagAt();$('#nm').textContent=IT[i][0];$('#was').textContent=IT[i][1];$('#now').textContent=IT[i][2];document.querySelectorAll('#opts button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));$('#live').textContent=`${IT[i][0]}, was ${IT[i][1]}, now ${IT[i][2]}`}
function tick(now){const ph=(now-t0)/1000;
 if(phase==='shut'&&ph>.2){phase=pull?'pull':'ring'}
 else if(phase==='ring'&&(now-pl.t)/1000>.68){cur=next;label(cur);phase='open';t0=now}
 else if(phase==='open'&&ph>.84){phase='held';tf=now;on(cur);shine(cur);st.classList.add('rest')}
 const s=pl?(now-pl.t)/1000:9;const L=vert?.5+58/H:.9,sh=phase==='pull'?pull.d*(L<pull.p?L/pull.p:(1-L)/(1-pull.p)):phase==='held'?0:vib(L,s)*.75;tag.style.transform=s<2.6||pull?`translate(${vert?sh*.5:0}px,${vert?0:sh}px) rotate(${(vert?2.5:11)*Math.exp(-1.7*s)*Math.sin(7*s)}deg)`:'';
 draw(now);raf=phase==='held'&&s>2.6&&now-tf>700?0:requestAnimationFrame(tick)}
const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
function loose(){on(-1);if(phase==='held'||phase==='open'){phase='shut';t0=performance.now()}}
function pluck(p,h,i){st.classList.remove('rest');next=i==null?(cur+1)%3:i;st.classList.add('done');sound(p);
 if(RM.matches){cur=next;label(cur);on(cur);phase='held';pull=null;draw();return}
 pull=null;loose();if(phase==='pull')phase='ring';setPluck(p,h);swell();home();go()}
// pointer: press anywhere, pull, let go
let ds=null;const at=e=>{const r=st.getBoundingClientRect();return vert?[(e.clientY-r.top)/H,e.clientX-r.left]:[(e.clientX-r.left)/W,e.clientY-r.top]};
st.addEventListener('pointerdown',e=>{if(e.button)return;const[u,v]=at(e);ds={u,v,id:e.pointerId,moved:0};pick.classList.remove('home');pp=Math.min(.97,Math.max(.03,u));pickAt()});
addEventListener('pointermove',e=>{if(!ds)return;
 if(e.pointerId!==ds.id)return;const[u,v]=at(e),d=v-ds.v;if(Math.abs(d)>6||ds.moved){if(!ds.moved){ds.moved=1;st.classList.add('pull');if(!RM.matches){pull={p:0,d:0};loose();if(phase==='ring')phase='pull'}}
 if(pull){pull.p=Math.min(.97,Math.max(.03,u));pull.d=Math.max(-120,Math.min(120,d));pp=pull.p;const c=y0()+pull.d,x=pp*len();pick.style.transform=vert?`translate(${c}px,${x}px) rotate(90deg)`:`translate(${x}px,${c}px)`;go()}}});
const end=e=>{if(!ds||e.pointerId!==ds.id)return;const d=ds;ds=null;st.classList.remove('pull');if(e.type==='pointercancel'){if(pull)pluck(pull.p,pull.d,cur);return}
 const h=pull?pull.d:(vert?64:108);pluck(pull?pull.p:d.u,Math.abs(h)<14?(vert?40:70):h);pick.dataset.skip=1;setTimeout(()=>delete pick.dataset.skip,60)};
addEventListener('pointerup',end);addEventListener('pointercancel',end);
pick.addEventListener('click',()=>{if(!pick.dataset.skip)pluck(pp,vert?64:108)});
pick.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key];if(k){e.preventDefault();pick.classList.add('home');pp=Math.min(.95,Math.max(.05,pp+k*.05));pickAt()}});
$('#opts').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pluck(pp,vert?64:108,+b.dataset.i)});
// sound: made here, only after the visitor turns it on
let ac=null,so=false;$('#snd').addEventListener('click',e=>{so=!so;e.currentTarget.setAttribute('aria-pressed',so);e.currentTarget.textContent=so?'Sound is on':'Sound is off';if(so){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();sound(pp)}});
function sound(p){if(!so||!ac)return;const r=ac.sampleRate,f=[110,146.8,82.4][next],n=Math.round(r/f),b=ac.createBuffer(1,r*2.6,r),d=b.getChannelData(0),x=new Float32Array(n);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;const k=Math.max(1,Math.round(n*Math.min(p,1-p)));for(let i=0;i<n;i++)d[i]=(x[i]-x[(i+k)%n])*.5;for(let i=n;i<d.length;i++)d[i]=.4985*(d[i-n]+d[i-n+1]);const s=ac.createBufferSource(),g=ac.createGain();g.gain.value=.35;s.buffer=b;s.connect(g).connect(ac.destination);s.start()}
$('#mb').addEventListener('click',()=>{const o=$('#nav').classList.toggle('open');$('#mb').setAttribute('aria-expanded',o)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){$('#nav').classList.remove('open');$('#mb').setAttribute('aria-expanded',false);$('#mb').focus()}});
document.addEventListener('click',e=>{if(e.target.closest('[data-x]'))e.preventDefault()});
// the wall: one picture opens, the rest make room
const acc=[...document.querySelectorAll('#acc button')];acc.forEach(b=>b.addEventListener('click',()=>acc.forEach(x=>x.setAttribute('aria-expanded',x===b))));
// the lines between sections are strings too: cross one and it shakes
document.querySelectorAll('.str').forEach(s=>{const c=s.firstElementChild,x=c.getContext('2d');let q=null,r=0,w,h,ly=null;
 const dr=n=>{const t=q?(n-q.t)/1000:9;x.clearRect(0,0,w,h);for(let g=t<1.3?5:0;g>=0;g--){x.beginPath();for(let i=0;i<=160;i++){const u=i/160;let y=0;if(q&&t<4)for(let k=1;k<=16;k++)y+=q.a[k]*Math.sin(k*Math.PI*u)*Math.cos(k*34*(t-g*.009))*Math.exp(-t*(1.6+k*.35));x.lineTo(u*w,h/2+y)}x.strokeStyle=s.dataset.c;x.globalAlpha=g?.16:1;x.lineWidth=3.5;x.stroke()}x.globalAlpha=1;r=t<3&&q?requestAnimationFrame(dr):0};
 const sz=()=>{const d=Math.min(devicePixelRatio||1,2);w=s.clientWidth;h=s.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);if(!r)dr(performance.now())};sz();new ResizeObserver(sz).observe(s);
 const hit=(p,v)=>{if(RM.matches)return;p=Math.min(.95,Math.max(.05,p));const a=[0],A=Math.min(h*.36,16+Math.abs(v)*1.1)*Math.sign(v||1);for(let k=1;k<=16;k++)a[k]=2*A*Math.sin(k*Math.PI*p)/(k*k*Math.PI*Math.PI*p*(1-p));q={a,t:performance.now()};if(!r)r=requestAnimationFrame(dr)};
 addEventListener('pointermove',e=>{const b=s.getBoundingClientRect(),y=e.clientY-b.top-b.height/2;if(ly!==null&&ly*y<0&&Math.abs(y-ly)<200){hit(e.clientX/w,y-ly);sound(e.clientX/w)}ly=y},{passive:true});
 addEventListener('scroll',()=>{ly=null},{passive:true});
 new IntersectionObserver(e=>{if(e[0].isIntersecting&&!s.dataset.s){s.dataset.s=1;hit(.2,14)}},{threshold:1}).observe(s)});
// preview form: nothing is sent
$('#form').addEventListener('submit',e=>{e.preventDefault();const a=$('#fn'),b=$('#fe'),n=!a.value.trim(),m=!/^\S+@\S+\.\S+$/.test(b.value.trim());[[a,'#fne',n,'Please enter your name.'],[b,'#fee',m,'Please enter an email address like name@example.com.']].forEach(([i,o,bad,t])=>{$(o).textContent=bad?t:'';i.setAttribute('aria-invalid',bad);bad?i.setAttribute('aria-describedby',o.slice(1)):i.removeAttribute('aria-describedby')});$('#done').textContent=n||m?'':'This is a design preview. Please contact Guitar Wishes at (704)-240-3499.';if(n)a.focus();else if(m)b.focus()});
$('#find').addEventListener('submit',e=>e.preventDefault());
size();let rz;addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>{if(st.clientWidth!==Math.round(W)||st.clientHeight!==Math.round(H))size()})});document.fonts&&document.fonts.ready.then(size);
if(RM.matches||performance.now()>1500){on(0);st.classList.add('rest');draw()}else{phase='ring';next=0;setPluck(.8,vert?64:108);swell();go()}
window.__gw=()=>({phase,cur,raf,on:[...document.querySelectorAll('.it.on')].map(e=>e.id)});
})();
