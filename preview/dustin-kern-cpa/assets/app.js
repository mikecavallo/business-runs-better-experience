(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P=[
['Richard','Richard Bandy','Front Desk and Office Assistant','Often the first person you reach. Studied film and creative writing at UNCW, and still watches, reads and writes.','richard','#2d5a94','#fff','#4b7ab8'],
['Katy','Katy Ponist','Enrolled Agent','Tax preparation and accounting services. Accounting degree from Temple University. Follows the Eagles and the Phillies.','katy','#6fb24c','#10264a','#94cd75'],
['Sarah','Sarah Hinceman','Accounting Assistant','Supports our accounting team and its clients. Away from the office: pottery, fishing and hiking.','sarah','#10264a','#fff','#2a4a7d'],
['Azia','Azia Zajda','Office Operations & Payroll Manager','Runs the day-to-day office and client payroll. Notary Public since 2017. Likes traveling and walking the dogs.','azia','#a9d1f2','#10264a','#d2e8fa'],
['Dustin','Dustin Kern, CPA','Certified Public Accountant, owner','Tax planning, preparation and advisory for individuals and small businesses. Big on soccer.','dustin','#d3ebc4','#10264a','#a9d68f']];
const box=$('#keys'),dr=$('#drawer');let cur=-1,t;
const ks=P.map((p,i)=>{const b=document.createElement('button');b.type='button';b.className='key';b.setAttribute('role','tab');b.setAttribute('aria-controls','drawer');b.setAttribute('aria-label','Extension '+i+', '+p[1]);b.style.cssText=`--i:${i};--bg:${p[5]};--fg:${p[6]};--num:${p[7]}`;
  b.innerHTML=`<span class="nm">${p[0]}</span><span class="no">${i}</span><img src="assets/${p[4]}.webp" alt="">`;b.onclick=()=>set(i);box.append(b);return b});
function set(i){if(i===cur)return;const p=P[i],first=cur<0;cur=i;ks.forEach((k,j)=>{k.classList.toggle('on',j===i);k.setAttribute('aria-selected',j===i);k.tabIndex=j===i?0:-1});
  dr.style.setProperty('--a',i);$('#dx').textContent='Extension '+i;$('#dn').textContent=p[1];$('#dr').textContent=p[2];$('#db').textContent=p[3];
  if(!first&&!still){dr.classList.add('sw');void dr.offsetWidth;clearTimeout(t);t=setTimeout(()=>dr.classList.remove('sw'),40)}}
set(0);
box.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!k||!e.target.closest('.key'))return;e.preventDefault();const n=(cur+k+5)%5;set(n);ks[n].focus()});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/input|textarea|select/i.test(e.target.tagName)||!/^[0-4]$/.test(e.key))return;const r=box.parentNode.getBoundingClientRect();if(r.bottom>80&&r.top<innerHeight-80)set(+e.key)});
/* letter */
const pp=$('#paper'),fb=$('#fold');const flip=()=>{const o=pp.dataset.open!=='true';pp.dataset.open=o;fb.setAttribute('aria-expanded',o);fb.textContent=o?'Fold it back up':'Unfold the letter'};fb.onclick=flip;pp.onclick=flip;
/* mix and match */
const M=[['Payroll','payroll'],['Accounts payable and receivable','accounts payable and receivable'],['General ledger analysis','general ledger analysis'],['Financial statements','financial statements'],['Regular meetings','regular meetings to review the books'],['QuickBooks or Xero','cloud accounting'],['Tax preparation','tax preparation'],['Tax planning','tax planning'],['An IRS or state letter','an IRS or state letter']];
const on=new Set([0,7]);let last=-1;const st=$('#sent');
const plain=()=>{const a=[...on].map(i=>M[i][1]);return a.length?'I would like help with '+(a.length<2?a[0]:a.slice(0,-1).join(', ')+' and '+a[a.length-1])+'.':'I would like to talk about my accounting.'};
function write(){st.textContent='';const a=[...on];st.classList.toggle('long',a.length>4);if(!a.length){st.textContent=plain();return}st.append('I would like help with ');a.forEach((i,n)=>{if(n)st.append(n===a.length-1?' and ':', ');const b=document.createElement(i===last?'span':'i');b.style.fontStyle='normal';const s=document.createElement('b');s.textContent=M[i][1];b.append(s);st.append(b)});st.append('.')}
M.forEach((m,i)=>{const b=document.createElement('button');b.type='button';b.textContent=m[0];b.setAttribute('aria-pressed',on.has(i));b.onclick=()=>{on.has(i)?(on.delete(i),last=-1):(on.add(i),last=i);b.setAttribute('aria-pressed',on.has(i));write()};$('#chips').append(b)});write();
const msg=$('textarea');let auto='';$('#use').onclick=()=>{if(!msg.value||msg.value===auto)msg.value=auto=plain()};
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#done').innerHTML='This is a design preview. Please contact Dustin Kern CPA at <span class="nb">910-790-9010</span>.'});
})();
