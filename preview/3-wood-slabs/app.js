(function(){
var $=function(i){return document.getElementById(i)},cv=$('cv'),stage=$('stage'),sl=$('sl'),kind='log',shape=0,cutV=55,legV=50,A=null,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var names={table:'table',bench:'bench',shelf:'shelf'},shapes=['a live edge','a straight edge','a round shape'],mine='';
var cutOf=function(v){return -.72+v/100*1.44};
function press(box,at,v){box.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute(at)===String(v)))})}
function show(k){kind=k;press($('mk'),'data-k',k);$('sh').classList.toggle('off',k==='log');$('hi').classList.toggle('off',k!=='log');
 if(k==='log'){$('sn').textContent='Where to cut';sl.value=cutV;A&&A.back();$('st').textContent='The log is open.';$('ask').textContent='Ask us about your slab'}
 else{$('sn').textContent=k==='shelf'?'Wall height':'Leg height';sl.value=legV;A&&A.make(k,shape);$('st').textContent='A '+k+' with '+shapes[shape]+'.';$('ask').textContent='Ask us about this '+k}}
$('mk').addEventListener('click',function(e){var b=e.target.closest('button');if(b)show(b.getAttribute('data-k'))});
$('sh').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;shape=+b.getAttribute('data-s');press($('sh'),'data-s',shape);show(kind)});
sl.addEventListener('input',function(){var v=+sl.value;if(kind==='log'){cutV=v;A&&A.cut(cutOf(v))}else{legV=v;A&&A.height(v/100)}});
$('ask').addEventListener('click',function(){var t=$('msg'),s=kind==='log'?'':'I would like to ask about a '+kind+' with '+shapes[shape]+'.';if(s&&(t.value===''||t.value===mine)){t.value=s;mine=s}});
$('mb').addEventListener('click',function(){var o=$('nav').classList.toggle('open');this.setAttribute('aria-expanded',o);this.textContent=o?'Close':'Menu'});
$('nav').addEventListener('click',function(e){if(e.target.closest('a')&&$('nav').classList.contains('open'))$('mb').click()});
$('fm').addEventListener('submit',function(e){e.preventDefault();$('say').textContent='This is a design preview. Please contact 3 Wood Slabs at (910) 305-2515.'});
function flat(){A=null;cv.classList.remove('on');kind='log';document.querySelector('.hero').classList.add('flat');$('ask').textContent='Ask us about your slab'}
var s=document.createElement('script');s.src='assets/log.js';s.onload=function(){try{
 var wide=function(){return getComputedStyle(stage).position==='absolute'};
 A=LOG.start(cv,{still:still,cut:cutOf(55),bg:'#041f14',shift:function(){return wide()?[.175,.02]:[0,0]},asp:function(w,h){return wide()?w*.66/h:w/h}});if(!A)return flat();window.__A=A;
 cv.classList.add('on');if(kind!=='log')A.make(kind,shape);else setTimeout(function(){A.open()},still?0:900);
 var d=null,y=0;cv.addEventListener('pointerdown',function(e){d=e.clientX;cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',function(e){if(d===null)return;y=Math.max(-.75,Math.min(.45,y-(e.clientX-d)/cv.clientWidth*1.8));d=e.clientX;A.look(y)});
 ['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){d=null})});
 cv.addEventListener('webglcontextlost',flat)}catch(e){flat()}};s.onerror=flat;document.body.appendChild(s)})();
