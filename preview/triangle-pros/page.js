(()=>{const $=i=>document.getElementById(i);
// the gazebo's day
const rail=[...$('rail').children],day=$('day'),clock=$('clock');let n=0;
rail.forEach((b,i)=>b.onclick=()=>{const k=++n,m=new Image();m.src='assets/day'+(i+1)+'.webp';rail.forEach((e,j)=>e.setAttribute('aria-pressed',j===i));
 clock.innerHTML='<b>'+b.querySelector('b').textContent+'</b> <span>'+b.querySelector('span').textContent+'</span>';
 const go=()=>{if(k===n){day.src=m.src;day.alt=b.dataset.alt}};m.decode().then(go,go)});
// one room, three states
const w=$('wipe'),wb=[...$('wb').children];let A=40,B=69,id=null,which=0;
const set=(a,b)=>{A=a;B=b;w.style.setProperty('--wipe1',a+'%');w.style.setProperty('--wipe2',b+'%');wb.forEach(e=>e.setAttribute('aria-pressed',+e.dataset.a===a&&+e.dataset.b===b))};
wb.forEach(e=>e.onclick=()=>{w.classList.remove('drag');set(+e.dataset.a,+e.dataset.b)});
const X=e=>{const r=w.getBoundingClientRect();return Math.min(100,Math.max(0,(e.clientX-r.left)/r.width*100))};
const mv=e=>{const x=X(e);which?set(Math.min(A,x),x):set(x,Math.max(B,x))};
w.addEventListener('pointerdown',e=>{if(e.button)return;const x=X(e);id=e.pointerId;which=Math.abs(x-B)<Math.abs(x-A)||(A===B&&x>=B)?1:0;if(e.pointerType==='mouse')e.preventDefault();w.setPointerCapture(id);w.classList.add('drag')});
w.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
for(const t of['pointerup','pointercancel'])w.addEventListener(t,e=>{if(e.pointerId===id)id=null});
// the form is a picture of a form
$('form').addEventListener('submit',e=>{e.preventDefault();$('sent').textContent='This is a design preview. Please contact Triangle Pros Home Repair at 919-559-7728.'});
})();
