(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var scene=$('#scene'),frame=$('#frame'),film=$('#film'),openStill=$('#openStill'),knife=$('#knife'),hint=$('#hint'),line=$('#cutline'),again=$('#again');
var calm=matchMedia('(prefers-reduced-motion:reduce)'),narrow=matchMedia('(max-width:760px)');
// where the tree stands inside each picture (fractions), worked out from the 3D camera
var V={wide:{r:1600/960,x:.685,y:function(z){return .5-(z-1.33)/2.88},ax:.62},tall:{r:.5,x:.5,y:function(z){return .5-(z-2.05)/5.2},ax:.5}};
var H=2.35,DUR=3,kind,box,filmOK=false,cutT=0,drag=null,playing=false;
var tcut=function(z){return .10+1.25*Math.pow(Math.max(0,Math.min(1,z/H)),.95)};
var zcut=function(t){return H*Math.pow(Math.max(0,Math.min(1,(t-.10)/1.25)),1/.95)};
function load(){
  var k=narrow.matches?'tall':'wide';if(k===kind)return;kind=k;filmOK=false;
  film.src='assets/open-'+k+'.mp4';film.load();openStill.src='assets/open-'+k+'.webp';reset();
}
function lay(){
  var W=frame.clientWidth,S=frame.clientHeight,v=V[kind],w=Math.max(W,S*v.r),h=w/v.r,x=(W-w)*v.ax,y=S-h;
  box={x:x,y:y,w:w,h:h};
  frame.style.setProperty('--fx',x+'px');frame.style.setProperty('--fy',y+'px');frame.style.setProperty('--fww',w+'px');frame.style.setProperty('--fhh',h+'px');
  place();
}
var X=function(){return box.x+box.w*V[kind].x},Y=function(z){return box.y+box.h*V[kind].y(z)};
function place(){
  var z=Math.max(.24,zcut(cutT)),top=Y(2.18),y=Math.max(top,Y(z));
  knife.style.left=line.style.left=X()+'px';knife.style.top=y+'px';
  line.style.top=top+'px';line.style.height=Math.max(0,y-top-34)+'px';
  hint.style.left=(X()-hint.offsetWidth-44)+'px';hint.style.top=(y-hint.offsetHeight/2)+'px';
}
function state(s){scene.dataset.state=s;again.hidden=s!=='open'}
function reset(){playing=false;knife.style.opacity='';cutT=0;film.pause();try{film.currentTime=0}catch(e){}openStill.classList.remove('on');state('closed');if(box)place()}
function finish(){playing=false;state('open');openStill.classList.add('on')}
function play(){
  if(playing||scene.dataset.state==='open')return;
  if(calm.matches||!filmOK||film.error){finish();return}
  playing=true;state('cutting');
  var p=film.play();if(p&&p.catch)p.catch(finish);
  (function tick(){if(!playing)return;cutT=Math.max(cutT,film.currentTime);place();if(film.currentTime>.7)knife.style.opacity=0;requestAnimationFrame(tick)})();
}
function seek(){if(drag&&!film.seeking&&Math.abs(film.currentTime-cutT)>.016)film.currentTime=cutT}
film.addEventListener('loadeddata',function(){filmOK=true});
film.addEventListener('seeked',seek);film.addEventListener('ended',finish);
knife.addEventListener('pointerdown',function(e){if(playing)return;drag={y:e.clientY,y0:e.clientY,moved:false};knife.setPointerCapture(e.pointerId)});
knife.addEventListener('pointermove',function(e){
  if(!drag)return;if(Math.abs(e.clientY-drag.y0)>5)drag.moved=true;if(!drag.moved||calm.matches||!filmOK)return;
  var r=frame.getBoundingClientRect(),z=(V[kind].y(0)-(e.clientY-r.top-box.y)/box.h)*(kind==='wide'?2.88:5.2);
  var t=tcut(z);if(t>cutT){cutT=Math.min(t,1.35);state('cutting');seek();place();if(cutT>.9){drag=null;play()}}
});
function up(){if(!drag)return;drag=null;play()}
knife.addEventListener('pointerup',up);knife.addEventListener('pointercancel',up);
knife.addEventListener('click',function(e){if(e.detail===0||!playing)play()});
frame.addEventListener('click',function(e){if(scene.dataset.state!=='closed'||knife.contains(e.target))return;var r=frame.getBoundingClientRect();if(Math.abs(e.clientX-r.left-X())<box.h*.12)play()});
again.addEventListener('click',function(){knife.style.opacity='';reset();knife.focus({preventScroll:true})});
// menus
var burger=$('.burger'),nav=$('#nav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('on');burger.setAttribute('aria-expanded',o)});
document.querySelectorAll('.sub').forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';document.querySelectorAll('.sub').forEach(function(x){x.setAttribute('aria-expanded',false)});b.setAttribute('aria-expanded',!o)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){nav.classList.remove('on');burger.setAttribute('aria-expanded',false);document.querySelectorAll('.sub').forEach(function(x){x.setAttribute('aria-expanded',false)})}});
document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;if(a.hasAttribute('data-stay')){e.preventDefault();return}if(nav.contains(a)){nav.classList.remove('on');burger.setAttribute('aria-expanded',false)}});
// five heights, to scale
(function(){
  var pick=document.querySelector('.pick');if(!pick)return;
  var bs=[].slice.call(pick.children),A=$('#layA'),B=$('#layB'),pan=$('#pan'),marks=$('#marks'),say=[].slice.call($('#say').children);
  var ft=[2,4,6,8,12],cx=[.0916,.1985,.3487,.5422,.8006],cur=4,src=function(i){return 'assets/size-'+ft[i]+'.webp'},seen=false,n=0;
  ft.forEach(function(f){var i=document.createElement('i');i.innerHTML='<b>'+f+' ft</b>';i.style.top=(50-(f*.3048-1.824)/4.6875*100)+'%';marks.appendChild(i)});
  marks.insertAdjacentHTML('beforeend','<em style="top:'+(50-(6*.3048-1.824)/4.6875*100-3.2)+'%">6 ft pole</em>');
  function pos(){if(!narrow.matches){pan.style.removeProperty('--px');return}var w=pan.clientWidth,v=pan.parentNode.clientWidth;pan.style.setProperty('--px',-Math.max(0,Math.min(w-v,w*cx[cur]-v*.5))+'px')}
  function paint(){bs.forEach(function(b,i){b.setAttribute('aria-checked',i===cur);b.tabIndex=i===cur?0:-1;marks.children[i].classList.toggle('on',i===cur);say[i].hidden=i!==cur});$('#ask').textContent='Ask about '+ft[cur]+' ft trees';pos()}
  function go(i,f){
    if(i===cur)return;cur=i;paint();if(f)bs[i].focus();var me=++n;
    if(B.classList.contains('go')&&B.getAttribute('src'))A.src=B.src;
    B.classList.remove('go');B.src=src(i);
    (B.decode?B.decode():Promise.resolve()).catch(function(){}).then(function(){if(me!==n)return;void B.offsetWidth;B.classList.add('go')});
  }
  bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});
  pick.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();go((cur+d+5)%5,true)});
  pan.addEventListener('click',function(e){var r=pan.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,b=0;cx.forEach(function(c,i){if(Math.abs(c-x)<Math.abs(cx[b]-x))b=i});go(b)});
  function warm(){if(seen)return;seen=true;[0,1,2,3].forEach(function(i){new Image().src=src(i)})}
  if('IntersectionObserver' in window)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){warm();o.disconnect()}},{rootMargin:'200px'}).observe(pan);else warm();
  addEventListener('resize',pos);paint();
  $('#ask').addEventListener('click',function(){document.querySelectorAll('.chips input')[cur].checked=true});
  var form=$('#form');form.addEventListener('submit',function(e){e.preventDefault();$('#note').textContent='This is a design preview. Please contact Sturgill Tree Farms at 336.246.4343.'});
})();
load();lay();
addEventListener('resize',function(){load();lay()});narrow.addEventListener('change',function(){load();lay()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);
})();
