(function(){
var $=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
var toast=$('.toast'),t;function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(t);t=setTimeout(function(){toast.classList.remove('on')},2600)}
var menu=$('.menu'),nav=$('.nav');
function shut(){menu.setAttribute('aria-expanded','false');nav.classList.remove('on')}
menu.addEventListener('click',function(){var o=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',o);nav.classList.toggle('on',o)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('on')){shut();menu.focus()}});
document.addEventListener('click',function(e){var x=e.target.closest('[data-x]');if(x){e.preventDefault();say('This page isn’t part of the concept.')}if(!e.target.closest('.nav,.menu')||x)shut()});
all('.pick input').forEach(function(i){i.addEventListener('change',function(){if(window.Braid)Braid.color(i.value.split(','))})});
var form=$('#touch'),msg=form.elements.e;
all('.ask').forEach(function(b){b.addEventListener('click',function(){
  if(window.Braid)Braid.pluck(+b.dataset.k,2.2);
  msg.value='I’d like to ask about '+b.dataset.s+'.';
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  setTimeout(function(){form.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});msg.focus({preventScroll:true})},calm?0:420)})});
form.addEventListener('submit',function(e){e.preventDefault();form.querySelector('.note').textContent='This is a design preview. Please contact Black Eminence Beauty Bar at (919) 395-0465.'});
var d=new Date().getDay();all('.hours [data-d]').forEach(function(r){if(+r.dataset.d===d)r.classList.add('now')});
})();
