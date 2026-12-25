(()=>{'use strict';
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],calm=matchMedia('(prefers-reduced-motion:reduce)'),clamp=(a,b,c)=>Math.max(a,Math.min(b,c));
const pic=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src='i/'+s+'.webp'});
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
const dpr=()=>Math.min(1.5,devicePixelRatio||1);

/* ---------- the carpet: the pile is stamped along the stroke, leaning the way you moved, and stays there ---------- */
const pile=$('#pile'),pc=$('canvas',pile),g=pc.getContext('2d',{alpha:false});let P=[],W=0,H=0,S=1,T=400,tmp,tg,masks={},play=0,busy=false;
const mask=r=>{const k=Math.round(r);if(masks[k])return masks[k];const c=mk(k*2,k*2),x=c.getContext('2d'),n=90,s=k/60;let q=7;const rnd=()=>(q=(q*16807)%2147483647)/2147483647;
  const gr=x.createRadialGradient(k,k,k*.55,k,k,k*.86);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,k*2,k*2);
  x.lineCap='round';x.strokeStyle='#000';for(let i=0;i<n;i++){const a=i/n*6.283+rnd()*.05,l=k*(.74+rnd()*.24);x.lineWidth=(2.2+rnd()*2.2)*Math.max(.7,s);x.globalAlpha=.55+rnd()*.4;x.beginPath();x.moveTo(k+Math.cos(a)*k*.5,k+Math.sin(a)*k*.5);x.lineTo(k+Math.cos(a+.06)*l,k+Math.sin(a+.06)*l);x.stroke()}return masks[k]=c};
const fill=(cx,k,ox,oy,w,h)=>{const t=T*S,th=t*P[k].height/P[k].width;for(let y=Math.floor(oy/th)*th;y<oy+h;y+=th)for(let x=Math.floor(ox/t)*t;x<ox+w;x+=t)cx.drawImage(P[k],x-ox,y-oy,t+.6,th+.6)};
const dab=(x,y,r,k,al)=>{const R=Math.round(r*S),X=Math.round(x*S)-R,Y=Math.round(y*S)-R,d=R*2;if(X>pc.width||Y>pc.height||X+d<0||Y+d<0)return;if(tmp.width<d){tmp.width=tmp.height=d}
  tg.globalCompositeOperation='copy';tg.drawImage(mask(R),0,0);tg.globalCompositeOperation='source-in';tg.save();tg.beginPath();tg.rect(0,0,d,d);tg.clip();const c2=lay;if(c2.width<d)c2.width=c2.height=d;fill(lg,k,X,Y,d,d);if(deep){lg.globalCompositeOperation='multiply';lg.fillStyle=`rgba(20,112,122,${deep})`;lg.fillRect(0,0,d,d);lg.globalCompositeOperation='source-over'}tg.drawImage(c2,0,0,d,d,0,0,d,d);tg.restore();
  g.globalAlpha=al;g.drawImage(tmp,0,0,d,d,X,Y,d,d);g.globalAlpha=1};
let deep=0;const lay=mk(8,8),lg=lay.getContext('2d');
/* angle on screen -> the two nearest of eight leans (1 = right, 3 = away from you, 5 = left, 7 = toward you) */
const lean=(x,y,r,dx,dy)=>{const a=((Math.atan2(-dy,dx)/(Math.PI/4))+8)%8,i=Math.floor(a),f=a-i;dab(x,y,r,1+i%8,.8);if(f>.12)dab(x,y,r,1+(i+1)%8,.8*f)};
const stroke=(a,b,r,groove=0)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(L<1)return;deep=clamp(0,.8,groove||.12+.3*dy/L+.06*Math.abs(dx)/L);const n=Math.min(40,Math.max(1,Math.round(L/(r*.34))));for(let i=1;i<=n;i++)lean(a[0]+dx*i/n,a[1]+dy*i/n,r,dx,dy)};
const rad=()=>W<760?34:46,band=()=>W<760?W/5:W/11;
/* freshly vacuumed: one stripe pushed away, the next pulled back */
const stripes=u=>{const b=band(),n=Math.ceil(W/b);for(let i=0;i<n;i++){const v=clamp(0,1,u*(n+3)/3.2-i/3.2);if(v<=0||i%2===0)continue;g.save();g.beginPath();const h=H*S*v,x0=i*b*S;g.moveTo(x0,0);for(let y=0;y<=h;y+=9)g.lineTo(x0+Math.sin(y*.9+i)*2.2+Math.sin(y*.23)*2,y);g.lineTo(x0+b*S,h);for(let y=h;y>=0;y-=9)g.lineTo(x0+b*S+Math.sin(y*.8+i)*2.2,y);g.clip();fill(g,7,0,0,pc.width,Math.max(1,h));g.globalCompositeOperation='multiply';g.fillStyle='rgba(20,112,122,.2)';g.fillRect(x0,0,b*S+4,h);g.restore()}};
const house=()=>{const c=W<760?[W*.5,Math.max($('.card').offsetTop+$('.card').offsetHeight+22,0),Math.min(150,H-$('.card').offsetHeight-150)]:W<1000&&H>600?[W*.7,H*.05,Math.min(H*.23,W*.3)]:[W*.735,H*.17,Math.min(H*.54,W*.29)],[x,y,s]=c;if(s<70)return[];const w=s*1.18;return[[x-w*.42,y+s],[x-w*.42,y+s*.44],[x-w*.56,y+s*.52],[x,y],[x+w*.56,y+s*.52],[x+w*.42,y+s*.44],[x+w*.42,y+s],[x+w*.14,y+s],[x+w*.14,y+s*.62],[x-w*.14,y+s*.62],[x-w*.14,y+s],[x-w*.42,y+s]]};
const walk=(p,d)=>{for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=l)return[p[i-1][0]+(p[i][0]-p[i-1][0])*d/l,p[i-1][1]+(p[i][1]-p[i-1][1])*d/l,i];d-=l}return[...p[p.length-1],p.length]};
const len=p=>p.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
function groom(draw){const me=++play;fill(g,3,0,0,pc.width,pc.height);const pts=draw?house():[],r=W<760?15:24,L=pts.length?len(pts):0;
  const whole=()=>{fill(g,3,0,0,pc.width,pc.height);stripes(1);for(let i=1;i<pts.length;i++)stroke(pts[i-1],pts[i],r,.46)};
  if(calm.matches){whole();return}
  let t0=0,last=pts[0],at=1;const A=900,B=draw?1900:0;busy=true;
  const f=t=>{if(me!==play)return;t0=t0||t;const e=t-t0;if(e<A){fill(g,3,0,0,pc.width,pc.height);stripes(e/A)}else{if(last&&!f.done){stripes(1);f.done=1}else if(!f.done){stripes(1);f.done=1}
    if(L){const u=clamp(0,1,(e-A)/B),d=L*(u<.5?2*u*u:1-2*(1-u)*(1-u));let q=walk(pts,d);while(at<q[2]&&at<pts.length){stroke(last,pts[at],r,.46);last=pts[at];at++}stroke(last,q,r,.46);last=[q[0],q[1]]}}
    if(e<A+B)requestAnimationFrame(f);else busy=false};requestAnimationFrame(f)}
const take=()=>{if(busy){play++;busy=false}};
let hold=null,keep=null;
const size=()=>{const w=pile.clientWidth,h=pile.clientHeight;if(!P.length||(w===W&&Math.abs(h-H)<90))return;const first=!W;W=w;H=h;S=dpr();T=W<760?300:380;pc.width=W*S;pc.height=H*S;masks={};tmp=mk(8,8);tg=tmp.getContext('2d');if(first)groom(true);else{const c=calm.matches;play++;busy=false;fill(g,3,0,0,pc.width,pc.height);stripes(1);const p=house();for(let i=1;i<p.length;i++)stroke(p[i-1],p[i],W<760?15:24,.46)}};
const at=e=>{const b=pile.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
pile.addEventListener('pointerdown',e=>{if(!P.length)return;take();hold=at(e);(deep=.3,dab(hold[0],hold[1],rad()*.62,0,.85));if(e.pointerType!=='touch')try{pile.setPointerCapture(e.pointerId)}catch(_){}});
pile.addEventListener('pointermove',e=>{if(!P.length)return;if(e.pointerType==='mouse'&&!hold){if(busy)return;const q=at(e);if(keep&&Math.hypot(q[0]-keep[0],q[1]-keep[1])<160)stroke(keep,q,rad()*.8);keep=q;return}if(!hold)return;for(const c of(e.getCoalescedEvents?.()||[]).concat(e).slice(-6)){const q=at(c);if(Math.hypot(q[0]-hold[0],q[1]-hold[1])>5){stroke(hold,q,rad());hold=q}}});
for(const n of['pointerup','pointercancel','pointerleave'])pile.addEventListener(n,()=>{hold=null;keep=null});
let kx=null;pile.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d||!P.length)return;e.preventDefault();take();kx=kx||[W*(W<760?.5:.72),H*(W<760?.75:.5)];const q=[clamp(20,W-20,kx[0]+d[0]*44),clamp(20,H-20,kx[1]+d[1]*44)];stroke(kx,q,rad());kx=q});
$('#smooth').addEventListener('click',()=>{if(P.length)groom(false)});
Promise.all([0,1,2,3,4,5,6,7,8].map(i=>pic('pile'+i))).then(a=>{if(a.every(Boolean)){P=a;size()}else pc.style.display='none'});

/* ---------- helper for the other floors: a canvas that covers its section and draws only when something changes ---------- */
const floor=(id,names,draw)=>{const el=$(id),c=$('canvas',el),x=c.getContext('2d',{alpha:false});let I=null,w=0,h=0,s=1,on=false,req=0;const o={el,c,x,I:null,ready:false,tick(){if(!req&&o.ready&&on)req=requestAnimationFrame(t=>{req=0;if(draw(o,t))o.tick()})}};
  const fit=()=>{if(!o.I)return;w=el.clientWidth;h=el.clientHeight;s=dpr();if(c.width===Math.round(w*s)&&c.height===Math.round(h*s))return;c.width=Math.round(w*s);c.height=Math.round(h*s);const im=o.I[0],k=Math.max(c.width/im.width,c.height/im.height,(w<760?1.05:.9)*s);o.k=k;o.s=s;o.ox=(c.width-im.width*k)/2;o.oy=(c.height-im.height*k)/2;x.drawImage(im,o.ox,o.oy,im.width*k,im.height*k);o.ready=true;o.fit&&o.fit()};
  new IntersectionObserver(async e=>{on=e[e.length-1].isIntersecting;if(on&&!I){I=Promise.all(names.map(pic));const a=await I;if(a.every(Boolean)){o.I=a;fit();o.seen&&o.seen()}else c.style.display='none'}o.tick()},{rootMargin:'300px 0px'}).observe(el);new ResizeObserver(fit).observe(el);
  o.at=e=>{const b=el.getBoundingClientRect();return[(e.clientX-b.left)*s,(e.clientY-b.top)*s]};o.patch=(X,Y,a,b)=>{const im=o.I[0],k=o.k;X=clamp(0,c.width,X);Y=clamp(0,c.height,Y);a=Math.min(a,c.width-X);b=Math.min(b,c.height-Y);if(a>0&&b>0)x.drawImage(im,(X-o.ox)/k,(Y-o.oy)/k,a/k,b/k,X,Y,a,b)};return o};

/* cork: a press sinks in and springs back */
let dents=[];const cork=floor('#cork',['cork'],(o,t)=>{const x=o.x;for(const d of dents)o.patch(Math.floor(d.x-d.r-2),Math.floor(d.y-d.r-2),d.r*2+4,d.r*2+4);dents=dents.filter(d=>t-d.t<2600);
  for(const d of dents){const e=(t-d.t)/2600,k=e<.05?e/.05:Math.pow(1-(e-.05)/.95,1.7),r=d.r;x.globalAlpha=k;let q=x.createRadialGradient(d.x+r*.2,d.y+r*.2,r*.1,d.x,d.y,r);q.addColorStop(0,'rgba(66,28,6,.24)');q.addColorStop(.62,'rgba(66,28,6,.26)');q.addColorStop(.8,'rgba(60,24,4,.16)');q.addColorStop(1,'rgba(60,24,4,0)');x.fillStyle=q;x.fillRect(d.x-r,d.y-r,r*2,r*2);
    x.lineWidth=r*.13;x.lineCap='round';for(const[a,c]of[[Math.PI*1.25,'rgba(48,18,2,.26)'],[Math.PI*.25,'rgba(255,232,190,.32)']])for(let j=0;j<4;j++){x.strokeStyle=c;x.globalAlpha=k*(.42-j*.08);x.beginPath();x.arc(d.x,d.y,r*.72,a-1.15+j*.22,a+1.15-j*.22);x.stroke()}x.globalAlpha=1}return dents.length});
let ck=null;const press=e=>{if(!cork.ready)return;const p=cork.at(e),r=(innerWidth<760?30:40)*cork.s;if(ck&&Math.hypot(p[0]-ck[0],p[1]-ck[1])<r*1.1)return;ck=p;dents.push({x:p[0],y:p[1],r,t:performance.now()});if(dents.length>26)dents.shift();cork.tick()};
cork.c.addEventListener('pointerdown',e=>{ck=null;press(e)});cork.c.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)press(e)});

/* tile: a broad light slides across the tile you touch, and passes on to its neighbours */
const glow=new Float32Array(32),want=[],tl=mk(8,8),tx=tl.getContext('2d');const tile=floor('#tile',['tile','tilelit'],(o,t)=>{let live=false;const x=o.x,[a,b]=o.I,k=o.k,q=a.width/8;for(let i=0;i<32;i++){const L=[];for(const w of want){const d=Math.hypot(i%8-w[0],(i>>3)-w[1]),e=t-w[2]-d*150;if(d>3.2&&w[3]===1||d>.5&&w[3]<1){continue}if(e<0){live=true;continue}if(e<1500){live=true;L.push([e/1500,(1-Math.min(.72,d*.24))*w[3]])}}
    if(!L.length&&!glow[i])continue;glow[i]=L.length;const sx=(i%8)*q,sy=(i>>3)*q,X=Math.floor(o.ox+sx*k),Y=Math.floor(o.oy+sy*k),z=Math.ceil(q*k)+1;if(X>o.c.width||Y>o.c.height||X+z<0||Y+z<0)continue;o.patch(X,Y,z+Math.min(0,X),z+Math.min(0,Y));
    if(L.length){if(tl.width!==z)tl.width=tl.height=z;for(const[u,v]of L){const p=-.55+u*2.1,s=v*Math.sin(Math.PI*Math.min(1,u*1.02));tx.globalCompositeOperation='copy';tx.drawImage(b,sx,sy,q,q,0,0,z,z);tx.globalCompositeOperation='destination-in';const G=tx.createLinearGradient(z*(p-.42),z*(p-.42)*.55,z*(p+.42),z*(p+.42)*.55+z*.25);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(.42,`rgba(0,0,0,${.62*s})`);G.addColorStop(.55,`rgba(0,0,0,${.95*s})`);G.addColorStop(.68,`rgba(0,0,0,${.62*s})`);G.addColorStop(1,'rgba(0,0,0,0)');tx.fillStyle=G;tx.fillRect(0,0,z,z);x.globalCompositeOperation='screen';x.drawImage(tl,X,Y);x.globalCompositeOperation='source-over'}}}
  while(want.length&&t-want[0][2]>2600)want.shift();return live});
tile.fit=()=>glow.fill(1);let tk=-1;const hit=(e,s)=>{if(!tile.ready)return;const p=tile.at(e),q=tile.I[0].width/8*tile.k,i=Math.floor((p[0]-tile.ox)/q),j=Math.floor((p[1]-tile.oy)/q);if(s<1&&i+j*8===tk)return;tk=i+j*8;want.push([i,j,performance.now(),s]);if(want.length>10)want.shift();tile.tick()};
tile.c.addEventListener('pointerdown',e=>hit(e,1));tile.c.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)hit(e,.55)});tile.seen=()=>{if(!calm.matches)setTimeout(()=>{want.push([2,1,performance.now()+500,1]);tile.tick()},100)};

/* wood: a low sun you can move; on a phone it also follows the scroll */
const wood=$('#wood'),lit=$('.lit',wood);let wx=.7,wt=.7,wr=0,byHand=0;const wstep=()=>{wr=0;wx+=(wt-wx)*.2;if(Math.abs(wt-wx)<.002)wx=wt;lit.style.setProperty('--x',(wx*100).toFixed(1)+'%');if(wx!==wt)wr=requestAnimationFrame(wstep)},wgo=v=>{wt=clamp(-.05,1.1,v);if(calm.matches)wx=wt;if(!wr)wr=requestAnimationFrame(wstep)};
wood.addEventListener('pointermove',e=>{const b=wood.getBoundingClientRect();byHand=performance.now();wgo((e.clientX-b.left)/b.width)});wood.addEventListener('pointerdown',e=>{const b=wood.getBoundingClientRect();byHand=performance.now();wgo((e.clientX-b.left)/b.width)});
addEventListener('scroll',()=>{if(performance.now()-byHand<1500||calm.matches)return;const b=wood.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight)wgo(1.02-(innerHeight-b.top)/(innerHeight+b.height)*.85)},{passive:true});

/* commercial carpet tile: each one turns a quarter */
const sq=$('#squares'),turns=[];for(let i=0;i<16;i++){const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.setAttribute('aria-hidden','true');turns.push(0);b.addEventListener('click',()=>{turns[i]++;b.style.transform=`rotate(${turns[i]*90}deg)`});sq.append(b)}
const tb=$('#turn');tb.addEventListener('click',()=>{const on=tb.getAttribute('aria-pressed')!=='true';tb.setAttribute('aria-pressed',on);tb.textContent=on?'Lay them all one way':'Turn every other tile';[...sq.children].forEach((b,i)=>{const w=on&&((i%4)+(i>>2))%2?1:0;while(turns[i]%2!==w)turns[i]++;setTimeout(()=>b.style.transform=`rotate(${turns[i]*90}deg)`,calm.matches?0:((i%4)+(i>>2))*45)})});

/* menu, stand-in links and the form that sends nothing */
const m=$('.menu'),nv=$('#nav'),shut=()=>{m.setAttribute('aria-expanded','false');nv.classList.remove('on')};m.addEventListener('click',()=>{const o=m.getAttribute('aria-expanded')!=='true';m.setAttribute('aria-expanded',o);nv.classList.toggle('on',o)});addEventListener('keydown',e=>{if(e.key==='Escape'&&nv.classList.contains('on')){shut();m.focus()}});document.addEventListener('pointerdown',e=>{if(!e.target.closest('header'))shut()});nv.addEventListener('click',shut);
$('#form').addEventListener('submit',e=>{e.preventDefault();$('[role=status]',e.target).textContent='This is a design preview. Please contact The Flooring Gallery at 252-522-4081.'});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(size,160)});
})();
