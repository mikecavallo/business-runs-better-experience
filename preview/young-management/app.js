(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('.inert').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const bg=$('.burger'),nv=$('#nav'),menu=o=>{nv.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu'};bg.onclick=()=>menu(!nv.classList.contains('open'));nv.addEventListener('click',e=>{if(e.target.closest('a:not(.inert)'))menu(false)});addEventListener('keydown',e=>{if(e.key=='Escape'&&nv.classList.contains('open')){menu(false);bg.focus()}});
new IntersectionObserver(([e])=>$('.phonebar').classList.toggle('on',!e.isIntersecting)).observe($('.hero'));

/* the apartment: traced from the Stonehenge Place floor plan. Units are feet (28.4 px of the scan = 1 ft) */
const U=28.4,X=10/U,N=6/U;
const PL={p2:{o:[[40,24],[518,24],[518,112],[738,112],[738,328],[1066,328],[1066,980],[40,980]],
 ext:[[40,24,518,24],[518,24,518,112],[518,112,738,112],[738,112,738,328],[738,328,1066,328],[1066,328,1066,980],[40,980,1066,980],[40,24,40,578],[40,662,40,980]],
 int:[[398,24,398,80],[398,155,398,333],[398,213,520,213],[520,112,520,225],[520,280,520,308],[398,308,550,308],[625,308,738,308],[40,333,130,333],[202,333,325,333],[372,333,398,333],[297,333,297,495],[222,495,352,495],[352,495,352,558],[222,495,222,558],[40,558,222,558],[40,682,270,682],[328,682,355,682],[240,682,240,815],[240,885,240,980],[240,745,355,745],[356,682,356,787],[40,787,70,787],[212,787,270,787],[328,787,355,787],[740,328,740,648],[740,648,772,648],[838,648,935,648],[1018,648,1066,648],[880,648,880,676],[880,743,880,772],[922,648,922,772],[775,772,805,772],[852,772,1066,772],[777,772,777,975]],
 carpet:[[40,24,398,333],[398,24,518,213],[740,328,1066,648],[922,648,1066,772]],stone:[[520,112,738,308],[398,213,520,308]],
 fix:[['counter',45,388,110,555,2.8,'sink2'],['tub',212,337,293,491,1.6],['toilet',145,498,200,555,1.5],['round',55,692,135,772,4.4],['unit',150,698,222,766,4.4],['wash',55,895,142,975,3],['wash',146,895,233,975,3],['fridge',246,902,340,975,4.4],['counter',350,926,421,975,3],['stove',421,920,501,975,3],['counter',501,926,563,975,3],['counter',359,688,543,787,3.3,'sinkh'],['counter',782,913,902,975,2.8,'sink'],['toilet',930,914,982,975,1.5],['tub',990,777,1061,930,1.6],['counter',227,499,347,532,2.5]],
 lab:[['Living',620,640],['Bedroom',905,612],['Bedroom',215,300],['Balcony',628,215],['Kitchen',430,852],['Dining',670,962],['Laundry',142,848]],door:[40,578,662,1],
 set:[['rug',540,480,1],['couch',692,480,1,0],['tv',322,415,1],['coffee',545,480,1],['armchair',450,362,0],['dining',668,868,0],['queen',143,175,1,1],['dresser',290,48,0],['twin',1008,424,0],['desk',805,362,0],['shelf',1045,585,1],['dog',640,350,0]]},
p1:{o:[[262,48],[783,48],[783,1010],[45,1010],[45,157],[262,157]],
 ext:[[262,48,783,48],[262,48,262,157],[45,157,262,157],[45,157,45,1010],[45,1010,783,1010],[783,48,783,595],[783,680,783,1010]],
 int:[[416,48,416,105],[416,185,416,398],[262,244,418,244],[263,157,263,260],[263,330,263,347],[45,347,155,347],[250,347,418,347],[367,347,367,550],[367,398,436,398],[505,398,660,398],[735,398,783,398],[645,398,645,410],[645,478,645,550],[367,550,648,550],[738,398,738,410],[738,485,738,498],[738,498,783,498],[520,706,520,817],[520,780,588,780],[588,702,588,842],[590,922,590,1010],[588,702,783,702],[575,815,620,815],[757,815,783,815]],
 carpet:[[416,48,783,398],[262,48,416,244]],stone:[[45,157,262,347],[262,244,416,347]],
 fix:[['tub',371,402,447,546,1.6],['toilet',488,488,540,547,1.5],['counter',570,484,641,547,2.8,'sink'],['unit',608,716,676,784,4.4],['round',690,712,770,792,4.4],['counter',266,953,340,1005,3],['stove',340,948,421,1005,3],['counter',421,953,492,1005,3],['fridge',494,915,586,1005,4.4],['wash',603,922,690,1005,3],['wash',693,918,779,1005,3],['counter',293,706,517,817,3.3,'sinkh']],
 lab:[['Living',215,650],['Bedroom',525,330],['Balcony',152,255],['Kitchen',400,890],['Dining',160,975],['Laundry',690,875]],door:[783,595,680,-1],
 set:[['rug',215,500,1],['couch',93,500,1,1],['tv',340,450,1],['coffee',208,500,1],['armchair',235,655,0],['dining',160,860,0],['queen',680,185,1,0],['dresser',560,76,0],['shelf',610,378,0],['dog',95,668,0]]}};
for(const k in PL){const p=PL[k],f=v=>v/U;p.o=p.o.map(a=>a.map(f));p.W=[];for(const[s,t]of[[p.ext,X],[p.int,N]])for(const w of s){const[a,b,c,d]=w.map(f);p.W.push([Math.min(a,c)-t/2,Math.min(b,d)-t/2,Math.max(a,c)+t/2,Math.max(b,d)+t/2])}
 p.fix=p.fix.map(a=>[a[0],f(a[1]),f(a[2]),f(a[3]),f(a[4]),a[5],a[6]]);for(const n of['carpet','stone'])p[n]=p[n].map(a=>a.map(f));p.lab=p.lab.map(a=>[a[0],f(a[1]),f(a[2])]);p.door=[f(p.door[0]),f(p.door[1]),f(p.door[2]),p.door[3]];p.set=p.set.map(a=>[a[0],f(a[1]),f(a[2]),a[3],a[4]]);const xs=p.o.map(a=>a[0]),ys=p.o.map(a=>a[1]);p.b=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
 // walls in short lengths, so nearer things always cover farther ones
 p.seg=[];for(const w of p.W){const L=w[2]-w[0]>w[3]-w[1],n=Math.max(1,Math.ceil((L?w[2]-w[0]:w[3]-w[1])/2.2));for(let i=0;i<n;i++)p.seg.push(L?[w[0]+(w[2]-w[0])*i/n,w[1],w[0]+(w[2]-w[0])*(i+1)/n,w[3],i==0,i==n-1,1]:[w[0],w[1]+(w[3]-w[1])*i/n,w[2],w[1]+(w[3]-w[1])*(i+1)/n,i==0,i==n-1,0])}}
const KIND={couch:['Couch',7,3],armchair:['Armchair',3,3],coffee:['Coffee table',4,2],tv:['TV stand',5,1.5],rug:['Rug',8,5],dining:['Dining table',5.5,5.5],queen:['Queen bed',5,80/12],twin:['Twin bed',3.25,6.25],dresser:['Dresser',5,1.5],desk:['Desk',4,2],shelf:['Bookcase',3,1],dog:['Dog bed',2.5,2]};
const cv=$('#plan'),c=cv.getContext('2d'),fl=document.createElement('canvas'),fc=fl.getContext('2d');
let P=PL.p2,W=0,Hh=0,K=1,S=10,ox=0,oy=0,cx=0,cy=0,items=[],sel=null,drag=null,raf=0,last=0,px=0,py=0,tx=0,ty=0,vis=true;
const CAM=38,WH=4.4;const pr=(x,y,z)=>{const k=CAM/(CAM-z);return[ox+(cx+(x-cx)*k)*S,oy+(cy+(y-cy)*k)*S]};
const rnd=s=>{s=Math.sin(s*127.1)*43758.5453;return s-Math.floor(s)};
function size(){const r=cv.getBoundingClientRect();W=r.width;Hh=r.height;K=Math.min(devicePixelRatio||1,2);if(W*Hh*K*K>2.2e6)K=Math.sqrt(2.2e6/(W*Hh));cv.width=W*K;cv.height=Hh*K;const small=W<600,b=P.b,m=CAM/(CAM-WH),top=small?52:6;S=Math.min((W-8)/((b[2]-b[0]+.4)*m),(Hh-top-6)/((b[3]-b[1]+.4)*m));ox=W/2-(b[0]+b[2])/2*S;if(!small&&P==PL.p1)ox=Math.max(ox-(W-(b[2]-b[0])*m*S)/2+4,(b[2]-b[0])/2*m*S+4-(b[0]+b[2])/2*S);oy=top+(Hh-top)/2-(b[1]+b[3])/2*S;floor()}
function floor(){fl.width=cv.width;fl.height=cv.height;const f=fc;f.setTransform(K,0,0,K,0,0);f.clearRect(0,0,W,Hh);const p=(x,y)=>[ox+x*S,oy+y*S],path=()=>{f.beginPath();P.o.forEach((a,i)=>f[i?'lineTo':'moveTo'](...p(...a)));f.closePath()};
 f.save();f.shadowColor='rgba(3,14,44,.55)';f.shadowBlur=S*2.4*K;f.shadowOffsetY=S*.9*K;path();f.fillStyle='#b98d62';f.fill();f.restore();f.save();path();f.clip();
 const b=P.b,pw=.62;for(let r=0,y=b[1];y<b[3]+1;y+=pw,r++){let x=b[0]-rnd(r)*4,i=0;while(x<b[2]+1){const L=3.4+rnd(r*7+i)*1.4,v=rnd(r*31+i*17),l=56+v*11;f.fillStyle=`hsl(${28+v*7} ${27+v*10}% ${l}%)`;const a=p(x,y);f.fillRect(a[0],a[1],L*S+.5,pw*S+.5);if(S>12){f.strokeStyle=`hsla(26,30%,${l-13}%,.4)`;f.lineWidth=.7;f.beginPath();for(let g=0;g<2;g++){const yy=a[1]+pw*S*(.25+.45*g+rnd(i+g+r)*.12);f.moveTo(a[0]+L*S*rnd(i*3+g)*.4,yy);f.lineTo(a[0]+L*S*(.6+.4*rnd(i+g*5)),yy+1)}f.stroke()}f.fillStyle='rgba(70,42,20,.3)';f.fillRect(a[0],a[1],.9,pw*S);x+=L;i++}f.fillStyle='rgba(70,42,20,.24)';const a=p(b[0],y);f.fillRect(a[0],a[1],(b[2]-b[0])*S,.8)}
 for(const[n,col]of[['carpet','#d9d5cf'],['stone','#aab2bf']])for(const r of P[n]){const a=p(r[0],r[1]);f.fillStyle=col;f.fillRect(a[0],a[1],(r[2]-r[0])*S,(r[3]-r[1])*S);const n2=(r[2]-r[0])*(r[3]-r[1])*(S>12?16:8);for(let i=0;i<n2;i++){f.fillStyle=i&1?'rgba(255,255,255,.35)':'rgba(60,60,80,.10)';f.fillRect(a[0]+rnd(i+r[0])*(r[2]-r[0])*S,a[1]+rnd(i*1.7+r[1])*(r[3]-r[1])*S,1.4,1.4)}}
 f.fillStyle='rgba(24,20,50,.2)';for(const w of P.W){f.beginPath();const s=1.15,[x0,y0,x1,y1]=w;[[x0,y0],[x1,y0],[x1+s,y0+s],[x1+s,y1+s],[x0+s,y1+s],[x0,y1]].forEach((a,i)=>f[i?'lineTo':'moveTo'](...p(...a)));f.closePath();f.fill()}
 f.restore();
 const d=P.door,h=d[2]-d[1];f.strokeStyle='#fdf09a';f.lineWidth=Math.max(1.5,S*.12);f.beginPath();const a=p(d[0],d[1]);f.moveTo(...a);f.lineTo(a[0]+d[3]*h*S,a[1]);f.stroke();f.lineWidth=1;f.setLineDash([3,4]);f.beginPath();f.arc(a[0],a[1],h*S,d[3]>0?0:Math.PI/2,d[3]>0?Math.PI/2:Math.PI);f.stroke();f.setLineDash([]);
 const fs=Math.max(10,S*.78);f.font=`600 ${fs}px Gabarito, sans-serif`;f.textAlign='center';f.fillStyle='rgba(20,22,50,.75)';for(const l of P.lab)f.fillText(l[0],...p(l[1],l[2]))}
const poly=(pts,col)=>{c.beginPath();pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.fillStyle=col;c.fill()};
const sh=(h,s,l,d)=>`hsl(${h} ${s}% ${Math.max(0,Math.min(100,l+d))}%)`;
function box(x0,y0,x1,y1,z0,z1,h,s,l,r=0,topL=0){const a=pr(x0,y0,z1),b=pr(x1,y1,z1),A=pr(x0,y0,z0),B=pr(x1,y1,z0);
 if(x0>cx)poly([[A[0],A[1]],[a[0],a[1]],[a[0],b[1]],[A[0],B[1]]],sh(h,s,l,-6));if(x1<cx)poly([[B[0],A[1]],[b[0],a[1]],[b[0],b[1]],[B[0],B[1]]],sh(h,s,l,-20));if(y0>cy)poly([[A[0],A[1]],[a[0],a[1]],[b[0],a[1]],[B[0],A[1]]],sh(h,s,l,-10));if(y1<cy)poly([[A[0],B[1]],[a[0],b[1]],[b[0],b[1]],[B[0],B[1]]],sh(h,s,l,-24));
 c.fillStyle=sh(h,s,l,topL);c.beginPath();if(r)c.roundRect(a[0],a[1],b[0]-a[0],b[1]-a[1],r*S);else c.rect(a[0],a[1],b[0]-a[0]+.4,b[1]-a[1]+.4);c.fill()}
const flat=(x0,y0,x1,y1,z,col,r=0)=>{const a=pr(x0,y0,z),b=pr(x1,y1,z);c.fillStyle=col;c.beginPath();c.roundRect(a[0],a[1],b[0]-a[0],b[1]-a[1],r*S);c.fill()};
const disc=(x,y,r,z,col)=>{const a=pr(x,y,z);c.fillStyle=col;c.beginPath();c.arc(a[0],a[1],r*S*CAM/(CAM-z),0,7);c.fill()};
function fixture(f){const[k,x0,y0,x1,y1,z,e]=f,mx=(x0+x1)/2,my=(y0+y1)/2;
 if(k=='counter'){box(x0,y0,x1,y1,0,z-.15,222,10,34);box(x0-.05,y0-.05,x1+.05,y1+.05,z-.15,z,215,9,66,.05,4);const s=(a,b,r=.55)=>{disc(a,b,r,z,'#f4f7fb');disc(a,b,r*.72,z,'#cfd8e4');disc(a,b,.08,z,'#7c879a')};if(e=='sink')s(mx,my);if(e=='sink2'){s(mx,y0+1.45);s(mx,y1-1.45)}if(e=='sinkh'){flat(mx-.3,y0+1.6,mx+.95,y1-.35,z,'#d7dee8',.12);flat(mx+1.05,y0+1.6,mx+2.3,y1-.35,z,'#d7dee8',.12)}}
 else if(k=='tub'){box(x0,y0,x1,y1,0,z,210,20,94,.12);flat(x0+.3,y0+.35,x1-.3,y1-.35,z,'#cfdcec',.6);flat(x0+.5,y0+.6,x1-.5,y1-.6,z-.6,'#e6eef8',.5)}
 else if(k=='toilet'){box(x0,y1-.65,x1,y1,0,2.2,210,15,95,.1);const a=pr(mx,my-.2,z);c.fillStyle='#f3f6fb';c.beginPath();c.ellipse(a[0],a[1],.62*S,.82*S,0,0,7);c.fill();c.fillStyle='#c9d6e6';c.beginPath();c.ellipse(a[0],a[1],.4*S,.55*S,0,0,7);c.fill()}
 else if(k=='round'){for(let i=0;i<=6;i++)disc(mx,my,(x1-x0)/2*.86,z*i/6,i==6?'#dfe5ee':'#9aa6b8');disc(mx,my,.3,z,'#8996aa')}
 else if(k=='stove'){box(x0,y0,x1,y1,0,z,220,6,74,.05);flat(x0+.12,y0+.2,x1-.12,y1-.15,z,'#20283a',.08);for(const[a,b]of[[.28,.33],[.72,.33],[.28,.72],[.72,.72]]){disc(x0+(x1-x0)*a,y0+(y1-y0)*b,.36,z,'#4b566c');disc(x0+(x1-x0)*a,y0+(y1-y0)*b,.24,z,'#20283a')}}
 else if(k=='fridge'){box(x0,y0,x1,y1,0,z,216,8,72,.06,6);flat(x0+.15,y0+.08,x1-.15,y0+.22,z,'#8a94a6')}
 else{box(x0,y0,x1,y1,0,z,214,14,k=='unit'?72:90,.08,2);if(k=='wash'){flat(x0+.25,y0+.45,x1-.25,y1-.25,z,'#c9d5e6',.2);flat(x0+.4,y0+.12,x1-.4,y0+.3,z,'#8fa0bb')}}}
const COL={couch:[12,72,56],armchair:[44,82,58],coffee:[26,38,42],tv:[24,34,34],rug:[222,45,40],dining:[28,44,48],queen:[205,40,70],twin:[158,34,58],dresser:[26,40,46],desk:[30,42,56],shelf:[24,36,38],dog:[345,42,58]};
// each piece is drawn in its own frame, back along the top, then turned
function piece(i){const w=i.w,d=i.d,z=i.z||0,R=i.r,[h,s,l]=COL[i.k],bad=i.bad;const T=(x0,y0,x1,y1)=>{let a=[x0-w/2,y0-d/2,x1-w/2,y1-d/2];for(let k=0;k<R;k++)a=[-a[3],a[0],-a[1],a[2]];return[i.x+a[0],i.y+a[1],i.x+a[2],i.y+a[3]]};
 const F=(x0,y0,x1,y1,zz,col,r=0)=>flat(...T(x0,y0,x1,y1),z+zz,col,r);
 if(i.k=='rug'){F(0,0,w,d,.05,bad?'#c96a5a':'#1f3f8f',.1);F(.35,.35,w-.35,d-.35,.05,bad?'#d98a7c':'#f3ead0',.05);F(.55,.55,w-.55,d-.55,.05,bad?'#c96a5a':'#2b55b4',.05);for(let k=0;k<5;k++)F(1+(w-2)*k/5+.1,d/2-.5,1+(w-2)*(k+1)/5-.1,d/2+.5,.05,'#f3ead0',.45);return}
 const parts=[],add=(...a)=>parts.push(a);
 if(i.k=='couch'||i.k=='armchair'){add(0,0,w,d,0,1.1);const n=i.k=='couch'?Math.max(2,Math.round((w-1.2)/2)):1,q=(w-1.2)/n;for(let k=0;k<n;k++)add(.63+q*k,.75,.57+q*(k+1),d-.05,1.1,1.6,h,s,l+7,.2,4);add(0,0,.6,d,1.1,2);add(w-.6,0,w,d,1.1,2);add(0,0,w,.75,1.1,2.7)}
 else if(i.k=='queen'||i.k=='twin'){add(0,0,w,d,0,1,26,35,38,.05);add(.08,.3,w-.08,d-.08,1,1.9,40,20,94,.2,2);const n=i.k=='queen'?2:1,q=(w-.5)/n;for(let k=0;k<n;k++)add(.25+q*k+.12,.5,.25+q*(k+1)-.12,1.75,1.9,2.25,45,30,97,.3,1);add(.03,2.3,w-.03,d-.02,1.9,2.05,h,s,l,.15,2);add(.03,2.3,w-.03,2.95,2.05,2.12,h,s,l+14,.1,2);add(0,0,w,.3,1,3.2,26,38,44,.05)}
 else if(i.k=='dining'){for(const a of[[w/2-.75,0,w/2+.75,1.4],[w/2-.75,d-1.4,w/2+.75,d],[0,d/2-.75,1.4,d/2+.75],[w-1.4,d/2-.75,w,d/2+.75]])add(...a,0,1.5,205,34,50,.25,4)}
 else if(i.k=='tv'){add(0,0,w,d,0,1.7);add(w*.1,d*.35,w*.9,d*.35+.18,1.7,4.2,222,20,13,.02,6)}
 else if(i.k=='desk'){add(0,0,w,d,0,2.5,h,s,l,.06);add(w/2-.6,d-.8,w/2+.6,d-.35,2.5,2.56,220,10,88,.05);add(w/2-.8,.2,w/2+.8,.45,2.5,3.6,220,15,20,.03)}
 else if(i.k=='shelf')add(0,0,w,d,0,4.2,h,s,l,.04);
 else if(i.k=='dog')add(0,0,w,d,0,.7,h,s,l,.5);
 else add(0,0,w,d,0,i.k=='coffee'?1.4:2.8,h,s,l,.08);
 for(const[x0,y0,x1,y1,z0,z1,hh=h,ss=s,ll=l,r=.12,t=3]of parts)box(...T(x0,y0,x1,y1),z+z0,z+z1,bad?6:hh,bad?62:ss,bad?Math.min(74,ll+8):ll,r,t);
 if(i.k=='dining'){const rr=Math.min(w,d)/2-.95;for(let k=0;k<4;k++)disc(i.x,i.y,rr,z+2.2+k*.1,bad?'#e0806f':k==3?'#b9824f':'#7d5230');disc(i.x,i.y,rr*.86,z+2.5,bad?'#e89484':'#c58f5c');disc(i.x,i.y,.42,z+2.7,'#fdf09a');disc(i.x,i.y,.24,z+2.9,'#4f8a48')}
 if(i.k=='dog'){F(.35,.3,w-.35,d-.3,.7,'#f0d9dc',.4);F(.7,.7,w-.75,d-.55,1.1,'#7a4a2a',.45);F(w-1.15,.62,w-.55,1.15,1.35,'#8d5a35',.25);F(w-1.2,.5,w-1,.8,1.4,'#4d2d17',.1);F(w-.72,.5,w-.52,.8,1.4,'#4d2d17',.1)}
 if(i.k=='dresser')for(let k=1;k<3;k++)F(w*k/3-.02,.1,w*k/3+.02,d-.1,2.8,'rgba(40,20,5,.4)')}
const rect=(i,x=i.x,y=i.y)=>{const o=i.r&1,a=(o?i.d:i.w)/2,b=(o?i.w:i.d)/2;return[x-a,y-b,x+a,y+b]};
const hit=(a,b,e=.02)=>a[0]<b[2]-e&&a[2]>b[0]+e&&a[1]<b[3]-e&&a[3]>b[1]+e;
const inside=(x,y)=>{let r=false;const o=P.o;for(let i=0,j=o.length-1;i<o.length;j=i++)if((o[i][1]>y)!=(o[j][1]>y)&&x<(o[j][0]-o[i][0])*(y-o[i][1])/(o[j][1]-o[i][1])+o[i][0])r=!r;return r};
function blocked(i,x=i.x,y=i.y){const r=rect(i,x,y);if(![[r[0],r[1]],[r[2],r[1]],[r[0],r[3]],[r[2],r[3]]].every(p=>inside(...p)))return'the wall';for(const w of P.W)if(hit(r,w))return'the wall';for(const f of P.fix)if(hit(r,f.slice(1,5)))return f[0]=='counter'?'the counter':'what is built in';if(i.k!='rug')for(const o of items)if(o!=i&&o.k!='rug'&&!o.fly&&hit(r,rect(o)))return'the '+KIND[o.k][0].toLowerCase();return''}
const ft=v=>{let n=Math.round(v*12);const f=Math.floor(n/12);n%=12;return(f?f+' ft':'')+(f&&n?' ':'')+(n||!f?n+' in':'')};
function gaps(i){const r=rect(i),mx=(r[0]+r[2])/2,my=(r[1]+r[3])/2,O=[...P.W,...P.fix.map(f=>f.slice(1,5)),...(i.k=='rug'?[]:items.filter(o=>o!=i&&o.k!='rug'&&!o.fly).map(o=>rect(o)))];let L=1e3,R=1e3,T=1e3,B=1e3;for(const o of O){if(o[1]<my&&o[3]>my){if(o[2]<=r[0]+.05)L=Math.min(L,r[0]-o[2]);if(o[0]>=r[2]-.05)R=Math.min(R,o[0]-r[2])}if(o[0]<mx&&o[2]>mx){if(o[3]<=r[1]+.05)T=Math.min(T,r[1]-o[3]);if(o[1]>=r[3]-.05)B=Math.min(B,o[1]-r[3])}}return[[r[0],my,-1,0,L],[r[2],my,1,0,R],[mx,r[1],0,-1,T],[mx,r[3],0,1,B]]}
function tape(i){const z=(i.z||0)+.2,small=W<600,fs=small?11:14;c.font=`650 ${fs}px Gabarito, sans-serif`;c.textAlign='center';c.textBaseline='middle';const todo=[];for(const[x,y,dx,dy,g]of gaps(i)){if(g>40||g<.25)continue;const a=pr(x,y,z),b=pr(x+dx*g,y+dy*g,z);c.strokeStyle='#0d1b38';c.lineWidth=small?3.5:5;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();c.strokeStyle='#ffe23f';c.lineWidth=small?1.8:2.6;c.beginPath();c.moveTo(...a);c.lineTo(...b);const t=small?4:6;c.moveTo(b[0]-dy*t,b[1]-dx*t);c.lineTo(b[0]+dy*t,b[1]+dx*t);c.stroke();const L=Math.hypot(b[0]-a[0],b[1]-a[1]),s=ft(g),w=c.measureText(s).width+10;if(dx?L>w+4:L>fs+8)todo.push([s,(a[0]+b[0])/2,(a[1]+b[1])/2,w])}
 for(const[s,x,y,w]of todo){c.fillStyle='#ffe23f';c.beginPath();c.roundRect(x-w/2,y-fs*.75,w,fs*1.5,4);c.fill();c.fillStyle='#0d1b38';c.fillText(s,x,y+1)}c.textBaseline='alphabetic'}
function wall(s){const[x0,y0,x1,y1,st,en,hz]=s,a=pr(x0,y0,WH),b=pr(x1,y1,WH),A=pr(x0,y0,0),B=pr(x1,y1,0),e=.5;
 if((hz?st:1)&&x0>cx)poly([[A[0],A[1]-e],[a[0],a[1]-e],[a[0],b[1]+e],[A[0],B[1]+e]],'#eef2f9');if((hz?en:1)&&x1<cx)poly([[B[0],A[1]-e],[b[0],a[1]-e],[b[0],b[1]+e],[B[0],B[1]+e]],'#c3cee2');if((hz?1:st)&&y0>cy)poly([[A[0]-e,A[1]],[a[0]-e,a[1]],[b[0]+e,a[1]],[B[0]+e,A[1]]],'#dfe6f3');if((hz?1:en)&&y1<cy)poly([[A[0]-e,B[1]],[a[0]-e,b[1]],[b[0]+e,b[1]],[B[0]+e,B[1]]],'#b2bfd8');
 c.fillStyle='#fdf09a';c.fillRect(a[0]-.3,a[1]-.3,b[0]-a[0]+.6,b[1]-a[1]+.6)}
function draw(){c.setTransform(K,0,0,K,0,0);c.clearRect(0,0,W,Hh);c.drawImage(fl,0,0,W,Hh);const b=P.b;cx=(b[0]+b[2])/2+px*3;cy=(b[1]+b[3])/2+py*3;
 c.fillStyle='rgba(24,20,50,.24)';for(const i of items){if(i.k=='rug'&&!i.z)continue;const r=rect(i),z=i.z||0,s=.55+z*.7,o=z?s*.6:0;c.beginPath();[[r[0]+o,r[1]+o],[r[2],r[1]+o],[r[2]+s,r[1]+s],[r[2]+s,r[3]+s],[r[0]+s,r[3]+s],[r[0]+o,r[3]]].forEach((a,k)=>c[k?'lineTo':'moveTo'](ox+a[0]*S,oy+a[1]*S));c.closePath();c.fill()}
 for(const i of items)if(i.k=='rug'&&!i.z)piece(i);
 const L=[],near=(x0,y0,x1,y1)=>Math.hypot(Math.max(x0-cx,0,cx-x1),Math.max(y0-cy,0,cy-y1));
 for(const s of P.seg)L.push([near(s[0],s[1],s[2],s[3]),0,s]);for(const f of P.fix)L.push([near(f[1],f[2],f[3],f[4]),1,f]);for(const i of items){if((i.k=='rug'&&!i.z)||i.z>.3)continue;L.push([near(...rect(i)),2,i])}
 L.sort((a,b)=>b[0]-a[0]);for(const[,k,o]of L){if(k==1)fixture(o);else if(k==2)piece(o);else wall(o)}
 for(const i of items)if(i.z>.3)piece(i);
 if(sel&&items.includes(sel)&&!sel.fly){const r=rect(sel),z=(sel.z||0)+.1,a=pr(r[0]-.12,r[1]-.12,z),d=pr(r[2]+.12,r[3]+.12,z);c.strokeStyle=sel.bad?'#ff6a45':'#ffe23f';c.lineWidth=2.4;c.beginPath();c.roundRect(a[0],a[1],d[0]-a[0],d[1]-a[1],5);c.stroke();if(!sel.bad)tape(sel)}}
const V=$('#verdict'),SB=$('#sel');function say(){if(!sel){SB.classList.add('none');V.classList.remove('bad');V.textContent=items.length?'Pick a piece in the plan to measure around it.':'Add a piece of furniture, then drag it where you want it.';return}SB.classList.remove('none');const n=KIND[sel.k][0];V.classList.toggle('bad',!!sel.bad);if(sel.bad)V.textContent=`${n} doesn’t fit there: ${sel.bad} is in the way.`;else if(sel.path)V.textContent=`${n} coming through.`;else{const g=gaps(sel).map(a=>a[4]).filter(v=>v<40&&v>=.25),m=g.length?Math.min(...g):0;V.textContent=`${n} fits.`+(m?` Tightest gap: ${ft(m)}.`:'')}$('#ow').textContent=ft(sel.w);$('#od').textContent=ft(sel.d)}
function frame(now){raf=0;const dt=Math.min(.05,(now-last)/1000||.016);last=now;let live=false;const e=1-Math.exp(-dt*9);if(Math.abs(tx-px)+Math.abs(ty-py)>.003){px+=(tx-px)*e*.6;py+=(ty-py)*e*.6;live=true}
 for(const i of items){if(i.path){live=true;i.t+=dt/i.dur;const n=i.path.length-1,u=Math.min(1,i.t),v=(u<.5?2*u*u:1-2*(1-u)*(1-u))*n,k=Math.min(n-1,Math.floor(v)),f=v-k,a=i.path[k],b=i.path[k+1];i.x=a[0]+(b[0]-a[0])*f;i.y=a[1]+(b[1]-a[1])*f;if(i.t>=1){i.path=null;i.fly=false;i.tz=0;say()}}
  if(i.wait>0){i.wait-=dt;live=true;if(i.wait<=0){i.tz=0;i.fly=false}continue}
  const t=i.tz||0;if(Math.abs((i.z||0)-t)>.01){i.z=(i.z||0)+(t-(i.z||0))*e;live=true}else i.z=t;
  if(i.bx!=null){i.x+=(i.bx-i.x)*Math.min(1,e*1.3);i.y+=(i.by-i.y)*Math.min(1,e*1.3);live=true;if(Math.hypot(i.bx-i.x,i.by-i.y)<.03){i.x=i.bx;i.y=i.by;i.bx=null;i.bad='';say()}}}
 draw();if(live&&vis)raf=requestAnimationFrame(frame)}
const go=()=>{if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(frame)}};
const make=(k,x,y,r=0,f=0)=>({k,w:KIND[k][1],d:KIND[k][2],x,y,r:r?(f?3:1):0,z:0,tz:0});
function settle(i,x=i.x,y=i.y){if(!blocked(i,x,y))return[x,y];for(let r=.25;r<34;r+=.25)for(let k=0,n=Math.ceil(r*14);k<n;k++){const a=k/n*6.283,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if(!blocked(i,X,Y))return[X,Y]}return null}
function stop(){for(const i of items){if(i.path){[i.x,i.y]=i.path.at(-1);i.path=null}if(i.bx!=null){i.x=i.bx;i.y=i.by;i.bx=null;i.bad=''}i.fly=false;i.wait=0;i.tz=0}}
function add(k){stop();const mid=P==PL.p2?[545,520]:[210,560],i=make(k,mid[0]/U,mid[1]/U);let s=settle(i);if(!s){i.r=1;s=settle(i)}if(!s){sel=null;say();V.textContent=`No room left for the ${KIND[k][0].toLowerCase()}.`;go();return}[i.x,i.y]=s;items.push(i);sel=i;if(!calm)i.z=5;say();go()}
function movein(){sel=null;items=P.set.map((s,n)=>{const i=make(...s);if(!calm){i.z=i.tz=9;i.fly=true;i.wait=.05+n*.13}return i});say();go()}
function first(){const p2=P==PL.p2,s=P.set.find(a=>a[0]=='couch'),i=make('couch',s[1],s[2],1,s[4]);items=[i];sel=i;const pts=(p2?[[85,620],[330,625],[540,600],[600,470],[520,480]]:[[720,628],[430,628],[230,610],[170,520],[210,500]]).map(a=>[a[0]/U,a[1]/U]);if(calm)[i.x,i.y]=pts.at(-1);else{i.path=pts;i.t=0;i.dur=2.6;i.fly=true;i.z=i.tz=1.6;[i.x,i.y]=pts[0]}say();go()}
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left-ox)/S,(e.clientY-r.top-oy)/S]};
const pick=(x,y,m=0)=>{const k=CAM/(CAM-1.4),X=cx+(x-cx)/k,Y=cy+(y-cy)/k;for(const g of[0,m])for(const rug of[false,true])for(let n=items.length-1;n>=0;n--){const i=items[n];if((i.k=='rug')!=rug)continue;const r=rect(i);if((X>r[0]-g&&X<r[2]+g&&Y>r[1]-g&&Y<r[3]+g)||(x>r[0]-g&&x<r[2]+g&&y>r[1]-g&&y<r[3]+g))return i}return null};
cv.addEventListener('touchstart',e=>{if(e.touches.length==1&&pick(...at(e.touches[0]),.6))e.preventDefault()},{passive:false});
cv.addEventListener('pointerdown',e=>{const p=at(e),i=pick(...p,e.pointerType=='touch'?.6:.1);stop();sel=i;if(i){drag={i,dx:i.x-p[0],dy:i.y-p[1],ok:[i.x,i.y]};i.tz=calm?0:.9;try{cv.setPointerCapture(e.pointerId)}catch(_){}cv.classList.add('drag')}say();go()});
cv.addEventListener('pointermove',e=>{const p=at(e);if(e.pointerType!='touch'&&!calm){const r=cv.getBoundingClientRect();tx=(e.clientX-r.left)/W-.5;ty=(e.clientY-r.top)/Hh-.5}if(drag){const i=drag.i;i.x=p[0]+drag.dx;i.y=p[1]+drag.dy;
  for(const[,,dx,dy,g]of gaps(i))if(g<.35&&g>0){const x=i.x+dx*(g-.01),y=i.y+dy*(g-.01);if(!blocked(i,x,y)){i.x=x;i.y=y}} // snug against a wall when close
  i.bad=blocked(i);if(!i.bad)drag.ok=[i.x,i.y];say()}go()});
const up=()=>{if(!drag)return;const i=drag.i;i.tz=0;if(i.bad)[i.bx,i.by]=drag.ok;drag=null;cv.classList.remove('drag');say();go()};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>{if(!drag){tx=ty=0;go()}});
const no=t=>{V.textContent=t;V.classList.add('bad');go()};
function turn(){if(!sel)return;stop();const r=sel.r;sel.r=(r+1)%4;const s=settle(sel);if(s&&Math.hypot(s[0]-sel.x,s[1]-sel.y)<4){[sel.x,sel.y]=s;sel.bad='';say();go()}else{sel.r=r;no(`No room to turn the ${KIND[sel.k][0].toLowerCase()} here.`)}}
function nudge(dx,dy){if(!sel)sel=items[0];if(!sel)return;stop();const b=blocked(sel,sel.x+dx,sel.y+dy);if(!b){sel.x+=dx;sel.y+=dy;sel.bad='';say();go()}else no(`${KIND[sel.k][0]}: ${b} is in the way.`)}
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-.25,0],ArrowRight:[.25,0],ArrowUp:[0,-.25],ArrowDown:[0,.25]}[e.key];if(k){e.preventDefault();nudge(...k)}else if(e.key=='r'||e.key=='R')turn()});
$('#turn').onclick=turn;$('#gone').onclick=()=>{items=items.filter(i=>i!=sel);sel=null;say();go()};$('#movein').onclick=movein;$('#clear').onclick=()=>{items=[];sel=null;say();go()};
$$('[data-add]').forEach(b=>b.onclick=()=>add(b.dataset.add));
$$('[data-s]').forEach(b=>b.onclick=()=>{if(!sel)return;stop();const k=b.dataset.s[0],o=sel[k];sel[k]=Math.max(1,Math.min(12,o+(b.dataset.s[1]=='+'?.25:-.25)));const p=settle(sel);if(p&&Math.hypot(p[0]-sel.x,p[1]-sel.y)<3){[sel.x,sel.y]=p;sel.bad='';say();go()}else{sel[k]=o;no(`No room for a bigger ${KIND[sel.k][0].toLowerCase()} here.`)}});
$$('[data-plan]').forEach(b=>b.onclick=()=>{P=PL[b.dataset.plan];$$('[data-plan]').forEach(x=>x.setAttribute('aria-pressed',x==b));size();first()});
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)go()}).observe(cv);
let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(()=>{const r=cv.getBoundingClientRect();if(Math.abs(r.width-W)>1||Math.abs(r.height-Hh)>1){size();go()}},100)}).observe(cv);
size();first();document.fonts&&document.fonts.load('600 14px Gabarito').then(()=>{floor();go()}).catch(()=>{});

/* the key rack */
const ks=$$('.key'),hs=$$('#home article'),bud=$('#budget');let bed=0,pickd=7;const show=i=>{pickd=i;ks.forEach((k,j)=>k.setAttribute('aria-pressed',i==j));hs.forEach((h,j)=>h.hidden=i!=j)};
const sift=()=>{const m=+bud.value;$('#max').textContent='$'+m;const ok=ks.map(k=>+k.dataset.rent<=m&&(!bed||+k.dataset.bed==bed));ks.forEach((k,i)=>k.classList.toggle('off',!ok[i]));const n=ok.filter(Boolean).length;$('#count').textContent=n?`${n} of ${ks.length} ${n==1?'matches':'match'}. Contact us for availability.`:'None at that rent. Contact us and tell us what you need.';if(n&&!ok[pickd])show(ok.lastIndexOf(true))};
ks.forEach((k,i)=>k.onclick=()=>show(i));bud.oninput=sift;$$('.beds button').forEach(b=>b.onclick=()=>{bed=+b.dataset.b;$$('.beds button').forEach(x=>x.setAttribute('aria-pressed',x==b));sift()});sift();
let wrote='';$$('[data-ask]').forEach(a=>a.addEventListener('click',()=>{const m=$('#msg'),s=`I would like to ask about ${a.dataset.ask.replace(/\.$/,'')}.`;if(m.value==wrote)m.value=wrote=s}));
const kb=$$('.kinds button'),kl=$$('.addr ul');kb.forEach((b,i)=>b.onclick=()=>{kb.forEach((x,j)=>x.setAttribute('aria-pressed',i==j));kl.forEach((x,j)=>x.hidden=i!=j)});
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#out').textContent='This is a design preview. Please contact Young Management at 252-321-8350.'});
})();
