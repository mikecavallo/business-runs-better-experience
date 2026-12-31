(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const S=[['Slow drains?','Sinks, tubs or showers that drain slowly or back up can mean your tank needs pumping.'],['Bad smells?','Foul smells near your drains, your toilets or the tank are a sign it’s time.'],['Gurgling?','Those noises from the plumbing may signal trouble moving wastewater.'],['Puddles?','Watch for standing water or damp soil near the tank or drain field.'],['Extra green grass?','Lush growth above the tank or drain field may indicate a leak.'],['Been a while?','The average home tank should be pumped every three to five years.'],['Can’t wait?','We offer same-day septic tank cleaning for emergencies. Call 910-734-7758.']];
const N=S.length,strip=$('#strip'),ink=$('#ink'),cv=$('#roll'),x=cv.getContext('2d'),say=$('#say');
const pool=[0,1,2].map(()=>{const d=document.createElement('div');d.className='sheet';d.innerHTML='<h3></h3><p></p>';d.k=null;ink.append(d);return d});
let p=1,L=1,img=null,fr=-1,raf=0,tw=null,v=0,mode='';
const mod=(a,n)=>((a%n)+n)%n;
function draw(){const y=p*L;strip.style.backgroundPositionY=mod(y,L)+'px';const top=Math.ceil(p)-1;
 pool.forEach((d,i)=>{const k=top-i;if(d.k!==k){d.k=k;const s=S[mod(k,N)];d.firstChild.textContent=s[0];d.lastChild.textContent=s[1]}d.style.transform=`translate3d(0,${(p-k-1)*L}px,0)`});
 if(img){const f=Math.round(mod(.5-8*p,1)*8)%8;if(f!==fr){fr=f;x.drawImage(img,0,f*345,900,345,0,0,900,345)}}}
const size=()=>{L=strip.clientWidth*1.12;draw()};addEventListener('resize',size);size();
const tell=()=>{const s=S[mod(Math.round(p)-1,N)];say.textContent=s[0]+' '+s[1]};
function loop(now){raf=0;
 if(mode=='to'){const q=Math.min(1,(now-tw.t)/tw.d),e=tw.ease(q);p=tw.a+(tw.b-tw.a)*e;if(q>=1){p=tw.b;mode='';tell()}}
 draw();if(mode)raf=requestAnimationFrame(loop)}
const go=()=>{if(!raf)raf=requestAnimationFrame(loop)};
const out=q=>1-Math.pow(1-q,3),tug=q=>q<.16?-.03*Math.sin(q/.16*Math.PI):(z=>1-Math.pow(1-z,2.6)*(1-.0*z))((q-.16)/.84);
function to(b,d,ease){if(still){p=b;mode='';draw();tell();return}tw={a:p,b,d,t:performance.now(),ease};mode='to';go()}
const pull=()=>{clearTimeout(auto);const b=(mode=='to'?tw.b:Math.round(p))+1;to(b,1000,mode=='to'?out:tug)};
$('#pull').onclick=pull;$('#spin').onclick=()=>{clearTimeout(auto);to((mode=='to'?tw.b:Math.round(p))+N*2+1,4200,q=>1-Math.pow(1-q,3.2))};
// mouse and pen: drag the paper; a tap or click pulls one sheet; touch keeps normal page scrolling
let y0=0,p0=0,ly=0,lt=0,held=false;
strip.addEventListener('pointerdown',e=>{if(e.pointerType=='touch'||e.button)return;clearTimeout(auto);held=true;mode='';y0=ly=e.clientY;p0=p;v=0;lt=e.timeStamp;strip.setPointerCapture(e.pointerId);strip.classList.add('drag')});
strip.addEventListener('pointermove',e=>{if(!held)return;const dt=Math.max(1,e.timeStamp-lt);v=.6*v+.4*(e.clientY-ly)/L/dt;ly=e.clientY;lt=e.timeStamp;p=p0+(e.clientY-y0)/L;draw()});
const up=e=>{if(!held)return;held=false;strip.classList.remove('drag');const m=e.clientY-y0;if(Math.abs(m)<5){p=p0;pull();return}if(e.timeStamp-lt>90)v=0;const far=v*620,b=far>.25?Math.max(Math.ceil(p),Math.round(p+far)):Math.round(p);to(b,Math.min(3600,520+Math.abs(b-p)*330),out)};
strip.addEventListener('pointerup',up);strip.addEventListener('pointercancel',up);strip.addEventListener('click',e=>{if(e.pointerType=='touch')pull()});
const im=new Image;im.onload=()=>{img=im;fr=-1;draw()};im.src='assets/roll.webp';
let auto=setTimeout(()=>{if(!still&&scrollY<200)pull()},2600);
window.__s=()=>({p,mode,k:mod(Math.round(p)-1,N)});
const menu=$('.menu'),nav=$('#nav'),mm=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};menu.onclick=()=>mm(!nav.classList.contains('open'));nav.onclick=()=>mm(false);addEventListener('keydown',e=>{if(e.key=='Escape')mm(false)});
$('#form').onsubmit=e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Don Locklear’s Septic Tank Cleaning at 910-734-7758.'};
})();
