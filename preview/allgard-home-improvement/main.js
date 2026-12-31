(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)');
const nav=$('#nav'),bg=$('.burger'),menu=o=>{nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)};
bg.onclick=()=>menu(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);bg.focus()}});
/* ten doors, numbered from the top. text is Allgard's own */
const D=[['Attic stairs','\u201cYour running a great business and I will be contacting you again.\u201d','Cindy Dunning','#c8372d'],
['Painting','We offer free estimates on any of your painting projects, small or large.','','#f2b134'],
['General repair','From light carpentry to structural repairs, we are ready to assist you with your home project.','','#2f9099'],
['Light carpentry','Give Allgard a call for a free inspection, because damaged wood may require light carpentry as part of the painting process.','','#e9e2d0'],
['Drywall and ceilings','With Allgard on your project team, you\u2019ll experience the kind of collaboration and cooperation that it takes to make every project a rewarding success.','','#e8793c'],
['New siding','\u201cThe work was scheduled promptly and of the highest quality.\u201d','Kevin & Karen Hales','#4a7fbd'],
['A bathroom','\u201cWe enjoyed working with John, Jacob and all the crew who have worked so well and so efficiently to get the job done within our timelines.\u201d','Ed and Mable Taylor','#7aa95c'],
['A pocket door','\u201cI look forward to working with him in the future on other projects for my home.\u201d','Claire M Schweitzer','#b5476a'],
['Improvements to homes of all sizes','We specialize in residential home improvements and repairs, both large and small.','','#f0c9c0'],
['Commercial renovations','We also do commercial renovations and repairs, and light commercial work.','','#3d9f68']];
const XY=[[-.975,2],[.975,2]];for(const k of[1,0])for(const x of[-2.925,-.975,.975,2.925])XY.push([x,k]);
const cv=$('#cv'),small=matchMedia('(max-width:560px)').matches,pre=small?'m':'f',N=15;if(small){cv.width=840;cv.height=924}
const W=cv.width,H=cv.height,U=.0859*W,fr=Array(N+1),px=x=>W/2+x*U,py=z=>H/2-(z-4.55)*U,LH=2.85,DX=1.95;
const cur=Array(10).fill(0),goal=Array(10).fill(0),shown=Array(10).fill(-1),box=$('#house'),cx=cv.getContext('2d');let ready=false,raf=0,last=0,now=-1,touched=false;
const near=i=>{let d=0;while(d<=N&&!(fr[i-d]||fr[i+d]))d++;return fr[i-d]?i-d:i+d};
const paint=()=>{if(!fr[0])return;for(let i=0;i<10;i++){const k=near(Math.round(cur[i]));if(k===shown[i])continue;shown[i]=k;const im=fr[k],s=im.naturalWidth/W,[x,l]=XY[i],a=Math.round(px(x-DX/2)),b=Math.round(px(x+DX/2)),t=Math.round(py(l*LH+2.52)),u=Math.round(py(l*LH-.20));cx.clearRect(a,t,b-a,u-t);cx.drawImage(im,a*s,t*s,(b-a)*s,(u-t)*s,a,t,b-a,u-t)}};
const tick=t=>{const dt=Math.min(50,t-last)*.026;last=t;let go=false;for(let i=0;i<10;i++){const d=goal[i]-cur[i];if(d){cur[i]=Math.abs(d)<=dt?goal[i]:cur[i]+Math.sign(d)*dt;go=go||cur[i]!==goal[i]}}paint();raf=go?requestAnimationFrame(tick):0};
const run=()=>{if(calm.matches){goal.forEach((g,i)=>cur[i]=g);paint();return}if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const allB=$('#all'),B=D.map((d,i)=>{const b=document.createElement('button'),[x,l]=XY[i];b.style.cssText=`left:${(px(x-.66)/W*100).toFixed(2)}%;width:${(1.32*U/W*100).toFixed(2)}%;top:${(py(l*LH+2.36)/H*100).toFixed(2)}%;height:${(2.36*U/H*100).toFixed(2)}%`;b.setAttribute('aria-label',`Door ${i+1}: ${d[0]}`);box.append(b);b.onclick=()=>{touched=true;if(now===i&&goal[i]){set(i,0);return}set(i,1);tell(i);const r=$('#card').getBoundingClientRect(),o=r.bottom-innerHeight+14;if(o>0)scrollBy({top:Math.max(0,Math.min(o,b.getBoundingClientRect().top-90)),behavior:calm.matches?'auto':'smooth'})};return b});
const set=(i,o)=>{goal[i]=o?N:0;B[i].setAttribute('aria-expanded',!!o);allB.textContent=goal.every(g=>g)?'Shut every door':'Open every door';run()};
const tell=i=>{now=i;B.forEach((b,j)=>b.classList.toggle('now',j===i));$('#ct').textContent=D[i][0];$('#cp').textContent=D[i][1];$('#cn').textContent=D[i][2];$('#card').style.setProperty('--door',D[i][3])};
allB.onclick=()=>{touched=true;const o=!goal.every(g=>g);D.forEach((_,i)=>setTimeout(()=>set(i,o),calm.matches?0:i*55))};
D.forEach((_,i)=>B[i].setAttribute('aria-expanded',false));
const load=i=>new Promise(r=>{const im=new Image();im.onload=()=>{(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(()=>{fr[i]=im;if(i===0){cx.clearRect(0,0,W,H);cx.drawImage(im,0,0,W,H);shown.fill(0)}paint();r()})};im.onerror=r;im.src=`assets/${pre}${i}.webp`});
(async()=>{await load(0);await load(N);const o=[0,3,5,6,7,8],go=()=>o.forEach((d,j)=>setTimeout(()=>{if(!touched)set(d,1)},calm.matches?0:300+j*260));const rest=[];for(let i=1;i<N;i++)rest.push(i);await Promise.all([0,1,2,3].map(async()=>{while(rest.length)await load(rest.shift())}));go()})();
$('#form').onsubmit=e=>{e.preventDefault();$('.note').hidden=false};
})();
