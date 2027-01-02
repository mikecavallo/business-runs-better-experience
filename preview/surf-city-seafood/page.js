(function(){
"use strict";
var D=document,$=function(i){return D.getElementById(i)},calm=matchMedia("(prefers-reduced-motion:reduce)");
var all=function(s){return[].slice.call(D.querySelectorAll(s))};
/* lights come on as you reach them */
var cases=all(".case"),road=$("road"),stops=all(".stop"),queued=false;
function look(){
  queued=false;var H=innerHeight;
  cases.forEach(function(c){var r=c.firstElementChild.getBoundingClientRect();c.classList.toggle("on",r.top<H*.72&&r.bottom>H*.2)});
  var r=road.getBoundingClientRect(),s=stops[0].parentNode,wide=getComputedStyle(s).gridTemplateColumns.split(" ").length>1,p;
  if(wide){p=(H*.86-r.top)/(H*.62);var at=[.02,.29,.58];stops.forEach(function(x,i){x.classList.toggle("on",p>at[i])})}
  else{var q=s.getBoundingClientRect();p=(H*.72-q.top)/q.height;stops.forEach(function(x){x.classList.toggle("on",x.getBoundingClientRect().top<H*.66)})}
  road.style.setProperty("--p",Math.max(0,Math.min(1,p)).toFixed(4));
}
function ask(){if(!queued){queued=true;requestAnimationFrame(look)}}
addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask);addEventListener("load",ask);look();
/* the light follows the pointer over the painted case */
var op=$("opening");
/* without a mouse it travels down the case as you scroll */
if(!calm.matches)addEventListener("scroll",function(){if(matchMedia("(hover:hover)").matches&&innerWidth>innerHeight)return;var r=op.firstElementChild.getBoundingClientRect(),k=(innerHeight*.9-r.top)/(innerHeight*.9+r.height*.4);k=Math.max(0,Math.min(1,k));op.style.setProperty("--y",r.height*(.25+.55*k)+"px");op.style.setProperty("--x",(36+32*k)+"%")},{passive:true});
op.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;var r=op.getBoundingClientRect();op.style.setProperty("--x",(e.clientX-r.left)+"px");op.style.setProperty("--y",(e.clientY-r.top)+"px")});
/* chalk */
var bd=$("board"),cv=$("chalk"),cx=cv.getContext("2d"),wipe=$("wipe"),pen=null,lines=[];
function fit(){var d=Math.min(devicePixelRatio||1,2);cv.width=bd.clientWidth*d;cv.height=bd.clientHeight*d;cx.setTransform(d,0,0,d,0,0);lines.forEach(function(l){for(var i=1;i<l.length;i++)mark(l[i-1],l[i])})}
function mark(a,b){var n=Math.max(1,Math.hypot(b[0]-a[0],b[1]-a[1])/1.4);for(var i=0;i<n;i++){var t=i/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;for(var k=0;k<7;k++){cx.fillStyle="rgba(245,243,234,"+(.14+Math.random()*.5)+")";cx.fillRect(x+(Math.random()-.5)*8,y+(Math.random()-.5)*8,1.5,1.5)}}}
function spot(e){var r=bd.getBoundingClientRect();return[e.clientX-r.left-bd.clientLeft,e.clientY-r.top-bd.clientTop]}
bd.addEventListener("pointerdown",function(e){if(e.target===wipe||e.button)return;pen=[spot(e)];lines.push(pen);try{bd.setPointerCapture(e.pointerId)}catch(x){}});
bd.addEventListener("pointermove",function(e){if(!pen)return;var p=spot(e);mark(pen[pen.length-1],p);pen.push(p);if(wipe.hidden){wipe.hidden=false;$("chalkhint").textContent=""}});
["pointerup","pointercancel","lostpointercapture"].forEach(function(n){bd.addEventListener(n,function(){pen=null})});
wipe.addEventListener("click",function(){lines=[];cx.clearRect(0,0,cv.width,cv.height);wipe.hidden=true;$("chalkhint").textContent="The chalk works. Draw on the board."});
fit();var lw=bd.clientWidth,lh=bd.clientHeight;
if(window.ResizeObserver)new ResizeObserver(function(){if(bd.clientWidth!==lw||bd.clientHeight!==lh){lw=bd.clientWidth;lh=bd.clientHeight;fit()}}).observe(bd);
/* design preview: nothing is sent */
$("form").addEventListener("submit",function(e){e.preventDefault();$("said").textContent="This is a design preview. Please contact Surf City Seafood at (828) 378-3474."});
})();
