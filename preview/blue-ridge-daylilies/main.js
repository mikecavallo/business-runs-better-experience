import{F,PARENTS,PAIRS}from'./data.js';import{fog}from'./fog.js';import{bloom}from'./bloom.js';import{seven}from'./seven.js';
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const menu=document.querySelector('.menu'),nav=$('nav');menu.onclick=()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)};nav.onclick=e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded',false)}};
/* fog */
const ph=$('photo'),go=()=>{try{const f=fog($('fog'),ph,{still:calm});if(f&&!calm){const b=$('still');b.hidden=false;b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);b.textContent=v?'Let the fog move':'Hold the fog still';f.hold(v)};window.__fog=f}}catch(e){$('fog').remove()}};ph.complete&&ph.naturalWidth?go():ph.addEventListener('load',go,{once:true});
/* the bench */
const name=s=>s.toLowerCase().replace(/(^|[\s’-])\p{L}/gu,(m,a,i)=>a==='’'&&i?m:m.toUpperCase()).replace(/\b(In|On)\b/g,(m,_,i)=>i?m.toLowerCase():m);
const ring=$('ring'),beds=$('beds'),say=$('say'),tag=$('tag'),sec=$('cross');let held=null,open=null,turn={},busy=0;
const el={};PARENTS.forEach((n,i)=>{const a=-Math.PI/2+i*Math.PI*2/5,d=F[n],b=document.createElement('button');b.type='button';b.className='bloom';b.style.setProperty('--x',Math.cos(a).toFixed(4));b.style.setProperty('--y',Math.sin(a).toFixed(4));b.dataset.n=n;b.setAttribute('aria-pressed','false');b.innerHTML=`<img src="assets/parent/${n}.webp" width="${d.s[0]}" height="${d.s[1]}" alt="" draggable="false"><span>${name(d.n)}</span>`;beds.append(b);el[n]=b});
let gl=null;try{gl=bloom($('open'))}catch(e){console.warn(e)}
const cache={};const pic=n=>cache[n]??=new Promise((y,x)=>{const i=new Image();i.onload=()=>y(i);i.onerror=x;i.src=`assets/bloom/${n}.webp`});
const key=(a,b)=>[a,b].sort().join('+');
// growers print the seed parent first: pollen from a onto b is b x a, so a flower listed that way round opens first
const kids=(a,b)=>{const q=PAIRS[key(a,b)];return q&&[...q].sort((m,n)=>fits(n,b)-fits(m,b))},fits=(n,b)=>+F[n].x.toLowerCase().startsWith(F[b].n.toLowerCase());
function throat(n){const r=el[n].getBoundingClientRect(),s=sec.getBoundingClientRect(),d=F[n],m=Math.max(...d.s),w=r.width*d.s[0]/m,h=r.height*d.s[1]/m;return[r.left-s.left+(r.width-w)/2+d.c[0]*w,r.top-s.top+(r.height-h)/2+d.c[1]*h]}
/* pollen */
const pc=$('pollen'),p2=pc.getContext('2d');let grains=[],aim=null,mode='',praf=0,plast=0;
function dust(n,x,y){for(let i=0;i<n;i++){const a=Math.random()*6.283,r=Math.sqrt(Math.random());grains.push({x:x+Math.cos(a)*r*16,y:y+Math.sin(a)*r*12,vx:0,vy:0,a:Math.random()*6.283,r:4+Math.random()*22,s:.9+Math.random()*2.1,k:.05+Math.random()*.1,w:1.2+Math.random()*2.4,l:1,g:Math.random()})}}
function psize(){const r=sec.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);if(pc.width!==(r.width*k|0)||pc.height!==(r.height*k|0)){pc.width=r.width*k|0;pc.height=r.height*k|0}p2.setTransform(k,0,0,k,0,0);return r}
function pstep(t){praf=0;const dt=Math.min(.04,(t-(plast||t))/1000);plast=t;const r=psize();p2.clearRect(0,0,r.width,r.height);if(mode==='in'){const q=ring.getBoundingClientRect();aim=[q.left-r.left+q.width/2,q.top-r.top+q.height*.49]}
 for(const g of grains){if(aim&&mode!=='fall'){const R=mode==='in'?g.r*.25:g.r;g.a+=g.w*dt;const tx=aim[0]+Math.cos(g.a)*R,ty=aim[1]+Math.sin(g.a)*R*.8,f=g.k*60*dt*(mode==='in'?.9:1.6);g.x+=(tx-g.x)*Math.min(1,f);g.y+=(ty-g.y)*Math.min(1,f);if(mode==='in')g.l-=dt*(.25+g.g*.5)}else{g.vy+=150*dt;g.vx+=(g.g-.5)*60*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;g.l-=dt*(.6+g.g*.5)}
  if(g.l<=0)continue;p2.globalAlpha=Math.min(1,g.l*1.6);p2.fillStyle=g.g>.7?'#ffe08a':g.g>.25?'#f4b62c':'#c97a14';p2.beginPath();p2.ellipse(g.x,g.y,g.s*1.25,g.s*.8,g.a,0,6.283);p2.fill()}
 p2.globalAlpha=1;grains=grains.filter(g=>g.l>0);if(grains.length)pk()}
const pk=()=>{if(!praf)praf=requestAnimationFrame(pstep)};
/* picking up and crossing */
function pick(n){if(open)reset();held=n;for(const k in el){el[k].classList.toggle('held',k===n);el[k].setAttribute('aria-pressed',k===n)}aim=throat(n);mode='carry';grains=[];if(!calm){dust(90,...aim);pk()}say.textContent=`You have pollen from ${name(F[n].n)}. Carry it to another bloom.`;PARENTS.forEach(m=>{const q=kids(n,m);if(q)pic(q[(turn[n+'>'+m]||0)%q.length])})}
function drop(){if(!held)return;held=null;for(const k in el){el[k].classList.remove('held');el[k].setAttribute('aria-pressed','false')}mode='fall';aim=null}
async function cross(a,b){const q=kids(a,b),A=name(F[a].n),B=name(F[b].n);aim=throat(b);
 if(!q){drop();say.textContent=`Their site lists no flower from just ${A} and ${B}. Try another pair.`;return}
 const i=(turn[a+'>'+b]||0)%q.length;turn[a+'>'+b]=i+1;const n=q[i];held=null;for(const k in el){el[k].classList.remove('held');el[k].setAttribute('aria-pressed','false');el[k].classList.toggle('mate',k===a||k===b)}
 open={a,b,n,i,q};const me=++busy;tag.hidden=true;say.textContent=`${A} and ${B}…`;if(!calm&&!grains.length)dust(90,...throat(a));
 const img=await pic(n);if(me!==busy)return;if(!calm)await new Promise(r=>setTimeout(r,420));if(me!==busy)return;ring.classList.add('busy');mode='in';pk();
 const size=(innerWidth<=760?.56:.70)/1.24;if(gl){gl.load(img,F[n]);if(calm){gl.draw(1,1,size);label(n,i,q)}else run(me,size,()=>label(n,i,q))}else{let o=$('flat');if(!o){o=new Image();o.id='flat';o.style.cssText='position:absolute;left:15%;top:14%;width:70%;height:70%;object-fit:contain;pointer-events:none';ring.append(o)}o.src=img.src;o.alt='';o.hidden=false;label(n,i,q)}}
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function run(me,size,done){const t0=performance.now();let told=false;const f=t=>{if(me!==busy)return;const s=Math.max(0,t-t0)/1000,g=Math.min(1,s/1.15),grow=.30+.70*ease(Math.min(1,Math.max(0,(s-.6)/2.9))),o=Math.min(1,Math.max(0,(s-.95)/3.3));const oo=o<1?1-Math.pow(1-o,1.7)*(1+.0*o):1;gl.draw(.1+.9*oo*oo*(3-2*oo),(1-Math.pow(1-g,3))*grow,size);if(s>3.1&&!told){told=true;done()}if(s<4.4)requestAnimationFrame(f);else gl.draw(1,1,size)};requestAnimationFrame(f)}
function label(n,i,q){const d=F[n];$('tn').textContent=name(d.n);$('ty').textContent=`(${d.y})`;$('tx').textContent=`(${d.x})`;$('tt').textContent=d.t;$('tp').textContent=d.a==='In Stock'?`${d.p} in their shop on January 2, 2027.`:`${d.p}, out of stock in their shop on January 2, 2027.`;const ls=d.x.split(/ x /i),made=`${name(F[open.b].n)} x ${name(F[open.a].n)}`,sw=ls.join(' x ')!==made;$('td').hidden=!sw;$('td').textContent=sw?`Listed on their site as ${ls.join(' x ')}.`:'';$('shop').href=`https://blueridgedaylilies.com/index.php?route=product/product&product_id=${d.id}`;$('again').hidden=q.length<2;$('clear').classList.toggle('main',q.length<2);tag.hidden=false;if(back){back=false;$('tn').focus({preventScroll:true})}say.textContent=q.length>1?`It’s ${name(d.n)}. Same parents, different flower next time: cross them again.`:`It’s ${name(d.n)}.`}
function reset(){busy++;open=null;ring.classList.remove('busy');for(const k in el)el[k].classList.remove('mate');tag.hidden=true;gl&&gl.draw(0,0,1);const o=$('flat');if(o)o.hidden=true}
let back=false;$('again').onclick=()=>{const{a,b}=open;back=true;reset();cross(a,b)};$('clear').onclick=()=>{const a=open?.a;reset();say.textContent='Pick up the pollen from a bloom to begin';a&&el[a].focus({preventScroll:true})};
const act=n=>{if(held===n){drop();say.textContent='Pollen put back. Pick up from any bloom.'}else if(held)cross(held,n);else pick(n)};
let dn=null;beds.addEventListener('pointerdown',e=>{const b=e.target.closest('.bloom');if(!b||e.button)return;dn={n:b.dataset.n,x:e.clientX,y:e.clientY,drag:false,id:e.pointerId}});
sec.addEventListener('pointermove',e=>{const s=sec.getBoundingClientRect();if(dn&&!dn.drag&&e.pointerId===dn.id&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)>9){dn.drag=true;if(held!==dn.n){held=null;pick(dn.n)}}if(held&&mode==='carry'&&(e.pointerType==='mouse'||dn?.drag)){aim=[e.clientX-s.left,e.clientY-s.top];pk()}});
addEventListener('pointerup',e=>{if(!dn||e.pointerId!==dn.id)return;const d=dn;dn=null;if(!d.drag)return;d.done=true;skip=performance.now();const t=document.elementsFromPoint(e.clientX,e.clientY).map(x=>x.closest?.('.bloom')).find(Boolean);if(t&&t.dataset.n!==held)cross(held,t.dataset.n);else if(held)aim=e.pointerType==='mouse'?aim:throat(held)});addEventListener('pointercancel',()=>dn=null);
let skip=-1e4;beds.addEventListener('click',e=>{const b=e.target.closest('.bloom');if(!b||performance.now()-skip<350)return;act(b.dataset.n)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&held){drop();say.textContent='Pollen put back. Pick up from any bloom.'}});
beds.addEventListener('focusin',e=>{const b=e.target.closest('.bloom');if(held&&b&&b.matches(':focus-visible')){aim=throat(b.dataset.n);pk()}});
addEventListener('resize',()=>{if(open&&!tag.hidden&&gl)gl.draw(1,1,(innerWidth<=760?.56:.70)/1.24)});window.__bench={gl,F,pic};
seven(calm);
$('form').onsubmit=e=>{e.preventDefault();$('said').textContent='This is a design preview. Please contact Blue Ridge Daylilies at 828-676-4300.'};
