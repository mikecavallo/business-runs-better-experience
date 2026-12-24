(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)');
/* Copy shortened from the Home and Membership Package pages. */
const S=[
 {n:'Free intro',h:'Start free',p:'A 30-minute introductory session at our reformer and tower studio in Wilmington. No obligation.',a:'Ask for a free intro',m:'I would like to book the free 30-minute introductory session.'},
 {n:'Reformer',h:'Reformer',p:'Core strength, flexibility, coordination and balance, on a carriage that pulls back.',a:'Ask about Reformer',m:'I would like to ask about Pilates Reformer classes.'},
 {n:'Tower',h:'Tower',p:'A steadier base. Sit, stand or lie down and work against the springs.',a:'Ask about Tower',m:'I would like to ask about Pilates Tower classes.'},
 {n:'Reformer With Me',h:'Reformer With Me',p:'The instructor works out alongside you. Best once you know the reformer.',a:'Ask about With Me',m:'I would like to ask about Reformer With Me classes.'},
 {n:'Private',h:'Private',p:'Built around your body and your goals. Solo or duo, 30 or 60 minutes.',a:'Ask about private sessions',m:'I would like to ask about private sessions.'}
];
const hero=$('#hero'),head=$('#head'),mach=$('#machine'),car=$('#carriage'),imgs=$$('img',car),coil=$('#coil'),uses=$$('#springs use'),spot=$('#spot'),stops=$$('#stops button'),gap=$('#gap');
let W,pad,small,C=[],x=0,v=0,target=0,at=-1,held=null,raf=0,last=0,lo=80,hi=150,mid=0,amp=13;

/* A spring seen from the side: a coil of n turns, r wide loops, drawn from a to b. */
function spring(a,b,y,n,amp,r){let d=`M${a} ${y}L${a+6} ${y}`;const L=b-a-12,N=Math.round(n*20);r=Math.max(r,L/n*.27);for(let i=0;i<=N;i++){const t=i/N,q=t*n*6.28318;d+=`L${(a+6+L*t-r*Math.sin(q)).toFixed(1)} ${(y+amp*Math.cos(q)-amp*Math.max(0,1-i/5)-amp*Math.max(0,1-(N-i)/5)).toFixed(1)}`}return d+`L${b} ${y}`}

function lay(){
 W=document.documentElement.clientWidth;small=W<=900;pad=parseFloat(getComputedStyle(head).left)||parseFloat(getComputedStyle(head).paddingLeft)||20;
 const H=small?innerHeight:hero.clientHeight;
 const hs=small?Math.min(W*.168,96):Math.min(W*.0885,H*.165);hero.style.setProperty('--hs',hs+'px');
 const mh=small?Math.min(W*.78,H*.33):H-64-hs*1.96-46;hero.style.setProperty('--mh',mh+'px');
 const c0=small?W*.3:pad+262,end=small?W*.62:W*.655;C=S.map((_,i)=>c0+(end-c0)*i/4);
 const gh=small?0:Math.min(212,mh*.63);hero.style.setProperty('--gh',gh+'px');
 const top=small?18:gh+14,room=mh-top-14;amp=Math.min(15,room/9);mid=top+room/2;hero.style.setProperty('--bt',top+'px');
 uses.forEach((u,i)=>u.setAttribute('y',top+room*(i+.5)/4));
 if(!small)stops.forEach((b,i)=>b.style.left=C[i]+'px');
 const half=(C[1]-C[0])/2;imgs.forEach((m,i)=>m.style.width=W-C[i]+(i?half:0)+(small?16:44)+'px');
 /* widest setting that still fits */
 const max=W-pad*2;let a=50,b=150;const wide=w=>{head.style.fontStretch=w+'%';return Math.max(...$$('span',head).map(s=>{const r=document.createRange();r.selectNodeContents(s);return r.getBoundingClientRect().width}))};
 if(wide(150)<=max)hi=150;else{for(let i=0;i<9;i++){const m=(a+b)/2;wide(m)<=max?a=m:b=m}hi=a}
 lo=50+(hi-50)*(small?.3:.2);
 if(at<0)at=0;target=C[at];if(!held)x=target;v=0;paint()
}
function paint(){
 const p=(x-C[0])/(C[4]-C[0]);head.style.fontStretch=Math.max(50,Math.min(150,lo+(hi-lo)*Math.max(-.12,Math.min(1.02,p)))).toFixed(1)+'%';
 car.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`;spot.style.transform=`translate3d(${x.toFixed(1)}px,${mid.toFixed(1)}px,0)`;
 coil.setAttribute('d',spring(pad+8,x,0,small?13:19,amp,small?4.5:6.5));
}
function show(i,quiet){if(i===at)return;at=i;const s=S[i];
 imgs.forEach((m,k)=>m.classList.toggle('on',k===i));stops.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 spot.setAttribute('aria-valuenow',i+1);spot.setAttribute('aria-valuetext',s.n);
 $('#gt').textContent=s.h;$('#gp').textContent=s.p;const a=$('#ga');a.textContent=s.a;a.dataset.msg=s.m;
 if(!still.matches&&!quiet)gap.animate([{opacity:0,transform:'translateX(-10px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.23,1,.32,1)'})}
const nearest=()=>C.reduce((b,c,i)=>Math.abs(c-x)<Math.abs(C[b]-x)?i:b,0);
function tick(t){const dt=Math.min(.032,(t-last)/1000||.016);last=t;
 if(held){x+=(held.to-x)*(1-Math.exp(-dt*26));show(nearest())}
 else for(let k=0;k<4;k++){const h=dt/4;v+=((target-x)*150-v*13)*h;x+=v*h}
 paint();
 if(!held&&Math.abs(target-x)<.15&&Math.abs(v)<2){x=target;v=0;paint();raf=0;return}
 raf=requestAnimationFrame(tick)}
const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
function go(i,instant){i=Math.max(0,Math.min(4,i));show(i,instant);target=C[i];if(still.matches||instant){x=target;v=0;paint()}else run()}

function grab(e){if(e.button)return;held={from:x-e.clientX,to:x,id:e.pointerId};hero.classList.add('held');run()}
function pull(e){if(!held||e.pointerId!==held.id)return;let n=held.from+e.clientX;const a=C[0],b=C[4];
 if(n<a)n=a-(a-n)*.18;if(n>b)n=b+(n-b)*.22;held.to=n;if(still.matches){x=n;show(nearest());paint()}}
function drop(e){if(!held||e.pointerId!==held.id)return;x=x+(held.to-x)*.5;held=null;hero.classList.remove('held');go(nearest())}
for(const el of [spot,car]){el.addEventListener('pointerdown',e=>{grab(e);el.setPointerCapture(e.pointerId)});el.addEventListener('pointermove',pull);el.addEventListener('pointerup',drop);el.addEventListener('pointercancel',drop);el.addEventListener('dragstart',e=>e.preventDefault())}
stops.forEach((b,i)=>b.addEventListener('click',()=>go(i)));
spot.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();go(at+k,true)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:4,true)}});
$('#ga').dataset.msg=S[0].m;

/* packs: each coil is a class, all drawn at one scale */
const packs=$$('.pack');let widths=[];
const coilw=(el,k)=>{const b=$('.cs',el).clientWidth,n=+el.dataset.n,unit=b/20/1.16;$('path',el).setAttribute('d',spring(1,Math.max(24,unit*n*k),$('.cs',el).clientHeight/2,n,W<=900?17:24,W<=900?3.2:7))};
const st=new Map(packs.map(p=>[p,{k:1,v:0,t:1,raf:0}]));
function flex(p,t){const s=st.get(p);s.t=t;if(still.matches){s.k=t;coilw(p,t);return}if(s.raf)return;let l=performance.now();const f=n=>{const dt=Math.min(.032,(n-l)/1000||.016);l=n;for(let i=0;i<4;i++){s.v+=((s.t-s.k)*190-s.v*9)*dt/4;s.k+=s.v*dt/4}coilw(p,s.k);if(Math.abs(s.t-s.k)<.0008&&Math.abs(s.v)<.004){s.k=s.t;coilw(p,s.k);s.raf=0;return}s.raf=requestAnimationFrame(f)};s.raf=requestAnimationFrame(f)}
const choose=p=>packs.forEach(q=>{const y=q===p;q.classList.toggle('on',y);q.setAttribute('aria-pressed',y);flex(q,y?1.16:1)});
packs.forEach(p=>{p.setAttribute('aria-pressed','false');p.addEventListener('click',()=>{choose(p);fill(`I would like to ask about ${p.dataset.m}.`)});
 p.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!p.classList.contains('on'))flex(p,1.1)});p.addEventListener('pointerleave',()=>flex(p,p.classList.contains('on')?1.16:1))});

/* sentence */
const E=['new to Pilates','used to the reformer'],G=['a stronger core.','to stand and stretch.','to work out with my instructor.','sessions built around me.'];
let e=0,g=0;const q1=$('#q1'),q2=$('#q2');
function match(first){q1.textContent=E[e];q2.textContent=G[g];
 let t,p,m;const intro='Start with the free 30-minute intro. ';
 if(g===3){t='Private';p=(e?'':intro)+'Solo or duo, 30 or 60 minutes, focused on your body’s needs and goals.';m='private sessions'}
 else if(g===1){t='Pilates Tower';p=(e?'':intro)+'Sit, stand or lie down and work with the springs to build strength, flexibility and endurance.';m='Pilates Tower classes'}
 else if(g===2&&e){t='Reformer With Me';p='The instructor is on a machine too, working out with you while watching and correcting.';m='Reformer With Me classes'}
 else if(g===2){t='Pilates Reformer';p=intro+'Reformer With Me is best once you have some experience, so begin here for a closer eye.';m='Pilates Reformer classes, then Reformer With Me later'}
 else{t='Pilates Reformer';p=(e?'':intro)+'Core strength, flexibility, coordination and balance throughout the body.';m='Pilates Reformer classes'}
 $('#at').textContent=t;$('#ap').textContent=p;$('#aa').dataset.msg=`I’m ${E[e]} and I would like to ask about ${m}.`;
 if(!first&&!still.matches)$('#at').animate([{fontStretch:'60%'},{fontStretch:'112%'},{fontStretch:'100%'}],{duration:460,easing:'cubic-bezier(.23,1,.32,1)'})}
const snap=b=>{if(!still.matches)b.animate([{fontStretch:'58%'},{}],{duration:340,easing:'cubic-bezier(.23,1,.32,1)'})};
q1.addEventListener('click',()=>{e=1-e;match();snap(q1)});q2.addEventListener('click',()=>{g=(g+1)%4;match();snap(q2)});

/* preview form */
const msg=$('#msg');let own=false;msg.addEventListener('input',()=>own=msg.value.trim()!=='');
function fill(t){if(!own&&t)msg.value=t}
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#contact"]');if(a)fill(a.dataset.msg)});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact The Pilates Spot at 910-707-3730.'});

const all=()=>{lay();packs.forEach(p=>coilw(p,st.get(p).k))};
let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(all,60)});
match(true);all();
document.fonts.load('560 100px Anybody').catch(()=>{}).then(()=>{all();if(!still.matches){x=C[3];paint();setTimeout(()=>{if(!held&&at===0)run()},350)}});
})();
