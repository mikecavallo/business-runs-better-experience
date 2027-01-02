document.fonts.load("600 40px Bai").catch(()=>{}).finally(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],css=c=>c.map(v=>Math.round(255*Math.pow(clamp(v,0,1),1/2.2))).join(' ');
const burger=$('.burger'),nav=$('#nav');burger.onclick=()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open'));
const shut=()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded',false)};nav.onclick=shut;addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
const N=LINES.length,LO=396,HI=710,tones=LINES.map(l=>tone(l[2]));

/* 1. What is in the vial */
const first=$('.first'),wall=$('#wall'),rack=$('#rack'),read=$('.read'),cap=$('#el');let chosen=2,base=[],strike=still?9:0,G={},W=0,follow;
const X=(w,W)=>((W<861?.05:.035)+(W<861?.89:.93)*(w-LO)/(HI-LO))*W;
LINES.forEach(([,n],i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.textContent=n;b.dataset.i=i;rack.append(b)});const B=[...rack.children];
function pick(i){chosen=i;cap.textContent=LINES[i][1]+' in the light.';B.forEach((b,k)=>{b.setAttribute('aria-checked',k===i);b.tabIndex=k===i?0:-1});document.documentElement.style.setProperty('--tint',css(tones[i]));read.style.opacity=0;follow?.light()}
const A=new Slide(rack,{n:N,at:2,unit:()=>-G.pitch,room:()=>hero,pick,tap:e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('#rack button');if(b)A.go(+b.dataset.i)}});
const sheet=(n,w,h,f)=>{const c=document.createElement('canvas');c.width=n*w;c.height=h;const x=c.getContext('2d');x.fillRect(0,0,c.width,h);x.fillStyle=x.strokeStyle='#fff';x.textAlign='center';for(let i=0;i<n;i++){x.save();x.translate(i*w,0);f(x,i);x.restore()}return c};
const hero=window.__hero=new Room(first,$('#c'),{
 labels:()=>sheet(N,404,256,(x,i)=>{x.font='600 142px Bai,sans-serif';x.fillText(LINES[i][0],202,140);x.font='600 46px Bai,sans-serif';x.fillText(LINES[i][1],202,210)}),
 size(w,H,b){W=w;const small=W<861,vh=small?clamp(H*.19,100,150):clamp(H*.235,150,215);first.style.setProperty('--vh',vh+'px');
  const t=b.top,a=wall.getBoundingClientRect(),k=rack.getBoundingClientRect(),g=$('.grip').getBoundingClientRect(),r=vh*.2;
  G={yA:a.top-t,yV:k.bottom-t,yT:k.top-t,yB:k.bottom-t-vh*.34,lip:g.height,r,pitch:small?Math.max(r*2.35,Math.min(W*.2,84)):Math.min(W*.115,r*4.4),hc:vh*.13,lh:1.62};
  base=LINES.map(([,,L])=>strip(W,L.map(([w,s])=>[X(w,W),rgb(w),s])));
  $('.scale').innerHTML=[400,450,500,550,600,650,700].map(w=>`<li style="left:${X(w,W)}px">${w}${w==550||!small?' nm':''}</li>`).join('');return G},
 step(dt){const m=A.step(dt);if(strike<2.2){strike+=dt;return true}return m},
 state(){const mix=LINES.map((_,i)=>{const q=Math.max(0,1-(Math.abs(i-A.pos)/.56)**2);return q*q*(3-2*q)}),s=Math.min(1,strike/.9);
  B.forEach((b,i)=>{b.style.width=G.pitch+'px';b.style.transform=`translateX(${W/2+(i-A.pos)*G.pitch-G.pitch/2}px)`});
  return{light:base.map((b,i)=>[b,mix[i],strike>2?null:strike]),mix,tint:[0,1,2].map(k=>tones.reduce((a,t,i)=>a+t[k]*mix[i]*s,0)),xs:LINES.map((_,i)=>W/2+(i-A.pos)*G.pitch),label:[0,1,2,3,4],cells:N,shift:W/2-A.pos*G.pitch,glowX:W/2}}});
rack.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&e.detail===0)A.go(+b.dataset.i)});
rack.addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(s){e.preventDefault();A.go(A.to+s);B[A.to].focus({preventScroll:true})}});
const near=x=>{let m=null;for(const[w,s]of LINES[chosen][2]){const l=X(w,W);if(s>.12&&(!m||Math.abs(l-x)<Math.abs(m[0]-x)))m=[l,w]}const ok=m&&Math.abs(m[0]-x)<46;read.style.opacity=ok?1:0;if(ok){read.textContent=m[1].toFixed(1)+' nm';read.style.left=clamp(m[0],44,W-44)+'px'}};
wall.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')near(e.clientX)});wall.addEventListener('click',e=>near(e.clientX));wall.addEventListener('pointerleave',()=>read.style.opacity=0);

/* 2. Follow the bottle */
const tr=$('.trace'),run=$('#run'),steps=$$('.steps li'),heads=steps.map(s=>$('button',s)),next=$('#next');let T={},TWd=0,st=[];
let TG=0;const SX=k=>TG+(TWd-2*TG)*(.1+.2*k),white=[.86,.95,1];
function pickStep(k){steps.forEach((s,i)=>{s.classList.toggle('now',i===k);heads[i].setAttribute('aria-pressed',i===k)});run.setAttribute('aria-valuenow',k+1);run.setAttribute('aria-valuetext',heads[k].textContent);next.textContent=k<4?'Next step':'Start again'}
const C=new Slide(run,{n:5,at:0,unit:()=>(TWd-2*TG)*.2,room:()=>trace,pick:pickStep,tap:e=>C.go(Math.round((e.clientX-tr.getBoundingClientRect().left-TG)/(TWd-2*TG)*5-.5))});
const tick=(x,a,b,s)=>{x.lineWidth=s*.24;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(a-s*.5,b);x.lineTo(a-s*.1,b+s*.4);x.lineTo(a+s*.6,b-s*.45);x.stroke()};
const trace=window.__trace=new Room(tr,$('#t'),{
 labels:()=>sheet(5,606,540,(x,i)=>{x.font='600 52px Bai,sans-serif';x.fillText(['Chain of custody','Reference no.','Lab section','Reviewed','Archived'][i],303,104);
  x.fillRect(122,136,362,5);for(let k=0;k<3;k++){x.fillRect(122,206+k*56,i>0&&k<3?[330,250,362][k]:362,3);if(k<3)x.fillRect(122,184+k*56,[150,96,124][k],9)}
  if(i>0){let p=122,z=7;while(p<484){z=(z*73+41)%101;const w=3+z%9;x.fillRect(p,368,w,84);p+=w+4+z%7}}else{x.globalAlpha=.55;x.strokeStyle='#fff';x.lineWidth=3;x.setLineDash([12,10]);x.strokeRect(122,368,362,84)}
  if(i>2){x.globalAlpha=1;x.setLineDash([]);x.fillStyle='#000';x.fillRect(372,166,130,160);x.strokeStyle='#fff';tick(x,436,244,88)}}),
 size(w,H,b){TWd=w;TG=parseFloat(getComputedStyle($('.follow')).paddingLeft);const small=w<861,t=b.top,k=run.getBoundingClientRect(),g=$('.sill').getBoundingClientRect(),vh=k.height*(small?.8:.74),r=Math.min(vh*.225,w*.096);
  T={yA:0-60,yV:k.bottom-t,yT:k.bottom-t-vh,yB:k.bottom-t-vh*.26,lip:g.height,r,pitch:(w-2*TG)*.2,hc:vh*.14,lh:1.98};follow.light(1);return T},
 step:dt=>C.step(dt),
 state(){const p=C.pos,on=k=>{const q=clamp((p-k+.62)/.5,0,1);return q*q*(3-2*q)},lab=Math.max(0,1-Math.abs(p-2)/.6),m=lab*lab*(3-2*lab),x=SX(p);
  steps.forEach((s,k)=>s.classList.toggle('lit',k<=p+.4));
  return{light:st.map((b,k)=>[b,Math.max(.13,on(k)*(k===2?1:.5+.5*Math.max(0,1-Math.abs(p-k))))]),mix:[m],tint:tones[chosen].map(v=>v*m),xs:[x],label:[clamp(Math.round(p),0,4)],cells:5,shift:SX(0)+(TWd-2*TG)*.1,glowX:x}}});
follow={light(all){if(!TWd)return;const mk=k=>k===2?strip(TWd,LINES[chosen][2].map(([w,s])=>[SX(2)+((w-553)/157)*TWd*.078,rgb(w),s*.8])):strip(TWd,[[SX(k),white,1.15,3.2]]);
 if(all===1)st=[0,1,2,3,4].map(mk);else st[2]=mk(2);trace.dirty=true;trace.kick?.()}};
heads.forEach((h,k)=>h.onclick=()=>C.go(k));next.onclick=()=>C.go(C.to<4?C.to+1:0);
run.addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(s){e.preventDefault();C.go(C.to+s)}});

steps.forEach((s,k)=>$('p',s).dataset.h=heads[k].textContent);
/* 3. Services: each one has its own line of light */
const rows=$$('.svc li'),beams=$('.beams'),WL=[422,447,471,492,514,546,581,606,650];
rows.forEach((r,i)=>{const c=css(rgb(WL[i])),x=6+i*11;r.style.setProperty('--c',c);r.style.setProperty('--x',x);const l=document.createElement('i');l.style.cssText=`--c:${c};--x:${x}`;beams.append(l)});
const lamp=i=>{rows.forEach((r,k)=>r.classList.toggle('on',k===i));[...beams.children].forEach((l,k)=>l.classList.toggle('on',k===i))};lamp(0);
rows.forEach((r,i)=>{r.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')lamp(i)});$('button',r).addEventListener('focus',()=>lamp(i));
 $('button',r).onclick=()=>{$('#msg').value='I would like to ask about: '+$('b',r).textContent;$('#area').value='General Information';$('#contact').scrollIntoView({behavior:still?'auto':'smooth'});$('#co').focus({preventScroll:true})}});
if(matchMedia('(hover:none),(max-width:860px)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)lamp(rows.indexOf(e.target))}),{rootMargin:'-46% 0px -50% 0px'});rows.forEach(r=>io.observe(r))}

/* 4. Instruments */
const tabs=$$('.inst button');tabs.forEach(b=>b.onclick=()=>{const open=b.getAttribute('aria-expanded')==='true',narrow=matchMedia('(max-width:860px)').matches;tabs.forEach(t=>t.setAttribute('aria-expanded',t===b&&!(open&&narrow)))});

/* 5. Clients: a lamp behind the shelf follows the hand */
const shelf=$('.shelf'),vials=$$('.shelf li');let mid=[],raf=0,lx=-999,ly=0;
const meas=()=>{const s=shelf.getBoundingClientRect();$$('.rail',shelf).forEach(r=>r.remove());const ys=new Set(vials.map(v=>Math.round(v.offsetTop+v.offsetHeight)));for(const y of ys){const r=document.createElement('li');r.className='rail';r.setAttribute('aria-hidden','true');r.style.top=y-2+'px';shelf.append(r)}mid=vials.map((v,i)=>{const b=v.getBoundingClientRect();v.style.setProperty('--c',css(rgb(425+235*((b.left-s.left+b.width/2)/s.width)).map(c=>.42+.58*c)));return[b.left-s.left+b.width/2,b.top-s.top+b.height/2]})};
const glow=()=>{raf=0;const R=matchMedia('(max-width:860px)').matches?120:210;vials.forEach((v,i)=>{const d=Math.hypot(mid[i][0]-lx,(mid[i][1]-ly)*.8)/R;v.style.setProperty('--g',Math.exp(-d*d*1.5).toFixed(3))});shelf.style.setProperty('--lx',lx+'px');shelf.style.setProperty('--ly',ly+'px')};
const aim=(x,y)=>{lx=x;ly=y;if(!raf)raf=requestAnimationFrame(glow)};
shelf.addEventListener('pointermove',e=>{const s=shelf.getBoundingClientRect();aim(e.clientX-s.left,e.clientY-s.top)});shelf.addEventListener('pointerdown',e=>{const s=shelf.getBoundingClientRect();aim(e.clientX-s.left,e.clientY-s.top)});
new ResizeObserver(()=>{meas();const s=shelf.getBoundingClientRect();aim(s.width*.3,s.height*.27)}).observe(shelf);
if(matchMedia('(hover:none)').matches&&!still)addEventListener('scroll',()=>{const s=shelf.getBoundingClientRect();if(s.top<innerHeight&&s.bottom>0)aim(s.width*(.5+.32*Math.sin((innerHeight*.5-s.top)/150)),innerHeight*.5-s.top)},{passive:true});

/* 6. Preview form: nothing is sent or kept */
$('form').onsubmit=e=>{e.preventDefault();const o=$('#sent');o.textContent='This is a design preview. Please contact PAR Laboratories at (888) 588-8330.';o.classList.add('on')};

pick(2);pickStep(0);

if(!hero.gl)first.classList.add('nogl');if(!trace.gl){tr.classList.add('nogl');pickStep(2)}
window.__par={A,C};
});
