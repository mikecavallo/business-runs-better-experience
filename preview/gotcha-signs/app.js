(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg';
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),out=t=>1-Math.pow(1-t,4);
const anim=(ms,f,done)=>{if(still){f(1);done&&done();return}const t0=performance.now();(function k(n){const t=cl((n-t0)/ms,0,1);f(t);t<1?requestAnimationFrame(k):done&&done()})(t0)};
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
$('#f').addEventListener('submit',e=>{e.preventDefault();$('#note').textContent='This is a design preview. Please contact Gotcha Signs at 910-285-1100.'});

/* one set of words, everywhere */
let words='GOTCHA';const mc=document.createElement('canvas').getContext('2d');
const wide=(s,f)=>{mc.font=`100px ${f}`;return mc.measureText(s).width||1};
const DF="D,'Arial Black',Impact,sans-serif";
function setWords(v,from){words=(v.trim()||'GOTCHA').toUpperCase();const w=wide(words,DF);
 $$('.w').forEach(t=>{const fs=Math.min(+t.dataset.m,t.dataset.w/w*100);t.textContent=words;t.style.fontSize=fs+'px';t.setAttribute('y',+t.dataset.y+fs*.35)});
 $('#btext textPath').textContent=words;$$('[data-words]').forEach(i=>{if(i!==from)i.value=v.toUpperCase()});banner();plan()}
$$('[data-words]').forEach(i=>i.addEventListener('input',()=>{setWords(i.value,i);sewn=0;if(i.closest('.sew'))run()}));

/* hero: throw the ink */
const small=matchMedia('(max-width:1000px)');let sv,hit=new Set,busy=false,full=false;
const pick=()=>sv=small.matches?$('.sc-m'):$('.sc-d');
const rest=()=>{const[a,b,k]=sv.dataset.sling.split(',').map(Number);return{x:a,y:b-24*k,k}};
const pt=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse());return{x:p.x,y:p.y}};
function sling(x,y,show=true){const r=rest(),k=r.k,ax=53*k,ay=6*k;$('.blob',sv).setAttribute('transform',`translate(${x} ${y})`);$('.blob',sv).style.opacity=show?1:0;
 $('.bb',sv).setAttribute('d',`M${r.x+ax} ${r.y+ay}Q${x+30*k} ${y+20*k} ${x} ${y+30*k}`);$('.bf',sv).setAttribute('d',`M${r.x-ax} ${r.y+ay}Q${x-30*k} ${y+20*k} ${x} ${y+30*k}`)}
const cv=$('#fx'),cx=cv.getContext('2d');let drops=[],ticking=false;
function size(){const d=Math.min(devicePixelRatio||1,2),b=cv.getBoundingClientRect();cv.width=b.width*d;cv.height=b.height*d;cx.setTransform(d,0,0,d,0,0)}
const toPx=(x,y)=>{const m=sv.getScreenCTM(),b=cv.getBoundingClientRect();return[m.a*x+m.e-b.left,m.d*y+m.f-b.top,m.a]};
function spray(x,y,c){if(still)return;const[a,b,k]=toPx(x,y);for(let i=0;i<34;i++){const t=Math.random()*6.283,v=(180+Math.random()*720)*k;drops.push({x:a,y:b,vx:Math.cos(t)*v,vy:Math.sin(t)*v-260*k,r:(4+Math.random()*17)*k,l:1,c})}if(!ticking){ticking=true;last=performance.now();requestAnimationFrame(tick)}}
let last=0;function tick(n){const d=Math.min(.033,(n-last)/1000);last=n;cx.clearRect(0,0,cv.width,cv.height);for(const p of drops){p.vy+=1500*d;p.x+=p.vx*d;p.y+=p.vy*d;p.l-=d*1.25;if(p.l<=0)continue;cx.fillStyle=p.c;cx.beginPath();const s=Math.hypot(p.vx,p.vy)*.018;cx.ellipse(p.x,p.y,p.r*Math.min(1,p.l*2)+s*.4,p.r*Math.min(1,p.l*2),Math.atan2(p.vy,p.vx),0,7);cx.fill()}drops=drops.filter(p=>p.l>0);if(drops.length)requestAnimationFrame(tick);else{ticking=false;cx.clearRect(0,0,cv.width,cv.height)}}
const box=i=>{const e=$(`.color .it[data-i=${i}]`,sv),b=e.getBBox();return{x:b.x+b.width/2,y:b.y+b.height/2,w:b.width,h:b.height}};
function hole(x,y,s,ms){const u=document.createElementNS(NS,'use'),a=Math.random()*360;u.setAttribute('href','#sp');$('.holes',sv).append(u);anim(ms,t=>u.setAttribute('transform',`translate(${x} ${y}) rotate(${a}) scale(${Math.max(.01,s*out(t))})`))}
function cover(i,ms){const b=box(i),bh=i==='board'?312:b.h,by=i==='board'?b.y-b.h/2+156:b.y,g=document.createElementNS(NS,'g'),a=Math.random()*5-2.5;g.innerHTML=`<ellipse rx="${b.w*.7}" ry="${bh*.7}"/><rect x="${-b.w*.6}" y="${-bh*.62}" width="${b.w*1.2}" height="${bh*1.24}" rx="${bh*.3}"/><use href="#sp" transform="scale(${b.w*.0072+.5} ${bh*.0078+.5})"/>`;$('.holes',sv).append(g);anim(ms,t=>g.setAttribute('transform',`translate(${b.x} ${by}) rotate(${a}) scale(${Math.max(.01,out(t))})`))}
function wobble(i){$$(`.it[data-i=${i}]`,sv).forEach(e=>{e.classList.remove('hit');e.getBoundingClientRect();e.classList.add('hit')})}
const NM={board:'billboard',yard:'yard sign',tee:'shirt',cap:'hat'};
function mark(){$$('[data-hit]').forEach(b=>b.classList.toggle('in',hit.has(b.dataset.hit)))}
function land(x,y,want){const items=['yard','cap','tee','board'];const on=want||items.find(i=>{const b=box(i);return Math.abs(x-b.x)<b.w/2+14&&Math.abs(y-b.y)<b.h/2+14});
 spray(x,y,full?'#8FDCD0':'#F7941D');if(on)wobble(on);
 if(full){const g=document.createElementNS(NS,'use');g.setAttribute('href','#sp');g.setAttribute('fill','#8FDCD0');$('.extra',sv).append(g);const a=Math.random()*360;anim(260,t=>g.setAttribute('transform',`translate(${x} ${y}) rotate(${a}) scale(${1.15*out(t)+.01})`),()=>setTimeout(()=>anim(600,t=>g.setAttribute('opacity',1-t),()=>g.remove()),900));return}
 if(on&&!hit.has(on)){hit.add(on);cover(on,620);$('#stat').textContent=`Hit the ${NM[on]}. ${4-hit.size} left.`}else hole(x,y,small.matches?2:2.4,520);
 mark();if(hit.size===4){const s=sv;setTimeout(()=>{if(hit.size<4)return;full=true;spray(x,y,'#F7941D');hole(x,y,small.matches?70:54,900);setTimeout(()=>{if(hit.size===4)s.classList.add('full')},still?0:900)},still?0:480);$('#stat').textContent='All four are inked.'}}
function throwTo(x,y,want){if(busy)return;busy=true;const r=rest(),b=$('.blob',sv),up=Math.min(260,120+Math.abs(x-r.x)*.25);anim(480,t=>{const px=lerp(r.x,x,t),py=lerp(r.y,y,t)-up*Math.sin(Math.PI*t);sling(r.x,r.y+Math.sin(t*22)*12*(1-t));b.setAttribute('transform',`translate(${px} ${py}) rotate(${t*420}) scale(${lerp(1.1,.75,t)})`)},()=>{land(x,y,want);sling(r.x,r.y,false);setTimeout(()=>{busy=false;b.style.transition='opacity .25s';sling(r.x,r.y)},still?0:260)})}
$$('[data-hit]').forEach(b=>b.addEventListener('click',()=>{const c=box(b.dataset.hit);throwTo(c.x,c.y,b.dataset.hit)}));
$('#reset').addEventListener('click',()=>{hit.clear();full=false;$$('.scene').forEach(s=>{s.classList.remove('full');$('.holes',s).replaceChildren()});mark();$('#stat').textContent='Everything is blank again.'});
let drag=null;
$$('.scene').forEach(s=>{
 s.addEventListener('pointerdown',e=>{if(busy||e.button)return;const g=e.target.closest('.sling');if(!g)return;e.preventDefault();s.setPointerCapture(e.pointerId);drag={id:e.pointerId,v:null};s.classList.add('pull');$$('.hint').forEach(h=>h.style.display='none')});
 s.addEventListener('pointermove',e=>{if(!drag)return;const r=rest(),p=pt(e);let dx=p.x-r.x,dy=p.y-r.y;const L=Math.hypot(dx,dy),mx=170;if(L>mx){dx*=mx/L;dy*=mx/L}sling(r.x+dx,r.y+dy);const vb=sv.viewBox.baseVal,f=small.matches?5.6:6.4;
  const tx=cl(r.x-dx*f,40,vb.width-40),ty=cl(r.y-dy*f*.75-60,vb.height*(small.matches?.45:.12),vb.height-30);drag.v=L>26?{x:tx,y:ty}:null;$('.aim',sv).setAttribute('opacity',drag.v?1:0);$('.tgt',sv).setAttribute('transform',`translate(${tx} ${ty})`);const up=Math.min(260,120+Math.abs(tx-r.x)*.25);$('.arc',sv).setAttribute('d',`M${r.x} ${r.y}Q${(r.x+tx)/2} ${(r.y+ty)/2-up*2} ${tx} ${ty}`)});
 const end=e=>{if(!drag)return;const v=drag.v;drag=null;s.classList.remove('pull');$('.aim',sv).setAttribute('opacity',0);const r=rest();if(v&&e.type==='pointerup')throwTo(v.x,v.y);else sling(r.x,r.y)};
 s.addEventListener('pointerup',end);s.addEventListener('pointercancel',end);
 s.addEventListener('click',e=>{if(e.target.closest('.sling'))return;const i=e.target.closest('.it');if(i){const c=box(i.dataset.i);throwTo(c.x,c.y,i.dataset.i)}})});
function setup(){pick();size();const r=rest();sling(r.x,r.y);if(hit.size===4){sv.classList.add('full')}else if(hit.size&&!$('.holes',sv).children.length)hit.forEach(i=>cover(i,1))}

/* the banner */
const ban=$('#ban'),rope=$('#rope');let h=1,hv=0,goal=0,W=1440,HH=620,mine=false,brun=false;
function banner(){const w=W,H=HH,m=w<700,lx=m?26:w*.083,rx=w-lx,bw=rx-lx-(m?16:60),x0=(w-bw)/2,x1=x0+bw,bh=m?H*.4:H*.44,sag=lerp(m?70:150,m?26:46,h),top=lerp(H-bh-sag-24,m?64:70,h),q=y=>`${x0} ${y}Q${w/2} ${y+sag*2} ${x1} ${y}`,T=m?18:30;
 $('#bcloth').setAttribute('d',`M${q(top)}L${x1} ${top+bh}Q${w/2} ${top+bh+sag*2} ${x0} ${top+bh}z`);
 const i=m?12:24,k=y=>`M${x0+i} ${y}Q${w/2} ${y+sag*2*.97} ${x1-i} ${y}`;$('#bhem').setAttribute('d',k(top+i+4)+k(top+bh-i));$('#bhem').setAttribute('stroke-width',m?6:12);
 const fs=Math.min(bh*.82,bw*.86/wide(words,DF)*100);$('#btext').setAttribute('font-size',fs);$('#btext').style.letterSpacing='.01em';$('#bline').setAttribute('d',`M${q(top+bh/2+fs*.36)}`);
 $('#r1').setAttribute('d',`M${lx} ${T}L${x0+4} ${top+6}`);$('#r2').setAttribute('d',`M${rx} ${T}L${x1-4} ${top+6}`);const ry=lerp(m?120:140,H-(m?86:110),h),hx=m?w-46:rx+Math.min(54,(w-rx)*.42);$('#r3').setAttribute('d',`M${rx} ${T}Q${hx} ${T} ${hx} ${T+30}V${ry}`);rope.style.transform=`translate(${hx}px,${ry}px)`;
 $$('.lad').forEach((l,n)=>l.setAttribute('transform',`translate(${n?rx:lx} ${T-10}) scale(${m?.5:1} ${(H-T)/634})`));
 const s=lerp(.2,1,h);$('#bshade').setAttribute('d',`M${x0+40*s} ${H-10}Q${w/2} ${H+10} ${x1-40*s} ${H-10}Q${w/2} ${H-26} ${x0+40*s} ${H-10}z`);rope.setAttribute('aria-valuenow',Math.round(cl(h,0,1)*100))}
function bstep(){hv+=(goal-h)*.05;hv*=.86;h+=hv;if(Math.abs(hv)<.0004&&Math.abs(goal-h)<.001){h=goal;hv=0;brun=false;banner();return}banner();requestAnimationFrame(bstep)}
const raise=g=>{goal=cl(g,0,1);if(still){h=goal;banner();return}if(!brun){brun=true;requestAnimationFrame(bstep)}};
function bsize(){const b=$('#rig').getBoundingClientRect();W=b.width;HH=b.height;ban.setAttribute('viewBox',`0 0 ${W} ${HH}`);banner()}
let ry0=null;rope.addEventListener('pointerdown',e=>{rope.setPointerCapture(e.pointerId);ry0={y:e.clientY,h:goal};mine=true});rope.addEventListener('pointermove',e=>{if(ry0)raise(ry0.h+(e.clientY-ry0.y)/(HH-240))});['pointerup','pointercancel'].forEach(t=>rope.addEventListener(t,()=>ry0=null));
rope.addEventListener('keydown',e=>{const d={ArrowDown:.1,ArrowRight:.1,ArrowUp:-.1,ArrowLeft:-.1,Home:-1,End:1}[e.key];if(d){e.preventDefault();mine=true;raise(goal+d)}});

/* the hat: satin stitches worked out from the letters */
const hat=$('#hat'),sc=$('#st'),sx=sc.getContext('2d'),nd=$('#needle');let st=[],sewn=0,sewing=false,hw=0,hh=0;
function plan(){hw=hat.clientWidth;hh=hat.clientHeight;if(!hw)return;const d=Math.min(devicePixelRatio||1,2);sc.width=hw*d;sc.height=hh*d;sx.setTransform(d,0,0,d,0,0);
 const u=hw/460,mw=250*u,font="600 100px T,Arial,sans-serif";mc.font=font;const fs=Math.min(74*u,mw/(mc.measureText(words).width+words.length*8)*100),o=document.createElement('canvas'),R=2;o.width=hw*R;o.height=hh*R;const c=o.getContext('2d',{willReadFrequently:true});c.scale(R,R);c.font=`600 ${fs}px T,Arial,sans-serif`;c.textBaseline='alphabetic';
 const gap=fs*.08,tw=c.measureText(words).width+gap*(words.length-1);let x=hw/2-tw/2;const by=hh*.445+fs*.34;for(const ch of words){c.fillText(ch,x,by);x+=c.measureText(ch).width+gap}
 st=[];const D=c.getImageData(0,0,o.width,o.height).data,step=Math.max(1.5,u*1.25),mx=14*u;let n=0;
 for(let px=hw/2-tw/2;px<hw/2+tw/2;px+=step){n++;const X=Math.round(px*R);let s=-1;for(let y=Math.round((by-fs)*R);y<(by+fs*.4)*R;y++){const on=D[(y*o.width+X)*4+3]>120;if(on&&s<0)s=y;if((!on||y>=(by+fs*.4)*R-1)&&s>=0){let a=s/R,b=y/R;s=-1;if(b-a<1.2)continue;const off=b-a>mx?((n%3)/3)*mx:0;let p=a;while(p<b-.4){const q=Math.min(b,p+(p===a&&off?off:mx));st.push([px,p,px+step*.9,q,n]);p=q}}}}
 paint(true)}
const TH=['#FDB13F','#F7941D','#FFC467'];let done=0;
function paint(all){if(all){sx.clearRect(0,0,hw,hh);done=0}const e=Math.round(sewn*st.length);if(e<done){sx.clearRect(0,0,hw,hh);done=0}const u=hw/460;sx.lineCap='round';for(;done<e;done++){const s=st[done];sx.strokeStyle='#B85C08';sx.lineWidth=1.9*u;sx.beginPath();sx.moveTo(s[0]-.5*u,s[1]+.5*u);sx.lineTo(s[2]-.5*u,s[3]+.7*u);sx.stroke();sx.strokeStyle=TH[(s[4]+done)%3];sx.lineWidth=1.3*u;sx.beginPath();sx.moveTo(s[0],s[1]);sx.lineTo(s[2],s[3]);sx.stroke()}
 const s=st[Math.min(e,st.length-1)]||[hw/2,hh/2,0,hh/2];nd.style.left=s[0]+'px';nd.style.top=s[3]+'px';nd.firstElementChild.setAttribute('transform',sewing?`translate(0 ${done%2?-14:0})`:'translate(0 -18)');$('#sewit').textContent=sewing?'Sewing':sewn>=1?'Sew it again':'Sew it'}
let sgoal=0;function run(to=1){if(sewn>=1)sewn=0;sgoal=to;if(still){sewn=to;paint();return}if(sewing)return;sewing=true;let l=performance.now();(function k(n){const d=(n-l)/1000;l=n;sewn=Math.min(sgoal,sewn+d/3.4);if(sewn>=sgoal)sewing=false;paint();if(sewing)requestAnimationFrame(k)})(l)}
$('#sewit').addEventListener('click',()=>run());
let sd=false;const sewTo=e=>{const b=hat.getBoundingClientRect(),x=e.clientX-b.left;let i=st.findIndex(s=>s[0]>x);if(i<0)i=x>hw/2?st.length:0;sewing=false;sewn=st.length?i/st.length:0;paint()};
hat.addEventListener('pointerdown',e=>{sd=true;hat.setPointerCapture(e.pointerId);sewTo(e)});hat.addEventListener('pointermove',e=>{if(sd)sewTo(e)});['pointerup','pointercancel'].forEach(t=>hat.addEventListener(t,()=>sd=false));

/* scrolling */
const pr=$('.print'),dr=$$('.drip');let q=false;
function scroll(){q=false;const v=innerHeight;if(!still){const b=pr.getBoundingClientRect();if(b.top<v&&b.bottom>0){const t=(v-b.top)/(v+b.height)-.5;pr.style.setProperty('--p1',(-t*120).toFixed(1)+'px');pr.style.setProperty('--p2',(-t*320).toFixed(1)+'px');pr.style.setProperty('--p3',(t*240).toFixed(1)+'px')}
 dr.forEach(d=>{const t=d.parentNode.getBoundingClientRect().top;if(t<v&&t>-200)d.style.transform=`scaleY(${cl(.35+(v-t)/v*.95,.35,1.25).toFixed(3)})`})}}
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(scroll)}},{passive:true});
let rw=0;addEventListener('resize',()=>{if(innerWidth===rw){size();return}rw=innerWidth;setup();bsize();plan()});rw=innerWidth;
if(!still){h=0;goal=0}
setup();bsize();setWords('GOTCHA');scroll();
if(document.fonts)Promise.all([document.fonts.load("100px D"),document.fonts.load("600 100px T")]).then(()=>setWords(words)).catch(()=>{});
const see=(el,f,th)=>new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();f()}},{threshold:th}).observe(el);
see($('#rig'),()=>{if(!mine)raise(.62)},.45);see(hat,()=>run(still?1:.52),.5);
if(still){hit=new Set(['board','yard','tee','cap']);full=true;sv.classList.add('full');mark()}
else setTimeout(()=>{if(!hit.size&&!drag){const c=box('board');throwTo(c.x,c.y,'board')}},700);
})();
