const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,B=document.body;
// the sheet
const rg=$('rg');let steel=null,touched=false,joined=false;
const word=v=>v<2?'Flat sheet':v<34?'First side going up':v<64?'Second side going up':v<98?'Lid closing':'Finished duct, air on';
function put(v,fromUser){v=Math.max(0,Math.min(100,v));if(fromUser)touched=true;if(v>96)v=100;rg.value=v;rg.style.setProperty('--p',v+'%');rg.setAttribute('aria-valuetext',word(v));steel?.set(v/100)}
function join(on){joined=on;$('fold').classList.toggle('off',on);$('air').classList.toggle('off',!on);if(on&&(document.activeElement===rg||document.activeElement===B))setTimeout(()=>{if(touched)$('hot').focus({preventScroll:true})},200);if(!on)temp(false)}
function temp(c){B.classList.toggle('cool',c);steel?.cool(c);for(const[b,v]of[[$('hot'),!c],[$('cold'),c]]){b.setAttribute('aria-checked',v);b.tabIndex=v?0:-1}}
rg.addEventListener('input',()=>put(+rg.value,true));
$('hot').onclick=()=>temp(false);$('cold').onclick=()=>temp(true);
$('air').addEventListener('keydown',e=>{if(/^Arrow/.test(e.key)&&e.target.getAttribute('role')==='radio'){e.preventDefault();const c=!B.classList.contains('cool');temp(c);$(c?'cold':'hot').focus()}});
$('un').onclick=()=>{put(0,true);rg.focus({preventScroll:true})};
const gl=$('gl');let d=null;
gl.addEventListener('pointerdown',e=>{d={x:e.clientX,v:+rg.value};gl.setPointerCapture(e.pointerId)});
gl.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;if(joined)steel?.yaw(Math.max(-.5,Math.min(.35,dx/innerWidth*1.6)));else if(Math.abs(dx)>4)put(d.v+Math.abs(dx)/Math.min(innerWidth*.45,420)*100*(d.v>50&&dx<0?-1:1),true)});
for(const ev of['pointerup','pointercancel'])gl.addEventListener(ev,()=>{d=null;steel?.yaw(0)});
try{steel=makeSteel(gl,{reduced:RM,onJoin:join});if(RM)put(55);else{steel.jump(0);setTimeout(()=>{if(!touched)put(55)},450)}}catch(e){B.classList.add('nogl');document.querySelector('.ctl').hidden=true}
// who to ask for
const S={Eddie:'manages residential and commercial service. He joined his father in 1981.',Greg:'specializes in new residential and commercial projects. He joined in 1986.',Tim:'concentrates on multi-family units and residential replacements. He joined in 1991.'};
const N=[['Repair or service at home','Eddie','I need heating or air conditioning service at my home.'],['Repair or service at my business','Eddie','I need heating or air conditioning service at my business.'],['A system for a new building','Greg','I am building new and need a heating and air system.'],['A replacement system at home','Tim','I would like to replace the system in my home.'],['Apartments or condos','Tim','I need heating and air for a multi-family property.']];
let cur=0;const nb=N.map(([t],i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.textContent=t;b.onclick=()=>pick(i);$('need').append(b);return b});
function pick(i){const same=N[cur][1]===N[i][1]&&$('nm').textContent;cur=i;const n=N[i][1];nb.forEach((b,k)=>{b.setAttribute('aria-checked',k===i);b.tabIndex=k===i?0:-1});if(!same){$('nm').innerHTML='<span>Ask for</span><span></span>';$('nm').lastChild.textContent=n;if(!RM)$('nm').lastChild.animate([{transform:'translateY(40%)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.23,1,.32,1)'})}$('wt').textContent=n+' '+S[n];$('wr').textContent='Write to '+n}
$('need').addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();pick((cur+k+N.length)%N.length);nb[cur].focus()}});pick(0);
$('wr').onclick=()=>{$('ta').value='For '+N[cur][1]+': '+N[cur][2]+' ';$('contact').scrollIntoView({behavior:RM?'auto':'smooth'});setTimeout(()=>$('ta').focus({preventScroll:true}),RM?0:700)};
// reviews
const Q=[['I’ve worked with them as a contractor and a homeowner and always have had such a great experience with them. They are fairly priced, prompt, professional and knowledgable.','Shaun Olsen'],['Brinson & Sons have been wonderful to work with. I can’t believe how fast they respond to calls and are able to fix things quickly.','Ruth Green'],['They immediately worked us into their schedule, came to our home within a couple days, and replaced some parts for us.','Jenelle Evans']];
let q=0;const qe=Q.map(([t,a])=>{const b=document.createElement('blockquote');b.innerHTML='<p class="big"></p><footer></footer>';b.firstChild.textContent='“'+t+'”';b.lastChild.textContent=a;$('stack').append(b);return b});
function show(i){q=i%Q.length;qe.forEach((e,k)=>{e.classList.toggle('cur',k===q);e.setAttribute('aria-hidden',k!==q)})}$('nx').onclick=()=>show(q+1);show(0);
$('f').addEventListener('submit',e=>{e.preventDefault();$('f').classList.add('sent');$('msg').hidden=false});
