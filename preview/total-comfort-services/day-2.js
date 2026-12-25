// One day over the van. The sky is drawn by a shader; the van, ground and buildings are the company's own photo,
// relit from three light masks: where the sky is, how close each spot is to the sky, and where the van is.
(()=>{
const hero=document.getElementById('hero'),cv=document.getElementById('sky'),ph=document.getElementById('van'),sun=document.getElementById('sun'),btn=document.getElementById('flip'),line=document.getElementById('line'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const LINES=[['We offer services from sun up to sun down.','See it at night'],['Emergency services 24/7 for your comfort.','See it by day']];
let mode=-1;const say=n=>{if(n===mode)return;mode=n;line.textContent=LINES[n][0];btn.textContent=LINES[n][1];hero.classList.toggle('night',!!n);};
const gl=cv.getContext('webgl',{alpha:false,antialias:false});
if(!gl){cv.remove();sun.remove();hero.classList.add('flat');let n=0;btn.addEventListener('click',()=>{n=1-n;say(n);});say(0);return;}
const VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D P,M;uniform vec2 R,B;uniform vec4 I;uniform float el,ni,T,wide;uniform vec3 C;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
void main(){
 vec2 px=v*R;vec2 q=(px-I.xy)/I.zw;
 vec4 m=texture2D(M,clamp(q,vec2(.001),vec2(.999)));float sky=q.y<.02?1.:m.r;
 float day=smoothstep(.02,.42,el),low=smoothstep(-.3,.02,el)*(1.-smoothstep(.12,.55,el));
 // sky
 float y=clamp((px.y-0.)/(I.y+I.w*.5),0.,1.);
 vec2 d=(px-C.xy)/C.z;float r=length(d);
 vec3 z=mix(vec3(.012,.026,.085),vec3(.055,.21,.52),day),hz=mix(vec3(.055,.125,.30),vec3(.32,.60,.86),day);
 z=mix(z,vec3(.10,.115,.32),low*.85);hz=mix(hz,vec3(.72,.34,.36),low*.9);
 vec3 s=mix(z,hz,pow(y,1.35));
 float near=exp(-length((px-C.xy)/R.y*vec2(.75,1.25))*3.1);
 s=mix(s,vec3(1.,.56,.24),low*near*.95);s+=vec3(.16,.17,.14)*day*near;
 // clouds: long high streaks, lit from below when the sun is low
 vec2 cp=vec2(px.x/R.y*2.1+T*.006,px.y/R.y*7.5);float c=fb(cp+fb(cp*.7+3.)*1.4);c=smoothstep(.5,.86,c)*smoothstep(0.,.25,y)*smoothstep(1.15,.55,y);
 vec3 cc=mix(vec3(.07,.10,.19),vec3(.86,.93,1.),day);cc=mix(cc,mix(vec3(.62,.30,.42),vec3(1.,.66,.38),near*1.6),low);
 s=mix(s,cc,c*mix(.34,.72,max(low,ni*.3)));
 s*=R.x<821.?mix(.8,1.,smoothstep(.2,.52,px.y/R.y)):mix(.84,1.,smoothstep(.1,.5,px.x/R.x));
 // stars and moon
 vec2 g=px/5.;vec2 gi=floor(g);float st=step(.992,h(gi))*smoothstep(.5,.0,length(fract(g)-.5));
 s+=st*ni*(1.-y*.7)*(1.-c)*(.55+.45*sin(T*2.+h(gi+3.)*40.))*vec3(.9,.95,1.);
 float disc=smoothstep(1.03,.97,r);
 vec3 sc=mix(vec3(1.,.96,.80),vec3(1.,.74,.36),low);
 if(ni<.5){s=mix(s,sc,disc);s+=sc*(exp(-r*1.15)*.5+exp(-r*.36)*.2)*(1.-disc)*(.45+.55*smoothstep(-.2,.1,el));}
 else{float mr=fb(d*2.3+9.);vec3 mc=vec3(.93,.95,.98)*(.72+.4*mr)*(1.-.35*smoothstep(.2,1.1,length(d-vec2(-.35,-.25))));s=mix(s,mc,disc);s+=vec3(.35,.45,.7)*(exp(-r*.9)*.35+exp(-r*.25)*.14)*(1.-disc);}
 // the photo, relit
 vec3 o=texture2D(P,clamp(q,vec2(.001),vec2(.999))).rgb;float L=dot(o,vec3(.3,.59,.11));
 float side=1.-smoothstep(0.,1.1,abs(px.x-C.x)/R.x);
 vec3 dawn=mix(vec3(L),o,.86)*mix(vec3(.46,.42,.62),vec3(1.16,.80,.58),side*.75+.1);dawn+=vec3(1.,.5,.2)*m.g*(1.-m.r)*side*.5*(.35+L);
 vec3 nt=mix(vec3(L),o,.62)*mix(vec3(.12,.16,.29),vec3(.46,.52,.68),m.b);nt+=vec3(.25,.33,.5)*m.g*(1.-m.r)*.16;
 // night: lamp on the building, headlight, tail light
 float asp=I.w/I.z;vec2 k=vec2(1.,asp);
 vec2 w=(q-vec2(.8855,.584))*k;float wl=exp(-length(w*vec2(1.,w.y>0.?.7:1.5))*6.2);nt+=o*vec3(1.,.72,.40)*wl*2.3*mix(1.,.6,m.b)+vec3(1.,.82,.55)*exp(-length(w)*190.)*1.3;
 vec2 hl=(q-vec2(.9455,.672))*k;float hd=length(hl*vec2(1.,1.25));nt+=vec3(1.,.93,.78)*(exp(-hd*95.)*1.5+exp(-hd*22.)*.42);
 float beam=smoothstep(-.004,.05,hl.x)*exp(-abs(hl.y-.30*hl.x-.03)*22.);nt+=o*vec3(1.,.92,.75)*beam*1.1*(1.-m.b);
 vec2 gp=(q-vec2(1.02,.90))*k;nt+=o*vec3(1.,.9,.7)*exp(-length(gp*vec2(.55,1.9))*7.)*.95*(1.-m.b);
 vec2 tl=(q-vec2(.083,.575))*k;nt+=vec3(1.,.06,.04)*(exp(-length(tl)*60.)*.75+exp(-length(tl)*13.)*.13);
 vec3 p=mix(o,dawn,low);p=mix(p,nt,ni);
 vec3 f=mix(p,s,sky);f+=(h(px+T)-.5)*.012;gl_FragColor=vec4(f,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o;};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U={};for(const n of['P','M','R','B','I','el','ni','T','C'])U[n]=gl.getUniformLocation(pr,n);gl.uniform1i(U.P,0);gl.uniform1i(U.M,1);
const mask=new Image();let W=0,H=0,ok=0,t=.5,goal=null,raf=0,seen=true,drag=null,arc,t0=0,q=1,intro=null;
function size(){W=hero.clientWidth;H=hero.clientHeight;q=Math.min(devicePixelRatio||1,W<821?2:1.5);cv.width=W*q;cv.height=H*q;gl.viewport(0,0,cv.width,cv.height);
  const r=ph.getBoundingClientRect(),h=hero.getBoundingClientRect();I=[r.left-h.left,r.top-h.top,r.width,r.height];
  const roof=I[1]+I[3]*.455,small=W<821,R=small?23:Math.max(30,W*.026);arc=small?{x0:W*.06,x1:W*.95,y:roof+I[3]*.1,top:roof-Math.min(120,Math.max(84,roof*.24)),R}:{x0:W*.44,x1:W*.985,y:roof+I[3]*.07,top:Math.max(R*1.9,roof*.24),R};sun.style.setProperty('--r',R+'px');}
let I=[0,0,1,1];
// t: 0 before dawn, .06 to .6 the sun crosses, after .66 the moon comes up
const where=t=>{const n=t>.635,f=n?(t-.655)/.62:(t-.05)/.55;const e=Math.sin(Math.max(-.12,Math.min(1.12,f))*Math.PI);return{n,f,e,x:arc.x0+(arc.x1-arc.x0)*f,y:arc.y-(arc.y-arc.top)*e+(f<0||f>1?arc.R*1.5:0)};};
function draw(now){
  raf=0;if(!ok)return;
  if(intro){const f=Math.min(1,(now-intro.s)/intro.d);t=intro.a+(intro.b-intro.a)*(1-Math.pow(1-f,3));if(f>=1)intro=null;}
  else if(goal!==null&&!drag){t+=(goal-t)*.055;if(Math.abs(goal-t)<.0006){t=goal;goal=null;}}
  const p=where(t),el=p.n?-.5:p.e,ni=Math.max(0,Math.min(1,(t-.585)/.07));
  gl.uniform2f(U.R,W,H);gl.uniform4f(U.I,...I);gl.uniform1f(U.el,t<.05?-.3+t*6:p.n?-.4:el);gl.uniform1f(U.ni,t<.05?1-t/.05:ni);gl.uniform1f(U.T,calm.matches?0:(now-t0)/1000);gl.uniform3f(U.C,p.x,p.y,arc.R*(p.n?.84:1));gl.drawArrays(gl.TRIANGLES,0,3);
  sun.style.transform=`translate(${p.x}px,${p.y}px)`;sun.classList.toggle('down',p.y>arc.y+4);
  const v=Math.round(t*100);if(+sun.getAttribute('aria-valuenow')!==v){sun.setAttribute('aria-valuenow',v);sun.setAttribute('aria-valuetext',t<.12?'Sunrise':t<.25?'Morning':t<.42?'Midday':t<.53?'Afternoon':t<.63?'Sunset':'Night');}
  say(t>.6?1:0);
  if(seen&&!document.hidden&&(!calm.matches||goal!==null||intro))raf=requestAnimationFrame(draw);
}
const wake=()=>{if(ok&&!raf)raf=requestAnimationFrame(draw);};
const DAY=.27,NIGHT=.86,set=v=>{intro=null;hero.classList.add('used');if(calm.matches){t=v;goal=null;}else goal=v;wake();};
btn.addEventListener('click',()=>set(mode?DAY:NIGHT));
sun.addEventListener('keydown',e=>{const s={ArrowRight:.04,ArrowUp:.04,ArrowLeft:-.04,ArrowDown:-.04,PageUp:.15,PageDown:-.15}[e.key];if(e.key==='Home')set(.09);else if(e.key==='End')set(.95);else if(s)set(Math.max(.07,Math.min(.95,(goal??t)+s)));else return;e.preventDefault();});
const down=e=>{if(!ok||e.button||e.target.closest('a,.btn'))return;const h=hero.getBoundingClientRect();if(e.pointerType!=='mouse'&&e.target!==sun)return;if(e.target!==sun&&e.clientY-h.top>arc.y)return;
  intro=null;goal=null;drag={x:e.clientX,t,id:e.pointerId};hero.classList.add('used','grab');hero.setPointerCapture(e.pointerId);if(e.cancelable&&e.target===sun)e.preventDefault();wake();};
hero.addEventListener('pointerdown',down);
hero.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;t=Math.max(.07,Math.min(.95,drag.t+(e.clientX-drag.x)/(arc.x1-arc.x0)*.55));wake();});
const up=()=>{if(!drag)return;drag=null;hero.classList.remove('grab');if(t>.585&&t<.72)goal=.76;wake();};
for(const n of['pointerup','pointercancel','lostpointercapture'])hero.addEventListener(n,up);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake();}).observe(hero);
document.addEventListener('visibilitychange',wake);
new ResizeObserver(()=>{if(ok){size();wake();if(calm.matches)draw(performance.now());}}).observe(hero);
function go(){if(ok||!ph.complete||!ph.naturalWidth||!mask.complete||!mask.naturalWidth)return;
  [ph,mask].forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);});
  ok=1;size();t0=performance.now();if(calm.matches)t=DAY;else{t=.02;intro={s:t0+250,d:4200,a:.02,b:DAY};}
  hero.classList.add('live');draw(t0);}
ph.addEventListener('load',go);mask.addEventListener('load',go);mask.src='assets/light.webp';say(0);go();
})();
