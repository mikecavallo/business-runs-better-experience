// Each circuit's light is a separate picture. Light adds, so the lit yard is the dark picture plus every circuit that is on.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=matchMedia('(max-width:760px)');
const C=['c1983','service','resid','comm','office','garage','ware','fleet'],on={},lvl={},swp={},t0={};
C.forEach(c=>{on[c]=false;lvl[c]=0;swp[c]=0;t0[c]=-1e9});
// how each kind of lamp comes up: [milliseconds, brightness curve, how far across the light has traveled]
const step=(e,p)=>{let v=p[0][1];for(const[a,b]of p)if(e>=a)v=b;return v},ez=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
const LAMP={c1983:[1900,e=>e<90?.5:e<260?.12:.12+.88*ez((e-260)/1600),()=>1],
 service:[700,e=>1,e=>e/600],resid:[1000,e=>step(e,[[0,.8],[90,.25],[170,1]]),e=>e/900],
 comm:[1300,e=>step(e,[[0,.55],[70,.05],[190,.7],[250,.15],[380,1]]),e=>.35+e/1500],
 office:[800,e=>1,e=>e/700],garage:[900,e=>step(e,[[0,.5],[60,.03],[210,.75],[270,.2],[400,1]]),e=>1],
 ware:[1500,e=>step(e,[[0,.7],[60,.35],[140,1]]),e=>.25+e/1500],fleet:[1500,e=>1,e=>e/1450]};
const OFF=170;
// ---- drawing: off screen first, then each frame is copied to the page's own canvas
const off=document.createElement('canvas');let gl=null,pr,u={},cap=1;
const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}',N=9;
const FS=`precision highp float;varying vec2 v;uniform vec2 sc,fo;uniform float ex;uniform sampler2D ${Array.from({length:N},(_,i)=>'T'+i).join(',')};uniform vec3 L[${N}];
vec3 q(sampler2D t,vec2 c,vec3 l){float d=l.z>1.5?c.y:l.z>.5?1.-c.x:c.x;float w=l.x*smoothstep(0.,1.,(l.y*1.5-d)/.5);if(w<=0.)return vec3(0.);vec3 x=texture2D(t,c).rgb;return x*x*w;}
void main(){vec2 c=(v-.5)*sc+fo;vec3 x=texture2D(T0,c).rgb;x*=x;${Array.from({length:N-1},(_,i)=>`if(L[${i+1}].x>0.)x+=q(T${i+1},c,L[${i+1}]);`).join('')}
x*=ex;x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);x=pow(x,vec3(.4545));x+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;gl_FragColor=vec4(x,1.);}`;
try{gl=off.getContext('webgl',{alpha:false,antialias:false});if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
 pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
 for(const n of['sc','fo','L','ex'])u[n]=gl.getUniformLocation(pr,n);for(let i=0;i<N;i++)gl.uniform1i(gl.getUniformLocation(pr,'T'+i),i)}}catch(e){gl=null}
off.addEventListener('webglcontextlost',()=>{gl=null;V.forEach(o=>o.dirty=true);kick()});
// which circuits each picture holds; "rest" is everything else seen in the distance
const DEF={hero:C,herom:C,van:['c1983','fleet','rest'],dept:['service','resid','comm'],shop:['office','garage','rest'],fleet:['fleet','rest'],ware:['ware','rest']};
const FOC={hero:[.5,.52],herom:[.5,.55],van:[.42,.5],dept:[.5,.42],shop:[.62,.45],fleet:[.6,.5],ware:[.5,.45],yard:[.5,.5]};
const sets={};
const load=k=>sets[k]||(sets[k]=Promise.all(['sky',...DEF[k]].map(n=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>ok(m);m.onerror=no;m.src=`i/${k}-${n}.webp`}))).then(im=>{const o={k,im,w:im[0].width,h:im[0].height,tex:null};
 if(gl)o.tex=im.map(m=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE15||gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t});return o}));
const V=$$('.view').map(el=>{const o={el,k:el.dataset.v,cv:$('canvas',el),near:false,vis:false,dirty:true,set:null};o.cx=o.cv.getContext('2d',{alpha:false});return o});
const pic=o=>o.k==='hero'||o.k==='yard'?(phone.matches?'herom':'hero'):o.k;
const want=o=>{const k=pic(o);if(o.want===k)return;o.want=k;load(k).then(s=>{if(o.want===k){o.set=s;o.dirty=true;kick()}}).catch(()=>{delete sets[k];o.want=null})};
const weight=(k,c)=>{if(c!=='rest')return[lvl[c],swp[c],c==='ware'?2:(k==='fleet'&&c==='fleet')?1:0];const r=C.filter(x=>!DEF[k].includes(x));return[r.reduce((a,x)=>a+lvl[x]*Math.min(1,swp[x]),0)/r.length,1,0]};
function paint(o){const s=o.set;if(!s)return;const r=o.el.getBoundingClientRect();if(!r.width)return;
 const d=Math.min(devicePixelRatio||1,1.6),z=Math.min(1,s.w/(r.width*d),s.h*1.4/(r.height*d))*d*cap,W=Math.max(2,Math.round(r.width*z)),H=Math.max(2,Math.round(r.height*z));
 const a=(W/H)/(s.w/s.h),sc=a>1?[1,1/a]:[a,1],f=[...FOC[o.k==='yard'?'yard':s.k]];if(o.px!=null)f[0]=o.px;const fo=[0,1].map(i=>Math.min(1-sc[i]/2,Math.max(sc[i]/2,f[i])));o.map={sc,fo};
 if(o.cv.width!==W||o.cv.height!==H){o.cv.width=W;o.cv.height=H}
 const w=DEF[s.k].map(c=>weight(s.k,c));
 if(gl&&s.tex){if(off.width<W||off.height<H){off.width=Math.max(off.width,W);off.height=Math.max(off.height,H)}gl.viewport(0,off.height-H,W,H);
  s.tex.forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)});const L=new Float32Array(N*3);L[0]=1;w.forEach((q,i)=>L.set(q,(i+1)*3));
  gl.uniform1f(u.ex,2.4*(1+(o.k==='hero'||o.k==='yard'?.42:.1)*C.reduce((a,c)=>a+lvl[c],0)/8));gl.uniform2fv(u.sc,sc);gl.uniform2fv(u.fo,fo);gl.uniform3fv(u.L,L);gl.drawArrays(gl.TRIANGLES,0,3);o.cx.drawImage(off,0,0,W,H,0,0,W,H)}
 else{const x=o.cx,g=(m)=>x.drawImage(m,(fo[0]-sc[0]/2)*s.w,(fo[1]-sc[1]/2)*s.h,sc[0]*s.w,sc[1]*s.h,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';g(s.im[0]);x.globalCompositeOperation='lighter';w.forEach((q,i)=>{const v=q[0]*Math.min(1,q[1]);if(v>0){x.globalAlpha=v;g(s.im[i+1])}});x.globalAlpha=1}
 o.dirty=false}
let raf=0,last=0,slow=0;
function frame(now){raf=0;let live=false;
 for(const c of C){const e=now-t0[c];if(on[c]){const[T,b,s]=LAMP[c];if(e<T&&!calm){lvl[c]=e<0?0:b(e);swp[c]=e<0?0:Math.min(1,s(e));live=true;mark(c)}else if(lvl[c]!==1||swp[c]!==1){lvl[c]=swp[c]=1;mark(c)}}
  else if(lvl[c]>0){lvl[c]=calm?0:Math.max(0,(t0[c+'l']??1)*(1-e/OFF));if(e>=OFF)lvl[c]=0;else live=true;mark(c)}}
 for(const o of V)if(o.to!=null&&o.vis){const d=o.to-(o.px??FOC[o.k][0]);if(Math.abs(d)<.002||calm)o.px=o.to,o.to=null;else{o.px=(o.px??FOC[o.k][0])+d*(1-Math.exp(-Math.min(60,o.lt?now-o.lt:16)/260));live=true}o.lt=o.to==null?0:now;o.dirty=true}
 for(const o of V)if(o.dirty&&o.vis)paint(o);
 if(live){if(last&&now-last>70&&now-last<1500&&++slow>3&&cap>.5){cap*=.72;slow=0;V.forEach(o=>o.dirty=true)}last=now;kick()}else last=0}
const mark=c=>{for(const o of V)if(o.set&&(DEF[o.set.k].includes(c)||DEF[o.set.k].includes('rest')))o.dirty=true};
const kick=()=>{raf||(raf=requestAnimationFrame(frame))};
// ---- breakers
const B=$$('.brk').map(el=>({el,c:el.dataset.c,th:$('.thr',el),f:0,raf:0}));
const show=(b,f)=>{b.f=f;b.th.style.backgroundPositionX=Math.round(Math.max(0,Math.min(7,f)))/7*100+'%'};
const swing=(b,up)=>{cancelAnimationFrame(b.raf);const to=up?7:0;if(calm){show(b,to);return}const a=b.f,s=performance.now(),T=130;const go=n=>{const k=Math.min(1,(n-s)/T);show(b,a+(to-a)*k*k*k);if(k<1)b.raf=requestAnimationFrame(go);else if(Math.abs(to-a)>1){b.el.classList.remove('hit');b.el.offsetWidth;b.el.classList.add('hit')}};b.raf=requestAnimationFrame(go)};
let mainOn=false;const isOn=c=>c==='main'?mainOn:on[c];
const sync=()=>B.forEach(b=>{const v=isOn(b.c);if((b.el.getAttribute('aria-checked')==='true')!==v||(!b.drag&&(b.f>3.5)!==v)){b.el.setAttribute('aria-checked',v);if(!b.drag)swing(b,v)}});
// a cropped picture turns to face the lights that were just thrown
const PAN={dept:{service:.16,resid:.42,comm:.78},shop:{office:.36,garage:.58}};
const set=(c,v,wait=110)=>{if(on[c]===v)return;for(const o of V){const p=PAN[o.k];if(p&&p[c]!=null&&o.map&&o.map.sc[0]<.93){o.to=p[c];o.lt=0}}on[c]=v;t0[c+'l']=lvl[c];t0[c]=performance.now()+(calm||!v?0:wait);if(v)swp[c]=lvl[c]=0;if(!v)mainOn=false;else if(C.every(x=>on[x]))mainOn=true;sync();kick()};
let seq=[];const stop=()=>{seq.forEach(clearTimeout);seq=[]};
const all=v=>{stop();mainOn=v;sync();const L=C.filter(c=>on[c]!==v);if(!v||calm){L.forEach(c=>set(c,v));return}L.forEach((c,i)=>seq.push(setTimeout(()=>set(c,true),130+i*330)))};
// "kept" remembers, section by section, which lights the visitor left off there
const HERO=$('.hero'),kept=new Map(),keptIn=s=>{if(!kept.has(s))kept.set(s,{});return kept.get(s)};let opening=true;
const press=(c,sec=HERO)=>{if(opening){opening=false;stop();C.forEach(x=>{if(!on[x])keptIn(HERO)[x]=true})}
 const v=c==='main'?!mainOn:!on[c],k=keptIn(sec);(c==='main'?C:[c]).forEach(x=>{k[x]=!v});if(c==='main')all(v);else{if(!v)stop();set(c,v)}};
const arrive=s=>{if(s===HERO&&opening)return;const L=s.dataset.auto?s.dataset.auto.split(' '):C,k=keptIn(s);let i=0;for(const c of L){const v=!k[c];if(on[c]===v)continue;if(v&&!calm&&L.length>1)seq.push(setTimeout(()=>{if(!k[c])set(c,true)},i++*(L.length<4?600:140)));else set(c,v)}};
B.forEach(b=>{let y0=0,f0=0,moved=false,skip=false;
 b.el.addEventListener('click',e=>{if(skip){skip=false;return}press(b.c,b.el.closest('section'))});
 b.th.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button)return;y0=e.clientY;f0=b.f;b.drag=true;moved=false;b.th.setPointerCapture(e.pointerId)});
 b.th.addEventListener('pointermove',e=>{if(!b.drag)return;const d=y0-e.clientY;if(Math.abs(d)>4)moved=true;if(moved){cancelAnimationFrame(b.raf);show(b,Math.max(0,Math.min(7,f0+d/(b.th.offsetHeight*.42)*7)))}});
 const end=()=>{if(!b.drag)return;b.drag=false;if(moved){skip=true;setTimeout(()=>skip=false,60);const v=b.f>3.5;if(v!==isOn(b.c))press(b.c,b.el.closest('section'));swing(b,v)}};
 b.th.addEventListener('pointerup',end);b.th.addEventListener('pointercancel',end)});
// press a building in the yard to switch it
const HOT={'hero':[['c1983',0.212,0.803,0.317,1.027],['office',0.206,0.508,0.373,0.615],['garage',0.371,0.49,0.459,0.605],['ware',0.513,0.454,0.618,0.615],['service',0.25,0.308,0.372,0.469],['resid',0.403,0.305,0.482,0.444],['comm',0.537,0.187,0.723,0.441],['fleet',0.104,0.58,0.853,0.871]],'herom':[['c1983',0.253,0.695,0.371,0.842],['office',0.162,0.506,0.384,0.575],['garage',0.382,0.494,0.498,0.566],['ware',0.57,0.47,0.71,0.57],['service',0.202,0.382,0.358,0.482],['resid',0.4,0.38,0.505,0.465],['comm',0.571,0.308,0.817,0.462],['fleet',0.072,0.545,1.055,0.743]]};
V.filter(o=>o.k==='hero').forEach(o=>{const at=e=>{if(!o.map||!o.set)return null;const r=o.el.getBoundingClientRect(),x=((e.clientX-r.left)/r.width-.5)*o.map.sc[0]+o.map.fo[0],y=((e.clientY-r.top)/r.height-.5)*o.map.sc[1]+o.map.fo[1];const h=(HOT[o.set.k]||[]).find(q=>x>q[1]&&x<q[3]&&y>q[2]&&y<q[4]);return h&&h[0]};
 o.el.addEventListener('pointermove',e=>{o.el.style.cursor=at(e)?'pointer':''});o.el.addEventListener('click',e=>{const c=at(e);if(c)press(c)})});

// ---- arriving at a part of the story turns its lights on, unless the visitor turned them off right there
const auto=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting)arrive(e.target.closest('section'))}),{threshold:.2});
$$('.hero .view,[data-auto] .view').forEach(e=>auto.observe(e));
const nearO=new IntersectionObserver(E=>E.forEach(e=>{const o=V.find(v=>v.el===e.target);if(e.isIntersecting){o.near=true;want(o)}}),{rootMargin:'900px'}),visO=new IntersectionObserver(E=>E.forEach(e=>{const o=V.find(v=>v.el===e.target);o.vis=e.isIntersecting;if(o.vis)kick()}),{rootMargin:'120px'});
const rs=new ResizeObserver(E=>{E.forEach(e=>{const o=V.find(v=>v.el===e.target);o.dirty=true;if(o.near)want(o)});kick()});
V.forEach(o=>{nearO.observe(o.el);visO.observe(o.el);rs.observe(o.el)});
// ---- on opening, the breakers throw themselves one after another until the whole yard is lit
load(phone.matches?'herom':'hero').catch(()=>{}).then(()=>{if(!opening)return;if(calm){opening=false;C.forEach(c=>set(c,true));return}C.forEach((c,i)=>seq.push(setTimeout(()=>{set(c,true);if(i===C.length-1)opening=false},i?750+i*340:300)))});
// ---- menu and the preview form
const bg=$('.burger'),nv=$('#nav'),mn=v=>{bg.setAttribute('aria-expanded',v);nv.classList.toggle('open',v)};bg.addEventListener('click',()=>mn(bg.getAttribute('aria-expanded')!=='true'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nv.classList.contains('open')){mn(false);bg.focus()}if((e.key==='Enter')&&e.target.matches?.('a[role=link]'))e.preventDefault()});
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('#nav a'))mn(false)});
$('form').addEventListener('submit',e=>{e.preventDefault();$('.note').textContent='This is a design preview. Please contact Allman Electric at 910-485-8617.'});
window.YARD={hold(c,e){for(const x of C){const[T,b,g]=LAMP[x],q=c===x||c==='all';lvl[x]=q?(e>=T?1:b(e)):0;swp[x]=q?Math.min(1,g(e)):0}V.forEach(o=>o.vis&&paint(o))},on,lvl,set,V,get cap(){return cap},gl:!!gl};
})();
