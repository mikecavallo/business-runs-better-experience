(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=t=>t*t*(3-2*t);
// ---- five photos of one house. SRC: the same four door corners in each photo. REST: where they sit in the frame at each stage
const SRC=[[[440.4,776.5],[430.5,991.7],[1159.7,778.2],[1166.8,967.1]],[[600.0,547.0],[604.0,751.0],[1431.0,512.0],[1439.0,752.0]],[[144.8,785.5],[105.4,1069.7],[1143.0,778.8],[1161.6,1081.2]],[[631.9,545.4],[641.6,733.4],[1393.5,425.2],[1416.0,760.4]],[[834.0,654.2],[823.9,837.3],[1515.9,616.0],[1518.8,1016.8]]],REST=[[[0.32661,0.58722],[0.31913,0.80405],[0.87017,0.58893],[0.87554,0.77926]],[[0.27024,0.5871],[0.27347,0.80645],[0.9404,0.54946],[0.94685,0.80753]],[[0.11667,0.58894],[0.08491,0.89448],[0.92154,0.58173],[0.93654,0.90684]],[[0.25073,0.58315],[0.25855,0.78523],[0.86472,0.45394],[0.88286,0.81425]],[[0.5272,0.4874],[0.52006,0.65988],[1.00897,0.45142],[1.01102,0.82898]]],BUMP=[[0.017,-0.001,-0.033],[0.3439,-0.2505,0.1447],[0.2936,-0.0,-0.0005],[0.0736,0.0005,0.0001]];
const view=$('#view'),lays=$$('.lay'),imgs=lays.map(l=>$('img',l)),line=$('#line');let VW=0,VH=0;
function solve(a,b){const M=[];for(let i=0;i<4;i++){const[x,y]=a[i],[u,v]=b[i];M.push([x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-v*x,-v*y,v])}for(let i=0;i<8;i++){let p=i;for(let j=i+1;j<8;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[i],M[p]]=[M[p],M[i]];for(let j=0;j<8;j++)if(j!==i){const f=M[j][i]/M[i][i];for(let k=i;k<9;k++)M[j][k]-=f*M[i][k]}}return M.map((r,i)=>r[8]/r[i])}
const place=(i,an)=>{const h=solve(SRC[i],an.map(p=>[p[0]*VW,p[1]*VH]));imgs[i].style.transform=`matrix3d(${h[0]},${h[3]},0,${h[6]},${h[1]},${h[4]},0,${h[7]},0,0,1,0,${h[2]},${h[5]},0,1)`};
let seen='';function photos(u){u=clamp(u,0,4);const k=Math.min(3,Math.floor(u)),t=clamp((u-k-.07)/.86,0,1),e=sm(t),b=Math.sin(Math.PI*t),[z,px,py]=BUMP[k],key=k+'|'+t.toFixed(4)+VW;if(key===seen)return;seen=key;
 const an=REST[k].map((p,i)=>{const q=REST[k+1][i];return[(p[0]+(q[0]-p[0])*e-.5)*(1+z*b)+.5+px*b,(p[1]+(q[1]-p[1])*e-.5)*(1+z*b)+.5+py*b]});
 lays.forEach((l,i)=>{const on=(i===k&&t<1)||(i===k+1&&t>0);l.style.visibility=on?'visible':'hidden';if(on)place(i,an)});
 lays[k].style.clipPath='none';lays[k+1].style.clipPath=t<1?`inset(0 ${(100-e*100).toFixed(2)}% 0 0)`:'none';line.style.transform=`translateX(${e*VW}px)`;line.style.opacity=t>0&&t<1?.9:0}
// ---- the tape
const tape=$('#tape'),cv=$('#blade'),x=cv.getContext('2d'),hook=$('#hook'),snap=$('#snap'),names=$$('.stages button'),NAME=names.map(b=>b.textContent);
let W=0,H=0,D=1,X0=0,L=0,BY=0,small=false,h=0,vh=0,mode='rest',goal=0,grab=null,sag=0,vs=0,shake=0,vk=0,raf=0,last=0,auto=null,ready=false,stage=-1,twist=0;
const TW=()=>small?27:36;
function fit(){VW=view.clientWidth;VH=view.clientHeight;const u=L?h/L:0;W=tape.clientWidth;H=tape.clientHeight;small=innerWidth<=900;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;X0=small?92:Math.max(150,W*.0361+128);L=W-X0-(small?34:Math.max(54,W*.036+26));BY=H-(small?66:78);h=u*L;goal=mode==='rest'?h:goal;seen='';paint()}
const yAt=(q,len)=>{const s=len?q/len:0;return BY+sag*4*s*(1-s)+shake*Math.sin(Math.PI*2*s)*(1-s*.3)};
function rr(a,b,w,k,r){x.beginPath();x.roundRect(a,b,w,k,r)}
function paint(){x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);const len=h+(small?16:24),tw=TW(),n=Math.max(8,Math.ceil(len/14)),P=[];for(let i=0;i<=n;i++){const q=len*i/n;P.push([X0+q,yAt(q,len)])}
 const strip=(o0,o1,c)=>{x.beginPath();P.forEach(([a,b],i)=>i?x.lineTo(a,b+o0):x.moveTo(a,b+o0));for(let i=n;i>=0;i--)x.lineTo(P[i][0],P[i][1]+o1);x.closePath();x.fillStyle=c;x.fill()};
 // soft shadow, then the curved steel: lit along the top lip, darker through the hollow
 x.save();x.filter='none';x.globalAlpha=.28;strip(tw/2+2,tw/2+12,'#000');x.globalAlpha=.16;strip(tw/2+12,tw/2+20,'#000');x.restore();
 const bands=[[-.5,-.42,'#fff1a6'],[-.42,-.25,'#ffd83d'],[-.25,.02,'#f7c71f'],[.02,.24,'#eab514'],[.24,.4,'#d9a30f'],[.4,.5,'#a87a08']];for(const[a,b,c]of bands)strip(a*tw-.4,b*tw+.4,c);
 // print: zero is at the hook
 const inch=small?34:46,hx=X0+len;x.fillStyle='#17130c';x.textAlign='right';x.textBaseline='middle';for(let q=1;q*inch/8<len-3;q++){const a=len-q*inch/8;if(a<2)break;const y=yAt(a,len),m=q%8===0?tw*.98:q%4===0?tw*.42:q%2===0?tw*.3:tw*.19;x.globalAlpha=.9;x.fillRect(X0+a-.6,y-tw/2+.5,q%8===0?1.5:1.1,m-1);if(q%8===0&&a>14){const N=q/8;x.font=`700 ${small?16:21}px RedHat,Arial`;x.fillStyle=N%12===0?'#b3210f':'#17130c';x.fillText(N,X0+a-4,y+tw*.14);x.fillStyle='#17130c'}}x.globalAlpha=1;
 // hook: a bent steel tab with two rivets
 const ye=yAt(len,len);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(hx-2,ye+tw/2,10,9);let g=x.createLinearGradient(0,ye-tw/2,0,ye+tw/2);g.addColorStop(0,'#f5f5f3');g.addColorStop(.5,'#b9bab8');g.addColorStop(1,'#7d7e7c');x.fillStyle=g;rr(hx-(small?17:24),ye-tw*.34,small?19:26,tw*.68,3);x.fill();g=x.createLinearGradient(hx,0,hx+8,0);g.addColorStop(0,'#e4e4e2');g.addColorStop(1,'#7b7c7a');x.fillStyle=g;rr(hx-1,ye-tw*.62,small?6:8,tw*1.36,2);x.fill();x.fillStyle='#6a6b69';for(const o of small?[-11]:[-17,-8]){x.beginPath();x.arc(hx+o,ye,small?2.2:2.8,0,7);x.fill()}
 // case
 const cw=small?80:116,ch=small?84:118,cx=X0-cw,cy=BY+TW()/2+(small?9:12)-ch;x.save();x.translate(cx+cw*.5,cy+ch);x.rotate(twist);x.translate(-cw*.5,-ch);x.fillStyle='rgba(0,0,0,.4)';rr(5,ch-6,cw-6,12,6);x.fill();g=x.createLinearGradient(0,0,cw*.5,ch);g.addColorStop(0,'#4b4641');g.addColorStop(.35,'#2a2622');g.addColorStop(1,'#0d0b09');x.fillStyle=g;x.beginPath();x.roundRect(0,0,cw,ch,[cw*.3,cw*.36,cw*.07,cw*.2]);x.fill();x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=1.2;x.stroke();
 const c=cw*.47,d=ch*.45,r=cw*.33;g=x.createRadialGradient(c-r*.4,d-r*.5,r*.1,c,d,r*1.1);g.addColorStop(0,'#f2b16a');g.addColorStop(.5,'#cd802d');g.addColorStop(1,'#8f5212');x.fillStyle=g;x.beginPath();x.arc(c,d,r,0,7);x.fill();x.strokeStyle='#120f0c';x.lineWidth=2.5;x.stroke();x.fillStyle='#15120f';x.textAlign='center';x.font=`${small?15:22}px Abril,Georgia,serif`;x.fillText('Perez',c,d+1);
 x.fillStyle='#0a0807';rr(cw-(small?9:13),ch-(small?9:12)-TW()-2,small?11:15,TW()+4,3);x.fill();x.fillStyle=mode==='lock'||mode==='rest'?'#f4c220':'#b9930f';rr(cw*.66,mode==='grab'?-5:-2,cw*.2,small?9:12,4);x.fill();x.restore();
 hook.style.transform=`translate(${hx}px,${ye}px)`;const u=L?h/L*4:0;photos(u);const s=clamp(Math.round(u),0,4);if(s!==stage){stage=s;names.forEach((b,i)=>i===s?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));hook.setAttribute('aria-valuenow',s+1);hook.setAttribute('aria-valuetext',NAME[s])}snap.textContent=(mode==='pull'?goal>L*.5:u>2)?'Snap it back':'Pull it out'}
function tick(t){raf=0;let dt=clamp((t-last)/1000,.004,.04);last=t;const ov=vh;for(let n=0;n<2;n++){const d=dt/2;
 if(mode==='grab'){const w=clamp(grab,0,L);vh+=((w-h)*420-vh*36)*d;h+=vh*d}
 else if(mode==='pull'){const dist=goal-h,sp=clamp(dist*(auto?1.8:5),-L*1.5,auto?L*.17:L*1.1);vh+=(sp-vh)*Math.min(1,d*9);h+=vh*d;if(Math.abs(dist)<.6&&Math.abs(vh)<14){h=goal;vh=0;mode='lock';auto=null}}
 else if(mode==='snap'){vh-=(2300+h*3.2)*(W/1440+.25)*d;h+=vh*d;if(h<=goal){h=goal;const hit=Math.abs(vh);vs-=hit*.16;vk+=hit*.22*(goal>2?1:.35);if(goal<2)twist=clamp(hit/9000,0,.16);vh=hit>260?hit*.13:0;mode=vh?'hop':'lock'}}
 else if(mode==='hop'){vh-=2600*d;h+=vh*d;if(h<=goal){h=goal;vh=0;mode='lock'}}
 const want=(small?5:15)*(h/L)**2+(mode==='grab'?2:0);vs+=((want-sag)*260-vs*9-(vh-ov)*.35)*d;sag+=vs*d;vk+=(-shake*900-vk*7)*d;shake+=vk*d;twist*=1-Math.min(1,d*10)}
 h=clamp(h,0,L);const cap=small?14:30;sag=clamp(sag,-cap,cap);shake=clamp(shake,-cap*.6,cap*.6);paint();
 if(mode==='lock'&&Math.abs(vs)<.8&&Math.abs(vk)<.8&&Math.abs(shake)<.15&&twist<.001){mode='rest';shake=vs=vk=twist=0;paint();return}wake()}
const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)},go=()=>{if(!raf){last=performance.now();wake()}};
function to(s){auto=null;grab=null;goal=L*s/4;if(calm){h=goal;sag=(small?5:15)*(h/L)**2;mode='rest';paint();return}mode=goal<h-1&&s===0?'snap':'pull';vh=0;go()}
const lx=e=>e.clientX-tape.getBoundingClientRect().left-X0;let off=0;
hook.addEventListener('pointerdown',e=>{if(!ready)return;e.preventDefault();hook.focus({preventScroll:true});hook.setPointerCapture(e.pointerId);auto=null;off=h-lx(e);grab=h;mode='grab';go()});
hook.addEventListener('pointermove',e=>{if(mode!=='grab')return;grab=lx(e)+off;wake()});
// let go between two marks and it runs back to the last one; close to the next, the lock catches there
const drop=()=>{if(mode!=='grab')return;const u=h/L*4,k=Math.floor(u+.22);grab=null;goal=L*clamp(k,0,4)/4;if(calm){h=goal;mode='rest';paint();return}mode=goal<h?'snap':'pull';if(mode==='snap')vh=Math.min(vh,0);go()};for(const n of['pointerup','pointercancel','lostpointercapture'])hook.addEventListener(n,drop);
hook.addEventListener('keydown',e=>{const c=mode==='pull'||mode==='snap'?Math.round(goal/L*4):stage,k={ArrowRight:c+1,ArrowUp:c+1,ArrowLeft:c-1,ArrowDown:c-1,Home:0,End:4,PageUp:c+1,PageDown:c-1}[e.key];if(k===undefined||!ready)return;e.preventDefault();to(clamp(k,0,4))});
names.forEach((b,i)=>b.onclick=()=>ready&&to(i));snap.onclick=()=>ready&&to(snap.textContent==='Snap it back'?0:4);
tape.classList.add('wait');fit();addEventListener('resize',fit);
const ok=i=>i.complete&&i.naturalWidth?Promise.resolve():new Promise(r=>{i.onload=i.onerror=r});Promise.all([...imgs.map(ok),document.fonts.load('22px Abril','Perez'),document.fonts.load('700 21px RedHat','12')]).then(()=>Promise.all(imgs.map(i=>i.decode().catch(()=>{})))).then(()=>{ready=true;tape.classList.remove('wait');if(calm){to(4);return}fit();setTimeout(()=>{if(mode==='rest'&&h===0){auto=1;goal=L;mode='pull';go()}},700)});
// ---- services, garage, menu, form
$$('.svc article').forEach(a=>{const on=()=>{$$('.svc article').forEach(b=>{const y=b===a;b.classList.toggle('on',y);$('button',b).setAttribute('aria-pressed',y)});$$('.pics img').forEach((m,i)=>m.classList.toggle('on',i==a.dataset.p))};$('button',a).onclick=on});
const gar=$('.garage figure'),floor=v=>{gar.dataset.v=v;$$('.seg button').forEach(c=>c.setAttribute('aria-pressed',c.dataset.g===v))};let touched=false;$$('.seg button').forEach(b=>b.onclick=()=>{touched=true;floor(b.dataset.g)});
if(!calm&&'IntersectionObserver'in window){floor('before');const io=new IntersectionObserver(e=>{if(e.some(q=>q.isIntersecting)){io.disconnect();setTimeout(()=>touched||floor('after'),900)}},{threshold:.55});io.observe(gar)}
const bg=$('.burger'),nv=$('#nav'),sub=$('.sub'),men=o=>{bg.setAttribute('aria-expanded',o);nv.classList.toggle('open',o)},subs=o=>{sub.classList.toggle('open',o);$('button',sub).setAttribute('aria-expanded',o)};bg.onclick=()=>men(bg.getAttribute('aria-expanded')!='true');$('button',sub).onclick=()=>subs(!sub.classList.contains('open'));nv.addEventListener('click',e=>{if(e.target.closest('a:not([data-stay])'))men(false)});addEventListener('click',e=>{if(!sub.contains(e.target))subs(false)});addEventListener('keydown',e=>{if(e.key==='Escape'){if(sub.classList.contains('open')){subs(false);$('button',sub).focus()}else if(nv.classList.contains('open')){men(false);bg.focus()}}});
$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
$('form').onsubmit=e=>{e.preventDefault();$('.note').innerHTML='This is a design preview. Please contact Perez Remodeling at <span style="white-space:nowrap">(910) 638-7158</span>.'};
})();
