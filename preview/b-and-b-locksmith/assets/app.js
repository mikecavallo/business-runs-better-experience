(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,NF=48;
const I=[['Car','Locked out of your car?','We can usually get you back in within minutes. We also reprogram transponder keys, even in some cases where other locksmiths and dealerships couldn’t.'],['Home','Locked out of the house?','We come to you and get you back in safely. We can also replace dead bolts, rekey your locks or install a new doorknob.'],['Business','Keys gone at work?','We’ll get your doors back open. If you’re worried about security, we can make new keys or replace the locks and dead bolts.'],['Safes','Forgot the combination?','We’ll open your safe and reset it. Keypad acting up? Most electronic safes run on a 9-volt battery, and it doesn’t last forever.'],['Mattie','Meet our assistant and CEO','Mattie rides along on service calls and greets customers. She loves attention, so the more she receives, the better!']];
// where things sit in the picture, in percent: left, top, width, height
const B=[[52.9,17.2,17.1,28.4],[70.7,17.2,17,28.4],[52.9,46.4,17.1,20.6],[70.7,46.4,17,20.6],[52.9,67.8,34.8,15]];
const cv=$('#cv'),x=cv.getContext('2d'),hit=$('#hit'),dial=$('#dial'),msg=$('#msg'),n1=$('#n1'),n2=$('#n2'),auto=$('#auto'),tabs=$('#tabs'),holes=$('#holes'),panel=$('#panel');
const fr=[];const load=i=>new Promise(r=>{const m=new Image;m.onload=()=>{fr[i]=m;r()};m.onerror=()=>r();m.src='assets/f'+i+'.webp'});
const show=k=>{const m=fr[Math.round(k*(NF-1))];if(m)x.drawImage(m,0,0)};
let v=0,step=0,open=0,busy=false,raf=0,ready=false,want=false;const mod=(a,n)=>((a%n)+n)%n;
const paint=()=>{dial.style.transform=`rotate(${(76-v)*3.6}deg)`;hit.setAttribute('aria-valuenow',Math.round(mod(v,100))%100)};paint();
const anim=(d,f,done)=>{if(still){f(1);done&&done();return}const t0=performance.now();const go=t=>{const q=Math.max(0,Math.min(1,(t-t0)/d));f(q);if(q<1)raf=requestAnimationFrame(go);else done&&done()};raf=requestAnimationFrame(go)};
const ez=q=>q<.5?2*q*q:1-2*(1-q)*(1-q);
function swing(){busy=true;hit.classList.remove('drag');if(!ready){want=true;return}
 hit.hidden=true;auto.hidden=true;anim(2300,q=>show(ez(q)),()=>{open=1;busy=false;holes.hidden=false;tabs.hidden=false;auto.hidden=false;auto.textContent='Lock it again';pick(0)})}
function pick(i){panel.classList.add('on');panel.innerHTML=`<h2>${I[i][1]}</h2><p>${I[i][2]}</p>`;[...tabs.children].forEach((b,k)=>b.setAttribute('aria-pressed',k==i));[...holes.children].forEach((b,k)=>b.classList.toggle('on',k==i))}
function lock(){busy=true;holes.hidden=true;tabs.hidden=true;auto.hidden=true;panel.replaceChildren(msg);panel.classList.remove('on');n1.className=n2.className='';step=0;anim(1700,q=>show(1-ez(q)),()=>{show(0);v=76;paint();hit.hidden=false;open=0;anim(700,q=>{v=76+24*ez(q);paint()},()=>{v=0;paint();busy=false;auto.hidden=false;auto.textContent='Open it for me'})})}
const T=[19,76];
function got(){const t=T[step];let d=mod(t-v+50,100)-50;const a=v;busy=true;(step?n2:n1).className='ok';step++;anim(140,q=>{v=a+d*q;paint()},()=>{if(step==2)setTimeout(swing,still?0:260);else busy=false})}
I.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t[0];b.onclick=()=>pick(i);tabs.append(b);const h=document.createElement('button');h.setAttribute('aria-label',t[0]);h.tabIndex=-1;const[l,tp,w,hh]=B[i];h.style.cssText=`left:${l}%;top:${tp}%;width:${w}%;height:${hh}%`;h.onclick=()=>pick(i);holes.append(h)});
auto.onclick=()=>{if(busy)return;if(open){lock();return}busy=true;auto.hidden=true;
 const run=(to,d,cb)=>{const a=v;anim(d,q=>{v=a+(to-a)*ez(q);paint()},cb)};
 const second=()=>run(v+57-(v-19),1100,()=>{v=76;n2.className='ok';step=2;setTimeout(swing,still?0:260)});
 if(step)second();else run(v+mod(19-v,100)+(still?0:100),1300,()=>{v=19;n1.className='ok';step=1;setTimeout(second,still?0:320)})};
// turning: follow the pointer's angle; resting on the right number for a moment, or letting go near it, catches it
let held=false,la=0,rest=0;const ang=e=>{const r=hit.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
const near=()=>Math.abs(mod(T[step]-v+50,100)-50);
hit.addEventListener('pointerdown',e=>{if(busy||open||e.button)return;held=true;la=ang(e);hit.setPointerCapture(e.pointerId);hit.classList.add('drag')});
hit.addEventListener('pointermove',e=>{if(!held||busy)return;const a=ang(e);v-=(mod(a-la+180,360)-180)/3.6;la=a;paint();clearTimeout(rest);if(near()<1.6)rest=setTimeout(()=>{if(held&&!busy&&near()<1.6)got()},130)});
const up=()=>{if(!held)return;held=false;hit.classList.remove('drag');clearTimeout(rest);if(!busy&&near()<3.2)got()};hit.addEventListener('pointerup',up);hit.addEventListener('pointercancel',up);
hit.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];if(!d||busy||open)return;e.preventDefault();v=mod(Math.round(v)+d,100);paint();clearTimeout(rest);rest=setTimeout(()=>{if(!busy&&near()<.5)got()},450)});
load(0).then(()=>{show(0);return Promise.all([...Array(NF-1)].map((_,i)=>load(i+1)))}).then(()=>{ready=true;window.__r=1;if(want){want=false;swing()}
 if(!still)setTimeout(()=>{if(held||busy||step||open||Math.abs(v)>.01)return;anim(1100,q=>{if(!held&&!busy){v=7*Math.sin(q*Math.PI*2)*(1-q);paint()}},()=>{if(!held&&!busy){v=0;paint()}})},1100)});
window.__s=()=>({v:Math.round(mod(v,100)*10)/10,step,open,busy});
const menu=$('.menu'),nav=$('#nav'),mm=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};menu.onclick=()=>mm(!nav.classList.contains('open'));nav.onclick=()=>mm(false);addEventListener('keydown',e=>{if(e.key=='Escape')mm(false)});
$('#form').onsubmit=e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact B & B Locksmith at 910-474-0093.'};
})();
