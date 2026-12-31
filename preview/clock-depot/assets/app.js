(function(){
var N=function(s){return document.querySelector(s)},A=function(s){return [].slice.call(document.querySelectorAll(s))},root=document.documentElement,red=matchMedia('(prefers-reduced-motion:reduce)').matches;
var mb=N('.mb'),nav=N('nav');mb.onclick=function(){mb.setAttribute('aria-expanded',nav.classList.toggle('on'))};nav.addEventListener('click',function(e){if(e.target.tagName=='A'){nav.classList.remove('on');mb.setAttribute('aria-expanded',false)}});
N('form').addEventListener('submit',function(e){e.preventDefault();N('#fm').textContent='This is a design preview. Please contact The Clock Depot at 866-402-8714.'});
// line-up
var ht=N('#ht'),ln=N('.ln'),sel=-1,li=A('.ln li');
function ft(i){return Math.floor(i/12)+'′ '+(i%12)+'″'}function inch(v){var a=Math.round(v*4)/4,w=Math.floor(a),f=a-w;return (w||!f?w:'')+(f==.25?'¼':f==.5?'½':f==.75?'¾':'')+(a==1?' inch':' inches')}
function fit(){var h=+ht.value;ln.style.setProperty('--me',h);N('#hv').textContent=ft(h);ht.setAttribute('aria-valuetext',ft(h));var t;if(sel<0){var n=li.filter(function(l){return +l.dataset.h>h}).length;t=n==li.length?'All six are taller than you.':n?n+' of the six '+(n==1?'is':'are')+' taller than you.':'You are as tall as any of them.'}else{var l=li[sel],d=+l.dataset.h-h;t=l.dataset.n+' is '+(d?inch(Math.abs(d))+(d>0?' taller than you':' shorter than you'):'exactly your height')+', and leaves '+inch(96-l.dataset.h)+' under an 8 ft ceiling.'}N('#cm').textContent=t}
ht.oninput=fit;li.forEach(function(l,i){l.firstChild.onclick=function(){sel=sel==i?-1:i;li.forEach(function(m,j){m.firstChild.setAttribute('aria-pressed',j==sel);m.classList.toggle('dm',sel>=0&&j!=sel)});A('#fit tbody tr').forEach(function(r,j){r.classList.toggle('on',j==sel)});fit()}});fit();
// clock
var G=null,cv=N('#gl'),dl=N('#dl'),day=N('#day'),tx=N('#tx'),st=N('#st'),bk=N('#bk'),live=true,busy=false,tm=[],shown='',Z=false;
function rnow(){var d=new Date();return d.getHours()*60+d.getMinutes()+d.getSeconds()/60}
var man=0;function cur(){var m=G?G.mins():live?rnow():man;return ((m%1440)+1440)%1440}
function lab(m){m=Math.floor(m+.02)%1440;var h=Math.floor(m/60);return (h%12||12)+':'+('0'+m%60).slice(-2)+(h<12?' AM':' PM')}
function mode(){return N('input[name=q]:checked').value}
function quiet(m){var v=mode();m=((Math.round(m)%1440)+1440)%1440;return v=='s'||v=='q'&&(m>=1320||m<420)}
function paint(){var m=cur(),t=lab(m);if(t!=shown){shown=t;tx.textContent=t;var dk=m>=1200||m<420;root.classList.toggle("nt",dk&&!!G);if(G)G.night(dk);if(document.activeElement!=day||!drag2)day.value=Math.round(m/15)*15;day.setAttribute('aria-valuetext',t);day.style.setProperty('--p',m/14.25+'%')}}
var drag2=false,AC=null,out=null;
var F={g:415.3,f:369.99,e:329.63,b:246.94},RD={g:3,f:2,e:1,b:0},Q={1:'gfeb',2:'egfb',3:'efge',4:'gefb',5:'bfge'},SET=[[2,3,4,5],[1],[2,3],[4,5,1]];
function audio(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!='running')AC.resume()}catch(e){AC=null}}
function rod(f,t,v,d){if(!AC)return;[[1,1,1],[2.003,.35,.7],[2.76,.28,.42],[5.4,.12,.18],[1.004,.45,.95]].forEach(function(p){var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f*p[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*p[1],t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d*p[2]);o.connect(g);g.connect(out);o.start(t);o.stop(t+d*p[2]+.05)})}
function hush(){tm.forEach(clearTimeout);tm=[];if(out&&AC){var o=out;try{o.gain.setTargetAtTime(0,AC.currentTime,.06)}catch(e){}out=null}busy=false;N('#go').textContent='Hear the hour'}
function later(f,t){tm.push(setTimeout(f,t))}
var WORD=['','Quarter past','Half past','Quarter to'];
function chime(m){hush();m=((Math.round(m)%1440)+1440)%1440;var q=Math.round(m%60/15)%4,h=Math.floor(m/60)%12||12;if(quiet(m)){st.textContent=mode()=='s'?'The chimes are set to silent.':'Quiet. The chimes start again at 7 AM.';return}
 audio();busy=true;N('#go').textContent='Stop';if(AC){out=AC.createGain();out.gain.value=.17;var cp=AC.createDynamicsCompressor();out.connect(cp);cp.connect(AC.destination)}
 var t0=AC?AC.currentTime+.12:0,t=0;SET[q].forEach(function(s){Q[s].split('').forEach(function(n,i){rod(F[n],t0+t,.8,3.6);later(function(){G&&G.strike(RD[n])},t*1000+120);t+=i==3?1.25:.62});t+=.12});
 st.textContent=q?WORD[q]+': '+SET[q].length*4+' notes':'The full melody: 16 notes';
 if(!q){t+=.9;for(var i=0;i<h;i++){(function(k){rod(164.81,t0+t,1,4.2);rod(207.65,t0+t,.5,3.4);later(function(){G&&[1,3,4].forEach(function(r){G.strike(r)});st.textContent='Counting the hour: '+k+' of '+h},t*1000+120)})(i+1);t+=1.5}}
 later(function(){hush();st.textContent='Chimed at '+lab(m)},t*1000+1200)}
function goTo(m,ms,cb){live=false;m=((m%1440)+1440)%1440;if(!G){man=m;paint();cb&&cb();return}var d=m-cur();if(d<-2)d+=1440;if(d>720&&ms<1200)d-=1440;G.sweep(G.off()+d,ms,function(){paint();cb&&cb()})}
function zoom(v){Z=v;bk.hidden=!v;G&&G.zoom(v)}
N('#go').onclick=function(){if(busy){hush();st.textContent='Stopped';return}if(this.dataset.w)return;hush();audio();var m=Math.ceil((cur()+.05)/60)*60;if(Math.abs(cur()-Math.round(cur()/60)*60)<.6)m=Math.round(cur()/60)*60;if(mode()=='q'&&quiet(m)){m=420}zoom(true);st.textContent='Moving to '+lab(m);var b=this;b.dataset.w=1;goTo(m,red?0:1500,function(){delete b.dataset.w;chime(m)})};
N('#nw').onclick=function(){hush();if(!G){live=true;paint()}else{var d=-G.off();G.sweep(0,red?0:1300,function(){live=true;paint()})}delete N('#go').dataset.w;zoom(false);st.textContent='Your time, right now'};
bk.onclick=function(){zoom(false)};
day.addEventListener('input',function(){drag2=true;hush();delete N('#go').dataset.w;live=false;var v=+day.value;if(G){G.setOff(G.off()+v-cur())}else man=v;paint();st.textContent='Let go to hear it'});
day.addEventListener('change',function(){drag2=false;zoom(true);chime(+day.value)});
A('input[name=q]').forEach(function(r){r.onchange=function(){if(busy&&quiet(cur()))hush();st.textContent={a:'The chimes play day and night.',q:'The chimes rest from 10 PM to 7 AM.',s:'The chimes are set to silent.'}[mode()]}});
function flat(){root.classList.add('flat');paint();setInterval(paint,1000)}
function place(){var b=G.box(),w=cv.clientHeight,r=Math.max(34,(b.b-b.t)*(1)*.088);dl.style.cssText='left:'+(b.dx-r)+'px;top:'+(b.dy-r)+'px;width:'+2*r+'px;height:'+2*r+'px'}
function init(){var lite=false;try{var t=document.createElement('canvas').getContext('webgl2');if(!t)return flat();var d=t.getExtension('WEBGL_debug_renderer_info');lite=/swiftshader|llvmpipe|software|basic render/i.test(d?t.getParameter(d.UNMASKED_RENDERER_WEBGL):'');var l=t.getExtension('WEBGL_lose_context');if(l)l.loseContext()}catch(e){return flat()}
 try{G=CLOCKROOM.start(cv,{lite:lite,still:red,tick:function(){paint();if(G)place()},frame:function(w,h){return innerWidth>860?{x:w*(innerWidth<1100?.77:.72),y:h*.548,h:h*.835,zoomUnits:4.75,zoomY:6.3}:{x:w*.5,y:h*.465,h:h*.87,zoomUnits:4.3}}})}catch(e){G=null;return flat()}
 cv.addEventListener('webglcontextlost',function(){G=null;hush();flat()});window.CD=G;window.CDs=function(){return{m:cur(),busy:busy,z:Z}};
 var m=rnow();G.night(m>=1200||m<420);if(!red){G.setOff(-95);later(function(){if(live)G.sweep(0,2600)},500)}paint();setInterval(function(){if(live)paint()},1000);
 var dn=null;function ang(e){var b=dl.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;return Math.atan2(x,-y)}
 dl.addEventListener('pointerdown',function(e){hush();delete N('#go').dataset.w;dn={a:ang(e),m:0,o:G.off()};try{dl.setPointerCapture(e.pointerId)}catch(_){}});
 dl.addEventListener('pointermove',function(e){if(!dn)return;var a=ang(e),d=a-dn.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;dn.a=a;dn.m+=Math.abs(d);if(dn.m<.05)return;live=false;dn.o+=d/(2*Math.PI)*60;G.setOff(dn.o);st.textContent='Let go near a quarter to hear it'});
 function up(e){if(!dn)return;var k=dn;dn=null;if(k.m<.05){zoom(!Z);return}var c=cur(),q=Math.round(c/15)*15;if(Math.abs(c-q)<=4)G.sweep(G.off()+q-c,red?0:220,function(){paint();chime(q)});else st.textContent='The hands now read '+lab(c)}
 dl.addEventListener('pointerup',up);dl.addEventListener('pointercancel',function(){dn=null});
 cv.addEventListener('click',function(e){var b=G.box(),r=cv.getBoundingClientRect(),x=e.clientX-r.left;if(Z||x>b.l&&x<b.r)zoom(!Z)})}
if(window.CLOCKROOM)init();else flat();
})();
