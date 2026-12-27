(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const toast=$('.toast');let tt;const say=t=>{toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2200)};
document.addEventListener('click',e=>{if(e.target.closest('[data-stay]')){e.preventDefault();say('This page isn’t part of the concept.')}});
const menu=$('.menu'),nav=$('#nav'),open=v=>{nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',v)};
menu.onclick=()=>open(!nav.classList.contains('open'));nav.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){open(false);menu.focus()}});
/* one yard drawn at 14 moments between August and January; neighbours are mixed so it never jumps */
const TS=[0,.1,.2,.28,.34,.40,.46,.52,.58,.64,.72,.82,.91,1],M=['August','September','October','November','December','January'],SW=250;
const cv=$('#yard'),cx=cv.getContext('2d'),dial=$('#dial'),ring=$('#ring'),stat=$('#stat'),mon=$('#mon'),fr=[],marks=$('#marks');let t=0,W=0,H=0,raf=0,glide=null,drag=null,touched=false,last=-1,seen=true;
const ang=v=>-SW/2+v*SW;
marks.innerHTML=M.map((m,i)=>{const a=(ang(i/5)-90)*Math.PI/180,x=160+98*Math.cos(a),y=160+98*Math.sin(a);return `<text x="${x.toFixed(1)}" y="${(y+5).toFixed(1)}">${m.slice(0,3)}</text>`}).join('');const mk=[...marks.children];
function size(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),k=Math.min(1,1800/(r.width*d));W=cv.width=Math.round(r.width*d*k);H=cv.height=Math.round(r.height*d*k);last=-1;kick()}
const near=(i,s)=>{for(;i>=0&&i<TS.length;i+=s)if(fr[i])return i;return -1};
const wide=matchMedia('(min-width:1180px)'),frost=$('.frost'),mist=$('.mist'),fi=[...frost.children],sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
function put(im,a){const s=Math.max(W/im.width,H/im.height),w=W/s,h=H/s,x=wide.matches?im.width-w:clamp(2*im.height-w,0,im.width-w);cx.globalAlpha=a;cx.drawImage(im,x,(im.height-h)*.75,w,h,0,0,W,H)}
/* leaves let go while the pecan turns */
const L=Array.from({length:26},(_,i)=>({x:Math.random(),p:Math.random(),v:.10+Math.random()*.08,s:.6+Math.random()*.8,r:Math.random()*6,at:.34+.36*(i/26)}));
function leaves(now){if(calm)return;const on=clamp((t-.30)/.08,0,1)*clamp((.80-t)/.08,0,1);if(on<=0)return;const u=H/875;for(const l of L){if(Math.abs(l.at-t)>.2)continue;const q=(now/1000*l.v+l.p)%1,x=((wide.matches?.36:.0)+l.x*(wide.matches?.30:.7)+Math.sin(q*9+l.r)*.03+q*.08)*W,y=(.16+q*.62)*H;cx.save();cx.globalAlpha=on*Math.min(1,q*6,(1-q)*6);cx.translate(x,y);cx.rotate(Math.sin(q*14+l.r)*1.2+l.r);cx.scale(1,.35+.65*Math.abs(Math.cos(q*18+l.r)));cx.fillStyle=['#c98a1c','#a9651a','#dba63a'][l.s*10%3|0];cx.beginPath();cx.moveTo(-9*u*l.s,0);cx.quadraticCurveTo(0,-5*u*l.s,9*u*l.s,0);cx.quadraticCurveTo(0,5*u*l.s,-9*u*l.s,0);cx.fill();cx.restore()}return true}
function draw(now){let i=TS.findIndex(v=>v>=t);if(i<0)i=TS.length-1;const b=near(i,1),a=near(Math.max(0,i-1),-1);if(a<0&&b<0)return;cx.globalAlpha=1;if(a<0||b<0||a===b)put(fr[a<0?b:a],1);else{put(fr[a],1);const k=clamp((t-TS[a])/(TS[b]-TS[a]),0,1);if(k>0)put(fr[b],k)}
 const f=leaves(now);if(last!==t){last=t;mist.style.opacity=1-sm(.02,.34,t);const z=sm(.70,1,t);frost.style.opacity=z;fi.forEach(e=>e.style.setProperty('--s',.55+.45*z));ring.style.transform=`rotate(${ang(t)}deg)`;const n=Math.round(t*5);mon.textContent=M[n];mk.forEach((e,j)=>e.classList.toggle('on',j===n));dial.value=t;dial.setAttribute('aria-valuetext',M[n])}return f}
function tick(now){raf=0;if(glide){const k=clamp((now-glide.t)/glide.d,0,1),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;t=glide.a+(glide.b-glide.a)*e;if(k===1)glide=null}const f=draw(now);if(glide||drag||(f&&seen))raf=requestAnimationFrame(tick)}
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};const set=v=>{glide=null;t=clamp(v,0,1);kick()};
const to=v=>{if(calm)return set(v);glide={a:t,b:v,t:performance.now(),d:400+2600*Math.abs(v-t)};kick()};
const at=e=>{const r=stat.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
stat.addEventListener('pointerdown',e=>{if(e.button)return;touched=true;glide=null;drag={a:at(e),moved:0};stat.setPointerCapture(e.pointerId);stat.classList.add('on');kick()});
stat.addEventListener('pointermove',e=>{if(!drag)return;const a=at(e);let d=a-drag.a;d=(d+540)%360-180;drag.a=a;drag.moved+=Math.abs(d);t=clamp(t+d/SW,0,1)});
const up=e=>{if(!drag)return;const m=drag.moved;drag=null;stat.classList.remove('on');if(m<3&&e.type==='pointerup'){let a=at(e)+90;a=(a+540)%360-180;to(clamp((a+SW/2)/SW,0,1))}else kick()};stat.addEventListener('pointerup',up);stat.addEventListener('pointercancel',up);
dial.addEventListener('input',()=>{touched=true;set(+dial.value)});dial.addEventListener('keydown',e=>{const k={ArrowRight:.05,ArrowUp:.05,ArrowLeft:-.05,ArrowDown:-.05,PageUp:.2,PageDown:-.2}[e.key];if(k){e.preventDefault();touched=true;set(t+k)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();touched=true;set(e.key==='End'?1:0)}});
$$('[data-to]').forEach(b=>b.onclick=()=>{touched=true;to(+b.dataset.to)});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)kick()}).observe(cv);addEventListener('resize',size);
const load=i=>{const im=new Image;im.src=`assets/y${String(i).padStart(2,'0')}.avif`;return im.decode().then(()=>{fr[i]=im;last=-1;kick()},()=>{})};
size();load(0).then(()=>Promise.all([13,7,3,10,5,1,2,4,6,8,9,11,12].map(load))).then(()=>{if(!touched&&!calm&&scrollY<200)setTimeout(()=>{if(!touched)to(.46)},500)});
window.__set=set;
/* wall vent: rendered frames, five lever positions, nine moments of the curtain in each. Neighbours are blended */
(()=>{const cv=$('#rib'),c=cv.getContext('2d'),sc=$('.scene'),lev=$('#lever'),L=[0,.22,.47,.73,1],N=9,im=L.map(()=>[]);let on=false,id=0,lv=4,ph=0,lt=0,shown='',full=false;
const get=(l,k)=>im[l][l&&full?((k%N)+N)%N:0],near=()=>{const v=+lev.value;return L.reduce((b,x,i)=>Math.abs(x-v)<Math.abs(L[b]-v)?i:b,0)};
const put=(i,a)=>{if(a<=.004)return;c.globalAlpha=a;c.drawImage(i,0,0)};
function draw(){const a=Math.min(4,Math.floor(lv+1e-4)),g=clamp(lv-a,0,1),b=Math.min(4,a+1),k=Math.floor(ph),f=ph-k,q=[get(a,k),get(a,k+1),get(b,k),get(b,k+1)];if(q.some(i=>!i))return false;const s=[a,g.toFixed(3),a||g?ph.toFixed(3):0].join();if(s===shown)return true;shown=s;put(q[0],1);if(a)put(q[1],f);if(g){put(q[2],g*(1-f)/(1-g*f||1));put(q[3],g*f)}c.globalAlpha=1;sc.classList.add('ready');return true}
function tick(now){if(!on){id=0;return}const d=Math.min(.05,(now-lt)/1000);lt=now;const to=near(),e=to-lv;lv=Math.abs(e)<.012?to:lv+e*Math.min(1,d*3.4);if(full)ph=(ph+d*N/5.2)%N;draw();id=requestAnimationFrame(tick)}
const load=(l,k)=>new Promise(r=>{const i=new Image;i.onload=()=>{(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>{im[l][k]=i;r()})};i.onerror=r;i.src=`assets/v${l}${k}.avif`}),still=()=>{lv=near();ph=0;draw()};
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();(async()=>{await Promise.all(L.map((_,l)=>load(l,0)));draw();if(calm)return still();const jobs=[];for(const l of[4,3,2,1])for(let k=1;k<N;k++)jobs.push([l,k]);for(let i=0;i<jobs.length;i+=8)await Promise.all(jobs.slice(i,i+8).map(j=>load(...j)));full=im.every((m,l)=>!l||m.filter(Boolean).length===N)})()},{rootMargin:'900px'}).observe(sc);
lev.addEventListener('input',()=>{if(calm)still()});
new IntersectionObserver(e=>{on=e[0].isIntersecting&&!calm;if(on&&!id){lt=performance.now();id=requestAnimationFrame(tick)}}).observe(sc)})();
/* showroom turntable */
(()=>{const F=60,sec=$('.show'),st=$('#stage'),cv=$('#spin'),c=cv.getContext('2d'),btn=$('#launch'),tip=$('#spintip'),im=[];let a=0,v=0,id=0,go=null,dr=null,asked=false,shown=-1;
const pick=i=>{for(let d=0;d<F;d++){if(im[(i+d)%F])return (i+d)%F;if(im[(i-d+F)%F])return (i-d+F)%F}return -1};
function draw(){const i=pick(((Math.round(a)%F)+F)%F);if(i<0||i===shown)return;shown=i;c.clearRect(0,0,700,612);c.drawImage(im[i],0,0,700,612);st.classList.add('ready');cv.setAttribute('aria-valuenow',i*6)}
function tick(n){id=0;if(go){const k=clamp((n-go.t)/go.d,0,1);a=go.a+go.b*(1-Math.pow(1-k,3));if(k===1)go=null}else if(!dr&&Math.abs(v)>.02){a+=v;v*=.94}draw();if(go||dr||Math.abs(v)>.02)id=requestAnimationFrame(tick)}const kick=()=>{if(!id)id=requestAnimationFrame(tick)};
const get=i=>{const m=new Image;m.src=`assets/t${String(i).padStart(2,'0')}.avif`;return m.decode().then(()=>{im[i]=m;shown=-1;draw()},()=>{})};
function load(){if(asked)return;asked=true;get(0).then(async()=>{const o=[];for(const s of[4,2,1])for(let i=0;i<F;i+=s)if(!o.includes(i)&&i)o.push(i);for(let i=0;i<o.length;i+=6)await Promise.all(o.slice(i,i+6).map(get))})}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){load();o.disconnect()}},{rootMargin:'900px'}).observe(sec);
const light=()=>{sec.classList.add('lit');btn.textContent='Launch';tip.textContent='Drag to turn it. The equipment is our illustration.'};
btn.onclick=()=>{load();light();if(calm)return;v=0;go={a,b:F,t:performance.now(),d:4200};kick()};
cv.addEventListener('pointerdown',e=>{if(e.button)return;light();go=null;v=0;dr={x:e.clientX,a};cv.setPointerCapture(e.pointerId);kick()});cv.addEventListener('pointermove',e=>{if(!dr)return;const n=dr.a+(e.clientX-dr.x)/cv.clientWidth*F*.9;v=n-a;a=n});const up=()=>{if(dr){dr=null;if(calm)v=0;v=clamp(v,-2,2);kick()}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();light();go=null;v=0;a+=d*2;draw()}})})();
/* the sentence ticks the form */
(()=>{const f=$('#form'),b=$$('[data-tick]'),k=[...f.elements.i],out=f.querySelector('.out'),sync=()=>b.forEach(x=>x.setAttribute('aria-pressed',k[x.dataset.tick].checked));b.forEach(x=>{x.onclick=()=>{const q=k[x.dataset.tick];q.checked=!q.checked;sync();if(q.checked&&innerWidth<901)f.scrollIntoView({block:'start'})};x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.onclick()}})});f.addEventListener('change',sync);sync();
f.addEventListener('submit',e=>{e.preventDefault();const n=f.elements.n,m=f.elements.e;let bad=!n.value.trim()?[n,'Please enter your name.']:!/^\S+@\S+\.\S+$/.test(m.value)?[m,'Please enter your e-mail.']:null;out.classList.toggle('bad',!!bad);if(bad){out.textContent=bad[1];bad[0].focus();return}out.textContent='This is a design preview. Please contact R.E. Whitley, Inc. at 252-356-1100 (Colerain) or 252-482-3080 (Edenton).'})})();
/* one lit window for each testimonial */
(()=>{const q=$$('blockquote'),hs=$$('.house');let n=0;const go=i=>{n=(i+q.length)%q.length;q.forEach((e,j)=>e.classList.toggle('on',j===n));hs.forEach(e=>{const y=+e.dataset.q===n;e.classList.toggle('on',y);e.setAttribute('aria-pressed',y)})};hs.forEach(e=>{e.onclick=()=>go(+e.dataset.q);e.addEventListener('keydown',k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();go(+e.dataset.q)}})});$('#qn').onclick=()=>go(n+1);$('#qp').onclick=()=>go(n-1);go(0)})();
})();
