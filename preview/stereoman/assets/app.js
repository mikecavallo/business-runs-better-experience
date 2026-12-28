(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)'),tall=matchMedia('(max-aspect-ratio:1/1) and (max-width:600px)');
const hero=$('.hero'),sc=$('.scene'),svg=$('.wires'),lens=$('.lens'),zoom=$('.zoom'),znew=$('.znew'),nw=$('.new'),probe=$('.probe'),read=$('#read'),swap=$('.swap');
// what the scope draws for each kind of part with the set unplugged: voltage across, current up
const S=Math.sin,C=Math.cos,knee=(d,a,b)=>d>a?[a+.05*(d-a),(d-a)*1.250]:d<b?[b+.05*(d-b),(d-b)*1.700]:[d,0];
const T={
 res:['Resistor','A slanted line, as it should be.',t=>[.78*S(t),.68*S(t)]],
 cap:['Capacitor','A round loop, as it should be.',t=>[.60*S(t),.66*C(t)]],
 film:['Film capacitor','A flat little loop. That’s right for a small one.',t=>[.84*S(t),.20*C(t)]],
 filter:['Filter capacitor','A tall loop. That’s right for a big one.',t=>[.17*S(t),.84*C(t)]],
 diode:['Diode','The line bends once, because current passes one way only.',t=>knee(.86*S(t),.20,-9)],
 trans:['Output transistor','The line bends at both ends, as it should.',t=>knee(.86*S(t),.20,-.46)],
 coil:['Transformer','A slanted loop, as it should be.',t=>[.52*S(t+.62),.74*S(t)]],
 if:['Tuner coil','Nearly straight up, as it should be.',t=>[.13*S(t+.3),.84*S(t)]],
 bad:['Capacitor','This should be a loop. It’s a flat line, as if nothing were there.',t=>[.86*S(t),0]],
 none:['','',t=>[.86*S(t),0]]};
let at0=null,B,k=1,pos=[0,0],at=[0,0],cur=null,fixed=false,seen=0,raf=0;
const N=120,curve=f=>Array.from({length:N+1},(_,i)=>f(i/N*2*Math.PI));let now=curve(T.none[2]);
const quad=(u,v)=>{const q=B.q,a=(u+1)/2,b=(1-v)/2,l=(p,r,t)=>[p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t];return l(l(q[0],q[1],a),l(q[3],q[2],a),b)};
const line=p=>'M'+p.map(a=>quad(a[0],a[1]).map(x=>x.toFixed(1)).join()).join('L');
function setup(){B=BENCH[tall.matches?'m':'d'];const m=tall.matches?'-m':'';svg.setAttribute('viewBox',`0 0 ${B.w} ${B.h}`);let g='';for(let i=-4;i<=4;i++)g+=line([[i/4,-1],[i/4,1]])+line([[-1,i/4],[1,i/4]]);
 const w=tall.matches?1.250:1;svg.innerHTML=`<path class="crt" d="${line([[-1,1],[1,1],[1,-1],[-1,-1]])}Z"/><path class="grat" d="${g}"/><path class="tr g" stroke-width="${17*w}" stroke-opacity=".16"/><path class="tr g" stroke-width="${9*w}" stroke-opacity=".26"/><path class="tr" stroke-width="${3.600*w}"/><path class="cab" stroke="#000" stroke-opacity=".34" stroke-width="13" transform="translate(9 16)"/><path class="cab" stroke="#141416" stroke-width="11"/><path class="cab" stroke="#55555c" stroke-opacity=".6" stroke-width="2.500" transform="translate(-1.500 -3)"/>`;
 nw.src=`assets/bench${m}-new.webp`;const n=B.n;nw.style.cssText=`left:${n[0]/B.w*100}%;top:${n[1]/B.h*100}%;width:${n[2]/B.w*100}%`;zoom.src=`assets/zoom${m}.webp`;znew.src=`assets/zoom${m}-new.webp`;
 size();drawTrace();const s=B.s.find(a=>a[0]=='filter');if(!seen)go(s[1],s[2],true);else go(...near(...at,1e9).slice(1,3),true)}
function size(){sc.classList.toggle('inset',sc.clientWidth<innerWidth-4);k=sc.clientWidth/B.w;const z=B.z,q=k*B.m;zoom.style.width=z[2]*q+'px';znew.style.width=(B.n[2]*q)+'px';place()}
function drawTrace(){const d=line(now);$$('.tr',svg).forEach(p=>p.setAttribute('d',d))}
let tr=0;function morph(f){cancelAnimationFrame(tr);const a=now,b=curve(f),t0=performance.now();if(calm.matches){now=b;drawTrace();return}const s=n=>{const x=Math.min(1,(n-t0)/420),e=1-Math.pow(1-x,3),j=(1-x)*.07;now=a.map((p,i)=>[p[0]+(b[i][0]-p[0])*e,p[1]+(b[i][1]-p[1])*e+j*S(i*1.900+n*.05)*(x<1)]);drawTrace();if(x<1)tr=requestAnimationFrame(s)};tr=requestAnimationFrame(s)}
function near(x,y,r){let b=null,d=r;for(const s of B.s){const h=Math.hypot(s[1]-x,s[2]-y);if(h<d){d=h;b=s}}return b}
function place(){const[x,y]=at,r=lens.offsetWidth/2,g=r-$('.glass').offsetLeft,q=k*B.m,z=B.z;lens.style.transform=`translate(${x*k}px,${y*k}px)`;const ox=g-(x-z[0])*q,oy=g-(y-z[1])*q;zoom.style.transform=`translate(${ox}px,${oy}px)`;znew.style.transform=`translate(${ox+(B.n[0]-z[0])*q}px,${oy+(B.n[1]-z[1])*q}px)`;probe.style.transform=`translate(${x*k}px,${y*k}px)`;
 const f=probe.offsetWidth/k/302,tx=x+294*f,ty=y+155*f,b=B.b,m=tall.matches,c=m?`M${tx} ${ty}C${tx+130} ${ty+70} ${B.w+60} ${ty-250} ${b[0]+190} ${b[1]+90}S${b[0]+20} ${b[1]-90} ${b[0]} ${b[1]}`:`M${tx} ${ty}C${tx+190} ${ty+100} ${tx+60} ${Math.max(ty+330,1010)} ${(tx+b[0])/2+160} 1090S${b[0]-30} ${b[1]+150} ${b[0]} ${b[1]}`;$$('.cab',svg).forEach(p=>p.setAttribute('d',c))}
function report(s){const n=s?(s[0]=='bad'&&fixed?'ok':s[0]):'none';if(n==cur)return;cur=n;hero.classList.toggle('found',n=='bad');swap.hidden=n!='bad';const t=n=='ok'?['Capacitor','There’s the loop. That one needed replacing. The rest can stay.',T.cap[2]]:T[n];morph(t[2]);if(n!='none')say(t[0]+'.',t[1]);else if(seen)say('','Not touching a part.')}
function say(a,b){read.children[0].textContent=a;read.children[1].textContent=b}
function step(){const dx=pos[0]-at[0],dy=pos[1]-at[1];if(Math.hypot(dx,dy)<.4){at=[...pos];place();raf=0;return}at=[at[0]+dx*.26,at[1]+dy*.26];place();raf=requestAnimationFrame(step)}
function go(x,y,jump,to){at0=null;const z=B.z;x=Math.max(z[0]+12,Math.min(z[0]+z[2]-70,x));y=Math.max(z[1]+45,Math.min(z[1]+z[3]-22,y));const s=to||near(x,y,tall.matches?34:44);if(s){const h=Math.hypot(s[1]-x,s[2]-y),m=h<24?1:.7;x+=(s[1]-x)*m;y+=(s[2]-y)*m}pos=[x,y];if(jump||calm.matches){at=[x,y];place()}else if(!raf)raf=requestAnimationFrame(step);if(seen)report(s);else morph(T[s?s[0]:'none'][2])}
const xy=e=>{const r=sc.getBoundingClientRect();return[(e.clientX-r.left)/k,(e.clientY-r.top)/k]},inside=(p,m)=>{const z=B.z;return p[0]>z[0]-m&&p[0]<z[0]+z[2]+m&&p[1]>z[1]-m&&p[1]<z[1]+z[3]+m};
let g=null,down=[0,0],slid=false;
sc.addEventListener('pointermove',e=>{const p=xy(e);if(g){if(!slid&&Math.hypot(p[0]-down[0],p[1]-down[1])*k<8)return;slid=true;seen=1;go(p[0]+g[0],p[1]+g[1])}else if(e.pointerType=='mouse'&&inside(p,20)){seen=1;go(...p)}});
sc.addEventListener('pointerdown',()=>slid=false,true);
lens.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse')return;const p=xy(e);g=[at[0]-p[0],at[1]-p[1]];down=[...p];slid=false;lens.setPointerCapture(e.pointerId);e.preventDefault()});
for(const n of['pointerup','pointercancel'])lens.addEventListener(n,()=>g=null);
sc.addEventListener('click',e=>{let p=xy(e);if(!inside(p,30)||slid){slid=false;return}
 // inside the magnifier the finger is on an enlarged part, so find the one it is really over
 if(e.target.closest('.lens'))p=[at[0]+(p[0]-at[0])/B.m,at[1]+(p[1]-at[1])/B.m];seen=1;const s=near(...p,tall.matches?60:50);go(...(s?[s[1],s[2]]:p))});
sc.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();seen=1;const o=[...B.s].sort((a,b)=>a[2]>>6==b[2]>>6?a[1]-b[1]:a[2]-b[2]),i=o.indexOf(at0||near(...pos,1e9)),n=o[(i+d+o.length)%o.length];go(n[1],n[2],false,n);at0=n}if(e.key=='Enter'&&!swap.hidden)fix()});
function fix(){if(fixed)return;fixed=true;hero.classList.add('fixed');cur=null;report(B.s.find(s=>s[0]=='bad'));if(document.activeElement==swap||document.activeElement==document.body)sc.focus({preventScroll:true})}
swap.addEventListener('click',fix);swap.addEventListener('pointerup',e=>{if(e.pointerType!='mouse')fix()});
addEventListener('resize',size);tall.addEventListener('change',()=>{cur=null;setup()});setup();
// lamp colors
const pics=$$('.pics img');const lamp=l=>{pics.forEach(p=>p.classList.toggle('on',p.dataset.l==l));$$('.lamps button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==l))};lamp('blue');$$('.lamps button').forEach(b=>b.addEventListener('click',()=>lamp(b.dataset.l)));
$('form').addEventListener('submit',e=>{e.preventDefault();$('.done').textContent='This is a design preview. Please contact StereoMan at 828-775-5905.'});
const men=$('.menu'),nav=$('.nav');men.addEventListener('click',()=>{const o=nav.classList.toggle('open');men.setAttribute('aria-expanded',o);men.textContent=o?'Close':'Menu'});
document.addEventListener('click',e=>{const l=e.target.closest('a[href^="https://ncstereoman.com/"]');if(l&&!l.closest('.concept'))e.preventDefault()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&nav.classList.contains('open'))men.click()});
})();
