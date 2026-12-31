(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.addEventListener('click',e=>{const a=e.target.closest('a[data-stay]');if(a)e.preventDefault()});
const menu=$('.menu'),burger=$('.burger');
const shut=()=>{menu.classList.remove('on');burger.setAttribute('aria-expanded','false')};
burger.onclick=()=>{const o=menu.classList.toggle('on');burger.setAttribute('aria-expanded',o)};
const close=k=>$$('.has').forEach(h=>{if(h!=k){h.classList.remove('on');$('button',h).setAttribute('aria-expanded','false')}});
$$('.has').forEach(h=>{const b=$('button',h);b.onclick=()=>{const o=h.classList.toggle('on');b.setAttribute('aria-expanded',o);close(h)}});
document.addEventListener('click',e=>{if(!e.target.closest('.has'))close();if(!e.target.closest('.menu,.burger')||e.target.closest('.menu a[href^="#"]:not([data-stay])'))shut()});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){close();shut()}});
const F=[['Single header and double header two part frames','Our single header and double header style filter frames are a two part "L" design. These panels are fabricated from 26 gauge galvanized steel.'],['Integrated header four part frame','A four part panel that has a fully integrated header to eliminate the need of the normally required header wrap.'],['Box style two part frame','Our box style filter frames are a two part "L" design. These panels are fabricated from 26 gauge galvanized steel.'],['HEPA frames','Our HEPA frames are made from 18 gauge galvanized and galvannealed steel. These frames are a four part design and are fabricated to very tight tolerances.'],['Pre-filter type 8 frames','Single and two part pre-filter frames available in 16 gauge galvanized and stainless steel.'],['Custom frames','We also manufacture custom frames to your specifications.'],['Reinforced stiffening rib straps','We also produce 22 gauge galvanized steel straps with reinforced stiffening, for increased rigidity, strength and system protection.']];
const tl=$('.types'),pn=$('.type');let ft=-1;
F.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.role='tab';b.id='t'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls','type');b.textContent=f[0];b.onclick=()=>show(i);tl.append(b)});
const tb=$$('button',tl);
function show(i,fast){if(i==ft)return;ft=i;tb.forEach((b,k)=>{b.setAttribute('aria-selected',k==i);b.tabIndex=k==i?0:-1});pn.setAttribute('aria-labelledby','t'+i);const w=()=>{$('h3',pn).textContent=F[i][0];$('p',pn).textContent=F[i][1];pn.classList.remove('swap')};if(fast)w();else{pn.classList.add('swap');setTimeout(w,170)}}
show(0,true);
tl.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(ft+d+F.length)%F.length;show(n);tb[n].focus()}});
const msg=$('textarea');$('.type .btn').addEventListener('click',()=>{if(!msg.value||msg.dataset.auto){msg.value='I would like to ask about: '+F[ft][0]+'.';msg.dataset.auto=1}});msg.addEventListener('input',()=>delete msg.dataset.auto);
const G=[['g-fiber','4000 watt fiber laser',1000,667],['g-crane','HRB-1003ATC press brake',1000,881],['g-emk','Amada EM turret',1000,562],['g-die','Progressive stamping',680,1020],['g-weld2','Robotic welding',1000,667],['g-coil','Stamping, coil',680,1020],['g-co2','4000 watt CO2 laser',1000,667],['g-press','200 ton press',680,1020],['g-haas','Haas 4 axis',1000,667],['g-ware','Warehouse',1000,667],['g-stage','Staging area',1000,667]];
const sh=$('.shelf'),dl=$('.view'),vi=$('.view img'),vc=$('.view figcaption');let vn=0;
G.forEach((g,i)=>{const l=document.createElement('li');l.innerHTML=`<button type="button"><span class="ph"><img src="assets/${g[0]}.webp" width="${g[2]}" height="${g[3]}" alt="" loading="lazy"></span><span class="cap">${g[1]}</span></button>`;$('button',l).onclick=()=>{vn=i;put();dl.showModal()};sh.append(l)});
function put(){const g=G[vn];vi.src='assets/'+g[0]+'.webp';vi.alt=g[1];vc.textContent=g[1]}
const step=d=>{vn=(vn+d+G.length)%G.length;put()};
$('.pv').onclick=()=>step(-1);$('.nx').onclick=()=>step(1);$('.x').onclick=()=>dl.close();
dl.addEventListener('keydown',e=>{if(e.key=='ArrowRight')step(1);if(e.key=='ArrowLeft')step(-1)});
let sx=null;dl.addEventListener('pointerdown',e=>sx=e.clientX);dl.addEventListener('pointerup',e=>{if(sx!=null&&Math.abs(e.clientX-sx)>45)step(e.clientX<sx?1:-1);else if(e.target==$('.view figure'))dl.close();sx=null});vi.draggable=false;
const ar=$$('.arrows button'),upd=()=>{ar[0].disabled=sh.scrollLeft<8;ar[1].disabled=sh.scrollLeft>sh.scrollWidth-sh.clientWidth-8};
ar.forEach(b=>b.onclick=()=>sh.scrollBy({left:b.dataset.d*sh.clientWidth*.7,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));sh.addEventListener('scroll',upd,{passive:true});upd();
$('form').addEventListener('submit',e=>{e.preventDefault();$('.note').textContent='This is a design preview. Please contact General Metals at (919) 202-0100.'});
})();
