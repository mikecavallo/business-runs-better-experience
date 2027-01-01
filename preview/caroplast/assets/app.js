(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],el=(t,a={},h)=>{const e=document.createElement(t);for(const k in a)e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e},esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=matchMedia('(max-width:820px)');
/* menu */
const nav=$('#nav'),bg=$('.burger'),shut=()=>{nav.classList.remove('open');bg.setAttribute('aria-expanded','false')};
bg.onclick=()=>bg.setAttribute('aria-expanded',String(nav.classList.toggle('open')));nav.onclick=e=>{if(e.target.closest('a'))shut()};
addEventListener('keydown',e=>{if(e.key=='Escape'&&nav.classList.contains('open')){shut();bg.focus()}});
/* ---- cut it open ---- */
const PART=[['Lined pipe','Plastic lined pipe: a carbon or stainless outside with PTFE, PFA, PVDF or polypropylene inside.',{f:0,t:'See specialty pipe and fittings'}],['Lined ball valve','Lined valves come as ball, plug, butterfly, ball check and diaphragm.',{f:2,t:'See lined valves'}],['Sight flow indicator','Sight flow indicators and liquid level gauges, lined and in alloys.',{q:'sight flow',t:'See sight flow indicators'}],['Expansion joint','PTFE lined, stainless steel PTFE lined and rubber expansion joints.',{f:17,t:'See expansion joints'}],['Fiberglass pipe','Fiberglass pipe and fittings in 1" to 84" diameters.',{q:'fiberglass pipe',t:'See fiberglass pipe'}]];
const st=$('#stage'),cv=$('#cv'),cx=cv.getContext('2d'),cut=$('#cut'),now=$('#now'),pb=$('#parts');
let S=null,P=0,goal=0,raf=0,cur=-1,drag=null,user=false;const sets={};
PART.forEach((p,i)=>{const b=el('button',{type:'button'},'<span></span>'+p[0]);b.setAttribute('aria-label',p[0]);b.onclick=()=>{user=true;go(END()[i])};pb.append(b)});
const pbs=$$('button',pb),END=()=>CUT.ends,START=[0,...CUT.ends];
function pick(){const k=phone.matches?'m':'d';if(S&&S.k==k)return;S=sets[k]||(sets[k]={k,n:CUT[k].n,c:CUT[k].c,im:[],ok:[]});$('.shade').src='assets/f/s-'+k+'.webp';cv.width=CUT[k].w;cv.height=CUT[k].h;load(S);paint()}
function load(s){if(s.im.length)return;const order=[];for(let g=8;g>=1;g/=2)for(let i=0;i<s.n;i+=g)if(!order.includes(i))order.push(i);order.push(s.n-1);let at=0;const next=()=>{const i=order[at++];if(i==null)return;const m=new Image();s.im[i]=m;m.decoding='async';m.onload=()=>{s.ok[i]=1;if(s==S)paint();next()};m.onerror=next;m.src=`assets/f/${s.k}${String(i).padStart(2,'0')}.avif`};for(let q=0;q<5;q++)next()}
function paint(){const f=P*(S.n-1),want=Math.round(f);let b=-1;for(let d=0;d<S.n;d++){if(S.ok[want-d]){b=want-d;break}if(S.ok[want+d]){b=want+d;break}}
 if(b>=0){cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(S.im[b],0,0,cv.width,cv.height)}
 const i=Math.min(S.n-2,Math.floor(want)),a=S.c[want];cut.style.left=a[0]*100+'%';cut.style.setProperty('--t',(a[1]*100-3)+'%');cut.style.setProperty('--u',(100-a[2]*100-3)+'%');
 cut.setAttribute('aria-valuenow',Math.round(P*100));
 let c=0;START.forEach((s,k)=>{if(k<5&&P>=s-.001)c=k});pbs.forEach((b,k)=>b.style.setProperty('--f',Math.max(0,Math.min(1,(P-START[k])/(START[k+1]-START[k])))));
 cut.setAttribute('aria-valuetext',PART[c][0]);
 if(c!=cur){cur=c;pbs.forEach((b,k)=>b.setAttribute('aria-current',String(k==c)));const p=PART[c];now.innerHTML=`<strong>${p[0]}.</strong> ${esc(p[1])} <a href="#products">${p[2].t}</a>`;$('a',now).onclick=()=>show(p[2])}}
function tick(){raf=0;const d=goal-P;if(Math.abs(d)<.0015)P=goal;else P+=d*.2;paint();if(P!=goal)raf=requestAnimationFrame(tick)}
function go(t){goal=Math.max(0,Math.min(1,t));if(calm){P=goal;paint()}else if(!raf)raf=requestAnimationFrame(tick)}
const span=()=>S.k=='d'?(S.c[S.n-1][0]-S.c[0][0])*st.clientWidth:st.clientWidth*1.5;
st.addEventListener('pointerdown',e=>{if(e.button)return;user=true;drag={x:e.clientX,p:goal};st.setPointerCapture(e.pointerId);if(S.k=='d'){const r=st.getBoundingClientRect(),q=(e.clientX-r.left)/r.width,a=S.c[0][0],b=S.c[S.n-1][0],L=S.c;let i=0;while(i<S.n-1&&L[i+1][0]<q)i++;const u=i>=S.n-1?1:(i+Math.max(0,(q-L[i][0])/(L[i+1][0]-L[i][0])))/(S.n-1);drag.p=u;go(u)}});
st.addEventListener('pointermove',e=>{if(!drag)return;if(S.k=='d'){const r=st.getBoundingClientRect(),q=(e.clientX-r.left)/r.width,L=S.c;let i=0;while(i<S.n-1&&L[i+1][0]<q)i++;go(i>=S.n-1?1:(i+Math.max(0,(q-L[i][0])/(L[i+1][0]-L[i][0])))/(S.n-1))}else go(drag.p+(e.clientX-drag.x)/span())});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>st.addEventListener(n,()=>drag=null));
cut.addEventListener('keydown',e=>{const k={ArrowRight:.04,ArrowUp:.04,ArrowLeft:-.04,ArrowDown:-.04,PageUp:.2,PageDown:-.2}[e.key];if(k){e.preventDefault();user=true;go(goal+k)}else if(e.key=='Home'||e.key=='End'){e.preventDefault();user=true;go(e.key=='End'?1:0)}});
phone.addEventListener('change',pick);
if(calm)P=goal=CUT.rest;pick();
if(!calm){const t0=performance.now();const wait=()=>{if(user)return;if(S.ok.filter(Boolean).length>=S.n*.5||performance.now()-t0>6000){const s=performance.now();const run=t=>{if(user)return;const q=Math.min(1,(t-s)/2100),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;P=goal=CUT.rest*e;paint();if(q<1)requestAnimationFrame(run)};requestAnimationFrame(run)}else setTimeout(wait,80)};wait()}
/* ---- catalog ---- */
const ALL=[];CAT.forEach((g,gi)=>g.i.forEach(e=>{e.g=gi;e.s=(e.m+' '+e.t+' '+g.h).toLowerCase();ALL.push(e)}));
const MAT=[['PTFE or Teflon',/ptfe|teflon/i],['PFA',/\bpfa\b/i],['PVDF',/pvdf/i],['Polypropylene',/polypropylene|\bppl?\b/i],['PVC and CPVC',/c?pvc\b/i],['Fiberglass or FRP',/fiberglass|\bfrp\b/i],['Glass',/\bglass\b|borosilicate/i],['Stainless steel',/stainless|\bss\b|t?316|t304/i],['Alloys',/alloy|hastelloy|titanium|zirconium/i],['Rubber',/rubber|neoprene/i],['Silicone',/silicon/i],['Halar or Tefzel',/halar|tefzel/i]];
const F={q:'',fam:0,mat:-1,mk:''},rows=$('#rows'),q=$('#q'),list=new Map();
const words=s=>s.toLowerCase().split(/[\s,]+/).filter(Boolean).map(w=>w.length>4?w.replace(/(ie)?s$/,(m,a)=>a?'':''):w);
const hit=(e,o)=>(o.fam<0||e.g==o.fam)&&(o.mat<0||MAT[o.mat][1].test(e.t))&&(!o.mk||e.m.toLowerCase().includes(o.mk.toLowerCase()))&&words(o.q).every(w=>e.s.includes(w));
const fam=$('#fam'),fs=$('#famsel'),mats=$('#mats');
const fbtn=[-1,...CAT.keys()].map(k=>{const n=k<0?'All families':CAT[k].h,b=el('button',{type:'button'},`<span>${esc(n)}</span><i></i>`),l=el('li');b.onclick=()=>{F.fam=k;draw()};l.append(b);fam.append(l);fs.append(el('option',{value:k},esc(n)));return[k,b]});
fs.onchange=()=>{F.fam=+fs.value;draw()};
const mb=MAT.map((m,i)=>{const b=el('button',{type:'button','aria-pressed':'false'},m[0]);b.onclick=()=>{F.mat=F.mat==i?-1:i;if(F.mat>=0&&!ALL.some(e=>hit(e,F)))F.fam=-1;draw()};mats.append(b);return b});
let tm;q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{F.q=q.value.trim();if(F.q){F.fam=-1;F.mk=''}draw()},110)};
$('#clear').onclick=()=>{F.q=q.value='';F.fam=-1;F.mat=-1;F.mk='';draw()};
const mark=t=>{const w=words(F.q).filter(x=>x.length>1);t=esc(t);return w.length?t.replace(new RegExp('('+w.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','gi'),'<mark>$1</mark>'):t};
function row(e){const r=el('article',{class:'row'}),nm=(e.m?e.m+' ':'')+e.t;r.innerHTML=`<h4>${e.m?`<small>${mark(e.m)}</small>`:''}${mark(e.t)}</h4>`;
 const b=el('button',{type:'button',class:'add','aria-pressed':String(list.has(e.k))},list.has(e.k)?'On your list':'Add to request');b.setAttribute('aria-label',(list.has(e.k)?'On your list: ':'Add to request: ')+nm);b.onclick=()=>{list.has(e.k)?list.delete(e.k):list.set(e.k,{d:nm,n:''});sync();const on=list.has(e.k);b.setAttribute('aria-pressed',String(on));b.textContent=on?'On your list':'Add to request';b.setAttribute('aria-label',(on?'On your list: ':'Add to request: ')+nm)};r.append(b);
 if(e.w){const s=el('div',{class:'strip',tabindex:'0',role:'group','aria-label':'Photos: '+nm});s.append(el('img',{src:`assets/p/${String(e.k).padStart(3,'0')}.avif`,width:e.w,height:104,loading:'lazy',decoding:'async',alt:`${e.n} catalog ${e.n>1?'photos':'photo'} of ${nm.slice(0,90)}`}));r.append(s)}
 if(e.c){const c=el('div',{class:'charts'});e.c.forEach((x,i)=>{const a=el('button',{type:'button'},/^p\/c00/.test(x[0])||/Stair/.test(e.t)?`Size chart${e.c.length>1?' '+(i+1):''}`:'Larger picture');a.onclick=()=>{const d=$('#dlg');$('div',d).replaceChildren(el('img',{src:'assets/'+x[0],width:x[1],height:x[2],alt:'Chart from the catalog for '+nm}));d.setAttribute('aria-label',nm);d.showModal()};c.append(a)});r.append(c)}
 return r}
function draw(){const L=ALL.filter(e=>hit(e,F)),fr=document.createDocumentFragment();let g=-1;L.forEach(e=>{if(e.g!=g){g=e.g;fr.append(el('h3',{class:'gh'},esc(CAT[g].h)))}fr.append(row(e))});
 if(!L.length)fr.append(el('p',{class:'none'},'Nothing in the catalog matches that. Try a shorter word, or call <a href="tel:+17043944191">(704) 394-4191</a>.'));rows.replaceChildren(fr);
 $('#count').textContent=`${L.length} of ${ALL.length} product lines${F.mk?' from '+F.mk:''}`;$('#clear').hidden=!(F.q||F.fam>=0||F.mat>=0||F.mk);
 fbtn.forEach(([k,b])=>{const n=ALL.filter(e=>hit(e,{...F,fam:k})).length;$('i',b).textContent=n;b.classList.toggle('zero',!n);b.setAttribute('aria-pressed',String(F.fam==k))});fs.value=F.fam;
 mb.forEach((b,i)=>{b.setAttribute('aria-pressed',String(F.mat==i));b.disabled=F.mat!=i&&!ALL.some(e=>hit(e,{...F,mat:i,fam:F.fam}))})}
function show(o){F.q=q.value=o.q||'';F.fam=o.f??-1;F.mat=-1;F.mk=o.mk||'';draw()}
$('#dlg button').onclick=()=>$('#dlg').close();$('#dlg').onclick=e=>{if(e.target==e.currentTarget)e.currentTarget.close()};
[['Fiberglass products','Pipe, duct, grating, platforms, special fabrications',{q:'fiberglass'}],['Lined piping systems','PTFE, PVDF and polypropylene',{f:0}],['PTFE linings and coatings','Pipe, FM approved duct, tanks',{f:9}],['PTFE lined valves','Ball, plug, butterfly, ball check and diaphragm',{f:2}],['Alloy piping and valves','Titanium, Alloy 20, Hastelloy, zirconium and stainless',{q:'alloy'}],['Liquid level gauges, sight flow indicators','Lined and alloys',{q:'gauge'}],['Valve automation','Pneumatic, electric and hydraulic',{f:5}],['Glass lined pipe','Fittings, valves and reactor accessories',{q:'glass lined'}],['Scrubber systems','Alloy, FRP and lined',{q:'scrubber'}],['Thermal oxidizers','Point of use',{q:'thermal oxidizers'}],['Plastic pipe, fittings, valves and accessories','PVC, CPVC, polypropylene and Kynar',{q:'pvc'}]].forEach(([a,b,o])=>{const n=ALL.filter(e=>hit(e,{q:o.q||'',fam:o.f??-1,mat:-1,mk:''})).length,l=el('li'),t=el('button',{type:'button'},`<b>${a}</b><i>${n} ${n==1?'line':'lines'}</i><small>${b}</small>`);t.onclick=()=>{show(o);$('#products').scrollIntoView()};l.append(t);$('#sup').append(l)});
'ABZ|Aickinstrut|Asahi|Asco|Asepco|Atea WK|Bradford|Chem Flowtronics|Chemtrol|Compact|Controlink|Duker|Electrochemical|Garlock|Gemu|Habonim|Hayward|Holz|Hubbell Power Systems|Hytork|ITT|Jogler|Kitz|Lee Industries|Mercer Rubber|Micromold|NewAge Industries|Precisioneering|Proco|Ramco|Remote Control|Resistoflex|RFL|Richter|Saint-Gobain|Sanimatic|Sefar|Smith-Fibercast|Spears|Strongwell|Sure Seal|Topworx|Triac|UltraFlo|VNE|Westlock'.split('|').forEach(n=>{const has=ALL.some(e=>e.m.toLowerCase().includes(n.toLowerCase())),l=el('li'),b=el(has?'button':'span',has?{type:'button'}:{},n);if(has)b.onclick=()=>{show({mk:n});$('#products').scrollIntoView()};l.append(b);$('#mk').append(l)});
/* ---- offices ---- */
const OFF=[['Charlotte','Charlotte Division',150,262,'8912 Wilkinson Blvd<br>Charlotte, NC 28214',['(704) 394-4191','(800) 327-5797'],'(704) 394-2201','8912 Wilkinson Blvd, Charlotte, NC 28214','North Carolina'],['Hopewell','Virginia Division',445,60,'607 Elm Court<br>Hopewell, VA 23860',['(804) 541-2895'],'(804) 541-7699','607 Elm Court, Hopewell, VA 23860','Virginia'],['Savannah','Georgia Division',133,565,'202 Bourne Ave. #140<br>Savannah, GA 31408',['(912) 748-3577'],'(912) 748-3536','202 Bourne Ave, Savannah, GA 31408','Georgia']];
const tl=n=>`<a href="tel:+1${n.replace(/\D/g,'')}">${n}</a>`,map=$('#map');
map.innerHTML=`<defs><clipPath id="tc"><path d="M${OFF.map(o=>o[2]+' '+o[3]).join('L')}Z"/></clipPath></defs><g clip-path="url(#tc)"><rect y="40" width="560" height="120" fill="#1f38c6"/><rect y="170" width="560" height="110" fill="#1f7fe0"/><rect y="290" width="560" height="130" fill="#58bffa"/><rect y="430" width="560" height="160" fill="#9eeefb"/></g>`+OFF.map((o,i)=>{const r=i!=0;return`<g class="pt" data-i="${i}"><circle class="b" cx="${o[2]}" cy="${o[3]}" r="25" fill="#fff"/><circle class="a" cx="${o[2]}" cy="${o[3]}" r="10" fill="#1f38c6"/><text x="${i==1?o[2]-38:i==0?o[2]-36:o[2]+38}" y="${o[3]+1}" text-anchor="${i==2?'start':'end'}">${o[0]}</text><text class="st" x="${i==1?o[2]-38:i==0?o[2]-36:o[2]+38}" y="${o[3]+24}" text-anchor="${i==2?'start':'end'}">${i==0?'N.C.':o[8]}</text></g>`}).join('');
const ob=$('#offs');OFF.forEach((o,i)=>{const d=el('div',{class:'o'},`<button type="button" aria-expanded="false">${o[1]}</button><div class="d"><div><p>${o[4]}<br><a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o[7])}">Directions</a></p><p>Phone ${o[5].map(tl).join('<br>Toll free ')}<br>Fax ${o[6]}</p></div></div>`);$('button',d).onclick=()=>pickO(i);ob.append(d)});
function pickO(i){$$('.o').forEach((d,k)=>{d.classList.toggle('on',k==i);$('button',d).setAttribute('aria-expanded',String(k==i))});$$('.pt').forEach((d,k)=>d.classList.toggle('on',k==i))}
$$('.pt').forEach(p=>p.onclick=()=>pickO(+p.dataset.i));pickO(0);
/* ---- request ---- */
const ln=$('#lines'),pill=$('#pill');let free=[{d:'',n:''}];
function sync(){ln.replaceChildren();const add=(o,rm)=>{const r=el('div',{class:'ln'}),a=el('input',{inputmode:'numeric','aria-label':'Quantity',autocomplete:'off'}),b=el('input',{'aria-label':'Description',autocomplete:'off'}),x=el('button',{type:'button','aria-label':'Remove line'},'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>');a.value=o.n;b.value=o.d;a.oninput=()=>o.n=a.value;b.oninput=()=>o.d=b.value;x.onclick=rm;r.append(a,b,x);ln.append(r)};
 list.forEach((o,k)=>add(o,()=>{list.delete(k);sync();draw()}));free.forEach((o,i)=>add(o,()=>{free.splice(i,1);if(!free.length&&!list.size)free=[{d:'',n:''}];sync()}));
 pill.hidden=!list.size;pill.textContent=`${list.size} ${list.size==1?'line':'lines'} on your request`}
$('#more').onclick=()=>{free.push({d:'',n:''});sync();$('.ln:last-child input',ln).focus()};
const kind=()=>{const k=$('input[name=kind]:checked').value;$$('.only').forEach(d=>d.classList.toggle('on',d.dataset.for.split(' ').includes(k)));$('#send').textContent={ask:'Send request',quote:'Ask for a quote',order:'Send order'}[k];$('#msg').textContent=''};
$$('input[name=kind]').forEach(r=>r.onchange=kind);kind();$('#same').onchange=e=>$('#bill').hidden=e.target.checked;
$('#f').onsubmit=e=>{e.preventDefault();$('#msg').textContent='This is a design preview. Please contact Caroplast at (704) 394-4191.'};
new IntersectionObserver(([e])=>pill.style.visibility=e.isIntersecting?'hidden':'').observe($('#request'));
sync();draw();
})();
