(()=>{"use strict";
const $=i=>document.getElementById(i),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// menu
const mb=$("menu"),nav=$("nav"),menu=o=>{nav.classList.toggle("on",o);mb.setAttribute("aria-expanded",o)};
mb.addEventListener("click",()=>menu(!nav.classList.contains("on")));nav.addEventListener("click",e=>{if(e.target.closest("a"))menu(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("on")){menu(false);mb.focus()}});
document.addEventListener("click",e=>{if(!e.target.closest(".top"))menu(false)});
// the tire rolls down the clay as the page is read; it turns exactly as far as it travels
const lane=$("lane"),print=$("print"),roll=$("roll"),rc=roll.getContext("2d");let rf=-1,tick=false;
function rollTo(){tick=false;const T=window.tireArt;if(!T||!T.img.naturalWidth)return;const b=lane.getBoundingClientRect(),h=roll.offsetHeight;if(b.bottom<-100||b.top>innerHeight+100)return;
 const y=calm?b.height*.6:Math.max(-h*.1,Math.min(b.height-h*.42,innerHeight*.56-b.top));print.style.height=Math.max(0,y)+"px";print.style.backgroundPosition="0 0";roll.style.transform=`translateY(${(y-h/2).toFixed(1)}px)`;
 const f=T.at(y/(h/2*.905),true);if(f!==rf){rf=f;rc.clearRect(0,0,396,702);T.put(rc,f)}}
const ask=()=>{if(!tick){tick=true;requestAnimationFrame(rollTo)}};addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask);window.tireReady=ask;ask();
// rub the gear bright
const rub=$("rub"),sc=$("shine"),sx=sc.getContext("2d"),mask=document.createElement("canvas"),mx=mask.getContext("2d"),bright=new Image,buff=$("buff");mask.width=360;mask.height=370;let full=false,used=false,job=0;
function paint(){if(!bright.naturalWidth)return;sx.globalCompositeOperation="source-over";sx.clearRect(0,0,720,740);sx.drawImage(mask,0,0,720,740);sx.globalCompositeOperation="source-in";sx.drawImage(bright,0,0,720,740)}
function dab(x,y,r=44){const g=mx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,"rgba(0,0,0,.55)");g.addColorStop(.6,"rgba(0,0,0,.28)");g.addColorStop(1,"rgba(0,0,0,0)");mx.fillStyle=g;mx.fillRect(x-r,y-r,2*r,2*r)}
const label=()=>buff.textContent=full?"Make it dull again":"Polish the whole gear";
let lastP=null;const pos=e=>{const b=rub.getBoundingClientRect();return[(e.clientX-b.left)/b.width*360,(e.clientY-b.top)/b.height*370]};
function rubAt(e){used=true;job++;const p=pos(e),l=lastP||p,n=Math.max(1,Math.ceil(Math.hypot(p[0]-l[0],p[1]-l[1])/10));for(let i=1;i<=n;i++)dab(l[0]+(p[0]-l[0])*i/n,l[1]+(p[1]-l[1])*i/n);lastP=p;paint()}
rub.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"||e.buttons||e.pressure>0)rubAt(e)});rub.addEventListener("pointerdown",rubAt);for(const n of["pointerleave","pointerup","pointercancel"])rub.addEventListener(n,()=>lastP=null);
function sweep(ms,done){const id=++job;if(calm){mx.fillStyle="#000";mx.fillRect(0,0,360,370);paint();done&&done();return}let s=0;const k=t=>{if(id!==job)return;s=s||t;const v=Math.min(1,(t-s)/ms);const x=-60+v*480;for(let y=0;y<=370;y+=26)dab(x-y*.35+60,y,52);paint();if(v<1)requestAnimationFrame(k);else{done&&done()}};requestAnimationFrame(k)}
buff.addEventListener("click",()=>{used=true;full=!full;label();if(full)sweep(900,()=>{mx.fillStyle="#000";mx.fillRect(0,0,360,370);paint()});else{job++;mx.clearRect(0,0,360,370);paint()}});
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();bright.onload=()=>{paint();if(used||calm)return;const id=++job;let s=0;const k=t=>{if(id!==job)return;s=s||t;const v=Math.min(1,(t-s)/1300);for(let i=0;i<3;i++){const w=Math.max(0,v-i*.008);dab(60+w*240,250-w*150+Math.sin(w*9)*26,40)}paint();if(v<1)requestAnimationFrame(k)};setTimeout(()=>requestAnimationFrame(k),350)};bright.src="assets/gear-bright.webp"},{threshold:.35}).observe(rub);
// the form only shows what this page is
$("form").addEventListener("submit",e=>{e.preventDefault();$("note").textContent="This is a design preview. Please contact Tiger Quick Change at 704-603-4431."});
})();
