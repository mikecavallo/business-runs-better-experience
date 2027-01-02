(function(){
'use strict';
var G={d:{r:2000/1450,vp:3.4/8.45,x:[4.45,3.8125,3.175,2.5375,1.9],a:.45},p:{r:1100/1500,vp:2.25/5.3,x:[2.62,2.2275,1.835,1.4425,1.05],a:.5}};
var F=[{n:'Oak floor',s:'Oak',add:'Add the oak floor',cap:'Oak underfoot, laid in a herringbone.',d:[.40,.90],p:[.42,.86]},
{n:'Paneling',s:'Paneling',add:'Add the paneling',cap:'Paneled walls and crown molding.',d:[.42,.52],p:[.42,.52]},
{n:'Built-ins',s:'Built-ins',add:'Add the built-ins',cap:'Shelves built into the wall.',d:[.19,.50],p:[.24,.50]},
{n:'Marble, brass and lamplight',s:'Marble',add:'Add the marble',cap:'Evening. Smaller room, more in it.',d:[.36,.52],p:[.40,.52]}];
var $=function(i){return document.getElementById(i)},stage=$('stage'),frame=$('frame'),spot=$('spot'),next=$('next'),back=$('back'),cap=$('cap'),knob=$('knob'),fill=$('fill'),line=$('line'),root=$('room');
var still=matchMedia('(prefers-reduced-motion:reduce)'),mq=matchMedia('(max-width:819px),(max-width:1100px) and (orientation:portrait)'),K,g,P,Wl,Q,C,ok,t=0,goal=0,raf=0,drag=false;
$('feats').textContent='';
var dots=[0,1,2,3,4].map(function(i){var li=document.createElement('li'),b=document.createElement('button');b.type='button';var nm=i?F[i-1].n:'Plain room';b.setAttribute('aria-label',nm);b.innerHTML='<span class="l">'+nm+'</span><span class="s">'+(i?F[i-1].s:'Plain')+'</span>';b.onclick=function(e){if(!e.detail)go(i)};li.appendChild(b);$('feats').appendChild(li);return b});
function load(){K=mq.matches?'p':'d';g=G[K];frame.textContent='';P=[];Wl=[];ok=[];
 for(var i=0;i<5;i++)['p','w'].forEach(function(c){var m=new Image();m.className=c;m.alt='';m.decoding='async';m.style.opacity=0;(c=='p'?P:Wl)[i]=m;if(c=='w')m.style.transformOrigin=(g.vp/1.25*100)+'% 50%';frame.appendChild(m)});
[['q','p'],['c','p']].forEach(function(a,i){var m=new Image();m.className=a[1];m.alt='';m.decoding='async';m.style.opacity=0;if(i)C=m;else Q=m;frame.insertBefore(m,P[4])});
 var k=K,step=function(i){if(k!=K||i>4)return;var n=0,d=function(){if(++n==(i==4?4:2)){ok[i]=true;draw();kick();if(!i)[1,2,3,4].forEach(step)}};[P[i],Wl[i]].concat(i==4?[Q,C]:[]).forEach(function(m,j){m.onload=function(){(m.decode?m.decode():Promise.resolve()).then(d,d)};m.src='assets/'+k+'-'+'rwqc'.charAt(j)+i+'.webp'})};
 step(0);size();draw()}
function size(){var w=stage.clientWidth,h=stage.clientHeight,fw=Math.max(w,h*g.r),fh=fw/g.r;frame.style.width=fw+'px';frame.style.height=fh+'px';frame.style.left=-(fw-w)*(K=='d'?.5:.55)+'px';frame.style.top=-(fh-h)*(K=='d'?.62:.45)+'px';place()}
function ease(x){return x*x*(3-2*x)}
function draw(){var k=Math.min(3,Math.floor(t)),f=t-k,X=g.x[k]+(g.x[k+1]-g.x[k])*f,o=ease(f);
 for(var i=0;i<5;i++){var a=i==k?(f>=1?0:1):i==k+1?o:0;P[i].style.opacity=i==4?Math.max(0,Math.min(1,k==3?(f-.94)/.06:0)):a;Wl[i].style.opacity=a;if(a)Wl[i].style.transform='scaleX('+X/g.x[i]*.996+')'}

 var e=k==3?f:0,u=Math.max(0,Math.min(1,(e-.45)/.45)),z=1-Math.pow(1-u,3);Q.style.opacity=ease(Math.min(1,e/.7));C.style.opacity=u>0&&e<1?1:0;C.style.transform='translateX('+(z-1)*92+'%)';
 if(k==3){Wl[4].style.opacity=ease(Math.min(1,e/.7));if(e>=.7)Wl[3].style.opacity=0}root.classList.toggle('eve',e>.4);
 root.style.setProperty('--t',t.toFixed(3));var v=K=='d';fill.style.transform=(v?'scaleY(':'scaleX(')+t/4+')';knob.style.left=v?'':t*25+'%';knob.style.top=v?t*25+'%':''}
function words(){var i=goal;cap.textContent=i?F[i-1].cap:'Plenty of space. Not much in it yet.';next.textContent=i<4?F[i].add:'Start again';back.disabled=!i;
 knob.setAttribute('aria-valuenow',i);knob.setAttribute('aria-valuetext',i?F.slice(0,i).map(function(x){return x.n}).join(', '):'Plain room');
 dots.forEach(function(b,j){b.classList.toggle('on',j<=i);if(j==i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});place()}
function place(){var i=goal;spot.hidden=i>3||t!=goal||drag;if(i>3)return;var q=F[i][K],l=parseFloat(frame.style.left),tp=parseFloat(frame.style.top),w=stage.clientWidth;spot.lastChild.textContent=F[i].n;spot.setAttribute('aria-label',F[i].add);
 var hw=spot.offsetWidth/2+10;spot.style.left=Math.max(hw,Math.min(w-hw,l+q[0]*parseFloat(frame.style.width)))+'px';spot.style.top=Math.min(stage.clientHeight-34,tp+q[1]*parseFloat(frame.style.height))+'px'}
var last=0;
function have(i){return ok[i]}
function tick(n){raf=0;var dt=Math.min(50,n-(last||n-16));last=n;var s=goal>t?1:-1,to=t+s*dt/((s>0?t:t-.0001)>=3?1900:1150)*Math.max(1,Math.abs(goal-t));
 var nx=s>0?Math.min(4,Math.floor(t)+1):Math.ceil(t)-1;if(!have(nx)){last=0;return}
 if((goal-to)*s<=0)to=goal;t=to;draw();if(t!=goal)raf=requestAnimationFrame(tick);else{last=0;place()}}
function kick(){if(t!=goal&&!raf&&!drag)raf=requestAnimationFrame(tick)}
function go(i){goal=Math.max(0,Math.min(4,i));words();if(still.matches&&have(goal)){t=goal;draw();place()}else kick()}
next.onclick=function(){go(goal<4?goal+1:0)};back.onclick=function(){go(goal-1)};
spot.onclick=function(){go(goal+1);next.focus({preventScroll:true})};
knob.onkeydown=function(e){var k=e.key,d={ArrowRight:1,ArrowLeft:-1,ArrowUp:K=='d'?-1:1,ArrowDown:K=='d'?1:-1}[k];if(d)go(goal+d);else if(k=='Home')go(0);else if(k=='End')go(4);else return;e.preventDefault()};
function at(e){var r=knob.parentNode.getBoundingClientRect(),f=K=='d'?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width;return Math.max(0,Math.min(4,f*4))}
var px=0,moved=false;
line.addEventListener('pointerdown',function(e){if(e.button)return;px=K=='d'?e.clientY:e.clientX;moved=false;drag=true;line.setPointerCapture&&e.target==knob&&knob.setPointerCapture(e.pointerId)});
addEventListener('pointermove',function(e){if(!drag)return;if(!moved&&Math.abs((K=='d'?e.clientY:e.clientX)-px)<5)return;moved=true;var v=at(e);while(v>0&&!have(Math.ceil(v)))v=Math.ceil(v)-1;t=still.matches?Math.round(v):v;var i=Math.round(t);if(i!=goal){goal=i;words()}draw();place()});
function up(e){if(!drag)return;drag=false;if(moved)go(Math.round(t));else if(e.type=='pointerup'&&line.contains(e.target)&&e.target!=knob)go(Math.round(at(e)));place()}
addEventListener('pointerup',up);addEventListener('pointercancel',up);
var bg=document.querySelector('.burger'),nav=$('nav');bg.onclick=function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
document.addEventListener('keydown',function(e){if(e.key=='Escape'&&nav.classList.contains('open')){bg.onclick();bg.focus()}});
document.addEventListener('click',function(e){if(e.target.closest('[data-page]'))e.preventDefault()});
var picks=[].slice.call(document.querySelectorAll('.pick')),sum=$('sum');
function low(x){return /^HVAC/.test(x)?x:x.charAt(0).toLowerCase()+x.slice(1)}
function list(){return picks.filter(function(b){return b.getAttribute('aria-pressed')=='true'}).map(function(b){return b.textContent})}
picks.forEach(function(b){b.onclick=function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');var n=list().length;$('one').classList.toggle('has',n>0);sum.textContent=!n?'Nothing picked yet.':n==1?'1 job, one call.':n+' jobs, one call.'}});
$('put').onclick=function(){var l=list();$('msg').value=l.length?'I need help with:\n'+l.map(function(x){return '- '+low(x)}).join('\n')+'\n':'';$('contact').scrollIntoView();$('msg').focus({preventScroll:true})};
var tabs=[].slice.call(document.querySelectorAll('.tabs button')),ts=[].slice.call(document.querySelectorAll('.t'));
tabs.forEach(function(b){b.onclick=function(){tabs.forEach(function(x){x.setAttribute('aria-pressed',x==b)});ts.forEach(function(t){t.hidden=b.dataset.k!='all'&&t.dataset.r.split(' ').indexOf(b.dataset.k)<0})}});
if(mq.matches)tabs[3].onclick();
var lb=$('lb');document.querySelectorAll('.ph').forEach(function(b){b.onclick=function(){var s=b.firstChild,d=lb.firstChild;d.src=s.src;d.alt=s.alt;lb.showModal()}});lb.onclick=function(e){if(e.target.tagName!='IMG')lb.close()};
$('form').onsubmit=function(e){e.preventDefault();$('note').textContent='This is a design preview. Please contact The Novak Group at 704.777.3268.'};
nav.addEventListener('click',function(e){if(e.target.tagName=='A'&&nav.classList.contains('open'))bg.onclick()});
addEventListener('resize',size);mq.addEventListener('change',function(){load();size();draw()});
load();words();
var hands=false;['pointerdown','keydown'].forEach(function(n){addEventListener(n,function(){hands=true},true)});
if(!still.matches)(function first(){if(hands)return;if(have(1)&&!document.hidden)setTimeout(function(){if(!hands&&!goal)go(1)},800);else setTimeout(first,100)})();
if(document.fonts)document.fonts.ready.then(place);
window.__novak={go:go,get t(){return t},set t(v){t=v;goal=Math.round(v);draw()},ok:function(){return ok.filter(Boolean).length}};
})();
