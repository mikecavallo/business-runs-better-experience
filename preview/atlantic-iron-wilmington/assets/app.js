(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:760px)');
// where each piece sits on the 2560 x 1600 picture, and how it goes up
const B={balcony:[1434,448,537,138],rails:[1354,929,697,419],fence:[0,1212,2560,239],gate:[1549,1148,307,381]};
const SP={balcony:[1703,517],rails:[1424,1115],gate:[1703,1335],fence:[640,1335]},SM={...SP,fence:[1402,1385]};
const st={};
for(const p in B){const c=$(`canvas[data-p=${p}]`),[x,y,w,h]=B[p];c.width=w;c.height=h;Object.assign(c.style,{left:x/25.6+'%',top:y/16+'%',width:w/25.6+'%',height:h/16+'%'});const im=new Image;st[p]={c,x:c.getContext('2d'),w,h,im,on:false,t:0,run:0};im.onload=()=>{st[p].ok=1;kick()};im.src=`assets/${p}.webp`}
const mid=matchMedia('(max-width:1180px)'),place=()=>$$('.spot').forEach(b=>{const q=(small.matches?SM:mid.matches?{...SP,fence:[1290,1375]}:SP)[b.dataset.p];b.style.left=q[0]/25.6+'%';b.style.top=q[1]/16+'%'});place();small.addEventListener('change',place);mid.addEventListener('change',place);
const ez=v=>v<0?0:v>1?1:1-(1-v)**3;let swing=0,want=0,raf=0,last=0;
function draw(p){const s=st[p],{x:g,w,h,im}=s;g.clearRect(0,0,w,h);if(!s.ok||s.t<=0)return;
 if(p==='gate'&&swing>0){leaf(g,im,w,h);return}
 if(s.t>=1){g.drawImage(im,0,0);return}
 // bars rise one after another, working outward from the middle
 const n=p==='fence'?14:p==='balcony'?8:9,mid=p==='fence'?1703:w/2,far=Math.max(mid,w-mid);
 for(let i=0;i<w;i+=n){const d=Math.abs(i+n/2-mid)/far,a=ez((s.t*1.45-d)/.45);if(a<=0)continue;const vis=Math.max(1,h*a);g.globalAlpha=Math.min(1,a*1.6);g.drawImage(im,i,0,n,vis,i,h-vis,n,vis)}g.globalAlpha=1}
// each leaf turns on its own hinge, away from you
function leaf(g,im,w,h){const m=w/2,a=swing*1.18,cs=Math.cos(a),sn=Math.sin(a),D=3.1;for(const s of[0,1]){const cols=77;for(let i=0;i<cols;i++){const u0=i/cols,u1=(i+1)/cols,f=u=>{const k=D/(D+u*sn);return[u*cs*k,k]},[p0,k]=f(u0),[p1]=f(u1);const sx=s?w-u1*m:u0*m,dx=s?w-p1*m:p0*m,dw=(p1-p0)*m+.6;g.drawImage(im,sx,0,m/cols,h,dx,h*.12*(1-k)*-1+h*(1-k)*.18,dw,h*k)}}}
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(step)}}
function step(t){raf=0;const dt=Math.min(50,t-last)/1000;last=t;let more=0;for(const p in st){const s=st[p],to=s.on?1:0;if(!s.ok)continue;if(s.t!==to){const v=still?9:(p==='fence'?.62:.8);s.t=to?Math.min(1,s.t+dt*v):Math.max(0,s.t-dt*2.4);draw(p);more=1}else if(s.d!==s.t){s.d=s.t;draw(p)}}
 if(swing!==want){const k=still?9:1.1;swing=want>swing?Math.min(want,swing+dt*k):Math.max(want,swing-dt*k);draw('gate');more=1}if(more)raf=requestAnimationFrame(step)}
const sw=$('#swing');
function set(p,on){st[p].on=on;$$(`.spot[data-p=${p}]`).forEach(b=>b.classList.toggle('on',on));$(`.kit button[data-p=${p}]`).setAttribute('aria-pressed',on);if(p==='gate'){sw.hidden=!on;if(!on){want=0;swing=0;sw.textContent='Open the gate'}}
 const n=Object.values(st).filter(s=>s.on).length;$('#kt').textContent=n===4?'The house is finished':'Put the iron on this house';kick()}
let touched=0;$$('.spot').forEach(b=>b.onclick=()=>{touched=1;set(b.dataset.p,true)});$$('.kit button').forEach(b=>b.onclick=()=>{touched=1;set(b.dataset.p,!st[b.dataset.p].on)});
sw.onclick=()=>{want=want?0:1;sw.textContent=want?'Close the gate':'Open the gate';kick()};
setTimeout(()=>{if(!touched)set('rails',true)},still?0:1100);
const mb=$('#mb'),nv=$('#nav'),menu=o=>{nv.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};mb.onclick=e=>{e.stopPropagation();menu(!nv.classList.contains('open'))};document.addEventListener('click',()=>menu(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nv.classList.contains('open')){menu(false);mb.focus()}});
// pattern numbers, as on their own gallery pages
const T='h1 h2 h11 h12 h17 h20 h30 h32 h34 g1 g6 g11 g19 g27 g28 g31 g34 f2 f3 f7 b1 b4 b5 b8 b12 b14 l2'.split(' '),
G=[['handrails-list','Handrails','h'],['gates','Gates','g'],['fences','Fences','f'],['balconies','Balconies','b'],['landings','Landings','l']],nm=k=>k[0].toUpperCase()+' '+k.slice(1),tall={g19:1,g27:1,g28:1,b14:1};
const one={h:'Handrail',g:'Gate',f:'Fence',b:'Balcony',l:'Landing'};let cur='h2';
$('#groups').innerHTML=G.map(([id,t,l])=>`<div class="grp" id="${id}"><h3>${t}</h3><div class="th">${T.map((k,i)=>k[0]===l?`<button data-k="${k}" aria-pressed="${k===cur}" aria-label="${one[l]} ${nm(k)}"><i style="background-position:${i%9*12.5}% ${(i/9|0)*50}%"></i>${nm(k)}</button>`:'').join('')}</div></div>`).join('');
const ph=$('#ph');function show(k){cur=k;$$('.th button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));$('#no').textContent=nm(k);$('#cp').textContent=G.find(g=>g[2]===k[0])[1];$('#ask').textContent='Ask about '+nm(k);const im=new Image;ph.classList.add('off');im.onload=()=>{if(cur!==k)return;setTimeout(()=>{ph.src=im.src;ph.alt=one[k[0]]+' '+nm(k);ph.classList.toggle('tall',!!tall[k]);ph.classList.remove('off')},still?0:180)};im.onerror=()=>ph.classList.remove('off');im.src=`assets/w-${k}.webp`}
$('#groups').onclick=e=>{const b=e.target.closest('button');if(!b)return;show(b.dataset.k);const r=$('#big').getBoundingClientRect();if(small.matches&&(r.top<0||r.bottom>innerHeight))$('#big').scrollIntoView({block:'start',behavior:still?'auto':'smooth'})};
$('#ask').onclick=()=>{const m=$('#msg');m.value=`I like ${one[cur[0]].toLowerCase()} ${nm(cur)}.\n`+m.value.replace(/^I like .*?\.\n/,'');$('#contact form').scrollIntoView({block:'center',behavior:still?'auto':'smooth'});m.focus({preventScroll:true})};
const lb=$('#lb');$('#big').onclick=()=>{const i=$('img',lb);i.src=ph.src;i.alt=ph.alt;lb.showModal()};$('#lx').onclick=()=>lb.close();lb.onclick=e=>{if(e.target===lb||e.target.tagName==='IMG')lb.close()};
$$('.stay').forEach(a=>a.onclick=e=>e.preventDefault());
$('#f').onsubmit=e=>{e.preventDefault();const o=$('#ok');o.hidden=false;o.innerHTML='This is a design preview. Please contact Atlantic Iron at <span style="white-space:nowrap">910-762-0026</span>.'}})();
