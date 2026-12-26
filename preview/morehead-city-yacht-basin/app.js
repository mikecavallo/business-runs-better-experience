(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const burger=$('.burger'),nav=$('#nav'),menu=o=>{burger.setAttribute('aria-expanded',o);nav.classList.toggle('open',o)};
burger.onclick=()=>menu(burger.getAttribute('aria-expanded')!=='true');
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.top'))menu(false)});

/* ---- the International Code of Signals, drawn on a 60 x 50 flag ---- */
const Y='#f3c01d',R='#c9252b',B='#1d3f94',N='#16161a',Wh='#f7f4ea';
const WORD={A:'Alfa',B:'Bravo',C:'Charlie',D:'Delta',E:'Echo',F:'Foxtrot',G:'Golf',H:'Hotel',I:'India',J:'Juliett',K:'Kilo',L:'Lima',M:'Mike',N:'November',O:'Oscar',P:'Papa',Q:'Quebec',R:'Romeo',S:'Sierra',T:'Tango',U:'Uniform',V:'Victor',W:'Whiskey',X:'X-ray',Y:'Yankee',Z:'Zulu',0:'Zero',1:'One',2:'Two',3:'Three',4:'Four',5:'Five',6:'Six',7:'Seven',8:'Eight',9:'Nine'};
function design(x,k){const r=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},p=(c,...q)=>{x.fillStyle=c;x.beginPath();q.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()},disc=(c,q,m=30)=>{x.fillStyle=c;x.beginPath();x.arc(m,25,q,0,7);x.fill()},
  cols=(...c)=>c.forEach((v,i)=>r(v,i*60/c.length,0,60/c.length+.3,50)),bands=(...c)=>c.forEach((v,i)=>r(v,0,i*50/c.length,60,50/c.length+.3)),quad=(a,b,c,d)=>{r(a,0,0,30,25);r(b,30,0,30,25);r(c,0,25,30,25);r(d,30,25,30,25)},cross=(c,t,m=30)=>{r(c,m-t/2,0,t,50);r(c,0,25-t/2,60,t)},salt=(c,t)=>{x.strokeStyle=c;x.lineWidth=t;x.beginPath();x.moveTo(-6,-5);x.lineTo(66,55);x.moveTo(66,-5);x.lineTo(-6,55);x.stroke()};
  ({A(){cols(Wh,B)},B(){cols(R)},C(){bands(B,Wh,R,Wh,B)},D(){r(Y,0,0,60,50);r(B,0,12.5,60,25)},E(){bands(B,R)},F(){cols(Wh);p(R,[30,0],[60,25],[30,50],[0,25])},G(){cols(Y,B,Y,B,Y,B)},H(){cols(Wh,R)},I(){cols(Y);disc(N,12)},J(){bands(B,Wh,B)},K(){cols(Y,B)},L(){quad(Y,N,N,Y)},M(){cols(B);salt(Wh,10)},N(){for(let i=0;i<4;i++)for(let j=0;j<4;j++)r((i+j)%2?Wh:B,i*15,j*12.5,15.3,12.8)},O(){cols(R);p(Y,[0,0],[60,50],[0,50])},P(){cols(B);r(Wh,20,16.7,20,16.7)},Q(){cols(Y)},R(){cols(R);cross(Y,11)},S(){cols(Wh);r(B,20,16.7,20,16.7)},T(){cols(R,Wh,B)},U(){quad(R,Wh,Wh,R)},V(){cols(Wh);salt(R,10)},W(){cols(B);r(Wh,10,8.3,40,33.4);r(R,20,16.7,20,16.7)},X(){cols(Wh);cross(B,11)},Y(){cols(Y);for(let i=-1;i<6;i++)p(R,[i*22+11,0],[i*22+22,0],[i*22-28,50],[i*22-39,50])},Z(){p(N,[0,0],[30,25],[0,50]);p(Y,[0,0],[60,0],[30,25]);p(B,[60,0],[60,50],[30,25]);p(R,[0,50],[30,25],[60,50])},
  0(){cols(Y,R,Y)},1(){cols(Wh);disc(R,9,18)},2(){cols(B);disc(Wh,9,18)},3(){cols(R,Wh,B)},4(){cols(R);cross(Wh,10,18)},5(){cols(Y,B)},6(){bands(N,Wh)},7(){bands(Y,R)},8(){cols(Wh);cross(R,10,18)},9(){quad(Wh,N,R,Y)}})[k]()}
const FW=180,FH=150,made={};
function cloth(k){if(made[k])return made[k];const c=document.createElement('canvas');c.width=FW;c.height=FH;const x=c.getContext('2d');x.scale(3,3);
  x.beginPath();if(k==='A'||k==='B'){x.moveTo(0,0);x.lineTo(60,0);x.lineTo(45,25);x.lineTo(60,50);x.lineTo(0,50)}else if(/\d/.test(k)){x.moveTo(0,0);x.lineTo(60,13);x.lineTo(60,37);x.lineTo(0,50)}else x.rect(0,0,60,50);x.clip();design(x,k);
  /* linen weave, like the postcard */
  let s=k.charCodeAt(0)*97;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;x.setTransform(1,0,0,1,0,0);
  for(let i=0;i<FW;i+=2){x.fillStyle=rnd()>.5?`rgba(255,255,255,${rnd()*.13})`:`rgba(20,16,40,${rnd()*.15})`;x.fillRect(i,0,1+rnd()*1.4,FH)}for(let j=0;j<FH;j+=2){x.fillStyle=rnd()>.5?`rgba(255,255,255,${rnd()*.08})`:`rgba(20,16,40,${rnd()*.09})`;x.fillRect(0,j,FW,1)}
  x.fillStyle='rgba(250,246,232,.95)';x.fillRect(0,0,6,FH);x.fillStyle='rgba(20,20,40,.25)';x.fillRect(6,0,1.5,FH);
  return made[k]=c}

/* ---- the halyard ---- */
const hero=$('#hero'),cv=$('#line'),X=cv.getContext('2d'),h1=$('#h1'),card=$('#hoist'),inp=$('#boat'),spell=$('#spell');
let W=0,H=0,D=1,rows=[],flags=[],name='YACHT BASIN',gust=0,picked=-1,on=true,raf=0,top=0;
const clean=s=>s.toUpperCase().normalize('NFD').replace(/[^A-Z0-9 ]/g,'').replace(/ +/g,' ').slice(0,16);
function size(){D=Math.min(devicePixelRatio||1,innerWidth<=820?2:1.5);W=hero.clientWidth;const a=h1.offsetTop+h1.offsetHeight+(innerWidth<=820?0:8),b=card.offsetTop;top=a;H=Math.max(120,Math.min(b-a-8,innerWidth<=820?230:Math.max(220,hero.clientHeight*.36)));cv.style.top=a+'px';cv.style.width=W+'px';cv.style.height=H+'px';cv.width=W*D;cv.height=H*D;layout()}
const sag=(r,x)=>{const u=x/W;return r.y0+(r.y1-r.y0)*u+r.s*4*u*(1-u)};
function layout(){const words=name.trim().split(' ').filter(Boolean),small=W<=820,cap=small?9:18;let lines=[''];
  words.forEach(w=>{let l=lines[lines.length-1];if(l&&(l+' '+w).length>cap){lines.push(w)}else lines[lines.length-1]=l?l+' '+w:w});
  lines=lines.flatMap(l=>l.length>cap+2?[l.slice(0,Math.ceil(l.length/2)),l.slice(Math.ceil(l.length/2))]:[l]).slice(0,3);
  const n=lines.length,longest=Math.max(...lines.map(l=>l.length),small?5:8),m=small?16:W*.036;let fw=Math.min((W-2*m)/longest*.9,small?74:112,(H/n-(small?18:34))/.8333*.95);const gap=fw*.11,fh=fw*.8333;
  const old=flags;flags=[];rows=lines.map((l,i)=>({y0:8+i*(fh+(small?20:26)),y1:(small?4:-6)+8+i*(fh+(small?20:26)),s:small?10:26}));
  lines.forEach((l,i)=>{const total=l.length*(fw+gap)-gap;let x=small||n>1?m:m;if(!small&&total<W*.55)x=m;[...l].forEach(ch=>{if(ch!==' '){const o=old[flags.length];flags.push({k:ch,r:i,x,w:fw,h:fh,up:o&&o.k===ch?o.up:0,d:o&&o.k===ch?0:flags.length,ph:flags.length*.9})}x+=fw+gap})});
  cv.setAttribute('aria-label','Signal flags spelling '+(name||'nothing yet'));kick()}
function hang(x,f,y,t,wind){const c=cloth(f.k),n=Math.round(f.w/3.2),sw=FW/n,dw=f.w/n,slope=(rows[f.r].y1-rows[f.r].y0)/W+rows[f.r].s*4*(1-2*(f.x+f.w/2)/W)/W;
  const e=f.up,open=e<=0?0:1+Math.pow(2,-9*e)*Math.sin((e*9-.75)*2.094)*-1;const hh=f.h*Math.max(0,open);
  for(let i=0;i<n;i++){const u=(i+.5)/n,a=t*3.1+f.ph-u*5.2,amp=(1.4+wind*4.2)*u*(f.w/90),dy=Math.sin(a)*amp+slope*u*f.w,sh=Math.cos(a)*(.10+wind*.12)*Math.min(1,u*2);
    x.drawImage(c,i*sw,0,sw,FH,f.x+i*dw,y+dy,dw+.7,hh);if(!/[AB0-9]/.test(f.k)){x.fillStyle=sh>0?`rgba(255,255,255,${sh})`:`rgba(12,14,40,${-sh*1.5})`;x.fillRect(f.x+i*dw,y+dy,dw+.7,hh)}}}
let T0=performance.now(),lt=T0;
function draw(t){raf=0;const dt=Math.min(50,t-lt);lt=t;const s=calm?.6:(t-T0)/1000;gust*=Math.pow(.985,dt/16.7);const wind=calm?.15:.32+.2*Math.sin(s*.6)+gust;
  X.setTransform(D,0,0,D,0,0);X.clearRect(0,0,W,H);
  rows.forEach(r=>{for(const[c,w,o]of[['rgba(16,20,40,.35)',2.4,2.5],['#f4eedd',2.2,0]]){X.strokeStyle=c;X.lineWidth=w;X.beginPath();for(let x=-10;x<=W+10;x+=20)X.lineTo(x,sag(r,x)+o);X.stroke()}});
  let busy=false;flags.forEach((f,i)=>{if(f.up<1){if(f.d>0)f.d-=dt/55;else f.up=Math.min(1,f.up+dt/760);busy=true;if(calm){f.up=1}}const y=sag(rows[f.r],f.x)+1;hang(X,f,y,s,wind);if(i===picked){X.strokeStyle='#10213d';X.lineWidth=3;X.strokeRect(f.x-4,y-3,f.w+8,f.h+10)}});
  if(on&&!document.hidden&&(!calm||busy))raf=requestAnimationFrame(draw)}
function kick(){if(!raf&&on){lt=performance.now();raf=requestAnimationFrame(draw)}}
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)kick()}).observe(hero);document.addEventListener('visibilitychange',kick);
const say=()=>{const n=clean(inp.value);spell.textContent=n.trim()?[...n.trim()].filter(c=>c!==' ').map(c=>WORD[c]).join(', ')+'.':'We’ll fly it over the basin in signal flags.'};
const form=$('#form');let own=true;
function fly(){const n=clean(inp.value);name=n.trim()?n:'YACHT BASIN';picked=-1;gust=Math.min(1.1,gust+.12);layout();say();if(own){form.b.value=n.trim()?n.trim():''}mini()}
inp.addEventListener('input',fly);
card.addEventListener('submit',e=>{e.preventDefault();flags.forEach((f,i)=>{f.up=0;f.d=i});gust=1;kick();if(!clean(inp.value).trim())inp.focus();else if(innerWidth<=820)inp.blur()});
let mx=0;hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){gust=Math.min(1.1,gust+Math.abs(e.clientX-mx)/2600);mx=e.clientX}});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;const i=flags.findIndex(f=>x>=f.x-3&&x<=f.x+f.w+3&&y>=sag(rows[f.r],f.x)-4&&y<=sag(rows[f.r],f.x)+f.h+12);picked=i;if(i>=0){const k=flags[i].k;spell.textContent=/\d/.test(k)?`That pennant is ${k}, “${WORD[k]}”.`:`That flag is ${k}, “${WORD[k]}”.`;gust=Math.min(1,gust+.4)}else say();kick()});

/* the same flags on the back of the card */
const mc=$('#mini'),M=mc.getContext('2d');
function mini(){const s=clean(form.b.value).trim()||'YACHT BASIN',w=mc.clientWidth||300,h=70;mc.width=w*2;mc.height=h*2;M.setTransform(2,0,0,2,0,0);const n=s.length,fw=Math.min(54,w/n*.9),g=fw*.11,yy=x=>8+16*(x/w)*(1-x/w)*1.6;
  M.strokeStyle='#10213d';M.lineWidth=1.5;M.beginPath();for(let x=0;x<=w;x+=12)M.lineTo(x,yy(x));M.stroke();[...s].forEach((c,i)=>{if(c!==' ')M.drawImage(cloth(c),i*(fw+g),yy(i*(fw+g)),fw,fw*.8333)});mc.setAttribute('aria-label','Signal flags spelling '+s)}
form.b.maxLength=16;form.b.addEventListener('input',()=>{own=false;mini()});
let rz,lw=innerWidth;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(innerWidth!==lw||innerWidth>820){lw=innerWidth;size()}mini()},120)});
size();mini();if(document.fonts)document.fonts.ready.then(()=>{size();mini()});

/* ---- slips: length list and dock plan ---- */
const S=[[125,'24’','The 125-foot slips aren’t marked on the plan. The dockmaster can point them out.',null],[65,'24’','65-foot slips lie along B-dock, the same dock as the fuel.','B'],[60,'23’','60-foot slips are on C-dock, on the right-hand side of the plan.','CE'],[55,'22’','55-foot slips are on C-dock, on the left-hand side of the plan.','CW'],[50,'20’','50-foot slips run along D-dock.','D'],[45,'18.5’','45-foot slips are on S-dock, along the shore.','S']];
const svg=$('#plan'),q=[];const L=(a,b,c,d,k)=>q.push(`<line class="${k}" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`);
const lerp=(a,b,t)=>a+(b-a)*t;
/* docks run x0,y0 (shore) to x1,y1 (head); side is where the slips lie */
const docks={D:{a:[172,290],b:[62,590],n:6,len:92,side:1},CW:{a:[424,205],b:[386,628],n:8,len:96,side:-1},CE:{a:[430,205],b:[392,628],n:8,len:100,side:1},B:{a:[686,200],b:[786,645],n:8,len:112,side:-1}};
let boats='';const boat=(x,y,l,s,k)=>{const w=l*.27,d=s;return`<path class="b" data-z="${k}" d="M${x} ${y-w/2}h${d*l*.62}q${d*l*.26} ${w*.06} ${d*l*.38} ${w/2}q${-d*l*.12} ${w*.44} ${-d*l*.38} ${w/2}h${-d*l*.62}z"/>`};
for(const k in docks){const d=docks[k],o=d.side*d.len;q.push(`<path class="z" data-z="${k}" d="M${d.a[0]} ${d.a[1]}L${d.a[0]+o} ${d.a[1]}L${d.b[0]+o} ${d.b[1]-8}L${d.b[0]} ${d.b[1]-8}z"/>`)}
q.push('<path class="z" data-z="S" d="M466 130L650 92L662 142L478 180z"/>');
for(const k in docks){const d=docks[k];for(let i=1;i<=d.n;i++){const t=i/(d.n+.4),x=lerp(d.a[0],d.b[0],t),y=lerp(d.a[1],d.b[1],t);L(x,y,x+d.side*d.len*.62,y,'f');if(i<d.n&&i%2){const u=(i+.5)/(d.n+.4);boats+=boat(lerp(d.a[0],d.b[0],u)+d.side*10,lerp(d.a[1],d.b[1],u),d.len*.86,d.side,k)}}L(d.a[0]+d.side*d.len,d.a[1],d.b[0]+d.side*d.len,d.b[1]-8,'s')}
for(let i=0;i<=6;i++){const x=lerp(466,650,i/6),y=lerp(130,92,i/6);L(x,y,x+8,y+36,'f');if(i%2===0&&i<6)boats+=`<g transform="translate(${x+22} ${y+2}) rotate(78)">${boat(0,0,44,1,'S')}</g>`}
L(30,290,160,238,'d');L(160,238,450,170,'d');L(450,170,455,132,'d');L(455,132,806,66,'d');L(160,238,172,290,'d');L(172,290,62,590,'d');L(52,598,150,590,'d');L(418,178,427,205,'d');L(427,205,389,632,'d');L(290,638,492,638,'d');L(660,96,704,136,'d');L(704,136,686,200,'d');L(686,200,786,645,'d');L(672,655,800,655,'d');L(806,66,948,184,'d');for(let i=1;i<6;i++){const x=lerp(806,948,i/6),y=lerp(66,184,i/6);L(x,y,x-34,y+16,'f')}
svg.innerHTML=q.join('')+boats+'<text x="62" y="640">D-dock</text><text x="352" y="682">C-dock</text><text x="700" y="694">B-dock</text><text x="520" y="82">S-dock</text><text x="956" y="236" text-anchor="end">A-dock</text><text transform="translate(772 330) rotate(77)">Side tie and fuel dock</text>';
const box=$('#sizes'),bt=S.map(([l,w],i)=>{const b=document.createElement('button');b.setAttribute('role','radio');b.style.setProperty('--w',l/125*100+'%');b.innerHTML=`<b>${l}’</b><span>${w} wide</span>`;b.setAttribute('aria-label',`${l} foot slips, ${w.replace('’','')} feet wide`);box.append(b);return b});
let cur=0;const set=i=>{cur=i;bt.forEach((b,j)=>{b.setAttribute('aria-checked',j===i);b.tabIndex=j===i?0:-1});$$('.z,.b',svg).forEach(z=>z.classList.toggle('on',z.dataset.z===S[i][3]));$$('.b.on',svg).forEach((z,j)=>z.style.transitionDelay=j*60+'ms');$('#where').textContent=S[i][2];$('#ask').textContent=`Ask about a ${S[i][0]}-foot slip`};
bt.forEach((b,i)=>{b.onclick=()=>set(i);b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const j=(i+d+S.length)%S.length;set(j);bt[j].focus()}});set(1);
$('#ask').addEventListener('click',()=>{form.m.value=`I’d like to know more about a ${S[cur][0]}-foot slip.`;setTimeout(()=>form.n.focus({preventScroll:true}),calm?0:700)});
form.addEventListener('submit',e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Morehead City Yacht Basin at 252-726-6862.'});
})();
