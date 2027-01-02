(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.addEventListener('click',e=>{const a=e.target.closest('a[data-x]');if(a)e.preventDefault()});
// menus: hover and focus on a wide screen, the small button anywhere
$$('.more').forEach(b=>b.onclick=()=>{const li=b.parentNode,o=!li.classList.contains('open');$$('.has.open').forEach(x=>{x.classList.remove('open');x.querySelector('.more').setAttribute('aria-expanded',false)});li.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
addEventListener('keydown',e=>{if(e.key==='Escape')$$('.has.open').forEach(x=>{x.classList.remove('open');const b=x.querySelector('.more');b.setAttribute('aria-expanded',false);b.focus()})});
document.addEventListener('click',e=>{if(!e.target.closest('.has'))$$('.has.open').forEach(x=>{x.classList.remove('open');x.querySelector('.more').setAttribute('aria-expanded',false)})});
// prices for your party
const say={1:'Prices for 1 person. Boats take 1 or 2 anglers.',2:'Prices for 2 people together. Boats take 1 or 2 anglers.',3:'Wade trip prices for 3 people together. Boats take 1 or 2 anglers, so call for a party of 3.'};
function party(n){$$('td[data-p]').forEach((t,i)=>{const v=t.dataset.p.split(',')[n-1],b=t.firstElementChild;if(b.textContent===v)return;const c=document.createElement('b');c.textContent=v;c.className='in';if(v==='Call')c.classList.add('c');c.style.transitionDelay=Math.min(i*14,160)+'ms';t.replaceChildren(c);requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.remove('in')))});$('#rn').textContent=say[n];$('#fn').selectedIndex=n-1}
$$('input[name=n]').forEach(r=>r.onchange=()=>party(+r.value));
$('#f').onsubmit=e=>{e.preventDefault();$('#ok').textContent='This is a design preview. Please contact Fly Fishing the Smokies at (828) 421-6378.'};
// booking bar appears once the first screen has gone, and leaves at the form
const bar=$('#bar'),seen={};const io=new IntersectionObserver(es=>{es.forEach(e=>seen[e.target.id]=e.isIntersecting);bar.classList.toggle('on',!seen.pool&&!seen.book);bar.inert=!bar.classList.contains('on')});io.observe($('#pool'));io.observe($('#book'));bar.inert=true;
})();
