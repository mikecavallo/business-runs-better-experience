(function(){
var $=function(i){return document.getElementById(i)},hero=document.querySelector('.hero'),st=$('stage'),v=$('vid'),sc=$('scrub'),ch=[].slice.call($('chips').children);
var FPS=24,K=[0,34,60,88,114,155],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var J=[['Brush clearing','Trimmed to safe clearance.'],['Dirt and ant bed removal','Dug out before it corrodes the unit.'],['Equipment leveling','Keeps the oil level, so it cools right.'],['Patching','Metal patch, pop riveted.'],['Painting','Primed, painted and relabeled.']];
var pos=0,goal=null,ok=false,want=null,last=-1;
function f2p(f){for(var i=0;i<4;i++)if(f<K[i+1])break;return i+(f-K[i])/(K[i+1]-K[i])}
function p2f(p){var i=Math.min(4,Math.floor(p));return K[i]+(p-i)*(K[i+1]-K[i])}
function show(p){pos=Math.max(0,Math.min(5,p));var i=Math.min(4,Math.floor(pos)),f=p2f(pos);if(pos-i<.03&&i>0&&pos<5)i--;sc.value=pos;sc.style.setProperty('--p',pos*20+'%');
 if(i!==last){last=i;$('jn').textContent=J[i][0];$('jt').textContent=J[i][1]}
 sc.setAttribute('aria-valuetext',pos>=5?'Finished':J[i][0]);
 ch.forEach(function(b,n){b.classList.toggle('done',pos>=n+1);if(n===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 var t=Math.max(0,Math.min(1,(f-69)/14));t=t*t*(3-2*t);$('vial').style.setProperty('--b',-34*(1-t)+'px');hero.classList.toggle('end',pos>=5||(!ok&&pos>2.5))}
function seek(p){show(p);if(!ok)return;want=Math.min(p2f(pos)/FPS,v.duration-.02);if(!v.seeking)go()}
function go(){if(want==null)return;var w=want;want=null;if(Math.abs(v.currentTime-w)>.004)v.currentTime=w}
v.addEventListener('seeked',function(){hero.classList.add('on');go()});
function stop(){goal=null;if(!v.paused)v.pause()}
function tick(){if(goal==null)return;var p=f2p(Math.min(155,v.currentTime*FPS));if(p>=goal-.02||v.ended){var g=goal;stop();seek(g);return}show(p);requestAnimationFrame(tick)}
function run(a,b){stop();if(calm||!ok){seek(b);return}want=null;show(a);v.currentTime=p2f(a)/FPS;goal=b;var q=v.play();if(q&&q.catch)q.catch(function(){if(goal!=null){stop();seek(b)}});hero.classList.add('on');requestAnimationFrame(tick)}
sc.addEventListener('input',function(){stop();seek(+sc.value)});
ch.forEach(function(b,n){b.addEventListener('click',function(){run(n,n+1)})});
$('again').addEventListener('click',function(){stop();seek(0)});
var d=null;
st.addEventListener('pointerdown',function(e){if(e.button)return;d={x:e.clientX,y:e.clientY,p:pos,id:e.pointerId}});
st.addEventListener('pointermove',function(e){if(!d||e.pointerId!==d.id)return;var dx=e.clientX-d.x;if(!d.on){if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(e.clientY-d.y))return;d.on=1;stop();d.p=pos;d.x=e.clientX;dx=0;try{st.setPointerCapture(e.pointerId)}catch(_){}}seek(d.p+dx/Math.min(700,st.clientWidth)*5)});
['pointerup','pointercancel'].forEach(function(n){st.addEventListener(n,function(){d=null})});
show(0);var touched=false;['pointerdown','keydown'].forEach(function(n){hero.addEventListener(n,function(){touched=true},{once:true})});
function ready(){if(ok||!v.duration)return;ok=true;if(calm){seek(5);return}if(touched){seek(pos);return}setTimeout(function(){if(!touched)run(0,5)},700)}
if(v.readyState>=3)ready();v.addEventListener('canplay',ready);if(calm)show(5);
$('mb').addEventListener('click',function(){m(!$('menu').classList.contains('open'))});
function m(o){$('menu').classList.toggle('open',o);$('mb').setAttribute('aria-expanded',o);$('mb').textContent=o?'Close':'Menu'}
$('menu').addEventListener('click',function(e){if(e.target.closest('a'))m(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape')m(false)});
$('form').addEventListener('submit',function(e){e.preventDefault();$('note').textContent='This is a design preview. Please contact Transformer Maintenance & Service at 1-800-334-3452.'});
window.__s=function(){return{pos:pos,ok:ok,playing:!v.paused,ct:v.currentTime,goal:goal}};
})();
