(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('.inert').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const bg=$('.burger'),nv=$('#nav');const menu=o=>{nv.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu'};bg.onclick=()=>menu(!nv.classList.contains('open'));nv.addEventListener('click',e=>{if(e.target.closest('a:not(.inert)'))menu(false)});addEventListener('keydown',e=>{if(e.key=='Escape'&&nv.classList.contains('open')){menu(false);bg.focus()}});
new IntersectionObserver(([e])=>$('.phonebar').classList.toggle('on',!e.isIntersecting)).observe($('.hero'));

/* the garden: a white pencil drawing that turns into the real photo where it is watered */
const bed=$('#bed'),cv=$('#garden'),cx=cv.getContext('2d'),dv=$('#drops'),dx=dv.getContext('2d'),can=$('.can');
const FX={snap:[.8,.55],fountain:[.5,.5],gate:[.5,.5],stones:[.6,.5]};
let W=0,H=0,K=1,MW,MH,wet,m,t,md,name='snap',pics={},job=0,raf=0,last=0,vis=true,auto=null,done=false;
const mk=document.createElement('canvas'),mc=mk.getContext('2d'),ph=document.createElement('canvas'),pc=ph.getContext('2d'),sk=document.createElement('canvas'),sc=sk.getContext('2d'),mx=document.createElement('canvas'),xc=mx.getContext('2d');
const load=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u});
const get=n=>pics[n]||(pics[n]=Promise.all([load(`assets/d-${n}.webp`),load(`assets/g-${n}.webp`)]).catch(e=>{delete pics[n];throw e}));
const noise=(()=>{const N=64,a=Float32Array.from({length:N*N},()=>Math.random());return(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,s=q=>q*q*(3-2*q),g=(i,j)=>a[(j&63)*N+(i&63)];const p=s(u),q=s(v);return(g(X,Y)*(1-p)+g(X+1,Y)*p)*(1-q)+(g(X,Y+1)*(1-p)+g(X+1,Y+1)*p)*q}})();
let D,P;
function crop(c,im){const s=Math.max(W/im.width,H/im.height),w=im.width*s,h=im.height*s,x=Math.min(0,Math.max(W-w,W/2-w*FX[name][0])),y=Math.min(0,Math.max(H-h,H/2-h*FX[name][1]));c.drawImage(im,x,y,w,h)}
function size(keep){const r=bed.getBoundingClientRect(),old=keep&&wet?{wet,MW,MH}:null;W=Math.round(r.width);H=Math.round(r.height);K=Math.min(devicePixelRatio||1,1.5);if(W>1500)K=1;
 for(const c of[cv,ph,sk,mx]){c.width=W*K;c.height=H*K}dv.width=W;dv.height=H+170;MW=Math.ceil(W/2.5);MH=Math.ceil(H/2.5);mk.width=MW;mk.height=MH;md=mc.createImageData(MW,MH);wet=new Float32Array(MW*MH);m=new Float32Array(MW*MH);t=new Float32Array(MW*MH);
 if(old)for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)wet[y*MW+x]=m[y*MW+x]=old.wet[Math.min(old.MH-1,y*old.MH/MH|0)*old.MW+Math.min(old.MW-1,x*old.MW/MW|0)]}
function paint(){for(const[c,im]of[[pc,P],[sc,D]]){c.setTransform(K,0,0,K,0,0);c.clearRect(0,0,W,H);c.imageSmoothingQuality='high';crop(c,im)}
 // the drawing thins out toward the top of the sheet
 sc.globalCompositeOperation='destination-in';const g=sc.createLinearGradient(0,0,0,H*.3);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');sc.fillStyle=g;sc.fillRect(0,0,W,H);sc.globalCompositeOperation='source-over';
 // leaves come first, flowers open last
 mc.drawImage(ph,0,0,MW,MH);const d=mc.getImageData(0,0,MW,MH).data;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x,r=d[i*4],G=d[i*4+1],b=d[i*4+2],hi=Math.max(r,G,b),lo=Math.min(r,G,b),fl=hi>120&&(r>G+22||b>G+12||r>205&&G>195)?1:0,n=noise(x/9,y/9)*.6+noise(x/3,y/3)*.4,edge=Math.max(0,1-y/(MH*.17));t[i]=.1+n*.3+fl*.3+edge*(.35+n*.9)}}
function water(x,y,dt,big){const R=(big||Math.max(62,Math.min(120,W*.085)))/2.5,X=x/2.5,Y=y/2.5;for(let j=Math.max(0,Y-R*1.25|0);j<Math.min(MH,Y+R*1.25);j++)for(let i=Math.max(0,X-R|0);i<Math.min(MW,X+R);i++){const q=((i-X)/R)**2+((j-Y)/(R*1.25))**2;if(q<1)wet[j*MW+i]=Math.min(1,wet[j*MW+i]+dt*2.6*(1-q))}}
let drops=[],aim=null,hot=0,cxp=0,cyp=0;
function draw(){const px=md.data;let live=false,sum=0;for(let i=0;i<m.length;i++){const w=wet[i];if(m[i]<w-.004){m[i]+=(w-m[i])*g1;live=true}sum+=w;let a=(m[i]*1.12-t[i])*5.5;px[i*4+3]=a<=0?0:a>=1?255:a*a*(3-2*a)*255}
 mc.putImageData(md,0,0);xc.setTransform(1,0,0,1,0,0);xc.globalCompositeOperation='copy';xc.imageSmoothingEnabled=true;xc.drawImage(mk,0,0,mx.width,mx.height);xc.globalCompositeOperation='source-in';xc.drawImage(ph,0,0);
 cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(sk,0,0);cx.drawImage(mx,0,0);cover=sum/m.length;return live}
let g1=.05,cover=0;
const btn=$('#all');
function frame(now){raf=0;const dt=Math.min(.05,(now-last)/1000||.016);last=now;g1=1-Math.exp(-dt*2.6);
 if(auto){auto.t+=dt/auto.d;const u=auto.t;if(u>=1){auto=null;hot=0}else{const p=auto.path(u);aim=p;hot=.15}}
 if(done){for(let i=0;i<wet.length;i++)if(wet[i]<1.02){const x=i%MW,front=(now-done)/1100*MW*1.3-Math.abs(x-MW*fx0);if(front>0)wet[i]=Math.min(1.3,wet[i]+dt*2.4)}if(now-done>2600)done=false}
 hot=Math.max(0,hot-dt);const on=aim&&hot>0;if(on){water(aim[0],aim[1],dt);for(let k=0;k<3;k++){const a=(Math.random()-.5)*Math.min(100,W*.13);drops.push({x:cxp+(Math.random()-.5)*16,y:cyp+(Math.random()-.5)*10,vx:(aim[0]+a-cxp)/.36,vy:20+Math.random()*50,e:aim[1]+(Math.random()-.4)*60})}}
 if(aim){const cw=can.clientWidth,off=[cw*.62,cw*1.0];const tx=aim[0]+off[0]*.55,ty=aim[1]-off[1];cxp=tx-cw*.18+2;cyp=ty+cw*.52;can.style.transform=`translate(${tx-cw*.02}px,${ty}px)`}
 can.classList.toggle('on',!!(on||over));
 dx.clearRect(0,0,W,H+170);if(drops.length){dx.strokeStyle='rgba(214,240,255,.85)';dx.lineWidth=1.8;dx.lineCap='round';dx.beginPath();for(const d of drops){d.vy+=1500*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;dx.moveTo(d.x,d.y+170);dx.lineTo(d.x-d.vx*.016,d.y+170-d.vy*.016)}dx.stroke();drops=drops.filter(d=>d.y<d.e&&d.y<H)}
 const live=draw();if(cover>.8&&!done&&!full){full=true;finish()}
 if((live||on||auto||done||drops.length)&&vis)raf=requestAnimationFrame(frame)}
let over=false,full=false,fx0=.5;const go=()=>{if(!raf&&vis&&P){last=performance.now();raf=requestAnimationFrame(frame)}};
function finish(){done=performance.now();fx0=aim?aim[0]/W:.5;full=true;btn.textContent='Draw it again';if(calm){wet.fill(1.3);m.fill(1.3);done=false}go()}
function intro(){if(calm){for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){const v=Math.max(0,Math.min(1,(i/MW-.42)*6));wet[j*MW+i]=m[j*MW+i]=v}draw();return}
 const s=W<700;auto={t:0,d:s?3.2:4.2,path:u=>[W*(.97-u*(s?.5:.44)),H*(.5+.3*Math.sin(u*Math.PI*(s?5:6)))]};go()}
async function show(n){const id=++job;name=n;$$('.gs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==n));try{const[d,p]=await get(n);if(id!=job)return;D=d;P=p;full=false;done=false;drops=[];btn.textContent='Water all of it';size();paint();draw();intro()}catch(e){}}
$$('.gs button').forEach(b=>b.onclick=()=>show(b.dataset.g));
btn.onclick=()=>{auto=null;if(full){full=false;done=false;wet.fill(0);m.fill(0);btn.textContent='Water all of it';draw();intro()}else finish()};
const at=e=>{const r=bed.getBoundingClientRect();auto=null;aim=[e.clientX-r.left,Math.max(10,Math.min(H-6,e.clientY-r.top))];hot=.14;go()};
bed.addEventListener('pointermove',e=>{over=e.pointerType!='touch';at(e)});bed.addEventListener('pointerdown',e=>{at(e);hot=.6});bed.addEventListener('pointerleave',e=>{if(e.pointerType=='touch')return;over=false;hot=0;go();if(!raf)can.classList.remove('on')});
bed.addEventListener('keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!k)return;e.preventDefault();auto=null;aim=aim||[W/2,H/2];aim=[Math.max(0,Math.min(W,aim[0]+k[0]*W*.035)),Math.max(10,Math.min(H-6,aim[1]+k[1]*H*.12))];hot=.35;go()});
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)go()}).observe(bed);
let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(()=>{const r=bed.getBoundingClientRect();if(P&&(Math.round(r.width)!=W||Math.round(r.height)!=H)){size(true);paint();draw();go()}},120)}).observe(bed);
show('snap');

/* twenty rows */
const li=$$('#rows li');let cur=0;const open=(i,f)=>{i=(i+li.length)%li.length;li[cur].classList.remove('on');$('button',li[cur]).setAttribute('aria-expanded','false');cur=i;const l=li[i],b=$('button',l),s=$('.strip',l);l.classList.add('on');b.setAttribute('aria-expanded','true');requestAnimationFrame(()=>{s.scrollLeft=(s.scrollWidth-s.clientWidth)*.5});if(f)b.focus({preventScroll:true})};
li.forEach((l,i)=>{const b=$('button',l);b.onclick=()=>i!=cur&&open(i);b.onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();open(cur+d,1)}}});$('#prev').onclick=()=>open(cur-1);$('#next').onclick=()=>open(cur+1);$('.strip',li[0]).scrollLeft=400;

/* the yard plan */
const ck=$$('.pick input'),n=$('#n'),msg=$('#msg');let wrote='';const plan=()=>{const on=ck.filter(c=>c.checked);ck.forEach(c=>$(`[data-lay="${c.dataset.i}"]`).classList.toggle('on',c.checked));n.textContent=on.length;$('#ask').firstChild.textContent=on.length?'Ask about these ':'Ask us what you need ';n.hidden=!on.length;n.style.display=on.length?'':'none';
 const s=on.length?'I would like to talk about: '+on.map(c=>c.value).join(', ')+'.':'';if(msg.value==wrote)msg.value=wrote=s};ck.forEach(c=>c.onchange=plan);plan();

/* customers */
const wb=$$('.who button'),qb=$$('.q blockquote');wb.forEach((b,i)=>b.onclick=()=>{wb.forEach((x,j)=>x.setAttribute('aria-pressed',i==j));qb.forEach((x,j)=>x.hidden=i!=j)});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#out').textContent='This is a design preview. Please contact Outdoor Creations at (910) 260-2151.'});
})();
