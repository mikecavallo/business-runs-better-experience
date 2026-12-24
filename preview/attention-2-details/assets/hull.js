/* The hull: a gel-coat surface drawn live. Rub it and chalk becomes reflection. The reflection is the marina in their own photo. */
(function () {
  var cv = document.getElementById('hull'), gl = cv.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: false });
  var API = window.Hull = { ok: !!gl, onshine: null, color: null, auto: null, reset: null }; if (!gl) { document.documentElement.classList.add('nogl'); return; }
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FS = `#version 300 es
precision highp float;out vec4 o;uniform vec2 R;uniform float T,D;uniform vec3 C;uniform vec4 P;uniform sampler2D E,M;uniform float S;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*9.1)*.08;}
vec3 env(vec2 q,float l){ // q.y: 0 top of sky, .82 dock line, beyond is water
  float y=q.y;vec3 c=textureLod(E,vec2(q.x,min(y,.93)),l).rgb;c=pow(c,vec3(2.2));
  if(y>.86){float w=smoothstep(.86,1.,y);vec3 m=pow(textureLod(E,vec2(q.x+.012*sin(y*90.+q.x*40.),1.72-y),l+1.5).rgb,vec3(2.2))*vec3(.42,.5,.55);c=mix(c,m,w);}
  return c;}
void main(){
  vec2 px=gl_FragCoord.xy;px.y=R.y-px.y;vec2 u=px/R;float a=R.x/R.y;float small=step(a,1.);
  // sheer line sweeps up to the bow on the right
  float x=u.x;float rail=mix(.150,.055,pow(x,1.7))+.010*sin(x*3.1);float boot=mix(.905,.790,pow(x,2.4));
  float px1=1./R.y;float v=(u.y-rail)/(boot-rail);
  vec2 q=vec2(x*a,u.y);
  float g=texture(M,u).r;g=smoothstep(.04,.96,g);
  float wob=(fb(q*vec2(1.5,2.2)+4.)-.5);float fine=(n(q*vec2(5.,9.))-.5);
  // curved panel: reflection is squeezed toward the bow
  float ex=mix(.02+x*(.80+.16*x),.30+x*(.40+.12*x),small)+wob*.022+fine*.004;
  float ey=.03+pow(clamp(v,0.,1.),1.02)*1.03+wob*.10*(.4+x)-.10*x*x+fine*.008;
  float rough=1.-g;
  vec3 sharp=env(vec2(ex,ey),mix(6.6,.0,pow(g,.7)));
  vec3 base=pow(C,vec3(2.2));float lum=dot(base,vec3(.3,.6,.1));
  float shade=mix(1.14,.70,smoothstep(0.,1.1,v))*(1.-.16*x);
  // clean gel coat
  float dk=1.-smoothstep(.02,.22,lum);float F=mix(.30,.135,dk)+mix(.22,.10,dk)*pow(x,3.);sharp=mix(sharp,sharp*vec3(.74,.88,1.12),dk);
  vec3 wet=base*shade*(.62+.55*sharp)+sharp*F*(.75+.5*(1.-lum));
  float sun=exp(-pow((v-.13-.05*x+wob*.05)*13.,2.))*(.35+.65*smoothstep(.1,.9,x));wet+=vec3(1.,.96,.88)*sun*.42*g;
  // chalk: milky, streaked by run-off, no reflection
  float run=n(vec2(q.x*42.,q.y*1.6))*.5+n(vec2(q.x*110.,q.y*2.4))*.5;float blot=fb(q*3.3);
  vec3 grey=mix(base,vec3(dot(base,vec3(.33))),.42);vec3 dry=mix(grey,vec3(.62,.64,.63),(.34+.16*blot)*mix(1.,.36,dk))*shade*(.86+.16*run);dry+=(h(px)-.5)*.022;
  dry=mix(dry,dry*vec3(.93,.86,.72),smoothstep(.72,1.02,v)*.45*blot*1.5);
  vec3 c=mix(dry,wet,g);
  // swirl left by the pad where the work is half done
  float half_=g*(1.-g)*4.;vec2 dp=(px-P.xy)/D;c*=1.+half_*.05*(n(vec2(length(q-vec2(.4,1.4))*70.,atan(q.y-1.4,q.x-.4)*3.))-.5);
  // bottom paint, boot stripe
  vec3 bot=vec3(.80,.81,.80)*mix(.92,.55,smoothstep(boot,1.05,u.y));
  float aa=1.6*px1;float st=smoothstep(boot-aa,boot+aa,u.y);c=mix(c,bot,st);
  float s1=boot-.018,s2=boot-.027;float pin=(smoothstep(s2-aa,s2+aa,u.y)-smoothstep(s1-aa,s1+aa,u.y));c=mix(c,vec3(.86),pin*.9);
  // white cap and steel rub rail
  float rt=rail-.030,cap=rail-.105;
  float inr=smoothstep(rail+aa,rail-aa,u.y);float t=clamp((u.y-rt)/(rail-rt),0.,1.);
  float ny=t*2.-1.;vec3 steel=env(vec2(.05+x*.6,.5+ny*.44),3.2)*1.15+vec3(1.)*pow(max(0.,1.-abs(ny+.45)*3.),2.)*.7;steel*=mix(1.,.35,smoothstep(.65,1.,t));
  c=mix(c,steel,inr);
  float ic=smoothstep(rt+aa,rt-aa,u.y);float k=clamp((u.y-cap)/(rt-cap),0.,1.);vec3 deck=vec3(.90,.90,.87)*mix(1.02,.66,pow(k,2.2));c=mix(c,deck,ic);
  float is=smoothstep(cap+aa,cap-aa,u.y);vec3 sky=env(vec2(x*a*.2+.2,.05+u.y*1.2),4.)*1.1;c=mix(c,sky,is);
  c*=1.-.55*exp(-max(u.y-rail,0.)*38.)*(1.-inr); // shadow under the rail
  // wool pad
  if(P.w>0.){vec2 d=(px-P.xy)/P.z;float r=length(d),an=atan(d.y,d.x);
    c*=1.-.42*P.w*smoothstep(1.35,.75,length(d-vec2(.10,.16)));
    float sp=S*T*9.;float fib=n(vec2(an*17.+sp,r*3.))*.5+n(vec2(an*41.+sp*1.0,r*6.))*.5;float edge=.93+.07*n(vec2(an*22.+sp,1.));
    float in_=smoothstep(edge+.03,edge-.05,r)*P.w;float dome=sqrt(max(0.,1.-r*r));
    vec3 wool=mix(vec3(.50,.33,.05),vec3(1.,.80,.30),fib)*(.38+.72*dome)*(1.-.22*(d.x*.6+d.y*.7));
    float dim=smoothstep(.34,.0,r);wool*=1.-.5*dim;wool+=vec3(.05,.04,.01)*fib;
    c=mix(c,wool,in_);}
  c=c*(1.05+c*.12)/(1.+c*.34);o=vec4(pow(max(c,0.),vec3(1./2.2))+(h(px+T)-.5)/255.,1.);
}`;
  function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }
  var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  var U = {}; ['R', 'T', 'D', 'C', 'P', 'E', 'M', 'S'].forEach(function (k) { U[k] = gl.getUniformLocation(p, k); }); gl.uniform1i(U.E, 0); gl.uniform1i(U.M, 1);
  function tex(unit) { var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); return t; }
  tex(0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([160, 165, 170, 255]));
  var mk = document.createElement('canvas'), m = mk.getContext('2d', { willReadFrequently: true }), tiny = document.createElement('canvas'), tc = tiny.getContext('2d', { willReadFrequently: true }); mk.width = 512; mk.height = 320; tiny.width = 32; tiny.height = 20;
  m.fillStyle = '#000'; m.fillRect(0, 0, 512, 320); tex(1); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); ['WRAP_S', 'WRAP_T'].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl.CLAMP_TO_EDGE); });
  var W = 1, H = 1, d = 1, pad = { x: 0, y: 0, tx: 0, ty: 0, r: 80, a: 1, spin: 0, s: 0 }, col = [.35, .72, .70], to = col.slice(), dirty = true, raf = 0, seen = true, down = false, script = null, done = false, flood = 0, t0 = performance.now(), last = 0, tick_ = 0, ready = false;

  function size() { var r = cv.getBoundingClientRect(), nw = r.width, nh = r.height; if (!nw) return; d = Math.min(1.5, devicePixelRatio || 1); var sx = nw / W, sy = nh / H; W = nw; H = nh; cv.width = Math.round(W * d); cv.height = Math.round(H * d); gl.viewport(0, 0, cv.width, cv.height); pad.r = W < 861 ? 46 : Math.min(92, W * .058); pad.x *= sx; pad.y *= sy; pad.tx *= sx; pad.ty *= sy; wake(); }
  function rub(x, y, k) { var R = pad.r * 1.12, g = m.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(255,255,255,' + k + ')'); g.addColorStop(.62, 'rgba(255,255,255,' + k * .8 + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); m.save(); m.scale(512 / W, 320 / H); m.translate(x, y); m.scale(R, R); m.fillStyle = g; m.fillRect(-1, -1, 2, 2); m.restore(); dirty = true; }
  function stroke(x0, y0, x1, y1, k) { var L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(L / (pad.r * .06))); k = 1 - Math.pow(1 - k, .3); for (var i = 1; i <= n; i++) rub(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, k); }
  function shine() { tc.drawImage(mk, 0, 0, 32, 20); var q = tc.getImageData(0, 0, 32, 20).data, s = 0, c = 0; for (var y = 3; y < 17; y++) for (var x = 0; x < 32; x++) { s += Math.min(1, q[(y * 32 + x) * 4] / 200); c++; } return s / c; }
  function frame(t) {
    raf = 0; if (!seen) return; var dt = Math.min(.05, (t - last) / 1000 || .016); last = t; var busy = false;
    if (script) { script.t = Math.min(1, script.t + dt / script.d); var q = script.path(script.t); pad.tx = q[0]; pad.ty = q[1]; pad.x = q[0]; pad.y = q[1]; if (script.px !== undefined) stroke(script.px, script.py, q[0], q[1], script.k || .3); script.px = q[0]; script.py = q[1]; busy = true; if (script.t >= 1) { var f = script.end; script = null; if (f) f(); } }
    else { var e = 1 - Math.exp(-(done && !down && !pad.mouse ? 5 : 26) * dt), ox = pad.x, oy = pad.y; pad.x += (pad.tx - pad.x) * e; pad.y += (pad.ty - pad.y) * e; if (Math.hypot(pad.tx - pad.x, pad.ty - pad.y) > .3) busy = true; if (down) { stroke(ox, oy, pad.x, pad.y, .30); busy = true; } }
    var want = down || script ? 1 : 0; pad.spin += (want - pad.spin) * Math.min(1, dt * 5); pad.s += pad.spin * dt; if (pad.spin > .01) busy = true;
    if (flood > 0 && flood < 1.6) { flood += dt * 1.15; m.fillStyle = 'rgba(255,255,255,.10)'; var fx = flood / 1.45 * 620 - 60; for (var j = 0; j < 4; j++) m.fillRect(0, 0, Math.max(0, fx - j * 14), 320); dirty = true; busy = true; }
    for (var i = 0; i < 3; i++) { var z = to[i] - col[i]; if (Math.abs(z) > .001) { col[i] += z * Math.min(1, dt * 7); busy = true; } }
    if (dirty) { gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mk); dirty = false; if (++tick_ % 6 === 0 || !busy) { var s = shine(); if (API.onshine) API.onshine(done ? 1 : s); if (!done && s > .72) { done = true; flood = .01; if (API.onshine) API.onshine(1); } } }
    gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.T, pad.s); gl.uniform1f(U.S, 1); gl.uniform1f(U.D, d); gl.uniform3fv(U.C, col); gl.uniform4f(U.P, pad.x * d, pad.y * d, pad.r * d, pad.a); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (busy || down) raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function pass(y0, amp, dur, end) { script = { t: 0, d: dur, end: end, path: function (t) { var e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, sm = W < 861; return [W * (sm ? .12 + .76 * e : .56 + .36 * e), H * y0 + Math.sin(e * Math.PI * 3) * H * amp]; } }; wake(); }
  API.color = function (c) { to = c; if (calm) col = c.slice(); wake(); };
  API.auto = function () { if (done) { API.reset(); } down = false; if (calm) { m.fillStyle = '#fff'; m.fillRect(0, 0, 512, 320); dirty = true; done = true; wake(); return; } var top = H * .10, span = H * .82, rows = Math.max(3, Math.ceil(span / (pad.r * 1.7))); pad.mouse = false; script = { t: 0, d: Math.min(4.2, .75 * rows), k: .7, end: function () { pad.tx = W * (W < 861 ? .82 : .86); pad.ty = H * (W < 861 ? .62 : .42); if (!done) { done = true; flood = .01; if (API.onshine) API.onshine(1); wake(); } }, path: function (t) { var row = t * rows, k = Math.min(rows - 1, Math.floor(row)), f = row - k, x = k % 2 ? 1 - f : f; return [W * (.02 + .96 * x), top + (k + f) * span / rows]; } }; wake(); };
  API.reset = function () { done = false; flood = 0; script = null; m.fillStyle = '#000'; m.fillRect(0, 0, 512, 320); dirty = true; if (API.onshine) API.onshine(0); wake(); };
  API.dark = function () { return to[0] + to[1] + to[2] < .9; };
  API.nudge = function (dx, dy) { script = null; var ox = pad.x, oy = pad.y; pad.x = pad.tx = Math.max(0, Math.min(W, pad.x + dx * pad.r * .7)); pad.y = pad.ty = Math.max(0, Math.min(H, pad.y + dy * pad.r * .7)); stroke(ox, oy, pad.x, pad.y, .34); wake(); };
  function at(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  cv.addEventListener('pointerdown', function (e) { if (!e.isPrimary || e.button) return; var q = at(e); script = null; down = true; pad.x = pad.tx = q[0]; pad.y = pad.ty = q[1]; rub(q[0], q[1], .5); cv.setPointerCapture(e.pointerId); cv.classList.add('on'); wake(); });
  cv.addEventListener('pointermove', function (e) { if (script || (!down && e.pointerType !== 'mouse')) return; var q = at(e); pad.mouse = e.pointerType === 'mouse'; pad.tx = q[0]; pad.ty = q[1]; if (e.pointerType === 'mouse' && !down) stroke(pad.x, pad.y, pad.x, pad.y, 0); wake(); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { cv.addEventListener(n, function () { down = false; cv.classList.remove('on'); wake(); }); });
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) wake(); }).observe(cv); new ResizeObserver(size).observe(cv);
  size(); var sm = W < 861; pad.x = pad.tx = W * (sm ? .12 : .56); pad.y = pad.ty = H * (sm ? .62 : .5);
  var im = new Image(); im.onload = function () { gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); ready = true;
    if (calm) { m.fillStyle = '#fff'; m.fillRect(W < 861 ? 0 : 290, 0, 512, 320); dirty = true; wake(); } else { wake(); setTimeout(function () { if (!down) pass(sm ? .62 : .5, sm ? .05 : .11, 1.9); }, 700); } };
  im.src = window.ENV;
})();
