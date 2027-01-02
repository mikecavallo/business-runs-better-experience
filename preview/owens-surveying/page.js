(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// phone menu
const mb=$('#mb'),mm=$('#mm'),menu=o=>{mm.hidden=!o;mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
mb.onclick=()=>menu(mm.hidden);mm.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key=='Escape'&&!mm.hidden){menu(false);mb.focus()}});document.addEventListener('pointerdown',e=>{if(!mm.hidden&&!e.target.closest('#mm,#mb'))menu(false)});
// links to pages that are not part of this concept
let tt;$$('[data-stay]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=$('#toast');t.textContent='In the finished site, this opens the full page.';t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}));
// form: nothing is stored or sent
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact Owens Surveying at (828) 456-9500.'});
// larger pictures
const dg=$('#big'),di=$('img',dg);let from;$$('.zoom').forEach(b=>b.onclick=()=>{const i=$('img',b);di.src=i.src;di.alt=i.alt;$('p',dg).textContent=b.dataset.cap;from=b;dg.showModal()});
$('button',dg).onclick=()=>dg.close();dg.addEventListener('click',e=>{if(e.target==dg)dg.close()});dg.addEventListener('close',()=>from?.focus());
// flood level, an example
const F=22,Y0=560,yOf=f=>Y0-f*F,pts=[[250,566],[330,535],[470,492],[590,472],[980,455],[1080,430],[1200,385]],MK=[[6.8,'Lowest floor'],[4.9,'Heat pump'],[4,'Lowest ground']];
const sv=$('#flood'),w=$('#water'),wl=$('#wl'),st=$('#stake'),inp=$('#lvl'),grip=$('#grip'),scene=$('.scene'),outs=$$('#outs li');let lv=+inp.value,cur=lv,t=0,raf=0,vis=false,lst=0;
const xAt=y=>{for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[c,d]=pts[i];if(y<=b&&y>=d)return a+(c-a)*(b-y)/(b-d)}return y>566?250:1200};
function paint(){const y=yOf(cur),X=Math.min(1200,xAt(y)+2);let d='';for(let x=0;x<=X;x+=12)d+=`${x?'L':'M'}${x} ${(y+(still?0:Math.sin(x*.035+t*1.6)*1.8+Math.sin(x*.013-t)*1.6)).toFixed(1)}`;d+=`L${X.toFixed(1)} ${y.toFixed(1)}`;
 // below the water line: follow the land back to the creek bed
 let b='';for(let i=pts.length-1;i>=0;i--)if(pts[i][0]<X)b+=`L${pts[i][0]} ${pts[i][1]+1}`;w.setAttribute('d',d+b+'C214 578 184 592 130 592S60 538 0 538z');wl.setAttribute('d',d);
 st.setAttribute('transform',`translate(${X.toFixed(1)} ${(y-4).toFixed(1)})`);
 const vb=sv.viewBox.baseVal,r=sv.getBoundingClientRect(),k=Math.max(r.width/vb.width,r.height/vb.height),top=(r.height-vb.height*k)/2;grip.style.transform=`translateY(${(top+(y-vb.y)*k).toFixed(1)}px)`}
function say(){outs.forEach((li,i)=>{const d=MK[i][0]-lv,a=Math.abs(d).toFixed(1);li.classList.toggle('wet',d<-.04);$('b',li).textContent=Math.abs(d)<.05?'Level with the water':`${a} ft ${d>0?'above':'under'} the water`});inp.setAttribute('aria-valuetext',`Water level ${lv.toFixed(1)} feet, example. `+outs.map(l=>$('span',l).textContent+', '+$('b',l).textContent).join('. '));inp.style.setProperty('--p',(lv-1.4)/6.2*100+'%')}
function loop(n){raf=0;const dt=Math.min(.05,(n-lst)/1000);lst=n;t+=dt;cur+=(lv-cur)*Math.min(1,dt*9);paint();if(vis&&!still)raf=requestAnimationFrame(loop)}
const set=v=>{lv=Math.max(1.4,Math.min(7.6,Math.round(v*10)/10));inp.value=lv;say();if(still){cur=lv;paint()}else if(!raf){lst=performance.now();raf=requestAnimationFrame(loop)}};
inp.addEventListener('input',()=>set(+inp.value));
const fromY=e=>{const m=sv.getScreenCTM();return(Y0-(e.clientY-m.f)/m.d)/F};let dr=false;
grip.addEventListener('pointerdown',e=>{dr=true;grip.setPointerCapture(e.pointerId);e.preventDefault()});grip.addEventListener('pointermove',e=>{if(dr)set(fromY(e))});for(const k of['pointerup','pointercancel'])grip.addEventListener(k,()=>dr=false);
let md=false;sv.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'){md=true;sv.setPointerCapture(e.pointerId);set(fromY(e))}});sv.addEventListener('pointermove',e=>{if(md)set(fromY(e))});for(const k of['pointerup','pointercancel'])sv.addEventListener(k,()=>md=false);
const fit=()=>{sv.setAttribute('viewBox',innerWidth<700?'290 120 900 540':'0 120 1200 520');paint()};addEventListener('resize',fit);fit();say();
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!raf&&!still){lst=performance.now();raf=requestAnimationFrame(loop)}}).observe(scene);
})();
