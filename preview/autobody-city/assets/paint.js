/* Match the paint: a rendered car panel, tinted live. */
(()=>{
const $=s=>document.querySelector(s),h1=$('#h1'),stage=$('#stage'),cv=$('#panel'),bench=$('#bench'),say=$('#say'),light=$('#light'),cup=$('#cup'),undo=$('#undo'),edge=$('#edge'),again=$('#again'),bs=[...document.querySelectorAll('[data-t]')];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,GOAL={orange:2,black:1,pearl:1},TINT={orange:'#e4560a',black:'#17130f',pearl:'#fff3d6'};
const gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false,powerPreference:'low-power'});if(!gl)return;
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D A,B,T;uniform float k,L,edge,hb;uniform vec4 crop;uniform vec3 face;uniform float flop,amt;uniform vec2 res;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float box(vec2 p){p-=vec2(690.,592.);float a=.07;p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;vec2 q=abs(p)-vec2(205.,150.)+70.;return length(max(q,0.))+min(max(q.x,q.y),0.)-70.;}
void main(){vec2 s=vec2(v.x,1.-v.y);vec2 im=crop.xy+s*crop.zw;vec2 uv=im;
#ifdef SQ
uv.x=(im.x*1600.-330.)/900.;
#endif
vec3 c=mix(texture2D(A,uv).rgb,texture2D(B,uv).rgb,k);c=pow(c,vec3(2.2));float coat=c.b;vec3 b=max(c-coat,0.);float on=smoothstep(.01,.05,b.r);b*=1.+(1.-smoothstep(hb,hb+.16,s.y))*1.5*(1.-smoothstep(.12,.62,b.r));
vec2 g=floor(gl_FragCoord.xy);float r=h1(g),r2=h1(g+71.3);float tw=abs(fract(r+L*(1.5+r2*3.))*2.-1.);float lit=smoothstep(.05,.7,b.r);
float fl=(tw-.5)*(.22+.2*lit)+(vn(g*.55)-.5)*.2;fl+=smoothstep(.965,1.,tw)*step(.86,r2)*.6*lit;b*=1.+fl*on;
vec2 q=im*vec2(1600.,900.);float d=box(q);float n=vn(q*.085)*.6+vn(q*.33)*.4;float m=(1.-smoothstep(-11.,10.,d+(n-.5)*17.+(r-.5)*7.))*on;
float w=1.-smoothstep(215.,400.,abs(q.x-(383.+1187.*(L-.36))));vec3 pb=vec3(b.r*face.r,b.g*face.g,b.r*face.b)*mix(flop,1.,w);b=mix(b,pb,m*amt);
float t=texture2D(T,s).a;b=mix(b,vec3(.0045),t);coat*=mix(1.,.2,t);
vec3 o=pow(coat+b,vec3(1./2.2));
float ring=(1.-smoothstep(1.2,2.6,abs(d)))*step(.42,fract((atan(q.y-592.,q.x-690.))*9.));o=mix(o,vec3(.03),ring*edge*on);
gl_FragColor=vec4(o,1.);}`;
let P,U={},ta,tb,tt,small,frames=[],N,ready=false,scale=1;
const st={n:{orange:0,black:0,pearl:0},log:[],L:.36,Lt:.36,e:[2,1,1],amt:1,edge:0,edgeT:0,done:false,touched:false,demo:false,anim:null};
function prog(){const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,VS));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,(small?'#define SQ\n':'')+FS));gl.linkProgram(P);gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 for(const u of['A','B','T','k','L','edge','crop','face','flop','amt','res','hb'])U[u]=gl.getUniformLocation(P,u);
 const tx=i=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);return{t,i,f:-1}};ta=tx(0);tb=tx(1);tt=tx(2);gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);gl.uniform1i(U.T,2)}
const put=(x,f)=>{if(x.f===f)return;gl.activeTexture(gl.TEXTURE0+x.i);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,frames[f]);x.f=f};
/* the headline is drawn into the paint, so the light passes over it */
function lettering(){const h=$('#h1'),R=cv.getBoundingClientRect(),c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const x=c.getContext('2d'),s=cv.width/R.width,cs=getComputedStyle(h);x.scale(s,s);x.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;x.textBaseline='alphabetic';if('letterSpacing'in x)x.letterSpacing=cs.letterSpacing;
 for(const l of h.children){const r=l.getBoundingClientRect(),m=x.measureText(l.textContent),a=m.fontBoundingBoxAscent,d=m.fontBoundingBoxDescent;x.fillText(l.textContent,r.left-R.left,r.top-R.top+(r.height-a-d)/2+a)}
 gl.activeTexture(gl.TEXTURE2);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)}
let crop=[0,0,1,1],hb=.3;
function size(){const w=stage.clientWidth,h=stage.clientHeight,d=Math.min(devicePixelRatio||1,small?2:1.5)*scale;cv.width=Math.round(w*d);cv.height=Math.round(h*d);const ar=w/h,W=1600,H=900;let cw=W,ch=W/ar;if(ch>H){ch=H;cw=H*ar}{const g=Math.min(1,730/(small?Math.min(cw,ch):ch));cw*=g;ch*=g;if(small&&cw>880){ch*=880/cw;cw=880}}const fx=small?705:cw<1300?740:800,fy=560;const x=Math.max(small?330:0,Math.min((small?1230:W)-cw,fx-cw/2)),y=Math.max(0,Math.min(H-ch,fy-ch/2));crop=[x/W,y/H,cw/W,ch/H];hb=(h1.getBoundingClientRect().bottom-stage.getBoundingClientRect().top)/h;lettering();draw()}
const face=()=>{const[o,k,p]=st.e,b=Math.exp(.25*k);return{f:[Math.exp(-.035*o)*b,Math.exp(.23*o)*b,.075*Math.max(0,o)*b],p:Math.exp(-.62*p)}};
function nearest(i){for(let d=0;d<N;d++){if(frames[i-d])return i-d;if(frames[i+d])return i+d}return 0}
function draw(){if(!ready)return;const x=st.L*(N-1),i=Math.floor(x),a=nearest(i),b=frames[i+1]&&frames[i]?i+1:a;
 if(tb.f===a&&ta.f!==a){const t=ta;ta=tb;tb=t;gl.uniform1i(U.A,ta.i);gl.uniform1i(U.B,tb.i)}put(ta,a);if(b!==a)put(tb,b);
 const q=face();gl.viewport(0,0,cv.width,cv.height);gl.uniform1f(U.k,b!==a?x-i:0);gl.uniform1f(U.L,st.L);gl.uniform1f(U.edge,st.edge);gl.uniform1f(U.hb,hb);gl.uniform4fv(U.crop,crop);gl.uniform3fv(U.face,q.f);gl.uniform1f(U.flop,q.p);gl.uniform1f(U.amt,1);gl.uniform2f(U.res,cv.width,cv.height);gl.drawArrays(gl.TRIANGLES,0,3)}
/* mixing cup */
const cx=cup.getContext('2d'),ci=new Image,li=new Image,off=document.createElement('canvas');off.width=cup.width;off.height=cup.height;const ox=off.getContext('2d');ci.src='assets/cup.webp';li.src='assets/liquid.webp';let drop=null;
const hex=()=>{const{f}=face(),g=v=>Math.round(255*Math.pow(Math.max(0,Math.min(1,v)),1/2.2));return`rgb(${g(.86*f[0])},${g(.40*f[1])},${g(.86*f[2]+.004)})`};
function pour(now){const w=cup.width,h=cup.height;cx.clearRect(0,0,w,h);if(!ci.naturalWidth||!li.naturalWidth)return;cx.drawImage(ci,0,0,w,h);ox.globalCompositeOperation='source-over';ox.clearRect(0,0,w,h);ox.fillStyle=hex();ox.fillRect(0,0,w,h);
 const X=w*.40,Y=h*.60;let t=0;if(drop){t=(now-drop.t)/1000;if(t>.32){const u=Math.min(1,(t-.32)/1.15);ox.save();ox.translate(X,Y);ox.scale(1,.62);ox.strokeStyle=ox.fillStyle=TINT[drop.k];ox.globalAlpha=Math.pow(1-u,1.3);ox.lineCap='round';for(let a=0;a<3;a++){ox.beginPath();for(let j=0;j<=34;j++){const g=j/34,R=(5+u*w*.30)*g,an=a*2.094+g*(1.2+u*6)+u*3;ox.lineTo(Math.cos(an)*R,Math.sin(an)*R)}ox.lineWidth=w*.045*(1-u*.6);ox.stroke()}ox.beginPath();ox.arc(0,0,w*.055*(1-u),0,7);ox.fill();ox.restore()}}
 ox.globalCompositeOperation='destination-in';ox.drawImage(li,0,0,w,h);cx.globalCompositeOperation='multiply';cx.drawImage(off,0,0);cx.globalCompositeOperation='source-over';
 if(drop&&t<.32){const y=-h*.05+(Y+h*.05)*Math.pow(t/.32,2);cx.fillStyle=TINT[drop.k];cx.beginPath();cx.ellipse(X,y,w*.026,w*.04,0,0,7);cx.fill();if(drop.k==='black'){cx.strokeStyle='#777';cx.stroke()}}if(t>1.5)drop=null}
/* loop only while something moves */
let dr=null,raf=0,last=0,slow=0;const wake=()=>{if(!raf){last=0;raf=requestAnimationFrame(tick)}};
function tick(now){raf=0;const dt=last?Math.min(.1,(now-last)/1000):.016;if(last&&st.full){slow=now-last>75?slow+1:Math.max(0,slow-.3);if(slow>=5&&scale>.6){scale=.6;size()}}last=now;let busy=false;const ease=calm?1:1-Math.exp(-dt*4.2);
 const T=[GOAL.orange-st.n.orange,GOAL.black-st.n.black,GOAL.pearl-st.n.pearl];if(!drop||now-drop.t>420||calm)st.e=st.e.map((v,i)=>{const d=T[i]-v;if(Math.abs(d)<.004)return T[i];busy=true;return v+d*ease});else busy=true;
 if(st.anim){const u=Math.min(1,(now-st.anim.t)/st.anim.d),s=u*u*(3-2*u);st.Lt=st.L=st.anim.a+(st.anim.b-st.anim.a)*s;light.value=Math.round(st.L*100);if(u>=1){const f=st.anim.f;st.anim=null;f&&f()}busy=true}
 else if(Math.abs(st.Lt-st.L)>.0008){st.L+=(st.Lt-st.L)*(calm?1:1-Math.exp(-dt*14));busy=true}else{const g=Math.round(st.Lt*(N-1))/(N-1);if(!dr&&Math.abs(g-st.Lt)>.0005){st.Lt=g;busy=true}else if(!dr||calm)st.L=st.Lt}
 const de=st.edgeT-st.edge;if(Math.abs(de)>.01){st.edge+=de*(calm?1:1-Math.exp(-dt*9));busy=true}else st.edge=st.edgeT;
 if(drop)busy=true;if(st.n.orange===2&&st.n.black===1&&!st.n.pearl&&!st.seen&&st.at&&now-st.at>2600&&Math.abs(st.L-.62)>.2){st.seen=true;say.textContent=words()}draw();pour(now);if(busy)raf=requestAnimationFrame(tick)}
const sweep=(to,d,f)=>{if(calm){st.L=st.Lt=to;light.value=to*100;wake();f&&f()}else{st.anim={a:st.L,b:to,d,t:performance.now(),f};wake()}};
const words=()=>{const n=st.n,over=Object.keys(GOAL).find(k=>n[k]>GOAL[k]),f=n.orange===2&&n.black===1;if(over)return`Too much ${over}. Take that drop back.`;if(f&&n.pearl===1)return'That’s a match. Can you find the edge?';if(f)return st.seen?'There it is again. It needs a drop of pearl.':'Looks right in the light. Now move the light.';if(!st.log.length)return'This repair is the wrong yellow. Add drops until it disappears.';if(n.orange<2)return n.orange?'Closer. Still a little green.':'Still too green.';return'Closer. Still too bright.'};
let idle=0;function nudge(){clearTimeout(idle);bs.forEach(b=>b.classList.remove('nudge'));light.classList.remove('nudge');undo.classList.remove('nudge');if(st.done||st.demo)return;idle=setTimeout(()=>{const n=st.n;if(Object.keys(GOAL).some(k=>n[k]>GOAL[k]))return undo.classList.add('nudge');const k=Object.keys(GOAL).find(k=>n[k]<GOAL[k]);bs.find(b=>b.dataset.t===k).classList.add('nudge');if(st.log.length)say.textContent=`Try a drop of ${k}.`},st.touched?7000:12000)}
function paintUI(){say.textContent=words();bs.forEach(b=>{const k=b.dataset.t;b.querySelectorAll('i').forEach((e,i)=>e.classList.toggle('in',i<st.n[k]));b.setAttribute('aria-label',`Add a drop of ${k}, ${st.n[k]} in the cup`)});undo.disabled=!st.log.length;bench.classList.toggle('done',st.done);edge.hidden=again.hidden=!st.done;undo.hidden=st.done;nudge()}
function add(k){if(st.done||st.log.length>8)return;st.n[k]++;st.log.push(k);drop={k,t:performance.now()};const n=st.n;st.at=0;st.seen=false;if(n.orange===2&&n.black===1&&!n.pearl)st.at=performance.now(),setTimeout(()=>{if(!st.done&&!st.n.pearl&&st.n.orange===2&&st.n.black===1&&!dr)sweep(.6,1300)},calm?0:900);if(Object.keys(GOAL).every(g=>n[g]===GOAL[g])){st.done=true;setTimeout(()=>st.done&&sweep(.98,1500,()=>st.done&&sweep(.3,2000)),calm?0:1100)}paintUI();wake()}
function reset(){st.at=0;st.seen=false;st.n={orange:0,black:0,pearl:0};st.log=[];st.done=false;st.edgeT=0;edge.setAttribute('aria-pressed','false');st.anim=null;st.Lt=.36;light.value=36;paintUI();wake()}
/* shows itself once if nobody touches it */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function demo(){if(calm)return;await wait(2600);if(st.touched||scrollY>300)return;st.demo=true;bench.classList.add('demo');const ok=()=>st.demo;for(const k of['orange','orange','black']){if(!ok())return;add(k);await wait(1500)}await wait(1700);if(!ok())return;await new Promise(r=>sweep(.16,1700,r));await wait(1000);if(!ok())return;add('pearl');await wait(6200);if(!ok())return;stop();reset();say.textContent='Your turn. Add drops until the repair disappears.'}
function stop(){st.demo=false;bench.classList.remove('demo')}
function touch(){if(st.demo){stop();reset()}st.touched=true}
bs.forEach(b=>b.addEventListener('click',()=>{touch();add(b.dataset.t)}));undo.addEventListener('click',()=>{touch();const k=st.log.pop();if(k)st.n[k]--;paintUI();wake()});again.addEventListener('click',()=>{touch();reset();bs[0].focus({preventScroll:true})});
edge.addEventListener('click',()=>{const on=edge.getAttribute('aria-pressed')!=='true';if(st.demo){stop();st.touched=true}edge.setAttribute('aria-pressed',on);st.edgeT=on?1:0;wake()});
const move=v=>{st.anim=null;st.Lt=Math.max(0,Math.min(1,v));light.value=Math.round(st.Lt*100);wake()};
light.addEventListener('pointerdown',()=>{if(st.demo)touch()});light.addEventListener('input',()=>{const v=light.value;if(st.demo)touch();st.touched=true;move(v/100);nudge()});
cv.addEventListener('pointerdown',e=>{if(st.demo)touch();st.touched=true;dr={x:e.clientX,l:st.Lt};cv.setPointerCapture(e.pointerId);cv.classList.add('held')});cv.addEventListener('pointermove',e=>{if(dr)move(dr.l+(e.clientX-dr.x)/(stage.clientWidth*crop[2]>0?stage.clientWidth*.92/crop[2]*.72:1))});for(const v of['pointerup','pointercancel'])cv.addEventListener(v,()=>{dr=null;wake();cv.classList.remove('held')});
/* load */
small=stage.clientWidth/stage.clientHeight<=1.02;N=48;const D=small?'m':'d';
const load=i=>new Promise(r=>{const im=new Image;im.onload=()=>{(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(()=>{frames[i]=im;r(true)})};im.onerror=()=>r(false);im.src=`assets/${D}${String(i).padStart(2,'0')}.webp`});
(async()=>{try{prog()}catch(e){console.warn(e);return}const f0=Math.floor(.36*(N-1));const[a]=await Promise.all([load(f0),load(f0+1),document.fonts.load('800 40px Anybody','Collision')]);if(!a)return;ready=true;size();stage.classList.add('live');bench.hidden=false;paintUI();wake();
 const rest=[];for(const s of[8,4,2,1])for(let i=0;i<N;i+=s)if(!rest.includes(i)&&i!==f0&&i!==f0+1)rest.push(i);let q=0;await Promise.all([0,1,2,3].map(async()=>{while(q<rest.length)await load(rest[q++])}));st.full=true;demo()})();
ci.onload=li.onload=wake;let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(ready){const s=stage.clientWidth/stage.clientHeight<=1.02;if(s!==small){location.reload();return}size()}},140)});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();stage.classList.remove('live');bench.hidden=true;ready=false});
window.__mix={st,add,reset,get:()=>({L:st.L,n:{...st.n},e:[...st.e],done:st.done,demo:st.demo,ready,full:!!st.full,scale,edge:st.edge}),light:v=>{st.anim=null;st.L=st.Lt=v;light.value=v*100;wake()},still(){st.touched=true;if(st.demo){stop();reset()}}};
})();
