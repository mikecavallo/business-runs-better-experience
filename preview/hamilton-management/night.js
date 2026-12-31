const S=[["Strategic planning", "Clarifying vision and intent, connecting strategic intent to organizational performance."], ["Executive development", "Executive coaching, team and individual assessments, executive development and succession planning."], ["Executive search and outplacement", "Getting the right people on your team, and treating those who don’t fit with respect during transitions."], ["Organizational performance and sales and service management", "Making sure your people are in the right places, doing the right things."], ["Compensation consulting", "Total compensation audits, job valuation and salary budgeting and administration, incentive plan design, executive and director compensation plan design."], ["Human resources consulting", "Making sure your HR practices are efficient and effective. HR area audits, policy and practice consulting in all HR areas."], ["Individual and team assessments and development planning", "We have the processes and the smart tools, including personal profiles and 360 assessments."], ["Training and development", "Custom and adapted needs based training programs: needs assessments, program development and delivery, trainer training."], ["Business transition management", "Change planning and management. Buy/sell, turnaround, culture change."]];
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lit=$$('.lit'),rooms=$$('.room'),say=$('#say'),next=$('#next'),hero=$('.hero'),off=new Set();
// stars come out as the lights go down
const cv=$('#stars'),cx=cv.getContext('2d');let st=[];
(function(){let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<230;i++)st.push([r(),Math.pow(r(),1.25)*.56,.35+Math.pow(r(),4)*1.5,r()])})();
function stars(){const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,2);cv.width=w*d;cv.height=h*d;cx.scale(d,d);for(const[x,y,z,a]of st){if(x>.425&&y>.235)continue;if(x>.12&&x<.42&&y>.37)continue;if(x<.07&&y>.42)continue;cx.globalAlpha=(.35+a*.65)*(1-y*1.1);cx.fillStyle=a>.8?'#ffe9c9':'#dbe8ff';cx.beginPath();cx.arc(x*w,y*h,z,0,7);cx.fill()}}
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(stars,150)});stars();
function show(h){say.classList.remove('in');void say.offsetWidth;say.innerHTML=h;say.classList.add('in')}
function paint(){lit.forEach((e,i)=>e.classList.toggle('off',off.has(i)));rooms.forEach((b,i)=>{const o=off.has(i);b.setAttribute('aria-pressed',o);b.setAttribute('aria-label',(o?'Turn on the light: ':'Turn out the light: ')+S[i][0].toLowerCase())});cv.style.opacity=.12+.88*off.size/9;hero.classList.toggle('asleep',off.size==9);next.textContent=off.size==9?'Turn them all back on':off.size?'Turn out another':'Turn out a light'}
function flip(i){change(i);if(innerWidth<900)say.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})}
function change(i){if(off.has(i)){off.delete(i);paint();show(`<h2>${S[i][0]}</h2><p>${S[i][1]}</p>`);return}off.add(i);paint();
 if(off.size==9)show(`<h2>${S[i][0]}</h2><p>${S[i][1]}</p><span class="sr">Good night. All nine lights are out.</span>`);else show(`<h2>${S[i][0]}</h2><p>${S[i][1]}</p>`)}
rooms.forEach((b,i)=>{b.addEventListener('click',()=>flip(i));b.addEventListener('pointerenter',e=>lit[i].classList.toggle('hot',e.pointerType=='mouse'));b.addEventListener('focus',()=>lit[i].classList.toggle('hot',b.matches(':focus-visible')));for(const e of['pointerleave','blur'])b.addEventListener(e,()=>lit[i].classList.remove('hot'))});
next.addEventListener('click',()=>{if(off.size==9){off.clear();paint();show('<p class="ask">Nine lights are on again. Pick a room to turn one out.</p>');return}const o=[4,0,8,2,6,1,5,3,7].find(i=>!off.has(i));flip(o)});
paint();
// services
const li=$$('#list>li'),pics=$$('#stage img');
li.forEach((l,i)=>l.querySelector('button').addEventListener('click',()=>{const was=l.classList.contains('on')&&innerWidth<900;li.forEach((m,j)=>{const o=j==i&&!was;m.classList.toggle('on',o);m.querySelector('button').setAttribute('aria-expanded',o)});pics.forEach((p,j)=>p.classList.toggle('on',j==i))}));
// menu, notes, preview form
const mb=$('#mb'),menu=$('#menu'),toast=$('#toast');let tt;
function shut(){menu.classList.remove('open');mb.setAttribute('aria-expanded','false')}
mb.addEventListener('click',()=>mb.setAttribute('aria-expanded',menu.classList.toggle('open')));
addEventListener('keydown',e=>{if(e.key=='Escape'){shut()}});
menu.addEventListener('click',shut);
$$('.stay').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if('blog'in a.dataset){toast.textContent='The blog is not part of this one page preview.';toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),3500)}else scrollTo({top:0,behavior:RM?'auto':'smooth'})}));
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#note').textContent='This is a design preview. Please contact Hamilton Management Consulting at 919-882-6500.'});
