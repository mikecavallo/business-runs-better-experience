/* Their fleet runs "from tandems to quints": add rear axles, pick a load, tip the bed. */
(function(){
const $=q=>document.querySelector(q),cv=$('#truck'),c=cv.getContext('2d'),R=matchMedia('(prefers-reduced-motion:reduce)').matches,T=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v;
const MAT={topsoil:['#5a3a26','#3c2517','#7a5338'],sand:['#e2c58c','#c2a062','#f3dcab'],gravel:['#a3a39d','#73736e','#cfcfc8']};
const AX={2:'Tandem',3:'Tri-axle',4:'Quad',5:'Quint'};
let W,H,D,s,ax=5,axs=5,mat='topsoil',tilt=0,want=0,load=1,heap=[],bits=[],raf=0,last=0,vis=false,roll=0;
const VW=980,VH=560,G=510;
function size(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;s=Math.min(W/VW,H/VH);if(!heap.length)heap=new Float32Array(110);draw()}
function wheel(x,y,r,up){c.save();c.translate(x,y-up);c.fillStyle='#17181a';c.beginPath();c.arc(0,0,r,0,T);c.fill();c.strokeStyle='#33353a';c.lineWidth=3;c.beginPath();c.arc(0,0,r-5,0,T);c.stroke();c.fillStyle='#d9dde0';c.beginPath();c.arc(0,0,r*.56,0,T);c.fill();c.fillStyle='#8b9299';c.beginPath();c.arc(0,0,r*.4,0,T);c.fill();c.fillStyle='#2b2d31';for(let i=0;i<8;i++){const a=roll+i*T/8;c.beginPath();c.arc(Math.cos(a)*r*.47,Math.sin(a)*r*.47,1.9,0,T);c.fill()}c.fillStyle='#e9ecee';c.beginPath();c.arc(0,0,r*.17,0,T);c.fill();c.restore()}
const bedL=()=>300+axs*27,rear=()=>250,cab=()=>rear()+bedL()+22;
function pr(x,y,w,h,r,f){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function draw(){c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);c.translate((W-VW*s)/2,H-VH*s);c.scale(s,s);const X0=-(W/s-VW)/2;
 c.fillStyle='#7c4326';c.fillRect(X0,G,W/s,VH-G+4);c.fillStyle='#96552f';c.fillRect(X0,G,W/s,5);
 const L=bedL(),rx=rear(),cx=cab(),r=34;c.fillStyle='rgba(30,10,0,.35)';c.beginPath();c.ellipse((rx+cx+150)/2,G+8,(cx+160-rx)/2,9,0,0,T);c.fill();
 /* heap */const m=MAT[mat];c.fillStyle=m[0];c.beginPath();c.moveTo(-60,G+3);for(let i=0;i<heap.length;i++)c.lineTo(-60+i*4,G+3-heap[i]);c.lineTo(-60+heap.length*4,G+3);c.fill();
 for(let i=2;i<heap.length;i+=1)for(let j=3;j<heap[i];j+=9){const q=(i*37+j*91)%17;c.fillStyle=q<6?m[1]:q>12?m[2]:m[0];c.fillRect(-60+i*4+q%4,G-j+q%5,mat=='gravel'?4.5:3,mat=='gravel'?4:2.4)}
 /* bed */c.save();c.translate(rx+16,G-88);c.rotate(-tilt);const top=-96;
 if(load>.02){c.save();c.beginPath();c.rect(-16,top-60,L+16,170);c.clip();const h=load;c.fillStyle=m[0];c.beginPath();c.moveTo(-10,-10);for(let x=-10;x<=L-8;x+=8){const u=(x+10)/(L+2);c.lineTo(x,-10-(76+44*Math.sin(u*Math.PI)*(.8+.2*Math.sin(x*.05)))*h*(tilt>.3?Math.min(1,.55+(1-u)*.8):1)+Math.sin(x*1.7)*2)}c.lineTo(L-8,-10);c.fill();for(let i=0;i<150;i++){const x=(i*61)%(L-10),y=top-34*h*Math.sin((x+10)/(L+2)*Math.PI)+((i*29)%30);if(y>-14-120*h){c.fillStyle=i%3?m[1]:m[2];c.fillRect(x-6,y+4,mat=='gravel'?6:3.5,mat=='gravel'?5:2.6)}}c.restore()}
 let g=c.createLinearGradient(0,top,0,0);g.addColorStop(0,'#e2221f');g.addColorStop(.55,'#c4120f');g.addColorStop(1,'#8f0b09');c.fillStyle=g;c.beginPath();c.moveTo(-14,top+14);c.lineTo(L-6,top);c.lineTo(L+30,top-8);c.lineTo(L+30,top+4);c.lineTo(L,top+16);c.lineTo(L,4);c.lineTo(0,4);c.closePath();c.fill();
 c.fillStyle='rgba(255,255,255,.2)';c.fillRect(-10,top+13,L+6,3);for(let x=22;x<L-8;x+=(L-20)/9){pr(x,top+17,9,82,1,'rgba(70,0,0,.35)');pr(x,top+17,2.4,82,0,'rgba(255,255,255,.18)')}pr(0,-2,L,10,1,'#5e0605');
 /* tailgate hangs plumb once the bed is up */c.save();c.translate(-14,top+14);c.rotate(tilt>.12?Math.min(tilt,1)*1.15:.0);pr(-5,0,9,100,1,'#a40e0b');c.restore();c.restore();
 /* lift cylinder */const hx=rx+16+Math.cos(-tilt)*(L-26)-Math.sin(-tilt)*0,hy=G-88+Math.sin(-tilt)*(L-26);if(tilt>.02){c.strokeStyle='#3c3f44';c.lineWidth=17;c.beginPath();c.moveTo(cx-34,G-84);c.lineTo(cx-34+(hx-cx+34)*.5,G-84+(hy-G+84)*.5);c.stroke();c.strokeStyle='#c9ced2';c.lineWidth=10;c.beginPath();c.moveTo(cx-34+(hx-cx+34)*.45,G-84+(hy-G+84)*.45);c.lineTo(hx,hy);c.stroke()}
 /* frame, axles */pr(rx+4,G-84,cx-rx+190,15,2,'#222428');const n=Math.ceil(axs-.001);for(let i=0;i<n;i++){const k=i<2?1:cl(axs-i,0,1),x=i<2?rx+62+i*76:rx+62+76+(i-1)*(i<2?76:72);const lift=(1-k)*26;c.globalAlpha=i<2?1:cl(k*3,0,1);wheel(x,G-r,r-(i>1?4:0),lift-(i>1?0:0)+(i>1?-4:0));c.globalAlpha=1}
 pr(rx+20,G-83,178,6,3,'#15161a');
 /* cab: long white hood like theirs */c.fillStyle='rgba(0,0,0,.25)';c.fillRect(cx+2,G-74,12,20);g=c.createLinearGradient(0,G-214,0,G-60);g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#eef1f3');g.addColorStop(1,'#c5ccd2');c.fillStyle=g;c.beginPath();c.moveTo(cx,G-66);c.lineTo(cx,G-196);c.quadraticCurveTo(cx+2,G-214,cx+20,G-214);c.lineTo(cx+64,G-212);c.quadraticCurveTo(cx+80,G-210,cx+86,G-196);c.lineTo(cx+100,G-152);c.lineTo(cx+176,G-140);c.quadraticCurveTo(cx+194,G-136,cx+196,G-114);c.lineTo(cx+198,G-62);c.lineTo(cx+176,G-62);c.arc(cx+136,G-r,45,-.72,Math.PI+.72,true);c.closePath();c.fill();
 c.fillStyle='#233744';c.beginPath();c.moveTo(cx+40,G-198);c.lineTo(cx+64,G-198);c.quadraticCurveTo(cx+72,G-197,cx+76,G-188);c.lineTo(cx+88,G-152);c.lineTo(cx+40,G-152);c.closePath();c.fill();c.fillStyle='rgba(190,225,240,.5)';c.beginPath();c.moveTo(cx+56,G-198);c.lineTo(cx+64,G-198);c.lineTo(cx+60,G-152);c.lineTo(cx+44,G-152);c.fill();
 c.strokeStyle='#b6bec5';c.lineWidth=1.6;c.strokeRect(cx+34,G-204,60,122);pr(cx+40,G-136,13,4,2,'#6d757c');pr(cx+189,G-130,9,58,2,'#aeb6bd');pr(cx+182,G-122,11,17,3,'#fff6cf');pr(cx+170,G-66,36,14,3,'#cfd5da');c.fillStyle='#ff9a2e';for(const q of[16,32,48])c.fillRect(cx+q,G-218,8,4);
 c.fillStyle='#c4120f';c.font='italic 900 17px Georgia,serif';c.fillText('Everett’s',cx+106,G-116);
 /* stack, tank */pr(cx-13,G-236,9,170,3,'#b9c0c6');pr(cx-14,G-196,11,70,3,'#8d959c');pr(cx+30,G-76,64,27,9,'#ccd3d8');c.fillStyle='rgba(255,255,255,.7)';c.fillRect(cx+36,G-72,52,4);
 wheel(cx+136,G-r,r,0);
 for(const b of bits){c.fillStyle=m[b.k];c.fillRect(b.x,b.y,b.s,b.s*.8)}}
function step(dt){axs+=cl(ax-axs,-dt*2.6,dt*2.6);tilt+=cl(want-tilt,-dt*.9,dt*.62);
 if(tilt>.36&&load>0){const f=dt*(.16+(tilt-.36)*.75);const a=Math.min(load,f);load-=a;const x=rear()+16-Math.cos(tilt)*18,y=G-94+Math.sin(tilt)*14;for(let i=0;i<Math.ceil(a*620);i++)bits.push({x:x-Math.random()*22,y:y-Math.random()*70*Math.max(.25,load),vx:-50-Math.random()*70,vy:20+Math.random()*50,s:(mat=='gravel'?6:4)+Math.random()*3,k:Math.random()*3|0});if(load<.01)load=0}
 for(const b of bits){b.vy+=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;const i=Math.round((b.x+60)/4);if(i>=0&&i<heap.length&&b.y>=G-heap[i]){heap[i]+=4.6;b.dead=1}else if(b.y>G+4)b.dead=1}bits=bits.filter(b=>!b.dead);
 const q=mat=='gravel'?3:mat=='sand'?2.5:2.8;for(let n=0;n<6;n++)for(let i=1;i<heap.length-1;i++)for(const k of[-1,1]){const d=heap[i]-heap[i+k];if(d>q){const v=(d-q)*.28;heap[i]-=v;heap[i+k]+=v}}}
function moving(){return Math.abs(ax-axs)>.001||Math.abs(want-tilt)>.001||bits.length||(tilt>.36&&load>0)}
function loop(t){raf=0;if(!vis)return;const dt=Math.min(.04,(t-last)/1e3||0);last=t;step(dt);draw();if(moving())raf=requestAnimationFrame(loop);else said()}
function kick(){if(R){for(let i=0;i<900&&moving();i++)step(.04);draw();said();return}if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(loop)}}
function said(){$('#tsay').textContent=load<=0&&tilt<.05?'Empty. Pick a load to fill it again.':load<=0?'All out.':Math.max(tilt,want)>.05?'Tipping.':AX[ax]+' truck, loaded'}
const sl=$('#tip');sl.oninput=()=>{want=sl.value/100*.84;said();kick()};
function fill(){heap.fill(0);bits=[];load=1;want=tilt=0;sl.value=0}
document.querySelectorAll('[data-ax]').forEach(b=>b.onclick=()=>{ax=+b.dataset.ax;document.querySelectorAll('[data-ax]').forEach(x=>x.setAttribute('aria-pressed',x==b));said();kick()});
document.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>{mat=b.dataset.load;document.querySelectorAll('[data-load]').forEach(x=>x.setAttribute('aria-pressed',x==b));fill();said();vis=true;draw();kick()});
size();said();addEventListener('resize',size);new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()}).observe(cv);
window.truckState=()=>({tilt,load,ax:axs});
})();
