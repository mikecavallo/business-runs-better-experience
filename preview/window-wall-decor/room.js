/* A room lit in real time. The room itself was rendered once, with a map that says which point of the
   window each lit spot sees the sun through. The treatments are worked out here, and so is their light. */
(function () {
'use strict';
var M = { W: 2000, H: 1250, cam: [-1, -6.1, 1.58], f: 27.5 / 36, sx: .092, sy: -.075, D: [-.347916, -.828372, -.439037],
  win: [[-.55, .33], [.47, 1.35], [1.49, 2.37]], z0: .52, z1: 2.36, crop: [930, 1637, 288, 728] };
var VS = '#version 300 es\nin vec2 a;out vec2 q;void main(){q=a;gl_Position=vec4(a,0.,1.);}';
var FS = `#version 300 es
precision highp float;precision highp int;
in vec2 q;out vec4 o;
uniform sampler2D tAmb,tBou,tSun,tExt,tUv,tAux;
uniform vec4 uView;            // image rect shown: x0,y0,w,h (0..1)
uniform int uA,uB;uniform float uK;   // old and new treatment, and how far the new one has come down
uniform vec3 uTh,uSd,uMo;      // louver angle, shade drop, motor drop: one per window
uniform vec4 uDr;              // drapery: left edge, right edge, left sway, right sway
uniform vec3 uW0,uW1;uniform float uWp;  // wall colour before, after, how far the roller has got
uniform vec3 uOpen,uTr;        // skylight let in, and mean sunlight let in (tinted)
uniform float uPx;
const float Z0=.52,Z1=2.36,PY=.03;
const vec3 D=vec3(-.347916,-.828372,-.439037);
const vec3 CAM=vec3(-1.,-6.1,1.58);
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float sb(float x,float a,float b,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}
vec2 wn(int i){return i==0?vec2(-.55,.33):i==1?vec2(.47,1.35):vec2(1.49,2.37);}
float at(vec3 v,int i){return i==0?v.x:i==1?v.y:v.z;}
int which(float x){return x<.40?0:x<1.42?1:2;}
const float P=.0795238,C=.0905,ST=.052,RT=.075,RB=.095;
float zs(){return Z0+RB+P*.5;}
/* drapery: position across the cloth. returns s (0..1), slope, inside */
float dTop=2.545;
vec4 cloth(float x,float z,float side){
  float edge=side<0.?uDr.x:uDr.y,sw=side<0.?uDr.z:uDr.w,fix=side<0.?-.80:2.78;
  float t=clamp((dTop-z)/2.5,0.,1.);edge+=sw*t*t;
  float w=abs(edge-fix),s=(side<0.?(x-fix):(fix-x))/w;
  float n=8.,squeeze=clamp(1.55/w,1.,4.);
  float ph=s*n+.32*sin(s*9.+side)+.18*sin(z*1.3+s*5.)*(t)+.10*side;
  float amp=clamp(squeeze*.26,.25,.92);
  float sl=cos(ph*6.2831)*amp+.18*amp*cos(ph*12.566+1.+z*.6);
  return vec4(s,sl,sin(ph*6.2831),w);
}
/* sunlight that passes the window at (x,z); w is how blurred its edge has become */
vec3 pass(int m,float x,float z,float w){
  float xs=x+.050,zz=z+.063,op=0.;
  int i=which(x);vec2 a=wn(i);
  op=sb(xs,a.x+.038,a.y-.038,w)*sb(zz,Z0+.049,Z1-.038,w);
  op*=sb(x,a.x,a.y,w)*sb(z,Z0,Z1,w);
  if(op<=0.) return vec3(0.);
  if(m==0){
    float th=at(uTh,i),sh=C*abs(sin(th)-cos(th)*.53)+.009;
    float d=abs(fract((z-zs())/P+.5)-.5)*P,hf=min(sh*.5,P*.5+w);
    float g=smoothstep(hf-w,hf+w,d);
    g=mix(g,max(0.,1.-sh/P),smoothstep(.25,.7,w/P));
    float pn=sb(x,a.x+ST,a.y-ST,w)*sb(z,Z0+RB,Z1-RT,w);
    pn*=1.-(1.-smoothstep(.006-w*.5,.006+w,abs(x-(a.x+a.y)*.5)))*.7*(1.-smoothstep(0.,.03,w));
    return vec3(1.)*op*pn*g+vec3(1.,.97,.93)*op*.035;
  }
  if(m==1){
    float r=mix(Z1,Z0+.0,at(uSd,i)),ww=max(w,.004);
    float cl=smoothstep(r-ww,r+ww,z);
    vec3 t=vec3(.34,.315,.27)*(.88+.12*sin(z*88.));
    return mix(vec3(op),t*sqrt(op),cl);
  }
  if(m==2){
    float r=mix(Z1-.16,Z0+.0,at(uMo,i));
    return mix(vec3(op),vec3(.075,.05,.028)*op,smoothstep(r-w,r+w,z));
  }
  if(m==3){
    float xd=x-.055,zd=z-.07;vec3 r=vec3(op);
    for(int k=0;k<2;k++){float sd=k==0?-1.:1.;vec4 c=cloth(xd,zd,sd);
      float e=smoothstep(-w,w,(1.-c.x)*c.w)*step(0.,c.x);
      r=mix(r,vec3(.115,.15,.225)*op*(.8+.35*c.z),e);}
    return r;
  }
  return vec3(op);
}
vec3 sq(vec3 c){return c*c;}
vec3 ext(vec2 im,float lod){vec2 e=(im*vec2(2000.,1250.)-vec2(930.,288.))/vec2(707.,440.);return sq(textureLod(tExt,clamp(e,.004,.996),lod).rgb)*3.*.38;}
/* louvers, seen from the room: ray against each tilted, rounded slat */
vec4 slats(vec3 rd,int i,float zoff,vec2 im){
  float th=at(uTh,i),m=rd.z,zr=CAM.z+m*(PY-CAM.y)+zoff,ct=cos(th),st=sin(th);
  float best=9.;vec4 res=vec4(0.);
  float i0=floor((zr-zs())/P+.5);
  for(float k=-2.;k<=2.;k+=1.){
    float id=i0+k,zc=zs()+id*P;
    if(zc<Z0+RB||zc>Z1-RT) continue;
    vec2 ro=vec2(-1.,zr-zc-m),dd=vec2(1.,m);          // y is measured from the pivot
    vec2 ax=vec2(ct,st),bx=vec2(-st,ct);              // along the slat (outward edge high), and its face
    vec2 A=vec2(dot(ro,ax)/(C*.5),dot(ro,bx)/.0058),B=vec2(dot(dd,ax)/(C*.5),dot(dd,bx)/.0058);
    float a=dot(B,B),b=dot(A,B),c=dot(A,A)-1.,h=b*b-a*c;
    if(h<0.) continue;
    float t=(-b-sqrt(h))/a;
    if(t<best){best=t;vec2 e=A+B*t;vec2 n=normalize(ax*e.x/(C*.5)+bx*e.y/.0058);
      float along=e.x;                                 // -1 room edge, 1 outer edge
      float up=n.y,outw=n.x;
      float sun=max(0.,dot(n,vec2(.8836,.4682)));
      float shv=smoothstep(-.9,.9,along+(P*.9/C-1.)*.8);
      float gap=clamp(1.-(C*abs(st-ct*.53)+.009)/P,0.,1.);
      vec3 c3=vec3(.56,.56,.57)*(.80+.26*(-n.x)+.12*up)*(.80+.20*smoothstep(-1.,-.55,along)+.12*along);  // light of the room
      c3+=vec3(.62,.70,.80)*smoothstep(-.35,1.,outw+.35*abs(up))*(.35+.65*shv); // sky
      c3+=vec3(1.9,1.72,1.45)*sun*shv*step(.0,up);      // sun on the upper face
      c3+=vec3(1.15,1.03,.88)*max(0.,-up)*(.12+.88*gap)*(.6+.4*along); // glow under each slat from the one below
      res=vec4(c3,1.);}
  }
  return res;
}
vec3 frameCol(float x,float z,vec2 a){ // painted wood stiles and rails
  float e=min(min(x-a.x,a.y-x),min(z-Z0,Z1-z));
  vec3 c=vec3(.60,.60,.605);c*=.86+.14*smoothstep(0.,.006,e);
  float inn=min(min(x-a.x-ST,a.y-ST-x),min(z-Z0-RB,Z1-RT-z));
  c*=1.+.35*smoothstep(-.007,-.001,inn);
  return c;
}
vec4 treat(int m,vec3 rd,vec2 im,float occ){
  vec3 p=CAM+rd*(PY-CAM.y);
  int i=which(p.x);vec2 a=wn(i);
  bool in_=p.x>a.x&&p.x<a.y&&p.z>Z0&&p.z<Z1;
  if(m==0&&in_){
    if(p.x<a.x+ST||p.x>a.y-ST||p.z<Z0+RB||p.z>Z1-RT) return vec4(frameCol(p.x,p.z,a),1.);
    vec4 s=vec4(0.);
    for(int k=0;k<3;k++) s+=slats(rd,i,(float(k)-1.)*uPx*.34,im);
    s/=3.;if(s.a>0.) s.rgb/=s.a;
    float e=min(p.x-a.x-ST,a.y-ST-p.x);s.rgb*=.72+.28*smoothstep(0.,.03,e);
    float xm=(a.x+a.y)*.5,dx=abs(p.x-xm);
    if(dx<.0075&&p.z>Z0+RB+.03&&p.z<Z1-RT-.03){float r=dx/.0075;s=vec4(vec3(.56,.56,.57)*(1.-.35*r*r)*(p.x<xm?.86:1.06),1.);}
    return s;
  }
  if(m==1&&in_){
    float r=mix(Z1-.0,Z0+.012,at(uSd,i));
    if(p.z>Z1-.055){float u=(Z1-p.z)/.055;return vec4(vec3(.34,.345,.355)*(.75+.45*sin(u*3.1)),1.);}
    if(p.z<r-.028||r>Z1-.06) return vec4(0.);
    if(p.z<r){float u=(r-p.z)/.028;return vec4(vec3(.42,.42,.43)*(.62+.55*sin(u*2.9)),1.);}
    vec3 g=ext(im,4.2);
    float v=fract(p.z/.0715),va=smoothstep(.0,.12,v)*(1.-smoothstep(.80,1.,v));
    float we=.965+.035*sin(p.x*1900.)*sin(p.z*1900.);
    vec3 c=(g*.30*vec3(1.1,1.,.86)+vec3(.56,.52,.44))*vec3(1.,.965,.90)*(.80+.24*va)*we;
    c*=.90+.10*smoothstep(0.,.05,min(p.x-a.x,a.y-p.x));
    return vec4(mix(c,ext(im,2.6)*vec3(1.,.96,.88)*.72,.24*(1.-va)+.10),1.);
  }
  if(m==2&&in_){
    float d=at(uMo,i),r=mix(Z1-.17,Z0+.006,d);
    if(p.z<r) return vec4(0.);
    float full=Z1-Z0,hang=Z1-r,st=0.;
    float n=8.,cell=full/n;                  // eight folds; the lifted ones stack at the bottom
    float flat_=max(0.,hang-.17*(1.-d));
    float zz=Z1-p.z,f,sh;
    if(zz<flat_){f=fract(zz/cell);sh=.90+.16*smoothstep(0.,.10,f)-.20*smoothstep(.86,1.,f)-.10*(1.-smoothstep(0.,.035,f));}
    else{f=fract((zz-flat_)/.034);sh=.70+.36*sin(f*3.1);}
    float w=n2(vec2(p.x*46.,p.z*620.))*.6+n2(vec2(p.x*17.+4.,p.z*260.))*.4;
    vec3 c=mix(vec3(.225,.150,.088),vec3(.44,.315,.195),w)*sh;
    vec3 back=ext(im,5.);
    c=c*.72+c*back*.42*(zz<flat_?1.:.35);
    c*=.86+.14*smoothstep(0.,.03,min(p.x-a.x,a.y-p.x));
    return vec4(c,1.);
  }
  if(m==3){
    vec3 d=CAM+rd*(-.11-CAM.y);
    float ry=2.60;
    if(abs(d.z-ry)<.0135&&d.x>-.90&&d.x<2.90){float u=(d.z-ry)/.0135;return vec4(vec3(.055,.06,.075)+.16*pow(max(0.,1.-abs(u-.35)),3.),1.);}
    vec2 f1=vec2(abs(d.x+.90)<abs(d.x-2.90)?d.x+.92:d.x-2.92,d.z-ry);
    if(length(f1)<.028){vec2 k=f1/.028;return vec4(vec3(.05,.055,.07)+.3*pow(max(0.,1.-length(k-vec2(-.3,.4))),3.),1.);}
    if(d.z<.018||d.z>dTop+.03) return vec4(0.);
    for(int k=0;k<2;k++){
      float sd=k==0?-1.:1.;vec4 c=cloth(d.x,min(d.z,dTop),sd);
      if(c.x<0.||c.x>1.) continue;
      if(d.z>dTop&&c.z<.35) continue;
      float dif=.60-.34*c.y*.9+.16*c.z,over=sb(d.x,-.52,2.34,.05)*sb(d.z,Z0,Z1,.06);
      vec3 al=vec3(.50,.60,.78);
      float we=.95+.05*sin(d.x*1500.)*sin(d.z*1700.);
      vec3 col=al*(vec3(.25,.25,.26)*dif*1.25);
      col+=al*ext(vec2(im.x,clamp(im.y,.26,.56)),5.)*over*(.40+.20*c.z);
      col+=al*vec3(.10,.085,.07)*(1.-smoothstep(0.,.9,d.z));
      col*=we*(.72+.28*smoothstep(0.,.015,(1.-c.x)*c.w))*(.8+.2*smoothstep(.018,.10,d.z)+.0);
      if(d.z>dTop-.02) col*=.75;
      return vec4(col,1.);
    }
    if(d.x>uDr.x&&d.x<uDr.x+.09+uDr.z&&d.z<2.5&&!in_) return vec4(0.,0.,0.,.18*(1.-(d.x-uDr.x)/.09));
  }
  return vec4(0.);
}
vec3 tone(vec3 x){x*=.80;x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);return mix(12.92*x,1.055*pow(x,vec3(1./2.4))-.055,step(.0031308,x));}
void main(){
  vec2 im=uView.xy+vec2(q.x*.5+.5,.5-q.y*.5)*uView.zw;
  vec3 rd=vec3((im.x-.5+.092)*1.309091,1.,((.5-im.y)*.625-.075)*1.309091);
  vec4 ax=texture(tAux,im);
  vec3 amb=sq(texture(tAmb,im).rgb)*.25*6.7*vec3(1.02,.985,.93),bou=sq(texture(tBou,im).rgb)*.22*4.2,sun=sq(textureLod(tSun,im,0.).rgb)*4.8;
  // where the new treatment has come down to
  float zc=mix(2.75,-.05,uK);
  // sunlight on this spot
  vec3 T=vec3(0.);
  if(ax.r>.985) T=vec3(1.);
  else if(dot(sun,vec3(1.))>.002){
    // read the packed coordinates by hand, ignoring neighbours across an edge
    vec2 g=im*vec2(1000.,625.)-.5,b=floor(g),f=g-b;vec2 acc=vec2(0.),n0=vec2(-1.);float ws=0.;
    ivec2 mx=ivec2(999,624);float bw=-1.;
    vec2 v[4];float w[4];
    for(int k=0;k<4;k++){ivec2 of=ivec2(k&1,k>>1);vec3 t=floor(texelFetch(tUv,clamp(ivec2(b)+of,ivec2(0),mx),0).rgb*255.+.5);
      float gh=floor(t.g/16.);v[k]=vec2(t.r*16.+gh,(t.g-gh*16.)*256.+t.b);
      w[k]=(of.x==1?f.x:1.-f.x)*(of.y==1?f.y:1.-f.y);if(v[k].x+v[k].y<1.) w[k]=0.;
      if(w[k]>bw){bw=w[k];n0=v[k];}}
    if(bw>0.){
      for(int k=0;k<4;k++) if(w[k]>0.&&distance(v[k],n0)<90.){acc+=v[k]*w[k];ws+=w[k];}
      acc/=ws*4095.;
      float x=acc.x*3.8-1.,z=acc.y*2.4+.2,w2=.0016+ax.r*6.*.0052;
      T=pass(z>zc?uB:uA,x,z,w2);
    }
  }
  float tm=max(T.r,max(T.g,T.b));if(tm<.6&&tm>0.) sun=mix(sq(textureLod(tSun,im,1.7).rgb)*4.8,sun,smoothstep(.1,.6,tm));
  vec3 wc=vec3(1.);
  if(ax.g>.02){float ed=-4.6+uWp*8.6+.05*n1(im.y*60.)+.25*sin(im.y*9.);float wx=CAM.x+rd.x*6.1;
    vec3 c=mix(uW0,uW1,1.-smoothstep(ed-.10,ed+.02,wx));
    float l=dot(amb,vec3(.3,.6,.1)),l2=dot(bou,vec3(.3,.6,.1));
    amb=mix(amb,mix(amb,vec3(l)*vec3(1.03,1.,.945),.86),ax.g);bou=mix(bou,mix(bou,vec3(l2)*vec3(1.05,1.,.92),.86),ax.g);
    wc=mix(vec3(1.),c,ax.g);}
  vec3 tint=mix(vec3(1.),mix(uW0,uW1,uWp),.22);
  vec3 c=(amb*uOpen+bou*uTr)*mix(tint,wc,ax.g)+sun*T*mix(vec3(1.),wc,ax.g);
  if(ax.b>.75) c=ext(im,0.);
  if(ax.b>.25){
    vec3 p=CAM+rd*(PY-CAM.y);
    vec4 t=treat(p.z>zc?uB:uA,rd,im,ax.b);
    if(ax.b>.75&&t.a<1.) c*=1.;
    c=mix(c,t.rgb*mix(vec3(1.),uOpen,.25),t.a);
  }
  vec3 s=tone(c);
  s+=(h2(gl_FragCoord.xy)-.5)/255.;
  o=vec4(s,1.);
}`;
window.Room = function (canvas, base) {
  var gl = canvas.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
  if (!gl) return null;
  function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
  var pr;
  try { pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); }
  catch (e) { window.__roomError = String(e); return null; }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); var al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
  var U = {}; ['uView', 'uA', 'uB', 'uK', 'uTh', 'uSd', 'uMo', 'uDr', 'uW0', 'uW1', 'uWp', 'uOpen', 'uTr', 'uPx'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  var R = { ready: false, view: [0, 0, 1, 1], M: M, scale: 1 };
  var names = ['amb', 'bounce', 'sun', 'ext', 'uv', 'aux'], un = ['tAmb', 'tBou', 'tSun', 'tExt', 'tUv', 'tAux'];
  R.load = Promise.all(names.map(function (n, i) {
    return fetch(base + n + '.webp').then(function (r) { if (!r.ok) throw new Error(n); return r.blob(); })
      .then(function (b) { return createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); })
      .then(function (im) {
        gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, im);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        var f = n === 'uv' ? gl.NEAREST : gl.LINEAR; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f);
        if (n === 'ext' || n === 'sun') { gl.generateMipmap(gl.TEXTURE_2D); f = gl.LINEAR_MIPMAP_LINEAR; }
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f); gl.uniform1i(gl.getUniformLocation(pr, un[i]), i);
      });
  })).then(function () { R.ready = true; });
  R.size = function (w, h, view) { R.view = view; w = Math.round(w * R.scale); h = Math.round(h * R.scale); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } };
  R.draw = function (s) {
    if (!R.ready) return;
    gl.viewport(0, 0, canvas.width, canvas.height); var v = R.view;
    gl.uniform4f(U.uView, v[0], v[1], v[2], v[3]); gl.uniform1i(U.uA, s.a); gl.uniform1i(U.uB, s.b); gl.uniform1f(U.uK, s.k);
    gl.uniform3fv(U.uTh, s.th); gl.uniform3fv(U.uSd, s.sd); gl.uniform3fv(U.uMo, s.mo); gl.uniform4fv(U.uDr, s.dr);
    gl.uniform3fv(U.uW0, s.w0); gl.uniform3fv(U.uW1, s.w1); gl.uniform1f(U.uWp, s.wp); gl.uniform3fv(U.uOpen, s.open); gl.uniform3fv(U.uTr, s.tr);
    gl.uniform1f(U.uPx, v[3] * M.H / canvas.height * (6.1 / (M.f * M.W)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  R.lost = false; canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); R.lost = true; canvas.dispatchEvent(new Event('roomlost')); });
  return R;
};
/* world point -> place in the picture, 0..1 */
window.Room.project = function (x, y, z) { var d = y - M.cam[1]; return [((x - M.cam[0]) / d) * M.f - M.sx + .5, .5 - (((z - M.cam[2]) / d) * M.f - M.sy) * M.W / M.H]; };
window.Room.M = M;
})();
