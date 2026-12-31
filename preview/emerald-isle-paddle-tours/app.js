(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#form [role=status]').textContent='This is a preview, so nothing was sent. Call 252-876-2595.'});
// group size: a board for everyone, and the total at $50 each
let n=4;const rack=$('#rack'),K=['#1b6f8f','#c8361a','#2a8a7a','#e2b400'];
function group(v){n=Math.max(1,Math.min(16,v));$('#n').textContent=n;$('#sum').textContent='$'+n*50;$('#say').textContent=n===1?'for 1 person, equipment and instruction included':'for '+n+' people, equipment and instruction included';$('#gn').value=n;$('#less').disabled=n===1;$('#more').disabled=n===16;
  while(rack.children.length>n)rack.lastChild.remove();while(rack.children.length<n){const i=document.createElement('i');i.style.setProperty('--k',K[rack.children.length%4]);if(!still)i.className='new';rack.append(i);i.offsetWidth;i.className=''}}
$('#less').addEventListener('click',()=>group(n-1));$('#more').addEventListener('click',()=>group(n+1));group(4);
// rental days: $60 a day until the weekly rate costs less
const D=[1,2,3,4,5,6,7].map(d=>{const b=document.createElement('button');b.type='button';b.textContent=d;b.setAttribute('aria-label',d+(d===1?' day':' days'));b.addEventListener('click',()=>rent(d));$('#days').append(b);return b});
function rent(d){D.forEach((b,i)=>{b.classList.toggle('in',i<d);b.setAttribute('aria-pressed',i===d-1)});$('#rs').textContent=d*60<250?`$${d*60} for ${d} ${d===1?'day':'days'}, delivered and picked up.`:`$250. The weekly rate costs less than ${d} single days ($${d*60}).`}rent(3);
})();
