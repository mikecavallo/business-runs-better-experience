const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)');
const burger=$('.burger'),menu=o=>{root.style.setProperty('--navtop',$('.top').getBoundingClientRect().bottom+'px');root.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);};
burger.addEventListener('click',()=>menu(!root.classList.contains('menu-open')));
$('#nav').addEventListener('click',e=>{if(e.target.closest('a[href]'))menu(false);});
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('menu-open')){menu(false);burger.focus();}});
matchMedia('(min-width:1181px)').addEventListener('change',()=>menu(false));
const press=(all,b)=>all.forEach(x=>x.setAttribute('aria-pressed',x===b));

// magnifier over the full-size cabinet photo
(()=>{const box=$('#look'),l=$('#lens'),S=[[.333,.572],[.752,.6],[.429,.695],[.683,.15],[.475,.178]];let i=0,x=S[0][0],y=S[0][1],tx=x,ty=y,raf=0;
  const put=()=>{const w=box.clientWidth,h=box.clientHeight,d=l.offsetWidth,z=Math.min(3.4,4400/w);l.style.backgroundSize=w*z+'px '+h*z+'px';
    l.style.backgroundPosition=`${d/2-4-x*w*z}px ${d/2-4-y*h*z}px`;l.style.transform=`translate(${x*w-d/2}px,${y*h-d/2}px)`;};
  const step=()=>{const k=still.matches?1:.2;x+=(tx-x)*k;y+=(ty-y)*k;put();raf=Math.hypot(tx-x,ty-y)>.0004?requestAnimationFrame(step):0;};
  const to=(a,b)=>{tx=Math.min(1,Math.max(0,a));ty=Math.min(1,Math.max(0,b));if(!raf)raf=requestAnimationFrame(step);};
  const at=e=>{const r=box.getBoundingClientRect();to((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);};
  box.addEventListener('pointermove',at);box.addEventListener('pointerdown',at);
  $('#next').addEventListener('click',()=>{i=(i+1)%S.length;to(...S[i]);});
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){l.style.backgroundImage='url(assets/cabinets-close.webp)';o.disconnect();}},{rootMargin:'500px'}).observe(box);
  new ResizeObserver(put).observe(box);
})();

// model house: lot, plan, finishes
(()=>{const svg=$('#lot'),C=[['White','#ffffff','#6f8a8c','#143d42'],['Sand','#dccfba','#5d6467','#5a2f1c'],['Sage','#a9bfa6','#4d5b57','#a8792c'],['Slate','#7f97a3','#39474d','#e8e4d8'],['Clay','#c08a6b','#4a4340','#143d42']];
  const lots=$$('#lots button'),adds=$$('#adds button'),paints=$('#paints');
  paints.innerHTML=C.map(c=>`<button type="button" style="--c:${c[1]};background:${c[1]}" aria-label="${c[0]}"></button>`).join('');const sw=[...paints.children];
  const S={lot:1,x:7,tx:7,col:1,on:[1,0,0],k:[1,0,0]};let raf=0;
  const iso=(x,y,z)=>[((x-y)*.866*36+300).toFixed(1),((x+y)*.5*36-z*36+78).toFixed(1)].join();
  const q=(f,...p)=>`<path d="M${p.map(a=>iso(...a)).join('L')}Z" fill="${f}"/>`;
  const mix=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');};
  const box=(x0,x1,y0,y1,z0,z1,c)=>q(c,[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1])+q(mix(c,'#143d42',.2),[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]);
  const roof=(x0,x1,y0,y1,z,r,c,w)=>{const m=(y0+y1)/2,o=.28;return q(mix(c,'#ffffff',.18),[x0-o,y0-o,z-.1],[x1+o,y0-o,z-.1],[x1+o,m,z+r],[x0-o,m,z+r])+q(mix(w,'#143d42',.2),[x1,y0,z],[x1,y1,z],[x1,m,z+r-.12])+q(c,[x0-o,y1+o,z-.1],[x1+o,y1+o,z-.1],[x1+o,m,z+r],[x0-o,m,z+r]);};
  const wf=(x,y,z,w,h)=>q('#dff0eb',[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]),ws=(x,y,z,w,h)=>q('#c7e0da',[x,y,z],[x,y+w,z],[x,y+w,z+h],[x,y,z+h]);
  const tree=(x,y,s)=>{const[a,b]=iso(x,y,0).split(',').map(Number);return`<path d="M${a} ${b}v${-30*s}" fill="none" stroke-width="3"/><path d="M${a-24*s} ${b-42*s}c-10-26 6-44 22-46 18-6 38 8 34 30 8 20-10 34-28 30-14 4-26-2-28-14Z" fill="#86c4b5"/>`;};
  function draw(){const X=S.x,c=C[S.col],w=c[1],r=c[2],[p,s,u]=S.k,H=2.5+1.9*u;let o='<g stroke="#143d42" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">';
    for(let i=0;i<3;i++)o+=`<g data-lot="${i}">`+q(i===S.lot?'#cbe7df':'#e9f4f1',[i*7,0,0],[i*7+7,0,0],[i*7+7,8.2,0],[i*7,8.2,0])+'</g>';
    o+=q('#ffffff',[0,8.2,0],[21,8.2,0],[21,8.9,0],[0,8.9,0]);
    [[.5,.6,1.1],[7,.5,1],[14,.6,1.15],[20.5,.6,1]].forEach(t=>o+=tree(...t));
    const a=X+.8,b=X+5,y0=1.5,y1=5.4;
    o+=q('#f6faf9',[a+1.7,y1,0],[a+2.5,y1,0],[a+2.5,8.2,0],[a+1.7,8.2,0]);
    o+=box(a,b,y0,y1,0,H,w)+wf(a+.55,y1,.8,.75,1.05)+wf(a+2.95,y1,.8,.75,1.05)+q(c[3],[a+1.75,y1,.1],[a+2.45,y1,.1],[a+2.45,y1,1.8],[a+1.75,y1,1.8]);
    if(u>.6)o+=wf(a+.55,y1,2.95,.75,1.05)+wf(a+1.75,y1,2.95,.7,1.05)+wf(a+2.95,y1,2.95,.75,1.05)+ws(b,2.2,2.95,.75,1.05)+ws(b,4,2.95,.75,1.05);
    if(s<.4)o+=ws(b,2.2,.8,.75,1.05)+ws(b,4,.8,.75,1.05);
    o+=roof(a,b,y0,y1,H,1.75,r,w);
    if(s>.02){const e=b+1.55*s;o+=box(b,e,2.4,5,0,1.9,w)+(s>.7?wf(b+.42,5,.7,.7,.95)+ws(e,3.35,.7,.75,.95):'')+roof(b+.28,e,2.4,5,1.9,1.05,r,w);}
    if(p>.02){const f=y1+1.3*p;o+=q('#fff',[a,y1,.15],[b,y1,.15],[b,f,.15],[a,f,.15])+q('#dff0eb',[a,f,0],[b,f,0],[b,f,.15],[a,f,.15]);
      [a+.08,a+1.5,a+2.7,b-.08].forEach(k=>{const[m,n]=[iso(k,f-.08,.15),iso(k,f-.08,1.95)];o+=`<path d="M${m}L${n}" fill="none" stroke-width="5"/><path d="M${m}L${n}" fill="none" stroke="#fff" stroke-width="2.4"/>`;});
      o+=q(mix(r,'#ffffff',.12),[a-.15,y1,2.45],[b+.15,y1,2.45],[b+.15,f+.15,1.92],[a-.15,f+.15,1.92]);}
    [[.5,7.6,.6],[7,7.7,.55],[14,7.6,.6],[20.5,7.6,.65]].forEach(t=>o+=tree(...t));
    svg.innerHTML=o+'</g>';}
  function step(){const k=still.matches?1:.16;let live=0;const g=(v,t)=>{const n=Math.abs(t-v)<.004?t:v+(t-v)*k;if(n!==t)live=1;return n;};S.x=g(S.x,S.tx);S.k=S.k.map((v,i)=>g(v,S.on[i]));draw();raf=live?requestAnimationFrame(step):0;}
  const wake=()=>{if(!raf)raf=requestAnimationFrame(step);};
  const sync=()=>{press(lots,lots[S.lot]);press(sw,sw[S.col]);adds.forEach((b,i)=>b.setAttribute('aria-pressed',!!S.on[i]));wake();};
  const lot=i=>{S.lot=i;S.tx=i*7;sync();};
  lots.forEach((b,i)=>b.addEventListener('click',()=>lot(i)));adds.forEach((b,i)=>b.addEventListener('click',()=>{S.on[i]=S.on[i]?0:1;sync();}));sw.forEach((b,i)=>b.addEventListener('click',()=>{S.col=i;sync();}));
  let down=false;const at=e=>{const m=svg.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m),a=(p.x-300)/31.18,b=(p.y-78)/18;return(a+b)/2;};
  svg.addEventListener('pointerdown',e=>{down=true;if(e.pointerType==='mouse')svg.setPointerCapture(e.pointerId);});
  svg.addEventListener('pointermove',e=>{if(down){S.tx=Math.max(0,Math.min(14,at(e)-3.5));S.lot=Math.round(S.tx/7);wake();}});
  const up=e=>{if(!down)return;down=false;if(e.type==='pointerup')S.tx=at(e)-3.5;lot(Math.max(0,Math.min(2,Math.round(S.tx/7))));};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
  sync();window.lotState=S;
})();

// drawing to finished kitchen
(()=>{const w=$('#wipe'),s=$('#slide'),set=v=>w.style.setProperty('--w',v+'%');s.addEventListener('input',()=>set(s.value));
  w.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){const r=w.getBoundingClientRect();s.value=(e.clientX-r.left)/r.width*100;set((e.clientX-r.left)/r.width*100);}});})();

// testimonials
(()=>{const b=$$('#who button'),t=$$('#quotes blockquote');b.forEach((x,i)=>x.addEventListener('click',()=>{press(b,x);t.forEach((y,j)=>y.classList.toggle('on',i===j));}));})();

// pick a spot on the map
(()=>{const m=$('#map'),pin=$('#pin'),b=$$('#ctys button'),p=$$('.cty path'),at={'New Hanover':[688,655],Brunswick:[380,690],Pender:[520,260]};
  const put=(n,x,y,say=1)=>{pin.style.transform=`translate(${x}px,${y}px)`;p.forEach(q=>q.classList.toggle('on',q.dataset.c===n));if(say){press(b,b.find(q=>q.textContent===n));$('#spot').textContent='Your home in '+n+' County';}};
  b.forEach(q=>q.addEventListener('click',()=>put(q.textContent,...at[q.textContent])));
  m.addEventListener('click',e=>{const k=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.getScreenCTM().inverse()),c=p.find(q=>q.isPointInFill(k));if(c)put(c.dataset.c,k.x,k.y);else $('#spot').textContent='Pick a spot inside the three counties';});
  b.forEach(q=>q.setAttribute('aria-pressed',false));put('New Hanover',...at['New Hanover'],0);})();

$$('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('.note').innerHTML='This is a design preview. Please contact Crane Building Company at <b>910-363-4070.</b>';}));
