(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
$$('[data-x]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
var bg=$('.burger'),mn=$('#menu');function menu(o){mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu'}
bg.addEventListener('click',function(){menu(!mn.classList.contains('open'))});mn.addEventListener('click',function(e){if(e.target.closest('a[href="#request"]'))menu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('open')){menu(false);bg.focus()}});
/* stick */
var yard=$('.yard'),rod=$('#rod'),line=$('.lineup'),trees=$$('.tree'),lv=$('#lv'),hit=$('#hit'),level=7,raf=0,last=null,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
trees.forEach(function(t){t.hi=+t.dataset.hi});
function cap(){if(innerWidth<900){yard.style.removeProperty('--cap');}
var m=0;trees.forEach(function(t){m=Math.max(m,t.offsetHeight-$('.print',t).offsetHeight)});
if(m)yard.style.setProperty('--cap',m+'px');trees.forEach(function(t){t.style.height='';t.style.marginBottom=(m-(t.offsetHeight-$('.print',t).offsetHeight))+'px'})}
function fmt(v){var w=Math.floor(v+.001),q=Math.round((v-w)*2);if(q===2){w++;q=0}return (q?(w?w:'')+'½':w)+'′'}
function pan(v){if(line.scrollWidth<=line.clientWidth+4)return;var p=[0],k=[0];trees.forEach(function(t,i){var c=t.offsetLeft+t.offsetWidth/2-line.clientWidth/2,h=t.hi+(i===3?-.12:i===4?.12:0);p.push(c);k.push(h)});p.push(p[p.length-1]);k.push(9);
for(var i=1;i<k.length;i++)if(v<=k[i]){var f=(v-k[i-1])/(k[i]-k[i-1]);line.scrollLeft=p[i-1]+(p[i]-p[i-1])*f;return}}
function set(v,opt){level=Math.max(0,Math.min(7,v));yard.style.setProperty('--lvl',level.toFixed(3));lv.textContent=fmt(level);
var r=Math.round(level*2)/2;rod.setAttribute('aria-valuenow',r);
var up=trees.filter(function(t){var u=level>=t.hi-.04;t.classList.toggle('up',u);return u}),top=up.length?up[up.length-1].hi:0,show=opt&&opt.only?[opt.only]:up.filter(function(t){return t.hi===top});
var key=show.map(function(t){return t.dataset.name}).join();rod.setAttribute('aria-valuetext',r+(r===1?' foot':' feet')+(key?'. '+key:''));
if(key!==last){last=key;hit.innerHTML='';(show.length?show:[null]).forEach(function(t){var p=document.createElement('p');p.className='hit';if(t){var b=document.createElement('b');b.textContent=t.dataset.name;p.appendChild(b);p.appendChild(document.createTextNode(t.dataset.ht+' '+t.dataset.price))}else p.textContent='Keep sliding. The first tree is 3-3.5′.';hit.appendChild(p)})}
if(!opt||!opt.still)pan(level)}
function go(v,opt){cancelAnimationFrame(raf);if(calm){set(v,opt);return}var a=level,t0=performance.now(),d=350+Math.abs(v-a)*190;(function f(n){var k=Math.min(1,Math.max(0,(n-t0)/d));set(a+(v-a)*(1-Math.pow(1-k,4)),k===1?opt:null);if(k<1)raf=requestAnimationFrame(f)})(t0)}
var drag=false,touched=false;function at(e){var b=rod.getBoundingClientRect();return(b.bottom-e.clientY)/b.height*7}
rod.addEventListener('pointerdown',function(e){if(e.button)return;touched=drag=true;rod.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);set(at(e));rod.focus({preventScroll:true});e.preventDefault()});
rod.addEventListener('pointermove',function(e){if(drag)set(at(e))});['pointerup','pointercancel'].forEach(function(n){rod.addEventListener(n,function(){drag=false})});
rod.addEventListener('keydown',function(e){var r=Math.round(level*2)/2,m={ArrowUp:r+.5,ArrowRight:r+.5,ArrowDown:r-.5,ArrowLeft:r-.5,PageUp:r+1,PageDown:r-1,Home:0,End:7}[e.key];if(m===undefined)return;e.preventDefault();touched=true;cancelAnimationFrame(raf);set(m)});
/* ask list */
var asked=[],msg=$('#f-msg'),auto='',cart=$('.cart');
trees.forEach(function(t){$('.print',t).addEventListener('click',function(){touched=true;go(t.hi,{only:t})});
$('.ask',t).addEventListener('click',function(){var i=asked.indexOf(t),on=i<0;on?asked.push(t):asked.splice(i,1);this.setAttribute('aria-pressed',on);this.textContent=on?'Added':'Ask about this';cap();
var txt=asked.length?'I’d like to ask about:\n'+asked.map(function(x){return'- '+x.dataset.name+', '+x.dataset.ht+' '+x.dataset.price}).join('\n')+'\n':'';msg.value=auto&&msg.value.indexOf(auto)>=0?msg.value.replace(auto,function(){return txt}):txt+msg.value;auto=txt;
cart.hidden=!asked.length;$('a',cart).textContent=asked.length+(asked.length===1?' tree':' trees')+' added. Go to Request Info'})});
$('#send').addEventListener('click',function(){$('.said').textContent='This is a design preview. Please contact Old Courthouse Nursery at (910) 293-9374.'});
/* hours */
var ck=$('#clock');function hr(){var v=+ck.value,h=Math.floor(v/60),m=v%60,s=(h%12||12)+':'+(m<10?'0':'')+m+(h<12?'am':'pm'),t=v>=450&&v<720||v>=780&&v<990?'Within business hours':v>=720&&v<780?'Between 12:00pm and 1:00pm, outside business hours':'Outside business hours';$('#tm').textContent=s;$('#st').textContent=t;ck.setAttribute('aria-valuetext',s+', '+t)}ck.addEventListener('input',hr);hr();
cap();addEventListener('resize',function(){cap();set(level)});addEventListener('load',cap);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(cap);
if(calm||!('IntersectionObserver'in window)){set(5);return}
set(1);var io=new IntersectionObserver(function(x){if(x[0].isIntersecting){io.disconnect();if(!touched)go(5)}},{threshold:.45});io.observe($('.rodwrap'));
})();
