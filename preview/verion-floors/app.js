(function(){
var D=document,$=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)'),M=/*MAN*/{"solid":{"gap":178.2,"layers":[{"f":"solid-0","x":41,"y":167,"w":1401,"h":669}],"s0":{"f":"solid-s0","x":0,"y":0,"w":1500,"h":990},"s1":{"f":"solid-s1","x":0,"y":0,"w":1500,"h":990}},"eng":{"gap":84.6,"layers":[{"f":"eng-0","x":58,"y":167,"w":1384,"h":599},{"f":"eng-1","x":57,"y":181,"w":1386,"h":599,"n":"eng-1n","m":"eng-1m"},{"f":"eng-2","x":41,"y":205,"w":1383,"h":597,"n":"eng-2n","m":"eng-2m"},{"f":"eng-3","x":57,"y":207,"w":1386,"h":599,"n":"eng-3n","m":"eng-3m"},{"f":"eng-4","x":58,"y":221,"w":1384,"h":598,"n":"eng-4n","m":"eng-4m"}],"s0":{"f":"eng-s0","x":0,"y":0,"w":1500,"h":990},"s1":{"f":"eng-s1","x":0,"y":0,"w":1500,"h":990}},"lam":{"gap":102.5,"layers":[{"f":"lam-0","x":58,"y":167,"w":1385,"h":586},{"f":"lam-1","x":57,"y":168,"w":1386,"h":587,"n":"lam-1n","m":"lam-1m"},{"f":"lam-2","x":42,"y":170,"w":1400,"h":633,"n":"lam-2n","m":"lam-2m"},{"f":"lam-3","x":57,"y":217,"w":1386,"h":589,"n":"lam-3n","m":"lam-3m"}],"s0":{"f":"lam-s0","x":0,"y":0,"w":1500,"h":990},"s1":{"f":"lam-s1","x":0,"y":0,"w":1500,"h":990}},"click":{"frames":22,"w":1500,"h":1050}}/*END*/;
var T={solid:{w:'Solid wood',s:'Solid wood is one piece, all the way through.',o:'Pick it up',c:'Put it down',l:['One piece of wood']},
eng:{w:'Engineered',s:'Engineered wood is layers of real wood. Each layer’s grain crosses the next.',o:'Take it apart',c:'Put it back',l:['Oak face','Grain across','Grain lengthwise','Grain across','Grain lengthwise']},
click:{w:'Click & lock',s:'One board goes in at an angle, then drops flat and locks to the next.',o:'Unlock it',c:'Lock it',l:[]},
lam:{w:'Laminate',s:'Laminate is a printed picture of wood under a clear layer, on a fiberboard core.',o:'Take it apart',c:'Put it back',l:['Clear layer','Printed picture','Fiberboard core','Backing']}};
var stage=$('#stage'),rig=$('#rig'),word=$('.word'),say=$('#say'),act=$('#act'),amt=$('#amt'),sets={},cur='eng',t=0,v=0,goal=0,raf=0,last=0,k=1,drag=null,U='assets/';
function im(src,p){var i=new Image();i.decoding='async';i.alt='';i.draggable=false;if(im.s){var s=im.s,z=0,f=function(){if(z)return;z=1;if(!--s.n){s.ok=1;s.el.classList.remove('wait');if(s.cb)s.cb()}};s.n++;i.onload=i.onerror=f}i.src=U+src+'.webp';p.appendChild(i);return i}
function put(e,b){e._b=b}
function build(n){if(sets[n])return sets[n];var m=M[n],el=D.createElement('div'),s={el:el,m:m,ly:[],bx:[],n:0};im.s=s;el.className='set off wait';rig.appendChild(el);
 if(n==='click'){s.H=m.h;s.c=D.createElement('canvas');s.c.width=m.w;s.c.height=m.h;el.appendChild(s.c);s.x=s.c.getContext('2d');s.f=[];s.at=-1;s.bx.push([s.c,{x:0,y:0,w:m.w,h:m.h}]);
  var q=[0,m.frames-1],i;for(i=1;i<m.frames-1;i++)q.push(i);var go=function(){if(!q.length)return;var j=q.shift(),g=new Image();g.onload=function(){s.f[j]=g;s.at=-1;if(!s.ok&&s.f[0]&&s.f[m.frames-1]){s.ok=1;el.classList.remove('wait');if(s.cb)s.cb()}if(cur==='click')draw();go()};g.onerror=go;g.src=U+'click-'+(j<10?'0':'')+j+'.webp'};go();go();go()}
 else{s.H=990;['s0','s1'].forEach(function(z){var g=im(m[z].f,el);s[z]=g;s.bx.push([g,m[z]])});
  for(var i=m.layers.length-1;i>=0;i--){var L=m.layers[i],d=D.createElement('div');d.className='ly';im(L.f,d);if(L.n){d._n=im(L.n,d);d._m=im(L.m,d)}el.appendChild(d);s.ly[i]=d;s.bx.push([d,L])}
  s.lab=T[n].l.map(function(x){var e=D.createElement('span');e.className='lab';e.textContent=x;el.appendChild(e);return e})}
 sets[n]=s;size();return s}
function lift(s){return s.m.gap?s.m.gap*Math.max(1,s.m.layers.length-1):0}
function size(){var w=stage.clientWidth,h=stage.clientHeight;for(var n in sets){var s=sets[n],need=s.H-(n==='click'?60:88)+lift(s);s.k=Math.min(w/1440,h/need,1.05);var x0=-750*s.k,low=n==='click'?10:50;
 s.bx.forEach(function(p){var e=p[0].style,b=p[1];e.left=x0+b.x*s.k+'px';e.top=(b.y-s.H+low)*s.k+'px';e.width=b.w*s.k+'px';e.height=b.h*s.k+'px'})
 ;(s.lab||[]).forEach(function(e,i){var L=s.m.layers[i];e.style.left=x0+1446*s.k+8+'px';e.style.top=(L.y+L.h*.40-s.H+low)*s.k+'px'})}draw()}
function draw(){var s=sets[cur];if(!s)return;var u=Math.max(0,Math.min(1,t));
 if(cur==='click'){var F=s.m.frames,j=Math.round((1-u)*(F-1)),b=-1,d=99;for(var i=0;i<F;i++)if(s.f[i]&&Math.abs(i-j)<d){d=Math.abs(i-j);b=i}if(b>=0&&b!==s.at){s.at=b;s.x.clearRect(0,0,s.m.w,s.m.h);s.x.drawImage(s.f[b],0,0,s.m.w,s.m.h)}}
 else{var n=s.ly.length;s.s0.style.opacity=1-u;s.s1.style.opacity=u;s.ly.forEach(function(e,i){var y=-(n>1?n-1-i:1)*s.m.gap*Math.max(0,t)*s.k;e.style.transform='translate3d(0,'+y.toFixed(2)+'px,0)';if(e._n){e._n.style.opacity=1-u;e._m.style.opacity=u}if(s.lab[i]){s.lab[i].style.transform='translateY('+y.toFixed(2)+'px) translateY(-50%)';s.lab[i].style.opacity=n>1&&u<.72?0:1}})}
 if(D.activeElement!==amt||!amt._in)amt.value=Math.round(u*100);amt.setAttribute('aria-valuetext',Math.round(u*100)+'% apart')}
function tick(now){var dt=Math.min(.034,(now-last)/1000||.016);last=now;v+=((goal-t)*70-v*13)*dt;t+=v*dt;if(Math.abs(goal-t)<.002&&Math.abs(v)<.01){t=goal;v=0;raf=0;draw();return}draw();raf=requestAnimationFrame(tick)}
function to(g){goal=g;act.textContent=g>.5?T[cur].c:T[cur].o;if(still.matches){t=g;v=0;draw();return}if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function halt(){cancelAnimationFrame(raf);raf=0;v=0}
function pick(n,open){if(!M[n])return;halt();cur=n;build(n);for(var q in sets)sets[q].el.classList.toggle('off',q!==n);word.textContent=T[n].w;say.textContent=T[n].s;$$('[data-t]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===n)});
 t=n==='click'?1:0;if(still.matches)t=open;draw();clearTimeout(pick.w);act.textContent=(n==='click'?1:open)>.5?T[n].c:T[n].o;var s=sets[n],go=function(){clearTimeout(pick.w);pick.w=setTimeout(function(){if(cur===n&&!drag)to(open)},still.matches?0:420)};if(s.ok)go();else s.cb=function(){s.cb=0;if(cur===n&&t===(n==='click'?1:still.matches?open:0))go()}}
$$('[data-t]').forEach(function(b){b.onclick=function(){pick(b.dataset.t,b.dataset.t==='click'?0:1)}});
act.onclick=function(){clearTimeout(pick.w);to(goal>.5?0:1)};
amt.oninput=function(){clearTimeout(pick.w);halt();amt._in=1;t=goal=amt.value/100;act.textContent=t>.5?T[cur].c:T[cur].o;draw();amt._in=0};
stage.addEventListener('pointerdown',function(e){if(e.button)return;clearTimeout(pick.w);halt();drag={x:e.clientX,y:e.clientY,t:t,m:e.pointerType==='mouse',id:e.pointerId,lt:t,lm:0,mv:0};if(drag.m)e.preventDefault();try{stage.setPointerCapture(e.pointerId)}catch(_){ }stage.classList.add('on')});
stage.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;var d=drag.m?drag.y-e.clientY:e.clientX-drag.x,r=drag.m?Math.min(300,stage.clientHeight*.45):stage.clientWidth*.6,p=drag.lt;drag.mv=Math.max(drag.mv,Math.abs(d));t=drag.t+d/r;t=t<0?t*.12:t>1?1+(t-1)*.12:t;drag.lm=t-p;drag.lt=t;if(cur==='click')t=Math.max(0,Math.min(1,t));draw()});
function up(e){if(!drag||e.pointerId!==drag.id)return;var d=drag;drag=null;stage.classList.remove('on');if(d.mv<5&&e.type==='pointerup')to(goal>.5?0:1);else to(Math.abs(d.lm)>.006?(d.lm>0?1:0):t>.5?1:0)}
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
if('ResizeObserver'in window)new ResizeObserver(size).observe(stage);else addEventListener('resize',size);
pick('eng',1);
$$('[data-go]').forEach(function(a){a.addEventListener('click',function(){var n=a.dataset.go;setTimeout(function(){pick(n,n==='click'?0:1);$('[data-t='+n+']').focus({preventScroll:true})},still.matches?0:500)})});
/* sample rack */
var C=['#b27a4a','#7a5640','#c79a69','#94867a','#a86a42','#6b5549','#b89468','#85746a','#b08a5c','#935a3e'],li=$$('.rack li');
li.forEach(function(l,i){var a=$('a',l),n=$('b',l).textContent;a.dataset.n=n;if(/Carpet/.test(n))l.classList.add('cp');a.style.setProperty('--h',(76+(i*37%24))+'%');a.style.setProperty('--c',C[i*7%10]);a.style.setProperty('--gx',-i*47%300+'px');l.style.setProperty('--g',Math.max(4.6,n.length*.52+1.6).toFixed(1));function on(){li.forEach(function(q){q.classList.toggle('on',q===l)})}l.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')on()});a.addEventListener('focus',on)});li[0]&&li[0].classList.add('on');
/* showroom */
var walk=$('#walk');function step(d){walk.scrollBy({left:d*($('img',walk).offsetWidth+16),behavior:still.matches?'auto':'smooth'})}$('#pv').onclick=function(){step(-1)};$('#nx').onclick=function(){step(1)};
walk.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
/* menu, notes, form */
var mb=$('.menu'),nav=$('nav');function menu(o){nav.classList.toggle('on',o);mb.setAttribute('aria-expanded',o)}mb.onclick=function(){menu(!nav.classList.contains('on'))};D.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);mb.focus()}});
var toast=$('.toast'),tt;D.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;if(a.closest('nav'))menu(false);if(a.hasAttribute('data-stay')){e.preventDefault();toast.textContent='This concept covers the homepage only.';toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2600)}});
$('#form').addEventListener('submit',function(e){e.preventDefault();var f=e.target,b=$$('[required]',f).filter(function(i){return!i.checkValidity()})[0],o=$('.out',f);if(b){o.textContent=b.name==='e'?'Please enter a valid email address.':b.name==='n'?'Please enter your name.':'Please enter a message.';b.focus()}else o.textContent='Preview only. Nothing was sent.'});
})();
