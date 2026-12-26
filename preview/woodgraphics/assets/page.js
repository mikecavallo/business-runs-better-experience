(()=>{const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* menu */
const nav=$('#nav'),bg=$('.burger'),sb=$('.sub>button'),shut=()=>{nav.classList.remove('on');bg.setAttribute('aria-expanded',false);sb.setAttribute('aria-expanded',false)};
bg.onclick=()=>bg.setAttribute('aria-expanded',nav.classList.toggle('on'));sb.onclick=()=>sb.setAttribute('aria-expanded',sb.getAttribute('aria-expanded')!='true');
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hasAttribute('data-x')){e.preventDefault();return}if(a||!e.target.closest('header'))shut()});addEventListener('keydown',e=>e.key=='Escape'&&shut());
/* sign directory */
const mk=$('#mk'),mc=$('#mc');$$('.dir button').forEach(b=>b.onclick=()=>{$$('.dir button').forEach(o=>o.setAttribute('aria-pressed',o==b));mk.src='assets/'+b.dataset.i+'.webp';mk.alt=mc.textContent=b.dataset.c});
/* gallery */
const G=[['Slash Creek',640,480],['First Flight Ridge',546,480],['Adams Point',747,560],['Linville',720,540],['Carlyle on the Sound',746,560],['Crossmoor',747,560],['Edwards Mill',747,560],['WRAL and Capitol Broadcasting Company',747,560],['Eliza Pool Park',640,480],['The Piedmont',969,560],['Inwood Forest',640,480],['Clarion Crossing',747,560],['GlaxoSmithKline',747,560],['Laurel Oaks',746,560],['Inverness',993,560],['222',420,560],['Cedar Grove',995,560]],road=$('.road'),view=$('#view'),vi=$('#view img');let at=0;
G.forEach(([n,w,h],i)=>{const b=document.createElement('button');b.innerHTML=`<img src="assets/s${i+1}.webp" alt="${n} sign" width="${w}" height="${h}" loading="lazy"><span>${n}</span>`;b.onclick=()=>{show(i);view.showModal()};road.append(b)});
const show=i=>{at=(i+G.length)%G.length;vi.src=`assets/s${at+1}.webp`;vi.alt=G[at][0]+' sign';$('#view p').textContent=G[at][0]};$('.x').onclick=()=>view.close();$('.pv').onclick=()=>show(at-1);$('.nx').onclick=()=>show(at+1);view.addEventListener('keydown',e=>{if(e.key=='ArrowRight')show(at+1);if(e.key=='ArrowLeft')show(at-1)});let sx=0;view.addEventListener('pointerdown',e=>sx=e.clientX);view.addEventListener('pointerup',e=>{const d=e.clientX-sx;if(Math.abs(d)>50)show(at+(d<0?1:-1))});
const ar=$$('.ar button'),ends=()=>{ar[0].disabled=road.scrollLeft<5;ar[1].disabled=road.scrollLeft>road.scrollWidth-road.clientWidth-5};ar.forEach(b=>b.onclick=()=>road.scrollBy({left:b.dataset.d*road.clientWidth*.7,behavior:still?'auto':'smooth'}));road.addEventListener('scroll',ends,{passive:true});ends();
$('form').onsubmit=e=>{e.preventDefault();$('.ok').textContent='This is a design preview, so nothing was sent. Please call Woodgraphics at 919.875.4235.'};
/* the slab */
const cv=$('#slab'),inp=$('#name'),say=$('#say'),TAG='So much more than wood',NM={redwood:'sandblasted in redwood',vcarved:'V-carved in gold on green',bronze:'cast in bronze',granite:'sandblasted into grey granite',hdpe:'cut into HDPE',trex:'cut into Trex'};
const S=new Carve.Slab(cv),mats=$$('.mats button');let mat='redwood',tm=0,on=0,q=0;
const clean=()=>inp.value.replace(/\s+/g,' ').trim()||TAG;
const go=anim=>{clearTimeout(tm);const t=clean();if(t==S.text&&mat==S.mat&&S.cut)return;cv.setAttribute('aria-label',`${t}, ${NM[mat]}`);say.textContent=`${t}, ${NM[mat]}`;anim&&!still?S.make(t,mat):S.set(t,mat)};
inp.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>go(1),420)};inp.onkeydown=e=>{if(e.key=='Enter'){go(1);inp.blur()}};
mats.forEach(b=>b.onclick=()=>{mat=b.dataset.m;mats.forEach(o=>o.setAttribute('aria-pressed',o==b));go(1)});
const light=e=>{const r=cv.getBoundingClientRect();S.light((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)};cv.addEventListener('pointermove',light);cv.addEventListener('pointerdown',light);
const start=()=>{S.size();S.set(clean(),mat);cv.style.backgroundImage='none';if(!still)S.sweep();
mats.forEach((b,i)=>setTimeout(()=>{const c=$('canvas',b),s=new Carve.Slab(c);s.plain=1;s.size();s.L={x:.25,y:-.5};s.set('W',b.dataset.m)},500+i*90))};
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth==lw)return;lw=innerWidth;clearTimeout(q);q=setTimeout(()=>{S.stop();S.size();S.set(clean(),mat)},160)});
(document.fonts&&document.fonts.load?Promise.race([document.fonts.load('700 60px Quattrocento'),new Promise(r=>setTimeout(r,4000))]):Promise.resolve()).then(start,start);window.S=S})();
