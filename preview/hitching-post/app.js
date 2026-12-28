const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)'),top_=$('#top'),gl_=$('#gl'),fl=$('#fl'),sun=$('#sun'),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
document.addEventListener('click',e=>{if(e.target.closest('[data-x]'))e.preventDefault()});
const mb=$('#mb'),nav=$('#nav'),menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};mb.onclick=()=>menu(!nav.classList.contains('open'));addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);mb.focus()}});document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)});
// packages: each one lights its own days
const PK=[[[4,5],[['Rehearsal','Friday for 7 hours'],['Wedding','Saturday from 9am to 10pm']]],[[5],[['Wedding','Saturday from 8am to 10pm']]],[[6],[['Wedding','Sunday from 9am to 10pm']]],[[5,6],[['Rehearsal','Saturday for 7 hours'],['Wedding','Sunday from 9am to 10pm']]],[[0,1,2,3],[['Wedding','Pick any day Monday through Thursday, hours will be determined']]]],pbs=[...document.querySelectorAll('#pb button')],dys=[...document.querySelectorAll('#wire span')],pick=n=>{pbs.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));dys.forEach((d,i)=>d.classList.toggle('on',PK[n][0].includes(i)));$('#pd').innerHTML=PK[n][1].map(r=>`<p><span>${r[0]}</span>${r[1]}</p>`).join('')};pbs.forEach((b,i)=>b.onclick=()=>pick(i));pick(0);
nav.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
// preview form: nothing is sent
$('#form').addEventListener('submit',e=>{e.preventDefault();const F=[['#fn','#fne',v=>v.trim(),'Please enter your name.'],['#fe','#fee',v=>/^\S+@\S+\.\S+$/.test(v.trim()),'Please enter an email address like name@example.com.'],['#fs','#fse',v=>v.trim(),'Please enter a subject.']];let first=null;F.forEach(([i,o,ok,t])=>{const el=$(i),bad=!ok(el.value);$(o).textContent=bad?t:'';el.setAttribute('aria-invalid',bad);bad?el.setAttribute('aria-describedby',o.slice(1)):el.removeAttribute('aria-describedby');if(bad&&!first)first=el});$('#done').textContent=first?'':'This is a design preview. Please contact The Hitching Post at (828) 381-0850.';if(first)first.focus()});
// ---- the evening: their photo, relit
const FS=`precision highp float;uniform sampler2D P,M;uniform vec2 R,S;uniform vec4 C,X;uniform float t,T;uniform vec3 K[14];uniform int N;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 T_(vec2 u){u.y=abs(u.y);return (u-X.xy)/X.zw;}
float mp(vec2 u,float k){vec2 v=clamp(T_(u),vec2(.001),vec2(.999));return texture2D(M,vec2(v.x,(v.y+k)/3.)).r;}
vec3 g3(vec3 a,vec3 b,vec3 c,vec3 d,float x){return x<.4?mix(a,b,smoothstep(.12,.4,x)):x<.72?mix(b,c,(x-.4)/.32):mix(c,d,clamp((x-.72)/.2,0.,1.));}
vec3 sc(vec2 u,float soft){vec3 c=texture2D(P,clamp(T_(u),vec2(.001),vec2(.999)),soft).rgb;c=c*c;float nt=smoothstep(.5,.88,t);c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),nt*.55);
 float L=smoothstep(.42,.7,t),sk=u.y<.6?mp(u,0.):0.,li=mp(u,1.),em=mp(u,2.);li=li*li*2.2;
 vec3 am=g3(vec3(1.),vec3(1.1,.62,.34)*.62,vec3(.34,.2,.36)*.36,vec3(.06,.13,.36)*.36,t);
 float y=clamp(u.y/.5,0.,1.);vec3 s0=c,s1=mix(vec3(.95,.5,.34),vec3(2.2,.95,.25),y),s2=mix(vec3(.16,.1,.34),vec3(1.7,.42,.2),y),s3=mix(vec3(.02,.05,.17),vec3(.07,.13,.33),y);
 vec3 sky=g3(s0,s1,s2,s3,t);
 float stars=step(.9965,h(floor(u*vec2(620.,410.))))*smoothstep(.8,.97,t);sky+=stars*.8;
 vec2 d=(u-S)*vec2(1.5,1.);float r=length(d),up=1.-smoothstep(.58,.8,t);
 vec3 sc_=mix(vec3(1.,.9,.7),vec3(1.,.45,.15),smoothstep(.1,.6,t));
 sky+=sc_*(exp(-r*5.)*1.3+exp(-r*26.)*3.)*up;
 sky+=vec3(.45,.6,1.)*(exp(-r*11.)*.5+exp(-r*3.)*.1)*smoothstep(.76,.92,t);
 vec3 o=c*am;o+=c*sc_*exp(-r*4.2)*1.5*up*smoothstep(.1,.35,t);
 o+=c*vec3(1.,.52,.18)*li*5.2*L;o=mix(o,sky,sk);
 float gold=smoothstep(.12,.42,t)*(1.-smoothstep(.62,.9,t));o+=sc_*(exp(-r*8.)*.3*smoothstep(0.,.3,t)+exp(-r*2.6)*.1*gold)*up*step(u.y,.7);
 o+=vec3(1.,.62,.24)*em*em*4.5*L;return o;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R,u=C.xy+f*C.zw;float w=u.y>.64?mp(u,0.):0.;vec3 o=sc(u,0.);
 if(w>.01){float sh=.664+.0065*u.x+.0045*smoothstep(.45,1.,u.x),d=max(u.y-sh,0.),z=1./(d*5.+.12);
  float a=n(vec2(u.x*26.*z*.5,z*9.+T*.55)),b=n(vec2(u.x*60.*z*.5+T*.3,z*22.-T*.8));vec2 q=vec2((a-.5)*.018+(b-.5)*.01,(a-.5)*.05+(b-.5)*.03)*smoothstep(0.,.12,d+.012);
  vec2 m=vec2(u.x,sh-d*1.75)+q*vec2(1.,1.3);m.y=clamp(m.y,.01,sh);
  vec3 re=sc(m,1.2)*.5+sc(m+vec2(0.,.012),1.6)*.3+sc(m-vec2(.004,.02),1.6)*.2;
  vec3 ph=texture2D(P,clamp(T_(u+q*.35),vec2(.001),vec2(.999))).rgb;ph*=ph;
  vec3 am=g3(vec3(1.),vec3(.9,.58,.36)*.6,vec3(.2,.2,.36)*.36,vec3(.05,.13,.27)*.3,t);
  vec3 wa=mix(ph*am,re*vec3(.74,.86,.86)+ph*am*.16,smoothstep(.12,.55,t));
  vec2 g=(u-vec2(S.x,sh))*vec2(1.5,1.);wa+=vec3(1.,.5,.18)*exp(-g.x*g.x*90.)*smoothstep(.45,.75,a*.6+b*.5)*.55*(1.-smoothstep(.7,.92,t))*smoothstep(.1,.35,t);
  for(int i=0;i<14;i++){if(i>=N)break;vec2 e=(u-K[i].xy)*vec2(1.5,1.);float s=.16+max(K[i].y-.66,0.)*1.7,ag=K[i].z;float gl=exp(-dot(e*vec2(1.,2.6),e*vec2(1.,2.6))*900./(s*s));float st=e.y>0.?exp(-e.x*e.x*9000./(s*s))*exp(-e.y*13./s)*(.45+.9*b):0.;
   wa+=vec3(1.,.5,.16)*(gl*.5+st*.75)*min(ag,1.);float rg=length(e*vec2(1.,2.8));wa+=vec3(.5,.55,.6)*.22*exp(-pow((rg-ag*.05)*160.,2.))*exp(-ag*1.1);}
  o=mix(o,wa,w);}
 o=mix(clamp(o*1.04,0.,1.),1.-exp(-o*mix(1.75,2.2,smoothstep(.4,.9,t))),smoothstep(.1,.42,t));gl_FragColor=vec4(sqrt(o),1.);}`;
let gl,U={},ok=false,W,H,tall,C,X,t=.08,cur=-1,cands=[],auto=null,drag=false,vis=true,still=false,t0=performance.now(),scale=1,slow=0,last=0,used=false;
const IM=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=s});
const cam=()=>{W=top_.clientWidth;H=top_.clientHeight;const a=W/H,ph=1.5;tall=a<1;let w,h;if(a>ph){w=1;h=ph/a}else{h=1;w=a/ph}
 const fx=tall?.76:.5,fy=.46;let n=0;if(tall){const l=$('#st');n=(l.offsetTop+l.offsetHeight+16)/H;h=Math.min(.69/(1-n),.56*ph/a);w=h*a/ph}
 C=[cl(fx-w/2,tall?.525:0,1-w),cl((1-h)*fy/.5*.5,0,1-h),w,h];if(tall){C[0]=cl(fx-w/2,.4,.96-w);C[1]=cl(.283-n*h,-.4,.98-h)}X=tall?[.4,0,.56,1]:[0,0,1,1]};
const sunAt=v=>{const s=tall?[.889,.2,.898,.4]:[.705,.18,.94,.385],k=v;return[s[0]+(s[2]-s[0])*k,s[1]+(s[3]-s[1])*(k*.55+k*k*.45)]};
const px=p=>[(p[0]-C[0])/C[2]*W,(p[1]-C[1])/C[3]*H],uv=(x,y)=>[C[0]+x/W*C[2],C[1]+y/H*C[3]];
const NM=[[.14,'Afternoon'],[.34,'Late afternoon'],[.55,'Sunset'],[.8,'Dusk'],[2,'Night']];
function place(){const v=cl(t,0,1),p=px(sunAt(v)),y=cl(p[1],$('header').offsetHeight+40,H*.64),x=cl(p[0],60,W-(tall?34:54)),l=$('#st');l.style.transform=tall?'':`translate(${Math.min(x,W-l.offsetWidth/2-14)}px,${y+36}px) translate(-50%,0)`;sun.style.transform=`translate(${x}px,${y}px)`;const dn=ss(.6,.74,v);sun.firstElementChild.style.cssText=`opacity:${1-dn};scale:${1-dn*.35}`;sun.lastElementChild.style.opacity=ss(.76,.9,v);top_.style.setProperty('--o',1-.45*ss(.62,.9,v));sun.setAttribute('aria-valuenow',Math.round(v*100));const n=NM.find(a=>v<a[0])[1];if(sun.getAttribute('aria-valuetext')!==n)sun.setAttribute('aria-valuetext',n);$('#st').textContent=v>.7?'Bring the day back':'Drag the sun down'}
function size(){cam();const d=Math.min(devicePixelRatio||1,2),q=Math.min(d,(tall?1000:1800)/W)*scale;gl_.width=Math.round(W*q);gl_.height=Math.round(H*q);fl.width=W*d;fl.height=H*d;fl.getContext('2d').setTransform(d,0,0,d,0,0);place()}
function draw(now){const T=(now-t0)/1000;gl.viewport(0,0,gl_.width,gl_.height);gl.uniform2f(U.R,gl_.width,gl_.height);gl.uniform4fv(U.C,C);gl.uniform4fv(U.X,X);gl.uniform1f(U.t,t);gl.uniform1f(U.T,RM.matches?3:T);gl.uniform2fv(U.S,sunAt(t));const k=new Float32Array(42);cands.forEach((c,i)=>{k[i*3]=c.x;k[i*3+1]=c.y;k[i*3+2]=RM.matches?9:(now-c.b)/1000});gl.uniform3fv(U.K,k);gl.uniform1i(U.N,cands.length);gl.drawArrays(gl.TRIANGLES,0,3);candles(now)}
const wide=y=>{const d=cl((y-.665)/.335,0,1);return(.0072+.031*Math.pow(d,1.15))/C[2]*W};
function candles(now){const x=fl.getContext('2d');x.clearRect(0,0,W,H);[...cands].sort((a,b)=>a.y-b.y).forEach(c=>{const ag=(now-c.b)/1000,T=RM.matches?0:now/1000+c.x*40,w=wide(c.y),gr=RM.matches||!ok?1:ss(0,.5,ag),bob=RM.matches?0:Math.sin(T*1.25)*w*.035,p=px([c.x+(RM.matches?0:Math.sin(T*.21)*.0025),c.y]),X_=p[0],Y=p[1]+bob,e=w*.17,ch=w*.36,fk=1+.1*Math.sin(T*8.3)+.07*Math.sin(T*14.9);
 x.save();x.globalAlpha=gr;
 // light on the water, and rings that keep opening
 let g=x.createRadialGradient(0,0,0,0,0,w*3.4);g.addColorStop(0,`rgba(255,176,82,${.5*fk})`);g.addColorStop(.3,`rgba(255,140,48,${.2*fk})`);g.addColorStop(1,'rgba(255,130,40,0)');x.save();x.translate(X_,p[1]+e*.4);x.scale(1,.3);x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(-w*3.4,-w*3.4,w*6.8,w*6.8);x.restore();
 if(!RM.matches)for(let k=0;k<2;k++){const u=((T*.22+k*.5)%1),R=w*(.55+u*1.5);x.beginPath();x.ellipse(X_,p[1]+e*.35,R,R*.27,0,0,7);x.strokeStyle=`rgba(255,214,160,${.3*(1-u)*Math.min(1,u*5)})`;x.lineWidth=Math.max(.7,w*.03);x.stroke()}
 // the cup's own reflection, broken by the ripples
 for(let k=0;k<7;k++){const u=k/7,sw=w*(.8-.35*u)*(1+.12*Math.sin(T*2.1+k*1.9));x.fillStyle=`rgba(255,${190-60*u|0},${105-60*u|0},${.4*(1-u)})`;x.beginPath();x.ellipse(X_+Math.sin(T*1.7+k*1.3)*w*.05*k*.5,p[1]+e*1.05+ch*(.2+u*2.1),sw/2,ch*.1,0,0,7);x.fill()}
 // dark line where it sits in the water
 x.fillStyle='rgba(3,12,16,.62)';x.beginPath();x.ellipse(X_,Y+e*.3,w*.545,e*1.12,0,0,7);x.fill();
 // cup: warm glass, lowest edge under the surface
 g=x.createLinearGradient(0,Y-ch,0,Y+e);g.addColorStop(0,'#ffd992');g.addColorStop(.45,'#f7a040');g.addColorStop(1,'#8a3f12');x.fillStyle=g;x.beginPath();x.moveTo(X_-w*.5,Y-ch);x.quadraticCurveTo(X_-w*.49,Y,X_-w*.41,Y+e*.15);x.ellipse(X_,Y+e*.15,w*.41,e*.8,0,Math.PI,0,true);x.quadraticCurveTo(X_+w*.49,Y,X_+w*.5,Y-ch);x.closePath();x.fill();
 g=x.createRadialGradient(X_,Y-ch,0,X_,Y-ch,w*.5);g.addColorStop(0,'#fffbe2');g.addColorStop(.45,'#ffe0a0');g.addColorStop(1,'#f0a24c');x.fillStyle=g;x.beginPath();x.ellipse(X_,Y-ch,w*.5,e,0,0,7);x.fill();x.strokeStyle='rgba(255,240,210,.75)';x.lineWidth=Math.max(.5,w*.022);x.stroke();
 // flame and its glow
 const fh=w*.62*fk,fy=Y-ch+e*.1,sway=RM.matches?0:Math.sin(T*2.7)*w*.03;x.globalCompositeOperation='lighter';g=x.createRadialGradient(X_,fy-fh*.5,0,X_,fy-fh*.5,w*1.7);g.addColorStop(0,`rgba(255,205,120,${.75*fk})`);g.addColorStop(.25,`rgba(255,160,64,${.25*fk})`);g.addColorStop(1,'rgba(255,140,40,0)');x.fillStyle=g;x.fillRect(X_-w*1.7,fy-fh*.5-w*1.7,w*3.4,w*3.4);x.globalCompositeOperation='source-over';
 g=x.createLinearGradient(0,fy-fh,0,fy);g.addColorStop(0,'#ffc65c');g.addColorStop(.5,'#fff6cf');g.addColorStop(1,'#ffb347');x.fillStyle=g;x.beginPath();x.moveTo(X_+sway,fy-fh);x.bezierCurveTo(X_+w*.17,fy-fh*.42,X_+w*.12,fy,X_,fy);x.bezierCurveTo(X_-w*.12,fy,X_-w*.17,fy-fh*.42,X_+sway,fy-fh);x.fill();x.restore()})}
function tick(now){if(!ok)return;if(auto){const k=cl((now-auto.b)/auto.d,0,1);t=auto.a+(auto.z-auto.a)*(k*k*(3-2*k));place();if(k>.72&&!cands.length)drop(W*(tall?.36:.44),H*.86);if(k>=1){auto=null;if(cands.length===1)drop(W*(tall?.74:.63),H*.8)}}
 if(vis&&!document.hidden){const mv=auto||drag;if(scale<1&&!mv&&!still){still=scale;scale=1;size();draw(now);last=0}else if(still&&mv){scale=still;still=false;size()}
 if(still)candles(now);else draw(now);if(still)last=0;else if(last){slow=slow*.9+(now-last)*.1;if(!window.__hold&&slow>45&&scale>.5&&now-t0>1500){scale*=.75;slow=20;size();draw(now)}}last=now}else last=0;if(!RM.matches||auto)requestAnimationFrame(tick)}
const redraw=()=>{if(ok&&RM.matches)draw(performance.now());else if(!ok)candles(performance.now())};
function setT(v){t=cl(v,0,1);place();if(still)draw(performance.now());else redraw()}
function start(){if(!used&&!auto){if(RM.matches){setT(.94)}else auto={a:t,z:.94,b:performance.now()+900,d:5200}}}
async function init(){size();try{gl=gl_.getContext('webgl',{antialias:false,alpha:true,preserveDrawingBuffer:!!window.__keep});if(!gl)throw 0;const s=tall?'tall':'wide',[a,b]=await Promise.all([IM(`assets/pond-${s}.webp`),IM(`assets/maps-${s}.webp`)]);
 const sh=(k,c)=>{const o=gl.createShader(k);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
 [a,b].forEach((i,k)=>{gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[q,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,q,v);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i)});
 'P M R S C X t T N'.split(' ').forEach(k=>U[k]=gl.getUniformLocation(p,k));U.K=gl.getUniformLocation(p,'K[0]');gl.uniform1i(U.P,0);gl.uniform1i(U.M,1);
 ok=true;gl_._s=s;draw(performance.now());requestAnimationFrame(()=>requestAnimationFrame(()=>gl_.classList.add('on')));if(!RM.matches)requestAnimationFrame(tick);if(!window.__hold)start()}catch(e){if(e&&e.message)console.warn(e.message);ok=false;t=.08;sun.style.display=$('#st').style.display='none'}}
const drop=(x,y)=>{const p=uv(x,y);cands.push({x:p[0],y:cl(p[1],.695,C[1]+C[3]*.985),b:performance.now(),f:cands.length%2});if(cands.length>14)cands.shift();if(still)draw(performance.now());$('#live').textContent=`${cands.length} candle${cands.length>1?'s':''} on the water`;redraw()};
$('#water').addEventListener('click',e=>{const b=top_.getBoundingClientRect();if(e.detail)drop(e.clientX-b.left,e.clientY-b.top);else drop(W*(.18+.64*((cands.length*.382+.4)%1)),H*(.8+.12*((cands.length*.618)%1)))});
const take=()=>{used=true;auto=null};
sun.addEventListener('pointerdown',e=>{take();drag=true;sun.setPointerCapture(e.pointerId);e.preventDefault();sun.focus({preventScroll:true})});
sun.addEventListener('pointermove',e=>{if(!drag)return;const y=e.clientY-top_.getBoundingClientRect().top;let a=0,b=1;for(let i=0;i<16;i++){const m=(a+b)/2;px(sunAt(m))[1]<y?a=m:b=m}setT(a)});
['pointerup','pointercancel'].forEach(k=>sun.addEventListener(k,()=>drag=false));
sun.addEventListener('keydown',e=>{const d={ArrowDown:.05,ArrowRight:.05,ArrowUp:-.05,ArrowLeft:-.05,PageDown:.2,PageUp:-.2,Home:-1,End:1}[e.key];if(d){e.preventDefault();take();setT(t+d)}});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const o=tall;size();if(ok&&o!==tall){ok=false;init()}else if(ok)draw(performance.now());else redraw()},120)});
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(top_);document.fonts&&document.fonts.ready.then(()=>{size();if(ok)draw(performance.now())});RM.addEventListener('change',()=>{if(!RM.matches&&ok)requestAnimationFrame(tick)});
window.__hp={set:v=>{take();setT(v)},get:()=>({t,ok,n:cands.length,auto:!!auto,scale})};init();
