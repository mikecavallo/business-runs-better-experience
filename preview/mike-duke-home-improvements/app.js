(function(){
var $=function(i){return document.getElementById(i)},cv=$('cv'),stage=$('stage'),A=null,hour=9,chosen=false,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('mb').addEventListener('click',function(){var o=$('nav').classList.toggle('open');this.setAttribute('aria-expanded',o);this.textContent=o?'Close':'Menu'});
$('nav').addEventListener('click',function(e){if(e.target.closest('a')&&$('nav').classList.contains('open'))$('mb').click()});
$('fm').addEventListener('submit',function(e){e.preventDefault();$('say').textContent='This is a design preview. Please contact Mike Duke Home Improvements at 910-616-6551.'});
function name(h){return(h>12?h-12:h)+(h<12?' AM':' PM')}
function pick(h,fast){h=Math.max(8,Math.min(16,h));chosen=true;hour=h;$('hr').textContent=name(h);$('er').setAttribute('aria-disabled',h==8);$('lt').setAttribute('aria-disabled',h==16);if(!$('pt').dataset.own)$('pt').value=h;if(A){if(still)A.set(h);else A.go(h,fast?9:4)}}
$('er').addEventListener('click',function(){pick(hour-1)});$('lt').addEventListener('click',function(){pick(hour+1)});$('pt').addEventListener('change',function(){this.dataset.own=1});
function flat(){A=null;document.querySelector('.hero').classList.add('flat')}
var s=document.createElement('script');s.src='assets/yard.js';s.onerror=flat;s.onload=function(){var f=document.fonts&&document.fonts.load?Promise.race([document.fonts.load('800 40px FD'),new Promise(function(r){setTimeout(r,1500)})]).catch(function(){}):Promise.resolve();f.then(function(){try{
 A=YARD.start(cv,{at:still||chosen?hour:7,lost:flat,up:function(w,h){return w>=600&&w/h>1.25?.085:w/h>1.05?.10:.15},time:function(t,a,b){stage.style.background='linear-gradient('+b+','+a+' 46%)'}});if(!A)return flat();window.__A=A;
 if(!still&&!chosen)setTimeout(function(){if(A&&!chosen)A.go(9,1.3)},500);
 var on=false,x0=0,y0=0,mv=false;function at(e){var h=A&&A.pick(e.clientX,e.clientY);if(h&&h!=hour)pick(h,true);return h}
 cv.addEventListener('pointerdown',function(e){on=true;mv=false;x0=e.clientX;y0=e.clientY});
 cv.addEventListener('pointermove',function(e){if(on&&(mv||Math.abs(e.clientX-x0)>8)){if(!mv){mv=true;try{cv.setPointerCapture(e.pointerId)}catch(q){}}at(e)}});
 cv.addEventListener('pointerup',function(e){if(on&&!mv){var h=A&&A.pick(e.clientX,e.clientY);if(h)pick(h)}on=false});cv.addEventListener('pointercancel',function(){on=false})}catch(e){flat()}})};document.body.appendChild(s)})();
