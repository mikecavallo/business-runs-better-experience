// Hero: press the photo, wet concrete pours from that spot, sets, and becomes the next real job.
(()=>{
const hero=document.getElementById('pour'),cv=hero.querySelector('canvas'),line=document.getElementById('line'),cap=document.getElementById('cap');
const S=[
 ['assets/h-wood.webp','This is concrete.','A bar top with a wood grain finish',[.5,.46]],
 ['assets/h-glass.webp','So is this.','A surface set with glass and shell',[.4,.55]],
 ['assets/h-mermaid.webp','And this.','A floor in a seafood market',[.6,.62]],
 ['assets/h-sink.webp','Even the sink.','A double vanity with a trough sink',[.5,.52]]];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cur=0,nxt=1,busy=false;
const say=i=>{line.classList.add('out');cap.classList.add('out');
 setTimeout(()=>{line.textContent=S[i][1];cap.textContent=S[i][2];line.classList.remove('out');line.classList.add('pre');line.offsetWidth;line.classList.remove('pre');cap.classList.remove('out')},still?0:760)};
// draw off screen, then copy each frame to the page: a page-level WebGL canvas loses pieces on scroll without graphics acceleration
const off=document.createElement('canvas'),gl=off.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});
const img=hero.querySelector('.hero-img');
if(!gl){ // no WebGL: the button simply swaps the photo
 const swap=()=>{cur=(cur+1)%S.length;img.src=S[cur][0];say(cur)};
 hero.addEventListener('click',swap);return}
const out=cv.getContext('2d',{alpha:false});
const N=14;
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;
uniform sampler2D A,B;uniform vec2 res,sa,sb,fa,fb;uniform vec4 src[${N}];uniform float fade,seed,tall;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float warp(vec2 p){return (ns(p*2.6+seed)-.5)*.24+(ns(p*6.1-seed)-.5)*.09+(ns(p*15.+seed)-.5)*.018;}
float field(vec2 p){float w=warp(p),m=-9.;
 for(int i=0;i<${N};i++){vec4 s=src[i];if(s.z<=0.)continue;float r=length(p-s.xy);float d=s.z-r-w*min(1.,s.z*3.6);
  float h=clamp(.5+.5*(d-m)/.09,0.,1.);m=mix(m,d,h)+.09*h*(1.-h);}
 return m;}
float hgt(vec2 p,float d){float t=clamp(d/.075,0.,1.);float lip=sqrt(1.-(1.-t)*(1.-t));
 float fold=sin(d*62.+ns(p*5.)*6.)*exp(-d*5.5)*.15*smoothstep(.03,.10,d);
 return (lip+fold+ns(p*24.)*.040+ns(p*70.)*.016+ns(p*190.)*.012)*.048;}
vec3 pic(sampler2D t,vec2 s,vec2 f){vec2 q=vec2(v.x,1.-v.y);return texture2D(t,(q-.5)*s+f).rgb;}
void main(){vec2 p=v*res/res.y;vec3 a=pic(A,sa,fa),b=pic(B,sb,fb);vec3 c=a;
 if(fade>=0.){c=mix(a,b,fade);}
 else{float d=field(p);
  c*=1.-.62*smoothstep(-.075,0.,d)*step(d,.004);
  if(d>-.004){float e=.0035;float h=hgt(p,d);
   vec2 px=p+vec2(e,0.),py=p+vec2(0.,e);
   vec3 n=normalize(vec3(h-hgt(px,field(px)),h-hgt(py,field(py)),e*.9));
   vec3 l=normalize(vec3(-.45,.62,.72));float df=max(dot(n,l),0.);
   float sp=pow(max(dot(reflect(-l,n),vec3(0,0,1)),0.),34.);
   float gr=.86+.17*ns(p*260.)+.08*ns(p*120.)+.14*(ns(p*7.+3.)-.5)-.26*smoothstep(.94,.985,ns(p*58.+9.))+.10*smoothstep(.93,.98,ns(p*85.+31.));
   vec3 wet=vec3(.60,.60,.58)*gr*(.36+.90*df)+sp*.42*(.45+.55*ns(p*30.));
   float k=smoothstep(.20,.50,d+(ns(p*5.)-.5)*.16+(ns(p*22.)-.5)*.05);
   vec3 set=b*mix(.55+.62*df,1.,k);
   vec3 m=mix(wet,set,k);
   c=mix(c,m,smoothstep(.0005,.0035,d));}
 }
 float g=tall>.5?smoothstep(.74,.04,v.y)*.76:smoothstep(.86,.08,v.y)*.72*(1.-.30*v.x);
 c*=1.-g;gl_FragColor=vec4(c,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const at=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),u={};for(const n of['A','B','res','sa','sb','fa','fb','src','fade','seed','tall'])u[n]=U(n);
gl.uniform1i(u.A,0);gl.uniform1i(u.B,1);
const tex=[];
const load=i=>tex[i]||(tex[i]=new Promise((ok,no)=>{const m=new Image;m.onload=()=>{
 const t=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);
 for(const[k,x]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,x);
 ok({t,w:m.width,h:m.height})};m.onerror=()=>{tex[i]=null;no()};m.src=S[i][0]}));
let W=0,H=0,ar=1,a=null,b=null,pours=[],raf=0,seed=3.1,visible=true,doneAt=0,fade=-1;
const fit=(m,i)=>{const s=(W/H)/(m.w/m.h);const x=s>1?1:s,y=s>1?1/s:1;const f=S[i][3];
 return[[x,y],[Math.min(1-x/2,Math.max(x/2,f[0])),Math.min(1-y/2,Math.max(y/2,f[1]))]]};
const size=()=>{const r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,r.width<820?1.6:1.25);
 W=off.width=cv.width=Math.round(r.width*d);H=off.height=cv.height=Math.round(r.height*d);ar=W/H;gl.viewport(0,0,W,H);kick()};
const T=2700,ease=x=>1-Math.pow(1-x,3);
const buf=new Float32Array(N*4);
function draw(now){raf=0;if(!a||!b)return;
 buf.fill(0);let live=false;
 pours.forEach((q,i)=>{const e=now-q.t;if(e<0){live=true;return}
  if(q.peek){const k=Math.min(1,e/1700);buf.set([q.x*ar,q.y,q.r*ease(k),0],i*4);if(k<1)live=true;
   if(q.go){const g=(now-q.go)/T;buf[i*4+2]+=q.D*Math.pow(Math.min(1.15,g),.62);live=true}}
  else{buf.set([q.x*ar,q.y,q.D*Math.pow(Math.min(1.2,e/T),.62),0],i*4);live=true}});
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,a.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,b.t);
 const fa=fit(a,cur),fb=fit(b,nxt);
 gl.uniform2f(u.res,W,H);gl.uniform2fv(u.sa,fa[0]);gl.uniform2fv(u.fa,fa[1]);gl.uniform2fv(u.sb,fb[0]);gl.uniform2fv(u.fb,fb[1]);
 gl.uniform4fv(u.src,buf);gl.uniform1f(u.seed,seed);gl.uniform1f(u.tall,W<H?1:0);
 if(fade>=0){fade=Math.min(1,(now-doneAt+300)/300)}
 gl.uniform1f(u.fade,fade);gl.drawArrays(gl.TRIANGLES,0,3);out.drawImage(off,0,0);
 hero.classList.add('gl');
 if(busy&&now>=doneAt){finish();return}
 if((live||busy)&&visible)kick()}
const kick=()=>{raf||(raf=requestAnimationFrame(draw))};
async function finish(){cur=nxt;nxt=(nxt+1)%S.length;a=b;pours=[];fade=-1;busy=false;seed=(seed*7.13)%19+1;
 try{b=await load(nxt)}catch(e){}
 kick();load((nxt+1)%S.length).catch(()=>{});
 setTimeout(()=>{if(!busy)ooze()},900)}
const spots=[[1.02,1.0,.44],[-.02,1.02,.37],[-.02,1.04,.33],[1.03,1.04,.36]]; // one free corner per photo
function ooze(){const s=spots[cur];pours=[{x:s[0],y:s[1],r:s[2]*(ar<1?.72:1.05),t:performance.now(),peek:true}];
 if(still)pours[0].t-=1e4;kick()}
const far=(x,y)=>Math.max(...[[0,0],[ar,0],[0,1],[ar,1]].map(c=>Math.hypot(c[0]-x*ar,c[1]-y)))+.85;
function pour(x,y){const now=performance.now();if(!b)return;
 if(busy){add(x,y);return}
 busy=true;say(nxt);
 if(still){pours=[];fade=0;doneAt=now+300;kick();return}
 pours.forEach(q=>{q.go=now;q.D=far(q.x,q.y)});
 pours.push({x,y,t:now,D:far(x,y)});doneAt=now+T+120;kick()}
function add(x,y){if(still||pours.length>=N||doneAt-performance.now()<900)return;pours.push({x,y,t:performance.now(),D:far(x,y)*.9});}
const pos=e=>{const r=hero.getBoundingClientRect();return[(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height]};
let down=null;
hero.addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button)return;down=pos(e);if(e.pointerType==='mouse')pour(...down)});
hero.addEventListener('pointermove',e=>{if(!down||e.pointerType!=='mouse')return;const p=pos(e);if(Math.hypot((p[0]-down[0])*ar,p[1]-down[1])>.11){down=p;add(...p)}});
hero.addEventListener('pointerup',e=>{if(down&&e.pointerType!=='mouse')pour(...pos(e));down=null});
['pointercancel','pointerleave'].forEach(n=>hero.addEventListener(n,()=>down=null));
document.getElementById('pourBtn').addEventListener('click',()=>{if(!busy)pour(ar<1?.5:.72,.62)});
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)kick()}).observe(hero);
off.addEventListener('webglcontextlost',e=>{e.preventDefault();cv.style.display='none';hero.classList.remove('gl')});
Promise.all([load(0),load(1)]).then(([x,y])=>{a=x;b=y;size();new ResizeObserver(size).observe(hero);setTimeout(ooze,500);load(2).catch(()=>{})}).catch(()=>{cv.style.display='none'});
})();
