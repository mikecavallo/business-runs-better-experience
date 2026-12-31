(()=>{const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const b=$('.burger'),m=$('#menu'),t=o=>{b.setAttribute('aria-expanded',o);m.classList.toggle('open',o)};b.addEventListener('click',()=>t(b.getAttribute('aria-expanded')!='true'));m.addEventListener('click',()=>t(false));addEventListener('keydown',e=>{if(e.key=='Escape')t(false)});
/* classes for one age */
const li=$$('.found li'),age=()=>{const v=$('[name=age]:checked').value;let n=0;li.forEach(x=>{const y=x.dataset.a.split(' ').includes(v);x.hidden=!y;n+=y});$('.res').textContent=v=='7'?`${n} classes for ages 7 and up`:`${n} ${n>1?'classes':'class'} for a ${v}-year-old`};
$$('[name=age]').forEach(x=>x.addEventListener('change',age));age();
/* the barre */
const P=[65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 170],r=$('.rail input'),name=i=>{if(i==15)return'Unlimited hours';const q=30+15*i,h=Math.floor(q/60),k=q%60;return[h?h+(h>1?' hours':' hour'):'',k?k+' minutes':''].filter(Boolean).join(' ')},set=()=>{const i=+r.value;$('.hours').textContent=name(i)+(i==15?'':' a week');$('.price b').textContent='$'+P[i];r.setAttribute('aria-valuetext',name(i)+', $'+P[i]+' a month')};
r.addEventListener('input',set);set();
$('.form').addEventListener('submit',e=>{e.preventDefault();$('.said').textContent='This is a design preview. Please contact The Studio Dance Center at (919) 750-7865.'});
})();
