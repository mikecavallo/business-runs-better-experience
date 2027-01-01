(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],NS='http://www.w3.org/2000/svg';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(n,a={},p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
/* links to their other pages stay put */
document.addEventListener('click',e=>{const a=e.target.closest('[data-stay]');if(a)e.preventDefault()});
$$('.sub').forEach(s=>{const b=s.firstElementChild,set=v=>{s.classList.toggle('open',v);b.setAttribute('aria-expanded',v)};
  b.onclick=()=>{const v=!s.classList.contains('open');$$('.sub').forEach(o=>{o.classList.remove('open');o.firstElementChild.setAttribute('aria-expanded',false)});set(v)};
  s.addEventListener('keydown',e=>{if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){e.preventDefault();set(false);b.focus()}});document.addEventListener('pointerdown',e=>{if(!s.contains(e.target))set(false)})});
const burger=$('.burger'),nav=$('#nav');burger.onclick=()=>{const v=nav.classList.toggle('open');burger.setAttribute('aria-expanded',v)};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')&&!e.defaultPrevented){nav.classList.remove('open');burger.setAttribute('aria-expanded',false);burger.focus()}});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#done').textContent='This is a design preview. Please contact Pic Frame & Gallery at 252-633-4054.'});

/* ---------- what you can choose ---------- */
const CORNERS=[['gold','Gold leaf'],['black','Black with gold lip'],['walnut','Walnut'],['cherry','Cherry'],['white','White'],['silver','Silver leaf'],['maple','Maple'],['red','Red lacquer'],['navy','Navy'],['green','Green and silver']];
const MATS=[['Raspberry','#8a2347','#fff','#5c142d'],['Navy','#1f3157','#fff','#131f3b'],['Forest','#2c4a3b','#fff','#1a2e24'],['Persimmon','#b2441d','#fff','#6b270e'],['Mustard','#dba63a','#241b1e','#6a4a0c'],['Dove','#c9ccd1','#241b1e','#3a3e46'],['Black','#201c1e','#fff','#17110f']];
const CUTS=[['rect','Rectangle','M4 6h17v13H4z'],['oval','Oval','M12.500 3.500c4.600 0 7.500 4 7.500 9s-2.900 9-7.500 9S5 17.500 5 12.500s2.900-9 7.500-9Z'],['arch','Arch','M5 21V11.500a7.500 7.500 0 0 1 15 0V21Z']];
// a: shape of the thing, w/h. o: shape of its opening. d: place in the drawer (desktop, phone): x%, y%, width, turn
const T={stamp:{n:'Postage stamp',a:700/600,o:['rect',1.12],k:.66,bg:'#2a2a30',d:[[11,47,96,-9],[9,45,50,-9]]},
 shell:{n:'Seashell',a:760/454,o:['oval',1.25],k:.8,bg:'#dfe7ea',d:[[23,45,158,8],[23,50,72,10]]},
 watch:{n:'Pocket watch',a:555/720,o:['oval',.8],k:.72,bg:'#efe8d8',d:[[36,46,92,28],[36,46,52,20]]},
 ball:{n:'Baseball',a:607/620,o:['rect',1],k:.7,bg:'#3d5a48',d:[[47.5,49,96,0],[49,52,48,0]]},
 duck:{n:'Favorite toy',a:544/680,o:['arch',.84],k:.72,bg:'#cfe0e6',d:[[58.500,44,90,-14],[61,45,48,-12]]},
 comp:{n:'Compass',a:432/760,o:['rect',.7],k:.84,bg:'#e9dfc9',d:[[69,46,70,62],[73,50,34,12]]},
 uke:{n:'Ukulele',a:270/784,o:['arch',.56],k:.88,bg:'#e6d6bd',d:[[81.500,47,48,82],null]},
 door:{n:'Dishwasher door',a:706/820,o:['rect',.86],k:.93,bg:'#b9bec3',d:[['d'],['d']]}};
const st={corner:'gold',mat:0,thing:'stamp',cut:null,busy:false};
const hero=$('.hero'),frame=$('#frame'),paper=$('.paper'),nest=$('#nest'),obj=$('#obj'),objF=$('#objF'),objB=$('#objB'),svg=$('#matt'),say=$('#say'),flip=$('#flip');
const src=k=>`assets/o-${k}.webp`;

/* ---------- mat board geometry ---------- */
const P=(t,x,y,w,h)=>{if(t==='oval'){const a=w/2,b=h/2;return `M${x+a} ${y}A${a} ${b} 0 0 1 ${x+a} ${y+h}A${a} ${b} 0 0 1 ${x+a} ${y}Z`}
  if(t==='arch'){const r=w/2;return `M${x} ${y+h}V${y+r}A${r} ${r} 0 0 1 ${x+w} ${y+r}V${y+h}Z`}return `M${x} ${y}H${x+w}V${y+h}H${x}Z`};
let uid=0;
function bevel(g,t,x,y,w,h,b){ // the white core you see where a mat is cut at 45 degrees
  if(t==='rect'){const q=(c,p)=>el('polygon',{points:p,fill:c},g),X=x+w,Y=y+h;
    q('#c9c1b3',`${x-b},${y-b} ${X+b},${y-b} ${X},${y} ${x},${y}`);q('#dcd5c8',`${x-b},${y-b} ${x},${y} ${x},${Y} ${x-b},${Y+b}`);
    q('#fffdf8',`${x-b},${Y+b} ${x},${Y} ${X},${Y} ${X+b},${Y+b}`);q('#f5f0e6',`${X+b},${y-b} ${X+b},${Y+b} ${X},${Y} ${X},${y}`);return}
  const id='bv'+(++uid),lg=el('linearGradient',{id,x1:0,y1:0,x2:1,y2:1},g);[[0,'#bfb7a8'],[.45,'#e6e0d4'],[.6,'#fffdf8'],[1,'#fffdf8']].forEach(([o,c])=>el('stop',{offset:o,'stop-color':c},lg));
  el('path',{d:P(t,x-b/2,y-b/2,w+b,h+b),fill:'none',stroke:`url(#${id})`,'stroke-width':b},g)}
const grow=(t,b)=>([x,y,w,h])=>P(t,x-b,y-b,w+2*b,h+2*b);
async function blade(g,d,ms){ // draws the cut, with a small cutting head riding on it
  const line=el('path',{d,fill:'none',stroke:'#fff','stroke-width':2.4,'stroke-linejoin':'round'},g),L=line.getTotalLength(),hd=el('g',{},g);
  el('circle',{r:13,fill:'rgba(0,0,0,.28)',cx:3,cy:5},hd);el('circle',{r:12,fill:'#d9dde1'},hd);el('circle',{r:7,fill:'#50555c'},hd);el('circle',{r:2.4,fill:'#fff'},hd);
  line.style.strokeDasharray=L;if(calm){hd.remove();return line}
  await new Promise(r=>{const t0=performance.now();let over=false;const f=t=>{if(over)return;const u=Math.min(1,(t-t0)/ms),e=u<.5?2*u*u:1-2*(1-u)*(1-u),p=line.getPointAtLength(L*e);line.style.strokeDashoffset=L*(1-e);hd.setAttribute('transform',`translate(${p.x} ${p.y})`);u<1?requestAnimationFrame(f):(over=true,r())};requestAnimationFrame(f);setTimeout(()=>{if(!over){over=true;line.style.strokeDashoffset=0;r()}},ms+500)});
  hd.remove();return line}
async function drop(e){const b=e.getBBox();e.style.transformOrigin=`${b.x+b.width/2}px ${b.y+b.height/2}px`;
  if(!calm)await e.animate([{transform:'none',opacity:1},{transform:'scale(1.06) rotate(1.5deg)',opacity:1,offset:.35},{transform:'translateY(70px) scale(.9) rotate(7deg)',opacity:0}],{duration:430,easing:'cubic-bezier(.4,0,.7,1)'}).finished;e.remove()}

/* ---------- the frame on the first screen ---------- */
let G={};
/* One waiting slot per kind of choice. The button shows as pressed at once; whatever is waiting is applied when the animation ends. */
const want={};let from=null;
function ask(t,v,f){want[t]=v;if(t==='thing')from=f||null;press();if(!st.busy)run()}
async function run(){st.busy=true;try{for(let t;t=['mat','thing','cut','corner'].find(t=>t in want);){const v=want[t];try{await DO[t](v)}finally{if(want[t]===v)delete want[t]}}}finally{st.busy=false;press()}}
function geom(){const W=frame.clientWidth,H=frame.clientHeight,m=parseFloat(getComputedStyle(frame).getPropertyValue('--m')),w=W-2*m,h=H-2*m,ph=w<560,M=ph?13:30,gp=ph?13:30;
  let A,R;if(ph){const ah=Math.max(paper.dataset.h||0,Math.round((h-2*M-gp)*.54));A=[M,M,w-2*M,ah];R=[M,M+ah+gp,w-2*M,h-2*M-gp-ah]}
  else{const aw=Math.round((w-2*M-gp)*.585);A=[M,M,aw,h-2*M];R=[M+aw+gp,M,w-2*M-gp-aw,h-2*M]}
  G={w,h,m,A,R,b:ph?3.5:5.5};
  const px=(e,[x,y,a,c],k=0)=>Object.assign(e.style,{left:x+m-k+'px',top:y+m-k+'px',width:a+2*k+'px',height:c+2*k+'px'});
  px(paper,A,2);px(nest,R,2);Object.assign(svg.style,{left:m+'px',top:m+'px'});svg.setAttribute('width',w);svg.setAttribute('height',h)}
function opening(){const t=T[st.thing],[x,y,w,h]=G.R;let cut=st.cut||t.o[0],a=t.o[1];if(cut==='oval'&&a>.95&&a<1.15)a=1;
  const fl=st.thing==='stamp'?(G.w<560?42:58):0,s=Math.min(w/a,h-fl),ow=s*a,oh=s;return{cut,box:[x+(w-ow)/2,y+(h-fl-oh)/2,ow,oh]}}
function size(){const t=T[st.thing],o=opening(),[,,w,h]=o.box,s=Math.min(w/t.a,h)*(o.cut==='oval'?t.k*.92:t.k);obj.style.width=s*t.a+'px';obj.style.height=s+'px';return o}
function mat(closed){ // closed: leave the small opening uncut
  svg.textContent='';const o=size(),{w,h,A,b}=G,c=MATS[st.mat][1];const g=el('g',{style:'filter:drop-shadow(5px 7px 6px rgba(20,5,10,.45))'},svg);
  el('path',{d:`M0 0H${w}V${h}H0Z`+P('rect',...A)+(closed?'':P(o.cut,...o.box)),'fill-rule':'evenodd',fill:c},g);bevel(g,'rect',...A,b);if(!closed)bevel(g,o.cut,...o.box,b);return{g,o}}
function sides(){$$('#sides i').forEach(i=>{const hz='tb'.includes(i.className),n=Math.max(hz?G.w+2*G.m:G.h+2*G.m,1400*G.m/92);i.style.backgroundImage=`url(assets/m-${st.corner}-${i.className}.webp)`;i.style.backgroundSize=hz?`${n}px ${G.m}px`:`${G.m}px ${n}px`})}
function face(k){objF.src=src(k);const two=k==='stamp';objB.hidden=!two;obj.classList.remove('back');flip.hidden=!two;nest.style.background=T[k].bg}
function theme(){const r=document.documentElement.style,m=MATS[st.mat];r.setProperty('--mat',m[1]);r.setProperty('--on',m[2]);r.setProperty('--deep',m[3]);if(board.ready)board.draw()}
function speak(){const o=opening();say.textContent=`${T[st.thing].n}, ${MATS[st.mat][0].toLowerCase()} mat, ${CUTS.find(c=>c[0]===o.cut)[1].toLowerCase()} opening, ${CORNERS.find(c=>c[0]===st.corner)[1].toLowerCase()} frame.`;press()}
function press(){const o=opening(),w=(t,v)=>t in want?want[t]:v,set=(q,f)=>$$(q).forEach((b,i)=>b.setAttribute('aria-pressed',f(b,i)));const c=w('corner',st.corner),m=w('mat',st.mat),u=w('cut',o.cut),t=w('thing',st.thing);
  set('#corners button',b=>b.dataset.k===c);set('#mats button',(b,i)=>i===m);set('#cuts button',b=>b.dataset.k===u);set('.thing',b=>b.dataset.k===t)}
async function recut(){ // blank mat in, blade round, piece out
  const{g,o}=mat(true),c=MATS[st.mat][1],d=P(o.cut,...o.box),pc=el('path',{d,fill:c},svg);await wait(60);const ln=await blade(svg,d,720);el('path',{d:`M0 0H${G.w}V${G.h}H0Z`+P('rect',...G.A)+d,'fill-rule':'evenodd',fill:c},g);g.firstChild.remove();g.prepend(g.lastChild);bevel(g,o.cut,...o.box,G.b);ln.remove();await drop(pc)}
function glint(){frame.classList.remove('glint');void frame.offsetWidth;frame.classList.add('glint')}
const DO={corner:doCorner,mat:doMat,cut:doCut,thing:doThing};
async function doCorner(k){if(k===st.corner)return;st.corner=k;speak();
  await Promise.all([...'tlbr'].map(s=>{const i=new Image;i.src=`assets/m-${k}-${s}.webp`;return i.decode().catch(()=>{})}));
  const off={t:'0,-70px',b:'0,70px',l:'-70px,0',r:'70px,0'};
  if(!calm)await Promise.all($$('#sides i').map(i=>i.animate([{translate:'0 0',opacity:1},{translate:off[i.className].replace(',',' '),opacity:0}],{duration:230,easing:'ease-in',fill:'forwards'}).finished));
  sides();if(!calm)await Promise.all($$('#sides i').map((i,n)=>{i.getAnimations().forEach(a=>a.cancel());return i.animate([{translate:off[i.className].replace(',',' '),opacity:0},{opacity:1,offset:.4},{translate:'0 0',opacity:1}],{duration:430,delay:n*45,fill:'backwards',easing:'cubic-bezier(.2,.9,.25,1)'}).finished}));
  glint()}
function doMat(i){if(i===st.mat)return;st.mat=i;mat(false);theme();speak()}
async function doCut(k){const same=opening().cut===k;st.cut=k;speak();if(same)return;await recut();place()}
const rect=e=>e.getBoundingClientRect();
function fly(k,a,b,ra,rb,ms){const i=new Image;i.src=src(k);i.className='fly';i.alt='';i.style.width=a.w+'px';i.style.height=a.h+'px';document.body.append(i);const q=b.w/a.w,tf=(p,s,r)=>`translate(${p.x-a.w*s/2}px,${p.y-a.h*s/2}px) scale(${s}) rotate(${r}deg)`;i.style.transformOrigin='50% 50%';
  const t=(p,s,r)=>`translate(${p.x-a.w/2}px,${p.y-a.h/2}px) scale(${s}) rotate(${r}deg)`;const mid={x:(a.x+b.x)/2,y:Math.min(a.y,b.y)-20+(Math.abs(a.y-b.y)*.25)};
  return i.animate([{transform:t(a,1,ra)},{transform:t(mid,Math.max(1,q)*1.12,(ra+rb)/2),offset:.55},{transform:t(b,q,rb)}],{duration:ms,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'}).finished.then(()=>i)}
const ctr=(r,t)=>{return{x:r.left+r.width/2,y:r.top+r.height/2}};
async function doThing(k){const at0=from;from=null;if(k===st.thing)return;const old=st.thing;const ob=$(`.thing[data-k=${old}]`),nb=$(`.thing[data-k=${k}]`);
  const im=new Image;im.src=src(k);await im.decode().catch(()=>{});
  const a0=ctr(rect(obj));const ow=obj.offsetWidth;st.thing=k;st.cut=null;speak();if(!ob){}
  if(!calm&&ob){obj.style.visibility='hidden';const c=ctr(rect(ob)),w=ob.offsetWidth;ob.style.opacity=0;fly(old,{x:a0.x,y:a0.y,w:ow,h:ow/T[old].a},{...c,w},0,+ob.dataset.r||0,520).then(i=>{ob.style.opacity='';i.remove()})}
  obj.style.visibility='hidden';face(k);flip.hidden=true;await recut();
  if(!calm&&nb){const c=at0||ctr(rect(nb)),w=nb.offsetWidth,t=ctr(rect(nest)),ob2=opening().box,f=rect(frame);const to={x:f.left+G.m+ob2[0]+ob2[2]/2,y:f.top+G.m+ob2[1]+ob2[3]/2,w:obj.offsetWidth};
    const i=await fly(k,{...c,w,h:w/T[k].a},to,+nb.dataset.r||0,0,620);obj.style.visibility='';i.remove()}
  place();obj.style.visibility='';flip.hidden=k!=='stamp';glint()}
function place(){const[x,y,w,h]=opening().box,[a,b,c,d]=G.R;obj.style.left=x+w/2-(a+c/2)+'px';obj.style.top=y+h/2-(b+d/2)+'px';flip.style.left=G.m+x+w/2+'px';flip.style.top=G.m+y+h+(G.w<560?8:17)+'px'}
flip.onclick=()=>{const v=obj.classList.toggle('back');flip.textContent=v?'See the front':'See the other side'};

/* ---------- the wall: every sample on it works ---------- */
const MAP=["59988888959585988958","11001001100111100011","33033333033333303003","03322330032202023003","63232622363332263236","05050505000005000000","78898897877777779978","02002202002020202200","51115111115111151151","45545555445445455545","22212222222122111212","20026026622200660006","71188878117878877777","23333323233233333332","55559995558588985898"];
const wall=$('#wall'),wimg=wall.firstElementChild,lift=$('#lift');let u=1;
function sizeWall(){const w=wall.clientWidth,h=wall.clientHeight,W=Math.max(w,h*2400/1300,w<700?760:1400);wimg.style.width=W+'px';u=W/52.79392;lift.style.width=3.7*u+'px'}
function at(e){const r=rect(wimg),x=(e.clientX-r.left)/u-52.79392/2,y=(r.top+r.height/2-e.clientY)/u,c=Math.round((x+25.66371)/3.66624),cx=-25.66371+c*3.66624,d=Math.min(1.8,Math.abs(x-cx));
  // apex of row r sits at (10-r)*pitch + sqrt2
  const row=Math.floor((10*1.45664+1.41421-(y+d))/1.45664);if(c<0||c>14||row<0||row>19)return null;return{k:CORNERS[+MAP[c][row]][0],x:r.left+(cx+52.79392/2)*u,y:r.top+r.height/2-((10-row)*1.45664+1.41421)*u}}
let hov='';function show(s){if(!s){lift.style.opacity=0;wall.style.cursor='default';hov='';return}wall.style.cursor='pointer';const r=rect(wall),id=s.k+s.x+s.y;if(id===hov)return;hov=id;lift.src=`assets/v-${s.k}.webp`;lift.style.transform=`translate(${s.x-r.left-1.85*u}px,${s.y-r.top-.045*u-9}px) scale(1.07)`;lift.style.opacity=1}
wall.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')show(at(e))});wall.addEventListener('pointerleave',()=>show(null));
wall.addEventListener('click',e=>{const s=at(e);if(s){show(s);ask('corner',s.k);if(matchMedia('(hover:none)').matches)setTimeout(()=>show(null),700)}});

/* ---------- controls ---------- */
CORNERS.forEach(([k,n])=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.title=n;b.setAttribute('aria-label',n+' corner');b.innerHTML=`<img src="assets/v-${k}.webp" alt="" width="296" height="208">`;b.onclick=()=>ask('corner',k);$('#corners').append(b)});
MATS.forEach(([n,c],i)=>{const b=document.createElement('button');b.type='button';b.title=n;b.setAttribute('aria-label',n+' mat');b.innerHTML=`<i style="background:${c}"></i>`;b.onclick=()=>ask('mat',i);$('#mats').append(b)});
CUTS.forEach(([k,n,d])=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.title=n;b.setAttribute('aria-label',n+' opening');b.innerHTML=`<svg viewBox="0 0 25 25"><path d="${d}"/></svg>`;b.onclick=()=>ask('cut',k);$('#cuts').append(b)});
const dr=$('#drawer');
for(const k in T){const b=document.createElement('button');b.type='button';b.className='thing '+k;b.dataset.k=k;b.title=T[k].n;b.setAttribute('aria-label','Frame the '+T[k].n.toLowerCase());const i=new Image;i.src=src(k);i.alt='';i.draggable=false;b.append(i);dr.append(b);
  let s=null,g=null;b.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&!st.busy&&k!==st.thing)s={x:e.clientX,y:e.clientY}});
  addEventListener('pointermove',e=>{if(!s)return;if(!g&&Math.hypot(e.clientX-s.x,e.clientY-s.y)>7){g=new Image;g.src=src(k);g.className='fly';g.style.width=b.offsetWidth+'px';b.style.opacity=0;document.body.append(g)}if(g)g.style.transform=`translate(${e.clientX-b.offsetWidth/2}px,${e.clientY-b.offsetWidth/T[k].a/2}px) rotate(${(+b.dataset.r||0)*.5}deg) scale(1.15)`});
  const end=e=>{if(!s)return;s=null;if(g){const f=rect(frame),inn=e.type==='pointerup'&&e.clientX>f.left&&e.clientX<f.right&&e.clientY>f.top&&e.clientY<f.bottom;g.remove();g=null;b.style.opacity='';b.dataset.drag=1;setTimeout(()=>delete b.dataset.drag,50);if(inn)ask('thing',k,{x:e.clientX,y:e.clientY})}};
  addEventListener('pointerup',end);addEventListener('pointercancel',end);
  b.onclick=()=>{if(!b.dataset.drag)ask('thing',k)}}
function lay(){const ph=innerWidth<=760;for(const k in T){const b=$(`.thing[data-k=${k}]`),d=T[k].d[ph?1:0];b.style.display=d?'':'none';if(!d)continue;if(d[0]==='d'){const w=ph?66:126;b.style.cssText=`--x:calc(100% - ${ph?38:84}px);--y:${ph?30:36}%;--w:${w}px;--r:${ph?3:4}deg`;b.dataset.r=4;continue}
  const s=ph?Math.min(1.25,innerWidth/390):Math.min(1.15,Math.max(.72,innerWidth/1440));const x=ph?d[0]:d[0]*.93;b.style.cssText=`--x:${x}%;--y:${d[1]}%;--w:${Math.round(d[2]*s)}px;--r:${d[3]}deg`;b.dataset.r=d[3]}}

/* ---------- mat cutter: several openings ---------- */
const PLANS=[['One oval',[['oval',230,60,340,500]]],['Triptych',[['rect',70,90,190,440],['rect',305,90,190,440],['rect',540,90,190,440]]],['Arch and four',[['arch',290,60,220,500],['rect',70,70,170,220],['rect',70,330,170,220],['rect',560,70,170,220],['rect',560,330,170,220]]],['Clock face',(()=>{const a=[['oval',300,205,200,210]];for(let i=0;i<12;i++){const t=i*Math.PI/6-Math.PI/2;a.push(['oval',400+Math.cos(t)*300-45,310+Math.sin(t)*236-45,90,90])}return a})()]];
const bs=$('#board'),board={i:2,run:0,ready:false};
function bdraw(open){bs.textContent='';const s=PLANS[board.i][1],c=MATS[st.mat][1];el('image',{href:'assets/parrots.webp',x:0,y:-190,width:800,height:1086,preserveAspectRatio:'xMidYMid slice','clip-path':'url(#bc)'},bs);const cp=el('clipPath',{id:'bc'},bs);el('rect',{width:800,height:620},cp);
  const g=el('g',{style:'filter:drop-shadow(5px 7px 6px rgba(20,10,10,.5))'},bs);el('path',{'fill-rule':'evenodd',fill:`color-mix(in srgb,${c} 86%,#fff)`,d:'M0 0H800V620H0Z'+s.map(q=>P(...q)).join('')},g);s.forEach(q=>bevel(g,...q,5));const e=el('g',{},bs);[['#fff','0,0 800,0 796,4 4,4'],['#fff','0,0 4,4 4,616 0,620'],['#b9b0a1','0,620 4,616 796,616 800,620'],['#cfc7b9','800,0 800,620 796,616 796,4']].forEach(([f,p])=>el('polygon',{points:p,fill:f},e));
  if(!open)return s.map(q=>[q,el('path',{d:P(q[0],q[1]-5.5,q[2]-5.5,q[3]+11,q[4]+11),fill:`color-mix(in srgb,${c} 86%,#fff)`},bs)])}
board.draw=()=>{board.run++;bdraw(true)};
async function cutPlan(i){board.i=i;const r=++board.run;$$('#plans button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));const L=bdraw(false),ms=Math.max(190,Math.min(1100,1900/L.length));await wait(160);
  for(const[q,p]of L){if(r!==board.run)return;const ln=await blade(bs,P(...q),ms);ln.remove();if(r!==board.run)return;drop(p);await wait(70)}}
PLANS.forEach(([n,s],i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',n);b.title=n;b.setAttribute('aria-pressed',i===2);b.innerHTML=`<svg viewBox="0 0 800 620"><path d="M8 8H792V612H8Z${s.map(q=>P(...q)).join('')}"/></svg>`;b.onclick=()=>cutPlan(i);$('#plans').append(b)});

/* ---------- gallery moments: one photo, four finishes ---------- */
const pc=$('#pc'),cx=pc.getContext('2d',{willReadFrequently:true}),room=$('#room'),print=$('#print');let photo=null;const done={};
function paint(k){if(!photo)return;const W=pc.width,H=pc.height;if(done[k]){cx.putImageData(done[k],0,0);return}
  cx.filter={painted:'saturate(1.25) contrast(1.06)',brilliant:'saturate(1.5) contrast(1.16) brightness(1.03)',modern:'saturate(1.12) contrast(1.22) brightness(1.02)',classic:'saturate(.96) sepia(.08)'}[k];
  cx.drawImage(photo,0,(H-W*886/1200)/2-10,W,W*886/1200+20);cx.filter='none';const im=cx.getImageData(0,0,W,H),d=im.data;let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
  if(k==='painted'){const lay=(n,len,wd,al)=>{cx.lineCap='round';for(let i=0;i<n;i++){const x=R()*W,y=R()*H,q=((y|0)*W+(x|0))*4,j=(R()-.5)*26,sky=y<H*.36,a=sky?R()*.5-.25:y>H*.45&&x<W*.5&&d[q+1]>d[q+2]?-1.35+R()*.6:R()*.34-.17,l=len*(.5+R());cx.strokeStyle=`rgba(${d[q]+j},${d[q+1]+j},${d[q+2]+j},${al})`;cx.lineWidth=wd*(.5+R());cx.beginPath();cx.moveTo(x-Math.cos(a)*l/2,y-Math.sin(a)*l/2);cx.quadraticCurveTo(x+Math.sin(a)*l*.12,y-Math.cos(a)*l*.12,x+Math.cos(a)*l/2,y+Math.sin(a)*l/2);cx.stroke()}};lay(5200,46,15,.85);lay(9000,26,7,.8);lay(9000,15,3.4,.75)}
  if(k==='classic'){const o=cx.getImageData(0,0,W,H),p=o.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=((x>>1)+(y>>1))%2?(x%4<2?9:-4):(y%4<2?7:-13),q=(y*W+x)*4;p[q]+=v;p[q+1]+=v;p[q+2]+=v}cx.putImageData(o,0,0)}
  if(k==='modern'){const o=cx.getImageData(0,0,W,H),p=o.data;for(let y=0;y<H;y++){const v=(R()-.5)*13;for(let x=0;x<W;x++){const q=(y*W+x)*4;p[q]+=v;p[q+1]+=v;p[q+2]+=v}}cx.putImageData(o,0,0)}
  done[k]=cx.getImageData(0,0,W,H)}
const tabs=$$('#mol button');function moment(b){tabs.forEach(t=>{const v=t===b;t.setAttribute('aria-selected',v);t.tabIndex=v?0:-1;t.parentNode.classList.toggle('on',v)});room.dataset.k=b.dataset.k;if(!calm)pc.animate([{opacity:.25},{opacity:1}],{duration:420});paint(b.dataset.k)}
tabs.forEach((b,i)=>{b.onclick=()=>moment(b);b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const t=tabs[(i+d+4)%4];t.focus();moment(t)}}});tabs[0].parentNode.classList.add('on');tabs.forEach((t,i)=>t.tabIndex=i?-1:0);
room.addEventListener('pointermove',e=>{const r=rect(room),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;print.style.setProperty('--ry',x*26+'deg');print.style.setProperty('--rx',-y*16+'deg');print.style.setProperty('--sx',x*40)});
room.addEventListener('pointerleave',()=>{['--ry','--rx','--sx'].forEach(p=>print.style.removeProperty(p))});

/* ---------- start ---------- */
function fit(){paper.dataset.h='';paper.style.removeProperty('--fs');geom();if(G.w<560){paper.style.height='auto';const need=paper.scrollHeight+22;paper.dataset.h=Math.min(need,G.h*.62);geom()}let fs=parseFloat(getComputedStyle(paper.firstElementChild).fontSize);while(paper.scrollHeight>paper.clientHeight+1&&fs>24)paper.style.setProperty('--fs',--fs+'px');sizeWall();sides();mat(false);place();lay()}
face(st.thing);fit();theme();speak();board.ready=true;board.draw();
(async()=>{if(calm||scrollY>200)return;st.busy=true;try{mat(true);obj.style.visibility='hidden';flip.hidden=true;const q=$('.thing.stamp');q.style.opacity=1;await Promise.race([Promise.all([objF.decode(),document.fonts.ready]).catch(()=>{}),wait(4000)]);fit();mat(true);await wait(450);await recut();place();const c=ctr(rect(q)),w=q.offsetWidth,t=ctr(rect(obj));q.style.opacity='';const i=await fly('stamp',{...c,w,h:w/T.stamp.a},{...t,w:obj.offsetWidth},-9,0,680);obj.style.visibility='';i.remove();glint()}finally{obj.style.visibility='';flip.hidden=false;st.busy=false;fit();run()}})();
new ResizeObserver(()=>{if(!st.busy)fit()}).observe(frame);document.fonts&&document.fonts.ready.then(()=>{if(!st.busy)fit()});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);if(e.target.id==='board')cutPlan(2);else{const i=new Image;i.onload=()=>{photo=i;paint(room.dataset.k)};i.src='assets/coast.webp'}}),{threshold:.25,rootMargin:'0px'});io.observe(bs);io.observe(room);
})();
