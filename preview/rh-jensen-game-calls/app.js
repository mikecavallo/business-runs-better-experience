(()=>{const $=(q,r=document)=>r.querySelector(q),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const b=$('.burger'),m=$('#menu'),t=o=>{b.setAttribute('aria-expanded',o);m.classList.toggle('open',o)};b.addEventListener('click',()=>t(b.getAttribute('aria-expanded')!='true'));m.addEventListener('click',()=>t(false));addEventListener('keydown',e=>{if(e.key=='Escape')t(false)});
/* the duck call */
const blow=$('.blow'),say=$('.say p'),room=$('.marsh'),M=window.Marsh;let on=false,k=0,tm=0,used=false;
const text=(a,c='')=>{say.innerHTML='<b></b> <span></span>';say.firstChild.textContent=a;say.lastChild.textContent=c};
if(!M)text('Press and hold the call.','It makes a sound.');
const hail=[[.40,330,.46],[.27,322,.33],[.21,312,.27],[.17,304,.23],[.15,296,.21],[.14,290,.34]];
const puff=()=>{if(still)return;const r=blow.getBoundingClientRect(),q=room.getBoundingClientRect(),e=document.createElement('i'),s=.6+Math.random()*.6;e.className='puff';e.style.left=r.left-q.left+r.width*.955+'px';e.style.top=r.top-q.top+r.height*.10+'px';room.insertBefore(e,blow);e.animate([{transform:'scale(.15)',opacity:.9},{transform:`translate(${60+Math.random()*60}px,${-46-Math.random()*50}px) scale(${1.5*s+.8})`,opacity:0}],{duration:1500+Math.random()*700,easing:'cubic-bezier(.1,.6,.4,1)'}).onfinish=()=>e.remove()};
const note=()=>{if(!on)return;const n=hail[k]||[.13+Math.random()*.05,286+Math.random()*26,.24+(k%4==1?.22:0)];k++;Snd.quack(n[0],n[1]);if(M)M.call(n[2]+.05);puff();tm=setTimeout(note,n[2]*1000)};
const go=()=>{if(on)return;on=true;k=0;used=true;blow.classList.add('on');Snd.on();clearTimeout(tm);note()},stop=()=>{on=false;blow.classList.remove('on')};
blow.addEventListener('pointerdown',e=>{if(e.button)return;go();try{blow.setPointerCapture(e.pointerId)}catch(_){}});['pointerup','pointercancel','lostpointercapture','blur'].forEach(n=>blow.addEventListener(n,stop));
blow.addEventListener('keydown',e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();go()}});blow.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter')stop()});blow.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});addEventListener('blur',stop);
if(M)M.onsay=(s,n)=>{if(!used)return;if(s=='turn')text('They heard you.','Keep calling.');if(s=='lost')text('They lost interest.','Call them back.');if(s=='in')text('Here they come.');if(s=='down')text(n+' ducks on the water.','Call the next flock.')};
const mu=$('.mute');mu.addEventListener('click',()=>{const x=mu.getAttribute('aria-pressed')!='true';mu.setAttribute('aria-pressed',x);mu.textContent=x?'Unmute':'Mute';Snd.mute(x)});
/* the box call */
const lid=$('.lid'),box=$('.boxcall'),tr=$('.try'),A=17;let a=-9,held=0,sx=0,sa=0,v=0,last=0,raf=0,dir=0,far=0,strokes=0,la=a;
const set=x=>{a=Math.max(-A,Math.min(A,x));lid.style.setProperty('--a',a+'deg')};
const tick=n=>{const dt=Math.max(.004,(n-last)/1000);last=n;const s=(a-la)/dt;la=a;v+=(Math.abs(s)-v)*.45;Snd.rub(v>6?Math.min(.55,v/170):0,(a+A)/(2*A));raf=(held||v>1)?requestAnimationFrame(tick):(Snd.rub(0,.5),0)};
const wake=()=>{if(!raf){last=performance.now()-16;la=a;raf=requestAnimationFrame(tick)}};
const count=()=>{const d=Math.sign(a-far);if(Math.abs(a-far)>13&&d!=dir){dir=d;far=a;strokes++;if(strokes==2)tr.textContent='Keep going, like a hen.';if(strokes==6){tr.textContent='Gobble! A Tom answered.';Snd.gobble();strokes=2}}else if(d==dir&&dir)far=dir>0?Math.max(far,a):Math.min(far,a)};far=a;
lid.addEventListener('pointerdown',e=>{if(e.button)return;held=1;sx=e.clientX;sa=a;lid.classList.add('held');Snd.on();try{lid.setPointerCapture(e.pointerId)}catch(_){}wake()});
lid.addEventListener('pointermove',e=>{if(!held)return;const h=lid.offsetHeight*.85;set(sa-Math.atan2(e.clientX-sx,h)*57.3);count()});['pointerup','pointercancel','lostpointercapture'].forEach(n=>lid.addEventListener(n,()=>{held=0;lid.classList.remove('held')}));lid.addEventListener('contextmenu',e=>e.preventDefault());
let an=0;const slide=to=>{cancelAnimationFrame(an);const f=a,s=performance.now();wake();const g=n=>{const u=Math.min(1,(n-s)/170);set(f+(to-f)*u);count();if(u<1)an=requestAnimationFrame(g)};an=requestAnimationFrame(g)};
lid.addEventListener('keydown',e=>{if(e.key=='ArrowLeft'||e.key=='ArrowRight'){e.preventDefault();Snd.on();slide(e.key=='ArrowLeft'?14:-14)}});
lid.addEventListener('click',e=>{if(Math.abs(a-sa)<1.5)slide(a>0?-14:14)});
$('.form').addEventListener('submit',e=>{e.preventDefault();$('.said').textContent='This is a design preview. Please contact R.H. Jensen at 910-231-6865.'});
})();
