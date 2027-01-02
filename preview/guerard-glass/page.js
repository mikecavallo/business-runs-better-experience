(function(){
'use strict';
var $=function(i){return document.getElementById(i)},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// shelf of vessels: native sideways scroll; the one in the middle is lit
var sh=$('shelf'),it=[].slice.call(sh.querySelectorAll('li')),cur=0,raf=0;
function mid(l){return l.offsetLeft+l.offsetWidth/2}
function look(){raf=0;var c=sh.scrollLeft+sh.clientWidth/2,b=1e9;it.forEach(function(l,n){var d=Math.abs(mid(l)-c);if(d<b){b=d;cur=n}l.style.opacity=(1-Math.min(.62,d/l.offsetWidth*.62)).toFixed(3)});$('count').textContent=(cur+1)+' of '+it.length;$('prev').disabled=cur===0;$('next').disabled=cur===it.length-1}
function to(n){n=Math.max(0,Math.min(it.length-1,n));sh.scrollTo({left:mid(it[n])-sh.clientWidth/2,behavior:calm?'auto':'smooth'})}
sh.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(look)},{passive:true});
$('prev').onclick=function(){to(cur-1)};$('next').onclick=function(){to(cur+1)};
sh.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();to(cur+(e.key==='ArrowRight'?1:-1))}});
var g=null;
sh.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;g={x:e.clientX,s:sh.scrollLeft};sh.setPointerCapture(e.pointerId);sh.classList.add('drag')});
sh.addEventListener('pointermove',function(e){if(g)sh.scrollLeft=g.s+g.x-e.clientX});
function drop(){if(!g)return;g=null;look();var n=cur;sh.classList.remove('drag');to(n)}
sh.addEventListener('pointerup',drop);sh.addEventListener('pointercancel',drop);
new ResizeObserver(look).observe(sh);
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){sh.querySelectorAll('img').forEach(function(i){i.loading='eager'});o.disconnect()}},{rootMargin:'600px'}).observe(sh);
// swap a photo only after the new one has loaded
function swap(box,src,alt,done){var job=box.job=(box.job||0)+1,i=new Image();i.alt=alt;i.onload=function(){if(box.job!==job)return;i.width=i.naturalWidth;i.height=i.naturalHeight;var old=[].slice.call(box.querySelectorAll('img'));i.className='in';box.appendChild(i);done&&done();i.offsetWidth;i.classList.remove('in');setTimeout(function(){old.forEach(function(o){o.remove()})},calm?0:480)};i.src=src}
var bowl=$('bowl');
document.querySelectorAll('.stones input').forEach(function(r){r.addEventListener('change',function(){swap(bowl,'assets/river-'+r.value+'.webp','River Rocks Series bowl: '+r.parentNode.textContent)})});
document.querySelectorAll('.shop article,.paper article').forEach(function(a){var box=a.querySelector('.hang'),col=a.querySelector('.col');
 a.querySelectorAll('input').forEach(function(r){r.addEventListener('change',function(){var n=r.parentNode.textContent;col.textContent=n;swap(box,'assets/'+r.value+'.webp',a.dataset.alt+', '+n,function(){if(!calm&&a.classList.contains('o')){box.classList.remove('sway');box.offsetWidth;box.classList.add('sway')}})})})});
// directions
var T=[].slice.call(document.querySelectorAll('[role=tab]'));
function tab(n,f){T.forEach(function(t,i){t.setAttribute('aria-selected',i===n);t.tabIndex=i===n?0:-1;$('r'+i).hidden=i!==n});if(f)T[n].focus()}
T.forEach(function(t,n){t.onclick=function(){tab(n)};t.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();tab((n+d+T.length)%T.length,1)}}});tab(0);
// preview form: nothing is sent or stored
$('form').addEventListener('submit',function(e){e.preventDefault();var bad=null;this.querySelectorAll('[required]').forEach(function(f){var no=!f.checkValidity();f.setAttribute('aria-invalid',no);if(no&&!bad)bad=f});if(bad){$('done').textContent='Please fill in '+bad.parentNode.firstChild.textContent.trim()+'.';bad.focus();return}$('done').textContent='This is a design preview. Please contact Guérard Glass at (828) 688-2149.'});
})();
