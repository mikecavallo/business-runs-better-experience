(()=>{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)'),small=matchMedia('(max-width:820px)');
const pic=$('pic'),under=$('under'),over=$('over'),cv=$('wave'),bell=$('bell'),gong=$('gong'),arm=$('arm'),cord=$('cord'),words=document.querySelector('.words');
// fx, fxs: where the crop sits, wide and narrow. The two pictures of a pair always share it, so they stay lined up.
const isl={name:'Central Island Square Apartments',at:'Daniel Island, SC',fx:.2,fxs:.16},q={name:'511 Queens Road Apartments',at:'Charlotte, NC',fx:.72,fxs:.66};
const S=[{...isl,f:'island-drawing',b:0,alt:'Hand drawing of Central Island Square: a corner tower over shops and apartments'},{...isl,f:'island-built',b:1,alt:'The finished Central Island Square at dusk, seen from the same corner'},{...q,f:'queens-drawing',b:0,alt:'Hand drawing of 511 Queens: a brick and stucco apartment building on a corner'},{...q,f:'queens-built',b:1,alt:'The finished 511 Queens building, seen from the same corner'}];
let at=0,to=1,prog=0,held=true,raf=0,t0=0,from=0,gl,pr,U,tex=[],W=0,H=0,cx=0,cy=0,far=1,half=1,muted=false,ac;
const HOLD=.34,DUR=2600;
const load=i=>S[i].im||(S[i].im=new Promise((ok,no)=>{const m=new Image;m.onload=()=>ok(m);m.onerror=no;m.src='assets/'+S[i].f+(small.matches&&devicePixelRatio*innerWidth<1000?'-s':'')+'.webp'}));
// the caption belongs to whichever picture fills most of the frame: it changes when the wave has covered half of it
let told=-2;
const label=()=>{const over=!held&&prog>0&&rad()>=half,n=held?-1:over?to:at;if(n===told)return;told=n;const c=S[held?at:n],b=held?-1:c.b;$('what').textContent=c.name;$('where').textContent=c.at+(held?'':b?'. As built.':'. As drawn.');[...$('steps').children].forEach((l,i)=>l.classList.toggle('on',held||i===b))};
function size(){
 const r=pic.getBoundingClientRect(),g=bell.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
 W=r.width;H=r.height;cx=g.left+g.width*.52-r.left;cy=g.top+g.height*.57-r.top;far=Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy))+90;
 const reach=[];for(let y=.5;y<12;y++)for(let x=.5;x<18;x++)reach.push(Math.hypot(cx-W*x/18,cy-H*y/12));half=reach.sort((a,b)=>a-b)[108]; // the radius that covers half the picture

 if(gl){cv.width=W*d;cv.height=H*d;gl.viewport(0,0,cv.width,cv.height)}
 cord.style.setProperty('--len',(small.matches?bell.offsetWidth*1.72:Math.max(bell.offsetWidth*1.2,words.offsetTop-bell.offsetTop-bell.offsetHeight*.137-54-bell.offsetWidth*.1))+'px');draw();
}
const near=()=>small.matches?Math.max(0,cy-H)*.9:Math.max(0,cx-W)*.9;
const rad=()=>{const n=near();return n+(far-n)*prog};
function draw(){
 const s=small.matches?'fxs':'fx',r=rad();
 under.style.objectPosition=S[at][s]*100+'% 50%';over.style.objectPosition=S[to][s]*100+'% 50%';
 if(!gl||!S[at].tx||!S[to].tx){pic.classList.remove('gl');over.style.setProperty('--r',r+'px');over.style.setProperty('--cx',cx+'px');over.style.setProperty('--cy',cy+'px');return}
 pic.classList.add('gl');
 gl.uniform2f(U.s,W,H);gl.uniform2f(U.c,cx,cy);gl.uniform1f(U.r,r);const live=held?0:Math.min(1,(performance.now()-t0)/260)*Math.sin(Math.PI*Math.min(1,prog));gl.uniform1f(U.n,live);gl.uniform1f(U.k,Math.max(live,.35*Math.min(1,(1-prog)*2)*(from>0||held?1:0)));
 [[0,S[at],'a'],[1,S[to],'b']].forEach(([n,o,k])=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,o.tx);gl.uniform2f(U[k],o.w/o.h,o[s])});
 gl.drawArrays(gl.TRIANGLES,0,3);
}
function start(){
 gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
 const sh=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);return o};pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x+1.,1.-p.y)*.5;gl_Position=vec4(p,0,1);}'));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform vec2 s,c,a,b;uniform float r,k,n;uniform sampler2D A,B;
vec2 fit(vec2 p,vec2 i){float w=s.x/s.y;return w>i.x?vec2(p.x/s.x,.5+(p.y/s.y-.5)*i.x/w):vec2(i.y+(p.x/s.x)*w/i.x-i.y*w/i.x,p.y/s.y);}
void main(){vec2 p=v*s,d=p-c;float l=length(d),e=l-r;
float env=exp(-pow(e/95.,2.));vec2 o=normalize(d)*sin(e*.085)*env*11.*n;
float m=1.-smoothstep(-34.,26.,e+sin(e*.085)*6.*k);
vec3 x=mix(texture2D(A,fit(p+o,a)).rgb,texture2D(B,fit(p+o,b)).rgb,m);
float h=0.;for(int i=0;i<3;i++){float q=e+float(i)*46.;h+=exp(-q*q/3.2)*(1.-float(i)*.3);}
gl_FragColor=vec4(x+h*.34*k,1.);}`));
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){gl=null;return}
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 U={};for(const n of['s','c','a','b','r','k','n'])U[n]=gl.getUniformLocation(pr,n);gl.uniform1i(gl.getUniformLocation(pr,'A'),0);gl.uniform1i(gl.getUniformLocation(pr,'B'),1);
 cv.addEventListener('webglcontextlost',()=>{gl=null;draw()});
}
const up=async i=>{const m=await load(i),o=S[i];if(!gl||o.tx)return;o.w=m.naturalWidth;o.h=m.naturalHeight;const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);o.tx=t};
const put=()=>{under.removeAttribute('srcset');over.removeAttribute('srcset');under.src='assets/'+S[at].f+'.webp';under.alt=S[at].alt;over.src='assets/'+S[to].f+'.webp';over.alt=''};
function done(){at=to;to=(at+1)%4;prog=0;from=0;held=false;put();over.hidden=false;label();draw();[to,(to+1)%4].forEach(i=>up(i).catch(()=>{}))}
function tick(t){const k=Math.min(1,(t-t0)/DUR),e=1-Math.pow(1-k,2.4);prog=from+(1-from)*e;if(k<1){draw();label();raf=requestAnimationFrame(tick)}else{raf=0;done()}}
async function carry(){
 if(raf){if(prog<.62)return;cancelAnimationFrame(raf);raf=0;done()}
 raf=-1;try{await up(to)}catch(e){raf=0;return}
 held=false;
 if(calm.matches){pic.animate([{opacity:.35},{opacity:1}],{duration:260});raf=0;done();return}
 over.alt=S[to].alt;from=prog;t0=performance.now();raf=requestAnimationFrame(tick);
}
// sound: a small brass gong made here, only ever after a tap or key press. Peak stays under a third of full scale.
function voice(a,n){
 const o=a.createGain(),f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=4200;f.connect(o).connect(a.destination);o.gain.value=.085;
 [[1,1,1.5],[1.005,.6,1.4],[2.01,.5,1],[2.76,.34,.75],[3.94,.18,.5],[5.43,.1,.3]].forEach(([m,v,d])=>{const s=a.createOscillator(),g=a.createGain();s.frequency.value=622*m;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.006);g.gain.exponentialRampToValueAtTime(.0004,n+d);g.gain.linearRampToValueAtTime(0,n+d+.04);s.connect(g).connect(f);s.start(n);s.stop(n+d+.05)});return o;
}
window.sfVoice=voice;
let last;
function ding(){
 if(muted)return;try{ac=ac||new(window.AudioContext||webkitAudioContext);ac.resume();const n=ac.currentTime+.01;
 if(last){last.gain.setValueAtTime(.085,n);last.gain.linearRampToValueAtTime(0,n+.05)}last=voice(ac,n)}catch(e){}
}
function shiver(){if(calm.matches)return;const f=[];for(let i=0;i<=26;i++){const a=Math.pow(1-i/26,1.8)*(i%2?1:-1);f.push({transform:`translate(${a*1.6}px,${a*.7}px) rotate(${a*.9}deg)`})}gong.animate(f,{duration:900,easing:'linear'})}
const strike=()=>{ding();shiver();carry()};
// cord: pull it with a mouse, or tap it. y runs 0 to 1; at 1 the striker touches the dome (11.5 degrees, measured on the picture).
let y=0,v=0,drag=null,hit=false,cr=0,busy=false;const TOUCH=11.5*Math.PI/180;
const pose=()=>{const a=y*TOUCH,R=bell.offsetWidth*.458;arm.style.transform=`rotate(${a}rad)`;cord.style.transform=`translate(${R*(Math.cos(a)-1)}px,${R*Math.sin(a)}px)`};
const spring=()=>{if(drag!==null||busy){cr=0;return}v+=-y*.2;v*=.76;y=Math.max(-.12,y+v);pose();if(Math.abs(y)+Math.abs(v)>.004)cr=requestAnimationFrame(spring);else{y=v=0;pose();cr=0}};
const let_go=()=>{drag=null;if(!cr)cr=requestAnimationFrame(spring)};
function tug(){
 if(calm.matches){strike();return}if(busy)return;busy=true;const s=performance.now(),b=y;
 const go=n=>{const k=Math.min(1,Math.max(0,(n-s)/170));y=b+(1-b)*k*k;pose();if(k<1)requestAnimationFrame(go);else{busy=false;v=-.1;strike();let_go()}};requestAnimationFrame(go);
}
bell.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||drag!==null||e.button)return;drag=e.clientY;hit=false;bell.setPointerCapture(e.pointerId);e.preventDefault()});
bell.addEventListener('pointermove',e=>{if(drag===null)return;y=Math.min(1,Math.max(0,e.clientY-drag)/46);pose();if(!hit&&y===1){hit=true;strike()}if(hit&&y<.4)hit=false});
bell.addEventListener('pointerup',e=>{if(drag===null)return;const tap=!hit&&y<.1;let_go();if(tap)tug()});
bell.addEventListener('pointercancel',()=>drag!==null&&let_go());
bell.addEventListener('click',e=>{if(e.pointerType!=='mouse')tug()}); // fingers tap; a swipe that starts on the bell scrolls the page
$('ring').addEventListener('click',tug);
$('mute').addEventListener('click',e=>{muted=!muted;const b=e.currentTarget;b.setAttribute('aria-pressed',muted);b.querySelector('span').textContent=muted?'Sound off':'Sound on'});
// menus
const shut=x=>document.querySelectorAll('.drop>button').forEach(b=>b!==x&&b.setAttribute('aria-expanded',false)),menu=document.querySelector('.menu'),nav=$('nav');
document.querySelectorAll('.drop>button').forEach(b=>b.addEventListener('click',()=>{shut(b);b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')}));
const open=o=>{menu.setAttribute('aria-expanded',o);nav.classList.toggle('open',o)};menu.addEventListener('click',()=>open(!nav.classList.contains('open')));
document.addEventListener('click',e=>{const p=e.target.closest('[data-page]');if(p)e.preventDefault();if(!e.target.closest('.drop'))shut();if(!e.target.closest('.top'))open(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const b=document.querySelector('.drop>[aria-expanded=true]');shut();if(b)b.focus();else if(nav.classList.contains('open')){open(false);menu.focus()}}});
prog=HOLD;start();label();size();addEventListener('resize',size);if(document.fonts)document.fonts.ready.then(size);
Promise.all([up(0),up(1)]).then(draw).catch(()=>{gl=null;draw()});
addEventListener('load',()=>setTimeout(()=>{up(2).catch(()=>{})},1200));
})();
