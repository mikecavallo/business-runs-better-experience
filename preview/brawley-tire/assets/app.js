(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)'),tall=matchMedia('(max-aspect-ratio:21/20)');
const R='#ff4b3a',Y='#ffb224';
// light, plain label, the matching service on their homepage, symbol
const L=[
['engine','Check engine light','Engine maintenance and tune-ups',Y,'<path d="M8 20v12M8 26h5M13 20h5l3-4h12l3 4h4v4h3v-3h4v14h-4v-3h-3v5h-9l-3 3H20l-4-5h-3Z"/><path d="M22 12h11M27 12v4"/>'],
['oil','Oil pressure light','Engine maintenance',R,'<path d="M5 19.500 12 18l5 4h5v-4h-3.500M22 18h3.500M22 22h6l12-5 2 2.500-11 13.500H15v-9M13.500 26 5 22.500Z"/><path class="f" d="M42 26c2 3 2.800 4.300 2.800 5.700a2.800 2.800 0 0 1-5.600 0c0-1.400.8-2.700 2.800-5.700Z"/>'],
['battery','Battery light','Electrical services',R,'<path d="M6 16h36v21H6ZM11 16v-4h6v4M31 16v-4h6v4M12 26h7M29 26h7M32.500 22.500v7"/>'],
['temp','Coolant light','Heating and cooling',R,'<path d="M24 27V8.500M24 9h7M24 15h7M24 21h7"/><circle class="f" cx="24" cy="30.500" r="4.600"/><path d="M6 31c3 0 3 2.500 6 2.500S15 31 17 31M31 31c2 0 2 2.500 5 2.500S39 31 42 31M6 39.500c3 0 3 2.500 6 2.500s3-2.500 6-2.500 3 2.500 6 2.500 3-2.500 6-2.500 3 2.500 6 2.500 3-2.500 6-2.500"/>'],
['brake','Brake light','Brakes',R,'<circle cx="24" cy="24" r="12.500"/><path d="M24 17v8.500"/><circle class="f" cx="24" cy="30.500" r="1.900"/><path d="M10 11.500a18.500 18.500 0 0 0 0 25M38 11.500a18.500 18.500 0 0 1 0 25"/>'],
['trans','Transmission light','Transmission services',Y,'<path d="M21.500 6h5l1 4.600 3.700 1.500 4-2.500 3.500 3.500-2.500 4 1.500 3.700 4.600 1v5l-4.600 1-1.500 3.700 2.500 4-3.500 3.500-4-2.500-3.700 1.500-1 4.600h-5l-1-4.600-3.700-1.500-4 2.500-3.500-3.500 2.500-4-1.500-3.700-4.600-1v-5l4.600-1 1.500-3.700-2.500-4 3.500-3.500 4 2.500 3.700-1.500Z" transform="translate(0 -.3)"/><path d="M24 17v8.500"/><circle class="f" cx="24" cy="30.500" r="1.900"/>'],
['maint','Maintenance light','Scheduled maintenance',Y,'<path d="M41 13.500 34.500 20 29 18.500 27.500 13 34 6.500a10.500 10.500 0 0 0-13 13.500L7 34a5 5 0 0 0 7 7l14-14a10.500 10.500 0 0 0 13-13.500Z"/><circle class="f" cx="11.500" cy="36.500" r="1.600"/>']];
const car=$('.car'),hero=$('.hero'),key=$('.key'),tag=$('.tag'),lamps=$('.lamps'),scr=$('.screen');
lamps.innerHTML=L.map((l,i)=>`<button type="button" class="lamp" data-i="${i}" aria-pressed="false" aria-label="${l[1]}" style="--c:${l[3]};--r:${i>>1}"><svg viewBox="0 0 48 48" aria-hidden="true">${l[4]}</svg></button>`).join('');
const lb=$$('.lamp');
// ---- dials
const pol=(cx,cy,r,d)=>{const a=d*Math.PI/180;return[(cx+r*Math.sin(a)).toFixed(2),(cy-r*Math.cos(a)).toFixed(2)]};
const seg=(cx,cy,r0,r1,d,w,c)=>{const a=pol(cx,cy,r0,d),b=pol(cx,cy,r1,d);return`<path class="${c}" stroke-width="${w}" d="M${a}L${b}"/>`};
const arc=(cx,cy,r,a,b)=>`M${pol(cx,cy,r,a)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${pol(cx,cy,r,b)}`;
function dial(cx,cy,r,n,step,sub,unit,id,big){const A=-128,B=128;let s=`<radialGradient id="h${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}"><stop offset=".55" stop-color="#2f6fe8" stop-opacity="0"/><stop offset="1" stop-color="#2f6fe8" stop-opacity=".42"/></radialGradient><circle class="halo" cx="${cx}" cy="${cy}" r="${r}" fill="url(#h${id})"/><g class="lit" fill="none"><path class="b" stroke-width="2" d="${arc(cx,cy,r*.93,A,B)}"/>`;
 for(let i=0;i<=n*sub;i++){const d=A+(B-A)*i/(n*sub),m=i%sub==0;s+=seg(cx,cy,r*.93,r*(big?(m?.845:.885):(m?.80:.87)),d,m?2.600:1.300,'t');if(m){const p=pol(cx,cy,r*(big?.745:.655),d);s+=`<text stroke="none" x="${p[0]}" y="${p[1]}" font-size="${r*(big?.112:.150)}">${i/sub*step}</text>`}}
 return s+(unit?`<text stroke="none" x="${cx}" y="${cy+r*.36}" font-size="${r*.115}" style="font-weight:400">${unit}</text>`:'')+'</g>'}
const needle=(cx,cy,r,id,r0=-.09)=>`<g class="nd" data-n="${id}" data-c="${cx} ${cy}" transform="rotate(-128 ${cx} ${cy})"><path d="M${cx-r*.026} ${cy-r*r0}L${cx-r*.010} ${cy-r*.90}h${r*.020}L${cx+r*.026} ${cy-r*r0}Z" fill="#ff7a3c" filter="url(#gl)"/></g>`;
const small=(cx,cy,r,a,b,id)=>`<g class="lit" fill="none"><path class="t" stroke-width="1.600" d="${arc(cx,cy,r,-52,52)}"/>${[-52,-26,0,26,52].map(d=>seg(cx,cy,r,r-(d%52?4:7),d,1.600,'t')).join('')}<text stroke="none" x="${pol(cx,cy,r+1,-70)[0]}" y="${+pol(cx,cy,r,-70)[1]}" font-size="11">${a}</text><text stroke="none" x="${pol(cx,cy,r+1,70)[0]}" y="${+pol(cx,cy,r,70)[1]}" font-size="11">${b}</text></g><g class="nd" data-n="${id}" data-c="${cx} ${cy}" transform="rotate(-52 ${cx} ${cy})"><path d="M${cx-1.500} ${cy+4}L${cx-.7} ${cy-r+3}h1.400L${cx+1.500} ${cy+4}Z" fill="#ff7a3c" filter="url(#gl)"/><circle cx="${cx}" cy="${cy}" r="3.600" fill="#2a2d33"/></g>`;
const cap=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#cap)" stroke="#50555e" stroke-width="1"/>`;
let ND={};
function draw(){const s=$('.dials'),m=tall.matches,d='<defs><filter id="gl" x="-400%" y="-60%" width="900%" height="220%"><feGaussianBlur stdDeviation="3.200" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="cap" cx=".4" cy=".3"><stop offset="0" stop-color="#4a4f58"/><stop offset="1" stop-color="#121317"/></radialGradient></defs>';
 s.setAttribute('viewBox',m?'0 0 366 230':'0 0 796 312');
 s.innerHTML=d+(m?dial(183,119,96,6,20,4,'','c',1)+needle(183,119,96,'rpm',.755):dial(136,158,112,8,1,4,'x1000 r/min','a')+small(136,232,27,'C','H','temp')+needle(136,158,112,'rpm')+cap(136,158,15)+dial(660,158,112,7,20,4,'mph','b')+small(660,232,27,'L','H','volt')+needle(660,158,112,'mph')+cap(660,158,15));
 ND={};$$('.nd',s).forEach(n=>ND[n.dataset.n]=n);needles()}
const pos={rpm:0,mph:0,temp:0,volt:0},goal={};
function needles(){for(const k in ND){const big=k=='rpm'||k=='mph';ND[k].setAttribute('transform',`rotate(${big?-128+256*pos[k]:-52+104*pos[k]} ${ND[k].dataset.c})`)}}
let nr=0;function run(t,done){cancelAnimationFrame(nr);const t0=performance.now(),f=now=>{const q=Math.min(1,(now-t0)/t.ms);t.at(t.ease(q));needles();if(q<1)nr=requestAnimationFrame(f);else done&&done()};if(calm.matches){t.at(t.ease(1));needles();done&&done();return}nr=requestAnimationFrame(f)}
const io=q=>q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;
const rest=()=>on?{rpm:0,mph:0,temp:cur==3?.97:.42,volt:cur==2?.10:.62}:{rpm:0,mph:0,temp:0,volt:0};
function settle(ms=620){const a={...pos},b=rest();run({ms,ease:io,at:q=>{for(const k in b)pos[k]=a[k]+(b[k]-a[k])*q}})}
// ---- state
let on=false,cur=0,busy=0;
function show(i){cur=i;const l=L[i];lb.forEach((b,j)=>{b.classList.toggle('lit',on&&j==i);b.setAttribute('aria-pressed',on&&j==i)});scr.style.setProperty('--c',l[3]);scr.children[0].textContent=l[1];scr.children[1].textContent=l[2];dispatchEvent(new CustomEvent('lamp',{detail:on?i:-1}))}
function power(v){if(v==on)return;on=v;clearTimeout(busy);car.classList.toggle('on',on);key.setAttribute('aria-checked',on);if(!on){lb.forEach(b=>{b.classList.remove('lit');b.setAttribute('aria-pressed',false)});scr.children[0].textContent=scr.children[1].textContent='';settle(500);return}
 // bulb check: every light comes on once, the needles sweep, then one light stays
 if(calm.matches){show(cur);settle();return}
 lb.forEach(b=>b.classList.add('lit'));run({ms:850,ease:io,at:q=>{for(const k in pos)pos[k]=q}},()=>{const b=rest(),a={...pos};run({ms:850,ease:io,at:q=>{for(const k in b)pos[k]=a[k]+(b[k]-a[k])*q}})});busy=setTimeout(()=>show(cur),1500)}
lamps.addEventListener('click',e=>{const b=e.target.closest('.lamp');if(!b)return;clearTimeout(busy);cur=+b.dataset.i;if(!on){on=true;car.classList.add('on');key.setAttribute('aria-checked',true);turn(ON);}show(cur);settle()});
// ---- key and tag: the key springs to a stop, the tag hangs from its ring and swings
const ON=62;let a=0,va=0,to=0,held=false,th=0,vt=0,px=0,py=0,raf=0,last=0;
const pivot=()=>{const r=1.190,q=a*Math.PI/180;return[-r*Math.sin(q),r*Math.cos(q)]};
function paint(){const p=pivot();key.style.setProperty('--a',a.toFixed(2)+'deg');tag.style.transform=`translate(${p[0].toFixed(3)}em,${p[1].toFixed(3)}em) rotate(${(th*57.300).toFixed(2)}deg)`}
function step(now){const dt=Math.min(.032,(now-last)/1000||.016);last=now;if(!held){va+=(-(a-to)*420-va*26)*dt;a+=va*dt}const p=pivot(),ax=(p[0]-px)/dt;px=p[0];py=p[1];vt+=(-46*Math.sin(th)-2.100*vt-Math.max(-60,Math.min(60,(ax-(step.v||0))/dt))*.10*Math.cos(th))*dt;step.v=ax;th=Math.max(-1.300,Math.min(1.300,th+vt*dt));paint();
 if(held||Math.abs(a-to)>.05||Math.abs(va)>.5||Math.abs(th)>.002||Math.abs(vt)>.01)raf=requestAnimationFrame(step);else{raf=0;a=to;th=vt=va=step.v=0;paint()}}
const wake=()=>{if(calm.matches){a=to;th=0;paint();return}if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
function turn(v){to=v;wake()}
const set=v=>{turn(v?ON:0);power(v)};
let g=null;const ang=e=>{const r=key.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*57.300};
function down(e){if(e.button)return;const el=e.currentTarget;el.setPointerCapture(e.pointerId);g={s:ang(e),a,x:e.clientX,y:e.clientY,m:0};held=true;va=0;wake()}
function move(e){if(!g)return;g.m=Math.max(g.m,Math.hypot(e.clientX-g.x,e.clientY-g.y));let d=ang(e)-g.s;if(d>180)d-=360;if(d<-180)d+=360;a=Math.max(-6,Math.min(ON+7,g.a+d));if(calm.matches)paint();if(a>ON-10&&!on)power(true);if(a<10&&on)power(false)}
function up(e){if(!g)return;const tap=g.m<7;g=null;held=false;if(e.type=='pointercancel')set(on);else if(tap)set(!on);else set(a>ON/2);skip=true;setTimeout(()=>skip=false,60)}
let skip=false;for(const el of[key,tag]){el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
key.addEventListener('click',e=>{if(!skip&&e.detail==0)set(!on)});
key.addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='ArrowUp'){e.preventDefault();set(true)}if(e.key=='ArrowLeft'||e.key=='ArrowDown'){e.preventDefault();set(false)}});
draw();paint();tall.addEventListener('change',()=>{draw();paint()});
// ---- key rack: keys swing as you brush past, and the one you pick goes on the work order
const hk=$$('.hk'),rack=$('.rack'),slot=$('.slot'),msg=$('#f-m');hk.forEach(b=>b.parentNode.dataset.n=b.dataset.make);
const S=hk.map(b=>({el:b,t:0,v:0}));S.push({el:slot,t:0,v:0});let sr=0,sl=0;
function swing(n){const dt=Math.min(.032,(n-sl)/1000||.016);sl=n;let live=false;for(const s of S){if(!s.t&&!s.v)continue;s.v+=(-52*Math.sin(s.t)-1.900*s.v)*dt;s.t=Math.max(-.6,Math.min(.6,s.t+s.v*dt));if(Math.abs(s.t)<.002&&Math.abs(s.v)<.012)s.t=s.v=0;else live=true;s.el.style.setProperty('--t',s.t.toFixed(4)+'rad')}sr=live?requestAnimationFrame(swing):0}
const nudge=(s,v)=>{if(calm.matches)return;s.v+=v;if(!sr){sl=performance.now();sr=requestAnimationFrame(swing)}};
let lx=null;rack.addEventListener('pointermove',e=>{if(lx!=null){const d=Math.max(-40,Math.min(40,e.clientX-lx));S.forEach((s,i)=>{if(i>9)return;const r=s.el.parentNode.getBoundingClientRect();if(e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)nudge(s,-d*.045)})}lx=e.clientX});rack.addEventListener('pointerleave',()=>lx=null);
if('IntersectionObserver'in window){const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();S.slice(0,10).forEach((s,i)=>setTimeout(()=>nudge(s,i%2?.9:1.200),i*55))}},{threshold:.45});o.observe(rack)}
let make='',light=-1,own=false,auto='';msg.addEventListener('input',()=>own=msg.value.trim()!==''&&msg.value!==auto);
function note(){if(own)return;const l=light<0?'':L[light][1].toLowerCase();auto=make&&l?`The ${l} is on in my ${make}. `:make?`I have a question about my ${make}. `:l?`The ${l} is on in my car. `:'';msg.value=auto}
addEventListener('lamp',e=>{light=e.detail;note()});
hk.forEach((b,i)=>b.addEventListener('click',()=>{const same=make==b.dataset.make;hk.forEach(x=>{x.classList.remove('gone');x.parentNode.classList.remove('out');x.setAttribute('aria-pressed','false')});slot.innerHTML='';make='';if(same){nudge(S[i],1.600);note();return}
 make=b.dataset.make;const from=b.getBoundingClientRect();b.setAttribute('aria-pressed','true');b.classList.add('gone');b.parentNode.classList.add('out');slot.innerHTML=b.innerHTML;note();
 const to=slot.getBoundingClientRect(),dx=from.left-to.left,dy=from.top-to.top,k=from.width/to.width;if(!calm.matches&&slot.animate)slot.animate([{transform:`translate(${dx}px,${dy}px) scale(${k})`,transformOrigin:'0 0'},{transform:`translate(${dx*.4}px,${dy*.4-50}px) scale(${(k+1)/2*1.080})`,transformOrigin:'0 0',offset:.5},{transform:'none',transformOrigin:'0 0'}],{duration:620,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=()=>nudge(S[10],dx>0?-2.200:2.200)}));
$('.ticket').addEventListener('submit',e=>{e.preventDefault();$('.done').textContent='This is a design preview. Please contact Brawley Tire & Automotive at 704-664-1956.'});
// ---- the view shifts a little as you lean
if(matchMedia('(hover:hover)').matches&&!calm.matches){const s=$('.shop');let x=0,t=0,r=0;const f=()=>{x+=(t-x)*.08;s.style.transform=`translateX(${x.toFixed(2)}px)`;r=Math.abs(t-x)>.05?requestAnimationFrame(f):0};hero.addEventListener('pointermove',e=>{t=(e.clientX/innerWidth-.5)*-14;if(!r)r=requestAnimationFrame(f)})}
// ---- menus; names of their other pages stay put
const men=$('.menu'),nav=$('.nav');men.addEventListener('click',()=>{const o=nav.classList.toggle('open');men.setAttribute('aria-expanded',o);men.textContent=o?'Close':'Menu'});
const sub=$('.sub'),sb=$('button',sub),so=v=>{sub.classList.toggle('open',v);sb.setAttribute('aria-expanded',v)};sb.addEventListener('click',()=>so(!sub.classList.contains('open')));if(matchMedia('(hover:hover)').matches){sub.addEventListener('mouseenter',()=>so(true));sub.addEventListener('mouseleave',()=>so(false))}
addEventListener('keydown',e=>{if(e.key=='Escape'){so(false);if(nav.classList.contains('open'))men.click()}});document.addEventListener('click',e=>{if(!sub.contains(e.target))so(false);const l=e.target.closest('a[href^="https://brawleyautomotivenc.com/"]');if(l&&!l.closest('.concept'))e.preventDefault()});
})();
