(function(){
var G=/*GEO*/{"w":{"n":42,"box":[727,86,1645,1066],"tb":[834,582,1615,1051],"size":[1800,1125]},"n":{"n":42,"box":[76,611,868,1458],"tb":[170,1029,847,1443],"size":[900,1600]}}/*END*/,$=function(i){return document.getElementById(i)},sc=$('scene'),cv=$('cv'),cx=cv.getContext('2d'),base=$('base'),R=$('lift'),pick=$('pick'),B=[].slice.call(pick.children),live=$('live');
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mq=matchMedia('(max-width:899px)'),k,g,F=[],P=[],p=0,to=0,sel=-1,glow=0,raf=0,T={s:1,x:0,y:0},ready=false,used=false,gen=0;
function ok(i){return i&&i.complete&&i.naturalWidth}
function load(src,cb){var i=new Image();i.decoding='async';i.onload=i.onerror=function(){cb&&cb(i)};i.src='assets/'+src+'.webp';return i}
function fetchAll(){k=mq.matches?'n':'w';g=G[k];F=[];P=[];ready=false;var me=++gen,left=g.n;
  // coarse frames first, so the road can already move on a slow line
  var order=[g.n];[8,4,2,1].forEach(function(st){for(var i=st;i<g.n;i+=st)if(order.indexOf(i)<0)order.push(i)});
  var q=order.slice();function next(){if(me!=gen||!q.length)return;var i=q.shift();F[i]=load(k+i,function(){left--;draw();if(left==g.n-12||!left)start(me);next()})}
  for(var c=0;c<5;c++)next();for(var j=0;j<8;j++)(function(j){P[j]=load(k+'p'+j,draw)})(j)}
function start(me){if(me!=gen||ready)return;ready=true;if(!used&&to==0){if(calm){p=to=1;paint()}else setTimeout(function(){if(!used)go(1)},350)}}
function fit(){var w=sc.clientWidth,h=sc.clientHeight,d=Math.min(devicePixelRatio||1,2);cv.width=w*d;cv.height=h*d;var W=k=='n'?900:2700,H=k=='n'?1580:1125,s=Math.max(w/W,h/H),x,y;
  if(k=='n'){x=(w-W*s)/2;y=(h-H*s)/2}else{var over=W*s-w;x=-over*.62;y=(h-H*s)*.55}
  T={s:s,x:x,y:y,d:d,ox:k=='n'?0:700};base.style.width=W*s+'px';base.style.height=H*s+'px';base.style.transform='translate('+x+'px,'+y+'px)';draw()}
function near(i){for(var o=0;o<=g.n;o++){if(i-o>0&&ok(F[i-o]))return F[i-o];if(i+o<=g.n&&ok(F[i+o]))return F[i+o]}}
function draw(){if(!g||!T.d)return;cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);var i=Math.round(p*g.n);if(!i)return;cx.setTransform(T.s*T.d,0,0,T.s*T.d,(T.x+T.ox*T.s)*T.d,T.y*T.d);cx.imageSmoothingQuality='high';
  var b=g.box,f=near(i);if(f)cx.drawImage(f,b[0],b[1],b[2]-b[0],b[3]-b[1]);
  if(sel>=0&&i==g.n&&glow>0&&ok(P[sel])){b=g.tb;cx.globalAlpha=glow;cx.drawImage(P[sel],b[0],b[1],b[2]-b[0],b[3]-b[1]);cx.globalAlpha=1}}
function paint(){R.value=Math.round(p*100);R.setAttribute('aria-valuetext',p<.02?'Road closed':p>.98?'Road fully up':Math.round(p*100)+'% up');draw()}
function step(){raf=0;var d=to-p,more=false;if(Math.abs(d)>.002){p+=calm?d:Math.sign(d)*Math.min(Math.abs(d),.0045+Math.abs(d)*.045);more=true}else p=to;
  if(sel>=0&&p>.985){if(glow<1){glow=Math.min(1,glow+(calm?1:.09));more=true}}paint();if(more)raf=requestAnimationFrame(step)}
function go(v){to=Math.max(0,Math.min(1,v));if(!raf)raf=requestAnimationFrame(step)}
function choose(i){sel=i;glow=0;B.forEach(function(b,j){b.setAttribute('aria-pressed',j==i)});live.textContent=i<0?'':B[i].textContent+' lit up under the road.'}
function set(v){used=true;if(v<.98&&sel>=0)choose(-1);p=to=v;paint()}
R.addEventListener('input',function(){set(R.value/100)});
B.forEach(function(b,i){b.addEventListener('click',function(){used=true;if(sel==i)choose(-1);else{choose(i);to=1}go(to)})});
// mouse: drag up or down; finger: tap to open or close (the slider does the rest, so the page still scrolls)
[].forEach.call(document.querySelectorAll('[data-see]'),function(b){b.addEventListener('click',function(){used=true;choose(+b.dataset.see);go(1);scrollTo({top:0,behavior:calm?'auto':'smooth'});B[+b.dataset.see].focus({preventScroll:true})})});
var dn=null;sc.addEventListener('pointerdown',function(e){if(e.target.closest('a,button'))return;dn={x:e.clientX,y:e.clientY,p:p,m:e.pointerType=='mouse'};if(dn.m)sc.setPointerCapture(e.pointerId)});
sc.addEventListener('pointermove',function(e){if(!dn)return;var dy=e.clientY-dn.y;if(!dn.mv&&Math.abs(e.clientX-dn.x)+Math.abs(dy)<5)return;dn.mv=true;if(!dn.m)return;sc.classList.add('drag');set(Math.max(0,Math.min(1,dn.p-dy/(sc.clientHeight*.5))))});
function end(){dn=null;sc.classList.remove('drag')}sc.addEventListener('pointerup',function(){if(dn&&!dn.mv){used=true;var open=to<.5;if(!open)choose(-1);go(open?1:0)}end()});sc.addEventListener('pointercancel',end);
new ResizeObserver(fit).observe(sc);var up1=false;mq.addEventListener('change',function(){if(up1)fetchAll();fit()});k=mq.matches?'n':'w';g=G[k];
function begin(){if(!up1){up1=true;fetchAll();fit()}}if(document.readyState=='complete')begin();else addEventListener('load',begin);fit();
var mb=$('mb'),mu=$('menu');function shut(){mu.classList.remove('open');mb.setAttribute('aria-expanded',false)}mb.addEventListener('click',function(){mb.setAttribute('aria-expanded',mu.classList.toggle('open'))});mu.addEventListener('click',function(e){if(e.target.closest('a'))shut()});document.addEventListener('keydown',function(e){if(e.key=='Escape')shut()});
$('form').addEventListener('submit',function(e){e.preventDefault();$('note').textContent='This is a design preview. Please contact T. Lanier, Inc. at (910) 455-7080.'});
})();
