(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mb=$('#mb'),nav=$('#nav'),men=v=>{nav.classList.toggle('on',v);mb.textContent=v?'Close':'Menu';mb.setAttribute('aria-expanded',v)};mb.onclick=()=>men(!nav.classList.contains('on'));nav.onclick=e=>{if(e.target.closest('a'))men(false)};addEventListener('keydown',e=>{if(e.key=='Escape')men(false)});
const st=$('#stage'),cv=$('#cv');let a=null;const frame=(w,h)=>innerWidth>900?{span:Math.max(4.3,6.7*h/w),dx:.225,dy:.045}:{span:Math.max(3.95,4.05*h/w),dx:0,dy:0};
if(window.LL)try{a=LL(cv,{still,frame})}catch(e){a=null}
if(!a){const i=new Image;i.src='assets/drum.webp';i.alt=cv.getAttribute('aria-label');i.style.cssText='position:absolute;height:min(88%,640px);width:auto;top:54%;transform:translate(-50%,-50%);left:'+(innerWidth>900?72.5:50)+'%;max-width:none';cv.replaceWith(i);$('#spin').remove()}
else{let id=null,pa=0,pt=0,v=0;const an=e=>{const b=st.getBoundingClientRect(),[x,y]=a.geo();return Math.atan2(-(e.clientY-b.top-y),e.clientX-b.left-x)};
cv.addEventListener('pointerdown',e=>{if(e.button)return;id=e.pointerId;cv.setPointerCapture(id);pa=an(e);pt=e.timeStamp;v=0;a.hold(true);if(e.pointerType=='mouse')e.preventDefault()});
cv.addEventListener('pointermove',e=>{if(e.pointerId!=id)return;const n=an(e);let d=n-pa;d-=Math.round(d/6.28319)*6.28319;const dt=Math.max(4,e.timeStamp-pt)/1000;v=v*.6+d/dt*.4;pa=n;pt=e.timeStamp;a.spin(v)});
for(const t of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(t,()=>{if(id!=null){id=null;a.hold(false)}});
$('#spin').onclick=()=>a.boost();new ResizeObserver(()=>a.resize()).observe(st);new IntersectionObserver(([e])=>a.go(e.isIntersecting&&!document.hidden)).observe(st);document.addEventListener('visibilitychange',()=>a.go(!document.hidden&&st.getBoundingClientRect().bottom>0))}
const R=$$('.ctl input');R.forEach(i=>i.onchange=()=>a&&a.load(i.value));$$('.serv button').forEach(b=>b.onclick=()=>{const i=R.find(r=>r.value==b.dataset.l);i.checked=true;a&&a.load(i.value);scrollTo({top:0});i.focus({preventScroll:true})});
$('form').onsubmit=e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact Loyal Linen at 910-833-5885.'}})();
