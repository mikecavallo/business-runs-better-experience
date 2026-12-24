(function(){
const $=s=>document.getElementById(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const I=[
 {k:'sprinkler',n:'Sprinklers',t:'Sprinkler testing and inspections, for commercial buildings and homes.',a:'A chrome sprinkler head on a ceiling'},
 {k:'pump',n:'Fire pumps',t:'Fire pump testing, with training from Oklahoma State University.',a:'A red fire pump and motor on a concrete base'},
 {k:'back',n:'Backflow',t:'Backflow testing. We’re certified in North and South Carolina.',a:'A red backflow assembly with two handwheel valves'},
 {k:'alarm',n:'Fire alarms',t:'Fire alarm testing and inspections.',a:'A red fire alarm horn above a pull station'},
 {k:'ext',n:'Extinguishers',t:'Fire extinguisher inspections and service.',a:'A red fire extinguisher on a wall'},
 {k:'exit',n:'Exit lighting',t:'Exit and emergency lighting, tested and serviced.',a:'An emergency light above an exit sign'}];
const TICK='<i><svg viewBox="0 0 22 22" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11.500l3.500 3.500L16 8"/></svg></i>';
const hero=$('hero'),cv=$('gl');let dark=false,found=new Set();
$('items').innerHTML=I.map((x,i)=>`<li><button type="button" data-i="${i}" aria-label="${x.n}, not found yet">${TICK}${x.n}</button></li>`).join('');
$('spots').innerHTML=I.map(x=>'<div class="spot"></div>').join('');
$('rows').innerHTML=I.map(x=>`<li><b>${x.n}</b><span>Not found yet</span></li>`).join('');
$('strip').innerHTML=I.map(x=>`<article><img src="assets/${x.k}.webp" width="1400" height="1120" loading="lazy" alt="${x.a}"><h3>${x.n}</h3><p>${x.t}</p></article>`).join('');
const btn=[...$('items').querySelectorAll('button')],spots=[...$('spots').children],rows=[...$('rows').children];
const touch=matchMedia('(pointer:coarse)').matches,HINT=touch?'Tap or drag to point your flashlight.':'Move your flashlight around the hallway.';

/* view: where the picture sits in the hero */
const P={d:{w:2200,h:1300,ax:0,p:{sprinkler:[.4743,.2184,.03],alarm:[.8613,.5688,.034],ext:[.6233,.5434,.05],exit:[.4811,.4178,.035],pump:[.7865,.6085,.062],back:[.7763,.5,.05]}},
 m:{w:1560,h:1800,ax:.56,p:{sprinkler:[.3814,.3445,.022],alarm:[.8299,.5615,.024],ext:[.5945,.5474,.032],exit:[.4287,.4672,.022],pump:[.7886,.5877,.04],back:[.7853,.52,.034]}}};
let V=null,W=1,H=1,view={x:0,y:0,w:1,h:1},pan=0,panT=0,lx=.6,ly=.5,tx=.6,ty=.5,near=-1,since=0,idle=true;
const kind=()=>matchMedia('(max-width:800px),(max-width:1100px) and (orientation:portrait)').matches?'m':'d';
function size(){W=hero.clientWidth;H=hero.clientHeight;const d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*d);cv.height=Math.round(H*d);place()}
function place(){if(!V)return;const s=Math.max(W/V.w,H/V.h)*(V.ax?1:1.03),w=V.w*s,h=V.h*s,ex=w-W,ey=h-H;
 const mid=V.ax?ex*Math.min(1,Math.max(0,(V.ax*w-W/2)/Math.max(ex,1))):ex/2;
 view={w,h,x:-Math.min(ex,Math.max(0,mid+pan*(V.ax?w:14))),y:-ey/2};
 if(!G){hero.style.backgroundImage=`url(assets/still${V.ax?'-m':''}${dark?'-dark':''}.webp)`;hero.style.backgroundSize=`${w}px ${h}px`;hero.style.backgroundPosition=`${view.x}px ${view.y}px`}
 I.forEach((x,i)=>{const q=V.p[x.k],e=spots[i];e.style.transform=`translate(${view.x+q[0]*w}px,${view.y+q[1]*h}px)`;e.style.setProperty('--s',Math.max(38,q[2]*2.3*h)+'px')})}
function find(i,say=true){if(!found.has(i)){found.add(i);btn[i].classList.add('f');btn[i].setAttribute('aria-label',I[i].n+', found');spots[i].classList.add('f');rows[i].classList.add('f');rows[i].lastChild.textContent='Found'}
 const n=found.size;if(say)$('cap').textContent=I[i].t;
 $('ttl').textContent=n===6?'You found all six':n?`${n} of 6 found`:'Find six things we test';
 $('see').hidden=n<6;hero.classList.toggle('all',n===6);if(n===6)$('cap').textContent='On a real visit we test each one and e-mail you the report.';
 $('note').textContent=n===6?'Sample only. A real report lists the result of every test.':'Sample only. Cut the power at the top of the page to find the rest.'}
function power(off,focus){dark=off;hero.classList.toggle('dark',off);if(off){idle=true;if(!found.size)$('cap').textContent=HINT;tx=lx=V===P.m?.56:.62;ty=ly=.52;if(focus)$('ttl').focus({preventScroll:true})}else{panT=0;if(focus)$('cut').focus({preventScroll:true})}kick()}
$('cut').onclick=e=>power(true,e.detail===0);$('back').onclick=e=>power(false,e.detail===0);
btn.forEach((b,i)=>b.onclick=()=>{const q=V?V.p[I[i].k]:0;idle=false;if(q){tx=q[0];ty=q[1];follow()}find(i);kick()});
function follow(){if(V&&V.ax)panT=Math.max(-.4,Math.min(.4,(tx-V.ax)*.95))}
function aim(e){if(!dark)return;const r=hero.getBoundingClientRect();idle=false;tx=(e.clientX-r.left-view.x)/view.w;ty=(e.clientY-r.top-view.y)/view.h;kick()}
let down=false,sx=0,sp=0;
cv.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;aim(e)});
hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){aim(e);if(V&&!V.ax)panT=(e.clientX/W-.5)}else if(down)aim(e)});
addEventListener('pointerup',()=>{if(down&&V&&V.ax)follow();down=false});addEventListener('pointercancel',()=>down=false);

/* light passes, mixed on the graphics card */
const VS='attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D A,B,C,D;uniform vec4 v;uniform vec2 r,l;uniform vec4 k;uniform float t;
vec3 g(sampler2D s,vec2 p,float m){return pow(texture2D(s,p).rgb,vec3(2.2))*m;}
float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 p=(u*r-v.xy)/v.zw;vec2 q=(p-l)*vec2(v.z/v.w,1.);float d=length(q)/k.w;
float c=smoothstep(1.,.62,d)*(.62+.55*exp(-d*d*5.))+.10*smoothstep(1.02,.93,d)*smoothstep(.8,.93,d)+.035*exp(-d*.7);
vec3 x=g(A,p,3.)*k.x*1.28+g(B,p,2.)*k.y*.72+g(C,p,1.5)*1.1+g(D,p,1.2)*c*k.z*2.5;
x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);x=pow(clamp(x,0.,1.),vec3(1./2.2));x+=(n(gl_FragCoord.xy+t)-.5)/110.;gl_FragColor=vec4(x,1.);}`;
let G=null,U={},day=1,em=0,to=0,raf=0,last=0,seen=true;
function init(tex){const gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 'ABCDvrlkt'.split('').forEach(n=>U[n]=gl.getUniformLocation(pr,n));
 Promise.all(tex.map((s,i)=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);for(const[x,y]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,x,y);gl.uniform1i(U['ABCD'[i]],i);ok()};m.onerror=no;m.src='data:image/webp;base64,'+s}))).then(()=>{G=gl;hero.classList.add('gl');kick()}).catch(()=>{})}
cv.addEventListener('webglcontextlost',()=>{G=null;hero.classList.remove('gl')});
function draw(now){raf=0;if(!seen)return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;const E=(s)=>RM?1:1-Math.exp(-dt*s);
 day+=((dark?0:1)-day)*E(dark?13:4.5);em+=((dark&&(day<.05||RM)?1:0)-em)*E(dark?4:12);to+=((dark&&(em>.5||RM)?1:0)-to)*E(6);
 if(dark&&idle&&!RM){tx=(V.ax?.56:.62)+Math.sin(now/1900)*.07;ty=.52+Math.sin(now/1300)*.03}
 lx+=(tx-lx)*E(11);ly+=(ty-ly)*E(11);pan+=(panT*(V.ax?1:1)-pan)*E(4);place();
 if(G){G.viewport(0,0,cv.width,cv.height);const s=cv.width/W;G.uniform4f(U.v,view.x*s,view.y*s,view.w*s,view.h*s);G.uniform2f(U.r,cv.width,cv.height);G.uniform2f(U.l,lx,ly);G.uniform4f(U.k,day,em,to,V.ax?.13:.2);G.uniform1f(U.t,RM?0:now%997);G.drawArrays(G.TRIANGLES,0,3)}
 if(dark&&to>.6&&!idle){let b=-1,bd=1e9;I.forEach((x,i)=>{const q=V.p[x.k],d=Math.hypot((q[0]-lx)*V.w/V.h,q[1]-ly);if(d<bd){bd=d;b=i}});if(bd>(V.ax?.045:.062))b=-1;if(b!==near){near=b;since=now}else if(b>=0&&now-since>220&&(!found.has(b)||$('cap').dataset.i!=b)&&found.size<6){$('cap').dataset.i=b;find(b)}}
 const still=!dark&&Math.abs(day-1)<.002&&em<.002&&Math.abs(panT-pan)<.0005;if(!still)raf=requestAnimationFrame(draw)}
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(draw)}}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)kick()}).observe(hero);
function start(){const k=kind();if(V===P[k])return size();V=P[k];hero.classList.remove('gl');G=null;size();const go=()=>{const c=$('gl');if(window.TEX&&window.TEX[k])init(window.TEX[k])};if(window.TEX&&window.TEX[k])return go();const s=document.createElement('script');s.src=`assets/hall-${k}.js`;s.onload=go;document.body.append(s)}
start();addEventListener('resize',()=>{start();kick()});if(document.fonts)document.fonts.ready.then(place);

/* report */
const B=['School','Hospital','Office','Industrial plant','Home'];$('pick').innerHTML=B.map(b=>`<button type="button" aria-pressed="false">${b}</button>`).join('');
const pk=[...$('pick').children],pick=i=>{pk.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('bld').textContent=B[i]};pk.forEach((b,i)=>b.onclick=()=>pick(i));pick(0);
$('note').textContent='Sample only. Cut the power at the top of the page to find all six.';

/* picture strip */
const st=$('strip'),step=()=>st.children[1].offsetLeft-st.children[0].offsetLeft,ends=()=>{$('prev').disabled=st.scrollLeft<8;$('next').disabled=st.scrollLeft>st.scrollWidth-st.clientWidth-8};
const mv=d=>st.scrollBy({left:d*step(),behavior:RM?'auto':'smooth'});$('prev').onclick=()=>mv(-1);$('next').onclick=()=>mv(1);st.addEventListener('scroll',ends,{passive:true});ends();
let dg=null;st.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){dg={x:e.clientX,s:st.scrollLeft,v:0,l:e.clientX};st.setPointerCapture(e.pointerId)}});
st.addEventListener('pointermove',e=>{if(!dg)return;st.classList.add('drag');dg.v=e.clientX-dg.l;dg.l=e.clientX;st.scrollLeft=dg.s-(e.clientX-dg.x)});
const drop=()=>{if(!dg)return;const w=step(),t=Math.round((st.scrollLeft-dg.v*6)/w)*w;dg=null;st.scrollTo({left:t,behavior:RM?'auto':'smooth'});setTimeout(()=>st.classList.remove('drag'),RM?0:450)};st.addEventListener('pointerup',drop);st.addEventListener('pointercancel',drop);
$('f').onsubmit=e=>{e.preventDefault();$('msg').hidden=false;$('f').classList.add('sent')};
window.__A={get s(){return{day,em,to,lx,ly,near,found:[...found],view,gl:!!G}},P};
})();
