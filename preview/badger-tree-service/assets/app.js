(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,NF=50,OUT=.55;
const M=['Got an old stump in the way of your next project? Grab it and pull.','Keep pulling. Those roots go deep.','We don’t grind it down and leave your land unstable. We remove the root system.','Now you can build on a firm foundation.','Or plant again. We’ll help you choose the best trees for your climate and soil.'];
const cv=$('#cv'),x=cv.getContext('2d'),grab=$('#grab'),cue=$('#cue'),msg=$('#msg'),auto=$('#auto'),fr=[];
const load=i=>new Promise(r=>{const m=new Image;m.onload=()=>{fr[i]=m;r()};m.onerror=()=>r();m.src='assets/f'+i+'.webp'});
let k=0,mode='rest',raf=0,mi=-1,last=-1;
const say=i=>{if(i!==mi){mi=i;msg.textContent=M[i]}};
const draw=()=>{let i=Math.round(k*(NF-1));while(i>0&&!fr[i])i--;if(i!==last&&fr[i]){last=i;x.drawImage(fr[0],0,0);if(i)x.drawImage(fr[i],620,0)}grab.setAttribute('aria-valuenow',Math.round(Math.min(1,k/OUT)*100));say(k<.02?0:k<.26?1:k<.62?2:k<.83?3:4);cue.classList.toggle('off',k>.02||mode=='auto')};
const run=(to,ms,ease,done)=>{cancelAnimationFrame(raf);const a=k,t0=performance.now();if(still){k=to;draw();done&&done();return}const go=t=>{const q=Math.max(0,Math.min(1,(t-t0)/ms));k=a+(to-a)*ease(q);draw();if(q<1)raf=requestAnimationFrame(go);else done&&done()};raf=requestAnimationFrame(go)};
const lin=q=>q,io=q=>q<.5?2*q*q:1-2*(1-q)*(1-q);
const end=()=>{mode='done';auto.disabled=false;auto.textContent='Do it again';draw()};
const finish=()=>{mode='auto';grab.hidden=true;auto.disabled=true;run(OUT,Math.max(0,(OUT-k))*5200,lin,()=>setTimeout(()=>run(.80,2100,io,()=>setTimeout(()=>run(1,2300,io,end),still?0:900)),still?0:1300))};
const reset=()=>{cancelAnimationFrame(raf);k=0;mode='rest';grab.hidden=false;auto.textContent='Pull it for me';draw()};
auto.onclick=()=>{if(mode=='done')reset();else if(mode!='auto')finish()};
// pulling: heavy at first, then the roots let go
let y0=0,k0=0,H=1;const feel=d=>d<0?0:d<.30?d*.42:.126+(d-.30)*.86;const inv=v=>v<.126?v/.42:.30+(v-.126)/.86;
grab.addEventListener('pointerdown',e=>{if(mode=='auto'||mode=='done'||e.button)return;cancelAnimationFrame(raf);mode='drag';y0=e.clientY;H=grab.getBoundingClientRect().height*.62;k0=inv(k);grab.setPointerCapture(e.pointerId);grab.classList.add('drag')});
grab.addEventListener('pointermove',e=>{if(mode!='drag')return;k=Math.min(OUT,Math.max(0,feel(k0+(y0-e.clientY)/H)));draw();if(k>=OUT-.03){grab.classList.remove('drag');finish()}});
const up=()=>{if(mode!='drag')return;grab.classList.remove('drag');if(k>.30)finish();else{mode='rest';run(0,900*Math.max(.25,k/.3),q=>q*q)}};grab.addEventListener('pointerup',up);grab.addEventListener('pointercancel',up);
grab.addEventListener('keydown',e=>{const d={ArrowUp:.05,ArrowRight:.05,ArrowDown:-.05,ArrowLeft:-.05}[e.key];if(!d||mode!='rest')return;e.preventDefault();cancelAnimationFrame(raf);k=Math.max(0,Math.min(OUT,k+d));draw();if(k>.32)finish()});
say(0);load(0).then(()=>{draw();return Promise.all([...Array(NF-1)].map((_,i)=>load(i+1)))}).then(()=>{last=-1;draw()});
window.__s=()=>({k:Math.round(k*100)/100,mode});
const menu=$('.menu'),nav=$('#nav'),mm=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};menu.onclick=()=>mm(!nav.classList.contains('open'));nav.onclick=()=>mm(false);addEventListener('keydown',e=>{if(e.key=='Escape')mm(false)});
$('#form').onsubmit=e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Badger Tree Service at (910) 747-1999.'};
})();
