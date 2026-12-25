const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// menu
const burger=$('.burger'),root=document.documentElement;
const menu=o=>{root.style.setProperty('--navtop',$('.top').getBoundingClientRect().bottom+'px');root.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);};
burger.addEventListener('click',()=>menu(!root.classList.contains('menu-open')));
$('#nav').addEventListener('click',e=>{if(e.target.closest('a[href]'))menu(false);});
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('menu-open')){menu(false);burger.focus();}});
matchMedia('(min-width:1081px)').addEventListener('change',()=>menu(false));
// the run leaves the hero, and one pipe turns off to feed each photo
const feed=$('#feed'),svg=$('#feedpipes'),figs=$$('#feed figure'),calm=matchMedia('(prefers-reduced-motion:reduce)');let runs=[];
const COATS=[['#6a737b',1],['#a9b2b9',.74],['#dfe4e8',.36],['#fff',.13]];
function lay(){
  const b=feed.getBoundingClientRect(),phone=innerWidth<821,gap=phone?11:15,x0=phone?28:parseFloat(getComputedStyle($('.hero-copy')).left)+14,NS='http://www.w3.org/2000/svg';
  svg.innerHTML='';runs=figs.map((f,i)=>{
    const p=f.firstElementChild.getBoundingClientRect(),l=p.left-b.left,t=p.top-b.top,x=x0+(phone?2-i:i)*gap,y=phone?t+p.height*.5:t*.42+(2-i)*gap;
    const P=phone?[[x,-2],[x,y],[l+3,y]]:[[x,-2],[x,y],[l+p.width/2,y],[l+p.width/2,t+3]];
    const d=rack(P,1,0,phone?20:55-i*gap)[0],g=document.createElementNS(NS,'g');
    const all=COATS.map(([c,w])=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',d);e.setAttribute('fill','none');e.setAttribute('stroke',c);e.setAttribute('stroke-width',(phone?8:11)*w);g.append(e);return e;});
    svg.append(g);const len=all[0].getTotalLength();all.forEach(e=>{e.style.strokeDasharray=len+' '+len;});
    return{f,all,len,end:phone?y:t};
  });draw();
}
function draw(){
  const top=feed.getBoundingClientRect().top,v=innerHeight*.86-top,phone=innerWidth<821;
  runs.forEach((r,i)=>{
    const p=calm.matches?1:Math.max(0,Math.min(1,phone?(v+80)/(r.end+80):(v-i*70)/(r.end+110)));
    r.all.forEach(e=>e.style.strokeDashoffset=r.len*(1-p));r.f.classList.toggle('on',p>=1);
  });
}
let q=0;addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;draw();});},{passive:true});
new ResizeObserver(lay).observe(feed);
// is the office open right now, in Wilmington?
function clock(){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',hour:'numeric',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const h=+p.hour%24,m=h*60+ +p.minute,week=!/^S/.test(p.weekday),t=(h%12||12)+':'+p.minute+(h<12?'am':'pm');
  $('#now').textContent=`It’s ${p.weekday}, ${t} in Wilmington. `+(week&&m>=480&&m<1020?'That’s within our regular business hours.':'Emergency services are available during non-business hours.');
  $('.day .open').style.opacity=week?1:.28;return m;
}
const mins=clock();setInterval(()=>{$('#mark').style.left=clock()/14.4+'%';},30000);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){$('#mark').style.left=mins/14.4+'%';o.disconnect();}},{threshold:1}).observe($('.day'));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#done').textContent='This is a design preview. Please contact B. Graham Electrical Contractors at 910-399-7676.';});
