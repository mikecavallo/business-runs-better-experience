(()=>{
document.documentElement.classList.add('js');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)'),body=document.body;
const hero=$('#hero'),room=$('#room'),dim=$('#dimmer'),knob=$('#knob'),h1=$('.say h1'),lamp=$('#lamp');
/* d is how far the lights are down: 0 is daylight, 1 is lamplight only. */
let d=0,v=0,target=0,held=null,raf=0,last=0,travel=200,touched=false;
const set=(k,x)=>hero.style.setProperty(k,x);

function paint(){
 const c=Math.max(0,Math.min(1,d));set('--d',c.toFixed(3));set('--b',(1-c).toFixed(3));set('--ky',(d*travel).toFixed(1)+'px');
 const night=c>.54;if(night!==body.classList.contains('night'))body.classList.toggle('night',night);
}
function say(){const p=Math.round((1-Math.max(0,Math.min(1,target)))*100);knob.setAttribute('aria-valuenow',p);knob.setAttribute('aria-valuetext',p>85?'Bright':p<20?'Lamplight':p+'% bright')}
function lay(){
 const W=hero.clientWidth,H=hero.clientHeight,small=W<=900;
 const pad=parseFloat(getComputedStyle($('.top')).paddingLeft),iw=1352,ih=1606,s0=H/ih,lamp0=W-iw*s0+iw*s0*.2855;
 const hs=small?Math.min(W*.192,H*.115,132):Math.min(W*.112,H*.215,(lamp0-pad-150)/4.56);
 if(small){
  set('--hs',hs+'px');
  const say_=$('.say'),bottom=say_.offsetTop+say_.offsetHeight;set('--ph',Math.max(H*.38,H-bottom+W*.03)+'px');
 }else set('--hs',hs+'px');
 const r=room.getBoundingClientRect(),q=hero.getBoundingClientRect(),s=Math.max(r.width/iw,r.height/ih);
 const lx=r.left-q.left+iw*s*.2855,ly=r.top-q.top+ih*s*.118;
 const u=small?W*.8:Math.max(W*.39,H*.5);set('--uy',(small?u*.56:u)+'px');
 set('--lx',lx+'px');set('--ly',ly+'px');set('--u',u+'px');
 const t=h1.getBoundingClientRect();set('--hx',lx-(t.left-q.left)+'px');set('--hy',ly-(t.top-q.top)+'px');
 if(small){const x=W-(parseFloat(getComputedStyle($('.say')).left)||20)-30,top=$('.say').offsetTop+h1.offsetTop+hs*1.12;set('--dx',x+'px');set('--dy',top+'px');travel=Math.max(120,$('.say').offsetTop+$('.say').offsetHeight-top-22)}
 else{const right=t.left-q.left+h1.querySelector('.day').getBoundingClientRect().width;set('--dx',Math.min(right+70,lx-78)+'px');travel=Math.min(220,H*.22);set('--dy',ly+Math.max(66,H*.1)+'px')}
 set('--dh',travel+'px');paint()
}
function tick(t){const dt=Math.min(.032,(t-last)/1000||.016);last=t;
 if(held)d+=(held.to-d)*(1-Math.exp(-dt*28));
 else for(let k=0;k<4;k++){v+=((target-d)*speed-v*damp)*dt/4;d+=v*dt/4}
 paint();if(!held&&Math.abs(target-d)<.0008&&Math.abs(v)<.002){d=target;v=0;paint();raf=0;return}raf=requestAnimationFrame(tick)}
/* Between these two levels neither dark nor light text reads well, so the dimmer clicks past them. */
const clear=(x,dir)=>x>.46&&x<.84?(dir?dir>0:x>.6)?.84:.44:x;
let speed=90,damp=19;
const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
function to(x,quick){target=Math.max(0,Math.min(1,x));say();if(quick||still.matches){d=target;v=0;paint()}else run()}

knob.addEventListener('pointerdown',e=>{if(e.button)return;touched=true;dim.classList.add('used');held={y:e.clientY,from:d,to:d,id:e.pointerId};v=0;speed=90;damp=19;knob.setPointerCapture(e.pointerId);dim.classList.add('held');run()});
knob.addEventListener('pointermove',e=>{if(!held||e.pointerId!==held.id)return;let n=held.from+(e.clientY-held.y)/travel;if(n<0)n*=.15;if(n>1)n=1+(n-1)*.15;held.to=n;target=Math.max(0,Math.min(1,n));say();if(still.matches){d=target;paint()}});
const drop=e=>{if(!held||e.pointerId!==held.id)return;const n=held.to;held=null;dim.classList.remove('held');to(clear(n))};
knob.addEventListener('pointerup',drop);knob.addEventListener('pointercancel',drop);
knob.addEventListener('keydown',e=>{const k={ArrowUp:-.1,ArrowRight:-.1,ArrowDown:.1,ArrowLeft:.1,PageUp:-.3,PageDown:.3}[e.key];touched=true;
 if(k){e.preventDefault();to(clear(target+k,k),true)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();to(e.key==='Home'?1:0,true)}});
lamp.addEventListener('click',()=>{touched=true;speed=60;damp=15.5;to(target>.5?0:1)});

/* nine lights, one for each year */
const nine=$('#nine');new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){nine.classList.add('on');setTimeout(()=>nine.classList.add('done'),1900);o.disconnect()}}),{threshold:.35}).observe(nine);

/* the week */
const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],wk=$$('#week button'),when=$('#when');
wk.forEach((b,i)=>{b.style.setProperty('--o',b.dataset.o);b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',days[i]+', '+b.dataset.h);
 b.addEventListener('click',()=>{wk.forEach(x=>x.setAttribute('aria-pressed',x===b));when.textContent=days[i]+(b.dataset.o==='1'?', ':': ')+b.dataset.h.replace('Closed','closed').replace('By','by')})});

$('#form').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact Lumina AcuClinic at (910) 256-3939.'});

let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(lay,60)});
lay();
/* The page does what the headline says, once. */
const evening=.9;
document.fonts.load('330 100px Ysabeau').catch(()=>{}).then(()=>{lay();if(still.matches)return to(evening,true);setTimeout(()=>{if(!touched){speed=9;damp=6;to(evening)}},900)});
})();
