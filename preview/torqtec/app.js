const $$=(s,r=document)=>[...r.querySelectorAll(s)],el=(t,h,c)=>{const e=document.createElement(t);if(h!=null)e.innerHTML=h;if(c)e.className=c;return e},rng=a=>fmt(a[0])+' to '+fmt(a[1])+' Nm';
F.forEach(f=>f.r=[Math.min(...f.rows.map(r=>r.nm[0])),Math.max(...f.rows.map(r=>r.nm[1]))]);
// hero controls
const sel=$('.pick select'),set=$('.set input'),so=$('.set output'),spec=$('.spec');let hf,hm,ht;
F.forEach((f,i)=>{const g=el('optgroup');g.label=f.t+', '+rng(f.r);f.rows.forEach((r,j)=>{const o=el('option',r.m);o.value=i+'.'+j;g.append(o)});sel.append(g)});
function pick(i,j,t){hf=F[i];hm=hf.rows[j];sel.value=i+'.'+j;const[a,b]=hm.nm;ht=Math.min(b,Math.max(a,t??a+(b-a)*.75));J.tool(hf,b,ht);sync();$('.set span').firstChild.data=hf.shut?'Shut off at ':'Stop at ';spec.textContent=`${hf.t}${/screw/.test(hf.t)?'':' tool'}, ${rng(hm.nm)}. ${hm.rpm} rpm free speed, ${hm.lb} lb, ${hm.d} drive.${hf.shut?'':' Non shut-off.'}`}
function sync(){const[a,b]=hm.nm;set.value=(ht-a)/(b-a)*100;so.textContent=fmt(ht)+' Nm';set.setAttribute('aria-valuetext',so.textContent)}
const aim=t=>{const[a,b]=hm.nm;ht=Math.min(b,Math.max(a,t));J.target(ht);sync()};
sel.onchange=()=>{const[i,j]=sel.value.split('.').map(Number);pick(i,j)};set.oninput=()=>{const[a,b]=hm.nm;aim(a+(b-a)*set.value/100)};J.ondrag=aim;
pick(2,5,30);J.lay();
// the shared scale, 0.3 to 450 Nm
const L0=Math.log(.3),L1=Math.log(450),pos=v=>(Math.log(v)-L0)/(L1-L0)*100,need=$('.need input'),no=$('.need output');let N=30;
[.3,1,3,10,30,100,450].forEach(v=>{const s=el('span',v+(v==450?' Nm':''));s.style.left=pos(v)+'%';$('.ax').append(s)});
F.forEach((f,i)=>{const d=el('div',null,'fam'),b=el('button',`<span class="nm"><img src="assets/f${i}.webp" width="${f.w}" height="356" alt="" loading="lazy"><span>${f.t}<small></small></span></span><span class="trk"><i></i><b></b><u></u></span>`);b.setAttribute('aria-expanded','false');
 const a=pos(f.r[0]),z=pos(f.r[1]);$('i',b).style.cssText=`left:${a}%;width:${z-a}%`;const lb=$('.trk b',b);lb.textContent=rng(f.r);lb.style.left=a+'%';if(z-a<11)lb.style.transform='translateX(-100%)';
 const m=el('div',null,'more');m.hidden=true;m.id='m'+i;b.setAttribute('aria-controls',m.id);b.onclick=()=>{const o=m.hidden;if(o&&!m.firstChild)fill(m,f,i);m.hidden=!o;b.setAttribute('aria-expanded',o);mark()};d.append(b,m);$('.rows').append(d)});
function fill(m,f,i){m.innerHTML=`<div><img src="assets/f${i}.webp" width="${f.w}" height="356" alt="${f.t} tool${/screw/.test(f.t)?'':'s'}"><ul>${f.o.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="tw"><table><thead><tr><th>Model</th><th>Torque, Nm</th><th>Speed, rpm</th><th class="hide">Drive</th><th class="hide">Weight, lb</th><th></th></tr></thead><tbody>${f.rows.map((r,j)=>`<tr data-j="${j}"><td>${r.m}${r.k?`<br><span style="font-weight:400">${r.k}</span>`:''}</td><td>${r.nm[0]} to ${r.nm[1]}</td><td>${r.rpm}</td><td class="hide">${r.d}</td><td class="hide">${r.lb}</td><td><button aria-label="Run ${r.m}">Run it</button></td></tr>`).join('')}</tbody></table></div>`;
 $$('td button',m).forEach((b,j)=>b.onclick=()=>{const r=f.rows[j];pick(i,j,N>=r.nm[0]&&N<=r.nm[1]?N:undefined);scrollTo({top:0,behavior:RM?'auto':'smooth'});setTimeout(()=>J.start(true),RM?0:750)})}
function mark(){no.textContent=fmt(N)+' Nm';need.setAttribute('aria-valuetext',no.textContent);const x=pos(N);let c=0;F.forEach((f,i)=>{const d=$$('.fam')[i],h=f.rows.filter(r=>N>=r.nm[0]&&N<=r.nm[1]).length;c+=h;d.classList.toggle('hit',h>0);$('small',d).innerHTML=`<em>${rng(f.r)}. </em>`+(h?`${h} of ${f.rows.length} models reach it`:`${f.rows.length} models`);$('u',d).style.left=x+'%';$$('tbody tr',d).forEach((t,j)=>t.classList.toggle('ok',N>=f.rows[j].nm[0]&&N<=f.rows[j].nm[1]))})}
need.value=pos(N)*10;need.oninput=()=>{N=Math.exp(L0+(L1-L0)*need.value/1000);N=+fmt(N);mark()};mark();
// reels
const rs=$('.reels select'),A=REEL.filter(r=>/AR-C 115V/.test(r[1])),B=REEL.filter(r=>/AR-C 230V/.test(r[1])),nm=s=>s.split('tool cable ')[1].replace('Ingersoll-Rand','Ingersoll Rand');
A.forEach((r,i)=>{const o=el('option',nm(r[1]));o.value=i;rs.append(o)});const pn=()=>{const a=A[rs.value];$('.pn').innerHTML=`<div>115V<b>${a[0]}</b></div><div>230V<b>${B.find(b=>nm(b[1])==nm(a[1]))[0]}</b></div>`};rs.onchange=pn;pn();
[['Air hose reels',/AR-H/],['RedFlex hoses',/^RedFlex/],['Work benches, brackets and columns',/bench|bracket|Column/],['Tool holders, swivels and cords',/swivel|holder|Push|cord/]].forEach(([t,x])=>{const d=el('details',`<summary>${t}</summary><table><tbody>${REEL.filter(r=>x.test(r[1])).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table>`);$('.also').append(d)});
const bg=$('.burger'),nav=$('#nav');bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};nav.onclick=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded',false)};
$('form').onsubmit=$('.cat').onclick=e=>{e.preventDefault();$('.note').textContent='This is a design preview. Please contact TorqTec at 919-561-5536.'};
