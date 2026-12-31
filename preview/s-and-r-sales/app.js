(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],el=(t,h,c)=>{const e=document.createElement(t);if(h!=null)e.innerHTML=h;if(c)e.className=c;return e},usd=v=>'$'+(+v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
document.addEventListener('click',e=>{if(e.target.closest('a[data-stay]'))e.preventDefault()});
const nav=$('nav'),bg=$('.burger'),shut=()=>{nav.classList.remove('on');bg.setAttribute('aria-expanded','false')};bg.onclick=()=>bg.setAttribute('aria-expanded',nav.classList.toggle('on'));nav.onclick=e=>{if(e.target.closest('a'))shut()};document.addEventListener('keydown',e=>{if(e.key=='Escape')shut()});document.addEventListener('click',e=>{if(!e.target.closest('nav,.burger'))shut()});
const SZ=['1/2"','3/4"','1"','1-1/4"','1-1/2"','2"','2-1/2"','3"','4"','5"','6"','8"'],IN=[.5,.75,1,1.25,1.5,2,2.5,3,4,5,6,8],MT=[['al','Aluminum','AL'],['ss','Stainless steel','SS'],['pp','Polypropylene','PG']];
// one roving-focus group for every row of choices
function group(box,items,make,pick,attr='aria-checked',role='radio'){const b=items.map((it,i)=>{const e=el('button',make(it,i));e.type='button';e.setAttribute('role',role);e.onclick=()=>set(i);box.append(e);return e});
 function set(i,q){b.forEach((e,k)=>{e.setAttribute(attr,k==i);e.tabIndex=k==i?0:-1});if(!q)pick(i)}
 box.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const n=(b.indexOf(document.activeElement)+d+b.length)%b.length;set(n);b[n].focus()});return{b,set}}
let size=5,mt=0,ty=2;
const tg=$$('.tags dd'),sw=el('div');
function tags(){['C','E'].forEach((t,i)=>{const p=SR.cam[t][size],v=p[mt+1];$('b',tg[i]).textContent=t+p[0]+MT[mt][2];$('span',tg[i]).textContent=v?usd(v)+' list':'Ask us'})}
const sg=group($('.sizes'),SZ,(s,i)=>`<i style="width:${Math.max(4,IN[i]*5.200)}px;height:${Math.max(4,IN[i]*5.200)}px"></i>${s}`,i=>{size=i;tags();rows();SRhose.size(i)});
const mg=group($('.metals'),MT,m=>m[1],i=>{mt=i;tags();SRhose.metal(MT[i][0]);faces();rows()});
const TY={A:['Type A','Adapter with a female pipe thread.'],B:['Type B','Coupler with a male pipe thread.'],C:['Type C','Coupler with a hose shank.'],D:['Type D','Coupler with a female pipe thread.'],E:['Type E','Adapter with a hose shank.'],F:['Type F','Adapter with a male pipe thread.'],DC:['Type DC','Dust cap. Closes off an adapter.'],DP:['Type DP','Dust plug. Closes off a coupler.']},K=Object.keys(TY);
const lg=group($('.line'),K,k=>`<img src="assets/t-al-${k}.webp" width="440" height="440" alt="" loading="lazy"><span>${k}</span>`,i=>{ty=i;rows();const b=lg.b[i],l=$('.line');if(l.scrollWidth>l.clientWidth)l.scrollTo({left:b.offsetLeft-l.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})},'aria-selected','tab');
lg.b.forEach((b,i)=>{b.setAttribute('aria-controls','book');b.setAttribute('aria-label',TY[K[i]].join(', '))});
function faces(){lg.b.forEach((b,i)=>$('img',b).src=`assets/t-${MT[mt][0]}-${K[i]}.webp`)}
function rows(){const k=K[ty];$('.bh h3').textContent=TY[k][0];$('.bh p').textContent=TY[k][1]+' List prices, before your discount.';$('.book thead').innerHTML='<tr><th scope="col">Size</th>'+MT.map(m=>`<th scope="col">${m[1]}</th>`).join('')+'</tr>';$('.book tbody').innerHTML=SR.cam[k].map((p,i)=>`<tr${i==size?' class="on"':''}><td>${SZ[i]}</td>`+MT.map((m,j)=>`<td>${p[j+1]?`<b>${k+p[0]+m[2]}</b> <span>${usd(p[j+1])}</span>`:'<span>No list price</span>'}</td>`).join('')+'</tr>').join('')}
$('.acc').append(...SR.sp.map(([n,t,r])=>{const d=el('details',`<summary>${n} <em>Type ${t}</em></summary><table><thead><tr><th scope="col">Size</th><th scope="col">Aluminum</th><th scope="col">Stainless steel</th></tr></thead><tbody>${r.map(q=>`<tr><td>${q[0]}</td><td><b>${q[1]}AL</b> <span>${q[2]?usd(q[2]):'Call'}</span></td><td><b>${q[1]}SS</b> <span>${q[3]?usd(q[3]):'Call'}</span></td></tr>`).join('')}</tbody></table>`);return d}));
sg.set(5,1);mg.set(0,1);lg.set(2,1);tags();rows();

// worm drive clamp: slider steps are 1/16" up to 3", then 1/8", then 1/4"
const V=[];for(let v=.375;v<3;v+=.0625)V.push(v);for(let v=3;v<8;v+=.125)V.push(v);for(let v=8;v<=25.001;v+=.25)V.push(v);
const rg=$('.dia input'),out=$('.dia output'),svg=$('.ring svg');rg.max=V.length-1;rg.value=V.indexOf(2.375);
const frac=v=>{let n=Math.round(v*16),w=Math.floor(n/16);n%=16;let d=16;while(n&&n%2==0){n/=2;d/=2}return(w||'')+(n?(w?'-':'')+n+'/'+d:w?'':'0')+'"'};
const SER={600:'Plated screw, stainless band, carbon steel housing',611:'Plated screw, stainless band and housing',620:'High-nickel stainless throughout','620P':'300 grade stainless throughout'};
let ang=0,old=null;
function clamp(){const v=V[rg.value];out.textContent=frac(v);rg.setAttribute('aria-valuetext',frac(v));
 const t=rg.value/(V.length-1),r=96+t*66;if(old!=null)ang+=(rg.value-old)*24;old=+rg.value;
 let sl='';const n=9;for(let i=0;i<n;i++){const a=-90+(26+i*5.200)*Math.min(1.500,100/r);sl+=`<path d="M0 ${-r-9}v10" transform="rotate(${a+90}) skewX(-14)" stroke="#5d6878" stroke-width="4" stroke-linecap="round"/>`}
 svg.innerHTML=`<defs><linearGradient id="st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#aeb8c6"/><stop offset=".55" stop-color="#eef2f7"/><stop offset="1" stop-color="#7c8899"/></linearGradient><radialGradient id="rb" r=".5"><stop offset=".7" stop-color="#151a24"/><stop offset="1" stop-color="#333c4d"/></radialGradient></defs>
 <circle r="${r-3}" fill="url(#rb)"/><circle r="${r*.76}" fill="#07307c"/><circle r="${r*.76}" fill="none" stroke="#050a14" stroke-width="3"/>
 <circle r="${r+4}" fill="none" stroke="url(#st)" stroke-width="15"/>${sl}
 <path d="M${-r-1} 0H${r+1}" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/>
 <g transform="translate(0 ${-r-14})"><path d="M-44 20C-40-4-32-14-26-14H26C32-14 40-4 44 20Z" fill="url(#st)" stroke="#5d6878" stroke-width="1.500"/></g>
 <g class="screw" transform="translate(0 ${-r-24})"><rect x="-34" y="-13" width="92" height="26" rx="4" fill="url(#st)" stroke="#5d6878" stroke-width="1.500"/>${[0,1,2,3,4,5].map(i=>`<path d="M${-28+((i*10+ang*.4)%60+60)%60} -12l7 24" stroke="#5d6878" stroke-width="2.500"/>`).join('')}<g transform="translate(74 0)"><circle r="25" fill="#f57c0e" stroke="#fff" stroke-width="3"/><g transform="rotate(${ang})"><path d="M0-15 13-7.500V7.500L0 15-13 7.500V-7.500Z" fill="url(#st)"/><path d="M-9 0H9" stroke="#2a3344" stroke-width="4"/></g></g></g>`;
 const best={};SR.worm.forEach(w=>{if(v>=w[3]&&v<=w[4]){const c=(w[4]-w[3])*10+Math.abs((w[3]+w[4])/2-v),b=best[w[0]]||(best[w[0]]=[]);b.push([c,w])}});
 let h='';Object.keys(SER).sort((a,b)=>parseInt(a)-parseInt(b)||a.length-b.length).forEach(s=>{(best[s]||[]).sort((a,b)=>a[0]-b[0]).slice(0,2).forEach(([,w],i)=>h+=`<tr><td>${w[5]}</td><td>${w[1]}" to ${w[2]}"</td><td>${usd(w[6])}</td></tr>`+(i==0?'':'')) });
 $('.fits').innerHTML=h?`<table><thead><tr><th scope="col">Part</th><th scope="col">Fits</th><th scope="col">List price</th></tr></thead><tbody>${h}</tbody></table>`:'<p>No listed clamp covers this size. Please call us at 919-556-6016.</p>'}
rg.oninput=clamp;clamp();
let sd=null;svg.addEventListener('pointerdown',e=>{const b=svg.getBoundingClientRect();sd={x:e.clientX,y:e.clientY,v:+rg.value};svg.setPointerCapture(e.pointerId)});svg.addEventListener('pointermove',e=>{if(!sd)return;const n=Math.max(0,Math.min(V.length-1,Math.round(sd.v+(e.clientX-sd.x-(e.clientY-sd.y))/4)));if(n!=rg.value){rg.value=n;clamp()}});for(const n of['pointerup','pointercancel'])svg.addEventListener(n,()=>sd=null);
const ms=$('.sel select'),gv=SR.mb.filter(m=>!m[0].endsWith('S')),mp=$$('.mb .mbp dd');gv.forEach((m,i)=>ms.append(new Option(m[1],i)));
const mbs=()=>{const m=gv[ms.value],s=SR.mb.find(x=>x[0]==m[0]+'S');[m,s].forEach((q,i)=>mp[i].innerHTML=`<b>${usd(q[4])}</b><span>${q[0]}, ${q[2]} wide, ${q[3]} to a carton</span>`)};ms.value=6;ms.onchange=mbs;mbs();

// lay-flat hose
const LF=[['2"',[[300,.58]],[]],['3"',[[300,1.04]],[[300,2.30]]],['4"',[[300,1.32]],[[300,3.30]]],['6"',[[100,3.70],[300,3.60]],[[100,6.50]]],['8"',[[100,4.96],[300,4.84]],[[100,11.04]]],['10"',[[50,14.86],[100,14.70]],[]],['12"',[[50,17.62],[100,17.50]],[]]],lp=$$('.lf .mbp dd'),rc=$('.roll canvas'),Y=rc.getContext('2d');
let li=1,lw=3,lr=0;const hf=new Image;hf.src='assets/hf.webp';hf.onload=()=>roll();
let red=null;function tint(){if(red)return;red=document.createElement('canvas');red.width=hf.naturalWidth;red.height=hf.naturalHeight;const x=red.getContext('2d');x.filter='none';x.drawImage(hf,0,0);const d=x.getImageData(0,0,red.width,red.height),p=d.data;for(let i=0;i<p.length;i+=4){const r=p[i],b=p[i+2];p[i]=Math.min(255,b*1.120+12);p[i+1]=r*.9+14;p[i+2]=r*.9+18}x.putImageData(d,0,0)}
function roll(){if(!hf.naturalWidth)return;tint();Y.clearRect(0,0,1200,420);const h=64+lw*11,g=26,both=LF[li][2].length>0,tot=both?h*2+g:h,top=210-tot/2;
 [[hf,top,1130],[red,top+h+g,960]].slice(0,both?2:1).forEach(([i,y,len])=>{Y.fillStyle='rgba(27,33,48,.16)';Y.fillRect(0,y+7,len+5,h);for(let x=0;x<len;x+=478)Y.drawImage(i,0,0,Math.min(478,len-x),i.height||i.naturalHeight,x,y,Math.min(478,len-x),h);
  Y.fillStyle='rgba(255,255,255,.95)';Y.font='800 '+Math.min(64,h*.6)+'px Encode, Arial Narrow, sans-serif';Y.textBaseline='middle';Y.textAlign='right';Y.fillText(LF[li][0]+(i==hf?' blue':' red'),len-34,y+h/2+2)})}
function lft(){const[,b,r]=LF[li],f=a=>a.length?`<b>${usd(a[0][1])}</b><span>${a.map((q,i)=>i?`${usd(q[1])} on ${q[0]} ft`:`${q[0]} ft roll`).join(', ')}</span>`:'<b>Blue only</b><span>No red listed in this size</span>';lp[0].innerHTML=f(b);lp[1].innerHTML=f(r);$('.lfn').textContent=li>4?'Rated 120 PSI.':''}
function grow(){lw+=(parseInt(LF[li][0])-lw)*.2;roll();lr=Math.abs(parseInt(LF[li][0])-lw)>.02?requestAnimationFrame(grow):0}
group($('.lfs'),LF,l=>l[0],i=>{li=i;lft();if(matchMedia('(prefers-reduced-motion:reduce)').matches){lw=parseInt(LF[i][0]);roll()}else if(!lr)lr=requestAnimationFrame(grow)}).set(1,1);lft();if(document.fonts)document.fonts.ready.then(roll);
$('form').addEventListener('submit',e=>{e.preventDefault();$('.note').textContent='This is a design preview. Please contact Systems & Replacement Sales at 919-556-6016.'});
})();
