const $=q=>document.querySelector(q),hero=$('#hero'),stage=$('#stage'),still=$('#still'),cv=$('#view'),walk=$('#walk'),knob=$('#knob'),path=$('#path'),tell=$('#tell'),go=$('#go');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,menu=$('.menu'),nav=$('#nav');
menu.onclick=()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);};nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false);};
const MAX=.92,MIN=-.5,SPAN=MAX-MIN,arc=u=>[10+380*u,12*(1-u)*(1-u)+2*92*u*(1-u)+12*u*u];let slow=0,q=1;$('#tape').setAttribute('transform',`translate(${arc(-MIN/SPAN)})`);let a=calm?0:MAX,goal=null,v=0,held=null,box={},model=null,last=0,intro=!calm,t0=0,shown='';
function place(){const W=stage.clientWidth,H=stage.clientHeight,say=$('.say').getBoundingClientRect(),top=say.bottom-stage.getBoundingClientRect().top,ph=W<=760;let s,cx,cy;
 // the drawing: as wide as the screen; its lower paper margin sits behind the control
 if(ph){s=W/1948;cx=W/2+8*s;const wtop=H-walk.offsetHeight-44,room=wtop-top;cy=top+20+(707-130)*s;}
 else{s=Math.min(W/2000,(H-top+70)/850);cx=W/2;cy=H-264*s-26;}
 box={s,cx,cy,mid:ph?top+(H-top)*.5:H*.6,W,H,ph,drop:ph?Math.max(0,H-620)*.42:0};still.style.cssText=`left:${cx-1000*s}px;top:${cy-707*s}px;width:${2000*s}px;height:${971*s}px`;
 if(ph)$('.cap').style.top=(cy+108+H-walk.offsetHeight-38)/2-38+'px';if(model)model.size(W,H,Math.min(devicePixelRatio||1,ph?2:1.5)*q,box);}
function ui(){const w=path.clientWidth,[x,y]=arc((a-MIN)/SPAN),k=w/400;knob.style.transform=`translate(${x*k}px,${y*k}px)`;
 const at=Math.abs(a)<.012?'spot':Math.abs(a)<.3?'near':'far';hero.dataset.at=at;const words=at==='spot'?'You are standing where the artist stood':'Walk to where the artist stood';if(words!==shown){shown=words;tell.textContent=words;go.textContent=at==='spot'?'Step to the side':'Take me there';}
 knob.setAttribute('aria-valuenow',Math.round(a/MAX*100));knob.setAttribute('aria-valuetext',at==='spot'?'At the spot, the drawing is whole':`${Math.round(Math.abs(a)/MAX*100)} percent to the ${a>0?'right':'left'}`);}
function tick(t){const dt=Math.min(.05,(t-last)/1000||.016);last=t;
 if(model){if(intro){t0=t0||t;const q=Math.min(1,Math.max(0,(t-t0-700)/4200)),e=q*q*(3-2*q);a=MAX-(MAX-.56)*e;if(q>=1)intro=false;}
  else if(held===null){if(goal!==null){const d=goal-a;v=d*(1-Math.exp(-dt*3.4))/dt;a+=v*dt;if(Math.abs(d)<.0006){a=goal;goal=null;v=0;}}
   else if(Math.abs(v)>.002){a+=v*dt;v*=Math.exp(-dt*4);if(a>=MAX||a<=MIN){a=a>0?MAX:MIN;v=0;}if(Math.abs(a)<.1&&Math.abs(v)<.35)goal=0;}}
  const raw=t-(tick.p||t);tick.p=t;if(model&&model.moved&&raw>42&&raw<600){if(++slow>12&&q>.45){q*=.7;slow=0;place();}}else if(raw<30)slow=Math.max(0,slow-1);const on=hero.getBoundingClientRect().bottom>0;if(on&&!document.hidden){ui();model.moved=model.frame(a);}}
 requestAnimationFrame(tick);}
const to=x=>{intro=false;v=0;x=Math.max(MIN,Math.min(MAX,x));if(calm){a=x;goal=null;}else goal=x;};
function grab(el,gain){let px,pt,y0,moved;el.addEventListener('pointerdown',e=>{if(e.button)return;intro=false;held=e.pointerId;goal=null;v=0;px=e.clientX;pt=e.timeStamp;moved=0;el.setPointerCapture(e.pointerId);stage.classList.add('held');});
 el.addEventListener('pointermove',e=>{if(held!==e.pointerId)return;const d=(e.clientX-px)*gain(),dt=Math.max(.004,(e.timeStamp-pt)/1000);moved+=Math.abs(e.clientX-px);a=Math.max(MIN,Math.min(MAX,a+d));v=v*.6+d/dt*.4;px=e.clientX;pt=e.timeStamp;});
 const end=e=>{if(held!==e.pointerId)return;held=null;stage.classList.remove('held');if(e.timeStamp-pt>90)v=0;if(calm)v=0;v=Math.max(-2.2,Math.min(2.2,v));if(moved<5&&e.type==='pointerup'){if(el===path){const r=path.getBoundingClientRect();to(((e.clientX-r.left)/r.width*400-10)/380*SPAN+MIN);if(Math.abs(goal??a)<.07)to(0);}else to(Math.abs(a)<.02?.56:0);}else if(Math.abs(a)<.1&&Math.abs(v)<.35)to(0);};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);}
grab(path,()=>SPAN/(path.clientWidth*.95));grab(stage,()=>-1.5/Math.max(500,stage.clientWidth));
knob.addEventListener('keydown',e=>{const k={ArrowLeft:-.08,ArrowDown:-.08,ArrowRight:.08,ArrowUp:.08}[e.key];if(k){let n=(goal??a)+k;if(Math.abs(n)<.04)n=0;to(n);}else if(e.key==='Home')to(MIN);else if(e.key==='End')to(MAX);else if(e.key==='Enter'||e.key===' ')to(Math.abs(a)<.02?.56:0);else return;e.preventDefault();});
go.onclick=()=>to(Math.abs(goal??a)<.02?.56:0);
place();document.fonts?.ready.then(place);addEventListener('resize',place);
const img=s=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=s;});
(async()=>{try{const [{start},image,cut]=await Promise.all([import('./model.js'),img('assets/drawing.webp'),img('assets/cut.webp')]);const ph=stage.clientWidth<=760;model=start(cv,{image,cut,small:ph,swing:.95,lift:ph?.34:.3,zoom:ph?.42:-.1,bump:ph?.24:0});walk.hidden=false;place();ui();model.frame(a);hero.classList.add('live');requestAnimationFrame(tick);window.mcrae={set(x){intro=false;goal=null;v=0;a=x;},get a(){return a;},model,get box(){return box;}};}catch(e){console.warn('Model not shown:',e.message);hero.classList.add('flat');const fit=()=>{hero.style.height='auto';hero.style.minHeight=0;const s=$('.say').getBoundingClientRect(),h=hero.getBoundingClientRect(),W=hero.clientWidth;hero.style.height=s.bottom-h.top+W*.4855+30+'px';still.style.cssText=`left:0;bottom:10px;width:${W}px;height:auto`;};fit();addEventListener('resize',fit);}})();
// ---- the street of plans: the house in the middle comes into full colour
{const st=$('#street'),li=[...st.querySelectorAll('li')],name=$('#house'),see=$('#see');let cur=-1,queued=false;
 const mid=()=>{const W=st.clientWidth,c=st.getBoundingClientRect().left+W/2;let best=0,bd=1e9;li.forEach((l,i)=>{const r=l.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-c);l.style.setProperty('--n',Math.max(0,Math.min(1,1.25-d/(r.width*.72))).toFixed(3));if(d<bd){bd=d;best=i;}});
  if(best!==cur){cur=best;const a=li[cur].firstElementChild;name.textContent=a.textContent.trim();see.href=a.href;$('#prev').disabled=cur===0;$('#next').disabled=cur===li.length-1;}queued=false;};
 const goTo=(i,s)=>{const l=li[Math.max(0,Math.min(li.length-1,i))];st.scrollTo({left:l.offsetLeft-li[0].offsetLeft,behavior:s||calm?'instant':'smooth'});};
 st.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(mid);}},{passive:true});addEventListener('resize',mid);
 $('#prev').onclick=()=>goTo(cur-1);$('#next').onclick=()=>goTo(cur+1);
 st.addEventListener('keydown',e=>{if(e.target!==st)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();goTo(cur+(e.key==='ArrowRight'?1:-1));}});
 let x=null,m=0,vx=0,id=0;st.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;x=e.clientX;m=0;vx=0;cancelAnimationFrame(id);});
 addEventListener('pointermove',e=>{if(x===null)return;const d=e.clientX-x;x=e.clientX;m+=Math.abs(d);if(m>4)st.classList.add('held');st.scrollLeft-=d;vx=vx*.7-d*.3;});
 addEventListener('pointerup',()=>{if(x===null)return;x=null;st.classList.remove('held');if(calm)return;const f=()=>{if(Math.abs(vx)<.4)return;st.scrollLeft+=vx;vx*=.95;id=requestAnimationFrame(f);};f();});
 st.addEventListener('click',e=>{if(m>6){e.preventDefault();m=0;}},true);st.addEventListener('dragstart',e=>e.preventDefault());
 li.forEach((l,i)=>l.firstElementChild.addEventListener('focus',()=>{if(l.firstElementChild.matches(':focus-visible'))goTo(i);}));mid();goTo(1,true);mid();}
// ---- photos, larger
{const box=$('#box'),big=$('#big'),all=[...document.querySelectorAll('.rows button')];let k=0;const show=i=>{k=(i+all.length)%all.length;const m=all[k].firstElementChild;big.src=m.src;big.width=m.width;big.height=m.height;big.removeAttribute('width');big.removeAttribute('height');big.alt=m.alt;$('#cap').textContent=m.alt;};
 all.forEach((b,i)=>b.onclick=()=>{show(i);box.showModal();});$('#bp').onclick=()=>show(k-1);$('#bn').onclick=()=>show(k+1);$('#bx').onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close();};box.onkeydown=e=>{if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1);};box.onclose=()=>all[k].focus();}
$('#form').onsubmit=e=>{e.preventDefault();$('#said').textContent='This is a design preview. Please contact McRae & Co., LLC at 336-996-3826.';};
