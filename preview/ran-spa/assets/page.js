(function(){
var $=function(s){return document.querySelector(s)},toast=$('.toast'),t;
function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(t);t=setTimeout(function(){toast.classList.remove('on')},2600)}
var menu=$('.menu'),nav=$('.nav');
function shut(){menu.setAttribute('aria-expanded','false');nav.classList.remove('on')}
menu.addEventListener('click',function(){var o=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',o);nav.classList.toggle('on',o)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('on')){shut();menu.focus()}});
document.addEventListener('click',function(e){var x=e.target.closest('[data-x]');if(x){e.preventDefault();say('This page isn’t part of the concept.')}if(!e.target.closest('.nav,.menu')||x)shut()});
$('#msg').addEventListener('submit',function(e){e.preventDefault();$('.note').textContent='This is a design preview. Please contact Ran Spa at 919-985-3357.'});
})();
