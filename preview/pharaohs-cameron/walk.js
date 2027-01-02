(() => {
const stage = document.getElementById('stage'), walk = document.getElementById('top'), pin = walk.firstElementChild, cv = document.getElementById('view');
const ctx = cv.getContext('2d'), plates = [...document.querySelectorAll('.plate')], go = document.getElementById('go');
if (!ctx) return;
const GROUND = [33, 17, 13], calm = matchMedia('(prefers-reduced-motion:reduce)');
// Outlines traced on the 1280x720 pictures.
const STOPS = [
 {src:'tabbouleh', c:[706,352], f:[704,346], zoomM:1.16,
  line:[[588,462],[588,420],[590,388],[595,352],[600,318],[607,290],[618,262],[640,243],[658,230],[676,219],[700,216],[716,220],[723,240],[738,274],[756,312],[776,348],[798,390],[822,418],[828,440],[836,464],[822,471],[790,464],[760,458],[742,430],[722,402],[704,362],[690,336],[681,318],[676,340],[666,345],[663,390],[664,440],[661,456],[640,460],[616,466],[600,465]]},
 {src:'shank', c:[690,500], f:[690,420], zoomM:1.1,
  line:[[526,636],[532,606],[544,562],[556,506],[570,436],[581,376],[583,330],[579,302],[577,290],[590,290],[616,305],[640,320],[664,350],[690,378],[718,412],[752,456],[784,506],[812,542],[846,574],[868,598],[868,612],[846,628],[806,640],[776,646],[752,642],[742,606],[730,570],[706,508],[690,470],[660,426],[640,396],[622,366],[612,344],[624,380],[632,440],[641,500],[640,560],[638,656],[600,656],[560,648]]},
 {src:'burger', gap:1, c:[612,50], f:[606,250], zoomM:1.05,
  line:[[526,6],[527,28],[542,44],[561,63],[572,73],[581,81],[589,62],[604,80],[612,94],[608,106],[613,113],[622,98],[638,84],[652,73],[668,75],[684,70],[694,58],[702,40],[690,30],[660,18],[620,8],[580,2],[548,2]]}
];
const legs = STOPS.length-1, N = 144, lerp = (a,b,t) => a+(b-a)*t, clamp = (v,a=0,b=1) => v<a?a:v>b?b:v, ease = t => t*t*(3-2*t);
function resample(pts) { // N evenly spaced points, clockwise
 const P = pts.concat([pts[0]]), L = [0];
 for (let i=1;i<P.length;i++) L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
 const out = [], total = L[L.length-1]; let k = 0;
 for (let i=0;i<N;i++) { const d = total*i/N; while (L[k+1]<d) k++; const t = (d-L[k])/(L[k+1]-L[k]); out.push([lerp(P[k][0],P[k+1][0],t),lerp(P[k][1],P[k+1][1],t)]); }
 return out;
}
const round = p => p.flatMap((b,i) => { // smooth curve through every traced point
 const n = p.length, a = p[(i+n-1)%n], c = p[(i+1)%n], d = p[(i+2)%n], out = [];
 for (let u=0;u<1;u+=.125) { const f = k => .5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u); out.push([f(0),f(1)]); }
 return out; });
const area = p => p.reduce((s,a,i) => { const b = p[(i+1)%p.length]; return s+a[0]*b[1]-b[0]*a[1]; },0);
let W = 0, H = 0, dpr = 1, views = [], t = 0, drawn = -1, end = false, traced = 0, loaded = 0, busy = 0;

function layout() {
 W = stage.clientWidth; H = stage.clientHeight; dpr = Math.min(devicePixelRatio||1, W<820?2:1.5);
 cv.width = Math.round(W*dpr); cv.height = Math.round(H*dpr);
 const tall = W<=820;
 views = STOPS.map(s => {
  if (!s.img) return null;
  const bx = tall?0:W*.27, bw = W-bx, bh = tall?H*(H<720?.58:.6):H, iw = s.img.naturalWidth, ih = s.img.naturalHeight;
  const by = s.gap?(tall?16:92):0, k = Math.max(bw/iw, (bh-by)/ih)*(tall?s.zoomM:1);
  const mid = bx+bw/2;
  const ox = clamp(mid-s.f[0]*k, bx+bw-iw*k, bx), oy = s.gap?by:clamp(bh*(tall?.54:.5)-s.f[1]*k, bh-ih*k, 0);
  const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
  const g = c.getContext('2d'); g.scale(dpr,dpr); g.imageSmoothingQuality = 'high';
  const ground = a => `rgba(${GROUND},${a})`;
  g.fillStyle = ground(1); g.fillRect(0,0,W,H);
  g.save(); g.beginPath(); g.rect(bx,by,bw,bh-by); g.clip(); g.drawImage(s.img,ox,oy,iw*k,ih*k);
  const X = ox+s.c[0]*k, Y = oy+s.c[1]*k, R = Math.max(bw,bh);
  let q = g.createRadialGradient(X,Y,R*.2,X,Y,R*.82); q.addColorStop(0,ground(0)); q.addColorStop(.5,ground(.3)); q.addColorStop(1,ground(.82));
  g.fillStyle = q; g.fillRect(bx,0,bw,bh);
  if (tall) { q = g.createLinearGradient(0,bh*.7,0,bh); q.addColorStop(0,ground(0)); q.addColorStop(.6,ground(.66)); q.addColorStop(1,ground(1)); g.fillStyle = q; g.fillRect(0,0,W,bh+1); }
  else { q = g.createLinearGradient(bx,0,bx+bw*.36,0); q.addColorStop(.14,ground(1)); q.addColorStop(.42,ground(.72)); q.addColorStop(1,ground(0)); g.fillStyle = q; g.fillRect(bx-1,0,bw,bh); }
  if (by&&!tall) { q = g.createLinearGradient(0,by,0,by+22); q.addColorStop(0,ground(1)); q.addColorStop(1,ground(0)); g.fillStyle = q; g.fillRect(bx,by,bw,22); }
  g.restore(); if (!tall) { g.fillStyle = ground(1); g.fillRect(0,0,bx+bw*.05,H); } else { g.fillStyle = ground(1); g.fillRect(0,bh-3,W,H); }
  let soft = c; // out-of-focus copy: halve four times, then build back up
  for (const d of [2,4,8,16,8,4]) { const n = document.createElement('canvas'); n.width = Math.max(1,c.width/d|0); n.height = Math.max(1,c.height/d|0); const h = n.getContext('2d'); h.imageSmoothingQuality = 'high'; h.drawImage(soft,0,0,n.width,n.height); soft = n; }
  let pts = resample(round(s.line)).map(p => [ox+p[0]*k, oy+p[1]*k]); if (area(pts)<0) pts = pts.reverse();
  return {pic:c, soft, pts, c:doorOf(pts), at:[X,Y]};
 });
 drawn = -1;
}
// A door is the traced outline plus the straight pyramid it grows into.
function doorOf(pts) {
 const xs = pts.map(p=>p[0]), ys = pts.map(p=>p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
 const A = [(x0+x1)/2,y0], B = [x1,y1], C = [x0,y1], cx = (x0+x1)/2, cy = y0+(y1-y0)*.64;
 const tri = [A,B,C], per = resample(tri);
 // match each outline point to the pyramid point in the same direction round the centre
 const order = p => { let best = 0, d = 1e9; per.forEach((q,i) => { const e = Math.hypot(q[0]-p[0],q[1]-p[1]); if (e<d) { d = e; best = i; } }); return best; };
 const shift = order(pts[0]);
 return {x:cx, y:cy, per:pts.map((_,i) => per[(i+shift)%N]), r:Math.min(x1-x0,(y1-y0))};
}
const path = (p) => { ctx.beginPath(); p.forEach((q,i) => i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])); ctx.closePath(); };
const put = (c,z,cx,cy,X,Y) => ctx.drawImage(c, X-cx*z, Y-cy*z, W*z, H*z);

function goldLine(p, a, wide, upto) {
 ctx.save(); ctx.globalAlpha = a; ctx.lineJoin = ctx.lineCap = 'round';
 const line = () => { if (upto>=1) { path(p); return; } ctx.beginPath(); const m = upto*N; for (let i=0;i<=m;i++) { const q = p[i%N]; i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]); } };
 line(); ctx.strokeStyle = 'rgba(60,24,4,.55)'; ctx.lineWidth = wide*2.6; ctx.stroke();
 line(); ctx.shadowColor = 'rgba(255,196,64,.95)'; ctx.shadowBlur = 16*dpr; ctx.strokeStyle = '#ffd257'; ctx.lineWidth = wide; ctx.stroke();
 ctx.restore();
}
function passage(a, b, p) {
 const A = views[a], B = views[b], e = ease(p), D = A.c;
 const X = lerp(D.x, W/2, ease(clamp(p*1.25))), Y = lerp(D.y, H*(W>820?.56:.63), ease(clamp(p*1.25)));
 const near = Math.max(1+1.25*e*e, Y/D.y, X/D.x, (W-X)/(W-D.x), W>820?(H-Y)/(H-D.y):1); // always covers the screen
 ctx.fillStyle = `rgb(${GROUND})`; ctx.fillRect(0,0,W,H);
 // near plate: goes soft as it passes the eye
 put(A.pic, near, D.x, D.y, X, Y);
 const blur = clamp((p-.22)/.4); if (blur) { ctx.globalAlpha = blur; put(A.soft, near, D.x, D.y, X, Y); ctx.globalAlpha = 1; }
 const grow = Math.pow(Math.max(W,H)*3.4/D.r, Math.pow(clamp((p-.06)/.94),1.25)), m = ease(clamp(p/.3));
 const tallest = W>820?1:lerp(1,1.62,ease(clamp((p-.08)/.3)));
 const shape = s => D.per.map((q,i) => [X+(lerp(A.pts[i][0],q[0],m)-D.x)*s, Y+(lerp(A.pts[i][1],q[1],m)-D.y)*s*tallest]);
 const open = ease(clamp(p/.1)), O = shape(grow*open), depth = lerp(.17,1,Math.pow(clamp(p*1.06),2.1)), F = shape(grow*open*depth);
 // far plate, small at the end of the passage, coming up to full size
 const tx = lerp(X,B.at[0],e); let ty = lerp(Y,B.at[1],e);
 let x0=W,x1=0,y0=H,y1=0; F.forEach(q => { x0=Math.min(x0,q[0]); x1=Math.max(x1,q[0]); y0=Math.min(y0,q[1]); y1=Math.max(y1,q[1]); });
 x0=Math.max(0,x0); x1=Math.min(W,x1); y0=Math.max(0,y0); y1=Math.min(H,y1);
 if (W<=820) ty += (y1-Y)*.45*(1-e);
 const fz = Math.max(lerp(.34,1,e), (x1-tx)/(W-B.at[0]), (y1-ty)/(H-B.at[1]), (ty-y0)/B.at[1]);
 ctx.save(); path(O); ctx.clip();
 ctx.fillStyle = '#140805'; ctx.fillRect(0,0,W,H);
 // walls of sandstone, lit from the far end
 for (let i=0;i<N;i+=2) {
  const j = (i+2)%N, nx = O[j][1]-O[i][1], ny = O[i][0]-O[j][0], l = Math.hypot(nx,ny)||1, lit = clamp(.45-.38*nx/l-.3*ny/l);
  const g = ctx.createLinearGradient((O[i][0]+O[j][0])/2,(O[i][1]+O[j][1])/2,(F[i][0]+F[j][0])/2,(F[i][1]+F[j][1])/2), tone = (a,k) => `rgb(${a*(150+lit*105)*k|0},${a*(104+lit*96)*k|0},${a*(62+lit*78)*k|0})`;
  g.addColorStop(0,tone(.2,1)); g.addColorStop(.45,tone(.42,1)); g.addColorStop(.85,tone(.86,1)); g.addColorStop(1,tone(1,1));
  ctx.fillStyle = ctx.strokeStyle = g; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(...O[i]); ctx.lineTo(...O[j]); ctx.lineTo(...F[j]); ctx.lineTo(...F[i]); ctx.closePath(); ctx.fill(); ctx.stroke();
 }
 // courses of stone in true perspective, sliding past as you walk; joints staggered like masonry
 const M = 9, far = 1/depth-1, ring = k => 1/(1+far*Math.max(0,k)/M), slide = (p*7)%1, whole = Math.floor(p*7);
 const at = (i,s) => [X+(O[i][0]-X)*s, Y+(O[i][1]-Y)*s];
 for (let k=0;k<=M;k++) {
  const a = ring(k-slide), b = ring(Math.min(M,k+1-slide)), dim = .62*(1-k/(M+3)); if (k-slide>M) break;
  ctx.strokeStyle = `rgba(20,8,3,${dim})`; ctx.lineWidth = Math.max(.6,3.2*a*Math.min(1.6,Math.sqrt(grow)/3.4));
  path(O.map((_,i) => at(i,a))); ctx.stroke();
  ctx.beginPath(); for (let i=((k+whole)%2)*8;i<N;i+=16) { ctx.moveTo(...at(i,a)); ctx.lineTo(...at(i,b)); } ctx.stroke();
 }
 // light from the next table spilling on to the stone
 ctx.save(); ctx.globalCompositeOperation = 'lighter'; path(F); ctx.shadowColor = 'rgba(255,190,110,.8)'; ctx.shadowBlur = 46*dpr; ctx.fillStyle = '#000'; ctx.fill(); ctx.restore();
 path(F); ctx.clip(); put(B.pic, fz, B.at[0], B.at[1], tx, ty);
 ctx.fillStyle = `rgba(${GROUND},${.5*(1-ease(clamp(p/.75)))})`; ctx.fillRect(0,0,W,H);
 ctx.restore();
 if (p<.9) goldLine(F, .75*open*(1-p), 1.4, 1);
 if (p>.9) goldLine(B.pts.map(q => [tx+(q[0]-B.at[0])*fz, ty+(q[1]-B.at[1])*fz]), (p-.9)*10, W<820?2.6:3.4, 1);
 goldLine(open<1?shape(1):O, clamp((.96-p)*6), 3+1.5*p, 1);
}
function draw() {
 ctx.setTransform(dpr,0,0,dpr,0,0); ctx.globalAlpha = 1;
 const i = Math.min(STOPS.length-1, Math.floor(t)), p = t-i;
 if (!views[i]) return;
 if (p<.001 || !views[i+1]) { ctx.drawImage(views[i].pic,0,0,W,H); goldLine(views[i].pts, 1, W<820?2.6:3.4, i||calm.matches?1:traced); }
 else if (calm.matches) { ctx.drawImage(views[i].pic,0,0,W,H); ctx.globalAlpha = p; ctx.drawImage(views[i+1].pic,0,0,W,H); ctx.globalAlpha = 1; }
 else passage(i, i+1, p);
 plates.forEach((el,k) => { const o = clamp(1-Math.abs(t-k)*(k<t?5:3.2)); el.style.opacity = o; el.classList.toggle('on', o>.01); });
 const last = t>legs-.95; if (last!==end) { end = last; go.textContent = last?'See the whole menu':'Go through the pyramid'; }
}
// each leg of the scroll rests a little at both ends
const rest = .14;
function wanted() {
 const span = walk.offsetHeight-pin.offsetHeight, s = clamp(-walk.getBoundingClientRect().top/span)*legs, i = Math.min(legs-1,Math.floor(s));
 return i+clamp((s-i-rest)/(1-2*rest));
}
const topOf = k => walk.offsetTop+(walk.offsetHeight-pin.offsetHeight)*k/legs;
let last = 0;
function tick(now) {
 const dt = Math.min(60, now-last||16); last = now;
 let w = wanted(); if (calm.matches) w = Math.round(w);
 const d = w-t; t = Math.abs(d)<.0008?w:t+d*(1-Math.exp(-dt/(calm.matches?60:110)));
 if (traced<1 && views[0]) traced = Math.min(1, traced+dt/1300);
 const key = t*1e4+traced; if (key!==drawn) { drawn = key; draw(); }
 busy = (t!==w||traced<1)?requestAnimationFrame(tick):0;
}
const wake = () => { if (!busy) { last = performance.now(); busy = requestAnimationFrame(tick); } };
function travel(k) {
 if (k>legs) { document.getElementById('menu').scrollIntoView({behavior:calm.matches?'auto':'smooth'}); return; }
 const a = scrollY, b = topOf(k), t0 = performance.now(), ms = calm.matches?1:1900; let stop = false;
 const quit = () => stop = true; addEventListener('wheel',quit,{once:true,passive:true}); addEventListener('touchstart',quit,{once:true,passive:true});
 (function run(now) { if (stop) return; const u = clamp((now-t0)/ms); scrollTo(0, lerp(a,b,u<.5?2*u*u:1-2*(1-u)*(1-u))); if (u<1) requestAnimationFrame(run); })(t0);
}
const next = () => travel(end?legs+1:Math.round(t)+1);
go.addEventListener('click', next);
// pull the pyramid open with a mouse; touch keeps its normal scrolling
let pull = null;
cv.addEventListener('pointerdown', e => { if (e.pointerType==='mouse' && e.button===0) { pull = {x:e.clientX,y:e.clientY,s:scrollY,far:0}; cv.setPointerCapture(e.pointerId); } });
cv.addEventListener('pointermove', e => { if (!pull) return; const d = Math.hypot(e.clientX-pull.x,e.clientY-pull.y); pull.far = Math.max(pull.far,d); if (pull.far>6) scrollTo(0, pull.s+d*1.9); });
cv.addEventListener('pointerup', () => { if (!pull) return; const far = pull.far; pull = null; if (far<=6) next(); else travel(Math.min(legs, t%1>.25?Math.ceil(t):Math.floor(t))); });
cv.addEventListener('pointercancel', () => pull = null);
cv.addEventListener('click', e => { if (e.pointerType && e.pointerType!=='mouse') next(); });
addEventListener('scroll', wake, {passive:true});
let rs; new ResizeObserver(() => { clearTimeout(rs); rs = setTimeout(() => { if (loaded) { layout(); wake(); } }, 60); }).observe(stage);
STOPS.forEach((s,i) => { const im = new Image(); im.onload = () => { s.img = im; loaded++; layout(); if (i===0) stage.classList.add('live'); wake(); }; im.src = `assets/${s.src}.webp`; });
})();
