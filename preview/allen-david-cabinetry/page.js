(()=>{const m=document.querySelector('.menu'),n=document.getElementById('nav');
const set=o=>{n.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'};
m.onclick=()=>set(!n.classList.contains('open'));addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){set(false);m.focus()}});
document.addEventListener('click',e=>{if(e.target.closest('[data-stay]'))e.preventDefault();if(!e.target.closest('.head')&&n.classList.contains('open'))set(false)});
// services: the illustrated kitchen moves to the part each service touches
const st=document.getElementById('stage'),im=st.querySelector('img'),li=[...document.querySelectorAll('#svc li')],AR=3000/1641;let cur=-1;
const aim=()=>{if(cur<0)return;const [a,b,c,d]=li[cur].firstElementChild.dataset.r.split(',').map(Number),W=st.clientWidth,H=st.clientHeight,k=Math.max(W,H*AR),w=k,h=k/AR;
let s=Math.min(W/((c-a)*w),H/((d-b)*h));s=Math.max(1,Math.min(s,3000*1.5/w));const cl=(v,lo)=>Math.min(0,Math.max(lo,v));
im.style.width=w+'px';im.style.height=h+'px';im.style.transform=`translate(${cl(W/2-(a+c)/2*w*s,W-w*s)}px,${cl(H/2-(b+d)/2*h*s,H-h*s)}px) scale(${s})`};
const show=i=>{if(i===cur)return;cur=i;li.forEach((l,k)=>{l.classList.toggle('on',k===i);l.firstElementChild.setAttribute('aria-pressed',k===i)});aim()};
li.forEach((l,i)=>{const b=l.firstElementChild;b.onclick=()=>{hold=Date.now()+900;show(i)};b.onfocus=()=>{if(b.matches(':focus-visible'))show(i)};l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(i)})});
let hold=0;const follow=()=>{if(innerWidth>900||Date.now()<hold)return;const y=st.getBoundingClientRect().bottom+(innerHeight-st.getBoundingClientRect().bottom)*.35;let k=-1;li.forEach((l,i)=>{if(l.getBoundingClientRect().top<y)k=i});if(k>=0)show(k)};
addEventListener('scroll',follow,{passive:true});new ResizeObserver(()=>{im.style.transition='none';aim();im.offsetWidth;im.style.transition=''}).observe(st);show(0);
// photo viewer: every photo whole
const V=document.getElementById('view'),vi=V.querySelector('img'),ph=[...document.querySelectorAll('.ph')];let n0=0,from;
const put=i=>{n0=(i+ph.length)%ph.length;const s=ph[n0].querySelector('img');vi.src=s.currentSrc||s.src;vi.alt=s.alt;vi.width=s.getAttribute('width');vi.height=s.getAttribute('height')};
ph.forEach((b,i)=>{b.setAttribute('aria-label','Open photo: '+b.querySelector('img').alt);b.onclick=()=>{from=b;put(i);V.showModal()}});
V.querySelector('.x').onclick=()=>V.close();V.querySelector('.pv').onclick=()=>put(n0-1);V.querySelector('.nx').onclick=()=>put(n0+1);V.onclose=()=>from&&from.focus({preventScroll:true});
V.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')put(n0-1);if(e.key==='ArrowRight')put(n0+1)});let sx=null;
V.addEventListener('pointerdown',e=>sx=e.clientX);V.addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>45)put(n0+(d<0?1:-1));else if(e.target===V)V.close()});
})();
