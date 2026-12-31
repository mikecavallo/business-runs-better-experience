(()=>{const $=i=>document.getElementById(i),usd=x=>'$'+(Number.isInteger(x)?x:x.toFixed(2));
const parts=()=>Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const DN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],HR=[[14,22],[10,22],[10,23],[10,23],[10,23],[10,24],[11,24]];
const clock=t=>{const h=Math.floor(t),m=t%1?'30':'00';return t===24?'midnight':`${h%12||12}:${m} ${h<12?'am':'pm'}`};
// what will it cost
const S={d:DN.indexOf(parts().weekday),t:14,n:4,g:2,h:2,shoes:true},LIM={n:[1,6],g:[1,5],h:[1,4]};
function cost(){const{d,t,n,g,h,shoes}=S,wk=d>=1&&d<=5,day=wk&&t<18,sh=shoes?n*3.5:0,out=[];
 const spG=(d===1||d===3)&&t>=12&&t<17,spH=d>=1&&d<=4&&t>=18;
 const pg=spG?2:day?3.19:4.19,ph=spH?16:day?15:21,b=(n,x)=>n+' '+x+(n===1?'':'s');
 out.push({k:'By the game',v:n*g*pg+sh,l:`${b(n*g,'game')} at ${usd(pg)}`,s:spG});
 out.push({k:'By the hour',v:h*ph+sh,l:`${b(h,'hour')} at ${usd(ph)}`,s:spH});
 out.push({k:'Family Special',v:60,l:'2 hours, 6 pairs of shoes, 6 drinks',s:true,f:true});
 const same=out.filter(o=>!o.f||h===2),lo=Math.min(...same.map(o=>o.v));
 $('bill').innerHTML=out.map(o=>`<div class="opt${same.includes(o)&&o.v===lo?' low':''}"><h3>${o.k}</h3><b>${usd(Math.round(o.v*100)/100)}</b><p>${o.l}${o.f?'':sh?`<br>plus ${usd(sh)} for shoes`:''}</p><em>${same.includes(o)&&o.v===lo?'Costs the least':o.s&&!o.f?'Weekly special':''}</em></div>`).join('');
 $('tl').textContent=clock(t);['n','g','h'].forEach(k=>$(k).textContent=S[k]);document.querySelectorAll('[data-s]').forEach(x=>{const[k,v]=x.dataset.s.split(',');x.disabled=S[k]+ +v<LIM[k][0]||S[k]+ +v>LIM[k][1]});
 document.querySelectorAll('#days button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.d===d));const r=$('time');r.min=HR[d][0];r.max=HR[d][1]-1;r.style.setProperty('--f',(t-r.min)/(r.max-r.min)*100+'%')}
const fit=()=>{S.t=Math.min(HR[S.d][1]-1,Math.max(HR[S.d][0],S.t));$('time').min=HR[S.d][0];$('time').max=HR[S.d][1]-1;$('time').value=S.t};
document.querySelectorAll('#days button').forEach(b=>b.onclick=()=>{S.d=+b.dataset.d;fit();cost()});$('time').oninput=e=>{S.t=+e.target.value;cost()};$('shoes').onchange=e=>{S.shoes=e.target.checked;cost()};
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const[k,v]=b.dataset.s.split(',');S[k]+=+v;cost()});fit();cost();
// party
const pin=(c,i)=>`<svg viewBox="0 0 40 116" style="--i:${i}"><use href="#pin"/><use href="#hat" width="40" height="20" y="0" fill="${c}"/></svg>`,COL=['#ffd52e','#1f9db5','#0f1c52','#ff8a2b'];
function party(){const n=+$('kids').value,h=$('hats');$('kn').textContent=n;while(h.children.length>n)h.lastChild.remove();while(h.children.length<n)h.insertAdjacentHTML('beforeend',pin(COL[h.children.length%4],h.children.length));document.querySelectorAll('[data-r]').forEach(b=>b.textContent=usd(n*b.dataset.r));$('kids').style.setProperty('--f',(n-10)*5+'%')}
$('kids').oninput=party;party();
// leagues
document.querySelectorAll('[data-t]').forEach(t=>t.innerHTML='<svg viewBox="0 0 40 116" aria-hidden="true"><use href="#pin"/></svg>'.repeat(t.dataset.t)+`<span class="sr">${t.dataset.t}</span>`);
const lb=document.querySelectorAll('[data-l]');lb.forEach(b=>b.onclick=()=>{lb.forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('#lt tbody tr').forEach(r=>r.hidden=b.dataset.l!=='all'&&r.dataset.k!==b.dataset.l)});
// hours
function now(){const p=parts(),d=DN.indexOf(p.weekday),h=+p.hour+p.minute/60,t=HR[d],c=x=>clock(x).replace(':00','');let m;if(h>=t[0]&&h<t[1])m=`Normally open now, until ${c(t[1])}.`;else if(h<t[0])m=`Normally opens today at ${c(t[0])}.`;else m=`Closed now. Normally opens tomorrow at ${c(HR[(d+1)%7][0])}.`;$('now').textContent=m+' Please call to check holiday hours.';document.querySelectorAll('#hrs tr').forEach(r=>r.classList.toggle('today',+r.dataset.d===d))}
now();setInterval(now,60000);
let tt;document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(!a)return;e.preventDefault();const t=$('toast');t.textContent=a.dataset.x+' will work on the finished site.';t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3200)});
document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.querySelector('p').textContent=f.dataset.m});
})();
