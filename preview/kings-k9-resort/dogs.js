/* Dogs seen from above: a furry body bent along a spine, a head that looks around, trotting paws and a wagging tail. */
(function(){
const TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t;
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const C={black:[28,26,30],white:[246,242,234],red:[158,82,38],gold:[205,146,78],cream:[236,220,188],choc:[84,52,38],tan:[196,134,78],fawn:[212,178,132],grey:[118,114,112],slate:[150,148,152]};
/* coat(t,s): t runs 0 tail to 1 neck, s -1..1 across */
const K={
 collie:{len:78,wid:15,fur:9,ear:'half',tail:[44,7,'black','white'],leg:'white',head:15,muz:9,coat:(t,s)=>t>.86?'white':'black',face:(x,y)=>Math.abs(y)<.2||x>.62?'white':'black',earc:'black',collar:'#e23b2e'},
 jack:{len:52,wid:12,fur:3,ear:'half',tail:[22,4,'white','white'],leg:'white',head:12.5,muz:8,coat:(t,s,n)=>t<.24&&n>.35?'red':'white',face:(x,y)=>Math.abs(y)>.22&&x<.6?'red':'white',earc:'red',collar:'#7a3fb0'},
 jack2:{len:50,wid:12,fur:3,ear:'half',tail:[20,4,'white','white'],leg:'white',head:12.5,muz:8,coat:(t,s,n)=>t>.4&&t<.62&&s>-.1?'red':'white',face:(x,y)=>Math.abs(y)>.16&&x<.7?'red':'white',earc:'red',collar:'#2a78d0'},
 golden:{len:82,wid:18,fur:11,ear:'flop',tail:[48,9,'gold','cream'],leg:'gold',head:17,muz:11,coat:()=>'gold',face:()=>'gold',earc:'gold',collar:'#2458b8'},
 doodle:{len:74,wid:17,fur:9,ear:'flop',curl:1,tail:[40,8,'cream','cream'],leg:'cream',head:16.5,muz:10,coat:()=>'cream',face:()=>'cream',earc:'cream',collar:'#e23b2e'},
 choc:{len:78,wid:17,fur:10,ear:'flop',curl:1,tail:[38,8,'choc','choc'],leg:'choc',head:17,muz:10,coat:()=>'choc',face:()=>'choc',earc:'choc',collar:'#f2b632'},
 corgi:{len:60,wid:16,fur:6,ear:'prick',tail:[9,6,'tan','white'],leg:'white',head:14,muz:9,coat:(t,s,n)=>t>.84?'white':t<.7&&Math.abs(s)<.55?'black':'tan',face:(x,y)=>Math.abs(y)<.14||x>.72?'white':'tan',earc:'tan',collar:'#f2b632'},
 dach:{len:60,wid:10,fur:2.5,ear:'flop',tail:[28,3.4,'black','black'],leg:'tan',head:11,muz:9.5,coat:()=>'black',face:(x)=>x>.6?'tan':'black',earc:'black',collar:'#e23b2e'},
 dapple:{len:58,wid:10,fur:2.5,ear:'flop',tail:[26,3.4,'slate','slate'],leg:'tan',head:11,muz:9.5,coat:(t,s,n)=>n>.62?'choc':n>.3?'slate':'white',face:(x,y)=>x>.6?'tan':'slate',earc:'choc',collar:'#22a08a'},
 retr:{len:84,wid:16,fur:4,ear:'flop',tail:[44,5,'red','red'],leg:'red',head:16,muz:11,coat:()=>'red',face:()=>'red',earc:'red',collar:'#22a08a'},
 pug:{len:46,wid:15,fur:2.6,ear:'button',tail:[8,6,'fawn','fawn'],leg:'fawn',head:15,muz:4,coat:()=>'fawn',face:(x,y)=>x>.42?'black':'fawn',earc:'black',collar:'#e23b2e'},
 shag:{len:54,wid:14,fur:9,ear:'flop',curl:1,tail:[20,8,'grey','grey'],leg:'grey',head:14.5,muz:8,coat:(t,s,n)=>n>.72?'slate':'grey',face:()=>'grey',earc:'grey',collar:'#e85c9a'}
};
const Z=2.4; // sprite pixels per world unit
const halfW=(t,w)=>w*(t<.16?mix(.5,.95,Math.sin(t/.16*1.57)):t<.45?mix(.95,.8,(t-.16)/.29):t<.76?mix(.8,1.06,(t-.45)/.31):mix(1.06,.6,(t-.76)/.24));
function col(name,l,r){const c=C[name],n=(r()-.5)*22,dark=c[0]+c[1]+c[2]<140;l=dark?mix(l,1,.25)+(l>.95?.55:0):l;return`rgb(${cl(c[0]*l+n*(dark?.5:1),0,255)|0},${cl(c[1]*l+n*(dark?.5:1),0,255)|0},${cl(c[2]*l+n*(dark?.6:1),0,255)|0})`}
function hair(x,X,Y,a,L,curl,c,w){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(X,Y);if(curl)x.quadraticCurveTo(X+Math.cos(a+1.1)*L*.8,Y+Math.sin(a+1.1)*L*.8,X+Math.cos(a-.5)*L*.75,Y+Math.sin(a-.5)*L*.75);else x.quadraticCurveTo(X+Math.cos(a)*L*.5,Y+Math.sin(a)*L*.5,X+Math.cos(a+.18)*L,Y+Math.sin(a+.18)*L);x.stroke()}
const cache={};
function sprite(kind){if(cache[kind])return cache[kind];const k=K[kind],r=rng(kind.length*991+kind.charCodeAt(0)*77+kind.charCodeAt(1));const nz=[];for(let i=0;i<99;i++)nz.push(r());
 const noise=(t,s)=>{const X=t*6,Y=(s+1)*1.6,i=X|0,j=Y|0,f=X-i,g=Y-j,h=(a,b)=>nz[(a*13+b*7)%99];return mix(mix(h(i,j),h(i+1,j),f),mix(h(i,j+1),h(i+1,j+1),f),g)};
 const pad=16,L=k.len,W=k.wid,b=document.createElement('canvas');b.width=(L+pad*2)*Z;b.height=(W*2.3+pad*2)*Z;let x=b.getContext('2d');x.scale(Z,Z);x.translate(pad,b.height/Z/2);x.lineCap='round';
 const n=L*W*2.1|0,P=[];for(let i=0;i<n;i++){const s=(r()*2-1);P.push([r(),s])}P.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
 for(let i=0;i<=60;i++){const t=i/60;for(const s of[-.8,-.4,0,.4,.8]){x.fillStyle=col(k.coat(t,s,noise(t,s)),.72,r);x.beginPath();x.arc(t*L,s*halfW(t,W)*.8,W*.26,0,TAU);x.fill()}}
 for(const[t,s]of P){const h=halfW(t,W),l=1.12-.5*Math.pow(Math.abs(s),2.2)-(s>0?.13*s:0)+(r()-.5)*.2;hair(x,t*L,s*h,Math.PI-s*(k.fur>5?.75:.4),k.fur*(.55+r()*.7),k.curl&&r()<.8,col(k.coat(t,s,noise(t,s)),l,r),k.curl?1.3:.95)}
 // head
 const H=k.head,q=H+k.muz+14,hc=document.createElement('canvas');hc.width=hc.height=q*2*Z;x=hc.getContext('2d');x.scale(Z,Z);x.translate(q,q);x.lineCap='round';
 const inHead=(X,Y)=>{const a=(X/H)**2+(Y/(H*.86))**2<1,m=X>0&&X<H+k.muz&&Math.abs(Y)<mix(H*.68,H*.47,cl((X-H*.4)/(k.muz+H*.6),0,1));return a||m};
 const ear=(sg)=>{x.save();x.translate(H*.02,sg*H*.64);const c=k.earc;if(k.ear=='prick'){x.rotate(sg*.35);for(let i=0;i<150;i++){const u=r(),v=(r()-.5)*(1-u);hair(x,-2+v*H*.9,sg*u*H*.95,sg*1.5,3,0,col(c,.75+r()*.4,r),1)}x.fillStyle='#c98f7f';x.beginPath();x.moveTo(-H*.14,sg*2);x.lineTo(H*.16,sg*2);x.lineTo(0,sg*H*.6);x.fill()}
  else{const lx=k.ear=='flop'?H*.5:H*.36,ly=k.ear=='flop'?H*.62:H*.4,a0=k.ear=='flop'?sg*2.05:sg*1.7;x.rotate(a0-sg*1.57);for(let i=0;i<(k.ear=='flop'?330:190);i++){const a=r()*TAU,d=Math.sqrt(r());hair(x,Math.cos(a)*lx*d,sg*ly*.55+Math.sin(a)*ly*d,sg*1.57+(r()-.5)*.5,2+k.fur*.35,k.curl,col(c,(.62+r()*.34)*(C[c][0]>200?.92:1),r),1)}}x.restore()};
 x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=5*Z;ear(-1);ear(1);x.restore();
 const hs=[];for(let i=0;i<H*H*7;i++){const X=-H+r()*(2*H+k.muz),Y=(r()*2-1)*H*.9;if(inHead(X,Y))hs.push([X,Y])}
 for(const[X,Y]of hs){x.fillStyle=col(k.face(X/(H+k.muz),Y/H),.78,r);x.beginPath();x.arc(X,Y,1.7,0,TAU);x.fill()}
 for(const[X,Y]of hs){const e=Math.abs(Y)/(H*.86),l=1.14-.42*e*e-(Y>0?.08:0)-(X>H*.55&&Math.abs(Y)>H*.28?.12:0)+(r()-.5)*.18;hair(x,X,Y,Math.PI+Y/H*-1,1.6+k.fur*.34,k.curl&&r()<.7,col(k.face(X/(H+k.muz),Y/H),l,r),.9)}
 for(const sg of[-1,1]){x.fillStyle='#120d0c';x.beginPath();x.ellipse(H*.52,sg*H*.4,2.3,1.7,sg*.5,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(H*.58,sg*H*.4-.5,.6,0,TAU);x.fill()}
 x.fillStyle='#15100f';x.beginPath();x.ellipse(H+k.muz-1.5,0,2.6,3.3,0,0,TAU);x.fill();x.fillStyle='#ffffff88';x.beginPath();x.arc(H+k.muz-1.6,-1,.8,0,TAU);x.fill();
 return cache[kind]={k,b,hc,q,pad}}
class Dog{constructor(kind,x,y,a,sc){this.s=sprite(kind);this.k=this.s.k;this.kind=kind;this.sc=sc||1;this.x=x;this.y=y;this.a=a||0;this.b=this.a;this.v=0;this.ph=Math.random()*6;this.wag=Math.random()*6;this.look=0;this.lookT=0;this.happy=1;this.seed=Math.random()*99}
 /* x,y is the chest; a is the way the front points, b the way the back follows */
 step(dt,vx,vy,look){const sp=Math.hypot(vx,vy);this.v=sp;if(sp>6){let d=Math.atan2(vy,vx)-this.a;d=Math.atan2(Math.sin(d),Math.cos(d));this.a+=cl(d*Math.min(1,dt*9),-dt*7,dt*7)}
  this.x+=vx*dt;this.y+=vy*dt;let e=this.a-this.b;e=Math.atan2(Math.sin(e),Math.cos(e));this.b+=e*Math.min(1,dt*(1.4+sp/45));e=this.a-this.b;e=Math.atan2(Math.sin(e),Math.cos(e));if(Math.abs(e)>1.1)this.b=this.a-Math.sign(e)*1.1;
  this.ph+=dt*sp/(this.k.len*.105*this.sc);this.wag+=dt*(5+Math.min(sp,160)/14)*this.happy;this.lookT-=dt;if(look!=null)this.lookG=cl(look,-.95,.95);else if(this.lookT<0){this.lookT=.8+Math.random()*2.4;this.lookG=(Math.random()-.5)*1.5*(sp>90?.25:1)}this.look+=((this.lookG||0)-this.look)*Math.min(1,dt*5)}
 draw(x,sun){const k=this.k,s=this.s,S=this.sc,L=k.len,bl=L*.72,run=cl(this.v/150,0,1);x.save();x.translate(this.x,this.y);x.scale(S,S);
  const ca=Math.cos(this.a),sa=Math.sin(this.a),cb=Math.cos(this.b),sb=Math.sin(this.b),stretch=1+Math.sin(this.ph*2)*.035*run;
  const N=[ca*L*.28,sa*L*.28],R=[-cb*bl*stretch,-sb*bl*stretch],M=[-(ca+cb)*.5*bl*.42,-(sa+sb)*.5*bl*.42];
  const pt=t=>{const u=1-t;return[u*u*R[0]+2*u*t*(M[0]+(M[0]-(R[0]+N[0])/2)*.9)+t*t*N[0],u*u*R[1]+2*u*t*(M[1]+(M[1]-(R[1]+N[1])/2)*.9)+t*t*N[1]]};
  const sx=(sun||13)/S,sy=(sun||13)*.82/S;x.save();x.globalAlpha=.3;x.fillStyle='#0b1f08';x.lineCap='round';x.strokeStyle='#0b1f08';x.lineWidth=k.wid*1.8;x.lineJoin='round';const h=this.a+this.look,hx=N[0]+Math.cos(h)*k.head*.62,hy=N[1]+Math.sin(h)*k.head*.62;x.beginPath();x.moveTo(R[0]+sx,R[1]+sy);x.quadraticCurveTo(M[0]*1.3+sx,M[1]*1.3+sy,N[0]+sx,N[1]+sy);x.lineTo(hx+sx,hy+sy);x.stroke();x.restore();
  // paws
  const leg=(bx,by,an,off,sd)=>{const st=Math.sin(this.ph+off)*(k.wid*.95)*Math.min(1,this.v/60),px=bx+Math.cos(an)*(st+3)-Math.sin(an)*sd*k.wid*.8,py=by+Math.sin(an)*(st+3)+Math.cos(an)*sd*k.wid*.8;x.strokeStyle=`rgb(${C[k.leg].map(v=>v*.74|0)})`;x.lineWidth=k.wid*.46;x.lineCap='round';x.beginPath();x.moveTo(bx-Math.sin(an)*sd*k.wid*.5,by+Math.cos(an)*sd*k.wid*.5);x.lineTo(px,py);x.stroke();x.fillStyle=`rgb(${C[k.leg].map(v=>v*.93|0)})`;x.beginPath();x.ellipse(px,py,k.wid*.3,k.wid*.23,an,0,TAU);x.fill()};
  const f=pt(.84),r=pt(.13);leg(f[0],f[1],this.a,0,1);leg(f[0],f[1],this.a,Math.PI,-1);leg(r[0],r[1],this.b,Math.PI,1);leg(r[0],r[1],this.b,0,-1);
  // tail
  const[tl,tw,c1,c2]=k.tail,w=Math.sin(this.wag)*.55*this.happy,T=pt(.02);let X=T[0],Y=T[1],A=this.b+Math.PI;const seg=Math.max(6,tl/3|0);x.lineCap='round';for(let i=0;i<seg;i++){const u=i/seg,nA=A+w*(.3+u*1.1);const nx=X+Math.cos(nA)*tl/seg,ny=Y+Math.sin(nA)*tl/seg;for(let j=-2;j<=2;j++){const q=C[u>.68?c2:c1],l=1.02-Math.abs(j)*.12;x.strokeStyle=`rgb(${q.map(v=>Math.min(255,v*l+(q[0]<60?9:0))|0)})`;const tp=tl<12?1:u<.55?.72+u*.6:1.05-(u-.55)*1.75;x.lineWidth=Math.max(1.2,tw*.5*tp);const o=j*tw*.24*tp;x.beginPath();x.moveTo(X-Math.sin(nA)*o,Y+Math.cos(nA)*o);x.lineTo(nx-Math.sin(nA)*o+Math.cos(nA)*2,ny+Math.cos(nA)*o+Math.sin(nA)*2);x.stroke()}X=nx;Y=ny}
  // body, bent in slices
  const n=22,bw=s.b.width/Z,bh=s.b.height/Z,span=bw;let len=0,pp=pt(0);for(let i=1;i<=12;i++){const p=pt(i/12);len+=Math.hypot(p[0]-pp[0],p[1]-pp[1]);pp=p}
  const bend=Math.atan2(Math.sin(this.a-this.b),Math.cos(this.a-this.b));for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n,t0=(u0*span-s.pad)/L,t1=(u1*span-s.pad)/L,tm=(t0+t1)/2,p=pt(tm),a=pt(tm-.05),b=pt(tm+.05),an=Math.atan2(b[1]-a[1],b[0]-a[0]),wd=(t1-t0)*len,ov=.7+Math.min(3.4,Math.abs(bend)*3.6);x.save();x.translate(p[0],p[1]);x.rotate(an);x.drawImage(s.b,Math.max(0,u0*s.b.width-ov*Z),0,Math.min(s.b.width/n+ov*2*Z,s.b.width-Math.max(0,u0*s.b.width-ov*Z)),s.b.height,-wd/2-ov,-bh/2,wd+ov*2,bh);x.restore()}
  // collar and head
  const cp=pt(.985);x.strokeStyle=k.collar;x.lineWidth=4;x.lineCap='butt';x.beginPath();const nw=k.wid*.62+k.fur*.12;x.moveTo(cp[0]-Math.sin(this.a)*-nw,cp[1]+Math.cos(this.a)*-nw);x.quadraticCurveTo(cp[0]+ca*4,cp[1]+sa*4,cp[0]-Math.sin(this.a)*nw,cp[1]+Math.cos(this.a)*nw);x.stroke();
  x.translate(hx,hy);x.rotate(h);if(this.v>95||this.pant){x.fillStyle='#e8737f';x.beginPath();x.ellipse(k.head+k.muz+.5,1.5,4.2,2.6,.15,0,TAU);x.fill()}x.drawImage(s.hc,-s.q,-s.q,s.q*2,s.q*2);x.restore()}
}
window.Dogs={Dog,kinds:Object.keys(K),K};
})();
