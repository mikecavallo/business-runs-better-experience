const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));

/* menu */
const nav=$('#nav'),mb=$('#mbtn'),subs=$$('.sub>button');
const shut=()=>{subs.forEach(b=>b.setAttribute('aria-expanded',false))},close=()=>{shut();nav.classList.remove('open');mb.setAttribute('aria-expanded',false);mb.textContent='Menu'};
mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';if(!o)shut()};
subs.forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')==='true';shut();b.setAttribute('aria-expanded',!o)});
nav.addEventListener('click',e=>{if(e.target.closest('a:not([data-x])'))close()});
addEventListener('keydown',e=>{if(e.key==='Escape'){const f=nav.contains(document.activeElement);close();if(f&&mb.offsetParent)mb.focus()}});
addEventListener('pointerdown',e=>{if(!e.target.closest('.top'))close()});

/* focus pull: the wall photo is blurred by its distance from the point you look at */
(()=>{
const view=$('#view'),img=$('#wall'),cv=$('#gl'),ring=$('#ring'),foc=$('#foc');
const gl=cv.getContext('webgl',{alpha:false,antialias:false});let q1=1,last=0,slow=0,dm=null,goal=.14,cur=still?.14:.95,raf=0,ready=0,k={};
const label=()=>{const v=+foc.value;foc.setAttribute('aria-valuetext',v<34?'Near, the frames in front of you':v<67?'Halfway down the wall':'Far, the other end of the shop')};
const set=(v,fromRange)=>{goal=v;if(!fromRange)foc.value=Math.round(v*100);label();kick()};
const kick=()=>{if(!raf&&ready)raf=requestAnimationFrame(draw)};
foc.addEventListener('input',()=>{ring.classList.remove('on');set(foc.value/100,1)});label();
function crop(){const r=view.getBoundingClientRect(),s=Math.max(r.width/1632,r.height/1224),p=getComputedStyle(img).objectPosition.split(' ').map(x=>parseFloat(x)/100),w=r.width/s/1632,h=r.height/s/1224;return{r,w,h,x:(1-w)*p[0],y:(1-h)*p[1]}}
function look(e){if(!dm)return;const c=crop(),px=e.clientX-c.r.left,py=e.clientY-c.r.top,u=c.x+px/c.r.width*c.w,v=c.y+py/c.r.height*c.h;
 const i=(Math.min(305,Math.max(0,v*306|0))*408+Math.min(407,Math.max(0,u*408|0)))*4;ring.style.transform=`translate(${px}px,${py}px)`;ring.classList.add('on');set(dm[i]/255)}
view.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')look(e)});view.addEventListener('pointerdown',look);
view.addEventListener('touchmove',e=>look(e.touches[0]),{passive:true});view.addEventListener('pointerleave',()=>ring.classList.remove('on'));
if(!gl)return;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},P=gl.createProgram();
gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}'));
gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D I,D,S;uniform vec4 C;uniform float F,R;uniform vec2 A;
float coc(vec2 q){return clamp(abs(texture2D(D,q).r-F)*1.9-.07,0.,1.);}
void main(){vec2 q=C.xy+u*C.zw;float c=coc(q);vec3 s=pow(texture2D(I,q).rgb,vec3(2.2));s=mix(s,pow(texture2D(S,q).rgb,vec3(2.2)),smoothstep(.12,.4,c));float w=1.;
for(int i=1;i<54;i++){float f=float(i),r=sqrt(f/54.),a=f*2.399963;vec2 t=q+vec2(cos(a),sin(a))*r*R*A;float o=coc(t);float m=smoothstep(r-.08,r+.02,min(o,max(c,o*.9)));
vec3 x=pow(mix(texture2D(I,t).rgb,texture2D(S,t).rgb,smoothstep(.12,.4,o)),vec3(2.2));float l=max(x.r,max(x.g,x.b));m*=1.+3.5*pow(l,6.)*o;s+=x*m;w+=m;}
gl_FragColor=vec4(pow(s/w,vec3(.4545)),1.);}`));
gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
for(const n of['I','D','S','C','F','R','A'])k[n]=gl.getUniformLocation(P,n);
const tex=(n,im)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b)};
function draw(now){raf=0;if(now&&last&&now-last>45&&now-last<2000){if(++slow>1&&q1>.5){q1*=.75;slow=0}}const dt=now&&last?Math.min(400,now-last):16;last=now||0;cur+=(goal-cur)*(still?1:1-Math.exp(-dt/170));const far=Math.abs(goal-cur)>.002;if(!far){cur=goal;last=0}
 const c=crop(),d=Math.min(devicePixelRatio||1,1.5)*(far?q1:1),W=Math.round(c.r.width*d),H=Math.round(c.r.height*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
 gl.uniform1i(k.I,0);gl.uniform1i(k.D,1);gl.uniform1i(k.S,2);gl.uniform4f(k.C,c.x,c.y,c.w,c.h);gl.uniform1f(k.F,cur);gl.uniform1f(k.R,.03*Math.max(.7,c.h));gl.uniform2f(k.A,.75,1);gl.drawArrays(gl.TRIANGLES,0,3);cv.classList.add('on');if(far)kick()}
const di=new Image;di.src='assets/depth.png';Promise.all([img.decode(),di.decode()]).then(()=>{tex(0,img);tex(1,di);let q=img;for(const w of[816,408,204]){const s=document.createElement('canvas');s.width=w;s.height=w*.75;s.getContext('2d').drawImage(q,0,0,w,w*.75);q=s}tex(2,q);const t=document.createElement('canvas');t.width=408;t.height=306;const x=t.getContext('2d');x.drawImage(di,0,0);dm=x.getImageData(0,0,408,306).data;ready=1;draw()}).catch(()=>{});
new ResizeObserver(kick).observe(view);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=0;cv.classList.remove('on')});
})();

/* walk through the store */
(()=>{
const S=[['s1','Out front on Market Street','The Ogden Optical storefront under a blue sky',.4,.38,'Come on in'],['s2','Under the sign','White Ogden Optical letters on the front of the building',.5,.95,'To the door'],['s3','At the door','The glass front door with the store hours and phone number',.6,.45,'Open the door'],['s4','Just inside','A long room with wood floors and frames along both walls',.2,.4,'Look left'],['s5','By the Silhouette frames','A white display of Silhouette frames beside wooden frame cabinets',.9,.5,'Down the wall'],['s6','Along the frame wall','Shelves of eyeglasses running down one wall to the back of the store',.88,.42,'To the sunglasses'],['s7','At the Costa display','A lit Costa sunglasses display under a rusty tin roof',.86,.65,'Around the corner'],['s8','In the sunglass corner','Wooden cabinets of sunglasses meeting in a corner',.5,.5,'Back outside']];
const sc=$('#scene'),th=$('#thumbs'),fw=$('#fwd'),bk=$('#back'),wh=$('#where');let n=0,busy=null;
sc.innerHTML=S.map((s,i)=>`<img ${i?'data-':''}src="assets/${s[0]}.webp" width="1360" height="1020" alt="${s[2]}"${i?' aria-hidden="true"':' class="cur"'}>`).join('');
th.innerHTML=S.map((s,i)=>`<button aria-label="${s[1]}" aria-pressed="${!i}"><img src="assets/${s[0]}t.webp" width="160" height="120" alt=""></button>`).join('');
const im=[...sc.children],tb=[...th.children],load=i=>{const m=im[i];if(m&&m.dataset.src){m.src=m.dataset.src;delete m.dataset.src}return m};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){load(1);load(2);o.disconnect()}},{rootMargin:'600px'}).observe(sc);
async function go(i){i=(i+S.length)%S.length;if(i===n)return;const a=im[n],b=load(i),f=i>n,p=f?S[n]:S[i];n=i;const my=busy={};
 wh.textContent=S[i][1];fw.textContent=S[i][5];bk.disabled=!i;tb.forEach((t,j)=>t.setAttribute('aria-pressed',j===i));load(i+1);
 await b.decode().catch(()=>{});if(busy!==my)return;
 im.forEach(m=>{m.getAnimations().forEach(x=>x.cancel());m.classList.toggle('cur',m===b);if(m===b)m.removeAttribute('aria-hidden');else m.setAttribute('aria-hidden','true');m.style.zIndex=''});
 if(still)return;const o=`${p[3]*100}% ${p[4]*100}%`,E={duration:820,easing:'cubic-bezier(.6,.05,.2,1)'};
 if(f){a.animate([{zIndex:2,visibility:'visible',opacity:1,transform:'scale(1)',transformOrigin:o},{opacity:1,offset:.35},{zIndex:2,visibility:'visible',opacity:0,transform:'scale(2.3)',transformOrigin:o}],E);b.animate([{transform:'scale(1.14)'},{transform:'scale(1)'}],{duration:1000,easing:'cubic-bezier(.2,.8,.2,1)'})}
 else{b.animate([{zIndex:2,opacity:0,transform:'scale(2.3)',transformOrigin:o},{opacity:1,offset:.6},{zIndex:2,opacity:1,transform:'scale(1)',transformOrigin:o}],E);a.animate([{visibility:'visible',opacity:1},{visibility:'visible',opacity:1}],E)}}
fw.onclick=()=>go(n+1);bk.onclick=()=>go(n-1);tb.forEach((t,i)=>t.onclick=()=>go(i));
sc.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const t=n+(e.key==='ArrowRight'?1:-1);if(t>=0)go(t)}});
let x0=null;sc.addEventListener('pointerdown',e=>x0=e.clientX);sc.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(d>40){if(n)go(n-1)}else go(n+1)});sc.addEventListener('pointercancel',()=>x0=null);sc.addEventListener('dragstart',e=>e.preventDefault());
})();

/* today, on Wilmington time */
const day=new Date().toLocaleDateString('en-US',{weekday:'long',timeZone:'America/New_York'});
$$('#hours tr').forEach(r=>{if(r.cells[0].textContent===day){r.classList.add('now');r.cells[0].textContent=day+', today'}});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact Ogden Optical at (910) 392-4000.'});
