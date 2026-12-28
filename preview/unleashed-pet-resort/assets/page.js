(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)');
/* the wide picture drifts as you scroll past it */
const wide=$('#wide'),play=$('.play');
function drift(){if(still.matches)return;const r=play.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const t=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height)));wide.style.transform=`translate3d(${-(wide.offsetWidth-play.offsetWidth)*(1-t)}px,0,0)`}
let q=0;addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;drift()})},{passive:true});addEventListener('resize',drift);wide.addEventListener('load',drift);drift();

/* the hanging photo swings when brushed or tapped */
const pr=$('#print');let a=-2.5,v=0,run=0;
function sw(){v+=(-1-a)*.035;v*=.965;a+=v;pr.style.setProperty('--r',a.toFixed(2)+'deg');if(Math.abs(v)>.01||Math.abs(a+1)>.05)requestAnimationFrame(sw);else run=0}
function push(e){if(still.matches)return;const r=pr.getBoundingClientRect();v+=((e.clientX<r.left+r.width/2)?-1:1)*(e.type==='pointerdown'?1.1:.7);if(!run){run=1;requestAnimationFrame(sw)}}
pr.addEventListener('pointerenter',push);pr.addEventListener('pointerdown',push);

/* 12 weeks from a birthday. Dates only, no times, so no clock can shift them. */
const born=$('#born'),t2=$('#t2'),t1=$('#t1'),say=$('#age-say'),tag=$('#tag');
const et=()=>Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'numeric',day:'numeric',weekday:'long',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
const day=864e5,today=()=>{const e=et();return Date.UTC(+e.year,e.month-1,+e.day)};
const f=(d,o)=>new Intl.DateTimeFormat('en-US',{timeZone:'UTC',...o}).format(d);
let was='';
function age(){
  const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(born.value);let big='Pick a birthday',top='12 weeks',s='';
  if(m&&+m[1]>1990){const b=Date.UTC(+m[1],m[2]-1,+m[3]),n=today(),w=b+84*day,k=Math.round((w-n)/day);
    if(b>n){big='Not born yet';s='That birthday is in the future. Check the date.'}
    else{big=f(w,{month:'short',day:'numeric',year:'numeric'});const L=f(w,{month:'long',day:'numeric',year:'numeric'});
      s=k>1?`Your puppy turns 12 weeks on ${L}, ${k} days from now.`:k===1?`Your puppy turns 12 weeks tomorrow, ${L}.`:k===0?`Your puppy turns 12 weeks today, ${L}.`:n-b>365*day?`Your dog turned 12 weeks on ${L}.`:`Your puppy turned 12 weeks on ${L}.`}}
  t1.textContent=top;t2.textContent=big;say.textContent=s;
  if(s&&s!==was&&!still.matches){tag.classList.remove('swing');void tag.offsetWidth;tag.classList.add('swing')}was=s;
}
born.addEventListener('input',age);born.addEventListener('change',age);$('#age').addEventListener('submit',e=>e.preventDefault());

/* the week as a board fence: one board a day */
const H=[['Monday',7,18],['Tuesday',7,18],['Wednesday',7,18],['Thursday',7,18],['Friday',7,18],['Sunday',17,18]],F=$('#fence'),T=h=>`${h>12?h-12:h}${h<12?'am':'pm'}`;
H.forEach(([d,o,c])=>{const r=document.createElement('div');r.className='rail';r.dataset.d=d;r.setAttribute('role','listitem');r.innerHTML=`<div class="board"><b>${d}</b><span>${T(o)} to ${T(c)}</span></div>`;F.append(r)});
for(const x of [3,34,66,97]){const p=document.createElement('i');p.className='post';p.style.left=x+'%';F.append(p)}
function now(){const e=et(),h=+e.hour+ +e.minute/60,d=e.weekday,r=H.find(x=>x[0]===d);
  F.querySelectorAll('.rail').forEach(x=>{const t=x.dataset.d===d;x.classList.toggle('today',t);t?x.setAttribute('aria-current','date'):x.removeAttribute('aria-current')});
  $('#now').textContent=r?(h<r[1]?`Today: opens at ${T(r[1])}`:h<r[2]?`Today: open until ${T(r[2])}`:`Today’s hours were ${T(r[1])} to ${T(r[2])}`):''}
now();setInterval(now,30000);

/* preview form: nothing is sent or kept */
$('#ask').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact Unleashed Pet Resort at 704-574-0459.'});
})();
