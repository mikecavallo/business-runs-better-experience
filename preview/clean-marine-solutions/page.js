const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const burger=$('.burger'),menu=o=>{root.style.setProperty('--navtop',$('.top').getBoundingClientRect().bottom+'px');root.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);};
burger.addEventListener('click',()=>menu(!root.classList.contains('menu-open')));
$('#nav').addEventListener('click',e=>{if(e.target.closest('a[href]'))menu(false);});
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('menu-open')){menu(false);burger.focus();}});
matchMedia('(min-width:1121px)').addEventListener('change',()=>menu(false));
// find a part on the machine
const rig=$('#rig'),mac=$('.machine'),parts=$$('.parts button');let held=null;
function show(b){
  rig.classList.toggle('picked',!!b);parts.forEach(p=>p.setAttribute('aria-pressed',p===b));
  if(!b){mac.style.setProperty('--r','120%');$('#partname').textContent='Pick a part to find it';return;}
  const[x,y,r]=b.dataset.p.split(',').map(Number),far=Math.hypot(Math.max(x,438-x),Math.max(y,635-y));
  mac.style.setProperty('--x',x/4.38+'%');mac.style.setProperty('--y',y/6.35+'%');mac.style.setProperty('--r',r/far*100+'%');mac.style.setProperty('--d',r*2/4.38);
  $('#partname').textContent=b.textContent;
}
parts.forEach(b=>{b.addEventListener('click',()=>{held=held===b?null:b;show(held);});
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(b);});b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')show(held);});});
show(null);
// the tray turns as you pass it
const dish=$('.dish'),calm=matchMedia('(prefers-reduced-motion:reduce)');let q=0;
const turn=()=>{q=0;const r=dish.getBoundingClientRect();if(!calm.matches&&r.bottom>-50&&r.top<innerHeight+50)dish.style.setProperty('--turn',((r.top+r.height/2)/innerHeight-.5)*-46+'deg');};
addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(turn);},{passive:true});turn();
// each field you fill clears more of the water
const form=$('#form'),fields=[...form.querySelectorAll('input,textarea')];
form.addEventListener('input',()=>$('#contact').style.setProperty('--fill',fields.filter(f=>f.value.trim()).length/3));
form.addEventListener('submit',e=>{e.preventDefault();$('#done').textContent='This is a design preview. Please contact Clean Marine Solutions at (910) 617-8018.';});
