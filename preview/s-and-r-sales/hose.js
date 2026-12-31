// Two hose ends on an orange floor. Drag them together: the cam arms close and the lay-flat hose fills from the left.
(()=>{
const $=s=>document.querySelector(s),cv=$('.hero>canvas'),X=cv.getContext('2d'),stage=$('.stage'),btn=$('.join'),hint=$('.act small');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,G=SR.geo,U=G.U,COS=Math.cos(Math.PI/6),SEAT=-1.12,OPEN=3.1;
const pic={};function im(n){if(!pic[n]){const i=new Image;i.src='assets/'+n+'.webp';i.onload=()=>{if(n.endsWith('-c')||n.endsWith('-m'))shade(n);draw()};pic[n]=i}return pic[n]}
const ok=i=>i&&i.complete&&i.naturalWidth;
const sh={};function shade(n){ // soft shadows: the shape filled brown at a tiny size, drawn back large
 const i=pic[n],c=n.endsWith('-c'),g=c?G.f:G.m,k=1/13,pw=Math.ceil(g.w*k)+4,ph=Math.ceil(g.h*k)+4,N=c?13:1;sh[n]=[];
 for(let f=0;f<N;f++){const s=document.createElement('canvas');s.width=pw;s.height=ph;const x=s.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,c?f%5*g.w:0,c?Math.floor(f/5)*g.h:0,g.w,g.h,2,2,pw-4,ph-4);x.globalCompositeOperation='source-in';x.fillStyle='#5a2500';x.fillRect(0,0,pw,ph);sh[n].push(s)}}
let W=0,H=0,D=1,cx=0,cy=0,R=70,size=5,shown=5,metal='al',want='al',gap=OPEN,arms=0,fill=0,mode='open',raf=0,last=0,t0=0,g0=0,drag=null,touched=false;
const scale=s=>.66+.045*s;
function lay(){const h=cv.getBoundingClientRect(),s=stage.getBoundingClientRect();W=h.width;H=h.height;D=Math.min(devicePixelRatio||1,W<700?2:1.500);cv.width=Math.round(W*D);cv.height=Math.round(H*D);
 const small=W<=860;R=small?Math.min(40,W/10):Math.min(82,(H-170)/8.600);cy=s.top-h.top+s.height*(small?.5:.5);if(!small)cy=Math.max(cy,H*.56);cx=small?W*.5:W*.7;if(!small&&W<=1180){R=Math.min(R,s.height/6.200);cy=s.top-h.top+s.height*.5}draw()}
const ease=t=>1-Math.pow(1-t,3),smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const bend=(x,a)=>{const d=Math.max(0,a-3*r);return 0};
let r=70;
function strip(x0,x1,end,dir){ // hose between two screen positions; end = where it meets the fitting
 const hr=im('hr'),hf=im('hf');if(!ok(hr)||!ok(hf))return;const L=14*r+W,front=-3*r+fill*(W+6*r),step=3,tw=480/U*r;
 const hw=[],F=[];x0=Math.floor(x0);
 for(let x=x0;x<x1;x+=step){const d=dir*(x-end)/r,k=smooth((d-.1)/3.400),f=smooth((front-x)/(2.600*r)),b=fill>0&&fill<1?Math.exp(-Math.pow((x-front+1.700*r)/(1.100*r),2))*.07:0;F.push(k*(1-f));hw.push(r*(1+.5*k*(1-f)+b))}
 const off=d=>{const q=Math.max(0,d-4)/9;return q*q*r*.9*(dir>0?-1:1)};
 const y=i=>cy+off(dir*(x0+i*step-end)/r);
 // shadow
 for(const[o,a]of[[.18,.2],[.32,.13],[.48,.09],[.66,.05]]){const q=X.createLinearGradient(end-dir*1.200*r,0,end+dir*.2*r,0);q.addColorStop(0,'rgba(74,28,0,0)');q.addColorStop(1,`rgba(74,28,0,${a})`);X.fillStyle=q;X.beginPath();for(let i=0;i<hw.length;i++)X.lineTo(x0+i*step,y(i)-hw[i]*.7);for(let i=hw.length-1;i>=0;i--)X.lineTo(x0+i*step,y(i)+hw[i]+o*r*(1-.55*F[i]));X.fill()}
 X.save();X.beginPath();for(let i=0;i<hw.length;i++)X.lineTo(x0+i*step,y(i)-hw[i]);for(let i=hw.length-1;i>=0;i--)X.lineTo(x0+i*step,y(i)+hw[i]);X.clip();
 for(let i=0;i<hw.length;i++){const x=x0+i*step,sx=(((x-end)/tw%1+1)%1)*Math.max(1,480-(step+1)*U/r-2),w=Math.min(step+1,x1-x),sw=(step+1)*U/r;
  const a=1;X.globalAlpha=1;
  if(F[i]<.995)X.drawImage(hr,sx,0,sw,hr.naturalHeight,x,y(i)-hw[i]-.6,w,hw[i]*2+1.200);
  if(F[i]>.005){X.globalAlpha=a*F[i];X.drawImage(hf,sx,0,sw,hf.naturalHeight,x,y(i)-hw[i]-.6,w,hw[i]*2+1.200)}}
 X.restore();X.globalAlpha=1}
function part(n,g,f,x,sy){const i=pic[n];if(!ok(i))return;const k=r/U,c=n.endsWith('-c');X.drawImage(i,c?f%5*g.w:0,c?Math.floor(f/5)*g.h:sy*g.h,g.w,g.h,x-g.ax*k,cy-g.ay*k,g.w*k,g.h*k)}
function under(n,g,f,x){const s=sh[n];if(!s)return;const k=r/U,q=13;X.imageSmoothingQuality='high';for(const[o,a]of[[.16,.34],[.42,.22]]){X.globalAlpha=a;X.drawImage(s[f],x-g.ax*k-2*q*k+o*r*.5,cy-g.ay*k-2*q*k+o*r,s[f].width*q*k,s[f].height*q*k)}X.globalAlpha=1}
function draw(){
 if(!W)return;r=R*scale(shown);X.setTransform(D,0,0,D,0,0);X.clearRect(0,0,W,H);
 const c=metal+'-c',m=metal+'-m',f=Math.round(arms*12),k=r/U,mx=cx-gap*0,nx=mx+gap*COS*r;im(c);im(m);
 const le=mx-(G.f.ax-G.f.end)*k,re=nx+(G.m.end-G.m.ax)*k;
 under(c,G.f,f,mx);under(m,G.m,0,nx);
 strip(-4,le+r*1.300,le,-1);strip(re-r*1.900,W+6,re,1);
 part(c,G.f,f,mx);
 // the nose is only seen through the open mouth, the collar always in front
 X.save();X.beginPath();X.ellipse(mx,cy,r*1.030*.5,r*1.030,0,Math.PI/2,Math.PI*1.500);X.lineTo(W+20,cy-r*1.030);X.lineTo(W+20,cy+r*1.030);X.closePath();X.clip();part(m,G.m,0,nx,0);
 if(gap<.3){const s=Math.min(1,(.3-gap)/1.300);X.globalAlpha=.5*s;X.fillStyle='#0b0f18';X.beginPath();X.ellipse(mx,cy,r*.515,r*1.030,0,0,7);X.fill();X.globalAlpha=1}
 X.restore();part(m,G.m,0,nx,1)}
function say(){const j=mode!='open'&&mode!='apart';btn.textContent=j?'Pull it apart':'Connect the hose';hint.textContent=mode=='joined'?'Arms closed, hose full.':j?'Filling the hose.':'Or drag the hose together.'}
function tick(t){const dt=Math.min(.05,(t-last)/1000);last=t;let busy=false;
 if(Math.abs(size-shown)>.004){shown+=(size-shown)*(1-Math.exp(-dt*11));busy=true}else shown=size;
 if(mode=='slide'){const q=Math.min(1,(t-t0)/620);gap=g0+(SEAT-g0)*(q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2);busy=true;if(q>=1){mode='close';t0=t}}
 else if(mode=='close'){const q=Math.min(1,(t-t0)/430);arms=ease(q);busy=true;if(q>=1){mode='fill';t0=t}}
 else if(mode=='fill'){const q=Math.min(1,(t-t0)/1700);fill=q;busy=true;if(q>=1){mode='joined';say()}}
 else if(mode=='apart'){const q=Math.min(1,(t-t0)/520);fill=Math.min(fill,1-q);arms=Math.max(0,1-q*1.700);if(q>.45)gap=SEAT+(OPEN-SEAT)*ease((q-.45)/.55);busy=true;if(q>=1){gap=OPEN;fill=0;arms=0;mode='open';say()}}
 draw();raf=busy?requestAnimationFrame(tick):0}
const go=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
function join(){if(still){gap=SEAT;arms=1;fill=1;mode='joined';say();draw();return}g0=gap;t0=performance.now();mode='slide';say();go()}
function part2(){if(still){gap=OPEN;arms=0;fill=0;mode='open';say();draw();return}t0=performance.now();mode='apart';say();go()}
btn.onclick=()=>{touched=true;mode=='open'?join():part2()};
cv.addEventListener('pointerdown',e=>{const b=cv.getBoundingClientRect(),y=e.clientY-b.top;if(Math.abs(y-cy)>r*2.200||(mode!='open'&&mode!='joined'))return;touched=true;drag={x:e.clientX,g:gap,was:mode};cv.classList.add('held');try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!drag)return;const left=e.clientX<cv.getBoundingClientRect().left+cx-20&&drag.left!==false;if(drag.left===undefined)drag.left=drag.x-cv.getBoundingClientRect().left<cx;const d=(e.clientX-drag.x)*(drag.left?-1:1)/(COS*r);
 if(drag.was=='joined'){if(d>.5){drag=null;cv.classList.remove('held');part2()}return}
 gap=Math.max(SEAT,Math.min(OPEN+1.500,drag.g+d));if(gap<=SEAT+.02){drag=null;cv.classList.remove('held');mode='close';t0=performance.now();say();go();return}if(!raf)go()});
const up=()=>{if(!drag)return;const w=drag.was;drag=null;cv.classList.remove('held');if(w=='open'&&gap<1.300)join()};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
window.SRhose={size(i){size=i;still?(shown=i,draw()):go()},metal(m){want=m;const a=im(m+'-c'),b=im(m+'-m'),s=()=>{if(want==m&&ok(a)&&ok(b)){metal=m;draw()}};a.addEventListener('load',s);b.addEventListener('load',s);s()}};
im('hr');im('hf');im('al-c');im('al-m');lay();addEventListener('resize',lay);if(window.ResizeObserver){const o=new ResizeObserver(lay);o.observe(stage);o.observe($('.hero'));o.observe($('.desk'))}if(document.fonts)document.fonts.ready.then(lay);say();
const auto=()=>setTimeout(()=>{if(!touched&&mode=='open'&&scrollY<200&&ok(pic['al-c'])&&ok(pic['al-m']))join()},1900);if(still)draw();else if(document.readyState=='complete')auto();else addEventListener('load',auto);
})();
