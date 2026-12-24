(function(){
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,E=window.Engine||{};
/* find the miss */
if(E.ok){
const say=$('say'),bs=[...$('cyls').children],lab=$('lab'),rev=$('rev'),again=$('again'),snd=$('snd');let tm=0,ac=null,out=null,heard=new Set();
const mark=n=>{bs.forEach((b,i)=>b.setAttribute('aria-pressed',n===i+1));lab.textContent=n?'Cylinder '+n:'All four cylinders'};
const put=()=>bs.forEach((b,i)=>{const[x]=E.at(i+1,-1.5),c=$('engine');b.style.transform=`translate(${x+c.offsetLeft}px,${c.offsetTop+c.offsetHeight+27}px)`});
const pick=n=>{if(E.fixed){E.pick=E.pick===n?0:n;mark(E.pick);E.kick();return}clearTimeout(tm);E.pick=n;mark(n);E.kick();
 if(n!==E.missing){heard.add(n);say.textContent=`Cylinder ${n} is firing. Try another.`;return}
 say.textContent=`Cylinder ${n}. Nothing there.`;tm=setTimeout(()=>{E.fixed=true;say.textContent=`Found it. Cylinder ${n} is firing again, and the engine runs smooth.`;rev.hidden=again.hidden=false;snd.hidden=true;tm=setTimeout(()=>{E.pick=0;mark(0);E.kick()},2600);E.kick()},calm?600:1700)};
bs.forEach((b,i)=>b.onclick=()=>pick(i+1));E.listeners.pick=pick;E.listeners.size=put;put();
again.onclick=()=>{clearTimeout(tm);const o=[1,2,3,4].filter(n=>n!==E.missing);E.missing=o[Math.floor(Math.random()*3)];E.fixed=false;E.pick=0;E.rev=0;mark(0);say.textContent='Another one has dropped out. Tap a cylinder to listen to it.';rev.hidden=again.hidden=true;snd.hidden=false;E.kick();bs[0].focus({preventScroll:true})};
const gas=v=>e=>{if(e.type==='keydown'&&![' ','Enter'].includes(e.key))return;if(e.type==='keydown')e.preventDefault();E.rev=v;E.kick()};
rev.addEventListener('pointerdown',gas(1));rev.addEventListener('keydown',gas(1));for(const t of['pointerup','pointercancel','blur'])addEventListener(t,gas(0));rev.addEventListener('keyup',gas(0));rev.addEventListener('blur',gas(0));rev.addEventListener('contextmenu',e=>e.preventDefault());
/* sound: a soft thump for each cylinder that fires */
let on=false;snd.onclick=()=>{on=!on;snd.setAttribute('aria-pressed',on);snd.textContent=on?'Sound off':'Sound on';if(on&&!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=.5;out.connect(ac.destination)}catch(e){ac=null}}if(ac)on?ac.resume():ac.suspend()};
const thump=n=>{const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(118+n*5,t);o.frequency.exponentialRampToValueAtTime(44,t+.11);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.8,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.17);o.connect(g).connect(out);o.start(t);o.stop(t+.2)};
/* heartbeat line */
const c=$('ecg'),x=c.getContext('2d');let W=0,H=0,D=1,hist=[],now=0;const fit=()=>{D=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D};fit();new ResizeObserver(()=>{fit();line()}).observe(c);
const SP=170;const shape=u=>u<0?0:-8*Math.exp(-Math.pow((u-.035)/.014,2))+36*Math.exp(-Math.pow((u-.075)/.0125,2))-15*Math.exp(-Math.pow((u-.115)/.014,2))+7*Math.exp(-Math.pow((u-.21)/.035,2));
function line(){x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);const m=H*.68,k=H/112,hx=W-Math.max(20,W*.05);const vis=hist.filter(b=>!E.pick||b.n===E.pick);x.lineWidth=3;x.lineJoin='round';x.strokeStyle='#38b6f2';x.beginPath();
 const live=vis.filter(b=>b.ok);for(let i=0;i<=hx;i+=2){const t=now-(hx-i)/SP;let y=0;for(const b of live){const u=t-b.t;if(u>-.02&&u<.4)y+=shape(u)}x[i?'lineTo':'moveTo'](i,m-y*k)}x.stroke();
 x.lineWidth=2.5;x.strokeStyle='#fff';for(const b of vis)if(!b.ok){const X=hx-(now-b.t-.075)*SP;if(X<hx&&X>-10){x.beginPath();x.arc(X,m,7,0,7);x.fillStyle='#111417';x.fill();x.stroke()}}
 x.fillStyle='#fff';x.beginPath();x.arc(hx,m-live.reduce((a,b)=>{const u=now-b.t;return u<.4?a+shape(u):a},0)*k,5,0,7);x.fill()}
E.listeners.beat=(n,ok)=>{hist.push({t:now,n,ok});if(hist.length>90)hist.shift();if(on&&ac&&ok&&(!E.pick||E.pick===n))thump(n)};
/* fill the line with a few seconds of history so it never starts empty */
for(let i=0;i<60;i++){const n=[1,3,4,2][i%4];hist.push({t:-(60-i)*.43,n,ok:n!==E.missing})}
E.listeners.frame=dt=>{if(!calm)now+=dt;else hist.forEach(b=>{b.ok=E.fixed||b.n!==E.missing});line()};line();E.kick()}else $('say').textContent='We track down the one that isn\u2019t firing.';
/* jobs */
const rb=[...$('reel').children],nt=[...$('note').children];rb.forEach((b,i)=>b.onclick=()=>{rb.forEach((q,j)=>q.setAttribute('aria-pressed',i===j));nt.forEach((q,j)=>q.classList.toggle('on',i===j))});
/* odometer: intervals from the shop's maintenance page */
const IT=[['Engine oil, full synthetic','every 5,000 to 10,000 miles',5e3,1e4],['Transmission fluid','every 50,000 miles',46e3,5e4],['Power steering fluid','every 40,000 to 80,000 miles',4e4,8e4],['Drive belts','they typically last 60,000 to 100,000 miles',6e4,1e5],['Brake fluid','every 100,000 miles',94e3,1e5],['Engine coolant','every 100,000 miles',94e3,1e5]];
const od=$('odo'),mi=$('mi'),ul=$('due');for(let i=0;i<6;i++){const d=document.createElement('i');if(i===2)d.className='gap';d.innerHTML='<b>'+[...Array(10).keys()].map(n=>`<u>${n}</u>`).join('')+'</b>';od.append(d)}
const li=IT.map(t=>{const l=document.createElement('li');l.innerHTML=`<b>${t[0]}</b><span></span>`;ul.append(l);return l});
const miles=()=>{const v=+mi.value,s=String(v).padStart(6,'0');[...od.children].forEach((d,i)=>d.firstChild.style.transform=`translateY(${-10*s[i]}%)`);mi.setAttribute('aria-valuetext',v.toLocaleString('en-US')+' miles');IT.forEach(([n,t,lo,hi],i)=>{const r=v?(v%hi||hi):0,on=r>=lo;li[i].classList.toggle('on',on);li[i].lastChild.textContent=on?'Due about now, '+t:t[0].toUpperCase()+t.slice(1)})};
mi.addEventListener('input',()=>{od.classList.add('drag');miles()});mi.addEventListener('change',()=>od.classList.remove('drag'));miles();
$('form').addEventListener('submit',e=>{e.preventDefault();$('sent').textContent='This is a design preview. Please contact Cape Fear Auto Clinic at 910-789-0450.'});
})();
