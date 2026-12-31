(function(){
var N=function(s){return document.querySelector(s)},A=function(s){return [].slice.call(document.querySelectorAll(s))},root=document.documentElement,red=matchMedia('(prefers-reduced-motion:reduce)').matches;
var mb=N('.mb'),nav=N('nav');mb.onclick=function(){mb.setAttribute('aria-expanded',nav.classList.toggle('on'))};nav.addEventListener('click',function(e){if(e.target.tagName=='A'){nav.classList.remove('on');mb.setAttribute('aria-expanded',false)}});
N('form').addEventListener('submit',function(e){e.preventDefault();N('#fm').textContent="This is a design preview. Please contact Paco's Tacos & Catering at (919) 904-2133."});
var G=null,cv=N('#gl'),on=[0,0,0,0,0,0],ch=A('.chips button'),fd=A('.fd button'),gu=N('#gu'),gi=N('input[name=g]'),touched=false,NM=ch.map(function(b){return b.textContent});
function list(){var a=NM.filter(function(n,i){return on[i]&&i<5});if(on[5])a.push(a.length?'whatever else you choose':'Whatever you choose');return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function paint(){var l=list(),g=gu.value;ch.forEach(function(b,i){b.setAttribute('aria-pressed',!!on[i])});fd.forEach(function(b,i){b.setAttribute('aria-pressed',!!on[i]);b.querySelector('em').textContent=on[i]?'On your table':'Add to my table'});N('#gn').textContent=g;N('#say').textContent=l?l+' for '+g+' guests.':'Your table is empty. Lift a lid.';N('#tk').textContent=l?l+' for '+g+' guests.':'Nothing picked yet. Choose dishes at the top, or write what you would like below.'}
function set(i,v){on[i]=v?1:0;if(G)G.open(i,on[i]);paint()}
function tog(i){touched=true;set(i,!on[i])}
ch.forEach(function(b,i){b.onclick=function(){tog(i)}});fd.forEach(function(b,i){b.onclick=function(){tog(i)}});
gu.oninput=function(){touched=true;gi.value=gu.value;if(G)G.guests(+gu.value);paint()};gi.oninput=function(){var v=parseInt(gi.value,10);if(v>=10&&v<=200){gu.value=v;if(G)G.guests(v);paint()}};
function flat(){root.classList.add('flat');if(!touched)set(0,1)}
function init(){var lite=false;try{var t=document.createElement('canvas').getContext('webgl2');if(!t)return flat();var d=t.getExtension('WEBGL_debug_renderer_info');lite=/swiftshader|llvmpipe|software|basic render/i.test(d?t.getParameter(d.UNMASKED_RENDERER_WEBGL):'');var l=t.getExtension('WEBGL_lose_context');if(l)l.loseContext()}catch(e){return flat()}
 function go(){try{G=BUFFET.start(cv,{lite:lite,still:red,frame:function(w,h){if(innerWidth>860){var W=Math.min(w*.6,h*1.12);return{x:w-W*.5-w*.02,y:h*.54,w:W}}var V=Math.min(w*.98,h*1.42);return{x:w*.505,y:h*.52,w:V,yaw:-.12,el:.68}}})}catch(e){G=null;return flat()}
 cv.addEventListener('webglcontextlost',function(){G=null;flat()});window.PT=G;on.forEach(function(v,i){G.open(i,v)});G.guests(+gu.value);if(!touched)setTimeout(function(){if(!touched)set(0,1)},red?0:700);
 var dn=null;cv.addEventListener('pointerdown',function(e){dn={x:e.clientX,y:e.clientY}});cv.addEventListener('click',function(e){if(!dn||!G||Math.abs(e.clientX-dn.x)+Math.abs(e.clientY-dn.y)>14)return;var i=G.hit(e.clientX,e.clientY);if(i>=0)tog(i)});
 cv.addEventListener('pointermove',function(e){if(!G||e.pointerType!='mouse')return;var i=G.hit(e.clientX,e.clientY);cv.style.cursor=i>=0?'pointer':'';G.hover(i)});cv.addEventListener('pointerleave',function(){G&&G.hover(-1)})}
 if(document.fonts&&document.fonts.load){var f=false,g1=function(){if(!f){f=true;go()}};document.fonts.load('74px Lilita').then(g1,g1);setTimeout(g1,1500)}else go()}
paint();if(window.BUFFET)init();else flat();
})();
