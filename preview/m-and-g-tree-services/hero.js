/* Draws the rigging over the picture and turns a hand (or the button) into rope. */
(function(){
"use strict";
var D=window.SCENE,$=function(i){return document.getElementById(i)},hero=$("hero"),box=$("scene"),cv=$("rig"),g=cv.getContext&&cv.getContext("2d"),grip=$("grip"),ctl=$("ctl"),tip=$("tip"),btn=$("ease"),say=$("say"),still=$("still"),warm=$("warm");
if(!g||!D||!window.Rig)return;
var calm=matchMedia("(prefers-reduced-motion: reduce)").matches,small=matchMedia("(max-width:760px)").matches,sfx=small?"-s":"",K=small?.66:1;
var N=D.limbs.length,rigs=D.limbs.map(function(l){return new window.Rig(l)}),sheet=new Image(),lay=[],W,H,s,ox,oy,dpr,tall,ready=false;
var k=0,phase="tied",pt=0,hold=false,auto=false,key=0,want=0,grabY=0,grabOut=0,hands=0,shift=0,leaves=[],dust=[],shake=0,lastT=0,raf=0,last=0,gripZ=.8,lit=0,lag=rigs.map(function(){return[0,0,0,0].map(function(){return{a:0,v:0}})}),gone=0;
/* --- layout: metres to pixels --- */
function put(im,b){im.style.left=ox+b[0]*s+"px";im.style.top=oy-b[3]*s+"px";im.style.width=(b[1]-b[0])*s+"px";im.style.height=(b[3]-b[2])*s+"px"}
function fit(){W=hero.clientWidth;H=hero.clientHeight;tall=W<=760||W<H*.95;
  /* phone: the whole house and the whole landing in frame, the panel as a bar under the lawn */
  if(W<=760){s=Math.min(W/13.55,(H-78)/12.6);ox=W-13.1*s;oy=H-78-.85*s}
  else if(tall){s=W/15.2;ox=.95*s;oy=H-2.35*s}
  else{s=Math.max(W/25.5,Math.min(H/14.6,W/20));oy=H-1.65*s;ox=W-15*s}
  hero.classList.toggle("tall",tall);
  dpr=Math.min(window.devicePixelRatio||1,2);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  still.style.objectFit="fill";put(still,small?D.tall:D.full);lay.forEach(function(l,i){put(l,i?D.b1:D.b0)});draw()}
function X(x){return ox+x*s}function Y(z){return oy-z*s}
function gripX(){return W<=760?12.02:13.2}
/* --- small helpers --- */
function piece(n,px,pz,a,sc){var p=D.pieces[n],r=p.r,b=p.box;g.save();g.translate(X(px),Y(pz));if(a)g.rotate(-a);sc=sc||1;return[p,r,b,sc]}
function limbPart(R,q,extra){var p=D.pieces[q.n],r=p.r,b=p.box,c=R.home,v=R.at([q.pivot[0]-c[0],q.pivot[1]-c[1]]),a=R.a+(extra||0);
  g.save();g.translate(X(v[0]+bow(v[1],R)),Y(v[1]));g.rotate(-a);g.drawImage(sheet,r[0]*K,r[1]*K,r[2]*K,r[3]*K,(b[0]-q.pivot[0])*s,(q.pivot[1]-b[3])*s,(b[1]-b[0])*s,(b[3]-b[2])*s);g.restore()}
var REST=-.0052;function lean(){var R=rigs[Math.min(k,N-1)];return phase==="end"?-REST*0+endBend:R.bend-REST+base}
var base=0,endBend=0;
function bow(z,R){return R.cut?0:lean()*z}
function rope(pts,w,c1,c2,off){g.lineCap="round";g.lineJoin="round";g.beginPath();pts.forEach(function(p,i){if(!i)g.moveTo(X(p[0]),Y(p[1]));else if(p.length>2)g.quadraticCurveTo(X(p[2]),Y(p[3]),X(p[0]),Y(p[1]));else g.lineTo(X(p[0]),Y(p[1]))});
  g.setLineDash([]);g.strokeStyle="rgba(40,22,8,.75)";g.lineWidth=w+1.8;g.stroke();g.strokeStyle=c1;g.lineWidth=w;g.stroke();g.setLineDash([w*1.1,w*2.3]);g.lineDashOffset=off;g.strokeStyle=c2;g.lineWidth=w*.92;g.lineCap="butt";g.stroke();g.setLineDash([])}
function shade(R){var all=R.soft.concat([R.pts[2].slice(0,2).concat(.5),R.pts[0].slice(0,2).concat(.35)]);g.save();g.beginPath();g.rect(X(6.75),0,W,H);g.clip();
  all.forEach(function(q){var p=R.at(q),z=Math.max(0,p[1]-q[2]*.5),x=p[0]+shift-.5*z,y=3.9-3.9*30/(30+z)-.12,r=q[2]*1.35*s*(1+z*.05),al=.5*Math.max(0,1-z/8);if(al<=0)return;g.save();g.translate(X(x),Y(y));g.scale(1,.2);var f=g.createRadialGradient(0,0,r*.15,0,0,r);f.addColorStop(0,"rgba(12,30,10,"+al+")");f.addColorStop(1,"rgba(12,30,10,0)");g.fillStyle=f;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()});g.restore()}
/* --- the picture --- */
function draw(){if(!ready)return;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
  var t=D.pieces.tree,b=t.box,r=t.r,l=lean(),R=rigs[k],i;
  if(R&&R.cut)shade(R);
  g.save();g.transform(1,0,-l,1,l*oy,0);g.drawImage(sheet,r[0]*K,r[1]*K,r[2]*K,r[3]*K,X(b[0]),Y(b[3]),(b[1]-b[0])*s,(b[3]-b[2])*s);g.restore();
  for(i=N-1;i>=k;i--){var Q=rigs[i],L=D.limbs[i];g.save();if(Q.cut)g.translate(shift*s,0);
    L.parts.forEach(function(q,j){if(j&&q.front<0)limbPart(Q,q,lag[i][j-1].a)});limbPart(Q,L.parts[0]);if(i===k)knot(Q);L.parts.forEach(function(q,j){if(j&&q.front>0)limbPart(Q,q,lag[i][j-1].a)});g.restore()}
  if(R)kerf(R);
  /* sling, block and the two sides of the rope */
  var B=[window.Rig.BLOCK[0]+l*window.Rig.BLOCK[1],window.Rig.BLOCK[1]],gx=gripX(),gz=gripZ,w=Math.max(2.6,s*.052),off=R?-(R.L-R.L0)*s:0;
  g.strokeStyle="#e2681a";g.lineWidth=Math.max(3,s*.07);g.lineCap="round";g.beginPath();g.moveTo(X(B[0]+.14),Y(B[1]+.62));g.lineTo(X(B[0]),Y(B[1]+.34));g.lineTo(X(B[0]-.12),Y(B[1]+.66));g.stroke();
  var vib=Math.sin(last*.06)*shake*.05;
  if(R&&phase!=="haul"&&gone<1){var T=R.at(R.tie0),tx=T[0]+bow(T[1],R),tz=T[1],d=Math.hypot(B[0]-tx,B[1]-tz),sl=phase==="tied"?.3*(1-pull()):Math.max(0,Math.min(1.4,Math.sqrt(Math.max(0,R.L-d)*1.4)));
    rope([[B[0]-.17,B[1]-.02],[tx,tz,(B[0]-.17+tx)/2+vib,(B[1]+tz)/2-sl]],w,"#f6ead0","#d9661c",off)}
  else if(R)rope([[B[0]-.17,B[1]-.02],[B[0]-.19,B[1]-1.1]],w,"#f6ead0","#d9661c",0);
  rope([[B[0]+.17,B[1]-.02],[gx,gz+.2,(B[0]+gx)/2+vib*.6,(B[1]+gz)/2-(hold||phase==="tied"&&pull()>0?0:.35)]],w,"#f6ead0","#d9661c",-off);
  if(R&&R.cut&&(phase==="live"||phase==="haul")){var u=R.at(R.tag0);rope([[u[0]+shift,u[1]],[19,1.3,(u[0]+19)/2,Math.min(u[1],1.3)+.1]],Math.max(1.8,s*.03),"#fff","#3f6f9a",0)}
  block(B,-Math.max(-.35,Math.min(.35,(R&&R.T||0)*.014)));
  var gr=D.pieces.grip,e=gr.r,gw=Math.max(58,s*1.2);if(!hold&&!auto&&phase==='tied'){g.beginPath();g.arc(X(gx),Y(gz),gw*.72,0,7);g.fillStyle='rgba(255,255,255,.2)';g.fill();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2;g.stroke()}g.drawImage(sheet,e[0]*K,e[1]*K,e[2]*K,e[3]*K,X(gx)-gw/2,Y(gz)-gw*.222,gw,gw*.444);
  leaves.forEach(function(p){g.save();g.translate(X(p.x),Y(p.z));g.rotate(p.r);g.globalAlpha=Math.min(1,p.t*2);g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,Math.max(2.4,.085*s),Math.max(1.1,.038*s*Math.abs(Math.cos(p.r*1.7))),0,0,7);g.fill();g.restore()});
  dust.forEach(function(p){g.globalAlpha=Math.min(.9,p.t*2);g.fillStyle=p.c;g.beginPath();g.arc(X(p.x),Y(p.z),Math.max(1,p.q*s),0,7);g.fill()});g.globalAlpha=1}
function block(B,a){var r=Math.max(8,.235*s),f;g.save();g.translate(X(B[0]),Y(B[1]));g.rotate(a);
  f=g.createLinearGradient(-r,-r,r,r);f.addColorStop(0,"#f2f4f5");f.addColorStop(.5,"#aab3b9");f.addColorStop(1,"#6f7a82");
  g.beginPath();g.arc(0,0,r,-.35,Math.PI+.35);g.quadraticCurveTo(-r*.5,-r*1.1,-r*.34,-r*1.75);g.lineTo(r*.34,-r*1.75);g.quadraticCurveTo(r*.5,-r*1.1,r*Math.cos(.35),-r*Math.sin(.35));g.closePath();g.fillStyle=f;g.strokeStyle="rgba(25,30,34,.85)";g.lineWidth=Math.max(1.2,.02*s);g.fill();g.stroke();
  g.beginPath();g.arc(0,0,r*.6,0,7);g.fillStyle="#d95d12";g.fill();g.stroke();g.beginPath();g.arc(0,0,r*.24,0,7);g.fillStyle="#eef1f2";g.fill();g.stroke();g.beginPath();g.arc(0,-r*1.4,r*.17,0,7);g.fillStyle="#3b4247";g.fill();g.restore()}
function pull(){return phase==="tied"?pt:1}
function knot(R){var T=R.at(R.tie0),l=bow(T[1],R),w=Math.max(2.4,s*.05);g.save();g.translate(X(T[0]+l),Y(T[1]));g.rotate(-R.a);for(var i=-1;i<2;i++){g.beginPath();g.moveTo(i*w*1.25-w*.4,-.17*s);g.lineTo(i*w*1.25+w*.4,.17*s);g.strokeStyle="rgba(40,22,8,.8)";g.lineWidth=w+1.6;g.lineCap="round";g.stroke();g.strokeStyle=i?"#f6ead0":"#e2681a";g.lineWidth=w;g.stroke()}g.restore()}
function kerf(R){if(phase!=="cutting")return;var p=D.limbs[k].line[0],r=.24,x=p[0]+.03+bow(p[1],R);g.beginPath();g.moveTo(X(x),Y(p[1]+r));g.lineTo(X(x+.015),Y(p[1]+r-2*r*Math.min(1,pt)));g.strokeStyle="#f3d9a4";g.lineWidth=Math.max(2.4,.06*s);g.lineCap="butt";g.stroke();g.strokeStyle="#2a1a0e";g.lineWidth=Math.max(1,.022*s);g.stroke()}
/* --- bits in the air --- */
var GREEN=["#4f7f28","#77a33c","#a3bf5a","#3c6420"];
function shed(n,R,v){for(var i=0;i<n;i++){var q=R.soft[Math.random()*R.soft.length|0],p=R.at(q);leaves.push({x:p[0]+shift+(Math.random()-.5)*q[2]*2.4,z:p[1]+(Math.random()-.6)*q[2]*1.6,vx:(Math.random()-.4)*v,vz:Math.random()*v*.7,r:Math.random()*6,w:(Math.random()-.5)*7,t:3.2,c:GREEN[Math.random()*4|0]})}if(leaves.length>140)leaves.splice(0,leaves.length-140)}
function chips(p,n){for(var i=0;i<n;i++)dust.push({x:p[0],z:p[1],vx:(Math.random()-.35)*1.7,vz:Math.random()*.7-.2,q:.014+Math.random()*.022,t:1.5,c:Math.random()<.5?"#f1d6a0":"#dcb273"})}
function air(h){leaves=leaves.filter(function(p){p.t-=h;p.vx+=(Math.sin(last*.003+p.r)*.9-p.vx)*h*1.6;p.vz+=(-1.25-p.vz)*h*2.2;p.x+=p.vx*h;p.z+=p.vz*h;p.r+=p.w*h;if(p.z<-.4)p.z=-.4,p.vx=0,p.w=0,p.vz=0;return p.t>0});dust=dust.filter(function(p){p.t-=h;p.vz-=5*h;p.vx*=1-h;p.x+=p.vx*h;p.z+=p.vz*h;return p.t>0&&p.z>-.3})}
/* --- one moment of time --- */
function tick(h){var R=rigs[k],on=hold||auto||key>0;if(key>0)key-=h;
  if(!R){gripZ+=(1.08-gripZ)*Math.min(1,h*8);shake*=Math.exp(-h*3.2);air(h);return}
  if(phase==="tied"){pt=Math.max(0,Math.min(1,pt+(on?h/.55:-h/.4)));R.took=pt;R.step(h,0,on);if(pt>=1){phase="cutting";pt=0;tell("Rope is tight. Making the cut.")}}
  else if(phase==="cutting"){if(on)pt+=h/1.05;R.step(h,0,on);if(on&&pt<1&&Math.random()<h*70){var p=D.limbs[k].line[0];chips([p[0]+.03,p[1]+.2-.4*pt],2)}if(pt>=1){R.makeCut();phase="live";pt=0;want=0;grabOut=0;grabY=handY;shake=1;shed(34,R,2.2);chips(D.limbs[k].line[0],18);tell(auto?"Cut. Easing it down.":"Cut. Now let the handle rise.")}}
  else if(phase==="live"){var t0=R.T;if(auto||key>0)want=Math.max(want,R.L-R.L0)+h*(auto?.95:1.5);R.step(h*.9,want,on);
    if(R.T-lastT>2.5)shed(2,R,1.4);if(R.T>17)shake=Math.min(1,shake+h*3);lastT=R.T;if(lit===k&&R.left()>6.1){lit=k+1;light()}
    if(R.hit&&!R.said){R.said=1;shed(Math.round(20+R.hit*12),R,1.2+R.hit*.5);shake=.6}
    if(R.down){phase="haul";pt=0;gone=1;tell(k<N-1?"Down. "+(N-1-k)+(N-1-k>1?" limbs":" limb")+" to go.":"All down. The roof is in full sun.")}}
  else if(phase==="haul"){pt+=h;if(pt>.55){var v=Math.min(4.2,(pt-.55)*3.2);shift+=v*h;if(Math.random()<h*16)shed(1,R,.9)}R.bend+=(0-R.bend)*h*3;
    if(R.left()+shift>(W-ox)/s+.6){base=lean();k++;shift=0;gone=0;hold=false;grip.classList.remove("on");lastT=0;if(k<N){rigs[k].bend=REST;phase="tied";pt=0;auto=false;ui()}else{phase="end";endBend=base;auto=false;ui()}}}
  /* where the handle is: rope out on this side is rope in on the other */
  var n=rigs[k],g0=.8,z=g0;if(n){if(phase==="tied")z=g0+.28*(1-pull());else if(phase==="haul")z=g0+(n.L-n.L0)*Math.max(0,1-pt/1.3);else z=g0+n.L-n.L0}else z=g0+.28;gripZ+=(z-gripZ)*Math.min(1,h*22);
  shake*=Math.exp(-h*3.2);air(h);
  if(R&&phase!=="end"){var ax=R.ax/9.8,az=R.az/9.8;lag[k].forEach(function(o,j){var side=j%2?1:-1,drive=R.cut?-R.aw*.55-(az*Math.cos(R.a)*.9-ax*Math.sin(R.a)*.9)*(.6+.1*j)+side*R.w*.25:0,aim=R.cut?Math.max(-.3,Math.min(.3,-R.a*.13)):0;if(R.resting>3)aim*=.3;o.v+=(-46*(o.a-aim)-5.2*o.v+Math.max(-9,Math.min(9,drive*6)))*h;o.a+=o.v*h;o.a=Math.max(-.34,Math.min(.34,o.a))})}
  /* limbs still on the tree sway with it */
  for(var i=k;i<N;i++)if(!rigs[i].cut)lag[i].forEach(function(o,j){o.v+=(-30*o.a-3.4*o.v-(R?R.bendV:0)*(16+4*j))*h;o.a+=o.v*h})}
function busy(){var R=rigs[k];return hold||auto||key>0||leaves.length||dust.length||shake>.02||phase==="haul"||phase==="live"||phase==="tied"&&pt>0||phase==="cutting"&&on2()||(R&&Math.abs(R.bendV)>.0008)||Math.abs(gripZ-target())>.004}
function on2(){return hold||auto}function target(){var n=rigs[k];return n?(phase==="tied"?.8+.28*(1-pt):.8+n.L-n.L0):1.08}
function frame(t){var h=Math.min(.05,(t-last)/1000||.016);last=t;tick(h);draw();place();raf=busy()&&!document.hidden?requestAnimationFrame(frame):0}
function wake(){if(!raf&&ready){last=performance.now();raf=requestAnimationFrame(frame)}}
/* --- hands --- */
var handY=0;
function place(){grip.style.left=X(gripX())+"px";grip.style.top=Y(gripZ)+"px";var R=rigs[k],v=R&&R.cut?Math.round(Math.min(1,(R.L-R.L0)/4.6)*100):0;if(+grip.getAttribute("aria-valuenow")!==v)grip.setAttribute("aria-valuenow",v)}
function light(){lay.forEach(function(l,i){if(i)l.classList.toggle("on",i<=lit)});warm.classList.toggle("on",lit===N)}
function tell(t){say.textContent=t;tip.textContent=t}
function ui(){if(phase==="end"){var back=document.activeElement===btn||document.activeElement===grip;tell("Three limbs down, and the roof is in full sun.");btn.hidden=true;setTimeout(function(){btn.textContent="Start over";btn.hidden=false;if(back)btn.focus({preventScroll:true})},2600)}else{tip.textContent=k?"Tied and ready. Take the handle again.":"Hold the orange handle. After the cut, let it rise.";btn.textContent=k?"Next limb down":"Ease it down"}btn.disabled=false;grip.hidden=calm||phase==="end"}
function start(){k=0;lit=0;phase="tied";pt=0;shift=0;gone=0;base=0;endBend=0;auto=hold=false;rigs.forEach(function(r){r.reset();r.said=0;r.touched=false;r.bend=REST});lag.forEach(function(a){a.forEach(function(o){o.a=o.v=0})});light();ui();draw();place()}
grip.addEventListener("pointerdown",function(e){if(phase==="haul"||phase==="end"||e.button)return;e.preventDefault();grip.focus({preventScroll:true});try{grip.setPointerCapture(e.pointerId)}catch(_){}hold=true;auto=false;handY=grabY=e.clientY;var R=rigs[k];grabOut=R.cut?R.L-R.L0:0;want=grabOut;grip.classList.add("on");wake()});
grip.addEventListener("pointermove",function(e){if(!hold)return;handY=e.clientY;if(phase==="live")want=Math.max(0,grabOut+(grabY-handY)/s)});
function drop(){if(!hold)return;hold=false;grip.classList.remove("on");if(phase==="live"&&!rigs[k].down)tell("Rope is running. Catch the handle.");wake()}
["pointerup","pointercancel","lostpointercapture"].forEach(function(n){grip.addEventListener(n,drop)});
grip.addEventListener("keydown",function(e){if(e.key!=="ArrowUp"&&e.key!=="ArrowDown"||phase==="haul"||phase==="end")return;e.preventDefault();var R=rigs[k];if(phase!=="live")auto=false,key=1.8;else if(e.key==="ArrowUp"){key=.45}else{key=0;want=Math.max(0,R.L-R.L0-.2)}wake()});
btn.addEventListener("click",function(){if(phase==="end"){start();return}
  if(calm){k++;lit=k;light();if(k===N)phase="end";ui();tell(k<N?"Limb "+k+" of 3 lowered.":"All three limbs down. The roof is in full sun.");draw();return}
  auto=true;hold=false;wake()});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&busy())wake()});
/* --- load the moving pieces, then swap the still for them in one go --- */
function pic(n,b){var i=new Image();i.src="assets/"+n+sfx+".webp";i.alt="";return i}
function go(){sheet.src="assets/pieces"+sfx+".webp";lay=["light0","light1","light2","light3"].map(function(n){return pic(n)});
  Promise.all([sheet].concat(lay).map(function(i){return i.decode()})).then(function(){lay.forEach(function(l,i){l.className=i?"l":"";box.insertBefore(l,warm)});ready=true;fit();start();ctl.hidden=false;place();
    if(window.ResizeObserver)new ResizeObserver(function(){if(hero.clientWidth!==W||hero.clientHeight!==H){fit();place()}}).observe(hero)}).catch(function(){})}
window.__rig={state:function(){var R=rigs[k];return{k:k,phase:phase,grip:[X(gripX()),Y(gripZ)],out:R?R.L-R.L0:0,T:R?R.T:0,left:R&&R.cut?R.left():null,s:s,raf:!!raf}}};
fit();if(still.complete)go();else{still.addEventListener("load",go);still.addEventListener("error",go)}
})();
