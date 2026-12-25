(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,A='assets/';
const go=(c,o)=>{try{return engrave(c,o)}catch(e){return null}};
if(!go($('#town'),{tone:A+'town-tone.webp',color:A+'town.webp',ink:[.09,.2,.27],paper:[.984,.988,.992],area:$('.hero'),pitch:w=>w>900?5.2:4,
 place:(W,H,r)=>{const w=W>960?Math.max(W,H*.66*r):Math.max(W*1.9,620),h=w/r;return[-(w-W)*(W>960?.6:.66),H-h,w,h]},spot:(W,H,R,k)=>[R[0]+R[2]*(.08+.52*k*(2-k)),R[1]+R[3]*.48]}))$('.hero').classList.add('flat');
if(!go($('#river'),{dark:1,tone:A+'river-tone.webp',color:A+'river.webp',ink:[.9,.6,.3],paper:[.051,.09,.129],pitch:w=>w>900?5.2:4,
 place:(W,H,r)=>{const w=Math.max(W,H*r),h=w/r;return[-(w-W)*.42,H-h,w,h]},spot:(W,H,R,k)=>[W*(.2+.4*k),H*.75]}))$('#contact').classList.add('flat');
/* ruled lines that open into a guilloche band */
const rows=$$('.row').map((el,i)=>({el,c:el.querySelector('canvas'),i,k:0,to:0,ph:0}));let raf=0,last=0;
function paint(r){const c=r.c,w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio||1,2);if(c.width!==(w*d|0)||c.height!==(h*d|0)){c.width=w*d;c.height=h*d}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.lineWidth=1;const N=11,f=[3,5,2][r.i],L=w>900?150:104;
 for(let n=0;n<N;n++){const u=n/(N-1)-.5,p=n/N*Math.PI*2;g.beginPath();for(let x=0;x<=w+4;x+=4){const a=x/L*Math.PI*2,env=.55+.45*Math.cos(a/f+r.i);const y=h/2+u*22*(1-r.k)+r.k*(h*.45)*env*Math.sin(a*.5+p+r.ph)*Math.cos(a*.25*(1+r.i*.5)+p*.5-r.ph*.6);x?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle=n%3===1?'#0b6fa4':'#17323f';g.globalAlpha=.42+.4*r.k;g.stroke()}}
function tick(t){raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;let more=false;for(const r of rows){if(still)r.k=r.to;else{r.k+=(r.to-r.k)*(1-Math.exp(-dt*4.5));if(r.to)r.ph+=dt*.5}if(Math.abs(r.to-r.k)>.002||(r.to&&!still))more=true;paint(r)}if(more)raf=requestAnimationFrame(tick)}
const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}},open=r=>{rows.forEach(q=>q.to=q===r?1:0);wake()};
if(matchMedia('(hover:hover)').matches)rows.forEach(r=>{r.el.addEventListener('pointerenter',()=>open(r));r.el.addEventListener('pointerleave',()=>open(null))});
else new IntersectionObserver(e=>e.forEach(x=>{const r=rows.find(q=>q.el===x.target);r.to=x.isIntersecting?1:0;wake()}),{rootMargin:'-38% 0px -38% 0px'}).observe(rows[0].el),rows.slice(1).forEach(r=>new IntersectionObserver(e=>{r.to=e[0].isIntersecting?1:0;wake()},{rootMargin:'-38% 0px -38% 0px'}).observe(r.el));
rows.forEach(r=>{r.el.addEventListener('focusin',()=>open(r));r.el.addEventListener('focusout',()=>open(null))});
addEventListener('resize',wake);wake();
/* menus */
const bg=$('.burger'),mn=$('#menu'),drops=$$('.drop button'),shut=x=>drops.forEach(b=>b!==x&&b.setAttribute('aria-expanded',false));
bg.onclick=()=>bg.setAttribute('aria-expanded',mn.classList.toggle('open'));
drops.forEach(b=>b.onclick=()=>{shut(b);b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')});
mn.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{shut();mn.classList.remove('open');bg.setAttribute('aria-expanded',false)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});document.addEventListener('click',e=>{if(!e.target.closest('.drop'))shut()});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').innerHTML='This is a design preview. Please contact Joseph E. Betts at <span style="white-space:nowrap">(910) 762-2080.</span>'});
})();
