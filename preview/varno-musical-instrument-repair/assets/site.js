const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

/* sound: made in the browser, and only after a press */
let ac,master,voice=null,muted=false;
function audio(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A();master=ac.createGain();master.gain.value=muted?0:1;const comp=ac.createDynamicsCompressor(),wet=ac.createGain(),rv=ac.createConvolver(),n=ac.sampleRate*1.3|0,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}rv.buffer=b;wet.gain.value=.16;master.connect(comp);master.connect(rv);rv.connect(wet);wet.connect(comp);comp.connect(ac.destination)}if(ac.state==='suspended')ac.resume();return ac}
function noteOn(f){const a=audio();if(!a)return;const t=a.currentTime;if(voice){voice.o.forEach((o,i)=>{o.frequency.cancelScheduledValues(t);o.frequency.setTargetAtTime(f,t,.012)});return}
  const g=a.createGain(),lp=a.createBiquadFilter(),pk=a.createBiquadFilter(),vb=a.createOscillator(),vg=a.createGain();lp.type='lowpass';lp.Q.value=.8;lp.frequency.setValueAtTime(500,t);lp.frequency.linearRampToValueAtTime(4200,t+.07);lp.frequency.setTargetAtTime(2700,t+.09,.18);pk.type='peaking';pk.frequency.value=1250;pk.Q.value=.9;pk.gain.value=6;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2,t+.035);g.gain.setTargetAtTime(.145,t+.06,.12);vb.frequency.value=5.1;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(7,t+.8);vb.connect(vg);vb.start();
  const o=[['sawtooth',.62,0],['sawtooth',.3,4],['square',.12,-3]].map(([ty,l,d])=>{const x=a.createOscillator(),y=a.createGain();x.type=ty;x.detune.value=d;x.frequency.setValueAtTime(f*.975,t);x.frequency.linearRampToValueAtTime(f,t+.05);y.gain.value=l;vg.connect(x.detune);x.connect(y).connect(lp);x.start();return x});lp.connect(pk).connect(g).connect(master);voice={g,o,vb}}
function noteOff(){if(!voice)return;const{g,o,vb}=voice,t=ac.currentTime;voice=null;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.03);[...o,vb].forEach(x=>x.stop(t+.3))}

/* fingerings: valves down -> written note and the pitch a B flat trumpet sounds */
const NOTE={'':['C','C',466.16],2:['B','B',440],1:['B♭','B flat',415.3],12:['A','A',392],3:['A','A',392],23:['A♭','A flat',369.99],13:['G','G',349.23],123:['F♯','F sharp',329.63]};
const ORDER=['','2','1','12','23','13','123'];
/* valve geometry in the 3320 x 1080 photo: left, width, and the lip of the cap */
const G={1:[1850,103,287],2:[2005,102,285],3:[2161,109,282]},V={};
$$('.valve').forEach(e=>{const n=e.dataset.v,[x,w,lip]=G[n],hx=x+w/2-77,H=300;e.style.cssText=`left:${hx/33.2}%;width:${154/33.2}%;top:${50/10.8}%;height:${H/10.8}%`;const i=e.firstElementChild,im=i.firstElementChild;i.style.cssText=`left:${(x-hx)/1.54}%;width:${w/1.54}%;top:0;height:${(lip-50)/H*100}%`;im.style.top=(90/(lip-50)*100)+'%';im.style.height=(150/(lip-50)*100)+'%';V[n]={e,im,p:0,t:0,v:0}});
V[2].p=V[2].t=1;
let raf=0;const paint=()=>{for(const n in V)V[n].im.style.transform=`translateY(${V[n].p*46}%)`};
function tick(){let go=false;for(const n in V){const o=V[n];if(o.drag)continue;const k=RM?1:.42;o.v=RM?0:(o.v+(o.t-o.p)*k)*.52;o.p=RM?o.t:clamp(o.p+o.v,-.06,1.03);if(Math.abs(o.t-o.p)>.002||Math.abs(o.v)>.002)go=true;else{o.p=o.t;o.v=0}}paint();raf=go?requestAnimationFrame(tick):0}
const move=()=>{if(!raf)raf=requestAnimationFrame(tick)};paint();

const msg=$('#msg'),hero=$('.hero'),horn=$('#horn'),tag=$('#tag'),chart=$('#chart');let stuck=true,loose=0,demo=0;
const src=new Map(),held=new Map();/* who is holding what: pointer, key or demo -> valves */
ORDER.forEach(c=>{const b=document.createElement('button');b.type='button';b.dataset.c=c;b.setAttribute('aria-label',`${NOTE[c][1]}, ${c?'valve'+(c.length>1?'s ':' ')+c.split('').join(' and '):'no valves'}`);b.innerHTML=NOTE[c][0]+'<span>'+[1,2,3].map(n=>`<i class="${c.includes(n)?'f':''}"></i>`).join('')+'</span>';chart.append(b)});
const words=c=>c?(c.length>1?'Valves ':'Valve ')+(c.length===3?'1, 2 and 3':c.split('').join(' and ')):'No valves';
function sync(){const want=[...new Set([...held.values()].join(''))].sort().join(''),on=held.size>0;const real=stuck?[...new Set(want+'2')].sort().join(''):want;for(const n in V)V[n].t=real.includes(n)?1:0;move();
  $$('#chart button').forEach(b=>{const me=on&&(b.dataset.c===real||(real==='3'&&b.dataset.c==='12'));b.classList.toggle('on',me)});horn.classList.toggle('sound',on);
  if(on){noteOn(NOTE[real][2]);if(stuck&&real!==want)msg.textContent=`You fingered ${NOTE[want][1]}. The stuck valve made it ${NOTE[real][1]}.`;else msg.textContent=`${words(real)}: ${NOTE[real][1]}.`}else noteOff()}
function hold(id,c){held.set(id,c);sync()}
function drop(id){if(held.delete(id))sync()}
function allOff(){stopDemo();if(held.size){held.clear();sync()}if(grab)letGo()}
addEventListener('blur',allOff);document.addEventListener('visibilitychange',()=>document.hidden&&allOff());addEventListener('pagehide',allOff);

/* freeing valve 2 */
let grab=null;
function work(x){loose=Math.min(1,loose+x);$('#bar').style.transform=`scaleX(${loose})`;if(loose>=1)free();else if(loose>.3)msg.textContent=loose>.66?'Almost there. Keep it moving.':'It is starting to give.'}
function free(){stuck=false;grab=null;V[2].drag=false;V[2].t=0;move();V[2].e.classList.remove('stuck','held');V[2].e.setAttribute('aria-label','Valve 2');tag.classList.add('off');$('#h1').textContent='There. Now play it.';$('#lead').textContent=matchMedia('(pointer:coarse)').matches?'Hold one valve, two or all three. Or hold a note on the chart.':'Hold the valves, or press keys 1, 2 and 3. With a mouse, hold a note on the chart.';msg.textContent='Valve 2 moves freely.';$('#run').hidden=false;if(held.size)sync()}
function letGo(){grab=null;V[2].drag=false;V[2].e.classList.remove('held');V[2].t=1;move()}
addEventListener('pointermove',v=>{if(!grab||v.pointerId!==grab.id)return;const d=v.clientY-grab.y;grab.y=v.clientY;grab.sum+=Math.abs(d);const o=V[2],trav=horn.clientHeight*.064;o.drag=true;o.p=clamp(o.p+d/trav*(.22+.78*loose),.3*(1-loose),1);paint();work(Math.abs(d)/300)});
const end=v=>{if(grab&&v.pointerId===grab.id){const tap=grab.sum<6;letGo();if(tap)nudge()}};addEventListener('pointerup',end);addEventListener('pointercancel',end);
function nudge(){V[2].p=.55-.4*loose;move();work(.25)}
hero.addEventListener('dragstart',e=>e.preventDefault());hero.addEventListener('contextmenu',e=>{if(e.target.closest('.valve,.chart'))e.preventDefault()});

$$('.valve').forEach(e=>{const n=e.dataset.v;
  e.addEventListener('pointerdown',v=>{if(v.button)return;stopDemo();if(e.hasPointerCapture(v.pointerId))e.releasePointerCapture(v.pointerId);if(n==='2'&&stuck){grab={id:v.pointerId,y:v.clientY,sum:0};e.classList.add('held');return}src.set(v.pointerId,e);hold('p'+v.pointerId,n)})});
$$('#chart button').forEach(e=>e.addEventListener('pointerdown',v=>{if(v.button)return;stopDemo();if(e.hasPointerCapture(v.pointerId))e.releasePointerCapture(v.pointerId);src.set(v.pointerId,e);hold('p'+v.pointerId,e.dataset.c)}));
$$('.valve,#chart button').forEach(e=>{const off=v=>drop('p'+v.pointerId);for(const t of['pointerup','pointerleave','pointercancel'])e.addEventListener(t,off);
  e.addEventListener('keydown',k=>{if(k.key!==' '&&k.key!=='Enter')return;k.preventDefault();if(k.repeat)return;stopDemo();if(e.dataset.v==='2'&&stuck)return nudge();hold('f',e.dataset.v||e.dataset.c)});e.addEventListener('keyup',k=>{if(k.key===' '||k.key==='Enter'){k.preventDefault();drop('f')}});e.addEventListener('blur',()=>drop('f'));
  /* assistive tech sends a click with no pointer: play a short note */
  e.addEventListener('click',v=>{if(v.detail||v.pointerType)return;if(e.dataset.v==='2'&&stuck)return nudge();hold('c',e.dataset.v||e.dataset.c);setTimeout(()=>drop('c'),500)})});
/* a finger or mouse that slides off its valve or note stops it, even if the browser keeps sending events there */
addEventListener('pointermove',v=>{const s=src.get(v.pointerId);if(s&&held.has('p'+v.pointerId)){const r=s.getBoundingClientRect();if(v.clientX<r.left||v.clientX>r.right||v.clientY<r.top||v.clientY>r.bottom)drop('p'+v.pointerId)}});
addEventListener('pointerup',v=>drop('p'+v.pointerId));addEventListener('pointercancel',v=>drop('p'+v.pointerId));
const typing=()=>/INPUT|TEXTAREA/.test(document.activeElement?.tagName||'');
addEventListener('keydown',k=>{if(!'123'.includes(k.key)||k.key.length!==1||k.repeat||k.ctrlKey||k.metaKey||k.altKey||typing()||hero.getBoundingClientRect().bottom<120)return;stopDemo();if(k.key==='2'&&stuck)return nudge();hold('k'+k.key,k.key)});
addEventListener('keyup',k=>drop('k'+k.key));
function stopDemo(){if(!demo)return;clearTimeout(demo);demo=0;$('#run').textContent='Play it for me';drop('d')}
$('#run').addEventListener('click',()=>{if(demo)return stopDemo();audio();const s=['','2','1','12','23','13','123','13','23','12','1','2',''];let i=0;$('#run').textContent='Stop';(function step(){if(i>=s.length)return stopDemo();hold('d',s[i]);const last=i===s.length-1;i++;demo=setTimeout(step,last?900:i===7?520:260)})()});
$('#mute').addEventListener('click',()=>{muted=!muted;$('#mute').setAttribute('aria-pressed',muted);$('#mute span').textContent=muted?'Sound off':'Sound on';if(master)master.gain.setTargetAtTime(muted?0:1,ac.currentTime,.01)});

/* repair tags */
{const pile=$('#pile');let C=[...pile.children],at=0;const N=C.length,TILT=[0,-2.4,2.1,-1.2];const lay=()=>{C.forEach((c,i)=>{const d=(i-at+N)%N;c.style.zIndex=N-d;c.style.transform=`translate(${[0,-8,9,3][Math.min(d,3)]}px,${Math.min(d,3)*9}px) rotate(${TILT[Math.min(d,3)]}deg)`;c.style.opacity=d>3?0:1;c.inert=d>0});$('#count').textContent=`${at+1} of ${N}`};
 const fling=(dir,x=0)=>{const c=C[at];c.style.transform=`translate(${dir*(pile.clientWidth*.9+120)}px,${-10}px) rotate(${dir*14}deg)`;c.style.opacity=0;at=(at+1)%N;setTimeout(lay,RM?0:170)};
 let g=null;pile.addEventListener('pointerdown',v=>{const c=C[at];if(v.button||!c.contains(v.target))return;g={id:v.pointerId,x:v.clientX,t:performance.now(),c,d:0};c.setPointerCapture(v.pointerId);c.classList.add('drag')});
 pile.addEventListener('pointermove',v=>{if(!g||v.pointerId!==g.id)return;g.d=v.clientX-g.x;g.c.style.transform=`translate(${g.d}px,${Math.abs(g.d)*-.04}px) rotate(${g.d*.035}deg)`});
 const up=v=>{if(!g||v.pointerId!==g.id)return;const{c,d,t}=g;g=null;c.classList.remove('drag');const sp=Math.abs(d)/Math.max(1,performance.now()-t);if(v.type==='pointerup'&&(Math.abs(d)>100||(Math.abs(d)>30&&sp>.45)))requestAnimationFrame(()=>fling(Math.sign(d)));else lay()};pile.addEventListener('pointerup',up);pile.addEventListener('pointercancel',up);pile.addEventListener('dragstart',e=>e.preventDefault());
 $('#next').onclick=()=>fling(1);$('#back').onclick=()=>{at=(at-1+N)%N;const c=C[at];c.style.transition='none';c.style.zIndex=N+1;c.style.transform=`translate(${-pile.clientWidth*.7}px,0) rotate(-12deg)`;c.offsetWidth;c.style.transition='';lay()};lay()}

/* woodwind service depth, from the shop's own descriptions: first level that includes each item */
{const I=[['Adjustment and regulation',0],['Key corks replaced~',1],['Tenon or neck corks replaced~',1],['Felts replaced~',1],['Springs replaced as needed',1],['Up to 5 pads replaced',1,1],['All pads replaced',2],['Fully lubricated',2],['Test played',2],['Taken apart, cleaned and sterilized',3],['Keys and body buffed where applicable',3],['Case cleaned',3]],ul=$('#items'),L=$$('#levels button');
 I.forEach(([t,,],i)=>{const li=document.createElement('li');li.style.setProperty('--n',i);li.innerHTML='<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M6 11.500l3.500 3.500L16 8"/></svg><span></span>';li.lastChild.textContent=t;ul.append(li)});
 const set=(n,f)=>{L.forEach((b,i)=>{b.setAttribute('aria-checked',i===n);b.tabIndex=i===n?0:-1});if(f)L[n].focus();[...ul.children].forEach((li,i)=>{const y=I[i][1]<=n&&(I[i][2]===undefined||n<=I[i][2]);const t=I[i][0].replace('~',n<3?' as needed':'');li.lastChild.textContent=t;li.classList.toggle('y',y);li.setAttribute('aria-label',t+(y?', included':', not included'))})};
 L.forEach((b,i)=>{b.onclick=()=>set(i);b.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();set((i+d+4)%4,true)}})});set(1)}

$('#form').addEventListener('submit',e=>{e.preventDefault();let bad=null;for(const i of e.target.querySelectorAll('[required]')){const x=!i.checkValidity();i.classList.toggle('bad',x);i.setAttribute('aria-invalid',x);if(x&&!bad)bad=i}if(bad){$('#done').textContent='Please add your name and a working email.';bad.focus();return}$('#done').innerHTML='This is a design preview. Please contact Varno Musical Instrument Repair at <span>910-383-3116</span>.'});
