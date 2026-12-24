const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,hero=$('hero'),go=$('go'),cap=$('cap'),START=cap.textContent,AFTER='That is our own pull station, the Model <span class="nb">100-308</span>. We also design, build and service the systems behind it.';
let L=null,U=null;const fonts=Promise.all([document.fonts.load('800 40px Enc','FIRE'),document.fonts.load('40px Stm','PULL')]).catch(()=>{});
// the fire: pull the pin and it goes out
const lock=v=>v?go.setAttribute('aria-disabled','true'):go.removeAttribute('aria-disabled');
function say(out){$('h1').classList.toggle('off',out);$('tt').classList.toggle('off',!out);$('tt').setAttribute('aria-hidden',!out);cap.innerHTML=out?AFTER:START;go.textContent=out?'Put the pin back':'Pull the pin';hero.classList.toggle('ok',out);hero.classList.remove('gone')}
function start(){L=makeFire($('gl'),{reduced:RM,place:(w,h)=>w>h*1.05?h<520?{x:.76,y:.57,h:.56}:{x:.745,y:.485,h:.63}:{x:.51,y:w>700?.625:.635,h:w>700?.42:.4},
 onpull(){lock(true);hero.classList.add('gone')},onclear(){say(true);setTimeout(()=>lock(false),RM?0:900)}});L.size()}
try{start();L.wake();if(RM)L.draw();fonts.then(()=>{L.S.repaint();L.wake()})}catch(e){document.body.classList.add('nogl');go.hidden=true;L=null}
go.onclick=()=>{if(!L||go.hasAttribute('aria-disabled'))return;if(hero.classList.contains('ok')){L.reset();say(false);lock(true);setTimeout(()=>lock(false),RM?0:1700)}else{L.pull();if(!RM)lock(true)}};
if(L){const c=$('gl');c.addEventListener('pointerdown',e=>{if(L.down(e))c.setPointerCapture(e.pointerId)});hero.addEventListener('pointermove',e=>{L.move(e);if(e.pointerType==='mouse')c.style.cursor=L.X.grab?'grabbing':!L.X.phase&&L.over(e)?'grab':''});for(const t of['pointerup','pointercancel'])addEventListener(t,()=>L.up());
new IntersectionObserver(e=>L.see(e[0].isIntersecting)).observe(hero);
let w=0,h=0;new ResizeObserver(()=>{const a=c.clientWidth,b=c.clientHeight;if(a===w&&b===h)return;const first=!w;w=a;h=b;if(!first){L.size();L.wake()}}).observe(c)}
// turn it, and write your own sign
const tc=$('turn'),ins=[...$('plate').querySelectorAll('input')],lines=()=>{const l=ins.map(i=>i.value.toUpperCase().trim());while(l.length&&!l.at(-1))l.pop();return l};
function mk(){if(U||!L)return;U=makeTurn(tc,{reduced:RM});U.size();fonts.then(()=>U.repaint());new ResizeObserver(()=>U.size()).observe(tc);let g=null;
 tc.addEventListener('pointerdown',e=>{g=[e.clientX,e.clientY];tc.setPointerCapture(e.pointerId)});tc.addEventListener('pointermove',e=>{if(!g)return;U.turn((e.clientX-g[0])*.009,(e.clientY-g[1])*.005);g=[e.clientX,e.clientY]});for(const t of['pointerup','pointercancel'])tc.addEventListener(t,()=>g=null);
 tc.addEventListener('keydown',e=>{const d={ArrowLeft:-.35,ArrowRight:.35}[e.key];if(d){e.preventDefault();U.turn(d,0)}})}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();mk()}},{rootMargin:'500px'}).observe(tc);
ins.forEach(i=>{i.oninput=()=>{U&&U.sign(lines())};i.onfocus=()=>U&&U.to(-.22,.04)});
// where it works
const W=[['Power plants','Fossil, nuclear, hydroelectric and combustion turbines. Tennessee Valley Authority and GE Hitachi have chosen us.','Cooling towers of a power plant behind a green field'],['Oil, gas and fuel','Refineries, storage facilities, pipelines and LNG facilities.','Storage tanks seen from the air'],['Aerospace','NASA has chosen us, and Boeing at Kennedy Space Center named us a small business Partner of the Year in 2001.','Space shuttle on the launch pad'],['Government','Army Corps of Engineers, Department of Energy and Department of the Navy, plus colleges, universities and local government.','Washington, DC seen from the air']];
const bt=W.map(([t],i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>pick(i);$('lst').append(b);const m=new Image;m.src=`assets/s${i}.webp`;m.alt=W[i][2];m.loading='lazy';$('pics').append(m);return b});
function pick(n){bt.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));[...$('pics').children].forEach((m,i)=>{m.classList.toggle('on',i===n);m.setAttribute('aria-hidden',i!==n)});$('wt').textContent=W[n][1]}pick(0);
$('f').addEventListener('submit',e=>{e.preventDefault();$('f').classList.add('sent');$('msg').hidden=false});
