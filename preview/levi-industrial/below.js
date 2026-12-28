(()=>{
// true-ratio rings from 3 to 102 inches, all standing on one line
const s=document.querySelector('#rings');if(s)s.innerHTML=[3,8,16,26,40,60,80,102].map(d=>{const r=d*1.2;return `<circle cx="260" cy="${(258-r).toFixed(1)}" r="${r.toFixed(1)}"/>`}).join('');
// one small ring for each of four thousand heads
const c=document.querySelector('#heads');if(!c)return;const x=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let W,H,go=0,t0=0;
const N=4000;function lay(){const d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
function draw(k){x.clearRect(0,0,W,H);const want=Math.sqrt(N*W/H),cols=[25,32,40,50,80,100,125].reduce((p,q)=>Math.abs(q-want)<Math.abs(p-want)?q:p),rows=N/cols,a=W/cols,b=H/rows,r=Math.min(a,b)*.33,n=Math.floor(N*k);x.lineWidth=Math.max(1,r*.42);
 for(const [col,m] of [['#3f86c8',0],['#8fc0ee',1],['#d79a52',2]]){x.strokeStyle=col;x.beginPath();for(let i=0;i<n;i++){const h=(i*7919)%97;if((h<9?2:h<30?1:0)!==m)continue;const u=(i%cols+.5)*a,v=H-(Math.floor(i/cols)+.5)*b;x.moveTo(u+r,v);x.arc(u,v,r,0,6.2832)}x.stroke()}}
const run=t=>{t0=t0||t;const q=Math.min(1,(t-t0)/1500);draw(1-(1-q)**3);if(q<1)requestAnimationFrame(run);else go=2};
new ResizeObserver(()=>{lay();if(go===2||calm)draw(1)}).observe(c);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!go){go=1;o.disconnect();calm?(draw(1),go=2):requestAnimationFrame(run)}},{threshold:.25}).observe(c);
})();
