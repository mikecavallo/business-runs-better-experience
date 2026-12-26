(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const M=['Appetizers','Salads','Loaded fries','Pizza','Wraps','Subs','Gyro','Stromboli','Pasta','Wings','Kids menu','Desserts'],file=n=>'assets/'+n.toLowerCase().replace(' ','-')+'.webp';
$('.wall ul').innerHTML=M.map(n=>`<li><a href="#" data-x><img src="${file(n)}" width="360" height="275" alt="" loading="lazy"><b>${n}</b></a></li>`).join('');
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,hero=$('.hero'),cv=$('#pie'),ring=$('.ring'),grab=$('.grab'),PI=Math.PI,S=PI/6;
/* ---- the pizza ---- */
const V=`attribute vec2 p;attribute vec3 e;varying vec2 q;varying vec3 v;uniform vec2 Z;void main(){q=p;v=e;gl_Position=vec4(p.x/Z.x*2.-1.,1.-p.y/Z.y*2.,0,1);}`;
const F=`precision highp float;varying vec2 q;varying vec3 v;uniform sampler2D P,G,B,T;uniform vec2 C,O,Y;uniform float r,th,K,L,W,mode,YR,YS;
mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float wedge(vec2 p){p=R(-K)*p;return abs(p.y)*.9659-p.x*.2588;}
float torn(vec2 p){p=R(-th)*p;float l=length(p);return (sin(l*23.+K*7.)*.0045+sin(l*47.+K*3.)*.003+sin(l*89.+K*5.)*.0014)*smoothstep(.95,.80,l)*smoothstep(.0,.2,l);}
float tall(vec2 u){vec4 t=texture2D(T,u);float f=t.r*2.5;return f<.02?0.:t.b/t.r*.12*r*Y.y*sqrt(clamp((f-.42)/.58,0.,1.9));}
vec4 pie(vec2 s,float cut){vec2 p=R(-th)*s;vec2 u=p/2.2+.5;vec4 c=texture2D(P,u);vec3 n=texture2D(G,u).rgb;vec2 g=R(th)*((n.rg-.5)*2.);
 vec3 N=normalize(vec3(-g*.62,1.)),l=normalize(vec3(-.55,-.62,.80)),h=normalize(l+vec3(0,0,1));float d=max(dot(N,l),0.)/.69,sp=pow(max(dot(N,h),0.),46.)*n.b*n.b,br=pow(max(dot(N,h),0.),9.)*n.b;
 vec3 k=c.rgb*(.36+.66*d)*vec3(1.02,.985,.95)+vec3(1.,.95,.85)*(sp*.40+br*.05);
 float a=mod(atan(p.y,p.x),.5235988)-.2617994,e=length(p)*sin(.2617994-abs(a));k*=1.-cut*(1.-smoothstep(.001,.0075,e))*.62*smoothstep(.02,.10,length(p));return vec4(k,c.a);}
void main(){
 if(mode>2.5){vec2 u=gl_FragCoord.xy*Y.x*vec2(1.,YR);vec2 e=vec2(Y.x,Y.x*YR)*1.9;vec4 t=texture2D(T,u);float f=t.r*2.5;
  vec2 so=vec2(-.011,.017)*r*Y.y*vec2(Y.x,Y.x*YR);vec4 z=texture2D(T,u+so);float sh=z.r<.01?0.:smoothstep(.25,1.1,z.r*2.5)*z.g/z.r*.42;
  if(f<.2&&sh<.004)discard;float a=0.;vec3 c=vec3(0);
  if(f>=.2){float h=tall(u);vec2 g=vec2(tall(u+vec2(e.x,0.))-tall(u-vec2(e.x,0.)),tall(u+vec2(0.,e.y))-tall(u-vec2(0.,e.y)))/3.8;vec3 N=normalize(vec3(-g*.80,1.)),l=normalize(vec3(-.55,.62,.80)),y=normalize(l+vec3(0,0,1));
   float d=clamp(dot(N,l)*.75+.25,0.,1.),nh=max(dot(N,y),0.);c=mix(vec3(.80,.52,.19),vec3(1.,.95,.76),smoothstep(.10,.80,d));c+=vec3(1.,.97,.9)*(pow(nh,70.)*.75+pow(nh,14.)*.10);
   a=smoothstep(.34,.56,f)*smoothstep(.42,.78,t.g/t.r);a*=mix(.72,1.,smoothstep(.4,2.6,h/YS));}
  gl_FragColor=vec4(c*a,a+(1.-a)*sh);return;}
 if(mode>1.5){float w=1.-v.x*v.x;w*=w*.4*v.y;gl_FragColor=vec4(w,w*v.y,w*v.z,w);return;}
 vec2 s=(q-C)/r;
 if(mode>.5){vec2 z=(s-O)/(1.+.045*L);float e=wedge(z)-torn(z*1.13)*min(1.,length(O)*9.);if(e>.004||dot(z,z)>1.2)discard;vec4 c=pie(z,0.);c.rgb*=1.-.35*smoothstep(-.010,.003,e);float a=c.a*smoothstep(.004,-.002,e);gl_FragColor=vec4(c.rgb*a,a);return;}
 float d=length(s),px=1.5/r;vec4 o=vec4(0);
 float sh=smoothstep(1.36,1.08,length(s-vec2(.05,.07)));o=vec4(0,.05,.03,1)*sh*.62*step(1.168,d);
 float pa=smoothstep(1.17+px,1.17,d);if(pa>0.){vec3 b=texture2D(B,s/2.4+.5).rgb;b*=.86+.28*dot(s/max(d,.001),vec2(-.55,-.62));b+=.16*smoothstep(.012,.0,abs(d-1.155))*(.5+.5*dot(s/max(d,.001),vec2(-.64,-.76)));b*=mix(.42,1.,smoothstep(.97,1.07,length(s-vec2(.018,.024))));o=mix(o,vec4(b,1),pa);}
 float w=W>.002?wedge(s)+torn(s)*min(1.,W*9.):1.;vec4 c=pie(s,1.);
 if(w<0.){vec3 b=texture2D(B,s/2.4+.5).rgb*1.5+vec3(.05,.022,.006)*smoothstep(.25,.0,-w);b*=1.15*mix(.42,1.,smoothstep(.0,.055,-w))*(1.-.2*step(1.,d));o=mix(o,vec4(b,1),pa);c.a*=0.;}
 c.rgb*=1.-.28*smoothstep(.02,.0,w)*step(.0021,W);o=mix(o,vec4(c.rgb,1),c.a);
 if(W>.002){vec2 z=s-O-vec2(.022,.030)*(.4+L);float k=smoothstep(.055,-.045,wedge(z))*smoothstep(1.05,.93,length(z));o.rgb*=1.-.55*k;o.a=max(o.a,.55*k);}
 gl_FragColor=o;}`;
let gl,G={},Wd=1,Hd=1,dpr=1,cx=0,cy=0,r=1,sa=PI,rest=.33,quality=1,ready=false,failed=false;
let th=0,vt=0,tt=0,k=3,want=3,ox=0,oy=0,vx=0,vy=0,lift=0,free=null,raf=0,last=0,pulled=false,seen=false,cheese=[];
const mid=i=>i*S+S/2,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
function start(){try{gl=cv.getContext('webgl',{premultipliedAlpha:true,antialias:false,alpha:true})}catch(e){}
  if(!gl){flat();return}
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
  try{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,V));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,F));gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'e');gl.linkProgram(p);gl.useProgram(p);
    for(const n of ['Z','C','O','r','th','K','L','W','mode','P','G','B','T','Y','YR','YS'])G[n]=gl.getUniformLocation(p,n)}catch(e){console.warn(e);flat();return}
  G.b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,G.b);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(0,2,gl.FLOAT,false,20,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,20,8);
  G.hf=gl.getExtension('OES_texture_half_float');gl.getExtension('OES_texture_half_float_linear');gl.getExtension('EXT_color_buffer_half_float');G.t=gl.createTexture();G.f=gl.createFramebuffer();
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  Promise.all(['pie','relief','pan'].map((n,i)=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const [a,b] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.uniform1i(G['PGB'[i]],i);ok()};im.onerror=no;im.src=`assets/${n}.webp`}))).then(()=>{ready=true;size();th=tt=sa-mid(3);if(calm)jump();else{th-=1.1;wake()}}).catch(flat);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();flat()})}
/* no WebGL: the same picture, turned with CSS */
function flat(){if(failed)return;failed=true;ready=false;const d=document.createElement('div');d.className='flat';cv.style.display=grab.style.display='none';$('.pan').after(d);$('.hint').textContent='Pick a slice';G.d=d;size();tt=sa-mid(want);th=tt;place()}
function size(){const w=hero.clientWidth,h=hero.clientHeight,tall=w<=h;
  if(tall){r=Math.min(w*.80,h*.40);cx=w/2;cy=h-Math.max(118,r*.42);sa=-PI/2;const top=$('.deal').offsetTop+$('.deal').offsetHeight;rest=Math.max(.16,Math.min(.33,(cy-r-top-14)/r));if(cy-r*1.17<top+34){cy=top+34+r*1.17;rest=Math.max(.14,Math.min(.33,(cy-r-top-10)/r))}}
  else{r=Math.min(w*.34,h*.60);cx=w-Math.max(r*.78,w*.262);cy=h*.615;sa=PI;const edge=$('.serve').offsetLeft+$('.serve').offsetWidth+16;rest=Math.max(.14,Math.min(.31,(cx-r-edge)/r))}
  dpr=Math.min(devicePixelRatio||1,1.75)*quality;Wd=w;Hd=h;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);if(gl&&!failed){gl.viewport(0,0,cv.width,cv.height);melt()}
  Object.assign($('.pan').style,{width:2.33*r+'px',height:2.33*r+'px',left:cx-1.165*r+'px',top:cy-1.165*r+'px'});labels();if(G.d)Object.assign(G.d.style,{width:2.2*r+'px',height:2.2*r+'px',left:cx-1.1*r+'px',top:cy-1.1*r+'px'})}
function labels(){ring.style.left=cx+'px';ring.style.top=cy+'px';$$('button',ring).forEach((b,i)=>b.style.transform=`rotate(${mid(i)*180/PI+90}deg) translateY(${-1.082*r}px)`)}
/* melted cheese: every strand is drawn into a soft thickness map, so strands flow into each other and into the cut edges, then the map is lit */
function melt(){gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,G.t);const set=t=>{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,cv.width,cv.height,0,gl.RGBA,t,null);gl.bindFramebuffer(gl.FRAMEBUFFER,G.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,G.t,0);const ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;gl.bindFramebuffer(gl.FRAMEBUFFER,null);return ok};
  for(const [a,b] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  if(!(G.hf&&set(G.hf.HALF_FLOAT_OES)))set(gl.UNSIGNED_BYTE);gl.uniform1i(G.T,3);gl.uniform2f(G.Y,1/cv.width,dpr);gl.uniform1f(G.YR,cv.width/cv.height);gl.uniform1f(G.YS,dpr)}
function anchors(){let s=k*97+13;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;rnd();cheese=[];
  for(const side of [1,-1])for(let i=0,n=9;i<n;i++){const z=rnd(),big=i%4===(side>0?1:2);cheese.push({side,q:.07+.70*Math.pow((i+.15+rnd()*.7)/n,.92),back:.42+rnd()*.5,w:big?.017+z*.009:z<.45?.003+z*.004:.006+z*.005,max:big?.62+z*.25:.26+rnd()*.34,sag:.25+rnd()*.5,bow:(rnd()-.5)*.10,lump:.25+rnd()*.5,lw:rnd()*.8,at:.42+rnd()*.16,drip:.016+Math.pow(rnd(),1.6)*.115,web:rnd()<.62,wa:.28+rnd()*.25,wb:.45+rnd()*.28,ww:.0022+rnd()*.0035,cut:0})}}
function ribbon(out,P,n){let pv;for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],p=P[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=Math.max(p[2]*r,p[2]>0?.75:0)*1.75,nx=-dy/l*w,ny=dx/l*w,z=Math.min(1,p[2]/.12),v=[p[0]+nx,p[1]+ny,-1,p[3],z,p[0]-nx,p[1]-ny,1,p[3],z];
    if(pv)out.push(...pv,...v.slice(0,5),...v.slice(0,5),...pv.slice(5),...v.slice(5));pv=v}}
function strings(){const out=[],a=mid(k)+th,D=Math.hypot(ox,oy);if(D<.006)return out;const on=Math.min(1,D*9),G1=1+.045*lift;
  const flare=(d,c)=>(.0045+c.w*.62)*Math.exp(-Math.max(0,d)/(.014+c.w*.8))*on;
  for(const side of [1,-1]){const e=a+side*S/2,ux=Math.cos(e),uy=Math.sin(e),nx=-uy*side,ny=ux*side;
    for(const own of [0,1]){const P=[],n=44;for(let i=0;i<=n;i++){const q=.03+.83*i/n,j=Math.sin(q*31+k*5+side+own*2)*.5+Math.sin(q*67+k*3+own*4)*.5,ins=(own?-1:1)*(.007+j*.003),m=own?G1:1;P.push([cx+((ux*q+nx*ins)*m+(own?ox:0))*r,cy+((uy*q+ny*ins)*m+(own?oy:0))*r,Math.max(.0015,.0055+j*.0055)*on,Math.max(0,Math.min(1,(.86-q)*7,(q-.03)*16))])}ribbon(out,P,n)}
    let prev=null;for(const c of cheese){if(c.side!==side)continue;const s=Math.max(.03,c.q-D*c.back),ax=cx+(ux*c.q+nx*.006)*r,ay=cy+(uy*c.q+ny*.006)*r,bx=cx+((ux*s-nx*.006)*G1+ox)*r,by=cy+((uy*s-ny*.006)*G1+oy)*r,dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1,l=L/r;
      if(!c.cut&&l>c.max){c.cut=1e-3;c.l0=l}
      const thin=c.w/(1+5*l),hang=c.sag*Math.min(l,.28)*Math.max(.12,1-l/c.max)*r,amp=hang/r+Math.abs(c.bow)*l*.6,ease=Math.min(1,.035*l*l/(.0045+1.6*c.w)/(amp||1)),X=t=>ax+dx*t-dy/L*c.bow*ease*Math.sin(PI*t)*L*.6,Y=t=>ay+dy*t+dx/L*c.bow*ease*Math.sin(PI*t)*L*.6+hang*ease*4*t*(1-t);
      if(!c.cut){const P=[],n=34,ex=(.013+c.w*.45)/l;for(let i=0;i<=n;i++){const u=i/n,t=-ex+(1+2*ex)*u,da=t*l,db=(1-t)*l,tt=Math.max(0,Math.min(1,t));P.push([X(t),Y(t),(thin*(.72+.5*Math.pow(2*tt-1,2)+c.lw*Math.exp(-Math.pow((tt-c.lump)*l/.022,2)))+flare(da,c)+flare(db,c))*on,Math.max(0,Math.min(1,Math.min(da,db)/(.013+c.w*.45)+1))])}ribbon(out,P,n);
        if(prev&&c.web&&!prev.c.cut){const w=prev,P=[],x0=w.X(c.wa),y0=w.Y(c.wa),x1=X(c.wb),y1=Y(c.wb),m=Math.hypot(x1-x0,y1-y0)/r;if(m<.24&&m>.05)for(let i=0;i<=12;i++){const t=i/12;P.push([x0+(x1-x0)*t,y0+(y1-y0)*t+m*.5*r*t*(1-t),(c.ww/(1+4*m)+.006*(Math.exp(-t*m/.012)+Math.exp(-(1-t)*m/.012)))*on,Math.min(1,t*12,(1-t)*12)])}if(P.length)ribbon(out,P,12)}
        prev={c,X,Y}}
      else{prev=null;const back=Math.exp(-c.cut*9)*Math.cos(c.cut*13);for(const o of [0,1]){const full=c.l0*(o?1-c.at:c.at),end=c.drip*(o?1:.8),f=Math.max(end*.55,end+(full-end)*back),x=o?bx:ax,y=o?by:ay,sg=o?-1:1,ix=dx/L*sg,iy=dy/L*sg,drop=Math.min(1,c.cut*5)*Math.min(1,f/(.03+c.w*6)),P=[],n=16;
        for(let i=0;i<=n;i++){const u=i/n,q=u*1.18-.18,v=Math.max(0,q),cap=q>.86?Math.sqrt(Math.max(0,1-Math.pow((q-.86)/.14,2))):1;P.push([x+ix*f*r*(q-v*v*.45*drop),y+iy*f*r*(q-v*v*.45*drop)+f*r*.75*v*v*drop,((c.w/(1+5*f))*(.62-.42*v+.13*Math.exp(-Math.pow((q-.86)/.1,2)))+.0018+flare(q*f,c)*.85)*cap,Math.max(0,Math.min(1,1+q/.18))])}ribbon(out,P,n)}}}}
  return out}
const quad=(x,y,X,Y)=>[x,y,0,0,0,X,y,0,0,0,x,Y,0,0,0,x,Y,0,0,0,X,y,0,0,0,X,Y,0,0,0];
function put(a,mode){gl.uniform1f(G.mode,mode);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,a.length/5)}
function draw(){place();if(!ready)return;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(G.Z,Wd,Hd);gl.uniform2f(G.C,cx,cy);gl.uniform2f(G.O,ox,oy);gl.uniform1f(G.r,r);gl.uniform1f(G.th,th);gl.uniform1f(G.K,mid(k)+th);gl.uniform1f(G.L,lift);const D=Math.hypot(ox,oy);gl.uniform1f(G.W,D);
  const m=1.4*r;$('.stage').classList.toggle('up',!!free||(D>rest*1.25&&k===want));const sx=cx+(ox+Math.cos(mid(k)+th)*.6)*r,sy=cy+(oy+Math.sin(mid(k)+th)*.6)*r,q=.75*r;put(quad(Math.max(0,Math.min(cx-m,sx-q)),Math.max(0,Math.min(cy-m,sy-q)),Math.min(Wd,Math.max(cx+m,sx+q)),Math.min(Hd,Math.max(cy+m,sy+q))),0);
  if(D>.002){const a=mid(k)+th,X=[0,Math.cos(a-.29)*1.1,Math.cos(a+.29)*1.1,Math.cos(a)*1.1],Y=[0,Math.sin(a-.29)*1.1,Math.sin(a+.29)*1.1,Math.sin(a)*1.1],x=cx+ox*r,y=cy+oy*r;put(quad(x+Math.min(...X)*r-8,y+Math.min(...Y)*r-8,x+Math.max(...X)*r+8,y+Math.max(...Y)*r+8),1);
    const s=strings();if(s.length){let x0=1e9,y0=1e9,x1=0,y1=0;for(let i=0;i<s.length;i+=5){x0=Math.min(x0,s[i]);x1=Math.max(x1,s[i]);y0=Math.min(y0,s[i+1]);y1=Math.max(y1,s[i+1])}
      gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,G.f);gl.clear(gl.COLOR_BUFFER_BIT);gl.blendFunc(gl.ONE,gl.ONE);put(s,2);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,G.t);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);const m=.03*r;put(quad(x0-m,y0-m,x1+m,y1+m),3)}}}
function place(){ring.style.transform=`rotate(${th}rad)`;const lim=sa===PI?84:0;for(const b of ringB){const i=ringB.indexOf(b),a=mid(i)+th;b.classList.toggle('off',cy+Math.sin(a)*1.08*r<lim)}if(G.d)G.d.style.transform=`rotate(${th}rad)`;grab.style.left=cx+(ox+Math.cos(sa)*.72)*r+'px';grab.style.top=cy+(oy+Math.sin(sa)*.72)*r+'px'}
/* motion: springs that stop when everything has settled */
let spin=0,slow=0,cnt=0;
function tick(t){raf=0;const dt=Math.min(.034,(t-last)/1000||.016);if(t-last>45&&last&&++slow>9&&quality>.5&&!failed){quality=quality>.8?.72:.5;slow=0;size()}last=t;
  let tx=0,ty=0,busy=true;
  if(free){tx=free.x;ty=free.y}
  else if(!spin){if(k!==want){if(Math.hypot(ox,oy)<.012){k=want;anchors();ox=oy=vx=vy=0}}
    if(k===want){tt=th+wrap(sa-mid(k)-th);if(Math.abs(tt-th)<.05){tx=Math.cos(sa)*rest;ty=Math.sin(sa)*rest}}}
  for(let i=0;i<2;i++){const h=dt/2;
    if(!spin){const back=k!==want||(!free&&!tx&&!ty),K=free?900:back?420:150,Q=free?46:back?40:15;vx+=((tx-ox)*K-vx*Q)*h;vy+=((ty-oy)*K-vy*Q)*h;ox+=vx*h;oy+=vy*h;if(k===want&&!free){vt+=((tt-th)*70-vt*15)*h;th+=vt*h}}
    else if(spin===2){th+=vt*h;vt*=Math.exp(-2.6*h);vx=vy=0;ox*=.8;oy*=.8}}
  if(spin===1){ox*=.7;oy*=.7}
  if(spin===2&&Math.abs(vt)<1.1){spin=0;choose(near(),1)}
  const D=Math.hypot(ox,oy);lift+=((free?1:0)-lift)*Math.min(1,dt*12);for(const c of cheese)if(c.cut)c.cut+=dt;
  draw();
  busy=free||spin||k!==want||Math.abs(vt)>.004||Math.abs(tt-th)>.0008||Math.hypot(vx,vy)>.004||Math.hypot(tx-ox,ty-oy)>.001||lift>.01||cheese.some(c=>c.cut&&c.cut<.7);
  if(busy)raf=requestAnimationFrame(tick);else last=0}
const wake=()=>{if(calm&&!free&&!spin){jump();return}if(!raf){last=0;raf=requestAnimationFrame(tick)}};
function jump(){k=want;anchors();th=tt=sa-mid(k);ox=Math.cos(sa)*rest;oy=Math.sin(sa)*rest;vx=vy=vt=lift=0;draw()}
const near=()=>{let b=0,d=9;for(let i=0;i<12;i++){const x=Math.abs(wrap(mid(i)+th-sa));if(x<d){d=x;b=i}}return b};
function choose(i,quiet){i=(i+12)%12;want=i;const im=$('#dish');if($('#cat').textContent!==M[i]){$('#cat').textContent=M[i];im.src=file(M[i]);im.classList.remove('pop');void im.offsetWidth;im.classList.add('pop')}
  $$('button',ring).forEach((b,j)=>b.setAttribute('aria-pressed',j===i));if(failed){th=tt=sa-mid(i);place()}else if(ready)wake()}
/* hands: turn the pie, or pull a slice out of it */
const at=e=>{const b=hero.getBoundingClientRect();return [(e.clientX-b.left-cx)/r,(e.clientY-b.top-cy)/r]};let g=null;
function down(e,only){if(!ready||e.button)return;const [x,y]=at(e),d=Math.hypot(x,y);if(!only&&d>1.17&&Math.hypot(x-ox,y-oy)>1.05)return;
  const a=Math.atan2(y,x),inS=only||Math.abs(wrap(Math.atan2(y-oy,x-ox)-mid(k)-th))<S/2&&Math.hypot(ox,oy)>.05;let i=k;if(!inS)i=((Math.floor((a-th)/S)%12)+12)%12;
  g={x,y,a,i,t:e.timeStamp,mode:inS?'pull':0,ox,oy,own:inS,la:a,lt:e.timeStamp,touch:e.pointerType==='touch'&&!only};e.currentTarget.setPointerCapture(e.pointerId);if(inS&&!g.touch){free={x:ox,y:oy};cv.classList.add('on');wake()}}
function move(e){if(!g)return;const [x,y]=at(e),dx=x-g.x,dy=y-g.y,m=Math.hypot(dx,dy);
  if(!g.mode||(g.touch&&g.mode==='pull'&&!free)){if(m*r<7)return;const ra=Math.cos(g.a)*dx+Math.sin(g.a)*dy;g.mode=!g.touch&&ra>.7*m&&Math.hypot(g.x,g.y)<1.03?'pull':'spin';cv.classList.add('on');
    if(g.mode==='pull'){k=want=g.i;anchors();ox=oy=vx=vy=0;g.ox=g.oy=0;choose(g.i);free={x:0,y:0}}else{spin=1;vt=0}wake()}
  if(g.mode==='pull'){let X=g.ox+dx,Y=g.oy+dy;const l=Math.hypot(X,Y),c=l>.9?.9+(l-.9)*.25:l;free={x:X/l*c||0,y:Y/l*c||0};g.moved=1}
  else{const a=Math.atan2(y,x),da=wrap(a-g.la),ds=Math.max(8,e.timeStamp-g.lt)/1000;th+=da;vt=vt*.6+.4*Math.max(-9,Math.min(9,da/ds));g.la=a;g.lt=e.timeStamp;wake()}}
function up(e){if(!g)return;const h=g;g=null;cv.classList.remove('on');free=null;
  if(h.mode==='spin'){spin=2;if(e.timeStamp-h.lt>90)vt=0;wake();return}
  if(!h.moved||h.touch)if(!h.own&&e.type!=='pointercancel')choose(h.i);$('.hint').textContent='Pull another';
  if(h.own&&h.moved)for(const c of cheese)c.cut=c.cut||0;wake()}
for(const [el,o] of [[cv,0],[grab,1]]){el.addEventListener('pointerdown',e=>down(e,o));el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
const ringB=[];M.forEach((n,i)=>{const b=document.createElement('button');ringB.push(b);b.type='button';b.textContent=n;b.setAttribute('aria-pressed',i===3);b.addEventListener('click',()=>choose(i));ring.append(b)});
$('#prev').addEventListener('click',()=>choose(want-1));$('#next').addEventListener('click',()=>choose(want+1));
size();anchors();start();addEventListener('resize',()=>{size();if(ready)jump();else if(failed){th=tt=sa-mid(want);place()}});
/* ---- hours ---- */
const H=[['Monday',11,21],['Tuesday',11,21],['Wednesday',11,21],['Thursday',11,21],['Friday',11,22],['Saturday',12,21],['Sunday',12,21]],f=h=>(h%12||12)+(h<12?'am':'pm'),dial=$('.dial'),pz=$('.pz'),box=$('.days>div');
for(let i=1;i<13;i++){const s=document.createElement('span'),a=i*S-PI/2;s.textContent=i;s.style.transform=`translate(${Math.cos(a)*100}%,0)`;s.dataset.a=a;dial.append(s)}
const nums=()=>{const R=dial.clientWidth*.44;$$('span',dial).forEach(s=>s.style.transform=`translate(${Math.cos(s.dataset.a)*R}px,${Math.sin(s.dataset.a)*R}px)`)};nums();addEventListener('resize',nums);
let picked=false;function day(i,by){if(by){picked=true;$('.now').textContent=`${H[i][0]} ${f(H[i][1])}\u00a0to\u00a0${f(H[i][2])}`}const [n,a,b]=H[i];pz.style.setProperty('--a',(a%12)*30+'deg');pz.style.setProperty('--n',b-a);dial.setAttribute('aria-label',`${n}: open ${f(a)} to ${f(b)}`);$$('button',box).forEach((x,j)=>x.setAttribute('aria-pressed',j===i))}
H.forEach(([n,a,b],i)=>{const x=document.createElement('button');x.type='button';x.innerHTML=`<span>${n}</span><span>${f(a)} to ${f(b)}</span>`;x.addEventListener('click',()=>day(i,1));box.append(x)});
function clock(first){const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value])),i=H.findIndex(d=>d[0]===p.weekday),h=+p.hour+p.minute/60,[,a,b]=H[i];
  $('.hand').style.transform=`rotate(${h%12*30}deg)`;if(picked)return;const t=H[(i+1)%7];$('.now').textContent=h<b?`Today ${f(a)}\u00a0to\u00a0${f(b)}`:`Tomorrow ${f(t[1])}\u00a0to\u00a0${f(t[2])}`;day(h<b?i:(i+1)%7)}
clock(1);setInterval(()=>clock(),30000);
/* menu */
const bg=$('.burger'),nav=$('#nav'),so=v=>{nav.classList.toggle('open',v);bg.setAttribute('aria-expanded',v)};bg.addEventListener('click',e=>{e.stopPropagation();so(!nav.classList.contains('open'))});document.addEventListener('click',e=>{if(!nav.contains(e.target))so(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')so(false)});
})();
