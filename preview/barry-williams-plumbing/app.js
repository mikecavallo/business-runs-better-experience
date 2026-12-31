const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,tank=$('#tank'),gc=$('#gl'),fc=$('#fx'),c=fc.getContext('2d'),wash=$('.wash');
/* menu */
const menu=$('#menu'),nav=$('#nav'),setM=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setM(menu.getAttribute('aria-expanded')!=='true');nav.onclick=e=>{if(e.target.closest('a'))setM(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setM(false);menu.focus()}});
/* water */
const FS=`precision highp float;uniform vec2 r;uniform float t,f,b0,b1,d;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+1.),u.x),u.y);}
float q(vec2 p){float a=0.,w=.5;for(int i=0;i<3;i++){a+=w*n(p);p=p*2.03+7.1;w*=.5;}return a;}
void main(){vec2 p=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/r.y;vec3 o;float y=p.y;
if(y<b0+.06){float k=y/b0;vec2 s=vec2(p.x*2.4,y*1.7-d*.5);float a=q(s+n(s*1.6+vec2(t*.05,-d*.35))*1.4),e=n(vec2(p.x*9.,y*1.6-d*1.4))*.6+n(vec2(p.x*23.,y*2.6-d*2.))*.3;
o=mix(vec3(.24,.115,.028),vec3(.47,.255,.075),smoothstep(.2,.85,a*.75+k*.3));o+=vec3(.2,.11,.035)*smoothstep(.55,.8,e)*(.25+f*.6);
float ray=n(vec2((p.x-y*.45)*6.,t*.08))*.85;o+=vec3(.24,.14,.05)*smoothstep(.45,.8,ray)*(1.-k)*.7;}
else{float k=(y-b1)/(1.-b1);vec2 s=vec2(p.x*20.,y*30.-d*1.5);float a=0.;for(int i=0;i<3;i++){float z=t*.8+float(i)*2.1;s+=vec2(sin(s.y*1.1+z),cos(s.x*.9-z))*.75;a+=pow(.5+.5*sin(s.x+s.y*.6),9.);}a/=3.;
o=mix(vec3(.05,.42,.58),vec3(.46,.83,.9),clamp(k,0.,1.));o+=a*vec3(.5,.5,.42)*(.55+f*.4);
float dr=smoothstep(.55,.8,n(vec2(p.x*46.,y*3.-d*3.)))*f*(1.-k);o+=dr*.16;}
gl_FragColor=vec4(o,1);}`;
let gl=null,U={};try{gl=gc.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'})}catch(e){}
if(gl){const mk=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);return o},P=gl.createProgram();gl.attachShader(P,mk(35633,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'));gl.attachShader(P,mk(35632,FS));gl.linkProgram(P);
 if(gl.getProgramParameter(P,35714)){gl.useProgram(P);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,5126,false,0,0);for(const k of['r','t','f','b0','b1','d'])U[k]=gl.getUniformLocation(P,k)}else gl=null}
if(!gl)gc.remove();
let W,H,D,B0,S,res=.5;
function size(){const r=tank.getBoundingClientRect(),li=$('.tags li').getBoundingClientRect();W=r.width;H=r.height;B0=li.top-r.top;S=li.height;D=Math.min(devicePixelRatio||1,1.5);fc.width=W*D;fc.height=H*D;scale();if(!on)draw()}
function scale(){if(gl){gc.width=Math.max(2,W*res|0);gc.height=Math.max(2,H*res|0);gl.viewport(0,0,gc.width,gc.height)}}
/* grit. each kind settles in the beds the site says handle it */
const COL=[['#6b3f17','#8a5a2a','#4a2a0e'],['#c8481a','#e0672a','#9c3210'],['#dff27a','#eef9b4','#c6e04e']],STOP=[[2,2,2,3],[2,3,3],[0,0,0,1,1]],kinds=[true,true,true];
let g=[],n=[0,0,0,0],flow=0,dist=0,hold=false,burst=0,acc=0,last=0,on=false,vis=true,seen=true;
const em=$$('.tags em'),rnd=(a,b)=>a+Math.random()*(b-a);
function add(x,y,kind){const s=STOP[kind][Math.random()*STOP[kind].length|0];g.push({x,y,k:kind,s,q:B0+S*(s+rnd(.1,.85)),r:kind===2?rnd(1.6,2.8):rnd(1.6,kind?4.4:3.8),a:rnd(0,6),w:rnd(-2,2),v:rnd(.75,1.25),c:COL[kind][Math.random()*3|0],h:0,z:rnd(0,9)});if(g.length>1500){const i=g.findIndex(p=>p.h);g.splice(i<0?0:i,1)}}
function pick(){const a=[0,1,2].filter(i=>kinds[i]);return a.length?a[Math.random()*a.length|0]:-1}
function step(dt,t){const want=hold||burst>0?1:.12;burst-=dt;flow+=(want-flow)*Math.min(1,dt*2.2);dist+=dt*(.06+flow*.55);
 acc+=dt*(flow>.3?W*.13+40:W*.008)*flow;while(acc>1){acc--;const k=pick();if(k>=0)add(rnd(0,W),rnd(-30,0),k)}
 for(const p of g){if(p.h){p.h+=dt;continue}const bed=p.y>B0;p.y+=dt*p.v*(bed?26+flow*75:50+flow*230);p.x+=Math.sin(t*1.7+p.z)*dt*(bed?22:12);p.a+=p.w*dt;if(p.y>=p.q){p.h=.001;n[p.s]++;const e=em[p.s];e.textContent=n[p.s]+' caught';e.classList.add('on')}}
 g=g.filter(p=>p.h<14)}
function draw(){c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
 for(const p of g){c.globalAlpha=p.h?Math.min(1,(14-p.h)/3):1;c.save();c.translate(p.x,p.y);c.fillStyle=p.c;
  if(p.k===2){c.beginPath();c.arc(0,0,p.r,0,7);c.fill();c.globalAlpha*=.14;c.beginPath();c.arc(0,0,p.r*2.1,0,7);c.fill()}
  else{c.rotate(p.a);const r=p.r;c.beginPath();c.moveTo(-r,-r*.4);c.lineTo(r*.2,-r);c.lineTo(r,r*.1);c.lineTo(r*.3,r*.8);c.lineTo(-r*.7,r*.6);c.fill()}c.restore()}
 c.globalAlpha=1;wash.style.opacity=.3+flow*.6;
 if(gl){gl.uniform2f(U.r,gc.width,gc.height);gl.uniform1f(U.t,last/1000);gl.uniform1f(U.f,flow);gl.uniform1f(U.b0,B0/H);gl.uniform1f(U.b1,(B0+4*S)/H);gl.uniform1f(U.d,dist);gl.drawArrays(4,0,3)}}
let slow=0,cnt=0;
function loop(q){if(!on)return;const raw=q-last,dt=Math.min(.05,raw/1000);last=q;step(dt,q/1000);draw();if(raw<400){slow+=raw;if(++cnt===24){const m=slow/24;if(m>22&&res>.26){res=Math.max(.26,res*.72);scale()}cnt=slow=0}}requestAnimationFrame(loop)}
function go(){const w=vis&&seen&&!still;if(w&&!on){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!w)on=false}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(tank);document.addEventListener('visibilitychange',()=>{vis=!document.hidden;go()});
new ResizeObserver(size).observe(tank);size();
/* first view already has some grit in the beds */
for(let i=0;i<90;i++){const k=i%3;add(rnd(0,W),0,k);const p=g[g.length-1];if(i%3===0||Math.random()<.6){p.y=p.q;p.h=rnd(.1,6)}else p.y=rnd(0,B0)}
if(still){last=4000;draw()}
const pour=$('#pour'),stop=()=>{hold=false;pour.classList.remove('on')};
const run=()=>{if(still){for(let i=0;i<120;i++){const k=pick();if(k<0)break;add(rnd(0,W),0,k);const p=g[g.length-1];p.y=p.q;p.h=.1;n[p.s]++;em[p.s].textContent=n[p.s]+' caught';em[p.s].classList.add('on')}draw();return}burst=Math.max(burst,2.6)};
pour.addEventListener('pointerdown',()=>{hold=true;pour.classList.add('on')});for(const e of['pointerup','pointercancel','blur'])addEventListener(e,stop);pour.onclick=run;
$$('.kinds button').forEach(b=>b.onclick=()=>{const i=+b.dataset.k;kinds[i]=!kinds[i];b.setAttribute('aria-pressed',kinds[i])});
/* drop grit where you touch the water */
let dn=false;const drop=(e,m)=>{const r=tank.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(y>B0||still)return;for(let i=0;i<m;i++){const k=pick();if(k>=0)add(x+rnd(-26,26),y+rnd(-20,20),k)}};
tank.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;dn=true;drop(e,16)});tank.addEventListener('pointermove',e=>{if(e.target.closest('a,button'))return;if(dn)drop(e,6);else if(e.pointerType==='mouse'&&Math.random()<.3)drop(e,1)});addEventListener('pointerup',()=>dn=false);addEventListener('pointercancel',()=>dn=false);
/* the glass column follows the five stages */
const tube=$('.tube'),li=$$('.stages li'),sg=$$('.tube .s');
function core(){const m=innerHeight*.5,a=li[0].getBoundingClientRect().top,b=li[4].getBoundingClientRect().bottom,p=Math.max(0,Math.min(1,(m-a)/(b-a)));tube.style.setProperty('--p',p*100+'%');sg.forEach((s,i)=>s.classList.toggle('on',p*5>=i-.02))}
addEventListener('scroll',core,{passive:true});addEventListener('resize',core);core();
/* preview-only form */
$('#form').onsubmit=e=>{e.preventDefault();$('#st').textContent=$('#n').value.trim()&&$('#e').value.trim()?'Looks good. This is a preview, so nothing was sent.':'Please fill in your name and a phone number or email.'};
window.__s=()=>({g:g.length,n,flow,res,on});
