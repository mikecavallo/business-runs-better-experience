/* The lot: a height map of dirt seen from above, a cover of brush, and a dozer that really moves both. */
(function(){
const $=q=>document.querySelector(q),cv=$('#lot'),cx=cv.getContext('2d'),R=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a,b)=>v<a?a:v>b?b:v,T=Math.PI*2;
let W,Hh,D,c,GW,GH,h,cover,tone,small,sx,img,grain,pad,Z,brush=[],dust=[],raf=0,last=0,vis=true,odo=0,pct=0,done=false,auto=null,goal=null,fin=0,idle=0,touched=false,sinceCount=0;
const V={x:0,y:0,a:0,v:0};
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function noise(w,hh,step){const gw=Math.ceil(w/step)+3,g=[];for(let i=0;i<gw*(Math.ceil(hh/step)+3);i++)g.push(rnd());const s=t=>t*t*(3-2*t),o=new Float32Array(w*hh);for(let y=0;y<hh;y++){const Y=y/step,j=Y|0,v=s(Y-j);for(let x=0;x<w;x++){const X=x/step,i=X|0,u=s(X-i),a=g[j*gw+i],b=g[j*gw+i+1],d=g[(j+1)*gw+i],e=g[(j+1)*gw+i+1];o[y*w+x]=a+(b-a)*u+(d-a)*v+(a-b-d+e)*u*v-.5}}return o}
function setup(){const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;Hh=r.height;const mob=innerWidth<=860;D=Math.min(devicePixelRatio||1,mob?2:1.5);cv.width=W*D;cv.height=Hh*D;c=mob?2.2:3;Z=mob?.56:cl(W/1440,.8,1.15);GW=Math.ceil(W/c);GH=Math.ceil(Hh/c);seed=7;
 h=new Float32Array(GW*GH);cover=new Float32Array(GW*GH);const a=noise(GW,GH,46),b=noise(GW,GH,19),d=noise(GW,GH,7),e=noise(GW,GH,2.6);tone=noise(GW,GH,30);const t2=noise(GW,GH,1.4);for(let i=0;i<h.length;i++){h[i]=Math.max(-5,a[i]*13+b[i]*8+d[i]*2.4+e[i]*.8+2.4);cover[i]=1;tone[i]=tone[i]*.7+t2[i]*.55}
 small=document.createElement('canvas');small.width=GW;small.height=GH;sx=small.getContext('2d');img=sx.createImageData(GW,GH);
 grain=document.createElement('canvas');grain.width=grain.height=256;const gx=grain.getContext('2d'),gi=gx.createImageData(256,256);for(let i=0;i<65536;i++){const n=rnd(),k=n>.5?255:0;gi.data[i*4]=gi.data[i*4+1]=gi.data[i*4+2]=k;gi.data[i*4+3]=Math.abs(n-.5)*36}gx.putImageData(gi,0,0);
 pad=mob?{x:W*.09,y:Hh*.2,w:W*.82,h:Hh*.62}:{x:W*.4,y:Hh*.3,w:W*.54,h:Hh*.46};
 brush=[];for(let i=0;i<(mob?26:66);i++){const x=rnd()*W,y=rnd()*Hh,s=(8+rnd()*20)*Z;brush.push({x,y,s,k:rnd(),r:rnd()*T,seed:(rnd()*1e5)|0,t:rnd()>.9?'log':'bush'})}
 dust=[];odo=0;done=false;pct=0;fin=0;auto=null;goal=null;V.x=pad.x-70*Z;V.y=pad.y+pad.h*.2;V.a=0;V.v=0;$('.hero').classList.remove('level');shade(0,0,GW,GH);say();draw()}
/* light from the upper left, low */
function shade(x0,y0,x1,y1){x0=cl(x0|0,0,GW);y0=cl(y0|0,0,GH);x1=cl(Math.ceil(x1),0,GW);y1=cl(Math.ceil(y1),0,GH);const p=img.data;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*GW+x,H=h[i],l=x?h[i-1]:H,u=y?h[i-GW]:H,r=x<GW-1?h[i+1]:H,b=y<GH-1?h[i+GW]:H;let dx=(r-l)*.5,dy=(b-u)*.5,L=.66-(-dx*.62-dy*.5)*.36;L=.66+(dx*.62+dy*.5)*.3;
  let sh=0;for(let k=2;k<13;k+=3){const X=x-k,Y=y-(k*.8|0);if(X<0||Y<0)break;const q=h[Y*GW+X]-H-k*.62;if(q>sh)sh=q}L=cl(L-Math.min(.2,sh*.07),.16,1.25);const w=cl(-H*.022,-.08,.13),t=tone[i],C=cover[i],m=L*(1+t*.2)*(1-w);
  let cr=226*m,cg=122*m,cb=66*m;if(C>.02){const g=L*(1+t*.62),k=C>.95?1:C;cr+=(88*g-cr)*k;cg+=(122*g-cg)*k;cb+=(52*g-cb)*k}const j=i*4;p[j]=cr;p[j+1]=cg;p[j+2]=cb;p[j+3]=255}
 sx.putImageData(img,0,0,x0,y0,x1-x0,y1-y0)}
const at=(x,y)=>{x|=0;y|=0;return x<0||y<0||x>=GW||y>=GH?-1:y*GW+x};
function push(){/* one cell of travel */const fx=Math.cos(V.a),fy=Math.sin(V.a),X=V.x/c,Y=V.y/c,bf=66*Z/c,bw=50*Z/c;odo++;
 for(let u=-bw;u<=bw;u+=.6){const cup=Math.abs(u/bw)*2.2;for(let q=-1;q<2;q++){const i=at(X+fx*(bf+q+cup)-fy*u,Y+fy*(bf+q+cup)+fx*u);if(i<0)continue;const ex=h[i];if(cover[i]>0){cover[i]=0}if(ex>0){h[i]=(odo&3)*.03;const f=bf+3+cup+Math.random()*(5+Math.min(9,ex)),o=u*(1+.07*Math.random())+(Math.random()-.5)*3,k=at(X+fx*f-fy*o,Y+fy*f+fx*o);if(k>=0){h[k]+=ex*.985;cover[k]*=.8}}else if(ex<-.2)h[i]+=-ex*.3}}
 /* slump */const mx=X+fx*(bf+6),my=Y+fy*(bf+6),r=bw*1.35;for(let n=0;n<2;n++)for(let y=Math.max(1,my-r|0);y<Math.min(GH-1,my+r);y++)for(let x=Math.max(1,mx-r|0);x<Math.min(GW-1,mx+r);x++){const i=y*GW+x;for(const k of[1,-1,GW,-GW]){const df=h[i]-h[i+k];if(df>1.7){const m=(df-1.7)*.24;h[i]-=m;h[i+k]+=m;if(cover[i]<.5&&cover[i+k]>.2)cover[i+k]-=.06}}}
 /* track prints */for(const s of[-1,1])for(let u=-7*Z/c*1.2;u<=7*Z/c*1.2;u+=.8){const i=at(X-fx*44*Z/c-fy*(s*31*Z/c+u),Y-fy*44*Z/c+fx*(s*31*Z/c+u));if(i>=0){cover[i]*=.25;if(h[i]<2&&h[i]>-2)h[i]=odo%4<2?-.42:.16}}
 for(const b of brush){const dx=b.x-V.x,dy=b.y-V.y,f=dx*fx+dy*fy,o=-dx*fy+dy*fx;if(f>30*Z&&f<(70*Z+b.s*.7)&&Math.abs(o)<52*Z+b.s*.4){const d=70*Z+b.s*.7-f;b.x+=fx*d;b.y+=fy*d;b.r+=.02*(b.k-.5)*4;b.x+=-fy*Math.sign(o||1)*.25;b.y+=fx*Math.sign(o||1)*.25;b.loose=1}}
 const m=96*Z/c;return[X-m,Y-m,X+m,Y+m]}
function count(){let n=0,k=0;const s=3;for(let y=pad.y/c|0;y<(pad.y+pad.h)/c;y+=s)for(let x=pad.x/c|0;x<(pad.x+pad.w)/c;x+=s){const i=at(x,y);if(i<0)continue;n++;if(cover[i]<.5&&h[i]>-1.6&&h[i]<1.6)k++}pct=Math.min(100,Math.round(k/n*108));if(!done&&pct>=92){done=true;auto=null;fin=1;$('.hero').classList.add('level')}say()}
function say(){const e=$('#meter');e.textContent=done?'Pad is level. Ready to build.':pct+'% of the pad cleared and level';$('#bar').style.transform=`scaleX(${done?1:pct/100})`;$('#finish').textContent=done?'Start over':auto?'Let me drive':'Finish it for me'}
/* ---- drawing ---- */
function bush(b){cx.save();cx.translate(b.x,b.y);cx.rotate(b.r);const s=b.s;if(b.t=='log'){cx.fillStyle='rgba(20,14,6,.4)';cx.fillRect(-s*1.4+4,-s*.2+5,s*2.8,s*.42);const g=cx.createLinearGradient(0,-s*.22,0,s*.24);g.addColorStop(0,'#a58259');g.addColorStop(1,'#573c22');cx.fillStyle=g;cx.beginPath();cx.roundRect(-s*1.4,-s*.22,s*2.8,s*.44,s*.12);cx.fill();cx.fillStyle='#d9b683';cx.beginPath();cx.ellipse(s*1.36,0,s*.1,s*.21,0,0,T);cx.fill()}
 else{let q=b.seed;const n=()=>{q=(q*9301+49297)%233280;return q/233280};cx.fillStyle='rgba(12,20,6,.42)';cx.beginPath();cx.arc(s*.32,s*.42,s*1.02,0,T);cx.fill();for(let L=0;L<4;L++){cx.fillStyle=['#24391a','#38562a','#54763a','#7b9a4d'][L];const m=9-L*2,rr=s*(1-L*.2);cx.beginPath();for(let i=0;i<m;i++){const a=i/m*T+n(),d=rr*(.45+n()*.35),z=rr*(.34+n()*.2);cx.moveTo(Math.cos(a)*d-L*s*.09+z,Math.sin(a)*d-L*s*.09);cx.arc(Math.cos(a)*d-L*s*.09,Math.sin(a)*d-L*s*.09,z,0,T)}cx.fill()}}cx.restore()}
function rr(x,y,w,hh,r,f){cx.fillStyle=f;cx.beginPath();cx.roundRect(x,y,w,hh,r);cx.fill()}
function dozer(){cx.save();cx.translate(V.x,V.y);
 cx.save();cx.translate(9*Z,11*Z);cx.rotate(V.a);cx.scale(Z,Z);cx.fillStyle='rgba(20,8,2,.42)';cx.beginPath();cx.roundRect(-58,-44,104,88,6);cx.roundRect(56,-52,16,104,5);cx.fill();cx.restore();
 cx.rotate(V.a);cx.scale(Z,Z);
 /* ripper */rr(-74,-16,20,5,1,'#2a2620');rr(-74,11,20,5,1,'#2a2620');rr(-80,-24,9,48,2,'#c98f12');for(const y of[-19,-3,13])rr(-90,y,14,6,1,'#1c1a17');
 /* tracks */for(const s of[-1,1]){const y=s*32-11;rr(-57,y,102,22,7,'#1b1a18');cx.save();cx.beginPath();cx.roundRect(-57,y,102,22,7);cx.clip();const o=(odo*c/Z)%9;for(let x=-66+o;x<50;x+=9){cx.fillStyle='#4a453d';cx.fillRect(x,y+1,5.6,20);cx.fillStyle='#8d8371';cx.fillRect(x,y+1,1.4,20)}cx.restore()}
 /* arms */for(const s of[-1,1]){rr(-8,s*46-3,70,6,2,'#d99e18');rr(-8,s*46-3,70,2,1,'#ffd25a')}
 /* body */let g=cx.createLinearGradient(0,-22,0,22);g.addColorStop(0,'#ffd04c');g.addColorStop(.5,'#f3b21d');g.addColorStop(1,'#c98a0c');rr(-54,-21,40,42,4,g);rr(-16,-19,62,38,4,g);cx.fillStyle='rgba(255,255,255,.28)';cx.fillRect(-14,-18,58,3);
 rr(38,-15,7,30,2,'#1f1c17');cx.fillStyle='#4a4337';for(let y=-12;y<13;y+=4)cx.fillRect(39,y,5,1.6);
 rr(16,-15,4,8,1,'rgba(90,55,0,.5)');cx.fillStyle='#23201b';cx.beginPath();cx.arc(26,11,4.2,0,T);cx.fill();cx.fillStyle='#6a6255';cx.beginPath();cx.arc(25,10,2,0,T);cx.fill();
 cx.save();cx.translate(12,1);cx.fillStyle='#a8120f';cx.font='italic 900 13px Georgia,serif';cx.textAlign='center';cx.textBaseline='middle';if(Math.cos(V.a)<0)cx.rotate(Math.PI);cx.fillText('Everett’s',0,0);cx.restore();
 /* cab */rr(-50,-19,33,38,4,'#20211f');rr(-47,-16,27,32,3,'#f7f4ea');cx.fillStyle='#ddd6c4';cx.fillRect(-45,-3,23,1.4);cx.fillRect(-45,4,23,1.4);rr(-19,-15,4,30,1,'#8fc4d8');cx.fillStyle='#ff8a1f';cx.beginPath();cx.arc(-41,-10,3,0,T);cx.fill();
 /* lift cylinders and blade */for(const s of[-1,1])rr(40,s*12-2,24,4,2,'#e7e4dc');
 cx.beginPath();cx.moveTo(70,-51);cx.quadraticCurveTo(59,0,70,51);cx.lineTo(63,51);cx.quadraticCurveTo(51,0,63,-51);cx.closePath();cx.fillStyle='#d99e18';cx.fill();cx.beginPath();cx.moveTo(72,-51);cx.quadraticCurveTo(61,0,72,51);cx.lineTo(69,51);cx.quadraticCurveTo(58,0,69,-51);cx.closePath();cx.fillStyle='#efe9dc';cx.fill();cx.restore()}
function stakes(){const p=pad;cx.save();cx.lineWidth=1.6;cx.strokeStyle='rgba(255,255,255,.9)';cx.setLineDash(done?[]:[7,6]);cx.strokeRect(p.x,p.y,p.w,p.h);cx.setLineDash([]);if(done){cx.strokeStyle='#fff';cx.lineWidth=3;const q=(x,y,w,hh)=>cx.strokeRect(p.x+p.w*x,p.y+p.h*y,p.w*w,p.h*hh);cx.globalAlpha=.9;q(.08,.14,.5,.72);q(.58,.32,.33,.54);cx.beginPath();cx.moveTo(p.x+p.w*.3,p.y+p.h*.14);cx.lineTo(p.x+p.w*.3,p.y+p.h*.52);cx.moveTo(p.x+p.w*.08,p.y+p.h*.52);cx.lineTo(p.x+p.w*.44,p.y+p.h*.52);cx.stroke();cx.globalAlpha=1}
 for(const[x,y]of[[0,0],[.5,0],[1,0],[0,1],[.5,1],[1,1]]){const X=p.x+p.w*x,Y=p.y+p.h*y;cx.fillStyle='rgba(20,8,2,.45)';cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X+17,Y+13);cx.lineTo(X+20,Y+10);cx.lineTo(X+3,Y-2);cx.fill();cx.fillStyle='#f1d9a7';cx.fillRect(X-2.5,Y-19,5,21);cx.fillStyle='#ff5a1f';cx.beginPath();cx.moveTo(X+2,Y-19);cx.lineTo(X+18,Y-14);cx.lineTo(X+2,Y-8);cx.fill()}cx.restore()}
function draw(){cx.setTransform(D,0,0,D,0,0);cx.imageSmoothingQuality='medium';cx.drawImage(small,0,0,GW*c,GH*c);cx.save();cx.scale(1/D*1,1/D*1);cx.fillStyle=cx.createPattern(grain,'repeat');cx.fillRect(0,0,W*D,Hh*D);cx.restore();stakes();for(const b of brush)if(b.x>-40&&b.x<W+40&&b.y>-40&&b.y<Hh+40)bush(b);dozer();for(const d of dust){cx.globalAlpha=d.l*.32;cx.fillStyle='#e0a877';cx.beginPath();cx.arc(d.x,d.y,d.r,0,T);cx.fill()}cx.globalAlpha=1}
/* ---- driving ---- */
function lanes(){const o=[],n=Math.max(2,Math.ceil(pad.h/(76*Z))),st=pad.h/n;for(let r=0;r<2;r++)for(let i=0;i<n;i++){const y=pad.y+st*(i+.5),L=pad.x-20*Z,Rr=pad.x+pad.w-10*Z,e=(i+r)%2;o.push([e?Rr:L,y,1],[e?L:Rr,y])}return o}
/* last light pass once the pad is level: ridges come down, leftover brush goes */
function finish(dt){fin=Math.max(0,fin-dt/1.1);const k=Math.min(1,dt*5),x0=pad.x/c-8|0,x1=(pad.x+pad.w)/c+8|0,y0=pad.y/c-8|0,y1=(pad.y+pad.h)/c+8|0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=at(x,y);if(i<0)continue;h[i]+=((y%5<2?-.25:.1)-h[i])*k;cover[i]*=1-k;if(fin==0)cover[i]=0}for(const b of brush)if(b.x>pad.x-26&&b.x<pad.x+pad.w+26&&b.y>pad.y-26&&b.y<pad.y+pad.h+26)b.s*=1-k;if(fin==0)brush=brush.filter(b=>b.s>2);shade(x0-2,y0-2,x1+14,y1+12)}
function drive(dt){if(fin>0)finish(dt);if(auto&&(!goal)){const n=auto.shift();if(!n){auto=null;say()}else goal=n}
 if(goal){const dx=goal[0]-V.x,dy=goal[1]-V.y,d=Math.hypot(dx,dy);if(d<(goal[2]?20:16)*Z+4){goal=null;if(!auto)idle=0}else{let da=Math.atan2(dy,dx)-V.a;da=Math.atan2(Math.sin(da),Math.cos(da));V.a+=cl(da,-dt*(auto?6:2.7),dt*(auto?6:2.7));const w=(auto?(innerWidth<=860?300:520):210)*Z*(Math.abs(da)>1?.12:1-Math.abs(da)*.5);V.v+=(w-V.v)*Math.min(1,dt*7)}}else V.v*=Math.pow(.002,dt);
 let go=V.v*dt,b=null;V.rest=(V.rest||0)+go;while(V.rest>=c){V.rest-=c;V.x+=Math.cos(V.a)*c;V.y+=Math.sin(V.a)*c;V.x=cl(V.x,-60,W+60);V.y=cl(V.y,10,Hh-10);const r=push();b=b?[Math.min(b[0],r[0]),Math.min(b[1],r[1]),Math.max(b[2],r[2]),Math.max(b[3],r[3])]:r;if(Math.random()<.3)dust.push({x:V.x-Math.cos(V.a)*50*Z+(Math.random()-.5)*60*Z,y:V.y-Math.sin(V.a)*50*Z+(Math.random()-.5)*60*Z,r:4*Z,l:1})}
 if(b)shade(b[0]-4,b[1]-4,b[2]+16,b[3]+14);for(const d of dust){d.l-=dt*1.5;d.r+=dt*22*Z}dust=dust.filter(d=>d.l>0);sinceCount+=dt;if(b&&sinceCount>.25){sinceCount=0;count()}}
function loop(t){raf=0;if(!vis)return;const dt=Math.min(.05,(t-last)/1e3||0);last=t;drive(dt);draw();if(!raf&&(goal||auto||fin>0||V.v>2||dust.length))raf=requestAnimationFrame(loop);else count()}
function kick(){if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(loop)}}
function to(x,y){auto=null;goal=[cl(x,20,W-20),cl(y,20,Hh-20)];if(!touched){touched=true;$('.hero').classList.add('used')}say();kick()}
function pt(e){const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
let down=false;cv.addEventListener('pointerdown',e=>{down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}to(...pt(e))});cv.addEventListener('pointermove',e=>{if(down)to(...pt(e))});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>down=false);
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!k)return;e.preventDefault();to(V.x+k[0]*110*Z,V.y+k[1]*110*Z)});
function flat(){/* finished at once, for people who prefer no motion */for(let y=pad.y/c|0;y<(pad.y+pad.h)/c;y++)for(let x=pad.x/c|0;x<(pad.x+pad.w)/c;x++){const i=at(x,y);if(i>=0){cover[i]=0;h[i]=(y%5<2?-.3:.1)}}brush=brush.filter(b=>b.x<pad.x-20||b.x>pad.x+pad.w+20||b.y<pad.y-20||b.y>pad.y+pad.h+20);V.x=pad.x+pad.w*.8;V.y=pad.y+pad.h*.2;fin=0;shade(0,0,GW,GH);count();fin=0;draw()}
$('#finish').onclick=()=>{if(done){setup();if(!R)first();return}if(auto){auto=null;goal=null;say();return}$('.hero').classList.add('used');if(R)return flat();auto=lanes();goal=null;say();kick()};
function first(){goal=[pad.x+pad.w*.62,pad.y+pad.h*.24];kick()}
setup();if(!R)setTimeout(()=>{if(!touched&&!auto)first()},500);
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth==lw)return;lw=innerWidth;setup();if(!R)first()});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&(goal||auto))kick()}).observe(cv);
window.lotState=()=>({pct,done,auto:!!auto,x:V.x,y:V.y});
})();
