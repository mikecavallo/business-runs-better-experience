(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=matchMedia('(max-width:820px)');
/* line-up */
const hero=$('#hero'),grip=$('#grip'),name=$('#piece');
const spots=[[0,'Safe'],[.158,'Phonograph'],[.215,'Trunk'],[.385,'Console radio'],[.45,'Leather armchair'],[.588,'Sewing machine'],[.715,'Tub chair'],[.875,'Slant-front desk']];
let v=.5,raf=0;const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const row=$('.now .row'),rw=()=>row.offsetWidth;
function paint(){
  const W=hero.clientWidth,R=rw();
  if(phone.matches){hero.style.setProperty('--x',W/2+'px');hero.style.setProperty('--p',(.5-v)*R+'px')}
  else{hero.style.setProperty('--x',v*W+'px');hero.style.setProperty('--p','0px')}
  const at=phone.matches?v:((v*W-W/2)/R+.5);let n=spots[0][1];for(const s of spots)if(at>=s[0])n=s[1];
  if(name.textContent!==n)name.textContent=n;
  const pc=Math.round(v*100);grip.setAttribute('aria-valuenow',pc);grip.setAttribute('aria-valuetext',pc+' percent restored, line at the '+n.toLowerCase());
}
const lim=n=>{const m=phone.matches?.04:Math.min(.12,122/hero.clientWidth);return clamp(n,m,1-m)};
function go(t,ms=420){cancelAnimationFrame(raf);t=lim(t);if(still){v=t;return paint()}const a=v,s=performance.now();const f=now=>{const k=clamp((now-s)/ms,0,1),e=1-Math.pow(1-k,3);v=a+(t-a)*e;paint();if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
let d=null;
hero.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('a'))return;cancelAnimationFrame(raf);d={x:e.clientX,v,moved:false,grip:!!e.target.closest('.grip'),t:e.timeStamp,lx:e.clientX,vel:0};hero.setPointerCapture(e.pointerId)});
hero.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;if(Math.abs(dx)>4)d.moved=true;if(!d.moved)return;const dt=Math.max(1,e.timeStamp-d.t);d.vel=.6*d.vel+.4*(e.clientX-d.lx)/dt;d.lx=e.clientX;d.t=e.timeStamp;
  v=lim(phone.matches?(d.grip?d.v+dx/hero.clientWidth:d.v-dx/rw()):d.v+dx/hero.clientWidth);paint()});
const up=e=>{if(!d)return;const o=d;d=null;if(!o.moved&&e.type==='pointerup'&&!o.grip){const r=hero.getBoundingClientRect(),x=e.clientX-r.left;go(phone.matches?v+(x-r.width/2)/rw():x/r.width)}
  else if(o.moved&&phone.matches&&!o.grip&&Math.abs(o.vel)>.15&&e.type==='pointerup')go(v-o.vel*180/rw(),520)};
hero.addEventListener('pointerup',up);hero.addEventListener('pointercancel',up);
grip.addEventListener('keydown',e=>{const k={ArrowRight:.05,ArrowUp:.05,ArrowLeft:-.05,ArrowDown:-.05,PageUp:.2,PageDown:-.2}[e.key];if(k){e.preventDefault();go(v+k,220)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='End'?1:0)}});
addEventListener('resize',()=>{v=lim(v);paint()});
if(still||location.hash){v=.52;paint()}else{v=lim(phone.matches?.3:.04);paint();const im=[...hero.querySelectorAll('img')];Promise.all(im.map(i=>i.decode().catch(()=>{}))).then(()=>setTimeout(()=>go(.52,1500),250))}

/* tabs helper: arrows move, click selects */
function tabs(box,items,make,pick,start){
  const bs=items.map((it,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');make(b,it);b.onclick=()=>set(i);box.append(b);return b});
  box.addEventListener('keydown',e=>{const i=bs.indexOf(document.activeElement),k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(i<0||!k)return;e.preventDefault();const n=(i+k+bs.length)%bs.length;bs[n].focus();set(n)});
  let cur=-1;function set(i){if(i===cur)return;bs.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});const first=cur<0;cur=i;pick(items[i],first,bs[i])}
  set(start||0)}
/* pairs */
const P=[['barrel','Barrel chairs',756,532,756,480],['trunk','Trunk',361,285,390,285],['safe','Victor safe',375,499,375,499],['chair','Leather armchair and ottoman',393,602,357,602],['phono','Phonograph',346,655,404,661],['radio','Console radio',377,471,376,471],['sew','Minnesota sewing machine',360,470,391,470],['desk','Slant-front desk',379,395,756,1017],['table','Dining table',756,499,756,504],['tub','Tub chair',376,250,376,250]];
const pair=$('#pair'),pa=$('#pa'),pb=$('#pb');
tabs($('#pick'),P,(b,p)=>{b.setAttribute('aria-label',p[1]);b.title=p[1];const i=new Image;i.src='assets/'+p[0]+'-thumb.webp';i.alt='';b.append(i)},(p,first,btn)=>{
  const put=()=>{pair.classList.toggle('wide',p[2]>p[3]);pair.classList.toggle('full',p[2]>700);[[pa,'before',2,'as it arrived'],[pb,'after',4,'restored']].forEach(([im,s,o,t])=>{im.width=p[o];im.height=p[o+1];im.style.width=Math.round(p[o]*(p[o+1]<400?1.4:1))+'px';im.style.aspectRatio=p[o]+'/'+p[o+1];im.src='assets/'+p[0]+'-'+s+'.webp';im.alt=p[1]+', '+t})};
  if(first)return put();
  if(phone.matches){const b=btn.parentNode;b.scrollTo({left:btn.offsetLeft-b.clientWidth/2+48,behavior:still?'auto':'smooth'})}
  pair.classList.add('sw');setTimeout(()=>{put();Promise.all([pa.decode(),pb.decode()]).catch(()=>{}).then(()=>pair.classList.remove('sw'))},still?0:240)});
/* what happened */
const W=[['It got wet.','Water','Water damaged areas are restored to match the rest of the piece. In severe cases, the whole piece may need to be replicated.','It got wet.'],
['It smells of smoke.','Odor','Smoke, mold or mildew may take a general cleaning and possibly an ozone treatment. Severe damage could mean stripping and refinishing.','It smells of smoke.'],
['It was in a fire.','Fire','Where a section has to be replaced, we take care to use like wood, matched for age, grain and color.','It was in a fire.'],
['A leg broke off.','Breaks','We repair broken joints and legs, cracks and scuffs. A missing finial can be replicated and matched to your piece.','A leg broke off.'],
['The leather split.','Upholstery','We offer options for any level of repair or upholstery, so there are no surprises.','The leather split.'],
['The cane gave out.','Caning and rushing','Hand caning, pressed or pre-woven cane, fiber rush, weave and wicker. Rush can be replaced using traditional hand-weaving methods.','The cane gave out.'],
['The movers dropped it.','Moving and insurance claims','We have a long record of representing customers in damage claims, and we know how to deal with moving and insurance companies.','The movers dropped it.']];
const an=$('#answer');let woe='';
tabs($('#woes'),W,(b,w)=>b.textContent=w[0],(w,first)=>{const put=()=>{$('#at').textContent=w[1];$('#ap').textContent=w[2];woe=w[3];an.classList.remove('sw')};if(first)return put();an.classList.add('sw');setTimeout(put,still?0:200)});
const msg=$('textarea');let auto='';
const fill=t=>{if(!msg.value||msg.value===auto){msg.value=auto=t}};
$('#ab').onclick=()=>fill(woe+' ');
/* finish test */
const T={oil:{n:'First drop',t:'Rub in a few drops of boiled linseed oil.',p:'What does the wood do?',left:['oil','poly','lac','she','var'],o:[['It soaks in','=oil'],['It beads up','ace']]},
ace:{n:'Second drop',t:'It has a hard finish. Now rub acetone over one spot, in gentle circles.',p:'What happens to the finish?',left:['poly','lac','she','var'],o:[['It sheds the acetone like water','=poly'],['It dissolves in about 30 seconds','=lac'],['It turns to a sticky gel after a minute or two','alc']]},
alc:{n:'Third drop',t:'Shellac or varnish, then. Try a few drops of denatured alcohol.',p:'How fast does it react?',left:['she','var'],o:[['It dissolves quickly','=she'],['It reacts slowly','=var']]}};
const R={oil:['An oil finish.','Oils have been used for hundreds of years. They tend to yellow with age and usually need several applications.'],poly:['Polyurethane.','Very tough and resistant to scratching. Repair and stripping is not for the amateur.'],lac:['Lacquer.','Used for over 100 years and seen in many antiques. It is durable, and can be touched up fairly easily.'],she:['Shellac.','The finish behind French polishing: many thin coats, rubbed on by hand with a pad.'],var:['Varnish.','A labor-intensive finish of many slow-drying coats. The original kind is seldom used now.']};
const so=$('#so'),names=[...document.querySelectorAll('#names li')],mark=l=>names.forEach(n=>{n.classList.toggle('out',!l.includes(n.dataset.k));n.classList.toggle('won',l.length===1&&l[0]===n.dataset.k)});
function show(k){const s=T[k];mark(s.left);$('#sn').textContent=s.n;$('#st').textContent=s.t;$('#sp').textContent=s.p;so.textContent='';
  s.o.forEach(([l,nx])=>{const b=document.createElement('button');b.type='button';b.textContent=l;b.onclick=()=>{nx[0]==='='?end(nx.slice(1)):show(nx);foc()};so.append(b)})}
function foc(){const b=so.querySelector('button,a');b&&b.focus({preventScroll:true})}
function end(k){const r=R[k];mark([k]);$('#sn').textContent='It is most likely';$('#st').textContent=r[0];$('#sp').textContent=r[1];so.textContent='';const a=document.createElement('a');a.className='btn';a.href='#contact';a.textContent='Ask the shop to look at it';a.onclick=()=>fill('I think the finish is '+r[0].replace(/^An? /,'an ').replace('Polyurethane','polyurethane').replace('Lacquer','lacquer').replace('Shellac','shellac').replace('Varnish','varnish')+' ');const b=document.createElement('button');b.type='button';b.className='again';b.textContent='Start the test again';b.onclick=()=>{show('oil');foc()};so.append(a,b)}
show('oil');
/* strip */
const s=$('#strip'),pv=$('#prev'),nx=$('#next'),upd=()=>{pv.disabled=s.scrollLeft<8;nx.disabled=s.scrollLeft>s.scrollWidth-s.clientWidth-8};
pv.onclick=()=>s.scrollBy({left:-s.clientWidth*.7,behavior:still?'auto':'smooth'});nx.onclick=()=>s.scrollBy({left:s.clientWidth*.7,behavior:still?'auto':'smooth'});s.addEventListener('scroll',upd,{passive:true});addEventListener('load',upd);upd();
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#done').textContent='This is a design preview. Please contact Master Craftsmen Services at 910-793-5945.'});
})();
