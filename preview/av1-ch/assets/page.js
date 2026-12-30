(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=$('#tv'),x=cv.getContext('2d'),W=cv.width,H=cv.height,st=$('.stage');
const rnd=(n=>()=>(n=n*16807%2147483647)/2147483647)(77);
const stars=Array.from({length:90},()=>[rnd()*W,rnd()*H*.5,rnd()*1.7+.4,rnd()*6]);
const dabs=Array.from({length:2600},()=>[rnd()*W,rnd()*H,rnd()]);
const grad=(a,...c)=>{const g=x.createLinearGradient(...a);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g};
const S={movie:{c:'#4a63a8',d(t){const y=H*.6,mx=W*.68;x.fillStyle=grad([0,0,0,y],'#0a1030','#2b3b78','#c9785a');x.fillRect(0,0,W,y);
 stars.forEach(s=>{x.globalAlpha=.4+.6*Math.abs(Math.sin(t*.8+s[3]));x.fillStyle='#fff';x.fillRect(s[0],s[1],s[2],s[2])});x.globalAlpha=1;
 x.fillStyle='#ffe9c4';x.beginPath();x.arc(mx,y-70,62,0,7);x.fill();
 x.fillStyle='#1b2148';x.beginPath();x.moveTo(0,y);for(let i=0;i<=W;i+=12)x.lineTo(i,y-46-Math.sin(i*.011+1)*34-Math.sin(i*.031)*13);x.lineTo(W,y);x.fill();
 x.fillStyle=grad([0,y,0,H],'#7a5570','#141a3f','#070a1c');x.fillRect(0,y,W,H-y);
 for(let i=0;i<46;i++){const p=i/46,yy=y+4+p*p*(H-y),w=(36+p*250)*(.55+.45*Math.sin(t*1.6+i*1.9));x.fillStyle=`rgba(255,222,176,${.55-p*.42})`;x.fillRect(mx-w/2+Math.sin(t+i)*9*p,yy,w,2+p*4)}
 const bx=((t*13)%(W+260))-130,by=y+58+Math.sin(t*1.2)*4;x.fillStyle='#05060f';x.beginPath();x.moveTo(bx-54,by);x.lineTo(bx+58,by);x.lineTo(bx+38,by+17);x.lineTo(bx-40,by+17);x.fill();x.beginPath();x.moveTo(bx,by-6);x.lineTo(bx,by-104);x.lineTo(bx+48,by-6);x.fill();x.beginPath();x.moveTo(bx-6,by-6);x.lineTo(bx-6,by-86);x.lineTo(bx-38,by-6);x.fill();
 x.fillStyle='#000';x.fillRect(0,0,W,44);x.fillRect(0,H-44,W,44)}},
music:{c:'#d5642a',d(t){x.fillStyle='#17110f';x.fillRect(0,0,W,H);const cx=W*.3,cy=H/2,R=H*.41;x.save();x.translate(cx,cy);x.fillStyle='#050505';x.beginPath();x.arc(0,0,R,0,7);x.fill();
 for(let r=R*.4;r<R*.97;r+=6){x.strokeStyle=`rgba(255,255,255,${.05+.05*Math.sin(r)})`;x.beginPath();x.arc(0,0,r,0,7);x.stroke()}
 x.fillStyle='rgba(255,255,255,.09)';for(const a of[.5,3.64]){x.beginPath();x.moveTo(0,0);x.arc(0,0,R*.97,a,a+.42);x.fill()}
 x.rotate(t*3.2);x.fillStyle='#f7c348';x.beginPath();x.arc(0,0,R*.34,0,7);x.fill();x.fillStyle='#b81219';x.beginPath();x.moveTo(0,0);x.arc(0,0,R*.34,0,1.57);x.moveTo(0,0);x.arc(0,0,R*.34,3.14,4.71);x.fill();x.fillStyle='#050505';x.beginPath();x.arc(0,0,9,0,7);x.fill();x.restore();
 const n=22,x0=W*.56,bw=(W*.38)/n;for(let i=0;i<n;i++){const v=.16+.42*Math.abs(Math.sin(t*2.1+i*.62)*Math.cos(t*1.3+i*.27))+.34*Math.abs(Math.sin(t*3.7+i*1.7))*(1-i/n*.6),h=v*H*.72;for(let k=0;k<h;k+=15){x.fillStyle=k>H*.46?'#e03b2c':k>H*.3?'#f7893c':'#f7c348';x.fillRect(x0+i*bw,H*.86-k,bw-6,10)}}}},
sport:{c:'#4f9a45',d(t){const hz=H*.27;x.fillStyle='#141c2b';x.fillRect(0,0,W,hz);for(let i=0;i<520;i++){const d=dabs[i];x.fillStyle=['#5c6b86','#8d5a4a','#c9b77a','#39465e'][i%4];x.globalAlpha=.5+.4*Math.sin(t*3+i);x.fillRect(d[0],20+d[2]*(hz-30),6,7)}x.globalAlpha=1;
 for(const lx of[.12,.88]){const g=x.createRadialGradient(W*lx,18,2,W*lx,18,190);g.addColorStop(0,'#fff');g.addColorStop(.12,'#dfeaffaa');g.addColorStop(1,'#dfeaff00');x.fillStyle=g;x.fillRect(0,0,W,H)}
 const P=(u,v)=>{const s=.5+.5*v;return[W/2+(u-.5)*W*1.5*s,hz+(H-hz)*v*v*.55+(H-hz)*v*.45]};
 x.fillStyle='#24632d';x.fillRect(0,hz,W,H-hz);for(let i=0;i<12;i++){const a=P(i/12,0),b=P((i+1)/12,0),c=P((i+1)/12,1),d=P(i/12,1);x.fillStyle=i%2?'#2f7d38':'#3a8f43';x.beginPath();[a,b,c,d].forEach((p,j)=>j?x.lineTo(...p):x.moveTo(...p));x.fill()}
 x.strokeStyle='#ffffffd9';x.lineWidth=5;x.beginPath();x.moveTo(...P(.5,0));x.lineTo(...P(.5,1));x.moveTo(...P(0,.06));x.lineTo(...P(1,.06));for(let a=0;a<6.4;a+=.1){const p=P(.5+Math.cos(a)*.12,.45+Math.sin(a)*.24);a?x.lineTo(...p):x.moveTo(...p)}x.stroke();
 const k=(t*.38)%2,q=k<1?k:2-k,p=P(.2+q*.6,.62-.2*Math.sin(q*3.14)),z=Math.sin(q*3.14)*150;x.fillStyle='#0005';x.beginPath();x.ellipse(p[0],p[1]+18,24-z*.05,7,0,0,7);x.fill();x.save();x.translate(p[0],p[1]-z);x.rotate(t*5);x.fillStyle='#fff';x.beginPath();x.arc(0,0,21,0,7);x.fill();x.fillStyle='#161616';for(let i=0;i<5;i++){x.beginPath();x.arc(Math.cos(i*1.257)*15,Math.sin(i*1.257)*15,5,0,7);x.fill()}x.beginPath();x.arc(0,0,6,0,7);x.fill();x.restore()}},
art:{c:'#7d6f5c',still:1,d(){x.fillStyle='#efebe2';x.fillRect(0,0,W,H);const m=54;x.save();x.beginPath();x.rect(m,m,W-2*m,H-2*m);x.clip();x.fillStyle='#8fb0b8';x.fillRect(0,0,W,H);
 dabs.forEach((d,i)=>{const[X,Y,r]=d,h1=H*.46-Math.sin(X*.006)*40,h2=H*.62+Math.sin(X*.009+2)*26;let c=Y<h1?['#a9c4c6','#dfc9a6','#8fb0b8','#eedbb9']:Y<h2?['#55786a','#6f8f73','#3f6260','#87a07a']:['#c7a24b','#d9b95f','#a9803b','#b6552f'];x.save();x.translate(X,Y);x.rotate(Y<h1?.12-r*.2:Y<h2?-.5+r*.7:1.2+r*.5);x.globalAlpha=.86;x.fillStyle=c[i%4];x.beginPath();x.ellipse(0,0,26+r*22,6+r*5,0,0,7);x.fill();x.restore()});
 x.globalAlpha=1;x.fillStyle='#f2d58e';x.beginPath();x.arc(W*.72,H*.25,38,0,7);x.fill();for(let i=0;i<7;i++){const X=W*.18+i*52+(i%3)*9,h=130+(i%3)*44;x.fillStyle=i%2?'#23443f':'#2f554a';x.beginPath();x.ellipse(X,H*.64-h/2,17,h/2,0,0,7);x.fill()}
 x.restore();x.strokeStyle='#c9c2b4';x.lineWidth=3;x.strokeRect(m-2,m-2,W-2*m+4,H-2*m+4)}}};
let cur='movie',vis=true,drawn='',t0=performance.now();
const draw=n=>{S[cur].d((n-t0)/1000+4);drawn=cur};
const pick=k=>{cur=k;st.style.setProperty('--c',S[k].c);$$('.ch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s==k));draw(performance.now())};
const loop=n=>{if(vis&&!document.hidden&&!(S[cur].still&&drawn==cur))draw(n);requestAnimationFrame(loop)};
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);pick(cur);if(!still)requestAnimationFrame(loop);
$$('.ch button').forEach(b=>b.onclick=()=>pick(b.dataset.s));
const lt=$('#lt'),dim=()=>st.style.setProperty('--d',lt.value/100*.92);lt.oninput=dim;dim();
$$('[data-x]').forEach(a=>a.onclick=e=>e.preventDefault());
const bg=$('.burger'),nav=$('#nav');const tog=(b,el)=>b.setAttribute('aria-expanded',el.classList.toggle('o'));bg.onclick=()=>tog(bg,nav);const db=$('.drop>button');db.onclick=()=>tog(db,db.parentNode);
$$('#nav>a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('o');bg.setAttribute('aria-expanded',false)}));
document.addEventListener('keydown',e=>{if(e.key=='Escape'){db.parentNode.classList.remove('o');db.setAttribute('aria-expanded',false)}});
const tb=$$('[role=tab]'),sel=i=>tb.forEach((b,j)=>{const on=i==j;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$('#'+b.getAttribute('aria-controls')).hidden=!on});
tb.forEach((b,i)=>{b.onclick=()=>sel(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+tb.length)%tb.length;sel(n);tb[n].focus()}}});
const rail=$('.rail');$$('.arrows button').forEach(b=>b.onclick=()=>rail.scrollBy({left:b.dataset.d*innerWidth*.7,behavior:still?'auto':'smooth'}));
const lb=$('#lb');$$('[data-l]').forEach(b=>b.onclick=()=>{const i=$('img',lb),s=$('img',b);i.src=s.src;i.alt=s.alt;lb.showModal()});lb.onclick=()=>lb.close();
$('form').onsubmit=e=>{e.preventDefault();$('form p').textContent='This is a design preview, so nothing was sent.'};
})();
