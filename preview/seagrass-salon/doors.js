/* Two frosted glass doors, drawn with one fragment shader. The words are clear glass. */
(()=>{
const cv=document.getElementById('c'),box=document.getElementById('doors');
const gl=cv.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const D=[{a:0,v:0,to:.46,rest:.46},{a:0,v:0,to:.3,rest:.3}];
let nudge=-1,cam=[0,0],camTo=[0,0],W=1,H=1,dpr=1,G=[1,1,0,0],ready=false,vis=true,raf=0,last=0,prev=0,ss=1.5,slow=0;
const btn=[...document.querySelectorAll('[data-door]')];
const FS=`#version 300 es
precision highp float;
uniform vec2 R;uniform vec4 G;uniform vec2 A;uniform vec2 C;uniform sampler2D s0,s1,m0,m1;uniform vec2 ar;
out vec4 o;
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
vec3 room(int k,vec2 uv,float l){uv=clamp(uv,.004,.996);return k==0?textureLod(s0,uv,l).rgb:textureLod(s1,uv,l).rgb;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
 float w=G.x,h=G.y,gap=G.z,top=G.w;int k=p.x<R.x*.5?0:1;
 float x=k==0?p.x-gap:R.x-gap-p.x;float y=p.y-top;
 if(x<0.||x>w||y<0.||y>h){o=vec4(0);return;}
 float dist=h*1.7,cx=w+gap*.5+(k==0?C.x:-C.x)*w,cy=h*.47+C.y*h;
 float dx=x-cx,dy=y-cy,th=k==0?A.x:A.y,cs=cos(th),sn=sin(th);
 // the room fills the opening and drifts a little as you move
 float a=k==0?ar.x:ar.y,sz=max(h,w/a)*1.12;
 vec2 rel=vec2(x-w*.5,y-h*.5)/vec2(sz*a,sz)-vec2((k==0?C.x:-C.x)*.28,C.y*.4);
 vec2 uv=.5+(k==0?rel:vec2(-rel.x,rel.y));
 vec3 col=room(k,uv,0.);
 float e=min(min(x,w-x),min(y,h-y));col*=mix(.55,1.,smoothstep(0.,w*.09,e));
 // the door, hinged on the outer side, swinging away from you
 float dn=dist*cs-dx*sn;float tt=(cx*sn+dist*cs)/dn;
 float X=cx+tt*dx,Z=dist*(tt-1.),s=X*cs+Z*sn,Y=cy+tt*dy;
 bool hit=dn>0.&&tt>=.999&&s<w&&s>=0.&&Y>=0.&&Y<=h;
 if(!hit){float sh=1.-smoothstep(0.,w*.2,max(0.,s-w));col*=1.-.35*sh*step(.05,th);}
 else{
  float st=w*.115,rl=h*.05,rb=h*.105,cl=max(h*.004,2.);
  float ed=min(min(s-st,w-st-s),min(Y-rl,h-rb-Y));
  float lit=.72+.28*cs+.16*sn;
  if(ed<0.){ // walnut
   bool rail=(Y<rl||Y>h-rb)&&s>st&&s<w-st;vec2 g=rail?vec2(Y,s):vec2(s,Y);
   float n=ns(vec2(g.x*42./w,g.y*3.2/w))*.55+ns(vec2(g.x*130./w,g.y*5./w))*.3;
   col=mix(vec3(.17,.092,.055),vec3(.40,.235,.14),n+.12)*lit;
   col*=1.-.4*smoothstep(-cl*2.,0.,ed);
   col+=.10*smoothstep(cl*1.4,0.,abs(s-w+cl))*vec3(1.,.8,.6);
   if(!rail){float jx=smoothstep(cl*.5,0.,abs(Y-(Y<h*.5?rl:h-rb)));col*=1.-.35*jx;}
   vec2 pc=vec2(w-st*.5,h*.56),pd=abs(vec2(s,Y)-pc)-vec2(st*.29,h*.075);
   float pl=max(pd.x,pd.y);if(pl<0.){float br=ns(vec2(s*.9,Y*.04))*.12,sw=.5+.5*sin(Y/h*9.+th*5.+1.2);col=(vec3(.60,.61,.60)+br+sw*.18)*lit;col*=1.-.35*smoothstep(-cl,0.,pl);
     vec2 sc=abs(vec2(s,Y)-pc)-vec2(0,h*.063);if(length(sc)<cl)col*=.45;}
  }else{
   vec2 mu=vec2(s/w,Y/h);if(k==1)mu.x=1.-mu.x;
   float m=k==0?texture(m0,mu).r:texture(m1,mu).r;
   float r0=hh(gl_FragCoord.xy)*6.283;vec3 b=vec3(0);
   for(int i=0;i<9;i++){float f=float(i),an=r0*.35+f*2.4,rr=sqrt((f+.5)/9.)*.085;b+=room(k,uv+vec2(cos(an)*rr/a,sin(an)*rr),4.6);}
   b/=9.;float lum=dot(b,vec3(.3,.59,.11));
   vec3 fr=mix(b,vec3(lum),.12);fr=mix(fr*1.22,vec3(.90,.955,.945),.47);
   fr+=(hh(gl_FragCoord.xy+7.)-.5)*.022;
   fr+=.045*smoothstep(0.,.5,sin((mu.x*1.3+mu.y*.55)*3.+th*4.+1.));
   fr=mix(fr,pow(room(k,uv,0.),vec3(1.25))*.7,m);fr*=mix(1.,.82,(1.-smoothstep(0.,st*.5,ed))*(1.-m));
   col=fr*mix(1.,lit,.55);
  }
 }
 o=vec4(col,1.);
}`;
function fail(){box.classList.add('flat');sync()}
function sync(){btn.forEach(b=>{const i=+b.dataset.door,on=D[i].to>.8;b.setAttribute('aria-pressed',on);b.textContent=(on?'Close the ':'Open the ')+(i?'spa':'salon')});box.classList.toggle('o0',D[0].to>.8);box.classList.toggle('o1',D[1].to>.8)}
function set(i,on){D[i].to=on?1.33:D[i].rest;if(on)pickDoor(i);sync();if(calm||!ready){D[i].a=D[i].to;D[i].v=0}kick()}
btn.forEach(b=>b.addEventListener('click',()=>set(+b.dataset.door,D[+b.dataset.door].to<.8)));
let g=null;
const at=e=>{const r=cv.getBoundingClientRect();return{i:e.clientX-r.left<r.width/2?0:1,x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}};
box.addEventListener('pointerdown',e=>{if(e.button)return;const p=at(e);g={id:e.pointerId,i:p.i,x:e.clientX,c:Math.cos(D[p.i].a),mv:0};try{box.setPointerCapture(e.pointerId)}catch(_){}});
box.addEventListener('pointermove',e=>{const p=at(e);if(e.pointerType==='mouse'){camTo=[(p.x-.5)*.16,(p.y-.5)*.05];nudge=p.i;kick()}
 if(g&&g.id===e.pointerId){const dx=(e.clientX-g.x)*(g.i?-1:1);g.mv=Math.max(g.mv,Math.abs(dx));if(g.mv>6){D[g.i].to=Math.acos(Math.min(1,Math.max(.2,g.c+dx/(G[0]/dpr*.85))));D[g.i].hold=true;box.classList.add('drag');kick()}}});
const up=e=>{if(!g||g.id!==e.pointerId)return;const{i,mv}=g;g=null;box.classList.remove('drag');D[i].hold=false;if(e.type==='pointercancel')return set(i,D[i].a>.7);set(i,mv<=6?D[i].to<.8:D[i].to>.62)};
box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
box.addEventListener('pointerleave',()=>{nudge=-1;camTo=[0,0];kick()});
sync();
if(!gl){fail();return}
const U={};let P;
function sh(t,s){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x}
try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,`#version 300 es
void main(){vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(v,0,1);}`));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error('link');gl.useProgram(P)}catch(e){console.warn(e.message);fail();return}
for(const n of['R','G','A','C','s0','s1','m0','m1','ar'])U[n]=gl.getUniformLocation(P,n);
const tex=[0,1,2,3].map(()=>gl.createTexture());
function put(i,src){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);const T=(a,b)=>gl.texParameteri(gl.TEXTURE_2D,a,b);T(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);T(gl.TEXTURE_MAG_FILTER,gl.LINEAR);T(gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);T(gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
function words(){['salon','spa'].forEach((t,i)=>{const c=document.createElement('canvas');c.width=768;c.height=Math.max(64,Math.round(768*G[1]/G[0]));const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.fillStyle='#fff';x.textAlign='center';x.font='500 300px "Albert Sans",sans-serif';x.font=`500 ${300*768*.64/x.measureText('salon').width}px "Albert Sans",sans-serif`;x.fillText(t,384,c.height*.4);put(2+i,c)})}
function size(){const r=cv.getBoundingClientRect();if(!r.width)return;dpr=Math.max(1,Math.min((devicePixelRatio||1)*ss,2))*(ss<1?ss:1);W=cv.width=Math.round(r.width*dpr);H=cv.height=Math.round(r.height*dpr);const gap=Math.round(W*.022),top=Math.round(gap*1.1);G=[(W-gap*3)/2,H-top,gap,top];gl.viewport(0,0,W,H);if(ready){words();draw()}}
function draw(){gl.uniform2f(U.R,W,H);gl.uniform4f(U.G,...G);gl.uniform2f(U.A,D[0].a,D[1].a);gl.uniform2f(U.C,...cam);['s0','s1','m0','m1'].forEach((n,i)=>gl.uniform1i(U[n],i));gl.drawArrays(gl.TRIANGLES,0,3)}
function kick(){if(ready&&!raf&&vis){last=0;raf=requestAnimationFrame(step)}}
function step(n){raf=0;const dt=last?Math.max(0,Math.min(.034,(n-last)/1000)):.016;last=n;let live=false;if(last&&n-prev>42&&n-prev<400){if(++slow>4&&ss>.7){ss=ss>1?1:.6;slow=0;size()}}prev=n;
 D.forEach((d,i)=>{const t=d.to+(nudge===i&&d.to<.8&&!d.hold?.13:0),k=d.hold?260:26,c=d.hold?30:7.2;for(let q=0;q<2;q++){d.v+=((t-d.a)*k-d.v*c)*dt/2;d.a+=d.v*dt/2}if(d.a<0){d.a=0;d.v=Math.abs(d.v)*.25}if(d.a>1.4){d.a=1.4;d.v=0}if(Math.abs(t-d.a)>.0008||Math.abs(d.v)>.002)live=true;else{d.a=t;d.v=0}});
 for(const j of[0,1]){const q=camTo[j]-cam[j];cam[j]+=q*Math.min(1,dt*5);if(Math.abs(q)>.0005)live=true}
 draw();if(live&&vis)raf=requestAnimationFrame(step)}
const load=s=>{const i=new Image();i.src=s;return i.decode().then(()=>i)};
Promise.all([load('assets/room-salon.webp'),load('assets/room-spa.webp'),Promise.race([document.fonts.load('500 60px "Albert Sans"'),new Promise(r=>setTimeout(r,3000))])]).then(([a,b])=>{put(0,a);put(1,b);gl.uniform2f(U.ar,a.width/a.height,b.width/b.height);size();words();ready=true;
 D.forEach(d=>d.a=d.to);draw();
 // slow graphics: draw fewer pixels
 const px=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const t0=performance.now();draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const ms=performance.now()-t0;if(ms>22){ss=ms>60?.6:1;size()}
 box.classList.add('on');
 if(!calm){D[0].v=2.6;D[1].v=1.5;kick()}
 document.fonts.ready.then(()=>{words();draw()});
}).catch(fail);
new ResizeObserver(size).observe(cv);
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;if(vis)kick()}).observe(cv);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;fail()});
})();
