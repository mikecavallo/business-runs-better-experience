const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,mq=matchMedia('(max-width:900px)');
const head=$('.head'),menu=$('.menu'),shut=()=>{head.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'};
menu.onclick=()=>{const o=head.classList.toggle('open');menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu'};$('#nav').onclick=e=>{if(e.target.closest('a'))shut()};addEventListener('keydown',e=>{if(e.key==='Escape'&&head.classList.contains('open')){shut();menu.focus()}});
/* ---- the plate. One unit is one hole spacing; the picture is seen at 38 degrees */
const CY=.788,OX=.72,OY=1.1505,PX=2.1,PY=1.895,table=$('#table'),spin=$('#spindle'),jobs=$('#jobs'),hint=$('#hint');
const J=[['Aerodynamics','blank0','part0','an impeller'],['Marine','blank0','part1','a propeller'],['Biology','blank2','part2','a sample plate'],['Technology','blank2','part3','a heat sink']];
const HOME={d:[[0,0],[4,0],[2,3],[6,4]],m:[[0,0],[4,0],[0,3],[4,4]]};
const grid=()=>mq.matches?{C:7,R:6}:{C:9,R:7},S=()=>table.clientWidth/(mq.matches?8.27:11.27),addr=p=>String.fromCharCode(65+p.c)+(p.r+1);
const spot=document.createElement('div');spot.className='spot';$('#plate').parentElement.after(spot);
const P=J.map((j,i)=>{const e=document.createElement('div');e.className='pal';e.tabIndex=0;e.setAttribute('role','button');e.innerHTML=`<img class="done" src="assets/${j[2]}.webp" alt="" draggable="false"><img class="blank" src="assets/${j[1]}.webp" alt="" draggable="false"><span class="hit"></span>`;table.insertBefore(e,$('#chips'));const li=document.createElement('li');li.innerHTML=`<button><span>${j[0]}</span><b></b><i></i></button>`;jobs.append(li);return{i,e,li,c:0,r:0,x:0,y:0,cut:0}});
const place=(p,x,y)=>{p.x=x;p.y=y;const s=S();p.e.style.transform=`translate(${(OX+x+1.5-PX)*s}px,${(OY+(y+1)*CY-PY)*s}px)`};
const cut=(p,v)=>{p.cut=v;p.e.style.setProperty('--cut',v*100+'%')};
function label(p){p.li.querySelector('b').textContent=addr(p);p.li.querySelector('i').textContent=p.cut>=1?'Cut':p.cut>0?'Cutting':'Blank';p.e.setAttribute('aria-label',`${J[p.i][0]}, ${p.cut>=1?J[p.i][3]:'blank'} at ${addr(p)}. Arrow keys move it.`);p.e.style.zIndex=p.r+1}
const free=(p,c,r)=>P.every(q=>q===p||Math.abs(q.c-c)>=3||Math.abs(q.r-r)>=3);
/* over another part: the two change places */
const over=(p,x,y)=>P.find(q=>q!==p&&Math.abs(q.c-x)<1.5&&Math.abs(q.r-y)<1.1);
function nearest(p,x,y){const o=over(p,x,y);if(o)return{c:o.c,r:o.r,o};const g=grid();let b=null,m=1e9;for(let r=0;r<=g.R-2;r++)for(let c=0;c<=g.C-3;c++)if(free(p,c,r)){const d=(c-x)**2+(r-y)**2;if(d<m){m=d;b={c,r}}}return b||{c:p.c,r:p.r}}
const tw=(ms,f)=>new Promise(d=>{if(still){f(1);return d()}const t0=performance.now(),k=t=>{const x=Math.min(1,Math.max(0,(t-t0)/ms));f(x);x<1?requestAnimationFrame(k):d()};requestAnimationFrame(k)});
const ease=x=>1-(1-x)**3;
async function seat(p,c,r,ms=170){const x=p.x,y=p.y;p.c=c;p.r=r;label(p);await tw(ms,q=>place(p,x+(c-x)*ease(q),y+(r-y)*ease(q)))}
function show(p,c,r){const s=S();spot.style.transform=`translate(${(OX+c+.05)*s}px,${(OY+(r+.05)*CY)*s}px)`;spot.textContent=addr({c,r});spot.classList.add('on')}
let busy=false,touched=false,token=0;
function home(){const h=HOME[mq.matches?'m':'d'];P.forEach((p,i)=>{[p.c,p.r]=h[i];place(p,p.c,p.r);label(p)})}
P.forEach(p=>{const e=p.e;let d=null;
 e.onpointerdown=v=>{if(busy)stop();touched=true;d={x:v.clientX,y:v.clientY,px:p.x,py:p.y};e.setPointerCapture(v.pointerId);e.classList.add('up');e.style.zIndex=9;mark(p)};
 e.onpointermove=v=>{if(!d)return;const s=S(),g=grid(),x=Math.max(-.6,Math.min(g.C-2.4,d.px+(v.clientX-d.x)/s)),y=Math.max(-.6,Math.min(g.R-1.4,d.py+(v.clientY-d.y)/s/CY));place(p,x,y);const n=nearest(p,x,y);show(p,n.c,n.r);p.li.querySelector('b').textContent=addr(n)};
 const up=()=>{if(!d)return;d=null;e.classList.remove('up');spot.classList.remove('on');const n=nearest(p,p.x,p.y);if(n.o)seat(n.o,p.c,p.r,320);seat(p,n.c,n.r);hint.textContent=(n.o?`${J[p.i][0]} at ${addr(p)}, ${J[n.o.i][0]} at ${addr(n.o)}.`:`${J[p.i][0]} located at ${addr(p)}.`)+(p.cut<1?' Press Run the table to cut it.':'')};e.onpointerup=up;e.onpointercancel=up;
 e.onkeydown=v=>{const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[v.key];if(!m)return;v.preventDefault();if(busy)stop();touched=true;const g=grid();let c=p.c+m[0],r=p.r+m[1];while(c>=0&&r>=0&&c<=g.C-3&&r<=g.R-2&&!free(p,c,r)){c+=m[0];r+=m[1]}if(c>=0&&r>=0&&c<=g.C-3&&r<=g.R-2){seat(p,c,r);mark(p);hint.textContent=`${J[p.i][0]} located at ${addr(p)}.`}};
 e.onfocus=()=>mark(p);
 p.li.firstChild.onclick=async()=>{if(busy)stop();touched=true;mark(p);const g=grid(),o=[];for(let r=0;r<=g.R-2;r++)for(let c=0;c<=g.C-3;c++)if(free(p,c,r)&&(c!==p.c||r!==p.r)&&Math.abs(c-p.c)+Math.abs(r-p.r)>1)o.push([c,r]);if(!o.length)return;const n=o[Math.floor(Math.random()*o.length)];e.classList.add('up');show(p,...n);await seat(p,...n,420);e.classList.remove('up');spot.classList.remove('on');hint.textContent=`${J[p.i][0]} moved to ${addr(p)}. New address, no new setup.`}});
function mark(p){P.forEach(q=>q.li.classList.toggle('on',q===p))}
/* ---- spindle: x, y on the plate and height z above it */
let sp={x:5,y:2,z:16};
function tool(x,y,z){sp={x,y,z};const s=S();spin.style.transform=`translate(${(OX+x-1.15)*s}px,${(OY+y*CY-z*.6157-7.9075)*s}px)`}
const go=(x,y,z,ms)=>{const a={...sp};return tw(ms,q=>{const e=q<.5?2*q*q:1-(2-2*q)**2/2;tool(a.x+(x-a.x)*e,a.y+(y-a.y)*e,a.z+(z-a.z)*e)})};
/* chips */
const cv=$('#chips'),cx=cv.getContext('2d');let ch=[],chip=0;
function fling(n){const s=S(),b=cv.getBoundingClientRect(),t=table.getBoundingClientRect(),X=(OX+sp.x)*s+t.left-b.left,Y=(OY+sp.y*CY-sp.z*.6157)*s+t.top-b.top;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(1.5+Math.random()*5)*s/60;ch.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7-v*.7,a,w:Math.random()*.5-.25,l:(.05+Math.random()*.09)*s,t:1,c:Math.random()<.5?'#fdfefe':'#8b99a8',g:sp.y})}if(!chip){chip=1;requestAnimationFrame(fly)}}
function fly(){const r=Math.min(1.5,devicePixelRatio||1),w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}cx.setTransform(r,0,0,r,0,0);cx.clearRect(0,0,w,h);ch=ch.filter(c=>c.t>0);cx.lineWidth=2;for(const c of ch){c.x+=c.vx;c.y+=c.vy;c.vy+=S()*.0045;c.vx*=.985;c.a+=c.w;c.t-=.022;cx.globalAlpha=Math.min(1,c.t*2);cx.strokeStyle=c.c;cx.beginPath();cx.arc(c.x,c.y,c.l,c.a,c.a+2.6);cx.stroke()}cx.globalAlpha=1;if(ch.length)requestAnimationFrame(fly);else{chip=0;cx.clearRect(0,0,w,h)}}
const runB=$('#run');
function stop(){token++;busy=false;runB.textContent='Run the table';P.forEach(p=>{if(p.cut>0&&p.cut<1)cut(p,1);label(p)});const a={...sp};tw(450,q=>{if(!busy)tool(a.x,a.y,a.z+(16-a.z)*q*q)})}
async function run(){if(busy)return stop();const me=++token;busy=true;runB.textContent='Stop';if(P.every(p=>p.cut>=1))P.forEach(p=>{cut(p,0);label(p)});
 const todo=P.filter(p=>p.cut<1).sort((a,b)=>a.r-b.r||a.c-b.c);let first=true;
 for(const p of todo){const X=p.c+1.5,Y=p.r+1,H=1.02;mark(p);hint.textContent=`Cutting ${J[p.i][3]} at ${addr(p)}.`;if(first&&sp.z>8)tool(X,Y-.9,14);await go(X-.8,Y-.8,first?2.6:2.2,first?700:480);first=false;if(me!==token)return;await go(X-.8,Y-.75,H,180);if(me!==token)return;
  let k=0;const y0=p.r,n=5;p.li.querySelector('i').textContent='Cutting';
  await tw(1500,q=>{if(me!==token)return;const u=q*n,row=Math.floor(Math.min(n-.001,u)),f=u-row,dir=row%2?-1:1;tool(X+dir*(f*2-1)*.85,Y-.75+q*1.5,H-q*.25);const top=(PY-(1*CY)-H*.6157)/3.1164;/* cut line follows the tool tip */cut(p,Math.max(.02,Math.min(.98,((PY+(sp.y-Y)*CY-sp.z*.6157)/3.1164)+.02)));if(++k%2===0)fling(3)});if(me!==token)return;cut(p,1);label(p);await go(sp.x,sp.y,2.2,200);if(me!==token)return}
 busy=false;runB.textContent='Run it again';hint.textContent='Four parts, one setup. Move them anywhere and run it again.';const a={...sp};tw(800,q=>{if(!busy)tool(a.x,a.y,a.z+(16-a.z)*q*q)})}
runB.onclick=()=>{touched=true;run()};$('#fresh').onclick=()=>{touched=true;if(busy)stop();P.forEach(p=>{cut(p,0);label(p)});runB.textContent='Run the table';hint.textContent='Four new blanks. Drag them to any address, then run the table.'};
let mode=mq.matches;home();P.forEach(p=>{cut(p,still?1:0);label(p)});tool(5,2,16);
new ResizeObserver(()=>{if(mode!==mq.matches){mode=mq.matches;home()}$('.hero').style.setProperty('--ceil',table.offsetTop-50+'px');P.forEach(p=>place(p,p.x,p.y));tool(sp.x,sp.y,sp.z)}).observe(table);
addEventListener('load',()=>setTimeout(()=>{if(!touched&&!still)run()},900));
/* ---- will it fit */
const ff=$('#ff'),dims=$('#dims'),box=$('#box'),ans=$('#ans'),keep={b:[12,8,4],r:[6,14]};let kind='b';
function fields(){dims.innerHTML=(kind==='b'?['Length','Width','Height']:['Diameter','Length']).map((n,i)=>`<label>${n}, in<input inputmode="decimal" name="d${i}" value="${keep[kind][i]}"></label>`).join('')}
const iso=(x,y,z)=>[318+(x-20)*11.2+(y-10)*8.6,300-(x-20)*2.1+(y-10)*-5.4-(z-9)*11.2],pt=a=>a.map(v=>v.toFixed(1)).join(',');
function cube(x,y,z,l,w,h,cls){const q=(a,b,c)=>pt(iso(x+a*l,y+b*w,z+c*h)),F=[[q(0,0,1),q(1,0,1),q(1,1,1),q(0,1,1)],[q(0,0,0),q(1,0,0),q(1,0,1),q(0,0,1)],[q(1,0,0),q(1,1,0),q(1,1,1),q(1,0,1)]];return F.map((f,i)=>`<polygon points="${f.join(' ')}" ${cls?`fill="${cls[i]}" stroke="#fff" stroke-width="1.5"`:''}/>`).join('')}
function frame(){const l=(a,b)=>`<line x1="${iso(...a)[0]}" y1="${iso(...a)[1]}" x2="${iso(...b)[0]}" y2="${iso(...b)[1]}"/>`,c=[[0,0,0],[40,0,0],[40,20,0],[0,20,0]],t=c.map(p=>[p[0],p[1],25]);let grid='';for(let i=5;i<40;i+=5)grid+=l([i,0,0],[i,20,0]);for(let i=5;i<20;i+=5)grid+=l([0,i,0],[40,i,0]);
 return[`<polygon points="${c.map(p=>pt(iso(...p))).join(' ')}" fill="#d6dfe8"/><g stroke="#fff" stroke-width="1.5">${grid}</g><g stroke="#8496a8" stroke-width="2">${l(c[3],t[3])+l(c[3],c[2])+l(c[3],c[0])}</g>`,`<g stroke="#0b4c94" stroke-width="2.5" stroke-linecap="round">${l(c[0],c[1])+l(c[1],c[2])+c.map((p,i)=>i===3?'':l(p,t[i])).join('')+t.map((p,i)=>l(p,t[(i+1)%4])).join('')}</g><text x="${iso(20,0,0)[0]-20}" y="${iso(20,0,0)[1]+30}">40"</text><text x="${iso(40,10,0)[0]+12}" y="${iso(40,10,0)[1]+16}">20"</text><text x="${iso(0,0,12)[0]-40}" y="${iso(0,0,12)[1]}">25"</text>`]}
const [back,front]=frame();
function fit(){const v=keep[kind],ok=v.every(n=>n>0);let art='',msg='',good=false;if(!ok)msg='Type every size in inches.';
 else if(kind==='b'){let best=null;for(const o of[[0,1,2],[1,0,2],[0,2,1],[2,0,1],[1,2,0],[2,1,0]]){const[a,b,c]=o.map(i=>v[i]);if(a<=40&&b<=20&&c<=25){best=[a,b,c];break}}good=!!best;const[a,b,c]=best||v.map((n,i)=>Math.min(n,[60,34,34][i]));art=cube(20-a/2,10-b/2,0,a,b,c,good?['#6fa3d8','#0b4c94','#083a72']:['#e39b93','#b83226','#8d231a']);msg=good?`Yes. ${v.join(' x ')} in is inside the 40 x 20 x 25 in envelope.`:'That is bigger than the 40 x 20 x 25 in envelope. Call Tripp to talk it over.'}
 else{const[d,l]=v;good=d<=8.26&&l<=20;const r=Math.min(d,30)/2,L=Math.min(l,56),x0=20-L/2,z=12,ring=x=>[...Array(40)].map((_,i)=>pt(iso(x,10+r*Math.cos(i*Math.PI/20),z+r*Math.sin(i*Math.PI/20))));const c=good?['#0b4c94','#6fa3d8']:['#b83226','#e39b93'];let b='';for(let k=0;k<=30;k++)b+=`<polygon points="${ring(x0+L*k/30).join(' ')}" fill="${k===30?c[1]:c[0]}" ${k===30?'stroke="#fff" stroke-width="1.5"':''}/>`;art=b;msg=good?`Yes. ${d} in diameter x ${l} in is inside the 4th axis limit of 8.26 x 20 in.`:'That is past the 4th axis limit of 8.26 x 20 in. Call Tripp to talk it over.'}
 box.innerHTML=back+art+front;ans.textContent=msg;ans.classList.toggle('no',!good)}
ff.onsubmit=e=>e.preventDefault();ff.oninput=e=>{if(e.target.name==='s'){kind=e.target.value;fields()}else keep[kind][+e.target.name[1]]=parseFloat(e.target.value)||0;fit()};fields();fit();
$('#f').onsubmit=e=>{e.preventDefault();$('#msg').textContent='This is a design preview, so nothing was sent. Please call Aero Marine Biotech at 910-538-8636.'};
