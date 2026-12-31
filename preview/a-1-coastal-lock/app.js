(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const mb=$('#mb'),nav=$('#nav');mb.onclick=()=>{const o=nav.classList.toggle('on');mb.setAttribute('aria-expanded',o)};nav.onclick=()=>{nav.classList.remove('on');mb.setAttribute('aria-expanded',false)};
const T=$$('[role=tab]'),go=(t,f)=>{T.forEach(x=>{const on=x==t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(f)t.focus()};
T.forEach((t,i)=>{t.onclick=()=>go(t);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(T[(i+d+T.length)%T.length],1)}}});
const ks=$$('.kr button'),dr=$$('.dr'),ms=$('#ms');let touched=false;const use=b=>{ks.forEach(k=>k.setAttribute('aria-pressed',k==b));dr.forEach((d,i)=>{d.style.setProperty('--d',i*70+'ms');d.classList.toggle('o',b.dataset.o.includes(i))});const n=b.dataset.o.length;ms.textContent=`${b.dataset.n} key: opens ${n==7?'all seven doors':n+' of 7 doors'}.`};
ks.forEach(b=>b.onclick=()=>{touched=true;use(b)});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>touched||use(ks[2]),500)}},{threshold:.5}).observe($('.bld'));
$('#f').onsubmit=e=>{e.preventDefault();$('#fm').textContent='This is a design preview. Please contact A-1 Coastal Lock & Key at (910) 540-5625.'}})();
