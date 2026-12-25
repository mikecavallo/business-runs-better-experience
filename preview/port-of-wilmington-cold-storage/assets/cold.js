(()=>{"use strict";
const $=s=>document.querySelector(s),still=matchMedia("(prefers-reduced-motion:reduce)").matches,phone=matchMedia("(max-width:820px)"),cl=(v,a,b)=>Math.min(b,Math.max(a,v));
/* ---- the freezer window ---- */
const temp=$("#temp"),deg=$("#deg"),sec=$("#top"),cv=$("#ice"),g=cv.getContext("webgl",{alpha:false,antialias:false});
let want=40,now=40,kick=()=>{};
const say=()=>{const s=now>36?"Clear":now>16?"Frosty":now>-5?"Icy":"Frozen";if(deg.textContent!==s)deg.textContent=s;temp.setAttribute("aria-valuetext",s)};
const FS=`precision highp float;uniform sampler2D ice,pic,soft,wipe;uniform vec2 res,isz,psz,off,mouse;uniform float cold,ph,tt;varying vec2 v;
vec2 fit(vec2 p,vec2 s,vec2 o){float k=max(res.x/s.x,res.y/s.y);return (p*res-(res-s*k)*o)/(s*k);}
float T(vec2 u){return texture2D(ice,vec2(u.x,clamp(u.y,.002,.998)*.5)).r;}float H(vec2 u){return texture2D(ice,vec2(u.x,clamp(u.y,.002,.998)*.5+.5)).r;}
vec2 pu(vec2 p){if(ph>.5){vec2 r=vec2(res.x,res.y*.64);float k=max(r.x/psz.x,r.y/psz.y);return (p*res-(r-psz*k)*off)/(psz*k);}return fit(p,psz,off);}
void main(){vec2 u=fit(v,isz,vec2(0.,ph>.5?1.:.5));vec2 e=1.2/isz;float h=H(u);vec2 n=vec2(H(u+vec2(e.x,0.))-H(u-vec2(e.x,0.)),H(u+vec2(0.,e.y))-H(u-vec2(0.,e.y)));
float side=ph>.5?smoothstep(tt-.23,tt-.05,v.y):1.-smoothstep(.47,.70,v.x);
float w=texture2D(wipe,v).r*(1.-side);
float t=T(u)-h*.035;float c=max(cold,side*1.12)-w*1.25;
float d=c-t;float on=smoothstep(0.,.018,d);float thick=smoothstep(0.,.42,d);
float fog=max(smoothstep(-.16,.02,d)*.38*step(.0,cold-.02),side*.9)*(1.-w);
vec2 q=pu(v);vec3 clear=texture2D(pic,clamp(q,0.,1.)).rgb;vec2 r=q+n*.05;vec3 blur=(texture2D(soft,r,1.).rgb+texture2D(soft,r+vec2(.02,.013),1.).rgb+texture2D(soft,r-vec2(.02,.013),1.).rgb+texture2D(soft,r+vec2(-.013,.02),1.).rgb)*.25;
vec3 tint=mix(vec3(.80,.88,.945),vec3(.955,.98,1.),h);
vec2 l=normalize(mouse-v+vec2(.001))*.9+vec2(-.35,-.55);float lit=dot(n,l);float spec=pow(clamp(lit*2.4,0.,1.),1.6);
vec3 body=mix(blur*.55+vec3(.40,.46,.51),tint,.34+.50*thick+.12*h);body+=lit*mix(.62,.30,side)+spec*mix(.35,.12,side);
float rim=smoothstep(0.,.012,d)*(1.-smoothstep(.012,.05,d));body+=rim*.16;
body=mix(body,mix(body,vec3(.905,.945,.97),.62),side);
vec3 misty=mix(clear,blur*.6+vec3(.37,.40,.42),fog);
gl_FragColor=vec4(mix(misty,clamp(body,0.,1.),on),1.);}`;
const pic=im=>im.complete&&im.naturalWidth?Promise.resolve(im):new Promise((r,j)=>{im.onload=()=>r(im);im.onerror=j});
if(g)(async()=>{
 const small=phone.matches,ship=$("#ship"),im=new Image;im.src=small?"assets/ice-m.webp":"assets/ice.webp";await Promise.all([pic(ship),pic(im)]);
 const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,"attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,-a.y)*.5+.5;gl_Position=vec4(a,0.,1.);}"));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);g.useProgram(P);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,"a");g.linkProgram(P);g.useProgram(P);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const U=n=>g.getUniformLocation(P,n),tex=(i,src,mip)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,src);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);if(mip){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}else g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)};
 const lo=document.createElement("canvas");lo.width=lo.height=128;const lx=lo.getContext("2d");lx.imageSmoothingQuality="high";lx.drawImage(ship,0,0,128,128);
 const wp=document.createElement("canvas"),wx=wp.getContext("2d",{willReadFrequently:true});wp.width=256;wp.height=256;wx.fillStyle="#000";wx.fillRect(0,0,256,256);
 tex(0,im);tex(1,ship);tex(2,lo,1);tex(3,wp);["ice","pic","soft","wipe"].forEach((n,i)=>g.uniform1i(U(n),i));
 g.uniform2f(U("isz"),im.naturalWidth,im.naturalHeight/2);g.uniform2f(U("psz"),ship.naturalWidth,ship.naturalHeight);
 let W,H,run=0,last=0,wet=0,mx=.7,my=.2,tx=.7,ty=.2,seen=true,dirty=true;
 const size=()=>{const d=Math.min(small?2:1.5,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;g.viewport(0,0,cv.width,cv.height);g.uniform2f(U("res"),W,H);g.uniform1f(U("ph"),phone.matches?1:0);g.uniform1f(U("tt"),($("h1").getBoundingClientRect().top-cv.getBoundingClientRect().top)/H);const o=phone.matches?[.5,.3]:[.7,.5];g.uniform2f(U("off"),o[0],o[1]);dirty=true;kick()};
 const frame=t=>{run=0;const dt=Math.min(.05,(t-last)/1000||0);last=t;const df=want-now;if(Math.abs(df)>.05)now+=still?df:df*Math.min(1,dt*3.2);else now=want;mx+=(tx-mx)*Math.min(1,dt*6);my+=(ty-my)*Math.min(1,dt*6);
  if(wet>0){wet-=dt;wx.globalAlpha=cl(dt*(.12+(40-now)/50*.42),.004,1);wx.fillStyle="#000";wx.fillRect(0,0,256,256);wx.globalAlpha=1;if(wet<=0)wx.fillRect(0,0,256,256);g.activeTexture(g.TEXTURE3);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,wp)}
  const k=(40-now)/50;g.uniform1f(U("cold"),k<=0?-.4:.10+Math.pow(k,.85)*1.0);g.uniform2f(U("mouse"),mx,my);g.drawArrays(g.TRIANGLES,0,3);say();
  if(seen&&(now!==want||wet>0||Math.abs(tx-mx)+Math.abs(ty-my)>.002))kick()};
 kick=()=>{if(!run){run=1;if(performance.now()-last>120)last=performance.now();requestAnimationFrame(frame)}};
 let lp=null;sec.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;tx=x;ty=y;if(e.target.closest("input,a")){lp=null;kick();return}
  const R=(phone.matches?46:62),rx=R/W*256,ry=R/H*256;const pts=lp?Math.min(40,Math.ceil(Math.hypot((x-lp[0])*W,(y-lp[1])*H)/12)):1;for(let i=1;i<=pts;i++){const a=lp?lp[0]+(x-lp[0])*i/pts:x,b=lp?lp[1]+(y-lp[1])*i/pts:y;wx.save();wx.translate(a*256,b*256);wx.scale(rx,ry);const q=wx.createRadialGradient(0,0,.25,0,0,1);q.addColorStop(0,"rgba(255,255,255,.75)");q.addColorStop(1,"rgba(255,255,255,0)");wx.fillStyle=q;wx.fillRect(-1,-1,2,2);wx.restore()}lp=[x,y];wet=12;kick()});
 sec.addEventListener("pointerleave",()=>lp=null);sec.addEventListener("pointerup",e=>{if(e.pointerType!=="mouse")lp=null});sec.addEventListener("pointercancel",()=>lp=null);
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)kick()}).observe(cv);new ResizeObserver(()=>{if(cv.clientWidth!==W||Math.abs(cv.clientHeight-H)>70)size()}).observe(cv);
 size();sec.classList.add("gl");if(temp.value==="40"){want=8;temp.value=8;if(still)now=8}kick();
})().catch(e=>console.warn(e));
temp.addEventListener("input",()=>{want=+temp.value;if(!sec.classList.contains("gl")){now=want;say()}kick()});say();

/* ---- 11,000 positions, one for one ---- */
const rk=$("#rack"),q=rk.getContext("2d"),pal=$("#pal"),num=$("#num"),ask=$("#ask"),MAX=11000;let N=1,vn=1,cells=[],rw,rh,rr=0,dpr,ROWS,COLS,CW=1.18,CH=1.3;
const lay=()=>{dpr=Math.min(2,devicePixelRatio||1);rw=rk.clientWidth;rh=rk.clientHeight;rk.width=rw*dpr;rk.height=rh*dpr;const asp=rw/rh;ROWS=Math.max(1,Math.round(Math.sqrt(MAX/asp*CW/CH)));COLS=Math.ceil(MAX/ROWS);cells=[];for(let c=0;c<COLS;c++)for(let r=0;r<ROWS;r++)cells.push([c,r,Math.max((c+1)/COLS,(r+1)/ROWS)+((c*7+r*13)%11)*1e-6]);cells.sort((a,b)=>a[2]-b[2]);cells.length=MAX};
const pallet=(x,y,s,k,full)=>{const w=s,h=s*1.08;if(s<9){q.fillStyle=full?(k%5===0?"#ffffff":k%3?"#bfe3f7":"#9fcfea"):"#2a3c66";q.fillRect(x,y-h,w,h);return}
 q.strokeStyle="#4a628c";q.lineWidth=Math.max(1,s*.022);q.beginPath();q.moveTo(x-s*.09,y-h*1.12);q.lineTo(x-s*.09,y+s*.02);q.stroke();q.fillStyle="#c9321c";q.fillRect(x-s*.09,y,s*1.18,Math.max(1.5,s*.045));if(!full)return;
 const ph=s*.13;q.fillStyle="#c79a62";q.fillRect(x,y-ph,w,ph*.32);q.fillRect(x,y-ph*.28,w,ph*.28);for(let i=0;i<3;i++)q.fillRect(x+i*w*.42,y-ph,w*.16,ph);
 const bh=(h-ph)/4;for(let r=0;r<4;r++)for(let c=0;c<3;c++){q.fillStyle=(r*3+c+k)%4===0?"#ffffff":(r+c+k)%2?"#dbeefa":"#bfe0f3";const g1=Math.max(.5,s*.008);q.fillRect(x+c*w/3+g1,y-ph-(r+1)*bh+g1,w/3-2*g1,bh-2*g1);if(s>70){q.fillStyle="#8fbbd6";q.fillRect(x+(c+.33)*w/3,y-ph-(r+1)*bh+g1,w*.11,bh*.2);q.fillRect(x+(c+.14)*w/3,y-ph-r*bh-bh*.24,w*.12,bh*.07)}}
 if(s>40){const gr=q.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,"rgba(255,255,255,.0)");gr.addColorStop(.3,"rgba(255,255,255,.42)");gr.addColorStop(.42,"rgba(255,255,255,.04)");gr.addColorStop(1,"rgba(23,38,74,.16)");q.fillStyle=gr;q.fillRect(x,y-h,w,h-ph)}};
const drawR=()=>{rr=0;const L=Math.log(vn),Lt=Math.log(N);vn=still||Math.abs(L-Lt)<.004?N:Math.exp(L+(Lt-L)*.16);const n=Math.round(vn);q.setTransform(dpr,0,0,dpr,0,0);q.clearRect(0,0,rw,rh);
 const ex=cells[Math.max(0,n-1)][2],f=cl(ex*1.0,0,1),vc=Math.max(COLS*f*(1+.35*(1-f)),phone.matches?2.1:4.2),vr=Math.max(ROWS*f*(1+.35*(1-f)),1.22),s=Math.min(rw/(vc*CW),rh/(vr*CH)),x0=s*.12,y0=rh-Math.max(3,s*.06);
 for(let i=0;i<MAX;i++){const c=cells[i],x=x0+c[0]*CW*s,y=y0-c[1]*CH*s;if(x>rw||y<-s*.2)continue;pallet(x,y,s,c[0]*3+c[1]*5,i<n)}
 num.textContent=n.toLocaleString("en-US");$("#unit").textContent=n===1?"pallet":"pallets";if(vn!==N)go()};
const go=()=>{if(!rr)rr=requestAnimationFrame(drawR)};
const nice=v=>v<30?Math.round(v):v<200?Math.round(v/5)*5:v<2000?Math.round(v/50)*50:v>10700?MAX:Math.round(v/250)*250;
pal.addEventListener("input",()=>{N=cl(nice(Math.exp(pal.value/1000*Math.log(MAX))),1,MAX);pal.style.setProperty("--p",pal.value/10+"%");const t=N.toLocaleString("en-US")+(N===1?" pallet":" pallets");ask.textContent="Ask about "+t;pal.setAttribute("aria-valuetext",t);go()});
ask.onclick=()=>{$("#msg").value=`I have ${N.toLocaleString("en-US")} ${N===1?"pallet":"pallets"} to keep cold. The product is `};
new ResizeObserver(()=>{if(rk.clientWidth!==rw||Math.abs(rk.clientHeight-rh)>70){lay();go()}}).observe(rk);
let played=still;new IntersectionObserver(([e],o)=>{if(e.isIntersecting&&!played){played=1;o.disconnect();if(pal.value==="0"){pal.value=395;pal.dispatchEvent(new Event("input"))}}},{threshold:.6}).observe(rk);

/* ---- menus ---- */
const menu=$("#menu"),bg=$(".burger");bg.onclick=()=>{const o=menu.classList.toggle("on");bg.setAttribute("aria-expanded",o)};
const subs=[...document.querySelectorAll(".sub")],shut=k=>subs.forEach(s=>{if(s!==k){s.classList.remove("on");s.children[1].setAttribute("aria-expanded",false)}});
subs.forEach(s=>s.children[1].onclick=()=>{shut(s);s.children[1].setAttribute("aria-expanded",s.classList.toggle("on"))});
const closeAll=()=>{shut();menu.classList.remove("on");bg.setAttribute("aria-expanded",false)};
document.addEventListener("click",e=>{const a=e.target.closest("a");if(a&&a.hasAttribute("data-x")){e.preventDefault();return}if(a&&a.closest("#menu"))closeAll();else if(!e.target.closest("header"))closeAll()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});

/* ---- six freezer doors under one sheet of ice: the open one thaws, the last one freezes over ---- */
const dr=$("#doors"),li=[...dr.querySelectorAll("li")],fc=$("#frost"),stack=matchMedia("(max-width:1100px)"),FX=[.55,.5,.2,.62,.45,.28],sz=li.map((_,i)=>i?1:3.4),ice=li.map((_,i)=>i?1.16:.0),askS=$("#askS");let open=0,wake=()=>{};
const pick=n=>{open=n;li.forEach((l,i)=>{l.classList.toggle("on",i===n);l.firstChild.setAttribute("aria-pressed",i===n)});askS.textContent="Ask about "+li[n].textContent;wake()};
li.forEach((l,n)=>{const b=l.firstChild;b.onclick=()=>pick(n);b.onfocus=()=>{if(b.matches(":focus-visible"))pick(n)};l.onpointerenter=e=>{if(e.pointerType==="mouse")pick(n)};b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();li[(n+d+6)%6].firstChild.focus()}}});
document.querySelectorAll("[data-s]").forEach(a=>a.addEventListener("click",()=>pick(+a.dataset.s)));
askS.onclick=()=>$("#subj").value=li[open].textContent;
const DS=`precision highp float;uniform sampler2D ice,pic,soft;uniform vec2 res,isz,mouse;uniform float b[7],c[6],fx[6],k,ax;varying vec2 v;
float T(vec2 u){return texture2D(ice,vec2(u.x,clamp(u.y,.002,.998)*.5)).r;}float H(vec2 u){return texture2D(ice,vec2(u.x,clamp(u.y,.002,.998)*.5+.5)).r;}
void main(){vec2 p=v*res;float a=mix(p.x,p.y,ax),id=0.,lo=0.,hi=1.,cold=1.,f=.5;for(int i=0;i<6;i++){if(a>=b[i]&&a<b[i+1]){id=float(i);lo=b[i];hi=b[i+1];cold=c[i];f=fx[i];}}
float s=max(res.x/isz.x,res.y/isz.y);vec2 u=(p-(res-isz*s)*.5)/(isz*s),e=1.2/isz;float h=H(u);vec2 n=vec2(H(u+vec2(e.x,0.))-H(u-vec2(e.x,0.)),H(u+vec2(0.,e.y))-H(u-vec2(0.,e.y)));
vec2 o=ax>.5?vec2(0.,lo):vec2(lo,0.),d=ax>.5?vec2(res.x,hi-lo):vec2(hi-lo,res.y),q=p-o,im=vec2(940.,379.)*k;vec2 m=min(d*.5/im,vec2(.5));vec2 w=clamp(vec2(f,.5),m,1.-m)+(q-d*.5)/im;w=clamp(w,vec2(.004,.016),vec2(.996,.984));
float yy=q.y/d.y,band=ax>.5?1.-smoothstep(.58,.88,q.x/d.x+(.5-yy)*.25*step(150.,d.y)):smoothstep(.60,.80,yy);if(ax>.5&&d.y>150.)band=smoothstep(.62,.84,yy);
float cc=max(cold,band*1.14),t=T(u)-h*.035,g=cc-t,on=smoothstep(0.,.018,g),th=smoothstep(0.,.42,g);
vec3 cl=texture2D(pic,vec2(w.x,(id+w.y)/6.)).rgb;vec2 r=clamp(w+n*.09,.06,.94);vec3 bl=(texture2D(soft,vec2(r.x,(id+r.y)/6.)).rgb+texture2D(soft,vec2(clamp(r.x+.05,.06,.94),(id+r.y)/6.)).rgb+texture2D(soft,vec2(clamp(r.x-.05,.06,.94),(id+r.y)/6.)).rgb)/3.;
vec3 tint=mix(vec3(.80,.88,.945),vec3(.955,.98,1.),h);vec2 L=normalize(mouse-v+vec2(.001))*.9+vec2(-.35,-.55);float lit=dot(n,L),sp=pow(clamp(lit*2.4,0.,1.),1.6);
vec3 body=mix(bl*.62+vec3(.36,.42,.47),tint,.24+.42*th*(.55+.45*band)+.12*h);body+=lit*mix(.55,.28,band)+sp*mix(.32,.1,band);body+=smoothstep(0.,.012,g)*(1.-smoothstep(.012,.05,g))*.16;body=mix(body,mix(body,vec3(.905,.945,.97),.6),band);
gl_FragColor=vec4(mix(mix(cl,bl*.6+vec3(.37,.40,.42),smoothstep(-.14,.02,g)*.3),clamp(body,0.,1.),on),1.);}`;
const G=fc.getContext("webgl",{alpha:false,antialias:false});if(G)new IntersectionObserver(async([e],ob)=>{if(!e.isIntersecting)return;ob.disconnect();try{
 const a=new Image,m=new Image;a.src="assets/doors.webp";m.src=phone.matches?"assets/ice-m.webp":"assets/ice.webp";await Promise.all([pic(a),pic(m)]);
 const sh=(t,s)=>{const x=G.createShader(t);G.shaderSource(x,s);G.compileShader(x);if(!G.getShaderParameter(x,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(x));return x},P=G.createProgram();G.attachShader(P,sh(G.VERTEX_SHADER,"attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,-a.y)*.5+.5;gl_Position=vec4(a,0.,1.);}"));G.attachShader(P,sh(G.FRAGMENT_SHADER,DS));G.bindAttribLocation(P,0,"a");G.linkProgram(P);G.useProgram(P);
 G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),G.STATIC_DRAW);G.enableVertexAttribArray(0);G.vertexAttribPointer(0,2,G.FLOAT,false,0,0);
 const U=n=>G.getUniformLocation(P,n),so=document.createElement("canvas");so.width=48;so.height=120;const sx=so.getContext("2d");sx.imageSmoothingQuality="high";for(let i=0;i<6;i++)sx.drawImage(a,0,379*i,940,379,0,20*i,48,20);
 [m,a,so].forEach((s,i)=>{G.activeTexture(G.TEXTURE0+i);G.bindTexture(G.TEXTURE_2D,G.createTexture());G.texImage2D(G.TEXTURE_2D,0,G.RGB,G.RGB,G.UNSIGNED_BYTE,s);for(const k of[G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,k,G.CLAMP_TO_EDGE);for(const k of[G.TEXTURE_MIN_FILTER,G.TEXTURE_MAG_FILTER])G.texParameteri(G.TEXTURE_2D,k,G.LINEAR);G.uniform1i(U(["ice","pic","soft"][i]),i)});
 G.uniform2f(U("isz"),m.naturalWidth,m.naturalHeight/2);G.uniform1fv(U("fx"),FX);const ub=U("b"),uc=U("c"),um=U("mouse");let W,H,ver,run=0,last=0,mx=.6,my=.2,vis=true;
 const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=fc.clientWidth;H=fc.clientHeight;ver=stack.matches;fc.width=W*d;fc.height=H*d;G.viewport(0,0,fc.width,fc.height);G.uniform2f(U("res"),W,H);G.uniform1f(U("ax"),ver?1:0);G.uniform1f(U("k"),ver?Math.max(W/940,H*3.4/8.4/379):Math.max(H/379,W*3.4/8.4/940));wake()};
 const fr=t=>{run=0;const dt=Math.min(.05,(t-last)/1000||0);last=t;let mv=0,sum=0;for(let i=0;i<6;i++){const a=i===open?3.4:1,b=i===open?-.12:1.16;for(const[A,to,sp]of[[sz,a,7],[ice,b,i===open?2.6:2]]){const df=to-A[i];if(Math.abs(df)>.003){A[i]+=still?df:df*Math.min(1,dt*sp);mv=1}else A[i]=to}sum+=sz[i]}
  const L=ver?H:W,B=[0];let x=0;for(let i=0;i<6;i++){x+=sz[i]/sum*L;B.push(i===5?L+1:x);li[i].style.flexGrow=sz[i]}G.uniform1fv(ub,B);G.uniform1fv(uc,ice);G.uniform2f(um,mx,my);G.drawArrays(G.TRIANGLES,0,3);if(mv&&vis)wake()};
 wake=()=>{if(!run){run=1;if(performance.now()-last>120)last=performance.now();requestAnimationFrame(fr)}};
 dr.addEventListener("pointermove",e=>{if(still)return;const r=fc.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;wake()});
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)wake()}).observe(fc);new ResizeObserver(size).observe(fc);ice[0]=still?-.12:1.16;size();dr.classList.add("gl")}catch(x){console.warn(x)}},{rootMargin:"0px 0px -15% 0px"}).observe(dr);

/* ---- look around the port ---- */
const pn=$("#pano");pn.querySelector("img").addEventListener("load",()=>pn.scrollLeft=(pn.scrollWidth-pn.clientWidth)*.5);if(pn.firstChild.complete)pn.scrollLeft=(pn.scrollWidth-pn.clientWidth)*.5;
let gx=null,gs=0;pn.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button)return;gx=e.clientX;gs=pn.scrollLeft;pn.setPointerCapture(e.pointerId);pn.classList.add("drag")});pn.addEventListener("pointermove",e=>{if(gx!==null)pn.scrollLeft=gs-(e.clientX-gx)});for(const t of["pointerup","pointercancel"])pn.addEventListener(t,()=>{gx=null;pn.classList.remove("drag")});

/* ---- water, interstate, and rail ---- */
const wo=[...document.querySelectorAll(".words button")],vi=[...document.querySelectorAll(".views img")];let wv=0;
const view=n=>{if(n===wv)return;vi.forEach((m,i)=>{m.classList.toggle("was",i===wv);m.classList.toggle("on",i===n)});wo.forEach((b,i)=>b.setAttribute("aria-pressed",i===n));wv=n};
wo.forEach((b,n)=>{b.onclick=()=>view(n);b.onpointerenter=e=>{if(e.pointerType==="mouse")view(n)}});

$("#form").addEventListener("submit",e=>{e.preventDefault();$("#ok").textContent="This is a design preview. Please contact Port of Wilmington Cold Storage at 910-726-1174."});
})();
