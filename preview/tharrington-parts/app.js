(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let tt;const toast=t=>{let e=$('#toast');if(!e){e=document.createElement('p');e.id='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)};
const inert=a=>a.addEventListener('click',e=>{e.preventDefault();toast('This page is part of the full site, not this preview.')});
const cols=['#ecc634','#d98e28','#8ea83a','#c9d8a8','#b5521f','#ecc634','#6f9440','#d98e28','#f2e3a0','#b5521f','#8ea83a'],hs=[100,86,92,80,88,76,84,72,82,74,78];
for(let i=0;i<11;i++){const a=document.createElement('a');a.href='#';a.dataset.x='';a.style=`--h:${hs[i]*3.2}px;--c:${cols[i]};--t:${cols[i]==='#b5521f'?'#fff':'#17210f'}`;a.innerHTML=i?2026-i:'2026 Barn Parts Catalog<span>View or save</span>';if(i)a.setAttribute('aria-label',2026-i+' Barn Parts Catalog');$('#books').append(a)}
$$('[data-x]').forEach(inert);
const bg=$('.burger'),menu=$('#menu');bg.addEventListener('click',()=>bg.setAttribute('aria-expanded',menu.classList.toggle('open')));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#form [role=status]').textContent='This is a preview, so nothing was sent. Call 800-682-1326.'});
// parts finder
const P=window.PARTS||{},all=Object.entries(P).flatMap(([s,r])=>r.map(([n,d])=>({s,n,d,k:(n+' '+n.replace('-','')+' '+d+' '+s).toLowerCase()})));
const q=$('#q'),sec=$('#sec'),rows=$('#rows'),count=$('#count'),more=$('#more'),picked=new Map;let shown=8,hits=[];
sec.append(new Option('All sections',''));for(const s in P)sec.append(new Option(s,s));
const brands={Midco:'Midco burner parts',Wayne:'Wayne burner parts',Carlin:'Carlin burner parts','Power Flame':'Power Flame burner parts','Powell / Star':'Powell / Star burner parts',Beckett:'Beckett burner parts','DeCloet / Riello':'DeCloet / Riello burner parts','Bulk Tobac':'Bulk Tobac burner parts','Even Cure':'Even Cure furnace parts','Blue Line':'Blue Line parts'};
for(const b in brands){const e=document.createElement('button');e.type='button';e.textContent=b;e.dataset.s=brands[b];e.addEventListener('click',()=>{sec.value=sec.value===brands[b]?'':brands[b];q.value='';find()});$('#brands').append(e)}
function row(p){const l=document.createElement('li'),n=document.createElement('b'),d=document.createElement('span'),b=document.createElement('button');n.textContent=p.n;d.textContent=p.d;if(!sec.value){const m=document.createElement('small');m.textContent=p.s;d.append(m)}
  const set=()=>{const on=picked.has(p);b.textContent=on?'Added':'Add';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'Remove ':'Add ')+p.n+' '+p.d)};b.type='button';b.addEventListener('click',()=>{picked.has(p)?picked.delete(p):picked.set(p,1);set();ticket()});set();l.append(n,d,b);return l}
function paint(){rows.replaceChildren(...hits.slice(0,shown).map(row));more.hidden=hits.length<=shown;const w=hits.length.toLocaleString('en-US');count.textContent=hits.length?`${w} ${hits.length===1?'part':'parts'}${sec.value?' in '+sec.value:''}`:'Nothing matches that. Try fewer letters, or call 800-682-1326.'}
function find(){const w=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);hits=all.filter(p=>(!sec.value||p.s===sec.value)&&w.every(t=>p.k.includes(t)));shown=8;$$('#brands button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===sec.value));paint()}
function ticket(){$('#list').replaceChildren(...[...picked.keys()].map(p=>{const l=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button');s.innerHTML='<b></b><br>';s.firstChild.textContent=p.n;s.append(p.d);b.type='button';b.textContent='Remove';b.setAttribute('aria-label','Remove '+p.n);b.addEventListener('click',()=>{picked.delete(p);ticket();paint()});l.append(s,b);return l}));$('#empty').hidden=picked.size>0;$('#use').hidden=!picked.size}
q.addEventListener('input',find);sec.addEventListener('change',find);more.addEventListener('click',()=>{shown+=20;paint()});
$('#use').addEventListener('click',()=>{$('#msg').value='I need a price on:\n'+[...picked.keys()].map(p=>`${p.n}  ${p.d}`).join('\n');$('#contact').scrollIntoView();$('#msg').focus({preventScroll:true})});
sec.value='Midco burner parts';find();
})();
