// A flower opening. The mesh is the flat photo cut-out; closed, every petal is rolled up along the flower's axis. Fully open, it is the photo again, pixel for pixel.
const A=96,B=22;
const V=`attribute vec2 a;attribute float rm;uniform vec2 c,sz;uniform float o,tl,sc,as,ph,mn;uniform vec2 at;varying vec2 uv;varying vec3 P;varying float k;
const float H=1.5707963;
void main(){float oo=clamp(o*1.16-.08*(1.+cos(3.*a.x+ph)),0.,1.);float L=mix(mn,rm,smoothstep(.22,.62,oo)),s=a.y*L;float r=0.,z=0.,ds=s/14.;
for(int i=0;i<14;i++){float q=(float(i)+.5)*ds,u=q/L;float cl=.50-1.02*u;float e=smoothstep(0.,1.,clamp(oo*1.75-(1.-u)*.75,0.,1.));float f=mix(cl,H,e)+.75*sin(3.14159*clamp(oo*1.1-.1,0.,1.))*u*u*e;r+=sin(f)*ds;z+=cos(f)*ds;}
r=max(r,.012*a.y);float th=a.x+(1.-oo)*1.15*a.y;vec3 p=vec3(cos(th)*r,sin(th)*r,z);
float ca=cos(tl),sa=sin(tl);p=vec3(p.x,p.y*ca+p.z*sa,-p.y*sa+p.z*ca);P=p;k=a.y;
float S=a.y*rm*mix(.93,1.,smoothstep(.1,.5,oo));uv=vec2(c.x+cos(a.x)*S/sz.x,c.y-sin(a.x)*S/sz.y);p*=sc;float w=1./(1.-p.z*.34);gl_Position=vec4((p.xy*w+at)*vec2(1.,as)*2.,-p.z*.4,1.);}`;
const S=`#extension GL_OES_standard_derivatives:enable
precision highp float;uniform sampler2D T;uniform float o,ex;varying vec2 uv;varying vec3 P;varying float k;
void main(){if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)discard;vec4 c=texture2D(T,uv);if(c.a<.02)discard;vec3 rgb=c.rgb/max(c.a,.001);
vec3 n=normalize(cross(dFdx(P),dFdy(P)));float l=.58+.52*abs(dot(n,normalize(vec3(-.35,.7,.75))));float inn=gl_FrontFacing?0.:1.;
float y=1.-smoothstep(.25,.95,o);vec3 bud=mix(vec3(.60,.66,.24),rgb*1.02+vec3(.05,.05,.0),.30+.45*k);vec3 outc=mix(rgb*.92+.04,bud,y*.85);vec3 inc=rgb*mix(.55+.45*k,1.,smoothstep(.2,.8,o));
vec3 col=mix(outc*l,inc*mix(l,1.,.3),inn);col=mix(col,rgb,smoothstep(.86,1.,o));gl_FragColor=vec4(col*c.a,c.a)*ex;}`;
export function bloom(cv){
 const gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl||!gl.getExtension('OES_standard_derivatives'))return null;
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,V));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,S));gl.linkProgram(pr);gl.useProgram(pr);
 const u={};for(const n of['c','sz','o','tl','sc','as','ph','mn','at','T','ex'])u[n]=gl.getUniformLocation(pr,n);
 const ib=gl.createBuffer(),la=gl.getAttribLocation(pr,'a'),lr=gl.getAttribLocation(pr,'rm');gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);const I=[];for(let j=0;j<B;j++)for(let i=0;i<A;i++){const p=j*(A+1)+i,q=p+A+1;I.push(p,p+1,q,p+1,q+1,q)}gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 const an=gl.getExtension('EXT_texture_filter_anisotropic');let cur=null;
 function load(img,d,N=1024,old=null){const[w,h]=d.s,m=Math.max(w,h),W=w/m,H=h/m,vb=old?old.vb:gl.createBuffer(),tx=old?old.tx:gl.createTexture(),f={vb,tx,c:d.c,sz:[W,H],at:[(d.c[0]-.5)*W,(.5-d.c[1])*H]};
  const al=document.createElement('canvas');al.width=Math.round(W*160);al.height=Math.round(H*160);const ac=al.getContext('2d',{willReadFrequently:true});ac.drawImage(img,0,0,al.width,al.height);const px=ac.getImageData(0,0,al.width,al.height).data;
  // how far each direction reaches, from the cut-out itself, smoothed
  const R=[];for(let i=0;i<A;i++){const t=i/A*Math.PI*2;let r=.04;for(let s=.02;s<1;s+=.005){const x=Math.round((d.c[0]*W+Math.cos(t)*s)*160),y=Math.round((d.c[1]*H-Math.sin(t)*s)*160);if(x<0||y<0||x>=al.width||y>=al.height)break;if(px[(y*al.width+x)*4+3]>10)r=s}R.push(r)}
  let Q=R.map((_,i)=>Math.max(...[-3,-2,-1,0,1,2,3].map(k=>R[(i+k+A)%A]))+.025);for(let n=0;n<3;n++)Q=Q.map((_,i)=>Math.max(R[i]+.012,(Q[(i+A-1)%A]+Q[i]*2+Q[(i+1)%A])/4));
  const v=[];for(let j=0;j<=B;j++)for(let i=0;i<=A;i++)v.push(i/A*Math.PI*2,Math.pow(j/B,1.15),Q[i%A]);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.DYNAMIC_DRAW);
  let bx=0,by=0;Q.forEach((r,i)=>{const t=i/A*Math.PI*6;bx+=r*Math.cos(t);by+=r*Math.sin(t)});f.ph=-Math.atan2(by,bx);f.mn=Q.reduce((a,b)=>a+b)/A*1.02;
  gl.bindTexture(gl.TEXTURE_2D,tx);const sq=document.createElement('canvas');sq.width=sq.height=N;sq.getContext('2d').drawImage(img,0,0,N,N);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sq);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);return f}
 // list: {f, o: how open 0-1, size: longest side as a share of the canvas width, x, y: middle of the photo, from the canvas middle, in canvas widths}
 function paint(list){const r=cv.getBoundingClientRect(),k=Math.min(innerWidth<=760?1.75:1.6,devicePixelRatio||1),w=Math.round(r.width*k),h=Math.round(r.height*k);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  for(const{f,o,size:s,x=0,y=0}of list){if(!(s>0))continue;const t=1-Math.min(1,Math.max(0,(o-.12)/.8)),e=t*t*(3-2*t);gl.clear(gl.DEPTH_BUFFER_BIT);gl.bindTexture(gl.TEXTURE_2D,f.tx);gl.bindBuffer(gl.ARRAY_BUFFER,f.vb);gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,12,0);gl.enableVertexAttribArray(lr);gl.vertexAttribPointer(lr,1,gl.FLOAT,false,12,8);
   gl.uniform2fv(u.c,f.c);gl.uniform2fv(u.sz,f.sz);gl.uniform1f(u.o,o);gl.uniform1f(u.tl,1.18*e);gl.uniform1f(u.sc,s);gl.uniform1f(u.as,w/h);gl.uniform1f(u.ph,f.ph);gl.uniform1f(u.mn,f.mn);gl.uniform1f(u.ex,1);gl.uniform2f(u.at,f.at[0]*s*(1-e)+x,f.at[1]*s*(1-e)-.2*s*e+y);gl.drawElements(gl.TRIANGLES,A*B*6,gl.UNSIGNED_SHORT,0)}}
 return{add:load,paint,load(img,d){cur=load(img,d,1024,cur)},draw(o,g,size){paint(cur&&g>0?[{f:cur,o,size:size*g}]:[])}};
}
