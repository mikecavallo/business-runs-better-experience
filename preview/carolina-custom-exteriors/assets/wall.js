/* Exterior wall drawn per pixel: boards, trim and letters share one sun. */
window.Wall = function (cv, hero) {
  const gl = cv.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return null;
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}';
  const FS = `precision highp float;
uniform vec2 R;uniform float D,T,F,S;uniform vec3 C;uniform float P;uniform sampler2D O,M;uniform vec4 B[4];uniform float BH[4];uniform float K,G;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
// p in css px, y up. returns height above the sheathing; id identifies the piece
float hgt(vec2 p,out float id){
  if(P<.5){float E=58.*K,k=floor(p.y/E),v=fract(p.y/E);float L=2300.*K,x=p.x+h1(k+3.)*L;float c=floor(x/L);id=k*7.+c;
    float j=x-c*L;return (6.5*(1.-v)+.6)*mix(.55,1.,smoothstep(.4,1.2,j));}
  if(P<1.5){float E=76.*K,k=floor(p.y/E),v=fract(p.y/E),W=58.*K;float x=p.x+h1(k+9.)*W*3.;float c=floor(x/W);
    float a=c*W+h2(vec2(c,k))*W*.42,b=(c+1.)*W+h2(vec2(c+1.,k))*W*.42;if(x<a){c-=1.;b=a;a=c*W+h2(vec2(c,k))*W*.42;}
    id=k*31.+c;float st=h2(vec2(c,k+40.))*5.*K;float g=min(x-a,b-x);
    if(v*E<st)return .8;return mix(1.4,7.5*(1.-v)+.6,smoothstep(.9,1.9,g));}
  float W=112.*K,x=p.x+30.*K,c=floor(x/W),u=x-c*W;id=c;float w=26.*K;float e=min(u,w-u);return .5+9.*smoothstep(-.4,2.2,e);
}
float bx(vec2 p,vec4 b){vec2 q=abs(p-b.xy)-b.zw;return length(max(q,0.))+min(max(q.x,q.y),0.);}
void main(){
  vec2 p=gl_FragCoord.xy/D;vec3 col;
  float up=sqrt(max(0.,1.-S*S));
  vec2 L=normalize(vec2(S*1.25,.5+.5*up));float tn=mix(.46,1.05,up);
  vec3 sun=mix(vec3(1.,.985,.95),vec3(1.,.83,.63),pow(abs(S),1.6));
  float cover=1.,edge=0.;vec2 q=p;
  if(T<8.){
    if(P<.5){float E=58.*K,k=floor(p.y/E),t=clamp((T-k*.065)/.62,0.,1.),e=1.-pow(1.-t,4.),W=R.x+40.;cover=step(p.x,e*W);q.x=p.x+(1.-e)*W;edge=t<1.&&t>0.?exp(-max(0.,p.x-e*W)/9.)*.5:0.;}
    else if(P<1.5){float id;hgt(p,id);float E=76.*K,k=floor(p.y/E),v=fract(p.y/E);float t=clamp((T-k*.075-p.x/R.x*.28-h1(id)*.12)/.34,0.,1.),e=1.-pow(1.-t,3.);cover=step(1.-e,v)*step(.001,t);edge=t<1.&&t>0.?exp(-max(0.,(1.-e-v)*E)/7.)*.45:0.;}
    else{float W=112.*K,k=floor((p.x+30.*K)/W),t=clamp((T-k*.055)/.7,0.,1.),e=1.-pow(1.-t,4.),H=R.y+40.;cover=step(p.y,e*H);q.y=p.y+(1.-e)*H;edge=t<1.&&t>0.?exp(-max(0.,p.y-e*H)/10.)*.5:0.;}
  }
  if(cover>.5){
    float id,i2;float h=hgt(q,id);
    float hx=hgt(q+vec2(.8,0),i2)-hgt(q-vec2(.8,0),i2),hy=hgt(q+vec2(0,.8),i2)-hgt(q-vec2(0,.8),i2);
    float g=P<.5?vn(vec2(q.x/70.,q.y*.75+id*13.))*.45+.27:P<1.5?vn(vec2(q.x*.8+id*7.,q.y/38.)):.42+.16*vn(vec2(q.x*.35+id*3.,q.y/60.));
    vec3 n=normalize(vec3(-clamp(hx,-1.2,1.2)*.5,-clamp(hy,-1.2,1.2)*.5,1.));
    vec3 l=normalize(vec3(L,tn*1.5));float df=clamp(dot(n,l)/l.z,.35,1.5);
    float sh=0.;for(int i=1;i<=24;i++){float s=float(i)*1.05;float hh=hgt(q+L*s,i2);sh=max(sh,clamp((hh-h-s*tn)/2.6,0.,1.));}
    col=C*(1.+(h1(id+P*50.)-.5)*(P>.5&&P<1.5?.13:.035))*(.96+.08*g);
    if(P>1.5){float x=q.x+30.*K,u=x-floor(x/(112.*K))*112.*K;col*=1.+.075*step(u,26.*K);}else{float E=(P<.5?58.:76.)*K;col*=1.045-.10*fract(q.y/E);}
    col*=vec3(.47,.5,.55)*(1.-.12*sh)+sun*.52*df*(1.-sh);
  }else{col=texture2D(O,gl_FragCoord.xy/(R*D)).rgb*(1.-edge);}
  if(F>.5){
    float o=0.;
    for(int i=0;i<14;i++){float s=(float(i)+.5)/14.;
      for(int j=0;j<4;j++){float len=BH[j]/tn;float d=bx(p+L*s*len,B[j]);o=max(o,1.-smoothstep(-.8-s*2.,.8+s*3.,d));}
      vec2 u=(p+L*s*G*(8.5*K+1.)/tn)/R;if(u.y<1.&&u.x<1.)o=max(o,texture2D(M,u).a);}
    col*=mix(vec3(1.),vec3(.5,.54,.62),o*.92);
    vec2 w=p/R;col*=1.+.05*(dot(w-.5,L));
    col+=(h2(gl_FragCoord.xy)-.5)/200.;
  }
  gl_FragColor=vec4(col,1.);
}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o };
  let pr;
  try { pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw Error('link') } catch (e) { console.warn(e.message); return null }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const u = {}; for (const n of ['R', 'D', 'T', 'F', 'S', 'C', 'P', 'O', 'M', 'B', 'BH', 'K', 'G']) u[n] = gl.getUniformLocation(pr, n);
  const tex = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t };
  const snap = [0, 1].map(() => ({ t: tex(), f: gl.createFramebuffer() })), mask = tex(); let cur = 0;
  const st = { c: [1, 1, 1], p: 0, t: 9, s: 0, to: 0, g: 1 }; let W = 0, H = 0, D = 1, t0 = 0, raf = 0, on = true;
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  function measure() {
    W = hero.clientWidth; H = hero.clientHeight; D = Math.min(devicePixelRatio || 1, W * H > 1.6e6 ? 1.25 : 2);
    cv.width = Math.round(W * D); cv.height = Math.round(H * D); gl.viewport(0, 0, cv.width, cv.height);
    for (const s of snap) { gl.bindTexture(gl.TEXTURE_2D, s.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cv.width, cv.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, s.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, s.t, 0) }
    const o = hero.getBoundingClientRect(), m = document.createElement('canvas'); m.width = cv.width; m.height = cv.height;
    const x = m.getContext('2d'); x.scale(D, D);
    for (const w of hero.querySelectorAll('[data-raised] span')) { const c = getComputedStyle(w); x.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; if ('letterSpacing' in x) x.letterSpacing = c.letterSpacing; const i = w.querySelector('i').getBoundingClientRect(), r = w.getBoundingClientRect(); x.fillText(w.textContent, r.left - o.left, i.bottom - o.top) }
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.bindTexture(gl.TEXTURE_2D, mask); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    const b = [], bh = []; for (const e of [...hero.querySelectorAll('[data-trim]')].filter(e => e.offsetWidth).slice(0, 4)) { const r = e.getBoundingClientRect(); const full = r.width >= W - 1 ? 400 : 0; b.push(r.left - o.left + r.width / 2, H - (r.top - o.top + r.height / 2), r.width / 2 + full, r.height / 2); bh.push(+e.dataset.trim) }
    while (bh.length < 4) { b.push(-999, -999, 1, 1); bh.push(1) }
    gl.uniform4fv(u.B, b); gl.uniform1fv(u.BH, bh); gl.uniform2f(u.R, W, H); gl.uniform1f(u.D, D); gl.uniform1f(u.K, W < 700 ? .62 : 1); gl.uniform1i(u.O, 0); gl.uniform1i(u.M, 1); st.t = 9; draw();
  }
  function pass(f, final) {
    // never sample the texture being drawn into
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, mask); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, snap[cur].t);
    gl.uniform1f(u.F, final); gl.uniform1f(u.G, st.g); gl.uniform1f(u.T, st.t); gl.uniform1f(u.S, st.s); gl.uniform1f(u.P, st.p); gl.uniform3fv(u.C, st.c); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const draw = () => pass(null, 1);
  function tick(n) {
    raf = 0; if (!on || !W) return; let more = false;
    if (st.t < 8) { st.t = Math.max(0, (n - t0) / 1000); const k = W < 700 ? .62 : 1, end = st.p == 2 ? W / (112 * k) * .055 + .8 : st.p == 1 ? H / (76 * k) * .075 + .8 : H / (58 * k) * .065 + .7; if (st.t > end) st.t = 9; else more = true }
    if (Math.abs(st.to - st.s) > .002) { st.s += (st.to - st.s) * (st.ease || .16); more = true } else st.s = st.to;
    draw(); if (more) go();
  }
  const go = () => { if (!raf) raf = requestAnimationFrame(tick) };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
  new IntersectionObserver(e => { on = e[0].isIntersecting; if (on) go() }).observe(hero);
  let rz; new ResizeObserver(() => { if (!W) return measure(); clearTimeout(rz); rz = setTimeout(measure, 120) }).observe(hero);
  cv.addEventListener('webglcontextlost', () => { on = false; cv.hidden = true });
  return {
    set(color, p, quick, letters) { if (!quick && !still.matches && W) { const o = 1 - cur; pass(snap[o].f, 0); cur = o; st.t = 0; t0 = performance.now() } else st.t = 9; st.c = rgb(color); st.g = letters; st.p = p; go() },
    sun(v, ease) { st.to = v; st.ease = ease; if (still.matches) st.s = v; go() }, from(v) { st.s = v }
  };
};
