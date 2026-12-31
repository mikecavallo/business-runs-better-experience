(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const L=[[1972,'De Rosset House','structural stabilization','23 South Second Street, Wilmington'],[1975,'Thalian Hall','interior renovation','310 Chestnut Street, Wilmington'],[1986,'New Hanover County Courthouse','renovation','316 Princess Street, Wilmington'],[1989,'The Bellamy Mansion','interior renovation','503 Market Street, Wilmington'],[1998,'Modern Baking Company','interior renovation','805 North 4th Street, Wilmington'],[1998,'Goldberg Anderson Cottage','renovation','520 South Lumina Avenue, Wrightsville Beach'],[1999,'Murchison House','renovation','305 South Third Street, Wilmington'],[2004,'Jewett-Shepard House','renovation','317 South 2nd Street, Wilmington'],[2004,'Suzanne N. Ruffin','renovation','408 South 2nd Street, Wilmington'],[2005,'The Bellamy Mansion','front steps','503 Market Street, Wilmington'],[2005,'Runge-Fales House','renovation','311 South 5th Street, Wilmington'],[2008,'Tileston School','window restoration','412 Ann Street, Wilmington'],[2009,'Henry Clay Bear House','exterior renovation','614 Market Street, Wilmington'],[2010,'Formyduval Residence','renovation','1514 Hallsboro Road South, Hallsboro']];
const W=1680,H=825,CW=240,SP=495,F=26,NF=9,cv=$('#wall'),x=cv.getContext('2d'),wins=$('#windows'),belt=$('#belt'),say=$('#say'),all=$('#all'),street=$('#street');
const fr=[];let ready=0;const load=i=>new Promise(r=>{const m=new Image;m.onload=()=>{fr[i]=m;r()};m.onerror=()=>r();m.src='assets/f'+i+'.webp'});
// base holds finished windows; mk is one window cell with soft edges
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},base=mkc(W,H),bx=base.getContext('2d'),tmp=mkc(CW+2*F,SP+2*F),tx=tmp.getContext('2d');
const box=i=>{const c=i%7,r=i/7|0;return{X:c*CW-F,Y:r?SP-F:-F,w:CW+2*F,h:(r?H-SP:SP)+2*F}},masks=[0,1].map(r=>{const h=(r?H-SP:SP)+2*F,m=mkc(CW+2*F,h),g=m.getContext('2d');g.fillStyle='#000';g.filter='blur(9px)';g.fillRect(12,12,CW+2*F-24,h-24);return m});
function cell(ctx,i,t){const b=box(i),k=Math.min(NF-1,t*(NF-1)),a=k|0,f=k-a;tx.globalCompositeOperation='source-over';tx.globalAlpha=1;tx.clearRect(0,0,tmp.width,tmp.height);
 const d=n=>{if(fr[n])tx.drawImage(fr[n],b.X,b.Y,b.w,b.h,0,0,b.w,b.h)};d(a);if(f>.02&&a<NF-1){tx.globalAlpha=f;d(a+1);tx.globalAlpha=1}
 tx.globalCompositeOperation='destination-in';tx.drawImage(masks[i/7|0],0,0);ctx.drawImage(tmp,0,0,b.w,b.h,b.X,b.Y,b.w,b.h)}
const st=L.map(()=>0),live=new Map;let raf=0,count=0;
function draw(){x.globalAlpha=1;x.drawImage(base,0,0);for(const[i,t]of live)cell(x,i,t.v)}
function tick(now){for(const[i,o]of live){const p=(now-o.t0)/o.d;if(p<0)continue;o.v=p>=1?1:p<.5?2*p*p:1-2*(1-p)*(1-p);if(p>=1){cell(bx,i,1);live.delete(i)}}draw();raf=live.size?requestAnimationFrame(tick):0}
function name(i){const[y,n,w,a]=L[i];belt.classList.add('off');setTimeout(()=>{belt.innerHTML=`<b>${y}</b> ${n}, ${w}. ${a}`;belt.classList.remove('off')},still?0:170);say.innerHTML=`<b>${y}: ${n}</b><br>${w[0].toUpperCase()+w.slice(1)}. ${a}`}
function done(){if(count==14){all.textContent='Start over';all.dataset.r=1}}
function open(i,quiet,delay=0){if(!st[i]){st[i]=1;count++;btn[i].classList.add('done');live.set(i,{t0:performance.now()+delay,d:still?1:1250,v:0});if(!raf)raf=requestAnimationFrame(tick);done()}if(!quiet)name(i)}
const btn=L.map((l,i)=>{const b=document.createElement('button');b.style.left=i%7*100/7+'%';b.style.top=i<7?'22%':'66%';b.setAttribute('aria-label',`${l[0]}, ${l[1]}, ${l[2]}, ${l[3]}`);b.onclick=()=>{clearTimeout(auto);open(i)};wins.append(b);return b});
function show(i){const w=street.scrollWidth;if(w>street.clientWidth+4)street.scrollTo({left:(i%7+.5)*w/7-street.clientWidth/2,behavior:still?'auto':'smooth'})}
all.onclick=()=>{clearTimeout(auto);if(all.dataset.r){delete all.dataset.r;all.textContent='Restore them all';st.fill(0);count=0;live.clear();btn.forEach(b=>b.classList.remove('done'));bx.drawImage(fr[0],0,0);draw();belt.innerHTML='';say.innerHTML='<b>Tap a window.</b> Each one is a building from our list of historic projects.';return}
 let k=0;L.forEach((_,i)=>{if(!st[i])open(i,1,(k++)*(still?0:130))});if(street.scrollWidth>street.clientWidth+4&&!still){street.scrollTo({left:0});street.scrollTo({left:street.scrollWidth,behavior:'smooth'})}
 belt.innerHTML='Fourteen projects, 1972 to 2010.';say.innerHTML='<b>Fourteen projects, 1972 to 2010.</b> Is your building next? <a href="#contact">Tell us about it</a>'};
let auto=0;
load(0).then(()=>{bx.drawImage(fr[0],0,0);draw();return Promise.all([1,2,3,4,5,6,7,8].map(load))}).then(()=>{window.__r=1;const small=street.scrollWidth>street.clientWidth+4;auto=setTimeout(()=>{if(count)return;open(1);if(small)show(1);auto=setTimeout(()=>{if(count<2){open(6);if(small&&scrollY<200)show(6)}},small?3600:2400)},500)});
window.__s=()=>({count,live:live.size,sl:street.scrollLeft});
const menu=$('.menu'),nav=$('#nav'),mm=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};menu.onclick=()=>mm(!nav.classList.contains('open'));nav.onclick=()=>mm(false);addEventListener('keydown',e=>{if(e.key=='Escape')mm(false)});
$('#form').onsubmit=e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Rogers Building Corporation at 910-279-1387.'};
})();
