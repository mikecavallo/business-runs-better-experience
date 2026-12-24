(()=>{
const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
// position on the dial, year, name, panel colour, text colour, photo focus (x,y), alt
const C=[
[90,1932,'Ford Roadster','#7d3a30','#fff',.45,.62,'Black 1932 Ford roadster on the Wilmington riverfront'],
[155,1934,'Ford Pickup','#a3141f','#fff',.5,.55,'Black 1934 Ford pickup with red wheels'],
[220,1936,'Ford Cabriolet','#4a403a','#fff',.5,.8,'Black 1936 Ford cabriolet under a bridge'],
[415,1950,'Ford Shoebox','#3f464e','#fff',.5,.62,'Dark gray 1950 Ford shoebox with red wheels'],
[505,1955,'Chevrolet Bel Air','#08748f','#fff',.5,.5,'Turquoise 1955 Chevrolet Bel Air sedan'],
[565,1958,'Chevrolet Impala','#5c3a30','#fff',.5,.6,'Bronze 1958 Chevrolet Impala hardtop'],
[690,1965,'Cadillac DeVille','#1d3b63','#fff',.5,.6,'Black 1965 Cadillac DeVille convertible'],
[750,1968,'Chevrolet Camaro','#3c6a8d','#fff',.5,.55,'Blue 1968 Chevrolet Camaro convertible'],
[838,1975,'International Scout II','#bd3c0d','#fff',.5,.4,'Orange 1975 International Scout II pickup'],
[888,1978,'Porsche 911 SC','#cdbb8e','#15120f',.5,.6,'Gold 1978 Porsche 911 SC'],
[965,1993,'Indy Race Car','#1438a3','#fff',.5,.55,'Blue 1993 Indy race car']];
const K=[0,3,4,6,8,10],tune=$('tune'),needle=$('needle'),dial=$('dial'),yr=$('yr'),nm=$('nm'),panel=$('panel'),still=$('still'),cv=$('cv'),scr=$('screen'),knob=$('knob');
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));C.forEach(c=>c.rgb=hex(c[3]));
const A=[[0,1926],...C.map(c=>[c[0],c[1]]),[1000,1997]];
const yearAt=x=>{for(let i=1;i<A.length;i++)if(x<=A[i][0]){const[a,b]=[A[i-1],A[i]];return Math.round(b[1]-(b[0]-x)/(b[0]-a[0])*(b[1]-a[1]))}return 1997};
const posOf=y=>{for(let i=1;i<A.length;i++)if(y<=A[i][1]){const[a,b]=[A[i-1],A[i]];return a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0])}return 1000};
const near=x=>C.reduce((m,c,i)=>Math.abs(c[0]-x)<Math.abs(C[m][0]-x)?i:m,0);
const fuzz=x=>{const i=near(x),c=C[i],n=x<c[0]?(C[i-1]?.[0]??c[0]-130):(C[i+1]?.[0]??c[0]+60),h=Math.min(Math.abs(n-c[0])/2,60),d=Math.abs(x-c[0])/h;const t=clamp((d-.12)/.7,0,1);return[i,t*t*(3-2*t)]};
// ticks
const svg=$('ticks');function ticks(){const w=dial.clientWidth,h=dial.clientHeight,m=w<520;let o='';for(let y=1928;y<=1996;y++){const x=posOf(y)/1000*w,d=y%10==0;if(m&&!d&&y%5)continue;o+=`<line class="t${d?' d':''}" x1="${x}" x2="${x}" y1="${h}" y2="${h-(d?h*.34:y%5?h*.13:h*.22)}"/>`;if(d&&!(w<820&&y==1980))o+=`<text x="${x}" y="${h*.5}">${m?"’"+(y%100):y}</text>`}
C.forEach((c,i)=>o+=`<circle class="st" data-i="${i}" cx="${c[0]/1000*w}" cy="${h*.14}" r="3.5"/>`);svg.innerHTML=o;mark(true)}
// images
const IM=C.map(()=>null);const load=i=>{if(!C[i]||IM[i])return;const im=IM[i]=new Image;im.onload=()=>{im.ok=1;up(i);dirty=true;kick()};im.src='assets/c'+C[i][1]+'.webp'};
// static shader
let gl,U={},TX=[],dirty=true;
function initGL(){try{gl=cv.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false})}catch(e){}if(!gl)return cv.remove();
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D a;uniform vec2 r,z,f;uniform float s,t;
float h(vec2 p){p=fract(p*vec2(.1031,.11369));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x*7.3);}
void main(){float row=floor(v.y*r.y/4.),band=sin(v.y*9.+t*2.3)*sin(v.y*23.-t*1.7);
float x=((h(vec2(row,floor(t*14.)))-.5)*.10+band*.05)*s*s;
float ra=r.x/r.y,ia=z.x/z.y;vec2 k=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);vec2 u=vec2(v.x+x,v.y)*k+(1.-k)*f;
float o=.008*s;vec3 c=vec3(texture2D(a,u+vec2(o,0.)).r,texture2D(a,u).g,texture2D(a,u-vec2(o,0.)).b);
float g=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(g)*vec3(1.05,1.,.92),s*.85);
vec2 q=floor(v*r/3.);float n=h(q+floor(t*14.)*vec2(17.,31.));float l=.9+.1*sin(v.y*r.y*1.05);
c=mix(c,vec3(.16+n*.5)*vec3(1.04,1.,.93),s*(.62+.2*band))*mix(1.,l,s);gl_FragColor=vec4(c,1.);}`));
gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){gl=null;return cv.remove()}gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
for(const n of'arzfst')U[n]=gl.getUniformLocation(pr,n);cv.addEventListener('webglcontextlost',()=>{gl=null;cv.remove()})}
function up(i){if(!gl||TX[i])return;const t=TX[i]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,IM[i])}catch(e){gl=null;cv.remove();return}for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)}
let last=0;function draw(i,s,now){if(!gl||!TX[i])return;const st=RM?0:Math.floor(now/70);if(!dirty&&st===last)return;if(!dirty&&s<.01)return;last=st;dirty=false;gl.bindTexture(gl.TEXTURE_2D,TX[i]);gl.uniform2f(U.r,cv.width,cv.height);gl.uniform2f(U.z,IM[i].naturalWidth,IM[i].naturalHeight);gl.uniform2f(U.f,C[i][5],C[i][6]);gl.uniform1f(U.s,s);gl.uniform1f(U.t,(st*.07)%60);gl.drawArrays(gl.TRIANGLES,0,3)}
// state
let x=440,cur=-1,said=-1,anim=null,raf=0,drag=false,vis=true;
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
function mark(f){svg.querySelectorAll('.st').forEach(e=>e.classList.toggle('on',+e.dataset.i===said));[...$('keys').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===said))}
function show(){const[i,s]=fuzz(x),c=C[i];needle.style.transform=`translateX(${x/1000*dial.clientWidth}px)`;knob.style.transform=`rotate(${x*.9-450}deg)`;
if(i!==cur){cur=i;load(i);load(i-1);load(i+1);still.src='assets/c'+c[1]+'.webp';still.alt=c[7];still.style.objectPosition=c[5]*100+'% '+c[6]*100+'%';dirty=true}
const bg=mix(c.rgb,[38,34,31],s);panel.style.setProperty('--pan',`rgb(${bg})`);panel.style.setProperty('--on',s>.45?'#fff':c[4]);
const tuned=s<.02;yr.textContent=tuned?c[1]:yearAt(x);nm.style.opacity=tuned?1:0;const k=tuned?i:-1;if(k!==said){said=k;if(tuned)nm.textContent=c[2];mark()}
tune.setAttribute('aria-valuetext',tuned?c[1]+' '+c[2]:yearAt(x)+', between cars');if(document.activeElement!==tune||!drag)tune.value=Math.round(x);noise(s);return[i,s]}
function frame(now){raf=0;if(anim){const p=clamp((now-anim.t)/anim.d,0,1),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;x=anim.a+(anim.b-anim.a)*e;dirty=true;if(p>=1)anim=null}
const[i,s]=show();draw(i,s,now);if(anim||(s>.01&&!RM&&vis))kick()}
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
function go(i){const b=C[i][0];load(i);if(RM){anim=null;x=b;dirty=true;return kick()}anim={a:x,b,t:performance.now(),d:clamp(350+Math.abs(b-x)*1.5,350,1300)};kick()}
const set=v=>{anim=null;x=clamp(v,0,1000);dirty=true;kick()},settle=()=>{drag=false;go(near(x))};
// drag on the dial
let sx,sy;tune.addEventListener('pointerdown',()=>{drag=true});tune.addEventListener('input',()=>{if(drag)set(+tune.value)});
for(const e of['pointerup','pointercancel'])addEventListener(e,()=>{if(drag)settle()});tune.addEventListener('change',()=>{if(!drag&&!anim)settle()});
tune.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:1,PageDown:-1}[e.key],n=anim?near(anim.b):near(x);if(d){e.preventDefault();go(clamp(n+d,0,C.length-1))}if(e.key=='Home'||e.key=='End'){e.preventDefault();go(e.key=='Home'?0:C.length-1)}});
// knob
let ka=null;const ang=e=>{const r=$('radio').getBoundingClientRect(),k=knob;const cx=r.left+k.offsetLeft+k.offsetWidth/2,cy=r.top+k.offsetTop+k.offsetHeight/2;return Math.atan2(e.clientY-cy,e.clientX-cx)*57.2958};
knob.addEventListener('pointerdown',e=>{ka=ang(e);knob.setPointerCapture(e.pointerId);anim=null});
knob.addEventListener('pointermove',e=>{if(ka===null)return;const a=ang(e);let d=a-ka;d=((d+540)%360)-180;ka=a;set(x+d/.9)});
for(const e of['pointerup','pointercancel'])knob.addEventListener(e,()=>{if(ka!==null){ka=null;settle()}});
K.forEach(i=>{const b=document.createElement('button');b.type='button';b.dataset.i=i;b.textContent='’'+C[i][1]%100;b.setAttribute('aria-label',C[i][1]+' '+C[i][2]);b.setAttribute('aria-pressed','false');b.onclick=()=>go(i);$('keys').append(b)});
// sound
let ac,ng,wo,wg;const snd=$('snd');function noise(s){if(!ac)return;const on=snd.getAttribute('aria-pressed')=='true'&&vis?1:0,t=ac.currentTime;ng.gain.setTargetAtTime(on*s*.1,t,.03);wo.frequency.setTargetAtTime(180+Math.abs(x-C[near(x)][0])*38,t,.02);wg.gain.setTargetAtTime(on*Math.min(s,1-s)*.05,t,.03)}
snd.onclick=()=>{const on=snd.getAttribute('aria-pressed')!='true';snd.setAttribute('aria-pressed',on);snd.lastElementChild.textContent=on?'Sound on':'Sound off';if(on&&!ac){ac=new(window.AudioContext||webkitAudioContext);const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const n=ac.createBufferSource(),f=ac.createBiquadFilter();n.buffer=b;n.loop=true;f.type='bandpass';f.frequency.value=1900;f.Q.value=.6;ng=ac.createGain();ng.gain.value=0;n.connect(f).connect(ng).connect(ac.destination);n.start();wo=ac.createOscillator();wg=ac.createGain();wg.gain.value=0;wo.connect(wg).connect(ac.destination);wo.start()}if(ac&&on)ac.resume();show()};
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){dirty=true;kick()}else if(ac)noise(0)}).observe(scr);
initGL();new ResizeObserver(()=>{const d=Math.min(devicePixelRatio||1,2);if(gl){cv.width=scr.clientWidth*d;cv.height=scr.clientHeight*d;gl.viewport(0,0,cv.width,cv.height)}ticks();dirty=true;kick()}).observe(scr);new ResizeObserver(()=>{ticks();show()}).observe(dial);
if(RM)x=90;load(3);load(0);kick();if(!RM)setTimeout(()=>{if(!drag&&!anim&&x===440){go(0)}},450);
addEventListener('load',()=>setTimeout(()=>C.forEach((_,i)=>load(i)),900));
window.Radio={get x(){return x},get said(){return said},fuzz,C,get gl(){return!!gl}};

// services
const W=[['Repair','From oil changes and wiring to a full engine overhaul, on classics, hot rods, customs and lowriders.','w1','A flamed 1932 Ford coupe up on the shop lift'],
['Modify','Bigger cooling systems, power disc brakes, air conditioning, and better suspension and steering.','w2','A hot rod coupe in the Wilmington shop'],
['Motorcycles','Basic service and custom work, from classic bikes to late model Harley-Davidsons.','w3','A long row of motorcycles inside the shop'],
['Find and ship','Tell us the car or bike you want. We can track it down, inspect it and ship it, here or overseas.','w4','A red 1939 Ford car hauler'],
['Help by video','Working on it at home? We can look at it with you on a live video call.','w5','Hot rods in the Wilmington shop']];
const wl=$('wlist'),wi=$('wimg');let w=-1;W.forEach((d,i)=>{const b=document.createElement('button');b.type='button';b.role='tab';b.setAttribute('role','tab');b.id='wt'+i;b.setAttribute('aria-controls','wshow');b.textContent=d[0];b.onclick=()=>pick(i);wl.append(b);const im=new Image;im.src='assets/'+d[2]+'.webp';im.alt=d[3];wi.append(im)});
function pick(i){if(i===w)return;[...wi.children].forEach((e,k)=>{e.classList.toggle('was',k===w);e.classList.toggle('on',k===i);e.setAttribute('aria-hidden',k!==i)});w=i;[...wl.children].forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});$('wcopy').textContent=W[i][1];$('wshow').setAttribute('aria-labelledby','wt'+i)}
wl.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(w+d+W.length)%W.length;pick(n);wl.children[n].focus()}});pick(0);
$('wask').onclick=()=>{$('fs').value=W[w][0]};

// road
const map=$('map'),bed=map.querySelector('.bed'),pt=map.querySelector('.paint'),li=[...map.querySelectorAll('li')];let ys=[],len=0,far=0;
function road(){const o=map.getBoundingClientRect(),q=li.map(l=>{const r=l.firstElementChild.getBoundingClientRect(),z=l.classList.contains('on')?1:1;return[r.left+r.width/2-o.left,r.top+r.height/2-o.top]});ys=q.map(p=>p[1]);let d=`M${q[0]}`;for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],m=(b[1]-a[1])*.55;d+=`C${a[0]},${a[1]+m} ${b[0]},${b[1]-m} ${b}`}bed.setAttribute('d',d);pt.setAttribute('d',d);len=pt.getTotalLength();roll()}
function roll(){const r=map.getBoundingClientRect(),y=far=RM?1e6:Math.max(far,innerHeight*.66-r.top);let a=0,b=len;if(y<=ys[0])b=0;else if(y>=ys[ys.length-1])b=len;else{for(let k=0;k<14;k++){const m=(a+b)/2;pt.getPointAtLength(m).y<y?a=m:b=m}}
bed.style.strokeDasharray=len;bed.style.strokeDashoffset=len-b;const n=[];let t=0;while(t<b){const s=Math.min(16,b-t);n.push(s,14);t+=30}pt.style.strokeDasharray=n.length?n.join(' ')+' '+len+' '+len:'0 '+len;li.forEach((l,i)=>l.classList.toggle('on',y>=ys[i]-4))}
new ResizeObserver(road).observe(map);let q=0;addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;roll()})},{passive:true});document.fonts?.ready.then(()=>{road();ticks()});

$('f').addEventListener('submit',e=>{e.preventDefault();$('fn').textContent='This is a design preview. Please contact Sakowski Motors at 310-978-9558.'});
})();
