// The burner row: the three renders are blended in one shader, the flames are drawn on top. Our illustration.
(()=>{const box=document.querySelector('.fire'),btn=document.querySelector('#light');if(!box||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');const g=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g)return;
const P=[[-.121,.853],[.0401,.8449],[.1972,.8369],[.3505,.8292],[.5,.8216],[.6459,.8142],[.7884,.807],[.9275,.7999],[1.0634,.7931]];
const V='attribute vec2 a;varying vec2 u;void main(){u=a*.5+.5;u.y=1.-u.y;gl_Position=vec4(a,0.,1.);}';
const F=`precision highp float;varying vec2 u;uniform sampler2D A,B,C;uniform float t,h;uniform vec2 p[9];uniform float l[9];
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(fract(sin(i*12.9898)*43758.5453),fract(sin((i+1.)*12.9898)*43758.5453),f);}
void main(){vec3 a=texture2D(A,u).rgb,b=texture2D(B,u).rgb,w=texture2D(C,u).rgb;float near=0.,sum=0.;vec3 fl=vec3(0.);
for(int i=0;i<9;i++){float fi=float(i),d=(u.x-p[i].x)/.155;float k=exp(-d*d*1.1);near+=k*l[i];sum+=k;
 if(l[i]<.003||abs(d)>.6)continue;
 float H=.50*(.93+.10*n1(t*7.+fi*17.)+.05*n1(t*17.+fi*5.))*l[i];float v=(p[i].y-.004-u.y)/H;if(v<-.05||v>1.25)continue;float vv=clamp(v,0.,1.);
 float x=u.x-p[i].x-(n1(t*3.1+fi*9.-v*2.2)-.5)*.026*vv*vv-(n1(t*9.+fi*3.-v*4.)-.5)*.008*vv;
 float R=.0365*sqrt(vv+.10)*(1.-vv*vv)*1.55*(.6+.4*l[i]);float q=abs(x)/max(R,.0004);
 float edge=smoothstep(1.,.62,q)*smoothstep(-.02,.04,v);float rim=edge*smoothstep(.25,.92,q);
 float fade=1.-smoothstep(.35,1.,vv);
 vec3 m=vec3(.05,.22,1.)*(.42*edge+.95*rim)*(.35+.65*fade)+vec3(.55,.24,.42)*edge*smoothstep(.45,.95,vv)*(1.-smoothstep(.85,1.,vv))*.34;
 float cv=v/.40,cR=.0225*sqrt(clamp(cv+.12,0.,1.))*(1.-clamp(cv,0.,1.));float cq=abs(x)/max(cR,.0004);
 float co=smoothstep(1.,.55,cq)*smoothstep(-.03,.03,v)*step(cv,1.);
 m+=vec3(.25,.72,1.)*co*.55+vec3(.75,.95,1.)*co*smoothstep(.35,.95,cq)*.75;
 float ex=(u.x-p[i].x)/.05,ey=(v-.30)/.55;m+=vec3(.06,.20,.75)*exp(-ex*ex-ey*ey)*.30*l[i];
 fl+=m;}
near=clamp(near/sum,0.,1.);float fk=.95+.05*n1(t*11.);vec3 s=mix(a,b,near*fk);s=mix(s,w,h*near*.92);
s=1.-(1.-s)*(1.-clamp(fl,0.,1.));gl_FragColor=vec4(s,1.);}`;
const sh=(k,s)=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);return o};
const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,V));g.attachShader(pr,sh(g.FRAGMENT_SHADER,F));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS)){return}
g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
const U=n=>g.getUniformLocation(pr,n);g.uniform2fv(U('p[0]'),P.flat());const uT=U('t'),uH=U('h'),uL=U('l[0]'),L=new Float32Array(9);
let on=false,seen=false,vis=false,raf=0,T0=0,last=0,heat=0,ready=false,since=0;
const size=()=>{const w=Math.min(1200,Math.max(320,Math.round(box.clientWidth*Math.min(devicePixelRatio||1,1.5))));if(c.width!==w){c.width=w;c.height=Math.round(w*.62);g.viewport(0,0,c.width,c.height)}};
const draw=now=>{raf=0;if(!vis||!ready)return;if(now-last<30){raf=requestAnimationFrame(draw);return}const dt=Math.min(.1,(now-last)/1000);last=now;
 let busy=on;for(let i=0;i<9;i++){const go=on&&now-since>i*230;const to=go?1:0;L[i]+=(to-L[i])*(1-Math.exp(-dt*(to?7:9)));if(L[i]<.004&&!to)L[i]=0;if(L[i]>0)busy=true}
 heat+=((on&&now-since>1700?1:0)-heat)*(1-Math.exp(-dt*(on?.9:1.6)));if(heat>.004)busy=true;else if(!on)heat=0;
 g.uniform1f(uT,(now-T0)/1000%600);g.uniform1f(uH,heat);g.uniform1fv(uL,L);g.drawArrays(g.TRIANGLES,0,3);if(busy)raf=requestAnimationFrame(draw)};
const kick=()=>{if(!raf&&vis){last=performance.now()-33;raf=requestAnimationFrame(draw)}};
const set=v=>{on=v;since=performance.now();btn.textContent=v?'Turn off the heat':'Turn on the heat';kick()};
btn.onclick=()=>set(!on);
addEventListener('resize',()=>{size();kick()});
c.addEventListener('webglcontextlost',()=>{c.remove();btn.hidden=true;ready=false});
const img=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
const load=()=>Promise.all(['off','lit','warm'].map(k=>img('assets/burn-'+k+'.webp'))).then(a=>{a.forEach((im,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.uniform1i(U('ABC'[i]),i)});
 size();T0=performance.now();ready=true;box.append(c);btn.hidden=false;btn.textContent='Turn on the heat';kick();
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();if(!seen){seen=true;setTimeout(()=>{if(!on)set(true)},350)}}},{threshold:.6}).observe(box)}).catch(()=>{});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()}).observe(box);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();load()}},{rootMargin:'900px'}).observe(box)})();
