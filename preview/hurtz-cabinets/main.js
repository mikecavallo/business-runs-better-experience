(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)');
const nav=$('#nav'),bg=$('.burger'),menu=o=>{nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>menu(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);bg.focus()}});
const cv=$('#cv'),cx=cv.getContext('2d'),tall=matchMedia('(max-width:900px)').matches,K=tall?'t':'w',N=13,W=tall?900:1920,H=tall?900:1060;cv.width=W;cv.height=H;
const F={},busy={};let k='granite',cur=0,goal=0,raf=0,last=0;
const near=(a,i)=>{for(let d=0;d<=N;d++){if(a[i-d])return a[i-d];if(a[i+d])return a[i+d]}};
const paint=()=>{const a=F[k];if(!a)return;const i=Math.floor(cur),f=cur-i,m=near(a,i);if(!m)return;cx.globalAlpha=1;cx.drawImage(m,0,0,W,H);if(f>.02&&a[i+1]){cx.globalAlpha=f;cx.drawImage(a[i+1],0,0,W,H);cx.globalAlpha=1}};
const tick=t=>{const d=goal-cur,s=Math.min(50,t-last)*.0042;last=t;cur=Math.abs(d)<=s?goal:cur+Math.sign(d)*s;paint();raf=cur!==goal?requestAnimationFrame(tick):0};
const play=()=>{goal=N;if(calm.matches){cur=N;paint();return}cur=0;paint();if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const img=u=>new Promise(r=>{const m=new Image();m.onload=()=>(m.decode?m.decode():Promise.resolve()).catch(()=>{}).then(()=>r(m));m.onerror=()=>r(null);m.src='assets/'+u+'.webp'});
const load=c=>busy[c]||(busy[c]=(async()=>{const a=F[c]=[];a[0]=await img(K+'-'+c+'-0');if(k===c&&c==='granite'&&!raf)paint();const q=[];for(let i=1;i<=N;i++)q.push(i);await Promise.all([0,1,2,3].map(async()=>{while(q.length){const i=q.shift();a[i]=await img(K+'-'+c+'-'+i)}}))})());
const B=[...document.querySelectorAll('.chips button')];
const pick=async c=>{B.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===c));want=c;await load(c);if(want!==c)return;k=c;play();const o=$('.pick').getBoundingClientRect().bottom-innerHeight;if(tall&&o>0){const t=cv.getBoundingClientRect().top-70;if(t>0)scrollBy({top:Math.min(o,t),behavior:calm.matches?'auto':'smooth'})}};let want='granite';
B.forEach(b=>b.onclick=()=>pick(b.dataset.k));$('#again').onclick=()=>pick(want);
load('granite').then(()=>setTimeout(()=>{if(want==='granite'&&!raf&&cur===0)play()},500));
})();
