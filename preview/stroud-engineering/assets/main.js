(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cv=$('#model'),land=$('#land'),stage=$('.stage'),arts=$$('article'),rail=$$('.rail a'),wide=matchMedia('(min-width:961px)');
let api=null;try{api=site(cv)}catch(e){}
let cur=-1;const set=n=>{if(n===cur)return;cur=n;api&&api.stage(n);land.classList.toggle('dusk',n===7);land.classList.toggle('deep',n===6);stage.classList.toggle('moved',n>0);rail.forEach(a=>a.setAttribute('aria-current',+a.dataset.n===n));place()};
const place=()=>{if(!api)return;const w=wide.matches;api.shift(w?(cur>0?.24:.27):0,w?(cur>0?.04:-.12):0)};
const read=()=>{const line=wide.matches?innerHeight*.62:innerHeight*.66;let n=0;for(const a of arts)if(a.getBoundingClientRect().top<line)n=+a.dataset.n;set(n)};
let q=0;addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;read()})},{passive:true});addEventListener('resize',()=>{place();read()});read();
cv.tabIndex=0;cv.addEventListener('keydown',e=>{const d={ArrowLeft:-1.2,ArrowRight:1.2}[e.key];if(d&&api){e.preventDefault();api.turn(d)}});
const bg=$('.burger'),mn=$('#menu'),drops=$$('.drop button'),shut=x=>drops.forEach(b=>b!==x&&b.setAttribute('aria-expanded',false));
bg.onclick=()=>bg.setAttribute('aria-expanded',mn.classList.toggle('open'));
drops.forEach(b=>b.onclick=()=>{shut(b);b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')});
mn.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{shut();mn.classList.remove('open');bg.setAttribute('aria-expanded',false)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});document.addEventListener('click',e=>{if(!e.target.closest('.drop'))shut()});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#ok').innerHTML='This is a design preview. Please contact Stroud Engineering at <span style="white-space:nowrap">910-815-0775.</span>'});
})();
