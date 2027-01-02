(()=>{const $=s=>document.querySelector(s),A=s=>[...document.querySelectorAll(s)],K=12.6,G=596;
// the yardstick: stem and bloom take the height and size on the 2026 list
const nb=A('.ng button'),tag=$('#tag'),stem=$('#stem'),fl=$('#fl'),fs=$('#fs'),lv=$('#lv'),st=$('.stage');
function pick(b,f){nb.forEach(x=>{const o=x===b;x.setAttribute('aria-checked',o);x.tabIndex=o?0:-1});if(f)b.focus({preventScroll:true});const d=b.dataset,h=+d.h,w=+d.b;st.classList.toggle('none',!h);
 tag.children[0].textContent=b.textContent;tag.children[1].textContent=d.c;tag.children[2].textContent=h?`${h} inches tall, ${w} inch bloom`:'The 2026 list gives no height or bloom size';tag.children[3].textContent=`$${d.p} in 2026`;
 if(h){stem.style.transform=`scaleY(${h/36})`;fl.style.transform=`translate(245px,${G-h*K}px)`;fs.style.transform=`scale(${w*K/100})`;lv.style.transform=`translateY(${G-h*K-300}px)`}}
nb.forEach((b,i)=>{b.onclick=()=>pick(b);b.onkeydown=e=>{const s={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(s){e.preventDefault();const n=nb[(i+s+nb.length)%nb.length];pick(n,1);n.scrollIntoView({block:'nearest'})}}});
pick($('.ng [aria-checked=true]'));
const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){st.classList.add('up');io.disconnect()}},{threshold:.3});io.observe(st);
const sb=A('#strip button');sb.forEach(b=>b.onclick=()=>{sb.forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('#fm').onsubmit=e=>{e.preventDefault();$('#msg').textContent='This is a design preview. Please contact Bear W Daylily Farm at 828-448-5443.'};
})();
