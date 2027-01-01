(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- the ceiling: a 12 x 8 grid of lay-in tiles over a rendered plenum. Tiles lift, tilt and slide aside. ---- */
const cv=$('#sky'),x=cv.getContext('2d'),hero=$('.hero'),COLS=12,ROWS=8,on=new Set('sepf');
const pic=s=>{const i=new Image;i.src='assets/'+s+'.webp';return i},up={},tileIm=pic('tile'),dif=pic('diffuser');
const key=()=>['s','e','p','f'].filter(t=>on.has(t)).join('')||'0',FILES={s:1,e:1,p:1,f:1,0:1,sp:1,se:1,sf:1,pf:1,pe:1,ef:1,sep:1,sef:1,spf:1,epf:1,sepf:1};
const file=k=>k=='ep'?'pe':FILES[k]?k:k=='epf'?'epf':k;
let W=0,H=0,T=1,ox=0,oy=0,cur=null,prev=null,mix=1,px=0,py=0,tx=0,ty=0,raf=0,last=0,lit=1,small=false,sayH=0;
const C=Array.from({length:COLS*ROWS},(_,i)=>({c:i%COLS,r:i/COLS|0,a:0,to:0,hold:0,hover:0,d:(i*7+((i/COLS|0)*5))%4,v:(i*5+(i/COLS|0))%3}));
const DIFF=[[7,6]],LIGHT=[10,5];
const big=new Set(['5,1','6,1','7,1','8,1','5,2','6,2','7,2','8,2','9,2','6,3','7,3','8,3','9,3','10,3','6,4','7,4','8,4','9,4','10,4','11,4','5,5','6,5','7,5','8,5','6,6','8,6','9,6','7,0','8,0','10,2']),phone=new Set(['6,3','7,3','8,3','9,3','6,4','7,4','8,4','9,4','6,5','7,5','8,5','9,5','6,6','8,6','6,7','7,7']);
const fixed=(c,r)=>DIFF.some(d=>d[0]==c&&d[1]==r),lamp=(c,r)=>r==LIGHT[1]&&(c==LIGHT[0]||c==LIGHT[0]+1);
function size(){const b=hero.getBoundingClientRect();W=b.width;H=b.height;small=W<=820;sayH=$('.say').offsetHeight;const r=Math.min(devicePixelRatio||1,small?2:1.5);cv.width=Math.round(W*r);cv.height=Math.round(H*r);x.setTransform(r,0,0,r,0,0);
 if(small){T=W/4.16;ox=-5.58*T;const top=$('.tr').offsetTop-3.98*T;oy=top-3*T}else{T=Math.max(W/COLS,H/ROWS);ox=(W-COLS*T);oy=(H-ROWS*T)*.45}go()}
const op=(c,r)=>c<0||r<0||c>=COLS||r>=ROWS||fixed(c,r)||lamp(c,r)?0:Math.max(0,(C[r*COLS+c].a-.3)/.7);
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function tile(k,X,Y){const im=tileIm,e=k.a;if(!im.naturalWidth)return;
 if(e<=0){x.drawImage(im,k.v*240,0,240,240,X,Y,T+.6,T+.6);return}
 const l=Math.min(1,e/.38),s=ease(Math.max(0,(e-.25)/.75)),z=1-.13*ease(l),D=[[1,0],[-1,0],[0,-1],[1,0]][k.d];
 x.save();x.beginPath();x.rect(X,Y,T,T);x.clip();x.translate(X+T/2+D[0]*s*T*1.02,Y+T/2+D[1]*s*T*1.02);x.rotate((k.d%2?-1:1)*.07*Math.sin(Math.min(1,e*1.3)*Math.PI));x.scale(z,z);
 x.fillStyle='#0007';x.fillRect(-T/2-4,-T/2+6,T+8,T+6);x.drawImage(im,k.v*240,0,240,240,-T/2,-T/2,T,T);x.fillStyle=`rgba(20,24,50,${.34*l})`;x.fillRect(-T/2,-T/2,T,T);x.restore()}
function draw(){x.fillStyle='#e3e6e4';x.fillRect(0,0,W,H);
 const w=COLS*T*1.03,h=ROWS*T*1.03,bx=ox-COLS*T*.015-px*T*.13,by=oy-ROWS*T*.015-py*T*.1;
 const im=(i,a)=>{if(i&&i.naturalWidth){x.globalAlpha=a;x.drawImage(i,bx,by,w,h);x.globalAlpha=1}};
 if(C.some(k=>k.a>0||fixed(k.c,k.r))){if(mix<1){im(prev,1);im(cur,mix)}else im(cur,1)}
 for(const k of C){const X=ox+k.c*T,Y=oy+k.r*T;if(X>W||Y>H||X<-T||Y<-T)continue;
  if(lamp(k.c,k.r)||fixed(k.c,k.r))continue;
  if(k.a>0){const sh=(x0,y0,x1,y1,al,rx,ry,rw,rh)=>{const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,`rgba(6,10,30,${al})`);g.addColorStop(1,'rgba(6,10,30,0)');x.fillStyle=g;x.fillRect(rx,ry,rw,rh)},n=(c,r)=>1-op(c,r);
   sh(0,Y,0,Y+T*.34,.72*n(k.c,k.r-1),X,Y,T,T*.34);sh(X,0,X+T*.22,0,.55*n(k.c-1,k.r),X,Y,T*.22,T);sh(X+T,0,X+T*.86,0,.35*n(k.c+1,k.r),X+T*.86,Y,T*.14,T);sh(0,Y+T,0,Y+T*.9,.25*n(k.c,k.r+1),X,Y+T*.9,T,T*.1)}
  if(k.a<1)tile(k,X,Y)}
 for(const[c,r]of DIFF){const X=ox+c*T,Y=oy+r*T;if(on.has('s')&&dif.naturalWidth)x.drawImage(dif,X,Y,T,T);else{x.fillStyle='#0b0f26';x.globalAlpha=.25;x.fillRect(X,Y,T,T);x.globalAlpha=1}}
 {const X=ox+LIGHT[0]*T,Y=oy+LIGHT[1]*T,w2=T*2;x.fillStyle=`rgb(${120+135*lit|0},${128+127*lit|0},${140+108*lit|0})`;x.fillRect(X,Y,w2,T);x.strokeStyle=`rgba(90,105,130,${.5-.28*lit})`;x.lineWidth=1;x.beginPath();for(let i=1;i<16;i++){x.moveTo(X+w2*i/16,Y);x.lineTo(X+w2*i/16,Y+T)}for(let i=1;i<8;i++){x.moveTo(X,Y+T*i/8);x.lineTo(X+w2,Y+T*i/8)}x.stroke()}
 // the grid: a tee stays wherever it still holds a tile
 const b=Math.max(5,T*.058);for(const[col,w]of[['#a6adb2',b+1.6],['#f6f8f7',b]]){x.strokeStyle=col;x.lineWidth=w;x.lineCap='square';
  for(let r=-5;r<=ROWS+1;r++)for(let c=-1;c<=COLS+1;c++){const X=ox+c*T,Y=oy+r*T;if(X>W+T||Y>H+T||Y<-T||X<-T)continue;const me=op(c,r),L=1-Math.min(me,op(c-1,r)),U=1-Math.min(me,op(c,r-1));
   if(L>.02&&!(r==LIGHT[1]&&c==LIGHT[0]+1)){x.globalAlpha=L;x.beginPath();x.moveTo(X,Y);x.lineTo(X,Y+T);x.stroke()}if(U>.02){x.globalAlpha=U;x.beginPath();x.moveTo(X,Y);x.lineTo(X+T,Y);x.stroke()}}}x.globalAlpha=1;
 if(small||oy>0)for(let r=-5;r<0;r++)for(let c=0;c<COLS;c++){const X=ox+c*T,Y=oy+r*T;if(Y>-T&&X>-T&&X<W&&tileIm.naturalWidth)x.drawImage(tileIm,((c*5+r*r)%3)*240,0,240,240,X+b/2,Y+b/2,T-b,T-b)}
 if(small){const q=x.createLinearGradient(0,sayH-60,0,sayH+6);q.addColorStop(0,'rgba(238,240,238,.74)');q.addColorStop(1,'rgba(238,240,238,0)');x.fillStyle=q;x.fillRect(0,0,W,sayH+6)}else{const e=ox+4.9*T,q=x.createLinearGradient(e-T*.9,0,e,0);q.addColorStop(0,'rgba(238,240,238,.74)');q.addColorStop(1,'rgba(238,240,238,0)');x.fillStyle=q;x.fillRect(0,0,e,H)}
 if(lit<1){x.fillStyle=`rgba(22,26,66,${.30*(1-lit)})`;x.fillRect(0,0,W,H)}
 if(lit>0){const X=ox+(LIGHT[0]+1)*T,Y=oy+(LIGHT[1]+.5)*T,g=x.createRadialGradient(X,Y,T*.4,X,Y,T*3.2);g.addColorStop(0,`rgba(255,250,225,${.34*lit})`);g.addColorStop(1,'rgba(255,250,225,0)');x.fillStyle=g;x.fillRect(0,0,W,H)}
}
function step(n){raf=0;const dt=Math.min(.05,(n-last)/1000||.016);last=n;let busy=false;
 for(const k of C){const go2=k.to||k.hover>n?1:0;if(k.hover>n)busy=true;if(n<k.hold){busy=true;continue}if(k.a!=go2){k.a=calm?go2:go2?Math.min(1,k.a+dt*1.7):Math.max(0,k.a-dt*1.9);busy=true}}
 if(mix<1){mix=calm?1:Math.min(1,mix+dt*2.4);busy=true}const L=on.has('e')?1:0;if(Math.abs(lit-L)>.01){lit+=(L-lit)*Math.min(1,dt*9);busy=true}else lit=L;
 px+=(tx-px)*Math.min(1,dt*5);py+=(ty-py)*Math.min(1,dt*5);if(Math.abs(tx-px)+Math.abs(ty-py)>.004)busy=true;draw();if(busy)go()}
function go(){if(!raf){if(performance.now()-last>120)last=performance.now();raf=requestAnimationFrame(step)}}
function view(){const k=file(key()),i=up[k]||(up[k]=pic('up-'+k)),show=()=>{if(file(key())!=k)return;if(cur==i)return;prev=cur;cur=i;mix=prev?0:1;go()};if(i.complete&&i.naturalWidth)show();else i.onload=show}
function home(instant){const s=small?phone:big,t=performance.now();for(const k of C){k.to=s.has(k.c+','+k.r)?1:0;k.hold=calm||instant?0:t+300+Math.hypot(k.c-8,k.r-3.5)*150}go()}
const at=e=>{const b=cv.getBoundingClientRect(),c=Math.floor((e.clientX-b.left-ox)/T),r=Math.floor((e.clientY-b.top-oy)/T);return c>=0&&r>=0&&c<COLS&&r<ROWS&&!fixed(c,r)&&!lamp(c,r)?C[r*COLS+c]:null};
let lastK=null,down=null;const busyText=k=>!small&&k.c<5&&k.r>0;
cv.onpointermove=e=>{if(!calm&&e.pointerType=='mouse'){tx=e.clientX/W*2-1;ty=e.clientY/H*2-1}const k=at(e);if(k&&k!=lastK&&!busyText(k)&&(e.pointerType=='mouse'||down)){k.hover=performance.now()+2600;k.hold=0}lastK=k;go()};
cv.onpointerdown=e=>down=at(e);cv.onpointercancel=()=>down=null;cv.onclick=e=>{const k=at(e);down=null;if(!k)return;k.to=k.to?0:1;k.hold=0;k.hover=0;go()};
const all=$('#allt');all.onclick=()=>{const v=all.getAttribute('aria-pressed')!='true';all.setAttribute('aria-pressed',v);all.textContent=v?'Put the tiles back':'Open every tile';if(!v)return home();const t=performance.now();for(const k of C){k.to=small||k.c>=5?1:0;if(small&&k.r<3)k.to=0;k.hold=calm?0:t+Math.hypot(k.c-8,k.r-4)*70}go()};
$$('#tr button').forEach(b=>b.onclick=()=>{const t=b.dataset.t;on.has(t)?on.delete(t):on.add(t);b.setAttribute('aria-pressed',on.has(t));view();go();const n=on.size;$('#tip').textContent=n==4?'Push up a tile, or take a trade out to see what it does.':n?`Above the ceiling now: ${$$('#tr [aria-pressed=true]').map(q=>q.textContent.toLowerCase()).join(', ').replace(/, ([^,]*)$/,' and $1')}.`:'Bare deck and joists. Put a trade back in.'});
tileIm.onload=dif.onload=go;let wasSmall;const rs=()=>{size();if(wasSmall!==small){wasSmall=small;home()}};rs();view();new ResizeObserver(rs).observe(hero);document.fonts&&document.fonts.ready.then(rs);
/* ---- seven words ---- */
const WD=[['Craftsmanship','weld','Large welded pipe in a mechanical room'],['Fabrication','hall','Rectangular duct down a framed hallway'],['Innovation','pump','Pumps, valves and piping on a prefabricated skid'],['Installation','lift','Overhead work from a scissor lift'],['Quality','conduit','A wall of conduit run to its panels'],['Renovation','deck','Duct and round pipe under the deck'],['Safety','hardhat','Hard hat, glasses and vest beside an open panel']],wl=$('#wl'),wi=$('#wi');
wl.innerHTML=WD.map((w,i)=>`<button type="button" role="tab" aria-selected="${!i}" tabindex="${i?-1:0}">${w[0]}</button>`).join('');const wb=$$('button',wl);let wn=-1;
function word(i){if(i==wn)return;wn=i;wb.forEach((b,j)=>{b.setAttribute('aria-selected',i==j);b.tabIndex=i==j?0:-1});const im=new Image;im.onload=()=>{if(wn!=i)return;wi.parentNode.style.backgroundImage=`url(${wi.src})`;wi.src=im.src;wi.alt=WD[i][2];$('#wc').textContent=WD[i][2];wi.classList.remove('in');void wi.offsetWidth;wi.classList.add('in')};im.src=`assets/${WD[i][1]}.webp`}
wb.forEach((b,i)=>{b.onclick=b.onfocus=()=>word(i);b.onpointerenter=e=>{if(e.pointerType=='mouse')word(i)};b.onkeydown=e=>{const d={ArrowDown:1,ArrowUp:6}[e.key];if(d){e.preventDefault();wb[(i+d)%7].focus()}}});word(0);
/* ---- level ---- */
const nut=$('#nut'),duct=$('#duct'),rig=$('#rig'),lev=$('#level'),bub=$('#bub'),lo=$('#lo');let ang=0,vel=0,bb=0,bv=0,lr=0,lt=0,lh=0;
function lv(n){lr=0;const dt=Math.min(.033,(n-lt)/1000||.016);lt=n;const goal=nut.value*.045;if(calm){ang=goal;bb=ang}else{ang+=(goal-ang)*Math.min(1,dt*12);bv+=((ang-bb)*60-bv*7)*dt;bb+=bv*dt}
 duct.style.transform=`rotate(${-ang}deg)`;bub.style.left=36.5-Math.max(-33,Math.min(33,-bb*14))+'%';if(Math.abs(goal-ang)+Math.abs(bb-ang)+Math.abs(bv)>.01)run()}
const run=()=>{if(!lr){if(performance.now()-lt>120)lt=performance.now();lr=requestAnimationFrame(lv)}};
function said(){const v=+nut.value,d=Math.abs(v*.045);const ok=Math.abs(v)<=3;lev.classList.toggle('ok',ok);lo.textContent=ok?'Level.':v<0?`Right side low by ${d.toFixed(1)}°`:`Right side high by ${d.toFixed(1)}°`;nut.setAttribute('aria-valuetext',lo.textContent);run()}
nut.oninput=said;nut.onchange=()=>{if(Math.abs(nut.value)<=3){nut.value=0;said()}};
rig.onpointerdown=e=>{const b=rig.getBoundingClientRect();lh={y:e.clientY,v:+nut.value,s:(e.clientX-b.left)>b.width/2?-1:1};rig.setPointerCapture(e.pointerId)};rig.onpointermove=e=>{if(!lh)return;nut.value=lh.v+lh.s*(e.clientY-lh.y)*1.1;said()};rig.onpointerup=rig.onpointercancel=()=>{if(lh){lh=0;nut.onchange()}};rig.style.touchAction='none';said();
/* ---- gallery ---- */
const GP=[['hall','Rectangular duct down a framed hallway'],['pump','Valves and piping on a prefabricated skid'],['weld','Large welded pipe in a mechanical room'],['yard','On site'],['roof','Setting an exhaust fan curb on the roof'],['lift','Overhead work from a scissor lift'],['conduit','Conduit run into the panels'],['deck','Duct under the deck'],['panel','Control panel wiring'],['risers','Round duct through wood trusses'],['hardhat','Panel work in a tight space'],['air','Air lines to a valve bank'],['ladder','Working at the top of a ladder'],['attic','Round duct above the framing'],['stack','Vent pipe through new framing'],['fan','A ceiling fan box set between joists'],['office','The Multitech office in Sanford']];
const DM={hall:[640,854],pump:[960,720],weld:[1150,863],roof:[750,1000],lift:[540,960],conduit:[720,960],deck:[640,854],panel:[540,960],risers:[750,1000],hardhat:[540,960],air:[540,960],ladder:[720,960],attic:[750,1000],yard:[960,540],stack:[750,1000],fan:[750,1000],office:[960,720]};
let gc=0;function wall(){const n=innerWidth<=820?2:innerWidth<=1100?3:4;if(n==gc)return;gc=n;const h=Array(n).fill(0),col=Array.from({length:n},()=>[]);GP.forEach((p,i)=>{const k=h.indexOf(Math.min(...h));col[k].push(i);h[k]+=DM[p[0]][1]/DM[p[0]][0]+.03});
 $('#g').innerHTML=col.map(c=>`<div>${c.map(i=>{const p=GP[i],d=DM[p[0]];return`<button type="button" data-i="${i}" style="aspect-ratio:${d[0]}/${d[1]}" aria-label="Open photo: ${p[1]}"><img src="assets/${p[0]}.webp" width="${d[0]}" height="${d[1]}" alt="${p[1]}" loading="lazy"></button>`}).join('')}</div>`).join('')}wall();addEventListener('resize',wall);
const lb=$('#lb'),li=$('img',lb);let ln=0,back;const show=()=>{li.src=`assets/${GP[ln][0]}.webp`;li.alt=GP[ln][1];$('p',lb).innerHTML=`${GP[ln][1]} <span>(${ln+1} of ${GP.length})</span>`},stp=d=>{ln=(ln+d+GP.length)%GP.length;show()};
$('#g').onclick=e=>{const b=e.target.closest('button');if(b){ln=+b.dataset.i;back=b;show();lb.showModal()}};$('.x',lb).onclick=()=>lb.close();$('.pv',lb).onclick=()=>stp(-1);$('.nx',lb).onclick=()=>stp(1);lb.onclick=e=>{if(e.target==lb)lb.close()};lb.onkeydown=e=>{if(e.key=='ArrowLeft')stp(-1);if(e.key=='ArrowRight')stp(1)};lb.onclose=()=>back&&back.focus();let sx;lb.ontouchstart=e=>sx=e.touches[0].clientX;lb.ontouchend=e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)stp(d<0?1:-1)};
/* ---- small things ---- */
$('#ppe').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');const n=$$('#ppe [aria-pressed=true]').length;$('#pm').textContent=n==4?'Ready for the job.':n?`${4-n} to go`:''};
const bu=$('.burger'),nav=$('#nav'),shut=()=>{nav.classList.remove('open');bu.setAttribute('aria-expanded',false)};bu.onclick=()=>bu.setAttribute('aria-expanded',nav.classList.toggle('open'));
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hasAttribute('data-stay'))e.preventDefault();if(!e.target.closest('header')||a)shut()});document.addEventListener('keydown',e=>{if(e.key=='Escape')shut()});
$('#form').onsubmit=e=>{e.preventDefault();$('#msg').textContent='This is a design preview. Please contact Multitech Mechanical Support at 919-747-3031.'};
})();
