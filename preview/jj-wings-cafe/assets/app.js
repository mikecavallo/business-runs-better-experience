(function(){
var N=function(s){return document.querySelector(s)},A=function(s){return [].slice.call(document.querySelectorAll(s))},hero=N('#toss'),cv=N('#gl'),root=document.documentElement;
var mb=N('.mb'),nav=N('nav');mb.onclick=function(){mb.setAttribute('aria-expanded',nav.classList.toggle('on'))};nav.addEventListener('click',function(e){if(e.target.tagName=='A'){nav.classList.remove('on');mb.setAttribute('aria-expanded',false)}});
N('form').addEventListener('submit',function(e){e.preventDefault();N('#fm').textContent='This is a design preview. Please contact J&J Wings Cafe at 252-215-8897.'});
var red=matchMedia('(prefers-reduced-motion:reduce)').matches,SA=window.SA,cur=0,n=15,PR={10:'$12.99',15:'$17.89',20:'$25.59'},G=null,touched=false,tm=[];
var X=[{g:.17},{g:.17},{g:.2},{g:.2,s:'#1a0d06',a:.42},{g:.14},{g:.3,s:'#120c06',a:.42},{g:.18,s:'#0c0604',a:.3},{g:.12,s:'#120c06',a:.38},{g:.14,s:'#4a0f04',a:.45},{g:.42,s:'#fff3d2',a:.5},{g:.12,s:'#241606',a:.45},{g:.13,s:'#f0c050',a:.12}];
function line(){N('#ol').textContent=n+' wings, '+SA[cur][0]+', '+PR[n]}
function later(f,t){tm.push(setTimeout(f,t))}function stop(){tm.forEach(clearTimeout);tm=[]}
function look(){var s=SA[cur];root.style.setProperty('--bg',s[3]);root.style.setProperty('--s',s[2]);N('#say').textContent=s[1];A('.chips button').forEach(function(b,i){b.setAttribute('aria-pressed',i==cur)});line();if(G){var x=X[cur];G.sauce({c:s[2],g:x.g,s:x.s,a:x.a})}}
function toss(p){if(!G)return;if(red){lv=Math.min(1,lv+.4);G.coat(lv);G.settle(1);return}G.toss(p)}var lv=0;
function pick(i,go){if(!G){cur=i;look();return}stop();var same=i==cur;cur=i;look();if(red){lv=1;G.coat(1);G.settle(1);return}if(!same||go){G.fresh();later(function(){G.toss(1)},1150);later(function(){G.toss(1)},2400)}else G.toss(1)}
A('.chips button').forEach(function(b,i){b.onclick=function(){touched=true;pick(i);if(b.parentNode.scrollWidth>b.parentNode.clientWidth)b.parentNode.scrollTo({left:b.offsetLeft-b.parentNode.offsetLeft-20,behavior:red?'auto':'smooth'})}});
A('#sauces li button').forEach(function(b,i){b.onclick=function(){touched=true;N('#top').scrollIntoView({behavior:red?'auto':'smooth'});setTimeout(function(){pick(i,true)},red?0:700)}});
A('.ct button').forEach(function(b){b.onclick=function(){touched=true;n=+b.dataset.n;A('.ct button').forEach(function(c){c.setAttribute('aria-pressed',c==b)});line();if(G){G.setCount(n);if(red)G.settle(260)}}});
N('#go').onclick=function(){touched=true;stop();toss(1)};
function flat(){root.classList.add('flat')}
function init(){
 var lite=false;try{var t=document.createElement('canvas').getContext('webgl2');if(!t)return flat();var d=t.getExtension('WEBGL_debug_renderer_info');lite=/swiftshader|llvmpipe|software|basic render/i.test(d?t.getParameter(d.UNMASKED_RENDERER_WEBGL):'');var l=t.getExtension('WEBGL_lose_context');if(l)l.loseContext()}catch(e){return flat()}
 try{G=WINGS.start(cv,{lite:lite,sauced:function(){return true},frame:function(w,h){return innerWidth>860?{x:w*.735,y:h*.585,w:Math.min(w*.55,h*1.02),h:h*.8}:{x:w/2,y:h*.60,w:Math.min(w*.98,h*1.5),h:h}}})}catch(e){G=null;return flat()}
 cv.addEventListener('webglcontextlost',function(){G=null;stop();flat()});
 look();G.setCount(n);window.JJ=G;
 if(red){G.settle(280);lv=1;G.coat(1);G.settle(2)}else{[1500,2750,4000].forEach(function(t){later(function(){if(!touched)G.toss(1)},t)})}
 var dn=null;cv.addEventListener('pointerdown',function(e){dn={x:e.clientX,y:e.clientY,d:0,r:0,l:e.clientX,m:0};touched=true;stop();try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',function(e){if(!dn||red)return;var u=cv.clientHeight/6,dx=e.clientX-dn.x,dy=e.clientY-dn.y,v=e.clientX-dn.l;dn.m=Math.max(dn.m,Math.abs(dx)+Math.abs(dy));if(dn.m<6)return;G.hold(true,dx/u,-dy/u*.6);if(Math.abs(v)>u*.22){var s=v>0?1:-1;if(dn.d&&s!=dn.d)G.toss(.8);dn.d=s;dn.l=e.clientX}});
 function up(e){if(!dn)return;var d=dn;dn=null;G&&G.hold(false,0,0);if(e.type=='pointerup'&&(d.m<8||d.y-e.clientY>50))toss(1)}
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
if(window.WINGS)init();else flat();
})();
