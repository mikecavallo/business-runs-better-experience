(()=>{"use strict";const $$=(s,r=document)=>[...r.querySelectorAll(s)],$=(s,r=document)=>r.querySelector(s),calm=matchMedia("(prefers-reduced-motion: reduce)");
// menu
const m=$(".menu"),nav=$("#nav"),subs=$$(".has>button"),shut=b=>b.setAttribute("aria-expanded","false"),all=()=>{subs.forEach(shut);shut(m)};
m.onclick=()=>m.setAttribute("aria-expanded",m.getAttribute("aria-expanded")!="true");
subs.forEach(b=>b.onclick=()=>{const o=b.getAttribute("aria-expanded")!="true";subs.forEach(shut);b.setAttribute("aria-expanded",o)});
nav.addEventListener("click",e=>{if(e.target.closest("a"))all()});
addEventListener("keydown",e=>{if(e.key!="Escape")return;const o=subs.find(b=>b.getAttribute("aria-expanded")=="true");if(o){shut(o);o.focus()}else if(m.getAttribute("aria-expanded")=="true"){shut(m);m.focus()}});
addEventListener("pointerdown",e=>{if(!e.target.closest(".top"))all()});
// bars without a number
$$(".bars").forEach(v=>{let k=+v.dataset.s,x=0,h="";while(x<100){k=(k*37+11)%101;const a=1+k%3,b=1+(k>>2)%3;if(x+a<=100)h+=`<rect x="${x}" width="${a}" height="30"/>`;x+=a+b}v.setAttribute("viewBox","0 0 100 30");v.setAttribute("preserveAspectRatio","none");v.innerHTML=h});
// scanner
const lay=$(".lay"),say=$(".say2"),go=()=>{lay.classList.remove("run","read");void lay.offsetWidth;say.textContent="";if(calm.matches){lay.classList.add("read");say.textContent="Both read. Two different codes.";return}lay.classList.add("run");clearTimeout(go.t);go.t=setTimeout(()=>{lay.classList.add("read");say.textContent="Both read. Two different codes."},2500)};
$("#scan").onclick=go;
// things that happen once, when they come into view
const once=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;once.unobserve(e.target);if(e.target==lay)go();else e.target.classList.add("in")}),{threshold:.35});
if(!calm.matches)document.documentElement.classList.add("moves");[lay,$(".sheet"),$(".shelf"),$(".slip")].forEach(x=>once.observe(x));
$$(".sheet i").forEach((x,i)=>x.style.setProperty("--d",(i%20)*28+((i/20)|0)*90+"ms"));
// 41 books, one for each year
const P=["#c8102e","#0a6fb8","#e9a400","#12805a","#5b3a9e","#d95b13","#12264a","#0f8f97"];let h="";for(let i=0;i<41;i++)h+=`<i style="--h:${62+(i*47)%36}%;--w:${1+((i*29)%7)/7};--c:${P[(i*5+(i>>2))%8]};--d:${i*22}ms"></i>`;$(".shelf").innerHTML=h;
// the form only shows how it would look
const topic=$(".topic"),f=$(".write");$$("[data-t]").forEach(a=>a.addEventListener("click",()=>{topic.textContent=a.dataset.t}));
f.addEventListener("submit",e=>{e.preventDefault();$(".done").textContent="This is a design preview. Please contact Dasher Printing at 704-542-0147."});
})();
