// Hold that thought: cloud condenses to a solid thing while you hold, drifts back when you let go.
(function(){
var d=document,$=function(i){return d.getElementById(i)},N=22,LAST=N-1,REST=.05,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var order=['home','love','adventure','abundance','travel','car'];
var say={home:'a new home',love:'love',adventure:'adventure',abundance:'abundance',travel:'travel',car:'a new car'};
var cv=$('cv'),cx=cv.getContext('2d'),bub=$('bubble'),btn=$('hold'),txt=$('holdt'),live=$('live'),root=d.documentElement,hero=d.querySelector('.hero');
var sets={},cur='home',p=REST,held=false,done=false,made={},auto=false,tip=0,t0=0,fade=0,last=0,pop=0,seen=true,lastKey='';
function load(w){
  if(sets[w])return sets[w];
  var s=sets[w]=[],seq=[1,0,2,21,8,14,5,11,18,3,6,10,12,16,20,4,7,9,13,15,17,19];
  seq.forEach(function(i){var m=new Image();m.decoding='async';m.onload=function(){m.ok=true;lastKey=''};m.src='assets/'+w+'-'+(i<10?'0':'')+i+'.webp';s[i]=m});
  return s;
}
function near(s,i){for(var k=0;k<N;k++){if(s[i-k]&&s[i-k].ok)return s[i-k];if(s[i+k]&&s[i+k].ok)return s[i+k]}return null}
function draw(){
  var s=load(cur),f=Math.max(0,Math.min(LAST,p*LAST)),i=Math.floor(f),q=f-i,key=cur+f.toFixed(2);
  if(fade){i=0;q=fade;key=cur+'f'+fade}
  if(key===lastKey)return;
  var a=near(s,i),b=fade?near(s,LAST):s[i+1]&&s[i+1].ok?s[i+1]:null;if(!a)return;lastKey=key;
  cx.globalCompositeOperation='source-over';cx.clearRect(0,0,840,705);
  cx.globalAlpha=b&&q>.01?1-q:1;cx.drawImage(a,0,0,840,705);
  if(b&&q>.01){cx.globalCompositeOperation='lighter';cx.globalAlpha=q;cx.drawImage(b,0,0,840,705)}
  cx.globalAlpha=1;root.classList.add('ready');
}
function label(){
  var k=done?(next()?'Hold the next thought':'Hold it again'):held?'Keep holding…':auto?'Here it comes…':tip?'Still yours. Hold it again':'Press and hold that thought';
  if(txt.textContent!==k)txt.textContent=k;
}
function next(){var i=order.indexOf(cur);for(var k=1;k<order.length;k++){var w=order[(i+k)%order.length];if(!made[w])return w}return null}
function pick(w){
  cur=w;done=false;held=false;auto=false;tip=0;p=still?REST:0;load(w);lastKey='';
  d.querySelectorAll('.spot').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.w===w)});label();
}
function finish(){
  done=true;held=false;auto=false;p=1;pop=1;
  var b=d.querySelector('.spot[data-w='+cur+']');
  if(!made[cur]){made[cur]=1;var im=b.querySelector('.ob');im.src='assets/'+cur+'-s.webp';setTimeout(function(){b.classList.add('made')},still?0:420)}
  root.classList.add('has-thing');var ck=d.querySelector('.pick input[data-w='+cur+']');if(ck)ck.checked=true;
  live.textContent='Your thought of '+say[cur]+' is now a thing. It stays on the ledge.';
  var n=next();if(n)load(n);label();
}
function down(){if(fade)return;if(done)pick(next()||cur);held=true;auto=false;t0=performance.now();tip=0;hero.classList.add('holding');if(still){held=false;hero.classList.remove('holding');fade=.001}label()}
function up(e){if(!held)return;held=false;hero.classList.remove('holding');if(!done&&performance.now()-t0<280&&!(e&&/cancel|blur/.test(e.type))){auto=true;label();return}if(!done){tip=1;setTimeout(function(){tip=0;label()},2600)}label()}
function tick(t){
  requestAnimationFrame(tick);
  var dt=Math.min(.05,(t-last)/1000||0);last=t;if(!seen)return;
  if(fade){fade=Math.min(1,fade+dt/.45);if(fade>=1){fade=0;finish()}}
  else if(!done){
    if(held||auto){var s=sets[cur],ready=s&&near(s,0)&&s[LAST]&&s[LAST].ok;p+=dt*(ready?.34+.14*p:.05);if(p>=1)finish()}
    else{var rest=still?REST:REST+.05*Math.sin(t/1700);p+=(rest-p)*Math.min(1,dt*1.15)}
  }
  pop*=Math.pow(.02,dt);
  btn.style.setProperty('--p',done?0:(held||auto)?(Math.max(0,p-.05)/.95).toFixed(3):0);
  if(!still){var w=pop*Math.sin((1-pop)*16)*.07;bub.style.transform='translate3d('+(Math.sin(t/3100)*6).toFixed(2)+'px,'+(Math.sin(t/2300)*7).toFixed(2)+'px,0) scale('+(1+w).toFixed(4)+','+(1-w).toFixed(4)+')'}
  draw();
}
var viaKey=false,viaPtr=0;
[btn,bub].forEach(function(el){
  el.addEventListener('pointerdown',function(e){if(e.button)return;viaPtr=Date.now();if(el===btn||e.pointerType==='mouse'){try{el.setPointerCapture(e.pointerId)}catch(_){}}down()});
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){el.addEventListener(n,function(e){viaPtr=Date.now();up(e)})});
  el.addEventListener('contextmenu',function(e){e.preventDefault()});
});
btn.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();viaKey=true;if(!e.repeat)down()}});
btn.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();up()}});
btn.addEventListener('blur',up);addEventListener('blur',up);
btn.addEventListener('click',function(){if(Date.now()-viaPtr>1500&&!viaKey&&!held){if(still)down();else{if(done)pick(next()||cur);auto=true;label()}}viaKey=false}); // screen readers: one press runs it
d.querySelectorAll('.spot').forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.w)})});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(hero);
load('home');requestAnimationFrame(tick);
// menu
var bg=d.querySelector('.burger'),mn=$('menu'),sb=d.querySelector('.sub'),sbb=sb.querySelector('button');
function sub(o){sb.classList.toggle('open',o);sbb.setAttribute('aria-expanded',o)}
bg.addEventListener('click',function(){var o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
sbb.addEventListener('click',function(){sub(!sb.classList.contains('open'))});
d.addEventListener('click',function(e){if(!sb.contains(e.target))sub(false);var a=e.target.closest('[data-stay]');if(a)e.preventDefault()});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){sub(false);mn.classList.remove('open');bg.setAttribute('aria-expanded',false)}});
// classes
d.querySelectorAll('.cl button').forEach(function(b){b.addEventListener('click',function(){var c=b.closest('.cl'),o=!c.classList.contains('open');d.querySelectorAll('.cl').forEach(function(x){var y=x===c&&o;x.classList.toggle('open',y);x.querySelector('button').setAttribute('aria-expanded',y)})})});
// moon: mean phase plus the main corrections (Meeus), good to about an hour
var R=Math.PI/180,DAY=864e5;
function phaseTime(k){var T=k/1236.85,f=k-Math.floor(k),M=(2.5534+29.1053567*k)*R,m=(201.5643+385.81693528*k)*R,F=(160.7108+390.67050284*k)*R,j=2451550.09766+29.530588861*k+.00015437*T*T;
  j+=f<.25||f>.75?-.4072*Math.sin(m)+.17241*Math.sin(M)+.01608*Math.sin(2*m)+.01039*Math.sin(2*F):-.40614*Math.sin(m)+.17302*Math.sin(M)+.01614*Math.sin(2*m)+.01043*Math.sin(2*F);
  return(j-2440587.5)*DAY-69e3}
function after(t,add){var k=Math.floor((t/DAY+2440587.5-2451550.1)/29.530588861)-1+add,x;while((x=phaseTime(k))<t)k++;return x}
function phase(t){var n=after(t,0),k=Math.round((n/DAY+2440587.5-2451550.1)/29.530588861)-1,a=phaseTime(k),f=phaseTime(k+.5);return t<f?.5*(t-a)/(f-a):.5+.5*(t-f)/(n-f)}
var mc=$('moon'),mx=mc.getContext('2d'),mi=new Image(),now=Date.now(),mr=$('mr'),md=$('mday'),fmt=function(t){return new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',month:'long',day:'numeric'}).format(t)},key2=function(t){return new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York'}).format(t)};
var nN=after(now,0),nF=after(now,.5);
function moon(){
  var t=now+mr.value*DAY,day=key2(t),isN=day===key2(nN),isF=day===key2(nF),ph=isN?0:isF?.5:phase(t),c=320,r=292,w=Math.cos(2*Math.PI*ph);
  var nm=isN?'New moon':isF?'Full moon':ph<.235?'Waxing crescent':ph<.265?'Half moon':ph<.5?'Waxing gibbous':ph<.735?'Waning gibbous':ph<.765?'Half moon':'Waning crescent';
  md.textContent=(+mr.value?fmt(t):'Tonight')+': '+nm.toLowerCase();mc.setAttribute('aria-label',md.textContent);mr.setAttribute('aria-valuetext',md.textContent);
  $('mnew').classList.toggle('on',isN);$('mfull').classList.toggle('on',isF);
  mx.clearRect(0,0,640,640);if(mi.complete&&mi.naturalWidth)mx.drawImage(mi,0,0,640,640);
  if(ph!==.5){var s=ph<.5?-1:1;mx.save();mx.globalCompositeOperation='source-atop';mx.filter='blur(9px)';mx.fillStyle='rgba(5,66,63,.9)';mx.beginPath();mx.arc(c,c,r+26,-Math.PI/2,Math.PI/2,s<0);mx.ellipse(c,c,(r+10)*Math.abs(w),r+26,0,Math.PI/2,-Math.PI/2,(s<0)===(w>0));mx.fill();mx.restore()}
}
mi.onload=moon;mi.src='assets/moon.webp';mr.addEventListener('input',moon);moon();
function go(t){for(var i=0;i<30;i++)if(key2(now+i*DAY)===key2(t)){mr.value=i;break}moon()}
$('mnew').textContent='New moon, '+new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'short',day:'numeric'}).format(nN);$('mfull').textContent='Full moon, '+new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'short',day:'numeric'}).format(nF);
$('mnew').addEventListener('click',function(){go(nN)});$('mfull').addEventListener('click',function(){go(nF)});
// preview-only form: nothing is sent or stored
$('form').addEventListener('submit',function(e){e.preventDefault();$('note').textContent='This is a design preview. Please contact As a Matter of Thought at karincross@asamatterofthought.com.'});
window.__amt={get:function(){return{cur:cur,p:p,done:done,held:held,made:Object.keys(made),nN:nN,nF:nF,ph:phase}}};
})();
