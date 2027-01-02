(()=>{
const $=i=>document.getElementById(i),hero=document.querySelector('.hero'),stage=$('stage'),scene=$('scene'),cv=$('roof'),g=cv.getContext('2d'),vid=$('creek'),labels=$('labels'),rail=[...document.querySelectorAll('.rail button')];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,N=8,NL=21,NT=15,REST=4,W=364,H=447;
const SIZE={d:[1920,1200],m:[1140,1400]},mod=(a,n)=>((a%n)+n)%n,wait=ms=>new Promise(r=>setTimeout(r,ms));
let set,G,F={},S={turn:0,lift:REST,open:false,cur:0},run=0;
/* plane (364 x 447) to the four projected corners of a roof panel */
function plane(q,up){const s=[[158.3,up?H:0],[205.7,up?H:0],[W,up?0:H],[0,up?0:H]],A=[],B=[];
 for(let i=0;i<4;i++){const[x,y]=s[i],[u,v]=q[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);B.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);B.push(v)}
 for(let c=0;c<8;c++){let p=c;for(let r=c+1;r<8;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];[B[c],B[p]]=[B[p],B[c]];for(let r=0;r<8;r++)if(r!=c){const k=A[r][c]/A[c][c];if(k)for(let j=c;j<8;j++)A[r][j]-=k*A[c][j],B[r]-=0;if(k)B[r]-=k*B[c]}}
 const h=B.map((b,i)=>b/A[i][i]);return`matrix3d(${h[0]},${h[3]},0,${h[6]},${h[1]},${h[4]},0,${h[7]},0,0,1,0,${h[2]},${h[5]},0,1)`}
const area=q=>{let a=0;for(let i=0;i<4;i++){const[x,y]=q[i],[u,v]=q[(i+1)%4];a+=x*v-u*y}return a/2};
/* every word is set to fill the roof panel at its own height, the way a sign painter would */
const ruler=document.createElement('canvas').getContext('2d');
function rows(words,board,line){ruler.font='100px Ultra';let out='',y=board?30:H-92;const ws=words.map(w=>w.toUpperCase()),half=v=>board?182-(v/H)*158:24+(v/H)*158;
 const fit=(w,size,v)=>{const m=ruler.measureText(w).width/100;return Math.min(size,(half(v)*2-(board?30:34))/m)};
 if(board){ws.forEach((w,i)=>{let s=fit(w,ws.length>1?64:82,y+62);y+=s*.74+(i?16:8);out+=`<text x="182" y="${y}" font-size="${s}" text-anchor="middle">${w}</text>`});
  y+=22;const hw=half(y)-26;out+=`<path d="M${182-hw} ${y}h${hw*2}l-5 7h${-hw*2+10}z"/>`;const s=fit(line.toUpperCase(),34,y+50);y+=s+22;out+=`<text x="182" y="${y}" font-size="${s}" text-anchor="middle">${line.replace('&','&amp;').toUpperCase()}</text>`}
 else ws.slice().reverse().forEach((w,i)=>{const s=fit(w,ws.length>1?50:62,y-44);out+=`<text x="182" y="${y}" font-size="${s}" text-anchor="middle">${w}</text>`;y-=s*.74+17});
 return out}
const btn=MENU.map((m,i)=>{const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.onclick=()=>{if(!moved)go(i)};labels.append(b);return b});
const board=document.createElementNS('http://www.w3.org/2000/svg','svg');board.id='board';board.setAttribute('viewBox',`0 0 ${W} ${H}`);board.setAttribute('aria-hidden','true');labels.append(board);
function paint(){btn.forEach((b,i)=>b.innerHTML=`<svg viewBox="0 0 ${W} ${H}">${rows(MENU[i].rows,false)}</svg>`);boardText()}
let boardOf=-1;function boardText(){boardOf=S.cur;board.innerHTML=rows(MENU[S.cur].rows,true,MENU[S.cur].line)}
/* draw the roof at a given turn (in panels) and lift (in frames) */
function frame(){let fl=Math.floor(S.turn+1e-6),f=Math.round((S.turn-fl)*NT);if(f>=NT){f=0;fl++}
 const k=f?'t'+String(f).padStart(2,'0'):'l'+String(Math.round(S.lift)).padStart(2,'0'),im=F[k],q=G.geo[k];
 if(im||k=='l04'){g.clearRect(0,0,cv.width,cv.height);if(im)g.drawImage(im,0,0,cv.width,cv.height)}
 btn.forEach((b,s)=>{const c=q[mod(s+fl,N)],o=Math.max(0,Math.min(1,(area(c)-G.min)/G.min));b.style.visibility=o>0?'visible':'hidden';if(o>0){b.firstChild.style.opacity=o*.94;b.style.transform=plane(c)}});
 const show=!f&&S.lift>14;board.style.visibility=show?'visible':'hidden';if(show){if(boardOf!=S.cur)boardText();board.style.transform=plane(q[0],true);board.style.opacity=Math.min(1,(S.lift-14)/4)*.93}}
const ease=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,out=x=>1-(1-x)**3;
function tween(key,to,ms,fn){const from=S[key],id=run;if(still||from==to){S[key]=to;frame();return Promise.resolve(id==run)}
 return new Promise(r=>{let t0;const st=t=>{if(id!=run)return r(false);t0??=t;const p=Math.min(1,(t-t0)/ms);S[key]=from+(to-from)*fn(p);frame();p<1?requestAnimationFrame(st):r(true)};requestAnimationFrame(st)})}
function fill(i){$('ct').textContent=MENU[i].h;const b=$('cb');b.innerHTML=document.querySelector(`#${MENU[i].id} .its`).innerHTML;b.scrollTop=0}
async function go(i,quiet){i=mod(i,N);run++;const same=i==mod(-Math.round(S.turn),N)&&Math.abs(S.turn-Math.round(S.turn))<.01;S.cur=i;S.open=true;hero.classList.add('open');lay();rail.forEach((b,k)=>b.setAttribute('aria-pressed',k==i));fill(i);
 if(innerWidth<760&&!quiet){const y=stage.getBoundingClientRect().top+scrollY;if(scrollY<y-20||scrollY>y+120)scrollTo({top:y,behavior:still?'auto':'smooth'})}
 await ready;const id=run;if(!same){if(S.lift>0&&!await tween('lift',0,90+S.lift*16,ease))return;let d=mod(-i-S.turn,N);if(d>N/2)d-=N;if(!await tween('turn',S.turn+d,420+Math.abs(d)*300,ease))return;S.turn=mod(Math.round(S.turn),N)}
 if(id==run)await tween('lift',NL-1,900,out)}
async function shut(){run++;S.open=false;hero.classList.remove('open');lay();rail.forEach(b=>b.setAttribute('aria-pressed',false));await tween('lift',REST,600,ease)}
rail.forEach((b,i)=>{b.setAttribute('aria-pressed',false);b.onclick=()=>go(i)});$('prev').onclick=()=>go(S.cur-1);$('next').onclick=()=>go(S.cur+1);$('shut').onclick=()=>{shut();rail[S.cur].focus({preventScroll:true})};
addEventListener('keydown',e=>{if(!S.open||e.target.closest('#cb')&&/Arrow(Up|Down)/.test(e.key))return;if(e.key=='Escape')$('shut').click();else if(hero.contains(e.target)&&e.key=='ArrowRight')go(S.cur+1);else if(hero.contains(e.target)&&e.key=='ArrowLeft')go(S.cur-1)});
/* pull the roof round by hand */
let dx0=null,moved=false,t0=0;stage.addEventListener('pointerdown',e=>{dx0=e.clientX;moved=false;t0=S.turn});
addEventListener('pointermove',e=>{if(dx0==null)return;const d=e.clientX-dx0;if(!moved&&Math.abs(d)>12){moved=true;run++;t0=S.turn}if(moved){if(S.lift>0)S.lift=Math.max(0,S.lift-3);if(S.lift==0)S.turn=t0+d/(stage.clientWidth*.2);frame()}});
const drop=e=>{if(dx0==null)return;dx0=null;if(moved){go(-Math.round(S.turn),true);setTimeout(()=>moved=false,30)}};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
function lay(){const s=innerWidth<760?'m':'d';if(s!=set)load(s);const[w,h]=SIZE[s],b=stage.getBoundingClientRect();let z,x,y;
 if(s=='m'){z=Math.max(b.width/w,Math.min(b.width/900,b.height/1225),b.height/h);x=(b.width-w*z)*.5;const lo=b.height-h*z,say=document.querySelector('.say').offsetHeight;y=S.open?14-G.top*z:say+6-G.cup*z;y=Math.min(0,Math.max(lo,y))}
 else{z=Math.max(b.width/w,b.height/h);x=Math.min(0,Math.max(b.width-w*z,b.width*.66-1135*z));y=(b.height-h*z)*.3}
 scene.style.transform=`translate(${x}px,${y}px) scale(${z})`}
let ready;const pic=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>r(i));i.onerror=j;i.src=u});
function load(s){set=s;G=ROOF[s];F={};run++;const[x,y,w,h]=G.crop,c=F;cv.width=w;cv.height=h;cv.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;S.turn=mod(-S.cur,N);S.lift=S.open?NL-1:REST;frame();
 const v=G.water;vid.classList.remove('on');vid.style.cssText=`left:0;top:${v[1]}px;width:${v[2]}px;height:${v[3]}px`;
 if(!still){vid.src=`assets/creek-${s}.mp4`;vid.oncanplay=()=>{vid.classList.add('on')};vid.play().catch(()=>{})}
 const names=[...Array(NL).keys()].map(i=>'l'+String(i).padStart(2,'0')).concat([...Array(NT-1).keys()].map(i=>'t'+String(i+1).padStart(2,'0')));
 ready=Promise.all(names.filter(n=>n!='l04').map(n=>pic(`assets/${s}/${n}.webp`).then(i=>c[n]=i).catch(()=>{}))).then(async()=>{if(c!=F)return;if(S.open||still){frame();return}const id=++run;S.lift=0;frame();await wait(350);if(id==run)await tween('lift',REST,1100,out);window.__ready=1})}
new IntersectionObserver(e=>{if(still||!vid.src)return;e[0].isIntersecting?vid.play().catch(()=>{}):vid.pause()}).observe(stage);
fill(0);paint();lay();addEventListener('resize',lay);document.fonts.load('40px Ultra').then(()=>{paint();frame()});window.__gz=S;
/* the creek beside the menu: one looping tile per stretch, only what is on screen runs */
const menu=$('menu'),flow=$('flow');let vs=[];const see=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src){v.src='assets/stream.mp4';v.oncanplay=()=>v.classList.add('on')}v.play().catch(()=>{})}else v.pause()}),{rootMargin:'200px 0px'});
function tiles(){if(still)return;const t=parseFloat(getComputedStyle(menu).backgroundSize)||0,w=innerWidth<760?innerWidth:innerWidth<1220?1180:Math.max(innerWidth,1500),h=innerWidth<760?w*2.16346:w*.75,n=Math.ceil(menu.clientHeight/h);while(vs.length<n){const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.tabIndex=-1;flow.append(v);vs.push(v);see.observe(v)}while(vs.length>n){const v=vs.pop();see.unobserve(v);v.remove()}vs.forEach((v,i)=>v.style.top=i*h+'px')}
new ResizeObserver(tiles).observe(menu);
// quick taps: the newest jump always wins, and is finished if a glide is cut short
let chk=0;const hop=(i,n=0)=>{clearTimeout(chk);const s=$(links[i].hash.slice(1));s.scrollIntoView({behavior:still||n>1?'auto':'smooth'});let y=-1;const look=()=>{if(scrollY!=y){y=scrollY;chk=setTimeout(look,140);return}const d=s.getBoundingClientRect().top-parseFloat(getComputedStyle(s).scrollMarginTop);if(Math.abs(d)>4&&n<2&&scrollY+innerHeight<document.documentElement.scrollHeight-4)hop(i,n+1)};chk=setTimeout(look,140)};
['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,()=>clearTimeout(chk),{passive:true}));
const links=[...document.querySelectorAll('.stones a')],bar=document.querySelector('.stones>div');let at=-1,want=-1;const topOf=i=>$(links[i].hash.slice(1)).getBoundingClientRect().top;links.forEach((a,i)=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();want=i;history.replaceState(null,'',a.hash);hop(i);requestAnimationFrame(mark)}));
const mark=()=>{let k=0;links.forEach((a,i)=>{if($(a.hash.slice(1)).getBoundingClientRect().top<innerHeight*.42)k=i});if(want>=0&&(Math.abs(topOf(want)-topOf(k))<9||Math.abs(topOf(want)-(innerWidth<760?72:28))<12))k=want;if(k==at)return;at=k;links.forEach((a,i)=>{a.classList.toggle('at',i==k);i==k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});if(bar.scrollWidth>bar.clientWidth)bar.scrollTo({left:links[k].offsetLeft-bar.clientWidth/2+links[k].offsetWidth/2,behavior:still?'auto':'smooth'})};
addEventListener('scroll',mark,{passive:true});mark();
})();
