(()=>{'use strict';
const ATLAS={"lilyA": {"n": 20, "c": 4, "w": 700, "h": 448, "ax": 350.4, "ay": 340.7, "u": 662.1}, "lilyA-r": {"n": 20, "c": 5, "w": 284, "h": 177, "ax": 141.8, "ay": 41.0, "u": 264.8}, "lilyB": {"n": 16, "c": 4, "w": 456, "h": 317, "ax": 227.2, "ay": 227.1, "u": 441.4}, "lilyB-r": {"n": 16, "c": 4, "w": 232, "h": 142, "ax": 115.6, "ay": 28.8, "u": 220.7}, "lilyC": {"n": 16, "c": 4, "w": 462, "h": 302, "ax": 234.4, "ay": 227.1, "u": 441.4}, "lilyC-r": {"n": 16, "c": 4, "w": 233, "h": 140, "ax": 118.4, "ay": 26.8, "u": 220.7}, "lotus": {"n": 16, "c": 4, "w": 382, "h": 446, "ax": 193.0, "ay": 453.4, "u": 411.4}, "lotus-r": {"n": 16, "c": 4, "w": 181, "h": 242, "ax": 91.2, "ay": 10.4, "u": 217.1}, "pads0": {"n": 1, "c": 1, "w": 502, "h": 228, "ax": 248.4, "ay": 101.5, "u": 488.6}, "pads1": {"n": 1, "c": 1, "w": 503, "h": 234, "ax": 249.1, "ay": 109.4, "u": 488.6}, "pads2": {"n": 1, "c": 1, "w": 500, "h": 240, "ax": 249.8, "ay": 108.0, "u": 488.6}, "pads3": {"n": 1, "c": 1, "w": 503, "h": 237, "ax": 253.4, "ay": 110.2, "u": 488.6}, "leaf0": {"n": 1, "c": 1, "w": 721, "h": 376, "ax": 345.0, "ay": 298.6, "u": 351.1}, "leaf0-r": {"n": 1, "c": 1, "w": 330, "h": 186, "ax": 158.5, "ay": 32.9, "u": 163.8}, "leaf1": {"n": 1, "c": 1, "w": 485, "h": 241, "ax": 188.2, "ay": 237.8, "u": 351.1}, "leaf1-r": {"n": 1, "c": 1, "w": 223, "h": 163, "ax": 84.0, "ay": 23.4, "u": 163.8}, "iris": {"n": 1, "c": 1, "w": 622, "h": 526, "ax": 319.5, "ay": 491.7, "u": 346.2}, "iris-r": {"n": 1, "c": 1, "w": 270, "h": 252, "ax": 140.0, "ay": 20.1, "u": 161.5}, "irisb": {"n": 1, "c": 1, "w": 603, "h": 461, "ax": 319.5, "ay": 427.2, "u": 346.2}, "irisb-r": {"n": 1, "c": 1, "w": 270, "h": 209, "ax": 140.0, "ay": 20.1, "u": 161.5}};
const el=i=>document.getElementById(i),pond=el('top'),stage=pond.querySelector('.stage'),wc=el('water'),pc=el('plants'),hour=el('hour'),dial=el('dial');
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,ss=x=>{x=clamp(x);return x*x*(3-2*x)};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- what is in the pond. x,y: share of the stage (y is the waterline). s: size. m: Apr May Jun Jul Aug Sep Oct-Mar
const ALL=[1,1,1,1,1,1,0],L1=[1,1,1,1,1,1,0],L2=[0,1,1,1,1,0,0],L3=[0,0,1,1,1,0,0],IR=[1,0,0,0,0,0,0],BL=[0,1,1,1,1,1,0],LF=[0,0,1,1,1,1,0],T1=[0,0,1,1,1,0,0],T2=[0,0,0,1,1,0,0],T3=[0,0,0,1,0,0,0],WP=[1,1,1,1,1,1,1];
const WIDE=[ // k,x,y,s,months,flip,delay
['iris',.645,.435,.36,IR],['irisb',.645,.435,.31,BL],
['leaf1',.965,.475,.36,LF,1],['lotus',.905,.475,.40,T3,1,.5],['leaf0',.775,.49,.40,LF],['lotus',.70,.49,.38,T2,0,.2],['lotus',.815,.525,.52,T1,1,.7],['lotus',.975,.545,.45,T3,0,.35],
['pads3',.445,.565,.24,ALL],['pads1',.515,.575,.27,ALL,1],['lilyC',.475,.585,.27,L2,1,.55],
['pads2',.62,.60,.28,ALL],['pads0',.955,.635,.42,ALL,1],['lilyB',.905,.665,.46,L1,1,.3],['pads1',.845,.695,.40,WP],
['pads0',.335,.725,.36,ALL],['lilyB',.385,.715,.36,L2,0,.75],['pads3',.555,.735,.55,ALL,1],['pads0',.735,.79,.62,ALL],['lilyA',.645,.725,.98,L1,0,0],
['pads2',.445,.80,.36,WP,1],['pads1',.05,.745,.34,ALL],['lilyC',.105,.755,.32,L3,0,.4],['pads2',.96,.83,.46,ALL,1],['lilyC',.925,.815,.44,L3,1,.85]];
const TALL=[ // y: share of the open water between the words and the controls
['iris',.72,.50,.33,IR],['irisb',.72,.50,.31,BL],
['leaf1',.96,.40,.40,LF,1],['lotus',.93,.42,.40,T3,1,.5],['leaf0',.66,.44,.42,LF],['lotus',.55,.42,.37,T2,0,.2],['lotus',.765,.50,.50,T1,1,.7],
['pads3',.05,.42,.30,ALL],['lilyC',.13,.45,.30,L2,1,.55],['pads1',.33,.49,.30,ALL,1],['lilyB',.30,.53,.30,L3,0,.75],['pads2',.95,.62,.42,ALL],['lilyB',.92,.68,.46,L1,1,.3],
['pads1',.06,.76,.50,ALL],['pads0',.76,.82,.5,ALL],['pads3',.28,.82,.56,ALL],['lilyA',.44,.755,.94,L1,0,0],['pads2',.55,.90,.42,WP,1],['lilyC',.86,.86,.46,L3,1,.85],['pads0',.07,.90,.42,ALL,1]];
const TELL=['To view our Water Iris varieties April is the month they show their colors.','Our Nymphaea (water lilies) begin to bloom in early April.','Nelumbo begins to bloom in Mid June in our region.','The height of our blooming season is the month of July.','Nelumbo begins to decrease flowering in the first part of August in our region.','Our Nymphaea (water lilies) begin to decrease blooming in early September.','During fall and winter, please call for an appointment due to the availability and dormancy of plants.'];
const NAME=['April','May','June','July','August','September','October to March'];
const TIME=h=>h<10?'Many varieties don’t begin to open until between 9 am and 10 am.':h<=14?'The best time of day to view our Nymphaea is 10 am to 2 pm.':'Many varieties begin to close slowly after 2 pm.';
const clock=h=>{const a=Math.floor(h),m=Math.round((h-a)*60);return (a>12?a-12:a)+(m?':'+String(m).padStart(2,'0'):'')+(a<12?'\u00a0am':'\u00a0pm')};
// how open a flower is at hour h; d staggers one plant after another
const open=(h,d)=>ss((h-9-d*.35)/.75)*(1-ss((h-14-d*.5)/3.6));
// ---- state
const when=el('when'),tell=el('tell'),ball=el('ball'),track=ball.parentNode;
let W=0,H=0,D=1,U=1,items=[],month=3,h=11,H1=11,IMG={},ready=0,dirty=1,seen=true,lastTouch=performance.now(),slow=0;
const px=pc.getContext('2d'),wx=wc.getContext('2d',{alpha:false});
let sw=0,sh=0,rb,rx,src,out,o8,A0,A1,noise,rowK,rowP;
const SIN=new Float32Array(1024);for(let i=0;i<1024;i++)SIN[i]=Math.sin(i/1024*Math.PI*2);
function build(){const tall=W/H<.95,R=pond.getBoundingClientRect(),y0=pond.querySelector('.open').getBoundingClientRect().bottom-R.top,y1=when.getBoundingClientRect().top-R.top,bh=y1-y0;Y0=y0;Y1=y1;U=tall?Math.min(W*.84,Math.max(bh*.98,W*.47)):Math.min(W*.37,H*.62);const L=tall?TALL:WIDE,old=items;items=L.map((r,i)=>({k:r[0],x:r[1]*W,y:tall?y0+r[2]*bh:r[2]*H,s:r[3],m:r[4],f:r[5]||0,d:r[6]||0,p:old[i]&&old.length===L.length?old[i].p:r[4][month],o:0,b:i*2.4}));pond.style.setProperty('--tb',y0+'px');if(tall)for(const i of items){const a=i.k==='lotus'||i.k[1]==='e'||i.k[0]==='i'?ATLAS[i.k]:0;if(a)i.y=Math.max(i.y,y0+10+a.ay/a.u*i.s*U)}}
function size(){const r=pond.getBoundingClientRect(),w=Math.round(r.width),hh=Math.round(r.height);if(w===W&&hh===H)return;W=w;H=hh;D=Math.min(devicePixelRatio||1,slow>1?1:2);pc.width=W*D;pc.height=H*D;
 const q=Math.sqrt(W*H/62000);sw=wc.width=Math.max(90,Math.round(W/q));sh=wc.height=Math.round(H/q);rb=document.createElement('canvas');rb.width=sw;rb.height=sh;rx=rb.getContext('2d',{willReadFrequently:true});out=wx.createImageData(sw,sh);o8=out.data;for(let i=3;i<o8.length;i+=4)o8[i]=255;A0=new Float32Array(sw*sh);A1=new Float32Array(sw*sh);rowK=new Float32Array(sh);rowP=new Float32Array(sh);GX=new Float32Array(sw);GY=new Float32Array(sh);let p=0;for(let y=0;y<sh;y++){const z=.30+.70*y/sh;rowK[y]=1024/(sw*.34*z);p+=1024/(sh*.075*z*z+2);rowP[y]=p}
 noise=clouds(sw,sh);build();for(const i of items)i.o=want(i);dirty=1}
function clouds(w,hh){const c=document.createElement('canvas');c.width=w;c.height=hh;const x=c.getContext('2d'),d=x.createImageData(w,hh),g=[];let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<4096;i++)g.push(R());const n=(a,b)=>{const i=Math.floor(a),j=Math.floor(b),u=ss(a-i),v=ss(b-j),G=(p,q)=>g[((p&63)+(q&63)*64)];return lerp(lerp(G(i,j),G(i+1,j),u),lerp(G(i,j+1),G(i+1,j+1),u),v)};for(let y=0;y<hh;y++)for(let i=0;i<w;i++){const a=i/hh*3.2,b=y/hh*5.2;let v=n(a,b)*.5+n(a*2.1+9,b*2.1)*.27+n(a*4.3,b*4.3+5)*.15+n(a*9,b*9)*.08;v=ss((v-.44)/.30);const k=(y*w+i)*4;d.data[k]=d.data[k+1]=d.data[k+2]=255;d.data[k+3]=v*255}x.putImageData(d,0,0);return c}
const want=i=>i.k[0]==='l'&&i.k[1]!=='e'?Math.round(open(h,i.d)*(ATLAS[i.k].n-1))/(ATLAS[i.k].n-1):0;
// ---- light through the day: far water, near water, cloud, sun, tint on the plants
const DAY=[[8,[10,26,34],[44,66,88],[206,190,214],[255,196,170],[46,52,98,.40]],[9.5,[9,28,30],[36,74,86],[214,216,222],[255,226,186],[60,70,96,.14]],[12,[8,30,27],[30,76,82],[214,232,232],[255,246,220],[255,250,235,0]],[15,[10,30,24],[42,72,66],[238,222,186],[255,226,160],[190,110,30,.10]],[18,[16,22,24],[70,52,58],[255,176,120],[255,164,84],[70,24,44,.40]]];
const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t)),rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
function light(t){let i=0;while(i<DAY.length-2&&t>DAY[i+1][0])i++;const a=DAY[i],b=DAY[i+1],u=clamp((t-a[0])/(b[0]-a[0]));return[1,2,3,4,5].map(k=>mix(a[k],b[k],u))}
function put(c,i,refl,k,ox=0,oy=0){const n=i.k+(refl?'-r':''),a=ATLAS[n],im=IMG[n];if(!a||!im)return;const g=i.s*U/a.u*k,p=ss(i.p),fl=i.k[0]==='l'&&i.k[1]!=='e',tall=i.k==='lotus'||i.k[1]==='e'||i.k[0]==='i';c.save();c.translate(i.x*k+ox,i.y*k+oy);if(i.f)c.scale(-1,1);const q=tall?1:lerp(.82,1,p);c.scale(g*q,g*q*(tall?lerp(.35,1,p):1));
 const cell=(f,al)=>{c.globalAlpha=al*clamp(p*1.6);c.drawImage(im,(f%a.c)*a.w,Math.floor(f/a.c)*a.h,a.w,a.h,-a.ax,-a.ay,a.w,a.h)};
 if(fl){const f=i.o*(a.n-1),e=Math.floor(f+1e-3),r=f-e;cell(e,1);if(r>.02&&e+1<a.n)cell(e+1,r)}else cell(0,1);c.restore()}
function shade(c,i,k,ox,oy){const w=i.s*U*(i.k[0]==='p'?.60:.42*(.4+.6*i.o))*k,g=c.createRadialGradient(0,0,w*.2,0,0,w);g.addColorStop(0,'rgba(2,12,12,.62)');g.addColorStop(.7,'rgba(2,12,12,.34)');g.addColorStop(1,'rgba(2,12,12,0)');c.save();c.translate(i.x*k+ox,i.y*k+oy+w*.10);c.scale(1,.5);c.globalAlpha=ss(i.p);c.fillStyle=g;c.fillRect(-w,-w,2*w,2*w);c.restore()}
let SUN=[0,0],LC=[255,240,210],GX,GY,Y0=0,Y1=1;
function mirror(){ // everything the water reflects, small
 const L=light(h),g=rx.createLinearGradient(0,0,0,sh);g.addColorStop(0,rgb(L[0]));g.addColorStop(.34,rgb(mix(L[0],L[1],.30)));g.addColorStop(.72,rgb(L[1]));g.addColorStop(1,rgb(mix(L[1],[4,18,18],.6)));rx.globalCompositeOperation='source-over';rx.globalAlpha=1;rx.fillStyle=g;rx.fillRect(0,0,sw,sh);
 rx.globalAlpha=.34;const t=document.createElement('canvas');t.width=sw;t.height=sh;const tx=t.getContext('2d');tx.drawImage(noise,0,0);tx.globalCompositeOperation='source-in';const tg=tx.createLinearGradient(0,0,0,sh);tg.addColorStop(.12,rgb(L[2],0));tg.addColorStop(.6,rgb(L[2],1));tx.fillStyle=tg;tx.fillRect(0,0,sw,sh);rx.drawImage(t,0,0);
 const u=(h-8)/10,sx=lerp(W/H<.95?.12:.49,.94,u)*sw,sy=(W/H<.95?(Y0+(Y1-Y0)*(.36-.12*Math.sin(u*Math.PI)))/H:.565-.075*Math.sin(u*Math.PI))*sh;SUN=[sx,sy];LC=L[3];
 const k=sw/W;for(const i of items)if(i.p>.02&&i.k[0]==='p')shade(rx,i,k,0,0);for(const i of items)if(i.p>.02&&i.k[0]!=='p')put(rx,i,1,k);
 rx.globalAlpha=1;rx.fillStyle='rgba(5,26,25,.24)';rx.fillRect(0,0,sw,sh);const T=L[4];rx.fillStyle=rgb(T,T[3]*.5);rx.fillRect(0,0,sw,sh);rx.globalCompositeOperation='lighter';rx.save();rx.translate(sx,sy);rx.scale(1,1.35);for(const[r,a]of[[.46,.20],[.17,.30],[.055,.9]]){const R=r*Math.max(sw,sh)*.72,q=rx.createRadialGradient(0,0,0,0,0,R);q.addColorStop(0,rgb(L[3],a));q.addColorStop(.3,rgb(L[3],a*.5));q.addColorStop(.62,rgb(L[3],a*.13));q.addColorStop(1,rgb(L[3],0));rx.fillStyle=q;rx.fillRect(-R,-R,2*R,2*R)}rx.restore();rx.globalCompositeOperation='source-over';
 for(let x=0;x<sw;x++){const d=(x-sx)/(Math.max(sw,sh)*.055);GX[x]=Math.exp(-d*d)}for(let y=0;y<sh;y++){const d=(y-sy)/(sh*(y<sy?.10:.26));GY[y]=Math.exp(-d*d)*(W/H<.95?ss((y*H/sh-Y0-6)/46):1)}
 if(W/H<.95){const v=Y0*sh/H,q=rx.createLinearGradient(0,v-6,0,v+34*sh/H+6);q.addColorStop(0,'rgba(6,24,23,.8)');q.addColorStop(1,'rgba(6,24,23,0)');rx.fillStyle=q;rx.fillRect(0,0,sw,sh)}
 try{src=rx.getImageData(0,0,sw,sh).data}catch(e){dead=1;pond.classList.remove('live')}}
function drop(x,y,f=1){const k=sw/W,cx=Math.round(x*k),cy=Math.round(y*k),r=2;for(let j=-r;j<=r;j++)for(let i=-r*2;i<=r*2;i++){const X=cx+i,Y=cy+j;if(X>1&&X<sw-2&&Y>1&&Y<sh-2)A0[Y*sw+X]-=f*Math.exp(-(i*i/4+j*j)/2)}}
function ripple(t){let B=A1;for(let y=1;y<sh-1;y++){let i=y*sw+1;for(let x=1;x<sw-1;x++,i++){const c=A0[i];B[i]=(c*2-B[i]+(A0[i-1]+A0[i+1]-2*c)*.30+(A0[i-sw]+A0[i+sw]-2*c)*.10)*.982}}A1=A0;A0=B;
 const amb=calm?0:1,t1=(t*.055)|0,t2=(t*.034)|0,t3=(t*.021)|0;const lr=LC[0]/255,lg=LC[1]/255,lb=LC[2]/255;
 for(let y=0;y<sh;y++){const k=rowK[y],ph=rowP[y],z=.4+.9*y/sh;let o=y*sw*4,i=y*sw;for(let x=0;x<sw;x++,i++,o+=4){const kx=x*k;const s1=SIN[(ph+kx*.35+t1)&1023],s2=SIN[(ph*.61-kx*.8+t2+300)&1023],s3=SIN[(ph*1.7+kx*1.3-t3)&1023];let dx=(s2*.8+s3*.5)*z*(amb||.6),dy=(s1*1.1+s2*.7+s3*.4)*z*(amb||.6);
  if(x>0&&x<sw-1&&y>0&&y<sh-1){dx+=(A0[i-1]-A0[i+1])*15;dy+=(A0[i-sw]-A0[i+sw])*15}
  let X=(x+dx+.5)|0,fy=y+dy;X=X<0?0:X>=sw?sw-1:X;fy=fy<0?0:fy>sh-1.01?sh-1.01:fy;const Y=fy|0,v=fy-Y,s=(Y*sw+X)*4,q=s+sw*4;let e=(dy*3.1+dx*1.2);e=e>4?(e-4)*5+(dy>0?0:0):e<-5?(e+5)*2:0;const gl=GX[x]*GY[y];if(gl>.02){const f=dy*.62+dx*.25+s3*.6;if(f>.5)e+=(f-.5)*230*gl}e=e>170?170:e<-22?-22:e;o8[o]=(o8[o]+src[s]+(src[q]-src[s])*v+e*lr)*.5;o8[o+1]=(o8[o+1]+src[s+1]+(src[q+1]-src[s+1])*v+e*lg)*.5;o8[o+2]=(o8[o+2]+src[s+2]+(src[q+2]-src[s+2])*v+e*lb)*.5}}wx.putImageData(out,0,0)}
function plants(t){px.setTransform(D,0,0,D,0,0);px.clearRect(0,0,W,H);px.imageSmoothingQuality=slow?'low':'high';for(const i of items){if(i.p<.02)continue;let oy=0,ox=0;if(!calm&&slow<1){oy=Math.sin(t*.0011+i.b)*1.3*i.s;ox=Math.sin(t*.0007+i.b*1.7)*1.2*i.s;const c=((i.y*sh/H)|0)*sw+((i.x*sw/W)|0);if(A0[c])oy+=clamp(A0[c]*16,-7,7)}if(i.k==='lilyA'||i.k==='lilyB'||i.k==='lilyC')shade(px,i,1,ox,oy);put(px,i,0,1,ox,oy)}
 const T=light(h)[4];if(T[3]>.01){px.globalCompositeOperation='source-atop';px.globalAlpha=1;px.fillStyle=rgb(T,T[3]);px.fillRect(0,0,W,H);px.globalCompositeOperation='source-over'}}
// ---- loop: runs only while in view and something moves
let live=0,dead=0,drawn=0,run=0,last=0,cost=0,frames=0,nextDrop=2600;
function kick(){lastTouch=performance.now();if(!run&&seen&&ready){run=1;last=0;requestAnimationFrame(tick)}}
function tick(now){if(dead||!seen||document.hidden||calm&&!dirty){run=0;return}
 const gap=slow>1?62:slow?40:30;if(last&&now-last<gap-4){requestAnimationFrame(tick);return}const dt=last?Math.min(now-last,120):16;last=now;const t0=performance.now();let ch=dirty;dirty=0;
 if(Math.abs(H1-h)>.004){h=calm?H1:h+(H1-h)*(1-Math.exp(-dt/170));if(Math.abs(H1-h)<=.004)h=H1;ch=1}
 for(const i of items){const w=want(i),q=i.m[month];if(i.o!==w){const s=dt/(calm?1:1500);i.o=Math.abs(w-i.o)<=s?w:i.o+Math.sign(w-i.o)*s;ch=1}if(i.p!==q){const s=dt/(calm?1:900);i.p=Math.abs(q-i.p)<=s?q:i.p+Math.sign(q-i.p)*s;ch=1}}
 if(ch||!src)mirror();if(dead){run=0;return}if(!calm&&now>nextDrop){nextDrop=now+2600+Math.random()*2600;const i=items[Math.random()*items.length|0];drop(clamp(i.x+(Math.random()-.5)*W*.2,20,W-20),clamp(i.y+H*.03,H*.3,H*.86),.55)}
 for(let n=calm||!drawn?7:1;n--;)ripple(now);drawn=1;if(ch||slow<1)plants(now);
 if(!live){live=1;pond.classList.add('live')}
 cost+=performance.now()-t0;if(++frames===20){const a=cost/20;if(a>20&&slow<2){slow++;if(slow>1&&D>1){W=0;size()}}cost=frames=0}
 if(now-lastTouch>60000&&!ch){run=0;return}if(calm&&!dirty&&!ch){run=0;return}requestAnimationFrame(tick)}
// ---- controls
function say(){ball.style.left='0';dial.classList.toggle('rest',month===6);const w=clock(H1);when.textContent=month===6?'October to March':NAME[month]+', '+w;tell.textContent=month===6?TELL[6]:TELL[month]+' '+(TIME(H1));hour.setAttribute('aria-valuetext',w);ball.style.transform=`translateX(${track.offsetWidth*(H1-8)/10}px)`}
function setHour(v){v=clamp(v,8,18);H1=v;hour.value=v;say();kick()}
hour.addEventListener('input',()=>setHour(+hour.value));dial.addEventListener('submit',e=>e.preventDefault());
dial.addEventListener('change',e=>{if(e.target.name==='m'){month=+e.target.value;say();kick();dirty=1}});
let drag=null;stage.addEventListener('pointerdown',e=>{if(e.button)return;const r=pond.getBoundingClientRect();drag={x:e.clientX,h:H1,l:e.clientX};stage.setPointerCapture(e.pointerId);stage.classList.add('drag');drop(e.clientX-r.left,e.clientY-r.top,2.4);kick()});
stage.addEventListener('pointermove',e=>{const r=pond.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(drag){if(Math.abs(e.clientX-drag.x)>6)setHour(Math.round((drag.h+(e.clientX-drag.x)/(W*.74)*10)*20)/20);if(Math.abs(e.clientX-drag.l)>16){drop(x,y,1);drag.l=e.clientX}}else if(e.pointerType==='mouse'&&!calm&&Math.hypot(e.movementX,e.movementY)>3){drop(x,y,.28);kick()}});
const end=()=>{drag=null;stage.classList.remove('drag')};stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
addEventListener('resize',()=>{size();say();dirty=1;kick()});new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)kick()}).observe(pond);document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
// ---- load, then let the petals finish opening
const load=n=>new Promise(r=>{const i=new Image;i.onload=()=>(i.decode?i.decode():Promise.resolve()).then(()=>{IMG[n]=i;r()},()=>{IMG[n]=i;r()});i.onerror=()=>r();i.src='assets/'+n+'.webp'});
const first=Object.keys(ATLAS).filter(n=>!n.startsWith('iris')||n.startsWith('irisb'));
size();say();document.fonts&&document.fonts.ready.then(()=>{build();for(const i of items)i.o=want(i);say();dirty=1;kick()});
{const m=new Date().getMonth(),c=m>=3&&m<=8?m-3:6;dial.querySelector(`[value="${c}"][name=m]`).parentNode.classList.add('today')}
Promise.all(first.map(load)).then(()=>{if(!IMG.lilyA||!IMG.lotus)return;ready=1;for(const i of items)i.o=calm?want(i):want(i)*.62;dirty=1;kick();return Promise.all(['iris','iris-r'].map(load))}).then(()=>{dirty=1;kick()});
window.__pond={set:(m,v)=>{const r=dial.querySelector(`[name=m][value="${m}"]`);r.checked=true;month=m;dirty=1;setHour(v)},info:()=>({slow,run,sw,sh,cost:cost/Math.max(1,frames)})};
})();
