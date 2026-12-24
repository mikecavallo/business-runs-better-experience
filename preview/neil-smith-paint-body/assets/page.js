(function(){
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* hero */
const cue=$('cue'),line=$('line'),pop=$('pop'),intro=line.textContent;let touched=false;
if(Panel.ok){let first=null;const place=()=>{if(!first)return;const c=$('panel'),[x,y]=Panel.toScreen(first.x,first.y);cue.style.transform=`translate(${x+c.offsetLeft}px,${y+c.offsetTop}px)`};
 Panel.onsize=()=>{first=Panel.dents()[0];place()};
 Panel.onchange=(n,d)=>{if(n<4)touched=true;first=d;cue.classList.toggle('on',!touched);place();
  line.textContent=n===0?'All straight. This is how a body shop reads a panel.':!touched||n===4?intro:n===1?'One dent left.':(n===3?'Three':'Two')+' dents left. Watch the reflections run straight.';
  pop.textContent=n?'Pop them all':'Dent it again'};
 pop.onclick=()=>Panel.left?Panel.all():Panel.again();Panel.start()}
/* car from above, drawn front up; right half mirrored to the left */
const half={fb:['Front bumper','M0-231C44-231 74-226 88-203C70-207 40-210 0-210Z'],hood:['Hood','M0-206C38-206 60-204 71-199L69-112C46-120 22-122 0-122Z'],roof:['Roof','M0-62C24-62 42-60 54-55C58-14 58 32 54 74C38 79 20 80 0 80Z'],trunk:['Trunk','M0 138C26 138 48 135 66 129L70 199C48 206 24 208 0 208Z'],rb:['Rear bumper','M0 212C36 212 66 209 87 200C77 224 46 231 0 231Z']},
side={ff:['front fender','M76-199C82-201 87-200 90-196C97-176 99-140 98-94L77-94C75-104 74-110 74-114Z'],fd:['front door','M77-90L98-90C97-58 97-24 97 6L78 6C79-24 79-58 77-90Z'],rd:['rear door','M78 10L97 10C97 40 98 66 98 90L77 90C78 64 78 38 78 10Z'],rq:['rear quarter panel','M77 94L98 94C99 140 97 172 90 195C85 199 80 200 74 200L70 129C75 118 77 106 77 94Z']};
const glass=['M0-117C24-117 46-115 68-106L57-60C40-66 20-67 0-67ZM0-117C-24-117-46-115-68-106L-57-60C-40-66-20-67 0-67Z','M0 85C20 85 38 84 55 79L65 124C46 131 24 133 0 133ZM0 85C-20 85-38 84-55 79L-65 124C-46 131-24 133 0 133Z'];
const sg=['M72-100C75-60 76-24 74 5L61 5C62-20 62-40 59-56Z','M74 10C74 44 74 70 72 104C66 98 60 86 58 78C61 54 62 32 61 10Z'];
const mir=d=>{let k=0;return d.replace(/([MLCZ])|(-?\d+(?:\.\d+)?)/g,(m,c,n)=>{if(c){k=0;return c}k++;return (k%2?(-n||0):n)+' '})};
const NS='http://www.w3.org/2000/svg',on=new Set(),both=[];
const parts=[];for(const k in half){const[n,d]=half[k];parts.push([k,n,d+mir(d)])}for(const k in side){const[n,d]=side[k];parts.push([k+'l','Driver side '+n,mir(d)],[k+'r','Passenger side '+n,d])}
function car(svg,rot){const u=svg.id,g=document.createElementNS(NS,'g');if(rot)g.setAttribute('transform','rotate(90)');
 svg.innerHTML=`<defs><linearGradient id="body-${u}" gradientUnits="userSpaceOnUse" x1="-100" x2="100" y1="0" y2="0"><stop offset="0" stop-color="#0d2f39"/><stop offset=".12" stop-color="#2c7284"/><stop offset=".34" stop-color="#225560"/><stop offset=".5" stop-color="#2f7a8d"/><stop offset=".66" stop-color="#225560"/><stop offset=".88" stop-color="#2c7284"/><stop offset="1" stop-color="#0d2f39"/></linearGradient><linearGradient id="glass-${u}" gradientUnits="userSpaceOnUse" x1="-80" x2="80" y1="-60" y2="60"><stop offset="0" stop-color="#07161b"/><stop offset=".5" stop-color="#17343e"/><stop offset="1" stop-color="#07161b"/></linearGradient></defs>`;
 let h='<path d="M-96-88C-112-92-118-86-116-78C-108-72-100-74-96-76ZM96-88C112-92 118-86 116-78C108-72 100-74 96-76Z" fill="#17404b"/>';
 for(const d of glass)h+=`<path fill="url(#glass-${u})" d="${d}"/>`;for(const d of sg)h+=`<path fill="url(#glass-${u})" d="${d}"/><path fill="url(#glass-${u})" d="${mir(d)}"/>`;
 for(const[k,n,d]of parts)h+=`<g class="pn" data-k="${k}" tabindex="0" role="button" aria-pressed="false" aria-label="${n}"><path class="ht" d="${d}"/><path class="bd" style="--b:url(#body-${u})" fill="url(#body-${u})" d="${d}"/><path class="sel" d="${d}"/><path class="ol" d="${k.length==3&&/[lr]$/.test(k)?d:d.replace(/Z/g,'')}"/></g>`;
 const sh='M34-199C41-199 47-198 52-197L50-116C45-118 40-119 35-120ZM30-57C35-57 40-56 44-55C46-14 46 32 43 73C39 74 34 74 30 75ZM33 140C39 139 44 138 49 137L51 201C46 203 41 203 35 204Z';h+=`<path class="shn" d="${sh}"/><path class="shn" d="${mir(sh)}"/>`;for(const x of[1,-1])h+=`<path d="M${x*48}-221C${x*62}-218 ${x*72}-213 ${x*79}-206.500C${x*70}-208.500 ${x*60}-210 ${x*50}-211Z" fill="#e9f7fb" pointer-events="none"/><path d="M${x*48} 213.500C${x*62} 211.500 ${x*72} 208.500 ${x*79} 205C${x*74} 212 ${x*64} 217.500 ${x*48} 221Z" fill="#d4523f" pointer-events="none"/>`;
 g.innerHTML=h;svg.append(g);both.push(svg);
 const flip=p=>{const k=p.dataset.k;on.has(k)?on.delete(k):on.add(k);show()};
 svg.addEventListener('click',e=>{const p=e.target.closest('.pn');p&&flip(p)});svg.addEventListener('keydown',e=>{const p=e.target.closest('.pn');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();flip(p)}})}
const list=()=>{const a=parts.filter(p=>on.has(p[0])).map(p=>p[1].toLowerCase());if(!a.length)return'';const s=a.length>1?a.slice(0,-1).join(', ')+' and '+a.at(-1):a[0];return s[0].toUpperCase()+s.slice(1)};
let auto='';const show=()=>{both.forEach(s=>s.querySelectorAll('.pn').forEach(p=>p.setAttribute('aria-pressed',on.has(p.dataset.k))));const t=list(),h=$('hit');h.textContent=t||'Nothing marked yet';h.classList.toggle('none',!t);
 const m=$('msg'),nx=t?'Damage: '+t.toLowerCase()+'. ':'';if(m.value.startsWith(auto))m.value=nx+m.value.slice(auto.length);else if(nx)m.value=nx+m.value;auto=nx};
car($('car'),1);car($('carv'),0);
$('put').onclick=()=>setTimeout(()=>{const m=$('msg');m.focus({preventScroll:true});m.setSelectionRange(m.value.length,m.value.length)},calm?0:650);
/* services: each line is crumpled until its row reaches the middle of the screen, then springs straight */
const names=['Emergency towing','Damage assessment','Insurance claims','Dent removal','Body repair','Paint & restoration','Auto detailing','Customer service'];
const rows=names.map((n,i)=>{const r=document.createElement('div');r.className='row';r.innerHTML='<b class="kr"></b><svg preserveAspectRatio="none" aria-hidden="true"><path/></svg>';r.firstChild.textContent=n;$('rows').append(r);
 const s=i*2.7+1,rnd=k=>{const v=Math.sin(s*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};const w=[];for(let k=0;k<7;k++)w.push([(k+.2+.6*rnd(k))/7,.022+.03*rnd(k+20),k%2?14+20*rnd(k+40):-(10+13*rnd(k+40))]);
 return{r,p:r.querySelector('path'),w,a:1,v:0,t:1,px:null,pa:0}});
const dr=o=>{const W=o.r.clientWidth,N=Math.max(60,Math.round(W/4));const K=Math.min(1,.45+W/2600);let d='';for(let i=0;i<=N;i++){const u=i/N;let y=0;for(const[c,s,h]of o.w){const q=(u-c)/s;y+=h*K*Math.exp(-q*q)*o.a}if(o.px!==null){const q=(u-o.px)*W/70;y+=o.pa*Math.exp(-q*q)}d+=(i?'L':'M')+(u*W).toFixed(1)+' '+(40+y).toFixed(2)}o.p.setAttribute('d',d)};
let rf=0,lt=0;const anim=t=>{rf=0;const dt=Math.min(.033,(t-lt)/1000||.016);lt=t;let go=false;for(const o of rows){if(calm){o.a=o.t}else for(let i=0;i<3;i++){o.v+=(-190*(o.a-o.t)-11*o.v)*dt/3;o.a+=o.v*dt/3}o.pa+=((o.ph||0)-o.pa)*Math.min(1,dt*10);const mv=Math.abs(o.a-o.t)>.002||Math.abs(o.v)>.01||Math.abs((o.ph||0)-o.pa)>.1;if(!mv){o.a=o.t;o.v=0}if(mv||o.dirty){o.dirty=mv;dr(o)}go=go||mv}if(go)kick()};
const kick=()=>{if(!rf)rf=requestAnimationFrame(anim)};
const scan=()=>{const m=innerHeight*.66;for(const o of rows){const n=o.r.getBoundingClientRect().bottom<m?0:1;if(n!==o.t){o.t=n;o.dirty=true;kick()}}};
rows.forEach(o=>{dr(o);o.r.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||calm)return;const b=o.r.getBoundingClientRect(),y=(e.clientY-b.bottom);o.px=(e.clientX-b.left)/b.width;o.ph=y>-64?-22*(1+y/64):0;o.dirty=true;kick()});o.r.addEventListener('pointerleave',()=>{o.ph=0;kick()})});
addEventListener('scroll',scan,{passive:true});addEventListener('resize',()=>{rows.forEach(dr);scan()});scan();
/* reviews */
const bs=[...$('who').children],q=[...$('qs').children];bs.forEach((b,i)=>b.onclick=()=>{bs.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));q.forEach((x,j)=>x.classList.toggle('on',i===j))});
$('form').addEventListener('submit',e=>{e.preventDefault();$('sent').textContent='This is a design preview. Please contact Neil Smith\u2019s Paint & Body Shop at (910) 791-7781.'});
})();
