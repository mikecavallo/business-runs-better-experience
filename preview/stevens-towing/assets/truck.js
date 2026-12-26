(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* ---- the rollback: one rendered film, run forwards and backwards by the lever */
const MARK=/*MARK*/{slide:[.3,2.5],tilt:[2.62,4.82],winch:[4.94,9.34],level:[9.46,11.36],back:[11.48,13.48],strap:[13.6,15.3],go:[15.42,18.52]}/*END*/;
const KEYS=["slide","tilt","winch","level","strap","go"],SAY={slide:"Sliding the bed back",tilt:"Tilting the bed",winch:"Winching the car on",level:"Levelling the bed",strap:"Strapping down",go:"Driving off"};
const SPAN={...MARK,level:[MARK.level[0],MARK.back[1]]},stage=$("#stage"),film=$("#film"),panel=$("#panel"),lever=$("#lever"),btns=$$("#steps button");
let push=0,goal=null,ready=false,last=0,native=true,t=0,touched=false,raf=0,visible=true;
const endT=()=>(film.duration||18.65)-.05;
function show(){
  const k=[...KEYS].reverse().find(k=>t>=SPAN[k][0]-.02)||"slide",i=KEYS.indexOf(k);
  btns.forEach((b,j)=>{const[a,z]=SPAN[KEYS[j]];b.style.setProperty("--p",clamp((t-a)/(Math.min(z,endT())-a),0,1).toFixed(3));j===i?b.setAttribute("aria-current","step"):b.removeAttribute("aria-current")});
  const word=t<.35?"Ready":t>=endT()-.1?"On the way":t>=SPAN.strap[1]-.05&&t<SPAN.go[0]+.05?"Loaded and strapped down":SAY[k];
  panel.dataset.now=word;lever.setAttribute("aria-valuenow",Math.round(t/endT()*100));if(lever.getAttribute("aria-valuetext")!==word)lever.setAttribute("aria-valuetext",word);
}
function seek(x){if(!film.seeking)film.currentTime=clamp(x,0,endT())}
function tick(now){
  raf=0;const dt=Math.min(.1,(now-last)/1000);last=now;let v=push;
  if(!v&&goal!==null){const d=goal-film.currentTime;if(Math.abs(d)<.05){goal=null}else v=d>0?(touched?1.7:1):-2}
  if(v>0&&film.currentTime>=endT()-.02)v=0,goal=null;if(v<0&&film.currentTime<=.01)v=0,goal=null;
  if(v>0&&native){film.playbackRate=clamp(v,.25,2);if(film.paused)film.play().catch(()=>{native=false})}
  else{if(!film.paused)film.pause();if(v)seek(film.currentTime+v*Math.max(dt,.03))}
  t=film.currentTime;show();
  if(v||push)wake();else if(!film.paused)film.pause();
}
function wake(){if(!raf&&ready&&visible){raf=requestAnimationFrame(n=>{if(n-last>200)last=n-16;tick(n)})}}
film.addEventListener("seeked",()=>{t=film.currentTime;show()});
btns.forEach((b,i)=>b.addEventListener("click",()=>{
  if(!ready)return;touched=true;const[a,z]=SPAN[KEYS[i]],e=Math.min(z,endT());
  goal=t>=e-.1&&t<e+.2?a:e;if(calm){film.currentTime=e;goal=null}else wake()}));
const travel=()=>lever.offsetWidth/2-32;
function set(v){push=Math.abs(v)<.12?0:v;lever.style.setProperty("--x",v*travel()+"px");if(push){goal=null;touched=true;wake()}}
let sx=0,id=null;
lever.addEventListener("pointerdown",e=>{if(e.button)return;id=e.pointerId;lever.setPointerCapture(id);lever.classList.add("held");const r=lever.getBoundingClientRect();sx=r.left+r.width/2;set(clamp((e.clientX-sx)/travel(),-1,1)*1);});
lever.addEventListener("mousedown",e=>{e.preventDefault();lever.focus({preventScroll:true})});
lever.addEventListener("pointermove",e=>{if(e.pointerId===id)set(clamp((e.clientX-sx)/travel(),-1,1))});
const drop=e=>{if(e.pointerId!==id)return;id=null;lever.classList.remove("held");set(0)};
lever.addEventListener("pointerup",drop);lever.addEventListener("pointercancel",drop);
lever.addEventListener("keydown",e=>{const v={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(v){e.preventDefault();lever.classList.add("keyed");set(v)}else if(e.key==="Home"||e.key==="End"){e.preventDefault();touched=true;goal=e.key==="Home"?0:endT();calm?(film.currentTime=goal,goal=null):wake()}});
lever.addEventListener("keyup",()=>{lever.classList.remove("keyed");set(0)});lever.addEventListener("blur",()=>{if(id===null)set(0)});
panel.hidden=false;panel.classList.add("wait");show();
async function load(){
  const tall=matchMedia("(max-aspect-ratio:1/1)").matches,n=tall?"rollback-m":"rollback-d",webm=film.canPlayType('video/webm; codecs="vp9"');
  const b=await(await fetch(`assets/${n}.${webm?"webm":"mp4"}`)).blob();film.src=URL.createObjectURL(b);film.preload="auto";film.load();
  await new Promise((r,j)=>{film.onloadeddata=r;film.onerror=j});film.currentTime=.001;await new Promise(r=>film.addEventListener("seeked",r,{once:true}));
  ready=true;panel.classList.remove("wait");stage.classList.add("live");show();
  new IntersectionObserver(([x])=>{visible=x.isIntersecting;if(visible)wake();else film.pause()},{threshold:.15}).observe(stage);
  if(!calm)setTimeout(()=>{if(!touched){goal=SPAN.strap[1]+.06;wake()}},900);
}
addEventListener("load",()=>load().catch(()=>{panel.hidden=true}));
window.__roll={get:()=>({t:film.currentTime,push,goal,ready,native,dur:film.duration,now:panel.dataset.now}),to:x=>{goal=null;touched=true;film.pause();film.currentTime=x}};
/* ---- menu, phone bar */
const menu=$("#menu"),nav=$("#nav");menu.onclick=()=>menu.setAttribute("aria-expanded",nav.classList.toggle("open"));nav.onclick=e=>{if(e.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded",false)}};
let a=true,c=false;const bar=()=>$("#bar").classList.toggle("on",!a&&!c);
new IntersectionObserver(([x])=>{a=x.isIntersecting;bar()}).observe($(".call"));new IntersectionObserver(([x])=>{c=x.isIntersecting;bar()}).observe($(".big"));
/* ---- testimonials */
const q=$$("#quotes blockquote"),w=$$("#who button");w.forEach((b,i)=>b.onclick=()=>{q.forEach((x,j)=>x.classList.toggle("on",i===j));w.forEach((x,j)=>x.setAttribute("aria-pressed",i===j))});
/* ---- gallery strip: drag with the mouse, native swipe on touch, tap to open */
const strip=$("#strip"),pics=$$("#strip button"),view=$("#view");let x0=0,s0=0,moved=0,vel=0,down=false,px=0,at=0;
strip.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button)return;down=true;moved=0;x0=px=e.clientX;s0=strip.scrollLeft;vel=0});
addEventListener("pointermove",e=>{if(!down)return;moved=Math.max(moved,Math.abs(e.clientX-x0));if(moved>5)strip.classList.add("pull");strip.scrollLeft=s0-(e.clientX-x0);vel=.7*vel+.3*(px-e.clientX);px=e.clientX});
addEventListener("pointerup",()=>{if(!down)return;down=false;strip.classList.remove("pull");if(calm)return;(function g(){if(down||Math.abs(vel)<.4)return;strip.scrollLeft+=vel;vel*=.94;requestAnimationFrame(g)})()});
strip.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();strip.scrollBy({left:d*360,behavior:calm?"auto":"smooth"})}});
function open(i){at=(i+pics.length)%pics.length;const s=pics[at].firstElementChild,m=view.querySelector("img");m.src=s.currentSrc||s.src;m.alt=s.alt;view.querySelector("p").textContent=s.alt;if(!view.open)view.showModal()}
pics.forEach((b,i)=>b.onclick=()=>{if(moved>5){moved=0;return}open(i)});
view.onclick=e=>{const b=e.target.closest("button");if(e.target===view||b&&"x"in b.dataset)view.close();else if(b)open(at+ +b.dataset.d)};
view.addEventListener("keydown",e=>{if(e.key==="ArrowRight")open(at+1);if(e.key==="ArrowLeft")open(at-1)});
view.addEventListener("close",()=>{pics[at].focus({preventScroll:true});pics[at].scrollIntoView({block:"nearest",inline:"nearest"})});
/* ---- form: preview only */
$("#form").addEventListener("submit",e=>{e.preventDefault();$("#said").textContent="This is a design preview. Please contact Steven’s Towing at (919) 365-8000."});
})();
