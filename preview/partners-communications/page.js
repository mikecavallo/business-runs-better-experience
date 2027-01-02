// The conduit that runs down the page, the light that follows the reader along it, and the preview form.
(()=>{
const $=i=>document.getElementById(i),box=$('below'),svg=$('duct'),pulse=$('pulse'),f=$('f'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let tab=[],end=0,cur=-1,raf=0;
function lay(){
  const b=box.getBoundingClientRect(),w=box.clientWidth,h=box.clientHeight,small=w<=760,th=small?11:17,G=[...box.querySelectorAll('.g')].map(e=>{const r=e.getBoundingClientRect();return [r.left-b.left+r.width/2,r.top-b.top,r.bottom-b.top]});
  const fr=f.getBoundingClientRect(),fx=small?G[0][0]:fr.left-b.left,fy=fr.top-b.top;
  let d=`M${G[0][0]} -10`,x=G[0][0],y=-10;tab=[];const put=(X,Y)=>{while(tab.length*4<=Y)tab.push(X)};
  G.forEach(([gx,t,bt],i)=>{const last=i===G.length-1;if(last)bt=Math.min(bt,fy+50);if(t>y+6){const m=(t-y)/2;d+=`C${x} ${y+m} ${gx} ${t-m} ${gx} ${t}`;for(let k=0;k<=60;k++){const u=k/60,v=1-u;put(v*v*v*x+3*v*v*u*x+3*v*u*u*gx+u*u*u*gx,v*v*v*y+3*v*v*u*(y+m)+3*v*u*u*(t-m)+u*u*u*t)}}d+=`L${gx} ${bt}`;put(gx,bt);x=gx;y=bt});
  const tx=small?fr.left-b.left:fx,ty=small?fy+34:y+38;if(small){d+=`L${x} ${ty-22}`;put(x,ty-22);y=ty-22}d+=`Q${x} ${ty} ${tx+2} ${ty}`;end=ty;for(let k=0;k<=20;k++){const u=k/20,v=1-u;put(v*v*x+2*v*u*x+u*u*tx,v*v*y+2*v*u*ty+u*u*ty)}
  svg.setAttribute('width',w);svg.setAttribute('height',h);svg.setAttribute('viewBox',`0 0 ${w} ${h}`);const P=(s,c,o,x)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${s}" ${o?`opacity="${o}"`:''} ${x||''}/>`;
  svg.innerHTML=P(th*1.9,'#1a0b06',.34)+P(th*1.25,'#7d2b00')+P(th,'#ff6a13')+`<g transform="translate(${-th*.2} 0)">${P(th*.18,'#ffc79b')}</g>`;cur=-1;move()}
function move(){raf=0;const r=box.getBoundingClientRect(),y=Math.min(end,Math.max(0,innerHeight*.5-r.top));if(y===cur)return;cur=y;const x=tab[Math.min(tab.length-1,Math.round(y/4))]||0;pulse.style.transform=`translate(${x}px,${y}px)`;pulse.style.opacity=r.top>innerHeight*.5?0:1;f.classList.toggle('live',y>=end-4||calm)}
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(move)},{passive:true});new ResizeObserver(lay).observe(box);lay();
f.addEventListener('submit',e=>{e.preventDefault();const o=f.querySelector('.out'),n=f.elements.name,m=f.elements.email;if(!n.value.trim()){o.textContent='Please fill in your name.';n.focus();return}if(!/^\S+@\S+\.\S+$/.test(m.value)){o.textContent='Please enter a working email address.';m.focus();return}o.textContent='This is a design preview. Nothing was sent. Please email office@partnerscommunications.com.'});
})();
