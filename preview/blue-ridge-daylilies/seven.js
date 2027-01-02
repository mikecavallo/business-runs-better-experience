// Robert's seven: one cross, seven flowers, opening one after another
import{bloom}from'./bloom.js';
export function seven(calm){
 const box=document.getElementById('kids'),cv=document.getElementById('kidsgl'),again=document.getElementById('reopen'),im=[...box.querySelectorAll('img')];if(calm)return;
 let g=null,fs=null,run=0,done=false;try{g=bloom(cv)}catch(e){console.warn(e)}if(!g){cv.remove();return}
 box.classList.add('wait');
 const load=async()=>{if(!fs){im.forEach(i=>i.loading='eager');await Promise.all(im.map(i=>i.decode()));fs=im.map(i=>g.add(i,{s:[i.naturalWidth,i.naturalHeight],c:i.dataset.c.split(',').map(Number)},512))}};
 const show=()=>{box.classList.remove('wait');cv.classList.remove('on');done=true;again.classList.remove('off')};
 async function play(){const me=++run;try{await load()}catch(e){show();return}if(me!==run)return;box.classList.add('wait');cv.classList.add('on');
  const t0=performance.now(),step=t=>{if(me!==run)return;const s=(t-t0)/1000,r=cv.getBoundingClientRect();let last=1;
   g.paint(im.map((i,n)=>{const q=i.getBoundingClientRect(),m=Math.max(i.naturalWidth,i.naturalHeight),k=Math.min(q.width/i.naturalWidth,q.height/i.naturalHeight)*m,a=s-n*.3,p=Math.min(1,Math.max(0,a/2.9)),z=1-Math.pow(1-p,1.7);last=Math.min(last,p);const gr=Math.min(1,Math.max(0,a/.7));return{f:fs[n],o:.1+.9*z*z*(3-2*z),size:k/r.width*(1-Math.pow(1-gr,3))*(.5+.5*Math.min(1,p*1.35)**.8),x:(q.left+q.width/2-r.left)/r.width-.5,y:-((q.top+q.height/2-r.top)-r.height/2)/r.width}}));
   if(last<1)requestAnimationFrame(step);else show()};requestAnimationFrame(step)}
 cv.addEventListener('webglcontextlost',()=>{run++;show();again.remove()});
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();play()}},{threshold:.35}).observe(box);
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();load().catch(()=>{})}},{rootMargin:'600px'}).observe(box);
 again.onclick=()=>{again.classList.add('off');box.focus({preventScroll:true});play()};
}
