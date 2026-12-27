(()=>{"use strict";
const $=i=>document.getElementById(i),mb=$("menu"),nav=$("nav"),subs=[...document.querySelectorAll(".sub")];
const sub=(s,o)=>{s.classList.toggle("on",o);s.firstElementChild.setAttribute("aria-expanded",o)},menu=o=>{nav.classList.toggle("on",o);mb.setAttribute("aria-expanded",o);if(!o)subs.forEach(s=>sub(s,false))};
mb.addEventListener("click",()=>menu(!nav.classList.contains("on")));
subs.forEach(s=>{s.firstElementChild.addEventListener("click",()=>{const o=!s.classList.contains("on");subs.forEach(x=>sub(x,x===s&&o))})});
nav.addEventListener("click",e=>{if(e.target.closest("a"))menu(false)});
addEventListener("keydown",e=>{if(e.key!=="Escape")return;const s=subs.find(x=>x.classList.contains("on"));if(s){sub(s,false);s.firstElementChild.focus()}else if(nav.classList.contains("on")){menu(false);mb.focus()}});
document.addEventListener("click",e=>{if(!e.target.closest(".top"))menu(false)});
// their twelve before and after pairs
const view=$("view"),cut=$("cut"),set=()=>view.style.setProperty("--x",cut.value+"%"),btn=[...$("picks").querySelectorAll("button")];let n=0;
cut.addEventListener("input",set);
btn.forEach((b,i)=>b.addEventListener("click",()=>{const id=++n,a=new Image,c=new Image;btn.forEach(x=>x.removeAttribute("aria-current"));b.setAttribute("aria-current","true");
 a.src=`assets/after-${i+1}.webp`;c.src=`assets/before-${i+1}.webp`;
 Promise.all([a.decode(),c.decode()]).catch(()=>{}).then(()=>{if(id!==n)return;$("pa").src=a.src;$("pb").src=c.src;$("pa").alt="After: "+b.dataset.alt;$("pb").alt="Before: "+b.dataset.alt;$("cb").textContent=b.dataset.b;$("ca").textContent=b.dataset.a;cut.value=50;set()})}));
$("form").addEventListener("submit",e=>{e.preventDefault();$("note").textContent="This is a design preview, so nothing was sent. Please contact EQ Renew at 844-238-5438."});
})();
