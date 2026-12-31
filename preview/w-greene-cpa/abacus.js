(()=>{const $=i=>document.getElementById(i),ab=$('ab'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,name=$('sname'),text=$('stext'),ask=$('ask');
const BW=.905,PITCH=1.16;let U=80,HALF=7;
// four rods; each bead is one service. k = how many beads rest on the left
const rods=[...ab.querySelectorAll('.rod')].map((el,r)=>{const bs=[...el.querySelectorAll('.bead')],n=bs.length;return{el,r,n,k:n,bs,sh:bs.map(()=>{const s=document.createElement('i');s.className='shade';el.prepend(s);return s}),x:bs.map((_,i)=>0),v:bs.map(()=>0),lab:el.querySelector('.lab'),still:false,drag:-1}});
let active=null;
const L=(R,i)=>-HALF+.08+BW/2+i*BW,Rr=(R,i)=>HALF-.08-BW/2-(R.n-1-i)*BW,goal=(R,i)=>i<R.k?L(R,i):Rr(R,i);
function paint(R){for(let i=0;i<R.n;i++){const t=`translate3d(${(R.x[i]*U).toFixed(2)}px,0,0)`;R.bs[i].style.transform=t;R.sh[i].style.transform=t}
 const a=R.k?R.x[R.k-1]+BW/2:-HALF,b=R.k<R.n?R.x[R.k]-BW/2:HALF;R.lab.style.transform=`translate3d(${((a+b)/2*U).toFixed(1)}px,0,0) translateX(-50%)`;R.lab.style.opacity=b-a>5?1:0}
function snap(R){R.x=R.bs.map((_,i)=>goal(R,i));R.v.fill(0);R.still=true;paint(R)}
function size(){const w=innerWidth<900;HALF=w?3.5:7;U=ab.clientWidth/(w?8.24:15.24);ab.style.setProperty('--u',U+'px');rods.forEach(snap)}
// beads are thrown to their side, push the ones in front and stop against each other
function step(R,dt){const n=R.n,x=R.x,v=R.v;let e=0;for(let i=0;i<n;i++){if(i===R.drag){v[i]=(R.hx-x[i])/dt*.6;x[i]+=(R.hx-x[i])*.6;continue}const g=goal(R,i),d=g-x[i];if(R.drag<0||Math.abs(d)<.002){v[i]+=Math.sign(d)*Math.min(70,Math.abs(d)*420)*dt;v[i]*=Math.exp(-(Math.abs(d)<.5?9:2.2)*dt)}else v[i]*=Math.exp(-7*dt);x[i]+=v[i]*dt}
 for(let q=0;q<6;q++)for(let i=0;i<n-1;i++){const o=BW-(x[i+1]-x[i]);if(o>0){const a=i===R.drag?0:i+1===R.drag?1:.5;x[i]-=o*a;x[i+1]+=o*(1-a);const dv=v[i]-v[i+1];if(dv>0){const j=dv*.62;v[i]-=j*(a?1:0);v[i+1]+=j*(a<1?1:0)}}}
 const lo=L(R,0),hi=Rr(R,n-1);for(let i=0;i<n;i++){const a=lo+i*BW,b=hi-(n-1-i)*BW;if(x[i]<a){x[i]=a;v[i]=Math.abs(v[i])*.22}if(x[i]>b){x[i]=b;v[i]=-Math.abs(v[i])*.22}e=Math.max(e,Math.abs(v[i]),R.drag<0?Math.abs(goal(R,i)-x[i])*6:1)}
 if(e<.02)snap(R)}
let last=0,run=false;function loop(t){let dt=Math.min(.034,(t-last)/1000||.016);last=t;let busy=false;for(const R of rods)if(!R.still){step(R,dt/2);if(!R.still)step(R,dt/2);paint(R);busy=busy||!R.still}if(busy)requestAnimationFrame(loop);else run=false}
function wake(R){R.still=false;if(calm&&R.drag<0)return snap(R);if(!run){run=true;last=performance.now();requestAnimationFrame(loop)}}
function label(R,i){R.lab.textContent=i<0?'':S[R.r][i][0];R.pick=i}
function show(R,i){if(active)active.classList.remove('on');active=R.bs[i];active.classList.add('on');rods.forEach(q=>q.bs.forEach(b=>b.setAttribute('aria-pressed',b===active)));name.textContent=S[R.r][i][0];text.textContent=S[R.r][i][1];label(R,i);ask.dataset.s=S[R.r][i][0]}
function tap(R,i){R.k=i<R.k?i:i+1;show(R,i);wake(R)}
const S=JSON.parse($('data').textContent);
rods.forEach(R=>R.bs.forEach((b,i)=>{let d=null;
 b.addEventListener('pointerdown',e=>{if(e.button)return;d={x:e.clientX,x0:R.x[i],m:false,t:performance.now(),px:e.clientX,v:0};b.setPointerCapture(e.pointerId)});
 b.addEventListener('pointermove',e=>{if(!d)return;const q=e.clientX-d.x;if(!d.m&&Math.abs(q)>5){d.m=true;show(R,i)}if(d.m){const n=performance.now();d.v=.6*d.v+.4*(e.clientX-d.px)/Math.max(1,n-d.t);d.t=n;d.px=e.clientX;R.drag=i;R.hx=Math.max(L(R,i),Math.min(Rr(R,i),d.x0+q/U));
   // whatever the bead has pushed past belongs to the side it was pushed to
   wake(R)}});
 const up=e=>{if(!d)return;const w=d;d=null;if(!w.m)return;b.dataset.skip=1;setTimeout(()=>delete b.dataset.skip,60);R.drag=-1;const mid=(L(R,i)+Rr(R,i))/2,right=Math.abs(w.v)>.35?w.v>0:R.x[i]>mid;R.k=right?Math.min(R.k,i):Math.max(R.k,i+1);wake(R)};
 b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);
 b.addEventListener('click',()=>{if(b.dataset.skip)return;touched=true;tap(R,i)});
 b.addEventListener('keydown',e=>{const s=e.key=='ArrowRight'?1:e.key=='ArrowLeft'?-1:0;if(!s)return;e.preventDefault();const all=rods.flatMap(q=>q.bs);all[(all.indexOf(b)+s+all.length)%all.length].focus()})}));
let touched=false;
// the text area keeps the height of its longest entry, so nothing moves
function hold(){const box=$('panel'),g=box.cloneNode(true);g.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));g.removeAttribute('id');g.setAttribute('aria-hidden','true');g.style.cssText=`position:absolute;visibility:hidden;min-height:0;width:${box.offsetWidth}px`;box.parentNode.append(g);let m=0;for(const s of S.flat()){g.children[0].textContent=s[0];g.children[1].textContent=s[1];m=Math.max(m,Math.ceil(g.getBoundingClientRect().height))}g.remove();box.style.minHeight=m+'px'}
size();rods.forEach(R=>label(R,-1));show(rods[0],0);hold();document.fonts.ready.then(hold);ab.classList.add('ready');
let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth!=w0){w0=innerWidth;size();hold()}});
// opening: one rod after another slides across
const open=[0,3,2,4];rods.forEach((R,i)=>{const go=()=>{if(touched&&R.k<R.n)return;R.k=open[i];label(R,open[i]);wake(R)};calm?go():setTimeout(go,350+i*210)});
ask.onclick=()=>{const s=$('svc');s.value=ask.dataset.s;$('contact').scrollIntoView({behavior:calm?'auto':'smooth'});$('msg').focus({preventScroll:true})};
document.querySelectorAll('.stay').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();menu(false)}));
const mb=$('mb'),ul=$('menu');function menu(v){ul.classList.toggle('on',v);mb.setAttribute('aria-expanded',v);mb.textContent=v?'Close':'Menu'}
mb.onclick=()=>menu(!ul.classList.contains('on'));ul.addEventListener('click',()=>menu(false));addEventListener('keydown',e=>{if(e.key=='Escape'&&ul.classList.contains('on')){menu(false);mb.focus()}});
$('form').onsubmit=e=>{e.preventDefault();$('note').textContent='This is a design preview. Please contact W Greene, PLLC at 910-207-6564.'};
})();
