const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
/* menus */
const nav=$('#nav'),mb=$('#mbtn'),subs=$$('.sub');
const shut=x=>subs.forEach(s=>{if(s!==x){s.classList.remove('open');$('button',s).setAttribute('aria-expanded','false')}});
subs.forEach(s=>{const b=$('button',s),set=o=>{shut(s);s.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
 let hov=0;const wide=()=>matchMedia('(hover:hover) and (min-width:1081px)').matches;
 s.onmouseenter=()=>{if(wide()){hov=Date.now();set(true)}};s.onmouseleave=()=>{if(wide())set(false)};
 b.onclick=()=>{if(Date.now()-hov<350)return;set(!s.classList.contains('open'))}});
const menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
mb.onclick=()=>menu(!nav.classList.contains('open'));
nav.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&!a.hasAttribute('data-x')){menu(false);shut()}});
document.addEventListener('click',e=>{if(!e.target.closest('.sub'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=$('.sub.open>button');shut();if(o)o.focus();else if(nav.classList.contains('open')){menu(false);mb.focus()}}});
/* trace the word */
const D=['M70 30V430','M170 330H370A100 100 0 1 0 341 401','M640 330A100 100 0 1 0 640 331V232V430','M760 230V430V330A100 100 0 0 1 895 238','M975 230V430V322A67 92 0 0 1 1110 322V430'];
const NS='http://www.w3.org/2000/svg',svg=$('#word'),tip=$('#tip'),paper=$('#paper'),hint=$('#hint'),auto=$('#auto');
const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
[[30,''],[230,'mid'],[430,'base']].forEach(([y,c])=>mk('line',{x1:-400,x2:2600,y1:y,y2:y,class:'rule '+c},svg));
const L=D.map((d,i)=>{const g=mk('g',{class:'lt',style:'--i:'+i},svg);mk('path',{d,class:'bed'},g);mk('path',{d,class:'dots'},g);const p=mk('path',{d,class:'ink c'+i},g),n=p.getTotalLength();p.style.strokeDasharray=n+' '+(n+100);const pts=[];for(let s=0;s<=n;s+=4)pts.push(p.getPointAtLength(s));return{p,n,pts}});
tip.innerHTML='<svg viewBox="0 0 96 96"><path d="M0 96 9 68 28 87Z" fill="#f6d9b3"/><path d="M0 96 4 84 12 92Z" fill="#17324a"/><path d="M9 68 70 7 89 26 28 87Z" fill="#ffc233"/><path d="M15.300 74.300 76.300 13.300 82.700 19.700 21.700 80.700Z" fill="#ffd970"/><path d="M70 7 76 1Q80-3 84 1L95 12Q99 16 95 20L89 26Z" fill="#ef7f7f"/></svg>';
let cur=0,at=0,drag=false,raf=0;
function put(){L.forEach((l,i)=>{const s=i<cur?l.n:i===cur?at:0;l.p.style.strokeDashoffset=l.n-s;l.p.style.visibility=s>0?'visible':'hidden'});
 const l=L[Math.min(cur,4)],q=l.p.getPointAtLength(cur>4?l.n:at),m=svg.getBoundingClientRect(),r=paper.getBoundingClientRect(),k=m.width/1160;
 tip.style.transform=`translate(${m.left-r.left+q.x*k}px,${m.top-r.top+q.y*k}px)`}
function step(){if(at>=L[cur].n-6){cur++;at=0;if(cur>4){drag=false;tip.classList.remove('on');svg.classList.add('done');hint.textContent='You traced it!';auto.textContent='Start again'}}put()}
function reset(){stop();svg.classList.remove('done');cur=0;at=0;hint.textContent='Trace the word with the pencil.';auto.textContent='Trace it for me';put()}
function toward(x,y){if(cur>4)return;const m=svg.getBoundingClientRect(),k=1160/m.width,px=(x-m.left)*k,py=(y-m.top)*k,l=L[cur],a=Math.round(at/4),z=Math.min(l.pts.length-1,a+38);let b=a,bd=1e9;
 for(let i=a;i<=z;i++){const d=Math.hypot(l.pts[i].x-px,l.pts[i].y-py)+(i-a)*.12;if(d<bd){bd=d;b=i}}
 if(bd<130&&b>a){at=b>=l.pts.length-1?l.n:b*4;step()}}
tip.addEventListener('pointerdown',e=>{if(e.button)return;stop();if(cur>4)reset();drag=true;tip.classList.add('on');tip.setPointerCapture(e.pointerId);e.preventDefault()});
tip.addEventListener('pointermove',e=>{if(!drag)return;const c=e.getCoalescedEvents?.()||[];(c.length?c:[e]).forEach(v=>toward(v.clientX,v.clientY))});
const up=()=>{drag=false;tip.classList.remove('on')};tip.addEventListener('pointerup',up);tip.addEventListener('pointercancel',up);
tip.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();stop();if(cur>4)return;at=Math.min(L[cur].n,at+60);step()}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();reset()}});
function stop(){cancelAnimationFrame(raf);raf=0;tip.classList.remove('on')}
function run(until){if(still){if(until>4){cur=4;at=L[4].n;step()}else{cur=until;at=0;put()}return}
 let last=0;tip.classList.add('on');const f=t=>{const dt=last?Math.min(50,t-last):16;last=t;at=Math.min(L[cur].n,at+dt*1.05);step();if(cur<until)raf=requestAnimationFrame(f);else stop()};raf=requestAnimationFrame(f)}
auto.onclick=()=>{if(cur>4)reset();else{stop();run(5)}};
new ResizeObserver(put).observe(paper);put();setTimeout(()=>{if(!cur&&!at&&!drag&&!raf)run(1)},still?0:700);
/* folded strips */
$$('.strip').forEach(s=>{const b=$('button',s);if(b.getAttribute('aria-expanded')==='true')s.classList.add('open');
 b.onclick=()=>{const o=!s.classList.contains('open');$$('.strip').forEach(x=>{const y=x===s&&o;x.classList.toggle('open',y);$('button',x).setAttribute('aria-expanded',y)})}});
/* reading ruler */
const ruler=$('#ruler'),copy=$('#copy'),hi=copy.cloneNode(true);hi.removeAttribute('id');hi.className='copy top2';hi.setAttribute('aria-hidden','true');ruler.append(hi);
let lines=[],li=0,held=0;
function measure(){const o=ruler.getBoundingClientRect().top,lh=parseFloat(getComputedStyle(copy).lineHeight);lines=[];
 $$('p',copy).forEach(p=>{const r=p.getBoundingClientRect(),n=Math.round(r.height/lh);for(let i=0;i<n;i++)lines.push([r.top-o+i*lh,r.top-o+(i+1)*lh])});show(li)}
function show(i){if(!lines.length)return;li=Math.max(0,Math.min(lines.length-1,i));const[a,b]=lines[li];hi.style.setProperty('--a',a+'px');hi.style.setProperty('--b',b+'px')}
const near=y=>{const t=y-ruler.getBoundingClientRect().top;let k=0;lines.forEach((l,i)=>{if(t>=l[0])k=i});show(k)};
ruler.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){held=Date.now();near(e.clientY)}});
ruler.addEventListener('click',e=>{held=Date.now();near(e.clientY)});
ruler.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(!d||li+d<0||li+d>=lines.length)return;e.preventDefault();held=Date.now();show(li+d)});
let tick=0;addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;const r=ruler.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight&&Date.now()-held>1500)near(innerHeight*.5)})},{passive:true});
new ResizeObserver(measure).observe(copy);document.fonts.ready.then(measure);
/* form: shows only */
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact Bright Minds Tutoring at 910.279.7143.'});
