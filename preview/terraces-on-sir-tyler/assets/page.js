(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)'),small=matchMedia('(max-width:760px)');
/* lattice panes, in the logo's own 101 x 128 grid. ax = the bar each pane pivots along */
const P=[[[0,0],[21,0],[41,29.5],[15,66],[0,46]],[[21,0],[65,0],[78,20.5],[83,29],[62,59],[41,29.5]],[[65,0],[91,0],[78,20.5]],[[91,0],[101,0],[101,58],[83,29],[78,20.5]],[[41,29.5],[62,59],[38,94.5],[15,66]],[[83,29],[101,58],[101,75],[65,128],[38,94.5],[62,59]],[[101,75],[101,128],[65,128]],[[0,46],[15,66],[38,94.5],[15,128],[0,128]],[[38,94.5],[65,128],[15,128]]];
const D=[[.57,.82],[.57,.82],[-.5,.86],[.53,.85],[-.58,.81],[-.55,.83],[-.55,.83],[.62,.78],[.62,.78]];
const V=['dinner','ceremony','evening','meeting'],ALT=['Ballroom set for a wedding dinner, with a small round table in front of the lattice windows','Ballroom set for a wedding ceremony, gold chairs either side of an aisle','Ballroom set for an evening reception, candlelit tables in purple light','Ballroom set as a classroom, with people seated at rows of tables'];
const stage=$('#stage'),tabs=$$('.tab');let cur=0,busy=false,next=null,wins=[];
const src=i=>`url(assets/${V[i]}${small.matches?'-m':''}.webp)`;
const R=n=>{const f=v=>v.toFixed(2)+'%';return`polygon(${P[n].map(p=>f(p[0]/1.01)+' '+f(p[1]/1.28)).join()})`};
const BARS='M21 0L62 59M65 0L101 58M91 0L78 20.5M41 29.5L15 66M0 46L64.5 128M83 29L15 128M101 75L65 128';
for(let w=0;w<3;w++){const el=document.createElement('div');el.className='win';el.innerHTML='<div class="panes"></div>'+`<svg viewBox="0 0 101 128" preserveAspectRatio="none" aria-hidden="true">${[['#6b4d22',6],['#b8925a',4],['#f0d9ae',1]].map(([c,s])=>`<path d="${BARS}M0 0H101V128H0Z" fill="none" stroke="${c}" stroke-width="${s}" vector-effect="non-scaling-stroke"/>`).join('')}</svg>`;
 const panes=P.map((p,n)=>{const d=document.createElement('div');d.className='pane';d.innerHTML='<div class="face"><i></i></div><div class="face"><i></i></div>';const c=p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]);d.style.transformOrigin=`${c[0]/1.01}% ${c[1]/1.28}%`;
  const [a,b]=d.children;for(const f of[a,b]){f.style.clipPath=R(n);f.style.transformOrigin=d.style.transformOrigin}b.style.transform=`rotate3d(${D[n]},0,180deg)`;el.firstChild.append(d);return{d,a,b,c,ax:D[n]}});
 stage.append(el);wins.push({el,panes})}
function size(){const s=stage.getBoundingClientRect(),W=s.width,H=s.height,[iw,ih]=small.matches?[800,960]:[1800,700],k=Math.max(W/iw,H/ih);
 for(const {el,panes} of wins){const x=el.offsetLeft;for(const {a,b} of panes)for(const f of[a,b]){f.style.backgroundSize=`${iw*k}px ${ih*k}px`;f.style.backgroundPosition=`${(W-iw*k)/2-x}px ${(H-ih*k)/2}px`}}}
function paint(){for(const {panes} of wins)for(const p of panes)p.a.style.backgroundImage=src(cur);stage.setAttribute('aria-label',ALT[cur])}
const load=i=>{const m=new Image;m.src=src(i).slice(4,-1);return m.decode().catch(()=>{})};
function mark(i){tabs.forEach((t,n)=>{t.setAttribute('aria-checked',n==i);t.tabIndex=n==i?0:-1})}
async function go(i,x,y){mark(i);if(busy){next=[i,x,y];return}if(i==cur)return;busy=true;await load(i);
 const s=stage.getBoundingClientRect();if(x==null){x=0;y=s.height/2}const runs=[],far=Math.hypot(s.width,s.height);
 for(const {el,panes} of wins){if(!el.offsetWidth)continue;for(const p of panes){p.b.style.backgroundImage=src(i);p.d.style.transition='none';p.d.style.transform='';
  const px=el.offsetLeft+p.c[0]/101*el.offsetWidth,py=p.c[1]/128*el.offsetHeight,delay=Math.hypot(px-x,py-y)/far*820;
  if(calm.matches){p.b.style.transform='none';runs.push(p.b.animate([{opacity:0},{opacity:1}],{duration:200,fill:'both'}));continue}
  const r=a=>`perspective(900px) rotate3d(${p.ax},0,${a}deg)`;
  runs.push(p.d.animate([{transform:r(0)},{transform:r(180)}],{duration:520,delay,easing:'cubic-bezier(.6,0,.2,1)',fill:'both'}));
  for(const g of[p.a.firstChild,p.b.firstChild])g.animate([{opacity:0,transform:'translateX(-30%)'},{opacity:.9,offset:.5},{opacity:0,transform:'translateX(30%)'}],{duration:520,delay})}}
 await Promise.all(runs.map(r=>r.finished));cur=i;paint();
 /* the new picture is on the front face before the turn is cleared, so nothing jumps */
 runs.forEach(r=>r.cancel());for(const {panes} of wins)for(const p of panes){p.b.style.transform=`rotate3d(${p.ax},0,180deg)`;p.d.style.transition=''}
 busy=false;if(next){const n=next;next=null;go(...n)}}
stage.addEventListener('click',e=>{const s=stage.getBoundingClientRect(),from=next?next[0]:busy?tabs.findIndex(t=>t.ariaChecked=='true'):cur;go((from+1)%4,e.clientX-s.left,e.clientY-s.top);$('#cue').textContent='Touch again for the next one.'});
tabs.forEach((t,i)=>{t.onclick=e=>{const s=stage.getBoundingClientRect(),b=t.getBoundingClientRect();go(i,b.left+b.width/2-s.left,s.height)};
 t.onkeydown=e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();const n=(i+k+4)%4;tabs[n].focus();tabs[n].click()}}});
/* the pane under the pointer leans, so the glass reads as something you can push */
let lean=null;const still=()=>{if(lean){lean.d.style.transform='';lean=null}};
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!calm.matches){for(const {panes} of wins)for(const p of panes)p.d.style.transition='transform .45s cubic-bezier(.23,1,.32,1)';
 stage.addEventListener('pointermove',e=>{if(busy)return still();const w=wins.find(w=>w.el.contains(e.target)||w.el==e.target);if(!w)return still();const r=w.el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*101,y=(e.clientY-r.top)/r.height*128;
  const n=P.findIndex(q=>{let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++)if((q[i][1]>y)!=(q[j][1]>y)&&x<(q[j][0]-q[i][0])*(y-q[i][1])/(q[j][1]-q[i][1])+q[i][0])c=!c;return c});const p=w.panes[n];if(p==lean)return;still();if(p){lean=p;p.d.style.transition='transform .45s cubic-bezier(.23,1,.32,1)';p.d.style.transform=`perspective(900px) rotate3d(${p.ax},0,28deg)`}});
 stage.addEventListener('pointerleave',still)}
const fit=()=>{size();paint()};addEventListener('resize',fit);small.addEventListener('change',fit);fit();addEventListener('load',()=>{V.forEach((_,i)=>load(i));$$('.card img').forEach(i=>i.loading='eager')});const strip=()=>{$('#cards').tabIndex=small.matches?0:-1};strip();small.addEventListener('change',strip);
/* rooms */
const cards=$$('.card'),names=$('#names');cards.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<b>${c.querySelector('h3').textContent}</b><span>${c.querySelector('p').textContent}</span>`;b.setAttribute('aria-pressed',i==0);
 b.onclick=()=>{const o=$('.card.on');if(o==c)return;cards.forEach(k=>k.classList.remove('was'));o.classList.remove('on');o.classList.add('was');c.classList.add('on');[...names.children].forEach(n=>n.setAttribute('aria-pressed',n==b))};names.append(b)});
/* rates, as published on the venue's rental page */
const T={day:['8 am to 5 pm',[825,990]],eve:['5 pm to 11 pm',[935,1100]],fs:['10 am to 11 pm',[3100,4000]],sat:['10 am to 11 pm',[3700,4500]]},H={wk:['day','eve'],fr:['day','fs'],sa:['sat'],su:['fs']},N={wk:'Monday to Thursday',fr:'Friday',sa:'Saturday',su:'Sunday'};
const calc=$('#calc'),val=n=>calc.querySelector(`[name=${n}]:checked`)?.value;
function hours(){const h=H[val('day')];$('#hrs').innerHTML=h.map((k,i)=>`<label class="${h.length<2?'solo':''}"><input type="radio" name="hrs" value="${k}" ${i==h.length-1?'checked':''}><span>${T[k][0]}</span></label>`).join('')}
let first=true;function sum(){const d=val('day'),h=val('hrs'),z=+val('size'),n=calc.querySelectorAll('[name=add]:checked').length,t=T[h][1][z]+200*n;$('#price').textContent='$'+t.toLocaleString('en-US');
 if(!first&&!calm.matches)$('#price').animate([{opacity:.2,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.23,1,.32,1)'});first=false;$('#what').textContent=`${z?'Full':'Half'} ballroom${n?` and ${n>1?'both rooms':'one extra room'}`:''}, ${N[d]}, ${T[h][0]}. ${d=='wk'?'Weddings are Friday to Sunday only.':'Weddings welcome.'}`}
calc.addEventListener('change',e=>{if(e.target.name=='day')hours();sum()});calc.addEventListener('submit',e=>e.preventDefault());hours();sum();
$('#ask').addEventListener('submit',e=>{e.preventDefault();$('#msg').textContent='This is a design preview. Please contact Terraces on Sir Tyler at 910-473-5550.'});
})();
