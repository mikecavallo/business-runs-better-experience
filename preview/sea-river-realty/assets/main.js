(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* the sentence: pick a job, see a home */
const T={manage:'Personalized management of your vacation homes or investment properties.',rent:'A wide range of both furnished and unfurnished corporate, vacation or long-term rentals.',buy:'All types of real estate transactions, from buying and selling to personalized management of your vacation homes or investment properties.',sell:'All types of real estate transactions, from buying and selling to personalized management of your vacation homes or investment properties.'},say=$('.pic p');
$$('.ask span').forEach(b=>{b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}};b.onclick=()=>{if(b.getAttribute('aria-pressed')==='true')return;$$('.ask span').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.pic img').forEach(i=>{const n=i.dataset.k===b.dataset.k,o=i.classList.contains('on');i.classList.toggle('was',o&&!n);i.classList.toggle('on',n)});say.textContent=T[b.dataset.k]}});
/* homes ride the water */
const s=$('.strip'),li=[...s.children],path=$('.ride path'),box=$('.ride');let g=null,t=0,raf=0,seen=false,wake=0,lastS=0;
const wave=(x,w)=>{const A=(innerWidth<861?14:24)+wake;return Math.sin(x/w*7.5+t*.9)*A+Math.sin(x/w*13-t*.6)*A*.3};
const draw=()=>{const w=innerWidth,H=box.offsetHeight,y0=H*.74;li.forEach(l=>{const x=l.offsetLeft-s.scrollLeft+l.offsetWidth/2;if(x<-600||x>w+600)return;const y=wave(x,w),r=(wave(x+40,w)-wave(x-40,w))/80;l.style.transform=`translateY(${y.toFixed(1)}px) rotate(${Math.max(-.045,Math.min(.045,r*.5)).toFixed(4)}rad)`});
let d=`M0 ${H}V${(y0+wave(0,w)).toFixed(1)}`;for(let x=0;x<=w+30;x+=30)d+=`L${x} ${(y0+wave(x,w)).toFixed(1)}`;path.setAttribute('d',d+`V${H}Z`)};
let last=0;const loop=n=>{raf=0;const dt=last?Math.min(.05,(n-last)/1000):.016;last=n;t+=dt;const v=Math.abs(s.scrollLeft-lastS);lastS=s.scrollLeft;wake+=(Math.min(16,v*.8)-wake)*.08;draw();if(seen&&!document.hidden)raf=requestAnimationFrame(loop)};
const go=()=>{if(seen&&!raf&&!still&&!document.hidden){last=0;raf=requestAnimationFrame(loop)}};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()},{rootMargin:'100px'}).observe(box);document.addEventListener('visibilitychange',go);addEventListener('resize',draw);addEventListener('load',draw);draw();if(still)s.addEventListener('scroll',draw,{passive:true});
$$('.arrows button').forEach(b=>b.onclick=()=>s.scrollBy({left:(li[0].offsetWidth+30)*b.dataset.d,behavior:still?'auto':'smooth'}));
s.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;g={x:e.clientX,s:s.scrollLeft};s.setPointerCapture(e.pointerId);s.classList.add('held')});
s.addEventListener('pointermove',e=>{if(g)s.scrollLeft=g.s-(e.clientX-g.x)});const up=()=>{g=null;s.classList.remove('held')};s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);
$$('[data-ph]').forEach(x=>x.addEventListener('click',e=>e.preventDefault()));
const bg=$('.burger'),mn=$('#menu');bg.onclick=()=>bg.setAttribute('aria-expanded',mn.classList.toggle('open'));mn.querySelectorAll('a:not([data-ph])').forEach(x=>x.addEventListener('click',()=>{mn.classList.remove('open');bg.setAttribute('aria-expanded',false)}));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').innerHTML='This is a design preview. Please contact Sea River Realty at <span style="white-space:nowrap">910-520-1815.</span>'});
})();
