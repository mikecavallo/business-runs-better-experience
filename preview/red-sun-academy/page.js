(()=>{
const T=[...document.querySelectorAll('[role=tab]')],P=T.map(t=>document.getElementById(t.getAttribute('aria-controls')));
document.querySelector('.panels').classList.add('js');
function show(i,f){T.forEach((t,k)=>{t.setAttribute('aria-selected',k==i);t.tabIndex=k==i?0:-1;P[k].classList.toggle('on',k==i);P[k].inert=k!=i});if(f)T[i].focus()}
T.forEach((t,i)=>{t.onclick=()=>show(i);t.onkeydown=e=>{const n={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:T.length-1}[e.key];if(n===undefined)return;e.preventDefault();show((n+T.length)%T.length,1)}});show(0);
// their break notice ends with the break
if(Date.now()<new Date('2027-01-05T00:00:00-05:00'))document.getElementById('break').hidden=false;
const m=document.createElement('p');m.className='stay';m.setAttribute('role','status');document.body.append(m);let q;
document.querySelectorAll('[data-stay]').forEach(a=>a.onclick=e=>{e.preventDefault();m.textContent='This preview is the homepage only.';m.classList.add('on');clearTimeout(q);q=setTimeout(()=>{m.classList.remove('on');m.textContent=''},2600)});
document.querySelector('form').addEventListener('submit',e=>{e.preventDefault();document.querySelector('.msg').textContent='This is a design preview. Please contact Red Sun Academy at 919-210-8888.'});
})();
