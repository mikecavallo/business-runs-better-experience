(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.addEventListener('click',e=>{const a=e.target.closest('[data-stay]');if(a)e.preventDefault()});
/* menu */
const nav=$('#nav'),bg=$('.burger'),menu=o=>{nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.firstChild.textContent=o?'Close':'Menu'};bg.onclick=()=>menu(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.closest('a'))menu(false)};addEventListener('keydown',e=>{if(e.key=='Escape'&&nav.classList.contains('open')){menu(false);bg.focus()}});
/* the wheel: one scene for every quarter turn */
const wheel=$('#wheel'),cv=$('canvas',wheel),cx=cv.getContext('2d'),view=$('#view'),sc=$$('.scene'),st=$$('.stops button'),N=sc.length,Q=Math.PI/2,STEP=Math.PI/48,F=[];let pos=0,goal=0,vel=0,drag=null,raf=0,last=0,cur=0;
const frame=i=>{if(!F[i]){F[i]=new Image;F[i].onload=()=>{F[i].ok=1;draw()};F[i].src=`assets/img/wheel-${String(i).padStart(2,0)}.webp`}return F[i]};
const late=()=>$$('[data-src]').forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')});
function draw(){const th=pos*Q,n=Math.round(th/STEP),i=((n%12)+12)%12;let f=F[i],rest=th-n*STEP;if(!f||!f.ok){f=F[0];rest=th%(Math.PI/4)}cx.clearRect(0,0,1040,697);if(f&&f.ok){cx.save();cx.translate(520,520);cx.rotate(rest);cx.drawImage(f,-520,-520);cx.restore()}
 sc.forEach((s,k)=>{let d=k-pos;d=((d+N/2)%N+N)%N-N/2;const on=Math.abs(d)<1.06;s.style.visibility=on?'visible':'hidden';if(on){s.style.zIndex=10-Math.round(d*3);s.style.transform=`translateX(${d*100}%)`;s.firstElementChild.firstElementChild.style.transform=`translateX(${-d*11}%) rotate(${Math.max(-1.2,Math.min(1.2,vel*.5))}deg) scale(1.03)`}});
 const c=((Math.round(pos)%N)+N)%N;if(c!=cur){cur=c;st.forEach((b,k)=>b.setAttribute('aria-pressed',k==c));sc.forEach((s,k)=>k==c?s.removeAttribute('aria-hidden'):s.setAttribute('aria-hidden',true));wheel.setAttribute('aria-valuenow',c+1);wheel.setAttribute('aria-valuetext',st[c].textContent);const r=st[c].parentNode;if(r.scrollWidth>r.clientWidth)r.scrollTo({left:st[c].offsetLeft-r.clientWidth/2+st[c].offsetWidth/2,behavior:calm?'auto':'smooth'})}}
function tick(t){const dt=Math.min(.032,(t-last)/1000||.016);last=t;if(!drag){vel+=((goal-pos)*26-vel*7.2)*dt;pos+=vel*dt;if(Math.abs(goal-pos)<.0006&&Math.abs(vel)<.002){pos=goal;vel=0;draw();raf=0;return}}else vel*=.9;draw();raf=requestAnimationFrame(tick)}
const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const go=g=>{late();goal=g;if(calm){pos=g;vel=0;draw()}else run()};
sc.forEach(s=>{const w=document.createElement('div');w.className='in';w.append(s.firstElementChild);s.prepend(w)});
frame(0);draw();
addEventListener('load',()=>{for(let i=1;i<12;i++)frame(i);late();if(!calm&&scrollY<80){const h=$('.scene[data-i="4"] img'),start=()=>{if(!drag&&goal==0&&pos==0&&scrollY<80){pos=-.62;vel=0;run()}};h.complete&&h.naturalWidth?start():h.addEventListener('load',start,{once:true})}});
st.forEach((b,k)=>b.onclick=()=>{let d=((k-goal)%N+N)%N;if(d>N/2)d-=N;go(goal+d)});
wheel.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();go(goal+d)}});
const hero=$('.hero'),centre=()=>{const r=wheel.getBoundingClientRect();return[r.left+r.width/2,r.top+r.width/2,r.width]},hit=e=>{if(e.target.closest('a,button'))return 0;const[x,y,w]=centre(),d=Math.hypot(e.clientX-x,e.clientY-y)/w;return d<.5};
const ang=e=>{const[x,y]=centre();return Math.atan2(e.clientY-y,e.clientX-x)};
hero.addEventListener('pointermove',e=>{if(!drag)hero.style.cursor=hit(e)?'grab':''});
hero.addEventListener('touchstart',e=>{const t=e.touches[0];if(hit({clientX:t.clientX,clientY:t.clientY,target:e.target})&&e.touches.length==1)e.preventDefault()},{passive:false});
hero.addEventListener('pointerdown',e=>{if(e.button)return;const w=hit(e);if(!w&&!e.target.closest('.view'))return;late();drag={w,a:ang(e),x:e.clientX,t:performance.now(),id:e.pointerId};if(w||e.pointerType=='mouse'){hero.setPointerCapture(e.pointerId);if(e.pointerType=='mouse')e.preventDefault()}hero.style.cursor='grabbing';run()});
hero.addEventListener('pointermove',e=>{if(!drag||e.pointerId!=drag.id)return;const t=performance.now();let d;if(drag.w){const a=ang(e);d=a-drag.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;drag.a=a;d/=Q}else{d=(drag.x-e.clientX)/hero.clientWidth;drag.x=e.clientX}pos+=d;vel=vel*.6+.4*d/Math.max(.008,(t-drag.t)/1000);drag.t=t});
const up=e=>{if(!drag||e.pointerId!=drag.id)return;drag=null;hero.style.cursor='';vel=Math.max(-5,Math.min(5,vel));goal=Math.round(pos+vel*.22);if(calm){pos=goal;vel=0;draw()}else run()};hero.addEventListener('pointerup',up);hero.addEventListener('pointercancel',up);
/* rooms */
const tb=$$('.tabs button'),pick=b=>tb.forEach(t=>{const o=t==b;t.setAttribute('aria-selected',o);t.tabIndex=o?0:-1;$('#'+t.getAttribute('aria-controls')).hidden=!o});
tb.forEach((b,i)=>{b.onclick=()=>pick(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=tb[(i+d+3)%3];pick(n);n.focus()}}});
$$('.room').forEach(r=>{const big=$('.big img',r);$$('.thumbs button',r).forEach(b=>b.onclick=()=>{$$('.thumbs button',r).forEach(x=>x.setAttribute('aria-pressed',x==b));big.src=$('img',b).getAttribute('src');big.alt=b.getAttribute('aria-label').replace('Show photo: ','');big.classList.remove('swap');void big.offsetWidth;big.classList.add('swap')})});
/* the Gracie */
const river=$('#river'),boat=$('#boat'),yr=$('#yr'),li=$$('#lg li');let bx=3,bg_=3,bv=0,br=0,bl=0,bd=0,seen=false,ph=0;
const place=()=>{const r=yr.getBoundingClientRect(),o=river.getBoundingClientRect().left,w=r.width-30;boat.style.transform=`translate(${r.left-o+15+w*bx/4}px,${calm?0:Math.sin(ph*1.5)*3}px)`;boat.style.setProperty('--heel',`${Math.max(-7,Math.min(7,bv*3))+(calm?0:Math.sin(ph)*1.1)}deg`)};
const mark=()=>{const k=Math.round(bg_);li.forEach((l,i)=>l.classList.toggle('now',i==k));yr.setAttribute('aria-valuetext',$('b',li[k]).textContent+', '+$('h3',li[k]).textContent)};
const sail=t=>{const dt=Math.min(.032,(t-bl)/1000||.016);bl=t;ph+=dt;bv+=((bg_-bx)*9-bv*5)*dt;bx+=bv*dt;place();br=seen?requestAnimationFrame(sail):0};
const to=v=>{bg_=Math.max(0,Math.min(4,v));yr.value=bg_;mark();if(calm){bx=bg_;place()}};
yr.oninput=()=>to(+yr.value);yr.onchange=()=>to(Math.round(yr.value));yr.onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();to(Math.round(bg_)+d)}};
li.forEach((l,i)=>l.onclick=()=>to(i));
boat.onpointerdown=e=>{boat.setPointerCapture(e.pointerId);bd={x:e.clientX,v:bg_};e.preventDefault()};boat.onpointermove=e=>{if(bd)to(bd.v+(e.clientX-bd.x)/(yr.clientWidth-30)*4)};boat.onpointerup=boat.onpointercancel=()=>{if(bd){bd=0;to(Math.round(bg_))}};
new IntersectionObserver(e=>{seen=e[0].isIntersecting&&!calm;if(seen&&!br){bl=performance.now();br=requestAnimationFrame(sail)}}).observe(river);place();addEventListener('resize',()=>{place();draw()});
/* gallery */
const lb=$('#lb'),gs=$$('.g');let gi=0;const show=i=>{gi=(i+gs.length)%gs.length;const m=$('img',gs[gi]),o=$('img',lb);o.src=m.src;o.alt=m.alt;o.width=m.naturalWidth||900;o.height=m.naturalHeight||600;$('p',lb).textContent=m.alt};gs.forEach((b,i)=>b.onclick=()=>{show(i);lb.showModal()});$('.prev',lb).onclick=()=>show(gi-1);$('.next',lb).onclick=()=>show(gi+1);$('.x',lb).onclick=()=>lb.close();lb.onclick=e=>{if(e.target==lb)lb.close()};lb.onkeydown=e=>{if(e.key=='ArrowRight')show(gi+1);if(e.key=='ArrowLeft')show(gi-1)};
/* blog and form */
$$('.rm').forEach(b=>b.onclick=()=>{const m=$('#'+b.getAttribute('aria-controls')),o=m.hidden;m.hidden=!o;b.setAttribute('aria-expanded',o);b.textContent=o?'Show less':'Read More'});
$('#cf').onsubmit=e=>{e.preventDefault();const m=$('.fm');m.textContent='This is a design preview. Please contact Captain Newton’s Inn at (910) 477-2743.';m.focus()}})();
