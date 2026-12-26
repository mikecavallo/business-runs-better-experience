(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],H=document.documentElement;H.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:760px)');
// stage: every press brings in another Dane
const stage=$('.stage'),strip=$('.strip'),pack=$('.packwrap'),one=$('.one'),back=$('.back'),say=$('.stage .sr'),ctl=$('.ctl');let L=$$('.dane'),i=0,all=false;
// on phones a tall Dane fills the screen best, so Attie goes first, nose up at the headline
const order=()=>{L=$$('.dane');if(small.matches){const k=['attie'];L.sort((a,b)=>{const f=e=>{const n=k.indexOf(e.dataset.k);return n<0?9:n};return f(a)-f(b)})}L.forEach((d,n)=>{d.style.setProperty('--n',n);d.classList.toggle('first',n==0)})};
const cam=()=>{let x=0;if(small.matches)x=i*stage.clientWidth;else if(i){const d=L[i];x=Math.max(0,d.offsetLeft+d.offsetWidth+innerWidth*.035-stage.clientWidth)}strip.style.transform=`translateX(${-x}px)`;const cw=ctl.offsetWidth-60;L.forEach((d,n)=>d.classList.toggle('gone',!small.matches&&n<i&&d.offsetLeft+d.offsetWidth/2-d.lastChild.firstChild.length*innerHeight*.045-x<cw))};
const T=['One more','OK, one more','And another','Last one…','See them all'];
const draw=walk=>{L.forEach((d,n)=>{d.classList.toggle('in',n<=i);d.classList.remove('walk')});pack.hidden=!all;stage.classList.toggle('packon',all);stage.classList.toggle('moved',i>0&&!small.matches);back.hidden=!i;one.firstChild.textContent=all?'Start with one':T[i];
if(walk&&!calm){L[i].classList.add('walk')}cam();say.textContent=all?'All five Danes together':L[i].querySelector('figcaption').textContent+', '+(i+1)+' of '+L.length};
one.onclick=()=>{if(all){all=false;i=0;draw()}else if(i<L.length-1){i++;const m=L[i].querySelector('img');m.loading='eager';draw(true);if(L[i+1])L[i+1].querySelector('img').loading='eager'}else{all=true;draw()}};
back.onclick=()=>{if(all)all=false;else if(i)i--;draw()};
order();draw();L.slice(0,3).forEach(d=>d.querySelector('img').loading='eager');
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth==rw)return;rw=innerWidth;order();strip.style.transition='none';draw();requestAnimationFrame(()=>strip.style.transition='')});document.fonts&&document.fonts.ready.then(cam);
// photo wall: press a Dane, read about that Dane
const dlg=$('.dlg');$$('.tile').forEach(b=>b.onclick=()=>{const m=$('img',b),o=$('.dp img');o.src=m.src;o.alt=m.alt;$('.dp').classList.toggle('c',m.src.includes('stand-'));$('.dt').innerHTML=b.nextElementSibling.innerHTML;dlg.showModal();dlg.scrollTop=0});
$('.x').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target==dlg)dlg.close()};
// Cookie grows until that face fills the screen
const z=$('.zoom'),pin=$('.pin');let q=0;const zoom=()=>{q=0;const r=z.getBoundingClientRect(),t=r.height-innerHeight;if(r.bottom<-50||r.top>innerHeight+50)return;const p=Math.min(1,Math.max(0,(-r.top+innerHeight*.25)/(t*.72+innerHeight*.25)));pin.style.setProperty('--s',(.36+.64*p).toFixed(4));pin.style.setProperty('--o',Math.min(1,Math.max(0,(p-.72)/.24)).toFixed(3))};
if(!calm){addEventListener('scroll',()=>{q||(q=requestAnimationFrame(zoom))},{passive:true});zoom()}
// menu and concept-only links
const nav=$('nav'),bg=$('.burger'),shut=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='Menu'};bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu'};
addEventListener('keydown',e=>{if(e.key=='Escape')shut()});$$('nav a[href="#contact"]').forEach(a=>a.addEventListener('click',shut));
const to=$('.toast');let tm;const toast=t=>{to.textContent=t;to.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>to.classList.remove('on'),2600)};
$$('[data-x]').forEach(a=>a.onclick=e=>{e.preventDefault();toast('This page isn’t part of the concept.')});
$('.send').onclick=()=>toast('This form is part of the concept and doesn’t send anything.')})();
