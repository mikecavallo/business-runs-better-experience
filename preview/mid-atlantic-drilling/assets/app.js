(()=>{
const $=s=>document.querySelector(s),A='assets/',still=matchMedia('(prefers-reduced-motion:reduce)').matches,FT=.3048,END=17.5*FT,PITCH=.2;
const bounds=[1.4,5.7,9.7,14.1,99].map(f=>f*FT),stops=[1,4,8,12,17].map(f=>f*FT),names=['Topsoil','Sand','Gray clay','Shelly sand','Green sand'];
const stage=$('#stage'),world=$('#world'),ground=$('#ground'),bore=$('#bore'),str=$('#string'),bit=$('#bit'),rig=$('#rig'),pile=$('#pile'),tag=$('#tag'),fly=$('#fly'),go=$('#go'),again=$('#again'),hero=$('.hero'),rows=[...document.querySelectorAll('#tray li')];
// ground: 2.4 m wide, starts .6 m above the surface; cut in 4 pieces so the deep ones load later
const T=4533/4;for(let i=0;i<4;i++){const m=new Image;m.decoding='async';m.alt='';m.style.top=i*25+'%';m.dataset.s=A+'g'+i+'.webp';ground.append(m)}
const pieces=[...ground.children];const need=n=>pieces.forEach((m,i)=>{if(i<=n&&!m.src)m.src=m.dataset.s});need(1);
const clean=document.createElement('i');clean.style.backgroundImage=`url(${A}auger.webp)`;str.append(clean);
const loads=names.map((_,i)=>{const e=document.createElement('i');e.style.display='none';str.append(e);return e});
let S=600,W=0,H=0,cx=0,sy0=0,d=0,v=0,spin=0,hold=false,got=0,wait=0,raf=0,last=0,auto=0,seen=true;
function size(){W=stage.clientWidth;H=stage.clientHeight;const w=Math.max(W,W<861?860:1200);S=w/2.4;cx=W<861?W*.70:W*.5;sy0=H*(W<861?.56:.56);
 ground.style.cssText=`width:${w}px;height:${w*4533/1600}px;top:${-.6*S}px;left:${Math.min(0,Math.max(W-w,cx-w/2))}px`;const gl=parseFloat(ground.style.left);cx=gl+w/2;
 bore.style.width=.34*S+'px';bore.style.left=cx-.17*S+'px';bore.style.top=0;bore.style.backgroundSize=`${.34*S}px ${w*4533/1600}px`;bore.style.backgroundPosition=`0 ${-.6*S}px`;
 str.style.left=bit.style.left=cx-.14*S+'px';str.style.width=bit.style.width=.28*S+'px';bit.style.height=.22*S+'px';
 for(const e of [clean,...loads])e.style.backgroundSize=`${.28*S}px ${.8*S}px`;
 rig.style.width=.62*S+'px';rig.style.left=cx-.31*S+'px';pile.style.width=1.1*S+'px';pile.style.left=cx-.55*S+'px';pile.style.top=(-.28)*S+'px';draw()}
function draw(){const shake=v>.05&&!still?Math.sin(last*.09)*S*.0012:0,sy=Math.min(sy0,H*(.79-.13*Math.min(1,d/1.6))-d*S);world.style.transform=`translate3d(0,${sy}px,0)`;
 const sb=d-.13,up=Math.max(W<861?.42:.50,0)-Math.min(d,.34),top=-up*S;                       // string runs from the drill head to the bit
 rig.style.transform=`translate3d(${shake}px,${top-2.05*S}px,0)`;str.style.transform=`translate3d(${shake}px,${top-.02*S}px,0)`;const h=(sb+up+.02)*S;str.style.height=h+'px';
 const ph=h-(spin%.8)*S;clean.style.cssText+=`;top:0;height:${h}px;background-position:0 ${ph}px`;
 let bot=h,climb=0;for(let i=4;i>=0;i--){const e=loads[i],t0=i?bounds[i-1]:0;if(d<=t0+.01){e.style.display='none';continue}
  // each soil has climbed the flights a bit further than the layer is thick
  const len=(Math.min(d,bounds[i])-t0)*(i==0?9:1.25)*S,tp=Math.max(bot-len,(up+.0)*S);if(tp>=bot){e.style.display='none';continue}
  if(!e.style.backgroundImage)e.style.backgroundImage=`url(${A}auger${i}.webp)`;e.style.display='block';e.style.top=tp+'px';e.style.height=bot-tp+'px';e.style.backgroundPosition=`0 ${ph-tp}px`;bot=tp}
 bit.style.transform=`translate3d(${shake}px,${(sb-.05)*S}px,0)`;const f=((-Math.floor(spin/PITCH*16))%8+8)%8;bit.style.backgroundPosition=f/7*100+'% 0';
 bore.style.height=Math.max(0,(d-.06)*S)+'px';const q=Math.min(1,Math.sqrt(d/3.2));pile.style.transform=`scale(${.36+.64*q},${q})`;pile.style.opacity=d>.02?1:0;
 tag.textContent=(d/FT).toFixed(1)+' ft';tag.style.transform=`translate3d(${cx-.2*S}px,${Math.max(d-.16,-.02)*S}px,0) translate(-100%,-50%)`;
 hero.classList.toggle('deep',sy<sy0-H*.08);need(d>.3?(d>1.6?3:2):1)}
function sample(i){got=i+1;const r=rows[i];$('#say').textContent=`Sample at ${rows[i].querySelector('b').textContent}: ${names[i]}`;
 if(still||!seen){r.classList.add('got');return}
 const a=stage.getBoundingClientRect(),b=r.querySelector('span').getBoundingClientRect(),y=world.getBoundingClientRect().top-a.top+(d-.1)*S,w=b.width;fly.src=`${A}tube${i}.webp`;fly.style.width=w+'px';hero.append(fly);const o=hero.getBoundingClientRect();
 fly.animate([{transform:`translate(${cx}px,${y}px) translate(-50%,-50%) rotate(-90deg) scale(.55)`,opacity:0},{transform:`translate(${cx+W*.05}px,${y-20}px) translate(-50%,-50%) rotate(-50deg) scale(1.25)`,opacity:1,offset:.35},{transform:`translate(${b.left-o.left+w/2}px,${b.top-o.top+b.height/2}px) translate(-50%,-50%) rotate(0deg) scale(1)`,opacity:1}],{duration:850,easing:'cubic-bezier(.4,.1,.2,1)'}).onfinish=()=>r.classList.add('got')}
function ends(){hold=false;auto=0;go.classList.remove('on');go.hidden=true;again.hidden=false}
function tick(t){const dt=Math.min(.05,(t-last)/1000||.016);last=t;const want=(hold||d<auto)&&t>wait&&d<END?(W<861?.62:.56):0;v+=(want-v)*Math.min(1,dt*(want?4:9));if(v<.004&&!want)v=0;
 let n=Math.min(END,d+v*dt);const lim=got<5?stops[got]:END;if(n>=lim&&got<5){n=lim;d=n;sample(got);wait=t+430}d=n;spin+=v*dt*1.9;draw();if(d>=END-.001){v=0;ends();draw();raf=0;return}
 raf=hold||v||d<auto?requestAnimationFrame(tick):0}
const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
function press(){if(d>=END-.001)return;auto=0;if(still){d=got<5?stops[got]+.02:END;if(got<5)sample(got);else ends();spin+=.13;draw();return}hold=true;go.classList.add('on');run()}
function lift(){hold=false;go.classList.remove('on')}
function reset(){d=v=spin=got=0;auto=0;rows.forEach(r=>r.classList.remove('got'));go.hidden=false;again.hidden=true;$('#say').textContent='';draw();go.focus({preventScroll:true})}
go.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();go.focus({preventScroll:true});try{go.setPointerCapture(e.pointerId)}catch(_){}press()});for(const k of['pointerup','pointercancel','lostpointercapture'])go.addEventListener(k,lift);go.addEventListener('contextmenu',e=>e.preventDefault());
go.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')){e.preventDefault();if(!e.repeat)press()}});go.addEventListener('keyup',lift);go.addEventListener('blur',lift);
go.addEventListener('click',e=>{if(e.detail===0&&!hold){auto=got<5?stops[got]+.05:END;run()}}); // screen readers: one click, one sample
again.addEventListener('click',reset);
// mouse: pull the ground upward to drill too
let py=null;stage.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&!e.button){e.preventDefault();press()}});addEventListener('pointerup',lift);
size();new ResizeObserver(size).observe(stage);new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(stage);
if(!still)setTimeout(()=>{if(!d&&!hold){auto=.335;run()}},700);else{d=stops[0]+.02;sample(0);draw()}
window.__m=()=>({d:d/FT,got,S,raf});
// sites
const Q=[['We bring a barge.','Jack up, sectional and aluminum barges carry the rig to the boring.','water','Red jack up barge with a drill rig next to a bridge','Barge on open water with its legs raised'],['We float it to the piers.','Barges and floating buggies put the drill in the river, right beside the bridge.','river','Drill rig working in a muddy river, seen from above','Drill rig beside a bridge on a low river'],['We float over the grass.','Two marsh buggies float, for sites that are half grass and half water.','marsh','Tan tracked marsh buggy entering a canal','Red marsh buggy drilling in tall marsh grass'],['We go in on tracks.','The swamp buggy carries the rig through mud, water and standing trees.','swamp','Red tracked rig driving through a flooded swamp trail','Drill rig working among fallen trees in brown water'],['We set up on the rails.','Drilling between the rails, or right beside the track.','rail','Hollow stem auger drilling between railroad tracks','Red rig drilling beside a railroad track with a locomotive'],['We clear our own way.','A Posi-Track with a mulching head opens the path, then the rig follows.','woods','Yellow Posi-Track with a red mulching head in the woods','Drill rig working among the trees']];
const tabs=[...document.querySelectorAll('.tabs button')];function pick(i,f){tabs.forEach((b,j)=>{b.setAttribute('aria-selected',i==j);b.tabIndex=i==j?0:-1});const q=Q[i];$('#ph').textContent=q[0];$('#pt').textContent=q[1];$('#pa').src=`${A}s-${q[2]}.webp`;$('#pa').alt=q[3];$('#pb').src=`${A}s-${q[2]}2.webp`;$('#pb').alt=q[4];$('#panel').setAttribute('aria-labelledby','t'+i);$('#where').selectedIndex=i;if(f)tabs[i].focus()}
tabs.forEach((b,i)=>{b.onclick=()=>pick(i);b.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();pick((i+k+6)%6,1)}}});
$('#gear').innerHTML=[['cpt','CPT rigs'],['spt','SPT rigs'],['geo','GeoProbe rigs'],['jack','Jack up barge'],['sect','Sectional barge'],['alum','Aluminum barge'],['swamp','Swamp buggy (E.T.)'],['m1','Marsh buggy #1'],['m2','Marsh buggy #2'],['dila','Dilatometer'],['clear','Clearing capability'],['core','Core machine']].map(([k,n])=>`<li><img src="${A}e-${k}.webp" alt="" width="333" height="250" loading="lazy">${n}</li>`).join('');
const menu=$('.menu'),nav=$('#nav'),mm=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};menu.onclick=()=>mm(!nav.classList.contains('open'));nav.onclick=()=>mm(false);addEventListener('keydown',e=>{if(e.key=='Escape')mm(false)});
$('#form').onsubmit=e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Mid-Atlantic Drilling at 910-458-5020.'};
})();
