(()=>{
const $=(s,r=document)=>r.querySelector(s),hero=$('.hero'),day=$('.day'),shade=$('.shade'),umbra=$('.umbra'),knob=$('.knob'),range=$('input',knob),grab=$('.grab'),pick=$('.pick');
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const PAIRS=[
 {t:['padthai','Pad Thai Noodle','Rice noodles stir fried with egg, cabbage, peanuts and scallions','$20 with shrimp'],s:['special','Luna Special Roll*','Octopus, yellowtail, tuna and asparagus, topped with salmon, red snapper, spicy mayo and sweet chili sauce','$19 for 10 pieces']},
 {t:['green','Green Curry','Coconut milk, bamboo, bell pepper, carrot, eggplant, broccoli, zucchini and basil leaves','$17 with chicken'],s:['sashimi','Sashimi Deluxe*','The chef’s choice of sashimi','$36 for 15 pieces']},
 {t:['kawsoi','Kaw Soi','Soft and crispy egg noodle, chicken, shrimp and broccoli in curry sauce','$20'],s:['tuna','Angry Tuna Roll*','Spicy tuna, avocado and crunchy, topped with tuna, spicy mayo, eel sauce and chili flake','$19 for 10 pieces']}];
const src=n=>`assets/${n}.webp`;
// the same scene twice: lit, and in the shadow
const night=day.cloneNode(true);night.className='world night';night.inert=true;night.querySelectorAll('[aria-live]').forEach(e=>e.removeAttribute('aria-live'));shade.append(night);
const la=[...day.querySelectorAll('a')],lb=[...night.querySelectorAll('a')];
la.forEach((a,i)=>{const on=(e,c,v)=>a.addEventListener(e,()=>lb[i].classList.toggle(c,v));on('pointerenter','hov',true);on('pointerleave','hov',false);on('focus','foc',a.matches(':focus-visible'));a.addEventListener('focus',()=>lb[i].classList.toggle('foc',a.matches(':focus-visible')));on('blur','foc',false)});
document.addEventListener('click',e=>{const a=e.target.closest('[data-stay]');if(a)e.preventDefault()});
// geometry: the shadow is one big circle, like Earth's in an eclipse
let W,H,R,cx,cy,pr,rest=.5,t=0,goal=0,raf=0;
function size(){W=hero.clientWidth;H=hero.clientHeight;const p=$('.plate',day);pr=p.offsetWidth/2;cx=p.offsetLeft+pr;cy=p.offsetTop+pr;const ph=W<821;R=ph?1700:Math.max(960,W*.7,H*1.05);const was=rest;rest=.5;
 if(ph){const a=$('.w1',day),b=$('.w2',day),gap=(a.offsetLeft+a.offsetWidth+b.offsetLeft)/2,arc=y=>R-Math.sqrt(R*R-(y-cy)**2),e=gap-arc(a.offsetTop+a.offsetHeight*.45);rest=(cx+pr+2-e)/(2*pr+4);hero.style.setProperty('--gap',Math.round(e+arc($('.order',day).offsetTop+26))+'px')}if(t===was&&t){t=goal=rest}
 for(const e of[shade,umbra])e.style.width=e.style.height=2*R+'px';night.style.width=W+'px';night.style.height=H+'px';
 Object.assign(grab.style,{left:cx-pr+'px',top:cy-pr+'px',width:2*pr+'px',height:2*pr+'px'});draw()}
const edge=()=>cx+pr+2-(2*pr+4)*t;
function draw(){const e=edge(),x=e,y=cy-R;shade.style.transform=umbra.style.transform=`translate3d(${x}px,${y}px,0)`;night.style.transform=`translate3d(${-x}px,${-y}px,0)`;
 const k=pr+(W<821?4:6);knob.style.transform=`translate3d(${Math.max(36,Math.min(W-36,e+R-Math.sqrt(R*R-k*k)))}px,${cy+k}px,0)`;range.value=Math.round(t*100);range.setAttribute('aria-valuetext',t<.08?'All '+cur().t[1]:t>.92?'All '+cur().s[1].replace('*',''):`${100-range.value}% ${cur().t[1]}, ${range.value}% ${cur().s[1].replace('*','')}`)}
function go(v,slow){goal=Math.max(0,Math.min(1,v));if(calm.matches){t=goal;return draw()}rate=slow||.24;if(!raf)raf=requestAnimationFrame(step)}
let rate=.24,last=0;
function step(now){const dt=Math.min(40,now-(last||now-16));last=now;t+=(goal-t)*(1-Math.pow(1-rate,dt/16.7));if(Math.abs(goal-t)<.0006){t=goal;raf=0;last=0}else raf=requestAnimationFrame(step);draw()}
// drag anywhere on the plate or the knob; tap to send the shadow there
let held=null;
function down(e){if(e.button)return;held={id:e.pointerId,x:e.clientX,t:goal,moved:false};e.currentTarget.setPointerCapture(e.pointerId);grab.classList.add('held')}
function move(e){if(!held||e.pointerId!==held.id)return;const d=e.clientX-held.x;if(Math.abs(d)>3)held.moved=true;if(held.moved)go(held.t-d/(2*pr),.45)}
function up(e){if(!held||e.pointerId!==held.id)return;if(!held.moved&&e.type==='pointerup'&&e.currentTarget===grab){const x=e.clientX-hero.getBoundingClientRect().left;go((cx+pr-x)/(2*pr),.1)}else if(held.moved&&W<821&&Math.abs(goal-rest)<.15)go(rest,.12);held=null;grab.classList.remove('held')}
for(const el of[grab,knob]){el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
range.addEventListener('input',()=>go(range.value/100));
range.addEventListener('keydown',e=>{const s={ArrowLeft:.1,ArrowDown:.1,ArrowRight:-.1,ArrowUp:-.1}[e.key];if(s!==undefined){e.preventDefault();go(goal+s)}});
// dishes
let n=0,turn=0;const cur=()=>PAIRS[n];
function words(){for(const w of[day,night])for(const[c,k]of[['.d1','t'],['.d2','s']]){const d=$(c,w),q=cur()[k];$('h2',d).textContent=q[1];$('.what',d).textContent=q[2];$('.price',d).textContent=q[3]}[...pick.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n))}
const ready=s=>{const i=new Image;i.src=s;return i.decode().catch(()=>{})};
async function serve(i){if(i===n)return;const my=++turn;n=i;words();draw();await Promise.all([ready(src(cur().t[0])),ready(src(cur().s[0]))]);if(my!==turn)return;
 for(const[w,k]of[[day,'t'],[night,'s']]){const old=$('.plate img:last-of-type',w),im=new Image;im.alt='';im.src=src(cur()[k][0]);old.after(im);
  if(calm.matches)old.remove();else im.animate([{opacity:0,transform:'rotate(-50deg) scale(1.06)'},{opacity:1,offset:.45},{opacity:1,transform:'none'}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'}).finished.then(()=>{while(im.previousElementSibling&&im.previousElementSibling.tagName==='IMG')im.previousElementSibling.remove()})}}
PAIRS.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`${p.t[1]} and ${p.s[1].replace('*','')}`);b.title=b.getAttribute('aria-label');for(const q of[p.t,p.s]){const m=new Image;m.alt='';m.src=`assets/${q[0]}-s.webp`;b.append(m)}b.onclick=()=>serve(i);pick.append(b)});
words();
// steam rises from the hot dish only; the shadow side is cold. Drifting noise, drawn small and softened.
const cv=document.createElement('canvas');$('.plate',day).append(cv);const g=cv.getContext('2d'),SW=96,SH=102;cv.width=SW;cv.height=SH;const px=g.createImageData(SW,SH),L=new Float32Array(4096).map(()=>Math.random());
const ns=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,h=y-j,u=f*f*(3-2*f),v=h*h*(3-2*h),q=(a,b)=>L[(a&63)|((b&63)<<6)];return(q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v};
for(let i=0;i<px.data.length;i+=4){px.data[i]=255;px.data[i+1]=250;px.data[i+2]=240}
let seen=true,lt=0;new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)requestAnimationFrame(steam)}).observe(hero);
function steam(now){if(!seen||calm.matches)return;requestAnimationFrame(steam);if(now-lt<32)return;lt=now;const T=now*.00062;let k=3;
 for(let y=0;y<SH;y++){const v=y/SH,rise=Math.min(1,Math.max(0,(v-.02)/.34))*Math.min(1,Math.max(0,(.74-v)/.26));for(let x=0;x<SW;x++,k+=4){const u=x/SW,side=Math.exp(-(((u-.44)/.21)**2));if(rise*side<.02){px.data[k]=0;continue}
  const w=ns(u*3+9,v*2.6+T*1.1)-.5,n=ns(u*7+w*3.4,v*2.5+T*2+w)*.68+ns(u*15+w*5,v*5+T*3.4)*.32,a=Math.max(0,n-.44)/.4;px.data[k]=Math.min(1,a*a*1.5)*rise*side*205}}
 g.putImageData(px,0,0)}
addEventListener('resize',size);
Promise.all([ready(src(PAIRS[0].t[0])),ready(src(PAIRS[0].s[0])),document.fonts?document.fonts.ready:0]).then(()=>{$('.plate img',day).src=src(PAIRS[0].t[0]);$('.plate img',night).src=src(PAIRS[0].s[0]);size();hero.classList.add('on');setTimeout(()=>{if(!held&&goal===0)go(rest,.055)},450)});
window.__luna={get t(){return t},get n(){return n},get rest(){return rest},go,serve};
})();
