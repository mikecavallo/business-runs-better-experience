(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion:reduce)');

/* menu */
var nav=$('#nav'),burger=$('.burger');
function shut(x){$$('.has.open',nav).forEach(function(l){if(l!==x){l.classList.remove('open');$('button',l).setAttribute('aria-expanded','false')}})}
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'Close':'Menu'});
$$('.has',nav).forEach(function(l){var b=$('button',l),hov=matchMedia('(hover:hover) and (min-width:1381px)');
  function set(o){if(o)shut(l);l.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
  b.addEventListener('click',function(e){if(hov.matches&&e.detail)return set(true);set(!l.classList.contains('open'))});
  l.addEventListener('mouseenter',function(){if(hov.matches)set(true)});l.addEventListener('mouseleave',function(){if(hov.matches)set(false)});
  l.addEventListener('focusout',function(e){if(hov.matches&&!l.contains(e.relatedTarget))set(false)})});
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var o=$('.has.open',nav);shut();if(o)$('button',o).focus();else if(nav.classList.contains('open')){burger.click();burger.focus()}});
document.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.hasAttribute('data-page'))e.preventDefault();
  if(a&&nav.contains(a)){shut();if(nav.classList.contains('open'))burger.click()}
  else if(!e.target.closest('.top')){shut();if(nav.classList.contains('open'))burger.click()}});

/* the deck: sharp stills with small moving layers of sky, surf and sea oats */
var stage=$('#stage'),cv=$('#deck'),cx=cv.getContext('2d'),gv=$('#gold'),gx=gv.getContext('2d'),eve=$('#eve'),evi=$('#evi'),tip=$('#tip'),ask=$('#ask'),steps=$$('#steps li'),find=$('#find'),pips=$$('#count i');
var small=matchMedia('(max-width:760px)'),D,V,sheet=[],state,day,gold,isGold=false,seen=true,hover=null,press=null,raf=0,token=0,busy=0,bits=[],t0=0,goldT=0;
var ORD=['first','second','third','last'],ASK='Four boards in this deck are rotten. Press to find them.',LAY=['sky','plate','oat0','oat1','oat2','front'];
function img(n,ok){var i=new Image();i.onload=function(){(i.decode?i.decode():Promise.resolve()).then(function(){ok(i);kick()},function(){ok(i);kick()})};i.src='assets/'+V+'-'+n+'.webp'}
function set(n){var o={n:0,t:0},t=token;LAY.forEach(function(k){img(n+'-'+k,function(m){if(t!==token)return;o[k]=m;if(++o.n===6)o.t=performance.now()})});return o}
function setup(){V=small.matches?'phone':'desk';D=DECK[V];[cv,gv].forEach(function(c){c.width=D.w;c.height=D.h});token++;sheet=[];day=gold=null;reset();var t=token;
  D.soft.forEach(function(s,i){img('board'+i,function(m){if(t===token)sheet[i]=m})});
  if(!calm.matches)setTimeout(function(){if(t===token)day=set('deck')},250)}
function dusk(){if(gold)return;evi.src='assets/'+V+'-gold.webp';gold=calm.matches?{n:0}:set('gold')}
function reset(){state=[0,1,2,3].map(function(){return {f:-1,p:-1,a:1,step:0}});bits=[];isGold=false;stage.classList.remove('gold');pips.forEach(function(p){p.className=''});mark(0);find.textContent='Find one for me';kick()}
function mark(n,all){steps.forEach(function(l,i){l.className=all||i<n-1?'on':i===n-1?'now':''})}
function frame(i,n,a){var s=D.soft[i],b=s.box;if(n<0||a<=0||!sheet[i])return;cx.globalAlpha=a;cx.drawImage(sheet[i],(n%6)*s.fw,(n/6|0)*s.fh,s.fw,s.fh,b[0],b[1],b[2],b[3]);cx.globalAlpha=1}
function live(c,o,t){if(!o||o.n<6)return;var s=(t-o.t)/1000,ease=Math.min(1,s/3),W=D.w,hz=D.hz,ph=D.y1-hz,sh=D.shore-hz,pk=o.plate.height/ph,big=V==='desk'?1:.62;
  c.globalAlpha=Math.min(1,s/.8);
  c.drawImage(o.sky,-W*.1+W*.095*Math.sin(s/34),0,W*1.2,hz);
  c.drawImage(o.plate,0,hz,W,ph);
  for(var y=0,rh=2;y<sh+8;y+=rh){var d=y/sh,k=ease*Math.min(1,y/8)*(d>1?Math.max(0,1-(y-sh)/8):1),dx=(Math.sin(s*.9+y*.11)*(1+d*5)+Math.sin(s*.53-y*.05)*(1+d*6))*k*big,dy=(Math.sin(s*.62+d*2.2)*7*d+Math.sin(s*1.25+y*.2)*.9)*k*big;
    c.drawImage(o.plate,0,Math.max(0,y+dy)*pk,o.plate.width,rh*pk,dx-10*k,hz+y,W+20*k,rh+.6)}
  for(var j=0;j<3;j++){var g=.5+.5*Math.sin(s*.31+j),q=ease*(.05*g*Math.sin(s*1.15+j*2.1)+.022*Math.sin(s*2.3+j*1.3)+.03*g),by=hz+ph*.82;c.save();c.transform(1,0,-q,1,q*by,0);c.drawImage(o['oat'+j],0,hz,W,ph);c.restore()}
  c.drawImage(o.front,0,hz,W,ph);c.globalAlpha=1}
function glow(h,a,col){cx.save();cx.beginPath();h.poly.forEach(function(q,i){cx[i?'lineTo':'moveTo'](q[0]*D.w,q[1]*D.h)});cx.closePath();cx.clip();var r=D.w*(V==='desk'?.13:.26),g=cx.createRadialGradient(h.x,h.y,0,h.x,h.y,r);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(.35,'rgba('+col+','+a*.7+')');g.addColorStop(1,'rgba('+col+',0)');cx.fillStyle=g;cx.fillRect(h.x-r,h.y-r,2*r,2*r);cx.restore()}
function puff(i,kind){if(calm.matches)return;var q=D.soft[i].pt,x=q[0]*D.w,y=q[1]*D.h,u=V==='desk'?1:.62,p=D.soft[i].poly,n,k,z;u*=.55+q[1]*.8;
  if(kind==='break')for(n=0;n<34;n++)bits.push({x:x+(Math.random()-.5)*46*u,y:y+(Math.random()-.5)*34*u,vx:(Math.random()-.5)*190*u,vy:-(60+Math.random()*260)*u,g:780*u,r:(1.5+Math.random()*4.5)*u,c:['#2c1a10','#5b3820','#8a6238','#3a2516'][n%4],a:Math.random()*6,w:(Math.random()-.5)*16,l:.55+Math.random()*.45,t:0,f:y+30*u*Math.random()});
  for(n=0;n<(kind==='break'?10:26);n++){k=Math.random();z=n%2;var e=kind==='break'?[x+(k-.5)*50*u,y]:[(p[z?1:0][0]*(1-k)+p[z?2:3][0]*k)*D.w,(p[z?1:0][1]*(1-k)+p[z?2:3][1]*k)*D.h];bits.push({dust:1,x:e[0],y:e[1],vx:(z?1:-1)*(20+Math.random()*60)*u,vy:-(8+Math.random()*26)*u,g:0,r:(10+Math.random()*16)*u,l:.6+Math.random()*.6,t:0})}}
var pt=0;function dust(t){var dt=Math.min(.05,(t-pt)/1000);pt=t;bits=bits.filter(function(b){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=b.g*dt;if(b.dust){b.vx*=.94;b.r+=26*dt}else if(b.y>b.f&&b.vy>0){b.y=b.f;b.vy=0;b.vx=0;b.w=0;b.g=0}
    var k=1-b.t/b.l;if(k<=0)return false;if(b.dust){var g=cx.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r);g.addColorStop(0,'rgba(222,208,186,'+.34*k+')');g.addColorStop(1,'rgba(222,208,186,0)');cx.fillStyle=g;cx.fillRect(b.x-b.r,b.y-b.r,2*b.r,2*b.r)}
    else{cx.save();cx.globalAlpha=Math.min(1,k*3);cx.translate(b.x,b.y);cx.rotate(b.a+=b.w*dt);cx.fillStyle=b.c;cx.fillRect(-b.r,-b.r*.35,b.r*2,b.r*.7);cx.restore()}return true})}
function draw(t){var full=isGold&&t-goldT>3200;
  if(!full){cx.clearRect(0,0,D.w,D.h);live(cx,day,t);state.forEach(function(s,i){frame(i,s.p,1);frame(i,s.f,s.a)});if(hover)glow(hover,.3,'255,250,235');if(press)glow(press,.5,'8,30,32');dust(t)}
  if(isGold)live(gx,gold,t);
  if(seen&&!calm.matches&&!document.hidden&&(day||bits.length))kick()}
var last=0;function kick(){if(!raf)raf=requestAnimationFrame(function(t){raf=0;if(busy||bits.length||t-last>31){last=t;draw(t)}else kick()})}
function geo(){var r=cv.getBoundingClientRect(),k=Math.max(r.width/D.w,r.height/D.h),p=getComputedStyle(cv).objectPosition.split(' ');return {r:r,k:k,ox:(r.width-D.w*k)*parseFloat(p[0])/100,oy:(r.height-D.h*k)*parseFloat(p[1])/100}}
function at(e){var g=geo();return [(e.clientX-g.r.left-g.ox)/g.k,(e.clientY-g.r.top-g.oy)/g.k]}
function inside(p,x,y){for(var c=false,i=0,j=p.length-1;i<p.length;j=i++){var a=p[i],b=p[j];if((a[1]*D.h>y)!==(b[1]*D.h>y)&&x<(b[0]-a[0])*D.w*(y-a[1]*D.h)/((b[1]-a[1])*D.h)+a[0]*D.w)c=!c}return c}
function hit(x,y){var i,q;for(i=0;i<4;i++)if(inside(D.soft[i].poly,x,y))return {i:i,poly:D.soft[i].poly,x:x,y:y};
  for(i=0;i<4;i++){q=D.soft[i].pt;if(Math.hypot(q[0]*D.w-x,q[1]*D.h-y)<D.w*(V==='desk'?.016:.045))return {i:i,poly:D.soft[i].poly,x:x,y:y}}
  for(i=0;i<D.cols.length;i++)if(inside(D.cols[i],x,y))return {i:-1,poly:D.cols[i],x:x,y:y};return null}
function say(x,y,s){var g=geo();tip.textContent=s;var w=tip.offsetWidth,l=Math.max(8,Math.min(g.r.width-w-8,x*g.k+g.ox-w/2));tip.style.transform='translate('+l+'px,'+(y*g.k+g.oy-(V==='desk'?74:62))+'px)';tip.classList.remove('show');void tip.offsetWidth;tip.classList.add('show')}
function thud(){if(calm.matches)return;stage.classList.remove('thud');void stage.offsetWidth;stage.classList.add('thud')}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function tween(ms,fn){return new Promise(function(r){if(calm.matches){fn(1);kick();return r()}var z=performance.now();busy++;(function go(t){var p=Math.min(1,Math.max(0,(t-z)/ms));fn(p);kick();p<1?requestAnimationFrame(go):(busy--,r())})(z)})}
function run(s,list,ms){return list.reduce(function(q,n){return q.then(function(){s.p=s.f;s.f=n;return tween(ms,function(p){s.a=p})})},Promise.resolve())}
function fix(i){var s=state[i],t=token,same=function(){return t===token&&state[i]===s};if(s.step)return;s.step=1;find.disabled=true;dusk();
  var q=D.soft[i].pt,fast=calm.matches;say(q[0]*D.w,q[1]*D.h,'Soft');ask.textContent='Found one. This board is rotten.';mark(1);
  var got=sheet[i]?Promise.resolve():new Promise(function(r){var n=0,v=setInterval(function(){if(sheet[i]||++n>80){clearInterval(v);r()}},100)});
  return got.then(function(){return run(s,fast?[]:[0,1,2],85)}).then(function(){if(same()){puff(i,'break');thud()}return run(s,fast?[7]:[3,4,5,6,7],70)}).then(function(){return wait(760)})
  .then(function(){if(!same())return;ask.textContent='The bad wood comes out.';mark(2);return run(s,fast?[11]:[8,9,10,11],150)}).then(function(){return wait(480)})
  .then(function(){if(!same())return;ask.textContent='A new board goes in.';mark(3);return run(s,fast?[17]:[12,13,14,15,16,17],62)}).then(function(){if(!same()||fast)return;puff(i,'land');thud();return run(s,[16,17],75)}).then(function(){return wait(420)})
  .then(function(){if(!same()){find.disabled=false;return}s.step=2;find.disabled=false;var n=state.filter(function(z){return z.step===2}).length;pips.forEach(function(p,k){p.className=k<n?'ok':''});
    if(n<4){if(!state.some(function(z){return z.step===1})){ask.textContent='That is the '+ORD[n-1]+' one. '+['Three','Two','One'][n-1]+' to go.';mark(0)}}
    else{ask.textContent='All four replaced. Have a seat.';mark(4,1);find.textContent='Start again';(evi.decode?evi.decode().catch(function(){}):Promise.resolve()).then(function(){if(!same())return;isGold=true;goldT=performance.now();if(gold&&gold.n>5)gold.t=goldT;stage.classList.add('gold');kick()})}})}
function check(h){if(!h)return;if(isGold)return say(h.x,h.y,h.i>=0?'New board':'Sound');
  if(h.i>=0&&state[h.i].step===0){press=null;return fix(h.i)}
  press=h;kick();setTimeout(function(){press=null;kick()},200);say(h.x,h.y,h.i>=0?(state[h.i].step===2?'New board':'Hold on'):'Sound')}
stage.addEventListener('pointerdown',function(e){if(isGold)return;press=hit.apply(null,at(e));if(press&&press.i>=0){if(state[press.i].step)press=null;else if(sheet[press.i])state[press.i].f=0}kick()});
function up(){state.forEach(function(s){if(!s.step)s.f=-1});if(press)setTimeout(function(){press=null;kick()},140);kick()}
addEventListener('pointerup',function(){setTimeout(up,30)});addEventListener('pointercancel',up);
stage.addEventListener('click',function(e){check(hit.apply(null,at(e)))});
if(matchMedia('(hover:hover)').matches){stage.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;hover=hit.apply(null,at(e));stage.style.cursor=hover?'':'default';kick()});stage.addEventListener('pointerleave',function(){hover=null;kick()})}
find.addEventListener('click',function(){if(!state.some(function(s){return !s.step})){reset();ask.textContent=ASK;return}
  var g=geo(),floor=$('#check').getBoundingClientRect().top-26,left=[0,1,2,3].filter(function(i){return !state[i].step}),y=function(i){return g.r.top+D.soft[i].pt[1]*D.h*g.k+g.oy},open=left.filter(function(i){return y(i)<floor&&y(i)>40}),i=open.length?open[0]:left[0],d=y(i)-floor;
  if(open.length)return fix(i);
  find.disabled=true;scrollBy({top:d>0?d+40:y(i)-innerHeight/3,behavior:calm.matches?'auto':'smooth'});var k=token;setTimeout(function(){find.disabled=false;if(k===token)fix(i)},calm.matches?60:480)});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen)kick()}).observe(stage);
document.addEventListener('visibilitychange',kick);
small.addEventListener('change',setup);setup();

/* work list: one open at a time */
var wl=$('#wl'),wide=matchMedia('(min-width:901px)');
$$('button',wl).forEach(function(b){function open(){$$('button',wl).forEach(function(x){x.setAttribute('aria-expanded',x===b)})}
  b.addEventListener('click',function(){if(!wide.matches&&b.getAttribute('aria-expanded')==='true')return b.setAttribute('aria-expanded','false');open();if(!wide.matches){var t=b.getBoundingClientRect().top;if(t<0)scrollBy(0,t-12)}})});

/* storm: coming, here, gone */
var storm=$('#storm'),imgs=$$('#sky img'),wb=$$('.when button'),said=$('#said'),rain=$('#rain'),rx=rain.getContext('2d'),now=0,rseen=false,drops=[],rr=0;
var SAY=[said.textContent,'We tie up loose outdoor furniture, trash cans, etc. and secure anything that could become potential missiles, following each client’s pre-storm instructions. You simply wait on us.','After the storm, we return everything to its normal place and assess your home from ground floor to the roof. Then we call or email you with a full update. No wondering. No guessing. No worrying.'];
function art(){imgs.forEach(function(i){var u='assets/'+(small.matches?'phone-':'desk-')+i.dataset.src+'.webp';if(i.getAttribute('src')!==u)i.src=u})}
if('IntersectionObserver' in window)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){art();o.disconnect();small.addEventListener('change',art)}},{rootMargin:'900px'}).observe(storm);else art();
if('IntersectionObserver' in window)new IntersectionObserver(function(e){rseen=e[0].isIntersecting;wet()}).observe(storm);
function wet(){if(!rr)rr=requestAnimationFrame(fall)}
var lastR=0;function fall(t){rr=0;if(now!==1||!rseen||calm.matches){rx.clearRect(0,0,rain.width,rain.height);return}
  if(t-lastR>30){lastR=t;var r=rain.parentNode.getBoundingClientRect(),w=Math.round(r.width/1.5),h=Math.round(r.height/1.5);if(rain.width!==w||rain.height!==h){rain.width=w;rain.height=h;drops=[]}
    while(drops.length<w*.22)drops.push([Math.random()*w*1.3,Math.random()*h,14+Math.random()*26,.4+Math.random()*.6]);
    rx.clearRect(0,0,w,h);rx.strokeStyle='rgba(214,228,236,.38)';rx.lineWidth=1;rx.beginPath();drops.forEach(function(d){rx.moveTo(d[0],d[1]);rx.lineTo(d[0]-d[2]*.5,d[1]+d[2]);d[0]-=16*d[3];d[1]+=32*d[3];if(d[1]>h||d[0]<-20){d[0]=Math.random()*w*1.4;d[1]=-30}});rx.stroke()}
  wet()}
wb.forEach(function(b,i){b.addEventListener('click',function(){now=i;wb.forEach(function(x,k){x.setAttribute('aria-pressed',k===i)});imgs.forEach(function(m,k){m.classList.toggle('on',k===i)});$('#sky').classList.toggle('gone',i===2);said.textContent=SAY[i];wet()})});

$('#form').addEventListener('submit',function(e){e.preventDefault();$('#sent').textContent='This is a design preview. Please contact Sea Thru Construction at 252-491-6964.'});
window.SEA={state:function(){return state},deck:function(){return D},geo:geo};
})();
