(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// work
const W=[["home","g-c03",640,640,"White surface with a marbled vein"],["home","g-c06",640,640,"Outdoor kitchen, bar and fireplace"],["home","g-c05",640,640,"Bar top with a wood grain finish"],["home","g-c09",507,640,"Bar top with leather stools"],["home","g-c14",640,640,"Glass and shell surface"],["home","g-c11",640,640,"Counter with shell and glass"],["home","g-c01",861,640,"Couture sign wall"],["home","g-c07",640,640,"Driveway with a tile pattern"],["home","g-c04",640,640,"Outdoor kitchen and stone fireplace"],["home","g-c02",851,640,"Outdoor bar with stools"],["home","g-c15",640,640,"Concrete frame around wood drawers"],["home","g-c10",640,640,"Outdoor counters on stone"],["home","g-c13",640,640,"Edge of a wood grain top"],["home","g-c16",640,640,"Slim outdoor bar"],["home","g-c12",640,640,"Outdoor bar on stone"],["home","g-c17",474,640,"Concrete corner detail"],["home","g-c08",640,640,"Wood grain surface"],["home","g-c18",851,640,"Outdoor kitchen by the water"],["comm","w-floor2",962,640,"Blue meeting room floor"],["comm","w-floor3",853,640,"Mermaid floor in a seafood market"],["top","w-kitchen1",480,640,"Kitchen island and counters"],["top","w-kitchen3",853,640,"Long kitchen island with a waterfall end"],["top","w-kitchen2",853,640,"Kitchen island with a waterfall end"],["sink","w-bath1",640,640,"Double vanity with a trough sink"],["sink","w-bath2",480,640,"Teal sink with a slot drain"],["sink","w-bath3",853,640,"Round sink formed into the counter"],["sink","w-bath4",641,640,"Sink and counters at two heights"],["fire","w-fire1",853,640,"Fireplace surround with glass and stone"],["floor","w-floor1",480,640,"Deep blue floor"],["pool","w-out1",853,640,"Curved pool deck"],["pool","w-out2",853,640,"Pool deck and steps"]];
const run=$('#run'),rb=$$('.rooms button');
run.innerHTML=W.map((w,i)=>`<button type="button" data-i="${i}" aria-label="Open photo: ${w[4]}"><img src="assets/${w[1]}.webp" width="${w[2]}" height="${w[3]}" alt="${w[4]}" loading="lazy" draggable="false"></button>`).join('');
const cards=$$('button',run),pad=()=>parseFloat(getComputedStyle(run).paddingLeft);
let aim=null;
rb.forEach(b=>b.addEventListener('click',()=>{const c=cards[W.findIndex(w=>w[0]===b.dataset.g)];aim=b.dataset.g;mark(aim);run.scrollTo({left:c.offsetLeft-run.offsetLeft-pad(),behavior:calm?'auto':'smooth'});setTimeout(()=>aim=null,900)}));
const mark=g=>rb.forEach(b=>{const on=b.dataset.g===g;if(on&&!b.classList.contains('on')){const p=b.parentNode;p.scrollTo({left:b.offsetLeft-p.offsetLeft-24,behavior:calm?'auto':'smooth'})}b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
run.addEventListener('scroll',()=>{if(aim)return;const end=run.scrollLeft+run.clientWidth>=run.scrollWidth-4;const x=run.scrollLeft+pad()+run.clientWidth*.25+run.offsetLeft;let k=0;cards.forEach((c,i)=>{if(c.offsetLeft<=x)k=i});mark(end?'pool':W[k][0])},{passive:true});
let sx=0,sl=0,on=false,moved=false,v=0,lx=0,raf;
run.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;on=true;moved=false;sx=lx=e.clientX;sl=run.scrollLeft;v=0;cancelAnimationFrame(raf)});
addEventListener('pointermove',e=>{if(!on)return;const d=e.clientX-sx;if(Math.abs(d)>6&&!moved){moved=true;run.classList.add('drag')}if(moved){run.scrollLeft=sl-d;v=.7*v+.3*(lx-e.clientX);lx=e.clientX}});
addEventListener('pointerup',()=>{if(!on)return;on=false;run.classList.remove('drag');if(moved&&!calm){const go=()=>{v*=.94;run.scrollLeft+=v;if(Math.abs(v)>.4)raf=requestAnimationFrame(go)};go()}});
// viewer
const dlg=$('#view'),vi=$('img',dlg),vc=$('figcaption',dlg);let n=0,from;
const put=i=>{n=(i+W.length)%W.length;vi.src=`assets/${W[n][1]}.webp`;vi.alt=vc.textContent=W[n][4]};
const go=d=>{vi.className=d>0?'l':'r';setTimeout(()=>{vi.style.transition='none';vi.className=d>0?'r':'l';put(n+d);const s=()=>{vi.offsetWidth;vi.style.transition='';vi.className=''};vi.decode?vi.decode().then(s,s):s()},calm?0:150)};
run.addEventListener('click',e=>{if(moved){moved=false;return}const c=e.target.closest('button');if(!c)return;from=c;put(+c.dataset.i);dlg.showModal();document.documentElement.style.overflow='hidden'});
$('.x',dlg).onclick=()=>dlg.close();$('.pv',dlg).onclick=()=>go(-1);$('.nx',dlg).onclick=()=>go(1);
dlg.addEventListener('close',()=>{document.documentElement.style.overflow='';from&&from.focus({preventScroll:true})});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
let tx=null;dlg.addEventListener('pointerdown',e=>tx=e.target.closest('button')?null:e.clientX);dlg.addEventListener('pointerup',e=>{if(tx===null)return;const d=e.clientX-tx;if(Math.abs(d)>40)go(d<0?1:-1);tx=null});
// menu
const top_=$('.top'),nav=$('#nav'),bg=$('.burger'),has=$$('.has');
const setSub=(l,o)=>{l.classList.toggle('open',o);$('button',l).setAttribute('aria-expanded',o)};
const setNav=o=>{nav.style.setProperty('--nt',Math.max(0,top_.getBoundingClientRect().bottom)+'px');nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''};
bg.onclick=()=>setNav(!nav.classList.contains('open'));
has.forEach(l=>{$('button',l).onclick=()=>{const o=!l.classList.contains('open');has.forEach(x=>setSub(x,false));setSub(l,o)};l.addEventListener('focusout',e=>{if(innerWidth>1180&&!l.contains(e.relatedTarget))setSub(l,false)})});
addEventListener('keydown',e=>{if(e.key==='Escape'){has.forEach(x=>setSub(x,false));if(nav.classList.contains('open')){setNav(false);bg.focus()}}});
document.addEventListener('click',e=>{if(!e.target.closest('.has'))has.forEach(x=>setSub(x,false))});
nav.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;setNav(false);has.forEach(x=>setSub(x,false));document.activeElement.blur();nav.classList.add('hush');if(a.dataset.go)$(`.rooms [data-g=${a.dataset.go}]`).click()});
nav.addEventListener('pointerleave',()=>nav.classList.remove('hush'));
matchMedia('(min-width:1181px)').addEventListener('change',()=>setNav(false));
// before and after: one seam moves through all four photos
const ba=$('.ba'),row=$('#ba'),bar=$('#bar');let hold=false;
const seam=v=>{v=Math.min(100,Math.max(0,v));ba.style.setProperty('--x',v+'%');bar.value=v};
bar.addEventListener('input',()=>seam(+bar.value));
const track=e=>{const f=e.target.closest&&e.target.closest('figure>div')||row.cur;if(!f)return;row.cur=f;const r=f.getBoundingClientRect();seam((e.clientX-r.left)/r.width*100)};
row.addEventListener('pointerdown',e=>{hold=true;track(e)});
row.addEventListener('pointermove',e=>{if(hold||e.pointerType==='mouse')track(e)});
['pointerup','pointercancel'].forEach(t=>addEventListener(t,()=>hold=false));
// about: the shop photo follows the line being read
const li=$$('.pad-steps li'),st=$$('.pad-stage img');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=li.indexOf(e.target);li.forEach((l,k)=>l.classList.toggle('on',k===i));st.forEach((l,k)=>l.classList.toggle('on',k===i))}}),{rootMargin:innerWidth>820?'-50% 0px -50% 0px':'-72% 0px -28% 0px'});
li.forEach(l=>io.observe(l));
// form (preview only: nothing is sent or stored)
const form=$('#form'),m=form.elements.m;let auto=m.value;
$$('input[name=w]',form).forEach(r=>r.addEventListener('change',()=>{if(m.value===auto||!m.value.trim()){auto=m.value=`I'm thinking about ${r.value}.`}}));
form.addEventListener('submit',e=>{e.preventDefault();$('#done').textContent="This is a design preview. Please contact Mann's Creative Designs at (910) 617-6531."});
})();
