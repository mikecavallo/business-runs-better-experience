const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const menu=$('#menu'),nav=$('#nav'),setM=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setM(menu.getAttribute('aria-expanded')!=='true');nav.onclick=e=>{if(e.target.closest('a'))setM(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setM(false);menu.focus()}});
/* where each cut-out sits in the 1500 x 1080 picture: left, top, width, height */
const P=/*POS*/{"g_fall":[20,12,1460,1020],"g_spring":[20,12,1460,1020],"g_summer":[20,12,1460,1020],"g_winter":[20,77,1460,955],"h_apartment":[197,0,1282,961],"h_double":[160,190,1319,710],"h_house":[251,80,1227,773],"h_single":[215,244,1261,580],"p_bike":[670,749,266,141],"p_boxes":[364,602,467,214],"p_chairs":[219,571,334,161],"p_fir":[594,573,390,285],"p_garden":[131,668,358,150],"p_grill":[726,692,219,144],"p_pool":[703,793,224,112],"p_pots":[473,638,350,157],"p_pumpkins":[457,689,317,128],"p_swing":[233,232,435,381]}/*END*/;
const scene=$('#scene'),r=$('#r'),mo=$('#mo'),el={};let kind='house',gone=false,timer=0;
const S=['summer','fall','winter','spring'],season=m=>S[Math.floor((m%12)/3)];
/* what turns up in the yard, back to front, and in which months */
const yard=[['swing',m=>m>7],['pots',m=>m>0],['chairs',m=>m>1],['boxes',m=>m<1],['grill',m=>m>2&&season(m)!=='winter'],['fir',m=>season(m)==='winter'],['pumpkins',m=>season(m)==='fall'],['bike',m=>m>4&&season(m)!=='summer'],['pool',m=>season(m)==='summer'&&m>0],['garden',m=>m>8&&season(m)!=='winter']];
function add(n,c){const i=new Image,[x,y,w,h]=P[n];i.src=`assets/${n}.webp`;i.alt='';i.className=c;i.style.cssText=`left:${x/15}%;top:${y/10.8}%;width:${w/15}%;height:${h/10.8}%`;scene.append(i);el[n]=i}
S.forEach(s=>add('g_'+s,'g'));['house','apartment','single','double'].forEach(k=>add('h_'+k,'h'));yard.forEach(y=>add('p_'+y[0],'p'));
function show(){const m=+r.value,s=season(m);document.body.dataset.s=s;S.forEach(q=>el['g_'+q].classList.toggle('on',q===s));for(const k of['house','apartment','single','double'])el['h_'+k].classList.toggle('on',k===kind);
 for(const[n,f]of yard)el['p_'+n].classList.toggle('on',gone?n==='boxes':f(m));
 mo.textContent=gone?'Moving day':m?'Month '+m:'Move-in day';r.setAttribute('aria-valuetext',mo.textContent+', '+s)}
const stop=()=>{clearInterval(timer);timer=0};
r.addEventListener('input',()=>{stop();gone=false;show()});
const dark=$('#dark'),night=$('#night');let seen=false;const lamp=()=>{if(seen)dark.src=`assets/n_${kind}.webp`};
$$('#kinds button').forEach(b=>b.onclick=()=>{kind=b.dataset.k;$$('#kinds button').forEach(x=>x.setAttribute('aria-pressed',x===b));show();lamp()});
const notice=$('#notice');notice.onclick=()=>{stop();gone=!gone;show();notice.textContent=gone?'Move back in':'Give 30 days’ notice'};r.addEventListener('input',()=>notice.textContent='Give 30 days’ notice');
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){seen=true;lamp();o.disconnect()}},{rootMargin:'900px'}).observe(night);
new IntersectionObserver(e=>night.classList.toggle('lit',e[0].isIntersecting),{threshold:.45}).observe(night);
/* first visit: move in, then let four months go by */
if(still)show();else{r.value=0;show();Promise.all([el.g_summer,el.h_house,el.p_boxes].map(i=>i.decode().catch(()=>0))).then(()=>{timer=setInterval(()=>{r.value=+r.value+1;show();if(+r.value>=4)stop()},900)})}
$$('[data-sub]').forEach(a=>a.addEventListener('click',()=>$('#s').value=a.dataset.sub));
$('#form').onsubmit=e=>{e.preventDefault();$('#st').textContent=['#n','#p','#m'].every(q=>$(q).value.trim())?'Looks good. This is a preview, so nothing was sent.':'Please fill in your name, phone number and message.'};
