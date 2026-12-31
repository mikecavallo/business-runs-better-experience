(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let tt;const toast=t=>{let e=$('#toast');if(!e){e=document.createElement('p');e.id='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)};
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();toast('This page is part of the full site, not this preview.')}));
const bg=$('.burger'),menu=$('#menu');bg.addEventListener('click',()=>{const o=menu.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#form [role=status]').textContent='This is a preview, so nothing was sent. Call 919.335.5611.'});
// network, drawn wide on desktop and tall on phones
const cut=new Set,svg=$('.net svg'),tall=matchMedia('(max-width:900px)');let P={},pts={},nodes,box,dots,ds;
const state=$('#state');
function build(){
  const T=tall.matches,V=T?[390,640]:[1200,440],
  n=T?{i1:[95,45],i2:[295,45],r:[195,205],s1:[95,370],s2:[295,370],o:[195,555]}:{i1:[110,80],i2:[110,360],r:[440,220],s1:[770,80],s2:[770,360],o:[1100,220]};
  const w=(k,p,q)=>`<path id="${k}" d="M${p} C${T?`${p[0]} ${(p[1]+q[1])/2} ${q[0]} ${(p[1]+q[1])/2}`:`${(p[0]+q[0])/2} ${p[1]} ${(p[0]+q[0])/2} ${q[1]}`} ${q}"/>`;
  const bx=(p,t)=>`<g class="node"><rect x="${p[0]-85}" y="${p[1]-38}" width="170" height="76" rx="6"/><text x="${p[0]}" y="${p[1]+7}">${t}</text></g>`;
  const o=n.o;svg.setAttribute('viewBox','0 0 '+V.join(' '));
  svg.innerHTML=`<g class="wires" fill="none">${w('a1',n.i1,n.r)}${w('b1',n.i2,n.r)}${w('a2',n.r,n.s1)}${w('b2',n.r,n.s2)}${w('a3',n.s1,o)}${w('b3',n.s2,o)}</g><g id="dots"></g>${bx(n.i1,'Internet 1')}${bx(n.i2,'Internet 2')}<g class="node"><circle cx="${n.r[0]}" cy="${n.r[1]}" r="58"/><text x="${n.r[0]}" y="${n.r[1]+7}">Router</text></g>${bx(n.s1,'Server 1')}${bx(n.s2,'Server 2')}<g class="node desk"><path d="M${o[0]-90} ${o[1]-58}h180v104h-180zM${o[0]-18} ${o[1]+46}h36v20h-36zM${o[0]-50} ${o[1]+66}h100v9h-100z"/><text x="${o[0]}" y="${o[1]+2}">Your office</text></g>`;
  for(const k of['a1','b1','a2','b2','a3','b3']){const e=P[k]=document.getElementById(k),L=e.getTotalLength();pts[k]=Array.from({length:61},(_,i)=>{const p=e.getPointAtLength(L*i/60);return[p.x,p.y]})}
  nodes=$$('.node',svg);box={a1:nodes[0],b1:nodes[1],a2:nodes[3],b2:nodes[4]};dots=$('#dots');
  ds=Array.from({length:16},(_,i)=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',7);dots.append(c);return{c,t:i/16*3,w:i%2,s:(i>>1)%2}});paint();ds.forEach(put)}
const pick=(q,a,b)=>cut.has(a)?(cut.has(b)?-1:1):cut.has(b)?0:q;
function paint(){
  const w=!(cut.has('a1')&&cut.has('b1')),s=!(cut.has('a2')&&cut.has('b2'));
  for(const k in P){const src=k==='a3'?'a2':k==='b3'?'b2':k,off=cut.has(src);P[k].setAttribute('class',off?'cut':w&&(s||k[1]==='1')?'on':'')}
  for(const k in box)box[k].classList.toggle('off',cut.has(k));
  const names={a1:'Internet 1',b1:'Internet 2',a2:'Server 1',b2:'Server 2'};
  state.textContent=!cut.size?'Everything is up. Go ahead, unplug something.':w&&s?`${[...cut].map(k=>names[k]).join(' and ')} down. Your office is still working.`:`Both ${w?'servers':'internet lines'} are down. Time to call 919.335.5611.`;
  for(const d of ds)d.c.style.display=w&&s?'':'none'}
function put(d){const g=Math.min(2,d.t|0),f=d.t-g,q=g===0?pick(d.w,'a1','b1'):pick(d.s,'a2','b2');if(q<0)return;const k='ab'[q]+(g+1),a=pts[k],i=Math.min(59,f*60|0),m=f*60-i;d.c.setAttribute('transform',`translate(${(a[i][0]+(a[i+1][0]-a[i][0])*m).toFixed(1)} ${(a[i][1]+(a[i+1][1]-a[i][1])*m).toFixed(1)})`)}
$$('.plugs button').forEach(b=>{const t=b.textContent;b.addEventListener('click',()=>{const k=b.dataset.k,on=!cut.has(k);on?cut.add(k):cut.delete(k);b.setAttribute('aria-pressed',on);b.textContent=on?t.replace('Unplug','Plug in').replace('Crash','Restart'):t;paint()})});
build();tall.addEventListener('change',build);
let nr=0,nl=0;const tick=t=>{const dt=Math.min(50,t-(nl||t));nl=t;for(const d of ds){d.t=(d.t+dt/1100)%3;put(d)}nr=requestAnimationFrame(tick)};
if(!calm)new IntersectionObserver(e=>{cancelAnimationFrame(nr);nl=0;if(e[0].isIntersecting)nr=requestAnimationFrame(tick)}).observe(svg);
// slow computer
const g=$('#graph'),c=g.getContext('2d'),li=$$('#procs li'),speed=$('#speed');let hist=Array(90).fill(.12),target=.12,gr=0,last=0,vis=false;
function draw(){const w=g.width,h=g.height;c.clearRect(0,0,w,h);c.strokeStyle='#1d3340';c.lineWidth=1;c.beginPath();for(let i=1;i<6;i++){c.moveTo(0,h*i/6);c.lineTo(w,h*i/6)}for(let i=1;i<12;i++){c.moveTo(w*i/12,0);c.lineTo(w*i/12,h)}c.stroke();
  c.beginPath();hist.forEach((v,i)=>c.lineTo(i*w/89,h-12-v*(h-40)));c.strokeStyle='#19b1f0';c.lineWidth=6;c.lineJoin='round';c.stroke();c.lineTo(w,h);c.lineTo(0,h);c.fillStyle='rgba(25,177,240,.28)';c.fill()}
const step=t=>{if(t-last>60){last=t;const n=hist[89];hist.push(n+(target-n)*.3+(Math.random()-.5)*.05);hist.shift();draw()}gr=requestAnimationFrame(step)};
function tally(){const n=li.filter(l=>l.classList.contains('done')).length;target=.12+n*.165;speed.textContent=['Running slow','Still slow','A little better','Better','Almost there','Running like new'][n];if(calm){hist=hist.map((_,i)=>i<45?hist[0]:target);draw()}}
li.forEach(l=>{const b=$('button',l),o=b.textContent;b.setAttribute('aria-label',o+': '+$('span',l).textContent);b.addEventListener('click',()=>{const d=l.classList.toggle('done');b.textContent=d?'Undo':o;b.setAttribute('aria-label',b.textContent+': '+$('span',l).textContent);tally()})});
draw();if(!calm)new IntersectionObserver(e=>{cancelAnimationFrame(gr);if(e[0].isIntersecting)gr=requestAnimationFrame(step)}).observe(g);
})();
