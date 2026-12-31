(function(){
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)');
function seg(id,fn){const b=[...$(id).children];b.forEach((e,i)=>e.onclick=()=>{b.forEach(q=>q.setAttribute('aria-pressed',q===e));fn(i)})}
/* stay prices, from their Additional Information page */
let deluxe=0,kids=1,nights=3;
function price(){const long=nights>30,t=long?32*kids*nights:(60+32*(kids-1))*nights;$('nn').textContent=nights;$('sum').textContent='$'+t.toLocaleString('en-US');$('how').textContent=long?`Over 30 nights is $32 per night per K9 kid.`:kids>1?`$60 per night, plus $32 for each additional K9 kid in the same kennel.`:`$60 per night. Over 30 nights it’s $32.`;$('dim').textContent=deluxe?'Room 5 x 6 ft, patio 5 x 6 ft: 60 sq ft':'Room 5 x 5 ft, patio 5 x 5 ft: 50 sq ft'}
/* the suite, seen from above, in feet */
const cv=$('suite'),x=cv.getContext('2d');let S=1,D=1,W=0,Hh=0,bg,raf=0,last=0,seen=false,depth=5,pack=[];const FT=34,KN=['corgi','jack','shag'];
function rnd(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function paint(){const r=cv.getBoundingClientRect();if(!r.width)return;D=Math.min(devicePixelRatio||1,2);W=r.width;Hh=r.height;cv.width=W*D;cv.height=Hh*D;S=Math.min(W/(12.4*FT),Hh/(7.7*FT));bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;const g=bg.getContext('2d'),R=rnd(5),h=depth*FT,L=5*FT;g.fillStyle='#b9b4a6';g.fillRect(0,0,bg.width,bg.height);g.setTransform(S*D,0,0,S*D,W*D/2,Hh*D/2);
 for(let i=0;i<5000;i++){g.fillStyle=R()<.5?'#ffffff1c':'#4f493c1c';g.fillRect((R()-.5)*900,(R()-.5)*500,2.4,2.4)}
 // room floor
 g.fillStyle='#d9cdb4';g.fillRect(-L,-h/2,L,h);for(let y=-h/2,i=0;y<h/2;y+=17,i++){g.fillStyle=['#d6c5a4','#cdb992','#dccdb0','#c9b48b'][i%4];g.fillRect(-L,y,L,Math.min(17,h/2-y));g.fillStyle='#8c754c66';g.fillRect(-L,y,L,1);g.fillRect(-L+((i*53)%150)+8,y,1,Math.min(17,h/2-y));for(let k=0;k<9;k++){g.fillStyle='#8c754c22';g.fillRect(-L+R()*L*.8,y+2+R()*13,20+R()*26,.8)}}
 // window light
 g.fillStyle='#fff6cf66';g.beginPath();g.moveTo(-L,-h*.2);g.lineTo(-L+78,-h*.08);g.lineTo(-L+78,h*.2);g.lineTo(-L,h*.08);g.fill();
 // K9 grass
 g.fillStyle='#4f8a2f';g.fillRect(0,-h/2,L,h);for(let i=0;i<9000;i++){const X=R()*L,Y=-h/2+R()*h;g.strokeStyle=`hsl(${98+R()*14} ${45+R()*12}% ${27+R()*20}%)`;g.lineWidth=.8;g.beginPath();g.moveTo(X,Y);g.lineTo(Math.min(L,X+1+R()*3),Y-2-R()*3);g.stroke()}g.fillStyle='#0d240a40';g.fillRect(0,-h/2,L*.22,h);
 // raised bed
 g.save();g.translate(-L+62,-h/2+44);g.shadowColor='#3b2c1088';g.shadowBlur=8*S*D;g.shadowOffsetX=5*S*D;g.shadowOffsetY=6*S*D;g.fillStyle='#3a4163';g.beginPath();g.roundRect(-46,-30,92,60,5);g.fill();g.shadowColor='transparent';g.strokeStyle='#e4e6ee';g.lineWidth=5;g.stroke();for(const a of[-46,46])for(const b of[-30,30]){g.fillStyle='#aeb2c4';g.beginPath();g.arc(a,b,6,0,7);g.fill()}for(let i=-40;i<42;i+=7){g.fillStyle='#ffffff14';g.fillRect(i,-26,2,52)}g.restore();
 // bowls
 for(const[a,b,c]of[[-28,h/2-24,'#86c9ea'],[-60,h/2-24,'#9a6a3c']]){g.fillStyle='#00000030';g.beginPath();g.arc(a+3,b+3,13,0,7);g.fill();g.fillStyle='#eef0f4';g.beginPath();g.arc(a,b,13,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(a,b,9,0,7);g.fill()}
 // walls, doggie door, patio fence, window
 g.shadowColor='#00000066';g.shadowBlur=8*S*D;g.shadowOffsetX=4*S*D;g.shadowOffsetY=5*S*D;g.fillStyle='#f4f3ee';const t=10;g.fillRect(-L-t,-h/2-t,L+t,t);g.fillRect(-L-t,h/2,L+t,t);g.fillRect(-L-t,-h/2-t,t,h+t*2);g.fillRect(-t/2,-h/2-t,t,h/2+t-30);g.fillRect(-t/2,30,t,h/2+t-30);g.fillStyle='#b5321c';g.fillRect(-t/2-1,-34,t+2,6);g.fillRect(-t/2-1,28,t+2,6);
 g.fillStyle='#8b93a0';g.fillRect(0,-h/2-5,L+3,4);g.fillRect(0,h/2+1,L+3,4);g.fillRect(L,-h/2-5,4,h+10);for(let i=0;i<=5;i++){g.fillRect(i*FT-3,-h/2-8,8,8);g.fillRect(i*FT-3,h/2,8,8)}for(let i=0;i<=depth;i++)g.fillRect(L-2,-h/2+i*FT-4,8,8);
 g.shadowColor='transparent';g.fillStyle='#9fd3ea';g.fillRect(-L-t+2,-h*.2,t-4,h*.28);
 // feet along the edge
 g.fillStyle='#262a4f';g.font=`700 ${Math.max(13,12/S)}px Asap,Arial,sans-serif`;g.textAlign='center';g.fillText('Room 5 ft',-L/2,-h/2-20);g.fillText('Patio 5 ft',L/2,-h/2-20);g.save();g.translate(L+26,0);g.rotate(Math.PI/2);g.fillText(depth+' ft',0,0);g.restore();draw()}
const inX=v=>v<0;
function place(){pack=KN.slice(0,kids).map((k,i)=>{const o=pack[i];if(o){o.y=Math.max(-depth*FT/2+30,Math.min(depth*FT/2-30,o.y));return o}const d=new Dogs.Dog(k,i%2?80:-70,i*34-20,i%2?2.6:.3,.92);d.vx=d.vy=0;d.t=1+i;d.go=null;return d})}
function tick(dt){const h=depth*FT/2-32;for(const d of pack){d.t-=dt;if(!d.go&&d.t<0){const side=Math.random()<.66?-Math.sign(d.x):Math.sign(d.x);d.go=[side*(46+Math.random()*82),(Math.random()*2-1)*h]}let vx=0,vy=0;if(d.go){let[a,b]=d.go;if(inX(a)!==inX(d.x)){const s=Math.sign(d.x)||1;if(Math.abs(d.y)>9&&Math.abs(d.x)>30){a=s*42;b=0;if(Math.abs(d.x-a)<14&&Math.abs(d.y)<14){a=-s*30}}else{a=-s*60;b=0}}else if(Math.abs(d.x)<44&&Math.abs(d.y)>14){a=Math.sign(d.x)*60}const p=a-d.x,q=b-d.y,c=Math.hypot(p,q);if(c<8&&a===d.go[0]){d.go=null;d.t=1+Math.random()*3.5}else{vx=p/c*54;vy=q/c*54;d.w=(d.w||0)+dt;if(d.w>9){d.w=0;d.go=null;d.t=.5}}}else d.w=0;
 for(const o of pack)if(o!==d){const p=d.x-o.x,q=d.y-o.y,c=Math.hypot(p,q)||1;if(c<52&&inX(o.x)===inX(d.x)&&Math.abs(d.x)>40){vx+=p/c*(52-c)*1.6;vy+=q/c*(52-c)*1.6}}
 d.vx+=(vx-d.vx)*Math.min(1,dt*6);d.vy+=(vy-d.vy)*Math.min(1,dt*6);const m=Math.hypot(d.vx,d.vy);d.step(dt,m<5?0:d.vx,m<5?0:d.vy,null);const lim=5*FT-34;d.x=Math.max(-lim,Math.min(lim,d.x));d.y=Math.max(-h-4,Math.min(h+4,d.y))}}
function draw(){if(!bg)return;x.setTransform(1,0,0,1,0,0);x.drawImage(bg,0,0);x.setTransform(S*D,0,0,S*D,W*D/2,Hh*D/2);for(const d of[...pack].sort((a,b)=>a.y-b.y))d.draw(x,8)}
function loop(t){raf=0;tick(Math.max(0,Math.min(.045,(t-last)/1000)));last=t;draw();run()}
function run(){if(!raf&&seen&&!document.hidden&&!still.matches)raf=requestAnimationFrame(loop)}
const all=()=>{price();place();draw()};
seg('kind',i=>{deluxe=i;depth=i?6:5;place();paint();all()});seg('kids',i=>{kids=i+1;all()});$('nights').oninput=e=>{nights=+e.target.value;price()};
place();price();new ResizeObserver(paint).observe(cv);document.fonts.ready.then(paint);new IntersectionObserver(e=>{seen=e[0].isIntersecting;last=performance.now();run()}).observe(cv);document.addEventListener('visibilitychange',run);
const B=['$25 to $35','$35 to $45','$45 to $65','$65 to $85'],F=['$65 to $70','$75 to $85','$90 to $105','$120 to $160'],gr=i=>{$('g1').textContent=B[i];$('g2').textContent=F[i]};seg('size',gr);gr(1);
let tt;document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(!a)return;e.preventDefault();const t=$('toast');t.textContent=a.dataset.x+' will work on the finished site.';t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3200)});
$('form').onsubmit=e=>{e.preventDefault();$('sent').textContent='This is a preview, so nothing was sent. Call Liz at 910-237-4523.'};
})();
