/* One rendered lawn, one rendered row of pickets per material. Every picket is its own slice that slides up out of the ground. Units: feet; plate: 2560 x 1600. */
const $=s=>document.querySelector(s),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FT=2560/30,BASE=1256,HOR=BASE-3.4*FT,TOP=7,MIN=2.85,MAX=6.5,R0=640;
const M={white:{p:.5,o:.25,w:.135,n:'White PVC',say:'a white PVC fence',c:'#fff',over:0},wood:{p:.5,o:.25,w:.15,n:'Custom wood',say:'a custom wood fence',c:'#b9854a',over:0},iron:{p:.34,o:.17,w:.031,n:'Ornamental iron',say:'an ornamental iron fence',c:'#15181a',over:1}};
const L={scallop:'Scalloped',arch:'Arched',flat:'Straight',own:'Your own line'};
const cv=$('#cv'),cx=cv.getContext('2d'),stage=$('#stage'),img={};let mat='white',line='scallop',S=1,ox=0,oy=0,W=0,H=0,D=1,used=false,sel=null,raf=0,last=0;
const shape={scallop:x=>{const t=((x%8)+8)%8/8;return 4.35-1.35*Math.pow(Math.sin(Math.PI*t),.8)},arch:x=>{const t=((x%8)+8)%8/8;return 3.55+1.75*Math.pow(Math.sin(Math.PI*t),.75)},flat:()=>4.15};
let own=null; const f=x=>line==='own'&&own?own[cl(Math.round((x+16)*8),0,255)]:shape[line==='own'?'scallop':line](x);
let P=[];
function build(from){const m=M[mat],n=Math.ceil(15.2/m.p);P=[];for(let i=-n;i<n;i++){const x=i*m.p+m.o;P.push({x,t:f(x),h:from==null?f(x):from(x),v:0})}}
const load=(k,cb)=>{if(img[k])return cb&&img[k].ok&&cb();const i=img[k]=new Image;i.onload=()=>{i.ok=true;cb&&cb();kick()};i.src='assets/'+k+'.webp'};
const set=(k,cb)=>{let n=3;const d=()=>--n||cb&&cb();load(k,d);load('posts-'+k,d);load('rails-'+k,d)};
/* shadows: the sun is behind the fence, 19 degrees up, 15 to the right */
const sc=document.createElement('canvas');sc.width=1280;sc.height=180;const sx=sc.getContext('2d'),SHX=2.904*.2588,SHY=2.904*.9659;
const pr=(x,h)=>{const d=Math.max(4,26-h*SHY),k=26/d;return[(1280+(x-h*SHX)*FT*k)/2,(HOR+3.4*FT*k-1240)/2]};
function quad(a,b,c,d){sx.moveTo(a[0],a[1]);sx.lineTo(b[0],b[1]);sx.lineTo(c[0],c[1]);sx.lineTo(d[0],d[1]);sx.closePath()}
function shadows(){const i=img.shade;if(!i||!i.ok)return;const w=mat==='iron'?.034:M[mat].w;sx.globalCompositeOperation='source-over';sx.clearRect(0,0,1280,180);sx.beginPath();
for(const p of P)if(p.h>.1){const h=p.h,s=h-(mat==='wood'?.45:.16);quad(pr(p.x-w,0),pr(p.x-w,s),pr(p.x+w,s),pr(p.x+w,0));const a=pr(p.x-w,s),b=pr(p.x+w,s),c=pr(p.x,h);sx.moveTo(...a);sx.lineTo(...c);sx.lineTo(...b)}
if(img['posts-'+mat]?.ok){const pw=mat==='iron'?.13:.22;for(const x of[-16,-8,0,8,16])quad(pr(x-pw,0),pr(x-pw,rise*4.9),pr(x+pw,rise*4.9),pr(x+pw,0));const r=mat==='iron'?.055:.14;for(const z of[.75,2.45])quad(pr(-22,z*rise-r),pr(-22,z*rise+r),pr(22,z*rise+r),pr(22,z*rise-r))}
sx.fill('nonzero');sx.globalCompositeOperation='source-in';sx.drawImage(i,0,0,1280,180)}
let rise=1;
function draw(){cx.setTransform(1,0,0,1,0,0);if(!img.lawn||!img.lawn.ok){cx.clearRect(0,0,cv.width,cv.height);return}
cx.setTransform(S*D,0,0,S*D,ox*D,oy*D);cx.imageSmoothingQuality='high';cx.drawImage(img.lawn,0,0);shadows();cx.globalAlpha=.86;cx.drawImage(sc,0,1240,2560,360);cx.globalAlpha=1;
const m=M[mat],pk=img[mat],po=img['posts-'+mat],ra=img['rails-'+mat],cut=BASE+2;
const slab=i=>{if(!i||!i.ok)return;cx.save();cx.beginPath();cx.rect(0,0,2560,cut);cx.clip();cx.drawImage(i,0,R0+(1-rise)*470);cx.restore()};
if(!m.over)slab(ra);
if(pk&&pk.ok){const cw=m.p*FT,y0=BASE-TOP*FT-R0-3;for(const p of P){const h=p.h*FT+3;if(h<6)continue;const X=1280+p.x*FT-cw/2;if((X+cw)*S+ox<0||X*S+ox>W)continue;const x=Math.max(0,X),w=Math.min(2560,X+cw)-x;cx.drawImage(pk,x,y0,w,h+2,x,BASE-h,w,h+2)}}
if(m.over)slab(ra);slab(po);
if(img.fringe&&img.fringe.ok){cx.drawImage(img.fringe,-44,1217);cx.drawImage(img.fringe,41,1217);cx.drawImage(img.fringe,0,1216)}
if(sel!=null&&document.activeElement===cv&&P[sel]){cx.fillStyle='#d4200e';const p=P[sel],X=1280+p.x*FT,Y=BASE-p.h*FT-16;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X-12,Y-20);cx.lineTo(X+12,Y-20);cx.fill()}}
/* the red panel below, and the little drawing in the form, are cut to the same line */
const head=(x,y,w,k)=>{const h=w*1.1;return k==='wood'?`L${x-w} ${y+h*1.5}L${x-w*.55} ${y+h*1.1}L${x-w} ${y+h*.8}Q${x-w*.7} ${y+h*.35} ${x} ${y}Q${x+w*.7} ${y+h*.35} ${x+w} ${y+h*.8}L${x+w*.55} ${y+h*1.1}L${x+w} ${y+h*1.5}`:k==='iron'?`L${x-w} ${y+w*4}L${x-w*2} ${y+w*3}L${x} ${y}L${x+w*2} ${y+w*3}L${x+w} ${y+w*4}`:`L${x-w} ${y+h*.75}Q${x-w} ${y} ${x} ${y}Q${x+w} ${y} ${x+w} ${y+h*.75}`};
function cutline(w,h,sc1,mid,lo,hi,grow,rail){const m=M[mat];let d=`M0 ${h}`;for(const p of P){const x=mid+p.x*sc1,hw=m.w*sc1*grow;if(x<-20||x>w+20)continue;const y=hi+(lo-hi)*(1-(p.h-MIN)/(MAX-MIN));d+=`L${(x-hw).toFixed(1)} ${h}`+head(+x.toFixed(1),+y.toFixed(1),+hw.toFixed(2),mat)+`L${(x+hw).toFixed(1)} ${h}`}d+=`L${w} ${h}Z`;if(rail)for(const y of rail)d+=`M0 ${y}H${w}V${y+(mat==='iron'?3:7)}H0Z`;return d}
const cut=$('#cut'),cp=cut.firstElementChild,mini=$('#mini'),mp=mini.firstElementChild;
function cuts(){const h=cut.clientHeight||58;cut.setAttribute('viewBox',`0 0 ${W} ${h}`);cp.setAttribute('d',cutline(W,h,FT*S,1280*S+ox,h-4,3,mat==='iron'?1.6:1,0));mp.setAttribute('d',cutline(640,120,30,320,72,8,mat==='iron'?1.4:1,[66,100]));mp.setAttribute('fill',M[mat].c)}
let ro=0;
function tick(t){raf=0;const dt=Math.min(.034,(t-last)/1000||.016);last=t;let live=false;
if(intro){intro.t+=dt;rise=calm?1:1-Math.pow(1-cl(intro.t/1.1,0,1),4);for(const p of P)p.t=intro.t>.25+Math.abs(p.x)*.045?f(p.x):0;live=true;if(intro.t>2.2){intro=null;cue()}}
for(let k=0;k<2;k++)for(const p of P){const a=(p.t-p.h)*210-p.v*21;p.v+=a*dt/2;p.h=Math.max(0,p.h+p.v*dt/2)}
for(const p of P)if(Math.abs(p.t-p.h)>.004||Math.abs(p.v)>.02){live=true}else{p.h=p.t;p.v=0}
draw();cuts();if(live)kick()}
function kick(){if(!raf&&seen)raf=requestAnimationFrame(tick)}
let intro=null,seen=true;new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){last=performance.now();kick()}}).observe(stage);
function size(){W=stage.clientWidth;H=stage.clientHeight;D=Math.min(devicePixelRatio||1,W<800?2:1.5);cv.width=W*D;cv.height=H*D;S=Math.max(H/1600,W/2560);ox=(W-2560*S)/2;oy=cl(H*(W<760?.79:.83)-BASE*S,H-1600*S,0);kick()}
new ResizeObserver(size).observe(stage);
const cu=$('#cue');function cue(){if(used)return;cu.classList.add('on')}
function words(){$('#say').textContent=M[mat].n+', '+L[line].toLowerCase();document.querySelectorAll('#lines button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===line));document.querySelectorAll('#mats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mat));$('#mt').textContent=`${M[mat].n}, ${L[line].toLowerCase()} top`.replace('your own line top','with your own top line')}
function retarget(){P.forEach(p=>p.t=f(p.x));kick()}
function take(){if(!own||line!=='own'){own=new Float32Array(256);for(let i=0;i<256;i++)own[i]=f(i/8-16)}line='own';used=true;cu.classList.remove('on');if(intro){intro=null;rise=1;P.forEach(p=>p.t=f(p.x))}}
/* pull: the pickets under the finger go where the finger goes, the ones beside them follow a little */
let pt=null;const at=e=>{const r=cv.getBoundingClientRect();return{x:((e.clientX-r.left-ox)/S-1280)/FT,h:cl((BASE-(e.clientY-r.top-oy)/S)/FT,MIN,MAX),y:(BASE-(e.clientY-r.top-oy)/S)/FT}};
function pull(a,b){const n=Math.max(1,Math.ceil(Math.abs(b.x-a.x)/.12));for(let k=1;k<=n;k++){const x=a.x+(b.x-a.x)*k/n,h=a.h+(b.h-a.h)*k/n;for(let i=0;i<256;i++){const d=Math.abs(i/8-16-x);if(d<1.5){const w=d<.3?1:Math.exp(-(d-.3)*(d-.3)*3.2)*.55;own[i]+=(h-own[i])*w}}}retarget()}
const band=e=>{const q=at(e);return q.y>-.4&&q.y<MAX+1.1};
cv.addEventListener('touchstart',e=>{if(band(e.touches[0]))e.preventDefault()},{passive:false});
cv.addEventListener('pointerdown',e=>{if(e.button||!band(e))return;cv.setPointerCapture(e.pointerId);take();pt=at(e);pull(pt,pt);words()});
cv.addEventListener('pointermove',e=>{cv.style.cursor=band(e)?'ns-resize':'default';if(!pt)return;const q=at(e);pull(pt,q);pt=q});
for(const k of['pointerup','pointercancel'])cv.addEventListener(k,()=>pt=null);
cv.addEventListener('keydown',e=>{const k=e.key;if(!/^Arrow/.test(k))return;e.preventDefault();if(sel==null)sel=P.length>>1;if(k==='ArrowLeft')sel=Math.max(0,sel-1);if(k==='ArrowRight')sel=Math.min(P.length-1,sel+1);if(k==='ArrowUp'||k==='ArrowDown'){take();const p=P[sel],q={x:p.x,h:cl(p.t+(k==='ArrowUp'?.25:-.25),MIN,MAX)};pull(q,q);words()}kick()});cv.addEventListener('blur',kick);
$('#lines').onclick=e=>{const b=e.target.closest('button');if(!b)return;line=b.dataset.l;used=true;cu.classList.remove('on');words();retarget()};
$('#mats').onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.m===mat)return;const k=b.dataset.m;words();set(k,()=>{});mat=k;words();const g=()=>{build(calm?null:()=>0);if(!calm){rise=0;intro={t:0}}last=performance.now();kick()};g()};
for(const k of['lawn','shade','fringe'])load(k);build(()=>calm?4:0);if(calm)build();rise=calm?1:0;words();
set('white',()=>{last=performance.now();if(calm)cue();else intro={t:0};kick()});addEventListener('load',()=>setTimeout(()=>{set('wood');set('iron')},900));
/* residential: a run of panels between posts */
const J=[['1782','Residential ornamental',561],['1777','Residential aluminum',517],['1776','Residential aluminum',562],['1770','Ornamental aluminum',470],['1771','Ornamental aluminum',485],['1784','Arched wood privacy fence',515],['1788','Custom picket',521],['1789','French Gothic wood with black vinyl',490],['1787','Residential privacy wood',475],['1785','Scalloped PVC',516],['1802','Scalloped PVC',514],['1792','Semi-privacy PVC',515]];
const T=[['Chain link'],['Vinyl coated chain link',7],['Custom wood',6],['Ornamental iron',0],['PVC, plastic coated vinyl',9],['Split rail'],['Privacy fences',5],['Portable kennels'],['Materials for the “do-it-yourselfer”']];
$('#run').innerHTML=J.map((j,i)=>`<button class="pan" data-i="${i}" aria-label="${j[1]}, open photo"><img src="assets/p${j[0]}.webp" width="800" height="${j[2]}" alt="${j[1]}" loading="lazy" draggable="false"><span>${j[1]}</span></button>`).join('');
$('#types').innerHTML=T.map(t=>`<li>${t[1]==null?`<span>${t[0]}</span>`:`<button data-i="${t[1]}">${t[0]}</button>`}</li>`).join('');
const walk=$('#walk'),pans=[...document.querySelectorAll('.pan')];let here=0;
const go=i=>{here=cl(i,0,J.length-1);const p=pans[here];walk.scrollTo({left:p.offsetLeft-Math.max(20,(walk.clientWidth-p.offsetWidth)/2),behavior:calm?'auto':'smooth'})};
const mark=()=>{const c=walk.scrollLeft+walk.clientWidth/2;let b=0,bd=1e9;pans.forEach((p,i)=>{const d=Math.abs(p.offsetLeft+p.offsetWidth/2-c);if(d<bd){bd=d;b=i}});if(walk.scrollLeft<8)b=0;if(walk.scrollLeft>walk.scrollWidth-walk.clientWidth-8)b=J.length-1;here=b;$('#where').textContent=`${b+1} of ${J.length}`};
walk.addEventListener('scroll',mark,{passive:true});mark();$('#pv').onclick=()=>go(here-1);$('#nx').onclick=()=>go(here+1);
$('#types').onclick=e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('#types button').forEach(x=>x.setAttribute('aria-pressed',x===b));go(+b.dataset.i)};
let dg=null,moved=0;walk.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dg={x:e.clientX,s:walk.scrollLeft};moved=0});addEventListener('pointermove',e=>{if(!dg)return;const d=e.clientX-dg.x;moved=Math.max(moved,Math.abs(d));if(moved>6){walk.classList.add('drag');walk.scrollLeft=dg.s-d}});addEventListener('pointerup',()=>{dg=null;setTimeout(()=>walk.classList.remove('drag'))});
const lb=$('#lb');let li=0;const show=i=>{li=(i+J.length)%J.length;const m=lb.querySelector('img');m.src=`assets/p${J[li][0]}.webp`;m.alt=J[li][1];lb.querySelector('p').textContent=J[li][1]};
$('#run').onclick=e=>{const b=e.target.closest('.pan');if(!b||moved>6){moved=0;return}show(+b.dataset.i);lb.showModal()};$('#lp').onclick=()=>show(li-1);$('#ln').onclick=()=>show(li+1);$('#lx').onclick=()=>lb.close();lb.onkeydown=e=>{if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)};lb.onclick=e=>{if(e.target===lb)lb.close()};let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(li+(d<0?1:-1))});
/* commercial: a cantilever gate rolls aside; choose another job and it rolls shut first */
const G=[['1805','Cantilever slide gate'],['1819','Gate operators'],['1808','Commercial chain link fence'],['1806','Commercial chain link'],['1815','Dumpster fence with privacy slats'],['1773','Ornamental aluminum'],['1810','Pipe barrier gate']];
const gate=$('#gate'),gb=$('#gb'),ph=$('#cphoto');let open=0,gi=0,busy=0;const OP=-.93,put=v=>gate.style.transform=`translateX(${v*100}%)`;
function setGate(o){open=o;put(o?OP:0);gb.textContent=o?'Close the gate':'Open the gate'}
$('#jobs').innerHTML=G.map((g,i)=>`<button data-i="${i}" aria-pressed="${!i}">${g[1]}</button>`).join('');
$('#jobs').onclick=e=>{const b=e.target.closest('button');if(!b)return;gi=+b.dataset.i;document.querySelectorAll('#jobs button').forEach(x=>x.setAttribute('aria-pressed',x===b));const n=++busy,was=open;setGate(0);const im=new Image;im.src=`assets/p${G[gi][0]}.webp`;setTimeout(()=>im.decode().catch(()=>{}).then(()=>{if(n!==busy)return;ph.src=im.src;ph.alt=G[gi][1];$('#ccap').textContent=G[gi][1];setTimeout(()=>n===busy&&setGate(1),calm?0:220)}),was&&!calm?1250:0)};
gb.onclick=()=>{busy++;setGate(!open)};let gd=null;gate.addEventListener('pointerdown',e=>{gd={x:e.clientX,o:open?OP:0,v:open?OP:0};gate.setPointerCapture(e.pointerId);gate.classList.add('now')});gate.addEventListener('pointermove',e=>{if(!gd)return;gd.m=Math.abs(e.clientX-gd.x);gd.v=cl(gd.o+(e.clientX-gd.x)/gate.offsetWidth,OP,0);put(gd.v)});for(const k of['pointerup','pointercancel'])gate.addEventListener(k,()=>{if(!gd)return;gate.classList.remove('now');const d=gd;gd=null;busy++;setGate(!(d.m>8)?!open:d.o?d.v<OP+.12:d.v<-.12)});
/* form: preview only */
$('#put').onclick=()=>{const m=$('#msg');m.value=`I'm thinking about ${M[mat].say} ${line==='own'?'with a top line of my own':(line==='arch'||/^a/i.test(L[line])?'with an ':'with a ')+L[line].toLowerCase()+' top'}.\n`+m.value.replace(/^I'm thinking about .*?\.\n/,'');m.focus()};
$('#f').onsubmit=e=>{e.preventDefault();const o=$('#ok');o.hidden=false;o.textContent='This is a design preview. Please contact Allied Fence at (919) 783-8530.'};document.querySelectorAll('.stay').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
