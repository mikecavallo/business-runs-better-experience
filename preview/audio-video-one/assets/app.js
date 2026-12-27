(()=>{
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const burger=$('.burger'),nav=$('#nav');const menu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.textContent=o?'Close':'Menu'};
burger.onclick=()=>menu(!nav.classList.contains('open'));nav.onclick=e=>e.target.closest('a')&&menu(false);addEventListener('keydown',e=>e.key==='Escape'&&menu(false));

/* The picture on the screen: our own fireworks over a lake, drawn small, then lit into the room */
const PW=640,PH=360,pic=Object.assign(document.createElement('canvas'),{width:PW,height:PH}),x=pic.getContext('2d'),HZ=246;
const tiny=Object.assign(document.createElement('canvas'),{width:12,height:8}),tx=tiny.getContext('2d',{willReadFrequently:true});
const back=Object.assign(document.createElement('canvas'),{width:PW,height:PH});{
  const b=back.getContext('2d');let g=b.createLinearGradient(0,0,0,HZ);g.addColorStop(0,'#060a1c');g.addColorStop(.6,'#10213f');g.addColorStop(.86,'#2c4a5e');g.addColorStop(1,'#c98a52');b.fillStyle=g;b.fillRect(0,0,PW,HZ);
  let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;b.fillStyle='#fff';for(let i=0;i<110;i++){b.globalAlpha=.15+R()*.5;const r=R()*1.1;b.fillRect(R()*PW,R()*150,r+.4,r+.4)}b.globalAlpha=1;
  const hill=(c,y,a,f,p)=>{b.fillStyle=c;b.beginPath();b.moveTo(0,HZ);for(let i=0;i<=PW;i+=4)b.lineTo(i,y-a*(Math.sin(i*f+p)+.5*Math.sin(i*f*2.3+p*2)+.18*Math.sin(i*f*7+p)));b.lineTo(PW,HZ);b.fill()};
  hill('#1a2b3d',214,15,.011,1);hill('#101d2c',230,10,.017,3.4);
  b.fillStyle='#0a131e';b.beginPath();b.moveTo(0,HZ);for(let i=0;i<=PW;i+=3)b.lineTo(i,239-3*Math.abs(Math.sin(i*.31))-3*Math.abs(Math.sin(i*.117+1)));b.lineTo(PW,HZ);b.fill();
  for(let i=0;i<34;i++){b.fillStyle=R()>.3?'#ffcf7d':'#ff9d5c';b.fillRect(R()*PW,HZ-2-R()*5,1.6,1.6)}
}
const HUE=[[255,196,84],[255,86,72],[92,216,232],[190,120,255],[120,240,150],[255,140,200]];
let slow=0,shells=[],next=.2,T=0,hue=0,seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const soft=Object.assign(document.createElement('canvas'),{width:160,height:62}),sx=soft.getContext('2d');
function shell(px,py,big){const k=hue++%HUE.length,c=HUE[k],d=HUE[(k+2)%HUE.length],n=big?96:72,G=[[],[],[],[]];
  for(let i=0;i<n;i++){const a=i*2.39996+rnd()*.25,z=1-2*(i+.5)/n,q=Math.sqrt(1-z*z),v=(big?178:142)*(.9+.16*rnd());G[(i%5?0:1)+(rnd()>.45?0:2)].push([Math.cos(a)*q*v,Math.sin(a)*q*v])}
  shells.push({x:px,y:py,t:-.8,G,c,d})}
const reach=u=>(1-Math.exp(-2.1*u))/2.1*1.5,fall=u=>17*u*u;
function picture(dt){
  T+=dt;next-=dt;if(next<0){shell(84+rnd()*472,60+rnd()*62,rnd()>.45);next=1.05+rnd()*.7}
  x.globalCompositeOperation='source-over';x.drawImage(back,0,0);x.globalCompositeOperation='lighter';x.lineCap='round';
  for(const s of shells){s.t+=dt;
    if(s.t<0){const k=(s.t+.8)/.8,e=1-(1-k)*(1-k),y=HZ+(s.y-HZ)*e;for(let m=0;m<3;m++){x.strokeStyle=`rgba(255,214,150,${[.16,.4,.95][m]})`;x.lineWidth=[1,1.3,1.8][m];x.beginPath();x.moveTo(s.x,y);x.lineTo(s.x,Math.min(HZ,y+[44,22,5][m]*(1-k*.75)));x.stroke()}continue}
    const t=s.t,g=x.createRadialGradient(s.x,s.y,0,s.x,s.y,190),a=.72*Math.min(1,t*8)*Math.exp(-t*1.7);g.addColorStop(0,`rgba(${s.c},${a})`);g.addColorStop(.35,`rgba(${s.c},${a*.36})`);g.addColorStop(1,`rgba(${s.c},0)`);x.fillStyle=g;x.fillRect(s.x-190,0,380,HZ);
    s.G.forEach((P,gi)=>{const life=gi>1?1.75:2.35,f=Math.min(1,(life-t)/.95);if(f<=0)return;const c=gi%2?s.d:s.c,len=.34+t*.3,N=slow?3:5;
      // each trail is drawn in short lengths, faint near the centre and brighter toward the tip
      for(let m=0;m<N;m++){const u0=Math.max(0,t-len*(1-m/N)),u1=Math.max(0,t-len*(1-(m+1)/N));if(u1<=0)continue;const A=reach(u0),B=reach(u1),F=fall(u0),K=fall(u1);x.strokeStyle=`rgba(${c},${f*(.07+.68*Math.pow((m+1)/N,2.2))})`;x.lineWidth=.8+.75*(m+1)/N;x.beginPath();for(const p of P){x.moveTo(s.x+p[0]*A,s.y+p[1]*A+F);x.lineTo(s.x+p[0]*B,s.y+p[1]*B+K)}x.stroke()}
      const R=reach(t),Y=fall(t),w=Math.max(0,1-t*.55),r=t<.5?2.9:2.3;x.fillStyle=`rgba(${c.map(v=>Math.round(v+(255-v)*(.35+.5*w)))},${f})`;x.beginPath();for(const p of P){const X=s.x+p[0]*R,V=s.y+p[1]*R+Y;x.moveTo(X+r*.5,V);x.arc(X,V,r*.5,0,6.283)}x.fill()});
    if(t<.16){x.fillStyle=`rgba(255,250,235,${1-t/.16})`;x.beginPath();x.arc(s.x,s.y,7+t*60,0,6.283);x.fill()}
  }
  shells=shells.filter(s=>s.t<2.35);
  // the lake: a small, soft copy of the sky, upside down, moved by slow ripples
  x.globalCompositeOperation='source-over';sx.drawImage(pic,0,0,PW,HZ,0,0,160,62);
  for(let y=HZ;y<PH;y+=3){const k=(y-HZ)/(PH-HZ),sy=61-(y-HZ)*.52,o=Math.sin(y*.42+T*1.7)*(1+k*6)+Math.sin(y*.17-T*1.1)*k*6;x.drawImage(soft,0,Math.max(0,sy-1.5),160,2.5,o-8,y,PW+16,3)}
  x.fillStyle='rgba(6,14,28,.46)';x.fillRect(0,HZ,PW,PH-HZ);
  tx.drawImage(pic,0,0,12,8);const d=tx.getImageData(0,0,12,8).data;for(let z=0;z<6;z++){const c=[0,0,0];for(let j=0;j<4;j++)for(let i=0;i<4;i++){const o=(((z/3|0)*4+j)*12+z%3*4+i)*4;for(let k=0;k<3;k++)c[k]+=Math.pow(d[o+k]/255,2.2)/16}for(let k=0;k<3;k++)zone[z*3+k]+=(c[k]*ZG-zone[z*3+k])*(dt?Math.min(1,dt*14):1)}
}
const ZG=9,zone=new Float32Array(18);

/* The room: every light was rendered alone; the dimmer mixes them */
const cv=$('.room'),hero=$('.hero'),dim=$('#dim'),gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});
const VS='attribute vec2 p;varying vec2 v;uniform vec4 fit;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5)*fit.xy+fit.zw;gl_Position=vec4(p,0,1);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D t0,t1,t2,t3,t4,t5,tp;uniform vec3 mA,mL,mZ,mY;uniform float mB;uniform vec3 cS,cI,cK,L1,L2,L3,bias,shadeC;uniform vec3 z[6];uniform mat3 H;uniform float shade,ex,pg,seed;
vec3 g(vec3 c){return pow(c,vec3(2.4));}
vec3 tm(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 T=pow(texture2D(t0,v).rgb,vec3(2.2)),a=g(texture2D(t1,v).rgb)*mA,l=g(texture2D(t2,v).rgb)*mL,p=g(texture2D(t3,v).rgb)*mZ,q=g(texture2D(t4,v).rgb)*mY,b=texture2D(t5,v).rgb;
float lit=1.-smoothstep(shade-.012,shade+.012,b.g),o=smoothstep(.4,.6,b.b);
vec3 c=a.r*cS*lit+a.g*cI+a.b*cK*mix(1.,lit,o)+l.r*L1+l.g*L2+l.b*L3+p.r*z[0]+p.g*z[1]+p.b*z[2]+q.r*z[3]+q.g*z[4]+q.b*z[5]+pow(b.r,2.4)*mB*bias;
c=T*c+o*(1.-lit)*shadeC*(.86+.14*step(.5,fract(b.g*46.)));
vec3 h=H*vec3(v,1.);vec2 s=h.xy/h.z;if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.){vec3 k=pow(texture2D(tp,s).rgb,vec3(2.2));vec2 e=smoothstep(vec2(0.),vec2(.004,.007),s)*smoothstep(vec2(0.),vec2(.004,.007),1.-s);c+=k*pg*e.x*e.y/ex;}
c=tm(c*ex);c=pow(c,vec3(1./2.2));float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+seed)*43758.5453);gl_FragColor=vec4(c+(n-.5)/190.,1.);}`;
document.fonts&&document.fonts.ready.then(()=>size());
let U={},view='',R=null,ready=false,value=100,shown=100,auto=0,dirty=true,scale=1;
const mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};
function prog(){const s=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o},p=gl.createProgram();gl.attachShader(p,s(gl.VERTEX_SHADER,VS));gl.attachShader(p,s(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  U=new Proxy({},{get:(o,k)=>k in o?o[k]:o[k]=gl.getUniformLocation(p,k)});['t0','t1','t2','t3','t4','t5','tp'].forEach((n,i)=>gl.uniform1i(U[n],i))}
const tex=(i,src)=>{gl.activeTexture(gl.TEXTURE0+i);const t=tex[i]||(tex[i]=gl.createTexture());gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)};
function homog(q){ // image position -> place on the screen (0..1)
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q.map(p=>[p[0],1-p[1]]),dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/D,h=(dx1*sy-sx*dy1)/D,m=[x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h,1],[a,b,c,d,e,f,G,Hh,i]=m;
  return new Float32Array([e*i-f*Hh,f*G-d*i,d*Hh-e*G,c*Hh-b*i,a*i-c*G,b*G-a*Hh,b*f-c*e,c*d-a*f,a*e-b*d])}
async function load(){const n=matchMedia('(max-width:900px),(max-width:1180px) and (max-aspect-ratio:11/10)').matches?'phone':'wide';if(n===view)return;view=n;const r=ROOM[n],im=await Promise.all([0,1,2,3,4,5].map(i=>{const m=new Image;m.src=`assets/${n}-${i}.avif`;return m.decode().then(()=>m)}));if(view!==n)return;R=r;im.forEach((m,i)=>tex(i,m));const k=r.max;gl.uniform3fv(U.mA,k.slice(0,3));gl.uniform3fv(U.mL,k.slice(3,6));gl.uniform3fv(U.mZ,k.slice(6,9));gl.uniform3fv(U.mY,k.slice(9,12));gl.uniform1f(U.mB,k[12]);gl.uniformMatrix3fv(U.H,false,homog(r.screen));if(!ready&&hero.classList.contains('still')&&+dim.value===100)dim.value=45;if(!ready){value=shown=+dim.value}size();probe();draw();cv.classList.add('on');setTimeout(()=>hero.classList.remove('still'),700);if(!ready){ready=true;document.documentElement.dataset.ready=1;start()}}
function size(){if(!R)return;const tb=$('.say p').getBoundingClientRect().bottom-hero.getBoundingClientRect().top,w=hero.clientWidth,h=hero.clientHeight,d=Math.min(devicePixelRatio||1,2,1920/w)*scale;cv.width=Math.round(w*d);cv.height=Math.round(h*d);gl.viewport(0,0,cv.width,cv.height);const A=w/h,B=R.w/R.h,fx=A>B?1:A/B,fy=A>B?B/A:1,px=view==='phone'?.5:.62;gl.uniform4f(U.fit,fx,fy,(1-fx)*px,view==='phone'?Math.max(0,Math.min(1-fy,.318-fy*(tb+6)/h)):(1-fy)*.72);dirty=true}
function probe(){const b=new Uint8Array(4),go=()=>{const a=performance.now();draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);return performance.now()-a};go();const ms=Math.min(go(),go());if(ms>12){slow=1;scale=Math.max(.5,Math.min(1,Math.sqrt(9/ms)));size()}}
function draw(){const t=1-shown/100,W=[1,.60,.27],m=(c,k)=>[c[0]*k,c[1]*k,c[2]*k],f=1-ss(.04,.44,t),day=1-ss(.12,.66,t),scr=ss(.30,.52,t);
  const l3=3.2*(1-ss(.52,.64,t)),l1=.95*(1-ss(.65,.78,t)),l2=.8*(1-ss(.79,.94,t)),wake=mix(.55,1,ss(.1,.4,t));
  gl.uniform1f(U.shade,mix(-.05,1.05,f));gl.uniform3fv(U.cS,m([1,mix(.72,.88,day),mix(.42,.70,day)],1.15*mix(.6,1,day)));gl.uniform3fv(U.cI,m([1,.88,.72],1.25*f*day));gl.uniform3fv(U.cK,m([.80,.90,1],mix(.007,1.75,day*mix(.10,1,f))));
  gl.uniform3fv(U.shadeC,m([.95,.80,.62],.34*day*day+.004));gl.uniform3fv(U.L1,m(W,l1*wake));gl.uniform3fv(U.L2,m(W,l2*wake));gl.uniform3fv(U.L3,m(W,l3*wake));
  const g=scr*mix(.55,1,ss(.5,1,t));gl.uniform3fv(U['z[0]']||U.z,Array.from(zone,v=>v*g));gl.uniform3fv(U.bias,m([.95,.97,1],.30*scr));gl.uniform1f(U.pg,scr*mix(.8,1.12,t));gl.uniform1f(U.ex,mix(view==='phone'?.84:.95,1.75,ss(.35,1,t)));gl.uniform1f(U.seed,T%7);
  gl.drawArrays(gl.TRIANGLES,0,3);dirty=false}
const words=v=>v>80?'Lights full, sun in the room':v>55?'Shades coming down, lamps on':v>35?'Lamps on, screen on':v>8?'Lamps going out one by one':'Dark, only the screen';
function set(v){value=v;dim.setAttribute('aria-valuetext',words(v));if(still){shown=v;draw()}}
let asked=!still;dim.addEventListener('input',()=>{auto=0;if(!asked){asked=true;boot()}set(+dim.value)});dim.addEventListener('pointerdown',()=>auto=0);dim.addEventListener('keydown',()=>auto=0);
let vis=true,last=0,ptime=0,cost=[];
function start(){for(let i=0;i<46;i++)picture(.05);if(still){for(let k=0;k<20&&!shells.some(s=>s.t>.5&&s.t<1);k++)picture(.1);tex(6,pic);set(+dim.value);return}
  tex(6,pic);new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(hero);if(+dim.value===100){value=shown=100;auto=1}else set(+dim.value);last=performance.now();requestAnimationFrame(loop)}
let t0=0;function loop(n){requestAnimationFrame(loop);const dt=Math.min(.1,(n-last)/1000);last=n;if(!vis||document.hidden)return;
  if(auto){t0+=dt;if(t0>1.1){const k=Math.min(1,(t0-1.1)/4.2),v=100-56*(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2);dim.value=v;set(v);if(k===1)auto=0}}
  const move=Math.abs(value-shown)>.05;if(move){shown+=(value-shown)*Math.min(1,dt*9);dirty=true}else shown=value;
  ptime+=dt;const on=shown<72;if(on&&ptime>(slow?(move?.14:.08):.032)){picture(Math.min(.12,ptime));ptime=0;tex(6,pic);dirty=true}
  if(dirty){const a=performance.now();draw();if(cost.length<24&&(cost.push(dt),cost.length===24)){cost.sort((p,q)=>p-q);if(cost[12]>.030&&scale>.4){scale*=.7;slow=1;size();cost=[]}}}}
addEventListener('resize',()=>{if(!asked||!gl||!window.ROOM)return;load().catch(fail);size();if(still)draw()});
const fail=()=>{hero.classList.add('still','nogl');cv.classList.remove('on')};
function boot(){try{prog();load().catch(fail)}catch(e){fail()}}
if(!gl||!window.ROOM)fail();else if(still){hero.classList.add('still');dim.value=45}else{boot();setTimeout(()=>{if(!ready)hero.classList.add('still')},1400)}
cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{for(let i=0;i<7;i++)tex[i]=0;prog();view='';load().catch(fail)});

/* Links that belong to pages this concept doesn't have */
document.addEventListener('click',e=>e.target.closest('[data-still]')&&e.preventDefault());
/* Records: pull one out and the line below names it */
const recs=[...document.querySelectorAll('.rec')],said=$('.pulled b');
recs.forEach(r=>r.onclick=()=>{recs.forEach(o=>o.setAttribute('aria-pressed',o===r));said.textContent=r.innerText.replace(/\s+/g,' ').trim()});
/* Photos open larger */
const big=$('.big'),bi=big.querySelector('img');document.querySelectorAll('.work').forEach(w=>w.onclick=()=>{bi.src=w.dataset.full;const ph=w.querySelector('.photo'),r=ph.getAttribute('width')/ph.getAttribute('height');big.style.maxWidth=`min(94vw,${(86*r).toFixed(1)}vh,${r>2?1500:1000}px)`;bi.alt=w.querySelector('.photo').alt.replace(' Open larger photo.','');big.showModal()});
big.onclick=e=>{if(e.target!==bi)big.close()};
/* The reading lamp comes on when you reach the chair */
const con=$('.contact'),lamp=$('.lamp'),light=o=>{con.classList.toggle('on',o);lamp.setAttribute('aria-pressed',o)};let own=false;
lamp.onclick=()=>{own=true;light(!con.classList.contains('on'))};new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();own||light(true)}},{threshold:.45}).observe($('.chair'));
const form=$('form');form.addEventListener('focusin',()=>own||light(true));form.onsubmit=e=>{e.preventDefault();$('.note').textContent='This is a design preview. Please contact Audio Video One at 919-338-0921.'};
})();
