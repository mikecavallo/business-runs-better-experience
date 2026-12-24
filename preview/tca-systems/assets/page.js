(function(){
const $=s=>document.getElementById(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,hero=$('hero'),cv=$('gl');
/* where things are in each picture, as fractions of its size */
const P={d:{w:2240,h:1330,ax:.5,o:[.56652,.66015,.80536,.84962],lock:[.4847,.7259],sign:[.5385,.8125]},m:{w:1080,h:1900,ax:.6,o:[.37315,.63368,.94167,.78579],lock:[.2015,.6864],sign:[.2562,.752]}};
const st=[false,false,false],TX=[['Open','Closed'],['Unlocked','Locked'],['Off','On']];
let V=P.d,K='',W=1,H=1,vw={x:0,y:0,w:1,h:1},G=null,U={},door=0,doorT=0,dv=0,n=0,win=1,wave=-1,lockF=0,raf=0,last=0,seen=true,drag=null;
const qs=[...document.querySelectorAll('.qs>*')],sb=[...document.querySelectorAll('.sub>*')],sw=[...$('bar').children];
const kind=()=>matchMedia('(max-width:800px),(max-width:1100px) and (orientation:portrait)').matches?'m':'d';
function size(){W=hero.clientWidth;H=hero.clientHeight;const d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*d);cv.height=Math.round(H*d);const s=Math.max(W/V.w,H/V.h),w=V.w*s,h=V.h*s;vw={w,h,x:-(w-W)*V.ax,y:-(h-H)*.8};place()}
const px=(x,y)=>[vw.x+x*vw.w,vw.y+y*vw.h],mv=(e,a)=>e.style.transform=`translate(${a[0].toFixed(1)}px,${a[1].toFixed(1)}px)`;
function place(){const o=V.o,a=px(o[0],o[1]),b=px(o[2],o[3]),e=$('pull'),h=b[1]-a[1];e.style.width=b[0]-a[0]+'px';e.style.height=Math.max(56,h*door)+'px';mv(e,[a[0],a[1]+Math.min(0,h*door-56)+Math.max(0,8*(1-door))]);mv($('hl'),px(...V.lock));mv($('ha'),px(...V.sign))}
function ui(){const s=st[0]?st[1]?st[2]?3:2:1:0;qs.forEach((q,i)=>{q.classList.toggle('on',i===s);q.toggleAttribute('aria-hidden',i!==s)});sb.forEach((q,i)=>q.classList.toggle('on',i===s));
 sw.forEach((b,i)=>{b.setAttribute('aria-checked',st[i]);b.querySelector('small').textContent=TX[i][+st[i]]});
 $('pull').classList.toggle('hide',st[0]);$('hl').classList.toggle('hide',s!==1);$('ha').classList.toggle('hide',s!==2);hero.classList.toggle('done',s===3);
 if(!G){const m=K==='m'?'-m':'';hero.style.backgroundImage=`url(assets/still${st[0]?'-shut':''}${s===3?'-night':''}${m}.webp)`}kick()}
function set(i,v){st[i]=v;if(i===0)doorT=+v;if(i===1&&v)lockF=1;if(i===2&&v)wave=0;ui()}
sw.forEach((b,i)=>b.onclick=()=>set(i,!st[i]));$('hl').onclick=()=>set(1,true);$('ha').onclick=()=>set(2,true);
/* pull the garage door */
const pl=$('pull');pl.addEventListener('pointerdown',e=>{if(e.button)return;drag={y:e.clientY,d:door,m:0,l:e.clientY,t:e.timeStamp,v:0};pl.setPointerCapture(e.pointerId)});
pl.addEventListener('pointermove',e=>{if(!drag)return;const h=(V.o[3]-V.o[1])*vw.h,q=e.clientY-drag.y;drag.m=Math.max(drag.m,Math.abs(q));const dt=e.timeStamp-drag.t;if(dt>8){drag.v=(e.clientY-drag.l)/dt;drag.l=e.clientY;drag.t=e.timeStamp}door=doorT=Math.max(0,Math.min(1,drag.d+q/h));dv=0;kick()});
const drop=()=>{if(!drag)return;const g=drag;drag=null;if(g.m<6||door>.42||g.v>.35)set(0,true);else{doorT=0;kick()}};pl.addEventListener('pointerup',drop);pl.addEventListener('pointercancel',()=>{drag=null;doorT=+st[0];kick()});

const VS='attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D A,B,C,D,E,F,M;uniform vec4 v,o,k;uniform vec2 r,l,s;uniform float t,w,f,z;
vec3 g(vec3 c,float m){return pow(c,vec3(2.2))*m;}
float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
float fb(vec2 p){float a=.5,x=0.;for(int i=0;i<5;i++){x+=a*n(p);p=p*2.03+7.1;a*=.5;}return x;}
vec3 sky(vec2 p,float N){float y=(p.y-z)/(s.x-z);vec3 a=mix(vec3(.022,.062,.20),vec3(.085,.125,.34),smoothstep(0.,.42,y));a=mix(a,vec3(.245,.118,.265),smoothstep(.36,.80,y));a=mix(a,vec3(1.10,.44,.19),smoothstep(.70,1.08,y));
vec3 b=mix(vec3(.0025,.006,.022),vec3(.012,.034,.10),smoothstep(0.,1.1,y));vec2 q=vec2(p.x*v.z/v.w,p.y);
float c=smoothstep(.50,.82,fb(vec2(q.x*2.1+t*.004,q.y*9.)+fb(q*3.)*.7))*smoothstep(.05,.45,y);
a+=c*mix(vec3(.07,.045,.10),vec3(.70,.20,.10),smoothstep(.45,1.,y))*.85;b+=c*vec3(.010,.016,.030);
vec2 zz=q*95.,i=floor(zz);float e=h(i),d=length(fract(zz)-.5-(vec2(h(i+3.),h(i+9.))-.5)*.6);b+=step(.968,e)*smoothstep(.05+.11*h(i+7.),.0,d)*(.3+.7*h(i+5.))*(.75+.25*sin(t*1.3+e*900.))*vec3(.8,.9,1.)*smoothstep(1.2,.3,y);return mix(a,b,N);}
void main(){vec2 p=(u*r-v.xy)/v.zw;float N=k.y;vec3 du=texture2D(A,p).rgb,ni=texture2D(B,p).rgb,po=texture2D(C,p).rgb;float in_=step(o.x,p.x)*step(p.x,o.z)*step(o.y,p.y)*step(p.y,o.w),fh=o.w-o.y,ed=o.y+fh*k.x,sh=0.;
float dr=in_*step(p.y,ed)*step(.0005,k.x);if(dr>.5){vec2 q=vec2((p.x-o.x)/(o.z-o.x),(p.y-o.y)/fh+1.-k.x);q.y=clamp(q.y,.002,.998)/3.;du=texture2D(F,q).rgb;ni=texture2D(F,q+vec2(0.,1./3.)).rgb;po=texture2D(F,q+vec2(0.,2./3.)).rgb;}
float W=smoothstep(0.,.06,k.z*1.25-p.x*.9-(1.-p.y)*.12);
float op=mix(pow(1.-k.x,1.3),1.,in_)*(1.-dr);
vec3 x=g(du,1.5)*mix(.86,0.,N)+g(ni,.5)*N*1.35+g(po,2.)*mix(.55,.95,N)+g(texture2D(D,p).rgb,2.)*W*mix(.7,.42,N)+g(texture2D(E,p).rgb,1.8)*op*mix(.62,.3,N);
x*=1.-.55*in_*(1.-dr)*step(.001,k.x)*smoothstep(.10*fh,0.,p.y-ed)*k.x;
vec2 a=vec2(v.z/v.w,1.);float ld=length((p-l)*a);
float d2=length((p-s.yy*0.-vec2(f,s.y))*a);float R=w*1.5,wv=exp(-pow((d2-R)*16.,2.))*(1.-smoothstep(.3,1.3,R))*step(0.,w);float al=texture2D(M,p).r;x+=x*wv*vec3(1.,5.,8.)+wv*al*vec3(.0,.035,.06);
x+=vec3(.1,.75,1.)*k.w*exp(-ld*ld*2600.)*1.6;
x+=sky(p,N)*(1.-al);x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);x=pow(clamp(x,0.,1.),vec3(1./2.2));x+=(h(gl_FragCoord.xy*.01+fract(t))-.5)/140.;gl_FragColor=vec4(x,1.);}`;
function init(tx){const gl=cv.getContext('webgl',{antialias:false,alpha:false});if(!gl)return;const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o},pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,VS));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);'ABCDEFMvokrlstwfz'.split('').forEach(q=>U[q]=gl.getUniformLocation(pr,q));const me=K;
 Promise.all(tx.map((s,i)=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);for(const[x,y]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,x,y);gl.uniform1i(U['ABCDEFM'[i]],i);ok()};m.onerror=no;m.src='data:image/webp;base64,'+s}))).then(()=>{if(me!==K)return;G=gl;hero.classList.add('gl');kick()}).catch(()=>{})}
cv.addEventListener('webglcontextlost',()=>{G=null;hero.classList.remove('gl');ui()});
function draw(now){raf=0;if(!seen)return;const dt=Math.min(.04,(now-last)/1000||.016);last=now;const E=s=>RM?1:1-Math.exp(-dt*s);
 if(!drag){if(RM)door=doorT;else{dv+=((doorT-door)*46-dv*11.5)*dt;door+=dv*dt;if(door>1){door=1;dv*=-.18}if(door<0){door=0;dv*=-.18}}}
 const c=st[0]+st[1]+st[2];n+=([0,.3,.62,1][c]-n)*E(1.5);win+=((c===3?0:1)-win)*E(c===3?.9:4);if(wave>=0){wave+=dt*.62;if(wave>1||RM)wave=-1}lockF*=RM?0:Math.exp(-dt*1.6);place();
 if(G){const s=cv.width/W;G.viewport(0,0,cv.width,cv.height);G.uniform4f(U.v,vw.x*s,vw.y*s,vw.w*s,vw.h*s);G.uniform4f(U.o,...V.o);G.uniform4f(U.k,door,n,win,lockF);G.uniform2f(U.r,cv.width,cv.height);G.uniform2f(U.l,...V.lock);G.uniform2f(U.s,V===P.m?.42:.47,V.sign[1]);G.uniform1f(U.f,V.sign[0]);G.uniform1f(U.t,RM?3:now/1000%5000);G.uniform1f(U.w,wave);G.uniform1f(U.z,Math.max(0,-vw.y/vw.h));G.drawArrays(G.TRIANGLES,0,3)}
 const mv_=drag||Math.abs(doorT-door)>.0005||Math.abs(dv)>.001;if(!RM&&(G||mv_))raf=requestAnimationFrame(draw)}
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(draw)}}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)kick()}).observe(hero);
function start(){const k=kind();if(k===K)return size();K=k;V=P[k];G=null;hero.classList.remove('gl');size();ui();const go=()=>{if(K===k&&window.TEX&&TEX[k])init(TEX[k])};if(window.TEX&&TEX[k])return go();const s=document.createElement('script');s.src=`assets/house-${k}.js`;s.onload=go;document.body.append(s)}
start();addEventListener('resize',()=>{start();kick()});

/* visitor code */
const D=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],on=[1,1,1,1,1,0,0],A=6,Z=22;let at=[5,10];
const hr=h=>h===12?'noon':(h%12||12)+(h<12?'am':'pm');
$('days').innerHTML=D.map((d,i)=>`<button type="button" class="day" aria-pressed="${!!on[i]}" aria-label="${d}">${d.slice(0,3)}</button>`).join('');$('grid').insertAdjacentHTML('afterbegin',D.map(()=>'<div class="col"><i></i></div>').join(''));
const db=[...$('days').children],cols=[...$('grid').querySelectorAll('.col')],r1=$('r1'),r2=$('r2');
function code(){const a=+r1.value,b=+r2.value,k=(Z-A)/100;$('o1').textContent=hr(a);$('o2').textContent=hr(b);r1.setAttribute('aria-valuetext',hr(a));r2.setAttribute('aria-valuetext',hr(b));db.forEach((x,i)=>x.setAttribute('aria-pressed',!!on[i]));cols.forEach((c,i)=>{c.classList.toggle('on',!!on[i]);c.firstChild.style.clipPath=`inset(${(a-A)/k}% 0 ${(Z-b)/k}% 0 round 9px)`});
 const[d,h]=at,ok=on[d]&&h>=a&&h<b,g=$('grid'),G_=cols[1].offsetLeft-cols[0].offsetLeft-cols[0].offsetWidth,w=cols[0].offsetWidth,q=Math.max(A+.7,Math.min(Z-.7,h));$('pin').style.transform=`translate(${d*(w+G_)+w/2}px,${(q-A)/(Z-A)*g.clientHeight}px)`;$('pin').style.borderColor=ok?'#0d2140':'#8395a9';
 const H=Math.floor(h),m=Math.floor((h-H)*60),tm=m?`${H%12||12}:${String(m).padStart(2,'0')}${H<12?'am':'pm'}`:h===0||h===24?'midnight':hr(H);$('res').textContent=`${D[d]} at ${tm}: `+(ok?'the door unlocks and you get an alert.':'the door stays locked.')}
db.forEach((b,i)=>b.onclick=()=>{on[i]=on[i]?0:1;code()});r1.oninput=()=>{if(+r2.value<=+r1.value)r2.value=+r1.value+1;code()};r2.oninput=()=>{if(+r1.value>=+r2.value)r1.value=+r2.value-1;code()};
$('grid').onclick=e=>{const r=$('grid').getBoundingClientRect();at=[Math.min(6,Math.max(0,Math.floor((e.clientX-r.left)/(r.width+7)*7))),Math.min(Z-1,Math.max(A,A+Math.floor((e.clientY-r.top)/r.height*(Z-A))))];code()};
$('now').onclick=()=>{const t=new Date;at=[(t.getDay()+6)%7,t.getHours()+t.getMinutes()/60];code()};code();addEventListener('resize',code);

/* camera you can turn */
const view=$('view'),wi=$('wide');let c={x:.42,y:.5},cT={x:.42,y:.5},cr=0,cg=null,cm={x:0,y:0};
function cs(){const a=view.clientWidth,b=view.clientHeight,s=Math.max(b*1.22/1100,a*1.32/2600);wi.style.width=2600*s+'px';wi.style.height=1100*s+'px';cm={x:2600*s-a,y:1100*s-b};cd()}
function cd(){wi.style.transform=`translate3d(${-c.x*cm.x}px,${-c.y*cm.y}px,0)`}
function ck(){cr=0;const e=RM?1:.11;c.x+=(cT.x-c.x)*e;c.y+=(cT.y-c.y)*e;cd();if(Math.abs(cT.x-c.x)+Math.abs(cT.y-c.y)>.0004)cr=requestAnimationFrame(ck)}
const lim=v=>Math.max(0,Math.min(1,v)),look=(x,y)=>{cT={x:lim(x),y:lim(y)};if(!cr)cr=requestAnimationFrame(ck)};
view.addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button)return;cg={x:e.clientX,y:e.clientY,a:cT.x,b:cT.y};view.setPointerCapture(e.pointerId)});view.addEventListener('pointermove',e=>{if(cg)look(cg.a-(e.clientX-cg.x)*1.25/cm.x,cg.b-(e.clientY-cg.y)*1.25/cm.y)});const cu=()=>cg=null;view.addEventListener('pointerup',cu);view.addEventListener('pointercancel',cu);
const step=()=>Math.min(.34,view.clientWidth*.3/cm.x);$('cl').onclick=()=>look(cT.x-step(),cT.y);$('cr').onclick=()=>look(cT.x+step(),cT.y);view.addEventListener('keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k&&e.target===view){e.preventDefault();look(cT.x+k[0]*step(),cT.y+k[1]*.4)}});
cs();addEventListener('resize',cs);
$('f').onsubmit=e=>{e.preventDefault();$('msg').hidden=false;$('f').classList.add('sent')};
window.__T={get s(){return{door,n,win,st:[...st],gl:!!G,c}}};
})();
