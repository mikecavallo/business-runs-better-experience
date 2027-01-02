// Morning fog over their garden photo. A depth map decides what comes out of the fog first.
const V=`attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const S=`precision highp float;varying vec2 v;uniform sampler2D P,D,T;uniform vec2 R,A,W2;uniform vec4 C;uniform float t,L;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float b(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}
void main(){vec2 q=vec2(v.x,1.-v.y);vec2 u=C.xy+q*C.zw;vec3 c=texture2D(P,u).rgb;float near=texture2D(D,u).r;
float far=1.-smoothstep(0.,.5,sqrt(near)*.82);
vec2 m=vec2(q.x*R.x/R.y,q.y)*vec2(1.5,2.6);float w=b(m*1.3+vec2(t*.05,t*.012));float f=b(m+w*1.5+vec2(-t*.075,t*.02));
float front=mix(-.45,1.22,L);float d=smoothstep(front-.30,front+.42,far+(f-.5)*.95);
d=max(d,far*(.20+.42*smoothstep(.34,.70,f))*smoothstep(.62,.16,u.y));
float clear=smoothstep(.0,1.,texture2D(T,q).r*(.72+.6*f));d*=1.-clear*.92*smoothstep(1.25,.75,far);
vec2 e=(q-A)/W2;float soft=exp(-dot(e,e));d=max(d,soft*(.34+.34*f));
d=max(d,smoothstep(.17,.0,q.y)*.84*smoothstep(.95,.2,q.x*.55));
vec3 g=mix(vec3(.77,.845,.875),vec3(.925,.95,.95),clamp(f*1.25,0.,1.));
float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.+.25*d);gl_FragColor=vec4(mix(c,g,clamp(d,0.,.985)),1.);}`;
export function fog(cv,img,{still}){
 const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return null;
 const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,V));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,S));gl.linkProgram(pr);gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n),tex=(i,s,n)=>{gl.activeTexture(gl.TEXTURE0+i);const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s);gl.uniform1i(U(n),i);return x};
 const tr=document.createElement('canvas');tr.width=96;tr.height=60;const tc=tr.getContext('2d');tc.fillStyle='#000';tc.fillRect(0,0,96,60);
 const mini=Math.min(innerWidth,innerHeight)<700;tex(0,img,'P');const ph=gl.getError();if(ph)throw Error('photo '+ph);
 const dm=new Image();let ready=false,raf=0,T0=0,tt=0,last=0,lift=0,on=true,held=false,px=null,seen=true;
 dm.onload=()=>{tex(1,dm,'D');tex(2,tr,'T');size();ready=true;if(still){lift=1;tt=40;draw()}else kick();cv.classList.add('on')};dm.src='assets/depth.webp';
 function size(){const r=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,mini?1.5:1.25)*Math.min(1,1500/r.width);cv.width=r.width*k|0;cv.height=r.height*k|0;gl.viewport(0,0,cv.width,cv.height);
  const ia=img.naturalWidth/img.naturalHeight,ca=r.width/r.height,ox=innerWidth<=760?.62:.5;let w=1,h=1;if(ca>ia)h=ia/ca;else w=ca/ia;gl.uniform4f(U('C'),(1-w)*ox,0,w,h);gl.uniform2f(U('R'),cv.width,cv.height);const s=document.querySelector('.say').getBoundingClientRect();gl.uniform2f(U('A'),(s.left+s.width*.42-r.left)/r.width,(s.top+s.height*.36-r.top)/r.height);gl.uniform2f(U('W2'),s.width*.72/r.width,s.height*.62/r.height)}
 function draw(){gl.activeTexture(gl.TEXTURE2);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGB,gl.UNSIGNED_BYTE,tr);gl.uniform1f(U('t'),tt);gl.uniform1f(U('L'),lift);gl.drawArrays(gl.TRIANGLES,0,3)}
 function step(n){raf=0;if(!on||!ready||held||!seen)return;const dt=Math.min(.05,(n-(last||n))/1000);last=n;tt+=dt;T0+=dt;const x=Math.min(1,Math.max(0,(T0-.35)/5.2));lift=x<1?1-Math.pow(1-x,1.9):1;
  tc.globalCompositeOperation='source-over';tc.fillStyle=`rgba(0,0,0,${dt*.34})`;tc.fillRect(0,0,96,60);if(px){const g=tc.createRadialGradient(px[0],px[1],0,px[0],px[1],19);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.8)');g.addColorStop(.7,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(255,255,255,0)');tc.globalCompositeOperation='lighten';tc.fillStyle=g;tc.fillRect(0,0,96,60)}draw();kick()}
 const kick=()=>{if(!raf)raf=requestAnimationFrame(step)};
 const hero=cv.parentElement;hero.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();px=[(e.clientX-r.left)/r.width*96,(e.clientY-r.top)/r.height*60]},{passive:true});hero.addEventListener('pointerleave',()=>px=null);
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;last=0;if(seen&&!still)kick()}).observe(cv);
 let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(ready){size();draw()}},80)});
 cv.addEventListener('webglcontextlost',()=>{on=false;cv.classList.remove('on')});
 return{hold(v){held=v;last=0;if(!v)kick()},state:()=>({lift,tt})};
}
