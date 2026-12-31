(()=>{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=x=>Math.min(1,Math.max(0,x));
const bg=$('.burger'),mn=$('#menu'),mt=o=>{bg.setAttribute('aria-expanded',o);mn.classList.toggle('open',o)};bg.addEventListener('click',()=>mt(bg.getAttribute('aria-expanded')!='true'));mn.addEventListener('click',()=>mt(false));addEventListener('keydown',e=>{if(e.key=='Escape')mt(false)});

/* ---------- the camera ---------- */
const hero=$('.hero'),st=$('.stage'),cv=$('canvas',st),c=cv.getContext('2d',{alpha:false}),dial=$('input',st),go=$('.go'),gl=$('span',go);
let ph,N,fr,cur=0,want=0,drawn=-1,on=false,last=0,play=0,W,H,dpr;
function set(){const p=matchMedia('(max-width:760px)').matches;if(p===ph)return;ph=p;N=p?36:48;fr=Array(N).fill(null);drawn=-1;
 // rough steps first, then the frames between, so a drag works before everything has arrived
 const q=[];for(const s of [12,6,3,1])for(let i=0;i<N;i+=s)if(!q.includes(i))q.push(i);if(!q.includes(N-1))q.splice(4,0,N-1);
 const dir=p?'m':'d';let k=0;const next=()=>{if(ph!==p||k>=q.length)return;const i=q[k++],im=new Image;im.onload=()=>{const ok=()=>{if(ph===p){fr[i]=im;if(Math.abs(cur*(N-1)-i)<13)draw(true)}next()};im.decode?im.decode().then(ok,next):ok()};im.onerror=next;im.src=`assets/${dir}/${String(i).padStart(2,'0')}.webp`};
 for(let j=0;j<4;j++)next()}
function near(x){for(let d=0;d<N;d++){if(fr[x-d])return x-d;if(fr[x+d])return x+d}return -1}
function draw(force){const i=near(Math.round(cur*(N-1)));if(i<0||(i==drawn&&!force))return;drawn=i;const m=fr[i],z=ph?1+.08*(1-i/(N-1)):1,s=z*Math.max(W/m.naturalWidth,H/m.naturalHeight),w=m.naturalWidth*s,h=m.naturalHeight*s;c.drawImage(m,(W-w)/2,(H-h)*(ph?1:.45),w,h);st.classList.add('ok')}
function size(){set();dpr=Math.min(devicePixelRatio||1,ph?2:1.5);W=cv.width=Math.round(st.clientWidth*dpr);H=cv.height=Math.round(st.clientHeight*dpr);draw(true)}
function ui(){hero.style.setProperty('--u',cur.toFixed(3));hero.classList.toggle('end',cur>.8);if(document.activeElement!==dial||play)dial.value=Math.round(want*1000);dial.setAttribute('aria-valuetext',want<.25?'Close on the window':want<.7?'The walls end':'The whole set');gl.textContent=want>.5?'Move in':'Pull back'}
function step(n){const dt=cl((n-last)/50)*.05;last=n;
 if(play){want=cl(want+play*dt/3.6);if(want==(play>0?1:0))play=0;cur=want}
 else cur+=(want-cur)*(1-Math.exp(-dt/.07));
 if(Math.abs(want-cur)<.0008)cur=want;draw();ui();if(play||cur!=want)requestAnimationFrame(step);else on=false}
function run(){if(!on){on=true;last=performance.now();requestAnimationFrame(step)}}
go.addEventListener('click',()=>{const d=play?-play:want>.5?-1:1;if(still){want=cur=d>0?1:0;draw();ui();dial.value=want*1000;return}play=d;run()});
dial.addEventListener('input',()=>{play=0;want=dial.value/1000;run()});
let d0=null;
st.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('.track'))return;d0={x:e.clientX,w:want};play=0;st.setPointerCapture(e.pointerId);st.classList.add('drag')});
st.addEventListener('pointermove',e=>{if(!d0)return;want=cl(d0.w+(e.clientX-d0.x)/(st.clientWidth*.6));run()});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>st.addEventListener(n,()=>{d0=null;st.classList.remove('drag')}));
new ResizeObserver(size).observe(st);size();ui();

/* ---------- what the scene needs ---------- */
const sets=$$('.sets img');$$('.picks input').forEach(r=>r.addEventListener('change',()=>{const a=sets.findIndex(i=>i.classList.contains('on')),b=+r.value;if(a==b)return;sets.forEach(i=>i.classList.remove('was','on'));sets[a].classList.add('was');sets[b].offsetWidth;sets[b].classList.add('on')}));
sets.forEach(i=>i.loading='eager');

/* ---------- credits ---------- */
const reel=$('.reel'),li=$$('li',reel),pb=$('.play'),fi=$('.find input'),ct=$('.count'),norm=s=>s.toLowerCase().replace(/[’']/g,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
let rolling=false,y=0,rl=0;
const stop=()=>{rolling=false;pb.textContent='Roll credits';pb.setAttribute('aria-pressed',false)};
function rollit(n){if(!rolling)return;const dt=cl((n-rl)/50)*.05;rl=n;y+=dt*95;reel.scrollTop=y;if(y>=reel.scrollHeight-reel.clientHeight-1){stop();return}requestAnimationFrame(rollit)}
pb.addEventListener('click',()=>{if(rolling)return stop();rolling=true;y=reel.scrollTop;if(y>=reel.scrollHeight-reel.clientHeight-2)y=0;pb.textContent='Stop';pb.setAttribute('aria-pressed',true);rl=performance.now();requestAnimationFrame(rollit)});
['wheel','touchstart','pointerdown','keydown'].forEach(n=>reel.addEventListener(n,()=>rolling&&stop(),{passive:true}));
fi.addEventListener('input',()=>{stop();const q=norm(fi.value.trim());let n=0;li.forEach(l=>{const y=norm(l.textContent).includes(q);l.hidden=!y;n+=y});reel.scrollTop=0;ct.textContent=q?(n?`${n} of ${li.length} titles`:'No title matches'):`${li.length} titles`});

$('.form').addEventListener('submit',e=>{e.preventDefault();$('.said').textContent="This is a design preview. Please contact Strickland's Set Services at (910) 726-9791."});
})();
