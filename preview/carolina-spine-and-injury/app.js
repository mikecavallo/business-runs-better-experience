const $=s=>document.querySelector(s),el=(t,p={},...k)=>{const e=document.createElement(t);for(const[a,v]of Object.entries(p))a in e&&a!=='role'?e[a]=v:e.setAttribute(a,v);e.append(...k);return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)'),mob=matchMedia('(max-width:820px)'),stage=$('#stage'),cv=$('#cv'),tag=$('#tag');
const D=Math.PI/180,SPOT=[['neck','Neck',19],['mid back','Mid back',11],['low back','Low back',1]],reg=i=>i<5?2:i<17?1:0;
let m=null,W=0,H=0,res=1,sel=-1,hot=-1,awake=0,seen=true,last=0;
/* ---------- form ---------- */
const F=$('#form'),msg=$('#m'),so=$('#st');let mine='';
$('#ask').onclick=()=>{const t=sel<0?'I’d like to ask about a consultation.':`I’d like to ask about my ${SPOT[sel][0]}.`;if(!msg.value||msg.value===mine)msg.value=mine=t;else if(!msg.value.includes(t))msg.value+='\n'+t;(mob.matches?F:$('#contact')).scrollIntoView({behavior:calm.matches?'auto':'smooth'});$('#n').focus({preventScroll:true})};
F.addEventListener('submit',e=>{e.preventDefault();let bad=null;for(const i of F.querySelectorAll('[required]')){const ok=i.value.trim()&&i.checkValidity();i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=i}if(bad){so.textContent=bad.id==='e'&&bad.value?'Please check the e-mail address.':'Please fill in your name and e-mail.';bad.focus()}else so.textContent='Looks good. This is a preview, so nothing was sent.'});F.addEventListener('input',e=>e.target.removeAttribute('aria-invalid'));
/* ---------- hours (from the clinic's contact page), drawn on one scale from 7AM to 7PM ---------- */
{const h=[['Monday',8,19,'8AM to 7PM'],['Tuesday'],['Wednesday',7,12,'7AM to 12PM'],['Thursday'],['Friday',7,18,'7AM to 6PM'],['Saturday',7,14,'7AM to 2PM'],['Sunday',0,0,'By appointment only']],now=new Intl.DateTimeFormat('en-US',{weekday:'long',timeZone:'America/New_York'}).format();
$('#week').append(...h.map(([d,a,b,t])=>{const k=el('div',{className:'track'});if(a){const i=el('i',{},t);i.style.setProperty('--a',(a-7)/12*100+'%');i.style.setProperty('--b',(b-a)/12*100+'%');k.append(i)}else k.append(el('span',{},t||'Closed'));return el('div',{className:'day'+(d===now?' now':'')},el('b',{},d),k)}))}
/* ---------- where does it hurt ---------- */
const B=SPOT.map(([,l,i],k)=>{const b=el('button',{type:'button',role:'radio','aria-checked':'false'},l);b.tabIndex=k?-1:0;b.onclick=()=>pick(k,i,true);return b});$('#spots').append(...B);
$('#spots').onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const k=(B.indexOf(document.activeElement)+d+3)%3;B[k].focus();pick(k,SPOT[k][2],true)};
function pick(k,i,nudge){sel=k;hot=i;B.forEach((b,j)=>{b.setAttribute('aria-checked',j===k);b.tabIndex=j===k?0:-1});$('#ask').textContent=`Ask about my ${SPOT[k][0]}`;if(m){if(m.hot!==i){m.hot=i;m.glow=calm.matches?1:0}tag.textContent=SPOT[k][1];tag.classList.add('on');if(nudge&&!calm.matches)m.kick(i,-.9,.35);wake()}}
/* ---------- menu ---------- */
{const b=$('#menu'),n=$('#nav'),set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu'};b.onclick=()=>set(!n.classList.contains('open'));n.onclick=e=>{if(e.target.closest('a'))set(false)};addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});addEventListener('pointerdown',e=>{if(!e.target.closest('.head'))set(false)})}
/* ---------- the career years, on a drawn spine that lines up as you scroll ---------- */
{const ol=$('#line'),col=el('div',{className:'col','aria-hidden':'true'});ol.append(col);let P=[],w0=0;
const build=()=>{const w=col.offsetWidth;if(w===w0&&P.h===ol.offsetHeight)return;w0=w;P=[];P.h=ol.offsetHeight;col.textContent='';const li=[...ol.querySelectorAll('li')],y=li.map(l=>l.offsetTop+22),pit=w*.44;y.push(Math.max(y[4]+pit,P.h-w*.28));for(let i=0;i<5;i++){const H=y[i+1]-y[i],n=Math.max(1,Math.round(H/pit));for(let k=0;k<n;k++)P.push({y:y[i]+H*k/n,g:H/n,lit:!k})}P.push({y:y[5],lit:false});
 P.forEach((p,i)=>{p.x=Math.sin(p.y/P.h*6.2)*w*.055;p.o=[-1,.7,-.5,1,-.8,.6][i%6];if(p.g){p.d=el('i');p.d.style.height=p.g-w*.36*.93+'px';col.append(p.d)}p.e=el('img',{src:p.lit?'assets/vertebra-lit.webp':'assets/vertebra.webp',alt:'',width:142,height:81});col.append(p.e)});move()},
move=()=>{const t=ol.getBoundingClientRect().top,v=innerHeight,q=P.map(p=>{const a=calm.matches?1:Math.max(0,Math.min(1,(v*.96-t-p.y)/(v*.42)));return 1-a*a*(3-2*a)});P.forEach((p,i)=>{const x=p.x+q[i]*(p.o*.2-.08)*w0,r=q[i]*p.o*13;p.e.style.transform=`translate(${x}px,${p.y-w0*.265}px) rotate(${r}deg)`;if(p.d){const n=P[i+1],m=(q[i]+q[i+1])/2;p.d.style.transform=`translate(${(x+n.x+q[i+1]*(n.o*.2-.08)*w0)/2}px,${p.y+w0*.167}px)`;p.d.style.opacity=1-m*.7}})};
let f=0;addEventListener('scroll',()=>{if(!f)f=requestAnimationFrame(()=>{f=0;move()})},{passive:true});new ResizeObserver(build).observe(ol);build();calm.addEventListener('change',move);window.__p=()=>P.map(p=>p.e.style.transform)}
/* ---------- the spine ---------- */
const wake=()=>{awake=performance.now()+400;if(calm.matches&&m){m.draw();place()}};
function place(){if(hot<0||!m)return;const w=tag.offsetWidth,h=tag.offsetHeight,[x,y]=m.tip(hot,5.2),[u,v]=m.tip(hot,-3.4);let X=x*W-w/2,T=y*H-h-6;if(T<top0+4){X=u*W-w/2+(mob.matches?w*.45:0);T=v*H+10}tag.style.transform=`translate(${Math.max(8,Math.min(W-w-8,X))}px,${Math.min(low0-h-6,T)}px)`}
let top0=0,low0=0;
/* the spine takes the space the words leave free, at the lean that lets it be biggest */
function fit(){W=stage.clientWidth;H=stage.clientHeight;if(!m||!W)return;const s=stage.getBoundingClientRect(),a=W/H,c=m.cam,tall=W/H<.95;top0=$('.copy').getBoundingClientRect().bottom-s.top;low0=$('.where').getBoundingClientRect().top-s.top;
 const g=tall?6:14,b=[tall?.02:.015,(top0+g)/H,tall?.97:.965,(low0-(tall?8:Math.min(70,H*.07)))/H];let best=null;for(let r=tall?-20:-90;r>=-90;r-=5){const f=m.frame(r*D,(tall?30:26)*D,b,a);if(!best||f.h<best.h)best=f}
 Object.assign(c,best,{low:1-low0/H,lw:66,lh:tall?66:33,star:8.5});m.size(W,H,Math.min(devicePixelRatio||1,1.75)*res);m.draw();{const p=m.un(1,(low0-10)/H,0),q=m.un(0,0,0);m.bound([q[0],p[0],p[1]])}m.draw();place();wake()}
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
function near(x,y){let b=-1,d=1e9;m.F.forEach((f,i)=>{const[u,v]=m.proj(f.p),q=Math.hypot((u-x)*W,(v-y)*H);if(q<d){d=q;b=i}});return d<Math.max(34,W*.045)?b:-1}
let slow=0,frames=0,sharp=false;/* at rest the picture is redrawn once at full sharpness */
function tick(t){requestAnimationFrame(tick);const raw=t-last,dt=Math.min(.033,raw/1000||0);last=t;if(!m||!seen||calm.matches&&m.grab<0)return;if(t>awake){if(!sharp&&res<1){sharp=true;m.size(W,H,Math.min(devicePixelRatio||1,1.75));m.draw()}return}if(sharp){sharp=false;m.size(W,H,Math.min(devicePixelRatio||1,1.75)*res);frames=0}const e=m.step(dt);m.ph+=dt;const g=m.hot>=0?1:0;m.glow+=(g-m.glow)*(1-Math.exp(-dt*9));m.draw();place();if(e>.0006||m.grab>=0||Math.abs(g-m.glow)>.01)awake=t+200;
 if(raw<200&&++frames>12){slow=Math.max(0,slow+(raw>21?1:-1));if(slow>12&&res>.5){res=Math.max(.5,res*.8);slow=0;fit()}}}
async function start(){try{const{spine}=await import('./spine.js');m=window.__m=spine(cv)}catch(e){console.warn(e)}if(!m){$('#how').textContent='';return}
 new ResizeObserver(fit).observe(stage);fit();stage.classList.add('on');if(!calm.matches){for(let i=0;i<24;i++)m.kick(i,Math.sin(i*.42)*.55,.12)}if(hot>=0)pick(sel,hot);wake();requestAnimationFrame(tick);
 new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(stage);
 let z=0,from=null,moved=0;
 cv.addEventListener('pointerdown',e=>{const[x,y]=at(e),i=near(x,y);if(i<0)return;const w=m.world(m.F[i].p);z=w[2];from=m.un(x,y,z);from=[w[0]-from[0],w[1]-from[1]];m.grab=i;m.target=w;moved=0;cv.setPointerCapture(e.pointerId);cv.classList.add('pull');pick(reg(i),i,false)});
 cv.addEventListener('pointermove',e=>{const[x,y]=at(e);if(m.grab<0){cv.classList.toggle('over',near(x,y)>=0);return}const p=m.un(x,y,z);m.target=[p[0]+from[0],p[1]+from[1],z];wake()});
 cv.addEventListener('touchmove',e=>{if(m&&m.grab>=0)e.preventDefault()},{passive:false});
 for(const k of['pointerup','pointercancel'])cv.addEventListener(k,()=>{if(m.grab<0)return;m.grab=-1;m.target=null;cv.classList.remove('pull');wake();if(calm.matches){m.F;for(let i=0;i<400;i++)m.step(.016);m.draw();place()}});
 cv.addEventListener('webglcontextlost',()=>{stage.classList.remove('on');tag.classList.remove('on');m=null})}
start();window.__s=()=>({res,W,H,sel,hot,awake:awake>performance.now(),grab:m?.grab,tip:m?.proj(m.F[23].p),mid:m?.proj(m.F[10].p)});
