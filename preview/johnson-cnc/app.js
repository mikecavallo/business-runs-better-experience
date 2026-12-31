(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let tt;const toast=t=>{let e=$('#toast');if(!e){e=document.createElement('p');e.id='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)};
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();toast('This page is part of the full site, not this preview.')}));
const bg=$('.burger'),menu=$('#menu');bg.addEventListener('click',()=>bg.setAttribute('aria-expanded',menu.classList.toggle('open')));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#form [role=status]').textContent='This is a preview, so nothing was sent. Call 910-428-1245.'});
// sandblasting
const rc=$('#rust'),r=rc.getContext('2d'),ri=new Image,btn=$('#clean'),bh=$('#bhint');let clean=false,busy=0,bi=0,last=null;
rc.width=803;rc.height=600;const coat=()=>{r.globalCompositeOperation='source-over';r.drawImage(ri,0,0,803,600)};ri.onload=()=>{coat();for(let i=0;i<=22;i++)puff(170+i*21,400-i*11+Math.sin(i*1.3)*16)};ri.src='assets/rust.webp';
const brushes=Array.from({length:4},()=>{const c=document.createElement('canvas');c.width=c.height=170;const g=c.getContext('2d');for(let i=0;i<2600;i++){const a=Math.random()*6.283,d=Math.pow(Math.random(),.75)*84,s=1+Math.random()*3.4;g.globalAlpha=.35+Math.random()*.65;g.fillRect(85+Math.cos(a)*d,85+Math.sin(a)*d,s,s)}return c});
const puff=(X,Y)=>{r.globalCompositeOperation='destination-out';r.drawImage(brushes[bi++%4],X-85,Y-85)};
const at=e=>{const b=rc.getBoundingClientRect();return[(e.clientX-b.left)*803/b.width,(e.clientY-b.top)*600/b.height]};
const rub=e=>{if(busy)return;const p=at(e),q=last||p,n=Math.max(1,Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/16));for(let i=1;i<=n;i++)puff(q[0]+(p[0]-q[0])*i/n,q[1]+(p[1]-q[1])*i/n);last=p;bh.hidden=true};
rc.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)rub(e)});rc.addEventListener('pointerdown',e=>{last=null;rub(e)});rc.addEventListener('pointerleave',()=>last=null);
btn.addEventListener('click',()=>{if(busy)return;bh.hidden=true;if(clean){coat();clean=false;btn.textContent='Blast it clean';return}
  const end=()=>{r.clearRect(0,0,803,600);clean=true;busy=0;btn.textContent='Let it rust again'};if(calm)return end();
  let k=0;const f=()=>{for(let i=0;i<4;i++){const row=k/42|0,c=(k%42)/41,X=(row%2?1-c:c)*860-28;puff(X,60+row*96);puff(X+20,80+row*96);k++}if(k<252)busy=requestAnimationFrame(f);else end()};busy=requestAnimationFrame(f)});
// shop floor, from their equipment page
const G=[['Vertical machining centers',[['Haas TM-1',1],['Haas VF-0',2],['Haas VF-2',2],['Haas VF-3',3],['Haas VF-5',1],['Haas Mini Mill',1],['Hyundai KF-6700II',2],['Hyundai KF-5600II',1],['Hyundai KF-4600II',3],['Doosan MV-3016',1],['Kitamura 5XV',2],['Haas VC400',1]]],['Horizontal machining centers',[['Haas EC-300',5]]],['Horizontal turning centers',[['Haas TL-2',1],['Haas ST-10',4],['Haas ST-20',2],['Haas ST-30',2],['Hyundai SE2200 with bar feeder',1],['Tsugami BO326III',1]]],['Automatic saw',[['Cosen AH-320H',1]]],['Quality',[['Mitutoyo Crysta-Apex S 9106 CMM',1],['Mitutoyo Crysta-Apex S 7106 CMM',1]]]];
const M=[],box=$('#lists');[[0],[1,3],[2],[4]].forEach(c=>{const d=document.createElement('div');c.forEach(i=>{const h=document.createElement('h3'),u=document.createElement('ul');h.textContent=G[i][0];G[i][1].forEach(([n,q])=>{const l=document.createElement('li'),b=document.createElement('b'),s=document.createElement('span');b.textContent=n;s.textContent=q>1?q:'';l.append(b,s);u.append(l)});d.append(h,u)});box.append(d)});
for(let g=0;g<3;g++)for(const[n,q]of G[g][1])for(let i=0;i<q;i++)M.push({g,n,a:Math.random()*6,v:0,on:0});
const cv=$('#shop'),c=cv.getContext('2d'),note=$('#fnote'),kinds=$$('.kinds button');let cn,cs,D,sprites,raf=0,seen=false,over=-1,run=null;
function sprite(g,blur){const s=document.createElement('canvas'),z=s.width=s.height=Math.round(cs*D);const k=s.getContext('2d');k.scale(z/100,z/100);k.translate(50,50);
  k.fillStyle=blur?'#e01319':'#d5dade';k.beginPath();k.arc(0,0,44,0,7);k.fill();k.fillStyle='#17191c';
  if(blur){for(let i=0;i<4;i++){k.strokeStyle=`rgba(23,25,28,${.5-.08*i})`;k.lineWidth=3;k.beginPath();k.arc(0,0,36-i*7,0,7);k.stroke()}k.beginPath();k.arc(0,0,9,0,7);k.fill();return s}
  if(g===2){for(let i=0;i<3;i++){k.save();k.rotate(i*2.0944);k.fillRect(-7,-40,14,27);k.fillStyle='#d5dade';k.fillRect(-3,-34,6,5);k.fillRect(-3,-25,6,5);k.restore()}k.beginPath();k.arc(0,0,10,0,7);k.fill()}
  else{const n=g?6:4;for(let i=0;i<n;i++){k.save();k.rotate(i*6.2832/n);k.beginPath();k.moveTo(0,-40);k.quadraticCurveTo(15,-32,11,-12);k.lineTo(2,-9);k.quadraticCurveTo(7,-24,0,-40);k.fill();k.restore()}k.beginPath();k.arc(0,0,g?7:5,0,7);k.fill()}return s}
function lay(){const W=cv.clientWidth;D=Math.min(devicePixelRatio||1,1.5);cn=W<600?6:12;cs=W/cn;const h=cs*M.length/cn;cv.style.height=h+'px';cv.width=W*D;cv.height=h*D;sprites=[0,1,2].map(g=>[sprite(g),sprite(g,1)]);paint()}
function paint(){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);const z=cs*D;M.forEach((m,i)=>{const X=(i%cn+.5)*z,Y=((i/cn|0)+.5)*z,f=Math.min(1,Math.max(0,(m.v-.1)/.2));c.setTransform(Math.cos(m.a),Math.sin(m.a),-Math.sin(m.a),Math.cos(m.a),X,Y);if(f<1)c.drawImage(sprites[m.g][0],-z/2,-z/2);if(f>0){c.globalAlpha=f;c.drawImage(sprites[m.g][1],-z/2,-z/2);c.globalAlpha=1}})}
function tick(){let live=0;for(const m of M){const top=m.on?.42:0;if(Math.abs(top-m.v)>.004){m.v+=(top-m.v)*(m.on?.05:.022);live=1}else m.v=top;m.a+=m.v}paint();raf=live&&seen?requestAnimationFrame(tick):0}
const wake=()=>{if(calm){for(const m of M)m.v=m.on?.42:0;paint()}else if(!raf&&seen)raf=requestAnimationFrame(tick)};
const base=note.textContent;
kinds.forEach(b=>{b.setAttribute('aria-pressed',false);b.addEventListener('click',()=>{run=run===b.dataset.g?null:b.dataset.g;kinds.forEach(k=>k.setAttribute('aria-pressed',k.dataset.g===run));let n=0;for(const m of M){m.on=run==='all'||String(m.g)===run?1:0;n+=m.on}note.textContent=run===null?base:run==='all'?'All 36 running.':`${n} ${['vertical machining centers','horizontal machining centers','turning centers'][run]} running.`;wake()})});
const hit=e=>{const b=cv.getBoundingClientRect(),i=((e.clientY-b.top)/cs|0)*cn+((e.clientX-b.left)/cs|0),m=M[i];if(!m||i===over)return;over=i;m.v=Math.max(m.v,.5);note.textContent=m.n;wake()};
cv.addEventListener('pointermove',hit);cv.addEventListener('pointerdown',e=>{over=-1;hit(e)});cv.addEventListener('pointerleave',()=>over=-1);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake();else{cancelAnimationFrame(raf);raf=0}}).observe(cv);
lay();let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;lay()}});
})();
