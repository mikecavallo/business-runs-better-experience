(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const burger=$('.burger'),nav=$('#nav'),menu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',nav.classList.contains('open'))};
burger.onclick=()=>menu();nav.onclick=()=>menu(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('[data-stay]');if(a)e.preventDefault()});
// class list
const rows=$$('.day li'),count=$('.count'),show=f=>{let n=0;rows.forEach(r=>{const on=!f||r.dataset.k.includes(f);r.hidden=!on;n+=on});$$('.day').forEach(d=>d.hidden=!d.querySelector('li:not([hidden])'));$$('.pick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));count.textContent=n+(f==='z'?' class times a week on Zoom':f==='b'?' class times a week for beginners':' class times a week')};
$$('.pick button').forEach(b=>b.onclick=()=>show(b.dataset.f));show('');const today=$(`.day[data-d="${new Date().getDay()}"] h3`);if(today)today.insertAdjacentHTML('beforeend',' <span>today</span>');
// the penny: light and quick, moved by plain CSS transforms
const stage=$('#stage'),penny=$('#penny'),coin=$('#coin'),belly=$('#belly'),mark=$('#mark'),word=$('#try');let seen=false,run=false,t0=0,fly=null,best=0,n=0;const PER=3600;window.__penny={draws:0,get flying(){return!!fly}};
const breath=t=>still?.6:.5-.5*Math.cos(t/PER*Math.PI*2);
if(still)word.textContent='Toss the penny.';
const say=i=>still?(i>=12?'One foot! The real one is done lying down, no hands.':i+' inches. Toss it again.'):i>=12?'One foot! The real one is done lying down, no hands.':i>9?i+' inches. So close.':i>5?i+' inches. Wait for the fullest breath.':i+(i===1?' inch':' inches')+'. Tap when the breath is full.';
function put(b,up,rot){const lift=b*26;belly.style.transform=`scaleY(${1+b*.13})`;penny.style.transform=`translate3d(0,${-lift-up}px,0)`;coin.style.transform=`rotateX(${68+rot}deg)`;penny.style.setProperty('--h',Math.min(1,up/220));window.__penny.draws++}
function loop(t){if(!seen||document.hidden){run=false;return}const b=breath(t);let up=0,rot=0;if(fly){const k=(t-fly.t)/fly.d;if(k>=1){const i=fly.i;fly=null;word.textContent=say(i);if(i>best){best=i;mark.style.bottom=i/12*100+'%';mark.classList.add('on')}}else{up=Math.max(0,4*k*(1-k)*fly.h+(fly.b-b)*26*(1-k));rot=k*360*fly.turns}}put(b,up,rot);requestAnimationFrame(loop)}
const go=()=>{if(!run&&seen&&!document.hidden){run=true;requestAnimationFrame(loop)}};
function toss(){if(fly)return;const t=performance.now(),rule=$('.rule').clientHeight;let b=breath(t),i;if(still){i=[6,9,12][n++%3];word.textContent=say(i);best=Math.max(best,i);mark.style.bottom=best/12*100+'%';mark.classList.add('on');return}
 i=Math.min(12,Math.max(1,Math.round(1+11.6*Math.pow(b,1.5))));const h=i/12*rule;fly={t,i,h,b,d:330+Math.sqrt(h)*21,turns:Math.max(1,Math.round(i/2.4))};word.textContent='Up it goes.';go()}
penny.onclick=$('#toss').onclick=toss;put(breath(0),0,0);if(!still)new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(stage);document.addEventListener('visibilitychange',go);
$('#form').onsubmit=e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact The Magic Tortoise at 919-360-6419.'};
})();
