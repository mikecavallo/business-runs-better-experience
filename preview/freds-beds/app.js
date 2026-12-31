(function(){
var $=function(i){return document.getElementById(i)},cv=$('cv'),stage=$('stage'),A=null,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('mb').addEventListener('click',function(){var o=$('nav').classList.toggle('open');this.setAttribute('aria-expanded',o);this.textContent=o?'Close':'Menu'});
$('nav').addEventListener('click',function(e){if(e.target.closest('a')&&$('nav').classList.contains('open'))$('mb').click()});
$('fm').addEventListener('submit',function(e){e.preventDefault();$('say').textContent='This is a design preview. Please contact Fred\u2019s Beds at 910-686-3636.'});
var feel=function(){return Math.pow($('fr').value/100,.85)};
$('fr').addEventListener('input',function(){if(A)A.firm(feel())});$('fr').addEventListener('change',function(){if(A)A.jump(.2,.4)});
var spots=[[.2,.4],[-1.6,1.6],[1.7,-1.2],[0,2.6],[-1.4,-1.6]],n=0;$('jp').addEventListener('click',function(){if(A){var s=spots[n++%spots.length];A.jump(s[0],s[1])}});
function flat(){A=null;cv.classList.remove('on');document.querySelector('.hero').classList.add('flat')}
var s=document.createElement('script');s.src='assets/bed.js';s.onerror=flat;s.onload=function(){try{
 A=BED.start(cv,{still:still,lost:flat});if(!A)return flat();window.__A=A;A.firm(feel());cv.classList.add('on');
 if(!still)setTimeout(function(){A&&A.begin()},1100);
 var x0=0,y0=0,y=0,on=false,moved=false;
 cv.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY;on=true;moved=false});
 cv.addEventListener('pointermove',function(e){if(!on||!A)return;if(!moved&&Math.hypot(e.clientX-x0,e.clientY-y0)>9){moved=true;x0=e.clientX;try{cv.setPointerCapture(e.pointerId)}catch(q){}}if(moved){y=Math.max(-.45,Math.min(.95,y-(e.clientX-x0)/cv.clientWidth*2));x0=e.clientX;A.look(y)}});
 cv.addEventListener('pointerup',function(e){if(on&&!moved&&A)A.tap(e.clientX,e.clientY);on=false});cv.addEventListener('pointercancel',function(){on=false})}catch(e){flat()}};document.body.appendChild(s)})();
