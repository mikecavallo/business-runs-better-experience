/* Cuts text into a material: height map, then per-pixel light on a 2D canvas. */
(()=>{
const N=256,T=new Float32Array(N*N);{let s=7;for(let i=0;i<N*N;i++){s=(s*16807)%2147483647;T[i]=s/2147483647}}
const ns=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y);let u=x-xi,v=y-yi;u=u*u*(3-2*u);v=v*v*(3-2*v);const a=xi&255,b=(xi+1)&255,c=(yi&255)*N,d=((yi+1)&255)*N;return (T[c+a]*(1-u)+T[c+b]*u)*(1-v)+(T[d+a]*(1-u)+T[d+b]*u)*v};
const cl=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
/* distance to the nearest pixel where src is 1 */
function edt(src,W,H){const I=1e9,g=new Float32Array(W*H),n=Math.max(W,H),f=new Float32Array(n),d=new Float32Array(n),v=new Int32Array(n),z=new Float32Array(n+1);
const run=(len)=>{let k=0;v[0]=0;z[0]=-I;z[1]=I;for(let q=1;q<len;q++){let s;do{const r=v[k];s=((f[q]+q*q)-(f[r]+r*r))/(2*q-2*r)}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=I}k=0;for(let q=0;q<len;q++){while(z[k+1]<q)k++;const r=v[k];d[q]=(q-r)*(q-r)+f[r]}};
for(let x=0;x<W;x++){for(let y=0;y<H;y++)f[y]=src[y*W+x]?0:1e7;run(H);for(let y=0;y<H;y++)g[y*W+x]=d[y]}
for(let y=0;y<H;y++){const o=y*W;for(let x=0;x<W;x++)f[x]=g[o+x];run(W);for(let x=0;x<W;x++)g[o+x]=Math.sqrt(d[x])}return g}
/* materials: m(x,y,i,o) with i=depth inside a letter, o=distance outside; writes h,r,g,b,gloss into q */
const M={
redwood:{dust:'#d08a5c',how:'blast',shine:18,f(x,y,i,o,q,z){const w=ns(x*.0032,y*.011)*46+ns(x*.012,y*.03)*7,b=Math.sin((y+w)*.19)*.5+.5,fb=ns(x*.018,y*1.1),k=b*.62+fb*.38;
 if(i>0){q.h=9*z*ss(0,3.2*z,i)+fb*.3*z;const e=ss(.5*z,2.4*z,i);q.r=120+e*122;q.g=52+e*176;q.b=26+e*170;q.s=.22}
 else{q.h=-(k*4.6)-ns(x*.5,y*.5)*.9;q.r=108+k*84;q.g=40+k*46;q.b=20+k*26;q.s=.05;const a=ss(9*z,0,o)*.38;q.r*=1-a;q.g*=1-a;q.b*=1-a}}},
vcarved:{dust:'#e8c468',how:'route',shine:34,f(x,y,i,o,q,z){const p=ns(x*.7,y*.7);if(i>0){q.h=-i*1.02;const n=ns(x*.09,y*.09)*.5+p*.5;q.r=226+n*29;q.g=160+n*34;q.b=46+n*30;q.s=.85}
 else{q.h=p*.34;q.r=17;q.g=62;q.b=43;q.s=.3}}},
bronze:{dust:'#ffb040',how:'pour',shine:26,f(x,y,i,o,q,z){const p=ns(x*.36,y*.36),p2=ns(x*.7+9,y*.7);if(i>0){const l=ns(x*.012,y*1.6);q.h=10*z*ss(-.5,4.2*z,i)+l*.34*z;const e=ss(.4*z,3.4*z,i);q.r=140+e*92+l*22;q.g=92+e*76+l*18;q.b=42+e*50+l*12;q.s=.35+e*.65}
 else{const c=ss(.3,.75,p);q.h=c*1.5+p2*.5;q.r=46+c*15;q.g=29+c*10;q.b=17+c*6;q.s=.22;const a=ss(8*z,0,o)*.4;q.r*=1-a;q.g*=1-a;q.b*=1-a}}},
granite:{dust:'#d9dcd8',how:'blast',shine:70,f(x,y,i,o,q,z){const a=ns(x*.36,y*.36),b=ns(x*.8+40,y*.8),c=ns(x*.13+9,y*.13);let v=150+(a-.5)*70+(c-.5)*36;if(b>.79)v-=92*ss(.79,.9,b);if(a>.77)v+=46;
 if(i>0){const n=ns(x*.6,y*.6);q.h=-6.4*z*ss(0,2.6*z,i)-n*1.5;q.r=34+n*16;q.g=40+n*16;q.b=42+n*16;q.s=.03}
 else{q.h=0;q.r=v*1.01;q.g=v*1.01;q.b=v;q.s=.5;if(o<1.6){q.r+=22;q.g+=22;q.b+=22}}}},
hdpe:{dust:'#f2f3ee',how:'route',shine:16,f(x,y,i,o,q,z){const p=ns(x*.46,y*.46);if(i>0){q.h=-5.4*z*ss(0,1.8*z,i)+Math.sin((x+y)*.9)*.07;q.r=240;q.g=241;q.b=234;q.s=.12}
 else{q.h=p*1.15;q.r=14+p*8;q.g=84+p*10;q.b=56+p*8;q.s=.24}}},
trex:{dust:'#cbb79c',how:'route',shine:12,f(x,y,i,o,q,z,H){const st=ns(x*.006,y*.34)*.6+ns(x*.004+9,y*.07)*.4,fk=ns(x*.55,y*.9);if(i>0){q.h=-5.6*z*ss(0,2*z,i);q.r=246;q.g=238;q.b=218;q.s=.08}
 else{q.h=st*1.5+fk*.7;const v=st*26+fk*13;q.r=88+v;q.g=74+v*.94;q.b=62+v*.86;q.s=.07}}}};
const FONT='"Quattrocento",Georgia,serif';
function lines(c,t,W,H,max){let best=null;const w=t.split(/\s+/).flatMap(x=>x.length>18?[x.slice(0,Math.ceil(x.length/2))+'-',x.slice(Math.ceil(x.length/2))]:[x]);const part=(n)=>{if(n>w.length)return null;let res=null;const go=(i,left,acc)=>{if(left===1){const a=[...acc,w.slice(i).join(' ')],m=Math.max(...a.map(s=>c.measureText(s).width));if(!res||m<res.m)res={m,a};return}for(let k=i+1;k<=w.length-left+1;k++)go(k,left-1,[...acc,w.slice(i,k).join(' ')])};go(0,n,[]);return res};
c.font='700 100px '+FONT;c.letterSpacing='2.4px';for(let n=1;n<=max;n++){const p=part(n);if(!p)break;const s=Math.min(W/p.m*100,H/(n*1.1-.12));if(!best||s>best.s*1.06)best={s,a:p.a}}return best}
class Slab{
constructor(cv){this.cv=cv;this.c=cv.getContext('2d');this.L={x:.3,y:-.1};this.mat='redwood';this.text='';this.busy=0;this.step=1}
size(){const r=this.cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),k=Math.min(1,Math.sqrt((r.width<600?420000:820000)/(r.width*d*r.height*d)));this.W=Math.round(r.width*d*k);this.H=Math.round(r.height*d*k);this.u=this.W/r.width;this.cv.width=this.W;this.cv.height=this.H;this.img=this.c.createImageData(this.W,this.H);this.base=null;this.blank=null}
/* the letters and the border, as a mask */
mask(t){const {W,H,u}=this,m=document.createElement('canvas');m.width=W;m.height=H;const c=m.getContext('2d',{willReadFrequently:true}),small=W/u<600,p=(small?16:30)*u,q=(small?16:26)*u,lw=(small?4:6)*u;c.strokeStyle=c.fillStyle='#fff';c.lineJoin='round';this.z=1;if(this.plain){this.z=cl(H*.86/u/150,.2,1);c.font=`700 ${H*.86}px ${FONT}`;c.textAlign='center';c.fillText(t,W/2,H*.8);return c.getImageData(0,0,W,H).data}
c.lineWidth=lw;c.beginPath();c.moveTo(p+q,p);c.lineTo(W-p-q,p);c.arc(W-p,p,q,Math.PI,Math.PI/2,true);c.lineTo(W-p,H-p-q);c.arc(W-p,H-p,q,-Math.PI/2,Math.PI,true);c.lineTo(p+q,H-p);c.arc(p,H-p,q,0,-Math.PI/2,true);c.lineTo(p,p+q);c.arc(p,p,q,Math.PI/2,0,true);c.closePath();c.stroke();
if(!t)return c.getImageData(0,0,W,H).data;const iw=W-2*p-(small?30:150)*u,ih=H-2*p-(small?34:54)*u,b=lines(c,t,iw,ih,small?4:3),s=Math.min(b.s,H*.46);c.font=`700 ${s}px ${FONT}`;c.textAlign='center';c.textBaseline='alphabetic';const lh=s*1.1,y0=H/2-lh*(b.a.length-1)/2+s*.335;const cs=s/u;this.z=cl(cs/150,.16,1);c.lineWidth=s*(cs<90?.05:.034);c.letterSpacing=s*.024+'px';b.a.forEach((l,i)=>{c.strokeText(l,W/2,y0+i*lh);c.fillText(l,W/2,y0+i*lh)});this.lh=lh;this.box=[W/2-iw/2,H/2-lh*b.a.length/2,iw,lh*b.a.length];
return c.getImageData(0,0,W,H).data}
build(t,mat){const {W,H}=this,n=W*H,a=this.mask(t),A=new Uint8Array(n),B=new Uint8Array(n);for(let i=0;i<n;i++){const v=a[i*4+3]>127;A[i]=v;B[i]=!v}
const inn=edt(B,W,H),out=edt(A,W,H),f=M[mat].f,q={h:0,r:0,g:0,b:0,s:0},h=new Float32Array(n),col=new Float32Array(n*4),k=1/this.u;
for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){const al=a[i*4+3]/255;f(x*k*1.0,y*k,A[i]?(inn[i]-.5)*k+(al-.5)*.4:0,(out[i])*k,q,this.z,H*k);h[i]=q.h*this.u;const j=i*4;col[j]=q.r;col[j+1]=q.g;col[j+2]=q.b;col[j+3]=q.s}
const h0=h.slice(),c0=col.slice();for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(inn[i]>1.6||out[i]>1.6)continue;h[i]=(h0[i]*4+(h0[i-1]+h0[i+1]+h0[i-W]+h0[i+W])*2+h0[i-W-1]+h0[i-W+1]+h0[i+W-1]+h0[i+W+1])/16;for(let k=0;k<3;k++){const j=i*4+k,w=W*4;col[j]=(c0[j]*4+(c0[j-4]+c0[j+4]+c0[j-w]+c0[j+w])*2+c0[j-w-4]+c0[j-w+4]+c0[j+w-4]+c0[j+w+4])/16}}
const nx=new Float32Array(n),ny=new Float32Array(n);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,l=h[x?i-1:i],r=h[x<W-1?i+1:i],up=h[y?i-W:i],dn=h[y<H-1?i+W:i];let gx=(l-r)*.5,gy=(up-dn)*.5;const m=1/Math.sqrt(gx*gx+gy*gy+1);nx[i]=gx*m;ny[i]=gy*m}
return {h,col,nx,ny,mat,z:this.z}}
/* light the slab into img */
lit(S,img){const {W,H,u}=this,d=img.data,{h,col,nx,ny}=S,sh=M[S.mat].shine,lx=this.L.x*W,ly=this.L.y*H,z=.34*Math.max(W,H*1.7),z2=z*z;
let dx=lx-W/2,dy=ly-H/2;const dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl,sl=z/Math.max(dl,z*.35);const sm=[2,5,9].map(k=>{k*=u*(.35+.65*S.z);return {o:Math.round(uy*k)*W+Math.round(ux*k),t:sl*k*.8}}),n=W*H;
const pw=new Float32Array(257);for(let i=0;i<=256;i++)pw[i]=Math.pow(i/256,sh);
for(let y=0,i=0;y<H;y++){const ry=ly-y;for(let x=0;x<W;x++,i++){const rx=lx-x,iv=1/Math.sqrt(rx*rx+ry*ry+z2),a=nx[i],b=ny[i],nz=Math.sqrt(1-a*a-b*b),Lz=z*iv;let df=a*rx*iv+b*ry*iv+nz*Lz;if(df<0)df=0;
let s=1;for(let k=0;k<3;k++){const j=i+sm[k].o;if(j>=0&&j<n){const e=h[j]-h[i]-sm[k].t;if(e>0){const v=1-e*.42;if(v<s)s=v}}}if(s<.34)s=.34;
const hz=Lz+1,hx=rx*iv,hy=ry*iv,hn=(a*hx+b*hy+nz*hz)/Math.sqrt(hx*hx+hy*hy+hz*hz),j=i*4,sp=hn>0?pw[(hn*256)|0]*col[j+3]*s*150:0,f=.3+df*s*(.62+.46*Lz);
d[j]=col[j]*f*1.03+sp;d[j+1]=col[j+1]*f+sp*.93;d[j+2]=col[j+2]*f*.97+sp*.8;d[j+3]=255}}}
paint(){if(!this.cut)return;const t=performance.now();this.lit(this.cut,this.img);this.c.putImageData(this.img,0,0);this.ms=performance.now()-t}
set(t,mat){this.stop();this.text=t;this.mat=mat;this.cut=this.build(t,mat);this.paint()}
stop(){cancelAnimationFrame(this.raf);this.raf=0;this.busy=0;this.want=0}
light(x,y){this.L={x,y};if(this.busy){this.want=1;return}if(!this.raf)this.raf=requestAnimationFrame(()=>{this.raf=0;this.paint()})}
sweep(){const t0=performance.now(),a={x:-.15,y:.1},b={x:.3,y:-.1};this.busy=1;const f=()=>{const k=cl((performance.now()-t0)/1300,0,1),e=1-Math.pow(1-k,3);this.L={x:a.x+(1.05-a.x)*Math.sin(e*Math.PI*.5)*(1-e)+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e};this.paint();if(k<1&&!this.want)this.raf=requestAnimationFrame(f);else{this.raf=0;this.busy=0}};this.raf=requestAnimationFrame(f)}
/* show the work being done: router, sandblast or hot pour */
make(t,mat){this.stop();this.busy=1;const {W,H,u}=this,how=M[mat].how,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
const old=mk();old.getContext('2d').drawImage(this.cv,0,0);this.text=t;this.mat=mat;this.L={x:.3,y:-.1};
if(!this.blank||this.blank.k!=mat+W){const b=this.build('',mat);this.lit(b,this.img);const c=mk();c.getContext('2d').putImageData(this.img,0,0);this.blank={k:mat+W,c}}
this.cut=this.build(t,mat);this.lit(this.cut,this.img);const done=mk();done.getContext('2d').putImageData(this.img,0,0);
const m=mk(),mc=m.getContext('2d'),tp=mk(),tc=tp.getContext('2d'),c=this.c,[bx,by,bw,bh]=this.box,rows=Math.max(1,Math.round(bh/this.lh)),lh=this.lh,D=how=='pour'?1700:1000+rows*520;
let hot;if(how=='pour'){hot=mk();const g=hot.getContext('2d');g.putImageData(new ImageData(new Uint8ClampedArray(this.mask(t)),W,H),0,0);g.globalCompositeOperation='source-in';g.fillStyle='#ffd98a';g.fillRect(0,0,W,H)}
const at=k=>{const r=Math.min(rows-1,Math.floor(k*rows)),f=k*rows-r,z=f*Math.max(7,bw/lh*2.6);const tri=Math.abs(((z+ .5)%2)-1);return [bx-lh*.1+f*(bw+lh*.2),by+r*lh+lh*(.06+.9*tri)]};
const br=how=='route'?lh*.36:lh*.62,chips=[];mc.lineCap=mc.lineJoin='round';let last=0;const t0=performance.now()+140;
const f=()=>{const now=performance.now(),k=cl((now-t0)/D,0,1);
if(how=='pour'){const cool=1-ss(.18,1,k);c.globalAlpha=1;c.drawImage(this.blank.c,0,0);c.globalAlpha=ss(0,.2,k);c.drawImage(done,0,0);c.globalCompositeOperation='lighter';c.globalAlpha=cool*.5*ss(0,.12,k);c.fillStyle='#c23c04';c.fillRect(0,0,W,H);c.globalAlpha=Math.min(1,cool*1.25)*ss(0,.16,k);c.drawImage(hot,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1}
else{for(let s=last;s<=k;s+=.0035){const [x,y]=at(s);if(how=='route'){mc.beginPath();mc.arc(x,y,br,0,7);mc.fill()}else{const g=mc.createRadialGradient(x,y,0,x,y,br);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');mc.fillStyle=g;mc.fillRect(x-br,y-br,br*2,br*2)}last=s+.0035}
if(k>.93){mc.globalAlpha=1;mc.fillStyle=`rgba(0,0,0,${(k-.93)*5})`;mc.fillRect(0,0,W,H);mc.fillStyle='#000'}
tc.globalCompositeOperation='copy';tc.drawImage(m,0,0);tc.globalCompositeOperation='source-in';tc.drawImage(done,0,0);c.globalAlpha=1;c.drawImage(this.blank.c,0,0);c.drawImage(tp,0,0);
if(k>0&&k<1){const [x,y]=at(k),cc=M[mat].dust;for(let i=0;i<(how=='route'?4:12);i++){const a=Math.random()*6.3,v=(1+Math.random()*(how=='route'?6:9))*u;chips.push({x,y,a:Math.cos(a)*v,b:Math.sin(a)*v-1.5*u,l:1})}
c.fillStyle=cc;for(let i=chips.length;i--;){const p=chips[i];p.x+=p.a;p.y+=p.b;p.a*=.93;p.b=p.b*.93+.22*u;p.l-=.05;if(p.l<=0){chips.splice(i,1);continue}c.globalAlpha=p.l;const z=(how=='route'?3:1.7)*u;c.fillRect(p.x,p.y,z,z)}c.globalAlpha=1;
if(how=='route'){const R=Math.min(26*u,lh*.2);c.fillStyle='rgba(0,0,0,.34)';c.beginPath();c.arc(x+R*.7,y+R*.9,R*1.1,0,7);c.fill();const g=c.createRadialGradient(x-R*.35,y-R*.4,1,x,y,R);g.addColorStop(0,'#f4f6f5');g.addColorStop(.55,'#8d9591');g.addColorStop(1,'#3b423e');c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,7);c.fill();c.save();c.translate(x,y);c.rotate(now/38);c.fillStyle='#1b201d';c.beginPath();for(let i=0;i<6;i++){c.lineTo(Math.cos(i*1.0472)*R*.5,Math.sin(i*1.0472)*R*.5)}c.fill();c.restore()}}}
if(now<t0+80){c.globalAlpha=cl(1-(now-t0+140)/220,0,1);c.drawImage(old,0,0);c.globalAlpha=1}
if(k<1)this.raf=requestAnimationFrame(f);else{this.raf=0;this.busy=0;this.paint()}};this.raf=requestAnimationFrame(f)}
}
window.Carve={Slab,M};
})();
