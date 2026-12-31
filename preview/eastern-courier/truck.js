(()=>{const $=i=>document.getElementById(i),hero=$('top'),view=$('view'),stage=$('stage'),inn=$('in'),say=$('say'),un=$('un'),door=$('door'),bs=[...document.querySelectorAll('.f')],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// place of each freight picture in the photo, one per bay, front to back
const SP={"pallet":[[1043,1040,640,522],[1392,1094,572,464],[1673,1137,517,418],[1899,1171,472,381]],"mail":[[1060,1057,613,497],[1409,1107,545,444],[1689,1148,491,400],[1913,1178,448,368]],"pharma":[[1059,1025,607,536],[1407,1081,541,476],[1687,1125,489,429],[1911,1160,447,392]],"build":[[1031,1082,660,480],[1383,1128,586,430],[1667,1166,525,388],[1894,1196,479,356]],"mfg":[[1037,1133,650,429],[1388,1176,579,382],[1670,1211,522,344],[1896,1238,478,314]],"barrel":[[1048,1038,626,523],[1399,1089,556,468],[1680,1130,502,424],[1906,1163,457,389]]};
// path along the truck floor from the back door to each bay: x, y, size, solved from the photo
const PT=[[[1361.2,1548.7],[2368.1,1540.6,0.6654],[2244.1,1541.6,0.7066],[2119.2,1542.6,0.7481],[1995.4,1543.6,0.7892],[1875.4,1544.6,0.8291],[1761.9,1545.5,0.8668],[1658.1,1546.3,0.9014],[1566.7,1547.1,0.9317],[1490.4,1547.7,0.9571],[1431.2,1548.2,0.9767],[1390.3,1548.5,0.9903],[1367.6,1548.7,0.9979],[1361.2,1548.7,1]],[[1677.7,1546.2],[2368.1,1540.6,0.7436],[2274.4,1541.4,0.7784],[2182.7,1542.1,0.8124],[2094.4,1542.8,0.8452],[2011.1,1543.5,0.8762],[1934.3,1544.1,0.9047],[1865.7,1544.7,0.9302],[1806.5,1545.1,0.9522],[1758.1,1545.5,0.9702],[1721,1545.8,0.9839],[1695.6,1546,0.9934],[1681.7,1546.2,0.9985],[1677.7,1546.2,1]],[[1931.4,1544.1],[2368.1,1540.6,0.821],[2303.6,1541.1,0.8474],[2242.2,1541.6,0.8726],[2184.6,1542.1,0.8962],[2131.5,1542.5,0.918],[2083.8,1542.9,0.9375],[2041.9,1543.2,0.9547],[2006.5,1543.5,0.9692],[1978,1543.8,0.9809],[1956.4,1543.9,0.9898],[1941.7,1544.1,0.9958],[1933.7,1544.1,0.9991],[1931.4,1544.1,1]],[[2134.9,1542.5],[2368.1,1540.6,0.8957],[2331,1540.9,0.9123],[2296.6,1541.2,0.9277],[2265.1,1541.4,0.9418],[2236.7,1541.7,0.9545],[2211.7,1541.9,0.9657],[2190.2,1542.1,0.9753],[2172.2,1542.2,0.9833],[2157.9,1542.3,0.9897],[2147.2,1542.4,0.9945],[2140,1542.5,0.9977],[2136,1542.5,0.9995],[2134.9,1542.5,1]]];
const N={mail:'Interoffice mail',pharma:'Pharmaceuticals',build:'Building supplies',mfg:'Manufacturing',barrel:'Distilleries',pallet:'Palletized freight'},left=['The truck is full. Close the side, or unload and start again.','Room for one more.','Room for two more.','Room for three more.'];
let open=false,on=[],touched=false;
const small=()=>innerWidth<=1000;
function fit(){const w=view.clientWidth,h=view.clientHeight;let s,x,y;
 if(small()){if(open){s=Math.max(w/1330,h/1010);x=1960-w/s/2;y=1205-h/s/2}else{s=Math.max(w/2560,h/2000);x=1325-w/s/2;y=1330-h/s/2}}
 else{s=w/3019;x=0;y=2125-h/s}
 x=Math.max(0,Math.min(3019-w/s,x));y=Math.max(0,Math.min(2400-h/s,y));stage.style.transform=`translate(${-x*s}px,${-y*s}px) scale(${s})`}
fit();requestAnimationFrame(()=>requestAnimationFrame(()=>stage.classList.add('go')));addEventListener('resize',fit);
const wait=t=>new Promise(r=>setTimeout(r,calm?0:t)),pic=async src=>{const i=new Image;i.src=src;try{await i.decode()}catch{}return i};
function show(){un.disabled=!on.length;bs.forEach(b=>b.setAttribute('aria-disabled',on.length>3));door.textContent=open?'Close the side':'Open the side'}
async function setOpen(v){if(open==v)return;open=v;stage.classList.toggle('open',v);fit();show();await wait(1150)}
async function load(k){if(on.length>3)return;const b=on.length,o={k,b};on.push(o);show();
 const [p,s]=await Promise.all([pic(`assets/${k}${b}.webp`),pic(`assets/s-${k}${b}.webp`)]);if(!on.includes(o))return;await setOpen(true);if(!on.includes(o))return;
 const [x,y,w,h]=SP[k][b],path=PT[b],[ax,ay]=path[0];p.alt='';s.alt='';
 p.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${10-b};transform-origin:${ax-x}px ${ay-y}px`;s.style.cssText='left:1370px;top:750px;width:1160px;height:850px;z-index:1;opacity:0;transition:opacity .35s';
 o.els=[p,s];inn.append(s,p);
 if(!calm)await p.animate(path.slice(1).map(q=>({transform:`translate(${q[0]-ax}px,${q[1]-ay}px) scale(${q[2]})`})),{duration:1050,easing:'linear'}).finished.catch(()=>{});
 s.style.opacity=1}
const tell=k=>say.textContent=on.length>3?left[0]:`${N[k]} loaded. ${left[4-on.length]}`;
bs.forEach(b=>b.onclick=()=>{touched=true;if(on.length>3){say.textContent=left[0];return}const k=b.dataset.k;load(k);tell(k)});
un.onclick=async()=>{touched=true;const old=on;on=[];show();say.textContent='Empty and ready. What are you sending?';
 for(const o of old.slice().reverse()){if(!o.els)continue;const [p,s]=o.els,path=PT[o.b],[ax,ay]=path[0];s.style.opacity=0;const end=()=>{p.remove();s.remove()};if(calm||!open){end();continue}
  p.animate(path.slice(1).reverse().map(q=>({transform:`translate(${q[0]-ax}px,${q[1]-ay}px) scale(${q[2]})`})),{duration:650,easing:'linear',fill:'forwards'}).finished.then(end,end);await wait(130)}};
door.onclick=()=>{touched=true;const v=!open;setOpen(v);say.textContent=v?(on.length?left[4-on.length]:'What are you sending?'):on.length?'Closed up. Call (919) 772-9428 to get it moving.':'Pick a load and we’ll put it on the truck.'};
// once, after the photo is in: the side rolls up and the first pallet goes on
const y=document.querySelector('.yard');(async()=>{try{await y.decode()}catch{}await Promise.all([pic('assets/inside.webp'),pic('assets/side.webp')]);await wait(700);if(!touched){load('pallet');say.textContent='Pick a load and we’ll put it on the truck.'}
 const idle=window.requestIdleCallback||(f=>setTimeout(f,600));await wait(2600);for(const k in SP)for(let b=0;b<4;b++)await new Promise(r=>idle(()=>{const i=new Image;i.onload=i.onerror=r;i.src=`assets/${k}${b}.webp`}))})();
document.querySelectorAll('.stay').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();menu(false)}));
const mb=$('mb'),ul=$('menu');function menu(v){ul.classList.toggle('on',v);mb.setAttribute('aria-expanded',v);mb.textContent=v?'Close':'Menu'}
mb.onclick=()=>menu(!ul.classList.contains('on'));ul.addEventListener('click',()=>menu(false));addEventListener('keydown',e=>{if(e.key=='Escape'&&ul.classList.contains('on')){menu(false);mb.focus()}});
$('form').onsubmit=e=>{e.preventDefault();$('note').textContent='This is a design preview. Please contact Eastern Courier Corp. at (919) 772-9428.'}
})();
