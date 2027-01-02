(function(){
var d=document,$=function(i){return d.getElementById(i)},show=$('show'),cv=$('room'),go=$('go'),back=$('back'),say=$('cue'),gl=$('gl'),plain=$('plain'),next=$('next'),phones=[].slice.call(d.querySelectorAll('.phone')),still=matchMedia('(prefers-reduced-motion:reduce)');
var src=[1,2,3,4,5,6].map(function(n){return 'assets/look-'+n+'.webp'}),N=src.length,LAST=N+2;
var cue=0,flat=false,slow=0,cnt=0,low=1,T=null,ready=false,raf=0,was=0,L={run:0,edge:0,door:0,fin:0,sign:0},C=src.map(function(s,i){return{i:i,u:0,f:0,x:0,y:0,z:30,r:0,h:1.25,on:0}});
var names=['Dark house','Runway lights'];for(var i=1;i<=N;i++)names.push('Look '+i);names.push('Finale');
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function glide(t){return t<=0?0:t>=1?1:1-Math.pow(1-t,2.1)*(1+1.1*t)}
function mix(a,b,t){return a+(b-a)*t}
function move(v,to,rate){var q=to-v;return Math.abs(q)<=rate?to:v+(q>0?rate:-rate)}
function cam(){var a=cv.width/cv.height,tall=a<.95,f=ease(L.fin);
 return tall?{a:a,tall:1,F:2.5,CY:mix(1.25,2.5,f),CX:0,SH:mix(-up,-.10,f),land:Math.max(5.1,1.17*2.5/a,fit)}:{a:a,tall:0,F:2.83,CY:1.25,CX:0,SH:mix(-.085,-.16,f),land:5.4}}
function spot(i,k){var w=k.tall?1.42:1.5;if(k.tall){var z=Math.max(5.2,(1.5*w)*k.F/k.a*1.04,5.6*k.F/(2*(1-230/Math.max(480,show.clientHeight))));return[(i%3-1)*w,i<3?1.33:4.02,z,0]}
 var x=(i-2.5)*w,z2=Math.max(6.1,4.75*k.F/k.a*1.02);return[x,1.33,z2-Math.abs(i-2.5)*.16,(i-2.5)*.045]}
function place(k){C.forEach(function(c){var u=c.u,a=Math.min(u,1),b=Math.max(0,u-1),e=glide(a),z=mix(26.5,k.land,e),x=.5*Math.sin(Math.PI*e)*(k.tall?.5:1),r=0,y=1.33;
 if(b>0){var t=ease(Math.min(1,b/.3)),o=ease(Math.max(0,(b-.12)/.88));r=Math.PI*t;x=-(k.tall?.55:.95)*Math.sin(Math.PI*Math.min(1,.08+o*.92))*t;z=mix(k.land,26.5,o);if(b>.985)r=0}
 var f=ease(c.f);if(f>0){var s=spot(c.i,k);if(k.tall&&c.i>2&&z>20){x=s[0];y=mix(8.5,s[1],f);z=s[2]}else{x=mix(x,s[0],f);y=mix(y,s[1],f);z=mix(z,s[2],glide(c.f))}r=mix(r,s[3],f)}
 c.x=x;c.y=y;c.z=z;c.r=r;c.on=Math.max(0,Math.min(1,(25.6-z)/2.2))*(u>0||c.f>0?1:0)})}
function want(i){var n=cue-1;return cue===LAST?null:cue<2?0:i+1<n?2:i+1===n?1:0}
function step(dt,jump){var busy=false,to={run:cue>0?1:0,edge:cue>0?.75:1,door:cue>0?1:.7,sign:cue===LAST?0:cue>0?1:cv.width<cv.height?0:.07,fin:cue===LAST?1:0};
 for(var k in to){var v=jump?to[k]:move(L[k],to[k],dt*(k==='fin'?.5:.8));if(v!==L[k])busy=true;L[k]=v}
 C.forEach(function(c){var w=want(c.i),u=c.u,f=c.f;
  if(w===null)f=jump?1:move(f,1,dt*(still.matches?9:.46)*(L.fin*2>c.i*.16?1:0));else{f=jump?0:move(f,0,dt*.9);if(!(f>0&&w===0&&c.u===0))u=jump?w:move(u,w,dt*(Math.abs(w-u)>1?.8:.36));if(w===0&&jump)u=0}
  if(f!==c.f||u!==c.u||(w===null&&f<1))busy=true;c.f=f;c.u=u});return busy}
function paint(){if(!T||!ready||flat)return;var k=cam();place(k);T.draw({F:k.F,CY:k.CY,CX:k.CX,SH:k.SH,RUN:ease(L.run),EDGE:L.edge,DOOR:L.door,SIGN:L.sign,cards:C});show.style.setProperty('--lit',ease(L.run).toFixed(3))}
function arrived(){var k=cue-2;return cue===LAST?C[N-1].f>.55:cue>1&&C[k].u>.80&&C[k].u<1.05}
function lift(){var up=arrived();phones.forEach(function(p,i){if(up){var n=cue===LAST?[1,3,5,2,4][i]:cue-2,m=p.querySelector('img');if(m.getAttribute('src')!==src[n])m.src=src[n]}p.classList.toggle('up',up)})}
function tick(t){raf=0;var gap=was?t-was:16;was=t;watch(gap);var busy=step(Math.min(.1,Math.max(.001,gap/1000)),false);paint();lift();if(busy)run();else was=0}
function run(){if(!raf)raf=requestAnimationFrame(tick)}
function set(n){n=Math.max(0,Math.min(LAST,n));cue=n;show.dataset.cue=n===0?'dark':n===1?'lights':n===LAST?'finale':'look';
 say.textContent=n===0?'House is dark. Standing by.':n===1?'Runway lights up. Look 1, stand by.':n===LAST?'Finale. Every look, together.':'Look '+(n-1)+' of '+N;
 next.textContent=n===LAST?'Run it again':names[n+1];gl.textContent=n===LAST?'AGAIN':'GO';pose();back.disabled=n===0;go.setAttribute('aria-label',n===LAST?'Run the show again':'Go: '+names[n+1]);
 if(still.matches){step(0,true);show.classList.remove('swap');void show.offsetWidth;show.classList.add('swap');paint();lift()}else{if(n===0)C.forEach(function(c){if(c.u>1)c.u=0});run()}}
function fwd(){set(cue===LAST?0:cue+1)}
go.addEventListener('click',fwd);back.addEventListener('click',function(){set(cue-1);if(back.disabled)go.focus()});
d.addEventListener('keydown',function(e){if(e.altKey||e.ctrlKey||e.metaKey||e.repeat&&e.key===' '&&onstage()){if(e.repeat&&e.key===' ')e.preventDefault();return}
 if(!onstage()||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;var ctl=e.target.closest&&e.target.closest('a,button,summary');
 if(e.key===' '&&!ctl&&cue<LAST){e.preventDefault();press();fwd()}else if(e.key==='ArrowRight'&&cue<LAST){e.preventDefault();press();fwd()}else if(e.key==='ArrowLeft'&&cue>0){e.preventDefault();set(cue-1)}});
function press(){go.classList.add('hit');setTimeout(function(){go.classList.remove('hit')},160)}
/* plain stage: still pictures of the same room and the photos themselves, for browsers that can't draw the live one */
function flatten(){if(flat)return;flat=true;show.classList.add('flat');src.forEach(function(s,i){var m=new Image();m.src=s;m.alt='';m.style.setProperty('--i',i);plain.appendChild(m)});pose();if(raf){cancelAnimationFrame(raf);raf=0;was=0}step(0,true);show.style.setProperty('--lit',cue?1:0);setTimeout(lift,900)}
function pose(){if(!flat)return;[].forEach.call(plain.querySelectorAll('img'),function(m,i){m.className=cue===LAST?'line':i===cue-2?'on':i<cue-2?'gone':''});show.style.setProperty('--lit',cue?1:0)}
function watch(ms){if(ms>400)return;ms=Math.min(ms,90);cnt++;slow=slow*.85+ms*.15;if(cnt>14&&slow>45){cnt=0;slow=0;if(low>.55){low*=.62;size()}else flatten()}}
function onstage(){var r=show.getBoundingClientRect(),h=innerHeight;return Math.min(r.bottom,h)-Math.max(r.top,0)>h*.55}
var fit=0,up=.02;function size(){var sr=show.getBoundingClientRect(),cy=say.getBoundingClientRect().top-sr.top;up=sr.height<680?.10:.02;fit=2.98/Math.max(.3,2*(cy-16)/sr.height-1+up);var r=cv.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2),m=Math.sqrt(3.2e6/(r.width*r.height));q=Math.min(q,Math.max(1,m));q*=low;var w=Math.round(r.width*q),h=Math.round(r.height*q);if(w&&h&&(w!==cv.width||h!==cv.height)){cv.width=w;cv.height=h;paint()}}
T=window.Stage&&Stage(cv,src,function(){ready=true;size();step(0,cue===0);paint();show.classList.add('ready');run()});
if(!T)flatten();
addEventListener('resize',size);if(window.ResizeObserver)new ResizeObserver(size).observe(cv);size();set(0);
window.show={flatten:flatten,info:function(){return{flat:flat,low:low,w:cv.width}},set:set,jump:function(n){set(n);step(0,true);paint();lift()},state:function(){return{cue:cue,L:L,C:C,ready:ready}}};
})();

// menu, running order, pass, preview form
(function(){
var d=document,$=function(i){return d.getElementById(i)},nav=$('nav'),mb=d.querySelector('.menu'),drops=[].slice.call(d.querySelectorAll('.drop'));
function shut(x){drops.forEach(function(o){if(o!==x){o.classList.remove('open');o.firstElementChild.setAttribute('aria-expanded','false')}})}
drops.forEach(function(o){var b=o.firstElementChild;b.addEventListener('click',function(){var n=!o.classList.contains('open');shut(o);o.classList.toggle('open',n);b.setAttribute('aria-expanded',n)})});
function menu(n){nav.classList.toggle('open',n);mb.setAttribute('aria-expanded',n);mb.textContent=n?'Close':'Menu';d.body.classList.toggle('held',n);if(!n)shut()}
mb.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
d.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.hasAttribute('data-page')){e.preventDefault();return}if(a&&nav.contains(a))menu(false);if(!e.target.closest('.drop'))shut()});
d.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var o=d.querySelector('.drop.open');if(o){shut();o.firstElementChild.focus()}else if(nav.classList.contains('open')){menu(false);mb.focus()}});
var ease=$('easel'),rows=[].slice.call(d.querySelectorAll('.order button')),pics=[].slice.call(ease.querySelectorAll('img')),wide=matchMedia('(min-width:901px)'),cur=null;
function poster(b){var k=b.dataset.p;rows.forEach(function(r){r.setAttribute('aria-pressed',r===b)});cur=b;pics.forEach(function(p){p.hidden=p.dataset.k!==k;if(!p.hidden)$('pname').textContent=p.alt.replace('Poster: ','')});ease.classList.remove('turn');void ease.offsetWidth;ease.classList.add('turn')}
function home(){var h=wide.matches?d.querySelector('.sgrid'):cur?cur.parentNode:null;ease.classList.toggle('shown',!!(wide.matches||cur));if(h&&ease.parentNode!==h)h.appendChild(ease)}
rows.forEach(function(b){b.addEventListener('click',function(){if(!wide.matches&&cur===b){b.setAttribute('aria-pressed','false');cur=null;ease.classList.remove('shown');return}poster(b);home()});b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&wide.matches&&cur!==b)poster(b)})});
if(wide.matches)poster(rows.filter(function(r){return r.dataset.p==='cfw'})[0]);home();wide.addEventListener('change',home);
var acts=[].slice.call(d.querySelectorAll('.act'));
function fold(){acts.forEach(function(a,i){var h=a.querySelector('h3'),b=h.querySelector('button');if(wide.matches){if(b)h.textContent=b.textContent;a.classList.remove('shut')}else if(!b){b=d.createElement('button');b.type='button';b.textContent=h.textContent;h.textContent='';h.appendChild(b);var open=i===2;a.classList.toggle('shut',!open);b.setAttribute('aria-expanded',open);b.addEventListener('click',function(){var n=a.classList.toggle('shut');b.setAttribute('aria-expanded',!n)})}})}
fold();wide.addEventListener('change',fold);
var tabs=[].slice.call(d.querySelectorAll('.roles button')),pass=$('pass'),hang=pass.parentNode,at=0;
function role(i,f){i=(i+tabs.length)%tabs.length;at=i;tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===i);t.tabIndex=j===i?0:-1});var b=tabs[i];$('rn').textContent=b.textContent;$('rt').textContent=b.dataset.t;$('ra').textContent=b.dataset.a;pass.setAttribute('aria-labelledby',b.id);hang.classList.remove('swing');void hang.offsetWidth;hang.classList.add('swing');if(f)b.focus()}
tabs.forEach(function(b,i){b.addEventListener('click',function(){role(i)});b.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowDown'||k==='ArrowRight'){e.preventDefault();e.stopPropagation();role(at+1,1)}else if(k==='ArrowUp'||k==='ArrowLeft'){e.preventDefault();e.stopPropagation();role(at-1,1)}})});
var f=$('f'),L=f.elements;$('rq').addEventListener('click',function(){var m=tabs[at].dataset.m;if(!L.comment.value||tabs.some(function(t){return t.dataset.m===L.comment.value}))L.comment.value=m});
f.addEventListener('submit',function(e){e.preventDefault();var o=f.querySelector('.out');function no(t,x){o.textContent=t;x.focus()}if(!L.name.value.trim())return no('Please fill in your name.',L.name);if(!/^\S+@\S+\.\S+$/.test(L.email.value))return no('Please enter a working email address.',L.email);if(!L.comment.value.trim())return no('Please write a comment.',L.comment);o.textContent='This is a design preview. Nothing was sent. Please contact Charlotte Seen at 704-492-9846 (text) or info@charlotteseen.com.'});
})();
