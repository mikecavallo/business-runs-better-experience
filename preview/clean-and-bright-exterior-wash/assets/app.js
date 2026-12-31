(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,A=27,B=41;
const st=$('.stage'),cv=$('#cv'),x=cv.getContext('2d'),c=$('#clean'),b=$('#bright'),li=[...document.querySelectorAll('#done li')],at=[8.7,11,16.7,26.6,40.6],fr=[];
const load=i=>new Promise(r=>{const m=new Image;m.onload=()=>{fr[i]=m;r()};m.onerror=()=>r();m.src='assets/f'+i+'.webp'});
let k=0,to=0,raf=0,last=-1,t0=0;
// k runs 0 to 27 (the rinse goes down the house) and 27 to 41 (night falls, bulbs come on)
const draw=()=>{let i=Math.round(k);while(i>0&&!fr[i])i--;if(i!==last&&fr[i]){last=i;x.clearRect(0,0,1170,889);x.drawImage(fr[i],0,0);cv.classList.add('on')}
  const n=Math.max(0,(k-A)/(B-A));st.style.setProperty('--n',Math.min(1,n*1.25).toFixed(3));st.classList.toggle('night',n>.4);st.classList.toggle('isclean',k>17);st.classList.toggle('isbright',n>.25);li.forEach((e,j)=>e.classList.toggle('ok',k>=at[j]))};
const step=t=>{const dt=Math.min(50,t-t0)/1000;t0=t;const d=Math.sign(to-k),v=d<0?26:k<A?7.5:6.3;k+=d*v*dt;if((to-k)*d<=0)k=to;draw();if(k!==to)raf=requestAnimationFrame(step);else raf=0};
const go=v=>{to=v;st.classList.add('touched');c.setAttribute('aria-pressed',v>=A);b.setAttribute('aria-pressed',v>=B);$('#live').textContent=v==0?'The house is dirty again.':v==A?'The house is rinsed clean, from the roof down to the driveway.':'The house is clean, night falls, and the Christmas lights come on.';if(still){k=to;draw();return}if(!raf){t0=performance.now();raf=requestAnimationFrame(step)}};
c.onclick=()=>go(to>=A?0:A);b.onclick=()=>go(to>=B?A:B);cv.onclick=()=>go(to==0?A:to==A?B:0);
load(0).then(()=>{draw();return Promise.all([...Array(B)].map((_,i)=>load(i+1)))}).then(()=>{last=-1;draw()});
window.__s=()=>({k:Math.round(k*10)/10,to});
const menu=$('.menu'),nav=$('#nav'),mm=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};menu.onclick=()=>mm(!nav.classList.contains('open'));nav.onclick=()=>mm(false);addEventListener('keydown',e=>{if(e.key=='Escape')mm(false)});
$('#form').onsubmit=e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Clean & Bright Exterior Wash at (910) 209-3145.'};
})();
