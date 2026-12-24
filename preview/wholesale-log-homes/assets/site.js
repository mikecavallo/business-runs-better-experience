(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const WALLS={
 'd-dovetail':{shape:'d',corner:'Dovetail',name:'8x6 D logs, dovetail',say:'8x6 D logs with dovetail corners'},
 'd-butt':{shape:'d',corner:'Notched butt and pass',name:'8x6 D logs, notched butt and pass',say:'8x6 D logs with notched butt and pass corners'},
 'd-saddle':{shape:'d',corner:'Saddle notch',name:'8x8 D logs, saddle notch',say:'8x8 D logs with saddle notch corners'},
 'round-saddle':{shape:'round',corner:'Saddle notch',name:'8x8 round logs, saddle notch',say:'8x8 round logs with saddle notch corners'},
 'chink-dovetail':{shape:'chink',corner:'Dovetail',name:'6x12 chink joint logs, dovetail',say:'6x12 chink joint logs with dovetail corners'}};

/* The wall: one picture per log, stacked on a plain canvas */
const cv=$('#wall'),ctx=cv.getContext('2d'),stage=$('#stage'),PAD=150,LIFT=178,W=1450,H=1300;
let key='d-dovetail',set=null,count=0,mode=null,raf=0,scale=1,slow=0,last=0,dust=[],hov={lift:LIFT,a:1},ghost=null,base=null,want='',touched=false;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const out=t=>1-(1-t)**4,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};

async function load(k){
 const meta=window.LOGS[k],img=await new Promise((ok,no)=>{const i=new Image;i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(i));i.onerror=no;i.src=`assets/wall-${k}.webp`});
 return{k,meta,img,n:meta.logs.length,bits:[]};
}
/* the new log on its own, the notch that goes out of sight, and the shade it throws on the logs below */
function bits(s,i){
 if(s.bits[i])return s.bits[i];const L=s.meta.logs[i],[px,py,pw,ph,X,Y]=L.p,[mx,my,mw,mh,MX,MY]=L.m;
 const log=mk(mw,mh),a=log.getContext('2d');a.drawImage(s.img,px,py,pw,ph,X-MX,Y-MY,pw,ph);a.globalCompositeOperation='destination-in';a.drawImage(s.img,mx,my,mw,mh,0,0,mw,mh);
 const shade=mk(pw,ph),b=shade.getContext('2d');b.drawImage(s.img,px,py,pw,ph,0,0,pw,ph);b.globalCompositeOperation='destination-out';b.drawImage(s.img,mx,my,mw,mh,MX-X,MY-Y,mw,mh);
 return s.bits[i]={log,shade,X,Y,MX,MY,mw,mh};
}
function size(){const w=cv.clientWidth;if(!w)return;const d=Math.min(devicePixelRatio||1,slow>1?1:2),b=Math.round(Math.min(W,w*d));if(cv.width!==b){cv.width=b;cv.height=Math.round(b*H/W);base=null}scale=cv.width/W}
function seat(c,s,i){const[x,y,w,h,X,Y]=s.meta.logs[i].p;c.drawImage(s.img,x,y,w,h,X,Y+PAD,w,h)}
function ground(c,s,i,a){if(i<0||a<=0)return;const[x,y,w,h]=s.meta.logs[i].s;c.globalAlpha=a;c.drawImage(s.img,x,y,w,h,0,PAD,W,1150);c.globalAlpha=1}
function flying(c,s,i,lift,a){
 const b=bits(s,i),h=s.meta.logs[i].h;c.globalAlpha=a;
 // the notched underside passes behind the log it is about to sit on
 if(h)c.drawImage(s.img,h[0],h[1],h[2],h[3],h[4],h[5]+PAD-lift,h[2],h[3]);
 if(h&&i&&lift<150){const f=bits(s,i-1);c.globalAlpha=1;c.drawImage(f.log,f.MX,f.MY+PAD)}
 c.globalAlpha=a*(1-sm(0,90,lift));if(c.globalAlpha>0)c.drawImage(b.shade,b.X,b.Y+PAD);
 c.globalAlpha=a;
 c.drawImage(b.log,b.MX,b.MY+PAD-lift);c.globalAlpha=1;
}
function under(){ // everything that is not moving
 if(base&&base.n===count&&base.k===set.k)return base.c;const c=base?base.c:mk(cv.width,cv.height);if(c.width!==cv.width){c.width=cv.width;c.height=cv.height}
 const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(scale,0,0,scale,0,0);ground(x,set,count-1,1);for(let i=0;i<count;i++)seat(x,set,i);base={c,n:count,k:set.k};return c;
}
function draw(){
 if(!set)return;size();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);
 if(mode&&mode.t==='build'){ctx.setTransform(scale,0,0,scale,0,0);ground(ctx,set,count-1,cl(mode.p*1.200));for(let i=0;i<count;i++){const q=cl((mode.ms-i*70)/330);if(q<=0)break;const l=(1-q*q)*150;l<1?seat(ctx,set,i):flying(ctx,set,i,l,cl(q*3))}return}
 ctx.drawImage(under(),0,0);ctx.setTransform(scale,0,0,scale,0,0);
 if(count<set.n&&hov.a>0)flying(ctx,set,count,hov.lift,hov.a);
 if(ghost&&ghost.i<set.n)flying(ctx,set,ghost.i,ghost.lift,ghost.a);
 for(const d of dust){ctx.globalAlpha=cl(d.life)*.85;ctx.fillStyle=d.c;ctx.beginPath();ctx.ellipse(d.x,d.y,d.r,d.r*.55,d.w,0,7);ctx.fill()}ctx.globalAlpha=1;
}
function tick(t){
 const dt=Math.min(40,t-(last||t));if(last&&t-last>34)slow+=.12;last=t;let live=false;
 if(mode){mode.ms+=dt;mode.p=cl(mode.ms/mode.d);const m=mode;
  if(m.t==='drop'){const f=m.p*m.p;hov.lift=m.from*(1-f);if(m.p===1)land()}
  else if(m.t==='enter'){const e=out(m.p);hov.lift=LIFT+70*(1-e);hov.a=cl(m.p*2);if(m.p===1)mode=null}
  else if(m.t==='lift'){const e=out(m.p);hov.lift=m.from+(LIFT-m.from)*e;if(ghost){ghost.a=m.g*(1-m.p*1.600);ghost.lift=m.gl+120*e;if(ghost.a<=0)ghost=null}if(m.p===1){mode=null;ghost=null}}
  else if(m.t==='bounce'){hov.lift=7*Math.sin(m.p*Math.PI);if(m.p===1)sit()}
  else if(m.t==='build'&&m.p===1){mode=null;enter()}
  live=!!mode}
 if(dust.length){for(const d of dust){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=.0009*dt;d.vx*=.985;d.w+=.004*dt;d.life-=dt/620}dust=dust.filter(d=>d.life>0);live=live||dust.length>0}
 draw();if(live)raf=requestAnimationFrame(tick);else{raf=0;last=0}
}
const run=()=>{if(!raf){last=0;raf=requestAnimationFrame(tick)}};
function puff(){const[,,w,h,X,Y]=set.meta.logs[count].m;for(let i=0;i<20;i++){const u=Math.random(),e=set.meta.wall[count]==='A';const x=X+w*u,y=Y+PAD+(e?h-10-u*(h*.62):h*.34+u*h*.6);dust.push({x,y,vx:(Math.random()-.5)*.14,vy:-.05-Math.random()*.16,r:1.500+Math.random()*3.500,w:Math.random()*3,life:.7+Math.random()*.6,c:['#f3dcb2','#e2bd84','#fff0d2'][i%3]})}}
function land(){puff();mode={t:'bounce',ms:0,d:130,p:0}}
function sit(){count++;mode=null;tellWall();if(count<set.n)enter();else hov.a=0}
function enter(){if(count>=set.n){hov.a=0;return}if(calm.matches){hov={lift:LIFT,a:1};return}hov={lift:LIFT+70,a:0};mode={t:'enter',ms:0,d:340,p:0};run()}
function settle(){if(!mode)return;const t=mode.t;mode=null;ghost=null;if(t==='drop'||t==='bounce'){count++;hov={lift:LIFT,a:count<set.n?1:0}}else hov={lift:LIFT,a:count<set.n?1:0}}
function drop(from){if(!set)return;settle();if(count>=set.n){again();return}const f=from??hov.lift;if(calm.matches){count++;hov={lift:LIFT,a:count<set.n?1:0};tellWall();draw();return}hov={lift:f,a:1};mode={t:'drop',ms:0,d:Math.max(90,390*Math.sqrt(f/LIFT)),p:0,from:f};tellWall(1);run()}
function lift(from=0){if(!set)return;settle();if(count<=1)return;const g=count<set.n&&hov.a>0;ghost=g?{i:count,lift:hov.lift,a:1}:null;count--;hov={lift:from,a:1};tellWall();if(calm.matches){ghost=null;hov.lift=LIFT;draw();return}mode={t:'lift',ms:0,d:460,p:0,from,g:1,gl:LIFT};run()}
function again(){settle();count=start(set);hov.a=0;tellWall();if(calm.matches){hov={lift:LIFT,a:1};draw();return}mode={t:'build',ms:0,d:count*70+330,p:0};run()}
const start=s=>Math.max(3,Math.round(s.n*.62));
function tellWall(extra=0){const c=count+extra,n=set.n;$('#drop').textContent=c>=n?'Stack it again':'Drop the next log';$('#lift').disabled=c<=1;cv.setAttribute('aria-label',`Illustration of a log wall corner: ${WALLS[key].say}, ${c} of ${n} logs stacked`);if(touched)$('#live').textContent=c>=n?'The wall is up.':`${c} of ${n} logs stacked.`}

$('#drop').onclick=()=>{touched=true;drop()};$('#lift').onclick=()=>{touched=true;lift()};

/* mouse: pick a log up and move it. Touch: a tap drops the next one, so swipes still scroll */
let drag=null,eat=false;
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
function hit(i,x,y,l){if(i<0||i>=set.n)return false;const b=bits(set,i),px=x-b.MX,py=y-(b.MY+PAD-l);if(px<0||py<0||px>=b.mw||py>=b.mh)return false;if(!b.a)b.a=b.log.getContext('2d').getImageData(0,0,b.mw,b.mh).data;return b.a[((py|0)*b.mw+(px|0))*4+3]>90}
const over=(x,y)=>count<set.n&&hov.a>.5&&hit(count,x,y,hov.lift)?'air':count>1&&hit(count-1,x,y,0)?'top':'';
cv.addEventListener('pointerdown',e=>{if(!set||e.pointerType==='touch'||e.button)return;const[x,y]=at(e),o=over(x,y);if(!o)return;settle();drag={o,y,l0:o==='air'?LIFT:0,moved:false,l:o==='air'?LIFT:0,id:e.pointerId};cv.setPointerCapture(e.pointerId);cv.classList.add('grabbing')});
cv.addEventListener('pointermove',e=>{if(!set||e.pointerType==='touch')return;const[x,y]=at(e);if(!drag){cv.classList.toggle('grab',!!over(x,y));return}
 const dy=drag.y-y;if(!drag.moved){if(Math.abs(dy)<5)return;drag.moved=true;touched=true;if(drag.o==='top'){if(dy<0){drag=null;cv.classList.remove('grabbing');return}count--;hov={lift:0,a:1}}}
 drag.l=cl(drag.l0+dy,0,LIFT+30);hov.lift=drag.l;ghost=null;if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})});
const up=()=>{if(!drag)return;const d=drag;drag=null;cv.classList.remove('grabbing');if(!d.moved)return;eat=true;setTimeout(()=>eat=false,60);if(d.l<LIFT*.62)drop(Math.max(1,d.l));else{mode={t:'lift',ms:0,d:260,p:0,from:d.l,g:0,gl:0};tellWall();run()}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('dragstart',e=>e.preventDefault());
cv.addEventListener('click',()=>{if(eat||!set)return;touched=true;count>=set.n&&!mode?lift():drop()});

async function show(k,first){
 want=k;key=k;const w=WALLS[k];document.body.classList.add('swap');
 const pic=new Image;pic.onload=pic.onerror=()=>{if(want!==k)return;const r=$('#real');r.src=pic.src;r.alt='Photo: '+w.say;$('#realname').textContent=w.name;document.body.classList.remove('swap')};pic.src=`assets/real-${k}.webp`;
 note();let s;try{s=await load(k)}catch{if(want===k&&!first)$('#live').textContent='That wall did not load. Please try again.';return}
 if(want!==k)return;settle();mode=null;ghost=null;dust=[];set=s;base=null;
 if(first){count=5;hov={lift:LIFT,a:1};tellWall();draw();stage.classList.add('ready');if(calm.matches){count=start(s);tellWall();draw()}else{setTimeout(()=>{if(!touched&&set===s&&count===5)drop()},250);setTimeout(()=>{if(!touched&&set===s&&count===6)drop()},1150)}}
 else{stage.classList.add('ready');again()}
}
/* log and corner choices */
function corners(shape,pick){const box=$('#corners');box.textContent='';for(const[k,w]of Object.entries(WALLS))if(w.shape===shape){const l=document.createElement('label'),i=document.createElement('input'),s=document.createElement('span');i.type='radio';i.name='corner';i.value=k;i.checked=k===pick;s.textContent=w.corner;l.append(i,s);box.append(l);i.onchange=()=>{touched=true;show(k)}}}
function choose(k){const sh=WALLS[k].shape;$(`[name=shape][value=${sh}]`).checked=true;corners(sh,k);touched=true;show(k)}
$$('[name=shape]').forEach(i=>i.onchange=()=>choose(Object.keys(WALLS).find(k=>WALLS[k].shape===i.value)));
$$('[data-stack]').forEach(b=>b.onclick=()=>{choose(b.dataset.stack);$('#corner').scrollIntoView();const r=$('#corners input:checked');r&&r.focus({preventScroll:true})});

/* the note that follows you to the form */
const picks=new Set;let edited=false;const msg=$('#msg');msg.oninput=()=>edited=true;
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
function note(){if(edited)return;const also=[...picks].filter(p=>p!=='wall logs');msg.value=`Walls: ${WALLS[key].say}.\n`+(also.length?`I'd also like a price on ${list(also)}.\n`:'')+'My plans: '}
function sync(){$$('[data-w]').forEach(b=>b.setAttribute('aria-pressed',picks.has(b.dataset.w)));const s=picks.has('log siding');$('#addside').setAttribute('aria-pressed',s);$('#addside').textContent=s?'Siding is in your quote':'Add siding to my quote';$('#tell').textContent=picks.size?`In your quote: ${list([...picks])}.`:'Tap anything we sell to put it in your quote.';note()}
const flip=w=>{picks.has(w)?picks.delete(w):picks.add(w);sync()};
$$('[data-w]').forEach(b=>b.onclick=()=>flip(b.dataset.w));$('#addside').onclick=()=>flip('log siding');
const sw=o=>{$('#words').dataset.mode=o?'ours':'kit';$('#ours').setAttribute('aria-pressed',o);$('#kit').setAttribute('aria-pressed',!o)};$('#ours').onclick=()=>sw(true);$('#kit').onclick=()=>sw(false);

/* which wall is solid */
const pair=$('#pair');$$('.wallbtn').forEach(b=>b.onclick=()=>{if(pair.classList.contains('open')){pair.classList.remove('open');$$('.wallbtn').forEach(x=>x.classList.remove('right'));$('#verdict').textContent='Pick a wall and we\u2019ll walk you around to its cut end.';return}
 pair.classList.add('open');const ok=b.dataset.k==='solid';$('[data-k=solid]').classList.add('right');$('#verdict').textContent=ok?'Right. Wall two is solid log. Wall one is log siding on a frame. Pick again to walk back.':'That one is log siding on a frame. Wall two is the solid log. Pick again to walk back.'});

/* preview form: nothing is sent */
$('#form').onsubmit=e=>{e.preventDefault();const f=e.target,miss=['n','c'].filter(k=>!f.elements[k].value.trim());['n','c'].forEach(k=>f.elements[k].setAttribute('aria-invalid',miss.includes(k)));if(miss.length){$('#done').textContent=miss[0]==='n'?'Please add your name first.':'Please add a phone number or email.';f.elements[miss[0]].focus();return}$('#done').textContent='This is a design preview. Please contact Wholesale Log Homes at 919-732-9286.'};
addEventListener('resize',()=>{if(set&&!raf)draw()});
corners('d','d-dovetail');sync();show('d-dovetail',true);
})();
