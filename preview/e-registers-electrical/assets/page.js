const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,PW=590,PH=1350;
const LI='Lighting',RC='Receptacles and circuits',PS='Panel or service changeout',TR='Troubleshooting';
// number:[handle x,y,w,h on the photo, name written on the label, what they do, light channel]
const B={11:[227,12,21,43,'Circuit 11',TR],13:[226,81,24,43,'Refrigerator',RC],15:[227,151,23,42,'Kitchen',LI,0],17:[226,225,23,39,'Small appliances',RC,3],19:[229,296,22,40,'Circuit 19',TR],21:[230,372,21,38,'Bedroom receptacles',RC],23:[230,439,20,36,'Dining',RC],25:[232,508,20,34,'Circuit 25',RC],27:[233,574,20,34,'Washer',RC],29:[228,637,28,111,'Water heater',PS],33:[225,770,29,117,'Dryer',PS],37:[225,904,28,118,'Range',PS,2],
24:[342,443,16,34,'Dining lights',LI,1],26:[342,513,16,34,'Bedroom 3 receptacles',RC],28:[342,581,16,34,'Bath heater',RC],30:[342,648,16,34,'Spare bath heater',RC],32:[341,714,16,34,'Dishwasher',RC],34:[341,782,16,34,'Small appliances',RC],36:[341,847,16,35,'Spare',RC],38:[335,908,24,115,'HVAC',PS],0:[326,1168,32,56,'Main breaker',PS]};
const ASK={[LI]:'lighting',[RC]:'receptacles',[PS]:'a panel changeout',[TR]:'troubleshooting'};
const st={},el={},L=[0,0,0,0],T=[0,0,0,0],hit=[0,0,0,0],F=[.5,.6,0];let room=null,raf=0,last=0;
for(const k in B)st[k]=k!=='15'&&k!=='17';st[0]=false;
const pc=(v,t)=>v/t*100+'%';
for(const n of Object.keys(B).sort((a,b)=>(a==0)-(b==0)||a-b)){const[x,y,w,h]=B[n],b=document.createElement('button'),two=h>100,m=n==='0',odd=n%2;
 const bx=m?190:odd?0:315,bw=m?240:odd?280:275,by=m?1120:two?y-8:y+h/2-35,bh=m?215:two?h+18:70;
 b.type='button';b.className='br'+(m?' main':'');b.setAttribute('role','switch');b.setAttribute('aria-label',B[n][4]);b.style.cssText=`left:${pc(bx,PW)};top:${pc(by,PH)};width:${pc(bw,PW)};height:${pc(bh,PH)}`;
 const i=document.createElement('i');i.style.cssText=`left:${pc(x-bx,bw)};top:${pc(y-by,bh)};width:${pc(w,bw)};height:${pc(h,bh)};background-size:${PW/w*100}% ${PH/h*100}%;background-position:${x/(PW-w)*100}% ${y/(PH-h)*100}%`;b.append(i);b.onclick=()=>flip(n);$('pan').append(b);el[n]=b;paint(n)}
function paint(n){const w=B[n][2],d=n==='0'?-158:n%2?-66:138;el[n].setAttribute('aria-checked',st[n]);el[n].firstChild.style.transform=st[n]?'none':`translateX(${n==='0'?-158:B[n][3]>100?(n%2?-42:75):d}%)`}
function lamp(){for(const k in B){const c=B[k][6];if(c!=null){const v=st[0]&&st[k]?1:0;if(v!==T[c]){T[c]=v;hit[c]=performance.now()+(v&&k!==String(cur)?c*110:0)}}}$('hero').classList.toggle('off',!st[0]);wake()}
let cur='15';
function say(n){cur=n;const[, , , ,name,job]=B[n];const s=$('tag'),z=s.offsetWidth/(n==='0'?250:118),y=n==='0'?1155:B[n][1]+B[n][3]/2-(B[n][3]>100?72:36)-(n%2?0:7),x=n==='0'?186:n%2?2:472;s.style.backgroundSize=PW*z+'px '+PH*z+'px';s.style.backgroundPosition=`${-x*z}px ${-y*z}px`;
 $('ct').textContent=name+(st[n]?' on':' off');const off=!st[0];$('cp').textContent=off?(n==='0'?'You have a flashlight. Look around, or flip it back on.':'Flip the main breaker first.'):n==='0'?'Everything runs through this one.':'';const a=$('ask');a.hidden=off||n==='0';a.textContent='Ask about '+ASK[job];a.dataset.job=job}
function flip(n){st[n]=!st[n];document.querySelector('.hint')?.classList.remove('hint');clearTimeout(ht);paint(n);lamp();say(n)}
let ht=0;
function wake(){if(!raf&&room){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(t){const dt=Math.min(.05,Math.max(0,(t-last)/1000));last=t;let busy=false;
 for(let i=0;i<4;i++){const a=(t-hit[i])/1000;let g=T[i];if(a<0)g=L[i];const r=RM?1:1-Math.exp(-dt*(g?7:16));L[i]+=(g-L[i])*r;if(Math.abs(g-L[i])>.002)busy=true;else L[i]=g;if(a<0)busy=true}
 const f=st[0]?0:1;F[2]+=(f-F[2])*(RM?1:1-Math.exp(-dt*9));for(const j of[0,1]){F[j]+=(aim[j]-F[j])*(RM?1:1-Math.exp(-dt*14));if(Math.abs(aim[j]-F[j])>.001&&f)busy=true}if(Math.abs(f-F[2])>.004)busy=true;else F[2]=f;
 const flick=L.map((v,i)=>{const a=(t-hit[i])/1000;return T[i]&&!RM&&a>0&&a<.16?v*(a<.05||a>.1?1:.35):v});room.draw(flick,F);raf=busy?requestAnimationFrame(tick):0}
const aim=[.42,.62];
for(const ev of['pointermove','pointerdown'])$('hero').addEventListener(ev,e=>{const c=$('room').getBoundingClientRect(),p=$('pan').getBoundingClientRect();const ax=(e.clientX-c.left)/c.width,ay=(e.clientY-c.top)/c.height;if(ax<1.05&&ay<1.02){aim[0]=ax;aim[1]=ay}$('pan').style.setProperty('--x',e.clientX-p.left+'px');$('pan').style.setProperty('--y',e.clientY-p.top+'px');if(!st[0])wake()});
function fit(){room?.size(innerWidth<=800?.52:.62,innerWidth<=800?.5:0,innerWidth<=800?.12:.02);say(cur);if(room&&!raf)room.draw(L,F)}
lamp();
function still(){room=null;$('hero').classList.add('nogl');st[0]=st[15]=true;paint('0');paint('15');lamp();say('15')}
try{room=lightRoom($('gl'),()=>{fit();setTimeout(()=>{st[0]=true;paint('0');lamp();say('15');ht=setTimeout(()=>el[15].classList.add('hint'),900)},RM?0:650);wake()},still)}catch(e){still()}
new ResizeObserver(fit).observe($('room'));document.fonts?.ready.then(fit);
// jobs and message
const J=[['Troubleshooting','Tripped breakers, faulty outlets, lighting issues'],['Lighting','Replacement or installation, LED conversions'],['Receptacles and circuits','Added where you need them'],['Panel or service changeout','Replaced for your safety'],['Generator hookup','Stay powered through an outage'],['EV charging station','Level 2, at home or at your business'],['Smart home','Smart technology added at home'],['New construction','Rough-in to final fixtures, with your builder']];
const jb={};for(const[t,d]of J){const b=document.createElement('button');b.type='button';b.className='job';b.setAttribute('role','switch');b.setAttribute('aria-checked','false');b.innerHTML='<span><b></b><small></small></span><i></i>';b.querySelector('b').textContent=t;b.querySelector('small').textContent=d;b.onclick=()=>job(t);$('jobs').append(b);jb[t]=b}
function job(t,on){const b=jb[t];b.setAttribute('aria-checked',on??b.getAttribute('aria-checked')!=='true');compose()}
function compose(){const s=Object.keys(jb).filter(k=>jb[k].getAttribute('aria-checked')==='true');$('n').replaceChildren(...s.map(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label','Remove '+t);b.onclick=()=>job(t,false);return b}));$('none').hidden=s.length>0}
$('ask').onclick=()=>{job($('ask').dataset.job,true);$('contact').scrollIntoView({behavior:RM?'auto':'smooth'})};
$('f').addEventListener('submit',e=>{e.preventDefault();$('f').classList.add('sent');$('msg').hidden=false});
// reviews
const Q=[['We needed two ceiling fans and a hallway light installed. Eric was prompt, polite, and professional. The price was reasonable and we will definitely call E. Register\'s Electrical for future jobs - highly recommend!','Karen Layne'],['Excellent service! Tyler was professional, punctual, and explained everything clearly. The work was done quickly and safely, and the pricing was fair.','SamStephie'],['E Registers Electrical came to my rescue with a small house project. Fast and affordable service. Thanks guys!','Grayson Blake']];
let qi=0;const qe=Q.map(([t,a])=>{const b=document.createElement('blockquote');b.innerHTML='<p></p><footer></footer>';b.firstChild.textContent='“'+t+'”';b.lastChild.textContent=a;$('stack').append(b);return b});
function show(i){qi=(i+Q.length)%Q.length;qe.forEach((e,k)=>{e.classList.toggle('cur',k===qi);e.setAttribute('aria-hidden',k!==qi)})}$('nx').onclick=()=>show(qi+1);show(0);
// photos
const ph=[...document.querySelectorAll('.shot')],dl=$('box');let pi=0;function put(i){pi=(i+ph.length)%ph.length;const m=ph[pi].querySelector('img'),o=$('big');o.src=m.src;o.alt=m.alt;$('bc').textContent=ph[pi].dataset.c;if(!RM)o.animate([{opacity:0,transform:'scale(.97)'},{opacity:1,transform:'none'}],{duration:280,easing:'cubic-bezier(.23,1,.32,1)'})}
ph.forEach((b,i)=>b.onclick=()=>{dl.showModal();put(i)});$('pv').onclick=()=>put(pi-1);$('nxp').onclick=()=>put(pi+1);$('cl').onclick=()=>dl.close();dl.addEventListener('click',e=>{if(e.target===dl)dl.close()});dl.addEventListener('close',()=>ph[pi].focus({preventScroll:true}));
dl.addEventListener('keydown',e=>{if(e.key==='ArrowRight')put(pi+1);if(e.key==='ArrowLeft')put(pi-1)});let sx=null;dl.addEventListener('pointerdown',e=>sx=e.clientX);dl.addEventListener('pointerup',e=>{if(sx!=null&&Math.abs(e.clientX-sx)>50)put(pi+(e.clientX<sx?1:-1));sx=null});

