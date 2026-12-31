(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let tt;const toast=t=>{let e=$('#toast');if(!e){e=document.createElement('p');e.id='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)};
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();toast('This page is part of the full site, not this preview.')}));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#form [role=status]').textContent='This is a preview, so nothing was sent. Call (919) 269-9605.'});
// the rod through the eyepiece: black marks are hundredths of a foot, black numbers tenths, red numbers feet
const ev=$('#eye'),c=ev.getContext('2d'),rd=$('#rd');let r=5.42,to=5.42,raf=0,n,dr=null;
function eye(){c.setTransform(n/600,0,0,n/600,0,0);c.save();c.beginPath();c.arc(300,300,298,0,7);c.clip();
  const k=c.createLinearGradient(0,0,0,600);k.addColorStop(0,'#a9d2e6');k.addColorStop(.52,'#e4f0ea');k.addColorStop(.56,'#7fa77a');k.addColorStop(1,'#436f4d');c.fillStyle=k;c.fillRect(0,0,600,600);
  c.fillStyle='#50805a';for(let i=0;i<16;i++){c.beginPath();c.arc(i*42-10,322+(i*37%19),34+(i*53%22),0,7);c.fill()}
  const U=720,Y=v=>300-(v-r)*U;c.fillStyle='rgba(20,40,30,.3)';c.fillRect(212,0,212,600);c.fillStyle='#fdfdf8';c.fillRect(200,0,210,600);c.fillStyle='#d8d8cd';c.fillRect(398,0,12,600);
  c.fillStyle='#15181a';for(let i=Math.floor((r-.45)*100);i<=(r+.45)*100;i++){if(i%2)continue;const w=i%10===0?92:i%10===4||i%10===6?52:52;c.fillRect(200,Y((i+1)/100),w,U/100)}
  c.textBaseline='middle';c.textAlign='center';for(let i=Math.floor((r-.5)*10);i<=(r+.5)*10+1;i++){const f=i%10===0;c.font=`800 ${f?74:46}px Overpass,Arial`;c.fillStyle=f?'#d0252b':'#15181a';c.fillText(f?i/10:i%10,345,Y(i/10)+4)}
  c.fillStyle='#15181a';c.fillRect(0,298.7,600,2.6);c.fillRect(298.7,0,2.6,600);c.fillRect(250,198.8,100,2.4);c.fillRect(250,398.8,100,2.4);
  const q=c.createRadialGradient(300,300,210,300,300,300);q.addColorStop(0,'rgba(4,20,25,0)');q.addColorStop(.75,'rgba(4,20,25,.25)');q.addColorStop(1,'rgba(4,20,25,.95)');c.fillStyle=q;c.fillRect(0,0,600,600);c.restore();
  c.lineWidth=14;c.strokeStyle='#072a33';c.beginPath();c.arc(300,300,292,0,7);c.stroke();rd.textContent=r.toFixed(2);ev.setAttribute('aria-valuenow',r.toFixed(2));ev.setAttribute('aria-valuetext',r.toFixed(2)+' feet')}
const step=()=>{r+=(to-r)*.25;if(Math.abs(to-r)<.002){r=to;raf=0}else raf=requestAnimationFrame(step);eye()},go=v=>{to=Math.round(Math.max(2,Math.min(9,v))*100)/100;if(!raf)raf=requestAnimationFrame(step)};
ev.addEventListener('pointerdown',e=>{ev.setPointerCapture(e.pointerId);dr=[e.clientY,to]});ev.addEventListener('pointermove',e=>{if(dr)go(dr[1]+(e.clientY-dr[0])/(ev.clientWidth*1.2))});for(const t of['pointerup','pointercancel'])ev.addEventListener(t,()=>dr=null);
ev.addEventListener('keydown',e=>{const d={ArrowUp:.05,ArrowDown:-.05,PageUp:1,PageDown:-1}[e.key];if(d){e.preventDefault();go(to+d)}});
const es=()=>{n=ev.clientWidth*Math.min(devicePixelRatio||1,2);ev.width=ev.height=n;eye()};es();document.fonts&&document.fonts.load('800 46px Overpass').then(eye).catch(()=>{});let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;es()}});
// miles and bearings from Zebulon, worked out from Census town coordinates
const TW=[['Raleigh',18.3,270.6,1],['Durham',34.3,287.6,1],['Chapel Hill',41.3,279.7,0,'r'],['Cary',28.7,263.5,1],['Wake Forest',14.5,310],['Knightdale',10.5,255.7],['Clayton',14,212],['Smithfield',21.2,185.8,1],['Wilson',22.5,107.4,1],['Rocky Mount',29.9,71.1,1],['Spring Hope',14,55.4],['Louisburg',18.6,2.4,1],['Henderson',34.8,350.7,1,'r'],['Goldsboro',36.6,148.2,1],['Fuquay-Varina',30.6,238.2],['Garner',19.4,240.2],['Youngsville',17,326.6],['Kenly',18.9,146.5],['Benson',33.1,202.7],['Tarboro',42.7,82.7,1,'l'],['Oxford',37.3,336],['Dunn',39.5,205.2,1],['Warrenton',40.3,12.5]];
const map=$('#map'),shot=$('#shot'),say=$('#line'),br=b=>{const q=b<=90?['N',b,'E']:b<=180?['S',180-b,'E']:b<=270?['S',b-180,'W']:['N',360-b,'W'];return`${q[0]} ${Math.round(q[1])}° ${q[2]}`};
const bs=TW.map(([t,m,b,big,sd])=>{const a=b*Math.PI/180,X=Math.sin(a)*m*10,Y=-Math.cos(a)*m*10,e=document.createElement('button');e.type='button';e.textContent=t;e.style.left=(X+520)/10.4+'%';e.style.top=(Y+520)/10.4+'%';e.className=((sd?sd==='l':X<0)?'l':'')+(big?'':' s');const f=()=>{shot.setAttribute('x2',X);shot.setAttribute('y2',Y);bs.forEach(o=>o.setAttribute('aria-pressed',o===e));say.innerHTML=`${t}<br>${Math.round(m)} miles, <span>${br(b)}</span>`};e.addEventListener('click',f);e.addEventListener('pointerenter',v=>{if(v.pointerType==='mouse')f()});map.append(e);return e});bs[8].click();
})();
