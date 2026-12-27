(()=>{
const D=document,R=D.documentElement,$=(s,e=D)=>e.querySelector(s),A=(s,e=D)=>[...e.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=matchMedia('(max-width:560px)');
const hero=$('.hero'),stage=$('.stage'),bowls=A('.bowl'),lists=A('.list'),lid=$('.lid'),lift=$('.lift'),fly=$('.fly'),oil=$('.oil'),tint=$('.tint'),open=$('.open');
for(const l of lists){const u=l.querySelector('ul'),f=()=>{const over=u.scrollHeight-u.clientHeight;l.classList.toggle('more',over>4&&u.scrollTop<over-4)};u.addEventListener('scroll',f,{passive:true});new ResizeObserver(f).observe(u)}
const V=()=>SCENE[phone.matches?'phone':'wide'];
// colour that spreads in the oil, and grain: 0 powder, 1 seeds
const SPICE=[[[.86,.235,.022],0,[.50,.05,.015]],[[.56,.33,.10],17,[.30,.16,.05]],[[.40,.20,.09],21,[.05,.025,.02]],[[.47,.50,.13],8.5,[.36,.44,.16]],[[.52,.24,.07],0,[.28,.12,.04]],[[.74,.50,.18],12,[.62,.42,.19]],[[.98,.74,.03],0,[.80,.42,.01]]];
const load=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
const spoon=load('assets/spoon.webp'),heap=load('assets/heap.webp');let sp,hp;let shade;spoon.then(i=>{sp=i;if(!i)return;shade=D.createElement('canvas');shade.width=i.width;shade.height=i.height;const x=shade.getContext('2d');x.globalAlpha=.16;for(const[a,b]of[[-4,0],[4,0],[0,-4],[0,4],[-7,-5],[7,5],[-6,6],[6,-6],[0,0]])x.drawImage(i,a,b);x.globalAlpha=1;x.globalCompositeOperation='source-in';x.fillStyle='#000';x.fillRect(0,0,i.width,i.height)});heap.then(i=>hp=i);

/* ---- lid ---- */
let isOpen=calm,vid=null,timer;
function makeVid(){if(calm||vid)return;vid=D.createElement('video');vid.muted=true;vid.playsInline=true;vid.setAttribute('muted','');vid.setAttribute('playsinline','');vid.preload='auto';vid.setAttribute('aria-hidden','true');vid.tabIndex=-1;vid.src='assets/lid-'+(phone.matches?'phone':'wide')+'.mp4';vid.style.visibility='hidden';lid.closest('picture').after(vid)}
function done(){if(!R.classList.contains('lifting'))return;R.classList.remove('lifting');if(vid){vid.remove();vid=null}}
function lay(){ // labels rise once the lid is clear
  bowls.forEach((b,i)=>b.animate([{opacity:0},{opacity:1}],{duration:260,delay:i*45,fill:'backwards'}))}
function raise(){
  if(isOpen)return;isOpen=true;clearTimeout(timer);R.classList.remove('shut');R.classList.add('lifting');
  const fade=()=>{lid.classList.remove('gone');const a=lid.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-14%) scale(1.12)'}],{duration:420,easing:'ease-in',fill:'forwards'});a.onfinish=()=>{done();lay()}};
  let ok=false;
  if(vid&&vid.readyState>1){
    vid.play().then(()=>{ok=true;vid.style.visibility='visible';lid.classList.add('gone');
      const t=()=>{if(!vid)return;if(vid.ended||vid.currentTime>vid.duration-.09){vid.animate([{opacity:1},{opacity:0}],{duration:120,fill:'forwards'}).onfinish=done;lay()}else requestAnimationFrame(t)};t()}).catch(fade);
    setTimeout(()=>{if(R.classList.contains('lifting')&&!ok)fade()},700);setTimeout(done,4200)
  }else fade()}
if(!calm){makeVid();lift.addEventListener('click',()=>{raise();setTimeout(()=>bowls[0].focus({preventScroll:true}),1500)});
  const arm=()=>{timer=setTimeout(raise,2800)};if(D.readyState==='complete')arm();else addEventListener('load',arm)}

/* ---- oil ---- */
const FS=`precision highp float;varying vec2 q;uniform sampler2D T;uniform vec2 ax,tc;uniform vec3 S,G,P;uniform vec2 C;uniform float t,b,k,pk,live;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){return vec2(h(p),h(p+17.7));}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float H(vec2 p){vec2 m=p+.16*vec2(sin(p.y*3.1+t*.7),cos(p.x*2.7-t*.6));float w=.115*sin(dot(m,vec2(3.9,1.7))+t*1.1)+.10*sin(dot(m,vec2(-2.3,4.4))-t*.93)+.055*sin(dot(m,vec2(6.1,-5.2))+t*1.6)+.034*sin(dot(m,vec2(-8.3,-4.7))+t*2.1)+.018*sin(dot(m,vec2(3.,13.))-t*2.7);
  if(b>0.&&b<5.){float d=length(p-C);w+=.16*sin(d*24.-b*17.)*exp(-d*2.-b*1.4)*smoothstep(b*1.5,b*1.5-.3,d);}return w;}
vec3 bub(vec2 p,float sc,float dens,float sp){vec2 g=p*sc,i=floor(g);vec3 o=vec3(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(x,y),r=h2(c);float ph=fract(r.x+t*sp*(.6+r.y)),age=floor(r.x+t*sp*(.6+r.y));
  if(h(c+age*7.1)<dens){vec2 d=g-c-.5-.5*(h2(c+age)-.5);float R=.40*pow(ph,.4)*(.35+.65*r.y*r.y+.1),l=length(d)/R;float e=smoothstep(1.06,.94,l),lit=dot(d/R,vec2(-.62,.78));float fd=smoothstep(1.,.94,ph);
   o.x+=fd*e*(.42*smoothstep(.45,.95,l)*max(-lit,0.)+1.15*smoothstep(.27,.08,length(d/R-vec2(-.36,.42)))+.14*(1.-l));o.y+=fd*(e*.55*smoothstep(.35,1.,l)*max(lit,.15)+.42*(1.-e)*smoothstep(1.55,1.,length(d/R-vec2(.22,-.26))));o.z+=fd*e;}}return min(o,1.4);}
vec3 stain(vec3 c,vec3 s,float d,float lu){vec3 T=clamp(s/max(max(s.r,s.g),s.b),.03,1.);T=mix(vec3(1.),T,.88);vec3 o=c*pow(T,vec3(d*1.45))*mix(1.,.50+.42*max(s.r,s.g),min(d,1.));o+=s*d*(.05+.09*lu);
  o=mix(o,c*vec3(1.,.74,.34),smoothstep(.6,.98,lu)*.34);float g=dot(o,vec3(.35,.55,.1));o=mix(vec3(g),o,1.02);return o/(1.+.30*max(max(o.r,o.g)-.55,0.));}
void main(){vec2 p=q;float r=length(p);vec4 o=vec4(0);
 if(r<1.02){float E=.016;float a=H(p),dx=H(p+vec2(E,0))-a,dy=H(p+vec2(0,E))-a;vec2 N=vec2(dx,dy)/E;float ed=1.-pow(min(r,1.),7.);
  vec2 u=p+N*.075*ed*live;vec3 c=texture2D(T,tc+u*ax*vec2(1.,-1.)).rgb;
  float lu=dot(c,vec3(.3,.6,.1));
  vec3 raw=c;float rim=1.-.72*smoothstep(.62,1.,r),pat=fb(p*2.4+vec2(t*.05,-t*.04)+7.);float veil=mix(.20,1.05,smoothstep(.30,.62,pat))*rim;c=mix(c,stain(c,P,veil,lu),pk);
  float f=0.;
  if(b>0.){float wob=fb(p*2.6+vec2(t*.13,-t*.10));vec2 s=p-C;float an0=atan(s.y,s.x);float d=length(s)*(1.+.20*sin(an0*5.+wob*7.)+.10*sin(an0*11.-wob*9.))+.62*(wob-.5)+.10*(n(p*13.+t*.3)-.5);float Rf=2.5*(1.-exp(-b*.62));f=smoothstep(Rf,Rf-.62,d);vec2 z=p*3.4+vec2(wob*3.4,-wob*2.8)+s*b*-.35;float sw=fb(z+t*.07);
   float th=smoothstep(.34,.70,sw);float set=smoothstep(1.8,4.6,b);float den=f*mix(.18+1.15*th,veil,set)+.55*exp(-dot(s,s)*7.)*exp(-b*.5);den=clamp(den,0.,1.25);
   c=mix(c,stain(raw,S,den,lu),f);
   float hot=exp(-pow((d-Rf+.22)*4.2,2.))*exp(-b*.7);c+=c*hot*.55;
   float gr=n(p*58.+wob*5.),g3=n(p*23.+vec2(t*.12,-t*.09));float grain=(smoothstep(.66,.88,gr)*exp(-b*.8)+smoothstep(.76,.9,gr)*smoothstep(.45,.7,g3)*.85)*f*step(k,.5);c=mix(c,G*(.45+.5*lu),grain*.8);
   if(k>.5){vec2 g=(p+N*.02+.03*vec2(sin(t*3.+p.y*9.),cos(t*2.6+p.x*8.))*exp(-b*.3))*k,i=floor(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 cc=i+vec2(x,y),rr=h2(cc+3.);if(rr.x<.5){vec2 dd=g-cc-.5-.6*(h2(cc)-.5);float an=rr.y*6.28;dd=mat2(cos(an),-sin(an),sin(an),cos(an))*dd;float on=step(length((cc+.5)/k-C)+.12*(rr.y-.5),Rf-.12);float l=length(dd*vec2(1.,1.9));float m=smoothstep(.31,.24,l)*on;float sh=smoothstep(.40,.2,length((dd+vec2(-.05,.08))*vec2(1.,1.9)))*on;c*=1.-.35*sh*(1.-m);c=mix(c,G*(.7+1.3*clamp(.5-dd.y*2.2-dd.x,0.,1.)),m);c+=m*.25*smoothstep(.13,.0,length(dd-vec2(-.06,.05)));}}}
   float bz=exp(-b*.42),near=exp(-dot(s,s)*3.2);float bd=bz*(.10+.85*near+.55*smoothstep(.72,.97,r))*step(.02,f);vec3 B=bub(p+N*.01,19.,bd,1.3)+.9*bub(p+4.,34.,bd*1.1,1.9);c*=1.-.62*min(B.y,1.);c=mix(c,c*1.22+S*.03,min(B.z,1.)*.5);c+=B.x*(.30*S+vec3(.34,.29,.19));
  }
  vec3 I=bub(p+9.,27.,.55*smoothstep(.80,.99,r)+.012,.55);c*=1.-.55*min(I.y,1.);c+=I.x*vec3(.36,.29,.17)*live;
  vec2 v=N*.62+p*.50;vec2 w=v-vec2(-.40,.36);float win=smoothstep(.26,.03,abs(w.x))*smoothstep(.32,.05,abs(w.y));
  float strip=smoothstep(.05,.0,abs(v.y-.72))*smoothstep(.7,.2,abs(v.x));c+=ed*(win*vec3(.40,.35,.27)+strip*vec3(.07,.10,.12));
  float al=smoothstep(1.012,.992,r);o=vec4(clamp(c,0.,1.)*al,al);}
 vec2 z=vec2(p.x*1.,p.y);float ri=t*.34;float st=fb(vec2(z.x*2.1+.5*n(vec2(z.y*1.7-ri,3.)),z.y*1.25-ri*1.5));float amt=(.10+.42*(b>0.?exp(-b*.42)*smoothstep(0.,.35,b):0.))*live;
 float mk=smoothstep(1.3,.55,length(vec2(z.x,(z.y-.15)*.86)));float sa=amt*mk*smoothstep(.42,.82,st);o=o*(1.-sa)+vec4(vec3(.95,.92,.86)*sa,sa);gl_FragColor=o;}`;
let gl,U={},scale=1,tex,prog,ready=false;const state={b:-1,S:[0,0,0],G:[0,0,0],P:[0,0,0],pk:0,k:0,C:[.1,-.1],t0:0};const RIM=1.3;
function initGL(){
  if(/nogl/.test(location.hash))return false;
  gl=oil.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});if(!gl)return false;
  const sh=(ty,s)=>{const x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);return x};prog=gl.createProgram();
  gl.attachShader(prog,sh(gl.VERTEX_SHADER,`attribute vec2 a;varying vec2 q;void main(){q=a*${RIM};gl_Position=vec4(a,0,1);}`));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(prog));gl=null;return false}
  gl.useProgram(prog);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  for(const n of['ax','tc','S','G','P','C','t','b','k','pk','live','T'])U[n]=gl.getUniformLocation(prog,n);tex=gl.createTexture();oil.addEventListener('webglcontextlost',()=>{ready=false;oil.style.display='none';tint.style.display='block'});return true}
let box;
function place(){ // the oil's ellipse in this picture
  const v=V(),o=v.oil[0],w=stage.clientWidth,h=stage.clientHeight,cx=(o[0][0]+o[1][0])/2,rx=(o[1][0]-o[0][0])/2,cy=(o[2][1]+o[3][1])/2,ry=(o[2][1]-o[3][1])/2;box={cx,cy,rx,ry,w,h};
  for(const[e,m]of[[oil,RIM],[tint,1]])Object.assign(e.style,{left:(cx-rx*m)*100+'%',top:(cy-ry*m)*100+'%',width:rx*2*m*100+'%',height:ry*2*m*100+'%'});
  const d=Math.min(devicePixelRatio||1,2)*scale;oil.width=Math.max(60,Math.round(rx*2*RIM*w*d));oil.height=Math.max(60,Math.round(ry*2*RIM*h*d));
  const f=scale<1?1:Math.min(devicePixelRatio||1,1.5);fly.width=Math.round(w*f);fly.height=Math.round(h*f);fly.f=f}
function skin(){ // copy the pan out of the picture
  const M=1.08,iw=open.naturalWidth,ih=open.naturalHeight,c=D.createElement('canvas');c.width=c.height=512;c.getContext('2d').drawImage(open,(box.cx-box.rx*M)*iw,(box.cy-box.ry*M)*ih,box.rx*2*M*iw,box.ry*2*M*ih,0,0,512,512);
  gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  gl.uniform2f(U.ax,.5/M,.5/M);gl.uniform2f(U.tc,.5,.5)}
function draw(now){
  gl.viewport(0,0,oil.width,oil.height);const b=state.b<0?-1:calm?9:(now-state.t0)/1000;gl.uniform1f(U.t,calm?2.2:now/1000%600);gl.uniform1f(U.b,b);gl.uniform1f(U.live,1);gl.uniform1f(U.k,state.k);gl.uniform1f(U.pk,state.pk);
  gl.uniform3fv(U.S,state.S);gl.uniform3fv(U.G,state.G);gl.uniform3fv(U.P,state.P);gl.uniform2fv(U.C,state.C);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}

/* ---- spoon and falling spice ---- */
const g2=fly.getContext('2d');let toss=null,bits=[],tinted=D.createElement('canvas');
const rgb=(c,m=1)=>`rgb(${c.map(x=>Math.min(255,Math.round(Math.pow(x*m,1/1.6)*255))).join()})`;
function dye(c){if(!hp)return;tinted.width=hp.width;tinted.height=hp.height;const x=tinted.getContext('2d');x.drawImage(hp,0,0);x.globalCompositeOperation='multiply';x.fillStyle=rgb(c,1.25);x.fillRect(0,0,hp.width,hp.height);x.globalCompositeOperation='destination-in';x.drawImage(hp,0,0)}
const ez=x=>x<0?0:x>1?1:x*x*(3-2*x);
function land(){const v=V(),ph=phone.matches,vis=hero.getBoundingClientRect(),st=stage.getBoundingClientRect();let py=ph?.34:.12;const top=(vis.top-st.top)/st.height;let y=box.cy+box.ry*py;if(ph)y=Math.max(y,Math.min(box.cy+box.ry*.72,top+.075));return[box.cx+box.rx*(ph?.05:.22),y]}
function drawFly(now){
  const f=fly.f,w=box.w,h=box.h;g2.setTransform(f,0,0,f,0,0);g2.clearRect(0,0,w,h);if(!toss&&!bits.length)return false;
  if(toss){const T=(now-toss.t)/1000,L=toss.len;if(T>1.25)toss=null;else{
    const a=ez((T-.10)/.36),out=ez((T-.72)/.5),x0=toss.a[0]*w,y0=toss.a[1]*h,x1=toss.b[0]*w,y1=toss.b[1]*h;
    const x=x0+(x1-x0)*a+out*w*.05,y=y0+(y1-y0)*a-Math.sin(a*Math.PI)*h*.07+out*h*.05,hi=.3+.7*Math.sin(Math.min(a,.75)*Math.PI),al=Math.min(1,T/.09)*(1-out),tip=ez((T-.40)/.2),s=L/2.05*(1+.13*hi)/sp.width*2.05;
    const one=(im,dx,dy,q)=>{g2.save();g2.globalAlpha=q;g2.translate(x+dx,y+dy);g2.rotate(toss.r);g2.scale(1,1-.42*tip);g2.drawImage(im,-sp.width*s*.17,-sp.height*s*.5,sp.width*s,sp.height*s);g2.restore()};
    one(shade,14*hi,20*hi,al*.45);one(sp,0,0,al);if(1-tip>.02)one(tinted,0,0,al*(1-tip));
    if(T>.38&&T<.80&&!toss.end){for(let i=0;i<(toss.k?3:7);i++){const r=Math.random();bits.push({x:x+(Math.random()-.6)*L*.13,y:y+(Math.random()-.5)*L*.10,vx:(Math.random()-.62)*w*.03,vy:h*(.03+.05*Math.random()),z:1,t:now,life:.20+.16*r,s:toss.k?2.2+Math.random()*1.8:.7+Math.random()*1.5,a:Math.random()*6})}}}}
  bits=bits.filter(p=>now-p.t<p.life*1e3);for(const p of bits){const u=(now-p.t)/1e3/p.life,X=p.x+p.vx*u,Y=p.y+p.vy*u*u,s=p.s*(1.5-.6*u)*(w>700?1.3:1);g2.globalAlpha=1-u*u*.5;g2.fillStyle=p.a>3?state.ca:state.cb;g2.beginPath();g2.ellipse(X,Y,s,s*(state.k?.55:1),p.a,0,7);g2.fill()}g2.globalAlpha=1;return true}

/* ---- pick a bowl ---- */
let cur=-1;
function pick(i){
  if(!box)place();const s=SPICE[i],now=performance.now();cur=i;bowls.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));lists.forEach((l,j)=>l.hidden=j!==i);const ul=$('ul',lists[i]);ul.scrollLeft=ul.scrollTop=0;hero.classList.add('picked');
  if(state.b>=0){state.P=state.S;state.pk=.80}state.S=s[0];state.G=s[2]||s[0];state.k=s[1];state.ca=rgb(state.G,1.1);state.cb=rgb(state.G,.7);state.b=1;
  const at=land();state.C=[(at[0]-box.cx)/box.rx,-(at[1]-box.cy)/box.ry];state.t0=now+(calm||!sp?0:470);
  tint.style.background=rgb(s[0],1.2);tint.style.opacity=.92;
  if(!calm&&sp){dye(state.G);const v=V(),b=v.bowls[[1,2,3,4,5,6,0][i]];toss={t:now,a:b,b:at,len:box.w*(phone.matches?.42:.20),r:phone.matches?.85:.62,k:s[1]}}
  if(gl&&calm&&ready)draw(now)}
bowls.forEach((b,i)=>b.addEventListener('click',()=>pick(i)));
$('.bowls').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const i=(bowls.indexOf(D.activeElement)+d+7)%7;bowls[i].focus();pick(i)});

/* ---- run ---- */
let seen=true,last=0,slow=0,cnt=0,busy=false;new IntersectionObserver(x=>{seen=x[0].isIntersecting}).observe(hero);
function frame(now){requestAnimationFrame(frame);if(!seen||D.hidden||!ready&&!toss&&!bits.length){last=0;return}
  if(gl&&ready){draw(now);if(last){const d=now-last;cnt++;if(d>30)slow++;if(cnt>=10){if(slow>4&&scale>.31){scale=Math.max(.3,scale*.62);place()}cnt=slow=0}}last=now}
  if(toss||bits.length||busy)busy=drawFly(now)}
function begin(){place();if(gl){skin();draw(performance.now());ready=true}else{oil.style.display='none';tint.style.display='block'}R.dataset.ready=1}
initGL();(open.complete&&open.naturalWidth?Promise.resolve():new Promise(r=>open.addEventListener('load',r,{once:true}))).then(()=>{begin();if(!calm)requestAnimationFrame(frame)});
let was=phone.matches;addEventListener('resize',()=>{place();if(gl&&ready&&calm)draw(0);if(was!==phone.matches){was=phone.matches;if(vid&&!isOpen){vid.remove();vid=null;makeVid()}const re=()=>{place();if(gl&&ready){skin();if(calm)draw(0)}};open.addEventListener('load',re,{once:true})}});

/* ---- page ---- */
D.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hasAttribute('data-still'))e.preventDefault();if(a&&$('#nav').classList.contains('on')&&a.closest('#nav'))menu(false)});
const burger=$('.burger'),menu=o=>{$('#nav').classList.toggle('on',o);burger.setAttribute('aria-expanded',o)};burger.addEventListener('click',()=>menu(burger.getAttribute('aria-expanded')!=='true'));
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&burger.getAttribute('aria-expanded')==='true'){menu(false);burger.focus()}});
const F=$('form');if(F)F.addEventListener('submit',e=>{e.preventDefault();$('.note').textContent='This is a design preview. Please contact Curry House at 919-263-1222.'});
})();
