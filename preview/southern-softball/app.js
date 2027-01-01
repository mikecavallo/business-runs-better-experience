"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* ---------- menus ---------- */
$("#hofyears").innerHTML=[2001,2002,2003,2004,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019].map(y=>`<li><a data-x href="#">${y}</a></li>`).join("");
const mb=$$("nav button"),shut=x=>mb.forEach(b=>b!==x&&b.setAttribute("aria-expanded","false"));
mb.forEach(b=>b.onclick=()=>{shut(b);b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")});
const nav=$("#menu"),bur=$(".burger");
bur.onclick=()=>{const o=nav.classList.toggle("open");bur.setAttribute("aria-expanded",o);bur.textContent=o?"Close":"Menu"};
const closeAll=()=>{shut();nav.classList.remove("open");bur.setAttribute("aria-expanded","false");bur.textContent="Menu"};
document.addEventListener("click",e=>{const a=e.target.closest("a");if(a&&a.hasAttribute("data-x"))return e.preventDefault();if(!e.target.closest("header")||(a&&a.closest("nav")))closeAll()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const o=mb.find(b=>b.getAttribute("aria-expanded")==="true");closeAll();o&&o.focus()}});

/* ---------- home run derby ---------- */
(()=>{
const hero=$("#hero"),cv=$("#play"),g=cv.getContext("2d"),vid=$("#rise"),btn=$("#bat"),lab=$("#bat b"),say=$("#call"),tal=$("#tally");
const tallQ=matchMedia("(max-aspect-ratio:1/1)");
let K,W,H,S,dpr,bats=[],mode="idle",t0=0,swingAt=null,hit=null,outs=0,gone=0,raf=0;
const BAT0=3,CONTACT=11,LAST=20,STEP=1000/58,PITCH=1450,FROM=[.25,13.5,1.55],TO=[.02,-2.78,1.30];
function kit(){
  K=CAM[tallQ.matches?"m":"d"];TO[0]=tallQ.matches?-.15:.02;const v="assets/"+(tallQ.matches?"rise-m.mp4":"rise.mp4");
  if(vid.getAttribute("src")!==v){vid.src=v;vid.load()}
  bats=K.bat.map((b,i)=>{if(!b)return null;const im=new Image;im.onload=()=>{if(mode==="idle")draw()};im.src=`assets/bat${tallQ.matches?"m":""}-${i}.webp`;return im});
}
function size(){
  W=hero.clientWidth;H=hero.clientHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;
  const s=Math.max(W/K.W,H/K.H);S={s,x:(W-K.W*s)/2,y:(H-K.H*s)/2};draw();
}
const rad=Math.PI/180;
function camAt(f){const c=K.cams,i=Math.max(0,Math.min(c.length-1,f)),a=Math.floor(i),b=Math.min(c.length-1,a+1),t=i-a;return c[a].map((v,j)=>v+(c[b][j]-v)*t)}
function proj(p,c){
  const P=c[3]*rad,Y=c[4]*rad,cy=Math.cos(Y),sy=Math.sin(Y),cp=Math.cos(P),sp=Math.sin(P),x=p[0]-c[0],y=p[1]-c[1],z=p[2]-c[2];
  const u=x*cy-y*sy,h=x*sy+y*cy,d=h*cp+z*sp,v=z*cp-h*sp,f=K.H/2/Math.tan(K.fov*rad/2);
  return {x:S.x+S.s*(K.W/2+f*u/d),y:S.y+S.s*(K.H/2-f*v/d),k:S.s*f/d,d};
}
function ball(q,r,spin){
  if(q.d<.1)return;
  const x=q.x,y=q.y,a=g.createRadialGradient(x+r*.35,y-r*.4,r*.1,x,y,r*1.05);
  a.addColorStop(0,"#fdffb0");a.addColorStop(.42,"#e3ee34");a.addColorStop(.85,"#98a312");a.addColorStop(1,"#6d750c");
  g.fillStyle=a;g.beginPath();g.arc(x,y,r,0,7);g.fill();
  if(r<7)return;
  g.strokeStyle="#c4201a";g.lineWidth=Math.max(1,r*.07);
  const cx=Math.cos(spin),sx=Math.sin(spin);let pen=false;g.beginPath();
  for(let i=0;i<=120;i++){const t=i/120*2*Math.PI,A=.44; // the seam of a ball
    const la=Math.PI/2-(Math.PI/2-A)*Math.cos(t),lo=t/2+A*Math.sin(2*t),X=Math.sin(la)*Math.cos(lo)*1,Y=Math.sin(la)*Math.sin(lo),Z=Math.cos(la);
    for(const m of[1]){const y2=Y*cx-Z*sx,z2=Y*sx+Z*cx;if(z2>.02){pen?g.lineTo(x+X*r*.98,y-y2*r*.98):g.moveTo(x+X*r*.98,y-y2*r*.98);pen=true}else pen=false}}
  g.stroke();
}
function shade(p,c,r){const q=proj([p[0],p[1],0],c);if(q.d<.5)return;const w=Math.max(2.5,r*1.3);g.fillStyle="#00000055";g.beginPath();g.ellipse(q.x,q.y,w,w*.36,0,0,7);g.fill()}
function batDraw(i){const b=K.bat[i],im=bats[i];if(b&&im&&im.complete&&im.naturalWidth)g.drawImage(im,S.x+S.s*b[0],S.y+S.s*b[1],S.s*b[2],S.s*b[3])}
const pitchAt=u=>{const s=Math.min(u,1.25);return[FROM[0]+(TO[0]-FROM[0])*s,FROM[1]+(TO[1]-FROM[1])*s,FROM[2]+(TO[2]-FROM[2])*s+4*2.05*s*(1-s)]};
function flight(s){const h=hit;if(s>1){const e=Math.min(1,(s-1)/.28),q=1-(1-e)*(1-e);return[h.L[0]*(1+.05*q),h.L[1]*(1+.05*q),Math.abs(Math.sin(e*Math.PI*2))*3*(1-e)]}
  return[TO[0]+(h.L[0]-TO[0])*s,TO[1]+(h.L[1]-TO[1])*s,TO[2]*(1-s)+4*h.h*s*(1-s)]}
function arc(c,s){
  const n=70;let last=null;g.lineCap="butt";
  for(let i=0;i<=n;i++){const u=i/n*Math.min(1,s),q=proj(flight(u),c);if(q.d<.6){last=null;continue}
    if(last){g.strokeStyle=`rgba(255,238,90,${.15+.75*i/n})`;g.lineWidth=Math.max(1.6,Math.min(7,q.k*.13));g.beginPath();g.moveTo(last.x,last.y);g.lineTo(q.x,q.y);g.stroke()}last=q}
}
function draw(now){
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);const c0=K.cams[0];
  if(mode==="idle"){batDraw(0);return}
  if(mode==="pitch"){
    const u=(now-t0)/PITCH,bi=swingAt==null?0:Math.min(LAST,BAT0+Math.floor((now-swingAt)/STEP));
    if(u>=0&&u<1.2){const p=pitchAt(u),q=proj(p,c0),r=Math.max(3.4,q.k*.0505);shade(p,c0,r);ball(q,r,u*9)}
    batDraw(bi);return}
  const s=(now-t0)/hit.T,f=(now-t0)/1000*30,c=calm?K.cams[K.NF-1]:camAt(mode==="up"?K.NF-1:f);
  arc(c,s);const p=flight(Math.min(s,1.28)),q=proj(p,c),r=Math.max(4.5,q.k*.0505);shade(p,c,r);ball(q,r,s*30);
  if(f<9&&!calm)batDraw(Math.min(LAST,CONTACT+Math.floor((now-t0)/STEP)));
}
function tick(now){
  raf=0;
  if(mode==="pitch"){
    const contact=swingAt==null?null:swingAt+(CONTACT-BAT0)*STEP,arrive=t0+PITCH;
    if(contact!=null&&now>=contact&&!hit){const off=contact-arrive;if(Math.abs(off)<190)return launch(off,now);hit="miss";say.textContent=off<0?"Too early. Let it drop to the bat.":"Just late. Swing a touch sooner."}
    draw(now);if(now>arrive+(swingAt?620:420)){if(!hit)say.textContent="Good eye. Tap when the ball drops to the bat.";return rest()}
  }else if(mode==="fly"||mode==="up"){
    draw(now);
    if(mode==="fly"&&now-t0>K.NF/30*1000-60){mode="up";hero.classList.add("up")}
    if(now-t0>hit.T*1.28+60){draw(now);return land()}
  }else return;
  raf=requestAnimationFrame(tick);
}
function launch(off,now){
  const o=off/190,pw=Math.pow(1-Math.abs(o),.75),far=74+pw*150+Math.random()*16,a=-o*36*rad+(Math.random()-.5)*.1,x=Math.sin(a)*far,y=Math.cos(a)*far;
  hit={L:[x,y,0],h:16+far*.2,T:2350+far*3.2,far};mode="fly";t0=now;outs++;btn.disabled=true;btn.className="";lab.textContent="Going...";say.textContent="";
  if(calm){hero.classList.add("up");mode="up";t0=now-hit.T*1.3;draw(now);return land()}
  vid.currentTime=0;const go=()=>hero.classList.add("fly");
  const pr=vid.readyState>=2?vid.play():null;
  if(pr)pr.then(()=>{t0=performance.now();go()}).catch(()=>hero.classList.add("up"));else hero.classList.add("up");
  raf=requestAnimationFrame(tick);
}
function land(){
  const L=hit.L,near=Object.entries(K.fields).filter(([k])=>k!=="B").some(([k,f])=>Math.hypot(L[0]-f[4],L[1]-f[5])<24),over=hit.far>86;
  if(over)gone++;
  say.textContent=!over?"Off the bat and caught at the fence.":near?"Gone! It came down on another infield.":L[1]>112?"Gone! Over the road and into the next field.":"Gone! Over the fence.";
  tal.hidden=false;tal.textContent=`${gone} out of the park in ${outs} ${outs===1?"hit":"hits"}`;
  btn.disabled=false;lab.textContent="Hit another";mode="done";
}
function rest(){mode="idle";hit=null;swingAt=null;lab.textContent="Pitch me one";btn.className="";hero.classList.remove("fly","up");draw()}
function press(){
  if(mode==="idle"){mode="pitch";hit=null;swingAt=null;t0=performance.now()+250;lab.textContent="Swing!";btn.className="hot";say.textContent="Here it comes.";raf||(raf=requestAnimationFrame(tick))}
  else if(mode==="pitch"){if(swingAt==null&&performance.now()>t0+300)swingAt=performance.now()}
  else if(mode==="done"){rest();say.textContent="Tap to swing as the ball drops."}
}
let held=0;
hero.addEventListener("pointerdown",e=>{if(e.target.closest(".say a")||e.button)return;const onb=e.target.closest("#bat");if(!onb&&mode!=="pitch")return;held=performance.now();press()});
btn.addEventListener("click",e=>{if(performance.now()-held>700||e.detail===0)press()}); // keyboard
new IntersectionObserver(e=>{if(!e[0].isIntersecting&&mode!=="idle"){cancelAnimationFrame(raf);raf=0;vid.pause();btn.disabled=false;rest()}}).observe(hero);
tallQ.addEventListener("change",()=>{kit();rest();size()});
kit();size();new ResizeObserver(()=>{if(hero.clientWidth!==W||hero.clientHeight!==H)size()}).observe(hero);
window.__derby={get mode(){return mode},get t0(){return t0},PITCH,lead:(CONTACT-BAT0)*STEP};
})();

/* ---------- the board ---------- */
const slots={A:["",""],B:["",""],C:["",""],D:["MNT TOP / CRAIGOLOGY",""],"40+":[""],Women:[""]};
const names={A:"Class A",B:"Class B",C:"Class C",D:"Class D","40+":"Senior 40+",Women:"Open Women's"};
function board(){
  const c=$("input[name=c]:checked").value,n=$("#team").value.trim();
  $("#sb").innerHTML="";
  for(const k in slots){const s=document.createElement("section");if(k==="40+"||k==="Women")s.className="w2";let used=false;
    s.innerHTML=`<h3>${names[k]}</h3><ol></ol>`;
    slots[k].forEach((v,i)=>{const li=document.createElement("li"),me=!v&&!used&&k===c&&n;if(me)used=true;li.className=v?"in":me?"me":"";li.innerHTML=`<i>${i+1}</i><span></span>`;const sp=li.lastChild;if(v||me)sp.textContent=v||n;else sp.innerHTML='<span class="sr">No team listed yet</span>';if(me&&board.k===k&&board.n)li.style.animation="none";$("ol",s).append(li)});
    $("#sb").append(s)}
  board.k=c;board.n=n;
  $("#text").href="sms:+19108508679?&body="+encodeURIComponent(`Hi Ms. Beckie, I'd like to enter ${n||"my team"} in ${names[c]} for the March 6-7 tournament.`);
}
$("#lineup").addEventListener("input",board);$("#lineup").addEventListener("submit",e=>e.preventDefault());board();

/* ---------- winners ---------- */
const win={2025:{t:"2025 Hall of Fame. Thank you all who participated.",r:[["A","Gold Standard / Shore Boys"],["B","NQ-22 / MNM"],["C","James Gang 2"],["D","Eddie's Boys"]]},
2024:{t:"Hall of Fame / Simon Smith Memorial Final 4, March 2-3, 2024. Thanks to all teams that participated!",r:[["A","Mudhole Holler","Stubterminal.com"],["B","Gold Standard / Shore Boys","Carolina Prime"],["C","BB4L","Competitive Edge"],["D","MF / Carolina Klutch","Kustom Made"]]},
2023:{t:"March 2023 Hall of Fame winners. Thanks to all the participating teams.",r:[["A","Shore Irrigation / BAF Sports","LAX/Riot"],["B","Stubterminal.com","Bad Draw"],["C","BBS / 2 P Sports","NQ-22"],["D","J T Tidewater","E & A"]]}};
function year(y){$("#flip").innerHTML=win[y].r.map((r,i)=>`<div class="row" style="--i:${i}"><b aria-label="Class ${r[0]}">${r[0]}</b><strong>${r[1]}</strong><small>${r[2]?`<em>Runner-up</em> ${r[2].replace("&","&amp;")}`:""}</small></div>`).join("");$("#ty").textContent=win[y].t;$$(".yr button").forEach(b=>{const on=b.dataset.y===String(y);b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1})}
$$(".yr button").forEach((b,i,a)=>{b.onclick=()=>year(b.dataset.y);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=a[(i+d+a.length)%a.length];year(n.dataset.y);n.focus()}}});year(2025);

/* ---------- two fields to eight ---------- */
const gr=$("#grow"),st=$("#stage");let touched=false;
function grow(v){st.style.setProperty("--o",v/100);$("#y84").classList.toggle("on",v<50);$("#y98").classList.toggle("on",v>=50);gr.setAttribute("aria-valuetext",v<50?"1984, two fields":"1998, eight fields")}
gr.addEventListener("input",()=>{touched=true;grow(+gr.value)});
gr.addEventListener("change",()=>{const to=gr.value<50?0:100;if(calm){gr.value=to;return grow(to)}const a=+gr.value,t=performance.now();(function f(n){const u=Math.min(1,Math.max(0,(n-t)/260)),v=a+(to-a)*u*(2-u);gr.value=v;grow(v);u<1&&requestAnimationFrame(f)})(t)});
grow(100);
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(calm||touched)return;gr.value=0;grow(0);const t=performance.now()+700;(function f(n){if(touched)return;const u=Math.min(1,Math.max(0,(n-t)/1800)),v=100*u*u*(3-2*u);gr.value=v;grow(v);u<1&&requestAnimationFrame(f)})(t)},{threshold:.55}).observe(st);

$("#contact").addEventListener("submit",e=>{e.preventDefault();$("#contact .done").textContent="This is a design preview. Please contact Southern Softball Association at 910-850-8679."});
