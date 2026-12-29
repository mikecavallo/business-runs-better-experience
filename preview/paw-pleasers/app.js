(function(){
'use strict';
var $=function(s){return document.querySelector(s)},B=document.body,stage=$('#stage'),pet=$('#pet'),say=$('#say');
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var LAST=5,beat=0,busy=false,stroke=0,want=0;
// clip that carries the evening from beat n to n+1, and what the pair do while they wait there
var MOVE=['m1','m2','m3','m4',null],REST=['r0','r1','r2','r3','r4',null];
var SAID=['The dog leans in. The cat looks away.','The dog circles and lies down.','The dog is asleep. The cat has climbed onto its back.','The cat settles down on top of the dog.','Lights out. Both are asleep.'];
// Where the dog is in the picture at each beat, as fractions: x0,y0,x1,y1
var DOG=[[.05,.04,.68,1],[.05,.04,.68,1],[.05,.2,.72,1],[.04,.5,.86,1],[.04,.4,.86,1],[0,0,1,1]];
var ext=(function(){var v=document.createElement('video');return v.canPlayType('video/webm; codecs="vp9"')?'webm':'mp4'})();
var V={},cur=null;
function clip(n){
  if(V[n])return V[n];
  var v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.preload='auto';v.tabIndex=-1;v.src='assets/'+n+'.'+ext;v.loop=n[0]==='r';
  stage.insertBefore(v,$('#night'));V[n]=v;return v;
}
function ready(v,f){if(v.readyState>=3)return f();var d=0,g=function(){if(!d){d=1;f()}};v.addEventListener('canplay',g,{once:true});v.addEventListener('error',g,{once:true});v.load()}
function show(v,then){
  ready(v,function(){
    var on=cur===v&&!v.paused&&!v.ended;if(!on)try{v.currentTime=0}catch(e){}
    var p=v.play(),go=function(){
      // keep the old picture until the new one has really drawn
      var swap=function(){if(cur&&cur!==v){cur.classList.remove('on');cur.pause()}v.classList.add('on');stage.classList.add('live');cur=v;then&&then()};
      if(v.requestVideoFrameCallback){var n=0,t=setTimeout(function(){n=1;swap()},260);v.requestVideoFrameCallback(function(){if(!n){clearTimeout(t);swap()}})}else setTimeout(swap,60);
    };
    p&&p.then?p.then(go,function(){then&&then(true)}):go();
  });
}
function near(){stage.classList.toggle('near',beat>=3)}
function rest(){near();var n=REST[beat];if(n&&!calm)show(clip(n));busy=false;if(want>0){want--;next()}}
function mark(){B.dataset.b=beat;pet.textContent=beat===LAST?'Good morning':'Pet the dog';stage.classList.toggle('done',beat===LAST);document.dispatchEvent(new Event('beat'))}
function next(){
  if(busy){want=Math.min(1,want+1);return}
  if(beat===LAST)return morning();
  hush();busy=true;stroke=0;var n=MOVE[beat],b=beat+1;say.textContent=SAID[beat];
  if(calm){beat=b;mark();still();near();busy=false;if(b===LAST)lids();return}
  if(!n){beat=b;mark();lids();setTimeout(function(){busy=false},900);return}
  var v=clip(n);MOVE[b]&&clip(MOVE[b]);REST[b]&&clip(REST[b]);
  show(v,function(failed){
    if(failed){beat=b;mark();return rest()}
    var left=(v.duration||3)-v.currentTime;setTimeout(function(){beat=b;mark()},Math.max(0,left*450));
    var over=false,end=function(){if(over)return;over=true;beat=b;mark();rest()};
    v.onended=end;setTimeout(end,(left+1.5)*1000);
  });
}
function morning(){busy=true;stage.classList.remove('near');want=0;stroke=0;beat=0;mark();awake(false);say.textContent='Morning. The dog is up, and so is the cat.';if(calm){still();busy=false}else show(clip(REST[0]),function(){busy=false})}
function still(){var i=$('#still');stage.classList.remove('live');i.src='assets/'+['day','lean','lie','climb','settle','settle'][beat]+'.webp'}
// The cat has the last word: eyes open, a long look, then shut. Touch the dark and it checks on you.
var eyes=$('#eyes'),t1;
function awake(on){clearTimeout(t1);eyes.classList.toggle('open',on)}
function lids(){awake(true);t1=setTimeout(function(){awake(false)},calm?4000:3600)}
// One nudge: if nobody has touched the dog after a moment, a hand strokes it and it leans in, then waits.
var hand=$('#hand'),t2,nudged=calm;
function hush(){nudged=true;clearTimeout(t2);hand.classList.remove('go')}
function nudge(){
  if(nudged||beat||busy||scrollY>innerHeight/2)return;nudged=true;hand.classList.add('go');
  var v=clip('m1');show(v,function(f){if(f)return;v.onended=function(){if(!beat&&!busy)show(clip('r0'))}});
}
// Stroking: distance over the dog counts, by mouse or finger.
var px=null,py=null,NEED=[170,300,300,300,340];
function over(e){var r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,d=DOG[beat];return x>d[0]&&x<d[2]&&y>d[1]&&y<d[3]}
stage.addEventListener('pointermove',function(e){
  var o=over(e);stage.classList.toggle('hand',o&&beat<LAST);
  if(beat===LAST){if(!busy&&!eyes.classList.contains('open')&&px!==null&&Math.abs(e.clientX-px)>2)lids();px=e.clientX;py=e.clientY;return}
  if(px!==null&&o&&!busy){stroke+=Math.min(60,Math.hypot(e.clientX-px,e.clientY-py));if(stroke>NEED[beat])next()}
  px=e.clientX;py=e.clientY;
});
stage.addEventListener('pointerdown',function(e){px=e.clientX;py=e.clientY;stage.classList.add('down');if(beat===LAST&&!busy)lids()});
addEventListener('pointerup',function(){stage.classList.remove('down')});
stage.addEventListener('pointerleave',function(){px=py=null});stage.addEventListener('pointercancel',function(){px=py=null});
pet.addEventListener('click',next);
if(!calm)addEventListener('load',function(){show(clip('r0'));setTimeout(function(){clip('m1');clip('r1')},400);t2=setTimeout(nudge,2600)});
// The last picture is the same evening, a little further on: awake together, asleep together, or in the dark.
var end=$('#end'),pic=$('#endpic'),lid2=$('.lids'),E={},on2=null,seen=false,t4;
function part(){return beat===LAST?null:beat<3?['lie','r2','e1']:['settle','r4','e2']}
function run2(n,once){
  var v=E[n];if(!v){v=E[n]=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.tabIndex=-1;v.setAttribute('aria-hidden','true');v.loop=!once;v.src='assets/'+n+'.'+ext;end.insertBefore(v,end.querySelector('.night'));if(once)v.onended=tend}
  if(on2===v&&!v.ended&&!v.paused)return;
  ready(v,function(){
    if(!seen||!part()||part().indexOf(n)<0)return;if(once||on2!==v)try{v.currentTime=0}catch(e){}
    var p=v.play(),sw=function(){if(on2&&on2!==v){on2.classList.remove('on');on2.pause()}v.classList.add('on');end.classList.add('live');on2=v};
    p&&p.then&&p.then(function(){v.requestVideoFrameCallback?v.requestVideoFrameCallback(sw):setTimeout(sw,60)},function(){});
  });
}
function tend(){var p=part();if(p&&!calm&&seen)run2(p[1])}
function dusk(){var p=part();if(!p)return;var f='assets/'+p[0]+'.webp';if(pic.getAttribute('src')!==f){end.classList.remove('live');if(on2){on2.classList.remove('on');on2.pause();on2=null}pic.src=f}tend()}
document.addEventListener('beat',dusk);
end.addEventListener('click',function(){
  var p=part();if(p){if(!calm)run2(p[2],true);return}
  lid2.classList.add('open');clearTimeout(t4);t4=setTimeout(function(){lid2.classList.remove('open')},3600);
});
if('IntersectionObserver' in window){
  new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen)tend();else if(on2)on2.pause()},{rootMargin:'120px'}).observe(end);
  // the first screen rests while nobody can see it
  new IntersectionObserver(function(e){if(!cur||!cur.loop||calm)return;if(e[0].isIntersecting){var p=cur.play();p&&p.catch&&p.catch(function(){})}else cur.pause()}).observe(stage);
}
// Book your stay and Connect lead to the form, ready to type.
document.addEventListener('click',function(e){var a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();$('#fn').focus({preventScroll:true});(innerWidth>860?$('#contact'):$('#form')).scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})});
// Links to pages this preview does not have stay put.
document.addEventListener('click',function(e){var a=e.target.closest('[data-x]');if(a)e.preventDefault()});
var mb=$('#mb'),menu=$('#menu');
mb.addEventListener('click',function(){var o=menu.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
menu.addEventListener('click',function(e){if(e.target.closest('a')){menu.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){menu.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus()}});
$('#form').addEventListener('submit',function(e){e.preventDefault();$('#note').textContent='This is a design preview. Please contact Paw Pleasers Pet Resort at 828-692-5277.'});
window.__paw={next:next,get state(){return{beat:beat,busy:busy,stroke:stroke,live:stage.classList.contains('live'),eyes:eyes.classList.contains('open'),end:on2?on2.src.split('/').pop():null,endlive:end.classList.contains('live'),lids:lid2.classList.contains('open')}}};
})();
