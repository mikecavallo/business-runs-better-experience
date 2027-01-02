(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const u=$('#u'),track=$('.track'),n=$('#n'),btns=$$('.steps button'),F=window.FIELD; let drag=false;
if(F){ F.onframe=(v,c)=>{n.textContent=c.toLocaleString('en-US');track.style.setProperty('--u',v);if(!drag)u.value=Math.round(v*1000);u.setAttribute('aria-valuetext',c.toLocaleString('en-US')+' of 17,000 machines on in the picture');btns.forEach(b=>b.setAttribute('aria-pressed',Math.abs(b.dataset.u/1000-v)<.012))};
 u.addEventListener('input',()=>{drag=true;F.set(u.value/1000)});['change','pointerup','blur'].forEach(e=>u.addEventListener(e,()=>drag=false));
 btns.forEach(b=>b.addEventListener('click',()=>F.go(b.dataset.u/1000)));
 $('#stage').addEventListener('click',e=>{const r=$('#stage').getBoundingClientRect();if(F.st.t>.9)F.from(e.clientX-r.left,e.clientY-r.top);else F.go(F.st.tu<.4?.5:1)}); }
if(F){const S=$('#stage'),at=e=>{const r=S.getBoundingClientRect();F.look(e.clientX-r.left,e.clientY-r.top-(e.pointerType==='touch'?70:0))};S.addEventListener('pointermove',at);['pointerleave','pointercancel'].forEach(k=>S.addEventListener(k,()=>F.look(null)));}
const m=$('.menu'),nav=$('#nav');m.addEventListener('click',()=>{const o=nav.classList.toggle('open');m.setAttribute('aria-expanded',o)});nav.addEventListener('click',()=>{nav.classList.remove('open');m.setAttribute('aria-expanded',false)});

document.documentElement.classList.add('js');
// case studies
const tabs=$$('[role=tab]'),pick=(t,f)=>{tabs.forEach(b=>{const o=b===t;b.setAttribute('aria-selected',o);b.tabIndex=o?0:-1;document.getElementById(b.getAttribute('aria-controls')).classList.toggle('sel',o)});if(f)t.focus()};pick(tabs[0]);
tabs.forEach((b,i)=>{b.addEventListener('click',()=>pick(b));b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick(tabs[(i+d+tabs.length)%tabs.length],1)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();pick(tabs[e.key==='Home'?0:tabs.length-1],1)}})});
// the form only shows where it would go
$('#form').addEventListener('submit',e=>{e.preventDefault();const o=$('.out'),bad=[...e.target.elements].find(x=>x.willValidate&&!x.checkValidity());if(bad){o.textContent=bad.type==='email'?'Please enter a working email address.':'Please fill in your '+bad.parentNode.firstChild.textContent.toLowerCase().replace('your ','')+'.';bad.focus();return}o.textContent='This is a design preview. Nothing was sent. Please contact StoneLaurel at info@stonelaurel.com.'});
// four small scenes, one for each service, with the same machines
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const grid=(n,m,x,y,sx=1,sy=.95)=>Array.from({length:n*m},(_,i)=>[x+(i%n)*sx+(Math.floor(i/n)&1?.25:-.25),y+Math.floor(i/n)*sy]);
const SC={merge(){const a=grid(3,3,.9,1.95),b=grid(3,3,7.1,1.95),c=grid(6,3,2.5,1.95);return[...a.map((p,i)=>[p,c[Math.floor(i/3)*6+i%3],0,1,.5]),...b.map((p,i)=>[p,c[Math.floor(i/3)*6+3+i%3],1,1,0])]},
 refresh(){return grid(8,3,1.45,1.95).map((p,i)=>[p,p,0,i%8<5?1:0,(i%8)/11])},
 tidy(){return grid(9,2,1.0,2.5,1,1.25).map((p,i)=>[[.9+rnd(i)*8.3,1.8+rnd(i+40)*2.3],p,0,1,rnd(i+9)*.3])},
 step(){const g=grid(8,3,1.45,1.75,1,.8);return g.map((p,i)=>i===19?[p,[5.05,4.3],0,1,0,1.55]:[p,p,0,0,0])}};
Promise.all(['off','on'].map(n=>{const m=new Image();m.src='assets/atm-'+n+'.webp';return m.decode().then(()=>{const k=document.createElement('canvas');k.width=384;k.height=576;const c=k.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(m,0,0,384,576);return k})})).then(im=>$$('.mini').forEach(cv=>{
 const list=SC[cv.dataset.scene](),x=cv.getContext('2d');let p=calm?1:0,to=p,raf=0,l=0;const e=t=>{t=Math.min(1,Math.max(0,t));return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
 const draw=()=>{const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1),h=cv.clientHeight;if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.imageSmoothingQuality='high';const u=w/10;
  list.map(([a,b,f,g,dl,sz])=>{const q=e((p*1.35-dl)/1),X=a[0]+(b[0]-a[0])*q,Y=a[1]+(b[1]-a[1])*q;return[X,Y,f+(g-f)*q,Math.sin(Math.PI*q)*(f!==g?.22:0),1+((sz||1)-1)*q]}).sort((a,b)=>a[1]-b[1]).forEach(([X,Y,o,hop,s])=>{const W=1.5*u*s,H=W*1.5,L=X*u-W/2,T=(Y+.55-hop)*u-H*.81;if(o<1)x.drawImage(im[0],L,T,W,H);if(o>0){x.globalAlpha=o;x.drawImage(im[1],L,T,W,H);x.globalAlpha=1}})};
 const tick=t=>{raf=0;const s=Math.min(.05,(t-l)/1000);l=t;p+=Math.sign(to-p)*Math.min(Math.abs(to-p),s/1.5);draw();if(p!==to)raf=requestAnimationFrame(tick)},run=v=>{if(calm)return;to=v;if(!raf){l=performance.now();raf=requestAnimationFrame(tick)}};
 draw();new ResizeObserver(draw).observe(cv);new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){run(1);o.disconnect()}},{threshold:.6}).observe(cv);
 cv.addEventListener('click',()=>run(to?0:1))})).catch(()=>{});
})();
