// The video wall. Each hung panel has its own rendered light pass, so the deck, drape and truss are lit by what the panel shows.
(()=>{
const G={d:{C:10,R:5,iw:2800,ih:1360,w:[.325,.675,.15955882,.51985294],t:[320,155],mx:.173775,vw:20,top:.028,edge:.672,start:[0,1,2,3,3,3,3,2,1,0]},
 m:{C:6,R:6,iw:1000,ih:1200,w:[.111,.889,.09916667,.74666667],t:[200,240],mx:.28783,vw:5.4,top:0,edge:.86,start:[1,2,3,3,2,1]}};
const box=document.getElementById('stage'),cv=document.getElementById('cv'),x=cv.getContext('2d'),cue=document.getElementById('cue'),say=document.getElementById('say');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
let L,g,A={},P=[],W=0,H=0,dpr=1,Q=1,wall={x:0,y:0,w:0,h:0,s:0},img={},pic=0,mix=1,oldPic=0,name='',nameA=0,T=20,last=0,paused=calm,seen=true,dirty=true,fin=0,hover=null,touched=false;
let led=null,pc,px,wc,wx,av,ax,lc,lx,ld,bl,bx,cols=[];
const ease=t=>t<=0?0:t>=1?1:1-Math.pow(1-t,4),smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const load=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
function noise(seed){let v=[];let s=seed;for(let i=0;i<64;i++){s=(s*16807)%2147483647;v.push(s/2147483647)}return t=>{const i=Math.floor(t),f=t-i,u=f*f*(3-2*f);return v[((i%64)+64)%64]*(1-u)+v[(((i+1)%64)+64)%64]*u}}
const N=[1,2,3,4,5,6,7].map(k=>noise(k*7919+13)),fb=(n,t)=>n(t)*.55+n(t*2.1+9)*.26+n(t*4.3+3)*.13+n(t*9+5)*.06;
// picture one: Blue Ridge morning
const RID=[['#8d9bcb','#e2a58f',.505,.15,1.1,.004],['#6d83bd','#c998a0',.57,.16,1.4,.007],['#4a67a8','#9a86ab',.64,.17,1.7,.011],['#2c4a8c','#6a74a8',.715,.17,2,.017],['#16305f','#3b538c',.80,.16,2.3,.026],['#081634','#142a52',.90,.13,2.6,.04]];
let CL=null; // two soft cloud sheets, made once from noise
function clouds(){const w=420,h=130,o=[];for(let q=0;q<2;q++){const c=mk(w,h),y=c.getContext('2d'),d=y.createImageData(w,h),n=N[q*2],m=N[q*2+1],V=(u,v)=>{let s=0,a=.5,f=1;for(let k=0;k<5;k++){const A=(i,j)=>n(i*1.0+j*17.31)*.5+m(i*1.0+j*31.7)*.5,X=u*6*f,Y=v*5*f,i=Math.floor(X),j=Math.floor(Y),fx=X-i,fy=Y-j,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy),P6=6*f,a0=i%P6,a1=(i+1)%P6;s+=a*((A(a0,j)*(1-ux)+A(a1,j)*ux)*(1-uy)+(A(a0,j+1)*(1-ux)+A(a1,j+1)*ux)*uy);a*=.5;f*=2}return s};
 for(let r=0;r<h;r++)for(let i=0;i<w;i++){const v=r/h,s=V(i/w,v*2.6+q*1.7),e=Math.min(1,v*5)*Math.min(1,(1-v)*2.4),al=Math.max(0,Math.min(1,(s-.44)*5.2))*e,lit=Math.max(0,Math.min(1,(V(i/w,(v+.05)*2.6+q*1.7)-s)*-7+.35)),k=(r*w+i)*4;d.data[k]=150+105*lit;d.data[k+1]=112+88*lit;d.data[k+2]=172-22*lit;d.data[k+3]=al*225}
 y.putImageData(d,0,0);o.push(c)}return o}
function pine(c,w,h,o,a){const q=c.createLinearGradient(0,h*.84,0,h);q.addColorStop(0,'#081634');q.addColorStop(1,'#040b1d');c.fillStyle=q;c.beginPath();c.moveTo(0,h);const st=.0125/a,i0=Math.floor(o/st);for(let i=i0-1;i*st-o<1+st;i++){const u=i*st-o,z=N[6](i*3.7+.5),b=.90+.13*(.5-fb(N[5],i*st*a*2.6+3)),t=h*(.028+.045*z*z),X=u*w,Y=b*h,S=st*w;c.lineTo(X-S*.5,Y);c.lineTo(X-S*.2,Y-t*.45);c.lineTo(X-S*.26,Y-t*.42);c.lineTo(X,Y-t);c.lineTo(X+S*.26,Y-t*.42);c.lineTo(X+S*.2,Y-t*.45);c.lineTo(X+S*.5,Y)}c.lineTo(w,h);c.fill()}
function ridge(c,w,h,t){if(!CL)CL=clouds();
 let s=c.createLinearGradient(0,0,0,h*.62);s.addColorStop(0,'#0b2170');s.addColorStop(.32,'#38489f');s.addColorStop(.62,'#a7618f');s.addColorStop(.84,'#f58a58');s.addColorStop(1,'#ffcf86');c.fillStyle=s;c.fillRect(0,0,w,h);
 const sx=w*.5,sy=h*(.468+.008*Math.sin(t*.05)),r=h*.066,glow=(R,al)=>{const q=c.createRadialGradient(sx,sy,0,sx,sy,R);q.addColorStop(0,`rgba(255,236,190,${al})`);q.addColorStop(.18,`rgba(255,190,110,${al*.62})`);q.addColorStop(.5,`rgba(255,120,70,${al*.2})`);q.addColorStop(1,'rgba(255,110,60,0)');c.fillStyle=q;c.fillRect(0,0,w,h)};
 glow(h*.8,.95);
 CL.forEach((k,i)=>{const cw=Math.max(w,h*2.1)*(1.05+i*.3),ch=h*(.50-.06*i),o=(t*(.0032+.0026*i))%1;c.globalAlpha=.92-.15*i;for(let j=0;j<2;j++)c.drawImage(k,(j-o)*cw,h*(-.01+.07*i),cw+1,ch)});c.globalAlpha=1;
 c.globalCompositeOperation='screen';glow(h*.62,.6);c.globalCompositeOperation='source-over';
 const D=c.createRadialGradient(sx,sy,r*.2,sx,sy,r);D.addColorStop(0,'#fffdf2');D.addColorStop(.8,'#fff0c4');D.addColorStop(1,'#ffdc98');c.fillStyle=D;c.beginPath();c.arc(sx,sy,r,0,7);c.fill();
 const a=w/h;RID.forEach((R,k)=>{const o=t*R[5]+k*7.3;c.beginPath();c.moveTo(0,h);const M=110;let ys=[];for(let i=0;i<=M;i++){const u=i/M,y=R[2]+R[3]*(.5-fb(N[k],u*a*R[4]+o));ys.push(y*h);c.lineTo(u*w,y*h)}c.lineTo(w,h);const y0=h*(R[2]-R[3]*.42),y1=h*(R[2]+R[3]*.72),f=c.createLinearGradient(0,y0,0,y1);f.addColorStop(0,R[0]);f.addColorStop(1,R[1]);c.fillStyle=f;c.fill();
  c.save();c.clip();const g1=c.createRadialGradient(sx,sy,0,sx,sy,h*(.62-.05*k));g1.addColorStop(0,`rgba(255,196,130,${.62-.1*k})`);g1.addColorStop(1,'rgba(255,170,120,0)');c.fillStyle=g1;c.fillRect(0,y0-h*.05,w,h);
  if(k<5){const m=c.createLinearGradient(0,h*(R[2]+R[3]*.05),0,y1);m.addColorStop(0,'rgba(255,214,196,0)');m.addColorStop(1,`rgba(${k<3?'255,206,186':'160,178,222'},${.55-.07*k})`);c.fillStyle=m;c.fillRect(0,h*(R[2]+R[3]*.05),w,h)}
  c.restore();
  c.strokeStyle=`rgba(255,222,186,${.34-.055*k})`;c.lineWidth=Math.max(1,h*.0024);c.beginPath();ys.forEach((y,i)=>c.lineTo(i/M*w,y));c.stroke()});
 pine(c,w,h,(t*.02)%1000,a);
 c.strokeStyle='#241c48';c.lineWidth=h*.0042;c.lineCap='round';for(let k=0;k<5;k++){const bx0=((.16+t*.011+k*.033+.012*Math.sin(k*5))%1.3-.12)*w,by=h*(.27+.02*k*(k%2?1:.6)+.012*Math.sin(t*.4+k)),f=.55+.45*Math.sin(t*3.2+k*1.3),z=h*.0135*(1-.07*k);c.beginPath();c.moveTo(bx0-z,by-z*f*.7);c.quadraticCurveTo(bx0-z*.4,by-z*.35*f,bx0,by);c.quadraticCurveTo(bx0+z*.4,by-z*.35*f,bx0+z,by-z*f*.7);c.stroke()}
}
// picture two: sound, as light
function waves(c,w,h,t){let s=c.createLinearGradient(0,0,w,h);s.addColorStop(0,'#071a5e');s.addColorStop(.5,'#1a1470');s.addColorStop(1,'#5a1350');c.fillStyle=s;c.fillRect(0,0,w,h);
 c.save();c.globalCompositeOperation='lighter';c.lineWidth=h*.0062;const hue=['20,140,255','255,150,50','255,60,130'];
 for(let b=0;b<3;b++){const g2=c.createLinearGradient(0,0,0,h);g2.addColorStop(0,`rgba(${hue[b]},0)`);g2.addColorStop(.5,`rgba(${hue[b]},.34)`);g2.addColorStop(1,`rgba(${hue[b]},0)`);c.fillStyle=g2;c.beginPath();for(let i=0;i<=60;i++){const u=i/60,e=Math.sin(Math.PI*u);c.lineTo(u*w,h*(.5-.36*e*Math.sin(u*5+b*2+t*.35)))}for(let i=60;i>=0;i--){const u=i/60,e=Math.sin(Math.PI*u);c.lineTo(u*w,h*(.5+.36*e*Math.sin(u*5+b*2+t*.35+.9)))}c.fill();
 for(let k=0;k<13;k++){const p=k/12;c.strokeStyle=`rgba(${hue[b]},${.24+.5*(1-Math.abs(p-.5)*2)})`;c.beginPath();for(let i=0;i<=72;i++){const u=i/72,e=.12+.88*Math.pow(Math.sin(Math.PI*u),1.3),y=.5+(p-.5)*.2*e+.3*e*Math.sin(u*(5+b*1.1)+b*2.1+t*(.38+.09*b)+p*1.25)*(.62+.38*Math.sin(u*13+t*.55+b));c.lineTo(u*w,y*h)}c.stroke()}}c.restore()}
const PIC=[ridge,waves];
function words(c,w,h,a){if(a<=0||!shown)return;const wd=shown.trim().split(/\s+/),fam='600 100px Notch,StackText,sans-serif';c.font=fam;let best=null;
 const lines=[[wd.join(' ')]];for(let i=1;i<wd.length;i++)lines.push([wd.slice(0,i).join(' '),wd.slice(i).join(' ')]);if(w/h<1.3)for(let i=1;i<wd.length-1;i++)for(let j=i+1;j<wd.length;j++)lines.push([wd.slice(0,i).join(' '),wd.slice(i,j).join(' '),wd.slice(j).join(' ')]);
 for(const l of lines){const m=Math.max(...l.map(s=>c.measureText(s).width)),z=Math.min(w*.86/m,h*.72/(l.length*104),h*.0036);if(!best||z>best.z)best={l,z}}
 c.save();c.globalAlpha=a*.42;c.fillStyle='#061033';c.fillRect(0,0,w,h);c.globalAlpha=a;const f=best.z*100;c.font=fam.replace('100px',f+'px');c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';best.l.forEach((s,i)=>c.fillText(s,w/2,h*.46+(i-(best.l.length-1)/2)*f*1.04));c.restore()}
let shown='';
function setup(k){L=k;g=G[k];if(!A[k]){A[k]={};const a=A[k],g=G[k]; // each layer joins the scene as it arrives
  for(const n of['stage','light','mask','beams'])load(`assets/${n}-${k}.webp`).then(i=>{if(!i)return;a[n]=i;if(n==='light'){const c=mk(a.light.width,a.light.height),y=c.getContext('2d',{willReadFrequently:true});y.drawImage(a.light,0,0);const d=y.getImageData(0,0,c.width,c.height).data,[tw,th]=g.t;a.pass=[];for(let i=0;i<g.C*g.R;i++){const f=new Float32Array(tw*th),ox=i%g.C*tw,oy=(i/g.C|0)*th;for(let r=0;r<th;r++)for(let q=0;q<tw;q++){const v=d[((oy+r)*c.width+ox+q)*4]/255;f[r*tw+q]=v*v*g.mx}a.pass.push(f)}}poke()})}
 P=[];for(let c=0;c<g.C;c++)for(let r=0;r<g.R;r++)P.push({c,r,on:false,t:0,d:0,v:0,l:0});
 av=mk(g.C,g.R);ax=av.getContext('2d',{willReadFrequently:true});lc=mk(...g.t);lx=lc.getContext('2d');ld=lx.createImageData(...g.t);for(let i=3;i<ld.data.length;i+=4)ld.data[i]=255;bl=mk(g.C*2+4,g.R*2+4);bx=bl.getContext('2d');cols=[];last=0;
 fin=0;size();if(keep)restore();else g.start.forEach((n,c)=>hang(c,n,calm?-9999:500+Math.abs(c-(g.C-1)/2)*110));ready=true;poke()}
let keep=null,ready=false;
function restore(){const f=keep.f;for(let c=0;c<g.C;c++)hang(c,Math.round(keep.h[Math.min(keep.h.length-1,Math.floor(c/g.C*keep.h.length))]*g.R),-9999);if(f)for(let c=0;c<g.C;c++)hang(c,g.R,-9999)}
const at=(c,r)=>P[c*g.R+r],full=()=>P.length&&P.every(p=>p.on),h=c=>{let n=0;while(n<g.R&&at(c,n).on)n++;return n};
function hang(c,n,d=0){const now=performance.now();let k=0;for(let r=0;r<n;r++){const p=at(c,r);if(!p.on){p.on=true;p.t=now;p.d=d+k++*85;p.v0=p.v;p.l0=p.l}}poke()}
function strike(){const now=performance.now();P.forEach(p=>{if(p.on){p.on=false;p.t=now;p.d=calm?-9999:(g.R-1-p.r)*70+Math.abs(p.c-(g.C-1)/2)*25;p.v0=p.v;p.l0=p.l}});poke()}
function size(){const r=box.getBoundingClientRect();W=r.width;H=r.height;if(!W)return;dpr=Math.min(devicePixelRatio||1,2)*Q;const m=Math.sqrt(2600000/(W*H*dpr*dpr));if(m<1)dpr*=m;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 let s;if(L==='d'){const fit=Math.min((H-200)/((g.edge-g.top)*g.ih),W/(g.iw*.66));s=fit;img={w:g.iw*s,h:g.ih*s,x:(W-g.iw*s)/2,y:-g.top*g.ih*s+4}}else{s=W/g.iw;img={w:g.iw*s,h:g.ih*s,x:(W-g.iw*s)/2,y:0}}
 wall={x:img.x+g.w[0]*img.w,y:img.y+g.w[2]*img.h,w:(g.w[1]-g.w[0])*img.w,h:(g.w[3]-g.w[2])*img.h};wall.s=wall.w/g.C;
 pc=mk(Math.max(2,Math.round(wall.w*dpr)),Math.max(2,Math.round(wall.h*dpr)));px=pc.getContext('2d');wc=mk(pc.width,pc.height);wx=wc.getContext('2d');{const q=Math.max(3,Math.round(pc.width/g.C/26)),t=mk(q,q),y=t.getContext('2d');y.fillStyle=`rgba(2,4,14,${dpr<1.5?.11:.2})`;y.fillRect(0,q-1,q,1);y.fillRect(q-1,0,1,q-1);led=wx.createPattern(t,'repeat')}cue.style.top=wall.y+wall.h*(L==='d'?.77:.70)+'px';cue.classList.add('on');poke()}
function draw(now){const a=A[L];if(!a||!W)return false;let moving=false;
 for(const p of P){const e=now-p.t-p.d;let v,l;if(p.on){v=(p.v0||0)+(1-(p.v0||0))*ease(e/520);l=(p.l0||0)+(1-(p.l0||0))*smooth((e-260)/620);if(e<900)moving=true}else{l=(p.l0||0)*(1-smooth(e/320));v=(p.v0||0)*(1-smooth((e-180)/320));if(e<520)moving=true}if(p.t===0){v=0;l=0;moving=moving&&p.on}p.v=v;p.l=l}
 const ft=full()?1:0;if(Math.abs(fin-ft)>.004){fin+=(ft-fin)*(calm?1:.07);moving=true}else fin=ft;
 if(mix<1){mix=calm?1:Math.min(1,mix+.06);moving=true}const nt=name?1:0;if(nt)shown=name;if(nameA!==nt){nameA=calm?nt:Math.max(0,Math.min(1,nameA+(nt?.08:-.08)));moving=true}
 const w=pc.width,ht=pc.height;PIC[pic](px,w,ht,T);if(mix<1){px.save();px.globalAlpha=1-mix;PIC_OLD(px,w,ht);px.restore()}words(px,w,ht,nameA);
 // light in the room
 ax.imageSmoothingEnabled=true;ax.imageSmoothingQuality='high';const m1=mid();m1.x.drawImage(pc,0,0,m1.c.width,m1.c.height);ax.drawImage(m1.c,0,0,g.C,g.R);const d=ax.getImageData(0,0,g.C,g.R).data;
 if(a.pass){const n=g.t[0]*g.t[1],R=buf(n);R[0].fill(0);R[1].fill(0);R[2].fill(0);for(const p of P){if(p.l<.004)continue;const i=(p.r*g.C+p.c)*4,f=a.pass[p.r*g.C+p.c],k=6.8*p.l,cr=k*Math.pow(d[i]/255,2.2),cg=k*Math.pow(d[i+1]/255,2.2),cb=k*Math.pow(d[i+2]/255,2.2),r=R[0],gg=R[1],b=R[2];for(let j=0;j<n;j++){const v=f[j];r[j]+=v*cr;gg[j]+=v*cg;b[j]+=v*cb}}
  const o=ld.data;for(let j=0;j<n;j++){o[j*4]=GM(R[0][j]);o[j*4+1]=GM(R[1][j]);o[j*4+2]=GM(R[2][j])}lx.putImageData(ld,0,0)}
 // the wall itself
 const s=w/g.C;wx.globalCompositeOperation='source-over';wx.clearRect(0,0,w,ht);
 for(const p of P)if(p.v<.98){const X=p.c*s,Y=p.r*s,hv=hover&&hover.c===p.c&&p.r<=hover.r;wx.strokeStyle=hv?'rgba(255,255,255,.75)':'rgba(190,215,255,.17)';wx.fillStyle=hv?'rgba(120,180,255,.16)':'rgba(120,170,255,.022)';wx.lineWidth=Math.max(1,dpr);wx.fillRect(X+2*dpr,Y+2*dpr,s-4*dpr,s-4*dpr);wx.strokeRect(X+2*dpr,Y+2*dpr,s-4*dpr,s-4*dpr)}
 for(const p of P){if(p.v<=0)continue;const X=p.c*s,Y=p.r*s,z=.94+.06*p.v,o=s*(1-z)/2,dy=(1-p.v)*s*.12;wx.save();wx.globalAlpha=Math.min(1,p.v*1.4);wx.translate(X+o,Y+o+dy);wx.scale(z,z);wx.fillStyle='#07090d';wx.fillRect(0,0,s+.6,s+.6);if(p.l<1){wx.strokeStyle='rgba(120,150,190,.35)';wx.lineWidth=dpr;wx.strokeRect(dpr,dpr,s-2*dpr,s-2*dpr);wx.beginPath();wx.moveTo(s*.5,s*.1);wx.lineTo(s*.5,s*.9);wx.moveTo(s*.1,s*.5);wx.lineTo(s*.9,s*.5);wx.stroke()}
  if(p.l>0){wx.globalAlpha*=p.l;wx.drawImage(pc,X,Y,s,s,0,0,s+.5,s+.5)}wx.restore()}
 wx.strokeStyle='rgba(4,8,20,.38)';wx.lineWidth=Math.max(1,.9*dpr);wx.beginPath();for(let c=1;c<g.C;c++){const n=Math.max(litTo(c-1),litTo(c));if(n){wx.moveTo(Math.round(c*s)+.5,0);wx.lineTo(Math.round(c*s)+.5,n*s)}}for(const p of P)if(p.r&&p.v>.5){wx.moveTo(p.c*s,Math.round(p.r*s)+.5);wx.lineTo((p.c+1)*s,Math.round(p.r*s)+.5)}wx.stroke();
 if(led){wx.globalCompositeOperation='source-atop';wx.fillStyle=led;wx.fillRect(0,0,w,ht)}
 if(a.mask){wx.globalCompositeOperation='destination-in';wx.drawImage(a.mask,0,0,w,ht)}
 // put it together
 x.setTransform(dpr,0,0,dpr,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#030408';x.fillRect(0,0,W,H);x.imageSmoothingQuality='high';if(a.stage)x.drawImage(a.stage,img.x,img.y,img.w,img.h);else{const f=x.createLinearGradient(0,0,0,wall.y+wall.h*1.25);f.addColorStop(0,'#04070f');f.addColorStop(.8,'#0b2247');f.addColorStop(1,'#04070f');x.fillStyle=f;x.fillRect(0,0,W,H)}x.globalCompositeOperation='screen';x.drawImage(lc,img.x,img.y,img.w,img.h);x.globalCompositeOperation='source-over';x.drawImage(wc,wall.x,wall.y,wall.w,wall.h);
 bx.clearRect(0,0,bl.width,bl.height);for(const p of P)if(p.l>0){const i=(p.r*g.C+p.c)*4;bx.fillStyle=`rgba(${d[i]},${d[i+1]},${d[i+2]},${p.l})`;bx.fillRect(2+p.c*2,2+p.r*2,2,2)}const q=wall.s/2;x.globalCompositeOperation='screen';x.globalAlpha=.16;x.drawImage(bl,wall.x-q*2,wall.y-q*2,bl.width*q,bl.height*q);
 if(fin>0&&a.beams){x.globalAlpha=fin;x.drawImage(a.beams,img.x,img.y,img.w,img.h)}x.globalAlpha=1;x.globalCompositeOperation='source-over';
 if(L==='d'){const f=x.createLinearGradient(0,0,W,0),e=Math.max(0,img.x)/W+.0001;if(img.x>-W*.04){f.addColorStop(0,'#030408');f.addColorStop(Math.min(.4,e),'#030408');f.addColorStop(Math.min(.48,e+.12),'#03040800');f.addColorStop(Math.max(.52,1-e-.12),'#03040800');f.addColorStop(Math.max(.6,1-e),'#030408');f.addColorStop(1,'#030408');x.fillStyle=f;x.fillRect(0,0,W,H)}}
 return moving}
const litTo=c=>{let n=0;while(n<g.R&&at(c,n).v>.5)n++;return n};
let B=null,M1=null;const buf=n=>(!B||B[0].length!==n)?B=[0,1,2].map(()=>new Float32Array(n)):B;
const mid=()=>{const w=g.C*8,h=g.R*8;if(!M1||M1.c.width!==w||M1.c.height!==h){const c=mk(w,h);M1={c,x:c.getContext('2d')};M1.x.imageSmoothingQuality='high'}return M1};
const LUT=new Uint8ClampedArray(4097);for(let i=0;i<4097;i++)LUT[i]=255*Math.pow(i/4096,1/2.2);const GM=v=>LUT[v>=1?4096:v*4096|0];
let oc=null;function PIC_OLD(c,w,h){if(!oc||oc.width!==w)oc=mk(w,h);PIC[oldPic](oc.getContext('2d'),w,h,T);c.drawImage(oc,0,0)}
// clock: about 30 frames a second, slower if the machine is slow, stopped when off screen
let raf=0,prev=0,gap=30,slow=0,cnt=0;
function tick(now){raf=0;if(!ready||!seen||document.hidden)return;if(now-prev>=gap){const dt=Math.min(.1,(now-prev)/1000);prev=now;if(!paused)T+=dt;const t0=performance.now(),mv=draw(now),c=performance.now()-t0;dirty=mv;if(cnt++>3){slow=slow*.8+c*.2;if(slow>26&&Q>.5){Q*=.75;cnt=0;slow=0;size()}else gap=slow>45?160:slow>24?90:30}}
 if(!paused||dirty)raf=requestAnimationFrame(tick)}
function poke(){dirty=true;if(!raf)raf=requestAnimationFrame(tick)}
// hands
const cell=e=>{const r=box.getBoundingClientRect(),X=e.clientX-r.left-wall.x,Y=e.clientY-r.top-wall.y;if(X<0||X>=wall.w||Y<-wall.s*.6||Y>=wall.h+wall.s*.6)return null;return{c:Math.floor(X/wall.s),r:Math.max(0,Math.min(g.R-1,Math.floor(Y/wall.s)))}};
let down=false,pt=null,tap=null;
const used=()=>{if(!touched){touched=true;cue.classList.add('off')}},label=()=>{const f=full();all.textContent=f?'Take it down':'Build the whole wall';add.disabled=f;all.classList.toggle('main',f);add.classList.toggle('main',!f);keep=null;if(f&&!done){done=true;say.textContent='The wall is complete and the stage lights are up.'}if(!f)done=false};
let done=false;const add=document.getElementById('add'),all=document.getElementById('all');
const paint=(a,b)=>{const n=Math.max(Math.abs(a.c-b.c),1);for(let i=0;i<=n;i++){const c=Math.round(a.c+(b.c-a.c)*i/n),r=Math.round(a.r+(b.r-a.r)*i/n);if(h(c)<=r)hang(c,r+1)}label()};
box.addEventListener('pointerdown',e=>{if(!ready||e.button)return;const k=cell(e);if(!k)return;if(e.pointerType==='touch'){tap={k,x:e.clientX,y:e.clientY};return}down=true;pt=k;box.setPointerCapture(e.pointerId);used();paint(k,k)});
box.addEventListener('pointermove',e=>{if(!ready)return;const k=cell(e);if(tap&&!down){if(Math.abs(e.clientX-tap.x)>7&&Math.abs(e.clientX-tap.x)>Math.abs(e.clientY-tap.y)){down=true;pt=tap.k;used();paint(pt,pt);try{box.setPointerCapture(e.pointerId)}catch(_){}}}
 if(down&&k){paint(pt||k,k);pt=k}else if(down)pt=null;if(e.pointerType!=='touch'){const n=k&&h(k.c)<=k.r?k:null;if((n&&n.c)!==(hover&&hover.c)||(n&&n.r)!==(hover&&hover.r)){hover=n;poke()}}});
const up=e=>{if(tap&&!down&&e.type==='pointerup'){used();paint(tap.k,tap.k)}down=false;tap=null;pt=null};box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);box.addEventListener('pointerleave',()=>{if(hover){hover=null;poke()}});
add.addEventListener('click',()=>{if(!ready)return;used();let b=null;for(let c=0;c<g.C;c++){const n=h(c);if(n<g.R){const s=n*100+Math.abs(c-(g.C-1)/2);if(!b||s<b.s)b={s,c,n}}}if(b)hang(b.c,b.n+1);label();if(!full())say.textContent='Panel added.'});
all.addEventListener('click',()=>{if(!ready)return;used();if(full()){strike();label();say.textContent='The wall is down.'}else{for(let c=0;c<g.C;c++)hang(c,g.R,calm?-9999:Math.abs(c-(g.C-1)/2)*60);label()}});
document.querySelectorAll('input[name=pic]').forEach(i=>i.addEventListener('change',()=>{oldPic=pic;pic=+i.value;mix=0;poke()}));
document.getElementById('nm').addEventListener('input',e=>{name=e.target.value.trim();poke()});
const pb=document.getElementById('pause'),setP=()=>{pb.setAttribute('aria-pressed',paused);pb.querySelector('.vh').textContent=paused?'Play the picture':'Pause the picture'};pb.addEventListener('click',()=>{paused=!paused;setP();poke()});setP();
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)poke()},{rootMargin:'60px'}).observe(box);document.addEventListener('visibilitychange',poke);
const kind=()=>innerWidth<=760?'m':'d';let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(kind()!==L){if(touched){keep={f:full(),h:[...Array(g.C)].map((_,c)=>h(c)/g.R)}}ready=false;setup(kind())}else size()},120)});
if(document.fonts)document.fonts.load('600 40px Notch').then(poke).catch(()=>{});
setup(kind());
})();
