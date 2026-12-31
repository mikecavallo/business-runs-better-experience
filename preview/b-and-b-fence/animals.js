/* Animals drawn in inches, facing right, feet on y=0, y up. */
(function(){
const T=Math.PI*2;
function smooth(c,p,close){const n=p.length;c.beginPath();c.moveTo(p[0][0],p[0][1]);
 for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],d=p[(i+1)%n],e=p[(i+2)%n];
  c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}c.closePath()}
function limb(c,q,w,col){c.fillStyle=col;for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,r=w[i],s=w[i+1];
  c.beginPath();c.moveTo(a[0]+nx*r,a[1]+ny*r);c.lineTo(b[0]+nx*s,b[1]+ny*s);c.lineTo(b[0]-nx*s,b[1]-ny*s);c.lineTo(a[0]-nx*r,a[1]-ny*r);c.fill();c.beginPath();c.arc(a[0],a[1],r,0,T);c.fill();c.beginPath();c.arc(b[0],b[1],s,0,T);c.fill()}}
function knee(a,f,l1,l2,s){const dx=f[0]-a[0],dy=f[1]-a[1],d=Math.min(Math.hypot(dx,dy),(l1+l2)*.999),t=Math.atan2(dy,dx),k=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));return[a[0]+Math.cos(t+s*k)*l1,a[1]+Math.sin(t+s*k)*l1]}
function foot(ph,x,st,lift){ph=((ph%1)+1)%1;return ph<.5?[x+st*(.5-ph*2),0]:[x-st*(.5-(ph-.5)*2),Math.sin((ph-.5)*T)*lift]}
const S={
 small:{H:13,hip:[-9,9.4],sho:[7,8.8],st:13,lift:4,freq:.052,paw:1.25,
  body:[[10.6,10.4],[8,13.2],[1,12.7],[-6,13],[-10.5,12.2],[-12.2,9.4],[-9.5,6.6],[-3,6.9],[4,5.3],[9.2,6.2]],coat:'#fbf6ee',sad:'#3a2a22',tan:'#b86a2e',far:'#d9cdbd'},
 big:{H:25,hip:[-15,16.6],sho:[12.5,16],st:23,lift:7,freq:.031,paw:2,
  body:[[18.5,18.5],[13.5,24.4],[2,23.4],[-9,24],[-17.4,22.2],[-20.4,17],[-16.5,12.4],[-5,12.6],[7,9.6],[15.6,11]],coat:'#d9a45a',far:'#b27f3f',shade:'#d3a056'},
 horse:{H:60,hip:[-25,41],sho:[21,39],st:46,lift:14,freq:.0165,paw:3,
  body:[[31,45],[22,59],[4,56],[-14,58.5],[-29,57],[-36.5,46],[-31,33],[-12,31],[9,27],[25,29]],coat:'#8a4a25',far:'#63321a',shade:'#854723'}};
window.ANIMALS=S;
/* o: dist (gait), run 0..1, t seconds, duck 0..1, up 0..1 head raised */
window.drawAnimal=function(c,k,o){const a=S[k],run=o.run,ph=o.dist*a.freq,bob=run*Math.sin(ph*T*2)*a.H*.028-(o.duck||0)*a.H*.17,wag=Math.sin(o.t*(run>.4?13:9));
 const legs=far=>{const col=far?a.far:k=='small'?a.coat:a.shade,dx=far?a.H*.05:0;
  [[a.hip,0,1],[a.sho,.42,0]].forEach(([j,p,hind])=>{const J=[j[0]+dx,j[1]+bob],f0=foot(ph+p+(far?.13:0),j[0]+(hind?-1:.4)*a.H*.06,a.st*run,a.lift*run),f=[f0[0]+dx+(far?a.H*.07*(1-run):0),f0[1]],L=j[1]*1.06;
   if(hind){const hk=[f[0]-a.H*(.1+.05*run),f[1]+j[1]*.42],kn=knee(J,hk,L*.42,L*.36,1);limb(c,[J,kn,hk,[f[0],f[1]+a.paw*.8]],[a.H*.155,a.H*.09,a.H*(k=='horse'?.042:.055),a.H*(k=='horse'?.032:.052)],col)}
   else{const kn=knee(J,[f[0],f[1]+a.paw*.8],L*.5,L*.5,run>.1?-1:.001);limb(c,[J,kn,[f[0],f[1]+a.paw*.8]],[a.H*.12,a.H*(k=='horse'?.052:.066),a.H*(k=='horse'?.033:.056)],col)}
   c.fillStyle=k=='horse'?'#2a1a12':col;c.beginPath();if(k=='horse'){c.moveTo(f[0]-2.2,f[1]+4);c.lineTo(f[0]+1.8,f[1]+4);c.lineTo(f[0]+3.6,f[1]);c.lineTo(f[0]-2.6,f[1])}else c.ellipse(f[0]+a.paw*.55,f[1]+a.paw*.72,a.paw*1.25,a.paw*.76,0,0,T);c.fill()})};
 legs(true);c.save();c.translate(0,bob);
 if(k=='horse'){c.fillStyle='#22140d';const s=wag*2*(1-run)-run*13;smooth(c,[[-33,54],[-39,51],[-44+s,36],[-42+s*1.3,17],[-37+s*1.2,15],[-36+s*.5,33],[-32,48]]);c.fill()}
 else if(k=='small'){limb(c,[[-10.6,11.4],[-13.6+wag*.4,14.5],[-14.4+wag*1.3,18.2]],[1,.8,.55],a.sad);limb(c,[[-14+wag*.9,16.6],[-14.4+wag*1.3,18.6]],[.62,.5],a.coat)}
 else limb(c,[[-18,21],[-24,21.5+wag],[-29.5,24+wag*2.6]],[1.9,1.5,.8],a.coat);
 smooth(c,a.body);c.fillStyle=a.coat;c.fill();c.save();c.clip();
 if(k=='small'){c.fillStyle=a.sad;smooth(c,[[8.6,14],[3,8.9],[-3,9.6],[-8,8.8],[-13,10.6],[-13,15],[0,16]]);c.fill();c.fillStyle=a.tan;smooth(c,[[-8.6,9.9],[-13.6,11.6],[-13,6],[-9.6,6.2]]);c.fill()}
 else{const g=c.createLinearGradient(0,a.H,0,a.H*.42);g.addColorStop(0,'rgba(255,226,170,.38)');g.addColorStop(.45,'rgba(255,226,170,0)');g.addColorStop(1,'rgba(40,15,0,.2)');c.fillStyle=g;c.fillRect(-60,0,120,70)}
 c.restore();c.restore();legs(false);c.save();c.translate(0,bob);
 const up=o.up||0,nod=run*Math.sin(ph*T*2+1)*.05;
 if(k=='small'){c.fillStyle=a.coat;smooth(c,[[10.8,9.2],[12.6,13.4],[11.6,17],[7,15],[4.8,11.6],[7,8.4]]);c.fill();c.fillStyle=a.sad;smooth(c,[[4,12.6],[6.4,15.4],[9,17.4],[8,14]]);c.fill();
  c.fillStyle='#e1000f';c.save();c.translate(9.2,13.2);c.rotate(-.75);c.fillRect(-3.1,-.65,6.2,1.3);c.restore();
  c.translate(11.2,17.2);c.rotate(nod+up*.22);c.fillStyle=a.tan;smooth(c,[[-3.8,-.4],[-2.6,3],[.8,3.6],[3,1.8],[3.2,-.8],[1.4,-2.6],[-2,-2.8]]);c.fill();
  c.fillStyle=a.coat;smooth(c,[[1.2,3.2],[2.6,1.3],[6,.9],[7.2,-.3],[6.4,-1.8],[3,-2.4],[.4,-2.2],[1.4,.2]]);c.fill();c.fillStyle='#1c1412';c.beginPath();c.ellipse(6.9,.2,.95,.8,0,0,T);c.fill();c.lineWidth=.3;c.strokeStyle='#5b463b';c.beginPath();c.moveTo(6.4,-1);c.quadraticCurveTo(4.6,-1.9,3,-1.1);c.stroke();
  c.beginPath();c.arc(2,1.2,.62,0,T);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(2.2,1.4,.2,0,T);c.fill();
  c.translate(-1.4,2);c.rotate(-run*.35+wag*.03);c.fillStyle='#8d4c1d';smooth(c,[[-.9,.7],[1.1,.1],[1.5,-3.2],[.2,-6],[-2,-5.2],[-2.4,-1.8]]);c.fill()}
 else if(k=='big'){c.fillStyle=a.coat;smooth(c,[[18.6,17],[22,23.6],[22,30],[14,28.4],[7,23],[11.5,15]]);c.fill();c.fillStyle='#1f5fa8';c.save();c.translate(16.8,23.6);c.rotate(-.8);c.fillRect(-5.7,-.95,11.4,1.9);c.restore();
  c.translate(20.4,30.4);c.rotate(nod+up*.2);c.fillStyle=a.coat;smooth(c,[[-6.2,-1],[-4,4.6],[1,5.4],[4.2,3.2],[6,1.4],[11.2,.9],[12.8,-1.2],[11.6,-3.8],[6,-4.8],[0,-5.2],[-4.4,-4.4]]);c.fill();
  c.fillStyle='#1c1412';c.beginPath();c.ellipse(12.2,-.3,1.5,1.25,0,0,T);c.fill();c.beginPath();c.arc(3.7,1.5,.95,0,T);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(4,1.85,.3,0,T);c.fill();
  c.strokeStyle='#7a4f20';c.lineWidth=.45;c.beginPath();c.moveTo(11.8,-2.4);c.quadraticCurveTo(8.6,-3.9,5.4,-2.6);c.stroke();if(run>.3||o.pant){c.fillStyle='#e2707a';smooth(c,[[9.6,-3.2],[7.2,-3.3],[7.2,-6.4],[8.8,-7]]);c.fill()}
  c.translate(-1.8,3.4);c.rotate(-run*.3+wag*.02);c.fillStyle='#b27f3f';smooth(c,[[-1.8,1],[1.6,.5],[2.4,-4],[.4,-8.2],[-2.6,-6.6],[-3.6,-2]]);c.fill()}
 else{c.translate(24,49);c.rotate(-.16*run-up*.12);c.fillStyle='#22140d';smooth(c,[[-10,9],[-5,18],[6,33],[13,38],[14,33],[4,20],[-2,8]]);c.fill();
  c.fillStyle=a.coat;smooth(c,[[-8,8],[2,19],[10,33],[17,35],[20,29],[16,20],[12,6],[6,-8],[-6,-10]]);c.fill();
  c.translate(14.5,32);c.rotate(-.42+nod-up*.1);c.fillStyle=a.coat;c.beginPath();c.moveTo(-3,4);c.lineTo(-2.2,11.4);c.lineTo(2,5);c.fill();smooth(c,[[-5.4,0],[-3.6,5.4],[2,6.4],[9,4],[20,1.6],[23.6,-1.6],[22,-6],[16.6,-6.6],[9,-6],[2,-8.6],[-3.6,-6.6]]);c.fill();
  c.fillStyle='#fbf6ee';smooth(c,[[2.8,6.2],[8,4.3],[19.6,1.7],[18,.4],[8,2],[3.4,3.8]]);c.fill();c.fillStyle='#4a2614';smooth(c,[[23.8,-1.4],[22.4,-6],[17.6,-6.4],[17.4,-2],[20.4,1.3]]);c.fill();c.fillStyle='#150c08';c.beginPath();c.ellipse(21.4,-1.6,1.2,.8,.5,0,T);c.fill();c.beginPath();c.arc(4.2,2,1.35,0,T);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(4.6,2.5,.42,0,T);c.fill();
  c.fillStyle='#22140d';smooth(c,[[-4,7],[1,7.6],[6,4.4],[4.4,3.8],[-1,5]]);c.fill();
  c.strokeStyle='#e1000f';c.lineWidth=1.3;c.beginPath();c.moveTo(13,3);c.lineTo(12,-6.2);c.moveTo(12.4,-1);c.lineTo(-2,-3);c.lineTo(-1,5.6);c.stroke()}
 c.restore()};
})();
