const TP=[[0,0,468,281,966,692],[470,0,487,300,990,691],[959,0,509,312,1011,689],[0,314,532,317,1031,685],[534,314,558,315,1049,678],[1094,314,576,304,1064,670],[0,633,566,296,1074,646],[568,633,559,281,1081,618],[1129,633,555,255,1085,587],[0,931,555,221,1085,553],[557,931,559,181,1081,513],[1118,931,566,140,1074,469],[0,1154,576,114,1064,423],[578,1154,590,94,1050,364],[1170,1154,607,106,1033,282],[0,1270,626,146,1014,204],[628,1270,647,173,993,144],[0,1445,669,189,971,100],[671,1445,692,312,948,70],[0,1759,650,365,925,50],[652,1759,615,400,902,34],[0,2161,607,419,881,18],[609,2161,623,422,860,0],[0,2585,633,414,842,-9]];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nav=$('#nav'),bg=$('.burger'),menu=o=>{nav.classList.toggle('on',o);bg.setAttribute('aria-expanded',o)};bg.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);addEventListener('keydown',e=>e.key=='Escape'&&menu(false));
// contact form and crew counter (preview only, nothing is sent)
{const f=$('form'),n=$('#n');let k=4;const put=v=>{k=Math.max(1,Math.min(99,v));n.value=k;const s=Math.min(k,20);hd.innerHTML='<svg viewBox="0 0 44 52"><path fill-rule="evenodd" d="M22 1C36 1 42 10 42 23L40 40Q36 51 22 51T4 40L2 23C2 10 8 1 22 1ZM9 17V30H35V17Z"/></svg>'.repeat(s)+(k>s?`<b>+${k-s}</b>`:'')};const hd=$('#hoods');put(4);$('#less').onclick=()=>put(k-1);$('#more').onclick=()=>put(k+1);
$('#crewgo').onclick=()=>{f.m.value=`We need ${k} welder${k>1?'s':''}/fitter${k>1?'s':''} to get back on schedule.`};
f.onsubmit=e=>{e.preventDefault();$('.ok').textContent='This is a design preview, so nothing was sent. Please call Roca at 919-362-1937.'}}
// ---- the joint. The pictures come from one 3D model; this rebuilds its camera so that every pixel knows how far round the pipe it is.
const cl=(x,a,b)=>x<a?a:x>b?b:x,ss=(a,b,x)=>(x=cl((x-a)/(b-a),0,1),x*x*(3-2*x)),lerp=(a,b,t)=>a+(b-a)*t;
const yaw=-.62,pt=.36,DI=6.4,fov=.46,SX=.27,SY=.11,CR=Math.cos(.10),SR=Math.sin(.10);
const f0=[Math.sin(yaw)*Math.cos(pt),Math.sin(pt),Math.cos(yaw)*Math.cos(pt)],ro=f0.map(v=>v*DI),fw=f0.map(v=>-v);
let q0=Math.hypot(fw[2],fw[0]);const rt=[-fw[2]/q0,0,fw[0]/q0],up=[rt[1]*fw[2]-rt[2]*fw[1],rt[2]*fw[0]-rt[0]*fw[2],rt[0]*fw[1]-rt[1]*fw[0]];
const proj=(x,y,z)=>{const d=[x-ro[0],y-ro[1],z-ro[2]],D=d[0]*fw[0]+d[1]*fw[1]+d[2]*fw[2],a=(d[0]*rt[0]+d[1]*rt[1]+d[2]*rt[2])/D,b=(d[0]*up[0]+d[1]*up[1]+d[2]*up[2])/D,u=a*CR-b*SR,v=a*SR+b*CR;return[((u/fov+SX)+1)*960,540-(v/fov-SY)*960]};
const tipAt=p=>proj(-.012,1.02*Math.cos(p),1.02*Math.sin(p));
const NB=256,P0=2.95,PR=3.5,bOf=p=>(P0-p)/PR*NB,pOf=b=>P0-b/NB*PR,PS=2.56,PE=-.14;
function field(x0,y0,w,h,sc,R,cv){// for each pixel near the joint: which slice of the weld it is in, and how close to the bead
 const n=w*h,B=new Int16Array(n).fill(-1),G=new Uint8Array(n);let c=new Uint32Array(NB+1);
 for(let j=0,i=0;j<h;j++)for(let k=0;k<w;k++,i++){const X=(x0+k+.5)*sc,Y=(y0+j+.5)*sc,u=((X-960)/960-SX)*fov,v=-((Y-540)/960-SY)*fov,a=u*CR+v*SR,b=v*CR-u*SR,
  dx=fw[0]+rt[0]*a+up[0]*b,dy=fw[1]+rt[1]*a+up[1]*b,dz=fw[2]+rt[2]*a+up[2]*b,A=dy*dy+dz*dz,H=ro[1]*dy+ro[2]*dz,C=ro[1]*ro[1]+ro[2]*ro[2]-R*R,D=H*H-A*C,t=(-H-Math.sqrt(D>0?D:0))/A,x=ro[0]+t*dx,ax=Math.abs(x);
  if(ax>.52)continue;const y=ro[1]+t*dy,z=ro[2]+t*dz,m=Math.min(ax,.16),p=Math.atan2(z,y)+cv*m*m/.128;B[i]=cl(Math.floor(bOf(p)),0,NB-1);G[i]=A>0&&C-H*H/A<.03?Math.exp(-Math.pow(ax/.125,4))*255:0;c[B[i]+1]++}
 for(let i=0;i<NB;i++)c[i+1]+=c[i];const L=new Uint32Array(c[NB]),o=c.slice(),y1=new Uint16Array(NB).fill(65535),y2=new Uint16Array(NB);
 for(let i=0;i<n;i++){const b=B[i];if(b>=0){L[o[b]++]=i;const y=i/w|0;if(y<y1[b])y1[b]=y;if(y>y2[b])y2[b]=y}}return{L,c,G,y1,y2,w,h}}
const stage=$('#stage'),scene=$('#scene'),base=$('#base'),J=$('#j'),jx=J.getContext('2d',{alpha:false}),film=$('#film'),fin=$('.film .in'),X=$('#x'),grab=$('#grab'),sl=$('#s'),say=$('#say'),dimE=$('#dim');
const M=window.M={ready:false,q:1,fr:[]};
const Q=new Float32Array(NB*3),KN=[...Array(41)].map((_,i)=>Math.exp(-((i-20)**2)/128)),W=new Float32Array(NB*3),dn=new Uint8Array(NB),age=new Float32Array(NB).fill(99);let wd,wc,fd,V,Fv,FA,FB,im={};
const RX=880,RY=0,RW=1040,RH=1080,VX=1000,VY=180,VW=640,VH=820,FX=750,FY=135,FW=480,FH=615;
const pix=(i,x,y,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,x,y,w,h,0,0,w,h);return[c,g,g.getImageData(0,0,w,h)]};
function paint(b,f){// rebuild one slice of the joint: open steel, or the mix of the three welds its speed earned, plus the heat still in it
 const A=f?FA:FB,F=f?Fv:V,D=(f?fd:wd)[2].data,O=F[0],w1=W[b*3],w2=W[b*3+1],w3=W[b*3+2],w0=1-w1-w2-w3,h=f?0:Math.exp(-age[b]/1.7),r=255*Math.min(1,h*2.3),g=255*cl(h*1.75-.42,0,1),bl=230*cl(h*1.9-1.1,0,1);
 for(let k=A.c[b];k<A.c[b+1];k++){const p=A.L[k],i=p*4,m=A.G[p]/255,e=m*(1-h*.3);
  if(f){const s=O[i]*w0+F[1][i]*w1+F[2][i]*w2+F[3][i]*w3;D[i]=s*.84;D[i+1]=s*.96;D[i+2]=s}
  else for(let c=0;c<3;c++)D[i+c]=O[i+c]*w0+F[1][i+c]*w1+F[2][i+c]*w2+F[3][i+c]*w3+(c?c>1?bl:g:r)*m*(h>.012)}}
const flush=(A,d,a,b)=>{let y=1e9,z=0;for(let i=a;i<=b;i++)if(A.c[i+1]>A.c[i]){y=Math.min(y,A.y1[i]);z=Math.max(z,A.y2[i])}if(z>=y)d[1].putImageData(d[2],0,0,0,y,A.w,z-y+1)};
const SPR=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=g.createRadialGradient(128,128,0,128,128,128);[[0,1],[.05,.95],[.11,.5],[.22,.22],[.45,.07],[1,0]].forEach(([s,a])=>r.addColorStop(s,`rgba(205,228,255,${a})`));g.fillStyle=r;g.fillRect(0,0,256,256);return c})();
let mode='steady',p=PS,target=PS,on=0,lift=1,vel=0,drag=false,fx=0,fgoal=0,fvel=0,pw=0,ph=0,sc=1,ox=0,oy=0,FWp=0,done=false,wait=0,queue=null,auto=false,arc=0,live=false,last=0,dim=0,wob=0;
function size(){pw=stage.clientWidth;ph=stage.clientHeight;const m=innerWidth<=1020,w=m?Math.max(pw*(pw<600?2.3:1.5),ph*16/9):Math.max(pw,ph*16/9),h=w*9/16;sc=w/1920;ox=cl(pw*(m?.5:.715)-tipAt(1.2)[0]/1920*w,pw-w,0);oy=cl(ph*(m?.5:.565)-.525*h,ph-h,0);if(m)oy=cl(Math.min(oy,ph-60-tipAt(PS)[1]*sc),ph-h,0);
 stage.classList.add('set');scene.style.cssText=`left:${ox}px;top:${oy}px;width:${w}px`;
 FWp=Math.round(m?Math.min(pw*.56,330):Math.min(410,pw*.29));const a=tipAt(PE)[1]*sc+oy,b=tipAt(PS)[1]*sc+oy,t=Math.max(m?14:20,a-(m?24:44)),e=Math.min(ph-(m?14:24),b+(m?24:44));film.style.width=FWp+'px';film.style.height=e-t+'px';film.dataset.t=t;
 X.style.width=w+'px';X.style.height=h+'px';place();live=false}
const span=()=>{const c=tipAt(1.2)[0]*sc+ox-FWp/2;return[pw+30,c-(pw>700?.62:.30)*pw*(pw>1020?.6:1)]};// slider 0 = off to the right, 1 = past the joint
const centre=()=>{const[a,b]=span();return(a-(tipAt(1.2)[0]*sc+ox-FWp/2))/(a-b)};
function place(){const[a,b]=span(),x=Math.round(lerp(a,b,fx)*2)/2,t=+film.dataset.t;film.style.visibility=fx>.002?'visible':'hidden';film.style.transform=`translate(${x}px,${t}px)`;X.style.transform=`translate(${ox-x}px,${oy-t}px)`;if(document.activeElement!=sl||!M.sl)sl.value=fx*1000}
function mark(b,v){// speed (radians a second) decides what the slice becomes
 let f,s;if(mode!='hand'){f=+(mode=='fast');s=+(mode=='slow')}else{f=ss(.95,1.5,v);s=1-ss(.17,.27,v)}Q[b*3]=1-f-s;Q[b*3+1]=f;Q[b*3+2]=s;dn[b]=1;age[b]=0}
function even(a,z){for(let b=Math.max(0,a);b<=z&&b<NB;b++){if(!dn[b])continue;let s=0,x=0,y=0,v=0;for(let i=-20;i<=20;i++){const c=b+i;if(c<0||c>=NB||!dn[c])continue;const k=KN[i+20];s+=k;x+=k*Q[c*3];y+=k*Q[c*3+1];v+=k*Q[c*3+2]}W[b*3]=x/s;W[b*3+1]=y/s;W[b*3+2]=v/s}}
function weldTo(np,v){const a=Math.floor(bOf(p)),b=Math.floor(bOf(np));for(let i=Math.max(a,0);i<=b&&i<NB;i++)if(!dn[i])mark(i,v)}
function reset(m){mode=m;auto=false;W.fill(0);Q.fill(0);dn.fill(0);age.fill(99);for(let b=0;b<NB;b++){paint(b,0);paint(b,1)}flush(FB,wd,0,NB-1);flush(FA,fd,0,NB-1);p=target=PS;done=false;on=0;vel=0;arc=0;fgoal=0;lift=m=='hand'?0:1;wait=m=='hand'?0:.5;live=false;
 $$('.how button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==m))}
const TXT={fast:'Too fast. The root never filled, so a dark line runs down the weld on film.',steady:'Steady pace. On film the weld is an even band, slightly lighter than the pipe.',slow:'Too slow. Metal piled up and pushed inside, so the band is wide and uneven.',mix:'Uneven pace. Dark line where you rushed, wide patches where you lingered.',rush:'Uneven pace. A dark line shows on film where you rushed.',wait:'Uneven pace. The band is wider and lighter where you lingered.'};
function finish(){let l=0,g=-1;for(let b=0;b<NB;b++)if(dn[b]){l=b;if(g<0)g=b}for(let b=0;b<NB;b++)if(!dn[b]){const s=(b<l?g:l)*3;for(let c=0;c<3;c++)Q[b*3+c]=Q[s+c];dn[b]=1;age[b]=b>l?2.2+(b-l)*.03:9}
 even(0,NB-1);let s=0,f=0,z=0,n=0;for(let b=Math.floor(bOf(PS));b<bOf(PE);b++){s+=W[b*3];f+=W[b*3+1];z+=W[b*3+2];n++}say.textContent=TXT[s>n*.9?'steady':f>n*.75?'fast':z>n*.8?'slow':f<n*.06?'wait':z<n*.06?'rush':'mix'];done=true;on=0;for(let b=0;b<NB;b++)paint(b,1);flush(FA,fd,0,NB-1);M.mix=[s/n,f/n,z/n];wait=calm?0:.9}
function start(m){M.sl=0;reset(m);if(calm&&m!='hand'){const v=1;for(let b=0;b<NB;b++){mark(b,v);age[b]=99}finish();for(let b=0;b<NB;b++){age[b]=99;paint(b,0)}flush(FB,wd,0,NB-1);p=PE;fx=fgoal=centre();lift=1;live=false;place();return}
 if(m=='hand')tag.textContent='Drag the torch up the joint';say.textContent=m=='hand'?HAND:'Welding from the bottom up, the way the puddle climbs a fixed pipe.'}
function draw(t){// the working picture, only over the joint
 const w=Math.max(2,Math.round(RW*Math.min(sc*Math.min(devicePixelRatio||1,2),1)*M.q)),h=Math.round(w*RH/RW);if(J.width!=w){J.width=w;J.height=h}
 const k=w/RW;jx.setTransform(k,0,0,k,-RX*k,-RY*k);jx.globalAlpha=1;jx.globalCompositeOperation='source-over';jx.drawImage(im.base,RX,RY,RW,RH,RX,RY,RW,RH);jx.drawImage(wd[0],VX,VY);
 if(dim>.004){jx.globalAlpha=dim;jx.fillStyle='#000';jx.fillRect(RX,RY,RW,RH);jx.globalAlpha=1}
 const T=tipAt(p);
 if(arc>.01){const g=arc*wob,f=cl((2.70-p)/.4,0,7),i=Math.min(6,Math.floor(f)),u=f-i;jx.globalCompositeOperation='lighter';for(const[n,a]of[[i,1-u],[i+1,u]])if(a>.01){jx.globalAlpha=a*g;jx.drawImage(im.light,n%4*520,(n>>2)*485,520,485,RX,110,RW,970)}
  jx.globalAlpha=g;jx.drawImage(SPR,T[0]-230,T[1]-230,460,460);jx.globalAlpha=1;jx.globalCompositeOperation='source-over'}
 if(lift<1){const f=cl((2.80-p)/.135,0,23),i=Math.min(22,Math.round(f)),q=TP[i],pk=2.80-i*.135,A=tipAt(pk),ax=c=>{const n=1-ss(-.1,.95,c),g=c+.31+.5*n,m=.8/Math.hypot(1,.75*n),e=proj(.75*n*m,1.02*Math.cos(c)+m*Math.cos(g),1.02*Math.sin(c)+m*Math.sin(g)),z=tipAt(c);return[e[0]-z[0],e[1]-z[1]]},d=ax(p),e=ax(pk);let r=Math.atan2(d[1],d[0])-Math.atan2(e[1],e[0]);r=Math.atan2(Math.sin(r),Math.cos(r))*.5;
  const l=lift*lift*(3-2*lift);jx.save();jx.globalAlpha=1-l;jx.translate(T[0]+l*150,T[1]-l*20);jx.rotate(r);const s=1920/1440;jx.drawImage(im.torch,q[0],q[1],q[2],q[3],q[4]*s-A[0],q[5]*s-A[1],q[2]*s,q[3]*s);jx.restore()}
 if(arc>.01){jx.globalCompositeOperation='lighter';jx.globalAlpha=arc*wob;jx.drawImage(SPR,T[0]-70,T[1]-70,140,140);jx.globalCompositeOperation='source-over';jx.globalAlpha=1}}
let slow=0;
function tick(now){requestAnimationFrame(tick);const raw=now-last;last=now;if(!M.ready||raw>1500)return;const dt=Math.min(raw/1000,.12);if(stage.getBoundingClientRect().bottom<-40||document.hidden)return;
 if(wait>0)wait-=dt;let moving=false;
 if(!done){if(mode=='hand'){if(auto){on=1;const v=cl(vel,.42,2),np=p-v*dt;weldTo(np,vel);p=np}else if(drag){const v=cl((p-target)/.09,0,3.2),np=Math.max(PE,p-v*dt);vel=vel?lerp(vel,v,1-Math.exp(-dt/.16)):v;on=1;weldTo(np,Math.max(vel,.05));if(vel<.12){const b=cl(Math.floor(bOf(p)),0,NB-1);age[b]=0;hold+=dt;if(hold>.5){for(let i=Math.max(0,b-5);i<=b;i++)if(dn[i]){const s=Math.min(1,Q[i*3+2]+dt*.8),o=Q[i*3]+Q[i*3+1]||1;Q[i*3]*=(1-s)/o;Q[i*3+1]*=(1-s)/o;Q[i*3+2]=s}}}else hold=0;p=np}else on=0}
  else if(wait<=0){on=1;lift=0;const v={fast:1.45,steady:.42,slow:.27}[mode]*ss(0,.5,arc),np=p-v*dt;weldTo(np,v);p=Math.max(PE,np)}
  else lift=Math.max(0,lift-dt*2.4);
  if(p<=PE+(mode=='hand'?.07:.001)){drag=false;finish()}}
 else{lift=Math.min(1,lift+dt*1.5);if(wait<=0&&!M.sl&&fgoal==0)fgoal=centre()}
 arc+=((on?1:0)-arc)*(1-Math.exp(-dt/(on?.22:.16)));if(arc<.01&&!on)arc=0;dim=arc*.5;wob=1+.03*Math.sin(now*.0021)+.02*Math.sin(now*.0049);
 if(!done&&on){const b=Math.floor(bOf(p));even(b-32,b)}let a=NB,z=-1;for(let b=0;b<NB;b++)if(dn[b]&&age[b]<12){age[b]+=dt;paint(b,0);if(b<a)a=b;z=b}if(z>=0)flush(FB,wd,a,z);
 if(z>=0&&fx>0&&!done){for(let b=a;b<=z;b++)paint(b,1);flush(FA,fd,a,z)}
 if(Math.abs(fgoal-fx)>.0005&&!fdrag){const d=fgoal-fx;fvel=lerp(fvel,d*3.2,1-Math.exp(-dt/.14));fx+=fvel*dt;if(Math.abs(fgoal-fx)<.001)fx=fgoal;place();moving=true}
 const act=arc>0||z>=0||(lift>0&&lift<1)||drag;
 if(act||!live){if(act){slow=slow*.9+raw*.1;if(slow>24&&M.q>.5){M.q=Math.max(.5,M.q-.1);slow=17}}else M.q=1;draw(now);J.classList.add('on');dimE.style.opacity=dim;live=!act}
 else if(M.q<1&&!act){M.q=1;live=false}
 const T=tipAt(p);grab.style.transform=`translate(${T[0]*sc+ox}px,${T[1]*sc+oy}px)`;grab.classList.toggle('on',mode=='hand'&&!done&&!auto);grab.classList.toggle('wait',mode=='hand'&&!done&&!auto&&!drag);
 M.p=p;M.done=done;M.fx=fx;M.act=act}
let hold=0,fdrag=null;
// joint position nearest to the pointer
const near=(x,y)=>{let b=p,m=1e9;for(let c=PS;c>=PE;c-=.02){const t=tipAt(c),d=Math.hypot(t[0]*sc+ox-x,t[1]*sc+oy-y);if(d<m){m=d;b=c}}return b};
grab.onpointerdown=e=>{e.preventDefault();grab.setPointerCapture(e.pointerId);drag=true;hold=0;target=p;say.textContent=HAND};
grab.onpointermove=e=>{if(!drag)return;const r=stage.getBoundingClientRect();target=Math.min(p,near(e.clientX-r.left,e.clientY-r.top))};
// let go near the top and the joint finishes itself; let go earlier and it waits for you
const HAND='Drag the torch up the joint. Your pace decides the weld.',tag=$('#grab span');
grab.onpointerup=grab.onpointercancel=()=>{if(!drag)return;drag=false;if(done||p>PS-.03)return;if(p<PE+.34)auto=true;else{say.textContent='The arc is out. Pick the torch up again and carry on up the joint.';tag.textContent='Carry on from here'}};
film.onpointerdown=e=>{film.setPointerCapture(e.pointerId);fdrag={x:e.clientX,f:fx};M.sl=1};
film.onpointermove=e=>{if(fdrag){const[a,b]=span();fx=fgoal=cl(fdrag.f-(e.clientX-fdrag.x)/(a-b),.12,1);place()}};
film.onpointerup=film.onpointercancel=()=>fdrag=null;
sl.oninput=()=>{M.sl=1;fx=fgoal=sl.value/1000;fvel=0;place()};
$$('.how button').forEach(b=>b.onclick=()=>{if(!M.ready){queue=b.dataset.m;return}start(b.dataset.m);if(innerWidth<=1020&&stage.getBoundingClientRect().top<0)stage.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})});
const load=n=>new Promise((r,x)=>{const i=new Image;i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>r(i));i.onerror=x;i.src='assets/'+n+'.webp'});
size();new ResizeObserver(()=>size()).observe(stage);requestAnimationFrame(tick);
Promise.all(['pipe','weld1','weld2','weld3','film0','film1','film2','film3','light','torch'].map(load)).then(r=>{im={base:r[0],light:r[8],torch:r[9]};wd=pix(r[0],VX,VY,VW,VH);V=[new Uint8ClampedArray(wd[2].data),...r.slice(1,4).map(i=>pix(i,0,0,VW,VH)[2].data)];
 const all=pix(r[4],0,0,1440,810);{const d=all[2].data;for(let i=0;i<d.length;i+=4){d[i]*=.84;d[i+1]*=.96}all[1].putImageData(all[2],0,0)}X.width=1440;X.height=810;const xg=X.getContext('2d');xg.drawImage(all[0],0,0);
 const f0=pix(r[4],FX,FY,FW,FH);Fv=[f0[2].data,...r.slice(5,8).map(i=>pix(i,0,0,FW,FH)[2].data)];const D=xg.getImageData(FX,FY,FW,FH);fd=[X,{putImageData:(d,a,b,c,y,w,h)=>xg.putImageData(d,FX,FY,c,y,w,h)},D];
 FB=field(VX,VY,VW,VH,1,1.03,.55);FA=field(FX,FY,FW,FH,4/3,1.0,0);for(let b=0;b<NB;b++)paint(b,1);flush(FA,fd,0,NB-1);
 M.ready=true;start(queue||'steady')}).catch(()=>{});
