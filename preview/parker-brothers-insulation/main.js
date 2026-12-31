(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)');
const nav=$('#nav'),bg=$('.burger'),menu=o=>{nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>menu(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);bg.focus()}});
const T=['A lot of damage can come from an area that is plagued with this type of moisture issues.',
'Mold remediation is included, whether it be a conditioned crawl space or a traditional crawlspace.',
'The crawlspace is tightly sealed at all exterior foundation vents, water pipes and wiring.',
'The foundation walls are insulated with an R-10 insulation that is waterproof.',
'To complete the moisture control we install a 10 mil white liner.',
'A diffuser gives it the same heat and air conditioning as your house. This meets all North Carolina Code Requirements.'];
const cv=$('#cv'),cx=cv.getContext('2d'),tall=matchMedia('(max-width:900px)').matches,K=tall?'t':'w',N=20,fr=[];
const W=tall?900:1920,H=tall?1035:1060,Y0=tall?539:503;cv.width=W;cv.height=H;
let base=null,cur=0,goal=0,step=0,raf=0,last=0,touched=false,timer=0;const B=[...document.querySelectorAll('.tabs button')],hero=$('#hero');
const near=i=>{for(let d=0;d<=N;d++){if(fr[i-d])return fr[i-d];if(fr[i+d])return fr[i+d]}};
const paint=()=>{if(!base)return;const i=Math.floor(cur),f=cur-i,a=near(i);if(!a)return;cx.globalAlpha=1;cx.drawImage(a,0,Y0,W,H-Y0);if(f>.02&&fr[i+1]){cx.globalAlpha=f;cx.drawImage(fr[i+1],0,Y0,W,H-Y0);cx.globalAlpha=1}};
const tick=t=>{const d=goal-cur,s=Math.min(50,t-last)*.0036*Math.max(1,Math.abs(d)/4);last=t;cur=Math.abs(d)<=s?goal:cur+Math.sign(d)*s;paint();raf=cur!==goal?requestAnimationFrame(tick):0};
const go=n=>{step=n;goal=n*4;B.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));$('#st').textContent=T[n];hero.classList.toggle('done',n===5);hero.querySelector('.a').setAttribute('aria-hidden',n===5);hero.querySelector('.b').setAttribute('aria-hidden',n!==5);if(calm.matches){cur=goal;paint()}else if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const user=n=>{touched=true;clearTimeout(timer);go(n);const o=$('#st').getBoundingClientRect().bottom-innerHeight+8;if(o>0)scrollBy({top:Math.min(o,Math.max(0,cv.getBoundingClientRect().top-70)),behavior:calm.matches?'auto':'smooth'})};B.forEach((b,i)=>b.onclick=()=>user(i));cv.onclick=()=>user((step+1)%6);
const img=u=>new Promise(r=>{const m=new Image();m.onload=()=>(m.decode?m.decode():Promise.resolve()).catch(()=>{}).then(()=>r(m));m.onerror=()=>r(null);m.src='assets/'+u+'.webp'});
const auto=()=>{if(touched||calm.matches||step>=5)return;go(step+1);timer=setTimeout(auto,2600)};
(async()=>{base=await img(K+'base');if(!base)return;cx.drawImage(base,0,0,W,H);fr[0]=await img(K+'0');paint();
const q=[20,4,8,12,16];for(let i=1;i<N;i++)if(i%4)q.push(i);await Promise.all([0,1,2,3].map(async()=>{while(q.length){const i=q.shift();fr[i]=await img(K+i);if(!raf)paint()}}));timer=setTimeout(auto,1800)})();
$('#form').onsubmit=e=>{e.preventDefault();$('.note').hidden=false};
})();
