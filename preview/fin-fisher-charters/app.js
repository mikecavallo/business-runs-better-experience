(()=>{"use strict";const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- the lamp ---------- */
const box=$('#night'),cv=$('#gl'),ov=$('#ov'),cue=$('#cue'),say=$('#say');
const FACT=['That’s one. Flounder lie flat on the river bottom, and the light gives them away.','Two. We look in water from inches to a couple of feet deep.','Three. The lights run off a quiet generator, so you can still talk on the bow.','Four. We move the boat with bamboo gigging poles.','Five. You will see all forms of sea life in its natural habitat.','That’s all six. A 4 hour gigging trip is $350, arranged for 2 giggers.'];
let W=0,H=0,small=null,fish=[],found=new Set,gl,U={},tex=null,lx=.5,ly=.6,tx=.5,ty=.6,t=0,last=0,run=false,on=true,used=false,q=1,ms=0,fr=0,asp=1,vy=0,vh=1;
const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D s;uniform vec2 r,l,c;uniform float t,k,top;
float w(vec2 p){return sin(p.x*7.+t*1.1+sin(p.y*5.-t*.7)*1.3)+sin(p.y*9.-t*1.3+sin(p.x*6.+t*.5)*1.5);}
void main(){vec2 p=vec2(v.x,1.-v.y);vec2 u=vec2(p.x,c.x+p.y*c.y);vec2 q=p*r/r.y;float e=.02;float a=w(q*1.6),bx=w(q*1.6+vec2(e,0.))-a,by=w(q*1.6+vec2(0.,e))-a;vec2 g=vec2(bx,by);u+=g*.010;u=clamp(u,.002,.998);
vec3 al=texture2D(s,vec2(u.x,u.y*.5)).rgb;al=pow(al,vec3(1.6));vec3 n3=texture2D(s,vec2(u.x,.5+u.y*.5)).rgb;vec2 gr=(n3.xy-.5)/.30;float hh=(n3.z-.5);
vec2 d=(l-p)*r;vec3 L=vec3(d,k*.24);float D=length(d)/k;vec3 N=normalize(vec3(gr*.62,1.));float df=max(dot(N,normalize(L)),0.);
float fall=exp(-D*D*8.5)*1.5+exp(-D*3.9)*.42;float ca=pow(.5+.5*sin(w(q*3.1+3.)*2.2),5.);
vec3 lamp=vec3(1.,.60,.20);vec3 col=al*lamp*df*fall*2.35*(.86+.42*ca);col+=al*vec3(.026,.058,.060)*(.5+max(dot(N,normalize(vec3(-.5,-.7,.6))),0.));
col+=vec3(.20,.15,.055)*exp(-D*D*2.2)*.34;float sp=pow(max(1.-length(g*14.+(l-p)*r/k*.8),0.),9.);col+=vec3(1.,.83,.52)*sp*exp(-D*D*9.)*.55;
col*=mix(.34,1.,smoothstep(top-.10,top+.16,p.y));col=1.-exp(-col*1.7);gl_FragColor=vec4(pow(col,vec3(.72)),1.);}`;
function init(){try{gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'})}catch(e){}if(!gl)return false;const mk=(y,s)=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return false;gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);for(const n of['r','l','c','t','k','top'])U[n]=gl.getUniformLocation(p,n);return true}
function load(m){const i=new Image;i.onload=()=>{if(m!==small)return;gl.deleteTexture(tex);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);draw();box.classList.add('on');wake()};i.src=m?'assets/bedm.webp':'assets/bed.webp'}
function size(){const b=box.getBoundingClientRect();W=b.width;H=b.height;const m=W/H<1,ta=m?800/1440:1920/1080;const d=Math.min(devicePixelRatio||1,m?1.6:1.25)*q;cv.width=Math.round(W*d);cv.height=Math.round(H*d);
 vh=Math.min(1,ta/(W/H));vy=1-vh; // width fits, extra height is cut from the top
 if(m!==small){small=m;fish=BED[m?'bedm':'bed'];found.clear();if(gl)load(m)}if(gl)gl.viewport(0,0,cv.width,cv.height);marks()}
const pos=f=>[f[0]*W,(f[1]-vy)/vh*H,f[2]*W];
function marks(){ov.innerHTML=[...found].map(i=>{const f=fish[i],[x,y,l]=pos(f);return`<g class="f" transform="translate(${x} ${y}) rotate(${f[3]}) scale(${l/1000})"><path pathLength="1" d="${BED.path}"/></g>`}).join('')}
function draw(){if(!gl||!tex)return;gl.uniform2f(U.r,cv.width,cv.height);gl.uniform2f(U.l,lx,ly);gl.uniform2f(U.c,vy,vh);gl.uniform1f(U.t,t);gl.uniform1f(U.k,(small?cv.width*.98:cv.height*.92));gl.uniform1f(U.top,(small?.36:.42));gl.drawArrays(gl.TRIANGLES,0,3)}
function tick(n){if(!run)return;requestAnimationFrame(tick);const g=n-last;if(g<(q<1?30:15))return;last=n;const dt=Math.min(.05,g/1000);t+=dt;if(!used){const a=t*.42;tx=.5+.34*Math.sin(a+.4);ty=(small?.68:.70)+.13*Math.sin(a*1.7)}const e=1-Math.exp(-dt*(used?9:3));lx+=(tx-lx)*e;ly+=(ty-ly)*e;draw();fr++;ms=ms*.9+Math.min(g,200)*.1;if(fr>40&&ms>42&&q>.36){q*=.62;fr=0;size()}}
function wake(){if(still){lx=tx;ly=ty;draw();return}if(!run&&on&&tex&&!document.hidden){run=true;last=performance.now();requestAnimationFrame(tick)}}
function go(x,y){used=true;tx=x/W;ty=y/H;cue.classList.add('off');wake()}
function spot(i){if(found.has(i))return;found.add(i);const n=found.size;marks();$$('#ov .f').slice(0,-1).forEach(g=>g.firstChild.style.animationDuration='.01s');$('#n').textContent=n;say.textContent=FACT[n-1];if(n===6){$('#hint').textContent='Look again'}}
const at=e=>{const b=box.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};let dn=null;
box.addEventListener('pointerdown',e=>{dn=at(e);go(...dn)});box.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||dn)go(...at(e))});
box.addEventListener('pointerup',e=>{const[x,y]=at(e);if(dn&&Math.hypot(x-dn[0],y-dn[1])<12)fish.forEach((f,i)=>{const[a,b,l]=pos(f);if(Math.hypot(x-a,y-b)<Math.max(l*.46,34))spot(i)});dn=null});box.addEventListener('pointercancel',()=>dn=null);
$('#hint').addEventListener('click',()=>{if(found.size===6){found.clear();$('#n').textContent=0;$('#hint').textContent='Show me one';say.textContent='Six flounder are lying on this river bottom. How many can you spot?';marks();return}const i=fish.findIndex((f,i)=>!found.has(i)),[x,y]=pos(fish[i]);go(x,y);setTimeout(()=>spot(i),still?0:650)});
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)wake();else run=false}).observe(box);document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else wake()});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const b=box.getBoundingClientRect();if(b.width!==W||Math.abs(b.height-H)>70){size();draw()}},120)});
if(!init())gl=null;size();
/* ---------- the rest ---------- */
let trip='',dock='',auto='';const fm=$('#fm');
function note(){const s=[trip&&'Trip: '+trip+'.',dock&&'Closest dock: '+dock+'.'].filter(Boolean).join(' ');if(!fm.value||fm.value===auto)fm.value=s;else if(auto&&fm.value.includes(auto))fm.value=fm.value.replace(auto,s);auto=s}
$$('[data-trip]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();trip=a.dataset.trip;note();$('#contact').scrollIntoView({behavior:still?'auto':'smooth'})}));
$$('[data-dock]').forEach(b=>b.addEventListener('click',()=>{dock=b.dataset.dock;$$('[data-dock]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#dk').textContent=dock+' dock. Call 910-274-5458 for directions. It’s in your note to Capt. Shane.';note()}));
const rl=$('#rl'),mv=d=>rl.scrollBy({left:d*(rl.children[1].offsetLeft-rl.children[0].offsetLeft),behavior:still?'auto':'smooth'});$('#rp').onclick=()=>mv(-1);$('#rn').onclick=()=>mv(1);
document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(a)e.preventDefault()});const mb=$('#mb'),nav=$('#nav'),mn=v=>{nav.classList.toggle('open',v);mb.setAttribute('aria-expanded',v);mb.textContent=v?'Close':'Menu'};mb.onclick=()=>mn(!nav.classList.contains('open'));document.addEventListener('click',e=>{if(!e.target.closest('.top'))mn(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')mn(false)});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#fr').textContent='This is a design preview. Please contact Fin-Fisher Charter Services at 910-274-5458.'});
window.__ff={get fish(){return fish.map(pos)},get found(){return found.size},get ms(){return ms},get q(){return q},get gl(){return!!gl}};
})();
