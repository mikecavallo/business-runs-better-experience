// A tank of wash water under a storm cloud. The murk and the ozone are carried by a small fluid solver;
// ozone eats the murk where they meet, then fades (it turns back into oxygen).
(()=>{
const cv=document.getElementById('tank'),c=cv.getContext('2d'),hero=document.getElementById('hero'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mk=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e},R=Math.random;
let W,H,D,Y,NX,NY,MX,MY,u,v,u0,v0,pr,dv,m,m2,o,o2,bg,cloud,lit,mc,mx,mi,disc,bub=[],bolt=null,glow=0,mud=0,down=null,seen=true,raf=0,last=0,t=0,first=true,struck=0,clear=0,tick=0;
// smooth value noise
const pm=new Float32Array(4096).map((_,i)=>{const s=Math.sin(i*127.1+3.7)*43758.5453;return s-Math.floor(s)});
const vn=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b,s=f*f*(3-2*f),q=g*g*(3-2*g),h=(i,j)=>pm[(i*57+j*131)&4095];return(h(a,b)*(1-s)+h(a+1,b)*s)*(1-q)+(h(a,b+1)*(1-s)+h(a+1,b+1)*s)*q};
const fb=(x,y)=>vn(x,y)*.5+vn(x*2.1+7,y*2.1)*.27+vn(x*4.3,y*4.3+9)*.15+vn(x*8.9,y*8.9)*.08;
function size(){
  W=hero.clientWidth;H=hero.clientHeight;D=Math.min(devicePixelRatio||1,1.5);cv.width=W*D;cv.height=H*D;Y=Math.round(H*(W<900?.5:.47));
  const wh=H-Y,k=Math.sqrt(4200/(W*wh));NX=Math.round(W*k);NY=Math.round(wh*k);MX=NX*3;MY=NY*3;
  const n=(NX+2)*(NY+2);[u,v,u0,v0,pr,dv]=Array.from({length:6},()=>new Float32Array(n));[m,m2,o,o2]=Array.from({length:4},()=>new Float32Array(MX*MY));
  for(let j=0;j<MY;j++)for(let i=0;i<MX;i++)m[j*MX+i]=.8+.36*fb(i/22,j/14);
  mc=mk(MX,MY);mx=mc.getContext('2d');mi=mx.createImageData(MX,MY);
  // the storm: one dark cloud layer, one lit from inside
  const cw=240,ch=Math.max(40,Math.round(240*Y/W*1.05));cloud=mk(cw,ch);lit=mk(cw,ch);
  for(const[e,L]of[[cloud,0],[lit,1]]){const x=e.getContext('2d'),d=x.createImageData(cw,ch);for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const q=j/ch,wx=.4*vn(i/16+11,j/11),wy=.4*vn(i/16,j/11+17),f=fb(i/38+3+wx,j/25+q+wy),g=fb(i/38+3.12+wx,j/25+q+wy+.22),s=(f-g)*2.2,b=Math.max(0,Math.min(1,f*1.25-.16+s)),p=(j*cw+i)*4;
    if(L){d.data[p]=150+100*b;d.data[p+1]=165+88*b;d.data[p+2]=255;d.data[p+3]=255*Math.pow(b,1.5)}else{const z=.45+.75*b,w=q*q;d.data[p]=24*z+22*w+18*b;d.data[p+1]=33*z+38*w+24*b;d.data[p+2]=54*z+52*w+34*b;d.data[p+3]=255}}x.putImageData(d,0,0)}
  // what the clean tank looks like
  bg=mk(cv.width,cv.height);const x=bg.getContext('2d');x.setTransform(D,0,0,D,0,0);x.imageSmoothingQuality='high';x.drawImage(cloud,0,0,W,Y);
  let g=x.createLinearGradient(0,Y*.55,0,Y);g.addColorStop(0,'rgba(120,170,205,0)');g.addColorStop(1,'rgba(120,175,205,.4)');x.fillStyle=g;x.fillRect(0,0,W,Y);
  g=x.createLinearGradient(0,Y,0,H);g.addColorStop(0,'#7fe6f7');g.addColorStop(.14,'#2dbfe6');g.addColorStop(.55,'#0f83c4');g.addColorStop(1,'#0b4d92');x.fillStyle=g;x.fillRect(0,Y,W,wh);
  // tiled back wall and floor, in perspective
  const vx=W*.5,fy=Y+wh*.8,T=Math.max(44,W/22);x.strokeStyle='rgba(225,250,255,.2)';x.lineWidth=1.4;x.beginPath();for(let a=vx%T;a<W;a+=T){x.moveTo(a,Y);x.lineTo(a,fy)}for(let b=fy;b>Y;b-=T){x.moveTo(0,b);x.lineTo(W,b)}x.stroke();
  g=x.createLinearGradient(0,fy,0,H);g.addColorStop(0,'#0a5b9f');g.addColorStop(1,'#2b9fd0');x.fillStyle=g;x.fillRect(0,fy,W,H-fy);x.beginPath();for(let a=-30;a<=30;a++){x.moveTo(vx+a*T,fy);x.lineTo(vx+a*T*2.1,H)}for(let q=0;q<5;q++){const b=fy+(H-fy)*Math.pow(q/5,1.6);x.moveTo(0,b);x.lineTo(W,b)}x.stroke();
  // light shafts
  x.save();x.beginPath();x.rect(0,Y,W,wh);x.clip();x.globalCompositeOperation='lighter';for(let i=0;i<13;i++){const a=W*(i+pm[i+5]*.8)/12,w=18+90*pm[i+40],l=wh*(.6+.5*pm[i+80]);g=x.createLinearGradient(0,Y,0,Y+l);g.addColorStop(0,`rgba(190,245,255,${.1+.14*pm[i+90]})`);g.addColorStop(1,'rgba(150,230,255,0)');x.fillStyle=g;x.beginPath();x.moveTo(a,Y);x.lineTo(a+w,Y);x.lineTo(a+w*1.7-90,Y+l);x.lineTo(a-150,Y+l);x.fill()}x.restore();
  // the disc used to judge how clear water is
  const rr=Math.min(W*.17,wh*.34,170);disc={x:W<900?W*.72:W*.735,y:Y+wh*(W<900?.27:.56),r:rr};
}
const S=()=>NX+2;
function project(){const s=S();for(let j=1;j<=NY;j++)for(let i=1;i<=NX;i++){const k=j*s+i;dv[k]=-.5*(u[k+1]-u[k-1]+v[k+s]-v[k-s]);pr[k]*=.7}
  for(let q=0;q<12;q++){for(let j=1;j<=NY;j++)for(let k=j*s+1,e=k+NX;k<e;k++)pr[k]=(dv[k]+pr[k-1]+pr[k+1]+pr[k-s]+pr[k+s])*.25;for(let i=0;i<s;i++){pr[i]=pr[i+s];pr[(NY+1)*s+i]=pr[NY*s+i]}for(let j=0;j<NY+2;j++){pr[j*s]=pr[j*s+1];pr[j*s+NX+1]=pr[j*s+NX]}}
  for(let j=1;j<=NY;j++)for(let i=1;i<=NX;i++){const k=j*s+i;u[k]-=.5*(pr[k+1]-pr[k-1]);v[k]-=.5*(pr[k+s]-pr[k-s])}
  for(let i=0;i<s;i++){v[i]=v[s+i]=0;v[(NY+1)*s+i]=v[NY*s+i]=0;u[i]=u[s+i];u[(NY+1)*s+i]=u[NY*s+i]}for(let j=0;j<NY+2;j++){u[j*s]=u[j*s+1]=0;u[j*s+NX]=u[j*s+NX+1]=0}}
function step(dt){
  const s=S();
  for(let j=1;j<=NY;j++)for(let i=1;i<=NX;i++){const k=j*s+i;u[k]+=dt*2.2*(vn(i*.11+t*.13,j*.14)-.5);v[k]+=dt*2.2*(vn(i*.12,j*.13+t*.11+40)-.5);const q=o[(j*3-2)*MX+i*3-2];v[k]-=q*dt*16}
  if(mud>0){mud-=dt;const j0=Math.round(NY*.16);for(let j=j0-1;j<=j0+2;j++)for(let i=1;i<5;i++){const k=(j+1)*s+i;u[k]=26;v[k]=3}for(let j=0;j<11;j++)for(let i=0;i<9;i++)m[(j0*3-3+j)*MX+i]=1.15}
  project();u0.set(u);v0.set(v);const dr=Math.pow(.62,dt);
  for(let j=1;j<=NY;j++)for(let i=1;i<=NX;i++){const k=j*s+i;let x=i-dt*u0[k],y=j-dt*v0[k];x=x<.5?.5:x>NX+.5?NX+.5:x;y=y<.5?.5:y>NY+.5?NY+.5:y;const a=x|0,b=y|0,f=x-a,g=y-b,q=b*s+a;u[k]=dr*((u0[q]*(1-f)+u0[q+1]*f)*(1-g)+(u0[q+s]*(1-f)+u0[q+s+1]*f)*g);v[k]=dr*((v0[q]*(1-f)+v0[q+1]*f)*(1-g)+(v0[q+s]*(1-f)+v0[q+s+1]*f)*g)}
  const od=Math.pow(.38,dt),d3=dt*3;let sum=0;
  for(let j=0;j<MY;j++){const gy=j/3+.67,b=gy|0,g=gy-b;for(let i=0;i<MX;i++){const gx=i/3+.67,a=gx|0,f=gx-a,q=b*s+a;
    const U=(u[q]*(1-f)+u[q+1]*f)*(1-g)+(u[q+s]*(1-f)+u[q+s+1]*f)*g,V=(v[q]*(1-f)+v[q+1]*f)*(1-g)+(v[q+s]*(1-f)+v[q+s+1]*f)*g;
    let x=i-d3*U,y=j-d3*V;x=x<0?0:x>MX-1.01?MX-1.01:x;y=y<0?0:y>MY-1.01?MY-1.01:y;const A=x|0,B=y|0,F=x-A,G=y-B,p=B*MX+A,w0=(1-F)*(1-G),w1=F*(1-G),w2=(1-F)*G,w3=F*G,k=j*MX+i;
    const oz=(o[p]*w0+o[p+1]*w1+o[p+MX]*w2+o[p+MX+1]*w3)*od;let mm=m[p]*w0+m[p+1]*w1+m[p+MX]*w2+m[p+MX+1]*w3;mm-=mm*Math.min(1,oz*dt*7);o2[k]=oz;m2[k]=mm;sum+=mm>1?1:mm}}
  [m,m2]=[m2,m];[o,o2]=[o2,o];clear=1-sum/(MX*MY);
}
function inject(px,py,r,a,push){const cx=px/W*MX,cy=(py-Y)/(H-Y)*MY,q=r/W*MX;for(let j=Math.max(0,cy-q*2|0);j<Math.min(MY,cy+q*2);j++)for(let i=Math.max(0,cx-q*2|0);i<Math.min(MX,cx+q*2);i++){const d=((i-cx)**2+(j-cy)**2)/(q*q);const k=j*MX+i;o[k]=Math.min(2.2,o[k]+a*Math.exp(-d*1.6)*(.55+.9*pm[(i*7+j*31+(t*60|0))&4095]))}
  const s=S(),gx=cx/3+1,gy=cy/3+1,g=q/3*1.7;for(let j=Math.max(1,gy-g*2|0);j<=Math.min(NY,gy+g*2);j++)for(let i=Math.max(1,gx-g*2|0);i<=Math.min(NX,gx+g*2);i++){const x=i-gx,y=j-gy,e=Math.exp(-(x*x+y*y)/(g*g));u[j*s+i]+=push*x/g*e+(R()-.5)*push*.5*e;v[j*s+i]+=push*y/g*e-push*.35*e}
  for(let i=0;i<8;i++)bub.push({x:px+(R()-.5)*r*1.5,y:py+(R()-.3)*r,r:1.2+R()*R()*6,s:30+R()*60,p:R()*7});if(bub.length>150)bub.splice(0,bub.length-150)}
function path(x0,y0,x1,y1,j){let a=[[x0,y0],[x1,y1]];while(j>3){const b=[a[0]];for(let i=1;i<a.length;i++){const p=a[i-1],q=a[i];b.push([(p[0]+q[0])/2+(R()-.5)*j,(p[1]+q[1])/2+(R()-.5)*j*.5],q)}a=b;j*=.52}return a}
function fork(x,y){const sx=x+(R()-.5)*W*.14,w=Y+2,L=[{a:path(sx,-10,x,w,Y*.55),w:1}],M=L[0].a;for(let i=0;i<4;i++){const p=M[(M.length*(.2+R()*.6))|0];L.push({a:path(p[0],p[1],p[0]+(R()-.5)*W*.2,Math.min(w-8,p[1]+Y*(.2+R()*.3)),Y*.22),w:.4})}
  L.push({a:path(x,w,x+(R()-.5)*16,y,Math.max(8,(y-w)*.4)),w:.85});const n=3+(R()*3|0);for(let i=0;i<n;i++){const a=Math.PI*(R()*1.4-.2),l=40+R()*90;L.push({a:path(x,y,x+Math.cos(a)*l,Math.min(H-6,Math.max(w+8,y+Math.sin(a)*l)),l*.5),w:.35})}return{L,x,y,sx,life:1}}
function strike(x,y,big){y=Math.max(Y+24,Math.min(H-14,y));bolt=fork(x,y);if(big)glow=1;const r=Math.min(170,Math.max(84,W*.095));inject(x,y,big?r:r*.62,big?1.7:.75,big?26:9);struck++;kick();if(still){for(let i=0;i<150;i++){t+=.03;step(.03)}bub=[];paint();say()}}
const stage=document.getElementById('stage'),pc=document.getElementById('pc');let st='';
function say(){const k=Math.round(Math.max(0,Math.min(1,(clear-.05)/.9))*100);pc.textContent=k+'%';const s=mud>0?'More wash water is coming in. Strike again.':k>=82?'Then it decomposes into oxygen, which our bio products need.':k>=38?'The ozone helps to eliminate the contaminants in the water.':struck>1?'High-voltage corona discharge makes the ozone, like lightning in a bottle.':'This is wash water. Press and hold on it to make ozone.';if(s!==st){st=s;stage.textContent=s}}
function draw(L,a){c.lineJoin='round';c.lineCap='round';for(const[w,col]of[[18,`rgba(120,140,255,${.13*a})`],[7,`rgba(150,190,255,${.35*a})`],[2.4,`rgba(255,255,255,${a})`]])for(const l of L){c.lineWidth=Math.max(1,w*l.w);c.strokeStyle=col;c.beginPath();l.a.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}}
function paint(){
  c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(bg,0,0);c.setTransform(D,0,0,D,0,0);
  if(glow>.01&&bolt){c.globalAlpha=glow*.85;c.drawImage(lit,0,0,W,Y);c.globalAlpha=1}
  // disc on its line
  const a=still?0:Math.sin(t*.7)*.05,dx=disc.x+a*60,dy=disc.y,r=disc.r;c.strokeStyle='#f2fbff';c.lineWidth=2.5;c.beginPath();c.moveTo(disc.x,Y-6);c.lineTo(dx,dy);c.stroke();c.save();c.translate(dx,dy);c.rotate(a*1.6);c.scale(1,.46);c.fillStyle='#06305c';c.beginPath();c.arc(0,r*.09,r,0,7);c.fill();for(let i=0;i<4;i++){c.fillStyle=i%2?'#fbfeff':'#0b1420';c.beginPath();c.moveTo(0,0);c.arc(0,0,r,i*Math.PI/2+.5,(i+1)*Math.PI/2+.5);c.fill()}c.restore();c.fillStyle='#dfeaf0';c.beginPath();c.arc(dx,dy,5,0,7);c.fill();
  // murk and ozone
  const d=mi.data;for(let i=0,p=0,n=MX*MY;i<n;i++,p+=4){let q=m[i];q=q<0?0:q>1.2?1.2:q;const z=o[i]>1.4?1.4:o[i],y=(i/MX|0)/MY,l=1-y*.42,A=q<.92?1-(1-q)*(1-q)*(1-q*.15):1,h=z*.55;
    d[p]=(118+44*(1.1-q))*l*(1-h*.6)+170*h;d[p+1]=(88+52*(1.1-q))*l*(1-h*.4)+235*h;d[p+2]=(50+48*(1.1-q))*l*(1-h*.3)+255*h;const T=A*.97+h*.35;d[p+3]=255*(T>1?1:T)}
  mx.putImageData(mi,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';c.drawImage(mc,0,Y,W,H-Y);
  c.lineWidth=1.3;for(const b of bub){c.strokeStyle='rgba(225,252,255,.8)';c.fillStyle='rgba(200,245,255,.22)';c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.fill();c.stroke()}
  // the water line
  c.beginPath();for(let x=0;x<=W;x+=12){const y=Y+Math.sin(x*.017+t*1.3)*1.6+Math.sin(x*.041-t*1.9)*1.1;x?c.lineTo(x,y):c.moveTo(x,y)}c.lineWidth=3;c.strokeStyle='rgba(220,240,240,.75)';c.stroke();
  if(bolt){const q=bolt.life;c.globalCompositeOperation='lighter';const g=c.createRadialGradient(bolt.x,bolt.y,0,bolt.x,bolt.y,disc.r*1.7);g.addColorStop(0,`rgba(190,225,255,${.8*q})`);g.addColorStop(.3,`rgba(90,170,255,${.32*q})`);g.addColorStop(1,'rgba(40,90,255,0)');c.fillStyle=g;c.fillRect(bolt.x-disc.r*2,Y,disc.r*4,H-Y);draw(bolt.L,Math.min(1,q*1.5));c.globalCompositeOperation='source-over'}
}
function frame(n){raf=0;if(!seen)return;let dt=Math.max(0,Math.min(.04,(n-last)/1000));last=n;t+=dt;tick++;
  if(down){down.t+=dt;if(down.t>.13){down.t=0;const g=glow;strike(down.x,down.y,false);glow=Math.max(g,.45)}}
  step(dt);if(bolt){bolt.life-=dt*2.6;if(bolt.life<=0)bolt=null}glow*=Math.pow(.05,dt);
  for(const b of bub){b.y-=b.s*dt;b.x+=Math.sin(t*4+b.p)*14*dt}bub=bub.filter(b=>b.y>Y+b.r);
  paint();if(tick%8===0)say();kick()}
function kick(){if(!still&&!raf&&seen&&!document.hidden){raf=requestAnimationFrame(frame)}}
const at=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};let lb=0;
cv.addEventListener('pointerdown',e=>{const[x,y]=at(e);const n=performance.now();first=false;strike(x,Math.max(y,Y+(y<Y?(H-Y)*.35:0)),n-lb>450);lb=n;if(!still){down={x,y:y<Y?Y+(H-Y)*.35:y,t:-.12};try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
cv.addEventListener('pointermove',e=>{if(down){const[x,y]=at(e);down.x=x;down.y=Math.max(Y+24,y)}});for(const k of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(k,()=>down=null);cv.addEventListener('contextmenu',e=>e.preventDefault());
let nz=0;document.getElementById('zap').addEventListener('click',()=>{first=false;const n=performance.now(),P=[[.735,.5],[.52,.3],[.9,.4],[.3,.25],[.62,.8],[.12,.4],[.42,.7],[.82,.8]][nz++%8];strike(W*P[0],Y+(H-Y)*P[1],n-lb>450);lb=n});
document.getElementById('mud').addEventListener('click',()=>{first=false;if(still){for(let i=0;i<m.length;i++)m[i]=.8+.36*fb((i%MX)/22,(i/MX|0)/14);step(.02);paint();say();return}mud=5;say();kick()});
size();paint();say();if(still){strike(disc.x-disc.r*.6,disc.y,true)}else setTimeout(()=>{if(first&&scrollY<200)strike(disc.x-disc.r*.55,disc.y-disc.r*.1,true)},900);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(!seen)down=null;last=performance.now();kick()}).observe(hero);document.addEventListener('visibilitychange',()=>{last=performance.now();kick()});
let lw=innerWidth,lt;addEventListener('resize',()=>{clearTimeout(lt);lt=setTimeout(()=>{if(innerWidth!==lw||(innerWidth>900&&hero.clientHeight!==H)){lw=innerWidth;size();paint()}},150)});
})();
