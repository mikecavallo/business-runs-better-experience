(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
/* ---- the jacket ---- */
const CL=['Navy twill','Charcoal pinstripe','Grey twill','Brown herringbone','Blue windowpane'],hero=$('.hero'),cv=$('#jacket'),box=$('.cloths>div'),btn=$('#open');let J=null;
CL.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',n);b.title=n;b.setAttribute('aria-pressed',!i);b.style.backgroundImage=`url(assets/c${i}.webp)`;b.addEventListener('click',()=>wear(i));box.append(b)});
let hem=.85,goal=0,rest=.66,vel=[0,0],hv=[0,0],g=null,raf=0,last=0,q=1,slow=0,vis=true,want=0;
let sharp=false;function size(full){const w=hero.clientWidth,h=hero.clientHeight,d=Math.min(devicePixelRatio||1,1.75)*(full?1:q),s=J.st;sharp=!!full;cv.width=Math.round(w*d);cv.height=Math.round(h*d);s.W=w;s.H=h;
  if(w>800){s.unit=Math.max(w*.48,h*.74);s.yc=.06-h/s.unit/2;rest=.70;hem=.86}else{s.unit=Math.max(w*.80,h*.42);s.yc=.10-h/s.unit/2;rest=.72;hem=.30}}
function tick(t){raf=0;const dt=Math.min(.034,(t-last)/1000||.016);if(last&&t-last>45&&++slow>8&&q>.5){q=q>.8?.72:.5;slow=0;size()}last=t;const s=J.st;let busy=!!g;
  for(const k of [0,1])for(let i=0;i<2;i++){const h=dt/2,to=g&&g.k===k?g.o:goal,K=g&&g.k===k?500:46,D=g&&g.k===k?40:9.5;vel[k]+=((to-s.o[k])*K-vel[k]*D)*h;s.o[k]+=vel[k]*h;const ht=s.o[k]*(hem+(1-hem)*Math.max(0,Math.min(1,(s.o[k]-rest-.03)/.2)));hv[k]+=((ht-s.h[k])*60-hv[k]*7)*h;s.h[k]+=hv[k]*h;if(s.o[k]<0){s.o[k]=0;vel[k]=Math.max(0,vel[k])}if(Math.abs(to-s.o[k])+Math.abs(vel[k])+Math.abs(hv[k])+Math.abs(ht-s.h[k])>.004)busy=true}
  if(s.wipe<1){s.wipe=Math.min(1,s.wipe+dt/.7);busy=true}
  J.draw();if(busy&&vis)raf=requestAnimationFrame(tick);else{last=0;if(q<1&&!sharp){size(true);J.draw()}}}
const wake=()=>{if(!J)return;if(calm&&!g){const s=J.st;s.o=[goal,goal];s.h=[goal*hem,goal*hem];s.wipe=1;J.draw();return}if(!raf){last=0;if(sharp&&q<1)size();raf=requestAnimationFrame(tick)}};
function wear(i){if(!J||i===want)return;const s=J.st;s.cloth=s.cloth2;s.cloth2=want=i;s.wipe=0;$$('button',box).forEach((b,j)=>b.setAttribute('aria-pressed',j===i));wake()}
function set(o){goal=o;const v=o>.3;btn.textContent=v?'Close jacket':'Open jacket';btn.setAttribute('aria-pressed',v);cv.classList.toggle('pass',false);$('.in').inert=!v;hero.classList.toggle('shut',!v);wake()}
btn.addEventListener('click',()=>set(goal>.3?0:rest));
/* take hold of either front and pull */
const pt=e=>{const b=hero.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
hero.addEventListener('pointerdown',e=>{if(!J||e.button||e.target.closest('a,button,.cloths'))return;const [x,y]=pt(e),s=J.st,X=(x-s.W/2)/s.unit,k=X>0?1:0;if(Math.abs(X)<s.edge[k]-.12)return;g={k,x,y,o0:s.o[k],o:s.o[k],on:e.pointerType!=='touch'};if(g.on){hero.setPointerCapture(e.pointerId);cv.classList.add('on');wake()}g.id=e.pointerId});
hero.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const [x,y]=pt(e);if(!g.on){if(Math.abs(x-g.x)<8)return;g.on=true;hero.setPointerCapture(e.pointerId)}g.o=Math.max(0,Math.min(1.08,g.o0+(x-g.x)*(g.k?1:-1)/J.st.unit*1.05));g.moved=true;wake()});
const up=()=>{if(!g)return;const h=g;g=null;cv.classList.remove('on');if(h.moved){const o=J.st.o[h.k];set(o<.3?0:Math.max(rest,Math.min(1,o)))}else wake()};hero.addEventListener('pointerup',up);hero.addEventListener('pointercancel',up);
try{J=window.Jacket(cv)}catch(e){console.warn(e)}
if(J){size();if(!calm)hero.classList.add('shut');J.draw();if(calm)set(rest);else setTimeout(()=>set(rest),500);let w0=innerWidth,h0=0;addEventListener('resize',()=>{if(innerWidth===w0&&Math.abs(hero.clientHeight-h0)<90&&h0)return;w0=innerWidth;h0=hero.clientHeight;size();if(goal>.3)goal=rest;wake()});new IntersectionObserver(x=>{vis=x[0].isIntersecting;if(vis)wake()}).observe(hero);cv.addEventListener('webglcontextlost',()=>{cv.style.display='none';$('.cloths').style.display='none';J=null})}else{cv.style.display='none';$('.cloths').style.display='none'}
/* ---- garments sway on the rail ---- */
const ul=$('.rail ul'),li=$$('.rail li').map(e=>({e,a:0,v:0}));let sr=0,sl=0,sx=0;const swing=t=>{sr=0;const dt=Math.min(.034,(t-sl)/1000||.016);sl=t;let b=false;for(const o of li){o.v+=(-o.a*38-o.v*2.6)*dt;o.a+=o.v*dt;if(Math.abs(o.a)+Math.abs(o.v)>.02)b=true;else o.a=o.v=0;o.e.style.transform=o.a?`rotate(${o.a}deg)`:''}if(b)sr=requestAnimationFrame(swing);else sl=0},push=(o,v)=>{if(calm)return;o.v=Math.max(-26,Math.min(26,o.v+v));if(!sr)sr=requestAnimationFrame(swing)};
li.forEach(o=>o.e.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')push(o,e.movementX>=0?-13:13)}));ul.addEventListener('scroll',()=>{const d=ul.scrollLeft-sx;sx=ul.scrollLeft;li.forEach(o=>push(o,d*.35))},{passive:true});
new IntersectionObserver((x,ob)=>{if(x[0].isIntersecting){li.forEach((o,i)=>setTimeout(()=>push(o,16),i*70));ob.disconnect()}},{threshold:.2}).observe(ul);
/* ---- menu and form ---- */
const bg=$('.burger'),nav=$('#nav'),so=v=>{nav.classList.toggle('open',v);bg.setAttribute('aria-expanded',v)};bg.addEventListener('click',e=>{e.stopPropagation();so(!nav.classList.contains('open'))});
const dr=$$('.drop'),sd=(d,v)=>{d.classList.toggle('on',v);$('button',d).setAttribute('aria-expanded',v)};dr.forEach(d=>$('button',d).addEventListener('click',e=>{e.stopPropagation();const v=!d.classList.contains('on');dr.forEach(x=>sd(x,x===d&&v))}));
document.addEventListener('click',e=>{if(!nav.contains(e.target)){so(false);dr.forEach(d=>sd(d,false))}});nav.addEventListener('click',e=>{if(e.target.matches('a[href="#contact"]'))so(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'){so(false);dr.forEach(d=>sd(d,false))}});
$('form').addEventListener('submit',e=>{e.preventDefault();$('[role=status]').textContent='This is a preview, so nothing was sent. Please call 1 (800) 682-6803.'});
})();
